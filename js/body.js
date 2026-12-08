/* Lumen body atlas and explorer: system diagrams, labels, selection, go-inside zoom, conditions */
(() => {
  'use strict';
  const L = window.L, { $, $$, esc, norm, h, reduced, icon } = L.u;
  const NS = 'http://www.w3.org/2000/svg';

  const sceneMarkup = sc => String(sc.svg).replace('{{BODY}}', L.BODY || '');
  const structName = id => (L.struct[id] && L.struct[id].name) || id.replace(/-/g, ' ');
  const sysOf = sc => L.sys[sc.sys] || null;

  /* ---------- geometry ---------- */
  function partEls(svg, id) { return $$('[data-s="' + CSS.escape(id) + '"]', svg); }
  function bboxOf(els) {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for (const el of els) { try { const b = el.getBBox(); if (!b.width && !b.height) continue; x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height); } catch (e) {} }
    return isFinite(x1) ? { x: x1, y: y1, w: x2 - x1, h: y2 - y1, cx: (x1 + x2) / 2, cy: (y1 + y2) / 2 } : null;
  }
  function anchorOf(svg, id) {
    const els = partEls(svg, id);
    const a = els.map(e => e.getAttribute('data-a')).find(Boolean);
    if (a) { const [x, y] = a.split(',').map(Number); return { x, y }; }
    const b = bboxOf(els); return b ? { x: b.cx, y: b.cy } : null;
  }
  const vbStr = v => v.map(n => +n.toFixed(2)).join(' ');
  const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function animVB(svg, from, to, ms) {
    return new Promise(res => {
      if (reduced() || ms <= 0) { svg.setAttribute('viewBox', vbStr(to)); return res(); }
      const t0 = performance.now();
      const step = now => {
        const t = Math.min(1, (now - t0) / ms), k = easeIO(t);
        svg.setAttribute('viewBox', vbStr(from.map((f, i) => f + (to[i] - f) * k)));
        t < 1 ? requestAnimationFrame(step) : res();
      };
      requestAnimationFrame(step);
    });
  }
  function zoomBox(b, vb, pad = 1.5) {
    const s = Math.max(b.w, b.h * (vb[2] / vb[3])) * pad, sh = s * (vb[3] / vb[2]);
    return [b.cx - s / 2, b.cy - sh / 2, s, sh];
  }

  /* ---------- svg construction ---------- */
  function makeSvg(sc, cls = 'scene') {
    const wrap = document.createElement('div');
    wrap.innerHTML = `<svg xmlns="${NS}" class="${cls}" viewBox="${sc.vb.join(' ')}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(sc.name)}"><g class="art">${sceneMarkup(sc)}</g><g class="lbl"></g></svg>`;
    return wrap.firstChild;
  }

  /* ---------- labels ---------- */
  function layoutLabels(svg, sc, selId) {
    const g = $('.lbl', svg); g.innerHTML = '';
    const [x, y, w, hh] = sc.vb;
    const items = sc.parts.map(id => ({ id, a: anchorOf(svg, id) })).filter(i => i.a);
    const left = [], right = [];
    for (const it of items) (it.a.x < x + w / 2 ? left : right).push(it);
    const maxCol = Math.max(left.length, right.length, 1);
    const longest = Math.max(...items.map(i => structName(i.id).length), 6);
    const box = (svg.parentNode && svg.parentNode.getBoundingClientRect()) || { width: 900, height: 700 };
    const px = box.width < 600 ? 12.5 : 14.5;
    let scale = (box.height || 700) / hh, fs = px / scale, G = 0;
    for (let k = 0; k < 3; k++) {
      G = longest * fs * 0.48 + fs * 2.4;
      const sw = (box.width || 900) / (w + 2 * G);
      scale = Math.min((box.height || 700) / hh, sw); fs = px / scale;
    }
    fs = Math.min(fs, (hh * 0.96) / (maxCol * 1.3 + 0.5));
    G = longest * fs * 0.48 + fs * 2.4;
    const gap = fs * 1.3;
    const place = col => {
      col.sort((a, b) => a.a.y - b.a.y);
      let prev = y + fs * 0.4 - gap;
      for (const it of col) { it.ty = Math.max(it.a.y, prev + gap); prev = it.ty; }
      let next = y + hh - fs * 0.3 + gap;
      for (let i = col.length - 1; i >= 0; i--) { col[i].ty = Math.min(col[i].ty, next - gap); next = col[i].ty; }
    };
    place(left); place(right);
    const frag = [];
    const draw = (it, side) => {
      const name = esc(structName(it.id));
      const enter = L.insideOf(sc.id, it.id) ? ' in' : '';
      const tx = side === 'l' ? x - fs * 0.6 : x + w + fs * 0.6;
      const kx = side === 'l' ? x + fs * 0.2 : x + w - fs * 0.2;
      const r = fs * 0.2;
      const dot = enter ? `<circle cx="${it.a.x}" cy="${it.a.y}" r="${r * 2.1}" class="ring" style="fill:none;stroke-width:${r * 0.8}"/><circle cx="${it.a.x}" cy="${it.a.y}" r="${r * 0.9}"/>` : `<circle cx="${it.a.x}" cy="${it.a.y}" r="${r}"/>`;
      frag.push(`<g data-l="${esc(it.id)}" class="${it.id === selId ? 'on' : ''}${enter}"><polyline points="${tx + (side === 'l' ? fs * 0.25 : -fs * 0.25)},${it.ty} ${kx},${it.ty} ${it.a.x},${it.a.y}"/>${dot}<text x="${tx}" y="${it.ty}" dy="0.35em" text-anchor="${side === 'l' ? 'end' : 'start'}" font-size="${fs}">${name}</text></g>`);
    };
    left.forEach(it => draw(it, 'l')); right.forEach(it => draw(it, 'r'));
    g.innerHTML = frag.join('');
    $$('circle.ring', g).forEach(c => c.style.stroke = 'currentColor');
    return [x - G, y, w + 2 * G, hh];
  }

  /* ---------- atlas ---------- */
  L.views.body = {
    render(main, parts, q) {
      if (parts[1] && L.scenes[parts[1]]) return explorer.mount(main, parts[1], parts[2], q);
      explorer.unmount();
      main.innerHTML = h`
        <section class="wrap atlas view">
          <header class="page-head">
            <h1>The body</h1>
            <p>Pick a system to open its diagram. Click any structure to learn what it does, step inside it for a closer view, or list every condition that affects it.</p>
          </header>
          <div class="atlas-grid">
            ${L.systems.map(s => {
              const sc = L.scenes[s.scene]; const n = L.condsForScene(s.scene).length;
              return `<a class="sys-tile" href="#/body/${s.scene}"><div class="sys-thumb" data-thumb="${s.id}"></div><div class="sys-tile-text"><b>${esc(s.name)}</b><span>${sc ? sc.parts.length : 0} structures, ${n} conditions</span></div></a>`;
            }).join('')}
          </div>
        </section>`;
      for (const s of L.systems) {
        const sc = L.scenes[s.scene]; if (!sc) continue;
        const svg = makeSvg(sc, 'scene thumb');
        if (s.thumb) svg.setAttribute('viewBox', s.thumb.join(' '));
        svg.style.pointerEvents = 'none';
        $(`[data-thumb="${s.id}"]`, main).appendChild(svg);
      }
    },
    update(parts, q) {
      if (parts[1] && L.scenes[parts[1]] && explorer.mounted) { explorer.go(parts[1], parts[2]); return true; }
      return false;
    },
    leave() { explorer.unmount(); L.tip(null); }
  };

  /* ---------- explorer ---------- */
  const explorer = {
    mounted: false, sceneId: null, sel: null, mode: 'info', labels: true, busy: false, svg: null,
    mount(main, sceneId, partId) {
      this.mounted = true; this.mode = 'info';
      this.labels = L.store.get('labels', innerWidth > 760);
      main.innerHTML = h`
        <section class="explorer view">
          <div class="ex-stage">
            <nav class="ex-crumbs" aria-label="You are here"></nav>
            <div class="ex-canvas" id="exCanvas"></div>
            <div class="ex-tools">
              <button class="btn btn-ghost btn-sm" type="button" id="exLabels" aria-pressed="${this.labels}">${icon.tag}<span>${this.labels ? 'Hide labels' : 'Show labels'}</span></button>
              <a class="btn btn-ghost btn-sm" href="#/body">${icon.map}All systems</a>
            </div>
          </div>
          <aside class="ex-panel" id="exPanel" aria-live="polite"></aside>
        </section>`;
      this.canvas = $('#exCanvas', main); this.panel = $('#exPanel', main); this.crumbs = $('.ex-crumbs', main);
      $('#exLabels', main).addEventListener('click', e => {
        this.labels = !this.labels; L.store.set('labels', this.labels);
        const b = e.currentTarget; b.setAttribute('aria-pressed', this.labels); $('span', b).textContent = this.labels ? 'Hide labels' : 'Show labels';
        this.applyLabels(true);
      });
      this.panel.addEventListener('click', e => this.onPanel(e));
      this.panel.addEventListener('input', e => { if (e.target.matches('.cl-q')) this.drawCondList(); });
      this.onResize = () => { if (this.svg) this.applyLabels(false); };
      addEventListener('resize', this.onResize);
      this.trail = this.defaultTrail(sceneId); this.pending = null;
      this.show(sceneId, partId, 'none');
    },
    unmount() { if (!this.mounted) return; this.mounted = false; removeEventListener('resize', this.onResize); this.svg = null; this.sceneId = null; },

    defaultTrail(sid) { const t = []; let p = L.sceneParent[sid]; while (p) { t.unshift(p); p = L.sceneParent[p.scene]; } return t; },
    go(sceneId, partId) {
      if (this.busy) return;
      if (sceneId === this.sceneId) { this.select(partId || null, false); return; }
      const pend = this.pending; this.pending = null;
      const ti = this.trail.findIndex(t => t.scene === sceneId);
      if (pend && pend.child === sceneId && pend.from === this.sceneId) {
        this.trail.push({ scene: this.sceneId, part: pend.part });
        this.show(sceneId, partId, 'in', pend.part);
      } else if (ti >= 0) {
        const via = this.trail[ti].part;
        this.trail = this.trail.slice(0, ti);
        this.show(sceneId, partId || via, 'out', via);
      } else {
        this.trail = this.defaultTrail(sceneId);
        this.show(sceneId, partId, 'fade');
      }
    },

    async show(sceneId, partId, how, via) {
      const sc = L.scenes[sceneId]; if (!sc) return;
      this.busy = true;
      const old = this.svg, oldLayer = old && old.parentNode;
      const layer = document.createElement('div'); layer.className = 'ex-layer';
      const svg = makeSvg(sc);
      layer.appendChild(svg);
      const prevScene = this.sceneId;
      this.sceneId = sceneId; this.sel = null; this.mode = 'info';
      this.wireSvg(svg);

      if (how === 'in' && old && !reduced()) {
        old.classList.add('zooming');
        const b = bboxOf(partEls(old, via));
        const from = old.getAttribute('viewBox').split(/\s+/).map(Number);
        const target = b ? zoomBox(b, from, 1.25) : from;
        const r = this.canvas.getBoundingClientRect();
        const pt = b ? this.toScreen(old, b.cx, b.cy) : { x: r.width / 2, y: r.height / 2 };
        layer.style.clipPath = `circle(0px at ${pt.x}px ${pt.y}px)`;
        this.canvas.appendChild(layer);
        this.prepSvg(svg, sc);
        const R = Math.hypot(Math.max(pt.x, r.width - pt.x), Math.max(pt.y, r.height - pt.y));
        const zoom = animVB(old, from, target, 620);
        await new Promise(res => setTimeout(res, 300));
        oldLayer.animate([{ filter: 'blur(0)', opacity: 1 }, { filter: 'blur(6px)', opacity: .2 }], { duration: 520, fill: 'forwards', easing: 'ease-in' });
        svg.animate([{ transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 760, easing: 'cubic-bezier(.2,.7,.1,1)' });
        const iris = layer.animate([{ clipPath: `circle(0px at ${pt.x}px ${pt.y}px)` }, { clipPath: `circle(${R}px at ${pt.x}px ${pt.y}px)` }], { duration: 760, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
        await Promise.all([zoom, iris.finished]);
        layer.style.clipPath = ''; iris.cancel();
        oldLayer.remove();
      } else if (how === 'out' && old && !reduced()) {
        this.canvas.insertBefore(layer, oldLayer);
        this.prepSvg(svg, sc, true);
        const full = svg.getAttribute('viewBox').split(/\s+/).map(Number);
        const b = bboxOf(partEls(svg, via));
        const start = b ? zoomBox(b, full, 1.25) : full;
        svg.setAttribute('viewBox', vbStr(start));
        svg.classList.add('zooming');
        const r = this.canvas.getBoundingClientRect();
        const R = Math.hypot(r.width, r.height) / 2;
        const close = oldLayer.animate([{ clipPath: `circle(${R}px at 50% 50%)`, opacity: 1 }, { clipPath: `circle(0px at 50% 50%)`, opacity: .6 }], { duration: 560, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
        layer.animate([{ filter: 'blur(5px)', opacity: .3 }, { filter: 'blur(0)', opacity: 1 }], { duration: 640, easing: 'ease-out' });
        await close.finished;
        oldLayer.remove();
        await animVB(svg, start, full, 600);
        svg.classList.remove('zooming');
      } else {
        this.canvas.appendChild(layer);
        this.prepSvg(svg, sc);
        if (oldLayer) {
          if (!reduced()) { layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }); await oldLayer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished; }
          oldLayer.remove();
        }
      }
      this.busy = false;
      if (!this.mounted || this.sceneId !== sceneId || !this.canvas.isConnected) return;
      this.svg = svg;
      this.renderCrumbs();
      this.applyLabels(false);
      this.select(partId && sc.parts.includes(partId) ? partId : null, false);
      if (prevScene === null && partId) this.flash(partId);
    },

    prepSvg(svg, sc, keepVB) {
      svg.classList.toggle('nolabels', !this.labels);
      if (this.labels) svg.setAttribute('viewBox', vbStr(layoutLabels(svg, sc, null)));
      else svg.setAttribute('viewBox', sc.vb.join(' '));
    },
    applyLabels(animate) {
      const svg = this.svg; if (!svg) return;
      const sc = L.scenes[this.sceneId];
      const from = svg.getAttribute('viewBox').split(/\s+/).map(Number);
      let to = sc.vb.slice();
      if (this.labels) to = layoutLabels(svg, sc, this.sel);
      svg.classList.toggle('nolabels', !this.labels);
      animVB(svg, from, to, animate ? 420 : 0);
    },
    toScreen(svg, x, y) {
      const m = svg.getScreenCTM(), c = this.canvas.getBoundingClientRect();
      if (!m) return { x: c.width / 2, y: c.height / 2 };
      const p = svg.createSVGPoint(); p.x = x; p.y = y; const s = p.matrixTransform(m);
      return { x: s.x - c.left, y: s.y - c.top };
    },
    flash(id) {
      const svg = this.svg; if (!svg || reduced()) return;
      const b = bboxOf(partEls(svg, id)); if (!b) return;
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', b.cx); c.setAttribute('cy', b.cy); c.setAttribute('r', Math.max(b.w, b.h) * .6 + 4);
      c.setAttribute('class', 'pulse'); c.style.transformOrigin = b.cx + 'px ' + b.cy + 'px'; c.style.transformBox = 'view-box';
      $('.art', svg).appendChild(c); setTimeout(() => c.remove(), 3600);
    },

    wireSvg(svg) {
      let hov = null;
      const setHov = id => {
        if (hov === id) return;
        if (hov) { partEls(svg, hov).forEach(e => e.classList.remove('hov')); const lg = $(`[data-l="${CSS.escape(hov)}"]`, svg); if (lg) lg.classList.remove('hov'); }
        hov = id;
        if (id) { partEls(svg, id).forEach(e => e.classList.add('hov')); const lg = $(`[data-l="${CSS.escape(id)}"]`, svg); if (lg) lg.classList.add('hov'); }
      };
      const idAt = t => { const p = t.closest('[data-s]') || t.closest('[data-l]'); return p ? (p.dataset.s || p.dataset.l) : null; };
      svg.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch') return;
        const id = idAt(e.target); setHov(id);
        if (id) {
          const inside = L.insideOf(this.sceneId, id);
          L.tip(`${esc(structName(id))}${inside ? `<small>Double-click to go inside</small>` : ''}`, e.clientX, e.clientY);
        } else L.tip(null);
      });
      svg.addEventListener('pointerleave', () => { setHov(null); L.tip(null); });
      let lastTap = { id: null, t: 0 };
      const tryEnter = id => {
        if (!id) return;
        if (L.insideOf(this.sceneId, id)) { if (this.sel !== id) this.select(id, true); this.enter(id); }
        else L.toast('There is no closer view of the ' + structName(id).toLowerCase());
      };
      svg.addEventListener('pointerup', e => {
        if (e.pointerType !== 'touch') return;
        const id = idAt(e.target), now = performance.now();
        if (id && lastTap.id === id && now - lastTap.t < 340) { lastTap = { id: null, t: 0 }; tryEnter(id); }
        else lastTap = { id, t: now };
      });
      svg.addEventListener('click', e => {
        if (this.busy || e.detail > 1) return;
        const id = idAt(e.target);
        this.select(id && id !== this.sel ? id : null, true);
      });
      svg.addEventListener('dblclick', e => {
        const id = idAt(e.target);
        if (id) { e.preventDefault(); tryEnter(id); }
      });
    },

    select(id, push) {
      const svg = this.svg; if (!svg) return;
      this.sel = id; this.mode = 'info';
      $$('[data-s].sel', svg).forEach(e => e.classList.remove('sel'));
      $$('[data-l].on', svg).forEach(e => e.classList.remove('on'));
      svg.classList.toggle('has-sel', !!id);
      if (id) {
        partEls(svg, id).forEach(e => e.classList.add('sel'));
        const lg = $(`[data-l="${CSS.escape(id)}"]`, svg); if (lg) lg.classList.add('on');
      }
      if (push) history.replaceState(null, '', '#/body/' + this.sceneId + (id ? '/' + id : ''));
      this.renderPanel();
    },
    enter(id) {
      const child = L.insideOf(this.sceneId, id); if (!child || this.busy) return;
      L.tip(null); this.pending = { from: this.sceneId, part: id, child };
      if (this.sel !== id) history.replaceState(null, '', '#/body/' + this.sceneId + '/' + id);
      location.hash = '#/body/' + child;
    },

    renderCrumbs() {
      const items = this.trail.map(t => `<a href="#/body/${t.scene}/${t.part}">${esc(L.scenes[t.scene].crumb || L.scenes[t.scene].name)}</a><i></i>`);
      const sc = L.scenes[this.sceneId];
      this.crumbs.innerHTML = `<a href="#/body">Body</a><i></i>` + items.join('') + `<span>${esc(sc.crumb || sc.name)}</span>`;
    },

    renderPanel() {
      const sc = L.scenes[this.sceneId]; const sys = sysOf(sc);
      const parts = sc.parts.slice().sort((a, b) => structName(a).localeCompare(structName(b)));
      const partBtns = `<div class="ex-list-h">In this view</div><div class="ex-parts">${parts.map(p => `<button type="button" data-part="${p}" aria-pressed="${p === this.sel}" class="${L.insideOf(this.sceneId, p) ? 'has-in' : ''}">${esc(structName(p))}</button>`).join('')}</div>`;
      let html;
      if (this.mode === 'conds') { html = this.condPanelHtml(); }
      else if (this.sel) {
        const st = L.struct[this.sel] || { name: structName(this.sel), kind: 'Structure', desc: '', clin: '' };
        const ci = L.insideOf(this.sceneId, this.sel), child = ci && L.scenes[ci];
        const n = L.condsFor(this.sel, this.sceneId).length;
        html = h`
          <button class="ex-back" type="button" data-act="deselect">${icon.left}${esc(sc.name)}</button>
          <p class="ex-kind">${esc(st.kind)}</p>
          <div class="ex-title-row"><h2 class="ex-title">${esc(st.name)}</h2>${L.bmBtn('struct', this.sel, st.name)}</div>
          ${st.desc ? `<p class="ex-text">${L.gl(st.desc, { skip: st.name })}</p>` : ''}
          ${st.clin ? `<div class="ex-clin"><b>Why it matters clinically</b>${L.gl(st.clin, { skip: st.name })}</div>` : ''}
          <div class="ex-actions">
            ${child ? `<button class="btn btn-primary" type="button" data-act="enter"><span>${icon.enter} Go inside: ${esc(child.crumb || child.name)}</span></button>` : ''}
            <button class="btn btn-ghost" type="button" data-act="conds" ${n ? '' : 'disabled'}><span>Show conditions</span><span class="n">${n}</span></button>
          </div>
          ${partBtns}`;
      } else {
        const n = L.condsForScene(this.sceneId).length;
        const intro = sc.system && sys ? sys.blurb : sc.intro;
        const paras = [].concat(intro || []).map(p => `<p class="ex-text">${L.gl(p)}</p>`).join('');
        const parent = this.trail[this.trail.length - 1];
        html = h`
          <p class="ex-kind">${sc.system ? 'Body system' : esc(sc.kind || ('Inside the ' + structName(parent ? parent.part : '').toLowerCase()))}</p>
          <h2 class="ex-title">${esc(sc.system && sys ? sys.name : sc.name)}</h2>
          ${sc.sub ? `<p class="faint" style="margin-top:6px">${esc(sc.sub)}</p>` : ''}
          ${paras}
          <div class="ex-actions">
            <button class="btn btn-ghost" type="button" data-act="conds" ${n ? '' : 'disabled'}><span>${sc.system ? 'Conditions in this system' : 'Conditions in this view'}</span><span class="n">${n}</span></button>
          </div>
          <p class="faint" style="margin-top:18px;font-size:14px">Click a structure to read about it. Double-click (or double-tap) anything marked ⊕ to zoom inside it.</p>
          ${partBtns}`;
      }
      this.panel.innerHTML = `<div class="ex-panel-in">${html}</div>`;
      this.panel.scrollTop = 0;
      if (this.mode === 'conds') this.drawCondList();
    },

    condPanelHtml() {
      const sc = L.scenes[this.sceneId];
      const title = this.sel ? structName(this.sel) : (sc.system && sysOf(sc) ? sysOf(sc).name : sc.name);
      const mode = L.store.get('condMode', 'summary');
      return h`
        <button class="ex-back" type="button" data-act="info">${icon.left}${esc(title)}</button>
        <p class="ex-kind">Conditions</p>
        <h2 class="ex-title">${esc(title)}</h2>
        <div class="cl-head" style="margin-top:16px">
          <label class="field" style="height:40px;flex:1 1 180px">${icon.search}<span class="vh">Filter conditions</span><input class="cl-q" type="search" placeholder="Filter" autocomplete="off"></label>
          <div class="seg" role="group" aria-label="Detail level"><button type="button" data-cmode="summary" aria-pressed="${mode === 'summary'}">Summary</button><button type="button" data-cmode="full" aria-pressed="${mode === 'full'}">Full</button></div>
        </div>
        <p class="faint cl-n" style="font-size:13px;margin-top:10px"></p>
        <div class="cl-list" id="clList"></div>`;
    },
    drawCondList() {
      const list = this.sel ? L.condsFor(this.sel, this.sceneId) : L.condsForScene(this.sceneId);
      const q = norm(($('.cl-q', this.panel) || {}).value);
      const mode = L.store.get('condMode', 'summary');
      const items = list.filter(c => !q || norm(c.name + ' ' + c.aka.join(' ') + ' ' + c.sum).includes(q)).sort((a, b) => b.f - a.f || a.name.localeCompare(b.name));
      $('.cl-n', this.panel).textContent = items.length + (items.length === 1 ? ' condition' : ' conditions') + ', most common first';
      $('#clList', this.panel).innerHTML = items.map(c => h`
        <div class="cl-item" data-c="${c.id}">
          <div class="cl-row"><button class="cl-btn" type="button" aria-expanded="false"><span><b>${esc(c.name)}</b> <span class="dots" aria-label="Commonness ${c.f} of 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= c.f ? 'on' : ''}"></i>`).join('')}</span></span>${icon.chev}</button>${L.bmBtn('cond', c.id, c.name)}</div>
          <div class="cl-body"><div><div class="cl-inner">
            <p>${L.gl(c.sum, { skip: c.name })}</p>
            ${mode === 'full' ? L.condSections(c, 'full', c.name) : L.condSections(c, 'summary', c.name)}
            <button class="open-full" type="button" data-open="${c.id}">Open the full write-up</button>
          </div></div></div>
        </div>`).join('') || '<div class="empty"><strong>Nothing listed here</strong>Try the parent structure or the whole system.</div>';
    },

    onPanel(e) {
      const t = e.target;
      const part = t.closest('[data-part]');
      if (part) { this.select(part.dataset.part === this.sel ? null : part.dataset.part, true); this.flash(part.dataset.part); return; }
      const act = t.closest('[data-act]');
      if (act) {
        const a = act.dataset.act;
        if (a === 'deselect') this.select(null, true);
        else if (a === 'enter') this.enter(this.sel);
        else if (a === 'conds') { this.mode = 'conds'; this.renderPanel(); }
        else if (a === 'info') { this.mode = 'info'; this.renderPanel(); }
        return;
      }
      const cm = t.closest('[data-cmode]');
      if (cm) { L.store.set('condMode', cm.dataset.cmode); $$('[data-cmode]', this.panel).forEach(b => b.setAttribute('aria-pressed', b === cm)); const open = $$('.cl-item.open', this.panel).map(x => x.dataset.c); this.drawCondList(); open.forEach(id => { const el = $(`.cl-item[data-c="${id}"]`, this.panel); if (el) { el.classList.add('open'); $('.cl-btn', el).setAttribute('aria-expanded', 'true'); } }); return; }
      const of = t.closest('[data-open]');
      if (of) { L.openCondition(of.dataset.open); return; }
      const cb = t.closest('.cl-btn');
      if (cb) { const it = cb.closest('.cl-item'); const o = it.classList.toggle('open'); cb.setAttribute('aria-expanded', o); }
    }
  };

  /* ---------- daily lens: close-up with a zoom-out trail ---------- */
  const ICON_OUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8 11h6"/></svg>';
  const ICON_BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8 11h6M11 8v6"/></svg>';
  const sq = (cx, cy, side) => [cx - side / 2, cy - side / 2, side, side];
  const levelName = lv => {
    const sc = L.scenes[lv.scene];
    if (lv.mode === 'close') return structName(lv.part);
    if (lv.mode === 'body') return 'Whole body';
    return sc.system && L.sys[sc.sys] ? L.sys[sc.sys].name : (sc.crumb || sc.name);
  };
  L.mountLens = (lens, ctrl, sceneId, partId) => {
    if (!lens || !L.scenes[sceneId]) return;
    const levels = [{ scene: sceneId, part: partId, mode: 'close' }, { scene: sceneId, part: partId, mode: 'scene' }];
    let sid = sceneId, p = L.sceneParent[sid];
    const seen = new Set([sid]);
    while (p && !seen.has(p.scene)) { levels.push({ scene: p.scene, part: p.part, mode: 'scene' }); seen.add(p.scene); sid = p.scene; p = L.sceneParent[sid]; }
    const top = L.scenes[sid];
    if (top.system && top.vb[3] < 900) levels.push({ scene: sid, part: levels[levels.length - 1].part, mode: 'body' });

    const host = document.createElement('div'); host.className = 'lens-stage';
    lens.innerHTML = ''; lens.appendChild(host);
    let cur = -1, svg = null, busy = false;
    const vbFor = (lv, el) => {
      const sc = L.scenes[lv.scene];
      if (lv.mode === 'body') return sq(200, 492, 1040);
      if (lv.mode === 'scene') { const [x, y, w, h] = sc.vb; return sq(x + w / 2, y + h / 2, Math.max(w, h) * 1.16); }
      const b = bboxOf(partEls(el, lv.part));
      if (!b) return vbFor(Object.assign({}, lv, { mode: 'scene' }), el);
      return sq(b.cx, b.cy, Math.max(b.w, b.h, Math.min(sc.vb[2], sc.vb[3]) * 0.42) * 1.6);
    };
    const mark = (el, part) => { el.classList.add('has-sel'); $$('[data-s].sel', el).forEach(e => e.classList.remove('sel')); partEls(el, part).forEach(e => e.classList.add('sel')); };
    async function go(i) {
      if (busy || i === cur || i < 0 || i >= levels.length) return;
      busy = true;
      const lv = levels[i], outward = i > cur;
      if (!svg || svg.dataset.scene !== lv.scene) {
        const next = makeSvg(L.scenes[lv.scene], 'scene lens-art');
        next.dataset.scene = lv.scene; next.style.pointerEvents = 'none';
        const layer = document.createElement('div'); layer.className = 'lens-layer'; layer.appendChild(next); host.appendChild(layer);
        mark(next, lv.part);
        const target = vbFor(lv, next);
        if (svg && !reduced()) {
          const start = vbFor(Object.assign({}, lv, { mode: outward ? 'close' : 'scene' }), next);
          next.setAttribute('viewBox', vbStr(start));
          const old = svg.parentNode;
          layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
          old.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: outward ? 'scale(.8)' : 'scale(1.2)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' }).finished.then(() => old.remove());
          svg = next;
          await animVB(next, start, target, 850);
        } else {
          next.setAttribute('viewBox', vbStr(target));
          if (svg) svg.parentNode.remove();
          svg = next;
        }
      } else {
        mark(svg, lv.part);
        await animVB(svg, svg.getAttribute('viewBox').split(/\s+/).map(Number), vbFor(lv, svg), 800);
      }
      cur = i; busy = false;
      if (ctrl) drawCtrl();
    }
    function drawCtrl() {
      ctrl.hidden = false;
      const trail = levels.map((lv, i) => ({ n: levelName(lv), i })).reverse();
      ctrl.innerHTML = `<nav class="lens-trail" aria-label="Zoom level">${trail.map((t, k) => `<span class="lt">${k ? '<i aria-hidden="true">›</i>' : ''}<button type="button" data-lv="${t.i}"${t.i === cur ? ' aria-current="true"' : ''}>${esc(t.n)}</button></span>`).join('')}</nav>
        <div class="lens-btns">
          <button type="button" class="btn btn-ghost btn-sm" data-lz="out" ${cur >= levels.length - 1 ? 'disabled' : ''}>${ICON_OUT}Zoom out</button>
          <button type="button" class="btn btn-quiet btn-sm" data-lz="back" ${cur === 0 ? 'disabled' : ''}>${ICON_BACK}Back to start</button>
        </div>`;
    }
    if (ctrl) ctrl.onclick = e => {
      const b = e.target.closest('[data-lz],[data-lv]'); if (!b || busy) return;
      if (b.dataset.lv !== undefined) go(+b.dataset.lv);
      else go(b.dataset.lz === 'out' ? cur + 1 : 0);
    };
    go(0);
  };
})();
