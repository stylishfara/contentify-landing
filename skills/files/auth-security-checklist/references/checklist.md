# Core auth checklist — credentials, sessions, MFA, recovery, federation

Mapped to **OWASP ASVS 5.0** (V6 Authentication, V7 Session Management), **NIST SP 800-63B-4**,
and **OWASP Top 10:2025** A07 Authentication Failures / A04 Cryptographic Failures.

Only walk the sections matching the auth surface actually in play. Where a specific number
appears below, it's from the standard — use it rather than a vibe. Where the standard gives a
range by assurance level, the L1/L2 figure is used since that's what a normal production web
app needs; note the L3 figure only if the app handles money, health, or similarly high stakes.

**Contents**
1. [Password storage](#1-password-storage)
2. [Password policy](#2-password-policy)
3. [Login flow](#3-login-flow)
4. [Passkeys / WebAuthn](#4-passkeys--webauthn)
5. [Session management](#5-session-management)
6. [MFA / second factors](#6-mfa--second-factors)
7. [Account recovery & password reset](#7-account-recovery--password-reset)
8. [Credential lifecycle & notifications](#8-credential-lifecycle--notifications)
9. [OAuth / OIDC / SAML federation](#9-oauth--oidc--saml-federation)
10. [Anti-automation & abuse](#10-anti-automation--abuse)

---

## 1. Password storage

The single most consequential item here — a breach with weak hashing means every user's
password is cracked, including the ones they reuse on their bank.

- Hash with **Argon2id**, minimum `m=19456` (19 MiB), `t=2`, `p=1`. Other acceptable balanced
  sets: `m=47104,t=1,p=1` / `m=12288,t=3,p=1` / `m=9216,t=4,p=1` / `m=7168,t=5,p=1`.
- If Argon2id isn't available: **scrypt** with `N=2^17`, `r=8`, `p=1` (or `2^16/8/2`,
  `2^15/8/3`, `2^14/8/5`).
- **bcrypt** is legacy-only: work factor **≥10**, and be aware of the **72-byte input limit** —
  longer passwords are silently truncated. If pre-hashing to get around that, hash to hex/base64
  first, since raw binary can contain a null byte that truncates the input further.
- **PBKDF2** only where FIPS-140 compliance forces it: **≥600,000 iterations** with HMAC-SHA-256.
- Never MD5, SHA-1, plain SHA-256/512, or anything reversible. A fast general-purpose hash is
  not password storage.
- Unique random salt per password (virtually all modern libraries do this — verify it isn't a
  hand-rolled global salt).
- A **pepper** (secret stored outside the DB, in a secrets manager) is reasonable defense in
  depth, but is not a substitute for a proper KDF.
- Verify passwords with a **constant-time** comparison; the library's `verify` function normally
  handles this — hand-rolled `==` on hashes is a timing leak.

## 2. Password policy

NIST SP 800-63B-4 inverted the old advice; requirements that "feel" strict are now considered
harmful because they push users toward predictable patterns.

- **Minimum 8 characters** when the password is one factor of MFA; **minimum 15** when it's the
  only factor. 15+ is the better default.
- **Allow at least 64 characters**, accept spaces and full Unicode, and don't silently truncate
  or strip characters — process the password exactly as received.
- **No composition rules** (no forced upper/lower/number/symbol). These reduce real entropy.
- **No mandatory periodic rotation.** Force a change only on evidence of compromise.
- **Screen new passwords against breached/common lists** — at minimum the top few thousand
  common passwords, ideally a breach corpus (Have I Been Pwned's k-anonymity range API lets you
  check without sending the password). ASVS treats this as an L2 requirement, not a nice-to-have.
- Block context-specific words (the app/company name, the user's own email/username).
- Field is `type=password` with an optional reveal toggle; **paste and password managers must
  work** — blocking paste actively degrades security.
- Verify the current password before allowing a password change.

## 3. Login flow

- Failure messages are **generic and identical** for "no such user" and "wrong password" — and
  so is the **response time** (a bare "user not found" path that skips hashing is a timing
  oracle that leaks which emails are registered).
- Signup, password reset, and login must not leak account existence through differing messages,
  status codes, redirects, or timing. If the product needs to tell a user "that email is taken"
  at signup, compensate with rate limiting and confirm the tradeoff was deliberate.
- Credential stuffing and brute-force controls exist and are documented (see §10).
- Default/seed accounts (`admin`, `root`, `test`, `sa`) are removed or disabled before
  production, and no default passwords ship in code or fixtures.
- No undocumented alternate login path — magic links, dev backdoors, impersonation endpoints,
  and legacy mobile endpoints must enforce the same controls as the main login, or be deleted.

## 4. Passkeys / WebAuthn

Passkeys are now the phishing-resistant default direction rather than an exotic extra — the
credential is bound to your domain (relying party ID), so a lookalike phishing site physically
cannot use it. Worth raising with the user on any new auth build, and required-grade for
admin/privileged access.

- Use a maintained server-side library for challenge generation and assertion verification —
  the client call is easy, the server-side cryptography is where implementations break.
- Challenges are CSPRNG-generated, single-use, and expire quickly.
- **Verify the assertion server-side**: signature, the RP ID matches your domain, the origin,
  the challenge matches the one issued, and the signature counter (where the authenticator
  provides one) hasn't gone backwards.
- Store only the public key and credential ID — never anything that could act as a secret.
- Users can register multiple passkeys (a lost single device shouldn't mean lockout), can name
  and revoke them individually, and see when each was last used.
- Have a defined recovery path that isn't weaker than the passkey itself — a passkey login
  backed by an SMS reset is only as strong as the SMS.
- If passwords and passkeys coexist, make sure the password path can't be used to trivially
  strip the passkey (require re-auth to remove one).

## 5. Session management

- Session tokens (reference/opaque tokens) generated by a **CSPRNG with ≥128 bits of entropy**.
  `Math.random()`, timestamps, incrementing IDs, or user data encoded into a token are all fails.
- **Issue a new session token on authentication and re-authentication, invalidating the old
  one** — this is the fix for session fixation, where an attacker plants a known session ID
  before login and inherits it after.
- Cookies: `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`). `SameSite=None` only for a real
  cross-site need, and then with explicit CSRF defenses. Scope with `Path`, and prefer
  host-only cookies over a wildcard `Domain` that shares the session with every subdomain.
- **Two independent timeouts**: an *inactivity* timeout and an *absolute maximum lifetime*.
  Only having "expires in 30 days" means a stolen token is good for 30 days.
- **Logout genuinely invalidates server-side.** For stateful sessions, delete the record.
  For self-contained/JWT sessions, you need one of: a revocation list, a per-user
  "tokens issued before T are invalid" timestamp, or a rotatable per-user signing key —
  clearing the cookie client-side is not logout.
- JWTs, if used as sessions: verify the signature (don't merely decode), **pin the expected
  algorithm** and reject `alg: none` and algorithm-confusion (HS256 signed with an RS256 public
  key), and validate `iss`, `aud`, and `exp`. Keep lifetimes short precisely because revocation
  is hard.
- **Refresh token rotation**: a new refresh token on each use, old one invalidated; detect reuse
  of an already-consumed refresh token and treat it as theft (kill the family).
- **Re-authenticate before sensitive changes** — password, email, phone, MFA enrollment/removal,
  and other account-security settings. A hijacked session shouldn't be able to take over the
  account permanently.
- Changing a password, changing email, or removing MFA **terminates all other active sessions**.
- Users can **view and terminate active sessions** (device, location, last used). Account
  deletion terminates everything.
- Decide and document concurrent-session limits, if the product needs them.

## 6. MFA / second factors

- Offer MFA at all; require it for admin/privileged accounts. Prefer phishing-resistant factors
  (passkeys/FIDO2) over TOTP, and TOTP over SMS.
- **TOTP**: 30-second step, each code accepted **once**, validated against a trusted server-side
  time source (never client-supplied time). Allow a small drift window, not a generous one.
- **Lookup/backup codes**: CSPRNG, **≥20 bits entropy** each (6 digits or 4+ alphanumeric),
  single-use, and **stored hashed** — they're credentials, not settings.
- **Out-of-band codes** (email/SMS link or code): **maximum 10-minute lifetime**, single-use,
  and **bound to the original request** so a code can't be replayed against a different session.
- **SMS is a fallback, not a default** — SIM-swap and SS7 interception are real; if offered,
  a stronger option must be available alongside it. Email is not acceptable as the sole factor
  for high-assurance flows since it's usually also the reset channel.
- **Push notifications**: rate-limit to prevent MFA-bombing, and prefer number-matching over
  a bare approve/deny prompt.
- **Rate-limit MFA verification** exactly like login — an unlimited-retry 6-digit code is a
  ~10-minute brute force.
- MFA can't be disabled or downgraded without re-authentication, and disabling it notifies the
  user.
- Biometrics only as a secondary factor alongside something you have or know.

## 7. Account recovery & password reset

Recovery is the most commonly overlooked bypass — attackers target the reset flow precisely
because it's the weakest authenticated path into an account.

- Reset tokens: **CSPRNG**, high entropy, **single-use**, **short expiry** (treat ~10–15 minutes
  as the target, not hours), invalidated when a new one is issued and immediately after use.
- Store reset tokens **hashed** — a leaked DB or log shouldn't hand over live reset links.
- The reset flow **must not bypass enabled MFA** — requiring the second factor after a reset is
  the entire point of having it.
- Response is identical whether or not the email exists ("if an account exists, we've sent a
  link"), including timing.
- **No secret questions / knowledge-based answers and no password hints** — both are explicitly
  prohibited by ASVS; the answers are usually public or guessable.
- Reset links go only to a **verified** address, don't leak the token via `Referer` to
  third-party scripts, and the page is `noindex`.
- Completing a reset invalidates all existing sessions and notifies the user out-of-band.
- System-generated initial passwords / activation codes are cryptographically random, expire
  quickly or on first use, and cannot become the permanent password.
- **Administrators can trigger a reset but must not be able to set or view a user's password.**
- Losing an MFA factor requires identity proofing at least as strong as the original enrollment —
  a support agent flipping MFA off on request is a documented attack path.

## 8. Credential lifecycle & notifications

- Notify the user out-of-band on: password change, email/username change, MFA
  enrollment/removal, new-device login, and (where feasible) suspicious failed attempts. This
  is often the only way a victim learns of a takeover in progress.
- Passwords/tokens/secrets are never logged, never in URLs or query strings, never in error
  messages, never returned in an API response, and excluded from crash/analytics payloads.
- Auth-related caching: sensitive responses aren't stored by intermediaries; the browser back
  button after logout must not expose an authenticated page.

## 9. OAuth / OIDC / SAML federation

Reflects OAuth 2.1 / the OAuth Security BCP, which has tightened several 2.0-era practices.

- **`state` parameter** used and validated on callback (CSRF for the OAuth handshake); also
  validate `nonce` for OIDC.
- **PKCE required** for every public client (SPA, mobile) — and it's now recommended for
  confidential clients too.
- **Implicit flow and password-grant are deprecated** — use authorization code + PKCE.
- **Redirect URIs matched exactly** against an allowlist. Prefix/wildcard/substring matching is
  a well-worn account-takeover vector.
- **Validate the ID token / assertion signature** and the `iss` and `aud` claims — don't decode
  and trust. Fetch and cache the provider's keys properly (respect key rotation).
- Check `acr` / `amr` / `auth_time` claims where the app cares that the IdP actually did MFA or
  authenticated recently.
- **SAML assertions**: signature validated, processed **once** within their validity window
  (replay protection), and check for XML signature-wrapping.
- **Account linking is a takeover risk**: never auto-link an IdP identity to an existing local
  account by email alone unless the IdP asserts the email is verified — and even then, prefer
  requiring the user to confirm from the existing account.
- Identify federated users by **IdP namespace + subject ID**, not email alone, so a user from
  one IdP can't impersonate a same-named user from another.
- Tokens are stored where site scripts can't trivially read them; if storing tokens client-side,
  understand that `localStorage` is XSS-readable and treat XSS as an auth vulnerability.

## 10. Anti-automation & abuse

- Rate limit — per IP **and** per account — on: login, signup, password reset, MFA verification,
  token refresh, and any endpoint that sends email/SMS (cost amplification).
- Progressive backoff or CAPTCHA on repeated failure rather than unlimited retries. Prefer
  account-aware throttling over hard lockouts where lockout itself becomes a denial-of-service
  against real users.
- Rate limiting must work behind your proxy/CDN — verify the client IP is read from the correct
  trusted header, or an attacker just spoofs `X-Forwarded-For`.
- Anti-automation controls, including the thresholds chosen, are written down somewhere. ASVS
  asks for this because undocumented thresholds silently rot.
