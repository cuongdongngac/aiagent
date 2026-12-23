---
title: "Chapter 2: Executing Prompts Programmatically"
description: "Chạy prompt bằng OpenAI API và LangChain: dựng môi trường Jupyter, thực thi prompt tối thiểu."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Use case và thích ứng LLM</span><span class=\"nav-en\">Use Cases and Adapting LLMs</span></span>"
  link: "/ch01/use-case-va-thich-ung-llm"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Prompt template</span><span class=\"nav-en\">Prompt Templates</span></span>"
  link: "/ch02/prompt-template"
---

# <span class="hh-en">Chapter 2: Executing Prompts Programmatically</span> <span class="hh-vi">Chương 2: Thực thi prompt bằng code</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Understanding prompts and prompt engineering
- Different kinds of prompts and how they're structured
- Enhancing prompt responses using one, two, or a few-shot learning
- Examples of using prompts with ChatGPT and the OpenAI API

</template>
<template #vi>

- Hiểu prompt và prompt engineering
- Các loại prompt khác nhau và cách cấu trúc chúng
- Cải thiện câu trả lời bằng học one-shot, two-shot và few-shot
- Ví dụ dùng prompt với ChatGPT và OpenAI API

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

Applications built with LangChain interact with LLMs primarily through prompts—structured inputs that guide the model's behavior. Think of it as giving instructions to a highly capable but inexperienced colleague: the clearer and more specific your instructions, the better the outcome. To generate accurate and relevant responses, your prompts must be well-crafted and tailored to the task at hand. In LangChain, prompt design plays a central role in determining how your application performs.

</template>
<template #vi>

Các ứng dụng xây bằng LangChain tương tác với LLM chủ yếu qua prompt — những input có cấu trúc dẫn dắt hành vi mô hình. Hãy hình dung như ra chỉ dẫn cho một đồng nghiệp rất giỏi nhưng còn non kinh nghiệm: chỉ dẫn càng rõ ràng, cụ thể thì kết quả càng tốt. Để sinh câu trả lời chính xác và đúng trọng tâm, prompt của bạn phải soạn khéo và bám sát tác vụ. Trong LangChain, thiết kế prompt đóng vai trò trung tâm quyết định ứng dụng của bạn chạy tốt hay không.

</template>
</Parallel>

<Parallel>
<template #en>

Prompt engineering—the practice of designing and refining prompts to steer the LLM's output—is a core skill in LLM application development. You'll spend a significant amount of time creating, testing, and iterating on prompts to ensure your system consistently delivers high-quality results. LangChain recognizes this and places prompt engineering at the heart of its design, offering a suite of tools to support the process. Whether you're writing simple instructions or building sophisticated templates that require advanced reasoning and dynamic input handling, LangChain provides the infrastructure to manage and scale your prompt-driven workflows effectively.

</template>
<template #vi>

Prompt engineering — nghệ thuật thiết kế và mài giũa prompt để lái output của LLM — là kỹ năng lõi trong phát triển ứng dụng LLM. Bạn sẽ dành nhiều thời gian tạo, thử và lặp lại prompt để hệ thống luôn cho kết quả chất lượng cao. LangChain nhìn ra điều đó và đặt prompt engineering vào trái tim thiết kế, kèm bộ công cụ hỗ trợ quy trình này. Dù bạn viết chỉ dẫn đơn giản hay dựng template tinh vi đòi hỏi suy luận nâng cao và xử lý input động, LangChain đều có hạ tầng giúp bạn quản lý và mở rộng các workflow chạy bằng prompt một cách hiệu quả.

</template>
</Parallel>

<Parallel>
<template #en>

In this chapter, you'll begin with the basics of prompt design and gradually move to more sophisticated techniques, such as Chain of Thought. LangChain's suite of prompt engineering tools, including `PromptTemplate` and `FewShotPromptTemplate`, will be your key resources as you learn to harness the full power of LLMs in your applications.

</template>
<template #vi>

Trong chương này, bạn sẽ bắt đầu từ căn bản thiết kế prompt rồi tiến dần tới các kỹ thuật tinh vi hơn như Chain of Thought (chuỗi suy nghĩ). Bộ công cụ prompt engineering của LangChain — gồm `PromptTemplate` và `FewShotPromptTemplate` — sẽ là trợ thủ chính khi bạn học cách khai thác toàn bộ sức mạnh LLM trong ứng dụng của mình.

