# Security Checklist (OWASP Top 10:2025 mapped)

Work through the sections relevant to the detected stack. Each item: check it, and if it
fails, record the concrete fix — don't just note the category name.

Ordering and category names follow the **2025** revision, which reshuffled the list and added
two categories that don't exist in the 2021 list most checklists still use: **A03 Software
Supply Chain Failures** (an expansion of the old "Vulnerable & Outdated Components") and
**A10 Mishandling of Exceptional Conditions**. A09 was renamed from "Monitoring" to
**"Alerting"** to make the point that logs nobody is alerted on don't catch incidents. SSRF is
no longer its own top-ten entry but is still checked below under Injection.

For anything involving login, sessions, MFA, passkeys, OAuth, or account recovery, use the
dedicated **`auth-security-checklist`** skill — it carries the detailed ASVS 5.0 / NIST
SP 800-63B-4 requirements. The A07 section here is the audit-level summary.

## A01 — Broken Access Control

- Every state-changing or data-returning endpoint checks **authorization**, not just
  authentication (logged in ≠ allowed to access *this* resource).
- Object references checked against the requesting user (IDOR): `/api/orders/123` must verify
  order 123 belongs to the caller, not just that *some* valid session exists.
- Admin/privileged routes gated server-side (middleware/guard), never only hidden in the UI —
  and confirm the middleware matcher actually covers newly added routes.
- Mass assignment: users can't escalate by submitting `role`/`isAdmin`/`accountId` into an
  update. Allowlist bindable fields.
- If a BaaS with client-side DB access is in use (Supabase, Firebase), **row-level security /
  security rules are enabled and tested** — a default-open rule plus a public anon key is a full
  data breach, not a misconfiguration.
- CORS: no `Access-Control-Allow-Origin: *` combined with `Access-Control-Allow-Credentials:
  true`. Origin allowlist is explicit, not reflected from the request.
- Directory listing disabled; no path traversal via user-supplied file/path params.

## A02 — Security Misconfiguration

