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

<h3 align="center">Когда возможностей редактора форматированного текста не хватает.</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <strong>Русский</strong> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Демонстрация редактора Lavish" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML — новый Markdown. Lavish — новый редактор для ваших HTML-материалов.

Ваш агент оформляет план, сравнение или отчёт в виде веб-страницы.
Lavish открывает её в браузере. Нажмите на то, что хотите изменить, и скажите как — агент получит именно это указание.
Больше не нужны скриншоты и пояснения вроде «второй блок слева».

## Установка

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

Затем попросите агента:

```text
/lavish давай обсудим наш план здесь
```

Или ничего не устанавливайте: отправьте этот запрос любому агенту, который может выполнять команды.

```text
Используй `npx -y lavish-axi`, чтобы написать продуктовый или технический план на основе нашего обсуждения.
```

Работает с Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor и VS Code.
[Установка через хук сеанса, плагин или из исходного кода](docs/install.md)

## Что можно делать

- **Показывайте вместо описания** - Отметьте любой элемент или выделенный текст и отправьте заметку агенту.
- **Редактируйте схемы вручную** - Диаграммы Mermaid, созданные агентом, открываются на интерактивной доске.
- **Смотрите, что изменилось** - После каждого раунда можно вывести список правок и просмотреть их по очереди.
- **Находите проблемы вёрстки** - Посмотрите, какой текст обрезан или перекрыт, и выберите, что агенту исправить.
- **Получайте хорошие страницы с первого раза** - Руководства учат агента визуализировать планы, сравнения и варианты дизайна.
- **Делитесь, когда хотите** - Экспортируйте один HTML-файл или опубликуйте ссылку.

## Что передаётся с вашего компьютера

Lavish хранит страницы и заметки на вашем компьютере. Lavish может автоматически принимать подключения на адресе Tailscale. Если Lavish принимает подключения на адресе Tailscale или другом адресе вне loopback-интерфейса, устройства, с которых доступен сервер проверки, могут открывать страницы проверки без входа в Lavish. См. [настройку сетевых адресов](docs/reference.md#network-binding).
`lavish-axi share` публикует страницу на стороннем сервисе [ht-ml.app](https://ht-ml.app) только по вашему запросу. Страница общедоступна, если не указать `--private`.
Пакет npm отправляет анонимную статистику о запущенных командах, но никогда не передаёт файлы или запросы. Чтобы отключить отправку, задайте `LAVISH_AXI_TELEMETRY=0`.

## Как это работает

Lavish — это [AXI](https://axi.md): инструмент командной строки для агентов. Настраивать MCP-сервер не нужно.

```
агент пишет page.html  →  lavish-axi page.html открывает файл  →  вы оставляете заметки  →  агент читает заметки и правит файл
```

- [Справочник](docs/reference.md) - все команды, флаги, настройки и сочетания клавиш
- [Разверните собственный сервер публикации](docs/self-hosting-share.md)

## Участие в проекте

[CONTRIBUTING.md](CONTRIBUTING.md)

## История звёзд

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="График количества звёзд" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
