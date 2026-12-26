/* Site search. Reads window.SEARCH_INDEX (made by build-search.py). */
(function () {
  'use strict';
  var index = window.SEARCH_INDEX || [];
  var input = document.getElementById('q');
  var meta = document.getElementById('meta');
  var box = document.getElementById('results');

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function tokens(q) {
    return q.toLowerCase().split(/[\s,]+/).filter(function (t) { return t.length > 0; });
  }

  function count(hay, t) {
    var n = 0, i = hay.indexOf(t);
    while (i !== -1) { n++; i = hay.indexOf(t, i + t.length); }
    return n;
  }

  function search(q) {
    var toks = tokens(q), out = [];
    if (!toks.length) return out;
    index.forEach(function (e) {
      var head = e.heading.toLowerCase(), subs = e.subs.toLowerCase(), text = e.text.toLowerCase(), score = 0;
      for (var i = 0; i < toks.length; i++) {
        var t = toks[i];
        var h = count(head, t), s = count(subs, t), b = count(text, t);
        if (!h && !s && !b) return;          // every word must appear (AND)
        score += h * 10 + s * 4 + Math.min(b, 10);
      }
      out.push({ e: e, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }

  function snippet(e, toks) {
    var text = e.text, low = text.toLowerCase(), pos = -1;
    for (var i = 0; i < toks.length && pos < 0; i++) pos = low.indexOf(toks[i]);
    if (pos < 0) pos = 0;
    var start = Math.max(0, pos - 70), end = Math.min(text.length, pos + 170);
    var s = (start > 0 ? '… ' : '') + text.slice(start, end) + (end < text.length ? ' …' : '');
    return s;
  }

  function highlight(s, toks) {
    var out = esc(s);
    toks.forEach(function (t) {
      out = out.replace(new RegExp('(' + reEsc(esc(t)) + ')', 'gi'), '<mark>$1</mark>');
    });
    return out;
  }

  function render(q) {
    box.textContent = '';
    var toks = tokens(q);
    if (!toks.length) { meta.textContent = 'Type a word to search.'; return; }
    var res = search(q);
    meta.textContent = res.length ? res.length + ' section' + (res.length === 1 ? '' : 's') + ' found' : 'Nothing found. Try fewer or simpler words.';
    res.slice(0, 40).forEach(function (r) {
      var e = r.e, div = document.createElement('div');
      div.className = 'hit';
      div.innerHTML = '<div class="where">' + esc(e.pageTitle) + '</div>' +
        '<a class="t" href="' + e.page + '#' + e.id + '">' + highlight(e.heading, toks) + '</a>' +
        '<p>' + highlight(snippet(e, toks), toks) + '</p>';
      box.appendChild(div);
    });
  }

  var params = new URLSearchParams(location.search);
  var q0 = params.get('q') || '';
  input.value = q0;
  render(q0);
  input.addEventListener('input', function () {
    render(input.value);
    try { history.replaceState(null, '', input.value ? '?q=' + encodeURIComponent(input.value) : 'search.html'); } catch (e) { /* ignore */ }
  });
})();
