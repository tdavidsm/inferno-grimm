# Pendulum Stag imperfect browser victory — 2026-12-28

## Scope

The existing legal `imperfect` replay for seed 3471 was run against the actual hosted game from commit [e17099e](https://github.com/tdavidsm/inferno-grimm/commit/e17099e28fa7c45a9d0624599e7f359d1cff8db6) in cloud Chrome. The replay uses only ordinary Knight key inputs at the game's configured simulation timing. No player stat, movement, ability, damage, hitbox, health, control, animation, equipment, boss rule or invulnerability value was changed.

This run verifies the saved imperfect route in a real browser. It does **not** claim normal-speed acceptance because the cloud host throttled the page.

## Measured result

The browser harness reported:

- seed: 3471
- mode: `won`
- final tick: 2263
- Knight HP: 3 masks
- damage taken: 2
- boss HP: 0
- retained encounter hazards: 0
- final attack state: `gear-moons / active`
- rendered result: “A splendid battle”, 0:13 on-stage time, 30 nail hits, 0 masks healed

The matching deterministic simulation records exactly one hurt event: pendulum contact at tick 150, reducing the Knight from five masks to three. The later browser status remained at three masks and two damage through phases one and two and into victory.

[Retained victory frame](stag/stag-imperfect-browser-victory-seed-3471.jpg)

## Visual review

The retained rendered frame was inspected, not merely captured.

- The victory panel is centered and fully inside the game viewport; title, summary counters and retry controls are not clipped.
- The cream result text and purple retry control remain legible against the intentionally darkened observatory.
- The unchanged supplied Knight is still visible at the lower left behind the modal treatment.
- No generated attack artwork, active collision cue or stale hazard remains visibly active at victory; the machine-readable hazard count is also zero.
- The browser status line independently exposes the winning route, tick 2263, HP 3 and damage 2.
- Browser console errors were limited to cloud-browser extension metadata messages from a `chrome-extension://` URL; no game-page error was logged.

## Cadence limitation and retry

The retained status was sampled at 298.26 wall seconds after the route had frozen at tick 2263. That is at most 7.59 simulation ticks per wall second, about 6.32% of the required 120-tick cadence. This result is therefore evidence of the legal imperfect victory path and rendered death-free completion only, **not** a normal-speed win.

A fresh local capability check found no Chromium binary. `npx playwright install chromium` retried the browser download five times and every request to Playwright's CDN returned HTTP 403 “Site Unavailable”. The normal-speed cadence gate could not run in this cloud executor.

Pendulum Stag and the roster remain **0/12 verified**. Normal-speed imperfect and hitless victories, robust timing-variation fairness, broader browser collision/death/retry coverage, mobile/touch, Khan Academy and final uniqueness review remain open.
