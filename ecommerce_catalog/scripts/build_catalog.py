#!/usr/bin/env python3
"""Build the KRIVETY e-commerce catalog.

Maps every product image in ../../Catalog and ../../Krivety handle pics to a priced product,
writes optimised WebP renditions and emits products.json / products.csv / mapping_report.

Usage:  python3 build_catalog.py [--skip-images]
"""
import csv, hashlib, json, os, re, sys
from collections import defaultdict, OrderedDict
from concurrent.futures import ProcessPoolExecutor
from datetime import date

from PIL import Image, ImageOps

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import prices as P  # noqa: E402
from generated_finishes import apply_generated_finishes  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)                      # .../ecommerce_catalog
ROOT = os.path.dirname(OUT)                      # .../Main With Pricing
IMG_OUT = os.path.join(OUT, "images")
RENDITIONS = OrderedDict([("large", (2000, 90)), ("medium", (1000, 88)), ("thumb", (400, 85))])
CURRENCY = "INR"


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


# ----------------------------------------------------------------------------------------------
# Categories
# ----------------------------------------------------------------------------------------------
CATEGORIES = OrderedDict()


def add_cat(cid, name, parent=None, **extra):
    CATEGORIES[cid] = OrderedDict(id=cid, name=name, slug=cid, parent_id=parent, **extra)


add_cat("bathroom-accessories", "Bathroom Accessories")
add_cat("bathroom-shelves", "Bathroom Shelves")
add_cat("door-hardware", "Door Hardware")
for series, (prefix, page, _, (set_name, set_price)) in P.SERIES.items():
    add_cat(slug(series + " series"), f"{series} Series", "bathroom-accessories",
            code_prefix=prefix, source=f"KRIVETY Catalog PDF p.{page}",
            set_offer={"name": f"{series} {set_name}", "price": set_price, "currency": CURRENCY})
add_cat("vertex-series", "Vertex Series", "bathroom-accessories", code_prefix="VER",
        source="KRIVETY Catalog PDF p.16",
        set_offer={"name": "Vertex 4 Pcs Set", "price": P.VERTEX_SET[1], "currency": CURRENCY})
add_cat("kia-series", "Kia Series", "bathroom-accessories", code_prefix="KA", source="KRIVETY Catalog PDF p.19")
add_cat("eco-series", "ECO Series", "bathroom-accessories", code_prefix="EC", source="KRIVETY Catalog PDF p.20")
add_cat("shelf-plate-series", "Shelf Plate Series", "bathroom-shelves", code_prefix="SPK", source="KRIVETY Catalog PDF p.17")
add_cat("shelf-light-series", "Shelf Light Series", "bathroom-shelves", code_prefix="SLK", source="KRIVETY Catalog PDF p.17")
add_cat("shelf-titan-series", "Shelf Titan Series", "bathroom-shelves", code_prefix="STK", source="KRIVETY Catalog PDF p.18")
add_cat("cabinet-handles", "Cabinet Handles", "door-hardware", source="Handwritten rate sheet (Handle)")
add_cat("concealed-handles", "Concealed Handles", "door-hardware", source="Handwritten rate sheet (Concealed)")
add_cat("main-door-handles", "Main Door Handles", "door-hardware", source="Handwritten rate sheet (Main Door)")
add_cat("knobs", "Knobs", "door-hardware", source="Handwritten rate sheet (Knob)")

# ----------------------------------------------------------------------------------------------
# Products (price side)
# ----------------------------------------------------------------------------------------------
PRODUCTS = OrderedDict()   # sku -> product dict
FINISH_CODES = {"Chrome": "CHR", "Black": "BLK", "Gold": "GLD", "Rose Gold": "RGD",
                "Silver": "SLV", "Alloy Green": "AGR"}


