---
title: "10.7 Retrieval Post-Processing"
description: "Hậu xử lý truy hồi: ngưỡng điểm, từ khóa, trọng số thời gian và RAG Fusion."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Định tuyến chain</span><span class=\"nav-en\">Chain Routing</span></span>"
  link: "/ch10/dinh-tuyen-chain"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Agent một công cụ</span><span class=\"nav-en\">Single-Tool Agent</span></span>"
  link: "/ch11/agent-mot-cong-cu"
---

# <span class="hh-en">10.7 Retrieval Post-Processing</span> <span class="hh-vi">10.7 Hậu xử lý truy hồi</span>

<Parallel>
<template #en>

After using the techniques discussed so far to improve the effectiveness and accuracy of RAG retrieval, you'll likely have a list of document chunks (or nodes) from the content store. Before passing these to the LLM for answer synthesis, you may want to perform post-processing to filter out less relevant content, ensuring the LLM produces a concise and accurate response, as shown in <FigRef figs="10.7">figure 10.7</FigRef>.

</template>
<template #vi>

Sau khi dùng các kỹ thuật đã bàn để tăng hiệu lực và độ chính xác của truy hồi RAG, bạn sẽ có một danh sách chunk tài liệu (hay node) từ kho nội dung. Trước khi chuyển chúng cho LLM tổng hợp đáp án, bạn có thể muốn hậu xử lý để lọc bỏ nội dung kém liên quan, bảo đảm LLM cho câu trả lời súc tích và chính xác như trong <FigRef figs="10.7">hình 10.7</FigRef>.

</template>
</Parallel>

<figure id="fig-10-7" data-figs="10.7">
  <img src="/figs/ch10/fig-10-7.jpg" alt="Fig. 10.7 Retrieval post-processing" />
  <figcaption><strong>Fig. 10.7</strong> Retrieval Post-processing: Retrieved chunks from the vector store are filtered to remove irrelevant content, ensuring only high-quality chunks are sent to the LLM for answering the user's question.<br><strong>Hình 10.7</strong> Hậu xử lý truy hồi: các chunk lấy từ vector store được lọc để bỏ nội dung không liên quan, bảo đảm chỉ chunk chất lượng cao được gửi cho LLM để trả lời câu hỏi người dùng.</figcaption>
</figure>

<Parallel>
<template #en>

In the following sections, I'll introduce some key post-processing techniques.

</template>
<template #vi>

Trong các mục sau, tôi sẽ giới thiệu vài kỹ thuật hậu xử lý chính.

</template>
</Parallel>

## <span class="hh-en">10.7.1 Similarity Postprocessor</span> <span class="hh-vi">10.7.1 Bộ hậu xử lý tương đồng</span>

<Parallel>
<template #en>

A straightforward way to reduce the number of chunks returned by a similarity retriever (often a vector-based retriever using semantic distance) is to apply a cutoff to similarity scores. Chunks below a specific similarity score, or above a certain distance, are discarded.

In LangChain, you can set this similarity threshold before executing the search by instantiating a "score threshold" similarity retriever from the vector store. Set the search_type to "similarity_score_threshold" and specify the threshold in search_kwargs:

</template>
<template #vi>

Một cách thẳng thừng để giảm số chunk mà retriever tương đồng trả về (thường là retriever vector dùng khoảng cách ngữ nghĩa) là áp ngưỡng cắt cho điểm tương đồng. Các chunk dưới một điểm tương đồng cụ thể hay trên một khoảng cách nhất định sẽ bị loại.

Trong LangChain, bạn có thể đặt ngưỡng tương đồng này trước khi chạy tìm kiếm bằng cách khởi tạo một retriever tương đồng "ngưỡng điểm" từ vector store. Hãy đặt search_type là "similarity_score_threshold" và chỉ định ngưỡng trong search_kwargs:

</template>
</Parallel>

```python
score_threshold_similartity_retriever = vector_store.as_retriever(
    search_type="similarity_score_threshold", search_kwargs={"score_threshold": 0.8}
)
```

<Parallel>
<template #en>

After instantiating this retriever, you can execute the search with its `get_relevant_documents()` method:

</template>
<template #vi>

