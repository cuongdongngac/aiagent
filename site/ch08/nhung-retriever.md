---
title: "8.4 Embedding Strategy (Parent/Child)"
description: "Đa embedding cho chunk thô bằng ParentDocumentRetriever và MultiVectorRetriever."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chiến lược chia nhỏ</span><span class=\"nav-en\">Splitting Strategy</span></span>"
  link: "/ch08/chien-luoc-chia-nho"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nhúng tóm tắt và câu hỏi</span><span class=\"nav-en\">Summary Embeddings</span></span>"
  link: "/ch08/nhung-tom-tat"
---

# <span class="hh-en">8.4 Embedding Strategy</span> <span class="hh-vi">8.4 Chiến lược nhúng</span>

<Parallel>
<template #en>

Previously, I discussed how keyword searches are more flexible than vector searches because you can tag a document with multiple keywords. The same idea can be applied to embeddings—you can store multiple vectors per document, which increases the flexibility and accuracy of vector searches. I'll walk through various multi-vector strategies in the following sections, mainly focusing on how to use LangChain's MultiVectorRetriever.

The key to these strategies is a two-layer chunk structure. The top layer includes synthesis chunks—the chunks fed into the LLM to generate answers. The lower layer consists of retrieval chunks, smaller segments that create precise embeddings for retrieving the synthesis chunks. I suggest testing all multi-vector retriever techniques for your use case, as they usually yield similar performance improvements. However, since the structure of your text may favor one technique over another, experimenting with each will help you identify the best fit.

</template>
<template #vi>

Trước đây tôi đã bàn tìm kiếm từ khóa linh hoạt hơn tìm kiếm vector vì bạn có thể gắn cho một tài liệu nhiều từ khóa. Ý tưởng tương tự có thể áp dụng cho embedding — bạn có thể lưu nhiều vector cho mỗi tài liệu, giúp tìm kiếm vector linh hoạt và chính xác hơn. Tôi sẽ dẫn bạn qua các chiến lược đa vector trong các mục sau, chủ yếu tập trung vào cách dùng MultiVectorRetriever của LangChain.

Chìa khóa của các chiến lược này là cấu trúc chunk hai lớp. Lớp trên gồm các chunk tổng hợp (synthesis chunks) — các chunk đưa vào LLM để sinh đáp án. Lớp dưới gồm các chunk truy hồi (retrieval chunks), các đoạn nhỏ hơn tạo embedding chính xác để lấy các chunk tổng hợp. Tôi khuyên thử mọi kỹ thuật multi-vector retriever cho use case của bạn, vì chúng thường cho cải thiện hiệu năng tương tự. Tuy nhiên vì cấu trúc text của bạn có thể thiên vị kỹ thuật này hơn kỹ thuật khác, thử từng cái sẽ giúp xác định cái vừa nhất.

</template>
</Parallel>

## <span class="hh-en">8.4.1 Embedding Child Chunks with ParentDocumentRetriever</span> <span class="hh-vi">8.4.1 Nhúng chunk con bằng ParentDocumentRetriever</span>

<Parallel>
<template #en>

A common challenge with chunk size is balancing between context and detail. Large chunks work for broad questions but struggle with detailed queries. Small chunks, while supporting detailed queries, often lack the context needed for generating comprehensive answers. This creates a tradeoff: if chunks are too small, the response might be incomplete; if they're too large, the retrieval may be less precise.

To solve this, split the document into larger parent chunks and create smaller child chunks within each parent. Use the child chunks solely for generating more granular embeddings, which are then stored against the parent chunk. This hybrid approach allows each document to have embeddings for both broad and detailed queries, as illustrated in <FigRef figs="8.4">figure 8.4</FigRef>.

</template>
<template #vi>

Một thách thức phổ biến với kích thước chunk là cân bằng giữa context và chi tiết. Chunk lớn hợp với câu hỏi rộng nhưng chật vật với truy vấn chi tiết. Chunk nhỏ, dù hỗ trợ truy vấn chi tiết, thường thiếu context cần để sinh đáp án đầy đủ. Điều này tạo một đánh đổi: chunk quá nhỏ thì câu trả lời có thể thiếu; quá lớn thì truy hồi có thể kém chính xác.

