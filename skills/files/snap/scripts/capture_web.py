#!/usr/bin/env python3
"""Capture a website, or one part of it, as a high resolution PNG.

Examples
  python capture_web.py --url https://madebyfara.com --out hero.png
  python capture_web.py --url https://example.com --selector "#pricing" --out pricing.png
  python capture_web.py --url https://example.com --full-page --out page.png
  python capture_web.py --url http://localhost:3000 --width 390 --height 844 --out mobile.png
"""
import argparse
import sys
import time

from playwright.sync_api import sync_playwright


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--url", required=True, help="Page to capture (http, https or file://)")
    p.add_argument("--out", required=True, help="Output PNG path")
    p.add_argument("--selector", help="CSS selector of the element to capture (first match)")
    p.add_argument("--clip", help="Region to capture as x,y,width,height in CSS pixels")
    p.add_argument("--full-page", action="store_true", help="Capture the whole scrollable page")
    p.add_argument("--width", type=int, default=1440, help="Viewport width in CSS pixels (default 1440)")
    p.add_argument("--height", type=int, default=900, help="Viewport height in CSS pixels (default 900)")
    p.add_argument("--scale", type=float, default=2, help="Device pixel ratio (default 2, for crisp output)")
    p.add_argument("--dark", action="store_true", help="Ask the page for its dark colour scheme")
    p.add_argument("--wait", type=int, default=1200, help="Extra wait after load, in ms (default 1200)")
    p.add_argument("--hide", action="append", default=[], help="CSS selector to hide, e.g. a cookie banner. Repeatable")
    p.add_argument("--scroll-to", help="CSS selector to scroll into view before capturing the viewport")
    p.add_argument("--element-padding", type=int, default=0, help="Extra CSS pixels around --selector")
    a = p.parse_args()

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(
            viewport={"width": a.width, "height": a.height},
            device_scale_factor=a.scale,
            color_scheme="dark" if a.dark else "light",
        )
        page = ctx.new_page()
        try:
            page.goto(a.url, wait_until="networkidle", timeout=45000)
        except Exception:
            # Some sites never go idle; fall back to the load event.
            page.goto(a.url, wait_until="load", timeout=45000)

        if a.hide:
            css = ",".join(a.hide) + "{display:none !important;visibility:hidden !important}"
            page.add_style_tag(content=css)

        # Trigger lazy loaded images on long pages.
        if a.full_page:
            page.evaluate(
                """async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) {
                     window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); }
                   window.scrollTo(0, 0); }"""
            )

        if a.scroll_to:
            page.locator(a.scroll_to).first.scroll_into_view_if_needed()

        time.sleep(a.wait / 1000)

        if a.selector:
            el = page.locator(a.selector).first
            if el.count() == 0:
                sys.exit(f"No element matches selector: {a.selector}")
            el.scroll_into_view_if_needed()
            time.sleep(0.3)
            if a.element_padding:
                box = el.bounding_box()
                pad = a.element_padding
                page.screenshot(path=a.out, full_page=True, clip={
                    "x": max(box["x"] - pad, 0),
                    "y": max(box["y"] + page.evaluate("window.scrollY") - pad, 0),
                    "width": box["width"] + pad * 2,
                    "height": box["height"] + pad * 2,
                })
            else:
                el.screenshot(path=a.out)
        elif a.clip:
            x, y, w, h = [float(v) for v in a.clip.split(",")]
            page.screenshot(path=a.out, full_page=True, clip={"x": x, "y": y, "width": w, "height": h})
        else:
            page.screenshot(path=a.out, full_page=a.full_page)

        browser.close()
    print(a.out)


if __name__ == "__main__":
    main()
