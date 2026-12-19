# Extended Token Reference

Full Tailwind config, CSS variables (from Figma), and complete component patterns.

---

## Table of Contents

1. Tailwind Config
2. CSS Variables (globals.css) — values from Figma
3. Component Patterns
   - Buttons
   - Inputs & Form Elements (input, textarea, select, checkbox, radio, switch)
   - Cards
   - Badges & Status Chips
   - Avatars
   - Navigation (Navbar, Sidebar, Tabs, Breadcrumb)
   - Feedback (Alert, Toast, Skeleton, Empty State, Spinner)
   - Overlays (Modal, Drawer, Tooltip, Dropdown)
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
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          accent: {
            DEFAULT: "hsl(var(--primary-accent))",
            foreground: "hsl(var(--primary-accent-foreground))",
          },
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        caution: {
          DEFAULT: "hsl(var(--caution))",
          foreground: "hsl(var(--caution-foreground))",
        },
        verified: {
          DEFAULT: "hsl(var(--verified))",
          foreground: "hsl(var(--verified-foreground))",
        },
        highlight: {
          DEFAULT: "hsl(var(--highlight))",
          foreground: "hsl(var(--highlight-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: {
            DEFAULT: "hsl(var(--sidebar-primary))",
            foreground: "hsl(var(--sidebar-primary-foreground))",
          },
          accent: {
            DEFAULT: "hsl(var(--sidebar-accent))",
            foreground: "hsl(var(--sidebar-accent-foreground))",
          },
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
          "6": "hsl(var(--chart-6))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        sm: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
        "2xl": "16px",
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
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

---

## 2. CSS Variables (globals.css)

Values extracted directly from Figma `shadcn_new_primitives`, `3. Mode` variable collection.

