# Selector smoke check — 2026-12-26

## Build under test

- Branch: `codex/boss-roster`
- Selector commit: [cbc34bd](https://github.com/tdavidsm/inferno-grimm/commit/cbc34bda7f10133e4a630f8c54944cfd96f75a05)
- Served cloud preview: https://raw.githack.com/tdavidsm/inferno-grimm/codex/boss-roster/index.html
- Browser: cloud Chrome
- Scope: selector and preservation smoke check only; no new boss is implemented or verified.

## Programmatic browser checks

| Check | Measured result |
|---|---|
| Selector entry count | 13 total: one legacy fight plus 12 planned new encounters |
| Planned entry state | Selecting `pendulum-stag` changed the summary to its unique description, changed the action label to `IN DEVELOPMENT`, and disabled the button |
| Legacy entry state | Selecting `legacy` restored `ENTER THE FIGHT` and enabled the button |
| Legacy start | Actual canvas fight entered successfully |
| Legal-input smoke | Arrow Right, Z, X, and C were sent through normal browser keyboard input; the fight continued |
| Pause | Escape opened the Intermission overlay |
| Return | `Return to title` restored the roster selector |
| Game console | No game-origin error observed in the executable raw.githack preview. Browser-extension metadata noise was ignored. An earlier htmlpreview.github.io attempt failed because that preview host supplied an invalid script base; it was not used as evidence. |

## Visual inspection notes

- The selector is legible against the existing dark title artwork and does not cover the Knight/Grimm art.
- Focus styling, label, current selection, summary text, and primary action remain visually distinct.
- The full selector fits in the title panel at the tested desktop viewport without clipping.
- The live legacy arena, player sprites, boss sprites, HUD, and controls rendered after starting.
- The pause overlay rendered with clear contrast after its transition completed.
- Returning to title restored the selector and legacy selection.

## Player consistency evidence

This increment did not edit any standalone player asset or `simulation.js`. The bundled `inferno-ka.js` change is confined to selector markup, selector styles, roster metadata, and selector event wiring. Baseline hash comparison is still required for each completed encounter.

## Result

Selector smoke check: **PASS** for the tested desktop browser path.

Khan Academy paste/runtime test, touch interaction, mobile viewport, new boss selection/start, and per-boss regression criteria: **NOT YET VERIFIED**.
