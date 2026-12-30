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

<h3 align="center">리치 텍스트 편집기만으로는 부족할 때.</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <strong>한국어</strong> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Lavish Editor 데모" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML은 새로운 Markdown입니다. Lavish는 HTML 결과물을 위한 새로운 편집기입니다.

에이전트가 계획, 비교 자료 또는 보고서를 웹 페이지로 작성합니다.
Lavish가 브라우저에서 페이지를 엽니다. 바꾸고 싶은 곳을 클릭하고 어떻게 바꿀지 말하면 그 내용이 에이전트에 그대로 전달됩니다.
이제 스크린샷을 찍거나 “왼쪽에서 두 번째 상자”라고 적을 필요가 없습니다.

## 설치

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

그런 다음 에이전트에 요청하세요.

```text
/lavish 여기서 우리 계획을 논의하자
```

아무것도 설치하지 않고 명령을 실행할 수 있는 에이전트에 다음 문구를 붙여넣어도 됩니다.

```text
`npx -y lavish-axi`를 사용해 우리가 논의한 내용을 제품 계획이나 기술 계획으로 작성해 줘.
```

Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor 및 VS Code에서 사용할 수 있습니다.
[세션 훅, 플러그인 및 소스 코드 설치](docs/install.md)

## 할 수 있는 일

- **설명 대신 가리키기** - 요소나 선택한 텍스트에 메모를 달아 에이전트에 보냅니다.
- **다이어그램 직접 편집하기** - 에이전트가 만든 Mermaid 다이어그램을 화이트보드로 엽니다.
- **무엇이 바뀌었는지 확인하기** - 각 작업 라운드의 변경 사항을 목록으로 만들어 하나씩 확인할 수 있습니다.
- **깨진 레이아웃 찾기** - 잘리거나 가려진 텍스트가 목록에 나오면 에이전트가 고칠 항목을 고릅니다.
- **처음부터 보기 좋은 페이지 만들기** - 플레이북이 에이전트에 계획, 비교 및 디자인 대안을 시각화하는 방법을 알려 줍니다.
- **원할 때만 공유하기** - HTML 파일 하나로 내보내거나 링크를 게시합니다.

## 컴퓨터 외부로 전송되는 정보

Lavish는 페이지와 메모를 컴퓨터에 저장합니다. Lavish는 Tailscale 주소에서 자동으로 수신 대기할 수 있습니다. Lavish가 Tailscale 주소나 루프백이 아닌 다른 주소에서 수신 대기 중이면 검토 서버에 접근할 수 있는 기기에서 Lavish 로그인 없이 검토 페이지를 열 수 있습니다. [네트워크 바인딩](docs/reference.md#network-binding)을 참고하세요.
`lavish-axi share`는 요청할 때만 제3자 서비스인 [ht-ml.app](https://ht-ml.app)에 페이지를 게시하며, `--private`을 추가하지 않으면 공개됩니다.
npm 배포본은 어떤 명령이 실행됐는지 익명 집계만 전송하며, 파일이나 프롬프트는 보내지 않습니다. `LAVISH_AXI_TELEMETRY=0`으로 끌 수 있습니다.

## 작동 방식

Lavish는 [AXI](https://axi.md)입니다. 에이전트용 명령줄 도구로, MCP 서버를 설정할 필요가 없습니다.

```
에이전트가 page.html 작성  →  lavish-axi page.html로 열기  →  사용자가 주석 달기  →  에이전트가 주석을 읽고 파일 편집
```

- [레퍼런스](docs/reference.md) - 모든 명령, 플래그, 설정 및 키보드 단축키
- [공유 서버 직접 호스팅하기](docs/self-hosting-share.md)

## 기여하기

[CONTRIBUTING.md](CONTRIBUTING.md)

## 스타 기록

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="스타 기록 그래프" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
