---
name: "ascii-illustrations"
description: "Build animated or static ASCII art illustrations in monospace characters: globes, donuts, cubes, terrain, particle fields, logos, images to ASCII. Reference style: the Istos Agent spinning globe."
---

# ASCII illustrations

## What this skill is for

Any illustration drawn entirely in monospace characters and rendered live in the browser: hero art, section illustrations, loaders, background textures, empty states, data visuals. Shapes are open ended. A globe is just one preset.

The style reference Francis means when he says "the Istos look", "like the Istos globe" or "those ASCII illustrations" is the hero illustration on istosagent.com (section "Three agents, one queue"): a wireframe globe in warm grey characters on an off white background, slowly rotating, with a faint square grid fading out radially behind it. Use that as the default aesthetic for any subject unless he asks for something else.

The Istos character language, which carries over to other shapes:

- Different line types get different characters (rings `::`, meridians `-`, edges `==`, crossings `+`)
- Lines near the silhouette edge thicken to `=`
- Hidden or back faces go faint `.` or disappear
- Points of interest are `o`, connections are `*`, moving pulses are `#` with a `%` trail
- Small stray fragments like `-=++` near the edges add life

General names for the technique: ASCII art animation, ASCII renderer, text mode 3D. Ancestor: Andy Sloane's donut.c.

## The pipeline (works for any subject)

Every frame:

1. **Generate** points for the subject. Either 3D geometry (lines, surfaces, point clouds) or a 2D field function that returns a value per cell.
2. **Transform**: rotate, tilt, scale, animate over time.
3. **Project** onto the character grid. Scale Y by about 0.45 relative to X, because monospace cells are taller than wide.
4. **Choose a character** using one of three strategies:
   - **Line mode** (wireframes): character by line type, direction and depth. Priority decides which wins in a cell.
   - **Shade mode** (solid shapes): lighting brightness mapped onto a ramp such as ` .,:;-=+*#%@`, with a z buffer so the nearest surface wins.
   - **Field mode** (2D effects, images): a value from 0 to 1 per cell mapped onto the ramp.
5. **Render** the buffer to `<canvas>` (preferred) or `<pre>` (quick demos), painting the whole frame at once.

## Subject library

Pick or combine. Each is a scene function in the template below.

| Subject | Mode | Notes |
|---|---|---|
| Wireframe globe (Istos) | Line | Rings, meridians, markers, great circle arcs with pulses |
| Shaded sphere or planet | Shade | Light from upper left, optional land mask |
| Torus (donut) | Shade | The donut.c classic |
| Cube or any polyhedron | Line | Edge character from projected slope: `-` `\|` `/` `\` |
| Terrain or wave surface | Shade or line | Height field animated with sine waves or noise |
| Particle field, orbits, constellations | Line | Nodes `o`, links `*` or `.`, drifting over time |
| Flow or noise field, plasma | Field | Good for quiet backgrounds |
| Text or logo | Field or 3D | Draw text to an offscreen canvas, sample pixels, optionally extrude and rotate |
| Image to ASCII | Field | Draw image at cols by rows, read brightness, map to ramp |
| Data visual (bars, radial chart, network) | Line | Map data to geometry, then the normal pipeline |
| Morph between shapes | Any | Interpolate between two point sets of equal length |

For anything not listed, model it as points, lines or a field and run it through the same pipeline.

## Workflow when invoked

1. Work out the subject, where it lives (inline preview, standalone page, React component, code for an existing site) and whether it should move. If he has said these, build straight away. Ask only when the destination or subject is genuinely unclear.
2. Default to the Istos aesthetic. If the work is for one of his products or a client on his design system, read the design-tokens skill first and map colours to those tokens.
3. Start from the template engine, then add or adapt a scene function for the subject.
4. Always include: devicePixelRatio scaling, pausing when offscreen via IntersectionObserver, a single static frame when `prefers-reduced-motion: reduce` is set, and resize handling.
5. For React or Next.js, wrap the engine in a component with `useRef` for the canvas and `useEffect` for the loop and cleanup.
6. Check the result visually before handing over: characters should read as distinct line types or smooth shading, motion should be calm, and nothing should flicker.

## Defaults (Istos match)

- Background `#FAFAF8`, ink `#8A8780`, faint layer alpha 0.35
- Font: JetBrains Mono, IBM Plex Mono or ui-monospace, 11 to 13px, line height 1.15
- Grid: 78 columns by 34 rows
- Slow motion: about one full turn every 18 seconds
- Faint square grid behind, 46px cells, 1px lines at about 5% opacity, radial fade mask

