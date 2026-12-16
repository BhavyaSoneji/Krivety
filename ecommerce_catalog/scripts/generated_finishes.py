"""Add the five approved, generated finish previews to the catalogue.

Run this module directly after updating products.json, or let build_catalog.py
apply the same additions during a full rebuild. The files remain labelled as
generated previews because availability and finish-specific pricing are unverified.
"""

import csv
import json
from pathlib import Path

from PIL import Image

CATALOG_DIR = Path(__file__).resolve().parent.parent
IMAGE_ROOT = CATALOG_DIR / "images"
FINISHES = (
    ("NOV-101", "Chrome", "CHR", "nova-series", "nov-101"),
    ("NOV-102", "Chrome", "CHR", "nova-series", "nov-102"),
    ("NOV-103", "Chrome", "CHR", "nova-series", "nov-103"),
    ("NOV-105", "Black", "BLK", "nova-series", "nov-105"),
    ("MTR-107", "Rose Gold", "RGD", "matrix-series", "mtr-107"),
)


def apply_generated_finishes(products):
    by_sku = {product["sku"]: product for product in products}
    added = 0
    for sku, finish, code, series, slug in FINISHES:
        product = by_sku[sku]
        variant_sku = f"{sku}-{code}"
        if any(variant["sku"] == variant_sku for variant in product["variants"]):
            continue
        stem = f"{slug}-{code.lower()}-01"
        renditions = {}
        for rendition in ("large", "medium", "thumb"):
            path = IMAGE_ROOT / series / slug / f"{stem}_{rendition}.webp"
            if not path.is_file():
                raise FileNotFoundError(path)
            with Image.open(path) as image:
                width, height = image.size
            renditions[rendition] = {
                "path": path.relative_to(CATALOG_DIR).as_posix(),
                "width": width,
                "height": height,
                "bytes": path.stat().st_size,
            }
        image = {
            "url": renditions["large"]["path"],
            "role": "product",
            "alt": f"{product['name']} - {finish} (generated finish preview)",
            "renditions": renditions,
            "source_file": "OpenAI generated from matching KRIVETY product and finish photos",
            "generated_preview": True,
        }
        variant_image = {**image, "position": 1, "is_primary": True}
        mrps = {variant["price"]["mrp"] for variant in product["variants"]}
        if len(mrps) != 1:
            raise ValueError(f"Cannot infer a uniform MRP for {sku}")
        product["variants"].append({
            "sku": variant_sku,
            "attributes": {"finish": finish},
            "price": {"mrp": mrps.pop(), "currency": "INR"},
            "images": [variant_image],
            "in_stock": False,
            "generated_preview": True,
            "price_unverified": True,
        })
        product["images"].append(image)
        option = next(item for item in product["options"] if item["name"] == "finish")
        option["values"].append(finish)
        added += 1
    return added


def update_existing_catalog():
    json_path = CATALOG_DIR / "products.json"
    csv_path = CATALOG_DIR / "products.csv"
    catalog = json.loads(json_path.read_text(encoding="utf-8"))
    added = apply_generated_finishes(catalog["products"])
    if not added:
        return
    catalog["catalog"]["counts"]["variants"] += added
    catalog["catalog"]["counts"]["images"] += added
    json_path.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    with csv_path.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        fieldnames = reader.fieldnames
        rows = list(reader)
    existing = {row["variant_sku"] for row in rows}
    for sku, finish, code, series, slug in FINISHES:
        product = next(item for item in catalog["products"] if item["sku"] == sku)
        variant = next(item for item in product["variants"] if item["sku"] == f"{sku}-{code}")
        if variant["sku"] in existing:
            continue
        rows.append({
            "product_sku": sku,
            "variant_sku": variant["sku"],
            "product_name": product["name"],
            "category": product["category_id"],
            "category_path": product["category_path"],
            "series": product["series"],
            "product_type": product["product_type"],
            "finish": finish,
            "size": "",
            "configuration": "",
            "mrp_inr": variant["price"]["mrp"],
            "primary_image": variant["images"][0]["url"],
            "additional_images": "",
            "price_list_code": product.get("price_list_code", ""),
        })
    with csv_path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


if __name__ == "__main__":
    update_existing_catalog()
