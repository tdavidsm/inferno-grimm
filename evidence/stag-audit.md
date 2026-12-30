# Pendulum Stag • generated art and replay audit

The [six poses](../assets/pendulum-stag-boss.webp), [twenty effects](../assets/pendulum-stag-attacks.webp) and [observatory](../assets/pendulum-stag-arena.webp) were made with Image Generation. WebP copies are embedded in inferno-ka.js. No Knight artwork was supplied to the generator. The existing Knight uses the shared game code and assets.

I reviewed both sheets on a dark matte. Standing, braced, extended, trotting, tucked and rearing poses have different hoof baselines. The renderer uses individual crop rectangles and anchors. Attack rows show four compass bob orientations, four saw gear orientations, a rune growing into a tower and shattering, a short landing burst and an expanding dial breaking apart. The landing sparks are cosmetic. The ring is dangerous from 0.7 s. The dotted sweep guide and tether supplement the animated weight.

## Measurements

Run `node tests/stag.cjs` from the repository root. [Results](stag-tests.json) and [saved inputs with expected outcomes](../tests/stag-inputs.js) include seed and tick data. Serve the repository and open `tests/stag.html?stagSeed=3471`, then choose a replay at the title. The harness sends keyboard transitions before each 120 Hz simulation step through the game's normal input listeners. No combat state edits, invulnerability or speed controls are used in the winning runs. The sequences were found by automated search.

- All 12 no-input trials ended in death after 1,434–4,726 updates. Starting x was set once per trial at 81.6, 330, 768 or 1454.4. Seeds were 1, 3471 and 3542148703. Restart restored both health pools and emptied hazards.
- The simulation matched the two saved outcomes on the generated-art build. The imperfect route took two damage at tick 150. The hitless route took zero. Both finish before time lanes so coverage is incomplete.
- Shifting all changes after tick 100 by −5, −2, −1, 0, 1, 2 or 5 ticks across three seeds produced 3 hitless wins and 18 deaths. Seed 3471 won at 0 and +1, seed 3542148703 only at 0. This measures sensitivity of a fixed route. Individual dodge windows, adaptive play and subjective difficulty remain unassessed.
- The isolated player comparison suppressed boss interaction only in that fixture. Eight inherited method references, player state and nail boxes matched across 1,440 ticks. Further coverage needed for healing, spells and animation. The bundled simulation matched the main version during the initial audit. [Baseline blob matches](stag-baseline.json) include player art and shared source.

## Browser observations before the art replacement

[Build 40d0cc5](https://github.com/tdavidsm/inferno-grimm/commit/40d0cc52f7b4e27a1e208e9c43b54afea508ddb1) ran in cloud Chrome. Both results matched the simulation. [Hitless](stag/stag-2-gear-moons-active-2215.jpg) ended at tick 2215 with five masks in 153.35 wall seconds. I returned to title and ran [imperfect](stag/stag-2-gear-moons-active-2263.jpg) to tick 2263 with three masks in 212.73 wall seconds. The host was far below real time. Keep normal-speed verification open.

I inspected the [old combat samples](stag/). The dim pendulum guide became a bright weight and disappeared in recovery. The phase ring extended offscreen. The leap cleared the Knight with visible headroom. A gear was partly obscured at launch in both phases, so gears now draw over the body. Filenames reflect state just before capture. The text overlay can lag one update batch, especially at transitions. These frames do not certify the new sheets.

## Generated art retest

[Build 4118659](https://github.com/tdavidsm/inferno-grimm/commit/4118659b97eaea26333d5ac98294b0592726d008) in cloud Chrome, seed 3471. All atlas captures below were visually inspected. Names beginning with stag-atlas identify the new artwork.

| Run | Final tick | Remaining masks | Damage | Wall seconds |
| --- | ---: | ---: | ---: | ---: |
| [Hitless](stag/stag-atlas-2-gear-moons-active-2215.jpg) | 2215 | 5 | 0 | 23.59 |
| Hitless repeat without intermediate screenshots | 2215 | 5 | 0 | 24.08 |
| [Imperfect](stag/stag-atlas-2-gear-moons-active-2263.jpg) | 2263 | 3 | 2 | 25.12 |
| [Idle](stag/stag-atlas-1-clock-bound-active-1900.jpg) | 1900 | 0 | 6 | 20.03 |

The standard game loop ran without speed changes. The ideal time for 2215 ticks at 120 Hz is 18.46 seconds. Cloud delivery fell short, so real-time verification stays open. Battle Again restored five masks, 1200 boss health and zero hazards at tick 24. Escape paused at tick 103. Returning to title allowed a fresh run. The test overlay retained the last result on manual retry. Use the canvas data-state for retry measurements.

- [Resting pose](stag/stag-atlas-1-stag-recovery-recovery-482.jpg) and mirrored recovery show clean hoof placement on the walkway with readable player separation. The intro descends above the floor.
- [Warning](stag/stag-atlas-1-pendulum-tell-104.jpg) shows the dotted arc, but the weight is partly off the right edge and the tether starts above the crouched dial. [Active swing](stag/stag-atlas-1-pendulum-active-216.jpg) is bright and centered on the standing dial.
- [Gear volley](stag/stag-atlas-2-gear-moons-active-1824.jpg) shows three distinct blades against dark blue. Two blades overlap at the left of the phase-one sample. Recheck the exact spawn moment.
- [Clock towers](stag/stag-atlas-1-time-lanes-active-1078.jpg) show a small rune under the Knight while the adjacent tower is extended. The rearing antlers are distinct. [Leap](stag/stag-atlas-2-clock-bound-active-1365.jpg) and [landing](stag/stag-atlas-2-clock-bound-recovery-1492.jpg) show full legs and a ground-aligned burst.
- [Phase dial](stag/stag-atlas-2-phase-phase-active-1050.jpg) looks soft and wide when enlarged. Its hour marks reach inward beyond the damaging band. Refine the rim and the warning before accepting either. Collect missing tell, active and recovery samples across both phases, verify hitbox alignment and test the hosted Khan Academy version. Roster comparison and final regression remain open.
