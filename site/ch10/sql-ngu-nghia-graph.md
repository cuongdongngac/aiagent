---
title: "10.4 Generating a Semantic SQL Query"
description: "Tìm kiếm SQL ngữ nghĩa với PGVector và sinh truy vấn cho CSDL graph."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">SQL có cấu trúc</span><span class=\"nav-en\">Structured SQL Queries</span></span>"
  link: "/ch10/sql-co-cau"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Định tuyến chain</span><span class=\"nav-en\">Chain Routing</span></span>"
  link: "/ch10/dinh-tuyen-chain"
---

# <span class="hh-en">10.4 Generating a Semantic SQL Query</span> <span class="hh-vi">10.4 Sinh truy vấn SQL ngữ nghĩa</span>

<Parallel>
<template #en>

In the previous section, you learned how to generate SQL queries from natural language. However, these queries rely on "strict" SQL, meaning they depend on exact matching and traditional relational operations. Relational databases operate on record sets using operations like SELECT, JOIN, WHERE, and GROUP BY, where filters are based on exact string matches or numeric comparisons.

But what if you want to expand the SQL search to include results that are similar in meaning to what the user intended? This requires a shift from standard SQL to a semantic SQL search. In this section, I'll provide an overview of how to implement semantic SQL search, a topic that continues to evolve.

</template>
<template #vi>

Ở mục trước, bạn đã học sinh truy vấn SQL từ ngôn ngữ tự nhiên. Tuy nhiên các truy vấn này dựa vào SQL "nghiêm" (strict), nghĩa là phụ thuộc khớp chính xác và các phép quan hệ truyền thống. CSDL quan hệ vận hành trên tập bản ghi bằng các phép như SELECT, JOIN, WHERE và GROUP BY, trong đó bộ lọc dựa trên khớp chuỗi chính xác hay so sánh số.

Nhưng nếu bạn muốn mở rộng tìm kiếm SQL để gồm các kết quả tương đồng về nghĩa với ý người dùng thì sao? Việc này đòi hỏi chuyển từ SQL chuẩn sang tìm kiếm SQL ngữ nghĩa. Trong mục này, tôi sẽ phác cách triển khai tìm kiếm SQL ngữ nghĩa, một chủ đề còn tiếp tục tiến hóa.

</template>
</Parallel>

## <span class="hh-en">10.4.1 Standard SQL Query</span> <span class="hh-vi">10.4.1 Truy vấn SQL chuẩn</span>

<Parallel>
<template #en>

A standard SQL query filters based on exact matches. For example, to find users with the first name "Roberto," you would use:

</template>
<template #vi>

Một truy vấn SQL chuẩn lọc dựa trên khớp chính xác. Ví dụ, để tìm user có tên là "Roberto", bạn sẽ dùng:

</template>
</Parallel>

```sql
SELECT first_name, last_name FROM user WHERE first_name = 'Roberto'
```

<Parallel>
<template #en>

This query returns only users named "Roberto." It won't return records for names like Robert, Rob, Robbie, Roby, Robin, Roe, Bobby, Bob, or Bert.

You can loosen this search slightly with the LIKE operator for partial matching. For instance, to find users with names that start with "Rob":

</template>
<template #vi>

Truy vấn này chỉ trả về user tên "Roberto". Nó không trả các bản ghi tên như Robert, Rob, Robbie, Roby, Robin, Roe, Bobby, Bob hay Bert.

Bạn có thể nới tìm kiếm một chút bằng toán tử LIKE để khớp từng phần. Ví dụ, để tìm user có tên bắt đầu bằng "Rob":

</template>
</Parallel>

```sql
SELECT first_name, last_name FROM user WHERE first_name LIKE 'Rob%'
```

<Parallel>
<template #en>

This query will return names like Roberto, Robert, Rob, Robbie, Roby, and Robin but still won't catch variations like Roe, Bobby, Bob, or Bert, as they don't contain the string "Rob."

</template>
<template #vi>

Truy vấn này sẽ trả các tên như Roberto, Robert, Rob, Robbie, Roby và Robin nhưng vẫn sót các biến thể như Roe, Bobby, Bob hay Bert vì chúng không chứa chuỗi "Rob".

</template>
</Parallel>

