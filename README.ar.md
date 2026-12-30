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

<h3 align="center">عندما لا يكفي محرّر النصوص الغنية.</h3>

<p align="center"><a href="README.md">English</a> · <strong>العربية</strong> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

<p align="center">
  <img alt="عرض توضيحي لمحرّر Lavish" src="lavish-editor-marketing/renders/lavish-editor-marketing.gif" width="960" />
</p>

HTML هي Markdown الجديدة. وLavish هو المحرّر الجديد لمخرجات HTML.

يكتب وكيلك خطة أو مقارنة أو تقريرًا في صفحة ويب.
يفتح Lavish الصفحة في متصفحك. انقر على ما تريد تعديله واذكر كيف، وسيصل طلبك إلى وكيلك كما هو.
لا حاجة إلى لقطات شاشة أو إلى كتابة «المربع الثاني على اليسار» بعد الآن.

## التثبيت

```sh
npx skills add kunchenguid/lavish-axi --skill lavish
```

ثم اطلب من وكيلك:

```text
/lavish لنناقش خطتنا هنا
```

أو تجاوز التثبيت والصق هذا الطلب لأي وكيل يستطيع تشغيل الأوامر:

```text
استخدم `npx -y lavish-axi` لكتابة خطة للمنتج أو خطة تقنية لما ناقشناه.
```

يعمل مع Claude Code وCodex وOpenCode وGitHub Copilot CLI وCursor وVS Code.
[التثبيت عبر خطّاف الجلسة أو الإضافة أو من المصدر](docs/install.md)

## ما يمكنك فعله

- **أشر بدلًا من أن تصف** - علّق على أي عنصر أو نص محدد وأرسل ملاحظتك إلى وكيلك.
- **عدّل المخططات يدويًا** - افتح مخططات Mermaid التي أنشأها وكيلك على لوحة بيضاء.
- **اطّلع على التغييرات** - يمكن لكل جولة أن تعرض قائمة بتعديلاتها لتراجعها واحدًا تلو الآخر.
- **اكتشف مشكلات التخطيط** - اطلع على النصوص المقتطعة أو المحجوبة واختر ما تريد أن يصلحه وكيلك.
- **احصل على صفحات جيدة من البداية** - تعلّم الأدلة وكيلك كيف يرسم الخطط والمقارنات وخيارات التصميم.
- **شارك عندما تريد** - صدّر ملف HTML واحدًا أو انشر رابطًا.

## ما يغادر جهازك

يخزّن Lavish صفحاتك وملاحظاتك على جهازك. يمكن أن يستمع Lavish على عنوان Tailscale تلقائيًا. عندما يستمع Lavish على عنوان Tailscale أو أي عنوان آخر غير عنوان الاسترجاع المحلي، يمكن للأجهزة التي تصل إلى خادم المراجعة فتح المراجعات دون تسجيل الدخول إلى Lavish. راجع [ربط الشبكة](docs/reference.md#network-binding).
لا ينشر الأمر `lavish-axi share` الصفحة على خدمة الطرف الثالث [ht-ml.app](https://ht-ml.app) إلا بطلب منك، ويكون النشر عامًا ما لم تضف `--private`.
ترسل نسخة npm إحصاءات مجهولة عن الأوامر التي شُغّلت، ولا ترسل ملفاتك أو طلباتك. عطّلها باستخدام `LAVISH_AXI_TELEMETRY=0`.

## طريقة العمل

Lavish أداة [AXI](https://axi.md): أداة سطر أوامر مصمّمة للوكلاء، ولا تتطلب إعداد خادم MCP.

```
الوكيل يكتب page.html  ←  الأمر lavish-axi page.html يفتحه  ←  تدوّن ملاحظاتك  ←  الوكيل يقرؤها ويعدّل الملف
```

- [المرجع](docs/reference.md) - كل الأوامر والخيارات والإعدادات واختصارات لوحة المفاتيح
- [استضف خادم المشاركة الخاص بك](docs/self-hosting-share.md)

## المساهمة

[CONTRIBUTING.md](CONTRIBUTING.md)

## سجل النجوم

<a href="https://www.star-history.com/?repos=kunchenguid%2Flavish-axi&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
   <img alt="مخطط سجل النجوم" src="https://api.star-history.com/chart?repos=kunchenguid/lavish-axi&type=date&legend=top-left" />
 </picture>
</a>