Sau khi khởi tạo retriever này, bạn có thể chạy tìm kiếm bằng phương thức `get_relevant_documents()` của nó:

</template>
</Parallel>

```python
doc_chunks = score_threshold_similartity_retriever.get_relevant_documents("What are the best beaches in Cornwall?")
```

<Parallel>
<template #en>

This retrieves only documents with similarity scores above the specified threshold, ensuring that only highly relevant content is passed to the LLM.

</template>
<template #vi>

Việc này chỉ lấy các tài liệu có điểm tương đồng trên ngưỡng chỉ định, bảo đảm chỉ nội dung rất liên quan được chuyển cho LLM.

</template>
</Parallel>

## <span class="hh-en">10.7.2 Keyword Postprocessors</span> <span class="hh-vi">10.7.2 Bộ hậu xử lý từ khóa</span>

<Parallel>
<template #en>

Another post-processing approach is to filter retrieved document chunks by keywords. This allows you to include or exclude chunks based on the presence of specific terms.

While LangChain does not provide a built-in keyword post-processor, you can implement one in Python as follows (for demonstration purposes):

</template>
<template #vi>

Một cách hậu xử lý khác là lọc các chunk lấy về theo từ khóa. Việc này cho phép bạn gồm hay loại chunk dựa trên sự hiện diện của các từ cụ thể.

Dù LangChain không có sẵn bộ hậu xử lý từ khóa, bạn có thể tự triển khai một cái bằng Python như sau (để minh họa):

</template>
</Parallel>

```python
selected_chunks = [c for c in chunks
    if set(c.split()).intersection(required_keywords)
    and not set(c.split()).intersection(excluded_keywords)]
```

<Parallel>
<template #en>

This code filters chunks to include only those containing required_keywords and excludes any that contain excluded_keywords.

</template>
<template #vi>

Code này lọc chunk để chỉ giữ những chunk chứa required_keywords và loại bất kỳ chunk nào chứa excluded_keywords.

</template>
</Parallel>

## <span class="hh-en">10.7.3 Time Weighting</span> <span class="hh-vi">10.7.3 Trọng số thời gian</span>

<Parallel>
<template #en>

You might also want to prioritize chunks based on how recently they were accessed. To do this, include a last_accessed_at timestamp in each chunk's metadata and update it with each access:

</template>
<template #vi>

Bạn cũng có thể muốn ưu tiên chunk dựa trên mức độ mới truy cập. Để làm vậy, hãy kèm một timestamp last_accessed_at trong metadata mỗi chunk và cập nhật nó mỗi lần truy cập:

</template>
</Parallel>

```python
[Document(page_content='this is some content of a chunk', metadata={'last_accessed_at': datetime.datetime.now().timestamp()})]
```

<Parallel>
<template #en>

Once timestamps are in place, you can use a TimeWeightedVectorStoreRetriever, which applies a time decay factor to rank chunks by both similarity score and recency:

</template>
<template #vi>

Khi đã có timestamp, bạn có thể dùng TimeWeightedVectorStoreRetriever vốn áp một hệ số phân rã thời gian để xếp chunk theo cả điểm tương đồng lẫn độ mới:

</template>
</Parallel>

```python
retriever = TimeWeightedVectorStoreRetriever(
    vectorstore=vectorstore,
    decay_rate=1e-10, k=3
)
```

<Parallel>
<template #en>

The TimeWeightedVectorStoreRetriever adjusts similarity scores based on recency:

</template>
<template #vi>

TimeWeightedVectorStoreRetriever điều chỉnh điểm tương đồng dựa trên độ mới:

</template>
</Parallel>

```python
adjusted_similarity_score = similarity_score + (1.0 - decay_rate) ^ hours_passed
```

<Parallel>
<template #en>

This adjusted score allows recent, relevant content to rank higher, ensuring more timely responses. Next, we'll discuss one of the most essential post-processing techniques.

</template>
<template #vi>

Điểm điều chỉnh này cho phép nội dung mới, liên quan xếp cao hơn, bảo đảm câu trả lời kịp thời hơn. Tiếp theo, ta sẽ bàn một trong các kỹ thuật hậu xử lý thiết yếu nhất.

</template>
</Parallel>

