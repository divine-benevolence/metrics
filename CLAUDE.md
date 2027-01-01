# CLAUDE.md: Metrics guide

Instructions for any assistant (or person) editing this repository.

## Standing rules from the owner

1. **The last page is always the references page.** `sources.md` stays the final entry of `_data/nav.yml`. It is
   generated from `_data/sources.yml`; add a source there and its id to the `src` list of the page that uses it.
2. **The appearance selector is a paint-palette icon, icon only.** Never a label, never "Aa".
3. **Content comes first.** Every chapter has at least one figure or live lab that explains something, a
   "Check yourself", a summary for a ten-year-old with something to try, and its sources.
4. **Nothing appears out of nowhere.** The Big Picture comes first. New terms go in `_data/glossary.yml`.
5. **Numbers are honest.** A number is computed by `assets/js/core.js`, printed by a snippet that ran, or cited.
   `core.js` must agree with the reference libraries. Say what each metric cannot see.
6. **Plain words.** Short sentences, no hype, no emoji, no small capital labels over headings.

## Build and check

```bash
bundle exec jekyll build --baseurl /metrics       # LC_ALL=C.UTF-8
node tools/test_core.js                           # core.js against tools/fixtures.json, and the numbers quoted in chapters
python3 tools/check_site.py                       # structure, ids, links, sources-last, palette icon
python3 tools/run_snippets.py --check             # Python examples print what the page shows
node tools/shoot.js http://localhost:4000/metrics # render every page at two widths (Playwright)
python3 tools/fixtures.py                         # ask the reference libraries again (only after adding a metric)
```

A computed number in a chapter is followed by a hidden check, `<!--n:expression=value-->`, which `test_core.js`
evaluates. Helpers: `C` (core), `y` and `s` (truth and scores of the crate), `at(t)` its four counts at threshold t, and
`V.words`, `V.bitdb`, `V.freNull`, `V.eceNull`, `V.bestof`, `V.simp` from the labs.

## Adding a metric

1. Add it to `core.js`, to `tools/fixtures.py` (from a library people trust) and to `test_core.js`.
2. Add a record to `_data/meters.yml` (fields explained at its top). The cabinet, the chapter's data plates and the
   counter in chapter 1 read it.

## Layout

- Pages are Markdown with front matter: `title, tease, dek, hero, quiz, ten, try, src`. The layout adds everything else.
- One hundred apples (`C.apples`) run through the home page, the Big Picture and chapters 3 to 5. Changing the seed
  changes numbers in many places; the tests will say where.
- `assets/js/figs.js`: `V.dial`, figures (`V.fig`), labs (`V.lab`); `bigpic.js` the Big Picture; `cabinet.js` the
  cabinet; `home.js` the bench on the home page; `meters.js` is `_data/meters.yml` for the browser.
- `assets/js/viz.js`, `kit.js`, `assets/css/kit.css` are shared with sibling guides; `site.css` is this guide's identity:
  an inspector's cabinet, bottle-green enamel and white dials, Encode Sans and Faustina. `warmth.js` is shared byte for byte.
- `docs/metrics/**` are stubs that send the old addresses to the new data plates (`_layouts/moved.html`). Keep them.

## Footer bar and search tags

- `assets/js/footbar.js` adds Star, Bookmark, Share, Cite and the visitor count after the feedback link. The file is the same
  in every guide: change it everywhere at once.
- `_includes/seo.html` writes the canonical address, preview card and citation tags. The preview picture is
  `assets/social.png` (1200 × 630, a screenshot of the home page): retake it after a redesign.

## Step-by-step walkthroughs

- `<details class="walk" id="walk-ID" data-walk="PACK/ID"><summary>Title</summary></details>` on one line, with a blank line on both sides. It is always
  closed at first. Opened, it lists every step with its formula and variables, then runs the same steps on real tensors: each formula is
  drawn with the tensors in the places of their names, and large tensors as a stack of channels.
- `assets/js/walk.js` is the engine and explains the format at the top; `assets/css/walk.css` its look. Packs here: `walk-calib.js`, `walk-lm.js`, `walk-media.js`, `walk-ml.js`, `walk-vision.js`.
  Engine, style, packs and `tools/test_walks.js` are the same files in every guide: change them everywhere at once.
- `node tools/test_walks.js` runs every walkthrough with every setting. Numbers are computed in the page, never typed.

## Languages

- The chapters are written in English only. `assets/js/i18n.js` shows them in Chinese, block by block, from the generated dictionaries in
  `i18n/zh/`. It is the same file in every guide: change it everywhere at once. Never edit a dictionary by hand.
- After an edit the changed paragraph shows in English until the dictionaries are made again. How:
  `scripts/guides-i18n/README.md` in `divine-benevolence.github.io`.
- `translate="no"` on an element keeps it, and all inside it, in English.
