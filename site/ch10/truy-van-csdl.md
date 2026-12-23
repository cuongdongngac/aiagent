---
title: "Chapter 10: Query Generation, Routing and Retrieval Post-Processing"
description: "Sinh truy vấn cho kho nội dung và self-query với metadata."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">HyDE và phân rã</span><span class=\"nav-en\">HyDE and Decomposition</span></span>"
  link: "/ch09/hyde-phan-ra"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">SQL có cấu trúc</span><span class=\"nav-en\">Structured SQL Queries</span></span>"
  link: "/ch10/sql-co-cau"
---

# <span class="hh-en">Chapter 10: Query Generation, Routing and Retrieval Post-Processing</span> <span class="hh-vi">Chương 10: Sinh truy vấn, định tuyến và hậu xử lý truy hồi</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Generate metadata queries directly from user questions
- Convert user questions into database-specific queries (e.g., SQL, SPARQL)
- Route questions to the appropriate handler based on intent
- Enhance result relevance using Reciprocal Rank Fusion (RRF)

</template>
<template #vi>

- Sinh truy vấn metadata trực tiếp từ câu hỏi người dùng
- Chuyển câu hỏi thành truy vấn chuyên cho từng CSDL (ví dụ SQL, SPARQL)
- Định tuyến câu hỏi tới bộ xử lý phù hợp dựa trên ý định
- Tăng độ liên quan kết quả bằng Reciprocal Rank Fusion (RRF)

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In chapters 8 and 9, you improved RAG answer accuracy using advanced indexing and query transformations. Indexing strengthens embedding effectiveness for broader chunks, adding richer context, while query transformations boost the precision of vector store retrieval.

Now, you'll dive into three more advanced RAG techniques. First, you'll learn to generate queries specific to the type of content store in use. For instance, you'll see how to generate SQL from a user's natural language question to retrieve data from a relational database. Your setup might include several types of content stores—such as vector stores, a relational database, or even a knowledge graph database. You'll use the LLM to direct the user's question to the right content store.

Finally, you'll refine the retrieved results to send only the most relevant content for synthesis, filtering out unnecessary data to maintain clarity and relevance.

</template>
<template #vi>

Ở chương 8 và 9, bạn đã cải thiện độ chính xác đáp án RAG bằng đánh chỉ mục nâng cao và biến đổi truy vấn. Đánh chỉ mục tăng hiệu lực embedding cho chunk rộng, thêm context phong phú, còn biến đổi truy vấn tăng độ chính xác của truy hồi vector store.

Giờ bạn sẽ lặn vào ba kỹ thuật RAG nâng cao nữa. Trước tiên, bạn sẽ học sinh truy vấn chuyên cho từng loại kho nội dung đang dùng. Ví dụ, bạn sẽ thấy cách sinh SQL từ câu hỏi ngôn ngữ tự nhiên để lấy dữ liệu từ cơ sở dữ liệu quan hệ. Thiết lập của bạn có thể gồm nhiều loại kho nội dung — như vector store, cơ sở dữ liệu quan hệ hay cả cơ sở dữ liệu đồ thị tri thức. Bạn sẽ dùng LLM để đưa câu hỏi tới đúng kho nội dung.

Cuối cùng, bạn sẽ mài giũa kết quả lấy về để chỉ gửi nội dung liên quan nhất đi tổng hợp, lọc bỏ dữ liệu thừa để giữ rõ ràng và liên quan.

</template>
</Parallel>

## <span class="hh-en">10.1 Content Database Query Generation</span> <span class="hh-vi">10.1 Sinh truy vấn cơ sở dữ liệu nội dung</span>

<Parallel>
<template #en>

To give an LLM the best information possible for answering user questions, you often need to access other databases beyond your vector store. Many of these databases hold structured data and only accept structured queries. You might wonder if the difference between unstructured user questions and the structured queries required for these databases poses a problem. This gap can be bridged with an LLM's help. Let's look at common content stores in LLM applications and typical ways to retrieve data from them.