## <span class="hh-en">10.7.4 RAG Fusion (Reciprocal Rank Fusion)</span> <span class="hh-vi">10.7.4 RAG Fusion (hợp nhất hạng đảo)</span>

<Parallel>
<template #en>

In the previous chapter, we discussed "multiple query generation," where multiple queries are generated from a user's question, and a subset of relevant results is selected from the combined results across all queries. Using LangChain's MultiQueryRetriever, we automated this process to select the most relevant answers. However, if you want finer control over result ranking, consider an approach called Reciprocal Rank Fusion (RRF).

RRF or Reciprocal Rank Fusion, detailed by Cormack, Clarke, and Buttcher in their paper "Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods" (`https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf`), reranks retrieved documents based on a specific scoring formula:

</template>
<template #vi>

Ở chương trước, ta đã bàn "sinh đa truy vấn", trong đó nhiều truy vấn được sinh từ câu hỏi người dùng và một tập con kết quả liên quan được chọn từ kết quả gộp của mọi truy vấn. Dùng MultiQueryRetriever của LangChain, ta đã tự động hóa quy trình này để chọn các đáp án liên quan nhất. Tuy nhiên, nếu bạn muốn kiểm soát mịn hơn việc xếp hạng kết quả, hãy cân nhắc một cách gọi là Reciprocal Rank Fusion (RRF).

RRF hay Reciprocal Rank Fusion — trình bày chi tiết bởi Cormack, Clarke và Buttcher trong bài báo "Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods" (`https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf`) — xếp hạng lại các tài liệu lấy về dựa trên một công thức chấm điểm cụ thể:

</template>
</Parallel>

```text
rrfscore = 1 / (rank + k)
```

<Parallel>
<template #en>

where:

- **rank:** the document's current rank based on similarity or relevance.
- **k:** a smoothing constant to control the weight of existing ranks.

As each document is processed, its RRF score accumulates across all generated queries. Once all scores are calculated, documents are reranked by their cumulative RRF scores, and the top-ranked results are sent to the LLM for answer synthesis.

You can get a visual idea of how the overall process work by following through <FigRef figs="10.8">figure 10.8</FigRef>.

</template>
<template #vi>

trong đó:

- **rank:** hạng hiện tại của tài liệu dựa trên tương đồng hay liên quan.
- **k:** hằng số làm mịn để kiểm soát trọng số của các hạng hiện có.

Khi mỗi tài liệu được xử lý, điểm RRF của nó tích lũy qua mọi truy vấn đã sinh. Khi mọi điểm đã tính xong, các tài liệu được xếp lại theo tổng điểm RRF, và các kết quả hạng đầu được gửi cho LLM tổng hợp đáp án.

Bạn có thể hình dung trực quan toàn bộ quy trình chạy ra sao qua <FigRef figs="10.8">hình 10.8</FigRef>.

</template>
</Parallel>

<figure id="fig-10-8" data-figs="10.8">
  <img src="/figs/ch10/fig-10-8.jpg" alt="Fig. 10.8 Reciprocal Rank Fusion workflow" />
  <figcaption><strong>Fig. 10.8</strong> Reciprocal Rank Fusion Workflow: Multiple queries are generated from the initial user question. Each query retrieves a set of results, such as from a vector store. All results are then reranked using RRF scores, with only the top results sent to the LLM for final answer synthesis.<br><strong>Hình 10.8</strong> Workflow Reciprocal Rank Fusion: nhiều truy vấn được sinh từ câu hỏi ban đầu. Mỗi truy vấn lấy một tập kết quả, ví dụ từ vector store. Mọi kết quả sau đó được xếp lại bằng điểm RRF, chỉ các kết quả đầu được gửi cho LLM tổng hợp đáp án cuối.</figcaption>
</figure>

<Parallel>
<template #en>

At a high level, implementing RAG fusion involves generating multiple queries, as shown in chapter 9, and ranking the results with the RRF algorithm. This retrieval workflow can then be embedded within a larger RAG chain, as demonstrated in previous examples.

</template>
<template #vi>

Ở mức cao, triển khai RAG fusion gồm sinh đa truy vấn như ở chương 9 và xếp hạng kết quả bằng thuật toán RRF. Workflow truy hồi này sau đó có thể nhúng trong một chain RAG lớn hơn như đã minh họa ở các ví dụ trước.

