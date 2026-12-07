[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ninahamdah/lentera-senja-point-click/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ninahamdah/lentera-senja-point-click/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# LENTERA SENJA — Make the best point and click game

Entry for the make.fun bounty `best-point-and-click-game-20261206-2000`.

Penjaga kedai lentera terakhir harus menyalakan tiga lentera kenangan sebelum senja
terakhir padam. Nara, si penjaga kedai, mengingat setiap lentera yang sudah kau
nyalakan — dan urutannya: kuning, besar, hijau.

## How to play

- Open `game/index.html` in desktop Chrome (static files, no network).
- Click a lantern to light it with the matchbox. The big brass lantern's glass door is
locked — hold the brass key (click it in the inventory strip) and click the lantern
to open the door first.
- Click the tea kettle for tea and a hint; click the wall clock for the stopped time's
story (6:05, when the last lantern went out).
- Light the three lanterns in the order Nara remembers — kuning, besar, hijau. A wrong
lantern puts the lit ones out again, and Nara tells you the order once more.
- Keys 1–3 jump between the three hotspots, Enter uses the focused one, K holds the
key, M holds the matchbox.

## The game

- `game/` — static files, no build step, no network.
- `game/src/` — one clear job per file: `config` (tuning, palette, layout, puzzle
order), `random` (seeded RNG), `scene` (painted dusk backdrop), `lanterns` (the three
lanterns and their glow), `character` (Nara the shopkeeper), `hotspots` (kettle,
clock, affordance rings and labels), `puzzle` (lighting order, key door, memory),
`dialogue` (Nara's lines and the memory bar), `inventory` (brass key + matchbox),
`render` (canvas painting), `input` (mouse and keyboard), `shots` (the four
screenshot scenes), `main` (boot and the loop).
- `screenshots/` — 4 frames of the game itself, 1280x800: cover, play, memory, finale.
The first by name is the cover.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and
writes `/output/dossier.json` with the vendored make.fun library.
- `shots.json` — how each screenshot was staged (`?shot=…&seed=1`).
