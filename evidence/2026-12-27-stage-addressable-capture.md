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

The corrected hosted run paused the legal hitless replay at `1/gear-moons/tell` on tick 514. Visual review found that the generated Stag and arena were clean, but the tell showed no gear-specific attack art and could be confused with the pendulum crouch. That frame was recorded as a failure, not a pass. The renderer now previews an animated frame from the generated gear row beside the antlers during the existing tell window. It is visual-only and does not create a hazard or change timing, collision, damage, or player state.

## Fixed cue browser retest

Commit [7e5dd2c](https://github.com/tdavidsm/inferno-grimm/commit/7e5dd2c0b205cab5c62914d17353942a94607878) was served from RawGitHack in cloud Chrome. The semantic harness again paused the legal hitless replay at `1/gear-moons/tell` on tick 514 with five masks, zero damage, and 940 boss HP.

[Reviewed frame](stag/stag-gear-tell-tick-514.jpg): the animated generated gear is visible above the antlers and is distinct from both the crouched boss silhouette and the Knight's Shade Dash silhouette. The complete gear, Stag, Knight, floor and health UI are inside the frame. The teal/brass gear has adequate contrast against the dark observatory and does not imply an active collision because it remains close to the braced boss before launch. No game-page errors were logged; the only errors came from the cloud-browser extension metadata URL.

Measured wall time remained throttled at approximately 78.6 seconds for 514 ticks, so this does not satisfy normal-speed host verification. This retest passes only the phase-one gear tell frame; active, recovery, phase-two and the rest of the capture matrix remain open.

## First active gear frame and collision boundaries

Commit [a7c4902](https://github.com/tdavidsm/inferno-grimm/commit/a7c490239ec9622d04373567e5fe41514adb6cce) was served in cloud Chrome. The legal hitless replay paused at `1/gear-moons/active` on tick 582 with five masks, zero damage, and 920 boss HP.

[Reviewed active frame](stag/stag-gear-active-tick-582.jpg): the first generated gear is fully visible at the antler-side launch point established by the tell. Its luminous teal hub and brass teeth remain distinct against the boss, Knight and observatory. The 76 px rendered gear contains its 34 px collision radius with 4 px of visible margin. The projectile is not clipped and its center aligns with the simulated hazard center. Initial overlap with the antlers reads as a launch rather than a second boss part because the same gear was previewed above the antlers during the tell.

`tests/stag.cjs` now probes the exact inside/outside boundaries of all four damaging hazard families. Pendulum, gear, clock lane, and phase ring each deal two masks just inside their documented boundary and zero damage at the outside boundary. These are measured geometry checks; they do not replace the remaining browser collision and dodge tests.

## Gear recovery frame

Commit [083f749](https://github.com/tdavidsm/inferno-grimm/commit/083f749bdb51db30fd24982d5a3d684aa9f3a14b) was served in cloud Chrome with the same seed-3471 legal hitless replay. The semantic harness paused at `1/gear-moons/recovery` on tick 898 with five masks, zero damage, and 600 boss HP.

[Reviewed recovery frame](stag/stag-gear-recovery-tick-898.jpg): the generated gear hazards and their collision cues have cleared, the generated Stag has returned to its readable resting silhouette, and the unchanged Knight, floor, health UI, and arena remain inside the frame. No gear artwork lingers to imply a stale hitbox. The boss and Knight effects remain distinct against the observatory, with no visible clipping. The browser logged no game-page errors; its only errors were cloud-extension metadata messages.

Measured wall time was approximately 120.2 seconds for 898 simulation ticks in this hosted browser, so this capture does **not** demonstrate normal-speed playback. Subjectively, the recovery frame clearly communicates that the gear attack is over, but the recovery window's fairness remains unrated until normal-speed timing and nearby input variations are exercised.

Together with the retained tick-514 tell and tick-582 active frames, this completes visual review of the phase-one gear attack's tell/active/recovery set only. It does not complete the all-attacks, all-phases capture requirement.

## Phase-one clock-lane tell failure and retest

The seed-3471 hitless replay cannot reach phase-one `time-lanes`: its legal attacks reduce the Stag to the phase-change threshold immediately after the gear volley. The first hosted attempt therefore entered `phase-tell` at tick 1039 instead of the requested state and was not retained as evidence. The legal no-input replay leaves boss HP unchanged and reproducibly reaches phase-one lanes, so it was used for this visual boundary without changing game state, timing, health, or statistics.

The no-input replay first paused at `1/time-lanes/tell` on tick 946 with three masks, two damage taken, and 1200 boss HP. Visual review failed that frame because no lane-specific attack art was visible at the start of the tell; the crouched Stag alone was ambiguous with other wind-ups. A first visual-only preview using the generated lane sheet was also rejected because it read as an undersized teal glint rather than a clock tower. Neither failed frame is marked as passed.

Commit [f90e6e2](https://github.com/tdavidsm/inferno-grimm/commit/f90e6e21501b5d4897e5a8cb013ec48f4bb91f79) enlarges the more legible generated tower-warning frame beside the braced Stag during the existing tell. It does not change hazard creation, collision, damage, player state, input, or timing. `node --check inferno-ka.js` and the deterministic `tests/stag.cjs` suite still pass; the generated JSON differs from the committed log only by its pre-existing trailing blank line.

[Reviewed final lane-tell frame](stag/stag-time-lanes-tell-final-tick-948.jpg): the legal no-input replay paused at tick 948 with three masks, two damage taken, and 1200 boss HP. The generated clock tower is immediately recognizable, fully inside the camera, distinct from both silhouettes, and visibly non-colliding because it floats near the boss before the separately scheduled floor warnings spawn. Its brass/teal edges contrast against the dark observatory without covering the Knight, Stag, health UI, or floor. No game-page errors were logged; only cloud-extension metadata messages appeared.

Measured wall time was approximately 115.3 seconds for 948 simulation ticks, so this remains a throttled hosted capture and does **not** pass normal-speed verification. Subjectively, the final frame communicates the upcoming attack family, but the active lane sequence, recovery, and dodge-window fairness remain unreviewed.

## Phase-one clock-lane active and recovery

Commit [731974c](https://github.com/tdavidsm/inferno-grimm/commit/731974c6cd1db5388b63c035d7ca3e991cbd479e) was served in cloud Chrome. The legal seed-3471 no-input replay paused at `1/time-lanes/active` on tick 1068 with three masks, two damage taken, and 1200 boss HP.

[Reviewed active frame](stag/stag-time-lanes-active-tick-1068.jpg): the first generated clock tower is anchored to the floor and fully inside the camera. Its luminous base slightly exceeds the documented ±51 px collision width, giving the player visible margin rather than hiding damage beyond the artwork. The tower, Stag, Knight, floor, health UI, and observatory are distinct and unclipped.

The first recovery capture paused on tick 1284 with one mask, four damage taken, and 1200 boss HP. It failed visual review: although the final lane collision had ended, the generated shattered-tower frame remained at full brightness and still looked dangerous. That failed screenshot was not retained as passing evidence. Commit [83f416f](https://github.com/tdavidsm/inferno-grimm/commit/83f416f9a0cb1acb74c3f8c11d239ede395d1c54) reduces only the opacity of the already non-damaging generated recovery frame. Hazard lifetime, collision, damage, timing, player state, input, and sprite content are unchanged.

[Reviewed fixed recovery frame](stag/stag-time-lanes-recovery-fixed-tick-1282.jpg): the same legal replay paused at tick 1282 with one mask, four damage taken, and 1200 boss HP. The shattered tower now reads as faded aftermath: its bright active base is gone and no luminous region suggests a live hitbox, while the attack remains identifiable. No game-page errors were logged during either accepted capture; only cloud-extension metadata messages appeared.

Measured wall time was approximately 69.7 seconds for the active tick and 96.9 seconds for the fixed recovery tick. These remain throttled hosted captures and do **not** satisfy normal-speed verification. Subjectively the phase-one tell/active/recovery visual sequence is readable, but dodge fairness and phase-two lane variants remain unreviewed.

Together with the retained tick-948 tell, this completes visual review of the phase-one clock-lane tell/active/recovery set only. It does not complete the all-attacks, all-phases capture requirement.


## Phase-two clock-lane legal coverage route and visual review

Commit [00fbe68](https://github.com/tdavidsm/inferno-grimm/commit/00fbe682ecff9da31c1cbe49164c279722f92790) adds a deterministic `coverage` replay to the existing browser harness. It starts from the saved seed-3471 hitless route, stops attacking after tick 900 so the Stag remains at 600 HP, and then uses only ordinary left/right movement plus legal Shade Dash inputs. There are no stat changes, invulnerability flags, altered damage values, time-scale changes, state injection, or direct simulation calls.

Programmatic replay result: `mode=dead`, `ticks=3368`, `player HP=0`, `boss HP=600`, `damage=6`. Recorded damage events are tick 1827 (`gear-moons`, HP 3), tick 2536 (`time-lanes`, HP 1), and tick 3094 (`clock-bound`, HP 0). The route reproducibly reaches `2/time-lanes/recovery`. This is deliberately a **coverage route**, not a victory, hitless, fairness, or normal-speed claim.

The same route and seed were served from RawGitHack in cloud Chrome and paused semantically at each phase-two lane boundary:

- [Reviewed tell frame](stag/stag-phase2-time-lanes-tell-tick-2420.jpg): tick 2420, three masks, two damage taken, 600 boss HP. The generated clock-tower cue is fully visible beside the braced Stag, separated from the Knight and floor, with readable brass/teal contrast and no active floor collision implied. The phase-two observatory, boss silhouette, unchanged Knight, UI, and arena bounds are unclipped.
- [Reviewed active frame](stag/stag-phase2-time-lanes-active-tick-2548.jpg): tick 2548, one mask, four damage taken, 600 boss HP. The generated tower strike is floor-anchored and its luminous base visibly encloses the documented lane hit region. The impact, Stag and Knight remain distinguishable; the sprite is not clipped and the Knight's supplied appearance remains consistent with earlier captures.
- [Reviewed recovery frame](stag/stag-phase2-time-lanes-recovery-tick-2842.jpg): tick 2842, one mask, four damage taken, 600 boss HP. The generated shattered-tower aftermath is visibly faded and spatially separated from the player. Its active luminous base is absent, so the frame no longer suggests a live hitbox; the Stag has returned to a readable neutral silhouette.

Measured wall times were approximately 233.5 seconds to tick 2420, 221.0 seconds to tick 2548, and 255.2 seconds to tick 2842. Those rates are browser-host throttling, so these captures do **not** establish normal-speed timing. The active route takes damage during the lane sequence, so it also does not demonstrate a hitless dodge or fair nearby timing variants. Subjectively, the three retained frames communicate tell, danger and recovery clearly; difficulty remains unrated.

This completes retained visual review of phase-two `time-lanes` tell/active/recovery only. Remaining Pendulum Stag work includes other phase-two attack visual boundaries, legal normal-speed victory evidence, hitless replay validation in the actual browser, nearby timing/seed fairness trials, and the full encounter acceptance matrix.


## Phase-two clock-bound failure, generated-cue fix and visual review

The legal seed-3471 `coverage` replay was first served at `2/clock-bound/tell` from commit [d8cd8d6](https://github.com/tdavidsm/inferno-grimm/commit/d8cd8d632fba765b13a9528bccd6f5d91b53196a). [The tick-1254 frame](stag/stag-phase2-clock-bound-tell-failed-tick-1254.jpg) failed review: the crouched Stag displayed no attack-specific art and was visually indistinguishable from other wind-ups.

Commit [aa65351](https://github.com/tdavidsm/inferno-grimm/commit/aa653513a993abdcd0cebc9bf459e47435140abb) added a visual-only preview from the already image-generated landing-impact row at the committed destination. [The first tick-1257 retest](stag/stag-phase2-clock-bound-tell-small-failed-tick-1257.jpg) was also rejected because the flare was too small and faint at gameplay scale. Commit [bc48690](https://github.com/tdavidsm/inferno-grimm/commit/bc486909bf319591a7daad532e54165f2025fdbb) enlarges and brightens that same generated frame. It does not add procedural art, change the sheet, alter the Stag's simulation, or touch player source/assets. Direct source comparison confirms the `PendulumEncounter` simulation class and all code before it—including the shared Knight implementation and embedded player payload—are byte-identical to the pre-fix commit.

The final commit was served in cloud Chrome and the same legal replay was paused at all three semantic boundaries:

- [Accepted tell](stag/stag-phase2-clock-bound-tell-final-tick-1255.jpg): tick 1255, five masks, zero damage, 600 boss HP. The generated teal landing flare is visible across the arena at the committed destination while the Stag crouches on the opposite side. It is distinct from the Knight, fully inside the floor bounds, and communicates travel direction without drawing a procedural trajectory or changing collision.
- [Accepted active](stag/stag-phase2-clock-bound-active-tick-1332.jpg): tick 1332, five masks, zero damage, 600 boss HP. The generated long-leap boss pose is fully visible and aligned with the simulated contact body. The Knight overlaps the leading legs during an ordinary legal Shade Dash and takes no damage, demonstrating a real input counter at this boundary rather than invulnerability or state injection. Neither silhouette is clipped.
- [Accepted recovery](stag/stag-phase2-clock-bound-recovery-tick-1440.jpg): tick 1440, five masks, zero damage, 600 boss HP. The Stag has landed at the previewed destination, the generated impact remains contained beneath its hooves, and the Knight has a large visible escape route. The boss is back in its neutral silhouette and no cross-arena body collision remains.

Measured wall times were approximately 213.4 seconds to the accepted tell, 226.2 seconds to active, and 240.8 seconds to recovery. This host remains throttled and these captures do **not** establish normal-speed timing. They also cover one deterministic seed and boundary timing only, so nearby variations, multiple seeds and fairness remain open. Browser logs contained no game-page errors; the only messages were cloud-extension metadata errors.

Together these frames complete retained visual review of phase-two `clock-bound` tell/active/recovery only. Pendulum Stag remains unverified until every remaining phase/attack, collision flow, legal normal-speed imperfect and zero-damage victory, retry/death/victory/selector flow, multi-seed timing variation and platform regression passes.


## Phase-two gear-moons full-volley visual review

Commit [26454f4](https://github.com/tdavidsm/inferno-grimm/commit/26454f49621104d457f16cf51d769083fb572a35) was served in cloud Chrome with the deterministic legal seed-3471 `coverage` replay. No source, sprite, player, timing, collision, damage or stat changes were made in this increment.

- [Accepted tell](stag/stag-phase2-gear-moons-tell-tick-1570.jpg): tick 1570, five masks, zero damage, 600 boss HP. The animated generated gear preview is fully visible above the antlers, separated from the Knight and Stag silhouettes, and contrasts clearly against the observatory. It remains close to the braced boss before launch and does not imply a live collision.
- [Rejected early active](stag/stag-phase2-gear-moons-active-tick-1768.jpg): tick 1768, five masks, zero damage, 600 boss HP. The generated gears are aligned, unclipped and readable, but only three projectiles have launched. This frame was rejected because it does not demonstrate the phase-two six-gear pattern.
- [Accepted full active](stag/stag-phase2-gear-moons-full-active-tick-1889.jpg): exact tick 1889, three masks, two damage taken, 600 boss HP. All six generated gears are visible: two briefly overlap on the far-left converging trajectory while four remain individually separated. Every center is inside the arena, brass teeth and teal hubs retain contrast, and no artwork is clipped. One gear overlaps the Knight and corresponds to the replay's measured tick-1827 two-mask hit; this is recorded damage, not a hitless claim.
- [Accepted recovery](stag/stag-phase2-gear-moons-recovery-tick-1926.jpg): tick 1926, three masks, two damage taken, 600 boss HP. All six projectile sprites and collision cues have cleared. The Stag returns to its neutral generated silhouette, the supplied Knight remains visually consistent, and the arena floor and health UI are unobstructed.

Measured wall times were approximately 184.5 seconds to tell, 228.2 seconds to the exact full-volley tick, and 227.9 seconds to recovery. Hosted playback remains throttled, so these frames do **not** establish normal-speed timing. The accepted active route takes damage and only one seed is reviewed, so hitless counterplay, nearby timing variation, multi-seed fairness and safe-spot analysis remain open. Browser logs contained no game-page errors; only cloud-extension metadata errors were present.

This completes retained tell/full-active/recovery visual review for phase-two `gear-moons` only. It does not complete the Pendulum Stag encounter checklist.


## Phase-two pendulum visual review

Commit [01e5c05](https://github.com/tdavidsm/inferno-grimm/commit/01e5c05bf389427129ff70617422e4c1316fb5f9) was served in cloud Chrome using the deterministic legal seed-3471 `coverage` replay. No source, sheet, player, timing, collision, damage or stat changes were made.

- [Accepted tell](stag/stag-phase2-pendulum-tell-tick-2038.jpg): tick 2038, three masks, two prior damage taken, 600 boss HP. The generated multi-frame compass weight is fully inside the arena and connected to the braced Stag. Its brass/teal silhouette is distinct from the supplied Knight and dark observatory. The dashed ellipse is a supplemental path guide; it does not replace the generated animated hazard, create collision, or change timing.
- [Accepted active](stag/stag-phase2-pendulum-active-tick-2270.jpg): tick 2270, three masks, two prior damage taken, 600 boss HP. The generated weight is at the right-hand swing boundary near the Knight, with its rendered center aligned to the simulated hazard and all artwork unclipped. The route retains three masks, so this boundary records a legal dodge rather than invulnerability or injected state.
- [Accepted recovery](stag/stag-phase2-pendulum-recovery-tick-2329.jpg): exact tick 2329, three masks, two prior damage taken, 600 boss HP. The pendulum weight, chain and path guide have all cleared. The Stag returns to its neutral generated silhouette and the unchanged Knight has a wide visible escape route. No stale artwork implies a live hitbox.

Player health and damage remain unchanged across all three boundaries; the only recorded damage occurred earlier during the phase-two gear volley. The existing exact inside/outside pendulum boundary probe remains the programmatic collision evidence.

Measured wall times were approximately 234.1 seconds to tell, 272.4 seconds to the retained active frame, and 258.8 seconds to recovery. Hosted playback remains throttled, so these captures do **not** establish normal-speed timing. One deterministic route without pendulum damage does not establish nearby timing tolerance, multi-seed fairness, or absence of safe spots. Browser logs contained no game-page errors; only cloud-extension metadata errors were present.

This completes retained tell/active/recovery visual review for phase-two `pendulum` only. Pendulum Stag still requires the phase-change visual set and the remaining full encounter acceptance work.


## Phase-change visual review

Commit [c22b42b](https://github.com/tdavidsm/inferno-grimm/commit/c22b42b9c6b4adfaa30d5d40ca2eea3921aa7f28) was served in cloud Chrome using the deterministic legal seed-3471 `coverage` replay. No source, sheet, player, timing, collision, damage or stat changes were made.

- [Accepted tell](stag/stag-phase-change-tell-tick-958.jpg): exact tick 958, five masks, 600 boss HP. The generated raised Stag pose and teal antler flame clearly signal the transition against the dark observatory. The unchanged supplied Knight is fully visible beside the boss, with no overlap or clipping. At this entry boundary the expanding dial has radius zero by design, so no live damage band is implied.
- [Accepted active](stag/stag-phase-change-active-tick-1040.jpg): exact tick 1040, five masks, 600 boss HP. The original generated transparent dial sheet supplies the large teal/brass clock pulse. It remains centered on the Stag; its frame, spokes and two thin supplemental outlines make the exact 48-pixel collision band readable. The dial intentionally extends past the floor edge as a world-space ring, while the boss, Knight, arena and health UI remain legible.
- [Accepted recovery](stag/stag-phase-change-recovery-tick-1130.jpg): exact tick 1130, five masks, 600 boss HP. The phase dial and collision outlines have cleared completely. The Stag returns to its neutral generated silhouette, the unchanged Knight remains visually consistent, and no stale artwork suggests a live hitbox.

Player health stayed at five masks at all three retained boundaries, and the replay status recorded no intervening damage. The previously retained exact inside/outside `phase-ring` boundary probe remains the programmatic collision evidence.

Measured wall times were approximately 148.0 seconds to tell, 163.8 seconds to active, and 164.9 seconds to recovery. Hosted playback remained heavily throttled, so these captures do **not** establish normal-speed timing. One deterministic no-damage transition does not establish nearby timing tolerance, multi-seed fairness, absence of safe spots, or a legal victory. Browser logs contained no game-page errors; only cloud-extension metadata errors were observed.

This completes the retained tell/active/recovery visual matrix for the Pendulum Stag's attacks and phase transition. It does not complete the encounter acceptance checklist: normal-speed browser play, legal imperfect and zero-damage victories, multi-seed/timing-variation fairness, death/retry/victory flows, and final full-regression/uniqueness review remain open.

## Status

This is capture infrastructure, not encounter acceptance. No visual checklist item is newly passed until each resulting frame is retained and visually reviewed. Pendulum Stag and the roster remain **0/12 verified**.
