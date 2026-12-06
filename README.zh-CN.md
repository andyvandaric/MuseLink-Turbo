<p align="center">
  <img src="assets/muselink-logo.png" alt="MuseLink 应用图标" width="128">
</p>

<h1 align="center">MuseLink-Turbo：Muse 远程与多设备连接器</h1>

**MuseLink-Turbo** 是本分支的所在地：一个为长时间运行的 Muse 代理工作而独立维护的 MuseLink 版本，在 [andyvandaric/MuseLink-Turbo](https://github.com/andyvandaric/MuseLink-Turbo) 公开开发，构建发布在本分支的[发布页](https://github.com/andyvandaric/MuseLink-Turbo/releases)。

MuseLink 最初由 Aenvo 创建，采用 MIT 许可证发布。本分支独立维护，与 Aenvo 无隶属关系，也未获得其背书。

## TL;DR

MuseLink-Turbo 是 MuseLink 的一个分支，它把 Muse 连接到你自己的 Windows、Linux 和 macOS 电脑上，然后退到幕后。可信的 Muse 令牌可以持有**持久的 Turbo 授权**（不必每个任务都点一次批准），每个令牌带有自己的**执行模式**（沙箱或完全访问，与 Turbo 相互独立），**Preprod 预发布配置**则让你在正式安装旁边并行测试。其余一切（连接端点、目录授权范围、审批台）都与上游 MuseLink 保持一致。

**下载：**[最新分支版本](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest) · **第一次看？**从[指南系列](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/)开始（英文）。

## 为什么要有 MuseLink-Turbo

上游 MuseLink 已经解决了最难的部分：在 Muse 与你自己的电脑之间建立一条安全、范围受控、可审计的连接。如果你每次只让代理工作几分钟，它已经足够。

Turbo 面向的是另一种用法：连续工作数小时的代理。当一个 Muse 会话在你的机器上跑一个漫长的构建、测试、修复循环时，上游的两个默认设置开始碍事。每个命令都要等人工点一次批准，人一离开循环就停摆；而沙箱决策是按安装一刀切，真实工作却混合着需要谨慎沙箱的任务和确实需要完整机器权限的任务。

所以这个分支只改三件事，其余全部保持上游：

- **Turbo 是持久授权，不是一个更长的计时器。**你批准一个令牌一次，授权跨重启和暂停一直有效，直到你亲自撤销；它批准的每个命令都带审计标记，日志里仍然能看清谁运行了什么。
- **批准与沙箱是两个独立的轴。**Turbo 决定*任务能否不问就运行*；执行模式决定*它如何运行*：在写入受限的沙箱里，还是完全访问。一个令牌可以是 Turbo + 沙箱（快，但仍受约束），也可以是人工批准 + 完全访问（每个任务都问，但不设沙箱）。四种组合真正独立。
- **Preprod 是一等配置。**长期运行的代理环境需要一个行为与生产一致、又不触碰生产环境的测试实例，所以本分支内置独立配置：自己的运行目录和单实例键，走同一条代码路径。

完整的故事（含截图和每个默认设置背后的理由）在下面的指南系列里，从 [MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/) 开始（英文；印尼语版：[MuseLink-Turbo: agen AI di mesin sendiri](https://uikode.com/id/blog/muselink-turbo-agen-ai-di-mesin-sendiri/)）。

## 指南

完整的 MuseLink-Turbo 指南系列发布在 UIKode 博客（英文与印尼语）：

**Start here:** [MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/) · [Bahasa Indonesia](https://uikode.com/id/blog/muselink-turbo-agen-ai-di-mesin-sendiri/)

1. [How to install MuseLink-Turbo](https://uikode.com/blog/how-to-install-muselink-turbo/) · [Cara install MuseLink-Turbo](https://uikode.com/id/blog/cara-install-muselink-turbo/)
2. [How to configure MuseLink-Turbo](https://uikode.com/blog/how-to-configure-muselink-turbo/) · [Cara mengatur config MuseLink-Turbo](https://uikode.com/id/blog/cara-mengatur-config-muselink-turbo/)
3. [How to connect MuseLink-Turbo to Muse](https://uikode.com/blog/how-to-connect-muselink-turbo-to-muse/) · [Cara menyambungkan MuseLink-Turbo ke Muse](https://uikode.com/id/blog/cara-menyambungkan-muselink-turbo-ke-muse/)
4. [The mode matrix: Sandboxed, Turbo, Full Access](https://uikode.com/blog/muselink-turbo-mode-matrix-sandboxed-turbo-full-access/) · [Matriks mode MuseLink-Turbo](https://uikode.com/id/blog/matriks-mode-muselink-turbo-sandboxed-turbo-full-access/)
5. [How to register for Muse and get 1B tokens (Indonesia)](https://uikode.com/blog/how-to-register-muse-1b-tokens-indonesia) · [Cara daftar Muse dan dapat 1B token](https://uikode.com/id/blog/cara-daftar-muse-dapat-1b-token-indonesia/)

## 本分支新增功能

### Turbo 模式（按令牌）
一种按令牌授予的持久授权，使该令牌的任务**无需逐次审批提示**即可
运行。授权保存在本机自己的存储中（`exec-turbo-grants.json`），在
应用重启和连接暂停/恢复后仍然有效——暂停只清除内存缓存，只有显式
撤销才会结束授权。Turbo 运行期间，应用横幅、“文件访问”页面和托盘
提示会显示其已运行时长和已批准的命令数量，每条由 Turbo 批准的命令
都会在审计中标记为 `turbo:<grant_id>`，并且可以一键关闭 Turbo，
还可以选择中止正在运行的命令。Turbo 与限时授权共用同一审批判定点，
并对该令牌取而代之。

### 执行模式（按令牌，与 Turbo 相互独立）
每个令牌都带有执行模式：**Sandboxed**（任务始终在受限沙箱中运行）
或 **Full access**（任务始终无沙箱运行）。模式只控制沙箱，Turbo
只控制审批——四种组合相互独立地工作，记录会分别注明审批来源和
沙箱状态。界面中每个令牌行都显示模式徽章（Sandboxed /
Full access · No sandbox），并可直接在行内切换模式；切换到
Full access 时会要求确认。

### Preprod 预发布配置
应用可以作为独立的 **preprod 配置**与生产安装并行运行——拥有自己
的运行目录和单实例键，共享生产代码路径并使用真实的本地根目录
（不含开发用虚拟盘），因此测试实例不会与正式实例冲突。

### 端口自动重定位
如果应用目标的隧道端口已被占用，它会沿候选阶梯自动切换并保持
可达；获胜的**有效端口会被持久化**回应用状态，下次启动即从正确
的端口开始。

### 哈希多令牌存储
代理令牌以哈希形式存储，可多个并存。旧版单令牌会在首次启动时
自动迁移——现有连接无需重新配置即可继续工作。

### 界面语言纯净度
英文模式不含任何硬编码的中文字符串，并由构建时接入的纯净度检查
守护；一处英/韩取值互换的问题已修复。

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> · <a href="README.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> ·
  <a href="https://github.com/andyvandaric/MuseLink-Turbo/releases/latest">下载最新版</a> ·
  <a href="#使用指南">使用指南</a> · <a href="#从源码构建">源码构建</a> ·
  <a href="CHANGELOG.md">更新日志</a>
</p>

<p align="center">
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-0078D4">
  <img alt="Linux x64" src="https://img.shields.io/badge/Linux-x64-FCC624?logo=linux&amp;logoColor=black">
  <img alt="macOS Universal" src="https://img.shields.io/badge/macOS-Universal-181717?logo=apple&amp;logoColor=white">
  <img alt="Tauri 2" src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&amp;logoColor=white">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-green"></a>
</p>

![Muse连接器概览页，显示连接状态、连接入口和文件访问趋势](assets/readme/zh-cn/overview.png)

## MuseLink 能做什么

- **无需公网 IP 或端口转发即可远程访问**：三种加密 HTTPS 端点：Tailscale Funnel（公网、令牌鉴权）、Tailscale Serve（仅 Tailnet，端点永不离开你的 tailnet）、或你自己域名上的 Cloudflare 命名隧道。两种 Tailscale 模式永不意外串扰：Serve 拒绝接管正在工作的公网 Funnel，Funnel 拒绝把 Serve 映射自动升级为公网。
- **多机器、多 Muse**：在台式机、笔记本、Mac 和 Linux 主机上同时运行连接器；每台设备有自己的名称和连接器，每个 Muse 有自己的令牌（仅以 SHA-256 哈希存储），各自的操作与目录范围独立，可单独撤销。
- **范围受控的文件访问**：授权选定的目录或整块本地驱动器，凭证与系统路径默认受保护；Muse 按名快速搜索，通过操作系统校验的句柄读写文件，支持大文件分块读取与原始二进制流。
- **受控的命令执行（Windows）**：默认关闭；启用后，命令在按工作区写入受限的沙箱中运行，遵循三级批准模型，并可选带外网页审批台（独立 PIN、仅内存的限时自动批准）。Muse 令牌无法触及审批台，被提示注入的代理也不能批准自己的命令或扩大自己的权限。
- **桌面端控制**：合并、可筛选的访问/运行日志（可导出）、磁盘与索引管理、后台更新检查与桌面通知、托盘新版本快捷入口、应用内更新日志弹窗、静默开机启动与关闭时最小化到托盘，以及简体中文 / 英文 / 日文 / 韩文界面。

## 界面预览

右下角的配置指引会带你完成文件授权、准备连接入口、接入 Muse 和首次试用。之后可以在「连接」按暴露面切换 Tailnet 内网 / 公网入口并管理多 Muse 独立令牌，在「文件权限」调整目录授权、命令沙箱、跨设备远程审批与分档限时免审批。

<table>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/zh-cn/setup-guide.png"><img src="assets/readme/zh-cn/setup-guide.png" alt="连接页按暴露面选择连接入口，支持 Tailscale Serve 仅 Tailnet 内网、Funnel 与自定义端口"></a><br>
      <sub>连接方式 · Tailscale Serve 内网 / 公网按需选择</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/zh-cn/file-access.png"><img src="assets/readme/zh-cn/file-access.png" alt="文件权限页的跨设备远程审批设置，展示路由策略、独立高风险确认密码与已配对设备列表"></a><br>
      <sub>跨设备设置 · 路由策略、PIN 锁与审批设备</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/zh-cn/timed-grant-dialog.png"><img src="assets/readme/zh-cn/timed-grant-dialog.png" alt="分档限时免审批确认弹窗，展示沙箱内免审批与完全放行档位、限时选项与结构化风险提示"></a><br>
      <sub>限时免审批 · 分档风险确认与仅内存生效</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/zh-cn/multi-tokens.png"><img src="assets/readme/zh-cn/multi-tokens.png" alt="连接页的多 Muse 命名专用令牌列表，展示名称同步、备注与待首次接入状态"></a><br>
      <sub>多 Muse 管理 · 独立令牌与名称同步</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/zh-cn/token-editor.png"><img src="assets/readme/zh-cn/token-editor.png" alt="编辑 Muse 令牌弹窗，展示受控操作开关与树形文件夹勾选列表"></a><br>
      <sub>权限细分 · 操作开关与树形目录</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/zh-cn/approval-dialog.png"><img src="assets/readme/zh-cn/approval-dialog.png" alt="本机命令审批弹窗，展示发起请求的 Muse 身份核对、可点击目录、一键复制命令与 3 分钟倒计时"></a><br>
      <sub>本机审批 · 发起 Muse 身份核对与 3 分钟倒计时</sub>
    </td>
  </tr>
</table>

### 跨设备远程审批台（独立网页）

无需在手机或另一台电脑上安装任何客户端，直接通过浏览器打开受控电脑的 `/approval` 地址并用 3 分钟一次性配对码绑定，即可远程审批命令、管理限时免审批与执行 L1 紧急停用：

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/readme/zh-cn/web-approval-login.png"><img src="assets/readme/zh-cn/web-approval-login.png" alt="跨设备远程审批台配对登录页，展示 3 分钟一次性配对码输入、本机设备名与带外安全隔离提示"></a><br>
      <sub>配对登录页 · 3 分钟一次性配对码与带外隔离声明</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/readme/zh-cn/web-approval-console.png"><img src="assets/readme/zh-cn/web-approval-console.png" alt="跨设备远程审批控制台，展示待审批高风险命令与 PIN 校验、限时免审批开关、L1 令牌紧急停用与分页最近执行记录"></a><br>
      <sub>审批控制台 · 实时审批、PIN 锁、L1 紧急停用与分页记录</sub>
    </td>
  </tr>
</table>

以上全部截图均来自 MuseLink-Turbo 界面，所用设备名、目录、地址、令牌与访问统计均为虚拟演示数据，不含任何真实环境信息。

## 下载与安装

**本分支：** Turbo 分支构建（Windows x64，未签名便携 exe）发布在本分支的[发布页](https://github.com/andyvandaric/MuseLink-Turbo/releases)。下载最新 fork 版本，运行 `muse-connector.exe`，并遵循发布说明中的安装说明——该二进制未做代码签名，首次运行时 Windows SmartScreen 会发出警告。使用 Turbo：在应用中选择令牌、设置其执行模式，并为该令牌启用 Turbo（见上方“本分支新增功能”）。下方表格中的上游构建不包含本分支的功能。

**一行安装（本 fork）：**

Windows (PowerShell)：

```powershell
irm https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.ps1 | iex
```

macOS：

```sh
curl -fsSL https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.sh | sh
```

Linux：

```sh
curl -fsSL https://raw.githubusercontent.com/andyvandaric/MuseLink-Turbo/main/install.sh | sh
```

脚本会下载本 fork 的最新版本，并用该版本的 `SHA256SUMS.txt` 校验 SHA256 后再安装。诚实说明：Windows 二进制未签名，首次运行可能出现 SmartScreen 警告；macOS 构建为 adhoc 签名、未经公证——安装脚本会移除隔离标记，可直接打开。

在 [GitHub Releases](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest) 选择 Windows x64、Linux x64 或 macOS（Apple Silicon & Intel 通用版）安装文件（Windows 版本需要 WebView2）。

| 版本 | 下载与启动 |
| --- | --- |
| Windows 免安装版 | 下载 `MuseLink-<version>-windows-x64-portable.zip`，完整解压后运行 `muse-connector.exe`（支持新版本提醒与一键跳转下载）。 |
| Windows 安装版 | 下载 `MuseLink-<version>-windows-x64-setup.exe`，运行安装程序（支持在「关于 → 检查更新」应用内验签下载并自动重启升级）。 |
| Linux AppImage | 下载 `MuseLink-<version>-x86_64.AppImage`，赋予执行权限后直接运行（支持应用内验签下载并自动重启升级，并附带 `.zsync` 支持 AppImageUpdate 增量更新）。 |
| Linux deb | 下载 `MuseLink-<version>-linux-x64.deb` 使用包管理器安装（支持新版本提醒、查看更新详情与跳转下载）。 |
| macOS 安装镜像（通用版） | 下载 `MuseLink-<version>-macos-universal.dmg`，打开后将 `MuseLink.app` 拖入 `Applications`（支持 Apple Silicon 与 Intel，支持新版本提醒与跳转下载）。 |
| macOS 便携包（通用版） | 下载 `MuseLink-<version>-macos-universal.app.zip`，解压后即可得到 `MuseLink.app`（免挂载镜像）。 |

可用同一 Release 中的 `SHA256SUMS.txt` 校验下载文件。MuseLink 主程序及安装包尚未进行商业代码签名，Windows 可能提示未知发布者。本项目已申请 [SignPath Foundation](https://signpath.org) 免费代码签名，Windows 发布文件将由 SignPath Foundation 提供代码签名，政策见 [CODE_SIGNING_POLICY.md](./CODE_SIGNING_POLICY.md)。

> **macOS 首次启动特别提示（重要）：** 由于 macOS 包尚未经过 Apple 开发者签名与公证（Notarization），从浏览器下载后首次打开会被系统 Gatekeeper 拦截。请按以下两步放行：
> 1. 先双击尝试打开一次 `MuseLink.app`，被拦截后打开 **系统设置 → 隐私与安全性**，向下滚动到「安全性」区域点击 **仍要打开**；
> 2. 若在 macOS Sequoia（15+）上仍提示「已损坏，无法打开」，在终端执行一次清除下载隔离属性命令后即可正常打开：
>    ```bash
>    xattr -dr com.apple.quarantine /Applications/MuseLink.app
>    ```
> （如更偏好完全本地编译，也可参考下方 [从源码构建 → macOS](#macos)；Linux 同样支持 [从源码构建 → Linux](#linux)。）

## 使用指南

默认连接方式需要安装 [Tailscale](https://tailscale.com/download) 并登录。

1. 在「概览」或「连接」点击「开始指引」。
2. 选择要授权的文件夹或磁盘。磁盘模式默认选中所有可用的本机固定磁盘，展开下拉框即可调整。
3. 生成 Muse 专用令牌并准备好所选连接方式：Funnel 按指引授权公网入口，Serve 确认发起请求的设备可访问同一 Tailnet，Cloudflare 在「连接」页配置域名与命名隧道；随后开启连接并验证入口。
4. 保存这台电脑的设备名称，再把接入说明发给 Muse。确认 Muse 使用该名称创建或更新连接器，把专用令牌粘贴到 Muse 发来的安全卡片。
5. 在授权范围内挑一份无敏感内容的文件试读，核对 Muse 返回的内容。

接入多台电脑时，每台电脑使用不同的设备名称、独立的连接器和专用令牌。请在 Muse 中点名要访问的设备，例如「在笔记本上找 `hello.txt`」。在「连接」页可以修改设备名称。已接入的设备改名后，复制改名说明并粘贴给 Muse。收到 Muse 的回执后，待更新状态会自动清除。也可以在 Muse 确认新名称后，回到「连接」页手动确认。

第一次保存授权后，文件索引会在后台建立（Windows 优先使用内置 Everything，macOS 优先使用系统 Spotlight 并在未覆盖目录自动回退内置目录索引）。在「连接」页可为不同 Muse 创建、轮换、启停或撤销独立专用令牌并设定子权限；在「设置 → 数据」可以查看本机数据、文件索引占用/重建、日志清除与导出以及一键撤销全部专用令牌。「设置 → 常规」可切换界面语言（首次启动自动匹配系统语言，非中 / 日 / 韩环境默认英文）、开机静默自启、关闭窗口时最小化到托盘及新版本系统桌面通知开关；如需兼容早期 File Bridge（`/api/*`），可在「设置 → 兼容性」按需开关旧版 `/api` 接口并管理旧版文件令牌（Muse连接器 v0.1.0 及以上用户无需开启）。

## 权限与连接边界

- **文件与敏感路径保护**：Muse 的操作受已保存的授权范围和当前系统账户权限约束。目录选择按文件系统目录对象去重，大小写敏感卷上同名异大小写的目录可分别授权。默认排除凭证私钥目录、含令牌配置与浏览器凭证库（如 `~/.muse-bridge`、`~/.ssh`、`~/.aws`、`~/.gnupg`、`~/.docker`、`~/.kube`、`~/.azure`、gcloud、`~/.npmrc`、`~/.pypirc`、macOS `~/Library/Keychains` 及 Chrome / Edge / Firefox 凭证容器），并对系统目录、启动项、Shell Profile、`.gitconfig` 与程序自身目录（含 macOS `.app` 包）启用默认写保护；文件读取与原子写入通过已校验的内核句柄完成。
- **每工作区独立写受限沙箱**：命令执行仅支持 Windows 且默认关闭，需在「文件权限」开启并至少授权一个可读写的项目范围后才会向 Muse 公布命令工具（开启后请重新复制接入说明发给 Muse）。命令默认运行在 Windows 写受限沙箱（`CreateRestrictedToken(WRITE_RESTRICTED)` + `JobObject` 内存/进程数硬限制；执行超时由运行时轮询强制，并非 JobObject 的时间限制）中，按工作区路径派生独立 SID，写入范围限于当次指定的具体项目子目录与单任务隔离临时目录（禁止直接对盘符根目录执行，不同项目与父子目录之间互不可写）；但需注意，受限令牌同时包含 `Everyone`（S-1-1-0）与 `RESTRICTED`（S-1-5-12）SID，凡对这些 SID 开放写权限的位置（例如对 `Everyone` 可写的共享文件夹或自定义目录）同样可写。沙箱仅限制写入、不隔离读取，读取以当前执行用户的权限进行；同时剥离内部与凭证类环境变量、失败即拒（绝不静默降级无沙箱）。
- **三档风险分流、跨设备远程审批与限时免审批**：
  - **自动放行**：项目内常见只读与标准开发构建/测试命令（如 `git status`/`diff`/`log`、`cargo test`/`check`、`pnpm build`、`pytest` 等），快速命令在短等待内直接返回 HTTP 200 与完整输出；纯只读直调命令不触碰工作区写权限。
  - **项目会话免打扰与只读系统诊断**：首次在某项目目录内使用 `powershell`/`cmd`、纯只读系统诊断（如 `sc query`/`qc`、`reg query`、`wevtutil qe`/`gl`/`el`、`driverquery`、`systeminfo`）、安装/变更依赖或 `git push` 时，自动唤醒本机审批窗（或推送至已配对的远程审批台；桌面端与网页端统一 3 分钟 / 180 秒未确认自动拒绝），支持通过 `GET /agent/v1/exec/<job_id>?wait_ms=20000` 长轮询实时感知结果，可选择「仅允许这一次」或「本次会话允许该项目」（4 小时有效、按目录严格隔离，可在「文件权限 → 收回会话授权」一键撤销）。
  - **强制单次确认**：触碰敏感目录、命令含跨目录路径（`..`）、强制推送、递归/强制删除、系统修改工具、混淆脚本、远程下载即执行（download cradle）或显式请求 `unsandboxed` 时，始终要求单次确认，不提供会话免打扰。
  - **跨设备远程审批控制台与带外零信任隔离（`/approval`，默认关闭）**：可在 Windows「文件权限」按需开启（关闭时全部 `/approval/*` 返回 404）。其安全设计遵循「带外凭证隔离 + 最小权限」原则：
    - **双向凭证隔离**：`/approval/*` 强制拒绝任何携带 `Authorization` 头的请求，Muse 持有的 `mfa_` 专用令牌**绝对无法访问审批台、自批命令或开启免审批**；反之，审批端浏览器仅使用独立 `HttpOnly; SameSite=Strict`（HTTPS 下附加 `Secure`）会话 Cookie（`mas_`），无法调用任何 `/agent/v1/*` 文件或命令接口。
    - **防爆破、防 CSRF / XSS / 点击劫持**：通过本机生成的 3 分钟高熵一次性内存配对码绑定浏览器（用后即焚、带失败限流锁定）；全部写请求强制校验 `X-MuseLink-CSRF` 自定义头与 `Sec-Fetch-Site` / `Origin` 同源核对，并附加严格 CSP、`X-Frame-Options: DENY`、`X-Content-Type-Options: nosniff` 与 `Cache-Control: no-store`；磁盘文件 `remote-approval.json` 仅存加盐哈希及 100,000 次迭代独立确认密码（PIN）哈希，纳入敏感路径保护（AI 不可读）并对审计日志中的 `mas_` 自动脱敏。
    - **L1 只收不扩边界与推荐组合**：**官方推荐组合为「Tailscale Serve（仅 Tailnet 内网）+ 独立高风险确认密码（PIN）」**；若使用公网隧道（Funnel / Cloudflare），`/approval` 配对页公网可达，务必开启独立高风险确认密码（连接页与远程审批设置页也会主动提示）。远程审批台支持「远程优先 / 仅远程 / 双端提醒」路由（远程优先在主窗口隐藏时不抢本机焦点、无远程在线时回退本机弹窗；仅远程不回退本机弹窗）、高风险确认密码（批准高风险/非沙箱命令或远程开启完全放行时必验 PIN，拒绝与紧急停用免 PIN 秒生效）以及 L1 紧急停用单个 Muse 令牌，**严禁远程新增或扩大本机 `AccessPolicy` 授权目录**。
  - **分档限时免审批（仅存内存，零持久化）**：建议仅在有人值守的短窗口排障时使用，任务结束后及时收回。可为单个 Muse 令牌临时开启「档位 2 · 沙箱内免审批」或「档位 3 · 高风险完全免审批」（15/30/60 分钟预设或自定义 1–24 小时上限；档位 3 超过 4 小时须输入时长数字二次确认），强制弹窗确认风险与免责声明（切换档位自动重置勾选 + 防误触倒计时），双端顶部显示常驻红色/琥珀色倒计时横幅与一键「收回并中止」；重启、暂停连接、关闭命令执行或停用令牌立即清空，所有执行仍完整写入审计日志。
- **紧急中止与审计清理**：关闭命令执行开关或暂停连接时会立即中止全部运行中命令与待审批请求并强杀进程树；停用、轮换或撤销单个 Muse 专用令牌时仅精准中止该令牌名下的作业与会话，不影响其他已接入的 Muse；保存并收紧文件权限时，也会立即终止失去授权项目的运行中命令（含子进程）并撤销其审批与会话（已写入内容不会回滚，其他仍获授权的项目继续运行）。审计与运行日志自动脱敏 `mfa_` 专用令牌并记录调用令牌来源，在「日志」页默认提供「全部类型」合并时间线并折叠连续成功健康探测，支持按「文件操作」「命令执行」「审批记录」（含审批过期记录）、「访问日志」与「运行日志」筛选并导出 CSV/JSONL；应用退出时通过 Windows JobObject 自动回收托管的 `Everything.exe`、`cloudflared` 与命令子进程。
- **权限切换与旧版 `/api` 兼容**：首次保存文件授权时，Muse 默认可搜索、读取和写入所选范围。切换到指定文件夹时，只保留原授权范围覆盖的操作；从文件夹切换到磁盘时，需要确认对所选磁盘启用全部操作。早期 File Bridge 兼容接口（`/api/*`）默认关闭（全部 `/api/*` 返回 404 且不再自动生成旧版令牌，公网入口仅暴露 `/agent/v1`；纯旧版 File Bridge 存量用户升级后自动保持开启）；如需兼容可在「设置 → 兼容性」按需开关，旧接口仅限于已保存的指定文件夹或既有旧配置（不影响新版 Muse 整机授权），继续遵守旧版只读配置，且旧版 `/api/write` 须显式传入字符串 `content`（空文件请传 `"content": ""`）。
- **连接与多 Muse 令牌管理**：单台电脑支持为多个 Muse 分别创建独立专用令牌（磁盘仅保存 SHA-256 哈希，明文仅在新建或单令牌轮换时一次性展示并支持隐私剪贴板复制；存量旧版 `agent-token` 升级后自动无感迁移），每个令牌可独立限定操作开关与目录子集、独立启停/轮换/撤销，并通过 `POST /agent/v1/client/identity` 自动同步 Muse 名称（本机仅编辑不可被 AI 篡改的备注，审批弹窗与审计日志同步展示）。在 Linux 与 macOS 上，凭证目录（`0700`）与令牌文件（`0600`）仅允许当前用户访问。本机与入口探测使用独立的内存态短效探针凭证请求 `GET /agent/v1/health`（仅放行健康检查，不受授权目录数量影响）；已认证的 Muse 还可通过只读接口 `GET /agent/v1/connection` 查询当前连接方式、暴露面（`tailnet` / `public`）、HTTPS 端口及远程审批/PIN 状态（不返回域名、隧道 ID 或本机路径），便于准确判断连接安全姿态；临时断网或工具未就绪时会以最长 2 分钟的退避间隔持续尝试恢复，端口或映射冲突会暂停自动重试并在处理后可通过「立即重试」恢复。Cloudflare 命名隧道会通过本地 `/ready` 确认边缘连接就绪，并在「连接」页分别展示进程状态、边缘连接、本机验证时间与脱敏错误分类（原始工具输出不写入日志）。若运行 Muse app 的设备（如 Mac、手机或平板）与目标电脑登录同一 Tailscale 账号且不希望暴露公网，可在「连接」页切换为 **Tailscale Serve（仅 Tailnet 内网）**（主控端不用装 MuseLink）；Tailscale Funnel 支持 `443`（默认）、`8443`、`10000` 端口，Tailscale Serve 支持自定义 HTTPS 端口（`1–65535`），方便与同机其他 Tailscale 服务共存（若所选端口已手动配置同目标 `tailscale serve`，Funnel 模式会拒绝自动升级为公网并提示切换；Serve 模式同样拒绝接管已开启公网 Funnel 的入口；已存在的同模式同目标手动映射会被借用，暂停或退出时仅停用本地 API 并保留手动或被外部修改的映射）。Cloudflare 命名隧道需要账户下的可用域名，切换提供方或端口导致连接地址变化时需更新 Muse 中的连接地址。
- **文件大小限制、大文件读取与条件写入**：新版 `/agent/v1/read` 整文件 JSON 读取上限为 **10 MiB**，并在读取与 `/agent/v1/write` 写入响应中返回内容哈希 `edit_version`；编辑已有文件时可传入 `if_version`，同一 MuseLink 实例内并发冲突将返回 HTTP 412 提示先重读再合并（外部本机编辑器不参与此提交锁）。同时支持 `offset`/`limit` 分片读取（对文件总大小**无硬上限**，JSON 单片默认 2 MiB、上限 4 MiB，配合 `if_match` / `ETag` 防止中途变更）以及 `raw=1` 原始二进制直传（无 Base64 膨胀，单次上限 32 MiB，超过 4 MiB 推荐按 4 MiB 分片，兼顾速度与隧道稳定性）。单文件写入上限为 **10 MiB**，旧版 `/api/read` 保持 **2 MiB** 以兼容 v0.3 协议。

## 从源码构建

### Windows

准备 Windows、WebView2、Node.js 22.12 或更新版本、pnpm、Rust MSVC 工具链与 Visual Studio C++ Build Tools。在仓库根目录运行下面的命令启动开发环境。

```powershell
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector tauri dev
```

开发模式使用独立的本机配置与模拟连接。以下命令用于构建前端、运行测试和生成 NSIS 安装包。

```powershell
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles nsis
```

安装包输出在 `muse-connector/src-tauri/target/release/bundle/nsis/`。如未配置更新签名私钥 `TAURI_SIGNING_PRIVATE_KEY`，本地构建未签名安装包请附加 `--config '{\"bundle\":{\"createUpdaterArtifacts\":false}}'`；如只需 EXE，运行 `pnpm -C muse-connector tauri build --no-bundle`，输出为 `muse-connector/src-tauri/target/release/muse-connector.exe`。

### Linux

需要 Rust 工具链、Node.js 22.12 或更新版本、pnpm，以及系统依赖包：`build-essential`、`pkg-config`、`libwebkit2gtk-4.1-dev`、`libgtk-3-dev`、`libayatana-appindicator3-dev`、`librsvg2-dev`、`libsoup-3.0-dev`、`libxdo-dev`、`libssl-dev`。在 Debian/Ubuntu 上可执行：

```bash
sudo apt install build-essential pkg-config libwebkit2gtk-4.1-dev libgtk-3-dev \
  libayatana-appindicator3-dev librsvg2-dev libsoup-3.0-dev libxdo-dev libssl-dev
```

在仓库根目录运行：

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --no-bundle
```

发布二进制位于 `muse-connector/src-tauri/target/release/muse-connector`。本地界面开发同样使用 `pnpm -C muse-connector tauri dev`（与 Windows 相同的隔离配置）。

**配置：** 在 Linux 上安装 Tailscale 后，需执行一次 `sudo tailscale set --operator=$USER`，否则应用无法配置 Funnel（serve 配置会被拒绝）。

**限制：** 沙箱命令执行（`exec`）目前仅支持 Windows；在 Linux 上保持关闭并以失败收口。

### macOS

需要 Rust 工具链、Node.js 22.12 或更新版本、pnpm，以及 Xcode Command Line Tools（`xcode-select --install`）。在仓库根目录运行：

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles app --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

应用包输出在 `muse-connector/src-tauri/target/release/bundle/macos/`。如只需二进制，运行 `pnpm -C muse-connector tauri build --no-bundle`，输出为 `muse-connector/src-tauri/target/release/muse-connector`。本地界面开发同样使用 `pnpm -C muse-connector tauri dev`（与 Windows 相同的隔离配置）。

**配置：** 从官网或 Mac App Store 安装 Tailscale 应用并登录即可；应用会自动发现应用包内的命令行工具（`/Applications/Tailscale.app/Contents/MacOS/Tailscale`），Homebrew 安装的 `tailscale` / `cloudflared`（`/opt/homebrew/bin`）同样会被发现。使用「管理本机磁盘（整机授权）」访问桌面、文稿或下载等受保护目录时，请在系统弹窗中点击允许，或在「系统设置 → 隐私与安全性」为 `MuseLink` 授予对应权限或「完全磁盘访问权限」。

**限制：** 沙箱命令执行（`exec`）目前仅支持 Windows；在 macOS 上保持关闭并以失败收口。macOS 预构建包目前未签名、未公证，从浏览器下载后首次打开会被 Gatekeeper 拦截（请按上方「下载与安装」中的两步指引放行），也可直接按本节步骤本地从源码构建。

## 社区

本分支独立于上游维护。欢迎通过本仓库的 [GitHub Issues](https://github.com/andyvandaric/MuseLink-Turbo/issues) 提交 MuseLink-Turbo 的问题报告、兼容性反馈和功能建议。

## 在 ACS 中使用 MuseLink

MuseLink 是 **ACS（Agentic Config Suites）** 所使用的连接层，
为 AI 代理提供一条受控、可审计的通往你自己机器的路径。
如需在 MuseLink 之上运行代理团队，请参阅 ACS：
**https://uikode.com/acs**

### 在 MuseLink 上运行代理团队？

MuseLink-Turbo 是连接层。**ACS（Agentic Config Suites）** 是围绕它构建的托管多代理系统：一支有名字、有角色、有记忆和工作流的 AI 角色团队，为你直接在你的机器上完成配置。每位 ACS 购买者都获得托管式配置和 ACS 团队的 WhatsApp 支持。

**了解 ACS：[uikode.com/acs](https://uikode.com/acs)**

## 许可证与致谢

本项目采用 [MIT License](./LICENSE) 开源。旧版文件接口基于 [muse-file-bridge](https://github.com/TTNAN/muse-file-bridge) v0.3 协议；第三方许可与随包组件声明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

本分支基于 Aenvo 的 [MuseLink](https://github.com/Aenvo/MuseLink)（MIT 许可证，Copyright (c) 2026 Aenvo）。

MuseLink-Turbo modifications and additions: Copyright (c) 2026 andyvandaric, released under the MIT License.
