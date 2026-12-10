# Phase 02 — Environment Resilience: Proxy / VPN / WARP / WireGuard

## 1. Header Metadata
**Target Modul / File:** MuseLink: `lib.rs`/`updater.rs` HTTP clients, `tunnel.rs` Doctor diagnostics; ACS: `acssrc/internal/{updater,gateways,service,watchdog,museweb}` transports + daemon startup env (gated chunk 2.3)
**Author:** Daan Soedirman (architect)
**Status:** DRAFT — Gate 1 self-audit 94% (pending R1 + approved live A/B test)
**Created:** 2026-12-10
- Depends on: Phase 01 probe contract (Wave 2); ACS chunk depends on lane-split broadcast + bus_lock with the orchestrator lane
- Evidence: R3 live matrix (WARP route fragments capture funnel IPs; dead proxy 127.0.0.1:41987 returns CONNECT 503; NO_PROXY lacks `*.ts.net`/CGNAT; netcheck IPv4 STUN "(no addr found)" while general IPv4 works); R2 transport census (MuseLink: only updater manifest client sets `.no_proxy()` and only in debug/test; ACS: bare `http.Client` = env-proxy vs explicit Transport = direct, split by idiom)

## 2. Objective & Scope
Both apps must behave predictably in every egress environment: direct local, HTTP-proxy-forced (alive or dead), Cloudflare WARP connected, third-party VPN/WireGuard with competing AllowedIPs, CGNAT. IN scope: explicit proxy policy per call class, Doctor/env diagnostics that name the actual breaker (route owner, proxy env, WARP/VPN state, DERP/netcheck summary), ACS transport normalization for ts.net/CGNAT/updater/GitHub paths, WARP split-tunnel exclusion guidance. OUT of scope: embedding a proxy/VPN client, changing tunnel providers, forcing routes on the user's OS without consent, ACS shared-file changes outside the locked chunk.

## 3. Architectural Design
Finding (R2+R3): neither codebase states a proxy policy — behavior emerges from construction idiom. MuseLink prod reqwest clients (public probe `lib.rs:1321`, updater changelog/manifest `updater.rs:398,542`) inherit env/system proxy when feature-unified (verify via `cargo tree`), while all tests force `.no_proxy()` — green tests, dead manual verify on proxy-env PCs. ACS splits: bare `http.Client{}` follows env proxy (updater, npm/PyPI/GitHub, telegram, watchdog probes — loopback immune by Go's implicit bypass, external paths not), explicit `http.Transport{}` ignores env (museweb probes — direct by luck), Exa uses its own pool. Design: (a) MuseLink — explicit `.no_proxy()` for probe, updater, and any ts.net/loopback/DoH traffic; documented env guidance (`NO_PROXY` must include `*.ts.net,100.64.0.0/10` when a proxy is legitimately required); (b) Doctor diagnostics read route ownership for the funnel IPs/hostname (`Find-NetRoute` equivalent via OS APIs already used for CLI discovery), WARP/VPN presence, proxy env presence (names only, no values logged beyond host), and netcheck summary — copy states the probable breaker and the operator action (split-tunnel exclude funnel ranges, bypass proxy for ts.net), never silently mutates routes; (c) ACS chunk 2.3 — shared transport helper: ts.net/CGNAT/loopback/dashboard-health clients direct; external CDN/GitHub/npm clients env-proxy-aware but with dead-proxy fast-fail + clear log; daemon startup augments `NO_PROXY` for `100.64.0.0/10,*.ts.net,localhost,127.0.0.1` when unset; Serve publish gains post-register verification using the existing `museweb.ProbeServe` pattern instead of silent success. WARP exclusion ranges (funnel anycast + DERP endpoints) are guidance, labeled rotation-prone — diagnostics must not hardcode them as truth.

## 4. Visual & Wireframe Rule
No new pages. Doctor/Connection surfaces gain the env-diagnosis block from Phase 01's honest-status work; all copy via CONV language cells, en-purity gate applies.

## 5. Technical Contracts & Data Schemas
- Proxy policy is per-client-class and explicit in code (direct vs env): loopback, tailnet (100.64.0.0/10), `*.ts.net`, DoH resolvers = direct always; public internet (updater/CDN/GitHub/package registries) = env-aware with bounded timeouts and stage-tagged errors.
- Diagnostics are read-only: route lookup, process/service presence, env presence (boolean), netcheck parse — no route/interface mutation from any automated path.
- ACS: no behavior change for loopback gateway/dashboard paths; external-path changes covered by transport tests with a dead-proxy fixture (127.0.0.1 closed port as proxy).
- Secrets: proxy URLs may appear in diagnostics only as host:port already present in env; no credentials, no token values.

## 6. Test Strategy (TDD RGR)
RED: MuseLink client-construction tests asserting proxy policy per call class; ACS transport tests with dead env proxy (ts.net/CGNAT client succeeds direct, external client fails fast with named error); Doctor parse tests (route-owner/netcheck fixtures). GREEN: minimal client/config changes. Regression: existing updater/probe/museweb suites; ACS isolated-DB test rules for `server` package tests (temp DB per TestMain discipline), Fiber `app.Test(req, -1)`. Live proof: E2E-R2 matrix rows incl. approved WARP off/on A/B.

## 7. Micro-Chunk Dispatch Units
- Chunk 2.1 — MuseLink proxy policy. Anchors: workspace_path = `muselink-turbo/muse-connector/src-tauri`; ground_truth = R2 reqwest census + `cargo tree` feature verification; file_boundaries = `lib.rs`, `updater.rs`, `Cargo.toml` (only if feature change needed, named); template_contracts = existing stage-tagged probe errors.
- Chunk 2.2 — Doctor env diagnostics + operator guidance. Anchors: workspace_path = same crate; ground_truth = R3 matrix (route fragments, warp-cli presence, netcheck fields) + R1 daemon findings (tshttpproxy via local proxy for controlplane, tailscaled-env.txt NO_PROXY treatment, log-signature routing); file_boundaries = `tunnel.rs` diagnostics + Connection/Doctor copy surfaces; template_contracts = existing Doctor (A1/A2) extraction patterns.
- Chunk 2.3 — ACS transport normalization (GATED). Anchors: workspace_path = `agnostic-config-suites-sc-dev/src`; ground_truth = R2 ACS census (P1/P2/P3 lists); file_boundaries = transport construction sites named in census + daemon startup env augmentation; template_contracts = existing `museweb` direct-transport pattern + `ProbeServe` verification. Precondition: broadcast to orchestrator lane (sess-acs-24128) + bus_lock on shared files before first edit; release lock after commit.

## 8. DoD Checklist
- [ ] MuseLink: probe + updater clients carry explicit proxy policy; dead-proxy PC passes manual public verify (test evidence)
- [ ] Doctor names the breaker class in WARP-on, dead-proxy, and route-hijack fixtures (parse tests + screenshot)
- [ ] ACS (if chunk approved): ts.net/CGNAT/updater clients survive dead env proxy in tests; loopback behavior unchanged; Serve publish verified post-register or failure logged loudly
- [ ] E2E-R2 matrix record complete (local / dead-proxy / WARP on / WARP off / VPN-WireGuard route present)
- [ ] Gate 3 evidence: test counts + matrix record in the walkthrough