```css
@layer base {
  :root {
    /* Brand */
    --primary: 271 76% 39%;              /* #6B21A8 Purple 800 */
    --primary-foreground: 0 0% 100%;     /* #FFFFFF */
    --primary-accent: 270 100% 95%;      /* #F3E8FF Purple 100 */
    --primary-accent-foreground: 271 76% 39%;

    /* Neutrals */
    --background: 0 0% 100%;
    --foreground: 0 0% 15%;              /* #262626 Neutral 800 */
    --card: 0 0% 100%;
    --card-foreground: 0 0% 15%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 15%;
    --secondary: 0 0% 96%;              /* #F5F5F5 Neutral 100 */
    --secondary-foreground: 0 0% 15%;
    --muted: 0 0% 96%;
    --muted-foreground: 0 0% 45%;       /* #737373 Neutral 500 */
    --accent: 0 0% 96%;
    --accent-foreground: 0 0% 15%;
    --border: 0 0% 96%;                 /* #F5F5F5 Neutral 100 */
    --input: 0 0% 90%;                  /* #E5E5E5 Neutral 200 */
    --ring: 0 0% 64%;                   /* #A3A3A3 Neutral 400 */
    --ring-offset: 0 0% 100%;

    /* Semantic */
    --destructive: 0 93% 94%;           /* #FEE2E2 Red 100 */
    --destructive-foreground: 0 72% 51%; /* #DC2626 Red 600 */
    --success: 141 84% 93%;             /* #DCFCE7 Green 100 */
    --success-foreground: 142 72% 37%;  /* #16A34A Green 600 */
    --caution: 48 96% 89%;              /* #FEF3C7 Amber 100 */
    --caution-foreground: 32 95% 44%;   /* #D97706 Amber 600 */
    --verified: 214 95% 93%;            /* #DBEAFE Blue 100 */
    --verified-foreground: 221 83% 53%; /* #2563EB Blue 600 */
    --highlight: 292 91% 95%;           /* #FAE8FF Fuchsia 100 */
    --highlight-foreground: 293 69% 49%; /* #C026D3 Fuchsia 600 */

    /* Sidebar */
    --sidebar: 0 0% 98%;                /* #FAFAFA */
    --sidebar-foreground: 0 0% 15%;
    --sidebar-primary: 271 76% 39%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 0 0% 96%;
    --sidebar-accent-foreground: 0 0% 15%;
    --sidebar-border: 0 0% 90%;         /* #E5E5E5 */
    --sidebar-ring: 0 0% 64%;

    /* Charts */
    --chart-1: 217 91% 60%;             /* #3B82F6 Blue 500 */
    --chart-2: 199 89% 48%;             /* #0EA5E9 Sky 500 */
    --chart-3: 270 95% 75%;             /* #C084FC Purple 400 */
    --chart-4: 330 81% 60%;             /* #F472B6 Pink 400 */
    --chart-5: 25 95% 53%;              /* #F97316 Orange 500 */
    --chart-6: 271 76% 39%;             /* #6B21A8 Purple 800 */

    --radius: 0.5rem;
  }

  .dark {
    /* Brand */
    --primary: 271 76% 39%;             /* #6B21A8 same in dark */
    --primary-foreground: 0 0% 100%;    /* #FFFFFF */
    --primary-accent: 271 92% 11%;      /* #3B0764 Purple 950 */
    --primary-accent-foreground: 270 100% 87%; /* #E9D5FF Purple 200 */

    /* Neutrals */
    --background: 0 0% 4%;              /* #0A0A0A Neutral 950 */
    --foreground: 0 0% 98%;             /* #FAFAFA Neutral 50 */
    --card: 0 0% 9%;                    /* #171717 Neutral 900 */
    --card-foreground: 0 0% 98%;
    --popover: 0 0% 15%;                /* #262626 Neutral 800 */
    --popover-foreground: 0 0% 98%;
    --secondary: 0 0% 15%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 15%;
    --muted-foreground: 0 0% 64%;       /* #A3A3A3 Neutral 400 */
    --accent: 0 0% 25%;                 /* #404040 Neutral 700 */
    --accent-foreground: 0 0% 98%;
    /* Alpha tokens — use Tailwind opacity modifier */
    --border: 0 0% 100% / 0.08;         /* rgba white 8% */
    --input: 0 0% 100% / 0.08;
    --ring: 0 0% 45%;                   /* #737373 Neutral 500 */
    --ring-offset: 0 0% 4%;

    /* Semantic */
    --destructive: 0 75% 17%;           /* #450A0A */
    --destructive-foreground: 0 72% 51%; /* #DC2626 */
    --success: 166 91% 8%;              /* #022C22 */
    --success-foreground: 142 71% 56%;  /* #22C55E Green 500 */
    --caution: 24 94% 15%;              /* #451A03 */
    --caution-foreground: 38 92% 50%;   /* #F59E0B Amber 500 */
    --verified: 226 71% 21%;            /* #172554 */
    --verified-foreground: 217 91% 60%; /* #3B82F6 Blue 500 */
    --highlight: 296 85% 16%;           /* #4A044E */
    --highlight-foreground: 292 91% 64%; /* #D946EF Fuchsia 500 */

    /* Sidebar */
    --sidebar: 0 0% 9%;                 /* #171717 */
    --sidebar-foreground: 0 0% 98%;
    --sidebar-primary: 271 92% 11%;      /* #3B0764 Purple 950 */
    --sidebar-primary-foreground: 270 100% 87%; /* #E9D5FF Purple 200 */
    --sidebar-accent: 0 0% 15%;
    --sidebar-accent-foreground: 0 0% 98%;
    --sidebar-border: 0 0% 100% / 0.05;
    --sidebar-ring: 0 0% 32%;           /* #525252 Neutral 600 */

    /* Charts */
    --chart-1: 217 91% 60%;             /* #3B82F6 same */
    --chart-2: 199 89% 60%;             /* #38BDF8 Sky 400 */
    --chart-3: 270 95% 84%;             /* #D8B4FE Purple 300 */
    --chart-4: 330 81% 82%;             /* #F9A8D4 Pink 300 */
    --chart-5: 25 95% 66%;              /* #FB923C Orange 400 */
    --chart-6: 271 76% 39%;             /* #6B21A8 same */
  }
}
```

---

## 3. Component Patterns

### Buttons

```tsx
// Primary
<Button>Save changes</Button>

// Secondary
<Button variant="secondary">Cancel</Button>

// Destructive
<Button variant="destructive">Delete</Button>

// Outline
<Button variant="outline">View details</Button>

// Ghost — minimal, for icon actions
<Button variant="ghost" size="icon" aria-label="Settings">
  <Settings className="size-4" />
</Button>

// With leading icon
<Button className="gap-2">
  <Plus className="size-4" /> Add item
</Button>

// Loading
<Button disabled className="gap-2 opacity-70">
  <Loader2 className="size-4 animate-spin" /> Saving...
</Button>

// Sizes: sm (h-8 px-3 text-sm) | default (h-10 px-4) | lg (h-12 px-6 text-base) | icon (h-10 w-10)
```

---

### Inputs & Form Elements

