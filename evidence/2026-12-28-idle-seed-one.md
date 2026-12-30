# Pendulum Stag seed-one hosted idle death — 2026-12-28

## Scope

The replay page now exposes a distinct `idleSeed1` control that preserves `stagSeed=1` instead of redirecting to the canonical seed-3471 idle route. The game was served from commit [91e7a99](https://github.com/tdavidsm/inferno-grimm/commit/91e7a99646293be172fb470204db9a4aa7d053ed) in cloud Chrome and started after selecting Pendulum Stag from the preserved selector.

No Knight input was supplied: no movement, jump, attack, spell, focus, dash or heal events were dispatched.

## Measured browser result

The machine-readable state at the death result was:

- seed: 1
- mode: `dead`
- tick: 1900
- phase: 1
- attack/stage: `clock-bound / active`
- Knight HP: 0
- damage: 6
- boss HP: 1200
- retained hazards: 0
- in-game elapsed: 12.617 seconds
- sampled wall time: about 186 seconds

[Reviewed seed-one death frame](stag/stag-idle-death-seed-1.jpg)

The rendered result says “The battle goes on”, shows 0:12 on stage, zero nail hits and zero masks healed, and presents the working retry control.

## Visual review

The captured frame was inspected directly:

- title, subtitle, counters and retry/return controls are centered and unclipped;
- cream result typography and purple retry control retain contrast against the darkened observatory;
- the unchanged Knight remains visible behind the modal treatment;
- no generated attack art or stale hazard remains active, consistent with the zero-hazard machine state;
- the harness row exposes `idleSeed1` and its active result.

Console output again contained only cloud-extension metadata errors from a `chrome-extension://` source; no game-page error appeared.

## Interpretation

This is the second independently observed hosted idle death (seed 1 after seed 3471), complementing the existing 12-case programmatic idle matrix. The run took roughly 186 wall seconds for 1900 simulation ticks, around 10.2 ticks per second, about 8.5% of the required 120-tick cadence. It therefore demonstrates the distinct seed-one death behavior but does not pass the normal-speed requirement.

Pendulum Stag and the roster remain **0/12 verified**. Normal-speed execution, broader browser position/seed matrix, timing fairness, mobile/touch, Khan Academy and final uniqueness review remain open.
