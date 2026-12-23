---
title: "8.4 Embedding Strategy (Summaries & Questions)"
description: "Nhúng tóm tắt chunk và câu hỏi giả định bằng MultiVectorRetriever."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nhúng chunk con với retriever</span><span class=\"nav-en\">Child Chunk Embeddings</span></span>"
  link: "/ch08/nhung-retriever"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mở rộng và đa dạng</span><span class=\"nav-en\">Expansion & Diversity</span></span>"
  link: "/ch08/mo-rong-da-dang"
---

# <span class="hh-en">8.4.3 Embedding Document Summaries</span> <span class="hh-vi">8.4.3 Nhúng bản tóm tắt tài liệu</span>

<Parallel>
<template #en>

Embeddings from coarse chunks are often ineffective because they capture too much irrelevant content. A large chunk may include filler text or minor details that dilute the semantic value of the embeddings, making them less focused and less useful.

To address this, you can create a summary of the coarse chunk and generate embeddings from it. These summary embeddings are then stored alongside the original chunk embeddings, as shown in <FigRef figs="8.5">figure 8.5</FigRef>. Because the summary is more concise and relevant, the resulting embeddings are denser and more effective for retrieval, reducing noise and improving search precision.

</template>
<template #vi>

Embedding từ chunk thô thường kém hiệu quả vì chúng ôm quá nhiều nội dung không liên quan. Một chunk lớn có thể gồm text độn hay chi tiết vụn làm loãng giá trị ngữ nghĩa của embedding, khiến chúng kém tập trung và kém hữu ích.

Để xử lý, bạn có thể tạo bản tóm tắt của chunk thô và sinh embedding từ nó. Các embedding tóm tắt này sau đó được lưu cùng với embedding của chunk gốc như trong <FigRef figs="8.5">hình 8.5</FigRef>. Vì bản tóm tắt súc tích và liên quan hơn, các embedding thu được đặc hơn và hiệu quả hơn cho truy hồi, giảm nhiễu và tăng độ chính xác tìm kiếm.

</template>
</Parallel>

<figure id="fig-8-5" data-figs="8.5">
  <img src="/figs/ch08/fig-8-5.jpg" alt="Fig. 8.5 Chunk summary embedding" />
  <figcaption><strong>Fig. 8.5</strong> Chunk Summary Embedding—A coarse chunk is indexed with its own embedding and an additional embedding from its summary. This allows for more accurate retrieval when answering detailed questions.<br><strong>Hình 8.5</strong> Nhúng tóm tắt chunk — Một chunk thô được đánh chỉ mục bằng embedding của chính nó và một embedding bổ sung từ bản tóm tắt. Nhờ đó truy hồi chính xác hơn khi trả lời câu hỏi chi tiết.</figcaption>
</figure>

<Parallel>
<template #en>

To start, import the required libraries for building the summarization and retrieval setup:

</template>
<template #vi>

Để bắt đầu, hãy import các thư viện cần thiết để dựng bộ tóm tắt và truy hồi:

</template>
</Parallel>

```python
from langchain.retrievers.multi_vector import MultiVectorRetriever
from langchain.storage import InMemoryByteStore
from langchain_chroma import Chroma
from langchain_openai import ChatOpenAI
from langchain_openai import OpenAIEmbeddings
from langchain_community.document_loaders import AsyncHtmlLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
import uuid
```

### <span class="hh-en">Setting Up the MultiVectorRetriever</span> <span class="hh-vi">Thiết lập MultiVectorRetriever</span>

<Parallel>
<template #en>

First, create a collection to store the summaries and set up the document store (`InMemoryByteStore`). Then, configure the `MultiVectorRetriever` to use these components, as shown in Listing 8.6.

**Listing 8.6 Injecting summary collection and document store into MultiVectorRetriever**

</template>
<template #vi>

Trước tiên, hãy tạo một collection để lưu các bản tóm tắt và dựng kho tài liệu (`InMemoryByteStore`). Rồi cấu hình `MultiVectorRetriever` dùng các thành phần này như trong liệt kê 8.6.

**Liệt kê 8.6 Tiêm collection tóm tắt và kho tài liệu vào MultiVectorRetriever**

</template>
</Parallel>

```python
parent_splitter = RecursiveCharacterTextSplitter(chunk_size=3000)  # A

summaries_collection = Chroma(  # B
    collection_name="uk_summaries",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

summaries_collection.reset_collection()  # C

doc_byte_store = InMemoryByteStore()  # D
doc_key = "doc_id"

multi_vector_retriever = MultiVectorRetriever(  # E
    vectorstore=summaries_collection,
    byte_store=doc_byte_store
)
```

