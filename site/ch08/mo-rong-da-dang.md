---
title: "8.5 Granular Chunk Expansion"
description: "Mở rộng chunk mịn, nội dung bán cấu trúc, RAG đa phương thức và tổng kết chương."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nhúng tóm tắt và câu hỏi</span><span class=\"nav-en\">Summary Embeddings</span></span>"
  link: "/ch08/nhung-tom-tat"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Rewrite-Retrieve-Read</span><span class=\"nav-en\">Rewrite-Retrieve-Read</span></span>"
  link: "/ch09/rewrite-retrieve-read"
---

# <span class="hh-en">8.5 Granular Chunk Expansion</span> <span class="hh-vi">8.5 Mở rộng chunk mịn</span>

<Parallel>
<template #en>

As previously discussed, the main drawback of splitting a document into small granular chunks is that, while these chunks are effective for detailed questions, they often lack the context needed to generate complete answers. One way to address this is through chunk expansion, as shown in <FigRef figs="8.7">Figure 8.7</FigRef>.

</template>
<template #vi>

Như đã bàn trước, nhược điểm chính của việc chia tài liệu thành chunk mịn, nhỏ là dù các chunk này hiệu quả với câu hỏi chi tiết, chúng thường thiếu context cần để sinh đáp án đầy đủ. Một cách xử lý là mở rộng chunk (chunk expansion) như trong <FigRef figs="8.7">hình 8.7</FigRef>.

</template>
</Parallel>

<figure id="fig-8-7" data-figs="8.7">
  <img src="/figs/ch08/fig-8-7.jpg" alt="Fig. 8.7 Sentence expansion" />
  <figcaption><strong>Fig. 8.7</strong> Sentence Expansion—A granular chunk can be enhanced by including the content from its preceding and following chunks to provide additional context.<br><strong>Hình 8.7</strong> Mở rộng câu — Một chunk mịn có thể tăng cường bằng cách kèm nội dung từ các chunk trước và sau nó để cho thêm context.</figcaption>
</figure>

<Parallel>
<template #en>

The idea is to store an expanded version of each chunk that includes content from the chunks immediately before and after it. This expanded version is stored in a separate document store. So, when the vector store retrieves a relevant granular chunk, the linked expanded chunk is returned instead, offering a richer context for the LLM to produce a more complete answer.

This technique can be easily implemented using the `MultiVectorRetriever`. Let's look at how to set this up.

</template>
<template #vi>

Ý tưởng là lưu một bản mở rộng của mỗi chunk, gồm nội dung từ các chunk ngay trước và ngay sau nó. Bản mở rộng này được lưu trong một kho tài liệu riêng. Nhờ đó, khi vector store lấy được một chunk mịn liên quan, chunk mở rộng nối với nó được trả về thay vào, cho context phong phú hơn để LLM cho đáp án đầy đủ hơn.

Kỹ thuật này có thể triển khai dễ dàng bằng `MultiVectorRetriever`. Ta hãy xem cách dựng.

</template>
</Parallel>

### <span class="hh-en">Setting Up the MultiVectorRetriever for Chunk Expansion</span> <span class="hh-vi">Thiết lập MultiVectorRetriever để mở rộng chunk</span>

<Parallel>
<template #en>

First, configure the `MultiVectorRetriever` by creating a collection to hold granular chunks and an in-memory document store for the expanded chunks, as shown in listing 8.11:

**Listing 8.11 Setting up a multi vector retriever for granular chunk expansion**

</template>
<template #vi>

Trước tiên, hãy cấu hình `MultiVectorRetriever` bằng cách tạo một collection chứa chunk mịn và một kho tài liệu trong bộ nhớ cho các chunk mở rộng như trong liệt kê 8.11:

**Liệt kê 8.11 Dựng multi vector retriever cho mở rộng chunk mịn**

</template>
</Parallel>

