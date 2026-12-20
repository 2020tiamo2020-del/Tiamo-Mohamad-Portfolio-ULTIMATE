# tools/

## build-min.sh

Regenerates every `.min.js` / `.min.css` from its source file.
Run it from the portfolio root:

```bash
bash tools/build-min.sh
```

**Rule:** edit the source (`.js` / `.css`), never the `.min` — then run
this script. The site loads the `.min` files only.

**Whitelist:** the script regenerates ONLY `motion`, `nav-dock`,
`journey` and `script` — the four pairs synced and AST-verified on
2026-12-20. All other pairs are SKIPPED with a warning. Do not add a
pair to `VERIFIED_PAIRS` in the script until its source and `.min`
have been synced and AST-checked with 0 missing literals/properties.

**Why `terser -m` only (no `-c`):** on 2026-12-20, `terser -c` deleted
real code from `motion.js` (the Before/After photo-analysis helpers
and the image-wait helper — defined but not yet called). Mangle-only
keeps every function. Verified with an Acorn AST check: 0 missing
string literals / member properties in motion, nav-dock and journey
after mangle-only regeneration.

**Safety:** each regenerated JS is written to a temp file and checked
with `node --check` first. If the check fails, the old `.min` is left
untouched and the script stops.

## The .min sync (2026-12-20)

`motion.*` and `nav-dock.*` had drifted: the live `.min` was NEWER
than the source (music player + dock improvements). The sources were
regenerated from the live `.min` (beautified, with a `SYNCED`
header comment), then the `.min` files were regenerated from them.
`journey.min.*` was a byte-identical copy of the source, not minified
at all — it was regenerated from the source.

`script.*` was synced the same way later the same day: the live
`script.min.js` was NEWER than `script.js` — it had a cursor
follower (`tmc-a` paper-plane arrow), a per-section glow veil, a
reworked visitor counter (base 8941, not 5441) and a "Music tracks"
label + `tm-music` event that the source lacked. The source was
regenerated from the live `.min`, then the `.min` was regenerated
from it with `terser -m` only; an Acorn AST check showed 0 missing
string literals / member properties (497/497, 326/326).

Full details: `../tiamo-portfolio-audit/SYNC_REPORT.md` and
`../tiamo-portfolio-audit/SCRIPT_SYNC_REPORT.md` (outside the
repo copy) and `MIN_FILES_VERDICT.md` in the audit folder.
