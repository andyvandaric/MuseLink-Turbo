# Phase 02 — Serve-Default Exposure, Funnel Opt-In, Atomic Re-registration

## 1. Header Metadata
**Target Modul / File:** `muse-connector/src-tauri/src/tunnel.rs` + `muse-connector/src-tauri/src/core/tunnel_switch.rs` (Serve default, Funnel opt-in, provider switching) + Connection GUI exposure control (`muse-connector/src/pages/connection.tsx`)
**Author:** Zaki (designer/executor)
**Authoring CLI:** `museweb`
**Status:** APPROVED
**Created:** 2026-12-04
**Certified Confidence Score:** 97% (Gate 1 record suite -241)
- Depends on: Phase 01 contract stable (Wave 2 — single tunnel surface, not parallel)
- Evidence: trace Q3 (agent :10000 = public Funnel, AllowFunnel:true; siblings 7443/8443/8444 = tailnet Serve; VM node via DERP relay "nyc"); reconciliation E4 (audit-invisible death class, two equal sub-branches)

## 2. Objective & Scope
Make tailnet-only Serve the product DEFAULT for the agent port; make public Funnel an explicit owner opt-in with an honest exposure statement in the GUI; and make the Serve registration follow the dynamic effective port atomically after relocation. IN scope: provider-kind default for the agent port, the opt-in surface + copy, the relocation -> re-registration handoff, migration of existing funnel-configured installs (they keep working; the default changes for new state, existing owners see the opt-in state honestly). OUT of scope: the CONV-P02/P06 ladder's existence (it stays), non-agent ports, Tailscale account policy.

## 3. Architectural Design
Grounded facts (verified in source): tunnel.rs already implements both kinds — ProviderKind::Tailscale (funnel) and ProviderKind::TailscaleServe (serve) — behind one flow (tunnel.rs:580-601: `let funnel = settings.kind == ProviderKind::Tailscale`), with a shared relocate_https_port(cfg, port, configured_port, funnel) and an observe() verification that folds into the GUI note. Two asymmetries the design must respect, both read from source comments: (a) Funnel accepts only the legal public ports (the CONV-P06 candidate set [8443, 10000] exists precisely because of this), while Serve "accepts any port" (tunnel.rs:628); (b) an earlier relocation can persist a funnel-illegal value that the tunnel layer must heal (tunnel.rs:573). Design: (1) Default flip — new/persisted-default agent provider kind becomes TailscaleServe; the persisted desktop-state provider.kind is written by the product, so the flip is a default-value + migration-note change, not a transport rewrite. In `muse-connector/src-tauri/src/core/tunnel_switch.rs`, ensure `ProviderKind::Tailscale` default switching aligns with the Tailscale Serve default (`ProviderKind::TailscaleServe`) so switch flows never silently fall back to public Funnel. (2) Ladder interaction, dissected not assumed: under Serve the relocation ladder is no longer bound to the funnel-legal set — the ladder keeps its current candidate order as the first choices (stability for existing installs) and may fall through to any free port, which is exactly what Serve accepts; under Funnel opt-in the ladder stays restricted to the funnel-legal set and the GUI says why. The CONV-P02 effective-port invariant is untouched: whatever port wins is persisted and published as the effective port. (3) Atomic re-registration: relocation and mapping registration are one transaction from the client's perspective — the old mapping is not torn down until the new Serve mapping is observed live (observe() Ok), and tunnel-owner state is written only for the verified mapping; a failed re-registration leaves the previous mapping + a GUI-visible failure (phase-03 surface), never a silent half-state. (4) Funnel opt-in: a deliberate owner toggle whose copy states, in the active locale via language cells, that the agent becomes reachable from the public internet; the toggle state persists and is shown in the connection status. This phase closes the reconciliation's audit-invisible class for the default configuration: Serve traffic stays inside the tailnet, and the remaining sub-branch (ii) (client dialing a wrong port) is addressed by phase-04's client contract.

