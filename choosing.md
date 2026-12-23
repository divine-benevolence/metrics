---
title: Choosing an instrument
tease: "Two questions narrow 76 instruments to three"
dek: A metric is a decision about what matters. Make it before you see the results.
hero: chain
scripts: [/assets/js/meters.js]
quiz:
  - { q: "Your fraud model has an accuracy of 99.8%. What do you ask first?", a: "How rare fraud is. If 0.2% of payments are fraudulent, a model that never raises an alarm has the same accuracy." }
  - { q: "Why report two or three metrics but choose the model by one?", a: "One number settles arguments and lets you compare automatically. The others are there to catch what it cannot see. If you select by several at once, you will be tempted to pick the one that likes your model." }
  - { q: "What is the difference between a loss and a metric?", a: "The loss is what training minimises, so it must have useful slopes. The metric is what you care about, and may be a plain count. They are often different, and then a falling loss does not guarantee a better metric." }
ten: |
  If you want to know whether a cake is good, you can weigh it, measure how tall it is, or taste it. All three give you an answer. Only one tells you what you wanted to know.

  People who build AI have the same problem. They have many ways of measuring, and it is easy to pick the one that is simple, or the one that makes their work look good. So decide what you want to know first. Then pick the way of measuring.
try: "Choose the best paper plane, with three planes and three different rules: the farthest, the longest in the air, the straightest. Write down who wins under each rule. Did the same plane win every time?"
src: [reloaded, pitfalls, strathern, sklearn]
---
A model does not have a quality. It has qualities, and a metric picks one, throws the rest away and hands you a number. That is useful: numbers can be compared, tracked and argued about. It is also where things go wrong, because the throwing away is easy to forget.

## Two questions

What comes out of your model? And which mistake hurts most? Those two narrow the cabinet down to a handful.

<div class="lab" data-lab="picker"></div>

## A checklist that takes five minutes

**1. Write down the decision.** Not “evaluate the classifier” but “decide whether to replace the manual check”. If no result would change what you do, you do not need the metric.

**2. Price the mistakes.** Which is worse, a miss or a false alarm? Ten times worse? Even a rough figure settles most debates between precision and recall.

**3. Score the stupid methods.** Always say no. Always predict the average. Repeat yesterday’s value. Return the most popular item. These are your **baselines**, and a metric that rates them highly is the wrong metric or the wrong dataset.

**4. Pick one number to choose by.** Then pick one or two more to watch over it. Set limits for those: “best recall, as long as precision stays above 0.9”.

**5. Look at the cases.** Fifty mistakes, read one by one, teach more than any second decimal.

**6. Say how sure you are.** Every score comes from a sample. [Chapter 12](doubt.md) has the arithmetic.

## When a measure becomes a target

Charles Goodhart was an economist who noticed that a statistic stops behaving once a government steers by it. The anthropologist Marilyn Strathern put it in the form everybody quotes: “When a measure becomes a target, it ceases to be a good measure.”

Training a model is steering by a number, as hard as a computer can. If summaries are scored by word overlap, models learn to copy words. If answers are judged by people in a hurry, models learn to sound sure. The remedy is to train on one thing, select on another, and check with a third that nobody has optimised.

<div class="callout note" markdown="1">
**Match the unit to the claim.** Medical imaging has collected many examples of studies that scored pixels when they meant to count tumours. A large, easy tumour then hides three small ones that were missed. A large international group of researchers turned these lessons into the *Metrics Reloaded* framework, which begins, as this chapter does, with a description of the problem and not with a list of metrics.
</div>