Để giải quyết, hãy chia tài liệu thành các chunk cha lớn hơn và tạo các chunk con nhỏ hơn trong mỗi chunk cha. Dùng chunk con duy nhất để sinh embedding mịn hơn, rồi lưu chúng gắn với chunk cha. Cách lai này cho mỗi tài liệu có embedding cho cả truy vấn rộng lẫn chi tiết như minh họa trong <FigRef figs="8.4">hình 8.4</FigRef>.

</template>
</Parallel>

<figure id="fig-8-4" data-figs="8.4">
  <img src="/figs/ch08/fig-8-4.jpg" alt="Fig. 8.4 Child chunk embeddings" />
  <figcaption><strong>Fig. 8.4</strong> Child Chunk embeddings—A coarse document chunk is indexed with its own embedding and the embeddings generated from its smaller child chunks. This allows it to match effectively with both broad and detailed queries.<br><strong>Hình 8.4</strong> Nhúng chunk con — Một chunk thô được đánh chỉ mục bằng embedding của chính nó và các embedding sinh từ các chunk con nhỏ hơn. Nhờ đó nó khớp hiệu quả với cả truy vấn rộng lẫn chi tiết.</figcaption>
</figure>

<Parallel>
<template #en>

The advantage of this approach is that when a broad query is made, the parent chunk is retrieved, providing rich context. For more detailed queries, the child embeddings ensure precise matching which still lead to the retrieval of the context-rich parent chunk. This structure helps the LLM generate more accurate and contextually relevant answers.

I'll show you how to implement the technique using `ParentDocumentRetriever`. Start by importing the necessary libraries:

</template>
<template #vi>

Ưu điểm của cách này là khi có truy vấn rộng, chunk cha được lấy về, cho context phong phú. Với truy vấn chi tiết hơn, embedding con bảo đảm khớp chính xác mà vẫn dẫn tới lấy được chunk cha giàu context. Cấu trúc này giúp LLM sinh đáp án chính xác và hợp ngữ cảnh hơn.

Tôi sẽ chỉ bạn cách triển khai kỹ thuật này bằng `ParentDocumentRetriever`. Hãy bắt đầu bằng việc import các thư viện cần thiết:

</template>
</Parallel>

```python
from langchain.retrievers import ParentDocumentRetriever
from langchain.storage import InMemoryStore
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_community.document_loaders import AsyncHtmlLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
```

### <span class="hh-en">Setting Up the ParentDocumentRetriever</span> <span class="hh-vi">Thiết lập ParentDocumentRetriever</span>

<Parallel>
<template #en>

The approach begins by splitting content into large, coarse chunks for synthesis, then further dividing each into smaller child chunks for retrieval. Listing 8.3 demonstrates how to configure the splitters and set up the retriever. As shown, documents are stored in an `InMemoryStore`—a general-purpose, in-memory key-value store designed to hold serializable Python objects such as strings, lists, and dictionaries. It's particularly useful for caching and intermediate data storage.

**Listing 8.3 Setting Up Parent and Child Splitters for Coarse and Granular Chunks**

</template>
<template #vi>

Cách tiếp cận bắt đầu bằng việc chia nội dung thành chunk thô, lớn để tổng hợp, rồi chia nhỏ mỗi chunk thành chunk con để truy hồi. Liệt kê 8.3 minh họa cách cấu hình các bộ chia và dựng retriever. Như đã thấy, tài liệu được lưu trong `InMemoryStore` — một kho key-value trong bộ nhớ đa dụng, thiết kế để chứa các đối tượng Python tuần tự hóa được như chuỗi, danh sách và từ điển. Nó đặc biệt hữu ích cho bộ đệm và lưu trữ dữ liệu trung gian.

**Liệt kê 8.3 Dựng bộ chia cha và con cho chunk thô và chunk mịn**

</template>
</Parallel>

