# KRIVETY

**FOR LUXURY HOME**

Product catalogue and company website for KRIVETY, a bath accessories and home hardware brand based in Rajkot, India.

> **Status:** redesigned catalogue site implemented on `Development`. Catalogue and company website only — no cart, checkout, accounts or payments.

---

## At a glance

| | |
|---|---|
| Brand | KRIVETY |
| Tagline | FOR LUXURY HOME |
| Company | Shree Hari Enterprise |
| Location | Rajkot 360022, Gujarat, India |
| Phone | +91 80001 45004 |
| Website | [krivetyhardware.com](https://www.krivetyhardware.com) |
| Site type | Catalogue and company website |
| Audiences | End customers, wholesalers, retailers |
| Transactions | None — no cart, checkout, accounts or payments |
| Language | English |
| Currency | INR (MRP) |

## What the site does

- **Home** — full-screen hero carousel (pause/play, dots, arrows, keyboard, reduced-motion static slide), company statement and key figures, image-led collection tiles, boxed-set index and selected pieces from Luxe 304.
- **Catalogue** (`/collections`) — sticky collection stack, image-led series directory and a searchable, filterable, sortable explorer of the full catalogue, with URL-backed filters.
- **Collection / series pages** (`/collections/:categoryId`) — image-led collection hero; root collections show a series grid, metadata and explorer; leaf series show the boxed-set offer, finishes/sizes, product grid with finish previews and sibling links.
- **Product pages** (`/products/:slug`) — variant-aware gallery, finish chips with preview images, option buttons, full SKU/options/MRP table, boxed-set strip, related pieces and a SKU-carrying enquiry link.
- **Contact** (`/contact`) — one enquiry path for every audience, prefilled from `?product=` (base or variant SKU) or `?set=`, with the real contact details only.
- **About** and a 404 page.

Prices are shown openly as MRP in INR. The site does not invent prices, specs, certifications, SKUs, claims or contact details, and does not use “price on request” for catalogued products.

## Catalogue data

`ecommerce_catalog/products.json` and `ecommerce_catalog/images/` are the single source of truth (generated 2026-12-14). The site does not rename products, remap categories or restore older taxonomies.

| | |
|---|---|
| Root collections | 3 — Bathroom Accessories, Bathroom Shelves, Door Hardware |
| Series & ranges | 19 |
| Products | 169 |
| Variants | 606 |
| Finishes | 12 |
| Boxed set offers | 10 |

**Imagery and finishes:** every series card and series hero uses an all-products cover made only from catalogue photography. For the ten bath series with a designated full-page group image in `KRIVETY Catalog..pdf`, that printed image is used directly; shelf, Kia, ECO and door-hardware ranges without one group shot are composed from their own catalogue product photographs. Product cards and product pages let shoppers preview a finish by swapping in that finish's own product image. Twelve products (`K-1008`, `K-4001`, `K-4005`, `K-5001`–`K-5009`) currently have one shared group photograph across their finishes; the site never invents colour variants, so those swatches use a neutral marker and an explicit “Finish photo unavailable” notice while keeping the shared product image, finish name, MRP and SKU selection intact.

**Known data gaps** (awaiting source data): some catalogue products (Urban, Essence, Classic shelves, towerbolts, floor drains, chopping boards) are not yet in the generated JSON.

## Design direction — “The Quiet Catalogue”

- Editorial specimen catalogue: real catalogue photography, hairline rules, code labels and generous grounds.
- Chalk `#F4F1EA` / porcelain `#FBFAF7` grounds, ink `#0B1A26` dark sections, brand blue `#004D90` functional accent, sky `#009EE3` micro-accent.
- Instrument Serif for display, Manrope for UI, IBM Plex Mono for codes and SKUs.
- **Motion ownership:** GSAP (`ScrollTrigger`, `SplitText`) for text splitting and scroll timelines; Motion (`motion/react`) for reveals, carousel and interaction; Lenis as the sole smooth scroller, synced to ScrollTrigger. All animation respects `prefers-reduced-motion`.
- Free/open-source animation sources are recorded in [`ATTRIBUTION.md`](./ATTRIBUTION.md).

## Stack

- Vite 8 + React 19 + TypeScript
- React Router 7
- Tailwind CSS v4
- GSAP 3 + `@gsap/react`
- Motion (`motion/react`)
- Lenis
- Zod (validates the generated catalogue at load)

A small Vite plugin (`slimCatalog` in `vite.config.ts`) resolves `ecommerce_catalog/products.json` to a virtual module and trims duplicate image metadata for the browser bundle while preserving every product, category, price, option and image path.

## Running locally

```bash
npm install
npm run dev        # local dev server
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + production build
npm run preview    # preview production build
```

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/collections` | Catalogue (collections, series directory, full explorer) |
| `/collections/:categoryId` | Root collection or leaf series |
| `/collections/series/:categoryId` | Redirect to `/collections/:categoryId` |
| `/products/:slug` | Product detail |
| `/about` | About |
| `/contact` | Contact / enquiry (supports `?product=` and `?set=`) |
| `*` | Not found |

## Contact

**Shree Hari Enterprise**  
Rajkot 360022, Gujarat, India  
+91 80001 45004  
[krivetyhardware.com](https://www.krivetyhardware.com)

Still to be supplied: email address, WhatsApp number, map link and full street address. They are intentionally not invented on the site.

## Repository notes

- `Development` — active redesign implementation
- `main` — baseline
- `mockup` — historical static Home mockup
- Product data and image packs live in `ecommerce_catalog/` and are tracked with the site
- Do not edit generated catalogue values by hand; regenerate from the source catalogue when data changes

---

Repository: [github.com/JammyBera/Krivety](https://github.com/JammyBera/Krivety)
