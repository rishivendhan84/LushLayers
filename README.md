# Lush & Layers — React + Vite

A React port of the original single-file `lush-and-layers.html` landing site for the
"Lush & Layers" bespoke couture house. The tab-based, in-memory routing has been
replaced with real client-side routes via **react-router-dom**, and the runtime-injected
SVG art is now a set of reusable React components.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Why react-router-dom

The original used a `data-go` attribute + `showPage()` to toggle `.active` on four
co-existing `<main>` sections. That's reimplemented with `<Routes>`/`<Route>`, so each
page is a real URL (`/`, `/category`, `/about`, `/contact`) — shareable, back-button
friendly, and lazy-loadable later. It's the lightest mainstream routing dependency,
keeping the bundle small (no heavier framework needed for a static marketing site).

## Structure

```
src/
  main.jsx              # entry — wraps <App> in <BrowserRouter>
  App.jsx               # layout shell + route table
  index.css             # design tokens (:root) + all styles, ported verbatim
  components/
    TabBar.jsx          # mock-browser tab strip (NavLink active states)
    Header.jsx          # brand + nav menu + icons
    Footer.jsx          # feature row, link columns, newsletter
    ScrollToTop.jsx     # scrolls up on route change
    Ornament.jsx        # diamond divider
    FeatureStrip.jsx    # the reusable "__FEATS__" strip
    CollectionCard.jsx  # garment card (navigates on click)
    Illustrations.jsx   # Vest / Dance / Bride / Suit / WorldMap SVG components
  pages/
    Home.jsx
    Category.jsx
    About.jsx
    Contact.jsx
```

## Notes on the port

- **Design tokens** (cream / maroon / gold palette, Cormorant Garamond + Jost fonts,
  shadows) remain CSS custom properties in `index.css` — reuse them rather than
  hardcoding hex values.
- **SVG art** that was injected via `__VEST__`-style placeholder tokens + `replaceAll`
  is now imported from `Illustrations.jsx`. Add new art there as a component.
- **Interactivity** that previously needed re-binding after the `innerHTML` rewrite
  (testimonial dots, the contact form's "Message Sent ✓" state) is now plain React
  state, so the original ordering caveat no longer applies.
- Fonts are still loaded from Google Fonts via `<link>` in `index.html`.
