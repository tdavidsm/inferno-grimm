# Selector and legacy round-trip browser check — 2026-12-28

## Scope

The development-branch `index.html` was served in cloud Chrome. The selector started on `Legacy: Inferno King Grimm`, switched to Pendulum Stag, entered the Stag fight, opened the pause overlay, returned to the title selector, and selected the legacy encounter again.

## Measured UI assertions

- Stag entry exposed the active stage label `THE PENDULUM STAG — CLOCKWORK AWAKENS`.
- Pause opened the `Intermission` overlay.
- `Return to title` returned to the encounter selector.
- Selecting `legacy` restored the selected option `Legacy: Inferno King Grimm`.
- The selector description restored exactly: `The original fight, preserved unchanged.`

## Visual review

[Legacy selector frame](selector/legacy-selector-browser.jpg)

The frame was inspected directly: the legacy selection, selector bounds, description, enter button, controls, and existing Grimm artwork are readable and unclipped. This is a selector/legacy-access check only; it does not certify combat behavior, normal-speed cadence, touch, Khan Academy, or any boss acceptance criterion.

## Status

Round-trip selector and legacy preservation pass in cloud Chrome. Roster remains 0/12 verified because Pendulum Stag still lacks the normal-speed and full fairness/coverage gates.
