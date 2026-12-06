from PIL import Image

im = Image.open("reviews-taobao-sheet.jpg").convert("RGB")
W, H = im.size
cw, ch = W / 5, H / 4

# cells used by R01..R11, in sheet order (row, col)
cells = [
    ("R01", 0, 0), ("R02", 0, 1), ("R03", 0, 2),
    ("R04", 0, 3), ("R05", 0, 4), ("R06", 1, 0),
    ("R07", 1, 1), ("R08", 1, 2), ("R09", 1, 3),
    ("R10", 1, 4), ("R11", 2, 0),
]
for name, r, c in cells:
    x0, y0 = int(round(c * cw)), int(round(r * ch))
    box = (x0, y0, x0 + 231, y0 + 172)
    crop = im.crop(box)
    crop.save(f"crop-{name}.png")
    print(name, box, crop.size)
