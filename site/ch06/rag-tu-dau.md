---
title: "Implementing RAG from Scratch"
description: "Xây chatbot RAG từ API thô, prompt chống ảo giác và bảng thuật ngữ RAG."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Vector store</span><span class=\"nav-en\">Vector Stores</span></span>"
  link: "/ch06/vector-store"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình đối tượng</span><span class=\"nav-en\">Object Model</span></span>"
  link: "/ch07/mo-hinh-doi-tuong"
---

# <span class="hh-en">Implementing RAG from Scratch</span> <span class="hh-vi">Cài đặt RAG từ đầu</span>

## <span class="hh-en">6.3 Implementing RAG from Scratch</span> <span class="hh-vi">6.3 Cài đặt RAG từ đầu</span>

<Parallel>
<template #en>

Let's implement RAG by building a chatbot that uses the gpt-4o-mini model and a vector database. We will then ask it the same question about Paestum's temples that you asked ChatGPT in section 6.1.1. When using ChatGPT, you had to send a prompt with both the question and the full text on Paestum from Britannica. Once you build your own chatbot, you will only need to ask the question, as shown in <FigRef figs="6.5">Fig. 6.5</FigRef> below.

</template>
<template #vi>

Ta hãy cài đặt RAG bằng cách xây một chatbot dùng mô hình gpt-4o-mini và cơ sở dữ liệu vector. Rồi ta sẽ hỏi nó đúng câu về các đền Paestum mà bạn đã hỏi ChatGPT ở mục 6.1.1. Khi dùng ChatGPT, bạn phải gửi prompt gồm cả câu hỏi lẫn toàn văn về Paestum từ Britannica. Một khi đã xây chatbot riêng, bạn chỉ cần hỏi câu hỏi như minh họa trong <FigRef figs="6.5">Hình 6.5</FigRef> dưới đây.

</template>
</Parallel>

<figure id="fig-6-5" data-figs="6.5">
  <img src="/figs/ch06/fig-6-5.jpg" alt="Fig. 6.5 RAG architecture with Chroma DB and GPT-4o-mini" />
  <figcaption><strong>Fig. 6.5</strong> RAG Architecture including Chroma DB and GPT-4o-mini model.<br><strong>Hình 6.5</strong> Kiến trúc RAG gồm Chroma DB và mô hình GPT-4o-mini.</figcaption>
</figure>

<Parallel>
<template #en>

As you can see in the architectural diagram in <FigRef figs="6.5">Fig. 6.5</FigRef>, the chatbot will query Chroma, retrieve the content, and feed it to GPT-4o-mini with the original question to get the full answer.

We'll build the chatbot step by step by implementing a few functions. First, import the OpenAI library and set the OpenAI API key (assuming you're using the same notebook from the previous section):

```python
from openai import OpenAI
import getpass

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

Now instantiate the OpenAI client:

```python
openai_client = OpenAI(api_key=OPENAI_API_KEY)
```

</template>
<template #vi>

Như bạn thấy trong biểu đồ kiến trúc ở <FigRef figs="6.5">Hình 6.5</FigRef>, chatbot sẽ truy vấn Chroma, lấy nội dung rồi đưa cho GPT-4o-mini cùng câu hỏi gốc để lấy đáp án đầy đủ.

Ta sẽ xây chatbot từng bước bằng cách cài đặt vài hàm. Trước hết, hãy import thư viện OpenAI và đặt OpenAI API key (giả sử bạn dùng cùng notebook của mục trước):

```python
from openai import OpenAI
import getpass

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

Giờ hãy khởi tạo OpenAI client:

```python
openai_client = OpenAI(api_key=OPENAI_API_KEY)
```

</template>
</Parallel>

### <span class="hh-en">6.3.1 Retrieving Content from the Vector Database</span> <span class="hh-vi">6.3.1 Truy hồi nội dung từ cơ sở dữ liệu vector</span>

<Parallel>
<template #en>

As you already know how to perform a semantic search against the vector store, let's wrap that code into a reusable function:

