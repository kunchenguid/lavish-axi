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

<h3 align="center">Para cuando un editor de texto enriquecido no basta.</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <strong>Español</strong> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Demostración del editor Lavish" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML es el nuevo Markdown. Lavish es el nuevo editor para tus artefactos HTML.

Tu agente escribe un plan, una comparación o un informe como página web.
Lavish la abre en tu navegador. Haz clic en lo que quieras cambiar y explica cómo; tu agente recibe exactamente esa indicación.
Se acabaron las capturas y eso de escribir «el segundo recuadro de la izquierda».

## Instalación

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

Después, pídele a tu agente:

```text
/lavish hablemos de nuestro plan aquí
```

O no instales nada y pega esto en cualquier agente que pueda ejecutar un comando:

```text
Usa `npx -y lavish-axi` para escribir un plan de producto o un plan técnico sobre lo que hablamos.
```

Funciona con Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor y VS Code.
[Instalación con hook de sesión, con plugin o desde el código fuente](docs/install.md)

## Qué puedes hacer

- **Señala en vez de describir** - Marca cualquier elemento o texto seleccionado y envía la nota a tu agente.
- **Edita diagramas a mano** - Los diagramas Mermaid de tu agente se abren como una pizarra.
- **Mira qué cambió** - Cada ronda puede enumerar sus cambios para que los revises uno por uno.
- **Detecta problemas de diseño** - Consulta qué texto está cortado o tapado y elige qué debe corregir tu agente.
- **Obtén buenas páginas desde el inicio** - Las guías enseñan a tu agente a visualizar planes, comparaciones y opciones de diseño.
- **Comparte cuando quieras** - Exporta un único archivo HTML o publica un enlace.

## Qué sale de tu equipo

Lavish guarda tus páginas y notas en tu equipo. Lavish puede empezar a escuchar automáticamente en una dirección de Tailscale. Cuando Lavish escucha en una dirección de Tailscale o en otra dirección que no sea de loopback, los dispositivos que puedan acceder al servidor de revisión pueden abrir las revisiones sin iniciar sesión en Lavish. Consulta la [configuración de red](docs/reference.md#network-binding).
`lavish-axi share` publica una página en [ht-ml.app](https://ht-ml.app), un servicio de terceros, solo si lo pides. La página es pública a menos que añadas `--private`.
La versión de npm envía recuentos anónimos de los comandos ejecutados, nunca tus archivos ni tus instrucciones. Desactívalos con `LAVISH_AXI_TELEMETRY=0`.

## Cómo funciona

Lavish es un [AXI](https://axi.md): una herramienta de línea de comandos para agentes que no requiere configurar un servidor MCP.

```
el agente escribe page.html  →  lavish-axi page.html lo abre  →  tú lo anotas  →  el agente lee tus notas y edita el archivo
```

- [Referencia](docs/reference.md) - todos los comandos, opciones, ajustes y atajos de teclado
- [Aloja tu propio servidor para compartir páginas](docs/self-hosting-share.md)

## Contribuir

[CONTRIBUTING.md](CONTRIBUTING.md)

## Historial de estrellas

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Gráfico del historial de estrellas" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
