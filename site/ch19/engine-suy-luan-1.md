---
title: "E.4 Local inference engines (1)"
description: "llama.cpp, Ollama và vLLM."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chạy LLM cục bộ</span><span class=\"nav-en\">Running LLMs Locally</span></span>"
  link: "/ch19/chay-local"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Engine suy luận (2)</span><span class=\"nav-en\">Local Inference Engines (2)</span></span>"
  link: "/ch19/engine-suy-luan-2"
---

# <span class="hh-en">E.4 Local inference engines</span> <span class="hh-vi">E.4 Các engine suy luận cục bộ</span>

<Parallel>
<template #en>

Running an open-source LLM on consumer hardware is most practical with an inference engine. These engines host the local model and handle requests from client applications, often through native bindings for languages like Python, JavaScript, Java, C++, Go, or Rust. Many inference engines also include a local HTTP server with OpenAI REST API-compatible endpoints, allowing you to use familiar OpenAI libraries or frameworks like LangChain without significant changes. This flexibility lets you switch between local open-source LLMs and OpenAI's public service with minimal effort.

In the following sections, I will introduce several inference engines, beginning with foundational tools like llama.cpp, optimized for high performance, and moving to user-friendly options like Ollama and production-grade solutions such as vLLM. I will also cover consumer-focused alternatives, including LocalAI (a simplified wrapper for engines like llama.cpp or vLLM), GPT4All, and LM Studio, which are notable for their intuitive user interfaces. These options will help you select the best engine based on your hardware, experience, and project requirements.

As shown in <FigRef figs="E.1">Figure E.1</FigRef>, which serves as a guide for this section, llama.cpp and vLLM are foundational backends for many inference engines. Higher-level tools like Ollama, llamafile, and LocalAI, along with user-friendly engines such as GPT4All and LM Studio, are built on llama.cpp. Meanwhile, vLLM functions independently, with LocalAI being the only tool currently building on it.

</template>
<template #vi>

Chạy một LLM mở trên phần cứng phổ thông thực tế nhất bằng một engine suy luận. Các engine này host mô hình cục bộ và xử lý request từ ứng dụng client, thường qua các binding gốc cho các ngôn ngữ như Python, JavaScript, Java, C++, Go hay Rust. Nhiều engine suy luận cũng kèm một HTTP server cục bộ với các endpoint tương thích OpenAI REST API, cho phép bạn dùng các thư viện OpenAI quen thuộc hay framework như LangChain mà không đổi nhiều. Linh hoạt này giúp bạn chuyển qua lại giữa LLM mở cục bộ và dịch vụ công cộng của OpenAI với ít công sức.

Ở các mục sau, tôi sẽ giới thiệu vài engine suy luận, bắt đầu với các tool nền như llama.cpp tối ưu cho hiệu năng cao, rồi tới các lựa chọn thân thiện như Ollama và các giải pháp cấp production như vLLM. Tôi cũng sẽ bàn các lựa chọn hướng người dùng phổ thông, gồm LocalAI (một wrapper đơn giản cho các engine như llama.cpp hay vLLM), GPT4All và LM Studio vốn nổi bật nhờ giao diện trực quan. Các lựa chọn này sẽ giúp bạn chọn engine tốt nhất dựa trên phần cứng, kinh nghiệm và yêu cầu project.

Như <FigRef figs="E.1">hình E.1</FigRef> cho thấy — vốn làm kim chỉ nam cho mục này — llama.cpp và vLLM là các backend nền cho nhiều engine suy luận. Các tool bậc cao như Ollama, llamafile và LocalAI, cùng các engine thân thiện như GPT4All và LM Studio, đều dựng trên llama.cpp. Trong khi đó, vLLM vận hành độc lập, với LocalAI là tool duy nhất hiện dựng trên nó.

</template>
</Parallel>

<figure id="fig-E-1" data-figs="E.1">
  <img src="/figs/ch19/fig-E-1.jpg" alt="Fig. E.1 Lineage of local inference engines" />
  <figcaption><strong>Fig. E.1</strong> Lineage and functionality of local inference engines<br><strong>Hình E.1</strong> Dòng dõi và chức năng của các engine suy luận cục bộ</figcaption>
</figure>

<Parallel>
<template #en>

Let's start our tour with llama.cpp.

</template>
<template #vi>

