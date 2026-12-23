---
title: "Appendix A: Trying out LangChain"
description: "Trải nghiệm LangChain đầu tay trong Jupyter Notebook."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xa hơn nữa</span><span class=\"nav-en\">Beyond This Chapter</span></span>"
  link: "/ch14/xa-hon"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cài đặt môi trường Jupyter</span><span class=\"nav-en\">Setting up Jupyter</span></span>"
  link: "/ch16/cai-dat-jupyter"
---

# <span class="hh-en">Appendix A. Trying out LangChain</span> <span class="hh-vi">Phụ lục A. Trải nghiệm LangChain</span>

<Parallel>
<template #en>

In this appendix, you will get a first hands-on experience with LangChain by performing simple sentence completions and experimenting with basic prompt engineering in a Jupyter Notebook.

</template>
<template #vi>

Trong phụ lục này, bạn sẽ có trải nghiệm thực hành đầu tiên với LangChain bằng cách hoàn thành câu đơn giản và thử nghiệm prompt engineering cơ bản trong Jupyter Notebook.

</template>
</Parallel>

## <span class="hh-en">A.1 Trying out LangChain in a Jupyter Notebook environment</span> <span class="hh-vi">A.1 Trải nghiệm LangChain trong môi trường Jupyter Notebook</span>

<Parallel>
<template #en>

We'll begin with a straightforward example: completing a sentence using an OpenAI model and refining its output through prompt engineering. OpenAI's models are a convenient starting point because they are accessible through a public REST API and require no local infrastructure setup.

If you prefer, you can use an open-source LLM inference engine such as Ollama. However, since many readers may not yet have run an open-source LLM locally, we will cover that setup in detail in Appendix E. For now, we will keep things simple and use the OpenAI REST API.

Before you proceed, ensure that you have Python 3.11 or later installed on your local machine and that the following prerequisites are met:

1. Already own or generate an OpenAI key.
2. Know how to set up a Python Jupyter notebook environment.

If you're unfamiliar with these tasks, check the sidebar for guidance on "Creating an OpenAI key" and refer to Appendix B for instructions on setting up a Jupyter notebook environment. Since most readers use Windows, I'll be providing instructions specifically for Windows and a Python virtual environment. If you're using Linux or Anaconda, I assume you're advanced enough to adapt these instructions to your setup. If you prefer, you can also run these examples in an online notebook environment like Google Colab, as long as you install the required packages.

</template>
<template #vi>

Ta sẽ bắt đầu với một ví dụ thẳng thừng: hoàn thành một câu bằng mô hình OpenAI và mài output của nó qua prompt engineering. Các mô hình OpenAI là điểm khởi đầu tiện vì chúng truy cập được qua REST API công cộng và không đòi dựng hạ tầng cục bộ.

Nếu thích, bạn có thể dùng một engine suy luận LLM mã nguồn mở như Ollama. Tuy nhiên vì nhiều độc giả có thể chưa chạy LLM mã nguồn mở cục bộ, ta sẽ bàn kỹ cách dựng đó ở phụ lục E. Giờ ta cứ đơn giản và dùng OpenAI REST API.

Trước khi tiếp, hãy chắc bạn đã cài Python 3.11 trở lên trên máy và các điều kiện sau đã đạt:

1. Đã có hay tạo một OpenAI key.
2. Biết cách dựng môi trường Python Jupyter notebook.

Nếu bạn chưa quen các việc này, hãy xem khung bên để được hướng dẫn "Tạo OpenAI key" và tham khảo phụ lục B để biết cách dựng môi trường Jupyter notebook. Vì hầu hết độc giả dùng Windows, tôi sẽ hướng dẫn cụ thể cho Windows và môi trường ảo Python. Nếu bạn dùng Linux hay Anaconda, tôi cho rằng bạn đủ trình để điều chỉnh hướng dẫn cho setup của mình. Nếu thích, bạn cũng có thể chạy các ví dụ này trong một môi trường notebook trực tuyến như Google Colab, miễn là cài đủ các gói cần thiết.

</template>
</Parallel>

### <span class="hh-en">Creating an OpenAI key</span> <span class="hh-vi">Tạo OpenAI key</span>

<Parallel>
<template #en>

Assuming you've registered with OpenAI, which is necessary to explore the ChatGPT examples discussed at the beginning of the chapter:

- Log in to your OpenAI account at `https://platform.openai.com/` and navigate to the API section.
- Access the API Keys by clicking your profile icon > Your profile > User API key (tab).
- Create a new secret key by clicking the "Create Secret Key" button, naming it (e.g., BuildingLLMApps), and confirming.
- Safely save the key, for example in a secure local file or a password vault tool, as retrieval is not possible later.

Additionally, set a spending limit (e.g., $10) to control costs. Configure this under Settings > Limits in the left-hand menu based on your usage preferences.

</template>
<template #vi>

Giả sử bạn đã đăng ký với OpenAI vốn cần để khám phá các ví dụ ChatGPT đã bàn ở đầu chương:

- Đăng nhập tài khoản OpenAI ở `https://platform.openai.com/` và vào mục API.
- Truy cập API Keys bằng cách bấm biểu tượng hồ sơ > Your profile > tab User API key.
- Tạo một secret key mới bằng cách bấm nút "Create Secret Key", đặt tên (ví dụ BuildingLLMApps) và xác nhận.
- Lưu key cẩn thận, ví dụ trong một file cục bộ an toàn hay một tool két mật khẩu, vì sau này không lấy lại được.

Ngoài ra, hãy đặt hạn mức chi tiêu (ví dụ $10) để kiểm soát chi phí. Hãy cấu hình dưới Settings > Limits trong menu trái tùy thói quen dùng của bạn.

</template>
</Parallel>

<Parallel>
<template #en>

To establish the virtual environment for the code in this chapter, follow the steps below. Open a new terminal in your operating system, create a folder like c:\Github\building-llm-applications\ch01 navigate into it, and execute:

</template>
<template #vi>

Để dựng môi trường ảo cho code trong chương này, hãy làm theo các bước dưới đây. Hãy mở một terminal mới trong hệ điều hành, tạo một thư mục như c:\Github\building-llm-applications\ch01, vào đó và chạy:

</template>
</Parallel>

```console
C:\>cd Github\building-llm-applications\ch01

C:\Github\building-llm-applications\ch01>python -m venv env_ch01

C:\Github\building-llm-applications\ch01>.\env_ch01\Scripts\activate

(env_ch01) C:\Github\building-llm-applications\ch01>
```

<Parallel>
<template #en>

::: info NOTE
I am running these commands on a Windows cmd shell. If you are on a Linux computer, you might have to adapt things slightly. For example, you can activate a virtual environment with: ./env_ch01/bin/activate or ./env_ch01/Scripts/activate. If you are using Powershell, you should use Activate.ps1.
:::

Now install the notebook, langchain (and indirectly openai) packages:

</template>
<template #vi>

::: info LƯU Ý
Tôi chạy các lệnh này trên Windows cmd shell. Nếu bạn dùng máy Linux, có thể phải điều chỉnh chút ít. Ví dụ, bạn có thể kích hoạt môi trường ảo bằng: ./env_ch01/bin/activate hay ./env_ch01/Scripts/activate. Nếu bạn dùng Powershell, hãy dùng Activate.ps1.
:::

Giờ hãy cài các gói notebook, langchain (và gián tiếp openai):

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>pip install notebook langchain
```

<Parallel>
<template #en>

::: info Note
Alternatively, if you have cloned the Github code from the repo associated with this book, you can install all the packages in this way:
:::

</template>
<template #vi>

::: info Lưu ý
Hoặc nếu bạn đã clone code Github từ repo kèm sách, bạn có thể cài mọi gói bằng cách này:
:::

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>pip install -r requirements.txt
```

<Parallel>
<template #en>

Once the installation is complete, start up a Jupyter notebook:

</template>
<template #vi>

Khi cài xong, hãy khởi động một Jupyter notebook:

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>jupyter notebook
```

<Parallel>
<template #en>

Create a notebook with: File > New > Notebook, then rename it with File > Rename … to 01-langchain_examples.ipynb.

If you have cloned the Github repository and want to use the notebook directly, start it up as follows:

</template>
<template #vi>

Hãy tạo một notebook bằng: File > New > Notebook, rồi đổi tên bằng File > Rename … thành 01-langchain_examples.ipynb.

Nếu bạn đã clone repository Github và muốn dùng thẳng notebook, hãy khởi động nó như sau:

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>jupyter notebook 01-langchain_examples.ipynb
```

