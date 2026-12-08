/* Lumen: Dive — a rarity game. One answer per prompt; the rarer a correct answer, the deeper it sinks. */
(() => {
  'use strict';
  const L = window.L, { $, esc, norm, h, icon, shuffle, fmtN, reduced } = L.u;

  /* ---------- zones, points, ranks ---------- */
  const ZONES = [null,
    { name: 'Sunlight zone', lo: 0, hi: 200, pts: 10 },
    { name: 'Twilight zone', lo: 200, hi: 1000, pts: 25 },
    { name: 'Midnight zone', lo: 1000, hi: 4000, pts: 50 },
    { name: 'Abyss', lo: 4000, hi: 6000, pts: 100 },
    { name: 'Hadal zone', lo: 6000, hi: 8500, pts: 200 },
    { name: 'Challenger Deep', lo: 8500, hi: 10935, pts: 400 }];
  const RANKS = [[0, 'Medical student'], [300, 'Foundation doctor, year 1'], [900, 'Foundation doctor, year 2'], [2000, 'Core trainee'], [4000, 'Specialty registrar'],
    [7000, 'Senior registrar'], [11000, 'Consultant'], [17000, 'Clinical lead'], [25000, 'Medical director'], [36000, 'Chief Medical Officer']];
  const CATS = {
    anatomy: 'Anatomy', conditions: 'Conditions by system', organs: 'Conditions by organ', kinds: 'Kinds of condition',
    drugs: 'Drugs and treatments', signs: 'Symptoms, signs and causes', tests: 'Tests and measurements',
    microbes: 'Microbes and infection', people: 'People and history', nhs: 'NHS, ethics and public health', bodyknow: 'Body knowledge'
  };
  const rankOf = pts => { let i = 0; RANKS.forEach((r, k) => { if (pts >= r[0]) i = k; }); return { i, name: RANKS[i][1], next: RANKS[i + 1] || null, floor: RANKS[i][0] }; };
  L.diveRank = () => Object.assign(rankOf(L.store.get('diveTotal', 0)), { points: L.store.get('diveTotal', 0) });
  const settings = () => Object.assign({ secs: 30 }, L.store.get('diveSettings', {}));
  const results = () => L.store.get('dive', {});
  const total = () => L.store.get('diveTotal', 0);

  /* ---------- text matching ---------- */
  const STOP = new Set(['of', 'the', 'and', 'a', 'an', 'in', 'to', 'for', 'with', 'on', 'or', 'by']);
  const fold = s => norm(s).replace(/^(the|a|an) /, '').replace(/ae/g, 'e').replace(/oe/g, 'e').replace(/ph/g, 'f')
    .split(' ').map(w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w).join(' ');
  const initials = s => { const w = norm(s).split(' ').filter(x => x && !STOP.has(x)); return w.length >= 2 && w.length <= 6 ? w.map(x => x[0]).join('') : ''; };
  function dist(a, b, max) { // Damerau-Levenshtein with early exit
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      let rowMin = Infinity;
      for (let j = 1; j <= b.length; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        rowMin = Math.min(rowMin, d[i][j]);
      }
      if (rowMin > max) return max + 1;
    }
    return d[a.length][b.length];
  }
  const tol = n => n <= 4 ? 0 : n <= 7 ? 1 : n <= 12 ? 2 : 3;

  // other accepted spellings worked out from a name: parentheses, lists, qualifiers, possessives
  const QUAL = /^(acute|chronic|primary|secondary|infective|viral|bacterial|idiopathic|benign|essential|stable|mechanical|community acquired|age related|alcohol related|familial|hereditary|congenital|juvenile|adult) /;
  function derive(name) {
    const out = new Set(), add = x => { x = x.trim(); if (x.length >= 4 || /^[A-Z0-9]{2,}$/.test(x)) out.add(x); };
    let base = name;
    const mid = /^(.*?)(\S+) \(([^)]+)\)(.+)$/.exec(name);
    if (mid) { add(mid[1] + mid[2] + mid[4]); add(mid[1] + mid[3] + mid[4]); base = mid[1] + mid[2] + mid[4]; }
    const end = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(name);
    if (end) { base = end[1]; add(end[1]); end[2].split(/,\s*|\s+and\s+|\s+or\s+/).forEach(add); }
    const parts = base.split(/,\s*|\s+and\s+/);
    if (parts.length > 1) parts.forEach(add);
    for (const x of [base, ...parts]) {
      const n = norm(x);
      if (QUAL.test(n)) add(n.replace(QUAL, ''));
      const pos = /^(.+?)['’]s (disease|syndrome|palsy|phenomenon|contracture)$/i.exec(x); if (pos) add(pos[1]);
      const dis = /^(.{5,}) disease$/i.exec(x); if (dis) add(dis[1]);
      const gen = /^(.+?) (score|scan|test|sign|vaccine|criteria|scale|tool|manoeuvre|index|classification|tablets?)$/i.exec(x); if (gen) add(gen[1]);
    }
    out.delete(name);
    return [...out];
  }
  function indexPrompt(p) {
    if (p.index) return p.index;
    const map = new Map(), put = (f, i) => { const k = fold(f); if (k && !map.has(k)) map.set(k, i); };
    p.answers.forEach((a, i) => a.forms.forEach(f => put(f, i)));
    p.answers.forEach((a, i) => (a.extra || []).forEach(f => put(f, i)));
    p.answers.forEach((a, i) => { a.forms.forEach(f => derive(f).forEach(d => put(d, i))); const ini = initials(a.name); if (ini) put(ini, i); });
    return (p.index = map);
  }
  // resolve typed text against one prompt: {i, how} or null
  function resolve(p, text) {
    const map = indexPrompt(p), k = fold(text);
    if (!k) return null;
    if (map.has(k)) return { i: map.get(k), how: 'exact' };
    const ks = k.replace(/ /g, '');
    for (const [key, i] of map) if (key.replace(/ /g, '') === ks) return { i, how: 'exact' };
    if (VKEYS.has(k)) return null; // a real term that isn't on this list: never bend it into a lookalike
    let best = null, bestD = 99, tie = false;
    const t = tol(k.length);
    if (t) for (const [key, i] of map) {
      if (key.length < 4) continue;
      const d = dist(k, key, t);
      if (d < bestD) { bestD = d; best = i; tie = false; } else if (d === bestD && i !== best) tie = true;
    }
    if (best !== null && bestD <= t && !tie) return { i: best, how: 'fuzzy' };
    if (k.length >= 5) { const hits = new Set(); for (const [key, i] of map) if (key.startsWith(k)) hits.add(i); if (hits.size === 1) return { i: [...hits][0], how: 'prefix' }; }
    return null;
  }

  /* ---------- prompt bank: hand-written prompts plus condition lists drawn from the site ---------- */
  let BANK = null, VOCAB = null, VKEYS = new Set();
  function corpusCounter(terms) {
    const need = new Map(); let maxN = 1;
    for (const t of terms) { const k = norm(t); if (!k) continue; need.set(k, 0); maxN = Math.max(maxN, k.split(' ').length); }
    const chunks = [];
    for (const c of L.condList) chunks.push(c.name, c.sum, c.def, c.cause, c.path, c.sx, c.ix, c.tx, c.cx, c.px);
    for (const s of Object.values(L.struct)) chunks.push(s.desc, s.clin);
    for (const x of L.hot) chunks.push(x.title, x.sum, (x.bullets || []).join(' '), x.angle);
    for (const f of L.facts) chunks.push(f.text);
    for (const k of L.cases) chunks.push(k.reason, k.clues.join(' '));
    const words = norm(chunks.join(' \n ')).split(' ');
    for (let i = 0; i < words.length; i++) {
      let s = '';
      for (let n = 0; n < maxN && i + n < words.length; n++) { s = n ? s + ' ' + words[i + n] : words[i]; if (need.has(s)) need.set(s, need.get(s) + 1); }
    }
    return t => need.get(norm(t)) || 0;
  }
  function tierByRank(items) { // items sorted most familiar first
    const n = items.length, cuts = [.12, .32, .52, .72, .88, 1];
    items.forEach((it, r) => { const q = (r + .5) / n; it.tier = cuts.findIndex(c => q <= c) + 1; });
    return items;
  }
  const condByName = {};
  const condAnswer = c => ({ name: c.name, forms: [c.name, ...c.aka], ref: { kind: 'cond', id: c.id } });
  const SYS = {
    cardio: ['Name a heart or circulation condition'], resp: ['Name a lung or airway condition'], nervous: ['Name a neurological condition'], psych: ['Name a mental health condition'],
    senses: ['Name an eye, ear, nose or throat condition'], gi: ['Name a digestive or liver condition'],
    renal: ['Name a kidney, bladder or prostate condition', c => !/natraemia|kalaemia/i.test(c.name)],
    endo: ['Name a hormone or metabolic condition'], msk: ['Name a bone, joint, muscle or rheumatic condition'],
    blood: ['Name a blood disorder or blood cancer', c => !/transfusion|neutropenic sepsis/i.test(c.name)],
    skin: ['Name a skin condition'], 'repro-f': ['Name a gynaecological, breast or pregnancy condition'],
    'repro-m': ['Name a male reproductive or sexual health condition'], genetic: ['Name a genetic condition'], lymph: ['Name a lymphatic or immune condition']
  };
  const INFECTION = /pneumonia|meningitis|influenza|covid|tuberculosis|hepatitis [abce]|cellulitis|impetigo|gastroenteritis|whooping|bronchiolitis|croup|tonsillitis|otitis|conjunctivitis|common cold|urinary tract infection|pyelonephritis|osteomyelitis|septic arthritis|endocarditis|encephalitis|scabies|warts|cold sores|tinea|molluscum|thrush|bacterial vaginosis|epiglottitis|difficile|empyema|abscess|keratitis|mastitis|pelvic inflammatory|epididymo|prostatitis|sinusitis|bronchitis|ascending cholangitis|chlamydia|gonorrh/i;
  function buildBank() {
    if (BANK) return BANK;
    const bank = [];
    L.condList.forEach(c => { condByName[norm(c.name)] = c; });
    // hand-written prompts: link answers to the site's own pages and borrow their other names
    L.dive.forEach(p => {
      const answers = p.answers.map(a => {
        const o = Object.assign({}, a), c = condByName[norm(a.name)];
        const st = !c && Object.values(L.struct).find(s => norm(s.name) === norm(a.name) && L.structScenes[s.id]);
        if (c) { o.ref = { kind: 'cond', id: c.id }; o.extra = [c.name, ...c.aka]; }
        else if (st) { o.ref = { kind: 'struct', id: st.id }; const g = L.gloss[norm(st.name)]; o.extra = g ? g.forms : []; }
        else { const g = L.gloss[norm(a.name)]; o.extra = g ? g.forms : []; }
        return o;
      });
      bank.push({ id: p.id, prompt: p.prompt, cat: p.cat, answers });
    });
    // condition lists, ordered by how common and how often the site mentions each one
    const terms = []; for (const c of L.condList) terms.push(c.name, ...c.aka);
    const mentions = corpusCounter(terms);
    const cScore = c => c.f * 3 + Math.log2(1 + mentions(c.name) + c.aka.reduce((a, x) => a + mentions(x), 0));
    const condPrompt = (id, prompt, cat, list, bonus) => {
      if (list.length < 8) return;
      const sc = c => cScore(c) + (bonus ? bonus(c) : 0);
      bank.push({ id, prompt, cat, answers: tierByRank(list.slice().sort((a, b) => sc(b) - sc(a)).map(condAnswer)) });
    };
    for (const [sys, [text, keep]] of Object.entries(SYS)) condPrompt('sys-' + sys, text, 'conditions', L.condList.filter(c => c.sys === sys && (!keep || keep(c))));
    condPrompt('sys-infect', 'Name an infection', 'conditions', L.condList.filter(c => (c.sys === 'infect' && !/anaphylaxis/i.test(c.name)) || INFECTION.test(c.name)));
    // conditions by organ: only conditions whose own site list names that organ. Diseases of the organ's own
    // system float near the surface; conditions that reach it from elsewhere (obesity and the liver) sink deeper.
    const SKIP = new Set(['skeletal-muscle', 'hypothalamus', 'lymph-nodes', 'vagina', 'pelvis']);
    const sysScenes = L.systems.filter(s => L.scenes[s.scene]);
    const organs = [...new Set(sysScenes.flatMap(s => L.scenes[s.scene].parts))].filter(id => L.struct[id] && !SKIP.has(id));
    const sets = [];
    organs.map(id => ({ id, list: L.condList.filter(c => c.at.includes(id)) })).filter(o => o.list.length >= 12).sort((a, b) => b.list.length - a.list.length).forEach(o => {
      const ids = new Set(o.list.map(c => c.id));
      if (sets.some(s => [...ids].filter(x => s.has(x)).length / ids.size > .75)) return;
      sets.push(ids);
      const own = new Set(sysScenes.filter(s => L.scenes[s.scene].parts.includes(o.id)).map(s => s.id));
      if (own.has('nervous')) own.add('psych');
      condPrompt('organ-' + o.id, 'Name a condition that affects the ' + L.struct[o.id].name.toLowerCase(), 'organs', o.list, c => own.has(c.sys) ? 6 : 0);
    });
    condPrompt('kind-itis', 'Name a condition ending in -itis', 'kinds', L.condList.filter(c => /itis\b/i.test(c.name)));
    // depth in metres for every answer, spread evenly within its zone
    for (const p of bank) {
      const byTier = {};
      p.answers.forEach(a => (byTier[a.tier] = byTier[a.tier] || []).push(a));
      for (const [t, list] of Object.entries(byTier)) { const z = ZONES[t]; list.forEach((a, j) => { a.depth = Math.round(z.lo + (z.hi - z.lo) * (j + 1) / (list.length + 1)); }); }
      const six = p.answers.filter(a => a.tier === 6); if (six.length) six[six.length - 1].depth = Math.max(six[six.length - 1].depth, 10000);
    }
    BANK = bank;
    // every term the game knows: for display names and for telling a wrong answer from a typo
    const v = new Map();
    const addV = (label, alt) => { const k = norm(label); if (k && !v.has(k)) v.set(k, { label, k, alt: alt || '' }); };
    bank.forEach(p => p.answers.forEach(a => { addV(a.name); a.forms.slice(1).forEach(f => { if (/^[A-Z0-9\/-]{2,8}$/.test(f) || /[A-Z]{2}/.test(f) && f.length <= 8) addV(f, a.name); }); }));
    L.condList.forEach(c => { addV(c.name); c.aka.forEach(x => { if (/[A-Z]{2}/.test(x) && x.length <= 8) addV(x, c.name); }); });
    Object.values(L.struct).forEach(s => addV(s.name));
    L.glossList.forEach(g => addV(g.term));
    VOCAB = [...v.values()];
    bank.forEach(p => indexPrompt(p).forEach((i, k) => VKEYS.add(k)));
    VOCAB.forEach(x => VKEYS.add(fold(x.label)));
    L.condList.forEach(c => c.aka.forEach(x => VKEYS.add(fold(x))));
    L.glossList.forEach(g => g.forms.forEach(f => VKEYS.add(fold(f))));
    return BANK;
  }
  const label = t => { const k = fold(t), x = VOCAB.find(y => fold(y.label) === k); return x ? x.label : t.charAt(0).toUpperCase() + t.slice(1); };
  L.diveBank = () => buildBank();
  L.diveResolve = (id, t) => { const p = promptById(id), r = resolve(p, t); return r ? p.answers[r.i].name + ' (' + r.how + ', tier ' + p.answers[r.i].tier + ')' : VKEYS.has(fold(t)) ? 'WRONG' : 'UNKNOWN'; };
  const promptById = id => buildBank().find(p => p.id === id);
  const inVocab = text => VKEYS.has(fold(text));
  const DRUG_CLASS = /(inhibitors?|blockers?|antagonists?|agonists?|analogues?|diuretics?|steroids?|statins?|sartans?|antibiotics?|penicillins?|cephalosporins?|macrolides?|quinolones?|opioids?|benzodiazepines?|antihistamines?|antidepressants?|antipsychotics?|anticoagulants?|thiazides?|nitrates?|fibrates?|biologics?|drugs?|medicines?)$|^(ACEi|ARBs?|CCBs?|SSRIs?|SNRIs?|TCAs?|MAOIs?|NSAIDs?|PPIs?|DOACs?|NOACs?|DMARDs?|SGLT2i?|DPP-?4i?|GLP-?1( RAs?)?)$/i;

  /* ---------- views ---------- */
  L.views.dive = {
    render(main, parts, q) {
      buildBank();
      if (parts[1] === 'play') return play(main, q.p ? [q.p] : null);
      if (parts[1] === 'map') return map(main);
      landing(main);
    },
    update() { return false; },
    leave() { stopTimer(); L.tip(null); }
  };

  function rankCard() {
    const t = total(), r = rankOf(t);
    const pct = r.next ? Math.min(100, ((t - r.floor) / (r.next[0] - r.floor)) * 100) : 100;
    return h`
      <div class="panel dive-rank">
        <p class="panel-sub">Your grade</p>
        <h2>${esc(r.name)}</h2>
        <div class="rank-bar"><i style="width:${pct.toFixed(1)}%"></i></div>
        <p class="faint" style="font-size:13.5px;margin-top:8px">${fmtN(t)} points${r.next ? `, ${fmtN(r.next[0] - t)} to ${esc(r.next[1])}` : ', the top of the ladder'}</p>
        <ol class="rank-ladder">${RANKS.map((x, i) => `<li class="${i < r.i ? 'done' : i === r.i ? 'cur' : ''}"><span>${esc(x[1])}</span><small>${fmtN(x[0])}</small></li>`).join('')}</ol>
      </div>`;
  }

  function landing(main) {
    const st = settings(), res = results();
    const played = Object.keys(res).filter(k => promptById(k)).length;
    main.innerHTML = h`
      <section class="wrap dive view">
        <div class="dx-landing">
          <div class="dx-hero">
            <h1>Dive</h1>
            <p>A game is ${GAME} prompts with ${st.secs} seconds each. Keep guessing until you land an answer that is on the list. Obvious answers float near the surface; rare ones sink deeper and score far more. Wrong guesses cost nothing but time.</p>
            <div class="dive-settings">
              <label>Seconds per prompt <select id="dSecs">${[15, 20, 30, 45, 60, 90].map(n => `<option ${n === st.secs ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
            </div>
            <div class="btns">
              <a class="btn btn-accent" href="#/dive/play">${icon.play}Start a game</a>
              <a class="btn btn-ghost" href="#/dive/map">${icon.map}Depth map</a>
            </div>
            <ol class="zones">${ZONES.slice(1).map((z, i) => `<li class="z${i + 1}"><b>${esc(z.name)}</b><span>${fmtN(z.lo)}–${fmtN(z.hi)} m</span><em>${z.pts} pts</em></li>`).join('')}</ol>
            <p class="faint" style="font-size:14px;margin-top:14px">${BANK.length} prompts, ${played} played. Landing an answer quickly adds up to a quarter more. Abbreviations, plurals and small typos are accepted. Every prompt’s full list appears at the end of the game.</p>
          </div>
          ${rankCard()}
        </div>
      </section>`;
    $('#dSecs', main).addEventListener('change', e => { L.store.set('diveSettings', { secs: +e.target.value }); landing(main); });
  }

  /* ---------- a game of seven prompts ---------- */
  const GAME = 7;
  let timer = 0;
  const stopTimer = () => { cancelAnimationFrame(timer); timer = 0; };
  function pickQueue(n) {
    const res = results();
    const fresh = shuffle(BANK.filter(p => !res[p.id]), Date.now() & 0xffff);
    const rest = shuffle(BANK.filter(p => res[p.id]), (Date.now() >> 4) & 0xffff);
    return fresh.concat(rest).slice(0, n).map(p => p.id);
  }
  function play(main, fixed) {
    round(main, { queue: fixed || pickQueue(GAME), i: 0, score: 0, log: [] });
  }
  const strip = () => `<div class="strip" aria-hidden="true">${ZONES.slice(1).map((z, i) => `<span class="z${i + 1}">${esc(z.name)}</span>`).join('')}<div class="s-diver" id="sDiver" style="--d:0"><i></i></div></div>`;

  function round(main, S) {
    stopTimer();
    const p = promptById(S.queue[S.i]);
    if (!p) { location.hash = '#/dive'; return; }
    const secs = settings().secs, last = S.i >= S.queue.length - 1;
    main.innerHTML = h`
      <section class="wrap dive view">
        <div class="dive-head"><span>Prompt ${S.i + 1} of ${S.queue.length}</span><span class="tag plain">${esc(CATS[p.cat] || p.cat)}</span><span class="dive-score">Score ${fmtN(S.score)}</span></div>
        <article class="dive-card" id="dCard">
          <div class="dive-timer" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" class="tr-bg"/><circle cx="32" cy="32" r="28" class="tr-fg" id="tFg"/></svg><b id="tNum">${secs}</b></div>
          <h1 class="dive-prompt">${esc(p.prompt)}</h1>
          <div class="guess-zone">
            <form class="guess-row" id="dForm" autocomplete="off">
              <label class="field"><span class="vh">Your answer</span><input id="dIn" type="text" placeholder="Type an answer" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"></label>
              <button class="btn btn-primary" type="submit" id="dGo">Dive</button>
            </form>
            <p class="guess-msg" id="dMsg" aria-live="polite">Keep guessing until you land an answer on the list.</p>
            <div class="guesses" id="dTried"></div>
          </div>
          ${strip()}
          <div class="drop" id="dDrop" aria-live="polite"></div>
        </article>
      </section>`;
    const inp = $('#dIn', main), msg = $('#dMsg', main), go = $('#dGo', main), fg = $('#tFg', main), num = $('#tNum', main), tried = $('#dTried', main);
    const C = 2 * Math.PI * 28; fg.style.strokeDasharray = C;
    let done = false, doneAt = 0;
    const wrong = new Set();
    const t0 = performance.now(), dur = secs * 1000;
    const tick = now => {
      const left = Math.max(0, dur - (now - t0));
      fg.style.strokeDashoffset = C * (1 - left / dur);
      num.textContent = Math.ceil(left / 1000);
      $('.dive-timer', main).classList.toggle('low', left < 5500);
      if (left <= 0) { finish(null); return; }
      timer = requestAnimationFrame(tick);
    };
    timer = requestAnimationFrame(tick);
    const again = t => { msg.textContent = t; inp.value = ''; inp.focus({ preventScroll: true }); };
    function submit(text) {
      text = (text || '').trim(); if (!text) return;
      const r = resolve(p, text);
      if (r) return finish({ text, r });
      const k = fold(text);
      if (p.cat === 'drugs' && DRUG_CLASS.test(text)) return again('That’s a group of drugs. Name one drug from it.');
      if (!inVocab(text)) return again(`Lumen doesn’t recognise “${text}”. Check the spelling and try again.`);
      if (wrong.has(k)) return again(`You’ve already tried ${label(text)}.`);
      wrong.add(k);
      tried.insertAdjacentHTML('beforeend', `<span class="guess">${esc(label(text))}</span>`);
      again(`${label(text)} isn’t on this list. Keep going.`);
    }
    function finish(a) {
      if (done) return; done = true; doneAt = performance.now(); stopTimer();
      inp.disabled = true; msg.textContent = '';
      const elapsed = Math.min(dur, performance.now() - t0);
      let pts = 0, bonus = 0, ans = null;
      if (a) { ans = p.answers[a.r.i]; pts = ZONES[ans.tier].pts; bonus = Math.round(pts * 0.25 * (1 - elapsed / dur)); }
      const got = pts + bonus;
      S.score += got; S.log.push({ id: p.id, ans, pts: got, wrong: wrong.size });
      L.store.set('diveTotal', total() + got);
      const res = results(), o = res[p.id] || { best: 0, tier: 0, ans: null, tries: 0 };
      o.tries++; o.best = Math.max(o.best, got); if (ans && ans.tier >= o.tier) { o.tier = ans.tier; o.ans = ans.name; }
      res[p.id] = o; L.store.set('dive', res);
      $('.dive-head .dive-score', main).textContent = 'Score ' + fmtN(S.score);
      $('#dCard', main).classList.add('done');
      const drop = $('#dDrop', main);
      if (ans) {
        const z = ZONES[ans.tier], pos = ((ans.tier - 1) + (ans.depth - z.lo) / (z.hi - z.lo)) / 6;
        drop.innerHTML = `<p class="drop-k">${fold(a.text) === fold(ans.name) ? 'On the list' : `Counted as ${esc(ans.name)}`}</p><p class="drop-h"><b>${fmtN(ans.depth)} m</b> ${esc(z.name)}</p><p class="drop-pts">+${pts}${bonus ? ` and +${bonus} for speed` : ''}</p>`;
        const d = $('#sDiver', main);
        requestAnimationFrame(() => requestAnimationFrame(() => d.style.setProperty('--d', pos.toFixed(4))));
        if (!reduced() && ans.tier >= 5) $('#dCard', main).classList.add('deep');
      } else {
        drop.innerHTML = `<p class="drop-k">Out of time</p><p class="drop-h"><b>0 m</b> Still at the surface</p><p class="drop-pts">No points for this prompt</p>`;
        drop.classList.add('miss');
      }
      drop.classList.add('on');
      go.type = 'button'; go.className = 'btn btn-accent'; go.innerHTML = last ? 'See results' : 'Next prompt';
      go.focus({ preventScroll: true });
    }
    $('#dForm', main).addEventListener('submit', e => { e.preventDefault(); if (!done) submit(inp.value); });
    go.addEventListener('click', e => {
      if (!done || performance.now() - doneAt < 350) return;
      e.preventDefault();
      if (last) summary(main, S); else { S.i++; round(main, S); }
    });
    inp.focus({ preventScroll: true });
    setTimeout(() => { if (!done && document.activeElement !== inp) inp.focus({ preventScroll: true }); }, 250);
  }

  const refFor = x => x.ref || (() => { const k = norm(x.name); const c = L.condList.find(c => c.aka.some(y => norm(y) === k)); return c ? { kind: 'cond', id: c.id } : null; })();
  function answerList(p, mine) {
    return [1, 2, 3, 4, 5, 6].map(t => {
      const list = p.answers.filter(x => x.tier === t);
      if (!list.length) return '';
      return `<div class="dl-zone z${t}"><h3>${esc(ZONES[t].name)}<small>${ZONES[t].pts} pts</small></h3><div class="dl-items">${list.map(x => { const ref = refFor(x); return `<button type="button" class="dl-item${mine === x ? ' you' : ''}"${ref ? ` data-ref="${ref.kind}:${ref.id}"` : ' disabled'}>${esc(x.name)}</button>`; }).join('')}</div></div>`;
    }).join('');
  }

  const zoneIn = n => /zone$/.test(n) ? n.toLowerCase() : n === 'Abyss' ? 'abyss' : n;
  function summary(main, S) {
    const best = S.log.filter(l => l.ans).sort((a, b) => b.ans.tier - a.ans.tier || b.ans.depth - a.ans.depth)[0];
    const before = rankOf(total() - S.score), after = rankOf(total());
    main.innerHTML = h`
      <section class="wrap dive view">
        <div class="dx-landing">
          <div class="dx-hero">
            <h1>${fmtN(S.score)} points</h1>
            <p>${best ? `Your deepest answer was ${esc(best.ans.name)}, at ${fmtN(best.ans.depth)} m in the ${esc(zoneIn(ZONES[best.ans.tier].name))}.` : 'Nothing reached the depths this time.'}${after.i > before.i ? ` You have been promoted to ${esc(after.name)}.` : ''} Open any prompt to see every answer on its list.</p>
            <div class="recap">${S.log.map(l => { const p = promptById(l.id); return `
              <details class="rc ${l.ans ? 'z' + l.ans.tier : 'z0'}">
                <summary><span class="rc-p">${esc(p.prompt)}</span><b>${l.ans ? esc(l.ans.name) : 'No answer'}</b><em>${l.ans ? fmtN(l.ans.depth) + ' m' : ''}</em><small>${l.pts} pts</small>${icon.chev}</summary>
                <div class="rc-body">${answerList(p, l.ans)}</div>
              </details>`; }).join('')}</div>
            <div class="btns"><button class="btn btn-accent" type="button" id="dAgain">${icon.play}Play again</button><a class="btn btn-ghost" href="#/dive/map">${icon.map}Depth map</a></div>
          </div>
          ${rankCard()}
        </div>
      </section>`;
    window.scrollTo({ top: 0 });
    $('#dAgain', main).addEventListener('click', () => { play(main, null); window.scrollTo({ top: 0 }); });
    $('.recap', main).addEventListener('click', e => {
      const r = e.target.closest('[data-ref]');
      if (r) { const [k, id] = r.dataset.ref.split(':'); if (k === 'cond') L.openCondition(id); else location.hash = '#/body/' + L.homeScene(id) + '/' + id; }
    });
    if (after.i > before.i) L.toast('Promoted to ' + after.name);
  }

  /* ---------- depth map ---------- */
  const short = t => { const s = t.replace(/^Name (an? )?/, ''); return s.charAt(0).toUpperCase() + s.slice(1); };
  function map(main) {
    const groups = {};
    BANK.forEach(p => (groups[p.cat] = groups[p.cat] || []).push(p));
    const order = Object.keys(CATS).filter(c => groups[c]);
    main.innerHTML = h`
      <section class="wrap dive view">
        <header class="page-head" style="padding-top:8px">
          <h1>Depth map</h1>
          <p>Every Dive prompt, coloured by the deepest answer you have given. Hover for details, click to play that prompt again.</p>
        </header>
        <div class="toolbar">
          <div class="stat-row" style="margin:0">
            <div class="stat"><b>${Object.keys(results()).filter(k => promptById(k)).length}<span style="font-size:18px;color:var(--ink-3)">/${BANK.length}</span></b><span>played</span></div>
            <div class="stat"><b>${fmtN(total())}</b><span>career points</span></div>
          </div>
          <a class="btn btn-accent btn-sm" style="margin-left:auto" href="#/dive/play">${icon.play}Start a dive</a>
        </div>
        <div class="map-legend">${ZONES.slice(1).map((z, i) => `<span><i class="dz${i + 1}"></i>${esc(z.name)}</span>`).join('')}<span><i class="hm-grey"></i>No correct answer yet</span><span><i class="hm-none"></i>Not played</span></div>
        <div id="dMap"></div>
      </section>`;
    const draw = () => {
      const res = results();
      $('#dMap', main).innerHTML = order.map(cat => h`
        <section class="map-sys">
          <h3>${esc(CATS[cat])}<small>${groups[cat].filter(p => res[p.id]).length} of ${groups[cat].length} played</small></h3>
          <div class="map-grid">${groups[cat].map(p => {
            const o = res[p.id];
            const cls = !o ? 'hm-none' : o.tier ? 'dz' + o.tier : 'hm-grey';
            const line = !o ? 'Not played' : o.tier ? `${o.best} pts` : 'No correct answer';
            return `<a class="cell ${cls}" href="#/dive/play?p=${encodeURIComponent(p.id)}" data-p="${esc(p.id)}"><span>${esc(short(p.prompt))}</span><small>${line}</small></a>`;
          }).join('')}</div>
        </section>`).join('');
    };
    draw();
    const body = $('#dMap', main);
    body.addEventListener('pointermove', e => {
      const c = e.target.closest('[data-p]'); if (!c) return L.tip(null);
      const p = promptById(c.dataset.p), o = results()[p.id];
      const r = c.getBoundingClientRect();
      const line = !o ? `Not played yet. ${p.answers.length} answers on the list.` : o.tier ? `Deepest: ${esc(o.ans)}, ${esc(ZONES[o.tier].name)}. Best ${o.best} pts over ${o.tries} ${o.tries === 1 ? 'try' : 'tries'}.` : `No correct answer in ${o.tries} ${o.tries === 1 ? 'try' : 'tries'}.`;
      L.tip(`${esc(p.prompt)}<small>${line}</small>`, r.left + r.width / 2, r.top);
    });
    body.addEventListener('pointerleave', () => L.tip(null));
  }
})();
