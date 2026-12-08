// Usage: node plan/check.js <data file> [more files]   — validates Lumen content files against SPEC.md
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = global; const L = window.L = { cond: {}, condList: [], struct: {}, facts: [], hot: [], cases: [], gloss: [] };
const blocks = (txt, m) => { const o = []; let c = null; for (const raw of String(txt).split('\n')) { const l = raw.trim(); if (!l || l.startsWith('//')) continue; if (l.startsWith(m)) { c = { head: l.slice(m.length).trim(), lines: [] }; o.push(c); } else if (c) c.lines.push(l); } return o; };
const fieldsOf = lines => { const f = {}; for (const l of lines) { const m = /^([A-Z0-9]{1,2}):\s?(.*)$/.exec(l); if (m) f[m[1]] = (f[m[1]] ? f[m[1]] + ' ' : '') + m[2]; else if (l.startsWith('- ')) (f.bullets = f.bullets || []).push(l); else f._cont = (f._cont || 0) + 1; } return f; };
const structIds = new Set([...fs.readFileSync(path.join(root, 'authoring/structures.txt'), 'utf8').matchAll(/^\s{2}(.+)$/gm)].flatMap(m => m[1].split(',').map(s => s.trim())).filter(Boolean));
const master = {}; let curFile = null;
for (const line of fs.readFileSync(path.join(root, 'authoring/conditions.txt'), 'utf8').split('\n')) {
  const h = /^\[(cond-[a-z-]+\.js)\]/.exec(line); if (h) { curFile = h[1]; master[curFile] = []; continue; }
  if (curFile && line.includes(' = ')) for (const part of line.split(';')) { const m = /^\s*([a-z0-9-]+)\s*=/.exec(part); if (m) master[curFile].push(m[1]); }
}
const allMaster = new Set(Object.values(master).flat());
const SYS = new Set('cardio resp nervous senses gi renal endo msk lymph blood infect psych repro-f repro-m skin genetic'.split(' '));
const words = s => (s || '').split(/\s+/).filter(Boolean).length;
let errors = 0, warns = 0; const err = m => { errors++; console.log('ERROR', m); }; const warn = m => { warns++; if (warns < 60) console.log('warn ', m); };
for (const f of process.argv.slice(2)) {
  const file = path.resolve(f), base = path.basename(file), src = fs.readFileSync(file, 'utf8');
  const inner = src.replace(/^[\s\S]*?`/, '').replace(/`[\s\S]*$/, '');
  if ((src.match(/`/g) || []).length % 2) err(base + ': odd number of backticks');
  if (inner.includes('${')) err(base + ': contains ${ inside template');
  try { new Function('L', src.replace(/L\.add\w+\(/g, '((...a)=>a)(')); } catch (e) { err(base + ': JS syntax error ' + e.message); }
  if (base.startsWith('cond-')) {
    const want = master[base] || []; const got = [];
    for (const b of blocks(inner, '@')) {
      const h = b.head.split('|').map(s => s.trim()); const [id, name, aka, sys, at, fr] = h; got.push(id);
      if (h.length !== 6) err(`${id}: header needs 6 fields, has ${h.length}`);
      if (!allMaster.has(id)) warn(`${id}: not in master list (extra condition)`);
      if (!SYS.has(sys)) err(`${id}: bad sys "${sys}"`);
      const sites = (at || '').split(/\s+/).filter(Boolean); if (!sites.length) err(`${id}: no site ids`);
      for (const s of sites) if (!structIds.has(s)) err(`${id}: unknown site id "${s}"`);
      if (!(+fr >= 1 && +fr <= 5)) err(`${id}: f must be 1-5`);
      const fl = fieldsOf(b.lines);
      for (const k of 'SDCPXITKO') if (!fl[k]) err(`${id}: missing field ${k}`);
      if (fl._cont) err(`${id}: ${fl._cont} stray line(s) — each field must be one line starting with its letter`);
      if (words(fl.S) > 75) warn(`${id}: S is ${words(fl.S)} words`);
      if (words(fl.T) > 115) warn(`${id}: T is ${words(fl.T)} words`);
      if (/\|/.test(b.lines.join(' '))) err(`${id}: pipe character in body`);
    }
    const missing = want.filter(x => !got.includes(x)); if (missing.length) err(`${base}: missing conditions: ${missing.join(', ')}`);
    const dup = got.filter((x, i) => got.indexOf(x) !== i); if (dup.length) err(`${base}: duplicate ids ${dup}`);
    console.log(`${base}: ${got.length} conditions (${want.length} expected)`);
  } else if (base.startsWith('structures')) {
    const part = /structures-(a|b)/.exec(base); const want = part ? new Set(fs.readFileSync(path.join(root, 'authoring/struct-' + part[1] + '.txt'), 'utf8').split('\n').map(s => s.trim()).filter(Boolean)) : structIds;
    const got = new Set();
    for (const b of blocks(inner, '#')) { const [id, name, kind] = b.head.split('|').map(s => s.trim()); got.add(id); if (!name || !kind) err(`${id}: header needs id | Name | Kind`); const d = b.lines.filter(l => !l.startsWith('>')).join(' '); if (words(d) < 20) warn(`${id}: description short`); if (!b.lines.some(l => l.startsWith('>'))) warn(`${id}: no clinical note`); }
    const miss = part ? [] : [...want].filter(x => !got.has(x)); if (miss.length) err(`structures missing: ${miss.join(', ')}`);
    console.log(`${base}: ${got.size} of ${want.size}`);
  } else if (base.startsWith('cases')) {
    let n = 0; const ids = new Set();
    for (const b of blocks(inner, '@')) { n++; const [id, ans, d] = b.head.split('|').map(s => s.trim()); if (ids.has(id)) err('dup case ' + id); ids.add(id); for (const a of (ans || '').split(',').map(s => s.trim())) if (!allMaster.has(a)) err(`${id}: answer "${a}" not in master list`); const fl = fieldsOf(b.lines); for (const k of ['P', 'R', '1', '2', '3', '4', '5', 'T']) if (!fl[k]) err(`${id}: missing ${k}`); if (fl.T && !/\{[^}]+\}/.test(fl.T)) err(`${id}: plan has no {keywords}`); if (fl.P && !/HR \d/.test(fl.P)) err(`${id}: P lacks HR`); }
    console.log(`${base}: ${n} cases`);
  } else if (base === 'hot.js') {
    let n = 0; for (const b of blocks(inner, '@')) { n++; const h = b.head.split('|').map(s => s.trim()); if (h.length < 5) err(`${h[0]}: header needs 5 fields`); const fl = fieldsOf(b.lines); if (!fl.S || !fl.A) err(`${h[0]}: missing S or A`); if (!fl.bullets || fl.bullets.length < 3) warn(`${h[0]}: fewer than 3 bullets`); if (!'nhs ethics workforce public outbreaks drugs research tech'.split(' ').includes(h[2])) err(`${h[0]}: bad tag ${h[2]}`); }
    console.log(`hot.js: ${n} items`);
  } else if (base.startsWith('facts')) {
    const n = (inner.match(/\n/g) || []).length; const lines = src.split('\n').filter(l => l.trim() && !/L\.addFacts|^`\);|^\s*\/\//.test(l));
    const seen = new Set(); for (const l of lines) { const k = l.trim().toLowerCase().slice(0, 60); if (seen.has(k)) warn('duplicate fact: ' + l.slice(0, 60)); seen.add(k); }
    console.log(`${base}: ${lines.length} facts`);
  } else if (base.startsWith('dive')) {
    let n = 0; const ids = new Set();
    for (const b of blocks(inner, '@')) {
      n++; const h = b.head.split('|').map(s => s.trim()); const id = h[0];
      if (h.length !== 3) err(`${id}: header needs id | prompt | category`);
      if (ids.has(id)) err('duplicate prompt id ' + id); ids.add(id);
      if (!'drugs signs tests microbes people nhs bodyknow anatomy kinds'.split(' ').includes(h[2])) err(`${id}: bad category ${h[2]}`);
      const ans = []; const tiers = new Set(); const seen = new Set(); const allForms = new Set();
      for (const l of b.lines) { const m = /^([1-6]):\s*(.+)$/.exec(l); if (!m) { err(`${id}: bad line "${l.slice(0, 40)}"`); continue; } tiers.add(m[1]); const forms = m[2].split(';').map(x => x.trim().toLowerCase()).filter(Boolean); if (seen.has(forms[0])) err(`${id}: duplicate answer ${forms[0]}`); for (const f of forms) { if (allForms.has(f)) warn(`${id}: "${f}" is listed under two answers`); allForms.add(f); } seen.add(forms[0]); ans.push(forms[0]); }
      if (ans.length < 15) err(`${id}: only ${ans.length} answers (need 15+)`);
      if (tiers.size < 5) warn(`${id}: uses only ${tiers.size} tiers`);
    }
    console.log(`${base}: ${n} prompts`);
  } else if (base.startsWith('glossary')) {
    let n = 0; for (const l of inner.split('\n')) { if (!l.trim()) continue; n++; if (l.split('|').length < 2) err('glossary line lacks definition: ' + l.slice(0, 50)); }
    console.log(`${base}: ${n} terms`);
  }
}
console.log(errors ? `${errors} error(s), ${warns} warning(s)` : `OK, ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
