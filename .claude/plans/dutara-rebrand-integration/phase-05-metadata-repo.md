# Phase 05 — Package Metadata, Repo Presentation & Final Gate Scenarios

## 1. Header Metadata
- Phase: P5 of 5 · Wave W1 (metadata) + Final Gate owner · Gate 1 self-audit: 98%
- Depends on: P1 (final description text) · Blocks: Final Gate sign-off

## 2. Objective & Scope
Make every storefront describe Dutara. In scope: Cargo.toml `description`,
package.json `description` (repo AGENTS.md rule pairs them with README top
matter), GitHub repo About text + Topics, and the repo homepage pointing to
the Dutara page on uikode.com (Tide pattern: uikode.com/id/tide/ — the Dutara
page follows it). Out of scope: building the uikode.com page itself (website
workstream), renaming the GitHub repository path (a separate Bos decision —
the fork repo URL is not renamed by this suite).

## 3. Architectural Design
Descriptions are one canonical sentence per language surface, derived from
the README tagline so README/Cargo/package/About cannot drift: the phase
walkthrough records the four texts side by side. Repo About + homepage are
GitHub settings actions executed by Bos or CEO (external step, named here —
the executor prepares the exact strings; the click is not the executor's).

## 4. Visual & Wireframe Rule
Repo social preview uses the Pesona package's GitHub preview export
(1280x640, measured exact in Astrid's logo verdict).

## 5. Technical Contracts & Data Schemas
- Canonical EN description (from README.en.md tagline, Dutara form) recorded
  in the walkthrough before edits; zh/ja/ko follow the README forms.
- Homepage value: the Dutara page URL on uikode.com once live; until the page
  exists, homepage stays unset rather than pointing at a 404 (explicit rule).

## 6. Test Strategy (TDD RGR) + Final Gate Scenarios (full text)
- E2E-01 Fresh install: install Dutara build on a clean profile; window,
  tray, About, installer all show Dutara + new icon; connect + exec smoke.
- E2E-02 Upgrade: seed a legacy MuseConnector production home (config,
  desktop-state with a token, tunnel-owner), install Dutara, first run
  migrates; manifest hashes match source; the seeded token connects.
- E2E-03 Coexistence: legacy + Dutara dev instances run together; starting
  Dutara production while legacy production serves 18790 yields the naming
  conflict message and no API start; legacy untouched throughout.
- E2E-04 Legacy env: launch with only MUSE_CONNECTOR_PREPROD_HOME set;
  the preprod home is honored and the deprecation note appears once.
- E2E-05 Metadata: repo page shows Dutara About + social preview; Cargo/
  package descriptions match the canonical texts; homepage set iff live.
Metadata changes themselves are diff-verified (RED = old strings present,
GREEN = canonical strings, no test-suite surface touched).

## 7. Micro-Chunk Dispatch Units
| Chunk | Files | Budget |
|---|---|---|
| 5.1 | Cargo.toml + package.json descriptions | config-class |
| 5.2 | Repo About/Topics/homepage/social preview (prepared strings, Bos/CEO click) | external step |
| 5.3 | Final Gate E2E-01..05 execution + evidence pack | verifier lane |

## 8. DoD Checklist
- [ ] Canonical description texts recorded; diffs match them exactly
- [ ] Repo presentation updated (or homepage rule applied and recorded)
- [ ] E2E-01..05 raw evidence delivered; verifier verdict written
- [ ] Changelog entries in all 4 language files; suite walkthrough closed
