# KRIVETY e-commerce catalog

Generated from `Catalog/`, `Krivety handle pics/` and `KRIVETY Catalog..pdf`. The original files are untouched.

## Contents

| Path | What it is |
|---|---|
| `products.json` | Main catalog: categories (tree), products, variants, prices and images |
| `products.csv` | Same data flattened to one row per variant, for importers such as Shopify or WooCommerce |
| `mapping_report.json` | Audit trail: skipped files, duplicates, unpriced images, priced items without images, shared images |
| `images/<category>/<sku>/<sku>-<variant>-NN_{large,medium,thumb}.webp` | Optimised product images |
| `images/categories/<category>/banner-01_*.webp` | Wide collection banner(s) |
| `images/categories/<category>/cover-01_{large,medium,thumb}.webp` | Generated or source category imagery; usage is selected by the site presentation mappings |
| `scripts/prices.py` | Every transcribed price (PDF + handwritten rate sheets), in one editable place |
| `scripts/build_catalog.py` | Rebuilds everything: `python3 scripts/build_catalog.py` (`--skip-images` for JSON only) |
| `scripts/build_series_covers.py` | Historical utility for regenerating the series cover assets |

## Image renditions

| Rendition | Max edge | Format | Use |
|---|---|---|---|
| `large` | 2000 px | WebP q90 | product page / zoom |
| `medium` | 1000 px | WebP q88 | listing grid |
| `thumb` | 400 px | WebP q85 | thumbnails, search |

Resized with Lanczos and never upscaled. Transparent PNG backgrounds keep their transparency (lossless alpha). ICC colour profiles and EXIF orientation are kept.

## JSON shape (abridged)

```jsonc
{
  "catalog":    { "brand": "KRIVETY", "currency": "INR", "counts": {...}, "image_renditions": {...} },
  "categories": [ { "id": "luxe-304-series", "name": "Luxe 304 Series", "parent_id": "bathroom-accessories",
                    "set_offer": { "name": "Luxe 304 5 Pcs Set", "price": 4330 }, "product_count": 9 } ],
  "products": [ {
      "id": "lux-101", "sku": "LUX-101", "name": "Luxe 304 Soap Dish", "slug": "luxe-304-soap-dish-lux-101",
      "category_id": "luxe-304-series", "category_path": "Bathroom Accessories > Luxe 304 Series",
      "price": { "mrp": 730, "currency": "INR" },            // present only when every variant has the same price
      "price_range": { "min": 730, "max": 730, "currency": "INR" },
      "options": [ { "name": "finish", "values": ["Chrome"] } ],
      "primary_image": "images/.../lux-101-chr-01_large.webp",
      "images":   [ { "url": "...", "role": "product|lifestyle", "alt": "...", "renditions": { "large": {...}, ... } } ],
      "variants": [ { "sku": "LUX-101-CHR", "attributes": { "finish": "Chrome" },
                      "price": { "mrp": 730, "currency": "INR" }, "images": [ ... ] } ]
  } ]
}
```

Image paths are relative to this folder. Prefix them with your CDN or media base URL.

## Mapping rules

* **Bath series** (Luxe 304, Nova, Elite, Matrix, Flux, Imperia, Aura, Lyra, Nexo): codes `XXX-101`…`110` follow the PDF layout (101 Soap Dish, 102 Tumbler, 103 Napkin Ring, 104 Double Soap Dish, 105 Soap Dish + Tumbler Holder, 106 Toilet Paper Holder, 107 Soap Dispenser, 108 Towel Bar, 109 Robe Hook, 110 Towel Rack). The PDF misprints 105 as "XXX-102"; it is stored as 105. Colour folders become finish variants (C.P/SILVER = Chrome, BLACK, GOLD, R.GOLD = Rose Gold). All finishes carry the PDF MRP. `theme` folders become lifestyle images on the Chrome variant.
* **Vertex**: 5 finishes (Silver, Black, Gold, Rose Gold, Alloy Green). The PDF label "VER-10" is VER-108 Double Soap Dish (₹1900).
* **ECO series**: the `Aura/Silver Rounded` and `Aura/Silver Square` images are the ECO products (EC-01…EC-12, PDF p.20), not Aura.
* **Shelves**: `Shelfs And Dispenser/*` maps to the Light (SLK), Plate (SPK) and Titan (STK) series. 1201 shelf = STK-013, 1204 shelf = STK-014, diamond corner = STK-016, folding rack = STK-017, folding towel rod = STK-018.
* **Door hardware**: the handwritten rate sheets use hundred-series codes. Each maps to the thousand-series image: `K-1xx → K-10xx`, `K-3xx → K-30xx`, `K-4xx → K-40xx`, `K-5xx → K-50xx` (e.g. K-101 → K-1001, K-417 → K-4017). `price_list_code` keeps the original code. Files in `Not to be added` are excluded.


Editorial card images for ECO and Kia are generated from catalogue product photographs and stored as `images/eco-series-editorial.webp` and `images/kia-series-editorial.webp`. Five generated finish previews are in their corresponding product image folders and are added by `scripts/generated_finishes.py` after the source catalogue is built. Their availability, SKU and finish-specific MRP need confirmation. See the root `ATTRIBUTION.md`.
