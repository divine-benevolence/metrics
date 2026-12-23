---
title: The Big Picture
dek: One crate of a hundred apples, arranged fifteen ways. Nearly every metric in this guide is one of the arrangements.
wide: true
scripts: [/assets/js/bigpic.js]
ten: |
  Imagine you have to sort a hundred apples, and some are rotten inside. A machine sniffs each apple and says how worried it is. You decide: from which level of worry on do we throw an apple out?

  Then someone cuts all the apples open, and you can count. How many bad ones did we catch? How many good ones did we waste? How often was the machine right when it was very worried? Every one of those questions gives a different mark. A single mark is never the whole story, so always ask what was counted.
try: "Take ten cards, three of them red, and shuffle them face down. Guess which are red and put those aside. Turn everything over. Count the reds you found, the reds you missed and the blacks you picked by mistake. Now work out two marks: “how many of my picks were red” and “how many reds did I pick”."
src: [sklearn, roc-fawcett, saito, mccmetrics, guo, wilson, jaccard]
---
<div class="tour wide">
<div class="tour-stage"></div>
<div class="tour-cards">
<section class="stop-card"><h2>A crate of apples</h2><p>From outside they all look fine. Some are not, and you want to know which before they reach the shop.</p></section>
<section class="stop-card"><h2>The truth</h2><p>Cut them all open and you find ten rotten ones, drawn in red. This is the <strong>ground truth</strong>.</p><p>You can only do this in a test. In real use the apples stay shut, and that is why the test matters.</p></section>
<section class="stop-card"><h2>The machine gives a score</h2><p>It cannot see inside either. It sniffs, and gives each apple a <strong>score</strong> between 0 and 1. The apples are now stacked by score.</p><p>Nothing has been decided yet.</p></section>
<section class="stop-card"><h2>You draw a line</h2><p>From 0.5 upwards, throw it out. That is the <strong>threshold</strong>, and <em>you</em> choose it, not the machine.</p><p>The colours are back. Some red ones sit left of the line, some green ones right.</p><p class="go-to"><a href="thresholds.html">Where to draw the line</a></p></section>
<section class="stop-card"><h2>Four piles</h2><p>There are two ways to be right and two ways to be wrong. Rotten and thrown out. Good and thrown out. Rotten and shipped. Good and shipped.</p><p>This is the <strong>confusion matrix</strong>. Most metrics for yes-or-no questions are fractions made from these four numbers.</p></section>
<section class="stop-card"><h2>Precision</h2><p>Look only at what was thrown out. Sixteen apples, eight of them rotten. <strong>Precision</strong> is 0.5.</p><p>It answers the person emptying the bin: “how much of this did we waste?”</p><p class="go-to"><a href="classes.html">Yes or no</a></p></section>
<section class="stop-card"><h2>Recall</h2><p>Now look only at the rotten ones. Ten apples, eight of them caught. <strong>Recall</strong> is 0.8.</p><p>It answers the customer: “how likely am I to bite into a bad one?”</p></section>
<section class="stop-card"><h2>Accuracy, and its trap</h2><p>Count everything that was right: 90 of 100. That sounds good.</p><p>A machine that never throws anything out is also right 90 times. <strong>When the thing you look for is rare, accuracy hardly notices whether you look.</strong></p></section>
<section class="stop-card"><h2>Move the line</h2><p>At 0.3 every rotten apple is caught. Recall is perfect. But now 21 good apples go in the bin.</p><p>Precision and recall pull against each other. Which one matters depends on what a mistake costs.</p></section>
<section class="stop-card"><h2>All lines at once</h2><p>Try every possible line and draw a point for each: rotten apples caught against good apples wasted. That is the <strong>ROC curve</strong>.</p><p>The area under it, 0.96, has a plain meaning: pick one rotten and one good apple at random, and the rotten one has the higher score 96 times in 100.</p></section>
<section class="stop-card"><h2>Does it mean what it says?</h2><p>Sort the apples by the chance the machine stated. In the pile it gave 20 to 40%, only 1 of 34 was rotten.</p><p>Its <em>order</em> is excellent and its <em>numbers</em> are wrong. Whether stated chances come true is called <strong>calibration</strong>, and it is a separate skill.</p><p class="go-to"><a href="calibration.html">How sure is it?</a></p></section>
<section class="stop-card"><h2>If you can only open ten</h2><p>Sometimes nobody draws a line. You start at the top of the list and stop when you are tired. Then what counts is how good the top is.</p><p>Search engines are judged this way.</p><p class="go-to"><a href="ranking.html">Ranked lists</a></p></section>
<section class="stop-card"><h2>Another crate, another score</h2><p>This was one crate. The next would give a slightly different result with the same machine.</p><p>From 90 right out of 100, the real accuracy may be anywhere from 83% to 94%. A rival that scores 92 has proved nothing yet.</p><p class="go-to"><a href="doubt.html">Real or luck?</a></p></section>
<section class="stop-card"><h2>The same picture, everywhere</h2><p>Draw a ring round the apples you threw out and another round the rotten ones. The shared part, over everything in either ring, is 8 of 18.</p><p>That is <strong>intersection over union</strong>. Replace apples by pixels and it judges a box round a dog or the outline of a tumour. Count the shared part twice and you get Dice, which is F1.</p><p class="go-to"><a href="boxes.html">Boxes</a> and <a href="masks.html">shapes</a></p></section>
<section class="stop-card"><h2>Which one is true?</h2><p>All of them. Each answers one question about the same crate, exactly.</p><p>So begin with the question. Then choose the instrument, and ask what it cannot see.</p><p class="go-to"><a href="cabinet.html">Open the Instrument Cabinet</a></p></section>
</div>
</div>