### <span class="hh-en">Setting Up the Summarization Chain</span> <span class="hh-vi">Thiết lập chain tóm tắt</span>

<Parallel>
<template #en>

Use an LLM to generate summaries of the coarse chunks. Define a summarization chain that extracts the content, prompts the LLM, and parses the response into a usable format:

</template>
<template #vi>

Hãy dùng LLM để sinh bản tóm tắt cho các chunk thô. Hãy định nghĩa một chain tóm tắt để trích nội dung, nhắc LLM và phân tích câu trả lời thành định dạng dùng được:

</template>
</Parallel>

```python
llm = ChatOpenAI(model="gpt-4o-mini", openai_api_key=OPENAI_API_KEY)

summarization_chain = (
    {"document": lambda x: x.page_content}  # A
    | ChatPromptTemplate.from_template("Summarize the following document:\n{document}")  # B
    | llm  # C
    | StrOutputParser())  # D
```

### <span class="hh-en">Ingesting Coarse Chunks and Summaries into Stores</span> <span class="hh-vi">Nạp chunk thô và bản tóm tắt vào các store</span>

<Parallel>
<template #en>

Next, load the content, split it into coarse chunks, generate summaries, and store both in the appropriate collections, as shown in listing 8.7.

**Listing 8.7 Ingesting Coarse Chunks and Their Summaries**

</template>
<template #vi>

Tiếp theo, hãy tải nội dung, chia thành chunk thô, sinh bản tóm tắt và lưu cả hai vào các collection phù hợp như trong liệt kê 8.7.

**Liệt kê 8.7 Nạp chunk thô và bản tóm tắt của chúng**

</template>
</Parallel>

```python
for destination_url in uk_destination_urls:
    html_loader = AsyncHtmlLoader(destination_url)  # A
    html_docs = html_loader.load()  # B
    text_docs = html2text_transformer.transform_documents(html_docs)  # C

    coarse_chunks = parent_splitter.split_documents(text_docs)  # D

    coarse_chunks_ids = [str(uuid.uuid4()) for _ in coarse_chunks]
    all_summaries = []
    for i, coarse_chunk in enumerate(coarse_chunks):  # E

        coarse_chunk_id = coarse_chunks_ids[i]

        summary_text = summarization_chain.invoke(coarse_chunk)  # F
        summary_doc = Document(page_content=summary_text, metadata={doc_key: coarse_chunk_id})

        all_summaries.append(summary_doc)  # G

    print(f'Ingesting {destination_url}')
    multi_vector_retriever.vectorstore.add_documents(all_summaries)  # H
    multi_vector_retriever.docstore.mset(list(zip(coarse_chunks_ids, coarse_chunks)))  # I
```

<Parallel>
<template #en>

When running the code in listing 8.6, you may notice that processing is slower compared to using child embeddings. This slowdown is due to the time required to submit each coarse chunk for summarization to the LLM, which is a more computationally intensive step.

</template>
<template #vi>

Khi chạy code trong liệt kê 8.6, bạn có thể thấy xử lý chậm hơn so với dùng embedding con. Chậm là vì cần thời gian gửi mỗi chunk thô cho LLM tóm tắt, vốn là bước tốn tính toán hơn.

</template>
</Parallel>

### <span class="hh-en">Performing a Search Using the MultiVectorRetriever</span> <span class="hh-vi">Tìm kiếm bằng MultiVectorRetriever</span>

<Parallel>
<template #en>

Once the ingestion is complete, you can perform a search using the `MultiVectorRetriever`, which now utilizes the summaries for each travel destination:

</template>
<template #vi>

Khi nạp xong, bạn có thể tìm kiếm bằng `MultiVectorRetriever` vốn giờ dùng các bản tóm tắt cho mỗi điểm đến du lịch:

</template>
</Parallel>

```python
retrieved_docs = multi_vector_retriever.invoke("Cornwall travel")
```

<Parallel>
<template #en>

If you print the first result (`retrieved_docs_only[0]`), you'll see a large chunk similar to those retrieved when using child embeddings. These larger chunks provide more context, making them effective when passed as input to the LLM.

</template>
<template #vi>

Nếu bạn in kết quả đầu tiên (`retrieved_docs_only[0]`), bạn sẽ thấy một chunk lớn tương tự các chunk lấy được khi dùng embedding con. Các chunk lớn này cho nhiều context hơn, nên hiệu quả khi truyền làm đầu vào cho LLM.