</template>
</Parallel>

## <span class="hh-en">2.1 Running prompts programmatically</span> <span class="hh-vi">2.1 Chạy prompt bằng code</span>

<Parallel>
<template #en>

LangChain applications rely on well-crafted prompts to generate completions, which are then passed to the next component in the chain. Unlike prompts entered manually in interfaces like ChatGPT, LangChain prompts are typically constructed and sent to the LLM programmatically as part of a larger workflow. In the following sections, we'll start by setting up and executing prompts using the OpenAI API directly, and then explore how to run and manage prompts within LangChain.

Before diving in, make sure you've covered these basics:

1. You have an OpenAI API key.
2. You know how to create a Python Jupyter notebook environment.

If you're not familiar with these tasks, check the sidebar for guidance on "Creating an OpenAI key" in Section 1.7 and follow the instructions in Appendix B titled "Setting up a Jupyter notebook environment.".

</template>
<template #vi>

Ứng dụng LangChain dựa vào prompt soạn khéo để sinh completion (phần hoàn thiện), rồi chuyển tiếp cho thành phần sau trong chain. Khác với prompt gõ tay trên giao diện như ChatGPT, prompt trong LangChain thường được dựng và gửi tới LLM bằng code, như một phần của workflow lớn hơn. Trong các mục sau, ta sẽ bắt đầu bằng việc thiết lập và thực thi prompt dùng thẳng OpenAI API, rồi khám phá cách chạy và quản lý prompt trong LangChain.

Trước khi lặn vào, hãy chắc bạn đã xong các bước cơ bản:

1. Bạn đã có OpenAI API key.
2. Bạn biết cách tạo môi trường Python Jupyter notebook.

Nếu chưa quen các việc này, hãy xem hộp hướng dẫn "Creating an OpenAI key" (Tạo OpenAI key) ở mục 1.7 và làm theo Phụ lục B "Setting up a Jupyter notebook environment" (Cài đặt môi trường Jupyter notebook).

</template>
</Parallel>

### <span class="hh-en">2.1.1 Setting up an OpenAI Jupyter Notebook environment</span> <span class="hh-vi">2.1.1 Dựng môi trường Jupyter Notebook với OpenAI</span>

<Parallel>
<template #en>

Assuming you have cleared the prerequisites, open the operating system terminal shell (e.g., cmd on Windows), create a project folder, and navigate into it:

```powershell
C:\Github\building-llm-applications\ch02>
```

Create and activate a virtual environment with venv:

```powershell
C:\Github\building-llm-applications\ch02>python -m venv env_ch02
C:\Github\building-llm-applications\ch02>.\env_ch02\Scripts\activate
```

You should now observe the updated operating system prompt, displaying the environment name in front as (env_ch02):

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>
```

Having activated the virtual environment, you're now prepared to implement a Jupyter notebook for executing prompts with OpenAI models. If you have cloned the repository from Github, you can install Jupyter and the OpenAI packages as follows:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>pip install -r requirements.txt
```

Then you can start the notebook:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>jupyter notebook 02-prompt_examples.ipynb
```

Otherwise, if you are creating everything from scratch locally, install the packages in this way:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>pip install notebook openai
```

After about a minute, the installation of the notebook and OpenAI packages should be finished. You can start the Jupyter notebook by executing the following command:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>jupyter notebook
```

After a few seconds, you should see some output in the terminal. Subsequently a browser window will open up at this URL: `http://localhost:8888/tree`.

Once you have created the notebook, go to the Jupyter menu, select: File > Rename … and name the notebook file: 02-prompt_examples.ipynb.

</template>
<template #vi>

Giả sử bạn đã xong các điều kiện tiên quyết, hãy mở terminal của hệ điều hành (ví dụ cmd trên Windows), tạo thư mục dự án rồi di chuyển vào đó:

```powershell
C:\Github\building-llm-applications\ch02>
```

Tạo và kích hoạt môi trường ảo bằng venv:

```powershell
C:\Github\building-llm-applications\ch02>python -m venv env_ch02
C:\Github\building-llm-applications\ch02>.\env_ch02\Scripts\activate
```

