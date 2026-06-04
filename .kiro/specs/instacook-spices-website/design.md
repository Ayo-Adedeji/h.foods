# Design Document — InstaCook Spices Website

## Overview

The InstaCook Spices website is a 5-page React + Vite marketing presence for Hephzyjeh Foods Nigeria Limited. Its primary purpose is brand storytelling, product showcasing, and converting visitors into WhatsApp orders. There is no backend, no authentication, and no database — all data is static and all commerce flows through WhatsApp deep links.

The site is fully built and functional. This document describes the architecture, component hierarchy, data flow, styling system, animation system, and key design decisions that reflect the existing implementation.

### Key Design Decisions

- **WhatsApp as the commerce layer**: No cart, checkout, or payment gateway exists. All purchase intent is channelled through `wa.me` deep links with pre-filled product names. This eliminates backend complexity and matches the business's existing sales workflow.
- **Inline styles for brand colours**: All brand colour references use `style={{ color: '...' }}` rather than Tailwind utility classes. This was chosen for reliability with Tailwind CSS v4's JIT engine, where custom token classes (`text-brand-red`) can be purged or not generated in some configurations, while inline styles always render correctly.
- **`viewport={{ once: false }}`**: All Framer Motion scroll animations re-trigger when the user scrolls back up past a section, creating a continuously animated feel throughout browsing.
- **Static product data**: All 8 products are defined in a single `src/data/products.js` file. There is no CMS or API. Updates require editing this file.
- **No Tailwind config file**: Tailwind v4 uses the `@tailwindcss/vite` plugin directly; configuration lives in the `@theme` block inside `src/index.css` rather than a `tailwind.config.js`.

---

## Architecture

The application is a **client-side single-page application** (SPA) with React Router DOM managing 5 routes. Vite handles bundling and development. There is no server-side rendering.

```
index.html                    ← HTML shell, Google Fonts links, SEO meta tags
└── main.jsx                  ← ReactDOM.createRoot, mounts <App />
    └── App.jsx               ← BrowserRouter, layout shell
        ├── Navbar.jsx        ← Fixed top navigation (z-50)
        ├── <Routes>          ← React Router outlet
        │   ├── / → Home.jsx
        │   ├── /about → About.jsx
        │   ├── /products → Products.jsx
        │   ├── /faq → FAQ.jsx
        │   └── /policy → Policy.jsx
        ├── Footer.jsx        ← Full-width footer
        └── WhatsAppButton.jsx ← Fixed bottom-right (z-9999)
```

### Layout Shell (`App.jsx`)

`App.jsx` wraps the entire application in:
1. `BrowserRouter` — enables client-side routing.
2. A `div` with `min-h-screen flex flex-col` — ensures the footer is pushed to the bottom on short pages.
3. `Navbar` above the route outlet, `Footer` below, `WhatsAppButton` outside the flow (fixed positioned).

The `flex-1` class on the routes wrapper ensures the main content area expands to fill available height.

### Build Pipeline

```
Vite 8 + @vitejs/plugin-react 6
├── @tailwindcss/vite 4.3   ← Tailwind CSS v4 via Vite plugin (no config file)
├── assetsInclude: ['**/*.HEIC', '**/*.mp4']  ← enables HEIC/MP4 asset imports
└── ESLint (react-hooks, react-refresh plugins)
```

---

## Components and Interfaces

### Component Hierarchy

```
App
├── Navbar
│   └── [uses] NavLink (React Router), AnimatePresence (Framer Motion)
├── Pages/
│   ├── Home
│   │   ├── [uses] ScrambleText, ProductCard (×6), AnimatePresence, motion.*
│   │   └── [imports] img9, img10, img13, img15, img16, img18, video1
│   ├── About
│   │   ├── [uses] ScrambleText, motion.*
│   │   └── [imports] img9, img11, img12, img13, img15, img19, imgOwner, imgTurmeric
│   ├── Products
│   │   ├── [uses] ScrambleText, ProductCard (×8), motion.*
│   │   └── [imports] img9, img13
│   ├── FAQ
│   │   ├── [uses] AccordionItem (local component), motion.*, AnimatePresence
│   │   └── [no asset imports beyond inline SVG]
│   └── Policy
│       └── [uses] motion.*
├── Footer
│   └── [uses] Link (React Router)
└── WhatsAppButton
    └── [uses] motion.a, AnimatePresence
```

