from PIL import Image
import numpy as np

# Load the transparent logo
img = Image.open("/home/agent/speakmind/public/logo-mask.png").convert("RGBA")
arr = np.array(img)
h, w = arr.shape[:2]

print(f"Logo size: {w}x{h}")

# Create DARK MODE version: logo pixels become gold/light
# Dark navy -> gold, light indigo -> white/light
out_dark = arr.copy()

for y in range(h):
    for x in range(w):
        if arr[y, x, 3] > 0:  # non-transparent pixel
            px = arr[y, x, :3]
            r, g, b = int(px[0]), int(px[1]), int(px[2])
            if r < 200 and b > 100:
                # Dark navy/indigo body -> gold
                out_dark[y, x, :3] = [196, 147, 63]  # #c4933f
            elif r > 200:
                # Light indigo -> near-white
                out_dark[y, x, :3] = [250, 248, 245]  # off-white
            else:
                # Mid-tones -> gold
                out_dark[y, x, :3] = [196, 147, 63]

result_dark = Image.fromarray(out_dark, "RGBA")
result_dark.save("/home/agent/speakmind/public/logo-dark.png")
print("Saved logo-dark.png (dark mode version)")

# Verify
arr2 = np.array(result_dark)
print(f"Non-transparent pixels: {(arr2[:,:,3]>0).sum()}")
