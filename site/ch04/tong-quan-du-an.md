---
title: "Chapter 4: Building a Research Summarization Engine"
description: "Tổng quan engine tóm tắt nghiên cứu và dựng dự án Python trong VS Code."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tóm tắt đa tài liệu</span><span class=\"nav-en\">Summarizing Across Documents</span></span>"
  link: "/ch03/tom-tat-da-tai-lieu"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chức năng lõi</span><span class=\"nav-en\">Core Functionality</span></span>"
  link: "/ch04/chuc-nang-loi"
---

# <span class="hh-en">Chapter 4: Building a Research Summarization Engine</span> <span class="hh-vi">Chương 4: Xây dựng engine tóm tắt nghiên cứu</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Explaining what a research summarization engine is.
- Organizing core functionality, such as web searching and scraping functions.
- Using prompt engineering for creating web searches and summarizing results.
- Structuring the process into individual LangChain chains.
- Integrating various sub-chains into a comprehensive main chain.
- Applying advanced LCEL features for parallel processing.

</template>
<template #vi>

- Giải thích engine tóm tắt nghiên cứu là gì.
- Tổ chức chức năng lõi như hàm tìm kiếm và cào web.
- Dùng prompt engineering để tạo web search và tóm tắt kết quả.
- Cấu trúc quy trình thành từng chain LangChain riêng lẻ.
- Tích hợp các sub-chain thành một chain chính toàn diện.
- Áp dụng tính năng LCEL nâng cao để xử lý song song.

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

Building on the content summarization techniques from chapter 3, this chapter will guide you through creating a research summarization engine. This LLM application will process user queries, perform web searches, and compile a comprehensive summary of the findings. We'll develop this project step by step, starting with the basics and gradually increasing in complexity. Along the way, you will deepen your knowledge of LangChain as I introduce creating LLM chains with LangChain Expression Language (LCEL).

</template>
<template #vi>

Xây trên các kỹ thuật tóm tắt nội dung ở chương 3, chương này sẽ dẫn bạn tạo một engine tóm tắt nghiên cứu (research summarization engine). Ứng dụng LLM này sẽ xử lý truy vấn người dùng, tìm kiếm web và biên soạn bản tóm tắt toàn diện từ những gì tìm được. Ta sẽ phát triển dự án từng bước, khởi đầu từ căn bản rồi tăng dần độ phức tạp. Dọc đường, bạn sẽ đào sâu hiểu biết về LangChain khi tôi giới thiệu cách tạo chain LLM bằng Ngôn ngữ biểu thức LangChain (LCEL).

</template>
</Parallel>

## <span class="hh-en">4.1 Overview of a research summarization engine</span> <span class="hh-vi">4.1 Tổng quan engine tóm tắt nghiên cứu</span>

<Parallel>
<template #en>

Imagine you're researching various topics, like an NBA player, a tourist destination, or whether to invest in a stock. Manually, you'd perform a web search, sift through results, read related pages, take notes, and compile a summary. A modern approach is to let an LLM handle this work. You could copy text from each web page, paste it into a ChatGPT prompt for summarization, and repeat for multiple pages. Then, combine these summaries into a final prompt for a consolidated summary (see <FigRef figs="4.1">Fig. 4.1</FigRef>).

</template>
<template #vi>

Hãy tưởng tượng bạn đang nghiên cứu đủ thứ chủ đề như một cầu thủ NBA, một điểm du lịch, hay có nên đầu tư vào một cổ phiếu không. Làm tay, bạn sẽ tìm kiếm web, sàng kết quả, đọc các trang liên quan, ghi chú rồi biên soạn bản tóm tắt. Cách hiện đại là để LLM gánh việc này. Bạn có thể chép text từ mỗi trang web, dán vào prompt ChatGPT để tóm tắt, lặp lại cho nhiều trang, rồi gộp các bản tóm tắt vào một prompt cuối lấy bản tóm tắt hợp nhất (xem <FigRef figs="4.1">Hình 4.1</FigRef>).

</template>
</Parallel>

<figure id="fig-4-1" data-figs="4.1">
  <img src="/figs/ch04/fig-4-1.jpg" alt="Fig. 4.1 Semi-automated summarization with LLM" />
  <figcaption><strong>Fig. 4.1</strong> Semi-automated summarization with LLM: You prompt ChatGPT to summarize each web search result and then compile them into a consolidated summary.<br><strong>Hình 4.1</strong> Tóm tắt bán tự động bằng LLM: Bạn ra prompt cho ChatGPT tóm tắt từng kết quả tìm kiếm web rồi biên soạn chúng thành bản tóm tắt hợp nhất.</figcaption>
</figure>

<Parallel>
<template #en>

