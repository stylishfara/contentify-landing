---
name: "lume-design-system"
description: "Apply this skill whenever building, reviewing, referencing, or auditing components and tokens from the Lume Design System (Figma file key BOf0KJx605OsvCAIcI2AQF). Covers all design tokens (colours, typography, spacing, radius, shadows), semantic token aliases (Light/Dark/Sea Blue modes), and every component in the library — Buttons, Badges, Alerts, Inputs, Tables, Tabs, Cards, Avatar, Accordion, Navigation, Dialogs, Tooltip, Separator, Status bar, and the AI/chat Patterns library. Load this skill before writing any Lume-based code, recreating any Lume component, or using Lume tokens in Figma. Also load this when the user says 'Lume', 'lume component', 'lume tokens', or references any component that exists in the Lume library. For Tailwind config, CSS variables, and paste-ready component code, read references/patterns.md."
---

# Lume Design System

**Figma file key:** `BOf0KJx605OsvCAIcI2AQF`
**Figma URL:** https://www.figma.com/design/BOf0KJx605OsvCAIcI2AQF/Design-system---Lume
**Last verified against Figma:** 12 August 2026 (text styles re-verified, remote Inter styles removed, and xl/2xl/3xl line heights raised 2 October 2026)

Everything in this file was read directly from the Figma document via the Plugin API. Figma is the source of truth. Do not guess values that are not listed here — go and read the file.

**Companion file:** `references/patterns.md` holds the full Tailwind config, `globals.css` variables for all three modes, and paste-ready component code. Read it before writing Lume code.

Things Lume does **not** define (motion, z-index, breakpoints, mono usage, chart series order, sidebar family) are covered as project conventions in §12. Accessibility defects in the library are in §13.

---

## 0. File Structure

The file is organised as **one page per component**, not a single Components page.

**Foundation pages:** `Cover`, `Colour` (565:36), `Typography` (565:40), `Shadow` (565:41), `Patterns` (385:1919)

**Component pages (35):** Accordion, Alert, Alert dialogue, Avatar, Badges, Breadcumb *(sic)*, Button Group, Buttons, Calendar, Card, Checkbox, Combobox, Drop down, Empty state, Flags, Form, Icons, Input, Radio button, Modal, Pagination, Popover, Progress, Segmented control, Seperator *(sic)*, Sheet, Side nav bar, Slider, Sonner, Status bar, Switch, Table, Tabs, Text area, Tooltip

Most component pages now carry a **Documentation** frame with Overview and Do/Don't guidance alongside the component set. Read it before recreating a component.

**Variable collections:**

| Collection | Variables | Modes |
|---|---|---|
| `Primitives` | 345 | Mode 1 |
| `Tokens` | 110 | Light, Dark, **Sea Blue** |

Local styles: 27 text styles, 20 effect styles, 0 paint styles (colour comes from variables, not paint styles).

---

## 1. Typography

**Font family:** Geist. Fallback: Inter. Mono: Geist Mono.
**Weights:** Regular, Medium, SemiBold

All 27 text styles use Geist, bound to `Font/family/Font-sans`.

**Remote styles removed (2 October 2026).** Three Inter styles imported from another library were replaced with their exact Lume equivalents. If you meet them in older work, swap them the same way:

| Remote style (removed) | Was | Replaced with | Where it was used |
|---|---|---|---|
| `Caption Base` | Inter Medium 14/21 | `Mobile/md/medium` | 49 annotation labels on the Buttons frame |
| `Caption Strong` | Inter Semi Bold 14/21 | `Mobile/md/semibold` | Hidden "Account Restricted" layers in Alert (9) and Alert dialogue (1) |
| `Meta Base` | Inter Medium 12/18 | `Mobile/sm/medium` | Segmented control `Segment - primitive` labels (2 mains, 16 instances) |

The unstyled Inter state labels on the Slider page (Default / Hover / Focus) were also moved to `Mobile/sm/medium`. Remaining non-Geist text is listed in §11.

Font primitives live in `Primitives` under `Font/`:

| Token | Value |
|---|---|
| `Font/family/Font-sans` | `geist` |
| `Font/family/Font-fallback` | `inter` |
| `Font/family/Font-fallback 2` | `Tomato Grotesk` (exists but no text style uses it) |
| `Font/family/Font-mono` | `Geist Mono` |
| `Font/Weight/Regular` | `Regular` |
| `Font/Weight/Medium` | `Medium` |
| `Font/Weight/Semibold` | `Semibold` |
| `Font/Size/*` | 10, 12, 14, 16, 20, 24, 32, 40, 48 |
| `Font/Line height/*` | 10→15, 12→18, 14→21, 16→24, 20→28, 24→34, 32→42, 40→58, 48→60 |

### Type Scale (27 styles)

