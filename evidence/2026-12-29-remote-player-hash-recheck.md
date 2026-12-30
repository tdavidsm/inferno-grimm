# Remote player asset hash recheck — 2026-12-29

The immutable baseline files were fetched directly from `main` through the repository connector and their Git blob SHAs were compared with the roadmap baseline:

| File | Main blob SHA | Expected | Result |
|---|---|---|---|
| `simulation.js` | `8e911cb916e6da0bdc63dc101ade16bc9bd3fce5` | same | pass |
| `knight.png` | `b8935271b3b19a9af65bc50cfceb07997b705bd3` | same | pass |
| `wings.png` | `e6ee3b99b66e69210a925fc2614ffb586d82e174` | same | pass |
| `shade-dash.png` | `b3f5ebf52c296f51b8dde4fd61b38aabacb54d4a` | same | pass |
| `shade-soul.png` | `0ee0ca85b5de072a4ef9fe0eb08f2ef7a2e691b7` | same | pass |
| `abyss-shriek.png` | `b6bb9d136b9e2e58dc0798486f473b8202f7db87` | same | pass |
| `descending-dark.png` | `d53467af716cea1a9cae44352f138a9f5a8e3712` | same | pass |

The deterministic Stag traces remain green from the same run. The local sparse workspace does not contain these baseline files, so the standalone local hash script cannot run there; this connector-side recheck is the authoritative remote comparison. No player override or baseline checkbox was changed, and the roster remains **0/12 verified**.
