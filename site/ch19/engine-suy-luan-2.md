---
title: "E.4 Local inference engines (2)"
description: "llamafile, LM Studio, LocalAI, GPT4All, Transformers và engine tóm tắt."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Engine suy luận (1)</span><span class=\"nav-en\">Local Inference Engines (1)</span></span>"
  link: "/ch19/engine-suy-luan-1"
---

# <span class="hh-en">E.4.4 llamafile</span> <span class="hh-vi">E.4.4 llamafile</span>

<Parallel>
<template #en>

One of the simplest ways to run an LLM locally is with llamafile. According to its GitHub description, llamafile allows you to "distribute and run an LLM with a single file." This executable combines the quantized weights of an LLM in GGUF format with the llama.cpp C++ executable, packaged using Cosmopolitan-Libc. Cosmopolitan-Libc, described as "making C a build-once, run-anywhere language," enables the llamafile to run on macOS, Linux, and Windows (with a .exe extension) without requiring any installation. This approach sets an incredibly low barrier for experimenting with local LLMs.

The llamafile GitHub page offers a variety of prebuilt LLMs, including recent versions of LLaMA, Gemma, and Phi.

</template>
<template #vi>

Một trong các cách đơn giản nhất để chạy một LLM cục bộ là dùng llamafile. Theo mô tả GitHub, llamafile cho phép bạn "phân phối và chạy một LLM bằng một file duy nhất". File chạy này kết hợp trọng số lượng tử của một LLM ở định dạng GGUF với file chạy C++ llama.cpp, đóng gói bằng Cosmopolitan-Libc. Cosmopolitan-Libc — được mô tả là "biến C thành ngôn ngữ build một lần, chạy mọi nơi" — giúp llamafile chạy trên macOS, Linux và Windows (với đuôi .exe) mà không cần cài đặt. Cách này hạ rào cản thử nghiệm LLM cục bộ xuống cực thấp.

Trang GitHub llamafile có nhiều LLM dựng sẵn, gồm các bản LLaMA, Gemma và Phi gần đây.

</template>
</Parallel>

### <span class="hh-en">Server mode</span> <span class="hh-vi">Chế độ server</span>

<Parallel>
<template #en>

Running an LLM with llamafile is straightforward. Follow these steps (refer to the GitHub project for detailed instructions):

1. **Download a llamafile:** Obtain a prebuilt file, such as mistral-7b-instruct-v0.2.Q5_K_M.llamafile, from the GitHub project page (`https://github.com/Mozilla-Ocho/llamafile`).
2. **Place the File in a Folder:** Copy the llamafile to a directory on your system.
3. **Set Permissions:** On macOS or Linux: Grant execute permissions using:

</template>
<template #vi>

Chạy một LLM bằng llamafile khá thẳng thừng. Hãy làm theo các bước (tham khảo project GitHub để biết hướng dẫn chi tiết):

1. **Tải một llamafile (Download a llamafile):** Lấy một file dựng sẵn như mistral-7b-instruct-v0.2.Q5_K_M.llamafile từ trang project GitHub (`https://github.com/Mozilla-Ocho/llamafile`).
2. **Đặt file vào một thư mục (Place the File in a Folder):** Chép llamafile vào một thư mục trên hệ thống.
3. **Đặt quyền (Set Permissions):** Trên macOS hay Linux: hãy cấp quyền chạy bằng:

</template>
</Parallel>

```console
chmod +x mistral-7b-instruct-v0.2.Q5_K_M.llamafile
```

<Parallel>
<template #en>

On Windows: Rename the file to include the .exe extension:

</template>
<template #vi>

Trên Windows: hãy đổi tên file để gồm đuôi .exe:

</template>
</Parallel>

```text
mistral-7b-instruct-v0.2.Q5_K_M.llamafile.exe
```

<Parallel>
<template #en>

4. **Run the File:** Launch the llamafile. For example, on Windows:

</template>
<template #vi>

4. **Chạy file (Run the File):** Hãy khởi động llamafile. Ví dụ, trên Windows:

</template>
</Parallel>

```console
c:\temp>mistral-7b-instruct-v0.2.Q5_K_M.llamafile.exe -ngl 9999
```

<Parallel>
<template #en>

The llamafile will start a web server at `http://127.0.0.1:8080` and open a browser pointing to a chat web interface at the same address. You can begin interacting with the LLM immediately, as shown in <FigRef figs="E.3">Figure E.3</FigRef>.

</template>
<template #vi>

llamafile sẽ khởi động một web server ở `http://127.0.0.1:8080` và mở một trình duyệt trỏ tới giao diện chat web ở cùng địa chỉ. Bạn có thể bắt đầu tương tác với LLM ngay như trong <FigRef figs="E.3">hình E.3</FigRef>.

</template>
</Parallel>

<figure id="fig-E-3" data-figs="E.3">
  <img src="/figs/ch19/fig-E-3.jpg" alt="Fig. E.3 llamafile chat web UI" />
  <figcaption><strong>Fig. E.3</strong> llamafile chat web UI pointing to the local web server communicating with the local open-source LLM<br><strong>Hình E.3</strong> Giao diện chat web llamafile trỏ tới web server cục bộ đang giao tiếp với LLM mở cục bộ</figcaption>
</figure>

<Parallel>
<template #en>

For example you can enter the same prompt you entered into Ollama previously:

</template>
<template #vi>

Ví dụ bạn có thể nhập cùng prompt đã nhập vào Ollama trước:

</template>
</Parallel>

```text
>>> How many Greek temples are in Paestum?
```

### <span class="hh-en">OpenAI API compatible endpoints</span> <span class="hh-vi">Endpoint tương thích OpenAI API</span>

<Parallel>
<template #en>

The web server also includes an OpenAI API-compatible /chat/completions endpoint. Use the examples from section E.3.3 for curl, Python, or LangChain, ensuring you set the port to 8080.

::: info TIP
To learn more about llamafile, a project by Justine Tunney in collaboration with Mozilla, visit the GitHub page. For additional insights, check out Justine's blog post "Bash One-Liners for LLMs" (`https://justine.lol/oneliners/`).
:::

</template>
<template #vi>

Web server cũng kèm một endpoint /chat/completions tương thích OpenAI API. Hãy dùng các ví dụ từ mục E.3.3 cho curl, Python hay LangChain, bảo đảm bạn đặt cổng là 8080.

::: info MẸO
Muốn tìm hiểu thêm về llamafile — một project của Justine Tunney hợp tác với Mozilla — hãy ghé trang GitHub. Muốn thêm insight, hãy xem bài blog của Justine "Bash One-Liners for LLMs" (`https://justine.lol/oneliners/`).
:::

</template>
</Parallel>

## <span class="hh-en">E.4.5 LM Studio</span> <span class="hh-vi">E.4.5 LM Studio</span>

<Parallel>
<template #en>

LM Studio is a user-focused local inference engine and a direct competitor to GPT4All. Executables for macOS, Windows, and Linux can be downloaded from the LM Studio website (`https://lmstudio.ai`). Once launched, LM Studio provides a seamless experience for searching, selecting, and downloading GGUF models, thanks to its integration with Hugging Face. <FigRef figs="E.4">Figure E.4</FigRef> shows the model search interface.