## <span class="hh-en">A.1.1 Sentence completion example</span> <span class="hh-vi">A.1.1 Ví dụ hoàn thành câu</span>

<Parallel>
<template #en>

Now, you are ready to execute LangChain code in the notebook. Start by importing the LangChain library and configuring an OpenAI Language Model (LLM) instance.

In the initial cell of your notebook, start by importing the necessary libraries, by running the cell:

</template>
<template #vi>

Giờ bạn đã sẵn sàng chạy code LangChain trong notebook. Hãy bắt đầu bằng việc import thư viện LangChain và cấu hình một instance mô hình ngôn ngữ (LLM) OpenAI.

Trong cell đầu của notebook, hãy bắt đầu bằng việc import các thư viện cần thiết qua việc chạy cell:

</template>
</Parallel>

```python
from langchain_openai import ChatOpenAI
import getpass
```

<Parallel>
<template #en>

::: info NOTE
If you are unfamiliar with Jupyter notebooks, you can run a cell by pressing Shift+Enter or clicking the play button located next to the top menu.
:::

Now add and execute a cell to grab your OpenAI API key (just hit Enter after inserting the key):

</template>
<template #vi>

::: info LƯU Ý
Nếu bạn chưa quen Jupyter notebook, bạn có thể chạy một cell bằng cách nhấn Shift+Enter hay bấm nút play cạnh menu trên.
:::

Giờ hãy thêm và chạy một cell để lấy OpenAI API key (chỉ cần nhấn Enter sau khi dán key):

</template>
</Parallel>

```python
OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

### <span class="hh-en">Setting the OpenAI API key with an environment variable</span> <span class="hh-vi">Đặt OpenAI API key bằng biến môi trường</span>

<Parallel>
<template #en>

Another way to set the OpenAI key is by using an environment variable. For example, in Windows, you can set it in the command shell like this, before launching the notebook:

</template>
<template #vi>

Một cách khác để đặt OpenAI key là dùng biến môi trường. Ví dụ, trong Windows bạn có thể đặt nó trong command shell như sau trước khi khởi động notebook:

</template>
</Parallel>

```console
set OPENAI_API_KEY=your_openai_api_key
```

<Parallel>
<template #en>

Then, in your Python code, retrieve it with (make sure you import os):

</template>
<template #vi>

Rồi trong code Python, hãy lấy nó bằng (nhớ import os):

</template>
</Parallel>

```python
api_key = os.getenv("OPENAI_API_KEY")
```

<Parallel>
<template #en>

Since this method depends on the operating system and some readers may not be familiar with it, I'll focus on the previous approach. However, if you're comfortable using environment variables, feel free to use them.

Once you have entered your OpenAI key, add and execute this cell:

</template>
<template #vi>

Vì cách này phụ thuộc hệ điều hành và vài độc giả có thể chưa quen, tôi sẽ tập trung vào cách trước. Tuy nhiên nếu bạn thoải mái dùng biến môi trường, cứ tự nhiên dùng.

Khi bạn đã nhập OpenAI key, hãy thêm và chạy cell này:

</template>
</Parallel>

```python
llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,
    model_name="gpt-4o-mini")
