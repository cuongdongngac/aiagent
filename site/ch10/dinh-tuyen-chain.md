---
title: "10.6 Chain Routing"
description: "Định tuyến câu hỏi tới vector store hay CSDL quan hệ bằng router LLM."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">SQL ngữ nghĩa và Graph</span><span class=\"nav-en\">Semantic SQL and Graph Queries</span></span>"
  link: "/ch10/sql-ngu-nghia-graph"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hậu xử lý retrieval</span><span class=\"nav-en\">Retrieval Post-Processing</span></span>"
  link: "/ch10/hau-xu-ly"
---

# <span class="hh-en">10.6 Chain Routing</span> <span class="hh-vi">10.6 Định tuyến chain</span>

<Parallel>
<template #en>

An application's content might reside in multiple storage types, not just vector stores for unstructured text. You may also use relational databases for structured data, document databases for semi-structured content, and knowledge graph databases for entity relationships. Additionally, the application might need to connect to different LLMs depending on the task, as some LLMs are optimized or more cost-effective for specific functions. As a result, the RAG architecture often branches into a tree structure, with each branch tailored to specific types of queries or tasks, as shown in <FigRef figs="10.6">figure 10.6</FigRef>.

</template>
<template #vi>

Nội dung của một ứng dụng có thể nằm ở nhiều loại lưu trữ, không chỉ vector store cho text phi cấu trúc. Bạn cũng có thể dùng CSDL quan hệ cho dữ liệu có cấu trúc, CSDL tài liệu cho nội dung bán cấu trúc và CSDL đồ thị tri thức cho quan hệ thực thể. Ngoài ra, ứng dụng có thể cần nối tới các LLM khác nhau tùy tác vụ, vì một số LLM tối ưu hay rẻ hơn cho chức năng cụ thể. Kết quả là kiến trúc RAG thường rẽ thành cấu trúc cây, mỗi nhánh vừa vặn từng loại truy vấn hay tác vụ như trong <FigRef figs="10.6">hình 10.6</FigRef>.

</template>
</Parallel>

<figure id="fig-10-6" data-figs="10.6">
  <img src="/figs/ch10/fig-10-6.jpg" alt="Fig. 10.6 Complex RAG architecture with branching" />
  <figcaption><strong>Fig. 10.6</strong> Complex RAG architecture with branching pathways, each optimized for specific tasks, such as answering questions about tourist Destinations (from a vector store) or Accommodation offers (from a relational SQL DB).<br><strong>Hình 10.6</strong> Kiến trúc RAG phức tạp với các nhánh rẽ, mỗi nhánh tối ưu cho tác vụ cụ thể như trả lời câu hỏi về điểm đến du lịch (từ vector store) hay ưu đãi chỗ ở (từ CSDL SQL quan hệ).</figcaption>
</figure>

<Parallel>
<template #en>

This figure illustrates a RAG setup with several branches, each designed to handle different application tasks. For example, one branch could address factual questions about tourist destinations, while another branch handles questions about available accommodation offers.

Suppose a user asks about a tourist destination. In that case, you'd likely route this query to a RAG chain based on a vector store. If the user's question is about accommodation offers, you might route it to a RAG chain connected to the UkBooking database introduced earlier.

To route each question to the correct chain, you use a routing chain. This chain analyzes the question to determine the best-suited chain for handling it. Let's go over the implementation of a routing chain for this purpose.

</template>
<template #vi>

Hình này minh họa một thiết lập RAG với nhiều nhánh, mỗi nhánh xử lý các tác vụ ứng dụng khác nhau. Ví dụ, một nhánh có thể lo câu hỏi thực tế về điểm đến du lịch, còn nhánh khác lo câu hỏi về ưu đãi chỗ ở hiện có.

Giả sử người dùng hỏi về một điểm đến du lịch. Khi đó bạn sẽ định tuyến truy vấn này tới một chain RAG dựa trên vector store. Nếu câu hỏi về ưu đãi chỗ ở, bạn có thể định tuyến nó tới một chain RAG nối với CSDL UkBooking đã giới thiệu trước.

