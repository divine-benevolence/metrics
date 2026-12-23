/* The metrics themselves, in plain JavaScript. tools/test_core.js compares them with scikit-learn, SciPy, pycocotools,
   sacreBLEU, rouge-score, jiwer and scikit-image. No DOM here. */
(function (root) {
  'use strict';
  var C = {}, M = Math;
  function sum(a) { for (var s = 0, i = 0; i < a.length; i++) s += a[i]; return s; }
  function mean(a) { return sum(a) / a.length; }
  function zip(a, b, f) { return a.map(function (x, i) { return f(x, b[i], i); }); }
  C.sum = sum; C.mean = mean;
  C.rng = function (a) { a = a >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = M.imul(a ^ a >>> 15, 1 | a); t = t + M.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  C.gauss = function (r) { return M.sqrt(-2 * M.log(1 - r())) * M.cos(2 * M.PI * r()); };
  C.sd = function (a) { var m = mean(a); return M.sqrt(mean(a.map(function (x) { return (x - m) * (x - m); }))); };
  C.quant = function (a, q) { a = a.slice().sort(function (x, y) { return x - y; }); var p = q * (a.length - 1), i = M.floor(p); return a[i] + (p - i) * ((a[i + 1] === undefined ? a[i] : a[i + 1]) - a[i]); };

  /* ---- numbers: t true, p predicted ---- */
  C.mse = function (t, p) { return mean(zip(t, p, function (a, b) { return (a - b) * (a - b); })); };
  C.rmse = function (t, p) { return M.sqrt(C.mse(t, p)); };
  C.mae = function (t, p) { return mean(zip(t, p, function (a, b) { return M.abs(a - b); })); };
  C.medae = function (t, p) { return C.quant(zip(t, p, function (a, b) { return M.abs(a - b); }), .5); };
  C.mape = function (t, p) { return 100 * mean(zip(t, p, function (a, b) { return M.abs(a - b) / M.max(M.abs(a), 2.220446049250313e-16); })); };
  C.smape = function (t, p) { return 100 * mean(zip(t, p, function (a, b) { var d = M.abs(a) + M.abs(b); return d ? 2 * M.abs(a - b) / d : 0; })); };
  C.r2 = function (t, p) { var m = mean(t); return 1 - C.mse(t, p) / mean(t.map(function (a) { return (a - m) * (a - m); })); };
  C.huber = function (t, p, d) { return mean(zip(t, p, function (a, b) { var e = M.abs(a - b); return e <= d ? .5 * e * e : d * (e - .5 * d); })); };
  C.pinball = function (t, p, q) { return mean(zip(t, p, function (a, b) { return a >= b ? q * (a - b) : (1 - q) * (b - a); })); };
  C.bias = function (t, p) { return mean(zip(t, p, function (a, b) { return b - a; })); };
  /* CRPS of a normal forecast */
  C.phi = function (z) { return M.exp(-z * z / 2) / M.sqrt(2 * M.PI); };
  C.Phi = function (z) { /* W. J. Cody style erfc series, absolute error below 1e-7 */ var t = 1 / (1 + .3275911 * M.abs(z) / M.SQRT2), e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * M.exp(-z * z / 2); return z >= 0 ? (1 + e) / 2 : (1 - e) / 2; };
  C.crps = function (y, mu, s) { var z = (y - mu) / s; return s * (z * (2 * C.Phi(z) - 1) + 2 * C.phi(z) - 1 / M.sqrt(M.PI)); };

  /* ---- two tensors: a reference, b copy ---- */
  C.dot = function (a, b) { return sum(zip(a, b, function (x, y) { return x * y; })); };
  C.norm = function (a) { return M.sqrt(C.dot(a, a)); };
  C.cosine = function (a, b) { return C.dot(a, b) / (C.norm(a) * C.norm(b)); };
  C.rel = function (a, b) { return C.norm(zip(a, b, function (x, y) { return x - y; })) / C.norm(a); };
  C.sqnr = function (a, b) { return -20 * M.log10(C.rel(a, b)); };
  C.maxabs = function (a, b) { return M.max.apply(null, zip(a, b, function (x, y) { return M.abs(x - y); })); };
  C.close = function (a, b, rtol, atol) { return mean(zip(a, b, function (x, y) { return M.abs(y - x) <= (atol === undefined ? 1e-8 : atol) + (rtol === undefined ? 1e-5 : rtol) * M.abs(x) ? 1 : 0; })); };
  C.pearson = function (a, b) { var ma = mean(a), mb = mean(b); return C.cosine(a.map(function (x) { return x - ma; }), b.map(function (x) { return x - mb; })); };
  C.ranks = function (a) { var o = a.map(function (x, i) { return i; }).sort(function (i, j) { return a[i] - a[j]; }), r = [], i = 0, j; while (i < o.length) { j = i; while (j + 1 < o.length && a[o[j + 1]] === a[o[i]]) j++; for (var k = i; k <= j; k++) r[o[k]] = (i + j) / 2 + 1; i = j + 1; } return r; };
  C.spearman = function (a, b) { return C.pearson(C.ranks(a), C.ranks(b)); };
  C.softmax = function (a) { var m = M.max.apply(null, a), e = a.map(function (x) { return M.exp(x - m); }), s = sum(e); return e.map(function (x) { return x / s; }); };
  C.kl = function (p, q) { return sum(zip(p, q, function (x, y) { return x ? x * M.log(x / y) : 0; })); };
  C.js = function (p, q) { var m = zip(p, q, function (x, y) { return (x + y) / 2; }); return (C.kl(p, m) + C.kl(q, m)) / 2; };
  C.quantize = function (a, bits, lim) { var n = M.pow(2, bits - 1) - 1, s = (lim || M.max.apply(null, a.map(M.abs))) / n; return a.map(function (x) { return M.max(-n, M.min(n, M.round(x / s))) * s; }); };

  /* ---- yes or no: y truth (1 or 0), s score ---- */
  C.count = function (y, s, th) { var c = { tp: 0, fp: 0, fn: 0, tn: 0 }; y.forEach(function (v, i) { var p = s[i] >= th; c[p ? (v ? 'tp' : 'fp') : (v ? 'fn' : 'tn')]++; }); return c; };
  function dv(a, b) { return b ? a / b : 0; }
  C.acc = function (c) { return (c.tp + c.tn) / (c.tp + c.fp + c.fn + c.tn); };
  C.prec = function (c) { return dv(c.tp, c.tp + c.fp); };
  C.rec = function (c) { return dv(c.tp, c.tp + c.fn); };
  C.spec = function (c) { return dv(c.tn, c.tn + c.fp); };
  C.bal = function (c) { return (C.rec(c) + C.spec(c)) / 2; };
  C.fbeta = function (c, b) { b = b || 1; return dv((1 + b * b) * c.tp, (1 + b * b) * c.tp + b * b * c.fn + c.fp); };
  C.mcc = function (c) { return dv(c.tp * c.tn - c.fp * c.fn, M.sqrt((c.tp + c.fp) * (c.tp + c.fn) * (c.tn + c.fp) * (c.tn + c.fn))); };
  C.kappa = function (c) { var n = c.tp + c.fp + c.fn + c.tn, po = C.acc(c), pe = ((c.tp + c.fp) * (c.tp + c.fn) + (c.tn + c.fn) * (c.tn + c.fp)) / n / n; return dv(po - pe, 1 - pe); };
  /* curve points for falling thresholds */
  C.curve = function (y, s) { var th = s.slice().sort(function (a, b) { return b - a; }).filter(function (x, i, a) { return !i || x !== a[i - 1]; }); return [Infinity].concat(th).map(function (t) { var c = C.count(y, s, t); return { t: t, tpr: C.rec(c), fpr: 1 - C.spec(c), p: c.tp + c.fp ? C.prec(c) : 1, c: c }; }); };
  C.auc = function (y, s) { var r = C.ranks(s), P = sum(y), N = y.length - P; return (sum(r.filter(function (x, i) { return y[i]; })) - P * (P + 1) / 2) / (P * N); };
  C.ap = function (y, s) { var k = C.curve(y, s), a = 0; for (var i = 1; i < k.length; i++) a += (k[i].tpr - k[i - 1].tpr) * k[i].p; return a; };
  C.brier = function (y, p) { return C.mse(y, p); };
  C.logloss = function (y, p) { return -mean(zip(y, p, function (v, q) { q = M.min(1 - 1e-15, M.max(1e-15, q)); return v ? M.log(q) : M.log(1 - q); })); };
  C.bins = function (y, p, n) { var b = []; for (var i = 0; i < n; i++) b.push({ lo: i / n, hi: (i + 1) / n, n: 0, y: 0, p: 0 }); y.forEach(function (v, i) { var k = M.min(n - 1, M.max(0, M.ceil(p[i] * n) - 1)); b[k].n++; b[k].y += v; b[k].p += p[i]; }); return b; };
  C.ece = function (y, p, n) { return sum(C.bins(y, p, n || 10).map(function (b) { return M.abs(b.y - b.p); })) / y.length; };

  /* ---- ranked lists: gains in the order shown ---- */
  C.dcg = function (g, k) { return sum(g.slice(0, k || g.length).map(function (x, i) { return x / M.log2(i + 2); })); };
  C.ndcg = function (g, k, all) { var b = C.dcg((all || g).slice().sort(function (a, b) { return b - a; }), k); return b ? C.dcg(g, k) / b : 0; };
  C.pat = function (g, k) { return g.slice(0, k).filter(Boolean).length / k; };
  C.rat = function (g, k, R) { return g.slice(0, k).filter(Boolean).length / (R || g.filter(Boolean).length); };
  C.rr = function (g) { var i = g.findIndex(Boolean); return i < 0 ? 0 : 1 / (i + 1); };
  C.apList = function (g, R) { var h = 0, s = 0; g.forEach(function (x, i) { if (x) { h++; s += h / (i + 1); } }); return dv(s, R || h); };

  /* ---- boxes [x1, y1, x2, y2] ---- */
  function area(b) { return M.max(0, b[2] - b[0]) * M.max(0, b[3] - b[1]); }
  C.iou = function (a, b) { var i = area([M.max(a[0], b[0]), M.max(a[1], b[1]), M.min(a[2], b[2]), M.min(a[3], b[3])]); return dv(i, area(a) + area(b) - i); };
  function hull(a, b) { return [M.min(a[0], b[0]), M.min(a[1], b[1]), M.max(a[2], b[2]), M.max(a[3], b[3])]; }
  C.giou = function (a, b) { var i = area([M.max(a[0], b[0]), M.max(a[1], b[1]), M.min(a[2], b[2]), M.min(a[3], b[3])]), u = area(a) + area(b) - i, h = area(hull(a, b)); return i / u - (h - u) / h; };
  C.diou = function (a, b) { var h = hull(a, b), dx = (a[0] + a[2] - b[0] - b[2]) / 2, dy = (a[1] + a[3] - b[1] - b[3]) / 2; return C.iou(a, b) - (dx * dx + dy * dy) / (M.pow(h[2] - h[0], 2) + M.pow(h[3] - h[1], 2)); };
  C.ciou = function (a, b) { var v = 4 / M.PI / M.PI * M.pow(M.atan((a[2] - a[0]) / (a[3] - a[1])) - M.atan((b[2] - b[0]) / (b[3] - b[1])), 2), i = C.iou(a, b); return C.diou(a, b) - (v ? v * v / (1 - i + v) : 0); };
  /* COCO style AP for one class. dets {b, s, im}, gts {b, im} */
  C.match = function (dets, gts, th) { var used = {}; return dets.map(function (d, i) { return i; }).sort(function (i, j) { return dets[j].s - dets[i].s; }).map(function (i) { var d = dets[i], best = th - 1e-10, k = -1; gts.forEach(function (g, j) { if (g.im !== d.im || used[j]) return; var o = C.iou(d.b, g.b); if (o >= best) { best = o; k = j; } }); if (k >= 0) used[k] = 1; return { i: i, tp: k >= 0, g: k }; }); };
  C.coco = function (dets, gts, th) { var m = C.match(dets, gts, th), tp = 0, r = [], p = []; m.forEach(function (x, i) { if (x.tp) tp++; r.push(tp / gts.length); p.push(tp / (i + 1)); }); for (var i = p.length - 2; i >= 0; i--) p[i] = M.max(p[i], p[i + 1]); var s = 0; for (var k = 0; k <= 100; k++) { var j = r.findIndex(function (v) { return v >= k / 100 - 1e-12; }); s += j < 0 ? 0 : p[j]; } return s / 101; };
  C.map5095 = function (d, g) { var s = 0; for (var i = 0; i < 10; i++) s += C.coco(d, g, .5 + i * .05); return s / 10; };

  /* ---- masks: flat arrays of 0 and 1, width w ---- */
  C.miou = function (a, b) { var i = C.dot(a, b); return dv(i, sum(a) + sum(b) - i); };
  C.dice = function (a, b) { return dv(2 * C.dot(a, b), sum(a) + sum(b)); };
  C.edge = function (m, w) { var h = m.length / w, o = []; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (m[y * w + x] && (!x || !y || x === w - 1 || y === h - 1 || !m[y * w + x - 1] || !m[y * w + x + 1] || !m[(y - 1) * w + x] || !m[(y + 1) * w + x])) o.push([x, y]); return o; };
  function near(p, q) { var b = 1e9; q.forEach(function (u) { b = M.min(b, M.hypot(u[0] - p[0], u[1] - p[1])); }); return b; }
  C.bf1 = function (a, b, w, tol) { var A = C.edge(a, w), B = C.edge(b, w); if (!A.length || !B.length) return 0; var p = mean(B.map(function (x) { return near(x, A) <= tol ? 1 : 0; })), r = mean(A.map(function (x) { return near(x, B) <= tol ? 1 : 0; })); return dv(2 * p * r, p + r); };
  C.hausdorff = function (a, b, w) { var A = C.edge(a, w), B = C.edge(b, w); return M.max(M.max.apply(null, A.map(function (x) { return near(x, B); })), M.max.apply(null, B.map(function (x) { return near(x, A); }))); };

  /* ---- grey pictures, values 0 to 1, width w ---- */
  C.psnr = function (a, b) { var e = C.mse(a, b); return e ? -10 * M.log10(e) : Infinity; };
  C.ssim = function (a, b, w, k) { k = k || 7; var h = a.length / w, s = 0, n = 0, c1 = 1e-4, c2 = 9e-4, N = k * k; for (var y = 0; y + k <= h; y++) for (var x = 0; x + k <= w; x++) { var sa = 0, sb = 0, aa = 0, bb = 0, ab = 0; for (var j = 0; j < k; j++) for (var i = 0; i < k; i++) { var p = a[(y + j) * w + x + i], q = b[(y + j) * w + x + i]; sa += p; sb += q; aa += p * p; bb += q * q; ab += p * q; } sa /= N; sb /= N; var va = (aa / N - sa * sa) * N / (N - 1), vb = (bb / N - sb * sb) * N / (N - 1), co = (ab / N - sa * sb) * N / (N - 1); s += (2 * sa * sb + c1) * (2 * co + c2) / ((sa * sa + sb * sb + c1) * (va + vb + c2)); n++; } return s / n; };
  /* Frechet distance between two clouds of 2-D points described by mean and covariance */
  C.fit2 = function (P) { var mx = mean(P.map(function (p) { return p[0]; })), my = mean(P.map(function (p) { return p[1]; })), n = P.length - 1, a = 0, b = 0, d = 0; P.forEach(function (p) { a += (p[0] - mx) * (p[0] - mx); b += (p[0] - mx) * (p[1] - my); d += (p[1] - my) * (p[1] - my); }); return { m: [mx, my], s: [a / n, b / n, d / n] }; };
  C.frechet = function (P, Q) { var u = C.fit2(P), v = C.fit2(Q), a = u.s, b = v.s, tr = a[0] * b[0] + 2 * a[1] * b[1] + a[2] * b[2], det = (a[0] * a[2] - a[1] * a[1]) * (b[0] * b[2] - b[1] * b[1]); return M.pow(u.m[0] - v.m[0], 2) + M.pow(u.m[1] - v.m[1], 2) + a[0] + a[2] + b[0] + b[2] - 2 * M.sqrt(M.max(0, tr + 2 * M.sqrt(M.max(0, det)))); };

  /* ---- words ---- */
  C.words = function (s) { return s.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/).filter(Boolean); };
  function grams(w, n) { var g = {}; for (var i = 0; i + n <= w.length; i++) { var k = w.slice(i, i + n).join(' '); g[k] = (g[k] || 0) + 1; } return g; }
  C.clip = function (h, r, n) { var a = grams(h, n), b = grams(r, n), s = 0; Object.keys(a).forEach(function (k) { s += M.min(a[k], b[k] || 0); }); return [s, M.max(0, h.length - n + 1), M.max(0, r.length - n + 1)]; };
  C.bleu = function (h, r) { var l = 0; for (var n = 1; n <= 4; n++) { var c = C.clip(h, r, n); if (!c[0] || !c[1]) return 0; l += M.log(c[0] / c[1]) / 4; } return 100 * M.exp(l) * (h.length >= r.length ? 1 : M.exp(1 - r.length / h.length)); };
  function f1(m, a, b) { return dv(2 * m, a + b); }
  C.rougeN = function (h, r, n) { var c = C.clip(h, r, n); return f1(c[0], c[1], c[2]); };
  C.lcs = function (a, b) { var d = [0]; b.forEach(function () { d.push(0); }); a.forEach(function (x) { var p = 0; b.forEach(function (y, j) { var t = d[j + 1]; d[j + 1] = x === y ? p + 1 : M.max(d[j + 1], d[j]); p = t; }); }); return d[b.length]; };
  C.rougeL = function (h, r) { return f1(C.lcs(h, r), h.length, r.length); };
  C.edits = function (r, h) { var d = [0]; h.forEach(function (x, j) { d.push(j + 1); }); r.forEach(function (x, i) { var p = d[0]; d[0] = i + 1; h.forEach(function (y, j) { var t = d[j + 1]; d[j + 1] = M.min(d[j + 1] + 1, d[j] + 1, p + (x === y ? 0 : 1)); p = t; }); }); return d[h.length]; };
  C.wer = function (r, h) { return C.edits(r, h) / r.length; };
  C.perplexity = function (ps) { return M.exp(-mean(ps.map(M.log))); };

  /* ---- how sure? ---- */
  C.se = function (p, n) { return M.sqrt(p * (1 - p) / n); };
  C.wilson = function (k, n, z) { z = z || 1.959964; var p = k / n, d = 1 + z * z / n, c = (p + z * z / 2 / n) / d, h = z * M.sqrt(p * (1 - p) / n + z * z / 4 / n / n) / d; return [c - h, c + h]; };
  C.boot = function (n, f, B, seed, q) { var r = C.rng(seed || 1), o = []; for (var b = 0; b < (B || 1000); b++) { var ix = []; for (var i = 0; i < n; i++) ix.push(M.floor(r() * n)); o.push(f(ix)); } q = q || .95; return { all: o, lo: C.quant(o, (1 - q) / 2), hi: C.quant(o, 1 - (1 - q) / 2) }; };
  /* exact sign test on the items where two models disagree */
  C.mcnemar = function (b, c) { var n = b + c, k = M.min(b, c), s = 0, l = 0; if (!n) return 1; for (var i = 0; i <= k; i++) { s += M.exp(l - n * M.LN2); l += M.log((n - i) / (i + 1)); } return M.min(1, 2 * s); };
  C.need = function (d, p) { return M.ceil(2 * p * (1 - p) * M.pow((1.959964 + .841621) / d, 2)); };

  /* ---- the crate: one hundred apples, ten of them bad, scored by two machines ---- */
  C.crate = function (seed, n, bad, skill) { var r = C.rng(seed), y = [], s = []; for (var i = 0; i < n; i++) { var b = i < bad ? 1 : 0; y.push(b); s.push(1 / (1 + M.exp(-(C.gauss(r) + (b ? skill : 0) - 1.6)))); } var o = y.map(function (x, i) { return i; }); for (i = n - 1; i > 0; i--) { var j = M.floor(r() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; } return { y: o.map(function (i) { return y[i]; }), s: o.map(function (i) { return +s[i].toFixed(3); }) }; };
  C.apples = C.crate(1, 100, 10, 2.1);
  root.C = C; if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