Ta hãy bắt đầu tour với llama.cpp.

</template>
</Parallel>

## <span class="hh-en">E.4.1 Llama.cpp</span> <span class="hh-vi">E.4.1 Llama.cpp</span>

<Parallel>
<template #en>

llama.cpp was one of the first engines designed to run open-source models efficiently on consumer hardware. Initially developed to support the LLaMA model using 4-bit integer quantization for Apple silicon GPUs, it has since expanded to support Linux, Windows (x86 processors), and even Raspberry Pi. It now handles a wide range of quantized models, including Mistral, Gemma, Phi and Falcon. It supports 2-bit to 8-bit integer quantization and offers bindings for Python, Java, C#, Go, Scala, and Ruby.

</template>
<template #vi>

llama.cpp là một trong các engine đầu tiên thiết kế để chạy mô hình mở hiệu quả trên phần cứng phổ thông. Ban đầu phát triển để hỗ trợ mô hình LLaMA bằng lượng tử hóa số nguyên 4-bit cho GPU Apple silicon, nó sau đó đã mở rộng hỗ trợ Linux, Windows (chip x86), thậm chí Raspberry Pi. Giờ nó xử lý nhiều loại mô hình đã lượng tử, gồm Mistral, Gemma, Phi và Falcon. Nó hỗ trợ lượng tử hóa số nguyên từ 2-bit tới 8-bit và có binding cho Python, Java, C#, Go, Scala và Ruby.

</template>
</Parallel>

### <span class="hh-en">Setting up llama.cpp</span> <span class="hh-vi">Thiết lập llama.cpp</span>

<Parallel>
<template #en>

To use llama.cpp, follow these steps:

1. **Build the Executable:** Download the source code from GitHub and build it using your preferred strategy, such as make, CMake, Zig, or gmake. Advanced build options include Metal, MPI, and BLAS for enhanced performance.
2. **Prepare the Model Weights:** Obtain a quantized version of the model (e.g., Mistral-7B-Instruct-v0.2-GGUF) from Hugging Face or generate it using GitHub instructions. Ensure the model fits within your system's disk and RAM capacity.
3. **Run Inference:** Execute the inference command, pointing to the quantized model file:

</template>
<template #vi>

Để dùng llama.cpp, hãy làm theo các bước:

1. **Build file chạy (Build the Executable):** Tải mã nguồn từ GitHub và build nó bằng chiến lược ưa thích như make, CMake, Zig hay gmake. Các lựa chọn build nâng cao gồm Metal, MPI và BLAS cho hiệu năng tăng cường.
2. **Chuẩn bị trọng số mô hình (Prepare the Model Weights):** Lấy một bản lượng tử của mô hình (ví dụ Mistral-7B-Instruct-v0.2-GGUF) từ Hugging Face hay sinh nó theo hướng dẫn GitHub. Hãy chắc mô hình vừa với đĩa và RAM hệ thống.
3. **Chạy suy luận (Run Inference):** Hãy chạy lệnh suy luận, trỏ tới file mô hình đã lượng tử:

</template>
</Parallel>

```console
./main -m ./models/mistral-7b-instruct-v0.2.Q2_K.gguf -p "How many Greek temples are in Paestum?"
```

<Parallel>
<template #en>

::: info NOTE
For detailed instructions, refer to the official GitHub page: `https://github.com/ggerganov/llama.cpp`.
:::

</template>
<template #vi>

::: info LƯU Ý
Để biết hướng dẫn chi tiết, hãy tham khảo trang GitHub chính thức: `https://github.com/ggerganov/llama.cpp`.
:::

</template>
</Parallel>

### <span class="hh-en">Python bindings</span> <span class="hh-vi">Binding Python</span>

<Parallel>
<template #en>

If you prefer a higher-level API, links to relevant bindings are available on the llama.cpp GitHub page. Before installation, review both the llama.cpp documentation and the selected bindings' documentation to prevent redundant setup.

To install the Python bindings from PyPI, use the following command:

</template>
<template #vi>

Nếu bạn thích một API bậc cao hơn, các liên kết tới các binding liên quan có trên trang GitHub llama.cpp. Trước khi cài, hãy xem cả tài liệu llama.cpp lẫn tài liệu của binding đã chọn để tránh dựng thừa.

Để cài binding Python từ PyPI, hãy dùng lệnh sau:

</template>
</Parallel>

```console
pip install llama-cpp-python
```

<Parallel>
<template #en>

This command not only downloads the library but also tries to build llama.cpp from source using CMake and your system's C compiler. For GPU support, follow additional instructions and configurations.

After setup, you can use Python to interact with your local quantized LLM instance. Listing E.2 shows an adapted example from the official llama-cpp-python bindings documentation.

**Listing E.2 Executing prompts against a local quantized Mistral-7B-Instruct instance**

</template>
<template #vi>

Lệnh này không chỉ tải thư viện mà còn cố build llama.cpp từ mã nguồn bằng CMake và trình biên dịch C của hệ thống. Muốn hỗ trợ GPU, hãy làm theo các hướng dẫn và cấu hình thêm.

Sau khi dựng, bạn có thể dùng Python để tương tác với instance LLM lượng tử cục bộ. Liệt kê E.2 cho một ví dụ phỏng theo tài liệu chính thức của binding llama-cpp-python.

**Liệt kê E.2 Chạy prompt với một instance Mistral-7B-Instruct lượng tử cục bộ**

</template>
</Parallel>

```python
### Adapted from official documentation at
### https://github.com/abetlen/llama-cpp-python
from llama_cpp import Llama
llm = Llama(
    model_path="./models/mistral-7b-instruct-v0.2.Q2_K.gguf"
)
output = llm(
    "Q: What are the planets in the solar system? A: ",  # Prompt
    max_tokens=32,  # Generate up to 32 tokens [...]
    stop=["Q:", "\n"],  # Stop generating just before the model would [...]
    echo=True  # Echo the prompt back in the output
)
print(output)
```

<Parallel>
<template #en>

You get the following output:

</template>
<template #vi>

Bạn được kết quả sau:

</template>
</Parallel>

```json
{
    "id": "cmpl-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "object": "text_completion",
    "created": 1679561337,
    "model": "./models/mistral-7b-instruct-v0.2.Q2_K.gguf",
    "choices": [
        {
            "text": "Q: Name the planets in the solar system? A: Mercury, Venus, Earth [...]",
            "index": 0,
            "logprobs": None,
            "finish_reason": "stop"
        }
    ],
    "usage": {
        "prompt_tokens": 14,
        "completion_tokens": 28,
        "total_tokens": 42
    }
}
```

### <span class="hh-en">LangChain integration</span> <span class="hh-vi">Tích hợp LangChain</span>

<Parallel>
<template #en>

LangChain's LlamaCpp client can connect directly to a quantized local instance of Llama-based models, provided you have installed the llama-cpp-python library (`https://github.com/abetlen/llama-cpp-python`):

</template>
<template #vi>

Client LlamaCpp của LangChain có thể nối trực tiếp tới một instance cục bộ lượng tử của các mô hình họ Llama, miễn là bạn đã cài thư viện llama-cpp-python (`https://github.com/abetlen/llama-cpp-python`):

</template>
</Parallel>

```python
from langchain_community.llms import LlamaCpp
llm = LlamaCpp(model_path="./models/llama-2-7b-chat.ggmlv3.q2_K.bin")
```

### <span class="hh-en">OpenAI API compatible endpoints</span> <span class="hh-vi">Endpoint tương thích OpenAI API</span>

<Parallel>
<template #en>

llama.cpp includes a local HTTP server that provides OpenAI REST API-compatible endpoints. To try it out, you can use the `curl` script or Python examples from section E.3.3, ensuring the port number and model name are correctly configured.

While detailed installation and setup instructions for llama.cpp are not included here, it is important to understand its basics. Many of the local inference engines discussed later are built on llama.cpp or draw inspiration from its design. Next, I'll introduce Ollama.

</template>
<template #vi>

llama.cpp kèm một HTTP server cục bộ cung cấp các endpoint tương thích OpenAI REST API. Để thử, bạn có thể dùng script `curl` hay các ví dụ Python từ mục E.3.3, bảo đảm số cổng và tên mô hình cấu hình đúng.

Dù hướng dẫn cài và dựng chi tiết cho llama.cpp không có ở đây, điều quan trọng là hiểu căn bản của nó. Nhiều engine suy luận cục bộ bàn sau dựng trên llama.cpp hay lấy cảm hứng từ thiết kế của nó. Tiếp theo, tôi sẽ giới thiệu Ollama.

