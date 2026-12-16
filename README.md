# The Clockwork Conservatory — Spot 120 Differences Across 12 Glasshouse Scenes, Chain Finds to Freeze Time (3 Modes, 120 Curios)

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/creditosortiz950-cell/clockwork-conservatory/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/creditosortiz950-cell/clockwork-conservatory/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game inside a clockwork glasshouse. Two near-identical
pictures sit side by side; find the 10 differences in each of 12 scenes —
120 differences, each hiding one of 120 collectible curios.

**The mechanic:** every find rewinds the clock. Chain finds quickly to build
freeze charge; three chained finds stop time for 5 seconds. A wrong tap
pushes the clock forward 5 seconds, and a hint spends your freeze charge.

- **12 scenes:** Dawn Glasshouse, Orchid Hall, Fern Grotto, Koi Atrium,
  Lantern Dusk Atrium, Butterfly Loft, Rain Roof, Moonlit Conservatory,
  Sunroom Arcade, Mist Fernery, Orchid Night Market, Tidepool Terrace.
- **3 modes:** Story (3:00 a scene, 3 hints), 90s Rush (one clock, finds add
  time), No-Hint Master (no hints, triple score).
- **5 systems:** combo-freeze clock, hints, star ratings, a 120-curio codex,
  and a scene map with per-scene progress. Progress saves locally.
- Mouse, or keyboard (arrows move the brass cursor, Space marks, H hint,
  P pause, M map).

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The game is plain static files under `game/` — no build step, no network.
`main.ts` hands the entry in (copies `game/` and `screenshots/` to the
output directory and writes `dossier.json`).

## Source layout

- `game/src/levels-data.js` — 12 scenes, 120 differences, 120 curios
- `game/src/engine.js` — clock, combo-freeze, hints, score, saving
- `game/src/render-scene.js` — picture panels and curio painters
- `game/src/render-hud.js` — banner, HUD, curio tray, content strip
- `game/src/codex.js` — scene map, curio codex, result card
- `game/src/modes.js` — Story / Rush / Master rules and stars
- `game/src/input.js` — mouse and keyboard cursor
- `game/src/audio.js` — synthesised WebAudio chimes
- `game/src/main.js` — screens and frame loop

## Art disclosure

Scene paintings under `game/assets/` are original AI-generated images made
during the contest window from prompts describing a Victorian clockwork
conservatory (glasshouse, orchid hall, fern grotto, koi atrium), with
lighting variants for dusk, rain and moonlight scenes; the last four
scenes mirror those paintings under new grades with their own differences. Differences are
drawn in code over one base painting per scene, never two generated
near-identical images. All other art, names, sounds and code are original.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
