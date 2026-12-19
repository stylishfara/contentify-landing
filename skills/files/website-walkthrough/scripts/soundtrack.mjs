#!/usr/bin/env node
// Build the soundtrack for the walkthrough, synced to src/storyboard.json.
// Everything is synthesised here, so it is royalty free. No dependencies.
// Run from inside the project folder, after the storyboard is final.
//
// Writes public/audio/soundtrack.wav and sets "soundtrack" in the storyboard.
//
// Settings come from storyboard.audio (all optional):
//   music:       "generated" (default) | "none" | "audio/your-track.mp3" (your own licensed file in public/)
//   musicVolume: 0 to 1, default 0.55
//   sfx:         true (default) | false
//   sfxVolume:   0 to 1, default 0.7
//   mood:        "bright" (default) | "calm" | "bold"   (generated music only)

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SR = 48000;
const FPS = 30;
const TAU = Math.PI * 2;

const boardPath = path.resolve('src/storyboard.json');
const board = JSON.parse(fs.readFileSync(boardPath, 'utf8'));
const audio = { music: 'generated', musicVolume: 0.55, sfx: true, sfxVolume: 0.7, mood: 'bright', ...(board.audio || {}) };

// Scene timings, matching Walkthrough.tsx (frames rounded at 30 fps).
const scenes = [];
let t0 = 0;
for (const s of board.scenes) {
  const frames = Math.max(1, Math.round(s.duration * FPS));
  scenes.push({ ...s, start: t0 / FPS, end: (t0 + frames) / FPS });
  t0 += frames;
}
const total = t0 / FPS;
const N = Math.ceil(total * SR);

// ---------- utilities ----------
let seed = 1234567;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const buf = () => [new Float32Array(N), new Float32Array(N)];

function add(target, L, R, at, gain = 1, pan = 0) {
  const s = Math.floor(at * SR);
  const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = gain * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < L.length; i++) {
    const j = s + i;
    if (j < 0 || j >= N) continue;
    target[0][j] += L[i] * gl;
    target[1][j] += (R ? R[i] : L[i]) * gr;
  }
}

function peak(b) {
  let p = 0;
  for (const ch of b) for (let i = 0; i < ch.length; i++) p = Math.max(p, Math.abs(ch[i]));
  return p || 1;
}

function scale(b, g) {
  for (const ch of b) for (let i = 0; i < ch.length; i++) ch[i] *= g;
}

// State variable filter, returns a per sample processor.
function svf() {
  let low = 0, band = 0;
  return (x, fc, q = 0.7) => {
    const f = 2 * Math.sin((Math.PI * Math.min(fc, SR / 6)) / SR);
    low += f * band;
    const high = x - low - q * band;
    band += f * high;
    return { low, band, high };
  };
}

// ---------- instruments ----------
function pad(freqs, dur, bright) {
  const n = Math.floor(dur * SR);
  const L = new Float32Array(n), R = new Float32Array(n);
  const att = 0.6, rel = 0.9;
  const fl = svf(), fr = svf();
  const phases = freqs.map(() => [(rand() + 1) * Math.PI, (rand() + 1) * Math.PI]);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.min(1, t / att) * Math.min(1, (dur - t) / rel);
    let l = 0, r = 0;
    freqs.forEach((f, k) => {
      const dl = f * 0.997, dr = f * 1.003;
      phases[k][0] += (TAU * dl) / SR;
      phases[k][1] += (TAU * dr) / SR;
      const a = phases[k][0], b = phases[k][1];
      l += Math.sin(a) + 0.35 * Math.sin(2 * a) + 0.15 * Math.sin(3 * a);
      r += Math.sin(b) + 0.35 * Math.sin(2 * b) + 0.15 * Math.sin(3 * b);
    });
    const cutoff = bright * (900 + 500 * Math.sin(TAU * 0.15 * t));
    L[i] = fl(l, cutoff).low * env;
    R[i] = fr(r, cutoff).low * env;
  }
  return [L, R];
}

function bass(f, dur) {
  const n = Math.floor(dur * SR);
  const out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    ph += (TAU * f) / SR;
    const env = Math.min(1, t / 0.01) * Math.exp(-t * 3.2);
    out[i] = Math.tanh(1.6 * (Math.sin(ph) + 0.25 * Math.sin(2 * ph))) * env;
  }
  return out;
}

