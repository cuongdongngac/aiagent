---
title: "Tracing with LangSmith and RetrievalQA"
description: "Bật tracing LangSmith, đọc trace chain và dựng chain Q&A bằng RetrievalQA."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bộ nhớ hội thoại</span><span class=\"nav-en\">Chatbot Memory</span></span>"
  link: "/ch07/bo-nho-hoi-thoai"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cải thiện độ chính xác RAG</span><span class=\"nav-en\">Improving RAG Accuracy</span></span>"
  link: "/ch08/cai-thien-do-chinh-xac"
---

# <span class="hh-en">Tracing with LangSmith and RetrievalQA</span> <span class="hh-vi">Truy vết bằng LangSmith và RetrievalQA</span>

## <span class="hh-en">7.5 Tracing Execution with LangSmith</span> <span class="hh-vi">7.5 Truy vết thực thi bằng LangSmith</span>

<Parallel>
<template #en>

LangSmith is a comprehensive developer platform for every stage of the LLM-based application lifecycle, whether you're using LangChain or not. It helps you debug, collaborate on, test, and monitor your LLM applications. LLM applications can be unpredictable due to their natural language inputs, which can create edge cases that are hard to reproduce and debug with traditional tools. LangSmith addresses these challenges throughout the LLM application development lifecycle:

- **Development and Debugging:** LangSmith's tracing feature ensures your LLM application workflow executes as expected and helps troubleshoot deviations. Its Hub provides standard, battle-tested prompts for common use cases, speeding up implementation.
- **Evaluation and Testing:** LangSmith supports testing with built-in evaluators for relevance, correctness, and sensitivity of LLM completions. It also provides tools to build datasets from various sources, including production data, for continuous and regression testing.
- **Monitoring:** LangSmith's tracing capabilities allow you to monitor the real-time status of your LLM production application. It supports feedback through human labels and annotations, enabling investigation and correction when the application deviates from the expected path.

To enable LangSmith's tracing, you just need to set up the LangSmith API key and some tracing configurations at the top of your application. For more details on LangSmith and how to set up the API key, refer to the sidebar below.

</template>
<template #vi>

LangSmith là một nền tảng nhà phát triển toàn diện cho mọi giai đoạn vòng đời ứng dụng LLM, dù bạn có dùng LangChain hay không. Nó giúp bạn gỡ lỗi, cộng tác, kiểm thử và giám sát ứng dụng LLM. Ứng dụng LLM có thể khó đoán vì input ngôn ngữ tự nhiên — thứ tạo ra các ca biên khó tái hiện và gỡ lỗi bằng công cụ truyền thống. LangSmith xử lý các thách thức này xuyên suốt vòng đời phát triển ứng dụng LLM:

- **Phát triển và gỡ lỗi (Development and Debugging):** Tính năng tracing của LangSmith đảm bảo workflow ứng dụng LLM của bạn thực thi đúng mong đợi và giúp khắc phục sai lệch. Hub của nó có các prompt chuẩn, đã qua thực chiến cho các use case phổ biến, giúp cài đặt nhanh hơn.
- **Đánh giá và kiểm thử (Evaluation and Testing):** LangSmith hỗ trợ kiểm thử bằng các bộ đánh giá dựng sẵn về độ liên quan, độ đúng và độ nhạy của completion LLM. Nó cũng có công cụ dựng dataset từ nhiều nguồn, kể cả dữ liệu production, cho kiểm thử liên tục và kiểm thử hồi quy (regression testing).
- **Giám sát (Monitoring):** Năng lực tracing của LangSmith cho phép bạn giám sát trạng thái thời gian thực của ứng dụng LLM production. Nó hỗ trợ phản hồi qua nhãn và chú thích của con người, giúp điều tra và sửa chữa khi ứng dụng lệch khỏi đường mong đợi.

