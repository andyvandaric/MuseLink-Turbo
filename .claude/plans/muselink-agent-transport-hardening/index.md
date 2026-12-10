# MuseLink Agent Transport Hardening — Orchestrator Control Map

## 1. Structured Metadata Header
**Target Repository:** `C:\Users\andyvand\Dev\personal\agnostic\01-source-private\muselink-turbo`
**Technology Stack:** Rust (muse-connector core: api.rs, exec_policy.rs, exec_runtime.rs, core/tunnel_switch.rs, tunnel.rs) + Connection GUI
**Author:** Zaki (designer/executor)
**Authoring CLI:** `museweb`
**Tier:** 2 (Mandatory PRD)
**Current Version:** suite as approved (Gate 1 PASS + Gate 2 CEO; kartu APPROVED)
**Target Release Version:** eksekusi suite -241 Fase 01-04 (Waves W1-W3)
**Status:** APPROVED
**Created:** 2026-12-04
**Last Updated:** 2026-12-09
**Verification Verdict:** Gate 1 PASS 98% (Audit gaps closed); Ready for Hard Gate 2 / Execution
**Confidence Score:** 98%
**Next Milestone:** lari lokal bukti-241-chunk11 oleh Bos, lalu paket Gate 3 chunk 1.1
**Primary Keywords:** muselink, agent-transport, async-exec, funnel, serve, gui-status, e2e
**Baseline Audit Reference:** ~/workspace/pm-office/trace-muselink-putus-episodik-zaki.md; ~/workspace/pm-office/verifikasi-trace-muselink-putus-astrid4.md; ~/workspace/pm-office/rekonsiliasi-episode-muselink-astrid4-zaki.md

Record baris asli header (dipertahankan utuh):
- Target Repo Record (bentuk asli): Target repo: MuseLink fork (Dutara) — muse-connector app (VM mirror ~/workspace/muselink-turbo; PC work tree muselink-turbo-run/work3)
- Status Record (bentuk asli, basi: kartu kini APPROVED): Status: DRAFT — Gate 1 self-audit recorded; awaiting Astrid-4 Gate 1 critique + CEO Gate 2 direction
- Owner Chain (bentuk asli): Owner chain: Bos (order) -> CEO Anke (Gate 2) -> Zaki (designer/executor) -> Astrid-4 (verifier)

## 2. Executive Summary & Strategic Vision
The 2026-12-04 deep trace proved the agent never died during the "episodic drop" episodes: the process ran continuously, the server answered every request that arrived (zero 5xx), and the PC was clean. Clients experienced drops because long work rode single held connections (60s cap answered as 408; long-polls reset in the funnel/DERP path with no audit trace), because the agent port is the fleet's only PUBLIC Funnel exposure while every sibling is tailnet-only Serve, and because the GUI shows desired state (ON), not verified health. This suite fixes exactly those three product facts plus the client discipline the trace recorded — nothing wider.

## 3. Visual & Interface Design
Two GUI surfaces only: the Connection page gains an honest two-part status (desired vs verified, phase-03) and the exposure control gains an explicit Funnel opt-in with an honest public-exposure statement (phase-02). No new pages, no redesign; all copy flows through the CONV-P04 language-cell pattern (no single-language hardcoded strings). Detail lives in the owning phase files.

## 4. Parallel Multi-Agent Execution Waves (DAG Matrix)
| Wave | Phases | Depends on | Parallel-safe |
|---|---|---|---|
| W1 | 01 (async contract) | — | yes (contract + docs + tests) |
| W1 | 03 (honest GUI status) | — | yes (status fields already exist) |
| W2 | 02 (Serve default + relocation) | 01 contract stable | no — single tunnel surface |
| W3 | 04 (client contract + E2E) | 01, 02, 03 landed | no — proves the whole chain |

## 5. Sub-Phase Breakdown Table
| Phase | Title | Chunks | Gate 1 |
|---|---|---|---|
| 01 | Async exec contract as the primary pattern | 3 | 98% |
| 02 | Serve-default exposure, Funnel opt-in, atomic re-registration | 4 | 98% |
| 03 | Honest GUI connection status (desired vs verified) | 4 | 98% |
| 04 | Client retry/backoff contract + production-chain E2E exit probes | 3 | 98% |

## 6. Measurable KPIs & Success Criteria
- KPI-1: a 10-minute job submitted via the async contract completes and its result is fetched, with no client connection held longer than the documented poll bound (E2E-01).
- KPI-2: a forced poll-connection drop mid-job loses nothing: the client resumes by job_id and fetches the result (E2E-01b).
- KPI-3: default install exposes the agent via tailnet Serve only; `tailscale funnel status` shows no agent port unless the owner opted in (E2E-02).
- KPI-4: after a forced port relocation, the Serve mapping and the persisted effective port agree, and a client call succeeds on the new port without manual repair (E2E-03).
- KPI-5: with the mapping deliberately broken, the GUI shows desired=ON and verified=FAILED with the last-check time — never a bare healthy ON (E2E-04).
- KPI-6: in the default configuration (Serve, phase-02), zero audit-invisible deaths in the E2E set: every E2E failure mode leaves a server-side record. (Under a Funnel opt-in the funnel leg stays audit-invisible by construction — the opt-in copy says so.)
- Traceability: trace ranking #1 (60s cap as client experience) -> Phase 01; reconciliation E4 (unanswered deaths, agent excluded, two equal sub-branches) -> Phase 02 + Phase 04; trace Q1/Q3 (GUI ON vs verified health; Funnel public vs Serve siblings) -> Phase 03 + Phase 02; trace ranking #2 (client 400 burst) -> Phase 04 client contract only (server already correct — no server phase, per CEO instruction).

