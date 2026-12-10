# Phase 01 — Tunnel Auto-Heal: Public Probe + Heal Ladder

## 1. Header Metadata
**Target Modul / File:** `core/service.rs` (supervisor), `src/tunnel.rs` (observation + funnel apply), `lib.rs` (probe extraction), `updater.rs` untouched
**Author:** Daan Soedirman (architect)
**Status:** DRAFT — Gate 1 self-audit 96% (pending R1 reaudit)
**Created:** 2026-12-10
- Depends on: R1 funnel failure-mode research (reaudit input); Wave 1 (no phase dependency)
- Evidence: R2 supervisor map (service.rs:42-44,1458-1582,1590-1837; tunnel.rs:802-816,830-949,1453-1638); R3 live discrimination (hairpin false-green proven; re-apply no-op; WARP client-leg caveat)

## 2. Objective & Scope
Make the supervisor verify the public path end-to-end and heal origin-side faults by itself, replacing today's false-green (CLI online+configured => Health::Up with a "not verified yet" note). IN scope: anti-hairpin public probe wired into the supervisor cycle, heal-state machine + ladder, verified-state plumbing into the existing snapshot/GUI fields, lock-hygiene and offline-path CLI-write reduction. OUT of scope: GUI redesign (-241 Phase 03 owns surfaces), provider changes, token/credential handling, ACS changes (Phase 02), string renames (Phase 03).