def add_product(sku, name, cat, series, item_type, variants, **extra):
    """variants: list of (variant_key, label_dict, price). variant_key is used for image assignment."""
    p = OrderedDict(
        id=slug(sku), sku=sku, name=name, slug=slug(f"{name} {sku}"), category_id=cat,
        category_path=category_path(cat), series=series, product_type=item_type, brand="KRIVETY",
        currency=CURRENCY, price_type="MRP",
    )
    p.update(extra)
    p["_variants"] = OrderedDict()
    for key, attrs, price in variants:
        vsku = f"{sku}-{key}" if key != "default" else sku
        p["_variants"][key] = OrderedDict(sku=vsku, attributes=attrs, price=price, images=[])
    p["_lifestyle"] = []
    PRODUCTS[sku] = p
    return p


def category_path(cid):
    path = []
    while cid:
        path.insert(0, CATEGORIES[cid]["name"])
        cid = CATEGORIES[cid]["parent_id"]
    return " > ".join(path)


ITEM_TYPE = {101: "Soap Dish", 102: "Tumbler Holder", 103: "Napkin Ring", 104: "Double Soap Dish",
             105: "Soap Dish with Tumbler Holder", 106: "Toilet Paper Holder", 107: "Soap Dispenser",
             108: "Towel Bar", 109: "Robe Hook", 110: "Towel Rack"}

# Finishes for which images exist are added lazily (variants created when an image arrives),
# because all finishes share the PDF MRP.
for series, (prefix, page, plist, _) in P.SERIES.items():
    for i, price in enumerate(plist):
        n = 101 + i
        add_product(f"{prefix}-{n}", f"{series} {P.STD_ITEMS[n]}", slug(series + " series"), series,
                    ITEM_TYPE[n], [], base_price=price, source=f"KRIVETY Catalog PDF p.{page}")
for sku, name, price in P.VERTEX:
    add_product(sku, f"Vertex {name}", "vertex-series", "Vertex", name, [], base_price=price,
                source="KRIVETY Catalog PDF p.16")
for sku, name, price in P.KIA:
    add_product(sku, f"Kia {name}", "kia-series", "Kia", name,
                [("CHR", {"finish": "Chrome"}, price)], source="KRIVETY Catalog PDF p.19")
for sku, name, price in P.ECO:
    add_product(sku, f"ECO {name}", "eco-series", "ECO", name,
                [("CHR", {"finish": "Chrome"}, price)], source="KRIVETY Catalog PDF p.20")


def size_key(s):
    return slug(s.replace('"', "in")).upper()


for table, cat, series in ((P.SHELF_PLATE, "shelf-plate-series", "Shelf Plate"),
                           (P.SHELF_LIGHT, "shelf-light-series", "Shelf Light"),
                           (P.SHELF_TITAN, "shelf-titan-series", "Shelf Titan")):
    for sku, name, sizes in table:
        vs = []
        for label, price in sizes:
            m = re.match(r"(\S+)\s*\((.+)\)", label)
            attrs = {"size": m.group(1), "configuration": m.group(2)} if m else {"size": label}
            key = ("DISP" if "Dispenser" in label else "SOAP") if m else size_key(label)
            vs.append((key, attrs, price))
        add_product(sku, name, cat, series, "Shelf", vs, source="KRIVETY Catalog PDF p.17-18")

# Door hardware: hundred-series price code -> thousand-series image code
def thousand(code):          # K-101 -> K-1001, K-417 -> K-4017
    n = int(code.split("-")[1])
    return f"K-{n // 100}{n % 100:03d}"


for code, row in P.HANDLE.items():
    vs = [(size_key(sz), {"size": sz}, pr) for sz, pr in zip(P.IN, row) if pr is not None]
    for fin, frow in P.HANDLE_FINISH_EXTRA.get(code, {}).items():
        vs = [(k + "-STD", dict(a, finish="Standard"), pr) for k, a, pr in vs]
        vs += [(size_key(sz) + "-" + slug(fin).upper(), {"size": sz, "finish": fin}, pr)
               for sz, pr in zip(P.IN, frow) if pr is not None]
    add_product(thousand(code), f"Cabinet Handle {thousand(code)}", "cabinet-handles", "Handle",
                "Cabinet Handle", vs, price_list_code=code, source="Handwritten rate sheet")