## <span class="hh-en">10.4.2 Semantic SQL Query</span> <span class="hh-vi">10.4.2 Truy vấn SQL ngữ nghĩa</span>

<Parallel>
<template #en>

With the rise of large language models (LLMs), several relational databases now support semantic search, which enables searches based on embeddings instead of exact matches. An example is PGVector, an extension for PostgreSQL that allows vector-based similarity searches using metrics such as L2, inner product, and cosine distance. This approach enables you to perform searches that return results based on meaning rather than exact text matches.

In this section, I'll refer to this approach as semantic SQL search or SQL similarity search interchangeably.

</template>
<template #vi>

Cùng sự lên ngôi của các mô hình ngôn ngữ lớn (LLM), nhiều CSDL quan hệ giờ hỗ trợ tìm kiếm ngữ nghĩa cho phép tìm dựa trên embedding thay vì khớp chính xác. Một ví dụ là PGVector, một extension cho PostgreSQL cho phép tìm kiếm tương đồng vector bằng các độ đo như L2, tích trong và khoảng cách cosine. Cách này cho phép bạn tìm kiếm trả kết quả dựa trên nghĩa thay vì khớp text chính xác.

Trong mục này, tôi sẽ gọi cách này là tìm kiếm SQL ngữ nghĩa hay tìm kiếm tương đồng SQL thay thế nhau.

</template>
</Parallel>

## <span class="hh-en">10.4.3 Creating the Embeddings</span> <span class="hh-vi">10.4.3 Tạo các embedding</span>

<Parallel>
<template #en>

To extend the "traditional SQL" approach with PGVector's similarity search, you'll need to add vector-based embeddings for any columns you want to use in semantic searches. Here's how to do it.

1. **Add a Vector Column:** First, add a VECTOR type column to the table for each field you want to search by similarity. For example, to enable similarity search on first_name, add a column called first_name_embedding:

</template>
<template #vi>

Để mở rộng cách "SQL truyền thống" bằng tìm kiếm tương đồng của PGVector, bạn cần thêm embedding vector cho bất kỳ cột nào muốn dùng trong tìm kiếm ngữ nghĩa. Cách làm như sau.

1. **Thêm cột vector (Add a Vector Column):** Trước tiên, hãy thêm một cột kiểu VECTOR vào bảng cho mỗi trường muốn tìm theo tương đồng. Ví dụ, để tìm tương đồng trên first_name, hãy thêm một cột tên first_name_embedding:

</template>
</Parallel>

```sql
ALTER TABLE user ADD COLUMN first_name_embedding VECTOR
```

<Parallel>
<template #en>

2. **Calculate Embeddings:** Next, compute the embedding values for each first_name. You can do this directly within PostgreSQL if you have a function to generate embeddings, or you can compute embeddings externally using an API client like LangChain.
- **In-Database Calculation:** If PostgreSQL has a custom function like calculate_my_embedding() available, you can update the embeddings in-place with SQL:

</template>
<template #vi>

2. **Tính embedding (Calculate Embeddings):** Tiếp theo, hãy tính giá trị embedding cho mỗi first_name. Bạn có thể làm ngay trong PostgreSQL nếu có hàm sinh embedding, hay tính embedding bên ngoài bằng một API client như LangChain.
- **Tính trong CSDL (In-Database Calculation):** Nếu PostgreSQL có sẵn một hàm tùy chỉnh như calculate_my_embedding(), bạn có thể cập nhật embedding tại chỗ bằng SQL:

</template>
</Parallel>

```sql
UPDATE user
SET first_name_embedding = calculate_my_embedding(first_name)
```

<Parallel>
<template #en>

- **External Calculation with LangChain:** If you're using a pre-built embedding function (e.g., OpenAI's), calculate embeddings externally and store them using the PGVector API. In listing 10.10 you can see an example of using LangChain's OpenAIEmbeddings wrapper to generate embeddings for first_name values and update the database (library imports are omitted for brevity).

**Listing 10.10 Using LangChain's OpenAIEmbeddings wrapper to generate embeddings**

</template>
<template #vi>

- **Tính bên ngoài bằng LangChain (External Calculation with LangChain):** Nếu bạn dùng một hàm embedding dựng sẵn (ví dụ của OpenAI), hãy tính embedding bên ngoài và lưu chúng bằng PGVector API. Trong liệt kê 10.10 bạn có thể thấy ví dụ dùng wrapper OpenAIEmbeddings của LangChain để sinh embedding cho các giá trị first_name và cập nhật CSDL (lược import thư viện cho gọn).

