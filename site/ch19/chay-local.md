---
title: "E.3 Considerations on running open-source LLMs locally"
description: "Phần cứng, lượng tử hóa và tương thích OpenAI REST API."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lợi ích LLM mở</span><span class=\"nav-en\">Benefits of Open-Source LLMs</span></span>"
  link: "/ch19/loi-ich-llm-mo"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Engine suy luận (1)</span><span class=\"nav-en\">Local Inference Engines (1)</span></span>"
  link: "/ch19/engine-suy-luan-1"
---

# <span class="hh-en">E.3 Considerations on running open-source LLMs locally</span> <span class="hh-vi">E.3 Lưu ý khi chạy LLM mã nguồn mở cục bộ</span>

<Parallel>
<template #en>

Large language models operate in two main phases: training and inference. During training, the model learns patterns from the training set, adjusting its weights (parameters). These weights are then used during inference to make predictions or respond to new inputs. Open-source LLM weights are usually easy to access, often available on platforms like Hugging Face or through tools like LM Studio or Ollama. Running the inference phase locally requires suitable hardware. This section covers hardware requirements and how modern techniques such as quantization make it feasible to run models even on consumer-grade machines. An important consideration when hosting an LLM locally is whether it provides an OpenAI-compatible API, such as a REST API. Using OpenAI during the Proof of Concept (PoC) phase and transitioning to an open-source LLM later can reduce costs or address privacy concerns. If the inference engine supports an OpenAI-compatible API, you can switch seamlessly to production without rewriting or retesting code.

</template>
<template #vi>

Mô hình ngôn ngữ lớn vận hành ở hai pha chính: huấn luyện và suy luận. Trong huấn luyện, mô hình học các mẫu từ tập huấn luyện, điều chỉnh trọng số (tham số). Các trọng số này sau đó dùng lúc suy luận để dự đoán hay đáp lại input mới. Trọng số LLM mở thường dễ lấy, hay có trên các nền tảng như Hugging Face hay qua các tool như LM Studio hay Ollama. Chạy pha suy luận cục bộ đòi phần cứng phù hợp. Mục này bàn yêu cầu phần cứng và cách các kỹ thuật hiện đại như lượng tử hóa giúp chạy mô hình được ngay cả trên máy phổ thông. Một lưu ý quan trọng khi host một LLM cục bộ là nó có cho một API tương thích OpenAI như REST API không. Dùng OpenAI trong pha Proof of Concept (PoC) rồi chuyển sang LLM mở sau có thể giảm chi phí hay xử lý lo ngại riêng tư. Nếu engine suy luận hỗ trợ một API tương thích OpenAI, bạn có thể chuyển mượt sang production mà không viết lại hay kiểm thử lại code.

</template>
</Parallel>

## <span class="hh-en">E.3.1 Limitations of consumer hardware</span> <span class="hh-vi">E.3.1 Hạn chế của phần cứng phổ thông</span>

<Parallel>
<template #en>

Hosting a large LLM in production demands powerful hardware. For example, Llama-70B requires 140GB of RAM and disk space when loaded in single-precision (float16). High-end GPUs, such as NVIDIA's A100 (priced at $10,000 or more), are essential for efficient inference. Cloud options are available, but they are expensive, costing about $1.50 per hour for A100 rentals.

For local experimentation, however, consumer hardware can still be viable. Techniques like quantization and specialized inference engines reduce the hardware burden, enabling LLMs to run on laptops or desktops with as little as 16GB or 32GB of RAM and no dedicated GPU. These methods make it possible to explore LLM functionality on modest machines.

</template>
<template #vi>

Host một LLM lớn ở production đòi phần cứng mạnh. Ví dụ, Llama-70B cần 140GB RAM và đĩa khi tải ở đơn chính xác (float16). Các GPU cao cấp như A100 của NVIDIA (giá từ $10.000 trở lên) rất thiết yếu cho suy luận hiệu quả. Các lựa chọn cloud có sẵn nhưng đắt, tốn khoảng $1,50 mỗi giờ thuê A100.

