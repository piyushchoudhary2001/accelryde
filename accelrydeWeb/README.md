# AccelRyde — Coming Soon

Production-quality "coming soon / launching soon" marketing website for
**AccelRyde** — the motorcycle group-riding app built for crews.

---

## Stack

**Single-folder static site** — `index.html` + `styles.css` + `app.js`.
No build step, no bundler, no framework. Deploy by dropping the folder onto any
static host (Vercel, Netlify, Cloudflare Pages).

**Why:** The site is purely presentational — one HTML file, scoped CSS, and a
small vanilla JS file. Loading budget is ~20 KB of JS (none, really), two Google
Font weights, and a handful of inline SVGs. A build step would add complexity
without benefit.

---

## Running locally

```bash
# Python (pre-installed on macOS / Linux)
python3 -m http.server 3000
# → http://localhost:3000

# Node.js
npx serve .
# → http://localhost:3000

# VS Code: right-click index.html → "Open with Live Server"
```

> You need a local server (not `file://`) so that the Google Fonts CDN and
> same-origin API calls work correctly.

---

## Waitlist configuration

The form supports two modes, switchable without touching form markup.

### Option A — POST to your own API (production)

Add this snippet **before** `<script src="app.js">` in `index.html`:

```html
<script>
  window.ACCELRYDE_API_URL = 'https://api.accelryde.com/waitlist';
</script>
```

The form will POST JSON:

```json
{
  "name":  "string (optional)",
  "email": "string (required)",
  "role":  "string (optional)"
}
```

Any HTTP 2xx response = success. Any non-2xx or network error = error banner.

**Vercel / Netlify env var pattern** — if you replace the URL at build time:

```js
// app.js line ~26
const API_URL = process.env.ACCELRYDE_API_URL || null;
// then run your build step that substitutes env vars
```

### Option B — Embed a third-party provider

Replace the `<form id="waitlist-form">` block (and surrounding wrappers) in
`index.html` with your provider's embed snippet:

| Provider    | Embed type         |
|-------------|--------------------|
| **Tally**   | `<iframe>` embed   |
| **Mailchimp** | HTML form embed  |
| **Buttondown** | `<form>` + API  |
| **Google Forms** | `<iframe>`    |

### Dev / mock mode (default)

If `window.ACCELRYDE_API_URL` is **not set**, the form simulates a 1.3 s
network delay and always shows the success state. This is the default — no
config needed to test locally.

---

## Deployment

### Vercel (recommended)

```bash
npx vercel
# Follow prompts — Vercel auto-detects static sites, no config needed
```

### Netlify

Drag-and-drop the project folder to **app.netlify.com/drop**, or:

```bash
npx netlify-cli deploy --prod --dir .
```

### Cloudflare Pages

Connect your Git repo in the Cloudflare dashboard.
- Build command: *(leave blank)*
- Output directory: `/`

---

## Feature checklist

- [x] Hero — wordmark, badge ("Beta Coming Soon"), headline, subhead, primary CTA
- [x] AccelRyde brand name everywhere — no legacy names
- [x] Strict CSS token system (all specified hex values as custom properties)
- [x] Big Shoulders Display (900) + DM Sans typography pair
- [x] 4 value pillars — Live Group Map, Turn-by-Turn Nav, Safety Alerts, Ride History
- [x] "Something big is building" — 3-phase timeline with status indicators
- [x] Waitlist form — email required, name + riding style optional
- [x] Form success state (animated, accessible `role="status"`)
- [x] Form error states — inline field validation + global error banner
- [x] API shape documented; dev mock on by default
- [x] Footer — tagline echo, nav columns, placeholder legal & social
- [x] Staggered hero entrance (CSS `animation-delay`)
- [x] Film grain overlay (CSS background + keyframe animation)
- [x] Gradient orbs — ambient animated background
- [x] SVG GPS route — `stroke-dashoffset` draw animation on load
- [x] Moving GPS dot (`<animateMotion>` along SVG path)
- [x] Scroll reveals — `IntersectionObserver` + CSS transitions
- [x] CTA hover/focus — orange glow (`box-shadow`), visible focus rings
- [x] Parallax — hero route + orbs shift on scroll via `requestAnimationFrame`
- [x] Nav scroll state — backdrop solidifies on scroll
- [x] `prefers-reduced-motion` — all animations disabled/simplified
- [x] Semantic HTML — `<header>`, `<main>`, `<footer>`, one `<h1>`, logical hierarchy
- [x] Form accessibility — `<label>` for every input, `aria-describedby`, `aria-live`
- [x] `<title>`, meta description, Open Graph + Twitter Card tags
- [x] Mobile-first responsive design (works from 320 px up)
- [x] Zero runtime dependencies — no frameworks, no heavy 3D libraries

---

## Design notes

**Aesthetic direction:** Cinematic "build in progress" — deep near-black, high-contrast
orange (#FF6600), depth via layered gradients, radial vignette, and film grain.
Motion suggests movement along a route rather than generic "AI" gradients.

**Typography:** Big Shoulders Display is an ultra-condensed display face that
reads like highway signage — aggressive, fast, mechanical. Paired with DM Sans
for body copy readability. Only two weights loaded per face to minimise font budget.

**Route motif:** The hero SVG draws a winding GPS route path using `stroke-dashoffset`
animation, with a moving dot riding along via `<animateMotion>`. This is the
one unforgettable element — it makes the hero feel alive without any heavy JS.

**Performance:** All motion is CSS or SVG. No canvas, no WebGL, no heavy 3D
framework. Grain is a CSS background + keyframe — no canvas needed.
`font-display: swap` is set via the Google Fonts URL `&display=swap`.
