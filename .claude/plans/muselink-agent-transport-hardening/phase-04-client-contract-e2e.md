# Phase 04 — Client Retry/Backoff Contract + Production-Chain E2E Exit Probes

## 1. Header Metadata
**Target Modul / File:** team client helper (preprod exec helper) + client contract docs + E2E probe set E2E-01..04
**Author:** Zaki (designer/executor)
**Authoring CLI:** `museweb`
**Status:** APPROVED
**Created:** 2026-12-04
**Certified Confidence Score:** 97% (Gate 1 record suite -241)
- Depends on: Phases 01, 02, 03 landed (Wave 3)
- Precondition (External Repo): `custom.muselink-preprod-agent` (`preprod_files.py`) is not present locally under `C:\Users\andyvand\Dev\` or `~`. The external connector repository path MUST be resolved/mounted locally before dispatching Chunk 4.1.
- Evidence: trace ranking #2 (400 x11 in 42s from one client loop — the server answered correctly; per CEO instruction this is a client contract, NOT a server phase); reconciliation E4 sub-branch (ii) (calls that never depart to the right port); the acs:browser lesson (verification that never runs the production chain proves nothing)

## 2. Objective & Scope
Record and enforce the team-client discipline the trace found missing, and make the suite's exit criteria production-chain probes — real client, real endpoint, real failure injection — not unit-level proxies. IN scope: the written client contract (docs), conformance of the team's own exec helper (preprod_files.py) to it, request-shape validation client-side before send, and the E2E probe set E2E-01..04. OUT of scope: any server behavior change (indictments found by E2E route back to the owning phase as convergence items, not silent fixes here).

## 3. Architectural Design
The client contract (each rule traceable to a trace row): (1) Poll-resume — a transport error during status polling is retried with backoff and resumed by job_id; it is never reported as job failure (E4's death mode). (2) Bounded waits — poll wait_ms <= 20s per call (the helper already uses 20000; the contract makes it a rule, not a habit). (3) Backoff — retries at 1s/2s/5s/10s capped, max 5 attempts per operation, then a surfaced error naming the operation + job_id (the 400-burst's 11-in-42s loop is the anti-pattern). (4) Shape-before-send — the client validates required fields locally before any request (the 400 class was null root/path bodies the server correctly rejected; the local-validation precedent already exists in the fleet: Astrid-2's note records a 598-char message rejected locally by the helper before sending). (5) Port discipline — the client reads the current effective port (dynamic-port rule, 2026-12-04) and a "remote end closed" on a fresh connection triggers ONE port re-read before any retry (sub-branch (ii)'s operational closure). Helper conformance: preprod_files.py's exec --poll loop and exec-status adopt rules 1-5; changes are confined to the helper + its docs. E2E design: probes run the REAL helper against the REAL preprod instance over its REAL Serve endpoint (post-phase-02), including failure injection (kill a poll connection mid-job; relocate the port under a live client; break the mapping and read the GUI state) — the chain the acs:browser exit criterion 2 never ran.

## 4. Visual & Wireframe Rule
No product GUI. The only visual evidence is the phase-03 GUI state read during E2E-04 (screenshot captured as evidence, not built here).

## 5. Technical Contracts & Data Schemas
- Client contract doc: rules 1-5 above, versioned with the suite; helper --help text references it.
- Helper behavior: poll loop = submit once -> poll (wait_ms=20000) -> on transport error: backoff + resume same job_id (never resubmit) -> terminal view = the result. Malformed invocations fail locally with a named missing field, zero network traffic.
- E2E record format: per probe — start/end times, client calls made, server audit rows observed, verdict; stored with the phase evidence.

## 6. Test Strategy (TDD RGR)
RED (helper-level, against a local stub agent): a stub that drops poll connections twice then answers — the helper must still deliver the result; a stub that 400s — the helper must not burst (attempts counted, backoff respected); a null-field invocation sends nothing. GREEN: helper changes. E2E probes (live rig) are the phase's Gate 3 evidence, run after RED/GREEN.

## 7. Micro-Chunk Dispatch Units
- Chunk 4.1 — Client contract doc + helper conformance (rules 1-5). Precondition: resolve/mount the external `custom.muselink-preprod-agent` repo (`preprod_files.py`) before dispatch. Anchors: workspace_path = resolved `custom.muselink-preprod-agent` mount path (helper) + suite docs; ground_truth = helper poll loop (preprod_files.py:134-167) + trace ranking #2 + reconciliation E4; file_boundaries = preprod_files.py + connector CONNECTOR.md only; template_contracts = phase-01 async contract (job_id semantics).
- Chunk 4.2 — Stub-agent conformance tests (drop/400/shape cases). Anchors: workspace_path = custom-connectors test area; ground_truth = chunk 4.1 rules; file_boundaries = new test files only; template_contracts = helper CLI surface (no flags renamed).
- Chunk 4.3 — Live E2E probes E2E-01..04 on the real chain + evidence record. Anchors: workspace_path = PC preprod rig via the connector (port read live per the dynamic rule); ground_truth = phases 01-03 DoD claims; file_boundaries = evidence files in the suite's run folder only (no product code); template_contracts = E2E record format in section 5.

## 8. DoD Checklist
- [ ] E2E-01: 10-minute job via async contract completes; no client connection held beyond the poll bound; result fetched
- [ ] E2E-01b: poll connection killed mid-job; client resumes by job_id; result fetched; job never resubmitted
- [ ] E2E-02: default install — funnel status shows no agent port; Serve serves the client end-to-end
- [ ] E2E-03: forced relocation — Serve mapping + persisted effective port agree; client call succeeds on the new port unaided
- [ ] E2E-04: broken mapping — GUI shows desired=ON, verified=FAILED with last-check time (phase-03 claim, proven live)
- [ ] Helper conformance tests green (drop / 400-burst / shape cases); zero E2E failure without a server-side record (KPI-6)
- [ ] Gate 3 evidence: full E2E record with audit-row cross-references in the walkthrough