</template>
</Parallel>

### <span class="hh-en">Comparing with Direct Semantic Search on Summaries</span> <span class="hh-vi">Đối chiếu với tìm kiếm ngữ nghĩa trực tiếp trên bản tóm tắt</span>

<Parallel>
<template #en>

For comparison, perform a direct search on the summaries alone:

</template>
<template #vi>

Để so sánh, hãy tìm trực tiếp chỉ trên các bản tóm tắt:

</template>
</Parallel>

```python
summary_docs_only = summaries_collection.similarity_search("Cornwall Travel")

print(summary_docs_only[0])
```

<Parallel>
<template #en>

The first result from the summary search is concise and lacks broader context:

</template>
<template #vi>

Kết quả đầu tiên từ tìm kiếm tóm tắt súc tích và thiếu context rộng:

</template>
</Parallel>

```python
Document(metadata={'doc_id': 'ee55d250-bc53-46ce-9204-8fd2c1a05662'}, page_content='[...]')
```

<Parallel>
<template #en>

This result confirms a pattern observed earlier: directly searching against summaries or child chunks retrieves focused but context-limited information, while using a multi-vector approach retrieves broader context that is more useful for synthesis.

Let's explore one more advanced multi-vector embedding technique in the following section.

</template>
<template #vi>

Kết quả này xác nhận một khuôn mẫu đã thấy trước: tìm trực tiếp trên tóm tắt hay chunk con lấy thông tin tập trung nhưng context hạn chế, còn dùng cách đa vector lấy context rộng hơn, hữu ích hơn cho tổng hợp.

Ta hãy khám phá thêm một kỹ thuật nhúng đa vector nâng cao nữa trong mục sau.

</template>
</Parallel>

## <span class="hh-en">8.4.4 Embedding Hypothetical Questions</span> <span class="hh-vi">8.4.4 Nhúng câu hỏi giả định</span>

<Parallel>
<template #en>

When querying a vector store, your natural language question is converted into a vector, and the system calculates its similarity (e.g., cosine distance) to the stored vectors. The documents linked to the closest vectors are then returned. This approach works well if the question is semantically similar to the ideal answer. But often, the wording of the question and the phrasing of the ideal answer may not match closely enough, causing the search to miss relevant documents.

To address this, you can generate hypothetical questions that each chunk is likely to answer, and then store the chunk using embeddings derived from these questions, as shown in <FigRef figs="8.6">figure 8.6</FigRef>. This method increases the chances that the stored vectors will align more closely with a user's query, making it more likely to retrieve relevant information, even if the original document's embeddings aren't a perfect match for the question.

</template>
<template #vi>

Khi truy vấn vector store, câu hỏi ngôn ngữ tự nhiên của bạn được chuyển thành vector, và hệ thống tính độ tương đồng (ví dụ khoảng cách cosine) với các vector đã lưu. Các tài liệu nối với vector gần nhất sau đó được trả về. Cách này hợp khi câu hỏi tương đồng ngữ nghĩa với đáp án lý tưởng. Nhưng thường cách diễn đạt của câu hỏi và cách diễn đạt của đáp án lý tưởng không khớp đủ sát, khiến tìm kiếm sót tài liệu liên quan.

Để xử lý, bạn có thể sinh các câu hỏi giả định mà mỗi chunk có thể trả lời, rồi lưu chunk bằng embedding suy từ các câu hỏi này như trong <FigRef figs="8.6">hình 8.6</FigRef>. Phương pháp này tăng khả năng các vector đã lưu thẳng hàng sát hơn với truy vấn người dùng, nên dễ lấy được thông tin liên quan hơn, ngay cả khi embedding của tài liệu gốc không khớp hoàn hảo với câu hỏi.

</template>
</Parallel>

<figure id="fig-8-6" data-figs="8.6">
  <img src="/figs/ch08/fig-8-6.jpg" alt="Fig. 8.6 Hypothetical question embeddings" />
  <figcaption><strong>Fig. 8.6</strong> Hypothetical Question embeddings—A document chunk is indexed with its own embedding and additional embeddings generated from hypothetical questions that it can answer. This allows for more accurate matching with user queries.<br><strong>Hình 8.6</strong> Nhúng câu hỏi giả định — Một chunk tài liệu được đánh chỉ mục bằng embedding của chính nó và các embedding bổ sung sinh từ các câu hỏi giả định mà nó có thể trả lời. Nhờ đó khớp chính xác hơn với truy vấn người dùng.</figcaption>
