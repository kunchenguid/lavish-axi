<h1 align="center">lavish-axi</h1>
<p align="center">
  <a href="https://github.com/kunchenguid/lavish-axi/actions/workflows/ci.yml"
    ><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/kunchenguid/lavish-axi/ci.yml?style=flat-square&label=ci"
  /></a>
  <a href="https://github.com/kunchenguid/lavish-axi/actions/workflows/release-please.yml"
    ><img alt="Release" src="https://img.shields.io/github/actions/workflow/status/kunchenguid/lavish-axi/release-please.yml?style=flat-square&label=release"
  /></a>
  <a href="https://www.npmjs.com/package/lavish-axi"
    ><img alt="npm" src="https://img.shields.io/npm/v/lavish-axi?style=flat-square"
  /></a>
  <a href="https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-blue?style=flat-square"
    ><img alt="Platform" src="https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-blue?style=flat-square"
  /></a>
  <a href="https://x.com/kunchenguid"
    ><img alt="X" src="https://img.shields.io/badge/X-@kunchenguid-black?style=flat-square"
  /></a>
  <a href="https://discord.gg/Wsy2NpnZDu"
    ><img alt="Discord" src="https://img.shields.io/discord/1439901831038763092?style=flat-square&label=discord"
  /></a>
</p>

<h3 align="center">リッチテキストエディターでは足りないときに。</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <strong>日本語</strong> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Lavish Editor のデモ" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML は新しい Markdown。Lavish は HTML 成果物のための新しいエディターです。

エージェントが計画書、比較資料、レポートなどをウェブページとして作成します。
Lavish がブラウザーでページを開きます。変えたい箇所をクリックして修正内容を伝えると、その指示がエージェントにそのまま届きます。
スクリーンショットを撮ったり、「左から2番目のボックス」と書いたりする必要はもうありません。

## インストール

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

次にエージェントへこう頼みます。

```text
/lavish ここで計画について話し合おう
```

何もインストールせず、コマンドを実行できるエージェントに次の指示を貼り付けても使えます。

```text
`npx -y lavish-axi` を使って、話し合った内容を製品計画または技術計画にまとめて。
```

Claude Code、Codex、OpenCode、GitHub Copilot CLI、Cursor、VS Code に対応しています。
[セッションフック、プラグイン、ソースからのインストール](docs/install.md)

## できること

- **説明する代わりに指し示す** - 要素や選択したテキストに注釈を付け、エージェントに送れます。
- **図を手で編集する** - エージェントの Mermaid 図をホワイトボードで開けます。
- **変更点を確認する** - 各ラウンドの変更点を一覧にして、一つずつ確認できます。
- **レイアウト崩れを見つける** - 途切れたり隠れたりしたテキストが一覧になり、エージェントに直してほしい箇所を選べます。
- **最初から見やすいページを作る** - プレイブックが計画、比較、デザイン案を可視化する方法をエージェントに教えます。
- **必要なときだけ共有する** - 1つの HTML ファイルに書き出すか、リンクを公開できます。

## コンピューターの外に送られるもの

Lavish はページとメモをコンピューター上に保存します。Lavish は Tailscale のアドレスで自動的に待ち受けることがあります。Lavish が Tailscale やループバック以外のアドレスで待ち受けている場合、レビューサーバーに到達できる端末は Lavish にログインせずにレビューを開けます。[ネットワークのバインド設定](docs/reference.md#network-binding)を参照してください。
`lavish-axi share` は、指示した場合に限り、外部サービスの [ht-ml.app](https://ht-ml.app) にページを公開します。`--private` を指定しない場合は誰でも閲覧できます。
npm 版は実行したコマンドの匿名集計を送信しますが、ファイルやプロンプトは送信しません。`LAVISH_AXI_TELEMETRY=0` で無効にできます。

## 仕組み

Lavish は [AXI](https://axi.md) です。エージェント向けのコマンドラインツールで、MCP サーバーのセットアップは不要です。

```
エージェントが page.html を作成  →  lavish-axi page.html で開く  →  あなたが注釈を付ける  →  エージェントが注釈を読んでファイルを編集
```

- [リファレンス](docs/reference.md) - 全コマンド、フラグ、設定、キーボードショートカット
- [共有サーバーを自分で運用する](docs/self-hosting-share.md)

## コントリビューション

[CONTRIBUTING.md](CONTRIBUTING.md)

## スター数の推移

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="スター数の推移グラフ" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