### Component Interfaces

#### `<ScrambleText text trigger duration className />`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | string | — | The final resolved text to display |
| `trigger` | boolean | `true` | Rising edge (false→true) starts the scramble animation |
| `duration` | number | `800` | Total animation duration in milliseconds |
| `className` | string | `''` | Additional CSS classes for the `<span>` |

**Behaviour**: Uses `setInterval` to iterate over characters. Characters at index `< iteration` resolve to their final value; characters at `>= iteration` show a random char from `CHARS`. The interval advances `iteration` by 0.5 per tick. The animation completes when `iteration >= text.length`.

**Trigger pattern**: Pages set `scramble = false` then `setTimeout(() => setScramble(true), 50)` to reliably create a rising edge whenever the slide changes or the component mounts.

#### `<ProductCard product index />`

| Prop | Type | Description |
|------|------|-------------|
| `product` | `ProductObject` | See Data Models section |
| `index` | number | Used to stagger animation delay: `(index % 3) * 0.1` seconds |

Renders a Framer Motion card with `initial={{ opacity: 0, y: 40 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: false, margin: '-60px' }}`. The WhatsApp order link is constructed as:
```
https://wa.me/2348183128429?text=Hi%2C%20I'd%20like%20to%20order%20{encodeURIComponent(product.name)}
```

#### `<Navbar />`

No props. Internal state:
- `scrolled: boolean` — set to `true` when `window.scrollY > 20`. Adds `bg-brand-cream/95 backdrop-blur-sm shadow-md` to the header.
- `mobileOpen: boolean` — controls hamburger dropdown visibility.

Uses React Router's `NavLink` with an `isActive` callback to apply `text-brand-red border-brand-red` (active) vs `border-transparent` (inactive).

#### `<Footer />`

No props. Derives the copyright year from `new Date().getFullYear()`. Links defined in two static arrays: `quickLinks` (5 items) and `socialLinks` (5 items with inline SVG icons).

#### `<WhatsAppButton />`

No props. Internal state:
- `hovered: boolean` — shows/hides the tooltip via `AnimatePresence`.

Two `animate-ping` rings are layered behind the main button for the pulse effect. The second ring has `animation-delay: 0.5s` applied inline.

#### `AccordionItem` (local to `FAQ.jsx`)

| Prop | Type | Description |
|------|------|-------------|
| `faq` | `{ q: string, a: string }` | The question/answer pair |
| `index` | number | For stagger animation delay |
| `isOpen` | boolean | Controlled open state from parent |
| `onToggle` | `(index: number) => void` | Parent callback |

`FAQ.jsx` manages a single `openIndex` state. `handleToggle(i)` sets `openIndex` to `i` if not already open, or `null` to close — enforcing single-open behaviour.

---

## Data Models

### Product Object

Defined in `src/data/products.js` and imported directly by `Home.jsx` and `Products.jsx`.

```js
{
  id: string,        // kebab-case unique identifier (e.g. 'cayenne', 'suya')
  name: string,      // Display name (e.g. 'Cayenne Pepper')
  tagline: string,   // Short descriptor line below the name
  image: string,     // Resolved asset URL (imported via Vite asset pipeline)
  uses: string[],    // Array of 2–4 use-case tags
  benefit: string,   // Single health/flavour benefit string
  size: string,      // Weight range (e.g. '80g – 100g')
  price: string,     // Price string with Naira symbol (e.g. '₦2,000 – ₦2,700')
  badge: string|null // Optional badge label (e.g. 'Best Seller', null)
}
```

Current product catalogue (8 products):