| Token | Family | Size | Line Height | Weight |
|---|---|---|---|---|
| `Mobile/5xl/regular` | Geist | 48px | 60px | Regular |
| `Mobile/5xl/medium` | Geist | 48px | 60px | Medium |
| `Mobile/5xl/semibold` | Geist | 48px | 60px | SemiBold |
| `Mobile/4xl/regular` | Geist | 40px | 58px | Regular |
| `Mobile/4xl/medium` | Geist | 40px | 58px | Medium |
| `Mobile/4xl/semibold` | Geist | 40px | 58px | SemiBold |
| `Mobile/3xl/regular` | Geist | 32px | 42px | Regular |
| `Mobile/3xl/medium` | Geist | 32px | 42px | Medium |
| `Mobile/3xl/semibold` | Geist | 32px | 42px | SemiBold |
| `Mobile/2xl/regular` | Geist | 24px | 34px | Regular |
| `Mobile/2xl/medium` | Geist | 24px | 34px | Medium |
| `Mobile/2xl/semibold` | Geist | 24px | 34px | SemiBold |
| `Mobile/xl/regular` | Geist | 20px | 28px | Regular |
| `Mobile/xl/medium` | Geist | 20px | 28px | Medium |
| `Mobile/xl/semibold` | Geist | 20px | 28px | SemiBold |
| `Mobile/lg/regular` | Geist | 16px | 24px | Regular |
| `Mobile/lg/medium` | Geist | 16px | 24px | Medium |
| `Mobile/lg/semibold` | Geist | 16px | 24px | SemiBold |
| `Mobile/md/regular` | Geist | 14px | 21px | Regular |
| `Mobile/md/medium` | Geist | 14px | 21px | Medium |
| `Mobile/md/semibold` | Geist | 14px | 21px | SemiBold |
| `Mobile/sm/Regular` | Geist | 12px | 18px | Regular |
| `Mobile/sm/medium` | Geist | 12px | 18px | Medium |
| `Mobile/sm/semibold` | Geist | 12px | 18px | SemiBold |
| `Mobile/xs/Regular` | Geist | 10px | 15px | Regular |
| `Mobile/xs/medium` | Geist | 10px | 15px | Medium |
| `Mobile/xs/semibold` | Geist | 10px | 15px | SemiBold |

**Line-height change (2 October 2026):** `xl` 26→28px, `2xl` 28→34px, `3xl` 38→42px. Changed on the `Font/Line height/*` primitives, so every bound style picked it up. Code written against the old values needs updating.

All letter-spacing 0. Text case ORIGINAL, decoration NONE, paragraph spacing 0.

**Variable bindings.** Every style binds `fontFamily`, `fontStyle`, `fontSize` and `lineHeight` to the `Font/*` primitives. Nothing is hardcoded. When building new styles, bind all four properties.

> **Naming inconsistency in Figma:** `Mobile/sm/Regular` and `Mobile/xs/Regular` use a capital R; every other regular style is lowercase. Use the exact string above when looking a style up by name.

---

## 2. Primitive Colour Palette

### Neutral
`50` `#fafafa` · `100` `#f5f5f5` · `200` `#e5e5e5` · `300` `#d4d4d4` · `400` `#a1a1a1` · `500` `#737373` · `600` `#525252` · `700` `#404040` · `800` `#262626` · `900` `#171717` · `950` `#0a0a0a`

### Slate
`50` `#f8fafc` · `100` `#f1f5f9` · `200` `#e2e8f0` · `300` `#cad5e2` · `400` `#90a1b9` · `500` `#62748e` · `600` `#45556c` · `700` `#314158` · `800` `#1d293d` · `900` `#0f172b` · `950` `#020618`

### Leaf Green (Brand Primary)
| Token | Hex |
|---|---|
| `Leaf Green/25` | `#edf7c0` |
| `Leaf Green/50` | `#e3f199` |
| `Leaf Green/100` | `#d5e588` |
| `Leaf Green/200` | `#bacc66` |
| `Leaf Green/300` | `#a0b245` |
| `Leaf Green/400` | `#859923` |
| `Leaf Green/500` | `#6a8001` |
| `Leaf Green/600` | `#556601` |
| `Leaf Green/700` | `#404d01` |
| `Leaf Green/800` | `#2a3300` |
| `Leaf Green/900` | `#151a00` |
| `Leaf Green/950` | `#0b0d00` |

**Primary = Leaf Green/500 (`#6a8001`).** The Purple Onion palette no longer exists in this file.

### Red
`#fef2f2` `#ffe2e2` `#ffc9c9` `#ffa2a2` `#ff6467` `#fb2c36` `#e7000b` `#c10007` `#9f0712` `#82181a` `#460809`

### Orange
`#fff7ed` `#ffedd4` `#ffd6a7` `#ffb86a` `#ff8904` `#ff6900` `#f54900` `#ca3500` `#9f2d00` `#7e2a0c` `#441306`

### Amber
`#fffbeb` `#fef3c6` `#fee685` `#ffd230` `#ffb900` `#fe9a00` `#e17100` `#bb4d00` `#973c00` `#7b3306` `#461901`

### Yellow
`#fefce8` `#fef9c2` `#fff085` `#ffdf20` `#fdc700` `#f0b100` `#d08700` `#a65f00` `#894b00` `#733e0a` `#432004`

### Lime
`#f7fee7` `#ecfcca` `#d8f999` `#bbf451` `#9ae600` `#7ccf00` `#5ea500` `#497d00` `#3c6300` `#35530e` `#192e03`

### Green
`#f0fdf4` `#dcfce7` `#b9f8cf` `#7bf1a8` `#05df72` `#00c950` `#00a63e` `#008236` `#016630` `#0d542b` `#032e15`

### Emerald
`#ecfdf5` `#d0fae5` `#a4f4cf` `#5ee9b5` `#00d492` `#00bc7d` `#009966` `#007a55` `#006045` `#004f3b` `#002c22`

