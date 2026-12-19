---
name: shadcn-new-patterns
description: "Apply this skill whenever building, reviewing, or referencing components from the shadcn_new_patterns Figma design system (file key: INWY4JCP2K9oKF8Xd8f6X4). Covers all component pages: Alerts, Action Bars, Activity, Board View, Cards, Calendar, Dialogs/Modals, Dropdown Menus, Empty States, File Upload, Menus/Navbar, Notifications, Sections, Side Navbar, Sidepanels, Tables, Tooltips, Wizard, and Utility Components. Every measurement, colour, spacing value, and variant name in this file is extracted directly from the Figma source — nothing is inferred or approximated."
---

# shadcn_new_patterns — Design System Skill

**Source file:** `INWY4JCP2K9oKF8Xd8f6X4` (`shadcn_new_patterns`)  
**Extraction method:** Figma Plugin API — all values are exact from the file.  
**Primary brand accent:** `rgb(16,185,129)` (emerald green)  
**Primary text:** `rgb(38,38,38)`  
**Secondary text:** `rgb(115,115,115)`  
**Surface/background:** `rgb(255,255,255)` (white), `rgb(250,250,250)` (off-white), `rgb(245,245,245)` (light grey)

---

## File Structure — Pages

| Page | Key components |
|---|---|
| Alerts (Banners, Etc.) | Info Banner (6 variants) |
| Activity | Activity feed components |
| Action bars | Action Bar, Feedback Bar, Campaign variants |
| Board View | Card (Open/Close), Table Cell, Header, Badge, Column |
| Card | 20+ card types: Narratives, Notes, Company, Person, Events, Hooks, etc. |
| Calendar | Calendar view, Calendar Cell, sub-components |
| Assistant & Agents | Chat/agent UI components |
| Code Snippets | Code block display |
| Combo Item 🛠️ | Composable item components |
| Create | Create flow components |
| Dashboard View | Full dashboard canvas (2000×1248) |
| Dialog/Modals | Dialog, OTP, Success, Add Category, codes variants |
| Dropdown Menus | Filters, Sort By, Column Display triggers + menus |
| Empty | Empty state — With Action Button, Unlinked Accounts |
| Filters & Display | Advanced filter panels |
| File Upload | Upload area (lg/sm), success states, save location |
| Menus | Full menu component set |
| Notifications | Notification Tile, Notification Panel, Labels |
| Nodes & Connectors | Decision tree, connector shapes |
| Top Navbars | Menubar (3 variants), Add-On component (16 variants), Page Header, Extras, View Switcher |
| Sections | Section headers (horizontal & vertical) |
| Side Navbar | Sidebar (4 variants: Primary, Secondary, Tertiary, Quaternary) |
| Sidepanels | 28 panel block types (Key Information, Social Links, Relations, etc.) |
| Tables | 20 column types, full table assemblies across 12 data types |
| Tooltips | Tooltip, Progress Bar, Tooltip Anchor, Tip, Tooltip-CARES |
| Wizard | Wizard Header & Footer, Content Area, Media, Wizard Card |
| Utility Components | Desktop shell, Table Container, Parent Slot |

---

## 1. Info Banner (Alerts)

**Component set ID:** `25778:206883`  
**Page:** Alerts (Banners, Etc.)  

### Variants

| Variant | Background fill | Text & icon colour |
|---|---|---|
| Variant=Positive | `rgb(220,252,231)` | `rgb(22,163,74)` |
| Variant=Caution | `rgb(254,243,199)` | `rgb(217,119,6)` |
| Variant=Highlight | `rgb(250,232,255)` | `rgb(192,38,211)` |
| Variant=Neutral | `rgb(245,245,245)` | `rgb(38,38,38)` |
| Variant=Destructive | `rgb(254,226,226)` | `rgb(220,38,38)` |
| Variant=Informative | `rgb(219,234,254)` | `rgb(37,99,235)` |

### Anatomy

```
Info Banner [COMPONENT — HORIZONTAL layout]
  width: 856px  height: 24px
  padding: 4px top/bottom, 23px left/right
  gap: 10px

  └─ Frame 1 [HORIZONTAL, gap: 8px]
       width: 810px  height: 16px
       ├─ Icon / Bot [INSTANCE, 16×16]  ← colour matches variant
       ├─ DialogDescription [TEXT]
       │    font-size: 12px  font-weight: 400
       │    colour: matches variant
       │    content: "You are viewing the diff of current & new match"
       └─ Button Compact [INSTANCE, 44×16]
            background: rgb(255,255,255)
            padding: 0  gap: 4px  radius: 8px
            ├─ Icon / RotateCcw [16×16]
            ├─ Button [TEXT, 12px 500] — "Restore" or "Dismiss"
            ├─ Icon / Circle [16×16]
            ├─ Badge Number [INSTANCE, 20×20]
            │    bg: rgb(16,185,129)  radius: 9999px
            │    padding: 4px 6px  text: 12px 400 white
            └─ Credit Cost [INSTANCE, 21×16]
                 gap: 4px
                 ├─ Icon / CRED [12×12]
                 └─ count [TEXT, 12px 400]
```

