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

<h3 align="center">For when a rich editor is not rich enough.</h3>

<p align="center"><strong>English</strong> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Lavish Editor demo" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML is the new markdown. Lavish is the new editor for your HTML artifacts.

Your agent writes a plan, a comparison or a report as a web page.
Lavish opens it in your browser, you click what you want changed and say how, and your agent gets exactly that.
No more screenshots, and no more typing "the second box on the left".

## Install

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

Then ask your agent:

```text
/lavish let's discuss our plan here
```

Or install nothing and paste this to any agent that can run a command:

```text
Use `npx -y lavish-axi` to write a product or technical plan for what we discussed.
```

Works with Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor and VS Code.
[Session hook, plugin and source installs](docs/install.md)

## What you can do

- **Point instead of describing** - mark any element or selected text and send the note to your agent.
- **Edit diagrams by hand** - your agent's Mermaid diagrams open as a whiteboard.
- **See what changed** - each round can list its edits, and you step through them.
- **Catch broken layout** - cut-off or covered text is listed, and you pick what your agent should fix.
- **Get good pages by default** - playbooks teach your agent to draw plans, comparisons and design options.
- **Share when you want** - export one HTML file, or publish a link.

## What leaves your computer

Lavish stores your pages and notes on your computer. Lavish can listen on Tailscale automatically. When Lavish listens on Tailscale or another non-loopback address, devices that can reach the review server can open reviews without a Lavish login. See [Network binding](docs/reference.md#network-binding).
`lavish-axi share` publishes a page to [ht-ml.app](https://ht-ml.app), a third party, only when you ask, and publicly unless you add `--private`.
The npm release sends anonymous counts of which command ran, never your files or prompts; `LAVISH_AXI_TELEMETRY=0` turns that off.

## How it works

Lavish is an [AXI](https://axi.md): a command-line tool built for agents, with no MCP server to set up.

```
agent writes page.html  →  lavish-axi page.html opens it  →  you mark it up  →  agent reads your notes and edits the file
```

- [Reference](docs/reference.md) - every command, flag, setting and keyboard shortcut
- [Host your own share server](docs/self-hosting-share.md)

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md)

## Star history

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
