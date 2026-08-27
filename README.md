# Lipa — Authentic Bosnian Ćevapi

Production-quality restaurant marketing site for **Lipa Köfte & Ćevapi** (Kartal, İstanbul), built with Next.js App Router, TypeScript, and Tailwind CSS v4.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (CSS-first `@theme` config, no `tailwind.config.js`)
- `next/font` — Fraunces (display) + Archivo (body)
- lucide-react for icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content & configuration

All restaurant-specific data lives in a small set of files so the site can be
re-skinned for another location without touching component code:

- [`lib/restaurant.ts`](lib/restaurant.ts) — name, address, phone, hours, social links, maps URL. Fields sourced from the real Google Business listing are marked `REAL`; everything else is a clearly-flagged `PLACEHOLDER` to replace before launch.
- [`lib/menu-data.ts`](lib/menu-data.ts) — menu categories and items. Prices are `₺XX` placeholders.
- [`lib/content.ts`](lib/content.ts) — FAQ copy and placeholder review quotes (real Google reviews to be inserted).
- [`lib/gallery-data.ts`](lib/gallery-data.ts) — gallery image slots.

## Images

Every image slot uses [`ImageWithFallback`](components/ui/ImageWithFallback.tsx), which
renders a styled placeholder instead of a broken image when a file is missing.
Drop real photography into `public/images/` at the paths already referenced in
the components (e.g. `/images/hero-cevapi.jpg`) to replace the placeholders —
no code changes required.

## Structure

```
app/                 routes (home, /menu, /privacy, /terms) + SEO files (robots, sitemap, manifest)
components/sections/ page sections (Hero, Menu, Gallery, FAQ, etc.)
components/ui/        shared primitives (Button, Container, Accordion, ImageWithFallback)
lib/                   restaurant config, menu data, content, analytics
```

## Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run lint    # ESLint
```
