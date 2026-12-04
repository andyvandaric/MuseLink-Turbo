# Phase 03 — Brand Asset Integration (Pesona Package)

## 1. Header Metadata
- Phase: P3 of 5 · Wave W1 · Gate 1 self-audit: 98%
- Depends on: Pesona brand package (measured PASS, Astrid-4, 2026-12-04) · Blocks: nothing

## 2. Objective & Scope
Wire the verified Dutara brand art into the app. Source of truth:
`branding/dutara/` in the acs-remotion workspace (BRAND-SHEET.md + exports +
sizes, concept "Gerbang-D Terbuka", Sekar 97). In scope: Tauri icon set
(icons/32x32.png, 128x128.png, 128x128@2x.png, icon.ico, icon.icns, Windows
Square logos), tray icon source, About-page logo/lockup, frontend favicon
assets in dist. Out of scope: any redesign or geometry change — files are
used as-is; a mismatch is reported, never edited locally.

## 3. Architectural Design
Icons are generated from the package's app-icon master (512) with the Tauri
icon pipeline (`tauri icon` from the 512 source), so every platform size is a
mechanical derivative of the verified art, including the small-size rule
Astrid measured (no node <32px, node present >=48px) — the generator input is
the package's own size-adapted masters where the sheet prescribes them
(sizes/ set), not a naive downscale of the 512. Tray icon follows the sheet's
mono variants for light/dark.

## 4. Visual & Wireframe Rule
BRAND-SHEET.md governs: clearspace, palette 60-30-10, mono variants on
matching backgrounds. About page places the primary lockup per sheet §2
geometry. No other visual change.

## 5. Technical Contracts & Data Schemas
- tauri.conf.json bundle.icon list unchanged in shape; file contents replaced.
- Asset provenance recorded in the phase walkthrough: source path + sha256 of
  each master used (the hash set Astrid computed in her logo verdict is the
  reference).

## 6. Test Strategy (TDD RGR)
RED: dimension/format check script over icons/ (expected sizes per platform,
ico/icns validity) run against the OLD set documents the contract. GREEN:
generate + wire. REFACTOR: none. Visual proof: About + tray + taskbar
screenshots at 16/32/48/180 render sizes compared against the sheet's claims.

## 7. Micro-Chunk Dispatch Units
| Chunk | Files | Budget |
|---|---|---|
| 3.1 | icons/ set generation + tauri.conf icon check | generated assets |
| 3.2 | tray icon wiring (tray.rs asset refs) | 1 file, <30 LOC |
| 3.3 | About logo/lockup + frontend favicon assets | 2 files, <40 LOC |

## 8. DoD Checklist
- [ ] Icon dimension/format report matches platform contract
- [ ] Screenshots: taskbar/tray/About render the new mark at small sizes legibly
- [ ] Provenance hashes recorded; zero local edits to Pesona art
- [ ] Changelog entries in all 4 language files