**Liệt kê 10.10 Dùng wrapper OpenAIEmbeddings của LangChain để sinh embedding**

</template>
</Parallel>

```python
db = SQLDatabase.from_uri(YOUR_DB_CONNECTION_STRING)  # A
embeddings_model = OpenAIEmbeddings()  # A

first_names_resultset_str = db.run('SELECT first_name FROM user')
first_names = [fn[0] for fn in eval(first_names_resultset_str)]  # B

first_names_embeddings = embeddings_model.embed_documents(first_names)  # C
fn_emb = zip(first_names, first_names_embeddings)  # D

for fn, emb in fn_emb:
    sql = f"UPDATE user SET first_name_embeddings = ARRAY{emb} WHERE first_name = '{fn}'"
    db.run(sql)
```

<Parallel>
<template #en>

By following these steps, you'll enable semantic search on first_name or other fields, allowing PGVector to retrieve records based on similarity, rather than exact matches.

</template>
<template #vi>

Theo các bước này, bạn sẽ bật tìm kiếm ngữ nghĩa trên first_name hay các trường khác, cho phép PGVector lấy bản ghi dựa trên tương đồng thay vì khớp chính xác.

</template>
</Parallel>

## <span class="hh-en">10.4.4 Performing a Semantic SQL Search</span> <span class="hh-vi">10.4.4 Tìm kiếm SQL ngữ nghĩa</span>

<Parallel>
<template #en>

After setting up the embeddings, you can perform a similarity search as follows:

</template>
<template #vi>

Sau khi dựng embedding, bạn có thể tìm kiếm tương đồng như sau:

</template>
</Parallel>

```python
embedded_query= embeddings_model.embed_query("Roberto")
query = (
    f'SELECT first_name FROM user WHERE first_name_embeddings IS NOT NULL ORDER BY first_name_embeddings <-> ARRAY{embedded_query} LIMIT 10'
)
db.run(query)
```

<Parallel>
<template #en>

This query returns variations of "Roberto," including Roe, Bobby, Bob, and Bert, by ordering results based on similarity.

</template>
<template #vi>

Truy vấn này trả các biến thể của "Roberto" gồm Roe, Bobby, Bob và Bert bằng cách xếp kết quả theo tương đồng.

</template>
</Parallel>

## <span class="hh-en">10.4.5 Automating Semantic SQL Search</span> <span class="hh-vi">10.4.5 Tự động hóa tìm kiếm SQL ngữ nghĩa</span>

<Parallel>
<template #en>

Now that you understand how to generate embeddings and perform similarity searches in a SQL database, the final step is to create a prompt that can automatically generate SQL similarity queries. This process is similar to what we covered for generating traditional SQL queries. Once you design, implement, and test this prompt—and integrate it into a full chain within LCEL—your LLM application will be capable of generating semantic searches on PGVector or any SQL database that supports ARRAY (or similar) data types, seamlessly feeding the results to the LLM for synthesis.

</template>
<template #vi>

Giờ bạn đã hiểu cách sinh embedding và tìm kiếm tương đồng trong CSDL SQL, bước cuối là tạo một prompt có thể tự sinh truy vấn tương đồng SQL. Quy trình này tương tự điều ta đã bàn cho sinh truy vấn SQL truyền thống. Khi bạn thiết kế, triển khai và kiểm thử prompt này — rồi tích hợp nó vào một chain đầy đủ trong LCEL — ứng dụng LLM của bạn sẽ có thể sinh các tìm kiếm ngữ nghĩa trên PGVector hay bất kỳ CSDL SQL nào hỗ trợ kiểu dữ liệu ARRAY (hay tương tự), liền mạch đưa kết quả cho LLM tổng hợp.

</template>
</Parallel>

## <span class="hh-en">10.4.6 Benefits of Semantic SQL Search</span> <span class="hh-vi">10.4.6 Lợi ích của tìm kiếm SQL ngữ nghĩa</span>

<Parallel>
<template #en>

The simple example here only scratches the surface of semantic SQL's capabilities. You can combine semantic filtering with exact matching or use multiple semantic filters, especially powerful in multi-table queries using joins. This approach allows highly nuanced searches, especially when combined with traditional SQL filtering.