</template>
</Parallel>

### <span class="hh-en">Generating Multiple Queries</span> <span class="hh-vi">Sinh đa truy vấn</span>

<Parallel>
<template #en>

You can generate multiple queries from an initial question using a chain, as shown in Chapter 8. For convenience, the setup is repeated here in Listing 10.14.

**Listing 10.14 Multi-Query Generation**

</template>
<template #vi>

Bạn có thể sinh đa truy vấn từ một câu hỏi ban đầu bằng một chain như ở chương 8. Cho tiện, cách dựng được lặp lại ở đây trong liệt kê 10.14.

**Liệt kê 10.14 Sinh đa truy vấn**

</template>
</Parallel>

```python
from langchain_core.prompts import ChatPromptTemplate

from typing import List
from langchain_core.output_parsers import BaseOutputParser
from pydantic import BaseModel, Field

multi_query_gen_prompt_template = """
You are an AI language model assistant. Your task is to generate five
different versions of the given user question to retrieve relevant documents from a vector
database. By generating multiple perspectives on the user question, your goal is to help
the user overcome some of the limitations of the distance-based similarity search.
Provide these alternative questions separated by newlines.
Original question: {question}
"""

multi_query_gen_prompt = ChatPromptTemplate.from_template(multi_query_gen_prompt_template)

class LineListOutputParser(BaseOutputParser[List[str]]):
    """Parse out a question from each output line."""

    def parse(self, text: str) -> List[str]:
        lines = text.strip().split("\n")
        return list(filter(None, lines))

questions_parser = LineListOutputParser()

llm = ChatOpenAI(model="gpt-4o", openai_api_key=OPENAI_API_KEY)

multi_query_gen_chain = multi_query_gen_prompt | llm | questions_parser
```

<Parallel>
<template #en>

With this setup, you can now generate multiple alternative queries from a single question, helping to capture varied perspectives and nuances that improve document retrieval accuracy.

::: info Note
I've chosen to use gpt-4o instead of gpt-4o-mini, as it is more likely to produce higher-quality queries and generate more accurate, well-synthesized responses
:::

Now that multiple queries can be generated, the next step is to implement a ranking mechanism to sort and prioritize the retrieved results.

</template>
<template #vi>

Với cách dựng này, giờ bạn có thể sinh nhiều truy vấn thay thế từ một câu hỏi, giúp nắm các góc nhìn và sắc thái đa dạng để tăng độ chính xác truy hồi tài liệu.

::: info Lưu ý
Tôi chọn dùng gpt-4o thay vì gpt-4o-mini vì nó dễ cho truy vấn chất lượng cao hơn và sinh câu trả lời chính xác, tổng hợp tốt hơn
:::

Giờ đã sinh được đa truy vấn, bước tiếp là triển khai một cơ chế xếp hạng để sắp và ưu tiên các kết quả lấy về.

</template>
</Parallel>

### <span class="hh-en">Reciprocal Rank Fusion Algorithm</span> <span class="hh-vi">Thuật toán hợp nhất hạng đảo</span>

<Parallel>
<template #en>

The core of this workflow is the Reciprocal Rank Fusion (RRF) algorithm, which assigns scores to documents retrieved by multiple queries. Using the RRF formula, each document is scored based on its rank, then reranked by total RRF score. See Listing 10.15 for implementation details.

**Listing 10.15 Reciprocal Rank Fusion (RRF) Algorithm**

</template>
<template #vi>

Lõi của workflow này là thuật toán Reciprocal Rank Fusion (RRF) vốn chấm điểm các tài liệu lấy bởi đa truy vấn. Dùng công thức RRF, mỗi tài liệu được chấm theo hạng rồi xếp lại theo tổng điểm RRF. Hãy xem liệt kê 10.15 để biết chi tiết triển khai.

**Liệt kê 10.15 Thuật toán Reciprocal Rank Fusion (RRF)**

</template>
</Parallel>

