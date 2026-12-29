# Normal-speed capability recheck — 2026-12-28

The fresh cloud-run recheck on the current branch found the same concrete blocker:

- `/usr/bin/chromium` exists only as a shell wrapper;
- its target `/usr/lib/chromium/chromium` is absent;
- no Google Chrome, alternate Chrome binary, Codex browser binary, or Playwright cached binary is present;
- the capability probe exits 2 with `runnable: null`.

The deterministic Stag suite was rerun immediately afterward and remains green:

- 12 idle-death cases;
- hitless seed 3471 and seed 1;
- imperfect seed-3471 win;
- coverage death;
- 1,440 player ticks;
- 540 ability ticks;
- four collision probes;
- 21 suffix and 396 pulse timing variants.

No acceptance checkbox was upgraded. Pendulum Stag and the roster remain **0/12 verified** until normal-speed browser evidence and the remaining fairness/platform checks pass.
