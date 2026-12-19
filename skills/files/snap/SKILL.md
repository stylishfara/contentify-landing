---
name: snap
description: Turn a website, part of a web page, or a code snippet into polished social media images. Captures the screenshot, places it on a styled background with optional window frame, caption and footer, and exports square, portrait, landscape or story sizes. Includes a library of saved image backgrounds ("template") and lets new ones be saved. Use when Francis asks to screenshot a site, section, component or code for a post, or says things like "make this into a post", "snap this code for LinkedIn", "social image of my homepage", "use a template bg".
---

# Snap

Three scripts in `scripts/` do the work. Run them with Python 3; they need Playwright, Pygments and Pillow.

## One time setup

Check first with `python3 -c "import playwright, pygments, PIL"`. If anything is missing:

```bash
pip install playwright pygments pillow
python3 -m playwright install chromium
```

## Quick prompt format

Francis usually calls the skill with a few short lines, in any order, for example:

```
/snap
madebyfara
visuals grid
landscape
template warm
dim a bit
```

Read each line as one of these, whatever the order:

| He writes | Meaning | Flag |
|---|---|---|
| a site name or URL (`madebyfara`, `contentify.dev`) | **site** | URL to capture; bare names get `https://` and `.com` only if no other domain is given |
| a page or part (`visuals`, `about`, `pricing section`, `hero`, `grid`) | **page / part** | path, button to click, or `--selector` |
| `square`, `portrait`, `landscape`, `story`, `og`, `wide`, `all`, or a platform (`linkedin`, `x`, `instagram`, `stories`) | **size** | `--sizes`; LinkedIn and X mean landscape, Instagram means square and portrait, Stories and Reels mean story, `all` means square,portrait,landscape,story |
| `template`, `template <tags>`, a saved name (`sand-dune`), a gradient preset (`candy`), or a colour | **background** | `--bg template`, `--bg template:<tags>`, `--bg <name>` |
| `dim`, `dark overlay`, `black a bit`, `darker` | **black overlay** on the background | `--bg-dim`: "a bit" or no amount 0.25, "more" or "darker" 0.45, "heavy" 0.6, or a percentage he gives |
| `blur` | blur the background | `--bg-blur 12` |
| `site name`, `with url`, `show the domain`, `footer` | **show the site name** | see below |
| `caption: ...` | caption text | `--caption` |
| `dark mode`, `mobile` | capture options | `--dark`, 390x844 viewport |

Anything he leaves out uses the defaults. Don't ask him to fill in missing lines; only ask if the site itself is unclear.

**Site name is off by default.** Websites get `--chrome mac` (window with traffic lights, no address bar) and no footer. Only when he asks for the site name: use `--chrome browser --url-text <domain/path>`, and add `--footer <domain>` if he says footer.

## Shortcuts Francis uses

* "my site", "my portfolio", "madebyfara": https://madebyfara.com
* "visuals page" or "visuals": https://madebyfara.com/visuals.html. It opens in Wall view; "grid" means click the **Grid** button in the Layout toggle and wait about 2 seconds for the cards to settle before capturing.
* Other pages: /writing.html, /lab.html, /about-me.html, and case studies such as /walletwise.html.
* "template bg", "template background", "one of my backgrounds", "use a template": `--bg template` (random pick from his saved image backgrounds). "warm template", "dark template", "desert one" and so on: `--bg template:<tags>`.

## Workflow

1. **Work out the source** from the request.
   * A URL, or "my site", "the pricing section", "localhost": use `capture_web.py`.
   * A file, a function, a line range, or pasted code: use `render_code.py`.
2. **Capture**, writing intermediate files to a temporary folder.
3. **Frame** with `frame.py`, writing final images to `./social-posts/` in the current project unless Francis names another folder.
4. **Look at every output** (open the PNGs with the Read tool) before reporting back. Check the shot is not tiny, cropped wrongly, or covered by cookie banners and pop ups. Fix and rerun if so.
5. Report the file paths in one or two lines. No long recap.

Ask a question only if the source is unclear (for example "the hero" on a site with no obvious hero). Otherwise pick the defaults below and say which ones you used.

## Defaults

* Sizes: `square,portrait,landscape` (1080x1080, 1080x1350, 1200x675). Add `story` (1080x1920) when he mentions Stories, Reels or TikTok. Use `og` (1200x630) for link previews.
* Background: `midnight` for code, `candy` or `peach` for light websites, `aurora` for dark websites, unless he asks for a template or names a background.
* Template backgrounds: add `--bg-blur 10` for busy photos (animals, mountains, forests) so the shot stands out; say which background was picked (the script prints `background: <name>`), so he can ask for the same one again by name.
* Websites get `--chrome mac`, with no site name anywhere (no address bar text, no footer) unless he asks for it. Code needs no frame because `render_code.py` draws its own editor window.
* Captions only when he gives the text or asks for one. Keep them short (under about 8 words) and in British English, with no dashes.

## capture_web.py

```bash
python3 scripts/capture_web.py --url https://madebyfara.com --out /tmp/shot.png
python3 scripts/capture_web.py --url https://site.com --selector "#pricing" --element-padding 24 --out /tmp/pricing.png
python3 scripts/capture_web.py --url http://localhost:3000 --width 390 --height 844 --out /tmp/mobile.png
```

