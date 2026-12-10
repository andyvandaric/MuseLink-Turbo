<p align="center">
  <img src="assets/muselink-logo.png" alt="MuseLink-Turbo app icon" width="128">
</p>

<h1 align="center">MuseLink-Turbo: Remote &amp; Multi-Device Connector for Muse</h1>

**MuseLink-Turbo** is an independent connector for long-running Muse work, developed in the open at [andyvandaric/MuseLink-Turbo](https://github.com/andyvandaric/MuseLink-Turbo), with its own builds on the [releases page](https://github.com/andyvandaric/MuseLink-Turbo/releases).

MuseLink-Turbo is maintained independently and is not affiliated with or endorsed by Aenvo. Its origins in the MuseLink codebase are acknowledged under [License and acknowledgments](#license-and-acknowledgments) below.

## TL;DR

MuseLink-Turbo connects Muse to your own Windows, Linux, and macOS machines, and then gets out of the way. A trusted Muse token can hold a **persistent Turbo grant** (no approval prompt on every job), each token carries its own **exec mode** (Sandboxed or Full access, independent of Turbo), and a separate **preprod profile** lets you test beside your live install. Endpoints, folder scoping, and the approval console are built for that long-running pattern.

**Download:** [latest release](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest) · **New here?** Start with the [guide series](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/).

## Why MuseLink-Turbo exists

A safe, scoped, auditable connection between Muse and your own computers is the hard part, and it is the foundation here. If you run an agent for a few minutes at a time, that foundation is all you need.

Turbo exists for the other pattern: agents that work for hours. When a Muse session runs a long build-test-fix loop on your machine, two defaults start to bite. Every command waits for a human approval click, so the loop stalls whenever you step away. And the sandbox decision is all-or-nothing per install, while real work mixes careful, sandboxed jobs with jobs that legitimately need the full machine.

MuseLink-Turbo is built around three ideas:

- **Turbo is a persistent grant, not a longer timer.** You approve a token once; the grant survives restarts and pauses until you revoke it, and every command it approves is audit-tagged, so the log still shows who ran what.
- **Approval and sandbox are two separate axes.** Turbo decides *whether a job may run without asking*; exec mode decides *how it runs*: inside the write-restricted sandbox, or with full access. A token can be Turbo + Sandboxed (fast, still contained) or manual-approval + Full access (every job asked, none contained). The four combinations are genuinely independent.
- **Preprod is a first-class profile.** Long-running agent setups need a test instance that behaves like production without touching it, so MuseLink-Turbo ships a separate profile with its own home and instance key, on the same code path.

The full story, with screenshots and the reasoning behind each default, is in the guide series below, starting with [MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/).

## Guides

The complete MuseLink-Turbo guide series lives on the UIKode blog (English and Indonesian):

**Start here:** [MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/) · [Bahasa Indonesia](https://uikode.com/id/blog/muselink-turbo-agen-ai-di-mesin-sendiri/)

1. [How to install MuseLink-Turbo](https://uikode.com/blog/how-to-install-muselink-turbo/) · [Cara install MuseLink-Turbo](https://uikode.com/id/blog/cara-install-muselink-turbo/)
2. [How to configure MuseLink-Turbo](https://uikode.com/blog/how-to-configure-muselink-turbo/) · [Cara mengatur config MuseLink-Turbo](https://uikode.com/id/blog/cara-mengatur-config-muselink-turbo/)
3. [How to connect MuseLink-Turbo to Muse](https://uikode.com/blog/how-to-connect-muselink-turbo-to-muse/) · [Cara menyambungkan MuseLink-Turbo ke Muse](https://uikode.com/id/blog/cara-menyambungkan-muselink-turbo-ke-muse/)
4. [The mode matrix: Sandboxed, Turbo, Full Access](https://uikode.com/blog/muselink-turbo-mode-matrix-sandboxed-turbo-full-access/) · [Matriks mode MuseLink-Turbo](https://uikode.com/id/blog/matriks-mode-muselink-turbo-sandboxed-turbo-full-access/)
5. [How to register for Muse and get 1B tokens (Indonesia)](https://uikode.com/blog/how-to-register-muse-1b-tokens-indonesia) · [Cara daftar Muse dan dapat 1B token](https://uikode.com/id/blog/cara-daftar-muse-dapat-1b-token-indonesia/)

## Core features

### Turbo mode (per token)
A persistent, per-token grant that lets a token's jobs run **without
per-job approval prompts**. The grant is stored on the device in its
own store (`exec-turbo-grants.json`) and stays active across app
restarts and connection pause/resume — pausing only clears the
in-memory cache; only an explicit revoke ends the grant. While Turbo
runs, the app banner, the File Access page, and the tray tooltip show
its elapsed time and how many commands it has approved, every
Turbo-approved command is audit-tagged `turbo:<grant_id>`, and Turbo
can be switched off in one click, optionally aborting running
commands. Turbo shares the approval decision point with timed grants
and supersedes them for that token.

### Exec mode (per token, independent of Turbo)
Every token carries an execution mode: **Sandboxed** (jobs always run
in the restricted sandbox) or **Full access** (jobs always run
unsandboxed). The mode governs the sandbox only; Turbo governs
approval only — all four combinations work independently, and records
attribute the approval source and the sandbox state separately. Each
token row in the UI shows a mode chip (Sandboxed / Full access · No
sandbox) and can switch mode inline; switching to Full access asks for
confirmation.

### Preprod profile
The app can run as a separate **preprod profile** alongside a
production install — its own run home and single-instance key, sharing
the production code path with real local roots (no development
fixtures), so a test instance never collides with the live one.

### Automatic port relocation
If the funnel port the app aims for is taken, it climbs a candidate
ladder and stays reachable; the winning **effective port is persisted**
back into the app state, so the next launch starts on the right port.

### Hashed multi-token store
Agent tokens are stored hashed, several side by side. A legacy single
token is migrated automatically on first launch — existing connections
keep working with no reconfiguration.

### GUI language purity
English mode ships with no hard-coded Chinese strings, guarded by a
build-wired purity check; a swapped English/Korean value pair is
fixed.

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> · <a href="README.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> ·
  <a href="https://github.com/andyvandaric/MuseLink-Turbo/releases/latest">Download latest</a> ·
  <a href="#quick-start">Quick start</a> · <a href="#build-from-source">Build from source</a> ·
  <a href="CHANGELOG.en.md">Changelog</a>
</p>

<p align="center">
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-0078D4">
  <img alt="Linux x64" src="https://img.shields.io/badge/Linux-x64-FCC624?logo=linux&amp;logoColor=black">
  <img alt="macOS Universal" src="https://img.shields.io/badge/macOS-Universal-181717?logo=apple&amp;logoColor=white">
  <img alt="Tauri 2" src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&amp;logoColor=white">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-green"></a>
</p>

![MuseLink overview with Turbo mode active banner, connection status, and the file activity session chart](assets/readme/en/overview.png)

## What MuseLink does

- **Remote access without a public IP or port forwarding**: three encrypted HTTPS endpoints: Tailscale Funnel (public, token-authenticated), Tailscale Serve (Tailnet-only; the endpoint never leaves your tailnet), or a Cloudflare named tunnel on your own domain. The Tailscale modes never cross over by accident: Serve refuses to take over an active public Funnel, and Funnel refuses to auto-upgrade a Serve mapping.
- **Many machines, many Muses**: run the connector on your desktop, laptop, Mac, and Linux hosts at once; each device has its own name and connector, and each Muse gets its own token (stored as a SHA-256 hash) with its own operations and folder-tree scope, revocable independently.
- **Scoped file access**: authorize selected folders or whole local drives, with credential and system paths protected by default; Muse searches by name, reads and writes through OS-verified handles, with chunked large-file reads and raw binary streaming.
- **Controlled command execution (Windows)**: off by default; when enabled, commands run in a per-workspace write-restricted sandbox under a 3-tier approval model, with an optional out-of-band web approval console (independent PIN, memory-only timed auto-approve) that Muse tokens cannot reach. A prompt-injected agent cannot approve its own commands or widen its own access.
- **Desktop controls**: merged, filterable access/runtime logs with export, disk and index management, background update checks with desktop notifications, a tray shortcut for new versions, in-app changelog modals, silent startup launch and minimize-to-tray, and a Simplified Chinese / English / Japanese / Korean UI.

## Agent API exec contract

Command execution is async-first: submit a job, then poll for its result by job id. Long work never rides on a single held connection.

- **Submit** — `POST /agent/v1/exec` returns `202` with a `job_id` immediately by default: when `wait_ms` is omitted it defaults to `0` (`DEFAULT_WAIT_MS`), so submit does not wait for completion. An explicit submit `wait_ms` is clamped to `MAX_WAIT_MS` = 10000 ms (`exec_policy.rs`).
- **Poll** — `GET /agent/v1/exec/{job_id}` polls are idempotent and resumable. Poll with `wait_ms` guidance of `<= 20000` ms; the poll wait is capped by `MAX_STATUS_WAIT_MS` = 25000 ms (`exec_runtime.rs`). A dropped poll never fails the job — fetch again by `job_id`.
- **Job deadline** — `timeout_sec` is set per request (default 60s internal policy, `DEFAULT_TIMEOUT_SEC`; max 300). When a job outlives its deadline, the fetched view reports status `"timed_out"` as data; the fetch itself still succeeds.
- **Sync budget** — use a blocking-style wait only for commands expected to finish in under 50% of the job deadline; everything else should submit and poll.

## App preview

The setup guide in the lower-right corner walks you through granting file access, preparing a connection endpoint, connecting Muse, and testing it for the first time. Return to **Connection** to choose Tailnet-only or public endpoints and manage per-Muse tokens, or **File Access** to adjust authorized folders, command sandboxing, cross-device remote approval, and tiered timed auto-approve.

<table>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/en/setup-guide.png"><img src="assets/readme/en/setup-guide.png" alt="Connection tab with Turbo mode active, showing the setup guide card, device name, and the Tailscale Funnel connection method on port 443"></a><br>
      <sub>Connection mode · Tailnet-only Serve / Funnel</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/en/file-access.png"><img src="assets/readme/en/file-access.png" alt="File Access tab showing selected-folders versus full local-drives file management with the drive picker open, plus the execution panel with Sandbox by default and Turbo Mode active"></a><br>
      <sub>Cross-device setup · Routing, PIN &amp; paired devices</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/en/timed-grant-dialog.png"><img src="assets/readme/en/timed-grant-dialog.png" alt="Tiered timed auto-approve confirmation modal showing Sandbox Only vs. Full tiers, duration presets, and structured risk breakdown"></a><br>
      <sub>Timed auto-approve · Tiered risk confirmation</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/en/multi-tokens.png"><img src="assets/readme/en/multi-tokens.png" alt="Connection tab showing a Muse token with Full access · No sandbox and Turbo active chips, with the per-token mode selector open"></a><br>
      <sub>Multi-Muse · Dedicated tokens &amp; name sync</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/en/token-editor.png"><img src="assets/readme/en/token-editor.png" alt="Edit Muse token modal showing Full access mode, the Turbo approval notice, scoped operation switches, and folder scope"></a><br>
      <sub>Scoped permissions · Operations &amp; folder tree</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/en/approval-dialog.png"><img src="assets/readme/en/approval-dialog.png" alt="Desktop command approval dialog showing requesting Muse identity card, clickable workspace path, one-click command copy, and 3-minute countdown"></a><br>
      <sub>Local approval · Muse identity &amp; 3-min countdown</sub>
    </td>
  </tr>
</table>

### Cross-Device Remote Approval Console (Web)

No client app is needed on your phone or second computer—open the target host's `/approval` URL in any browser and pair with a 3-minute one-time code to approve commands in real time, manage timed auto-approve, or trigger L1 emergency token disable:

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/readme/en/web-approval-login.png"><img src="assets/readme/en/web-approval-login.png" alt="Remote Approval Console pairing login screen with 3-minute one-time pairing code input, device name, and out-of-band isolation notice"></a><br>
      <sub>Pairing login · 3-min one-time code &amp; out-of-band notice</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/readme/en/web-approval-console.png"><img src="assets/readme/en/web-approval-console.png" alt="Remote Approval Console live view showing pending high-risk command with PIN verification, timed auto-approve toggle, L1 emergency token disable, and paginated recent executions"></a><br>
      <sub>Live console · Real-time approval, PIN, L1 kill switch &amp; pagination</sub>
    </td>
  </tr>
</table>

All screenshots above are captured from MuseLink-Turbo using synthetic demo device names, folders, URLs, tokens, and activity stats—no real environment data is included.

## Download and install

**MuseLink-Turbo builds:** the Windows x64 unsigned portable exe is published on the [releases page](https://github.com/andyvandaric/MuseLink-Turbo/releases). Download the latest release, run `muse-connector.exe`, and follow the install notes in the release description — the binary is not code-signed, so Windows SmartScreen will warn on first run. To use Turbo, select a token in the app, set its exec mode, and enable Turbo for that token (see "Core features" above).

**One-line install:**

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.ps1 | iex
```

macOS:

```sh
curl -fsSL https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.sh | sh
```

Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.sh | sh
```

The scripts download the latest release, verify its SHA256 against the release's `SHA256SUMS.txt`, and install it. Honest notes: the Windows binary is unsigned, so SmartScreen may warn on first run; the macOS build is adhoc-signed and not notarized — the installer removes the quarantine flag so it opens directly.

Choose a Windows x64, Linux x64, or macOS Universal (Apple Silicon & Intel) build from [GitHub Releases](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest) (Windows builds require WebView2).

| Build | Download and launch |
| --- | --- |
| Windows Portable | Download `MuseLink-<version>-windows-x64-portable.zip`, extract the entire archive, and run `muse-connector.exe` (supports update alerts with a direct download link). |
| Windows Installer | Download `MuseLink-<version>-windows-x64-setup.exe` and run the installer (supports Minisign-verified in-app updates with automatic restart under **About → Check for updates**). |
| Linux AppImage | Download `MuseLink-<version>-x86_64.AppImage`, make it executable, and run it directly (supports Minisign-verified in-app updates with automatic restart, plus embedded update info and `.zsync` for AppImageUpdate). |
| Linux deb | Download `MuseLink-<version>-linux-x64.deb` and install via your package manager (supports update alerts, release notes, and direct download links). |
| macOS Installer (Universal) | Download `MuseLink-<version>-macos-universal.dmg`, open it, and drag `MuseLink.app` into `Applications` (Apple Silicon & Intel; supports update alerts and direct download links). |
| macOS Portable (Universal) | Download `MuseLink-<version>-macos-universal.app.zip` and extract `MuseLink.app` directly. |

Use `SHA256SUMS.txt` from the same release to verify your download. The MuseLink executables and installers are unsigned, so Windows may show an unknown publisher prompt. Free code signing for Windows releases has been requested from the [SignPath Foundation](https://signpath.org); see [CODE_SIGNING_POLICY.md](./CODE_SIGNING_POLICY.md) for the signing policy.

> **Important note for macOS first launch:** Because macOS builds are currently ad-hoc signed and not notarized with an Apple Developer ID, Gatekeeper blocks browser-downloaded builds on first launch:
> 1. Try opening `MuseLink.app` once, then go to **System Settings → Privacy & Security**, scroll down to **Security**, and click **Open Anyway**.
> 2. If macOS Sequoia (15+) still reports that the app "is damaged and can't be opened", clear the download quarantine attribute once in Terminal:
>    ```bash
>    xattr -dr com.apple.quarantine /Applications/MuseLink.app
>    ```
> (You can also build locally from source — see [Build from source → Linux](#linux) / [macOS](#macos) below.)

## Quick start

For the default connection method, install [Tailscale](https://tailscale.com/download) and sign in.

1. On **Overview** or **Connection**, select **Start guide**.
2. Choose the folders or drives to authorize. All available local fixed drives are selected by default in drive mode. Open the menu to narrow the selection.
3. Generate a Muse token and prepare your chosen connection method: authorize public access for Funnel, confirm that the device sending Muse requests can reach the Tailnet for Serve, or configure a domain and named tunnel under **Connection** for Cloudflare; then start the connection and verify the endpoint.
4. Save a device name for this computer and send the connection instructions to Muse. Confirm that Muse uses the name to create or update the connector, then paste the token into the security card that Muse sends back.
5. Choose a non-sensitive file within the authorized scope and check the contents Muse returns.

When connecting several computers, give each one a distinct device name, its own connector, and its own token. Ask Muse for the device by name, for example, “Find `hello.txt` on Laptop.” To rename a connected device, save the new name under **Connection**, then copy the rename instructions and paste them into Muse. The pending status clears when Muse sends its confirmation. You can also check the new name in Muse and confirm it manually under **Connection**.

File indexing starts in the background after you first save permissions (Windows uses bundled Everything when available; macOS uses system Spotlight and falls back automatically to the built-in directory index for paths Spotlight does not cover). Create, rotate, toggle, revoke, or scope individual Muse tokens under **Connection**; manage local data, file index usage/rebuilds, log cleanup/export, and bulk token revocation under **Settings → Data**. Configure display language (auto-detected from the system locale on first launch with English as the default outside Chinese/Japanese/Korean locales), silent startup launch, minimize-to-tray on close, and the system desktop notification toggle for new versions under **Settings → General**. If you still need early File Bridge (`/api/*`) compatibility, toggle the legacy `/api` interface and manage its separate token under **Settings → Compatibility** (not needed for MuseLink v0.1.0+ users).

## Access and connection boundaries

- **File & sensitive-path protection**: Muse's file operations follow the saved access scope and the current OS account's permissions. Folder selection deduplicates by filesystem directory identity so differently cased folders on case-sensitive volumes can be authorized separately. Credential directories, token-bearing configs, and browser credential stores (such as `~/.muse-bridge`, `~/.ssh`, `~/.aws`, `~/.gnupg`, `~/.docker`, `~/.kube`, `~/.azure`, gcloud, `~/.npmrc`, `~/.pypirc`, macOS `~/Library/Keychains`, and Chrome / Edge / Firefox credential containers) are excluded by default, and system folders, Startup/autostart folders, shell profiles, `.gitconfig`, and the app directory (including macOS `.app` bundles) are write-protected by default. Reads and atomic writes are verified through open OS handles.
- **Per-workspace write-restricted sandbox**: Local command execution is Windows-only and off by default; enable it under **File Access** with at least one readable and writable authorized scope before Muse setup instructions advertise command tools (re-copy the setup instructions after enabling). Commands run inside a Windows write-restricted sandbox (`CreateRestrictedToken(WRITE_RESTRICTED)` + `JobObject` memory and process-count hard limits; the execution timeout is enforced by runtime polling, not by a Job Object time limit) with a unique SHA-256-derived SID per workspace. Writes are restricted to the targeted project subfolder and an isolated per-job temp directory (bare drive roots are rejected, and sibling or parent folders cannot write into each other). Note, however, that the restricting token also includes the `Everyone` (S-1-1-0) and `RESTRICTED` (S-1-5-12) SIDs, so any location granting write access to those SIDs (such as world-writable shared folders or custom-ACL directories) remains writable too. The sandbox restricts writes only; reads are not isolated and run with the executing user's permissions. Internal and credential-like environment variables are stripped, and sandbox initialization fails closed without silently falling back to unsandboxed execution.
- **3-tier risk model, cross-device remote approval & timed auto-approve**:
  - **Auto-allowed**: Standard read-only and project build/test commands (such as `git status`/`diff`/`log`, `cargo test`/`check`, `pnpm build`, `pytest`) run without interrupting you and return HTTP 200 directly when they finish quickly; pure read-only direct commands skip workspace write ACLs entirely.
  - **Per-project session approval & read-only diagnostics**: First-time `powershell`/`cmd` usage, pure read-only Windows diagnostics (`sc query`/`qc`, `reg query`, `wevtutil qe`/`gl`/`el`, `driverquery`, `systeminfo`), package installs/updates, or `git push` in a project wakes the local approval dialog (or pushes to paired remote approval consoles; unified 3-minute / 180s timeout across desktop and web defaults to deny) with long-polling via `GET /agent/v1/exec/<job_id>?wait_ms=20000`. Choose **Allow once** or **Allow project this session** (valid for 4 hours, strictly scoped per folder, revocable anytime via **Revoke session grants** in **File Access**).
  - **Always single confirmation**: Sensitive paths, parent-directory traversal (`..`), force push, recursive/forced deletion, system-modifying admin tools, obfuscated scripts, download cradles, or `unsandboxed` requests always require single-use approval with session grants disabled.
  - **Cross-device Remote Approval Console & out-of-band isolation (`/approval`, off by default)**: Optionally enable under Windows **File Access** (all `/approval/*` routes return 404 when off). Designed around out-of-band credential isolation and least privilege:
    - **Bidirectional credential isolation**: `/approval/*` strictly rejects any request carrying an `Authorization` header, so Muse's `mfa_` agent token **cannot access the console, self-approve commands, or enable auto-approve**. Conversely, paired browsers hold only an `HttpOnly; SameSite=Strict` (`Secure` over HTTPS) `mas_` session cookie that cannot call any `/agent/v1/*` file or command endpoint.
    - **Anti-brute-force, CSRF, XSS & clickjacking hardening**: Browsers pair using a high-entropy 3-minute one-time memory-only code (single-use with rate-limited lockout). All state-changing requests enforce `X-MuseLink-CSRF` + `Sec-Fetch-Site` / `Origin` checks alongside strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Cache-Control: no-store`. On disk, `remote-approval.json` stores only salted hashes and a 100,000-iteration salted SHA-256 PIN hash, is protected under sensitive-path exclusions (unreadable by AI), and `mas_` values are redacted from audit logs.
    - **L1 shrink-only boundary & recommended setup**: **Recommended setup: Tailscale Serve (Tailnet only) + independent high-risk PIN**. Under public tunnels (Funnel / Cloudflare), the `/approval` pairing page is publicly reachable—always enable a high-risk PIN (MuseLink also warns directly on Connection and Remote Approval settings when public exposure has no PIN). Supports **Remote preferred / Remote only / Notify both** routing (Remote preferred suppresses local focus-stealing while minimized and falls back locally when offline; Remote only never falls back locally), high-risk PIN verification (Deny and emergency stop remain PIN-free), and L1 emergency disable for individual Muse tokens—**remotely adding or expanding host `AccessPolicy` folders is forbidden**.
  - **Tiered timed auto-approve (memory-only, zero persistence)**: Recommended only for short, supervised troubleshooting sessions—revoke immediately afterward. Temporarily grant **Tier 2 · Sandbox Only** or **Tier 3 · Full High-Risk** auto-approve for a single Muse token (15/30/60 min presets or custom 1–24h max; Tier 3 durations over 4 hours require typing the hour count for extra confirmation) behind a structured risk & disclaimer modal (acknowledgment resets on tier switch + anti-misclick countdown), persistent red/amber countdown banners on both desktop and web, and one-click **Revoke & Abort**. Cleared immediately on restart, pause, disabling exec, or disabling the token, while every execution remains audited.
- **Kill switch, redaction, and clean teardown**: Disabling command execution or pausing the connection immediately cancels all running commands and pending approvals and terminates child process trees; disabling, rotating, or revoking an individual Muse token cancels only that token's jobs and session grants without disrupting other connected Muses; tightening saved file access likewise stops running commands (including child processes) and revokes approvals and sessions for projects that lose access (previous writes remain on disk while other authorized projects keep running). Audit and runtime logs automatically redact `mfa_` tokens and record the calling token source; the **Logs** page shows a merged **All types** timeline by default and folds consecutive successful health probes, with filters for **File operations**, **Command execution**, **Approval records** (including expired approvals), **Access logs**, and **Runtime logs**, plus `JSONL`/`CSV` export. Exiting MuseLink cleanly tears down managed `Everything.exe`, `cloudflared`, and command child processes via Windows JobObjects.
- **Permission changes & legacy `/api` compatibility**: When you first authorize files, Muse can search, read, and write within that scope. Switching to selected folders preserves only the operations covered by your previous grant; switching from folders to drives requires confirming all operations on the selected drives. The early File Bridge legacy `/api` interface is off by default (all `/api/*` routes return 404 and no legacy token is generated automatically, leaving `/agent/v1` as the sole public surface; pure legacy File Bridge upgrades stay enabled automatically). Toggle it under **Settings → Compatibility** when needed—it stays scoped to selected folders or an existing legacy config without affecting current Muse drive access, preserves legacy read-only settings, and requires an explicit string `content` on legacy `/api/write` requests (send `"content": ""` for empty files).
- **Multi-Muse tokens, diagnostics & tunnels**: A single host can issue separate tokens for multiple Muses (stored on disk as SHA-256 hashes only; plaintext is shown once on creation or individual rotation with privacy-clipboard copy, and legacy `agent-token` files migrate automatically on upgrade). Each token can scope operations and folder subsets, enable/rotate/revoke independently, and sync its Muse name via `POST /agent/v1/client/identity` alongside an AI-immutable local note shown in approval dialogs and audit logs. On Linux and macOS, the private credential directory (`0700`) and token files (`0600`) enforce owner-only permissions. Local and endpoint probes use a short-lived memory-only probe credential restricted strictly to `GET /agent/v1/health` regardless of how many folders are authorized; an authenticated Muse can also query the read-only `GET /agent/v1/connection` endpoint for the current connection method, exposure surface (`tailnet` / `public`), HTTPS port, and remote-approval/PIN status (no domain, tunnel ID, or local paths are returned), to accurately judge the connection security posture; transient failures keep retrying with bounded backoff up to two minutes, while port or mapping conflicts pause automatic retries and can be recovered via **Retry now** once resolved. Managed Cloudflare named tunnels verify edge readiness via local `/ready` and display process state, edge connection, endpoint check time, and categorized diagnostics (without logging raw tool output). When the device running the Muse app (such as a Mac, phone, or tablet) and the target computer share the same Tailscale account and you do not want public exposure, switch to **Tailscale Serve (Tailnet only)** under **Connection** (no need to install MuseLink on the controlling device). Tailscale Funnel supports ports `443` (default), `8443`, and `10000`, while Tailscale Serve supports custom HTTPS ports (`1–65535`) so it can coexist with other services on port `443` (if the chosen port already has a matching `tailscale serve` rule, Funnel mode refuses to auto-upgrade it to public Funnel and prompts you to switch; Serve mode similarly refuses to take over an active public Funnel endpoint; existing matching manual mappings are borrowed so pausing or quitting stops the local API while preserving manual or externally modified rules). Cloudflare named tunnels require an available domain in your account; update the URL in Muse whenever switching providers or ports changes the endpoint.
- **File size limits, large-file reads & conditional writes**: `/agent/v1/read` supports whole-file JSON reads up to **10 MiB** and returns a content-hash `edit_version` on both whole-file reads and `/agent/v1/write` responses; pass `if_version` when updating an existing file to reject concurrent writes within the same MuseLink instance with HTTP 412 so callers can reread and merge (external local editors do not participate in this commit lock). Also supports `offset`/`limit` chunked reading with **no hard total-file-size limit** (2 MiB default / 4 MiB max per JSON chunk, with `if_match` / `ETag` consistency checks) and `raw=1` raw binary streaming (no Base64 overhead, up to 32 MiB per request; 4 MiB chunks are recommended above 4 MiB for tunnel reliability). Single-file writes are limited to **10 MiB**, and legacy `/api/read` remains at **2 MiB** for v0.3 compatibility.

## Build from source

### Windows

You'll need Windows, WebView2, Node.js 22.12 or later, pnpm, the Rust MSVC toolchain, and Visual Studio C++ Build Tools. Run these commands from the repository root to start development.

```powershell
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector tauri dev
```

Development mode uses separate local settings and a simulated connection. The following commands build the frontend, run the tests, and make an NSIS installer.

```powershell
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles nsis
```

The installer is written to `muse-connector/src-tauri/target/release/bundle/nsis/`. Without `TAURI_SIGNING_PRIVATE_KEY`, append `--config '{\"bundle\":{\"createUpdaterArtifacts\":false}}'` for an unsigned local installer; or run `pnpm -C muse-connector tauri build --no-bundle` to produce just `muse-connector/src-tauri/target/release/muse-connector.exe`.

### Linux

You'll need a Rust toolchain, Node.js 22.12 or later, pnpm, and these system packages: `build-essential`, `pkg-config`, `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libayatana-appindicator3-dev`, `librsvg2-dev`, `libsoup-3.0-dev`, `libxdo-dev`, and `libssl-dev`. On Debian/Ubuntu:

```bash
sudo apt install build-essential pkg-config libwebkit2gtk-4.1-dev libgtk-3-dev \
  libayatana-appindicator3-dev librsvg2-dev libsoup-3.0-dev libxdo-dev libssl-dev
```

From the repository root:

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --no-bundle
```

The release binary is written to `muse-connector/src-tauri/target/release/muse-connector`. For local UI development, use `pnpm -C muse-connector tauri dev` (same isolated config as on Windows).

**Setup:** install Tailscale for Linux and run `sudo tailscale set --operator=$USER` once; otherwise the app cannot configure Funnel (serve config is denied).

**Limitation:** sandboxed command execution (`exec`) is Windows-only; on Linux it stays disabled and fails closed.

### macOS

You'll need a Rust toolchain, Node.js 22.12 or later, pnpm, and the Xcode Command Line Tools (`xcode-select --install`). From the repository root:

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles app --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

The app bundle is written to `muse-connector/src-tauri/target/release/bundle/macos/`. Run `pnpm -C muse-connector tauri build --no-bundle` to produce just the binary at `muse-connector/src-tauri/target/release/muse-connector`. For local UI development, use `pnpm -C muse-connector tauri dev` (same isolated config as on Windows).

**Setup:** install the Tailscale app from the website or the Mac App Store and sign in; the app discovers the CLI inside the app bundle (`/Applications/Tailscale.app/Contents/MacOS/Tailscale`) automatically, and Homebrew installs of `tailscale` / `cloudflared` (`/opt/homebrew/bin`) are discovered too. When using **Manage local drives (full access)** to access protected folders such as Desktop, Documents, or Downloads, allow the macOS system prompt or grant `MuseLink` access (or **Full Disk Access**) under **System Settings → Privacy & Security**.

**Limitation:** sandboxed command execution (`exec`) is Windows-only; on macOS it stays disabled and fails closed. Prebuilt macOS bundles are currently ad-hoc signed and not notarized, so browser-downloaded builds trigger Gatekeeper on first launch (follow the two-step instructions under **Download and install** above) or build locally from source using the commands here.

## Community

MuseLink-Turbo is maintained independently. Bug reports, compatibility feedback, and feature suggestions are welcome through this repository's [GitHub Issues](https://github.com/andyvandaric/MuseLink-Turbo/issues).

## Using MuseLink-Turbo with ACS

MuseLink-Turbo is the connector layer used by **ACS (Agentic Config Suites)**
to give AI agents a controlled, auditable path to your own machines.
If you run agent teams on top of MuseLink-Turbo, see ACS:
**https://uikode.com/acs**

### Running an agent team on MuseLink?

MuseLink-Turbo is the connector. **ACS (Agentic Config Suites)** is the managed multi-agent system built around it: a fleet of named AI personas with roles, memory, and workflows, set up on your machines for you. Every ACS buyer gets a managed setup and WhatsApp support from the ACS team.

**Meet ACS: [uikode.com/acs](https://uikode.com/acs)**

## License and acknowledgments

MuseLink-Turbo is open-sourced under the [MIT License](./LICENSE). The legacy file API is based on the [muse-file-bridge](https://github.com/TTNAN/muse-file-bridge) v0.3 protocol. See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for third-party licenses and bundled binary notices.

MuseLink-Turbo originated from the [MuseLink](https://github.com/Aenvo/MuseLink) codebase by Aenvo (MIT License, Copyright (c) 2026 Aenvo) and is now developed independently.

MuseLink-Turbo modifications and additions: Copyright (c) 2026 andyvandaric, released under the MIT License.