</template>
</Parallel>

## <span class="hh-en">E.4.2 Ollama</span> <span class="hh-vi">E.4.2 Ollama</span>

<Parallel>
<template #en>

Ollama is a hosting environment for open-source LLMs, available for Windows, macOS, and Linux. Unlike llama.cpp, Ollama does not require you to build executables from source; installation packages are readily available.

</template>
<template #vi>

Ollama là một môi trường host cho LLM mở, có cho Windows, macOS và Linux. Không như llama.cpp, Ollama không đòi bạn build file chạy từ mã nguồn; các gói cài đặt có sẵn.

</template>
</Parallel>

### <span class="hh-en">Interactive mode</span> <span class="hh-vi">Chế độ tương tác</span>

<Parallel>
<template #en>

After downloading and installing Ollama from the Ollama.ai homepage (`https://ollama.ai`), launch the Ollama client (in Windows, launch it from the Start menu). This opens a terminal (or PowerShell window on Windows), where you can immediately run an LLM using the following command:

</template>
<template #vi>

Sau khi tải và cài Ollama từ trang chủ Ollama.ai (`https://ollama.ai`), hãy khởi động client Ollama (trên Windows, mở nó từ Start menu). Việc này mở một terminal (hay cửa sổ PowerShell trên Windows), nơi bạn có thể chạy ngay một LLM bằng lệnh sau:

</template>
</Parallel>

```console
ollama run mistral
```

<Parallel>
<template #en>

This command downloads a quantized version of the selected model (Mistral in this example) from the remote Ollama library. The terminal will display the download progress, as shown in <FigRef figs="E.2">Figure 11.2</FigRef>.

</template>
<template #vi>

Lệnh này tải một bản lượng tử của mô hình đã chọn (Mistral trong ví dụ này) từ thư viện Ollama từ xa. Terminal sẽ hiển thị tiến trình tải như trong <FigRef figs="E.2">hình 11.2</FigRef>.

</template>
</Parallel>

<figure id="fig-E-2" data-figs="E.2">
  <img src="/figs/ch19/fig-E-2.jpg" alt="Fig. 11.2 Ollama terminal installing Mistral" />
  <figcaption><strong>Fig. 11.2</strong> Screenshot of ollama terminal while installing the Mistral LLM<br><strong>Hình 11.2</strong> Ảnh chụp terminal ollama khi đang cài LLM Mistral</figcaption>
</figure>

<Parallel>
<template #en>

At this stage, you can send a prompt and receive a response, as shown below (note the response may be slow):

</template>
<template #vi>

Ở chặng này, bạn có thể gửi một prompt và nhận câu trả lời như dưới đây (lưu ý câu trả lời có thể chậm):

</template>
</Parallel>

```text
>>> How many Greek temples are in Paestum?
There are three Greek temples in Paestum, which is a town on the coast of [...]

1. Temple of Hera I (also known as the Basilica) - This temple was built around [...] the
goddess Hera. It is the largest and most impressive of the three temples in [...]
2. Temple of Neptune - This temple was also built around 550 BC and is dedicated [...] (to
Neptune in Roman mythology). It is smaller than the Temple of Hera I, but it [...]
3. Temple of Athena - This temple was built around 460 BC and is dedicated to [...] the
smallest of the three temples and is incomplete due to damage sustained during [...]

All three temples are well-preserved and are a popular tourist destination.
Site.
```

<Parallel>
<template #en>

Ollama natively supports several popular open-source LLMs, including Llama, Phi, and Gemma. You can browse the available models on the library page: `https://ollama.com/library`. To run a GGUF model from another source, such as Hugging Face, copy the model to a local folder and import it following the instructions in the Ollama documentation.

</template>
<template #vi>

Ollama hỗ trợ gốc vài LLM mở phổ biến, gồm Llama, Phi và Gemma. Bạn có thể duyệt các mô hình hiện có ở trang thư viện: `https://ollama.com/library`. Muốn chạy một mô hình GGUF từ nguồn khác như Hugging Face, hãy chép mô hình vào một thư mục cục bộ và import nó theo hướng dẫn trong tài liệu Ollama.

</template>
</Parallel>

### <span class="hh-en">Server mode</span> <span class="hh-vi">Chế độ server</span>

<Parallel>
<template #en>

