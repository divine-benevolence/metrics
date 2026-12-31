---
title: How sure is it?
tease: "Whether 70% comes true seven times in ten"
dek: "“Seventy per cent” should come true seven times in ten. Whether it does is a separate skill from being right."
hero: rain
quiz:
  - { q: "A weather service says “30% chance of rain” every single day, in a town where it rains on 30% of days. Is it calibrated? Is it useful?", a: "Perfectly calibrated, and useless. That is why ECE is never enough alone. The Brier score would show that it knows nothing about any particular day." }
  - { q: "You apply temperature scaling to a classifier. What happens to its accuracy?", a: "Nothing. All scores of an example are divided by the same number, so the largest stays the largest. Only the stated confidence changes." }
  - { q: "Your 90% ranges contain the truth 97% of the time. Good?", a: "Too cautious. The ranges are wider than they need to be. Aim for 90%, then make them narrow." }
ten: |
  Your friend says “I’m sure!” about everything. When they are right, fine. When they are wrong, they were just as sure. After a while, “I’m sure” means nothing.

  Another friend says “I think so, maybe seven out of ten”. You keep count. When they say seven out of ten, it is true about seven times in ten. That friend is worth listening to, even though they are not always right. You know what their words mean.
try: "Write down ten things that may happen tomorrow, each with a chance: 50, 70 or 90%. Tomorrow evening, look at the 90% ones. Did nearly all of them happen? Most people find that they are too sure of themselves."
src: [brier, gneiting-raftery, guo, naeini, smoothece, flawedece, conformal, dawid, sklearn]
---
A forecaster is **calibrated** if things happen as often as it says. Both forecasters above said 70% ten times. One can be trusted with your picnic.

## Loud and shy

<div class="lab" data-lab="honest"></div>

The chart is a **reliability diagram**. Group the forecasts by what they said, and see how often it came true. On the diagonal, words and facts agree. **ECE** is the average gap, weighted by how many forecasts are in each group.

The machine in our crate has an ECE of 0.19<!--n:C.ece(y,s)=0.19-->, which is bad. It sorts apples very well and states nonsense. In 2017 Guo and colleagues found the same in the deep image classifiers of the time: more accurate than older networks, and more overconfident.

The repair is cheap. **Temperature scaling** divides all scores by one number, chosen on held-out data. It cannot change the order, so accuracy and AUC stay as they were.

<details class="walk" id="walk-ece" data-walk="ml/ece"><summary>Calibration: does 80 % mean 80 %?</summary></details>

## Scores that reward honesty

Suppose you are paid by your score. Should you say what you believe?

<div class="lab" data-lab="proper"></div>

A score is **proper** if your best strategy is to say what you think. The **Brier score** and **log loss** are proper. They differ in temper. If you say 1% and it happens, Brier charges you 0.98<!--n:.99**2=0.98-->, close to its maximum of 1. Log loss charges 4.6<!--n:-Math.log(.01)=4.6-->, and it has no maximum: say 0% and be wrong, and the charge is infinite.

The Brier score can be split into three parts: how far the stated chances are from the facts, how much the forecasts differ from day to day in a useful way, and how unpredictable the thing is anyway. You control the first two. The third is the weather.

## The trouble with bins

ECE looks like a physical measurement. It is an estimate, and a biased one.

<div class="lab" data-lab="bins"></div>

An honest forecaster with 200 forecasts in 15 bins gets an ECE of about 0.09<!--n:V.eceNull(200,15)=0.09-->. With 10,000 it is about 0.01<!--n:V.eceNull(10000,15)=0.01-->. A published ECE of 0.03 on a small test set may be no error at all. Bin edges add their own noise: move one and the score jumps. **Smooth ECE** replaces bins by a sliding average and removes the jump.

## Ranges and sets

For numbers, the promise is a range: “between 40 and 55 minutes, 90% sure”. Check its **coverage**, the share of cases where the truth was inside. And check the width, because “between zero and a year” is always right.

**Conformal prediction** makes ranges with a guarantee. Hold back some data, look how large the model’s errors are there, and widen each answer accordingly. If the new cases come from the same source, the coverage is right, whatever the model is. It is right on average, not for each group: 90% overall may hide 60% for one hospital.

<div class="callout note" markdown="1">
**Language models too.** Ask a model how sure it is and you can draw the same diagram from its answers. The chance of a word and the chance of a fact are different things, though. A sentence can be unlikely because it could have been phrased in fifty other ways.
</div>

```python
import numpy as np
from sklearn.metrics import brier_score_loss, log_loss
rng = np.random.default_rng(0)
p = rng.uniform(size=5000)
y = rng.uniform(size=5000) < p              # events happen as often as stated
bold = p**3 / (p**3 + (1 - p)**3)           # the same forecaster, shouting
for name, q in [("honest", p), ("bold", bold)]:
    print(f"{name:7s} Brier {brier_score_loss(y, q):.3f}  log loss {log_loss(y, q):.3f}")
```
```text
honest  Brier 0.165  log loss 0.496
bold    Brier 0.190  log loss 0.701
```

## Instruments for stated chances

{% include plates.html g="calibration" %}
