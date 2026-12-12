# PLCBO v5: DESIGN.md

Direction A, "Printed matter". Picked by Julian on the design-language artifact (https://claude.ai/artifact/W3kMFovDi5KiE1wXMp4VMp) on 2026-12-11, with nothing cut. Approved mock: `mock.html` in that artifact, built here by `build.mjs`. This replaces the helix ring and splash site described under "The site (v5)" in `../magazine/DESIGN.md`; the cover rules in that file still hold for any cover set in HTML here.

## Direction

The site reads like a printed magazine. Black pages, Julian's photographs at their own crop, huge extended titles, small labels, page numbers as the map.

### Palette
- 60% black `#000` pages. 30% photographs. 10% paper `#f4f4f3` type.
- Terracotta `#d26e52` is the one accent: the grease-pencil ring and nothing else. Never on a photograph's fill, never as a text colour.

### Type
- Titles: Eurostile Extended Black caps, set huge (about page height share), shipped as rendered images in `t/` with alt text.
- Labels and all navigation: Eurostile Extended Medium caps. Action links (go, open, read, join) carry an arrow; the nav row does not, the ring marks the current page. No pill buttons, no round outlined buttons.
- Body: Neue Haas Grotesk Text, falling back to Helvetica Neue / Arial.
- The wordmark appears only on covers and on the home page.

## The 21 keeps (Julian, 2026-12-11)
1. A folio line on every page.
2. Page numbers as the map.
3. A colophon footer.
4. Spreads with a fold line on desktop.
5. Wordmark only on covers and home.
6. Eurostile labels for all navigation.
7. Body in Neue Haas Grotesk Text.
8. Titles set huge, at page height.
9. Photos keep their original crop. Always. No object-fit cover, no slicing.
10. Frame numbers on every photo.
11. The grease-pencil ring as the one accent mark.
12. Captions as credit lines.
13. A cover for every artist.
14. Split covers on the home cover (Totem or Diesel per visit, "Cover 1 of 2" flips).
15. Shop items as an order form (coupon sheet), no prices.
16. A credits block at the end of each story.
17. Page turn on the home cover (`?fx=turn`).
18. The clicked image becomes the next page (`?fx=cut`).
19. The ring draws itself (`?fx=ringdraw`).
20. A registration-mark cursor over photos (`?fx=crosshair`).
21. Loading as printing (`?fx=press`).

Motion items 17 to 21 stay off by default until Julian says yes.

## Voice
Editor voice. "We" only for the collective's own acts. No em dashes, no exclamation marks, no emoji.

## Standing checks
1. `node verify.mjs` (with `node serve.mjs` running) passes at 390 and 1440 on every page: no errors, no failed requests, no overflow, every photo at its natural ratio, no soft type.
2. No generated person stands in for a real one where Julian rejected it (`ai/banner-3`, `ai/flyer` are never used). `build.mjs` fails if they are referenced.
3. The home page opens on the split cover. The 14-piece ring sits on the Masthead and at `?hero=ring`.
4. Contact is contact@plcbo.co; press@plcbo.co for press. Open credits read "to come", never invented.
5. The list: one email field, what they get, a privacy line. Posts to Kit form 10321171 (double opt-in). No Kit script, no third-party styling.
6. Every route is a real path with its own title, description and 1200x630 share card (the cover whole on black). Favicon and apple-touch icon are the P on black. Unknown paths get 404.html.
7. Launch switch: `MODE=tease` builds only the cover, Issue 001 and the list; every other page is held and its links are plain text. `MODE=full` is all pages.
8. Phone LCP: each page preloads only its first photo (`LEAD` in build.mjs); every other photo is lazy.
10. No ring on hover. The ring marks the current page and keyboard focus only.
9. Frame numbers on every photo outside the ring. Covers (flat finals and the HTML artist covers) carry the P instead and take no number.
