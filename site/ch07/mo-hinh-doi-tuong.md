---
title: "Chapter 7: Q&A Chatbots with LangChain and LangSmith"
description: "Mô hình đối tượng LangChain cho chatbot Q&A ở hai giai đoạn ingestion và Q&A."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">RAG từ đầu</span><span class=\"nav-en\">RAG from Scratch</span></span>"
  link: "/ch06/rag-tu-dau"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nạp dữ liệu</span><span class=\"nav-en\">Content Ingestion</span></span>"
  link: "/ch07/nap-du-lieu"
---

# <span class="hh-en">Chapter 7: Q&A Chatbots with LangChain and LangSmith</span> <span class="hh-vi">Chương 7: Chatbot hỏi đáp với LangChain và LangSmith</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Implementing RAG with LangChain
- Q&A across multiple documents
- Tracing RAG chain execution with LangSmith
- Alternative implementation using LangChain Q&A specialized functionality

</template>
<template #vi>

- Cài đặt RAG bằng LangChain
- Q&A xuyên suốt nhiều tài liệu
- Truy vết thực thi chain RAG bằng LangSmith
- Cách cài đặt khác dùng chức năng Q&A chuyên biệt của LangChain

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

Now that you understand the RAG design pattern, implementing it with LangChain should be straightforward. In this chapter, I'll show you how to use the LangChain object model to abstract interaction with source documents, the vector store, and the LLM.

We'll also explore LangSmith's tracing capabilities for monitoring and troubleshooting the chatbot workflow. Additionally, I'll demonstrate alternative chatbot implementations using LangChain's specialized Q&A classes and functions.

By the end of this chapter, you'll be equipped with the skills to build a search-enabled chatbot that can connect to private data sources—a complete version of which you'll construct in Chapter 12.

Before we start implementing the chatbot with LangChain, let's review the LangChain classes that support the Q&A chatbot use case.

</template>
<template #vi>

Giờ bạn đã hiểu mẫu thiết kế RAG, cài đặt nó bằng LangChain hẳn sẽ thẳng tuột. Trong chương này, tôi sẽ chỉ bạn cách dùng mô hình đối tượng LangChain để trừu tượng hóa tương tác với tài liệu nguồn, vector store và LLM.

Ta cũng sẽ khám phá năng lực truy vết (tracing) của LangSmith để giám sát và khắc phục sự cố workflow chatbot. Ngoài ra, tôi sẽ demo các cách cài đặt chatbot khác dùng các lớp và hàm Q&A chuyên biệt của LangChain.

Kết thúc chương này, bạn sẽ có kỹ năng xây một chatbot tìm kiếm nối được tới nguồn dữ liệu riêng — phiên bản hoàn chỉnh của nó bạn sẽ dựng ở chương 12.

Trước khi bắt tay cài đặt chatbot bằng LangChain, ta hãy ôn lại các lớp LangChain hỗ trợ use case chatbot Q&A.

</template>
</Parallel>

## <span class="hh-en">7.1 LangChain object model for Q&A chatbots</span> <span class="hh-vi">7.1 Mô hình đối tượng LangChain cho chatbot hỏi đáp</span>

<Parallel>
<template #en>

As discussed earlier, the key benefit of using LangChain for your LLM-based application is its ability to handle communication between components like data loaders, vector stores, and LLMs. Instead of working with each API directly, LangChain abstracts these interactions. This allows you to swap out any component with a different provider without changing the overall design of your application.

Additionally, LangChain provides out-of-the-box implementations for common requirements when building LLM applications, such as splitting source text, retrieving relevant context from a vector store, generating prompts, handling the prompt context window, and more.

Q&A is a core use case for LangChain. The components needed for this workflow are grouped by stage as follows:

- Content Ingestion (Indexing) Stage
- Q&A (Retrieval and Generation) Stage

Let's examine these component groups in detail.

</template>
<template #vi>

Như đã bàn, lợi ích chính của việc dùng LangChain cho ứng dụng LLM là khả năng xử lý giao tiếp giữa các thành phần như bộ nạp dữ liệu, vector store và LLM. Thay vì làm việc thẳng với từng API, LangChain trừu tượng hóa các tương tác này. Nhờ đó bạn có thể thay bất kỳ thành phần nào bằng nhà cung cấp khác mà không đổi thiết kế tổng thể của ứng dụng.

Ngoài ra, LangChain có sẵn cài đặt cho các nhu cầu phổ biến khi xây ứng dụng LLM như tách text nguồn, lấy context liên quan từ vector store, sinh prompt, xử lý context window của prompt, v.v.

Q&A là use case lõi của LangChain. Các thành phần cần cho workflow này được gom theo giai đoạn như sau:

- Content Ingestion (Indexing) Stage — Giai đoạn nạp nội dung (đánh chỉ mục)
- Q&A (Retrieval and Generation) Stage — Giai đoạn Q&A (truy hồi và tạo sinh)

Ta hãy xem xét kỹ từng nhóm thành phần này.

</template>
</Parallel>

### <span class="hh-en">7.1.1 Content Ingestion (Indexing) Stage</span> <span class="hh-vi">7.1.1 Giai đoạn nạp nội dung (đánh chỉ mục)</span>

<Parallel>
<template #en>

<FigRef figs="7.1">Fig. 7.1</FigRef> summarizes the object model for the content ingestion stage of the Q&A use case.

</template>
<template #vi>

<FigRef figs="7.1">Hình 7.1</FigRef> tóm tắt mô hình đối tượng cho giai đoạn nạp nội dung của use case Q&A.

</template>
</Parallel>

<figure id="fig-7-1" data-figs="7.1">
  <img src="/figs/ch07/fig-7-1.jpg" alt="Fig. 7.1 Object model for content ingestion" />
  <figcaption><strong>Fig. 7.1</strong> Object model associated with the content ingestion stage.<br><strong>Hình 7.1</strong> Mô hình đối tượng gắn với giai đoạn nạp nội dung.</figcaption>
</figure>

<Parallel>
<template #en>

Here are the components shown in the figure:

- **Document:** Models the text content and related metadata.
- **BaseLoader:** Loads text from external sources into the document model.
- **TextSplitter:** Splits documents into smaller chunks for efficient processing.
- **Vector Store:** Stores text chunks and related embeddings for efficient retrieval.
- **Embedding Model:** Converts text into embeddings (vector representations).

This is a static view of how LangChain class families connect. For a dynamic view, see the sequence diagram in <FigRef figs="7.2">Fig. 7.2</FigRef>, which shows the typical content ingestion process.

</template>
<template #vi>

Dưới đây là các thành phần trong hình:

- **Document:** Mô hình hóa nội dung text và metadata liên quan.
- **BaseLoader:** Nạp text từ nguồn ngoài vào mô hình document.
- **TextSplitter:** Chia document thành các chunk nhỏ hơn để xử lý hiệu quả.
- **Vector Store:** Lưu các chunk text cùng embedding liên quan để truy hồi hiệu quả.
- **Embedding Model:** Chuyển text thành embedding (biểu diễn vector).

Đây là góc nhìn tĩnh về cách các họ lớp LangChain nối nhau. Muốn xem góc động, hãy xem biểu đồ trình tự trong <FigRef figs="7.2">Hình 7.2</FigRef> mô tả quy trình nạp nội dung điển hình.

</template>
</Parallel>

<figure id="fig-7-2" data-figs="7.2">
  <img src="/figs/ch07/fig-7-2.jpg" alt="Fig. 7.2 Content ingestion sequence diagram" />
  <figcaption><strong>Fig. 7.2</strong> Content Ingestion Sequence Diagram: the data ingestion orchestrator initializes a Loader to import text, which is parsed into a Document. The Document is transformed into smaller chunks by a Text Splitter. An Embedding model generates embeddings for the chunks, and both the chunks and embeddings are stored in the vector store.<br><strong>Hình 7.2</strong> Biểu đồ trình tự nạp nội dung: bộ điều phối nạp dữ liệu khởi tạo một Loader để nhập text, text được phân tích thành Document. Document được Text Splitter biến thành các chunk nhỏ hơn. Embedding model sinh embedding cho các chunk, rồi cả chunk lẫn embedding đều lưu trong vector store.</figcaption>
</figure>

<Parallel>
<template #en>

Here's how LangChain classes interact during content ingestion:

1. The data ingestion orchestrator initializes a specific Loader to import text from an external source, like CsvLoader for CSV files.
2. The Loader parses the text and converts it into a Document object.
3. The Document is passed to a DocumentTransformer, usually a TextSplitter, to divide it into smaller chunks.
4. The chunks are processed by an Embeddings model to create embeddings.
5. Both the chunks and embeddings are sent to the VectorStore for storage.

</template>
<template #vi>

Dưới đây là cách các lớp LangChain tương tác trong lúc nạp nội dung:

1. Bộ điều phối nạp dữ liệu khởi tạo một Loader cụ thể để nhập text từ nguồn ngoài như CsvLoader cho file CSV.
2. Loader phân tích text và chuyển thành đối tượng Document.
3. Document được chuyển cho một DocumentTransformer — thường là TextSplitter — để chia thành các chunk nhỏ hơn.
4. Các chunk được mô hình Embeddings xử lý để tạo embedding.
5. Cả chunk lẫn embedding đều được gửi tới VectorStore để lưu trữ.

</template>
</Parallel>

### <span class="hh-en">7.1.2 Q&A (Retrieval and Generation) Stage</span> <span class="hh-vi">7.1.2 Giai đoạn hỏi đáp (truy hồi và sinh)</span>

