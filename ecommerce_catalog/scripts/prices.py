# Transcribed price data (MRP, INR)
# Bath-accessory series: from KRIVETY Catalog PDF (pages 5-19)
STD_ITEMS = {  # suffix -> (item name, slug key)
    101: "Soap Dish", 102: "Tumbler Holder", 103: "Napkin Ring", 104: "Double Soap Dish",
    105: "Soap Dish with Tumbler Holder", 106: "Toilet Paper Holder",
    107: "Liquid Soap Dispenser with Holder", 108: "Towel Bar", 109: "Robe Hook", 110: "Towel Rack",
}
SERIES = {
    # name: (code prefix, pdf page, [prices 101..110], set price)
    "Luxe 304": ("LUX", 6, [730, 1020, 900, 1180, 1470, 990, 1120, 1050, 500, 3900], ("5 Pcs Set", 4330)),
    "Nova":     ("NOV", 8, [415, 490, 465, 720, 795, 765, 740, 690, 240, 2175], ("5 Pcs Set", 2450)),
    "Elite":    ("EL", 9, [600, 600, 510, 825, 825, 765, 795, 750, 240, 2200], ("5 Pcs Set", 2850)),
    "Matrix":   ("MTR", 10, [385, 460, 430, 690, 765, 750, 720, 660, 225, 1950], ("5 Pcs Set", 2300)),
    "Flux":     ("FLX", 11, [420, 500, 465, 720, 800, 760, 750, 780, 240, 2200], ("5 Pcs Set", 2500)),
    "Imperia":  ("IMP", 12, [405, 480, 435, 690, 770, 770, 740, 690, 240, 2550], ("5 Pcs Set", 2370)),
    "Aura":     ("AUR", 13, [420, 500, 465, 720, 800, 760, 750, 780, 240, 2580], ("5 Pcs Set", 2500)),
    "Lyra":     ("LYR", 14, [300, 375, 330, 600, 680, 750, 660, 600, 210, 1950], ("5 Pcs Set", 1950)),
    "Nexo":     ("NEX", 15, [380, 455, 430, 690, 770, 750, 720, 660, 225, 1950], ("5 Pcs Set", 2300)),
}
VERTEX = [  # code, name, price
    ("VER-101", "Soap Dish", 1050), ("VER-102", "Tumbler Holder", 1150), ("VER-103", "Napkin Ring", 1150),
    ("VER-104", "3 in 1 Holder", 2600), ("VER-105", "Liquid Soap Dispenser with Holder", 1150),
    ("VER-106", "Dispenser & Tumbler Holder", 1550), ("VER-107", "Towel Bar", 3000),
    ("VER-108", "Double Soap Dish", 1900),  # PDF label truncated as "VER-10"
]
VERTEX_SET = ("4 Pcs Set", 6350)
KIA = [
    ("KA-101", "Double Soap Dish", 460), ("KA-102", "Soap Dish", 225), ("KA-103", "Soap Dispenser", 380),
    ("KA-104", "Soap Dish with Tumbler", 480), ("KA-105", "Soap Dish with Dispenser", 530),
]
SHELF_PLATE = [  # code, name, variants [(size label, price)]
    ("SPK-001", "Plate Shelf", [("12x5", 680), ("15x5", 750), ("18x5", 870)]),
    ("SPK-002", "Plate Shelf with Tumbler Holder", [("12x5", 750), ("15x5", 850), ("18x5", 950)]),
    ("SPK-003", "Plate Shelf 3 in 1 (Tumbler, Brush Holder & Towel Rod)", [("15x5", 950)]),
    ("SPK-004", "Plate Shelf 4 in 1", [("18x5 (Dispenser)", 1250), ("18x5 (Soap Dish)", 1150)]),
]
SHELF_LIGHT = [
    ("SLK-005", "Light Shelf", [("12x5", 680), ("15x5", 750), ("18x5", 870)]),
    ("SLK-006", "Light Shelf with Tumbler Holder", [("12x5", 750), ("15x5", 850), ("18x5", 950)]),
    ("SLK-007", "Light Shelf 3 in 1 (Tumbler, Brush Holder & Towel Rod)", [("15x5", 950)]),
    ("SLK-008", "Light Shelf 4 in 1", [("18x5 (Dispenser)", 1250), ("18x5 (Soap Dish)", 1150)]),
]

SHELF_TITAN = [
    ("STK-013", "Titan Rectangular Shelf", [("12x5", 750)]),
    ("STK-014", "Titan Shelf with Round Rails", [("15x5", 750)]),
    ("STK-016", "Titan Diamond Corner Shelf", [("12x12", 700), ("9x9", 550)]),
    ("STK-017", "Titan Folding Towel Rack 24\"", [("24\"", 1800)]),
    ("STK-018", "Titan Folding Towel Rod with Hooks 24\"", [("24\"", 700)]),
]
ECO = [  # PDF page 20 (images live in Catalog/Aura/Silver Rounded & Silver Square)
    ("EC-01", "Soap Dish (Round)", 130), ("EC-02", "Double Soap Dish (Round)", 240),
    ("EC-03", "Soap Dish with Brush Holder (Round)", 300), ("EC-04", "Soap Dish (Square)", 130),
    ("EC-05", "Double Soap Dish (Square)", 240), ("EC-06", "Soap Dish with Brush Holder (Square)", 300),
    ("EC-07", "Tumbler Holder", 200), ("EC-08", "Napkin Ring (Oval)", 240), ("EC-09", "Napkin Ring (Round)", 240),
    ("EC-10", "Napkin Ring (Triangle)", 240), ("EC-11", "Napkin Ring (Square)", 240), ("EC-12", "Wash Basin Rod", 450),
]

