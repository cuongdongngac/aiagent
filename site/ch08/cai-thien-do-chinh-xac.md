---
title: "Chapter 8: Advanced Indexing"
description: "Cải thiện độ chính xác RAG ở hai giai đoạn và các hướng đánh chỉ mục nâng cao."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">LangSmith và RetrievalQA</span><span class=\"nav-en\">LangSmith and RetrievalQA</span></span>"
  link: "/ch07/langsmith-retrievalqa"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chiến lược chia nhỏ</span><span class=\"nav-en\">Splitting Strategy</span></span>"
  link: "/ch08/chien-luoc-chia-nho"
---

# <span class="hh-en">Chapter 8: Advanced Indexing</span> <span class="hh-vi">Chương 8: Đánh chỉ mục nâng cao</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Advanced RAG techniques for more effective retrieval
- Selecting the optimal chunk splitting strategy for your use case
- Using multiple embeddings to enhance coarse chunk retrieval
- Expanding granular chunks to add context during retrieval
- Indexing strategies for semi-structured and multi-modal content

</template>
<template #vi>

- Kỹ thuật RAG nâng cao để truy hồi hiệu quả hơn
- Chọn chiến lược chia chunk tối ưu cho use case của bạn
- Dùng đa embedding để tăng cường truy hồi chunk thô
- Mở rộng chunk mịn để thêm context lúc truy hồi
- Chiến lược đánh chỉ mục cho nội dung bán cấu trúc và đa phương thức

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In chapter 7, you learned about the basics of the RAG (Retrieval-Augmented Generation) architecture, a common pattern for building LLM-based applications. To simplify things, I introduced a stripped-down version. While this was useful for learning, using this basic version in a real-world scenario will often produce poor results. You might notice inaccurate answers, even when your content store (usually a vector store) has relevant data. These issues often arise from poorly phrased queries, inefficient text indexing, or ineffective use of metadata attached to text chunks.

In this chapter, I'll show you how to avoid these issues and use advanced methods to improve accuracy. When working with LLM applications using LangChain, most of your time will be spent refining your design to get the best results. This involves selecting advanced RAG techniques, experimenting, and refining prompts. You can call yourself proficient only when you understand and apply these techniques effectively.

Here, we'll cover advanced indexing strategies, including creating multiple embeddings for larger text chunks stored in the vector database. Using this method boosts search precision and provides better context for generating high-quality responses.

</template>
<template #vi>

Ở chương 7, bạn đã học căn bản kiến trúc RAG (Retrieval-Augmented Generation), một mẫu phổ biến để xây ứng dụng LLM. Cho đơn giản, tôi đã giới thiệu một bản rút gọn. Dù hữu ích cho việc học, dùng bản cơ bản này trong thực tế thường cho kết quả kém. Bạn có thể thấy đáp án thiếu chính xác ngay cả khi kho nội dung (thường là vector store) có dữ liệu liên quan. Các vấn đề này thường nảy sinh từ truy vấn diễn đạt kém, đánh chỉ mục text kém hiệu quả, hay dùng metadata gắn với chunk text chưa hiệu quả.

Trong chương này, tôi sẽ chỉ bạn cách tránh các vấn đề đó và dùng phương pháp nâng cao để cải thiện độ chính xác. Khi làm ứng dụng LLM bằng LangChain, phần lớn thời gian của bạn sẽ dành cho mài giũa thiết kế để có kết quả tốt nhất. Việc này gồm chọn kỹ thuật RAG nâng cao, thử nghiệm và mài prompt. Bạn chỉ có thể gọi mình thành thạo khi đã hiểu và áp dụng hiệu quả các kỹ thuật này.

Ở đây ta sẽ bàn các chiến lược đánh chỉ mục nâng cao, gồm cả tạo đa embedding cho các chunk text lớn hơn lưu trong cơ sở dữ liệu vector. Dùng phương pháp này tăng độ chính xác tìm kiếm và cho context tốt hơn để sinh câu trả lời chất lượng cao.

</template>
</Parallel>

## <span class="hh-en">8.1 Improving RAG Accuracy</span> <span class="hh-vi">8.1 Cải thiện độ chính xác RAG</span>

