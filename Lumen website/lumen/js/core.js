/* Lumen core: data parsers, storage, router, shared UI (sheet, search, glossary, toast, theme) */
(() => {
  'use strict';

  const L = window.L = {
    cond: {}, condList: [], struct: {}, scenes: {}, systems: [], sys: {},
    facts: [], hot: [], cases: [], caseById: {}, gloss: {}, glossList: [],
    views: {}, cur: null
  };

  /* ---------- utilities ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const h = (strings, ...vals) => strings.reduce((a, s, i) => a + s + (i < vals.length ? (vals[i] ?? '') : ''), '');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtN = n => n.toLocaleString('en-GB');
  function rng(seed) { // mulberry32
    return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function shuffle(arr, seed) { const a = arr.slice(), r = rng(seed); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const icon = {
    chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    enter: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l11-7z"/></svg>',
    body: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.4"/><path d="M8 10.5c0-1.4 1.6-2.3 4-2.3s4 .9 4 2.3V15h-2.2l-.6 6h-2.4l-.6-6H8z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/></svg>'
  };
  L.u = { $, $$, esc, norm, h, reduced, fmtN, rng, shuffle, icon };

  /* ---------- DSL parsing ---------- */
  function blocks(txt, marker) {
    const out = []; let cur = null;
    for (const raw of String(txt).split('\n')) {
      const line = raw.trim();
      if (!line || line.startsWith('//')) continue;
      if (line.startsWith(marker)) { cur = { head: line.slice(marker.length).trim(), lines: [] }; out.push(cur); }
      else if (cur) cur.lines.push(line);
    }
    return out;
  }
  function fields(lines, map) {
    const o = {}; let last = null;
    for (const l of lines) {
      const m = /^([A-Z0-9]{1,2}):\s?(.*)$/.exec(l);
      if (m && map[m[1]] !== undefined) { last = map[m[1]]; o[last] = o[last] ? o[last] + ' ' + m[2] : m[2]; }
      else if (l.startsWith('- ')) { (o.bullets = o.bullets || []).push(l.slice(2)); last = null; }
      else if (last) o[last] += ' ' + l;
    }
    return o;
  }
  const splitHead = s => s.split('|').map(x => x.trim());

  L.addConditions = txt => {
    for (const b of blocks(txt, '@')) {
      const [id, name, aka, sys, at, f] = splitHead(b.head);
      const d = fields(b.lines, { S: 'sum', D: 'def', C: 'cause', P: 'path', X: 'sx', I: 'ix', T: 'tx', K: 'cx', O: 'px' });
      if (L.cond[id]) { console.warn('[lumen] duplicate condition', id); continue; }
      const c = Object.assign({
        id, name, sys, f: Math.max(1, Math.min(5, +f || 2)),
        aka: aka ? aka.split(';').map(s => s.trim()).filter(Boolean) : [],
        at: at ? at.split(/[\s,]+/).filter(Boolean) : []
      }, d);
      L.cond[id] = c; L.condList.push(c);
    }
  };

  L.addStructures = txt => {
    for (const b of blocks(txt, '#')) {
      const [id, name, kind] = splitHead(b.head);
      const desc = [], clin = [];
      for (const l of b.lines) (l.startsWith('>') ? clin : desc).push(l.replace(/^>\s?/, ''));
      L.struct[id] = { id, name, kind: kind || 'Structure', desc: desc.join(' '), clin: clin.join(' ') };
    }
  };

  L.addScene = o => { L.scenes[o.id] = o; };
  L.addSystem = o => { L.systems.push(o); L.sys[o.id] = o; };

  L.factCats = {
    body: 'The body', brain: 'Brain & senses', microbes: 'Microbes & disease', drugs: 'Drugs & discovery',
    history: 'History of medicine', records: 'Records & rarities', myths: 'Myths, corrected', words: 'Word origins'
  };
  L.addFacts = (cat, txt) => {
    let i = L.facts.filter(f => f.cat === cat).length;
    for (const raw of String(txt).split('\n')) {
      const t = raw.trim();
      if (!t || t.startsWith('//')) continue;
      L.facts.push({ id: cat + '-' + (++i), cat, text: t });
    }
  };

  L.hotTags = {
    nhs: 'NHS & policy', ethics: 'Ethics & law', workforce: 'Workforce & training', public: 'Public health',
    outbreaks: 'Outbreaks', drugs: 'New treatments', research: 'Research', tech: 'Tech & AI'
  };
  L.addHot = txt => {
    for (const b of blocks(txt, '@')) {
      const [id, title, tag, date, status] = splitHead(b.head);
      const d = fields(b.lines, { S: 'sum', A: 'angle' });
      L.hot.push(Object.assign({ id, title, tag, date, status: status || '' , bullets: [] }, d));
    }
  };

  function parsePatient(s) {
    const parts = String(s || '').split(';').map(x => x.trim()).filter(Boolean);
    const [name = 'Patient', age = '', sex = ''] = (parts.shift() || '').split(',').map(x => x.trim());
    const v = {};
    for (const p of parts) { const m = /^(\S+)\s+(.+)$/.exec(p); if (m) v[m[1].toUpperCase()] = m[2].trim(); }
    let years = parseFloat(age);
    if (/month|week|day/i.test(age)) years = (parseFloat(age) || 0) / (/month/i.test(age) ? 12 : /week/i.test(age) ? 52 : 365);
    return { name, age, years: isNaN(years) ? 40 : years, sex, v };
  }
  function parsePlan(s) {
    return String(s || '').split(';').map(x => x.trim()).filter(Boolean).map(item => {
      const m = /\{([^}]*)\}/.exec(item);
      const kws = m ? m[1].split('/').map(k => norm(k)).filter(Boolean) : [];
      return { text: item.replace(/\s*\{[^}]*\}\s*/, ' ').trim(), kws };
    });
  }
  L.addCases = txt => {
    for (const b of blocks(txt, '@')) {
      const [id, ans, diff] = splitHead(b.head);
      const map = { P: 'pt', R: 'reason', T: 'plan', L: 'learn' };
      for (let i = 1; i <= 8; i++) map[String(i)] = 'c' + i;
      const d = fields(b.lines, map);
      const clues = []; for (let i = 1; i <= 8; i++) if (d['c' + i]) clues.push(d['c' + i]);
      const c = { id, ans: ans.split(',').map(s => s.trim()), diff: +diff || 2, pt: parsePatient(d.pt), reason: d.reason || '', clues, plan: parsePlan(d.plan), learn: d.learn || '' };
      L.cases.push(c); L.caseById[id] = c;
    }
  };

  /* dive prompts: "@id | prompt | category" then "tier: answer; alias" lines */
  L.dive = [];
  L.addDive = txt => {
    for (const b of blocks(txt, '@')) {
      const [id, prompt, cat] = splitHead(b.head);
      const answers = [];
      for (const l of b.lines) { const m = /^([1-6]):\s*(.+)$/.exec(l); if (!m) continue; const forms = m[2].split(';').map(x => x.trim()).filter(Boolean); if (forms.length) answers.push({ name: forms[0], forms, tier: +m[1] }); }
      if (answers.length) L.dive.push({ id, prompt, cat, answers });
    }
  };

  /* glossary: "term; alt; alt | definition | word parts" */
  L.addGlossary = txt => {
    for (const raw of String(txt).split('\n')) {
      const line = raw.trim();
      if (!line || line.startsWith('//')) continue;
      const [terms, def, parts] = splitHead(line);
      if (!def) continue;
      const forms = terms.split(';').map(s => s.trim()).filter(Boolean);
      const g = { key: norm(forms[0]), term: forms[0], forms, def, parts: parts || '' };
      L.glossList.push(g);
      for (const f of forms) L.gloss[norm(f)] = g;
    }
    glossRe = null;
  };

  /* ---------- storage ---------- */
  const KEY = 'lumen.v1';
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }
  L.store = {
    get: (k, d) => (k in store ? store[k] : d),
    set: (k, v) => { store[k] = v; try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  };

  /* ---------- derived data ---------- */
  L.sysName = id => (L.sys[id] && L.sys[id].name) || ({
    infect: 'Infection & immunity', psych: 'Mind & behaviour', blood: 'Blood', genetic: 'Genetic', multi: 'Whole body'
  }[id]) || id;

  L.structScenes = {}; // structure id -> [scene ids it appears in]
  L.sceneParent = {};  // scene id -> {scene, part} (first doorway found; used for default breadcrumbs)

  L.insideOf = (sceneId, id) => {
    const sc = L.scenes[sceneId]; const c = sc && sc.inside && sc.inside[id];
    return c && L.scenes[c] && c !== sceneId ? c : null;
  };
  L.prepare = () => {
    L.condList.sort((a, b) => a.name.localeCompare(b.name, 'en'));
    const sysScenes = new Set(L.systems.map(s => s.scene));
    const order = [...sysScenes, ...Object.keys(L.scenes).filter(k => !sysScenes.has(k))];
    for (const sid of order) {
      const sc = L.scenes[sid]; if (!sc) continue;
      if (sysScenes.has(sid)) sc.system = true;
      const ids = new Set();
      String(sc.svg).replace(/data-s="([^"]+)"/g, (m, id) => { ids.add(id); return m; });
      sc.parts = [...ids];
      for (const id of sc.parts) (L.structScenes[id] = L.structScenes[id] || []).push(sid);
    }
    // every blood vessel and nerve gets a way inside: veins, arteries, the bloodstream or a neuron
    const autoInside = (sid, id) => {
      const st = L.struct[id]; if (!st) return null;
      const key = id + ' ' + st.name.toLowerCase();
      if (st.kind === 'Nerve') return 'neuron';
      if (st.kind !== 'Vessel' || /lymph|lacteal|thoracic-duct/.test(key)) return null;
      if (/capillar|sinusoid|vasa-recta|tuft|portal-vessels/.test(key)) return 'blood';
      if (/vein|vena|venous|svc|ivc|pampiniform|jugular|saphenous/.test(key)) return 'vein';
      return 'artery';
    };
    for (const sid of order) {
      const sc = L.scenes[sid]; if (!sc) continue;
      for (const id of sc.parts) {
        if (sc.inside && sc.inside[id]) continue;
        const to = autoInside(sid, id);
        if (to && to !== sid && L.scenes[to]) (sc.inside = sc.inside || {})[id] = to;
      }
    }
    // breadth-first so default breadcrumbs take the shortest route from a system
    const queue = [...sysScenes].filter(s => L.scenes[s]);
    const seen = new Set(queue);
    while (queue.length) {
      const sid = queue.shift(), sc = L.scenes[sid];
      for (const [part, child] of Object.entries(sc.inside || {})) {
        if (!L.scenes[child] || seen.has(child)) continue;
        seen.add(child); L.sceneParent[child] = { scene: sid, part }; queue.push(child);
      }
    }
    for (const id in L.structScenes) L.structScenes[id].sort((a, b) => (sysScenes.has(a) ? 1 : 0) - (sysScenes.has(b) ? 1 : 0));
    const missing = new Set();
    for (const sc of Object.values(L.scenes)) for (const id of sc.parts) if (!L.struct[id]) missing.add(id);
    if (missing.size) console.warn('[lumen] structures without text:', [...missing].join(', '));
    const badAt = [];
    for (const c of L.condList) for (const a of c.at) if (!L.structScenes[a]) badAt.push(c.id + '→' + a);
    if (badAt.length) console.warn('[lumen] condition sites not drawn:', badAt.join(', '));
    const noSite = L.condList.filter(c => !c.at.some(a => L.structScenes[a])).map(c => c.id);
    if (noSite.length) console.warn('[lumen] conditions with no drawn site:', noSite.join(', '));
    for (const k of L.cases) for (const a of k.ans) if (!L.cond[a]) console.warn('[lumen] case answer missing', k.id, a);
    for (const sc of Object.values(L.scenes)) for (const [p, c] of Object.entries(sc.inside || {})) if (!L.scenes[c]) console.warn('[lumen] missing scene', sc.id, p, c);
  };

  // descendants of a structure, through the doorway it has in a given scene (generic scenes excluded)
  L.descendants = (id, sceneId, seen = new Set()) => {
    const out = new Set([id]);
    const child = L.insideOf(sceneId, id);
    if (child && !seen.has(child) && !L.scenes[child].generic) {
      seen.add(child);
      for (const p of L.scenes[child].parts) for (const d of L.descendants(p, child, seen)) out.add(d);
    }
    return out;
  };
  L.condsFor = (id, sceneId) => {
    const ds = L.descendants(id, sceneId || (L.structScenes[id] || [])[0]);
    return L.condList.filter(c => c.at.some(a => ds.has(a)));
  };
  L.condsForScene = sceneId => {
    const sc = L.scenes[sceneId]; if (!sc) return [];
    const all = new Set();
    for (const p of sc.parts) for (const d of L.descendants(p, sceneId)) all.add(d);
    return L.condList.filter(c => c.at.some(a => all.has(a)) || (sc.system && c.sys === sc.sys));
  };

  // the scene that best shows a structure: where it is a doorway, else a detailed view, else any
  L.homeScene = id => {
    const list = L.structScenes[id] || [];
    return list.find(sc => L.insideOf(sc, id)) || list.find(sc => !L.scenes[sc].system && !L.scenes[sc].generic) || list[0];
  };

  /* ---------- bookmarks ---------- */
  const BM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11v17l-5.5-3.9-5.5 3.9z"/></svg>';
  L.bm = {
    all: () => L.store.get('bm', {}),
    has: k => !!L.bm.all()[k],
    toggle: k => { const b = Object.assign({}, L.bm.all()); const on = !b[k]; if (on) b[k] = Date.now(); else delete b[k]; L.store.set('bm', b); return on; },
    count: () => Object.keys(L.bm.all()).filter(k => L.bmResolve(k)).length
  };
  L.bmBtn = (kind, id, label) => {
    const k = kind + ':' + id, on = L.bm.has(k);
    return `<button type="button" class="bm-btn" data-bm="${esc(k)}" aria-pressed="${on}" aria-label="${on ? 'Remove bookmark' : 'Bookmark'}${label ? ': ' + esc(label) : ''}" title="${on ? 'Remove bookmark' : 'Bookmark'}">${BM_ICON}</button>`;
  };
  L.bmResolve = key => {
    const i = key.indexOf(':'), kind = key.slice(0, i), id = key.slice(i + 1);
    if (kind === 'cond' && L.cond[id]) { const c = L.cond[id]; return { key, kind, id, title: c.name, text: c.sum, extra: c.aka.join(' ') + ' ' + L.sysName(c.sys), label: 'Condition', go: () => L.openCondition(id) }; }
    if (kind === 'struct' && L.struct[id] && L.structScenes[id]) { const t = L.struct[id]; return { key, kind, id, title: t.name, text: t.desc, extra: t.clin, label: 'Anatomy', go: () => { location.hash = '#/body/' + L.homeScene(id) + '/' + id; } }; }
    if (kind === 'hot') { const x = L.hot.find(h => h.id === id); if (x) return { key, kind, id, title: x.title, text: x.sum, extra: x.bullets.join(' ') + ' ' + (x.angle || ''), label: 'What’s hot', go: () => { location.hash = '#/index/hot?open=' + id; } }; }
    if (kind === 'fact') { const f = L.facts.find(x => x.id === id); if (f) return { key, kind, id, title: f.text, text: '', extra: L.factCats[f.cat], label: 'Fun fact', go: null }; }
    if (kind === 'gloss' && L.gloss[id]) { const g = L.gloss[id]; return { key, kind, id, title: g.term, text: g.def, extra: g.forms.join(' ') + ' ' + g.parts, label: 'Glossary', go: null }; }
    return null;
  };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.bm-btn'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const k = b.dataset.bm, on = L.bm.toggle(k);
    $$('.bm-btn[data-bm="' + CSS.escape(k) + '"]').forEach(x => { x.setAttribute('aria-pressed', on); x.setAttribute('aria-label', on ? 'Remove bookmark' : 'Bookmark'); x.title = on ? 'Remove bookmark' : 'Bookmark'; });
    if (on) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
    L.toast(on ? 'Saved to bookmarks' : 'Removed from bookmarks');
    $$('.bm-n').forEach(n => { n.textContent = L.bm.count(); });
    document.dispatchEvent(new CustomEvent('lumen:bm', { detail: { key: k, on } }));
  }, true);

  /* ---------- daily pool ---------- */
  L.EPOCH = Date.UTC(2026, 11, 1); // 1 Dec 2026 is fact no. 1
  L.buildPool = () => {
    const fun = shuffle(L.facts.map(f => ({ kind: 'fun', ref: f })), 101);
    const hot = shuffle(L.hot.map(x => ({ kind: 'hot', ref: x })), 202);
    const body = shuffle([
      ...Object.values(L.struct).filter(s => L.structScenes[s.id]).map(s => ({ kind: 'struct', ref: s })),
      ...L.condList.map(c => ({ kind: 'cond', ref: c }))
    ], 303);
    const lanes = [fun, body, hot].filter(a => a.length);
    const merged = [];
    for (const lane of lanes) lane.forEach((it, i) => merged.push({ it, pos: (i + .5) / lane.length + lanes.indexOf(lane) * 1e-6 }));
    merged.sort((a, b) => a.pos - b.pos);
    L.pool = merged.map(m => m.it);
  };
  L.dayIndex = (d = new Date()) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - L.EPOCH) / 864e5);
  L.dailyItem = n => L.pool[((n % L.pool.length) + L.pool.length) % L.pool.length];

  /* ---------- glossary linking ---------- */
  let glossRe = null;
  function buildGlossRe() {
    const forms = [];
    for (const g of L.glossList) for (const f of g.forms) forms.push(f);
    forms.sort((a, b) => b.length - a.length);
    const pat = forms.map(f => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s-]+').replace(/['’]/g, "['’]")).join('|');
    glossRe = pat ? new RegExp('(^|[^A-Za-z0-9À-ɏ-])(' + pat + ')(s|es)?(?![A-Za-z0-9À-ɏ])', 'gi') : null;
  }
  const isAbbr = f => (f.match(/[A-Z]/g) || []).length >= 2 && f.replace(/[^A-Za-z]/g, '').length <= 8;
  // returns escaped HTML with jargon wrapped; marks the first occurrence of each term per call
  L.gl = (text, opts = {}) => {
    const raw = String(text ?? '');
    if (!L.glossList.length || L.store.get('glossOff', false)) return esc(raw);
    if (!glossRe) buildGlossRe();
    if (!glossRe) return esc(raw);
    const seen = new Set(opts.skip ? [].concat(opts.skip).map(k => (L.gloss[norm(k)] || {}).key || norm(k)) : []);
    let out = '', last = 0, m;
    glossRe.lastIndex = 0;
    while ((m = glossRe.exec(raw))) {
      const [all, pre, word, suf = ''] = m;
      const start = m.index + pre.length;
      let g = L.gloss[norm(word)], form = word;
      if (!g && suf) { g = L.gloss[norm(word + suf)]; form = word + suf; }
      if (!g || seen.has(g.key)) continue;
      const f = g.forms.find(x => norm(x) === norm(form)) || '';
      if (isAbbr(f) && word !== f && word + suf !== f) continue; // abbreviations (eGFR, CT, HbA1c) match only in their exact case
      seen.add(g.key);
      out += esc(raw.slice(last, start)) + '<span class="gl" tabindex="0" data-g="' + esc(g.key) + '">' + esc(word + suf) + '</span>';
      last = start + word.length + suf.length;
    }
    return out + esc(raw.slice(last));
  };

  // glossary popover
  const pop = document.createElement('div');
  pop.className = 'gpop'; pop.setAttribute('role', 'tooltip'); pop.hidden = true;
  let popFor = null, showT = 0, hideT = 0, pressT = 0, pressed = false;
  function findCondFor(g) {
    for (const f of g.forms) {
      const n = norm(f), ab = isAbbr(f);
      const c = L.condList.find(c => ab ? (c.name === f || c.aka.includes(f)) : (norm(c.name) === n || c.aka.some(a => !isAbbr(a) && norm(a) === n)));
      if (c) return c;
    }
    return null;
  }
  function showPop(el) {
    const g = L.gloss[el.dataset.g]; if (!g) return;
    clearTimeout(hideT);
    if (popFor === el && !pop.hidden) return;
    popFor = el;
    const c = findCondFor(g);
    pop.innerHTML = '<b>' + esc(g.term) + '</b><p>' + esc(g.def) + '</p>' +
      (g.parts ? '<small>' + esc(g.parts) + '</small>' : '') +
      (c ? '<button type="button" class="gpop-link" data-cond="' + esc(c.id) + '">Read the condition</button>' : '');
    pop.hidden = false;
    const r = el.getBoundingClientRect(), pw = Math.min(320, innerWidth - 24);
    pop.style.width = pw + 'px';
    const ph = pop.offsetHeight;
    let left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2));
    let top = r.top - ph - 10, below = false;
    if (top < 70) { top = r.bottom + 10; below = true; }
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    pop.classList.toggle('below', below);
    pop.style.setProperty('--ax', (r.left + r.width / 2 - left) + 'px');
    pop.classList.remove('in'); void pop.offsetWidth; pop.classList.add('in');
    el.classList.add('on');
  }
  function hidePop(now) {
    clearTimeout(showT);
    const go = () => { pop.hidden = true; if (popFor) popFor.classList.remove('on'); popFor = null; };
    if (now) go(); else { clearTimeout(hideT); hideT = setTimeout(go, 160); }
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    const el = e.target.closest && e.target.closest('.gl');
    if (el) { clearTimeout(hideT); clearTimeout(showT); showT = setTimeout(() => showPop(el), 140); }
    else if (e.target.closest && e.target.closest('.gpop')) clearTimeout(hideT);
  });
  document.addEventListener('pointerout', e => {
    if (e.pointerType === 'touch') return;
    const el = e.target.closest && (e.target.closest('.gl') || e.target.closest('.gpop'));
    if (el && !(e.relatedTarget && (e.relatedTarget.closest('.gl') === el || e.relatedTarget.closest('.gpop')))) hidePop();
  });
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest && e.target.closest('.gl');
    if (!el) { if (!e.target.closest('.gpop')) hidePop(true); return; }
    if (e.pointerType === 'touch') { pressed = false; clearTimeout(pressT); pressT = setTimeout(() => { pressed = true; showPop(el); if (navigator.vibrate) navigator.vibrate(8); }, 260); }
  });
  document.addEventListener('pointerup', e => {
    clearTimeout(pressT);
    const el = e.target.closest && e.target.closest('.gl');
    if (el && e.pointerType === 'touch' && !pressed) { (popFor === el && !pop.hidden) ? hidePop(true) : showPop(el); }
  });
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.gl')) e.preventDefault(); });
  document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('.gl'); if (el) showPop(el); });
  document.addEventListener('focusout', e => { if (e.target.closest && e.target.closest('.gl')) hidePop(); });
  addEventListener('scroll', () => { if (!pop.hidden) hidePop(true); }, { passive: true, capture: true });
  pop.addEventListener('click', e => { const b = e.target.closest('[data-cond]'); if (b) { hidePop(true); L.openCondition(b.dataset.cond); } });

  /* ---------- toast & tooltip ---------- */
  let toastT;
  L.toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); };
  L.tip = (html, x, y) => { const t = $('#tip'); if (!html) { t.hidden = true; return; } t.innerHTML = html; t.hidden = false; t.style.left = x + 'px'; t.style.top = y + 'px'; };

  /* ---------- condition sheet ---------- */
  const SECS = [
    ['def', 'Overview'], ['cause', 'Causes and risk factors'], ['path', 'How it happens'], ['sx', 'Symptoms and signs'],
    ['ix', 'Investigations'], ['tx', 'Management'], ['cx', 'Complications'], ['px', 'Outlook']
  ];
  L.condSections = (c, mode, skip) => {
    if (mode === 'summary') {
      return '<div class="c-quick">' +
        [['Key features', firstSentences(c.sx, 2)], ['Diagnosed by', firstSentences(c.ix, 1)], ['Treated with', firstSentences(c.tx, 2)], ['Outlook', firstSentences(c.px, 1)]]
          .filter(x => x[1]).map(([k, v]) => '<div><b>' + k + '</b><p>' + L.gl(v, { skip }) + '</p></div>').join('') + '</div>';
    }
    return SECS.filter(([k]) => c[k]).map(([k, label]) =>
      '<section class="c-sec' + (k === 'tx' ? ' mx' : '') + '"><h3>' + label + '</h3><p>' + L.gl(c[k], { skip }) + '</p></section>').join('');
  };
  function firstSentences(t, n) {
    if (!t) return '';
    const parts = t.match(/[^.!?]+(?:[.!?](?=\s|$)|$)/g) || [t];
    let out = '', k = 0;
    for (const p of parts) { out += p; if (/[.!?]$/.test(p.trim()) && ++k >= n) break; }
    return out.trim();
  }
  L.firstSentences = firstSentences;

  const sheetWrap = $('#sheetWrap'), sheet = $('#sheet');
  let lastFocus = null;
  L.openCondition = (id, opts = {}) => {
    const c = L.cond[id]; if (!c) return;
    const mode = L.store.get('condMode', 'full');
    lastFocus = document.activeElement;
    const sites = c.at.filter(a => L.struct[a] && L.structScenes[a]).slice(0, 6);
    const cases = L.cases.filter(k => k.ans.includes(id));
    const dots = '<span class="dots" aria-label="Commonness ' + c.f + ' of 5">' + [1, 2, 3, 4, 5].map(i => '<i class="' + (i <= c.f ? 'on' : '') + '"></i>').join('') + '</span>';
    const commonWord = ['', 'Rare', 'Uncommon', 'Fairly common', 'Common', 'Very common'][c.f];
    const render = m => h`
      <div class="sheet-top">
        <button class="icon-btn" data-close aria-label="Close">${icon.close}</button>
        ${L.bmBtn('cond', c.id, c.name)}
        <div class="seg" role="group" aria-label="Detail level">
          <button type="button" data-mode="summary" aria-pressed="${m === 'summary'}">Summary</button>
          <button type="button" data-mode="full" aria-pressed="${m === 'full'}">Full detail</button>
        </div>
      </div>
      <div class="sheet-body">
        <h2 class="c-name" id="sheetTitle">${esc(c.name)}</h2>
        ${c.aka.length ? `<p class="c-aka">Also called ${esc(c.aka.join(', '))}</p>` : ''}
        <div class="c-meta">
          <span class="tag tag-body">${esc(L.sysName(c.sys))}</span>
          <span>${dots} ${commonWord}</span>
          ${sites.length ? `<span>Found in ${sites.map(s => `<a href="#/body/${L.homeScene(s)}/${s}" data-close-nav>${esc(L.struct[s].name)}</a>`).join(', ')}</span>` : ''}
        </div>
        <p class="c-sum">${L.gl(c.sum, { skip: c.name })}</p>
        <div class="c-detail">${L.condSections(c, m, c.name)}</div>
        <div class="c-actions">
          ${cases.length ? `<a class="btn btn-accent" href="#/dx/case/${cases[0].id}" data-close-nav>${icon.play}Play this patient</a>` : ''}
          ${sites.length ? `<a class="btn btn-ghost" href="#/body/${L.homeScene(sites[0])}/${sites[0]}" data-close-nav>${icon.body}Show in the body</a>` : ''}
        </div>
      </div>`;
    sheet.innerHTML = render(mode);
    sheet.onclick = e => {
      const mb = e.target.closest('[data-mode]');
      if (mb) { const m = mb.dataset.mode; L.store.set('condMode', m); $$('[data-mode]', sheet).forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m)); $('.c-detail', sheet).innerHTML = L.condSections(c, m, c.name); return; }
      if (e.target.closest('[data-close]')) { L.closeSheet(); return; }
      if (e.target.closest('[data-close-nav]')) L.closeSheet(true);
    };
    sheetWrap.hidden = false; sheetWrap.classList.remove('closing');
    document.body.style.overflow = 'hidden';
    sheet.scrollTop = 0; sheet.focus({ preventScroll: true });
  };
  L.closeSheet = (instant) => {
    if (sheetWrap.hidden) return;
    hidePop(true);
    const done = () => { sheetWrap.hidden = true; sheetWrap.classList.remove('closing'); document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); };
    if (instant || reduced()) return done();
    sheetWrap.classList.add('closing'); setTimeout(done, 280);
  };
  $('.sheet-scrim', sheetWrap).addEventListener('click', () => L.closeSheet());

  /* ---------- global search ---------- */
  const sWrap = $('#searchWrap'), sInput = $('#searchInput'), sRes = $('#searchResults');
  let sItems = [], sSel = 0;
  function hl(text, q) {
    const t = esc(text); if (!q) return t;
    const i = norm(text).indexOf(q); // approximate highlight on raw text
    const raw = text.toLowerCase().indexOf(q);
    if (raw < 0) return t;
    return esc(text.slice(0, raw)) + '<mark>' + esc(text.slice(raw, raw + q.length)) + '</mark>' + esc(text.slice(raw + q.length));
  }
  function scoreText(q, name, alts = [], body = '') {
    const n = norm(name);
    if (n === q) return 1000;
    if (n.startsWith(q)) return 800;
    if ((' ' + n).includes(' ' + q)) return 600;
    for (const a of alts) { const na = norm(a); if (na === q) return 900; if (na.startsWith(q)) return 550; }
    if (n.includes(q)) return 400;
    if (alts.some(a => norm(a).includes(q))) return 300;
    if (body && norm(body).includes(q)) return 100;
    return 0;
  }
  function runSearch() {
    const q = norm(sInput.value);
    if (!q) { sRes.innerHTML = '<div class="empty" style="padding:28px"><strong>Search the whole site</strong>Try “kidney”, “sepsis”, “strike” or “neuron”.</div>'; sItems = []; return; }
    const groups = [];
    const saved = Object.keys(L.bm.all()).map(L.bmResolve).filter(Boolean)
      .filter(b => norm(b.title + ' ' + b.text + ' ' + b.extra).includes(q)).slice(0, 6)
      .map(b => ({ label: b.title, sub: b.text || b.extra, tag: '<span class="tag tag-ok plain">Bookmarked</span>', go: () => { if (b.go) b.go(); else location.hash = '#/index/saved?q=' + encodeURIComponent(sInput.value); } }));
    if (saved.length) groups.push(['Your bookmarks', saved]);
    const conds = L.condList.map(c => ({ c, s: scoreText(q, c.name, c.aka, c.sum) + c.f })).filter(x => x.s > 5).sort((a, b) => b.s - a.s).slice(0, 8)
      .map(x => ({ label: x.c.name, sub: x.c.sum, tag: '<span class="tag tag-body plain">Condition</span>', go: () => L.openCondition(x.c.id) }));
    if (conds.length) groups.push(['Conditions', conds]);
    const structs = Object.values(L.struct).filter(s => L.structScenes[s.id]).map(s => ({ s, sc: scoreText(q, s.name, [], s.desc) })).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 6)
      .map(x => ({ label: x.s.name, sub: x.s.desc, tag: '<span class="tag tag-body plain">Anatomy</span>', go: () => { location.hash = '#/body/' + L.homeScene(x.s.id) + '/' + x.s.id; } }));
    if (structs.length) groups.push(['Explore the body', structs]);
    const hots = L.hot.map(x => ({ x, s: scoreText(q, x.title, [], x.sum + ' ' + (x.bullets || []).join(' ')) })).filter(y => y.s > 0).sort((a, b) => b.s - a.s).slice(0, 5)
      .map(y => ({ label: y.x.title, sub: y.x.sum, tag: '<span class="tag tag-hot plain">What’s hot</span>', go: () => { location.hash = '#/index/hot?open=' + y.x.id; } }));
    if (hots.length) groups.push(['What’s hot', hots]);
    const facts = L.facts.filter(f => norm(f.text).includes(q)).slice(0, 5)
      .map(f => ({ label: f.text, sub: L.factCats[f.cat], tag: '<span class="tag tag-fun plain">Fun fact</span>', go: () => { location.hash = '#/index/fun?q=' + encodeURIComponent(sInput.value); } }));
    if (facts.length) groups.push(['Fun facts', facts]);
    const gl = L.glossList.filter(g => g.forms.some(f => norm(f).startsWith(q))).slice(0, 4)
      .map(g => ({ label: g.term, sub: g.def, tag: '<span class="tag plain">Glossary</span>', go: () => { location.hash = '#/index/glossary?q=' + encodeURIComponent(g.term); } }));
    if (gl.length) groups.push(['Glossary', gl]);
    sItems = groups.flatMap(g => g[1]); sSel = 0;
    if (!sItems.length) { sRes.innerHTML = '<div class="empty" style="padding:28px"><strong>Nothing matches “' + esc(sInput.value) + '”</strong>Check the spelling or try a broader word, like an organ or symptom.</div>'; return; }
    let i = 0;
    sRes.innerHTML = groups.map(([g, items]) => '<div class="sr-group">' + g + '</div>' + items.map(it =>
      '<button type="button" class="sr-item" role="option" data-i="' + (i++) + '"><span><b>' + hl(it.label, sInput.value.trim().toLowerCase()) + '</b><small>' + esc(it.sub || '') + '</small></span>' + it.tag + '</button>').join('')).join('');
    markSel();
  }
  function markSel() { $$('.sr-item', sRes).forEach((b, i) => b.setAttribute('aria-selected', i === sSel)); const el = $('.sr-item[aria-selected="true"]', sRes); if (el) el.scrollIntoView({ block: 'nearest' }); }
  L.openSearch = (q = '') => { sWrap.hidden = false; sInput.value = q; runSearch(); setTimeout(() => sInput.focus(), 10); document.body.style.overflow = 'hidden'; };
  L.closeSearch = () => { sWrap.hidden = true; document.body.style.overflow = sheetWrap.hidden ? '' : 'hidden'; };
  sInput.addEventListener('input', runSearch);
  sInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sSel = Math.min(sItems.length - 1, sSel + 1); markSel(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sSel = Math.max(0, sSel - 1); markSel(); }
    else if (e.key === 'Enter' && sItems[sSel]) { const it = sItems[sSel]; L.closeSearch(); it.go(); }
  });
  sRes.addEventListener('click', e => { const b = e.target.closest('.sr-item'); if (b) { const it = sItems[+b.dataset.i]; L.closeSearch(); it.go(); } });
  $('.search-scrim', sWrap).addEventListener('click', L.closeSearch);
  $('#searchBtn').addEventListener('click', () => L.openSearch());

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if (e.key === 'Escape') {
      if (!pop.hidden) return hidePop(true);
      if (!sWrap.hidden) return L.closeSearch();
      if (!sheetWrap.hidden) return L.closeSheet();
    }
    if (!typing && (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'))) { e.preventDefault(); L.openSearch(); }
  });

  /* ---------- theme & glossary toggle ---------- */
  const themeBtn = $('#themeBtn');
  function isDark() { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
  function syncThemeIcon() { themeBtn.innerHTML = isDark() ? icon.sun : icon.moon; themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme'); }
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('lumen.theme', next); } catch (e) {}
    syncThemeIcon();
  });

  const glossBtn = document.createElement('button');
  glossBtn.className = 'icon-btn gloss-btn'; glossBtn.type = 'button';
  glossBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 11.5h5"/></svg>';
  function syncGloss() {
    const off = L.store.get('glossOff', false);
    glossBtn.setAttribute('aria-pressed', String(!off));
    glossBtn.setAttribute('aria-label', off ? 'Turn on word explanations' : 'Turn off word explanations');
    glossBtn.title = off ? 'Word explanations are off' : 'Word explanations are on: hover or press and hold an underlined word';
    document.body.classList.toggle('gloss-off', off);
  }
  glossBtn.addEventListener('click', () => {
    const off = !L.store.get('glossOff', false);
    L.store.set('glossOff', off); syncGloss(); hidePop(true);
    L.toast(off ? 'Word explanations off' : 'Word explanations on. Hover or hold an underlined word');
    L.route(true);
  });

  /* ---------- router ---------- */
  const main = $('#main');
  L.parseHash = () => {
    const raw = location.hash.replace(/^#\/?/, '');
    const [path, qs] = raw.split('?');
    const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
    const q = Object.fromEntries(new URLSearchParams(qs || ''));
    return { parts, q };
  };
  L.route = (force) => {
    const { parts, q } = L.parseHash();
    let name = parts[0] || 'today';
    if (name === 'c') { // condition deep link
      if (!L.cur) { renderView('index', ['index', 'body'], {}); }
      L.openCondition(parts[1]);
      return;
    }
    if (!L.views[name]) name = 'today';
    if (!sWrap.hidden) L.closeSearch();
    if (!sheetWrap.hidden) L.closeSheet(true);
    hidePop(true);
    const v = L.views[name];
    if (!force && L.cur && L.cur.name === name && v.update && v.update(parts, q) !== false) return;
    renderView(name, parts, q);
  };
  function renderView(name, parts, q) {
    const v = L.views[name];
    if (L.cur && L.cur.view.leave) L.cur.view.leave();
    $$('.nav a').forEach(a => { if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const doRender = () => {
      main.innerHTML = '';
      main.className = 'v-' + name;
      v.render(main, parts, q);
      L.cur = { name, view: v };
    };
    doRender();
    if (!q.keep) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  addEventListener('hashchange', () => L.route());
  addEventListener('scroll', () => $('.top').classList.toggle('scrolled', scrollY > 4), { passive: true });

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(pop);
    $('.top-actions').insertBefore(glossBtn, themeBtn);
    syncThemeIcon(); syncGloss();
    L.prepare();
    L.buildPool();
    L.route(true);
  });
})();