# Priced in the PDF but with no images anywhere in the folders (reported, not listed as products)
PRICED_NO_IMAGES = {
    "Urban 304 Series (UBN-101..110, 5 Pcs Set 4550)": [810, 1050, 1050, 1200, 1440, 1020, 1880, 1050, 600, 1250],
    "Essence 304 Series (ESS-101..110, 5 Pcs Set 4000)": [695, 900, 750, 990, 1200, 900, 840, 990, 540, 3300],
    "Shelf Classic Series SCK-009..012": "SCK-009 12x5 700/15x5 770/18x5 890; SCK-010 12x5 770/15x5 870/18x5 970; SCK-011 15x5 999; SCK-012 15x5 950",
    "Shelf Titan STK-015 (quarter-round corner)": "12x12 700 / 9x9 550",
    "Towerbolt Xylo / Super Marble, Xylo Baby Latch": "PDF page 19 tables",
    "Khuti (hook rails)": "130-220 per hook",
    "Water Drainer": "200-360",
    "SS Chopping Board CH-01/CH-02": "350-630",
}

# Door hardware: from handwritten rate sheets (WhatsApp images in "Krivety handle pics")
# K-1xx price code -> K-10xx image (Hundred series maps to Thousand series)
IN = ['4"', '8"', '12"', '18"', '24"', '36"']
HANDLE = {  # code: list of prices aligned to IN (None = size not offered), optional extra finish rows
    "K-101": [258, 392, 562, 798, 1150, 1780],
    "K-103": [268, 404, 580, 830, 1187, 1837],
    "K-104": [237, 356, 507, 722, 1044, 1625],
    "K-105": [262, 395, 565, 807, 1157, 1798],
    "K-106": [222, 334, 474, 668, 975, 1495],
    "K-107": [219, 328, 468, 662, 963, 1504],
    "K-108": [259, 389, 559, 798, 1144, 1780],
    "K-109": [398, 616, 919, 1071, 1469, 2170],
    "K-111": [234, 350, 498, 707, 1029, 1600],
    "K-112": [277, 419, 598, 865, 1232, 1913],    # 12" corrected on sheet (601 -> 598)
    "K-114": [None, 486, 698, 1010, 1432, 2210],  # 12" corrected on sheet (701 -> 698)
    "K-115": [307, 413, 592, 847, 1211, 1880],
    "K-116": [None, 677, 828, 1162, 1484, 2080],  # row corrected on sheet
    "K-117": [None, 950, 1207, 1677, 2257, 3322],
    "K-118": [None, 489, 707, 1025, 1438, 2231],
    "K-119": [283, 431, 616, 889, 1272, 1964],
    "K-121": [None, 580, 840, 1228, 1726, 2655],
    "K-122": [600, 962, 1313, 1828, 2454, 3700],
    "K-123": [395, 528, 719, 1062, 1544, 2377],
    "K-124": [328, 486, 677, 919, 1317, 1837],
    "K-125": [463, 658, 972, 1393, None, None],   # 12" corrected on sheet -> 972
    "K-126": [483, 755, 1100, 1583, 2179, 3348],
}
HANDLE_FINISH_EXTRA = {"K-108": {"Silk": [277, 422, 607, 871, 1244, 1928]}}

CONCEALED_SIZES = ["96mm", "160mm", "256mm", "416mm", "576mm", "864mm"]
CONCEALED = {
    "K-301": [283, 389, 555, 746, 1036, 1665],
    "K-302": [360, 503, 726, 1055, 1393, 2188],
    "K-303": [272, 369, 526, 740, 965, 1550],
}
MM = ["200mm", "300mm", "450mm", "600mm", "900mm"]
MAIN_DOOR = {  # code: {finish: prices aligned to MM}
    "K-401": {"Standard": [2485, 2900, 3572, 4200, 5658], "PVD Black": [2572, 3043, 3743, 4458, 6000]},
    "K-402": {"Standard": [2486, 2972, 3772, 4543, None]},
    "K-405": {"Black": [1986, 2272, 2800, 3300, None], "Antique Brass Gold": [2115, 2458, 3029, 3586, None],
              "PVD": [2300, 2715, 3343, 3958, None]},
    "K-406": {"Standard": [2572, 2915, 3572, None, None]},
    "K-411": {"Standard": [2429, 2800, 3429, 4172, None]},
    "K-414": {"Standard": [2843, 3100, 3386, 3815, None]},
    "K-415": {"Standard": [None, 2400, 2972, 3543, None]},
    "K-416": {"Standard": [1829, 2143, 2572, None, None]},
    "K-417": {"Standard": [1800, 2186, 2458, 3115, None]},
}
# Knobs: K-501..K-504 listed by colour; K-505..K-509 "same rate"
KNOB_FINISHES = {"Black": 215, "Green": 215, "Antique Brass Gold": 220, "PVD": 240}
KNOBS = ["K-501", "K-502", "K-503", "K-504", "K-505", "K-506", "K-507", "K-508", "K-509"]
# Profile handles K-201..K-204 have prices (6"-48") but no images in any folder -> reported, not listed
PROFILE_SIZES = ['6"', '8"', '10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '30"', '36"', '48"']
PROFILE_PRICES = [128, 170, 212, 255, 297, 340, 382, 425, 466, 510, 637, 818, 1091]
