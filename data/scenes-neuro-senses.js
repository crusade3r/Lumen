/* Drill-down scenes: brain (lateral), brain (midline), spinal cord, neuron, eye, ear */
(() => {
  const L = window.L;
  const tube = (cls, w, d, extra = '') => `<path class="tb ${cls}" stroke-width="${w}" d="${d}" ${extra}/>`;
  const cerebrum = 'M112,262 C96,196 128,118 214,84 C300,52 412,60 478,110 C528,150 548,214 524,262 C512,286 492,298 468,302 C440,306 410,302 392,300 C360,330 320,346 270,344 C220,342 176,330 160,310 C140,300 120,290 112,262Z';
  const gyri = '<path class="ss" d="M150,180 C176,170 190,190 214,176 M140,222 C170,212 196,232 226,216 M200,120 C220,136 246,124 262,140 M236,104 C246,124 266,140 268,170 M380,92 C384,118 400,132 410,150 M420,150 C440,140 456,160 470,150 M396,180 C420,176 434,196 456,190 M220,290 C250,280 280,300 316,290 M200,316 C240,310 280,326 340,314 M480,200 C496,214 500,236 512,244"/>';

  /* ---------------- BRAIN, LATERAL ---------------- */
  L.addScene({
    id: 'brain', sys: 'nervous', name: 'Brain', sub: 'Left side view, front of the head to the left', vb: [80, 40, 470, 440],
    inside: { 'deep-brain': 'brain-mid', brainstem: 'brain-mid' },
    intro: ['The brain weighs about 1.4 kg and contains roughly 86 billion neurons. Its wrinkled outer layer, the cerebral cortex, is divided into four lobes, each with its own specialities, while the cerebellum fine-tunes movement and the brainstem keeps you breathing and conscious.',
      'Knowing which lobe does what lets doctors work out where a stroke or tumour is from the symptoms alone. Open the dashed region to see the structures hidden in the middle of the brain.'],
    svg: `
      <g data-s="meninges" data-a="300,52"><path class="nofx" style="fill:var(--t-fluid);stroke:var(--t-fluid);stroke-width:14;stroke-linejoin:round" d="${cerebrum}"/></g>
      <g data-s="brainstem" data-a="356,420"><path class="f-brn2 s" d="M330,316 C346,318 362,324 372,338 C378,370 374,410 368,452 L342,454 C340,416 332,372 322,340Z"/></g>
      <g data-s="cerebellum" data-a="460,360"><path class="f-brn2 s" d="M392,302 C420,298 460,302 486,312 C512,322 522,350 502,372 C480,392 430,396 400,382 C380,372 376,340 392,302Z"/><path class="ss" d="M398,320 C430,314 470,318 500,330 M396,340 C430,334 470,338 506,350 M402,360 C430,356 466,360 494,368"/></g>
      <g data-s="frontal-lobe" data-a="180,190"><path class="f-brn s" d="M112,262 C96,196 128,118 214,84 C254,70 292,62 330,62 C316,120 300,180 290,230 L330,236 L170,262 C150,266 128,270 112,262Z"/></g>
      <g data-s="parietal-lobe" data-a="400,140"><path class="f-brn s" style="filter:brightness(.97) hue-rotate(-8deg)" d="M330,62 C390,60 440,76 470,100 C466,150 466,200 468,236 L360,212 L330,236 L290,230 C300,180 316,120 330,62Z"/></g>
      <g data-s="occipital-lobe" data-a="500,220"><path class="f-brn s" style="filter:brightness(.93)" d="M470,100 C510,130 540,190 524,262 C512,286 492,298 468,302 C456,300 452,280 456,262 L468,236 C466,200 466,150 470,100Z"/></g>
      <g data-s="temporal-lobe" data-a="300,300"><path class="f-brn s" style="filter:brightness(.95) hue-rotate(8deg)" d="M170,262 L330,236 L360,212 L468,236 L456,262 C452,280 456,300 468,302 C440,306 410,302 392,300 C360,330 320,346 270,344 C220,342 176,330 160,310 C148,296 152,272 170,262Z"/></g>
      ${gyri}
      <g data-s="motor-cortex" data-a="300,120"><path class="f-art s" style="opacity:.55" d="M310,64 C296,120 282,180 274,228 L290,230 C300,180 316,120 330,62Z"/></g>
      <g data-s="sensory-cortex" data-a="330,130"><path class="f-ven s" style="opacity:.5" d="M330,62 C316,120 300,180 290,230 L306,232 C316,180 332,120 350,63Z"/></g>
      <g data-s="brocas-area" data-a="226,246"><ellipse class="f-gld s" style="opacity:.85" cx="226" cy="246" rx="28" ry="13" transform="rotate(-8 226 246)"/></g>
      <g data-s="wernickes-area" data-a="400,236"><ellipse class="f-gld2 s" style="opacity:.85" cx="400" cy="238" rx="30" ry="14" transform="rotate(10 400 238)"/></g>
      <g data-s="visual-cortex" data-a="516,240"><ellipse class="f-lym s" style="opacity:.85" cx="514" cy="240" rx="12" ry="22"/></g>
      <g data-s="deep-brain" data-a="330,170"><ellipse cx="330" cy="172" rx="72" ry="40" class="dash" style="fill:var(--surface);fill-opacity:.35;stroke:var(--vein);stroke-width:1.6"/><text class="cap" x="330" y="176" text-anchor="middle" font-size="13">deep structures</text></g>`
  });

  /* ---------------- BRAIN, MIDLINE ---------------- */
  L.addScene({
    id: 'brain-mid', sys: 'nervous', name: 'Deep brain', crumb: 'Deep brain', sub: 'Brain cut down the midline, front to the left', vb: [80, 40, 470, 440],
    inside: { pituitary: 'pituitary', hypothalamus: 'pituitary' },
    intro: ['Cut down the middle, the brain shows the structures that relay, regulate and remember. The thalamus relays almost every sense to the cortex, the hypothalamus controls hormones, hunger, thirst and temperature, and the brainstem runs breathing, heart rate and consciousness.',
      'Fluid-filled ventricles produce cerebrospinal fluid, which cushions the brain. Dashed outlines show structures that sit just to the side of this plane.'],
    svg: `
      <path class="f-brn s" d="${cerebrum}"/>${gyri}
      <g data-s="prefrontal-cortex" data-a="170,180"><path class="f-brn2 s" style="opacity:.75" d="M118,240 C104,186 134,124 200,94 C210,140 210,190 200,236 C170,246 140,248 118,240Z"/></g>
      <g data-s="cerebellum" data-a="470,350"><path class="f-brn2 s" d="M392,302 C420,298 460,302 486,312 C512,322 522,350 502,372 C480,392 430,396 400,382 C380,372 376,340 392,302Z"/>${tube('tb-org', 2, 'M440,346 L400,330 M440,346 L470,322 M440,346 L486,352 M440,346 L462,376 M440,346 L420,372')}</g>
      <g data-s="corpus-callosum" data-a="320,160"><path class="f-bone s" d="M210,190 C240,150 330,140 400,168 C420,178 424,196 410,202 C380,186 320,176 260,190 C240,196 232,214 218,212 C208,210 204,198 210,190Z"/></g>
      <g data-s="ventricles" data-a="300,200"><path class="f-fld s" d="M236,206 C270,192 340,188 392,204 C380,214 360,214 340,212 C300,210 266,214 244,222Z"/><path class="f-fld s" d="M372,322 L388,338 L372,352Z"/></g>
      <g data-s="basal-ganglia" data-a="292,232"><ellipse cx="292" cy="230" rx="34" ry="16" class="dash" style="fill:var(--t-grey);fill-opacity:.35;stroke:var(--vein);stroke-width:1.4"/></g>
      <g data-s="thalamus" data-a="340,236"><ellipse class="f-gry s" cx="340" cy="236" rx="38" ry="22"/></g>
      <g data-s="pineal" data-a="390,246"><ellipse class="f-gld s" cx="388" cy="246" rx="7" ry="5"/></g>
      <g data-s="hypothalamus" data-a="290,266"><path class="f-gld s" d="M276,256 C290,250 306,254 310,264 C306,276 290,282 280,276 C272,270 270,262 276,256Z"/></g>
      <g data-s="optic-chiasm" data-a="262,288"><ellipse class="f-nrv s" cx="262" cy="286" rx="10" ry="5"/></g>
      <g data-s="pituitary" data-a="282,310">${tube('tb-gld', 3, 'M286,280 L284,298')}<ellipse class="f-gld2 s" cx="283" cy="306" rx="11" ry="8"/></g>
      <g data-s="hippocampus" data-a="404,286"><path class="dash" style="fill:var(--t-gland);fill-opacity:.3;stroke:var(--vein);stroke-width:1.4" d="M360,282 C380,270 410,272 428,282 C440,290 436,302 422,300 C404,296 384,296 368,300 C358,300 352,290 360,282Z"/></g>
      <g data-s="midbrain" data-a="344,282"><path class="f-brn2 s" d="M326,262 C344,262 360,266 366,280 L360,306 L330,306 C324,290 322,274 326,262Z"/></g>
      <g data-s="substantia-nigra" data-a="342,292"><path class="s" style="fill:var(--t-stroke)" d="M332,288 C340,284 352,286 356,292 C350,298 338,298 332,294Z"/></g>
      <g data-s="pons" data-a="348,334"><path class="f-brn2 s" d="M330,306 L362,306 C380,318 382,350 364,362 L334,362 C318,350 318,320 330,306Z"/></g>
      <g data-s="medulla" data-a="348,396"><path class="f-brn2 s" d="M334,362 L364,362 C364,390 360,410 356,430 L340,430 C338,410 334,390 334,362Z"/></g>
      <g data-s="spinal-cord" data-a="348,450">${tube('tb-nrv', 15, 'M348,430 L348,476')}</g>`
  });

  /* ---------------- SPINAL CORD, CROSS-SECTION ---------------- */
  const gm = 'M300,226 C290,226 284,214 280,196 C276,176 268,160 252,150 C246,156 252,176 258,196 C262,212 258,226 246,236 C230,248 218,262 220,282 C222,300 238,310 256,304 C272,298 284,282 292,268 C296,262 304,262 308,268 C316,282 328,298 344,304 C362,310 378,300 380,282 C382,262 370,248 354,236 C342,226 338,212 342,196 C348,176 354,156 348,150 C332,160 324,176 320,196 C316,214 310,226 300,226Z';
  L.addScene({
    id: 'spinal', sys: 'nervous', name: 'Spinal cord', sub: 'Cross-section, back of the body at the top', vb: [40, 60, 520, 380],
    intro: ['The spinal cord is about 45 cm long and as wide as a finger. In cross-section, a butterfly of grey matter (nerve cell bodies) sits inside white matter made of long tracts carrying signals up to the brain and down to the muscles.',
      'Sensory information enters through the dorsal roots at the back; motor commands leave through the ventral roots at the front. Because each tract runs in a fixed place, the pattern of weakness and numbness shows exactly where the cord is damaged.'],
    svg: `
      <g data-s="dura-mater" data-a="300,92"><circle class="f-skin2 s" cx="300" cy="240" r="148"/></g>
      <g data-s="subarachnoid-space" data-a="300,110"><circle class="f-fld s" cx="300" cy="240" r="136"/></g>
      <g data-s="spinal-nerve" data-a="96,250">${tube('tb-nrv2', 14, 'M190,190 C150,220 120,240 70,250')}${tube('tb-nrv2', 14, 'M410,190 C450,220 480,240 530,250')}</g>
      <g data-s="dorsal-root" data-a="226,150">${tube('tb-nrv', 7, 'M262,140 C240,140 222,148 206,164')}${tube('tb-nrv', 7, 'M338,140 C360,140 378,148 394,164')}</g>
      <g data-s="dorsal-root-ganglion" data-a="186,172"><ellipse class="f-nrv2 s" cx="190" cy="176" rx="20" ry="13" transform="rotate(-35 190 176)"/><ellipse class="f-nrv2 s" cx="410" cy="176" rx="20" ry="13" transform="rotate(35 410 176)"/></g>
      <g data-s="ventral-root" data-a="230,320">${tube('tb-nrv', 7, 'M256,320 C230,316 206,300 190,270 C186,240 186,214 190,194')}${tube('tb-nrv', 7, 'M344,320 C370,316 394,300 410,270 C414,240 414,214 410,194')}</g>
      <g data-s="white-matter" data-a="300,348"><circle class="f-bone s" cx="300" cy="240" r="112"/><path class="ss" d="M300,130 L300,226 M300,280 L300,350"/></g>
      <g data-s="dorsal-columns" data-a="300,170"><path class="f-ven s" style="opacity:.45" d="M300,130 C318,132 334,140 346,150 C334,166 322,196 312,222 L300,226 L288,222 C278,196 266,166 254,150 C266,140 282,132 300,130Z"/></g>
      <g data-s="corticospinal-tract" data-a="374,210"><path class="f-art s" style="opacity:.5" d="M350,170 C376,176 396,196 404,224 C392,236 376,240 364,234 C354,220 348,196 350,170Z"/><path class="f-art s" style="opacity:.5" d="M250,170 C224,176 204,196 196,224 C208,236 224,240 236,234 C246,220 252,196 250,170Z"/></g>
      <g data-s="spinothalamic-tract" data-a="388,300"><path class="f-lym s" style="opacity:.6" d="M384,252 C400,268 404,292 396,316 C380,318 366,312 360,300 C368,284 376,268 384,252Z"/><path class="f-lym s" style="opacity:.6" d="M216,252 C200,268 196,292 204,316 C220,318 234,312 240,300 C232,284 224,268 216,252Z"/></g>
      <g data-s="grey-matter" data-a="232,276"><path class="f-gry s" d="${gm}"/></g>
      <g data-s="dorsal-horn" data-a="262,170"><path class="f-brn2 s" d="M280,196 C276,176 268,160 252,150 C246,156 252,176 258,196 C262,210 266,214 274,212Z"/><path class="f-brn2 s" d="M320,196 C324,176 332,160 348,150 C354,156 348,176 342,196 C338,210 334,214 326,212Z"/></g>
      <g data-s="ventral-horn" data-a="352,282"><path class="f-brn2 s" d="M246,236 C230,248 218,262 220,282 C222,300 238,310 256,304 C272,298 282,284 286,270 C274,262 260,246 246,236Z"/><path class="f-brn2 s" d="M354,236 C370,248 382,262 380,282 C378,300 362,310 344,304 C328,298 318,284 314,270 C326,262 340,246 354,236Z"/></g>
      <g data-s="central-canal" data-a="300,247"><circle class="f-fld s" cx="300" cy="247" r="5"/></g>`
  });

  /* ---------------- NEURON (generic) ---------------- */
  const myelin = () => { let o = ''; for (let x = 196; x < 470; x += 58) o += `<rect class="f-bone s" x="${x}" y="166" width="50" height="28" rx="13"/>`; return o; };
  L.addScene({
    id: 'neuron', sys: 'nervous', generic: true, name: 'Neuron', crumb: 'Neuron', sub: 'A myelinated motor neuron and its synapse', kind: 'Inside a nerve', vb: [20, 40, 620, 290],
    intro: ['Neurons receive signals on their branching dendrites, add them up in the cell body and, if the total crosses a threshold, fire an electrical impulse (action potential) down the axon.',
      'Fatty myelin insulation lets the impulse leap from one gap to the next at up to 120 metres per second. At the far end, the signal crosses a synapse as a chemical messenger. Diseases can strike any part of this chain: the cell body, the axon, the myelin or the synapse.'],
    svg: `
      <g data-s="dendrites" data-a="60,110">${tube('tb-org', 4, 'M100,166 C80,140 64,120 40,110 M74,130 C70,112 74,96 82,84 M96,196 C74,214 58,232 40,250 M70,222 C60,236 60,252 66,266 M120,150 C118,120 126,96 140,80 M132,104 C144,94 156,92 166,96 M126,214 C126,240 132,262 146,278 M108,180 L58,184 M78,183 L64,196')}</g>
      <g data-s="soma" data-a="118,180"><path class="f-org s" d="M90,160 C104,140 140,142 150,160 C162,178 156,206 140,214 C122,222 98,214 90,198 C86,188 86,170 90,160Z"/><circle class="f-nuc s" cx="120" cy="180" r="14"/><circle cx="124" cy="176" r="3.6" style="fill:var(--t-stroke)"/></g>
      <g data-s="axon-hillock" data-a="164,180"><path class="f-org2 s" d="M150,166 C160,172 170,174 184,175 L184,185 C170,186 160,188 150,196Z"/></g>
      <g data-s="axon" data-a="300,200">${tube('tb-org', 9, 'M182,180 L486,180')}</g>
      <g data-s="myelin-sheath" data-a="260,166">${myelin()}</g>
      <g data-s="node-of-ranvier" data-a="309,180">${[250, 308, 366, 424].map(x => `<rect class="f-org2 s" x="${x - 4}" y="174" width="8" height="12" rx="2"/>`).join('')}</g>
      <g data-s="axon-terminal" data-a="520,130">${tube('tb-org', 5, 'M484,180 C500,160 510,140 520,124 M484,180 C504,180 520,180 536,182 M484,180 C500,200 510,222 520,238')}<circle class="f-org2 s" cx="522" cy="120" r="9"/><circle class="f-org2 s" cx="522" cy="242" r="9"/></g>
      <g data-s="synapse" data-a="560,182"><path class="f-org2 s" d="M532,166 C548,160 562,168 562,182 C562,196 548,204 532,198 C526,192 526,172 532,166Z"/>${[[542, 174], [550, 184], [540, 190], [552, 172], [546, 194]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" class="f-gld s"/>`).join('')}<path class="f-mus s" d="M570,140 C590,150 600,170 600,182 C600,196 590,214 570,224 C574,204 576,192 576,182 C576,170 574,158 570,140Z"/><path class="ss" d="M566,168 L572,170 M566,182 L572,182 M566,196 L572,194"/></g>`
  });

  /* ---------------- EYE ---------------- */
  L.addScene({
    id: 'eye', sys: 'senses', name: 'Eye', sub: 'Horizontal section, front of the eye to the left', vb: [80, 40, 470, 360],
    intro: ['The eye works like a camera that focuses itself. The cornea does most of the bending of light, the lens fine-tunes focus by changing shape, and the iris adjusts the pupil to control how much light gets in.',
      'Light lands on the retina, where about 120 million rods (dim light) and 6 million cones (colour and detail) turn it into nerve signals. The sharpest vision comes from the fovea, a tiny pit at the centre of the macula.'],
    svg: `
      <g data-s="optic-nerve" data-a="516,252">${tube('tb-nrv2', 30, 'M470,250 C500,252 530,256 560,262')}</g>
      <g data-s="retinal-vessels" data-a="496,238">${tube('tb-art', 2.2, 'M560,256 L478,246 C460,228 440,200 420,184 M478,246 C460,268 444,290 424,306')}${tube('tb-ven', 2.2, 'M560,264 L478,252 C462,236 446,212 430,196 M478,252 C462,272 446,298 430,316')}</g>
      <g data-s="sclera" data-a="330,62"><circle class="f-surf s" cx="330" cy="220" r="152"/></g>
      <g data-s="choroid" data-a="330,80"><circle class="f-art2 s" style="opacity:.75" cx="330" cy="220" r="142"/></g>
      <g data-s="retina" data-a="430,110"><circle class="f-org s" cx="330" cy="220" r="136"/></g>
      <g data-s="vitreous-humour" data-a="350,220"><circle class="f-fld s" style="opacity:.9" cx="330" cy="220" r="128"/></g>
      <g data-s="macula" data-a="456,212"><ellipse class="f-nrv s" cx="457" cy="212" rx="6" ry="14"/></g>
      <g data-s="optic-disc" data-a="462,250"><ellipse class="f-bone s" cx="462" cy="250" rx="6" ry="13"/></g>
      <g data-s="ciliary-body" data-a="226,104"><path class="f-art2 s" d="M210,112 L246,92 L238,124Z"/><path class="f-art2 s" d="M210,328 L246,348 L238,316Z"/></g>
      <g data-s="aqueous-humour" data-a="186,220"><path class="f-air s" d="M206,118 C178,140 166,180 166,220 C166,260 178,300 206,322 L206,118Z"/></g>
      <g data-s="lens" data-a="226,220"><ellipse class="f-lens s" cx="226" cy="220" rx="22" ry="50"/>${tube('tb-crt', .8, 'M226,170 L238,122 M226,270 L238,318 M218,176 L232,124 M218,264 L232,316')}</g>
      <g data-s="iris" data-a="204,150"><path class="f-iris s" d="M206,116 L210,116 L214,186 L206,186Z"/><path class="f-iris s" d="M206,324 L210,324 L214,254 L206,254Z"/></g>
      <g data-s="pupil" data-a="210,220"><rect x="205" y="188" width="10" height="64" rx="4" style="fill:var(--t-stroke);opacity:.35"/></g>
      <g data-s="cornea" data-a="160,220"><path class="f-lens s" d="M206,112 C172,134 154,176 154,220 C154,264 172,306 206,328 L210,322 C180,300 164,262 164,220 C164,178 180,140 210,118Z"/></g>
      <g data-s="conjunctiva" data-a="196,96">${tube('tb-muc', 3, 'M206,112 C200,100 190,90 176,84 M206,328 C200,340 190,350 176,356')}</g>
      <g data-s="eyelid" data-a="150,90"><path class="f-skin s" d="M176,84 C160,74 140,80 132,104 C150,108 164,118 176,134 C186,120 190,100 176,84Z"/><path class="f-skin s" d="M176,356 C160,366 140,360 132,336 C150,332 164,322 176,306 C186,320 190,340 176,356Z"/></g>`
  });

  /* ---------------- EAR ---------------- */
  L.addScene({
    id: 'ear', sys: 'senses', name: 'Ear', sub: 'Outer, middle and inner ear, cut from front to back', vb: [20, 30, 600, 380],
    intro: ['Sound is funnelled down the ear canal to vibrate the eardrum. Three tiny bones amplify the vibration about 20 times and push it into the fluid-filled cochlea, where hair cells tuned to different pitches turn it into nerve signals.',
      'Next to the cochlea, the vestibule and semicircular canals sense head position and rotation, which is why ear problems so often cause dizziness as well as hearing loss.'],
    svg: `
      <path class="f-bone s" d="M250,40 L600,40 L600,400 L300,400 C280,340 270,300 262,260 L250,40Z"/>
      <g data-s="mastoid" data-a="300,90"><path class="f-bone2 s" d="M262,48 L360,48 C370,80 360,110 330,118 C300,124 276,110 268,90Z"/>${[[290, 72], [312, 66], [330, 84], [300, 94], [318, 100], [342, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="f-air s"/>`).join('')}</g>
      <g data-s="pinna" data-a="70,190"><path class="f-skin2 s" d="M140,90 C90,70 40,110 40,180 C40,250 70,310 120,330 C134,300 130,270 120,250 C150,230 160,200 156,170 C154,140 150,110 140,90Z"/><path class="ss" d="M120,110 C80,110 64,150 70,190 C76,230 96,260 112,280 M126,150 C104,152 98,180 108,206"/></g>
      <g data-s="ear-canal" data-a="200,212">${tube('tb-muc', 30, 'M130,206 C180,208 230,210 282,214')}</g>
      <g data-s="eustachian-tube" data-a="380,330">${tube('tb-muc', 12, 'M346,262 C370,300 400,340 440,380')}</g>
      <g data-s="middle-ear" data-a="330,250"><path class="f-air s" d="M290,170 C320,160 360,164 372,190 C380,220 376,252 360,266 C340,276 306,270 292,254 Z"/></g>
      <g data-s="tympanic-membrane" data-a="288,214"><path class="f-lens s" style="stroke-width:1.6" d="M284,184 C292,200 294,226 288,246 L294,248 C300,226 298,200 290,182Z"/></g>
      <g data-s="ossicles" data-a="326,198">
        <path class="f-bone s" d="M292,214 C300,206 306,196 312,184 C318,176 326,178 326,188 C326,198 318,204 312,206Z"/>
        <path class="f-bone s" d="M322,182 C332,174 346,176 348,188 C350,200 344,214 338,222 C334,214 330,204 326,196Z"/>
        <path class="f-bone s" d="M338,222 C346,226 354,226 362,222 L364,214 L366,232 L362,226 C354,232 344,232 336,228Z"/>
      </g>
      <g data-s="vestibule" data-a="392,214"><ellipse class="f-fld s" cx="392" cy="214" rx="24" ry="20"/></g>
      <g data-s="semicircular-canals" data-a="430,110">${tube('tb-crt', 9, 'M390,196 C370,150 380,104 420,96 C460,90 470,140 446,176 C440,186 420,196 408,200')}${tube('tb-crt', 9, 'M400,196 C430,170 470,170 490,186 C504,200 496,222 470,224 C450,226 430,220 414,214')}${tube('tb-crt', 9, 'M398,192 C410,150 446,130 470,140')}</g>
      <g data-s="cochlea" data-a="440,276"><path class="f-crt s" d="M408,240 C430,226 470,236 476,266 C482,296 456,316 432,310 C410,304 404,282 418,270 C430,262 448,268 448,282 C448,292 440,296 434,292"/>${tube('tb-crt', 2, 'M418,252 C440,244 462,256 464,276 C466,294 450,302 438,298')}</g>
      <g data-s="vestibulocochlear-nerve" data-a="540,220">${tube('tb-nrv2', 12, 'M414,214 C460,214 520,216 590,220')}${tube('tb-nrv2', 6, 'M448,280 C480,256 510,236 540,222')}</g>`
  });
})();