</figure>

<Parallel>
<template #en>

To begin, import all the required libraries to set up the `MultiVectorRetriever` with hypothetical question embeddings:

</template>
<template #vi>

Để bắt đầu, hãy import mọi thư viện cần thiết để dựng `MultiVectorRetriever` với embedding câu hỏi giả định:

</template>
</Parallel>

```python
from langchain.retrievers.multi_vector import MultiVectorRetriever
from langchain.storage import InMemoryByteStore
from langchain_chroma import Chroma
from langchain_openai import ChatOpenAI
from langchain_openai import OpenAIEmbeddings
from langchain_community.document_loaders import AsyncHtmlLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
import uuid
from typing import List
from pydantic import BaseModel, Field
```

### <span class="hh-en">Setting Up the MultiVectorRetriever</span> <span class="hh-vi">Thiết lập MultiVectorRetriever</span>

<Parallel>
<template #en>

Set up the `MultiVectorRetriever` similarly to how it was configured for summary embeddings, but this time use a vector store specifically for storing hypothetical questions, as shown in Listing 8.8.

**Listing 8.8 Configuring MultiVectorRetriever with Hypothetical Question Collection**

</template>
<template #vi>

Hãy dựng `MultiVectorRetriever` tương tự như đã cấu hình cho embedding tóm tắt, nhưng lần này dùng một vector store riêng để lưu câu hỏi giả định như trong liệt kê 8.8.

**Liệt kê 8.8 Cấu hình MultiVectorRetriever với collection câu hỏi giả định**

</template>
</Parallel>

```python
parent_splitter = RecursiveCharacterTextSplitter(chunk_size=3000)  # A

hypothetical_questions_collection = Chroma(  # B
    collection_name="uk_hypothetical_questions",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

hypothetical_questions_collection.reset_collection()  # C

doc_byte_store = InMemoryByteStore()  # D
doc_key = "doc_id"

multi_vector_retriever = MultiVectorRetriever(  # E
    vectorstore=hypothetical_questions_collection,
    byte_store=doc_byte_store
)
```

### <span class="hh-en">Setting Up the Hypothetical Question Generation Chain</span> <span class="hh-vi">Thiết lập chain sinh câu hỏi giả định</span>

<Parallel>
<template #en>

Create a chain to generate hypothetical questions for each document chunk. Use structured output from the LLM to ensure the generated questions are returned as a list of strings:

</template>
<template #vi>

Hãy tạo một chain để sinh câu hỏi giả định cho mỗi chunk tài liệu. Hãy dùng output có cấu trúc từ LLM để bảo đảm các câu hỏi sinh ra trả về dạng danh sách chuỗi:

</template>
</Parallel>

```python
class HypotheticalQuestions(BaseModel):
    """Generate hypothetical questions for given text."""

    questions: List[str] = Field(..., description="List of hypothetical questions")

llm_with_structured_output = ChatOpenAI(model="gpt-4o-mini",
    openai_api_key=OPENAI_API_KEY).with_structured_output(
    HypotheticalQuestions
)
```

<Parallel>
<template #en>

You can see the full question generation chain in listing 8.9.

**Listing 8.9 Chain for Generating Hypothetical Questions from Text**

</template>
<template #vi>

Bạn có thể thấy toàn bộ chain sinh câu hỏi trong liệt kê 8.9.

**Liệt kê 8.9 Chain sinh câu hỏi giả định từ text**

</template>
</Parallel>

```python
hypothetical_questions_chain = (
    {"document_text": lambda x: x.page_content}  # A
    | ChatPromptTemplate.from_template(  # B
        "Generate a list of exactly 4 hypothetical questions that the below document "
        "can answer:\n\n{document_text}"
    )
    | llm_with_structured_output  # C
    | (lambda x: x.questions)  # D
)
```

### <span class="hh-en">Ingesting Coarse Chunks and Related Hypothetical Questions</span> <span class="hh-vi">Nạp chunk thô và câu hỏi giả định liên quan</span>

<Parallel>
<template #en>

Now, generate coarse chunks, create the hypothetical questions for each, and store them in the respective collections, as shown in listing 8.10.

**Listing 8.10 Ingesting Coarse Chunks and Related Hypothetical Questions**

</template>
<template #vi>

Giờ hãy sinh chunk thô, tạo câu hỏi giả định cho mỗi chunk và lưu chúng vào các collection tương ứng như trong liệt kê 8.10.

