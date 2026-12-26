/* Practice engine: picks questions from the subject banks and runs the page. */
(function (root) {
  'use strict';
  var H = root.PracticeHelpers || require('./practice-core.js');
  var Banks = root.PracticeBanks;
  var pick = H.pick, f = H.f, shuffle = H.shuffle, mcq = H.mcq;
  var SUBJECTS = ['physics', 'biology', 'chemistry'];
  var last = null;

  function topicKeys(bank) { return Object.keys(bank.topics); }

  function makeQuestion(subject, topic) {
    var bank = Banks[subject];
    for (var tries = 0; tries < 10; tries++) {
      var t = (topic && topic !== 'all') ? topic : pick(topicKeys(bank));
      var q, id;
      var mcqs = bank.mcqs.filter(function (m) { return m.topic === t; });
      if (Math.random() < bank.mcqChance && mcqs.length) {
        var m = pick(mcqs);
        q = mcq(t, m.prompt, m.options, m.explain);
        id = 'mcq:' + m.prompt;
      } else {
        var gen = pick(bank.topics[t].gens);
        q = gen();
        id = 'gen:' + gen.name;
        if (q.kind === 'mcq') id += ':' + q.prompt;
      }
      q.id = id; q.subject = subject;
      if (id !== last || tries === 9) { last = id; return q; }
    }
  }

  function checkNum(q, text) {
    var n = parseFloat(String(text).replace(/[,\s]/g, ''));
    if (isNaN(n)) return { invalid: true, ok: false };
    function close(a, b) { return Math.abs(a - b) <= Math.max(0.01, Math.abs(b) * 0.005); }
    var ok = close(n, q.answer), slip = null;
    if (!ok) {
      for (var i = 0; i < q.slips.length; i++) {
        if (close(n, q.slips[i].v)) { slip = q.slips[i].msg; break; }
      }
    }
    return { ok: ok, slip: slip, invalid: false };
  }

  var api = { makeQuestion: makeQuestion, checkNum: checkNum, banks: Banks, subjects: SUBJECTS };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.Practice = api;

  /* ---------- page ---------- */
  if (typeof document === 'undefined') return;

  var STREAK_KEY = 'homework-best-streak';
  var state = { subject: 'physics', topic: 'all', q: null, answered: false, total: 0, correct: 0, streak: 0, best: 0 };
  try { state.best = parseInt(localStorage.getItem(STREAK_KEY), 10) || 0; } catch (e) { /* storage not available */ }

  var card = document.getElementById('card');
  var statsBox = document.getElementById('stats');
  var topicBox = document.getElementById('topics');
  var subjectBox = document.getElementById('subjects');
  var titleEl = document.getElementById('title');
  var sheetLink = document.getElementById('sheetlink');
  var footLink = document.getElementById('footlink');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function renderStats() {
    statsBox.textContent = '';
    [['Answered', state.total], ['Correct', state.correct], ['Streak', state.streak], ['Best streak', state.best]].forEach(function (p) {
      var s = el('span', null, p[0] + ': ');
      s.appendChild(el('b', null, String(p[1])));
      statsBox.appendChild(s);
    });
  }

  function saveBest() {
    if (state.streak > state.best) {
      state.best = state.streak;
      try { localStorage.setItem(STREAK_KEY, String(state.best)); } catch (e) { /* ignore */ }
    }
  }

  var CHEER = { 3: 'Three in a row.', 5: 'Five in a row. Nice.', 10: 'Ten in a row. Unstoppable.', 15: 'Fifteen. Show-off.' };

  function record(ok) {
    state.total += 1;
    if (ok) { state.correct += 1; state.streak += 1; } else { state.streak = 0; }
    saveBest();
    renderStats();
  }

  function addNext(box) {
    var next = el('button', null, 'Next question');
    next.type = 'button';
    next.addEventListener('click', newQuestion);
    box.appendChild(el('div', null));
    var row = el('div', 'row');
    row.style.marginTop = '14px';
    row.appendChild(next);
    box.appendChild(row);
    next.focus();
  }

  function showResult(ok, lines, parent, extra) {
    var box = el('div', 'result' + (ok ? ' good' : ''));
    box.setAttribute('role', 'status');
    box.appendChild(el('strong', null, ok ? 'Correct.' : 'Not quite.'));
    if (ok && CHEER[state.streak]) box.appendChild(document.createTextNode(' ' + CHEER[state.streak]));
    if (extra) { box.appendChild(el('p', null, extra)); box.lastChild.style.margin = '8px 0 0'; }
    if (lines && lines.length) {
      var ol = el('ol');
      lines.forEach(function (l) { ol.appendChild(el('li', null, l)); });
      box.appendChild(ol);
    }
    parent.appendChild(box);
    return box;
  }

  function renderNum(q) {
    var form = el('form');
    form.setAttribute('novalidate', '');
    var label = el('label', 'muted', 'Your answer');
    label.setAttribute('for', 'ans');
    label.style.display = 'block';
    label.style.marginBottom = '6px';
    var row = el('div', 'row');
    var input = el('input');
    input.type = 'text';
    input.id = 'ans';
    input.setAttribute('inputmode', 'decimal');
    input.setAttribute('autocomplete', 'off');
    row.appendChild(input);
    row.appendChild(el('span', 'unit', q.unit));
    var check = el('button', null, 'Check');
    check.type = 'submit';
    var hintBtn = el('button', 'ghost', 'Show formula');
    hintBtn.type = 'button';
    var skip = el('button', 'ghost', 'Skip');
    skip.type = 'button';
    row.appendChild(check);
    row.appendChild(hintBtn);
    row.appendChild(skip);
    form.appendChild(label);
    form.appendChild(row);
    var hint = el('div', 'hint-box', q.formula);
    hint.hidden = true;
    form.appendChild(hint);
    var out = el('div');
    form.appendChild(out);
    card.appendChild(form);
    input.focus();

    hintBtn.addEventListener('click', function () { hint.hidden = !hint.hidden; });
    skip.addEventListener('click', newQuestion);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (state.answered) return;
      var res = checkNum(q, input.value);
      if (res.invalid) {
        out.textContent = '';
        var warn = el('div', 'result');
        warn.appendChild(document.createTextNode('Type just a number, like 120 or 2.5.'));
        out.appendChild(warn);
        return;
      }
      state.answered = true;
      input.disabled = true; check.disabled = true; hintBtn.hidden = true; skip.hidden = true;
      record(res.ok);
      out.textContent = '';
      var lines = q.working.slice();
      lines.push('Answer: ' + f(q.answer) + ' ' + q.unit);
      var box = showResult(res.ok, lines, out, res.slip);
      addNext(box);
    });
  }

  function renderMcq(q) {
    var box = el('div', 'options');
    var out = el('div');
    var buttons = [];
    q.options.forEach(function (text, i) {
      var b = el('button', null, text);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (state.answered) return;
        state.answered = true;
        var ok = i === q.correct;
        buttons.forEach(function (x, j) {
          x.disabled = true;
          if (j === q.correct) x.classList.add('right');
          else if (j === i) x.classList.add('wrong');
        });
        record(ok);
        var res = showResult(ok, null, out, q.explain);
        addNext(res);
      });
      buttons.push(b);
      box.appendChild(b);
    });
    card.appendChild(box);
    card.appendChild(out);
    var skip = el('button', 'ghost', 'Skip');
    skip.type = 'button';
    skip.style.marginTop = '14px';
    skip.addEventListener('click', newQuestion);
    card.appendChild(skip);
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { skip.hidden = true; });
    });
  }

  function newQuestion() {
    var q = makeQuestion(state.subject, state.topic);
    state.q = q;
    state.answered = false;
    card.textContent = '';
    var wrap = el('div', 'q');
    wrap.appendChild(el('div', 'tag', Banks[state.subject].topics[q.topic].label.toLowerCase() + ' · question ' + (state.total + 1)));
    wrap.appendChild(el('div', 'prompt', q.prompt));
    card.appendChild(wrap);
    var holder = card;
    card = wrap;
    if (q.kind === 'mcq') renderMcq(q); else renderNum(q);
    card = holder;
  }

  function button(label, attr, value, on) {
    var b = el('button', on ? 'on' : 'ghost', label);
    b.type = 'button';
    b.setAttribute(attr, value);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    return b;
  }

  function buildTopics() {
    var bank = Banks[state.subject];
    topicBox.textContent = '';
    topicBox.appendChild(button('All', 'data-topic', 'all', true));
    Object.keys(bank.topics).forEach(function (k) {
      topicBox.appendChild(button(bank.topics[k].label, 'data-topic', k, false));
    });
  }

  function setSubject(name) {
    if (!Banks[name]) name = 'physics';
    state.subject = name;
    state.topic = 'all';
    var bank = Banks[name];
    Array.prototype.forEach.call(subjectBox.querySelectorAll('button'), function (x) {
      var on = x.getAttribute('data-subject') === name;
      x.className = on ? 'on' : 'ghost';
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.getElementById('gnote').hidden = name !== 'physics';
    titleEl.textContent = bank.label + ' practice';
    document.title = bank.label + ' practice | Homework';
    sheetLink.href = bank.sheet + '#formulas';
    sheetLink.textContent = bank.label.toLowerCase() + ' sheet';
    footLink.href = bank.sheet;
    footLink.textContent = 'Open the ' + bank.label.toLowerCase() + ' sheet';
    buildTopics();
    last = null;
  }

  subjectBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-subject]');
    if (!b) return;
    setSubject(b.getAttribute('data-subject'));
    try { history.replaceState(null, '', '#' + state.subject); } catch (err) { /* ignore */ }
    newQuestion();
  });

  topicBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-topic]');
    if (!b) return;
    state.topic = b.getAttribute('data-topic');
    Array.prototype.forEach.call(topicBox.querySelectorAll('button'), function (x) {
      x.className = x === b ? 'on' : 'ghost';
      x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
    });
    newQuestion();
  });

  document.getElementById('reset').addEventListener('click', function () {
    state.total = 0; state.correct = 0; state.streak = 0;
    renderStats();
    newQuestion();
  });

  renderStats();
  setSubject((location.hash || '').replace('#', ''));
  newQuestion();
})(typeof window !== 'undefined' ? window : globalThis);