```python
def query_vector_database(question):
    results = tourism_collection.query(
        query_texts=[question],
        n_results=1
    )
    results_text = results['documents'][0][0]
    return results_text
```

Let's try out this function against the same question we asked previously:

```python
results_text = query_vector_database("How many Doric temples are in Paestum")
print(results_text)
```

You will see output like this:

```text
The ancient Greek part of Paestum consists of two sacred areas containing three Doric temples […]
```

This is the result we expected: notice the retrieved chunk correctly contains the text "three Doric temples".

</template>
<template #vi>

Vì bạn đã biết tìm kiếm ngữ nghĩa trên vector store, ta hãy gói code đó thành một hàm tái dùng:

```python
def query_vector_database(question):
    results = tourism_collection.query(
        query_texts=[question],
        n_results=1
    )
    results_text = results['documents'][0][0]
    return results_text
```

Ta hãy thử hàm này với đúng câu hỏi đã hỏi trước đó:

```python
results_text = query_vector_database("How many Doric temples are in Paestum")
print(results_text)
```

Bạn sẽ thấy output dạng này:

```text
The ancient Greek part of Paestum consists of two sacred areas containing three Doric temples […]
```

Đây là kết quả ta mong đợi: hãy để ý chunk lấy được chứa đúng text "three Doric temples" (ba đền Doric).

</template>
</Parallel>

### <span class="hh-en">6.3.2 Invoking the LLM</span> <span class="hh-vi">6.3.2 Gọi LLM</span>

<Parallel>
<template #en>

We need to craft a prompt that combines the user's question with the context retrieved from the vector database, and then submit it to the LLM. To get started, we'll use a simple prompt and encapsulate the code for calling the LLM in a new function, as shown in Listing 6.2. For this example, I've set the temperature to 0.7 to introduce some controlled randomness in the responses.

**Listing 6.2 Functions to define and execute a prompt**

```python
def prompt_template(question, context):
    return f'Read the following text and answer this question: {question}. \
Text: {context}'

def execute_llm_prompt(prompt_input):
    prompt_response = openai_client.chat.completions.create(
        model='gpt-4o-mini',
        messages=[
            {"role": "system", "content": "You are an assistant for question answering."},
            {"role": "user", "content": prompt_input}
        ],
        temperature=0.7
    )
    return prompt_response
```

**Using a simple Q&A prompt**

Let's test the functions with the question that made ChatGPT hallucinate:

```python
trick_question = "How many columns have the three temples got in total?"
tq_result_text = query_vector_database(trick_question)
tq_prompt = prompt_template(trick_question, tq_result_text)
tq_prompt_response = execute_llm_prompt(tq_prompt)
print(tq_prompt_response)
```

We get:

```text
ChatCompletion(id='chatcmpl-9nCGTTSUBJUmAOZWVIGbF8OE7nLF5', choices=[Choice(…)]
```

The gpt-4o-mini model did not hallucinate. It correctly recognized it didn't have enough information to answer the question. A few months ago, when I ran the same code against the gpt-3.5-turbo model, it gave a wrong answer of 24 columns, with incorrect assumptions about the number of columns in each temple. I'll show you below how I fixed the issue.

**Using a Safer Q&A Prompt**

Hallucinations can be mitigated in general by using a well-known prompt for Q&A, available on the Langchain Hub web page (part of LangSmith).

</template>
<template #vi>

Ta cần soạn một prompt kết hợp câu hỏi người dùng với context lấy từ cơ sở dữ liệu vector, rồi gửi nó cho LLM. Để bắt đầu, ta sẽ dùng một prompt đơn giản và gói code gọi LLM vào một hàm mới như trong liệt kê 6.2. Trong ví dụ này, tôi đặt temperature là 0,7 để đưa chút ngẫu nhiên có kiểm soát vào câu trả lời.

**Liệt kê 6.2 Các hàm định nghĩa và thực thi prompt**