## 3. Architectural Design
Current flow (R2-verified): `spawn_supervisor` loop (service.rs:1458) -> `supervise_with` brief lock to extract (generation, port, kind, https_port), drop lock, unlocked probe closure (localhost health + two CLI status reads), `finish_observation` re-locks and reconciles under the runtime mutex; offline-but-configured owned mappings re-enter `tunnel.start()` every cycle (reads only with existing mapping, up to 5 CLI status calls/cycle); Borrowed mappings never heal; public path never probed (only manual GUI command `test_public_connection`, lib.rs:1055-1287, whose reqwest client inherits env proxy). Design: (a) extract the manual probe into a reusable helper with explicit `.no_proxy()` client, ~5s timeout, stage-tagged errors, credential via existing `agent_probe_context`/legacy token paths; target from `observation.url`+https_port; (b) make it hairpin-proof — resolve the funnel hostname through public DNS (DoH, cached 240s) and connect to the public address with SNI/hostname pinned (reqwest `resolve`), since same-host resolution returns the tailnet IP and cannot observe edge death; (c) run probe + ladder decision in the unlocked zone of `supervise()` before `finish_observation`; (d) ladder (ACS watchdog template): streak>=3 probes AND degraded age>=600s before rung 1 `tailscale debug break-derp-conns` + `restun` (R1/#19981), rung 2 after cooldown `tailscale up`, rung 3 `tailscale down`+`up`, rung 4 force re-apply owned funnel mapping (off->start next cycle; Borrowed mappings surface degraded only, never offline), rung 5 temporary `force-prefer-derp` to the ingress region with auto-revert plus best-effort Windows service restart (failure logged + degraded copy, no spam), then 30-min retry cadence; probe failures are classified `HOST_EGRESS_SUSPECT` when route/proxy preflight (Phase 02) indicts local egress, and that class never offlines mappings; any HTTP response from the public probe resets the ladder; (e) observation plumbing: add tri-state `public_verified: Option<bool>` to `TunnelObservation` (all constructors updated), plumbed through `publish()` into the existing `TunnelStatus.public_verified/agent_public_verified` snapshot fields; `Some(false)` downgrades health to Degraded (not Down) while node CLI is online; (f) lock hygiene: probe and ladder CLI executions stay outside the runtime mutex; offline-configured cycles stop re-entering `tunnel.start()` writes/reads beyond one observe; reconcile under lock keeps only in-memory state mutation + publish.

## 4. Visual & Wireframe Rule
No new GUI. Existing Connection page verified/degraded states consume the new fields; any new note copy follows the CONV language-cell pattern in all locales (en/zh/ja/ko), en-purity gate applies.

## 5. Technical Contracts & Data Schemas
- Probe: funnel mode only, when observation is `configured && online`; cadence <=1 per supervisor cycle and >=60s apart; alive = any HTTP response (expected 401 unauthenticated or 200 with probe credential) from the public address; DNS cached with TTL; errors stage-tagged (dns/connect/tls/http) in logs.
- Ladder decision is a pure function of (consecutive_failures, degraded_since, last_heal_at, now, owned/borrowed) -> next action + cooldown; unit-tested without network or CLI.
- `public_verified: Option<bool>`: None = unknown (preserve previous snapshot value), Some(true/false) = authoritative current probe; reset on generation/url/credential change (existing reset sites remain).
- Borrowed/manual mappings: never `off`, never down/up on their behalf; heal actions limited to owned (`Created`) mappings plus `tailscale up` session refresh.
- No new endpoints; no client-visible request-shape change; probe credential scope unchanged (health only).

## 6. Test Strategy (TDD RGR)
RED: ladder decision table tests (streak/age/cooldown/borrowed/reset); probe URL/DNS-parse pure tests (DoH JSON -> address selection, url join validation); observation plumbing tests (Some(false) -> Degraded + snapshot fields; None preserves). GREEN: implement probe extraction + ladder + plumbing. Regression pins that must stay green or be explicitly adapted with named reason: `supervisor_recovers_after_six_failures_and_preserves_manual_mapping` (exact CLI-args assertion — adapt only if probe adds CLI calls in that path, and say so), `slow_observation_does_not_delay_controls_or_restore_old_state`, `public_result_survives_polling_but_cannot_cross_a_restart`, `agent_public_result_is_separate_and_expires_on_credential_change`, `only_confirmed_created_mappings_are_removed` (write counts), relocation suite, `cli_timeouts_and_redacted_timeout_messages`. Drill: E2E-R1 in a test window.

## 7. Micro-Chunk Dispatch Units
- Chunk 1.1 — Probe extraction + verified plumbing. Anchors: workspace_path = `muselink-turbo/muse-connector/src-tauri`; ground_truth = R2 map + `lib.rs:1055-1337` manual probe + `tunnel.rs:93-123,1530-1638`; file_boundaries = `lib.rs` (extract helper), `tunnel.rs` (observation field), `service.rs` (publish plumbing); template_contracts = existing `TunnelStatus` snapshot fields + `matches_agent_health`.
- Chunk 1.2 — Heal ladder state machine + owned-only force re-apply. Anchors: workspace_path = same crate; ground_truth = ACS watchdog `heal_platform.go` streak/age pattern + `heal_ninerouter.go` budget pattern (read-only reference); file_boundaries = `service.rs` (heal state on controller, unlocked decision), `tunnel.rs` (force re-apply entry for Created only); template_contracts = existing `run_cli` timeouts/redaction.
- Chunk 1.3 — Lock hygiene + offline-path reduction. Anchors: workspace_path = same crate; ground_truth = R2 lock map (service.rs:1511-1837, tunnel.rs:830-949); file_boundaries = `service.rs`, `tunnel.rs` only; template_contracts = pinned supervisor tests above.
- Chunk 1.4 — Drill + evidence package (E2E-R1 in approved window; WARP A/B result labeled as client-leg caveat, not origin verdict). Anchors: workspace_path = repo root; ground_truth = chunks 1.1-1.3 + R3 matrix; file_boundaries = tests/logs only unless drill indicts code; template_contracts = chunk 1.2 stage-tagged log lines.

## 8. DoD Checklist
- [ ] Public probe runs in supervisor cycles (unlocked, `.no_proxy()`, anti-hairpin) with stage-tagged outcomes logged
- [ ] Ladder decisions unit-tested (streak+age gate, cooldowns, borrowed-never-offlined, reset on success)
- [ ] `public_verified` tri-state plumbed to snapshot/GUI fields; probe-dead publishes Degraded, never bare Up
- [ ] No funnel CLI writes on offline-but-configured cycles beyond one observe; pinned supervisor/tunnel tests green (adaptations named)
- [ ] E2E-R1 drill record attached (detection time, rung sequence, recovery) for Gate 3
- [ ] Gate 3 evidence: test counts + probe/ladder test names in the walkthrough