</template>
<template #vi>

LM Studio là một engine suy luận cục bộ hướng người dùng và là đối thủ trực tiếp của GPT4All. Các file chạy cho macOS, Windows và Linux tải được từ trang LM Studio (`https://lmstudio.ai`). Khi đã khởi động, LM Studio cho trải nghiệm liền mạch để tìm, chọn và tải các mô hình GGUF nhờ tích hợp với Hugging Face. <FigRef figs="E.4">Hình E.4</FigRef> cho thấy giao diện tìm mô hình.

</template>
</Parallel>

<figure id="fig-E-4" data-figs="E.4">
  <img src="/figs/ch19/fig-E-4.jpg" alt="Fig. E.4 LM Studio GGUF search screen" />
  <figcaption><strong>Fig. E.4</strong> GGUF Search Screen: 1) search for a model using the search box (in our case, Mistral), 2) select a model variant from the left panel, and download a specific quantized version from the right panel by clicking the "Download" button (not shown in the screenshot). After downloading a model, you can either chat directly through the chat screen or activate the backend server for programmatic interaction.<br><strong>Hình E.4</strong> Màn hình tìm GGUF: 1) tìm một mô hình bằng ô tìm kiếm (trong trường hợp ta là Mistral), 2) chọn một biến thể mô hình từ panel trái, và tải một bản lượng tử cụ thể từ panel phải bằng cách bấm nút "Download" (không hiện trong ảnh chụp). Sau khi tải một mô hình, bạn có thể chat thẳng qua màn hình chat hay bật server backend để tương tác bằng code.</figcaption>
</figure>

<Parallel>
<template #en>

In the figure above, you can select a model by entering its name in the search box, choosing a variant from the left panel, and then selecting a specific quantized version (in our case we select a 2-bit quantization, which has very low fidelity) from the right panel by clicking the Download button.

Once downloaded, you can either interact with the model directly through the chat screen or activate the backend server for programmatic communication.

</template>
<template #vi>

Trong hình trên, bạn có thể chọn một mô hình bằng cách nhập tên nó vào ô tìm kiếm, chọn một biến thể từ panel trái, rồi chọn một bản lượng tử cụ thể (trong trường hợp ta chọn lượng tử hóa 2-bit vốn có độ trung thực rất thấp) từ panel phải bằng cách bấm nút Download.

Khi đã tải, bạn có thể tương tác thẳng với mô hình qua màn hình chat hay bật server backend để giao tiếp bằng code.

</template>
</Parallel>

### <span class="hh-en">Chat screen</span> <span class="hh-vi">Màn hình chat</span>

<Parallel>
<template #en>

To send interactive prompts, open the Chat menu on the left bar, select the downloaded model from the dropdown at the top, and type your prompt in the text box at the bottom, as shown in <FigRef figs="E.5">Figure E.5</FigRef>.

</template>
<template #vi>

Muốn gửi prompt tương tác, hãy mở menu Chat trên thanh trái, chọn mô hình đã tải từ dropdown ở trên, và gõ prompt vào ô text ở dưới như trong <FigRef figs="E.5">hình E.5</FigRef>.

</template>
</Parallel>

<figure id="fig-E-5" data-figs="E.5">
  <img src="/figs/ch19/fig-E-5.jpg" alt="Fig. E.5 LM Studio chat screen" />
  <figcaption><strong>Fig. E.5</strong> Chat Screen: Select the chat menu on the left, choose the model from the dropdown at the top, and type a prompt in the text box at the bottom.<br><strong>Hình E.5</strong> Màn hình chat: chọn menu chat ở bên trái, chọn mô hình từ dropdown ở trên, và gõ một prompt vào ô text ở dưới.</figcaption>
</figure>

<Parallel>
<template #en>

The response time will vary based on the model, its quantization level, and your computer's hardware. Expect a delay of a few seconds before the LLM provides an answer, as shown in <FigRef figs="E.6">Figure E.6</FigRef>.

</template>
<template #vi>

Thời gian đáp ứng sẽ khác nhau tùy mô hình, mức lượng tử hóa và phần cứng máy bạn. Hãy chờ trễ vài giây trước khi LLM cho đáp án như trong <FigRef figs="E.6">hình E.6</FigRef>.

</template>
</Parallel>

<figure id="fig-E-6" data-figs="E.6">
  <img src="/figs/ch19/fig-E-6.jpg" alt="Fig. E.6 LM Studio prompt response" />
  <figcaption><strong>Fig. E.6</strong> Prompt Response: The time to receive an answer depends on the model, its quantization, and your computer's hardware.<br><strong>Hình E.6</strong> Câu trả lời prompt: thời gian nhận đáp án tùy thuộc mô hình, lượng tử hóa của nó và phần cứng máy bạn.</figcaption>
</figure>

<Parallel>
<template #en>

Once you've explored the UI, it's time to examine the server API mode.

</template>
<template #vi>

Khi bạn đã khám phá UI, đã tới lúc xem chế độ server API.

</template>
</Parallel>

### <span class="hh-en">Server mode</span> <span class="hh-vi">Chế độ server</span>

<Parallel>
<template #en>

To activate the local HTTP server and expose OpenAI-compatible REST API endpoints:

1. Click the Server icon in the left-hand menu.
2. Set the desired port number (e.g., 8080).
3. Click the Start Server button, as shown in <FigRef figs="E.7">Figure E.7</FigRef>.

</template>
<template #vi>

Muốn bật HTTP server cục bộ và phơi các endpoint REST API tương thích OpenAI:

1. Bấm biểu tượng Server trong menu trái.
2. Đặt số cổng muốn (ví dụ 8080).
3. Bấm nút Start Server như trong <FigRef figs="E.7">hình E.7</FigRef>.

</template>
</Parallel>

<figure id="fig-E-7" data-figs="E.7">
  <img src="/figs/ch19/fig-E-7.jpg" alt="Fig. E.7 Activating LM Studio local HTTP server" />
  <figcaption><strong>Fig. E.7</strong> Activating the Local HTTP Server: click the Server menu on the left, enter (or accept) the port number and click the Start Server button.<br><strong>Hình E.7</strong> Bật HTTP server cục bộ: bấm menu Server ở bên trái, nhập (hay chấp nhận) số cổng và bấm nút Start Server.</figcaption>
</figure>

<Parallel>
<template #en>

After starting the server, the logs will appear in the terminal panel, confirming the server is running. Example logs:

</template>
<template #vi>

Sau khi khởi động server, các log sẽ hiện trong panel terminal, xác nhận server đang chạy. Ví dụ log:

</template>
</Parallel>

