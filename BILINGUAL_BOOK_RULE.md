# RULE TỔNG QUÁT — Xây dựng web học sách song ngữ Anh–Việt (VitePress)

> Tài liệu quy chuẩn dùng chung cho mọi đầu sách tự học song ngữ trong gia đình (Y khoa, Toán học, Vật lý, Tin học, Khoa học…). Khi bắt đầu một cuốn sách mới, chỉ cần đưa tệp PDF gốc kèm file rule này để tái lập toàn bộ kiến trúc và quy trình chuẩn.

---

## 1. Kiến trúc hệ thống (1 URL duy nhất · Chuyển đổi 1 cột / 2 cột linh hoạt)

- **Nền tảng**: VitePress (tĩnh, chạy 100% offline qua `npm run dev` hoặc `npm run preview`, tìm kiếm cục bộ `search: { provider: 'local' }`).
- **Tuyệt đối không dùng i18n tách 2 URL (`/en/`, `/vi/`)**: Mọi dữ liệu Anh–Việt nằm trong cùng một trang qua thẻ `<Parallel>` để giữ nguyên DOM, giữ nguyên chỉ mục tìm kiếm cả 2 ngôn ngữ và chuyển ngôn ngữ **không bị nhảy về đầu trang (Zero Scroll Jump)**.
- **3 chế độ đọc linh hoạt (mặc định: `VI` — 1 cột Tiếng Việt trải rộng)** lưu vào `localStorage`:
  1. **`VI` (Mặc định):** Ẩn cột EN → cột Tiếng Việt giãn rộng 100% khung đọc cho to, thoáng, dễ đọc.
  2. **`EN`:** Ẩn cột VI → cột Tiếng Anh giãn rộng 100% khung đọc để luyện đọc nguyên bản.
  3. **`2 cột` (`both`):** Hiển thị đối chiếu song ngữ 2 cột ngang hàng trên Desktop (mobile tự xếp chồng).
- **Mở đối chiếu tại chỗ ("Chạm đâu dịch đó")**: Khi đang ở chế độ 1 cột (`VI` hoặc `EN`), mỗi khối `<Parallel>` có nút nhỏ tinh tế ở góc trên phải (`+ EN` / `+ VI`) và hỗ trợ **nhấp đúp (`double-click`)** vào khối để mở/đóng riêng bản đối chiếu của đoạn đó ngay bên dưới (chặn kích hoạt nhầm khi bấm link/nút/`<FigRef>`).
- **Neo vị trí cuộn (Zero Scroll Jump)**: Khi chuyển đổi `VI` ↔ `EN` ↔ `2 cột`, composable `useBilingualMode.ts` xác định phần tử neo (`[data-bilingual-block]`, `figure[id]`, `h2[id]`, `h3[id]`) đang ở mép trên khung nhìn (ngay dưới thanh điều hướng), rồi bù độ lệch tọa độ tức thì (`window.scrollBy(..., behavior: 'instant')`) trong `nextTick()` + `requestAnimationFrame`.
- **Ghim cố định thanh điều hướng trên cả Web lẫn App/Mobile (`< 960px`)**:
  - Ghi đè CSS mặc định của VitePress để `.VPNav` luôn là `position: fixed; top: 0` trên mọi kích thước màn hình (kèm `padding-top: env(safe-area-inset-top, 0px)` cho tai thỏ khi cài PWA/App trên điện thoại/iPad).
  - Đẩy `.VPContent`, `.VPLocalNav`, `.VPNavScreen`, `.VPSidebar` xuống đúng `calc(var(--vp-nav-height) + env(safe-area-inset-top, 0px))` để `.VPLocalNav` dính (`sticky`) ngay dưới `.VPNav`, không bị trôi mất thanh điều hướng hay đè lên nội dung khi cài App. Thứ tự lớp trên mobile: thanh chương đáy (`z-45`) < menu `VPNavScreen`/backdrop (`z-55`) < sidebar (`z-60`).
- **Điều hướng song ngữ đồng bộ (Bilingual Navigation)**:
  - Dải chương (`ChapterNav.vue`), Sidebar trái (tên chương & các tiểu mục) và nút `Mục trước / Mục tiếp theo` (`VPDocFooter`) đều chứa đủ nhãn VI và EN (`<span class="nav-bi"><span class="nav-vi">...</span><span class="nav-en">...</span></span>`), tự động hiển thị VI khi ở chế độ `VI`, EN khi ở chế độ `EN`, và song ngữ 2 dòng gọn khi ở chế độ `2 cột`.
