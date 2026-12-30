# Pendulum Stag browser victory and cadence gate — 2026-12-28

## Scope

Commit [18bde06](https://github.com/tdavidsm/inferno-grimm/commit/18bde06835525cd1d527de7ca7b6b2afce8f7ccf) was served unchanged in cloud Chrome. The legal replay inputs in `tests/stag-inputs.js` were dispatched only as ordinary keydown/keyup events; no stats, timing, collision, health, invulnerability or game state was overridden.

## Measured browser result

- [Zero-damage victory frame](stag/stag-hitless-browser-victory-seed-3471.jpg): seed 3471 reached `mode=won` at exact tick 2215 with five masks, zero damage and zero boss HP.
- The rendered result modal reports a completed battle, 0:13 on-stage time, 30 nail hits and zero masks healed. The modal is aligned and legible; the unchanged Knight remains visible behind the blur and no stale hazard art is presented as active.
- The replay harness measured **298.23 wall seconds** to the result. That is 7.43 simulation ticks per wall second, or 6.19% of the required 120-tick cadence. This is a valid legal browser victory, but **not** normal-speed evidence.
- Clicking **BATTLE AGAIN** produced a fresh retry state at tick 6: five masks, 1200 boss HP, zero damage and zero hazards. Pause and return-to-title worked.
- Selecting `legacy` after returning to title left the start button enabled and restored the exact summary “The original fight, preserved unchanged.”

Browser logs contained no game-page exception. Cloud-extension metadata messages are excluded from the game log.

## Programmatic regression recheck

`node tests/stag.cjs` passed against the branch source:

- identical shared-player movement trace: 1440 ticks;
- identical legal ability trace: Shade Soul, Descending Dark, Abyss Shriek and Focus;
- exact inside/outside collision probes pass for pendulum, gear, lane and phase ring;
- all 12 idle cases die across three seeds and four starting positions;
- nominal seed-3471 and seed-3542148703 routes win hitless at tick 2215.

The original timing-shift matrix was later found to be invalid at its tick-100 cutoff: the -5 case moved the tick-101 row onto the existing tick-96 row, violating the replay runner’s strictly ordered one-row-per-tick contract. [The corrected audit](2026-12-28-timing-variation-audit.md) replaces it with asserted order-preserving suffix shifts and individual legal input-pulse shifts. Its retained measurements supersede the earlier brittleness counts; fairness remains open.

## Normal-speed gate and blocker

`tests/stag-browser.cjs` adds a reusable Chromium gate that:

1. runs both the hitless and imperfect legal replays;
2. checks exact victory tick, masks, damage and boss HP;
3. requires wall-clock cadence within ±10% of normal speed;
4. saves victory frames;
5. verifies retry state and preserved legacy selection.

The default cloud executor exposes Playwright but has no installed browser binary. `/usr/bin/chromium` points to missing `/usr/lib/chromium/chromium`; Playwright's bundled executable is absent. A standard `npx playwright install chromium` attempt failed because the browser CDN returned HTTP 403 and connection resets. The harness therefore remains ready but could not execute here.

## Acceptance status

This run adds a real legal zero-damage browser victory, victory/retry/return flow evidence, and a normal-speed enforcement harness. It does **not** satisfy normal-speed play, the imperfect browser victory, timing/seed fairness, or full encounter acceptance. Pendulum Stag and the roster remain **0/12 verified**.
