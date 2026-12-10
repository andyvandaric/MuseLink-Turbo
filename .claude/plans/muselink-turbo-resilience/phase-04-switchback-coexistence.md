# Phase 04 — Egress Coexistence: Switchback App-Only Scope Contract

## 1. Header Metadata
**Target Modul / File:** Switchback repo `opencode-unlimited/src/{warp_keeper.py,ouc_firewall.py,zen_proxy.py,doctor.py}` (implementation home decided at Gate 2 — reference repo today); MuseLink consumers: `tunnel.rs` Doctor + supervisor probe classification; ACS consumers: Phase 02 chunk 2.3
**Author:** Daan Soedirman (architect)
**Status:** DRAFT — Gate 1 self-audit 93% (pending R5 mechanism audit)
**Created:** 2026-12-10
- Depends on: R5 audit (chunk 4.0); Wave 2 (after Phase 01 probe contract)
- Evidence: Switchback v5.0 UI (App-Only scope claim, proxy :41987, kill-switch enabled, PATH: Not First); README:63-65 (Windows = Full TUN requirement for /64 rotation; Linux = isolated proxy); R3 live routing (WARP fragments capture funnel/DERP/controlplane destinations; tailscaled inherited HTTPS_PROXY=127.0.0.1:41987); R1 H2 (WARP/proxy environmental binding as funnel-death mechanism)

## 2. Objective & Scope
Make "app-only" true at the routing layer, not only in UI copy, so OpenCode keeps its WARP rotation while coexisting daemons (tailscaled, muse-connector, ACS daemon/gateways) are never silently captured, proxied, or firewall-blocked by Switchback. IN scope: a written process-scope contract (enrolled vs bypassed executables), enforcement changes in Switchback's keeper/firewall/proxy wiring, daemon-side treatments (tailscaled-env, NO_PROXY scoping, bind-to-interface-by-route option), and cross-app diagnostics that name the capturing layer. OUT of scope: Switchback rotation/guard logic, WARP account/model changes, OS routing redesign, forcing any user's VPN/WARP choice.