- **Vector Store (or Vector Database):** You're already familiar with vector stores, which hold document chunks along with their embeddings in a vector-based index to enable semantic retrieval. This approach, known as dense retrieval, uses embeddings—compact vectors with hundreds or thousands of dimensions that capture the semantic meaning of text. Similarity between a user query and stored chunks is computed based on the distance between these dense vectors. An alternative is sparse retrieval (also called lexical retrieval), which many vector databases support, though it doesn't require one. In the indexing phase, each document chunk is tokenized, and an inverted index is built to map each unique token to the list of chunks in which it appears. During querying, the user's question is tokenized in the same way, and each token is matched against the inverted index to retrieve relevant chunks. These are then ranked using relevance scoring methods like BM25 or TF–IDF, based on how well the term statistics of each chunk align with the query. Sparse search excels at precise, keyword-driven queries, supports Boolean logic (such as "must" and "must not"), and offers strong explainability by directly linking results to matching terms in the query.
- **Relational (SQL) Database:** An LLM application can connect to a relational database, which stores structured facts in tables. Data is typically retrieved using SQL queries. For example, a database might contain seasonal temperatures at tourist resorts or lists of available hotels and car rentals by location. LLMs can assist by generating SQL queries from natural language questions—a technique known as text-to-SQL. This approach is gaining popularity as a way to make databases accessible to non-technical users.
- **Document, Key-Value, or Object Databases:** These databases store data as documents or objects, typically in JSON or BSON format. Because many LLMs have been extensively trained on JSON structures, they can accurately convert user questions into JSON-based queries that align with the database schema. Notably, many document databases have recently been rebranded as vector databases after introducing support for vector fields—used to store embeddings—and adding vector search and similarity capabilities.
- **Knowledge Graph Databases:** Knowledge graphs represent data as a graph, where nodes correspond to entities and edges define their relationships. Originally popularized by companies like Facebook and LinkedIn to infer connections in social networks, graph databases are now increasingly used in LLM applications. LLMs can transform unstructured text into structured knowledge graphs—a process often referred to as Knowledge Graph Enhanced RAG—resulting in a more compact and structured representation compared to vector stores. Once data is stored in a graph database, it can be queried using graph-specific languages like SPARQL or Cypher, enabling complex reasoning and inference that go beyond simple similarity search. This forms the basis of GraphRAG. We'll explore how LLMs can assist in building these graph structures from raw text, generating SPARQL or Cypher queries, and finally converting query results back into natural language responses.

Now, let's dig into the process of transforming a user's question into a structured query for different databases, starting with retrieving document chunks from a vector store using metadata.

</template>
<template #vi>

Để cho LLM thông tin tốt nhất có thể khi trả lời, bạn thường cần truy cập các cơ sở dữ liệu khác ngoài vector store. Nhiều CSDL trong đó chứa dữ liệu có cấu trúc và chỉ nhận truy vấn có cấu trúc. Bạn có thể thắc mắc liệu khác biệt giữa câu hỏi phi cấu trúc và truy vấn có cấu trúc mà các CSDL này đòi hỏi có gây vấn đề không. Khoảng cách này có thể bắc qua với sự giúp của LLM. Ta hãy xem các kho nội dung phổ biến trong ứng dụng LLM và cách lấy dữ liệu điển hình từ chúng.

- **Vector Store (hay cơ sở dữ liệu vector):** Bạn đã quen với vector store vốn chứa chunk tài liệu cùng embedding trong một chỉ mục vector để truy hồi ngữ nghĩa. Cách này gọi là truy hồi đặc (dense retrieval), dùng embedding — các vector gọn hàng trăm hay hàng nghìn chiều nắm nghĩa ngữ nghĩa của text. Độ tương đồng giữa truy vấn và chunk lưu được tính dựa trên khoảng cách giữa các vector đặc này. Một lựa chọn khác là truy hồi thưa (sparse retrieval, còn gọi là truy hồi từ vựng/lexical retrieval) mà nhiều CSDL vector hỗ trợ, dù không bắt buộc phải có CSDL vector. Ở pha đánh chỉ mục, mỗi chunk được tách token và một chỉ mục ngược được dựng để ánh mỗi token duy nhất tới danh sách chunk chứa nó. Lúc truy vấn, câu hỏi được tách token tương tự, mỗi token đối chiếu với chỉ mục ngược để lấy chunk liên quan. Các chunk sau đó xếp hạng bằng các phương pháp chấm liên quan như BM25 hay TF–IDF, dựa trên thống kê từ của mỗi chunk khớp truy vấn ra sao. Tìm kiếm thưa giỏi các truy vấn chính xác, dẫn bởi từ khóa, hỗ trợ logic Boolean (như "must" và "must not") và cho khả năng giải thích mạnh bằng cách nối thẳng kết quả với các từ khớp trong truy vấn.
- **Cơ sở dữ liệu quan hệ (SQL):** Ứng dụng LLM có thể nối tới CSDL quan hệ vốn lưu sự kiện có cấu trúc trong bảng. Dữ liệu thường lấy bằng truy vấn SQL. Ví dụ, một CSDL có thể chứa nhiệt độ theo mùa ở các khu nghỉ dưỡng hay danh sách khách sạn và xe cho thuê theo địa điểm. LLM có thể hỗ trợ bằng cách sinh truy vấn SQL từ câu hỏi ngôn ngữ tự nhiên — kỹ thuật gọi là text-to-SQL. Cách này ngày càng phổ biến để đưa CSDL tới tay người dùng không chuyên kỹ thuật.
- **CSDL tài liệu, key-value hay đối tượng:** Các CSDL này lưu dữ liệu dạng tài liệu hay đối tượng, thường ở định dạng JSON hay BSON. Vì nhiều LLM đã được huấn luyện rộng trên cấu trúc JSON, chúng có thể chuyển chính xác câu hỏi thành truy vấn JSON ăn khớp schema CSDL. Đáng chú ý, nhiều CSDL tài liệu gần đây đã đổi tên thành CSDL vector sau khi hỗ trợ trường vector — dùng để lưu embedding — và thêm khả năng tìm kiếm vector và tương đồng.
- **CSDL đồ thị tri thức (Knowledge Graph):** Đồ thị tri thức biểu diễn dữ liệu dạng đồ thị, trong đó node ứng với thực thể và cạnh định nghĩa quan hệ. Vốn phổ biến nhờ các công ty như Facebook và LinkedIn để suy quan hệ trong mạng xã hội, CSDL đồ thị giờ ngày càng dùng trong ứng dụng LLM. LLM có thể biến text phi cấu trúc thành đồ thị tri thức có cấu trúc — quy trình thường gọi là Knowledge Graph Enhanced RAG — cho biểu diễn gọn và có cấu trúc hơn vector store. Khi dữ liệu đã ở CSDL đồ thị, nó có thể truy vấn bằng ngôn ngữ chuyên cho đồ thị như SPARQL hay Cypher, cho phép suy luận phức tạp vượt xa tìm kiếm tương đồng đơn thuần. Đây là nền của GraphRAG. Ta sẽ khám phá cách LLM hỗ trợ dựng các cấu trúc đồ thị này từ text thô, sinh truy vấn SPARQL hay Cypher, rồi chuyển kết quả truy vấn về câu trả lời ngôn ngữ tự nhiên.

