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

<h3 align="center">當富文字編輯器還不夠用時。</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <strong>繁體中文</strong></p>

<p align="center">
  <img alt="Lavish 編輯器示範" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML 是新的 Markdown。Lavish 是為你的 HTML 成果打造的新編輯器。

你的代理程式會將計畫、比較或報告寫成網頁。
Lavish 在瀏覽器中開啟網頁。你點選想改的地方，說明怎麼改，代理程式就會收到這項明確的指示。
不用再截圖，也不用再打字說「左邊第二個方框」。

## 安裝

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

接著對你的代理程式說：

```text
/lavish 我們在這裡討論計畫吧
```

你也可以不安裝任何東西，把下面這句話貼給任何能執行指令的代理程式：

```text
用 `npx -y lavish-axi` 把我們討論的內容寫成產品計畫或技術計畫。
```

支援 Claude Code、Codex、OpenCode、GitHub Copilot CLI、Cursor 和 VS Code。
[透過工作階段掛鉤、外掛或原始碼安裝](docs/install.md)

## 你可以做什麼

- **直接指出，不用描述** - 標註任何元素或選取的文字，再把註解傳給代理程式。
- **手動編輯圖表** - 代理程式建立的 Mermaid 圖表會在白板中開啟。
- **查看變更** - 每輪都可以列出變更，讓你逐項檢視。
- **找出版面問題** - 列出被截斷或遮住的文字，再選擇要讓代理程式修正的項目。
- **一開始就有好用的頁面** - 指南會教代理程式如何視覺化呈現計畫、比較和設計選項。
- **想分享時再分享** - 匯出成單一 HTML 檔案，或發布連結。

## 哪些資料會離開你的電腦

Lavish 將頁面和註解儲存在你的電腦上。Lavish 可以自動接聽 Tailscale 位址。當 Lavish 接聽 Tailscale 位址或其他非回送位址時，能連線至審閱伺服器的裝置不必登入 Lavish，就能開啟審閱頁面。請參閱[網路繫結](docs/reference.md#network-binding)。
`lavish-axi share` 只有在你要求時，才會把頁面發布到第三方服務 [ht-ml.app](https://ht-ml.app)。除非加上 `--private`，否則頁面會公開。
npm 發行版會傳送已執行指令的匿名計數，但不會傳送你的檔案或提示詞。設定 `LAVISH_AXI_TELEMETRY=0` 即可停用。

## 運作方式

Lavish 是一個 [AXI](https://axi.md)：為代理程式打造的命令列工具，不必設定 MCP 伺服器。

```
代理程式寫入 page.html  →  lavish-axi page.html 開啟頁面  →  你加上註解  →  代理程式讀取註解並編輯檔案
```

- [參考文件](docs/reference.md) - 所有指令、旗標、設定和鍵盤快速鍵
- [自行架設分享伺服器](docs/self-hosting-share.md)

## 貢獻

[CONTRIBUTING.md](CONTRIBUTING.md)

## Star 歷史

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Star 歷史趨勢圖" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
