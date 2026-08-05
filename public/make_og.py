#!/usr/bin/env python3
"""Generate a 1200x630 Open Graph banner for DailyConvo link previews."""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
CREAM = (249, 248, 245)
NAVY = (15, 31, 61)
GOLD = (196, 154, 62)

img = Image.new("RGB", (W, H), CREAM)
draw = ImageDraw.Draw(img)

# Left navy panel with the logo
panel_w = 470
draw.rectangle([0, 0, panel_w, H], fill=NAVY)

# Paste logo (square) centered in navy panel, scaled
logo = Image.open("logo.png").convert("RGBA")
# The logo already has a cream bg; recolor cream->navy so it blends into the panel
px = logo.load()
lw, lh = logo.size
for y in range(lh):
    for x in range(lw):
        r, g, b, a = px[x, y]
        # treat near-cream pixels as background -> make transparent
        if r > 235 and g > 232 and b > 225:
            px[x, y] = (0, 0, 0, 0)
# Crop off the bottom "DailyConvo" wordmark strip so only the DC circle mark shows
crop = logo.crop((0, 0, lw, int(lh * 0.80)))
cw, ch = crop.size
target = 380
nh = int(target * ch / cw)
logo_r = crop.resize((target, nh), Image.LANCZOS)
img.paste(logo_r, (panel_w // 2 - target // 2, H // 2 - nh // 2), logo_r)

# Right side text
def load_font(paths, size):
    for p in paths:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            continue
    return ImageFont.load_default()

serif = ["/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
         "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"]
sans = ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"]

f_brand = load_font(serif, 66)
f_tag = load_font(sans, 30)
f_sub = load_font(sans, 26)

tx = panel_w + 60
draw.text((tx, 175), "DailyConvo", font=f_brand, fill=NAVY)
# gold underline accent
bb = draw.textbbox((tx, 175), "DailyConvo", font=f_brand)
draw.rectangle([tx, bb[3] + 16, tx + 260, bb[3] + 22], fill=GOLD)

draw.text((tx, 285), "Executive Communication", font=f_tag, fill=(60, 60, 60))
draw.text((tx, 325), "Skills Coaching", font=f_tag, fill=(60, 60, 60))

# subtle sub line
draw.text((tx, 400), "A 30-day programme for clearer,", font=f_sub, fill=(110, 110, 110))
draw.text((tx, 435), "more confident communication.", font=f_sub, fill=(110, 110, 110))

img.save("og-image.png", "PNG")
print("Saved og-image.png", img.size)
