# Copies up to 6 frames per project from juliangigola.com's public/work into img/work/<slug>/NN.webp (1400 px long edge).
#   uv run --with pillow python tools/work_frames.py
# Julian's own frames only, resized, never edited. Also writes the Issue 001 pages for the flip book.
import json, pathlib, shutil
from PIL import Image
HERE = pathlib.Path(__file__).resolve().parent.parent
WORK = pathlib.Path("C:/Users/Julian/Documents/Claude/Projects/JG WEBSITE NEW/public/work")
out = {}
for i in json.loads((HERE / "data/issues.json").read_text(encoding="utf-8")) + [{"slug": "diesel"}]:
    s = i["slug"]; src = sorted(p for p in (WORK / s).glob("*.jpg") if p.stem.isdigit())[:6]
    d = HERE / "img/work" / s; d.mkdir(parents=True, exist_ok=True); out[s] = []
    for p in src:
        t = d / f"{p.stem}.webp"
        if not t.exists():
            im = Image.open(p).convert("RGB"); im.thumbnail((1400, 1400)); im.save(t, quality=80, method=6)
        out[s].append(p.stem)
(HERE / "data/frames.json").write_text(json.dumps(out, indent=0), encoding="utf-8")
print({k: len(v) for k, v in out.items()})
# the 24 pages, one by one, for the flip book on /issues/001/
pg = HERE / "img/issue-001/pages"; pg.mkdir(parents=True, exist_ok=True)
for f in sorted((HERE.parent / "print/issue-001/v2").glob("p[0-9][0-9].png")):
    im = Image.open(f).convert("RGB"); im.thumbnail((1500, 1500)); im.save(pg / f"{f.stem}.webp", quality=84, method=6)