### Usage rules
- Banner sits full-width at top of the view area (not inside a card).
- Each variant carries a matching icon, text colour, and background — do not mix colours across variants.
- Two compact buttons always present: a restore/action button and a dismiss button.
- Font is always 12px / 400 weight for body text, 12px / 500 for button labels.

---

## 2. Action Bar

**Component ID:** `24442:546470`  
**Component set (variants):** `25193:302669` — 9 variants  
**Page:** Action bars  

### Anatomy

```
Action Bar [COMPONENT — HORIZONTAL layout]
  width: 1162px  height: 56px
  background: rgb(255,255,255)
  padding: 12px top/bottom, 16px left, 12px right
  gap: 16px

  ├─ "42,000 results" [TEXT, 12px 400, rgb(115,115,115)]
  ├─ Separator [INSTANCE — vertical line, 0×20]
  ├─ Frame 3 [HORIZONTAL, gap: 16px, 532×20]
  │    ├─ Checkbox [INSTANCE, 86×20]
  │    └─ "Clear 25 Selected" [TEXT, 14px 500, rgb(115,115,115)]
  └─ Frame 4 [HORIZONTAL, gap: 12px, 472×32]
       ├─ Button [INSTANCE, 165×32] — secondary style
       │    bg: rgb(255,255,255)  padding: 8px 12px  radius: 8px
       │    gap: 8px  text: 12px 500 rgb(38,38,38)
       ├─ Button [86×32] — secondary
       ├─ Button [110×32] — secondary
       ├─ Button [110×32] — secondary
       ├─ Button [86×32] — PRIMARY (filled)
       │    bg: rgb(16,185,129)  text: rgb(250,250,250)
       └─ Button [32×32] — icon only (Ellipsis)
```

### Button anatomy (inside Action Bar)

```
Button [HORIZONTAL]
  padding: 8px top/bottom, 12px left/right
  radius: 8px  gap: 8px
  Sub-slots (all optional, toggled via props):
    Icon / [name]  — 16×16
    Button [TEXT]  — label
    Badge Number   — 20×16 or 20×20, radius: 9999
    Icon / ChevronUp
    KbdGroup       — keyboard shortcut group
    Credit Cost    — icon + number
    Badge          — 51×20, radius: 32px
```

### Additional Action Bar components

| Component | Size | Description |
|---|---|---|
| Feedback Bar | 400×56 | Compact feedback strip |
| Select version | 224×260 | Version picker dropdown |
| Action Bar/Campaigns | 3 variants | Campaign-specific action bars |

---

## 3. Board View

**Page:** Board View

### Card component set — ID `25543:61024`

#### Variant: Property 1=Open (expanded)
```
Card [COMPONENT — VERTICAL layout]
  width: 300px  height: 378px
  background: rgb(255,255,255)
  padding: 12px  gap: 12px  radius: 12px

  ├─ Frame 1554 [HORIZONTAL, gap: 7px, 276×40]
  │    ├─ Avatar - Round [24×24, radius: 9000]
  │    │    bg: rgb(245,245,245)
  │    ├─ Frame 1555 [VERTICAL, gap: 4px, 214×40]
  │    │    ├─ Title text [14px, 500]
  │    │    └─ Subtitle text [12px, 400, rgb(115,115,115)]
  │    └─ Button Compact [24×24, radius: 8px, bg: rgb(245,245,245)]
  ├─ Separator [INSTANCE — horizontal line]
  ├─ Frame 1561 [VERTICAL, gap: 12px, 276×250, padding: 0 4px]
  │    ├─ Frame 1562 [HORIZONTAL, gap: 16px] — status/badges row
  │    ├─ Frame 1557 [VERTICAL, gap: 4px] — field row
  │    ├─ Frame 1559 [VERTICAL, gap: 4px] — field row
  │    ├─ Frame 1561 [VERTICAL, gap: 4px] — field row
  │    └─ Frame 1560 [VERTICAL, gap: 4px] — field row (taller, 48px)
  ├─ Separator
  └─ Activity [HORIZONTAL, gap: 8px, 276×16]
       ├─ Tree-Line [20×20]
       ├─ User Activity [INSTANCE, 102×16, bg: white]
       ├─ Context [INSTANCE, 68×16, bg: white]
       └─ "· 5 Days ago" [TEXT, 12px 400, rgb(115,115,115)]
```

#### Variant: Property 1=Close (collapsed)
```
Card [COMPONENT — VERTICAL layout]
  width: 300px  height: 104px
  background: rgb(255,255,255)
  padding: 12px  gap: 12px  radius: 12px

  ├─ Frame 1554 [same header as Open]
  ├─ Separator
  └─ Activity [same footer as Open — "· 5 Mins ago"]
```

### Table Cell — ID `25543:61128` (COMPONENT_SET)
- Width: 348px, Height: 416px
- Contains cell row instances with header + data rows

### Header — ID `25562:3950` (COMPONENT_SET)
- Width: 348px, Height: 155px

### Badge — ID `25896:169510` (COMPONENT_SET)
- Width: 221px, Height: 68px

### Column — ID `25896:169511` (COMPONENT)
- Width: 308px, Height: 986px — full column container

---

## 4. Card Components

