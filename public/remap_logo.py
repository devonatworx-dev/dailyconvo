from PIL import Image
import numpy as np

# Load the transparent logo
img = Image.open("/home/agent/speakmind/public/logo-mask.png").convert("RGBA")
arr = np.array(img)
h, w = arr.shape[:2]

print(f"Logo size: {w}x{h}")

# The logo pixels are all in the indigo/navy range
# Background is transparent
# Remap: the dark logo color -> our navy, keep transparency

# Create output array
out = arr.copy()

# For each non-transparent pixel, remap to brand navy
for y in range(h):
    for x in range(w):
        if arr[y, x, 3] > 0:  # non-transparent
            px = arr[y, x, :3]
            r, g, b = int(px[0]), int(px[1]), int(px[2])
            # Remap based on brightness:
            # - Dark parts (b > 100, r < 200): main logo body → navy
            # - Lighter parts (r > 200): lighter purple/indigo → gold
            if r < 200 and b > 100:
                # Dark navy/indigo → brand navy
                out[y, x, :3] = [15, 31, 61]  # #0f1f3d
            elif r > 200:
                # Light indigo → brand gold
                out[y, x, :3] = [196, 147, 63]  # #c4933f
            else:
                # Mid-tones → navy
                out[y, x, :3] = [15, 31, 61]

result = Image.fromarray(out, "RGBA")
result.save("/home/agent/speakmind/public/logo-new.png")
print("Saved logo-new.png")

# Also verify color distribution
unique_colors = {}
for y in range(h):
    for x in range(w):
        if arr[y, x, 3] > 0:
            c = tuple(arr[y, x, :3])
            unique_colors[c] = unique_colors.get(c, 0) + 1

print(f"\nOriginal colors found: {len(unique_colors)}")
for c, cnt in sorted(unique_colors.items(), key=lambda x: -x[1])[:10]:
    print(f"  #{'{0:02x}{1:02x}{2:02x}'.format(*c)}: {cnt}px")