for code, row in P.CONCEALED.items():
    vs = [(size_key(sz), {"size": sz}, pr) for sz, pr in zip(P.CONCEALED_SIZES, row)]
    add_product(thousand(code), f"Concealed Handle {thousand(code)}", "concealed-handles", "Concealed",
                "Concealed Handle", vs, price_list_code=code, source="Handwritten rate sheet")
for code, fins in P.MAIN_DOOR.items():
    vs = []
    for fin, row in fins.items():
        for sz, pr in zip(P.MM, row):
            if pr is None:
                continue
            attrs = {"size": sz} if fin == "Standard" and len(fins) == 1 else {"size": sz, "finish": fin}
            key = size_key(sz) if len(fins) == 1 else f"{size_key(sz)}-{slug(fin).upper()}"
            vs.append((key, attrs, pr))
    add_product(thousand(code), f"Main Door Handle {thousand(code)}", "main-door-handles", "Main Door",
                "Main Door Handle", vs, price_list_code=code, source="Handwritten rate sheet")
for code in P.KNOBS:
    vs = [(slug(f).upper(), {"finish": f}, pr) for f, pr in P.KNOB_FINISHES.items()]
    add_product(thousand(code), f"Cabinet Knob {thousand(code)}", "knobs", "Knob", "Knob", vs,
                price_list_code=code, source="Handwritten rate sheet",
                price_note="K-505..K-509 priced 'same rate' as K-501..K-504" if code > "K-504" else None)

# ----------------------------------------------------------------------------------------------
# Image -> product mapping
# ----------------------------------------------------------------------------------------------
# Camera-numbered files identified visually: series -> {frame number: item number}
CAMERA = {
    "Aura": {9489: 107, 9494: 107, 9517: 101, 9524: 101, 9526: 104, 9528: 104, 9531: 105, 9533: 105,
             9538: 102, 9541: 102, 9544: 109, 9546: 109, 9548: 103, 9550: 103, 9553: 106, 9574: 108,
             9576: 108, 9606: 110, 9608: 110},
    "Flux": {9489: 107, 9553: 106, 9601: 110, 460: 108, 468: 110},
    "Imperia": {9479: 106, 9486: 107, 9439: 101, 9441: 102, 9457: 104, 9461: 105, 9464: 105, 9469: 109,
                9474: 103, 9487: 107, 9578: 108, 9586: 110},
    "Lyra": {9592: 110, 9595: 110},
    "Matrix": {9511: 107, 9559: 106, 9582: 110, 447: 109, 453: 103, 464: 108, 671: 102, 676: 105},
    "Nexo": {9505: 107, 9560: 106, 9598: 110},
    "Nova": {9503: 107, 9565: 106, 9499: 107, 9569: 106, 441: 104, 460: 108, 468: 110, 679: 105},
    "Luxe 304": {9319: 101, 9327: 109, 9329: 107, 9335: 102, 9337: 105, 9346: "EXTRA", 9348: 104,
                 9354: 103, 9368: 108, 9379: 110, 9405: 102, 9615: "BANNER"},
}
VERTEX_CAMERA = {}
for item, frames in {
    101: [1971, 1973, 1979, 1980, 1749, 1751, 1974, 1975, 1977, 1978],
    102: [1918, 1929, 1930, 1927, 1928, 1758, 1759, 1922, 1923, 1924, 1926],
    103: [1847, 1848, 1844, 1845, 1769, 1770, 1849, 1850, 1842, 1843],
    104: [1896, 1898, 1891, 1772, 1773, 1902, 1903, 1906, 1907],
    105: [1877, 1878, 1880, 1881, 1753, 1754, 1882, 1883, 1884, 1888],
    106: [1967, 1968, 1969, 1970, 1761, 1763, 1957, 1958, 1965, 1966],
    107: [1809, 1811, 1813, 1821, 1822, 1775, 1777, 1814, 1815, 1817, 1819],
    108: [1988, 1989, 1992, 1993, 1764, 1766, 1986, 1987, 1982, 1984],
}.items():
    for f in frames:
        VERTEX_CAMERA[f] = item

