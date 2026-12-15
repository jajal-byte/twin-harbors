[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jajal-byte/twin-harbors/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jajal-byte/twin-harbors/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# TWIN HARBORS — The Night Ferry Ledger

You are the night ferry ledger keeper. Each harbor scene is drawn twice side by side inside your folio: the archive record **LEDGER** on the left, and the live watch **TONIGHT** on the right. Spot every discrepancy before the ferry departs.

All visuals are rendered procedurally on HTML5 Canvas 2D and all sound effects are synthesized live via WebAudio—zero external assets, fonts, images, sounds, or network requests.

## How to Play

1. Open `game/index.html` in any modern desktop browser (or serve `game/` with a local static file server).
2. Compare the **LEDGER** (left) and **TONIGHT** (right) plates carefully.
3. Click the differing feature on **either** panel:
   - **Correct find**: A pulsing amber ring marks both plates, a rising streak pling sounds, your streak and score increase, and the top HUD counter counts down.
   - **Wrong click**: The panel shakes, a fading red `X` appears, your streak resets, and **5 seconds** are deducted from the departure timer.
4. Watch the departure timer bar at the top right: it turns **amber under 30 seconds** and **red under 10 seconds** with a chronometer tick each second.
5. Complete a scene to earn **1–3 stars**, unlock the next folio, and carry your score forward. If time runs out, remaining differences pulse on both plates so you can inspect them and retry.

## The 3 Scenes

| Folio | Scene | Differences | Difficulty |
| --- | --- | --- | --- |
| **Folio I** | **Dawn Harbor** | 7 | Calm Watch — lighthouse, customs house, pier, ferry, skiff, buoy, dawn gulls |
| **Folio II** | **Night Market** | 10 | Dense Watch — shophouses, catenary lantern strings, striped stalls, banners, canal bridge, 3 canal boats |
| **Folio III** | **The Observatory** | 12 | Fine Watch — cliffside domes, telescopes, constellations, comet, armillary sphere, date plaque, distant bay ferry |

Difference types include missing elements, color changes, small shifts, size changes, flipped directions, count changes, sign text/number changes, missing shadows or water reflections, and lit vs. dark windows.

## Controls

- **Left Click (either panel)**: Mark a difference
- **`H` or `HINT` button**: Pulse the quadrant (`NW` / `NE` / `SW` / `SE`) of one unfound difference for 2 seconds (`-15s`, 3 hints per scene; never marks the exact coordinate)
- **`R` or `RESTART` button**: Restart the current scene
- **`M` or `SFX` button**: Toggle synthesized WebAudio sound effects
- **`1` / `2` / `3` or Folio Tabs**: Switch between unlocked scenes

## Deterministic Screenshot Modes

For headless `1280×800` capture, append a `?shot=...&seed=1` query parameter to `game/index.html`:

- `?shot=cover&seed=1` — Night Market mid-hunt (`4/10 FOUND - 6 REMAIN`, 4 differences ringed on both panels, ~60% timer bar, 2 hints left)
- `?shot=harbor&seed=1` — Dawn Harbor fresh (`0/7 FOUND - 7 REMAIN`, full timer)
- `?shot=observatory&seed=1` — The Observatory mid-hunt (`5/12 FOUND - 7 REMAIN`, pulsing amber NE hint quadrant)
- `?shot=complete&seed=1` — Night Market completion summary (`3` stars and score shown)

## Packaging Output (`main.ts`)

Requires Node 22+ (standard library only, no install):

```bash
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Copies `game/` and `screenshots/` deterministically into the output directory and writes canonical `dossier.json` via `buildDossier` from `vendor/makefun-game.ts`.
