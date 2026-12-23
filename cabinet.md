---
title: The Instrument Cabinet
dek: Seventy-six metrics, one dial each. Press one to read its plate. Green on a dial marks a good reading, red a poor one.
wide: true
bodyclass: no-terms
scripts: [/assets/js/meters.js, /assets/js/cabinet.js]
src: [sklearn, torchmetrics, reloaded]
---
<div class="cab wide" id="cab"></div>

## How to read it

Every needle rests at a reading you might see from a decent model. It is there to show which way is better and how the scale runs. **It is not a pass mark.** What counts as good depends on your task, your data and what the best simple method gets.

Try typing “rare” or “order” in the box. The instruments that mention the word stay lit.

## What the shelves have in common

Three families cover most of the cabinet.

- **Counting overlap.** Precision, recall, F1, IoU, Dice, ROUGE and even BLEU all count what two sets share, then divide by something. The arguments are about what to divide by.
- **Averaging distance.** MAE, RMSE, PSNR, SQNR and relative error all take differences, combine them and put the result on some scale. The arguments are about how much a large difference should count.
- **Checking promises.** Brier score, log loss, ECE, coverage and perplexity all compare a stated chance with what happened.

Learn one from each family well and the others are variations.