## Template engine

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ASCII illustration</title>
<style>
  :root { --bg: #FAFAF8; --ink: #8A8780; --grid: rgba(0,0,0,0.05); }
  body { margin: 0; background: var(--bg); display: grid; place-items: center; min-height: 100vh; }
  .stage { position: relative; }
  .stage::before {
    content: ""; position: absolute; inset: -10%;
    background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 46px 46px;
    mask-image: radial-gradient(circle at center, #000 30%, transparent 70%);
    -webkit-mask-image: radial-gradient(circle at center, #000 30%, transparent 70%);
    pointer-events: none;
  }
  canvas { position: relative; display: block; }
</style>
</head>
<body>
<div class="stage"><canvas id="ascii" role="img" aria-label="Animated ASCII illustration"></canvas></div>
<script>
const C = {
  scene: 'globe',
  cols: 78, rows: 34, scale: 34, yScale: 0.456,
  secondsPerTurn: 18, tilt: 0.35,
  font: '12px "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace',
  lineHeight: 1.15, ink: '#8A8780', faintAlpha: 0.35,
  ramp: ' .,:;-=+*#%@',
  light: [-0.5, 0.6, 0.6],
  markers: [[-1.3, 36.8], [6.5, 3.4], [51.5, -0.1], [52.5, 13.4], [43.7, -79.4], [5.6, -0.2]],
  arcs: [[0, 1], [0, 2], [1, 3], [2, 4], [5, 0]]
};

const D = Math.PI / 180, TAU = Math.PI * 2;
const canvas = document.getElementById('ascii'), ctx = canvas.getContext('2d');
const N = C.cols * C.rows;
const buf = new Array(N), pri = new Float32Array(N), zb = new Float32Array(N);
let cw, lh, rot = 0, last = 0, visible = true;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function setup() {
  ctx.font = C.font; cw = ctx.measureText('M').width; lh = parseFloat(C.font) * C.lineHeight;
  const dpr = devicePixelRatio || 1, w = C.cols * cw, h = C.rows * lh;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.font = C.font; ctx.textBaseline = 'top';
}

function clear() { buf.fill(' '); pri.fill(-1); zb.fill(-Infinity); }
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(n => n / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function rotate([x, y, z], ry = rot, rx = C.tilt) {
  const c = Math.cos(ry), s = Math.sin(ry), x1 = x * c + z * s, z1 = -x * s + z * c;
  const ct = Math.cos(rx), st = Math.sin(rx);
  return [x1, y * ct - z1 * st, y * st + z1 * ct];
}
function cell(p) {
  const x = Math.round(C.cols / 2 + p[0] * C.scale), y = Math.round(C.rows / 2 - p[1] * C.scale * C.yScale);
  return x < 0 || x >= C.cols || y < 0 || y >= C.rows ? -1 : y * C.cols + x;
}

function put(p, ch, pr, cross = '+') {
  const i = cell(p); if (i < 0) return;
  if (pr === 1 && pri[i] === 1 && buf[i] !== ch && cross) { buf[i] = cross; return; }
  if (pr >= pri[i]) { buf[i] = ch; pri[i] = pr; }
}

function shade(p, lum) {
  const i = cell(p); if (i < 0 || p[2] <= zb[i]) return;
  zb[i] = p[2]; pri[i] = 1;
  const k = Math.max(0, Math.min(C.ramp.length - 1, Math.round(lum * (C.ramp.length - 1))));
  buf[i] = C.ramp[k];
}

function field(fn) {
  for (let y = 0; y < C.rows; y++) for (let x = 0; x < C.cols; x++) {
    const v = fn(x / C.cols, y / C.rows), k = Math.max(0, Math.min(C.ramp.length - 1, Math.round(v * (C.ramp.length - 1))));
    buf[y * C.cols + x] = C.ramp[k]; pri[y * C.cols + x] = 1;
  }
}

function slopeChar(a, b) {
  const dx = b[0] - a[0], dy = (b[1] - a[1]) * C.yScale, ang = Math.abs(Math.atan2(dy, dx) / D) % 180;
  if (ang < 22 || ang > 158) return '-';
  if (ang > 68 && ang < 112) return '|';
  return (dx * dy > 0) ? '/' : '\\';
}

function segment(a, b, ch, pr = 1, steps = 40) {
  const pa = rotate(a), pb = rotate(b), c = ch || slopeChar(pa, pb);
  for (let k = 0; k <= steps; k++) { const f = k / steps; put([0, 1, 2].map(j => pa[j] + (pb[j] - pa[j]) * f), c, pr); }
}

const sph = (la, lo) => [Math.cos(la * D) * Math.sin(lo * D), Math.sin(la * D), Math.cos(la * D) * Math.cos(lo * D)];
function slerp(a, b, f, lift = 0.18) {
  const w = Math.acos(Math.min(1, dot(a, b))), s = Math.sin(w) || 1;
  const k1 = Math.sin((1 - f) * w) / s, k2 = Math.sin(f * w) / s, h = 1 + lift * Math.sin(Math.PI * f);
  return [0, 1, 2].map(j => (a[j] * k1 + b[j] * k2) * h);
}

const SCENES = {
  globe(t) {
    const wire = (pts, ch) => pts.forEach(v => { const p = rotate(v); if (p[2] < 0) put(p, '.', 0); else put(p, p[2] < 0.25 ? '=' : ch, 1); });
    for (let la = -60; la <= 60; la += 20) { const a = []; for (let lo = 0; lo < 360; lo += 1.2) a.push(sph(la, lo)); wire(a, ':'); }
    for (let lo = 0; lo < 360; lo += 30) { const a = []; for (let la = -88; la <= 88; la += 1.5) a.push(sph(la, lo)); wire(a, '-'); }
    for (let a = 0; a < 360; a += 1.5) put([Math.cos(a * D), Math.sin(a * D), 0], '=', 2);
    const V = C.markers.map(([la, lo]) => sph(la, lo));
    C.arcs.forEach(([i, j], n) => {
      for (let f = 0; f <= 1; f += 0.02) { const p = rotate(slerp(V[i], V[j], f)); if (p[2] > -0.05) put(p, '*', 3); }
      const f = (t / 4000 + n * 0.17) % 1, h = rotate(slerp(V[i], V[j], f)), tl = rotate(slerp(V[i], V[j], Math.max(0, f - 0.03)));
      if (tl[2] > -0.05) put(tl, '%', 4); if (h[2] > -0.05) put(h, '#', 4);
    });
    V.forEach(v => { const p = rotate(v); if (p[2] > 0) put(p, 'o', 5); });
  },

  sphere() {
    const L = norm(C.light);
    for (let la = -90; la <= 90; la += 1.2) for (let lo = 0; lo < 360; lo += 1.2) {
      const p = rotate(sph(la, lo)); if (p[2] > 0) shade(p, Math.max(0, dot(p, L)));
    }
  },

  torus() {
    const R1 = 0.32, R2 = 0.68, L = norm(C.light);
    for (let th = 0; th < TAU; th += 0.07) for (let ph = 0; ph < TAU; ph += 0.025) {
      const cx = R2 + R1 * Math.cos(th), cy = R1 * Math.sin(th);
      const v = [cx * Math.cos(ph), cy, cx * Math.sin(ph)], n = [Math.cos(th) * Math.cos(ph), Math.sin(th), Math.cos(th) * Math.sin(ph)];
      const p = rotate(v, rot, rot * 0.6 + C.tilt), q = rotate(n, rot, rot * 0.6 + C.tilt), lum = dot(q, L);
      if (lum > 0) shade(p, lum);
    }
  },

  cube() {
    const s = 0.62, V = [];
    for (const x of [-s, s]) for (const y of [-s, s]) for (const z of [-s, s]) V.push([x, y, z]);
    V.forEach((a, i) => V.forEach((b, j) => { if (j > i && a.filter((n, k) => n !== b[k]).length === 1) segment(a, b); }));
    V.forEach(v => put(rotate(v), '+', 3));
  },

  terrain(t) {
    const L = norm(C.light);
    for (let x = -1.2; x <= 1.2; x += 0.02) for (let z = -1.2; z <= 1.2; z += 0.02) {
      const y = 0.12 * Math.sin(x * 4 + t / 900) * Math.cos(z * 3 + t / 1300) - 0.2;
      const p = rotate([x, y, z], 0.4, 0.55);
      shade(p, Math.max(0, Math.min(1, (y + 0.35) * 3)));
    }
  },

  constellation(t) {
    if (!SCENES._pts) SCENES._pts = Array.from({ length: 28 }, () => norm([Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]).map(n => n * (0.5 + Math.random() * 0.5)));
    const P = SCENES._pts;
    P.forEach((a, i) => P.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.45) segment(a, b, '.', 1, 24); }));
    P.forEach(v => { const p = rotate(v); put(p, p[2] > 0 ? 'o' : '+', 3); });
  },

  noise(t) {
    field((x, y) => 0.5 + 0.25 * Math.sin(x * 9 + t / 700) + 0.25 * Math.sin((x + y) * 7 - t / 1100) * Math.cos(y * 6 + t / 900));
  }
};

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = C.ink;
  for (let i = 0; i < N; i++) {
    if (buf[i] === ' ') continue;
    ctx.globalAlpha = pri[i] === 0 ? C.faintAlpha : 1;
    ctx.fillText(buf[i], (i % C.cols) * cw, Math.floor(i / C.cols) * lh);
  }
  ctx.globalAlpha = 1;
}