<Parallel>
<template #en>

<FigRef figs="7.3">Fig. 7.3</FigRef> summarizes the object model for the retrieval and generation stage of the Q&A use case.

</template>
<template #vi>

<FigRef figs="7.3">Hình 7.3</FigRef> tóm tắt mô hình đối tượng cho giai đoạn truy hồi và tạo sinh của use case Q&A.

</template>
</Parallel>

<figure id="fig-7-3" data-figs="7.3">
  <img src="/figs/ch07/fig-7-3.jpg" alt="Fig. 7.3 Object model for retrieval and generation" />
  <figcaption><strong>Fig. 7.3</strong> Object model associated with the retrieval and generation stage.<br><strong>Hình 7.3</strong> Mô hình đối tượng gắn với giai đoạn truy hồi và tạo sinh.</figcaption>
</figure>

<Parallel>
<template #en>

The figure includes the following components:

- **VectorStore:** Stores and retrieves relevant text chunks.
- **Retriever:** Retrieves relevant text chunks from the Vector Store based on the similarity between the query's embedding and the stored text embeddings.
- **Embeddings (Embedding model):** Ensures consistent embeddings for queries and documents.
- **Prompt / PromptTemplate:** Constructs the input for the language model, typically using the user question and a context made of retrieved text chunks.
- **LanguageModel:** Generates answers using the provided context and query.

For a dynamic view of the Q&A workflow, see the sequence diagram in <FigRef figs="7.4">Fig. 7.4</FigRef>.

</template>
<template #vi>

Hình gồm các thành phần sau:

- **VectorStore:** Lưu và lấy các chunk text liên quan.
- **Retriever:** Lấy các chunk text liên quan từ Vector Store dựa trên độ tương đồng giữa embedding của truy vấn với embedding của text đã lưu.
- **Embeddings (Embedding model):** Đảm bảo embedding nhất quán cho truy vấn và tài liệu.
- **Prompt / PromptTemplate:** Dựng input cho mô hình ngôn ngữ, thường dùng câu hỏi người dùng và một context gồm các chunk text đã lấy.
- **LanguageModel:** Sinh đáp án dùng context và truy vấn đã cho.

Muốn xem góc động của workflow Q&A, hãy xem biểu đồ trình tự trong <FigRef figs="7.4">Hình 7.4</FigRef>.

</template>
</Parallel>

<figure id="fig-7-4" data-figs="7.4">
  <img src="/figs/ch07/fig-7-4.jpg" alt="Fig. 7.4 Q&A sequence diagram" />
  <figcaption><strong>Fig. 7.4</strong> Q&A Sequence Diagram: the Q&A orchestrator sends the user's question to the vector store Retriever, which generates an embedding using an Embeddings model. The Retriever searches for similar embeddings in the vector store and returns relevant documents. The Q&A orchestrator combines the documents and the question into a prompt with a PromptTemplate, then sends it to the Language Model, which provides the answer.<br><strong>Hình 7.4</strong> Biểu đồ trình tự Q&A: bộ điều phối Q&A gửi câu hỏi người dùng cho Retriever của vector store để nó sinh embedding bằng mô hình Embeddings. Retriever tìm các embedding tương đồng trong vector store rồi trả về các document liên quan. Bộ điều phối Q&A gộp các document với câu hỏi thành prompt bằng PromptTemplate, rồi gửi tới Language Model để nó cho đáp án.</figcaption>
</figure>

<Parallel>
<template #en>

Here's how LangChain classes interact during the Q&A process:

1. The Q&A orchestrator sends the user's question to the vector store Retriever.
2. The Retriever generates the question's embedding using an Embeddings model.
3. The Retriever searches the vector store for documents with similar embeddings and returns them to the Q&A orchestrator.
4. The Q&A orchestrator combines the retrieved documents and the user's question into a prompt using a PromptTemplate.
5. The orchestrator sends the prompt to the LanguageModel, which returns the answer.

Now that you understand the Q&A object model, let's get started with the implementation!

</template>
<template #vi>

Dưới đây là cách các lớp LangChain tương tác trong quy trình Q&A:

1. Bộ điều phối Q&A gửi câu hỏi người dùng cho Retriever của vector store.
2. Retriever sinh embedding của câu hỏi bằng mô hình Embeddings.
3. Retriever tìm trong vector store các document có embedding tương đồng rồi trả về cho bộ điều phối Q&A.
4. Bộ điều phối Q&A gộp các document đã lấy với câu hỏi người dùng thành prompt bằng PromptTemplate.
5. Bộ điều phối gửi prompt tới LanguageModel để nó trả về đáp án.

Đã hiểu mô hình đối tượng Q&A, giờ ta hãy bắt tay cài đặt!

</template>
</Parallel>