Giờ ta hãy đào vào quy trình biến câu hỏi người dùng thành truy vấn có cấu trúc cho các CSDL khác nhau, bắt đầu với việc lấy chunk tài liệu từ vector store bằng metadata.

</template>
</Parallel>

## <span class="hh-en">10.2 Self-Querying (Metadata Query Enrichment)</span> <span class="hh-vi">10.2 Tự truy vấn (làm giàu truy vấn bằng metadata)</span>

<Parallel>
<template #en>

A vector store typically indexes document chunks by embedding for dense search, but it can also use keyword-based indexing in a few ways:

1. **Explicit Metadata Tags:** You can add metadata to each chunk, such as the timestamp, filename or URL, topic, and keywords. These keywords can come from user input or ones you assign manually.
2. **Keyword Extraction via Algorithm:** Use algorithms like TF-IDF (Term Frequency-Inverse Document Frequency) or its extension, BM25, to identify relevant keywords for each chunk based on word frequency and importance.
3. **Keyword Suggestions from the LLM:** You can ask the LLM to generate keywords for tagging each chunk.

With keywords attached to chunks through any of these methods, you can perform a semantic search, focusing only on chunks filtered by a keyword-based (or "sparse") search. If your chatbot's UI allows users to filter results directly—such as with dropdown options—your vector store query can explicitly include a metadata filter based on those selections. However, more commonly, you'll automate this filtering by inferring relevant metadata from the user's question. This technique, known as "self-querying" or "self-metadata querying," enables your application to automatically generate a query enriched with metadata filters based on the user's question.

In a self-querying flow, the user's original question is transformed into an enriched query with both a metadata filter and a semantic component, enabling a combined dense and sparse search. This process, illustrated in <FigRef figs="10.1">figure 10.1</FigRef>, resembles the setup shown in figure 8.5.

</template>
<template #vi>

Vector store thường đánh chỉ mục chunk tài liệu bằng embedding cho tìm kiếm đặc, nhưng nó cũng có thể dùng đánh chỉ mục từ khóa theo vài cách:

1. **Tag metadata tường minh (Explicit Metadata Tags):** Bạn có thể thêm metadata cho mỗi chunk như timestamp, tên file hay URL, chủ đề và từ khóa. Các từ khóa này có thể từ input người dùng hay do bạn gán thủ công.
2. **Trích từ khóa bằng thuật toán (Keyword Extraction via Algorithm):** Dùng các thuật toán như TF-IDF (Term Frequency-Inverse Document Frequency) hay phần mở rộng BM25 để xác định từ khóa liên quan cho mỗi chunk dựa trên tần suất và tầm quan trọng của từ.
3. **Gợi ý từ khóa từ LLM (Keyword Suggestions from the LLM):** Bạn có thể nhờ LLM sinh từ khóa để gắn tag mỗi chunk.

Khi chunk đã gắn từ khóa bằng bất kỳ cách nào, bạn có thể tìm kiếm ngữ nghĩa mà chỉ tập trung vào các chunk đã lọc bằng tìm kiếm từ khóa (hay tìm kiếm "thưa"). Nếu UI chatbot cho phép người dùng lọc kết quả trực tiếp — như bằng dropdown — truy vấn vector store của bạn có thể kèm tường minh một bộ lọc metadata dựa trên lựa chọn đó. Tuy nhiên, phổ biến hơn là bạn tự động hóa việc lọc bằng cách suy metadata liên quan từ câu hỏi người dùng. Kỹ thuật này gọi là "self-querying" hay "truy vấn self-metadata", cho phép ứng dụng tự sinh truy vấn bổ sung bộ lọc metadata dựa trên câu hỏi.