<Parallel>
<template #en>

To improve RAG (Retrieval-Augmented Generation) accuracy, analyze each step in both the content ingestion and Q&A workflows. Each stage may pose specific issues, but it also opens up opportunities for improvement. Let's start with the content ingestion stage.

</template>
<template #vi>

Để cải thiện độ chính xác RAG (Retrieval-Augmented Generation), hãy phân tích từng bước trong cả hai workflow nạp nội dung và Q&A. Mỗi giai đoạn có thể có vấn đề riêng, nhưng cũng mở ra cơ hội cải tiến. Ta hãy bắt đầu với giai đoạn nạp nội dung.

</template>
</Parallel>

### <span class="hh-en">8.1.1 Content Ingestion Stage</span> <span class="hh-vi">8.1.1 Giai đoạn nạp nội dung</span>

<Parallel>
<template #en>

Retrieval accuracy can be improved through an optimized content ingestion process that aligns with the specific features of each content store. Relying only on basic indexing can reduce indexing depth and weaken retrieval performance. <FigRef figs="8.1">Fig. 8.1</FigRef> shows two key areas for improvement in the ingestion stage: refining embedding calculations and optimizing how embeddings are linked to related text chunks in the vector store.

</template>
<template #vi>

Độ chính xác truy hồi có thể cải thiện qua quy trình nạp nội dung tối ưu, ăn khớp với đặc điểm từng kho nội dung. Chỉ dựa vào đánh chỉ mục cơ bản có thể làm giảm chiều sâu đánh chỉ mục và suy yếu hiệu năng truy hồi. <FigRef figs="8.1">Hình 8.1</FigRef> cho thấy hai mảng cải tiến chính ở giai đoạn nạp: mài giũa tính toán embedding và tối ưu cách embedding nối với các chunk text liên quan trong vector store.

</template>
</Parallel>

<figure id="fig-8-1" data-figs="8.1">
  <img src="/figs/ch08/fig-8-1.jpg" alt="Fig. 8.1 Accuracy issues in the ingestion stage" />
  <figcaption><strong>Fig. 8.1</strong> Common accuracy issues in the ingestion stage of a simple RAG architecture are often due to inadequate indexing that only uses basic embeddings for each text chunk. Advanced indexing techniques involve generating multiple embeddings for each chunk, enhancing searchability.<br><strong>Hình 8.1</strong> Các vấn đề chính xác phổ biến ở giai đoạn nạp của kiến trúc RAG đơn giản thường do đánh chỉ mục sơ sài, chỉ dùng embedding cơ bản cho mỗi chunk text. Kỹ thuật đánh chỉ mục nâng cao gồm sinh đa embedding cho mỗi chunk để tăng khả năng tìm kiếm.</figcaption>
</figure>

<Parallel>
<template #en>

Even if a question is clear, retrieval can fail with overly simple indexing strategies. In vector indexing, chunk size and overlap length are crucial: smaller chunks may work well for precise questions but fail with broader queries, while larger chunks may lack detail for specific questions. To address this, you can add additional embeddings based on distinct chunk features, as illustrated in the figure above. This multi-faceted approach helps make each text chunk more adaptable and searchable. We'll explore advanced indexing techniques in this chapter.

</template>
<template #vi>

Ngay cả khi câu hỏi rõ ràng, truy hồi vẫn có thể thất bại với chiến lược đánh chỉ mục quá đơn giản. Trong đánh chỉ mục vector, kích thước chunk và độ dài overlap rất cốt yếu: chunk nhỏ có thể hợp với câu hỏi chính xác nhưng bó tay với truy vấn rộng, còn chunk lớn có thể thiếu chi tiết cho câu hỏi cụ thể. Để xử lý, bạn có thể thêm các embedding bổ sung dựa trên các đặc trưng riêng của chunk như minh họa trong hình trên. Cách tiếp cận đa diện này giúp mỗi chunk text thích ứng và dễ tìm hơn. Ta sẽ khám phá các kỹ thuật đánh chỉ mục nâng cao trong chương này.

</template>
</Parallel>