Để bật tracing của LangSmith, bạn chỉ cần thiết lập LangSmith API key cùng vài cấu hình tracing ở đầu ứng dụng. Muốn biết thêm chi tiết về LangSmith và cách dựng API key, hãy xem hộp hướng dẫn dưới đây.

</template>
</Parallel>

<CalloutBox type="note" badge="Setting up LangSmith's API Key · Dựng API key LangSmith">

<Parallel compact>
<template #en>

Set up a LangSmith API key as follows:

1. Register at LangSmith: https://smith.langchain.com/. Click the Sign-Up button to create an account using GitHub, Google, Discord, or an email address.
2. Log in to the LangSmith website, click the Settings cog-wheel on the left-hand menu, and then click the Api Keys menu to access the Api Keys page.

*Api Keys screen - Access this screen by clicking the Settings cog-wheel and then the Api Keys menu; you can create a new API key here.*

3. Click the Create API Key button in the top-right corner. Provide a description for the key (e.g., LangChain in Action examples) and select Personal Access Token as the key type. Then click Create API Key. Be sure to copy the key and store it in a secure location, as you won't be able to view it again on the LangSmith site—only the first and last few characters will remain visible.

With the LangSmith API key, you'll be able to use it in your projects.

</template>
<template #vi>

Hãy dựng LangSmith API key như sau:

1. Đăng ký tại LangSmith: https://smith.langchain.com/. Bấm nút Sign-Up để tạo tài khoản bằng GitHub, Google, Discord hay địa chỉ email.
2. Đăng nhập website LangSmith, bấm bánh răng Settings ở menu trái rồi bấm menu Api Keys để vào trang Api Keys.

*Màn hình Api Keys — Vào màn hình này bằng cách bấm bánh răng Settings rồi menu Api Keys; bạn có thể tạo API key mới ở đây.*

3. Bấm nút Create API Key ở góc phải trên. Hãy mô tả cho key (ví dụ LangChain in Action examples) và chọn Personal Access Token làm loại key. Rồi bấm Create API Key. Nhớ chép key và cất ở nơi an toàn vì bạn sẽ không xem lại được nó trên site LangSmith — chỉ vài ký tự đầu và cuối còn hiển thị.

Có LangSmith API key, bạn sẽ dùng được nó trong các dự án của mình.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

The easiest way to enable tracing through LangSmith is by setting a few environment variables before launching your Jupyter notebook. If your notebook is already running, close it first. Then, follow these steps (I am assuming you are using in a Windows cmd shell):

1. Navigate to the notebook folder and activate your virtual environment:

```powershell
C:\Github\building-llm-applications\ch07> env_ch07\Scripts\activate
```

2. Set the following environment variables, which activate and configure tracing through LangSmith (I assume you are in C:\Github\building-llm-applications\ch07, so I have shortened the folder name below):

```powershell
(env_ch07) C:\...\ch07>set LANGSMITH_TRACING=true
(env_ch07) C:\...\ch07>set LANGSMITH_ENDPOINT=https://api.smith.langchain.com
(env_ch07) C:\...\ch07>set LANGSMITH_PROJECT=Q & A chatbot
(env_ch07) C:\...\ch07>set LANGSMITH_API_KEY=<YOUR_LANGSMITH_API_KEY>
```

3. Restart the Jupyter notebook:

```powershell
(env_ch07) C:\...\ch07>jupyter notebook 07-QA_across_documents.ipynb
```

4. Re-run the notebook cells up to the end of Section 7.3 (Q&A Across Documents) or optionally through Section 7.4 (Chatbot Memory).

Once you've completed these steps, LangSmith will have captured tracing information for your notebook execution. You can view and analyze this trace data directly in the LangSmith dashboard.

</template>
<template #vi>

Cách dễ nhất để bật tracing qua LangSmith là đặt vài biến môi trường trước khi khởi động Jupyter notebook. Nếu notebook của bạn đang chạy, hãy đóng nó trước. Rồi làm theo các bước sau (tôi giả định bạn đang dùng shell cmd Windows):

