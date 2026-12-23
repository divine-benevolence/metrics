---
title: How numbers mislead
tease: "Seven ways a correct number leads you wrong"
dek: Usually nobody is lying. Seven ways in which a correct number leads to a wrong conclusion.
hero: axis
quiz:
  - { q: "You tried 40 settings and report the best score on the test set. What is wrong?", a: "The best of 40 is partly the luckiest of 40. Choose on validation data and report the chosen one on test data that played no part." }
  - { q: "A model does better than the old one on every language, and worse on average. How?", a: "The two were tested on different mixes of languages. The new one was given more of the hard ones." }
  - { q: "Your medical model is superb on the test set and useless at the next hospital. Name one likely cause.", a: "A leak: something in the data gave the answer away, such as pictures of one patient in both training and test, or a hospital’s mark on the scans of ill people." }
ten: |
  A shop writes “our ice cream is the best: 9 out of 10 children agree!” That can be true. But which ten children? Were they asked before or after they got the ice cream for free? Did the shop ask a hundred groups and tell you about only one?

  A number can be right and still trick you. So ask three questions. Who was counted? Who was left out? How many times did they try?
try: "Look for a number in an advertisement today. Ask the three questions about it. Can you find the answers in the small print?"
src: [leaderboard, simpson-kidney, charig, kapoor, contamination, strathern, reloaded]
---
On the left is the chart from a slide. On the right are the same three numbers, with the axis starting at zero. Neither is false. The left one lets you see a difference of 0.4 points, and also lets you believe that it is large. Show the zoom if you must, and always the error bars.

## 1. The winner is lucky

Test a hundred equal models and one of them will come first.

<div class="lab" data-lab="pick"></div>

With 500 questions and a true skill of 80%, the best of 20 identical models shows 83.3%<!--n:V.bestof(20,500,.8)*100=83.3--> on average. The best of 100 shows 84.4%<!--n:V.bestof(100,500,.8)*100=84.4-->. Seeds, prompts, checkpoints and thresholds all count as tries.

It happens on public leaderboards as well. *The Leaderboard Illusion*, a 2025 study, reported that some companies could test many private versions on Chatbot Arena and publish only the best. It counted 27 by one maker before a single release.

## 2. The mix decides

<div class="lab" data-lab="paradox"></div>

This is **Simpson’s paradox**. In the real study, treatment A worked better for small stones (93% against 87%) and for large ones (73% against 69%), and overall worse (78% against 83%)<!--n:V.simp(263/350)[0]*100=78--><!--n:V.simp(263/350)[1]*100=83-->. Surgeons had given A to the hard cases. Whenever an average surprises you, split it.

## 3. The answer was in the question

**Leakage** means that the model could see something it will not have in real use. The same patient in training and test. A feature that is only filled in after the outcome. Data from next month. In 2023 Kapoor and Narayanan surveyed 17 scientific fields and counted 294 papers affected by it. The sign is a score that is too good. Split by patient, by user or by date, not by row.

For language models the same thing is called **contamination**. The test questions are on the web, and so is the training data. New questions, private questions, or questions written after the model was trained are the only real protection.

## 4. The average hides the victim

95% overall can be 99% for most people and 60% for some. List the groups that matter before you look. Report the worst one next to the average.

## 5. The ruler changed

Another library, another resize, another tokenizer, another way of treating empty cases, and the number moves without any change to the model. Always score both models with the same code on the same day. Never copy the rival’s number from a paper if you can run it.

## 6. The test is too easy

When all models score between 97 and 99, what is left is mostly errors in the labels. The benchmark is used up. Read the remaining mistakes: if the label is wrong more often than the model, stop optimising.

## 7. The number is not the goal

People who click are not always people who are glad they clicked. Every metric stands in for something you cannot measure directly. From time to time, check whether the two still move together.

<div class="callout note" markdown="1">
**Six lines that make a result believable.** What was measured, and with which code and version. On what data, and how it was split. How many items. The interval. What a simple baseline scores. How many things you tried before this one.
</div>
