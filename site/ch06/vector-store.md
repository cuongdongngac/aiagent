---
title: "Vector Stores"
description: "Vector store là gì, thư viện vector và cơ sở dữ liệu vector, thực hành Chroma."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tìm kiếm ngữ nghĩa</span><span class=\"nav-en\">Semantic Search</span></span>"
  link: "/ch06/tim-kiem-ngu-nghia"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">RAG từ đầu</span><span class=\"nav-en\">RAG from Scratch</span></span>"
  link: "/ch06/rag-tu-dau"
---

# <span class="hh-en">Vector Stores</span> <span class="hh-vi">Kho vector</span>

## <span class="hh-en">6.2 Vector Stores</span> <span class="hh-vi">6.2 Kho vector</span>

<Parallel>
<template #en>

I have mentioned vector stores several times, but only briefly. In this section, I will explain what they are, their purpose, what they offer, and name a few examples.

</template>
<template #vi>

Tôi đã nhắc tới vector store vài lần nhưng chỉ thoáng qua. Trong mục này, tôi sẽ giải thích chúng là gì, mục đích, những gì chúng có, và kể tên vài ví dụ.

</template>
</Parallel>

### <span class="hh-en">6.2.1 What's a Vector Store?</span> <span class="hh-vi">6.2.1 Kho vector là gì?</span>

<Parallel>
<template #en>

A vector store is a storage system designed to efficiently store and query high-dimensional vectors. Vectors are key in AI because embeddings—numerical representations of text, images, sounds, or videos—are built using them. In short, embeddings are vectors that capture the meaning of words in their dimensions.

The main use of vector stores in LLM and ML applications is to store embeddings that act as indexes for text chunks (or chunks of video, image, or audio). Searches in vector stores are "similarity searches," which measure the distance between the embeddings of the query and those of the stored chunks. The result is either the closest vector or a list of the closest vectors. This "semantic similarity" reflects how close the meanings of the text chunks are.

</template>
<template #vi>

Vector store (kho vector) là một hệ thống lưu trữ thiết kế để lưu và truy vấn hiệu quả các vector nhiều chiều. Vector rất cốt yếu trong AI vì embedding — biểu diễn số của text, ảnh, âm thanh hay video — được dựng từ chúng. Nói gọn, embedding là các vector nắm bắt ý nghĩa của từ trong các chiều của mình.

Công dụng chính của vector store trong ứng dụng LLM và ML là lưu embedding đóng vai trò chỉ mục cho các chunk text (hay chunk video, ảnh, âm thanh). Tìm kiếm trong vector store là "tìm kiếm tương đồng" (similarity search) — đo khoảng cách giữa embedding của truy vấn với embedding của các chunk đã lưu. Kết quả là vector gần nhất hoặc danh sách các vector gần nhất. "Độ tương đồng ngữ nghĩa" (semantic similarity) này phản ánh ý nghĩa các chunk text gần nhau ra sao.

</template>
</Parallel>

### <span class="hh-en">6.2.2 How Do Vector Stores Work?</span> <span class="hh-vi">6.2.2 Kho vector hoạt động thế nào?</span>

<Parallel>
<template #en>

Vector distance calculations use common functions like Euclidean distance, Cosine distance, and Hamming distance. These are used in ML algorithms such as k-Nearest Neighbors (KNN) and the more scalable Approximate Nearest Neighbor (ANN) search, which is the standard algorithm for similarity searches.

</template>
<template #vi>

Tính khoảng cách vector dùng các hàm phổ biến như khoảng cách Euclidean, khoảng cách Cosine và khoảng cách Hamming. Chúng được dùng trong các thuật toán ML như k-Nearest Neighbors (KNN, k láng giềng gần nhất) và tìm kiếm Approximate Nearest Neighbor (ANN, láng giềng gần đúng) mở rộng tốt hơn — thuật toán chuẩn cho tìm kiếm tương đồng.

</template>
</Parallel>

<CalloutBox type="note" badge="Tip · Mẹo">

<Parallel compact>
<template #en>

I won't cover distance metrics or similarity search algorithms here. If you're interested, check out this academic paper by Yikun Han et al.: https://arxiv.org/pdf/2310.11703.pdf or this informal article by Erika Cardenas: https://weaviate.io/blog/distance-metrics-in-vector-search.

