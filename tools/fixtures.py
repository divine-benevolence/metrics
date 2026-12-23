#!/usr/bin/env python3
"""Ask the reference libraries for the right answers and store them in tools/fixtures.json.

pip install numpy scipy scikit-learn scikit-image pycocotools sacrebleu rouge-score jiwer torch torchvision
"""
import contextlib, io, json, pathlib
import importlib.metadata as md
import numpy as np, scipy.stats as st, scipy.spatial.distance as sd, scipy.linalg as la
import sklearn.metrics as sk
from skimage.metrics import structural_similarity, peak_signal_noise_ratio
import torch, torchvision.ops as ops, sacrebleu, jiwer
from rouge_score import rouge_scorer
from pycocotools.coco import COCO
from pycocotools.cocoeval import COCOeval

r = np.random.default_rng(3); out = {}; L = lambda a: np.asarray(a).tolist()
t = r.normal(20, 6, 40); p = t + r.normal(0, 2, 40); p[3] += 25
out["reg"] = dict(t=L(t), p=L(p), mse=sk.mean_squared_error(t, p), mae=sk.mean_absolute_error(t, p), medae=sk.median_absolute_error(t, p),
    mape=100 * sk.mean_absolute_percentage_error(t, p), r2=sk.r2_score(t, p), huber=torch.nn.functional.huber_loss(torch.tensor(p), torch.tensor(t), delta=3.0).item(), pinball=sk.mean_pinball_loss(t, p, alpha=.9))
a = r.standard_t(3, 200); b = a + r.normal(0, .1, 200); pa, pb = np.exp(a[:9]) / np.exp(a[:9]).sum(), np.exp(b[9:18]) / np.exp(b[9:18]).sum()
out["ten"] = dict(a=L(a), b=L(b), cosine=1 - sd.cosine(a, b), pearson=st.pearsonr(a, b)[0], spearman=st.spearmanr(np.round(a, 1), np.round(b, 1))[0], kl=st.entropy(pa, pb), js=sd.jensenshannon(pa, pb) ** 2, pa=L(pa), pb=L(pb), close=float(np.isclose(b, a, rtol=1e-1, atol=1e-2).mean()))
y = (r.random(150) < .25).astype(int); s = np.round(1 / (1 + np.exp(-(r.normal(size=150) + 1.4 * y - .8))), 2); h = (s >= .5).astype(int)
def ece(y, p, n=10):
    ix = np.clip(np.ceil(p * n).astype(int) - 1, 0, n - 1); return sum(abs(y[ix == k].sum() - p[ix == k].sum()) for k in range(n)) / len(y)
out["cls"] = dict(y=L(y), s=L(s), acc=sk.accuracy_score(y, h), prec=sk.precision_score(y, h), rec=sk.recall_score(y, h), f1=sk.f1_score(y, h), f2=sk.fbeta_score(y, h, beta=2), bal=sk.balanced_accuracy_score(y, h),
    mcc=sk.matthews_corrcoef(y, h), kappa=sk.cohen_kappa_score(y, h), auc=sk.roc_auc_score(y, s), ap=sk.average_precision_score(y, s), brier=sk.brier_score_loss(y, s), logloss=sk.log_loss(y, s), ece=float(ece(y, s)))
g = [3, 0, 2, 1, 0, 0, 2]; out["rank"] = dict(g=g, ndcg=sk.ndcg_score([g], [list(range(len(g), 0, -1))]), ndcg3=sk.ndcg_score([g], [list(range(len(g), 0, -1))], k=3), ap=sk.average_precision_score([x > 0 for x in g], list(range(len(g), 0, -1))))
bx = []
for _ in range(12):
    q = np.concatenate([r.uniform(0, 50, 2), r.uniform(10, 50, 2)]); w = np.concatenate([r.uniform(0, 50, 2), r.uniform(10, 50, 2)]); q[2:] += q[:2]; w[2:] += w[:2]
    A, B = torch.tensor(q)[None], torch.tensor(w)[None]; bx.append(dict(a=L(q), b=L(w), iou=ops.box_iou(A, B).item(), giou=ops.generalized_box_iou(A, B).item(), diou=ops.distance_box_iou(A, B).item(), ciou=ops.complete_box_iou(A, B).item()))
