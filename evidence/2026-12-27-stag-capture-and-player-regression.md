# Pendulum Stag exact-frame capture and player regression

Commit under browser test: [2484ccb](https://github.com/tdavidsm/inferno-grimm/commit/2484ccb2ad3a37f2a54ca53cd223813ea22aa908)

## Test-harness increment

`tests/stag.html` now accepts `captureTick`. At the requested encounter tick it sends Escape through the game's normal keyboard listener, pauses the normal game loop, and hides only the test page's pause overlay. It does not change simulation time, inputs before the capture, health, damage, hitboxes, movement, boss state, player state, or replay data.

`tests/stag.cjs` retains the 1,440-tick movement regression and adds a 540-tick ability regression. Legacy and Pendulum Stag start from the same earned fixture (`hp=3`, `soul=132`) and receive the same legal inputs for Shade Soul, Abyss Shriek, Descending Dark, and Focus. Every tick compares the player, spell, effect, trail, stat, event, and RNG state.

## Measured programmatic results

- `node --check inferno-ka.js` passed.
- The 1,440-tick movement trace remained identical between the legacy and Stag arenas.
- The 540-tick ability trace remained identical between the legacy and Stag arenas. It exercised `shade`, `shriek`, and `dark`, healed from three to four masks, recorded one heal, and ended with zero soul.
- The existing deterministic outcomes were unchanged: 12/12 idle trials died across three seeds and four starting positions; seed 3471 won hitless at tick 2,215 with five masks and won imperfectly at tick 2,263 with three masks; three of 21 nearby shifted traces won without damage and 18 died.
- Machine-readable output: [stag-tests.json](stag-tests.json).

These results materially expand shared-player coverage, but the checklist remains open until the complete player baseline, asset hashes, browser-host matrix, and all required input paths are covered.

## Cloud-browser visual review

The committed test page was served from RawGitHack in cloud Chrome and played with the saved imperfect legal-input replay at seed 3471.

- [Pendulum tell at tick 101](stag/stag-pendulum-tell-tick-101.jpg): the exact-frame pause shows the generated compass bob fully inside the right camera edge, the gold tether and dotted sweep path against the dark observatory, the crouched boss, the airborne Knight, the floor, and the health UI. The warning is visible without the pause overlay. The far-left decorative hanging weights do not overlap the combat cue.
- [Phase damage band at tick 1,127](stag/stag-phase-band-tick-1127.jpg): this is the first retained phase-active boundary sample in this run. Both ivory outlines remain crisp over the generated teal dial effect, the active band reaches the right arena edge without hiding the Knight, and the boss/player silhouettes remain distinct. The image shows the imperfect replay at three masks, two prior damage, and 480 boss HP.
- Canvas state confirmed `pendulum / tell / tick 101` and `phase / phase-active / tick 1127`; both were paused by the harness after the requested update.
- No game-page console errors were recorded. The only console errors were metadata failures from the cloud-browser extension URL.

Measured wall time was still throttled: tick 1,127 required about 145.5 wall seconds. Therefore this run does not satisfy normal-speed browser verification.

## Subjective review

The right-side pendulum warning is now immediately legible: the bright generated weight, solid tether, and dotted trajectory form one coherent cue without clipping. At the phase boundary, the thin ivory outlines communicate the collision band more precisely than the soft generated glow alone while preserving the generated effect art. These judgments apply only to the two retained frames, not to the missing complete tell/active/recovery matrix.

## Remaining failures

- Capture and inspect every attack's tell, active, and recovery in both phases, including exact gear spawn and the phase band at both arena edges.
- Demonstrate hosted play at normal game speed; the cloud browser remained substantially throttled.
- Complete collision, death, retry, victory, return-to-selector, mobile/touch, Khan Academy, and browser-host verification.
- Complete the remaining player baseline and asset-hash acceptance matrix.
- Pendulum Stag remains unverified. Verified roster count remains **0/12**.
