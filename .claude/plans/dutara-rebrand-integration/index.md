# Dutara Rebrand Integration — Orchestrator Control Map

## 1. Structured Metadata Header

- Suite: dutara-rebrand-integration
- Product: Dutara (Distributed Utility for Task Automation and Remote Agents), fork of Aenvo/MuseLink (MIT, Copyright (c) 2026 Aenvo)
- Status: DRAFT — execution gated: Gate 3 Preprod PASS first, then CEO Gate 2
- Tier: 2 (Mandatory PRD blueprint)
- Confidence Score: 97%
- Executor: Zaki (Desk 8) · Verifier: Astrid-4 (Desk 14) · Team: Tim Pengetesan Software Lokal
- Already done, NOT a phase: README branding commit a75049f (4 languages, fork notice + MIT notice)
- Never renamed: LICENSE file, the MIT notice, and the fork acknowledgment (license duty + Bos's open-fork decision)

## 2. Executive Summary & Strategic Vision

The fork ships to users as Dutara. Today every user-visible and machine-visible
surface still says MuseLink: product name, bundle identifier
`io.github.aenvo.muselink`, binary `muse-connector`, homes under
`%LOCALAPPDATA%\MuseConnector`, and 12 `MUSE_CONNECTOR_*` env vars. This suite
renames all of it in five phases without breaking existing installs: identity
strings first, brand assets from the verified Pesona package, the identifier
and home migration as the careful spine, env/CLI compatibility as a written
decision, and package metadata last. Success = a user can install Dutara over
MuseLink and keep working, and a fresh user never meets the old name except
in the license and fork acknowledgment, where it legally and honestly belongs.

## 3. Visual & Interface Design

- Product name in app chrome: "Dutara"; window titles keep the profile
  suffix pattern ("Dutara · Pre-production", localized as today).
- Brand assets come from `branding/dutara/` (Pesona package, measured PASS by
  Astrid-4 2026-12-04; concept "Gerbang-D Terbuka") and are used as-is: app
  icon, tray icon, About/lockup imagery. No new brand design in this suite.
- Palette/wordmark rules live in BRAND-SHEET.md; this suite only wires files.

## 4. Parallel Multi-Agent Execution Waves (DAG Matrix)

| Wave | Phases | Parallel? | Entry condition |
|---|---|---|---|
| W1 | P1 strings, P3 assets, P5 metadata | Yes — disjoint surfaces | Gate 2 CEO |
| W2 | P2 identifier + home migration | No — spine, single hand | W1 merged |
| W3 | P4 binary/CLI + env compat | No | P2 merged |
| FG | Final Gate E2E (phase-05 scenarios) | — | W3 merged |

## 5. Sub-Phase Breakdown Table

| Phase | File | Scope in one line | Gate 1 |
|---|---|---|---|
| P1 | phase-01-identity-strings.md | Product name on every app surface | 98% |
| P2 | phase-02-identifier-home-migration.md | Bundle id, profile suffixes, old-home migration | 97% |
| P3 | phase-03-brand-assets.md | Tauri icon set + tray/About art from Pesona package | 98% |
| P4 | phase-04-cli-env-compat.md | Binary name + DUTARA_* env with legacy fallback | 97% |
| P5 | phase-05-metadata-repo.md | Cargo/package descriptions, repo About + homepage | 98% |

## 6. Measurable KPIs & Success Criteria

| KPI | Target | Evidence |
|---|---|---|
| Old-name residue on user surfaces | 0 hits for "MuseLink" outside LICENSE/README-fork-notice/changelog history | grep report per phase DoD |
| Suite regression | Full cargo suite + frontend build green, count >= Gate 3 baseline | Windows lane logs |
| Migration fidelity | Migrated home: config, desktop-state, agent tokens, tunnel-owner byte-identical (sha256) | E2E-02 report |
| Coexistence | Legacy and Dutara dev/preprod instances run side by side; production port conflict is detected and messaged, never silent | E2E-03 log |
| Env compat | DUTARA_* wins, MUSE_CONNECTOR_* still honored with deprecation log | P4 tests |

Formal Traceability Matrix: REQ-RB-01 name on surfaces -> P1/E2E-01 · REQ-RB-02
installs survive -> P2/E2E-02 · REQ-RB-03 no silent port fight -> P2/E2E-03 ·
REQ-RB-04 brand assets as verified -> P3/E2E-01 · REQ-RB-05 scripts/env keep
working -> P4/E2E-04 · REQ-RB-06 metadata tells the new name -> P5/E2E-05.

## 7. Concrete End-to-End Test Scenarios (one-line pointers; full text in phase-05)

- E2E-01 fresh install shows Dutara everywhere (P1+P3). E2E-02 upgrade install
  migrates the legacy home losslessly (P2). E2E-03 coexistence + production
  port-conflict message (P2). E2E-04 legacy env vars still work (P4).
  E2E-05 repo/storefront metadata shows Dutara + uikode.com homepage (P5).

## 8. Artifact Contract & Verification Matrix

| Artifact | Producer | Verifier | Gate |
|---|---|---|---|
| Renamed build (per wave) | Zaki | Astrid-4 from raw logs + screens | Gate 3 per wave |
| Migration report (hashes) | Zaki | Astrid-4 re-hash | P2 DoD |
| This suite's walkthrough updates | Zaki | CEO | Final Gate |
