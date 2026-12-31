---
title: Two tensors
tease: "Finding the layer that broke after a conversion"
dek: You converted, compressed or moved a model, and something is off. Is the copy good, and if not, where did it go wrong?
hero: blind
quiz:
  - { q: "Cosine similarity between two layers is 0.9999. Is the copy good?", a: "Not proven. The copy could be ten times too large. Look at the relative error or the ratio of the norms as well." }
  - { q: "SQNR falls from 40 dB to 34 dB. What happened to the error?", a: "It doubled in size. Every 6 dB is a factor of two in amplitude, which is what one bit gives." }
  - { q: "Every layer matches when you feed it the reference input, and the outputs differ. Where do you look?", a: "At what lies between the layers: residual additions, reshapes, masks, positions, and at small errors that add up from layer to layer." }
ten: |
  You copy a long list of numbers by hand. How do you check it? You could add up both lists and compare. That finds many mistakes, but not two numbers that changed places.

  You could look for the biggest difference. That finds the one number you really messed up. Or you could check whether every number is close enough. Each check catches some mistakes and misses others, so careful people use two or three.
try: "Write down ten numbers and let someone copy them with one secret mistake: a wrong digit, two numbers swapped, or everything plus one. Can you find a check that catches all three without comparing number by number?"
src: [torch-acc, widrow, goldberg, dequant, numpy-close, kl-paper]
---
Each cell above is one test on one kind of damage. No column is red all the way down. That is the message of this chapter: **use at least one test for direction, one for size, and one for the worst element.**

<div class="lab" data-lab="copy"></div>

## Which numbers to look at

**Relative error** first. It is the size of the difference over the size of the original: 0.01 means one per cent. It works for any tensor, any scale and any length.

**SQNR** is the same number on a logarithmic scale. A relative error of 0.01 is 40 dB<!--n:-20*Math.log10(.01)=40-->, 0.1 is 20 dB. Decibels are handy when you compare many layers, because differences add up.

**Max absolute error** finds the single broken element that averages hide. Print its position too. If it always falls in the same channel, you have found the bug.

**Cosine similarity** answers a narrower question: same direction? It is right for embeddings, which are compared by angle anyway. As the only test of a copy, it approves a tensor that is twice too large.

**allclose** is for tests in code. The rule is |a − b| ≤ *atol* + *rtol* · |b|. The second part scales with the numbers. The first is needed near zero, where nothing is relatively close to anything.

## What tolerance?

Rounding is unavoidable, and its size depends on the format. A float32 number is off by up to about 6 parts in 100 million<!--n:2**-24*1e8=6-->, a float16 number by up to about 5 in 10,000<!--n:2**-11*1e4=5-->. bfloat16 keeps fewer digits: about 4 in 1,000<!--n:2**-8*1e3=4-->. Long sums collect many such errors, and a GPU adds in a different order than a CPU. PyTorch’s documentation says plainly that results are not guaranteed to be identical across releases or devices.

So start from the format, allow some room for the length of the calculation, and write down why. A tolerance that was raised until the test passed is not a test.

## Six decibels a bit

Each additional bit halves the step between neighbouring values, halves the error, and adds about 6 dB. That is for a signal that fills the grid evenly. Real weights look like a bell with a few very large values, and then the reach of the grid matters as much as its fineness.

<div class="lab" data-lab="bits"></div>

With 4 bits, letting the grid reach to 2.5 σ gives 19.0 dB<!--n:V.bitdb(4,2.5)=19.0-->. Reaching to 5 σ wastes most of the steps on numbers that hardly occur, and gives 13.6 dB<!--n:V.bitdb(4,5)=13.6-->. For more, see the [quantization guide](https://divine-benevolence.github.io/quantization/).

<details class="walk" id="walk-minmax" data-walk="calib/minmax"><summary>Min–max, per tensor: a conv weight from float32 to int8</summary></details>

## Finding the bad layer

1. **Fix the input.** Same tokens, same seed, dropout off, evaluation mode.
2. **Compare the end first.** If outputs agree in KL divergence and top answers, small differences inside may not matter.
3. **Save the output of each layer** in both versions. Plot relative error against depth.
4. **Read the shape of the curve.** A slow climb is rounding that adds up. A step is a bug, and it sits at the step.
5. **Test that layer alone**, with the *reference* input. If it is fine alone, its input was wrong.
6. **Look at the difference itself.** All of it in one channel? A scale. In the last positions? A mask or padding. Everywhere, by a constant factor? Compare the norms.

```python
import torch
torch.manual_seed(0)
a = torch.randn(1000, 64)
bad = {"float16": a.half().float(), "times two": a * 2, "one broken": a.clone()}
bad["one broken"][123, 45] += 30
for name, b in bad.items():
    d, x, y = a - b, a.flatten(), b.flatten()
    print(f"{name:11s} cosine {torch.cosine_similarity(x, y, 0):.4f}  relative {d.norm()/a.norm():.4f}  "
          f"max {d.abs().max():7.4f} at {divmod(int(d.abs().argmax()), 64)}  close {torch.allclose(a, b, rtol=1e-3, atol=1e-5)}")
```
```text
float16     cosine 1.0000  relative 0.0002  max  0.0010 at (105, 35)  close True
times two   cosine 1.0000  relative 1.0000  max  4.5627 at (576, 21)  close False
one broken  cosine 0.9930  relative 0.1187  max 30.0000 at (123, 45)  close False
```

Look at the third row. In a tensor of 64,000 numbers, one catastrophic element hardly moves the cosine.

## Comparing what comes out

At the end of a language model sits a list of chances for the next word. **KL divergence** compares two such lists and weighs differences by how likely the words are, so noise among words that will never be said does not count. It is not symmetric. Put the original first. A useful companion is plain agreement: how often do both models choose the same next word?

## Instruments for tensors

{% include plates.html g="tensors" %}