## 3. Architectural Design
Root cause pattern (R3-proven): on Windows, Switchback requires WARP Full TUN for /64 rotation, so the WARP adapter installs destination fragments covering most public IPv4; "app-only" is then approximated by (a) forcing OpenCode through the keeper proxy and (b) firewall kill-switch rules — while every non-enrolled process's traffic still follows destination routes into WARP, and any process inheriting the session proxy env (as tailscaled demonstrably did) is at the mercy of the proxy's CONNECT policy. UI copy therefore overclaims. Design: (1) explicit scope registry — enrolled set (OpenCode desktop/CLI paths) vs guaranteed-bypass set (tailscaled.exe, muse-connector.exe, acs.exe and its gateways), stored once and consumed by keeper, firewall, Doctor, and MuseLink/ACS diagnostics; (2) enforcement at the right layer per class: WARP split-tunnel exclusions for tailnet/CGNAT/DERP/control ranges so bypassed daemons never enter the tunnel by destination; firewall kill-switch rules program-scoped to enrolled binaries only (never blanket CLI egress); proxy env injected only into enrolled process launches, never session-wide; (3) daemon treatments: tailscaled-env.txt NO_PROXY for `*.tailscale.com`/`*.ts.net` and optional `TS_BIND_TO_INTERFACE_BY_ROUTE=true` where a full-tunnel VPN forces interface binding (R1/#22772 pattern), documented as operator-visible config with Doctor readout; (4) MuseLink supervisor consumes scope state only as classification input (`HOST_EGRESS_SUSPECT` with named layer: warp-route / env-proxy / firewall), never as a heal action — healing bounded daemons must not fight Switchback by toggling WARP; (5) Linux/isolated-proxy mode is the reference semantics to converge Windows toward where rotation mechanics allow.

## 4. Visual & Wireframe Rule
Switchback UI scope copy must match enforced reality (consumer: its own dashboard; MuseLink Doctor may surface a one-line coexistence status). No new pages in either app; copy via existing i18n patterns in each repo.

## 5. Technical Contracts & Data Schemas
- Scope registry: single source listing enrolled/bypassed executable paths; every enforcement point (routes exclusion, firewall rule, env injection) derives from it — no second hardcoded list.
- Bypass guarantee: for bypassed daemons, (i) no destination route into WARP for tailnet/CGNAT/DERP/control/funnel ranges, (ii) no program firewall block, (iii) no session proxy env inheritance required for correct operation (NO_PROXY covers them if env present).
- Enrolled guarantee preserved: OpenCode egress via WARP with /64 rotation and fail-closed behavior unchanged when scope = App-Only; Full-system mode remains an explicit user choice that relaxes bypass guarantees (documented, surfaced in Doctor).
- All Switchback network mutations remain operator-visible and reversible (rules/exclusions/removals enumerated in repair logs).

## 6. Test Strategy (TDD RGR)
RED: scope-contract tests (registry -> generated firewall rules program-scoped; exclusion list contains tailnet/CGNAT/DERP/control ranges; env injection only into enrolled launches); route-ownership fixtures (Find-NetRoute-style parse for funnel/DERP/control IPs). GREEN: minimal keeper/firewall/proxy changes. Regression: Switchback rotation/guard suites (`tests/`), MuseLink supervisor pins (Phase 01), ACS transport tests (Phase 02). Live proof: E2E-R5 matrix rows with Switchback in App-Only and Full modes, WARP on/off.

## 7. Micro-Chunk Dispatch Units
- Chunk 4.0 — Mechanism audit + scope contract sign-off (R5 output folded into §3 facts; registry schema decided). Anchors: workspace_path = `04-reference-repos/opencode-unlimited`; ground_truth = R5 file:line map + live route/firewall inventory; file_boundaries = docs/contract only; template_contracts = Switchback doctor output formats.
- Chunk 4.1 — Switchback enforcement: registry-driven exclusions + program-scoped firewall + enrolled-only env injection. Anchors: workspace_path = Switchback repo (implementation home per Gate 2 decision); ground_truth = chunk 4.0 contract; file_boundaries = `src/ouc_firewall.py`, `src/warp_keeper.py`, `src/zen_proxy.py` (+ tests); template_contracts = existing keeper repair-log lines.
- Chunk 4.2 — Consumer integration: MuseLink Doctor/probe classification reads scope state; ACS startup NO_PROXY augmentation aligns with registry bypass set. Anchors: workspace_path = muselink-turbo + ACS src (ACS part gated by lane-split lock); ground_truth = Phase 01 probe stages + Phase 02 diagnostics; file_boundaries = named diagnostics/transports only; template_contracts = Phase 01/02 copy patterns.
- Chunk 4.3 — Coexistence drill + matrix sign-off (E2E-R5): App-Only and Full modes x WARP on/off on the production PC; OpenCode rotation smoke + funnel public probe + ACS Serve publish all recorded. Anchors: workspace_path = repo roots; ground_truth = chunks 4.1-4.2; file_boundaries = evidence only; template_contracts = Phase 02 E2E-R2 record format (extended, not duplicated).

## 8. DoD Checklist
- [ ] Scope registry exists once; firewall/proxy/env enforcement derives from it (tests prove program scope)
- [ ] Bypass daemons: route + firewall evidence shows no WARP capture and no block for tailnet/CGNAT/DERP/control destinations
- [ ] Enrolled OpenCode: WARP rotation + fail-closed behavior intact (existing suites green)
- [ ] UI copy in both apps matches enforced scope (App-Only claim verified or corrected)
- [ ] E2E-R5 matrix record complete for Gate 3
- [ ] Gate 3 evidence: test counts + matrix record in the walkthrough
