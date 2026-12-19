#!/usr/bin/env node
// Capture a public website for the walkthrough video.
// Run from inside the project folder (playwright is resolved from there).
//
// Usage:
//   node capture.mjs <url> [--pages 4] [--only /,/pricing] [--out public/captures]

import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(path.join(process.cwd(), 'package.json'));
const { chromium } = require('playwright');

// ---------- args ----------
const args = process.argv.slice(2);
if (!args[0] || args[0].startsWith('--')) {
  console.error('Usage: node capture.mjs <url> [--pages 4] [--only /,/about] [--out public/captures]');
  process.exit(1);
}
const startUrl = new URL(args[0]);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 && args[i + 1] ? args[i + 1] : fallback;
};
const maxPages = parseInt(opt('pages', '4'), 10);
const only = opt('only', null);
const outDir = path.resolve(opt('out', 'public/captures'));
const MAX_HEIGHT = 12000; // CSS px cap per page

fs.mkdirSync(outDir, { recursive: true });

const DESKTOP = { width: 1440, height: 900, deviceScaleFactor: 2 };
const MOBILE = { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const UA_MOBILE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

// ---------- helpers ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function slugFor(u) {
  const p = new URL(u).pathname.replace(/\/+$/, '');
  if (!p) return 'home';
  return p.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 40) || 'page';
}

async function settle(page) {
  try {
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  } catch {
    /* some sites never go idle */
  }
  await sleep(800);
}

async function dismissBanners(page) {
  const labels = [
    'Accept all', 'Accept All', 'Accept', 'I agree', 'Agree', 'Allow all', 'Allow All',
    'Got it', 'OK', 'Okay', 'Accept cookies', 'Accept Cookies', 'Continue',
  ];
  for (const label of labels) {
    try {
      const btn = page.getByRole('button', { name: label, exact: true }).first();
      if (await btn.isVisible({ timeout: 300 })) {
        await btn.click({ timeout: 1500 });
        await sleep(500);
        return true;
      }
    } catch {
      /* try next */
    }
  }
  return false;
}

// Scroll through the page so lazy images and reveal animations fire.
async function primePage(page) {
  await page.evaluate(async (maxH) => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const step = Math.round(window.innerHeight * 0.7);
    let y = 0;
    while (y < Math.min(document.documentElement.scrollHeight, maxH)) {
      window.scrollTo(0, y);
      await delay(120);
      y += step;
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await delay(400);
    window.scrollTo(0, 0);
    await delay(400);
  }, MAX_HEIGHT);
  // Freeze animations and hide scrollbars so the screenshot is clean.
  await page.addStyleTag({
    content: `
      *, *::before, *::after { animation-play-state: paused !important; caret-color: transparent !important; }
      ::-webkit-scrollbar { display: none !important; }
      html { scrollbar-width: none !important; }
    `,
  });
  await sleep(600);
}

// Fixed and sticky headers repeat down a full page screenshot. Turn them static.
async function unstickHeaders(page) {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.position === 'sticky') {
        const r = el.getBoundingClientRect();
        const isTopBar = r.top <= 5 && r.height < 200 && r.width > window.innerWidth * 0.6;
        if (cs.position === 'sticky') {
          // Stays in the flow, just stops following the scroll.
          el.style.setProperty('position', 'relative', 'important');
          el.style.setProperty('top', 'auto', 'important');
        } else if (isTopBar) {
          el.style.setProperty('position', 'absolute', 'important');
          el.style.setProperty('width', `${r.width}px`, 'important');
          el.style.setProperty('left', `${r.left + window.scrollX}px`, 'important');
          el.style.setProperty('top', '0px', 'important');
        } else {
          // chat widgets, floating buttons, leftover banners
          el.style.setProperty('display', 'none', 'important');
        }
      }
    }
  });
}

async function fullShot(page, file) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const width = page.viewportSize().width;
  const h = Math.min(height, MAX_HEIGHT);
  await page.screenshot({ path: file, clip: { x: 0, y: 0, width, height: h }, fullPage: true, animations: 'disabled' });
  return { width, height: h };
}

async function readPageInfo(page) {
  return page.evaluate(() => {
    const sections = [];
    for (const el of document.querySelectorAll('h1, h2, h3')) {
      const text = (el.innerText || '').replace(/\s+/g, ' ').trim();
      if (!text || text.length > 120) continue;
      const r = el.getBoundingClientRect();
      if (r.height === 0) continue;
      sections.push({ tag: el.tagName.toLowerCase(), text, y: Math.round(r.top + window.scrollY) });
    }

    // Brand colour guess: most common saturated background among buttons and links.
    const counts = {};
    const rgbToHex = (c) => {
      const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
      if (!m || (m[4] !== undefined && parseFloat(m[4]) < 0.5)) return null;
      const [r, g, b] = [m[1], m[2], m[3]].map(Number);
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      if (max - min < 40) return null; // skip greys, black, white
      return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
    };
    for (const el of document.querySelectorAll('a, button, [class*="btn"], [class*="button"]')) {
      const cs = getComputedStyle(el);
      for (const c of [cs.backgroundColor, cs.color]) {
        const hex = rgbToHex(c);
        if (hex) counts[hex] = (counts[hex] || 0) + 1;
      }
    }
    const colours = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([hex]) => hex);

    const bodyFont = getComputedStyle(document.body).fontFamily;
    const h1 = document.querySelector('h1');
    const headingFont = h1 ? getComputedStyle(h1).fontFamily : bodyFont;
    const meta = (sel) => document.querySelector(sel)?.getAttribute('content') || null;
    const icon =
      document.querySelector('link[rel="apple-touch-icon"]')?.href ||
      document.querySelector('link[rel~="icon"]')?.href ||
      null;

    return {
      title: document.title,
      description: meta('meta[name="description"]') || meta('meta[property="og:description"]'),
      siteName: meta('meta[property="og:site_name"]'),
      ogImage: meta('meta[property="og:image"]'),
      icon,
      sections,
      colours,
      fonts: { body: bodyFont, heading: headingFont },
      background: getComputedStyle(document.body).backgroundColor,
    };
  });
}