Trong luồng self-querying, câu hỏi gốc được biến thành truy vấn bổ sung gồm cả bộ lọc metadata lẫn thành phần ngữ nghĩa, cho phép tìm kiếm đặc và thưa kết hợp. Quy trình này — minh họa trong <FigRef figs="10.1">hình 10.1</FigRef> — giống thiết lập trong hình 8.5.

</template>
</Parallel>

<figure id="fig-10-1" data-figs="10.1">
  <img src="/figs/ch10/fig-10-1.jpg" alt="Fig. 10.1 Self-querying workflow" />
  <figcaption><strong>Fig. 10.1</strong> Self-querying workflow: the original question turns into a semantic query with an embedded metadata filter. When this enriched query runs on the vector store, it first selects chunks matching the metadata filter, then applies semantic search on this refined set.<br><strong>Hình 10.1</strong> Workflow self-querying: câu hỏi gốc biến thành truy vấn ngữ nghĩa kèm bộ lọc metadata. Khi truy vấn bổ sung này chạy trên vector store, nó trước tiên chọn các chunk khớp bộ lọc metadata, rồi áp tìm kiếm ngữ nghĩa trên tập đã mài này.</figcaption>
</figure>

<Parallel>
<template #en>

Now that you understand the basics of self-metadata querying, let's go through the steps to implement it. We'll start with the ingestion phase, where you'll tag each chunk with relevant metadata keywords. Then, in the Q&A phase, I'll show you two methods for generating self-metadata queries: one using the built-in SelfQueryRetriever and another that uses LLM function calling.

</template>
<template #vi>

Giờ bạn đã hiểu căn bản truy vấn self-metadata, ta hãy đi qua các bước triển khai. Ta sẽ bắt đầu với pha nạp, nơi bạn gắn tag mỗi chunk bằng từ khóa metadata liên quan. Rồi ở pha Q&A, tôi sẽ chỉ bạn hai phương pháp sinh truy vấn self-metadata: một dùng SelfQueryRetriever dựng sẵn và một dùng gọi hàm LLM.

</template>
</Parallel>

## <span class="hh-en">10.2.1 Ingestion: Metadata Enrichment</span> <span class="hh-vi">10.2.1 Nạp dữ liệu: làm giàu metadata</span>

<Parallel>
<template #en>

To use metadata effectively, start by re-importing the UK tourist destination data into a new collection, this time storing metadata for each chunk. Here's how to set up the environment:

</template>
<template #vi>

Để dùng metadata hiệu quả, hãy bắt đầu bằng việc nạp lại dữ liệu điểm đến du lịch Anh vào một collection mới, lần này lưu metadata cho mỗi chunk. Dưới đây là cách dựng môi trường:

</template>
</Parallel>

### <span class="hh-en">Initialize the Environment</span> <span class="hh-vi">Khởi tạo môi trường</span>

<Parallel>
<template #en>

Open a new OS shell, navigate to the chapter 10 code folder, activate the virtual environment, and create a new Jupyter notebook.

</template>
<template #vi>

Hãy mở một shell hệ điều hành mới, vào thư mục code chương 10, kích hoạt môi trường ảo và tạo một Jupyter notebook mới.

</template>
</Parallel>

```console
C:\Github\building-llm-applications\ch10>
C:\Github\building-llm-applications\ch10>python -m venv env_ch10
C:\Github\building-llm-applications\ch10>pip install notebook langchain langchain-community langchain-openai langchain-chroma langchain-text-splitters
c:\GitHub\building-llm-applications\ch10>env_ch10\Scripts\activate
```

<Parallel>
<template #en>

Then, in Jupyter Notebook, go to File > New > Notebook, and save it as `10-query_generation.ipynb`.

</template>
<template #vi>

Rồi trong Jupyter Notebook, hãy vào File > New > Notebook và lưu với tên `10-query_generation.ipynb`.

</template>
</Parallel>

### <span class="hh-en">Define Metadata</span> <span class="hh-vi">Định nghĩa metadata</span>

<Parallel>
<template #en>

Identify keywords to tag each chunk, such as:

- `source`: URL of the original content
- `destination`: the tourist destination referenced
- `region`: the UK region of the destination

Manually define mappings for destination and region, and dynamically generate the source URL for each chunk.

</template>
<template #vi>

Hãy xác định các từ khóa để gắn tag mỗi chunk, ví dụ:

- `source`: URL của nội dung gốc
- `destination`: điểm đến du lịch được nhắc tới
- `region`: vùng ở Anh của điểm đến

