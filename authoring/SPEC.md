# Lumen content specification (read fully before writing anything)

Lumen is a static medical-learning website for a UK sixth-former / medical-school applicant preparing for interviews. It must read as a polished, human-edited resource. Accuracy matters more than volume, but volume is also required.

Research notes (verified, current to Dec 2026) live in:
`/home/claude/research_notes/Medical hot topics and conditions 2026/`
- uk_policy_ethics_workforce.md, global_research_treatments_outbreaks.md (news)
- conditions_cardio_resp.md, conditions_neuro_psych_eye_ent.md, conditions_gi_liver_renal.md, conditions_endo_msk.md, conditions_blood_infection_skin.md, conditions_repro_obs_paeds.md
These files are large (100–300 KB). Use Grep to find the entry you need and Read with offset/limit; do not read a whole file at once. Prefer the notes over memory, especially for 2023–2026 guideline changes, drug decisions and statistics. Where the notes flag something as unverified or approximate, either soften the wording ("about", "around") or leave it out. Never invent figures, trial names or dates.

## Universal writing rules
- UK English and UK practice: paracetamol, adrenaline, oesophagus, haemoglobin, anaemia, paediatric, NICE, BTS, SIGN, RCUK, UKHSA, GP, A&E.
- Plain, confident, dense prose. No markdown, no bullet symbols inside fields, no emojis, no exclamation marks, no "In conclusion".
- Every data file is a JavaScript file that wraps the content in a template literal (backticks). Therefore NEVER use a backtick character or the sequence `${` inside content. Avoid the pipe character `|` inside body text (it is a field separator in header lines).
- Write each field on ONE line (no line breaks inside a field).
- Do not include self-harm methods, overdose quantities, toxic dose thresholds or anything that could facilitate harm. Clinical management (e.g. "acetylcysteine") is fine.
- Drug doses: give only well-established first-line doses where they genuinely aid learning (e.g. "aspirin 300 mg"); otherwise name the drug class or drug without a dose.
- Medical words are fine (the site auto-explains jargon on hover), but each paragraph should still make sense to a bright 17-year-old.

