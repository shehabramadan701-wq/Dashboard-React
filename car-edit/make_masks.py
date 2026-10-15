"""Cut the car out of the 5 wide shots (photos 1-5) with GrabCut.

usage: python make_masks.py IMG_DIR MASK_DIR
Photo n is the file IMG_DIR/{n+1}.jpg (768x1376). BOXES are the car's bounding
boxes in those source pixels; adjust them for a new set of photos.
"""
import os, sys, cv2, numpy as np

IMG_DIR, MASK_DIR = sys.argv[1], sys.argv[2]
os.makedirs(MASK_DIR, exist_ok=True)
BOXES = {1: (55, 585, 710, 890), 2: (105, 465, 665, 830), 3: (110, 465, 665, 825),
         4: (35, 575, 735, 805), 5: (120, 475, 767, 920)}

for n, (x0, y0, x1, y1) in BOXES.items():
    im = cv2.imread(os.path.join(IMG_DIR, f'{n + 1}.jpg'))
    m = np.zeros(im.shape[:2], np.uint8)
    bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(im, m, (x0, y0, x1 - x0, y1 - y0), bg, fg, 8, cv2.GC_INIT_WITH_RECT)
    a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
    k, lab, st, _ = cv2.connectedComponentsWithStats(a)
    if k > 1:  # keep the largest blob
        a = np.where(lab == 1 + np.argmax(st[1:, 4]), 255, 0).astype(np.uint8)
    a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    cv2.imwrite(os.path.join(MASK_DIR, f'mask{n}.png'), a)
    print('mask', n)