```python
parent_splitter = RecursiveCharacterTextSplitter(chunk_size=3000)  # A
child_splitter = RecursiveCharacterTextSplitter(chunk_size=500)  # B

child_chunks_collection = Chroma(  # C
    collection_name="uk_child_chunks",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

child_chunks_collection.reset_collection()  # D

doc_store = InMemoryStore()  # E

parent_doc_retriever = ParentDocumentRetriever(  # F
    vectorstore=child_chunks_collection,
    docstore=doc_store,
    child_splitter=child_splitter,
    parent_splitter=parent_splitter
)
```

### <span class="hh-en">Ingesting Content into Document and Vector Stores</span> <span class="hh-vi">Nạp nội dung vào document store và vector store</span>

<Parallel>
<template #en>

Now, generate both coarse and granular chunks using the configured splitters and add them to the respective stores.

</template>
<template #vi>

Giờ hãy sinh cả chunk thô lẫn chunk mịn bằng các bộ chia đã cấu hình và thêm chúng vào các kho tương ứng.

</template>
</Parallel>

```python
for destination_url in uk_destination_urls:
    html_loader = AsyncHtmlLoader(destination_url)  # A
    html_docs = html_loader.load()  # B
    text_docs = html2text_transformer.transform_documents(html_docs)  # C

    print(f'Ingesting {destination_url}')
    parent_doc_retriever.add_documents(text_docs, ids=None)  # D
```

### <span class="hh-en">Verifying the In-Memory Document Store</span> <span class="hh-vi">Kiểm tra document store trong bộ nhớ</span>

<Parallel>
<template #en>

You can check if the coarse chunks have been correctly stored:

</template>
<template #vi>

Bạn có thể kiểm tra xem các chunk thô đã được lưu đúng chưa:

</template>
</Parallel>

```python
list(doc_store.yield_keys())
```

### <span class="hh-en">Performing a Search on Granular Information</span> <span class="hh-vi">Tìm kiếm trên thông tin mịn</span>

<Parallel>
<template #en>

Now perform a search on the child chunks using the `ParentDocumentRetriever`:

</template>
<template #vi>

Giờ hãy tìm kiếm trên các chunk con bằng `ParentDocumentRetriever`:

</template>
</Parallel>

```python
retrieved_docs = parent_doc_retriever.invoke("Cornwall Ranger")
```

<Parallel>
<template #en>

The first document retrieved (`retrieved_docs[0]`) will contain rich contextual information:

</template>
<template #vi>

Tài liệu đầu tiên lấy được (`retrieved_docs[0]`) sẽ chứa thông tin context phong phú:

</template>
</Parallel>

```python
Document(metadata={'source': 'https://en.wikivoyage.org/wiki/South_Cornwall', ...},
         page_content='[...]')
```

### <span class="hh-en">Comparing with Direct Semantic Search on Child Chunks</span> <span class="hh-vi">Đối chiếu với tìm kiếm ngữ nghĩa trực tiếp trên chunk con</span>

<Parallel>
<template #en>

Now, compare the results by directly searching only the child chunks:

</template>
<template #vi>

Giờ hãy so sánh kết quả bằng cách tìm trực tiếp chỉ trên các chunk con:

</template>
</Parallel>

```python
child_docs_only = child_chunks_collection.similarity_search("Cornwall Ranger")
```

<Parallel>
<template #en>

The first result is much shorter and lacks context:

</template>
<template #vi>

Kết quả đầu tiên ngắn hơn nhiều và thiếu context:

</template>
</Parallel>

```python
Document(metadata={'doc_id': '34645d23-ed05-4a53-b3af-c8ab21e3f513', 'language': 'en'},
         page_content='The **Cornwall Ranger** ticket allows unlimited train travel in Cornwall [...]')
```

<Parallel>
<template #en>

The result we have obtained with the `ParentDocumentRetriever` is particularly useful when used as context for LLM synthesis, as it provides broader details around the specific information.

Next, I'll introduce another technique that leverages embedding strategies to further optimize RAG retrieval accuracy.

