#!/usr/bin/env python3
"""Place a screenshot on a background, sized for social media.

Examples
  python frame.py shot.png --out-dir posts
  python frame.py shot.png --sizes square,portrait --bg ocean --chrome browser --url-text madebyfara.com
  python frame.py code.png --bg "#0f172a" --caption "Tokenised spacing in Lume" --footer "madebyfara.com"
  python frame.py page.png --sizes landscape --fit cover-top --bg photo.jpg

Sizes (pixels)
  square 1080x1080, portrait 1080x1350 (4:5 feed), story 1080x1920 (9:16),
  landscape 1200x675 (16:9, X and LinkedIn), wide 1920x1080, og 1200x630.
  Custom sizes as WIDTHxHEIGHT, e.g. 1600x900.

Backgrounds
  --bg template            any saved image background, picked at random
  --bg template:warm,dark  random, filtered by tags (warm, cool, dark, light, nature, desert, abstract, animal)
  --bg sand-dune           a saved background by name (see --list-bgs)
  --save-preset NAME       save the --bg you passed (image, hex, gradient) for reuse
"""
import argparse
import base64
import html
import json
import mimetypes
import os
import random
from pathlib import Path

from PIL import Image, ImageStat
from playwright.sync_api import sync_playwright

SIZES = {
    "square": (1080, 1080),
    "portrait": (1080, 1350),
    "story": (1080, 1920),
    "landscape": (1200, 675),
    "wide": (1920, 1080),
    "og": (1200, 630),
}

PRESETS = {
    "sunset": "linear-gradient(135deg,#ff9a8b 0%,#ff6a88 55%,#ff99ac 100%)",
    "ocean": "linear-gradient(135deg,#2e3192 0%,#1bffff 100%)",
    "midnight": "radial-gradient(120% 120% at 0% 0%,#312e81 0%,#0f172a 55%,#020617 100%)",
    "candy": "linear-gradient(135deg,#a18cd1 0%,#fbc2eb 100%)",
    "mint": "linear-gradient(135deg,#d4fc79 0%,#96e6a1 100%)",
    "peach": "linear-gradient(135deg,#ffecd2 0%,#fcb69f 100%)",
    "aurora": "radial-gradient(80% 80% at 10% 10%,#7c3aed 0%,transparent 60%),radial-gradient(80% 80% at 90% 90%,#06b6d4 0%,transparent 60%),#0b1020",
    "ember": "linear-gradient(135deg,#f12711 0%,#f5af19 100%)",
    "graphite": "linear-gradient(160deg,#3a3a3a 0%,#111 100%)",
    "paper": "#f4f1ea",
    "white": "#ffffff",
    "black": "#000000",
}
DARK_PRESETS = {"midnight", "aurora", "graphite", "black", "ocean", "ember"}
RANDOM_SEED = None


SKILL_BG_DIR = Path(__file__).resolve().parent.parent / "assets" / "backgrounds"
USER_DIR = Path(os.environ.get("SNAP_HOME", Path.home() / ".snap"))
USER_PRESETS = USER_DIR / "presets.json"
USER_BG_DIR = USER_DIR / "backgrounds"


def load_library():
    """All named backgrounds: built-in images, then the user's saved presets (which win on a name clash).
    Each entry: name, kind ('image' or 'css'), value (file path or CSS), dark, tags."""
    lib = {}
    manifest = SKILL_BG_DIR / "backgrounds.json"
    if manifest.exists():
        for m in json.loads(manifest.read_text()):
            lib[m["name"]] = {"name": m["name"], "kind": "image", "value": str(SKILL_BG_DIR / m["file"]),
                              "dark": m.get("dark", True), "tags": m.get("tags", []), "builtin": True}
    if USER_PRESETS.exists():
        for m in json.loads(USER_PRESETS.read_text()):
            val = m["value"]
            if m["kind"] == "image":
                val = str(USER_BG_DIR / val)
            lib[m["name"]] = {**m, "value": val, "builtin": False}
    return lib