Để định tuyến mỗi câu hỏi tới đúng chain, bạn dùng một chain định tuyến (routing chain). Chain này phân tích câu hỏi để xác định chain phù hợp nhất xử lý nó. Ta hãy đi qua triển khai của một chain định tuyến cho mục đích này.

</template>
</Parallel>

## <span class="hh-en">10.6.1 Setting Up Data Retrievers</span> <span class="hh-vi">10.6.1 Thiết lập các retriever dữ liệu</span>

<Parallel>
<template #en>

To streamline setup, we'll reuse the vector store and relational database configurations from previous sections. Import the necessary libraries:

</template>
<template #vi>

Để dựng gọn, ta sẽ tái dùng cấu hình vector store và CSDL quan hệ từ các mục trước. Hãy import các thư viện cần thiết:

</template>
</Parallel>

```python
from typing import Literal
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI
from pydantic import BaseModel, Field
from langchain.schema.runnable import RunnableLambda
```

<Parallel>
<template #en>

Now create the corresponding retriever chains:

</template>
<template #vi>

Giờ hãy tạo các chain retriever tương ứng:

</template>
</Parallel>

```python
tourist_info_retriever_chain = RunnableLambda(lambda x: x['question']) | uk_with_metadata_collection.as_retriever()

uk_accommodation_retriever_chain = full_sql_gen_chain | sql_query_exec_chain
```

<Parallel>
<template #en>

These retriever chains direct questions to the appropriate data source. Next, we'll build a router to direct user questions to one of these retriever chains.

</template>
<template #vi>

Các chain retriever này đưa câu hỏi tới đúng nguồn dữ liệu. Tiếp theo, ta sẽ xây một router để đưa câu hỏi người dùng tới một trong các chain retriever này.

</template>
</Parallel>

## <span class="hh-en">10.6.2 Setting Up the Query Router</span> <span class="hh-vi">10.6.2 Thiết lập query router</span>

<Parallel>
<template #en>

We'll implement a question router using an LLM. The LLM will analyze each question and determine the best retriever chain based on its content. The prompt will specify the function of each retriever: the vector store for general tourist information and the relational database for accommodation bookings.

The router function, defined in listing 10.11, binds the LLM's response to a typed object, instantiating the datasource attribute with either "tourist_info_store" or "uk_booking_db" depending on the question's intent.

**Listing 10.11 Routing the query to the correct retriever**

</template>
<template #vi>

Ta sẽ triển khai một router câu hỏi bằng LLM. LLM sẽ phân tích mỗi câu hỏi và xác định chain retriever tốt nhất dựa trên nội dung. Prompt sẽ nêu chức năng của mỗi retriever: vector store cho thông tin du lịch chung và CSDL quan hệ cho đặt chỗ ở.

Hàm router — định nghĩa trong liệt kê 10.11 — ràng câu trả lời của LLM vào một đối tượng có kiểu, khởi tạo thuộc tính datasource bằng "tourist_info_store" hay "uk_booking_db" tùy ý định câu hỏi.

**Liệt kê 10.11 Định tuyến truy vấn tới đúng retriever**

</template>
</Parallel>

```python
class RouteQuery(BaseModel):
    """Route a user question to the most relevant datasource."""

    datasource: Literal["tourist_info_store", "uk_booking_db"] = Field(
        ...,
        description="Given a user question, route it either to a tourist info store or to the UK booking database.",
    )

llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model="gpt-4o-mini")
structured_llm_router = llm.with_structured_output(RouteQuery)  # A
system = """You are an expert at routing a user question to a tourist info vector store
or to an UK accommodation booking relational database.
The vector store contains tourist information about UK destinations.
Use the vectorstore for general tourist information questions on UK destinations.
For questions about accommodation availability or booking, use the UK Booking database."""
route_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", system),
        ("human", "{question}"),
    ]
)

question_router = route_prompt | structured_llm_router
```

