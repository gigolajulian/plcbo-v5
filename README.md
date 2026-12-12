# PLCBO v5: the magazine site

Static site, no framework. Approved mock: https://claude.ai/artifact/TETJeyKSkDHb17DDu15FyH. Rules: `../magazine/DESIGN.md` "The site (v5)".

| Command | What |
|---|---|
| `node build.mjs` | writes `index.html` from `data/issues.json` + `data/layouts.json`, copies the images it uses from `../site-mock/img` |
| `node serve.mjs` | preview on http://localhost:4176 (not 127.0.0.1: the Adobe kit is domain locked) |
| `node verify.mjs` | real Chromium at 1440 and 390 (4x throttled): fonts, errors, overflow, drag vs click, fps, reduced motion. Shots in `D:/PLCBO-shots/v5` |

Not deployed. Before it can ship:
- Add the live domain to Adobe Fonts web project `ikr5goc` (Julian), or every label falls back to Helvetica.
- The splash is on by default; put it behind a flag for the live site until Julian says yes.
- Cover picks: change `img` in `data/issues.json`, re-render covers (`../magazine/export.py`), rebuild.
- Open: Oakley x Nike as a cover title (MAGAZINE.md question 6), contact@plcbo.co is the Commission address.
