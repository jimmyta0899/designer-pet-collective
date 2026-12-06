from pathlib import Path

from PIL import Image, ImageFilter

SRC = Path("reviews-taobao-sheet.jpg")
OUT = Path(
    r"C:\Users\Administrator\WB\2026-11-30-17-38-00\site-source\public\reviews"
)
OUT.mkdir(parents=True, exist_ok=True)

sheet = Image.open(SRC).convert("RGB")
CW, CH = sheet.width / 5, sheet.height / 4


def cell(r, c, w=231, h=172):
    x0, y0 = int(round(c * CW)), int(round(r * CH))
    return sheet.crop((x0, y0, x0 + w, y0 + h))


def boost(im):
    # 231px contact-sheet crops: a light unsharp mask keeps them from
    # looking mushy when the grid renders them around 280px wide.
    return im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=90, threshold=3))


def save(im, name):
    im = boost(im)
    p = OUT / f"{name}.webp"
    im.save(p, "WEBP", quality=88, method=6)
    print(f"{p.name:38s} {im.width}x{im.height}  {p.stat().st_size // 1024} KB")


# R01 / R09 — dog at the green bowl. The sheet cell carries Chinese packaging
# text in its top band, so the crop starts below the boxes.
save(cell(0, 0).crop((0, 46, 152, 172)), "buyer-volcano-dog")
# R02 — black + green bowls on a mat.
save(cell(0, 1), "buyer-volcano-pair")
# R03 — unboxing, shot sideways on the sheet.
save(cell(0, 2).rotate(90, expand=True), "buyer-set-unboxing")
# R04 / R08 — multi-bowl corner with the buyer's own dispenser.
save(cell(0, 3), "buyer-set-corner")
# R05 — cat beside the feeding station.
save(cell(0, 4), "buyer-wind-cat")
# R06 — bowl lifted out of the stand.
save(cell(1, 0), "buyer-wind-hand")
# R07 — the same cat, sitting.
save(cell(1, 1), "buyer-wind-sitting")
# R10 — blue R sponge in hand.
save(cell(1, 4), "buyer-sponge-blue")
# R11 — tan R sponge at the sink.
save(cell(2, 0), "buyer-sponge-tan")
