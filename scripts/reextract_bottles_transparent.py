import os
from collections import deque
import pymupdf
from PIL import Image, ImageFilter

PDF_PATH = r"C:\Users\1286o\.gemini\antigravity\scratch\sommelier-on\reference\CANNONAU.pdf"
OUT_DIR = r"C:\Users\1286o\.gemini\antigravity\scratch\sommelier-on-v2\public\media\wines"
os.makedirs(OUT_DIR, exist_ok=True)


def remove_solid_border_bg(img: Image.Image, tolerance: int = 34) -> Image.Image:
    """Flood-fill from all 4 edges to remove solid white/black/off-white background on the 7 non-SMask bottles."""
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    # Sample average color from 4 corners
    corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
    bg_r = sum(c[0] for c in corners) / 4
    bg_g = sum(c[1] for c in corners) / 4
    bg_b = sum(c[2] for c in corners) / 4

    def is_bg(r, g, b):
        return (
            abs(r - bg_r) <= tolerance
            and abs(g - bg_g) <= tolerance
            and abs(b - bg_b) <= tolerance
        )

    visited = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))

    while q:
        x, y = q.popleft()
        if visited[y][x]:
            continue
        visited[y][x] = True
        r, g, b, a = px[x, y]
        if is_bg(r, g, b):
            px[x, y] = (r, g, b, 0)
            if x > 0 and not visited[y][x - 1]:
                q.append((x - 1, y))
            if x + 1 < w and not visited[y][x + 1]:
                q.append((x + 1, y))
            if y > 0 and not visited[y - 1][x]:
                q.append((x, y - 1))
            if y + 1 < h and not visited[y + 1][x]:
                q.append((x, y + 1))

    # Slight smooth on alpha channel to eliminate jagged fringe
    r_ch, g_ch, b_ch, a_ch = rgba.split()
    a_ch = a_ch.filter(ImageFilter.SMOOTH)
    return Image.merge("RGBA", (r_ch, g_ch, b_ch, a_ch))


doc = pymupdf.open(PDF_PATH)
count_smask = 0
count_flood = 0

for pno in range(9, len(doc) + 1):
    if pno in [9, 17, 26, 42, 58]:
        continue
    page = doc[pno - 1]
    full_imgs = {im[0]: im[1] for im in page.get_images(full=True)}

    best = None
    best_area = 0
    for info in page.get_image_info(xrefs=True):
        w_px, h_px = info["width"], info["height"]
        x0 = info["bbox"][0]
        if x0 < 360 and h_px >= 200 and h_px >= w_px * 0.9:
            area = w_px * h_px
            if area > best_area:
                best_area = area
                best = info

    if not best:
        continue

    xref = best["xref"]
    smask = full_imgs.get(xref, 0)

    base_pix = pymupdf.Pixmap(doc, xref)
    if base_pix.n - base_pix.alpha >= 4:  # CMYK -> RGB
        base_pix = pymupdf.Pixmap(pymupdf.csRGB, base_pix)

    if smask > 0:
        mask_pix = pymupdf.Pixmap(doc, smask)
        # Drop existing alpha if any before attaching smask
        if base_pix.alpha:
            base_pix = pymupdf.Pixmap(base_pix, 0)
        combined = pymupdf.Pixmap(base_pix, mask_pix)
        img = Image.frombytes("RGBA", [combined.width, combined.height], combined.samples)
        count_smask += 1
    else:
        mode = "RGBA" if base_pix.alpha else "RGB"
        img = Image.frombytes(mode, [base_pix.width, base_pix.height], base_pix.samples)
        img = remove_solid_border_bg(img, tolerance=36)
        count_flood += 1

    # Trim transparent empty margins cleanly so all bottles stand evenly
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)

    # Resize to crisp high-DPI bottle height while preserving aspect ratio
    if img.height > 760 or img.width > 420:
        img.thumbnail((420, 760), Image.Resampling.LANCZOS)

    out_path = os.path.join(OUT_DIR, f"wine_p{pno:02d}.webp")
    img.save(out_path, "WEBP", quality=90, lossless=False, method=6)

print(f"Re-extracted transparent bottles! SMask={count_smask}, FloodFill={count_flood}, Total={count_smask + count_flood}")