### <span class="hh-en">8.1.2 Question Answering Stage</span> <span class="hh-vi">8.1.2 Giai đoạn hỏi đáp</span>

<Parallel>
<template #en>

The effectiveness of the question-answering stage depends largely on how accurately the system interprets and processes user queries. Many potential issues, highlighted in <FigRef figs="8.2">Fig. 8.2</FigRef>, can disrupt this process.

</template>
<template #vi>

Hiệu quả của giai đoạn hỏi đáp phụ thuộc lớn vào việc hệ thống diễn giải và xử lý truy vấn người dùng chính xác ra sao. Nhiều vấn đề tiềm ẩn — như nhấn mạnh trong <FigRef figs="8.2">Hình 8.2</FigRef> — có thể phá vỡ quy trình này.

</template>
</Parallel>

<figure id="fig-8-2" data-figs="8.2">
  <img src="/figs/ch08/fig-8-2.jpg" alt="Fig. 8.2 Issues in the Q&A stage and solutions" />
  <figcaption><strong>Fig. 8.2</strong> Common Issues in the Q&A stage of the naive RAG architecture and their solutions: 1) Handle poorly formulated questions with question transformation; 2) Enhance retrieval accuracy by transforming the original user questions into more suitable vector DB search queries; 3) Include relevant data sources by adding structured data content stores, such as relational DBs; 4) Generate DB queries for structured data content stores; 5) Filter out irrelevant context retrieved from the content stores.<br><strong>Hình 8.2</strong> Các vấn đề phổ biến ở giai đoạn Q&A của kiến trúc RAG ngây thơ và giải pháp: 1) Xử lý câu hỏi diễn đạt kém bằng biến đổi câu hỏi; 2) Tăng độ chính xác truy hồi bằng cách biến câu hỏi gốc thành truy vấn tìm kiếm CSDL vector phù hợp hơn; 3) Đưa thêm nguồn dữ liệu liên quan bằng cách thêm kho nội dung dữ liệu có cấu trúc như CSDL quan hệ; 4) Sinh truy vấn CSDL cho kho nội dung dữ liệu có cấu trúc; 5) Lọc bỏ context không liên quan lấy từ các kho nội dung.</figcaption>
</figure>

<Parallel>
<template #en>

Walking through the workflow of the Q&A stage of the RAG architecture, shown in the diagram above, you'll encounter several pitfalls that can lead to suboptimal answers. Each issue has a targeted solution:

- **Poor question formulation:** If a user's question is unclear, the vector store may return weak context, leading to poor results. The LLM struggles when working with unclear queries and subpar context. A fix is to rephrase the question into a clearer, more detailed form before passing it to the retrieval system.
- **Ineffective question for retrieval:** Using the original question for both retrieval and generation can fail, especially when the query is broad or abstract. Broad questions may not pinpoint relevant content, resulting in less accurate context. You can address this by breaking down broad questions into specific sub-questions to retrieve more precise information.
- **Limited data relevance in the content store:** Most RAG systems rely only on vector stores, but adding structured data sources, like relational databases, tables, or graph databases, can improve results. Route queries to the appropriate content store based on the type of data needed to enhance answer accuracy.
- **Limited querying capabilities against structured data:** While vector stores and LLMs excel with natural language, relational and graph databases don't process it directly, creating a barrier to using structured content. Use an LLM to generate structured queries (e.g., SQL) tailored to each data source to overcome this.
- **Irrelevant search results fed to the LLM:** Even with clearer questions and better indexing, irrelevant data can sometimes slip through, adding noise to the answer. Reduce this by applying filtering or post-processing steps to keep only the most relevant results.
- **Insufficient improvement in answer accuracy:** Sometimes fixing individual issues doesn't yield expected improvements. In these cases, boost accuracy by combining multiple techniques—such as advanced indexing, question transformations, and multi-store routing—into an ensemble strategy that maximizes precision.

The table below summarizes these issues and their solutions.

**Table 8.1 Common issues in Naïve RAG architecture and recommended solutions**