### Teal
`#f0fdfa` `#cbfbf1` `#96f7e4` `#46ecd5` `#00d5be` `#00bba7` `#009689` `#00786f` `#005f5a` `#0b4f4a` `#022f2e`

### Blue
`#eff6ff` `#dbeafe` `#bedbff` `#8ec5ff` `#51a2ff` `#2b7fff` `#155dfc` `#1447e6` `#193cb8` `#1c398e` `#162456`

### Violet
`#f5f3ff` `#ede9fe` `#ddd6ff` `#c4b4ff` `#a684ff` `#8e51ff` `#7f22fe` `#7008e7` `#5d0ec0` `#4d179a` `#2f0d68`

### Purple
`#faf5ff` `#f3e8ff` `#e9d4ff` `#dab2ff` `#c27aff` `#ad46ff` `#9810fa` `#8200db` `#6e11b0` `#59168b` `#3c0366`

### Fuchsia
`#fdf4ff` `#fae8ff` `#f6cfff` `#f4a8ff` `#ed6aff` `#e12afb` `#c800de` `#a800b7` `#8a0194` `#721378` `#4b004f`

### Pink
`#fdf2f8` `#f9e8f2` `#fccee8` `#fda5d5` `#fb64b6` `#f6339a` `#e60076` `#c6005c` `#a3004c` `#861043` `#510424`

### Rose
`#fff1f2` `#ffe4e6` `#ffccd3` `#ffa1ad` `#ff637e` `#ff2056` `#ec003f` `#c70036` `#a50036` `#8b0836` `#4d0218`

*(All ramps ordered 50 → 950.)*

### Base
`Base/Black` `#000000` · `Base/White` `#ffffff`

---

## 3. Semantic Tokens (Tokens Collection)

**Three modes: Light, Dark, Sea Blue.** Sea Blue is a cool-neutral theme: it keeps Leaf Green as primary but swaps the Neutral ramp for Slate on surfaces, text, borders and controls.

### Base Tokens

| Token | Light | Dark | Sea Blue |
|---|---|---|---|
| `Base/Background` | White | Neutral/950 | White |
| `Base/Foreground` | Neutral/800 | Neutral/100 | Slate/700 |
| `Base/Card` | White | Neutral/950 | White |
| `Base/Card-foreground` | Neutral/900 | Neutral/100 | Slate/900 |
| `Base/Popover` | White | Neutral/900 | White |
| `Base/Popover-foreground` | Neutral/900 | Neutral/100 | Slate/900 |
| `Base/Secondary` | Neutral/100 | Neutral/900 | Slate/100 |
| `Base/Secondary-foreground` | Neutral/900 | Neutral/100 | Slate/900 |
| `Base/Muted` | Neutral/100 | Neutral/900 | Slate/100 |
| `Base/Muted-foreground` | Neutral/500 | Neutral/400 | Slate/500 |
| `Base/Primary` | Leaf Green/500 | Leaf Green/400 | Leaf Green/500 |
| `Base/Primary-foreground` | White | White | White |
| `Base/Primary-accent-background` | Leaf Green/100 | Leaf Green/400 | Leaf Green/100 |
| `Base/Primary-accent-foreground` | Leaf Green/600 | Leaf Green/950 | Leaf Green/600 |
| `Base/Destructive-background` | Red/500 | Red/900 | Red/500 |
| `Base/Destructive-foreground` | White | White | White |
| `Base/Destructive-accent-background` | Red/100 | Red/950 | Red/100 |
| `Base/Destructive-accent-foreground` | Red/600 | Red/200 | Red/600 |
| `Base/Success-background` | Green/600 | Green/900 | Green/500 |
| `Base/Success-foreground` | Green/50 | Green/100 | Green/50 |
| `Base/Success-accent-background` | Green/100 | Green/800 | Green/100 |
| `Base/Success-accent-foreground` | Green/600 | Green/200 | Green/600 |
| `Base/Warning-background` | Amber/800 | Amber/300 | Amber/800 |
| `Base/Warning-foreground` | Amber/100 | Amber/800 | Amber/800 ⚠ |
| `Base/Warning-accent-background` | Amber/100 | Amber/950 | Amber/100 |
| `Base/Warning-accent-foreground` | Amber/800 | Amber/300 | Amber/800 |
| `Base/Information-background` | Blue/500 | Blue/200 | Blue/500 |
| `Base/Information-foreground` | Blue/50 | Blue/600 | Blue/500 ⚠ |
| `Base/Information-accent-background` | Blue/100 | Blue/950 | Blue/100 |
| `Base/Information-accent-foreground` | Blue/500 | Blue/200 | Blue/500 |
| `Base/Border` | Neutral/100 | Neutral/800 | Slate/100 |
| `Base/Input` | Neutral/200 | Neutral/700 | Slate/200 |
| `Base/Ring` | Neutral/300 | Neutral/600 | Slate/300 |

⚠ = foreground resolves to the same value as its background in Sea Blue. Treat as a bug in the Figma file, not a rule to copy. Substitute the Light-mode foreground until it is fixed.

### Standard Status Tokens

