[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jajal-byte/twin-harbors/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jajal-byte/twin-harbors/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# FERRYMAN'S LEDGER — Harbor & Canal Watch

**3 Plates · 29 Differences (7 + 10 + 12)**

You are the harbor ledger keeper. Each coastal folio plate is drawn twice side by side inside your cream ledger book: the archive record **LEDGER** on the left, and the live watch **TONIGHT** on the right. Inspect the plates with your brass loupe and stamp every discrepancy before the ferry departs.

All visuals are rendered procedurally on HTML5 Canvas 2D with archival twilight teal-slate skies, ochre and vermilion accents, warm gaslamp pools, foreground quays, and subtle halftone paper grain. All sound effects are synthesized live via WebAudio—zero external assets, images, fonts, sounds, or network requests.

## How to Play

1. Open `game/index.html` in any modern desktop browser (or serve `game/` with a local static file server).
2. Compare the **LEDGER** (left) and **TONIGHT** (right) plates carefully. Move your mouse over either plate to inspect fine details through the interactive **brass magnifier loupe** (`~1.6×` optical magnification that never blocks clicks).
3. Click the differing feature on **either** panel:
   - **Correct find**: A pulsing amber reticle with a **numbered cream inspection stamp** marks both plates, the **LEDGER STAMPS** bar below the masthead stamps off the entry in vermilion ink, a rising streak pling sounds, and your streak and score increase.
   - **Wrong click**: The panel shakes, a fading red `X` appears, your streak resets, and **5 seconds** are deducted from the departure timer.
4. Watch the departure timer bar at the top right: it turns **amber under 30 seconds** and **red under 10 seconds** with a chronometer tick each second.
5. Complete a plate to earn **1–3 stars**, an archival **Grade Letter (`S` / `A` / `B` / `C`)**, **Folio progression stamps** (`FOLIO I DONE`, `FOLIO II DONE`, `FOLIO III NEXT`), and carry your score forward. If time runs out, remaining differences pulse on both plates so you can inspect them and retry.

## The 3 Plates (29 Differences)

| Folio | Scene | Differences | Difficulty |
| --- | --- | --- | --- |
| **Folio I** | **Dawn Harbor** | 7 | Calm Watch — lighthouse, customs house, timber pier & pilings, rigged cargo crane, harbor ferry, skiff, bell buoy, foreground quay |
| **Folio II** | **Lantern Market** | 10 | Dense Watch — shophouses, catenary lantern strings, vermilion & ochre stalls, banners, canal bridge, 3 canal boats, foreground quay & ferry prow |
| **Folio III** | **The Observatory** | 12 | Fine Watch — cliffside domes, brass-collared telescope, constellations, comet, armillary sphere, date plaque, jetty, bay ferry |

Difference types include missing elements, bold silhouette/color swaps, shifts, size changes, flipped directions, count changes, sign text/number changes, missing shadows or water reflections, and lit vs. dark windows.

## Controls

- **Move Mouse (either panel)**: Inspect with the interactive brass magnifier loupe (`~1.6×`)
- **Left Click (either panel)**: Mark and stamp a difference
- **`H` or `HINT` button**: Pulse the quadrant (`NW` / `NE` / `SW` / `SE`) of one unfound difference for 2 seconds (`-15s`, 3 hints per scene; never marks the exact coordinate)
- **`R` or `RESTART` button**: Restart the current scene
- **`M` or `SFX` button**: Toggle synthesized WebAudio sound effects
- **`1` / `2` / `3` or Folio Tabs**: Switch between unlocked plates

## Deterministic Screenshot Modes

For headless `1280×800` capture, append a `?shot=...&seed=1` query parameter to `game/index.html`:

- `?shot=cover&seed=1` — Lantern Market mid-hunt (`4/10 FOUND - 6 REMAIN`, 4 numbered differences ringed on both panels, foreground quay + ferry prow, brass loupe parked over unfound boat canopy on `TONIGHT`, ~60% timer, 2 hints left)
- `?shot=harbor&seed=1` — Dawn Harbor mid-hunt (`2/7 FOUND - 5 REMAIN`, 2 bold differences stamped on both panels, ~75% timer, 3 hints left)
- `?shot=observatory&seed=1` — The Observatory mid-hunt (`5/12 FOUND - 7 REMAIN`, subtle pulsing amber NE hint quadrant)
- `?shot=complete&seed=1` — Lantern Market completion summary (`3` stars, `GRADE S`, Folio progression stamps `FOLIO I · DONE` / `FOLIO II · DONE` / `FOLIO III · NEXT`, total score, `NEXT SCENE`)

## Packaging Output (`main.ts`)

Requires Node 22+ (standard library only, no install):

```bash
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Copies `game/` and `screenshots/` deterministically into the output directory and writes canonical `dossier.json` via `buildDossier` from `vendor/makefun-game.ts`.
