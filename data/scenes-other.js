/* Drill-down scenes: lymph node, female pelvis, breast, male pelvis, skin */
(() => {
  const L = window.L;
  const tube = (cls, w, d, extra = '') => `<path class="tb ${cls}" stroke-width="${w}" d="${d}" ${extra}/>`;

  /* ---------------- LYMPH NODE ---------------- */
  const bean = 'M300,70 C430,70 520,150 520,250 C520,350 430,430 300,430 C230,430 190,400 180,360 C176,330 200,300 200,250 C200,200 176,170 180,140 C190,100 230,70 300,70Z';
  L.addScene({
    id: 'lymph-node', sys: 'lymph', name: 'Lymph node', sub: 'Cut through the middle', vb: [40, 40, 540, 420],
    intro: ['Lymph nodes are bean-shaped filters, usually a few millimetres long, strung along lymphatic vessels. Lymph trickles in through several vessels on the curved side, percolates through the node and leaves through one at the dimple (hilum).',
      'Inside, B cells gather in follicles and T cells in the deeper paracortex, ready to meet any microbe or abnormal cell the lymph carries in. That is why nodes swell during infection, and why cancers are staged partly by whether they have reached them.'],
    svg: `
      <g data-s="afferent-lymphatic" data-a="460,90">${tube('tb-lym', 6, 'M400,40 C410,60 420,70 430,84 M540,150 C520,160 512,166 500,172 M560,300 C540,300 526,300 514,302 M480,460 C470,440 462,428 454,414')}</g>
      <g data-s="hilum-vessels" data-a="150,260">${tube('tb-art', 7, 'M60,240 L196,244')}${tube('tb-ven', 7, 'M60,262 L196,258')}</g>
      <g data-s="efferent-lymphatic" data-a="120,290">${tube('tb-lym', 8, 'M196,282 C150,290 110,296 60,300')}</g>
      <g data-s="node-capsule" data-a="300,64"><path class="f-skin2 s" d="${bean}"/></g>
      <g data-s="subcapsular-sinus" data-a="440,120"><path class="f-fld s" d="M300,82 C420,82 506,156 506,250 C506,344 420,418 300,418 C238,418 204,392 194,356 C190,330 212,300 212,250 C212,200 190,170 194,144 C204,108 238,82 300,82Z"/></g>
      <g data-s="paracortex" data-a="430,320"><path class="f-lym s" style="opacity:.55" d="M300,96 C412,96 492,164 492,250 C492,336 412,404 300,404 C244,404 216,380 208,350 C204,328 226,300 226,250 C226,200 204,172 208,150 C216,120 244,96 300,96Z"/></g>
      <g data-s="medulla-node" data-a="270,250"><path class="f-org2 s" style="opacity:.75" d="M240,170 C300,160 340,200 340,250 C340,300 300,340 240,330 C226,300 236,280 236,250 C236,220 226,200 240,170Z"/>${tube('tb-org', 3, 'M244,190 C270,210 290,230 300,250 M244,310 C270,290 290,270 300,250 M250,250 L320,250')}</g>
      <g data-s="node-follicle" data-a="420,170">${[[330, 110], [410, 130], [470, 190], [482, 270], [454, 350], [380, 390], [300, 392]].map(([x, y]) => `<circle class="f-lym2 s" cx="${x}" cy="${y}" r="26"/><circle class="f-lym" cx="${x}" cy="${y}" r="12"/>`).join('')}</g>`
  });

  /* ---------------- FEMALE PELVIS ---------------- */
  L.addScene({
    id: 'female-pelvis', sys: 'repro-f', name: 'Uterus, tubes and ovaries', crumb: 'Uterus and ovaries', sub: 'Viewed from the front, opened to show the layers', vb: [20, 30, 560, 450],
    intro: ['The uterus is a thick-walled muscular organ about the size of a pear. Its lining, the endometrium, thickens each month under oestrogen and progesterone and is shed as a period if no embryo implants.',
      'Each month a follicle in one ovary matures and releases an egg, which is swept into the fallopian tube by its finger-like fimbriae. Fertilisation normally happens in the widest part of the tube, the ampulla, and an embryo that implants there instead of the uterus is an ectopic pregnancy.'],
    svg: `
      <g data-s="fallopian-tube" data-a="170,140">${tube('tb-mus', 12, 'M246,152 C210,130 170,120 130,140 C112,150 104,166 106,184')}${tube('tb-mus', 12, 'M354,152 C390,130 430,120 470,140 C488,150 496,166 494,184')}</g>
      <g data-s="fimbriae" data-a="92,196">${tube('tb-mus', 3, 'M106,184 L92,200 M106,184 L100,206 M106,184 L112,206 M106,184 L120,200')}${tube('tb-mus', 3, 'M494,184 L508,200 M494,184 L500,206 M494,184 L488,206 M494,184 L480,200')}</g>
      <g data-s="ovary" data-a="130,236"><ellipse class="f-gld s" cx="132" cy="236" rx="40" ry="26"/><ellipse class="f-gld s" cx="468" cy="236" rx="40" ry="26"/></g>
      <g data-s="ovarian-follicle" data-a="460,226">${[[118, 230, 8], [142, 244, 5], [458, 228, 12], [480, 244, 5]].map(([x, y, r]) => `<circle class="f-fld s" cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <g data-s="corpus-luteum" data-a="150,226"><circle class="f-nrv s" cx="150" cy="226" r="9"/></g>
      <g data-s="uterus" data-a="300,90"><path class="f-mus s" d="M230,120 C230,80 370,80 370,120 C376,200 350,280 324,320 L276,320 C250,280 224,200 230,120Z"/></g>
      <g data-s="myometrium" data-a="352,200"><path class="f-mus2 s" style="opacity:.8" d="M244,124 C246,96 354,96 356,124 C360,196 340,268 318,306 L282,306 C260,268 240,196 244,124Z"/></g>
      <g data-s="endometrium" data-a="300,170"><path class="f-muc s" d="M262,128 L338,128 C334,180 316,240 304,284 L296,284 C284,240 266,180 262,128Z"/><path class="f-paper" style="opacity:.6" d="M276,136 L324,136 C320,178 308,226 300,262 C292,226 280,178 276,136Z"/></g>
      <g data-s="cervix" data-a="300,346"><path class="f-mus2 s" d="M276,320 L324,320 L328,370 L272,370Z"/>${tube('tb-muc', 3, 'M300,290 L300,370')}</g>
      <g data-s="vagina" data-a="300,420"><path class="f-muc s" d="M266,370 L334,370 L344,470 L256,470Z"/><path class="f-paper" style="opacity:.6" d="M290,372 L310,372 L316,468 L284,468Z"/></g>`
  });

  /* ---------------- BREAST ---------------- */
  L.addScene({
    id: 'breast', sys: 'repro-f', name: 'Breast', sub: 'Side view, cut through the nipple', vb: [20, 20, 560, 460],
    intro: ['The adult breast is mostly fat, with 15 to 20 lobes of milk-producing glands arranged like the spokes of a wheel. Each lobe drains through its own lactiferous duct to the nipple, and fibrous suspensory ligaments give the breast its shape.',
      'Most breast cancers start in the cells lining the ducts or lobules. Lymph from the breast drains mainly to the nodes in the armpit, which is why these are checked when cancer is found.'],
    svg: `
      <g data-s="ribcage" data-a="60,250">${[90, 160, 230, 300, 370].map(y => `<ellipse class="f-bone s" cx="60" cy="${y}" rx="22" ry="26"/>`).join('')}</g>
      <g data-s="pectoralis-major" data-a="120,250"><path class="f-mus s" d="M90,60 C120,70 140,120 146,250 C140,380 120,430 90,440Z"/><path class="ss" d="M104,100 C118,160 122,220 122,250 M104,400 C118,340 122,280 122,250"/></g>
      <g data-s="breast-fat" data-a="250,380"><path class="f-fat s" d="M146,80 C240,90 400,150 470,230 C500,262 500,280 470,300 C400,360 240,420 146,430Z"/></g>
      <g data-s="suspensory-ligaments" data-a="250,130">${tube('tb-crt', 1.6, 'M150,110 C230,120 330,150 420,200 M150,400 C230,388 330,354 420,300 M150,170 C240,170 330,190 400,226 M150,340 C240,340 330,320 400,280')}</g>
      <g data-s="breast-lobule" data-a="300,190">${[[260, 170], [320, 200], [250, 330], [320, 300], [210, 250], [370, 250], [290, 140], [290, 360]].map(([x, y]) => `<circle class="f-gld s" cx="${x}" cy="${y}" r="18"/><circle class="f-gld2" cx="${x - 6}" cy="${y - 4}" r="5"/><circle class="f-gld2" cx="${x + 6}" cy="${y + 4}" r="5"/>`).join('')}</g>
      <g data-s="lactiferous-duct" data-a="410,232">${tube('tb-gld', 3, 'M272,174 C340,200 400,230 470,250 M330,204 C380,224 420,240 470,250 M262,326 C340,300 400,272 470,252 M330,296 C380,280 420,264 470,252 M226,250 L470,250 M380,250 L470,250 M300,150 C360,190 420,226 470,248 M300,350 C360,312 420,276 470,252')}</g>
      <g data-s="areola" data-a="476,286"><path class="f-mus2 s" d="M462,224 C478,232 490,244 494,250 C490,256 478,268 462,276 C466,266 468,258 468,250 C468,242 466,234 462,224Z"/></g>
      <g data-s="nipple" data-a="500,250"><rect class="f-mus2 s" x="488" y="240" width="18" height="20" rx="6"/></g>
      <g data-s="axillary-nodes" data-a="200,50">${[[180, 46], [200, 40], [222, 50], [196, 60]].map(([x, y]) => `<ellipse class="f-lym2 s" cx="${x}" cy="${y}" rx="9" ry="6"/>`).join('')}${tube('tb-lym', 1.6, 'M260,170 C240,120 220,80 206,58')}</g>`
  });

  /* ---------------- MALE PELVIS ---------------- */
  L.addScene({
    id: 'male-pelvis', sys: 'repro-m', name: 'Male pelvis', sub: 'Side view, cut down the midline, front to the left', vb: [20, 20, 560, 470],
    intro: ['The prostate wraps around the urethra just below the bladder, with the rectum directly behind it, which is why a doctor can feel it with a finger examination. Benign enlargement grows from the central transition zone and squeezes the urethra; most cancers start in the outer peripheral zone.',
      'Sperm made in the testes mature in the epididymis, travel up the vas deferens and mix with fluid from the seminal vesicles and prostate. The testes hang outside the body because sperm production needs a temperature about 2 to 3 °C below core.'],
    svg: `
      <g data-s="pubic-symphysis" data-a="140,180"><path class="f-bone s" d="M120,140 C140,130 160,140 162,170 C164,200 152,226 132,226 C116,224 110,200 112,176Z"/></g>
      <g data-s="rectum" data-a="470,230">${tube('tb-org', 40, 'M480,20 C480,120 470,200 440,280 C420,330 400,360 380,400')}</g>
      <g data-s="bladder" data-a="280,110"><path class="f-muc s" d="M200,120 C200,60 360,50 380,110 C392,150 370,190 330,200 L270,200 C220,192 200,160 200,120Z"/></g>
      <g data-s="seminal-vesicle" data-a="398,190"><path class="f-gld s" d="M372,176 C392,166 418,170 424,186 C426,198 410,206 390,204 C376,202 368,190 372,176Z"/></g>
      <g data-s="prostate" data-a="330,250"><path class="f-gld2 s" d="M264,206 C290,196 340,196 366,210 C380,236 370,276 340,290 C320,298 290,296 274,284 C254,268 250,230 264,206Z"/></g>
      <g data-s="prostate-peripheral-zone" data-a="360,262"><path class="f-gld s" style="opacity:.9" d="M340,210 C362,214 372,240 366,262 C360,280 346,290 326,292 C334,276 340,256 340,236Z"/></g>
      <g data-s="prostate-transition-zone" data-a="298,236"><ellipse class="f-gld s" style="filter:brightness(1.08)" cx="300" cy="238" rx="22" ry="20"/></g>
      <g data-s="vas-deferens" data-a="240,330">${tube('tb-mus', 4, 'M250,420 C240,360 220,300 230,250 C240,214 300,180 380,180 C400,184 400,200 360,220 L320,250')}</g>
      <g data-s="urethra" data-a="290,330">${tube('tb-muc', 5, 'M300,200 L304,290 C304,320 290,340 260,352 C220,368 180,372 120,380')}</g>
      <g data-s="corpus-cavernosum" data-a="170,360"><path class="f-skin2 s" d="M260,330 C220,340 160,346 80,350 C64,352 62,366 80,368 C160,368 220,364 262,352Z"/></g>
      <g data-s="corpus-spongiosum" data-a="150,384"><path class="f-muc s" style="opacity:.8" d="M260,356 C220,370 160,376 90,378 C76,380 74,394 90,394 C160,394 220,388 262,372Z"/></g>
      <g data-s="pampiniform-plexus" data-a="232,400">${tube('tb-ven', 2, 'M240,420 C232,400 246,390 236,372 M248,420 C256,400 242,390 252,370 M232,420 C224,402 236,392 228,376')}</g>
      <g data-s="tunica-vaginalis" data-a="296,470"><ellipse class="f-fld s" cx="268" cy="452" rx="44" ry="36"/></g>
      <g data-s="testis" data-a="262,456"><ellipse class="f-org s" cx="262" cy="452" rx="30" ry="24"/></g>
      <g data-s="epididymis" data-a="300,440">${tube('tb-org2', 7, 'M276,428 C300,424 312,440 304,460 C298,474 286,478 276,474')}</g>`
  });

  /* ---------------- SKIN ---------------- */
  const coil = (x, y) => `M${x},${y} c-12,4 -12,14 0,16 c12,2 12,12 0,16 c-12,4 -12,14 0,16 c12,2 14,10 4,14`;
  L.addScene({
    id: 'skin-section', sys: 'skin', name: 'Skin', sub: 'A block of skin from the surface down to the fat', vb: [20, 20, 560, 480],
    intro: ['Skin has three layers. The epidermis is a waterproof shield of cells that are born at its base, flatten as they rise and are shed from the surface about four weeks later. The dermis beneath is a tough, elastic mesh of collagen carrying blood vessels, nerves, glands and hair follicles.',
      'The deepest layer, the hypodermis, is fat that insulates and cushions. Melanocytes at the base of the epidermis make the pigment melanin, and are the cells that give rise to melanoma.'],
    svg: `
      <g data-s="hypodermis" data-a="300,450"><rect class="f-fat s" x="40" y="380" width="520" height="100"/>${[[100, 420], [180, 440], [260, 420], [340, 446], [420, 424], [500, 444]].map(([x, y]) => `<ellipse class="ss" cx="${x}" cy="${y}" rx="34" ry="22"/>`).join('')}</g>
      <g data-s="dermis" data-a="500,300"><path class="f-skin2 s" d="M40,140 C60,130 70,150 90,140 C110,130 120,150 140,140 C160,130 170,150 190,140 C210,130 220,150 240,140 C260,130 270,150 290,140 C310,130 320,150 340,140 C360,130 370,150 390,140 C410,130 420,150 440,140 C460,130 470,150 490,140 C510,130 520,150 560,140 L560,380 L40,380Z"/></g>
      <g data-s="dermal-vessels" data-a="420,300">${tube('tb-art', 3, 'M40,330 C140,320 260,340 380,326 C440,320 500,330 560,322 M120,326 C120,260 124,200 130,150 M300,334 C300,260 300,200 304,150')}${tube('tb-ven', 3, 'M40,350 C140,342 260,360 380,346 C440,340 500,350 560,344 M140,346 C140,270 142,210 146,152 M320,354 C320,270 318,210 320,152')}</g>
      <g data-s="sensory-receptors" data-a="460,360"><ellipse class="f-nrv s" cx="250" cy="150" rx="6" ry="10"/><ellipse class="f-nrv s" cx="470" cy="360" rx="22" ry="14"/><ellipse class="f-nrv2" cx="470" cy="360" rx="12" ry="7"/>${tube('tb-nrv2', 2, 'M470,374 L470,400 M250,160 C252,220 260,300 272,380')}</g>
      <g data-s="sweat-gland" data-a="390,330">${tube('tb-gld', 3, 'M390,92 C392,150 386,220 394,300')}<path class="tb tb-gld" stroke-width="5" d="${coil(394, 300)}"/></g>
      <g data-s="hair-follicle" data-a="180,330"><path class="f-skin s" d="M164,140 L160,340 C160,360 196,360 196,340 L192,140Z"/><circle class="f-org2 s" cx="178" cy="350" r="12"/></g>
      <g data-s="hair" data-a="178,40">${tube('tb-ink', 5, 'M178,350 L178,96 C178,70 172,48 160,30', 'style="stroke:var(--t-hair)"')}</g>
      <g data-s="sebaceous-gland" data-a="214,200"><path class="f-fat s" d="M194,190 C210,176 236,182 236,202 C236,222 210,226 196,214Z"/></g>
      <g data-s="arrector-pili" data-a="150,240">${tube('tb-mus', 5, 'M164,270 C140,240 120,200 104,150')}</g>
      <g data-s="stratum-basale" data-a="90,138">${tube('tb-org', 5, 'M40,138 C60,128 70,148 90,138 C110,128 120,148 140,138 C160,128 170,148 190,138 C210,128 220,148 240,138 C260,128 270,148 290,138 C310,128 320,148 340,138 C360,128 370,148 390,138 C410,128 420,148 440,138 C460,128 470,148 490,138 C510,128 520,148 560,138')}</g>
      <g data-s="melanocyte" data-a="330,134">${[[110, 134], [330, 134], [460, 136]].map(([x, y]) => `<circle class="s" style="fill:var(--t-hair)" cx="${x}" cy="${y}" r="5"/>${tube('tb-ink', 1.4, `M${x},${y} l-10,-14 M${x},${y} l10,-14 M${x},${y} l0,-16`, 'style="stroke:var(--t-hair)"')}`).join('')}</g>
      <g data-s="epidermis" data-a="520,110"><path class="f-skin s" d="M40,90 L560,90 L560,134 C520,144 510,124 490,134 C470,144 460,124 440,134 C420,144 410,124 390,134 C370,144 360,124 340,134 C320,144 310,124 290,134 C270,144 260,124 240,134 C220,144 210,124 190,134 C170,144 160,124 140,134 C120,144 110,124 90,134 C70,144 60,124 40,134Z"/></g>
      <g data-s="stratum-corneum" data-a="460,84"><rect class="f-bone s" x="40" y="78" width="520" height="14"/>${tube('tb-ink', 1, 'M60,84 h40 M140,84 h50 M240,84 h40 M330,84 h50 M430,84 h40 M500,84 h40', 'style="opacity:.4"')}</g>`
  });
})();
