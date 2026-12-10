# Phase 03 — Product Separation: Runtime Self-Name & Release Naming

## 1. Header Metadata
**Target Modul / File:** `muse-connector/src/**` (messages, setup texts, pages), `src-tauri/src/**` (remote-approval assets, updater notifications, backend strings), `install.sh`, `README.zh-CN.md`/`README.ja.md`/`README.ko.md`/`README.en.md`, `.github/workflows/*` (chunk 3.3 only)
**Author:** Daan Soedirman (architect)
**Status:** DRAFT — Gate 1 self-audit 97%
**Created:** 2026-12-10
- Depends on: nothing for chunks 3.1-3.2 (Wave 1, parallel with Phase 01); chunk 3.3 depends on the next release cut
- Evidence: R4 separation audit @35f0e59 (standalone "MuseLink" occ: src 99, src-tauri 70; EN README already independent-framed, zh/ja/ko still fork-framed)

## 2. Objective & Scope
Finish the separation owner directed on 2026-12-10: MuseLink-Turbo stands alone as a product; attribution to the original MuseLink codebase lives in the README footer/license, not in fork lineage framing or runtime self-name. IN scope: replace every runtime instance where the app/Muse-connecting agent is told the app is "MuseLink" with "MuseLink-Turbo"; unify the "MuseLink Turbo" (space) residue to hyphen on touched surfaces; align zh/ja/ko READMEs with the EN independence framing; (release-gated) rename release assets `MuseLink-<version>-*` to `MuseLink-Turbo-<version>-*`. OUT of scope (explicit deferred decisions, index D-4): Tauri `identifier`, updater pubkey rotation, legacy `/api` shim removal, technical binding names (CSRF header, approval domain separation, `~/.muse-bridge`, env var names), upstream-attribution contexts (credits, LICENSE lines, historical CHANGELOG).

## 3. Architectural Design
R4 proved the concept already diverged in product logic (persistent Turbo grants, per-token exec mode, preprod profile, port relocation, hashed multi-token store) while runtime language still self-identifies as upstream MuseLink in three locales, the browser approval console, updater notifications, setup prompts copied to Muse, and `install.sh` output. This phase is a governed string sweep, not a rebrand: each occurrence is classified (self-name -> rename; upstream mention -> keep; attribution/legal -> keep). Locale parity is structural: message keys change in en/zh/ja/ko together, guarded by existing locale-parity and en-purity tests. Chunk 3.3 treats asset names as a release-contract change: workflow artifact names, updater manifest generation, `SHA256SUMS`, install-script greps, and README download tables must move together in one release, with the old names listed in release notes as renamed.

## 4. Visual & Wireframe Rule
No layout changes. Display strings only; window titles already hyphenated via `product_name()` (cb60bfe) — this phase makes body copy match. Browser approval console title/brand becomes MuseLink-Turbo.

## 5. Technical Contracts & Data Schemas
- Grep gate (chunk 3.1/3.2 exit criteria): zero standalone "MuseLink" self-name occurrences in `muse-connector/src/**` runtime strings and approval assets, with an explicit exemption list (attribution sentences) committed in the evidence note; zero "MuseLink Turbo" (space) on touched surfaces.
- No message-key renames (keys stay stable; values change), no protocol/header/cookie/env changes, no identifier changes.
- Chunk 3.3 renames only release-facing artifact names + their consumers, in the same commit set as the release cut; installer `.app` bundle display name follows productName.

## 6. Test Strategy (TDD RGR)
RED: grep-gate script/check asserting KPI-5 counts; locale-parity + en-purity suites on current strings. GREEN: string replacements per classification. Regression: frontend `bun run test` (or pnpm equivalent per package.json scripts), `cargo test` profile/tunnel suites touching titles, install script syntax check (`pwsh -NoProfile -Command` parse / `bash -n install.sh`).

## 7. Micro-Chunk Dispatch Units
- Chunk 3.1 — Runtime self-name sweep (frontend + setup + updater + approval assets + backend user strings). Anchors: workspace_path = `muselink-turbo/muse-connector`; ground_truth = R4 rows 2-6 (messages.ts per-locale lines, agent-setup.ts, updater.rs:792-807, remote_approval_assets, tunnel_switch.rs/api.rs/service.rs strings); file_boundaries = `src/**` strings only + named backend string sites; template_contracts = existing language-cell pattern (en/zh/ja/ko together).
- Chunk 3.2 — Spacing unification + locale docs + low-visibility docs. Anchors: workspace_path = repo root; ground_truth = R4 rows 7-8,19,22 (App.tsx/about/index.html/package.json description, install.sh, README zh/ja/ko lines 7/9/13/19, README.en.md stub, THIRD_PARTY_NOTICES/SECURITY self-name lines); file_boundaries = named files only; template_contracts = EN README `35f0e59` framing as source text.
- Chunk 3.3 — Release asset rename (RELEASE-GATED). Anchors: workspace_path = repo root; ground_truth = R4 row 14 (workflows `release.yml`+`fork-release-build.yml`, manifest generator scripts, install.* grep patterns, README download table); file_boundaries = `.github/workflows/*`, `muse-connector/scripts/**`, `install.ps1`, `install.sh`, README tables; template_contracts = existing SHA256SUMS/updater manifest generation. Precondition: release cut approved; old->new asset names listed in release notes.

## 8. DoD Checklist
- [ ] Grep gate clean (KPI-5) with exemption list recorded; locale parity + en-purity green
- [ ] zh/ja/ko READMEs carry the independent framing; EN stub retitled
- [ ] install.sh output/install dir naming consistent with install.ps1 (`MuseLink-Turbo`)
- [ ] Chunk 3.3 only with release: assets renamed in workflows+scripts+docs in one coordinated change; updater manifest verified against new names
- [ ] Deferred list untouched (identifier, pubkey, legacy /api, binding names) — confirmed by diff scope
- [ ] Gate 3 evidence: grep outputs + test counts in the walkthrough