</template>
<template #vi>

Kết quả thu được với `ParentDocumentRetriever` đặc biệt hữu ích khi dùng làm context cho LLM tổng hợp, vì nó cho chi tiết rộng hơn quanh thông tin cụ thể.

Tiếp theo, tôi sẽ giới thiệu một kỹ thuật nữa tận dụng chiến lược nhúng để tối ưu thêm độ chính xác truy hồi RAG.

</template>
</Parallel>

## <span class="hh-en">8.4.2 Embedding Child Chunks with MultiVectorRetriever</span> <span class="hh-vi">8.4.2 Nhúng chunk con bằng MultiVectorRetriever</span>

<Parallel>
<template #en>

An alternative method for embedding child chunks and linking them to the larger parent chunks used in synthesis is to use the `MultiVectorRetriever`. Begin by importing the necessary libraries, including `InMemoryByteStore`, which is specifically designed for storing binary data. In this store, keys are strings and values are bytes, making it ideal for use cases involving embeddings, models, or files where raw byte storage is preferred or required:

</template>
<template #vi>

Một phương pháp khác để nhúng chunk con và nối chúng với các chunk cha lớn hơn dùng trong tổng hợp là dùng `MultiVectorRetriever`. Hãy bắt đầu bằng việc import các thư viện cần thiết, gồm cả `InMemoryByteStore` vốn thiết kế riêng để lưu dữ liệu nhị phân. Trong kho này, key là chuỗi và value là byte, nên lý tưởng cho các use case liên quan embedding, mô hình hay file mà lưu byte thô được ưa chuộng hay bắt buộc:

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
```

### <span class="hh-en">Setting Up the MultiVectorRetriever</span> <span class="hh-vi">Thiết lập MultiVectorRetriever</span>

<Parallel>
<template #en>

You can use a similar approach as with the `ParentDocumentRetriever` by defining parent and child splitters and injecting them into `MultiVectorRetriever`, as shown in Listing 8.4.

**Listing 8.4 Configuring Parent and Child Splitters for MultiVectorRetriever**

</template>
<template #vi>

Bạn có thể dùng cách tương tự như với `ParentDocumentRetriever` bằng cách định nghĩa bộ chia cha và con rồi tiêm chúng vào `MultiVectorRetriever` như trong liệt kê 8.4.

**Liệt kê 8.4 Cấu hình bộ chia cha và con cho MultiVectorRetriever**

</template>
</Parallel>

```python
parent_splitter = RecursiveCharacterTextSplitter(chunk_size=3000)  # A
child_splitter = RecursiveCharacterTextSplitter(chunk_size=500)  # B