**Liệt kê 8.10 Nạp chunk thô và câu hỏi giả định liên quan**

</template>
</Parallel>

```python
for destination_url in uk_destination_urls:
    html_loader = AsyncHtmlLoader(destination_url)  # A
    html_docs = html_loader.load()  # B
    text_docs = html2text_transformer.transform_documents(html_docs)  # C

    coarse_chunks = parent_splitter.split_documents(text_docs)  # D

    coarse_chunks_ids = [str(uuid.uuid4()) for _ in coarse_chunks]
    all_hypothetical_questions = []
    for i, coarse_chunk in enumerate(coarse_chunks):  # E

        coarse_chunk_id = coarse_chunks_ids[i]

        hypothetical_questions = hypothetical_questions_chain.invoke(coarse_chunk)
        hypothetical_questions_docs = [Document(page_content=question, metadata={doc_key: coarse_chunk_id})
            for question in hypothetical_questions]

        all_hypothetical_questions.extend(hypothetical_questions_docs)

    print(f'Ingesting {destination_url}')
    multi_vector_retriever.vectorstore.add_documents(all_hypothetical_questions)
    multi_vector_retriever.docstore.mset(list(zip(coarse_chunks_ids, coarse_chunks)))
```

### <span class="hh-en">Performing a Search Using the MultiVectorRetriever</span> <span class="hh-vi">Tìm kiếm bằng MultiVectorRetriever</span>

<Parallel>
<template #en>

After ingestion, perform a search using the `MultiVectorRetriever`, which now uses the stored hypothetical question embeddings:

</template>
<template #vi>

Sau khi nạp, hãy tìm kiếm bằng `MultiVectorRetriever` vốn giờ dùng các embedding câu hỏi giả định đã lưu:

</template>
</Parallel>

```python
retrieved_docs = multi_vector_retriever.invoke("How can you go to Brighton from London?")
```

<Parallel>
<template #en>

The first retrieved document (`retrieved_docs[0]`) is a detailed response with rich contextual information:

</template>
<template #vi>

Tài liệu đầu tiên lấy được (`retrieved_docs[0]`) là câu trả lời chi tiết với thông tin context phong phú:

</template>
</Parallel>

```python
[Document(metadata={'source': 'https://en.wikivoyage.org/wiki/Brighton', 'title': [...]},
          page_content='[...]')]
```

### <span class="hh-en">Comparing with Direct Search on Hypothetical Questions</span> <span class="hh-vi">Đối chiếu với tìm kiếm trực tiếp trên câu hỏi giả định</span>

<Parallel>
<template #en>

Now, run a search directly on the hypothetical questions collection for comparison:

</template>
<template #vi>

Giờ hãy chạy tìm kiếm trực tiếp trên collection câu hỏi giả định để so sánh:

</template>
</Parallel>

```python
hypothetical_question_docs_only = hypothetical_questions_collection.similarity_search("How can you go to Brighton from London?")
```

<Parallel>
<template #en>

The results show hypothetical questions closely matching the query:

</template>
<template #vi>

Kết quả cho thấy các câu hỏi giả định khớp sát với truy vấn:

</template>
</Parallel>

```python
[Document(metadata={'doc_id': 'af848894-8591-4c28-8295-f3b833ffaa43'}, page_content='[...]'),
 Document(metadata={'doc_id': '7fa14e56-270c-4461-88ab-9b546afb07b1'}, page_content='[...]'),
 Document(metadata={'doc_id': '7fa14e56-270c-4461-88ab-9b546afb07b1'}, page_content='[...]'),
 Document(metadata={'doc_id': '7fa14e56-270c-4461-88ab-9b546afb07b1'}, page_content='[...]')]
```

<Parallel>
<template #en>

This pattern is consistent with earlier techniques: using hypothetical question embeddings helps the search engine focus on the specific intent behind the query, making it easier to retrieve relevant documents even when the exact wording varies.

In the next section, I'll explore another technique to further improve document retrieval accuracy.

</template>
<template #vi>

Khuôn mẫu này nhất quán với các kỹ thuật trước: dùng embedding câu hỏi giả định giúp máy tìm kiếm tập trung vào ý định cụ thể đằng sau truy vấn, nên dễ lấy tài liệu liên quan hơn ngay cả khi cách diễn đạt khác nhau.

Trong mục sau, tôi sẽ khám phá một kỹ thuật nữa để cải thiện thêm độ chính xác truy hồi tài liệu.

</template>
</Parallel>
