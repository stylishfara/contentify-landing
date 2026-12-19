# Framework Hardening Snippets

Concrete, drop-in config per stack. Diff against what the project already has — don't add
duplicate/conflicting config.

## Next.js (App Router)

`next.config.js` — security headers:

```js
const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval';
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data:;
  font-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`;

module.exports = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspHeader.replace(/\n/g, "") },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
```

Tighten `script-src`/`style-src` off `unsafe-inline`/`unsafe-eval` once inline scripts are
nonce'd — check what the project's actual bundler output requires before assuming the strict
version works.

Auth cookies (e.g. with `next-auth`/custom): set `httpOnly: true, secure: true, sameSite:
"lax"` explicitly, don't rely on defaults.

Server Actions / Route Handlers: re-check auth + ownership inside the handler itself — a
hidden button in the UI is not access control.

## Express / Node

```js
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

app.use(helmet()); // sets most headers above out of the box
app.use(
  rateLimit({ windowMs: 15 * 60 * 1000, max: 100, standardHeaders: true, legacyHeaders: false })
);

// Stricter limiter on auth routes specifically:
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });
app.use("/login", authLimiter);
app.use("/signup", authLimiter);
```

Session cookies:

```js
app.use(session({
  cookie: { httpOnly: true, secure: true, sameSite: "lax" },
  secret: process.env.SESSION_SECRET, // never hardcoded
  resave: false,
  saveUninitialized: false,
}));
```

CSRF (cookie-based sessions only — skip for pure Bearer-token APIs): use `csrf-csrf` or
double-submit-cookie pattern; verify token on every state-changing route.

## Django

- `SECURE_SSL_REDIRECT = True`, `SESSION_COOKIE_SECURE = True`, `CSRF_COOKIE_SECURE = True`
- `SECURE_HSTS_SECONDS = 63072000`, `SECURE_HSTS_INCLUDE_SUBDOMAINS = True`
- `DEBUG = False` in production, `ALLOWED_HOSTS` explicit (not `*`)
- Django's ORM + template auto-escaping already prevent most SQLi/XSS — flag any raw SQL
  (`.raw()`, `cursor.execute` with string formatting) or `{% autoescape off %}`/`mark_safe`
  on user content.
- `django-ratelimit` or similar on login/password-reset views.

## Flask / FastAPI

- `flask-talisman` (Flask) sets HTTPS-redirect + security headers in one call.
- FastAPI: add headers via middleware; use `slowapi` for rate limiting.
- Passwords: `passlib` with bcrypt/argon2 scheme, never manual hashing.
- Pydantic models for input validation on every endpoint (FastAPI) — don't trust raw
  `request.json()`.

## Static sites / Vercel / Netlify

`vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains; preload" }
      ]
    }
  ]
}
```

`netlify.toml` uses an equivalent `[[headers]]` block. Both platforms terminate TLS
automatically — just confirm the custom domain has "force HTTPS" enabled in the dashboard.

Contact/lead forms on static sites still need server-side (function/API route) validation and
rate limiting — client-side validation alone is not protection.

## Third-party services worth naming explicitly (can't be set up from the CLI)

- **Dependency alerts**: GitHub Dependabot (free, enable in repo settings) or Renovate.
- **Secret scanning**: GitHub secret scanning + push protection (free on public repos, paid
  on private); or `gitleaks`/`trufflehog` in CI.
- **WAF/CDN/DDoS**: Cloudflare (free tier covers basic WAF + rate limiting), or the hosting
  platform's built-in equivalent (Vercel Firewall, AWS WAF).
- **Ongoing vulnerability scanning**: Snyk or GitHub Advanced Security.
- **Penetration testing**: a real pentest before handling payment data or PII at scale —
  automated checks here don't replace one.
