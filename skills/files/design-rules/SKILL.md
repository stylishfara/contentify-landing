---
name: design-rules
description: "Core quality, fidelity, and audit rules for ANY design or frontend work — building, editing, reviewing, or auditing UI in Figma, code, or artifacts. Load this alongside design-tokens, design-inspiration, shadcn-new-patterns, figma-use, and frontend-design whenever the request involves 'build', 'create', 'design', 'redesign', 'audit', 'review', 'check', 'update', 'screen', 'component', 'flow', or 'page'. This skill governs HOW the work is done (no hallucinated values, exact 1:1 fidelity to the design system, mandatory visual audit, platform-correct dimensions, gap-flagging) — it does not replace the token/pattern skills, it sits on top of them."
---

# Design Rules

Non-negotiable working rules for design and frontend output. These apply on top of whatever
domain skills are loaded (design-tokens, shadcn-new-patterns, design-inspiration, figma-use,
frontend-design). If any rule below conflicts with convenience, the rule wins.

## 1. Load the right skills first

Before writing any code or touching Figma, identify and load every skill relevant to the task:

- **design-tokens** for any visual output (always)
- **design-inspiration** before producing new visual direction
- **shadcn-new-patterns** when the component exists in that design system
- **figma-use** (+ **figma-generate-design** if building a full screen) for any Figma write
- **frontend-design** for general UI build/polish

If a task spans Figma and code, load both the Figma-side and code-side skills together. Don't
guess at conventions that a skill already defines.

## 2. The design system is the source of truth

- If a component, variant, or token the task needs already exists in the design system, use it
  exactly as defined. Do not invent a parallel version.
- If it doesn't exist, say so explicitly — "this component isn't in the design system" — and
  treat building it as a deliberate addition, not a quiet workaround. Flag it for the audit at
  the end (see Section 6).
- Never mix systems: don't pull a shadcn default alongside a customised token value for the same
  property. Pick the system's version.

## 3. No hallucinated values — exact 1:1 fidelity

- Every spacing, colour, radius, shadow, font size, line height, and weight must come from the
  Figma file or the token file. No "close enough" values, no remembered defaults from training
  data, no rounding to a "nicer" number.
- If a value can't be found in either source, say so and ask or flag it — do not invent one.
- Component names, prop names, and variant names must match the design system exactly
  (case, spelling, naming convention). If unsure, check via `search_design_system` or
  `get_design_context` rather than guessing from memory.
- Copy/text content in UI mockups should match what's specified, not placeholder Lorem ipsum,
  unless the task is explicitly about layout only.

## 4. Audit against Figma after building

After producing or editing any UI (code, artifact, or Figma frame), cross-check it against the
Figma source before calling it done:

- Use `get_screenshot` (or equivalent) on the relevant Figma frame and compare side by side
  against the output.
- Check: layout structure, spacing rhythm, colour values, typography (size/weight/line-height),
  corner radii, and component states.
- If something doesn't match, fix it and re-check — don't report "done" on the first pass if the
  audit step hasn't happened yet.
- For code-only tasks with no Figma reference, audit against the relevant skill's token values
  and component specs instead.

## 5. Platform-correct dimensions

Match the canvas to the platform before laying anything out:

- **Web**: design and audit at standard breakpoints — mobile (~375px), tablet (~768px), and
  desktop (~1280px+), unless the task specifies otherwise.
- **Mobile (native/PWA)**: use actual device frame sizes (e.g. iPhone 375x812 / 390x844, Android
  360x800), and respect safe areas, status bar, and home indicator/navigation bar space.
- If the platform isn't stated and isn't obvious from context, ask rather than defaulting to
  desktop.

## 6. Check coverage — states, accessibility, edge cases

For every interactive element or flow, check whether these are accounted for and flag any that
are missing rather than skipping silently:

- **States**: default, hover, focus, active/pressed, disabled, loading, error, empty, success.
- **Accessibility**: WCAG AA contrast (4.5:1 for body text, 3:1 for large text), visible focus
  indicators, touch targets ≥44x44pt (iOS) / ≥48x48dp (Android), semantic structure (headings,
  labels, alt text).
- **Edge cases**: long text/truncation, empty states, localisation (longer strings, currency
  formats), and error/network-failure states.

## 7. Flag logical gaps as suggestions

If a flow is missing a step that would normally be there (confirmation screen, error handling,
empty state, back/cancel path, success feedback), call it out explicitly at the end of the
response as a suggestion — phrased as "you might also want X" rather than silently adding it
unless it's clearly in scope.

## 8. Consistency across the system

- Reuse the same token for the same purpose everywhere (don't mix `space-4` and a one-off `17px`
  for equivalent gaps).
- Keep naming conventions consistent with what's already in the file/codebase — match existing
  patterns rather than introducing new ones.
- If a new component or variant is created, note what it's built from (base component, tokens
  used, states covered) so it's traceable back to the system later.

## Output summary

When finishing a build or audit task, end with a short summary covering: what was checked
against Figma/tokens, any gaps found (missing components, states, or flow steps), and any values
that couldn't be verified. Keep this concise — a few lines, not a report.