```text
[2024-12-30 13:42:41.709] [INFO] [LM STUDIO SERVER] Verbose server logs are [...]
[2024-12-30 13:42:41.721] [INFO] [LM STUDIO SERVER] Success! HTTP server listening on port 8080 [...]
[2024-12-30 13:42:41.721] [INFO] [LM STUDIO SERVER] Supported endpoints:
[2024-12-30 13:42:41.721] [INFO] [LM STUDIO SERVER] -> GET http://localhost:8080/v1/models [...]
[2024-12-30 13:42:41.722] [INFO] [LM STUDIO SERVER] -> POST http://localhost:8080/v1/chat/completions [...]
[2024-12-30 13:42:41.722] [INFO] [LM STUDIO SERVER] -> POST http://localhost:8080/v1/embeddings [...]
[2024-12-30 13:42:41.722] [INFO] [LM STUDIO SERVER] -> POST http://localhost:8080/v1/models [...]
[2024-12-30 13:42:41.723] [INFO] [LM STUDIO SERVER] Model loaded: TheBloke/Mistral-7B-v0.1-GGUF [...]
[2024-12-30 13:42:41.723] [INFO] [LM STUDIO SERVER] Logs are saved into C:\temp [...]
```

<Parallel>
<template #en>

To test the server, copy the sample curl request provided in the left-hand panel and paste it into a terminal (on Windows, use Git Bash for easier handling of escaping), or alternatively run on Postman against the specified URL. As the terminal begins processing the request, the LM Studio logs panel will display activity, providing real-time updates during the request's execution:

</template>
<template #vi>

Muốn thử server, hãy chép request curl mẫu trong panel trái và dán vào một terminal (trên Windows, hãy dùng Git Bash cho dễ xử lý escape), hay chạy trên Postman với URL chỉ định. Khi terminal bắt đầu xử lý request, panel log LM Studio sẽ hiện hoạt động, cho cập nhật thời gian thực trong lúc request chạy:

</template>
</Parallel>

```text
[2024-12-30 13:46:12.782] [INFO] Received POST request to /v1/chat/completions:
    "model": "TheBloke/Mistral-7B-v0.1-GGUF",
    "messages": [
        {
            "role": "system",
            "content": "Always answer in rhymes."
        },
        {
            "role": "user",
            "content": "Introduce yourself."
        }
    ],
    "temperature": 0.7,
    "max_tokens": -1,
    "stream": true
}
[2024-12-30 13:46:12.783] [INFO] [LM STUDIO SERVER] Context Overflow Policy [...]
[2024-12-30 13:46:12.783] [INFO] [LM STUDIO SERVER] Streaming response...
[2024-12-30 13:46:20.630] [INFO] [LM STUDIO SERVER] First token generated. [...]
[2024-12-30 13:46:52.409] [INFO] Finished streaming response
```

<Parallel>
<template #en>

You will now be able to interact with the OpenAI compatible REST API endpoints. As usual, refer to section E.3.3 for code examples and make sure you use the correct port number and model name.

</template>
<template #vi>

Giờ bạn sẽ tương tác được với các endpoint REST API tương thích OpenAI. Như thường lệ, hãy xem mục E.3.3 để có ví dụ code và chắc bạn dùng đúng số cổng và tên mô hình.

</template>
</Parallel>

## <span class="hh-en">E.4.6 LocalAI</span> <span class="hh-vi">E.4.6 LocalAI</span>

<Parallel>
<template #en>

LocalAI is a free inference engine designed to run OpenAI REST API-compatible LLMs on consumer hardware, including systems with plain CPUs or low-grade GPUs. It supports various quantized open-source LLMs and can also handle audio-to-text, text-to-audio, and multi-modal models. Here, the focus is on its text LLM capabilities.

Written in Go, LocalAI serves as a higher-level inference engine that routes OpenAI-like REST API calls to back-end engines like llama.cpp or vLLM. <FigRef figs="E.8">Figure E.1</FigRef>, adapted from the LocalAI documentation, illustrates this architecture.

</template>
<template #vi>

LocalAI là một engine suy luận miễn phí thiết kế để chạy các LLM tương thích OpenAI REST API trên phần cứng phổ thông, gồm các hệ chỉ có CPU thường hay GPU yếu. Nó hỗ trợ nhiều LLM mở lượng tử và cũng xử lý được các mô hình audio-to-text, text-to-audio và đa phương thức. Ở đây trọng tâm là năng lực LLM text của nó.

Viết bằng Go, LocalAI đóng vai trò một engine suy luận bậc cao chuyển các gọi REST API kiểu OpenAI tới các engine backend như llama.cpp hay vLLM. <FigRef figs="E.8">Hình E.1</FigRef> phỏng theo tài liệu LocalAI minh họa kiến trúc này.

</template>
</Parallel>

<figure id="fig-E-8" data-figs="E.8">
  <img src="/figs/ch19/fig-E-8.jpg" alt="Fig. E.1 LocalAI architecture" />
  <figcaption><strong>Fig. E.1</strong> LocalAI Architecture: LocalAI routes OpenAI-like REST API calls to inference engines like llama.cpp, vLLM, or other custom backends.<br><strong>Hình E.1</strong> Kiến trúc LocalAI: LocalAI chuyển các gọi REST API kiểu OpenAI tới các engine suy luận như llama.cpp, vLLM hay các backend tùy chỉnh khác.</figcaption>
</figure>

### <span class="hh-en">Server mode</span> <span class="hh-vi">Chế độ server</span>

<Parallel>
<template #en>

The primary distribution method for LocalAI is through container images, which can be deployed using Docker, Podman, or Kubernetes. Popular models are automatically downloaded when starting the container.

For example, to run Mistral-OpenOrca on CPU:

</template>
<template #vi>

Cách phân phối chính của LocalAI là qua các image container, triển khai được bằng Docker, Podman hay Kubernetes. Các mô hình phổ biến tự tải khi khởi động container.

Ví dụ, muốn chạy Mistral-OpenOrca trên CPU:

</template>
</Parallel>

```console
docker run -ti -p 8080:8080 localai/localai:v2.7.0-ffmpeg-core mistral-openorca
```

<Parallel>
<template #en>

If you have CUDA-12 GPU you can run the related image with the -gpu option:

</template>
<template #vi>

Nếu bạn có GPU CUDA-12, bạn có thể chạy image liên quan với lựa chọn -gpu:

</template>
</Parallel>

```console
docker run -ti -p 8080:8080 --gpus all localai/localai:v2.7.0-cublas-cuda12-ffmpeg-core mistral-openorca
```

<Parallel>
<template #en>

Container images for CPU, CUDA-11, and CUDA-12 are available on Docker Hub and Quay.io. The LocalAI documentation (`https://localai.io/docs`) provides the appropriate Docker commands for each model and hardware configuration.

If you have a custom quantized model in GGUF format, you can place it in a local folder (e.g., local_models) and reference it when starting the container:

</template>
<template #vi>

Các image container cho CPU, CUDA-11 và CUDA-12 có trên Docker Hub và Quay.io. Tài liệu LocalAI (`https://localai.io/docs`) cho các lệnh Docker phù hợp cho mỗi mô hình và cấu hình phần cứng.

Nếu bạn có một mô hình lượng tử tùy chỉnh ở định dạng GGUF, bạn có thể đặt nó trong một thư mục cục bộ (ví dụ local_models) và tham chiếu nó khi khởi động container:

</template>
</Parallel>