FINISH_DIR = {"BLACK": "Black", "GOLD": "Gold", "R.GOLD": "Rose Gold", "ROSE GOLD": "Rose Gold",
              "C.P": "Chrome", "SILVER": "Chrome", "ALOOY GREEN": "Alloy Green",
              "THEME": "Chrome", "THEM": "Chrome", "": "Chrome"}

ECO_MAP = [  # (folder, regex on upper-cased filename, sku)
    ("Silver Rounded", r"OVEL NAPKING", "EC-08"), ("Silver Rounded", r"ROUND NAPKING", "EC-09"),
    ("Silver Rounded", r"DOUBLE", "EC-02"), ("Silver Rounded", r"TUMBLER HOLDER", "EC-07"),
    ("Silver Rounded", r"SOAP\+TUMBLER", "EC-03"), ("Silver Rounded", r"SOAP DISH", "EC-01"),
    ("Silver Rounded", r"TOWEL ROD", "EC-12"),
    ("Silver Square", r"TRING ANGEL", "EC-10"), ("Silver Square", r"SQUARE NAPKING", "EC-11"),
    ("Silver Square", r"DOUBLE", "EC-05"), ("Silver Square", r"TUMBLER HOLDER", "EC-07"),
    ("Silver Square", r"(SOAP|SOPA)\+TUMBL", "EC-06"), ("Silver Square", r"SOAP DISH", "EC-04"),
]
SHELF_FILE_MAP = {  # Catalog/Shelf ... Series/<file stem>
    "Shelf Light Series": {"1F3A2669aa": ("SLK-005", None), "SHELF": ("SLK-005", None), "BIG SHELG": ("SLK-005", None),
                           "2 IN 1": ("SLK-006", None), "2 IN 1  15": ("SLK-006", None), "3 IN 1": ("SLK-007", None),
                           "4 IN 1 SOAP DISH": ("SLK-008", "SOAP"), "4 IN 1 SOAP DISPENSER": ("SLK-008", "DISP")},
    "Shelf Plate Series": {"1F3A3963a": ("SPK-001", None), "e6922051-c6ef-4a85-97fd-2d2c5fffad8f": ("SPK-003", None),
                           "1F3A0466aa": ("SPK-004", "SOAP"), "1F3A3619H": ("SPK-004", "SOAP"),
                           "1F3A8769aa": ("SPK-004", "SOAP"), "1F3A6834aa": ("SPK-004", "DISP")},
}
SAD_DIR_MAP = {  # Catalog/Shelfs And Dispenser/<subdir>
    "1201 shelf": ("STK-013", None), "1204 shelf 15 icha": ("STK-014", None),
    "dimond cornar": ("STK-016", None), "folding rack 24 icha": ("STK-017", None),
    "folding towel road 24 icha": ("STK-018", None),
    "kia series/dispenser & brush": ("EXTRA", None), "kia series/double soap dish": ("KA-101", "CHR"),
    "kia series/single dispenser": ("KA-103", "CHR"), "kia series/single soap dish": ("KA-102", "CHR"),
    "kia series/soap & brush": ("KA-104", "CHR"), "kia series/soap & dispenser": ("KA-105", "CHR"),
    "light series/12 icha": ("SLK-005", None), "light series/shelf & brush 12 icha": ("SLK-006", None),
    "light series/3 in 1 15 icha": ("SLK-007", None), "light series/4 in 1 dispenser": ("SLK-008", "DISP"),
    "light series/4 in 1 soap dish": ("SLK-008", "SOAP"),
    "plate series/12 icha": ("SPK-001", None), "plate series/shelf & brush 12 icha": ("SPK-002", None),
    "plate series/3 in 1 shelf 15 icha": ("SPK-003", None), "plate series/4 in 1 dispenser": ("SPK-004", "DISP"),
    "plate series/4 in 1 soap dish": ("SPK-004", "SOAP"),
}
KIA_FILE_MAP = {"1F3A1420AA": "KA-101", "1F3A1421AA": "KA-101", "SOUBLE SOAP DISH": "KA-101",
                "SOAP DISH": "KA-102", "SOAP DISPENSER": "KA-103", "SOAP+TUMBLER": "KA-104",
                "SOAP+DISPENSER": "KA-105"}