```python
def prompt_template(question, context):
    return f'Read the following text and answer this question: {question}. \
Text: {context}'

def execute_llm_prompt(prompt_input):
    prompt_response = openai_client.chat.completions.create(
        model='gpt-4o-mini',
        messages=[
            {"role": "system", "content": "You are an assistant for question answering."},
            {"role": "user", "content": prompt_input}
        ],
        temperature=0.7
    )
    return prompt_response
```

**Dùng một prompt Q&A đơn giản**

Ta hãy thử các hàm với câu hỏi từng khiến ChatGPT ảo giác:

```python
trick_question = "How many columns have the three temples got in total?"
tq_result_text = query_vector_database(trick_question)
tq_prompt = prompt_template(trick_question, tq_result_text)
tq_prompt_response = execute_llm_prompt(tq_prompt)
print(tq_prompt_response)
```

Ta được:

```text
ChatCompletion(id='chatcmpl-9nCGTTSUBJUmAOZWVIGbF8OE7nLF5', choices=[Choice(…)]
```

Mô hình gpt-4o-mini đã không ảo giác. Nó nhận đúng rằng mình không đủ thông tin để trả lời câu hỏi. Vài tháng trước, khi tôi chạy cùng code với mô hình gpt-3.5-turbo, nó cho đáp án sai là 24 cột, với các giả định sai về số cột mỗi đền. Tôi sẽ chỉ bạn dưới đây cách tôi sửa vấn đề.

**Dùng một prompt Q&A an toàn hơn**

Nhìn chung, ảo giác có thể giảm bớt bằng cách dùng một prompt Q&A nổi tiếng có trên trang Langchain Hub (một phần của LangSmith).

</template>
</Parallel>

<CalloutBox type="note" badge="Tip · Mẹo">

<Parallel compact>
<template #en>