- Security headers present: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: DENY` (or CSP `frame-ancestors`), `Referrer-Policy:
  strict-origin-when-cross-origin`, `Permissions-Policy` restricting unneeded APIs
  (camera/mic/geolocation), `Strict-Transport-Security`. Check platform defaults first so you
  don't add duplicates.
- Debug mode / verbose error pages / stack traces **off** in production — generic error
  response to the client, full detail only in server-side logs.
- Default credentials changed on any admin panel, DB, or dashboard; sample/seed accounts removed.
- Directory/file listing, source maps, `.git`/`.env`, GraphQL introspection, and dev tooling not
  publicly served in production.
- Cloud storage buckets and databases not publicly readable/writable.
- CSRF protection on state-changing endpoints that rely on cookies (token or `SameSite`
  strategy) — not needed for pure Bearer-token APIs with no cookie auth.

## A03 — Software Supply Chain Failures *(new in 2025)*

Broader than "outdated packages" — it covers dependencies, build systems, and distribution
infrastructure. Highest average exploit and impact scores of any 2025 category.

- `npm audit --omit=dev` / `pnpm audit` / `pip-audit` run, with **actual CVEs reported**, not a
  generic "keep deps updated." Known-exploitable issues fixed or the risk explicitly accepted.
- Lockfile committed, and CI/deploy installs from it (`npm ci`, not `npm install`).
- No unpinned `@latest`/`main`-branch dependencies or unpinned CI actions in production builds —
  a compromised action runs with every secret in the runner.
- Watch for typosquatted, brand-new, single-maintainer, or unmaintained packages, especially
  anywhere near auth, crypto, or payments.
- **Postinstall scripts** from dependencies run with full privileges — treat new packages that
  require them with suspicion.
- No unnecessary dependencies with broad permissions (e.g. a full AWS SDK for one S3 call).
- Third-party scripts on sensitive pages can read the DOM and keystrokes — minimize them, and
  use Subresource Integrity (`integrity=` + `crossorigin`) for pinned external scripts. For the
  consent and transfer side of third-party scripts, see `privacy-ndpa.md`.

## A04 — Cryptographic Failures

- TLS enforced everywhere in production (HTTP → HTTPS redirect, HSTS header present).
- Passwords hashed with **Argon2id** (`m=19456, t=2, p=1` minimum), scrypt (`N=2^17, r=8, p=1`),
  or bcrypt at cost ≥10 with awareness of its 72-byte truncation limit. Never MD5, SHA-1, or a
  plain fast hash.
- CSPRNG for anything security-relevant (`crypto.randomBytes`, `crypto.getRandomValues`,
  `secrets.token_urlsafe`) — never `Math.random()` for tokens, IDs, or reset codes.
- No sensitive data (passwords, full card numbers, tokens) logged in plaintext anywhere, or
  placed in URLs/query strings.
- Secrets come from environment variables / a secrets manager — never hardcoded, never
  committed. Check git **history**, not just the working tree; a secret that was committed and
  later removed still needs rotation.
- Client-exposed env vars (`NEXT_PUBLIC_`, `VITE_`, `REACT_APP_`) never wrap a real secret;
  client-side keys are scoped and domain-restricted.
- Encryption at rest for sensitive stored data where applicable (PII, payment tokens).

## A05 — Injection

- All DB queries parameterized / use an ORM's query builder — no string-concatenated SQL. Check
  raw-query escape hatches (`$queryRaw`, `.raw()`).
- NoSQL queries don't pass raw user objects into query operators (Mongo `$where`/operator
  injection).
- OS command execution avoided for user input; if unavoidable, use an allowlist and an
  argument-array API (never a shell string).
- Output encoding/escaping on any user content rendered into HTML (XSS) — auto-escaping isn't
  bypassed with raw/`|safe`/`dangerouslySetInnerHTML`. Treat XSS as an auth issue: it steals
  sessions.
- CSP present and restrictive enough to blunt XSS impact even if a hole exists (see hardening
  snippets).
- **SSRF** (folded into this area in 2025): any server-side fetch built from a user-supplied URL
  validates against an allowlist of hosts/schemes and blocks internal/metadata IPs
  (`127.0.0.1`, `169.254.169.254`, RFC1918 ranges) — the direct path to cloud credentials.
- Open redirects: post-login `returnUrl`/`next` params validated against an allowlist.

## A06 — Insecure Design

- Business logic can't be abused by doing steps out of order, replaying a request, or
  manipulating quantities/prices client-side.
- Rate limits and abuse controls exist by design on anything that costs money or sends
  email/SMS.
- Trust boundaries are explicit: the client is never trusted for price, role, ownership, or
  quantity.

## A07 — Authentication Failures

Summary only — run `auth-security-checklist` for the full treatment.

- Session tokens/cookies: `HttpOnly`, `Secure`, `SameSite=Lax` or `Strict`. Avoid storing auth
  tokens in `localStorage` (readable by any injected script).
- Session IDs and reset/verification tokens: CSPRNG, ≥128 bits, single-use, time-limited
  (reset tokens: short — target ~10–15 min), stored hashed.
- New session token issued on login (session-fixation defense); sessions invalidated
  server-side on logout and password change, not just cookie-cleared.
- Both an inactivity timeout and an absolute session lifetime.
- Login/reset endpoints rate-limited; no username enumeration via message, status, or timing.
- JWTs: signature verified, `alg` pinned (reject `none` and algorithm confusion), `iss`/`aud`
  checked, short expiry + refresh-token rotation with reuse detection.
- MFA available, and required for privileged/admin accounts. Password policy follows
  NIST SP 800-63B-4: length over composition rules, no forced periodic rotation, breach-list
  screening.
- Re-authentication required before changing password, email, or MFA settings.

## A08 — Software or Data Integrity Failures

- No deserialization of untrusted data into objects.
- Webhooks verify signatures (Stripe, GitHub, etc.) rather than trusting payload contents, and
  are replay-protected.
- Auto-update/plugin mechanisms verify signatures.
- File uploads (if present): type validated by content/magic bytes not extension or client MIME;
  size limits enforced server-side; stored outside the web root or served with
  `Content-Disposition: attachment` and a non-executable content type; filenames
  sanitized/regenerated so users can't traverse paths or overwrite each other's files.

## A09 — Security Logging & Alerting Failures

- Auth failures, access-control failures, and server errors logged with enough context to
  investigate (who, what, when) — without logging credentials/tokens/PII.
- Logs are time-synced, tamper-resistant, and retained long enough to investigate something
  discovered weeks later.
- **Something actually alerts a human** on anomalies (failed-login spikes, 5xx spikes, mass
  password resets). This is the emphasis of the 2025 rename — great logging with no alerting is
  of minimal value. Wiring the alert destination is usually a user-side task; flag it as such.

## A10 — Mishandling of Exceptional Conditions *(new in 2025)*

24 CWEs covering improper error handling, logic errors, and **failing open** — newly called out
because it's how security silently stops working.

- **Fail closed**: if an auth check, token verification, permission lookup, feature flag, or
  external provider call errors or times out, the request is **denied**. Audit every `try/catch`
  around a security decision for a `catch` that returns success or an empty-permissions default
  treated as "allow."
- Errors to the client are generic; stack traces, SQL, file paths, and internal hostnames stay
  server-side.
- Unhappy paths handled explicitly: expired token, revoked session, locked account, provider
  outage, concurrent-request races, partially completed multi-step flows.
- Exceptions don't leave state half-written (user created but unverifiable, payment taken but
  order not recorded) — use transactions where the invariant matters.
- Unhandled rejections/panics don't crash the process or skip authorization middleware.

## Rate Limiting & Abuse

- Public API endpoints and forms (login, signup, contact, password reset, search) have rate
  limiting or a bot-detection layer — not just the login endpoint.
- Rate limiting reads the client IP from the correct trusted proxy header, or it's trivially
  bypassed by spoofing `X-Forwarded-For`.

## Client-Side / Browser

- No API keys with write/delete scope shipped in client-side JS bundles (check **built output**,
  not just source — a "server-only" env var can still leak if referenced in client code).
- Sensitive data not exposed via source maps deployed to production.
