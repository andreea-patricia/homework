/* Physics practice: endless questions with new numbers each time. */
(function (root) {
  'use strict';

  var G = 10;

  /* ---------- helpers ---------- */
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

  var THINGS = ['plush cat', 'watermelon', 'bowling ball', 'backpack of homework',
    'pumpkin', 'toy robot', 'sack of potatoes', 'giant teddy bear'];
  var DEVICES = ['toaster', 'hairdryer', 'robot vacuum', 'gaming PC', 'kettle',
    'desk fan', 'electric blanket'];
  var PARTS = ['bulb', 'heater', 'buzzer', 'motor'];

  // Remove slips that happen to equal the right answer, and duplicates.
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

  /* ---------- energy ---------- */
  function ke() {
    var m = pick([2, 4, 6, 8, 10]), v = rnd(2, 9), t = pick(THINGS);
    var a = 0.5 * m * v * v;
    return finish({
      topic: 'energy', kind: 'num', unit: 'J', answer: a, inputs: { m: m, v: v },
      prompt: 'A ' + m + ' kg ' + t + ' is flung across the ice at ' + v + ' m/s. What is its kinetic energy?',
      formula: 'KE = ½ × m × v²',
      working: ['KE = ½ × m × v²', 'KE = ½ × ' + m + ' × ' + v + '²', 'KE = ½ × ' + m + ' × ' + (v * v), 'KE = ' + f(a) + ' J'],
      slips: [
        { v: m * v, msg: 'That is mass × speed. Square the speed first, then multiply by the mass and the half.' },
        { v: m * v * v, msg: 'You forgot the ½.' }
      ]
    });
  }

  function gpe() {
    var m = rnd(2, 9), h = rnd(2, 40), t = pick(THINGS);
    var a = m * G * h;
    return finish({
      topic: 'energy', kind: 'num', unit: 'J', answer: a, inputs: { m: m, h: h },
      prompt: 'A ' + m + ' kg ' + t + ' is lifted ' + h + ' m into the air by a crane. (g = 10 N/kg) How much gravitational potential energy does it gain?',
      formula: 'GPE = m × g × h',
      working: ['GPE = m × g × h', 'GPE = ' + m + ' × 10 × ' + h, 'GPE = ' + f(a) + ' J'],
      slips: [{ v: m * h, msg: 'You left out g. GPE = m × g × h.' }]
    });
  }

  function drop() {
    var m = pick([2, 4, 5, 6, 8]), h = pick([20, 30, 40, 50, 60, 80]), t = pick(THINGS);
    var vmax = Math.sqrt(2 * G * h);
    var v = rnd(Math.max(3, Math.floor(vmax * 0.6)), Math.floor(vmax * 0.9));
    if (m % 2 === 1 && v % 2 === 1) v -= 1; // keeps the answer free of .5s
    var g = m * G * h, k = 0.5 * m * v * v, w = g - k;
    return finish({
      topic: 'energy', kind: 'num', unit: 'J', answer: w, inputs: { m: m, h: h, v: v },
      prompt: 'A ' + m + ' kg ' + t + ' is dropped from a ' + h + ' m tall building. It hits the ground at ' + v + ' m/s. How much energy is wasted (dissipated) on the way down? (g = 10 N/kg)',
      formula: 'wasted = GPE lost − KE gained',
      working: [
        'GPE lost = m × g × h = ' + m + ' × 10 × ' + h + ' = ' + f(g) + ' J',
        'KE at the bottom = ½ × m × v² = ½ × ' + m + ' × ' + v + '² = ' + f(k) + ' J',
        'Wasted = ' + f(g) + ' − ' + f(k) + ' = ' + f(w) + ' J'
      ],
      slips: [
        { v: g, msg: 'That is the GPE it started with. Some of it became KE, so subtract the KE at the bottom.' },
        { v: k, msg: 'That is the KE at the bottom. The wasted energy is what is left from the GPE: GPE − KE.' }
      ]
    });
  }

  function work() {
    var F = rnd(5, 60), s = rnd(2, 15), t = pick(THINGS);
    var a = F * s;
    return finish({
      topic: 'energy', kind: 'num', unit: 'J', answer: a, inputs: { F: F, s: s },
      prompt: 'You push a ' + t + ' across the floor with a force of ' + F + ' N for ' + s + ' m. How much work do you do?',
      formula: 'W = F × s',
      working: ['W = F × s', 'W = ' + F + ' × ' + s, 'W = ' + f(a) + ' J'],
      slips: [{ v: F + s, msg: 'Work done is force multiplied by distance, not added.' }]
    });
  }

  function eff() {
    var E = pick([200, 400, 500, 800, 1000]), p = pick([20, 25, 40, 50, 60, 75, 80]), d = pick(DEVICES);
    var useful = E * p / 100;
    return finish({
      topic: 'energy', kind: 'num', unit: '%', answer: p, inputs: { E: E, useful: useful },
      prompt: 'A ' + d + ' takes in ' + f(E) + ' J of energy and transfers ' + f(useful) + ' J usefully. What is its efficiency as a percentage?',
      formula: 'efficiency = useful output ÷ total input',
      working: ['efficiency = useful ÷ total input', 'efficiency = ' + f(useful) + ' ÷ ' + f(E) + ' = ' + round(useful / E, 3), 'As a percentage: ' + p + '%'],
      slips: [
        { v: 100 - p, msg: 'That is the wasted percentage. Efficiency uses the useful energy on top.' },
        { v: round(useful / E, 3), msg: 'Right ratio, but multiply by 100 for a percentage.' }
      ]
    });
  }

  function eff2() {
    var E = pick([200, 400, 500, 800, 1000]), p = pick([20, 25, 40, 50, 60, 75, 80]), d = pick(DEVICES);
    var useful = E * p / 100, wasted = E - useful;
    return finish({
      topic: 'energy', kind: 'num', unit: 'J', answer: wasted, inputs: { E: E, p: p },
      prompt: 'A ' + d + ' is ' + p + '% efficient and takes in ' + f(E) + ' J of energy. How much energy is wasted?',
      formula: 'wasted = total input − useful output',
      working: [
        'Useful energy = ' + p + '% of ' + f(E) + ' = ' + f(useful) + ' J',
        'Wasted = ' + f(E) + ' − ' + f(useful) + ' = ' + f(wasted) + ' J'
      ],
      slips: [{ v: useful, msg: 'That is the useful energy. Wasted = total − useful.' }]
    });
  }

  /* ---------- electricity ---------- */
  function charge() {
    var I = rnd(2, 9), t = rnd(5, 30), d = pick(DEVICES);
    var a = I * t;
    return finish({
      topic: 'electricity', kind: 'num', unit: 'C', answer: a, inputs: { I: I, t: t },
      prompt: 'A ' + d + ' draws a current of ' + I + ' A for ' + t + ' s. How much charge flows through it?',
      formula: 'Q = I × t',
      working: ['Q = I × t', 'Q = ' + I + ' × ' + t, 'Q = ' + f(a) + ' C'],
      slips: [{ v: I + t, msg: 'Charge is current multiplied by time, not added.' }]
    });
  }

  function ohm() {
    var part = pick(PARTS), I = rnd(1, 6), R = rnd(2, 12), V = I * R;
    var variant = pick(['V', 'R', 'I']);
    if (variant === 'V') {
      return finish({
        topic: 'electricity', kind: 'num', unit: 'V', answer: V, inputs: { I: I, R: R },
        prompt: 'A ' + part + ' has a resistance of ' + R + ' Ω and a current of ' + I + ' A flows through it. What is the potential difference across it?',
        formula: 'V = I × R',
        working: ['V = I × R', 'V = ' + I + ' × ' + R, 'V = ' + f(V) + ' V'],
        slips: [{ v: R / I, msg: 'You divided. To find V, multiply: V = I × R.' }]
      });
    }
    if (variant === 'R') {
      return finish({
        topic: 'electricity', kind: 'num', unit: 'Ω', answer: R, inputs: { V: V, I: I },
        prompt: 'A potential difference of ' + V + ' V across a ' + part + ' gives a current of ' + I + ' A. What is its resistance?',
        formula: 'R = V ÷ I',
        working: ['V = I × R, so R = V ÷ I', 'R = ' + V + ' ÷ ' + I, 'R = ' + f(R) + ' Ω'],
        slips: [{ v: I / V, msg: 'Upside down. R = V ÷ I.' }, { v: V * I, msg: 'To find R you divide V by I.' }]
      });
    }
    return finish({
      topic: 'electricity', kind: 'num', unit: 'A', answer: I, inputs: { V: V, R: R },
      prompt: 'A ' + part + ' of resistance ' + R + ' Ω is connected to ' + V + ' V. What current flows through it?',
      formula: 'I = V ÷ R',
      working: ['V = I × R, so I = V ÷ R', 'I = ' + V + ' ÷ ' + R, 'I = ' + f(I) + ' A'],
      slips: [{ v: R / V, msg: 'Upside down. I = V ÷ R.' }, { v: V * R, msg: 'To find I you divide V by R.' }]
    });
  }

  function powIV() {
    var I = pick([1, 2, 3, 5, 8]), V = pick([6, 12, 230]), d = pick(DEVICES);
    var a = I * V;
    return finish({
      topic: 'electricity', kind: 'num', unit: 'W', answer: a, inputs: { I: I, V: V },
      prompt: 'A ' + d + ' runs on ' + V + ' V and draws ' + I + ' A. What is its power?',
      formula: 'P = I × V',
      working: ['P = I × V', 'P = ' + I + ' × ' + V, 'P = ' + f(a) + ' W'],
      slips: [{ v: round(V / I, 3), msg: 'Power is I × V, not V ÷ I.' }]
    });
  }

  function powI2R() {
    var I = rnd(2, 6), R = rnd(2, 10);
    var a = I * I * R;
    return finish({
      topic: 'electricity', kind: 'num', unit: 'W', answer: a, inputs: { I: I, R: R },
      prompt: 'A current of ' + I + ' A flows through a ' + R + ' Ω heating coil. How much power is dissipated as heat?',
      formula: 'P = I² × R',
      working: ['P = I² × R', 'P = ' + I + '² × ' + R, 'P = ' + (I * I) + ' × ' + R, 'P = ' + f(a) + ' W'],
      slips: [
        { v: (I * R) * (I * R), msg: 'You squared both numbers. Square only the current, then multiply by R.' },
        { v: I * R, msg: 'That is V = I × R. For power you need I² × R.' }
      ]
    });
  }

  function energyPT() {
    var P = pick([100, 500, 1000, 2000]), d = pick(DEVICES);
    if (Math.random() < 0.4) {
      var mins = pick([1, 2, 3, 5]), a1 = P * mins * 60;
      return finish({
        topic: 'electricity', kind: 'num', unit: 'J', answer: a1, inputs: { P: P, t: mins * 60 },
        prompt: 'A ' + d + ' rated at ' + f(P) + ' W runs for ' + mins + (mins === 1 ? ' minute' : ' minutes') + '. How much energy does it transfer?',
        formula: 'E = P × t (time in seconds)',
        working: ['Convert the time: ' + mins + ' min = ' + (mins * 60) + ' s', 'E = P × t', 'E = ' + f(P) + ' × ' + (mins * 60), 'E = ' + f(a1) + ' J'],
        slips: [{ v: P * mins, msg: 'Convert minutes to seconds first (× 60).' }]
      });
    }
    var t = pick([10, 30, 60, 120]), a = P * t;
    return finish({
      topic: 'electricity', kind: 'num', unit: 'J', answer: a, inputs: { P: P, t: t },
      prompt: 'A ' + d + ' rated at ' + f(P) + ' W runs for ' + t + ' s. How much energy does it transfer?',
      formula: 'E = P × t',
      working: ['E = P × t', 'E = ' + f(P) + ' × ' + t, 'E = ' + f(a) + ' J'],
      slips: [{ v: round(P / t, 3), msg: 'You divided. Energy = power × time.' }]
    });
  }

  function series() {
    var part = pick(['lamp', 'sensor', 'robot']);
    var a1 = rnd(2, 9), a2 = rnd(2, 9), a3 = rnd(2, 9), a = a1 + a2 + a3;
    return finish({
      topic: 'electricity', kind: 'num', unit: 'Ω', answer: a, inputs: { a1: a1, a2: a2, a3: a3 },
      prompt: 'A ' + part + ' circuit has three resistors of ' + a1 + ' Ω, ' + a2 + ' Ω and ' + a3 + ' Ω connected in series. What is the total resistance?',
      formula: 'R total = R1 + R2 + R3 (series)',
      working: ['In series, resistances add up', 'R total = ' + a1 + ' + ' + a2 + ' + ' + a3, 'R total = ' + f(a) + ' Ω'],
      slips: []
    });
  }

  /* ---------- heat and density ---------- */
  var MATERIALS = [['water', 4200], ['cooking oil', 2000], ['aluminium', 900], ['copper', 390]];

  function shc() {
    var mat = pick(MATERIALS), name = mat[0], c = mat[1], m = pick([0.5, 1, 2, 3]);
    if (Math.random() < 0.5) {
      var rise = pick([5, 10, 20, 30]), a1 = m * c * rise;
      return finish({
        topic: 'heat', kind: 'num', unit: 'J', answer: a1, inputs: { m: m, c: c, d: rise },
        prompt: 'How much energy is needed to heat ' + m + ' kg of ' + name + ' by ' + rise + ' °C? (specific heat capacity of ' + name + ' = ' + f(c) + ' J/kg°C)',
        formula: 'Q = m × c × Δθ',
        working: ['Q = m × c × Δθ', 'Q = ' + m + ' × ' + f(c) + ' × ' + rise, 'Q = ' + f(a1) + ' J'],
        slips: [{ v: m * c, msg: 'You left out the temperature change (Δθ).' }]
      });
    }
    var start = pick([10, 15, 20, 25]), rise2 = pick([5, 10, 20, 30]), end = start + rise2, a = m * c * rise2;
    return finish({
      topic: 'heat', kind: 'num', unit: 'J', answer: a, inputs: { m: m, c: c, d: rise2 },
      prompt: m + ' kg of ' + name + ' is heated from ' + start + ' °C to ' + end + ' °C. How much energy does it gain? (specific heat capacity of ' + name + ' = ' + f(c) + ' J/kg°C)',
      formula: 'Q = m × c × Δθ',
      working: ['Δθ = final − start = ' + end + ' − ' + start + ' = ' + rise2 + ' °C', 'Q = m × c × Δθ', 'Q = ' + m + ' × ' + f(c) + ' × ' + rise2, 'Q = ' + f(a) + ' J'],
      slips: [{ v: m * c * end, msg: 'Use the temperature change (final − start), not the final temperature.' }]
    });
  }

  function density() {
    var rho = pick([0.8, 1.2, 2.7, 7.8, 8.9, 11.3]), V = pick([10, 20, 25, 40, 50, 100]);
    var m = round(rho * V, 2), variant = pick(['rho', 'm', 'V']);
    if (variant === 'rho') {
      return finish({
        topic: 'heat', kind: 'num', unit: 'g/cm³', answer: rho, inputs: { m: m, V: V },
        prompt: 'A mystery block has a mass of ' + f(m) + ' g and a volume of ' + V + ' cm³. What is its density?',
        formula: 'ρ = m ÷ V',
        working: ['ρ = m ÷ V', 'ρ = ' + f(m) + ' ÷ ' + V, 'ρ = ' + f(rho) + ' g/cm³'],
        slips: [{ v: round(V / m, 3), msg: 'Upside down. Density = mass ÷ volume.' }]
      });
    }
    if (variant === 'm') {
      return finish({
        topic: 'heat', kind: 'num', unit: 'g', answer: m, inputs: { rho: rho, V: V },
        prompt: 'A block has a density of ' + f(rho) + ' g/cm³ and a volume of ' + V + ' cm³. What is its mass?',
        formula: 'm = ρ × V',
        working: ['ρ = m ÷ V, so m = ρ × V', 'm = ' + f(rho) + ' × ' + V, 'm = ' + f(m) + ' g'],
        slips: [{ v: round(V / rho, 3), msg: 'You divided. Mass = density × volume.' }]
      });
    }
    return finish({
      topic: 'heat', kind: 'num', unit: 'cm³', answer: V, inputs: { m: m, rho: rho },
      prompt: 'A block has a mass of ' + f(m) + ' g and a density of ' + f(rho) + ' g/cm³. What is its volume?',
      formula: 'V = m ÷ ρ',
      working: ['ρ = m ÷ V, so V = m ÷ ρ', 'V = ' + f(m) + ' ÷ ' + f(rho), 'V = ' + f(V) + ' cm³'],
      slips: [{ v: round(m * rho, 3), msg: 'You multiplied. Volume = mass ÷ density.' }]
    });
  }

  /* ---------- multiple choice (first option is the right one; shuffled on screen) ---------- */
  var MCQS = [
    { topic: 'energy', prompt: 'A plush cat is thrown straight up. At the very top of its flight, which energy store is biggest? (ignore air resistance)',
      options: ['Gravitational potential', 'Kinetic', 'Thermal'],
      explain: 'At the top it stops for a moment, so its kinetic energy is zero and the energy is stored as gravitational potential.' },
    { topic: 'energy', prompt: 'A toaster wastes some of the energy it takes in. Where does most of the wasted energy end up?',
      options: ['Thermal energy in the surroundings', 'Chemical energy in the bread', 'Kinetic energy of the toast'],
      explain: 'Wasted energy is dissipated, mostly as thermal energy spreading into the surroundings.' },
    { topic: 'energy', prompt: 'Which of these is NOT a way thermal energy is transferred?',
      options: ['Insulation', 'Conduction', 'Convection', 'Radiation'],
      explain: 'Thermal energy moves by conduction, convection and radiation. Insulation slows these down.' },
    { topic: 'energy', prompt: 'Which renewable resource is unreliable because it depends on the weather?',
      options: ['Wind', 'Geothermal', 'Natural gas'],
      explain: 'Wind is renewable but only generates when the wind blows. Geothermal is reliable and natural gas is non-renewable.' },
    { topic: 'energy', prompt: 'Which statement about efficiency is true?',
      options: ['It can never be more than 100%', 'It is the wasted energy divided by the total energy', 'It is measured in joules'],
      explain: 'Some energy is always dissipated, so efficiency is at most 100%. It uses useful energy ÷ total energy and has no unit.' },
    { topic: 'heat', prompt: 'A block has a density of 0.8 g/cm³. What happens when it is put in water (1 g/cm³)?',
      options: ['It floats because it is less dense than water', 'It sinks because its density is below 1', 'It floats because it is denser than water'],
      explain: 'Objects less dense than water float in it.' },
    { topic: 'heat', prompt: 'Which method of thermal energy transfer does not need any particles?',
      options: ['Radiation', 'Conduction', 'Convection'],
      explain: 'Radiation is infrared waves, which can travel through a vacuum. Conduction and convection need particles.' },
    { topic: 'heat', prompt: 'A material has a high specific heat capacity. What does that mean?',
      options: ['It needs a lot of energy to raise its temperature', 'It heats up very quickly', 'It conducts heat very well'],
      explain: 'Specific heat capacity is the energy needed to warm 1 kg by 1 °C. A high value means lots of energy is needed.' },
    { topic: 'heat', prompt: 'In convection, why does a warm fluid rise?',
      options: ['It expands and becomes less dense', 'Its particles become heavier', 'It conducts heat upwards faster'],
      explain: 'The warm fluid expands, so it is less dense than the cooler fluid around it and rises.' },
    { topic: 'heat', prompt: 'Why are metals good thermal conductors?',
      options: ['They have free electrons that carry energy quickly', 'They have no particles to slow energy down', 'They are always hotter than non-metals'],
      explain: 'Metals pass energy on through vibrating particles and also through free electrons.' },
    { topic: 'electricity', prompt: 'Two bulbs are connected in parallel. One bulb breaks. What happens to the other?',
      options: ['It stays on at the same brightness', 'It goes out', 'It gets dimmer'],
      explain: 'Each branch of a parallel circuit works independently and gets the full potential difference.' },
    { topic: 'electricity', prompt: 'Which instrument is connected in series with a component?',
      options: ['Ammeter', 'Voltmeter', 'Thermometer'],
      explain: 'An ammeter goes in series. A voltmeter goes in parallel across the component.' },
    { topic: 'electricity', prompt: 'What happens to the resistance of an LDR as it gets brighter?',
      options: ['It decreases', 'It increases', 'It stays the same'],
      explain: 'An LDR (light-dependent resistor) has lower resistance in brighter light.' },
    { topic: 'electricity', prompt: 'Which wire in a plug does the fuse go in?',
      options: ['Live', 'Neutral', 'Earth'],
      explain: 'The fuse goes in the live wire so that it cuts off the supply when the current is too large.' },
    { topic: 'electricity', prompt: 'What is the job of the earth wire?',
      options: ['To carry current safely to the ground if the casing becomes live', 'To complete the circuit each cycle', 'To melt and break the circuit if the current is too big'],
      explain: 'The earth wire is a safety wire. The fuse is the part that melts.' },
    { topic: 'electricity', prompt: 'Which statement is true for components in series?',
      options: ['The current is the same through each one', 'The potential difference is the same across each one', 'The total resistance is less than the smallest resistor'],
      explain: 'In series the current is the same and the potential difference is shared. The other two statements describe parallel circuits.' },
    { topic: 'electricity', prompt: 'A diode is connected the wrong way round in a circuit. What happens?',
      options: ['Almost no current flows', 'Twice as much current flows', 'It melts straight away'],
      explain: 'A diode has a very high resistance in the reverse direction, so almost no current flows.' }
  ];

  /* ---------- picking questions ---------- */
  var POOLS = {
    energy: [ke, gpe, drop, drop, work, eff, eff2],
    electricity: [charge, ohm, powIV, powI2R, energyPT, series],
    heat: [shc, density]
  };
  var TOPIC_LIST = ['energy', 'electricity', 'heat'];
  var last = null;

  function makeQuestion(topic) {
    for (var tries = 0; tries < 10; tries++) {
      var t = (topic && topic !== 'all') ? topic : pick(TOPIC_LIST);
      var q;
      var mcqs = MCQS.filter(function (m) { return m.topic === t; });
      if (Math.random() < 0.25 && mcqs.length) {
        var m = pick(mcqs);
        var correctText = m.options[0];
        var opts = shuffle(m.options);
        q = { topic: t, kind: 'mcq', prompt: m.prompt, options: opts,
          correct: opts.indexOf(correctText), explain: m.explain, id: 'mcq:' + m.prompt };
      } else {
        var gen = pick(POOLS[t]);
        q = gen();
        q.id = 'gen:' + gen.name;
      }
      if (q.id !== last || tries === 9) { last = q.id; return q; }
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

  var api = { makeQuestion: makeQuestion, checkNum: checkNum, generators: { ke: ke, gpe: gpe, drop: drop, work: work, eff: eff, eff2: eff2,
      charge: charge, ohm: ohm, powIV: powIV, powI2R: powI2R, energyPT: energyPT, series: series, shc: shc, density: density },
    MCQS: MCQS, f: f };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.PhysicsPractice = api;

  /* ---------- page ---------- */
  if (typeof document === 'undefined') return;

  var STREAK_KEY = 'homework-best-streak';
  var state = { topic: 'all', q: null, answered: false, total: 0, correct: 0, streak: 0, best: 0 };
  try { state.best = parseInt(localStorage.getItem(STREAK_KEY), 10) || 0; } catch (e) { /* storage not available */ }

  var card = document.getElementById('card');
  var statsBox = document.getElementById('stats');
  var topicBox = document.getElementById('topics');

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
    var q = makeQuestion(state.topic);
    state.q = q;
    state.answered = false;
    card.textContent = '';
    var wrap = el('div', 'q');
    wrap.appendChild(el('div', 'tag', (q.topic === 'heat' ? 'heat and density' : q.topic) + ' · question ' + (state.total + 1)));
    wrap.appendChild(el('div', 'prompt', q.prompt));
    card.appendChild(wrap);
    var holder = card;
    card = wrap;
    if (q.kind === 'mcq') renderMcq(q); else renderNum(q);
    card = holder;
  }

  topicBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-topic]');
    if (!b) return;
    state.topic = b.getAttribute('data-topic');
    Array.prototype.forEach.call(topicBox.querySelectorAll('button'), function (x) {
      x.classList.toggle('on', x === b);
      x.classList.toggle('ghost', x !== b);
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
  newQuestion();
})(typeof window !== 'undefined' ? window : globalThis);
