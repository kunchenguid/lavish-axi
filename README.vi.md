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

<h3 align="center">Khi trình soạn thảo văn bản có định dạng không còn đủ dùng.</h3>

<p align="center"><a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <strong>Tiếng Việt</strong> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="Bản trình diễn Lavish Editor" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML là Markdown mới. Lavish là trình chỉnh sửa mới cho các sản phẩm HTML của bạn.

Tác nhân của bạn viết kế hoạch, bản so sánh hoặc báo cáo dưới dạng trang web.
Lavish mở trang trong trình duyệt. Bạn bấm vào chỗ cần sửa và nói rõ cách sửa; tác nhân nhận đúng yêu cầu đó.
Không cần chụp màn hình hay gõ “ô thứ hai bên trái” nữa.

## Cài đặt

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

Sau đó, hãy yêu cầu tác nhân:

```text
/lavish hãy bàn về kế hoạch của chúng ta ở đây
```

Hoặc không cần cài gì: dán câu sau vào bất kỳ tác nhân nào có thể chạy lệnh.

```text
Dùng `npx -y lavish-axi` để viết kế hoạch sản phẩm hoặc kế hoạch kỹ thuật cho nội dung chúng ta đã thảo luận.
```

Hoạt động với Claude Code, Codex, OpenCode, GitHub Copilot CLI, Cursor và VS Code.
[Cài bằng hook phiên làm việc, plugin hoặc từ mã nguồn](docs/install.md)

## Bạn có thể làm gì

- **Chỉ vào thay vì mô tả** - Đánh dấu phần tử hoặc đoạn văn bản đã chọn rồi gửi ghi chú cho tác nhân.
- **Chỉnh sơ đồ bằng tay** - Sơ đồ Mermaid của tác nhân mở dưới dạng bảng trắng.
- **Xem những gì đã thay đổi** - Mỗi vòng có thể liệt kê các thay đổi để bạn xem từng mục.
- **Phát hiện lỗi bố cục** - Xem danh sách văn bản bị cắt hoặc che khuất và chọn mục cần tác nhân sửa.
- **Có trang đẹp ngay từ đầu** - Các hướng dẫn dạy tác nhân cách trình bày kế hoạch, bản so sánh và phương án thiết kế.
- **Chia sẻ khi muốn** - Xuất một tệp HTML hoặc công bố liên kết.

## Dữ liệu nào rời khỏi máy tính

Lavish lưu trang và ghi chú trên máy tính của bạn. Lavish có thể tự động lắng nghe trên địa chỉ Tailscale. Khi Lavish lắng nghe trên địa chỉ Tailscale hoặc một địa chỉ không phải loopback, các thiết bị kết nối được với máy chủ duyệt có thể mở trang duyệt mà không cần đăng nhập vào Lavish. Xem [cấu hình địa chỉ mạng](docs/reference.md#network-binding).
`lavish-axi share` chỉ đăng trang lên dịch vụ bên thứ ba [ht-ml.app](https://ht-ml.app) khi bạn yêu cầu. Trang được công khai trừ khi bạn thêm `--private`.
Bản phát hành npm gửi số liệu ẩn danh về lệnh đã chạy, không bao giờ gửi tệp hay câu lệnh bạn nhắn cho tác nhân. Đặt `LAVISH_AXI_TELEMETRY=0` để tắt tính năng này.

## Cách hoạt động

Lavish là một [AXI](https://axi.md): công cụ dòng lệnh cho tác nhân, không cần thiết lập máy chủ MCP.

```
tác nhân viết page.html  →  lavish-axi page.html mở tệp  →  bạn thêm ghi chú  →  tác nhân đọc ghi chú và sửa tệp
```

- [Tài liệu tham khảo](docs/reference.md) - toàn bộ lệnh, cờ, thiết lập và phím tắt
- [Tự vận hành máy chủ chia sẻ](docs/self-hosting-share.md)

## Đóng góp

[CONTRIBUTING.md](CONTRIBUTING.md)

## Lịch sử sao

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="Biểu đồ lịch sử sao" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
