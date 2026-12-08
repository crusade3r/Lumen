/* Drill-down scenes: heart, artery wall, vein, blood, lung, alveoli */
(() => {
  const L = window.L;
  const tube = (cls, w, d, extra = '') => `<path class="tb ${cls}" stroke-width="${w}" d="${d}" ${extra}/>`;
  const rbc = (x, y, r = 11, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><ellipse class="f-art s" cx="${x}" cy="${y}" rx="${r}" ry="${r * .82}"/><ellipse cx="${x}" cy="${y}" rx="${r * .45}" ry="${r * .36}" style="fill:var(--t-art-2);opacity:.45"/></g>`;

  /* ---------------- HEART ---------------- */
  const heartOutline = 'M170,215 C140,230 128,290 150,340 C165,380 190,430 240,480 C290,525 340,555 375,560 C410,560 440,530 460,480 C485,420 490,350 470,300 C455,260 440,230 430,200 C400,185 360,190 340,205 L320,230 C300,215 270,200 240,200 C210,200 185,205 170,215Z';
  L.addScene({
    id: 'heart', sys: 'cardio', name: 'Heart', sub: 'Coronal section, viewed from the front', vb: [96, 40, 430, 540],
    inside: { 'coronary-arteries': 'artery', aorta: 'artery' },
    intro: ['The heart is two pumps side by side. The right atrium and ventricle send blood to the lungs; the left atrium and ventricle send it to the rest of the body. Four valves keep blood moving one way, and an electrical system starting in the sinoatrial node times every beat.',
      'The left ventricle wall is about three times thicker than the right because it pumps against roughly five times the pressure. The heart muscle feeds itself through the coronary arteries, which fill mainly between beats.'],
    svg: `
      <g data-s="pericardium" data-a="476,330"><path class="nofx" style="fill:var(--t-fluid);stroke:var(--t-fluid);stroke-width:22;stroke-linejoin:round" d="${heartOutline}"/></g>
      <g data-s="ivc" data-a="202,548"><path class="f-ven s" d="M186,580 L216,580 L218,340 L190,336Z"/></g>
      <g data-s="svc" data-a="192,100"><path class="f-ven s" d="M176,52 L208,52 L210,214 L178,224Z"/></g>
      <g data-s="pulmonary-veins" data-a="500,262"><path class="f-art s" d="M440,230 L506,222 L506,238 L444,246Z"/><path class="f-art s" d="M444,262 L508,268 L506,284 L440,276Z"/></g>
      <g data-s="pulmonary-trunk" data-a="270,196">
        <path class="f-ven2 s" d="M272,190 C230,184 190,186 146,196 L146,214 C190,206 232,206 274,210Z"/>
        <path class="f-ven2 s" d="M286,186 C330,180 380,182 432,194 L430,212 C380,202 330,202 288,208Z"/>
        <path class="f-ven2 s" d="M246,270 C244,234 252,200 270,178 L294,178 C282,200 278,234 280,270Z"/>
      </g>
      <g data-s="myocardium" data-a="470,420"><path class="f-hrt s" d="${heartOutline}"/></g>
      <g data-s="right-atrium" data-a="200,290"><path class="f-ven s" style="opacity:.82" d="M180,232 C157,250 152,300 167,334 C182,350 215,352 245,340 C262,310 262,262 246,234 C226,220 197,222 180,232Z"/></g>
      <g data-s="right-ventricle" data-a="262,420"><path class="f-ven s" style="opacity:.62" d="M196,368 C221,350 260,346 304,350 L326,358 C330,420 326,466 316,494 C287,484 250,462 228,440 C208,420 197,394 196,368Z"/></g>
      <g data-s="left-atrium" data-a="396,250"><path class="f-art s" style="opacity:.82" d="M347,224 C372,207 420,207 440,232 C452,252 450,272 438,285 C410,295 376,292 353,282 C341,265 340,242 347,224Z"/></g>
      <g data-s="left-ventricle" data-a="402,410"><path class="f-art s" style="opacity:.62" d="M362,318 C387,310 420,312 438,334 C448,380 440,440 420,485 C405,510 391,518 383,512 C371,480 363,430 361,380Z"/></g>
      <g data-s="septum" data-a="345,430"><path class="f-mus2 s" d="M328,352 C343,349 354,352 359,366 C361,420 371,480 382,512 C370,520 346,510 322,498 C330,460 333,410 328,352Z"/></g>
      <g data-s="aorta" data-a="455,180"><path class="f-art s" d="M306,264 C300,200 298,150 312,112 C326,78 372,64 410,72 C440,80 458,104 456,140 L456,250 L432,250 L432,146 C432,118 420,100 400,96 C372,92 350,104 342,130 C334,160 334,210 338,264Z"/>
        <path class="f-art s" d="M318,92 L314,56 L328,54 L334,86Z M352,76 L352,40 L366,40 L366,72Z M384,70 L388,36 L402,38 L398,72Z"/></g>
      <g data-s="papillary-muscles" data-a="420,452">
        <path class="f-mus2 s" d="M392,470 C388,452 394,440 402,446 C408,456 404,470 398,476Z M424,456 C424,440 432,432 438,440 C440,452 434,462 428,466Z M244,446 C242,432 250,424 256,432 C258,442 252,452 248,454Z"/>
        <path class="ss" d="M398,446 L384,312 M432,440 L418,312 M250,432 L232,358"/>
      </g>
      <g data-s="tricuspid-valve" data-a="232,352">${tube('tb-crt', 4, 'M206,344 C216,364 226,366 232,350 M236,350 C243,366 252,364 260,346')}</g>
      <g data-s="mitral-valve" data-a="398,304">${tube('tb-crt', 4, 'M370,296 C379,316 390,318 396,302 M400,302 C408,318 418,316 428,296')}</g>
      <g data-s="aortic-valve" data-a="322,262">${tube('tb-crt', 3.5, 'M306,262 q8,11 16,0 q8,11 16,0')}</g>
      <g data-s="pulmonary-valve" data-a="263,258">${tube('tb-crt', 3.5, 'M248,256 q8,10 16,0 q8,10 16,0')}</g>
      <g data-s="coronary-arteries" data-a="352,420">
        ${tube('', 8, 'M336,272 C352,300 352,340 354,380 C358,440 366,500 374,548', 'style="stroke:var(--t-fat)"')}${tube('tb-art2', 3.6, 'M336,272 C352,300 352,340 354,380 C358,440 366,500 374,548')}
        ${tube('', 8, 'M340,270 C380,276 420,286 458,306', 'style="stroke:var(--t-fat)"')}${tube('tb-art2', 3.4, 'M340,270 C380,276 420,286 458,306')}
        ${tube('', 8, 'M304,272 C260,290 200,300 162,334 C150,350 170,400 214,452', 'style="stroke:var(--t-fat)"')}${tube('tb-art2', 3.6, 'M304,272 C260,290 200,300 162,334 C150,350 170,400 214,452')}
      </g>
      <g data-s="his-purkinje" data-a="372,470">${tube('tb-nrv2', 2.4, 'M284,340 C302,348 326,354 340,366 M340,366 C334,410 330,456 326,492 C310,486 280,470 252,452 M340,366 C352,410 366,460 380,508 C394,510 414,494 428,470 C440,440 444,390 440,350')}</g>
      <g data-s="av-node" data-a="282,338"><ellipse class="f-nrv s" cx="282" cy="338" rx="9" ry="6"/></g>
      <g data-s="sa-node" data-a="198,226"><ellipse class="f-nrv s" cx="198" cy="226" rx="10" ry="6.5"/></g>`
  });

  /* ---------------- ARTERY WALL (generic) ---------------- */
  const layer = (R, xe) => `M120,${210 - R} L${xe},${210 - R} A${R * .5},${R} 0 0 1 ${xe},${210 + R} L120,${210 + R}Z`;
  L.addScene({
    id: 'artery', sys: 'cardio', generic: true, name: 'Artery wall', crumb: 'Artery wall', sub: 'Cut away to show each layer', kind: 'Inside a blood vessel', vb: [30, 40, 600, 340],
    inside: { lumen: 'blood' },
    intro: ['Every artery has the same three-layer plan. A single sheet of endothelial cells lines the lumen, a middle layer of smooth muscle and elastic fibres lets the vessel stretch and squeeze, and a tough outer coat anchors it in place.',
      'Most heart attacks and strokes begin here: fat and inflammatory cells build up under the endothelium as an atheromatous plaque, and if its cap ruptures a clot forms on top within minutes.'],
    svg: `
      <g data-s="tunica-intima" data-a="500,180"><path class="f-muc s" d="${layer(72, 520)}"/></g>
      <g data-s="internal-elastic-lamina" data-a="460,137"><path class="f-fat s" d="${layer(78, 470)}"/></g>
      <g data-s="tunica-media" data-a="410,110"><path class="f-mus s" d="${layer(114, 430)}"/><path class="ss" d="M150,104 C230,100 330,100 420,104 M150,118 C230,114 330,114 420,118 M150,302 C230,306 330,306 420,302 M150,316 C230,320 330,320 420,316"/></g>
      <g data-s="external-elastic-lamina" data-a="370,90"><path class="f-fat s" d="${layer(120, 380)}"/></g>
      <g data-s="tunica-adventitia" data-a="300,70"><path class="f-skin2 s" d="${layer(150, 330)}"/><path class="ss" d="M140,72 C180,80 220,66 260,76 C290,84 310,70 330,78 M140,352 C180,342 220,356 260,346 C290,338 310,350 330,344"/></g>
      <g data-s="vasa-vasorum" data-a="230,64">${tube('tb-art', 2, 'M150,64 C180,72 200,58 230,66 C250,72 262,62 280,70 M190,66 C196,78 206,82 214,90')}${tube('tb-ven', 2, 'M160,358 C190,348 214,362 240,352 C262,346 280,356 300,350')}</g>
      <ellipse class="f-skin2 s" cx="120" cy="210" rx="75" ry="150"/>
      <ellipse class="f-fat s" cx="120" cy="210" rx="60" ry="120"/>
      <ellipse class="f-mus s" cx="120" cy="210" rx="57" ry="114"/>
      <ellipse class="f-fat s" cx="120" cy="210" rx="39" ry="78"/>
      <ellipse class="f-muc s" cx="120" cy="210" rx="36" ry="72"/>
      <g data-s="lumen" data-a="118,250"><ellipse class="f-fld s" cx="120" cy="210" rx="32" ry="66"/>${rbc(112, 236, 7, 70)}${rbc(124, 262, 7, 60)}${rbc(116, 196, 6, 80)}</g>
      <g data-s="atheroma" data-a="132,166"><path class="f-fat s" d="M104,150 C108,134 132,130 140,146 C144,160 140,180 132,190 C122,196 110,186 106,172 C104,164 103,156 104,150Z"/><path class="ss" d="M108,150 C114,140 130,138 136,148"/><circle cx="118" cy="166" r="3" class="f-surf"/><circle cx="126" cy="174" r="2.4" class="f-surf"/></g>
      <g data-s="thrombus" data-a="122,198"><path class="f-art2 s" d="M114,188 C118,182 130,184 132,192 C134,202 126,210 118,208 C112,206 110,196 114,188Z"/><path class="ss" d="M116,194 L128,200 M118,202 L126,190"/></g>`
  });

  /* ---------------- VEIN (generic) ---------------- */
  L.addScene({
    id: 'vein', sys: 'cardio', generic: true, name: 'Vein and valves', crumb: 'Vein', sub: 'Lengthwise section of a deep leg vein', kind: 'Inside a blood vessel', vb: [20, 30, 560, 380],
    inside: { lumen: 'blood' },
    intro: ['Veins carry blood back to the heart at low pressure, so in the legs they rely on one-way valves and on the calf muscles squeezing them with every step.',
      'If blood pools, the vein wall is injured or the blood is more likely to clot, a deep vein thrombosis can form, often in the pocket behind a valve. If valves stop sealing, blood falls back and the vein swells into a varicose vein.'],
    svg: `
      <g data-s="calf-muscle-pump" data-a="300,70"><path class="f-mus s" d="M60,40 C160,24 420,24 540,40 L540,120 C420,108 160,108 60,120Z"/><path class="f-mus s" d="M60,300 C160,312 420,312 540,300 L540,380 C420,396 160,396 60,380Z"/><path class="ss" d="M80,70 C200,60 400,60 520,70 M80,90 C200,80 400,80 520,90 M80,340 C200,350 400,350 520,340 M80,360 C200,370 400,370 520,360"/></g>
      <g data-s="lumen" data-a="150,210"><path class="f-fld s" d="M40,140 L300,140 C330,126 360,120 400,122 L560,122 L560,298 L400,298 C360,300 330,294 300,280 L40,280Z"/>${rbc(90, 190, 9, 20)}${rbc(120, 236, 9, -10)}${rbc(470, 170, 9, 30)}${rbc(500, 250, 9, 0)}${rbc(440, 230, 9, 50)}</g>
      <g data-s="vein-wall" data-a="170,134"><path class="f-ven2 s" d="M40,128 L300,128 C330,114 360,108 400,110 L560,110 L560,122 L400,122 C360,120 330,126 300,140 L40,140Z"/><path class="f-ven2 s" d="M40,280 L300,280 C330,294 360,300 400,298 L560,298 L560,310 L400,310 C360,312 330,306 300,292 L40,292Z"/></g>
      <g data-s="venous-valve" data-a="208,180"><path class="f-crt s" d="M160,140 C190,160 214,190 226,206 C214,204 196,188 180,170 C170,158 162,148 160,140Z"/><path class="f-crt s" d="M160,280 C190,260 214,230 226,214 C214,216 196,232 180,250 C170,262 162,272 160,280Z"/></g>
      <g data-s="thrombus" data-a="184,148"><path class="f-art2 s" d="M164,142 C176,142 192,150 206,170 C196,174 184,168 174,158 C168,152 164,148 164,142Z"/></g>
      <g data-s="incompetent-valve" data-a="436,200"><path class="f-crt s" d="M400,122 C418,140 430,160 434,180 C424,176 414,160 406,146 C402,138 400,130 400,122Z"/><path class="f-crt s" d="M400,298 C418,280 430,260 434,240 C424,244 414,260 406,274 C402,282 400,290 400,298Z"/></g>
      <path class="tb tb-ink" stroke-width="2" d="M60,210 L130,210 M118,200 L132,210 L118,220"/>
      <path class="tb tb-ink dash" stroke-width="2" d="M540,210 L470,210 M482,200 L468,210 L482,220"/>
      <text class="cap" x="96" y="262" font-size="13">towards the heart</text><text class="cap" x="452" y="276" font-size="13">reflux</text>`
  });

  /* ---------------- BLOOD (generic) ---------------- */
  const nucLobes = (x, y) => `<circle class="f-nuc" cx="${x - 9}" cy="${y - 4}" r="7"/><circle class="f-nuc" cx="${x + 2}" cy="${y + 6}" r="7"/><circle class="f-nuc" cx="${x + 10}" cy="${y - 5}" r="6.5"/>`;
  L.addScene({
    id: 'blood', sys: 'lymph', generic: true, name: 'Blood', crumb: 'Blood', sub: 'Cells suspended in plasma, magnified about 2,000 times', kind: 'Inside the bloodstream', vb: [20, 20, 560, 420],
    intro: ['An adult has about 5 litres of blood. Just over half is plasma, a straw-coloured fluid of water, salts, proteins and clotting factors; the rest is cells made in the bone marrow.',
      'Red cells carry oxygen, white cells defend against infection and platelets plug leaks. A full blood count measures all three and is one of the most requested tests in medicine.'],
    svg: `
      <g data-s="plasma" data-a="300,410"><rect class="f-fat s" style="opacity:.55" x="20" y="20" width="560" height="420" rx="24"/></g>
      <g data-s="red-blood-cell" data-a="120,110">${rbc(90, 90, 24, 0)}${rbc(150, 130, 24, 20)}${rbc(250, 70, 24, -10)}${rbc(470, 380, 24, 10)}${rbc(530, 320, 22, 40)}${rbc(330, 380, 24, 0)}${rbc(70, 360, 24, 30)}${rbc(390, 70, 22, 0)}</g>
      <g data-s="neutrophil" data-a="230,220"><circle class="f-cel s" cx="230" cy="220" r="40"/><circle cx="230" cy="220" r="40" style="fill:url(#gran);opacity:.2"/>${nucLobes(230, 220)}</g>
      <g data-s="lymphocyte" data-a="420,200"><circle class="f-cel s" cx="420" cy="200" r="32"/><circle class="f-nuc" cx="422" cy="201" r="26"/></g>
      <g data-s="monocyte" data-a="120,250"><circle class="f-cel s" cx="120" cy="250" r="46"/><path class="f-nuc" d="M96,238 C104,220 136,220 144,236 C150,250 140,262 132,256 C124,250 116,256 112,266 C100,270 90,252 96,238Z"/></g>
      <g data-s="eosinophil" data-a="350,300"><circle class="f-cel s" cx="350" cy="300" r="38"/>${[[-20, -16], [-8, -24], [14, -20], [22, -4], [16, 18], [-4, 24], [-22, 12], [0, 6], [-12, 0], [8, -6]].map(([dx, dy]) => `<circle cx="${350 + dx}" cy="${300 + dy}" r="4" style="fill:var(--t-art)"/>`).join('')}<circle class="f-nuc" cx="337" cy="296" r="10"/><circle class="f-nuc" cx="362" cy="296" r="10"/></g>
      <g data-s="basophil" data-a="500,120"><circle class="f-cel s" cx="500" cy="120" r="34"/><circle class="f-nuc" cx="500" cy="120" r="16"/>${[[-18, -14], [-6, -22], [12, -18], [20, 0], [12, 18], [-6, 22], [-20, 8], [4, 2], [-8, -4], [14, 6]].map(([dx, dy]) => `<circle cx="${500 + dx}" cy="${120 + dy}" r="4.4" style="fill:var(--t-nucleus);opacity:.9"/>`).join('')}</g>
      <g data-s="platelet" data-a="250,330">${[[240, 320], [262, 336], [228, 346], [520, 230], [536, 214], [190, 390]].map(([x, y]) => `<path class="f-gld2 s" d="M${x - 7},${y} C${x - 6},${y - 6} ${x + 5},${y - 7} ${x + 7},${y - 1} C${x + 8},${y + 5} ${x - 2},${y + 7} ${x - 6},${y + 4}Z"/>`).join('')}</g>
      <defs><pattern id="gran" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#9a7fb8"/></pattern></defs>`
  });

  /* ---------------- LUNG ---------------- */
  L.addScene({
    id: 'lung', sys: 'resp', name: 'Lungs', sub: 'Lobes, airways and blood supply, viewed from the front', vb: [90, 10, 420, 540],
    inside: { bronchioles: 'alveoli', 'right-upper-lobe': 'alveoli', 'right-middle-lobe': 'alveoli', 'right-lower-lobe': 'alveoli', 'left-upper-lobe': 'alveoli', 'left-lower-lobe': 'alveoli' },
    intro: ['The right lung has three lobes and the left has two, leaving room for the heart. Each lobe is supplied by its own branch of the airway tree and its own branch of the pulmonary artery, which is why pneumonia or cancer can be confined to one lobe.',
      'The airways divide about 23 times between the trachea and the alveoli. The thin, moist pleura lets the lungs glide against the chest wall as they inflate.'],
    svg: `
      <g data-s="pleura" data-a="112,330">
        <path class="nofx" style="fill:var(--t-fluid);stroke:var(--t-fluid);stroke-width:14;stroke-linejoin:round" d="M240,90 C200,92 150,140 128,220 C110,290 104,380 112,470 C150,456 210,452 262,470 C270,400 272,300 268,200 C266,140 258,96 240,90Z"/>
        <path class="nofx" style="fill:var(--t-fluid);stroke:var(--t-fluid);stroke-width:14;stroke-linejoin:round" d="M360,90 C400,92 450,140 472,220 C490,290 496,380 488,470 C452,456 400,452 360,466 C356,440 360,420 372,400 C350,380 336,350 334,320 C332,260 334,180 340,130 C344,104 350,90 360,90Z"/>
      </g>
      <g data-s="right-upper-lobe" data-a="180,180"><path class="f-muc s" d="M240,90 C200,92 150,140 128,220 C124,234 122,244 121,252 L268,250 C268,200 266,140 258,110 C254,98 248,90 240,90Z"/></g>
      <g data-s="right-middle-lobe" data-a="230,330"><path class="f-muc s" style="filter:saturate(1.25) brightness(.97)" d="M121,252 L268,250 C270,320 268,400 262,466 C250,462 240,460 230,460 L124,300 C122,284 121,266 121,252Z"/></g>
      <g data-s="right-lower-lobe" data-a="140,410"><path class="f-muc s" style="filter:brightness(.93)" d="M124,300 L230,460 C200,456 150,458 112,470 C106,410 110,350 124,300Z"/></g>
      <g data-s="left-upper-lobe" data-a="410,220"><path class="f-muc s" d="M360,90 C400,92 450,140 472,220 C476,234 478,248 478,262 L372,400 C350,380 336,350 334,320 C332,260 334,180 340,130 C344,104 350,90 360,90Z"/></g>
      <g data-s="left-lower-lobe" data-a="456,410"><path class="f-muc s" style="filter:brightness(.93)" d="M478,262 C490,320 494,400 488,470 C452,456 400,452 360,466 C356,440 360,420 372,400Z"/></g>
      <g data-s="diaphragm" data-a="300,490"><path class="f-mus s" d="M100,478 C150,456 250,452 300,476 C350,452 450,456 500,478 L500,494 C450,472 350,470 300,492 C250,470 150,472 100,494Z"/></g>
      <g data-s="pulmonary-trunk" data-a="292,246">${tube('tb-ven', 7, 'M300,250 C290,250 280,252 268,256 M300,250 C312,248 324,250 336,256')}${tube('tb-ven', 3, 'M268,256 C240,240 210,210 190,180 M268,256 C240,290 210,330 180,390 M336,256 C370,230 400,200 420,170 M336,256 C370,300 400,350 430,390')}</g>
      <g data-s="pulmonary-veins" data-a="300,290">${tube('tb-art', 5, 'M266,286 C276,286 286,288 296,292 M334,286 C324,286 314,288 304,292')}${tube('tb-art', 2.6, 'M266,286 C240,300 214,320 190,340 M334,286 C360,300 390,320 410,350')}</g>
      <g data-s="bronchioles" data-a="160,420">
        ${tube('tb-crt', 1.6, 'M190,170 L176,150 M190,170 L170,176 M220,300 L206,318 M250,330 L262,354 M180,400 L164,418 M180,400 L176,428 M410,180 L426,160 M410,180 L432,190 M430,380 L446,398 M430,380 L424,410 M392,330 L376,350')}
        ${[[176, 150], [170, 176], [206, 318], [262, 354], [164, 418], [176, 428], [426, 160], [432, 190], [446, 398], [424, 410], [376, 350]].map(([x, y]) => `<circle class="f-air s" cx="${x}" cy="${y}" r="4.6"/>`).join('')}
      </g>
      <g data-s="bronchi" data-a="248,214">
        ${tube('tb-crt', 9, 'M300,150 C284,170 262,196 238,226')}${tube('tb-crt', 8, 'M300,150 C320,172 344,200 372,236')}
        ${tube('tb-crt', 5, 'M238,226 C224,206 206,186 190,170 M238,226 C232,252 226,276 220,300 M220,300 C232,310 242,320 250,330 M220,300 C206,334 194,366 180,400 M372,236 C384,214 398,196 410,180 M372,236 C394,280 412,330 430,380 M372,236 C380,268 386,300 392,330')}
      </g>
      <g data-s="trachea" data-a="300,90"><rect class="f-crt s" x="288" y="20" width="24" height="132" rx="10"/><path class="ss" d="M289,34h22M289,48h22M289,62h22M289,76h22M289,90h22M289,104h22M289,118h22M289,132h22"/></g>
      <g data-s="carina" data-a="300,154"><circle class="f-crt2 s" cx="300" cy="152" r="5"/></g>`
  });

  /* ---------------- ALVEOLI ---------------- */
  const sac = (x, y, r) => `<circle class="f-air s" cx="${x}" cy="${y}" r="${r}"/>`;
  L.addScene({
    id: 'alveoli', sys: 'resp', name: 'Alveoli', sub: 'End of the airway tree, magnified', vb: [20, 20, 570, 500],
    intro: ['Each alveolus is a tiny air sac about a fifth of a millimetre across, wrapped in capillaries. Oxygen crosses just two thin cells (the alveolar wall and the capillary wall) to reach red blood cells, a distance of under a micrometre.',
      'Type I cells form the gas-exchange surface; type II cells make surfactant, which stops the alveoli collapsing when you breathe out. Macrophages patrol the air spaces, eating dust and bacteria.'],
    svg: `
      <g data-s="terminal-bronchiole" data-a="120,120">${tube('tb-crt', 26, 'M40,60 C90,90 150,140 196,200')}${tube('tb-mus', 3, 'M58,58 C52,70 50,80 54,90 M88,76 C82,88 80,100 84,110 M118,96 C110,108 108,120 112,130 M148,120 C140,132 138,144 142,154')}</g>
      <g data-s="alveolar-sac" data-a="230,330">${sac(214, 246, 36)}${sac(256, 214, 32)}${sac(196, 300, 34)}${sac(250, 290, 38)}${sac(224, 352, 34)}${sac(276, 352, 30)}${sac(170, 350, 26)}${sac(296, 260, 26)}</g>
      <g data-s="pulmonary-capillary" data-a="540,350">
        ${tube('tb-ven', 9, 'M300,150 C380,110 470,120 520,170 C560,214 566,280 548,340')}
        ${tube('tb-art', 9, 'M548,340 C530,400 470,440 400,440 C340,440 296,410 280,380')}
        ${tube('tb-ven', 4, 'M330,150 C330,190 320,220 300,240 M420,124 C430,160 424,186 410,204')}${tube('tb-art', 4, 'M500,420 C490,390 486,370 492,350 M420,440 C420,410 416,390 404,376')}
        ${rbc(400, 116, 5, 10)}${rbc(530, 210, 5, 70)}${rbc(470, 432, 5, 0)}${rbc(330, 426, 5, 30)}
      </g>
      <g data-s="interstitium" data-a="300,300"><circle class="nofx" cx="420" cy="280" r="132" style="fill:none;stroke:var(--t-fat);stroke-width:12;opacity:.55"/></g>
      <g data-s="type-1-pneumocyte" data-a="420,154"><circle class="f-skin s" cx="420" cy="280" r="124"/><circle class="f-air" cx="420" cy="280" r="116"/>
        <ellipse class="f-nuc" cx="330" cy="200" rx="10" ry="3.4" transform="rotate(-40 330 200)"/><ellipse class="f-nuc" cx="510" cy="200" rx="10" ry="3.4" transform="rotate(40 510 200)"/><ellipse class="f-nuc" cx="420" cy="398" rx="10" ry="3.4"/></g>
      <g data-s="surfactant" data-a="440,168"><circle class="nofx" cx="420" cy="280" r="112" style="fill:none;stroke:var(--t-nerve);stroke-width:3;stroke-dasharray:10 6"/></g>
      <g data-s="type-2-pneumocyte" data-a="312,320">
        <path class="f-gld s" d="M304,306 C316,296 330,298 334,312 C336,326 326,338 312,336 C302,332 298,318 304,306Z"/><circle class="f-nuc" cx="318" cy="318" r="6"/><circle cx="326" cy="306" r="2.6" class="f-surf"/><circle cx="309" cy="328" r="2.4" class="f-surf"/>
        <path class="f-gld s" d="M500,354 C512,346 526,352 526,366 C526,380 512,388 500,382 C492,376 492,362 500,354Z"/><circle class="f-nuc" cx="510" cy="368" r="6"/>
      </g>
      <g data-s="alveolar-macrophage" data-a="430,270"><path class="f-cel s" d="M400,260 C412,240 446,238 458,256 C470,272 460,296 440,300 C426,304 404,298 396,286 C390,276 394,268 400,260Z"/><path class="f-cel s" d="M458,262 L476,254 M396,282 L382,292"/><circle class="f-nuc" cx="430" cy="272" r="11"/><circle cx="448" cy="284" r="3" style="fill:var(--t-stroke)"/></g>`
  });
})();