| Token | Light | Dark | Sea Blue |
|---|---|---|---|
| `Standard/Success-light` | Green/50 | Green/800 | Green/50 |
| `Standard/Success-default` | Green/500 | Green/600 | Green/500 |
| `Standard/Warning-light` | Amber/100 | Amber/950 | Amber/100 |
| `Standard/Warning-default` | Amber/600 | Amber/950 | Amber/600 |
| `Standard/Information-light` | Blue/100 | Blue/950 | Blue/100 |
| `Standard/Information-default` | Blue/500 | Blue/950 | Blue/500 |
| `Standard/Error-light` | Red/100 | Red/950 | Red/100 |
| `Standard/Error-default` | Red/500 | Red/900 | Red/500 |

### Spot Colour Tokens
`Spot/Red`, `Spot/Orange`, `Spot/Yellow`, `Spot/Lime`, `Spot/Green`, `Spot/Pink`, `Spot/Purple`, `Spot/Voilet` *(sic)*, `Spot/Blue`, `Spot/Teal`, `Spot/Rose`.
Light and Sea Blue → the **500** step of the palette. Dark → the **900** step.

### Highlight Tokens
For data-viz and callouts. Spelt `Hightlight/` in the file *(sic)*.

| Token | Light | Dark |
|---|---|---|
| `Hightlight/Green 50` | Green/50 | Green/800 |
| `Hightlight/Green 100` | Green/100 | Green/100 |
| `Hightlight/Green 500` | Green/500 | Green/500 |
| `Hightlight/Green 700` | Green/700 | Green/200 |
| `Hightlight/Yellow 100` | Yellow/50 | Yellow/900 |
| `Hightlight/Yellow 500` | Yellow/500 | Yellow/500 |
| `Hightlight/Yellow 700` | Yellow/700 | Yellow/100 |
| `Hightlight/Red 100` | Red/100 | Red/900 |
| `Hightlight/Red 500` | Red/500 | Red/900 |
| `Hightlight/Blue 100` | Blue/100 | Blue/900 |
| `Hightlight/Blue 500` | Blue/500 | Blue/100 |
| `Hightlight/Pink 100` | Pink/100 | Pink/100 |
| `Hightlight/Pink 500` | Pink/500 | Pink/500 |
| `Hightlight/Purple 100` | Purple/100 | Purple/100 |
| `Hightlight/Purple 500` | Purple/500 | Purple/500 |

Sea Blue matches Light for every highlight token.

### Custom Tokens

| Token | Light | Dark | Sea Blue |
|---|---|---|---|
| `Custom/Transparent bg` | `#ffffff` @8% | `#ffffff` @8% | `#ffffff` @8% |
| `Custom/Btn outline background` | White | `#ffffff` @4% | White |
| `Custom/switch-bg` | Neutral/300 | Neutral/700 | Slate/300 |
| `Custom/switch-head` | Neutral/50 | Neutral/100 | Slate/50 |
| `Custom/secondary-divider` | `#000000` @5% | `#ffffff` @10% | `#000000` @5% |
| `Custom/Sidebar-active` | Neutral/200 | Neutral/800 | Slate/200 |
| `Custom/Tiertiary` *(sic)* | Neutral/50 | Neutral/900 | Neutral/50 ⚠ |

⚠ `Custom/Tiertiary` still points at Neutral in Sea Blue while every sibling token points at Slate. Likely an oversight.

### Alpha Tokens
`Alphas/10` … `Alphas/95` at 10/20/30/40/50/60/70/80/90/95%.
Light and Sea Blue → `#ffffff`. Dark → `#0a0a0a`.

---

## 4. Spacing & Sizing

### Number Scale (Primitive)
`0` `2` `4` `6` `8` `10` `12` `14` `16` `20` `24` `32` `36` `40` `48` `56` `64` `72` `80` (px)

### Gap Tokens
`Gap/2` `Gap/4` `Gap/6` `Gap/8` `Gap/10` `Gap/12` `Gap/16` `Gap/24` `Gap/32` `Gap/40` — each aliases the matching `Numbers/*`.

### Radius Tokens
`Radius/2` `Radius/4` `Radius/6` `Radius/8` `Radius/10` `Radius/12` `Radius/16` `Radius/24`

### Stroke Tokens
`Stroke/2` `Stroke/4` `Stroke/6` `Stroke/8` `Stroke/10` `Stroke/12` `Stroke/16` `Stroke/24`

All three collections resolve identically across Light, Dark and Sea Blue.

> **Known inconsistency:** several components bind corner radius directly to `Numbers/*` primitives instead of the `Radius/*` semantic tokens (see §8). When building new work, always bind to `Radius/*`.

---

## 5. Shadow & Effect Styles (20)

### Elevation ramp
| Style | Layers (x, y, blur, spread) |
|---|---|
| `2xs` | 0 1 0 0, `#000` @5% |
| `xs` | 0 1 2 0, `#000` @5% |
| `sm` | 0 1 3 0, `#000` @10% |
| `md` | 0 4 6 −1, `#000` @10% |
| `lg` | 0 10 15 −3, `#000` @10% |
| `xl` | 0 20 25 −5, `#000` @10% |
| `2xl` | 0 25 50 −12, `#000` @25% |

> The `shadow/*` **variables** in Primitives define two layers for sm, md, lg and xl (`sm/1` + `sm/2`, etc.), but the published **effect styles** only apply the first layer. If you need the intended two-layer shadow, read the variables:
> `sm/2` 0 1 2 −1 @10% · `md/2` 0 2 4 −2 @10% · `lg/2` 0 4 6 −4 @10% · `xl/2` 0 8 10 −6 @10%