## 1. Conditions — files data/cond-*.js
File shape:
```
L.addConditions(`
@id | Name | alias one; alias two | sys | site-id site-id | f
S: summary
D: ...
C: ...
P: ...
X: ...
I: ...
T: ...
K: ...
O: ...
`);
```
Header fields:
- id: exactly as given in authoring/conditions.txt (lower-case kebab).
- Name: the display name, as given (you may polish capitalisation).
- aliases: semicolon-separated common names, abbreviations and lay terms people would type in a guessing game (e.g. "MI; heart attack; STEMI"). Include common misspellings only if very common. 0–6 aliases.
- sys: one of cardio, resp, nervous, senses, gi, renal, endo, msk, lymph, blood, infect, psych, repro-f, repro-m, skin, genetic.
- site ids: 1–4 space-separated structure ids taken ONLY from authoring/structures.txt — choose the most specific structures where the disease happens (e.g. glomerulonephritis: glomerulus capillary-tuft kidney; MI: coronary-arteries myocardium heart; UC: colon mucosa; Crohn's: small-intestine colon mucosa submucosa). Always include at least one id that appears in a body-system diagram (the [sys-...] groups) so it can be found from the top level, plus the deeper ones.
- f: commonness 1–5 in the UK (5 very common e.g. hypertension, asthma; 1 rare but still curriculum-relevant).

Fields (each one line):
- S summary: 2–3 sentences, max ~60 words: what it is, the hallmark feature, first-line treatment.
- D overview: definition plus UK epidemiology with figures where reliable (max ~60 words).
- C causes and risk factors (max ~55 words).
- P pathophysiology: how it happens, mechanistic (max ~60 words).
- X symptoms and signs, including red flags (max ~60 words).
- I investigations, first-line then confirmatory (max ~55 words).
- T management per current UK guidance: immediate, first-line, second-line, surgery/procedures, and any 2023–2026 change (max ~90 words).
- K complications (max ~45 words).
- O outlook/prognosis with figures where reliable (max ~45 words).

Example:
```
@appendicitis | Acute appendicitis | appendicitis; appendix | gi | appendix colon | 4
S: Inflammation of the appendix, usually from blockage of its opening, and the commonest surgical emergency in the UK. Pain starts around the navel and moves to the right lower abdomen. Treatment is laparoscopic appendicectomy with antibiotics.
D: ...
```

## 2. Structures — data/structures.js
```
L.addStructures(`
#id | Name | Kind
Description: 2–3 sentences, 35–70 words: what it is, where it is, what it does and why.
> One sentence clinical note: the most interview-relevant disease, sign or procedure linked to it.
`);
```
Kind is one of: Organ, Vessel, Nerve, Gland, Bone, Joint, Muscle, Ligament, Tendon, Cartilage, Tissue, Layer, Cell, Region, Duct, Valve, Chamber, Membrane, Fluid, Space, Structure. Name is Title-case-free sentence case (e.g. "Left ventricle", "Loop of Henle", "Type 2 pneumocyte"). Write an entry for EVERY id in authoring/structures.txt (each id once, even if it appears in several diagrams; describe it generally enough to suit every diagram it appears in).

## 3. What's hot — data/hot.js
```
L.addHot(`
@id | Title | tag | Mon YYYY | status
S: 2–3 sentence summary of what happened and why it matters.
- key fact with a number or date
- key fact
- key fact
A: Interview angle: 3–5 sentences on how a strong candidate would discuss it, both sides, the ethical principles or NHS values involved.
`);
```
tag: nhs, ethics, workforce, public, outbreaks, drugs, research, tech. status: one or two words, e.g. "Ongoing", "New", "Law", "Approved", "Paused", "Defeated", "Evergreen". Date: month the story peaked/latest development, e.g. "Nov 2026"; use "Ongoing" for evergreen themes. 3–6 bullet lines per item.

## 4. Fun facts — data/facts.js
```
L.addFacts('body', `
one fact per line
`);
```
Categories: body, brain, microbes, drugs, history, records, myths, words. Each fact is one sentence or two (max ~40 words), accurate, specific and surprising. Myths are phrased "It is a myth that ...; in fact ...". Words: etymology of medical terms. No duplicates, no dubious viral "facts".

## 5. Diagnosis cases — data/cases.js
```
L.addCases(`
@case-id | answer-id, other-acceptable-id | difficulty
P: Firstname Surname, age, sex; HR 112; BP 92/58; RR 26; SpO2 91 air; T 38.9; AVPU A; BM 6.1
R: Reason for admission, one sentence in the words a triage nurse would use.
1: First clue, vague.
2: ...
3: ...
4: ...
5: ...
6: Final clue that almost gives it away (pathognomonic sign or confirmatory test).
T: Plan item {keyword/alternative}; plan item {keyword}; ...
L: One or two sentence learning point.
`);
```
- Age is a number (adults) or e.g. "3 months", "6 years". Sex M or F. SpO2 is "number air" or "number O2 2L". AVPU letter is A, C, V, P or U. BM optional. Include HR, BP, RR, SpO2, T, AVPU always. Observations must fit the condition.
- 5 or 6 clues, each one sentence, getting steadily more specific: history, then examination, bedside tests, bloods, imaging, then the giveaway. Clue 1 must not name the diagnosis or an obviously linked test. Never use the diagnosis name or its aliases in any clue.
- T: 4–7 management items separated by semicolons; each item ends with {keywords} — lower-case words or short phrases separated by "/" that a student might type for that step (e.g. {antibiotic/antibiotics/co-amoxiclav}). Do not use semicolons inside an item.
- difficulty 1 Foundation (classic), 2 Core, 3 Stretch.
- Names are fictional, diverse and plausible for the UK. No real people.

## 6. Glossary — data/glossary.js
```
L.addGlossary(`
term; alternate form; plural | Plain-English definition, max 25 words. | word parts, e.g. "myo- muscle + -pathy disease" (optional)
`);
```

## 7. Dive prompts — data/dive-*.js
A guessing game: the player answers a prompt with ONE answer; correct answers score more the rarer (less obvious) they are. Tiers run from 1 (the answers most people give first) to 6 (correct but obscure, known mainly to specialists or keen students).
```
L.addDive(`
@prompt-id | Name a beta-blocker | drugs
1: Propranolol
1: Bisoprolol
2: Atenolol
3: Metoprolol
4: Carvedilol
5: Nebivolol
6: Labetalol
6: Sotalol
`);
```
- Header: unique kebab id | prompt text starting "Name a/an ..." (or "Name something ...") | category, one of drugs, signs, tests, microbes, people, nhs, bodyknow.
- One answer per line: `tier: Answer; alias; alias`. Aliases are other accepted forms: abbreviations (ACE inhibitor; ACEi), brand names for drugs, US spellings, short forms, surname only for people. Do not repeat an answer.
- 20–40 answers per prompt, every one indisputably correct for the prompt in UK medicine. Use at least five tiers. Rough spread: tier 1 has 2–4 answers, tier 6 has the real deep cuts.
- Tier reflects how likely a UK sixth-former or medical student is to think of it first, not clinical importance.