| Issue | Solution |
|---|---|
| Retrieval returns the wrong content chunks | Advanced document indexing techniques |
| Poor question formulation | Question transformations |
| Ineffective question for retrieval | Question transformations |
| Limited data relevance in content store | Routing to multiple content stores |
| Limited querying capabilities for structured data | Content store query generation |
| Irrelevant retrieved results fed to LLM | Retrieval post-processing |

This chapter, along with the next two, will dive into each problem and its solution in detail.

</template>
<template #vi>

Đi qua workflow giai đoạn Q&A của kiến trúc RAG trong biểu đồ trên, bạn sẽ gặp vài cạm bẫy có thể dẫn tới đáp án chưa tối ưu. Mỗi vấn đề có một giải pháp nhắm đích:

- **Câu hỏi diễn đạt kém (Poor question formulation):** Nếu câu hỏi người dùng mơ hồ, vector store có thể trả context yếu, dẫn tới kết quả kém. LLM chật vật khi làm việc với truy vấn mơ hồ và context dưới chuẩn. Cách sửa là diễn đạt lại câu hỏi thành dạng rõ ràng, chi tiết hơn trước khi chuyển cho hệ thống truy hồi.
- **Câu hỏi kém hiệu quả cho truy hồi (Ineffective question for retrieval):** Dùng câu hỏi gốc cho cả truy hồi lẫn tạo sinh có thể thất bại, nhất là khi truy vấn rộng hay trừu tượng. Câu hỏi rộng có thể không ghim trúng nội dung liên quan, cho context kém chính xác hơn. Bạn có thể xử lý bằng cách tách câu hỏi rộng thành các câu hỏi con cụ thể để lấy thông tin chính xác hơn.
- **Độ liên quan dữ liệu hạn chế trong kho nội dung (Limited data relevance in the content store):** Hầu hết hệ RAG chỉ dựa vào vector store, nhưng thêm nguồn dữ liệu có cấu trúc như cơ sở dữ liệu quan hệ, bảng hay cơ sở dữ liệu đồ thị có thể cải thiện kết quả. Hãy định tuyến truy vấn tới kho nội dung phù hợp dựa trên loại dữ liệu cần để tăng độ chính xác đáp án.
- **Năng lực truy vấn hạn chế với dữ liệu có cấu trúc (Limited querying capabilities against structured data):** Dù vector store và LLM giỏi ngôn ngữ tự nhiên, cơ sở dữ liệu quan hệ và đồ thị không xử lý nó trực tiếp, tạo rào cản dùng nội dung có cấu trúc. Hãy dùng LLM sinh truy vấn có cấu trúc (ví dụ SQL) vừa vặn từng nguồn dữ liệu để vượt qua.
- **Kết quả tìm kiếm không liên quan đưa cho LLM (Irrelevant search results fed to the LLM):** Ngay cả khi câu hỏi rõ hơn và đánh chỉ mục tốt hơn, dữ liệu không liên quan đôi khi vẫn lọt qua, thêm nhiễu vào đáp án. Hãy giảm bớt bằng cách áp dụng bước lọc hay hậu xử lý để chỉ giữ kết quả liên quan nhất.
- **Cải thiện độ chính xác đáp án chưa đủ (Insufficient improvement in answer accuracy):** Đôi khi sửa từng vấn đề riêng không cho cải thiện như mong đợi. Khi đó hãy tăng độ chính xác bằng cách kết hợp nhiều kỹ thuật — như đánh chỉ mục nâng cao, biến đổi câu hỏi và định tuyến đa kho — thành một chiến lược ensemble (tổ hợp) tối đa hóa độ chính xác.

Bảng dưới đây tóm tắt các vấn đề này cùng giải pháp.

**Bảng 8.1 Các vấn đề phổ biến trong kiến trúc RAG ngây thơ và giải pháp khuyên dùng**

| Vấn đề | Giải pháp |
|---|---|
| Truy hồi trả về chunk nội dung sai | Kỹ thuật đánh chỉ mục tài liệu nâng cao |
| Câu hỏi diễn đạt kém | Biến đổi câu hỏi (Question transformations) |
| Câu hỏi kém hiệu quả cho truy hồi | Biến đổi câu hỏi |
| Độ liên quan dữ liệu hạn chế trong kho nội dung | Định tuyến tới nhiều kho nội dung |
| Năng lực truy vấn hạn chế với dữ liệu có cấu trúc | Sinh truy vấn cho kho nội dung |
| Kết quả lấy về không liên quan đưa cho LLM | Hậu xử lý truy hồi (Retrieval post-processing) |

