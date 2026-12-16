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

<h3 align="center">Quand un éditeur de texte enrichi ne suffit pas.</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <strong>Français</strong> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Démo de l’éditeur Lavish" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML est le nouveau Markdown. Lavish est le nouvel éditeur pour vos artefacts HTML.

Votre agent rédige un plan, un comparatif ou un rapport sous forme de page web.
Lavish l’ouvre dans votre navigateur. Cliquez sur ce que vous voulez modifier et dites comment : votre agent reçoit exactement cette consigne.
Plus besoin de captures d’écran ni d’écrire « le deuxième encadré à gauche ».

## Installation

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

Demandez ensuite à votre agent :

```text
/lavish parlons de notre plan ici
```

Ou n’installez rien et collez ce message dans n’importe quel agent capable d’exécuter une commande :

```text
Utilise `npx -y lavish-axi` pour rédiger un plan produit ou un plan technique à partir de notre discussion.
```

Compatible avec Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor et VS Code.
[Installation avec un hook de session, un plugin ou depuis les sources](docs/install.md)

## Ce que vous pouvez faire

- **Montrez au lieu de décrire** - Annotez un élément ou une sélection de texte et envoyez la note à votre agent.
- **Modifiez les diagrammes à la main** - Les diagrammes Mermaid de votre agent s’ouvrent dans un tableau blanc.
- **Voyez ce qui a changé** - Chaque itération peut lister ses modifications pour que vous les parcouriez une à une.
- **Repérez les problèmes de mise en page** - Repérez le texte tronqué ou masqué et choisissez ce que votre agent doit corriger.
- **Obtenez de bonnes pages dès le départ** - Des guides montrent à votre agent comment représenter des plans, des comparatifs et des options de conception.
- **Partagez quand vous le souhaitez** - Exportez un seul fichier HTML ou publiez un lien.

## Ce qui quitte votre ordinateur

Lavish conserve vos pages et vos notes sur votre ordinateur. Lavish peut écouter automatiquement sur une adresse Tailscale. Si Lavish écoute sur une adresse Tailscale ou une autre adresse hors boucle locale, les appareils qui peuvent joindre le serveur de révision peuvent ouvrir les revues sans se connecter à Lavish. Voir la [configuration réseau](docs/reference.md#network-binding).
`lavish-axi share` publie une page sur un service tiers, [ht-ml.app](https://ht-ml.app), uniquement sur demande. La page est publique sauf si vous ajoutez `--private`.
La version npm envoie des compteurs anonymes sur les commandes lancées, jamais vos fichiers ni vos requêtes. `LAVISH_AXI_TELEMETRY=0` désactive cet envoi.

## Comment ça marche

Lavish est un [AXI](https://axi.md) : un outil en ligne de commande conçu pour les agents, sans serveur MCP à configurer.

```
l’agent écrit page.html  →  lavish-axi page.html ouvre la page  →  vous l’annotez  →  l’agent lit vos notes et modifie le fichier
```

- [Référence](docs/reference.md) - toutes les commandes, options, réglages et touches de raccourci
- [Hébergez votre propre serveur de partage](docs/self-hosting-share.md)

## Contribuer

[CONTRIBUTING.md](CONTRIBUTING.md)

## Historique des étoiles

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Graphique de l’historique des étoiles" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