Hãy định nghĩa thủ công ánh xạ cho destination và region, và sinh động URL nguồn cho mỗi chunk.

</template>
</Parallel>

### <span class="hh-en">Set Up Chroma DB Collection</span> <span class="hh-vi">Thiết lập collection Chroma DB</span>

<Parallel>
<template #en>

Configure the Chroma DB collection with the code shown in the following listing:

**Listing 10.1 Setting up the ChromaDB collection**

</template>
<template #vi>

Hãy cấu hình collection Chroma DB bằng code trong liệt kê sau:

**Liệt kê 10.1 Dựng collection ChromaDB**

</template>
</Parallel>

```python
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
import getpass

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')

uk_with_metadata_collection = Chroma(
    collection_name="uk_with_metadata_collection",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY))

uk_with_metadata_collection.reset_collection()  # A
```

### <span class="hh-en">Define Ingestion Content and Splitting Strategy</span> <span class="hh-vi">Định nghĩa nội dung nạp và chiến lược chia nhỏ</span>

<Parallel>
<template #en>

Outline the content and define a text splitting strategy to process the documents. Listing 10.2 shows how to set this up:

**Listing 10.2 Defining content to be ingested and text splitting strategy**

</template>
<template #vi>

Hãy vạch nội dung và định nghĩa chiến lược chia text để xử lý tài liệu. Liệt kê 10.2 cho thấy cách dựng:

**Liệt kê 10.2 Định nghĩa nội dung cần nạp và chiến lược chia text**

</template>
</Parallel>

```python
from langchain_community.document_loaders import AsyncHtmlLoader
from langchain_community.document_transformers import Html2TextTransformer
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document

html2text_transformer = Html2TextTransformer()

text_splitter = RecursiveCharacterTextSplitter(  # A
    chunk_size=1000, chunk_overlap=100
)

def split_docs_into_chunks(docs):
    text_docs = html2text_transformer.transform_documents(docs)  # B
    chunks = text_splitter.split_documents(text_docs)

    return chunks

uk_destinations = [
    ("Cornwall", "Cornwall"), ("North_Cornwall", "Cornwall"),
    ("South_Cornwall", "Cornwall"), ("West_Cornwall", "Cornwall"),
    ("Tintagel", "Cornwall"), ("Bodmin", "Cornwall"), ("Wadebridge", "Cornwall"),
    ("Penzance", "Cornwall"), ("Newquay", "Cornwall"), ("St_Ives", "Cornwall"),
    ("Port_Isaac", "Cornwall"), ("Looe", "Cornwall"), ("Polperro", "Cornwall"),
    ("Porthleven", "Cornwall"),
    ("East_Sussex", "East_Sussex"), ("Brighton", "East_Sussex"),
    ("Battle", "East_Sussex"), ("Hastings_(England)", "East_Sussex"),
    ("Rye_(England)", "East_Sussex"), ("Seaford", "East_Sussex"),
    ("Ashdown_Forest", "East_Sussex")
]

wikivoyage_root_url = "https://en.wikivoyage.org/wiki"

uk_destination_url_with_metadata = [  # C
    ( f'{wikivoyage_root_url}/{destination}', destination, region)
    for destination, region in uk_destinations]
```

<Parallel>
<template #en>

The next step is to ingest the content and the related metadata.

</template>
<template #vi>

Bước tiếp là nạp nội dung và metadata liên quan.

</template>
</Parallel>

### <span class="hh-en">Ingest Content with Metadata</span> <span class="hh-vi">Nạp nội dung kèm metadata</span>

<Parallel>
<template #en>

Enrich the content with metadata by processing each document chunk as shown in listing 10.3.

**Listing 10.3 Enriching chunks with related metadata**

</template>
<template #vi>

Hãy làm giàu nội dung bằng metadata qua việc xử lý mỗi chunk tài liệu như trong liệt kê 10.3.

**Liệt kê 10.3 Làm giàu chunk bằng metadata liên quan**

</template>
</Parallel>

```python
for (url, destination, region) in uk_destination_url_with_metadata:
    html_loader = AsyncHtmlLoader(url)  # A
    docs = html_loader.load()  # B

    docs_with_metadata = [
        Document(page_content=d.page_content,
        metadata = {
            'source': url,
            'destination': destination,
            'region': region})
        for d in docs]

    chunks = split_docs_into_chunks(docs_with_metadata)

    print(f'Importing: {destination}')
    uk_with_metadata_collection.add_documents(documents=chunks)
```

<Parallel>
<template #en>

Now your collection is ready, with each document chunk enriched with metadata. You can query this content and apply metadata filters to refine search results based on keywords like destination, region, or source.

</template>
<template #vi>

Giờ collection của bạn đã sẵn sàng, mỗi chunk tài liệu đều giàu metadata. Bạn có thể truy vấn nội dung này và áp bộ lọc metadata để mài kết quả tìm kiếm dựa trên các từ khóa như destination, region hay source.

