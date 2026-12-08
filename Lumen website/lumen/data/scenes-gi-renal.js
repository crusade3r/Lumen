/* Drill-down scenes: stomach, gut wall, liver/biliary/pancreas, liver lobule, villus, kidney, nephron, glomerulus, bladder */
(() => {
  const L = window.L;
  const tube = (cls, w, d, extra = '') => `<path class="tb ${cls}" stroke-width="${w}" d="${d}" ${extra}/>`;
  const P = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)].map(n => +n.toFixed(1));

  /* ---------------- STOMACH ---------------- */
  L.addScene({
    id: 'stomach', sys: 'gi', name: 'Stomach', sub: 'Opened from the front to show the lining', vb: [40, 0, 450, 500],
    inside: { 'gastric-body': 'gut-wall', antrum: 'gut-wall', fundus: 'gut-wall' },
    intro: ['The stomach is a muscular J-shaped bag that holds about 1.5 litres. Its folded lining (rugae) secretes hydrochloric acid strong enough to dissolve metal, plus pepsin to start breaking down protein, while a thick layer of mucus and bicarbonate stops it digesting itself.',
      'Food is churned into a paste called chyme and released a little at a time through the pyloric sphincter into the duodenum. When the protective barrier fails, for example because of H. pylori or anti-inflammatory painkillers, ulcers form.'],
    svg: `
      <g data-s="duodenum" data-a="84,420">${tube('tb-org', 30, 'M150,342 C116,342 92,346 86,372 C80,400 80,440 82,490')}</g>
      <g data-s="oesophagus" data-a="304,40"><path class="f-mus s" d="M290,0 L318,0 L318,118 L290,128Z"/></g>
      <g data-s="gastric-body" data-a="380,290"><path class="f-org s" d="M290,128 C276,160 266,210 270,260 C276,296 262,312 246,318 L330,398 C380,396 440,340 450,262 C454,240 454,220 452,200 L320,190 C316,170 316,150 318,130Z"/></g>
      <g data-s="fundus" data-a="400,140"><path class="f-org s" style="filter:brightness(1.04)" d="M318,120 C330,96 360,82 390,92 C440,110 458,170 452,200 L320,190 C316,170 316,140 318,120Z"/></g>
      <g data-s="antrum" data-a="230,360"><path class="f-org s" style="filter:brightness(.95)" d="M246,318 C226,322 200,318 176,320 L160,322 L160,366 C200,384 262,400 330,398Z"/></g>
      <path class="ss" d="M300,160 C340,170 380,180 430,200 M290,210 C340,226 390,240 444,250 M280,260 C330,280 380,300 430,310 M258,312 C300,334 340,356 380,370 M200,338 C240,352 280,364 320,380 M340,120 C370,112 400,118 430,140"/>
      <g data-s="cardia" data-a="300,150"><path class="f-org2 s" d="M290,128 L318,120 C316,140 316,160 318,176 C306,178 292,176 284,170 C286,156 288,140 290,128Z"/></g>
      <g data-s="lower-oesophageal-sphincter" data-a="304,118"><rect class="f-mus2 s" x="288" y="108" width="32" height="16" rx="5"/></g>
      <g data-s="pylorus" data-a="150,342"><path class="f-mus2 s" d="M140,318 L164,318 L164,368 L140,364Z"/></g>
      <g data-s="lesser-curvature" data-a="262,250">${tube('tb-art', 2.6, 'M290,132 C274,166 266,214 270,260 C276,296 262,312 246,318', 'style="opacity:.75"')}</g>`
  });

  /* ---------------- GUT WALL (generic) ---------------- */
  const crypts = () => { let d = 'M40,96'; for (let x = 40; x < 560; x += 40) d += ` C${x + 6},80 ${x + 14},80 ${x + 20},96 L${x + 22},150 C${x + 26},158 ${x + 34},158 ${x + 38},150 L${x + 40},96`; return d; };
  L.addScene({
    id: 'gut-wall', sys: 'gi', generic: true, name: 'Gut wall', crumb: 'Gut wall', sub: 'The same four layers run from the oesophagus to the anus', kind: 'Inside the digestive tract', vb: [20, 20, 560, 380],
    intro: ['From oesophagus to rectum, the gut wall is built in four layers. The mucosa lines the lumen and absorbs or secretes, the submucosa carries blood vessels and nerves, two sheets of muscle push food along by peristalsis, and a slippery serosa lets loops of bowel slide over each other.',
      'Which layers a disease reaches matters: ulcerative colitis stays in the mucosa, whereas Crohn’s disease is transmural and can burrow through every layer to form fistulas.'],
    svg: `
      <g data-s="gut-lumen" data-a="300,50"><rect class="f-air s" x="40" y="30" width="520" height="66"/><circle class="f-fat" cx="140" cy="56" r="10"/><circle class="f-fat" cx="420" cy="62" r="14"/><circle class="f-bil" cx="300" cy="50" r="7"/></g>
      <g data-s="serosa" data-a="300,368"><rect class="f-skin s" x="40" y="356" width="520" height="14"/></g>
      <g data-s="longitudinal-muscle" data-a="300,336"><rect class="f-mus2 s" x="40" y="318" width="520" height="38"/><path class="ss" d="M50,328 H550 M50,338 H550 M50,348 H550"/></g>
      <g data-s="myenteric-plexus" data-a="300,312">${tube('tb-nrv2', 5, 'M40,312 C100,306 140,318 200,312 C260,306 300,318 360,312 C420,306 460,318 560,312')}${[120, 260, 400, 520].map(x => `<circle class="f-nrv s" cx="${x}" cy="312" r="7"/>`).join('')}</g>
      <g data-s="circular-muscle" data-a="300,276"><rect class="f-mus s" x="40" y="246" width="520" height="62"/>${Array.from({ length: 26 }, (_, i) => `<ellipse class="ss" cx="${54 + i * 20}" cy="277" rx="7" ry="24"/>`).join('')}</g>
      <g data-s="submucosa" data-a="300,214"><rect class="f-skin2 s" x="40" y="172" width="520" height="74"/>${[[110, 210, 'art'], [130, 214, 'ven'], [330, 206, 'art'], [350, 210, 'ven'], [480, 214, 'art']].map(([x, y, c]) => `<circle class="f-${c} s" cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
      <g data-s="submucosal-plexus" data-a="230,192">${tube('tb-nrv', 2.4, 'M40,192 C120,186 180,198 260,192 C340,186 420,198 560,192')}</g>
      <g data-s="lymphoid-follicle" data-a="440,152"><ellipse class="f-lym s" cx="440" cy="150" rx="36" ry="26"/><ellipse class="f-lym2" cx="440" cy="150" rx="16" ry="11"/></g>
      <g data-s="muscularis-mucosae" data-a="300,166"><rect class="f-mus2 s" x="40" y="160" width="520" height="10"/></g>
      <g data-s="mucosa" data-a="200,124"><path class="f-muc s" d="${crypts()} L560,160 L40,160Z"/></g>`
  });

  /* ---------------- LIVER, GALLBLADDER, PANCREAS ---------------- */
  L.addScene({
    id: 'hepatobiliary', sys: 'gi', name: 'Liver, gallbladder and pancreas', crumb: 'Liver and pancreas', sub: 'Viewed from the front, stomach removed', vb: [40, 40, 520, 460],
    inside: { 'liver-right-lobe': 'lobule', 'liver-left-lobe': 'lobule', pancreas: 'islet' },
    intro: ['The liver is the body’s chemical factory: it processes everything absorbed from the gut, makes clotting factors and albumin, stores glucose, clears drugs and toxins, and produces about 800 ml of bile a day. It receives three-quarters of its blood from the portal vein, straight from the intestines.',
      'Bile is stored and concentrated in the gallbladder, then squeezed down the common bile duct to meet pancreatic juice at the ampulla. A stone stuck anywhere along this route explains a whole family of conditions, from biliary colic to cholangitis and pancreatitis.'],
    svg: `
      <g data-s="portal-vein" data-a="306,330">${tube('tb-ven', 13, 'M308,430 C306,380 304,320 300,262')}${tube('tb-ven', 6, 'M300,262 C270,240 230,210 190,180 M300,262 C330,240 370,214 410,190')}</g>
      <g data-s="hepatic-artery" data-a="326,290">${tube('tb-art', 5, 'M340,400 C334,350 326,300 314,262')}${tube('tb-art', 3, 'M314,262 C284,236 244,204 206,176 M314,262 C346,238 386,210 424,186')}</g>
      <g data-s="liver-right-lobe" data-a="150,160"><path class="f-liv s" d="M60,150 C76,88 200,62 300,70 L300,246 C252,258 206,266 172,276 C120,286 68,256 60,214Z"/></g>
      <g data-s="liver-left-lobe" data-a="420,130"><path class="f-liv s" style="filter:brightness(1.06)" d="M300,70 C380,74 470,88 530,118 C522,150 470,180 420,200 C380,220 340,236 300,246Z"/></g>
      <path class="ss" d="M300,72 L300,240"/>
      <g data-s="gallbladder" data-a="216,282"><path class="f-bil s" d="M200,242 C220,236 242,250 242,280 C242,310 224,326 208,320 C194,312 192,280 200,242Z"/></g>
      <g data-s="cystic-duct" data-a="258,262">${tube('tb-bil', 4, 'M234,252 C250,258 262,266 280,276')}</g>
      <g data-s="common-bile-duct" data-a="272,340">${tube('tb-bil', 5, 'M252,196 C262,214 274,226 284,232 M330,198 C318,214 300,226 286,232 M285,232 L283,278 C280,310 274,346 262,396')}</g>
      <g data-s="duodenum" data-a="196,410">${tube('tb-org', 32, 'M340,330 C300,330 250,330 226,340 C204,352 200,380 200,420 C200,450 220,468 260,470 C290,472 320,466 346,458')}</g>
      <g data-s="pancreas" data-a="430,370"><path class="f-gld s" d="M236,372 C250,358 290,360 320,366 C380,362 440,352 500,336 C520,332 536,342 530,354 C502,372 442,386 382,396 C342,402 302,406 284,420 C278,440 264,452 248,446 C230,438 226,402 236,372Z"/></g>
      <g data-s="pancreatic-duct" data-a="380,376">${tube('tb-gld', 2.6, 'M510,346 C460,362 400,374 340,384 C300,390 274,396 258,400')}</g>
      <g data-s="ampulla" data-a="252,402"><circle class="f-mus2 s" cx="254" cy="400" r="7"/></g>`
  });

  /* ---------------- LIVER LOBULE ---------------- */
  const hexPts = r => Array.from({ length: 6 }, (_, i) => P(300, 260, r, i * 60 - 90).join(',')).join(' ');
  const plates = () => { let o = ''; for (let a = 0; a < 360; a += 7.5) { const [x1, y1] = P(300, 260, 36, a), [x2, y2] = P(300, 260, 200, a); o += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; } return o; };
  const sinus = () => { let o = ''; for (let a = 3.75; a < 360; a += 7.5) { const [x1, y1] = P(300, 260, 30, a), [x2, y2] = P(300, 260, 200, a); o += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; } return o; };
  const triads = () => Array.from({ length: 6 }, (_, i) => { const [x, y] = P(300, 260, 206, i * 60 - 90); return `<circle class="f-ven s" cx="${x - 8}" cy="${y}" r="8"/><circle class="f-art s" cx="${x + 7}" cy="${y - 5}" r="5"/><circle class="f-bil s" cx="${x + 5}" cy="${y + 8}" r="4.5"/>`; }).join('');
  L.addScene({
    id: 'lobule', sys: 'gi', name: 'Liver lobule', sub: 'The liver’s repeating hexagonal unit, about 1 mm across', vb: [60, 30, 480, 460],
    intro: ['The liver is made of around a million lobules. Blood from the portal vein and hepatic artery enters at the corners (portal triads), trickles through leaky channels called sinusoids past plates of hepatocytes, and drains into the central vein.',
      'Bile flows the opposite way, from hepatocytes along tiny canaliculi to bile ducts at the corners. Cells nearest the central vein get the least oxygen, which is why they are damaged first in heart failure and paracetamol toxicity.'],
    svg: `
      <defs><clipPath id="lobClip"><polygon points="${hexPts(206)}"/></clipPath></defs>
      <polygon points="${hexPts(212)}" class="f-skin2 s"/>
      <g data-s="hepatocyte" data-a="210,190"><g clip-path="url(#lobClip)"><polygon points="${hexPts(206)}" class="f-org2"/><g style="stroke:var(--t-liver);stroke-width:13;opacity:.7">${plates()}</g></g></g>
      <g data-s="sinusoid" data-a="380,160"><g clip-path="url(#lobClip)" style="stroke:var(--t-art-2);stroke-width:2.6;opacity:.75">${sinus()}</g></g>
      <g data-s="bile-canaliculus" data-a="250,340"><g clip-path="url(#lobClip)" style="stroke:var(--t-bile);stroke-width:1.4;stroke-dasharray:3 3">${plates()}</g></g>
      <g data-s="kupffer-cell" data-a="352,322">${[[352, 322], [236, 206], [392, 236], [260, 352], [330, 160]].map(([x, y]) => `<path class="f-nuc s" d="M${x - 6},${y} C${x - 4},${y - 6} ${x + 5},${y - 6} ${x + 7},${y - 1} C${x + 8},${y + 5} ${x},${y + 7} ${x - 5},${y + 4}Z"/>`).join('')}</g>
      <g data-s="central-vein" data-a="300,260"><circle class="f-ven s" cx="300" cy="260" r="26"/></g>
      <g data-s="portal-triad" data-a="478,157">${triads()}</g>`
  });

  /* ---------------- VILLUS ---------------- */
  const villus = (x, w, h) => `<path class="f-muc s" d="M${x - w},430 L${x - w},${430 - h + w} C${x - w},${430 - h - w * .3} ${x + w},${430 - h - w * .3} ${x + w},${430 - h + w} L${x + w},430Z"/>`;
  L.addScene({
    id: 'villus', sys: 'gi', name: 'Intestinal villi', sub: 'Lining of the small intestine, magnified', vb: [20, 30, 560, 470],
    intro: ['The small intestine is lined with millions of finger-like villi about 1 mm tall, each covered in cells that have their own microscopic brush border. Together they give an absorbing surface of around 30 square metres.',
      'Sugars and amino acids pass into the capillaries and travel to the liver; fats are packaged and carried away in the lacteal, a tiny lymph vessel. In coeliac disease the villi flatten, which is why nutrients are lost.'],
    svg: `
      <rect class="f-skin2 s" x="20" y="430" width="560" height="60"/>
      ${villus(80, 26, 250)}${villus(500, 26, 260)}
      <g data-s="lamina-propria" data-a="300,410"><path class="f-skin s" d="M210,430 L210,140 C210,60 390,60 390,140 L390,430Z"/></g>
      <g data-s="villus-capillaries" data-a="352,210">${tube('tb-art', 4, 'M260,430 C256,330 258,200 270,140 C280,110 320,110 330,140')}${tube('tb-ven', 4, 'M340,430 C344,330 342,200 330,140')}${tube('tb-art', 1.6, 'M262,320 C280,316 300,322 340,318 M264,240 C284,236 304,242 338,238 M268,180 C286,176 306,182 334,178')}</g>
      <g data-s="lacteal" data-a="300,300"><path class="f-lym s" d="M290,430 L290,170 C290,150 310,150 310,170 L310,430Z"/></g>
      <g data-s="enterocyte" data-a="222,250"><path class="nofx" style="fill:none;stroke:var(--t-mucosa);stroke-width:22" d="M210,430 L210,140 C210,60 390,60 390,140 L390,430"/>${[[210, 380], [210, 320], [210, 260], [210, 200], [390, 380], [390, 320], [390, 260], [390, 200], [222, 110], [300, 76], [378, 110]].map(([x, y]) => `<circle class="f-nuc" cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
      <g data-s="microvilli" data-a="200,180">${tube('tb-crt', 2, 'M198,430 L198,140 C198,46 402,46 402,140 L402,430', 'stroke-dasharray="2 2.5"')}</g>
      <g data-s="goblet-cell" data-a="390,290"><path class="f-bone s" d="M384,300 C396,292 404,300 400,312 C398,322 390,324 386,318Z"/><path class="f-bone s" d="M216,230 C204,222 196,230 200,242 C202,252 210,254 214,248Z"/></g>
      <g data-s="intestinal-crypt" data-a="150,460"><path class="f-muc s" d="M120,430 L128,470 C134,484 160,484 166,470 L174,430Z"/><path class="f-muc s" d="M430,430 L438,470 C444,484 470,484 476,470 L484,430Z"/><circle class="f-gld2" cx="147" cy="472" r="4"/><circle class="f-gld2" cx="457" cy="472" r="4"/></g>`
  });

  /* ---------------- KIDNEY ---------------- */
  const pyramids = () => { let o = ''; for (let a = 110; a <= 250; a += 23.3) { const [x1, y1] = P(300, 280, 156, a - 9), [x2, y2] = P(300, 280, 156, a + 9), [x3, y3] = P(300, 280, 66, a); o += `<path class="f-kid s" d="M${x1},${y1} Q${P(300, 280, 164, a)[0]},${P(300, 280, 164, a)[1]} ${x2},${y2} L${x3},${y3}Z"/><path class="ss" d="M${P(300, 280, 140, a - 4).join(',')} L${P(300, 280, 76, a).join(',')} M${P(300, 280, 140, a + 4).join(',')} L${P(300, 280, 76, a).join(',')}"/>`; } return o; };
  const calyces = () => { let o = ''; for (let a = 110; a <= 250; a += 23.3) { const [x, y] = P(300, 280, 58, a); o += `<circle class="f-muc s" cx="${x}" cy="${y}" r="11"/>`; } return o; };
  const papillae = () => { let o = ''; for (let a = 110; a <= 250; a += 23.3) { const [x, y] = P(300, 280, 66, a); o += `<circle class="f-kid s" style="filter:brightness(.85)" cx="${x}" cy="${y}" r="4.5"/>`; } return o; };
  const arcuate = () => { let o = ''; for (let a = 110; a <= 250; a += 23.3) { const [x, y] = P(300, 280, 160, a - 11.6); const [x2, y2] = P(300, 280, 70, a - 11.6); o += `M${x2},${y2} L${x},${y} `; } return o; };
  L.addScene({
    id: 'kidney', sys: 'renal', name: 'Kidney', sub: 'Coronal section through the middle', vb: [60, 40, 480, 520],
    inside: { nephron: 'nephron', 'renal-artery': 'artery' },
    intro: ['Each kidney holds about a million nephrons. Their filters sit in the outer cortex, and their long loops dip into the striped pyramids of the medulla, where urine is concentrated.',
      'Urine drips from the tip of each pyramid into a cup-shaped calyx, gathers in the renal pelvis and drains down the ureter. A quarter of the heart’s output flows through the kidneys at any moment.'],
    svg: `
      <g data-s="renal-capsule" data-a="140,140"><path class="nofx" style="fill:var(--t-fat);stroke:var(--t-fat);stroke-width:14;stroke-linejoin:round" d="M260,60 C150,60 100,170 100,280 C100,390 150,500 260,500 C340,500 390,460 400,400 C404,370 380,350 380,320 L380,240 C380,210 404,190 400,160 C390,100 340,60 260,60Z"/></g>
      <g data-s="renal-cortex" data-a="150,420"><path class="f-org2 s" d="M260,60 C150,60 100,170 100,280 C100,390 150,500 260,500 C340,500 390,460 400,400 C404,370 380,350 380,320 L380,240 C380,210 404,190 400,160 C390,100 340,60 260,60Z"/></g>
      <g data-s="renal-medulla" data-a="200,180">${pyramids()}</g>
      <g data-s="arcuate-arteries" data-a="190,330">${tube('tb-art', 2.4, arcuate())}</g>
      <g data-s="ureter" data-a="420,470">${tube('tb-muc', 18, 'M392,320 C404,380 412,440 420,540')}</g>
      <g data-s="renal-pelvis" data-a="350,300"><path class="f-muc s" d="M276,190 C300,200 330,214 352,240 C372,260 384,280 392,300 C392,320 388,340 380,350 C360,360 330,354 300,370 C290,360 300,340 316,330 C300,320 290,300 300,280 C292,262 296,246 312,236 C296,222 284,206 276,190Z"/></g>
      <g data-s="renal-calyces" data-a="250,250">${calyces()}${tube('tb-muc', 9, 'M249,202 C280,220 300,240 316,252 M240,280 L300,280 M249,358 C280,340 300,320 316,308')}</g>
      <g data-s="renal-papilla" data-a="246,222">${papillae()}</g>
      <g data-s="renal-artery" data-a="440,252">${tube('tb-art', 10, 'M540,258 L404,256 C380,256 360,240 340,220 M404,256 C380,270 360,300 340,330')}</g>
      <g data-s="renal-vein" data-a="470,224">${tube('tb-ven', 12, 'M540,226 L404,230 C384,228 368,214 352,200')}</g>
      <g data-s="nephron" data-a="148,232"><circle cx="152" cy="236" r="26" class="dash" style="fill:var(--surface);fill-opacity:.55;stroke:var(--vein);stroke-width:1.6"/>${tube('tb-org', 2, 'M142,226 C148,222 156,224 158,230 C160,238 152,244 152,252 C152,258 160,260 162,252')}<circle class="f-art s" cx="141" cy="226" r="4"/></g>`
  });

  /* ---------------- NEPHRON ---------------- */
  L.addScene({
    id: 'nephron', sys: 'renal', name: 'Nephron', sub: 'One filtering unit, unravelled', vb: [20, 20, 520, 520],
    inside: { glomerulus: 'glomerulus', 'bowmans-capsule': 'glomerulus' },
    intro: ['A nephron is a filter attached to a long, specialised tube. The glomerulus squeezes about 125 ml of fluid a minute out of the blood; the tubule then reclaims 99% of it, along with all the glucose and most of the salt, adjusting the rest to keep the blood balanced.',
      'Each segment has its own job, and most diuretics work by blocking a transporter in one specific segment. The loop of Henle builds the salty medulla that lets the collecting duct concentrate urine.'],
    svg: `
      <path class="ss dash" d="M40,214 L580,214"/><text class="cap" x="44" y="206" font-size="14">cortex</text><text class="cap" x="44" y="234" font-size="14">medulla</text>
      <g data-s="vasa-recta" data-a="318,400">${tube('tb-art', 3, 'M296,200 L296,470 C296,494 326,494 326,470 L326,200', 'style="opacity:.8"')}${tube('tb-ven', 3, 'M326,330 L326,200')}</g>
      <g data-s="peritubular-capillaries" data-a="240,60">${tube('tb-art', 2.4, 'M150,92 C180,60 220,50 250,60 C280,70 300,56 320,48 M220,150 C240,170 270,170 300,160', 'style="opacity:.8"')}${tube('tb-ven', 2.4, 'M320,48 C360,40 400,60 420,90 C440,120 400,150 380,170', 'style="opacity:.8"')}</g>
      <g data-s="afferent-arteriole" data-a="70,92">${tube('tb-art', 8, 'M30,96 C60,96 80,100 96,108')}</g>
      <g data-s="efferent-arteriole" data-a="100,148">${tube('tb-art2', 6, 'M104,130 C104,150 120,158 150,140 C150,120 150,100 150,92')}</g>
      <g data-s="bowmans-capsule" data-a="94,70"><circle class="f-air s" cx="112" cy="110" r="38"/></g>
      <g data-s="glomerulus" data-a="112,110"><circle class="f-art s" cx="112" cy="110" r="25"/>${tube('tb-art2', 2, 'M98,104 C104,96 118,96 120,106 C122,116 108,120 104,114 M110,122 C118,126 128,120 126,112')}</g>
      <g data-s="pct" data-a="200,90">${tube('tb-org', 13, 'M146,106 C170,90 170,60 200,60 C230,60 230,100 206,108 C186,116 190,140 214,140 C236,140 240,120 252,112 C262,106 270,120 268,140 C266,170 272,190 276,214')}</g>
      <g data-s="descending-limb" data-a="276,350">${tube('tb-org', 7, 'M276,214 L276,470')}</g>
      <g data-s="loop-of-henle" data-a="300,500">${tube('tb-org', 7, 'M276,470 C276,506 344,506 344,470')}</g>
      <g data-s="thick-ascending-limb" data-a="344,330">${tube('tb-org2', 12, 'M344,470 L344,200 C344,160 330,150 312,148')}</g>
      <g data-s="juxtaglomerular-apparatus" data-a="150,140"><ellipse class="f-nrv s" cx="146" cy="138" rx="12" ry="8"/></g>
      <g data-s="dct" data-a="390,110">${tube('tb-org2', 12, 'M312,148 C290,146 180,150 160,140 M312,148 C340,120 360,90 390,90 C420,90 420,130 400,140 C380,150 390,170 420,168 C450,166 456,140 470,120')}</g>
      <g data-s="collecting-duct" data-a="500,350">${tube('tb-muc', 18, 'M470,120 C482,100 490,80 494,40 M494,40 L494,30 M486,120 C492,170 496,220 496,300 L496,530')}</g>`
  });

  /* ---------------- GLOMERULUS ---------------- */
  L.addScene({
    id: 'glomerulus', sys: 'renal', name: 'Glomerulus', sub: 'The filter, and its three-layer barrier magnified', vb: [20, 30, 570, 440],
    intro: ['The glomerulus is a knot of capillaries pushed into the cup of Bowman’s capsule. Blood pressure forces water and small molecules through a three-layer barrier: holes in the capillary lining, a charged basement membrane and the interlocking foot processes of podocytes.',
      'Large proteins and cells normally stay in the blood. When the barrier is damaged, protein leaks into the urine (nephrotic syndrome) or blood and inflammation appear (nephritic syndrome).'],
    svg: `
      <g data-s="bowmans-capsule" data-a="130,90"><circle class="f-skin2 s" cx="150" cy="230" r="130"/></g>
      <g data-s="bowmans-space" data-a="80,320"><circle class="f-air s" cx="150" cy="230" r="118"/></g>
      <g data-s="afferent-arteriole" data-a="200,384">${tube('tb-art', 16, 'M180,440 C176,410 172,380 166,350')}</g>
      <g data-s="efferent-arteriole" data-a="128,384">${tube('tb-art2', 12, 'M120,440 C124,410 130,380 136,350')}</g>
      <g data-s="capillary-tuft" data-a="150,230">${[[150, 180, 32], [108, 222, 30], [192, 222, 30], [126, 274, 30], [176, 274, 30], [150, 228, 22]].map(([x, y, r]) => `<circle class="f-art s" cx="${x}" cy="${y}" r="${r}"/><circle class="f-fld" cx="${x}" cy="${y}" r="${r * .62}"/>`).join('')}</g>
      <g data-s="mesangial-cell" data-a="150,250"><path class="f-gld2 s" d="M140,244 C148,236 160,240 162,250 C162,258 150,262 142,256Z"/><path class="f-gld2 s" d="M128,206 C134,200 142,204 142,210 C140,216 132,216 128,212Z"/></g>
      <path class="tb tb-ink dash" stroke-width="1.2" d="M200,170 L340,60 M210,250 L340,400"/>
      <rect class="f-surf s" x="340" y="60" width="240" height="340" rx="16"/>
      <g data-s="fenestrated-endothelium" data-a="460,148"><rect class="f-muc s" x="352" y="140" width="216" height="16"/>${[372, 404, 436, 468, 500, 532].map(x => `<rect x="${x}" y="139" width="8" height="18" class="f-fld"/>`).join('')}</g>
      <g data-s="capillary-lumen" data-a="460,100"><rect class="f-fld s" x="352" y="72" width="216" height="68"/><ellipse class="f-art s" cx="420" cy="104" rx="22" ry="12"/></g>
      <g data-s="glomerular-basement-membrane" data-a="460,176"><rect class="f-fat s" x="352" y="156" width="216" height="40"/></g>
      <g data-s="podocyte" data-a="440,250">${Array.from({ length: 12 }, (_, i) => `<rect class="f-gld s" x="${356 + i * 18}" y="196" width="12" height="26" rx="5"/>`).join('')}<path class="f-gld s" d="M380,222 L380,240 C380,270 440,290 460,290 C480,290 540,270 540,240 L540,222Z"/><circle class="f-nuc" cx="460" cy="262" r="12"/></g>
      <g data-s="urinary-space" data-a="460,350"><rect class="f-air s" x="352" y="300" width="216" height="88"/>${tube('tb-ink', 1.4, 'M380,310 L380,372 M374,362 L380,374 L386,362 M460,310 L460,372 M454,362 L460,374 L466,362 M540,310 L540,372 M534,362 L540,374 L546,362')}</g>`
  });

  /* ---------------- BLADDER ---------------- */
  L.addScene({
    id: 'bladder', sys: 'renal', name: 'Bladder', sub: 'Coronal section, viewed from the front', vb: [60, 20, 480, 470],
    intro: ['The bladder is a stretchy muscular bag that holds about 400 to 600 ml. Its lining, the urothelium, folds flat as it fills, and the detrusor muscle in its wall contracts to empty it.',
      'The smooth triangle at the base (the trigone) has the two ureteric openings at its upper corners and the urethra at its apex. Two sphincters, one automatic and one under voluntary control, keep it closed until the time is right.'],
    svg: `
      <g data-s="pelvic-floor" data-a="140,420"><path class="f-mus s" d="M70,400 C140,430 240,440 280,440 L320,440 C360,440 460,430 530,400 L530,430 C460,460 360,470 320,470 L280,470 C240,470 140,460 70,430Z"/></g>
      <g data-s="ureter" data-a="130,60">${tube('tb-muc', 14, 'M110,30 C130,80 160,130 196,176')}${tube('tb-muc', 14, 'M490,30 C470,80 440,130 404,176')}</g>
      <g data-s="detrusor" data-a="460,250"><path class="f-mus s" d="M300,60 C420,60 480,140 480,240 C480,320 420,370 340,384 L260,384 C180,370 120,320 120,240 C120,140 180,60 300,60Z"/><path class="ss" d="M150,160 C200,130 260,120 300,120 M450,160 C400,130 340,120 300,120 M140,260 C180,240 220,240 250,250 M460,260 C420,240 380,240 350,250"/></g>
      <g data-s="bladder-mucosa" data-a="300,150"><path class="f-muc s" d="M300,90 C400,90 450,160 450,240 C450,300 404,344 340,354 L260,354 C196,344 150,300 150,240 C150,160 200,90 300,90Z"/><path class="ss" d="M180,190 C220,180 250,200 290,190 C330,180 370,200 420,190 M170,240 C210,230 240,250 280,240 M320,240 C360,230 390,250 430,240"/></g>
      <g data-s="trigone" data-a="300,300"><path class="f-muc s" style="filter:brightness(.92)" d="M220,262 L380,262 L304,350 L296,350Z"/><circle class="f-mus2 s" cx="220" cy="262" r="6"/><circle class="f-mus2 s" cx="380" cy="262" r="6"/></g>
      <g data-s="internal-sphincter" data-a="300,368"><path class="f-mus2 s" d="M276,354 L324,354 L320,384 L280,384Z"/></g>
      <g data-s="urethra" data-a="300,410">${tube('tb-muc', 12, 'M300,384 L300,466')}</g>
      <g data-s="external-sphincter" data-a="330,424"><rect class="f-mus2 s" style="filter:brightness(.85)" x="282" y="414" width="36" height="20" rx="6"/></g>`
  });
})();
