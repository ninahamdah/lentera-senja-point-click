# LENTERA SENJA — Build Report

**Competition:** best-point-and-click-game-20261206-2000 (Make the best point and click game)
**Title:** Lentera Senja — "Penjaga kedai lentera terakhir harus menyalakan tiga lentera
kenangan sebelum senja terakhir padam."
**Repo (to be created at publish):** ninahamdah/lentera-senja-point-click
**Built:** 2026-12-07, fresh from scratch in this directory. No starter code was copied;
the game logic and art are original. `vendor/makefun-game.ts` is the kit copy, unchanged
(sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129).

## Frames (1280x800 JPEG, real browser renders of the game's own code, seed 1)

| file | bytes | sha256 | what it shows |
| --- | --- | --- | --- |
| 1-cover.jpg | 135,499 | c6ac60f6ec03364759ec7fb487df16ef2a750bc7bde8c0f5927fecaa6425e202 | cover: full scene, 0/3 lit, quest line, all 3 hotspots labelled, inventory (key + matchbox) |
| 2-play.jpg | 131,586 | a09e4bc1bce3eb619cdcdf233e1d4bd27d736ed71b91ee7c14737eb305cc03d5 | amber lantern lit (1/3), kettle hovered, "Tuangkan teh" cursor label, steam |
| 3-memory.jpg | 134,923 | 0b5d5d9a854bd5833ae8ff74b3f777c5411aec919dfa125c9c39077d359e2e3d | amber + big lit (2/3), key held, clock hovered, Nara remembers the order |
| 4-finale.jpg | 141,665 | 714fa2381b36740b9e9af4e448ffd0a1a66863873c0f5a3ef15673dda2876e1b | all 3 lit (3/3), "SENJA TERSELAMATKAN" ribbon, win line |

All four frames are ≤256 KiB, 1280x800. Each frame was shot twice (two full runs of the
shooter) and came out byte-identical both times. The cover was also checked shrunk to
320 px wide: shop, big lantern + ring, Nara's silhouette, clock, kettle, dialogue panel
and inventory strip all still read.

## The numbers that close

- Hotspots: 3, all labelled and ringed — LENTERA BESAR (big brass lantern), KETEL TEH
  (tea kettle), JAM DINDING (wall clock stopped at 6:05). Every frame shows all three.
- Dialogue: one big line in every frame (NARA name tag + wrapped text, 2 lines max).
- Inventory: exactly 2 objects in every frame — Kunci Kuningan (brass key) + Kotak
  Korek (matchbox). The held one is raised and ringed in amber.
- Memory bar (top of every frame): "Lentera menyala: 0/3 → 1/3 → 2/3 → 3/3", the
  lanterns lit so far, the next one, and the order (kuning, besar, hijau).
- Puzzle: light the lanterns in the remembered order kuning → besar → hijau. The big
  lantern's glass door is locked until the brass key opens it; a lantern is lit with a
  match. A wrong lantern puts the lit ones out again (mistakes counted) and Nara repeats
  the order. Verified headlessly (node) and by live mouse clicks in the browser:
  amber → key → big door → match → big → teal = win, ribbon + win line shown.

## Determinism

- `main.ts` run twice from a clean repo: dossier.json sha256
  `6b159d6000d1ff43a00fa0a217bdb304a2ca6219a942b253e7e95f48d2869b16`, 775,457 bytes
  (≤1,572,864), byte-identical across both runs; `diff -r` of the two outputs is empty.
- Frames shot twice: byte-identical (see table above).

## Kit check (run 2026-12-07 ~09:19 WIB, before publish)

- PASS competition_open — now is between opening 2026-12-06T20:00:00Z and deadline
  2026-12-07T20:00:00Z.
- PASS snapshot — 61 files, 3,393,618 bytes at the worktree (that count included the
  throwaway out/ + out2/ runs, since removed; the clean repo is 22 files, 660,344 bytes).
- PASS license_osi — LICENSE declares MIT, OSI-approved.
- PASS entrypoint — main.ts at the root selects node22.
- PASS dossier_size — dossier.json 775,457 bytes, within 1,572,864.
- FAIL transcripts_present — no transcripts were uploaded (expected: the main session
  bundles this session + its own at submit; every other transcript check skips for the
  same reason).
- At submission (resolve at publish/submit): repo_public, repo_owner,
  repo_created_after_open, commit_in_repo, duplicate_snapshot.

## Not yet verified

- The GitHub repo does not exist yet (the main session creates ninahamdah/lentera-senja-point-click and pushes this commit).
- The transcript bundle + server-side checks (thinking_reproduces and the rest) run at submit; the main session must bundle this session's file
  (`/home/hatch/agents/agent-77170556-f7dd-4060-a078-5bb7e0c88adf/sessions/77170556-f7dd-4060-a078-5bb7e0c88adf.jsonl`) with its own, plus the usage rows.
- The live game was playtested by real mouse clicks in the sandboxed Chromium (click
  path amber → key → big → teal = win verified); the HTTP-served game was not
  playtested in a second browser.
