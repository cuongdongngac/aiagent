---
title: "Appendix D: Installing SQLite on Windows"
description: "Cài SQLite trên Windows cho các ví dụ trong sách."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cách chọn mô hình</span><span class=\"nav-en\">How to Choose a Model</span></span>"
  link: "/ch17/chon-mo-hinh"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lợi ích LLM mở</span><span class=\"nav-en\">Benefits of Open-Source LLMs</span></span>"
  link: "/ch19/loi-ich-llm-mo"
---

# <span class="hh-en">Appendix D. Installing SQLite on Windows</span> <span class="hh-vi">Phụ lục D. Cài SQLite trên Windows</span>

<Parallel>
<template #en>

SQLite does not require a full installation. Simply unzip the package, place it in a folder, and add the folder to your system's Path environment variable. Follow these steps for Windows setup. For other operating systems, refer to the SQLite documentation.

1. **Download SQLite:** Go to the SQLite download page: `https://www.sqlite.org/download.html`. Download the latest zipped tools package, e.g., sqlite-tools-win-x64-3460100.zip.
2. **Extract Files:** Unzip the downloaded file to a folder, for instance, C:\sqlite. After unzipping, you should see the files, including the SQLite executable, in C:\sqlite\sqlite-tools-win-x64-3460100.
3. **Add SQLite to the System Path:** Open the Start menu, go to Control Panel, and search for "edit system environment variables." In System Properties, click the Environment Variables button. In the System variables section, select Path and click Edit. Add C:\sqlite\sqlite-tools-win-x64-3460100 at the end of the list, then click OK to close all dialog boxes.
4. **Verify Installation:** Open a new command shell and type sqlite3. If everything is set up correctly, you'll enter the SQLite prompt where you can start creating and managing databases.

With SQLite installed and configured, you can now create the database for the examples in Chapter 9.

</template>
<template #vi>

SQLite không cần cài đặt đầy đủ. Chỉ cần giải nén gói, đặt vào một thư mục và thêm thư mục vào biến môi trường Path của hệ thống. Hãy làm theo các bước sau để dựng trên Windows. Với hệ điều hành khác, hãy tham khảo tài liệu SQLite.

1. **Tải SQLite (Download SQLite):** Vào trang tải SQLite: `https://www.sqlite.org/download.html`. Hãy tải gói tools nén mới nhất, ví dụ sqlite-tools-win-x64-3460100.zip.
2. **Giải nén file (Extract Files):** Giải nén file đã tải vào một thư mục, ví dụ C:\sqlite. Sau khi giải nén, bạn sẽ thấy các file, gồm cả file chạy SQLite, trong C:\sqlite\sqlite-tools-win-x64-3460100.
3. **Thêm SQLite vào System Path:** Mở Start menu, vào Control Panel và tìm "edit system environment variables". Trong System Properties, bấm nút Environment Variables. Trong mục System variables, chọn Path và bấm Edit. Thêm C:\sqlite\sqlite-tools-win-x64-3460100 vào cuối danh sách rồi bấm OK để đóng mọi hộp thoại.
4. **Kiểm tra cài đặt (Verify Installation):** Mở một command shell mới và gõ sqlite3. Nếu mọi thứ dựng đúng, bạn sẽ vào prompt SQLite để bắt đầu tạo và quản lý CSDL.

Khi SQLite đã cài và cấu hình, giờ bạn có thể tạo CSDL cho các ví dụ ở chương 9.

</template>
</Parallel>
