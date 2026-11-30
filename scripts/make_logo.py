"""Builds transparent logo variants from the original Facebook profile image.
Requires: pip install pillow numpy scipy
Run from project root: python scripts/make_logo.py
"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
from scipy import ndimage

SRC = "public/assets/logo/logo-original.jpg"
OUT = "public/assets/logo/"
im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(np.int16)
near_white = (a.min(axis=2) > 232)
# Background = near-white pixels connected to the image border
lab, n = ndimage.label(near_white)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
# Soft edge: pixels next to background get partial alpha by darkness
alpha = np.where(bg, 0, 255).astype(np.float32)
edge = ndimage.binary_dilation(bg, iterations=2) & ~bg
dark = 255 - a.min(axis=2).astype(np.float32)           # 0 white .. 255 dark
alpha[edge] = np.clip(dark[edge] * 2.2, 0, 255)
alpha_img = Image.fromarray(alpha.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
rgba = im.convert("RGBA"); rgba.putalpha(alpha_img)
bbox = rgba.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
print("bbox", bbox)
pad = 24
box = (max(bbox[0]-pad,0), max(bbox[1]-pad,0), min(bbox[2]+pad,im.width), min(bbox[3]+pad,im.height))
full = rgba.crop(box)
s = max(full.size); sq = Image.new("RGBA", (s, s), (0,0,0,0)); sq.paste(full, ((s-full.width)//2, (s-full.height)//2))
sq.resize((512,512), Image.LANCZOS).save(OUT+"logo-full-transparent-512.png", optimize=True)
sq.resize((128,128), Image.LANCZOS).save(OUT+"logo-full-transparent-128.png", optimize=True)

# Round badge only: circular mask around the rope ring, white corners become transparent.
# The ring spans x 216..1835 and starts at y 211 in the 2048px original.
cx = (bbox[0] + bbox[2]) / 2 if False else (216 + 1835) / 2
r = (1835 - 216) / 2 + 6
cy = 211 + (1835 - 216) / 2
mask = Image.new("L", (im.width * 2, im.height * 2), 0)
ImageDraw.Draw(mask).ellipse([(cx - r) * 2, (cy - r) * 2, (cx + r) * 2, (cy + r) * 2], fill=255)
mask = mask.resize(im.size, Image.LANCZOS)
badge = im.convert("RGBA"); badge.putalpha(mask)
badge = badge.crop((int(cx - r), int(cy - r), int(cx + r) + 1, int(cy + r) + 1))
s = max(badge.size); sq = Image.new("RGBA", (s, s), (0, 0, 0, 0)); sq.paste(badge, ((s-badge.width)//2, (s-badge.height)//2))
sq.resize((512, 512), Image.LANCZOS).save(OUT + "logo.png", optimize=True)
sq.resize((128, 128), Image.LANCZOS).save(OUT + "logo-128.png", optimize=True)
# Favicons (public root)
for size in (32, 180, 192):
    sq.resize((size, size), Image.LANCZOS).save(f"public/favicon-{size}.png", optimize=True) if size != 180 else sq.resize((180,180), Image.LANCZOS).save("public/apple-touch-icon.png", optimize=True)
sq.resize((256, 256), Image.LANCZOS).save("public/favicon.ico", sizes=[(16,16),(32,32),(48,48),(64,64)])
print("done")

# WebP copies of the badge for the page itself (smaller than PNG)
sq.resize((128, 128), Image.LANCZOS).save(OUT + "logo-128.webp", quality=90)
sq.resize((512, 512), Image.LANCZOS).save(OUT + "logo-512.webp", quality=90)
