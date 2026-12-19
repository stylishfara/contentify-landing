---
name: design-tokens
description: >
  Apply this skill before building or modifying ANY visual output — UI components, screens, layouts, dashboards, landing pages, forms, prototypes, HTML/CSS, React components, or any frontend artifact. It defines Francis's complete design system extracted directly from Figma: Inter typography, Tailwind colour tokens (light + dark), spacing, radius, shadows, animation, z-index, and component patterns. Trigger on any request involving "build", "create", "design", "make", "style", "update", "redesign", "component", "screen", "page", or "layout" in a visual or frontend context. Always read this skill before writing any design code. Do not guess token values — read this file.
---

# Design Tokens

Extracted directly from Figma file `shadcn_new_primitives`. Source of truth for all design decisions.
For the full Tailwind config, CSS variables, and complete component code patterns, read `references/tokens.md`.

---

## Typography

Font: **Inter** (Google Fonts). Load via `next/font/google` or `<link>` tag.
Stack: `Inter, system-ui, -apple-system, sans-serif`
Mono: `'JetBrains Mono', 'Fira Code', monospace` — code, IDs, data values only.

### Type Scale

| Token | Size | Line Height | Weight | Usage |
|---|---|---|---|---|
| `text-xs` | 12px | 1.4 | 400 | Labels, badges, captions, timestamps |
| `text-sm` | 14px | 1.5 | 400 | Body text, form labels, secondary info |
| `text-base` | 16px | 1.6 | 400 | Primary body copy |
| `text-lg` | 18px | 1.5 | 500 | Card headings, section intros |
| `text-xl` | 20px | 1.4 | 600 | Page sub-headings |
| `text-2xl` | 24px | 1.3 | 600 | Page headings |
| `text-3xl` | 30px | 1.2 | 700 | Hero / display headings |
| `text-4xl` | 36px | 1.1 | 700 | Large display, marketing hero |
| `text-5xl` | 48px | 1.0 | 800 | Max display — landing pages only |

### Font Weights

| Class | Value | Usage |
|---|---|---|
| `font-normal` | 400 | Body, secondary text |
| `font-medium` | 500 | Labels, nav items, table headers |
| `font-semibold` | 600 | Headings, card titles, emphasis |
| `font-bold` | 700 | Display headings, CTAs |
| `font-extrabold` | 800 | Max display — sparingly |

**Rules:** `tracking-tight` on headings `text-xl` and above. No uppercase transforms. Never use sizes outside this scale.

---

## Colour — Light Mode

All values extracted from Figma `3. Mode` variable collection. Use Tailwind semantic tokens — never hardcode hex.

### Brand
| Token | Hex | Usage |
|---|---|---|
| `primary` | `#6B21A8` | CTAs, active states, links, focus rings (Purple 800) |
| `primary-foreground` | `#FFFFFF` | Text on primary backgrounds |
| `primary-accent` | `#F3E8FF` | Tinted primary bg: badges, selected rows, highlights (Purple 100) |
| `primary-accent-foreground` | `#6B21A8` | Text on primary-accent backgrounds |

### Neutrals
| Token | Hex | Usage |
|---|---|---|
| `background` | `#FFFFFF` | Page background |
| `foreground` | `#262626` | Primary text (Neutral 800) |
| `card` | `#FFFFFF` | Card background |
| `card-foreground` | `#262626` | Card text |
| `muted` | `#F5F5F5` | Subtle fill: sidebars, input backgrounds (Neutral 100) |
| `muted-foreground` | `#737373` | Subtitles, helper text, placeholders (Neutral 500) |
| `border` | `#F5F5F5` | Dividers, card outlines (Neutral 100) |
| `input` | `#E5E5E5` | Input border (Neutral 200) |
| `ring` | `#A3A3A3` | Focus ring (Neutral 400) |
| `ring-offset` | `#FFFFFF` | Focus ring offset |
| `popover` | `#FFFFFF` | Dropdowns, popovers |
| `popover-foreground` | `#262626` | Dropdown text |
| `secondary` | `#F5F5F5` | Secondary buttons, hover surfaces |
| `secondary-foreground` | `#262626` | Text on secondary |
| `accent` | `#F5F5F5` | Hover surface, selected item bg |
| `accent-foreground` | `#262626` | Text on accent |