Giờ bạn sẽ thấy dấu nhắc hệ điều hành đổi khác, hiển thị tên môi trường phía trước là (env_ch02):

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>
```

Đã kích hoạt môi trường ảo, giờ bạn sẵn sàng cài Jupyter notebook để thực thi prompt với mô hình OpenAI. Nếu bạn đã clone repository từ Github, hãy cài Jupyter và gói OpenAI như sau:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>pip install -r requirements.txt
```

Rồi khởi động notebook:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>jupyter notebook 02-prompt_examples.ipynb
```

Ngược lại, nếu tự tạo mọi thứ từ đầu trên máy, hãy cài các gói như sau:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>pip install notebook openai
```

Sau khoảng một phút, việc cài notebook và gói OpenAI sẽ xong. Bạn có thể khởi động Jupyter notebook bằng lệnh sau:

```powershell
(env_ch02) C:\Github\building-llm-applications\ch02>jupyter notebook
```

Sau vài giây, bạn sẽ thấy output hiện trong terminal. Tiếp đó một cửa sổ trình duyệt mở ra ở URL: `http://localhost:8888/tree`.

Khi đã tạo notebook, hãy vào menu Jupyter, chọn: File > Rename … và đặt tên file notebook là: 02-prompt_examples.ipynb.

</template>
</Parallel>

<figure id="fig-2-1" data-figs="2.1">
  <img src="/figs/ch02/fig-2-1.jpg" alt="Fig. 2.1 Creating a new Jupyter notebook" />
  <figcaption><strong>Fig. 2.1</strong> Creating a new Jupyter notebook: create the notebook with the menu File > New > Notebook and then rename the file to prompt_examples.ipynb.<br><strong>Hình 2.1</strong> Tạo Jupyter notebook mới: tạo notebook bằng menu File > New > Notebook rồi đổi tên file thành prompt_examples.ipynb.</figcaption>
</figure>

<Parallel>
<template #en>

Now, you're prepared to input code into the notebook cells (or simply execute them if you got the notebook from Github).

Throughout the remaining chapter, I assume you've set up a virtual environment, installed the OpenAI library, and launched a Jupyter notebook instance, as outlined in the previous section.

</template>
<template #vi>

Giờ bạn đã sẵn sàng nhập code vào các cell của notebook (hoặc chỉ cần chạy chúng nếu bạn lấy notebook từ Github).

Suốt phần còn lại của chương, tôi giả định bạn đã dựng môi trường ảo, cài thư viện OpenAI và khởi động một Jupyter notebook như hướng dẫn ở mục trước.

</template>
</Parallel>

<CalloutBox type="note" badge="TIP · Mẹo">

<Parallel compact>
<template #en>

If you are unfamiliar with Jupyter notebook, remember to press Shift + Enter to execute the code in each cell.

</template>
<template #vi>

Nếu chưa quen Jupyter notebook, hãy nhớ nhấn Shift + Enter để thực thi code trong mỗi cell.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">2.1.2 Minimal prompt execution</span> <span class="hh-vi">2.1.2 Chạy prompt tối thiểu</span>

<Parallel>
<template #en>

In the first cell of your notebook, import the required libraries and grab the OpenAI API key in a secure way (never hardcode it as it might get misused):

```python
from openai import OpenAI
import getpass

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

After entering your OpenAI API key (you only need to hit Enter, without Shift), set up the OpenAI client as follows:

```python
client = OpenAI(api_key=OPENAI_API_KEY)
```

In the next notebook cell, enter and execute the following code. It's based on one of the prompts discussed in the "prompt basics" section, and you can find details about the chat.completions.create function in the accompanying sidebar.

```python
prompt_input = """Write a short message to remind users to be vigilant about phishing attacks"""
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": prompt_input}
    ],
    temperature= 0.7,
    max_tokens= 400
)

