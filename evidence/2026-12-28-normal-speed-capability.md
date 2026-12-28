# Normal-speed capability probe — 2026-12-28

## Purpose

The cadence requirement must be measured with a runnable local Chromium, not inferred from throttled hosted playback. `tests/normal-speed-capability.cjs` records candidate paths and rejects shell wrappers whose real launch target is missing.

## Fresh probe

The current cloud executor reports:

| Candidate | Result |
|---|---|
| `/usr/bin/chromium` | wrapper exists, but `/usr/lib/chromium/chromium` is absent |
| `/usr/bin/google-chrome` | absent |
| `/usr/bin/chrome` | absent |
| `/opt/codex/browsers/chromium/chrome-linux64/chrome` | absent |
| Playwright cache `/home/agent/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome` | absent |

The probe exits with status 2 and reports `runnable: null`. This is the expected honest failure state; it does not upgrade hosted throttled runs to normal-speed evidence.

## Regression retained

Immediately after the probe, `node tests/stag.cjs` passed:

- 1,440 player-regression ticks;
- 540 ability-regression ticks;
- 12 idle-death cases;
- four exact collision probes;
- hitless seed 3471 and seed 1 victories;
- imperfect seed 3471 victory;
- 21 suffix and 396 isolated pulse timing variants.

Pendulum Stag and the roster remain **0/12 verified**. The next run should retry this probe before attempting cadence, then continue hosted/browser fairness work if a real binary appears.