**Page:** Card — Section ID `24921:697715`

### Card component inventory

| Component name | Width | Height | Type |
|---|---|---|---|
| Narratives | 440 | 588 | COMPONENT_SET (3 variants) |
| Notes | 400 | 160 | COMPONENT |
| Company | 400 | 156 | COMPONENT |
| Person | 400 | 156 | COMPONENT |
| Region | 400 | 80 | COMPONENT |
| Industry | 400 | 80 | COMPONENT |
| Deal | 400 | 80 | COMPONENT |
| Card - Products (small) | 400 | 96 | COMPONENT |
| Hooks | 440 | 399 | COMPONENT_SET (2 variants) |
| Basic Card - Wrapper | 420 | 184 | COMPONENT |
| Card - Events | 875 | 144 | COMPONENT |
| Card - Education | 407 | 96 | COMPONENT |
| Card - Events 2 | 474 | 112 | COMPONENT |
| Card - Products (medium) | 420 | 112 | COMPONENT |
| Card - Interest | 280 | 44 | COMPONENT |
| Card - Events new | 883 | 164 | COMPONENT |
| dashboard card -001 | 322 | 200 | COMPONENT |
| Card - Avatar group | 420 | 280 | COMPONENT |
| Card - Horizontal - Large | 482 | 416 | COMPONENT |
| Frame card | 421 | 384 | COMPONENT |
| Unmatched record | 400 | 152 | COMPONENT |
| News Card | 192 | 266 | COMPONENT |

### Basic Card - Wrapper anatomy (ID `25193:309562`)
```
Basic Card - Wrapper [COMPONENT]
  width: 420px  height: 184px
  3 children (header + body + footer slots)
```

### Common card radius: 12px–16px
### Common card padding: 12px–16px all sides

---

## 5. Dialog / Modals

**Page:** Dialog/Modals — Section ID `25083:162049`

### Dialog variants

| Component | Width | Height | Description |
|---|---|---|---|
| Dialog (base instance) | 425 | 324 | Standard dialog with 2 content slots |
| Dialog - codes | 460 | 272 | Code-display dialog |
| Dialog - Success | 425 | 238 | Success confirmation |
| Dialog - OTP | 344 | 224 | One-time password entry |
| Dialog - Add Category | 425 | 328 | Category creation form |
| field & button | 350 | 36 | Inline combobox + button |

### Dialog anatomy (ID `25307:176909`)

```
Dialog [INSTANCE — VERTICAL layout]
  width: 425px  height: 324px
  background: rgb(255,255,255)
  padding: 24px top, 24px left/right, 20px bottom
  gap: 20px  radius: 16px

  ├─ Frame 1 [HORIZONTAL, gap: 8px, 377×48]   ← Header zone
  │    ├─ Icon / Triangle [INSTANCE, 16×16, rgb(38,38,38)]
  │    └─ Dialog Header [FRAME — VERTICAL, gap: 4px, 377×48]
  │         ├─ DialogTitle [TEXT]
  │         │    font-size: 16px  font-weight: 600
  │         │    colour: rgb(38,38,38)
  │         │    content: "Dialog title"
  │         └─ DialogDescription [TEXT]
  │              font-size: 14px  font-weight: 400
  │              colour: rgb(115,115,115)
  │              content: "This is a dialog description"
  ├─ Slot [INSTANCE, 377×68]   ← Content slot 1
  │    bg: rgb(168,85,247)  [purple = swap indicator]
  │    padding: 24px all  gap: 8px
  │    "Slot (swap it with your content)" [14px 400]
  ├─ Slot [INSTANCE, 377×68]   ← Content slot 2 (same)
  ├─ Dialog Footer [FRAME — HORIZONTAL, gap: 8px, 377×36]
  │    ├─ Button [70×36] — Cancel (secondary)
  │    │    bg: rgb(255,255,255)  padding: 8px 12px  radius: 8px
  │    │    text: "Cancel" 14px 500 rgb(38,38,38)
  │    └─ Button [116×36] — Primary action
  │         bg: rgb(16,185,129)  padding: 8px 12px  radius: 8px
  │         text: "Save changes" 14px 500 rgb(250,250,250)
  └─ Button [32×32] — Close (X icon, top-right)
       bg: rgb(255,255,255)  radius: 8px
       Icon / X [16×16, rgb(38,38,38)]
```

### Slot convention
- Slots use `rgb(168,85,247)` (purple) as a background to signal "swap this with your content".
- Slot padding: 24px all sides. Slot height base: 68px.

---

## 6. Dropdown Menus

**Page:** Dropdown Menus (Filters, Sorts Etc.)  
**Component set ID:** `24139:26508`

### Variants

| Variant | Trigger width | Description |
|---|---|---|
| Property 1=Filters | 150px trigger | Filter dropdown |
| Property 1=Sort By | 197px trigger | Sort dropdown |
| Property 1=Column Display | 166px trigger | Column visibility |

### Anatomy (all variants share this structure)