print(response)
```

The output will look like this (I have shortened it for convenience):

```text
ChatCompletion(id='chatcmpl-8Wr77Lor0Xusp7V7iM2NURV8dbwVj', choices=[Choice(
```

For a clearer output, explore the attributes and properties of the response object:

```python
print(response.choices[0].message.content)
```

You will see an output similar to the following, though it may vary slightly due to the non-deterministic nature of LLMs—especially with the temperature parameter set above zero, which increases randomness:

```text
Attention users,

Please be vigilant and stay alert regarding phishing attacks. Cybercriminals
are getting more sophisticated every day.

Stay safe and secure online!

Best regards,
[Your Name/Company Name]
```

</template>
<template #vi>

Trong cell đầu tiên của notebook, hãy import các thư viện cần thiết và lấy OpenAI API key theo cách an toàn (đừng bao giờ ghi cứng key trong code vì có thể bị dùng sai mục đích):

```python
from openai import OpenAI
import getpass

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

Sau khi nhập OpenAI API key (bạn chỉ cần nhấn Enter, không cần Shift), hãy thiết lập OpenAI client như sau:

```python
client = OpenAI(api_key=OPENAI_API_KEY)
```

Trong cell notebook tiếp theo, hãy nhập và thực thi code sau. Nó dựa trên một prompt đã bàn ở mục "prompt basics" (căn bản về prompt), và bạn có thể xem chi tiết hàm chat.completions.create trong hộp hướng dẫn đi kèm.

```python
prompt_input = """Write a short message to remind users to be vigilant about phishing attacks"""
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": prompt_input}
    ],
    temperature= 0.7,
    max_tokens= 400
)

print(response)
```

Output sẽ trông như sau (tôi đã rút gọn cho tiện):

```text
ChatCompletion(id='chatcmpl-8Wr77Lor0Xusp7V7iM2NURV8dbwVj', choices=[Choice(
```

Để xem output rõ hơn, hãy khám phá các thuộc tính của đối tượng response:

```python
print(response.choices[0].message.content)
```

Bạn sẽ thấy output tương tự sau đây, dù có thể khác chút ít do bản chất bất định của LLM — nhất là khi tham số temperature đặt trên 0, vốn làm tăng tính ngẫu nhiên:

```text
Attention users,

Please be vigilant and stay alert regarding phishing attacks. Cybercriminals
are getting more sophisticated every day.

Stay safe and secure online!

Best regards,
[Your Name/Company Name]
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

You may not be familiar with the three double quotes ( """) I have used to formulate the prompt and may wonder about their purpose. This allows you to enter a block of text spanning multiple lines in a very readable way, without having to introduce newline characters (\n), which is ideal for capturing prompts.

</template>
<template #vi>

Có thể bạn chưa quen với ba dấu ngoặc kép ( """) mà tôi dùng để soạn prompt và thắc mắc công dụng của chúng. Cú pháp này cho phép bạn nhập một khối text nhiều dòng rất dễ đọc, mà không cần chèn ký tự xuống dòng (\n) — rất hợp để viết prompt.

</template>
</Parallel>

</CalloutBox>

<CalloutBox type="note" badge="chat.completions.create">

<Parallel compact>
<template #en>

The chat.completions.create function is essential for interacting with the OpenAI LLM, so it's crucial to understand its signature in detail:

```python
client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": prompt_input}
    ],
    temperature= 0.7,
    max_tokens= 400
)
```

Here is a description of the parameters:

- **model:** This refers to the OpenAI model to be used. Some model families, such as GPT-4o and GPT-4o-mini, have generic capabilities, understanding and generating text. Other models, like the "moderation" family, are more specialized. Within each family, there are variants that can accept bigger or smaller prompts or are newer, and therefore recommended over more obsolete variants. Learn more on this page on OpenAI Models: https://platform.openai.com/docs/models.
- **messages:** A prompt can be composed of a list of messages (when following the OpenAI convention), each impersonated by a "role" and having some "content" with the instructions to be followed.
- **temperature:** This is a "creativity" or "entropy" coefficient, ranging from 0 (no creativity, meaning the output will always be the same given the same prompt) to 2 (the output will vary considerably at each execution of the same prompt).
- **max_tokens:** This limits the number of output tokens, generally to reduce costs, as you are charged for the number of tokens read and generated.

</template>
<template #vi>

Hàm chat.completions.create rất thiết yếu khi tương tác với LLM của OpenAI, nên hiểu kỹ chữ ký (signature) của nó là điều cốt yếu:

```python
client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": prompt_input}
    ],
    temperature= 0.7,
    max_tokens= 400
)
```

Dưới đây là mô tả các tham số:

- **model:** Chỉ mô hình OpenAI sẽ dùng. Một số họ mô hình như GPT-4o và GPT-4o-mini có năng lực chung, hiểu và sinh text. Mô hình khác như họ "moderation" (kiểm duyệt) thì chuyên biệt hơn. Trong mỗi họ lại có biến thể nhận prompt lớn hay nhỏ hơn, hoặc mới hơn nên được khuyên dùng thay biến thể cũ. Tìm hiểu thêm tại trang OpenAI Models: https://platform.openai.com/docs/models.
- **messages:** Một prompt có thể gồm danh sách message (theo quy ước OpenAI), mỗi message đóng một "role" (vai) và có "content" (nội dung) chứa chỉ dẫn cần tuân theo.
- **temperature:** Đây là hệ số "sáng tạo" hay "entropy", từ 0 (không sáng tạo, nghĩa là cùng prompt thì output luôn giống nhau) đến 2 (output sẽ khác đáng kể mỗi lần chạy cùng prompt).
- **max_tokens:** Giới hạn số token đầu ra, thường để giảm chi phí vì bạn bị tính phí theo số token đã đọc và đã sinh.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Now that you've grasped the fundamentals of programmatically submitting prompts, you can proceed to learn and work with more intricate prompts.

</template>
<template #vi>

Đã nắm căn bản gửi prompt bằng code, giờ bạn có thể học và làm việc với những prompt phức tạp hơn.

</template>
</Parallel>

## <span class="hh-en">2.2 Running prompts with LangChain</span> <span class="hh-vi">2.2 Chạy prompt bằng LangChain</span>

<Parallel>
<template #en>

Before moving to more advanced prompts, let me show you how to replicate the same example in LangChain. This will help you familiarize yourself with its object model. In the following sections, I'll demonstrate how LangChain simplifies the implementation of more complex prompts that would be more challenging to implement from scratch.

Before adding LangChain code to your notebook, open a new OS shell and import the LangChain packages as you did in chapter 1 to avoid stopping the running OS shell (you do not need to do this if you installed the dependencies from requirements.txt, as explained earlier):

```powershell
(env_ch02) c:\Github\building-llm-applications\ch02>pip install langchain langchain-openai
```

Once the installation is complete, add a new cell in the notebook and import the LangChain OpenAI wrapper library. Then, instantiate a connection to the LLM:

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,
                 model_name="gpt-4o-mini")
```

