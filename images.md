---
title: Pictures
tease: "PSNR, SSIM, FID and what should replace it"
dek: Was the photo restored well? Does the generated one look real? Machines count pixels and people do not.
hero: equal
quiz:
  - { q: "Model A was scored with FID on 5,000 pictures and model B on 50,000. B looks better. What could explain it?", a: "The sample size alone. FID gets worse with fewer pictures even if the generator is the same, so the two cannot be compared." }
  - { q: "Why does a model trained to minimise pixel error produce blurred pictures?", a: "If several sharp answers are possible, the average of them has the smallest expected error, and an average of sharp pictures is blurred." }
  - { q: "A generator copies its training pictures exactly. What does FID say?", a: "That it is excellent. FID compares crowds and cannot tell a copy from a creation. Check for near-duplicates separately." }
ten: |
  Two people copy a painting. One makes it a little blurry. The other makes a perfect copy but holds it one centimetre further left. A computer that compares dot by dot says the second one is bad, because no dot is where it was.

  You would never say that. So people built computers that look at pictures more as we do, noticing shapes and textures. They are better, and they still make mistakes, so in the end somebody has to look.
try: "Take the same photo twice without moving, then once more after a tiny step to the side. Show all three to someone. Can they tell which is which? A pixel counter can, at once."
src: [ssim, lpips, fid, cleanfid, cmmd, fddino, isnote, clipscore, geneval, skimage]
---
All four damaged pictures above have the same PSNR of 20 decibels. By that measure they are equally bad. Few people would agree.

## Compared with an original

If there is one correct picture, as in compression or noise removal, compare with it.

**PSNR** is the squared error of the pixels on a decibel scale. Halving the typical error adds 6 dB. **SSIM** compares small windows for brightness, contrast and pattern, and forgives an even change of light. **LPIPS** sends both pictures through a neural network and compares what happens inside, and it agrees with people much better than the other two.

<div class="lab" data-lab="damage"></div>

There is a trade here that no training removes. When detail is truly lost, a restorer can play safe and blur, which scores well on PSNR, or invent plausible detail, which looks better and scores worse. Decide which you need. A medical scan should not contain invented detail.

<details class="walk" id="walk-psnr" data-walk="media/psnr"><summary>PSNR and SSIM: how good is the copy?</summary></details>

## Compared with a crowd

A generated picture has no original. So people compare crowds: do ten thousand generated pictures, taken together, resemble ten thousand real ones?

**FID** describes each picture by 2,048 numbers from the Inception network, pretends that both crowds are bell-shaped clouds, and measures the distance between the clouds. Here is the same calculation with two numbers per picture.

<div class="lab" data-lab="cloud"></div>

The lab shows its three weaknesses. It depends on the **sample size**: a perfect generator scores about 0.20<!--n:V.freNull(20)=0.20--> with 20 pictures and 0.015<!--n:V.freNull(200)=0.015--> with 200, where 0 would be right. It sees only **centre and spread**, never shape. And it can only notice what its **network** notices. Inception was trained in 2015 to name a thousand kinds of object, and it is a poor judge of faces and of long prompts.

Even the resizing matters. The authors of clean-fid showed that common image libraries shrink pictures differently, and that this alone shifts the score.

Two replacements are gaining ground. **FD-DINOv2** keeps the formula and changes the network. It came out of a 2023 study that compared 17 metrics with human judgement and found that Inception features treat diffusion models unfairly. **CMMD**, from 2024, uses CLIP features and a distance that assumes no bell shape and settles with far fewer pictures. Neither has replaced FID in papers yet, so report FID for comparison and one of these for the truth.

## Does it match the words?

**CLIPScore** measures how near picture and prompt are in a shared space. It knows that a picture is about a cat and a chair. It is weak on “two cats *under* a chair”. Newer tests, such as GenEval, check point by point with a detector: are there two? Is the position right?

Then ask people. Show two pictures, let them choose, and swap sides at random. For generated pictures this is still what the other scores are checked against.

```python
import numpy as np
from skimage.metrics import peak_signal_noise_ratio as psnr, structural_similarity as ssim
yy, xx = np.mgrid[:128, :128]
a = .5 + .4 * np.sin(xx / 3) * np.cos(yy / 5)
for name, b in [("moved by one pixel", np.roll(a, 1, axis=1)), ("a little brighter", np.clip(a + .1, 0, 1))]:
    print(f"{name:20s} PSNR {psnr(a, b, data_range=1):.1f} dB   SSIM {ssim(a, b, data_range=1):.2f}")
```
```text
moved by one pixel   PSNR 22.9 dB   SSIM 0.92
a little brighter    PSNR 20.0 dB   SSIM 0.98
```

<details class="walk" id="walk-contrastive" data-walk="lm/contrastive"><summary>CLIP: match pictures and sentences in one table</summary></details>

## Instruments for pictures

{% include plates.html g="images" %}