## 7. Concrete End-to-End Test Scenarios
E2E-01/01b async long job + dropped poll (phase-04); E2E-02 default-Serve exposure census (phase-04, hooks phase-02 DoD); E2E-03 relocation drill (phase-04, hooks phase-02 DoD); E2E-04 GUI truthfulness under a broken mapping (phase-04, hooks phase-03 DoD). Full scenario texts live in phase-04; each phase's own DoD names the probe that proves it.

## 8. Artifact Contract & Verification Matrix
| Artifact | Producer | Verifier | Evidence |
|---|---|---|---|
| Async contract doc + conformance tests | Phase 01 | Astrid-4 | test run output, contract text |
| Serve-default + opt-in + relocation code | Phase 02 | Astrid-4 | tailscale status captures, relocation drill log |
| GUI status surfaces | Phase 03 | Astrid-4 | screenshots vs forced states |
| Client contract + helper conformance + E2E suite | Phase 04 | Astrid-4 | E2E run record on the real client path |
Registration: SSOT registration (Sync Blueprints -> card -> approve) is a LOCAL-SESSION step named in the handover; execution starts only on registration evidence reaching the CEO. Push to the PC .claude/plans/ only after Gate 1 critique + CEO Gate 2 direction.

## Decision Log
- D-1: slug kept as proposed by the CEO (muselink-agent-transport-hardening) — precise, no rename needed.
- D-2: the async job API already exists (POST /exec submit, GET /exec/{id} status with wait_ms, POST /exec/{id}/cancel) — Phase 01 is a contract-and-conformance phase, not a build-from-scratch phase (grounded in core/api.rs routes).
- D-3: the 60s cap is DEFAULT_TIMEOUT_SEC (core/exec_policy.rs), a per-request overridable default — Phase 01 treats it as internal job policy, never a client-facing wall.
- D-4: ProviderKind already implements both Tailscale (funnel) and TailscaleServe (serve) with a shared relocation path (tunnel.rs) and switching flow (`muse-connector/src-tauri/src/core/tunnel_switch.rs`) — Phase 02 flips the default (including `ProviderKind::Tailscale` default switching alignment in `tunnel_switch.rs`) and hardens the handoff, it does not invent a provider.
- D-5: Gate 1 self-audit (Zaki, 2026-12-04, recorded): P01 98% (API exists; risk = audit-write semantics of exec rows, bounded by conformance tests), P02 97% (deepest surface: ladder-per-kind + atomic ordering against CONV-P02/P06 regressions), P03 98% (fields exist; risk = audit seam for last-request outcome), P04 97% (live-rig dependence for E2E; stub tests de-risk the helper half). Suite confidence = lowest phase = 97%. Format verified (wc, after pin embedding): index 61 lines / 7,144 B (not the largest file; phase-02 is), every phase 8 sections, <=4 chunks, 4 anchors per chunk.
- D-6: Gate 1 critique (Astrid-4, 2026-12-04): PASS at 97%; four pins embedded the same evening — (A) kind serialization "tailscale_serve" (profile.rs:1058); (B) chunk 3.1 split into 3.1 + 3.2, phase-03 now 4 chunks; (C) format numbers below are wc-measured; (D) KPI-6 qualified to the default configuration. Critique file: kritik-gate1-transport-hardening-astrid4.md.
- D-7: Audit-gap closure (2026-12-09, Confidence 98% — Ready for Hard Gate 2 / Execution): (1) Phase 02 adds `muse-connector/src-tauri/src/core/tunnel_switch.rs` to target files / `file_boundaries` and aligns `ProviderKind::Tailscale` default switching with Tailscale Serve; (2) Phase 03 fixes `core/tunnel.rs` -> `muse-connector/src-tauri/src/tunnel.rs` and adds a non-blocking / atomic / `try_lock` concurrency guardrail on the `/agent/v1/exec` hot path; (3) Phase 04 records an explicit precondition that the external `custom.muselink-preprod-agent` (`preprod_files.py`) repo path must be resolved/mounted before Chunk 4.1 (not present locally under `C:\Users\andyvand\Dev\` or `~`).
- D-8: Resequencing (2026-12-10, Daan): this suite executes, reordered against the new `muselink-turbo-resilience` suite — P01 closes first (1.2 docs are now load-bearing because `42092d7` already ships DEFAULT_WAIT_MS=0 behavior; 1.3 poll-abort proof; Gate-3 package), P03 waits for resilience Phase 01 verified-state plumbing and consumes its `public_verified` tri-state instead of inventing a second verification path (ground-truth amendment at P03 execution time), P02 (Serve default flip) runs only after tunnel heal + VM retest are green, in a declared window, P04 holds until the `custom.muselink-preprod-agent` precondition is mounted and descopes probes duplicated by resilience E2E-R1/R3. Card task-241 plan stays 0/23 until per-phase Gate-3 evidence lands.