```console
docker run -p 8080:8080 -v $PWD/local_models:/local_models -ti --rm localai/localai:v2.7.0-ffmpeg-core
```

### <span class="hh-en">OpenAI REST API compatible endpoints</span> <span class="hh-vi">Endpoint tương thích OpenAI REST API</span>

<Parallel>
<template #en>

When a model is started using Docker, LocalAI launches an HTTP server on port 8080 with OpenAI-compatible endpoints. Refer to section E.3.3 for examples of curl, Python, and LangChain code you can use with LocalAI. Ensure the port is set to 8080 and verify the model name in the LocalAI documentation for accurate configuration.

</template>
<template #vi>

Khi một mô hình khởi động bằng Docker, LocalAI mở một HTTP server ở cổng 8080 với các endpoint tương thích OpenAI. Hãy xem mục E.3.3 để có ví dụ code curl, Python và LangChain dùng được với LocalAI. Hãy chắc cổng đặt là 8080 và kiểm tra tên mô hình trong tài liệu LocalAI để cấu hình chính xác.

</template>
</Parallel>

## <span class="hh-en">E.4.7 GPT4All</span> <span class="hh-vi">E.4.7 GPT4All</span>

<Parallel>
<template #en>

GPT4All is an inference engine built on llama.cpp that allows you to run GGUF quantized LLM models on consumer hardware, including CPUs and low-grade GPUs. It improves on llamafile with a more user-friendly graphical interface, making it accessible to non-technical users.

Installation packages for Windows, macOS, and Ubuntu Linux are available on the GPT4All website (`https://gpt4all.io`). After installation, you'll see a desktop client shown in <FigRef figs="E.9">figure E.2</FigRef>, with an interface which allows you to download a model, chat with it and also upload your documents to enable out-of-the-box RAG Q&A.

</template>
<template #vi>

GPT4All là một engine suy luận dựng trên llama.cpp, cho phép bạn chạy các mô hình LLM lượng tử GGUF trên phần cứng phổ thông, gồm CPU và GPU yếu. Nó cải tiến hơn llamafile nhờ giao diện đồ họa thân thiện hơn, giúp người không chuyên kỹ thuật cũng dùng được.

Các gói cài cho Windows, macOS và Ubuntu Linux có trên trang GPT4All (`https://gpt4all.io`). Sau khi cài, bạn sẽ thấy một client desktop như trong <FigRef figs="E.9">hình E.2</FigRef>, với giao diện cho phép bạn tải một mô hình, chat với nó và tải lên tài liệu để bật Q&A RAG dùng ngay.

</template>
</Parallel>

<figure id="fig-E-9" data-figs="E.9">
  <img src="/figs/ch19/fig-E-9.jpg" alt="Fig. E.2 GPT4All desktop application" />
  <figcaption><strong>Fig. E.2</strong> GPT4All desktop application home screen<br><strong>Hình E.2</strong> Màn hình chính ứng dụng desktop GPT4All</figcaption>
</figure>

<Parallel>
<template #en>

GPT4All includes the following components, visible and hidden:

1. **Backend Inference Engine:** Built on llama.cpp, the engine supports GGUF quantized LLM models (typically under 8GB) for architectures like Falcon, LLAMA, MPT, GPT-J, and Mistral.
2. **Language-Specific Bindings:** High-level API libraries are available for C++, Python, Go, NodeJS, and more, enabling programmatic access to the inference engine.
3. **Local Web Server:** The desktop application can start a local web server that exposes chat completions through OpenAI-compatible REST API endpoints.
4. **Desktop GUI:** The graphical client lets you interact with an LLM through a user-friendly interface. Models can be selected from a dropdown or added from the Model Explorer on the GPT4All homepage or Hugging Face.
5. **LocalDocs Plugin (Optional):** This plugin allows you to import files containing data or unstructured text and chat with the content. It implements a local Retrieval-Augmented Generation (RAG) architecture using SBERT and an embedded vector database, enabling basic Q&A functionality with zero coding.

</template>
<template #vi>

GPT4All gồm các thành phần sau, hiện và ẩn:

1. **Engine suy luận backend (Backend Inference Engine):** Dựng trên llama.cpp, engine hỗ trợ các mô hình LLM lượng tử GGUF (thường dưới 8GB) cho các kiến trúc như Falcon, LLAMA, MPT, GPT-J và Mistral.
2. **Binding theo ngôn ngữ (Language-Specific Bindings):** Các thư viện API bậc cao có cho C++, Python, Go, NodeJS và hơn nữa, cho phép truy cập engine suy luận bằng code.
3. **Web server cục bộ (Local Web Server):** Ứng dụng desktop có thể khởi động một web server cục bộ phơi chat completion qua các endpoint REST API tương thích OpenAI.
4. **GUI desktop (Desktop GUI):** Client đồ họa cho phép bạn tương tác với một LLM qua giao diện thân thiện. Mô hình có thể chọn từ dropdown hay thêm từ Model Explorer trên trang chủ GPT4All hay Hugging Face.
5. **Plugin LocalDocs (tùy chọn):** Plugin này cho phép bạn nhập các file chứa dữ liệu hay text phi cấu trúc và chat với nội dung. Nó triển khai một kiến trúc Retrieval-Augmented Generation (RAG) cục bộ bằng SBERT và một CSDL vector nhúng, cho chức năng Q&A cơ bản không cần code.

</template>
</Parallel>

### <span class="hh-en">Server mode</span> <span class="hh-vi">Chế độ server</span>

<Parallel>
<template #en>

To enable the local HTTP server for REST API access (port 4891), navigate to GPT4All > Settings and enable the web server option.

</template>
<template #vi>

Muốn bật HTTP server cục bộ cho truy cập REST API (cổng 4891), hãy vào GPT4All > Settings và bật lựa chọn web server.

</template>
</Parallel>

### <span class="hh-en">OpenAI REST API compatible endpoints</span> <span class="hh-vi">Endpoint tương thích OpenAI REST API</span>

<Parallel>
<template #en>

The server exposes OpenAI-compatible endpoints. Use the examples from section E.3.3 to send requests with curl, Python, or LangChain. Ensure the port is set to 4891, and verify the correct model name in the GPT4All documentation.

</template>
<template #vi>

Server phơi các endpoint tương thích OpenAI. Hãy dùng các ví dụ từ mục E.3.3 để gửi request bằng curl, Python hay LangChain. Hãy chắc cổng đặt là 4891 và kiểm tra đúng tên mô hình trong tài liệu GPT4All.

</template>
</Parallel>

### <span class="hh-en">GPT4All Python bindings</span> <span class="hh-vi">Binding Python của GPT4All</span>

<Parallel>
<template #en>

You can create a Python client using the GPT4All Python generation API. Install the package from PyPI:

</template>
<template #vi>

Bạn có thể tạo một client Python bằng API sinh Python của GPT4All. Hãy cài gói từ PyPI:

</template>
</Parallel>

```console
pip install gpt4all
```

<Parallel>
<template #en>

Then you can invoke the generate() function as follows:

</template>
<template #vi>

Rồi bạn có thể gọi hàm generate() như sau:

</template>
</Parallel>

