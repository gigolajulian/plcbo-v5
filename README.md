# PLCBO v5: the magazine site

Static site, no framework, served from the repo root at plcbo.co (GitHub Pages, `CNAME`). Direction A, "Printed matter". Rules: `DESIGN.md`.

The approved mock is the source: `../plan-flow/mock.html` (artifact https://claude.ai/artifact/W3kMFovDi5KiE1wXMp4VMp). Edit the mock, then rebuild.

| Command | What |
|---|---|
| `node build.mjs` | writes the site from the mock, minus its tool bar: one `index.html` per route (`/issue-001/`...), `404.html`, `plcbo.css`, `plcbo.js`, share cards in `og/`, icons, and copies the photos (`m/`) and rendered type (`t/`). `MODE=tease` for the launch tease (cover, Issue 001, the list). Cloudflare Web Analytics is on (cookieless beacon token in build.mjs; `CF_BEACON=` empty turns it off) |
| `node serve.mjs` | preview on http://localhost:4176 |
| `node verify.mjs` | real Chromium at 390 and 1440 on every page: errors, failed requests, overflow, photo ratios, soft type. `ROUTES=home,shop` for a few, a query as the first argument (`hero=ring`, `fx=turn,cut`). `BASE=https://plcbo.co/` checks live. Shots in `D:/PLCBO-shots/v5` |

Pages are real paths (`/issues/`, `/issue-001/`, `/artists/`, `/julian-gigola/`, `/nikx/`, `/film/`, `/shop/`, `/hoodie/`, `/masthead/`); old `#hash` links still land. Motion is off by default: `?fx=turn,cut,ringdraw,crosshair,press`. `?hero=ring` opens home on the ring.

Signups post to Kit form 10321171 "PLCBO site signup" in the Julian Gigola Kit account (double opt-in). Confirmed subscribers land on `/?subscribed=1`.

Not yet:
- Titles and labels are rendered images, so they need no web font. Body copy uses Neue Haas Grotesk Text from Adobe Fonts kit `ikr5goc` (no domain list), falling back to Helvetica Neue / Arial.
- `issue.html`, `objects.html`, `site.css`, `main.js` and `img/` are the old ring site, kept but no longer linked.
