import os
import re
import json
import hashlib
import pymupdf
from PIL import Image
import io

BASE_REF = r"C:\Users\1286o\.gemini\antigravity\scratch\sommelier-on\reference"
OUT_ROOT = r"C:\Users\1286o\.gemini\antigravity\scratch\sommelier-on-v2"
MEDIA_WINES = os.path.join(OUT_ROOT, "public", "media", "wines")
MEDIA_PRODUCERS = os.path.join(OUT_ROOT, "public", "media", "producers")
MEDIA_REGIONS = os.path.join(OUT_ROOT, "public", "media", "regions")

for d in [MEDIA_WINES, MEDIA_PRODUCERS, MEDIA_REGIONS, os.path.join(OUT_ROOT, "scripts")]:
    os.makedirs(d, exist_ok=True)


def save_image_webp(doc, xref, out_path, max_w=720, max_h=900, quality=82):
    pix = pymupdf.Pixmap(doc, xref)
    if pix.n - pix.alpha >= 4:  # CMYK
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    mode = "RGBA" if pix.alpha else "RGB"
    img = Image.frombytes(mode, [pix.width, pix.height], pix.samples)
    if img.width > max_w or img.height > max_h:
        img.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
    img.save(out_path, "WEBP", quality=quality, method=4)
    return img.width, img.height


def clean_spaces(text: str) -> str:
    return re.sub(r"[ \t]+", " ", text).strip()


# ---------------------------------------------------------------------------
# 1. Extract Michelin / Iconic restaurant references (Pages 4-8 of CANNONAU.pdf)
# ---------------------------------------------------------------------------
doc_w = pymupdf.open(os.path.join(BASE_REF, "CANNONAU.pdf"))
doc_p = pymupdf.open(os.path.join(BASE_REF, "CANNONAU Producer.pdf"))

restaurants = []
current_rest = None
for pno in range(4, 9):
    lines = [l.strip() for l in doc_w[pno - 1].get_text("text").splitlines() if l.strip()]
    for ln in lines:
        if ln.lower().startswith("michelin starred") or ln.lower().startswith("iconic"):
            continue
        # Restaurant header looks like "PIAZZA D’UOMO (Italy, Alba, Piemonte)"
        m = re.match(r"^([A-Z0-9'’\-\s&./]+)\s*\(([^)]+)\)\s*$", ln)
        if m and ":" not in ln:
            current_rest = {
                "name": clean_spaces(m.group(1)),
                "location": clean_spaces(m.group(2)),
                "entries": [],
            }
            restaurants.append(current_rest)
        elif ":" in ln and current_rest is not None:
            prod, wines_str = ln.split(":", 1)
            current_rest["entries"].append({
                "producer": clean_spaces(prod),
                "wines": [clean_spaces(x) for x in wines_str.split(",") if clean_spaces(x)],
            })

# ---------------------------------------------------------------------------
# 2. Extract Wines + Bottle Photos from CANNONAU.pdf (Pages 9-62)
# ---------------------------------------------------------------------------
section_category = "sparkling"
wines_raw = []

for pno in range(9, len(doc_w) + 1):
    page = doc_w[pno - 1]
    raw_text = page.get_text("text")
    lines = [l.strip() for l in raw_text.splitlines() if l.strip()]
    joined_top = " ".join(lines[:3]).replace(" ", "").upper()

    # Section dividers
    if pno in [9, 17, 26, 42, 58]:
        if "SPARKLING" in joined_top:
            section_category = "sparkling"
        elif "WHITE" in joined_top:
            section_category = "white"
        elif "ORANGE" in joined_top:
            section_category = "orange"
        elif "RED" in joined_top or "ROSE" in joined_top:
            section_category = "red"
        elif "GRAPPA" in joined_top:
            section_category = "grappa"
        continue

    # Find bottle photo: tall image on left half (bbox.x0 < 360, height > 220, height >= width * 0.9)
    bottle_xref = None
    best_score = 0
    for info in page.get_image_info(xrefs=True):
        w_px, h_px = info["width"], info["height"]
        x0, y0, x1, y1 = info["bbox"]
        if x0 < 360 and h_px >= 200 and h_px >= w_px * 0.9:
            area = w_px * h_px
            if area > best_score:
                best_score = area
                bottle_xref = info["xref"]

    photo_url = ""
    if bottle_xref is not None:
        fname = f"wine_p{pno:02d}.webp"
        save_image_webp(doc_w, bottle_xref, os.path.join(MEDIA_WINES, fname), max_w=420, max_h=720)
        photo_url = f"/media/wines/{fname}"

    wines_raw.append({
        "page": pno,
        "category": section_category,
        "photo": photo_url,
        "lines": lines,
        "text": raw_text.strip(),
    })

# ---------------------------------------------------------------------------
# 3. Extract Regions + Producers + Photos from CANNONAU Producer.pdf
#    (Explicitly SKIP Page 9 — pricing/discount sheet!)
# ---------------------------------------------------------------------------
# Count image xref frequency across producer doc to ignore shared background/logo/map icons
xref_counts = {}
for pno in range(10, len(doc_p) + 1):
    seen_p = set()
    for info in doc_p[pno - 1].get_image_info(xrefs=True):
        seen_p.add(info["xref"])
    for xr in seen_p:
        xref_counts[xr] = xref_counts.get(xr, 0) + 1