```tsx
// Text input
<input
  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm
    placeholder:text-muted-foreground
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
    disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200"
/>

// Input with label + helper
<div className="space-y-1.5">
  <label className="text-sm font-medium text-foreground">Email</label>
  <input className="..." type="email" />
  <p className="text-xs text-muted-foreground">We'll never share your email.</p>
</div>

// Input — error state
<input className="border-destructive-foreground focus-visible:ring-destructive-foreground ..." />
<p className="text-xs text-destructive-foreground mt-1">This field is required.</p>

// Textarea
<textarea
  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm
    placeholder:text-muted-foreground resize-y min-h-[80px]
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
    disabled:cursor-not-allowed disabled:opacity-50"
  rows={4}
/>

// Select
<select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
  disabled:cursor-not-allowed disabled:opacity-50">
  <option value="">Select option...</option>
</select>

// Checkbox
<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <label htmlFor="terms" className="text-sm font-medium cursor-pointer">Accept terms</label>
</div>

// Radio group
<RadioGroup defaultValue="a">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="a" id="a" />
    <label htmlFor="a" className="text-sm font-medium cursor-pointer">Option A</label>
  </div>
</RadioGroup>

// Switch
<div className="flex items-center justify-between">
  <div className="space-y-0.5">
    <label className="text-sm font-medium">Notifications</label>
    <p className="text-xs text-muted-foreground">Receive email updates</p>
  </div>
  <Switch />
</div>
```

---

### Cards

```tsx
// Default — border only
<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
  <h3 className="text-lg font-semibold tracking-tight">Title</h3>
  <p className="text-sm text-muted-foreground mt-1">Description.</p>
</div>

// Interactive — hover state
<div className="rounded-lg border border-border bg-card p-6
  hover:border-primary/40 hover:shadow-sm transition-all duration-200 cursor-pointer">
</div>

// Card with header / footer
<div className="rounded-lg border border-border bg-card">
  <div className="p-6 border-b border-border">
    <h3 className="text-lg font-semibold">Title</h3>
  </div>
  <div className="p-6">Content</div>
  <div className="p-6 border-t border-border bg-muted/40 rounded-b-lg">
    <p className="text-sm text-muted-foreground">Footer</p>
  </div>
</div>
```

---

### Badges & Status Chips

```tsx
// Neutral
<span className="rounded-sm bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">Draft</span>

// Primary / brand
<span className="rounded-sm bg-primary-accent px-2 py-0.5 text-xs font-medium text-primary-accent-foreground">Active</span>

// Success
<span className="rounded-sm bg-success px-2 py-0.5 text-xs font-medium text-success-foreground">Completed</span>

// Caution (warning)
<span className="rounded-sm bg-caution px-2 py-0.5 text-xs font-medium text-caution-foreground">Pending</span>

// Destructive (error)
<span className="rounded-sm bg-destructive px-2 py-0.5 text-xs font-medium text-destructive-foreground">Failed</span>

// Verified (info/blue)
<span className="rounded-sm bg-verified px-2 py-0.5 text-xs font-medium text-verified-foreground">Verified</span>

// Highlight (fuchsia/tag)
<span className="rounded-sm bg-highlight px-2 py-0.5 text-xs font-medium text-highlight-foreground">Featured</span>

// With dot
<span className="inline-flex items-center gap-1.5 rounded-sm bg-success px-2 py-0.5
  text-xs font-medium text-success-foreground">
  <span className="size-1.5 rounded-full bg-current" /> Online
</span>
```

---

### Avatars

```tsx
// Image
<div className="size-9 rounded-full overflow-hidden border border-border">
  <img src={src} alt={name} className="size-full object-cover" />
</div>

// Initials fallback
<div className="size-9 rounded-full bg-primary-accent text-primary-accent-foreground
  flex items-center justify-center text-sm font-semibold">
  FM
</div>

// Sizes: size-6 (xs) | size-8 (sm) | size-9 (default) | size-12 (lg) | size-16 (xl)

// Stacked group
<div className="flex -space-x-2">
  <div className="size-8 rounded-full border-2 border-background overflow-hidden">...</div>
  <div className="size-8 rounded-full border-2 border-background bg-muted
    flex items-center justify-center text-xs font-medium text-muted-foreground">+4</div>
</div>
```

---

### Navigation

#### Navbar
```tsx
<header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-sm">
  <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
    <div className="flex items-center gap-6">
      <span className="text-base font-semibold">Logo</span>
      <nav className="hidden md:flex items-center gap-1">
        <a className="px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground
          hover:text-foreground hover:bg-muted transition-colors duration-200">Home</a>
        <a className="px-3 py-1.5 rounded-md text-sm font-medium bg-accent text-accent-foreground">
          Dashboard
        </a>
      </nav>
    </div>
    <div className="flex items-center gap-3">
      <Button variant="ghost" size="icon"><Bell className="size-4" /></Button>
      <div className="size-8 rounded-full bg-primary-accent" />
    </div>
  </div>
</header>
```

