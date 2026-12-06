<p align="center">
  <img src="assets/muselink-logo.png" alt="MuseLink 앱 아이콘" width="128">
</p>

<h1 align="center">MuseLink-Turbo: Muse용 원격 및 멀티 디바이스 커넥터</h1>

**MuseLink-Turbo**는 이 포크의 본거지입니다. 오래 실행되는 Muse 작업을 위해 독립적으로 유지되는 MuseLink로, [andyvandaric/MuseLink-Turbo](https://github.com/andyvandaric/MuseLink-Turbo)에서 공개 개발되며 빌드는 [포크 릴리스 페이지](https://github.com/andyvandaric/MuseLink-Turbo/releases)에 게시됩니다.

MuseLink는 원래 Aenvo가 만들었으며 MIT 라이선스로 공개되었습니다. 이 포크는 독립적으로 유지되며 Aenvo와 제휴하지 않았고, 그 보증도 받지 않았습니다.

## TL;DR

MuseLink-Turbo는 MuseLink의 포크로, Claude를 자신의 Windows, Linux, macOS 컴퓨터에 연결한 뒤에는 방해하지 않습니다. 신뢰할 수 있는 Muse 토큰은 **영구 Turbo 권한**(작업마다 승인 클릭 불필요)을 가질 수 있고, 각 토큰에는 고유한 **실행 모드**(샌드박스 또는 전체 접근, Turbo와 독립)가 있으며, **Preprod 프로필**로 운영 환경 옆에 테스트 환경을 나란히 둘 수 있습니다. 그 외의 모든 것(엔드포인트, 폴더 범위, 승인 콘솔)은 업스트림 MuseLink와 동일하게 동작합니다.

**다운로드:** [최신 포크 릴리스](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest) · **처음이신가요?** [가이드 시리즈](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/)부터 시작하세요(영어).

## MuseLink-Turbo가 존재하는 이유

업스트림 MuseLink는 이미 어려운 부분을 해결했습니다. Claude와 자신의 컴퓨터 사이에 안전하고 범위가 제한되며 감사 가능한 연결을 만드는 것입니다. 에이전트를 한 번에 몇 분만 실행한다면 그것으로 충분합니다.

Turbo는 다른 사용 방식을 위해 존재합니다. 몇 시간씩 일하는 에이전트입니다. Muse 세션이 사용자의 컴퓨터에서 긴 빌드-테스트-수정 루프를 돌릴 때, 업스트림의 두 가지 기본값이 걸리기 시작합니다. 모든 명령이 사람의 승인 클릭을 기다리므로 자리를 비우면 루프가 멈춥니다. 그리고 샌드박스 결정은 설치 단위의 전부 아니면 전무인데, 실제 작업에는 신중하게 샌드박스화할 작업과 정당하게 컴퓨터 전체가 필요한 작업이 섞여 있습니다.

그래서 이 포크는 정확히 세 가지만 바꾸고, 나머지는 모두 업스트림 그대로 둡니다.

- **Turbo는 더 긴 타이머가 아니라 영구 권한입니다.** 토큰을 한 번 승인하면 권한은 재시작과 일시 중지를 넘어, 사용자가 직접 취소할 때까지 유지됩니다. 승인한 모든 명령에는 감사 태그가 붙어, 로그에는 누가 무엇을 실행했는지가 그대로 남습니다.
- **승인과 샌드박스는 독립된 두 축입니다.** Turbo는 *작업이 묻지 않고 실행해도 되는지*를 정하고, 실행 모드는 *어떻게 실행할지*(쓰기 제한 샌드박스인지, 전체 접근인지)를 정합니다. Turbo + 샌드박스(빠르지만 격리 유지), 수동 승인 + 전체 접근(매번 묻지만 격리 없음) 등 네 가지 조합이 진정으로 독립적입니다.
- **Preprod는 일급 프로필입니다.** 오래 실행되는 에이전트 환경에는 운영과 똑같이 동작하면서 운영에는 닿지 않는 테스트 인스턴스가 필요합니다. 그래서 포크에는 자체 홈과 단일 인스턴스 키를 갖고 같은 코드 경로를 타는 별도 프로필이 들어 있습니다.

스크린샷과 각 기본값의 이유를 담은 전체 이야기는 아래 가이드 시리즈에 있습니다. [MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/)(영어)부터 시작하세요.

## 가이드

MuseLink-Turbo의 전체 가이드 시리즈는 UIKode 블로그에 있습니다(영어와 인도네시아어):

**Start here:** [MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/) · [Bahasa Indonesia](https://uikode.com/id/blog/muselink-turbo-agen-ai-di-mesin-sendiri/)

1. [How to install MuseLink-Turbo](https://uikode.com/blog/how-to-install-muselink-turbo/) · [Cara install MuseLink-Turbo](https://uikode.com/id/blog/cara-install-muselink-turbo/)
2. [How to configure MuseLink-Turbo](https://uikode.com/blog/how-to-configure-muselink-turbo/) · [Cara mengatur config MuseLink-Turbo](https://uikode.com/id/blog/cara-mengatur-config-muselink-turbo/)
3. [How to connect MuseLink-Turbo to Muse](https://uikode.com/blog/how-to-connect-muselink-turbo-to-muse/) · [Cara menyambungkan MuseLink-Turbo ke Muse](https://uikode.com/id/blog/cara-menyambungkan-muselink-turbo-ke-muse/)
4. [The mode matrix: Sandboxed, Turbo, Full Access](https://uikode.com/blog/muselink-turbo-mode-matrix-sandboxed-turbo-full-access/) · [Matriks mode MuseLink-Turbo](https://uikode.com/id/blog/matriks-mode-muselink-turbo-sandboxed-turbo-full-access/)
5. [How to register for Muse and get 1B tokens (Indonesia)](https://uikode.com/blog/how-to-register-muse-1b-tokens-indonesia) · [Cara daftar Muse dan dapat 1B token](https://uikode.com/id/blog/cara-daftar-muse-dapat-1b-token-indonesia/)

## 이 포크에서 추가된 기능

### Turbo 모드(토큰 단위)
토큰별로 부여되는 영속 권한으로, 해당 토큰의 작업이 **작업별 승인 프롬프트 없이** 실행될 수 있게 합니다. 권한은 기기의 전용 저장소(`exec-turbo-grants.json`)에 저장되며 앱 재시작과 연결 일시 중지/재개 후에도 유지됩니다 — 일시 중지는 메모리 캐시만 지우며, 권한을 끝내는 것은 명시적인 취소뿐입니다. Turbo가 실행되는 동안 앱 배너, 파일 접근 페이지, 트레이 툴팁에는 경과 시간과 승인한 명령 수가 표시되고, Turbo가 승인한 모든 명령은 감사에 `turbo:<grant_id>`로 태그되며, 한 번의 클릭으로 Turbo를 끌 수 있고 실행 중인 명령을 중단할 수도 있습니다. Turbo는 기간 한정 권한과 동일한 승인 결정 지점을 공유하며 해당 토큰에 대해서는 그것들을 대체합니다.

### 실행 모드(토큰 단위, Turbo와 독립)
모든 토큰에는 실행 모드가 있습니다: **Sandboxed**(작업은 항상 제한된 샌드박스에서 실행) 또는 **Full access**(작업은 항상 샌드박스 없이 실행). 모드는 샌드박스만 제어하고 Turbo는 승인만 제어합니다 — 네 가지 조합은 독립적으로 동작하며, 기록은 승인 출처와 샌드박스 상태를 따로 귀속시킵니다. UI의 각 토큰 행에는 모드 칩(Sandboxed / Full access · No sandbox)이 표시되고 그 자리에서 모드를 전환할 수 있습니다. Full access로 전환할 때는 확인이 필요합니다.

### Preprod 프로필
앱은 운영 설치와 나란히 독립된 **Preprod 프로필**로 실행될 수 있습니다 — 자체 실행 홈과 단일 인스턴스 키를 가지고, 운영 코드 경로를 공유하며 실제 로컬 루트를 사용합니다(개발용 픽스처 없음). 그래서 테스트 인스턴스가 운영 인스턴스와 충돌하지 않습니다.

### 포트 자동 재배치
앱이 목표로 하는 터널 포트가 사용 중이면 후보 래더를 올라가 도달 가능성을 유지합니다. 결정된 **유효 포트는** 앱 상태에 **영속 저장**되어, 다음 실행 때는 올바른 포트에서 시작합니다.

### 해시된 다중 토큰 저장소
에이전트 토큰은 해시되어 여러 개가 나란히 저장됩니다. 구 단일 토큰은 첫 실행 시 자동 마이그레이션되어 기존 연결은 재설정 없이 계속 동작합니다.

### GUI 언어 순수성
영어 모드에는 하드코딩된 중국어 문자열이 없으며, 빌드에 연결된 순수성 검사가 이를 지킵니다. 뒤바뀌어 있던 영어/한국어 값 쌍도 수정되었습니다.

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> · <a href="README.md">English</a> · <a href="README.ja.md">日本語</a> · <strong>한국어</strong> ·
  <a href="https://github.com/andyvandaric/MuseLink-Turbo/releases/latest">최신 버전 다운로드</a> ·
  <a href="#빠른-시작">빠른 시작</a> · <a href="#소스에서-빌드">소스에서 빌드</a> ·
  <a href="CHANGELOG.ko.md">변경 로그</a>
</p>

<p align="center">
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-0078D4">
  <img alt="Linux x64" src="https://img.shields.io/badge/Linux-x64-FCC624?logo=linux&amp;logoColor=black">
  <img alt="macOS Universal" src="https://img.shields.io/badge/macOS-Universal-181717?logo=apple&amp;logoColor=white">
  <img alt="Tauri 2" src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&amp;logoColor=white">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-green"></a>
</p>

![연결 상태, 연결 엔드포인트, 파일 활동을 보여주는 MuseLink 개요 화면](assets/readme/ko/overview.png)

## MuseLink가 하는 일

- **공용 IP나 포트 포워딩 없는 원격 접근**: 암호화 HTTPS 엔드포인트 세 가지: Tailscale Funnel(공개, 토큰 인증), Tailscale Serve(Tailnet 전용, 엔드포인트가 tailnet을 벗어나지 않음), 또는 자신의 도메인의 Cloudflare 명명 터널. 두 Tailscale 모드는 실수로 섞이지 않습니다. Serve는 활성 상태인 공개 Funnel의 인수를 거부하고, Funnel은 Serve 매핑의 공개 자동 업그레이드를 거부합니다.
- **여러 컴퓨터, 여러 Muse**: 데스크톱, 노트북, Mac, Linux 호스트에서 커넥터를 동시에 실행하세요. 각 기기에는 고유한 이름과 커넥터가, 각 Claude에는 고유한 토큰(SHA-256 해시로만 저장)이 있어 작업과 폴더 트리 범위를 개별 지정하고 개별 취소할 수 있습니다.
- **범위가 제한된 파일 접근**: 선택한 폴더나 로컬 드라이브 전체를 허용하고, 자격 증명과 시스템 경로는 기본으로 보호됩니다. Claude는 이름으로 빠르게 검색하고, OS가 검증한 핸들로 읽고 쓰며, 대용량 파일 분할 읽기와 raw 바이너리 스트리밍을 지원합니다.
- **제어된 명령 실행(Windows)**: 기본은 꺼짐입니다. 켜면 명령은 작업 공간별 쓰기 제한 샌드박스에서 3단계 승인 모델로 실행되고, 대역 외 웹 승인 콘솔(독립 PIN, 메모리 전용 시간제 자동 승인)도 선택할 수 있습니다. Muse 토큰은 승인 콘솔에 닿을 수 없어, 프롬프트 인젝션을 당한 에이전트도 자기 명령을 승인하거나 자기 권한을 넓힐 수 없습니다.
- **데스크톱 제어**: 통합되고 필터링 가능한 접근/런타임 로그(내보내기 가능), 디스크와 인덱스 관리, 백그라운드 업데이트 확인과 데스크톱 알림, 트레이의 새 버전 바로가기, 앱 내 변경 내역 모달, 조용한 시작 실행과 닫을 때 트레이 최소화, 그리고 간체 중국어 / 영어 / 일본어 / 한국어 UI.

## 화면 미리보기

오른쪽 하단의 설정 가이드에 따라 파일 권한 부여, 연결 엔드포인트 준비, Muse 연결, 첫 연결 테스트까지 순서대로 진행할 수 있습니다. 이후 **연결**에서 노출 범위에 따라 Tailnet 사설망/공개 엔드포인트와 Muse별 토큰을 관리하고, **파일 권한**에서 폴더 권한, 명령 샌드박스, 크로스 디바이스 원격 승인 및 시간 제한 자동 승인을 조정할 수 있습니다.

<table>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/ko/setup-guide.png"><img src="assets/readme/ko/setup-guide.png" alt="노출 범위에 따라 선택하는 연결 탭. Tailscale Serve 사설망 모드와 사용자 지정 HTTPS 포트 표시"></a><br>
      <sub>연결 방식 · Tailnet 전용 Serve / Funnel 선택</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ko/file-access.png"><img src="assets/readme/ko/file-access.png" alt="파일 권한 탭의 크로스 디바이스 원격 승인 설정. 알림 라우팅, 고위험 확인 비밀번호, 연결된 승인 기기 목록 표시"></a><br>
      <sub>크로스 디바이스 설정 · 라우팅, PIN 및 승인 기기</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ko/timed-grant-dialog.png"><img src="assets/readme/ko/timed-grant-dialog.png" alt="단계별 시간 제한 자동 승인 확인 모달. 샌드박스 전용/전체 허용 전환, 시간 프리셋 및 구조화된 위험 안내 표시"></a><br>
      <sub>시간 제한 자동 승인 · 단계별 위험 확인 및 메모리 전용</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/ko/multi-tokens.png"><img src="assets/readme/ko/multi-tokens.png" alt="동기화된 이름, 메모, 첫 연결 대기 상태가 표시된 여러 Muse 전용 토큰 목록"></a><br>
      <sub>멀티 Muse · 전용 토큰 및 이름 동기화</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ko/token-editor.png"><img src="assets/readme/ko/token-editor.png" alt="작업 범위 스위치와 폴더 트리 체크박스가 표시된 Muse 토큰 편집 모달"></a><br>
      <sub>권한 범위 지정 · 작업 및 폴더 트리</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ko/approval-dialog.png"><img src="assets/readme/ko/approval-dialog.png" alt="요청한 Muse 신원 카드, 클릭 가능한 작업 공간 경로, 원클릭 명령 복사 및 3분 카운트다운이 표시된 로컬 명령 승인 대화상자"></a><br>
      <sub>로컬 승인 · 요청 Muse 신원 확인 및 3분 타이머</sub>
    </td>
  </tr>
</table>

### 크로스 디바이스 원격 승인 콘솔(독립 웹 페이지)

휴대폰이나 다른 PC에 별도 앱을 설치할 필요 없이 브라우저로 대상 PC의 `/approval` 주소를 열고 3분 일회용 페어링 코드로 연결하면 실시간 명령 승인, 시간 제한 자동 승인 및 L1 긴급 비활성화를 바로 사용할 수 있습니다.

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/readme/ko/web-approval-login.png"><img src="assets/readme/ko/web-approval-login.png" alt="3분 일회용 페어링 코드 입력, 기기 이름 및 대역 외 격리 보안 안내가 표시된 원격 승인 콘솔 페어링 화면"></a><br>
      <sub>페어링 로그인 · 3분 일회용 코드 및 대역 외 격리 안내</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/readme/ko/web-approval-console.png"><img src="assets/readme/ko/web-approval-console.png" alt="고위험 명령 PIN 확인, 자동 실행 스위치, L1 토큰 긴급 비활성화 및 페이지네이션된 최근 명령 실행 목록이 표시된 원격 승인 콘솔"></a><br>
      <sub>실시간 승인 콘솔 · PIN 잠금, L1 긴급 중지 및 페이지네이션 기록</sub>
    </td>
  </tr>
</table>

위 스크린샷은 모두 MuseLink-Turbo 화면에서 가상의 기기 이름, 폴더, 주소, 토큰, 활동 통계를 사용해 촬영했으며 실제 환경 정보는 포함되지 않았습니다.

## 다운로드 및 설치

**이 포크:** Turbo 포크 빌드(Windows x64, 서명되지 않은 포터블 exe)는 이 포크의 [릴리스 페이지](https://github.com/andyvandaric/MuseLink-Turbo/releases)에 게시되어 있습니다. 최신 포크 릴리스를 다운로드하고 `muse-connector.exe`를 실행한 뒤 릴리스 설명의 설치 안내를 따르세요. 바이너리는 코드 서명되어 있지 않아 첫 실행 시 Windows SmartScreen 경고가 표시됩니다. Turbo를 사용하려면 앱에서 토큰을 선택하고 실행 모드를 설정한 뒤 해당 토큰의 Turbo를 활성화하세요(위 "이 포크에서 추가된 기능" 참조). 아래 표의 업스트림 빌드에는 이 포크의 기능이 포함되지 않습니다.

**한 줄 설치 (이 fork):**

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

스크립트는 이 fork의 최신 릴리스를 다운로드하고 해당 릴리스의 `SHA256SUMS.txt`로 SHA256을 검증한 뒤 설치합니다. 정직한 안내: Windows 바이너리는 서명되지 않아 첫 실행 시 SmartScreen 경고가 표시될 수 있습니다. macOS 빌드는 adhoc 서명이며 공증을 받지 않았습니다 — 설치 스크립트가 격리 플래그를 제거하므로 바로 열 수 있습니다.

[GitHub Releases](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest)에서 Windows x64, Linux x64, 또는 macOS Universal(Apple Silicon 및 Intel) 빌드를 선택해 다운로드하세요(Windows 빌드는 WebView2가 필요합니다).

| 배포 형식 | 다운로드 및 실행 |
| --- | --- |
| Windows 포터블 | `MuseLink-<version>-windows-x64-portable.zip`을 다운로드해 압축을 모두 푼 뒤 `muse-connector.exe`를 실행합니다(업데이트 알림 및 직접 다운로드 링크 지원). |
| Windows 설치 프로그램 | `MuseLink-<version>-windows-x64-setup.exe`를 다운로드해 설치 프로그램을 실행합니다(**정보 → 업데이트 확인**에서 Minisign 서명 검증 기반 앱 내 업데이트 및 자동 재시작 지원). |
| Linux AppImage | `MuseLink-<version>-x86_64.AppImage`를 다운로드해 실행 권한을 부여한 뒤 바로 실행합니다(Minisign 서명 검증 기반 앱 내 업데이트 및 자동 재시작과 함께 AppImageUpdate용 업데이트 정보 및 `.zsync` 지원). |
| Linux deb | `MuseLink-<version>-linux-x64.deb`를 다운로드해 패키지 관리자로 설치합니다(업데이트 알림, 릴리스 노트, 직접 다운로드 링크 지원). |
| macOS 설치 이미지(Universal) | `MuseLink-<version>-macos-universal.dmg`를 열고 `MuseLink.app`을 `Applications` 폴더로 드래그합니다(Apple Silicon 및 Intel 지원, 업데이트 알림 및 직접 다운로드 링크 지원). |
| macOS 포터블(Universal) | `MuseLink-<version>-macos-universal.app.zip`의 압축을 풀어 `MuseLink.app`을 바로 사용합니다. |

같은 릴리스의 `SHA256SUMS.txt`를 사용해 다운로드한 파일의 무결성을 검증할 수 있습니다. MuseLink 실행 파일과 설치 프로그램은 코드 서명이 되어 있지 않으므로 Windows에서 알 수 없는 게시자 경고가 표시될 수 있습니다. Windows 릴리스용 무료 코드 서명을 [SignPath Foundation](https://signpath.org)에 신청했으며, 서명 정책은 [CODE_SIGNING_POLICY.md](./CODE_SIGNING_POLICY.md)에서 확인할 수 있습니다.

> **macOS 첫 실행 시 중요 안내:** 현재 macOS 빌드는 임시(ad-hoc) 서명만 되어 있으며 Apple Developer ID로 공증(Notarization)되지 않았기 때문에, 브라우저에서 다운로드한 빌드를 처음 실행할 때 Gatekeeper가 실행을 차단합니다.
> 1. `MuseLink.app`을 한 번 실행해 본 뒤, **시스템 설정 → 개인정보 보호 및 보안**에서 **보안** 섹션으로 스크롤하여 **확인 없이 열기**를 클릭합니다.
> 2. macOS Sequoia(15 이상)에서 앱이 "손상되었기 때문에 열 수 없습니다"라고 계속 표시되는 경우, 터미널에서 다운로드 격리 속성을 한 번 제거합니다.
>    ```bash
>    xattr -dr com.apple.quarantine /Applications/MuseLink.app
>    ```
> (아래의 [소스에서 빌드 → Linux](#linux) / [macOS](#macos) 안내를 따라 로컬에서 직접 빌드할 수도 있습니다.)

## 빠른 시작

기본 연결 방식을 사용하려면 [Tailscale](https://tailscale.com/download)을 설치하고 로그인하세요.

1. **개요** 또는 **연결**에서 **설정 가이드 시작**을 선택합니다.
2. 승인할 폴더 또는 드라이브를 선택합니다. 드라이브 모드에서는 사용 가능한 모든 로컬 고정 드라이브가 기본으로 선택되며, 메뉴를 열어 범위를 좁힐 수 있습니다.
3. Muse 토큰을 생성하고 선택한 연결 방식을 준비합니다(Funnel은 공개 접근 승인, Serve는 Muse 요청을 보내는 기기가 같은 Tailnet에 접근 가능한지 확인, Cloudflare는 **연결**에서 도메인 및 네임드 터널 구성). 그다음 연결을 시작하고 엔드포인트를 확인합니다.
4. 이 컴퓨터의 기기 이름을 저장하고 연결 안내를 Muse에 전송합니다. Muse가 해당 이름으로 커넥터를 생성하거나 업데이트했는지 확인한 뒤, Muse가 회신한 보안 카드에 토큰을 붙여넣습니다.
5. 승인된 범위 내의 민감하지 않은 파일을 선택해 Muse가 반환하는 내용을 확인합니다.

여러 대의 컴퓨터를 연결할 때는 각 컴퓨터에 고유한 기기 이름, 개별 커넥터, 개별 토큰을 부여하세요. Muse에 요청할 때는 예를 들어 "노트북에서 `hello.txt` 찾아줘"처럼 기기 이름을 지정할 수 있습니다. 연결된 기기의 이름을 바꾸려면 **연결**에서 새 이름을 저장한 뒤 이름 변경 안내를 복사해 Muse에 붙여넣으세요. Muse가 확인을 보내면 대기 상태가 자동으로 해제되며, Muse에서 새 이름을 직접 확인한 뒤 **연결**에서 수동으로 확인 처리할 수도 있습니다.

처음 파일 권한을 저장하면 백그라운드에서 파일 인덱스이 시작됩니다(Windows는 사용 가능한 경우 내장 Everything을 사용하며, macOS는 시스템 Spotlight를 사용하고 Spotlight가 다루지 않는 경로는 내장 디렉터리 인덱스으로 자동 전환합니다). 개별 Muse 토큰의 생성, 교체, 활성화/비활성화, 폐기 및 권한 범위 지정은 **연결**에서 수행하고, 로컬 데이터, 파일 인덱스 사용량/재구축, 로그 정리/내보내기, 전체 토큰 일괄 폐기는 **설정 → 데이터**에서 관리합니다. 표시 언어(첫 실행 시 시스템 로캘을 자동 감지하며, 중국어·일본어·한국어 외의 로캘에서는 영어를 기본으로 사용), 시작 시 백그라운드 자동 실행, 닫기 시 시스템 트레이로 최소화, 그리고 새 버전 시스템 데스크톱 알림 설정은 **설정 → 일반**에서 변경할 수 있습니다. 초기 File Bridge(`/api/*`) 호환성이 필요한 경우 **설정 → 호환성**에서 레거시 `/api` 인터페이스를 켜고 별도 토큰을 관리할 수 있습니다(MuseLink v0.1.0 이상 사용자는 필요하지 않습니다).

## 권한 및 연결 경계

- **파일 및 민감 경로 보호**: Muse의 파일 작업은 저장된 접근 범위와 현재 OS 계정의 권한을 따릅니다. 폴더 선택 시 파일 시스템의 디렉터리 식별자를 기준으로 중복을 제거하므로 대소문자를 구분하는 볼륨에서는 대소문자만 다른 폴더를 개별적으로 승인할 수 있습니다. 자격 증명 디렉터리, 토큰이 포함된 설정 파일, 브라우저 자격 증명 저장소(`~/.muse-bridge`, `~/.ssh`, `~/.aws`, `~/.gnupg`, `~/.docker`, `~/.kube`, `~/.azure`, gcloud, `~/.npmrc`, `~/.pypirc`, macOS `~/Library/Keychains`, Chrome / Edge / Firefox 자격 증명 컨테이너 등)는 기본으로 제외되며, 시스템 폴더, 시작 프로그램/자동 실행 폴더, 셸 프로필, `.gitconfig`, 앱 디렉터리(macOS `.app` 번들 포함)는 기본으로 쓰기 보호됩니다. 읽기 및 원자적 쓰기는 열린 OS 핸들을 통해 검증됩니다.
- **작업 공간별 쓰기 제한 샌드박스**: 로컬 명령 실행은 Windows 전용이며 기본값은 비활성화입니다. **파일 권한**에서 이 기능을 활성화하고 읽기/쓰기가 가능한 승인 범위를 하나 이상 설정해야 Muse 설정 안내에 명령 도구가 포함됩니다(활성화 후 설정 안내를 다시 복사하세요). 명령은 작업 공간별 고유 SHA-256 파생 SID가 적용된 Windows 쓰기 제한 샌드박스(`CreateRestrictedToken(WRITE_RESTRICTED)` + `JobObject` 메모리 및 프로세스 수 하드 제한, 실행 시간 초과는 Job Object 시간 제한이 아닌 런타임 폴링으로 적용) 내에서 실행됩니다. 쓰기는 대상 프로젝트 하위 폴더와 작업별 격리 임시 디렉터리로만 제한됩니다(드라이브 루트 자체는 거부되며, 형제 폴더나 상위 폴더 간에는 서로 쓸 수 없습니다). 단, 제한 토큰에는 `Everyone`(S-1-1-0) 및 `RESTRICTED`(S-1-5-12) SID도 포함되므로 해당 SID에 쓰기 권한이 부여된 위치(누구나 쓰기 가능한 공유 폴더나 사용자 지정 ACL 디렉터리 등)에는 쓰기가 가능합니다. 샌드박스는 쓰기만 제한하며 읽기는 격리되지 않고 실행 사용자의 권한으로 수행됩니다. 내부 및 자격 증명 관련 환경 변수는 제거되며, 샌드박스 초기화에 실패하면 비샌드박스 실행으로 조용히 전환하지 않고 즉시 실패 처리(fail-closed)합니다.
- **3단계 위험 모델, 크로스 디바이스 원격 승인 및 시간 제한 자동 승인**:
  - **자동 허용**: 일반적인 읽기 전용 명령 및 프로젝트 빌드/테스트 명령(`git status`/`diff`/`log`, `cargo test`/`check`, `pnpm build`, `pytest` 등)은 사용자를 방해하지 않고 실행되며, 빠르게 완료되면 HTTP 200을 즉시 반환합니다. 순수 읽기 전용 직접 명령은 작업 공간 쓰기 ACL을 전혀 건드리지 않습니다.
  - **프로젝트별 세션 승인 및 읽기 전용 진단**: 프로젝트에서 처음 `powershell`/`cmd`를 사용하거나 순수 읽기 전용 Windows 진단(`sc query`/`qc`, `reg query`, `wevtutil qe`/`gl`/`el`, `driverquery`, `systeminfo`), 패키지 설치/업데이트, `git push`를 실행할 때는 로컬 승인 창 또는 페어링된 원격 승인 콘솔로 알림을 보냅니다(데스크톱·웹 콘솔 모두 3분 / 180초 시간 초과 시 기본 거부). `GET /agent/v1/exec/<job_id>?wait_ms=20000` 롱 폴링으로 결과를 즉시 전달받으며 **한 번만 허용** 또는 **이번 세션에서 이 프로젝트 허용**(4시간 유효, 폴더별 격리)을 선택할 수 있습니다.
  - **항상 단일 확인**: 민감 경로, 상위 디렉터리 탐색(`..`), 강제 푸시, 재귀/강제 삭제, 시스템 변경 도구, 난독화된 스크립트, 다운로드 후 즉시 실행(download cradle), 또는 `unsandboxed` 요청은 세션 허용이 비활성화되며 항상 1회성 승인이 필요합니다.
  - **크로스 디바이스 원격 승인 콘솔 및 대역 외 제로 트러스트 격리(`/approval`, 기본 꺼짐)**: Windows의 **파일 권한**에서 필요 시 켤 수 있습니다(꺼져 있으면 모든 `/approval/*` 요청이 404 반환). 대역 외 자격 증명 격리와 최소 권한 원칙으로 설계되었습니다:
    - **양방향 자격 증명 격리**: `/approval/*`는 `Authorization` 헤더가 포함된 모든 요청을 엄격히 거부하므로 Muse의 `mfa_` 토큰으로는 **승인 콘솔 접근·자가 승인·자동 승인 활성화가 절대 불가능**합니다. 반대로 페어링된 브라우저는 `HttpOnly; SameSite=Strict`(HTTPS에서 `Secure` 적용) `mas_` 세션 쿠키만 사용하며 어떤 `/agent/v1/*` 파일/명령 엔드포인트도 호출할 수 없습니다.
    - **무차별 대입·CSRF·XSS·클릭재킹 방어**: 3분간 1회만 유효한 고엔트로피 메모리 전용 페어링 코드(사용 즉시 폐기·실패 잠금 적용)로 연결하며, 모든 쓰기 요청에서 `X-MuseLink-CSRF`와 `Sec-Fetch-Site` / `Origin`을 검증하고 엄격한 CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cache-Control: no-store`를 적용합니다. 디스크의 `remote-approval.json`에는 솔트 해시와 100,000회 반복 솔트 SHA-256 독립 PIN 해시만 저장되며 민감 경로 보호(AI 접근 불가) 및 감사 로그 `mas_` 마스킹이 적용됩니다.
    - **L1 축소 전용 경계 및 권장 조합**: **공식 권장 조합은 「Tailscale Serve(Tailnet 전용) + 독립 고위험 확인 PIN」**입니다. 공개 터널(Funnel / Cloudflare) 사용 시 `/approval` 페어링 페이지에 외부에서 접근할 수 있으므로 반드시 독립 PIN을 설정하세요(미설정 시 연결 및 원격 승인 설정 화면에 경고 배너 표시). **원격 우선 / 원격 전용 / 양쪽 동시 알림** 라우팅(원격 우선은 창 숨김 시 로컬 포커스를 빼앗지 않으며 오프라인일 때만 로컬 팝업으로 전환, 원격 전용은 로컬로 전환되지 않고 만료), 고위험 확인 PIN(거부 및 긴급 중지에는 불필요), 개별 Muse 토큰 L1 긴급 비활성화를 지원하며, **원격으로 대상 PC의 `AccessPolicy` 허용 폴더를 추가·확장하는 것은 금지됩니다**.
  - **단계별 시간 제한 자동 승인(메모리 전용, 비영구)**: 사람이 지켜보는 단기 문제 해결에만 사용하고 작업 완료 즉시 회수하는 것을 권장합니다. 단일 Muse 토큰에 **2단계 · 샌드박스 전용** 또는 **3단계 · 고위험 전체 자동 승인**(15/30/60분 프리셋 또는 최대 24시간 지정, 3단계 4시간 초과는 시간 숫자 재입력 확인 필수)을 일시 부여할 수 있으며, 구조화된 위험·면책 확인 모달(단계 전환 시 동의 체크 자동 초기화 + 오작동 방지 카운트다운), 양쪽 상시 적색/호박색 카운트다운 경고 배너, 원클릭 **회수 및 중단**을 제공합니다. 재시작·일시 중지·명령 실행 끄기·토큰 비활성화 시 즉시 초기화되며 모든 실행은 감사 로그에 기록됩니다.
- **긴급 중단, 마스킹 및 깔끔한 종료**: 명령 실행을 비활성화하거나 연결을 일시 중지하면 실행 중인 모든 명령과 대기 중인 승인이 즉시 취소되고 하위 프로세스 트리가 종료됩니다. 개별 Muse 토큰을 비활성화·교체·폐기하면 다른 연결된 Muse에 영향을 주지 않고 해당 토큰의 작업과 세션 허용만 취소됩니다. 저장된 파일 권한 범위를 축소할 때도 접근 권한을 잃은 프로젝트의 실행 중인 명령(하위 프로세스 포함)을 중지하고 관련 승인과 세션을 취소합니다(이미 기록된 파일은 디스크에 유지되며 다른 승인 프로젝트는 계속 실행됩니다). 감사 및 런타임 로그는 `mfa_` 토큰을 자동으로 마스킹하고 호출 토큰 출처를 기록하며, 기본 통합 타임라인에서 연속 성공 상태 확인을 접고 **파일 작업**, **명령 실행**, **승인 기록**(만료된 승인 기록 포함), **접근 로그**, **런타임 로그**별로 필터링하고 `JSONL`/`CSV`로 내보낼 수 있습니다. MuseLink를 종료하면 Windows JobObject를 통해 관리 중인 `Everything.exe`, `cloudflared`, 명령 하위 프로세스를 깔끔하게 정리합니다.
- **권한 변경 및 레거시 `/api` 호환성**: 처음 파일 권한을 승인하면 해당 범위에서 검색·읽기·쓰기가 허용됩니다. 선택한 폴더 모드로 전환하면 이전 권한에 포함되었던 작업만 유지되며, 폴더 모드에서 드라이브 모드로 전환할 때는 선택한 드라이브의 모든 작업 허용을 다시 확인해야 합니다. 초기 File Bridge 레거시 `/api` 인터페이스는 기본값으로 꺼져 있어(모든 `/api/*` 경로가 404를 반환하고 레거시 토큰을 자동 생성하지 않으며 `/agent/v1`만 유일한 공개 인터페이스로 유지됨, 순수 레거시 File Bridge 업그레이드 환경은 자동으로 활성화 유지) 필요 시 **설정 → 호환성**에서 켤 수 있습니다. 레거시 API는 선택한 폴더 또는 기존 레거시 설정 범위로만 제한되어 현재 Muse 드라이브 권한에 영향을 주지 않으며, 기존 레거시 읽기 전용 설정을 유지하고 레거시 `/api/write` 요청 시 명시적인 문자열 `content`를 필수로 요구합니다(빈 파일은 `"content": ""` 전송).
- **멀티 Muse 토큰, 진단 및 터널**: 단일 호스트에서 여러 Muse용 개별 토큰을 발급할 수 있습니다(디스크에는 SHA-256 해시만 저장하며, 생성 또는 개별 교체 시 개인정보 보호 클립보드 복사와 함께 평문을 1회만 표시, 기존 `agent-token` 파일은 업그레이드 시 자동 마이그레이션). 각 토큰은 작업 및 폴더 하위 집합 범위를 지정하고 개별 활성화/교체/폐기할 수 있으며, `POST /agent/v1/client/identity`를 통해 Muse 이름을 자동 동기화하고 승인 대화상자 및 감사 로그에 표시되는 AI 수정 불가 로컬 메모와 함께 사용할 수 있습니다. Linux와 macOS에서는 개인 자격 증명 디렉터리(`0700`)와 토큰 파일(`0600`)에 소유자 전용 권한을 강제합니다. 로컬 및 엔드포인트 상태 확인은 승인된 폴더 수와 무관하게 `GET /agent/v1/health`로만 엄격히 제한된 단기 메모리 전용 프로브 자격 증명을 사용합니다. 또한 인증된 Muse는 읽기 전용 `GET /agent/v1/connection`으로 현재 터널 방식, 노출 범위(`tailnet` / `public`), HTTPS 포트, 원격 승인 및 PIN 설정 상태(호스트명·터널 ID·로컬 경로 제외)를 조회해 보안 설정 점검 안내에 활용할 수 있습니다. 일시적 장애는 최대 2분 간격의 제한된 백오프로 계속 재시도하며, 포트 또는 매핑 충돌 시 자동 재시도를 일시 중지하고 충돌 해결 후 **지금 다시 시도**로 복구할 수 있습니다. 관리형 Cloudflare 네임드 터널은 로컬 `/ready`를 통해 에지 준비 상태를 확인하고 프로세스 상태, 에지 연결, 엔드포인트 확인 시각, 분류된 진단 정보(원본 도구 출력은 기록하지 않음)를 표시합니다. Muse 앱을 실행하는 기기(Mac, 스마트폰, 태블릿 등)와 대상 컴퓨터가 동일한 Tailscale 계정을 사용하고 외부 공개를 원하지 않는 경우, **연결**에서 **Tailscale Serve(Tailnet 전용)**로 전환할 수 있습니다(제어 측 기기에는 MuseLink를 설치할 필요가 없습니다). Tailscale Funnel은 `443`(기본), `8443`, `10000` 포트를 지원하고, Tailscale Serve는 사용자 지정 HTTPS 포트(`1–65535`)를 지원해 `443` 포트를 사용하는 다른 서비스와 공존할 수 있습니다(선택한 포트에 이미 일치하는 `tailscale serve` 규칙이 있는 경우 Funnel 모드는 이를 공개 Funnel로 자동 승격하지 않고 전환을 안내하며, Serve 모드 역시 활성화된 공개 Funnel 엔드포인트를 임의로 인수하지 않습니다. 기존에 일치하는 수동 매핑은 대여 방식으로 동작하여 일시 중지나 종료 시 로컬 API만 중지하고 수동 규칙이나 외부에서 수정된 규칙을 보존합니다). Cloudflare 네임드 터널을 사용하려면 계정에 사용 가능한 도메인이 필요하며, 공급자나 포트를 변경해 엔드포인트 URL이 바뀐 경우 Muse 측 URL도 업데이트해야 합니다.
- **파일 크기 제한, 대용량 읽기 및 조건부 쓰기**: `/agent/v1/read`는 최대 **10 MiB**까지의 전체 파일 JSON 읽기를 지원하며, 전체 파일 읽기와 `/agent/v1/write` 응답 모두에서 콘텐츠 해시 `edit_version`을 반환합니다. 기존 파일을 업데이트할 때 `if_version`을 전달하면 동일 MuseLink 인스턴스 내 동시 쓰기를 HTTP 412로 거부하여 호출자가 다시 읽고 병합할 수 있도록 합니다(외부 로컬 편집기는 이 커밋 잠금에 참여하지 않습니다). 또한 총 파일 크기 제한 없이 `offset`/`limit` 기반 청크 읽기(JSON 청크당 기본 2 MiB / 최대 4 MiB, `if_match` / `ETag` 일관성 검사 지원)와 `raw=1` 원본 바이너리 스트리밍(Base64 오버헤드 없음, 요청당 최대 32 MiB, 터널 안정성을 위해 4 MiB 초과는 4 MiB 청크 권장)을 지원합니다. 단일 파일 쓰기 제한은 **10 MiB**이며, 레거시 `/api/read`는 v0.3 호환성을 위해 **2 MiB**를 유지합니다.

## 소스에서 빌드

### Windows

Windows, WebView2, Node.js 22.12 이상, pnpm, Rust MSVC 도구 체인, Visual Studio C++ Build Tools가 필요합니다. 저장소 루트에서 다음 명령을 실행하여 개발 환경을 시작하세요.

```powershell
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector tauri dev
```

개발 모드에서는 분리된 로컬 설정과 시뮬레이션 연결을 사용합니다. 다음 명령으로 프론트엔드를 빌드하고 테스트를 실행한 뒤 NSIS 설치 프로그램을 생성할 수 있습니다.

```powershell
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles nsis
```

설치 프로그램은 `muse-connector/src-tauri/target/release/bundle/nsis/`에 생성됩니다. `TAURI_SIGNING_PRIVATE_KEY` 없이 서명되지 않은 로컬 설치 프로그램을 빌드하려면 `--config '{\"bundle\":{\"createUpdaterArtifacts\":false}}'`를 추가하세요. 실행 파일 `muse-connector/src-tauri/target/release/muse-connector.exe`만 생성하려면 `pnpm -C muse-connector tauri build --no-bundle`을 실행하면 됩니다.

### Linux

Rust 도구 체인, Node.js 22.12 이상, pnpm 및 다음 시스템 패키지가 필요합니다: `build-essential`, `pkg-config`, `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libayatana-appindicator3-dev`, `librsvg2-dev`, `libsoup-3.0-dev`, `libxdo-dev`, `libssl-dev`. Debian/Ubuntu에서는 다음 명령으로 설치합니다.

```bash
sudo apt install build-essential pkg-config libwebkit2gtk-4.1-dev libgtk-3-dev \
  libayatana-appindicator3-dev librsvg2-dev libsoup-3.0-dev libxdo-dev libssl-dev
```

저장소 루트에서 다음을 실행하세요.

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --no-bundle
```

릴리스 바이너리는 `muse-connector/src-tauri/target/release/muse-connector`에 생성됩니다. 로컬 UI 개발에는 Windows와 동일한 격리 구성을 사용하는 `pnpm -C muse-connector tauri dev`를 실행하세요.

**설정 안내:** Linux용 Tailscale을 설치한 뒤 `sudo tailscale set --operator=$USER`를 한 번 실행해야 합니다. 그렇지 않으면 앱에서 Funnel을 구성할 수 없습니다(serve 설정 거부).

**제한 사항:** 샌드박스 명령 실행(`exec`)은 Windows 전용이며, Linux에서는 비활성화 상태로 유지되고 fail-closed로 동작합니다.

### macOS

Rust 도구 체인, Node.js 22.12 이상, pnpm, Xcode Command Line Tools(`xcode-select --install`)가 필요합니다. 저장소 루트에서 다음을 실행하세요.

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles app --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

앱 번들은 `muse-connector/src-tauri/target/release/bundle/macos/`에 생성됩니다. 바이너리만 생성하려면 `pnpm -C muse-connector tauri build --no-bundle`을 실행해 `muse-connector/src-tauri/target/release/muse-connector`를 얻을 수 있습니다. 로컬 UI 개발에는 Windows와 동일한 격리 구성을 사용하는 `pnpm -C muse-connector tauri dev`를 사용하세요.

**설정 안내:** 공식 웹사이트 또는 Mac App Store에서 Tailscale 앱을 설치하고 로그인하세요. 앱은 번들 내부 CLI(`/Applications/Tailscale.app/Contents/MacOS/Tailscale`)와 Homebrew로 설치된 (`tailscale` / `cloudflared`, `/opt/homebrew/bin`)를 자동으로 탐지합니다. **로컬 드라이브 관리(전체 접근)**로 데스크톱, 문서, 다운로드 등 보호된 폴더에 접근할 때는 macOS 시스템 프롬프트를 허용하거나 **시스템 설정 → 개인정보 보호 및 보안**에서 `MuseLink`에 해당 권한(또는 **전체 디스크 접근 권한**)을 부여하세요.

**제한 사항:** 샌드박스 명령 실행(`exec`)은 Windows 전용이며, macOS에서는 비활성화 상태로 유지되고 fail-closed로 동작합니다. 사전 빌드된 macOS 번들은 현재 임시(ad-hoc) 서명만 되어 있고 공증되지 않았으므로 브라우저에서 다운로드한 빌드를 처음 실행할 때 Gatekeeper 경고가 표시됩니다(위의 **다운로드 및 설치** 섹션에 안내된 2단계 절차를 따르거나 이 섹션의 명령으로 로컬에서 직접 빌드하세요).

## 커뮤니티

이 포크는 업스트림과 독립적으로 유지됩니다. MuseLink-Turbo의 버그 제보, 호환성 피드백, 기능 제안은 이 저장소의 [GitHub Issues](https://github.com/andyvandaric/MuseLink-Turbo/issues)를 통해 환영합니다.

## ACS와 함께 MuseLink 사용하기

MuseLink는 AI 에이전트에게 자신의 컴퓨터로 향하는 통제 가능하고 감사 가능한 경로를 제공하기 위해 **ACS(Agentic Config Suites)**가 사용하는 커넥터 레이어입니다. MuseLink 위에서 에이전트 팀을 운영한다면 ACS를 확인하세요: **https://uikode.com/acs**

### MuseLink 위에서 에이전트 팀을 운영한다면

MuseLink-Turbo는 커넥터입니다. **ACS(Agentic Config Suites)**는 이를 중심으로 구축된 관리형 멀티 에이전트 시스템으로, 이름과 역할, 기억, 워크플로를 갖춘 AI 페르소나 팀을 사용자의 컴퓨터에 직접 설정해 드립니다. 모든 ACS 구매자는 관리형 설정과 ACS 팀의 WhatsApp 지원을 받습니다.

**ACS 만나보기: [uikode.com/acs](https://uikode.com/acs)**

## 라이선스 및 감사

MuseLink는 [MIT License](./LICENSE)에 따라 오픈 소스로 공개됩니다. 레거시 파일 API는 [muse-file-bridge](https://github.com/TTNAN/muse-file-bridge) v0.3 프로토콜을 기반으로 합니다. 서드파티 라이선스 및 내장 바이너리 고지는 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)를 참고하세요.

이 포크는 Aenvo의 [MuseLink](https://github.com/Aenvo/MuseLink)(MIT 라이선스, Copyright (c) 2026 Aenvo)를 기반으로 합니다.

MuseLink-Turbo modifications and additions: Copyright (c) 2026 andyvandaric, released under the MIT License.
