# Lume — Extended Pattern Reference

Tailwind config, CSS variables, and component patterns for the Lume Design System.
Companion to `SKILL.md`, which holds the token tables and component inventory.
Updated 2 October 2026 to match the Leaf Green brand ramp and the Sea Blue mode,
the removal of the remote Inter text styles, and the new xl/2xl/3xl line heights.

> **Verification status.** This file carries the same convention as `SKILL.md`:
> values marked ✅ were confirmed against the live library. Values marked ⚠️ are
> **not defined in the Lume Figma file** — they are project conventions filled in
> so code can be written, and they need a Lume decision before they become real.
> Never present a ⚠️ value as a Lume token.
>
> **Font is Geist. Primary is `#6a8001`.** Any pattern below that appears to want
> Inter or a purple primary is a porting error — report it rather than following it.

---

## Table of Contents

1. Tailwind Config
2. CSS Variables (globals.css)
3. Component Patterns
   - Buttons
   - Inputs & Form Elements
   - Cards
   - Badges & Status Chips
   - Avatars
   - Navigation (Navbar, Sidebar, Tabs, Breadcrumb, Segmented Control, Pagination)
   - Feedback (Alert, Toast, Skeleton, Empty State, Spinner, Progress)
   - Overlays (Modal, Sheet, Popover, Tooltip, Dropdown, Alert Dialogue)
   - Data Display (Table, Stat Card, Chart Container)
   - Page Layouts
4. Dark Mode Toggle
5. What to Avoid

---