</template>
<template #vi>

Tôi sẽ không bàn độ đo khoảng cách hay thuật toán tìm kiếm tương đồng ở đây. Nếu quan tâm, hãy xem bài báo học thuật của Yikun Han và cộng sự: https://arxiv.org/pdf/2310.11703.pdf hoặc bài viết thân thiện của Erika Cardenas: https://weaviate.io/blog/distance-metrics-in-vector-search.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

The first vector stores, like Milvus, appeared in 2019 to support dense vector search, mainly for image recognition. These stores efficiently stored and compared image embeddings. This is called "dense vector" search because the vectors, or embeddings, have most dimensions with non-zero values.

Earlier search techniques, like Term Frequency-Inverse Document Frequency (TF-IDF), used sparse vectors, where most values are zero. These were used for lexical search, focusing on exact word matches and implemented in systems like Lucene or BM25.

Milvus was initially built for image-based embeddings, where the vectors represented the meaning of an image. Later, vector stores expanded to tasks like product recommendations, and with the rise of large language models (LLMs), new vector stores emerged specializing in text-based semantic similarity search.

</template>
<template #vi>

Các vector store đầu tiên như Milvus xuất hiện năm 2019 để hỗ trợ tìm kiếm vector dày (dense vector), chủ yếu cho nhận dạng ảnh. Các store này lưu và so sánh embedding ảnh hiệu quả. Sở dĩ gọi là tìm kiếm "vector dày" vì các vector — tức embedding — có hầu hết các chiều mang giá trị khác 0.

Các kỹ thuật tìm kiếm trước đó như Term Frequency-Inverse Document Frequency (TF-IDF, tần suất từ–nghịch đảo tần suất tài liệu) dùng vector thưa (sparse vector) với hầu hết giá trị bằng 0. Chúng dùng cho tìm kiếm từ vựng (lexical search), tập trung khớp từ chính xác và được cài trong các hệ thống như Lucene hay BM25.

Milvus ban đầu xây cho embedding ảnh, nơi vector thể hiện ý nghĩa của một ảnh. Sau này vector store mở rộng sang các tác vụ như gợi ý sản phẩm, và cùng sự trỗi dậy của mô hình ngôn ngữ lớn (LLM), các vector store mới ra đời chuyên về tìm kiếm tương đồng ngữ nghĩa trên text.

</template>
</Parallel>

### <span class="hh-en">6.2.3 Vector Libraries vs. Vector Databases</span> <span class="hh-vi">6.2.3 Thư viện vector và cơ sở dữ liệu vector</span>

<Parallel>
<template #en>

The first vector stores, known as "vector libraries," like Faiss (developed by Meta), offered minimal functionality to keep things simple. They stored embeddings in memory using immutable data structures and provided efficient similarity search capabilities. However, as LLM adoption grew, these libraries revealed several limitations:

- **Handling Underlying Text:** Vector libraries only stored embeddings, requiring you to store the original data, such as text or images, elsewhere. This meant creating a unique identifier for each piece of data to synchronize the original text and its embeddings, complicating implementation and maintenance.
- **No Updates:** Vector libraries used immutable data structures, preventing updates. This made them unsuitable for use cases with frequently changing data, especially on an intraday basis.
- **Limited Querying During Data Ingestion:** Vector libraries didn't support querying during data ingestion due to the risk of simultaneous read and write operations, which could impact performance and scalability.

To address these issues, vendors like Pinecone developed "vector databases," offering more features:

- **Handling Text and Embeddings:** Vector databases store both the text and related embeddings, simplifying the client application's workflow. Many can even handle embedding creation. They also allow storing metadata associated with the text, such as provenance and lineage information.
- **Full Create/Read/Update/Delete (CRUD) Capabilities:** Vector databases support updating data, making them suitable for use cases with frequent data changes.
- **Querying During Import:** Vector databases allow similarity searches while importing new data, enhancing scalability and performance.