def keyword_item(name):
    u = name.upper()
    if re.search(r"DOUBLE|SOUBLE", u):
        return 104
    if re.search(r"(SOAP|SOPA|SAOP).*(TUMB|BRUS)", u):
        return 105
    if re.search(r"SOAP.*\+.*DISPENSER|SOAP DISH\+SOAP DISPENSER", u):
        return "EXTRA"                      # soap dish + dispenser combo: not in the price list
    if "DISPE" in u:
        return 107
    if "TUMBLER" in u or "BRUSH HOLDER" in u:
        return 102
    if "SOAP" in u:
        return 101
    if "NAPKING" in u or "NAPKIN" in u:
        return 103
    if "PAPER" in u:
        return 106
    if re.search(r"ROOB|ROBE|HOOK|HHOK", u):
        return 109
    if "ROD" in u:
        return 108
    if re.search(r"RACK|RAVK", u):
        return 110
    return None


def camera_frame(stem):
    m = re.match(r"1F3A(\d{4})", stem, re.I)
    return int(m.group(1)) if m else None


SERIES_PREFIX = {s: v[0] for s, v in P.SERIES.items()}


def classify(rel):
    """Return dict(sku, variant, finish, role) or dict(skip=reason) / dict(extra=desc)."""
    parts = rel.split("/")
    top, fname = parts[0], parts[-1]
    stem = os.path.splitext(fname)[0].rstrip(".")
    if top == "Krivety handle pics":
        folder = parts[1]
        if folder == "Not to be added":
            return {"skip": "In 'Not to be added' folder"}
        if fname.startswith("WhatsApp"):
            return {"skip": "Handwritten price sheet (source of prices)"}
        sku = stem.upper()
        return {"sku": sku, "variant": "*", "finish": None}
    series = parts[1]
    sub = "/".join(parts[2:-1])
    if series in ("Shelf Light Series", "Shelf Plate Series"):
        sku, var = SHELF_FILE_MAP[series][stem]
        return {"sku": sku, "variant": var or "*"}
    if series == "Shelfs And Dispenser":
        sku, var = SAD_DIR_MAP[sub]
        if sku == "EXTRA":
            return {"extra": "Kia Soap Dispenser with Tumbler Holder (not in price list)"}
        return {"sku": sku, "variant": var or "*"}
    if series == "Kia":
        return {"sku": KIA_FILE_MAP[stem], "variant": "CHR"}
    if series == "Aura" and sub in ("Silver Rounded", "Silver Square"):
        for folder, rx, sku in ECO_MAP:
            if folder == sub and re.search(rx, stem.upper()):
                return {"sku": sku, "variant": "CHR"}
        raise ValueError(rel)
    if series == "Vertex":
        finish = {"ALOOY GREEN": "Alloy Green", "BLACK": "Black", "GOLD": "Gold",
                  "ROSE GOLD": "Rose Gold", "SILVER": "Silver"}[parts[2]]
        return {"sku": f"VER-{VERTEX_CAMERA[camera_frame(stem)]}", "finish": finish}
    # Standard 10-item series
    finish_dir = parts[2].upper() if len(parts) > 3 else ""
    finish = FINISH_DIR[finish_dir]
    lifestyle_dir = finish_dir in ("THEME", "THEM")
    frame = camera_frame(stem)
    item = CAMERA.get(series, {}).get(frame) if frame else None
    if frame and item is None:
        item = CAMERA.get(series, {}).get(frame % 10000)
    if item is None:
        item = keyword_item(stem)
    if item == "EXTRA":
        return {"extra": f"{series} Soap Dish with Soap Dispenser (not in price list)"}
    if item == "BANNER":
        return {"banner": slug(series + " series")}
    if item is None:
        raise ValueError(f"Unclassified: {rel}")
    return {"sku": f"{SERIES_PREFIX[series]}-{item}", "finish": finish, "force_lifestyle": lifestyle_dir}