Langchain Hub (https://smith.langchain.com/hub) is a popular LLM resource, constantly updated with open-source models, prompts, and advice on use cases. I highly recommend checking it out.

</template>
<template #vi>

Langchain Hub (https://smith.langchain.com/hub) là một tài nguyên LLM phổ biến, liên tục cập nhật mô hình mã nguồn mở, prompt và lời khuyên use case. Tôi đặc biệt khuyên bạn nên ghé qua.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Here is the recommended hallucination-safe RAG prompt from https://smith.langchain.com/hub/rlm/rag-prompt:

Use the following pieces of retrieved context to answer the question. If you don't know the answer, just say that you don't know. Use three sentences maximum and keep the answer concise.

Question: {question}

Context: {context}

Answer:

Let's update the prompt template function accordingly:

```python
def prompt_template(question, text):
    return f"Use the following pieces of retrieved context to answer the question. If you don't know the answer, just say that you don't know. Use three sentences maximum and keep the answer concise.\n\nQuestion: {question}\n\nContext: {text}\n\nAnswer:"
```

Now let's re-submit the trick question:

```python
trick_question = "How many columns have the three temples got in total?"
tq_result_text = query_vector_database(trick_question)
tq_prompt = prompt_template(trick_question, tq_result_text)
tq_prompt_response = execute_llm_prompt(tq_prompt)
print(tq_prompt_response)
```

We get this:

```text
ChatCompletion(id='chatcmpl-9nCco9P3xSdArsptotrmJEjtd2N5D', choices=[Choice(…)]
```

Well done! You have prevented the LLM from hallucinating. Your chatbot will now only use the knowledge stored in the vector database or admit explicitly it doesn't know the answer.

</template>
<template #vi>

Dưới đây là prompt RAG chống ảo giác được khuyên dùng từ https://smith.langchain.com/hub/rlm/rag-prompt:

Use the following pieces of retrieved context to answer the question. If you don't know the answer, just say that you don't know. Use three sentences maximum and keep the answer concise. (Hãy dùng các mẩu context đã lấy dưới đây để trả lời câu hỏi. Nếu bạn không biết đáp án, cứ nói là bạn không biết. Dùng tối đa ba câu và giữ đáp án súc tích.)

Question: {question} (Câu hỏi: {question})

Context: {context} (Context: {context})

Answer: (Đáp án:)

Ta hãy cập nhật hàm mẫu prompt tương ứng:

```python
def prompt_template(question, text):
    return f"Use the following pieces of retrieved context to answer the question. If you don't know the answer, just say that you don't know. Use three sentences maximum and keep the answer concise.\n\nQuestion: {question}\n\nContext: {text}\n\nAnswer:"
```

Giờ ta hãy gửi lại câu hỏi đánh đố:

```python
trick_question = "How many columns have the three temples got in total?"
tq_result_text = query_vector_database(trick_question)
tq_prompt = prompt_template(trick_question, tq_result_text)
tq_prompt_response = execute_llm_prompt(tq_prompt)
print(tq_prompt_response)
```

Ta được thế này:

```text
ChatCompletion(id='chatcmpl-9nCco9P3xSdArsptotrmJEjtd2N5D', choices=[Choice(…)]
```

Giỏi lắm! Bạn đã ngăn LLM ảo giác. Chatbot của bạn giờ sẽ chỉ dùng tri thức lưu trong cơ sở dữ liệu vector hoặc thừa nhận rõ ràng là nó không biết đáp án.

</template>
</Parallel>

### <span class="hh-en">6.3.3 Building the Chatbot</span> <span class="hh-vi">6.3.3 Xây chatbot</span>

<Parallel>
<template #en>

We can now implement the chatbot with a single function, using the code we've covered in this section:

```python
def my_chatbot(question):
    results_text = query_vector_database(question) #A
    prompt_input = prompt_template(question, results_text) #B
    prompt_output = execute_llm_prompt(prompt_input) #C
    return prompt_output
```

Let's test it with the original question:

```python
question = "Let me know how many temples there are in Paestum, who constructed them, and what architectural style they are"
result = my_chatbot(question)
print(result)
```

We get:

```text
ChatCompletion(id='chatcmpl-9nCmZjXJHXVEZLjNpQdAlrnm3K691', choices=[Choice(…)]
```

The synthesized response is comprehensive as it answers all the questions we asked.

You should be proud of what you have achieved so far! You've implemented a basic chatbot that can answer questions based on text imported into the vector database and provide additional information if needed. It won't return information not in the vector database, so it won't hallucinate or make up answers.

The key takeaway is that you now understand the internals of a Q&A LLM-based system, the components of the RAG design pattern, and its workflow. This knowledge will help you when using frameworks like LangChain, LlamaIndex, and Semantic Kernel, which might hide their implementation details. You'll be better equipped to troubleshoot problems and understand what's going on behind the scenes.

Before re-implementing RAG with LangChain, let's recap the RAG terminology you've learned so far.

</template>
<template #vi>

Giờ ta có thể cài đặt chatbot bằng một hàm duy nhất, dùng code đã bàn trong mục này:

```python
def my_chatbot(question):
    results_text = query_vector_database(question) #A
    prompt_input = prompt_template(question, results_text) #B
    prompt_output = execute_llm_prompt(prompt_input) #C
    return prompt_output
```

Ta hãy thử nó với câu hỏi gốc:

```python
question = "Let me know how many temples there are in Paestum, who constructed them, and what architectural style they are"
result = my_chatbot(question)
print(result)
```

Ta được:

```text
ChatCompletion(id='chatcmpl-9nCmZjXJHXVEZLjNpQdAlrnm3K691', choices=[Choice(…)]
```

Câu trả lời tổng hợp rất đầy đủ vì nó đáp ứng mọi câu hỏi ta đã hỏi.

Bạn nên tự hào về những gì đã đạt được tới đây! Bạn đã cài đặt một chatbot cơ bản có thể trả lời câu hỏi dựa trên text nhập vào cơ sở dữ liệu vector và cung cấp thêm thông tin khi cần. Nó sẽ không trả thông tin ngoài cơ sở dữ liệu vector nên sẽ không ảo giác hay bịa đáp án.

Điểm mấu chốt là giờ bạn đã hiểu nội tình của một hệ thống Q&A dùng LLM, các thành phần của mẫu thiết kế RAG và workflow của nó. Kiến thức này sẽ giúp bạn khi dùng các framework như LangChain, LlamaIndex và Semantic Kernel vốn có thể giấu chi tiết cài đặt. Bạn sẽ đủ sức khắc phục sự cố và hiểu chuyện gì diễn ra đằng sau hậu trường.

Trước khi cài đặt lại RAG bằng LangChain, ta hãy ôn lại thuật ngữ RAG bạn đã học tới đây.

</template>
</Parallel>

### <span class="hh-en">6.3.4 Recap on RAG Terminology</span> <span class="hh-vi">6.3.4 Ôn lại thuật ngữ RAG</span>

<Parallel>
<template #en>

Throughout this chapter, you've been learning and refining RAG terminology. Some terms may have similar meanings to ones you've seen earlier. The table below will help consolidate your understanding, especially for concepts that can be expressed with different terms.

**Table 6.2 RAG Glossary**

| Term | Definition | Alternative Terms |
|---|---|---|
| Retrieval Augmented Generation (RAG) | Use case involving the generation of text (typically an answer) augmented with information retrieved from a content store optimized for semantic searches, typically a vector store | Q&A |
| Text chunk | A fragment of text from a document. Documents are split into chunks for more effective searching, especially when stored in specialized unstructured text stores like vector stores | Text fragment, chunk, text node, node |
| Embeddings | Numerical (vector) representation of a piece of text, used to index text chunks for semantic searches | Vector |
| RAG content ingestion stage | Phase in the RAG design where text is imported and indexed into a context store for efficient retrieval against a natural language question. In a vector store, text is broken into chunks and indexed through their associated embeddings | Text indexing, text vectorization |
| Vector store | In-memory store or specialized database holding text chunks and their related embeddings, which serve as their index | Vector database |
| Semantic similarity | Comparing pieces of text based on their meaning, typically by calculating the distance between the embeddings of the text pieces. This can be done using cosine distance or Euclidean distance | vector similarity, cosine similarity |
| Semantic search | Searching for information based on its meaning. This involves performing semantic similarity between the embeddings of the search question and the text chunks in a vector store | Q&A, vector search |
| Context | Text (or information) provided in the prompt along with the user question, used to formulate an answer. This can be a full document or a list of text chunks retrieved from a vector store through semantic search |  |
| Synthesize | Generate an answer, typically from a user question and a "context" that provides the necessary information | Generate |
| RAG Question & Answer stage | Phase in the RAG design where a user asks a search question, the application performs a semantic search against a content store (typically a vector store), and feeds the LLM the original question along with the "context" retrieved from the store. The LLM then synthesizes and returns the answer to the application, which passes it on to the user | RAG Question-Answering stage |

You are now ready to re-implement RAG with LangChain, which you will do in the next chapter.

</template>
<template #vi>

Xuyên suốt chương này, bạn đã học và mài giũa thuật ngữ RAG. Vài thuật ngữ có thể đồng nghĩa với những thuật ngữ bạn đã thấy trước đó. Bảng dưới đây sẽ giúp củng cố hiểu biết của bạn, nhất là với các khái niệm diễn đạt được bằng nhiều thuật ngữ khác nhau.

**Bảng 6.2 Bảng thuật ngữ RAG**

| Thuật ngữ | Định nghĩa | Thuật ngữ khác |
|---|---|---|
| Retrieval Augmented Generation (RAG, tạo sinh tăng cường bằng truy hồi) | Use case tạo text (thường là đáp án) được tăng cường bằng thông tin lấy từ kho nội dung tối ưu cho tìm kiếm ngữ nghĩa — thường là vector store | Q&A |
| Text chunk (chunk text) | Một mảnh text từ tài liệu. Tài liệu được chia thành chunk để tìm kiếm hiệu quả hơn, nhất là khi lưu trong kho text phi cấu trúc chuyên dụng như vector store | Text fragment, chunk, text node, node |
| Embeddings (vector nhúng) | Biểu diễn số (vector) của một mẩu text, dùng để đánh chỉ mục các chunk text cho tìm kiếm ngữ nghĩa | Vector |
| RAG content ingestion stage (giai đoạn nạp nội dung RAG) | Pha trong thiết kế RAG nơi text được nhập và đánh chỉ mục vào kho context để truy hồi hiệu quả trước câu hỏi ngôn ngữ tự nhiên. Trong vector store, text được tách thành chunk và đánh chỉ mục qua embedding đi kèm của chúng | Text indexing, text vectorization |
| Vector store (kho vector) | Kho in-memory hay cơ sở dữ liệu chuyên dụng giữ các chunk text cùng embedding liên quan của chúng — vốn đóng vai trò chỉ mục | Vector database |
| Semantic similarity (độ tương đồng ngữ nghĩa) | So sánh các mẩu text dựa trên ý nghĩa, thường bằng cách tính khoảng cách giữa các embedding của các mẩu text. Việc này có thể làm bằng khoảng cách cosine hay khoảng cách Euclidean | vector similarity, cosine similarity |
| Semantic search (tìm kiếm ngữ nghĩa) | Tìm thông tin dựa trên ý nghĩa của nó. Việc này gồm tính độ tương đồng ngữ nghĩa giữa embedding của câu hỏi tìm kiếm với các chunk text trong vector store | Q&A, vector search |
| Context (ngữ cảnh) | Text (hay thông tin) đưa trong prompt cùng câu hỏi người dùng, dùng để soạn đáp án. Đây có thể là toàn văn tài liệu hay danh sách chunk text lấy từ vector store qua tìm kiếm ngữ nghĩa |  |
| Synthesize (tổng hợp) | Sinh một đáp án, thường từ câu hỏi người dùng và một "context" cung cấp thông tin cần thiết | Generate |
| RAG Question & Answer stage (giai đoạn hỏi đáp RAG) | Pha trong thiết kế RAG nơi người dùng hỏi một câu tìm kiếm, ứng dụng tìm kiếm ngữ nghĩa trên kho nội dung (thường là vector store) rồi đưa cho LLM câu hỏi gốc cùng "context" lấy từ kho. LLM sau đó tổng hợp và trả đáp án cho ứng dụng, và ứng dụng chuyển tới người dùng | RAG Question-Answering stage |

Giờ bạn đã sẵn sàng cài đặt lại RAG bằng LangChain — việc bạn sẽ làm ở chương tiếp theo.

</template>
</Parallel>

## <span class="hh-en">6.4 Summary</span> <span class="hh-vi">6.4 Tổng kết</span>

<Parallel>
<template #en>

- Implement a minimalistic Q&A chatbot by feeding a question and supporting document to an LLM like ChatGPT or Claude.
- For answering questions over a knowledge base, use RAG, which includes a vector store, a retriever, and an LLM to synthesize responses.
- The RAG design pattern has two stages: ingestion (populating the vector store with text and embeddings) and Q&A (retrieving relevant documents and generating responses).
- A vector store is a specialized database optimized for storing and retrieving text through related embeddings.
- Many vector stores evolved from in-memory libraries to full-fledged persistent databases.
- You can implement a simple RAG system by directly using the APIs of the LLM (such as the OpenAI API) and the vector store (such as the Chroma DB API).

</template>
<template #vi>

- Cài đặt một chatbot Q&A tối giản bằng cách đưa câu hỏi và tài liệu hỗ trợ cho một LLM như ChatGPT hay Claude.
- Muốn trả lời câu hỏi trên kho tri thức, hãy dùng RAG gồm vector store, retriever và LLM để tổng hợp câu trả lời.
- Mẫu thiết kế RAG có hai giai đoạn: ingestion (điền vector store bằng text và embedding) và Q&A (lấy tài liệu liên quan và sinh câu trả lời).
- Vector store là cơ sở dữ liệu chuyên dụng tối ưu để lưu và lấy text qua embedding liên quan.
- Nhiều vector store đã tiến hóa từ thư viện in-memory thành cơ sở dữ liệu bền bỉ đầy đủ.
- Bạn có thể cài một hệ RAG đơn giản bằng cách dùng thẳng API của LLM (như OpenAI API) và của vector store (như Chroma DB API).

</template>
</Parallel>