function kick() {
  const n = Math.floor(0.4 * SR);
  const out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 45 + 95 * Math.exp(-t * 30);
    ph += (TAU * f) / SR;
    out[i] = Math.sin(ph) * Math.exp(-t * 9) * Math.min(1, t / 0.002);
  }
  return out;
}

function hat() {
  const n = Math.floor(0.05 * SR);
  const out = new Float32Array(n);
  const f = svf();
  for (let i = 0; i < n; i++) out[i] = f(rand(), 9000, 0.5).high * Math.exp(-(i / SR) * 90);
  return out;
}

function pluck(freq, dur = 0.5) {
  const n = Math.floor(dur * SR);
  const out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    ph += (TAU * freq) / SR;
    out[i] = (Math.sin(ph) + 0.3 * Math.sin(3 * ph) * Math.exp(-t * 20)) * Math.exp(-t * 7) * Math.min(1, t / 0.003);
  }
  return out;
}

// ---------- sound effects ----------
// Soft swell, not a sharp sweep: damped filter, low peak, gentle rise.
function whoosh(dur = 0.95) {
  const n = Math.floor(dur * SR);
  const L = new Float32Array(n), R = new Float32Array(n);
  const f = svf();
  for (let i = 0; i < n; i++) {
    const p = i / n;
    const env = Math.pow(Math.sin(Math.PI * Math.pow(p, 1.15)), 2.2);
    const fc = 300 + 1400 * Math.sin(Math.PI * p);
    const y = f(rand(), fc, 1.25).band * env;
    // Sweeps left to right.
    L[i] = y * Math.cos(p * Math.PI / 2);
    R[i] = y * Math.sin(p * Math.PI / 2);
  }
  return [L, R];
}

function tick() {
  const n = Math.floor(0.09 * SR);
  const out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    ph += (TAU * (1500 - 700 * Math.min(1, t / 0.03))) / SR;
    out[i] = Math.sin(ph) * Math.exp(-t * 55);
  }
  return out;
}

function impact() {
  const n = Math.floor(1.6 * SR);
  const out = new Float32Array(n);
  const f = svf();
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    ph += (TAU * (38 + 50 * Math.exp(-t * 12))) / SR;
    const boom = Math.sin(ph) * Math.exp(-t * 2.8);
    const air = f(rand(), 1200, 0.6).low * Math.exp(-t * 5);
    out[i] = (boom + 0.5 * air) * Math.min(1, t / 0.004);
  }
  return out;
}

function chime() {
  const n = Math.floor(2.4 * SR);
  const out = new Float32Array(n);
  const notes = [84, 88, 91, 96].map(midi);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let y = 0;
    notes.forEach((fr, k) => {
      const start = k * 0.06;
      if (t < start) return;
      const tt = t - start;
      y += (Math.sin(TAU * fr * tt) + 0.2 * Math.sin(TAU * fr * 2.76 * tt) * Math.exp(-tt * 6)) * Math.exp(-tt * 2.2);
    });
    out[i] = y * 0.3;
  }
  return out;
}

// ---------- music ----------
const MOODS = {
  // tempo, chord progression (midi), pad brightness, rhythm density
  bright: { bpm: 108, chords: [[53, 57, 60, 64], [57, 60, 64, 67], [50, 53, 57, 60], [58, 62, 65, 69]], bright: 1.3, drums: 1 },
  calm: { bpm: 84, chords: [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59]], bright: 0.9, drums: 0.5 },
  bold: { bpm: 120, chords: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]], bright: 1.6, drums: 1.3 },
};

