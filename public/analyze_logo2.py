from PIL import Image
import numpy as np

img = Image.open("/home/agent/speakmind/public/logo-mask.png")
arr = np.array(img)
h, w = arr.shape[:2]

# Find the gap area in the top of the circle (around y=0-35)
print("Top gap analysis (where the D opens):")
for y in range(0, 40, 2):
    row = arr[y, 200:350]  # right-center of left mark
    non_transparent = [(x+200, tuple(row[x,:3])) for x in range(len(row)) if row[x,3] > 0]
    if non_transparent:
        dark = [(x, c) for x, c in non_transparent if c[2] > 100 and c[0] < 200]
        print(f"y={y}: {len(dark)} dark pixels from x={[x for x,_ in dark[:5]]} to x={[x for x,_ in dark[-5:]]}")

print("\nCenter hole analysis (y=70-110, x=100-160):")
for y in range(70, 110, 5):
    row = arr[y, 90:170]
    non_trans = [(x+90, tuple(row[x,:3])) for x in range(len(row)) if row[x,3] > 0]
    dark = [(x, c) for x, c in non_trans if c[2] > 100 and c[0] < 200]
    light = [(x, c) for x, c in non_trans if c[2] < 200 and c[0] > 200]
    print(f"y={y}: {len(dark)} dark, {len(light)} light")
    if light:
        print(f"  light: {[c for _,c in light[:3]]}")