child_chunks_collection = Chroma(  # C
    collection_name="uk_child_chunks",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

child_chunks_collection.reset_collection()  # D

doc_byte_store = InMemoryByteStore()  # E
doc_key = "doc_id"

multi_vector_retriever = MultiVectorRetriever(  # F
    vectorstore=child_chunks_collection,
    byte_store=doc_byte_store
)
```

### <span class="hh-en">Ingesting Content into Document and Vector Stores</span> <span class="hh-vi">Nạp nội dung vào document store và vector store</span>

<Parallel>
<template #en>

The next step is to load and ingest content into the `MultiVectorRetriever`, as shown in listing 8.5. In this case, the document store is handled internally by the retriever, unlike the `ParentDocumentRetriever`, where you configured the store separately. While ingestion may feel slower, this is expected due to the added complexity of managing multiple vector representations.

**Listing 8.5 Ingesting Content into Document and Vector Stores**

</template>
<template #vi>

Bước tiếp là tải và nạp nội dung vào `MultiVectorRetriever` như trong liệt kê 8.5. Ở đây, kho tài liệu do retriever tự xử lý nội bộ, khác với `ParentDocumentRetriever` nơi bạn cấu hình kho riêng. Dù nạp có vẻ chậm hơn, điều này là bình thường vì thêm độ phức tạp quản lý nhiều biểu diễn vector.

**Liệt kê 8.5 Nạp nội dung vào kho tài liệu và kho vector**

</template>
</Parallel>

```python
for destination_url in uk_destination_urls:
    html_loader = AsyncHtmlLoader(destination_url)  # A
    html_docs = html_loader.load()  # B
    text_docs = html2text_transformer.transform_documents(html_docs)  # C

    coarse_chunks = parent_splitter.split_documents(text_docs)  # D

    coarse_chunks_ids = [str(uuid.uuid4()) for _ in coarse_chunks]
    all_granular_chunks = []
    for i, coarse_chunk in enumerate(coarse_chunks):  # E

        coarse_chunk_id = coarse_chunks_ids[i]

        granular_chunks = child_splitter.split_documents([coarse_chunk])  # F

        for granular_chunk in granular_chunks:

            granular_chunk.metadata[doc_key] = coarse_chunk_id  # G

        all_granular_chunks.extend(granular_chunks)

    print(f'Ingesting {destination_url}')
    multi_vector_retriever.vectorstore.add_documents(all_granular_chunks)  # H
    multi_vector_retriever.docstore.mset(list(zip(coarse_chunks_ids, coarse_chunks)))  # I
```

### <span class="hh-en">Performing a search on granular information</span> <span class="hh-vi">Tìm kiếm trên thông tin mịn</span>

<Parallel>
<template #en>

Now, perform a search using `MultiVectorRetriever`, just like you did with the `ParentDocumentRetriever`:

</template>
<template #vi>

Giờ hãy tìm kiếm bằng `MultiVectorRetriever`, giống như bạn đã làm với `ParentDocumentRetriever`:

</template>
</Parallel>

```python
retrieved_docs = multi_vector_retriever.invoke("Cornwall Ranger")
```

<Parallel>
<template #en>

Printing the first result shows that the retrieved document contains rich, detailed information:

</template>
<template #vi>

In kết quả đầu tiên cho thấy tài liệu lấy được chứa thông tin phong phú, chi tiết:

</template>
</Parallel>

```python
Document(metadata={'source': 'https://en.wikivoyage.org/wiki/South_Cornwall', ...},
         page_content="Trains from London take about 3 hr 20 min to Plymouth.\n\n### [...]")
```

### <span class="hh-en">Comparing with Direct Semantic Search on Child Chunks</span> <span class="hh-vi">Đối chiếu với tìm kiếm ngữ nghĩa trực tiếp trên chunk con</span>

<Parallel>
<template #en>

For comparison, run the same search directly on the child chunk collection:

</template>
<template #vi>

Để so sánh, hãy chạy cùng truy vấn trực tiếp trên collection chunk con:

</template>
</Parallel>

```python
child_docs_only = child_chunks_collection.similarity_search("Cornwall Ranger")
```

<Parallel>
<template #en>

The first document retrieved from the child collection (`child_docs_only[0]`) is more concise and lacks the broader context:

</template>
<template #vi>

Tài liệu đầu tiên lấy từ collection con (`child_docs_only[0]`) súc tích hơn và thiếu context rộng:

</template>
</Parallel>

```python
Document(metadata={'doc_id': '04c7f88e-e090-4057-af5b-ea584e777b3f', 'language': 'en'},
         page_content='The **Cornwall Ranger** ticket allows unlimited train travel in Cornwall [...]')
```

<Parallel>
<template #en>

This result is similar to what you observed with the `ParentDocumentRetriever`. The broader parent chunks provide more useful context for synthesis, making them a better fit for complex or detailed queries.

In the next section, I'll cover additional strategies for improving RAG accuracy using advanced embedding techniques.

</template>
<template #vi>

Kết quả này tương tự điều bạn đã thấy với `ParentDocumentRetriever`. Các chunk cha rộng hơn cho context hữu ích hơn cho tổng hợp, nên hợp hơn với truy vấn phức tạp hay chi tiết.

Trong mục sau, tôi sẽ bàn thêm các chiến lược cải thiện độ chính xác RAG bằng kỹ thuật nhúng nâng cao.

</template>
</Parallel>