```python
from langchain.retrievers.multi_vector import MultiVectorRetriever
from langchain.storage import InMemoryByteStore
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_community.document_loaders import AsyncHtmlLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
import uuid

granular_chunk_splitter = RecursiveCharacterTextSplitter(chunk_size=500)  # A

granular_chunks_collection = Chroma(  # B
    collection_name="uk_granular_chunks",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

granular_chunks_collection.reset_collection()  # C

expanded_chunk_store = InMemoryByteStore()  # D
doc_key = "doc_id"

multi_vector_retriever = MultiVectorRetriever(  # E
    vectorstore=granular_chunks_collection,
    byte_store=expanded_chunk_store
)
```

### <span class="hh-en">Ingesting Granular and Expanded Chunks</span> <span class="hh-vi">Nạp chunk mịn và chunk mở rộng</span>

<Parallel>
<template #en>

Now, generate expanded chunks by including the content from adjacent chunks, as shown in listing 8.12.

**Listing 8.12 Generating and Storing Expanded Chunks**

</template>
<template #vi>

Giờ hãy sinh các chunk mở rộng bằng cách kèm nội dung từ các chunk kề như trong liệt kê 8.12.

**Liệt kê 8.12 Sinh và lưu các chunk mở rộng**

</template>
</Parallel>

```python
for destination_url in uk_destination_urls:
    html_loader = AsyncHtmlLoader(destination_url)  # A
    html_docs = html_loader.load()  # B
    text_docs = html2text_transformer.transform_documents(html_docs)  # C

    granular_chunks = granular_chunk_splitter.split_documents(text_docs)  # D

    expanded_chunk_store_items = []
    for i, granular_chunk in enumerate(granular_chunks):  # E

        this_chunk_num = i  # F
        previous_chunk_num = i-1  # F
        next_chunk_num = i+1  # F

        if i==0:  # F
            previous_chunk_num = None
        elif i==(len(granular_chunks)-1):  # F
            next_chunk_num = None

        expanded_chunk_text = ""  # G
        if previous_chunk_num:  # G
            expanded_chunk_text += granular_chunks[previous_chunk_num].page_content
            expanded_chunk_text += "\n"

        expanded_chunk_text += granular_chunks[this_chunk_num].page_content
        expanded_chunk_text += "\n"

        if next_chunk_num:  # G
            expanded_chunk_text += granular_chunks[next_chunk_num].page_content
            expanded_chunk_text += "\n"

        expanded_chunk_id = str(uuid.uuid4())  # H
        expanded_chunk_doc = Document(page_content=expanded_chunk_text)  # I

        expanded_chunk_store_item = (expanded_chunk_id, expanded_chunk_doc)
        expanded_chunk_store_items.append(expanded_chunk_store_item)

        granular_chunk.metadata[doc_key] = expanded_chunk_id  # J

    print(f'Ingesting {destination_url}')
    multi_vector_retriever.vectorstore.add_documents(granular_chunks)  # K
    multi_vector_retriever.docstore.mset(expanded_chunk_store_items)  # L
```

### <span class="hh-en">Performing a Search Using the MultiVectorRetriever</span> <span class="hh-vi">Tìm kiếm bằng MultiVectorRetriever</span>

<Parallel>
<template #en>

After the ingestion step, run a search using the `MultiVectorRetriever`, which now uses expanded chunks for a more complete context:

</template>
<template #vi>

Sau bước nạp, hãy chạy tìm kiếm bằng `MultiVectorRetriever` vốn giờ dùng chunk mở rộng cho context đầy đủ hơn:

</template>
</Parallel>

```python
retrieved_docs = multi_vector_retriever.invoke("Cornwall Ranger")
```

<Parallel>
<template #en>

The first document retrieved will include content from surrounding chunks, giving the LLM more context to generate a richer response:

</template>
<template #vi>

Tài liệu đầu tiên lấy được sẽ gồm nội dung từ các chunk xung quanh, cho LLM nhiều context hơn để sinh câu trả lời phong phú hơn:

</template>
</Parallel>

```python
Document(page_content="Buses only serve designated stops when in towns; other [...]")
```

### <span class="hh-en">Comparing with Direct Semantic Search on Granular Chunks</span> <span class="hh-vi">Đối chiếu với tìm kiếm ngữ nghĩa trực tiếp trên chunk mịn</span>

