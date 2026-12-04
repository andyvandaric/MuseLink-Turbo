# Phase 01 — Identity Strings & Product Name Surfaces

## 1. Header Metadata
- Phase: P1 of 5 · Wave W1 · Gate 1 self-audit: 98%
- Depends on: nothing (entry phase) · Blocks: P2 (final name forms feed the identifier)

## 2. Objective & Scope
Every user-visible product-name string says Dutara. In scope: tauri.conf.json
`productName` and window title; the window-title base in profile.rs
(`window_title`, incl. localized suffix logic, which stays); tray menu/header
strings; the About page (name, version block, links); NSIS installer strings
(product name, shortcuts); frontend chrome strings that hardcode the product
name (messages.ts and components, all 4 locales). Out of scope: bundle
identifier (P2), binary name (P4), code identifiers/namespaces, changelog
history, LICENSE, README fork notice.

## 3. Architectural Design
String replacement follows the existing i18n pattern: frontend strings go
through messages.ts (4 locales, en source for the name forms), backend strings
through Language::text quadruples where they already exist. The name itself is
a constant, not a translated word: "Dutara" is identical in all locales; only
surrounding prose localizes. The expansion "Distributed Utility for Task
Automation and Remote Agents" appears once per surface that shows a tagline
(About, installer welcome), in English as the official form.

Surface inventory (grounded by grep on the current tree; the residue test
in section 6 runs against exactly this list):
| Surface | File(s) | Name form today |
|---|---|---|
| Bundle product name | tauri.conf.json productName | "MuseLink" |
| Window title base | profile.rs window_title() | "MuseLink" (+ suffix rules) |
| Tray header/tooltip | tray.rs | language.text quadruples |
| File dialogs | lib.rs (language.text titles) | per-locale prose |
| About page | src/pages/about.tsx + messages.ts | name + tagline |
| Installer | tauri.conf.json bundle.windows.nsis | product name + shortcuts |
| Frontend chrome | messages.ts + components | hardcoded name strings |

## 4. Visual & Wireframe Rule
No layout changes. Any surface whose screenshot exists in README previews is
re-captured only if the name is visible in it; capture list is a DoD item,
not a design task.

## 5. Technical Contracts & Data Schemas
- tauri.conf.json: productName "Dutara"; app.windows[0].title "Dutara".
- profile.rs window_title base: "Dutara" + existing suffix rules unchanged.
- No config/schema change; desktop-state.json untouched by this phase.

## 6. Test Strategy (TDD RGR)
RED: a grep-based residue test script listing "MuseLink" hits on the phase's
surfaces (expected non-empty before, zero after, allowlist: LICENSE, README
fork notice, CHANGELOG history, upstream URLs in code comments). GREEN: apply
renames. REFACTOR: none. Existing suite must stay green (frontend build + tsc).

## 7. Micro-Chunk Dispatch Units
| Chunk | Files | Budget |
|---|---|---|
| 1.1 | tauri.conf.json + profile.rs title base | config-class, <20 lines |
| 1.2 | tray.rs strings + lib.rs dialog titles | 2 files, <60 LOC |
| 1.3 | messages.ts name forms (4 locales) | 1 file, <40 LOC |
| 1.4 | About page + NSIS/installer strings | 2 files, <60 LOC |

## 8. DoD Checklist
- [ ] Residue grep report: zero non-allowlist "MuseLink" on P1 surfaces
- [ ] Frontend build + tsc green; cargo check green
- [ ] Screens: window title, tray, About show Dutara (evidence to verifier)
- [ ] Changelog entries in all 4 language files (repo rule)
