# KHUNG CHUNG — Web học sách song ngữ Anh–Việt (VitePress)

Khung tái sử dụng cho mọi đầu sách. Dự án mới chỉ cần **copy 1 file PDF + dán 1 prompt cho AI**.

> Khung này đã dựng thành công nhiều cuốn sách và chạy ổn định — AI chỉ việc
> làm theo y nguyên, không cần mày mò thiết kế lại.

## Quy trình 3 bước cho sách mới

### Bước 1 — Tạo thư mục dự án (30 giây)

Mở PowerShell tại thư mục **cha** của `_TEMPLATE`, chạy:

```powershell
.\_TEMPLATE\NEW-BOOK.ps1 -DestDir "D:\AI Books\Ten-Sach-Moi" -BookSlug "ten-sach-moi"
```

Script sẽ copy toàn bộ khung và đổi các file `*.TEMPLATE.*` thành file thật
(bản gốc TEMPLATE được giữ lại trong `_work/_template-ref/` để đối chiếu).

### Bước 2 — Copy PDF vào (10 giây)

Copy file PDF gốc của sách vào `source-pdf/` trong dự án mới. Chỉ giữ **1 file** `*.pdf`.

### Bước 3 — Bảo AI làm (dán prompt)

Mở thư mục dự án mới bằng AI coding (Muse / Muse Code / Cursor...),
copy **toàn bộ nội dung file `PROMPT-CHO-AI.md`** dán cho AI. AI sẽ tự:

1. Cài dependencies (`site/`, `_tools/`).
2. Quét PDF → chốt bản đồ chương → trích text + hình.
3. Điền mọi `{{PLACEHOLDER}}` (tên sách, sidebar, chapters, trang chủ, PWA).
4. Dịch + biên soạn từng chương theo `MAU-TRANG-SACH.md`.
5. Chạy `npm run check` đến khi xanh 100% rồi `npm run dev` để bạn đọc thử.

## Có gì trong khung này

| Nhóm | File | Ghi chú |
|---|---|---|
| Quy chuẩn | `BILINGUAL_BOOK_RULE.md` | Rule tổng quát, dùng chung mọi sách |
| Khung web | `site/.vitepress/theme/` | 8 components + 3 composables, copy nguyên, không sửa |
| Khung web | `site/.vitepress/config.TEMPLATE.mts` | AI điền tên sách + sidebar |
| Khung web | `site/.vitepress/data/chapters.TEMPLATE.json` | AI nhân mẫu cho mọi chương |
| Khung web | `site/index.TEMPLATE.md` | Hero + roadmap mẫu |
| Trang mẫu | `MAU-TRANG-SACH.md` | AI bắt chước cho mọi tiểu mục |
| PWA | `site/public/` | manifest/sw/offline TEMPLATE + icons mẫu + bìa mẫu (`figs/cover.jpg`, extract-text sẽ đè bằng trang 1 PDF) |
| Tools | `_tools/*.mjs` | Tự tìm PDF trong `source-pdf/`, không gắn cứng tên sách |
| Bản đồ chương | `_work/book-map.TEMPLATE.json` | AI điền sau khi quét PDF |
| Prompt | `PROMPT-CHO-AI.md` | Dán cho AI là chạy |

## Sau khi sách xong — Việt hóa hình hàng loạt

1. Mở `FIG_CATALOG.csv` bằng Excel, lọc `VI_Status = pending`.
2. Ghi đè ảnh đã Việt hóa vào đúng tên file trong `site/public/figs-vi/chXX/`.
3. Chạy `npm run sync-figs` — trạng thái tự đổi sang `localized`, không sửa Markdown.