out["box"] = bx
gt, dt = [], []
for im in range(8):
    for _ in range(r.integers(1, 5)):
        x, yy = r.uniform(0, 250, 2); w, hh = r.uniform(40, 90, 2); gt.append(dict(im=im, b=[x, yy, x + w, yy + hh]))
        for _ in range(r.integers(0, 3)):
            d = r.normal(0, 7, 4); dt.append(dict(im=im, s=float(r.random()), b=[x + d[0], yy + d[1], x + w + d[2], yy + hh + d[3]]))
    x, yy = r.uniform(0, 250, 2); dt.append(dict(im=im, s=float(r.random() * .6), b=[x, yy, x + 50, yy + 50]))
xywh = lambda b: [b[0], b[1], b[2] - b[0], b[3] - b[1]]
with contextlib.redirect_stdout(io.StringIO()):
    c = COCO(); c.dataset = dict(images=[dict(id=i) for i in range(8)], categories=[dict(id=1)], annotations=[dict(id=i + 1, image_id=q["im"], category_id=1, bbox=xywh(q["b"]), area=(q["b"][2] - q["b"][0]) * (q["b"][3] - q["b"][1]), iscrowd=0) for i, q in enumerate(gt)]); c.createIndex()
    e = COCOeval(c, c.loadRes([dict(image_id=q["im"], category_id=1, bbox=xywh(q["b"]), score=q["s"]) for q in dt]), "bbox"); e.evaluate(); e.accumulate(); e.summarize()
out["det"] = dict(gt=gt, dt=dt, ap=e.stats[0], ap50=e.stats[1], ap75=e.stats[2])
yy, xx = np.mgrid[:32, :32]; img = .5 + .4 * np.sin(xx / 4) * np.cos(yy / 6); nz = np.clip(img + r.normal(0, .08, img.shape), 0, 1)
out["img"] = dict(w=32, a=L(img.ravel()), b=L(nz.ravel()), psnr=peak_signal_noise_ratio(img, nz, data_range=1), ssim=structural_similarity(img, nz, data_range=1))
P, Q = r.normal(size=(60, 2)) @ [[1, .4], [0, .7]], r.normal(size=(60, 2)) @ [[.6, -.2], [0, 1.3]] + [1, .5]; u, v = np.cov(P.T), np.cov(Q.T)
out["fre"] = dict(P=L(P), Q=L(Q), d=float(((P.mean(0) - Q.mean(0)) ** 2).sum() + np.trace(u + v - 2 * la.sqrtm(u @ v).real)))
H, R = "the cat sat quietly on the old mat by the open door", "the cat sat on the old red mat by the open back door"
rs = rouge_scorer.RougeScorer(["rouge1", "rouge2", "rougeL"]).score(R, H)
out["txt"] = dict(h=H, r=R, bleu=sacrebleu.sentence_bleu(H, [R], smooth_method="none").score, r1=rs["rouge1"].fmeasure, r2=rs["rouge2"].fmeasure, rl=rs["rougeL"].fmeasure, wer=jiwer.wer(R, H))
w = st.binomtest(43, 50).proportion_ci(method="wilson"); out["stat"] = dict(wilson=[w.low, w.high], mcnemar=st.binomtest(3, 15).pvalue)
out["versions"] = {k: md.version(k) for k in ("numpy", "scipy", "scikit-learn", "scikit-image", "pycocotools", "sacrebleu", "rouge-score", "jiwer", "torchvision")}
rnd = lambda x: {k: rnd(v) for k, v in x.items()} if isinstance(x, dict) else [rnd(v) for v in x] if isinstance(x, list) else float(f"{x:.10g}") if isinstance(x, float) else x
(pathlib.Path(__file__).parent / "fixtures.json").write_text(json.dumps(rnd(out)))
print("wrote fixtures", out["versions"])
