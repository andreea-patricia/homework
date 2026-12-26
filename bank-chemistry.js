/* Chemistry question bank. */
(function (root) {
  'use strict';
  var H = root.PracticeHelpers, rnd = H.rnd, pick = H.pick, round = H.round, f = H.f, finish = H.finish,
    gcd = H.gcd, mcq = H.mcq, shuffle = H.shuffle;

  /* ---------- particles and separation ---------- */
  function rf() {
    var s = pick([8, 10, 20]), d = rnd(1, s - 1);
    var a = d / s;
    return finish({
      topic: 'particles', kind: 'num', unit: '', answer: a, inputs: { d: d, s: s },
      prompt: 'In a chromatography experiment the solvent front moved ' + s + ' cm. One spot moved ' + d + ' cm. What is its Rf value?',
      formula: 'Rf = distance moved by the substance ÷ distance moved by the solvent',
      working: ['Rf = distance moved by the substance ÷ distance moved by the solvent', 'Rf = ' + d + ' ÷ ' + s, 'Rf = ' + f(a)],
      slips: [
        { v: s / d, msg: 'You turned it upside down. The substance distance goes on top.' },
        { v: d, msg: 'That is the distance. Divide by the solvent front distance to get Rf.' }
      ]
    });
  }

  /* ---------- periodic table and atoms ---------- */
  var ATOMS = [['lithium', 'Li', 3, 7], ['carbon', 'C', 6, 12], ['nitrogen', 'N', 7, 14], ['oxygen', 'O', 8, 16],
    ['sodium', 'Na', 11, 23], ['magnesium', 'Mg', 12, 24], ['aluminium', 'Al', 13, 27], ['chlorine', 'Cl', 17, 35],
    ['potassium', 'K', 19, 39], ['calcium', 'Ca', 20, 40], ['iron', 'Fe', 26, 56]];
  var IONS = [['Na', 11, 1], ['Mg', 12, 2], ['Al', 13, 3], ['Ca', 20, 2], ['K', 19, 1], ['Cl', 17, -1], ['O', 8, -2]];

  function atomStructure() {
    var variant = pick(['neutrons', 'neutrons', 'ion']);
    if (variant === 'neutrons') {
      var a = pick(ATOMS), Z = a[2], A = a[3], n = A - Z;
      return finish({
        topic: 'periodic', kind: 'num', unit: 'neutrons', answer: n, inputs: { Z: Z, A: A },
        prompt: 'An atom of ' + a[0] + ' has atomic number ' + Z + ' and mass number ' + A + '. How many neutrons does it have?',
        formula: 'neutrons = mass number − atomic number',
        working: ['neutrons = mass number − atomic number', 'neutrons = ' + A + ' − ' + Z, 'neutrons = ' + n],
        slips: [
          { v: Z, msg: 'That is the number of protons. Subtract it from the mass number.' },
          { v: A + Z, msg: 'You added. Neutrons = mass number − atomic number.' },
          { v: A, msg: 'That is the mass number (protons + neutrons).' }
        ]
      });
    }
    var ion = pick(IONS), sym = ion[0], z = ion[1], c = ion[2];
    var e = z - c;
    var label = sym + (Math.abs(c) > 1 ? Math.abs(c) : '') + (c > 0 ? '+' : '−');
    return finish({
      topic: 'periodic', kind: 'num', unit: 'electrons', answer: e, inputs: { z: z, c: c },
      prompt: 'How many electrons are in one ' + label + ' ion? (The atom has atomic number ' + z + '.)',
      formula: 'A positive ion has lost electrons. A negative ion has gained electrons.',
      working: ['A neutral atom has ' + z + ' electrons (same as the atomic number)',
        c > 0 ? 'The ion has lost ' + c + ', so ' + z + ' − ' + c + ' = ' + e : 'The ion has gained ' + Math.abs(c) + ', so ' + z + ' + ' + Math.abs(c) + ' = ' + e],
      slips: [
        { v: z, msg: 'That is the number of electrons in the neutral atom. Adjust for the charge.' },
        { v: z + c, msg: 'Wrong way round. A + charge means electrons lost, a − charge means electrons gained.' }
      ]
    });
  }

  var ISOTOPE_SETS = [['chlorine', 35, 37], ['copper', 63, 65], ['bromine', 79, 81], ['boron', 10, 11], ['lithium', 6, 7], ['gallium', 69, 71]];
  function ram() {
    var s = pick(ISOTOPE_SETS), p = pick([20, 25, 40, 50, 60, 75, 80]);
    var a = (s[1] * p + s[2] * (100 - p)) / 100;
    return finish({
      topic: 'periodic', kind: 'num', unit: '', answer: a, inputs: { m1: s[1], m2: s[2], p: p },
      prompt: s[0].charAt(0).toUpperCase() + s[0].slice(1) + ' has two isotopes: mass ' + s[1] + ' (' + p + '% abundance) and mass ' + s[2] + ' (' + (100 - p) + '% abundance). What is the relative atomic mass?',
      formula: 'Ar = (mass 1 × % 1 + mass 2 × % 2) ÷ 100',
      working: ['Ar = (mass 1 × % 1 + mass 2 × % 2) ÷ 100',
        'Ar = (' + s[1] + ' × ' + p + ' + ' + s[2] + ' × ' + (100 - p) + ') ÷ 100',
        'Ar = (' + f(s[1] * p) + ' + ' + f(s[2] * (100 - p)) + ') ÷ 100', 'Ar = ' + f(a)],
      slips: [{ v: (s[1] + s[2]) / 2, msg: 'That is the plain average. The isotopes are not equally abundant, so weight each mass by its percentage.' }]
    });
  }

  var AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, Ca: 40, Fe: 56, Cu: 63.5 };
  var COMPOUNDS = [
    ['H2O', [['H', 2], ['O', 1]]], ['CO2', [['C', 1], ['O', 2]]], ['NaOH', [['Na', 1], ['O', 1], ['H', 1]]],
    ['CaCO3', [['Ca', 1], ['C', 1], ['O', 3]]], ['H2SO4', [['H', 2], ['S', 1], ['O', 4]]], ['NH3', [['N', 1], ['H', 3]]],
    ['Mg(OH)2', [['Mg', 1], ['O', 2], ['H', 2]]], ['Al2O3', [['Al', 2], ['O', 3]]], ['Fe2O3', [['Fe', 2], ['O', 3]]],
    ['CuSO4', [['Cu', 1], ['S', 1], ['O', 4]]], ['MgCl2', [['Mg', 1], ['Cl', 2]]], ['CH4', [['C', 1], ['H', 4]]],
    ['Ca(OH)2', [['Ca', 1], ['O', 2], ['H', 2]]], ['Na2CO3', [['Na', 2], ['C', 1], ['O', 3]]]
  ];
  function mr() {
    var c = pick(COMPOUNDS), parts = c[1], total = 0, bits = [], plain = 0;
    parts.forEach(function (p) { total += AR[p[0]] * p[1]; plain += AR[p[0]]; bits.push(p[1] + ' × ' + p[0] + ' (' + AR[p[0]] + ') = ' + f(p[1] * AR[p[0]])); });
    var ars = parts.map(function (p) { return p[0] + ' = ' + AR[p[0]]; }).join(', ');
    return finish({
      topic: 'reactions', kind: 'num', unit: '', answer: total, inputs: { formula: c[0] },
      prompt: 'Work out the relative formula mass (Mr) of ' + c[0] + '. (Ar: ' + ars + ')',
      formula: 'Mr = add up the Ar of every atom in the formula',
      working: ['Count each atom in ' + c[0]].concat(bits).concat(['Mr = ' + f(total)]),
      slips: [{ v: plain, msg: 'You added each element once. Multiply by the number of atoms of each (look at the small numbers, and anything in brackets).' }]
    });
  }

  /* ---------- equations and mass ---------- */
  var EQS = [
    { r: ['H2', 'O2'], p: ['H2O'], c: [2, 1, 2] },
    { r: ['Mg', 'O2'], p: ['MgO'], c: [2, 1, 2] },
    { r: ['Na', 'Cl2'], p: ['NaCl'], c: [2, 1, 2] },
    { r: ['Fe', 'O2'], p: ['Fe2O3'], c: [4, 3, 2] },
    { r: ['Al', 'O2'], p: ['Al2O3'], c: [4, 3, 2] },
    { r: ['CH4', 'O2'], p: ['CO2', 'H2O'], c: [1, 2, 1, 2] },
    { r: ['C3H8', 'O2'], p: ['CO2', 'H2O'], c: [1, 5, 3, 4] },
    { r: ['N2', 'H2'], p: ['NH3'], c: [1, 3, 2] },
    { r: ['Ca', 'H2O'], p: ['Ca(OH)2', 'H2'], c: [1, 2, 1, 1] },
    { r: ['Na', 'H2O'], p: ['NaOH', 'H2'], c: [2, 2, 2, 1] },
    { r: ['K', 'H2O'], p: ['KOH', 'H2'], c: [2, 2, 2, 1] },
    { r: ['H2SO4', 'NaOH'], p: ['Na2SO4', 'H2O'], c: [1, 2, 1, 2] },
    { r: ['Mg', 'HCl'], p: ['MgCl2', 'H2'], c: [1, 2, 1, 1] },
    { r: ['Zn', 'HCl'], p: ['ZnCl2', 'H2'], c: [1, 2, 1, 1] },
    { r: ['CaCO3', 'HCl'], p: ['CaCl2', 'H2O', 'CO2'], c: [1, 2, 1, 1, 1] }
  ];
  function balance() {
    var e = pick(EQS), all = e.r.concat(e.p), big = [];
    all.forEach(function (s, i) { if (e.c[i] > 1) big.push(i); });
    var i = big.length ? pick(big) : rnd(0, all.length - 1);
    var left = e.r.join(' + '), right = e.p.join(' + ');
    var full = e.r.map(function (s, k) { return (e.c[k] > 1 ? e.c[k] + ' ' : '') + s; }).join(' + ') + ' → ' +
      e.p.map(function (s, k) { var n = e.c[e.r.length + k]; return (n > 1 ? n + ' ' : '') + s; }).join(' + ');
    return finish({
      topic: 'reactions', kind: 'num', unit: 'in front of ' + all[i], answer: e.c[i], inputs: { eq: e },
      prompt: 'Balance this equation: ' + left + ' → ' + right + '. What number goes in front of ' + all[i] + '? (Type 1 if it needs no number.)',
      formula: 'Count the atoms of each element on both sides. Change the big numbers in front, never the small ones inside a formula.',
      working: ['Balance it so each element has the same number of atoms on both sides', 'Balanced: ' + full, 'The number in front of ' + all[i] + ' is ' + e.c[i]],
      slips: []
    });
  }

  function massConserve() {
    if (Math.random() < 0.5) {
      var k = rnd(1, 8), mg = 3 * k, o = 2 * k, mgo = 5 * k;
      return finish({
        topic: 'reactions', kind: 'num', unit: 'g', answer: o, inputs: { mg: mg, mgo: mgo },
        prompt: mg + ' g of magnesium burns in air and makes ' + mgo + ' g of magnesium oxide. What mass of oxygen reacted?',
        formula: 'Mass is conserved: total mass of reactants = total mass of products',
        working: ['mass of magnesium + mass of oxygen = mass of magnesium oxide', mg + ' + oxygen = ' + mgo, 'oxygen = ' + mgo + ' − ' + mg + ' = ' + o + ' g'],
        slips: [{ v: mg + mgo, msg: 'You added. The oxide weighs the magnesium plus the oxygen, so subtract.' }]
      });
    }
    var j = rnd(1, 8), caco3 = 25 * j, cao = 14 * j, co2 = 11 * j;
    return finish({
      topic: 'reactions', kind: 'num', unit: 'g', answer: co2, inputs: { caco3: caco3, cao: cao },
      prompt: 'Heating ' + caco3 + ' g of calcium carbonate leaves ' + cao + ' g of calcium oxide. The rest is carbon dioxide gas that escapes. What mass of carbon dioxide was made?',
      formula: 'Mass is conserved: total mass of reactants = total mass of products',
      working: ['calcium carbonate → calcium oxide + carbon dioxide', caco3 + ' = ' + cao + ' + carbon dioxide', 'carbon dioxide = ' + caco3 + ' − ' + cao + ' = ' + co2 + ' g'],
      slips: [{ v: caco3 + cao, msg: 'You added. The gas is what is missing from the starting mass, so subtract.' }]
    });
  }

  /* ---------- dynamic multiple choice ---------- */
  var STATE_DATA = [['oxygen', -219, -183], ['nitrogen', -210, -196], ['ethanol', -114, 78], ['water', 0, 100],
    ['mercury', -39, 357], ['sodium chloride', 801, 1413], ['iron', 1538, 2862], ['methane', -182, -161],
    ['bromine', -7, 59], ['chlorine', -101, -34]];
  function stateAt() {
    var d = pick(STATE_DATA), mp = d[1], bp = d[2], want = pick(['solid', 'liquid', 'gas']), T;
    if (want === 'solid') T = mp - rnd(10, 60);
    else if (want === 'gas') T = bp + rnd(10, 60);
    else T = (bp - mp) > 40 ? rnd(mp + 10, bp - 10) : Math.round((mp + bp) / 2);
    var why = want === 'solid' ? T + ' °C is below the melting point, so it is a solid.' :
      want === 'gas' ? T + ' °C is above the boiling point, so it is a gas.' :
        T + ' °C is above the melting point and below the boiling point, so it is a liquid.';
    var q = mcq('particles', d[0].charAt(0).toUpperCase() + d[0].slice(1) + ' melts at ' + mp + ' °C and boils at ' + bp + ' °C. What state is it in at ' + T + ' °C?',
      [want, 'solid', 'liquid', 'gas'].filter(function (x, i, a) { return a.indexOf(x) === i; }), why);
    q.inputs = { mp: mp, bp: bp, T: T, want: want };
    return q;
  }

  var SUB = { 2: '₂', 3: '₃', 4: '₄' };
  var METALS = [['sodium', 'Na', 1], ['potassium', 'K', 1], ['lithium', 'Li', 1], ['magnesium', 'Mg', 2], ['calcium', 'Ca', 2], ['aluminium', 'Al', 3]];
  var NONMETALS = [['chloride', 'Cl', 1, false], ['bromide', 'Br', 1, false], ['oxide', 'O', 2, false], ['sulfide', 'S', 2, false],
    ['hydroxide', 'OH', 1, true], ['nitrate', 'NO₃', 1, true], ['sulfate', 'SO₄', 2, true]];
  function part(sym, n, poly) {
    if (n === 1) return sym;
    return (poly ? '(' + sym + ')' : sym) + SUB[n];
  }
  function ionicFormula() {
    var m = pick(METALS), nm = pick(NONMETALS), a = m[2], b = nm[2], g = gcd(a, b);
    var cm = b / g, cn = a / g;
    var correct = part(m[1], cm, false) + part(nm[1], cn, nm[3]);
    var cands = [[1, 1], [a, b], [b, a], [a, 1], [1, b], [2, 1], [1, 2], [2, 2]], seen = {}, wrong = [];
    seen[correct] = true;
    cands.forEach(function (c) {
      if (c[0] > 3 || c[1] > 3) return;
      var s = part(m[1], c[0], false) + part(nm[1], c[1], nm[3]);
      if (!seen[s]) { seen[s] = true; wrong.push(s); }
    });
    wrong = shuffle(wrong).slice(0, 3);
    var ionM = m[1] + (a > 1 ? a : '') + '+', ionN = nm[1].replace(/₂/g, '2').replace(/₃/g, '3').replace(/₄/g, '4') + (b > 1 ? b : '') + '−';
    var q = mcq('bonding', 'What is the formula of ' + m[0] + ' ' + nm[0] + '?', [correct].concat(wrong),
      m[0].charAt(0).toUpperCase() + m[0].slice(1) + ' forms ' + ionM + ' and ' + nm[0] + ' forms ' + ionN + '. The charges must cancel, so the formula is ' + correct + '.');
    q.inputs = { correct: correct };
    return q;
  }

  var REACT = [['magnesium', 5], ['aluminium', 4], ['zinc', 3], ['iron', 2], ['copper', 1], ['silver', 0]];
  var NITRATE = { magnesium: 'magnesium nitrate', aluminium: 'aluminium nitrate', zinc: 'zinc nitrate', iron: 'iron(II) nitrate', copper: 'copper(II) nitrate', silver: 'silver nitrate' };
  function displace() {
    var i = rnd(0, 5), j;
    do { j = rnd(0, 5); } while (j === i);
    var A = REACT[i], B = REACT[j], yes = A[1] > B[1];
    var good = yes ? 'Yes, ' + A[0] + ' is more reactive than ' + B[0] : 'No, ' + A[0] + ' is less reactive than ' + B[0];
    var bad = yes ? 'No, ' + A[0] + ' is less reactive than ' + B[0] : 'Yes, ' + A[0] + ' is more reactive than ' + B[0];
    var q = mcq('reactions', 'A piece of ' + A[0] + ' is put into ' + NITRATE[B[0]] + ' solution. Will ' + A[0] + ' displace ' + B[0] + '?  (Order of reactivity: magnesium, aluminium, zinc, iron, copper, silver.)',
      [good, bad], yes ? 'A more reactive metal displaces a less reactive metal from its compound.' : 'A less reactive metal cannot displace a more reactive one, so nothing happens.');
    q.inputs = { yes: yes };
    return q;
  }

  /* ---------- static multiple choice ---------- */
  function m(topic, prompt, options, explain) { return { topic: topic, prompt: prompt, options: options, explain: explain }; }

  var MCQS = [
    /* particles, mixtures, separation */
    m('particles', 'In which state are the particles closest together and held in a fixed pattern?',
      ['Solid', 'Liquid', 'Gas'], 'In a solid the particles vibrate in fixed positions. Liquid particles move around each other. Gas particles are far apart.'),
    m('particles', 'What happens to the particles when a solid is heated and it melts?',
      ['They gain energy and break free from their fixed positions', 'They get bigger', 'They break into smaller atoms'],
      'Melting is a physical change. The particles gain energy and move around each other. They do not change size.'),
    m('particles', 'What is the name of the change of state from gas to liquid?',
      ['Condensing', 'Evaporating', 'Subliming'], 'Condensing is gas to liquid. Evaporating or boiling is liquid to gas.'),
    m('particles', 'What is the change of state from solid straight to gas called?',
      ['Sublimation', 'Condensation', 'Freezing'], 'Sublimation skips the liquid state. Dry ice and iodine do this.'),
    m('particles', 'Which separation method would you use to get insoluble sand out of water?',
      ['Filtration', 'Crystallisation', 'Simple distillation'], 'The sand is too big to pass through filter paper. The water goes through.'),
    m('particles', 'Which method gets pure water from salt water?',
      ['Simple distillation', 'Filtration', 'Chromatography'], 'The water boils off, condenses in the condenser and is collected. The salt stays behind.'),
    m('particles', 'In a Liebig condenser, which way does the cooling water flow?',
      ['In at the bottom, out at the top', 'In at the top, out at the bottom', 'It does not matter'],
      'Water enters at the bottom so the jacket fills completely and cools the vapour properly.'),
    m('particles', 'Which method separates a mixture of liquids with different boiling points, such as the parts of crude oil?',
      ['Fractional distillation', 'Filtration', 'Crystallisation'], 'The liquid with the lowest boiling point evaporates first and is collected first.'),
    m('particles', 'Which method would you use to get solid copper sulfate crystals from copper sulfate solution?',
      ['Crystallisation', 'Filtration', 'Fractional distillation'], 'Heat gently to evaporate some water, then leave to cool so crystals form.'),
    m('particles', 'In chromatography, why must the start line be drawn in pencil?',
      ['Pencil does not dissolve in the solvent', 'Pencil is a better colour', 'Pencil is a pure substance'],
      'Pen ink would run up the paper with the sample and confuse the result.'),
    m('particles', 'In chromatography, why should the start line be above the level of the solvent?',
      ['So the sample does not wash into the solvent', 'So the solvent travels faster', 'So the paper stays dry'],
      'If the spots dip into the solvent they dissolve into it instead of travelling up the paper.'),
    m('particles', 'A chromatogram shows one spot for a food dye. What does this suggest?',
      ['The dye could be a single pure substance', 'The dye is definitely a mixture', 'The dye is an element'],
      'One spot suggests one substance. A mixture of dyes would give several spots.'),
    m('particles', 'In chemistry, what does "pure" mean?',
      ['Only one substance, with nothing else mixed in', 'Safe to drink', 'Contains only one element'],
      'A pure substance can be an element or a compound. Everyday "pure" food often means something different.'),
    m('particles', 'A pure substance melts at exactly 0 °C. A mixture would most likely melt...',
      ['Over a range of temperatures', 'At exactly the same temperature', 'At a higher temperature'],
      'Pure substances have a sharp melting point. Mixtures melt over a range.'),
    m('particles', 'Which of these is a mixture?',
      ['Air', 'Water', 'Carbon dioxide'], 'Air has nitrogen, oxygen and other gases that are not chemically joined. Water and carbon dioxide are compounds.'),
    m('particles', 'Which is a limitation of the simple particle model?',
      ['It shows particles as solid spheres with no forces between them', 'It cannot explain states of matter', 'It says particles are different sizes in each state'],
      'In reality there are forces between particles, and particles are not solid spheres.'),

    /* periodic table */
    m('periodic', 'What does the atomic number of an element tell you?',
      ['The number of protons', 'The number of neutrons', 'The number of protons plus neutrons'], 'The mass number is protons plus neutrons.'),
    m('periodic', 'The periodic table is arranged in order of...',
      ['Atomic number', 'Atomic mass only', 'Alphabetical order'], 'Modern tables use atomic number. Early tables used atomic weight.'),
    m('periodic', 'What did Mendeleev do that made his table useful?',
      ['Left gaps for undiscovered elements and predicted their properties', 'Arranged elements by number of neutrons', 'Discovered all the noble gases'],
      'Elements with the predicted properties were found later, which showed his ideas were right.'),
    m('periodic', 'What do elements in the same group have in common?',
      ['The same number of outer electrons', 'The same number of protons', 'The same mass number'], 'That is why they have similar chemical properties.'),
    m('periodic', 'How many outer electrons do Group 1 elements have?',
      ['1', '2', '8'], 'Group 1 elements lose one electron to form 1+ ions.'),
    m('periodic', 'Going down Group 1 (the alkali metals), reactivity...',
      ['Increases', 'Decreases', 'Stays the same'], 'The outer electron is further from the nucleus, so it is lost more easily.'),
    m('periodic', 'What is made when sodium reacts with water?',
      ['Sodium hydroxide and hydrogen', 'Sodium oxide and oxygen', 'Sodium chloride and hydrogen'], 'The solution is alkaline, which is why Group 1 metals are called alkali metals.'),
    m('periodic', 'How many outer electrons do halogens (Group 7) have?',
      ['7', '1', '8'], 'They gain one electron to form 1− ions.'),
    m('periodic', 'Going down Group 7 (the halogens), reactivity...',
      ['Decreases', 'Increases', 'Stays the same'], 'It is harder to gain an electron when the outer shell is further from the nucleus.'),
    m('periodic', 'Chlorine gas is bubbled through potassium bromide solution. What happens?',
      ['Chlorine displaces bromine', 'Bromine displaces chlorine', 'Nothing happens'], 'Chlorine is more reactive than bromine, so it displaces bromine from the salt.'),
    m('periodic', 'Why are noble gases (Group 0) unreactive?',
      ['They have full outer shells', 'They have only one outer electron', 'They are all liquids'], 'They do not need to gain, lose or share electrons.'),
    m('periodic', 'What happens to the boiling points of the noble gases going down Group 0?',
      ['They increase', 'They decrease', 'They stay the same'], 'Larger atoms have stronger forces between them.'),
    m('periodic', 'What are isotopes?',
      ['Atoms of the same element with different numbers of neutrons', 'Atoms with different numbers of protons', 'Atoms with different numbers of electrons'],
      'They have the same atomic number but different mass numbers.'),
    m('periodic', 'Which is a property of transition metals?',
      ['They often form coloured compounds', 'They are all gases', 'They are more reactive than Group 1 metals'],
      'They also make good catalysts, are dense, strong and hard, and often form ions with different charges.'),
    m('periodic', 'Which group would an element with 2 outer electrons be in?',
      ['Group 2', 'Group 1', 'Group 6'], 'The group number matches the number of outer electrons.'),
    m('periodic', 'What are the relative charges of a proton, a neutron and an electron?',
      ['+1, 0, −1', '+1, −1, 0', '0, +1, −1'], 'Neutrons are neutral. Electrons are negative.'),

    /* bonding and structure */
    m('bonding', 'What type of bonding is found in sodium chloride?',
      ['Ionic', 'Covalent', 'Metallic'], 'A metal and a non-metal react. Electrons are transferred.'),
    m('bonding', 'What happens to electrons in ionic bonding?',
      ['They are transferred from the metal to the non-metal', 'They are shared between two non-metals', 'They are free to move between atoms'], 'This makes positive and negative ions that attract each other.'),
    m('bonding', 'Why does sodium chloride conduct electricity when molten but not as a solid?',
      ['The ions can move when it is molten', 'It has delocalised electrons when molten', 'It is only a solid below 0 °C'], 'In a solid the ions are held in place. When molten or dissolved they are free to carry charge.'),
    m('bonding', 'Why do ionic compounds have high melting points?',
      ['Strong electrostatic forces between oppositely charged ions in a giant lattice', 'Weak forces between molecules', 'Delocalised electrons'], 'A lot of energy is needed to overcome those strong forces.'),
    m('bonding', 'What is a covalent bond?',
      ['A shared pair of electrons', 'A transfer of electrons', 'An attraction between ions'], 'Covalent bonds form between non-metal atoms.'),
    m('bonding', 'Why do simple molecular substances such as water have low melting and boiling points?',
      ['Only the weak forces between molecules are overcome', 'The covalent bonds break easily', 'They have no bonds'], 'The strong covalent bonds inside the molecules stay intact.'),
    m('bonding', 'Why do simple molecules not conduct electricity?',
      ['They have no free charged particles', 'They have delocalised electrons', 'They have free ions'], 'The molecules are neutral.'),
    m('bonding', 'What is metallic bonding?',
      ['Positive metal ions held together by delocalised electrons', 'Shared pairs of electrons', 'Ions that swap electrons'], 'The sea of delocalised electrons holds the structure together.'),
    m('bonding', 'Why can metals conduct electricity?',
      ['Delocalised electrons are free to move', 'They contain ions that move', 'They are all shiny'], 'The electrons carry charge through the metal.'),
    m('bonding', 'Why can metals be bent and shaped?',
      ['The layers of atoms can slide over each other', 'They have weak bonds', 'They are made of molecules'], 'Alloys are harder because different sized atoms disrupt the layers.'),
    m('bonding', 'Why are alloys harder than pure metals?',
      ['Different sized atoms distort the layers so they cannot slide easily', 'They contain no metals', 'They have fewer atoms'], 'Pure metals are often too soft for many uses.'),
    m('bonding', 'Why is diamond very hard?',
      ['Each carbon atom forms four strong covalent bonds', 'It has weak forces between layers', 'It has delocalised electrons'], 'It is a giant covalent structure with a very high melting point.'),
    m('bonding', 'Why does graphite conduct electricity?',
      ['One electron from each carbon atom is delocalised', 'It contains ions', 'It has four bonds per atom'], 'Each carbon forms three bonds in hexagonal layers, leaving one electron free.'),
    m('bonding', 'Why is graphite slippery and used as a lubricant?',
      ['There are weak forces between its layers, so they slide', 'It has no bonds', 'It is a liquid'], 'There are strong covalent bonds within each layer but weak forces between layers.'),
    m('bonding', 'What is graphene?',
      ['A single layer of graphite', 'A type of diamond', 'A ball of 60 carbon atoms'], 'It is very strong and conducts well, so it is useful in electronics and composites.'),
    m('bonding', 'What shape is buckminsterfullerene, C₆₀?',
      ['Hollow sphere', 'Flat sheet', 'Long tube'], 'Fullerenes are hollow carbon molecules. Nanotubes are cylindrical fullerenes.'),
    m('bonding', 'What do group 1 metals form when they take part in ionic bonding?',
      ['Positive ions with a 1+ charge', 'Negative ions with a 1− charge', 'Positive ions with a 2+ charge'], 'They lose their one outer electron.'),
    m('bonding', 'What charge do ions from Group 7 have?',
      ['1−', '7−', '1+'], 'They each gain one electron to complete the outer shell.'),

    /* reactions */
    m('reactions', 'What is the law of conservation of mass?',
      ['No atoms are lost or made, so mass of reactants equals mass of products', 'Mass always increases in a reaction', 'Mass is lost as heat'], 'Atoms are rearranged. They are not created or destroyed.'),
    m('reactions', 'A magnesium ribbon is burned in an open crucible and the mass goes up. Why?',
      ['It gains oxygen from the air', 'Magnesium atoms are created', 'The oxygen is lost'], 'The magnesium oxide includes the mass of the oxygen that joined on.'),
    m('reactions', 'Calcium carbonate is heated in an open tube and the mass goes down. Why?',
      ['Carbon dioxide gas escapes', 'Atoms are destroyed', 'Calcium disappears'], 'The gas leaves the tube, so it is not weighed. Mass is still conserved overall.'),
    m('reactions', 'In a balanced equation, what must be true?',
      ['There are the same number of each type of atom on both sides', 'There are the same number of molecules on both sides', 'The state symbols match'], 'The big numbers in front change the number of whole formulas. The small numbers in a formula never change.'),
    m('reactions', 'What do state symbols (s), (l), (g) and (aq) mean?',
      ['Solid, liquid, gas, dissolved in water', 'Salt, liquid, gas, acid', 'Small, large, giant, active'], '(aq) means aqueous: dissolved in water.'),
    m('reactions', 'Which is the most reactive metal in this list?',
      ['Magnesium', 'Zinc', 'Copper'], 'Reactivity order: magnesium, aluminium, zinc, iron, copper, silver.'),
    m('reactions', 'What is a displacement reaction?',
      ['A more reactive element takes the place of a less reactive one in a compound', 'Two elements share electrons', 'A compound breaks up when heated'], 'For example, zinc displaces copper from copper sulfate solution.'),
    m('reactions', 'Zinc is added to copper sulfate solution. What do you see?',
      ['Brown copper is formed and the blue colour fades', 'Nothing', 'The solution turns darker blue'], 'Zinc is more reactive, so it replaces copper in the solution.'),
    m('reactions', 'What is made when a metal reacts with an acid?',
      ['A salt and hydrogen', 'A salt and water', 'A salt and carbon dioxide'], 'Metal + acid → salt + hydrogen.'),
    m('reactions', 'What is the relative formula mass (Mr) of a compound?',
      ['The sum of the relative atomic masses of all the atoms in its formula', 'The mass of one atom', 'The number of atoms in it'], 'Use the Ar values from the periodic table.'),
    m('reactions', 'What is the Ar of an element?',
      ['Its relative atomic mass, an average that takes isotopes into account', 'The number of protons', 'The mass of the heaviest isotope'], 'This is why some values are not whole numbers, such as chlorine, 35.5.')
  ];

  root.PracticeBanks.chemistry = {
    label: 'Chemistry',
    sheet: 'chemistry.html',
    mcqChance: 0.5,
    topics: {
      particles: { label: 'Particles and separation', gens: [rf, stateAt] },
      periodic: { label: 'Periodic table and atoms', gens: [atomStructure, ram] },
      bonding: { label: 'Bonding and structure', gens: [ionicFormula] },
      reactions: { label: 'Equations and reactions', gens: [mr, balance, massConserve, displace] }
    },
    generators: { rf: rf, atomStructure: atomStructure, ram: ram, mr: mr, balance: balance, massConserve: massConserve,
      stateAt: stateAt, ionicFormula: ionicFormula, displace: displace },
    mcqs: MCQS,
    _data: { EQS: EQS, COMPOUNDS: COMPOUNDS, AR: AR }
  };
})(typeof window !== 'undefined' ? window : globalThis);
