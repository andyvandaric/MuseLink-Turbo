# Phase 03 — Honest GUI Connection Status (Desired vs Verified)

## 1. Header Metadata
**Target Modul / File:** Connection GUI status surface + `muse-connector/src-tauri/src/tunnel.rs` verify path wiring (`muse-connector`)
**Author:** Zaki (designer/executor)
**Authoring CLI:** `museweb`
**Status:** APPROVED
**Created:** 2026-12-04
**Certified Confidence Score:** 98% (Gate 1 record suite -241)
- Depends on: nothing (Wave 1, parallel with Phase 01)
- Evidence: trace Q1 (GUI ON = desired state, not per-request health) + Q3; server.log's own line "The tunnel is configured; the public origin is not verified yet" (tunnel.rs:1232) — the product already knows the distinction and does not surface it

## 2. Objective & Scope
Close the perception gap "status ON but calls die" from the product side: the Connection GUI must show desired state and verified health as two distinct facts — what the owner turned on, and what the product last verified (origin check + last request outcome, with times). IN scope: surfacing the existing verification state, recording last-check/last-request outcomes, the status copy. OUT of scope: new health-check machinery beyond wiring the existing verify path's results into the status model, notifications, remote dashboards.

## 3. Architectural Design
Grounded facts (verified in source): the status model already carries the distinction — service.rs holds `public_verified: Option<bool>` and `agent_public_verified` (service.rs:1038-1055, with carry-over semantics across status recomputation), a verify flow sets `status.public_verified = Some(success)` (service.rs:2298), and tunnel.rs already phrases both states ("The tunnel is configured; the public origin is not verified yet" for funnel; "Tailnet forwarding is configured (not exposed to the public internet); the connection is not verified yet" for serve, tunnel.rs:1232-1279). The gap is presentation + completeness: (a) the GUI collapses configured/verified into one ON; (b) verification results are not timestamped for display; (c) the last agent-request outcome (the thing that actually failed during the episodes) is not part of status at all. Design: the status model gains display-ready fields (verified state + last-verified-at + last-request outcome summary) fed by the existing verify path and by the API layer's request outcomes; the Connection page (src/pages/connection.tsx, src/components/agent-connection.tsx, status-badge.tsx) renders two rows — Desired (owner's switch, as today) and Verified (last check result + time; last request result + time) — with states: verified-ok, verified-failed, not-yet-verified. A failed or stale verification can never render as a plain healthy ON. Staleness rule: a verification older than the current mapping's birth (e.g., pre-relocation) displays as not-yet-verified for the current mapping.

## 4. Visual & Wireframe Rule
Two-row status block on the existing Connection page; the badge component gains the verified dimension without changing the page layout's structure. Copy via language cells in all shipped locales; the words "configured" and "verified" are never used interchangeably in any locale (CONV-P10 discipline).

## 5. Technical Contracts & Data Schemas
- Status view (existing struct, extended): desired_enabled (existing), public_verified / agent_public_verified (existing), plus last_verified_at, last_request_at, last_request_outcome (ok | http-<code> | transport-error) — additive fields only, no renames.
- The API layer records the last agent request outcome at the same point the audit row is written (audit.rs is the seam — outcome data, never payloads).
- Concurrency / lock-contention guardrail: recording `last_request_outcome` and `last_request_at` in `core/audit.rs` / `core/api.rs` MUST use non-blocking synchronization (atomic fields, `try_lock`, or a decoupled/channel update) so the `/agent/v1/exec` hot path never blocks on GUI state locks.
- The verify path runs on: connection start, mapping change (phase-02 handoff), and manual refresh from the GUI.

## 6. Test Strategy (TDD RGR)
RED: (i) status after start with an unverified origin renders not-yet-verified (not ok); (ii) a failed verify renders verified-failed with its timestamp; (iii) a relocation resets the current mapping's verified display to not-yet-verified until re-verified; (iv) a failed agent request updates last_request_outcome. GREEN via service.rs status tests + component tests. Regression: existing status/connection suites green; en-purity guard green.

## 7. Micro-Chunk Dispatch Units
- Chunk 3.1 — Status model: verification timestamps (last_verified_at) on the existing verified fields. Anchors: workspace_path = muselink-turbo/muse-connector/src-tauri; ground_truth = service.rs 1038-1055/2298 (verified fields + verify write point); file_boundaries = service.rs only; template_contracts = existing status JSON shape (additive fields).
- Chunk 3.2 — Last-request outcome seam: last_request_at + last_request_outcome recorded where the audit row is written. Anchors: workspace_path = muselink-turbo/muse-connector/src-tauri; ground_truth = core/audit.rs write point + the api.rs request path (`/agent/v1/exec`) that produces the outcome; file_boundaries = core/audit.rs + core/api.rs outcome hook only; template_contracts = chunk 3.1 field names (outcome values: ok | http-<code> | transport-error) + non-blocking / atomic / `try_lock` or decoupled update guardrail so `/agent/v1/exec` hot path never blocks on GUI state locks.
- Chunk 3.3 — GUI two-row rendering + badge dimension. Anchors: workspace_path = muselink-turbo/muse-connector/src; ground_truth = connection.tsx + agent-connection.tsx + status-badge.tsx current rendering of the single ON; file_boundaries = those three components + locale cells; template_contracts = chunk 3.1/3.2 field names.
- Chunk 3.4 — Staleness + relocation reset wiring (consumes phase-02's mapping-change signal; standalone-safe default if phase-02 has not landed: reset on any tunnel-owner rewrite). Anchors: workspace_path = src-tauri + src; ground_truth = tunnel-owner write points; file_boundaries = service.rs status recomputation + the reset hook; template_contracts = chunk 3.1-3.3 contracts.

## 8. DoD Checklist
- [ ] GUI shows Desired and Verified as separate facts, with times
- [ ] Broken mapping renders verified-failed; fresh mapping renders not-yet-verified — never a bare healthy ON
- [ ] Last agent request outcome visible with its time
- [ ] Copy distinguishes configured vs verified in every locale; en-purity guard green
- [ ] Gate 3 evidence: screenshots against forced states (ok / failed / unverified) in the walkthrough
