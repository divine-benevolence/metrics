---
title: Home
permalink: /
scripts: [/assets/js/home.js]
---
<section class="board">
<div class="board-t">
<h1>The same crate scores 0.90 and 0.50</h1>
<div><p>It depends which instrument you point at it. This guide is a cabinet of 76 of them: what each one asks, how it works, and what it cannot see.</p>
<div class="go2"><a href="{{ '/big_picture.html' | relative_url }}">See the Big Picture</a><a class="q" href="{{ '/cabinet.html' | relative_url }}">Open the cabinet</a></div></div>
</div>
<div class="bench" id="bench">
<label><span>A machine scores 100 apples for rot. Ten are rotten, marked red. Throw out every apple that scores at least <output>0.50</output></span><input type="range" min="0.02" max="0.98" step="0.02" value="0.5" aria-label="Threshold"></label>
<div class="bench-g"></div>
<p class="say" aria-live="polite"></p>
</div>
</section>
<div class="idx">
{% for p in site.data.nav %}{% if p.line > 0 %}<section class="l-{{ p.line }}"><h2>{{ p.part }}</h2>
{% for it in p.pages %}{% assign u = it.url | append: ".html" %}{% assign pg = site.pages | where: "url", u | first %}<a href="{{ it.url | relative_url }}"><b>{{ it.n }}</b><span>{{ it.title }}</span><em>{{ pg.tease }}</em></a>
{% endfor %}</section>{% endif %}{% endfor %}
</div>
<div class="prose" markdown="1">

## Where to begin

**You need an instrument now.** [Choosing](choosing.md) asks two questions and hands you one to report and two to keep an eye on it.

**You want to understand them.** [The Big Picture](big_picture.md) takes one crate of apples through fifteen arrangements. Precision, recall, AUC, calibration, ranking and overlap all come out of the same hundred apples. Then read chapters 3, 4 and 12.

**You are debugging a model that was quantized or moved to another chip.** Go to [Two tensors](tensors.md).

## What makes this different from a list

A formula tells you what a metric computes. It does not tell you when it will fool you. So every instrument here has a line called “cannot see”, and most chapters let you build the failure yourself.

The arithmetic in the labs is not a drawing. The code is tested against scikit-learn, SciPy, pycocotools, sacreBLEU, rouge-score, jiwer, scikit-image and torchvision, and the numbers quoted in the text are recomputed by the same tests.

For benchmarks and leaderboards, which are collections of questions and not instruments, see the [evals guide](https://divine-benevolence.github.io/evals/).

</div>