Chương này cùng hai chương tiếp sẽ lặn vào từng vấn đề và giải pháp của nó chi tiết.

</template>
</Parallel>

## <span class="hh-en">8.2 Advanced Document Indexing</span> <span class="hh-vi">8.2 Đánh chỉ mục tài liệu nâng cao</span>

<Parallel>
<template #en>

For an LLM to generate high-quality answers, the relevance and accuracy of the text chunks retrieved from the vector store (or any document store) are critical. The quality of these chunks depends on several key factors:

- **Splitting Strategy:** The granularity of document chunks impacts retrieval accuracy. Smaller chunks yield more precise results for specific queries but lack broader context. Larger chunks offer richer context but may miss fine details. Choosing the right split size is essential and can be optimized using various techniques. Additional factors—such as chunk overlap and document hierarchy—also play a crucial role in balancing context and relevance.
- **Embedding Strategy:** How you index each chunk is equally important. You can use embeddings, metadata, or a combination. Advanced strategies use multiple indexes—such as child document embeddings, summaries, or hypothetical questions associated with a chunk—to capture both fine-grained details and broader context.
- **Sentence Expansion:** One method to deliver larger chunks without losing detail is to expand smaller chunks by including surrounding sentences during retrieval. This approach provides additional context without sacrificing specificity.
- **Indexing Structured and Semi-Structured Data:** Retrieving structured data (e.g., database tables or multimedia content) using unstructured queries requires specialized techniques. This can include generating embeddings for database rows, images, or even audio files.

This chapter will cover each of these methods in detail, starting with strategies for optimal document splitting.

</template>
<template #vi>

Muốn LLM sinh đáp án chất lượng cao, độ liên quan và chính xác của các chunk text lấy từ vector store (hay bất kỳ kho tài liệu nào) rất cốt yếu. Chất lượng các chunk này phụ thuộc vài yếu tố chính:

- **Chiến lược chia nhỏ (Splitting Strategy):** Độ mịn của chunk tài liệu ảnh hưởng độ chính xác truy hồi. Chunk nhỏ cho kết quả chính xác hơn với truy vấn cụ thể nhưng thiếu context rộng. Chunk lớn cho context phong phú hơn nhưng có thể sót chi tiết mịn. Chọn đúng kích thước chia rất thiết yếu và có thể tối ưu bằng nhiều kỹ thuật. Các yếu tố khác — như overlap chunk và phân cấp tài liệu — cũng đóng vai trò cốt yếu trong cân bằng context và độ liên quan.
- **Chiến lược nhúng (Embedding Strategy):** Cách bạn đánh chỉ mục mỗi chunk cũng quan trọng không kém. Bạn có thể dùng embedding, metadata hay kết hợp. Chiến lược nâng cao dùng đa chỉ mục — như embedding tài liệu con, bản tóm tắt hay câu hỏi giả định gắn với chunk — để nắm cả chi tiết mịn lẫn context rộng.
- **Mở rộng câu (Sentence Expansion):** Một phương pháp đưa chunk lớn hơn mà không mất chi tiết là mở rộng chunk nhỏ bằng cách kèm các câu xung quanh lúc truy hồi. Cách này cho thêm context mà không hy sinh tính cụ thể.
- **Đánh chỉ mục dữ liệu có cấu trúc và bán cấu trúc (Indexing Structured and Semi-Structured Data):** Truy hồi dữ liệu có cấu trúc (ví dụ bảng cơ sở dữ liệu hay nội dung đa phương tiện) bằng truy vấn phi cấu trúc cần kỹ thuật chuyên biệt. Việc này có thể gồm sinh embedding cho hàng cơ sở dữ liệu, ảnh hay cả file âm thanh.

Chương này sẽ bàn kỹ từng phương pháp, bắt đầu với các chiến lược chia tài liệu tối ưu.

</template>
</Parallel>
