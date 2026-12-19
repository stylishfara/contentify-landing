# Things only the user can do — outside the codebase

Claude Code can read and write files and run local commands. It cannot log into third-party
dashboards, click buttons in a hosting console, change DNS, sign legal documents, or act as you
on services that require your own identity and credentials. Everything below needs the user to
physically go do it.

When surfacing these, name the **specific service and the specific action** for the project at
hand — "enable 2FA on your Vercel, GitHub, and Supabase accounts" beats "consider enabling 2FA."
Only raise the items relevant to what's actually being built; the full list is for a
launch-readiness pass, not for every check.

## Account & access security

- **Enable MFA on every account that can reach production** — hosting (Vercel/Netlify/AWS/etc.),
  database provider (Supabase/Neon/PlanetScale/Mongo Atlas), domain registrar, GitHub/GitLab,
  email/DNS provider, payment processor, and any admin dashboard in use. Prefer passkeys or an
  authenticator app over SMS. An attacker who takes your GitHub account doesn't need to find a
  bug in your app.
- Unique generated passwords for all of the above, in a password manager — no reuse.
- Least privilege on collaborators: audit who has owner/admin on hosting, repo, DNS, and DB;
  remove ex-collaborators and stale invites. Do this on a recurring basis, not once.
- Revoke unused OAuth apps, personal access tokens, deploy keys, and third-party integrations
  that still hold access to your repo or data.

## Secrets

- **Rotate any secret that was ever committed to git, pasted into a chat/ticket/doc, or shared
  over an insecure channel.** Removing it from current code does not help — it remains in git
  history, in CI logs, and possibly in a scraper's database. Rotation is the only fix.
- Store production secrets in the hosting platform's environment/secret manager, not in a
  committed `.env`, not in a shared doc, not in chat.
- Use separate credentials per environment; staging must not hold production database
  credentials, and staging should not be seeded with real user data.
- Give database users the minimum privileges the app needs (an app that never drops tables
  shouldn't have permission to).
- Set a rotation reminder for long-lived keys, and know how to rotate each one *before* you need
  to do it under pressure.

## CI/CD & supply chain (A03)

- Turn on automated dependency alerts — GitHub Dependabot, Renovate, or Snyk — so newly
  disclosed CVEs surface without anyone remembering to check.
- Turn on **secret scanning / push protection** on the repo so credentials get blocked before
  they're committed.
- Restrict CI secrets to the workflows that need them, and limit default token permissions in
  CI. A compromised action or dependency runs with whatever the runner can reach.
- Require review on the default branch, and protect it from force-push.

## Infrastructure & network

- Put a **CDN/WAF** in front of production if the app is a plausible target — Cloudflare, AWS
  CloudFront + WAF, etc. This absorbs credential-stuffing and volumetric attacks before they
  reach your rate limiter, and cannot be configured from inside the codebase.
- Configure platform-level rate limiting / bot protection on auth endpoints where available.
- **DNS**: enable registrar lock, enable DNSSEC if supported, and keep registrar access locked
  down — domain hijacking hands an attacker your users and your certificates.
- **Email authentication**: set up SPF, DKIM, and DMARC for the domain sending your auth email.
  Without these, password-reset and verification emails are both spoofable by phishers and
  likely to land in spam, which pushes users toward insecure workarounds.
- Confirm TLS certificate auto-renewal is active and monitored — an expired cert on the login
  page trains users to click through warnings.
- **Automated database backups, and test a restore at least once.** An untested backup is a
  hypothesis, not a backup. Confirm backups are encrypted and not publicly accessible.
- Lock down any non-production environment that's internet-reachable (basic auth, IP allowlist,
  or `noindex` at minimum) so staging isn't the soft way into prod data.

## Monitoring, alerting & incident response (A09)

- Wire up **error tracking and uptime monitoring** (Sentry, Better Stack, or the platform's
  built-in) so failures are noticed by you, not reported by users.
- Configure **alerts that actually reach a human** — failed-login spikes, error-rate spikes,
  mass password resets. The 2025 Top 10 renamed this category specifically because logging
  without alerting doesn't catch incidents.
- Write down a short incident plan before you need it: who gets notified, how you rotate
  credentials, how you force-logout all users, how you tell affected users. Half a page is fine;
  having it at 2am is what matters.
- Know your platform's log retention, and whether it's long enough to investigate something you
  discover weeks later.

## Legal & compliance

- Publish a **privacy policy and terms of service** before collecting real user data — what's
  collected, why, how long it's kept, and how a user gets it deleted.
- If you have EU or California users, GDPR/CCPA impose real obligations including **breach
  notification deadlines** (GDPR: 72 hours to the supervisory authority) and honoring
  deletion/export requests. Have someone with actual legal judgment review this — this is
  explicitly outside what a coding assistant should be advising on.
- If you have users in Nigeria, the NDPA applies even if you're based abroad. Notify NDPC within
  72 hours of a qualifying breach. Processing more than **200 people's data in six months** generally
  means NDPC registration and a DPO. `security-audit/references/privacy-ndpa.md` has the tiers and fees.
- Keep a list of your subprocessors (every third party that touches user data) — you need it for
  a privacy policy and for any customer security review.
- **Payments**: keep card data entirely inside the processor (Stripe Elements/Checkout etc.) so
  PCI scope stays with them. Never let raw card numbers touch your server.
- If minors could use the product, check age-verification obligations before launch: COPPA for
  US children under 13, and the NDPA for Nigerian users, where a child means **under 18** and
  relying on consent requires a parent or guardian.

## Before a real launch

- Consider a **third-party penetration test** or a bug bounty if the app handles money, health
  data, or meaningful personal data. Static review — this skill and `security-audit` — finds a
  lot, but is not a substitute for someone actively trying to break in.
- Load-test the auth endpoints: rate limiting that looks right in code can behave very
  differently under real concurrency, and can lock out real users.
- Do a dry run of the worst case: "a user's account is taken over, what do I actually do?" If
  the answer requires code you haven't written (force logout, session listing, audit trail),
  build it before launch rather than during an incident.