1. Di chuyển tới thư mục notebook và kích hoạt môi trường ảo:

```powershell
C:\Github\building-llm-applications\ch07> env_ch07\Scripts\activate
```

2. Hãy đặt các biến môi trường sau để kích hoạt và cấu hình tracing qua LangSmith (tôi giả định bạn đang ở C:\Github\building-llm-applications\ch07 nên đã rút gọn tên thư mục dưới đây):

```powershell
(env_ch07) C:\...\ch07>set LANGSMITH_TRACING=true
(env_ch07) C:\...\ch07>set LANGSMITH_ENDPOINT=https://api.smith.langchain.com
(env_ch07) C:\...\ch07>set LANGSMITH_PROJECT=Q & A chatbot
(env_ch07) C:\...\ch07>set LANGSMITH_API_KEY=<YOUR_LANGSMITH_API_KEY>
```

3. Hãy khởi động lại Jupyter notebook:

```powershell
(env_ch07) C:\...\ch07>jupyter notebook 07-QA_across_documents.ipynb
```

4. Hãy chạy lại các cell notebook tới hết mục 7.3 (Q&A Across Documents) hoặc tùy chọn tới hết mục 7.4 (Chatbot Memory).

Xong các bước này, LangSmith sẽ đã ghi lại thông tin tracing cho lần chạy notebook của bạn. Bạn có thể xem và phân tích dữ liệu trace này thẳng trong dashboard LangSmith.

</template>
</Parallel>

### <span class="hh-en">7.5.1 Inspecting the LangSmith Traces</span> <span class="hh-vi">7.5.1 Xem xét trace LangSmith</span>

<Parallel>
<template #en>

Go to the LangSmith website (smith.langchain.com) > Projects > Q&A Chatbot. Click the latest trace, as shown in the screenshot below:

</template>
<template #vi>

Hãy vào website LangSmith (smith.langchain.com) > Projects > Q&A Chatbot. Hãy bấm trace mới nhất như trong ảnh chụp dưới đây:

</template>
</Parallel>

<figure id="fig-7-7" data-figs="7.7">
  <img src="/figs/ch07/fig-7-7.jpg" alt="Fig. 7.7 LangSmith high-level trace" />
  <figcaption><strong>Fig. 7.7</strong> LangSmith high-level trace: click the latest trace to get high-level details of the chain execution.<br><strong>Hình 7.7</strong> Trace mức cao LangSmith: bấm trace mới nhất để xem chi tiết mức cao của lần chạy chain.</figcaption>
</figure>

<Parallel>
<template #en>

The current view shows all the traces associated with your Q&A Chatbot project (a project, in LangSmith's terminology is the collection of all the traces associated to an application or to a part of an application), ordered by execution time, with the most recent at the top. When you click any trace, such as the latest one at the top, you will get more details. I have split the three panels into two figures for clarity. <FigRef figs="7.8">Fig. 7.8</FigRef> shows the left-hand panel and the middle panel.

</template>
<template #vi>

Góc nhìn hiện tại cho thấy mọi trace gắn với dự án Q&A Chatbot của bạn (project — theo thuật ngữ LangSmith — là tập hợp mọi trace gắn với một ứng dụng hay một phần ứng dụng), xếp theo thời gian thực thi, mới nhất ở trên cùng. Khi bấm bất kỳ trace nào, như trace mới nhất trên cùng, bạn sẽ được thêm chi tiết. Tôi đã tách ba panel thành hai hình cho rõ. <FigRef figs="7.8">Hình 7.8</FigRef> cho thấy panel trái và panel giữa.

</template>
</Parallel>

<figure id="fig-7-8" data-figs="7.8">
  <img src="/figs/ch07/fig-7-8.jpg" alt="Fig. 7.8 LangSmith trace details" />
  <figcaption><strong>Fig. 7.8</strong> LangSmith trace details obtained by clicking one of the traces, for example, the latest one at the top. You will see three panels: 1) The left panel shows all traces of the Chatbot Q&A project; 2) the middle panel shows the runs of the selected trace.<br><strong>Hình 7.8</strong> Chi tiết trace LangSmith khi bấm một trace, ví dụ trace mới nhất trên cùng. Bạn sẽ thấy ba panel: 1) Panel trái liệt kê mọi trace của dự án Chatbot Q&A; 2) panel giữa cho thấy các run của trace đã chọn.</figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="7.9">Fig. 7.9</FigRef> shows the middle panel and the right-hand panel.

