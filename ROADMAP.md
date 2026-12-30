# Boss Roster Development Roadmap

This branch expands the original Inferno King Grimm fight with 12 new, original encounters. The shipped fight remains available as **Legacy: Inferno King Grimm** and is not counted toward the 12.

## Immutable player baseline

Every arena must instantiate the existing `Encounter` player implementation and use the existing player assets without modification or per-boss overrides.

| Baseline item | Source on `main` | Git blob SHA |
|---|---|---|
| Shared combat/player model | `simulation.js` | `8e911cb916e6da0bdc63dc101ade16bc9bd3fce5` |
| Khan Academy bundled combat/player model | `inferno-ka.js` | `4de81d90a456cba114845a9c12db086cfadf3fc0` |
| Knight sprite sheet | `knight.png` | `b8935271b3b19a9af65bc50cfceb07997b705bd3` |
| Wings sprite sheet | `wings.png` | `e6ee3b99b66e69210a925fc2614ffb586d82e174` |
| Shade dash sprite sheet | `shade-dash.png` | `b3f5ebf52c296f51b8dde4fd61b38aabacb54d4a` |
| Shade Soul sprite sheet | `shade-soul.png` | `0ee0ca85b5de072a4ef9fe0eb08f2ef7a2e691b7` |
| Abyss Shriek sprite sheet | `abyss-shriek.png` | `b6bb9d136b9e2e58dc0798486f473b8202f7db87` |
| Descending Dark sprite sheet | `descending-dark.png` | `d53467af716cea1a9cae44352f138a9f5a8e3712` |

The bundle hash identifies the original extraction source. Compare its simulation module byte for byte, since the enclosing file also contains new encounters. Before an encounter can pass, CI/test evidence must show the standalone hashes still match and the same timestamped legal input trace produces the same player positions, states, damage, cooldowns, attacks, spells, healing, and animation states in the legacy arena and the new arena when boss/hazard contact is disabled for the regression fixture.

## Twelve-design comparison

