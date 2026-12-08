/* Lumen views: Today, Index (What's hot, Explore the body, Fun facts, Glossary) */
(() => {
  'use strict';
  const L = window.L, { $, $$, esc, norm, h, fmtN, shuffle, icon } = L.u;

  const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  const dateKey = d => { const m = /([A-Za-z]{3})[a-z]*\s+(\d{4})/.exec(d || ''); return m ? (+m[2]) * 100 + (MONTHS[m[1].toLowerCase()] || 0) : (/ongoing/i.test(d) ? 202600 : 0); };
  const longDate = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const initials = n => n.split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('');

  /* ===================== TODAY ===================== */
  let dayOffset = 0;
  L.views.today = {
    render(main) {
      const today = L.dayIndex();
      if (dayOffset > 0) dayOffset = 0;
      const n = today + dayOffset;
      const it = L.dailyItem(n);
      const d = new Date(); d.setDate(d.getDate() + dayOffset);
      main.innerHTML = h`
      <section class="today wrap view">
        <div class="today-head">
          <p class="today-date">${longDate(d)}${dayOffset ? '' : ''}</p>
          <p class="today-count">Fact ${fmtN(n + 1)} of ${fmtN(L.pool.length)}</p>
        </div>
        <article class="daily" id="daily">${dailyCard(it, n)}</article>
        <div class="today-grid">
          ${patientTeaser(today)}
          ${wardPanel()}
        </div>
        <div class="browse">
          <h2>Browse the index</h2>
          <div class="browse-list">
            <a class="browse-item" href="#/index/hot"><span class="tag tag-hot">What’s hot</span><b>What medicine is arguing about</b><p>News, policy, ethics and research with the points an interviewer will expect.</p><span class="browse-n">${L.hot.length} briefings</span></a>
            <a class="browse-item" href="#/body"><span class="tag tag-body">Explore the body</span><b>An atlas you can step inside</b><p>System diagrams, drill-down anatomy and every condition linked to where it happens.</p><span class="browse-n">${L.systems.length} systems, ${L.condList.length} conditions</span></a>
            <a class="browse-item" href="#/index/fun"><span class="tag tag-fun">Fun facts</span><b>The surprising side of medicine</b><p>History, records, myths and the odd things bodies do.</p><span class="browse-n">${L.facts.length} facts</span></a>
          </div>
        </div>
      </section>`;
      afterDaily(it);
      $('.today', main).addEventListener('click', e => {
        const b = e.target.closest('[data-day]');
        if (b) { dayOffset += +b.dataset.day; const nn = today + dayOffset; const item = L.dailyItem(nn); const dd = new Date(); dd.setDate(dd.getDate() + dayOffset);
          $('.today-date', main).textContent = longDate(dd); $('.today-count', main).textContent = 'Fact ' + fmtN(nn + 1) + ' of ' + fmtN(L.pool.length);
          const card = $('#daily', main); card.innerHTML = dailyCard(item, nn); afterDaily(item); return; }
        const c = e.target.closest('[data-cond]'); if (c) L.openCondition(c.dataset.cond);
      });
    }
  };

  function dailyCard(it, n) {
    const today = L.dayIndex();
    const nav = `<span class="daily-nav">
      <button class="icon-btn" data-day="-1" aria-label="Previous day's fact" ${n <= 0 ? 'disabled' : ''}>${icon.left}</button>
      <button class="icon-btn" data-day="1" aria-label="Next day's fact" ${n >= today ? 'disabled' : ''}>${icon.right}</button></span>`;
    let tags = '', title = '', text = '', act = '', lens = '', long = false;
    const r = it.ref;
    const bmKind = { fun: 'fact', hot: 'hot', struct: 'struct', cond: 'cond' }[it.kind];
    if (it.kind === 'fun') {
      tags = `<span class="tag tag-fun">Fun fact</span><span class="tag plain">${esc(L.factCats[r.cat])}</span>`;
      title = L.gl(r.text); long = r.text.length > 120;
      act = `<a class="btn btn-primary" href="#/index/fun?cat=${r.cat}">More ${esc(L.factCats[r.cat].toLowerCase())}</a>`;
      lens = `<div class="lens-num">${n + 1}</div><p class="lens-cap">${esc(L.factCats[r.cat])}</p>`;
    } else if (it.kind === 'hot') {
      tags = `<span class="tag tag-hot">What’s hot</span><span class="tag plain">${esc(L.hotTags[r.tag] || r.tag)}</span>`;
      title = esc(r.title); text = L.gl(r.sum);
      act = `<a class="btn btn-primary" href="#/index/hot?open=${r.id}">Read the briefing</a>`;
      lens = `<div class="lens-num" style="font-size:72px">${esc((r.date || '').replace(/\s+\d{4}$/, '') || 'Now')}</div><p class="lens-cap">${esc(r.status || L.hotTags[r.tag] || '')}</p>`;
    } else if (it.kind === 'struct') {
      const sc = L.homeScene(r.id);
      tags = `<span class="tag tag-body">Explore the body</span><span class="tag plain">${esc(r.kind)}</span>`;
      title = esc(r.name); text = L.gl(r.desc, { skip: r.name });
      act = `<a class="btn btn-primary" href="#/body/${sc}/${r.id}">${icon.body}Open in the body</a>`;
      lens = `<div class="lens-art" data-scene="${sc}" data-part="${r.id}"></div>`;
    } else {
      tags = `<span class="tag tag-body">Explore the body</span><span class="tag plain">${esc(L.sysName(r.sys))}</span>`;
      title = esc(r.name); text = L.gl(r.sum, { skip: r.name });
      act = `<button class="btn btn-primary" type="button" data-cond="${r.id}">Read the write-up</button>`;
      const site = r.at.find(a => L.structScenes[a]);
      lens = site ? `<div class="lens-art" data-scene="${L.homeScene(site)}" data-part="${site}"></div>` : `<div class="lens-num">${n + 1}</div><p class="lens-cap">${esc(L.sysName(r.sys))}</p>`;
    }
    return h`
      <div>
        <div class="daily-meta">${tags}</div>
        <h1 class="daily-title${long ? ' long' : ''}">${title}</h1>
        ${text ? `<p class="daily-text">${text}</p>` : ''}
        <div class="daily-actions">${act}${L.bmBtn(bmKind, r.id)}${nav}</div>
      </div>
      <div class="lens-col">
        <div class="lens iris-open" aria-hidden="true">${lens}</div>
        <div class="lens-ctrl" hidden></div>
      </div>`;
  }
  function afterDaily() {
    const el = $('#daily .lens-art');
    if (el && L.mountLens) L.mountLens($('#daily .lens'), $('#daily .lens-ctrl'), el.dataset.scene, el.dataset.part);
  }

  function caseOfDay(n) {
    if (!L.cases.length) return null;
    const order = shuffle(L.cases, 77);
    return order[((n % order.length) + order.length) % order.length];
  }
  function patientTeaser(n) {
    const c = caseOfDay(n);
    if (!c) return '';
    const v = c.pt.v, flags = L.vitalFlags ? L.vitalFlags(c.pt) : {};
    const chip = (k, label, val) => val ? `<span class="${flags[k] ? 'hi' : ''}">${label} ${esc(val)}</span>` : '';
    return h`
      <div class="panel patient-teaser">
        <div><h2>Today’s patient</h2><p class="panel-sub">Work out the diagnosis in as few guesses as you can.</p></div>
        <div class="pt-row"><div class="pt-avatar">${esc(initials(c.pt.name))}</div><div><b>${esc(c.pt.name)}</b><div class="faint" style="font-size:14px">${esc(c.pt.age)}${/[a-z]/i.test(c.pt.age) ? '' : ' years'}, ${c.pt.sex === 'F' ? 'female' : 'male'}</div></div></div>
        <p class="pt-complaint">${esc(c.reason)}</p>
        <div class="vitals-mini">${chip('HR', 'HR', v.HR)}${chip('BP', 'BP', v.BP)}${chip('RR', 'RR', v.RR)}${chip('SPO2', 'SpO₂', v.SPO2 ? v.SPO2.split(' ')[0] + '%' : '')}${chip('T', 'Temp', v.T ? v.T + '°C' : '')}</div>
        <div><a class="btn btn-accent" href="#/dx/case/${c.id}">${icon.play}See the patient</a></div>
      </div>`;
  }
  function wardPanel() {
    const res = L.store.get('dx', {});
    const att = Object.keys(res).filter(k => L.caseById[k]);
    const solved = att.filter(k => res[k].best);
    const avg = solved.length ? (solved.reduce((a, k) => a + res[k].best, 0) / solved.length).toFixed(1) : '–';
    const cells = L.cases.map(c => `<i class="${L.heatClass ? L.heatClass(c.id) : ''}" style="${L.heatStyle ? L.heatStyle(c.id) : ''}"></i>`).join('');
    return h`
      <div class="panel">
        <h2>Your ward round</h2>
        <p class="panel-sub">Every patient in Guess the Diagnosis, coloured by how quickly you solved them.</p>
        <div class="stat-row">
          <div class="stat"><b>${solved.length}</b><span>solved of ${L.cases.length}</span></div>
          <div class="stat"><b>${att.length}</b><span>seen</span></div>
          <div class="stat"><b>${avg}</b><span>average guesses</span></div>
        </div>
        <div class="mini-map">${cells}</div>
        <div style="margin-top:18px"><a class="btn btn-ghost btn-sm" href="#/dx/map">${icon.map}Open the heat map</a></div>
        ${L.diveRank ? (() => { const r = L.diveRank(); return `<a class="ward-dive" href="#/dive"><span>Dive grade</span><b>${esc(r.name)}</b><small>${fmtN(r.points)} points</small></a>`; })() : ''}
      </div>`;
  }

  /* ===================== INDEX ===================== */
  const TABS = [['hot', 'What’s hot'], ['body', 'Explore the body'], ['fun', 'Fun facts'], ['glossary', 'Glossary'], ['saved', 'Bookmarks']];
  L.views.index = {
    render(main, parts, q) {
      const tab = TABS.some(t => t[0] === parts[1]) ? parts[1] : 'hot';
      const counts = { hot: L.hot.length, body: L.condList.length, fun: L.facts.length, glossary: L.glossList.length, saved: L.bm.count() };
      main.innerHTML = h`
        <section class="wrap view">
          <header class="page-head">
            <h1>Index</h1>
            <p>Every briefing, condition, structure and fact on Lumen. Underlined words explain themselves when you hover or press and hold.</p>
            <nav class="tabs" aria-label="Index sections">
              ${TABS.map(([id, label]) => `<a href="#/index/${id}" ${id === tab ? 'aria-current="page"' : ''}>${label}<span class="n${id === 'saved' ? ' bm-n' : ''}">${fmtN(counts[id])}</span></a>`).join('')}
            </nav>
          </header>
          <div class="ix" id="ix"></div>
        </section>`;
      ({ hot: renderHot, body: renderBody, fun: renderFun, glossary: renderGloss, saved: renderSaved })[tab]($('#ix', main), q);
    },
    update() { return false; }
  };

  function toolbar(placeholder, value, extra = '') {
    return `<div class="toolbar"><label class="field">${icon.search}<span class="vh">Filter</span><input type="search" class="ix-q" placeholder="${placeholder}" value="${esc(value || '')}" autocomplete="off"></label>${extra}<span class="result-n" aria-live="polite"></span></div>`;
  }
  function wireFilter(root, fn) {
    let t; const inp = $('.ix-q', root);
    inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(fn, 90); });
    return inp;
  }

  /* --- What's hot --- */
  function renderHot(root, q) {
    let tag = q.tag || 'all';
    const tags = Object.keys(L.hotTags).filter(t => L.hot.some(x => x.tag === t));
    const sorted = L.hot.slice().sort((a, b) => dateKey(b.date) - dateKey(a.date));
    root.innerHTML = toolbar('Filter briefings', q.q) +
      `<div class="chips" role="group" aria-label="Topic">${[['all', 'All']].concat(tags.map(t => [t, L.hotTags[t]])).map(([id, l]) =>
        `<button class="chip" data-tag="${id}" aria-pressed="${id === tag}">${esc(l)}<span class="n">${id === 'all' ? L.hot.length : L.hot.filter(x => x.tag === id).length}</span></button>`).join('')}</div>
      <div class="index-body"><div class="ledger" id="ledger"></div></div>`;
    const inp = wireFilter(root, draw);
    function draw() {
      const s = norm(inp.value);
      const list = sorted.filter(x => (tag === 'all' || x.tag === tag) && (!s || norm(x.title + ' ' + x.sum + ' ' + x.bullets.join(' ') + ' ' + (x.angle || '')).includes(s)));
      $('.result-n', root).textContent = list.length + ' of ' + L.hot.length;
      $('#ledger', root).innerHTML = list.length ? list.map(x => h`
        <article class="hot-row${x.id === q.open ? ' open' : ''}" id="hot-${x.id}">
          <div class="hot-when"><time>${esc(x.date)}</time>${L.bmBtn('hot', x.id, x.title)}<span class="tag tag-hot plain">${esc(L.hotTags[x.tag] || x.tag)}</span>${x.status ? `<span class="faint">${esc(x.status)}</span>` : ''}</div>
          <div>
            <h2 class="hot-title">${esc(x.title)}</h2>
            <p class="hot-sum">${L.gl(x.sum)}</p>
            <div class="hot-more"><div>
              ${x.bullets.length ? `<ul class="hot-points">${x.bullets.map(b => `<li>${L.gl(b)}</li>`).join('')}</ul>` : ''}
              ${x.angle ? `<div class="angle"><b>Interview angle</b><p>${L.gl(x.angle)}</p></div>` : ''}
            </div></div>
            <button class="toggle-more" type="button" aria-expanded="${x.id === q.open}">${x.id === q.open ? 'Hide' : 'Key facts and interview angle'} ${icon.chev}</button>
          </div>
        </article>`).join('') : '<div class="empty"><strong>No briefings match</strong>Clear the filter or pick another topic.</div>';
    }
    draw();
    root.addEventListener('click', e => {
      const c = e.target.closest('[data-tag]');
      if (c) { tag = c.dataset.tag; $$('[data-tag]', root).forEach(b => b.setAttribute('aria-pressed', b === c)); draw(); return; }
      const t = e.target.closest('.toggle-more');
      if (t) { const row = t.closest('.hot-row'); const open = row.classList.toggle('open'); t.setAttribute('aria-expanded', open); t.firstChild.textContent = open ? 'Hide ' : 'Key facts and interview angle '; }
    });
    if (q.open) setTimeout(() => { const el = document.getElementById('hot-' + q.open); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 80);
  }

  /* --- Explore the body: conditions A–Z and anatomy --- */
  function renderBody(root, q) {
    let sub = q.sub === 'anatomy' ? 'anatomy' : 'conditions';
    let sys = q.sys || 'all';
    const sysIds = [...new Set(L.condList.map(c => c.sys))].sort((a, b) => L.sysName(a).localeCompare(L.sysName(b)));
    root.innerHTML = h`
      <div class="toolbar" style="padding-bottom:0">
        <div class="seg" role="group" aria-label="Show"><button type="button" data-sub="conditions" aria-pressed="${sub === 'conditions'}">Conditions</button><button type="button" data-sub="anatomy" aria-pressed="${sub === 'anatomy'}">Anatomy</button></div>
        <a class="btn btn-ghost btn-sm" href="#/body">${icon.body}Open the body atlas</a>
      </div>
      ${toolbar('Filter by name, symptom or treatment', q.q)}
      <div class="chips" id="sysChips"></div>
      <div class="index-body" id="bodyList"></div>`;
    const inp = wireFilter(root, draw);
    function chips() {
      if (sub !== 'conditions') { $('#sysChips', root).innerHTML = ''; return; }
      $('#sysChips', root).innerHTML = [['all', 'All systems', L.condList.length]].concat(sysIds.map(s => [s, L.sysName(s), L.condList.filter(c => c.sys === s).length]))
        .map(([id, l, n]) => `<button class="chip" data-sys="${id}" aria-pressed="${id === sys}">${esc(l)}<span class="n">${n}</span></button>`).join('');
    }
    function draw() {
      const s = norm(inp.value);
      const out = $('#bodyList', root);
      if (sub === 'conditions') {
        const list = L.condList.filter(c => (sys === 'all' || c.sys === sys) && (!s || norm([c.name, c.aka.join(' '), c.sum, c.sx, c.tx].join(' ')).includes(s)));
        $('.result-n', root).textContent = list.length + ' of ' + L.condList.length;
        if (!list.length) { out.innerHTML = '<div class="empty"><strong>No conditions match</strong>Try a symptom, organ or drug name instead.</div>'; return; }
        const byL = {};
        for (const c of list) { const k = /[a-z]/i.test(c.name[0]) ? c.name[0].toUpperCase() : '#'; (byL[k] = byL[k] || []).push(c); }
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        out.innerHTML = `<div class="az-wrap"><nav class="az-rail" aria-label="Jump to letter">${letters.map(l => `<a href="#az-${l}" class="${byL[l] ? '' : 'off'}" data-az="${l}">${l}</a>`).join('')}</nav><div>` +
          Object.keys(byL).sort().map(k => `<h3 class="az-letter" id="az-${k}">${k}</h3>` + byL[k].map(c =>
            `<div class="cond-row"><button type="button" class="cond-main" data-cond="${c.id}"><span><b>${esc(c.name)}</b>${c.aka.length ? `<span class="alias">${esc(c.aka.slice(0, 2).join(', '))}</span>` : ''}<p>${esc(c.sum)}</p></span><span class="sys">${esc(L.sysName(c.sys))}<br><span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= c.f ? 'on' : ''}"></i>`).join('')}</span></span></button>${L.bmBtn('cond', c.id, c.name)}</div>`).join('')).join('') + '</div></div>';
      } else {
        const list = Object.values(L.struct).filter(st => L.structScenes[st.id] && (!s || norm(st.name + ' ' + st.desc).includes(s))).sort((a, b) => a.name.localeCompare(b.name));
        $('.result-n', root).textContent = list.length + ' structures';
        out.innerHTML = list.length ? `<div class="gloss">${list.map(st => `<div class="gloss-item">${L.bmBtn('struct', st.id, st.name)}<b>${esc(st.name)}</b><span class="k">${esc(st.kind)}</span><p>${L.gl(st.desc, { skip: st.name })}</p><a href="#/body/${L.homeScene(st.id)}/${st.id}">Open in the body</a></div>`).join('')}</div>` : '<div class="empty"><strong>No structures match</strong>Try an organ, vessel or cell type.</div>';
      }
    }
    chips(); draw();
    root.addEventListener('click', e => {
      const sb = e.target.closest('[data-sub]'); if (sb) { sub = sb.dataset.sub; $$('[data-sub]', root).forEach(b => b.setAttribute('aria-pressed', b === sb)); chips(); draw(); return; }
      const c = e.target.closest('[data-sys]'); if (c) { sys = c.dataset.sys; $$('[data-sys]', root).forEach(b => b.setAttribute('aria-pressed', b === c)); draw(); return; }
      const az = e.target.closest('[data-az]'); if (az) { e.preventDefault(); const t = document.getElementById('az-' + az.dataset.az); if (t) t.scrollIntoView({ behavior: 'smooth' }); return; }
      const r = e.target.closest('[data-cond]'); if (r) L.openCondition(r.dataset.cond);
    });
  }

  /* --- Fun facts --- */
  function renderFun(root, q) {
    let cat = q.cat && L.factCats[q.cat] ? q.cat : 'all';
    let order = L.facts.slice();
    root.innerHTML = toolbar('Filter facts', q.q, `<button class="btn btn-ghost btn-sm" type="button" id="shuf">${icon.shuffle}Shuffle</button>`) +
      `<div class="chips">${[['all', 'All', L.facts.length]].concat(Object.entries(L.factCats).map(([k, v]) => [k, v, L.facts.filter(f => f.cat === k).length])).filter(x => x[2])
        .map(([id, l, n]) => `<button class="chip" data-cat="${id}" aria-pressed="${id === cat}">${esc(l)}<span class="n">${n}</span></button>`).join('')}</div>
      <div class="index-body" style="padding-top:24px"><div class="facts" id="facts"></div></div>`;
    const inp = wireFilter(root, draw);
    function draw() {
      const s = norm(inp.value);
      const list = order.filter(f => (cat === 'all' || f.cat === cat) && (!s || norm(f.text).includes(s)));
      $('.result-n', root).textContent = list.length + ' of ' + L.facts.length;
      $('#facts', root).innerHTML = list.length ? list.map((f, i) => `<div class="fact${i === 0 && !s ? ' lead' : ''}">${L.bmBtn('fact', f.id)}<span class="fact-cat">${esc(L.factCats[f.cat])}</span><p>${L.gl(f.text)}</p></div>`).join('') : '<div class="empty"><strong>No facts match</strong>Clear the filter to see them all.</div>';
    }
    draw();
    root.addEventListener('click', e => {
      const c = e.target.closest('[data-cat]'); if (c) { cat = c.dataset.cat; $$('[data-cat]', root).forEach(b => b.setAttribute('aria-pressed', b === c)); draw(); return; }
      if (e.target.closest('#shuf')) { order = shuffle(order, Date.now() & 0xffff); draw(); }
    });
  }

  /* --- Bookmarks --- */
  const BM_KINDS = [['all', 'All'], ['cond', 'Conditions'], ['struct', 'Anatomy'], ['hot', 'What’s hot'], ['fact', 'Fun facts'], ['gloss', 'Glossary']];
  function renderSaved(root, q) {
    let kind = BM_KINDS.some(k => k[0] === q.kind) ? q.kind : 'all';
    root.innerHTML = toolbar('Search your bookmarks', q.q) + '<div class="chips" id="bmChips"></div><div class="index-body" style="padding-top:16px"><div class="saved" id="saved"></div></div>';
    const inp = wireFilter(root, draw);
    function items() { const all = L.bm.all(); return Object.keys(all).map(k => Object.assign(L.bmResolve(k) || {}, { t: all[k] })).filter(b => b.title).sort((a, b) => b.t - a.t); }
    function draw() {
      const all = items(), s = norm(inp.value);
      $('#bmChips', root).innerHTML = BM_KINDS.map(([id, l]) => { const n = id === 'all' ? all.length : all.filter(b => b.kind === id).length; return (id === 'all' || n) ? `<button class="chip" data-kind="${id}" aria-pressed="${id === kind}">${l}<span class="n">${n}</span></button>` : ''; }).join('');
      const list = all.filter(b => (kind === 'all' || b.kind === kind) && (!s || norm(b.title + ' ' + b.text + ' ' + b.extra).includes(s)));
      $('.result-n', root).textContent = list.length + ' of ' + all.length;
      if (!all.length) { $('#saved', root).innerHTML = '<div class="empty"><strong>No bookmarks yet</strong>Press the ribbon next to any condition, structure, briefing, fact or glossary word to keep it here.</div>'; return; }
      $('#saved', root).innerHTML = list.length ? list.map(b => h`
        <article class="saved-row" data-key="${esc(b.key)}">
          <div class="saved-main"${b.go ? ' role="button" tabindex="0" data-go' : ''}>
            <span class="tag ${{ cond: 'tag-body', struct: 'tag-body', hot: 'tag-hot', fact: 'tag-fun', gloss: '' }[b.kind]} plain">${esc(b.label)}</span>
            <h3 class="${b.kind === 'fact' ? 'saved-fact' : ''}">${b.kind === 'fact' ? L.gl(b.title) : esc(b.title)}</h3>
            ${b.text ? `<p>${b.kind === 'gloss' ? esc(b.text) : L.gl(b.text, { skip: b.title })}</p>` : `<p class="faint">${esc(b.extra)}</p>`}
          </div>
          ${L.bmBtn(b.kind, b.id, b.title)}
        </article>`).join('') : '<div class="empty"><strong>No bookmarks match</strong>Try another word or clear the filter.</div>';
    }
    draw();
    root.addEventListener('click', e => {
      const c = e.target.closest('[data-kind]'); if (c) { kind = c.dataset.kind; draw(); return; }
      const g = e.target.closest('[data-go]'); if (g && !e.target.closest('.gl')) { const b = L.bmResolve(g.closest('.saved-row').dataset.key); if (b && b.go) b.go(); }
    });
    root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-go]')) e.target.click(); });
    const onBm = () => { if (root.isConnected) setTimeout(draw, 250); else document.removeEventListener('lumen:bm', onBm); };
    document.addEventListener('lumen:bm', onBm);
  }

  /* --- Glossary --- */
  function renderGloss(root, q) {
    root.innerHTML = toolbar('Look up a word', q.q) + '<div class="index-body" style="padding-top:12px"><div class="gl-list" id="glList"></div></div>';
    const inp = wireFilter(root, draw);
    const sorted = L.glossList.slice().sort((a, b) => a.term.localeCompare(b.term));
    function draw() {
      const s = norm(inp.value);
      const list = sorted.filter(g => !s || g.forms.some(f => norm(f).includes(s)) || norm(g.def).includes(s));
      $('.result-n', root).textContent = list.length + ' of ' + L.glossList.length;
      $('#glList', root).innerHTML = list.length ? list.map(g => `<div class="gl-entry">${L.bmBtn('gloss', g.key, g.term)}<b>${esc(g.term)}</b><p>${esc(g.def)}</p>${g.parts ? `<small>${esc(g.parts)}</small>` : ''}</div>`).join('') : '<div class="empty"><strong>Not in the glossary yet</strong>Search the whole site with / instead.</div>';
    }
    draw();
  }
})();
