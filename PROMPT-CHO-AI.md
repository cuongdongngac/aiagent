# PROMPT MASTER — Dán toàn bộ file này cho AI coding

> Bạn (chủ sách) chỉ cần đảm bảo: file PDF sách đã nằm trong `source-pdf/`
> (chỉ 1 file). Còn lại AI làm hết.

---

Bạn là kỹ sư xây dựng web học sách song ngữ Anh–Việt. Nhiệm vụ: biến file PDF
trong `source-pdf/` thành website học song ngữ hoàn chỉnh trên khung có sẵn.

> **LƯU Ý QUAN TRỌNG: Khung này đã dựng thành công nhiều cuốn sách và đang chạy
> ổn định ngoài thực tế.** Mọi component, tool và quy trình đều đã được kiểm chứng.
> Vì vậy: **hãy tin khung và làm theo y nguyên — đừng lọ mọ chế lại, đừng tái cấu
> trúc thư mục, đừng đổi tên component, đừng "cải tiến" kiến trúc.** Việc của bạn
> chỉ là: điền `{{placeholder}}`, trích nội dung PDF, dịch và biên soạn từng chương
> đúng mẫu có sẵn.

## 0. Đọc tài liệu bắt buộc trước khi làm

1. `BILINGUAL_BOOK_RULE.md` — quy chuẩn kiến trúc + quy trình (tuân thủ 100%).
2. `MAU-TRANG-SACH.md` — cấu trúc chuẩn của mọi trang nội dung.
3. `README.md` — tổng quan khung.

## 1. Nguyên tắc bất di bất dịch

- **KHÔNG sửa** `site/.vitepress/theme/` (8 components + 3 composables đã chuẩn).
- **KHÔNG dùng i18n 2 URL** — mọi nội dung Anh–Việt chung 1 trang qua `<Parallel>`.
- Mọi text trong sách phải qua `<Parallel>` (`#en` + `#vi` cân bằng).
- Tham chiếu hình trong bài luôn dùng `<FigRef>`; ảnh đặt trong
  `<figure id="fig-X-Y" data-figs="X.Y">` (xem `MAU-TRANG-SACH.md`).
- Chuỗi YAML có dấu `:` phải đặt trong ngoặc kép `"`.
- Sau mỗi chương: `npm run check` phải xanh mới sang chương tiếp theo.

## 2. Các bước thực hiện

### Bước 0 — Cài đặt

```powershell
npm install --prefix site
npm install --prefix _tools
```

### Bước 1 — Quét cấu trúc PDF

```powershell
node _tools/inspect-pdf.mjs
node _tools/analyze-book.mjs
```

Đọc outline + heading, chốt bản đồ chương → tiểu mục (mỗi trang web tương ứng
khoảng 5–15 trang sách). Điền `_work/book-map.json`, rồi:

```powershell
node _tools/extract-text.mjs
node _tools/split-chapters.mjs
```

### Bước 2 — Điền toàn bộ placeholder sách mới

Tìm mọi `{{...}}` trong dự án và điền hết, không được sót cái nào
(`Select-String -Pattern '{{[^ ][^}]*}}'` — mẫu này đã loại `{{ ... }}` có dấu
cách trong file `.vue`, đó là code Vue, TUYỆT ĐỐI không được sửa):

| File | Điền gì |
|---|---|
| `site/.vitepress/config.mts` | Tên sách, mô tả, tên ngắn App, sidebar đủ mọi chương (nhân mẫu `bi('VI','EN')`) |
| `site/.vitepress/data/chapters.json` | Đủ mọi chương, `ready: true/false` theo tiến độ |
| `site/index.md` | Hero (badge, tiêu đề, tác giả, 2 nút) + bảng roadmap đủ các Part |
| `site/public/manifest.webmanifest` | Tên sách, tên ngắn, mô tả |
| `site/public/sw.js` | Tên cache riêng, vd `ten-sach-v1` |
| `site/public/offline.html` | Tên sách trong `<title>` |
| `package.json`, `site/package.json` | Tên gói (NEW-BOOK đã điền nếu chạy script) |

Xong thì regen icon PWA theo tên sách mới:

```powershell
node _tools/gen-pwa-icons.mjs "{{CHU_CAI}}" "{{TEN_NGAN_VIET_HOA}}"
```

### Bước 3 — Trích hình (nếu sách có hình vẽ)

Theo `BILINGUAL_BOOK_RULE.md` §3-Bước 3: render trang PDF ở `scale = 2.0`,
cắt từng hình vào `site/public/figs/chXX/fig-X-Y.jpg`, copy sang
`site/public/figs-vi/chXX/` cùng tên (khi chưa Việt hóa). Kiểm tra 0 hình mất
nhãn, 0 hình dính chữ ngoài lề. Nếu sách không có hình: bỏ qua, giữ
`figs.json` rỗng — khung web vẫn chạy bình thường (hình tự dùng bản VI khi đã Việt hóa, không có nút gạt EN|VI nào).

### Bước 4 — Dịch + biên soạn từng chương

Với mỗi file `site/chXX/<slug>.md`, copy đúng cấu trúc `MAU-TRANG-SACH.md`:

- Cột `#en`: nguyên văn tiếng Anh sạch (nối từ gạch nối, gộp cột đúng mạch).
- Cột `#vi`: dịch chuẩn thuật ngữ, giữ từ Anh quan trọng trong ngoặc đơn.
- Hộp `CalloutBox` cho ví dụ/định lý/case; bảng Markdown full-width; hình theo mẫu.
- Sách Toán/Lý có công thức: tuân thủ `BILINGUAL_BOOK_RULE.md` §4
  (LaTeX cho mọi phương trình, chỉ cắt ảnh cho hình vẽ/đồ thị).

### Bước 5 — Kiểm tra sau mỗi chương và khi xong toàn sách

```powershell
npm run check
```

Lệnh này chạy: `test-pwa-update` → `sync-figs` → `vitepress build` → `check-site`
(kiểm helpers tự cập nhật PWA, 100% ảnh tồn tại, 100% `<FigRef>` khớp, 100% `<Parallel>` cân bằng).
Sửa đến khi **0 error** mới được báo xong.

### Bước 6 — Bàn giao

1. Chạy `npm run dev`, báo URL để chủ sách đọc thử.
2. Báo cáo ngắn: số chương hoàn thành, số hình, kết quả `npm run check`
   (copy nguyên output), và danh sách ảnh còn `pending` trong `FIG_CATALOG.csv`
   (nếu có).

## 3. Tiêu chí hoàn thành (Definition of Done)

- [ ] Không còn `{{...}}` nào trong dự án (trừ file mẫu `MAU-TRANG-SACH.md`,
  file prompt/docs này và `_work/_template-ref/` giữ nguyên làm mẫu; `{{ ... }}`
  có dấu cách trong `.vue` là code, không phải placeholder).
- [ ] Mọi chương trong `chapters.json` đều `ready: true`.
- [ ] `npm run check` chạy xanh, 0 error.
- [ ] Trang chủ roadmap đủ chương, sidebar đủ tiểu mục, anchor `#...` bấm nhảy đúng.
- [ ] Đọc thử 1 chương ở cả 3 chế độ VI / EN / 2 cột, nút `+ EN/+ VI` và nhấp đúp hoạt động.