```python
from gpt4all import GPT4All

model = GPT4All('mistral-7b-instruct-v0.1.Q4_0.gguf')
output = model.generate('How many Greek temples are in Paestum?', max_tokens=200)
print(output)
```

<Parallel>
<template #en>

When you instantiate the model, the GGUF file will download automatically to a local directory if it is not already available. The Python API also supports streaming responses.

</template>
<template #vi>

Khi bạn khởi tạo mô hình, file GGUF sẽ tự tải về một thư mục cục bộ nếu chưa có. Python API cũng hỗ trợ câu trả lời stream.

</template>
</Parallel>

### <span class="hh-en">LangChain GPT4all python library</span> <span class="hh-vi">Thư viện python GPT4All của LangChain</span>

<Parallel>
<template #en>

LangChain integrates with the native GPT4All Python bindings, providing an advantage by implementing standard LangChain Python interfaces, such as Runnable. This allows you to build LCEL-based solutions, as demonstrated in previous chapters.

First, install the gpt4all package:

</template>
<template #vi>

LangChain tích hợp với các binding Python gốc của GPT4All, cho lợi thế nhờ triển khai các giao diện Python LangChain chuẩn như Runnable. Nhờ vậy bạn có thể xây các giải pháp LCEL như đã minh họa ở các chương trước.

Trước tiên, hãy cài gói gpt4all:

</template>
</Parallel>

```console
pip install gpt4all
```

<Parallel>
<template #en>

Next, test the GPT4All LangChain integration by running the code in Listing E.1. Use a dedicated environment created with venv for best practice.

::: info NOTE
Before running the code, ensure you download a GGUF quantized model of your choice into the specified local directory: open the GPT4All application and navigate to the Models section in the left-hand menu. Click on + Add Model to browse the available models, then search for those labeled with the .gguf extension. Once you find the model you want, simply click Download to save it to your device.
:::

**Listing E.1 Connecting to a local open-source model via LangChain's GPT4All Wrapper**

</template>
<template #vi>

Tiếp theo, hãy thử tích hợp LangChain GPT4All bằng cách chạy code trong liệt kê E.1. Hãy dùng một môi trường riêng tạo bằng venv cho đúng thực hành.

::: info LƯU Ý
Trước khi chạy code, hãy chắc bạn tải một mô hình lượng tử GGUF tùy chọn vào thư mục cục bộ chỉ định: hãy mở ứng dụng GPT4All và vào mục Models trong menu trái. Bấm + Add Model để duyệt các mô hình hiện có, rồi tìm các mô hình gắn nhãn đuôi .gguf. Khi tìm được mô hình muốn, chỉ cần bấm Download để lưu nó về máy.
:::

**Liệt kê E.1 Nối tới một mô hình mở cục bộ qua Wrapper GPT4All của LangChain**

</template>
</Parallel>

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_community.llms import GPT4All

prompt = ChatPromptTemplate.from_messages([  # A
    ("system", "You are a helpful AI assistant."),
    ("user", "{input}")
])

model_path = ('./models/mistral-7b-instruct-v0.1.Q4_0.gguf')  # B
llm = GPT4All(model=model_path)

chain = prompt | llm  # C

