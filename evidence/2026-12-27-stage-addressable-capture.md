# Pendulum Stag stage-addressable capture harness

## Increment

`tests/stag.html` now accepts a semantic `captureState=phase/attack/stage` query in addition to the exact `captureTick` query. Each component may be `*`, and `captureOccurrence` selects a later entry into the same state. The harness watches the game's published canvas state, then sends a legal Escape key transition through the normal game listener when the requested rendered state appears. The test-only pause overlay is hidden after capture so the game frame remains inspectable.

Examples:

- `tests/stag.html?stagSeed=3471&captureState=1/gear-moons/tell`
- `tests/stag.html?stagSeed=3471&captureState=2/phase/phase-active`
- `tests/stag.html?stagSeed=3471&captureState=*/clock-bound/recovery`

This changes no game source, simulation, player state, boss state, input timing before the pause, health, hitboxes, damage, sprite art, or saved replay. Exact ticks remain available for boundary checks; semantic states make the complete tell/active/recovery matrix reproducible if timing changes during tuning.

## Programmatic verification

- The inline harness script parses successfully.
- `node --check inferno-ka.js` passes.
- `node tests/stag.cjs` reproduces the committed deterministic results; the only text difference remains the pre-existing trailing blank line in `evidence/stag-tests.json`.
- Recorded imperfect-route transitions confirm the harness targets correspond to real simulation states, including phase-one pendulum and gear stages, the phase transition, and phase-two clock-bound and gear stages.

The first hosted semantic smoke exposed a null-query defect: JavaScript converted a missing `captureTick` to zero and paused at the first update. The missing value is now explicitly `NaN`, leaving tick capture disabled unless the parameter is present. The failed run was not retained as evidence and did not change any checklist status.

The corrected hosted run paused the legal hitless replay at `1/gear-moons/tell` on tick 514. Visual review found that the generated Stag and arena were clean, but the tell showed no gear-specific attack art and could be confused with the pendulum crouch. That frame is a recorded failure, not a pass. The renderer now previews an animated frame from the generated gear row beside the antlers during the existing tell window. It is visual-only and does not create a hazard or change timing, collision, damage, or player state. A committed browser retest is required before accepting the cue.

## Status

This is capture infrastructure, not encounter acceptance. No visual checklist item is newly passed until each resulting frame is retained and visually reviewed. Pendulum Stag and the roster remain **0/12 verified**.
