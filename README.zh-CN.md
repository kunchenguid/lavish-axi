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

<h3 align="center">当富文本编辑器还不够用时。</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <strong>简体中文</strong> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Lavish 编辑器演示" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML 是新的 Markdown。Lavish 是为你的 HTML 成果打造的新编辑器。

你的智能体把计划、对比或报告写成网页。
Lavish 在浏览器中打开网页。你点击想改的地方，说清楚怎么改，智能体就能收到这条具体的指示。
不用再截图，也不用再打字说“左边第二个框”。

## 安装

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

然后对你的智能体说：

```text
/lavish 我们在这里讨论计划吧
```

也可以不安装任何东西，把下面这句话粘贴给任何能运行命令的智能体：

```text
用 `npx -y lavish-axi` 把我们讨论的内容写成产品计划或技术方案。
```

支持 Claude Code、Codex、OpenCode、GitHub Copilot CLI、Cursor 和 VS Code。
[通过会话钩子、插件或源代码安装](docs/install.md)

## 你能做什么

- **直接指出，不用描述** - 标注任意元素或选中的文字，把批注发给智能体。
- **手动编辑图表** - 智能体生成的 Mermaid 图表可以在白板中打开。
- **查看改动** - 每轮可以列出改动，让你逐项查看。
- **发现布局问题** - 列出被截断或遮挡的文字，由你选择要智能体修复的项目。
- **从一开始就得到好用的页面** - 指南教智能体如何可视化计划、对比和设计选项。
- **想分享时再分享** - 导出为单个 HTML 文件，或发布链接。

## 哪些数据会离开你的电脑

Lavish 将页面和批注保存在你的电脑上。Lavish 可以自动监听 Tailscale 地址。当 Lavish 监听 Tailscale 地址或其他非环回地址时，能够连接到审阅服务器的设备无需登录 Lavish 即可打开审阅页面。参见[网络绑定](docs/reference.md#network-binding)。
`lavish-axi share` 只有在你明确要求时，才会将页面发布到第三方服务 [ht-ml.app](https://ht-ml.app)。除非加上 `--private`，否则页面会公开。
npm 发布版会发送所运行命令的匿名计数，但不会发送文件或提示词。设为 `LAVISH_AXI_TELEMETRY=0` 即可关闭。

## 工作原理

Lavish 是一个 [AXI](https://axi.md)：专为智能体打造的命令行工具，无需设置 MCP 服务器。

```
智能体写入 page.html  →  lavish-axi page.html 打开页面  →  你添加批注  →  智能体读取批注并编辑文件
```

- [参考文档](docs/reference.md) - 所有命令、参数、设置和键盘快捷键
- [自托管分享服务器](docs/self-hosting-share.md)

## 贡献

[CONTRIBUTING.md](CONTRIBUTING.md)

## Star 历史

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Star 历史曲线图" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