Later, I'll show you how to combine metadata and semantic filtering in a vector store, which can achieve similar results. However, using multiple semantic filters in SQL offers greater flexibility, particularly for complex queries.

</template>
<template #vi>

Ví dụ đơn giản ở đây mới chạm bề mặt năng lực của SQL ngữ nghĩa. Bạn có thể kết hợp lọc ngữ nghĩa với khớp chính xác hay dùng nhiều bộ lọc ngữ nghĩa, nhất là mạnh trong truy vấn đa bảng dùng join. Cách này cho các tìm kiếm rất tinh tế, nhất là khi kết hợp với lọc SQL truyền thống.

Sau này tôi sẽ chỉ bạn cách kết hợp lọc metadata và lọc ngữ nghĩa trong vector store để đạt kết quả tương tự. Tuy nhiên, dùng nhiều bộ lọc ngữ nghĩa trong SQL cho linh hoạt hơn, nhất là với truy vấn phức tạp.

</template>
</Parallel>

## <span class="hh-en">10.5 Generating Queries for a Graph Database</span> <span class="hh-vi">10.5 Sinh truy vấn cho cơ sở dữ liệu đồ thị</span>

<Parallel>
<template #en>

Graph databases are designed to store, navigate, and query data in a graph format, with nodes representing entities and edges defining relationships, as shown in <FigRef figs="10.4">Figure 10.4</FigRef>. They are well-suited for building knowledge graphs, making them ideal for specialized domains that require advanced reasoning, inference, and explainability.

</template>
<template #vi>

CSDL đồ thị thiết kế để lưu, duyệt và truy vấn dữ liệu dạng đồ thị, trong đó node biểu diễn thực thể và cạnh định nghĩa quan hệ như trong <FigRef figs="10.4">hình 10.4</FigRef>. Chúng hợp để xây đồ thị tri thức, nên lý tưởng cho các lĩnh vực chuyên cần suy luận, suy diễn và khả năng giải thích nâng cao.

</template>
</Parallel>

<figure id="fig-10-4" data-figs="10.4">
  <img src="/figs/ch10/fig-10-4.jpg" alt="Fig. 10.4 Graph representation of data" />
  <figcaption><strong>Fig. 10.4</strong> Graph Representation of data: Nodes represent entities such as "Roberto" and "InterMilan," while edges like `hasOccupation` and `isFanOf` depict their relationships.<br><strong>Hình 10.4</strong> Biểu diễn đồ thị của dữ liệu: các node biểu diễn thực thể như "Roberto" và "InterMilan", còn các cạnh như `hasOccupation` và `isFanOf` mô tả quan hệ của chúng.</figcaption>
</figure>

<Parallel>
<template #en>

Unlike relational databases, graph databases do not follow a universal standard. Some use the Resource Description Framework (RDF) to represent data as "triples"—a Subject-Predicate-Object format. For instance, in RDF:

</template>
<template #vi>

Không như CSDL quan hệ, CSDL đồ thị không theo một chuẩn chung. Một số dùng Resource Description Framework (RDF) để biểu diễn dữ liệu dạng "bộ ba" (triple) — định dạng Chủ ngữ–Vị ngữ–Tân ngữ. Ví dụ, trong RDF:

</template>
</Parallel>

```text
(Roberto, hasOccupation, SoftwareDeveloper)
(Roberto, isFanOf, InterMilan)
(InterMilan, playsIn, SerieA)
```

<Parallel>
<template #en>

This triple structure might look like:

</template>
<template #vi>

Cấu trúc bộ ba này có thể như sau:

</template>
</Parallel>

```turtle
@prefix ex: <http://example.org/> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .

ex:Roberto rdf:type ex:Person .
ex:Roberto ex:hasOccupation ex:SoftwareDevelopment .
ex:Roberto ex:isFanOf ex:InterMilan .

ex:InterMilan rdf:type ex:SoccerTeam .
ex:InterMilan ex:playsIn ex:SerieA .

ex:SerieA rdf:type ex:SoccerLeague .
```

<Parallel>
<template #en>

However, only some graph DBs use RDF. Others use proprietary graph representations and query languages like Cypher (for Neo4j) or Gremlin, rather than RDF and SPARQL.