function generateMusic() {
  const m = MOODS[audio.mood] || MOODS.bright;
  const beat = 60 / m.bpm;
  const bar = beat * 4;
  const music = buf();
  const groove = scenes[1] ? scenes[1].start : 2; // drums come in after the intro
  const outro = scenes.at(-1).type === 'outro' ? scenes.at(-1).start : total;
  const k = kick(), h = hat();

  for (let b = 0, t = 0; t < total; b++, t = b * bar) {
    const chord = m.chords[b % m.chords.length];
    const [pl, pr] = pad(chord.map(midi), bar + 0.9, m.bright);
    add(music, pl, pr, t, 0.22);

    const root = midi(chord[0] - 12);
    for (const beatInBar of [0, 2.5]) {
      if (t + beatInBar * beat >= groove && t + beatInBar * beat < outro) add(music, bass(root, beat * 1.4), null, t + beatInBar * beat, 0.5);
    }

    for (let q = 0; q < 4; q++) {
      const bt = t + q * beat;
      if (bt < groove || bt >= outro) continue;
      add(music, k, null, bt, 0.55 * m.drums);
      add(music, h, null, bt + beat / 2, 0.12 * m.drums, 0.3);
      if (m.drums > 0.8) add(music, h, null, bt + beat * 0.75, 0.06 * m.drums, -0.3);
    }

    // Arpeggio in eighths, an octave up, for motion.
    for (let e = 0; e < 8; e++) {
      const at = t + (e * beat) / 2;
      if (at < groove || at >= total) continue;
      const note = chord[[0, 2, 1, 3, 2, 1, 3, 2][e]] + 12;
      add(music, pluck(midi(note)), null, at, 0.07, e % 2 ? 0.4 : -0.4);
    }
  }
  return music;
}

function loadTrack(rel) {
  const file = path.resolve('public', rel);
  if (!fs.existsSync(file)) throw new Error(`Music file not found: public/${rel}`);
  const raw = execFileSync('npx', ['remotion', 'ffmpeg', '-v', 'error', '-i', file, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'], {
    maxBuffer: 1024 * 1024 * 1024,
  });
  const f = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
  const music = buf();
  for (let i = 0; i < N && i * 2 + 1 < f.length; i++) {
    music[0][i] = f[i * 2];
    music[1][i] = f[i * 2 + 1];
  }
  return music;
}

// ---------- assemble ----------
const mix = buf();

if (audio.music && audio.music !== 'none') {
  const music = audio.music === 'generated' ? generateMusic() : loadTrack(audio.music);
  scale(music, (0.8 / peak(music)) * audio.musicVolume);
  // Fade in over 0.4s and out over the last 1.8s.
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const g = Math.min(1, t / 0.4) * Math.min(1, (total - t) / 1.8);
    mix[0][i] += music[0][i] * g;
    mix[1][i] += music[1][i] * g;
  }
}

if (audio.sfx) {
  const sfx = buf();
  const [wl, wr] = whoosh();
  scenes.forEach((s, i) => {
    if (s.type === 'intro') add(sfx, impact(), null, s.start + 0.12, 0.7);
    // Whoosh straddles the cut into each scene after the first.
    if (i > 0) add(sfx, wl, wr, s.start - 0.5, 0.36);
    // Tick as the caption lands (captions appear about 0.35s in).
    if (s.caption && s.type !== 'mobileScroll') add(sfx, tick(), null, s.start + 0.35, 0.22);
    if (s.type === 'mobileScroll' || s.type === 'split') add(sfx, tick(), null, s.start + 0.5, 0.16, 0.4);
    if (s.type === 'outro') add(sfx, chime(), null, s.start + 0.55, 0.5);
  });
  scale(sfx, audio.sfxVolume);
  for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) mix[c][i] += sfx[c][i];
}

// Bring up to web loudness (about -15 LUFS) with a soft limiter so nothing clips.
scale(mix, 1.0 / peak(mix));
for (const ch of mix) for (let i = 0; i < N; i++) ch[i] = Math.tanh(ch[i]) * 0.97;

// ---------- write wav ----------
const outDir = path.resolve('public/audio');
fs.mkdirSync(outDir, { recursive: true });
const data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mix[0][i])) * 32767), i * 4);
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mix[1][i])) * 32767), i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + data.length, 4);
header.write('WAVE', 8);
header.write('fmt ', 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(2, 22);
header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 4, 28);
header.writeUInt16LE(4, 32);
header.writeUInt16LE(16, 34);
header.write('data', 36);
header.writeUInt32LE(data.length, 40);
fs.writeFileSync(path.join(outDir, 'soundtrack.wav'), Buffer.concat([header, data]));

board.soundtrack = 'audio/soundtrack.wav';
fs.writeFileSync(boardPath, JSON.stringify(board, null, 2) + '\n');

console.log(`Soundtrack written: public/audio/soundtrack.wav (${total.toFixed(1)}s, music: ${audio.music}${audio.music === 'generated' ? `, mood: ${audio.mood}` : ''}, sfx: ${audio.sfx ? 'on' : 'off'})`);