async function discoverLinks(page, origin) {
  const links = await page.evaluate(() => {
    const scope = document.querySelector('header nav, nav, header') || document.body;
    return [...scope.querySelectorAll('a[href]')].map((a) => ({ href: a.href, text: (a.innerText || '').trim() }));
  });
  const skip = /(login|log-in|signin|sign-in|signup|sign-up|register|account|cart|checkout|privacy|terms|cookie|legal|mailto:|tel:|\.pdf$)/i;
  const seen = new Set();
  const out = [];
  for (const l of links) {
    try {
      const u = new URL(l.href);
      if (u.origin !== origin || skip.test(u.href)) continue;
      u.hash = '';
      u.search = '';
      const key = u.pathname.replace(/\/+$/, '') || '/';
      if (key === '/' || seen.has(key)) continue;
      seen.add(key);
      out.push(u.href);
    } catch {
      /* ignore bad hrefs */
    }
  }
  return out;
}

async function downloadTo(context, url, file) {
  try {
    const res = await context.request.get(url, { timeout: 10000 });
    if (!res.ok()) return null;
    fs.writeFileSync(file, await res.body());
    return path.basename(file);
  } catch {
    return null;
  }
}

// ---------- main ----------
// CHROME_PATH lets you point at an existing Chrome or Chromium instead of Playwright's download.
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox', '--disable-dev-shm-usage'] } : {},
);
const desktopCtx = await browser.newContext({ viewport: { width: DESKTOP.width, height: DESKTOP.height }, deviceScaleFactor: DESKTOP.deviceScaleFactor });
const mobileCtx = await browser.newContext({
  viewport: { width: MOBILE.width, height: MOBILE.height },
  deviceScaleFactor: MOBILE.deviceScaleFactor,
  isMobile: true,
  hasTouch: true,
  userAgent: UA_MOBILE,
});

const manifest = { url: startUrl.href, capturedAt: new Date().toISOString(), desktopViewport: DESKTOP, mobileViewport: MOBILE, pages: [] };

try {
  // Work out the page list.
  const probe = await desktopCtx.newPage();
  const res = await probe.goto(startUrl.href, { waitUntil: 'domcontentloaded', timeout: 45000 });
  if (!res || res.status() >= 400) throw new Error(`Homepage returned HTTP ${res ? res.status() : 'no response'}`);
  await settle(probe);
  await dismissBanners(probe);

  let urls;
  if (only) {
    urls = only.split(',').map((p) => new URL(p.trim(), startUrl.origin).href);
  } else {
    urls = [startUrl.href, ...(await discoverLinks(probe, startUrl.origin))].slice(0, maxPages);
  }
  await probe.close();

  for (const url of urls) {
    const slug = slugFor(url);
    console.log(`Capturing ${url}`);
    const entry = { url, slug };

    // Desktop
    const d = await desktopCtx.newPage();
    try {
      const r = await d.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      if (!r || r.status() >= 400) throw new Error(`HTTP ${r ? r.status() : 'no response'}`);
      await settle(d);
      await dismissBanners(d);
      await primePage(d);
      await unstickHeaders(d);
      const info = await readPageInfo(d);
      const size = await fullShot(d, path.join(outDir, `${slug}-desktop.png`));
      Object.assign(entry, {
        title: info.title,
        description: info.description,
        sections: info.sections.filter((s) => s.y < size.height),
        desktop: { file: `captures/${slug}-desktop.png`, width: size.width, height: size.height },
      });
      if (!manifest.site) {
        manifest.site = {
          name: info.siteName || info.title.split(/[|–—-]/)[0].trim(),
          description: info.description,
          colours: info.colours,
          fonts: info.fonts,
          background: info.background,
        };
        if (info.icon) manifest.site.icon = await downloadTo(desktopCtx, info.icon, path.join(outDir, 'icon' + (path.extname(new URL(info.icon).pathname) || '.png')));
        if (manifest.site.icon) manifest.site.icon = `captures/${manifest.site.icon}`;
      }
    } catch (e) {
      console.warn(`  desktop failed: ${e.message}`);
      entry.error = `desktop: ${e.message}`;
    } finally {
      await d.close();
    }

    // Mobile
    const m = await mobileCtx.newPage();
    try {
      const r = await m.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      if (!r || r.status() >= 400) throw new Error(`HTTP ${r ? r.status() : 'no response'}`);
      await settle(m);
      await dismissBanners(m);
      await primePage(m);
      await unstickHeaders(m);
      const size = await fullShot(m, path.join(outDir, `${slug}-mobile.png`));
      entry.mobile = { file: `captures/${slug}-mobile.png`, width: size.width, height: size.height };
    } catch (e) {
      console.warn(`  mobile failed: ${e.message}`);
      entry.error = (entry.error ? entry.error + '; ' : '') + `mobile: ${e.message}`;
    } finally {
      await m.close();
    }

    manifest.pages.push(entry);
  }
} finally {
  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  await browser.close();
}

const ok = manifest.pages.filter((p) => p.desktop).length;
console.log(`\nDone. ${ok}/${manifest.pages.length} pages captured. Manifest: ${path.join(outDir, 'manifest.json')}`);
if (ok === 0) process.exit(2);