As you can see in the figure 10.4, the graph data structure enables powerful, flexible representations of relationships that are difficult to capture with traditional databases.

This versatility makes graph DBs ideal for knowledge-intensive applications where deep understanding of relationships and reasoning is essential.

Graph databases have been around since the early 2000s, with Neo4j among the first. While they offer powerful, flexible ways to represent and query information, their complexity can be a hurdle. Recently, large language models (LLMs) have made graph DBs more accessible by enhancing several key functions:

- **Entity and Relationship Extraction:** LLMs can pull entities, relationships, and even full graphs from unstructured text, allowing you to store this data directly in a graph DB.
- **Automated Query Generation:** LLMs can generate complex Cypher or SPARQL queries from natural language questions, easing a task traditionally challenging for less experienced developers. To accomplish this, use a carefully crafted few-shot prompt with examples, which works best with a high-accuracy LLM like GPT-4o.
- **Natural Language Answers:** LLMs can convert query results (e.g., in RDF) into natural language responses. This process involves feeding the initial question, the generated Cypher or SPARQL query, and the results into a dedicated prompt, which a lower-cost LLM like GPT-4o-mini can handle effectively.

<FigRef figs="10.5">Figure 10.5</FigRef> below shows the resulting Knowledge Graph RAG architecture, also known as KG-RAG, which closely resembles the setup used for vector store based RAG.

</template>
<template #vi>

Tuy nhiên, chỉ một số CSDL đồ thị dùng RDF. Số khác dùng biểu diễn đồ thị độc quyền và ngôn ngữ truy vấn như Cypher (cho Neo4j) hay Gremlin thay vì RDF và SPARQL.

Như bạn thấy trong hình 10.4, cấu trúc dữ liệu đồ thị cho phép biểu diễn quan hệ mạnh mẽ, linh hoạt mà CSDL truyền thống khó nắm bắt.

Tính đa năng này khiến CSDL đồ thị lý tưởng cho các ứng dụng nặng tri thức, nơi hiểu sâu quan hệ và suy luận rất thiết yếu.

CSDL đồ thị đã có từ đầu những năm 2000, với Neo4j trong số đầu tiên. Dù chúng cho cách biểu diễn và truy vấn thông tin mạnh mẽ, linh hoạt, độ phức tạp của chúng có thể là rào cản. Gần đây, các mô hình ngôn ngữ lớn (LLM) đã khiến CSDL đồ thị dễ tiếp cận hơn bằng cách tăng cường vài chức năng chính:

- **Trích thực thể và quan hệ (Entity and Relationship Extraction):** LLM có thể rút thực thể, quan hệ, thậm chí cả đồ thị đầy đủ từ text phi cấu trúc, cho phép bạn lưu thẳng dữ liệu này vào CSDL đồ thị.
- **Sinh truy vấn tự động (Automated Query Generation):** LLM có thể sinh truy vấn Cypher hay SPARQL phức tạp từ câu hỏi ngôn ngữ tự nhiên, làm nhẹ một việc vốn khó với lập trình viên ít kinh nghiệm. Để làm vậy, hãy dùng một prompt few-shot soạn cẩn thận kèm ví dụ, vốn hợp nhất với một LLM độ chính xác cao như GPT-4o.
- **Đáp án ngôn ngữ tự nhiên (Natural Language Answers):** LLM có thể chuyển kết quả truy vấn (ví dụ ở dạng RDF) thành câu trả lời ngôn ngữ tự nhiên. Quy trình này gồm đưa câu hỏi ban đầu, truy vấn Cypher hay SPARQL đã sinh và các kết quả vào một prompt chuyên dụng mà một LLM rẻ hơn như GPT-4o-mini xử lý hiệu quả.

<FigRef figs="10.5">Hình 10.5</FigRef> dưới đây cho thấy kiến trúc RAG đồ thị tri thức thu được, còn gọi là KG-RAG, rất giống thiết lập RAG dựa trên vector store.

</template>
</Parallel>