def save_preset(name, bg, tags):
    """Save a background (gradient, hex, CSS or image path) under a name in the user's presets."""
    USER_DIR.mkdir(parents=True, exist_ok=True)
    presets = json.loads(USER_PRESETS.read_text()) if USER_PRESETS.exists() else []
    presets = [p for p in presets if p["name"] != name]
    if os.path.isfile(bg):
        USER_BG_DIR.mkdir(parents=True, exist_ok=True)
        im = Image.open(bg).convert("RGB")
        im.thumbnail((2400, 2400))
        fname = f"{name}.jpg"
        im.save(USER_BG_DIR / fname, quality=85)
        dark = ImageStat.Stat(im.convert("L")).mean[0] < 128
        presets.append({"name": name, "kind": "image", "value": fname, "dark": dark, "tags": tags})
    else:
        css, dark = resolve_bg(bg, {})[:2]
        presets.append({"name": name, "kind": "css", "value": css, "dark": dark, "tags": tags})
    USER_PRESETS.write_text(json.dumps(presets, indent=1))
    print(f"saved preset '{name}' to {USER_PRESETS}")


def pick_template(spec, lib, seed=None):
    """'template' picks any image background; 'template:warm' or 'template:warm,dark' filters by tags."""
    _, _, tag_str = spec.partition(":")
    tags = [t.strip() for t in tag_str.split(",") if t.strip()]
    pool = [e for e in lib.values() if e["kind"] == "image" and all(t in e["tags"] for t in tags)]
    if not pool:
        raise SystemExit(f"No template backgrounds match tags: {', '.join(tags)}")
    return random.Random(seed).choice(pool)


def data_uri(path):
    mime = mimetypes.guess_type(str(path))[0] or "image/png"
    return f"data:{mime};base64," + base64.b64encode(Path(path).read_bytes()).decode()


def image_dark(path):
    im = Image.open(path).convert("L")
    im.thumbnail((200, 200))
    return ImageStat.Stat(im).mean[0] < 128


def resolve_bg(bg, lib):
    """Returns (css, is_dark, label)."""
    if bg in ("template", "random") or bg.startswith("template:"):
        e = pick_template(bg, lib, RANDOM_SEED)
        return f"center/cover no-repeat url('{data_uri(e['value'])}')", e["dark"], e["name"]
    if bg in lib:
        e = lib[bg]
        if e["kind"] == "image":
            return f"center/cover no-repeat url('{data_uri(e['value'])}')", e["dark"], bg
        return e["value"], e["dark"], bg
    if bg in PRESETS:
        return PRESETS[bg], bg in DARK_PRESETS, bg
    if os.path.isfile(bg):
        return f"center/cover no-repeat url('{data_uri(bg)}')", image_dark(bg), Path(bg).stem
    if bg.startswith("#") and len(bg) in (4, 7):
        h = bg.lstrip("#")
        h = "".join(c * 2 for c in h) if len(h) == 3 else h
        r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
        return bg, (0.299 * r + 0.587 * g + 0.114 * b) < 140, bg
    return bg, True, "custom"  # raw CSS such as a custom gradient


