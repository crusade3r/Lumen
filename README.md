# Lumen

A daily dose of medicine. Lumen is a static website with:

- **Today**: a new fact every day, drawn in rotation from three sections, so no fact repeats for well over three years. You can step back through earlier days. When the fact is about a part of the body, the circular lens shows it close up and lets you zoom out step by step (for example eyelid, eye, head, whole body) and back again.
- **Index**
  - **What's hot**: current news, policy, ethics and research, each with key facts and an interview angle.
  - **Explore the body**: every condition A to Z with a summary or full write-up, plus an anatomy glossary.
  - **Fun facts**: history, records, myths, word origins and the odd things bodies do.
  - **Glossary**: plain-English definitions of the jargon used across the site.
  - **Bookmarks**: everything you have saved with the ribbon button (conditions, anatomy, briefings, facts, glossary words), searchable and filterable. Bookmarks also appear first in the main search.
- **Body**: an interactive atlas. Open a system, click any structure to learn what it does, double-click (or double-tap) to zoom inside it (kidney, then nephron, then glomerulus; any blood vessel or nerve), and list every condition linked to it.
- **Dive**: a rarity game played in games of seven prompts (name a beta-blocker, a part of the ear, a condition that affects the liver), each with 30 seconds, which you can change. Keep guessing until you land an answer on the list: obvious answers float near the surface, rare ones sink to the Challenger Deep and score far more, and wrong guesses cost only time. Abbreviations, brand names, plurals and small typos are accepted. At the end of a game every prompt opens to show its full list of answers by depth. Points build your grade from medical student to Chief Medical Officer, and a depth map shows your deepest answer for every prompt.
- **Diagnose**: guess the diagnosis from a patient's observations and clues that get more telling each time you pass, then write a treatment plan and compare it with the model answer. A heat map tracks every patient you have seen, coloured by how many guesses you needed.
- **Word explanations**: hover over (or press and hold, on a phone) any dotted-underlined word to see what it means. The book icon in the top bar turns this on or off.

Everything runs in the browser. There is no server, database or build step, and progress is saved in your browser's local storage.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `lumen`.
2. Upload the contents of this folder (keep the folder structure: `index.html`, `css/`, `js/`, `data/`, `authoring/`, `.nojekyll`).
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://<your-username>.github.io/lumen/`.

To preview locally, double-click `index.html`; it works straight from your computer.

## Adding or editing content

All content lives in plain-text blocks inside `data/*.js`, so you can edit it in any text editor.

| File | What it holds |
| --- | --- |
| `data/cond-*.js` | Conditions, grouped by body system |
| `data/structures-*.js` | Anatomy text for every clickable structure |
| `data/hot.js` | What's hot briefings |
| `data/facts-*.js` | Fun facts |
| `data/cases-*.js` | Guess the Diagnosis patients |
| `data/glossary-*.js` | Word explanations |
| `data/dive-*.js` | Dive prompts and their answers, each with a depth tier from 1 to 6 |
| `data/scenes-*.js` | The anatomy diagrams (SVG) |

The exact format for each file is described in `authoring/SPEC.md`. After editing, you can check a file for mistakes with Node.js:

```
node authoring/check.js data/cond-cardio.js
```

## Notes

- Clinical content reflects UK guidance (NICE, SIGN, BTS, RCUK, UKHSA and others) as researched in December 2026. Guidance changes; check current sources before relying on any detail.
- Lumen is a learning resource and not medical advice.
- Fonts load from Google Fonts; without an internet connection the site falls back to system fonts.