### Inset shadows
| Style | Value |
|---|---|
| `inset-shadow/2xs` | 0 1 0 0, `#000` @5% |
| `inset-shadow/xs` | 0 1 1 0, `#000` @5% |
| `inset-shadow/sm` | 0 2 4 0, `#000` @5% |

### Drop shadows (filter-style)
| Style | Value |
|---|---|
| `drop-shadow/xs` | 0 1 1 0, `#000` @5% |
| `drop-shadow/sm` | 0 1 2 0, `#000` @15% |
| `drop-shadow/md` | 0 3 3 0, `#000` @12% |
| `drop-shadow/lg` | 0 4 4 0, `#000` @15% |
| `drop-shadow/xl` | 0 9 7 0, `#000` @10% |
| `drop-shadow/2xl` | 0 25 25 0, `#000` @15% |

### Focus rings
| Style | Value |
|---|---|
| `focus/default` | 0 0 0 **3** spread, `#a3a3a3` @50% |
| `focus/destructive` | 0 0 0 **3** spread, `#dc2626` @20% |

> `#a3a3a3` and `#dc2626` are hardcoded and are not steps in the Neutral or Red ramps (nearest are Neutral/400 `#a1a1a1` and Red/600 `#e7000b`). Flagged as a token gap.

### Component-specific
| Style | Value |
|---|---|
| `Button 1.0` | 0 1 2 0, `#000` @5% |
| `Drop down 1.0` | 0 2 4 −2 @10% + 0 4 6 −1 @10% |

---

## 6. Component Library

One page per component. IDs below are live as of 12 Aug 2026.

### Buttons — `Buttons` (271:2330), 156 variants
- **Size:** `Default`, `sm`, `lg`, `xl`, `icon-lg`, `icon`, `icon-sm`
- **Type:** `Primary`, `Secondary`, `Outline`, `Destructive accent`, `Destructive`, `Link`
- **State:** `Active`, `Hover`, `Focus`, `Disabled`
- **Instance props:** `Text`, `Show Icon left`, `Show icon right`, `Instance Left icon`, `Instance right icon`, `Instance icon`

**Button Group** (125:7553): Type = `Primary`, `Outline`, `Secondary`

### Badges — `Badge1` (3:14237), 21 variants
- **Variant:** `Primary`, `Secondary`, `Infomation` *(sic)*, `Outline`, `Error`, `Success`, `Warning`
- **State:** `Default`, `Hover`, `Focus`
- **Instance props:** `Title`, `Show text`, `Show left icon`, `Show right icon`, `Instance left`, `Instance right`

### Alert — `Alert` (635:758), 9 variants
- **Variants:** `Destructive`, `Information`, `Warning`, `Neutral`, `Web`
- **Mode:** `Default`, `Light`, `Dark`
- **Instance props:** `Title`, `Desc text`, `Show button`, `Show left icon`, `Instance left icon`, `Show close button`

**Alert dialogue** page: `Alert` (264:2771) with Types = `warning`, `red`, `info`, `sucess` *(sic)*; plus `Alert/Default` (264:2821).

### Input — `Input` (587:633), 40 variants
Consolidated. Search, OTP and the old Form input sets are folded in here.
- **Type:** `Input`, `Link`, `Number`, `Numeric`, `OTP`, `Right drop down`, `Text area`, `Upload`
- **State:** `Default`, `Disable`, `Focus`, `Active`, `Error`

**Text area** page: `Text area` (394:10862), State = `Inactive`, `Active`
**Form** page: `Form` (366:2750), single component

### Checkbox
`Checkbox` (273:7698): Placement (`Start`, `End`) × Active (`off`, `on`)
`Checkbox primitive` (273:7670): Checked = `off`, `on`

### Radio button
`Radio button` (250:2440): Placement (`Start`, `End`) × Active (`off`, `on`)
`radio button - primitive` (250:2435): state = `off`, `on`

### Switch
`Switch button` (432:4640): Variant = `Start`, `End`
`Toggle - Switch` (433:10308): State = `off`, `on`

### Accordion — `Accordion` (122:4911)
Active (`Off`, `On`) × State (`Default`, `Hover`, `Focus`, `Pressed`)

### Tabs — `Tabs` (209:2954)
Type = `Linear`, `Pills`. Squircle no longer exists.
`Tab-linear-primitives` (192:49520): Active = `true`, `false`

### Segmented control — `Segmented control` (193:49577)
types (`Square`, `Round`) × Size (`Default`, `Small`)
`Segment - primitive` (169:2683): Active = `off`, `on`

### Card — `Card` (425:4118)
Variants = `Default`, `Vertical`, `Horizontal`, `Avatar card`

### Avatar
`Avatar` (425:2287), 36 variants: Category (`Male`, `Female`, `Icon`, `Letter`) × Style (`1`–`17`, `Sample 1`, `Sample 2`)
`Avatar group` (266:2324): Size = `lg`, `default`, `sm`

### Table
`Table` (513:6905): Style = `Moderrn` *(sic)*, `Regular`
`Table-primitive` (134:7312): Segements *(sic)* = `Body`, `Head`, `Last cell`, `Hover`

### Drop down
`drop down- primitivie` *(sic)* (140:2296): State = `Default`, `Hover`
`Drop down` (140:3870)