Vector databases soon introduced features like caching, sharding, and partitioning, which improved scalability, performance, robustness, and durability, similar to traditional relational and NoSQL databases. Meanwhile, relational databases like PostgreSQL and NoSQL databases like MongoDB, which already offered these benefits, adapted by adding support for vector types. This allows embeddings to be stored alongside text in the same record or document, making it easy to link text with its corresponding embedding. For the rest of the book, I will use "vector store" and "vector database" interchangeably, as they have converged in meaning.

</template>
<template #vi>

Các vector store đầu tiên — gọi là "thư viện vector" (vector library) như Faiss (do Meta phát triển) — chỉ có chức năng tối thiểu để giữ mọi thứ đơn giản. Chúng lưu embedding trong bộ nhớ bằng cấu trúc dữ liệu bất biến (immutable) và cho khả năng tìm kiếm tương đồng hiệu quả. Tuy vậy khi LLM được dùng rộng rãi, các thư viện này lộ vài giới hạn:

- **Xử lý text gốc (Handling Underlying Text):** Thư viện vector chỉ lưu embedding, buộc bạn lưu dữ liệu gốc như text hay ảnh ở nơi khác. Nghĩa là phải tạo định danh duy nhất cho từng mẩu dữ liệu để đồng bộ text gốc với embedding của nó, gây phức tạp cho cài đặt và bảo trì.
- **Không cập nhật được (No Updates):** Thư viện vector dùng cấu trúc dữ liệu bất biến nên không cập nhật được. Điều này khiến chúng không hợp với use case có dữ liệu thay đổi thường xuyên, nhất là thay đổi trong ngày.
- **Hạn chế truy vấn lúc nạp dữ liệu (Limited Querying During Data Ingestion):** Thư viện vector không hỗ trợ truy vấn trong lúc nạp dữ liệu vì rủi ro đọc–ghi đồng thời có thể ảnh hưởng hiệu năng và khả năng mở rộng.

Để giải quyết, các nhà cung cấp như Pinecone đã phát triển "cơ sở dữ liệu vector" (vector database) với nhiều tính năng hơn:

- **Xử lý cả text lẫn embedding (Handling Text and Embeddings):** Cơ sở dữ liệu vector lưu cả text lẫn embedding liên quan, đơn giản hóa workflow của ứng dụng client. Nhiều loại còn tự tạo được embedding. Chúng cũng cho lưu metadata gắn với text như thông tin nguồn gốc và dòng dõi (provenance and lineage).
- **Đầy đủ năng lực Create/Read/Update/Delete (CRUD):** Cơ sở dữ liệu vector hỗ trợ cập nhật dữ liệu, hợp với use case có dữ liệu thay đổi thường xuyên.
- **Truy vấn trong lúc nhập (Querying During Import):** Cơ sở dữ liệu vector cho tìm kiếm tương đồng ngay khi đang nhập dữ liệu mới, tăng khả năng mở rộng và hiệu năng.

Cơ sở dữ liệu vector sớm đưa thêm các tính năng như bộ nhớ đệm (caching), phân mảnh (sharding) và phân vùng (partitioning) giúp cải thiện khả năng mở rộng, hiệu năng, độ vững và độ bền — giống cơ sở dữ liệu quan hệ và NoSQL truyền thống. Trong khi đó, cơ sở dữ liệu quan hệ như PostgreSQL và NoSQL như MongoDB — vốn đã có các lợi ích này — thích ứng bằng cách thêm hỗ trợ kiểu vector. Nhờ đó embedding lưu được cạnh text trong cùng bản ghi hay document, giúp nối text với embedding tương ứng dễ dàng. Từ đây về sau trong sách, tôi sẽ dùng "vector store" và "vector database" thay nhau vì ý nghĩa của chúng đã hội tụ.

</template>
</Parallel>

### <span class="hh-en">6.2.4 Most Popular Vector Stores</span> <span class="hh-vi">6.2.4 Các kho vector phổ biến nhất</span>

<Parallel>
<template #en>

Compiling a table summarizing the characteristics of the most popular vector stores is challenging due to their rapid evolution and convergence. However, table 6.1 gives a rough idea of what's available in the market at the time of publication, providing a starting point for your exploration.

**Table 6.1 Most popular vector stores and related characteristics**