<Parallel>
<template #en>

For comparison, run a search directly on the granular chunks without expansion:

</template>
<template #vi>

Để so sánh, hãy chạy tìm kiếm trực tiếp trên các chunk mịn không mở rộng:

</template>
</Parallel>

```python
child_docs_only = granular_chunks_collection.similarity_search("Cornwall Ranger")
```

<Parallel>
<template #en>

The result will likely be more concise and lack the broader context:

</template>
<template #vi>

Kết quả có thể súc tích hơn và thiếu context rộng:

</template>
</Parallel>

```python
Document(metadata={'doc_id': '04c7f88e-e090-4057-af5b-ea584e777b3f', 'language': 'en'},
         page_content='[...]')
```

<Parallel>
<template #en>

This smaller chunk lacks the surrounding details and may not provide enough context to synthesize a complete answer.

Chunk expansion offers a way to improve the effectiveness of granular embeddings by attaching broader context. The next section will cover how to efficiently handle mixed structured and unstructured content.

</template>
<template #vi>

Chunk nhỏ hơn này thiếu chi tiết xung quanh và có thể không cho đủ context để tổng hợp đáp án đầy đủ.

Mở rộng chunk là cách cải thiện hiệu quả của embedding mịn bằng cách gắn thêm context rộng. Mục sau sẽ bàn cách xử lý hiệu quả nội dung hỗn hợp có cấu trúc và phi cấu trúc.

</template>
</Parallel>

## <span class="hh-en">8.6 Semi-Structured Content</span> <span class="hh-vi">8.6 Nội dung bán cấu trúc</span>

<Parallel>
<template #en>

When dealing with documents that mix unstructured text and structured data (e.g., tables), it's essential to handle each type separately. You should extract structured content, like tables, and generate embeddings for their summaries—just as you would for text chunks, as discussed in the Embedding Document Summaries section.

Store the coarse text chunks and the full tables in a document store and place the embeddings for the summaries of both text and tables in the vector store using a `MultiVectorRetriever`, as shown in <FigRef figs="8.8">figure 8.8</FigRef>. This setup allows seamless retrieval of both structured and unstructured content.

</template>
<template #vi>

Khi xử lý tài liệu trộn text phi cấu trúc với dữ liệu có cấu trúc (ví dụ bảng), điều cốt yếu là xử lý riêng từng loại. Bạn nên trích nội dung có cấu trúc như bảng và sinh embedding cho bản tóm tắt của chúng — giống như với chunk text như đã bàn trong mục Nhúng bản tóm tắt tài liệu.

Hãy lưu chunk text thô và toàn văn bảng trong kho tài liệu, và đặt embedding của bản tóm tắt cả text lẫn bảng vào vector store bằng `MultiVectorRetriever` như trong <FigRef figs="8.8">hình 8.8</FigRef>. Thiết lập này cho phép truy hồi liền mạch cả nội dung có cấu trúc lẫn phi cấu trúc.

</template>
</Parallel>

<figure id="fig-8-8" data-figs="8.8">
  <img src="/figs/ch08/fig-8-8.jpg" alt="Fig. 8.8 Embedding structured and unstructured content" />
  <figcaption><strong>Fig. 8.8</strong> Embedding Structured and Unstructured Content—Structured data, such as tables, should be summarized and embedded just like unstructured text chunks. This ensures that the embeddings match detailed questions as effectively as text embeddings. Use the MultiVectorRetriever to manage both types of content.<br><strong>Hình 8.8</strong> Nhúng nội dung có cấu trúc và phi cấu trúc — Dữ liệu có cấu trúc như bảng nên được tóm tắt và nhúng giống như chunk text phi cấu trúc. Việc này bảo đảm embedding khớp câu hỏi chi tiết hiệu quả như embedding text. Hãy dùng MultiVectorRetriever để quản lý cả hai loại nội dung.</figcaption>
</figure>

<Parallel>
<template #en>

When a search hits the embedding of a table's summary, the entire table (stored in the document store) is returned to the LLM for synthesis, providing the necessary context to generate a complete response.