REGION_PAGES = {
    10: "piemonte",
    14: "friuli_slovenia",
    22: "marche_abruzzo",
    25: "lombardia",
    31: "sardegna",
    34: "toscana",
    38: "emilia",
    41: "veneto",
    43: "champagne",
}

PRODUCER_PAGE_MAP = [
    ("ricci", "piemonte", [11, 12]),
    ("levi_romano", "piemonte", [13]),
    ("le_due_terre", "friuli_slovenia", [15]),
    ("bressan", "friuli_slovenia", [16, 17]),
    ("terpin", "friuli_slovenia", [18, 19]),
    ("klinec", "friuli_slovenia", [20, 21]),
    ("la_staffa", "marche_abruzzo", [23]),
    ("feudo_dugni", "marche_abruzzo", [24]),
    ("stefanago", "lombardia", [26, 27]),
    ("perego", "lombardia", [28, 29]),
    ("le_strie", "lombardia", [30]),
    ("sannas", "sardegna", [32]),
    ("serra", "sardegna", [33]),
    ("tenuta_lenzini", "toscana", [35]),
    ("tanganelli", "toscana", [36]),
    ("paradiso_di_cacuci", "toscana", [37]),
    ("quarticello", "emilia", [39]),
    ("la_tosa", "emilia", [40]),
    ("alla_costiera", "veneto", [42]),
    ("bouquin_dupont", "champagne", [44]),
]

regions_raw = []
for pno, reg_id in REGION_PAGES.items():
    page = doc_p[pno - 1]
    text = page.get_text("text").strip()
    # Pick best non-background hero photo on left/center
    hero_xref = None
    best_area = 0
    for info in page.get_image_info(xrefs=True):
        xr = info["xref"]
        if xref_counts.get(xr, 0) > 2:
            continue
        x0, y0, x1, y1 = info["bbox"]
        w_px, h_px = info["width"], info["height"]
        # Exclude full-page paper background (x0 <= 2 and x1 >= 1100)
        if x0 <= 2 and x1 >= 1000:
            continue
        if w_px >= 250 and h_px >= 200:
            area = w_px * h_px
            if area > best_area:
                best_area = area
                hero_xref = xr
    photo_url = ""
    if hero_xref is not None:
        fname = f"region_{reg_id}.webp"
        save_image_webp(doc_p, hero_xref, os.path.join(MEDIA_REGIONS, fname), max_w=960, max_h=720)
        photo_url = f"/media/regions/{fname}"
    regions_raw.append({
        "id": reg_id,
        "page": pno,
        "photo": photo_url,
        "text": text,
    })

producers_raw = []
for prod_id, reg_id, pages in PRODUCER_PAGE_MAP:
    combined_text = []
    photos = []
    seen_hashes = set()
    for pno in pages:
        page = doc_p[pno - 1]
        combined_text.append(page.get_text("text").strip())
        # Collect unique winery/portrait photos (left column x1 < 580, y0 > 180, avoid tall skinny bottle shots)
        candidates = []
        for info in page.get_image_info(xrefs=True):
            xr = info["xref"]
            if xref_counts.get(xr, 0) > 2:
                continue
            x0, y0, x1, y1 = info["bbox"]
            w_px, h_px = info["width"], info["height"]
            if x0 <= 2 and x1 >= 1000:
                continue
            # Left/story side photos or large vineyard photos
            if x1 < 590 and y0 > 150 and w_px >= 220 and h_px >= 180:
                ratio = h_px / max(w_px, 1)
                if ratio < 2.2:  # Exclude tall bottle cutouts
                    candidates.append((w_px * h_px, xr, x0, y0))
        candidates.sort(key=lambda c: (-c[0]))
        for _, xr, _, _ in candidates:
            if len(photos) >= 4:
                break
            pix = pymupdf.Pixmap(doc_p, xr)
            hsh = hashlib.md5(pix.samples[:4096]).hexdigest()
            if hsh in seen_hashes:
                continue
            seen_hashes.add(hsh)
            fname = f"{prod_id}_{len(photos)+1}.webp"
            save_image_webp(doc_p, xr, os.path.join(MEDIA_PRODUCERS, fname), max_w=800, max_h=650)
            photos.append(f"/media/producers/{fname}")

    producers_raw.append({
        "id": prod_id,
        "regionId": reg_id,
        "pages": pages,
        "photos": photos,
        "text": "\n\n---\n\n".join(combined_text),
    })

out_json = os.path.join(OUT_ROOT, "scripts", "extracted_cannonau.json")
with open(out_json, "w", encoding="utf-8") as f:
    json.dump({
        "restaurants": restaurants,
        "regions": regions_raw,
        "producers": producers_raw,
        "wines": wines_raw,
    }, f, ensure_ascii=False, indent=2)

print(f"DONE! Restaurants={len(restaurants)}, Regions={len(regions_raw)}, Producers={len(producers_raw)}, Wines={len(wines_raw)}")
print(f"Wine photos: {len(os.listdir(MEDIA_WINES))}")
print(f"Region photos: {len(os.listdir(MEDIA_REGIONS))}")
print(f"Producer photos: {len(os.listdir(MEDIA_PRODUCERS))}")