A more efficient method is to develop a fully automated research summarization engine. This engine can perform web searches, summarize the results, and compile a final report automatically (see <FigRef figs="4.2">Fig. 4.2</FigRef>). It's a valuable tool for handling any research query.

We'll build this engine using LangChain. First, we'll implement web searching and scraping, then set up the OpenAI LLM model for summarization, and finally integrate all components into a Python application. Initially, it will run as an executable and later if you wish, you could expose it as a REST API.

</template>
<template #vi>

Cách hiệu quả hơn là phát triển một engine tóm tắt nghiên cứu hoàn toàn tự động. Engine này có thể tìm kiếm web, tóm tắt kết quả và biên soạn báo cáo cuối tự động (xem <FigRef figs="4.2">Hình 4.2</FigRef>). Đó là công cụ giá trị để xử lý mọi truy vấn nghiên cứu.

Ta sẽ xây engine này bằng LangChain. Trước hết, ta cài đặt tìm kiếm và cào web, rồi thiết lập mô hình LLM OpenAI để tóm tắt, cuối cùng tích hợp mọi thành phần thành một ứng dụng Python. Ban đầu nó sẽ chạy như file thực thi, sau này nếu muốn bạn có thể mở nó thành REST API.

</template>
</Parallel>

<figure id="fig-4-2" data-figs="4.2">
  <img src="/figs/ch04/fig-4-2.jpg" alt="Fig. 4.2 Automated research summarization engine" />
  <figcaption><strong>Fig. 4.2</strong> Automated research summarization engine: Ask a question, and the engine performs a web search, returns URLs, scrapes and summarizes web pages, and compiles a research report for you.<br><strong>Hình 4.2</strong> Engine tóm tắt nghiên cứu tự động: Bạn đặt câu hỏi, engine tìm kiếm web, trả về URL, cào và tóm tắt các trang web rồi biên soạn báo cáo nghiên cứu cho bạn.</figcaption>
</figure>

## <span class="hh-en">4.2 Setting up the project</span> <span class="hh-vi">4.2 Thiết lập dự án</span>

<Parallel>
<template #en>

I am assuming you're using Visual Studio Code with the free Python extension and running on Windows, though you can opt for alternative Python IDEs like PyCharm. If you're new to Visual Studio Code, get it set up by following the sidebar instructions.

</template>
<template #vi>

Tôi giả định bạn dùng Visual Studio Code kèm extension Python miễn phí và chạy trên Windows, dù bạn có thể chọn IDE Python khác như PyCharm. Nếu mới dùng Visual Studio Code, hãy cài đặt nó theo hướng dẫn trong hộp bên.

</template>
</Parallel>

<CalloutBox type="note" badge="Installing Visual Studio Code and the Python extension · Cài VS Code và extension Python">

<Parallel compact>
<template #en>

Download and install the appropriate version of Visual Studio Code for your OS from the official website:

https://code.visualstudio.com/download

Once installed, open Visual Studio Code, and click the Extensions icon on the left-hand menu. Then, search for Python, select the Python extension (from Microsoft), and click install.

</template>
<template #vi>

Hãy tải và cài đúng phiên bản Visual Studio Code cho hệ điều hành của bạn từ website chính thức:

https://code.visualstudio.com/download

Cài xong, hãy mở Visual Studio Code rồi bấm biểu tượng Extensions ở menu trái. Sau đó tìm Python, chọn extension Python (của Microsoft) rồi bấm Install.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-4-3" data-figs="4.3">
  <img src="/figs/ch04/fig-4-3.jpg" alt="Fig. 4.3 Extensions marketplace panel" />
  <figcaption><strong>Fig. 4.3</strong> Screenshot of the Extensions marketplace panel: 1) Select the Extensions menu; 2) enter python in the search box; 3) Select Python (from Microsoft) and click Install.<br><strong>Hình 4.3</strong> Ảnh chụp panel Extensions marketplace: 1) Chọn menu Extensions; 2) gõ python vào ô tìm kiếm; 3) Chọn Python (của Microsoft) rồi bấm Install.</figcaption>
</figure>

<Parallel>
<template #en>

I'll briefly guide you through setting up a Python project in Visual Studio Code, creating a virtual environment, activating it, and installing necessary packages.

Using your file explorer or shell, create an empty folder named ch04 in your source code area. For example:

```powershell
C:\Github\building-llm-applications\ch04
```

Open Visual Studio Code, then choose File > Open Folder, navigate to the ch04 folder, and click Select Folder.

Open a terminal within Visual Studio Code by selecting Terminal > New Terminal.

The terminal should display the path to the folder you just created. On Windows, you'll see something like this:

```powershell
PS C:\Github\building-llm-applications\ch04>
```

If you've just installed Visual Studio Code or you're new to it, enable the terminal by running this command (you only need to do it once):

