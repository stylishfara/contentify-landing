---
name: ship-check
description: >
  One-pass pre-deploy gate for any website or app: runs after a successful build and before
  deploying, and produces a single go / no-go report. It (1) checks the project's three source-of-
  truth docs — APP_FLOW.md, BACKEND_SCHEMA.md, IMPLEMENTATION_PLAN.md — creating any that are
  missing from the code, (2) verifies the build against them (every flow works, schema matches the
  database, every planned item is done), (3) runs the release-quality checklist (build/types/lint/
  tests, env vars, console errors, broken links, Lighthouse performance/accessibility/SEO, meta/OG
  tags, favicon, mobile layout), and (4) runs the full `security-audit` and, if the app has login,
  `auth-security-checklist` in the same pass. ALWAYS use this when the user says deploy, ship,
  launch, go live, push to production, publish the site, "ready to deploy?", "is this ready?",
  "pre-deploy check", "pre-launch checklist", or "ship check" — and suggest it after any
  successful production build (`npm run build`, `next build`, `vite build`) on a project that is
  heading to deploy. Prefer this over running security-audit alone when deploy is the goal.
---

# Ship Check

One run, one report, one verdict: **ready to deploy, or not, and exactly why.** This skill does
not duplicate the two security skills — it reads and executes them as phases, so they stay the
single source of truth for security rules.

## Phase 0 — Detect the project

Read `package.json` / `pyproject.toml` / framework configs and hosting config (`vercel.json`,
`netlify.toml`, Dockerfile). Note: framework, package manager, whether there is a backend/
database (Supabase, Prisma, Drizzle, Firebase, raw SQL), whether there is login, and where it
deploys. This decides which phases apply — a static portfolio skips the schema and auth phases
with one line each, it doesn't pad them.

## Phase 1 — Source-of-truth docs

Look for these in `docs/` (also accept the project root, any case, and close names like
`app-flow.md`, `schema.md`, `PLAN.md`, `ROADMAP.md`):

| Doc | What it holds | Skip when |
|---|---|---|
| `APP_FLOW.md` | Every page/route and every user journey, step by step, with expected result | never |
| `BACKEND_SCHEMA.md` | Tables, columns, types, relations, indexes, access rules (RLS), storage buckets, API routes | no backend/database |
| `IMPLEMENTATION_PLAN.md` | Features/milestones as checkboxes, with status | never |

For each one:

- **Exists** → read it. It is the spec the build is checked against in Phase 2.
- **Missing** → generate it from the code using `references/doc-templates.md`, save it to
  `docs/`, and mark every inferred item `(inferred)`. Tell the user in the report that it was
  reverse-engineered and needs their confirmation — a doc written from the code can't catch the
  code being wrong, only the user's intent can. Never present a generated doc as verified.
- **Stale** (routes, tables or features in the code that the doc doesn't mention, or vice versa)
  → list the drift as findings; update the doc only after the user confirms which side is right.

## Phase 2 — Verify the build against the docs

**App flow.** Start the app (prefer the `run` skill or the project's dev/preview script) and
walk every journey in `APP_FLOW.md` in the built-in browser: each step, the expected result,
plus the empty, loading and error state of each screen where they exist. Read the console on
every page. A flow that can't be completed is a blocker. If a flow needs login, use only test
credentials from the project's seed/example files — never real ones; if none exist, list the
flow as "not verified — needs test account" rather than skipping silently.

**Backend schema** (if there is a backend). Compare `BACKEND_SCHEMA.md` against: migration
files / ORM schema, generated types, and the queries in the code. Check:
- every table/column the code reads or writes exists in the schema, with matching types
- all migrations are committed and none are pending (`prisma migrate status`,
  `supabase migration list`, `drizzle-kit check`, etc. — run what applies, report real output)
- Row Level Security is enabled with policies on every user-data table (Supabase/Postgres)
- indexes exist for columns used in frequent filters/joins and foreign keys
- no seed/test data or destructive migration will run against production

**Implementation plan.** For every item in `IMPLEMENTATION_PLAN.md`, confirm it exists in the
code and works (tie it to a flow from Phase 2 where possible). Classify: done / partial / missing
/ cut. Also grep for `TODO`, `FIXME`, `HACK`, `XXX`, placeholder copy ("lorem ipsum", "coming
soon"), and mock/hardcoded data in shipped paths. Partial or missing items that are in scope for
this release are blockers; ask the user which items are intentionally deferred.

## Phase 3 — Release quality

Work through `references/release-checklist.md`. Run real commands and report real output —
never assume a check passed. Skip sections that don't apply with one line.

## Phase 4 — Security

1. Read `~/.claude/skills/security-audit/SKILL.md` and execute its workflow (steps 1–8, including
   its `references/`, and its privacy step with the fresh-profile network test). Fold its findings
   into this report rather than printing a separate one.
2. If the app has any login/accounts, read `~/.claude/skills/auth-security-checklist/SKILL.md`
   and execute it across **all** auth surfaces (not just recent changes), including the full
   `references/manual-tasks.md` launch handoff. Its three buckets map into this report's
   sections below.
3. If neither file exists, say so and do the checks from `references/release-checklist.md`'s
   minimum-security section instead.

## Phase 5 — Fix policy

- **Fix without asking, note it**: missing meta/OG tags or favicon link, missing `alt` text,
  adding entries to `.gitignore`, removing stray `console.log`s, non-breaking `npm audit fix`,
  security headers in the app's own config, typo-level doc drift.
- **Ask first**: anything touching auth logic, database migrations, production env/config,
  major dependency bumps, deleting files, rewriting user-facing copy, changing a doc where code
  and doc disagree on intent.
- **User must do it**: hosting dashboard settings, DNS, env vars on the host, secret rotation,
  provider MFA, domain/SSL, analytics/monitoring accounts, NDPC registration, DPO, DPIA, legal
  review. Name the exact service and setting.

After fixing, re-run the build and any failed check once to confirm the fix held.

## Report

Write the report to `docs/ship-check-<YYYY-MM-DD>.md` and summarize it in chat. Most severe
first. Every finding needs a `file:line`, command output, or page + step — no generic filler.

```
# Ship Check — <project> — <date>

## Verdict: 🔴 NOT READY / 🟡 READY WITH CAVEATS / 🟢 READY
<one line: why>

## Blockers (must fix before deploy)
- **<title>** — `path:line` / flow "<name>" step N
  Problem: … Fix: …

## Docs
- APP_FLOW.md: found / generated (needs confirmation) / drift: …
- BACKEND_SCHEMA.md: …
- IMPLEMENTATION_PLAN.md: N done, N partial, N missing, N deferred

## Flows verified
| Flow | Result | Notes |

## Should fix (deploy is possible, but soon)
## Fixed during this run
## Needs your call
## You need to do this yourself (outside the code)
## Already solid
## Not checked (and why)
```

Verdict rules: any blocker → 🔴. No blockers but unconfirmed generated docs, unverified flows,
or open "needs your call" items → 🟡. Otherwise 🟢. Never give 🟢 if a check was skipped for a
reason other than "doesn't apply".

## Boundaries

This skill checks and reports; it never deploys, pushes, or changes production config itself.
Static analysis and local runs only for security — no exploitation or scanning of systems the
user doesn't control.
