# Pendulum Stag hosted idle death and retry — 2026-12-28

## Scope

The actual game at commit [8bc88b0](https://github.com/tdavidsm/inferno-grimm/commit/8bc88b0b8ae75c6919e5000f2d355dd600fc3de4) was served through RawGitHack and played in cloud Chrome. The existing `idle` route supplies no Knight movement, jump, attack, spell, focus or dash input.

This increment also expands `tests/stag-browser.cjs` so the cadence gate:

- accepts an explicit `CHROMIUM_PATH` when a cloud executor supplies a system browser;
- runs the independent seed-1 hitless route in addition to the seed-3471 hitless and imperfect routes;
- preserves the existing wall-clock 90–110% cadence assertion, retry check and legacy-selector check.

The browser script passes syntax validation. Its normal-speed launch remains blocked by the executor capability described below.

## Programmatic regression

The unchanged full simulation suite passes:

- 1,440 identical player-regression ticks;
- 540 ability-regression ticks;
- all four exact hazard collision probes;
- all 12 idle-death cases across the retained seed/starting-position matrix;
- seed-3471 hitless victory at tick 2215 with five masks and zero damage;
- seed-1 hitless victory at tick 2215 with five masks and zero damage;
- seed-3471 imperfect victory at tick 2263 with three masks and two damage;
- 21 suffix-variation and 396 isolated-pulse runs retained without falsely upgrading fairness.

## Hosted browser measurement

The no-input replay reached the real death result modal with this exact machine-readable state:

- seed: 3471
- mode: `dead`
- tick: 1900
- phase: 1
- attack/stage: `clock-bound / active`
- Knight HP: 0
- damage taken: 6
- boss HP: 1200
- retained encounter hazards: 0
- in-game elapsed time: 12.617 seconds
- sampled host wall time: 177.25 seconds

[Reviewed idle-death frame](stag/stag-idle-death-seed-3471.jpg)

The result panel reads “The battle goes on”, shows 0:12 on stage, zero nail hits and zero masks healed, and exposes working “Battle Again” and “Return to title” controls.

## Visual review

The retained frame was inspected directly.

- Death title, subtitle, three result counters and both continuation controls remain centered, aligned and unclipped.
- Cream text and the purple retry control maintain readable contrast over the intentionally darkened observatory.
- The unchanged Knight is visible behind the modal treatment at lower left.
- No generated attack artwork or stale collision cue remains visibly active; the machine state independently reports zero hazards.
- The top harness status agrees with the machine state: idle, dead, tick 1900, damage 6 and boss HP 1200.
- Browser console errors were limited to cloud-extension metadata messages from a `chrome-extension://` URL; no game-page error appeared.

## Retry verification

Activating “Battle Again” produced a fresh Pendulum Stag intro at tick 16 with:

- seed 3471
- HP 5
- damage 0
- boss HP 1200
- phase 1
- attack/stage `idle / idle`
- hazards 0

This passes the hosted death-to-retry state-reset check for this route.

## Normal-speed blocker

A fresh executor check exposed `/usr/bin/chromium`, so the cadence harness was attempted with that explicit path. The launcher is only a wrapper and exits because `/usr/lib/chromium/chromium` does not exist. Playwright therefore cannot start a local browser; previous direct browser downloads remain blocked by HTTP 403 from the CDN.

The hosted death took 177.25 wall seconds for 1900 ticks, about 10.72 ticks per second or 8.94% of the required 120-tick cadence. This is valid hosted death/retry evidence, but not normal-speed evidence.

Pendulum Stag and the roster remain **0/12 verified**. Browser death coverage still needs the remaining seeds/positions and normal speed; fairness, mobile/touch, Khan Academy and final uniqueness review also remain open.
