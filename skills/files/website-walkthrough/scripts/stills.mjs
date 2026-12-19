#!/usr/bin/env node
// Render one still from the middle of every scene so the storyboard can be checked
// before a full render. Run from inside the project folder.
//
// Usage: node stills.mjs [--at 0.5]   (0 = scene start, 1 = scene end)

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const FPS = 30;
const args = process.argv.slice(2);
const atIdx = args.indexOf('--at');
const at = atIdx > -1 ? Math.min(0.95, Math.max(0.05, parseFloat(args[atIdx + 1]))) : 0.55;

const board = JSON.parse(fs.readFileSync(path.resolve('src/storyboard.json'), 'utf8'));
const outDir = path.resolve('out/stills');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// Check images exist before spending time rendering.
const missing = [];
for (const s of board.scenes) {
  for (const img of [s.image, s.icon, s.desktop?.image, s.mobile?.image].filter(Boolean)) {
    if (!/^https?:/.test(img) && !fs.existsSync(path.resolve('public', img))) missing.push(img);
  }
}
if (missing.length) {
  console.error('Missing images in public/:\n  ' + [...new Set(missing)].join('\n  '));
  process.exit(1);
}

let start = 0;
let total = 0;
board.scenes.forEach((s, i) => {
  const dur = Math.max(1, Math.round(s.duration * FPS));
  const frame = start + Math.floor(dur * at);
  const file = path.join(outDir, `${String(i + 1).padStart(2, '0')}-${s.type}.png`);
  console.log(`Scene ${i + 1} (${s.type}) frame ${frame}`);
  const extra = process.env.CHROME_PATH ? [`--browser-executable=${process.env.CHROME_PATH}`] : [];
  execFileSync('npx', ['remotion', 'still', 'Walkthrough', file, `--frame=${frame}`, '--log=error', ...extra], { stdio: 'inherit' });
  start += dur;
  total += s.duration;
});

console.log(`\nStills in ${outDir}. Total length ${total.toFixed(1)}s.`);
if (total < 25 || total > 45) console.warn(`Warning: length is outside the 25 to 45 second target.`);
