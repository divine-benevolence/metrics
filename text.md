---
title: Words
tease: "BLEU to judges, and the sentence that lost its “not”"
dek: Two sentences can share every word and mean the opposite, or share none and mean the same. That is the whole difficulty.
hero: runs
quiz:
  - { q: "Your summariser has a higher ROUGE after an update. What should you check before you celebrate?", a: "Whether it now copies more, or writes longer summaries. Both raise word overlap without making the summary better. Then check whether the facts are right, which ROUGE cannot see." }
  - { q: "Model A has a perplexity of 12 and model B of 15, with different tokenizers. Which predicts better?", a: "You cannot say. They were guessing different units. Convert both to bits per character or per byte of the same text." }
  - { q: "A judge model prefers answer 1 over answer 2. You swap them and it still prefers answer 1. What have you learnt?", a: "Nothing about the answers. It likes the first place. Count such cases as ties and always run both orders." }
ten: |
  Your teacher asks “What does the fox do?” The book says: “The fox runs away.” You write: “He escapes.” That is right! But a machine that only counts the same words gives you zero points.

  Another child writes: “The fox never runs away.” Nearly all the words match, so the machine gives a high mark. And it is wrong. That is why counting words is not enough. You need someone who understands the sentence, and even then you should check whether they mark fairly.
try: "Take a sentence and write it in two ways: once with completely different words and the same meaning, once with a single word changed so that it means the opposite. Which one looks more like the original?"
src: [bleu, sacrebleu, rouge, chrf, bertscore, comet, wmt25, metricx25, mtbench, judgeval, leaderboard, jiwer]
---
## Counting shared words

**BLEU** (2002) counts how many runs of one to four words also occur in a reference, and punishes answers that are too short. **ROUGE** (2004) does it for summaries, with an eye on how much of the reference came back. **chrF** counts letters in place of words. **Word error rate** counts how many words you must change, and is the standard for speech.

<div class="lab" data-lab="words"></div>

The sentence that lost its “not” gets a BLEU of 61<!--n:V.words('flip').bleu=61-->. The correct paraphrase gets 0<!--n:V.words('para').bleu=0-->.

These scores were designed to be averaged over thousands of sentences, to compare two versions of one system. For that they still work. They fail on single sentences, on systems of very different kinds, and on anything well written that the reference did not foresee.

<div class="callout tip" markdown="1">
**If you report BLEU**, use sacreBLEU and print its signature line. BLEU depends on how the text is cut into words. Matt Post showed in 2018 that this alone can move the score by more than the improvements papers claim.
</div>

<details class="walk" id="walk-bleu" data-walk="ml/bleu"><summary>BLEU: counting shared word groups</summary></details>

<details class="walk" id="walk-wer" data-walk="media/wer"><summary>Word error rate: how many edits to the right sentence?</summary></details>

## Learning to mark

**BERTScore** compares words by their meaning vectors, so “escape” can match “run away”. **COMET** and **MetricX** go further: they are networks trained on many thousands of marks that people gave to translations. For translation they are now the main automatic scores.

They are not the last word. At the WMT 2025 shared task, large language models did best at ranking whole systems. On single segments, simpler reference-based scores, BERTScore and chrF among them, came out ahead that year.

## Asking a model to judge

For open-ended answers there is often no reference. So people ask a strong language model which of two answers is better. The study that made this popular, MT-Bench in 2023, found that a strong judge agreed with people in over 80% of cases, about as often as people agreed with each other. It also described the habits that everybody has been fighting since:

- **Position.** Some judges favour the first answer. Ask twice, swapped.
- **Length.** Longer looks better. Compare answers of similar length, or correct for it.
- **Family.** Judges can be kind to answers that sound like their own.

Before you rely on a judge, mark a few hundred items by hand and measure agreement **beyond chance**, with Cohen’s kappa. Plain agreement flatters: if 80% of answers are good, a judge who says “good” every time agrees 80% of the time. And give the judge a precise question. “Does the answer name the correct dose?” beats “rate from 1 to 10”.

## Surprise

A language model in training is not judged by its answers but by its guesses. **Perplexity** is the average surprise at the next word, turned into a number of choices.

<div class="lab" data-lab="guess"></div>

It is cheap, smooth and hard to fool, which makes it ideal for watching training. It says nothing about whether answers are useful. A model tuned to be helpful often has a *worse* perplexity on ordinary web text than before.

```python
import sacrebleu, jiwer
from rouge_score import rouge_scorer
ref = "the patient should not take this medicine with milk"
rouge = rouge_scorer.RougeScorer(["rougeL"])
for hyp in ["the patient should take this medicine with milk",
            "do not give the patient this drug together with dairy"]:
    print(f"BLEU {sacrebleu.sentence_bleu(hyp, [ref], smooth_method='none').score:4.0f}  "
          f"ROUGE-L {rouge.score(ref, hyp)['rougeL'].fmeasure:.2f}  WER {jiwer.wer(ref, hyp):.2f}  {hyp}")
```
```text
BLEU   61  ROUGE-L 0.94  WER 0.11  the patient should take this medicine with milk
BLEU    0  ROUGE-L 0.42  WER 0.89  do not give the patient this drug together with dairy
```

<details class="walk" id="walk-lmloss" data-walk="lm/lmloss"><summary>The language-model loss: how surprised was the model?</summary></details>

<details class="walk" id="walk-entropy" data-walk="ml/entropy"><summary>Entropy, cross-entropy and KL divergence</summary></details>

## Instruments for words

{% include plates.html g="text" %}
