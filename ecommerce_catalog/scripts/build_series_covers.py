#!/usr/bin/env python3
"""Build the all-products cover image for every KRIVETY series.

Ten bath series use the designated full-height series image from the printed
catalogue (PDF pages 6, 8-16). The remaining ranges have no single group shot
in the catalogue, so their covers are composed from the real catalogue product
photography already mapped in products.json (or from the PDF product crops for
the shelves and Kia, whose catalogue pages use a consistent grid).

Writes images/categories/<category>/cover-01_{large,medium,thumb}.webp.
Usage: python3 build_series_covers.py
"""
import io
import json
import os

import pymupdf
from PIL import Image, ImageDraw, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
ROOT = os.path.dirname(OUT)
PDF_PATH = os.path.join(ROOT, "Product Details and Data", "KRIVETY Catalog..pdf")
IMG_DIR = os.path.join(OUT, "images")
COVER_DIR = os.path.join(IMG_DIR, "categories")

CANVAS = (1276, 1651)
SAND = (239, 234, 225)
WHITE = (255, 255, 255)
RENDITIONS = (("large", 2000, 90), ("medium", 1000, 88), ("thumb", 400, 85))

PDF_SERIES = {
    "luxe-304-series": 255,   # PDF p.6
    "nova-series": 390,       # PDF p.8
    "elite-series": 447,      # PDF p.9
    "matrix-series": 511,     # PDF p.10
    "flux-series": 600,       # PDF p.11
    "imperia-series": 611,    # PDF p.12
    "aura-series": 792,       # PDF p.13 (chrome scene, the one printed on the page)
    "lyra-series": 803,       # PDF p.14
    "nexo-series": 900,       # PDF p.15
    "vertex-series": 924,     # PDF p.16
}


def load_products():
    with open(os.path.join(OUT, "products.json"), encoding="utf-8") as handle:
        return json.load(handle)


def pdf_image(doc, xref):
    info = doc.extract_image(xref)
    return Image.open(io.BytesIO(info["image"])).convert("RGB")


def product_image(product):
    path = os.path.join(IMG_DIR, product["primary_image"].replace("images/", "").replace("/", os.sep))
    image = Image.open(path)
    return image.convert("RGBA") if image.mode in ("RGBA", "LA", "P") else image.convert("RGB")


def rounded_paste(canvas, image, box, radius=16, background=SAND):
    """Cover-fit an image into a rounded frame."""
    x0, y0, x1, y1 = box
    width, height = x1 - x0, y1 - y0
    fitted = ImageOps.fit(image.convert("RGB"), (width, height), method=Image.LANCZOS)
    mask = Image.new("L", (width, height), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, height - 1), radius=radius, fill=255)
    canvas.paste(fitted, (x0, y0), mask)


