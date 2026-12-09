# Phase 01 — Async Exec Contract as the Primary Pattern

## 1. Header Metadata
**Target Modul / File:** `core/api.rs`, `core/exec_policy.rs`, `core/exec_runtime.rs` (muse-connector) + product docs (async exec contract)
**Author:** Zaki (designer/executor)
**Authoring CLI:** `museweb`
**Status:** APPROVED
**Created:** 2026-12-04
**Certified Confidence Score:** 98% (Gate 1 record suite -241)
- Depends on: nothing (Wave 1)
- Evidence: trace ranking #1 (408 TimedOut 60.049/60.487/60.061 ms — the cap as client experience); reconciliation E1–E3 (answered cap class)

## 2. Objective & Scope
Make submit -> poll -> fetch the primary, documented exec contract so long work never rides one held connection, and demote the 60-second cap to an internal job-policy detail. IN scope: the contract text (product docs + API behavior notes), the status-poll bound, conformance tests proving resumability, and the sync-path budget rule. OUT of scope: changing DEFAULT_TIMEOUT_SEC's value, the approval flow, the sandbox/policy engine.

## 3. Architectural Design
Grounded facts (verified in source, 2026-12-04): routes already exist — POST /agent/v1/exec (submit, returns the job view immediately; 202-class), GET /agent/v1/exec/{job_id} (status; supports wait_ms long-poll capped by MAX_STATUS_WAIT_MS, backed by a subscribe/watch channel), POST /agent/v1/exec/{job_id}/cancel (core/api.rs:740-742, agent_exec_submit / agent_exec_status / agent_exec_cancel). The job deadline is per-job policy: DEFAULT_TIMEOUT_SEC = 60 (core/exec_policy.rs:5), overridable per request via timeout_sec, enforced in core/exec_runtime.rs (ExecJobStatus::TimedOut). The failure the trace proved is contractual, not mechanical: clients treat a synchronous wait as the job, so a cap expiry (408) or a reset long-poll reads as "the lane died". The phase therefore: (a) documents the async contract as THE pattern, with the poll bound (wait_ms guidance) and the rule that a poll transport error is resumable by job_id and is never a job failure; (b) documents the sync budget — the blocking style is supported only for commands expected to finish well under the job deadline; (c) adds conformance tests at the API layer proving submit returns before completion, status-by-id is idempotent across repeated polls, and a job that outlives its deadline reports TimedOut as DATA in the status view (not as a transport failure).

## 4. Visual & Wireframe Rule
No GUI surface. The contract is expressed in developer docs and API responses only; any user-facing string touched follows the CONV-P04 language-cell pattern.

## 5. Technical Contracts & Data Schemas
- Submit: POST /agent/v1/exec -> immediate job view {job_id, status} (no waiting for completion).
- Poll: GET /agent/v1/exec/{job_id}?wait_ms=N with documented guidance N <= 20_000 and never above MAX_STATUS_WAIT_MS; repeated polls are idempotent; a dropped poll connection has no effect on the job.
- Fetch: the terminal status view carries the full result (exit code, stdout/stderr refs) — the same view the audit summarizes.
- Job deadline: timeout_sec per request; the default (60s) is internal policy. Clients that need longer request it explicitly at submit; the deadline is never discovered by dying against it.
- Sync budget rule (documented): blocking-style usage only for commands with expected duration < 50% of the job deadline.

## 6. Test Strategy (TDD RGR)
RED: API tests asserting (i) submit of a 5s job returns in <1s with a job_id; (ii) 50 sequential status polls of one job all return consistent views; (iii) a job with timeout_sec=2 running 5s ends with status TimedOut in the fetched view while the fetch itself succeeds. GREEN: contract doc + any minimal API adjustments the RED tests expose. Regression: existing exec suite (submit errors 400/403/429 shapes unchanged).

## 7. Micro-Chunk Dispatch Units
- Chunk 1.1 — Contract census + RED conformance tests. Anchors: workspace_path = muselink-turbo/muse-connector/src-tauri; ground_truth = core/api.rs routes 740-742 + exec_runtime.rs TimedOut path + trace ranking #1; file_boundaries = core/api.rs tests module only; template_contracts = existing API test harness (call() helper in api.rs tests).
- Chunk 1.2 — Contract documentation + minimal API adjustments the RED tests require. Anchors: workspace_path = muselink-turbo (docs + src-tauri); ground_truth = chunk 1.1 RED results; file_boundaries = docs (README/contract doc) + the exact api.rs/exec_runtime.rs sites the tests indict; template_contracts = existing error/view JSON shapes (no new shapes without a test).
- Chunk 1.3 — Poll-resume proof: a test that kills the poll connection mid-wait (client-side abort) and asserts the job completes and the result is fetchable by id. Anchors: workspace_path = src-tauri tests; ground_truth = subscribe/watch implementation in agent_exec_status; file_boundaries = tests only unless the proof indicts the subscribe path; template_contracts = chunk 1.1 harness.

## 8. DoD Checklist
- [ ] Async contract documented as the primary pattern, sync budget rule stated
- [ ] Conformance tests green: submit-immediate, poll-idempotent, TimedOut-as-data, poll-abort-resume
- [ ] Existing exec error shapes (400/403/429) unchanged and covered
- [ ] No change to DEFAULT_TIMEOUT_SEC's value or the approval flow
- [ ] Gate 3 evidence: test counts + the four conformance test names in the walkthrough