function frame(t) { clear(); SCENES[C.scene](t); draw(); }
function loop(t) {
  const dt = last ? t - last : 16; last = t;
  if (visible) { rot += (dt / 1000) * (TAU / C.secondsPerTurn); frame(t); }
  requestAnimationFrame(loop);
}

setup();
if (reduce) frame(0);
else { new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; }).observe(canvas); requestAnimationFrame(loop); }
addEventListener('resize', () => { setup(); if (reduce) frame(0); });
</script>
</body>
</html>
```

Switch subjects by changing `C.scene`. Add new subjects as new functions in `SCENES` using the helpers: `put` for lines and points, `segment` for straight edges, `shade` for lit surfaces, `field` for 2D effects.

## Recipes for other inputs

**Image to ASCII** (photo, illustration, product shot):

```js
function imageField(img) {
  const off = document.createElement('canvas'); off.width = C.cols; off.height = C.rows;
  const o = off.getContext('2d'); o.drawImage(img, 0, 0, C.cols, C.rows);
  const d = o.getImageData(0, 0, C.cols, C.rows).data;
  field((x, y) => { const i = (Math.round(y * C.rows) * C.cols + Math.round(x * C.cols)) * 4; return 1 - (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255; });
}
```

Invert the brightness for dark backgrounds. Images must come from the same origin or allow CORS.

**Text or logo**: draw the text or SVG onto an offscreen canvas, read the pixels, and either use the same field approach or collect filled pixels as 3D points (x, y, 0) and rotate them, adding depth copies at small z offsets for an extruded look.

**Morphing**: sample two shapes to the same number of points, then interpolate `a + (b - a) * ease(f)` per point each frame.

## Interaction ideas

- Drag to rotate: add pointer delta to `rot` and the tilt, ease back to auto spin on release
- Hover glow: raise alpha for cells within a radius of the cursor
- Scroll linked: drive `rot` or a morph value from scroll position instead of time
- Click to burst: push particle points outward and let them spring back

## Quality bar

- Line types or shading must read clearly at a glance, like the Istos reference
- Motion should be slow and calm; if it competes with the headline, slow it down
- Paint the whole frame once from the buffer, never cell by cell across frames
- Respect reduced motion and pause offscreen, every time