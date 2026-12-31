---
title: Boxes
tease: "IoU, average precision and its odd habits"
dek: A detector says what, where and how sure. One number has to judge all three, and it has some odd habits.
hero: apart
quiz:
  - { q: "A detector draws three good boxes round the same dog. How many are right?", a: "One. The surest is matched to the dog, and the other two count as false alarms. This is why detectors remove duplicates before they answer." }
  - { q: "AP50 is 0.75 and AP75 is 0.30. What is wrong with the detector?", a: "It finds things and draws them loosely. Work on the boxes, not on the classes." }
  - { q: "Why is IoU a poor training loss for boxes that do not touch?", a: "It is 0 for all of them, near or far, so it has no slope and gives no direction. GIoU, DIoU and CIoU add a term that does." }
ten: |
  Someone asks you to draw a frame round every cat in a photo. How good are your frames?

  First check each frame: does it fit the cat, or is half of it wall? If it fits well enough, it counts. Then check the photo: did you miss a cat? Did you frame a cushion? Did you frame the same cat twice? You get one mark for all of it, and frames you were very sure about count most.
try: "Cut a rectangle out of paper as a frame. Drop it on a picture so that it covers a face as well as possible. Estimate: how much of face and frame together is shared by both? More than half? That is the usual pass mark."
src: [coco, cocoapi, giou, diou, tide, hota, torchvision, voc]
---
## Overlap

**IoU** is the area two boxes share, divided by the area they cover together. It is 1 for a perfect fit and 0 if they do not touch. It is also stricter than it sounds. Two equal squares, shifted by a third of their width, have an IoU of 0.5<!--n:C.iou([0,0,3,3],[1,0,4,3])=0.5-->. Shift them the same amount both ways and it is 0.29<!--n:C.iou([0,0,3,3],[1,1,4,4])=0.29-->.

<div class="lab" data-lab="overlap"></div>

The relatives with extra letters exist for training. **GIoU** subtracts the empty space in the smallest box around both. **DIoU** subtracts the distance between centres. **CIoU** adds the shape. Report plain IoU, whatever you trained on.

<details class="walk" id="walk-iou" data-walk="vision/iou"><summary>IoU, GIoU, DIoU, CIoU: how well do two boxes agree?</summary></details>

## Average precision

The recipe for one class has four steps.

1. Sort all guesses, from all pictures, from the surest down.
2. For each, find the object it overlaps best and that is still free. Overlap high enough? Then it counts, and the object is taken. If not, it is a false alarm.
3. After each guess, note precision and recall. That draws a curve.
4. Take the area under it, after flattening every dip.

<div class="lab" data-lab="hunt"></div>

Average over the classes and you have **mAP**. The COCO benchmark also averages over ten overlap limits from 0.50 to 0.95, and calls the result simply AP. The older Pascal VOC contest used only 0.5. When a paper says “mAP”, look for which. **AP50** and **AP75** are the values at one limit.

<details class="walk" id="walk-ap" data-walk="vision/ap"><summary>Average precision: from ranked boxes to one number</summary></details>

## Odd habits

**Rare classes count in full.** A class with ten examples weighs as much as one with ten thousand. That is intended, and it makes the average jumpy.

**Your threshold is not in it.** AP covers all confidence levels. Your product runs at one. Measure precision and recall there.

**Hundreds of junk boxes cost little.** Low-confidence guesses come at the end of the list, where they can only add recall. So benchmark settings keep boxes down to a confidence of 0.001, which would be unusable on a screen.

**It does not say why.** A missed cat, a loose box and a cat called a dog all lower AP. The TIDE toolkit fixes one kind of mistake at a time and reports how much AP each would give back.

**Small things are hard.** COCO calls an object small below 32 × 32 pixels, medium up to 96 × 96, large above. Look at all three. An average can hide that the distant pedestrians are missing.

## Following things

In video, finding is half the job. The other half is knowing that the player in this frame is the same as in the last. **HOTA** scores both and takes their geometric mean, so a tracker that finds everyone and mixes them up cannot hide. Read its two halves, DetA and AssA, separately.

```python
import torch
from torchvision.ops import box_iou, generalized_box_iou
cat = torch.tensor([[10., 30, 90, 110]])
guess = torch.tensor([[60., 50, 140, 130], [100, 50, 180, 130], [170, 90, 220, 140]])
print("IoU ", [round(v, 2) for v in box_iou(cat, guess)[0].tolist()])
print("GIoU", [round(v, 2) for v in generalized_box_iou(cat, guess)[0].tolist()])
```
```text
IoU  [0.16, 0.0, 0.0]
GIoU [0.01, -0.25, -0.61]
```

<details class="walk" id="walk-kalman" data-walk="vision/kalman"><summary>Kalman filter: guess where the box goes, then correct</summary></details>

## Instruments for boxes

{% include plates.html g="boxes" %}
