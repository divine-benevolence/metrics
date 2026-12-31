---
title: Shapes
tease: "The area says yes, the edge says no"
dek: When the answer is an outline, you can judge the area or the edge. They disagree exactly when it matters.
hero: same
quiz:
  - { q: "Model A has a Dice of 0.90, model B an IoU of 0.85. Which is better?", a: "B, for a single shape. IoU 0.85 equals a Dice of 0.92. Convert with Dice = 2·IoU / (1 + IoU)." }
  - { q: "Background is 98% of the picture. What does a pixel accuracy of 0.98 tell you?", a: "Possibly nothing: labelling everything as background scores the same." }
  - { q: "Which metric would you use for a robot surgeon that must not cross the edge of a tumour?", a: "One for the edge, such as the 95th percentile of the Hausdorff distance or surface Dice with a tolerance set by a surgeon, next to Dice." }
ten: |
  You colour in a picture. There are two ways to check how well you did it. Look at how much of the shape has colour. Or look at the edge: did you go over the line?

  You can colour nearly everything and still scribble far over the line in one place. You can stay perfectly inside the line and leave a white hole in the middle. A good check looks at both.
try: "Trace a leaf, then try to draw the same outline next to it from memory. Cut out both and lay them on top of each other. Is the area about the same? Where is the edge farthest off?"
src: [reloaded, pitfalls, pq, boundaryiou, hausdorff, surface-dice, monai, jaccard]
---
All three shapes above have a Dice score of 0.90. One has a hole, one is slightly small all round, one has a bulge. If you are measuring how much forest is left, they are about equally good. If you are planning an operation, they are not.

## Area

**IoU** and **Dice** both count shared pixels. IoU divides by everything covered. Dice doubles the shared part and divides by the sum of both sizes. Dice is always the higher of the two, except at 0 and 1, where they meet. On a single shape they always agree on which answer is better. Dice is the F1 score of the pixels, under another name.

**Pixel accuracy** counts the background too, so it is generous to anything small.

<div class="lab" data-lab="shape"></div>

<details class="walk" id="walk-segmetrics" data-walk="vision/segmetrics"><summary>Dice, IoU and mIoU: grading a mask</summary></details>

## Edge

**Boundary F1** walks along both outlines and asks how much of each lies within a small distance of the other. You choose that distance. Two experts who trace the same organ differ by a pixel or two, so that is a sensible tolerance. In medicine nearly the same idea is called surface Dice or NSD.

**Hausdorff distance** reports the single worst place. That is what you want when one bulge can do harm, and it is why one stray pixel ruins it. The usual compromise is the 95th percentile, written HD95.

## How to average

Two choices change the number more than most model improvements.

**By picture or by dataset?** Average the IoU of each picture and a small object counts as much as a large one. Add up all pixels first and the large ones decide. In semantic segmentation, mIoU usually adds up over the whole dataset and then averages over classes. In medicine, Dice is usually averaged over patients.

**What about pictures with nothing in them?** If the organ is absent and the model says so, the score is 0 divided by 0. Some code calls that 1, some 0, some leaves it out. With many empty pictures this decides the result. Say what you did.

## Every object by name

**Semantic** segmentation labels pixels: these are sheep. **Instance** segmentation separates them: this is sheep four. For instances use AP with mask overlap in place of box overlap. **Panoptic quality** does both at once, as a product: how well the matched objects are drawn, times how well objects were found. A match needs an IoU above 0.5, and since shapes may not overlap each other, only one can qualify.

```python
import numpy as np
from sklearn.metrics import f1_score, jaccard_score
a = np.zeros((40, 40), int); a[10:30, 10:30] = 1
b = np.zeros((40, 40), int); b[12:32, 10:30] = 1      # the same square, two pixels down
iou, dice = jaccard_score(a.ravel(), b.ravel()), f1_score(a.ravel(), b.ravel())
print(f"IoU {iou:.3f}  Dice {dice:.3f}  2*IoU/(1+IoU) {2*iou/(1+iou):.3f}  accuracy {(a == b).mean():.3f}")
```
```text
IoU 0.818  Dice 0.900  2*IoU/(1+IoU) 0.900  accuracy 0.950
```

## Instruments for shapes

{% include plates.html g="masks" %}