# ----------------------------------------------------------------------------------------------
# Image helpers
# ----------------------------------------------------------------------------------------------
def list_images():
    out = []
    for top in ("Catalog", "Krivety handle pics"):
        for d, _, fs in os.walk(os.path.join(ROOT, top)):
            for f in sorted(fs):
                rel = os.path.relpath(os.path.join(d, f), ROOT)
                if f.lower().endswith((".jpg", ".jpeg", ".png")):
                    out.append(rel)
    return sorted(out)


def quick_hash(rel):
    p = os.path.join(ROOT, rel)
    h = hashlib.md5(str(os.path.getsize(p)).encode())
    with open(p, "rb") as fh:
        h.update(fh.read(1 << 20))
    return h.hexdigest()


def probe(rel):
    """Return (width, height, is_studio) where studio = white/transparent background."""
    im = Image.open(os.path.join(ROOT, rel))
    w, h = im.size
    im.draft("RGB", (400, 400))
    im = ImageOps.exif_transpose(im)
    if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
        im = im.convert("RGBA")
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
        im = Image.alpha_composite(bg, im)
    im = im.convert("L").resize((100, 100))
    corners = [im.crop(b) for b in ((0, 0, 8, 8), (92, 0, 100, 8), (0, 92, 8, 100), (92, 92, 100, 100))]
    bright = sum(sum(c.getdata()) / 64 for c in corners) / 4
    return w, h, bright > 235


def render(job):
    src, dst_base = job
    im = Image.open(os.path.join(ROOT, src))
    icc = im.info.get("icc_profile")
    big = max(im.size)
    if im.format == "JPEG" and big > 2 * RENDITIONS["large"][0]:
        im.draft("RGB", (2 * RENDITIONS["large"][0], 2 * RENDITIONS["large"][0]))  # DCT pre-scale, still >=2x target
    im = ImageOps.exif_transpose(im)
    has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
    im = im.convert("RGBA" if has_alpha else "RGB")
    if has_alpha and im.getextrema()[3][0] == 255:
        im = im.convert("RGB")             # fully opaque PNG: drop the useless alpha channel
    out = {}
    for name, (edge, q) in RENDITIONS.items():
        r = im.copy()
        if max(r.size) > edge:              # never upscale
            r.thumbnail((edge, edge), Image.LANCZOS)
        path = f"{dst_base}_{name}.webp"
        os.makedirs(os.path.dirname(path), exist_ok=True)
        kw = dict(quality=q, method=6)
        if icc:
            kw["icc_profile"] = icc
        if r.mode == "RGBA":
            kw["exact"] = False
            kw["alpha_quality"] = 100
        r.save(path, "WEBP", **kw)
        out[name] = {"path": os.path.relpath(path, OUT), "width": r.width, "height": r.height,
                     "bytes": os.path.getsize(path)}
    return src, out