Useful flags: `--selector` (one element), `--clip x,y,w,h`, `--full-page`, `--width/--height` (viewport, default 1440x900), `--scale` (default 2 for crisp output), `--dark`, `--hide "<css>"` (repeatable; use for cookie banners, chat widgets, sticky headers), `--scroll-to`, `--wait`.

Finding the right part: if he describes a section in words ("the testimonials"), load the page first and inspect its HTML to find a selector (id, class, or `section:has(h2:text("Testimonials"))` style). Prefer a selector over `--full-page`, because a tall full page shrinks to unreadable size in a square post. For a phone view, use a 390x844 viewport.

## render_code.py

```bash
python3 scripts/render_code.py src/components/BalanceCard.tsx --lines 12-40 --out /tmp/code.png
python3 scripts/render_code.py utils.py --theme dracula --line-numbers --highlight 3,7-9 --out /tmp/code.png
```

Flags: `--lines a-b`, `--lang` (auto detected otherwise), `--theme` (default `one-dark`; others include `dracula`, `github-dark`, `nord`, `monokai`, `night-owl`, `gruvbox-dark`, and light ones `xcode`, `solarized-light`, `default`), `--title`, `--no-title`, `--line-numbers`, `--highlight` (lines relative to the snippet), `--font-size` (default 18), `--max-width` (default 1100 CSS px; long lines wrap past this).

Keep snippets to roughly 10 to 25 lines so text stays readable on a phone. For `portrait` or `story`, render with `--max-width 760` so the window is narrower and the code bigger in the frame. If lines wrap badly at that width, raise it a little rather than shrinking the font.

## frame.py

```bash
python3 scripts/frame.py /tmp/shot.png --out-dir social-posts --name homepage \
  --bg template:warm --bg-dim 0.25 --chrome mac
python3 scripts/frame.py /tmp/code.png --out-dir social-posts --bg midnight \
  --caption "A balance card with a privacy toggle" --sizes square,portrait,story
```

Flags:
* `--sizes`: any of `square, portrait, story, landscape, wide, og`, or custom `WIDTHxHEIGHT`.
* `--bg`: a gradient preset (`sunset, ocean, midnight, candy, mint, peach, aurora, ember, graphite, paper, white, black`), a saved background name, `template` or `template:<tags>`, a hex colour, an image path, or any CSS background such as a custom gradient.
* `--bg-blur N` blurs image backgrounds; `--bg-dim 0.3` darkens them; `--seed N` repeats the same random pick.
* `--list-bgs` lists every saved background with its tags.
* `--chrome none|mac|browser`, `--chrome-theme light|dark`, `--url-text`.
* `--fit contain` (whole shot) or `cover-top` (fills the width and crops the bottom; good for tall pages in landscape).
* `--padding` (share of the shorter side, default 0.09), `--radius`, `--no-shadow`.
* `--caption`, `--footer`, `--text-color`, `--font`.
* `--hires` exports at 2x; `--format jpg` for smaller files.

Outputs are named `<name>-<size>.png`. The script prints a note when a shot is being enlarged; recapture with a higher `--scale` if so.

## Background library

Built-in image backgrounds live in `assets/backgrounds/` with a manifest, `backgrounds.json` (name, file, dark, source, tags). Current set: coral-wave, orange-wave, night-meadow, coastline, mojave-night, mojave-day, surface-lake, misty-valley, alpine-sunset, mirror-lake, sand-dune, desert-aerial, sand-ripples, white-sand, great-wall, forest-light, wildflower, black-cat, owl, badger. Tags: warm, cool, dark, light, nature, desert, abstract, animal.

Saving a new one: when he shares an image or asks you to find or design a background and then says "save this as X":

```bash
python3 scripts/frame.py --bg path/to/image.jpg --save-preset X --tags warm,nature
python3 scripts/frame.py --bg "linear-gradient(135deg,#0f3d2e,#c9a227)" --save-preset forest-gold --tags warm,dark
```

Saved presets go to `~/.snap/` (presets.json plus a backgrounds folder), outside the skill, because files inside a synced skill are replaced at each sync. Saved image presets join the `template` pool. Never write into `assets/backgrounds/` from Claude Code; to make a background permanent across machines, it has to be added to the skill itself from claude.ai.

Finding new backgrounds: for a colour or mood ("deep green and gold"), write a CSS gradient yourself. For photos, only use Unsplash or Pexels images, download the full image, show him the result, and save it only when he says so.

## Where it runs

* **Claude Code on his Mac:** everything runs locally, including `capture_web.py`.
* **A claude.ai chat or other cloud session:** the workspace usually cannot reach outside websites, so `capture_web.py` fails with a proxy or 403 error. Then capture the page in the cloud browser instead (`browser_resize` to 1440x900, navigate, click what is needed, `browser_take_screenshot` with `save: true`), find the saved PNG path in the tool result, crop off any scrollbar on the right, and pass it to `frame.py`. The built-in browser pane cannot save files, so use the cloud browser for this step. The workspace has the skill's scripts too, so `frame.py` runs there.

## Notes

* Brand colours: if he asks for a Lume or madebyfara look, pass the hex colour or a CSS gradient built from those tokens via `--bg`.
* Pages behind a login cannot be reached by the headless browser. Ask him for a screenshot file instead and go straight to `frame.py`, which works on any PNG or JPG.
