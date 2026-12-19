#!/usr/bin/env python3
"""Render a code snippet as an editor style window PNG (transparent outside the window).

Examples
  python render_code.py src/app.tsx --lines 12-40 --out snippet.png
  python render_code.py utils.py --theme dracula --title "utils.py" --out code.png
  pbpaste | python render_code.py - --lang ts --out code.png
"""
import argparse
import html
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name, guess_lexer, guess_lexer_for_filename
from pygments.styles import get_style_by_name
from pygments.util import ClassNotFound

LIGHT_THEMES = {"default", "github-light", "xcode", "vs", "friendly", "solarized-light", "gruvbox-light",
                "paraiso-light", "tango", "colorful", "lovelace", "manni", "pastie", "trac", "emacs", "autumn",
                "borland", "murphy", "perldoc", "rainbow_dash", "stata-light", "staroffice", "sas", "igor", "bw"}


def pick_lexer(code, filename, lang):
    if lang:
        return get_lexer_by_name(lang)
    if filename:
        try:
            return guess_lexer_for_filename(filename, code)
        except ClassNotFound:
            pass
    try:
        return guess_lexer(code)
    except ClassNotFound:
        return get_lexer_by_name("text")


def dedent_block(lines):
    indents = [len(l) - len(l.lstrip()) for l in lines if l.strip()]
    cut = min(indents) if indents else 0
    return [l[cut:] for l in lines]


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("source", help="Code file path, or - to read from stdin")
    p.add_argument("--out", required=True, help="Output PNG path")
    p.add_argument("--lines", help="Line range to include, e.g. 10-42 (1 based, inclusive)")
    p.add_argument("--lang", help="Language name for highlighting (auto detected if omitted)")
    p.add_argument("--theme", default="one-dark", help="Pygments theme (default one-dark)")
    p.add_argument("--title", help="Text in the title bar (defaults to the file name)")
    p.add_argument("--no-title", action="store_true", help="Hide the title text")
    p.add_argument("--line-numbers", action="store_true", help="Show line numbers")
    p.add_argument("--font-size", type=int, default=18, help="Code font size in CSS px (default 18)")
    p.add_argument("--max-width", type=int, default=1100, help="Max window width in CSS px; long lines wrap")
    p.add_argument("--min-width", type=int, default=520, help="Min window width in CSS px")
    p.add_argument("--highlight", help="Lines to emphasise within the snippet, e.g. 3,5-7 (relative to snippet)")
    p.add_argument("--no-dedent", action="store_true", help="Keep the original indentation")
    p.add_argument("--scale", type=float, default=2, help="Device pixel ratio (default 2)")
    a = p.parse_args()

    if a.source == "-":
        code, filename = sys.stdin.read(), None
    else:
        path = Path(a.source)
        code, filename = path.read_text(encoding="utf-8", errors="replace"), path.name

    lines = code.expandtabs(4).splitlines()
    start = 1
    if a.lines:
        s, _, e = a.lines.partition("-")
        start, end = int(s), int(e or s)
        lines = lines[start - 1:end]
    if not a.no_dedent:
        lines = dedent_block(lines)
    while lines and not lines[-1].strip():
        lines.pop()
    code = "\n".join(lines) + "\n"

    emph = set()
    if a.highlight:
        for part in a.highlight.split(","):
            s, _, e = part.partition("-")
            emph.update(range(int(s), int(e or s) + 1))

    lexer = pick_lexer(code, filename, a.lang)
    style = get_style_by_name(a.theme)
    fmt = HtmlFormatter(style=style, nowrap=True)
    body = highlight(code, lexer, fmt)
    css = fmt.get_style_defs(".code")
    bg = style.background_color or "#1e1e1e"
    is_light = a.theme in LIGHT_THEMES
    bar = "rgba(0,0,0,0.04)" if is_light else "rgba(255,255,255,0.04)"
    title_col = "rgba(0,0,0,0.55)" if is_light else "rgba(255,255,255,0.55)"
    ln_col = "rgba(0,0,0,0.3)" if is_light else "rgba(255,255,255,0.28)"
    border = "rgba(0,0,0,0.08)" if is_light else "rgba(255,255,255,0.08)"
    hl_bg = "rgba(0,0,0,0.06)" if is_light else "rgba(255,255,255,0.07)"

    # Wrap each rendered line so line numbers and emphasis line up even when lines wrap.
    rows = []
    for i, ln in enumerate(body.rstrip("\n").split("\n"), 1):
        cls = "row hl" if i in emph else "row"
        num = f'<span class="ln">{start + i - 1 if a.lines else i}</span>' if a.line_numbers else ""
        rows.append(f'<div class="{cls}">{num}<span class="src">{ln or " "}</span></div>')

    title = "" if a.no_title else html.escape(a.title or filename or "")
    page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
    html,body{{margin:0;background:transparent}}
    {css}
    .win{{display:inline-block;min-width:{a.min_width}px;max-width:{a.max_width}px;background:{bg};
      border-radius:14px;border:1px solid {border};overflow:hidden}}
    .bar{{height:44px;display:flex;align-items:center;padding:0 16px;background:{bar};position:relative}}
    .dots{{display:flex;gap:8px}} .dots i{{width:12px;height:12px;border-radius:50%;display:block}}
    .t{{position:absolute;left:0;right:0;text-align:center;font:500 13px Inter,system-ui,sans-serif;color:{title_col}}}
    .code{{padding:18px 24px 26px;font-family:"JetBrains Mono","SF Mono","Fira Code",Menlo,Consolas,"DejaVu Sans Mono",monospace;
      font-size:{a.font_size}px;line-height:1.6;background:transparent}}
    .row{{display:flex;white-space:pre-wrap;word-break:break-word;margin:0 -24px;padding:0 24px}}
    .row.hl{{background:{hl_bg}}} .row.hl span{{background:transparent}}
    .ln{{flex:none;width:2.6em;color:{ln_col};user-select:none;text-align:right;padding-right:1.2em}}
    .src{{flex:1}}
    </style></head><body><div class="win" id="win">
    <div class="bar"><div class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div><div class="t">{title}</div></div>
    <div class="code">{''.join(rows)}</div></div></body></html>"""

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        pg = browser.new_page(viewport={"width": a.max_width + 100, "height": 800}, device_scale_factor=a.scale)
        pg.set_content(page)
        pg.evaluate("document.fonts.ready")
        pg.locator("#win").screenshot(path=a.out, omit_background=True)
        browser.close()
    print(a.out)


if __name__ == "__main__":
    main()
