/* Compares core.js with the reference libraries, then recomputes the numbers quoted in the chapters. node tools/test_core.js */
const C = require('../assets/js/core.js'), X = require('./fixtures.json'), fs = require('fs');
let n = 0, bad = 0; const eq = (a, b, m, t = 1e-6) => { n++; if (!(Math.abs(a - b) <= t * Math.max(1, Math.abs(b)))) { bad++; console.log('FAIL', m, a, b); } };
{ const { t, p } = X.reg; for (const k of ['mse', 'mae', 'medae', 'mape', 'r2']) eq(C[k](t, p), X.reg[k], k); eq(C.huber(t, p, 3), X.reg.huber, 'huber'); eq(C.pinball(t, p, .9), X.reg.pinball, 'pinball'); }
{ const { a, b, pa, pb } = X.ten; for (const k of ['cosine', 'pearson']) eq(C[k](a, b), X.ten[k], k); eq(C.kl(pa, pb), X.ten.kl, 'kl'); eq(C.js(pa, pb), X.ten.js, 'js'); eq(C.close(a, b, .1, .01), X.ten.close, 'isclose'); const r1 = v => v.map(x => Math.round(x * 10) / 10); eq(C.spearman(r1(a), r1(b)), X.ten.spearman, 'spearman', 1e-3); }
{ const { y, s } = X.cls, c = C.count(y, s, .5); for (const [k, v] of Object.entries({ acc: C.acc(c), prec: C.prec(c), rec: C.rec(c), f1: C.fbeta(c), f2: C.fbeta(c, 2), bal: C.bal(c), mcc: C.mcc(c), kappa: C.kappa(c), auc: C.auc(y, s), ap: C.ap(y, s), brier: C.brier(y, s), logloss: C.logloss(y, s), ece: C.ece(y, s) })) eq(v, X.cls[k], k); }
{ const g = X.rank.g; eq(C.ndcg(g), X.rank.ndcg, 'ndcg'); eq(C.ndcg(g, 3), X.rank.ndcg3, 'ndcg@3'); eq(C.apList(g), X.rank.ap, 'ap list'); }
for (const q of X.box) for (const k of ['iou', 'giou', 'diou', 'ciou']) eq(C[k](q.a, q.b), q[k], k);
{ const { gt, dt } = X.det; eq(C.coco(dt, gt, .5), X.det.ap50, 'AP50'); eq(C.coco(dt, gt, .75), X.det.ap75, 'AP75'); eq(C.map5095(dt, gt), X.det.ap, 'AP COCO'); }
{ const { a, b, w } = X.img; eq(C.psnr(a, b), X.img.psnr, 'psnr'); eq(C.ssim(a, b, w), X.img.ssim, 'ssim'); }
eq(C.frechet(X.fre.P, X.fre.Q), X.fre.d, 'frechet');
{ const h = C.words(X.txt.h), r = C.words(X.txt.r); eq(C.bleu(h, r), X.txt.bleu, 'bleu'); eq(C.rougeN(h, r, 1), X.txt.r1, 'rouge1'); eq(C.rougeN(h, r, 2), X.txt.r2, 'rouge2'); eq(C.rougeL(h, r), X.txt.rl, 'rougeL'); eq(C.wer(r, h), X.txt.wer, 'wer'); }
{ const w = C.wilson(43, 50); eq(w[0], X.stat.wilson[0], 'wilson'); eq(w[1], X.stat.wilson[1], 'wilson'); eq(C.mcnemar(3, 12), X.stat.mcnemar, 'mcnemar'); }
{ const sq = Array(100).fill(0).map((_, i) => i % 10 > 2 && i % 10 < 7 && i > 29 && i < 70 ? 1 : 0); eq(C.dice(sq, sq), 1, 'dice'); eq(C.bf1(sq, sq, 10, 0), 1, 'bf1'); eq(C.hausdorff(sq, sq, 10), 0, 'hd'); eq(C.crps(0, 0, 1), .2336949, 'crps', 1e-5); eq(C.Phi(1.96), .9750021, 'Phi'); }
/* a claim in a page: <!--n:expression=value--> */
const G = globalThis; G.window = G; G.addEventListener = () => {}; require('../assets/js/viz.js'); G.C = C; require('../assets/js/figs.js'); const y = C.apples.y, s = C.apples.s, at = t => C.count(y, s, t); let claims = 0;
for (const f of fs.readdirSync(__dirname + '/..').filter(f => f.endsWith('.md'))) for (const m of fs.readFileSync(__dirname + '/../' + f, 'utf8').matchAll(/<!--n:(.+?)=(-?[\d.]+)-->/g)) { claims++; n++; const v = eval(m[1]), d = (m[2].split('.')[1] || '').length; if (!(Math.abs(v - +m[2]) <= .5 * 10 ** -d * 1.02)) { bad++; console.log(`FAIL ${f}: ${m[1]} is ${v}, page says ${m[2]}`); } }
console.log(bad ? bad + ' failed' : `${n} checks passed: ${n - claims} against the reference libraries, ${claims} numbers quoted in chapters`); process.exit(bad ? 1 : 0);