#### Sidebar
```tsx
<aside className="w-60 shrink-0 border-r border-sidebar-border bg-sidebar min-h-screen">
  <div className="p-4 border-b border-sidebar-border">
    <span className="text-base font-semibold text-sidebar-foreground">AppName</span>
  </div>
  <nav className="p-3 space-y-0.5">
    <a className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium
      text-muted-foreground hover:text-foreground hover:bg-sidebar-accent
      transition-colors duration-200">
      <LayoutDashboard className="size-4" /> Dashboard
    </a>
    {/* Active */}
    <a className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium
      bg-sidebar-accent text-sidebar-accent-foreground">
      <Users className="size-4" /> Users
    </a>
    {/* With notification badge */}
    <a className="flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium
      text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors">
      <span className="flex items-center gap-3"><Bell className="size-4" />Alerts</span>
      <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">3</span>
    </a>
  </nav>
</aside>
```

#### Tabs
```tsx
<Tabs defaultValue="overview">
  <TabsList className="bg-muted rounded-md p-1 h-auto">
    <TabsTrigger value="overview"
      className="rounded text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm">
      Overview
    </TabsTrigger>
    <TabsTrigger value="analytics" className="rounded text-sm">Analytics</TabsTrigger>
  </TabsList>
  <TabsContent value="overview" className="mt-4">...</TabsContent>
</Tabs>
```

#### Breadcrumb
```tsx
<nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
  <a href="/" className="hover:text-foreground transition-colors">Home</a>
  <ChevronRight className="size-3.5" />
  <span className="text-foreground font-medium">Settings</span>
</nav>
```

---

### Feedback Components

#### Alerts
```tsx
// Info
<div className="rounded-lg border border-border bg-muted px-4 py-3 flex gap-3">
  <Info className="size-4 mt-0.5 shrink-0 text-muted-foreground" />
  <p className="text-sm">Message here.</p>
</div>

// Success
<div className="rounded-lg border border-success bg-success px-4 py-3 flex gap-3">
  <CheckCircle className="size-4 mt-0.5 shrink-0 text-success-foreground" />
  <p className="text-sm text-success-foreground">Saved successfully.</p>
</div>

// Caution
<div className="rounded-lg border border-caution bg-caution px-4 py-3 flex gap-3">
  <AlertTriangle className="size-4 mt-0.5 shrink-0 text-caution-foreground" />
  <p className="text-sm text-caution-foreground">Proceed with caution.</p>
</div>

// Destructive
<div className="rounded-lg border border-destructive bg-destructive px-4 py-3 flex gap-3">
  <AlertCircle className="size-4 mt-0.5 shrink-0 text-destructive-foreground" />
  <p className="text-sm text-destructive-foreground">Something went wrong.</p>
</div>
```

#### Toast
```tsx
import { toast } from "sonner";
toast.success("Changes saved");
toast.error("Failed to save");
toast("Uploaded", { description: "invoice.pdf is ready." });
```

#### Skeleton
```tsx
// Text
<div className="space-y-2">
  <div className="h-4 w-3/4 rounded bg-muted animate-pulse" />
  <div className="h-4 w-1/2 rounded bg-muted animate-pulse" />
</div>

// Card
<div className="rounded-lg border border-border p-6 space-y-3">
  <div className="h-5 w-1/3 rounded bg-muted animate-pulse" />
  <div className="h-4 w-full rounded bg-muted animate-pulse" />
  <div className="h-4 w-4/5 rounded bg-muted animate-pulse" />
</div>
```

#### Empty State
```tsx
<div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
  <div className="size-12 rounded-full bg-muted flex items-center justify-center">
    <InboxIcon className="size-5 text-muted-foreground" />
  </div>
  <div className="space-y-1">
    <h3 className="text-sm font-semibold">No results found</h3>
    <p className="text-sm text-muted-foreground max-w-xs">Adjust your search or filters.</p>
  </div>
  <Button variant="outline" size="sm">Clear filters</Button>
</div>
```

#### Spinner
```tsx
<Loader2 className="size-4 animate-spin text-muted-foreground" />

// Full page
<div className="min-h-screen flex items-center justify-center bg-background">
  <Loader2 className="size-8 animate-spin text-primary" />
</div>
```

---

### Overlays

