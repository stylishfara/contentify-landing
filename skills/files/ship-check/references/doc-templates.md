# Doc templates

Use these when a doc is missing. Fill from the code; mark anything guessed `(inferred)`. Keep
them short and factual — they are checklists the build is tested against, not essays.

---

## docs/APP_FLOW.md

```markdown
# App Flow — <project>
_Last verified: <date> · Source: written by owner / generated from code (needs confirmation)_

## Pages / routes
| Route | Purpose | Auth required | Notes |
|---|---|---|---|
| `/` | Landing page | No | |

## User journeys
### 1. <Journey name, e.g. "Sign up and create first project">
**Who:** <user type> · **Starts at:** `<route>`
1. User <does action> → sees <expected result>
2. …
**Done when:** <observable end state>
**Edge cases:** empty state · error state (e.g. network fails) · invalid input

### 2. …

## Navigation map
<home> → <page> → <page>  (or a short mermaid flowchart)
```

How to generate: list routes from the router (`app/`, `pages/`, `src/routes`, React Router
config); derive journeys from forms, buttons that navigate or mutate, and auth gates. Order
journeys by importance: the money/core-value path first.

---

## docs/BACKEND_SCHEMA.md

```markdown
# Backend Schema — <project>
_Source of truth: <migrations folder / prisma/schema.prisma / Supabase project> · Last verified: <date>_

## Tables
### `<table_name>`
| Column | Type | Null | Default | Notes |
|---|---|---|---|---|
| id | uuid | no | gen_random_uuid() | PK |
**Relations:** `user_id` → `auth.users.id` (on delete cascade)
**Indexes:** `(user_id, created_at)`
**Access (RLS):** select/insert/update/delete — owner only (`auth.uid() = user_id`)

## Storage buckets
| Bucket | Public? | Who can write | Max size / types |

## API routes / server actions
| Method + path | Auth | Reads/writes | Validates input with |

## Enums & shared types
```

How to generate: read migrations / ORM schema / generated DB types first; fall back to queries
in the code. Pull RLS from migration SQL or `supabase/` folder. If the live DB can't be read,
say the doc reflects the code only.

---

## docs/IMPLEMENTATION_PLAN.md

```markdown
# Implementation Plan — <project>
_Release target: <version / date>_

## Scope for this release
### Milestone 1 — <name>
- [x] <feature> — <route/file>
- [ ] <feature> — partial: <what's missing>
### Milestone 2 — …

## Deferred (not in this release)
- <feature> — why

## Known issues / tech debt
- <item> — <file:line>

## Open decisions
- <question> — owner
```

How to generate: infer shipped features from routes, components and API handlers; infer
unfinished ones from TODO/FIXME comments, disabled buttons, "coming soon" copy, mock data, and
unused routes. Ask the user to confirm the scope and the deferred list — only they know what
was meant to ship.
