---
title: Real or luck?
tease: "Error bars, paired tests, and how many questions you need"
dek: Your new model scores 87.1 and the old one 86.4. Before you say “better”, find out what luck alone would do.
hero: forest
quiz:
  - { q: "Your test has 200 questions and the model gets 90% right. How wide is the 95% interval?", a: "About 4 points either way. The standard error is √(0.9 × 0.1 / 200) = 0.021, and twice that is 0.042." }
  - { q: "Two intervals overlap. Does that mean the models do not differ?", a: "No. If both answered the same questions, compare question by question. The paired test is much sharper, because hard questions are hard for both." }
  - { q: "Your 1,000 test questions come from 50 articles, 20 from each. How many independent questions do you have?", a: "Somewhere between 50 and 1,000. Questions on the same article succeed and fail together. Resample whole articles, or use clustered standard errors." }
ten: |
  You throw a coin ten times and get seven heads. Is it a magic coin? No. That happens quite often. You throw it a thousand times and get seven hundred heads. Now something is strange!

  Tests for AI work the same way. If you only ask a few questions, a model may do well by luck. The more questions you ask, the less luck matters. So when somebody says “mine is better”, ask: how many questions was that?
try: "Throw a coin ten times and count the heads. Do it five times over. Write down the highest and the lowest count. The coin never changed, so all of that difference is luck."
src: [wilson, errorbars, smalln, mcnemar, dietterich, efron, scipy]
---
Twenty tests of the same model, each with a hundred questions. The true skill is 86%, the red line. The dots are what you would have reported. The bars are 95% intervals, and about one in twenty of them misses the truth. In real life you see one row, not twenty, and no red line.

## How much luck?

<div class="lab" data-lab="again"></div>

For a score that is a share of right answers, the **standard error** is √(p(1 − p) / n). Twice that, either way, is a good 95% interval. With 100 questions and 86% it is 7 points<!--n:196*C.se(.86,100)=7-->. With 1,000 it is about 2<!--n:196*C.se(.86,1000)=2-->. To halve it, ask four times as many.

Near 0% or 100%, or with few questions, use the **Wilson interval**, which never leaves the scale. For 90 out of 100 it runs from 83% to 94%<!--n:C.wilson(90,100)[0]*100=83--><!--n:C.wilson(90,100)[1]*100=94-->.

For metrics without a formula, such as F1, AUC or NDCG, use the **bootstrap**. Draw as many items as you have, with replacement, and compute the score. Do that a thousand times. The middle 95% of the results is your interval. It needs five lines of code and no theory. With only a few dozen items it is too optimistic.

<details class="walk" id="walk-bootstrap" data-walk="ml/bootstrap"><summary>The bootstrap: how sure is this number?</summary></details>

## Same questions, better test

If both models answered the same questions, most of the luck cancels out. Questions that both got right, or both got wrong, say nothing about which is better. Only the rest count.

<div class="lab" data-lab="pair"></div>

With the starting values, A scores 82.4% and B 85.4%. Seen as two separate scores, that is nothing: luck alone explains up to 4.6 points. But of the 39 questions that split them, 27 went to B. Between equal models, so uneven a split comes up about 2% of the time<!--n:C.mcnemar(12,27)*100=2-->.

This is **McNemar’s test**. For scores that are not just right or wrong, take the difference for each question and put an interval round the average difference.

## Four sources of luck

- **Which questions** were in the test. The intervals above cover this one, and only this one.
- **The training run.** Another seed gives another model. If you claim that a *method* is better, train several times.
- **The answer.** A language model that samples can answer the same question differently. Ask several times, average for each question, then compute the interval over questions.
- **The judge**, if a person or a model does the marking.

<div class="callout caveat" markdown="1">
**Significant is not the same as important.** With a million questions, a gain of 0.05 points is real. It may still not be worth the electricity. Decide beforehand which difference would matter.
</div>

```python
import numpy as np
from scipy.stats import binomtest
from sklearn.metrics import f1_score
lo, hi = binomtest(90, 100).proportion_ci(method="wilson")
print(f"90 of 100: {lo:.3f} to {hi:.3f}")
print("12 against 27: p =", round(binomtest(12, 39).pvalue, 3))
y = np.array([1]*10 + [0]*90); h = np.array([1]*8 + [0]*2 + [1]*8 + [0]*82)
rng = np.random.default_rng(0)
f = [f1_score(y[i], h[i]) for i in rng.integers(0, 100, (2000, 100))]
print("F1", round(f1_score(y, h), 2), "bootstrap 95%:", np.percentile(f, [2.5, 97.5]).round(2))
```
```text
90 of 100: 0.826 to 0.945
12 against 27: p = 0.024
F1 0.62 bootstrap 95%: [0.35 0.8 ]
```

With only ten rotten apples, the F1 of our famous crate is hardly known at all.

## Instruments for your own doubts

{% include plates.html g="doubt" %}