```
DropdownMenu [INSTANCE — VERTICAL layout]
  trigger height: 36px  gap: 8px

  ├─ Button [INSTANCE — HORIZONTAL]  ← Trigger button
  │    bg: rgb(255,255,255)
  │    padding: 8px top/bottom, 12px left/right
  │    radius: 8px  gap: 8px
  │    [icon] + [label text] + optional chevron/badge
  └─ DropdownMenu / Menu [INSTANCE — VERTICAL]
       width: 224px  height: 368px
       bg: rgb(255,255,255)
       padding: 4px all  gap: 0  radius: 8px
       15 child items (menu rows)
```

### DropdownMenu / Menu (standalone component ID `26280:152208`)
- Width: 224px, Height: 368px
- Contains 15 menu item rows

---

## 7. Empty States

**Page:** Empty  
**Section ID:** `24890:36233`

### Components

#### Empty - With Action Button (ID `24890:39704`)
- Width: 308px  Height: 160px
- 1 child frame (centred content with CTA)

#### Empty - Unlinked Accounts (ID `24893:4259`)
- Width: 400px  Height: 164px
- 3 children

---

## 8. File Upload

**Page:** File Upload  
**Section ID:** `25043:394162`

### Component inventory

| Component | Width | Height | Description |
|---|---|---|---|
| File upload - lg | 600 | 429 | Large upload area (full) |
| File upload area | 424 | 236 | Drop zone |
| Success message | 423 | 164 | Upload success notification |
| Uploaded files | 484 | 316 | File list after upload |
| Files - Uploaded | 600 | 500 | Full uploaded state |
| Success Modal | 600 | 220 | Modal on completion |
| Save location | 592 | 428 | COMPONENT_SET (3 variants) |
| File upload - sm | 360 | 295 | Small upload area |

---

## 9. Top Navbars

**Page:** Top Navbars  
**Section ID:** `24311:157959`

### Menubar component set (ID `25240:185326`)

#### Variants

| Variant | Width | Height | Description |
|---|---|---|---|
| Variant=Primary | 1744 | 112 | Full menubar with filter row |
| Variant=Level 2 | 1744 | 100 | Secondary level nav |
| Variant=Level 3 | 1744 | 36 | Tertiary / compact bar |

#### Primary Menubar anatomy

```
Menubar [COMPONENT — VERTICAL layout]
  width: 1744px  height: 112px
  background: rgb(255,255,255)
  padding: 12px top/bottom, 16px left/right
  gap: 16px

  ├─ Main Stack [HORIZONTAL, gap: 16px, 1712×36]
  │    ├─ Left Stack [HORIZONTAL, gap: 12px, 567×36]
  │    │    ├─ Add On 1 (Start) [INSTANCE, 142×36]  ← Title or search
  │    │    ├─ Add On 2 (Start) [INSTANCE, 81×36]   ← Breadcrumb
  │    │    └─ Add On 3 (Start) [INSTANCE, 320×36]  ← InputGroup/Search
  │    └─ Right Stack [HORIZONTAL, gap: 12px, 606×36]
  │         ├─ Add On 5 (End) [184×36]  ← Toggle Group
  │         ├─ Add On 4 (End) [158×36]  ← Dropdown Trigger
  │         ├─ Add-On component [240×36]
  │         ├─ Add On 2 (End) [92×36]   ← Button
  │         └─ Add On 1 (End) [92×36]   ← Button
  └─ Applied Filters [HORIZONTAL, gap: 16px, 1712×36]
       ├─ Frame 5 [HORIZONTAL, gap: 12px] — filter chips row
       │    ├─ Filter Buttons [187×32]
       │    ├─ Filter Buttons [235×32]
       │    ├─ Filter Applied 4 [32×32, icon only]
       │    ├─ Filter Applied 5–9 [170×28 each, gap: -1px]
       └─ Frame 9 [HORIZONTAL, gap: 12px] — results + right actions
            ├─ "70M Results" [TEXT, 12px 400, rgb(115,115,115)]
            ├─ Add On 8 (End) [116×36]
            ├─ Add On 7 (End) [162×36]
            └─ Add On 6 (End) [173×36]
```

### Add-On component set (ID `25229:143502`) — 16 variants

| Variant | Width | Height |
|---|---|---|
| Toggle Group | 240 | 36 |
| Dropdown Trigger | 158 | 36 |
| Button | 92 | 36 |
| InputGroup | 320 | 36 |
| Button Compact | 76 | 32 |
| Notification Trigger | 48 | 36 |
| Avatar - Round | 36 | 36 |
| Credit Cost | 88 | 36 |
| Tabs | 110 | 36 |
| Title | 75 | 24 |
| Title & Subtitle | 166 | 48 |
| Breadcrumb | 284 | 36 |
| Results | 69 | 16 |
| View Switch | 127 | 36 |
| DropdownMenu Trigger | 200 | 48 |
| Button Group - Multi-Action | 105 | 36 |

### Other top nav components

| Component | ID | Width | Height | Description |
|---|---|---|---|---|
| Extras | `25240:185327` | 1784 | 205 | 2 variants |
| Page Header | `25240:185602` | 1794 | 255 | 3 variants |
| View Switcher | `26026:101814` | 283 | 452 | Single component |
| Menubar - Alternative | `26272:144483` | 1784 | 260 | 2 variants |

---

## 10. Side Navbar (Sidebar)