Once the server is running, it exposes a REST API on port 11434, ready to accept requests for LLM interactions.

::: info Note
Ollama's REST API endpoints are proprietary and not compatible with OpenAI's specifications. Code examples from earlier sections cannot be used directly.
:::

Below is an example using Ollama's API from curl (or Postman, if you prefer).

</template>
<template #vi>

Khi server đang chạy, nó phơi một REST API ở cổng 11434, sẵn nhận request tương tác LLM.

::: info Lưu ý
Các endpoint REST API của Ollama là độc quyền và không tương thích với đặc tả của OpenAI. Các ví dụ code từ các mục trước không dùng thẳng được.
:::

Dưới đây là một ví dụ dùng API của Ollama từ curl (hay Postman nếu bạn thích).

</template>
</Parallel>

```console
curl http://localhost:11434/api/generate -d '{
    "model": "mistral",
    "prompt":"How many Greek temples are in Paestum?"
}'
```

<Parallel>
<template #en>

By default, the output streams one word at a time, each included in a separate JSON object, as shown below:

</template>
<template #vi>

Mặc định, output stream từng từ một, mỗi từ trong một đối tượng JSON riêng như dưới đây:

</template>
</Parallel>

```json
{
    "model": "mistral",
    "created_at": "2024-12-28T11:52:26.1375731Z",
    "response": " There",
    "done": false
}
{
    "model": "mistral",
    "created_at": "2024-12-28T11:52:26.5276658Z",
    "response": " are",
    "done": false
}
{
    "model": "mistral",
    "created_at": "2024-12-28T11:52:26.9259504Z",
    "response": " three",
    "done": false
}
…
```

<Parallel>
<template #en>

If you prefer to wait for the full response, you must set the "stream" attribute to false:

</template>
<template #vi>

Nếu bạn muốn đợi câu trả lời đầy đủ, bạn phải đặt thuộc tính "stream" thành false:

</template>
</Parallel>

```console
curl http://localhost:11434/api/generate -d '{
    "model": "mistral",
    "prompt":"How many Greek temples are in Paestum?",
    "stream": false
}'
```

<Parallel>
<template #en>

You will get a single response object:

</template>
<template #vi>

Bạn sẽ được một đối tượng trả lời duy nhất:

</template>
</Parallel>

```json
{
    "model": "mistral",
    "created_at": "2024-12-28T13:07:03.1862002Z",
    "response": " There are three Doric temples in Paestum, located in the modern-day [...]",
    "done": true,
    "done_reason": "stop",
    "context": [
        3,
        29473,
        … SHORTENED,
        1102,
        29499
    ],
    "total_duration": 40777816100,
    "load_duration": 13459239600,
    "prompt_eval_count": 16,
    "prompt_eval_duration": 1454000000,
    "eval_count": 123,
    "eval_duration": 25791000000
}
```

<Parallel>
<template #en>

This is a request to the /chat endpoint, using a payload format compatible with OpenAI's corresponding request structure:

</template>
<template #vi>

Đây là một request tới endpoint /chat, dùng định dạng payload tương thích với cấu trúc request tương ứng của OpenAI:

</template>
</Parallel>

```console
curl http://localhost:11434/api/chat -d '{
    "model": "mistral",
    "messages": [
        { "role": "system", "content": "You are a helpful AI assistant" },
        { "role": "user", "content": "How many Greek temples are there in Paestum?" }
    ],
    "temperature":0.7
}'
```

<Parallel>
<template #en>

These API calls allow interaction with the LLM using any programming language. However, for Python or JavaScript, you can use libraries provided by Ollama that wrap the low-level REST API, simplifying client development.

</template>
<template #vi>

Các gọi API này cho phép tương tác với LLM bằng bất kỳ ngôn ngữ lập trình nào. Tuy nhiên, với Python hay JavaScript, bạn có thể dùng các thư viện do Ollama cung cấp để bọc REST API bậc thấp, giúp phát triển client đơn giản hơn.

</template>
</Parallel>

### <span class="hh-en">Native Python library</span> <span class="hh-vi">Thư viện Python gốc</span>

<Parallel>
<template #en>

To get started, install the Ollama Python library:

</template>
<template #vi>

Để bắt đầu, hãy cài thư viện Python Ollama:

</template>
</Parallel>

```console
pip install ollama
```

<Parallel>
<template #en>