| Vector store | Type | Website |
|---|---|---|
| Faiss | Vector library | https://github.com/facebookresearch/faiss/wiki/ |
| Milvus | Vector database | https://milvus.io |
| Qdrant | Vector database | https://qdrant.tech |
| Chroma | Vector database | https://www.trychroma.com |
| Weaviate | Vector database | https://weaviate.io |
| Pinecone | Vector database | https://www.pinecone.io |
| Vald | Vector database | https://vald.vdaas.org |
| Scann | Vector library | https://github.com/google-research/google-research/tree/master/scann |
| KDB | Time series DB | https://kdb.ai |
| Elastic Search | Search engine | https://www.elastic.co |
| OpenSearch | Fork of ElasticSearch | https://opensearch.org |
| PgVector | PostgresSQL extension | https://github.com/pgvector/pgvector |
| MongoDB Atlas | MongoDB extension | https://www.mongodb.com/ |

</template>
<template #vi>

Lập một bảng tóm tắt đặc điểm các vector store phổ biến nhất rất khó vì chúng tiến hóa và hội tụ nhanh. Tuy vậy bảng 6.1 cho ý niệm đại khái về những gì có trên thị trường lúc xuất bản, làm điểm khởi đầu cho bạn khám phá.

**Bảng 6.1 Các vector store phổ biến nhất và đặc điểm liên quan**

| Vector store | Loại | Website |
|---|---|---|
| Faiss | Thư viện vector (Vector library) | https://github.com/facebookresearch/faiss/wiki/ |
| Milvus | Cơ sở dữ liệu vector (Vector database) | https://milvus.io |
| Qdrant | Cơ sở dữ liệu vector | https://qdrant.tech |
| Chroma | Cơ sở dữ liệu vector | https://www.trychroma.com |
| Weaviate | Cơ sở dữ liệu vector | https://weaviate.io |
| Pinecone | Cơ sở dữ liệu vector | https://www.pinecone.io |
| Vald | Cơ sở dữ liệu vector | https://vald.vdaas.org |
| Scann | Thư viện vector | https://github.com/google-research/google-research/tree/master/scann |
| KDB | CSDL chuỗi thời gian (Time series DB) | https://kdb.ai |
| Elastic Search | Công cụ tìm kiếm (Search engine) | https://www.elastic.co |
| OpenSearch | Nhánh tách từ ElasticSearch (Fork of ElasticSearch) | https://opensearch.org |
| PgVector | Extension PostgresSQL | https://github.com/pgvector/pgvector |
| MongoDB Atlas | Extension MongoDB | https://www.mongodb.com/ |

</template>
</Parallel>

### <span class="hh-en">6.2.5 Storing Text and Performing a Semantic Search Using Chroma</span> <span class="hh-vi">6.2.5 Lưu văn bản và tìm kiếm ngữ nghĩa bằng Chroma</span>

<Parallel>
<template #en>

Before guiding you through building an enterprise Q&A chatbot, let's first learn how to store text in a vector store and perform semantic searches. This will help you understand the fundamentals.

We'll use Chroma, a vector database that's easy to set up and use. You just need to install the related Python package with pip. Let's get started!

**Setting up Chroma DB**

First, set up a Chroma Jupyter notebook environment as explained in the sidebar below.

</template>
<template #vi>

Trước khi dẫn bạn xây chatbot Q&A doanh nghiệp, ta hãy học cách lưu text trong vector store và tìm kiếm ngữ nghĩa. Việc này giúp bạn hiểu các nguyên tắc căn bản.

Ta sẽ dùng Chroma — cơ sở dữ liệu vector dễ dựng và dễ dùng. Bạn chỉ cần cài gói Python liên quan bằng pip. Bắt đầu thôi!

**Dựng Chroma DB**

Trước hết, hãy dựng môi trường Jupyter notebook Chroma như giải thích trong hộp hướng dẫn dưới đây.

</template>
</Parallel>

<CalloutBox type="note" badge="Setting up a Chroma Jupyter Notebook Environment · Dựng môi trường Jupyter notebook Chroma">

<Parallel compact>
<template #en>

Create the virtual environment for Chapter 6's code. Open a terminal, create a ch06 folder, navigate into it, and run:

```powershell
C:\Github\building-llm-applications\ch06>python -m venv env_ch06
```