**Page:** Side Navbar (for Main Menu, Settings, Etc)  
**Component set ID:** `24099:27482`

### Variants

| Variant | Width | Height | Description |
|---|---|---|---|
| Type=Primary | 256 | 1483 | Main nav with groups + promotional card |
| Type=Secondary | 256 | 1483 | 5 children |
| Type=Tertiary | 256 | 1483 | 3 children |
| Type=Quaternary | 256 | 1483 | 1 child |

### Primary Sidebar anatomy (ID `24090:342188`)

```
Sidebar [COMPONENT — VERTICAL layout]
  width: 256px  height: 1483px
  background: rgb(250,250,250)
  padding: 0  gap: 0

  ├─ SidebarHeader [FRAME — VERTICAL, padding: 8px all, gap: 8px]
  │    height: 66px  bg: rgb(250,250,250)
  │    └─ Sidebar / SidebarMenuButton [INSTANCE, 240×50]
  │         layout: HORIZONTAL  padding: 8px all  gap: 8px  radius: 8px
  │         ├─ Sidebar / MediaAsset [32×32, radius: 32px]  ← Brand icon/logo
  │         ├─ Flex Vertical [FRAME, 184×34, gap: 2px]
  │         │    ├─ Workspace name [14px 500]
  │         │    └─ Role/subtitle [12px 400, rgb(115,115,115)]
  │         ├─ Sidebar / CollapseIcon [16×16]
  │         └─ Badge Number [20×20, radius: 9999, bg: rgb(245,245,245)]
  │
  ├─ SidebarContent [FRAME — VERTICAL, 256×1209, gap: 0]
  │    └─ [6× Sidebar / SidebarGroup instances]
  │         Each group: VERTICAL, padding: 8px all, gap: 0
  │         ├─ Sidebar / SidebarGroupLabel [240×32]
  │         │    HORIZONTAL, padding: 0 8px, gap: 129px, radius: 8px
  │         │    ├─ Label text [12px]
  │         │    └─ [Action icon or count]
  │         ├─ Search [FRAME — VERTICAL, 232×46, gap: 8px]
  │         └─ SidebarMenu [FRAME — VERTICAL, 240px, gap: 2px]
  │              ← Contains 21 menu items per group
  │
  ├─ Promotional [FRAME — VERTICAL, 256×160]
  │    padding: 10px all  gap: 10px  bg: rgb(250,250,250)
  │    └─ Sidebar - Card [240×140, radius: 12px, bg: white]
  │         padding: 16px all  gap: 12px
  │         ├─ Frame 1 [VERTICAL, gap: 8px] — title + description
  │         ├─ Input [200×36, radius: 8px, bg: white]
  │         └─ Button [200×36, radius: 8px, bg: rgb(16,185,129)]
  │              text: rgb(250,250,250)
  │
  └─ SidebarFooter [FRAME — VERTICAL, 256×48]
       padding: 8px all  gap: 8px  bg: rgb(250,250,250)
       └─ Sidebar / SidebarMenuButton [240×32]
            HORIZONTAL  padding: 8px all  gap: 8px  radius: 8px
            ├─ Icon / SquareTerminal [16×16]
            ├─ "Admin Settings" [TEXT, 14px 400, rgb(38,38,38)]
            ├─ Secondary [TEXT, 12px 400, rgb(115,115,115)]
            ├─ Badge [51×20, radius: 32px, bg: rgb(16,185,129)]
            ├─ Sidebar / CollapseIcon [16×16]
            └─ Badge Number [20×20, radius: 9999]
```

### SidebarMenuButton sizing
- Expanded (header): 240×50px
- Collapsed (footer/items): 240×32px
- Always: `HORIZONTAL` layout, `padding: 8px all`, `gap: 8px`, `radius: 8px`

---

## 11. Sidepanels

**Page:** Sidepanels (for Company, People, Etc.)  
**Section ID:** `24278:270969`  
**Standard panel width:** 432px (all components unless noted)

### Panel block inventory

| Component | Height | Description |
|---|---|---|
| Key Information | 348 | Key data fields |
| Social Links | 292 | Social profile links |
| Subsidiaries | 124 | Subsidiary company list |
| Key Indicators | 444 | KPI metrics |
| Company (header) | 80 | Company identity strip |
| Company Tabs | 56 | Tab navigation |
| Internal Fields | 348 | Custom internal data |
| Relations | 468 | Related entities |
| Similar Companies | 236 | Similar company cards |
| Keywords | 164 | Tag/keyword list |
| People | 420 | People list |
| Sports Deals | 456 | Sports deal data |
| Latest News | 404 | News feed |
| Latest Updates | 404 | Update feed |
| Top Industries | 236 | Industry breakdown |
| Activity | 448 | Activity timeline |
| Narratives | 250 | Written narratives |
| Hooks | 460 | Hook items |
| Deals | 240 | Deal list |
| Recent Investments | 236 | Investment list |
| Countries | 352 | Country data |
| Unmatched record | 400 | 152px — unlinked record alert |
| Notes | 456 | Notes with 5 children |
| Sync data | 400 | 72px — sync status strip |
| Dropdown Menu | 224 | 476px — sidepanel dropdown |
| Display Menu | 224 | 296px — display options menu |
| Rating | 312 | 464px — star rating component |
| Stars | 160 | 204px — COMPONENT_SET (5 variants) |

