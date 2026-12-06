from PIL import Image

src = Image.open("reviews-taobao-sheet.jpg").convert("RGB")


def cell(r, c):
    cw, ch = src.width / 5, src.height / 4
    x0, y0 = int(round(c * cw)), int(round(r * ch))
    return src.crop((x0, y0, x0 + 231, y0 + 172))


# candidate: dog's face + green bowl only, no packaging band
d = cell(0, 0)
d.crop((0, 46, 152, 172)).resize((152 * 4, 126 * 4), Image.LANCZOS).save("cand-R01a.png")
d.crop((52, 60, 231, 172)).resize((179 * 4, 112 * 4), Image.LANCZOS).save("cand-R01b.png")

r3 = cell(0, 2)
r3.rotate(-90, expand=True).save("cand-R03-ccw.png")
r3.rotate(90, expand=True).save("cand-R03-cw.png")
print("ok")