| # | Encounter | Silhouette and palette | Unique arena | Movement | Attacks and original attack art | Phase change | Intended counterplay |
|---:|---|---|---|---|---|---|---|
| 1 | **The Pendulum Stag** | Brass stag with a clockwork torso and luminous antlers | Moonlit observatory | Cross-stage leaps and braced volleys | Compass pendulum, gear saws, clock towers and landing sparks | Expanding dial, higher jumps, reverse lane order and longer volleys | Cross the sweep high, bait the gears and step off the runes |
| 2 | **Vellum Leviathan** | Long folded-paper serpent with calligraphy fins; ivory, ink black, vermilion seals | Flooded archive with floating folio platforms and ink tide | Swims through floor and walls, folding into angular turns | Ink brush cuts, seal mines, page-fan gusts; bespoke brush/seal/page sheets | Unfurls into a broad kite form and raises the ink tide | Follow drying brush gaps; pogo seals to clear the rising tide |
| 3 | **The Tidal Bellmaker** | Squat four-armed bronze diver carrying hollow bells; oxidized cyan and coral | Submerged belfry represented by parallax caustics and hanging bells | Heavy hops plus tether swings between bells | Concentric pressure rings, falling clappers, undertow ribbons; unique ring/clapper/current sheets | Breaks the central bell, releasing alternating low/high water pulses | Jump low rings, stand under high rings, use undertow direction to reach safe bell shadows |
| 4 | **Rootbound Cartographer** | Tall wooden tripod creature drawing with a luminous root-compass; moss, amber, charcoal | Living map whose pathways grow across a dark forest floor | Plants one leg, rotates around it, then relocates along drawn paths | Root routes, compass arcs, collapsing map tiles; distinct roots/compass/tile sheets | The completed map folds into walls and the compass becomes a chasing hazard | Watch route ink before roots erupt; cut glowing map knots to reopen escape routes |
| 5 | **Prism Regent** | Floating asymmetric crystal crown around an empty core; spectral cyan/magenta/gold | Black mirror chamber with refracted background bands | Teleports only along visible beams, then drifts while shattered | Splitting ray, color prisms, shard rain with refracted trajectories; unique ray/prism/shard sheets | Shatters into three orbiting crown fragments with intersecting but timed beams | Stand in unlit color bands, break one prism to rotate the safe wedge, dash the beam crossing |
| 6 | **Ashen Marionettist** | Long-limbed charcoal puppet suspended from a giant hand-shaped rig; gray, ember orange, bone white | Burned opera fly-tower with descending scenery flats | Limbs pulled independently; body swings and drops when strings slacken | String grids, hooked hands, burning scenery drops; separate strings/hooks/flats sheets | Strings burn away one by one; puppet becomes faster but loses attack reach | Track highlighted pulleys, cut taut attack strings, punish uncontrolled landings |
| 7 | **Stormglass Koi** | Huge airborne fish with transparent fins and a thundercloud visible inside; cobalt, silver, violet | Rooftop rain garden with reflective pools and lightning rods | Swims through air in figure-eights and dives into pools | Charged raindrops, fin crescents, rod-to-rod lightning; unique rain/fin/lightning sheets | Glass body fractures, leaking a mobile cloud that electrifies pools | Use rod flashes to predict routes, remain on dry strips, dash under the dive and punish the tail |
| 8 | **The Inkless Archivist** | Wheel-bodied librarian automaton with six empty frames; sepia, mint flame, red wax | Infinite shelving tunnel with sliding ladders and blank portrait portals | Rolls, braces, and swaps position through frames | Erasure cones, indexing cards, shelf avalanches; distinct eraser/card/shelf sheets | Fills frames with recorded echoes of the player's recent movement | Break line of sight behind ladders; deliberately record a safe, simple echo before phase two |
| 9 | **Lunar Foundry** | Walking crescent furnace on three piston legs; moon-silver, furnace red, blue slag | Low-gravity forge over a crater with moving conveyor anvils | Slow piston steps, recoil hops after forging projectiles | Molten crescents, anvil launches, cooling-slag platforms; unique molten/anvil/slag sheets | Furnace door opens; gravity pulses alternate while the core is exposed | Use cooled slag as temporary cover, move with gravity tell, strike during venting recovery |
| 10 | **Sable Astrolabe** | Interlocking black rings surrounding a bright eye-star; indigo, sand gold, white | Desert planetarium with dune silhouettes and a star grid | Rings orbit independently while the core follows fixed constellations | Orbiting ring gates, falling star needles, sweeping constellation lines; unique rings/stars/line sheets | Arena star map rotates 90° and ring gates reverse depth order | Align with announced constellation gaps, hop needles, shade-dash the one unavoidable-looking crossing |
| 11 | **Bloom Engine** | Low quadruped greenhouse machine crowned with oversized mechanical flowers; jade, rose, cream | Overgrown glasshouse with condensation and opening roof panels | Scuttles, burrows in soil beds, blooms stationary to attack | Seed ricochets, vine helixes, sunlight columns; separate seed/vine/sun sheets | Night shutters close; flowers become bioluminescent and seed paths invert | Read petal color for bounce count, cut vine tips, move between narrowing light columns |
| 12 | **The Hollow Meteorologist** | Cloaked tripod weather instrument with vane arms and a storm orb head; slate, chartreuse, ice blue | Torn weather station above layered moving cloud decks | Plants against wind, glides with gusts, vanishes inside cloud banks | Wind-front walls, hail tessellations, pressure-eye vortices; unique wind/hail/vortex sheets | Instrument breaks and the storm orb controls opposing winds on upper/lower arena halves | Follow pennant tells, use gusts for long jumps, circle vortices and punish the calm eye |

## Global acceptance rules

Use Image Generation for all new boss and attack sprite sheets, including every hazard and phase effect. Commit the transparent multi-frame sheets and verify their use and alignment in the browser. Apply this to earlier work as well.

- [ ] Legacy fight remains selectable and functionally unchanged.
- [ ] Selector works with mouse, keyboard, touch, browser entry point, and Khan Academy bundle.
- [ ] No new boss uses copyrighted character or attack art; all new sheets are original.
- [ ] Each boss and each animated attack uses its own multi-frame sprite sheet in game.
- [ ] Side-by-side contact sheet shows no recolor/reskin, repeated attack asset, silhouette collision, or background reuse.
- [ ] Shared player code and supplied player asset hashes match the baseline table.
- [ ] Identical-input regression passes in all 12 arenas.
- [ ] Final full-roster browser regression passes without console errors.

## Per-boss verification checklist

Nothing below is passed until evidence is linked. “Measured” entries require machine-readable logs; difficulty comments are explicitly subjective.