Tuy nhiên, để thử nghiệm cục bộ, phần cứng phổ thông vẫn dùng được. Các kỹ thuật như lượng tử hóa và engine suy luận chuyên giảm gánh phần cứng, cho phép LLM chạy trên laptop hay desktop chỉ với 16GB hay 32GB RAM và không cần GPU rời. Các phương pháp này giúp khám phá chức năng LLM trên các máy khiêm tốn.

</template>
</Parallel>

## <span class="hh-en">E.3.2 Quantization</span> <span class="hh-vi">E.3.2 Lượng tử hóa</span>

<Parallel>
<template #en>

Quantization reduces LLM size by lowering the precision of weights, trading some accuracy for faster and more efficient inference. Large models typically use 16-bit or 32-bit floating-point precision (2 to 4 bytes per parameter). Quantization compresses this to 4-bit integer precision (0.5 bytes per parameter). Quantization offers a balance between size, speed, and accuracy. For example, LLAMA-2-7B, originally 13.5GB with 16-bit precision, can be reduced to 3.9GB with 4-bit quantization, allowing it to run on modest laptops.

The most common quantization techniques used are:

- **Post-Training Quantization (PTQ):** Applied after training; simpler but may reduce accuracy.
- **Quantization-Aware Training (QAT):** Integrated during training for better accuracy but more complex.
- **GPTQ:** Combines GPT with PTQ techniques.
- **NF4:** Uses 4-bit Normal Float precision, often outperforming standard 4-bit integer quantization.
- **GGML and GGUF:** Tools by Georgi Gerganov for running models on CPUs. GGUF, an enhanced version, supports a wider range of open-source models.

Some quantization tools like bitsandbytes (by Tim Dettmers) are available through Python's pip install and are well-documented on Hugging Face. Quantized models can be found on Hugging Face by searching terms like GGML or GGUF, or directly through inference engines such as Ollama or LM Studio.

::: info TIP
For a deeper dive into quantization, check out the following blog posts "What are Quantized LLMs" by Miguel Carreira Neves (`https://www.tensorops.ai/post/what-are-quantized-llms`) and "How is llama.cpp possible?" by Finbarr Timbers (`https://finbarr.ca/how-is-llama-cpp-possible`)
:::

Modern advancements in quantization and optimized engines have significantly lowered the barrier to running open-source LLMs locally, making them accessible even for users with limited hardware, especially for learning and experimentation.

</template>
<template #vi>

Lượng tử hóa (quantization) giảm cỡ LLM bằng cách hạ độ chính xác của trọng số, đánh đổi chút chính xác lấy suy luận nhanh và hiệu quả hơn. Mô hình lớn thường dùng độ chính xác dấu phẩy động 16-bit hay 32-bit (2 tới 4 byte mỗi tham số). Lượng tử hóa nén xuống độ chính xác số nguyên 4-bit (0,5 byte mỗi tham số). Lượng tử hóa cho cân bằng giữa cỡ, tốc độ và chính xác. Ví dụ, LLAMA-2-7B vốn 13,5GB ở độ chính xác 16-bit có thể giảm xuống 3,9GB với lượng tử hóa 4-bit, cho phép nó chạy trên laptop khiêm tốn.

Các kỹ thuật lượng tử hóa phổ biến nhất là:

- **Lượng tử hóa sau huấn luyện (Post-Training Quantization, PTQ):** Áp dụng sau huấn luyện; đơn giản hơn nhưng có thể giảm chính xác.
- **Huấn luyện nhận thức lượng tử (Quantization-Aware Training, QAT):** Tích hợp trong huấn luyện cho chính xác tốt hơn nhưng phức tạp hơn.
- **GPTQ:** Kết hợp GPT với kỹ thuật PTQ.
- **NF4:** Dùng độ chính xác Normal Float 4-bit, thường vượt lượng tử hóa số nguyên 4-bit chuẩn.
- **GGML và GGUF:** Các tool của Georgi Gerganov để chạy mô hình trên CPU. GGUF — bản tăng cường — hỗ trợ nhiều mô hình mở hơn.