You can then interact with the LLM's /chat endpoint as shown:

</template>
<template #vi>

Rồi bạn có thể tương tác với endpoint /chat của LLM như sau:

</template>
</Parallel>

```python
import ollama
response = ollama.chat(model='mistral', messages=[
    { "role": "system", "content": "You are an helpful AI assistant" },
    { "role": "user", "content": "How many Greek temples are in Paestum?" }
])
print(response['message']['content'])
```

<Parallel>
<template #en>

Alternatively, you can send instructions to the /generate endpoint:

</template>
<template #vi>

Hoặc bạn có thể gửi hướng dẫn tới endpoint /generate:

</template>
</Parallel>

```python
ollama.generate(model='mistral', prompt='How many Greek temples are in Paestum?')
```

<Parallel>
<template #en>

To enable streaming responses, set stream=True in the chat or generate call.

If you need to specify a custom host or timeout, create a Client object:

</template>
<template #vi>

Muốn bật câu trả lời stream, hãy đặt stream=True trong gọi chat hay generate.

Nếu bạn cần chỉ định host hay timeout tùy chỉnh, hãy tạo một đối tượng Client:

</template>
</Parallel>

```python
from ollama import Client
client = Client(host='http://mylocalserver:8000')
response = client.chat(model='mistral', messages=[
    { "role": "system", "content": "You are an helpful AI assistant" },
    { "role": "user", "content": "How many Greek temples are in Paestum?" }
])
```

<Parallel>
<template #en>

For asynchronous execution, use AsyncClient with asyncio:

</template>
<template #vi>

Muốn chạy bất đồng bộ, hãy dùng AsyncClient với asyncio:

</template>
</Parallel>

```python
import asyncio
from ollama import AsyncClient

async def chat():
    message = {'role': 'user', 'content': 'How many Greek temples are in Paestum?'}
    response = await AsyncClient().chat(model='mistral', messages=[message])
    print(response['message']['content'])

asyncio.run(chat())
```

### <span class="hh-en">LangChain integration</span> <span class="hh-vi">Tích hợp LangChain</span>

<Parallel>
<template #en>

LangChain provides a wrapper for the Ollama Python library, integrating it with LangChain interfaces such as the Runnable interface. Below is an example of re-implementing a basic synchronous LLM invocation using LangChain:

</template>
<template #vi>

LangChain có một wrapper cho thư viện Python Ollama, tích hợp nó với các giao diện LangChain như giao diện Runnable. Dưới đây là ví dụ cài lại một gọi LLM đồng bộ cơ bản bằng LangChain:

</template>
</Parallel>

```python
from langchain_community.llms import Ollama
ollama = Ollama(model='mistral')

query = 'How many Greek temples are in Paestum?'
response = llm.invoke(query)
print(response)
```

<Parallel>
<template #en>

To handle streaming responses, you can use the following approach:

</template>
<template #vi>

Muốn xử lý câu trả lời stream, bạn có thể dùng cách sau:

</template>
</Parallel>

```python
for chunks in llm.stream(query):
    print(chunks)
```

<Parallel>
<template #en>

For more information, I recommend consulting the Ollama documentation on GitHub. It includes community-driven integrations, such as web and desktop UIs, terminal plugins for Emacs and Vim, and other useful extensions.

Ollama is designed to help you explore open-source models locally. If you decide to move beyond a proof of concept on a Linux system and build a production-grade solution using non-quantized LLMs on powerful GPU hardware, potentially in the cloud, consider exploring vLLM. While vLLM is not specifically for consumer-grade hardware, it demonstrates the capabilities of inference engines designed to host open-source models of any size on various types of hardware.

</template>
<template #vi>

Để biết thêm, tôi khuyên tham khảo tài liệu Ollama trên GitHub. Nó gồm các tích hợp dẫn bởi cộng đồng như UI web và desktop, plugin terminal cho Emacs và Vim, cùng các mở rộng hữu ích khác.

Ollama thiết kế để giúp bạn khám phá các mô hình mở cục bộ. Nếu bạn quyết vượt khỏi proof of concept trên hệ Linux và xây một giải pháp cấp production bằng LLM không lượng tử trên phần cứng GPU mạnh, có thể trên cloud, hãy cân nhắc khám phá vLLM. Dù vLLM không dành riêng cho phần cứng phổ thông, nó cho thấy năng lực của các engine suy luận thiết kế để host mô hình mở mọi cỡ trên nhiều loại phần cứng.

