# Phase 02 — Bundle Identifier, Profile Suffixes & Legacy Home Migration

## 1. Header Metadata
- Phase: P2 of 5 · Wave W2 (spine, single hand) · Gate 1 self-audit: 97%
- Depends on: P1 · Blocks: P4

## 2. Objective & Scope
Change the Tauri bundle identifier from `io.github.aenvo.muselink` to the
Dutara identifier and make existing users keep their data. In scope:
identifier + profile suffixes (.development/.preprod derive from it);
single-instance behavior; the profile homes (%LOCALAPPDATA%\MuseConnector\
{production,development,preprod} and env overrides); first-run migration of a
legacy home; production local-port coexistence rule. Out of scope: env var
names (P4), binary file name (P4), WebView storage migration (disposable by
design — stated, not migrated).

## 3. Architectural Design
Identifier decision: `io.github.andyvandaric.dutara` (the fork's GitHub owner
+ product), suffixes become `.development` / `.preprod` on the same base.
Migration design (explicit, per CEO note):
- DETECT: on first run of a profile kind, if the Dutara home does not exist
  but the legacy MuseConnector home for that kind does, migration is offered
  by action, not by prompt: it runs automatically before first use, because
  the home is the app's own data and the user installed the successor.
- COPY, NEVER MOVE: recursive copy legacy -> new home; sha256 manifest of
  source files is written into the new home as `migration-manifest.json`;
  the legacy home is left byte-untouched (rollback = reinstall legacy).
- MARKER: a completed copy writes `.migrated-from-legacy` in the new home;
  partial copies (crash) are detected by missing marker and re-copied from
  scratch on next start (copy is idempotent, target wiped first).
- VERIFY: after copy, file count + manifest hashes are re-read; mismatch
  aborts startup of that profile with a clear message, legacy untouched.
- SINGLE-INSTANCE: keyed by identifier, so legacy and Dutara are separate
  apps and may coexist (dev/preprod do, by port separation). PRODUCTION
  PORT RULE: both productions want 127.0.0.1:18790 — Dutara probes ownership
  (existing probe_owned machinery); if the legacy instance owns it, Dutara
  shows the existing AddrInUse-class message naming the legacy app and does
  not start its API. No silent fight, no auto-kill of the legacy process.
- Env override homes (MUSE_CONNECTOR_*_HOME) bypass migration entirely:
  an explicitly pointed home is sovereign (same rule as today).

Planner contract (chunk 2.2 implements exactly this):
1. resolve target home (Dutara base or env override; override -> no migration)
2. if target has `.migrated-from-legacy` or any content -> no-op
3. if legacy home for the kind is absent -> no-op (fresh install)
4. wipe target partials, copy legacy tree, build manifest, verify hashes
5. write manifest + marker; return Migrated{files, bytes} for the status note
Manifest example:
{"source_home":"...\\MuseConnector\\preprod","copied_at":"<iso>",
 "files":[{"path":"desktop-state.json","sha256":"<hex>"},{"path":"agent-tokens.json","sha256":"<hex>"}]}
Files that migrate: config.json, desktop-state.json, agent-tokens.json,
file-access.json, tunnel-owner.json, token, audit.log, server.log (whole tree
copy — the manifest, not a hand list, is the fidelity evidence).

## 4. Visual & Wireframe Rule
One new user-visible string: the port-conflict message naming the legacy app,
plus a one-line migration note in the status area on the first migrated run.
Both go through the CONV-P04 msg() mechanism (this suite executes after
CONV-P04 wave 1 by gate order, so the mechanism exists).

## 5. Technical Contracts & Data Schemas
- tauri.conf.json identifier: `io.github.andyvandaric.dutara`.
- lib.rs identifier suffix construction (`.development`/`.preprod`) reads the
  same base — no other code may hardcode the old identifier (grep contract).
- migration-manifest.json: {source_home, copied_at, files:[{path, sha256}]}.
- Homes: new base %LOCALAPPDATA%\Dutara\{production,development,preprod}.

## 6. Test Strategy (TDD RGR)
RED: unit tests for the migration planner on temp dirs (detect none/legacy/
partial/marker-complete; manifest hash match/mismatch) + identifier grep
contract. GREEN: implement planner + first-run hook + port message. REFACTOR:
none planned. Full suite green on the Windows lane; migration E2E is E2E-02.

## 7. Micro-Chunk Dispatch Units
| Chunk | Files | Budget |
|---|---|---|
| 2.1 | tauri.conf.json identifier + lib.rs suffix base | 2 files, <30 LOC |
| 2.2 | profile.rs home base (Dutara) + detect/planner (new module) | 2 files, <100 LOC |
| 2.3 | service.rs first-run migration hook + port-conflict naming | 1 file, <80 LOC |
| 2.4 | planner unit tests | 1 file, <100 LOC |

## 8. DoD Checklist
- [ ] Planner tests green incl. partial-copy recovery case
- [ ] E2E-02 evidence: migrated home manifest hashes match legacy source
- [ ] E2E-03 evidence: coexistence + production port message (no silent fight)
- [ ] Legacy home byte-untouched after migration (hash spot-check)
- [ ] Changelog entries in all 4 language files