Vài tool lượng tử hóa như bitsandbytes (của Tim Dettmers) có qua pip install của Python và tài liệu tốt trên Hugging Face. Các mô hình đã lượng tử có thể tìm trên Hugging Face bằng cách tìm các từ như GGML hay GGUF, hay trực tiếp qua các engine suy luận như Ollama hay LM Studio.

::: info MẸO
Để lặn sâu vào lượng tử hóa, hãy xem các bài blog "What are Quantized LLMs" của Miguel Carreira Neves (`https://www.tensorops.ai/post/what-are-quantized-llms`) và "How is llama.cpp possible?" của Finbarr Timbers (`https://finbarr.ca/how-is-llama-cpp-possible`)
:::

Các tiến bộ hiện đại trong lượng tử hóa và engine tối ưu đã hạ đáng kể rào cản chạy LLM mở cục bộ, khiến chúng tới được cả người dùng phần cứng hạn chế, nhất là để học và thử nghiệm.

</template>
</Parallel>

## <span class="hh-en">E.3.3 OpenAI REST API compatibility</span> <span class="hh-vi">E.3.3 Tương thích OpenAI REST API</span>

<Parallel>
<template #en>

Many inference engines include an embedded HTTP server that accepts requests through endpoints compatible with the OpenAI REST API. This compatibility allows immediate use with standard OpenAI libraries, simplifying the engine's codebase and supporting quick adoption. For users, the benefits include minimal learning requirements compared to learning proprietary APIs and the ability to swap engines seamlessly. With this standardization, you can efficiently test multiple engines using the same client code or replace an engine with one better suited to your needs.

In this section, I'll provide code snippets which you can run against each inference engine I will introduce later. These snippets require minimal modifications—often just adjusting the port number. They demonstrate how to make requests using raw HTTP (e.g., curl), the OpenAI Python library and LangChain. Let's start with direct HTTP requests.

</template>
<template #vi>

Nhiều engine suy luận kèm một HTTP server nhúng nhận request qua các endpoint tương thích OpenAI REST API. Tương thích này cho phép dùng ngay với các thư viện OpenAI chuẩn, đơn giản hóa codebase của engine và hỗ trợ nhận nhanh. Với người dùng, lợi ích gồm yêu cầu học tối thiểu so với học API độc quyền và khả năng đổi engine liền mạch. Với chuẩn hóa này, bạn có thể hiệu quả thử nhiều engine bằng cùng code client hay thay một engine bằng cái hợp nhu cầu hơn.

Trong mục này, tôi sẽ cho các đoạn code để bạn chạy với từng engine suy luận sẽ giới thiệu sau. Các đoạn này cần ít sửa đổi — thường chỉ chỉnh số cổng. Chúng minh họa cách gọi request bằng HTTP thô (ví dụ curl), thư viện Python OpenAI và LangChain. Ta hãy bắt đầu với request HTTP trực tiếp.

</template>
</Parallel>

### <span class="hh-en">Direct curl invocation</span> <span class="hh-vi">Gọi trực tiếp bằng curl</span>

<Parallel>
<template #en>

The easiest way to test an OpenAI-compatible REST API endpoint is by using the /chat/completions endpoint. Below is an example with OpenAI's public service. Open a shell (on Windows you can open a command line window or a Git Bash shell) and replace YOUR-OPENAI-KEY with your actual OpenAI API key:

</template>
<template #vi>

Cách dễ nhất để thử một endpoint REST API tương thích OpenAI là dùng endpoint /chat/completions. Dưới đây là ví dụ với dịch vụ công cộng của OpenAI. Hãy mở một shell (trên Windows bạn có thể mở cửa sổ dòng lệnh hay Git Bash shell) và thay YOUR-OPENAI-KEY bằng OpenAI API key thật của bạn:

</template>
</Parallel>

