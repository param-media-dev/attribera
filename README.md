# Attribera

Healthcare Revenue Intelligence Platform — marketing site.

Attribera connects marketing spend, leads, appointments and treatment revenue for
healthcare clinics in India, so clinic owners can see which campaigns actually
produce paying patients instead of just leads.

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4, React Router, Recharts, Lucide icons.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Structure

- `src/components` — shared UI (Navbar, Footer, AttributionStrip, DashboardPreview, etc.)
- `src/pages` — route-level pages (Home, Product, Solutions, Pricing, Contact, legal, ...)
- `src/lib` — content data and formatting helpers
- `src/hooks` — scroll-reveal and per-page SEO metadata hooks
