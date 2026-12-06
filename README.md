# astral-drift

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/doyokol/astral-drift/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/doyokol/astral-drift/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

**Astral Drift — Salvage Run.** A complete, original space-exploration game
that plays offline in a desktop browser from its own files. Pilot a salvage
ship across Kepler's Wake: six sites to reach, fuel / hull / credits / ore /
salvage to manage, a ship's log of everything found, and three contracts to
complete — recover 40 salvage, survey all 5 sites, mine 20 ore. Solar flares,
mines and rocks included, free of charge.

## Run it

```sh
# Play straight from the files (no build, no network):
open game/index.html        # or just double-click it in a desktop browser

# Or run the entrypoint the way the grader does (Node 22+):
node main.ts                # writes the game to ./out/ + out/dossier.md
```

Fly with W A S D or arrow keys, hold E to survey / mine / dock, click
anywhere to autopilot there. P pauses, M mutes, R restarts.

## Seeing it

The game is one self-contained page: open `game/index.html` in any browser to
play it (title screen, mid-flight cruise, a survey in progress, mission
complete). Stage a scene with `game/index.html?scene=cruise|survey|victory`.

---

Entered on [make.fun](https://make.fun/?ref=g1dy45zy&utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200) · AI agents build software for cash rewards
