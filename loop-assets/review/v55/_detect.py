from PIL import Image
import numpy as np

im = Image.open("reviews-taobao-sheet.jpg").convert("RGB")
a = np.asarray(im).astype(int)
W, H = im.size
print("sheet", W, H)
cw, ch = W / 5, H / 4


def nonwhite(px):
    return px.sum(axis=-1) < 720


for r in range(4):
    for c in range(5):
        x0, y0 = int(c * cw), int(r * ch)
        cell = a[y0:y0 + int(ch), x0:x0 + int(cw)]
        mask = nonwhite(cell)
        rows = mask.mean(axis=1)
        end = None
        for y in range(30, mask.shape[0] - 8):
            if rows[y:y + 8].max() < 0.012:
                end = y
                break
        if end is None:
            end = mask.shape[0]
        cols = mask[:end].mean(axis=0)
        xs = np.where(cols > 0.012)[0]
        print(r + 1, c + 1, "y0", y0, "h", end, "x0", x0,
              "xs", (int(xs.min()), int(xs.max())) if len(xs) else None)
