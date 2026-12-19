---
name: website-walkthrough
description: Turn a public website into a short motion design walkthrough video (MP4 with a generated music bed and sound effects, no voice). Use when Francis asks to make a motion presentation, walkthrough video, promo reel, showcase or "video tour" of a website or web app from its URL. Captures screenshots with Playwright, plans a storyboard, animates it with Remotion and renders the video.
---

# Website walkthrough video

Produces a 25 to 45 second, 1920x1080 MP4 that walks a public viewer through a website: an intro card, smooth scrolls through the key pages inside a browser frame, a mobile view, zoomed focus moments on standout sections, and an outro with the URL. Sound is a royalty free music bed and sound effects synthesised by the skill, synced to every cut. No voice over. Motion, sound and short on-screen captions carry the story.

The audience is the general public, so the video answers one question: "what is this site and what can I do on it?" It is a tour, not a design critique.

## Requirements

Run this in Claude Code on a machine with normal internet access. It needs Node 18+, and it downloads Chromium (Playwright) and a headless Chrome (Remotion) on first run. A sandbox with a network allowlist will not be able to load arbitrary websites.

## Workflow

Track these steps in a task list. Do not skip the still check in step 5.

### 1. Confirm the brief

Ask only for what is missing:
- **URL** (required)
- **Length**: default 30 seconds
- **Pages to feature**: default is the homepage plus up to 3 key pages found in the main navigation
- **Anything to avoid** (pages, sections, pricing, etc.)
- **Sound**: default is generated music in the `bright` mood plus sound effects. Other options: `calm` or `bold` mood, effects only, no sound, or Francis's own licensed track

Only capture pages that are publicly reachable. Never sign in, bypass a paywall, solve a CAPTCHA or submit forms.

### 2. Set up a project

```bash
SKILL_DIR=<path to this skill folder>
bash "$SKILL_DIR/scripts/setup.sh" <project-folder-name>
```

This copies `template/` into a new folder, installs dependencies and downloads Chromium. Every later command runs inside that project folder.

### 3. Capture the site

```bash
node "$SKILL_DIR/scripts/capture.mjs" https://example.com --pages 4
# optional: --only /,/pricing,/about   (exact paths instead of auto discovery)
```

Writes into `public/captures/`:
- `<page>-desktop.png` full page at 1440px wide (2x density)
- `<page>-mobile.png` full page at 390px wide (3x density)
- `manifest.json` with each page's title, image sizes in CSS pixels, section headings with their vertical positions, the site name, description, favicon and detected brand colours and fonts

The script dismisses common cookie banners and scrolls each page first so lazy images and scroll animations load. If a page captures badly (blank areas, an overlay covering content), say so and either retry that page or drop it.

### 4. Look, then write the storyboard

**Open the screenshots with Read before planning.** Pick scenes from what is actually on the page, not from headings alone. Then write `src/storyboard.json`. The schema and every scene type are in `references/storyboard.md`; read it before writing.

Story shape for a 30 second video:

| Beat | Scene | Seconds |
|---|---|---|
| Hook | `intro`: site name and a one line promise | 3 |
| First impression | `desktopScroll` of the homepage hero into the first sections | 6 to 7 |
| Standout moment | `focus` on the most distinctive section (product shot, feature grid, pricing) | 4 to 5 |
| Depth | `desktopScroll` of one or two key pages | 5 to 6 each |
| Everywhere | `split` (desktop and mobile side by side) or `mobileScroll` | 5 |
| Close | `outro` with the URL | 3 |

Rules:
- **Captions are short and plain.** 2 to 6 words, written for a member of the public: "Browse fresh groceries", not "Product listing grid". Take the meaning from the page; do not invent features or claims the site does not make.
- **Scroll distances must feel calm.** Roughly 400 to 700 CSS pixels per second of scene. Never scroll the whole page in one scene; pick the best stretch with `scrollFrom` and `scrollTo` using the section positions in `manifest.json`.
- **Focus regions come from real coordinates.** Use section `y` values from the manifest and check the region against the screenshot.
- Use the site's detected accent colour for `theme.accent` unless it has poor contrast on the dark background; then fall back to white.
- Keep the total between 25 and 45 seconds.

### 5. Build the soundtrack

Set the sound in `storyboard.json` (see the Audio section of `references/storyboard.md`), then:

```bash
node "$SKILL_DIR/scripts/soundtrack.mjs"
```

This writes `public/audio/soundtrack.wav`, timed to the final scene lengths, and adds `"soundtrack"` to the storyboard. **Rerun it whenever a scene duration changes**, or the whooshes will drift off the cuts.

What it creates:
- **Music bed**: soft pads, bass, light drums and an arpeggio. Drums enter after the intro and drop out for the outro. Fades in and out.
- **Effects**: an impact under the intro title, a whoosh across every cut, a soft tick as captions land, a chime when the outro URL appears.
- Mixed to about -15 LUFS, the usual loudness for web video.

Only use a music file if Francis provides it and confirms he has the rights to it. Never download music from the web for him.

### 6. Check stills before rendering

```bash
node "$SKILL_DIR/scripts/stills.mjs"
```

Renders one frame from the middle of every scene into `out/stills/`. Open every still with Read and check: the caption is readable and not covering key content, the focus region shows what you intended, nothing is cropped awkwardly, the browser and phone frames look clean. Fix the storyboard and rerun until all stills pass.

### 7. Render

```bash
npx remotion render Walkthrough out/walkthrough.mp4
```

Takes one to a few minutes. For a quick draft add `--scale=0.5`.

### 8. Deliver

Give Francis the path to `out/walkthrough.mp4`, the total length, the sound settings used, and a one line list of the scenes. Remind him that most social feeds autoplay muted, so the video must still read without sound. Offer one concrete next step (for example a 9:16 cut for social, or swapping a scene).

## Adjusting the look

Visual constants (frame sizes, easing, background, type scale) live in `template/src/theme.ts`. Per video changes go in `storyboard.json` (`theme.accent`, `theme.background`, `theme.font`). If Francis wants a different house style, change `theme.ts` in the skill's template so every future video picks it up.

## Troubleshooting

- **Site blocks headless browsers or shows a challenge page**: stop and tell Francis. Do not try to get around it. He can provide screenshots manually instead: put them in `public/captures/` and write the manifest entries by hand.
- **Huge pages**: capture is capped at 12,000 CSS pixels tall per page, which is plenty for a tour.
- **Fonts look generic**: the video uses Inter if installed, otherwise the system sans. Install Inter locally for the intended look.
- **Remotion cannot find a browser**: run `npx remotion browser ensure`.
- **Using an existing Chrome instead of the downloads**: set `CHROME_PATH=/path/to/chrome` for `capture.mjs` and `stills.mjs`, and add `--browser-executable=$CHROME_PATH` to the render command.
- **The template's `src/storyboard.json` is an example** (a fictional site called Freshly). Always overwrite it for the real site.
