# Release checklist

Run what applies to the detected stack. Report actual output. One line for sections that don't
apply.

## 1. Build health (blockers if failing)
- Clean production build passes: `npm run build` (or framework equivalent) with no errors.
- Build warnings reviewed — flag hydration, missing key, and "dynamic server usage" warnings.
- Type check: `npx tsc --noEmit` (if TypeScript and not already part of the build).
- Lint: `npm run lint` if a script exists.
- Tests: `npm test` / `vitest run` / `playwright test` if present. Note if there are no tests.
- Lockfile committed and in sync (`npm ci` would succeed).
- Node/runtime version pinned (`engines`, `.nvmrc`) and matches the host.

## 2. Environment & config
- List every env var the code reads (`process.env.`, `import.meta.env.`, `os.environ`).
  Compare against `.env.example`; add missing names to `.env.example` (names only, never values).
- Flag any secret exposed to the client (`NEXT_PUBLIC_*`, `VITE_*`, `PUBLIC_*` holding a
  secret/service-role key).
- No hardcoded `localhost` URLs, test API endpoints, or test-mode keys in shipped code.
- Debug flags / dev-only tools off in production (React Query devtools, verbose logging, etc.).
- User must set the same env vars on the host — list them in "You need to do this yourself".

## 3. Runtime correctness (from the browser walk)
- No console errors or failed network requests (4xx/5xx) on any page.
- No stray `console.log` / `debugger` in source.
- 404 page exists and works; unknown routes don't crash.
- Error boundaries / error states show a friendly message, not a stack trace.
- Forms: validation, disabled-while-submitting, success and failure states.
- Internal links and images resolve (no 404s); external links open correctly.

## 4. Performance
- Lighthouse (mobile) on the home page and the main app page:
  `npx lighthouse <url> --preset=perf --form-factor=mobile --quiet --output=json` or
  `npx unlighthouse` for many pages. Report the scores. Target ≥ 90; < 50 is should-fix.
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms.
- Images: modern formats, sized correctly, lazy-loaded below the fold, framework image component
  where available. Flag any image > 500 KB.
- Fonts: `font-display: swap` or framework font loader; no unused weights; self-hosted rather than
  a raw link to `fonts.googleapis.com` (see `security-audit/references/privacy-ndpa.md`).
- Bundle: flag client JS > ~250 KB gzipped on a route; flag huge libraries imported whole.

## 5. Accessibility
- Lighthouse accessibility score (target ≥ 95) + axe if available.
- Every image has meaningful `alt` (or `alt=""` if decorative).
- Every input has a label; buttons have accessible names (icon buttons!).
- Colour contrast ≥ 4.5:1 for body text.
- Full keyboard path through each main flow; visible focus states.
- `lang` attribute on `<html>`; one `h1` per page; heading levels in order.
- Respects `prefers-reduced-motion` for large animations.

## 6. SEO & sharing
- Unique `<title>` and meta description per page.
- Open Graph + Twitter tags (`og:title`, `og:description`, `og:image` 1200×630, `og:url`).
- Favicon + apple-touch-icon present and linked.
- `robots.txt` and `sitemap.xml` (public sites); no `noindex` left on production pages.
- Canonical URLs; correct production domain in metadata base.

## 7. Responsive
- Check at 375, 768 and 1440 widths in the built-in browser (`resize_window`).
- No horizontal scroll at 375; tap targets ≥ 44px; text readable without zoom.
- Navigation usable on mobile (menu opens/closes, no overlap).

## 8. Legal & ops (mostly "You need to do this yourself")
- Privacy policy / terms if collecting any user data or using analytics; cookie consent where
  required. For Nigerian users, the code and user-side checks come from the `security-audit`
  privacy step, including NDPC registration from 200 data subjects in six months.
- Analytics and error tracking installed, pointing at the production project, and not loading
  before consent where consent is required.
- Launch email: check who consented to what before sending to a waitlist, and test unsubscribe.
- Custom domain + HTTPS configured on the host; `www` / apex redirect decided.
- Rollback plan: previous deployment can be restored on the host.

## Minimum security (only if the security skills are unavailable)
- `npm audit --omit=dev` — no high/critical.
- No secrets committed; `.env*` in `.gitignore`.
- Security headers: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, frame-ancestors.
- Server-side authorization on every API route that touches user data.