- **Nút cài đặt App (`⬇ Cài app` · PWA + `PwaInstall.vue`)**:
  - Đầy đủ `public/manifest.webmanifest` (`display: "standalone"`), bộ icon (`icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png`, `icon-32.png`, `icon.svg`), trang ngoại tuyến `public/offline.html`, Service Worker (`public/sw.js` precache + cache-first cho ảnh/assets, network-first cho trang) và thẻ `<head>` PWA trong `.vitepress/config.mts`.
  - Component `PwaInstall.vue` hiển thị nút nổi gọn **`⬇ Cài app`** ở góc dưới trái (kèm nút `×` ẩn 7 ngày, tự ẩn khi đã cài `standalone`): bấm 1 chạm cài đặt ngay trên Android/Chrome/Edge (`beforeinstallprompt`), mở hộp hướng dẫn 3 bước cho iOS Safari (Chia sẻ → Thêm vào MH chính → Thêm).
  - Tự cập nhật Service Worker: kiểm tra định kỳ mỗi 10 phút + khi mở lại tab (`visibility`/`focus`/`online`), đăng ký với `updateViaCache: 'none'`; trên mobile (`< 960px`) tự áp dụng bản mới ngay (hiện `"Đang cập nhật phiên bản mới..."`), trên desktop hiện toast `"Đã có bản sách mới · Tải lại"` để người đọc bấm tay; chống reload lặp bằng `consumeReloadGuard()` trong `composables/pwaUpdate.mjs` (có test `node _tools/test-pwa-update.mjs`, chạy đầu tiên trong `npm run check`).
  - Khi deploy Vercel (Root Directory = `site/`): `site/vercel.json` đặt `Cache-Control: max-age=0, must-revalidate` + `Service-Worker-Allowed: /` cho `/sw.js` và `Content-Type: application/manifest+json` cho `/manifest.webmanifest`.
- **Bố cục "mạch nào ra mạch đấy"**:
  - **Điều hướng chương (`ChapterNav.vue` + `LanguageToggle.vue`)**: Dải pill liệt kê các chương lớn, cuộn ngang mượt kèm 2 nút mũi tên tròn `‹` / `›` — Desktop: dải ngang trên thanh điều hướng; Mobile/App (`< 960px`): **thanh bar cố định đáy màn hình**, không trôi theo cuộn, nội dung chừa đệm đáy (`.VPDoc { padding-bottom: 88px }`), nút PWA và toast cập nhật nổi lên trên bar. Thanh gạt `VI | EN | 2 cột` đặt gọn ở `nav-bar-content-after`, luôn ghim trên đỉnh màn hình ở cả Desktop lẫn App/Mobile.
  - **Sidebar trái**: Khai báo `sidebar` theo từng đường dẫn chương (`'/ch01/': [...]`, `'/ch02/': [...]`) để **chỉ hiển thị các tiểu mục của chương đang học**, luôn ngắn gọn, dễ tập trung.
  - **Mục lục phải (`outline: [2, 3]`)** + nút **Mục trước / Mục tiếp theo** giữ nguyên của `layout: doc`, mở rộng chiều rộng cột nội dung (`--vp-layout-max-width: 1560px`, `.content-container` rộng `1020px–1280px`) đủ thoáng cho cả chế độ 1 cột rộng lẫn 2 cột song ngữ.
- **Tổ chức thư mục chuẩn**:
  - `index.md` — Trang chủ + bảng lộ trình toàn bộ các chương.
  - `chXX/<slug-tieu-muc>.md` — **1 file duy nhất** cho mỗi tiểu mục (chứa trực tiếp các khối `<Parallel>`, `<ClinicalBox>`, `<figure>`, bảng Markdown).
  - `public/figs/chXX/fig-X-Y.jpg` — Hình vẽ **bản gốc tiếng Anh** tách gọn theo từng chương.
  - `public/figs-vi/chXX/fig-X-Y.jpg` — Thư mục riêng chứa **bản tiếng Việt** đối xứng đúng tên file (mặc định tự nhân bản từ ảnh EN khi chưa Việt hóa; khi chỉnh tay hoặc Việt hóa hàng loạt chỉ cần ghi đè đúng tên file trong thư mục này).
  - `.vitepress/data/figs.json` — Danh mục metadata hình tự động sinh từ các file `.md` (gồm cả đường dẫn EN/VI và trạng thái Việt hóa).
  - `.vitepress/data/fig-catalog.json` & `FIG_CATALOG.csv` — **Danh mục theo dõi ảnh toàn sách** (mở được bằng Excel), tự động so sánh mã băm SHA-256 giữa `figs/` và `figs-vi/` để phân loại trạng thái `pending` (chờ Việt hóa) / `localized` (đã Việt hóa hoặc thay thủ công) / `no-label` (không cần dịch nhãn).

