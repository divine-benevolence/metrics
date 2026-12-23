/* The Big Picture: one crate of a hundred apples, rearranged at every stop. */
(function () {
  'use strict';
  var T = V.t, R = V.rect, L = V.line, P = V.path, F = V.fmt, W = 716, H = 700, Y = C.apples.y, Z = C.apples.s, N = 100, ap = [], over;
  var idx = Y.map(function (y, i) { return i; }), byS = idx.slice().sort(function (a, b) { return Z[b] - Z[a] || a - b; });
  function grid(ids, x, y, c, d) { var o = {}; ids.forEach(function (i, n) { o[i] = [x + n % c * d, y + Math.floor(n / c) * d]; }); return o; }
  function join() { var o = {}; [].forEach.call(arguments, function (q) { for (var k in q) o[k] = q[k]; }); return o; }
  var crate = grid(idx, 106, 120, 10, 56), sx = V.lin(0, 1, 50, 680), YB = 590;
  var hist = (function () { var h = {}, o = {}; byS.slice().reverse().forEach(function (i) { var b = Math.min(19, Math.floor(Z[i] * 20)); h[b] = (h[b] || 0) + 1; o[i] = [sx((b + .5) / 20), YB - 16 - (h[b] - 1) * 31]; }); return o; })();
  function pick(t, f, b) { return idx.filter(function (i) { return (Z[i] >= t) === f && !!Y[i] === b; }); }
  function piles(t) { return join(grid(pick(t, true, true), 74, 168, 8, 33), grid(pick(t, true, false), 408, 168, 8, 33), grid(pick(t, false, true), 74, 420, 8, 33), grid(pick(t, false, false), 394, 400, 12, 25)); }
  var at5 = C.count(Y, Z, .5), at3 = C.count(Y, Z, .3);
  function pileFrame(t) { var c = C.count(Y, Z, t), g = []; [['tp', 'Found', 40, 90], ['fp', 'False alarms', 374, 90], ['fn', 'Missed', 40, 340], ['tn', 'Left alone', 374, 340]].forEach(function (q) { g.push(R(q[2], q[3], 316, 238, 'no', { style: 'stroke-width:2' })); g.push(T(q[2] + 14, q[3] + 32, q[1], 'b lg')); g.push(T(q[2] + 302, q[3] + 38, c[q[0]], 'e big')); }); g.push(T(40, 74, 'thrown out', 'dim'), T(40, 602, 'shipped', 'dim')); return g; }
  function axis(t) { var g = [L(40, YB, 690, YB, 'ax')]; [0, .2, .4, .6, .8, 1].forEach(function (v) { g.push(T(sx(v), YB + 22, v.toFixed(1), 'm sm dim')); }); g.push(T(690, YB + 48, 'how rotten the machine thinks it is', 'e')); if (t) g.push(L(sx(t), 70, sx(t), YB + 6, 'ndl'), T(sx(t) - 10, 84, 'ship', 'e b'), T(sx(t) + 10, 84, 'throw out', 'b')); return g; }
  function big(x, y, n, s) { return [T(x, y, n, 'big'), T(x, y + 26, s, '')]; }
  var chance = (function () { var o = {}, b = C.bins(Y, Z, 5), n = {}; idx.forEach(function (i) { var k = Math.min(4, Math.max(0, Math.ceil(Z[i] * 5) - 1)); (n[k] = n[k] || []).push(i); }); Object.keys(n).forEach(function (k) { n[k].sort(function (a, b) { return Y[b] - Y[a]; }).forEach(function (i, j) { o[i] = [58 + k * 132 + j % 4 * 27, 556 - Math.floor(j / 4) * 27]; }); }); return { o: o, b: b }; })();
  var venn = (function () { var tp = pick(.5, true, true), fp = pick(.5, true, false), fn = pick(.5, false, true), tn = pick(.5, false, false), o = join(grid(fp, 176, 262, 2, 40), grid(tp, 322, 262, 2, 40), grid(fn, 470, 322, 2, 40)); tn.forEach(function (i, n) { var s = n < 41 ? 0 : 1, m = n % 41; o[i] = [62 + m * 14.8, 590 + s * 26]; }); return o; })();
  var twoC = (function () { var o = {}; idx.forEach(function (i) { o[i] = [70 + i % 10 * 26, 130 + Math.floor(i / 10) * 26]; }); return o; })();
  var cr = C.curve(Y, Z), rx = V.lin(0, 1, 110, 630), ry = V.lin(0, 1, 590, 90);
  var rank = (function () { var o = {}; byS.forEach(function (i, n) { o[i] = n < 10 ? [84, 112 + n * 50] : [330 + (n - 10) % 12 * 31, 150 + Math.floor((n - 10) / 12) * 31]; }); return o; })();
  var wil = C.wilson(90, 100);
  var ST = [
    { p: crate, hide: 1, o: function () { return [T(358, 66, 'One hundred apples', 'm big')]; } },
    { p: crate, o: function () { return [T(358, 66, 'Ten are rotten inside', 'm big')]; } },
    { p: hist, hide: 1, o: function () { return [T(50, 66, 'A score for each', 'big')].concat(axis()); } },
    { p: hist, o: function () { return axis(.5); } },
    { p: piles(.5), o: function () { return pileFrame(.5); } },
    { p: piles(.5), dim: function (i) { return Z[i] < .5; }, o: function () { return pileFrame(.5).concat(T(690, 60, 'Precision: 8 of 16', 'e big')); } },
    { p: piles(.5), dim: function (i) { return !Y[i]; }, o: function () { return pileFrame(.5).concat(T(690, 60, 'Recall: 8 of 10', 'e big')); } },
    { p: crate, dim: function (i) { return (Z[i] >= .5) !== !!Y[i]; }, o: function () { return [T(358, 66, 'Accuracy: 90 of 100', 'm big')]; } },
    { p: piles(.3), o: function () { return pileFrame(.3).concat(T(690, 60, 'Line at 0.3', 'e big')); } },
    { p: hist, dim: function () { return true; }, o: function () { return [R(0, 0, W, H, 'pn', { opacity: .88, style: 'stroke:none' })].concat(V.axes({ x: 110, y: 90, w: 520, h: 500, sx: rx, sy: ry, xt: [0, .5, 1], yt: [0, .5, 1] }), [P(V.poly(cr.map(function (q) { return [rx(q.fpr), ry(q.tpr)]; })) + 'L630 590L110 590Z', 't2', { opacity: .7 }), P(V.poly(cr.map(function (q) { return [rx(q.fpr), ry(q.tpr)]; })), 's2', { style: 'stroke-width:4' }), L(110, 590, 630, 90, 'ln dash'), T(110, 66, 'Rotten ones caught', 'b'), T(630, 634, 'good ones thrown out', 'e b'), T(400, 400, 'Area ' + F(C.auc(Y, Z), 2), 'm big')]); } },
    { p: chance.o, o: function () { var g = [L(36, 582, 696, 582, 'ax')]; chance.b.forEach(function (b, k) { g.push(T(98 + k * 132, 606, k * 20 + ' to ' + (k + 1) * 20 + '%', 'm b')); g.push(T(98 + k * 132, 628, b.y + ' of ' + b.n + ' rotten', 'm sm')); }); g.push(T(36, 66, 'Said, and happened', 'big'), T(36, 670, 'It said', 'dim')); return g; } },
    { p: rank, o: function () { var g = [T(50, 66, 'Worst first', 'big')]; byS.slice(0, 10).forEach(function (i, n) { g.push(T(46, 118 + n * 50, n + 1, 'm b')); g.push(T(118, 118 + n * 50, 'score ' + Z[i].toFixed(2), 'sm')); }); g.push(T(316, 118, 'the rest, unopened', 'dim')); return g; } },
    { p: crate, dim: function (i) { return (Z[i] >= .5) !== !!Y[i]; }, o: function () { var x = V.lin(.8, 1, 90, 626); return [R(0, 0, W, 96, 'pn', { style: 'stroke:none' }), L(90, 72, 626, 72, 'ax'), L(x(wil[0]), 50, x(wil[1]), 50, 's5', { style: 'stroke-width:7' }), V.dot(x(.9), 50, 9, 'f5'), T(x(.9), 32, 'anywhere from ' + F(wil[0] * 100, 0) + '% to ' + F(wil[1] * 100, 0) + '%', 'm b lg'), T(90, 90, '80%', 'm sm dim'), T(626, 90, '100%', 'm sm dim')]; } },
    { p: venn, o: function () { return [V.s('ellipse', { cx: 275, cy: 335, rx: 158, ry: 175, class: 's1', style: 'stroke-width:4' }), V.s('ellipse', { cx: 412, cy: 345, rx: 136, ry: 150, class: 's5', style: 'stroke-width:4' }), T(150, 142, 'thrown out', 'b lg', { }), T(540, 180, 'rotten', 'b lg'), T(358, 60, 'Overlap: 8 of 18', 'm big')]; } },
    { p: crate, o: function () { return [T(358, 66, 'Same crate, many answers', 'm big')]; } }
  ];
  function draw(svg) { over = V.s('g', {}); var g = V.s('g', {}); idx.forEach(function (i) { ap[i] = V.s('g', { class: 'apl' }, V.apple(0, 0, 12, Y[i], false)); g.appendChild(ap[i]); }); svg.appendChild(g); svg.appendChild(over); svg.insertBefore(V.s('g', { id: 'under' }), g); }
  function enter(i, svg) {
    var s = ST[i], small = i === 4 || i === 5 || i === 6 || i === 8 || i === 10 || i === 13; over.textContent = ''; over.appendChild(V.s('g', { class: 'over' }, s.o()));
    idx.forEach(function (k) { var p = s.p[k], a = ap[k]; a.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px) scale(' + (s.p === crate ? 1.75 : s.p === hist ? 1.12 : small ? .95 : 1.1) + ')'; a.style.transitionDelay = V.still ? '0s' : (k % 10) * .02 + 's'; a.style.opacity = s.dim && s.dim(k) ? .16 : 1; a.querySelector('.ap').classList.toggle('bad', !!Y[k] && !s.hide); var x = a.querySelector('.x'); if (x) x.style.opacity = s.hide ? 0 : 1; });
  }
  addEventListener('DOMContentLoaded', function () { var el = document.querySelector('.tour'); if (el) V.tour(el, { w: W, h: H, draw: draw, enter: enter, stops: ST.map(function () { return { box: [0, 0, W, H] }; }) }); });
})();
