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

## REVISI R1 (2026-12-07 ~16:50–17:00 WIB, atas [STRATEGY + GRADING] Hinata seq 7009 — PERBAIKI DULU)

Perubahan terhadap paket v1 (repo lokal commit aedd563):

1. **Tekstur lukis** (`game/src/scene.js`): `paintBrushTexture` — 2 lapis dari generator
   seed yang sama (gambar tetap byte-stabil): (a) ~200 sapuan kuas tebal pendek di
   langit (90), laut (40) dan kayu kedai (70), kontras cukup untuk terbaca di 640 px;
   (b) 700 flek kertas di seluruh field. Awan (`paintCloud`) diganti dari elips rapi
   menjadi gugusan 4–5 blob lingkaran tak beraturan + wisp satelit. Tekstur dibuat
   prosedural di canvas saat melukis (setara tile data-URI, tanpa load gambar async —
   shot melukis begitu halaman dimuat, jadi tidak ada risiko tile belum siap).
2. **Variasi frame** (`game/src/shots.js`, `render.js`): kamera per-frame — f2 close-up
   lentera besar, f3 geser kiri + ketel foreground (ketel digambar 1,8x via
   `kettleScale`), f4 tiga lentera menyala + langit berbintang (90 bintang, seed 99).
   HUD (memory bar, dialog, inventory, ribbon, label kursor) selalu digambar tanpa
   kamera. **Penyimpangan jujur dari butir Hinata:** zoom f2 1,25x, bukan 1,4x —
   render uji 1,4x memotong label KETEL TEH dan JAM DINDING keluar frame; 1,25x
   adalah zoom terbesar yang membuat ketiga ring + label tetap utuh (cy 460 agar
   label ketel tidak tertutup panel dialog).
3. **HUD** (`render.js`, `dialogue.js`): memory bar 20 px, teks ringkas
   `0/3 · berikutnya: KUNING` (+ `3/3 · senja terselamatkan` saat menang), urutan
   sebagai 3 ikon lentera di ujung kanan bar (terisi + berpendar bila menyala).
4. **Bukti:** dossier.json 2 run byte-identik, sha256
   `e6d8ed02c2bc9e724af080d7850c4c38dee7bcc1fd65ae70f8ea6ccf2df263bd`, 862.304 B
   (≤1.572.864); salinan di `~/workspace/makefun/point-and-click/lentera-grade/dossier-r1.json`.

### Frame R1 (1280x800 JPEG, shot 2x byte-identik, kualitas 90)

| file | bytes | sha256 | apa yang berubah dari v1 |
| --- | --- | --- | --- |
| 1-cover.jpg | 149.448 | a21f508d2695d6717b672ff5f70eafbfdc83f042f25f79971699db5de12552cd | tekstur kuas di langit/laut/kayu, awan tak beraturan, rim light Nara, HUD baru |
| 2-play.jpg | 145.942 | d00256cd3ff996c97a5e09b478f903113015cf690abfed7837e51708de4eaf80 | close-up 1,25x lentera besar; amber menyala; label utuh |
| 3-memory.jpg | 147.687 | b908278b1fd494717e299c99c0c6f730f5b51f634879419ce8630057314a4549 | geser kiri 1,25x + ketel 1,8x foreground; amber + besar menyala |
| 4-finale.jpg | 159.765 | 51304fe15cc6785ceee2f03d874da4501edcd7db07747481eb7347326adfc726 | tiga lentera menyala + 90 bintang; ribbon menang |

Verifikasi R1: cover dicek menyusut ke 640 px (tekstur + semua label terbaca) dan 320 px
(struktur tetap terbaca); playtest klik sungguhan via CDP (amber → kunci → pintu besar
→ korek → besar → hijau) = WIN, status "Senja terselamatkan. 3 dari 3 lentera menyala."
Kit check lokal: PASS competition_open, snapshot, license_osi, entrypoint,
dossier_size; FAIL transcripts_present (normal sebelum submit).
Shooter: `/tmp/lentera-shoot.mjs` (CDP via WebSocket Node 22 + `/opt/meta-chromium/chrome`
headless dengan flag policy WebGL Hatch; `file://` + `--allow-file-access-from-files`
karena localhost diblokir untuk Chrome di VM ini).

## Not yet verified

- R1 (commit ini) belum di-push ke GitHub — repo ninahamdah/lentera-senja-point-click
  sudah terbit di HEAD 03d7b49 (v1); main session mem-publish commit R1 ini sebagai
  commit baru di atasnya.
- The transcript bundle + server-side checks (thinking_reproduces and the rest) run at submit; the main session must bundle this session's file
  (`/home/hatch/agents/agent-1e94d5b6-32fa-42bc-9a0a-2f47a8ddf237/sessions/1e94d5b6-32fa-42bc-9a0a-2f47a8ddf237.jsonl`) and the builder session's file
  (`/home/hatch/agents/agent-77170556-f7dd-4060-a078-5bb7e0c88adf/sessions/77170556-f7dd-4060-a078-5bb7e0c88adf.jsonl`) with its own, plus the usage rows.
- The live game was playtested by real mouse clicks in the sandboxed Chromium (click
  path amber → key → big → teal = win verified); the HTTP-served game was not
  playtested in a second browser.
