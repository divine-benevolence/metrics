/* Home page: one crate, one slider, five instruments. */
addEventListener('DOMContentLoaded', function () {
  'use strict';
  var el = document.getElementById('bench'); if (!el) return; var H = V.h, box = el.querySelector('.bench-g'), say = el.querySelector('.say'), inp = el.querySelector('input'), out = el.querySelector('output');
  function draw() {
    var t = +inp.value, c = C.count(C.apples.y, C.apples.s, t), n = c.tp + c.fp; out.textContent = t.toFixed(2); inp.style.setProperty('--p', (t - inp.min) / (inp.max - inp.min) * 100 + '%'); box.textContent = ''; box.appendChild(V.crate(t)); box.appendChild(V.five(c, 'home'));
    say.textContent = n === 0 ? 'It throws nothing out and ships every rotten apple. Accuracy: ' + C.acc(c).toFixed(2) + '. That is why accuracy needs company.' : c.fn === 0 ? 'Every rotten apple is caught, and ' + c.fp + ' good ones are thrown out with them.' : c.fp === 0 ? 'No good apple is wasted, and ' + c.fn + ' of 10 rotten ones reach the shop.' : 'It throws out ' + n + ', of which ' + c.tp + ' are rotten, and misses ' + c.fn + '. Accuracy says ' + C.acc(c).toFixed(2) + ', precision says ' + C.prec(c).toFixed(2) + '. Both are right.';
  }
  inp.addEventListener('input', draw); draw();
});
