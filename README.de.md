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

<h3 align="center">Wenn ein Rich-Text-Editor nicht ausreicht.</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <strong>Deutsch</strong> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Demo des Lavish-Editors" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML ist das neue Markdown. Lavish ist der neue Editor für deine HTML-Artefakte.

Dein Agent schreibt einen Plan, einen Vergleich oder einen Bericht als Webseite.
Lavish öffnet die Seite im Browser. Du klickst an, was du ändern möchtest, und sagst wie. Dein Agent erhält genau diese Anweisung.
Keine Screenshots mehr und kein „das zweite Kästchen von links“.

## Installation

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

Bitte dann deinen Agenten:

```text
/lavish Lass uns hier über unseren Plan sprechen
```

Oder installiere nichts und gib einem Agenten, der Befehle ausführen kann, diese Anweisung:

```text
Nutze `npx -y lavish-axi`, um für das Besprochene einen Produktplan oder einen technischen Plan zu schreiben.
```

Funktioniert mit Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor und VS Code.
[Installation per Session-Hook, als Plugin oder aus dem Quellcode](docs/install.md)

## Was du damit machen kannst

- **Zeigen statt beschreiben** - Markiere ein Element oder ausgewählten Text und sende die Anmerkung an deinen Agenten.
- **Diagramme von Hand bearbeiten** - Die Mermaid-Diagramme deines Agenten öffnen sich als Whiteboard.
- **Änderungen nachvollziehen** - Jede Runde kann ihre Änderungen auflisten, damit du sie einzeln durchgehen kannst.
- **Layoutfehler finden** - Abgeschnittener oder verdeckter Text wird aufgelistet. Du wählst aus, was dein Agent behebt.
- **Von Anfang an gute Seiten erhalten** - Anleitungen zeigen deinem Agenten, wie er Pläne, Vergleiche und Entwurfsvarianten visualisiert.
- **Teilen, wenn du willst** - Exportiere eine einzelne HTML-Datei oder veröffentliche einen Link.

## Was deinen Computer verlässt

Lavish speichert deine Seiten und Anmerkungen auf deinem Computer. Lavish kann automatisch auf einer Tailscale-Adresse lauschen. Wenn Lavish auf einer Tailscale-Adresse oder einer anderen Adresse außerhalb der Loopback-Schnittstelle lauscht, können Geräte, die den Review-Server erreichen, Reviews ohne Lavish-Anmeldung öffnen. Siehe [Netzwerkbindung](docs/reference.md#network-binding).
`lavish-axi share` veröffentlicht auf Wunsch eine Seite beim Drittanbieter [ht-ml.app](https://ht-ml.app). Sie ist öffentlich, sofern du nicht `--private` angibst.
Die npm-Version sendet anonyme Zählwerte zu den ausgeführten Befehlen, aber nie deine Dateien oder Prompts. Mit `LAVISH_AXI_TELEMETRY=0` schaltest du das ab.

## So funktioniert es

Lavish ist ein [AXI](https://axi.md): ein Kommandozeilenwerkzeug für Agenten, ganz ohne MCP-Server.

```
Agent schreibt page.html  →  lavish-axi page.html öffnet die Datei  →  du kommentierst sie  →  Agent liest deine Notizen und bearbeitet die Datei
```

- [Referenz](docs/reference.md) - alle Befehle, Optionen, Einstellungen und Tastenkürzel
- [Eigenen Server zum Teilen betreiben](docs/self-hosting-share.md)

## Mitwirken

[CONTRIBUTING.md](CONTRIBUTING.md)

## Sternverlauf

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Diagramm zum Sternverlauf" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