</template>
</Parallel>

## <span class="hh-en">E.4.3 vLLM</span> <span class="hh-vi">E.4.3 vLLM</span>

<Parallel>
<template #en>

vLLM is a high-performance Python library for LLM inference, built on a C++ core and CUDA binaries. It targets Linux systems and high-grade GPUs, including V100, T4, RTX20xx, A100, L4, and H100. According to the official web page (`https://docs.vllm.ai`), vLLM offers the following advanced performance features:

- **High-Throughput Serving:** State-of-the-art inference speed.
- **PagedAttention:** Efficient memory management for attention key and value data.
- **Continuous Batching:** Dynamically batches incoming requests for better efficiency.
- **CUDA/HIP Graph Execution:** Speeds up model execution.
- **Quantization Support:** Includes GPTQ, AWQ, and SqueezeLLM methods.

vLLM is designed with flexibility and usability in mind. Key features include:

- **HuggingFace Integration:** Seamless support for popular HuggingFace models.
- **Advanced Decoding Algorithms:** Supports parallel sampling, beam search, and other methods.
- **Tensor Parallelism:** Enables distributed inference across multiple GPUs.
- **Streaming Outputs:** Provides real-time response generation.
- **OpenAI-Compatible API:** Allows easy integration with existing applications.
- **GPU Support:** Works with both NVIDIA and AMD GPUs.

vLLM supports a variety of architectures, including BLOOM, Falcon, GPT-J, GPT-NeoX, Vicuna, LLaMA, and Mistral. While it can handle quantized models, vLLM is optimized for larger model versions, such as LLaMA-2-70B-hf and Falcon-180B. For a detailed list of supported models, refer to the Supported Models section of the vLLM documentation.

</template>
<template #vi>

vLLM là một thư viện Python hiệu năng cao cho suy luận LLM, dựng trên lõi C++ và binary CUDA. Nó nhắm hệ Linux và GPU cao cấp, gồm V100, T4, RTX20xx, A100, L4 và H100. Theo trang chính thức (`https://docs.vllm.ai`), vLLM cho các tính năng hiệu năng nâng cao sau:

- **Phục vụ thông lượng cao (High-Throughput Serving):** Tốc độ suy luận tân tiến.
- **PagedAttention:** Quản lý bộ nhớ hiệu quả cho dữ liệu key và value của attention.
- **Batch liên tục (Continuous Batching):** Gom động các request tới cho hiệu quả hơn.
- **Chạy đồ thị CUDA/HIP (CUDA/HIP Graph Execution):** Tăng tốc chạy mô hình.
- **Hỗ trợ lượng tử hóa (Quantization Support):** Gồm các phương pháp GPTQ, AWQ và SqueezeLLM.

vLLM thiết kế chú trọng linh hoạt và dễ dùng. Các tính năng chính gồm:

- **Tích hợp HuggingFace:** Hỗ trợ liền mạch các mô hình HuggingFace phổ biến.
- **Thuật toán giải mã nâng cao:** Hỗ trợ lấy mẫu song song, beam search và các phương pháp khác.
- **Song song tensor (Tensor Parallelism):** Cho suy luận phân tán qua nhiều GPU.
- **Output stream:** Cho sinh câu trả lời thời gian thực.
- **API tương thích OpenAI:** Cho tích hợp dễ với ứng dụng hiện có.
- **Hỗ trợ GPU:** Chạy với cả GPU NVIDIA lẫn AMD.

vLLM hỗ trợ nhiều kiến trúc, gồm BLOOM, Falcon, GPT-J, GPT-NeoX, Vicuna, LLaMA và Mistral. Dù xử lý được mô hình lượng tử, vLLM tối ưu cho các bản mô hình lớn hơn như LLaMA-2-70B-hf và Falcon-180B. Muốn danh sách chi tiết các mô hình hỗ trợ, hãy xem mục Supported Models trong tài liệu vLLM.

</template>
</Parallel>

### <span class="hh-en">Installation</span> <span class="hh-vi">Cài đặt</span>

<Parallel>
<template #en>

To install vLLM, ensure you are using Linux with one of the recommended high-grade GPUs. It is best to use a dedicated virtual environment created with venv. Install the library with:

