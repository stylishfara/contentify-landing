---
name: security-audit
description: >
  Full security, auth, hardening and privacy audit of a website or app: dependency CVEs, secrets,
  auth/session flaws, OWASP Top 10, headers, CORS/CSRF, infra exposure, plus Nigeria Data
  Protection Act (NDPA/GAID) checks. ALWAYS trigger proactively after scaffolding or the first
  successful build of a new project, even if not asked. Also trigger on requests to audit, harden
  or protect a site, or "is this secure". For privacy, trigger when adding analytics, session
  replay (Hotjar, Clarity, PostHog), cookie banners, Google Fonts or third-party embeds, signup
  age checks, waitlists or marketing email, or on questions about NDPA, NDPC, GDPR, consent,
  privacy policies or children's data. Produces a severity-ranked report with file:line findings
  and fixes, and applies safe fixes with confirmation. Distinct from the built-in
  `security-review`, which only reviews a diff/PR.
---

# Security Audit

Full-project security, authentication, and hardening audit. Goal: catch what's realistically
exploitable, explain it in plain terms, fix what's safe to fix automatically, and hand back a
prioritized list for everything else — never just "looks fine."

## When to run this

- **Proactively, unprompted**, immediately after the first successful build/scaffold of a new
  project in this session (new `create-*` app, first `npm run build`/`next build` success, a
  fresh repo's first meaningful commit). Announce briefly that you're running it — don't ask
  permission to *look*, only to change anything destructive or install new dependencies.
- Whenever the user asks about security, auth, hacking, vulnerabilities, hardening, headers,
  OWASP, pentesting readiness, or "is this safe to ship."
- Before any deploy-related task, if it hasn't run recently on that project — but prefer the
  `ship-check` skill there, which runs this audit as one of its phases in a single pass.

- When adding analytics, session replay, a cookie banner, remote fonts or embeds, age checks, a
  waitlist, or marketing email. For these, run only step 5 (privacy) on the change.

Re-run after major changes to auth, API routes, forms, file uploads, or dependencies — not on
every trivial edit.

## Workflow

### 1. Detect the stack

Identify framework(s) and surface area before picking checks: look for `package.json`
(Next.js/React/Vite/Express/Nest), `requirements.txt`/`pyproject.toml` (Django/Flask/FastAPI),
plain HTML/JS, or a serverless/edge config (`vercel.json`, `netlify.toml`, Dockerfile). Note
whether there's a backend at all — a static brochure site has a much smaller checklist than
anything with auth, a database, or user input.

### 2. Automated scans (run what applies, don't guess results)

- **Dependency vulnerabilities**: `npm audit --omit=dev` / `pnpm audit` / `yarn audit`, or
  `pip-audit` / `safety check` for Python. Report actual CVEs found, not a generic "keep deps
  updated."
- **Outdated / abandoned packages**: `npm outdated` as a supporting signal.
- **Secrets in the repo**: grep for committed secrets — API keys, private keys, connection
  strings, hardcoded passwords/tokens. Check whether `.env`, `.env.local`, `*.pem`, credentials
  files are actually in `.gitignore` (not just present). If `git` history exists, check whether
  a secret was ever committed and later "removed" (it's still in history — that needs rotation,
  not just deletion).
- **Lockfile committed** (`package-lock.json`/`pnpm-lock.yaml`/`yarn.lock`) — flag if missing.

### 3. Static pattern review

Grep for dangerous sinks and confirm each hit is actually exploitable before reporting it (don't
flag every match blindly):

- `eval(`, `new Function(`, `child_process.exec(` with unsanitized input
- `dangerouslySetInnerHTML`, `innerHTML =`, `v-html`, template strings injected into DOM
- Raw SQL built via string concatenation/template literals instead of parameterized
  queries/ORM (SQLi)
- `fetch`/`axios`/`requests.get` calls built from user-supplied URLs (SSRF)
- File path operations using unsanitized user input (path traversal)
- `Math.random()` used for tokens/session IDs/password reset codes (needs CSPRNG instead)

### 4. Manual checklist walkthrough

Work through `references/checklist.md` — it's organized by **OWASP Top 10:2025** category:
access control, security misconfiguration, software supply chain, cryptographic failures,
injection, insecure design, authentication, integrity failures, logging & alerting, and
mishandling of exceptional conditions. Only check sections relevant to the detected stack
(e.g. skip DB-injection checks for a static site).

If the project has login/accounts, hand the auth portion to the **`auth-security-checklist`**
skill rather than duplicating it here — that skill carries the detailed OWASP ASVS 5.0 and
NIST SP 800-63B-4 requirements (hashing parameters, session entropy, MFA, passkeys, recovery).

### 5. Privacy and data protection

Security protects data from attackers. This step checks whether the app itself may lawfully collect
and share it. If the project has users, visitors, or email recipients in Nigeria, or the audience is
unknown and the project is Nigerian, work through `references/privacy-ndpa.md`: its scan, age checks,
cross-border transfers and remote fonts, cookies and session replay, marketing email, privacy policy,
processors, AI features, breach readiness, and major importance registration.

Its citations were read from the Act and the GAID. Keep them attached to findings, label anything it
marks **Interpretation**, and never overstate penalties. A static site with no forms, cookies, or
trackers gets one line. For EU, UK, or California users, say those regimes need a separate check.

### 6. Framework-specific hardening

Cross-check actual config against `references/hardening-snippets.md`, which has concrete
security-header, CSRF, cookie, and rate-limiting setups for Next.js, Express/Node, Django/Flask,
and static/Vercel/Netlify hosting. Diff what's already there against what's missing.

### 7. Report

Output a single markdown report, most severe first. Privacy findings go in the severity sections
with their citations, and the user-side items (NDPC registration, DPO, DPIA) go in the list from
step 8:

```
## Security Audit — <project name> — <date>

### Critical
- **<title>** — `path/to/file:line`
  Risk: <what an attacker can actually do>
  Fix: <concrete change>

### High
...
### Medium
...
### Low / Hardening
...
### Already solid
- <things done correctly — don't just list problems>
```

Every finding needs a real file:line or command output — no generic OWASP-101 filler. If a
whole category doesn't apply (no auth, no DB), say so in one line instead of padding the report.

### 8. Fix what's safe, flag the rest

- **Auto-fix with a note, no need to ask first**: adding missing security headers/CSP in the
  app's own config, adding missing entries to `.gitignore`, `npm audit fix` for non-breaking
  patches.
- **Ask before doing**: `npm audit fix --force` or any major-version bump, rotating/removing
  secrets, deleting committed credential files, changing auth logic, anything touching
  production config, changing signup or consent behaviour, swapping fonts, or writing legal copy.
- **Can't be done from here — tell the user to set up separately**: WAF/CDN (Cloudflare,
  AWS WAF), Dependabot/Renovate or GitHub secret-scanning alerts, real penetration testing,
  infra/network security groups, SOC2/compliance work, NDPC registration, DPO appointment, DPIA
  filing, and legal review. Name the specific service, don't just say "consider a WAF."

## Boundaries

Static analysis only — no live exploitation, no scanning systems you don't control, no
targeting third-party sites. If the project has no auth/backend, say so and keep the report
short rather than inventing risk.
