# MuseLink-Turbo Resilience — Orchestrator Control Map

## 1. Structured Metadata Header
**Target Repository:** `C:\Users\andyvand\Dev\personal\agnostic\01-source-private\muselink-turbo` (origin `github.com/andyvandaric/MuseLink-Turbo`) + ACS daemon env surface (`agnostic-config-suites-sc-dev/src`, Fase 02 chunk gated)
**Technology Stack:** Rust (muse-connector: `service.rs` supervisor, `tunnel.rs`, `lib.rs` public probe, `updater.rs`) + Go (ACS transports/watchdog) + Connection GUI
**Author:** Daan Soedirman (architect, Divisi 1)
**Tier:** 2 (Mandatory PRD — daemon lifecycle + multi-surface env behavior)
**Current Version:** DRAFT — Gate 1 reaudit recorded after R1 landing (2026-12-10); awaiting Hard Gate 2 (MAZ)
**Target Release Version:** pasca-suite hardening -241 chunks berjalan; Fase 03 chunk aset rilis terikat rilis berikutnya (kandidat v0.5.4)
**Status:** DRAFT — Gate 1 reaudit PASS 93% (not approved; no implementation chunk may start before Gate 2)
**Created:** 2026-12-10
**Last Updated:** 2026-12-10
**Verification Verdict:** Gate 1 reaudit PASS 93% (lowest phase — Phase 04 pending R5 audit; after R1 + live ladder rungs 1/2/3/5 executed and failed, see D-7/D-8); ready for Hard Gate 2 (MAZ) after R5 chunk 4.0 folds in
**Confidence Score:** 93%
**Next Milestone:** Hard Gate 2 approval (MAZ) -> chunk dispatch Wave 1 (Phase 01 + Phase 03 chunks 3.1-3.2)
**Primary Keywords:** muselink-turbo, auto-heal, tailscale-funnel, public-probe, warp, proxy, wireguard, vpn, resilience, product-separation
**Baseline Audit Reference:** R2 supervisor+ACS audit (2026-12-10); R3 live env matrix (2026-12-10 12:45-12:48 WIB); R4 product-separation audit @35f0e59; insiden funnel publik mati 2026-12-10 (VM retest STOP langkah 1-2, nol audit arrival); suite `muselink-agent-transport-hardening` (approved, berjalan terpisah)

## 2. Executive Summary & Strategic Vision
On 2026-12-10 the VM retest proved a false-green failure class the -241 suite does not cover: the Tailscale CLI reported `Online + configured`, the supervisor published health `Up`, yet the public Funnel path was dead end-to-end (TCP accepts, TLS ClientHello never answered; zero audit arrivals from the VM). R3 discriminated the live environment: stale funnel edge session refuted (re-apply changed nothing), dead-env-proxy confirmed as a separate breaker (CONNECT 503), and Cloudflare WARP route hijack of every Funnel address very strong (TCP completes locally via WARP, TLS blackholed; controls via same tunnel healthy). The supervisor today probes only localhost and trusts CLI status; the only end-to-end public probe is a manual GUI command whose client inherits the environment proxy. This suite makes the tunnel self-verifying and self-healing under local, VPN, proxy, WARP, and WireGuard environments, normalizes proxy behavior in both apps, and finishes the product separation from upstream MuseLink so the app no longer calls itself by the upstream name at runtime. Nothing wider: no provider invention, no protocol redesign, no token handling changes.

## 3. Visual & Interface Design
No new pages. The Connection page gains an honest verified state (reusing the -241 Phase 03 desired-vs-verified surface and the existing `public_verified` snapshot fields): configured-and-online but probe-dead renders as degraded with last-check time and heal level, never a bare healthy ON. Doctor surfaces the environment diagnosis (route owner for funnel IPs, WARP/VPN state, proxy env, netcheck summary) using existing copy patterns (CONV language cells). Detail in phase files.

