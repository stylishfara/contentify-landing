# Storyboard reference

`src/storyboard.json` drives the whole video. Scenes play in order, back to back. Every scene has a `duration` in seconds and an optional `caption`.

All image paths are relative to `public/` (for example `captures/home-desktop.png`). All sizes and positions are **CSS pixels**, taken from `public/captures/manifest.json`, not image pixels.

```json
{
  "theme": { "accent": "#3B82F6", "background": "#0B0B0F", "font": "Inter, system-ui, sans-serif" },
  "scenes": [ ... ]
}
```

`theme` is optional. Any key left out falls back to `template/src/theme.ts`.

## Scene types

### intro
Site name with an optional one line promise and icon.
```json
{ "type": "intro", "duration": 3, "title": "Grocely", "subtitle": "Groceries delivered across Abuja", "icon": "captures/icon.png" }
```
Write the subtitle from the site's own description or hero line. Keep it under 8 words.

### desktopScroll
A browser frame (1440x900 viewport) that glides from `scrollFrom` to `scrollTo`.
```json
{
  "type": "desktopScroll", "duration": 6, "caption": "Fresh produce, fast",
  "url": "grocely.ng",
  "image": "captures/home-desktop.png", "imageWidth": 1440, "imageHeight": 6200,
  "scrollFrom": 0, "scrollTo": 2400
}
```
`scrollTo` is the top of the visible window, so the last thing seen is `scrollTo` to `scrollTo + 900`. Values past the end of the page are clamped. Use `scrollFrom = scrollTo` for a still shot.

### mobileScroll
A phone (390x844 viewport) beside a large caption.
```json
{
  "type": "mobileScroll", "duration": 5, "caption": "Just as easy on your phone", "side": "right",
  "image": "captures/home-mobile.png", "imageWidth": 390, "imageHeight": 9800,
  "scrollFrom": 0, "scrollTo": 2200
}
```
`side` puts the phone on the `right` (default) or `left`. Mobile pages are long, so scroll about 400 to 500 CSS px per second.

### split
Desktop browser with the phone overlapping its corner, both scrolling. Good for a "works everywhere" beat.
```json
{
  "type": "split", "duration": 5, "caption": "Works on every screen", "url": "grocely.ng",
  "desktop": { "image": "captures/home-desktop.png", "imageWidth": 1440, "imageHeight": 6200, "scrollFrom": 0, "scrollTo": 900 },
  "mobile":  { "image": "captures/home-mobile.png",  "imageWidth": 390,  "imageHeight": 9800, "scrollFrom": 0, "scrollTo": 1400 }
}
```

### focus
Starts on a wide view of the page and pushes in until `region` fills the frame. Use it for the single most distinctive section.
```json
{
  "type": "focus", "duration": 4.5, "caption": "Track every order",
  "image": "captures/home-desktop.png", "imageWidth": 1440, "imageHeight": 6200,
  "region": { "x": 120, "y": 2650, "width": 1200, "height": 680 }
}
```
Pick a region with roughly a 16:9 shape (width about 1.8 times height) so it fills the frame cleanly. Use the section `y` positions in the manifest, then confirm against the screenshot.

### outro
Closing line and the URL in a pill.
```json
{ "type": "outro", "duration": 3, "title": "Start shopping today", "url": "grocely.ng", "icon": "captures/icon.png" }
```
Show the URL without `https://` or `www.`.

## Audio

Optional `audio` block. Everything has a default.

```json
"audio": { "music": "generated", "mood": "bright", "musicVolume": 0.55, "sfx": true, "sfxVolume": 0.7 }
```

| Key | Values | Default |
|---|---|---|
| `music` | `"generated"`, `"none"`, or a path in `public/` such as `"audio/track.mp3"` | `"generated"` |
| `mood` | `"bright"` (108 bpm, upbeat), `"calm"` (84 bpm, light drums), `"bold"` (120 bpm, punchy) | `"bright"` |
| `musicVolume` | 0 to 1 | 0.55 |
| `sfx` | `true` or `false` | `true` |
| `sfxVolume` | 0 to 1 | 0.7 |

Match the mood to the site: `calm` for health, finance and professional services, `bright` for consumer products and shops, `bold` for tech launches, events and sport.

`soundtrack` is written by `scripts/soundtrack.mjs`. Do not set it by hand.

## Timing notes

- Each scene fades in over 0.6 seconds and out over 0.4 seconds, so a scene under 3 seconds feels rushed.
- Scrolls hold for the first 0.6 seconds and ease in and out, so the visible glide is shorter than the scene.
- Aim for 6 to 8 scenes in a 30 second video.
