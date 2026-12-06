<p align="center">
  <img src="assets/muselink-logo.png" alt="MuseLink アプリアイコン" width="128">
</p>

<h1 align="center">MuseLink-Turbo: Muse 向けリモート・マルチデバイスコネクタ</h1>

**MuseLink-Turbo** はこのフォークの本拠地です。長時間動く Muse の作業のために独立して維持される MuseLink で、[andyvandaric/MuseLink-Turbo](https://github.com/andyvandaric/MuseLink-Turbo) で公開開発され、ビルドは[フォークのリリースページ](https://github.com/andyvandaric/MuseLink-Turbo/releases)で配布されます。

MuseLink はもともと Aenvo によって作成され、MIT ライセンスで公開されました。本フォークは独立して維持されており、Aenvo と提携しておらず、その推奨も受けていません。

## TL;DR

MuseLink-Turbo は MuseLink のフォークで、Muse を自分の Windows / Linux / macOS マシンにつなぎ、その後は邪魔をしません。信頼できる Muse トークンは**永続的な Turbo 許可**（ジョブごとの承認クリック不要）を持てます。各トークンには独自の**実行モード**（サンドボックス / フルアクセス、Turbo とは独立）があり、**Preprod プロファイル**で本番の隣にテスト環境を並べられます。それ以外（エンドポイント、フォルダー範囲、承認コンソール）は上流の MuseLink のままです。

**ダウンロード：**[最新のフォーク版リリース](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest) · **初めての方へ：**[ガイドシリーズ](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/)からどうぞ（英語）。

## なぜ MuseLink-Turbo があるのか

上流の MuseLink は難しい部分をすでに解決しています。Muse と自分のコンピューターの間に、安全で範囲が絞られ、監査可能な接続を作ることです。エージェントを数分動かすだけなら、それで十分です。

Turbo はもう一つの使い方のためにあります。何時間も働くエージェントです。Muse セッションがあなたのマシンで長いビルド・テスト・修正ループを回すとき、上流の 2 つのデフォルトが効いてきます。コマンドごとに人間の承認クリックを待つため、席を外すとループが止まります。そしてサンドボックスの判断はインストール単位の二択ですが、実際の作業には慎重にサンドボックス化すべきジョブと、正当にマシン全体が必要なジョブが混ざっています。

そこでこのフォークは、ちょうど 3 つだけを変え、残りはすべて上流のままにしています。

- **Turbo は長いタイマーではなく、永続的な許可です。**トークンを一度承認すれば、許可は再起動や一時停止を越えて、あなたが取り消すまで有効です。承認したコマンドにはすべて監査タグが付き、ログには誰が何を実行したかが残ります。
- **承認とサンドボックスは独立した 2 つの軸です。**Turbo は*ジョブが聞かずに実行してよいか*を決め、実行モードは*どう実行するか*（書き込み制限付きサンドボックスか、フルアクセスか）を決めます。Turbo + サンドボックス（速いが封じ込められたまま）、手動承認 + フルアクセス（毎回聞くが封じ込めなし）など、4 つの組み合わせが本当に独立しています。
- **Preprod は一級のプロファイルです。**長時間動くエージェント環境には、本番と同じ振る舞いをしながら本番に触れないテスト実例が必要です。そこでフォークには、独自のホームと単一インスタンスキーを持ち、同じコードパスを通る独立プロファイルが入っています。

スクリーンショットと各デフォルトの理由を含む完全な物語は、下のガイドシリーズにあります。[MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/)（英語）から始めてください。

## ガイド

MuseLink-Turbo の完全なガイドシリーズは UIKode ブログで公開されています（英語とインドネシア語）：

**Start here:** [MuseLink-Turbo: AI agents on your own machine](https://uikode.com/blog/muselink-turbo-ai-agents-on-your-own-machine/) · [Bahasa Indonesia](https://uikode.com/id/blog/muselink-turbo-agen-ai-di-mesin-sendiri/)

1. [How to install MuseLink-Turbo](https://uikode.com/blog/how-to-install-muselink-turbo/) · [Cara install MuseLink-Turbo](https://uikode.com/id/blog/cara-install-muselink-turbo/)
2. [How to configure MuseLink-Turbo](https://uikode.com/blog/how-to-configure-muselink-turbo/) · [Cara mengatur config MuseLink-Turbo](https://uikode.com/id/blog/cara-mengatur-config-muselink-turbo/)
3. [How to connect MuseLink-Turbo to Muse](https://uikode.com/blog/how-to-connect-muselink-turbo-to-muse/) · [Cara menyambungkan MuseLink-Turbo ke Muse](https://uikode.com/id/blog/cara-menyambungkan-muselink-turbo-ke-muse/)
4. [The mode matrix: Sandboxed, Turbo, Full Access](https://uikode.com/blog/muselink-turbo-mode-matrix-sandboxed-turbo-full-access/) · [Matriks mode MuseLink-Turbo](https://uikode.com/id/blog/matriks-mode-muselink-turbo-sandboxed-turbo-full-access/)
5. [How to register for Muse and get 1B tokens (Indonesia)](https://uikode.com/blog/how-to-register-muse-1b-tokens-indonesia) · [Cara daftar Muse dan dapat 1B token](https://uikode.com/id/blog/cara-daftar-muse-dapat-1b-token-indonesia/)

## 本フォークで追加された機能

### Turbo モード（トークン単位）
トークンごとに付与される永続的な許可で、そのトークンのジョブを**ジョブごとの承認プロンプトなしに**実行できるようにします。許可はデバイス上の専用ストア（`exec-turbo-grants.json`）に保存され、アプリの再起動や接続の一時停止/再開後も有効です——一時停止はメモリキャッシュをクリアするだけで、許可を終わらせるのは明示的な取り消しのみです。Turbo の実行中、アプリのバナー、「ファイルアクセス」ページ、トレイのツールチップには経過時間と承認したコマンド数が表示され、Turbo が承認したすべてのコマンドは監査に `turbo:<grant_id>` とタグ付けされ、ワンクリックで Turbo をオフにでき、実行中のコマンドを中止することもできます。Turbo は期限付き許可と同じ承認判定ポイントを共有し、そのトークンについてはそれらに取って代わります。

### 実行モード（トークン単位、Turbo とは独立）
すべてのトークンには実行モードがあります：**Sandboxed**（ジョブは常に制限付きサンドボックスで実行）または **Full access**（ジョブは常にサンドボックスなしで実行）。モードはサンドボックスのみを制御し、Turbo は承認のみを制御します——4つの組み合わせは独立して動作し、記録は承認元とサンドボックス状態を別々に帰属させます。UI の各トークン行にはモードチップ（Sandboxed / Full access · No sandbox）が表示され、その場でモードを切り替えられます。Full access への切り替えには確認が必要です。

### Preprod プロファイル
アプリは本番インストールと並行して、独立した **preprod プロファイル**として実行できます——独自の実行ホームと単一インスタンスキーを持ち、本番のコードパスを共有し、実際のローカルルートを使用します（開発用フィクスチャなし）。そのため、テスト用インスタンスが本番と衝突することはありません。

### ポート自動再配置
アプリが目指すトンネルポートが使用中の場合、候補のラダーを登って到達可能性を保ちます。決定した**有効ポートは**アプリの状態に**永続化され**、次回起動時は正しいポートから始まります。

### ハッシュ化された複数トークンストア
エージェントトークンはハッシュ化され、複数を並行して保存できます。旧来の単一トークンは初回起動時に自動的に移行され、既存の接続は再設定なしに動作し続けます。

### GUI 言語の純粋性
英語モードにはハードコードされた中国語文字列が含まれず、ビルドに組み込まれた純粋性チェックで守られています。入れ替わっていた英語/韓国語の値のペアも修正されています。

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> · <a href="README.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> ·
  <a href="https://github.com/andyvandaric/MuseLink-Turbo/releases/latest">最新版をダウンロード</a> ·
  <a href="#クイックスタート">クイックスタート</a> · <a href="#ソースからビルド">ソースからビルド</a> ·
  <a href="CHANGELOG.ja.md">変更履歴</a>
</p>

<p align="center">
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-0078D4">
  <img alt="Linux x64" src="https://img.shields.io/badge/Linux-x64-FCC624?logo=linux&amp;logoColor=black">
  <img alt="macOS Universal" src="https://img.shields.io/badge/macOS-Universal-181717?logo=apple&amp;logoColor=white">
  <img alt="Tauri 2" src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&amp;logoColor=white">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-green"></a>
</p>

![MuseLink の概要ページ。接続状態、接続エンドポイント、ファイルアクティビティを表示](assets/readme/ja/overview.png)

## MuseLink でできること

- **公開 IP もポート転送もなしでリモートアクセス**：暗号化 HTTPS エンドポイントは 3 つ：Tailscale Funnel（公開、トークン認証）、Tailscale Serve（Tailnet のみ、エンドポイントは tailnet の外に出ません）、自分のドメインの Cloudflare 名前付きトンネル。2 つの Tailscale モードが誤って交わることはありません。Serve は稼働中の公開 Funnel の引き継ぎを拒否し、Funnel は Serve マッピングの公開への自動アップグレードを拒否します。
- **複数マシン、複数 Muse**：デスクトップ、ノート PC、Mac、Linux ホストで同時にコネクタを実行。各デバイスに独自の名前とコネクタ、各 Muse に独自のトークン（SHA-256 ハッシュのみで保存）があり、操作とフォルダーツリーの範囲は個別に設定でき、個別に取り消せます。
- **範囲を絞ったファイルアクセス**：選んだフォルダーやローカルドライブ全体を許可し、認証情報とシステムパスは既定で保護。Muse は名前で高速検索し、OS が検証したハンドルで読み書きし、大容量ファイルの分割読み取りと raw バイナリストリーミングに対応します。
- **制御されたコマンド実行（Windows）**：既定はオフ。有効にすると、コマンドはワークスペースごとの書き込み制限付きサンドボックスで 3 段階の承認モデルのもと実行され、帯域外の Web 承認コンソール（独立 PIN、メモリのみの時間制自動承認）も選べます。Muse トークンは承認コンソールに届かないため、プロンプトインジェクションを受けたエージェントが自分のコマンドを承認したり、自分の権限を広げたりすることはできません。
- **デスクトップコントロール**：統合・フィルタ可能なアクセス/ランタイムログ（エクスポート可）、ディスクとインデックスの管理、バックグラウンド更新チェックとデスクトップ通知、トレイの新バージョンショートカット、アプリ内変更履歴モーダル、サイレントな自動起動と閉じるときのトレイ最小化、そして簡体字中国語 / 英語 / 日本語 / 韓国語 UI。

## 画面プレビュー

右下の設定ガイドに沿って、ファイルアクセス権限の設定、接続エンドポイントの準備、Muse への接続、初回テストを順に進められます。後から「接続」で公開範囲に応じたエンドポイント切替や複数 Muse の個別トークンを管理し、「ファイル権限」でフォルダー許可・コマンドサンドボックス・クロスデバイス リモート承認・期限付き自動承認を調整できます。

<table>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/ja/setup-guide.png"><img src="assets/readme/ja/setup-guide.png" alt="公開範囲で選べる接続タブ。Tailscale Serve プライベート接続とカスタム HTTPS ポートを表示"></a><br>
      <sub>接続方式 · Tailnet 限定 Serve / Funnel 切替</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ja/file-access.png"><img src="assets/readme/ja/file-access.png" alt="ファイル権限タブのクロスデバイス リモート承認設定。通知ルーティング、高リスク確認パスワード、登録済み端末一覧を表示"></a><br>
      <sub>クロスデバイス設定 · 通知先・PIN・登録済み端末</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ja/timed-grant-dialog.png"><img src="assets/readme/ja/timed-grant-dialog.png" alt="段階別・期限付き自動承認の確認ダイアログ。サンドボックス内／完全許可の切替、期限プリセット、構造化リスク説明を表示"></a><br>
      <sub>期限付き自動承認 · 段階別リスク確認とメモリ限定適用</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/ja/multi-tokens.png"><img src="assets/readme/ja/multi-tokens.png" alt="接続タブの複数 Muse 専用トークン一覧。Muse 名自動同期、メモ、初回接続待ち状態を表示"></a><br>
      <sub>複数 Muse 管理 · 個別トークンと名前同期</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ja/token-editor.png"><img src="assets/readme/ja/token-editor.png" alt="Muse トークン編集ダイアログ。操作スイッチとツリー型フォルダー選択を表示"></a><br>
      <sub>権限の絞り込み · 操作スイッチとフォルダーツリー</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/ja/approval-dialog.png"><img src="assets/readme/ja/approval-dialog.png" alt="ローカルコマンド承認ダイアログ。呼び出し元 Muse 確認、クリック可能な対象フォルダー、コマンドコピー、3 分カウントダウンを表示"></a><br>
      <sub>ローカル承認 · 呼び出し元 Muse 確認と 3 分タイマー</sub>
    </td>
  </tr>
</table>

### クロスデバイス リモート承認コンソール（独立 Web 画面）

スマホや別 PC に専用アプリをインストールする必要はありません。ブラウザーで対象 PC の `/approval` を開いて 3 分間有効なワンタイムペアリングコードを入力するだけで、リアルタイム承認・期限付き自動承認・L1 緊急無効化が行えます：

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/readme/ja/web-approval-login.png"><img src="assets/readme/ja/web-approval-login.png" alt="リモート承認コンソールのペアリングログイン画面。3 分ワンタイムコード入力、端末名、帯域外セキュリティ分離の説明を表示"></a><br>
      <sub>ペアリング画面 · 3 分ワンタイムコードと帯域外分離</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/readme/ja/web-approval-console.png"><img src="assets/readme/ja/web-approval-console.png" alt="リモート承認コンソール本画面。高リスクコマンドの PIN 確認、自動実行スイッチ、L1 トークン緊急無効化、ページ分割された直近の実行履歴を表示"></a><br>
      <sub>承認コンソール · リアルタイム承認・PIN・L1 停止・ページ履歴</sub>
    </td>
  </tr>
</table>

上記のスクリーンショットはすべて MuseLink-Turbo の画面イメージです。デバイス名・フォルダー・URL・トークン・統計はいずれも仮想デモデータであり、実環境のデータは一切含みません。

## ダウンロードとインストール

**本フォーク：** Turbo フォークのビルド（Windows x64、未署名ポータブル exe）は本フォークの[リリースページ](https://github.com/andyvandaric/MuseLink-Turbo/releases)で公開されています。最新のフォーク版をダウンロードし、`muse-connector.exe` を実行して、リリース説明のインストール手順に従ってください。バイナリはコード署名されていないため、初回実行時に Windows SmartScreen の警告が表示されます。Turbo を使うには、アプリでトークンを選択し、実行モードを設定して、そのトークンの Turbo を有効にします（上記「本フォークで追加された機能」参照）。下表の上流ビルドには本フォークの機能は含まれません。

**ワンラインインストール（この fork）:**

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

スクリプトはこの fork の最新リリースをダウンロードし、その `SHA256SUMS.txt` で SHA256 を検証してからインストールします。正直な注記: Windows バイナリは未署名のため、初回実行時に SmartScreen の警告が出る場合があります。macOS ビルドは adhoc 署名で公証されていません — インストーラが隔離フラグを除去するため、そのまま開けます。

[GitHub Releases](https://github.com/andyvandaric/MuseLink-Turbo/releases/latest) から Windows x64、Linux x64、または macOS Universal（Apple Silicon・Intel 両対応）ビルドを選択してください（Windows 版には WebView2 が必要です）。

| 配布形式 | ダウンロードと起動 |
| --- | --- |
| Windows ポータブル版 | `MuseLink-<version>-windows-x64-portable.zip` をダウンロードし、アーカイブ全体を展開して `muse-connector.exe` を起動します（新バージョン通知とダウンロードページへの直接リンクに対応）。 |
| Windows インストーラー版 | `MuseLink-<version>-windows-x64-setup.exe` をダウンロードしてインストールします（「アプリ情報 → 更新を確認」から Minisign 署名検証付きのアプリ内更新・自動再起動に対応）。 |
| Linux AppImage | `MuseLink-<version>-x86_64.AppImage` をダウンロードし、実行権限を付与してそのまま起動します（Minisign 署名検証付きのアプリ内更新・自動再起動に加え、AppImageUpdate 用の更新情報と `.zsync` にも対応）。 |
| Linux deb | `MuseLink-<version>-linux-x64.deb` をダウンロードし、パッケージマネージャーでインストールします（新バージョン通知・リリースノート表示・ダウンロードリンクに対応）。 |
| macOS インストーラー（Universal） | `MuseLink-<version>-macos-universal.dmg` を開き、`MuseLink.app` を `Applications` へドラッグしてインストールします（Apple Silicon・Intel 両対応、新バージョン通知とダウンロードリンクに対応）。 |
| macOS ポータブル版（Universal） | `MuseLink-<version>-macos-universal.app.zip` を展開してそのまま `MuseLink.app` を利用できます。 |

同じリリースに含まれる `SHA256SUMS.txt` でダウンロードしたファイルを検証できます。MuseLink の実行ファイルとインストーラーはコード署名されていないため、Windows で不明な発行元の警告が表示される場合があります。Windows リリース向けの無料コード署名について [SignPath Foundation](https://signpath.org) へ申請済みです。署名ポリシーは [CODE_SIGNING_POLICY.md](./CODE_SIGNING_POLICY.md) をご覧ください。

> **macOS 初回起動時の重要なご注意：** macOS ビルドは Apple Developer ID による署名・公証（Notarization）を行っていないため、ブラウザーからダウンロードした初回起動時に Gatekeeper にブロックされます。次の手順で許可してください：
> 1. 一度 `MuseLink.app` を開こうとした後、**システム設定 → プライバシーとセキュリティ** の「セキュリティ」欄を開き、**このまま開く** をクリックします。
> 2. macOS Sequoia（15 以降）で「壊れているため開けません」と表示される場合は、ターミナルで一度だけダウンロード隔離属性を解除してください：
>    ```bash
>    xattr -dr com.apple.quarantine /Applications/MuseLink.app
>    ```
> （ローカルで直接ビルドしたい場合は、下の [ソースからビルド → Linux](#linux) / [macOS](#macos) を参照してください。）

## クイックスタート

既定の接続方法を使うには、[Tailscale](https://tailscale.com/download) をインストールしてサインインしてください。

1. 「概要」または「接続」で「設定ガイドを開始」をクリックします。
2. 許可するフォルダーまたはドライブを選択します。ドライブモードでは利用可能なローカル固定ドライブが既定ですべて選択されます。メニューを開いて絞り込めます。
3. Muse 専用トークンを生成し、選択した接続方式を準備します（Funnel は公開アクセスを許可、Serve は Muse から同一 Tailnet に到達可能か確認、Cloudflare は「接続」でドメインと名前付きトンネルを設定）。その後、接続を開始してエンドポイントを検証します。
4. このコンピューターのデバイス名を保存し、接続手順を Muse に送ります。Muse がその名前でコネクタを作成または更新したことを確認したら、Muse から表示されるセキュリティカードに専用トークンを貼り付けます。
5. 許可範囲内の機密でないファイルを選び、Muse が返す内容を確認します。

複数台のコンピューターを接続する場合は、それぞれ別のデバイス名、個別のコネクタ、個別の専用トークンを使用します。Muse には「ノートパソコンで `hello.txt` を探して」のようにデバイス名を指定して依頼してください。接続済みデバイスの名前を変更したいときは、「接続」で新しい名前を保存してから更新手順をコピーして Muse に貼り付けます。Muse から確認が届くと更新待ち状態が自動で解除されます。Muse 側で新しい名前を確認した後に「接続」から手動で確認することもできます。

最初にファイル権限を保存すると、バックグラウンドでファイルインデックスが作成されます（Windows は同梱の Everything を優先し、macOS はシステム標準の Spotlight 検索を優先して未インデックス領域では内蔵ディレクトリインデックスへ自動フォールバックします）。個別の Muse トークンの作成・ローテーション・有効化／無効化・取り消し・権限絞り込みは「接続」で、ローカルデータ・インデックスの使用量確認／再作成・ログの消去／エクスポート・全トークンの一括取り消しは「設定 → データ」で管理できます。表示言語（初回起動時はシステム言語を自動検出し、中国語・日本語・韓国語以外は英語を既定表示）、サインイン時の自動起動、閉じるときにシステムトレイへ最小化する設定、および新バージョンのデスクトップ通知のオン／オフは「設定 → 一般」から変更できます。初期の File Bridge（`/api/*`）互換が必要な場合は、「設定 → 互換性」から旧 `/api` インターフェースの切り替えと旧トークンの管理を行えます（MuseLink v0.1.0 以降は不要）。

## 権限と接続の境界

- **ファイルと機密パスの保護**：Muse の操作は保存されたアクセス権限の範囲と現在の OS アカウントの権限に制限されます。フォルダー選択時はファイルシステム上の識別情報で重複判定するため、大文字小文字を区別するボリュームでは同名異ケースのフォルダーを個別に許可できます。認証情報フォルダー、トークンを含む設定ファイル、ブラウザーの認証情報ストア（`~/.muse-bridge`、`~/.ssh`、`~/.aws`、`~/.gnupg`、`~/.docker`、`~/.kube`、`~/.azure`、gcloud、`~/.npmrc`、`~/.pypirc`、macOS の `~/Library/Keychains`、Chrome / Edge / Firefox の認証情報コンテナーなど）は既定で除外され、システムフォルダー、スタートアップ／自動起動フォルダー、シェルプロファイル、`.gitconfig`、アプリ自身のディレクトリ（macOS の `.app` バンドルを含む）は既定で書き込み保護されます。読み取りとアトミック書き込みは、開いた OS ハンドル越しに実パスと属性を検証して実行されます。
- **ワークスペースごとの書き込み制限付きサンドボックス**：ローカルコマンド実行は Windows 専用かつ既定でオフになっており、「ファイル権限」から有効化して読み書き可能な範囲を少なくとも 1 つ許可した場合のみ Muse への接続手順に案内されます（有効化後は接続手順を送り直してください）。コマンドは Windows の書き込み制限付きサンドボックス（`CreateRestrictedToken(WRITE_RESTRICTED)` と `JobObject` によるメモリ・プロセス数のハード制限。実行タイムアウトは Job Object の時間制限ではなくランタイム側のポーリングで強制）内で実行され、ワークスペースの正規パスから SHA-256 で派生した固有 SID により、書き込み先を対象のプロジェクトサブフォルダーとジョブ専用の一時フォルダーに制限します（ドライブルート直下での実行は拒否され、兄弟・親フォルダー間でも互いに書き込めません）。ただし、制限付きトークンには `Everyone`（S-1-1-0）と `RESTRICTED`（S-1-5-12）の SID も含まれるため、これらの SID に書き込み権限が与えられている場所（Everyone に書き込みを許可した共有フォルダーやカスタム ACL のフォルダーなど）にも書き込めます。また、サンドボックスが制限するのは書き込みのみで、読み取りは隔離されず実行ユーザーの権限で行われます。内部環境変数や認証情報系の環境変数は除去され、サンドボックス初期化に失敗した場合は非サンドボックスへフォールバックせず失敗で停止します。
- **3 段階のリスク分類・クロスデバイス リモート承認・期限付き自動承認**：
  - **自動許可**：プロジェクト内の一般的な読み取り専用コマンドや標準ビルド／テストコマンド（`git status`/`diff`/`log`、`cargo test`/`check`、`pnpm build`、`pytest` など）は中断なく実行され、短時間で完了した場合は HTTP 200 を直接返します。読み取り専用の直接実行コマンドはワークスペースの書き込み ACL を変更しません。
  - **プロジェクト単位のセッション承認と読み取り専用診断**：プロジェクト内で初めて `powershell` / `cmd` を使う場合、読み取り専用の Windows 診断（`sc query`/`qc`・`reg query`・`wevtutil qe`/`gl`/`el`・`driverquery`・`systeminfo`）、依存関係の追加・変更、または `git push` を実行する場合は、ローカル承認ダイアログまたはペアリング済みリモート承認コンソールへ通知します（デスクトップ・Web 共通で 3 分 / 180 秒未応答時は自動拒否）。`GET /agent/v1/exec/<job_id>?wait_ms=20000` で結果を即座に受け取り、「今回のみ許可」または「このセッションでプロジェクトを許可」（4 時間有効・フォルダー単位で分離）を選択できます。
  - **常に単回承認**：機密パス、親ディレクトリ参照（`..`）、強制プッシュ、再帰／強制削除、システム変更ツール、難読化スクリプト、ダウンロード＆即時実行（download cradle）、または `unsandboxed` 指定のリクエストは、セッション許可を使えず常に 1 回ごとの承認が必要です。
  - **クロスデバイス リモート承認コンソールと帯域外ゼロトラスト分離（`/approval`・既定オフ）**：Windows の「ファイル権限」からオンにできます（オフ時は `/approval/*` すべて 404）。帯域外の資格情報分離と最小権限の原則で設計されています：
    - **双方向の資格情報分離**：`/approval/*` は `Authorization` ヘッダー付きリクエストを厳格に拒否するため、Muse の `mfa_` トークンでは**承認画面へのアクセス・自己承認・自動承認の有効化が一切できません**。逆に承認ブラウザー側は `HttpOnly; SameSite=Strict`（HTTPS 時は `Secure` 付与）の `mas_` セッション Cookie のみを使用し、`/agent/v1/*` のファイル／コマンド API は呼び出せません。
    - **総当たり・CSRF・XSS・クリックジャッキング対策**：3 分間 1 回限りの高エントロピー・メモリ限定ペアリングコード（使用後即破棄・試行制限付き）で登録し、全書き込み API で `X-MuseLink-CSRF` ＋ `Sec-Fetch-Site` / `Origin` を検証、厳格な CSP・`X-Frame-Options: DENY`・`X-Content-Type-Options: nosniff`・`Cache-Control: no-store` を付与します。ディスク上の `remote-approval.json` にはソルト付きハッシュと 10 万回反復の独立 PIN ハッシュのみを保存し、機密パス保護（AI から不可視）およびログ内の `mas_` 自動伏せ字の対象です。
    - **L1 縮小限定ポリシーと推奨構成**：**公式推奨構成は「Tailscale Serve（Tailnet 内のみ）＋独立高リスク確認 PIN」**です。公開トンネル（Funnel / Cloudflare）利用時は `/approval` ペアリング画面に外部から到達できるため、必ず独立 PIN を有効にしてください（未設定時は「接続」とリモート承認設定に警告バナーを表示します）。「リモート優先 / リモートのみ / 両方同時通知」ルーティング（リモート優先は最小化時にローカルのフォーカスを奪わず、オフライン時のみローカルへフォールバック。リモートのみはフォールバックせずタイムアウト失効）、高リスク確認 PIN（拒否・緊急停止は PIN 不要）、単一 Muse トークンの L1 緊急無効化に対応し、**対象 PC の `AccessPolicy` 許可フォルダー範囲をリモートから追加・拡大することは禁止されています**。
  - **段階別の期限付き自動承認（メモリ限定・永続化なし）**：有人監視下の短時間トラブルシューティングでの利用を推奨し、作業終了後は直ちに取り消してください。単一の Muse トークンに対し「レベル 2・サンドボックス内」または「レベル 3・高リスク完全自動」（15 / 30 / 60 分または最大 24 時間、レベル 3 の 4 時間超は時間数の再入力確認が必要）を一時付与でき、リスク・免責確認ダイアログ（レベル切替時にチェック自動リセット＋誤操作防止カウントダウン）、両端の常駐赤／アンバー警告バナー、ワンクリック「取り消して中断」を備えます。再起動・一時停止・コマンド実行オフ・トークン無効化で即座に消去され、すべての実行は監査ログに記録されます。
- **緊急停止・伏せ字・クリーン終了**：コマンド実行のオフや接続の一時停止を行うと、すべての実行中コマンドと承認待ちジョブを即座に中止して子プロセスツリーを終了します。個別の Muse 専用トークンを無効化・ローテーション・取り消した場合は、そのトークンのジョブとセッション許可のみ停止し、他の接続済み Muse には影響しません。ファイル権限を縮小して保存した際も、権限を失ったプロジェクトの実行中コマンド（子プロセスを含む）を停止し、関連する承認とセッションを取り消します（書き込み済みファイルは保持され、他プロジェクトは継続します）。監査ログ・実行時ログは `mfa_` 専用トークンを自動で伏せ、呼び出し元トークン名を記録し、「ログ」画面では既定の統合タイムラインで連続する正常ヘルスチェックを折りたたみつつ、「ファイル操作」「コマンド実行」「承認履歴」（承認失効記録を含む）、「アクセスログ」「実行ログ」で絞り込みおよび `JSONL` / `CSV` エクスポートができます。アプリ終了時には Windows の JobObject 経由で管理下の `Everything.exe`、`cloudflared`、コマンド子プロセスを自動で終了します。
- **権限変更と旧 `/api` の互換性**：最初にアクセス権限を保存すると、選択した範囲に対して検索・読み取り・書き込みが有効になります。指定フォルダーへ切り替えると元の許可範囲に含まれる操作だけが引き継がれ、フォルダーからドライブへ切り替える際は選択ドライブでの全操作有効化を確認します。初期の File Bridge 向け旧 `/api` インターフェースは既定でオフになっており（`/api/*` はすべて 404 を返し、旧トークンも自動生成せず、公開面は `/agent/v1` のみになります。旧 File Bridge のみを利用中の環境はアップグレード時に自動でオンを維持）、必要に応じて「設定 → 互換性」から切り替えられます。旧 API は指定フォルダーまたは既存の旧設定の範囲に限定され（現在の Muse のドライブ権限には影響しません）、旧 File Bridge の読み取り専用設定を維持し、旧 `/api/write` では文字列 `content` の明示指定を必須としています（空ファイルは `"content": ""`）。
- **複数 Muse トークン・接続診断とトンネル**：1 台のコンピューターで複数の Muse 向けに独立した専用トークンを作成できます（ディスクには SHA-256 ハッシュのみ保存し、平文は作成時・個別ローテーション時に 1 回限り表示してプライバシー保護クリップボードへコピー可能。従来の `agent-token` はアップグレード時に自動移行します）。トークンごとに操作権限とフォルダー範囲の絞り込み、個別の有効化・ローテーション・取り消し、および `POST /agent/v1/client/identity` による Muse 名の自動同期（AI が変更できないローカルメモと併用して承認ダイアログや監査ログに表示）に対応します。Linux と macOS では認証情報ディレクトリを `0700`、トークンファイルを `0600` の所有者限定権限で保護します。ローカルおよび接続先の認証確認には `GET /agent/v1/health` のみを許可する短命なメモリ限定プローブ資格情報を使用するため許可フォルダー数に影響されません。また認証済み Muse は読み取り専用の `GET /agent/v1/connection` から現在のトンネル方式・公開範囲（`tailnet` / `public`）・HTTPS ポート・リモート承認／PIN の状態（ホスト名・トンネル ID・ローカルパスは非公開）を確認でき、セキュリティ設定の確認案内に活用できます。一時的な障害では最長 2 分間隔のバックオフで自動復旧を継続します（ポートや転送設定の競合時は自動再試行を停止し、解消後に「今すぐ再試行」から復帰できます）。Cloudflare の名前付きトンネルはローカルの `/ready` でエッジ接続を確認し、「接続」画面にプロセス状態・エッジ接続・ローカル検証時刻・分類済みエラー診断（生ログは記録しません）を表示します。Muse アプリを動かす端末（Mac・スマートフォン・タブレットなど）と接続先コンピューターが同じ Tailscale アカウントでサインインしておりインターネットへ公開したくない場合は、「接続」で **Tailscale Serve（Tailnet 内のみ）** を選択できます（操作側端末への MuseLink 導入は不要です）。Tailscale Funnel はポート `443`（既定）・`8443`・`10000` に、Tailscale Serve は任意の HTTPS ポート（`1–65535`）に対応し、ポート `443` を使用する他のサービスと共存できます（選択したポートに同一ローカルポート向けの `tailscale serve` 設定がある場合、Funnel モードは自動で公開 Funnel へ昇格させず切り替えを案内し、Serve モードも公開中の Funnel を誤って引き継ぎません。既存の手動 Serve / Funnel 設定は借用扱いとなり、一時停止や終了時はローカル API のみ停止して手動設定や外部で変更された転送設定を保持します）。Cloudflare の名前付きトンネルにはアカウント内の利用可能なドメインが必要です。プロバイダーやポートの変更で接続 URL が変わった場合は Muse 側の URL も更新してください。
- **ファイルサイズ上限・大容量読み取り・条件付き書き込み**：`/agent/v1/read` の一括 JSON 読み取り上限は **10 MiB** で、読み取りおよび `/agent/v1/write` の応答に内容ハッシュ `edit_version` を返します。既存ファイルの更新時に `if_version` を渡すと同一 MuseLink インスタンス内の競合書き込みを HTTP 412 で検出し、再読込して統合できます（外部のローカルエディターはコミットロックを共有しません）。さらに `offset` / `limit` によるチャンク読み取り（総ファイルサイズに**固定上限なし**、JSON チャンクは既定 2 MiB・最大 4 MiB、`if_match` / `ETag` で途中変更を検出）と、`raw=1` による生バイナリ直接転送（Base64 膨張なし、1 リクエスト最大 32 MiB、4 MiB 超はトンネルの安定性のため 4 MiB チャンクを推奨）に対応しています。単一ファイルの書き込み上限は **10 MiB**、旧 `/api/read` は v0.3 互換のため **2 MiB** を維持しています。

## ソースからビルド

### Windows

Windows、WebView2、Node.js 22.12 以降、pnpm、Rust MSVC ツールチェーン、Visual Studio C++ Build Tools が必要です。リポジトリのルートから次を実行して開発環境を起動します。

```powershell
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector tauri dev
```

開発モードでは本番とは分離されたローカル設定とシミュレーション接続を使用します。フロントエンドのビルド、テスト実行、NSIS インストーラー作成は次のとおりです。

```powershell
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles nsis
```

インストーラーは `muse-connector/src-tauri/target/release/bundle/nsis/` に出力されます。`TAURI_SIGNING_PRIVATE_KEY` を設定せずに未署名のローカルインストーラーをビルドする場合は、`--config '{\"bundle\":{\"createUpdaterArtifacts\":false}}'` を付けて実行してください。バイナリのみ必要な場合は `pnpm -C muse-connector tauri build --no-bundle` を実行すると `muse-connector/src-tauri/target/release/muse-connector.exe` が生成されます。

### Linux

Rust ツールチェーン、Node.js 22.12 以降、pnpm、およびシステムパッケージ `build-essential`、`pkg-config`、`libwebkit2gtk-4.1-dev`、`libgtk-3-dev`、`libayatana-appindicator3-dev`、`librsvg2-dev`、`libsoup-3.0-dev`、`libxdo-dev`、`libssl-dev` が必要です。Debian / Ubuntu では次を実行します。

```bash
sudo apt install build-essential pkg-config libwebkit2gtk-4.1-dev libgtk-3-dev \
  libayatana-appindicator3-dev librsvg2-dev libsoup-3.0-dev libxdo-dev libssl-dev
```

リポジトリのルートから実行します。

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --no-bundle
```

リリースバイナリは `muse-connector/src-tauri/target/release/muse-connector` に出力されます。ローカル UI 開発には同じく `pnpm -C muse-connector tauri dev` を使用できます（Windows と同じ分離構成）。

**設定：** Linux 版 Tailscale をインストールした後、一度 `sudo tailscale set --operator=$USER` を実行してください。実行しないとアプリから Funnel を構成できません（serve 設定が拒否されます）。

**制限：** サンドボックス付きコマンド実行（`exec`）は現在 Windows 専用です。Linux では無効のままフェイルクローズで動作します。

### macOS

Rust ツールチェーン、Node.js 22.12 以降、pnpm、および Xcode Command Line Tools（`xcode-select --install`）が必要です。リポジトリのルートから実行します。

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles app --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

アプリバンドルは `muse-connector/src-tauri/target/release/bundle/macos/` に出力されます。バイナリのみ必要な場合は `pnpm -C muse-connector tauri build --no-bundle` を実行すると `muse-connector/src-tauri/target/release/muse-connector` が生成されます。ローカル UI 開発には同じく `pnpm -C muse-connector tauri dev` を使用できます。

**設定：** 公式サイトまたは Mac App Store から Tailscale アプリをインストールしてサインインしてください。アプリバンドル内の CLI（`/Applications/Tailscale.app/Contents/MacOS/Tailscale`）と Homebrew でインストールした `tailscale` / `cloudflared`（`/opt/homebrew/bin`）を自動検出します。「ローカルドライブを管理（選択した範囲で全操作を許可）」でデスクトップ・書類・ダウンロードなどの保護フォルダーへアクセスする際は、システム確認ダイアログで許可するか、「システム設定 → プライバシーとセキュリティ」で `MuseLink` に該当権限または「フルディスクアクセス」を付与してください。

**制限：** サンドボックス付きコマンド実行（`exec`）は現在 Windows 専用です。macOS では無効のままフェイルクローズで動作します。また、配布済みの macOS ビルドは現在アドホック署名かつ未公証のため、ブラウザーからダウンロードした初回起動時に Gatekeeper にブロックされます（上の「ダウンロードとインストール」の手順で許可するか、このセクションの手順でローカルビルドをご利用ください）。

## コミュニティ

本フォークは上流から独立して維持されています。MuseLink-Turbo の不具合報告、互換性フィードバック、機能提案は、このリポジトリの [GitHub Issues](https://github.com/andyvandaric/MuseLink-Turbo/issues) から歓迎しています。

## ACS で MuseLink を使う

MuseLink は、AI エージェントに自分のマシンへの制御可能で監査可能な経路を提供するために **ACS（Agentic Config Suites）** が使用するコネクタレイヤーです。MuseLink の上でエージェントチームを運用する場合は、ACS をご覧ください：**https://uikode.com/acs**

### MuseLink の上でエージェントチームを動かすなら

MuseLink-Turbo はコネクタです。**ACS（Agentic Config Suites）** は、それを中心に構築されたマネージドなマルチエージェントシステムです。名前・役割・記憶・ワークフローを持つ AI ペルソナのチームを、あなたのマシン上にセットアップします。ACS の購入者全員に、マネージドセットアップと ACS チームによる WhatsApp サポートが付きます。

**ACS を見る：[uikode.com/acs](https://uikode.com/acs)**

## ライセンスと謝辞

本プロジェクトは [MIT License](./LICENSE) のもとでオープンソース公開されています。旧ファイル API は [muse-file-bridge](https://github.com/TTNAN/muse-file-bridge) v0.3 プロトコルに基づいています。サードパーティ製コンポーネントとライセンス表示については [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) をご覧ください。

本フォークは Aenvo の [MuseLink](https://github.com/Aenvo/MuseLink)（MIT ライセンス、Copyright (c) 2026 Aenvo）に基づいています。

MuseLink-Turbo modifications and additions: Copyright (c) 2026 andyvandaric, released under the MIT License.