### Combobox
`combobox` (425:4332): Property 1 = `Default`, `Variant2`
`Icon container` (1:7376): Variant = `Large`, `Default`, `Small`

### Pagination
`pagination` (250:2574) · `Next & Previous primitive` (250:2491): State = `Next`, `Previous` · `number primitive` (250:2563): Active = `on`, `off`

### Progress
`progress` (250:3010): Types = `0`, `25`, `50`, `75`, `100`
`Progress primitive` (250:2954): Percent = `0%`–`100%`

### Slider
`Slider` (338:2987): Range = `No`, `Yes`
`Slider / Item` (338:3001): State = `Default`, `Hover`, `Focus`

### Breadcrumb
`Breadcrumb primitive` (250:2346): Active = `on`, `off` · `Breadcrumb` (250:2384)

### Tooltip — `Tool tip` (458:1931)
Position = `left`, `right`, `center`

### Separator — `Seperator` *(sic)* (433:10238)
Seperator = `Horizontal`, `Vertical`

### Status bar — `Status bar` (470:3599)

### Modal
`Modal` (116:4889) · `Modal primitives` (425:4604): States = `Footer`, `Header`

### Popover — `Popover` (338:2198)

### Empty state — `Empty state ` (547:1805) *(trailing space in name)*

### Sonner / Toast
`Sonner` (250:3147): Type = `button`, `close`
`Alert` (250:3098): Types = `warning`, `red`, `info`, `sucess` *(sic)*

### Calendar
`Calendar` (2:13679) · `Calendar cell - primitive` (425:3411): State = `Title`, `Active`, `Default`

### Side navigation
`sidebar-tabs` (171:15095): State = `Default`, `Active`, `Active-1`, `Hover`
`Sidebar-header` (172:24720): State = `Default`, `Header 2`
`sidebar-types` (176:33706): Submenu = `False`, `True`
`sidebar-title/Default` (171:15208) · `sidebar-01` (171:15922) · `SidebarFooter` (180:46439) · `911-hello` (172:24464)

### Sheet
The Sheet page currently contains **no components**. Do not reference the old sheet IDs.

### Icons — 1,469 components
Lucide set, named `Icon / [Name]`, each a **24×24** frame.

### Flags — `Flag Pack` (1:9057)
259 country variants, `Property 1=[country-name]`

---

## 7. Patterns Library (AI / Chat) — page 385:1919

A full conversational-AI pattern set, 22 component sets. Use these rather than building chat UI from scratch.

| Component set | ID | Key variants |
|---|---|---|
| `Chat - Inputs` | 394:6341 | Audio clip, Default, Filled, Transcribing, With Image |
| `Chat - Messages` | 394:6352 | AI, User |
| `Chat input` | 394:11689 | Chat, AI chat, Types3 |
| `Chat bubble` | 409:5841 | Start, End |
| `Chat -pimitives` *(sic)* | 394:11248 | Recipeint *(sic)*, Sender, Quote 1, Quote 2 |
| `Chat - Sidepanel Blocks` | 394:6421 | Content Block, Ai Chat Header, Ai Chat Navigation, Chat Input block |
| `Chat History Title` | 394:6468 | Default, Hover |
| `Popovers` | 394:6371 | Actions, Attachments, Memories, Prompts |
| `AI Media Types` | 394:6380 | File, News, Image, Narratives, Company, Person, Product, Region, Deal, Industry, AI List, Ai Filters |
| `Suggestions` | 394:6432 | Horizontal, Vertical, Grid, Contextual Suggestion, Welcome Message |
| `Suggestion Card` | 394:6455 | Horizontal, Vertical, Compact |
| `Action buttons` | 394:6495 | Ai Actions, User actions, Suggested actions |
| `Thinking & Reasoning` | 394:6509 | Memory Updated, Thought, Thinking, Thinking Longer, Referred to memories, Error, Source Reference, Reasoning, Tools Used |
| `Memory preview` | 394:6543 | Collapsed, Default |
| `File Types` | 394:6557 | Document, Meeting Notes, Compressed File, Image × Close Button Yes/No |
| `Files` | 394:11312 | chat file, AI file type |
| `Sources` | 394:6574 | In-line, Default × Default, Hover |
| `Avatars` | 394:6601 | Ai, User |
| `Details` | 394:6606 | Variable, Regular |
| `Variables` | 394:6613 | Input, Positive, Caution, Default × Mono, Regular |
| `Tools Used` | 394:6638 | Expanded, Minimized |
| `Tools - Media` | 394:6669 | Companies, Icon Container, Social Media Icon |

Loose components: `Chat History` (394:6489), `Reasoning` (394:6535), `Notification Panel/Activity` (489:5998), `Notification/Default` (489:6486)

---

## 8. Design Rules for Lume Components

1. **Font is always Geist.** Inter is the declared fallback only. Never substitute silently.
2. **Primary is Leaf Green/500 (`#6a8001`).** Purple is no longer a brand colour in Lume — if you see purple in older work, it is stale.
3. **Semantic tokens over primitives.** Use `Base/`, `Standard/`, `Spot/` in components, never raw hex.
4. **Three modes must work:** Light, Dark and Sea Blue. Bind to the Tokens collection so all three resolve. Sea Blue substitutes Slate for Neutral, so anything hardcoded to Neutral will break it.
5. **Measured geometry (read from Figma, use these, not guesses):**