response = chain.invoke({"input": "How many Greek temples are there in Paestum?"})
print(response)
```

<Parallel>
<template #en>

This code demonstrates how to access a local open-source model through GPT4All using LangChain's wrapper. With this integration, you can seamlessly implement complex workflows.

</template>
<template #vi>

Code này minh họa cách truy cập một mô hình mở cục bộ qua GPT4All bằng wrapper của LangChain. Với tích hợp này, bạn có thể liền mạch triển khai các workflow phức tạp.

</template>
</Parallel>

## <span class="hh-en">E.4.8 Comparing local inference engines</span> <span class="hh-vi">E.4.8 So sánh các engine suy luận cục bộ</span>

<Parallel>
<template #en>

Before closing this section, I want to provide a comparison of the local inference engines discussed.

Some engines are optimized for consumer-grade hardware, while others support advanced configurations, including high-end GPUs. Most engines include an OpenAI-compatible HTTP server, but only a few provide dedicated bindings for specific programming languages. A summary of the main characteristics of each engine is shown in Table E.3.

**Table E.3 Summary of the characteristics of local LLM inference engines**

| Inference engine | Backend engine | Installer available | Supported OS | OpenAI REST API compatibility | Native bindings | Desktop UI |
|---|---|---|---|---|---|---|
| llama.cpp | llama.cpp | No (must build from source) | MacOS, Linux, Windows | Yes | Python, Java, C#, Go, Scala, Ruby, Rust, Scala, JavaScript, node.js | No |
| ollama | llama.cpp | Yes | MacOS, Linux, Windows | Yes | Python, Javascript | No |
| vLLM | vLLM | Yes (pip) | Linux | Yes | Python | No |
| llamafile | llama.cpp | Yes | MacOS, Linux, Windows | Yes | N/A | No |
| LocalAI | Llama.cpp and vLLM | Docker image | Any hardware running Docker | Yes | N/A | No |
| GPT4All | Llama.cpp | Yes | MacOS, Linux Ubuntu, Windows | Yes | Python | Yes |
| LM Studio | Llama.cpp | Yes | MacOS, Linux Ubuntu, Windows | Yes | Python | Yes |

By now, you should have a clear understanding of how to use local inference engines to run open-source LLMs. However, inference engines are not the only option for serving local LLMs. In the next section, I'll briefly explain how to perform inference using the Hugging Face Transformers library.

</template>
<template #vi>

Trước khi khép mục này, tôi muốn so sánh các engine suy luận cục bộ đã bàn.

Vài engine tối ưu cho phần cứng phổ thông, trong khi số khác hỗ trợ cấu hình nâng cao, gồm GPU cao cấp. Hầu hết engine kèm một HTTP server tương thích OpenAI, nhưng chỉ vài engine có binding riêng cho từng ngôn ngữ lập trình. Bảng E.3 tóm tắt các đặc trưng chính của mỗi engine.

**Bảng E.3 Tóm tắt đặc trưng các engine suy luận LLM cục bộ**

| Engine suy luận | Engine backend | Có bộ cài | HĐH hỗ trợ | Tương thích OpenAI REST API | Binding gốc | UI desktop |
|---|---|---|---|---|---|---|
| llama.cpp | llama.cpp | Không (phải build từ mã nguồn) | MacOS, Linux, Windows | Có | Python, Java, C#, Go, Scala, Ruby, Rust, Scala, JavaScript, node.js | Không |
| ollama | llama.cpp | Có | MacOS, Linux, Windows | Có | Python, Javascript | Không |
| vLLM | vLLM | Có (pip) | Linux | Có | Python | Không |
| llamafile | llama.cpp | Có | MacOS, Linux, Windows | Có | N/A | Không |
| LocalAI | Llama.cpp và vLLM | Image Docker | Mọi phần cứng chạy Docker | Có | N/A | Không |
| GPT4All | Llama.cpp | Có | MacOS, Linux Ubuntu, Windows | Có | Python | Có |
| LM Studio | Llama.cpp | Có | MacOS, Linux Ubuntu, Windows | Có | Python | Có |

Tới đây, bạn hẳn đã hiểu rõ cách dùng các engine suy luận cục bộ để chạy LLM mở. Tuy nhiên, engine suy luận không phải lựa chọn duy nhất để phục vụ LLM cục bộ. Ở mục sau, tôi sẽ giải thích ngắn cách suy luận bằng thư viện Hugging Face Transformers.

</template>
</Parallel>

## <span class="hh-en">E.4.9 Choosing a local inference engine</span> <span class="hh-vi">E.4.9 Chọn engine suy luận cục bộ</span>

<Parallel>
<template #en>

If you are new to local LLM inference engines, start with a simple option like llamafile. It offers an easy way to experiment with lightweight models. Once you're comfortable, consider moving to ollama, which simplifies downloading, configuring, and testing additional models.

If you prefer a graphical user interface, consider upgrading to LM Studio or GPT4All instead.

For production-grade solutions, vLLM is a strong choice. If you need maximum control over all aspects of hosting an LLM, consider using llama.cpp. It provides advanced customization options but requires a deeper understanding of the hosting process.

</template>
<template #vi>

Nếu bạn mới với các engine suy luận LLM cục bộ, hãy bắt đầu với một lựa chọn đơn giản như llamafile. Nó cho cách dễ để thử nghiệm các mô hình nhẹ. Khi đã quen, hãy cân nhắc chuyển sang ollama vốn đơn giản hóa tải, cấu hình và thử thêm mô hình.

Nếu bạn thích giao diện đồ họa, hãy cân nhắc nâng lên LM Studio hay GPT4All.

Với các giải pháp cấp production, vLLM là một lựa chọn mạnh. Nếu bạn cần kiểm soát tối đa mọi khía cạnh host một LLM, hãy cân nhắc dùng llama.cpp. Nó cho các lựa chọn tùy chỉnh nâng cao nhưng đòi hiểu sâu hơn về quy trình host.

</template>
</Parallel>

## <span class="hh-en">E.5 Inference via the HuggingFace Transformers library</span> <span class="hh-vi">E.5 Suy luận bằng thư viện HuggingFace Transformers</span>

<Parallel>
<template #en>

For full control over a model's architecture and the ability to modify it, you can run a pre-trained model using the Hugging Face Transformers library. This library is not only designed for experimentation and configuration but also supports fine-tuning models, enabling you to share your improvements with the Hugging Face community. Built on deep learning frameworks like JAX, PyTorch, and TensorFlow, it allows you to use one framework for training and another for inference.

</template>
<template #vi>

Muốn kiểm soát đầy đủ kiến trúc mô hình và khả năng sửa đổi nó, bạn có thể chạy một mô hình tiền huấn luyện bằng thư viện Hugging Face Transformers. Thư viện này không chỉ thiết kế cho thử nghiệm và cấu hình mà còn hỗ trợ fine-tune mô hình, cho phép bạn chia sẻ cải tiến với cộng đồng Hugging Face. Dựng trên các framework học sâu như JAX, PyTorch và TensorFlow, nó cho phép bạn dùng một framework để huấn luyện và một framework khác để suy luận.

</template>
</Parallel>

### <span class="hh-en">E.5.1 Hugging Face Transformers library</span> <span class="hh-vi">E.5.1 Thư viện Hugging Face Transformers</span>

<Parallel>
<template #en>

Before installing the transformers package, set up a virtual environment with venv and install one or more of the following backends: Flax, PyTorch, or TensorFlow. Backend installation can vary depending on your hardware, so it is not covered here. Assuming the backends are installed, you can install transformers via PyPI:

</template>
<template #vi>

Trước khi cài gói transformers, hãy dựng một môi trường ảo bằng venv và cài một hay nhiều backend sau: Flax, PyTorch hay TensorFlow. Cài backend có thể khác nhau tùy phần cứng nên không bàn ở đây. Giả sử các backend đã cài, bạn có thể cài transformers qua PyPI:

</template>
</Parallel>

```console
pip install transformers
```

<Parallel>
<template #en>

Once installed, you can interact with pre-trained models stored locally. For example, with the PyTorch backend, you can run inference on a quantized 4-bit version of Mistral Instruct as shown in Listing E.4 (which I have adapted from the Hugging Face documentation):

**Listing E.4 Performing inference through the Hugging Face transformers library**

</template>
<template #vi>

Khi đã cài, bạn có thể tương tác với các mô hình tiền huấn luyện lưu cục bộ. Ví dụ, với backend PyTorch, bạn có thể chạy suy luận trên một bản Mistral Instruct lượng tử 4-bit như trong liệt kê E.4 (tôi đã phỏng theo tài liệu Hugging Face):

**Liệt kê E.4 Suy luận qua thư viện transformers của Hugging Face**

</template>
</Parallel>

```python
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "mistralai/Mixtral-8x7B-Instruct-v0.1"  # A
tokenizer = AutoTokenizer.from_pretrained(model_id)  # B

model = AutoModelForCausalLM.from_pretrained(model_id, load_in_4bit=True)

text = "Hello my name is"

inputs = tokenizer(text, return_tensors="pt").to(0)  # C

outputs = model.generate(**inputs, max_new_tokens=20)  # D
print(tokenizer.decode(outputs[0], skip_special_tokens=True))
```

<Parallel>
<template #en>

When using the Transformers library, you must explicitly handle tokenization. While this approach provides significant flexibility, it requires a deeper understanding of transformer architecture, making it well-suited for advanced use cases, research, and experimentation.

Let's see how you'd write the same code with LangChain.

</template>
<template #vi>

Khi dùng thư viện Transformers, bạn phải tự lo tách token tường minh. Dù cách này cho linh hoạt đáng kể, nó đòi hiểu sâu hơn về kiến trúc transformer, nên hợp với các use case nâng cao, nghiên cứu và thử nghiệm.

Ta hãy xem bạn viết cùng code đó bằng LangChain ra sao.

</template>
</Parallel>

### <span class="hh-en">E.5.2 LangChain's HuggingFace Pipeline</span> <span class="hh-vi">E.5.2 Pipeline HuggingFace của LangChain</span>

<Parallel>
<template #en>

LangChain offers a wrapper for the Hugging Face Transformers pipeline, simplifying integration into LangChain applications. If you want to use Hugging Face with LangChain, you can implement the code shown in listing E.5.

**Listing E.5 HuggingFace transformers via LangChain**

</template>
<template #vi>

LangChain có một wrapper cho pipeline Transformers của Hugging Face, giúp tích hợp vào ứng dụng LangChain đơn giản hơn. Nếu bạn muốn dùng Hugging Face với LangChain, bạn có thể triển khai code trong liệt kê E.5.

**Liệt kê E.5 Transformers của HuggingFace qua LangChain**

</template>
</Parallel>

```python
from langchain_community.llms.huggingface_pipeline import HuggingFacePipeline
from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline
from langchain.prompts import PromptTemplate

model_id = "mistralai/Mixtral-8x7B-Instruct-v0.1"  # A

tokenizer = AutoTokenizer.from_pretrained(model_id)  # B
model = AutoModelForCausalLM.from_pretrained(model_id)