llm.invoke("It's a hot day, I would like to go to the…")
```

<Parallel>
<template #en>

You will see output similar to the example below, which represents a return message from the LLM:

</template>
<template #vi>

Bạn sẽ thấy kết quả tương tự ví dụ dưới đây, vốn là một return message từ LLM:

</template>
</Parallel>

```python
AIMessage(content="…beach to cool off and relax in the refreshing water. [...]")
```

<Parallel>
<template #en>

As you can see in the content property, the completion generated by the LLM is " …beach to cool off [...]".

</template>
<template #vi>

Như bạn thấy trong thuộc tính content, phần hoàn thành do LLM sinh là " …beach to cool off [...]".

</template>
</Parallel>

## <span class="hh-en">A.1.2 Prompt engineering examples</span> <span class="hh-vi">A.1.2 Ví dụ prompt engineering</span>

<Parallel>
<template #en>

I've mentioned prompts several times, but I haven't shown you any examples yet. A prompt is the instruction you give the LLM to complete a task and generate a response. It's a key part of any LLM application, so much so that developing LLM applications often involves spending a lot of time designing and refining prompts through trial and error. Various patterns and techniques are already forming around prompts, leading to the emergence of a discipline called prompt engineering. This field focuses on crafting prompts that yield the best possible answers. I'll dedicate the next chapter to teaching you the fundamentals of prompt engineering. For now, let's start with a straightforward prompt:

</template>
<template #vi>

Tôi đã nhắc prompt vài lần nhưng chưa cho bạn ví dụ nào. Một prompt là hướng dẫn bạn đưa cho LLM để hoàn thành một tác vụ và sinh câu trả lời. Nó là phần cốt yếu của bất kỳ ứng dụng LLM nào, tới mức phát triển ứng dụng LLM thường cần nhiều thời gian thiết kế và mài prompt qua thử-sai. Nhiều mẫu và kỹ thuật đã hình thành quanh prompt, dẫn tới sự ra đời của một ngành gọi là prompt engineering. Ngành này tập trung vào soạn prompt cho đáp án tốt nhất có thể. Tôi sẽ dành chương sau để dạy bạn căn bản prompt engineering. Giờ ta hãy bắt đầu với một prompt thẳng thừng:

</template>
</Parallel>

```python
prompt_input = """Write a short message to remind users to be
vigilant about phishing attacks."""
response = llm.invoke(prompt_input)

print(response.content)
```

<Parallel>
<template #en>

Output:

</template>
<template #vi>

Kết quả:

</template>
</Parallel>

```text
Just a friendly reminder to stay vigilant against phishing attacks. Be cautious [...]
```

### <span class="hh-en">Prompt template</span> <span class="hh-vi">Mẫu prompt</span>

<Parallel>
<template #en>

In Chapter 2 on prompt engineering, you'll learn about prompt templates. They're structured prompts that allow you to run various versions of the same theme. LangChain offers a class called PromptTemplate for this. Its job is to generate prompts from template structures and input parameters. Below is an example of how to create and execute a prompt from a template, which you can place in a single notebook cell:

**Listing 1.1 Creating a prompt from a PromptTemplate**

</template>
<template #vi>

Ở chương 2 về prompt engineering, bạn sẽ học về prompt template. Chúng là các prompt có cấu trúc cho phép bạn chạy nhiều bản của cùng một chủ đề. LangChain có một lớp tên PromptTemplate cho việc này. Nhiệm vụ của nó là sinh prompt từ cấu trúc mẫu và tham số input. Dưới đây là ví dụ cách tạo và chạy một prompt từ mẫu để bạn đặt trong một cell notebook duy nhất:

**Liệt kê 1.1 Tạo một prompt từ PromptTemplate**

</template>
</Parallel>

```python
from langchain_core.prompts import PromptTemplate

segovia_aqueduct_text = "The Aqueduct of Segovia (Spanish: Acueducto de Segovia), a Roman aqueduct [...]"

prompt_template = PromptTemplate.from_template("You are an experienced copywriter. Summarize the following text in {num_words} words with a {tone} tone:\n\n{text}")

prompt_input = prompt_template.format(
    text=segovia_aqueduct_text,
    num_words=20,
    tone="knowledgeable and engaging")