```python
def reciprocal_rank_fusion(results_groups: list[list], k=60):  # A
    """Reciprocal_rank_fusion that takes multiple groups of ranked documents
    and an optional parameter k used in the Reciprocal Rank Fusion (RRF) formula."""

    indexed_results = {}  # B

    for group_id, results_group in enumerate(results_groups):  # C
        for local_rank, doc in enumerate(results_group):
            indexed_results[(group_id, local_rank)] = doc

    fused_scores = {}  # D

    for key, doc in indexed_results.items():  # E
        group_id, local_rank = key

        if key not in fused_scores:
            fused_scores[key] = 0  # F

        doc_current_score = fused_scores[key]
        fused_scores[key] += 1 / (local_rank + k)  # G

    reranked_results = [  # H
        (indexed_results[key], score)
        for key, score in sorted(fused_scores.items(), key=lambda x: x[1], reverse=True)
    ]

    return reranked_results
```

<Parallel>
<template #en>

With the RRF algorithm in place, let's create a RAG Fusion retrieval chain, as shown below:

</template>
<template #vi>

Khi đã có thuật toán RRF, ta hãy tạo một chain truy hồi RAG Fusion như dưới đây:

</template>
</Parallel>

```python
retriever = uk_with_metadata_collection.as_retriever(search_kwargs={'k':3})
top_three_results = RunnableLambda(lambda x: x[0:3])  # A

rag_fusion_retrieval_chain = multi_query_gen_chain | retriever.map() | reciprocal_rank_fusion | top_three_results  # B

docs = rag_fusion_retrieval_chain.invoke({"question": question})  # C
len(docs)
```

<Parallel>
<template #en>

The final step is to integrate this RAG Fusion retrieval chain into a larger RAG chain for end-to-end question routing, retrieval, and answer synthesis.

</template>
<template #vi>

Bước cuối là tích hợp chain truy hồi RAG Fusion này vào một chain RAG lớn hơn cho định tuyến câu hỏi, truy hồi và tổng hợp đáp án đầu-cuối.

</template>
</Parallel>

### <span class="hh-en">Incorporating RAG Fusion into the RAG Chain</span> <span class="hh-vi">Đưa RAG Fusion vào chain RAG</span>

<Parallel>
<template #en>

As we've seen before, integrating a retrieval chain into a broader RAG chain is straightforward. For completeness, Listing 10.16 shows how to incorporate the RAG Fusion retrieval chain within a RAG chain.

**Listing 10.16 Integrating the RAG Fusion Retrieval Chain into a RAG Chain**

</template>
<template #vi>

Như ta đã thấy, tích hợp một chain truy hồi vào chain RAG rộng hơn khá thẳng thừng. Cho đầy đủ, liệt kê 10.16 cho thấy cách đưa chain truy hồi RAG Fusion vào trong một chain RAG.

**Liệt kê 10.16 Tích hợp chain truy hồi RAG Fusion vào chain RAG**

</template>
</Parallel>

```python
rag_prompt_template = """
Given a question and some context, answer the question.
If you do not know the answer, just say I do not know.

Context: {context}
Question: {question}
"""

rag_prompt = ChatPromptTemplate.from_template(rag_prompt_template)

rag_chain = (
    {
        "context": {"question": RunnablePassthrough()} | rag_fusion_retrieval_chain,  # A
        "question": RunnablePassthrough(),  # B
    }
    | rag_prompt
    | llm
    | StrOutputParser()
)
```

<Parallel>
<template #en>

Now, let's test the complete RAG chain with an example question:

</template>
<template #vi>

Giờ ta hãy thử chain RAG hoàn chỉnh với một câu hỏi ví dụ:

</template>
</Parallel>

```python
user_question = "Can you give me some tips for a trip to Brighton?"

answer = rag_chain.invoke(user_question)
print(answer)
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
Here are some tips for a trip to Brighton:

1. **Visit During Festivals**: If you can, plan your visit in May when the B[...]

2. **Enjoy the Beach**: Brighton boasts a beautiful stretch of shingle beach[...]

3. **Explore Local Culture**: Brighton has a vibrant cultural scene with man[...]

4. **Transportation**: Brighton is well-connected by train, making it easy t[...]

5. **Seasonal Work Opportunities**: If you're looking for temporary work whi[...]

6. **Plan for All Budgets**: Whether you're looking for budget options or wi[...]

7. **Stay Safe**: Like any city, it's important to stay aware of your surrou[...]

8. **Local Council Resources**: Check out the Brighton and Hove City Council[...]

Enjoy your trip!
```

