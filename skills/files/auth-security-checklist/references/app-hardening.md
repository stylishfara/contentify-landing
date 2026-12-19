# App hardening around auth — OWASP Top 10:2025 aligned

Authentication doesn't fail in isolation: an XSS bug steals sessions, a missing object-level
check makes login irrelevant, and a compromised dependency owns everything. These are the
surrounding items to check whenever auth work happens.

Mapped to **OWASP Top 10:2025**. Note the 2025 revision added two categories that didn't exist
in the 2021 list most checklists still use — **A03 Software Supply Chain Failures** and
**A10 Mishandling of Exceptional Conditions** — and renamed A09 to emphasize *alerting*, not
just logging.

**Contents**
1. [A01 Broken access control](#1-a01-broken-access-control)
2. [A02 Security misconfiguration & headers](#2-a02-security-misconfiguration--headers)
3. [A03 Software supply chain failures](#3-a03-software-supply-chain-failures-new-in-2025)
4. [A04 Cryptographic failures & data protection](#4-a04-cryptographic-failures--data-protection)
5. [A05 Injection & XSS](#5-a05-injection--xss)
6. [A08 Integrity failures](#6-a08-software--data-integrity-failures)
7. [A09 Logging & alerting](#7-a09-security-logging--alerting-failures)
8. [A10 Mishandling of exceptional conditions](#8-a10-mishandling-of-exceptional-conditions-new-in-2025)

---

## 1. A01 Broken access control

Still ranked #1. Most findings here are boring and devastating.

- Every protected route/action authorizes **server-side**. Hiding a UI element, a client-side
  route guard, or a disabled button is not access control.
- **Object-level checks (IDOR)**: `/api/orders/123` must verify order 123 belongs to the caller,
  not merely that *someone* is logged in. Check every endpoint that accepts an ID — this is the
  most common real-world breach in small apps.
- **Function-level checks**: admin/privileged endpoints verify role on **every request**, not
  once at login. Watch for admin APIs that are simply unlisted rather than protected.
- **Field-level**: users can't escalate by submitting extra fields (`role`, `isAdmin`,
  `accountId`) into a mass-assignment-style update. Allowlist what's bindable.
- Deny by default — new routes should require an explicit opt-out to be public, not the reverse.
  In frameworks with middleware-based protection, confirm the matcher actually covers new routes
  (a `matcher` regex that misses `/api/admin` is a silent hole).
- Multi-tenant apps: every query is scoped by tenant, ideally enforced at the data layer (e.g.
  row-level security) rather than remembered in each handler.
- If using a BaaS with client-side DB access (Supabase, Firebase): **row-level security /
  security rules are enabled and actually tested**. Default-open rules with an anon key in the
  browser is a full data breach, not a misconfiguration.
- Permission/role changes take effect immediately — no stale cached claims granting access after
  revocation.
- CORS is not effectively `*` with credentials, and doesn't reflect arbitrary origins.

## 2. A02 Security misconfiguration & headers

Moved up to #2 in 2025.

- HTTPS enforced everywhere; HTTP redirects to HTTPS; **HSTS** set.
- **Content-Security-Policy** — the meaningful defense-in-depth against XSS stealing sessions.
  Avoid `unsafe-inline`/`unsafe-eval`; prefer nonces/hashes.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy` (don't leak tokens in `Referer`),
  `X-Frame-Options`/`frame-ancestors` (clickjacking on auth'd actions), `Permissions-Policy`.
- Check what the hosting platform already sets before adding — duplicate/conflicting headers
  cause their own problems.
- Production has debug mode off, directory listing off, verbose errors off, and no dev tooling
  (admin consoles, GraphQL introspection/playground, source maps with secrets) exposed.
- Default credentials and sample/seed data removed from anything reachable in production.
- Cloud storage buckets and databases are not publicly readable/writable.

## 3. A03 Software supply chain failures (new in 2025)

Broader than the old "vulnerable and outdated components" — it covers dependencies, build
systems, and distribution infrastructure. Highest average exploit and impact scores of any 2025
category.

- Run the actual audit and report real CVEs: `npm audit --omit=dev`, `pnpm audit`, `pip-audit`.
- **Lockfile committed** and installs use it (`npm ci`, not `npm install`, in CI/deploy).
- Watch for typosquatted / recently-published / unmaintained packages, especially anything added
  to the auth path. A crypto or auth library with one maintainer and 200 weekly downloads
  deserves a second look.
- **Postinstall scripts** from dependencies run with full privileges — be suspicious of new
  packages that need them.
- Pin/verify CI actions and build images (a compromised GitHub Action can exfiltrate every
  secret in the runner). Grant CI the minimum secret scope it needs.
- Third-party scripts on pages that handle credentials (analytics, chat widgets, tag managers)
  can read the DOM and keystrokes — keep the login page's script surface minimal, use SRI for
  pinned external scripts.

## 4. A04 Cryptographic failures & data protection

- Secrets from environment variables / a secrets manager — never hardcoded, never committed.
  Check `.env*`, `*.pem`, and credential files are actually in `.gitignore`, and check git
  history for secrets that were committed and later "removed" (still present — needs rotation).
- Client-side-exposed keys are scoped and restricted (domain-locked, minimal permissions,
  publishable/anon keys only). Any framework prefix that ships a var to the browser
  (`NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`) must never wrap a real secret.
- Use vetted crypto primitives; no hand-rolled encryption; CSPRNG (`crypto.randomBytes`,
  `crypto.getRandomValues`) for anything security-relevant — never `Math.random()`.
- Sensitive PII encrypted at rest where the platform doesn't guarantee it; TLS for data in
  transit including to internal services and the database.
- Minimize what's collected and how long it's retained — data not stored can't be breached.

## 5. A05 Injection & XSS

- Parameterized queries / ORM bindings everywhere; no SQL built by string concatenation or
  template literals with user input. Watch raw-query escape hatches (`$queryRaw`, `.raw()`).
- NoSQL injection: object-shaped user input can smuggle operators (`{"$gt": ""}`) into a query —
  validate types, don't pass request bodies straight into filters.
- **XSS is an auth vulnerability** — it steals sessions and tokens. Avoid
  `dangerouslySetInnerHTML` / `innerHTML` / `v-html` with user content; sanitize with a
  maintained library (DOMPurify) if HTML must be rendered.
- Command injection: no `exec` with interpolated user input; use argument arrays.
- SSRF: don't fetch user-supplied URLs without an allowlist; block internal ranges and cloud
  metadata endpoints (`169.254.169.254`) — that's a straight path to cloud credentials.
- Path traversal: normalize and confine file paths built from user input.
- Server-side validation of all input (type, length, range, format) — client-side validation is
  UX, not security.
- Open redirects: validate redirect targets against an allowlist, especially post-login
  `returnUrl`/`next` parameters, which are used to make phishing links look legitimate.

## 6. A08 Software & data integrity failures

- No deserialization of untrusted data into objects.
- Auto-update / plugin mechanisms verify signatures.
- File uploads: validate type by content not just extension, cap size, store outside the
  webroot or in object storage, never execute uploaded content, and serve with a safe
  `Content-Type` and `Content-Disposition`.
- Webhooks verify the sender's signature and are replay-protected (timestamp + nonce).

## 7. A09 Security logging & alerting failures

Renamed in 2025 to stress the point: logging with no alerting has minimal value for actually
catching an incident.

- Log auth events with enough context to investigate: failed and successful logins, password
  resets, MFA changes, privilege changes, access-control denials — with timestamp, user, and
  source IP.
- **Never log** passwords, tokens, session IDs, MFA codes, or full PII.
- Logs are tamper-resistant, retained long enough to investigate, and time-synced.
- Something actually **alerts** on suspicious patterns (failed-login spikes, mass password
  resets, privilege escalation) — an unread log file catches nothing. Wiring the alert
  destination is usually a user-side task (see `manual-tasks.md`).

## 8. A10 Mishandling of exceptional conditions (new in 2025)

24 CWEs covering improper error handling, logical errors, and **failing open** — historically
scattered across other categories, now called out because this is how auth silently breaks.

- **Fail closed.** If the auth service, token verification, permission lookup, or MFA provider
  errors or times out, the request must be **denied**, not allowed through. Check every
  `try/catch` around an auth or authorization call for a `catch` that returns success, an
  empty permission set treated as "allow", or a default-true flag.
- Errors returned to the client are generic; stack traces, SQL, file paths, library versions,
  and internal hostnames stay server-side.
- Handle the unhappy paths explicitly: expired token, revoked session, disabled/locked account,
  race between two concurrent requests, partially-completed signup, provider outage.
- Don't let an exception leave state half-written (user created but unverified and
  unrecoverable; MFA disabled but the confirmation never sent). Use transactions where the
  invariant matters.
- Unhandled promise rejections / panics shouldn't take down the process or, worse, skip the
  authorization middleware.