For a practical implementation of this technique, refer to `https://github.com/langchain-ai/langchain/blob/master/cookbook/Semi_Structured_RAG.ipynb?ref=blog.langchain.dev`.

</template>
<template #vi>

Khi tìm kiếm trúng embedding của bản tóm tắt bảng, toàn văn bảng (lưu trong kho tài liệu) được trả về cho LLM tổng hợp, cho context cần thiết để sinh câu trả lời đầy đủ.

Để xem triển khai thực tế của kỹ thuật này, hãy tham khảo `https://github.com/langchain-ai/langchain/blob/master/cookbook/Semi_Structured_RAG.ipynb?ref=blog.langchain.dev`.

</template>
</Parallel>

## <span class="hh-en">8.7 Multi-Modal RAG</span> <span class="hh-vi">8.7 RAG đa phương thức</span>

<Parallel>
<template #en>

You've likely come across the term "multi-modal" LLMs. Models like GPT-4V extend traditional LLMs to handle not just text, but also images and audio. This opens the door for extending the RAG architecture to support multi-modal data.

The approach is similar to handling semi-structured content. During the data preparation stage, you can use a multi-modal LLM to generate a summary of an image, just as you would for a table. Then, create embeddings for the image summary and link these embeddings to the raw image stored in a document store, as shown in <FigRef figs="8.9">Figure 8.9</FigRef>.

</template>
<template #vi>

Bạn hẳn đã gặp thuật ngữ LLM "đa phương thức" (multi-modal). Các mô hình như GPT-4V mở rộng LLM truyền thống để xử lý không chỉ text mà cả ảnh và âm thanh. Điều này mở đường mở rộng kiến trúc RAG hỗ trợ dữ liệu đa phương thức.

Cách tiếp cận tương tự xử lý nội dung bán cấu trúc. Trong giai đoạn chuẩn bị dữ liệu, bạn có thể dùng LLM đa phương thức để sinh bản tóm tắt của ảnh, giống như với bảng. Rồi tạo embedding cho bản tóm tắt ảnh và nối các embedding này với ảnh thô lưu trong kho tài liệu như trong <FigRef figs="8.9">hình 8.9</FigRef>.

</template>
</Parallel>

<figure id="fig-8-9" data-figs="8.9">
  <img src="/figs/ch08/fig-8-9.jpg" alt="Fig. 8.9 Multi-modal RAG workflow" />
  <figcaption><strong>Fig. 8.9</strong> Multi-Modal RAG Workflow—1) Data Ingestion: Use a multi-modal LLM to generate an image summary, store the summary embeddings in a vector store, and keep the raw image in a document store. 2) Retrieval: If the summary embeddings match a query, the raw image is returned by the MultiVectorRetriever and fed into the LLM for synthesis.<br><strong>Hình 8.9</strong> Workflow RAG đa phương thức — 1) Nạp dữ liệu: dùng LLM đa phương thức sinh bản tóm tắt ảnh, lưu embedding tóm tắt trong vector store và giữ ảnh thô trong kho tài liệu. 2) Truy hồi: nếu embedding tóm tắt khớp truy vấn, ảnh thô được MultiVectorRetriever trả về và đưa vào LLM để tổng hợp.</figcaption>
</figure>

<Parallel>
<template #en>

During retrieval, if the summary's embeddings match a user query, the `MultiVectorRetriever` returns the raw image—just as it would return a table for semi-structured text. The image is then passed to the multi-modal LLM along with its summary, providing a rich context for generating a response.

::: info Note
This book does not cover multi-modal RAG in detail, as it is an advanced topic that would require in-depth explanations beyond the intended scope. However, with what you've learned so far, you should have the foundation to explore it on your own. For more information, I recommend the article "Multimodality and Large Multimodal Models (LMMs)" by Chip Huyen: `https://huyenchip.com/2023/10/10/multimodal.html`.
:::

</template>
<template #vi>