</template>
</Parallel>

## <span class="hh-en">10.2.2 Q & A on a Metadata-Enriched Collection</span> <span class="hh-vi">10.2.2 Hỏi đáp trên collection đã làm giàu metadata</span>

<Parallel>
<template #en>

There are three ways to query metadata-enriched content:

1. **Explicit Metadata Filters:** Specify the metadata filter manually.
2. **SelfQueryRetriever:** Automatically generate the metadata filter using the SelfQueryRetriever.
3. **Structured LLM Function Call:** Infer the metadata filter with a structured call to an LLM function.

Let's explore these methods, starting with explicit filtering.

</template>
<template #vi>

Có ba cách truy vấn nội dung giàu metadata:

1. **Bộ lọc metadata tường minh (Explicit Metadata Filters):** Chỉ định thủ công bộ lọc metadata.
2. **SelfQueryRetriever:** Tự sinh bộ lọc metadata bằng SelfQueryRetriever.
3. **Gọi hàm LLM có cấu trúc (Structured LLM Function Call):** Suy bộ lọc metadata bằng một gọi hàm LLM có cấu trúc.

Ta hãy khám phá các phương pháp này, bắt đầu với lọc tường minh.

</template>
</Parallel>

### <span class="hh-en">Querying with an Explicit Metadata Filter</span> <span class="hh-vi">Truy vấn với bộ lọc metadata tường minh</span>

<Parallel>
<template #en>

You can leverage the metadata attached to each chunk by explicitly adding a filter to the retriever. Here's an example:

</template>
<template #vi>

Bạn có thể tận dụng metadata gắn với mỗi chunk bằng cách thêm tường minh một bộ lọc vào retriever. Ví dụ:

</template>
</Parallel>

```python
question = "Events or festivals"
metadata_retriever = uk_with_metadata_collection.as_retriever(search_kwargs={"filter": {"destination": "Newquay"}})

result_docs = metadata_retriever.invoke(question)
```

<Parallel>
<template #en>

When you print `result_docs`, you'll see that only chunks tagged with `destination: Newquay` are returned, confirming that the filter is working correctly:

</template>
<template #vi>

Khi bạn in `result_docs`, bạn sẽ thấy chỉ các chunk gắn tag `destination: Newquay` được trả về, xác nhận bộ lọc chạy đúng:

</template>
</Parallel>

```python
[Document(metadata={'destination': 'Newquay', 'region': 'Cornwall', 'source': 'https://en.wikivoyage.org/wiki/Newquay'}, page_content='[...]'),
Document(metadata={'destination': 'Newquay', 'region': 'Cornwall', 'source': 'https://en.wikivoyage.org/wiki/Newquay'}, page_content='[...]')]
```

<Parallel>
<template #en>

To adjust the filter, instantiate a new retriever with the updated parameters.

</template>
<template #vi>

Muốn đổi bộ lọc, hãy khởi tạo một retriever mới với tham số cập nhật.

</template>
</Parallel>

### <span class="hh-en">Automatically Generating Metadata Filters with SelfQueryRetriever</span> <span class="hh-vi">Tự động sinh bộ lọc metadata bằng SelfQueryRetriever</span>

<Parallel>
<template #en>

You can also generate metadata filters automatically with SelfQueryRetriever. This tool interprets the user's question to infer the appropriate filter. First, import the necessary libraries, as shown in the following listing:

**Listing 10.4 Setting up metadata field information**

</template>
<template #vi>

Bạn cũng có thể sinh bộ lọc metadata tự động bằng SelfQueryRetriever. Công cụ này diễn giải câu hỏi người dùng để suy bộ lọc phù hợp. Trước tiên, hãy import các thư viện cần thiết như trong liệt kê sau:

**Liệt kê 10.4 Dựng thông tin trường metadata**

</template>
</Parallel>

```python
from langchain.chains.query_constructor.base import AttributeInfo
from langchain.retrievers.self_query.base import SelfQueryRetriever  # A
from langchain_openai import ChatOpenAI
```

<Parallel>
<template #en>

Next, define the metadata attributes to infer from the question:

</template>
<template #vi>

Tiếp theo, hãy định nghĩa các thuộc tính metadata cần suy từ câu hỏi:

</template>
</Parallel>

```python
metadata_field_info = [
    AttributeInfo(
        name="destination",
        description="The specific UK destination to be searched",
        type="string",
    ),
    AttributeInfo(
        name="region",
        description="The name of the UK region to be searched",
        type="string",
    )
]
```

<Parallel>
<template #en>

Now, set up the SelfQueryRetriever with the question, without specifying a manual filter:

</template>
<template #vi>

Giờ hãy dựng SelfQueryRetriever với câu hỏi mà không chỉ định bộ lọc thủ công:

</template>
</Parallel>

```python
question = "Tell me about events or festivals in the UK town of Newquay"

llm = ChatOpenAI(model="gpt-4o-mini", openai_api_key=OPENAI_API_KEY)

self_query_retriever = SelfQueryRetriever.from_llm(
    llm, uk_with_metadata_collection, question, metadata_field_info, verbose=True
)
```

<Parallel>
<template #en>

Invoke the retriever with the question:

</template>
<template #vi>

Hãy gọi retriever với câu hỏi:

</template>
</Parallel>

```python
result_docs = self_query_retriever.invoke(question)
```

<Parallel>
<template #en>

Printing `result_docs` will confirm that only chunks related to Newquay are retrieved, matching the inferred filter:

</template>
<template #vi>

In `result_docs` sẽ xác nhận chỉ các chunk liên quan Newquay được lấy về, khớp với bộ lọc đã suy:

</template>
</Parallel>

```python
[Document(metadata={'destination': 'Newquay', 'region': 'Cornwall', 'source': 'https://en.wikivoyage.org/wiki/Newquay'}, page_content='[...]'),
Document(metadata={'destination': 'Newquay', 'region': 'Cornwall', 'source': 'https://en.wikivoyage.org/wiki/Newquay'}, page_content='[...]'),
Document(metadata={'destination': 'Newquay', 'region': 'Cornwall', 'source': 'https://en.wikivoyage.org/wiki/Newquay'}, page_content='[...]')]
```

### <span class="hh-en">Generating Metadata Filters with an LLM Function Call</span> <span class="hh-vi">Sinh bộ lọc metadata bằng gọi hàm LLM</span>

<Parallel>
<template #en>

You can also infer metadata filters by having the LLM map the question to a predefined metadata template with attributes you stored during ingestion. This approach offers greater flexibility than the SelfQueryRetriever but requires more setup.

First, import the libraries necessary to create a structured query with specific filters:

**Listing 10.5 Importing libraries**

</template>
<template #vi>

Bạn cũng có thể suy bộ lọc metadata bằng cách nhờ LLM ánh câu hỏi tới một mẫu metadata định trước với các thuộc tính bạn đã lưu lúc nạp. Cách này linh hoạt hơn SelfQueryRetriever nhưng cần dựng nhiều hơn.

Trước tiên, hãy import các thư viện cần để tạo truy vấn có cấu trúc với bộ lọc cụ thể:

**Liệt kê 10.5 Import thư viện**

</template>
</Parallel>

```python
import datetime
from typing import Literal, Optional, Tuple, List

from pydantic import BaseModel, Field
from langchain.chains.query_constructor.ir import (
    Comparator,
    Comparison,
    Operation,
    Operator,
    StructuredQuery,
)
from langchain.retrievers.self_query.chroma import ChromaTranslator
```

<Parallel>
<template #en>

The DestinationSearch class translates the user question into a structured object with a content_search field containing the question (minus filtering details) and fields for inferred search filters. Listing 10.6 shows this setup:

**Listing 10.6 Strongly-typed structured question including inferred filter attributes**

</template>
<template #vi>

Lớp DestinationSearch dịch câu hỏi người dùng thành một đối tượng có cấu trúc với trường content_search chứa câu hỏi (đã trừ chi tiết lọc) và các trường cho bộ lọc tìm kiếm đã suy. Liệt kê 10.6 cho thấy cách dựng:

**Liệt kê 10.6 Câu hỏi có cấu trúc kiểu mạnh gồm các thuộc tính lọc đã suy**

</template>
</Parallel>

```python
class DestinationSearch(BaseModel):
    """Search over a vector database of tourist destinations."""

    content_search: str = Field(
        "",
        description="Similarity search query applied to tourist destinations.",
    )
    destination: str = Field(
        ...,
        description="The specific UK destination to be searched.",
    )
    region: str = Field(
        ...,
        description="The name of the UK region to be searched.",
    )

    def pretty_print(self) -> None:
        for field in self.__fields__:
            if getattr(self, field) is not None and getattr(self, field) != getattr(
                self.__fields__[field], "default", None
            ):
                print(f"{field}: {getattr(self, field)}")
```

### <span class="hh-en">Build a Chroma DB Filter Statement from the Structured Query</span> <span class="hh-vi">Dựng câu lệnh lọc Chroma DB từ truy vấn có cấu trúc</span>

<Parallel>
<template #en>

Next, create a function to convert a `DestinationSearch` object into a filter compatible with Chroma DB, as shown in listing 10.7:

**Listing 10.7 Building a ChromaDB specific filter statement from a structured query object**

</template>
<template #vi>

Tiếp theo, hãy tạo một hàm chuyển đối tượng `DestinationSearch` thành bộ lọc tương thích Chroma DB như trong liệt kê 10.7:

**Liệt kê 10.7 Dựng câu lệnh lọc chuyên cho ChromaDB từ đối tượng truy vấn có cấu trúc**

</template>
</Parallel>

```python
def build_filter(destination_search: DestinationSearch):
    comparisons = []

    destination = destination_search.destination  # A
    region = destination_search.region  # A

    if destination and destination != '':  # B
        comparisons.append(
            Comparison(
                comparator=Comparator.EQ,
                attribute="destination",
                value=destination,
            )
        )
    if region and region != '':  # C
        comparisons.append(
            Comparison(
                comparator=Comparator.EQ,
                attribute="region",
                value=region,
            )
        )

    search_filter = Operation(operator=Operator.AND, arguments=comparisons)

    chroma_filter = ChromaTranslator().visit_operation(search_filter)  # E

    return chroma_filter
```

### <span class="hh-en">Build a Query Chain to Convert the Question into a Structured Query</span> <span class="hh-vi">Dựng chain truy vấn để đổi câu hỏi thành truy vấn có cấu trúc</span>

<Parallel>
<template #en>

Now, define the query generator chain to convert the user question into a structured query with metadata filters:

**Listing 10.8 Query generator chain**

</template>
<template #vi>

Giờ hãy định nghĩa chain sinh truy vấn để chuyển câu hỏi người dùng thành truy vấn có cấu trúc với bộ lọc metadata:

**Liệt kê 10.8 Chain sinh truy vấn**

</template>
</Parallel>

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

system_message = """You are an expert at converting user questions into vector store queries.
You have access to a database of tourist destinations. \
Given a question, return a database query optimized to retrieve the most relevant documents.

If there are acronyms or words you are not familiar with, do not try to rephrase them."""
prompt = ChatPromptTemplate.from_messages(
    [
        ("system", system_message),
        ("human", "{question}"),
    ]
)
llm = ChatOpenAI(model="gpt-4o-mini", openai_api_key=OPENAI_API_KEY)
structured_llm = llm.with_structured_output(DestinationSearch, method="function_calling")
query_generator = prompt | structured_llm
```

<Parallel>
<template #en>

Let's try out the chain with the same question used earlier:

</template>
<template #vi>

Ta hãy thử chain với cùng câu hỏi đã dùng trước:

</template>
</Parallel>

```python
question = "Tell me about events or festivals in the UK town of Newquay"

structured_query =query_generator.invoke(question)
```

<Parallel>
<template #en>

Printing `structured_query` shows the question converted into a structured object:

</template>
<template #vi>

In `structured_query` cho thấy câu hỏi đã chuyển thành đối tượng có cấu trúc:

</template>
</Parallel>

```python
DestinationSearch(content_search='events festivals', destination='Newquay', region='Cornwall')
```

<Parallel>
<template #en>

With the structured query created, generate a Chroma DB-compatible search filter:

</template>
<template #vi>

Khi đã có truy vấn có cấu trúc, hãy sinh bộ lọc tìm kiếm tương thích Chroma DB:

</template>
</Parallel>

```python
search_filter = build_filter(structured_query)
```

<Parallel>
<template #en>

The `search_filter` result will look like this:

</template>
<template #vi>

Kết quả `search_filter` sẽ như sau:

</template>
</Parallel>

```python
{'$and': [{'destination': {'$eq': 'Newquay'}},
    {'region': {'$eq': 'Cornwall'}}]}
```

<Parallel>
<template #en>

Perform the vector search using the generated structured query and Chroma DB filter:

</template>
<template #vi>

Hãy tìm kiếm vector bằng truy vấn có cấu trúc đã sinh và bộ lọc Chroma DB:

</template>
</Parallel>

```python
search_query = structured_query.content_search

metadata_retriever = uk_with_metadata_collection.as_retriever(search_kwargs={"filter": search_filter})

answer = metadata_retriever.invoke(search_query)
```

<Parallel>
<template #en>

The answer should closely match the output from the SelfQueryRetriever, returning chunks associated with Newquay:

</template>
<template #vi>

Đáp án sẽ khớp sát với kết quả từ SelfQueryRetriever, trả về các chunk gắn với Newquay:

</template>
</Parallel>

```python
[Document(metadata={'destination': 'Newquay', 'region': 'Cornwall', 'source': 'https://en.wikivoyage.org/wiki/Newquay'}, page_content='[...]')]
```

<Parallel>
<template #en>

So far, you've focused on generating metadata-enriched queries for vector stores. In the next section, you'll learn how to generate SQL queries from natural language questions, enabling retrieval of structured data from relational databases.

</template>
<template #vi>

Tới đây bạn đã tập trung vào sinh truy vấn giàu metadata cho vector store. Ở mục sau, bạn sẽ học sinh truy vấn SQL từ câu hỏi ngôn ngữ tự nhiên để lấy dữ liệu có cấu trúc từ cơ sở dữ liệu quan hệ.

</template>
</Parallel>
