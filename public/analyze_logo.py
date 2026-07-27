from PIL import Image
import numpy as np
from collections import Counter

img = Image.open("/home/agent/speakmind/public/logo-mask.png")
arr = np.array(img)
h, w = arr.shape[:2]

dark_mask = (arr[:,:,2] > 100) & (arr[:,:,0] < 200)
dark_pixels = arr[dark_mask]
other = arr[~dark_mask & (arr[:,:,3] > 0)]

print("Dark border colors:")
dc = Counter([tuple(p[:3]) for p in dark_pixels])
for color, cnt in dc.most_common(8):
    print(f"  #{''.join(f'{v:02x}' for v in color)}  count={cnt}")

print("\nOther colors:")
lc = Counter([tuple(p[:3]) for p in other])
for color, cnt in lc.most_common(8):
    print(f"  #{''.join(f'{v:02x}' for v in color)}  count={cnt}")
