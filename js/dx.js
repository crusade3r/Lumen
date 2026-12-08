/* Lumen: Guess the Diagnosis — staged clues, autocomplete, treatment follow-up, write-up, heat map */
(() => {
  'use strict';
  const L = window.L, { $, $$, esc, norm, h, icon, shuffle } = L.u;

  /* ---------- observations ---------- */
  const num = s => parseFloat(String(s || '').replace(/[^\d.]/g, ''));
  function spo2(v) { const m = /([\d.]+)\s*(.*)/.exec(v || ''); return m ? { val: +m[1], o2: /o2|oxygen|l\/min|\bl\b/i.test(m[2]) && !/air/i.test(m[2]), note: m[2].trim() } : null; }
  function bands(years) {
    if (years >= 16) return { hr: [50, 100], rr: [10, 20], sbp: [100, 160] };
    if (years >= 12) return { hr: [60, 120], rr: [12, 25], sbp: [95, 140] };
    if (years >= 5) return { hr: [70, 130], rr: [16, 30], sbp: [85, 130] };
    if (years >= 1) return { hr: [80, 150], rr: [22, 40], sbp: [75, 120] };
    return { hr: [100, 170], rr: [25, 55], sbp: [65, 110] };
  }
  L.vitalFlags = pt => {
    const v = pt.v, b = bands(pt.years), f = {};
    const hr = num(v.HR), rr = num(v.RR), t = num(v.T), bm = num(v.BM);
    const sbp = v.BP ? num(v.BP.split('/')[0]) : NaN, sat = spo2(v.SPO2);
    if (hr > b.hr[1]) f.HR = 'hi'; else if (hr < b.hr[0]) f.HR = 'lo';
    if (rr > b.rr[1]) f.RR = 'hi'; else if (rr < b.rr[0]) f.RR = 'lo';
    if (sbp > b.sbp[1]) f.BP = 'hi'; else if (sbp < b.sbp[0]) f.BP = 'lo';
    if (sat && sat.val < 94) f.SPO2 = 'lo';
    if (t > 38) f.T = 'hi'; else if (t < 36) f.T = 'lo';
    if (bm > 11) f.BM = 'hi'; else if (bm < 4) f.BM = 'lo';
    if (v.AVPU && v.AVPU[0].toUpperCase() !== 'A') f.AVPU = 'lo';
    return f;
  };
  function news2(pt) {
    if (pt.years < 16) return null;
    const v = pt.v; let s = 0, red = false;
    const add = n => { s += n; if (n === 3) red = true; };
    const rr = num(v.RR), hr = num(v.HR), t = num(v.T), sat = spo2(v.SPO2), sbp = v.BP ? num(v.BP.split('/')[0]) : NaN;
    if (!isNaN(rr)) add(rr <= 8 ? 3 : rr <= 11 ? 1 : rr <= 20 ? 0 : rr <= 24 ? 2 : 3);
    if (sat) { add(sat.val <= 91 ? 3 : sat.val <= 93 ? 2 : sat.val <= 95 ? 1 : 0); if (sat.o2) add(2); }
    if (!isNaN(sbp)) add(sbp <= 90 ? 3 : sbp <= 100 ? 2 : sbp <= 110 ? 1 : sbp <= 219 ? 0 : 3);
    if (!isNaN(hr)) add(hr <= 40 ? 3 : hr <= 50 ? 1 : hr <= 90 ? 0 : hr <= 110 ? 1 : hr <= 130 ? 2 : 3);
    if (v.AVPU) add(v.AVPU[0].toUpperCase() === 'A' ? 0 : 3);
    if (!isNaN(t)) add(t <= 35 ? 3 : t <= 36 ? 1 : t <= 38 ? 0 : t <= 39 ? 1 : 2);
    const risk = s >= 7 ? 'High' : s >= 5 ? 'Medium' : red ? 'Low–medium' : 'Low';
    return { s, risk, cls: s >= 7 ? 'n-hi' : (s >= 5 || red) ? 'n-mid' : 'n-lo' };
  }

  /* ---------- results & heat ---------- */
  const results = () => L.store.get('dx', {});
  function record(id, solved, guesses, stage) {
    const r = results(); const o = r[id] || { best: null, tries: 0, fails: 0 };
    o.tries++; o.last = Date.now(); o.stage = stage;
    if (solved) o.best = o.best ? Math.min(o.best, guesses) : guesses; else o.fails++;
    r[id] = o; L.store.set('dx', r);
  }
  L.heatClass = id => {
    const o = results()[id];
    if (!o || !o.tries) return 'hm-none';
    if (!o.best) return 'hm-grey';
    const g = o.best;
    return g === 1 ? 'hm1' : g === 2 ? 'hm2' : g === 3 ? 'hm3' : g <= 5 ? 'hm4' : g <= 8 ? 'hm5' : 'hm6';
  };
  L.heatStyle = () => '';
  const answerName = c => (L.cond[c.ans[0]] || { name: c.ans[0] }).name;
  const answerSys = c => (L.cond[c.ans[0]] || {}).sys || 'multi';

  /* ---------- autocomplete ---------- */
  function suggest(q) {
    q = norm(q); if (!q) return [];
    const out = [];
    for (const c of L.condList) {
      let best = 0, via = null;
      for (const s of [c.name, ...c.aka]) {
        const n = norm(s); let sc = 0;
        if (n === q) sc = 1000; else if (n.startsWith(q)) sc = 400; else if ((' ' + n).includes(' ' + q)) sc = 300; else if (n.includes(q)) sc = 200;
        if (sc && s !== c.name) sc -= 30;
        if (sc > best) { best = sc; via = s !== c.name ? s : null; }
      }
      if (best) out.push({ c, sc: best + c.f * 45, via });
    }
    return out.sort((a, b) => b.sc - a.sc || a.c.name.localeCompare(b.c.name)).slice(0, 40);
  }
  function markMatch(text, q) {
    const i = text.toLowerCase().indexOf(q.toLowerCase().trim());
    if (!q.trim() || i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.trim().length)) + '</mark>' + esc(text.slice(i + q.trim().length));
  }

  /* ---------- views ---------- */
  L.views.dx = {
    render(main, parts) {
      const sub = parts[1];
      if (sub === 'case' && L.caseById[parts[2]]) return renderCase(main, L.caseById[parts[2]]);
      if (sub === 'map') return renderMap(main);
      if (sub === 'next') { location.replace('#/dx/case/' + nextCase().id); return; }
      renderLanding(main);
    },
    update() { return false; }
  };

  function nextCase(exclude) {
    const r = results();
    const pool = L.cases.filter(c => c.id !== exclude);
    const fresh = pool.filter(c => !r[c.id]);
    const unsolved = pool.filter(c => r[c.id] && !r[c.id].best);
    const pick = fresh.length ? fresh : unsolved.length ? unsolved : pool;
    return pick[Math.floor(Math.random() * pick.length)] || L.cases[0];
  }

  function statsBlock() {
    const r = results(), att = Object.keys(r).filter(k => L.caseById[k]), solved = att.filter(k => r[k].best);
    const avg = solved.length ? (solved.reduce((a, k) => a + r[k].best, 0) / solved.length).toFixed(1) : '–';
    const firstTime = solved.filter(k => r[k].best === 1).length;
    return { att, solved, avg, firstTime };
  }

  function renderLanding(main) {
    const s = statsBlock();
    main.innerHTML = h`
      <section class="wrap dx view">
        <div class="dx-landing">
          <div class="dx-hero">
            <h1>Guess the diagnosis</h1>
            <p>You’re the doctor. A patient arrives with their observations and a reason for admission. Each time you pass, you get another clue, and the clues get more telling as you go.</p>
            <div class="btns">
              <a class="btn btn-accent" href="#/dx/next">${icon.play}See the next patient</a>
              <a class="btn btn-ghost" href="#/dx/map">${icon.map}Heat map</a>
            </div>
            <ol class="how">
              <li>Read the reason for admission and the observations. Flagged numbers are outside the normal range.</li>
              <li>Type a diagnosis. Suggestions appear as you type, most likely first. Guess as many times as you like.</li>
              <li>Pass to reveal the next clue. A miss in the right body system is marked as close.</li>
              <li>Once it’s solved or revealed, write your treatment plan and compare it with the model answer, then read the full write-up.</li>
            </ol>
          </div>
          <div class="panel">
            <h2>Your record</h2>
            <p class="panel-sub">${L.cases.length} patients, each one replayable from the heat map.</p>
            <div class="stat-row">
              <div class="stat"><b>${s.solved.length}</b><span>solved</span></div>
              <div class="stat"><b>${s.firstTime}</b><span>first guess</span></div>
              <div class="stat"><b>${s.avg}</b><span>average guesses</span></div>
            </div>
            <div class="mini-map">${L.cases.map(c => `<i class="${L.heatClass(c.id)}"></i>`).join('')}</div>
          </div>
        </div>
      </section>`;
  }

  /* ---------- case ---------- */
  function renderCase(main, c) {
    const st = { stage: 0, guesses: [], done: false, solved: false };
    const pt = c.pt, v = pt.v, flags = L.vitalFlags(pt), nw = news2(pt);
    const sat = spo2(v.SPO2);
    const prev = results()[c.id];
    const AV = { A: 'Alert', C: 'New confusion', V: 'Responds to voice', P: 'Responds to pain', U: 'Unresponsive' };
    const vital = (k, label, val, unit = '') => val ? `<div class="vital ${flags[k] || ''}"><span>${label}</span><b>${esc(val)}<small>${unit}</small></b></div>` : '';
    const initials = pt.name.split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('');
    const ageTxt = /[a-z]/i.test(pt.age) ? pt.age : pt.age + ' years';
    main.innerHTML = h`
      <section class="wrap dx view">
        <div class="case">
          <div>
            <article class="chart">
              <header class="chart-head">
                <div class="pt-avatar">${esc(initials)}</div>
                <div><div class="chart-name">${esc(pt.name)}</div><div class="chart-sub">${esc(ageTxt)}, ${pt.sex === 'F' ? 'female' : 'male'}</div></div>
                ${nw ? `<div class="news ${nw.cls}"><b>${nw.s}</b><span>NEWS2, ${nw.risk.toLowerCase()} risk</span></div>` : `<div class="news"><span>Paediatric observations,<br>NEWS2 not used</span></div>`}
              </header>
              <div class="monitor">
                ${vital('HR', 'Heart rate', v.HR, ' bpm')}
                ${vital('BP', 'Blood pressure', v.BP, ' mmHg')}
                ${vital('RR', 'Resp. rate', v.RR, ' /min')}
                ${sat ? vital('SPO2', 'SpO₂', sat.val, '% ' + (sat.note || '')) : ''}
                ${vital('T', 'Temperature', v.T, ' °C')}
                ${v.AVPU ? vital('AVPU', 'ACVPU', AV[v.AVPU[0].toUpperCase()] || v.AVPU) : ''}
                ${vital('BM', 'Glucose', v.BM, ' mmol/L')}
              </div>
              <div class="chart-body">
                <p class="reason-k">Reason for admission</p>
                <p class="reason">${L.gl(c.reason)}</p>
                <ol class="clues" id="clues"></ol>
                <div class="guess-zone" id="gz">
                  <div class="guess-row">
                    <label class="field">${icon.search}<span class="vh">Your diagnosis</span><input id="gIn" type="text" placeholder="Type a diagnosis" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="ac"></label>
                    <button class="btn btn-primary" type="button" id="gBtn">Guess</button>
                  </div>
                  <div class="ac" id="ac" role="listbox" hidden></div>
                  <div class="guesses" id="gList"></div>
                  <p class="guess-msg" id="gMsg" aria-live="polite"></p>
                  <div class="dx-actions"><button class="btn btn-ghost" type="button" id="pass"></button></div>
                </div>
                <div id="reveal"></div>
              </div>
            </article>
          </div>
          <aside>
            <div class="side-card"><h3>Clues</h3><ol class="stages" id="stages"></ol></div>
            <div class="side-card">
              <h3>This patient</h3>
              <div class="score-line"><span>Guesses so far</span><b id="gCount">0</b></div>
              <div class="score-line"><span>Your best</span><b>${prev && prev.best ? prev.best + (prev.best === 1 ? ' guess' : ' guesses') : prev ? 'Not solved yet' : 'First visit'}</b></div>
              <div class="score-line"><span>Difficulty</span><b>${['', 'Foundation', 'Core', 'Stretch'][c.diff] || 'Core'}</b></div>
            </div>
            <div class="side-card" style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="btn btn-ghost btn-sm" href="#/dx/map">${icon.map}Heat map</a>
              <button class="btn btn-quiet btn-sm" type="button" id="skip">Different patient</button>
            </div>
          </aside>
        </div>
      </section>`;

    const inp = $('#gIn', main), ac = $('#ac', main), msg = $('#gMsg', main);
    let acItems = [], acSel = -1;

    function drawClues(fresh) {
      $('#clues', main).innerHTML = c.clues.slice(0, st.stage + 1).map((t, i) => `<li class="clue${fresh && i === st.stage && i > 0 ? ' new' : ''}"><i>${i + 1}</i><p>${L.gl(t)}</p></li>`).join('');
      $('#stages', main).innerHTML = c.clues.map((_, i) => `<li class="${i < st.stage ? 'done' : i === st.stage ? 'cur' : ''}"><i></i>Clue ${i + 1}${i === st.stage && !st.done ? ' (current)' : ''}</li>`).join('');
      const last = st.stage >= c.clues.length - 1;
      $('#pass', main).innerHTML = last ? 'Reveal the diagnosis' : `Pass for clue ${st.stage + 2}`;
    }
    function drawGuesses() {
      $('#gList', main).innerHTML = st.guesses.map(g => `<span class="guess ${g.ok ? 'ok' : g.warm ? 'warm' : ''}">${g.ok ? '✓' : '✕'} ${esc(L.cond[g.id].name)}${g.warm && !g.ok ? ' <small>close</small>' : ''}</span>`).join('');
      $('#gCount', main).textContent = st.guesses.length;
    }
    function showAc() {
      const q = inp.value;
      acItems = suggest(q); acSel = acItems.length ? 0 : -1;
      if (!q.trim()) { ac.hidden = true; inp.setAttribute('aria-expanded', 'false'); return; }
      ac.innerHTML = acItems.length ? acItems.map((s, i) => `<button type="button" class="ac-item" role="option" data-i="${i}" aria-selected="${i === acSel}"><span>${markMatch(s.c.name, q)}${s.via ? ` <small>(${markMatch(s.via, q)})</small>` : ''}</span><small>${esc(L.sysName(s.c.sys))}</small></button>`).join('')
        : '<div class="ac-empty">No condition by that name. Try a different spelling or a broader term.</div>';
      ac.hidden = false; inp.setAttribute('aria-expanded', 'true');
    }
    function markAc() { $$('.ac-item', ac).forEach((b, i) => b.setAttribute('aria-selected', i === acSel)); const el = $('.ac-item[aria-selected="true"]', ac); if (el) el.scrollIntoView({ block: 'nearest' }); }
    function submit(cond) {
      if (st.done) return;
      if (!cond) {
        const q = norm(inp.value);
        if (!q) return;
        cond = L.condList.find(x => norm(x.name) === q || x.aka.some(a => norm(a) === q)) || (acSel >= 0 && acItems[acSel] ? acItems[acSel].c : null);
        if (!cond) { msg.textContent = 'Pick a condition from the list so it can be checked.'; return; }
      }
      ac.hidden = true; inp.value = '';
      if (st.guesses.some(g => g.id === cond.id)) { msg.textContent = 'You’ve already tried ' + cond.name + '.'; return; }
      const ok = c.ans.includes(cond.id);
      const ansSys = c.ans.map(a => (L.cond[a] || {}).sys);
      const warm = !ok && ansSys.includes(cond.sys);
      st.guesses.push({ id: cond.id, ok, warm });
      drawGuesses();
      if (ok) { st.solved = true; finish(); }
      else msg.textContent = warm ? 'Not quite, but you’re in the right body system.' : 'Not this one. Guess again or pass for another clue.';
      inp.focus();
    }
    function pass() {
      if (st.done) return;
      if (st.stage < c.clues.length - 1) { st.stage++; msg.textContent = ''; drawClues(true); }
      else { st.solved = false; finish(); }
    }
    function finish() {
      st.done = true;
      record(c.id, st.solved, st.guesses.length, st.stage + 1);
      $('#gz', main).style.display = 'none';
      // show all clues for review
      const shown = st.stage; st.stage = c.clues.length - 1; drawClues(false); st.stage = shown;
      $$('#stages li', main).forEach((li, i) => { li.className = i <= shown ? 'done' : ''; });
      const cond = L.cond[c.ans[0]];
      const n = st.guesses.length;
      $('#reveal', main).innerHTML = h`
        <section class="reveal ${st.solved ? 'win' : ''}">
          <p class="reveal-k">${st.solved ? `Correct, in ${n} ${n === 1 ? 'guess' : 'guesses'} on clue ${shown + 1}` : 'The diagnosis was'}</p>
          <h2>${esc(cond ? cond.name : c.ans[0])}</h2>
          <div id="planZone">
            <p style="margin-top:16px;font-size:15.5px" class="muted">Now plan the management. What would you do for this patient?</p>
            <textarea id="planIn" placeholder="For example: assess with ABCDE, give oxygen if hypoxic, start IV antibiotics within an hour…"></textarea>
            <div class="dx-actions"><button class="btn btn-primary" type="button" id="planBtn">Compare with the model plan</button><button class="btn btn-quiet" type="button" id="planSkip">Just show me</button></div>
          </div>
        </section>`;
      $('#reveal', main).scrollIntoView({ behavior: L.u.reduced() ? 'auto' : 'smooth', block: 'start' });
      $('#planIn', main).focus({ preventScroll: true });
    }
    function scorePlan(text) {
      const t = ' ' + norm(text) + ' ';
      return c.plan.map(p => ({ ...p, hit: !!text && p.kws.some(k => t.includes(' ' + k) || t.includes(k)) }));
    }
    function showPlan(text) {
      const cond = L.cond[c.ans[0]];
      const items = scorePlan(text), hits = items.filter(i => i.hit).length;
      const mode = L.store.get('condMode', 'full');
      $('#planZone', main).innerHTML = h`
        ${text ? `<p class="plan-score">You covered ${hits} of ${items.length} key steps.</p>` : '<p class="plan-score">The model plan</p>'}
        <ul class="plan">${items.map(i => `<li class="${i.hit ? 'hit' : ''}"><span>${L.gl(i.text)}</span></li>`).join('')}</ul>
        ${c.learn ? `<div class="learn"><b>Learning point</b>${L.gl(c.learn)}</div>` : ''}
        ${cond ? h`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:30px;flex-wrap:wrap">
            <h3 style="font:500 24px/1.2 var(--f-serif)">About ${esc(cond.name.toLowerCase().startsWith('the ') ? cond.name : cond.name)}</h3>
            <div class="seg" role="group" aria-label="Detail level"><button type="button" data-wm="summary" aria-pressed="${mode === 'summary'}">Summary</button><button type="button" data-wm="full" aria-pressed="${mode === 'full'}">Full detail</button></div>
          </div>
          <p class="c-sum" style="font-size:19px">${L.gl(cond.sum, { skip: cond.name })}</p>
          <div id="wu">${L.condSections(cond, mode, cond.name)}</div>` : ''}
        <div class="dx-actions" style="margin-top:28px">
          <a class="btn btn-accent" href="#/dx/case/${nextCase(c.id).id}">${icon.play}Next patient</a>
          <a class="btn btn-ghost" href="#/dx/map">${icon.map}Heat map</a>
          <button class="btn btn-quiet" type="button" id="replay">Replay this patient</button>
        </div>`;
    }

    drawClues(false); drawGuesses();
    inp.addEventListener('input', showAc);
    inp.addEventListener('focus', () => { if (inp.value.trim()) showAc(); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && !ac.hidden) { e.preventDefault(); acSel = Math.min(acItems.length - 1, acSel + 1); markAc(); }
      else if (e.key === 'ArrowUp' && !ac.hidden) { e.preventDefault(); acSel = Math.max(0, acSel - 1); markAc(); }
      else if (e.key === 'Enter') { e.preventDefault(); submit(!ac.hidden && acSel >= 0 && acItems[acSel] ? acItems[acSel].c : null); }
      else if (e.key === 'Escape') { ac.hidden = true; }
    });
    ac.addEventListener('mousedown', e => e.preventDefault());
    ac.addEventListener('click', e => { const b = e.target.closest('.ac-item'); if (b) submit(acItems[+b.dataset.i].c); });
    document.addEventListener('click', function off(e) { if (!main.contains(ac)) return document.removeEventListener('click', off); if (!e.target.closest('#gz')) ac.hidden = true; });
    $('#gBtn', main).addEventListener('click', () => submit(null));
    $('#pass', main).addEventListener('click', pass);
    $('#skip', main).addEventListener('click', () => { location.hash = '#/dx/case/' + nextCase(c.id).id; });
    main.addEventListener('click', e => {
      if (e.target.closest('#planBtn')) showPlan($('#planIn', main).value.trim());
      else if (e.target.closest('#planSkip')) showPlan('');
      else if (e.target.closest('#replay')) L.route(true);
      const wm = e.target.closest('[data-wm]');
      if (wm) { L.store.set('condMode', wm.dataset.wm); $$('[data-wm]', main).forEach(b => b.setAttribute('aria-pressed', b === wm)); $('#wu', main).innerHTML = L.condSections(L.cond[c.ans[0]], wm.dataset.wm, L.cond[c.ans[0]].name); }
    });
    setTimeout(() => inp.focus({ preventScroll: true }), 300);
  }

  /* ---------- heat map ---------- */
  function renderMap(main) {
    let spoil = L.store.get('spoilerFree', true);
    const s = statsBlock();
    const groups = {};
    for (const c of L.cases) (groups[answerSys(c)] = groups[answerSys(c)] || []).push(c);
    const sysOrder = Object.keys(groups).sort((a, b) => L.sysName(a).localeCompare(L.sysName(b)));
    const legend = [['hm1', '1 guess'], ['hm2', '2'], ['hm3', '3'], ['hm4', '4–5'], ['hm5', '6–8'], ['hm6', '9+'], ['hm-grey', 'Never solved'], ['hm-none', 'Not attempted']];
    main.innerHTML = h`
      <section class="wrap dx view">
        <header class="page-head" style="padding-top:8px">
          <h1>Heat map</h1>
          <p>Every patient in the game, grouped by body system. Colour shows your best result. Hover for details, click to load the patient.</p>
        </header>
        <div class="toolbar">
          <div class="stat-row" style="margin:0">
            <div class="stat"><b>${s.solved.length}<span style="font-size:18px;color:var(--ink-3)">/${L.cases.length}</span></b><span>solved</span></div>
            <div class="stat"><b>${s.avg}</b><span>average guesses</span></div>
          </div>
          <span style="margin-left:auto;display:flex;gap:8px;align-items:center">
            <button class="chip" type="button" id="spoil" aria-pressed="${spoil}">Hide names I haven’t seen</button>
            <a class="btn btn-accent btn-sm" href="#/dx/next">${icon.play}Next patient</a>
          </span>
        </div>
        <div class="map-legend">${legend.map(([c, l]) => `<span><i class="${c}"></i>${l}</span>`).join('')}</div>
        <div id="mapBody"></div>
      </section>`;
    const draw = () => {
      const r = results();
      $('#mapBody', main).innerHTML = sysOrder.map(sys => h`
        <section class="map-sys">
          <h3>${esc(L.sysName(sys))}<small>${groups[sys].filter(c => r[c.id] && r[c.id].best).length} of ${groups[sys].length} solved</small></h3>
          <div class="map-grid">${groups[sys].sort((a, b) => answerName(a).localeCompare(answerName(b))).map(c => {
            const o = r[c.id], cls = L.heatClass(c.id);
            const status = !o ? 'Not attempted' : o.best ? `${o.best} ${o.best === 1 ? 'guess' : 'guesses'}` : 'Not solved';
            const hide = spoil && !o;
            return `<a class="cell ${cls}${hide ? ' spoil' : ''}" href="#/dx/case/${c.id}" data-case="${c.id}"><span class="nm">${esc(hide ? 'Hidden patient' : answerName(c))}</span><small>${status}</small></a>`;
          }).join('')}</div>
        </section>`).join('');
    };
    draw();
    $('#spoil', main).addEventListener('click', e => { spoil = !spoil; L.store.set('spoilerFree', spoil); e.currentTarget.setAttribute('aria-pressed', spoil); draw(); });
    const body = $('#mapBody', main);
    body.addEventListener('pointermove', e => {
      const cell = e.target.closest('[data-case]'); if (!cell) return L.tip(null);
      const c = L.caseById[cell.dataset.case], o = results()[c.id];
      const nm = spoil && !o ? 'Hidden patient' : answerName(c);
      const line = !o ? 'Not attempted yet' : o.best ? `Best: ${o.best} ${o.best === 1 ? 'guess' : 'guesses'}${o.tries > 1 ? `, played ${o.tries} times` : ''}` : `Not solved yet, played ${o.tries} ${o.tries === 1 ? 'time' : 'times'}`;
      const r = cell.getBoundingClientRect();
      L.tip(`${esc(nm)}<small>${line}. ${esc(c.pt.name)}, ${esc(c.pt.age)}</small>`, r.left + r.width / 2, r.top);
    });
    body.addEventListener('pointerleave', () => L.tip(null));
  }
})();
