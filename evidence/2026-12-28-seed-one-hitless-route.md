# Pendulum Stag independent seed-one hitless route — 2026-12-28

## Scope

A beam search over ordinary Knight controls produced a separate legal replay for seed 1. No boss rule, player stat, movement, ability, damage, timing, hitbox, health, animation or equipment value was altered to generate or run it.

The route is stored as `hitlessSeed1` in `tests/stag-inputs.js` and exposed by the browser replay page. It contains 154 input transitions. Compared row-for-row with the existing seed-3471 hitless route, 41 rows are identical and **113 rows differ**.

## Programmatic verification

The exact seed-1 input stream reaches:

- mode: `won`
- tick: 2215
- Knight HP: five masks
- damage taken: 0
- boss HP: 0
- recorded hurt events: 0

The route covers phase-one pendulum and gear-moons, the generated phase transition, phase-two clock-bound and gear-moons, plus every associated anticipation/tell/active/recovery state reached before victory.

The full `node tests/stag.cjs` suite passes and now retains named results for both hitless routes, the imperfect route and the phase-coverage route in [stag-tests.json](stag-tests.json). The identical 1440-tick player trace, 540-tick ability trace, four exact collision probes, corrected 396-run timing matrix and all 12 idle-death cases remain green.

## Cloud-browser verification and visual review

The route was served from commit [b8071e8](https://github.com/tdavidsm/inferno-grimm/commit/b8071e8dc8e0409c1ded3016b4eaa2384680f8a6) in cloud Chrome and reached an actual result-modal victory at tick 2215 with five masks, zero damage and zero boss HP.

The first browser result exposed one retained hidden gear hazard in the machine-readable victory state. Although the result overlay obscured it, that stale state failed cleanup review and was not accepted.

Commit [c3febe9](https://github.com/tdavidsm/inferno-grimm/commit/c3febe910b34398f63d9c00f7015584a4e0680fb) clears Pendulum Stag hazards when victory begins and adds a direct regression assertion. The exact fixed commit was then replayed again in cloud Chrome.

- [Accepted fixed victory frame](stag/stag-hitless-browser-victory-seed-1-clean.jpg)
- final state: seed 1, mode `won`, tick 2215, five masks, zero damage, zero boss HP, **zero hazards**
- wall time: 295.24 seconds
- rendered result: “A splendid battle”, 0:13 on-stage time, 30 nail hits, zero masks healed

Visual inspection passes for result alignment, contrast and clipping. The supplied Knight remains visible behind the intentional modal blur; no generated attack artwork or collision cue remains visible as active. Browser logs contain no game-page error, only cloud-extension metadata errors.

## Limitations

This is a second distinct legal zero-damage browser victory and fixes the stale-victory-hazard defect. It remains heavily throttled: 2215 ticks over 295.24 wall seconds is 7.50 ticks per second, only 6.25% of the required 120-tick cadence. It is therefore **not normal-speed evidence**.

Two seed-specific routes also do not complete the broader timing-variation fairness matrix. Pendulum Stag and the roster remain **0/12 verified**.
