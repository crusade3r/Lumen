/* Drill-down scenes: thyroid, adrenal, pituitary, islet, long bone, knee, vertebra, skeletal muscle */
(() => {
  const L = window.L;
  const tube = (cls, w, d, extra = '') => `<path class="tb ${cls}" stroke-width="${w}" d="${d}" ${extra}/>`;

  /* ---------------- THYROID ---------------- */
  const FOL = [[430, 150, 46], [520, 170, 40], [450, 260, 50], [530, 290, 38], [430, 370, 42], [522, 386, 36]];
  const follicle = (x, y, r) => `<circle class="f-gld s" cx="${x}" cy="${y}" r="${r}"/>`;
  L.addScene({
    id: 'thyroid', sys: 'endo', name: 'Thyroid gland', sub: 'Front of the neck, with a follicle magnified', vb: [30, 20, 560, 460],
    intro: ['The butterfly-shaped thyroid wraps around the front of the trachea just below the larynx. It is built from thousands of hollow follicles that store thyroid hormone, bound to a protein, in a gel called colloid.',
      'Thyroid hormones (T4 and the more active T3) set the speed of metabolism in almost every cell, under the control of TSH from the pituitary. Four pea-sized parathyroid glands behind it control calcium, and the nerves to the vocal cords run right alongside, which matters in thyroid surgery.'],
    svg: `
      <g data-s="larynx" data-a="190,60"><path class="f-crt s" d="M150,30 L230,30 L222,84 C212,96 168,96 158,84Z"/><path class="ss" d="M190,32 L190,52"/><rect class="f-crt2 s" x="164" y="96" width="52" height="16" rx="6"/></g>
      <g data-s="trachea" data-a="190,400"><rect class="f-crt s" x="164" y="112" width="52" height="330" rx="16"/>${Array.from({ length: 13 }, (_, i) => `<path class="ss" d="M165,${132 + i * 24} H215"/>`).join('')}</g>
      <g data-s="recurrent-laryngeal-nerve" data-a="156,300">${tube('tb-nrv2', 3, 'M154,440 C152,360 152,260 156,96')}${tube('tb-nrv2', 3, 'M226,440 C228,360 228,260 224,96')}</g>
      <g data-s="thyroid-lobes" data-a="120,190"><path class="f-gld s" d="M168,130 C140,110 100,130 96,190 C92,250 120,290 152,282 C168,278 172,250 172,230Z"/><path class="f-gld s" d="M212,130 C240,110 280,130 284,190 C288,250 260,290 228,282 C212,278 208,250 208,230Z"/></g>
      <g data-s="isthmus" data-a="190,230"><path class="f-gld s" style="filter:brightness(.95)" d="M168,210 C180,204 200,204 212,210 L212,248 C200,254 180,254 168,248Z"/></g>
      <g data-s="parathyroid" data-a="290,150">${[[150, 150], [148, 252], [230, 150], [232, 252]].map(([x, y]) => `<ellipse class="f-gld2 s" cx="${x}" cy="${y}" rx="9" ry="7" style="stroke-dasharray:3 2"/>`).join('')}</g>
      <path class="tb tb-ink dash" stroke-width="1.2" d="M250,190 L360,110 M250,200 L360,410"/>
      <rect class="f-surf s" x="360" y="70" width="220" height="370" rx="16"/>
      <g data-s="thyroid-follicle" data-a="430,150">${follicle(430, 150, 46)}${follicle(520, 170, 40)}${follicle(450, 260, 50)}${follicle(530, 290, 38)}${follicle(430, 370, 42)}${follicle(522, 386, 36)}${[[430, 150, 46], [450, 260, 50], [430, 370, 42]].map(([x, y, r]) => Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<circle class="f-nuc" cx="${(x + (r - 3.5) * Math.cos(a)).toFixed(1)}" cy="${(y + (r - 3.5) * Math.sin(a)).toFixed(1)}" r="2"/>`; }).join('')).join('')}</g>
      <g data-s="colloid" data-a="450,262">${FOL.map(([x, y, r]) => `<circle class="f-fat s" style="stroke-width:.5" cx="${x}" cy="${y}" r="${r - 7}"/>`).join('')}</g>
      <g data-s="c-cell" data-a="488,214"><circle class="f-lym s" cx="488" cy="214" r="7"/><circle class="f-lym s" cx="486" cy="322" r="7"/><circle class="f-lym s" cx="560" cy="234" r="6"/></g>`
  });

  /* ---------------- ADRENAL ---------------- */
  const arc = (r) => `M120,420 A${r},${r} 0 0 1 ${120 + 2 * r},420`;
  L.addScene({
    id: 'adrenal', sys: 'endo', name: 'Adrenal gland', sub: 'Gland on top of the kidney, with its layers cut open', vb: [20, 40, 580, 420],
    intro: ['Each adrenal gland is two glands in one. The outer cortex makes steroid hormones in three layers (salt, sugar and sex, from outside in): aldosterone, cortisol and androgens. The inner medulla is part of the nervous system and releases adrenaline and noradrenaline.',
      'Too much or too little of any of these hormones causes a recognisable condition, from Cushing’s and Addison’s disease to Conn’s syndrome and phaeochromocytoma.'],
    svg: `
      <g data-s="kidney" data-a="70,390"><path class="f-kid s" d="M40,420 C40,370 70,330 100,330 C120,330 126,350 120,370 C114,390 130,400 140,420Z" style="opacity:.6"/></g>
      <g data-s="adrenal-capsule" data-a="300,112"><path class="f-skin2 s" d="${arc(180)}Z"/></g>
      <g data-s="zona-glomerulosa" data-a="300,134"><path class="f-gld s" style="filter:brightness(1.08)" d="M134,420 A166,166 0 0 1 466,420Z"/></g>
      <g data-s="zona-fasciculata" data-a="300,180"><path class="f-fat s" d="M156,420 A144,144 0 0 1 444,420Z"/>${Array.from({ length: 15 }, (_, i) => { const a = Math.PI - i * Math.PI / 14; return `<line class="ss" x1="${(300 + 104 * Math.cos(a)).toFixed(1)}" y1="${(420 - 104 * Math.sin(a)).toFixed(1)}" x2="${(300 + 140 * Math.cos(a)).toFixed(1)}" y2="${(420 - 140 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>
      <g data-s="zona-reticularis" data-a="300,320"><path class="f-org2 s" d="M200,420 A100,100 0 0 1 400,420Z"/></g>
      <g data-s="adrenal-medulla" data-a="300,380"><path class="f-gry s" style="filter:brightness(.92)" d="M232,420 A68,68 0 0 1 368,420Z"/>${[[270, 392], [300, 378], [330, 394], [290, 404], [316, 406]].map(([x, y]) => `<circle class="f-nuc" cx="${x}" cy="${y}" r="3.5"/>`).join('')}</g>
      <g data-s="adrenal-vein" data-a="300,414"><ellipse class="f-ven s" cx="300" cy="414" rx="14" ry="7"/></g>
      <text class="cap" x="490" y="150" font-size="13">aldosterone</text><text class="cap" x="490" y="226" font-size="13">cortisol</text><text class="cap" x="490" y="300" font-size="13">androgens</text><text class="cap" x="490" y="380" font-size="13">adrenaline</text>
      ${tube('tb-ink dash', .8, 'M440,146 L486,146 M430,222 L486,222 M396,296 L486,296 M362,376 L486,376')}`
  });

  /* ---------------- PITUITARY ---------------- */
  L.addScene({
    id: 'pituitary', sys: 'endo', name: 'Pituitary gland', sub: 'Side view, hanging beneath the hypothalamus', vb: [40, 20, 540, 460],
    intro: ['The pea-sized pituitary is often called the master gland, but it takes its orders from the hypothalamus just above it. The front lobe receives releasing hormones through a tiny private blood supply and in turn controls the thyroid, adrenals, gonads, growth and milk production.',
      'The back lobe is really an extension of the brain: nerve cells from the hypothalamus release ADH and oxytocin straight into the blood there. The optic chiasm sits right on top, so a pituitary tumour can cause a classic loss of side vision in both eyes.'],
    svg: `
      <g data-s="sella-turcica" data-a="300,420"><path class="f-bone s" d="M80,330 C120,330 150,340 170,360 C190,400 240,420 300,420 C360,420 410,400 430,360 C450,340 480,330 520,330 L520,470 L80,470Z"/></g>
      <g data-s="hypothalamus" data-a="300,80"><path class="f-brn s" d="M120,40 C200,20 400,20 480,40 C500,80 470,130 400,140 C360,146 330,150 316,150 L284,150 C270,150 240,146 200,140 C130,130 100,80 120,40Z"/>${[[250, 90], [270, 104], [340, 96], [356, 110]].map(([x, y]) => `<circle class="f-nrv s" cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
      <g data-s="optic-chiasm" data-a="160,160"><ellipse class="f-nrv s" cx="190" cy="164" rx="48" ry="14"/></g>
      <g data-s="infundibulum" data-a="300,190"><path class="f-brn2 s" d="M284,150 L316,150 L322,240 L278,240Z"/></g>
      <g data-s="portal-vessels" data-a="270,200">${tube('tb-art', 2.4, 'M272,140 C276,170 268,200 262,250 M290,150 C286,190 276,220 250,260')}${tube('tb-ven', 2.2, 'M262,250 C250,280 240,300 230,320 M250,260 C240,290 220,310 210,330')}</g>
      <g data-s="anterior-pituitary" data-a="230,320"><path class="f-gld s" d="M278,240 C230,236 180,260 174,310 C170,350 200,390 250,396 C280,398 296,384 300,360 L300,250Z"/><text class="cap" x="236" y="318" text-anchor="middle" font-size="12">GH, ACTH, TSH</text><text class="cap" x="236" y="336" text-anchor="middle" font-size="12">LH, FSH, prolactin</text></g>
      <g data-s="posterior-pituitary" data-a="360,330"><path class="f-brn2 s" d="M300,250 L322,240 C370,244 412,272 416,316 C420,360 390,394 340,396 C316,396 302,382 300,360Z"/>${tube('tb-nrv', 1.6, 'M340,96 C330,150 320,220 330,300 M356,110 C346,170 340,240 350,320 M250,90 C276,160 300,240 316,300')}<text class="cap" x="362" y="350" text-anchor="middle" font-size="12">ADH, oxytocin</text></g>`
  });

  /* ---------------- ISLET OF LANGERHANS ---------------- */
  const acinus = (x, y) => `${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path class="f-org s" d="M${x},${y} L${(x + 34 * Math.cos(a - .38)).toFixed(1)},${(y + 34 * Math.sin(a - .38)).toFixed(1)} A34,34 0 0 1 ${(x + 34 * Math.cos(a + .38)).toFixed(1)},${(y + 34 * Math.sin(a + .38)).toFixed(1)}Z"/><circle class="f-nuc" cx="${(x + 24 * Math.cos(a)).toFixed(1)}" cy="${(y + 24 * Math.sin(a)).toFixed(1)}" r="3"/>`; }).join('')}<circle class="f-fld" cx="${x}" cy="${y}" r="5"/>`;
  L.addScene({
    id: 'islet', sys: 'endo', name: 'Pancreatic islet', crumb: 'Islet', sub: 'An islet of Langerhans among enzyme-making acini', vb: [20, 20, 560, 460],
    intro: ['About 98% of the pancreas is exocrine: clusters of acinar cells pour digestive enzymes into ducts that lead to the duodenum. Scattered between them are around a million islets of Langerhans, the endocrine part.',
      'Beta cells in each islet release insulin when blood glucose rises; alpha cells release glucagon when it falls. In type 1 diabetes the immune system destroys the beta cells; in type 2 they cannot keep up with insulin resistance.'],
    svg: `
      <rect class="f-skin2 s" x="20" y="20" width="560" height="460" rx="20"/>
      <g data-s="pancreatic-acinus" data-a="90,90">${[[90, 90], [100, 380], [510, 90], [500, 400], [80, 236], [520, 246], [300, 440], [300, 56]].map(([x, y]) => acinus(x, y)).join('')}</g>
      <g data-s="pancreatic-ductule" data-a="160,160">${tube('tb-muc', 6, 'M95,95 C140,130 170,150 196,160 M510,95 C470,130 430,150 404,160 M196,160 C240,120 360,120 404,160')}</g>
      <g data-s="islet" data-a="300,250"><circle class="f-bone s" cx="300" cy="250" r="140"/></g>
      <g data-s="islet-capillary" data-a="244,330">${tube('tb-art', 5, 'M170,250 C220,230 250,280 300,270 C350,260 380,220 430,240')}${tube('tb-art', 4, 'M240,140 C250,190 230,250 244,330 C250,350 260,370 270,388')}</g>
      <g data-s="beta-cell" data-a="290,220">${[[260, 210], [296, 196], [332, 214], [280, 246], [320, 250], [256, 286], [300, 298], [340, 290], [228, 248], [366, 248]].map(([x, y]) => `<circle class="f-ven s" style="opacity:.55" cx="${x}" cy="${y}" r="16"/><circle class="f-nuc" cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
      <g data-s="alpha-cell" data-a="196,190">${[[196, 190], [196, 310], [300, 136], [404, 190], [404, 310], [300, 370], [168, 250], [432, 250]].map(([x, y]) => `<circle class="f-art s" style="opacity:.55" cx="${x}" cy="${y}" r="15"/><circle class="f-nuc" cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
      <g data-s="delta-cell" data-a="246,166">${[[246, 162], [356, 340], [226, 346]].map(([x, y]) => `<circle class="f-lym s" cx="${x}" cy="${y}" r="13"/><circle class="f-nuc" cx="${x}" cy="${y}" r="4.5"/>`).join('')}</g>`
  });

  /* ---------------- LONG BONE ---------------- */
  const osteon = (x, y) => [44, 36, 28, 20, 12].map(r => `<circle class="f-bone s" cx="${x}" cy="${y}" r="${r}"/>`).join('') + `<circle class="f-art" cx="${x}" cy="${y}" r="5"/>`;
  L.addScene({
    id: 'bone', sys: 'msk', name: 'Long bone', sub: 'A femur cut lengthwise, with compact bone magnified', vb: [20, 10, 570, 520],
    intro: ['A long bone has a dense tube of compact bone around a marrow cavity, and honeycomb-like spongy bone at each end that spreads load across the joint. A tough membrane, the periosteum, covers the outside and carries the cells that heal fractures.',
      'Compact bone is built from osteons, tiny cylinders of mineral around a blood vessel. Bone is constantly remodelled: osteoclasts dissolve old bone and osteoblasts lay down new. When resorption outpaces formation, osteoporosis results.'],
    svg: `
      <g data-s="periosteum" data-a="60,260"><path class="nofx" style="fill:var(--t-muscle);stroke:var(--t-muscle);stroke-width:6;stroke-linejoin:round" d="M110,90 C70,80 60,40 90,24 C120,10 190,10 220,24 C250,40 240,80 200,90 L190,420 C230,430 240,470 210,486 C180,500 120,500 90,486 C60,470 70,430 110,420Z"/></g>
      <g data-s="diaphysis" data-a="120,260"><path class="f-bone2 s" d="M110,90 C70,80 60,40 90,24 C120,10 190,10 220,24 C250,40 240,80 200,90 L190,420 C230,430 240,470 210,486 C180,500 120,500 90,486 C60,470 70,430 110,420Z"/></g>
      <g data-s="medullary-cavity" data-a="155,260"><path class="f-fat s" d="M128,110 L176,110 L172,400 L132,400Z"/></g>
      <g data-s="epiphysis" data-a="190,50"><path class="f-mar s" style="opacity:.8" d="M96,34 C120,22 190,22 214,34 C232,48 226,72 202,82 L110,82 C86,72 80,48 96,34Z"/><path class="f-mar s" style="opacity:.8" d="M100,430 L198,430 C222,440 228,466 206,478 C180,490 122,490 98,478 C78,466 80,440 100,430Z"/><path class="ss" d="M110,40 L140,70 M140,32 L170,72 M170,30 L200,70 M120,60 L190,40 M110,450 L140,480 M150,436 L180,480 M120,470 L196,446"/></g>
      <g data-s="growth-plate" data-a="210,96">${tube('tb-crt', 4, 'M108,92 C130,98 180,98 202,92')}${tube('tb-crt', 4, 'M110,420 C130,414 170,414 192,420')}</g>
      <g data-s="articular-cartilage" data-a="160,16"><path class="f-crt s" d="M88,26 C120,8 190,8 222,26 C200,18 120,18 88,26Z"/><path class="f-crt s" d="M92,488 C120,504 180,504 210,488 C180,496 120,496 92,488Z"/></g>
      <g data-s="nutrient-artery" data-a="234,262">${tube('tb-art', 3.4, 'M250,250 C230,256 210,260 194,262 C180,264 164,262 152,256')}</g>
      <path class="tb tb-ink dash" stroke-width="1.2" d="M200,200 L320,70 M200,320 L320,470"/>
      <rect class="f-surf s" x="320" y="40" width="260" height="440" rx="16"/>
      <g data-s="osteon" data-a="400,140">${osteon(400, 140)}${osteon(500, 150)}${osteon(450, 240)}</g>
      <g data-s="osteocyte" data-a="430,124">${[[412, 112], [432, 152], [380, 156], [512, 124], [478, 166], [468, 222], [430, 260]].map(([x, y]) => `<ellipse class="f-nuc" cx="${x}" cy="${y}" rx="4" ry="2.4"/>`).join('')}</g>
      <g data-s="osteoblast" data-a="400,380"><path class="f-bone2 s" d="M340,420 C380,380 460,380 560,410 L560,470 L340,470Z"/>${[[364, 402], [390, 392], [418, 388], [446, 388], [474, 392]].map(([x, y]) => `<rect class="f-lym s" x="${x - 9}" y="${y - 14}" width="18" height="14" rx="4"/>`).join('')}</g>
      <g data-s="osteoclast" data-a="520,394"><path class="f-art s" style="opacity:.75" d="M494,404 C500,384 540,380 550,400 C552,412 540,418 520,418 C506,418 494,414 494,404Z"/>${[[510, 400], [522, 396], [534, 402]].map(([x, y]) => `<circle class="f-nuc" cx="${x}" cy="${y}" r="3.5"/>`).join('')}</g>`
  });

  /* ---------------- KNEE ---------------- */
  L.addScene({
    id: 'knee', sys: 'msk', name: 'Knee joint', sub: 'Right knee, bent, viewed from the front with the kneecap folded down', vb: [40, 10, 520, 560],
    intro: ['The knee is the largest joint in the body: a hinge between the femur and tibia that also rotates slightly. It is held together not by bony shape but by four main ligaments, and cushioned by two C-shaped cartilage menisci.',
      'The cruciate ligaments cross inside the joint and stop the tibia sliding forwards or backwards; the collateral ligaments stop it bending sideways. Twisting injuries in sport commonly tear the ACL and medial meniscus together.'],
    svg: `
      <g data-s="synovium" data-a="90,300"><path class="nofx dash" style="fill:var(--t-fluid);fill-opacity:.35;stroke:var(--vein);stroke-width:1.4" d="M110,150 C110,110 490,110 490,150 L496,350 C496,380 104,380 104,350Z"/></g>
      <g data-s="femur" data-a="300,60"><path class="f-bone s" d="M230,10 L370,10 L374,140 C420,150 460,190 456,240 C452,280 400,290 360,270 C340,260 320,250 300,250 C280,250 260,260 240,270 C200,290 148,280 144,240 C140,190 180,150 226,140Z"/></g>
      <g data-s="knee-cartilage" data-a="196,276"><path class="f-crt s" d="M144,240 C148,280 200,290 240,270 C260,260 280,252 300,252 C320,252 340,260 360,270 C400,290 452,280 456,240 C452,262 420,276 380,264 C350,254 330,244 300,244 C270,244 250,254 220,264 C180,276 148,262 144,240Z"/></g>
      <g data-s="tibia" data-a="300,470"><path class="f-bone s" d="M150,330 C200,316 400,316 450,330 C460,350 440,370 400,380 L380,540 L240,540 L220,380 C170,370 140,350 150,330Z"/></g>
      <g data-s="fibula" data-a="480,450"><path class="f-bone s" d="M456,374 C470,366 488,372 488,390 L478,540 L462,540 L456,400 C446,392 446,380 456,374Z"/></g>
      <g data-s="medial-meniscus" data-a="200,322"><path class="f-crt2 s" d="M156,326 C170,306 230,300 270,312 C250,318 220,322 200,328 C180,334 166,336 156,326Z"/></g>
      <g data-s="lateral-meniscus" data-a="400,322"><path class="f-crt2 s" d="M444,326 C430,306 370,300 330,312 C350,318 380,322 400,328 C420,334 434,336 444,326Z"/></g>
      <g data-s="acl" data-a="316,280"><path class="f-crt s" d="M342,232 L356,240 L292,320 L274,314Z"/></g>
      <g data-s="pcl" data-a="282,270"><path class="f-crt2 s" d="M256,236 L272,230 L330,318 L312,324Z"/></g>
      <g data-s="mcl" data-a="140,300"><path class="f-crt s" d="M140,190 L160,192 L170,400 L150,402Z"/></g>
      <g data-s="lcl" data-a="466,300"><path class="f-crt s" d="M448,196 L464,190 L478,380 L462,384Z"/></g>
      <g data-s="patella" data-a="300,470"><path class="f-bone2 s" d="M262,420 C262,390 338,390 338,420 C338,470 318,500 300,500 C282,500 262,470 262,420Z"/></g>
      <g data-s="patellar-tendon" data-a="300,390">${tube('tb-crt', 20, 'M300,386 L300,414')}</g>
      <g data-s="quadriceps-tendon" data-a="300,520">${tube('tb-mus', 18, 'M300,500 L300,548')}</g>`
  });

  /* ---------------- VERTEBRA AND DISC ---------------- */
  const vbody = (y) => `<path class="f-bone s" d="M110,${y} C108,${y - 8} 116,${y - 12} 126,${y - 12} L256,${y - 12} C266,${y - 12} 272,${y - 8} 270,${y} L270,${y + 106} C272,${y + 114} 266,${y + 118} 256,${y + 118} L126,${y + 118} C116,${y + 118} 108,${y + 114} 110,${y + 106}Z"/>`;
  L.addScene({
    id: 'vertebra', sys: 'msk', name: 'Lumbar spine', sub: 'Two vertebrae and a disc, side view with the canal opened', vb: [40, 20, 540, 500],
    intro: ['Each vertebra has a weight-bearing body at the front and a bony arch at the back that protects the spinal canal. Between the bodies, intervertebral discs act as shock absorbers: a tough outer ring (annulus fibrosus) around a gel-like core (nucleus pulposus).',
      'Spinal nerve roots leave through gaps at each level. If the nucleus bulges out through a tear in the annulus, it can press on a nerve root and cause sciatica; if it compresses all the roots at once, that is cauda equina syndrome, a surgical emergency.'],
    svg: `
      <g data-s="anterior-longitudinal-ligament" data-a="100,250">${tube('tb-crt', 6, 'M102,40 L102,470')}</g>
      <g data-s="vertebral-body" data-a="190,110">${vbody(60)}${vbody(330)}</g>
      <g data-s="intervertebral-disc" data-a="140,252"><path class="f-crt s" d="M112,190 L268,190 C276,214 276,250 268,270 L112,270 C104,250 104,214 112,190Z"/><path class="ss" d="M124,196 C120,214 120,246 124,264 M136,196 C132,214 132,246 136,264 M256,196 C260,214 260,246 256,264"/></g>
      <g data-s="nucleus-pulposus" data-a="200,230"><ellipse class="f-fld s" cx="200" cy="230" rx="44" ry="22"/></g>
      <g data-s="spinal-canal" data-a="312,120"><rect class="f-fld s" x="290" y="30" width="56" height="450" rx="8"/></g>
      <g data-s="cauda-equina" data-a="318,380">${tube('tb-nrv', 2.4, 'M302,30 L302,480 M312,30 L312,480 M322,30 L322,480 M332,30 L332,480')}</g>
      <g data-s="nerve-root" data-a="330,250">${tube('tb-nrv2', 7, 'M330,180 C330,220 320,250 296,270 C270,290 250,300 222,312')}</g>
      <g data-s="ligamentum-flavum" data-a="356,250">${tube('tb-gld', 7, 'M354,150 L354,200 M354,300 L354,420')}</g>
      <g data-s="facet-joint" data-a="380,250"><path class="f-bone s" d="M350,60 L410,70 C420,90 420,130 404,150 L350,150Z"/><path class="f-bone s" d="M350,330 L410,340 C420,360 420,400 404,420 L350,420Z"/><path class="f-crt s" d="M372,200 C392,196 404,214 400,232 L380,236 C376,222 372,212 372,200Z"/><path class="f-bone2 s" d="M372,150 C392,160 400,180 396,200 L372,200Z M380,236 C384,260 380,290 372,330 L350,330 L356,240Z"/></g>
      <g data-s="spinous-process" data-a="490,120"><path class="f-bone s" d="M404,80 L530,110 C546,116 546,140 530,144 L404,140Z"/><path class="f-bone s" d="M404,350 L530,380 C546,386 546,410 530,414 L404,410Z"/></g>`
  });

  /* ---------------- SKELETAL MUSCLE ---------------- */
  const sarc = () => { let o = ''; for (let i = 0; i < 6; i++) { const y = 360 + i * 16; o += tube('tb-mus', 4, `M70,${y} L250,${y} M370,${y} L550,${y}`); } return o; };
  const myo = () => { let o = ''; for (let i = 0; i < 5; i++) { const y = 368 + i * 16; o += tube('tb-org', 7, `M200,${y} L420,${y}`); for (let x = 214; x < 410; x += 14) if (Math.abs(x - 310) > 12) o += `<path class="ss" d="M${x},${y - 3} l${x < 310 ? -6 : 6},-5 M${x},${y + 3} l${x < 310 ? -6 : 6},5"/>`; } return o; };
  L.addScene({
    id: 'muscle', sys: 'msk', name: 'Skeletal muscle', sub: 'From muscle belly down to the sarcomere', vb: [20, 10, 560, 490],
    intro: ['A muscle is bundles within bundles: the belly is wrapped into fascicles, each fascicle holds long multinucleated muscle fibres, and each fibre is packed with myofibrils made of repeating units called sarcomeres.',
      'When a motor nerve releases acetylcholine at the neuromuscular junction, calcium floods the fibre and myosin heads pull actin filaments inwards, shortening every sarcomere at once. Myasthenia gravis blocks this junction; muscular dystrophies weaken the fibre itself.'],
    svg: `
      <g data-s="tendon" data-a="70,90">${tube('tb-crt', 26, 'M40,90 L110,90')}</g>
      <g data-s="muscle-belly" data-a="200,40"><path class="f-mus s" d="M100,60 C140,40 260,34 300,50 C320,60 320,120 300,130 C260,146 140,140 100,120Z"/></g>
      <g data-s="fascicle" data-a="250,94">${[[150, 70], [190, 64], [230, 66], [270, 72], [160, 100], [200, 98], [240, 100], [280, 104], [180, 124], [230, 124]].map(([x, y]) => `<circle class="f-mus2 s" cx="${x}" cy="${y}" r="12"/>`).join('')}</g>
      <path class="tb tb-ink dash" stroke-width="1" d="M310,90 L360,90"/>
      <g data-s="muscle-fibre" data-a="460,90"><rect class="f-mus s" x="360" y="64" width="210" height="54" rx="26"/>${[[390, 70], [440, 112], [500, 70], [550, 110]].map(([x, y]) => `<ellipse class="f-nuc" cx="${x}" cy="${y}" rx="8" ry="3"/>`).join('')}${Array.from({ length: 22 }, (_, i) => `<path class="ss" d="M${372 + i * 9},70 v42"/>`).join('')}</g>
      <g data-s="neuromuscular-junction" data-a="470,180">${tube('tb-nrv2', 4, 'M470,250 C470,210 470,170 470,124')}<path class="f-nrv s" d="M450,124 C454,114 486,114 490,124 C486,132 454,132 450,124Z"/></g>
      <path class="tb tb-ink dash" stroke-width="1" d="M420,130 L330,300 M480,130 L560,300"/>
      <g data-s="myofibril" data-a="130,320"><rect class="f-mus s" x="60" y="300" width="500" height="40" rx="18" style="opacity:.6"/>${Array.from({ length: 10 }, (_, i) => `<path class="ss" d="M${80 + i * 50},302 v36"/>`).join('')}</g>
      <g data-s="actin" data-a="140,368">${sarc()}</g>
      <g data-s="myosin" data-a="310,420">${myo()}</g>
      <g data-s="z-disc" data-a="64,400"><rect class="f-nrv2 s" x="58" y="350" width="10" height="100" rx="3"/><rect class="f-nrv2 s" x="552" y="350" width="10" height="100" rx="3"/></g>
      <g data-s="m-line" data-a="310,456"><rect class="f-gld2 s" x="306" y="352" width="8" height="96" rx="3"/></g>`
  });
})();