response = llm.invoke(prompt_input)
print(response.content)
```

<Parallel>
<template #en>

When executing the code above you should get this output or something similar:

</template>
<template #vi>

Khi chạy code trên, bạn sẽ được kết quả này hay tương tự:

</template>
</Parallel>

```text
The Aqueduct of Segovia, a Roman marvel in Spain, dates back to the 1st century. [...]
```

<Parallel>
<template #en>

In the next chapter, I'll show you how to replicate the examples we've just implemented in LangChain using the plain OpenAI REST API, so you can see the differences.

</template>
<template #vi>

Ở chương sau, tôi sẽ chỉ bạn cách tái hiện các ví dụ ta vừa triển khai trong LangChain bằng OpenAI REST API thuần để bạn thấy khác biệt.

</template>
</Parallel>

## <span class="hh-en">A.1.3 Creating chains and executing them with LCEL</span> <span class="hh-vi">A.1.3 Tạo chain và thực thi bằng LCEL</span>

<Parallel>
<template #en>

One of the benefits of using LangChain is its processing technique built around the concept of a "chain." A chain is a pipeline of components put together to achieve a particular outcome. For example, to illustrate (but do not execute this code snippet), you could create a chain to scrape the latest news from a website, summarize it, and email it to someone, like this:

</template>
<template #vi>

Một lợi ích của LangChain là kỹ thuật xử lý xây quanh khái niệm "chain". Một chain là một pipeline các thành phần ghép lại để đạt một kết quả cụ thể. Ví dụ, để minh họa (nhưng đừng chạy đoạn code này), bạn có thể tạo một chain để cạo tin mới nhất từ một trang web, tóm tắt nó và gửi email cho ai đó như sau:

</template>
</Parallel>

```python
chain = web_scraping | prompt | llm_model | email_text
```

<Parallel>
<template #en>

This declarative, intuitive, and readable method of defining a chain showcases the LangChain Expression Language (LCEL), which I'll cover extensively in a later chapter. For now, let's walk through an example by reimplementing the previous summarization task using LCEL.

First, set up the chain in a new notebook cell as follows:

</template>
<template #vi>

Cách khai báo, trực quan và dễ đọc này để định nghĩa chain phô bày LangChain Expression Language (LCEL) mà tôi sẽ bàn rộng ở một chương sau. Giờ ta hãy đi qua một ví dụ bằng cách cài lại tác vụ tóm tắt trước bằng LCEL.

Trước tiên, hãy dựng chain trong một cell notebook mới như sau:

</template>
</Parallel>

```python
prompt_template = PromptTemplate.from_template("You are an experienced copywriter. Summarize the following text in {num_words} words with a {tone} tone:\n\n{text}")
llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,
    model_name="gpt-4o-mini")

chain = prompt_template | llm
```

<Parallel>
<template #en>

Now, this chain is ready to accept any text, target number of words, and target tone. Execute it as shown below:

</template>
<template #vi>

Giờ chain này sẵn sàng nhận bất kỳ text, số từ đích và giọng đích nào. Hãy chạy nó như dưới đây:

</template>
</Parallel>

```python
response = chain.invoke({"text": segovia_aqueduct_text,
    "num_words": 20,
    "tone": "knowledgeable and engaging"})
print(response.content)
```

<Parallel>
<template #en>

You'll get this output, or similar:

</template>
<template #vi>

Bạn sẽ được kết quả này hay tương tự:

</template>
</Parallel>

```text
The Aqueduct of Segovia: A Roman marvel channeling water to the city, adorned [...]
```

<Parallel>
<template #en>

As you can see, this way of setting up and executing the processing is somewhat simpler than the original imperative approach. The chain pipeline works because both PromptTemplate and ChatOpenAI objects implement a common interface (Runnable) that allows them to be linked. The | syntax is sugar for creating a Chain object behind the scenes.

So far, I've provided a light introduction to LangChain. My goal was to quickly show you what LangChain is, its object model, and how to code with it, knowing you're eager to dive in. I've also shared examples of common LLM applications to give you an idea of what people are building with LLMs. However, if you're not familiar with LLMs, you might want some background information before moving forward. I'll cover that in the next section. If you already have this knowledge, feel free to skip to the next chapter.

</template>
<template #vi>

Như bạn thấy, cách dựng và chạy xử lý này đơn giản hơn chút so với cách mệnh lệnh gốc. Pipeline chain chạy được vì cả đối tượng PromptTemplate lẫn ChatOpenAI đều triển khai một giao diện chung (Runnable) cho phép nối chúng. Cú pháp | là đường cú pháp để tạo một đối tượng Chain đằng sau.

Tới đây, tôi đã giới thiệu nhẹ về LangChain. Mục tiêu của tôi là nhanh chóng cho bạn thấy LangChain là gì, mô hình đối tượng của nó và cách code với nó, vì biết bạn háo hức lặn vào. Tôi cũng đã chia sẻ ví dụ các ứng dụng LLM phổ biến để bạn hình dung người ta đang xây gì bằng LLM. Tuy nhiên nếu bạn chưa quen LLM, bạn có thể muốn chút thông tin nền trước khi tiếp. Tôi sẽ bàn điều đó ở mục sau. Nếu bạn đã có kiến thức này, cứ thoải mái nhảy sang chương sau.

</template>
</Parallel>
