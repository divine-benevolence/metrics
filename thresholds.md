---
title: Where to draw the line
tease: "ROC, precision against recall, and letting the costs decide"
dek: A model gives scores. You give the threshold. Some metrics judge the first, some the second, and it helps to know which.
hero: humps
quiz:
  - { q: "A model has a ROC AUC of 0.95 and still catches nothing at the threshold in use. How?", a: "AUC only looks at the order of the scores. If all scores lie between 0.01 and 0.2, the order may be excellent and a threshold of 0.5 catches nothing." }
  - { q: "Average precision is 0.10 on one dataset and 0.60 on another. Which model is better?", a: "Unknown. A coin scores the share of positives, so if that is 1% in the first and 50% in the second, the first model is ten times better than chance and the second barely better." }
  - { q: "On which data do you choose the threshold?", a: "On validation data, never on the test set. The threshold is a setting like any other, and choosing it on the test set makes the score too good." }
ten: |
  A goalkeeper has to decide how far to come out of the goal. Too far, and the ball goes over their head. Not far enough, and they cannot reach it. A good goalkeeper is good wherever they stand. But they still have to choose a place.

  With an AI model it is the same. One question is how good it is at telling things apart. Another is where you put the line between “yes” and “no”. You can have a very good model and a very silly line.
try: "Put ten objects in order from “surely not a toy” to “surely a toy”. Now draw a line with a string. Move it one object to the left, then one to the right. Which mistakes appear each time?"
src: [roc-fawcett, saito, mcdermott, davis, elkan, sklearn, roc-imbalance]
---
Bad apples score higher than good ones, on average. The two humps overlap, so any line lets some bad ones through and throws some good ones out. Moving the line trades one mistake for the other. Only a better model pushes the humps apart.

## Two curves

The **ROC curve** visits every threshold and plots recall against the share of good apples wasted. The area under it is a probability: how often a random positive scores above a random negative. For our crate it is 0.96<!--n:C.auc(y,s)=0.96-->. A coin gets 0.5.

The **precision–recall curve** visits the same thresholds and asks how clean the alarms are. Its area is called average precision. Here it is 0.78<!--n:C.ap(y,s)=0.78-->. A coin gets the share of positives, here 0.10.

<div class="lab" data-lab="curves"></div>

<details class="walk" id="walk-roc" data-walk="ml/roc"><summary>ROC and AUC: grade the ranking, not the threshold</summary></details>

## Which one for rare events?

The usual advice is: when positives are rare, use precision and recall, because ROC looks too rosy. In 2024 McDermott and colleagues examined that advice and found the usual argument for it wrong. Both curves are built from the same thresholds. They differ in which mistakes they weigh most: average precision cares mainly about the top of the list, ROC AUC about every wrong pair equally.

So choose by use:

- **Someone will work through the top of the list**, such as a fraud team with time for fifty cases a day. Use average precision, or precision at fifty.
- **You want to know how well two groups are separated**, wherever the line ends up, or you want to compare datasets with different shares of positives. Use ROC AUC.
- **The working point is fixed**, by law, by budget or by patience. Use neither. Report **recall at that precision**. On our crate, if nine alarms in ten must be right, the machine finds 4 of 10<!--n:Math.max(...C.curve(y,s).filter(q=>q.p>=.9).map(q=>q.tpr))=0.4-->.

## Let the bill decide

The default threshold of 0.5 is a habit. If you can price the mistakes, the line follows.

<div class="lab" data-lab="cost"></div>

With honest probabilities there is a rule you can do in your head. Act when the chance is above *false-alarm price ÷ (false-alarm price + miss price)*. If a miss costs nine times as much, act from 10% on. This needs scores that mean what they say, which is the next chapter.

<div class="callout caveat" markdown="1">
**Do not join the dots on a precision–recall curve.** Between two points, precision does not run in a straight line, and the trapezoid rule gives too much area. `average_precision_score` uses steps for this reason.
</div>

```python
from sklearn.metrics import roc_auc_score, average_precision_score, precision_recall_curve
y = [0, 0, 1, 0, 1, 0, 0, 1]
s = [.1, .3, .35, .4, .6, .2, .7, .9]
print(round(roc_auc_score(y, s), 3), round(average_precision_score(y, s), 3))
p, r, t = precision_recall_curve(y, s)
print("recall with precision of at least 0.75:", round(max(r[p >= .75]), 2))
```
```text
0.8 0.756
recall with precision of at least 0.75: 0.33
```

## Instruments for scores and thresholds

{% include plates.html g="thresholds" %}