# ----------------------------------------------------------------------------------------------
def main(skip_images=False):
    files = list_images()
    report = OrderedDict(generated=str(date.today()), skipped=[], duplicates=[], extras=[], banners=[],
                         unpriced_images=[], products_without_images=[], priced_but_no_images=P.PRICED_NO_IMAGES,
                         profile_handles_no_images={"codes": ["K-201", "K-202", "K-203", "K-204"],
                                                    "sizes": P.PROFILE_SIZES, "prices": P.PROFILE_PRICES},
                         review_notes=[])
    seen_hash, shared = {}, {}
    assigned = []           # (rel, sku, variant_key, role)
    with ProcessPoolExecutor(10) as ex:
        hashes = dict(zip(files, ex.map(quick_hash, files)))
        probes = dict(zip(files, ex.map(probe, files, chunksize=4)))
    for rel in files:
        c = classify(rel)
        if "skip" in c:
            report["skipped"].append({"file": rel, "reason": c["skip"]})
            continue
        # identical files are de-duplicated per product (the same stock shot may serve two series)
        h = (hashes[rel], c.get("sku") or c.get("extra") or c.get("banner"))
        if h in seen_hash:
            report["duplicates"].append({"file": rel, "duplicate_of": seen_hash[h]})
            continue
        seen_hash[h] = rel
        if hashes[rel] in shared and shared[hashes[rel]][1] != h[1]:
            report["review_notes"].append(f"Same image used by {shared[hashes[rel]][1]} and {h[1]}: "
                                          f"{shared[hashes[rel]][0]} == {rel}")
        shared.setdefault(hashes[rel], (rel, h[1]))
        if "extra" in c:
            report["extras"].append({"file": rel, "product": c["extra"]})
            continue
        if "banner" in c:
            report["banners"].append({"file": rel, "category_id": c["banner"]})
            assigned.append((rel, None, c["banner"], "banner"))
            continue
        sku = c["sku"]
        if sku not in PRODUCTS:
            report["unpriced_images"].append({"file": rel, "sku": sku})
            continue
        prod = PRODUCTS[sku]
        studio = probes[rel][2] and not c.get("force_lifestyle")
        role = "product" if studio else "lifestyle"
        if c.get("finish"):                       # finish variant (lazily created)
            key = FINISH_CODES[c["finish"]]
            if key not in prod["_variants"]:
                prod["_variants"][key] = OrderedDict(sku=f"{sku}-{key}", attributes={"finish": c["finish"]},
                                                     price=prod["base_price"], images=[])
            assigned.append((rel, sku, key, role))
        else:
            assigned.append((rel, sku, c.get("variant", "*"), role))

    # Render images
    jobs, dst_of = [], {}
    counters = defaultdict(int)
    for rel, sku, key, role in sorted(assigned, key=lambda a: (a[1] or "", a[2], a[3] != "product", a[0])):
        if role == "banner":
            base = os.path.join(IMG_OUT, "categories", key, "banner-01")
        else:
            prod = PRODUCTS[sku]
            vname = "all" if key == "*" else slug(key)
            counters[(sku, vname)] += 1
            base = os.path.join(IMG_OUT, prod["category_id"], slug(sku),
                                f"{slug(sku)}-{vname}-{counters[(sku, vname)]:02d}")
        jobs.append((rel, base))
        dst_of[rel] = base
    rendered = {}
    if not skip_images:
        with ProcessPoolExecutor(10) as ex:
            for i, (src, out) in enumerate(ex.map(render, jobs, chunksize=2), 1):
                rendered[src] = out
                if i % 50 == 0:
                    print(f"  rendered {i}/{len(jobs)}", flush=True)
    else:
        for rel, base in jobs:
            rendered[rel] = {n: {"path": os.path.relpath(f"{base}_{n}.webp", OUT)} for n in RENDITIONS}

    def img_entry(rel, alt, role):
        r = rendered[rel]
        e = OrderedDict(url=r["large"]["path"], role=role, alt=alt,
                        renditions=OrderedDict((n, r[n]) for n in RENDITIONS), source_file=rel,
                        source_size=list(probes[rel][:2]))
        return e

    for rel, sku, key, role in sorted(assigned, key=lambda a: (a[1] or "", a[2], a[3] != "product", a[0])):
        if role == "banner":
            CATEGORIES[key]["banner_image"] = img_entry(rel, CATEGORIES[key]["name"], "banner")
            continue
        prod = PRODUCTS[sku]
        targets = list(prod["_variants"].keys()) if key == "*" else [key]
        for t in targets:
            v = prod["_variants"][t]
            alt = prod["name"] + (" - " + ", ".join(str(x) for x in v["attributes"].values()) if v["attributes"] else "")
            v["images"].append(img_entry(rel, alt, role))

    # Finalise products
    out_products = []
    for sku, prod in PRODUCTS.items():
        variants = list(prod.pop("_variants").values())
        prod.pop("_lifestyle")
        base_price = prod.pop("base_price", None)
        if not any(v["images"] for v in variants):
            report["products_without_images"].append({"sku": sku, "name": prod["name"],
                                                      "price": base_price or [v["price"] for v in variants]})
            continue
        for v in variants:                       # primary image = first studio shot, else first image
            v["images"].sort(key=lambda e: e["role"] != "product")
            for i, e in enumerate(v["images"]):
                e["position"] = i + 1
                e["is_primary"] = i == 0
            v["price"] = OrderedDict(mrp=v["price"], currency=CURRENCY)
            v["in_stock"] = True
        # de-duplicated product gallery (union of variant images, studio first)
        gallery, seen = [], set()
        for v in variants:
            for e in v["images"]:
                if e["source_file"] not in seen:
                    seen.add(e["source_file"])
                    gallery.append(OrderedDict((k, e[k]) for k in ("url", "role", "alt", "renditions", "source_file")))
        gallery.sort(key=lambda e: e["role"] != "product")
        prices = [v["price"]["mrp"] for v in variants]
        options = OrderedDict()
        for v in variants:
            for k, val in v["attributes"].items():
                options.setdefault(k, [])
                if val not in options[k]:
                    options[k].append(val)
        prod["price"] = OrderedDict(mrp=min(prices), currency=CURRENCY) if len(set(prices)) == 1 else None
        prod["price_range"] = OrderedDict(min=min(prices), max=max(prices), currency=CURRENCY)
        if prod["price"] is None:
            del prod["price"]
        prod["options"] = [{"name": k, "values": vals} for k, vals in options.items()]
        prod["primary_image"] = gallery[0]["url"]
        prod["images"] = gallery
        prod["variants"] = variants
        prod["status"] = "active"
        if prod.get("price_note") is None:
            prod.pop("price_note", None)
        out_products.append(prod)
        missing = [v["sku"] for v in variants if not v["images"]]
        if missing:
            report["review_notes"].append(f"{sku}: variants without own images: {missing}")

    generated_finish_count = apply_generated_finishes(out_products)

    for cid, cat in CATEGORIES.items():
        cat["product_count"] = sum(1 for p in out_products if p["category_id"] == cid)
        if cat["parent_id"] is None:
            cat["product_count"] = sum(1 for p in out_products
                                       if CATEGORIES[p["category_id"]]["parent_id"] == cid)
    categories = [c for c in CATEGORIES.values() if c["product_count"]]

    catalog = OrderedDict(
        catalog=OrderedDict(brand="KRIVETY", currency=CURRENCY, price_type="MRP (INR, inclusive as printed)",
                            generated=str(date.today()), image_base_path="ecommerce_catalog/",
                            image_renditions={n: {"max_edge_px": e, "format": "webp", "quality": q}
                                              for n, (e, q) in RENDITIONS.items()},
                            sources=["KRIVETY Catalog..pdf", "Krivety handle pics/*/WhatsApp Image *.jpeg (rate sheets)"],
                            counts=OrderedDict(categories=len(categories), products=len(out_products),
                                               variants=sum(len(p["variants"]) for p in out_products),
                                               images=len(rendered) + generated_finish_count)),
        categories=categories,
        products=out_products,
    )
    with open(os.path.join(OUT, "products.json"), "w") as fh:
        json.dump(catalog, fh, indent=2, ensure_ascii=False)

    # Flat CSV: one row per variant (handy for Shopify/WooCommerce importers)
    with open(os.path.join(OUT, "products.csv"), "w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["product_sku", "variant_sku", "product_name", "category", "category_path", "series",
                    "product_type", "finish", "size", "configuration", "mrp_inr", "primary_image",
                    "additional_images", "price_list_code"])
        for p in out_products:
            for v in p["variants"]:
                imgs = [e["url"] for e in v["images"]]
                a = v["attributes"]
                w.writerow([p["sku"], v["sku"], p["name"], p["category_id"], p["category_path"], p["series"],
                            p["product_type"], a.get("finish", ""), a.get("size", ""), a.get("configuration", ""),
                            v["price"]["mrp"], imgs[0] if imgs else "", "|".join(imgs[1:]),
                            p.get("price_list_code", "")])

    with open(os.path.join(OUT, "mapping_report.json"), "w") as fh:
        json.dump(report, fh, indent=2, ensure_ascii=False)
    print(json.dumps(catalog["catalog"]["counts"]))
    print("skipped", len(report["skipped"]), "duplicates", len(report["duplicates"]), "extras",
          len(report["extras"]), "unpriced", len(report["unpriced_images"]), "no-image products",
          len(report["products_without_images"]))


if __name__ == "__main__":
    main(skip_images="--skip-images" in sys.argv)