Activate the virtual environment:

```powershell
C:\Github\building-llm-applications\ch06>.\env_ch06\Scripts\activate
```

You should see:

```powershell
(env_ch06) C:\Github\building-llm-applications\ch06>
```

Install the necessary packages either with pip install -r requirements.txt if you have cloned the Github repo, or as follows (note the chromadb version):

```powershell
pip install notebook chromadb==0.5.3 openai
```

If you cloned the Github repo, start the Jupyter notebook with jupyter notebook 06-chromadb-ingestion-and-querying.ipynb, otherwise create it from scratch:

```powershell
jupyter notebook
```

Create a notebook with File > New > Notebook and save it as: 06-chromadb-ingestion-and-querying.ipynb.

</template>
<template #vi>

Hãy tạo môi trường ảo cho code chương 6. Mở terminal, tạo thư mục ch06, di chuyển vào đó rồi chạy:

```powershell
C:\Github\building-llm-applications\ch06>python -m venv env_ch06
```

Kích hoạt môi trường ảo:

```powershell
C:\Github\building-llm-applications\ch06>.\env_ch06\Scripts\activate
```

Bạn sẽ thấy:

```powershell
(env_ch06) C:\Github\building-llm-applications\ch06>
```

Hãy cài các gói cần thiết bằng pip install -r requirements.txt nếu bạn đã clone repo Github, hoặc cài như sau (chú ý phiên bản chromadb):

```powershell
pip install notebook chromadb==0.5.3 openai
```

Nếu bạn đã clone repo Github, hãy khởi động Jupyter notebook bằng jupyter notebook 06-chromadb-ingestion-and-querying.ipynb, nếu không hãy tạo mới từ đầu:

```powershell
jupyter notebook
```

Hãy tạo notebook bằng File > New > Notebook rồi lưu thành: 06-chromadb-ingestion-and-querying.ipynb.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

In your notebook, import the chromadb module and create an in-memory client for the vector database. Keep in mind that the in-memory client will lose all data when the notebook session ends. (For other ways to set up a ChromaDB database, see the related sidebar at the end of this section:)

```python
import chromadb
chroma_client = chromadb.Client()
```

Next, create a collection to store the content on Paestum from the Britannica website. A collection is like a "bucket" where you store documents and their related embeddings.

```python
tourism_collection = chroma_client.create_collection(name="tourism_collection")
```

**Inserting the Content**

Add the Paestum content to the collection, splitting it manually into a list of smaller chunks (or "documents"). Chroma will then generate embeddings from the text you provide, using its default embeddings model unless you specify a different one. I have shortened the text for convenience, but you can find the full version in the Paestum-Britannica.txt file on my GitHub repo or check my notebook (also on GitHub) if needed. When storing the text, it's useful to include metadata such as the source of each document and an associated ID, as shown in listing 6.1.

**Listing 6.1 Creating and populating a Chroma DB collection**

```python
tourism_collection.add(
    documents=[
        "Paestum, Greek Poseidonia, …[shortened] … preserved Greek temples.",
        "Poseidonia was probably …[shortened] … in the 18th century.",
        "The ancient Greek part of …[shortened] … from the site."
    ],
    metadatas=[
        {"source": "https://www.britannica.com/place/Paestum"},
        {"source": "https://www.britannica.com/place/Paestum"},
        {"source": "https://www.britannica.com/place/Paestum"}
    ],
    ids=["paestum-br-01", "paestum-br-02", "paestum-br-03"]
)
```

After running this code, you are ready to perform a search on the vector store.

**Performing a Semantic Search**

Let's perform a query similar to the one you executed against ChatGPT. Ask for the number of Doric temples in Paestum, specifying that you only want the closest result:

```python
results = tourism_collection.query(
    query_texts=["How many Doric temples are in Paestum"],
    n_results=1
)
print(results)
```

Here's a shortened version of the result:

```python
{'ids': [['paestum-br-03']], 'distances': [[0.7664762139320374]], 'metadatas': [[{'source': 'https://www.britannica.com/place/Paestum'}]], ...}
```

Chroma understands the query's meaning and returns the correct text chunk containing the answer, along with metadata about the source and the distance between the query and answer embeddings.

