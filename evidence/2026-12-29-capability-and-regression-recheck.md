# Capability and deterministic regression recheck — 2026-12-29

## Browser capability

The cloud executor still has no runnable local Chromium binary. `/usr/bin/chromium` is an executable wrapper whose target `/usr/lib/chromium/chromium` is absent. Google Chrome, `/usr/bin/chrome`, the Codex browser path, and the Playwright cache path are also absent. The capability probe returned `runnable: null` and exited with status 2.

## Deterministic suite

The Stag suite was rerun without changing encounter code:

- 12/12 idle-death cases reached `dead`;
- hitless seed 3471: `won`, tick 2215, HP 5, damage 0, boss HP 0;
- imperfect seed 3471: `won`, tick 2263, HP 3, damage 2, boss HP 0;
- hitless seed 1: `won`, tick 2215, HP 5, damage 0, boss HP 0;
- coverage route: `dead`, tick 3368, HP 0, damage 6;
- 1,440 player ticks and 540 ability ticks;
- pendulum, gear, clock-lane, and phase-ring collision probes each report inside=2/outside=0.

## Acceptance status

This is a measured capability/regression recheck, not normal-speed browser evidence. No checklist item was upgraded and the roster remains **0/12 verified**. The next independent step is to retry the browser prerequisite before any boss 2 work.
