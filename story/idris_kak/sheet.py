# python story/idris_kak/sheet.py <folder> <out.jpg> [cols]: contact sheet of the stills, time printed on each
import sys, glob, os
from PIL import Image, ImageDraw
d, out, cols = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 6
fs = sorted(glob.glob(d + "/*.jpg"), key=lambda f: float(os.path.basename(f)[:-4]))
w, h = 330, 587
im = Image.new("RGB", (cols * w, -(-len(fs) // cols) * h))
for i, f in enumerate(fs):
    p = Image.open(f).resize((w - 4, h - 4)); ImageDraw.Draw(p).text((8, 6), os.path.basename(f)[:-4], fill="white", stroke_width=3, stroke_fill="black", font_size=26)
    im.paste(p, (i % cols * w, i // cols * h))
im.save(out, quality=88)