</template>
<template #vi>

<FigRef figs="7.9">Hình 7.9</FigRef> cho thấy panel giữa và panel phải.

</template>
</Parallel>

<figure id="fig-7-9" data-figs="7.9">
  <img src="/figs/ch07/fig-7-9.jpg" alt="Fig. 7.9 Middle and right-hand panels" />
  <figcaption><strong>Fig. 7.9</strong> Middle and right-hand panels you get when clicking the latest trace; 1) the middle panel shows the runs of the selected trace; 2) the right panel shows the input to the selected trace and its output.<br><strong>Hình 7.9</strong> Panel giữa và phải khi bấm trace mới nhất; 1) panel giữa cho thấy các run của trace đã chọn; 2) panel phải cho thấy input của trace đã chọn và output của nó.</figcaption>
</figure>

<Parallel>
<template #en>

Let's go through the three panels shown in the figures above that you see when clicking the latest trace on the Q&A Chatbot project webpage:

- **Left Panel:** Shows the list of all traces associated with your project (Chatbot Q&A), ordered from the latest at the top to the oldest at the bottom. Each trace can be expanded into its inner steps. Click the latest trace, which is the top one.
- **Middle Panel:** Graphically displays the chain execution runs for the selected trace, including the vector-store Retriever and the ChatOpenAI LLM client. Each run represents the execution details of a chain component within the trace. These runs are ordered by execution time and include their duration down to the centisecond.
- **Right Panel:** Shows the trace input (the user question) and its output (the synthesized response).

You can get further details by clicking one of the runs in the middle panel, as shown in <FigRef figs="7.10">Fig. 7.10</FigRef> below:

</template>
<template #vi>

Ta hãy đi qua ba panel trong các hình trên mà bạn thấy khi bấm trace mới nhất trên trang dự án Q&A Chatbot:

- **Panel trái (Left Panel):** Liệt kê mọi trace gắn với dự án của bạn (Chatbot Q&A), xếp từ mới nhất trên cùng tới cũ nhất dưới đáy. Mỗi trace có thể mở rộng thành các bước trong. Hãy bấm trace mới nhất, tức trace trên cùng.
- **Panel giữa (Middle Panel):** Hiển thị đồ họa các run thực thi chain của trace đã chọn, gồm Retriever của vector store và client LLM ChatOpenAI. Mỗi run thể hiện chi tiết thực thi của một thành phần chain trong trace. Các run này xếp theo thời gian thực thi, kèm thời lượng chính xác tới centisecond (phần trăm giây).
- **Panel phải (Right Panel):** Cho thấy input của trace (câu hỏi người dùng) và output của nó (câu trả lời tổng hợp).

Bạn có thể xem thêm chi tiết bằng cách bấm một run trong panel giữa như trong <FigRef figs="7.10">Hình 7.10</FigRef> dưới đây:

</template>
</Parallel>

<figure id="fig-7-10" data-figs="7.10">
  <img src="/figs/ch07/fig-7-10.jpg" alt="Fig. 7.10 Run details" />
  <figcaption><strong>Fig. 7.10</strong> Run details; when you click the Retriever run, its details appear in the right-hand panel, showing its input (the user question) and its output (the documents retrieved from the vector store).<br><strong>Hình 7.10</strong> Chi tiết run; khi bấm run Retriever, chi tiết của nó hiện ở panel phải, cho thấy input (câu hỏi người dùng) và output (các document lấy từ vector store) của nó.</figcaption>
