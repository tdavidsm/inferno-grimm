# Pendulum Stag implementation pass 1 — 2026-12-26

## Build

- Exact tested commit: [58213af](https://github.com/tdavidsm/inferno-grimm/commit/58213afe2be0fe758d0669c6455eb5baeb087709)
- Cloud preview: https://raw.githack.com/tdavidsm/inferno-grimm/58213afe2be0fe758d0669c6455eb5baeb087709/index.html
- Browser: cloud Chrome
- Verification status: **incomplete; 0/12 bosses verified**

## Implemented in this increment

- `PendulumEncounter` inherits the existing `Encounter` class and therefore uses its existing player update, movement, nail, spell, focus, health, cooldown, hitbox, animation-state, and control logic.
- Four Stag-specific patterns exist: pendulum sweep, gear moons, stamped time lanes, and clock bound.
- A 50% health phase transition changes attack counts, ordering, and bound height.
- Original assets:
  - [six-frame boss sheet](../assets/pendulum-stag-boss.svg)
  - [twelve-frame attack sheet](../assets/pendulum-stag-attacks.svg)
  - [observatory arena](../assets/pendulum-stag-arena.svg)
- All three SVG assets are embedded as data images in `inferno-ka.js`; no runtime network fetch is required by the Khan Academy bundle.
- The selector dynamically changes the encounter title and arena. The legacy fight can still be selected and started.

## Measured cloud-browser observations

| Check | Result |
|---|---|
| Stag selector availability | Enabled; title changed to `THE PENDULUM STAG` |
| Initial measured state | `{"encounter":"pendulum-stag","mode":"playing","elapsed":1.375,"hp":5,"bossHp":1200,"attack":"pendulum","stage":"active","hazards":1}` |
| Recovery measured state | `{"encounter":"pendulum-stag","mode":"playing","elapsed":2.583,"hp":5,"bossHp":1200,"attack":"pendulum","stage":"recovery","hazards":0}` |
| Idle damage, one run/position | Left-start stationary Knight was reduced from 5 masks to 3 and later 1. The run was not allowed to establish a measured death on this exact commit, so idle-death acceptance remains failed/unverified. |
| Legacy regression smoke | Returned through pause/title, selected legacy, restored the original arena/filter, and started with `encounter:"legacy"`, 5 HP, and 3000 boss HP |
| Game-origin console errors | None observed; browser-extension metadata noise excluded |

Cloud-browser wall time is not equivalent to simulation time because the preview tab throttled animation until canvas focus. All measured timings above come from the game's fixed-step state, not wall-clock waiting.

## Player baseline hash comparison

All standalone shared sources/assets still match the recorded `main` blob SHAs:

| File | Branch blob SHA | Match |
|---|---|---|
| `simulation.js` | `8e911cb916e6da0bdc63dc101ade16bc9bd3fce5` | yes |
| `knight.png` | `b8935271b3b19a9af65bc50cfceb07997b705bd3` | yes |
| `wings.png` | `e6ee3b99b66e69210a925fc2614ffb586d82e174` | yes |
| `shade-dash.png` | `b3f5ebf52c296f51b8dde4fd61b38aabacb54d4a` | yes |
| `shade-soul.png` | `0ee0ca85b5de072a4ef9fe0eb08f2ef7a2e691b7` | yes |
| `abyss-shriek.png` | `b6bb9d136b9e2e58dc0798486f473b8202f7db87` | yes |
| `descending-dark.png` | `d53467af716cea1a9cae44352f138a9f5a8e3712` | yes |

The bundled file necessarily changed to add the encounter, but the inherited player implementation was not deliberately edited. A deterministic identical-input trace comparison has not yet been completed.

## Visual review

Observed directly in rendered frames:

- The first pass failed because SVG symbol sizing enlarged/clipped the boss, the legacy canvas filter shifted brass/teal to pink/green, and wide placement could move the boss offscreen.
- Those failures were fixed and retested.
- Corrected title/recovery frames show a readable six-legged brass silhouette, teal patina shapes, white eye, visible chest weight, and unique clockface background.
- The Knight remained visually consistent with the legacy fight.
- The pendulum active frame and recovery were inspected. Gear-moon, time-lane, bound, phase-transition, death, and victory frames were not all captured and therefore do not pass visual acceptance.
- The current SVG art is deliberately geometric and original; it does not reproduce or fetch a copyrighted boss.

## Known failures / unverified requirements

- Idle death is not yet demonstrated across three positions and three seeds.
- Gear-moon, time-lane, clock-bound, and phase-two visual/mechanical coverage is incomplete.
- No normal imperfect victory replay exists.
- No legal full hitless victory replay exists.
- No nearby-timing/fairness sweep or trivial-safe-spot analysis exists.
- No deterministic identical-input player regression exists.
- Collision, damage, death, retry, victory, touch/mobile, and Khan Academy host runtime are not fully verified.
- No encounter checklist item is marked passed.

## Next step

Add deterministic seed/replay controls that do not change combat rules, complete automated state logging, tune idle lethality and escape windows, then capture and inspect every attack/phase before attempting normal and hitless replay verification.