| id | name | badge |
|----|------|-------|
| `cayenne` | Cayenne Pepper | Best Seller |
| `suya` | Suya Spice | Popular |
| `pepper-soup` | Pepper Soup Spice Mix | — |
| `turmeric` | Turmeric Powder | — |
| `garlic` | Garlic Powder | — |
| `ginger` | Ginger Powder | — |
| `cinnamon` | Cinnamon Powder | — |
| `tapioca` | Tapioca | Special |

### FAQ Item

```js
{ q: string, a: string }
```

6 items hardcoded in `FAQ.jsx`. Topics: suya spice uses, spices for tea, heat levels, preservatives, chicken spicing, beginner combinations.

### Policy Section

```js
{
  id: string,       // Anchor ID for quick-nav links
  icon: string,     // Emoji icon
  title: string,    // Section heading
  content: string[] // Array of paragraph strings
}
```

8 sections hardcoded in `Policy.jsx`: return, refund, satisfaction, quality, wholesale, shipping, privacy, contact.

### Hero Slide

```js
{
  image: string,    // Imported asset URL
  headline: string, // ScrambleText input
  subline: string,  // Supporting paragraph
  cta: string       // Button label
}
```

3 slides hardcoded in `Home.jsx` using `img9`, `img10`, `img16`.

---

## Routing Structure

Managed by React Router DOM v7 with `BrowserRouter`.

| Path | Component | NavLink label |
|------|-----------|---------------|
| `/` | `Home` | Home |
| `/about` | `About` | About |
| `/products` | `Products` | Products |
| `/faq` | `FAQ` | FAQ |
| `/policy` | `Policy` | Contact |

The `NavLink` for `/` uses the `end` prop to prevent it matching on all routes. The "Contact" label maps to `/policy` — a deliberate UX decision to surface policies via the contact entry point.

---

## Styling System

### Tailwind CSS v4 Configuration

Tailwind v4 is configured entirely in `src/index.css` via the `@theme` block. No `tailwind.config.js` file exists.

```css
@theme {
  /* Colours */
  --color-brand-red: #E8231A;
  --color-brand-red-dark: #B01A10;
  --color-brand-red-light: #FF4D45;
  --color-brand-yellow: #F5A800;
  --color-brand-yellow-light: #FFD166;
  --color-brand-cream: #FFF8F0;
  --color-brand-cream-dark: #F5EDE0;
  --color-brand-dark: #1A0A00;
  --color-brand-dark-mid: #2D1200;

  /* Fonts */
  --font-display: "Playfair Display", serif;
  --font-body: "Outfit", sans-serif;
}
```

### Colour Usage Pattern

Brand colours are applied via **inline styles**, not Tailwind utility classes:

```jsx
// Pattern used throughout the codebase
<h2 style={{ color: '#1A0A00', fontFamily: '"Playfair Display", serif' }}>
<div style={{ backgroundColor: '#E8231A' }}>
```

This is intentional to avoid JIT purging issues with v4. Tailwind utilities (`bg-brand-red`, `text-brand-dark`) are used only when the token is reliably resolved (e.g., `bg-brand-cream/95` in Navbar for the opacity variant).

### Typography Hierarchy

| Element | Font | Weight | Notes |
|---------|------|--------|-------|
| H1 headings (hero) | Playfair Display | 900 (font-black) | 4xl–6xl responsive scale |
| H2 section headings | Playfair Display | 900 | 3xl–4xl |
| H3 card headings | Playfair Display | 700 | base–lg |
| Body text | Outfit | 400 | sm–base, opacity 0.7–0.8 |
| Labels / badges / tags | Outfit | 600–700 | xs, tracking-widest uppercase |
| CTA buttons | Outfit | 700 | sm–base |
| Prices | Outfit | 700 | base, Brand_Red |

### Section Background Alternation

Pages alternate section backgrounds to create visual rhythm:

| Background | Hex | Usage |
|------------|-----|-------|
| Brand_Cream | `#FFF8F0` | Primary background, light sections |
| Brand_Cream_Dark | `#F5EDE0` | Alternate sections, cards |
| Brand_Dark | `#1A0A00` | Dark hero sections, trust/scale section |
| Brand_Red | `#E8231A` | CTA sections, FAQ hero, trust strip |

### Spacing and Shape

- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Card border radius: `rounded-2xl` consistently throughout
- Image aspect ratios: `aspect-[4/3]` (landscape), `aspect-square`, `aspect-[3/4]` (portrait), `aspect-[9/16]` (video)
- Section padding: `py-20` standard, `py-20 lg:py-28` for major sections

### Custom Scrollbar

```css
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-thumb { background: #E8231A; border-radius: 3px; }
::selection { background: #E8231A; color: white; }
```

---

## Animation System

### Framer Motion Patterns

All scroll-triggered animations use a consistent pattern:

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}   // or x: -40/40 for horizontal slides
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false }}         // re-triggers on scroll back up
  transition={{ duration: 0.6, delay: i * 0.1 }}
>
```

**Stagger pattern**: Card grids apply `delay: i * 0.1` to create a cascade effect. `ProductCard` uses `(index % 3) * 0.1` to stagger within each row of 3.

**Entry animation types used**:
- `y: 20/30/40` — vertical fade-up (most common)
- `x: -40` / `x: 40` — horizontal slide-in for two-column layouts (left col slides from left, right col from right)
- `scale: 0.95` — subtle scale-in for images and the founder section

### AnimatePresence Usage

Two locations use `AnimatePresence`:
1. **Hero Slider** (`Home.jsx`): `mode="sync"` with `opacity: 0→1` transitions for crossfade between slides.
2. **Navbar mobile menu** (`Navbar.jsx`): `height: 0 → auto` with opacity for the dropdown.
3. **WhatsApp tooltip** (`WhatsAppButton.jsx`): `opacity + scale` for tooltip appear/disappear.
4. **FAQ Accordion** (`FAQ.jsx`): `height: 0 → auto` with opacity for expand/collapse.

### ScrambleText Animation

The scramble animation runs via a `setInterval` in a `useEffect`. The trigger prop creates a controlled rising edge — pages set `trigger=false` then `setTimeout(() => setTrigger(true), 50)` to ensure the effect re-runs.

The character pool is: `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%`

Total iterations = `Math.ceil(text.length * 1.5)`. Interval time = `duration / totalIterations`. This ensures the animation completes in exactly `duration` milliseconds regardless of text length.

### Hero Slider Auto-Advance

```jsx
// 5-second interval, resets on manual dot navigation
timerRef.current = setInterval(() => {
  setCurrent(prev => (prev + 1) % slides.length)
  setScramble(false)
  setTimeout(() => setScramble(true), 50)
}, 5000)
```

Manual dot navigation (`goToSlide`) clears the current interval and starts a fresh one to avoid immediate auto-advance after a user interaction.

### CSS Keyframe Animations

Defined in the `@theme` block:

| Name | Effect | Used by |
|------|--------|---------|
| `text-scramble` | opacity 0→1, translateY 8px→0, blur 4px→0 | Available as utility; ScrambleText uses JS instead |
| `float` | translateY oscillates ±10px over 3s | Available for floating badges |
| `slide-up` | opacity 0→1, translateY 40px→0 | Available as utility |

The `animate-ping` class (built-in Tailwind) drives the WhatsApp button pulse rings.

---

## WhatsApp Integration

All order CTAs use WhatsApp deep links. The URL scheme:

```
https://wa.me/2348183128429?text={encodedMessage}
```

| Context | Pre-filled message |
|---------|-------------------|
| ProductCard order button | `Hi, I'd like to order {productName}` |
| Wholesale CTA | `Hi, I'm interested in wholesale orders for InstaCook Spices` |
| Navbar "Order on WhatsApp" | No pre-filled text (bare wa.me link) |
| Floating WhatsApp button | No pre-filled text |
| FAQ "Chat on WhatsApp" | `Hi, I have a question about InstaCook Spices` |
| About "Ask About Events" | `Hi, I'd like to know about upcoming events` |

All external links use `target="_blank" rel="noopener noreferrer"`.

---

## Page-by-Page Section Map

### Home (`/`)

