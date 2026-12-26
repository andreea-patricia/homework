/* Biology question bank. */
(function (root) {
  'use strict';
  var H = root.PracticeHelpers, rnd = H.rnd, pick = H.pick, round = H.round, f = H.f, finish = H.finish;

  var CELLS = ['onion cell', 'cheek cell', 'yeast cell', 'pond algae cell'];

  /* ---------- cells and microscopy ---------- */
  function magnification() {
    var a, M, I, tries = 0;
    do {
      a = pick([10, 20, 25, 40, 50, 100, 250]);
      M = pick([40, 100, 400, 1000]);
      I = a * M / 1000;                // image size in mm
      tries++;
    } while ((I < 1 || I > 100) && tries < 100);
    var cell = pick(CELLS), variant = pick(['actual', 'mag', 'image']);
    if (variant === 'actual') {
      return finish({
        topic: 'cells', kind: 'num', unit: 'µm', answer: a, inputs: { I: I, M: M },
        prompt: 'A student draws a ' + cell + ' under a microscope. The drawing is ' + f(I) + ' mm long and the magnification is ×' + M + '. How long is the real cell in µm?',
        formula: 'actual size = image size ÷ magnification',
        working: ['actual size = image size ÷ magnification', 'Convert the image to µm: ' + f(I) + ' mm × 1000 = ' + f(I * 1000) + ' µm',
          'actual = ' + f(I * 1000) + ' ÷ ' + M + ' = ' + f(a) + ' µm'],
        slips: [
          { v: round(I / M, 3), msg: 'That is in mm. Multiply by 1000 to get µm.' },
          { v: I * M, msg: 'You multiplied. Actual size = image size ÷ magnification.' }
        ]
      });
    }
    if (variant === 'mag') {
      return finish({
        topic: 'cells', kind: 'num', unit: '×', answer: M, inputs: { a: a, I: I },
        prompt: 'A real ' + cell + ' is ' + f(a) + ' µm long. Its image is ' + f(I) + ' mm long. What is the magnification?',
        formula: 'magnification = image size ÷ actual size',
        working: ['magnification = image size ÷ actual size', 'Put both in µm: image = ' + f(I) + ' mm × 1000 = ' + f(I * 1000) + ' µm',
          'magnification = ' + f(I * 1000) + ' ÷ ' + f(a) + ' = ×' + M],
        slips: [{ v: round(I / a, 3), msg: 'Both sizes must be in the same unit first. Convert mm to µm (× 1000).' }]
      });
    }
    return finish({
      topic: 'cells', kind: 'num', unit: 'mm', answer: I, inputs: { a: a, M: M },
      prompt: 'A real ' + cell + ' is ' + f(a) + ' µm long. It is magnified ×' + M + '. How long is the image in mm?',
      formula: 'image size = actual size × magnification',
      working: ['image size = actual size × magnification', 'image = ' + f(a) + ' × ' + M + ' = ' + f(a * M) + ' µm', 'In mm: ' + f(a * M) + ' ÷ 1000 = ' + f(I) + ' mm'],
      slips: [{ v: a * M, msg: 'That is in µm. Divide by 1000 to get mm.' }]
    });
  }

  function svRatio() {
    var s = pick([1, 2, 3, 4, 5, 6]);
    var sa = 6 * s * s, vol = s * s * s, a = sa / vol;
    return finish({
      topic: 'cells', kind: 'num', unit: ': 1', answer: a, inputs: { s: s },
      prompt: 'A cube-shaped cell has sides of ' + s + ' µm. What is its surface area to volume ratio? (give the number that goes before ": 1")',
      formula: 'surface area = 6 × side², volume = side³',
      working: ['Surface area = 6 × ' + s + '² = ' + sa + ' µm²', 'Volume = ' + s + '³ = ' + vol + ' µm³', 'Ratio = ' + sa + ' ÷ ' + vol + ' = ' + f(a) + ' : 1'],
      slips: [
        { v: sa, msg: 'That is only the surface area. Divide it by the volume.' },
        { v: vol, msg: 'That is the volume. You need surface area ÷ volume.' }
      ]
    });
  }

  function mitosisCount() {
    var n = rnd(3, 8), cell = pick(['skin cell', 'root tip cell', 'stem cell']);
    var a = Math.pow(2, n), chain = [1], c = 1;
    for (var i = 0; i < Math.min(n, 4); i++) { c *= 2; chain.push(c); }
    return finish({
      topic: 'cells', kind: 'num', unit: 'cells', answer: a, inputs: { n: n },
      prompt: 'A single ' + cell + ' divides by mitosis ' + n + ' times, and every new cell keeps dividing. How many cells are there at the end?',
      formula: 'each division doubles the number of cells: 2ⁿ',
      working: ['Each division doubles the number of cells', 'After 1, 2, 3, 4 divisions: ' + chain.slice(1).join(', ') + (n > 4 ? ', ...' : ''), '2^' + n + ' = ' + f(a) + ' cells'],
      slips: [{ v: 2 * n, msg: 'The number doubles each time, so it is 2 multiplied by itself n times, not 2 × n.' }, { v: n * n, msg: 'Doubling means 2ⁿ, not n².' }]
    });
  }

  /* ---------- transport and exchange ---------- */
  function potatoPct() {
    var i, pct, fin, tries = 0;
    do {
      i = pick([2, 2.5, 3, 4, 5]);
      pct = pick([-20, -15, -10, -5, 5, 10, 15, 20]);
      fin = i * (1 + pct / 100);
      tries++;
    } while (Math.abs(fin * 100 - Math.round(fin * 100)) > 1e-9 && tries < 200);
    fin = round(fin, 2);
    var sol = pick(['sugar', 'salt']);
    var change = round(fin - i, 3);
    return finish({
      topic: 'transport', kind: 'num', unit: '%', answer: pct, inputs: { i: i, fin: fin },
      prompt: 'A potato cylinder has a mass of ' + i.toFixed(2) + ' g. After an hour in ' + sol + ' solution its mass is ' + fin.toFixed(2) + ' g. What is the percentage change in mass? (use a minus sign for a decrease)',
      formula: '% change = (final − start) ÷ start × 100',
      working: ['change = final − start = ' + fin.toFixed(2) + ' − ' + i.toFixed(2) + ' = ' + f(change) + ' g',
        '% change = change ÷ start × 100', '% change = ' + f(change) + ' ÷ ' + i.toFixed(2) + ' × 100 = ' + f(pct) + '%'],
      slips: [
        { v: -pct, msg: 'Check the sign. If the mass went down the change is negative; if it went up it is positive.' },
        { v: round(change / fin * 100, 3), msg: 'Divide by the starting mass, not the final mass.' }
      ]
    });
  }

  /* ---------- body systems ---------- */
  function yeastRate() {
    var gas = pick([30, 45, 60, 90, 120]), t = pick([20, 30, 40, 60]);
    var a = gas / t;
    return finish({
      topic: 'body', kind: 'num', unit: 'cm³/s', answer: a, inputs: { gas: gas, t: t },
      prompt: 'A student collects ' + gas + ' cm³ of carbon dioxide from a flask of respiring yeast in ' + t + ' s. What is the rate of respiration in cm³ per second?',
      formula: 'rate = amount ÷ time',
      working: ['rate = amount of gas ÷ time', 'rate = ' + gas + ' ÷ ' + t, 'rate = ' + f(a) + ' cm³/s'],
      slips: [{ v: round(t / gas, 3), msg: 'Upside down. Rate = amount ÷ time.' }]
    });
  }

  function pulse() {
    var secs = pick([10, 15, 20, 30]), mult = 60 / secs;
    var b = secs === 10 ? rnd(12, 22) : secs === 15 ? rnd(15, 28) : secs === 20 ? rnd(20, 35) : rnd(30, 50);
    var a = b * mult;
    return finish({
      topic: 'body', kind: 'num', unit: 'beats/min', answer: a, inputs: { b: b, secs: secs },
      prompt: 'After a sprint, you count ' + b + ' heartbeats in ' + secs + ' seconds. What is your heart rate in beats per minute?',
      formula: 'beats per minute = beats × (60 ÷ seconds)',
      working: [secs + ' s goes into 60 s ' + mult + ' times', 'beats per minute = ' + b + ' × ' + mult + ' = ' + f(a)],
      slips: [{ v: b, msg: 'That is the number of beats in ' + secs + ' s. Scale it up to a full minute (60 s).' }]
    });
  }

  /* ---------- multiple choice (first option is the right one) ---------- */
  function m(topic, prompt, options, explain) { return { topic: topic, prompt: prompt, options: options, explain: explain }; }

  var MCQS = [
    // cells and microscopy
    m('cells', 'Which structure is found in plant cells but NOT in animal cells?',
      ['Chloroplasts', 'Mitochondria', 'Ribosomes'],
      'Plant cells also have a cellulose cell wall and a permanent vacuole. Mitochondria and ribosomes are in both.'),
    m('cells', 'Where does aerobic respiration take place in a cell?',
      ['Mitochondria', 'Ribosomes', 'Nucleus'],
      'Mitochondria release energy from glucose using oxygen.'),
    m('cells', 'What is the job of ribosomes?',
      ['Making proteins', 'Releasing energy by respiration', 'Controlling the cell'],
      'Ribosomes are where amino acids are joined together to make proteins.'),
    m('cells', 'How is a bacterial cell different from an animal cell?',
      ['Its DNA is a loop that is not inside a nucleus', 'It has no cell membrane', 'It contains chloroplasts'],
      'Bacteria are prokaryotes: no nucleus, with DNA in a loop (and often small plasmids).'),
    m('cells', 'Why can an electron microscope show more detail than a light microscope?',
      ['It has a higher resolution', 'It can show living cells in colour', 'It is cheaper and easier to use'],
      'Electron microscopes can tell apart points that are much closer together, so they show sub-cellular structures such as ribosomes.'),
    m('cells', 'You are using a light microscope. Which objective lens should you start with?',
      ['The lowest power lens', 'The highest power lens', 'Any lens, it does not matter'],
      'Start on low power to find the sample, then move to a higher power and refocus with the fine focus.'),
    m('cells', 'What is the result of mitosis?',
      ['Two genetically identical cells', 'Four genetically different cells', 'Two cells with half the chromosomes each'],
      'Mitosis makes two daughter cells identical to the parent. Meiosis makes the four different gametes.'),
    m('cells', 'Which of these is NOT a use of mitosis?',
      ['Making gametes (sex cells)', 'Growth', 'Repair of damaged tissue', 'Asexual reproduction'],
      'Gametes are made by meiosis. Mitosis is for growth, repair and asexual reproduction.'),
    m('cells', 'What is a stem cell?',
      ['An undifferentiated cell that can become different types of cell', 'A cell that has finished specialising', 'A cell that can no longer divide'],
      'Stem cells have not yet differentiated, so they can become many types of specialised cell.'),
    m('cells', 'Which feature helps a sperm cell swim to the egg?',
      ['A tail', 'A large vacuole', 'Chloroplasts'],
      'Sperm have a tail, lots of mitochondria for energy, and an acrosome with enzymes to get into the egg.'),
    m('cells', 'Why do muscle cells contain lots of mitochondria?',
      ['To release the energy needed for contraction', 'To make proteins faster', 'To store glucose as starch'],
      'Mitochondria carry out respiration, which releases energy for the muscle to contract.'),
    m('cells', 'Why are root hair cells good at absorbing water?',
      ['A long thin extension gives them a large surface area', 'They contain chloroplasts', 'They have thick walls to stop water entering'],
      'The root hair gives a large surface area, which speeds up absorption of water and minerals.'),
    m('cells', 'What is a tumour?',
      ['A lump of cells formed by uncontrolled cell division', 'A group of stem cells that have differentiated', 'A cell that has stopped dividing'],
      'Cancer is caused by cells dividing uncontrollably by mitosis.'),
    // transport and exchange
    m('transport', 'Which statement describes diffusion?',
      ['The net movement of particles from a high to a low concentration', 'The movement of water through a membrane only', 'The movement of particles against a concentration gradient using energy'],
      'Diffusion is passive: particles spread from where they are more concentrated to where they are less concentrated.'),
    m('transport', 'Which of these would NOT increase the rate of diffusion?',
      ['A smaller concentration difference', 'A higher temperature', 'A bigger surface area', 'A steeper concentration gradient'],
      'A smaller concentration difference slows diffusion down. The other three speed it up.'),
    m('transport', 'Why do root hair cells absorb mineral ions by active transport?',
      ['The ions are at a lower concentration in the soil than in the cell', 'The ions are too big to fit through the membrane', 'Water cannot enter the cell otherwise'],
      'Active transport moves substances from a low to a high concentration, against the gradient.'),
    m('transport', 'What does active transport need that diffusion does not?',
      ['Energy from respiration', 'A concentration gradient', 'A partially permeable membrane'],
      'Active transport uses energy released by respiration, which is why cells that do it have many mitochondria.'),
    m('transport', 'A red blood cell is put into pure water. What happens?',
      ['Water enters by osmosis and the cell may burst', 'Water leaves and the cell shrinks', 'Nothing happens'],
      'The water is more dilute than the cell contents, so water moves in. Animal cells have no cell wall to stop them bursting.'),
    m('transport', 'A plant cell is put into pure water. What happens to it?',
      ['It becomes turgid', 'It becomes flaccid', 'It bursts'],
      'Water enters and pushes the membrane against the cell wall, making the cell firm (turgid). The wall stops it bursting.'),
    m('transport', 'As an organism gets larger, what happens to its surface area to volume ratio?',
      ['It decreases', 'It increases', 'It stays the same'],
      'Volume grows faster than surface area, so large organisms need exchange surfaces and transport systems.'),
    m('transport', 'Which feature helps alveoli exchange gases quickly?',
      ['Walls that are one cell thick', 'Thick muscular walls', 'A small surface area'],
      'Thin walls give a short diffusion distance. Alveoli also have a huge surface area and a good blood supply.'),
    m('transport', 'What do the villi in the small intestine do?',
      ['Increase the surface area for absorption', 'Make bile', 'Digest protein'],
      'Villi are tiny finger-like folds with a thin wall and a rich blood supply, so absorption is fast.'),
    m('transport', 'Which plant tissue carries water and minerals up from the roots?',
      ['Xylem', 'Phloem', 'Stomata'],
      'Xylem carries water and minerals upwards. Phloem carries sugars (translocation).'),
    m('transport', 'Which plant tissue carries sugars around the plant?',
      ['Phloem', 'Xylem', 'Guard cells'],
      'Phloem is made of living cells and moves dissolved sugars to where they are needed.'),
    m('transport', 'Which conditions give the fastest rate of transpiration?',
      ['Hot, dry and windy', 'Cold, humid and still', 'Dark and cool'],
      'Heat, low humidity, wind and bright light all increase transpiration.'),
    // digestion and enzymes
    m('body', 'What is an enzyme?',
      ['A biological catalyst', 'A type of carbohydrate', 'A hormone'],
      'Enzymes are proteins that speed up reactions without being used up.'),
    m('body', 'What happens to an enzyme at a very high temperature?',
      ['The active site changes shape and it is denatured', 'It works faster and faster', 'It is used up'],
      'Above its optimum temperature the enzyme loses its shape, the substrate no longer fits and it stops working.'),
    m('body', 'Which enzyme breaks down protein?',
      ['Protease', 'Lipase', 'Amylase'],
      'Protease breaks protein into amino acids. Amylase breaks down starch and lipase breaks down fats.'),
    m('body', 'Fats are broken down by lipase into which products?',
      ['Fatty acids and glycerol', 'Amino acids', 'Glucose'],
      'Lipids (fats and oils) are digested to fatty acids and glycerol.'),
    m('body', 'What are the jobs of bile?',
      ['Neutralise stomach acid and emulsify fats', 'Digest protein and starch', 'Absorb water from food'],
      'Bile is alkaline and breaks fat into droplets, giving a larger surface area for lipase.'),
    m('body', 'Where is bile stored before it is released?',
      ['Gall bladder', 'Pancreas', 'Stomach'],
      'Bile is made in the liver and stored in the gall bladder.'),
    m('body', 'Which test turns blue-black when starch is present?',
      ['Iodine solution', 'Benedict\'s solution', 'Biuret solution'],
      'Iodine goes from orange-brown to blue-black with starch.'),
    m('body', 'A food is heated with Benedict\'s solution and turns brick red. What does it contain?',
      ['A reducing sugar', 'Starch', 'Protein'],
      'Benedict\'s goes blue to green, yellow, orange then brick red as the amount of sugar increases.'),
    m('body', 'A food turns purple when biuret solution is added. What does it contain?',
      ['Protein', 'Starch', 'Fat'],
      'Biuret turns purple with protein. The ethanol emulsion test (cloudy white) is for lipids.'),
    m('body', 'Why does pepsin work best in the stomach?',
      ['Its optimum pH is acidic, like the stomach', 'It works best in alkaline conditions', 'It needs bile to work'],
      'Each enzyme has its own optimum pH. Pepsin (a protease) works at about pH 2.'),
    m('body', 'Where does most absorption of digested food happen?',
      ['Small intestine', 'Stomach', 'Large intestine'],
      'The small intestine has villi to absorb digested food. The large intestine mainly absorbs water.'),
    // respiration and circulation
    m('body', 'Which is the word equation for aerobic respiration?',
      ['glucose + oxygen → carbon dioxide + water', 'carbon dioxide + water → glucose + oxygen', 'glucose → lactic acid'],
      'The second one is photosynthesis. The third is anaerobic respiration in muscles.'),
    m('body', 'What does anaerobic respiration in muscles produce?',
      ['Lactic acid', 'Ethanol and carbon dioxide', 'Carbon dioxide and water'],
      'Muscles make lactic acid. Yeast makes ethanol and carbon dioxide.'),
    m('body', 'Yeast respires without oxygen. What are the products?',
      ['Ethanol and carbon dioxide', 'Lactic acid', 'Glucose and oxygen'],
      'This is fermentation, used in making bread and alcohol.'),
    m('body', 'What is oxygen debt?',
      ['The extra oxygen needed after exercise to break down lactic acid', 'The oxygen used up during rest', 'The oxygen that cannot reach the lungs'],
      'After anaerobic exercise you keep breathing hard to get the oxygen needed to remove the lactic acid.'),
    m('body', 'Which gas moves from the alveoli into the blood?',
      ['Oxygen', 'Carbon dioxide', 'Nitrogen'],
      'Oxygen diffuses into the blood and carbon dioxide diffuses out into the alveoli to be breathed out.'),
    m('body', 'Which chamber of the heart pumps blood around the whole body?',
      ['Left ventricle', 'Right ventricle', 'Left atrium'],
      'The left ventricle pumps oxygenated blood out through the aorta. The right ventricle pumps blood to the lungs.'),
    m('body', 'Which blood vessel carries blood from the heart to the lungs?',
      ['Pulmonary artery', 'Pulmonary vein', 'Aorta'],
      'The pulmonary artery carries deoxygenated blood to the lungs. The pulmonary vein brings oxygenated blood back.'),
    m('body', 'Why is the wall of the left ventricle thicker than the right?',
      ['It pumps blood at higher pressure around the whole body', 'It holds more blood', 'It has to push blood through valves'],
      'The left side pumps to the whole body, which needs more force than pumping to the nearby lungs.'),
    m('body', 'What do the valves in the heart and veins do?',
      ['Stop blood flowing backwards', 'Make the heart beat faster', 'Add oxygen to the blood'],
      'Valves keep blood moving in one direction.'),
    m('body', 'Which blood vessel has thick, elastic walls and carries blood at high pressure?',
      ['Artery', 'Vein', 'Capillary'],
      'Arteries carry blood away from the heart. Veins have thin walls and valves.'),
    m('body', 'Why are capillary walls only one cell thick?',
      ['So substances can diffuse quickly', 'So they can withstand high pressure', 'So they can contain valves'],
      'The thin wall gives a short diffusion distance for oxygen, glucose and carbon dioxide.'),
    m('body', 'Which part of the blood carries oxygen?',
      ['Red blood cells', 'Platelets', 'Plasma'],
      'Red blood cells contain haemoglobin, which binds oxygen to form oxyhaemoglobin.'),
    m('body', 'Which part of the blood helps a wound to clot?',
      ['Platelets', 'Red blood cells', 'Plasma proteins only'],
      'Platelets help form a clot to seal wounds and stop pathogens getting in.'),
    m('body', 'What is phagocytosis?',
      ['A white blood cell engulfing and digesting a pathogen', 'Water moving through a membrane', 'A cell dividing by mitosis'],
      'Some white blood cells (phagocytes) engulf pathogens. Others make antibodies.'),
    m('body', 'What causes coronary heart disease?',
      ['Fatty deposits narrowing the coronary arteries', 'Leaky heart valves', 'Damaged lungs'],
      'Less blood reaches the heart muscle, so it gets less oxygen, which can cause a heart attack.'),
    m('body', 'What does a stent do?',
      ['Keeps a narrowed artery open', 'Lowers blood cholesterol', 'Replaces a faulty valve'],
      'A stent is a mesh tube placed in an artery. Statins lower cholesterol.'),
    m('body', 'Which of these is a risk factor for cardiovascular disease?',
      ['Smoking', 'Eating plenty of fibre', 'Regular exercise'],
      'Smoking, a diet high in saturated fat, little exercise and high blood pressure all increase the risk.')
  ];

  root.PracticeBanks.biology = {
    label: 'Biology',
    sheet: 'biology.html',
    mcqChance: 0.5,
    topics: {
      cells: { label: 'Cells and microscopy', gens: [magnification, svRatio, mitosisCount] },
      transport: { label: 'Transport and exchange', gens: [potatoPct] },
      body: { label: 'Digestion, respiration, circulation', gens: [yeastRate, pulse] }
    },
    generators: { magnification: magnification, svRatio: svRatio, mitosisCount: mitosisCount,
      potatoPct: potatoPct, yeastRate: yeastRate, pulse: pulse },
    mcqs: MCQS
  };
})(typeof window !== 'undefined' ? window : globalThis);