## 4. Parallel Multi-Agent Execution Waves (DAG Matrix)
| Wave | Phases | Depends on | Parallel-safe |
|---|---|---|---|
| W1 | 01 (auto-heal supervisor) | R1 landed + Gate 2 | yes (supervisor surface only) |
| W1 | 03 chunks 3.1-3.2 (runtime strings, locale docs) | — (independent of tunnel logic) | yes (frontend/copy surface) |
| W2 | 02 (environment resilience) | 01 probe contract stable; ACS chunk additionally needs Anke broadcast + bus_lock (lane-split choke point) | no — shared probe/proxy surface |
| W2 | 04 (Switchback coexistence) | chunk 4.0 audit sign-off; 01 probe contract | no — single egress surface (Switchback repo) |
| Release gate | 03 chunk 3.3 (asset rename) | next release cut (candidate v0.5.4) | no — bundled with release workflow changes |

## 5. Sub-Phase Breakdown Table
| Phase | Title | Chunks | Gate 1 |
|---|---|---|---|
| 01 | Tunnel auto-heal: anti-hairpin public probe + heal ladder + lock hygiene | 4 | 97% |
| 02 | Environment resilience: proxy policy, WARP/VPN/WireGuard coexistence, ACS transport normalization | 3 | 95% (pending live WARP A/B) |
| 03 | Product separation: runtime self-name, locale docs, release asset naming | 3 | 97% |
| 04 | Egress coexistence: Switchback app-only scope contract + enforcement | 4 | 93% (pending R5 audit) |

## 6. Measurable KPIs & Success Criteria
- KPI-1: a dead public Funnel path (node CLI green) is detected within 3 probe cycles (<=3 min at the 60s probe cadence) and published as degraded with the probe timestamp — never `Up`.
- KPI-2: the heal ladder advances at most one rung per cooldown window and issues zero funnel CLI writes while the node is merely offline-but-configured; Borrowed (manual) mappings are never taken offline by healing.
- KPI-3: after a healable origin-side fault is corrected by the ladder, the next probe records `public_verified=true` and a public-path health call returns an HTTP response; the full sequence leaves audit-visible supervisor log lines per rung.
- KPI-4: environment matrix sign-off — local-only, dead-env-proxy, WARP on, WARP off (A/B), VPN/WireGuard route present: install dir `MuseLink-Turbo`, localhost API answers, configured tunnel verifies or degrades honestly, and no ts.net/loopback/updater call dies on env-proxy handling.
- KPI-5: zero runtime self-name residue: grep gate over `muse-connector/src/**` + approval assets + updater strings finds no instance of the app calling itself "MuseLink" (upstream-attribution contexts exempt and listed); no "MuseLink Turbo" (space) variant remains on touched surfaces.
- KPI-6: ACS ts.net/CGNAT/updater/GitHub-path clients survive a dead env proxy (transport-level tests), while loopback behavior remains unchanged.
- KPI-7: Switchback scope truth — in App-Only mode, bypass-listed daemons (tailscaled, muse-connector, ACS) show no WARP route capture and no firewall block for tailnet/CGNAT/DERP/control destinations (route + rule evidence), while enrolled OpenCode egress and /64 rotation remain intact (E2E-R5).
- Traceability: R3 WARP-hijack verdict -> Phase 02 chunk 2.2 + Phase 01 probe-caveat design; R2 lock/supervisor map -> Phase 01; R2 ACS P1 transport list -> Phase 02 chunk 2.3; R4 separation table -> Phase 03; -241 Phase 03 verified-field surface -> Phase 01 chunk 1.1 plumbing (shared, not reopened).

## 7. Concrete End-to-End Test Scenarios
- E2E-R1 Funnel-death drill: with owner approval, break the public leg in a test window (WARP A/B disconnect/reconnect or equivalent route manipulation); supervisor must detect via probe, climb the ladder without CLI hammering, publish degraded, and return to verified after restoration — evidence: supervisor log lines per rung + snapshot fields over time.
- E2E-R2 Environment matrix smoke (Phase 02): run the install/probe checklist under each env row of KPI-4 on the production PC; record per-env results.
- E2E-R3 Release-gate VM retest: the 6-step VM battery (unauth gate, authed battery, async exec, scratch write/read, 20x burst, fleet-hub hash placement) passes from the Muse VM against the release candidate binary.
- E2E-R4 Separation census: grep gates of KPI-5 run clean; locale parity tests green.

