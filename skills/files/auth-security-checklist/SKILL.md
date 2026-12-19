---
name: auth-security-checklist
description: >
  Proactive production-security gate for any site or app with user accounts, login, or
  authentication. ALWAYS trigger this the moment auth-adjacent work starts — building or
  editing signup, login, logout, password reset/forgot-password, session or token handling,
  OAuth/SSO, magic links, passkeys/WebAuthn, MFA/2FA, API key issuance, or role-based access
  control — even if the user only asked for the feature itself and didn't mention "security."
  Also trigger on direct questions like "how do I not get hacked", "is my login secure", "what
  do I need before launch", "am I missing anything security-wise", or "what do I have to set up
  myself." Checks code against OWASP ASVS 5.0, OWASP Top 10:2025, and NIST SP 800-63B-4, and —
  critically — separates findings into what can be fixed in code right now vs. what only the
  user can do outside the codebase (hosting/DNS/WAF settings, secret rotation, MFA on provider
  accounts, alerting, legal docs). This is a live, ongoing gate for auth work specifically —
  distinct from `security-audit`, which is a broader one-time hardening pass over a whole project.
---

# Auth Security Checklist

Sites get broken into through their login, not their homepage. This skill's job is to check
every auth-related feature against what actually stops real attacks — and to be honest about
the slice of production security that happens outside the code. Claude can't click buttons in a
Vercel dashboard, can't change DNS, can't rotate a leaked key on a third-party service, can't
call a lawyer. Naming that slice explicitly and specifically, every time, is a core purpose of
this skill — not a disclaimer at the bottom, but a real handoff the user can act on.

Standards this tracks: **OWASP ASVS 5.0** (V6 Authentication, V7 Session Management),
**OWASP Top 10:2025**, **NIST SP 800-63B-4**, and the OAuth 2.1 / OAuth Security BCP guidance.
Two things worth knowing because most checklists still lag on them: the Top 10 was revised in
2025 (adding *Software Supply Chain Failures* and *Mishandling of Exceptional Conditions*, and
renaming A09 to stress **alerting**), and NIST inverted the classic password advice — forced
complexity rules and periodic rotation are now considered harmful, not diligent.

## When to run this

- **Proactively, the moment auth-related code is written or touched** — a login form, a signup
  route, a password reset flow, session/cookie/JWT handling, an OAuth callback, passkey
  registration, MFA setup, API key generation, or any route-level permission check. Don't wait
  to be asked. Say briefly that you're checking it against the auth checklist — don't ask
  permission to *look*, only to change things.
- Whenever the user asks about getting hacked, login security, launch-readiness, or "what am I
  missing."
- Re-check a flow after real changes to it — not on every unrelated commit.

If the project has no accounts or login at all, say so in one line and stop. Don't force this
onto a static site.

## Workflow

### 1. Identify the auth surface actually in play

Read the code being added or changed and place it: signup, login, logout, password reset,
session/token issuance, passkeys, OAuth/SSO, MFA, account recovery, API keys, or authorization.
This decides which sections to load — a project that just added a login form doesn't need the
SAML replay or federation-linking sections yet.

### 2. Check against the references

- `references/checklist.md` — core auth: password storage (with the actual current hashing
  parameters), password policy, login flow, passkeys/WebAuthn, session management, MFA,
  account recovery, federation, anti-automation.
- `references/app-hardening.md` — the surrounding surface auth depends on, mapped to OWASP
  Top 10:2025: access control/IDOR, misconfiguration and headers, supply chain, crypto and
  secrets, injection/XSS, integrity, logging and alerting, and error handling / failing open.

- `~/.claude/skills/security-audit/references/privacy-ndpa.md` — for **signup** with users in
  Nigeria: section A (under-18s, age checks, parental consent) and D (marketing consent checkbox).
  Also exclude auth pages from session replay and third-party scripts (section C).

Read the sections that apply, then look at the **actual code**. A library in `package.json`
proves nothing on its own — a JWT library is only as safe as the algorithm and expiry it's
configured with, and an auth framework is only as safe as the middleware matcher that's
supposed to cover the new route. Verify configuration, don't infer safety from a dependency.

Where the references give a specific number (Argon2id at `m=19456,t=2,p=1`; session tokens at
≥128 bits; TOTP at 30s; out-of-band codes at ≤10 min), use it rather than saying "use a strong
value" — vague advice is what leaves the weak default in place.

### 3. Sort every finding into three buckets

Use all three, every time, even if one is empty:

- **Fixed / fixable now** — code-level gaps. Fix the safe, unambiguous ones directly and note
  what changed. For anything touching live auth logic, requiring a data migration (like a
  password rehash), or changing user-visible behavior, propose it and ask first.
- **Needs your call** — real tradeoffs: session length, whether to require MFA, whether to add
  passkeys now or later, which OAuth providers, CAPTCHA vs. progressive backoff. Present the
  options and a recommendation; don't silently pick for the user.
- **You need to do this yourself** — pull the relevant items from `references/manual-tasks.md`.
  Name the specific service and action. This bucket is the reason the skill exists; never let it
  collapse into "everything else looks fine."

### 4. Report

Keep it scoped to what was just built — this is a running check, not a full audit dump each
time. Prefer a short report with real `file:line` findings over a long one padded with generic
OWASP filler. If a category doesn't apply, one line saying so beats a paragraph inventing risk.

```
## Auth check — <feature just built/edited>

### Fixed
- <what was wrong> → <what changed> (file:line)

### Needs your call
- <tradeoff, with options and a recommendation>

### You need to do this yourself
- <specific action, specific service, why it matters>

### Already solid
- <what's correctly handled>
```

Include "Already solid" honestly — a report that only ever lists problems trains the user to
tune it out, and it matters that they can tell the difference between "not checked" and
"checked and fine."

The first time auth work happens in a project, also walk `references/manual-tasks.md` in full
once and give the user the complete launch-readiness handoff. After that, only surface the items
relevant to what changed.

## Judgment

Severity should reflect what an attacker can actually do with the finding, given this app. An
IDOR on a medical records endpoint and an IDOR on a public blog post are not the same finding.
Say plainly when you're unsure whether something is exploitable rather than either crying wolf
or staying quiet — a checklist that flags everything at maximum severity gets ignored, and one
that stays silent to seem agreeable is worse than useless.

## Boundaries

Static code review only — no live exploitation, no scanning systems the user doesn't control,
no probing third-party providers. Legal and compliance items get flagged as things to take to
someone qualified, not answered here.
