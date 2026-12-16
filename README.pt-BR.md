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

<h3 align="center">Para quando um editor de texto rico não é suficiente.</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <strong>Português</strong> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Demonstração do editor Lavish" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML é o novo Markdown. Lavish é o novo editor para seus artefatos HTML.

Seu agente escreve um plano, uma comparação ou um relatório como página web.
O Lavish abre a página no navegador. Clique no que quer mudar e diga como: o agente recebe exatamente essa instrução.
Chega de tirar capturas de tela ou escrever “a segunda caixa à esquerda”.

## Instalação

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

Depois, peça ao seu agente:

```text
/lavish vamos discutir nosso plano aqui
```

Ou não instale nada e cole isto em qualquer agente capaz de executar um comando:

```text
Use `npx -y lavish-axi` para escrever um plano de produto ou um plano técnico sobre o que discutimos.
```

Funciona com Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor e VS Code.
[Instalação com hook de sessão, com plugin ou a partir do código-fonte](docs/install.md)

## O que você pode fazer

- **Aponte em vez de descrever** - Marque qualquer elemento ou trecho de texto selecionado e envie a nota ao seu agente.
- **Edite diagramas à mão** - Os diagramas Mermaid do agente abrem em um quadro branco.
- **Veja o que mudou** - Cada rodada pode listar suas mudanças para você revisar uma a uma.
- **Encontre problemas de layout** - Veja quais textos estão cortados ou encobertos e escolha o que o agente deve corrigir.
- **Tenha boas páginas desde o início** - Guias ensinam o agente a visualizar planos, comparações e opções de design.
- **Compartilhe quando quiser** - Exporte um único arquivo HTML ou publique um link.

## O que sai do seu computador

O Lavish armazena suas páginas e notas no seu computador. O Lavish pode escutar automaticamente em um endereço do Tailscale. Quando ele escuta em um endereço do Tailscale ou em outro endereço que não seja de loopback, dispositivos que alcançam o servidor de revisão podem abrir as revisões sem fazer login no Lavish. Veja a [configuração de rede](docs/reference.md#network-binding).
`lavish-axi share` publica uma página no serviço de terceiros [ht-ml.app](https://ht-ml.app) só quando você pedir. A página é pública, a menos que você adicione `--private`.
A versão do npm envia contagens anônimas dos comandos executados, nunca seus arquivos ou prompts. Desative o envio com `LAVISH_AXI_TELEMETRY=0`.

## Como funciona

Lavish é um [AXI](https://axi.md): uma ferramenta de linha de comando feita para agentes, sem precisar configurar um servidor MCP.

```
o agente escreve page.html  →  lavish-axi page.html abre o arquivo  →  você faz anotações  →  o agente lê suas notas e edita o arquivo
```

- [Referência](docs/reference.md) - todos os comandos, opções, configurações e atalhos de teclado
- [Hospede seu próprio servidor de compartilhamento](docs/self-hosting-share.md)

## Como contribuir

[CONTRIBUTING.md](CONTRIBUTING.md)

## Histórico de estrelas

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Gráfico do histórico de estrelas" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