### Blocks section (ID `24278:271598`)
- Width: 672px  Height: 3034px
- Additional block-level components

---

## 12. Tables

**Page:** Tables

### Table Primitives component set (ID `24014:317279`)
Standard column width: **190px**, height: **612px** (full column including header + 10 rows)

#### Column type variants (primitive set)

| Variant name | Width | Notes |
|---|---|---|
| Type=Checkbox Column, Group=No | 32 | Narrow — checkbox only |
| Type=Nested Column, Group=No | 32 | Narrow — nesting indicator |
| Type=Match Column, Group=No | 32 | Narrow — match score |
| Type=Avatar, Group=No | 190 | Avatar with name |
| Type=Add table, Group=No | 190 | Add column CTA |
| Type=Badge Column, Group=No | 190 | Badge cell |
| Type=Company Column, Group=No | 190 | Company with logo |
| Type=Button Column, Group=No | 190 | Button CTA |
| Type=Button Column, Group=Yes | 190 | Button CTA (grouped) |
| Type=Person Entity, Group=No | 190 | Person with avatar |
| Type=Flag Column, Group=No | 190 | Flag indicator |
| Type=Text Column, Group=No | 190 | Plain text |
| Type=Source Column, Group=No | 190 | Source attribution |
| Type=People Column, Group=Yes | 190 | People (grouped) |
| Type=Flag Column, Group=Yes | 190 | Flag (grouped) |
| Type=Company Column, Group=Yes | 190 | Company (grouped) |
| Type=Link Column, Group=No | 190 | Hyperlink |
| Type=Select Column, Group=No | 190 | Select/dropdown |
| Type=Switch Column, Group=No | 190 | Toggle switch |
| Type=Table actions, Group=No | 56 | Action icons column |

### Table Columns component set (ID `24819:557708`)
Width: 2588px  Height: 3201px

#### Domain-specific column types
People, Job title, Work Email, Phone Number, Company, Seniority, Location, Industry, Department, Buyer, Seller, Stage, Priority, Value, Probability — all 190×612px

### Cell anatomy (Text Column example)

```
Table / Column — Type=Text Column [COMPONENT — VERTICAL]
  width: 190px  height: 612px
  bg: rgb(255,255,255)  layout: VERTICAL  gap: 0

  ├─ Table / Head [INSTANCE — HORIZONTAL]
  │    width: 190px  height: 40px
  │    bg: rgb(245,245,245)
  │    padding: 0 12px  gap: 8px
  │    ├─ Icon / GripVertical [16×16]  ← drag handle
  │    ├─ Frame 1 [HORIZONTAL, 142×16, gap: 8px]
  │    │    ├─ Checkbox [16×20]
  │    │    ├─ Icon / Smile [16×16]  ← column type icon
  │    │    ├─ HEAD TEXT [TEXT, 12px 500, rgb(115,115,115)]
  │    │    │    content: "Text Column"
  │    │    ├─ Icon / Info [16×16]
  │    │    └─ Badge [67×20, radius: 32px, bg: rgb(220,252,231)]
  │    └─ Icons [HORIZONTAL, 16×16, gap: 8px]
  │         ├─ Second Icon / EllipsisVertical [16×16]
  │         └─ First Icon / EllipsisVertical [16×16]
  │
  └─ [10× Table / Cell instances]  — each row
       height: 52px  HORIZONTAL  padding: 8px 12px  gap: 8px
       ├─ Expand [INSTANCE, 16×16]  ← row expand toggle
       ├─ Frame 5 [HORIZONTAL, 166×20, gap: 8px]
       │    ├─ Checkbox [16×16]
       │    ├─ Icon / Laugh [16×16]  ← row icon
       │    ├─ Text [TEXT, 14px 400, rgb(38,38,38)] — cell content
       │    ├─ Icon (secondary)
       │    ├─ Avatar - Round [16×16, radius: 9000]
       │    └─ "+4%" [TEXT, 14px 400, rgb(22,163,74)] ← trend indicator
       ├─ Badge [67×20, radius: 32px]
       ├─ Button [32×32, radius: 8px]
       └─ Icon [16×16]
```

### Table assemblies (full table frames)

| Table | Width | Height | Description |
|---|---|---|---|
| Table - People | 1536 | 1072 | People directory |
| Table - Investors | 1536 | 1072 | Investor list |
| Table - Opportunities | 1536 | 1072 | Opportunities |
| Table - Companies | 1536 | 528 | Companies (shorter) |
| Table - Campaign Participants | 2290 | 1072 | Wide — campaigns |
| Table - Records | 1910 | 1072 | Records |
| Table - Properties | 2100 | 1072 | Properties |
| Table - Customers | 2290 | 1072 | Customers |
| Table - Campaigns | 2290 | 1072 | Campaigns |
| Table - Hooks | 1736 | 1072 | Hooks |
| Table - Custom Entity | 1736 | 1072 | Custom entity |

### Master Table section (ID `24824:342944`)
- Width: 2400px  Height: 1272px