### 1. The Pendulum Stag

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [x] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [x] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [x] Player asset hashes and identical-input baseline regression pass — [hash gate and trace evidence](evidence/2026-12-27-player-baseline-gate.md)
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [Stage-addressable capture and fixed gear-tell review](evidence/2026-12-27-stage-addressable-capture.md) · [Exact-frame review and expanded player regression](evidence/2026-12-27-stag-capture-and-player-regression.md) · [Generated-art review, inputs, measurements and known issues](evidence/stag-audit.md) · [Frames](evidence/stag/) · [Test log](evidence/stag-tests.json) · [implementation pass 1](evidence/2026-12-26-pendulum-stag-pass-1.md)
- [ ] Measured result: both routes won in Chrome, idle died and retry reset health. Wall timing and full visual coverage remain open
- [ ] Subjective difficulty judgment: unrated until complete legal-input replays

### 2. Vellum Leviathan

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 3. The Tidal Bellmaker

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 4. Rootbound Cartographer

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 5. Prism Regent

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 6. Ashen Marionettist

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 7. Stormglass Koi

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 8. The Inkless Archivist

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 9. Lunar Foundry

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 10. Sable Astrolabe

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 11. Bloom Engine

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

### 12. The Hollow Meteorologist

- [ ] Original boss and attack sprite sheets committed, frame-by-frame visually inspected, and used in game
- [ ] Unique arena background and effects inspected for alignment, clipping, contrast, and hitbox readability
- [ ] Selector, intro, all phases, every attack tell/active/recovery, pause, death, retry, victory, and return-to-selector tested in the served game
- [ ] Programmatic collision/damage/death/retry/victory and deterministic-seed tests pass
- [ ] Idle player dies from left, center, and right starting positions across at least 3 seeds (measured log)
- [ ] Normal imperfect-input victory replay saved (seed, inputs, timing, damage taken)
- [ ] Full zero-damage victory replay saved using legal inputs at normal speed, with no stat/invulnerability override
- [ ] Nearby timing variations and multiple seeds measured for dodge windows, escape routes, unavoidable damage, and trivial safe spots
- [ ] Captures cover each phase plus every attack tell, active frame, and recovery; reviewer notes document actual visual inspection
- [ ] Player asset hashes and identical-input baseline regression pass
- [ ] Side-by-side roster comparison confirms unique silhouette, palette, background, movement, attack art, patterns, phase change, and counterplay
- [ ] Evidence: _not yet available_
- [ ] Measured result: _unverified_
- [ ] Subjective difficulty judgment: _unrated_

## Progress log

