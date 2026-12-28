# Pendulum Stag timing-variation audit — 2026-12-28

## Scope

This is a programmatic correction and expansion of the Pendulum Stag fairness matrix. It changes only `tests/stag.cjs` and evidence. Boss logic, generated artwork, the shared Knight implementation, supplied player assets, controls, damage, timing and hitboxes are unchanged.

## Invalid prior measurement

The former probe shifted every replay row after tick 100. With shift -5, the row originally at tick 101 became tick 96, colliding with an existing tick-96 row. The replay runner consumes at most one row when `row.tick === currentTick`; the second tick-96 row therefore remained at the cursor forever and all later legal inputs were skipped.

That result measured a malformed replay, not dodge difficulty. The previous “one-tick-wide” fairness interpretation is superseded.

## Corrected method

The updated test now:

1. moves the suffix cutoff to tick 240, where every ±5 adjustment remains strictly ordered;
2. asserts that every varied replay has strictly increasing input timestamps;
3. tests suffix shifts -5, -2, -1, 0, +1, +2 and +5 on seeds 1, 3471 and 3542148703;
4. finds 66 isolated legal press/release pairs and shifts each pair by exactly -1 and +1 tick;
5. runs all 132 pulse variants on each of the same three seeds;
6. retains exact mode, damage, HP, boss HP and completion tick for every trial in [stag-tests.json](stag-tests.json).

The unchanged nominal replays, 1440-tick player trace, 540-tick ability trace, four exact collision probes and 12 idle-death cases must still pass before variation results are emitted.

## Measured results

| Seed | Suffix hitless wins | One-tick pulse hitless wins | Other outcomes |
| --- | ---: | ---: | --- |
| 1 | 0/7 | 0/132 | All die; the seed-3471 route is not a seed-1 solution |
| 3471 | 4/7 | 107/132 | 3 suffix and 25 pulse variants die |
| 3542148703 | 4/7 | 107/132 | 3 suffix and 25 pulse variants die |

For seeds 3471 and 3542148703, suffix shifts -2, -1, 0 and +1 win hitless. Shifts -5, +2 and +5 die.

The 25 failing one-tick pulse variants usually leave only 80 boss HP (some 100 or 120) before later hazards kill the stationary exhausted replay around ticks 2878–2888. This shows that a one-tick change to an attack pulse can remove a final hit and extend the fight into un-scripted phases. It does **not** by itself prove that the corresponding dodge was unavoidable.

## Interpretation

**Measured:** 81.1% of isolated ±1-tick pulse variants on the two compatible seeds remain full hitless victories, and 57.1% of tested suffix offsets remain full hitless victories. The earlier duplicate-timestamp failures were test artifacts.

**Subjective:** the corrected results are materially better and consistent with an extremely demanding route, but 25 pulse failures and the lack of an independently authored seed-1 winning route are insufficient for fairness acceptance. The next fairness increment should separate attack-output sensitivity from dodge timing, add legal continuations after a missed final hit, and produce at least one independently verified victory route for another attack-order seed.

## Status

The variation harness is now valid and reproducible, but no fairness checklist item is marked passed. Pendulum Stag and the roster remain **0/12 verified**.


## Subsequent independent route

A later increment added an independently searched legal seed-1 route rather than reusing the seed-3471 input sequence. The two routes each contain 154 transitions but differ in 113 rows. Both now pass programmatic and actual cloud-browser zero-damage victory checks. See [the seed-one browser evidence](2026-12-28-seed-one-hitless-route.md).

This removes the missing-seed-1-route blocker identified above, but it does not retroactively pass normal-speed or the remaining timing-variation fairness requirements.