| Element | Height | Radius binding |
|---|---|---|
| Button `xl` | 48px | `Numbers/10` |
| Button `lg` | 40px | `Numbers/10` |
| Button `Default` | 36px | `Numbers/10` |
| Button `sm` | 32px | `Numbers/8` |
| Button `icon` | 36×36px | `Radius/8` |
| Badge | 24px | `Numbers/32` (pill) |
| Card | — | `Numbers/16` |
| Alert | — | `Numbers/16` |
| Modal | — | `Radius/16` |

Button padding: 12px horizontal, 8px vertical, 8px gap, across all sizes.

6. **Icons** are 24×24 Lucide frames. Scale down to 20/16/12 as needed inside components.
7. **States required** on every interactive component: Default/Active, Hover, Focus, Disabled. Buttons and Inputs already carry all four.
8. **Focus rings** use `focus/default`, or `focus/destructive` on destructive actions. 3px spread, no blur.

---

## 9. Tailwind / CSS Variable Mapping

Summary only. The full set, including border, spot, status and alpha variables plus the Tailwind config, is in `references/patterns.md`.

```css
/* Light */
--background: #ffffff;                 /* Base/Background */
--foreground: #262626;                 /* Neutral/800 */
--card: #ffffff;
--card-foreground: #171717;            /* Neutral/900 */
--popover: #ffffff;
--popover-foreground: #171717;
--primary: #6a8001;                    /* Leaf Green/500 */
--primary-foreground: #ffffff;
--primary-accent: #d5e588;             /* Leaf Green/100 */
--primary-accent-foreground: #556601;  /* Leaf Green/600 */
--secondary: #f5f5f5;                  /* Neutral/100 */
--secondary-foreground: #171717;
--muted: #f5f5f5;
--muted-foreground: #737373;           /* Neutral/500 */
--destructive: #fb2c36;                /* Red/500 */
--destructive-foreground: #ffffff;
--success: #00a63e;                    /* Green/600 */
--warning: #973c00;                    /* Amber/800 */
--info: #2b7fff;                       /* Blue/500 */
--border: #f5f5f5;                     /* Neutral/100 */
--input: #e5e5e5;                      /* Neutral/200 */
--ring: #d4d4d4;                       /* Neutral/300 */

/* Dark */
--background: #0a0a0a;
--foreground: #f5f5f5;
--primary: #859923;                    /* Leaf Green/400 */
--secondary: #171717;
--muted-foreground: #a1a1a1;
--destructive: #82181a;                /* Red/900 */
--border: #262626;
--input: #404040;
--ring: #525252;

/* Sea Blue */
--background: #ffffff;
--foreground: #314158;                 /* Slate/700 */
--card-foreground: #0f172b;            /* Slate/900 */
--primary: #6a8001;
--secondary: #f1f5f9;                  /* Slate/100 */
--muted-foreground: #62748e;           /* Slate/500 */
--border: #f1f5f9;                     /* Slate/100 */
--input: #e2e8f0;                      /* Slate/200 */
--ring: #cad5e2;                       /* Slate/300 */
```

---

## 10. Component Search Reference

Search with file key `BOf0KJx605OsvCAIcI2AQF`.

| Query | Returns |
|---|---|
| `button` | Buttons, Button-group |
| `badge` | Badge1 |
| `input` | Input (all 8 types), Text area, Form |
| `alert` | Alert (635:758), Alert dialogue, Sonner Alert |
| `table` | Table, Table-primitive |
| `avatar` | Avatar, Avatar group |
| `tabs` | Tabs, Tab-linear-primitives, sidebar-tabs |
| `sidebar` | sidebar-types, sidebar-tabs, sidebar-01, SidebarFooter, Sidebar-header |
| `modal` | Modal, Modal primitives, Popover, Alert dialogue |
| `chat` | Patterns page: Chat Inputs, Messages, bubble, input, primitives |
| `ai` | Patterns page: AI Media Types, Thinking & Reasoning, Avatars |
| `tooltip` | Tool tip |
| `separator` | Seperator |

---

## 11. Known Gaps in the Figma File

Flag these when they come up; do not replicate them in new work.