</template>
<template #vi>

Trong notebook của bạn, hãy import mô-đun chromadb và tạo một client in-memory cho cơ sở dữ liệu vector. Hãy nhớ client in-memory sẽ mất mọi dữ liệu khi phiên notebook kết thúc. (Muốn biết thêm cách dựng cơ sở dữ liệu ChromaDB, hãy xem hộp hướng dẫn liên quan cuối mục này:)

```python
import chromadb
chroma_client = chromadb.Client()
```

Tiếp theo, hãy tạo một collection để lưu nội dung về Paestum từ website Britannica. Collection giống như "xô" (bucket) nơi bạn lưu document cùng embedding liên quan của chúng.

```python
tourism_collection = chroma_client.create_collection(name="tourism_collection")
```

**Chèn nội dung**

Hãy thêm nội dung Paestum vào collection, chia tay thành danh sách các chunk nhỏ hơn (hay "document"). Chroma sau đó sẽ sinh embedding từ text bạn cho, dùng mô hình embedding mặc định trừ khi bạn chỉ định mô hình khác. Tôi đã rút gọn text cho tiện, nhưng bạn có thể tìm bản đầy đủ trong file Paestum-Britannica.txt trên repo GitHub của tôi hoặc xem notebook của tôi (cũng trên GitHub) nếu cần. Khi lưu text, việc kèm metadata như nguồn của mỗi document và một ID đi kèm rất hữu ích, như trong liệt kê 6.1.

**Liệt kê 6.1 Tạo và điền collection Chroma DB**

```python
tourism_collection.add(
    documents=[
        "Paestum, Greek Poseidonia, …[shortened] … preserved Greek temples.",
        "Poseidonia was probably …[shortened] … in the 18th century.",
        "The ancient Greek part of …[shortened] … from the site."
    ],
    metadatas=[
        {"source": "https://www.britannica.com/place/Paestum"},
        {"source": "https://www.britannica.com/place/Paestum"},
        {"source": "https://www.britannica.com/place/Paestum"}
    ],
    ids=["paestum-br-01", "paestum-br-02", "paestum-br-03"]
)
```

Chạy xong code này, bạn đã sẵn sàng tìm kiếm trên vector store.

**Tìm kiếm ngữ nghĩa**

Ta hãy truy vấn tương tự truy vấn bạn đã chạy với ChatGPT. Hãy hỏi số đền Doric ở Paestum, chỉ rõ bạn chỉ muốn kết quả gần nhất:

```python
results = tourism_collection.query(
    query_texts=["How many Doric temples are in Paestum"],
    n_results=1
)
print(results)
```

Dưới đây là bản rút gọn của kết quả:

```python
{'ids': [['paestum-br-03']], 'distances': [[0.7664762139320374]], 'metadatas': [[{'source': 'https://www.britannica.com/place/Paestum'}]], ...}
```

Chroma hiểu ý nghĩa truy vấn và trả về đúng chunk text chứa đáp án, kèm metadata về nguồn và khoảng cách giữa embedding của truy vấn với đáp án.

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

Unlike querying ChatGPT, where you had to provide the question and the full text, querying Chroma only requires sending the question, as the content is already stored in the Chroma DB.

</template>
<template #vi>

Khác với truy vấn ChatGPT — nơi bạn phải cho cả câu hỏi lẫn toàn văn — truy vấn Chroma chỉ cần gửi câu hỏi vì nội dung đã lưu sẵn trong Chroma DB.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

**Checking Semantic Proximity**

To see how close the returned text chunk (paestum-br-03) is to the question compared to the other text chunks (paestum-br-01 and paestum-br-02), request three results:

```python
results = tourism_collection.query(
    query_texts=["How many Doric temples are in Paestum"],
    n_results=3
)
print(results)
```

You should see:

```python
{'ids': [['paestum-br-03', 'paestum-br-01', 'paestum-br-02']], 'distances': [[0.76, ..., 1.33]], ...}
```

The embeddings for paestum-br-03 are the closest to the question's embeddings, with a distance of 0.76. The chunk paestum-br-02 is the farthest, with a distance of 1.33, proving that Chroma identified the most relevant chunk correctly.

</template>
<template #vi>

