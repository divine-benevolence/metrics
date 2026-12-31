---
title: Ranked lists
tease: "NDCG, MRR and what readers really look at"
dek: Search results, recommendations, the passages a chatbot reads before it answers. Nobody reads to the end, so the top is what counts.
hero: reader
quiz:
  - { q: "A question-answering system passes the first five passages to a language model. Which metric fits the retriever?", a: "Recall at 5: is the passage with the answer among them? The order inside the five matters less, though models do use some positions better than others." }
  - { q: "NDCG is 1.0 and users are unhappy. How can that be?", a: "NDCG compares with the best order of the items that were judged. If nothing good was in the collection, or the good items were never labelled, a perfect order of poor items still scores 1." }
  - { q: "Why can MRR not tell apart a list with one good result and a list with ten?", a: "It looks at the first good result and stops. Everything below is invisible to it." }
ten: |
  When you look for your favourite book in the library, you want it on the first shelf, not the hundredth. A helper who puts it on the first shelf is better than one who puts it on the last, even though both of them “found” it.

  So with lists we do not only count right and wrong. We ask how far you had to walk. Good things at the top get many points, good things lower down get fewer, and at the bottom they get almost none, because nobody goes there.
try: "Ask someone to list their ten favourite foods in order, then guess their list yourself. Give your guess 10 points for each right food at the top, 9 for the second place, and so on. Now shuffle your guess and score it again."
src: [jarvelin, manning, krichene, mrr, ir-measures, lostmiddle]
---
A ranking is judged by imagining a reader. The metrics differ in what kind of reader they imagine.

## Sort the results

<div class="lab" data-lab="list"></div>

- **Precision at k**: a reader who looks at exactly k results, and gives each the same attention.
- **Recall at k**: a reader who needs everything, and will go through k to get it.
- **MRR**: a reader who leaves as soon as one result helps.
- **MAP**: a reader who may stop at any useful result, and asks how clean the list was up to there.
- **NDCG**: a reader whose attention fades with every line, and who can tell excellent from passable.

## How NDCG works

Give each result a **gain** for how useful it is. Divide by a **discount** that grows with its place: 1 for the first, 1.58 for the second, 2 for the third, 3.46 for the tenth<!--n:Math.log2(11)=3.46-->. Add up. That is the DCG. Then divide by the DCG of the best possible order, so that a perfect list gets 1.

The logarithm is a convention that has worked well. No experiment says that people halve their attention at place three.

<div class="callout caveat" markdown="1">
**Two NDCGs.** Some code uses the grade itself as the gain, some uses 2 to the power of the grade, minus 1. With grades of 0 to 3 that turns 1, 2, 3 into 1, 3, 7. The results differ a good deal. scikit-learn uses the grade as it is. Say which you used.
</div>

<details class="walk" id="walk-ndcg" data-walk="ml/ndcg"><summary>NDCG: good results belong at the top</summary></details>

## Labels are the weak point

To know recall, you must know every good item in the collection. Nobody does. In practice only some items have been judged, and those that have not are counted as bad. A new system that finds good things nobody had looked at is punished for it.

Recommendation research had a shortcut: rank the right item against 100 random ones, not against the whole catalogue. Krichene and Rendle showed in 2020 that this can reverse the order of two systems. Beating 100 random films is a different task from beating all of them.

And clicks are not relevance. People click what is on top, because it is on top.

## Retrieval for language models

When a model reads the results, the reader is new but the instruments are not. Measure the retriever alone with recall at k, where k is what fits in the prompt. Then measure the answer. If the answer is wrong, you want to know which half failed.

```python
import numpy as np
from sklearn.metrics import ndcg_score
gain = np.array([[1, 0, 0, 3, 1, 0, 3, 0]])       # usefulness, in the order shown
shown = np.arange(8, 0, -1).reshape(1, -1)        # first place gets the highest score
print("NDCG     ", round(ndcg_score(gain, shown), 3))
print("NDCG at 3", round(ndcg_score(gain, shown, k=3), 3))
```
```text
NDCG      0.632
NDCG at 3 0.185
```

<details class="walk" id="walk-rag" data-walk="lm/rag"><summary>Retrieval: find the passages before answering</summary></details>

## Instruments for ranked lists

{% include plates.html g="ranking" %}
