/* Shared helpers for the practice question banks. */
(function (root) {
  'use strict';

  function rnd(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function round(n, dp) {
    var f = Math.pow(10, dp === undefined ? 3 : dp);
    return Math.round(n * f) / f;
  }
  // Format a number with thousands separators, e.g. 84000 -> "84,000"
  function f(n) {
    var parts = String(round(n, 3)).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

  // Remove "common slip" answers that equal the right answer, and duplicates.
  function finish(q) {
    var seen = {};
    q.slips = (q.slips || []).filter(function (s) {
      var key = String(round(s.v, 3));
      if (Math.abs(s.v - q.answer) < 1e-9 || seen[key]) return false;
      seen[key] = true;
      return true;
    });
    q.answer = round(q.answer, 3);
    return q;
  }

  // Build a multiple choice question. The first option given is the right one.
  function mcq(topic, prompt, options, explain) {
    var correctText = options[0], opts = shuffle(options);
    return { topic: topic, kind: 'mcq', prompt: prompt, options: opts, correct: opts.indexOf(correctText), explain: explain };
  }

  root.PracticeHelpers = { rnd: rnd, pick: pick, round: round, f: f, shuffle: shuffle, gcd: gcd, finish: finish, mcq: mcq };
  root.PracticeBanks = root.PracticeBanks || {};
  if (typeof module !== 'undefined' && module.exports) { module.exports = root.PracticeHelpers; }
})(typeof window !== 'undefined' ? window : globalThis);