```console
$ curl https://api.openai.com/v1/chat/completions -H "Content-Type: application/json" -H "Authorization: Bearer YOUR-OPENAI-KEY" -d '{
    "model": "gpt-4o-mini",
    "messages": [
    { "role": "system", "content": "You are an helpful AI assistant." },
    { "role": "user", "content": "How many Greek temples are in Paestum?" }
    ],
    "temperature": 0.7
}'
```

<Parallel>
<template #en>

The response might look like this:

</template>
<template #vi>

Câu trả lời có thể như sau:

</template>
</Parallel>

```json
% Total % Received % Xferd Average Speed Time Time Time Curr
Dload Upload Total Spent Left Spee
100 810 100 578 100 232 209 83 0:00:02 0:00:02 --:--:-- 2
{
    "id": "chatcmpl-AjANT94Lel2oZIOz8kmF0PKWfRuGa",
    "object": "chat.completion",
    "created": 1735328015,
    "model": "gpt-4o-mini-2024-07-18",
    "choices": [
        {
            "index": 0,
            "message": {
                "role": "assistant",
                "content": "Paestum, an ancient Greek city located in southern Italy [...]",
                "refusal": null
            },
            "logprobs": null,
            "finish_reason": "stop"
        }
    ],
    "usage": {
        "prompt_tokens": 28,
        "completion_tokens": 163,
        "total_tokens": 191,
        "prompt_tokens_details": {
            "cached_tokens": 0,
            "audio_tokens": 0
        },
        "completion_tokens_details": {
            "reasoning_tokens": 0,
            "audio_tokens": 0,
            "accepted_prediction_tokens": 0,
            "rejected_prediction_tokens": 0
        }
    },
    "system_fingerprint": "fp_0aa8d3e20b"
}
```

<Parallel>
<template #en>

To make the same request to a local open-source LLM, adjust the command as follows:

</template>
<template #vi>

Để gọi cùng request tới một LLM mở cục bộ, hãy điều chỉnh lệnh như sau:

</template>
</Parallel>

```console
curl https://localhost:8000/v1/chat/completions -H "Content-Type: application/json" -d '{
    "model": "mistralai/Mistral-7B-v0.3",
    "messages": [
    { "role": "system", "content": "You are a helpful AI assistant." },
    { "role": "user", "content": "How many Greek temples are there in Paestum?" }
    ],
    "temperature": 0.7
}'
```

<Parallel>
<template #en>

::: info Note
For local inference engines, you do not need to include an OpenAI key in the request header, so it has been omitted in the example. However, you need to adjust two key details in the `curl` request based on the inference engine and LLM you are using:
:::

1. **Port Number:** Each inference engine's local HTTP server is set to a default port, which is often different from 8000. Refer to the engine's documentation and update the port number as needed.
2. **Model Name:** Inference engines use specific naming conventions for models. Some follow Hugging Face conventions (e.g., 'mistralai/Mistral-7B-v0.3'), while others may not. Check the engine's documentation to ensure you provide the correct model name.

</template>
<template #vi>

::: info Lưu ý
Với các engine suy luận cục bộ, bạn không cần kèm OpenAI key trong header request nên nó đã lược trong ví dụ. Tuy nhiên bạn cần chỉnh hai chi tiết chính trong request `curl` tùy engine suy luận và LLM đang dùng:
:::

1. **Số cổng (Port Number):** HTTP server cục bộ của mỗi engine suy luận đặt ở một cổng mặc định, thường khác 8000. Hãy xem tài liệu của engine và cập nhật số cổng khi cần.
2. **Tên mô hình (Model Name):** Các engine suy luận dùng quy ước đặt tên riêng cho mô hình. Vài engine theo quy ước Hugging Face (ví dụ 'mistralai/Mistral-7B-v0.3'), số khác thì không. Hãy xem tài liệu của engine để chắc bạn dùng đúng tên mô hình.

</template>
</Parallel>

### <span class="hh-en">Python openai library</span> <span class="hh-vi">Thư viện openai của Python</span>

<Parallel>
<template #en>