#### Modal
```tsx
<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent className="sm:max-w-md rounded-xl">
    <DialogHeader>
      <DialogTitle className="text-lg font-semibold">Title</DialogTitle>
      <DialogDescription className="text-sm text-muted-foreground">Description.</DialogDescription>
    </DialogHeader>
    <div className="py-4">Content</div>
    <DialogFooter className="gap-2">
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

#### Drawer / Sheet
```tsx
<Sheet>
  <SheetTrigger asChild><Button>Open</Button></SheetTrigger>
  <SheetContent side="right" className="w-full sm:max-w-md">
    <SheetHeader>
      <SheetTitle>Title</SheetTitle>
      <SheetDescription className="text-sm text-muted-foreground">Description</SheetDescription>
    </SheetHeader>
    <div className="py-6">Content</div>
  </SheetContent>
</Sheet>
```

#### Tooltip
```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="ghost" size="icon"><Info className="size-4" /></Button>
    </TooltipTrigger>
    <TooltipContent className="text-xs">Helpful tip</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

#### Dropdown Menu
```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon"><MoreHorizontal className="size-4" /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end" className="w-48">
    <DropdownMenuItem className="gap-2 text-sm cursor-pointer">
      <Pencil className="size-4" /> Edit
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="gap-2 text-sm text-destructive-foreground cursor-pointer
      focus:text-destructive-foreground">
      <Trash2 className="size-4" /> Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

---

### Data Display

#### Table
```tsx
<div className="rounded-lg border border-border overflow-hidden">
  <table className="w-full text-sm">
    <thead className="bg-muted border-b border-border">
      <tr>
        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Name</th>
        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
        <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Amount</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-border bg-card">
      <tr className="hover:bg-muted/50 transition-colors duration-150">
        <td className="px-4 py-3 font-medium">Item name</td>
        <td className="px-4 py-3"><span className="...badge">Active</span></td>
        <td className="px-4 py-3 text-right font-mono">$1,200.00</td>
      </tr>
    </tbody>
  </table>
</div>
```

#### Stat Card
```tsx
<div className="rounded-lg border border-border bg-card p-6">
  <p className="text-sm font-medium text-muted-foreground">Total revenue</p>
  <p className="mt-2 text-3xl font-bold tracking-tight">$48,295</p>
  <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
    <TrendingUp className="size-3 text-success-foreground" />
    <span className="text-success-foreground font-medium">+12.5%</span> from last month
  </p>
</div>

// Stat grid
<div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
  {/* repeat stat cards */}
</div>
```

#### Chart Container
```tsx
<div className="rounded-lg border border-border bg-card p-6">
  <div className="mb-4">
    <h3 className="text-base font-semibold">Revenue over time</h3>
    <p className="text-sm text-muted-foreground">Last 6 months</p>
  </div>
  <div className="h-64">
    {/* Use chart-1 through chart-6 for series colours */}
  </div>
</div>
```

---

### Page Layouts

```tsx
// Full page shell
<div className="min-h-screen bg-background text-foreground font-sans antialiased">

// Centred (auth, articles, marketing)
<main className="mx-auto max-w-3xl px-6 py-12">

// Wide (dashboards)
<main className="mx-auto max-w-6xl px-6 py-8">

// With sidebar
<div className="flex min-h-screen">
  <aside className="w-60 shrink-0 border-r border-sidebar-border bg-sidebar">...</aside>
  <main className="flex-1 overflow-auto px-8 py-6">...</main>
</div>

// Two-column (content + aside)
<div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
  <section>...</section>
  <aside>...</aside>
</div>

// Page header with actions
<div className="flex items-center justify-between mb-6">
  <div>
    <h1 className="text-2xl font-semibold tracking-tight">Page title</h1>
    <p className="text-sm text-muted-foreground mt-0.5">Description</p>
  </div>
  <Button><Plus className="size-4 mr-2" />Add item</Button>
</div>
```

---

## 4. Dark Mode Toggle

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

// Button
<Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
  {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
</Button>
```

---

## 5. What to Avoid

- Hardcoded hex values — always use token classes
- Arbitrary values like `bg-[#10B981]` — use `bg-primary`
- Gradients on UI surfaces
- Uppercase text transforms on body or UI copy
- Box shadows on flat cards — use `border border-border`
- Font sizes outside the defined scale
- Spacing values not on the 4px grid
- `transition-all` when a specific property works
- Missing focus states on any interactive element
- Building from scratch when a shadcn/ui primitive exists
- Mixing inline `dark:` overrides with CSS variable overrides inconsistently
