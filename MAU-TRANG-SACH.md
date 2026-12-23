# MẪU TRANG SÁCH — AI copy cấu trúc này cho mọi tiểu mục

> File tham khảo, KHÔNG đưa vào `site/` để build. Mọi trang nội dung (`site/chXX/<slug>.md`)
> tuân thủ đúng cấu trúc dưới đây. Dòng `---` đầu tiên trở xuống là nội dung mẫu
> của 1 trang (gồm frontmatter).

---

```markdown
---
title: "Chapter 1: {{Ten chuong tieng Anh}}"
description: "{{Mo ta ngan tieng Viet co dau hai cham : thi nho dat trong ngoac kep}}"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">{{Ten muc truoc VI}}</span><span class=\"nav-en\">{{Previous EN}}</span></span>"
  link: "/ch00/{{slug-truoc}}"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">{{Ten muc sau VI}}</span><span class=\"nav-en\">{{Next EN}}</span></span>"
  link: "/ch02/{{slug-sau}}"
---

# Chapter 1: {{Ten chuong tieng Anh}}

<p class="chapter-subtitle-vi">{{Ten chuong tieng Viet}}</p>

<CalloutBox type="takeaway" badge="Epigraph · Câu chốt đầu chương">
<Parallel compact>
<template #en>

> "{{Mot cau trich mo dau chuong bang tieng Anh.}}"

</template>
<template #vi>

> "{{Ban dich tieng Viet cua cau trich.}}"

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

{{Doan van tieng Anh nguyen van, da noi tu gach noi xuong dong.}} Key terms stay in
**bold**, and references to figures always use
<FigRef figs="1.1">Fig. 1.1</FigRef> in both columns.

</template>
<template #vi>

{{Ban dich tieng Viet, giu thuat ngu tieng Anh quan trong trong ngoac don (term).}}
Tham chieu hinh luon dung <FigRef figs="1.1">Hình 1.1</FigRef> o ca 2 cot.

</template>
</Parallel>

<figure id="fig-1-1" data-figs="1.1">
  <img src="/figs/ch01/fig-1-1.jpg" alt="Fig. 1.1 {{mo ta ngan}}" />
  <figcaption><strong>Fig. 1.1</strong> {{Caption tieng Anh}}.<br><strong>Hình 1.1</strong> {{Chu thich tieng Viet}}.</figcaption>
</figure>

## {{Section heading in English}}

<Parallel>
<template #en>

Tables span full width for easy comparison:

| {{Column A}} | {{Column B}} |
|---|---|
| {{cell}} | {{cell}} |

Math renders with LaTeX, identical in both columns: inline $f(x) = \int_a^b g(t)\,dt$
and display:

$$E = mc^2$$

</template>
<template #vi>

Bảng đặt trọn chiều rộng để dễ đối chiếu:

| {{Cột A}} | {{Cột B}} |
|---|---|
| {{ô}} | {{ô}} |

Công thức LaTeX giống hệt ở cả 2 cột: cùng dòng $f(x) = \int_a^b g(t)\,dt$
và tách dòng:

$$E = mc^2$$

</template>
</Parallel>

<CalloutBox type="example" badge="Example · Ví dụ">

<Parallel compact>
<template #en>

{{Worked example content in English.}}

</template>
<template #vi>

{{Noi dung vi du minh hoa bang tieng Viet.}}

</template>
</Parallel>

</CalloutBox>

## Chapter Summary

<Parallel>
<template #en>

- {{Takeaway 1 in English.}}
- {{Takeaway 2 in English.}}

</template>
<template #vi>

- {{Dieu can nho 1 bang tieng Viet.}}
- {{Dieu can nho 2 bang tieng Viet.}}

</template>
</Parallel>
```

## Ghi chú bắt buộc khi AI viết trang

1. `prev`/`next` trong frontmatter: chương đầu bỏ `prev`, chương cuối bỏ `next`.
2. `figure id` dùng gạch nối (`fig-1-1`), `data-figs`/`FigRef figs` dùng chấm (`1.1`).
3. Ảnh EN ở `site/public/figs/chXX/fig-1-1.jpg`, bản VI đối xứng ở
   `site/public/figs-vi/chXX/fig-1-1.jpg` (chưa Việt hóa thì copy y ảnh EN sang).
4. `CalloutBox type`: `takeaway` | `example` | `note` | `warning` (sách Toán thêm
   `definition` | `theorem` | `proof` theo `BILINGUAL_BOOK_RULE.md` §4.3).
5. Không dùng URL `/en/`, `/vi/` riêng — mọi thứ nằm chung 1 trang.
6. Xong mỗi trang: chạy `npm run check` ở thư mục gốc.