<figure id="fig-10-5" data-figs="10.5">
  <img src="/figs/ch10/fig-10-5.jpg" alt="Fig. 10.5 Knowledge Graph RAG architecture" />
  <figcaption><strong>Fig. 10.5</strong> Knowledge Graph RAG Architecture (KG-RAG): Similar to vector-store-based RAG setups, but using a SPARQL generator. The generator converts a natural language question into SPARQL, which is executed on the Knowledge Graph database. The retrieved graph data is then provided to the LLM, along with the original question, to synthesize the answer.<br><strong>Hình 10.5</strong> Kiến trúc RAG đồ thị tri thức (KG-RAG): tương tự thiết lập RAG dựa trên vector store nhưng dùng một bộ sinh SPARQL. Bộ sinh chuyển câu hỏi ngôn ngữ tự nhiên thành SPARQL để chạy trên CSDL đồ thị tri thức. Dữ liệu đồ thị lấy về sau đó được đưa cho LLM cùng câu hỏi gốc để tổng hợp đáp án.</figcaption>
</figure>

<Parallel>
<template #en>

LangChain supports several graph DBs, including Neo4j and Amazon Neptune. While this book does not cover Knowledge Graph RAG in detail, I recommend consulting LangChain's documentation and examples. LangChain also offers practical blog posts, such as a collaborative piece with Neo4j on building DevOps RAG applications with knowledge graphs: `https://blog.langchain.dev/using-a-knowledge-graph-to-implement-a-devops-rag-application/`.

Below is a sample prompt template for generating Cypher queries, taken from LangChain's Neo4j QA Chain:

</template>
<template #vi>

LangChain hỗ trợ nhiều CSDL đồ thị, gồm Neo4j và Amazon Neptune. Dù cuốn sách này không bàn RAG đồ thị tri thức chi tiết, tôi khuyên bạn tham khảo tài liệu và ví dụ của LangChain. LangChain cũng có các bài blog thực tế, như một bài hợp tác với Neo4j về xây ứng dụng RAG DevOps bằng đồ thị tri thức: `https://blog.langchain.dev/using-a-knowledge-graph-to-implement-a-devops-rag-application/`.

Dưới đây là một mẫu prompt sinh truy vấn Cypher lấy từ Neo4j QA Chain của LangChain:

</template>
</Parallel>

```python
CYPHER_GENERATION_TEMPLATE = """Task:Generate Cypher statement to query a graph database.
Instructions:
Use only the provided relationship types and properties in the schema.
Do not use any other relationship types or properties that are not provided.
Schema:
{schema}
Note: Do not include any explanations or apologies in your responses.
Do not respond to any questions that might ask anything else than for you to generate Cypher.
Do not include any text except the generated Cypher statement.
Examples: Here are a few examples of generated Cypher statements for particular questions:
# How many people played in Top Gun?
MATCH (m:Movie {{title:"Top Gun"}})<-[:ACTED_IN]-()
RETURN count(*) AS numberOfActors
The question is:
{question}"""
```

<Parallel>
<template #en>

Graph DBs are evolving to meet new LLM-driven use cases, giving rise to Knowledge Graph Embeddings. This approach enriches knowledge graphs with textual descriptions and embeddings, supporting semantic search as a complement to traditional graph queries. For further reading on this technique, see this Nature article: `https://www.nature.com/articles/s41598-023-38857-5`. For a comprehensive guide, I recommend Knowledge Graph Enhanced RAG by Tomaž Bratanič and Oskar Hane.

These tools allow you to leverage the structured knowledge of graph DBs, combined with the adaptability of LLMs, for powerful retrieval-augmented generation solutions.

</template>
<template #vi>

CSDL đồ thị đang tiến hóa để đáp ứng các use case mới dẫn bởi LLM, làm nảy sinh Nhúng đồ thị tri thức (Knowledge Graph Embeddings). Cách này làm giàu đồ thị tri thức bằng mô tả text và embedding, hỗ trợ tìm kiếm ngữ nghĩa bổ sung cho truy vấn đồ thị truyền thống. Để đọc thêm về kỹ thuật này, hãy xem bài báo Nature: `https://www.nature.com/articles/s41598-023-38857-5`. Để có hướng dẫn toàn diện, tôi khuyên cuốn Knowledge Graph Enhanced RAG của Tomaž Bratanič và Oskar Hane.

Các công cụ này cho phép bạn tận dụng tri thức có cấu trúc của CSDL đồ thị kết hợp với tính thích ứng của LLM cho các giải pháp retrieval-augmented generation mạnh mẽ.

</template>
</Parallel>
