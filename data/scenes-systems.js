/* Body silhouette (400 x 1000 units, anterior view; viewer's left is the patient's right) and the system diagrams */
(() => {
  const L = window.L;
  L.BODY = '<path class="sil" d="M200,22 C172,22 152,44 152,78 C152,104 162,124 178,134 L181,152 C178,160 166,166 148,170 C126,176 110,182 102,194 C93,208 91,228 92,248 C90,284 84,320 80,352 C76,392 70,430 67,468 C62,486 55,500 55,516 C55,540 63,558 74,560 C85,561 91,548 91,532 C91,516 89,500 91,486 C95,450 100,412 106,378 C110,350 114,320 117,296 C119,276 123,258 128,248 C130,282 132,320 138,360 C140,386 136,410 132,436 C128,462 129,490 135,516 C140,580 146,640 150,690 C152,720 148,760 150,800 C152,850 160,888 163,918 C160,938 147,952 149,961 C151,970 176,971 186,967 C193,963 192,948 190,930 C188,900 186,860 186,820 C186,780 182,740 184,700 C186,640 192,580 194,540 C196,528 198,522 200,520 C202,522 204,528 206,540 C208,580 214,640 216,700 C218,740 214,780 214,820 C214,860 212,900 210,930 C208,948 207,963 214,967 C224,971 249,970 251,961 C253,952 240,938 237,918 C240,888 248,850 250,800 C252,760 248,720 250,690 C254,640 260,580 265,516 C271,490 272,462 268,436 C264,410 260,386 262,360 C268,320 270,282 272,248 C277,258 281,276 283,296 C286,320 290,350 294,378 C300,412 305,450 309,486 C311,500 309,516 309,532 C309,548 315,561 326,560 C337,558 345,540 345,516 C345,500 338,486 333,468 C330,430 324,392 320,352 C316,320 310,284 308,248 C309,228 307,208 298,194 C290,182 274,176 252,170 C234,166 222,160 219,152 L222,134 C238,124 248,104 248,78 C248,44 228,22 200,22 Z"/>';
  const mir = (d) => d; // shapes are written for both sides explicitly
  const tube = (cls, w, d, extra = '') => `<path class="tb ${cls}" stroke-width="${w}" d="${d}" ${extra}/>`;

  /* ================= CARDIOVASCULAR ================= */
  L.addSystem({
    id: 'cardio', name: 'Cardiovascular system', scene: 'sys-cardio', thumb: [100, 150, 200, 200],
    blurb: [
      'The heart and about 100,000 km of blood vessels move blood around the body continuously. The left side of the heart pumps oxygen-rich blood through the aorta to every tissue; the right side receives returning deoxygenated blood and sends it to the lungs.',
      'Arteries carry blood away from the heart under high pressure, capillaries are where oxygen, nutrients and waste are exchanged, and veins return blood at low pressure with the help of one-way valves and muscle pumps. Cardiovascular disease is the second biggest cause of death in the UK.'
    ]
  });
  L.addScene({
    id: 'sys-cardio', sys: 'cardio', name: 'Cardiovascular system', crumb: 'Cardiovascular', vb: [40, 20, 320, 960],
    inside: { heart: 'heart', aorta: 'artery', 'carotid-artery': 'artery', 'leg-arteries': 'artery', 'arm-arteries': 'artery', 'deep-veins': 'vein', 'saphenous-vein': 'vein', 'jugular-vein': 'vein' },
    svg: `{{BODY}}
      <g data-s="deep-veins" data-a="172,640">
        ${tube('tb-ven', 4.5, 'M194,470 C186,486 178,498 176,516 C172,560 170,620 170,690 C170,740 172,800 174,912')}
        ${tube('tb-ven', 4.5, 'M206,470 C214,486 222,498 224,516 C228,560 230,620 230,690 C230,740 228,800 226,912')}
      </g>
      <g data-s="saphenous-vein" data-a="185,760">
        ${tube('tb-ven2', 2, 'M186,926 C184,880 181,830 183,780 C185,730 186,690 188,640 C190,590 190,550 184,522')}
        ${tube('tb-ven2', 2, 'M214,926 C216,880 219,830 217,780 C215,730 214,690 212,640 C210,590 210,550 216,522')}
      </g>
      <g data-s="leg-arteries" data-a="161,620">
        ${tube('tb-art', 4.5, 'M212,468 C200,482 182,494 168,512 C162,560 160,620 160,690 C160,740 162,800 165,912')}
        ${tube('tb-art', 4.5, 'M214,468 C222,482 232,494 236,512 C240,560 240,620 240,690 C240,740 238,800 235,912')}
      </g>
      <g data-s="arm-arteries" data-a="95,330">
        ${tube('tb-art', 3.5, 'M204,208 C180,198 150,194 124,208 C112,226 104,262 99,300 C95,340 90,400 84,464 C80,490 76,510 72,530')}
        ${tube('tb-art', 3.5, 'M222,210 C240,200 254,196 276,208 C288,226 296,262 301,300 C305,340 310,400 316,464 C320,490 324,510 328,530')}
      </g>
      <g data-s="jugular-vein" data-a="180,160">
        ${tube('tb-ven', 3.5, 'M178,128 C178,150 180,176 186,200')}
        ${tube('tb-ven', 3.5, 'M222,128 C222,150 220,176 212,202')}
      </g>
      <g data-s="carotid-artery" data-a="219,160">
        ${tube('tb-art', 3.2, 'M206,208 C196,196 190,176 189,150 C188,140 188,132 187,124')}
        ${tube('tb-art', 3.2, 'M214,206 C214,190 213,170 212,150 C212,140 213,132 213,124')}
      </g>
      <g data-s="ivc" data-a="190,400">${tube('tb-ven', 7.5, 'M194,300 C192,350 192,420 194,472')}</g>
      <g data-s="svc" data-a="186,222">${tube('tb-ven', 7, 'M188,200 C187,214 188,230 191,250')}${tube('tb-ven', 4, 'M186,202 C196,204 206,203 212,202')}</g>
      <g data-s="aorta" data-a="225,380">${tube('tb-art', 8, 'M205,250 C201,226 205,208 217,204 C229,201 233,214 229,232 C225,280 220,360 214,468')}</g>
      <g data-s="pulmonary-trunk" data-a="214,236">${tube('tb-ven2', 6, 'M210,256 C210,242 214,232 222,230 C230,228 236,230 242,236')}${tube('tb-ven2', 4.5, 'M210,240 C200,234 186,234 172,240')}</g>
      <g data-s="heart" data-a="212,272">
        <path class="f-hrt s" d="M186,244 C197,230 224,229 237,244 C249,259 247,284 233,304 C224,298 207,295 194,288 C180,279 175,257 186,244Z"/>
        <path class="ss" d="M208,238 C205,258 211,282 229,300"/>
        <path class="ss" d="M188,262 C200,266 214,268 238,262"/>
      </g>`
  });

  /* ================= RESPIRATORY ================= */
  L.addSystem({
    id: 'resp', name: 'Respiratory system', scene: 'sys-resp', thumb: [118, 60, 164, 300],
    blurb: [
      'Every breath pulls air through the nose, pharynx, larynx and trachea, then down a tree of ever-smaller airways to about 480 million alveoli. There, oxygen diffuses into the blood and carbon dioxide diffuses out across a membrane thinner than a soap bubble.',
      'The diaphragm and the muscles between the ribs do the work of breathing. Lung disease ranges from very common conditions such as asthma and COPD to emergencies like pulmonary embolism and pneumothorax.'
    ]
  });
  L.addScene({
    id: 'sys-resp', sys: 'resp', name: 'Respiratory system', crumb: 'Respiratory', vb: [110, 40, 180, 330],
    inside: { lungs: 'lung', 'bronchi': 'lung' },
    svg: `{{BODY}}
      <path class="ss dash" d="M186,244 C197,230 224,229 237,244 C249,259 247,284 233,304 C224,298 207,295 194,288 C180,279 175,257 186,244Z"/>
      <g data-s="pleura" data-a="136,300">
        <path class="nofx" style="fill:var(--t-fluid);stroke:var(--t-fluid);stroke-width:9;stroke-linejoin:round" d="M180,196 C168,196 150,214 142,246 C134,280 132,312 136,338 C152,330 176,328 194,336 C196,300 196,250 192,214 C190,202 186,196 180,196Z"/>
        <path class="nofx" style="fill:var(--t-fluid);stroke:var(--t-fluid);stroke-width:9;stroke-linejoin:round" d="M220,196 C232,196 250,214 258,246 C266,280 268,312 264,338 C248,330 228,328 214,336 C214,320 222,310 228,300 C220,290 212,280 210,262 C208,240 210,212 220,196Z"/>
      </g>
      <g data-s="lungs" data-a="160,280">
        <path class="f-muc s" d="M180,196 C168,196 150,214 142,246 C134,280 132,312 136,338 C152,330 176,328 194,336 C196,300 196,250 192,214 C190,202 186,196 180,196Z"/>
        <path class="f-muc s" d="M220,196 C232,196 250,214 258,246 C266,280 268,312 264,338 C248,330 228,328 214,336 C214,320 222,310 228,300 C220,290 212,280 210,262 C208,240 210,212 220,196Z"/>
        <path class="ss" d="M145,272 C160,270 178,268 194,266 M192,226 C176,256 156,292 140,322 M213,228 C228,262 246,296 262,324"/>
      </g>
      <g data-s="diaphragm" data-a="250,338"><path class="f-mus s" d="M132,342 C148,322 186,322 200,335 C214,322 252,322 268,342 L268,351 C252,333 214,333 200,345 C186,333 148,333 132,351Z"/></g>
      <g data-s="bronchi" data-a="186,226">${tube('tb-crt', 6.5, 'M200,210 C194,220 186,228 176,240')}${tube('tb-crt', 6, 'M200,210 C208,220 218,228 230,242')}</g>
      <g data-s="trachea" data-a="200,184">
        <rect class="f-crt s" x="194.5" y="156" width="11" height="58" rx="5"/>
        <path class="ss" d="M195,163h10M195,170h10M195,177h10M195,184h10M195,191h10M195,198h10M195,205h10"/>
      </g>
      <g data-s="larynx" data-a="200,149"><path class="f-crt s" d="M192,140 L208,140 L206,158 L194,158Z"/><path class="ss" d="M200,140 L200,146"/></g>
      <g data-s="pharynx" data-a="200,122"><path class="f-muc s" d="M195,102 L205,102 L205,140 L195,140Z"/></g>
      <g data-s="sinuses" data-a="183,94">
        <path class="f-air s" d="M190,66 C193,60 207,60 210,66 C207,71 193,71 190,66Z"/>
        <ellipse class="f-air s" cx="183" cy="95" rx="6.5" ry="6"/><ellipse class="f-air s" cx="217" cy="95" rx="6.5" ry="6"/>
      </g>
      <g data-s="nasal-cavity" data-a="200,92"><path class="f-muc s" d="M195,80 C197,75 203,75 205,80 L209,102 C205,106 195,106 191,102Z"/></g>`
  });

  /* ================= NERVOUS ================= */
  L.addSystem({
    id: 'nervous', name: 'Nervous system', scene: 'sys-nervous', thumb: [100, 20, 200, 470],
    blurb: [
      'The brain and spinal cord form the central nervous system; 43 pairs of cranial and spinal nerves branch out from them as the peripheral nervous system. Together they sense the world, decide what to do and carry out every movement, thought and heartbeat adjustment.',
      'Signals travel as electrical impulses along neurons and jump between them as chemical messages at synapses. Neurological conditions include some of the most common reasons for hospital admission, from stroke and seizures to headache and dementia.'
    ]
  });
  L.addScene({
    id: 'sys-nervous', sys: 'nervous', name: 'Nervous system', crumb: 'Nervous', vb: [40, 20, 320, 960],
    inside: { brain: 'brain', 'spinal-cord': 'spinal', 'arm-nerves': 'neuron', 'sciatic-nerve': 'neuron' },
    svg: `{{BODY}}
      <g data-s="spinal-nerves" data-a="244,300">
        ${[180, 200, 220, 240, 260, 280, 300, 320, 340, 360, 380].map(y => tube('tb-nrv', 1.6, `M200,${y} C186,${y + 2} 168,${y + 8} 146,${y + 22}`) + tube('tb-nrv', 1.6, `M200,${y} C214,${y + 2} 232,${y + 8} 254,${y + 22}`)).join('')}
      </g>
      <g data-s="arm-nerves" data-a="99,300">
        ${tube('tb-nrv2', 2.4, 'M200,168 C176,172 150,180 128,200 C114,224 106,262 102,300 C97,340 92,400 86,462 C82,490 78,512 74,532')}
        ${tube('tb-nrv2', 2.4, 'M200,168 C224,172 250,180 272,200 C286,224 294,262 298,300 C303,340 308,400 314,462 C318,490 322,512 326,532')}
      </g>
      <g data-s="sciatic-nerve" data-a="166,600">
        ${tube('tb-nrv2', 3, 'M197,452 C186,470 176,492 170,520 C166,580 163,640 162,690 C160,740 160,800 162,860 C163,890 164,906 165,920')}
        ${tube('tb-nrv2', 3, 'M203,452 C214,470 224,492 230,520 C234,580 237,640 238,690 C240,740 240,800 238,860 C237,890 236,906 235,920')}
      </g>
      <g data-s="cauda-equina" data-a="200,440">${tube('tb-nrv', 1.4, 'M200,398 C198,420 196,440 194,466 M200,398 L200,470 M200,398 C202,420 204,440 206,466 M199,400 C196,420 192,444 188,462 M201,400 C204,420 208,444 212,462')}</g>
      <g data-s="spinal-cord" data-a="200,280">${tube('tb-nrv', 6, 'M200,104 L200,400')}</g>
      <g data-s="facial-nerve" data-a="166,104">${tube('tb-nrv2', 1.6, 'M158,96 C166,100 172,106 178,116 M158,96 C168,94 176,90 182,84 M158,96 C168,104 176,114 184,126')}</g>
      <g data-s="trigeminal-nerve" data-a="236,84">${tube('tb-nrv2', 1.6, 'M226,88 C220,80 214,72 208,64 M226,88 C220,92 214,96 208,98 M226,88 C224,100 222,110 216,122')}</g>
      <g data-s="brain" data-a="200,66">
        <path class="f-brn s" d="M200,34 C226,34 244,50 244,72 C244,90 232,100 214,102 L186,102 C168,100 156,90 156,72 C156,50 174,34 200,34Z"/>
        <path class="ss" d="M200,36 L200,100 M172,50 C180,56 178,64 186,68 M228,50 C220,56 222,64 214,68 M164,78 C174,74 182,80 190,78 M236,78 C226,74 218,80 210,78 M176,92 C184,88 190,92 196,90 M224,92 C216,88 210,92 204,90"/>
      </g>`
  });

  /* ================= SPECIAL SENSES ================= */
  L.addSystem({
    id: 'senses', name: 'Special senses', scene: 'sys-senses', thumb: [134, 26, 132, 120],
    blurb: [
      'Sight, hearing, balance, smell and taste each depend on specialised receptor cells that turn light, vibration, movement or chemicals into nerve signals. Most of that conversion happens within a few centimetres of the brain.',
      'Problems with the eyes and ears are among the most common reasons people see a GP, and sudden loss of vision or hearing can be an emergency.'
    ]
  });
  L.addScene({
    id: 'sys-senses', sys: 'senses', name: 'Special senses', crumb: 'Senses', vb: [132, 22, 136, 136],
    inside: { eye: 'eye', ear: 'ear' },
    svg: `{{BODY}}
      <g data-s="ear" data-a="152,90">
        <path class="f-skin2 s" d="M156,76 C148,74 144,82 145,92 C146,102 150,110 156,112 C158,104 157,92 156,76Z"/>
        <path class="f-skin2 s" d="M244,76 C252,74 256,82 255,92 C254,102 250,110 244,112 C242,104 243,92 244,76Z"/>
        <path class="ss" d="M152,84 C149,90 150,98 153,104 M248,84 C251,90 250,98 247,104"/>
      </g>
      <g data-s="eye" data-a="182,80">
        <path class="f-surf s" d="M170,80 C176,72 188,72 194,80 C188,88 176,88 170,80Z"/>
        <path class="f-surf s" d="M206,80 C212,72 224,72 230,80 C224,88 212,88 206,80Z"/>
        <circle class="f-iris" cx="182" cy="80" r="5"/><circle class="f-iris" cx="218" cy="80" r="5"/>
        <circle cx="182" cy="80" r="2.1" style="fill:var(--ink)"/><circle cx="218" cy="80" r="2.1" style="fill:var(--ink)"/>
      </g>
      <g data-s="nasal-cavity" data-a="200,96"><path class="f-skin2 s" d="M197,82 C198,90 196,98 192,102 C195,106 205,106 208,102 C204,98 202,90 203,82Z"/><path class="ss" d="M196,103 c1,1 2,1 3,0 M201,103 c1,1 2,1 3,0"/></g>
      <g data-s="tongue" data-a="200,116"><path class="f-muc s" d="M190,114 C192,110 208,110 210,114 C210,120 204,124 200,124 C196,124 190,120 190,114Z"/><path class="ss" d="M200,112 L200,121"/></g>`
  });

  /* ================= DIGESTIVE ================= */
  L.addSystem({
    id: 'gi', name: 'Digestive system', scene: 'sys-gi', thumb: [118, 300, 164, 240],
    blurb: [
      'The digestive tract is a muscular tube about 9 metres long, running from mouth to anus, with the liver, gallbladder and pancreas attached as accessory organs. It breaks food down mechanically and chemically, absorbs nutrients and water, and removes waste.',
      'Most absorption happens in the small intestine, whose folded lining has the surface area of a small flat. Digestive problems range from reflux and irritable bowel to emergencies such as appendicitis, bowel obstruction and gastrointestinal bleeding.'
    ]
  });
  L.addScene({
    id: 'sys-gi', sys: 'gi', name: 'Digestive system', crumb: 'Digestive', vb: [104, 60, 192, 486],
    inside: { stomach: 'stomach', liver: 'hepatobiliary', gallbladder: 'hepatobiliary', pancreas: 'hepatobiliary', 'small-intestine': 'villus', colon: 'gut-wall', oesophagus: 'gut-wall' },
    svg: `{{BODY}}
      <g data-s="salivary-glands" data-a="162,102">
        <ellipse class="f-gld s" cx="161" cy="102" rx="5" ry="9"/><ellipse class="f-gld s" cx="239" cy="102" rx="5" ry="9"/>
        <ellipse class="f-gld s" cx="178" cy="124" rx="5" ry="3.5"/><ellipse class="f-gld s" cx="222" cy="124" rx="5" ry="3.5"/>
      </g>
      <g data-s="oral-cavity" data-a="200,113"><ellipse class="f-muc s" cx="200" cy="113" rx="10" ry="4.5"/></g>
      <g data-s="pharynx" data-a="200,128"><path class="f-muc s" d="M196,117 L204,117 L204,144 L196,144Z"/></g>
      <g data-s="oesophagus" data-a="203,250">${tube('tb-mus', 6.5, 'M200,144 C200,200 202,280 207,342')}</g>
      <g data-s="small-intestine" data-a="200,458">
        <path class="f-muc s" d="M170,428 C190,420 214,420 234,428 C242,446 242,476 234,494 C214,502 186,502 168,494 C160,476 160,446 170,428Z"/>
        <path class="ss" d="M174,440 C186,432 196,446 208,438 C220,430 230,444 230,452 M170,460 C182,452 192,466 204,458 C216,450 226,464 234,470 M172,482 C184,474 196,488 208,480 C220,472 228,484 232,488"/>
      </g>
      <g data-s="colon" data-a="158,452">${tube('tb-org', 12, 'M158,500 L156,432 C156,420 162,414 172,414 L230,414 C240,414 246,420 246,432 L247,486 C248,500 236,506 224,504 C214,502 206,506 204,512')}</g>
      <g data-s="appendix" data-a="152,516">${tube('tb-org', 4, 'M157,504 C151,512 149,520 154,526')}</g>
      <g data-s="rectum" data-a="203,520">${tube('tb-mus', 9, 'M204,511 L203,530')}</g>
      <g data-s="anus" data-a="203,536"><circle class="f-mus2 s" cx="203" cy="536" r="3.5"/></g>
      <g data-s="pancreas" data-a="240,402"><path class="f-gld s" d="M186,402 C196,396 214,398 232,396 C242,394 254,392 258,398 C254,406 240,408 226,410 C212,412 198,414 188,412 C182,410 182,404 186,402Z"/></g>
      <g data-s="duodenum" data-a="182,422">${tube('tb-org', 7, 'M206,404 C196,406 184,404 181,414 C178,428 186,436 200,436 C210,436 216,432 220,426')}</g>
      <g data-s="stomach" data-a="244,368"><path class="f-org s" d="M212,338 C228,328 254,334 262,352 C270,372 262,396 244,406 C230,414 212,412 202,404 C196,398 200,390 208,392 C222,396 238,388 240,374 C242,360 230,352 218,354 C210,356 206,346 212,338Z"/></g>
      <g data-s="liver" data-a="160,350"><path class="f-liv s" d="M136,332 C160,318 214,320 232,330 C238,336 236,344 226,350 C206,362 190,378 176,398 C160,404 142,396 136,380 C130,364 130,344 136,332Z"/><path class="ss" d="M190,326 C192,342 190,358 184,372"/></g>
      <g data-s="gallbladder" data-a="178,392"><path class="f-bil s" d="M172,384 C178,380 186,384 186,392 C186,402 178,406 174,400 C170,394 168,388 172,384Z"/></g>`
  });

  /* ================= URINARY ================= */
  L.addSystem({
    id: 'renal', name: 'Urinary system', scene: 'sys-renal', thumb: [118, 334, 164, 210],
    blurb: [
      'Two fist-sized kidneys filter about 180 litres of blood plasma a day and return all but one or two litres of it, keeping salt, water, acid and potassium within tight limits. They also make hormones that control blood pressure, red cell production and bone health.',
      'Urine runs down the ureters to the bladder, which stores it until it leaves through the urethra. Kidney problems are often silent until late, which is why blood tests (creatinine and eGFR) and urine tests matter so much.'
    ]
  });
  L.addScene({
    id: 'sys-renal', sys: 'renal', name: 'Urinary system', crumb: 'Urinary', vb: [122, 336, 156, 206],
    inside: { kidney: 'kidney', 'renal-artery': 'artery', aorta: 'artery', bladder: 'bladder' },
    svg: `{{BODY}}
      <g data-s="ivc" data-a="190,452">${tube('tb-ven', 7.5, 'M193,340 C192,380 192,420 194,472')}</g>
      <g data-s="aorta" data-a="214,452">${tube('tb-art', 7.5, 'M215,340 C215,380 214,430 213,468')}${tube('tb-art', 5, 'M213,468 C206,480 196,488 186,500 M213,468 C220,480 226,488 232,500')}</g>
      <g data-s="renal-artery" data-a="223,397">${tube('tb-art', 3.4, 'M215,396 L230,396')}${tube('tb-art', 3.4, 'M214,402 C200,404 186,406 172,407')}</g>
      <g data-s="renal-vein" data-a="182,398">${tube('tb-ven', 3.6, 'M193,396 C182,396 178,398 173,400')}${tube('tb-ven', 3.6, 'M193,391 C205,390 218,390 228,391')}</g>
      <g data-s="ureter" data-a="183,452">${tube('tb-mus', 2.6, 'M228,404 C223,432 220,462 212,494')}${tube('tb-mus', 2.6, 'M172,410 C177,438 181,466 189,494')}</g>
      <g data-s="kidney" data-a="244,396">
        <path class="f-kid s" d="M240,368 C252,368 258,382 258,396 C258,410 252,422 240,422 C230,422 226,414 228,406 C230,400 226,398 226,394 C226,390 230,388 228,382 C226,374 230,368 240,368Z"/>
        <path class="f-kid s" d="M160,376 C148,376 142,390 142,404 C142,418 148,430 160,430 C170,430 174,422 172,414 C170,408 174,406 174,402 C174,398 170,396 172,390 C174,382 170,376 160,376Z"/>
      </g>
      <g data-s="adrenal" data-a="243,365"><path class="f-gld s" d="M232,371 C235,361 246,357 253,366 C249,369 240,371 232,371Z"/><path class="f-gld s" d="M168,379 C165,369 154,365 147,374 C151,377 160,379 168,379Z"/></g>
      <g data-s="bladder" data-a="200,500"><path class="f-muc s" d="M184,494 C184,484 216,484 216,494 C218,508 210,516 200,516 C190,516 182,508 184,494Z"/></g>
      <g data-s="urethra" data-a="200,526">${tube('tb-mus', 3, 'M200,515 L200,536')}</g>`
  });

  /* ================= ENDOCRINE ================= */
  L.addSystem({
    id: 'endo', name: 'Endocrine system', scene: 'sys-endo', thumb: [118, 30, 164, 500],
    blurb: [
      'Endocrine glands release hormones into the blood to coordinate growth, metabolism, stress responses, reproduction and the balance of salt, water, sugar and calcium. The hypothalamus and pituitary sit at the top of most of these chains, using feedback loops much like a thermostat.',
      'Because hormones act everywhere, endocrine disorders often cause vague, whole-body symptoms such as tiredness, weight change or thirst. Diabetes is by far the most common, affecting over 5 million people in the UK.'
    ]
  });
  L.addScene({
    id: 'sys-endo', sys: 'endo', name: 'Endocrine system', crumb: 'Endocrine', vb: [116, 30, 168, 500],
    inside: { thyroid: 'thyroid', adrenal: 'adrenal', pituitary: 'pituitary', hypothalamus: 'pituitary', pancreas: 'islet' },
    svg: `{{BODY}}
      <path class="ss" d="M200,34 C226,34 244,50 244,72 C244,90 232,100 214,102 L186,102 C168,100 156,90 156,72 C156,50 174,34 200,34Z"/>
      <path class="ss dash" d="M240,368 C252,368 258,382 258,396 C258,410 252,422 240,422 C230,422 226,414 228,406 C230,400 226,394 228,382 C226,374 230,368 240,368Z M160,376 C148,376 142,390 142,404 C142,418 148,430 160,430 C170,430 174,422 172,414 C170,408 174,402 172,390 C174,382 170,376 160,376Z"/>
      <g data-s="hypothalamus" data-a="200,66"><ellipse class="f-gld s" cx="200" cy="66" rx="6" ry="4"/></g>
      <g data-s="pituitary" data-a="200,75"><path class="tb tb-gld" stroke-width="1.6" d="M200,70 L200,74"/><circle class="f-gld2 s" cx="200" cy="77" r="3.6"/></g>
      <g data-s="pineal" data-a="210,58"><ellipse class="f-gld s" cx="209" cy="58" rx="3" ry="2.4"/></g>
      <g data-s="thyroid" data-a="200,156"><path class="f-gld s" d="M200,150 C196,146 186,144 184,152 C182,162 186,170 194,168 C198,166 200,162 200,160 C200,162 202,166 206,168 C214,170 218,162 216,152 C214,144 204,146 200,150Z"/></g>
      <g data-s="parathyroid" data-a="214,150"><circle class="f-gld2 s" cx="187" cy="151" r="2.3"/><circle class="f-gld2 s" cx="188" cy="164" r="2.3"/><circle class="f-gld2 s" cx="213" cy="151" r="2.3"/><circle class="f-gld2 s" cx="212" cy="164" r="2.3"/></g>
      <g data-s="thymus" data-a="200,214"><path class="f-lym s" d="M199,196 C190,198 186,210 188,224 C190,232 198,234 199,226 C200,234 210,232 212,224 C214,210 210,198 201,196Z"/></g>
      <g data-s="adrenal" data-a="243,365"><path class="f-gld s" d="M232,371 C235,361 246,357 253,366 C249,369 240,371 232,371Z"/><path class="f-gld s" d="M168,379 C165,369 154,365 147,374 C151,377 160,379 168,379Z"/></g>
      <g data-s="pancreas" data-a="240,402"><path class="f-gld s" d="M186,402 C196,396 214,398 232,396 C242,394 254,392 258,398 C254,406 240,408 226,410 C212,412 198,414 188,412 C182,410 182,404 186,402Z"/></g>
      <g data-s="gonads" data-a="222,486"><ellipse class="f-gld s" cx="177" cy="486" rx="7" ry="4.5"/><ellipse class="f-gld s" cx="223" cy="486" rx="7" ry="4.5"/></g>`
  });

  /* ================= MUSCULOSKELETAL ================= */
  const vert = () => { let o = ''; for (let y = 134; y < 452; y += 13.4) o += `<rect class="f-bone s" x="${195.5 - (y - 134) / 120}" y="${y.toFixed(1)}" width="${9 + (y - 134) / 60}" height="10.6" rx="2.4"/>`; return o; };
  const ribs = () => { let o = ''; [196, 212, 228, 244, 260, 276, 292, 306].forEach((y, i) => { const w = 54 + i * 3; o += tube('tb-bone', 3.4, `M196,${y} C${196 - w * .45},${y - 10} ${196 - w},${y - 4} ${196 - w * 1.06},${y + 20}`) + tube('tb-bone', 3.4, `M204,${y} C${204 + w * .45},${y - 10} ${204 + w},${y - 4} ${204 + w * 1.06},${y + 20}`); }); return o; };
  L.addSystem({
    id: 'msk', name: 'Musculoskeletal system', scene: 'sys-msk', thumb: [60, 20, 280, 560],
    blurb: [
      'An adult skeleton has 206 bones, held together at joints by ligaments and moved by more than 600 skeletal muscles pulling on tendons. Bone is living tissue: it stores calcium, houses the marrow that makes blood cells and remodels itself completely about every ten years.',
      'Musculoskeletal problems such as back pain and arthritis are the leading cause of disability in the UK, and fractures in older people (especially of the hip) are a major cause of hospital admission.'
    ]
  });
  L.addScene({
    id: 'sys-msk', sys: 'msk', name: 'Musculoskeletal system', crumb: 'Musculoskeletal', vb: [40, 20, 320, 960],
    inside: { femur: 'bone', humerus: 'bone', knee: 'knee', spine: 'vertebra', 'skeletal-muscle': 'muscle' },
    svg: `{{BODY}}
      <g data-s="skull" data-a="200,62">
        <path class="f-bone s" d="M200,28 C226,28 244,46 244,72 C244,92 236,104 228,112 L226,126 C220,134 180,134 174,126 L172,112 C164,104 156,92 156,72 C156,46 174,28 200,28Z"/>
        <ellipse class="f-paper" cx="183" cy="82" rx="9" ry="7"/><ellipse class="f-paper" cx="217" cy="82" rx="9" ry="7"/><path class="f-paper" d="M197,96 L203,96 L200,106Z"/>
        <path class="ss" d="M182,118 L218,118 M186,114 v8 M192,114 v8 M198,114 v8 M204,114 v8 M210,114 v8 M216,114 v6"/>
      </g>
      <g data-s="spine" data-a="200,380">${vert()}</g>
      <g data-s="ribcage" data-a="146,262"><rect class="f-bone s" x="195" y="186" width="10" height="100" rx="4"/>${ribs()}</g>
      <g data-s="clavicle" data-a="160,182">${tube('tb-bone', 5, 'M196,182 C180,176 160,186 126,184')}${tube('tb-bone', 5, 'M204,182 C220,176 240,186 274,184')}</g>
      <g data-s="shoulder" data-a="112,198"><circle class="f-bone s" cx="113" cy="198" r="9"/><circle class="f-bone s" cx="287" cy="198" r="9"/></g>
      <g data-s="humerus" data-a="99,280">${tube('tb-bone', 9, 'M110,208 C104,250 98,300 92,346')}${tube('tb-bone', 9, 'M290,208 C296,250 302,300 308,346')}</g>
      <g data-s="forearm-bones" data-a="84,410">${tube('tb-bone', 4.6, 'M88,356 C84,400 78,440 72,472 M97,356 C94,400 88,440 82,474')}${tube('tb-bone', 4.6, 'M312,356 C316,400 322,440 328,472 M303,356 C306,400 312,440 318,474')}</g>
      <g data-s="hand-bones" data-a="74,512">
        <path class="f-bone s" d="M66,478 C72,474 84,476 86,482 C88,490 84,496 76,498 C68,498 62,490 66,478Z"/><path class="f-bone s" d="M334,478 C328,474 316,476 314,482 C312,490 316,496 324,498 C332,498 338,490 334,478Z"/>
        ${tube('tb-bone', 3, 'M68,498 L60,530 M73,499 L68,548 M78,499 L76,550 M83,497 L84,544 M86,492 L92,514')}${tube('tb-bone', 3, 'M332,498 L340,530 M327,499 L332,548 M322,499 L324,550 M317,497 L316,544 M314,492 L308,514')}
      </g>
      <g data-s="pelvis" data-a="200,470"><path class="f-bone s" d="M150,430 C140,452 148,486 176,500 C186,506 194,508 200,508 C206,508 214,506 224,500 C252,486 260,452 250,430 C236,444 216,452 200,452 C184,452 164,444 150,430Z"/><ellipse class="f-paper" cx="182" cy="488" rx="7" ry="9"/><ellipse class="f-paper" cx="218" cy="488" rx="7" ry="9"/></g>
      <g data-s="hip" data-a="163,492"><circle class="f-bone2 s" cx="163" cy="492" r="8"/><circle class="f-bone2 s" cx="237" cy="492" r="8"/></g>
      <g data-s="femur" data-a="160,600">${tube('tb-bone', 10, 'M166,496 C163,560 160,620 157,688')}${tube('tb-bone', 10, 'M234,496 C237,560 240,620 243,688')}</g>
      <g data-s="knee" data-a="156,700"><ellipse class="f-bone2 s" cx="156" cy="699" rx="9" ry="10"/><ellipse class="f-bone2 s" cx="244" cy="699" rx="9" ry="10"/></g>
      <g data-s="lower-leg-bones" data-a="160,800">${tube('tb-bone', 7.5, 'M157,710 C158,780 160,850 162,906 M146,716 C148,780 150,850 152,902')}${tube('tb-bone', 7.5, 'M243,710 C242,780 240,850 238,906 M254,716 C252,780 250,850 248,902')}</g>
      <g data-s="achilles-tendon" data-a="168,908">${tube('tb-crt', 3, 'M168,880 L168,924')}${tube('tb-crt', 3, 'M232,880 L232,924')}</g>
      <g data-s="foot-bones" data-a="160,944"><path class="f-bone s" d="M152,914 C160,910 170,912 172,920 C176,936 184,950 186,962 C176,966 156,966 151,960 C148,946 148,926 152,914Z"/><path class="f-bone s" d="M248,914 C240,910 230,912 228,920 C224,936 216,950 214,962 C224,966 244,966 249,960 C252,946 252,926 248,914Z"/></g>
      <g data-s="skeletal-muscle" data-a="252,600" style="opacity:.92">
        <path class="f-mus s" d="M282,190 C300,192 310,212 306,244 C300,236 292,220 284,208Z"/>
        <path class="f-mus s" d="M300,248 C308,272 310,300 306,330 C300,322 296,296 296,270Z"/>
        <path class="f-mus s" d="M236,512 C252,520 262,560 260,620 C258,656 252,680 246,690 C240,680 236,650 236,610 C236,570 234,536 236,512Z"/>
        <path class="ss" d="M244,540 C248,580 250,620 248,672"/>
      </g>`
  });

  /* ================= LYMPHATIC & IMMUNE ================= */
  const nodes = (pts) => pts.map(([x, y]) => `<ellipse class="f-lym2 s" cx="${x}" cy="${y}" rx="3.4" ry="2.6"/>`).join('');
  L.addSystem({
    id: 'lymph', name: 'Lymphatic and immune system', scene: 'sys-lymph', thumb: [70, 60, 260, 520],
    blurb: [
      'Lymphatic vessels collect the fluid that leaks out of capillaries (about 3 litres a day) and filter it through some 600 lymph nodes before returning it to the blood. The spleen filters the blood itself, removing old red cells and trapping microbes.',
      'White blood cells are made in the bone marrow and trained in the thymus and lymph nodes. Swollen nodes are usually a sign of infection, but persistent, painless swelling can point to lymphoma or other cancers.'
    ]
  });
  L.addScene({
    id: 'sys-lymph', sys: 'lymph', name: 'Lymphatic and immune system', crumb: 'Lymphatic', vb: [40, 20, 320, 960],
    inside: { 'lymph-nodes': 'lymph-node', 'bone-marrow': 'blood' },
    svg: `{{BODY}}
      <g data-s="lymphatic-vessels" data-a="100,420">
        ${tube('tb-lym', 1.2, 'M74,530 C82,460 92,380 100,300 C104,260 112,230 130,220 M326,530 C318,460 308,380 300,300 C296,260 288,230 270,220 M165,910 C162,820 160,700 162,600 C164,560 166,530 172,512 M235,910 C238,820 240,700 238,600 C236,560 234,530 228,512 M172,512 C180,480 190,450 200,430 M228,512 C220,480 210,450 200,430 M182,142 C186,160 192,176 196,190 M218,142 C214,160 208,176 204,190')}
      </g>
      <g data-s="bone-marrow" data-a="158,600"><path class="f-mar s" d="M162,520 C163,560 161,620 158,676 C156,680 154,680 154,676 C156,620 158,560 158,520Z"/><path class="f-mar s" d="M238,520 C237,560 239,620 242,676 C244,680 246,680 246,676 C244,620 242,560 242,520Z"/></g>
      <g data-s="thoracic-duct" data-a="202,330">${tube('tb-lym', 2.2, 'M202,432 C202,380 198,300 196,230 C195,206 200,192 212,188')}</g>
      <g data-s="spleen" data-a="263,354"><path class="f-org2 s" d="M256,334 C268,332 276,344 274,360 C272,372 264,378 258,372 C254,366 252,348 256,334Z"/></g>
      <g data-s="thymus" data-a="200,214"><path class="f-lym s" d="M199,196 C190,198 186,210 188,224 C190,232 198,234 199,226 C200,234 210,232 212,224 C214,210 210,198 201,196Z"/></g>
      <g data-s="tonsils" data-a="200,110"><ellipse class="f-lym s" cx="194" cy="110" rx="3" ry="4"/><ellipse class="f-lym s" cx="206" cy="110" rx="3" ry="4"/></g>
      <g data-s="lymph-nodes" data-a="134,224">${nodes([[181, 136], [179, 146], [184, 154], [219, 136], [221, 146], [216, 154], [132, 218], [136, 226], [130, 230], [268, 218], [264, 226], [270, 230], [170, 508], [176, 514], [166, 516], [230, 508], [224, 514], [234, 516], [196, 420], [204, 428], [198, 440]])}</g>`
  });

  /* ================= REPRODUCTIVE: FEMALE ================= */
  L.addSystem({
    id: 'repro-f', name: 'Female reproductive system', scene: 'sys-repro-f', thumb: [130, 200, 140, 330],
    blurb: [
      'The ovaries release an egg roughly once a month and produce oestrogen and progesterone, which prepare the lining of the uterus for pregnancy. If an egg is fertilised in a fallopian tube, the embryo implants in the uterus and the placenta forms.',
      'The breasts produce milk after pregnancy. Gynaecological and breast conditions range from very common problems such as heavy periods and endometriosis to cancers that national screening programmes are designed to catch early.'
    ]
  });
  L.addScene({
    id: 'sys-repro-f', sys: 'repro-f', name: 'Female reproductive system', crumb: 'Female reproductive', vb: [130, 210, 140, 330],
    inside: { uterus: 'female-pelvis', ovary: 'female-pelvis', 'fallopian-tube': 'female-pelvis', cervix: 'female-pelvis', breast: 'breast' },
    svg: `{{BODY}}
      <path class="ss dash" d="M184,494 C184,484 216,484 216,494 C218,508 210,516 200,516 C190,516 182,508 184,494Z"/>
      <g data-s="breast" data-a="234,252">
        <path class="f-skin2 s" d="M146,236 C144,256 156,272 172,272 C186,272 194,262 194,250"/><path class="f-skin2 s" d="M254,236 C256,256 244,272 228,272 C214,272 206,262 206,250"/>
        <circle class="f-mus2" cx="172" cy="258" r="2.4"/><circle class="f-mus2" cx="228" cy="258" r="2.4"/>
      </g>
      <g data-s="fallopian-tube" data-a="180,457">${tube('tb-mus', 2.4, 'M192,458 C184,450 172,450 167,460')}${tube('tb-mus', 2.4, 'M208,458 C216,450 228,450 233,460')}</g>
      <g data-s="ovary" data-a="168,468"><ellipse class="f-gld s" cx="168" cy="468" rx="6" ry="4.4"/><ellipse class="f-gld s" cx="232" cy="468" rx="6" ry="4.4"/></g>
      <g data-s="uterus" data-a="200,470"><path class="f-mus s" d="M189,456 C189,447 211,447 211,456 C213,472 207,486 203,492 L197,492 C193,486 187,472 189,456Z"/></g>
      <g data-s="cervix" data-a="200,495"><rect class="f-mus2 s" x="196" y="491" width="8" height="7" rx="2.5"/></g>
      <g data-s="vagina" data-a="200,512">${tube('tb-muc', 6, 'M200,499 L200,526')}</g>`
  });

  /* ================= REPRODUCTIVE: MALE ================= */
  L.addSystem({
    id: 'repro-m', name: 'Male reproductive system', scene: 'sys-repro-m', thumb: [150, 450, 100, 120],
    blurb: [
      'The testes make sperm and testosterone. Sperm mature in the epididymis, travel up the vas deferens and mix with fluid from the seminal vesicles and prostate before leaving through the urethra, which the reproductive and urinary systems share.',
      'Prostate cancer is the most common cancer in men in the UK, and testicular cancer is the most common cancer in young men; a painful, swollen testis can be an emergency (torsion).'
    ]
  });
  L.addScene({
    id: 'sys-repro-m', sys: 'repro-m', name: 'Male reproductive system', crumb: 'Male reproductive', vb: [150, 456, 100, 116],
    inside: { prostate: 'male-pelvis', testis: 'male-pelvis', epididymis: 'male-pelvis' },
    svg: `{{BODY}}
      <path class="ss dash" d="M184,476 C184,466 216,466 216,476 C218,490 210,496 200,496 C190,496 182,490 184,476Z"/>
      <path class="ss" d="M184,540 C182,560 192,570 200,566 C208,570 218,560 216,540"/>
      <g data-s="vas-deferens" data-a="183,520">${tube('tb-mus', 1.8, 'M190,546 C182,530 180,510 192,494')}${tube('tb-mus', 1.8, 'M210,546 C218,530 220,510 208,494')}</g>
      <g data-s="seminal-vesicle" data-a="211,490"><ellipse class="f-gld s" cx="191" cy="491" rx="5" ry="2.4" transform="rotate(-20 191 491)"/><ellipse class="f-gld s" cx="209" cy="491" rx="5" ry="2.4" transform="rotate(20 209 491)"/></g>
      <g data-s="prostate" data-a="200,502"><circle class="f-gld2 s" cx="200" cy="502" r="6"/></g>
      <g data-s="penis" data-a="200,526"><path class="f-skin2 s" d="M195.5,508 L195.5,538 C195.5,545 204.5,545 204.5,538 L204.5,508Z"/></g>
      <g data-s="urethra" data-a="200,522">${tube('tb-mus', 1.4, 'M200,502 L200,542')}</g>
      <g data-s="testis" data-a="191,553"><ellipse class="f-org s" cx="191" cy="553" rx="5.5" ry="7.5"/><ellipse class="f-org s" cx="209" cy="553" rx="5.5" ry="7.5"/></g>
      <g data-s="epididymis" data-a="186,548">${tube('tb-org', 2.2, 'M186,546 C184,552 185,558 188,561')}${tube('tb-org', 2.2, 'M214,546 C216,552 215,558 212,561')}</g>`
  });

  /* ================= SKIN ================= */
  L.addSystem({
    id: 'skin', name: 'Skin, hair and nails', scene: 'sys-skin', thumb: [40, 20, 320, 520],
    blurb: [
      'Skin is the largest organ, covering about 2 square metres and weighing around 4 kg. It keeps water in and microbes out, regulates temperature through sweat and blood flow, makes vitamin D in sunlight and is packed with nerve endings for touch, pain and temperature.',
      'The outer layer renews itself roughly every month. Skin conditions are the most common reason for a new GP consultation, and skin cancer is the most common cancer in the UK.'
    ]
  });
  L.addScene({
    id: 'sys-skin', sys: 'skin', name: 'Skin, hair and nails', crumb: 'Skin', vb: [40, 20, 320, 960],
    inside: { skin: 'skin-section', hair: 'skin-section' },
    svg: `<g data-s="skin" data-a="122,300"><path class="f-skin s" d="M200,22 C172,22 152,44 152,78 C152,104 162,124 178,134 L181,152 C178,160 166,166 148,170 C126,176 110,182 102,194 C93,208 91,228 92,248 C90,284 84,320 80,352 C76,392 70,430 67,468 C62,486 55,500 55,516 C55,540 63,558 74,560 C85,561 91,548 91,532 C91,516 89,500 91,486 C95,450 100,412 106,378 C110,350 114,320 117,296 C119,276 123,258 128,248 C130,282 132,320 138,360 C140,386 136,410 132,436 C128,462 129,490 135,516 C140,580 146,640 150,690 C152,720 148,760 150,800 C152,850 160,888 163,918 C160,938 147,952 149,961 C151,970 176,971 186,967 C193,963 192,948 190,930 C188,900 186,860 186,820 C186,780 182,740 184,700 C186,640 192,580 194,540 C196,528 198,522 200,520 C202,522 204,528 206,540 C208,580 214,640 216,700 C218,740 214,780 214,820 C214,860 212,900 210,930 C208,948 207,963 214,967 C224,971 249,970 251,961 C253,952 240,938 237,918 C240,888 248,850 250,800 C252,760 248,720 250,690 C254,640 260,580 265,516 C271,490 272,462 268,436 C264,410 260,386 262,360 C268,320 270,282 272,248 C277,258 281,276 283,296 C286,320 290,350 294,378 C300,412 305,450 309,486 C311,500 309,516 309,532 C309,548 315,561 326,560 C337,558 345,540 345,516 C345,500 338,486 333,468 C330,430 324,392 320,352 C316,320 310,284 308,248 C309,228 307,208 298,194 C290,182 274,176 252,170 C234,166 222,160 219,152 L222,134 C238,124 248,104 248,78 C248,44 228,22 200,22 Z"/></g>
      <g data-s="hair" data-a="200,36"><path class="f-hair s" d="M154,74 C150,42 174,20 200,20 C226,20 250,42 246,74 C238,56 220,44 200,44 C180,44 162,56 154,74Z"/></g>
      <g data-s="nails" data-a="70,556"><ellipse class="f-surf s" cx="60" cy="548" rx="2.6" ry="3.4"/><ellipse class="f-surf s" cx="70" cy="556" rx="2.6" ry="3.4"/><ellipse class="f-surf s" cx="340" cy="548" rx="2.6" ry="3.4"/><ellipse class="f-surf s" cx="330" cy="556" rx="2.6" ry="3.4"/><ellipse class="f-surf s" cx="182" cy="962" rx="3" ry="2.4"/><ellipse class="f-surf s" cx="218" cy="962" rx="3" ry="2.4"/></g>`
  });
})();