<Parallel>
<template #en>

Congratulations! You've completed a comprehensive guide to advanced RAG techniques, making you well-equipped to tackle complex RAG tasks.

</template>
<template #vi>

Chúc mừng! Bạn đã hoàn thành một hướng dẫn toàn diện về các kỹ thuật RAG nâng cao, giúp bạn đủ sức đương đầu các tác vụ RAG phức tạp.

</template>
</Parallel>

## <span class="hh-en">10.8 Summary</span> <span class="hh-vi">10.8 Tổng kết</span>

<Parallel compact>
<template #en>

- Use structured data from SQL and document databases to enhance LLM responses, complementing unstructured data in vector stores.
- Structured queries are often required for these databases, and LLMs can generate them from natural language inputs.
- Vector stores support dense searches with embeddings and sparse searches using keyword-based indexing.
- Keywords for sparse searches can be added via metadata, extracted with algorithms like TF-IDF, or generated by the LLM.
- LLMs can also generate metadata queries directly from user questions.
- Many LLMs can translate user questions into SQL queries, enabling direct access to relational databases.
- SQL-based retrievals rely on exact matching, but semantic SQL expands searches to find approximate matches aligned with user intent.
- Graph databases represent data as nodes and relationships, making them ideal for complex, interconnected information.
- Graph databases excel in LLM use cases requiring advanced reasoning and relationship understanding, as they can be used to create knowledge graphs with the help of LLMs or answer questions based on knowledge graphs through KG-RAG.
- Content for LLM applications often spans vector stores, relational databases, document stores, and knowledge graphs.
- Routing chains ensure queries are directed to the appropriate storage type for optimized retrieval.
- Reciprocal Rank Fusion (RRF) improves query relevance by reranking documents from multiple queries using cumulative scores.
- RRF enhances answer quality by feeding the most relevant results to the LLM for synthesis.

</template>
<template #vi>

- Hãy dùng dữ liệu có cấu trúc từ CSDL SQL và CSDL tài liệu để tăng cường câu trả lời LLM, bổ sung cho dữ liệu phi cấu trúc trong vector store.
- Các CSDL này thường đòi hỏi truy vấn có cấu trúc, và LLM có thể sinh chúng từ input ngôn ngữ tự nhiên.
- Vector store hỗ trợ tìm kiếm đặc bằng embedding và tìm kiếm thưa bằng đánh chỉ mục từ khóa.
- Từ khóa cho tìm kiếm thưa có thể thêm qua metadata, trích bằng thuật toán như TF-IDF hay do LLM sinh.
- LLM cũng có thể sinh truy vấn metadata trực tiếp từ câu hỏi người dùng.
- Nhiều LLM có thể dịch câu hỏi thành truy vấn SQL, cho phép truy cập trực tiếp CSDL quan hệ.
- Truy hồi SQL dựa trên khớp chính xác, nhưng SQL ngữ nghĩa mở rộng tìm kiếm để tìm các khớp gần đúng thẳng hàng với ý người dùng.
- CSDL đồ thị biểu diễn dữ liệu dạng node và quan hệ, nên lý tưởng cho thông tin phức tạp, liên kết nhau.
- CSDL đồ thị xuất sắc trong các use case LLM cần suy luận và hiểu quan hệ nâng cao, vì chúng có thể dùng để tạo đồ thị tri thức với sự giúp của LLM hay trả lời câu hỏi dựa trên đồ thị tri thức qua KG-RAG.
- Nội dung cho ứng dụng LLM thường trải khắp vector store, CSDL quan hệ, kho tài liệu và đồ thị tri thức.
- Chain định tuyến bảo đảm truy vấn được đưa tới đúng loại lưu trữ để truy hồi tối ưu.
- Reciprocal Rank Fusion (RRF) tăng độ liên quan truy vấn bằng cách xếp lại tài liệu từ đa truy vấn theo điểm tích lũy.
- RRF nâng chất lượng đáp án bằng cách đưa các kết quả liên quan nhất cho LLM tổng hợp.

</template>
</Parallel>
