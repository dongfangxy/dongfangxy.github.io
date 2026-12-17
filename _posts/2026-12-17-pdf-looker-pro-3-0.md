---
layout: news
title: "PDF Looker Pro 3.0 — page edits you can undo, Chinese in a real font, OCR, forms and signatures"
date: 2026-12-17
category: news
author: Chengxi Zhang
meta: Release
---

<figure class="post-figure">
  <a href="https://dongfangxy.github.io/pdf-looker-pro/">
    <img src="/pdf-looker-pro/assets/app.png" width="1200" height="750" loading="lazy"
         alt="The PDF Looker Pro window: thumbnails and an annotation list on the left, and a page carrying a typewriter note, a highlight, a standard stamp and a distance measurement.">
  </a>
  <figcaption>
    The application as it is in 3.0: a typewriter note, a text highlight, a standard stamp and a
    distance measurement, beside the list of annotations on the page. They are written into the
    PDF itself, so other readers show the same marks.
  </figcaption>
</figure>

I have released **PDF Looker Pro 3.0**, the Windows PDF reader and annotator written from the
bytes up (MIT, portable, no installer). It is the release where the application stops only
marking a page and starts doing document work: page decorations become real annotations,
Chinese page text is drawn from a font embedded in the file, OCR runs offline, forms can be
filled, and CMS signatures can be checked.

The 2.0 post left a short list of honest boundaries: form fields could only be highlighted,
there was no OCR and no signature handling, and page decorations were flattened into the
page and could not be deleted afterwards. Version 3.0 closes most of that list. The change
worth leading with is the page decorations, because it is the same lesson as the 2.0 bug in
a new place.

**Page edits are annotations now.** White covers, page text and page images used to be
appended as a private content layer; once flattened into the page they could not be selected,
moved or removed, and saving twice stacked them. In 3.0 they are standard annotations —
`/Square`, `/FreeText`, `/Stamp`, with a private `/PLP /PE` marker — so after a save and
reopen they can still be selected, moved, resized, edited and deleted, and page operations
carry them along. Repeated saves replace them instead of stacking. Decorations flattened by
the old `PLPE` mechanism stay page content; they are not converted back.

**Chinese page text, in a real embedded font.** Page text is stored as Unicode in the
annotation's `/Contents`. The writer embeds Droid Sans Fallback (Apache-2.0) as a Type0 /
CIDFontType2 font with Identity-H encoding and a ToUnicode map; the glyph widths come from a
small TrueType reader of our own. The first save of a document containing Chinese page text
adds the complete font, about 3.94 MB; later saves and whole-document rewrites reuse it. A
document without such text carries none of it.

**The document workflow grows up.** Offline OCR for English and Simplified Chinese over a
page range: tesseract.js, the LSTM WASM core and the language models ship inside the package,
nothing is sent to a cloud service, and the text is copied or exported (UTF-8) — never written
back into the PDF. AcroForm filling for text, checkbox, radio, combo and list fields with
generated appearances and JSON / XFDF / FDF exchange. CMS signature verification for
`adbe.pkcs7.detached`: digest, ByteRange coverage and certificate details — a verifier, not a
trust authority, and not a signing tool. PDF attachments, optional-content layers, document
properties and Save As. Polygons, polylines, clouds, free-form measurements and custom image
stamps bring the annotation count from 15 to 21. And a few things that matter when they are
missing: an atomic save on the desktop build (temporary file, flush, rename), queued saves,
and the indirect `/Annots` array that used to be assumed inline.

The three invariants of the paper did not move: the writer still drops what it wrote last
time before appending the current set, the rewrite still materialises what a page inherited,
and merging still renumbers every reference. The new kinds of writing went through the
existing writers.

Verification grew with the release: `npm test` now runs 41 result groups with 898 assertions
(plus 29 desktop IPC checks; 885 assertions without the optional encrypted sample), and
`npm run test:desktop` 28 + 24 + 8 = 60 checks against the packaged application. Two of the
new checks are worth naming: OCR must finish with no external request, and flipping one byte
inside a signed range must be reported as a digest mismatch.

The second version of the paper ([arXiv:2612.25222](https://arxiv.org/abs/2612.25222)) is
revised for this release: it adds a section on the 3.0 extensions and re-measures every
figure on 3.0.0. It was submitted to arXiv on 17 December 2026 and is waiting there for
announcement; the first version (October 2026) describes 2.0.

[Project page and download](https://dongfangxy.github.io/pdf-looker-pro/) ·
[Source on GitHub](https://github.com/dongfangxy/pdf-looker-pro) ·
[Release notes](https://github.com/dongfangxy/pdf-looker-pro/releases/tag/v3.0.0) ·
[Paper](https://arxiv.org/abs/2612.25222)

已发布 **PDF Looker Pro 3.0**：Windows 上的 PDF 阅读与批注工具，PDF 写入器从零写起，MIT 许可、便携版。
3.0 把页面装饰（白底遮盖、页面文字、页面图片）变成真正的批注——保存重开后仍可选、可移、可改、可删，
不再叠成改不掉的页面内容。中文页面文字用内嵌的 Droid Sans Fallback 写成标准 Type0 字体
（首次约 3.94 MB，之后复用）。同时带来离线中英文 OCR、AcroForm 填写、CMS 签名验证、附件与图层，
批注从 15 种增加到 21 种。测试现在是 41 个结果组、898 项断言，打包应用里 60 项检查；论文第二版
（arXiv:2612.25222）已为 3.0 修订并提交，等公告。项目页与下载见上方链接。