pipe = pipeline("text-generation",
    model=model, tokenizer=tokenizer, max_new_tokens=50)  # C
hf_pipeline = HuggingFacePipeline(pipeline=pipe)

prompt_template = """Question: {question}

Answer: Let's think step by step."""  # D
prompt = PromptTemplate.from_template(prompt_template)

llm_chain = prompt | hf  # E

question = "How many Greek temples are there in Paestum?"

print(llm_chain.invoke({"question": question}))  # F
```

<Parallel>
<template #en>

Now that I've covered how to run an open-source LLM locally, the next step is to explore practical applications. In the following section, I'll show how to redirect the research summarization engine we built in Chapter 4 from public OpenAI endpoints to a local open-source LLM like Mistral.

</template>
<template #vi>

Giờ tôi đã bàn cách chạy một LLM mở cục bộ, bước tiếp là khám phá các ứng dụng thực tế. Ở mục sau, tôi sẽ chỉ cách chuyển hướng engine tóm tắt nghiên cứu ta đã xây ở chương 4 từ các endpoint OpenAI công cộng sang một LLM mở cục bộ như Mistral.

</template>
</Parallel>

## <span class="hh-en">E.6 Building a local summarization engine</span> <span class="hh-vi">E.6 Xây engine tóm tắt cục bộ</span>

<Parallel>
<template #en>

Revisit the research summarization engine from Chapter 4 to compare the original OpenAI-based solution with a local open-source LLM. To do this, duplicate the Visual Studio Code project folder by copying the ch04 folder and renaming it apE. This setup allows you to test both versions side by side, making it easier to evaluate accuracy and performance.

Keep in mind that processing with a local LLM will take significantly longer compared to OpenAI's API. However, this exercise will provide valuable insights into how hardware affects inference speed. It will also give you hands-on experience in evaluating whether and how to implement a project using a local open-source LLM.

</template>
<template #vi>

Hãy xem lại engine tóm tắt nghiên cứu từ chương 4 để so sánh giải pháp gốc dùng OpenAI với một LLM mở cục bộ. Muốn vậy, hãy nhân đôi thư mục project Visual Studio Code bằng cách chép thư mục ch04 và đổi tên thành apE. Thiết lập này cho phép bạn thử cả hai bản cạnh nhau, giúp đánh giá chính xác và hiệu năng dễ hơn.

Hãy nhớ rằng xử lý bằng LLM cục bộ sẽ tốn lâu hơn đáng kể so với API OpenAI. Tuy nhiên bài này sẽ cho insight quý về phần cứng ảnh hưởng tốc độ suy luận ra sao. Nó cũng cho bạn kinh nghiệm thực hành đánh giá có nên và làm sao triển khai một project bằng LLM mở cục bộ.

</template>
</Parallel>

### <span class="hh-en">E.6.1 Choosing the inference engine</span> <span class="hh-vi">E.6.1 Chọn engine suy luận</span>

<Parallel>
<template #en>

First, decide which inference engine to use. Options like GPT4All and LM Studio are user-friendly and suitable for those with basic LLM experience.

To minimize code changes, avoid rewriting the application with native Python bindings like those offered by GPT4All. Instead, use the OpenAI-compatible REST API endpoints provided by both GPT4All and LM Studio. Choosing between them is a matter of preference since both meet the requirements of usability and OpenAI compatibility. For this example, I'll use LM Studio.

</template>
<template #vi>

Trước tiên, hãy quyết dùng engine suy luận nào. Các lựa chọn như GPT4All và LM Studio thân thiện và hợp với người có kinh nghiệm LLM cơ bản.

Muốn ít đổi code, tránh viết lại ứng dụng bằng các binding Python gốc như của GPT4All. Thay vào đó, hãy dùng các endpoint REST API tương thích OpenAI mà cả GPT4All lẫn LM Studio đều có. Chọn cái nào là tùy thích vì cả hai đều đạt yêu cầu dễ dùng và tương thích OpenAI. Với ví dụ này, tôi sẽ dùng LM Studio.

</template>
</Parallel>

### <span class="hh-en">E.6.2 Starting up the OpenAI compatible server</span> <span class="hh-vi">E.6.2 Khởi động server tương thích OpenAI</span>

<Parallel>
<template #en>

If LM Studio is not already installed, follow the installation steps covered earlier. Open the Server menu, select a port (e.g., 8080), and start the server.

LM Studio will now accept OpenAI-compatible requests.

</template>
<template #vi>

Nếu LM Studio chưa cài, hãy làm theo các bước cài đã bàn trước. Hãy mở menu Server, chọn một cổng (ví dụ 8080) và khởi động server.

Giờ LM Studio sẽ nhận các request tương thích OpenAI.

</template>
</Parallel>

### <span class="hh-en">E.6.3 Modifying the original solution</span> <span class="hh-vi">E.6.3 Sửa giải pháp gốc</span>

<Parallel>
<template #en>

Since requests will be routed through an OpenAI-compatible endpoint, you only need to make a small change in the llm_models.py file, shown in Listing E.6.

**Listing E.6 Original llm_models.py code**

</template>
<template #vi>

Vì các request sẽ đi qua một endpoint tương thích OpenAI, bạn chỉ cần sửa nhỏ trong file llm_models.py như trong liệt kê E.6.

**Liệt kê E.6 Code llm_models.py gốc**

</template>
</Parallel>

```python
from langchain.llms.openai import OpenAI

openai_api_key = 'YOUR_OPENAI_API_KEY'

def get_llm():
    return OpenAI(openai_api_key=openai_api_key, model="gpt-4o-mini")
```

<Parallel>
<template #en>

You simply need to replace the implementation of get_llm() as shown in listing E.7:

**Listing E.7 Modified llm_models.py code, using a local open-source LLM**

</template>
<template #vi>

Bạn chỉ cần thay triển khai của get_llm() như trong liệt kê E.7:

**Liệt kê E.7 Code llm_models.py sửa đổi, dùng LLM mở cục bộ**

</template>
</Parallel>

```python
def get_llm():
    port_number = '8080'

    client = OpenAI(
        base_url=f'http://localhost:{port_number}/v1',
        api_key = 'NO-KEY-NEEDED',
        model='mistral'
    )

    return client
```

<Parallel>
<template #en>

This approach avoids changes to the rest of the code. However, for flexibility, you could make get_llm() configurable, as shown in Listing E.8.

**Listing E.8 configurable get_llm()**

</template>
<template #vi>

Cách này tránh đổi phần còn lại của code. Tuy nhiên, muốn linh hoạt, bạn có thể làm get_llm() cấu hình được như trong liệt kê E.8.

**Liệt kê E.8 get_llm() cấu hình được**

</template>
</Parallel>

```python
def get_llm(is_llm_local=False):
    port_number = '8080'

    if is_llm_local:

        client = OpenAI(
            base_url=f'http://localhost:{port_number}/v1',
            api_key='NO-KEY-NEEDED',
            model='mistral'
        )
    else:
        client = OpenAI(openai_api_key=openai_api_key, model="gpt-4o-mini")

    return client