def contain_paste(canvas, image, box, background=WHITE):
    """Place a transparent product cut-out on the cover without cropping it."""
    x0, y0, x1, y1 = box
    width, height = x1 - x0, y1 - y0
    if image.mode == "RGBA":
        base = Image.new("RGBA", image.size, background + (255,))
        image = Image.alpha_composite(base, image).convert("RGB")
    else:
        image = image.convert("RGB")
    image.thumbnail((width, height), Image.LANCZOS)
    canvas.paste(image, (x0 + (width - image.width) // 2, y0 + (height - image.height) // 2))


def grid_boxes(columns, rows, pad, gap, aspect):
    width, height = CANVAS
    cell_width = (width - 2 * pad - (columns - 1) * gap) / columns
    cell_height = cell_width / aspect
    block_height = rows * cell_height + (rows - 1) * gap
    top = (height - block_height) / 2
    boxes = []
    for row in range(rows):
        for column in range(columns):
            x0 = pad + column * (cell_width + gap)
            y0 = top + row * (cell_height + gap)
            boxes.append((round(x0), round(y0), round(x0 + cell_width), round(y0 + cell_height)))
    return boxes


def hero_grid(products, columns, rows, aspect, background=SAND):
    """One feature image above a regular grid, filling a portrait cover."""
    capacity = 1 + columns * rows
    if len(products) != capacity:
        raise SystemExit(f"hero_grid fits {capacity} products, {len(products)} given")
    canvas = Image.new("RGB", CANVAS, background)
    pad, gap = 32, 14
    full_width = CANVAS[0] - 2 * pad
    hero_height = round(full_width / aspect)
    small_width = round((full_width - (columns - 1) * gap) / columns)
    small_height = round(small_width / aspect)
    block_height = hero_height + gap + rows * small_height + (rows - 1) * gap
    top = round((CANVAS[1] - block_height) / 2)
    rounded_paste(canvas, product_image(products[0]), (pad, top, CANVAS[0] - pad, top + hero_height), background=background)
    for index, product in enumerate(products[1:]):
        row, column = divmod(index, columns)
        x0 = pad + column * (small_width + gap)
        y0 = top + hero_height + gap + row * (small_height + gap)
        rounded_paste(canvas, product_image(product), (x0, y0, x0 + small_width, y0 + small_height), background=background)
    return canvas


def contact_sheet(products, columns, aspect, background=SAND):
    """Tile every product of a range on one cover, sized to fit the portrait frame."""
    canvas = Image.new("RGB", CANVAS, background)
    pad, gap = 32, 14
    rows = -(-len(products) // columns)
    cell_width = (CANVAS[0] - 2 * pad - (columns - 1) * gap) / columns
    cell_height = cell_width / aspect
    block_height = rows * cell_height + (rows - 1) * gap
    if block_height > CANVAS[1] - 2 * pad:
        raise SystemExit(f"contact_sheet needs {block_height:.0f}px, cover is {CANVAS[1]}px")
    top = round((CANVAS[1] - block_height) / 2)
    for index, product in enumerate(products):
        row, column = divmod(index, columns)
        x0 = pad + column * (cell_width + gap)
        y0 = top + row * (cell_height + gap)
        box = (round(x0), round(y0), round(x0 + cell_width), round(y0 + cell_height))
        rounded_paste(canvas, product_image(product), box, background=background)
    return canvas


def shelf_grid(doc, xrefs, background=SAND):
    canvas = Image.new("RGB", CANVAS, background)
    for box, xref in zip(grid_boxes(2, 2, 36, 18, 546 / 515), xrefs):
        rounded_paste(canvas, pdf_image(doc, xref), box, background=background)
    return canvas


def shelf_titan_cover(doc):
    """PDF p.18 right half, without STK-015 (not in the online catalogue)."""
    canvas = Image.new("RGB", CANVAS, SAND)
    pad, gap = 32, 18
    full_width = CANVAS[0] - 2 * pad
    hero_height = round(full_width / (546 / 294))
    small_width = (full_width - gap) // 2
    small_height = round(small_width / (546 / 294))
    block_height = hero_height + gap + 2 * small_height + gap
    top = (CANVAS[1] - block_height) // 2
    rounded_paste(canvas, pdf_image(doc, 960), (pad, top, CANVAS[0] - pad, top + hero_height))
    for index, xref in enumerate([966, 968, 964, 970]):
        row, column = divmod(index, 2)
        x0 = pad + column * (small_width + gap)
        y0 = top + hero_height + gap + row * (small_height + gap)
        rounded_paste(canvas, pdf_image(doc, xref), (x0, y0, x0 + small_width, y0 + small_height))
    return canvas


def kia_cover(doc):
    """PDF p.19 left half: KA-101 wide, then KA-102 to KA-105 in a 2x2 grid."""
    canvas = Image.new("RGB", CANVAS, SAND)
    pad, gap = 32, 18
    full_width = CANVAS[0] - 2 * pad
    hero_height = round(full_width / (1039 / 374))
    small_width = (full_width - gap) // 2
    small_height = round(small_width / (506 / 479))
    block_height = 2 * pad + hero_height + gap + 2 * small_height + gap
    top = (CANVAS[1] - block_height) // 2
    rounded_paste(canvas, pdf_image(doc, 983), (pad, top, CANVAS[0] - pad, top + hero_height))
    for index, xref in enumerate([975, 979, 977, 981]):
        row, column = divmod(index, 2)
        x0 = pad + column * (small_width + gap)
        y0 = top + hero_height + gap + row * (small_height + gap)
        rounded_paste(canvas, pdf_image(doc, xref), (x0, y0, x0 + small_width, y0 + small_height))
    return canvas


def eco_cover(products):
    canvas = Image.new("RGB", CANVAS, WHITE)
    for box, product in zip(grid_boxes(3, 4, 34, 16, 1.02), products):
        contain_paste(canvas, product_image(product), box, background=WHITE)
    return canvas


def write_renditions(category_id, cover):
    folder = os.path.join(COVER_DIR, category_id)
    os.makedirs(folder, exist_ok=True)
    for rendition, max_edge, quality in RENDITIONS:
        image = cover.copy()
        image.thumbnail((max_edge, max_edge), Image.LANCZOS)
        image.save(os.path.join(folder, f"cover-01_{rendition}.webp"), "WEBP", quality=quality, method=6)
    print(f"{category_id}: {cover.size[0]}x{cover.size[1]}")


def main():
    catalog = load_products()
    products = catalog["products"]
    by_category = {}
    for product in products:
        by_category.setdefault(product["category_id"], []).append(product)

    doc = pymupdf.open(PDF_PATH)

    for category_id, xref in PDF_SERIES.items():
        write_renditions(category_id, pdf_image(doc, xref).resize(CANVAS, Image.LANCZOS))

    write_renditions("shelf-plate-series", shelf_grid(doc, [933, 937, 935, 939]))
    write_renditions("shelf-light-series", shelf_grid(doc, [941, 945, 943, 947]))
    write_renditions("shelf-titan-series", shelf_titan_cover(doc))
    write_renditions("kia-series", kia_cover(doc))
    write_renditions("eco-series", eco_cover(by_category["eco-series"]))

    write_renditions("cabinet-handles", contact_sheet(by_category["cabinet-handles"], 4, 4 / 3))
    write_renditions("concealed-handles", hero_grid(by_category["concealed-handles"], 2, 1, 1600 / 1201))
    write_renditions("main-door-handles", hero_grid(by_category["main-door-handles"], 4, 2, 1600 / 1068))
    write_renditions("knobs", hero_grid(by_category["knobs"], 4, 2, 1600 / 1201))

    expected = {
        category["id"]
        for category in catalog["categories"]
        if category.get("parent_id")
    }
    missing = sorted(
        category_id
        for category_id in expected
        if not os.path.exists(os.path.join(COVER_DIR, category_id, "cover-01_large.webp"))
    )
    if missing:
        raise SystemExit(f"Missing series covers: {', '.join(missing)}")
    print(f"done: {len(expected)} series covers")


if __name__ == "__main__":
    main()