## 4. Visual & Wireframe Rule
The exposure control lives on the existing Connection page (src/pages/connection.tsx): a Serve/Funnel choice rendered as the current provider control, plus the opt-in confirmation copy when Funnel is chosen. No new page. All strings via the language-cell pattern; en/ko/zh/ja cells move together (CONV-P10 lesson: no value swaps).

## 5. Technical Contracts & Data Schemas
- desktop-state provider.kind default: "tailscale_serve" for new state (serialization exactly as persisted — fixture profile.rs:1058, `"kind":"tailscale_serve"`); an existing "tailscale" (funnel) value is preserved and surfaced as an active opt-in (no silent downgrade of an owner's explicit earlier choice, no silent continuation either — the GUI shows it, phase-03).
- tunnel-owner record: written only after observe() verifies the mapping; carries kind + https_port + backend port (127.0.0.1:18796-class) as today.
- Relocation contract: choose port (ladder per kind) -> apply mapping -> observe -> persist effective port + tunnel-owner -> only then retire the old mapping.
- Funnel legality guard: under opt-in, a non-legal funnel port can never be persisted (existing heal path at tunnel.rs:573 is the model).

## 6. Test Strategy (TDD RGR)
RED: (i) fresh-state default kind == serve; (ii) relocation under serve registers the new port's mapping before the old is retired (ordering asserted via the tunnel test seams); (iii) funnel opt-in persists only legal ports; (iv) failed observe() leaves the previous mapping + tunnel-owner untouched. GREEN via the existing tunnel.rs test patterns. Regression: CONV-P02/P06 suites (relocation, ladder, effective-port publication) all green.

## 7. Micro-Chunk Dispatch Units
- Chunk 2.1 — Default flip + persisted-state migration note + `tunnel_switch.rs` alignment. Anchors: workspace_path = muselink-turbo/muse-connector/src-tauri; ground_truth = tunnel.rs ProviderKind flow 580-601 + `core/tunnel_switch.rs` `ProviderKind::Tailscale` / `ProviderKind::TailscaleServe` switching + desktop-state writer; file_boundaries = `muse-connector/src-tauri/src/tunnel.rs` + `muse-connector/src-tauri/src/core/tunnel_switch.rs` + config/state sites only; template_contracts = existing ProviderKind enum + state JSON shape (kind string values unchanged, default switching aligned to `ProviderKind::TailscaleServe`).
- Chunk 2.2 — Ladder-per-kind + atomic re-registration ordering. Anchors: workspace_path = src-tauri; ground_truth = relocate_https_port + observe() + tunnel.rs:573/628 comments + CONV-P02/P06 acceptance record; file_boundaries = tunnel.rs only; template_contracts = chunk 2.1 state contract.
- Chunk 2.3 — Funnel opt-in GUI + honest exposure copy (all locales). Anchors: workspace_path = muselink-turbo/muse-connector (src + src-tauri i18n); ground_truth = connection.tsx provider control + language-cell pattern (CONV-P04/P10); file_boundaries = connection page + locale cells for the touched keys; template_contracts = en-purity guard must stay green.
- Chunk 2.4 — Migration + regression sweep: existing funnel installs surface as opt-in; CONV-P02/P06 suites re-run. Anchors: workspace_path = src-tauri + frontend; ground_truth = chunk 2.1-2.3 outputs; file_boundaries = tests + the migration note site only; template_contracts = preprod profile fixtures.

## 8. DoD Checklist
- [ ] Fresh default = Serve; `tailscale funnel status` shows no agent port on a default install
- [ ] Funnel reachable only via explicit opt-in with honest public-exposure copy in all locales
- [ ] Relocation drill (test-level): new Serve mapping observed before old retired; failure leaves prior mapping intact
- [ ] Ladder: Serve falls through beyond the funnel-legal set; Funnel opt-in stays restricted + GUI explains why
- [ ] CONV-P02/P06 regression suites green; effective-port invariant intact
- [ ] Gate 3 evidence: status captures + drill log + test counts in the walkthrough