<Parallel>
<template #en>

This setup enables the LLM to intelligently route each question to the appropriate data source, improving response accuracy based on question intent.

</template>
<template #vi>

Thiết lập này cho phép LLM định tuyến thông minh mỗi câu hỏi tới đúng nguồn dữ liệu, giúp tăng độ chính xác câu trả lời dựa trên ý định câu hỏi.

</template>
</Parallel>

### <span class="hh-en">Testing the Router Chain</span> <span class="hh-vi">Kiểm thử chain router</span>

<Parallel>
<template #en>

Let's test the router chain with a question about tourist information and another about accommodation booking:

</template>
<template #vi>

Ta hãy thử chain router với một câu hỏi về thông tin du lịch và một về đặt chỗ ở:

</template>
</Parallel>

```python
selected_data_source = question_router.invoke(
    {"question": "Have you got any offers in Brighton?"}
)

print(selected_data_source)
```

<Parallel>
<template #en>

Expected output:

</template>
<template #vi>

Kết quả mong đợi:

</template>
</Parallel>

```python
datasource='uk_booking_db'
```

<Parallel>
<template #en>

Then test with a tourist-related question:

</template>
<template #vi>

Rồi thử với một câu hỏi về du lịch:

</template>
</Parallel>

```python
selected_data_source = question_router.invoke(
    {"question": "Where are the best beaches in Cornwall?"}
)

print(selected_data_source)
```

<Parallel>
<template #en>

Expected output:

</template>
<template #vi>

Kết quả mong đợi:

</template>
</Parallel>

```python
datasource='tourist_info_store'
```

<Parallel>
<template #en>

The router correctly identifies the appropriate data source!

</template>
<template #vi>

Router đã xác định đúng nguồn dữ liệu phù hợp!

</template>
</Parallel>

### <span class="hh-en">Setting Up the Retriever Chooser</span> <span class="hh-vi">Thiết lập bộ chọn retriever</span>

<Parallel>
<template #en>

Now, let's implement a function to select the correct retriever based on the chosen data source ('uk_booking_db' or 'tourist_info_store').

**Listing 10.12 Retriever Chooser Function**

</template>
<template #vi>

Giờ ta hãy triển khai một hàm chọn đúng retriever dựa trên nguồn dữ liệu đã chọn ('uk_booking_db' hay 'tourist_info_store').

**Liệt kê 10.12 Hàm chọn retriever**

</template>
</Parallel>

```python
retriever_chains = {
    'tourist_info_store': tourist_info_retriever_chain,
    'uk_booking_db': uk_accommodation_retriever_chain
}

def retriever_chooser(question):
    selected_data_source = question_router.invoke(
        {"question": question})

    return retriever_chains[selected_data_source.datasource]
```

<Parallel>
<template #en>

Let's test the retriever chooser function with a sample question:

</template>
<template #vi>

Ta hãy thử hàm chọn retriever với một câu hỏi mẫu:

</template>
</Parallel>

```python
chosen = retriever_chooser('Tell me about events or festivals in the UK town of Newquay')

print(chosen)
```

<Parallel>
<template #en>

Expected output:

</template>
<template #vi>

Kết quả mong đợi:

</template>
</Parallel>

```python
first=RunnableLambda(lambda x: x['question']) last=VectorStoreRetriever(tags=[...], ...)
```

<Parallel>
<template #en>

The output confirms that the correct retriever chain instance is selected based on the question's intent. This setup ensures the question is routed to the best-matched data source for accurate results.

</template>
<template #vi>

Kết quả xác nhận instance chain retriever đúng đã được chọn dựa trên ý định câu hỏi. Thiết lập này bảo đảm câu hỏi được định tuyến tới nguồn dữ liệu khớp nhất cho kết quả chính xác.

</template>
</Parallel>

## <span class="hh-en">10.6.3 Integrating the Chain Router into a Full RAG Chain</span> <span class="hh-vi">10.6.3 Tích hợp chain router vào chain RAG đầy đủ</span>