1. `Base/Warning-foreground` and `Base/Information-foreground` resolve to the same value as their backgrounds in Sea Blue mode.
2. `Custom/Tiertiary` still aliases Neutral in Sea Blue while every sibling aliases Slate.
3. Effect styles `sm`, `md`, `lg`, `xl` apply only the first of the two layers defined in the `shadow/*` variables.
4. `focus/default` (`#a3a3a3`) and `focus/destructive` (`#dc2626`) use hardcoded colours outside the primitive ramps.
5. Corner radius on Buttons, Card, Alert and Badge binds to `Numbers/*` primitives rather than `Radius/*` semantic tokens.
6. The Sheet page is empty; the component was removed without a replacement.
7. **Deleted variable still in use.** `Border/Default` (`VariableID:109:4332`, resolves `#e5e5e5`) was deleted from the Tokens collection but 24 nodes still bind their `strokes` to it — 22 in `Buttons` (Destructive and Outline stroke variants) and 2 in `Badge1` (`Variant=Secondary`). It does not appear in the variables panel and will not respond correctly to Dark or Sea Blue. Rebind to `Base/Border` or `Base/Input`.
8. Spelling in published names: `Seperator`, `Breadcumb`, `Infomation`, `sucess`, `Moderrn`, `Segements`, `Voilet`, `Hightlight`, `Tiertiary`, `pimitives`, `Recipeint`, `primitivie`. `Empty state ` has a trailing space. Match them exactly when looking things up.
9. Text style casing: `Mobile/sm/Regular` and `Mobile/xs/Regular` break the lowercase convention.
10. `Font/family/Font-fallback 2` (`Tomato Grotesk`) is defined in Primitives but unused by any text style.
11. `Base/Card` equals `Base/Background` in Dark (both `#0a0a0a`), so cards have no fill contrast. The border is the only separator, and black shadows are invisible on it.
12. `Standard/Warning-default` resolves to Amber/950 in Dark while every sibling `*-default` resolves to a 500/600 step. Likely a capture or authoring error; verify before relying on it.
13. **Unstyled non-Geist text (2 October 2026 scan of all pages).** No text style applied, so these do not follow the type scale: Accordion body text (4 layers, Inter Regular); Side nav bar "Event name" (2, Inter Medium); the Alert page "Component changelog" / audit summary panel (7, Inter); "Banner title" / "Transfers are unavailable" in Sonner (8) and Alert dialogue (8), SF Pro Display — likely a deliberate iOS mock. Geist Mono on the Patterns page and Inter emoji glyphs are expected.
14. Alert's component variants still contain hidden "Account Restricted" title layers alongside the visible "Activate account now" title. Probably leftovers from an earlier version; confirm before deleting.

---

## 12. Conventions NOT Defined in the Lume Library ⚠️

Everything in this section is **absent from the Lume Figma file**. It is recorded here so code can be written consistently, not because Lume specifies it. Treat each as a project convention pending a Lume decision — never cite one as a Lume token, and never let it override a value that does exist in the library.

### Animation & Transitions ⚠️
Lume defines no motion tokens. Suggested defaults:

| Value | Use |
|---|---|
| `150ms` | Fast — hover feedback, button press |
| `200ms` | Default — most UI transitions |
| `300ms` | Modals, drawers, sheets entering |
| `500ms` | Page transitions, skeleton pulses |
| `ease-out` | Elements entering |
| `ease-in` | Elements leaving |
| `ease-in-out` | Default |

Prefer a named property (`transition-colors`) over `transition-all`.

### Z-Index Scale ⚠️
Lume defines no layering scale. Suggested:

| Value | Layer |
|---|---|
| `0` | Base content |
| `10` | Raised cards, floating elements |
| `20` | Sticky headers, sidebars |
| `30` | Dropdowns, popovers |
| `40` | Drawers, sheets |
| `50` | Modals, dialogs |
| `60` | Toasts (above modals) |

### Breakpoints ⚠️
Lume's type styles are all prefixed `Mobile/` and no breakpoints are defined in the file. Until responsive styles exist in the library, use Tailwind's defaults — `sm: 640` / `md: 768` / `lg: 1024` / `xl: 1280` / `2xl: 1536` — and design mobile-first.

> **Open question for the library.** Every type token is named `Mobile/…` but the scale runs to 48px, which is not a mobile size. Either the prefix is vestigial or a desktop scale is missing. Worth resolving in Figma.

### Monospace Font ⚠️
`Font/family/Font-mono` = `Geist Mono` exists as a primitive, but no text style uses it and Lume defines no mono sizes. When mono is needed (figures, IDs, code), use Geist Mono at the matching Geist size and line height from §1.

### Data-Visualisation Series Order ⚠️
Lume has `Spot/*` (11 palette 500s) and `Hightlight/*` (tint steps for callouts), but defines **no ordered sequence** for chart series. Suggested order, leading with the brand and then chosen for hue separation:

1. `Base/Primary` — Leaf Green/500 `#6a8001` (Dark: Leaf Green/400 `#859923`)
2. `Spot/Blue` `#2b7fff`
3. `Spot/Teal` `#00bba7`
4. `Spot/Purple` `#ad46ff`
5. `Spot/Pink` `#f6339a`
6. `Spot/Orange` `#ff6900`

Leave `Spot/Lime` (`#7ccf00`) and `Spot/Green` out of multi-series charts that include the brand — they sit too close to Leaf Green to tell apart. In Dark, `Spot/*` resolves to the 900 step, which is too dark for series fills on `#0a0a0a`; use the 400 step of the same palette instead.

Use `Hightlight/*` for callout blocks and chart annotations, not for series fills.

### Sidebar Colour Family ⚠️
Lume has no sidebar token family — only `Custom/Sidebar-active` and `Custom/Tiertiary` (values in §3). Build sidebars from those plus `Base/Border` and `Base/Muted-foreground`. Do not invent `sidebar-primary`, `sidebar-accent`, or `sidebar-ring`.

---

## 13. Accessibility Defects in the Library

Measured 17 August 2026. These are live in the Figma file and need fixing there — do **not** work around them per-component in code without flagging them.

| Defect | Detail |
|---|---|
| Primary button label fails AA in Dark | White on `#859923` = 3.2:1. The primary *badge* binds its label to `Base/Background` and passes at 6.2:1 — pointing `Primary-foreground` the same way would fix every button |
| Light status accent pairs fail AA | Success 2.9:1, Information 3.1:1, Destructive 3.9:1 (Dark equivalents all pass) |
| Dark solid Information pair fails | `Information-foreground` `#155dfc` on `Information-background` `#bedbff` = 3.7:1 |