```

<Parallel>
<template #en>

This version allows you to switch between OpenAI and local LLMs. Keep in mind that some inference engines have fixed port numbers or specific model naming conventions, which may require you to further generalize the code and make it more configurable.

</template>
<template #vi>

Bản này cho phép bạn chuyển qua lại giữa OpenAI và LLM cục bộ. Hãy nhớ vài engine suy luận có số cổng cố định hay quy ước đặt tên mô hình riêng, có thể đòi bạn tổng quát hóa code thêm và làm nó cấu hình được hơn.

</template>
</Parallel>

### <span class="hh-en">E.6.4 Running the summarization engine through the local LLM</span> <span class="hh-vi">E.6.4 Chạy engine tóm tắt qua LLM cục bộ</span>

<Parallel>
<template #en>

To test the summarization engine, execute chain_try_5_1.py. The LM Studio server logs panel should display activity as the request is processed. When the output is generated (this may take some time, as noted earlier), it should closely match the results from the original OpenAI-based summarization.

</template>
<template #vi>

Muốn thử engine tóm tắt, hãy chạy chain_try_5_1.py. Panel log server LM Studio sẽ hiện hoạt động khi request được xử lý. Khi output sinh ra (có thể tốn thời gian như đã lưu ý), nó sẽ khớp sát với kết quả từ bản tóm tắt gốc dùng OpenAI.

</template>
</Parallel>

### <span class="hh-en">E.6.5 Comparison between OpenAI and local LLM</span> <span class="hh-vi">E.6.5 So sánh OpenAI và LLM cục bộ</span>

<Parallel>
<template #en>

When running the summarization engine with a local LLM, you'll notice:

1. **Accuracy:** The output is similar for this use case (web scraping and summarization).
2. **Performance:** Local LLM inference is slower, especially on CPUs. Without a GPU, processing times can be significantly longer.

This suggests that while a quantized local open-source LLM is sufficient for development, it may not meet production requirements. Consider deploying LM Studio on hardware with an NVIDIA GPU or using a more advanced inference engine like vLLM. vLLM supports unquantized models and high-end GPUs, offering better performance for demanding use cases.

</template>
<template #vi>

Khi chạy engine tóm tắt bằng LLM cục bộ, bạn sẽ thấy:

1. **Chính xác (Accuracy):** Output tương tự với use case này (cạo web và tóm tắt).
2. **Hiệu năng (Performance):** Suy luận LLM cục bộ chậm hơn, nhất là trên CPU. Không có GPU, thời gian xử lý có thể lâu hơn đáng kể.

Việc này gợi ý rằng dù một LLM mở cục bộ lượng tử đủ cho phát triển, nó có thể chưa đạt yêu cầu production. Hãy cân nhắc triển khai LM Studio trên phần cứng có GPU NVIDIA hay dùng một engine suy luận nâng cao hơn như vLLM. vLLM hỗ trợ mô hình không lượng tử và GPU cao cấp, cho hiệu năng tốt hơn với các use case đòi hỏi cao.

</template>
</Parallel>

## <span class="hh-en">E.7 Summary</span> <span class="hh-vi">E.7 Tổng kết</span>

<Parallel compact>
<template #en>

- Open-source LLMs provide potential cost savings, privacy control, and flexibility, with community-driven innovation ensuring competitive performance and customization compared to proprietary models. These features make open-source LLMs an appealing option for both experimentation and production.
- Transparency in architecture, training data, and methods allows open-source LLMs to be validated, modified, and tailored for compliance and trust. This clarity ensures businesses can meet regulatory requirements while customizing models for specific needs.
- Open-source LLMs empower organizations with lower total cost of ownership and fine-tuning capabilities, enabling tailored solutions while maintaining long-term affordability. This combination helps businesses achieve both financial efficiency and functional scalability.
- Comparative tables simplify the evaluation of open-source LLMs, showcasing their unique features and optimal use scenarios. By comparing models side-by-side, you can quickly identify the best fit for your project goals.
- Open-source LLM weights enable local inference with accessible tools and modern techniques like quantization, supporting seamless OpenAI-compatible API integration for cost-effective and private deployments. These methods make running powerful models on consumer hardware more practical and affordable.
- Start with a simple inference engine like llamafile for lightweight models, progress to tools like Ollama or LM Studio for ease of use, and choose llama.cpp or vLLM for advanced, production-grade customization. This progression helps you build confidence through simple user interfaces and scale capabilities as your project grows.
- Applications built for OpenAI can be adapted to open-source LLMs using compatible REST APIs, offering insights into hardware impacts on inference speed and feasibility. This adaptation enables cost-effective experimentation and highlights areas for optimization.

</template>
<template #vi>

- LLM mở cho tiềm năng tiết kiệm chi phí, kiểm soát riêng tư và linh hoạt, với đổi mới dẫn bởi cộng đồng bảo đảm hiệu năng cạnh tranh và tùy chỉnh so với mô hình độc quyền. Các tính năng này khiến LLM mở thành lựa chọn hấp dẫn cho cả thử nghiệm lẫn production.
- Minh bạch về kiến trúc, dữ liệu huấn luyện và phương pháp cho phép LLM mở được thẩm định, sửa đổi và điều chỉnh cho tuân thủ và niềm tin. Rõ ràng này bảo đảm doanh nghiệp đạt yêu cầu pháp lý mà vẫn tùy chỉnh mô hình theo nhu cầu cụ thể.
- LLM mở trao cho tổ chức tổng chi phí sở hữu thấp hơn và năng lực fine-tune, cho giải pháp điều chỉnh mà vẫn giữ giá phải chăng dài hạn. Kết hợp này giúp doanh nghiệp đạt cả hiệu quả tài chính lẫn mở rộng chức năng.
- Các bảng so sánh đơn giản hóa đánh giá LLM mở, phô bày tính năng riêng và kịch bản dùng tối ưu của chúng. Bằng cách so sánh các mô hình cạnh nhau, bạn có thể nhanh chóng tìm cái vừa nhất với mục tiêu project.
- Trọng số LLM mở cho suy luận cục bộ bằng các tool dễ dùng và kỹ thuật hiện đại như lượng tử hóa, hỗ trợ tích hợp API tương thích OpenAI liền mạch cho triển khai rẻ và riêng tư. Các phương pháp này khiến chạy mô hình mạnh trên phần cứng phổ thông thực tế và rẻ hơn.
- Hãy bắt đầu với một engine suy luận đơn giản như llamafile cho mô hình nhẹ, tiến tới các tool như Ollama hay LM Studio cho dễ dùng, và chọn llama.cpp hay vLLM cho tùy chỉnh nâng cao, cấp production. Tiến trình này giúp bạn vững tin qua các giao diện đơn giản và mở rộng năng lực khi project lớn lên.
- Các ứng dụng xây cho OpenAI có thể điều chỉnh sang LLM mở bằng REST API tương thích, cho insight về tác động phần cứng tới tốc độ suy luận và tính khả thi. Điều chỉnh này cho thử nghiệm rẻ và nêu bật các mảng cần tối ưu.

</template>
</Parallel>
