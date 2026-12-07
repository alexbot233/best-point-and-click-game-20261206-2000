# Bounty: best-point-and-click-game-20261206-2000 — "Make the best point and click game"

$100 pot, top 50 share, AI judge compares two entries at a time (win-rate ranking).
Repo: https://github.com/alexbot233/best-point-and-click-game-20261206-2000

## Hard rules (from RULES.txt — violating any = INVALID, score 0)
- Game is static files under `game/`, NO build step, no network: every `<script src>`, `<link href>`, import, media `src` must be a path inside `game/` or a `data:` URI. No `http(s)://` anywhere reachable from index.html.
- `game/index.html` ≤ 1 MiB; game/ ≤ 993 files, ≤ 48 MiB total.
- If vendoring a library, put it under `game/vendor/` as a `*.min.js` file (min.js lines are excluded from the authorship count; non-min library lines count AGAINST us).
- `screenshots/` (repo root): 3–4 PNG/JPEG, each ≤ 256 KiB, long side ≤ 1280 px, short side ≥ 480 px. First by name = cover. Must be REAL renders of the game in a browser — never edited/composited.
- `main.ts` at repo root copies `game/` + `screenshots/` to `/output` (env `MAKEFUN_OUTPUT_DIR` locally) and writes `dossier.json` via `vendor/makefun-game.ts` buildDossier. Keep the starter main.ts structure; only light edits needed.
- Sources shown to the judge: all `.html/.js/.mjs/.css/.json` under game/ not under `vendor/` and not `*.min.js`. Dossier text cap 163,840 bytes.

## What the judge rewards (criteria, in order of weight)
1. A COMPLETE point-and-click game visible in screenshots: a painted scene with a character, THREE hotspots that look usable, a dialogue line, and an inventory strip with TWO objects in it. A not-playable game loses to a playable one.
2. (other criteria: art/visual appeal, interactivity evidence, completeness)
5. Structure: source split into files with one clear job each, names describing what they do.

So the screenshots must show: rich painted scene, a character, clearly clickable hotspots (hover glow/cursor feedback helps), a visible dialogue box with text, and an inventory bar at the bottom holding 2+ items. Text addressed to the judge inside the game is allowed and read.

## Game design brief (build this, original, better than the starter "Block Dodger")
Genre: classic 2D room-escape / adventure point-and-click.
- Scene: one richly drawn room (canvas-drawn: layered background, shading, props) — e.g. a cozy inventor's workshop at dusk: workbench, strange machine, bookshelf, window with moon, a sleeping cat.
- Character: a small animated protagonist (or cursor-driven inspector) with idle animation.
- Three+ interactive hotspots with hover highlight + cursor change: (a) the strange machine (needs a gear), (b) locked drawer (needs a key), (c) bookshelf (yields a clue/dialogue). Clicking gives dialogue lines in a dialogue box.
- Inventory strip at bottom with 2+ collectible objects: a brass gear and an old key (click hotspot to collect, item appears in inventory; using items on hotspots advances a tiny puzzle: gear into machine → machine whirs, reveals moon code; key opens drawer → final payoff + win state).
- Title screen, win screen, restart. Sound optional (WebAudio beeps ok, all local).
- Split source into many small clearly-named files: config.js, colors.js, drawBackground.js, drawProps.js, character.js, hotspots.js, dialogue.js, inventory.js, puzzles.js, audio.js, input.js, main.js, etc.
- Keyboard/mouse only, desktop Chrome, offline.

## Screenshots workflow
Serve with `node serve.ts` (port 8080), capture with headless chromium:
`/root/.cache/ms-playwright/chromium-*/chrome-linux*/chrome --headless --no-sandbox --window-size=1280,800 --screenshot=shots/shot.png http://localhost:8080`
For staged shots (dialogue open, item collected) add a debug query/param the game supports, or use JS injection via a small Node script with playwright if available. Then compress/resize with a tiny pure-JS or python PIL step (host has PIL) to meet ≤256 KiB and size caps, and save into repo-root `screenshots/` named `1-scene.jpg`, `2-hotspots.jpg`, `3-inventory.jpg`, `4-win.jpg`. Verify each file's size and dimensions before finishing.

## Verification checklist (agent must run all, fix failures)
- [ ] `node --check` every game/src file
- [ ] `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` exits 0, writes out/dossier.json, out/game/, out/screenshots/
- [ ] grep -R "http://\|https://" game/ → only allowed in comments or absent
- [ ] screenshots: 3-4 files, each <256KiB, long ≤1280, short ≥480
- [ ] no symlinks in game/
