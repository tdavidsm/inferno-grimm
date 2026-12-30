# Selector and legacy preservation browser check — 2026-12-28

## Scope

The actual `index.html` from commit [9c32f0e](https://github.com/tdavidsm/inferno-grimm/commit/9c32f0e73663232793fca162584e774c4c5977c2) was served in cloud Chrome. This is a browser regression check for selector wiring and preservation of the original fight; it does not mark an encounter verified.

## Measured checks

The live DOM reported:

- selector option count: 13;
- Pendulum Stag selection summary: `A brass clockwork stag bounds across a rotating observatory.`;
- Pendulum Stag start button: enabled;
- Legacy selection summary: `The original fight, preserved unchanged.`;
- Legacy start button: enabled.

The selector options included Legacy plus all twelve numbered planned encounters.

[Reviewed selector frame](selector-legacy-browser.jpg)

## Visual review

The retained frame was inspected directly:

- the selector and summary remain inside the left content column;
- the legacy summary is readable at the selected state;
- the original Grimm artwork, arena background, controls and start button remain visible and unclipped;
- text and controls retain contrast against the dark stage;
- no new boss art or player asset replaces the legacy presentation.

Browser console output contained only cloud-browser extension metadata messages from a `chrome-extension://` source; no game-page error appeared.

## Status

This passes the hosted selector/legacy-access regression for the current branch. It does not pass Pendulum Stag's full encounter checklist, normal-speed cadence, fairness, mobile/touch, Khan Academy or final roster review. The roster remains **0/12 verified**.