### Pre-built table components

| Component | Width | Height |
|---|---|---|
| Company (full table) | 2090 | 612 |
| People (full table) | 2166 | 612 |

---

## 13. Notifications

**Page:** Notifications  
**Section ID:** `24893:19594`

### Component inventory

| Component | Size | Type | Description |
|---|---|---|---|
| Notification - Avatars | 281×104 | COMPONENT_SET (3 variants) | Avatar stack for notifications |
| Notification Panel | 400×220 | COMPONENT | Panel container |
| Labels | 53×16 | COMPONENT | Label tag |
| Notifications | 400×592 | COMPONENT | Full notification list |
| Notification Panel/Activity | 400×744 | COMPONENT | Activity-style panel |
| Notification Tile | 440×236 | COMPONENT_SET (2 variants) | Individual tile |

### Notification Tile anatomy (ID `24896:335722`)

#### State=Default
```
Notification Tile [COMPONENT — HORIZONTAL layout]
  width: 400px  height: 80px
  background: rgb(255,255,255)
  padding: 8px all  gap: 12px  radius: 8px

  ├─ Notification - Avatars [40×40]
  │    HORIZONTAL  gap: -20px  (avatar overlap)
  │    ├─ Avatar - Round [40×40, radius: 9000, bg: rgb(245,245,245)]
  │    └─ Icon Container [20×20, radius: 32px, bg: white]
  ├─ Frame 1651 [VERTICAL, 304×64, gap: 4px]
  │    ├─ Labels [INSTANCE, 64×16]
  │    ├─ Frame 1653 [HORIZONTAL, 304×20, gap: 8px]
  │    │    ← name + action
  │    └─ "Simon added new chart" [TEXT, 14px 400, rgb(115,115,115)]
  └─ Frame 1652 [VERTICAL, 16×64, gap: 12px, padding: 2px 0]
       ├─ Icon / Ellipsis [16×16]
       └─ "4h" [TEXT, 12px 500, rgb(115,115,115)]
```

#### State=Hover
- Identical structure to Default
- Background changes to `rgb(245,245,245)`

---

## 14. Tooltips

**Page:** Tooltips (Source, Etc)  
**Section ID:** `24923:705018`

### Component inventory

| Component | Size | Type | Description |
|---|---|---|---|
| Tooltip | 400×364 | COMPONENT | Rich tooltip card |
| Progress Bar | 177×188 | COMPONENT_SET (5 variants) | Progress indicator |
| Tooltip - CARES | 338×495 | COMPONENT_SET (3 variants) | CARES-style tooltip |
| Tooltip Anchor | 104×155 | COMPONENT_SET (6 variants) | Anchor/trigger |
| Tip | 97×50 | COMPONENT_SET (4 variants) | Minimal tooltip tip |

### Tooltip anatomy (ID `24923:705017`)

```
Tooltip [COMPONENT — VERTICAL layout]
  width: 400px  height: 364px
  padding: 0  gap: -8px  (arrow overlap)

  ├─ Card - Horizontal - Medium [INSTANCE — VERTICAL]
  │    width: 400px  height: 358px
  │    bg: rgb(255,255,255)
  │    padding: 16px all  gap: 16px  radius: 16px
  │    │
  │    ├─ Frame 2 [HORIZONTAL, 278×42, gap: 8px]
  │    │    ├─ Card Header [HORIZONTAL, 278×42, gap: 12px]
  │    │    │    ← Avatar/logo + name + subtitle
  │    │    └─ Button Compact [24×24, radius: 8px, bg: rgb(245,245,245)]
  │    │
  │    ├─ Description [TEXT, 278×80]
  │    │    font-size: 14px  font-weight: 400
  │    │    colour: rgb(38,38,38)
  │    │    (truncated text with "...")
  │    │
  │    ├─ Card Content [VERTICAL, 368×268, gap: 8px]
  │    │    └─ Simple List [INSTANCE, 368×268]
  │    │         bg: rgb(245,245,245)  radius: 12px
  │    │         gap: 20px (HORIZONTAL — two columns)
  │    │
  │    └─ Card Footer [VERTICAL, 278×68, gap: 8px]
  │         └─ Slot [INSTANCE, 278×68, bg: rgb(168,85,247)]
  │              padding: 24px all
  │
  └─ Arrow [VECTOR, 10×10, bg: rgb(255,255,255)]
```

---

## 15. Wizard

**Page:** Wizard  
**Section ID:** `25304:58880`

### Component inventory

| Component | Size | Type | Description |
|---|---|---|---|
| Wizard Content view area | 896×512 | COMPONENT | Main content canvas |
| Wizard Header & Footer | 936×216 | COMPONENT_SET (2 variants) | Step header + navigation footer |
| Media | 80×148 | COMPONENT_SET (2 variants) | Step media indicator |
| Wizard Card new | 973×793 | COMPONENT_SET (3 variants) | Full wizard card |
| Suggestion Trigger | 48×48 | COMPONENT | AI suggestion trigger button |

---

## 16. Sections (Section Headers)

**Page:** Sections  
**Section ID:** `24819:562814`

### Components