To use the OpenAI library for requests, create a virtual environment, install the library with pip install openai, create a Jupyter notebook, as you have seen in the previous chapters, and use the code from listing E.1 (after replacing YOUR-OPENAI-KEY with your OpenAI key).

**Listing E.1 Calling the OpenAI completions endpoint**

</template>
<template #vi>

Để dùng thư viện OpenAI cho các request, hãy tạo một môi trường ảo, cài thư viện bằng pip install openai, tạo một Jupyter notebook như bạn đã thấy ở các chương trước, và dùng code từ liệt kê E.1 (sau khi thay YOUR-OPENAI-KEY bằng OpenAI key của bạn).

**Liệt kê E.1 Gọi endpoint completions của OpenAI**

</template>
</Parallel>

```python
import getpass
from openai import OpenAI

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
client = OpenAI(
    api_key = OPENAI_API_KEY
)

completion = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        { "role": "system", "content": "You are a helpful AI assistant." },
        { "role": "user", "content": "How many Greek temples are there in Paestum?" }
    ],
    temperature=0.7
)

print(completion.choices[0].message.content)
```

<Parallel>
<template #en>

You will get output similar to this:

</template>
<template #vi>

Bạn sẽ được kết quả tương tự như sau:

</template>
</Parallel>

```text
Paestum, an ancient Greek city located in present-day Italy, is renowned for [...]
```

<Parallel>
<template #en>

In order to run the code above against a local open-source LLM, you need to adapt it as follows (note the extra base_url parameter when instantiating the OpenAI client):

</template>
<template #vi>

Để chạy code trên với một LLM mở cục bộ, bạn cần điều chỉnh nó như sau (chú ý tham số thêm base_url khi khởi tạo client OpenAI):

</template>
</Parallel>

```python
from openai import OpenAI

port_number = '8080'  # A

client = OpenAI(
    base_url=f'http://localhost:{port_number}/v1',
    api_key = "NO_KEY_NEEDED"
)

completion = client.chat.completions.create(
    model="mistral",
    messages=[
        { "role": "system", "content": "You are a helpful AI assistant." },
        { "role": "user", "content": "How many Greek temples are there in Paestum?" }
    ],
    temperature=0.7
)

print(completion.choices[0].message.content)
```

<Parallel>
<template #en>

::: info Note
To adapt the example above for your inference engine and local open-source LLM, update the port number to match the engine's local HTTP server and set the model name according to the engine's specific naming convention. For example, if using LM studio, use port 8080.
:::

</template>
<template #vi>

::: info Lưu ý
Để điều chỉnh ví dụ trên cho engine suy luận và LLM mở cục bộ của bạn, hãy cập nhật số cổng khớp với HTTP server cục bộ của engine và đặt tên mô hình theo quy ước đặt tên riêng của engine. Ví dụ, nếu dùng LM studio, hãy dùng cổng 8080.
:::

</template>
</Parallel>

### <span class="hh-en">LangChain's openai wrapper</span> <span class="hh-vi">Wrapper openai của LangChain</span>

<Parallel>
<template #en>

For LangChain, direct its OpenAI wrapper to the local inference engine by updating the base URL:

</template>
<template #vi>

Với LangChain, hãy hướng wrapper OpenAI của nó tới engine suy luận cục bộ bằng cách cập nhật base URL:

</template>
</Parallel>

```python
from langchain_openai import ChatOpenAI

port_number = '8080'

llm = ChatOpenAI(openai_api_base=f'http://localhost:{port_number}/v1')
response = llm.invoke("How many Greek temples are there in Paestum?")

print(response.content)
```

<Parallel>
<template #en>

::: info NOTE
Ensure the port matches the local engine configuration.
:::

Now, let's explore the essential component required to execute open-source models on regular consumer hardware: local inference engines.

</template>
<template #vi>

::: info LƯU Ý
Hãy chắc cổng khớp với cấu hình engine cục bộ.
:::

Giờ ta hãy khám phá thành phần thiết yếu để chạy các mô hình mở trên phần cứng phổ thông thường: các engine suy luận cục bộ.

</template>
</Parallel>
