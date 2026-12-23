/* The Instrument Cabinet: every metric as a dial on a shelf. */
addEventListener('DOMContentLoaded', function () {
  'use strict';
  var root = document.getElementById('cab'); if (!root) return; var H = V.h, M = window.METERS, st = { q: '', b: 'all' }, sel = null, btn = {};
  var G = [['numbers', 'For numbers'], ['classes', 'For yes or no'], ['thresholds', 'For scores and thresholds'], ['calibration', 'For stated chances'], ['ranking', 'For ranked lists'], ['boxes', 'For boxes'], ['masks', 'For shapes'], ['images', 'For pictures'], ['text', 'For words'], ['tensors', 'For two tensors'], ['doubt', 'For your own doubts']];
  var plate = H('div', { class: 'cab-p', 'aria-live': 'polite' }), wall = H('div', { class: 'cab-w' });
  function show(m, move) {
    sel = m; Object.keys(btn).forEach(function (k) { btn[k].setAttribute('aria-pressed', k === m.id); }); plate.textContent = '';
    plate.appendChild(H('div', {}, V.dial(m.v, { best: m.best, lo: m.lo, hi: m.hi, key: 'cab', label: m.n })));
    plate.appendChild(H('div', {}, [H('h3', {}, [m.n, m.a ? ' ' : '', m.a ? H('small', {}, m.a) : null]), H('p', { class: 'dp-q' }, m.q), H('dl', {}, [['Cannot see', m.blind], ['Reach for it', m.use], ['Formula', H('span', { class: 'fx' }, m.f)], ['In Python', H('code', {}, m.py)]].reduce(function (a, q) { return a.concat([H('dt', {}, q[0]), H('dd', {}, q[1])]); }, [])), H('p', {}, H('a', { href: m.g + '.html#m-' + m.id }, 'Read the chapter'))]));
    if (move) { try { history.replaceState(null, '', '#' + m.id); } catch (e) {} if (plate.getBoundingClientRect().top > innerHeight - 160) plate.scrollIntoView({ block: 'nearest', behavior: V.still ? 'auto' : 'smooth' }); }
  }
  function filter() { var q = st.q.toLowerCase(); M.forEach(function (m) { var t = [m.n, m.a, m.q, m.blind, m.use].join(' ').toLowerCase(); btn[m.id].classList.toggle('dim', !((!q || t.indexOf(q) >= 0) && (st.b === 'all' || m.best === st.b))); }); }
  var seg = H('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Good reading' }, [['all', 'All'], ['hi', 'High is good'], ['lo', 'Low is good']].map(function (o) { return H('button', { type: 'button', role: 'radio', 'aria-checked': o[0] === 'all', on: { click: function () { st.b = o[0]; [].forEach.call(seg.children, function (b) { b.setAttribute('aria-checked', b.textContent === o[1]); }); filter(); } } }, o[1]); }));
  root.appendChild(H('div', { class: 'cab-c' }, [H('input', { type: 'search', placeholder: 'Try “rare”, “order” or “outliers”', 'aria-label': 'Filter the instruments', on: { input: function (e) { st.q = e.target.value; filter(); } } }), seg])); root.appendChild(plate); root.appendChild(wall); plate.style.margin = '0 0 1rem';
  G.forEach(function (g) { wall.appendChild(H('section', { class: 'shelf' }, [H('h2', {}, H('a', { href: g[0] + '.html' }, g[1])), H('div', { class: 'shelf-g' }, M.filter(function (m) { return m.g === g[0]; }).map(function (m) { return btn[m.id] = H('button', { type: 'button', class: 'ins', 'aria-pressed': 'false', on: { click: function () { show(m, 1); } } }, [V.dial(m.v, { best: m.best, label: m.n }), m.n]); }))])); });
  var h = location.hash.slice(1); show(M.filter(function (m) { return m.id === h; })[0] || M.filter(function (m) { return m.id === 'accuracy'; })[0]);
});
