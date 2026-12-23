---
title: Numbers
tease: "Six ways to add up the misses, and who each one listens to"
dek: Prices, temperatures, minutes until the bus. The prediction is never exactly right, so the question is how to add up the misses.
hero: squares
quiz:
  - { q: "MAE is 2 and RMSE is 9. What does the gap tell you?", a: "A few errors are very large. If all errors were the same size, the two would be equal." }
  - { q: "Which single guess minimises MAE, and which minimises MSE?", a: "The median minimises MAE, the mean minimises MSE. So a model trained on MAE on skewed data, such as incomes, will predict lower numbers than one trained on MSE." }
  - { q: "Two papers report R² of 0.6 and 0.8 on different cities. Is the second model better?", a: "You cannot tell. R² compares errors with the spread of the data, and one city may simply have more varied values." }
ten: |
  You guess how many sweets are in ten jars. For each jar, you count how far off you were. Now you want one number for “how good am I at guessing?”

  You could take the ordinary average of the misses. You could make big misses count extra, because being off by fifty is embarrassing. Or you could look at the middle one, so one silly jar does not ruin your score. All are fair, as long as everybody uses the same rule.
try: "Ask five people to guess the length of the room in steps, then measure it. Work out the average miss. Now square each miss, average the squares and take the root. Whose guess pulled the second number up?"
src: [hyndman, m5, gneiting, mape-bias, sklearn, huber]
---
Draw a stick from each prediction to the truth. MAE is the average length of the sticks. MSE builds a square on each stick and averages the areas, and RMSE is the side of that average square. In the picture above, look at which squares take up the space.

## One bad day

That is the whole argument between them. An error twice as long has a square four times as large.

<div class="lab" data-lab="outlier"></div>

People call RMSE “sensitive to outliers” as if that were a defect. It is a policy. If one very late ambulance is much worse than ten slightly late ones, you want a score that says so. If your data has typing errors in it, you want one that does not.

There is a deeper difference. Ask which single number you should predict if you know nothing else. To minimise MSE, predict the **mean**. To minimise MAE, predict the **median**. The metric decides what your model is trying to be.

## Percentages

A miss of 5 matters more on a value of 10 than on 1,000, so people divide. The obvious version is MAPE.

<div class="lab" data-lab="percent"></div>

MAPE has two problems. It explodes when the truth is near zero: predicting one sale on a day with none is an infinite error. And it is lopsided. For forecasts across many products, **MASE** is safer. It divides by the error of a naive forecast, such as “same as last time”, so 1 means “no better than that”.

## A grade between zero and one

R² asks what share of the variation the model explains. Predicting the average for everything scores 0. Perfect scores 1. Worse than the average is negative, whatever the name suggests.

<div class="lab" data-lab="spread"></div>

Use it to compare models on the same data. Do not compare it between datasets, and give an error in real units beside it.

## When too low is worse than too high

Mistakes are rarely symmetrical. A baker who runs out loses a customer. A baker with leftovers loses a loaf.

<div class="lab" data-lab="bakery"></div>

This is the **pinball loss**. It turns prediction into a choice of quantile: at 4 to 1, bake what is enough on 80% of days. Predict several quantiles and you have a forecast with a range, which is usually what people need. **CRPS** scores the whole range at once, in the unit of the thing itself. The M5 forecasting contest, on Walmart sales, scored its uncertainty track with a scaled pinball loss.

<div class="callout tip" markdown="1">
**A sound default.** Report MAE, RMSE and the mean error. The first says how far off, the second whether a few are terrible, the third whether you lean to one side. Put the same three for the naive forecast next to them.
</div>

## Instruments for numbers

{% include plates.html g="numbers" %}
