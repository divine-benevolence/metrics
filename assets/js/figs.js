/* Dials, figures and labs. All arithmetic lives in core.js. */
(function () {
  'use strict';
  var S = function (w, h, k, a) { return V.svg(w, h, k, a); }, R = V.rect, T = V.t, L = V.line, D = V.dot, P = V.path, F = V.fmt, H = V.h, M = Math;
  function put(el, s, g) { if (g) s.appendChild(V.s('g', {}, g)); el.appendChild(s); return s; }
  function key(x, y, it) { var g = []; it.forEach(function (q) { g.push(R(x, y - 10, 12, 12, q[0])); g.push(T(x + 18, y, q[1], 'sm')); x += 34 + q[1].length * 6.3; }); return g; }
  function range(n, f) { var a = []; for (var i = 0; i < n; i++) a.push(f ? f(i) : i); return a; }
  var pc = function (v, d) { return F(v * 100, d == null ? 0 : d) + '%'; };

  /* ---------- the dial ---------- */
  var last = {};
  function on(a, r) { return [60 - r * M.cos(M.PI * a), 60 - r * M.sin(M.PI * a)]; }
  function arc(a, b, r, c) { var p = on(a, r), q = on(b, r); return P('M' + p.join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + q.join(' '), c); }
  V.dial = function (v, o) {
    o = o || {}; v = M.max(0, M.min(1, isFinite(v) ? v : 1)); var g = [P('M6 60A54 54 0 0 1 114 60V68H6Z', 'dface', { 'stroke-linejoin': 'round' })], z = { hi: [[.75, 1, 'g'], [0, .4, 'b']], lo: [[0, .25, 'g'], [.6, 1, 'b']], mid: [[.42, .58, 'g'], [0, .15, 'b'], [.85, 1, 'b']] }[o.best];
    (z || []).forEach(function (q) { g.push(arc(q[0], q[1], 37, 'dz ' + q[2])); });
    for (var i = 0; i <= 20; i++) { var a = on(i / 20, 50), b = on(i / 20, i % 5 ? 45 : 41); g.push(L(a[0], a[1], b[0], b[1], 'dtk' + (i % 5 ? '' : ' mj'))); }
    var n = V.s('g', { class: 'ndg', style: 'transform-origin:60px 60px;transform:rotate(' + (-90 + 180 * (o.key && last[o.key] != null ? last[o.key] : v)) + 'deg)' }, L(60, 66, 60, 17, 'ndl')); g.push(n, D(60, 60, 5, 'hub'));
    if (o.lo) { g.push(T(6, 81, o.lo, 'sm')); g.push(T(114, 81, o.hi, 'sm e')); }
    if (o.key && last[o.key] !== v) requestAnimationFrame(function () { requestAnimationFrame(function () { n.style.transform = 'rotate(' + (-90 + 180 * v) + 'deg)'; }); });
    if (o.key) last[o.key] = v; return S(120, o.lo ? 86 : 71, g, { class: 'fit', 'aria-label': (o.label || 'dial') });
  };
  /* [name, text, position 0 to 1, best, small print] */
  V.dials = function (list, k) { return H('div', { class: 'drow' }, list.map(function (q) { if (/^-?[01](\.\d)?$/.test(q[1]) && !/BLEU|Haus/.test(q[0])) q[1] = (+q[1]).toFixed(2); return H('div', {}, [V.dial(q[2], { best: q[3] || 'hi', key: k + q[0], label: q[0] + ' ' + q[1] }), H('b', {}, q[1]), q[0], q[4] ? H('small', {}, q[4]) : null]); })); };
  if (typeof document !== 'undefined') addEventListener('DOMContentLoaded', function () { document.querySelectorAll('[data-dial]').forEach(function (e) { e.appendChild(V.dial(+e.dataset.dial, { best: e.dataset.best, lo: e.dataset.lo, hi: e.dataset.hi })); }); });

  /* ---------- apples ---------- */
  var Y = C.apples.y, Z = C.apples.s;
  function apple(x, y, r, bad, flag, cls) { return V.s('g', { class: cls || '' }, [D(x, y, r, 'ap' + (bad ? ' bad' : '')), bad ? P('M' + (x - r * .4) + ' ' + (y - r * .4) + 'L' + (x + r * .4) + ' ' + (y + r * .4) + 'M' + (x + r * .4) + ' ' + (y - r * .4) + 'L' + (x - r * .4) + ' ' + (y + r * .4), 'x', { style: 'stroke:#fff;stroke-width:1.6' }) : null, flag ? D(x, y, r + 3.2, 'fl no2') : null]); }
  V.apple = apple;
  V.crate = function (th) { return S(300, 300, Y.map(function (b, i) { return apple(18 + i % 10 * 29.3, 18 + M.floor(i / 10) * 29.3, 9.5, b, Z[i] >= th); }), { class: 'fit' }); };
  V.five = function (c, k) { return V.dials([['Accuracy', F(C.acc(c), 2), C.acc(c)], ['Precision', c.tp + c.fp ? F(C.prec(c), 2) : 'none', C.prec(c)], ['Recall', F(C.rec(c), 2), C.rec(c)], ['F1', F(C.fbeta(c), 2), C.fbeta(c)], ['MCC', F(C.mcc(c), 2), (C.mcc(c) + 1) / 2]], k); };

  /* ================= figures ================= */
  V.fig('chain', function (el) {
    var g = [], b = [['Real life', 'Growers lose money on bad crates', 't4'], ['A test', '100 apples, cut open afterwards', 't1'], ['Counts', '8 found, 2 missed, 8 false alarms', 't2'], ['One number', '0.62', 't6'], ['A decision', 'Buy the machine, or not', 't5']];
    b.forEach(function (q, i) { var x = 6 + i * 152, h = 150 - i * 22, y = 90 - h / 2; if (i) g.push(P('M' + (x - 26) + ' ' + (90 - h / 2 - 11) + 'L' + x + ' ' + y + 'V' + (y + h) + 'L' + (x - 26) + ' ' + (90 + h / 2 + 11) + 'Z', 'sk')); g.push(R(x, y, 126, h, q[2], { rx: 2 })); g.push(T(x + 63, y + 24, q[0], 'm b')); g.push(V.tw(x + 63, y + 43, q[1], 18, 15, 'm sm')); });
    g.push(T(76, 192, 'Something is lost at every step to the right.', '')); put(el, S(760, 200), g);
  });
  V.fig('squares', function (el) {
    var g = [], x = V.lin(0, 10, 40, 470), y = V.lin(0, 10, 300, 20), pts = [[1, 2.4], [2.4, 2.2], [3.6, 4.6], [5, 5.6], [6.5, 5.2], [8, 4.6]], f = function (a) { return 1 + .82 * a; };
    g.push(L(40, 300, 490, 300, 'ax'), L(40, 300, 40, 10, 'ax'), L(x(0), y(f(0)), x(10), y(f(10)), 's1'));
    pts.forEach(function (p) { var a = x(p[0]), t = y(p[1]), u = y(f(p[0])), s = M.abs(t - u); g.push(R(a, M.min(t, u), s, s, 't5', { opacity: .75 })); g.push(L(a, t, a, u, 's5')); g.push(D(a, t, 5, 'fi')); });
    g.push(T(486, y(9.2) + 6, 'the model', ''), T(x(8) + 100, y(6.2), '', '')); var e = pts.map(function (p) { return p[1] - f(p[0]); }), z = pts.map(function () { return 0; }), t = [['Average stick', 'MAE', C.mae(z, e)], ['Average square', 'MSE', C.mse(z, e)], ['Side of that square', 'RMSE', C.rmse(z, e)]];
    t.forEach(function (q, i) { g.push(T(560, 150 + i * 56, q[0], '')); g.push(T(560, 172 + i * 56, q[1] + ' = ' + q[2].toFixed(2), 'b lg')); }); put(el, S(760, 316), g);
  });
  V.fig('piles', function (el) {
    var c = C.count(Y, Z, .5), g = [], B = [['tp', 'Found', 'true positive', 150, 54, 't2'], ['fp', 'False alarm', 'false positive', 340, 54, 't4'], ['fn', 'Missed', 'false negative', 150, 174, 't5'], ['tn', 'Left alone', 'true negative', 340, 174, 'pn']];
    g.push(T(240, 40, 'really bad', 'm b'), T(430, 40, 'really good', 'm b'), T(138, 112, 'machine says bad', 'e'), T(138, 232, 'machine says good', 'e'));
    B.forEach(function (q) { g.push(R(q[3], q[4], 180, 110, q[5], { rx: 2 })); g.push(T(q[3] + 90, q[4] + 54, c[q[0]], 'm', { style: 'font-size:38px;font-weight:800' })); g.push(T(q[3] + 90, q[4] + 78, q[1], 'm b')); g.push(T(q[3] + 90, q[4] + 95, q[2], 'm sm dim')); });
    g.push(P('M144 48H526V170H144Z', 's6 dash'), P('M154 58H326V280H154Z', 's1 dash')); g.push(T(546, 92, 'Precision reads this row', 'b'), T(546, 112, c.tp + ' of ' + (c.tp + c.fp) + ' alarms were right', 'sm'), T(240, 306, 'Recall reads this column: ' + c.tp + ' of ' + (c.tp + c.fn) + ' found', 'm b')); put(el, S(760, 318), g);
  });
  V.fig('humps', function (el) {
    var g = [], x = V.lin(-3, 5.4, 20, 740), y = V.lin(0, .42, 200, 14), f = function (d) { return range(85, function (i) { var a = -3 + i * .1; return [x(a), y(C.phi(a - d))]; }); }, t = 1.3;
    [[0, 't2'], [2.2, 't5']].forEach(function (q) { g.push(P(V.poly(f(q[0])) + 'L740 200L20 200Z', q[1], { opacity: .8 })); }); g.push(L(20, 200, 740, 200, 'ax'), L(x(t), 6, x(t), 216, 'ndl')); g.push(T(x(0), 120, 'good apples', 'm b'), T(x(2.2) + 12, 120, 'bad apples', 'm b'), T(x(t) - 8, 20, 'ship', 'e'), T(x(t) + 8, 20, 'throw out', ''), T(740, 218, 'higher score →', 'e sm')); g.push(V.arrow(x(1.9), 240, x(1.62), 184), T(x(1.95), 244, 'good ones thrown out', 'sm'), V.arrow(x(.2), 240, x(.95), 187), T(x(.15), 244, 'bad ones shipped', 'e sm')); put(el, S(760, 252), g);
  });
  V.fig('rain', function (el) {
    var g = [], r = [1, 1, 0, 1, 1, 0, 1, 1, 0, 1], q = [1, 0, 0, 1, 0, 1, 0, 0, 1, 0]; [[r, 'A', 'It rained on 7 of 10. This forecaster is honest.'], [q, 'B', 'It rained on 4 of 10. This one is too sure of itself.']].forEach(function (k, j) { var y0 = 16 + j * 124; g.push(T(8, y0 + 12, 'Ten days for which forecaster ' + k[1] + ' said “70% chance of rain”', 'b')); k[0].forEach(function (w, i) { var x = 8 + i * 47; g.push(R(x, y0 + 24, 40, 56, w ? 't1' : 'pn', { rx: 2 })); if (w) [0, 1, 2].forEach(function (m) { g.push(L(x + 12 + m * 8, y0 + 40 + m % 2 * 8, x + 8 + m * 8, y0 + 54 + m % 2 * 8, 's1')); }); else g.push(D(x + 20, y0 + 52, 9, 'f4')); }); g.push(V.tw(500, y0 + 48, k[2], 32, 18, '')); }); put(el, S(760, 236), g);
  });
  V.fig('reader', function (el) {
    var g = [], y = V.lin(0, 1, 186, 30); range(10).forEach(function (i) { var d = 1 / M.log2(i + 2), x = 46 + i * 70; g.push(R(x, y(d), 50, 186 - y(d), 't2')); g.push(T(x + 25, y(d) - 7, F(d, 2), 'm b')); g.push(T(x + 25, 204, 'place ' + (i + 1), 'm sm')); }); g.push(L(40, 186, 740, 186, 'ax'), T(740, 24, 'What a good result is worth to NDCG, by place', 'e b')); put(el, S(760, 214), g);
  });
  V.fig('apart', function (el) {
    var g = []; [[[10, 30, 90, 110], [60, 50, 140, 130], 'overlapping'], [[10, 30, 90, 110], [100, 50, 180, 130], 'just missed'], [[10, 30, 60, 80], [170, 90, 220, 140], 'far away']].forEach(function (q, i) { var o = 20 + i * 255, a = q[0], b = q[1], h = [M.min(a[0], b[0]), M.min(a[1], b[1]), M.max(a[2], b[2]), M.max(a[3], b[3])]; g.push(V.g(o, 0, [R(h[0], h[1], h[2] - h[0], h[3] - h[1], 'no dash'), R(a[0], a[1], a[2] - a[0], a[3] - a[1], 't2', { opacity: .85 }), R(b[0], b[1], b[2] - b[0], b[3] - b[1], 't5', { opacity: .75 }), T(10, 20, q[2], 'b'), T(10, 166, 'IoU ' + F(C.iou(a, b), 2), 'b lg'), T(10, 188, 'GIoU ' + F(C.giou(a, b), 2), 'lg')])); }); put(el, S(760, 200), g);
  });
  /* masks on a 60 by 40 grid */
  function blob(f) { var m = []; for (var y = 0; y < 40; y++) for (var x = 0; x < 60; x++) m.push(f(x, y) ? 1 : 0); return m; }
  var base = function (x, y) { var a = M.atan2(y - 20, x - 28), r = M.hypot(x - 28, y - 20); return r < 12 + 2.2 * M.sin(3 * a) + 1.2 * M.cos(5 * a); };
  function bad(kind, k) { return blob({ shift: function (x, y) { return base(x - k, y); }, shrink: function (x, y) { return base(28 + (x - 28) * (1 + k / 12), 20 + (y - 20) * (1 + k / 12)); }, hole: function (x, y) { return base(x, y) && M.hypot(x - 28, y - 20) >= k * .85; }, spike: function (x, y) { return base(x, y) || (M.abs(y - 20) < 1 && x > 28 && x < 40 + k * 1.8); }, bulge: function (x, y) { return base(x, y) || M.hypot(x - 41, y - 15) < k; }, stray: function (x, y) { return base(x, y) || (k && x === 57 && y === 2); } }[kind]); }
  function maskSvg(a, b, W) { var s = W / 60, g = [R(0, 0, W, 40 * s, 'pn')]; for (var i = 0; i < a.length; i++) if (a[i] || b[i]) { var x = i % 60, y = M.floor(i / 60); g.push(R(x * s, y * s, s + .4, s + .4, a[i] && b[i] ? 'f2' : a[i] ? 'f1' : 'f5')); } return g; }
  V.fig('same', function (el) {
    var A = blob(base), g = [], t; [['hole', 'a hole'], ['shrink', 'a little small'], ['bulge', 'a bulge']].forEach(function (q, i) { var lo = 0, hi = 14, j, m; for (j = 0; j < 20; j++) { m = (lo + hi) / 2; if (C.dice(A, bad(q[0], m)) > .9) lo = m; else hi = m; } var B = bad(q[0], lo); g.push(V.g(10 + i * 252, 6, maskSvg(A, B, 232).concat([T(0, 176, q[1] + ': Dice ' + C.dice(A, B).toFixed(2), 'b'), T(0, 194, 'outline within 1 pixel: ' + F(C.bf1(A, B, 60, 1), 2), 'sm'), T(0, 210, 'worst outline error: ' + F(C.hausdorff(A, B, 60), 1) + ' pixels', 'sm')]))); }); put(el, S(760, 246), g.concat(key(12, 240, [['f2', 'both agree'], ['f1', 'missed'], ['f5', 'extra']])));
  });
  /* a small grey landscape, 72 by 54 */
  var PW = 72, PH = 54, scene = (function () { var a = []; for (var y = 0; y < PH; y++) for (var x = 0; x < PW; x++) { var v = .82 - y * .004, h = 27 + 6 * M.sin(x / 9) + 3 * M.sin(x / 3.1); if (M.hypot(x - 54, y - 12) < 6) v = .98; if (y > h) v = .42 + .06 * M.sin(x * 1.3 + y); if (y > 40) v = .26 + .05 * M.sin(x / 2 + y * 2); if (x > 14 && x < 30 && y > 24 && y < 42) { v = .9; if ((x - 15) % 5 < 2 && (y - 26) % 6 < 3) v = .12; } if (y <= 24 && y > 14 && M.abs(x - 22) < (y - 14) * .95) v = .2; a.push(v); } return a; })();
  function cl(v) { return M.max(0, M.min(1, v)); }
  function hurt(kind, k) { var r = C.rng(5), W = PW; if (kind === 'blur') { var a = scene.slice(), n = k * 3; for (var p = 0; p < M.ceil(n); p++) { var w = M.min(1, n - p), b = a.slice(); a = b.map(function (v, i) { var x = i % W, y = M.floor(i / W), s = 0, c = 0; for (var j = -1; j < 2; j++) for (var l = -1; l < 2; l++) { var u = x + l, q = y + j; if (u >= 0 && q >= 0 && u < W && q < PH) { s += b[q * W + u]; c++; } } return v * (1 - w) + w * s / c; }); } return a; }
    return scene.map(function (v, i) { var x = i % W, y = M.floor(i / W); if (kind === 'noise') return cl(v + C.gauss(r) * k * .05); if (kind === 'light') return cl(v + k * .05); if (kind === 'shift') { var u = M.max(0, x - k), f = M.floor(u), z = u - f; return scene[y * W + f] * (1 - z) + scene[y * W + M.min(W - 1, f + 1)] * z; } if (kind === 'blocks') { var n = M.max(1, M.round(k)), X = M.floor(x / n) * n, Q = M.floor(y / n) * n, s = 0, c = 0; for (var j = 0; j < n; j++) for (var l = 0; l < n; l++) if (X + l < W && Q + j < PH) { s += scene[(Q + j) * W + X + l]; c++; } return s / c; } return v; }); }
  function pic(a) { var c = document.createElement('canvas'); c.width = PW; c.height = PH; c.setAttribute('style', 'width:100%;image-rendering:pixelated;display:block'); var x = c.getContext('2d'), d = x.createImageData(PW, PH); a.forEach(function (v, i) { d.data[4 * i] = d.data[4 * i + 1] = d.data[4 * i + 2] = M.round(v * 255); d.data[4 * i + 3] = 255; }); x.putImageData(d, 0, 0); return c; }
  V.fig('equal', function (el) {
    var row = H('div', { class: 'drow', style: 'grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr))' }), T0 = 20; row.appendChild(H('div', {}, [pic(scene), H('b', { style: 'margin-top:.5rem' }, 'Original')]));
    [['light', 'Brighter'], ['noise', 'Grainy'], ['blur', 'Blurred'], ['shift', 'Moved sideways']].forEach(function (q) { var lo = 0, hi = q[0] === 'shift' ? 6 : 5; for (var i = 0; i < 22; i++) { var m = (lo + hi) / 2; if (C.psnr(scene, hurt(q[0], m)) > T0) lo = m; else hi = m; } var b = hurt(q[0], lo); row.appendChild(H('div', {}, [pic(b), H('b', { style: 'margin-top:.5rem' }, q[1]), 'PSNR ' + F(C.psnr(scene, b), 1) + ' dB', H('small', {}, 'SSIM ' + F(C.ssim(scene, b, PW), 2))])); }); el.appendChild(row);
  });
  V.fig('runs', function (el) {
    var r = 'the cat sat on the red mat'.split(' '), h = 'a cat sat on a red rug'.split(' '), g = [], px = function (i) { return 40 + i * 100; }; g.push(T(8, 20, 'What a person wrote', 'sm dim'), T(8, 190, 'What the machine wrote', 'sm dim')); [[r, 32], [h, 146]].forEach(function (q) { q[0].forEach(function (w, i) { var hit = r[i] === h[i]; g.push(R(px(i), q[1], 88, 30, hit ? 't2' : 'pn', { rx: 2 })); g.push(T(px(i) + 44, q[1] + 20, w, 'm b')); }); }); r.forEach(function (w, i) { if (w === h[i]) g.push(L(px(i) + 44, 64, px(i) + 44, 144, 's2')); }); g.push(P('M' + (px(1) + 4) + ' 96H' + (px(3) + 84), 's6', { style: 'stroke-width:3' }), T(px(2) + 58, 90, 'a run of three', 'sm'), T(px(5) + 58, 100, 'one alone', 'sm')); put(el, S(760, 200), g);
  });
  /* ---------- tensors: faults and the tests that see them ---------- */
  var ten = (function () { var r = C.rng(11), a = []; for (var i = 0; i < 256; i++) a.push(C.gauss(r) * (i % 16 < 2 ? 1.6 : .8)); return a; })();
  var FA = { same: ['A perfect copy', function (a) { return a.slice(); }], fp16: ['Rounded to float16', function (a) { return a.map(function (x) { var e = M.floor(M.log2(M.abs(x))), u = M.pow(2, e - 10); return M.round(x / u) * u; }); }], int8: ['Rounded to 8 bits', function (a) { return C.quantize(a, 8); }], int4: ['Rounded to 4 bits', function (a) { return C.quantize(a, 4); }], twice: ['Multiplied by 2', function (a) { return a.map(function (x) { return 2 * x; }); }], shift: ['Everything +0.5', function (a) { return a.map(function (x) { return x + .5; }); }], one: ['One element broken', function (a) { a = a.slice(); a[37] = a[37] + 5; return a; }], swap: ['Rows swapped', function (a) { return a.slice(16).concat(a.slice(0, 16)); }], flip: ['Sign flipped', function (a) { return a.map(function (x) { return -x; }); }] };
  function tests(a, b) { return [['Cosine', C.cosine(a, b), function (v) { return v > .99; }, 3], ['Relative error', C.rel(a, b), function (v) { return v < .01; }, 4], ['SQNR (dB)', C.sqnr(a, b), function (v) { return v > 40; }, 1], ['Max error', C.maxabs(a, b), function (v) { return v < .02; }, 4], ['allclose', C.close(a, b, 1e-3, 1e-3), function (v) { return v === 1; }, 2], ['Pearson', C.pearson(a, b), function (v) { return v > .99; }, 3]]; }
  V.faults = function (k) { return tests(ten, FA[k][1](ten)); };
  V.fig('blind', function (el) {
    var ks = Object.keys(FA).slice(1), g = [], n = tests(ten, ten); n.forEach(function (q, j) { g.push(T(262 + j * 92, 20, q[0], 'm b sm')); });
    ks.forEach(function (k, i) { var y = 32 + i * 29, t = V.faults(k); g.push(T(196, y + 18, FA[k][0], 'e')); t.forEach(function (q, j) { var ok = q[2](q[1]); g.push(R(218 + j * 92, y, 88, 25, ok ? 'pn' : 't5')); g.push(T(262 + j * 92, y + 17, ok ? 'fine' : 'alarm', 'm' + (ok ? ' dim' : ' b'))); }); }); put(el, S(780, 270), g);
  });
  V.fig('forest', function (el) {
    var r = C.rng(4), g = [], x = V.lin(.68, 1, 90, 730), tr = .86, miss = 0; g.push(L(x(tr), 12, x(tr), 268, 'ndl')); range(20).forEach(function (i) { var k = 0; for (var j = 0; j < 100; j++) k += r() < tr ? 1 : 0; var w = C.wilson(k, 100), ok = w[0] <= tr && w[1] >= tr, y = 20 + i * 12.4; if (!ok) miss++; g.push(L(x(w[0]), y, x(w[1]), y, ok ? 's2' : 's5')); g.push(D(x(k / 100), y, 3.6, ok ? 'f2' : 'f5')); }); [.7, .75, .8, .85, .9, .95, 1].forEach(function (v) { g.push(T(x(v), 288, pc(v), 'm sm dim')); }); g.push(L(90, 272, 730, 272, 'ax'), T(x(tr) + 8, 12, 'true skill, 86%', 'sm b'), T(8, 24, 'Test 1', 'sm'), T(8, 260, 'Test 20', 'sm')); put(el, S(760, 296), g);
  });
  V.fig('axis', function (el) {
    var g = [], a = [.9, .91, .914]; [['The slide', V.lin(.895, .915, 210, 20)], ['The same numbers', V.lin(0, 1, 210, 20)]].forEach(function (q, j) { var o = 20 + j * 380; g.push(T(o, 14, q[0], 'b')); a.forEach(function (v, i) { var y = q[1](v); g.push(R(o + 20 + i * 104, y, 74, 210 - y, i === 2 ? 'f5' : 't1')); g.push(T(o + 57 + i * 104, 228, ['Old', 'Rival', 'Ours'][i], 'm')); g.push(T(o + 57 + i * 104, y - 6, F(v * 100, 1), 'm sm b')); }); g.push(L(o, 210, o + 330, 210, 'ax')); }); put(el, S(760, 238), g);
  });

  /* ================= labs ================= */
  /* ---- choosing ---- */
  var PICK = {
    number: ['A number', { typical: ['Typical size of a miss', ['mae', 'bias', 'medae']], big: ['Rare big misses', ['rmse', 'maxabs', 'mae']], side: ['Too low is worse than too high', ['pinball', 'bias']], compare: ['Comparing series of different size', ['mase', 'r2', 'mae']] }],
    yes: ['Yes or no', { miss: ['A miss', ['recall', 'ratp', 'ap']], alarm: ['A false alarm', ['precision', 'ratp', 'specificity']], both: ['Both, and “yes” is rare', ['mcc', 'f1', 'ap']], even: ['Both, and classes are even', ['accuracy', 'roc']] }],
    chance: ['A chance, such as 70%', { honest: ['It is acted on as a chance', ['brier', 'ece', 'logloss']], order: ['Only the order matters', ['roc', 'ap']], range: ['It is a range of values', ['coverage', 'crps', 'pinball']] }],
    list: ['A ranked list', { first: ['The first good hit', ['mrr', 'patk']], page: ['A good first page', ['ndcg', 'patk']], all: ['Nothing may be missing', ['ratk', 'maplist']] }],
    box: ['Boxes in a picture', { compare: ['Comparing detectors', ['detap', 'ar']], one: ['One fixed setting in use', ['precision', 'recall', 'iou']], track: ['Following things in video', ['hota', 'detap']] }],
    mask: ['Outlined shapes', { area: ['The area', ['miou', 'dice']], edge: ['The edge', ['bf1', 'hausdorff', 'dice']], each: ['Counting each object', ['pq', 'detap']] }],
    image: ['A made or repaired picture', { same: ['It must equal the original', ['psnr', 'ssim']], look: ['It must look right', ['lpips', 'winrate']], crowd: ['A whole generator', ['cmmd', 'fid', 'winrate']], prompt: ['It must match the words', ['clipscore', 'winrate']] }],
    text: ['Text', { trans: ['Translation', ['comet', 'chrf', 'bleu']], speech: ['Speech to text', ['wer']], open: ['Open-ended answers', ['winrate', 'kappa']], base: ['A model during training', ['perplexity', 'logloss']] }],
    tensor: ['A copy of a tensor', { round: ['Rounded or compressed', ['sqnr', 'maxabs', 'relerr']], port: ['Moved to other code or hardware', ['allclose', 'maxabs', 'relerr']], prob: ['Output chances of two models', ['kl', 'js']], embed: ['Embeddings', ['cosine', 'spearman']] }]
  };
  V.lab('picker', {
    title: 'Ask at the counter', ask: 'Say what comes out of your model, then what matters most. The first instrument is the one to report. The others watch what it cannot see.',
    controls: [{ k: 'a', label: 'What comes out?', type: 'pick', opts: Object.keys(PICK).map(function (k) { return [k, PICK[k][0]]; }), v: 'yes' }], init: function (st) { st.b = ''; },
    draw: function (st, el, say, V, api) {
      var q = PICK[st.a][1], ks = Object.keys(q); if (!q[st.b]) st.b = ks[0]; el.appendChild(H('div', { class: 'ct ct-seg', style: 'margin-bottom:1rem' }, [H('span', { class: 'cl' }, 'What matters most?'), H('div', { class: 'seg', role: 'radiogroup' }, ks.map(function (k) { return H('button', { type: 'button', role: 'radio', 'aria-checked': k === st.b, on: { click: function () { st.b = k; api.redraw(); } } }, q[k][0]); }))]));
      var by = {}; (window.METERS || []).forEach(function (m) { by[m.id] = m; }); el.appendChild(H('div', { class: 'recs' }, q[st.b][1].map(function (id, i) { var m = by[id]; if (!m) return null; return H('a', { href: m.g + '.html#m-' + id }, [V.dial(m.v, { best: m.best }), H('div', {}, [H('b', {}, m.n), H('br'), H('span', {}, m.q)])]); })));
      var m = by[q[st.b][1][0]]; if (m) say('<p>Report <b>' + m.n + '</b>. What it cannot see: ' + m.blind.charAt(0).toLowerCase() + m.blind.slice(1) + '.</p>');
    }
  });

  /* ---- numbers ---- */
  V.lab('outlier', {
    title: 'One bad day', ask: 'Twelve temperature forecasts. Eleven are decent. Make the eighth worse and watch who panics.',
    controls: [{ k: 'e', label: 'Miss on day 8 (degrees)', min: 0, max: 24, step: .5, v: 1.5 }],
    draw: function (st, el, say) {
      var t = [14, 15, 17, 16, 18, 21, 20, 19, 17, 18, 16, 15], e = [1, -1.5, .5, 2, -1, 1, -2, st.e, 1.5, -.5, -1, 1], p = t.map(function (v, i) { return v + e[i]; }), y = V.lin(8, 46, 250, 16), g = V.axes({ x: 34, y: 16, w: 390, h: 234, sy: y, sx: V.lin(1, 12, 54, 408), xt: range(12, function (i) { return i + 1; }), yt: [10, 20, 30, 40], yf: function (v) { return v + '°'; } });
      t.forEach(function (v, i) { var x = 54 + i * 354 / 11; g.push(L(x, y(v), x, y(p[i]), 's5')); g.push(D(x, y(v), 4, 'fi')); g.push(D(x, y(p[i]), 4, 'f5')); }); var ms = [['Median error', C.medae(t, p)], ['MAE', C.mae(t, p)], ['Huber, δ = 2', C.huber(t, p, 2)], ['RMSE', C.rmse(t, p)]], x = V.lin(0, 8, 560, 730); ms.forEach(function (q, i) { var Y0 = 46 + i * 50; g.push(T(550, Y0 + 15, q[0], 'e')); g.push(R(560, Y0, x(q[1]) - 560, 22, ['f2', 'f1', 'f6', 'f5'][i])); g.push(T(x(q[1]) + 6, Y0 + 16, F(q[1], 2), 'b')); }); put(el, S(760, 290), g.concat(key(54, 284, [['fi', 'what happened'], ['f5', 'what was forecast']])));
      say('<p>One day in twelve adds <b>' + F(st.e / 12, 2) + '</b> to the MAE. In the MSE it adds ' + F(st.e * st.e / 12, 1) + ', which leaves RMSE at <b>' + F(ms[3][1], 2) + '</b>. The median ' + (st.e > 3 ? 'does not care.' : 'hardly moves.') + '</p><p>None of them is wrong. If a miss of 20 degrees ruins a harvest, RMSE is telling you the truth. If day 8 was a broken thermometer, the median is.</p>');
    }
  });
  V.lab('percent', {
    title: 'The unfair percentage', ask: 'You will sell 100 loaves. Guess a number, and see what the two percentage scores think.',
    controls: [{ k: 'g', label: 'Your guess', min: 0, max: 300, step: 5, v: 150 }],
    draw: function (st, el, say) {
      var x = V.lin(0, 300, 50, 740), y = V.lin(0, 200, 210, 14), g = V.axes({ x: 50, y: 14, w: 690, h: 196, sx: x, sy: y, xt: [0, 50, 100, 150, 200, 250, 300], yt: [0, 50, 100, 150, 200], yf: function (v) { return v + '%'; }, xl: 'your guess (the truth is 100)' }); [['mape', 's1'], ['smape', 's4']].forEach(function (q) { g.push(P(V.poly(range(61, function (i) { return [x(i * 5), y(C[q[0]]([100], [i * 5]))]; })), q[1])); g.push(D(x(st.g), y(C[q[0]]([100], [st.g])), 5.5, q[0] === 'mape' ? 'f1' : 'f4')); }); g.push(L(x(st.g), 14, x(st.g), 210, 'ln dash')); put(el, S(760, 262), g.concat(key(56, 256, [['f1', 'MAPE'], ['f4', 'sMAPE']])));
      var a = C.mape([100], [st.g]), b = C.smape([100], [st.g]), m = 200 - st.g; say('<p>MAPE <b>' + F(a, 0) + '%</b>, sMAPE <b>' + F(b, 0) + '%</b>.' + (m >= 0 && m !== st.g ? ' A guess of ' + m + ' is off by just as much, and sMAPE gives it ' + F(C.smape([100], [m]), 0) + '%.' : '') + '</p><p>With MAPE, guessing too low can never cost more than 100%, while too high has no limit. A model tuned on it learns to guess low. sMAPE leans the other way.</p>');
    }
  });
  V.lab('spread', {
    title: 'Same mistakes, better grade', ask: 'The errors in this lab never change. Only the range of house sizes in the test set does.',
    controls: [{ k: 's', label: 'Spread of the true values', min: 1, max: 10, step: .5, v: 6 }],
    draw: function (st, el, say) {
      var r = C.rng(4), t = [], p = []; range(80, function () { var u = C.gauss(r); t.push(20 + st.s * u); p.push(t[t.length - 1] + 2.4 * C.gauss(r)); }); var x = V.lin(-8, 48, 40, 400), y = V.lin(-8, 48, 280, 10), g = [R(40, 10, 360, 270, 'no'), L(40, 280, 400, 10, 'ln dash')]; t.forEach(function (v, i) { g.push(D(x(v), y(p[i]), 3.4, 'f1', { opacity: .7 })); }); g.push(T(400, 298, 'truth', 'e sm'), T(46, 26, 'guess', 'sm')); var a = C.r2(t, p), b = C.rmse(t, p), w = H('div', { class: 'two' }); w.appendChild(S(420, 302, g)); w.appendChild(V.dials([['R²', F(a, 2), M.max(0, a)], ['RMSE', F(b, 2), b / 10, 'lo', 'same errors']], 'sp')); el.appendChild(w);
      say('<p>R² compares your errors with the spread of the data. ' + (a < .3 ? 'With so little spread there is not much to explain, so the grade is poor.' : 'More spread, better grade.') + ' The model has not changed, and RMSE knows it.</p>');
    }
  });
  var DEM = (function () { var r = C.rng(9); return range(60, function () { return M.round(100 + 18 * C.gauss(r)); }); })();
  V.lab('bakery', {
    title: 'How many loaves?', ask: 'Sixty days of demand, about 100 loaves a day. Too few and customers leave. Too many and bread goes stale. What should the forecast be?',
    controls: [{ k: 'c', label: 'A lost sale costs, compared with a stale loaf', min: 1, max: 9, v: 4, f: function (v) { return v + '×'; } }, { k: 'n', label: 'Loaves baked each day', min: 60, max: 150, v: 100 }],
    draw: function (st, el, say) {
      var cost = function (n) { return C.mean(DEM.map(function (d) { return d > n ? st.c * (d - n) : n - d; })); }, x = V.lin(60, 150, 50, 740), mx = M.max(cost(60), cost(150)), y = V.lin(0, mx, 150, 12), g = [], best = 60; for (var n = 60; n <= 150; n++) if (cost(n) < cost(best)) best = n; g.push(P(V.poly(range(91, function (i) { return [x(60 + i), y(cost(60 + i))]; })), 's1')); g.push(L(50, 150, 740, 150, 'ax')); var cnt = {}; DEM.forEach(function (d) { var k = M.round(d / 2) * 2; cnt[k] = (cnt[k] || 0) + 1; g.push(D(x(k), 160 + cnt[k] * 9, 3.6, d > st.n ? 'f5' : 'f2')); }); [60, 80, 100, 120, 140].forEach(function (v) { g.push(T(x(v), 246, v, 'm sm dim')); }); g.push(L(x(st.n), 6, x(st.n), 232, 'ndl'), L(x(best), 20, x(best), 150, 'ln dash'), T(x(best) + 6, 28, 'cheapest: ' + best, 'b sm'), T(50, 10, 'average cost per day', 'sm')); put(el, S(760, 276), g.concat(key(56, 270, [['f2', 'days with enough bread'], ['f5', 'days sold out']])));
      say('<p>Baking ' + st.n + ' costs <b>' + F(cost(st.n), 1) + '</b> stale loaves a day on average, and the cheapest choice is <b>' + best + '</b>.</p><p>At ' + st.c + ' to 1, aim for the number that is enough on ' + pc(st.c / (st.c + 1)) + ' of days. That cost is the pinball loss, up to a constant. With 1 to 1 it is plain MAE and the answer is the median.</p>');
    }
  });

  /* ---- classes ---- */
  V.lab('crate', {
    title: 'Four piles', ask: 'The machine gives each apple a score for “rotten”. You decide from which score on it goes in the bin.',
    controls: [{ k: 't', label: 'Throw out from a score of', min: .02, max: .98, step: .02, v: .5, f: function (v) { return v.toFixed(2); } }],
    draw: function (st, el, say) {
      var c = C.count(Y, Z, st.t), g = [], pos = { tp: [10, 'Found', 0], fp: [195, 'False alarms', 0], fn: [380, 'Missed', 0], tn: [565, 'Left alone', 0] }; Object.keys(pos).forEach(function (k) { g.push(R(pos[k][0], 26, 180, 150, 'pn')); g.push(T(pos[k][0] + 4, 18, pos[k][1] + ': ' + c[k], 'b')); }); Y.forEach(function (b, i) { var f = Z[i] >= st.t, k = f ? (b ? 'tp' : 'fp') : b ? 'fn' : 'tn', n = pos[k][2]++; g.push(apple(pos[k][0] + 13 + n % 11 * 15.4, 42 + M.floor(n / 11) * 15.4, 6.2, b, false)); }); put(el, S(760, 184), g); el.appendChild(V.five(c, 'cr'));
      say('<p>' + (c.tp + c.fp ? 'Of ' + (c.tp + c.fp) + ' thrown out, ' + c.tp + ' were rotten: precision <b>' + F(C.prec(c), 2) + '</b>. ' : 'Nothing is thrown out, so precision has nothing to divide. ') + 'Of 10 rotten ones, ' + c.tp + ' were caught: recall <b>' + F(C.rec(c), 2) + '</b>.</p><p>Accuracy is ' + F(C.acc(c), 2) + '. A machine that never throws anything out gets 0.90.</p>');
    }
  });
  V.lab('rare', {
    title: 'A good test for a rare thing', ask: 'A thousand people take a test. Make the illness rarer and leave the test as it is.',
    controls: [{ k: 'p', label: 'How many of 1,000 are ill', min: 1, max: 500, v: 10 }, { k: 'r', label: 'Recall (sensitivity)', min: 50, max: 100, v: 90, f: function (v) { return v + '%'; } }, { k: 's', label: 'Specificity', min: 50, max: 100, step: .5, v: 95, f: function (v) { return v + '%'; } }],
    draw: function (st, el, say) {
      var tp = M.round(st.p * st.r / 100), fn = st.p - tp, fp = M.round((1000 - st.p) * (1 - st.s / 100)), g = []; range(1000).forEach(function (i) { var c = i < tp ? 'f2' : i < tp + fp ? 'f4' : i < tp + fp + fn ? 'f5' : 'sk'; g.push(R(6 + M.floor(i / 20) * 15, 6 + i % 20 * 11, 12.4, 8.6, c)); }); put(el, S(760, 254), g.concat(key(6, 248, [['f2', 'ill, found'], ['f4', 'healthy, alarmed'], ['f5', 'ill, missed'], ['sk', 'healthy, left alone']])));
      say('<p>' + (tp + fp) + ' people get a positive result and <b>' + tp + '</b> of them are ill. Precision: <b>' + pc(tp / M.max(1, tp + fp)) + '</b>.</p><p>Recall and specificity describe the test. Precision describes the test <em>and</em> the crowd. A score measured on a half-and-half dataset will not survive contact with a rare event.</p>');
    }
  });
  V.lab('average', {
    title: 'Whose average?', ask: 'A sorter knows three fruits. There are 900 apples, 90 pears and only 10 quinces. Make it bad at quinces.',
    controls: [{ k: 'q', label: 'Quinces it recognises', min: 0, max: 10, v: 2 }, { k: 'p', label: 'Pears it recognises', min: 0, max: 90, step: 5, v: 75 }],
    draw: function (st, el, say) {
      var n = [900, 90, 10], ok = [880, st.p, st.q], pred = [880 + (90 - st.p) + (10 - st.q), st.p + 20, st.q], f = n.map(function (v, i) { return 2 * ok[i] / (v + pred[i]); }), mac = C.mean(f), mic = C.sum(ok) / 1000, we = C.sum(f.map(function (v, i) { return v * n[i]; })) / 1000, g = []; ['Apples, 900', 'Pears, 90', 'Quinces, 10'].forEach(function (s, i) { var y = 12 + i * 34; g.push(T(120, y + 16, s, 'e')); g.push(R(130, y, 210, 22, 'sk')); g.push(R(130, y, 210 * f[i], 22, 'f' + (i + 1))); g.push(T(350, y + 16, 'F1 ' + F(f[i], 2), 'b')); }); var w = H('div', { class: 'two' }); w.appendChild(S(420, 116, g, { class: 'fit' })); w.appendChild(V.dials([['Macro', F(mac, 2), mac, 'hi', 'each fruit counts once'], ['Weighted', F(we, 2), we, 'hi', 'by how common'], ['Micro', F(mic, 2), mic, 'hi', 'every piece counts once']], 'av')); el.appendChild(w);
      say('<p>Micro average <b>' + F(mic, 3) + '</b>, macro average <b>' + F(mac, 3) + '</b>. ' + (st.q < 4 ? 'Quinces are nearly forgotten, and only the macro average shows it.' : '') + '</p><p>When each item has exactly one label, micro F1 is the same number as accuracy. If a paper says “F1” with several classes and does not say which average, ask.</p>');
    }
  });

  /* ---- thresholds ---- */
  function roc(d) { return range(141, function (i) { var t = 5.5 - i * .08; return [1 - C.Phi(t), 1 - C.Phi(t - d)]; }); }
  V.rocap = function (d, p) { var a = 0, k = roc(d), q = 0; k.forEach(function (v) { var pr = p * v[1] / (p * v[1] + (1 - p) * v[0]); a += (v[1] - q) * pr; q = v[1]; }); return a; };
  V.lab('curves', {
    title: 'Two curves, one model', ask: 'Both curves come from the same scores. Make positives rarer and see which one notices.',
    controls: [{ k: 'd', label: 'How well scores separate the groups', min: 0, max: 4, step: .1, v: 2 }, { k: 'p', label: 'Share of positives', min: -3, max: -.301, step: .05, v: -.301, f: function (v) { return pc(M.pow(10, v), v < -1.7 ? 1 : 0); } }],
    draw: function (st, el, say) {
      var p = M.pow(10, st.p), k = roc(st.d), g = [], auc = C.Phi(st.d / M.SQRT2), ap = V.rocap(st.d, p), sx = V.lin(0, 1, 46, 346), sx2 = V.lin(0, 1, 436, 736), y = V.lin(0, 1, 290, 20); g = g.concat(V.axes({ x: 46, y: 20, w: 300, h: 270, sx: sx, sy: y, xt: [0, .5, 1], yt: [0, .5, 1], xl: 'false alarms among negatives' }), V.axes({ x: 436, y: 20, w: 300, h: 270, sx: sx2, sy: y, xt: [0, .5, 1], yt: [0, .5, 1], xl: 'recall' })); g.push(T(46, 10, 'ROC curve: recall against false alarms', 'b sm'), T(436, 10, 'Precision against recall', 'b sm')); g.push(L(46, 290, 346, 20, 'ln dash'), L(436, y(p), 736, y(p), 'ln dash')); g.push(P(V.poly(k.map(function (v) { return [sx(v[0]), y(v[1])]; }).concat([[346, 20]])) + 'L346 290L46 290Z', 't2', { opacity: .6 })); var pts = k.map(function (v) { return [sx2(v[1]), y(p * v[1] / (p * v[1] + (1 - p) * v[0]))]; }); g.push(P(V.poly(pts) + 'L736 290L436 290Z', 't6', { opacity: .6 })); g.push(T(210, 200, 'area ' + F(auc, 2), 'm b lg'), T(540, 270, 'area ' + F(ap, 2), 'm b lg')); put(el, S(760, 330), g);
      say('<p>ROC AUC is <b>' + F(auc, 2) + '</b> whatever the share of positives. Average precision is <b>' + F(ap, 2) + '</b>, and a coin would get ' + F(p, p < .1 ? 3 : 2) + '.</p><p>That is a property, not a flaw, of either. ROC describes the scores. Precision against recall describes what your alarm list will look like. The dashed lines show pure guessing.</p>');
    }
  });
  V.lab('cost', {
    title: 'Let the bill decide', ask: 'Put a price on each kind of mistake. The best place for the line follows.',
    controls: [{ k: 'm', label: 'Price of a rotten apple shipped', min: 1, max: 30, v: 10, f: function (v) { return v + ' coins'; } }, { k: 'f', label: 'Price of a good apple binned', min: 1, max: 30, v: 2, f: function (v) { return v + ' coins'; } }],
    draw: function (st, el, say) {
      var co = function (t) { var c = C.count(Y, Z, t); return c.fn * st.m + c.fp * st.f; }, ts = range(100, function (i) { return .01 + i * .01; }), v = ts.map(co), mn = M.min.apply(null, v), bs = ts.filter(function (t, i) { return v[i] === mn; }), best = bs[M.floor(bs.length / 2)], none = 10 * st.m, x = V.lin(0, 1, 50, 740), y = V.lin(0, M.max(none, mn) * 1.7, 230, 14), g = V.axes({ x: 50, y: 14, w: 690, h: 216, sx: x, sy: y, xt: [0, .2, .4, .6, .8, 1], yt: [0, M.round(none / 2), none], xl: 'throw out from a score of' }); g.push(V.s('clipPath', { id: 'ccp' }, R(50, 14, 690, 217, ''))); g.push(P(V.poly(ts.map(function (t, i) { return [x(t), y(v[i])]; })), 's5', { 'clip-path': 'url(#ccp)' })); g.push(L(50, y(none), 740, y(none), 'ln dash'), T(740, y(none) - 6, 'no machine at all: ' + none + ' coins', 'e sm'), L(x(best), 14, x(best), 230, 'ndl'), T(x(best) + 8, 28, 'best line: ' + best.toFixed(2), 'b')); put(el, S(760, 268), g); var c = C.count(Y, Z, best);
      say('<p>At ' + best.toFixed(2) + ' the crate costs <b>' + mn + '</b> coins: ' + c.fn + ' shipped, ' + c.fp + ' binned for nothing. F1 there is ' + F(C.fbeta(c), 2) + '. F1 never asked about prices.</p>' + '<p>If the scores were honest chances, you would not need the curve: the line belongs at ' + F(st.f / (st.f + st.m), 2) + ', the false-alarm price over the sum of both prices.</p>');
    }
  });

  /* ---- calibration ---- */
  var LG = (function () { var r = C.rng(17), z = [], y = []; range(3000, function () { var v = C.gauss(r) * 1.7; z.push(v); y.push(r() < 1 / (1 + M.exp(-v)) ? 1 : 0); }); return { z: z, y: y }; })();
  function bars(b, n, x0, w, h) { var g = [R(x0, 10, w, h, 'no'), L(x0, 10 + h, x0 + w, 10, 'ln dash')], bw = w / b.length; b.forEach(function (q, i) { if (!q.n) return; var a = q.y / q.n, m = q.p / q.n; g.push(R(x0 + i * bw + 1, 10 + h * (1 - a), bw - 2, h * a, 't2')); g.push(R(x0 + i * bw + 1, 10 + h * (1 - M.max(a, m)), bw - 2, h * M.abs(a - m), 't5', { opacity: .8 })); }); g.push(T(x0, h + 26, 'said 0%', 'sm dim'), T(x0 + w, h + 26, 'said 100%', 'e sm dim'), T(x0 + 6, 24, 'happened', 'sm')); return g; }
  V.lab('honest', {
    title: 'Loud and shy forecasters', ask: '3,000 forecasts. Turn the knob to make the same forecaster bolder or more timid. The order of the forecasts never changes.',
    controls: [{ k: 't', label: 'Boldness', min: .3, max: 3, step: .1, v: 2.2, f: function (v) { return v < .95 ? 'timid' : v > 1.05 ? 'bold' : 'honest'; } }],
    draw: function (st, el, say) {
      var p = LG.z.map(function (v) { return 1 / (1 + M.exp(-v * st.t)); }), e = C.ece(LG.y, p), b = C.brier(LG.y, p), a = C.auc(LG.y, p), w = H('div', { class: 'two' }); w.appendChild(S(400, 290, bars(C.bins(LG.y, p, 10), 10, 20, 360, 250), { class: 'fit' })); w.appendChild(V.dials([['ECE', F(e, 3), e / .25, 'lo'], ['Brier', F(b, 3), b / .3, 'lo'], ['Log loss', F(C.logloss(LG.y, p), 2), C.logloss(LG.y, p), 'lo'], ['ROC AUC', F(a, 3), a]], 'ho')); el.appendChild(w);
      say('<p>' + (st.t > 1.05 ? 'Too bold: when it says 90%, it happens less often. ' : st.t < .95 ? 'Too timid: it knows more than it admits. ' : 'What it says is what happens. ') + 'ECE is <b>' + F(e, 3) + '</b>. ROC AUC stays at <b>' + F(a, 3) + '</b>, because only the order counts there.</p><p>This knob is a real repair. <strong>Temperature scaling</strong> finds the setting that fits a held-out set, and changes no decision made at 50%. Red shows the gap between what was said and what happened.</p>');
    }
  });
  V.lab('proper', {
    title: 'Does lying pay?', ask: 'You believe rain has a certain chance. You may announce any other number. Which announcement expects the best score?',
    controls: [{ k: 'q', label: 'What you really believe', min: .05, max: .95, step: .05, v: .7, f: function (v) { return pc(v); } }],
    draw: function (st, el, say) {
      var q = st.q, fs = [['Distance |p − y|', function (p) { return q * (1 - p) + (1 - q) * p; }, 's5', 'f5'], ['Brier (p − y)²', function (p) { return q * (1 - p) * (1 - p) + (1 - q) * p * p; }, 's2', 'f2']], x = V.lin(0, 1, 50, 740), y = V.lin(0, 1, 220, 14), g = V.axes({ x: 50, y: 14, w: 690, h: 206, sx: x, sy: y, xt: [0, .25, .5, .75, 1], xf: pc, yt: [0, .5, 1], xl: 'what you announce' }); g.push(L(x(q), 14, x(q), 220, 'ln dash'), T(x(q) + (q > .8 ? -6 : 6), 26, 'your belief', q > .8 ? 'e sm' : 'sm')); fs.forEach(function (f) { var ps = range(101, function (i) { return i / 100; }), b = ps.reduce(function (a, p) { return f[1](p) < f[1](a) - 1e-12 ? p : a; }, 0); g.push(P(V.poly(ps.map(function (p) { return [x(p), y(f[1](p))]; })), f[2])); g.push(D(x(b), y(f[1](b)), 6, f[3])); }); put(el, S(760, 268), g.concat(key(56, 262, [['f5', 'expected distance'], ['f2', 'expected Brier score']])));
      say('<p>Under the plain distance you do best by announcing <b>' + (q > .5 ? '100%' : q < .5 ? '0%' : 'anything at all') + '</b>. Under the Brier score you do best by announcing <b>' + pc(q) + '</b>, which is the truth.</p><p>A score that rewards honesty is called <strong>proper</strong>. Brier and log loss are. Accuracy and distance are not.</p>');
    }
  });
  function fair(n, k, seed) { var r = C.rng(seed), y = [], p = []; range(n, function () { var v = r(); p.push(v); y.push(r() < v ? 1 : 0); }); return C.bins(y, p, k); }
  V.eceNull = function (n, k, R0) { return C.mean(range(R0 || 40, function (i) { var b = fair(n, k, 100 + i); return C.sum(b.map(function (q) { return M.abs(q.y - q.p); })) / n; })); };
  V.lab('bins', {
    title: 'An honest forecaster in the dock', ask: 'This forecaster is perfect by construction: events happen exactly as often as it says. What does ECE accuse it of?',
    controls: [{ k: 'n', label: 'Forecasts in the test', min: 1.7, max: 4, step: .1, v: 2.3, f: function (v) { return F(M.round(M.pow(10, v)), 0); } }, { k: 'k', label: 'Number of bins', min: 5, max: 50, step: 5, v: 15 }],
    draw: function (st, el, say) {
      var n = M.round(M.pow(10, st.n)), e = V.eceNull(n, st.k, 30), w = H('div', { class: 'two' }); w.appendChild(S(400, 290, bars(fair(n, st.k, 100), st.k, 20, 360, 250), { class: 'fit' })); w.appendChild(V.dials([['ECE', F(e, 3), e / .25, 'lo', 'average of 30 such tests']], 'bi')); el.appendChild(w);
      say('<p>The true error is 0. ECE reports <b>' + F(e, 3) + '</b> from ' + F(n, 0) + ' forecasts in ' + st.k + ' bins, because each bin holds only about ' + F(n / st.k, 0) + ' of them and luck does the rest.</p><p>So always give the number of forecasts and bins, and compare models on the same ones.</p>');
    }
  });

  /* ---- ranking ---- */
  var RES = [['Growing apples in small gardens', 1], ['Apple shares fall 2%', 0], ['Fruit salad for forty', 0], ['Is my apple rotten inside?', 3], ['How to store apples all winter', 1], ['Pears: a history', 0], ['Brown core: signs and causes', 3], ['Apple picking near you', 0]];
  V.lab('list', {
    title: 'Sort the results', ask: 'Someone searched for “apple rotten inside”. Two pages answer the question, two are somewhat useful. Move them and watch each score.',
    controls: [{ k: 'x', label: 'Best order', type: 'button', run: function (st) { st.o.sort(function (a, b) { return RES[b][1] - RES[a][1]; }); } }, { k: 'z', label: 'Start again', type: 'button', run: function (st) { st.o = range(8); } }], init: function (st) { st.o = range(8); },
    draw: function (st, el, say, V, api) {
      var w = H('div', { class: 'two' }), ul = H('ol', { class: 'hitl' }), mv = function (i, d) { return function () { var t = st.o[i]; st.o[i] = st.o[i + d]; st.o[i + d] = t; api.redraw(); }; }; st.o.forEach(function (k, i) { ul.appendChild(H('li', { class: 'g' + RES[k][1] }, [H('b', {}, i + 1), H('span', {}, RES[k][0]), H('button', { type: 'button', 'aria-label': 'Move up', disabled: i ? null : '', on: { click: mv(i, -1) } }, '↑'), H('button', { type: 'button', 'aria-label': 'Move down', disabled: i < 7 ? null : '', on: { click: mv(i, 1) } }, '↓')])); }); w.appendChild(ul); var g = st.o.map(function (k) { return RES[k][1]; }), v = [['NDCG', C.ndcg(g)], ['MRR', C.rr(g)], ['MAP', C.apList(g)], ['P at 3', C.pat(g, 3)], ['Recall at 3', C.rat(g, 3)]]; w.appendChild(V.dials(v.map(function (q) { return [q[0], F(q[1], 2), q[1]]; }), 'li')); el.appendChild(w);
      say('<p>' + (v[1][1] === 1 && v[0][1] < .95 ? 'MRR is content with one useful page on top. NDCG is not, because the best pages are further down.' : 'NDCG gives a full answer a gain of 3 and a partial one 1. The others only know useful and useless.') + '</p><p>Dark bars mark full answers, pale bars partial ones.</p>');
    }
  });

  /* ---- boxes ---- */
  V.lab('overlap', {
    title: 'Push the box', ask: 'Green is the object. Move and stretch the red guess.',
    controls: [{ k: 'x', label: 'Sideways', min: -60, max: 330, step: 5, v: 40 }, { k: 'y', label: 'Down', min: -40, max: 80, step: 5, v: 20 }, { k: 'w', label: 'Width of the guess', min: 40, max: 240, step: 10, v: 140 }],
    draw: function (st, el, say) {
      var a = [120, 60, 260, 160], b = [120 + st.x, 60 + st.y, 120 + st.x + st.w, 160 + st.y], h = [M.min(a[0], b[0]), M.min(a[1], b[1]), M.max(a[2], b[2]), M.max(a[3], b[3])], g = [R(0, 0, 720, 250, 'sk'), R(h[0], h[1], h[2] - h[0], h[3] - h[1], 'no dash'), R(a[0], a[1], 140, 100, 't2', { opacity: .9 }), R(b[0], b[1], st.w, 100, 't5', { opacity: .7 }), L(190, 110, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, 'ln dash'), D(190, 110, 4, 'f2'), D((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, 4, 'f5')]; put(el, S(720, 250), g); var i = C.iou(a, b); el.appendChild(V.dials([['IoU', F(i, 2), i], ['GIoU', F(C.giou(a, b), 2), (C.giou(a, b) + 1) / 2], ['DIoU', F(C.diou(a, b), 2), (C.diou(a, b) + 1) / 2], ['CIoU', F(C.ciou(a, b), 2), (C.ciou(a, b) + 1) / 2]], 'ov'));
      say('<p>' + (i === 0 ? 'The boxes do not touch. IoU is 0 here, there, and anywhere to the right. The other three still know which way is home.' : i >= .5 ? 'At the usual threshold of 0.5 this counts as found.' : 'Below 0.5, so by the usual rule this is a miss <em>and</em> a false alarm.') + '</p>');
    }
  });
  var GT = [[40, 60, 130, 150], [180, 40, 250, 170], [300, 90, 400, 160], [450, 50, 530, 140], [590, 80, 690, 170]], DT = [[[42, 64, 134, 150], .95], [[120, 180, 180, 220], .9], [[186, 48, 256, 164], .82], [[312, 78, 396, 170], .74], [[30, 40, 120, 140], .66], [[458, 60, 544, 146], .58], [[600, 20, 660, 60], .41], [[610, 100, 720, 190], .33]];
  V.lab('hunt', {
    title: 'Mark the detector’s homework', ask: 'Five apples, eight guesses, taken from the surest down. How strict should the marking be?',
    controls: [{ k: 'i', label: 'Overlap needed to count', min: .5, max: .95, step: .05, v: .5, f: function (v) { return v.toFixed(2); } }],
    draw: function (st, el, say) {
      var d = DT.map(function (q) { return { b: q[0], s: q[1], im: 0 }; }), t = GT.map(function (b) { return { b: b, im: 0 }; }), m = C.match(d, t, st.i), g = [R(0, 0, 740, 236, 'sk')], pts = [], tp = 0; GT.forEach(function (b) { g.push(R(b[0], b[1], b[2] - b[0], b[3] - b[1], 't2', { rx: 30, opacity: .8 })); }); m.forEach(function (q, i) { var b = d[q.i].b; g.push(R(b[0], b[1], b[2] - b[0], b[3] - b[1], q.tp ? 's2' : 's5 dash')); g.push(T(b[0] + 3, b[1] - 5, (i + 1) + '. ' + F(d[q.i].s, 2), 'sm b')); if (q.tp) tp++; pts.push([tp / 5, tp / (i + 1)]); }); put(el, S(740, 236), g);
      var x = V.lin(0, 1, 46, 400), y = V.lin(0, 1, 180, 14), k = V.axes({ x: 46, y: 14, w: 354, h: 166, sx: x, sy: y, xt: [0, .2, .4, .6, .8, 1], yt: [0, .5, 1], xl: 'recall' }), env = pts.map(function (p, i) { return [p[0], M.max.apply(null, pts.slice(i).map(function (q) { return q[1]; }))]; }), path = [[46, y(env[0][1])]], pr = env[0][1]; env.forEach(function (e) { if (e[1] !== pr) { path.push([path[path.length - 1][0], y(e[1])]); pr = e[1]; } path.push([x(e[0]), y(e[1])]); }); k.push(P(V.poly(path) + 'L' + path[path.length - 1][0] + ' 180L46 180Z', 't6', { opacity: .7 })); pts.forEach(function (p) { k.push(D(x(p[0]), y(p[1]), 3.5, 'f6')); }); var ap = C.coco(d, t, st.i), mp = C.map5095(d, t), w = H('div', { class: 'two', style: 'margin-top:1rem' }); w.appendChild(S(420, 216, k, { class: 'fit' })); w.appendChild(V.dials([['AP at ' + st.i.toFixed(2), F(ap, 2), ap], ['AP over all ten', F(mp, 2), mp, 'hi', '0.50 to 0.95']], 'hu')); el.appendChild(w);
      say('<p>' + tp + ' of 8 guesses count. ' + (m[0].tp ? 'Guess 5 lands on an apple that guess 1 already claimed, so it is a false alarm even though the apple is there.' : 'At this strictness even guess 1, the surest, is not tight enough.') + '</p><p>The shaded area is AP. COCO repeats the marking at ten strictness levels and averages, which is why a tidy box pays.</p>');
    }
  });

  /* ---- masks ---- */
  V.lab('shape', {
    title: 'Five ways to be wrong', ask: 'Blue was missed, red is extra, green is right. Choose a kind of mistake and make it larger.',
    controls: [{ k: 'k', label: 'Mistake', type: 'seg', opts: [['shift', 'Moved'], ['shrink', 'Too small'], ['hole', 'Hole'], ['spike', 'Spike'], ['stray', 'Stray pixel']], v: 'shift' }, { k: 'a', label: 'How much', min: 0, max: 10, step: .5, v: 3 }],
    draw: function (st, el, say) {
      var A = blob(base), B = bad(st.k, st.k === 'shift' ? M.round(st.a) : st.a), w = H('div', { class: 'two' }), pa = C.mean(A.map(function (v, i) { return v === B[i] ? 1 : 0; })), h = C.hausdorff(A, B, 60); w.appendChild(S(420, 282, maskSvg(A, B, 420), { class: 'fit' })); w.appendChild(V.dials([['Pixel accuracy', F(pa, 3), pa], ['IoU', F(C.miou(A, B), 2), C.miou(A, B)], ['Dice', F(C.dice(A, B), 2), C.dice(A, B)], ['Boundary F1', F(C.bf1(A, B, 60, 1), 2), C.bf1(A, B, 60, 1), 'hi', 'within 1 pixel'], ['Hausdorff', F(h, 1), h / 35, 'lo', 'pixels']], 'sh')); el.appendChild(w);
      say('<p>' + { shift: 'Moving hurts everything a little, and the outline score most.', shrink: 'Too small all round: the area scores fade gently while the outline score drops as soon as the edge is more than a pixel off.', hole: 'The outer edge is perfect. Area scores feel the hole, and Hausdorff measures from the new inner edge.', spike: 'A thin spike has hardly any area. Only the outline scores mind, and Hausdorff minds a lot.', stray: 'One pixel in the corner. Four scores shrug. Hausdorff jumps to ' + F(h, 0) + ', which is why people report the 95th percentile.' }[st.k] + '</p><p>Pixel accuracy counts the empty background as right answers, so it never looks bad here.</p>');
    }
  });

  /* ---- images ---- */
  V.lab('damage', {
    title: 'Hurt the picture', ask: 'Which damage bothers you, and which bothers the instruments?',
    controls: [{ k: 'k', label: 'Damage', type: 'seg', opts: [['blur', 'Blur'], ['noise', 'Grain'], ['light', 'Brighter'], ['shift', 'Moved'], ['blocks', 'Blocks']], v: 'shift' }, { k: 'a', label: 'How much', min: 0, max: 5, step: .5, v: 1 }],
    draw: function (st, el, say) { var b = hurt(st.k, st.a), w = H('div', { class: 'two' }), p = C.psnr(scene, b), s = C.ssim(scene, b, PW); w.appendChild(H('div', { class: 'two' }, [pic(scene), pic(b)])); w.appendChild(V.dials([['PSNR', isFinite(p) ? F(p, 1) + ' dB' : '∞', (p - 10) / 35], ['SSIM', F(s, 2), s]], 'da')); el.appendChild(w); say('<p>' + { shift: 'Move the picture by a single pixel and most people see no change. Both scores fall, because each pixel is compared with its new neighbour.', blur: 'Blur removes what you look at and keeps the average, so PSNR stays fairly kind.', noise: 'Grain is visible everywhere. SSIM dislikes it in flat areas such as the sky.', light: 'SSIM forgives even light. PSNR counts it at every pixel.', blocks: 'This is what strong compression does. Both see it.' }[st.k] + '</p>'); }
  });
  function cloud(kind, n, seed) { var r = C.rng(seed); return range(n, function () { var a = C.gauss(r), b = C.gauss(r); if (kind === 'ring') { var t = r() * 2 * M.PI; return [M.SQRT2 * M.cos(t) + .06 * a, M.SQRT2 * M.sin(t) + .06 * b]; } if (kind === 'off') return [a + .9, b + .5]; if (kind === 'few') return [a * .35 + .3, b * .35]; return [a, b]; }); }
  V.freNull = function (n) { return C.mean(range(30, function (i) { return C.frechet(cloud('good', 4000, 1), cloud('good', n, 50 + i)); })); };
  V.lab('cloud', {
    title: 'Two crowds of pictures', ask: 'Each dot is a picture, placed by what it shows. Fréchet distance compares only the centre and the spread of the two crowds.',
    controls: [{ k: 'k', label: 'The generator', type: 'seg', opts: [['good', 'Perfect'], ['off', 'Off target'], ['few', 'Always the same'], ['ring', 'A ring']], v: 'good' }, { k: 'n', label: 'Generated pictures', min: 1, max: 3.5, step: .1, v: 1.3, f: function (v) { return F(M.round(M.pow(10, v)), 0); } }],
    draw: function (st, el, say) {
      var n = M.round(M.pow(10, st.n)), A = cloud('good', 4000, 1), B = cloud(st.k, n, 51), d = C.frechet(A, B), x = V.lin(-3.6, 3.6, 0, 400), y = V.lin(-2.8, 2.8, 300, 0), g = [R(0, 0, 400, 300, 'pn')], sees = function (p) { return M.abs(p[0]) < 3.5 && M.abs(p[1]) < 2.7; }; A.slice(0, 400).filter(sees).forEach(function (p) { g.push(D(x(p[0]), y(p[1]), 2.6, 'f2', { opacity: .35 })); }); B.slice(0, 400).filter(sees).forEach(function (p) { g.push(D(x(p[0]), y(p[1]), 2.8, 'f5', { opacity: .75 })); }); var w = H('div', { class: 'two' }); w.appendChild(S(400, 324, g.concat(key(4, 319, [['f2', 'real'], ['f5', 'generated']])), { class: 'fit' })); w.appendChild(V.dials([['Fréchet distance', F(d, 3), M.sqrt(d) / 1.6, 'lo']], 'cl')); el.appendChild(w);
      say('<p>' + { good: 'Both crowds come from the same source, so the true distance is 0. With ' + F(n, 0) + ' pictures the score says <b>' + F(d, 3) + '</b>. Small samples look worse than they are.', off: 'The centre is in the wrong place, and the score says so.', few: 'Every picture is fine, and they are all alike. The spread gives it away.', ring: 'A ring with the same centre and spread as the real crowd. No generated picture sits in the middle, where most real ones are, and the score is <b>' + F(d, 3) + '</b>. It cannot see shape.' }[st.k] + '</p><p>Real FID does this with 2,048 measurements per picture, not two. That makes the small-sample problem far larger.</p>');
    }
  });

  /* ---- text ---- */
  var REF = 'the patient should not take this medicine with milk', HY = { para: ['Same meaning, other words', 'do not give the patient this drug together with dairy'], flip: ['One word lost', 'the patient should take this medicine with milk'], order: ['Shuffled', 'milk with medicine this take not should patient the'], cut: ['Cut short', 'the patient should not'], same: ['Exact', REF] };
  V.words = function (k) { var h = C.words(HY[k] ? HY[k][1] : k), r = C.words(REF); return { bleu: C.bleu(h, r), r1: C.rougeN(h, r, 1), rl: C.rougeL(h, r), wer: C.wer(r, h) }; };
  V.lab('words', {
    title: 'Mark this translation', ask: 'The reference is: “The patient should not take this medicine with milk.” Pick an answer, or write your own.',
    controls: [{ k: 'p', label: 'Answers to try', type: 'pick', opts: Object.keys(HY).map(function (k) { return [k, HY[k][0]]; }), v: 'flip' }, { k: 't', label: 'The answer', type: 'text', v: HY.flip[1] }], init: function (st) { st.prev = st.p; },
    draw: function (st, el, say, V, api) {
      var inp = api.el.querySelector('input[type=text]'); if (st.p !== st.prev) { st.prev = st.p; st.t = HY[st.p][1]; inp.value = st.t; } var h = C.words(st.t), r = C.words(REF), v = V.words(st.t); el.appendChild(H('p', { class: 'diffw' }, h.map(function (w) { return [H('span', { class: r.indexOf(w) < 0 ? 'no' : 'ok' }, w), ' ']; }).reduce(function (a, b) { return a.concat(b); }, []))); el.appendChild(V.dials([['BLEU', F(v.bleu, 0), v.bleu / 100], ['ROUGE-1', F(v.r1, 2), v.r1], ['ROUGE-L', F(v.rl, 2), v.rl], ['Word error rate', F(v.wer, 2), v.wer, 'lo']], 'wo'));
      var not = h.indexOf('not') >= 0; say('<p>' + (st.t === HY.flip[1] ? 'This answer could harm someone. It lost one word, and all four instruments call it good.' : st.t === HY.para[1] ? 'This answer is right. All four call it bad, because they count words and it chose others.' : st.t === HY.order[1] ? 'ROUGE-1 ignores order, so nonsense gets full marks. BLEU looks at runs of up to four words and finds none.' : not ? 'Green words also occur in the reference.' : 'Green words also occur in the reference. The word “not” is gone. Did the scores notice?') + '</p>');
    }
  });
  V.lab('guess', {
    title: 'Surprise, averaged', ask: 'A model reads “The apple was rotten inside so we planted it” and says, before each word, how likely that word was. Change what it thought of “planted”.',
    controls: [{ k: 'p', label: 'Chance it gave to “planted”', min: -4, max: -.1, step: .1, v: -2, f: function (v) { return pc(M.pow(10, v), v < -2 ? 2 : 0); } }],
    draw: function (st, el, say) { var w = 'The apple was rotten inside so we planted it'.split(' '), p = [.2, .02, .3, .05, .2, .1, .25, M.pow(10, st.p), .5], y = V.lin(0, 9.4, 170, 14), g = [L(10, 170, 750, 170, 'ax')]; w.forEach(function (q, i) { var x = 14 + i * 82, s = -M.log(p[i]); g.push(R(x, y(s), 70, 170 - y(s), i === 7 ? 'f5' : 't1')); g.push(T(x + 35, 188, q, 'm b')); g.push(T(x + 35, 204, pc(p[i], p[i] < .01 ? 2 : 0), 'm sm')); }); var a = C.mean(p.map(function (v) { return -M.log(v); })), pp = C.perplexity(p); g.push(L(10, y(a), 750, y(a), 'ndl')); put(el, S(760, 212), g); say('<p>Tall bars are surprises. The red line is the average surprise, ' + F(a, 2) + ', which is the log loss. Raise <i>e</i> to that power and you get the perplexity: <b>' + F(pp, 1) + '</b>.</p><p>Read it as “on average, the model was choosing among about ' + F(pp, 0) + ' equally likely words”.</p>'); }
  });

  /* ---- tensors ---- */
  V.lab('copy', {
    title: 'Spot the bad copy', ask: 'A tensor of 256 numbers and its copy. Choose what went wrong and see which tests raise the alarm.',
    controls: [{ k: 'k', label: 'What happened to the copy', type: 'pick', opts: Object.keys(FA).map(function (k) { return [k, FA[k][0]]; }), v: 'twice' }],
    draw: function (st, el, say) { var b = FA[st.k][1](ten), g = [], y = V.lin(-5, 5, 170, 6), t = tests(ten, b); g.push(L(8, y(0), 752, y(0), 'ax')); range(64).forEach(function (i) { var x = 10 + i * 11.6; g.push(R(x, M.min(y(0), y(ten[i])), 5, M.abs(y(ten[i]) - y(0)), 'f2')); var v = M.max(-5, M.min(5, b[i])); g.push(R(x + 5, M.min(y(0), y(v)), 5, M.abs(y(v) - y(0)), 'f5')); }); put(el, S(760, 194), g.concat(key(10, 188, [['f2', 'original'], ['f5', 'copy (first 64 numbers)']]))); el.appendChild(H('div', { class: 'tw' }, H('table', { style: 'width:100%' }, [H('tbody', {}, t.map(function (q) { var ok = q[2](q[1]); return H('tr', {}, [H('td', {}, q[0]), H('td', { style: 'text-align:right;font-variant-numeric:tabular-nums' }, q[0] === 'allclose' ? pc(q[1]) + ' within' : F(q[1], q[3]).replace(/^-0$/, '0')), H('td', { style: 'text-align:right;font-weight:700;color:' + (ok ? 'var(--c2)' : 'var(--c5)') }, ok ? 'fine' : 'alarm')]); }))]))); say('<p>' + { same: 'Nothing went wrong and nothing complains.', fp16: 'Rounding to half precision keeps about three digits. That is fine for a neural network.', int8: 'A good 8-bit copy. The strict tests complain, because their limits were set for a copy that should be exact. Choose limits to suit the job.', int4: 'Coarse, and all the size tests say so. Cosine is still close to 1, which tells you how little it asks.', twice: 'Cosine and correlation see a perfect copy. It is twice too large.', shift: 'Correlation subtracts the average first, so it cannot see a shift.', one: 'One number in 256 is wrong. In a tensor of a million numbers the averages would hide it. Max error would still point straight at it.', swap: 'Same numbers in the wrong places. Any test of the average or the spread would pass this one; these six do not.', flip: 'Everything points the wrong way.' }[st.k] + '</p>'); }
  });
  var BIG = (function () { var r = C.rng(8); return range(4000, function () { return C.gauss(r); }); })();
  V.bitdb = function (b, k) { return C.sqnr(BIG, C.quantize(BIG, b, k)); };
  V.lab('bits', {
    title: 'Six decibels a bit', ask: 'Round 4,000 bell-curve numbers onto a grid. Choose how fine the grid is and how far it reaches.',
    controls: [{ k: 'b', label: 'Bits', min: 2, max: 10, v: 4 }, { k: 'c', label: 'Grid reaches to', min: 1, max: 6, step: .25, v: 2.5, f: function (v) { return F(v, 2) + ' σ'; } }],
    draw: function (st, el, say) { var x = V.lin(-4, 4, 10, 420), g = [L(10, 200, 420, 200, 'ax')], h = {}; BIG.forEach(function (v) { var k = M.round(v * 5); h[k] = (h[k] || 0) + 1; }); Object.keys(h).forEach(function (k) { var X = x(k / 5); if (X > 10 && X < 420) g.push(R(X - 4.5, 200 - h[k] * .52, 9, h[k] * .52, M.abs(k / 5) > st.c ? 't5' : 't2')); }); var n = M.pow(2, st.b - 1) - 1; if (n < 40) for (var i = -n; i <= n; i++) { var X = x(i * st.c / n); if (X >= 10 && X <= 420) g.push(L(X, 200, X, 212, 'ndl', { style: 'stroke-width:1.6' })); } g.push(T(10, 228, 'red ticks: the values the copy may use', 'sm')); var bx = V.lin(2, 10, 480, 740), y = V.lin(0, 60, 200, 14), best = range(9, function (i) { var b = i + 2, m = -9; for (var c = 1; c <= 6; c += .25) m = M.max(m, V.bitdb(b, c)); return m; }); g = g.concat(V.axes({ x: 470, y: 14, w: 280, h: 186, sx: bx, sy: y, xt: [2, 4, 6, 8, 10], yt: [0, 20, 40, 60], xl: 'bits' })); g.push(P(V.poly(best.map(function (v, i) { return [bx(i + 2), y(v)]; })), 's2')); var d = V.bitdb(st.b, st.c); g.push(D(bx(st.b), y(d), 6, 'f5')); g.push(T(480, 28, 'SQNR in dB, green: best reach', 'sm')); put(el, S(760, 240), g);
      var out = BIG.filter(function (v) { return M.abs(v) > st.c; }).length / 4000; say('<p>SQNR is <b>' + F(d, 1) + ' dB</b>, so the noise is ' + pc(M.pow(10, -d / 20), 1) + ' as large as the signal. The best reach for ' + st.b + ' bits gives ' + F(best[st.b - 2], 1) + ' dB. ' + pc(out, 1) + ' of the numbers are cut off at the edge.</p><p>Too far and the steps are coarse. Too near and the tails are chopped. Finding the middle is what calibration does in quantization.</p>'); }
  });

  /* ---- doubt ---- */
  V.lab('again', {
    title: 'Take the test again', ask: 'A model that is right 86% of the time sits the same kind of exam 500 times, with new questions each time.',
    controls: [{ k: 'n', label: 'Questions in the exam', min: 1.3, max: 4, step: .1, v: 2, f: function (v) { return F(M.round(M.pow(10, v)), 0); } }],
    draw: function (st, el, say) { var n = M.round(M.pow(10, st.n)), r = C.rng(33), p = .86, se = C.se(p, n), x = V.lin(.6, 1, 20, 740), h = {}, g = []; range(500, function () { var k; if (n <= 400) { k = 0; for (var i = 0; i < n; i++) k += r() < p ? 1 : 0; k /= n; } else k = p + se * C.gauss(r); var b = M.round((k - .6) * 160); h[b] = (h[b] || 0) + 1; }); var mx = M.max.apply(null, Object.keys(h).map(function (k) { return h[k]; })); Object.keys(h).forEach(function (k) { var X = x(.6 + k / 160); if (X > 14) g.push(R(X - 2, 170 - h[k] / mx * 150, 4.2, h[k] / mx * 150, 'f1')); }); g.push(L(20, 170, 740, 170, 'ax'), L(x(p), 10, x(p), 176, 'ndl')); [.6, .7, .8, .9, 1].forEach(function (v) { g.push(T(x(v), 190, pc(v), 'm sm dim')); }); var a = M.max(.6, p - 1.96 * se), b = M.min(1, p + 1.96 * se); g.push(L(x(a), 206, x(b), 206, 's5'), T(x(p), 224, '95% of exams land here', 'm sm')); put(el, S(760, 230), g); var q = 1.96 * se * 100; say('<p>With ' + F(n, 0) + ' questions, one exam can miss the true skill by about <b>' + F(q, 1) + ' points</b> either way, by luck alone.</p><p>Four times the questions halves it. Two models that differ by one point need ' + F(C.need(.01, .86), 0) + ' questions <em>each</em> before a fair test finds the difference four times out of five, unless they answer the same questions.</p>'); }
  });
  V.lab('pair', {
    title: 'Only disagreements count', ask: 'Two models answer the same 500 questions. On most of them they agree. Set how often only one of them is right.',
    controls: [{ k: 'a', label: 'Only A is right', min: 0, max: 60, v: 12 }, { k: 'b', label: 'Only B is right', min: 0, max: 60, v: 27 }],
    draw: function (st, el, say) { var both = 400, n = 500, A = both + st.a, B = both + st.b, p = C.mcnemar(st.a, st.b), g = [], x = V.lin(0, 500, 10, 750); if (both + st.a + st.b > 500) both = 500 - st.a - st.b; g.push(R(10, 20, x(both) - 10, 38, 't2'), R(x(both), 20, x(both + st.a) - x(both), 38, 'f1'), R(x(both + st.a), 20, x(both + st.a + st.b) - x(both + st.a), 38, 'f5'), R(x(both + st.a + st.b), 20, 750 - x(both + st.a + st.b), 38, 'sk')); put(el, S(760, 92), g.concat(key(10, 84, [['t2', 'both right'], ['f1', 'only A'], ['f5', 'only B'], ['sk', 'both wrong']]))); A = both + st.a; B = both + st.b; var se = 1.96 * M.sqrt(C.se(A / n, n) * C.se(A / n, n) + C.se(B / n, n) * C.se(B / n, n)); say('<p>A scores ' + pc(A / n, 1) + ', B scores ' + pc(B / n, 1) + '. Looking only at the two scores, a gap smaller than ' + F(se * 100, 1) + ' points could be luck.</p><p>Looking at the ' + (st.a + st.b) + ' questions that separate them: if both were equally good, a split at least as uneven as ' + st.a + ' to ' + st.b + ' would turn up <b>' + (p < .001 ? 'less than 0.1' : F(p * 100, 1)) + '%</b> of the time. ' + (p < .05 ? 'That is rare enough to believe.' : 'That is too common to believe.') + '</p>'); }
  });

  /* ---- traps ---- */
  V.bestof = function (k, n, p) { var r = C.rng(5), se = C.se(p, n); return C.mean(range(400, function () { var m = -9; for (var i = 0; i < k; i++) m = M.max(m, p + se * C.gauss(r)); return m; })); };
  V.lab('pick', {
    title: 'The winner is lucky', ask: 'Every model in this contest has exactly the same skill, 80%. You test them all and publish the best score.',
    controls: [{ k: 'k', label: 'Models or settings tried', min: 1, max: 100, v: 20 }, { k: 'n', label: 'Test questions', type: 'seg', opts: [['100', '100'], ['500', '500'], ['2000', '2,000'], ['10000', '10,000']], v: '500' }],
    draw: function (st, el, say) { var n = +st.n, se = C.se(.8, n), r = C.rng(st.k * 7 + n), x = V.lin(.66, .94, 20, 740), v = range(st.k, function () { return .8 + se * C.gauss(r); }), m = M.max.apply(null, v), g = [], h = {}; v.forEach(function (q) { var b = M.round((q - .66) * 200); h[b] = (h[b] || 0) + 1; var y = 130 - (h[b] - 1) * 9; if (y > 4) g.push(D(x(.66 + b / 200), y, 4, q === m ? 'f5' : 't1')); }); g.push(L(20, 138, 740, 138, 'ax'), L(x(.8), 4, x(.8), 144, 'ln dash'), T(x(m), 172, 'published', 'm sm b')); [.7, .75, .8, .85, .9].forEach(function (q) { g.push(T(x(q), 156, pc(q), 'm sm dim')); }); put(el, S(760, 180), g); var e = V.bestof(st.k, n, .8); say('<p>Best score here: <b>' + pc(m, 1) + '</b>. On average, the best of ' + st.k + ' would show <b>' + pc(e, 1) + '</b> for a skill of 80%.</p><p>Choose on one set of questions and report on another. The same thing happens when you test one model many times and keep the best run.</p>'); }
  });
  V.simp = function (s) { var a = 350 * (1 - s) * 81 / 87 + 350 * s * 192 / 263, b = 234 + 55; return [a / 350, b / 350]; };
  V.lab('paradox', {
    title: 'Better at both, worse overall', ask: 'Two kidney-stone treatments from a real study. A wins for small stones and for large ones. Change how many hard cases A was given.',
    controls: [{ k: 's', label: 'Large stones among A’s patients', min: 0, max: 1, step: .01, v: .75, f: function (v) { return pc(v); } }],
    draw: function (st, el, say) { var o = V.simp(st.s), g = [], x = V.lin(0, 1, 190, 690); [['Small stones', 81 / 87, 234 / 270], ['Large stones', 192 / 263, 55 / 80], ['Everyone', o[0], o[1]]].forEach(function (q, i) { var y = 8 + i * 66 + (i === 2 ? 12 : 0); g.push(T(178, y + 28, q[0], 'e' + (i === 2 ? ' b' : ''))); [0, 1].forEach(function (j) { g.push(R(190, y + j * 23, x(q[1 + j]) - 190, 20, j ? 'f4' : 'f1')); g.push(T(x(q[1 + j]) + 6, y + j * 23 + 15, pc(q[1 + j], 1), q[1 + j] === M.max(q[1], q[2]) ? 'b' : 'dim')); }); }); put(el, S(760, 222), g.concat(key(190, 218, [['f1', 'treatment A'], ['f4', 'treatment B']]))); say('<p>' + (o[0] < o[1] ? 'Overall, B looks better, although A wins in both groups. A was given more of the hard cases.' : 'With an easier mix of patients, A wins overall as well.') + ' In the study, 75% of A’s patients had large stones, and 23% of B’s.</p><p>The same trap waits when two models are tested on different mixes of easy and hard questions. Compare within groups, or on the same questions.</p>'); }
  });
})();