### Semantic
| Token | Hex | Usage |
|---|---|---|
| `destructive` | `#FEE2E2` | Error background (Red 100) |
| `destructive-foreground` | `#DC2626` | Error text/icon (Red 600) |
| `success` | `#DCFCE7` | Success background (Green 100) |
| `success-foreground` | `#16A34A` | Success text/icon (Green 600) |
| `caution` | `#FEF3C7` | Warning background (Amber 100) |
| `caution-foreground` | `#D97706` | Warning text/icon (Amber 600) |
| `verified` | `#DBEAFE` | Info/verified background (Blue 100) |
| `verified-foreground` | `#2563EB` | Info/verified text/icon (Blue 600) |
| `highlight` | `#FAE8FF` | Highlight/tag background (Fuchsia 100) |
| `highlight-foreground` | `#C026D3` | Highlight text/icon (Fuchsia 600) |

### Sidebar
| Token | Hex | Usage |
|---|---|---|
| `sidebar` | `#FAFAFA` | Sidebar background |
| `sidebar-foreground` | `#262626` | Sidebar text |
| `sidebar-primary` | `#6B21A8` | Sidebar active/primary element (Purple 800) |
| `sidebar-primary-foreground` | `#FFFFFF` | Text on sidebar primary |
| `sidebar-accent` | `#F5F5F5` | Sidebar hover/accent bg |
| `sidebar-accent-foreground` | `#262626` | Sidebar accent text |
| `sidebar-border` | `#E5E5E5` | Sidebar dividers |
| `sidebar-ring` | `#A3A3A3` | Sidebar focus ring |

### Chart Colours (use in order for data series)
| Token | Light Hex | Usage |
|---|---|---|
| `chart-1` | `#3B82F6` | First series (Blue 500) |
| `chart-2` | `#0EA5E9` | Second series (Sky 500) |
| `chart-3` | `#C084FC` | Third series (Purple 400) |
| `chart-4` | `#F472B6` | Fourth series (Pink 400) |
| `chart-5` | `#F97316` | Fifth series (Orange 500) |
| `chart-6` | `#6B21A8` | Sixth series / brand (Purple 800) |

---

## Colour — Dark Mode

Same token names. Dark values from Figma `3. Mode` collection, Dark mode.
Note: `border` and `input` use alpha values in dark mode.

### Brand
| Token | Dark Hex | Notes |
|---|---|---|
| `primary` | `#6B21A8` | Same in both modes (Purple 800) |
| `primary-foreground` | `#FFFFFF` | White on primary |
| `primary-accent` | `#3B0764` | Deep purple tint (Purple 950) |
| `primary-accent-foreground` | `#E9D5FF` | Light purple text (Purple 200) |

### Neutrals
| Token | Dark Hex | Notes |
|---|---|---|
| `background` | `#0A0A0A` | Near-black (Neutral 950) |
| `foreground` | `#FAFAFA` | Near-white (Neutral 50) |
| `card` | `#171717` | Neutral 900 |
| `card-foreground` | `#FAFAFA` | |
| `muted` | `#262626` | Neutral 800 |
| `muted-foreground` | `#A3A3A3` | Neutral 400 |
| `border` | `rgba(255,255,255,0.08)` | Alpha white — use `border/8` |
| `input` | `rgba(255,255,255,0.08)` | Alpha white — use `input/8` |
| `ring` | `#737373` | Neutral 500 |
| `ring-offset` | `#0A0A0A` | Matches background |
| `popover` | `#262626` | Neutral 800 |
| `popover-foreground` | `#FAFAFA` | |
| `secondary` | `#262626` | |
| `secondary-foreground` | `#FAFAFA` | |
| `accent` | `#404040` | Neutral 700 |
| `accent-foreground` | `#FAFAFA` | |

### Semantic (Dark)
| Token | Dark Hex |
|---|---|
| `destructive` | `#450A0A` |
| `destructive-foreground` | `#DC2626` |
| `success` | `#022C22` |
| `success-foreground` | `#22C55E` |
| `caution` | `#451A03` |
| `caution-foreground` | `#F59E0B` |
| `verified` | `#172554` |
| `verified-foreground` | `#3B82F6` |
| `highlight` | `#4A044E` |
| `highlight-foreground` | `#D946EF` |

### Sidebar (Dark)
| Token | Dark Hex |
|---|---|
| `sidebar` | `#171717` |
| `sidebar-foreground` | `#FAFAFA` |
| `sidebar-primary` | `#3B0764` | Purple 950 |
| `sidebar-primary-foreground` | `#E9D5FF` | Purple 200 |
| `sidebar-accent` | `#262626` |
| `sidebar-accent-foreground` | `#FAFAFA` |
| `sidebar-border` | `rgba(255,255,255,0.05)` |
| `sidebar-ring` | `#525252` |