def parse_size(name):
    if name in SIZES:
        return SIZES[name]
    w, _, h = name.lower().partition("x")
    return int(w), int(h)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("image", nargs="?", help="Screenshot to frame (PNG or JPG)")
    p.add_argument("--out-dir", default=".", help="Folder for the outputs")
    p.add_argument("--name", help="Base file name for outputs (defaults to the input name)")
    p.add_argument("--sizes", default="square,portrait,landscape", help="Comma list of sizes (see above)")
    p.add_argument("--bg", default="midnight", help="Preset or saved name, template[:tags], #hex, image path, or any CSS background")
    p.add_argument("--bg-blur", type=int, default=0, help="Blur image backgrounds by this many px (helps the shot stand out)")
    p.add_argument("--bg-dim", type=float, default=0, help="Darken the background, 0 to 1 (e.g. 0.25)")
    p.add_argument("--seed", type=int, help="Fix the random template pick so it can be repeated")
    p.add_argument("--save-preset", metavar="NAME", help="Save --bg under NAME for later use")
    p.add_argument("--tags", default="", help="Comma tags for --save-preset, e.g. warm,dark")
    p.add_argument("--list-bgs", action="store_true", help="List saved backgrounds and exit")
    p.add_argument("--padding", type=float, default=0.09, help="Margin around the shot as a share of the shorter side (default 0.09)")
    p.add_argument("--radius", type=int, default=14, help="Corner radius of the shot in px (default 14)")
    p.add_argument("--no-shadow", action="store_true", help="Turn the drop shadow off")
    p.add_argument("--chrome", choices=["none", "mac", "browser"], default="none",
                   help="Add a window frame: mac (traffic lights) or browser (with address bar)")
    p.add_argument("--chrome-theme", choices=["light", "dark"], default="light", help="Frame colour")
    p.add_argument("--url-text", default="", help="Text in the browser address bar")
    p.add_argument("--fit", choices=["contain", "cover-top"], default="contain",
                   help="contain shows the whole shot; cover-top fills the space and crops from the bottom")
    p.add_argument("--caption", help="Headline above the shot")
    p.add_argument("--footer", help="Small text below the shot, e.g. your handle or site")
    p.add_argument("--text-color", help="Colour for caption and footer (auto if omitted)")
    p.add_argument("--font", default="Inter, 'SF Pro Display', system-ui, sans-serif", help="CSS font stack for text")
    p.add_argument("--hires", action="store_true", help="Export at 2x the listed size")
    p.add_argument("--format", choices=["png", "jpg"], default="png")
    a = p.parse_args()

    global RANDOM_SEED
    RANDOM_SEED = a.seed
    lib = load_library()

    if a.list_bgs:
        for e in lib.values():
            kind = "saved" if not e["builtin"] else "built-in"
            print(f"{e['name']:<18} {e['kind']:<6} {kind:<9} {'dark' if e['dark'] else 'light':<6} {', '.join(e.get('tags', []))}")
        print("gradients:", ", ".join(PRESETS))
        return

    if a.save_preset:
        save_preset(a.save_preset, a.bg, [t.strip() for t in a.tags.split(",") if t.strip()])
        lib = load_library()
        if not a.image:
            return

    if not a.image:
        p.error("image is required")

    src = Path(a.image)
    base = a.name or src.stem
    out_dir = Path(a.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    iw, ih = Image.open(src).size
    bg_css, bg_dark, bg_label = resolve_bg(a.bg, lib)
    print(f"background: {bg_label}")
    if a.bg_dim > 0:
        bg_dark = True
    text_col = a.text_color or ("#ffffff" if bg_dark else "#111111")
    img_uri = data_uri(src)

    dark_chrome = a.chrome_theme == "dark"
    bar_bg = "#2a2a2e" if dark_chrome else "#ececef"
    bar_line = "rgba(255,255,255,.08)" if dark_chrome else "rgba(0,0,0,.08)"
    pill_bg = "#1c1c1f" if dark_chrome else "#ffffff"
    pill_col = "rgba(255,255,255,.6)" if dark_chrome else "rgba(0,0,0,.55)"
    shadow = "none" if a.no_shadow else "0 30px 80px -20px rgba(0,0,0,.55), 0 12px 30px -12px rgba(0,0,0,.35)"

    written = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for size_name in [s.strip() for s in a.sizes.split(",") if s.strip()]:
            W, H = parse_size(size_name)
            short = min(W, H)
            pad = round(short * a.padding)
            cap_size = round(short * 0.045)
            foot_size = round(short * 0.022)
            cap_h = round(cap_size * 1.25 * 2 + pad * 0.5) if a.caption else 0
            foot_h = round(foot_size * 1.4 + pad * 0.4) if a.footer else 0
            bar_h = 0 if a.chrome == "none" else max(28, round(short * 0.04))

            avail_w = W - 2 * pad
            avail_h = H - 2 * pad - cap_h - foot_h - bar_h

            if a.fit == "cover-top":
                # Fill the width, then crop any extra height from the bottom.
                disp_w = avail_w
                disp_h = min(round(ih * disp_w / iw), avail_h)
                if round(ih * disp_w / iw) < avail_h:  # short image: behave like contain
                    s = min(avail_w / iw, avail_h / ih)
                    disp_w, disp_h = round(iw * s), round(ih * s)
            else:
                s = min(avail_w / iw, avail_h / ih)
                disp_w, disp_h = round(iw * s), round(ih * s)

            dots = '<div class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>'
            bar = ""
            if a.chrome == "mac":
                bar = f'<div class="bar">{dots}</div>'
            elif a.chrome == "browser":
                bar = f'<div class="bar">{dots}<div class="pill">{html.escape(a.url_text)}</div></div>'

            cap = f'<div class="cap">{html.escape(a.caption)}</div>' if a.caption else ""
            foot = f'<div class="foot">{html.escape(a.footer)}</div>' if a.footer else ""

            page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
            html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden}}
            body{{position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:center;justify-content:center;
              font-family:{a.font};color:{text_col};{'text-shadow:0 1px 14px rgba(0,0,0,.35);' if bg_dark else ''}box-sizing:border-box;padding:{pad}px}}
            body::before{{content:"";position:fixed;inset:{-2 * a.bg_blur}px;z-index:-2;background:{bg_css};
              filter:blur({a.bg_blur}px)}}
            body::after{{content:"";position:fixed;inset:0;z-index:-1;background:rgba(0,0,0,{a.bg_dim})}}
            .cap{{font-size:{cap_size}px;font-weight:700;line-height:1.25;letter-spacing:-0.02em;text-align:center;
              max-width:{avail_w}px;margin-bottom:{round(pad * 0.5)}px}}
            .foot{{font-size:{foot_size}px;font-weight:500;opacity:.75;margin-top:{round(pad * 0.4)}px;letter-spacing:.01em}}
            .win{{width:{disp_w}px;border-radius:{a.radius}px;overflow:hidden;box-shadow:{shadow};flex:none;
              {'' if a.chrome == 'none' else f'background:{bar_bg};'}}}
            .bar{{height:{bar_h}px;display:flex;align-items:center;gap:{round(bar_h * .4)}px;padding:0 {round(bar_h * .45)}px;
              border-bottom:1px solid {bar_line};box-sizing:border-box}}
            .dots{{display:flex;gap:{round(bar_h * .26)}px}}
            .dots i{{width:{round(bar_h * .36)}px;height:{round(bar_h * .36)}px;border-radius:50%;display:block}}
            .pill{{flex:1;height:{round(bar_h * .6)}px;border-radius:{round(bar_h * .3)}px;background:{pill_bg};color:{pill_col};
              font-size:{round(bar_h * .34)}px;display:flex;align-items:center;justify-content:center;font-family:{a.font};
              margin-right:{round(bar_h * 1.4)}px;white-space:nowrap;overflow:hidden}}
            .shot{{width:{disp_w}px;height:{disp_h}px;background:url('{img_uri}') top center/{disp_w}px auto no-repeat;display:block}}
            </style></head><body>{cap}<div class="win">{bar}<div class="shot"></div></div>{foot}</body></html>"""

            pg = browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=2 if a.hires else 1)
            pg.set_content(page)
            pg.evaluate("document.fonts.ready")
            label = size_name if size_name in SIZES else f"{W}x{H}"
            out = out_dir / f"{base}-{label}.{a.format}"
            if a.format == "jpg":
                pg.screenshot(path=str(out), type="jpeg", quality=92)
            else:
                pg.screenshot(path=str(out))
            pg.close()
            written.append(str(out))

            s_up = disp_w * (2 if a.hires else 1) / iw
            if s_up > 1.05:
                print(f"note: {label} enlarges the shot {s_up:.1f}x; capture at a higher --scale for sharper output")
        browser.close()

    for w in written:
        print(w)


if __name__ == "__main__":
    main()
