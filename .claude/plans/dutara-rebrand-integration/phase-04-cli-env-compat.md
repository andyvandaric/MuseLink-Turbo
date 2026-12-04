# Phase 04 — Binary Name, CLI Surface & Env Var Compatibility

## 1. Header Metadata
- Phase: P4 of 5 · Wave W3 · Gate 1 self-audit: 97%
- Depends on: P2 · Blocks: Final Gate

## 2. Objective & Scope
Rename the machine-facing surface without breaking anyone's scripts.
In scope: the binary/package name (`muse-connector` -> `dutara`), the
installer's installed exe name, and all 12 `MUSE_CONNECTOR_*` env vars
(DEV_HOME, PREPROD_HOME, EVERYTHING_QA, DISABLE_EVERYTHING,
DISABLE_SPOTLIGHT, NTFS_QA_DIRS, NTFS_QA_TARGET, REQUIRE_SYMLINK_TESTS,
INTERNAL, UPDATE_ENDPOINT, UPDATE_PUBLIC_KEY, UPDATE_QA). Out of scope: a
separate end-user CLI product (Bos's roadmap item "full CLI like ACS" is a
later suite; this phase only guarantees the connector's own names).

## 3. Architectural Design
BACKWARD-COMPAT DECISION (written, per CEO instruction): every renamed var
gets a `DUTARA_*` successor. Resolution order: DUTARA_* wins; if unset, the
legacy MUSE_CONNECTOR_* is honored and a one-line deprecation note is logged
(runtime log, once per var per run). The compat layer is a single helper
(`env_var("PREPROD_HOME")`-style) so no call site reads std::env directly for
these names. Compat horizon: legacy names are supported until the next major
version after this rename ships; removal is a changelog-announced change,
never silent. SECURITY NOTE: UPDATE_PUBLIC_KEY / UPDATE_ENDPOINT are
compile-time for release builds (repo rule: release forbids runtime override);
the rename must not weaken that — QA override vars keep their debug/QA-only
gating under the new names, verified in tests.

Var mapping (all 12, grounded by grep on the current tree):
| Legacy | Successor | Used by |
|---|---|---|
| MUSE_CONNECTOR_DEV_HOME | DUTARA_DEV_HOME | profile home override |
| MUSE_CONNECTOR_PREPROD_HOME | DUTARA_PREPROD_HOME | profile home override |
| MUSE_CONNECTOR_DISABLE_EVERYTHING | DUTARA_DISABLE_EVERYTHING | search backend kill-switch |
| MUSE_CONNECTOR_DISABLE_SPOTLIGHT | DUTARA_DISABLE_SPOTLIGHT | macOS search |
| MUSE_CONNECTOR_EVERYTHING_QA | DUTARA_EVERYTHING_QA | QA harness |
| MUSE_CONNECTOR_NTFS_QA_DIRS / _TARGET | DUTARA_NTFS_QA_DIRS / _TARGET | QA harness |
| MUSE_CONNECTOR_REQUIRE_SYMLINK_TESTS | DUTARA_REQUIRE_SYMLINK_TESTS | test gating |
| MUSE_CONNECTOR_INTERNAL | DUTARA_INTERNAL | internal flags |
| MUSE_CONNECTOR_UPDATE_ENDPOINT | DUTARA_UPDATE_ENDPOINT | updater QA override |
| MUSE_CONNECTOR_UPDATE_PUBLIC_KEY | DUTARA_UPDATE_PUBLIC_KEY | updater QA override |
| MUSE_CONNECTOR_UPDATE_QA | DUTARA_UPDATE_QA | updater QA |

## 4. Visual & Wireframe Rule
No visual change. The deprecation note appears only in the runtime log.

## 5. Technical Contracts & Data Schemas
- Cargo.toml package.name "dutara" (lib name follows: dutara_lib); the
  produced exe is dutara.exe. package.json name "dutara".
- Env helper contract: fn dutara_env(suffix) -> Option<String> implementing
  the resolution order + deprecation-once logging; all 12 call sites migrate.
- tauri.conf.json bundle resources/updater references to the exe name updated.

## 6. Test Strategy (TDD RGR)
RED: unit tests for the helper (new-only, legacy-only, both-set precedence,
deprecation logged once) + a call-site grep contract (no direct env reads of
the 12 names outside the helper). GREEN: helper + call-site migration + name
changes. REFACTOR: none. Full suite + release build green on Windows lane;
E2E-04 replays a legacy-env launch script unchanged.

## 7. Micro-Chunk Dispatch Units
| Chunk | Files | Budget |
|---|---|---|
| 4.1 | env helper + tests (new module) | 2 files, <100 LOC |
| 4.2 | call-site migration (profile.rs, updater.rs) | 2 files, <80 LOC |
| 4.3 | call-site migration (core: everything/search/index QA vars) | 2 files, <60 LOC |
| 4.4 | Cargo.toml + package.json names + tauri.conf refs | config-class |

## 8. DoD Checklist
- [ ] Helper tests green incl. precedence + deprecation-once
- [ ] Grep contract: zero direct reads of legacy names outside the helper
- [ ] Release build produces dutara.exe; QA gating of update vars re-verified
- [ ] E2E-04 evidence: legacy env launch works, deprecation note in log
- [ ] Changelog entries in all 4 language files (incl. compat horizon)
