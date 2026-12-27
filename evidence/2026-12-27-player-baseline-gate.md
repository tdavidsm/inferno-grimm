# Immutable Knight baseline gate

Branch inspected: `codex/boss-roster` at [9878dd2](https://github.com/tdavidsm/inferno-grimm/commit/9878dd200856bbeec1cb02c6cd0cb01d78205146)

## Measured source and asset identity

The connected repository returned the following Git blob SHAs for the development branch. Every value exactly matches the baseline recorded from `main` in `ROADMAP.md`.

| File | Expected main blob | Development-branch blob | Result |
|---|---|---|---|
| `simulation.js` | `8e911cb916e6da0bdc63dc101ade16bc9bd3fce5` | `8e911cb916e6da0bdc63dc101ade16bc9bd3fce5` | Pass |
| `knight.png` | `b8935271b3b19a9af65bc50cfceb07997b705bd3` | `b8935271b3b19a9af65bc50cfceb07997b705bd3` | Pass |
| `wings.png` | `e6ee3b99b66e69210a925fc2614ffb586d82e174` | `e6ee3b99b66e69210a925fc2614ffb586d82e174` | Pass |
| `shade-dash.png` | `b3f5ebf52c296f51b8dde4fd61b38aabacb54d4a` | `b3f5ebf52c296f51b8dde4fd61b38aabacb54d4a` | Pass |
| `shade-soul.png` | `0ee0ca85b5de072a4ef9fe0eb08f2ef7a2e691b7` | `0ee0ca85b5de072a4ef9fe0eb08f2ef7a2e691b7` | Pass |
| `abyss-shriek.png` | `b6bb9d136b9e2e58dc0798486f473b8202f7db87` | `b6bb9d136b9e2e58dc0798486f473b8202f7db87` | Pass |
| `descending-dark.png` | `d53467af716cea1a9cae44352f138a9f5a8e3712` | `d53467af716cea1a9cae44352f138a9f5a8e3712` | Pass |

`tests/player-baseline.cjs` makes these identities an executable gate. It computes Git's SHA-1 blob framing (`blob <length>\0<bytes>`) rather than an ordinary file digest, so its results can be compared directly with repository blob IDs. Any missing or changed player file fails the test.

## Shared implementation and identical inputs

Pendulum Stag subclasses the unchanged shared `Encounter`. Its class does not replace player movement, abilities, damage, timing, hitboxes, health, controls, animations, or equipment. `tests/stag.cjs` additionally checks reference identity for the inherited player methods and compares state on every tick:

- 1,440 movement/combat-input ticks: player state and nail box identical to legacy.
- 540 ability ticks from identical earned resources: player, spells, effects, trails, statistics, events, and RNG identical to legacy.
- The ability trace exercises Shade Soul, Abyss Shriek, Descending Dark, and Focus healing. The movement trace exercises walking, jumping, double-jump timing, nail attacks, directional attacks, dash, and Shade Dash cooldown behavior.

Both scripts passed their applicable cloud checks. The hash gate was also independently checked against the connected branch's repository blob metadata because this run's pruned scratch checkout does not contain the large supplied PNG files.

## Post-commit browser smoke

Commit [7a8f30d](https://github.com/tdavidsm/inferno-grimm/commit/7a8f30d3293e9552e81e54b3d49a672c10ca5f88) was served from RawGitHack in cloud Chrome. The saved imperfect legal-input replay selected Pendulum Stag and reached the exact-frame pause at tick 102 (`pendulum / tell`) with five masks, zero damage, and 1,200 boss HP. Visual inspection confirmed the unchanged Knight sprite, generated Stag, full generated compass weight, tether, dotted trajectory, observatory, floor, and health UI rendered without clipping. No game-page errors were logged; the only errors came from the cloud-browser extension's metadata URL.

## Scope

This evidence passes Pendulum Stag's player-hash and identical-input requirement. It does not pass the encounter as a whole. Browser-host, complete attack-stage capture, collision, timing, touch, Khan Academy, and final roster checks remain open, so the verified roster count stays **0/12**.