</figure>

<Parallel>
<template #en>

For instance, clicking the Retriever run in the middle panel shows its details in the right-hand panel. You will see the original query in the Input section and the documents retrieved from the vector store in the Output section.

This is just a glimpse of LangSmith's tracing capabilities using a simple chain. I encourage you to examine each chain step in detail. Start by clicking a trace substep in the left panel and then inspect its associated runs by selecting the one you want to examine in the middle panel. If you're eager to experiment, create a new LangSmith project to trace the execution of the research summarization engine we built in chapter 4. This will help you appreciate a more complex trace that captures a wider range of chain components.

Before closing the chapter, I want to mention a useful LangChain class you might consider for simple Q&A chains.

</template>
<template #vi>

Ví dụ, bấm run Retriever trong panel giữa sẽ hiện chi tiết của nó ở panel phải. Bạn sẽ thấy truy vấn gốc trong mục Input và các document lấy từ vector store trong mục Output.

Đây mới chỉ là thoáng thấy năng lực tracing của LangSmith với một chain đơn giản. Tôi khuyến khích bạn xem xét kỹ từng bước chain. Hãy bắt đầu bằng cách bấm một bước con của trace ở panel trái rồi xem các run đi kèm bằng cách chọn run bạn muốn xem trong panel giữa. Nếu háo hức thử nghiệm, hãy tạo một dự án LangSmith mới để truy vết thực thi của engine tóm tắt nghiên cứu ta đã xây ở chương 4. Việc này sẽ giúp bạn cảm nhận một trace phức tạp hơn ghi lại loạt thành phần chain rộng hơn.

Trước khi khép chương, tôi muốn nhắc tới một lớp LangChain hữu ích mà bạn có thể cân nhắc cho các chain Q&A đơn giản.

</template>
</Parallel>

## <span class="hh-en">7.6 Creating a Q&A Chain with RetrievalQA</span> <span class="hh-vi">7.6 Tạo chain hỏi đáp bằng RetrievalQA</span>

<Parallel>
<template #en>

Depending on your specific use case, you might set up a Q&A chain more effectively with the RetrievalQA chain utility function. This is similar to the MapReduceDocumentsChain and load_summarize_chain functions used for summarization chains in the previous chapter:

```python
from langchain.chains import RetrievalQA

rag_chain = RetrievalQA.from_chain_type(
    llm=chatbot, #A
    chain_type="stuff", #B
    retriever=retriever, #C
    return_source_documents=False #D
)
```

You can now execute it with the run() method:

```python
question = "Where was Poseidonia and who renamed it to Paestum? Also tell me the source"
with trace("RetrievalQA", "chain", project_name="Q&A chatbot", inputs={"input": question}) as rt:
    answer = execute_chain(rag_chain, question)
    print(answer)
    rt.end(outputs={"output": answer})
```

This returns the following result, similar to what we got earlier. Notice the input and output properties are called "query" and "result" respectively. Feel free to inspect the RetrievalQA trace in detail on the LangSmith website.

```python
{'query': 'Where was Poseidonia and who renamed it to Paestum? Also tell me the source', 'result': '[…]'}
```

Before moving on, check out the sidebar on how to configure the retriever for other types of searches.

</template>
<template #vi>

Tùy use case cụ thể, bạn có thể dựng chain Q&A hiệu quả hơn bằng hàm tiện ích chain RetrievalQA. Việc này tương tự các hàm MapReduceDocumentsChain và load_summarize_chain dùng cho chain tóm tắt ở chương trước:

```python
from langchain.chains import RetrievalQA

rag_chain = RetrievalQA.from_chain_type(
    llm=chatbot, #A
    chain_type="stuff", #B
    retriever=retriever, #C
    return_source_documents=False #D
)
```