| Component | Size | Type | Description |
|---|---|---|---|
| Sections - Horizontal (wide) | 1426×48 | COMPONENT | Full-width horizontal section header — 11 children |
| Sections - Horizontal (narrow) | 130×308 | COMPONENT | Narrow vertical list — 7 children |
| Section | 180×230 | COMPONENT_SET (3 variants) | Standard section header |

---

## 17. Activity

**Page:** Activity  
**Section ID:** `24298:205478` (Components), `25303:53558` (Examples)

- Components section: 647×1688px
- Examples section: 753×1156px

---

## 18. Combo Item

**Page:** Combo Item 🛠️  
**Section ID:** `24763:21486`  
- Size: 2195×2130px — large composable item toolkit

---

## 19. Menus

**Page:** Menus  
**Section ID:** `25277:68305`  
- Size: 1064×1984px

---

## 20. Utility Components

**Page:** Utility Components  
**Section ID:** none — top-level components

| Component | Size | Description |
|---|---|---|
| Desktop - 1 | 1440×848 | Base desktop frame shell |
| Table container | 256×68 | Table wrapper |
| Parent Slot | 256×68 | Generic slot container |

---

## Global Tokens (observed across all components)

### Colour palette (as used in components)

| Role | Value | Usage |
|---|---|---|
| Primary accent | `rgb(16,185,129)` | Primary buttons, active states, positive badges |
| Primary text | `rgb(38,38,38)` | All body text, headings, icons |
| Secondary text | `rgb(115,115,115)` | Captions, secondary labels, timestamps, result counts |
| White surface | `rgb(255,255,255)` | Card backgrounds, button backgrounds |
| Off-white | `rgb(250,250,250)` | Sidebar background, header background |
| Light grey | `rgb(245,245,245)` | Table headers, hover states, disabled elements, avatar backgrounds |
| Positive green | `rgb(22,163,74)` | Positive alert text/icon, success indicators |
| Positive light | `rgb(220,252,231)` | Positive alert background, positive badge background |
| Caution amber | `rgb(217,119,6)` | Caution alert text/icon |
| Caution light | `rgb(254,243,199)` | Caution alert background |
| Highlight purple | `rgb(192,38,211)` | Highlight alert text/icon |
| Highlight light | `rgb(250,232,255)` | Highlight alert background |
| Destructive red | `rgb(220,38,38)` | Destructive alert text/icon |
| Destructive light | `rgb(254,226,226)` | Destructive alert background |
| Informative blue | `rgb(37,99,235)` | Informative alert text/icon |
| Informative light | `rgb(219,234,254)` | Informative alert background |
| Slot purple | `rgb(168,85,247)` | Slot/content-swap indicator (not a UI colour) |
| Trend positive | `rgb(22,163,74)` | Positive trend indicators ("+4%") |

### Typography scale (observed)

| Size | Weight | Usage |
|---|---|---|
| 12px | 400 | Captions, badge labels, timestamps, result counts, banner body |
| 12px | 500 | Column headers, secondary labels, time labels |
| 14px | 400 | Body text, cell content, descriptions, notification text |
| 14px | 500 | Button labels, menu items, sidebar menu items |
| 16px | 600 | Dialog titles |

### Spacing system (observed from padding/gap values)

| Value | Context |
|---|---|
| 2px | Minimal internal gap (badge internals) |
| 4px | Icon-label gaps, tight component gaps |
| 6px | Badge padding (vertical), small gaps |
| 7px | Board card header gap |
| 8px | Standard internal padding for buttons, sidebar items, notification tiles |
| 10px | Sidebar promotional zone padding, card/group padding |
| 12px | Standard cell padding (horizontal), card outer padding, button padding |
| 16px | Large section padding, action bar padding, card padding |
| 20px | Dialog bottom padding, notification panel padding |
| 24px | Dialog horizontal padding, slot padding, card section padding |

### Border radius scale (observed)

| Value | Usage |
|---|---|
| 0px | Flat containers (menus, table columns, banners) |
| 4px | Kbd component |
| 8px | Buttons (standard), sidebar menu buttons, notification tiles, card actions |
| 9px | Badge (32px radius — uses 32px in practice) |
| 12px | Cards, board cards, sidebar promotional card, list containers |
| 16px | Dialog, tooltip card |
| 32px | Badge with left icon (pill shape) |
| 9000px / 9999px | Fully round (avatars, badge numbers) |

### Component height standards

| Height | Standard usage |
|---|---|
| 16px | Icon size (standard), label text height |
| 20px | Badge Number, inline badge |
| 24px | Compact button, small avatar |
| 32px | Icon-only button, sidebar footer button height |
| 36px | Standard input / trigger button height |
| 40px | Table header height, sidebar menu button (header) |
| 48px | Page header row height, sidebar header |
| 50px | Sidebar brand button (header) |
| 52px | Table cell row height |
| 56px | Action bar height |

---

## Component Slot Convention

Throughout this design system, purple slots (`rgb(168,85,247)`) mark areas intended for content injection. When you see a `Slot` instance with a purple background, it is a placeholder — swap it with the actual content component for that context. Do not render purple backgrounds in production.

---

## Page-level canvas sizes

All full-page view examples use: **2000×1248px** (widescreen viewport frame).
