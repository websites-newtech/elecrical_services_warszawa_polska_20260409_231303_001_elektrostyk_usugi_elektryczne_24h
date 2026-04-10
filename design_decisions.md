# Design Decisions — Elektrostyk

## Tech Stack: HTML + Alpine.js (CDN)

**Decision:** 9 pages → HTML + Alpine.js (CDN)
**Rationale:**
- 9 pages sits precisely in the 6–15 page threshold
- Alpine.js provides reactive navbar (mobile menu, scroll state), gallery lightbox, and contact form validation without a build step
- No server-side rendering needed — static files deployable to any host
- Zero build complexity: push folder to GitHub Pages, Netlify, or any static host

---

## Design Aesthetic: Dark Industrial + Electric Yellow

**Decision:** `#0e0e0e` dark base + `#F5C518` electric yellow accent
**Rationale:**
- Electrical industry strongly associates with yellow (caution, electricity, energy)
- Dark background communicates professionalism, seriousness, premium
- High contrast yellow on black exceeds WCAG AAA
- Distinctly avoids the "generic contractor blue" look of competitors
- Signals urgency (emergency 24h service) without being aggressive

---

## Typography: Bebas Neue + Source Sans 3

**Decision:** Bebas Neue (display) + Source Sans 3 (body)
**Rationale:**
- Bebas Neue: Bold, industrial, commanding — perfect for electrical/trade
- High impact at large sizes (hero, page titles, section headings)
- Source Sans 3: Highly readable body font, excellent at small sizes
- Strong contrast between display and body weights (industrial editorial feel)
- Both available free on Google Fonts

---

## Color Palette

| Token                | Value     | Usage                          |
|----------------------|-----------|-------------------------------|
| `--color-primary`    | `#0e0e0e` | Dark backgrounds, navbar       |
| `--color-accent`     | `#F5C518` | CTAs, highlights, icons        |
| `--color-accent-dark`| `#d4a800` | Hover states                   |
| `--color-bg`         | `#f8f7f4` | Page background (warm off-white)|
| `--color-bg-alt`     | `#f0ede8` | Alternating sections           |
| `--color-text`       | `#1a1a1a` | Body text                      |
| `--color-text-muted` | `#5a5a5a` | Secondary text                 |

**Avoids:**
- Pure white backgrounds (#ffffff)
- Generic blue
- Purple gradient (overused in AI-generated sites)

---

## Layout Decisions

### Hero
- Full-viewport height with dark overlay on photo
- Large Bebas Neue headline at `clamp(3.5rem, 9vw, 7rem)`
- Staggered entrance animations (100ms offsets)
- Immediate phone number CTA — critical for 24h service business

### Stats Bar
- Electric yellow background — bold visual break between hero and content
- Shows 4 key differentiators at a glance: 24/7, 110kV, free dispatch, 100% satisfaction

### Services Grid
- 3-column on desktop, 2 on tablet, 1 on mobile
- CTA card in 6th slot to drive conversions without a separate section

### Why Us
- Asymmetric 2-column layout (40/60 split) — intentional visual tension
- Image with badge overlay reinforces "licensed electricians" message

### Gallery
- Masonry-feel grid on desktop
- Full lightbox with keyboard navigation (arrow keys + Escape)

### Contact Form
- Alpine.js reactive form with real-time validation
- Simulated submission (1.2s delay then success state)
- Full company data (NIP, REGON, KRS, bank account) for B2B credibility

---

## Animations

### Custom Easing (never CSS defaults)
```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Timing
- Buttons: 120–150ms ✅
- Navbar: 250ms ✅
- Page animations: 450ms ✅
- All well under 500ms limit

### Stagger
- Hero: 100ms stagger between elements
- Cards: 70ms per card (data-animate + CSS variable --stagger)

---

## Accessibility

- All images have descriptive `alt` attributes
- Skip link at top of every page
- Focus states: yellow outline `2px solid #F5C518`
- Touch targets minimum 44px (buttons padded to min-height 48px)
- ARIA labels on icon-only buttons
- `aria-current="page"` on active nav links
- `aria-expanded` on mobile hamburger
- Reduced motion support via `@media (prefers-reduced-motion: reduce)`
- Semantic HTML throughout: `<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`
- Color contrast: white on `#0e0e0e` = 19.3:1 ✅ (WCAG AAA)
- Color contrast: `#1a1a1a` on `#f8f7f4` = 16.2:1 ✅ (WCAG AAA)

---

## Mobile Strategy

- Mobile-first CSS with `min-width` breakpoints
- Floating call button (bottom-right) on mobile only — primary conversion action
- Hamburger menu with Alpine.js reactive state
- Safe area insets for notch/gesture bar devices
- `loading="lazy"` on all below-fold images

---

## SEO

- Unique `<title>` and `<meta name="description">` on every page
- Polish `lang="pl"` attribute
- Structured headings (h1 → h2 → h3 hierarchy)
- Phone number as `tel:` links throughout
- Company address in `<address>` tags and footer
- Open Graph tags on homepage

---

## Pages Created

| File            | Content                                    |
|-----------------|--------------------------------------------|
| `index.html`    | Homepage: hero, stats, services, gallery preview, tips preview, contact CTA |
| `uslugi.html`   | Services detail: 5 service cards with full descriptions |
| `jakosc.html`   | Quality policy: values, team features      |
| `galeria.html`  | Photo gallery with Alpine.js lightbox      |
| `porady.html`   | Tips: wire colors, fuses, bulb replacement |
| `kontakt.html`  | Contact: form, company data, phone CTA     |