Giờ bạn có thể thực thi nó bằng phương thức run():

```python
question = "Where was Poseidonia and who renamed it to Paestum? Also tell me the source"
with trace("RetrievalQA", "chain", project_name="Q&A chatbot", inputs={"input": question}) as rt:
    answer = execute_chain(rag_chain, question)
    print(answer)
    rt.end(outputs={"output": answer})
```

Lệnh này trả về kết quả sau, tương tự thứ ta đã được trước đó. Hãy để ý các thuộc tính input và output lần lượt tên là "query" và "result". Bạn cứ xem kỹ trace RetrievalQA trên website LangSmith.

```python
{'query': 'Where was Poseidonia and who renamed it to Paestum? Also tell me the source', 'result': '[…]'}
```

Trước khi đi tiếp, hãy xem hộp hướng dẫn về cách cấu hình retriever cho các loại tìm kiếm khác.

</template>
</Parallel>

<CalloutBox type="note" badge="Configuring the Retriever · Cấu hình Retriever">

<Parallel compact>
<template #en>

You can configure the retriever more accurately by setting its parameters:

- **search_type:** Specifies the search algorithm to retrieve from the vector database.
- **search_kwargs:** Specifies the parameters associated with the search algorithm. In Python, kwargs refers to a special syntax (**kwargs) that allows you to pass a variable number of keyword arguments to a function. It collects these arguments into a dictionary, making it easy to handle optional or dynamic function parameters.

By default, the retriever is configured for a plain Similarity Search (with the implicit configuration of `search_type = "similarity"`). However, you can explicitly configure it for a Similarity Search with a Threshold using `search_type="similarity_score_threshold"` or for a Max Marginal Relevance Search with `search_type = "mmr"`. You can provide additional configuration details through the `search_kwargs` parameter.

For example, to perform a similarity search and exclude any result with a similarity score lower than 0.8, while returning 3 results, you can configure the retriever as follows:

```python
retriever = vector_db.as_retriever(
    search_type="similarity_score_threshold",
    search_kwargs={'score_threshold': 0.8, 'k': 3}
)
```

Consult the official documentation for more information on search parameters.

</template>
<template #vi>

Bạn có thể cấu hình retriever chính xác hơn bằng cách đặt các tham số của nó:

- **search_type:** Chỉ định thuật toán tìm kiếm để lấy từ cơ sở dữ liệu vector.
- **search_kwargs:** Chỉ định các tham số đi kèm thuật toán tìm kiếm. Trong Python, kwargs là một cú pháp đặc biệt (**kwargs) cho phép bạn truyền số lượng biến đổi các đối số từ khóa cho một hàm. Nó gom các đối số này thành dictionary, giúp xử lý tham số hàm tùy chọn hay động dễ dàng.

Mặc định, retriever được cấu hình cho tìm kiếm tương đồng thuần (Similarity Search) với cấu hình ngầm `search_type = "similarity"`. Tuy vậy bạn có thể cấu hình tường minh cho tìm kiếm tương đồng có ngưỡng (Similarity Search with a Threshold) bằng `search_type="similarity_score_threshold"` hoặc cho tìm kiếm Max Marginal Relevance (độ liên quan biên tối đa) bằng `search_type = "mmr"`. Bạn có thể cung cấp thêm chi tiết cấu hình qua tham số `search_kwargs`.

Ví dụ, để tìm kiếm tương đồng mà loại mọi kết quả có điểm tương đồng dưới 0,8, đồng thời trả về 3 kết quả, bạn có thể cấu hình retriever như sau:

```python
retriever = vector_db.as_retriever(
    search_type="similarity_score_threshold",
    search_kwargs={'score_threshold': 0.8, 'k': 3}
)
```

Hãy tham khảo tài liệu chính thức để biết thêm thông tin về tham số tìm kiếm.