---

## 2. Bộ Component tiêu chuẩn (`.vitepress/theme/components/` & `composables/`)

| Component / Module | Vai trò & Quy chuẩn |
|---|---|
| `useBilingualMode.ts` | Composable quản lý state toàn cục `vi` (mặc định) / `en` / `both`, lưu `localStorage` và thực hiện thuật toán **Zero Scroll Jump** khi chuyển ngôn ngữ. |
| `LanguageToggle.vue` | Nút gạt gọn `VI \| EN \| 2 cột` (trên màn hình rất hẹp `< 480px` rút gọn thành `VI \| EN \| 2C`) đặt tại `nav-bar-content-after`, luôn ghim cố định trên cả Web và App. |
| `ChapterNav.vue` | Dải chọn chương song ngữ (`labelVi` / `labelEn`) có mũi tên `‹` `›`, tự đổi nhãn theo `VI`/`EN`/`2 cột`, tự cuộn chương hiện tại vào tầm nhìn. Desktop: dải ngang trên thanh điều hướng; Mobile/App (`< 960px`): bar cố định đáy màn hình (vuốt ngang `pan-x`). |
| `PwaInstall.vue` | Nút nổi **`⬇ Cài app`** ở góc dưới trái (tương tự *Gray's Anatomy*) kèm nút ẩn 7 ngày, hỗ trợ cài 1 chạm `beforeinstallprompt`, bottom sheet hướng dẫn iOS Safari/trình duyệt khác; tự áp dụng bản cập nhật trên mobile, toast `Tải lại` trên desktop. |
| `pwaUpdate.mjs` (+ `test-pwa-update.mjs`) | Helpers dùng chung cho tự cập nhật PWA (`MOBILE_QUERY`, `isMobileViewport()`, `consumeReloadGuard()` chống reload lặp), không phụ thuộc framework để cả Vue lẫn node test đều import được; test chạy đầu tiên trong `npm run check`. |
| `Parallel.vue` | Khối nội dung Anh (`#en`) – Việt (`#vi`) gắn `data-bilingual-block`; tự ẩn cột không dùng khi ở `VI`/`EN` để mở rộng full-width, hỗ trợ nút `+ EN`/`+ VI` và `double-click` mở đối chiếu ngay bên dưới, và hiển thị 2 cột ngang hàng khi ở `both`. |
| `FigRef.vue` | Nút bấm inline trên tham chiếu hình (`<FigRef figs="2.14">Fig. 2.14</FigRef>`), mở **Lightbox Modal** (`Teleport to="body"`) căn giữa màn hình; hình tự dùng bản `figs-vi/` khi đã Việt hóa (kèm nhãn `Đã Việt hóa`), không còn nút gạt EN \| VI; kèm link nhảy tới hình gốc. |
| `useLocalizedFigs.ts` | Composable tự đổi `<img>` trong mỗi `<figure>` sang bản `figs-vi/` khi `figs.json` báo `localized` (không có UI gạt EN \| VI nào, không cần sửa Markdown). |
| `ClinicalBox.vue` *(hoặc `CalloutBox.vue`)* | Hộp nổi bật cho phần ứng dụng lâm sàng (*In the clinic*, *Clinical cases*, *Plate Pearls*) — với sách Toán/Khoa học có thể dùng cùng kiểu hộp cho **Định lý (Theorem)**, **Chứng minh (Proof)**, **Ví dụ (Example)**, **Ghi chú (Remark)**. |

---

## 3. Quy trình chuyển đổi từ PDF sang Web Song ngữ

### Bước 1: Quét cấu trúc chương & mục lục
- Đọc PDF outline (`doc.getOutline()`) và quét tiêu đề theo cỡ chữ để chốt bản đồ chương → tiểu mục (mỗi trang tiểu mục dài khoảng 5–15 trang sách gốc để đọc vừa tầm).

### Bước 2: Trích xuất chữ không mất dữ liệu (Lossless)
- Trích toàn bộ text kèm tọa độ `(x, y, h)` theo 2 cột (trái/phải) bằng `pdfjs-dist`, **không** lọc bỏ hộp phụ, chú thích hay bảng để đảm bảo không sót hộp *In the clinic* / *Example* / *Table* / *Case*. Đồng thời render trang 1 thành `site/public/figs/cover.jpg` làm ảnh bìa trang chủ (đè lên ảnh bìa mẫu có sẵn trong khung).

### Bước 3: Trích xuất hình vẽ giữ nguyên nhãn gốc (Quan trọng)
- **Không** chỉ tách ảnh raster thô từ PDF (vì sách giáo khoa đặt nhãn chữ, đường chỉ dẫn, mũi tên và nhiều sơ đồ hoàn toàn ở lớp vector).
- **Cách chuẩn**: Render các trang chứa hình bằng `pdfjs-dist` + `@napi-rs/canvas` ở độ phân giải `scale = 2.0`, tạo bảng lưới tọa độ (contact sheets) để kiểm tra và cắt chính xác từng hình vào `public/figs/chXX/fig-X-Y.jpg` (đồng thời tự động nhân bản sang `public/figs-vi/chXX/fig-X-Y.jpg` nếu chưa có bản VI), sau đó kiểm tra lại bằng ảnh tổng hợp (verify sheet) đảm bảo **0 hình bị cắt mất nhãn chữ** và **0 hình dính chữ văn bản ngoài lề**.
- **Quy trình Việt hóa / thay ảnh thủ công sau này**:
  1. Mở `FIG_CATALOG.csv` (Excel) hoặc `.vitepress/data/fig-catalog.json` để lọc các ảnh có `VI_Status = pending`.
  2. Ghi đè ảnh đã Việt hóa (hoặc ảnh thay thế thủ công) vào đúng đường dẫn trong `public/figs-vi/chXX/fig-X-Y.jpg` (giữ nguyên tên file).
  3. Chạy `npm run sync-figs` (hoặc `npm run check`): hệ thống tự phát hiện hash khác ảnh gốc EN, đổi trạng thái sang `localized`, cập nhật cả `figs.json`, `fig-catalog.json` và `FIG_CATALOG.csv` — không phải sửa bất kỳ dòng Markdown nào!

### Bước 4: Dịch chuyên môn & biên soạn 1 file song ngữ
- Nguyên tắc dịch:
  - Giữ **nguyên văn tiếng Anh** sạch ở `<template #en>` (đã nối từ gạch nối xuống dòng, gộp cột đúng mạch).
  - Dịch **chuẩn thuật ngữ chuyên ngành tiếng Việt** ở `<template #vi>`, giữ thuật ngữ tiếng Anh quan trọng trong ngoặc đơn ngay sau từ Việt lần đầu hoặc chỗ then chốt để người học thấm từ vựng chuyên môn.
  - Bảng (Tables): Dùng bảng Markdown song ngữ (tiêu đề cột và thuật ngữ kèm song ngữ) đặt trọn chiều rộng cho dễ đối chiếu.
  - Hình vẽ: Đặt `<figure id="fig-X-Y">` (thêm `data-figs="X.Y X.YA X.YB"` nếu 1 ảnh chứa nhiều hình con), chú thích 2 dòng (`<strong>Fig. X.Y</strong> ...<br><strong>Hình X.Y</strong> ...`).
  - Bọc mọi chữ tham chiếu hình trong bài bằng `<FigRef figs="X.Y">...</FigRef>` ở cả 2 cột.
  - Frontmatter YAML luôn đặt chuỗi trong dấu ngoặc kép `"` nếu có dấu hai chấm `:` (vd: `description: "Chương 1: ..."`).

### Bước 5: Đồng bộ & kiểm tra tự động
- Chạy `npm run check` (gồm 4 bước tự động):
  1. `node _tools/test-pwa-update.mjs` — kiểm tra helpers tự cập nhật PWA (`pwaUpdate.mjs`).
  2. `node _tools/sync-figs.mjs` — quét toàn bộ `ch*/*.md`, cập nhật `.vitepress/data/figs.json`.
  3. `vitepress build` — biên dịch tĩnh toàn trang, phát hiện lỗi Markdown/YAML/Vue.
  4. `node _tools/check-site.mjs` — kiểm tra 100% ảnh tồn tại, 100% mã `<FigRef>` khớp `figs.json`, 100% cặp `<Parallel>` cân bằng `#en`/`#vi`.

---

## 4. Quy chuẩn bổ sung cho Sách Toán & Khoa học có công thức (LaTeX)

**Tuyệt đối ưu tiên render công thức bằng LaTeX thay vì cắt ảnh**, vì công thức LaTeX sắc nét mọi độ phóng đại, tự đổi màu theo Dark/Light mode, copy/tìm kiếm được và dung lượng siêu nhẹ.

### 4.1. Cấu hình VitePress hỗ trợ LaTeX offline
1. Cài gói render toán học trong thư mục `site/`:
   ```powershell
   npm install -D markdown-it-mathjax3
   ```
   *(Hoặc dùng `markdown-it-katex` + CSS KaTeX cài cục bộ nếu muốn render siêu nhanh và hỗ trợ font KaTeX offline).*
2. Bật trong `.vitepress/config.mts`:
   ```ts
   export default defineConfig({
     markdown: {
       math: true
     },
     // ...
   })
   ```
3. Cú pháp viết trong bài song ngữ:
   - Công thức cùng dòng (inline): `$f(x) = \int_a^b g(t)\,dt$`
   - Công thức tách dòng (display): đặt `$$ ... $$` trên dòng riêng.
   - Chú ý ký tự `$` thường (tiền tệ) phải thoát bằng `\$`.

### 4.2. Quy trình trích xuất công thức từ PDF / OCR sang LaTeX
- **Tại sao không dùng raw `pdfjs-dist` text cho công thức?** Vì PDF tách tử số, mẫu số, chỉ số trên/dưới, dấu tích phân thành các ký tự rời theo tọa độ nên trích text thuần sẽ bị vỡ công thức.
- **Quy trình chuẩn cho sách Toán / Vật lý**:
  1. Render từng trang PDF ra ảnh PNG sắc nét (`scale = 2.0`, giống Bước 3 ở trên).
  2. Chuyển trang ảnh sang Markdown + LaTeX bằng một trong hai hướng:
     - **OCR chuyên toán mã nguồn mở (chạy máy cá nhân)**: **Marker** (`marker-pdf`), **MinerU**, **Nougat** (Meta), hoặc **Pix2Tex / RapidLaTeXOCR** (tự nhận diện chính xác cả công thức phức tạp, ma trận, hệ phương trình thành LaTeX chuẩn).
     - **AI Vision trực tiếp đọc trang ảnh**: dùng model AI đọc ảnh trang sách và xuất trực tiếp văn bản + LaTeX sạch theo từng cặp `<Parallel>` Anh–Việt (phù hợp khi vừa trích vừa dịch luôn từng chương).
  3. **Chỉ giữ dạng ảnh** cho hình vẽ hình học, đồ thị hàm số, sơ đồ minh họa; còn **toàn bộ phương trình, định lý, chứng minh, bảng biến thiên dạng ký hiệu** đều để LaTeX thuần.
  4. **Kiểm tra tự động cho sách Toán**: mở rộng `check-site.mjs` để kiểm tra cân bằng dấu `$` / `$$`, kiểm tra lỗi cú pháp `\frac`, `\begin{...}`/`\end{...}` khớp nhau, và xác nhận `vitepress build` biên dịch toán học không lỗi.

### 4.3. Quy ước dịch sách Toán song ngữ
- Giữ **nguyên ký hiệu biến, tập hợp và công thức LaTeX y hệt nhau** ở cả 2 cột `#en` và `#vi`.
- Các khung chuẩn dùng component `CalloutBox.vue` với `badge` phân màu rõ ràng:
  - `Definition · Định nghĩa`
  - `Theorem · Định lý` / `Lemma · Bổ đề` / `Corollary · Hệ quả`
  - `Proof · Chứng minh`
  - `Example · Ví dụ` / `Exercise · Bài tập`
