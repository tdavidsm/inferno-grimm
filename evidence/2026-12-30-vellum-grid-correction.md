# Vellum sprite-grid correction — 2026-12-30

## Finding

The first generated boss and phase sheets were 1774×887. That size cannot be divided evenly into a 4×2 frame grid, so I did not treat them as integration-ready.

## Correction

Only transparent edge padding was trimmed, producing exact 1772×886 sheets (443×443 cells for a 4×2 grid):

- `vellum-leviathan-boss-8frame.png`: 1772×886, sRGBA, non-opaque
- `vellum-leviathan-phase-8frame.png`: 1772×886, sRGBA, non-opaque
- `vellum-leviathan-attacks-12frame.png`: 1086×1448, already exact 362×362 cells for a 3×4 grid

The corrected sheets were visually rechecked at full image scale. This fixes the file-grid divisibility issue but does not verify renderer alignment, hitboxes, browser use, or combat fairness. No checklist item is passed; roster remains **0/12 verified**.
