# Pendulum Stag cue readability retest

Commit under test: [dfc29f5](https://github.com/tdavidsm/inferno-grimm/commit/dfc29f54a5254fde123721d41f491dda026ebb72)

## Changes

- The generated pendulum bob remains the warning artwork. While it is inactive, its rendered x-position is clamped to the current camera bounds. Once active, rendering returns to its simulated collision position.
- The generated phase dial is sized to the simulated radius. Two thin ivory circles show the exact inner and outer boundaries of the 48 px damage band.

No movement, abilities, player damage, timing, player hitboxes, health, controls, player animations, equipment, boss simulation, hazard simulation, or saved replay inputs changed.

## Programmatic checks

`node --check inferno-ka.js` passed. `node tests/stag.cjs` reproduced the committed JSON, aside from the existing trailing blank line.

Measured results remained unchanged:

- 1,440 identical isolated player ticks matched the legacy encounter.
- All 12 idle trials died across three seeds and four starting x-positions.
- The seed 3471 hitless input trace won at tick 2,215 with five masks.
- The seed 3471 imperfect trace won at tick 2,263 with three masks.
- Of 21 shifted traces, three won without damage and 18 died.

## Cloud-browser review

The committed game was served from RawGitHack in cloud Chrome.

- [Phase active frame](stag/stag-phase-band-1132.jpg) shows the generated dial at tick 1,132. The two ivory outlines are crisp against the teal art and expose the simulated ±24 px band. The player was between the center and right band with three masks. The ring’s generated hour marks remain visually broad, so this cue is improved but the full phase-effect checklist remains open.
- [Pendulum active frame](stag/stag-pendulum-active-camera-271.jpg) shows the generated bob, tether, boss, Knight, floor, and full frame without clipping. The inactive warning position was additionally bounded in code against the camera, but a clean unobscured warning screenshot was not retained before the tell elapsed. The tell checklist remains open.
- Switching to `legacy` through the selector started the original encounter. At inspection it was playing at 4.358 game seconds with one mask and the boss at 3,000 HP.
- No page-script errors were observed. Console errors came from the cloud-browser extension’s metadata reporting and were outside the game page.

Measured browser wall time was heavily throttled. The phase-active sample reached tick 1,132 after 121.68 wall seconds. This run does not satisfy normal-speed verification.

## Subjective review

The exact phase-ring band is substantially easier to identify than the soft generated glow. The two outlines are bright enough against the observatory without hiding the generated art. The pendulum bob is readable during the active swing. The warning still needs a retained unobscured frame before it can be called visually verified.

## Remaining failures

- Retain and inspect an unobscured camera-clamped pendulum tell.
- Recheck phase-ring band alignment at the moment it can first damage and near both arena edges.
- Establish normal-speed browser playback.
- Complete all tells, active frames, recoveries, collision cases, mobile/touch, Khan Academy host, and full player regression.
- Pendulum Stag remains unverified. Verified roster count remains 0/12.

