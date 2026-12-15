# KRIVETY — Design review proposal

**Status:** for review. No further implementation after this proposal until you approve it.

This proposal follows `Prmopt.txt`. Four distinct subagents actually reviewed the project and references:

1. Creative Director / Brand Designer
2. Product Catalog UX Designer
3. Interaction and Accessibility Designer
4. Frontend Design Systems Engineer

They each produced an independent report, then a second round in which every agent critiqued the other three and converged on one direction. The summary below is that convergence, not four separate checklists.

**Fixed requirements respected:** full-screen carousel with transparent nav and animated text over the image; `ecommerce_catalog` is the final source of truth with no mapping or renaming; no invented data; no cart, checkout, accounts, admin or comparison; prices shown openly; English only; tagline **FOR LUXURY HOME**.

---

## Agreed direction

**“The Quiet Catalogue.”** KRIVETY should read as a precise, beautifully printed specimen catalogue: the object, its code, its finish and its MRP are the hero. Luxury is expressed through restraint, typography, spacing and finish quality — not gradients, decorative blobs, oversized generic headings or dark-marble drama. The full-screen Motion-style carousel stays as the one signature motion moment.

---

## Core decisions

1. **Hero** — keep the 100 svh carousel, transparent nav and SplitText over the image. Add a visible ≥24 px pause control, localized top and caption-zone scrims for contrast, `aria-live` captions, no `tablist` misuse, and a static first slide under reduced motion.
2. **Copy** — remove all “generated catalogue” / “source files” process language and the “Development build” badge from customer surfaces. Remove the “Images” statistic. Only real catalogue facts appear.
3. **Navigation and IA** — one canonical **Catalogue** item, plus About and Contact; Contact/Enquire visible at every width, including 360 px. Taxonomy stays exactly **3 roots / 19 leaves / 169 products**. Merge `Category.tsx` and `Series.tsx` into one route and remove the unused `/collections/series/:id` alias.
4. **Discovery** — filters, sort, result count and search only on `/collections` and root-category pages, using existing JSON fields only. Home and series grids stay curated and calm.
5. **Product presentation** — a repeated *specimen label*: `SKU / finish / MRP`. Show “From ₹X” only when `price_range.min < price_range.max`, otherwise the exact MRP. Product pages become variant-aware: selectable finish/size, full variant table, real image crops, and an “Enquire about {SKU}” action.
6. **Sets** — show only the supplied `set_offer.name` and price with an enquiry CTA. No invented SKU, contents or “5 pieces included” claim.
7. **Accessibility** — focus rings: blue on chalk/porcelain, sky on ink, chalk on blue (all ≥3:1). ≥24 px controls, skip link, route-change focus and scroll reset, headings visible before JS, sticky category stack disabled on mobile.
8. **Systems** — slim/code-split catalogue data (target main chunk <150 kB gzip), one reveal system, GSAP for headline/scroll, Motion for interaction, Lenis as the sole scroller synced to ScrollTrigger, prerender-ready HTML, `--head-h: 68px` on mobile.

---

## Key page structure

| Page | Structure |
|---|---|
| **Home** | Carousel → statement → 3-root index → complete sets → scroll-line story → selected pieces → hardware band → finish palette → enquiry → footer |
| **Collections** | Desktop sticky 3-card category stack; mobile static 3-root list → series directory → all-products grid with filters/sort/search |
| **Category / Series** | One merged route: breadcrumb, set-offer strip, finish summary, filtered grid |
| **Product** | Gallery, specimen label, variant selector, full variant table, related pieces, SKU enquiry CTA |
| **Contact** | Real phone, showroom, website; product/set prefill line when arriving from a catalogue page |

---

## Rendered proposal

These are screenshots of the current implementation, captured at desktop and mobile, as the visual baseline. The written decisions above describe the refinements to apply.

| Screen | File | Notes for review |
|---|---|---|
| Home desktop | `screens/home-1440.png` | Carousel retained; pause control and stronger localized contrast to be added; process copy and “Images” stat to be removed. |
| Home mobile | `screens/home-360.png` | Full-screen hero works; mobile nav needs Catalogue/Contact/Enquire disclosure; hero controls to be enlarged. |
| Collections desktop | `screens/collections-1440.png` | Sticky 3-card stack stays; a plain index and faceted all-products grid to be added below. |
| Collections mobile | `screens/collections-360.png` | Stack becomes a static, fully-clickable list; child series remain visible. |
| Category/Series desktop | `screens/category-1440.png` | Merged route, breadcrumbs, filters and result count to be added. |
| Product desktop | `screens/product-1440.png` | Specimen label, variant-aware gallery, full variant table and SKU enquiry CTA to be added; tooltips removed. |
| Contact desktop | `screens/contact-1440.png` | Unchanged contact facts; prefill line when a product/set is passed in. |

---

## Approval needed

Please confirm or change:

1. Keep the full-screen carousel **with** the accessibility fixes.
2. One **Catalogue** nav and merged Category/Series routes.
3. Specimen-label product cards and variant-aware product pages.
4. Remove all process language, dev badge and the “Images” statistic.
5. Proceed with the system cleanup (code splitting, one reveal system, filters/search, prerender readiness).

After approval, implementation continues in reviewable stages and ends with a verification pass across 1440 / 768 / 360, keyboard access, reduced motion and build size.
