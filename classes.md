---
title: Yes or no
tease: "Four piles, and why a rare thing spoils a good test"
dek: Spam or not. Ill or healthy. Rotten or good. Four counts hold everything, and every metric here is a different way of reading them.
hero: piles
quiz:
  - { q: "A smoke alarm goes off every time you make toast, and has never missed a fire. Precision and recall?", a: "Recall is 1, precision is poor. You tolerate it because a missed fire costs far more than a spoiled breakfast." }
  - { q: "Why is F1 the harmonic mean and not the ordinary one?", a: "The ordinary mean of precision 1.0 and recall 0.02 is 0.51, which looks passable. The harmonic mean is 0.04. It stays close to the weaker of the two." }
  - { q: "Someone doubles the number of healthy people in a test set. Which changes: recall, specificity or precision?", a: "Precision. The number of false alarms doubles while the number of found patients stays the same. Recall and specificity are each measured inside one group, so they do not move." }
ten: |
  You are looking for four-leaf clovers. You pick some that you think have four leaves. Afterwards you count.

  “How many of the ones I picked really have four leaves?” tells you whether you were careful. “How many of all the four-leaf clovers in the field did I pick?” tells you whether you looked everywhere. You can be great at one and terrible at the other. If you pick the whole field, you will certainly have them all, and a very big heap of grass.
try: "Hide ten buttons in a bowl of dried beans. With your eyes shut, take out what you think are buttons for thirty seconds. Work out both marks. Then try again and be much more careful. Which mark went up, and which went down?"
src: [sklearn, mccmetrics, mcc-roc, cohen, kappa-paradox, opitz, reloaded]
---
The machine from the Big Picture throws out sixteen of a hundred apples. Eight are rotten, eight are good. Two rotten ones slip through. Those four numbers are the **confusion matrix**.

## Four piles

<div class="lab" data-lab="crate"></div>

**Precision** divides the right alarms by all alarms: 8 of 16<!--n:C.prec(at(.5))=0.5-->. **Recall** divides them by everything that should have been found: 8 of 10<!--n:C.rec(at(.5))=0.8-->. Pull the line down and recall rises while precision falls. Pull it up and the reverse happens.

**F1** combines the two, here 0.62<!--n:C.fbeta(at(.5))=0.62-->. It treats a miss and a false alarm as equally bad. If they are not, **Fβ** lets you say so: F2 counts recall as twice as important. F1 also ignores the fourth pile completely. It does not know how many good apples were left alone.

**MCC** uses all four piles. It is the correlation between what the machine said and what was true, from −1 to 1. It is high only if all four piles look right, which makes it a good choice when you must give one number.

## The trap of the rare thing

Accuracy is 0.90<!--n:C.acc(at(.5))=0.90-->, and so is the accuracy of a machine that does nothing<!--n:C.acc(at(2))=0.90-->. That is the well-known half of the trap. The other half is less known, and catches doctors as well as engineers.

<div class="lab" data-lab="rare"></div>

With the starting values, the test finds 90% of ill people and clears 95% of healthy ones. That sounds reliable. Yet only 9 of 59 positive results<!--n:9/59*100=15--> belong to an ill person, about 15%. Healthy people are so many that even a small share of them outnumbers the ill.

So **precision measured on a balanced test set is fiction** if the real world is not balanced. Test on the real mix, or recompute with the real share.

<details class="walk" id="walk-confusion" data-walk="ml/confusion"><summary>From four counts to every classification score</summary></details>

## More than two classes

With several classes you get one precision and one recall for each, and then have to average. The way you average matters more than which metric you chose.

<div class="lab" data-lab="average"></div>

**Macro** gives each class one vote. **Micro** gives each item one vote. **Weighted** gives each class as many votes as it has items. Choose macro if the rare classes matter to you. There are even two definitions of macro F1 in use, the average of the F1 scores and the F1 of the averages, and they can disagree. scikit-learn uses the first.

## Two people, one label

Before you trust the machine, check the labels. Give two people the same items and measure their agreement. **Cohen’s kappa** subtracts the agreement you would expect if both answered at random with their own habits. If two experts reach only 0.6, a model with 0.95 against one of them has learnt that person’s habits.

```python
from sklearn.metrics import classification_report, matthews_corrcoef
y = [1]*10 + [0]*90                 # ten rotten apples, ninety good ones
h = [1]*8 + [0]*2 + [1]*8 + [0]*82  # what the machine said
print(classification_report(y, h, target_names=["good", "rotten"], digits=2))
print("MCC", round(matthews_corrcoef(y, h), 2))
```
```text
              precision    recall  f1-score   support

        good       0.98      0.91      0.94        90
      rotten       0.50      0.80      0.62        10

    accuracy                           0.90       100
   macro avg       0.74      0.86      0.78       100
weighted avg       0.93      0.90      0.91       100

MCC 0.58
```

## Instruments for yes or no

{% include plates.html g="classes" %}