**Kiểm tra độ gần ngữ nghĩa**

Để xem chunk text trả về (paestum-br-03) gần câu hỏi ra sao so với các chunk khác (paestum-br-01 và paestum-br-02), hãy yêu cầu ba kết quả:

```python
results = tourism_collection.query(
    query_texts=["How many Doric temples are in Paestum"],
    n_results=3
)
print(results)
```

Bạn sẽ thấy:

```python
{'ids': [['paestum-br-03', 'paestum-br-01', 'paestum-br-02']], 'distances': [[0.76, ..., 1.33]], ...}
```

Embedding của paestum-br-03 gần embedding của câu hỏi nhất với khoảng cách 0,76. Chunk paestum-br-02 xa nhất với khoảng cách 1,33 — chứng tỏ Chroma đã nhận đúng chunk liên quan nhất.

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

The vector database doesn't generate an answer as ChatGPT does. It returns the semantically closest text chunks to your query. For a properly formulated answer, you still need an LLM model to process the original question and the retrieved text chunks. This approach saves costs since LLM vendors like OpenAI charge based on the number of tokens processed.

</template>
<template #vi>

Cơ sở dữ liệu vector không sinh đáp án như ChatGPT. Nó trả về các chunk text gần nhất về ngữ nghĩa với truy vấn của bạn. Muốn có đáp án soạn chuẩn chỉnh, bạn vẫn cần một mô hình LLM xử lý câu hỏi gốc cùng các chunk text đã lấy. Cách này tiết kiệm chi phí vì các nhà cung cấp LLM như OpenAI tính phí theo số token đã xử lý.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

This section has given you a glimpse of what you can do with Chroma. For more details, check out the official documentation at https://docs.trychroma.com/, especially the "Usage Guide" to learn how to run Chroma in client/server mode if you prefer it to run on a separate host from your LLM solution.

</template>
<template #vi>

Mục này đã cho bạn thoáng thấy những gì làm được với Chroma. Muốn biết thêm chi tiết, hãy xem tài liệu chính thức tại https://docs.trychroma.com/, nhất là "Usage Guide" (Hướng dẫn dùng) để học cách chạy Chroma ở chế độ client/server nếu bạn muốn nó chạy trên host riêng tách khỏi giải pháp LLM của mình.

</template>
</Parallel>

### <span class="hh-en">Instantiating ChromaDB in Different Ways</span> <span class="hh-vi">Khởi tạo ChromaDB theo nhiều cách</span>

<Parallel>
<template #en>

So far, you've worked with a local in-memory instance of ChromaDB. You can also create a client for a local on-disk instance like this:

```python
collection = client.create_collection("my_persistent_collection")
```

Alternatively, you can set up an HTTP client on the same computer or a different one. To do this, open a command shell and run the following command (assuming you've installed ChromaDB via pip):

```powershell
chroma run --port 8010
```

Next, instantiate the HTTP client in your notebook or application like this:

```python
client = chromadb.HttpClient(host="http://localhost", port=8010)
```

Once the client is set up, you can interact with it in the same way you do with the in-memory client.

Now that you know how to query the vector store, you can attempt to implement the full RAG pattern, including generating complete answers.

</template>
<template #vi>

Tới đây bạn đã làm việc với một thực thể ChromaDB in-memory cục bộ. Bạn cũng có thể tạo client cho một thực thể on-disk (lưu đĩa) cục bộ như sau:

```python
collection = client.create_collection("my_persistent_collection")
```

Hoặc bạn có thể dựng một HTTP client trên cùng máy hay máy khác. Để làm vậy, hãy mở shell lệnh rồi chạy lệnh sau (giả sử bạn đã cài ChromaDB qua pip):

```powershell
chroma run --port 8010
```

Tiếp theo, hãy khởi tạo HTTP client trong notebook hay ứng dụng của bạn như sau:

```python
client = chromadb.HttpClient(host="http://localhost", port=8010)
```

Dựng xong client, bạn có thể tương tác với nó y như với client in-memory.

Đã biết truy vấn vector store, giờ bạn có thể thử cài đặt mẫu RAG đầy đủ, gồm cả sinh đáp án hoàn chỉnh.

</template>
</Parallel>