You can now instantiate and execute the prompt you saw earlier as follows:

```python
prompt_input = """Write a concise message to remind users to be vigilant about phishing attacks"""

response = llm.invoke(prompt_input)
print(response.content)
```

This will return the following output similar to:

```text
"Stay alert and protect your information - beware of phishing attacks."
```

</template>
<template #vi>

Trước khi sang các prompt nâng cao hơn, để tôi chỉ bạn cách tái hiện ví dụ trên trong LangChain. Việc này giúp bạn làm quen với mô hình đối tượng của nó. Trong các mục sau, tôi sẽ demo LangChain đơn giản hóa ra sao việc cài đặt những prompt phức tạp mà tự làm từ đầu sẽ vất vả hơn nhiều.

Trước khi thêm code LangChain vào notebook, hãy mở một shell hệ điều hành mới và cài các gói LangChain như bạn đã làm ở chương 1 để khỏi phải dừng shell đang chạy (bạn không cần làm bước này nếu đã cài dependency từ requirements.txt như hướng dẫn trước đó):

```powershell
(env_ch02) c:\Github\building-llm-applications\ch02>pip install langchain langchain-openai
```

Cài xong, hãy thêm một cell mới trong notebook và import thư viện wrapper LangChain OpenAI. Rồi khởi tạo kết nối tới LLM:

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,
                 model_name="gpt-4o-mini")
```

Giờ bạn có thể khởi tạo và thực thi prompt đã thấy trước đó như sau:

```python
prompt_input = """Write a concise message to remind users to be vigilant about phishing attacks"""

response = llm.invoke(prompt_input)
print(response.content)
```

Lệnh này sẽ trả về output tương tự sau:

```text
"Stay alert and protect your information - beware of phishing attacks."
```

</template>
</Parallel>