## 1. Tailwind Config

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Lume ships Geist only — Regular / Medium / SemiBold.
        sans: ["Geist", "system-ui", "-apple-system", "sans-serif"],
        // ⚠️ No mono family is defined in the Lume library.
        mono: ["Geist Mono", "ui-monospace", "monospace"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",              // Base/Primary #6a8001 ✅
          foreground: "var(--primary-foreground)",
          hover: "var(--primary-hover)",          // #889934 ✅
          muted: "var(--primary-muted)",          // #b4bf80 ✅
          accent: {
            DEFAULT: "var(--primary-accent-background)",
            foreground: "var(--primary-accent-foreground)",
          },
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        // Lume separates solid "default" fills from tinted "accent" pairs.
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
          accent: {
            DEFAULT: "var(--destructive-accent-background)",
            foreground: "var(--destructive-accent-foreground)",
          },
        },
        success: {
          DEFAULT: "var(--success-background)",
          foreground: "var(--success-foreground)",
          accent: {
            DEFAULT: "var(--success-accent-background)",
            foreground: "var(--success-accent-foreground)",
          },
        },
        warning: {
          accent: {
            DEFAULT: "var(--warning-accent-background)",
            foreground: "var(--warning-accent-foreground)",
          },
        },
        information: {
          accent: {
            DEFAULT: "var(--information-accent-background)",
            foreground: "var(--information-accent-foreground)",
          },
        },
        // Spot/* — each resolves to the 500 step of its palette.
        spot: {
          red: "var(--spot-red)",
          orange: "var(--spot-orange)",
          yellow: "var(--spot-yellow)",
          lime: "var(--spot-lime)",
          green: "var(--spot-green)",
          pink: "var(--spot-pink)",
          purple: "var(--spot-purple)",
          violet: "var(--spot-violet)",   // Lume spells this token "Spot/Voilet"
          blue: "var(--spot-blue)",
          teal: "var(--spot-teal)",
          rose: "var(--spot-rose)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        // Custom/* — Lume has no dedicated sidebar token family.
        "sidebar-active": "var(--sidebar-active)",  // Custom/Sidebar-active
        tertiary: "var(--tertiary)",                // Custom/Tiertiary
      },
      borderRadius: {
        // Radius/* tokens — note Lume includes 10 and 24, and has no "full".
        "2": "2px",
        "4": "4px",
        "6": "6px",
        "8": "8px",
        "10": "10px",
        "12": "12px",
        "16": "16px",
        "24": "24px",
      },
      spacing: {
        // Gap/* tokens.
        "2": "2px", "4": "4px", "6": "6px", "8": "8px", "10": "10px",
        "12": "12px", "16": "16px", "24": "24px", "32": "32px", "40": "40px",
      },
      borderWidth: {
        DEFAULT: "1px", // border-width/border = 1 ✅
      },
      boxShadow: {
        "2xs": "0 1px 0 0 var(--shadow-color)",
        xs:    "0 1px 2px 0 var(--shadow-color)",
        sm:    "0 1px 3px 0 var(--shadow-color), 0 1px 2px -1px var(--shadow-color)",
        md:    "0 4px 6px -1px var(--shadow-color), 0 2px 4px -2px var(--shadow-color)",
        lg:    "0 10px 15px -3px var(--shadow-color), 0 4px 6px -4px var(--shadow-color)",
        xl:    "0 20px 25px -5px var(--shadow-color), 0 8px 10px -6px var(--shadow-color)",
        "2xl": "0 25px 50px -12px var(--shadow-color)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        // ⚠️ Duration not defined in Lume — see SKILL.md §12.
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

**Type scale.** Lume's type styles carry explicit px line-heights, so they don't
map onto Tailwind's defaults. Define them as utilities rather than overriding
`fontSize`:

```css
@layer utilities {
  .text-5xl-semibold { font-size: 48px; line-height: 60px; font-weight: 600; }
  .text-4xl-semibold { font-size: 40px; line-height: 58px; font-weight: 600; }
  .text-3xl-semibold { font-size: 32px; line-height: 42px; font-weight: 600; }
  .text-2xl-semibold { font-size: 24px; line-height: 34px; font-weight: 600; }
  .text-xl-semibold  { font-size: 20px; line-height: 28px; font-weight: 600; }
  .text-lg-regular   { font-size: 16px; line-height: 24px; font-weight: 400; }
  .text-lg-medium    { font-size: 16px; line-height: 24px; font-weight: 500; }
  .text-md-regular   { font-size: 14px; line-height: 21px; font-weight: 400; }
  .text-md-medium    { font-size: 14px; line-height: 21px; font-weight: 500; }
  .text-md-semibold  { font-size: 14px; line-height: 21px; font-weight: 600; }
  .text-sm-medium    { font-size: 12px; line-height: 18px; font-weight: 500; }
  .text-sm-semibold  { font-size: 12px; line-height: 18px; font-weight: 600; }
  .text-xs-medium    { font-size: 10px; line-height: 15px; font-weight: 500; }
  .text-xs-semibold  { font-size: 10px; line-height: 15px; font-weight: 600; }
}
```

All letter-spacing is `0`. Text case is `ORIGINAL` — never apply `uppercase`.

---

## 2. CSS Variables (globals.css)

Hex values as documented in the Lume `Tokens` collection. Written as hex rather
than HSL so nothing is lost or invented in conversion.

```css
@layer base {
  :root {
    /* Brand ✅ */
    --primary: #6a8001;                      /* Base/Primary — Leaf Green/500 */
    --primary-hover: #889934;                /* sampled, Buttons sheet */
    --primary-muted: #b4bf80;                /* disabled, Buttons sheet */
    --primary-foreground: #ffffff;
    --primary-accent-background: #d5e588;    /* Leaf Green/100 */
    --primary-accent-foreground: #556601;    /* Leaf Green/600 */

    /* Neutrals — all ✅ resolved live 2026-08-17 */
    --background: #ffffff;                   /* Base/Background ✅ */
    --foreground: #262626;                   /* Base/Foreground ✅ Neutral/800 — NOT 950 */
    --card: #ffffff;
    --card-foreground: #262626;
    --popover: #ffffff;
    --popover-foreground: #262626;
    --secondary: #f5f5f5;                    /* Base/Secondary ✅ Neutral/100 — NOT white */
    --secondary-foreground: #171717;         /* ✅ Neutral/900 — NOT 950 */
    --muted: #f5f5f5;                        /* ✅ Neutral/100 */
    --muted-foreground: #737373;             /* ✅ Neutral/500 */
    --border: #f5f5f5;                       /* ✅ Base/Border (= Border/Light) */
    --input: #e5e5e5;                        /* ✅ Neutral/200 */
    --ring: #d4d4d4;                         /* ✅ Neutral/300 */
    --tertiary: #fafafa;                     /* ✅ Custom/Tiertiary */
    --sidebar-active: #e5e5e5;               /* Custom/Sidebar-active — Neutral/200 */
    --secondary-divider: #0000000d;          /* ✅ Custom/secondary-divider — black 5% */
    --transparent-bg: rgba(255,255,255,0.08);/* Custom/Transparent bg */
    --btn-outline-bg: #ffffff;               /* ✅ Custom/Btn outline background */
    --surface-background: #ffffff;           /* ✅ Surface/Background */

    /* Dedicated border ramp ✅ — absent from the original capture */
    --border-default: #e5e5e5;               /* ⚠️ Border/Default was DELETED from Lume but is still
                                                bound on Buttons/Badge1 — prefer --border or --input
                                                (SKILL.md §11 gap 7) */
    --border-light: #f5f5f5;                 /* Border/Light ✅ */
    --border-error: #fb2c36;                 /* Border/Error ✅ */
    --border-warning: #e17100;               /* Border/Warning ✅ */
    --border-success: #00a63e;               /* Border/Success ✅ */
    --border-information: #2b7fff;           /* Border/Information ✅ */

    /* Status — solid defaults ✅ */
    --destructive-background: #fb2c36;       /* Base/Destructive-background ✅ (token is
                                                named -background, not Base/Destructive) */
    --destructive-foreground: #ffffff;       /* ✅ */

    /* Status — accent pairs ✅ — these are 100 bg + 600 fg, NOT 50 + 700 */
    --destructive-accent-background: #ffe2e2;  /* ✅ Red/100 */
    --destructive-accent-foreground: #e7000b;  /* ✅ Red/600 */
    --success-accent-background: #dcfce7;      /* ✅ Green/100 */
    --success-accent-foreground: #00a63e;      /* ✅ Green/600 */
    --warning-accent-background: #fef3c6;      /* ✅ Amber/100 */
    --warning-accent-foreground: #973c00;      /* ✅ Amber/800 */
    --information-accent-background: #dbeafe;  /* ✅ Blue/100 */
    --information-accent-foreground: #2b7fff;  /* ✅ Blue/500 */

    /* Shadow ✅ */
    --shadow-xs-color: #0000000d;            /* black 5% */

    /* Spot — 500 step of each palette */
    --spot-red: #fb2c36;
    --spot-orange: #ff6900;
    --spot-yellow: #f0b100;
    --spot-lime: #7ccf00;                    /* Lime/500 — NOT the brand; brand is Leaf Green */
    --spot-green: #00c950;
    --spot-pink: #f6339a;
    --spot-purple: #ad46ff;
    --spot-violet: #8e51ff;
    --spot-blue: #2b7fff;
    --spot-teal: #00bba7;
    --spot-rose: #ff2056;

    --shadow-color: rgba(0,0,0,0.10);        /* all Lume shadows use #000 + opacity */
  }

  .dark {
    /* Brand ✅ resolved live 2026-08-17 from the Buttons frame (271:2329) in Dark */
    --primary: #859923;                      /* ✅ NOT #6a8001 — dark uses a lighter olive */
    --primary-foreground: #ffffff;           /* ✅ */
    --primary-accent-background: #859923;    /* Leaf Green/400 */
    --primary-accent-foreground: #0b0d00;    /* Leaf Green/950 */

    /* Neutrals ✅ */
    --background: #0a0a0a;                   /* ✅ Neutral/950 */
    --foreground: #f5f5f5;                   /* ✅ Neutral/100 — NOT white */
    --card: #0a0a0a;                         /* ✅ Neutral/950 — IDENTICAL to --background */
    --card-foreground: #f5f5f5;
    --popover: #171717;                      /* not re-verified */
    --popover-foreground: #f5f5f5;
    --secondary: #171717;                    /* ✅ Neutral/900 */
    --secondary-foreground: #f5f5f5;         /* ✅ Neutral/100 — NOT white */
    --muted: #171717;                        /* ✅ Neutral/900 */
    --muted-foreground: #737373;             /* not re-verified */
    --border: #262626;                       /* ✅ Border/Default = Neutral/800 */
    --input: #404040;                        /* ✅ Neutral/700 */
    --ring: #525252;                         /* ✅ Neutral/600 */
    --tertiary: #171717;                     /* not re-verified */
    --sidebar-active: #404040;               /* not re-verified */
    --secondary-divider: rgba(255,255,255,0.10);
    --btn-outline-bg: #ffffff0a;             /* ✅ white 4% */
    --alphas-20: #0a0a0a33;                  /* ✅ Neutral/950 at 20% */

    /* Status — solid pairs ✅ */
    --destructive-background: #82181a;       /* ✅ Red/900 — was documented as Red/600, wrong */
    --destructive-foreground: #ffffff;       /* ✅ */
    --warning-background: #ffd230;           /* ✅ */
    --warning-foreground: #973c00;           /* ✅ 4.9:1 */
    --information-background: #bedbff;       /* ✅ Blue/200 */
    --information-foreground: #155dfc;       /* ✅ Blue/600 — ⚠️ only 3.7:1 on its own bg */
    --success-background: #00a63e;           /* ⚠️ not re-verified */
    --success-foreground: #032e15;           /* ⚠️ not re-verified */

    /* Status — accent pairs ✅ ALL FOUR PASS AA */
    --destructive-accent-background: #460809; /* ✅ Red/950  — 11.1:1 */
    --destructive-accent-foreground: #ffc9c9; /* ✅ Red/200 */
    --success-accent-background: #016630;     /* ✅ Green/800 — was documented Green/950, wrong */
    --success-accent-foreground: #b9f8cf;     /* ✅ Green/200 — 5.9:1 */
    --warning-accent-background: #461901;     /* ✅ Amber/950 — 10.4:1 */
    --warning-accent-foreground: #ffd230;     /* ✅ — was unresolved */
    --information-accent-background: #162456; /* ✅ Blue/950 — 10.5:1 */
    --information-accent-foreground: #bedbff; /* ✅ Blue/200 */

    /* Border ramp — dark ✅ */
    --border-default: #262626;               /* ✅ Neutral/800 */
    --border-error: #9f0712;                 /* ✅ Red/800 */
    --border-warning: #432004;               /* ✅ Yellow/950 */
    --border-success: #008236;               /* ✅ Green/700 */
    --border-information: #155dfc;           /* ✅ Blue/600 */

    --shadow-xs-color: #0000000d;            /* ✅ same as light */
  }

  /* Sea Blue — Leaf Green primary, Slate instead of Neutral on surfaces.
     Only tokens that differ from Light are listed. */
  .sea-blue {
    --foreground: #314158;                   /* Slate/700 */
    --card-foreground: #0f172b;              /* Slate/900 */
    --popover-foreground: #0f172b;           /* Slate/900 */
    --secondary: #f1f5f9;                    /* Slate/100 */
    --secondary-foreground: #0f172b;         /* Slate/900 */
    --muted: #f1f5f9;                        /* Slate/100 */
    --muted-foreground: #62748e;             /* Slate/500 */
    --border: #f1f5f9;                       /* Slate/100 */
    --input: #e2e8f0;                        /* Slate/200 */
    --ring: #cad5e2;                         /* Slate/300 */
    --sidebar-active: #e2e8f0;               /* Slate/200 */
    --tertiary: #fafafa;                     /* ⚠️ Lume still points this at Neutral/50 */
    --switch-bg: #cad5e2;                    /* Slate/300 */
    --switch-head: #f8fafc;                  /* Slate/50 */
    --success-background: #00c950;          /* Green/500 */
    /* ⚠️ Lume's Sea Blue Warning- and Information-foreground equal their
       backgrounds (SKILL.md §11 gap 1) — Light values are kept here instead. */
  }
}
```

> **Primary and primary-accent are now resolved** for all three modes from the
> Leaf Green ramp (SKILL.md §3). Values marked "not re-verified" above still
> need a live check in Figma.
>
> **One value looks like a capture error.** `Standard/Warning-default` is
> recorded as resolving to Amber/950 in dark mode, while every other
> `*-default` resolves to a 500/600 step. Verify before relying on it.

---

## 3. Component Patterns

### Buttons

Lume sizes: `lg` = 44px, `default` = 36px, `sm` = 28px ✅. Radius `Radius/8`.
Types: Primary, Secondary, Outline, Ghost, Destructive.
States: Active, Hover, Focus, Disabled — all four are required.

```tsx
// Primary
<Button className="h-9 rounded-8 bg-primary px-4 text-md-medium text-primary-foreground
  hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring
  disabled:bg-primary-muted disabled:cursor-not-allowed">
  Save changes
</Button>

// Secondary
<Button variant="secondary" className="h-9 rounded-8 bg-secondary px-4
  text-md-medium text-secondary-foreground">Cancel</Button>

// Outline
<Button variant="outline" className="h-9 rounded-8 border border-input
  bg-[var(--btn-outline-bg)] px-4 text-md-medium">View details</Button>

// Ghost
<Button variant="ghost" size="icon" aria-label="Settings"
  className="size-9 rounded-8 hover:bg-muted">
  <Settings className="size-4" strokeWidth={1.5} />
</Button>

// Destructive
<Button variant="destructive" className="h-9 rounded-8 bg-destructive px-4
  text-md-medium text-destructive-foreground">Delete</Button>

// With leading icon — icon 16px, stroke 1.5
<Button className="h-9 gap-8 rounded-8 px-4">
  <Plus className="size-4" strokeWidth={1.5} /> Add item
</Button>

// Loading
<Button disabled className="h-9 gap-8 rounded-8 px-4 bg-primary-muted">
  <Loader2 className="size-4 animate-spin" strokeWidth={1.5} /> Saving…
</Button>

// Sizes: sm h-7 (28px) | default h-9 (36px) | lg h-11 (44px)
// Icon sizes: icon-sm size-7 | icon-default size-9 | icon-lg size-11
```

Related components in the library: `Button-group` (Primary / Outline / Secondary),
Split Button (Outline + Primary × Default / Large / Small).

---

### Inputs & Form Elements

Radius `Radius/8`. States: Default, Focus, Disable, Error.

```tsx
// Text input
<input
  className="w-full rounded-8 border border-input bg-background px-12 py-8 text-md-regular
    placeholder:text-muted-foreground
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
    disabled:cursor-not-allowed disabled:opacity-50"
/>

// With label + helper
<div className="space-y-6">
  <label className="text-md-medium text-foreground">Email</label>
  <input className="…" type="email" />
  <p className="text-sm-medium text-muted-foreground">We'll never share your email.</p>
</div>

// Error state — uses the destructive accent foreground, not the solid fill
<input className="border-destructive focus-visible:ring-destructive …" />
<p className="mt-4 text-sm-medium text-destructive-accent-foreground">This field is required.</p>

// Textarea
<textarea
  rows={4}
  className="min-h-[80px] w-full resize-y rounded-8 border border-input bg-background
    px-12 py-8 text-md-regular placeholder:text-muted-foreground
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
    disabled:cursor-not-allowed disabled:opacity-50"
/>

// Select
<select className="w-full rounded-8 border border-input bg-background px-12 py-8
  text-md-regular focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
  disabled:cursor-not-allowed disabled:opacity-50">
  <option value="">Select option…</option>
</select>

// Checkbox — Lume supports label placement Start | End
<div className="flex items-center gap-8">
  <Checkbox id="terms" className="rounded-4 border-input" />
  <label htmlFor="terms" className="cursor-pointer text-md-medium">Accept terms</label>
</div>

// Radio — same Start | End placement property
<RadioGroup defaultValue="a">
  <div className="flex items-center gap-8">
    <RadioGroupItem value="a" id="a" />
    <label htmlFor="a" className="cursor-pointer text-md-medium">Option A</label>
  </div>
</RadioGroup>

// Switch — track uses Custom/switch-bg, head uses Custom/switch-head
<div className="flex items-center justify-between">
  <div className="space-y-2">
    <label className="text-md-medium">Notifications</label>
    <p className="text-sm-medium text-muted-foreground">Receive email updates</p>
  </div>
  <Switch />
</div>

// OTP input, Search (lg / Size2 / Size3), Input Number, and four Form
// compositions exist as dedicated Lume components — prefer those over rebuilding.
```

---

### Cards

Radius `Radius/12`. Lume ships three card variants: `transaction`, `Members`, `Input form`.

> **⚠️ In dark mode `Base/Card` and `Base/Background` are the same colour**
> (`#0a0a0a` ✅ both). A card has no fill contrast against the page — the border
> is the *only* thing separating it. Never drop `border border-border` on a dark
> card, and don't reach for a shadow instead: all Lume shadows are black, which is
> invisible on `#0a0a0a`. In light the two differ (`#ffffff` card on whatever the
> page uses), so a borderless card that reads fine in light will vanish in dark.

```tsx
// Default — border only
<div className="rounded-12 border border-border bg-card p-24 text-card-foreground">
  <h3 className="text-lg-semibold">Title</h3>
  <p className="mt-4 text-md-regular text-muted-foreground">Description.</p>
</div>

// Interactive
<div className="cursor-pointer rounded-12 border border-border bg-card p-24
  transition-colors hover:border-input">
</div>

// With header / footer
<div className="rounded-12 border border-border bg-card">
  <div className="border-b border-border p-24">
    <h3 className="text-lg-semibold">Title</h3>
  </div>
  <div className="p-24">Content</div>
  <div className="rounded-b-12 border-t border-border bg-muted p-24">
    <p className="text-md-regular text-muted-foreground">Footer</p>
  </div>
</div>
```

---

### Badges & Status Chips

Radius `Radius/4` or `Radius/6`. Lume ships two badge components:
**Badge1** (Primary / Error / Warning / Success × Default / Hover / Focus) and
**Badge2** (colour variants: Purple / Red / Green / Yellow).

```tsx
// Neutral
<span className="rounded-4 bg-muted px-8 py-2 text-sm-medium text-muted-foreground">Draft</span>

// Primary — ✅ verified: solid Base/Primary fill, label bound to Base/Background.
// NOT the Primary-accent pair. The label inverts with the page: white in light,
// #0a0a0a in dark. Light lands at 4.48:1 (marginal); dark at 6.2:1 (passes).
<span className="rounded-4 bg-primary px-8 py-2 text-sm-semibold text-background">Active</span>

// Success — Green/50 bg + Green/700 fg
<span className="rounded-4 bg-success-accent px-8 py-2 text-sm-medium text-success-accent-foreground">Completed</span>

// Warning — Amber/50 bg + Amber/600 fg
<span className="rounded-4 bg-warning-accent px-8 py-2 text-sm-medium text-warning-accent-foreground">Pending</span>

// Error — Red/50 bg + Red/500 fg
<span className="rounded-4 bg-destructive-accent px-8 py-2 text-sm-medium text-destructive-accent-foreground">Failed</span>

// Information — Blue/50 bg + Blue/500 fg
<span className="rounded-4 bg-information-accent px-8 py-2 text-sm-medium text-information-accent-foreground">Verified</span>

// With dot
<span className="inline-flex items-center gap-6 rounded-4 bg-success-accent px-8 py-2
  text-sm-medium text-success-accent-foreground">
  <span className="size-2 rounded-full bg-current" /> Online
</span>
```

> **⚠️ The light accent pairs fail AA. The dark ones are fine.** All eight pairs
> measured from live values (resolved 2026-08-17), at the 12px badge size:
>
> | Pair | Light | AA | Dark | AA |
> |---|---|---|---|---|
> | Warning | `#973c00` on `#fef3c6` — **6.4:1** | ✅ | `#ffd230` on `#461901` — **10.4:1** | ✅ |
> | Destructive | `#e7000b` on `#ffe2e2` — **3.9:1** | ✗ | `#ffc9c9` on `#460809` — **11.1:1** | ✅ |
> | Information | `#2b7fff` on `#dbeafe` — **3.1:1** | ✗ | `#bedbff` on `#162456` — **10.5:1** | ✅ |
> | Success | `#00a63e` on `#dcfce7` — **2.9:1** | ✗ | `#b9f8cf` on `#016630` — **5.9:1** | ✅ |
>
> Dark mode is the well-built half — every pair clears AA with room. Light mode
> uses 600-on-100 for three of the four; only Warning (an 800 step) passes.
> Darkening light Success to `Green/700 #008236`, Information to `Blue/700
> #1447e6`, and Destructive to `Red/700 #c10007` would clear AA while staying on
> Lume's own ramps. **Library fix, not a code workaround** — raise it against the
> Figma file rather than hand-substituting in components.
>
> Separately, the dark **solid** Information pair (`#155dfc` on `#bedbff`) is
> **3.7:1** and fails — that's `Information-foreground` on
> `Information-background`, used for filled alerts, not the accent pair above.

---

### Avatars

Lume ships `Avatar-Square`, `Avatar-Round`, and `Avatar group`, each in `lg` / `default` / `sm`.

```tsx
// Image — round
<div className="size-9 overflow-hidden rounded-full border border-border">
  <img src={src} alt={name} className="size-full object-cover" />
</div>

// Square variant — Radius/8
<div className="size-9 overflow-hidden rounded-8 border border-border">
  <img src={src} alt={name} className="size-full object-cover" />
</div>

// Initials fallback
<div className="flex size-9 items-center justify-center rounded-full
  bg-muted text-sm-semibold text-muted-foreground">
  FM
</div>

// Stacked group
<div className="flex -space-x-8">
  <div className="size-8 overflow-hidden rounded-full border-2 border-background">…</div>
  <div className="flex size-8 items-center justify-center rounded-full border-2
    border-background bg-muted text-sm-medium text-muted-foreground">+4</div>
</div>
```

---

### Navigation

#### Navbar
```tsx
<header className="sticky top-0 z-20 border-b border-border bg-background">
  <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-24">
    <div className="flex items-center gap-24">
      <span className="text-lg-semibold">Logo</span>
      <nav className="hidden items-center gap-4 md:flex">
        <a className="rounded-8 px-12 py-6 text-md-medium text-muted-foreground
          hover:bg-muted hover:text-foreground">Home</a>
        <a className="rounded-8 bg-muted px-12 py-6 text-md-medium text-foreground">Dashboard</a>
      </nav>
    </div>
    <div className="flex items-center gap-12">
      <Button variant="ghost" size="icon"><Bell className="size-4" strokeWidth={1.5} /></Button>
      <div className="size-8 rounded-full bg-muted" />
    </div>
  </div>
</header>
```

#### Sidebar
Lume has real sidebar components — `sidebar-01` (full composition), `sidebar-types`,
`sidebar-tabs`, `Sidebar-header`, `SidebarFooter`. Prefer those. The active state uses
`Custom/Sidebar-active`; there is **no** dedicated sidebar colour family.

```tsx
<aside className="min-h-screen w-60 shrink-0 border-r border-border bg-[var(--tertiary)]">
  <div className="border-b border-border p-16">
    <span className="text-lg-semibold">AppName</span>
  </div>
  <nav className="space-y-2 p-12">
    <a className="flex items-center gap-12 rounded-8 px-12 py-8 text-md-medium
      text-muted-foreground hover:bg-muted hover:text-foreground">
      <LayoutDashboard className="size-4" strokeWidth={1.5} /> Dashboard
    </a>
    {/* Active — Custom/Sidebar-active */}
    <a className="flex items-center gap-12 rounded-8 bg-[var(--sidebar-active)]
      px-12 py-8 text-md-medium text-foreground">
      <Users className="size-4" strokeWidth={1.5} /> Users
    </a>
    {/* With count */}
    <a className="flex items-center justify-between rounded-8 px-12 py-8
      text-md-medium text-muted-foreground hover:bg-muted hover:text-foreground">
      <span className="flex items-center gap-12"><Bell className="size-4" strokeWidth={1.5} />Alerts</span>
      <span className="rounded-full bg-primary px-6 py-2 text-xs-semibold text-primary-foreground">3</span>
    </a>
  </nav>
</aside>
```

#### Tabs
Lume ships three tab types: `Linear`, `Pill`, `Squircle`.
```tsx
<Tabs defaultValue="overview">
  <TabsList className="h-auto rounded-8 bg-muted p-4">
    <TabsTrigger value="overview"
      className="rounded-6 text-md-medium data-[state=active]:bg-background data-[state=active]:shadow-xs">
      Overview
    </TabsTrigger>
    <TabsTrigger value="analytics" className="rounded-6 text-md-medium">Analytics</TabsTrigger>
  </TabsList>
  <TabsContent value="overview" className="mt-16">…</TabsContent>
</Tabs>
```

#### Segmented Control
Types `Square` / `Round`, sizes `Default` / `Small`.
```tsx
<div className="inline-flex items-center gap-2 rounded-8 bg-muted p-4">
  <button className="rounded-6 px-12 py-6 text-sm-medium text-muted-foreground">7D</button>
  <button className="rounded-6 bg-background px-12 py-6 text-sm-semibold shadow-xs">30D</button>
</div>
```

#### Breadcrumb
Variants `Active=on` / `Active=off`.
```tsx
<nav className="flex items-center gap-6 text-md-regular text-muted-foreground">
  <a href="/" className="hover:text-foreground">Home</a>
  <ChevronRight className="size-3" strokeWidth={1.5} />
  <span className="text-md-medium text-foreground">Settings</span>
</nav>
```

#### Pagination
```tsx
<div className="flex items-center gap-8">
  <Button variant="outline" className="h-7 rounded-8 px-12 text-sm-medium" disabled>Previous</Button>
  <Button variant="outline" className="h-7 rounded-8 px-12 text-sm-medium">Next</Button>
</div>
```

---

### Feedback

#### Alerts
Lume ships four types — `warning`, `red`, `success`, `info` — each with `Default` and `Full` states.
```tsx
// Info
<div className="flex gap-12 rounded-12 border border-border bg-information-accent px-16 py-12">
  <Info className="mt-2 size-4 shrink-0 text-information-accent-foreground" strokeWidth={1.5} />
  <p className="text-md-regular text-information-accent-foreground">Message here.</p>
</div>

// Success
<div className="flex gap-12 rounded-12 border border-border bg-success-accent px-16 py-12">
  <CheckCircle className="mt-2 size-4 shrink-0 text-success-accent-foreground" strokeWidth={1.5} />
  <p className="text-md-regular text-success-accent-foreground">Saved successfully.</p>
</div>

// Warning
<div className="flex gap-12 rounded-12 border border-border bg-warning-accent px-16 py-12">
  <AlertTriangle className="mt-2 size-4 shrink-0 text-warning-accent-foreground" strokeWidth={1.5} />
  <p className="text-md-regular text-warning-accent-foreground">Proceed with caution.</p>
</div>

// Error
<div className="flex gap-12 rounded-12 border border-border bg-destructive-accent px-16 py-12">
  <AlertCircle className="mt-2 size-4 shrink-0 text-destructive-accent-foreground" strokeWidth={1.5} />
  <p className="text-md-regular text-destructive-accent-foreground">Something went wrong.</p>
</div>
```

#### Toast
Lume's `Toat notification` component has `button` and `close` types.
```tsx
import { toast } from "sonner";
toast.success("Changes saved");
toast.error("Failed to save");
toast("Uploaded", { description: "invoice.pdf is ready." });
```

#### Skeleton
```tsx
<div className="space-y-8">
  <div className="h-4 w-3/4 rounded-4 bg-muted animate-pulse" />
  <div className="h-4 w-1/2 rounded-4 bg-muted animate-pulse" />
</div>

<div className="space-y-12 rounded-12 border border-border p-24">
  <div className="h-5 w-1/3 rounded-4 bg-muted animate-pulse" />
  <div className="h-4 w-full rounded-4 bg-muted animate-pulse" />
  <div className="h-4 w-4/5 rounded-4 bg-muted animate-pulse" />
</div>
```

#### Empty State
Lume has a dedicated Empty State component (id `186:49434`) — prefer it.
```tsx
<div className="flex flex-col items-center justify-center space-y-12 py-40 text-center">
  <div className="flex size-12 items-center justify-center rounded-full bg-muted">
    <InboxIcon className="size-5 text-muted-foreground" strokeWidth={1.5} />
  </div>
  <div className="space-y-4">
    <h3 className="text-md-semibold">No results found</h3>
    <p className="max-w-xs text-md-regular text-muted-foreground">Adjust your search or filters.</p>
  </div>
  <Button variant="outline" className="h-7 rounded-8 px-12 text-sm-medium">Clear filters</Button>
</div>
```

#### Spinner
```tsx
<Loader2 className="size-4 animate-spin text-muted-foreground" strokeWidth={1.5} />

<div className="flex min-h-screen items-center justify-center bg-background">
  <Loader2 className="size-8 animate-spin text-primary" strokeWidth={1.5} />
</div>
```

#### Progress
Lume's `progress` component has fixed steps: `0`, `25`, `50`, `75`, `100`.
```tsx
<div className="h-2 w-full overflow-hidden rounded-full bg-muted">
  <div className="h-full rounded-full bg-primary" style={{ width: "50%" }} />
</div>
```

---

### Overlays

#### Modal
```tsx
<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent className="rounded-12 sm:max-w-md">
    <DialogHeader>
      <DialogTitle className="text-lg-semibold">Title</DialogTitle>
      <DialogDescription className="text-md-regular text-muted-foreground">Description.</DialogDescription>
    </DialogHeader>
    <div className="py-16">Content</div>
    <DialogFooter className="gap-8">
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

#### Alert Dialogue
Lume has a dedicated destructive confirmation dialog (id `264:2765`).
```tsx
<AlertDialogContent className="rounded-12">
  <AlertDialogTitle className="text-lg-semibold">Delete this item?</AlertDialogTitle>
  <AlertDialogDescription className="text-md-regular text-muted-foreground">
    This can't be undone.
  </AlertDialogDescription>
  <AlertDialogFooter className="gap-8">
    <AlertDialogCancel>Cancel</AlertDialogCancel>
    <AlertDialogAction className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
  </AlertDialogFooter>
</AlertDialogContent>
```

#### Sheet / Drawer
```tsx
<Sheet>
  <SheetTrigger asChild><Button>Open</Button></SheetTrigger>
  <SheetContent side="right" className="w-full sm:max-w-md">
    <SheetHeader>
      <SheetTitle className="text-lg-semibold">Title</SheetTitle>
      <SheetDescription className="text-md-regular text-muted-foreground">Description</SheetDescription>
    </SheetHeader>
    <div className="py-24">Content</div>
  </SheetContent>
</Sheet>
```

#### Tooltip
```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="ghost" size="icon"><Info className="size-4" strokeWidth={1.5} /></Button>
    </TooltipTrigger>
    <TooltipContent className="rounded-6 text-sm-medium">Helpful tip</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

#### Dropdown Menu
```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon"><MoreHorizontal className="size-4" strokeWidth={1.5} /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end" className="w-48 rounded-8">
    <DropdownMenuItem className="gap-8 rounded-6 text-md-regular">
      <Pencil className="size-4" strokeWidth={1.5} /> Edit
    </DropdownMenuItem>
    <DropdownMenuSeparator className="bg-[var(--secondary-divider)]" />
    <DropdownMenuItem className="gap-8 rounded-6 text-md-regular text-destructive-accent-foreground">
      <Trash2 className="size-4" strokeWidth={1.5} /> Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

---

### Data Display

#### Table
`Table-primitive` segments: `Head`, `Body`, `Hover`, `Last cell`.
```tsx
<div className="overflow-hidden rounded-12 border border-border">
  <table className="w-full">
    <thead className="border-b border-border bg-muted">
      <tr>
        <th className="px-16 py-12 text-left text-sm-medium text-muted-foreground">Name</th>
        <th className="px-16 py-12 text-left text-sm-medium text-muted-foreground">Status</th>
        <th className="px-16 py-12 text-right text-sm-medium text-muted-foreground">Amount</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-border bg-card">
      <tr className="transition-colors hover:bg-muted">
        <td className="px-16 py-12 text-md-medium">Item name</td>
        <td className="px-16 py-12"><span className="…badge">Active</span></td>
        <td className="px-16 py-12 text-right text-md-medium tabular-nums">$1,200.00</td>
      </tr>
    </tbody>
  </table>
</div>
```

#### Stat Card
```tsx
<div className="rounded-12 border border-border bg-card p-24">
  <p className="text-md-medium text-muted-foreground">Total revenue</p>
  <p className="mt-8 text-3xl-semibold tabular-nums">$48,295</p>
  <p className="mt-4 flex items-center gap-4 text-sm-medium text-muted-foreground">
    <TrendingUp className="size-3 text-success-accent-foreground" strokeWidth={1.5} />
    <span className="text-success-accent-foreground">+12.5%</span> from last month
  </p>
</div>

<div className="grid grid-cols-2 gap-24 lg:grid-cols-4">{/* stat cards */}</div>
```

#### Chart Container
```tsx
<div className="rounded-12 border border-border bg-card p-24">
  <div className="mb-16">
    <h3 className="text-lg-semibold">Revenue over time</h3>
    <p className="text-md-regular text-muted-foreground">Last 6 months</p>
  </div>
  <div className="h-64">
    {/* Series order ⚠️ (convention, SKILL.md §12): --primary (Leaf Green),
        --spot-blue, --spot-teal, --spot-purple, --spot-pink, --spot-orange.
        Skip --spot-lime / --spot-green next to the brand — too similar. */}
  </div>
</div>
```

---

### Page Layouts

```tsx
// Full page shell
<div className="min-h-screen bg-background font-sans text-foreground antialiased">

// Centred (auth, articles, marketing)
<main className="mx-auto max-w-3xl px-24 py-40">

// Wide (dashboards)
<main className="mx-auto max-w-6xl px-24 py-32">

// With sidebar
<div className="flex min-h-screen">
  <aside className="w-60 shrink-0 border-r border-border bg-[var(--tertiary)]">…</aside>
  <main className="flex-1 overflow-auto px-32 py-24">…</main>
</div>

// Two-column (content + aside)
<div className="grid grid-cols-1 gap-32 lg:grid-cols-[1fr_320px]">
  <section>…</section>
  <aside>…</aside>
</div>

// Page header with actions
<div className="mb-24 flex items-center justify-between">
  <div>
    <h1 className="text-2xl-semibold">Page title</h1>
    <p className="mt-2 text-md-regular text-muted-foreground">Description</p>
  </div>
  <Button className="h-9 gap-8 rounded-8 px-4"><Plus className="size-4" strokeWidth={1.5} />Add item</Button>
</div>
```

---

## 4. Dark Mode Toggle

Lume's Tokens collection carries Light and Dark modes, so components respond
automatically when they reference variables rather than raw values.

```tsx
function useDarkMode() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggle = () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    setDark(isDark);
  };

  return { dark, toggle };
}

<Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
  {dark ? <Sun className="size-4" strokeWidth={1.5} /> : <Moon className="size-4" strokeWidth={1.5} />}
</Button>
```

> Dark primary tokens are now resolved, but the primary button label still fails
> AA in dark (3.2:1 — SKILL.md §13). Flag it before shipping dark mode.
>
> **Sea Blue** is a third mode, not a dark variant: apply the `.sea-blue` class
> instead of `.dark`. Never combine the two.

---

## 5. What to Avoid

**Lume-specific**
- `#5a27cc` or any Purple Onion value as the primary — that ramp is gone. Primary is `#6a8001` ✅
- Inter, or any font that isn't Geist. The remote Inter styles `Caption Base`,
  `Caption Strong` and `Meta Base` were removed from the library on 2 October 2026 —
  if older work uses them, map to `text-md-medium`, `text-md-semibold` and
  `text-sm-medium` respectively. A few unstyled Inter layers remain (SKILL.md §11)
- Raw primitive ramp values in components — always go through `Base/`, `Standard/`, or `Spot/`
- Assuming the status accent pairs are accessible — three of four fail AA; see the Badges section
- Inventing a sidebar colour family — Lume has `Custom/Sidebar-active` and `Custom/Tiertiary` only
- Treating a ⚠️ value as real, or shipping dark mode before the primary tokens resolve
- Confusing `Base/*` with lowercase `base/*` — the library contains both, as separate entries

**General**
- Hardcoded hex values — use token variables
- Arbitrary values like `bg-[#00c950]` — use `bg-success`
- Uppercase text transforms (Lume text case is `ORIGINAL`)
- Font sizes or line-heights outside the Geist scale
- Radius values off the `Radius/*` scale
- Icon strokes other than 1.5px, or sizes other than 12 / 16 / 20
- Omitting any of Default, Hover, Focus, Disabled on an interactive component
- `transition-all` where a specific property works
- Building from scratch when a Lume component already exists — check §6 and §9 of `SKILL.md` first