<Parallel>
<template #en>

The final step is to integrate the chain router into a complete RAG chain, enabling the workflow of retriever selection, query execution, and answer synthesis. See listing 10.13 for an example.

**Listing 10.13 Full RAG Chain for Routing, Retrieval, and Answer Synthesis**

</template>
<template #vi>

Bước cuối là tích hợp router chain vào một chain RAG hoàn chỉnh, cho phép workflow chọn retriever, chạy truy vấn và tổng hợp đáp án. Hãy xem liệt kê 10.13 làm ví dụ.

**Liệt kê 10.13 Chain RAG đầy đủ cho định tuyến, truy hồi và tổng hợp đáp án**

</template>
</Parallel>

```python
from langchain_core.runnables import RunnablePassthrough

rag_prompt_template = """
Given a question and some context, answer the question.
If you get a structured context, like a tuple, try to infer the meaning of the fields;
typically they refer to accommodation offers, and the number is a percentage discount rate.
If you do not know the answer, just say I do not know.

Context: {context}
Question: {question}
"""

rag_prompt = ChatPromptTemplate.from_template(rag_prompt_template)

def execute_rag_chain(question, chosen_retriever):
    full_rag_chain = (
        {
            "context": {"question": RunnablePassthrough()} | chosen_retriever,  # A
            "question": RunnablePassthrough(),  # B
        }
        | rag_prompt
        | llm
        | StrOutputParser()
    )

    return full_rag_chain.invoke(question)
```

<Parallel>
<template #en>

Let's test the RAG chain with both an accommodation query and a tourist information query.

</template>
<template #vi>

Ta hãy thử chain RAG với cả một truy vấn chỗ ở lẫn một truy vấn thông tin du lịch.

</template>
</Parallel>

### <span class="hh-en">Example: Asking about Accommodation Offers</span> <span class="hh-vi">Ví dụ: Hỏi về ưu đãi lưu trú</span>

```python
question = 'Give me some offers for Cardiff, including the accommodation name and discount rate'

chosen_retriever = retriever_chooser(question)

answer = execute_rag_chain(question, chosen_retriever)
```

<Parallel>
<template #en>

Expected output:

</template>
<template #vi>

Kết quả mong đợi:

</template>
</Parallel>

```text
One offer for Cardiff is the "Early Bird Discount" at Cardiff Camping, which [...]
```

### <span class="hh-en">Example: Asking about Tourist Information</span> <span class="hh-vi">Ví dụ: Hỏi về thông tin du lịch</span>

```python
question_2 = 'Tell me about events or festivals in the UK town of Newquay'

chosen_retriever_2 = retriever_chooser(question_2)

answer2 = execute_rag_chain(question_2, chosen_retriever_2)
```

<Parallel>
<template #en>

Expected output:

</template>
<template #vi>

Kết quả mong đợi:

</template>
</Parallel>

```text
In Newquay, the **Cornish Film Festival** is held annually each November. It [...]
```

<Parallel>
<template #en>

In both cases, the RAG chain correctly routes each question to the appropriate retriever, performs the retrieval, and synthesizes a coherent answer by feeding the context and original question to the LLM.

We're nearing the end of our exploration of advanced RAG techniques. One more topic remains: retrieval post-processing, which focuses on refining the chunks sent as context to the LLM, further optimizing the relevance and clarity of responses.

</template>
<template #vi>

Trong cả hai trường hợp, chain RAG đều định tuyến đúng mỗi câu hỏi tới retriever phù hợp, thực hiện truy hồi và tổng hợp một đáp án mạch lạc bằng cách đưa context và câu hỏi gốc cho LLM.

Ta đã gần hết hành trình khám phá các kỹ thuật RAG nâng cao. Còn một chủ đề nữa: hậu xử lý truy hồi (retrieval post-processing) vốn tập trung mài giũa các chunk gửi làm context cho LLM, tối ưu thêm độ liên quan và rõ ràng của câu trả lời.

</template>
</Parallel>
