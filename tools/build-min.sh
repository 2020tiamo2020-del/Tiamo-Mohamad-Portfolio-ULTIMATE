#!/usr/bin/env bash
# build-min.sh — regenerate every .min.css / .min.js from its source file.
#
# Usage (from the portfolio root):
#   bash tools/build-min.sh
#
# Safety rules (learned 2026-12-20 — do NOT change these flags casually):
#   * JS is minified with `terser -m` ONLY (mangle, no -c compress).
#     `terser -c` runs dead-code elimination and DELETED real code from
#     motion.js on 2026-12-20 (the Before/After photo-analysis helpers
#     o/h/E/l and the image-wait helper z — defined but not called yet).
#     Mangle-only keeps every function; verified 2026-12-20 with an
#     Acorn AST check: 0 missing string literals / member props in
#     motion, nav-dock and journey after mangle-only regeneration.
#   * CSS is minified with clean-css.
#   * ONLY the pairs listed in VERIFIED_PAIRS are regenerated.
#     A full-run test on 2026-12-20 proved why: script.min.js contained
#     live code that script.js did NOT (cursor follower: tmc-on /
#     tmc-down / document.elementFromPoint, plus a music/veil block).
#     That pair was synced the same way as motion/nav-dock (source
#     promoted from the live .min, AST-verified 0 losses) and added to
#     the whitelist on 2026-12-20 — see SCRIPT_SYNC_REPORT.md.
#     Until a pair has been synced and AST-verified, the script SKIPS
#     it and warns.
#   * Every regenerated JS is written to a temp file first and checked
#     with `node --check`. If the check fails, the old .min is NOT
#     overwritten and the script stops immediately.
#   * The script is safe to run again: it only ever regenerates .min
#     files from their sources, never the other way round.
#
# Requirements: node, terser, cleancss.
#   They are looked up in this order: PATH, ./node_modules/.bin,
#   /tmp/mincheck/node_modules/.bin, then `npx --yes`.
set -euo pipefail
cd "$(dirname "$0")/.."

find_tool() {
  local name="$1" fallback="$2"
  if command -v "$name" >/dev/null 2>&1; then command -v "$name"; return; fi
  if [ -x "./node_modules/.bin/$name" ]; then echo "./node_modules/.bin/$name"; return; fi
  if [ -x "$fallback" ]; then echo "$fallback"; return; fi
  echo "npx --yes $name"
}
TERSER="$(find_tool terser /tmp/mincheck/node_modules/.bin/terser)"
CLEANCSS="$(find_tool cleancss /tmp/mincheck/node_modules/.bin/cleancss)"
NODE="$(command -v node || echo node)"

echo "terser:   $TERSER"
echo "cleancss: $CLEANCSS"
echo ""

fail=0
# Pairs whose source and .min were synced and AST-verified on 2026-12-20.
# Do NOT add a pair here until its source has been synced from its .min
# (or vice versa) and an AST literal/property check shows 0 losses.
# story was verified 2026-12-20: fresh `terser -m` shows 0 string losses
# vs story.js; the live .min differs only because an older minifier had
# joined the SVG string concatenations (same content, one string).
VERIFIED_PAIRS="motion nav-dock journey script story"
printf '%-28s %10s %10s %10s\n' "file" "source" "old .min" "new .min"
printf '%-28s %10s %10s %10s\n' "----" "------" "--------" "--------"

for src in *.js; do
  case "$src" in *.min.js) continue ;; esac
  base="${src%.js}"
  case " $VERIFIED_PAIRS " in *" $base "*) ;; *) echo "SKIP $base.min.js — source/.min not verified in sync yet (see SYNC_REPORT.md)"; continue ;; esac
  min="${src%.js}.min.js"
  [ -f "$min" ] || continue
  old_size=$(stat -c%s "$min")
  src_size=$(stat -c%s "$src")
  tmp="$(mktemp --suffix=.js)"
  if ! $TERSER "$src" -m -o "$tmp" 2>/tmp/build-min.err; then
    echo "ERROR: terser failed for $src:"; cat /tmp/build-min.err; rm -f "$tmp"; exit 1
  fi
  if ! $NODE --check "$tmp" 2>/tmp/build-min.err; then
    echo "ERROR: node --check FAILED for regenerated $min — old file NOT overwritten:"; cat /tmp/build-min.err; rm -f "$tmp"; exit 1
  fi
  new_size=$(stat -c%s "$tmp")
  mv "$tmp" "$min"
  printf '%-28s %10s %10s %10s\n' "$min" "$src_size" "$old_size" "$new_size"
done

for src in *.css; do
  case "$src" in *.min.css) continue ;; esac
  base="${src%.css}"
  case " $VERIFIED_PAIRS " in *" $base "*) ;; *) echo "SKIP $base.min.css — source/.min not verified in sync yet (see SYNC_REPORT.md)"; continue ;; esac
  min="${src%.css}.min.css"
  [ -f "$min" ] || continue
  old_size=$(stat -c%s "$min")
  src_size=$(stat -c%s "$src")
  tmp="$(mktemp --suffix=.css)"
  if ! $CLEANCSS -o "$tmp" "$src" 2>/tmp/build-min.err; then
    echo "ERROR: cleancss failed for $src:"; cat /tmp/build-min.err; rm -f "$tmp"; exit 1
  fi
  new_size=$(stat -c%s "$tmp")
  mv "$tmp" "$min"
  printf '%-28s %10s %10s %10s\n' "$min" "$src_size" "$old_size" "$new_size"
done

echo ""
echo "OK: verified pairs regenerated, node --check passed, other pairs skipped (see above)."
echo "Next: open the site locally and click through the galleries, the"
echo "music ball, the dock and the Before/After slider before uploading."