</template>
<template #vi>

Để cài vLLM, hãy chắc bạn dùng Linux với một trong các GPU cao cấp khuyên dùng. Tốt nhất nên dùng một môi trường ảo riêng tạo bằng venv. Hãy cài thư viện bằng:

</template>
</Parallel>

```console
pip install vllm
```

<Parallel>
<template #en>

Once installed, you can activate the server mode.

</template>
<template #vi>

Khi đã cài, bạn có thể bật chế độ server.

</template>
</Parallel>

### <span class="hh-en">Server mode</span> <span class="hh-vi">Chế độ server</span>

<Parallel>
<template #en>

Start a local OpenAI-compatible HTTP server with the following command in a separate terminal:

</template>
<template #vi>

Hãy khởi động một HTTP server cục bộ tương thích OpenAI bằng lệnh sau trong một terminal riêng:

</template>
</Parallel>

```console
$ python -m vllm.entrypoints.openai.api_server --model mistralai/Mistral-7B-v0.1
```

<Parallel>
<template #en>

This will download the model from Hugging Face (if not already downloaded) and activate an HTTP server on port 8000, exposing OpenAI-compatible endpoints.

</template>
<template #vi>

Lệnh này sẽ tải mô hình từ Hugging Face (nếu chưa tải) và bật một HTTP server ở cổng 8000, phơi các endpoint tương thích OpenAI.

</template>
</Parallel>

### <span class="hh-en">OpenAI REST API compatible endpoints</span> <span class="hh-vi">Endpoint tương thích OpenAI REST API</span>

<Parallel>
<template #en>

Refer to section E.3.3 for examples of curl, Python, and LangChain code that you can use with vLLM. Ensure you set the port to 8000 and use the correct model name. Consult the vLLM documentation for further details.

</template>
<template #vi>

Hãy xem mục E.3.3 để có ví dụ code curl, Python và LangChain dùng được với vLLM. Hãy chắc đặt cổng là 8000 và dùng đúng tên mô hình. Hãy tham khảo tài liệu vLLM để biết thêm.

</template>
</Parallel>

### <span class="hh-en">Offline batched inference</span> <span class="hh-vi">Suy luận offline theo batch</span>

<Parallel>
<template #en>

vLLM offers a unique capability for high-performance offline batched inference, allowing you to process multiple requests in a single operation. This feature sets it apart from other local inference engines. To use it, import the LLM and SamplingParams modules, create a list of prompts, and process them using an LLM instance. The results can be iterated and reviewed, as shown in Listing E.3.

**Listing E.3 vLLM offline batched inference**

</template>
<template #vi>

vLLM có một năng lực độc đáo cho suy luận batch offline hiệu năng cao, cho phép bạn xử lý nhiều request trong một thao tác. Tính năng này khiến nó khác các engine suy luận cục bộ khác. Muốn dùng, hãy import các module LLM và SamplingParams, tạo một danh sách prompt và xử lý chúng bằng một instance LLM. Các kết quả có thể lặp và xem lại như trong liệt kê E.3.

**Liệt kê E.3 Suy luận batch offline bằng vLLM**

</template>
</Parallel>

```python
from vllm import LLM, SamplingParams

prompts = [  # A
    "How many temples are there in Paestum?",
    "Who built the aqueduct in Segovia?",
    "Is LeBron James better than Michael Jordan?",
    "Summarize the Lord of The Rings in three sentences.",
]
sampling_params = SamplingParams(temperature=0.7, top_p=0.95)  # B

llm = LLM(model="mistralai/Mistral-7B-v0.1")  # C

outputs = llm.generate(prompts, sampling_params)  # D

for output in outputs:  # E
    prompt = output.prompt
    llm_response = output.outputs[0].text
    print(f"Prompt: {prompt!r}, LLM response: {llm_response!r}")
```

<Parallel>
<template #en>

After presenting the advanced capabilities of vLLM, designed for deploying open-source LLMs in professional production environments, I will now return to exploring local inference engines built for consumer-grade hardware.

</template>
<template #vi>

Sau khi trình bày các năng lực nâng cao của vLLM vốn thiết kế để triển khai LLM mở trong môi trường production chuyên nghiệp, giờ tôi sẽ quay lại khám phá các engine suy luận cục bộ dựng cho phần cứng phổ thông.

</template>
</Parallel>