### Chart (Dark)
| Token | Dark Hex |
|---|---|
| `chart-1` | `#3B82F6` |
| `chart-2` | `#38BDF8` |
| `chart-3` | `#D8B4FE` |
| `chart-4` | `#F9A8D4` |
| `chart-5` | `#FB923C` |
| `chart-6` | `#10B981` |

---

## Spacing

Base unit: **4px**. Stick to Tailwind's scale — no arbitrary intermediate values.

| Class | Value | Context |
|---|---|---|
| `0.5` | 2px | Micro gaps, hairline offsets |
| `1` | 4px | Icon padding, tight inline gaps |
| `2` | 8px | Inner component padding, small gaps |
| `3` | 12px | Compact padding, pill/chip padding |
| `4` | 16px | Default card padding, form field padding |
| `5` | 20px | Slightly generous component padding |
| `6` | 24px | Section inner padding, generous card padding |
| `8` | 32px | Page section padding, between-card gap |
| `10` | 40px | Larger section rhythm |
| `12` | 48px | Large section gaps |
| `16` | 64px | Hero padding, full-page section spacing |
| `20` | 80px | Major section separation |
| `24` | 96px | Top-level page margins (desktop) |

Rhythm: `gap-4`/`gap-6` for component internals. `gap-8`+ for section-level separation.

---

## Radius

| Class | Value | Usage |
|---|---|---|
| `rounded-sm` | 4px | Chips, tags, small badges |
| `rounded-md` | 6px | Buttons, inputs, interactive elements |
| `rounded-lg` | 8px | Cards, panels, dropdowns |
| `rounded-xl` | 12px | Large cards, feature panels, modals |
| `rounded-2xl` | 16px | Sheet panels, hero sections |
| `rounded-full` | 9999px | Avatars, toggle pills, circular buttons |

---

## Shadows

Prefer border-only cards. Add shadow only for semantic elevation.

| Class | Usage |
|---|---|
| No shadow | Default cards — use `border border-border` |
| `shadow-sm` | Subtle lift: dropdowns, floating labels |
| `shadow-md` | Modals, drawers, popovers |
| `shadow-lg` | Command palettes, full overlays |

---

## Animation & Transitions

| Class | Value | Usage |
|---|---|---|
| `transition-colors` | color, bg, border | Hover state changes |
| `transition-opacity` | opacity | Fade in/out |
| `transition-transform` | transform | Slide, scale |
| `duration-150` | 150ms | Fast: hover feedback, button press |
| `duration-200` | 200ms | Default: most UI transitions |
| `duration-300` | 300ms | Moderate: modals, drawers entering |
| `duration-500` | 500ms | Slow: page transitions, skeletons |
| `ease-in-out` | — | Default easing |
| `ease-out` | — | Elements entering |
| `ease-in` | — | Elements leaving |

Use `tailwindcss-animate` for `animate-in`, `animate-out`, `fade-in`, `slide-in-from-bottom`, etc.

---

## Z-Index Scale

| Class | Value | Layer |
|---|---|---|
| `z-0` | 0 | Base content |
| `z-10` | 10 | Raised cards, floating elements |
| `z-20` | 20 | Sticky headers, sidebars |
| `z-30` | 30 | Dropdowns, popovers |
| `z-40` | 40 | Drawers, sheet panels |
| `z-50` | 50 | Modals, dialogs |
| `z-[60]` | 60 | Toasts (above modals) |
| `z-[9999]` | 9999 | Command palette, global overlays |

---

## Breakpoints

| Prefix | Min Width | Target |
|---|---|---|
| (none) | 0px | Mobile first |
| `sm:` | 640px | Large mobile |
| `md:` | 768px | Tablet |
| `lg:` | 1024px | Desktop |
| `xl:` | 1280px | Large desktop |
| `2xl:` | 1536px | Wide screen |

---

## Component Conventions

- Use **shadcn/ui** primitives. Do not build from scratch if a primitive exists.
- Active / selected: `bg-accent text-accent-foreground`
- Disabled: `opacity-50 cursor-not-allowed pointer-events-none`
- Focus ring: `ring-2 ring-ring ring-offset-2 ring-offset-background`
- Hover: `transition-colors duration-200`
- No gradients on UI surfaces.
- No uppercase on body or UI copy.
- Icon sizes: `size-4` inline, `size-5` standalone, `size-6` in nav/header.
- Always pair icons with accessible labels.

For full component code patterns, read `references/tokens.md`.

---

## Output Stack

- React + TypeScript unless told otherwise
- Tailwind CSS — token classes only, no arbitrary values
- shadcn/ui from `@/components/ui/`
- Inter via `next/font/google`
- Accessible markup: ARIA roles, keyboard nav, visible focus
- Dark mode: Tailwind `class` strategy on `<html>`
