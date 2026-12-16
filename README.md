# KRIVETY

**FOR LUXURY HOME**

Product catalogue and company website for KRIVETY, a bath accessories and home hardware brand based in Rajkot, India.

> **Status:** mobile-first catalogue redesign in progress on `Development`. Catalogue and company website only — no cart, checkout, accounts or payments.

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

- **Home** — manually controlled five-image hero carousel with side arrows and small slide dots; image-led collection sequence, scroll-linked collection stack, company story, boxed sets and selected pieces.
- **Collections** (`/collections`) — direct index of the three collections and their series, with links to each range.
- **Products** (`/products`) — searchable, filterable and sortable catalogue with URL-backed filters and product/SKU suggestions.
- **Collection / series pages** (`/collections/:categoryId`) — image-led collection hero; root collections show a series grid, metadata and explorer; leaf series show the boxed-set offer, finishes/sizes, product grid with finish previews and sibling links.
- **Product pages** (`/products/:slug`) — variant-aware gallery, finish chips with preview images, option buttons, full SKU/options/MRP table, boxed-set strip, related pieces and a SKU-carrying enquiry link.
- **Contact** (`/contact`) — one enquiry path for every audience, prefilled from `?product=` (base or variant SKU) or `?set=`, with the real contact details only.
- **About** and a 404 page.

Prices are shown openly as MRP in INR. Five generated finish previews use the parent product's uniform MRP and inferred finish SKU; the site labels these previews and asks visitors to confirm availability and MRP. Other catalogue values follow the source data.

## Catalogue data

`ecommerce_catalog/products.json` and `ecommerce_catalog/images/` are the single source of truth (generated 2026-12-14). The site does not rename products, remap categories or restore older taxonomies.

| | |
|---|---|
| Root collections | 3 — Bathroom Accessories, Bathroom Shelves, Door Hardware |
| Series & ranges | 19 |
| Products | 169 |
| Variants | 611 |
| Finishes | 12 |
| Boxed set offers | 10 |

**Imagery and finishes:** product images use catalogue photography. Selected series cards use one product image or a generated editorial range image; shared placement choices are defined in `src/data/catalog.ts`. ECO and Kia collection covers are generated editorial images. Five additional finish images are generated previews, stored with their products and visibly labelled in the catalogue. Twelve products (`K-1008`, `K-4001`, `K-4005`, `K-5001`–`K-5009`) currently have one shared group photograph across their finishes; those swatches use a neutral marker and a “Finish photo unavailable” notice.

**Known data gaps** (awaiting source data): some catalogue products (Urban, Essence, Classic shelves, towerbolts, floor drains, chopping boards) are not yet in the generated JSON.

## Design direction

- Product-led layouts using real catalogue photography, a cool light ground, restrained rounded image frames and brand blue `#004D90`.
- Manrope for display and UI; IBM Plex Mono for product codes and SKUs.
- **Motion ownership:** GSAP with ScrollTrigger for the collection stack; Motion (`motion/react`) for the manually controlled carousel and restrained UI transitions; Lenis as the sole smooth scroller, synced to ScrollTrigger. Motion respects `prefers-reduced-motion`.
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
| `/collections` | Collections and series directory |
| `/products` | Full searchable product catalogue |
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