| Date | Increment | Verification | Result |
|---|---|---|---|
| 2026-12-26 | Baseline recorded; 12-design roster and evidence-gated checklist created | Repository and blob SHA inspection | Planning only; 0/12 verified |
| 2026-12-26 | Added a 13-entry selector (legacy + 12 planned); locked unimplemented fights; preserved legacy start path | [Cloud selector smoke evidence](evidence/2026-12-26-selector-smoke.md) | Desktop browser selector/legacy smoke passed; Khan Academy and touch pending; 0/12 verified |
| 2026-12-26 | Implemented Pendulum Stag pass 1 with original sheets, arena, four patterns, phase change, selector wiring, and measured state output | [Pass-one evidence and failures](evidence/2026-12-26-pendulum-stag-pass-1.md) | First attack and legacy regression smoke passed; full verification incomplete; 0/12 verified |
| 2026-12-26 | Replaced the initial Stag drawings with generated sheets and observatory. Added seeded replays and player regression tests. | [Review and logs](evidence/stag-audit.md) | 0/12 verified. Resolve warning visibility, ring readability, playback speed, remaining coverage and host checks. |
| 2026-12-26 | Kept the image-generated pendulum warning inside the active camera and exposed the generated phase dial's exact damage band. Re-ran deterministic checks and cloud-browser visual inspection. | [Cue readability retest](evidence/2026-12-26-stag-cue-fix.md) | Simulation unchanged; phase band and active bob readable; unobscured tell, normal-speed playback, and full acceptance remain open; 0/12 verified |
| 2026-12-27 | Added deterministic exact-frame capture and expanded identical-input player regression to spells and healing; retained and reviewed the generated pendulum tell and first phase-active boundary frame in cloud Chrome. | [Exact-frame and player-regression evidence](evidence/2026-12-27-stag-capture-and-player-regression.md) | Movement and ability traces match legacy; required host, full visual matrix, normal-speed, and full baseline checks remain open; 0/12 verified |
| 2026-12-27 | Added an executable immutable-player hash gate and independently checked the shared simulation plus all six supplied Knight/ability sheets against `main`; combined it with the existing identical-input traces. | [Player baseline gate](evidence/2026-12-27-player-baseline-gate.md) | Pendulum Stag's player baseline requirement passes; encounter verification remains incomplete; 0/12 verified |
| 2026-12-27 | Added semantic, wildcard-capable exact-state capture to the legal-input browser replay harness so every tell, active frame, recovery, and phase can be paused reproducibly without guessed ticks. | [Stage-addressable capture evidence](evidence/2026-12-27-stage-addressable-capture.md) | Infrastructure passes syntax and deterministic regression checks; no visual item marked complete until the resulting frames are retained and reviewed; 0/12 verified |
| 2026-12-27 | Captured and reviewed the first phase-one gear active frame, then added exact inside/outside collision-boundary probes for pendulum, gear, clock-lane and phase-ring hazards. | [Gear active frame and collision measurements](evidence/2026-12-27-stage-addressable-capture.md) | Gear launch art/hitbox alignment passes this frame; four hazard boundary probes pass; recovery and broader browser collision matrix remain open; 0/12 verified |
| 2026-12-27 | Captured and reviewed the phase-one gear recovery boundary with the same legal seed-3471 hitless replay, completing this attack's retained tell/active/recovery visual set. | [Gear recovery frame and review](evidence/2026-12-27-stage-addressable-capture.md) | Recovery clears generated hazards and stale collision cues cleanly; hosted playback remained throttled, and the rest of the attack/phase matrix remains open; 0/12 verified |
| 2026-12-27 | Reproduced a missing phase-one clock-lane cue, rejected an undersized first fix, then added and visually retested a readable preview from the generated tower-warning sheet. | [Clock-lane tell failure and final review](evidence/2026-12-27-stage-addressable-capture.md) | Final tell frame passes readability/alignment review; active, recovery, normal-speed timing and broader matrix remain open; 0/12 verified |
| 2026-12-27 | Captured and reviewed the phase-one clock-lane active frame, rejected a misleading full-bright recovery burst, then visually retested a faded generated recovery frame. | [Clock-lane active and recovery review](evidence/2026-12-27-stage-addressable-capture.md) | Phase-one lane tell/active/recovery visual set passes; normal-speed timing, phase-two lanes and broader matrix remain open; 0/12 verified |
| 2026-12-27 | Added a legal-input coverage replay for phase-two lanes and retained cloud-browser tell/active/recovery frames from the same deterministic seed. | [Phase-two lane coverage and visual review](evidence/2026-12-27-stage-addressable-capture.md) | Coverage route reaches and visually passes the phase-two lane sequence; it intentionally ends in death and is not victory or normal-speed evidence; 0/12 verified |
| 2026-12-27 | Rejected two ambiguous phase-two clock-bound tells, added a generated landing-impact destination cue, and retained reviewed tell/active/recovery frames from the legal coverage replay. | [Clock-bound failure, fix and visual review](evidence/2026-12-27-stage-addressable-capture.md) | Final generated cue and attack sequence pass narrow visual review; playback remains throttled and broader acceptance remains open; 0/12 verified |
| 2026-12-27 | Captured phase-two gear tell and recovery, rejected an early three-gear active frame, then retained an exact later active frame showing the complete six-gear generated volley. | [Phase-two gear visual review](evidence/2026-12-27-stage-addressable-capture.md) | Tell/full volley/recovery pass narrow visual review; the route takes one gear hit and hosted playback remains throttled; 0/12 verified |
| 2026-12-27 | Retained phase-two pendulum tell, active, and recovery frames from the legal coverage replay, confirming generated weight alignment and a no-damage legal dodge through the sequence. | [Phase-two pendulum visual review](evidence/2026-12-27-stage-addressable-capture.md) | Narrow visual sequence and one legal no-pendulum-damage route pass; normal-speed and multi-seed fairness remain open; 0/12 verified |
| 2026-12-28 | Retained the deterministic phase-change tell, active dial pulse, and recovery frames from the legal seed-3471 coverage replay, completing the Pendulum Stag's retained attack/phase visual matrix. | [Phase-change visual review](evidence/2026-12-27-stage-addressable-capture.md) | Generated phase pose and dial align with the Stag; the exact damage band is readable and the unchanged Knight remains consistent. Normal-speed timing, legal victories, multi-seed fairness and full acceptance remain open; 0/12 verified |
| 2026-12-28 | Replayed the unchanged legal seed-3471 zero-damage route to an actual cloud-browser victory, verified retry and legacy return, and added an executable wall-clock cadence gate for both legal victory routes. | [Browser victory and cadence evidence](evidence/2026-12-28-browser-victory-and-cadence.md) | Browser result is a measured 2215-tick, five-mask, zero-damage win, but hosting took 298.23 wall seconds. Local Chromium is missing and its CDN is blocked, so normal-speed execution and imperfect browser victory remain open; timing-variation results are too brittle for fairness acceptance; 0/12 verified |
| 2026-12-28 | Replaced the invalid timing-shift probe that could collapse two legal transitions onto one tick with strict order-preserving suffix and individual-pulse variations across three seeds. | [Timing-variation audit](evidence/2026-12-28-timing-variation-audit.md) | Corrected matrix: compatible seeds win hitless in 4/7 suffix shifts and 107/132 one-tick pulse shifts; failures are retained and fairness remains open rather than falsely passed; 0/12 verified |
| 2026-12-28 | Added and browser-verified an independently searched seed-1 zero-damage route, found a retained hidden gear hazard at victory, cleared Stag hazards on victory, and retested the exact fixed commit. | [Independent seed-one victory](evidence/2026-12-28-seed-one-hitless-route.md) | Two distinct seeds now have legal browser hitless wins; final seed-1 state is tick 2215, five masks, zero damage, zero boss HP and zero hazards. Hosted playback remains throttled, so normal-speed and full fairness acceptance remain open; 0/12 verified |
| 2026-12-28 | Ran the saved legal imperfect seed-3471 replay through the actual hosted game in cloud Chrome and retained the victory result. | [Imperfect browser victory](evidence/2026-12-28-imperfect-browser-victory.md) | Measured final state: tick 2263, three masks, two damage, zero boss HP and zero hazards. The result visually passes, but the host remained throttled and the local Chromium download again returned HTTP 403, so normal-speed acceptance stays open; 0/12 verified |
| 2026-12-28 | Verified a real hosted no-input death and retry reset, and expanded the cadence harness to exercise both independent hitless routes with an explicit cloud Chromium path. | [Idle death and retry evidence](evidence/2026-12-28-idle-death-retry.md) | Cloud Chrome measured death at tick 1900 with zero HP, six damage, zero hazards and full boss HP; retry reset to five masks, zero damage, 1200 boss HP and zero hazards. Playback was throttled and the exposed Chromium launcher had no binary, so normal-speed acceptance remains open; 0/12 verified |
| 2026-12-28 | Added and cloud-browser verified a distinct seed-1 no-input route, with the harness now exposing `idleSeed1` separately from the canonical seed-3471 idle route. | [Seed-one idle death evidence](evidence/2026-12-28-idle-seed-one.md) | Measured death at tick 1900 with zero HP, six damage, full boss HP and zero hazards; the rendered death modal was inspected and remained aligned/readable. Hosted cadence is throttled, so this is not normal-speed evidence; 0/12 verified |
| 2026-12-28 | Served the actual game selector in cloud Chrome and toggled between Pendulum Stag and Legacy. | [Selector/legacy browser evidence](evidence/2026-12-28-selector-legacy-browser.md) | 13 options rendered; Stag summary and enabled start verified; Legacy restored exact “The original fight, preserved unchanged.” text and enabled start. Screenshot visually passes layout/contrast/clipping; browser console had only extension metadata errors; 0/12 verified |
| 2026-12-28 | Added `tests/normal-speed-capability.cjs` and reran all deterministic Stag regressions. | [Normal-speed capability probe](evidence/2026-12-28-normal-speed-capability.md) | Probe correctly rejects the executable `/usr/bin/chromium` wrapper because its target `/usr/lib/chromium/chromium` is absent; local cadence remains blocked. Deterministic suite still passes 12 idle cases, 4 replay records, 4 collision probes and 396 timing runs; 0/12 verified |
| 2026-12-28 | Rechecked the normal-speed capability and deterministic Stag suite in a fresh cloud run. | [Capability recheck](evidence/2026-12-28-capability-recheck.md) | No runnable Chromium appeared: wrapper target remains absent. Deterministic recheck remains green for 12 idle deaths and four replay records; normal-speed and full acceptance stay open; 0/12 verified |
| 2026-12-28 | Served Pendulum Stag in cloud Chrome and verified the Escape pause overlay plus return-to-stage resume. | [Pause/resume browser evidence](evidence/2026-12-28-pause-resume-browser.md) | Pause held at tick 6 with HP 5, boss HP 1200, damage 0 and no hazards; returning to stage resumed intro at tick 82. Screenshot visually passes alignment/contrast/clipping; game console had no page errors. Normal-speed capability remains blocked; 0/12 verified |
| 2026-12-28 | Exercised the live selector round-trip: legacy → Pendulum Stag → pause → return to title → legacy. | [Selector/legacy round-trip evidence](evidence/2026-12-28-selector-legacy-roundtrip.md) | Stag entry, pause overlay, return-to-title, legacy re-selection, and the exact preserved-fight description all passed in cloud Chrome. This is not encounter acceptance; normal-speed capability remains blocked and roster is 0/12 |
| 2026-12-29 | Rechecked the normal-speed capability and deterministic Stag suite without changing encounter code. | [Capability and regression recheck](evidence/2026-12-29-capability-and-regression-recheck.md) | Chromium remains unavailable (`runnable: null`); deterministic suite remains green for 12 idle deaths, three wins, 1,440 player ticks, 540 ability ticks, and four collision probes. No acceptance checkbox upgraded; 0/12 verified |
| 2026-12-29 | Re-fetched all seven immutable Knight/player baseline files from `main` and compared their Git blob SHAs with the roadmap. | [Remote player hash recheck](evidence/2026-12-29-remote-player-hash-recheck.md) | All seven SHAs match exactly. The local sparse workspace lacks the files for the standalone script, so no local hash gate was falsely marked; connector-side comparison passes and roster remains 0/12 |
| 2026-12-29 | Used Image Generation to create the first original Vellum Leviathan boss sheet: transparent 4×2 grid, eight distinct frames. | [Vellum image-generation increment](evidence/2026-12-29-vellum-image-generation.md) | Asset is committed for preparation only; it is not wired into gameplay and no checklist item is passed. Attack/hazard/phase sheets and browser verification remain blocked; 0/12 verified |
| 2026-12-29 | Used Image Generation to create Vellum Leviathan's original 3×4, twelve-frame attack sheet for brush cuts, seal mines, and page-fan gusts. | [Vellum attack generation](evidence/2026-12-29-vellum-attack-generation.md) | Asset is committed for preparation only; it is not wired into gameplay and no checklist item is passed. Phase-effect art and browser verification remain open; 0/12 verified |
| 2026-12-29 | Used Image Generation to create Vellum Leviathan's original 4×2, eight-frame phase/effect sheet for the unfurl and rising ink tide. | [Vellum phase generation](evidence/2026-12-29-vellum-phase-generation.md) | Asset is committed for preparation only; it is not wired into gameplay and no checklist item is passed. Browser and normal-speed verification remain open; 0/12 verified |
| 2026-12-29 | Used Image Generation to create Vellum Leviathan's original flooded-archive arena background with folio platforms and ink tide. | [Vellum arena generation](evidence/2026-12-29-vellum-arena-generation.md) | Asset is committed for preparation only; it is not wired into gameplay and no checklist item is passed. Browser/Khan integration and all combat verification remain open; 0/12 verified |
| 2026-12-29 | Fetched all four generated Vellum assets from the development branch and recorded their remote blob hashes in one manifest. | [Vellum asset manifest](evidence/2026-12-29-vellum-asset-manifest.md) | Boss, attack, phase, and arena assets are present and visually reviewed but not wired into gameplay. No verification checkbox passed; 0/12 verified |
| 2026-12-29 | Audited the four Vellum PNGs for dimensions, alpha channels, and background opacity. | [Vellum asset file audit](evidence/2026-12-29-vellum-asset-audit.md) | Boss/attack/phase sheets have non-opaque sRGBA channels; arena is opaque sRGB. This is file-level evidence only; no gameplay checkbox passed; 0/12 verified |
| 2026-12-29 | Compared SHA-256 identities across the four Vellum generated assets. | [Vellum asset uniqueness audit](evidence/2026-12-29-vellum-asset-uniqueness.md) | All four files have distinct hashes. This does not replace visual or gameplay uniqueness review; 0/12 verified |
| 2026-12-30 | Built and visually inspected a side-by-side contact sheet of all four Vellum assets. | [Vellum contact review](evidence/2026-12-30-vellum-contact-review.md) | Silhouette, attack groups, phase progression, arena contrast, and floor/platform readability pass visual preparation review; renderer/hitbox/browser checks remain open; 0/12 verified |
| 2026-12-30 | Corrected the Vellum boss and phase sheets from non-divisible 1774×887 dimensions to exact 1772×886 4×2 grids by trimming transparent edge padding. | [Vellum grid correction](evidence/2026-12-30-vellum-grid-correction.md) | Boss/phase cells are now exactly 443×443; attack cells were already exact. Integration and browser verification remain open; 0/12 verified |