</template>
</Parallel>

</CalloutBox>

## <span class="hh-en">7.7 Summary</span> <span class="hh-vi">7.7 Tổng kết</span>

<Parallel>
<template #en>

- LangChain abstracts core components of RAG, making the design modular and flexible.
- LangChain's object model includes classes that simplify and abstract the RAG content ingestion phase, such as:
  - **BaseLoader:** Imports a text source into one or more Document objects.
  - **BaseDocumentTransformer:** Transforms a loaded Document, for example, by splitting it into smaller Document chunks.
  - **VectorStore:** Efficiently stores Document objects optimized for semantic searching.
  - **Embedding Models:** Index Document objects with their embeddings (vector representations) when storing them in the vector store.
- The Q&A or retrieval stage of the RAG solution is supported by LangChain abstractions, including:
  - **BasePromptTemplate:** Models a generic prompt and produces a specific PromptValue instance after parameters are fed to it.
  - **BaseRetriever:** Abstracts the retrieval process from the vector store.
  - **BaseLanguageModel:** Abstracts clients to LLMs.
- A typical RAG chain includes a passthrough component, a vector store with a retriever, a prompt template, and an LLM or chat client.
- LLM-based chatbots retain memory of previous questions and responses, preserving context for ongoing queries until a satisfactory answer is achieved.
- Use LangChain's ChatPromptTemplate.from_messages to create prompts and ChatMessageHistory to manage chat history, feeding it into the RAG chain for each interaction between user and LLM.
- LangSmith allows you to analyze execution runs and traces, drilling down into each step to examine the input and output of each component.
- LangChain provides additional specific classes for building Q&A chatbots tailored to simpler use cases.

</template>
<template #vi>

- LangChain trừu tượng hóa các thành phần lõi của RAG, khiến thiết kế mô-đun và linh hoạt.
- Mô hình đối tượng của LangChain gồm các lớp đơn giản hóa và trừu tượng hóa pha nạp nội dung RAG như:
  - **BaseLoader:** Nhập một nguồn text thành một hay nhiều đối tượng Document.
  - **BaseDocumentTransformer:** Biến đổi một Document đã nạp, ví dụ bằng cách chia thành các chunk Document nhỏ hơn.
  - **VectorStore:** Lưu hiệu quả các đối tượng Document, tối ưu cho tìm kiếm ngữ nghĩa.
  - **Embedding Models:** Đánh chỉ mục các đối tượng Document bằng embedding (biểu diễn vector) của chúng khi lưu vào vector store.
- Giai đoạn Q&A hay truy hồi của giải pháp RAG được hỗ trợ bởi các lớp trừu tượng LangChain gồm:
  - **BasePromptTemplate:** Mô hình hóa một prompt chung và cho ra một thực thể PromptValue cụ thể sau khi các tham số được đưa vào.
  - **BaseRetriever:** Trừu tượng hóa quy trình truy hồi từ vector store.
  - **BaseLanguageModel:** Trừu tượng hóa các client tới LLM.
- Một chain RAG điển hình gồm thành phần passthrough, vector store kèm retriever, mẫu prompt, và LLM hay client chat.
- Chatbot dùng LLM giữ bộ nhớ về các câu hỏi và câu trả lời trước, bảo toàn context cho các truy vấn tiếp diễn tới khi đạt đáp án vừa ý.
- Hãy dùng ChatPromptTemplate.from_messages của LangChain để tạo prompt và ChatMessageHistory để quản lý lịch sử chat, đưa nó vào chain RAG ở mỗi lần tương tác giữa người dùng và LLM.
- LangSmith cho phép bạn phân tích các run và trace thực thi, đào sâu từng bước để xem input và output của mỗi thành phần.
- LangChain có thêm các lớp chuyên biệt để xây chatbot Q&A vừa vặn các use case đơn giản hơn.

</template>
</Parallel>