```powershell
PS C:\Github\building-llm-applications\ch04> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Within this terminal, as usual, create a virtual environment, activate it, and install the required Python packages (I'm omitting the full path to ch04 for convenience):

```powershell
... ch04> python -m venv env_ch04
... ch04> .\env_ch04\Scripts\activate
```

If you activate the virtual environment in PowerShell using activate.ps1, you may see a prompt asking: "Do you want to run software from this untrusted publisher?" Respond by typing A (Always run) to proceed.

If you have cloned this repository from GitHub, you can install the required packages with pip install -r requirements.txt, otherwise:

```powershell
(env_ch04) ... ch04> pip install langchain langchain_openai langchain_community
```

Once the required packages are installed, I recommend creating a custom Run configuration to ensure you're running and debugging your code within the env_ch04 virtual environment you just set up.

To create the configuration:

1. In the top menu, go to Run > Open Configurations.
2. This will open the launch.json file in the editor.
3. Replace or add the following configuration:

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Python Debugger: Current File",
            "type": "debugpy",
            "request": "launch",
            "program": "${file}",
            "console": "integratedTerminal",
            "python": "${workspaceFolder}/env_ch04/Scripts/python.exe"
        }
    ]
}
```

</template>
<template #vi>

Tôi sẽ hướng dẫn vắn tắt cách dựng một dự án Python trong Visual Studio Code, tạo môi trường ảo, kích hoạt nó và cài các gói cần thiết.

Dùng trình quản lý file hay shell, hãy tạo một thư mục rỗng tên ch04 trong khu vực mã nguồn của bạn. Ví dụ:

```powershell
C:\Github\building-llm-applications\ch04
```

Hãy mở Visual Studio Code, rồi chọn File > Open Folder, tìm tới thư mục ch04 rồi bấm Select Folder.

Hãy mở terminal trong Visual Studio Code bằng cách chọn Terminal > New Terminal.

Terminal sẽ hiển thị đường dẫn tới thư mục bạn vừa tạo. Trên Windows, bạn sẽ thấy dạng như sau:

```powershell
PS C:\Github\building-llm-applications\ch04>
```

Nếu bạn vừa cài Visual Studio Code hay còn mới với nó, hãy bật terminal bằng cách chạy lệnh này (bạn chỉ cần làm một lần):

```powershell
PS C:\Github\building-llm-applications\ch04> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Trong terminal này, như thường lệ, hãy tạo môi trường ảo, kích hoạt nó và cài các gói Python cần thiết (tôi lược bớt đường dẫn đầy đủ tới ch04 cho gọn):

```powershell
... ch04> python -m venv env_ch04
... ch04> .\env_ch04\Scripts\activate
```

Nếu bạn kích hoạt môi trường ảo trong PowerShell bằng activate.ps1, bạn có thể thấy câu hỏi: "Do you want to run software from this untrusted publisher?" (Bạn có muốn chạy phần mềm từ nhà phát hành không đáng tin này không?) Hãy gõ A (Always run — luôn chạy) để tiếp tục.

Nếu bạn đã clone repository này từ GitHub, bạn có thể cài các gói cần thiết bằng pip install -r requirements.txt, nếu không thì:

```powershell
(env_ch04) ... ch04> pip install langchain langchain_openai langchain_community
```

Cài xong các gói cần thiết, tôi khuyên bạn tạo một cấu hình Run tùy chỉnh để chắc rằng mình chạy và gỡ lỗi code trong đúng môi trường ảo env_ch04 vừa dựng.

Để tạo cấu hình:

1. Trên menu đỉnh, vào Run > Open Configurations.
2. File launch.json sẽ mở ra trong trình soạn thảo.
3. Hãy thay thế hoặc thêm cấu hình sau:

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Python Debugger: Current File",
            "type": "debugpy",
            "request": "launch",
            "program": "${file}",
            "console": "integratedTerminal",
            "python": "${workspaceFolder}/env_ch04/Scripts/python.exe"
        }
    ]
}
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

If you're using macOS or Linux, replace the path in the "python" field with:

```text
"${workspaceFolder}/env_ch04/bin/python"
```

This custom Run configuration ensures your code runs with the correct interpreter and environment. You'll use it later for debugging. With everything in place, you're now ready to start coding!

</template>
<template #vi>

Nếu bạn dùng macOS hay Linux, hãy thay đường dẫn trong trường "python" bằng:

```text
"${workspaceFolder}/env_ch04/bin/python"
```

Cấu hình Run tùy chỉnh này đảm bảo code của bạn chạy đúng trình thông dịch và môi trường. Bạn sẽ còn dùng nó để gỡ lỗi sau này. Mọi thứ đã vào vị trí, giờ bạn sẵn sàng bắt đầu code!

</template>
</Parallel>

</CalloutBox>