Lúc truy hồi, nếu embedding của bản tóm tắt khớp truy vấn người dùng, `MultiVectorRetriever` trả về ảnh thô — giống như nó trả bảng cho text bán cấu trúc. Ảnh sau đó được chuyển cho LLM đa phương thức cùng bản tóm tắt, cho context phong phú để sinh câu trả lời.

::: info Lưu ý
Cuốn sách này không bàn RAG đa phương thức chi tiết, vì đây là chủ đề nâng cao đòi hỏi giải thích sâu vượt ngoài phạm vi định. Tuy nhiên với những gì bạn đã học, bạn đã có nền tảng để tự khám phá. Để tìm hiểu thêm, tôi khuyên bài "Multimodality and Large Multimodal Models (LMMs)" của Chip Huyen: `https://huyenchip.com/2023/10/10/multimodal.html`.
:::

</template>
</Parallel>

## <span class="hh-en">8.8 Summary</span> <span class="hh-vi">8.8 Tổng kết</span>

<Parallel compact>
<template #en>

- A basic RAG implementation often produces low-quality results, making it unsuitable for real-world applications.
- You can improve answer quality using techniques like advanced indexing, multiple query generation, query transformation, content-specific queries, retrieval post-processing (e.g., result reranking), and ensemble methods.
- Advanced indexing may include refined document splitting strategies, multiple embeddings for coarse chunks, and expanded context for granular chunks.
- Choose a splitting strategy based on content type: by size (e.g., paragraphs, sentences, words, or characters) or by structure (e.g., chapters or sections).
- Structured formats like HTML or Markdown benefit from splitting based on document hierarchy.
- For coarse chunks, enhance retrieval accuracy by using multiple embeddings generated from child chunks, summaries, or hypothetical questions about the content.
- Embed child chunks using the `ParentDocumentRetriever`. Use the `MultiVectorRetriever` to embed chunk summaries, hypothetical questions, or child chunks.
- Since it's hard to predict which multi-vector retrieval technique will perform best, experiment with each and compare results to find the optimal approach.
- For granular chunks, expand retrieval context by including adjacent chunks for a fuller context.
- For semi-structured content (e.g., text with tables) or multi-modal content (e.g., images and audio), use specialized indexing techniques for optimal results.

</template>
<template #vi>

- Triển khai RAG cơ bản thường cho kết quả chất lượng thấp, không phù hợp ứng dụng thực tế.
- Bạn có thể cải thiện chất lượng đáp án bằng các kỹ thuật như đánh chỉ mục nâng cao, sinh nhiều truy vấn, biến đổi truy vấn, truy vấn chuyên biệt theo nội dung, hậu xử lý truy hồi (ví dụ xếp hạng lại kết quả) và phương pháp ensemble.
- Đánh chỉ mục nâng cao có thể gồm chiến lược chia tài liệu mài giũa, đa embedding cho chunk thô và context mở rộng cho chunk mịn.
- Chọn chiến lược chia dựa trên loại nội dung: theo kích thước (ví dụ đoạn, câu, từ hay ký tự) hoặc theo cấu trúc (ví dụ chương hay mục).
- Định dạng có cấu trúc như HTML hay Markdown hưởng lợi từ chia theo phân cấp tài liệu.
- Với chunk thô, hãy tăng độ chính xác truy hồi bằng đa embedding sinh từ chunk con, bản tóm tắt hay câu hỏi giả định về nội dung.
- Nhúng chunk con bằng `ParentDocumentRetriever`. Dùng `MultiVectorRetriever` để nhúng bản tóm tắt chunk, câu hỏi giả định hay chunk con.
- Vì khó đoán kỹ thuật truy hồi đa vector nào tốt nhất, hãy thử từng cái và so sánh kết quả để tìm cách tối ưu.
- Với chunk mịn, hãy mở rộng context truy hồi bằng cách kèm các chunk kề cho context đầy hơn.
- Với nội dung bán cấu trúc (ví dụ text kèm bảng) hay nội dung đa phương thức (ví dụ ảnh và âm thanh), hãy dùng kỹ thuật đánh chỉ mục chuyên biệt để có kết quả tối ưu.

</template>
</Parallel>