```
Hero Slider (h-screen)
  └── AnimatePresence crossfade (3 slides)
  └── ScrambleText headline
  └── Dot navigation
Trust Strip (Brand_Red bg)
  └── 6 trust items with emoji + label
About Snippet (Brand_Cream bg)
  └── 2-col: text + image with floating badges
Products Preview (Brand_Cream_Dark bg)
  └── First 6 ProductCards in 3-col grid
  └── "View All 8 Products" CTA
Why Choose Us (Brand_Cream bg)
  └── 4 feature cards in grid
Trust/Scale (Brand_Dark bg)
  └── Stats (8+, 1000+, 100%) + 2 images
Testimonials + Video (Brand_Cream bg)
  └── 3 testimonial cards + <video> player
Newsletter (Brand_Cream_Dark bg)
  └── Email form (alert on submit — no backend)
Final CTA (Brand_Red bg)
```

### About (`/about`)

```
Hero (9.jpg bg, ScrambleText, dark overlay)
Who We Are (Brand_Cream bg, 2-col with image grid)
Why Our Spices Matter (Brand_Cream_Dark bg, 4 value cards)
Our Solution / Timeline (Brand_Cream bg, 4 timeline items with vertical line)
Owner/Founder (Brand_Dark bg, Owner.jpeg + quote)
Store Gallery (Brand_Cream_Dark bg, 3 images: 11.JPG, 12.JPG, 15.JPG)
Events (Brand_Cream bg, 19.JPG + text)
CTA (Brand_Red bg)
```

### Products (`/products`)

```
Hero (9.jpg bg, ScrambleText)
All 8 ProductCards (Brand_Cream bg, 3-col grid)
Product Spotlight (Brand_Cream_Dark bg, 4 tea use-case cards)
Wholesale (Brand_Dark bg, bullet list + 13.JPG)
```

### FAQ (`/faq`)

```
Hero (Brand_Red bg, decorative circles)
Accordion (Brand_Cream_Dark bg, 6 items, single-open)
WhatsApp CTA (Brand_Cream bg)
```

### Policy (`/policy`)

```
Hero (Brand_Dark bg, decorative circle)
Quick Nav (Brand_Cream_Dark bg, sticky top-16, horizontal scroll pills)
8 Policy Sections (Brand_Cream bg, alternating card backgrounds)
Contact CTA (Brand_Red bg)
```

---

## Error Handling

This is a static marketing site with no API calls or async data fetching, so error handling is minimal by design:

- **Missing images**: Vite resolves all assets at build time. Missing imports cause build failures, not runtime errors.
- **Newsletter form**: Submits with `e.preventDefault()` and calls `alert()`. No network request is made.
- **WhatsApp links**: These are external `<a>` tags. If the device has no WhatsApp client, the OS handles the fallback (typically opening web.whatsapp.com).
- **Video playback**: The `<video>` element uses `controls playsInline muted` with `img9` as a poster. Browser autoplay policies are respected; the user must interact to play.
- **HEIC assets**: `vite.config.js` includes `assetsInclude: ['**/*.HEIC']` so HEIC files are served as static assets. Browser support for HEIC is limited (Safari only); the assets using HEIC (`all spices.HEIC`, `17.HEIC`) are referenced from `src/assets/index.js` and should be converted to JPEG/WebP for cross-browser support in production.

---

## Testing Strategy

This feature is a static marketing website with the following characteristics:
- No pure transformation functions (parsers, serialisers, algorithms)
- No backend or API calls
- Primarily UI rendering, routing, and user interaction (click, hover, scroll)
- Data is static arrays defined inline

**Assessment**: Property-based testing with tools like fast-check is applicable in limited areas — specifically for data-driven invariants (product cards, accordion state, policy sections) and for the universal `viewport={{ once: false }}` constraint. The majority of tests should be component-level example tests using Vitest + React Testing Library.

### Unit / Component Tests (Vitest + React Testing Library)

Focus on specific examples and interaction behaviors:

- `Navbar`: renders logo, all 5 nav links, WhatsApp CTA; hamburger toggles mobile menu; scrolled state adds background class
- `Footer`: renders 4 columns; all 5 social links present; copyright year is current
- `WhatsAppButton`: tooltip on hover; correct href; z-index; animate-ping present
- `ScrambleText`: resolves to final text after duration; respects trigger=false; handles spaces
- `ProductCard`: renders all fields; WhatsApp link contains encoded product name; badge conditional render
- `FAQ`: single-open invariant; chevron rotation; accordion expand/collapse
- `Policy`: quick nav renders 8 pills; sections render with headings
- `Home`: hero slider advances after 5s (fake timers); dot navigation resets interval
- Routing: each route renders the correct page component

### Property-Based Tests (Vitest + fast-check)

For universal properties that hold across all inputs:

- Tag each test: `// Feature: instacook-spices-website, Property {N}: {property_text}`
- Minimum 100 iterations per property

See Correctness Properties section for the full list.

### Snapshot Tests

For static rendering stability:
- Snapshot the rendered `Footer` to catch unintended structural changes
- Snapshot each `Policy` section card to verify content integrity

### Accessibility Tests (Vitest + axe-core / jest-axe)

- Each page should pass basic WCAG 2.1 AA automated checks
- Keyboard navigation: accordion items, nav links, WhatsApp buttons must be focusable and activatable via keyboard

> **Note**: Full WCAG compliance requires manual testing with assistive technologies (screen readers, keyboard-only navigation) and expert review beyond automated tooling.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Active NavLink styling holds for all nav routes

*For any* route in the defined nav links array (`/`, `/about`, `/products`, `/faq`, `/policy`), when the browser is on that route, the corresponding `NavLink` component should receive the active class (`text-brand-red`, `border-brand-red`) and no other nav link should have the active styling.

**Validates: Requirements 2.4**

### Property 2: ScrambleText resolves to correct text for all inputs

*For any* non-empty string passed as `text` with `trigger=true`, the `ScrambleText` component should eventually render the exact `text` string (no scrambled characters remain after the animation completes).

**Validates: Requirements 5.3**

### Property 3: All whileInView scroll animations use viewport.once = false

*For any* Framer Motion `motion.*` element with a `whileInView` prop anywhere in the application, the `viewport.once` value should be `false` (or the `once` key should be absent, defaulting to false).

**Validates: Requirements 5.12, 6.8, 7.6**

### Property 4: All products from the data file are rendered as cards on the Products page

*For any* product object in the `products` array exported from `src/data/products.js`, a `ProductCard` displaying that product's `name` should be rendered on the `/products` page.

**Validates: Requirements 7.2**

### Property 5: ProductCard renders all required data fields for any product

*For any* product object in the `products` array, rendering a `ProductCard` with that product should produce a DOM containing the product's `name`, `tagline`, `benefit`, `size`, `price`, and at least one `uses` tag.

**Validates: Requirements 7.3**

### Property 6: ProductCard WhatsApp deep link contains the correct encoded product name

*For any* product in the `products` array, the "Order" anchor tag rendered inside `ProductCard` should have an `href` that contains `wa.me/2348183128429` and the URL-encoded form of that product's `name`.

**Validates: Requirements 7.4**

### Property 7: Accordion toggle is a round-trip (open → close)

*For any* accordion item index in the FAQ list, clicking the item once should set it as open (its answer content should be visible), and clicking it a second time should close it (its answer content should not be visible), returning to the initial collapsed state.

**Validates: Requirements 8.3, 8.4**

### Property 8: Only one accordion item is open at a time

*For any* two distinct accordion indices `i` and `j`, if the user opens item `i` and then opens item `j`, then item `i` should be closed and only item `j` should be open.

**Validates: Requirements 8.7**

### Property 9: Every policy section renders its title and content

*For any* section object in the `sections` array defined in `Policy.jsx`, rendering the `Policy` page should display that section's `title` as a heading and at least the first paragraph of its `content` array.

**Validates: Requirements 9.1, 9.2**

### Property 10: All product images use object-cover styling

*For any* `<img>` element rendered inside a `ProductCard`, the element should have `object-cover` as a CSS class (ensuring consistent image framing regardless of source image dimensions).

**Validates: Requirements 10.4**