## 8. Artifact Contract & Verification Matrix
| Artifact | Producer | Verifier | Evidence |
|---|---|---|---|
| Public probe + heal ladder code + tests | Phase 01 | Astrid-4 | unit test names/counts, drill log (E2E-R1) |
| Proxy policy + Doctor/env diagnostics + ACS transport fixes | Phase 02 | Astrid-4 | env matrix record (E2E-R2), transport tests |
| String/locale/asset separation | Phase 03 | Astrid-4 | grep gate output, release asset listing |
| Release candidate (binary + installer assets) | Release gate | MAZ + VM battery | E2E-R3 report from VM agent |
Registration: blueprint-sync to kanban after Gate 1 reaudit; execution starts only after Gate 2 approval by MAZ. Push of this draft to origin is documentation only and does not constitute approval.

## Decision Log
- D-1: New suite, not a reopening of `muselink-agent-transport-hardening` (-241, approved 2026-12-05, chunks in flight). Auto-heal is an incident-driven scope (2026-12-10 false-green funnel death) that -241 never claimed; Phase 01 plumbing deliberately reuses -241 Phase 03's verified-status surface instead of duplicating GUI work.
- D-2: Probe must be hairpin-proof: resolve the funnel hostname via public DNS (DoH) and connect to the public address with SNI pinning, because same-host resolution short-circuits to the tailnet IP and stays green while the public leg is dead (proven live 2026-12-10). Caveat recorded from R3: an origin-side probe measures the combined client path too — under WARP hijack it can fail while the server leg is healthy. Therefore probe failure means "public path not verified", the ladder may only re-apply owned mappings and refresh sessions, and Borrowed mappings are never taken offline; cause labeling (probe-unreachable vs node-offline) stays explicit in copy/logs.
- D-3: Heal ladder template follows the proven ACS watchdog pattern (streak>=3 AND degraded-age>=600s before first rung; 3-per-15min restart budget with 60/120/300/600s backoff) rather than inventing thresholds.
- D-4: Deferred by decision (migration-grade, not renames): Tauri `identifier` (io.github.aenvo.muselink) stays — it keys WebView data and macOS TCC grants; updater pubkey stays until a release-migration campaign; legacy `/api` shim stays behind its existing opt-in gate. Release asset rename (Phase 03 chunk 3.3) is bundled with the next release cut because it touches updater/zsync/checksum URLs.
- D-5: ACS-side changes (Phase 02 chunk 2.3) are behind the two-session lane-split choke point: broadcast to the orchestrator lane + bus_lock on shared files before touching `src/internal/server/server.go` or equivalent shared surfaces; MuseLink-repo phases need no such lock.
- D-6: Gate 1 self-audit (Daan, 2026-12-10): P01 96% (probe/ladder/lock map complete from R2; risk = R1 funnel semantics + live drill dependence), P02 94% (env matrix depends on R1 + approved WARP A/B live test), P03 97% (R4 evidence complete; risk = asset-rename blast radius in release lane). Suite confidence = lowest phase = 94%. R1 landing triggers reaudit before Gate 2.
- D-7: Gate 1 reaudit (Daan, 2026-12-10, after R1): R1 ranked stale long-lived DERP/underlying hostile egress (daemon via local HTTP proxy 127.0.0.1:41987 + WARP full-tunnel routes) above stale funnel session; live ladder rungs executed same day — break-derp-conns+restun, funnel reset+reapply, daemon de-proxy (tailscaled-env.txt NO_PROXY) + service restart, force-prefer-derp tok (reverted) — all FAILED to revive the public leg from this host, which discriminates against one-off stale config and for a persistent environmental binding (WARP A/B disconnect still pending owner approval; reboot/bugreport are last resorts). Ladder order updated in Phase 01 (break-derp-conns first rung; HOST_EGRESS_SUSPECT classification from R1 Q5). Confidence raised: P01 97%, P02 95%, P03 97%; suite = 95%. Ready for Hard Gate 2; implementation chunks remain blocked until approval.
- D-8: Phase 04 (Switchback coexistence) added 2026-12-10 at owner direction: Switchback's Windows App-Only mode is UI-scoped (proxy + firewall) over a Full-TUN WARP adapter whose destination fragments capture non-enrolled daemons (R3-proven for tailscaled). The fix is a registry-driven scope contract enforced at route/firewall/env layers (phase-04), consumed by MuseLink/ACS diagnostics as classification only — healing paths in this suite must never fight Switchback by toggling WARP. Suite confidence drops to 93% (Phase 04 pending R5 audit) until chunk 4.0 lands.
