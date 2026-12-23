---
title: "9.4 Hypothetical Document Embeddings (HyDE)"
description: "HyDE, phân rã đơn bước và đa bước, và tổng kết chương."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đa truy vấn và Step-Back</span><span class=\"nav-en\">Multi-Query and Step-Back</span></span>"
  link: "/ch09/da-truy-van-step-back"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Truy vấn CSDL và Self-Query</span><span class=\"nav-en\">Database Queries and Self-Querying</span></span>"
  link: "/ch10/truy-van-csdl"
---

# <span class="hh-en">9.4 Hypothetical Document Embeddings (HyDE)</span> <span class="hh-vi">9.4 Nhúng tài liệu giả định (HyDE)</span>

<Parallel>
<template #en>

As discussed in section 7.2.2, embedding hypothetical questions can enhance RAG retrieval by indexing document chunks with additional embeddings that represent questions answerable by the content in each chunk. This approach makes embeddings of these hypothetical questions more semantically similar to the user's question than embeddings of the raw chunk text alone.

A similar effect can be achieved with Hypothetical Document Embeddings (HyDE), a technique that keeps the original chunk embeddings unchanged while generating hypothetical documents based on the user's question, as shown in <FigRef figs="9.5">figure 9.5</FigRef>.

</template>
<template #vi>

Như đã bàn ở mục 7.2.2, nhúng câu hỏi giả định có thể tăng cường truy hồi RAG bằng cách đánh chỉ mục chunk tài liệu với các embedding bổ sung biểu diễn các câu hỏi mà nội dung mỗi chunk trả lời được. Cách này khiến embedding của các câu hỏi giả định tương đồng ngữ nghĩa với câu hỏi người dùng hơn embedding của riêng text chunk thô.

Hiệu ứng tương tự có thể đạt bằng Nhúng tài liệu giả định (Hypothetical Document Embeddings, HyDE), một kỹ thuật giữ nguyên embedding chunk gốc mà sinh tài liệu giả định dựa trên câu hỏi người dùng như trong <FigRef figs="9.5">hình 9.5</FigRef>.

</template>
</Parallel>

<figure id="fig-9-5" data-figs="9.5">
  <img src="/figs/ch09/fig-9-5.jpg" alt="Fig. 9.5 Hypothetical Document Embeddings" />
  <figcaption><strong>Fig. 9.5</strong> Hypothetical Document Embeddings (HyDE): In this approach, the LLM generates hypothetical documents that would answer the user's question. Rather than querying the document store with the user's original question, these generated documents are used. Because these hypothetical documents are semantically closer to the document chunk text, they improve the relevance of retrieved content.<br><strong>Hình 9.5</strong> Nhúng tài liệu giả định (HyDE): trong cách này, LLM sinh các tài liệu giả định có thể trả lời câu hỏi người dùng. Thay vì truy vấn kho tài liệu bằng câu hỏi gốc, các tài liệu sinh ra này được dùng. Vì chúng gần ngữ nghĩa với text chunk tài liệu hơn, chúng cải thiện độ liên quan của nội dung lấy về.</figcaption>
</figure>

<Parallel>
<template #en>

As shown in the sequence diagram in Figure 9.5, the generated hypothetical documents are used to retrieve relevant content, aiming to increase the semantic similarity between the user's question and the document chunk embeddings. This technique was introduced by Luyu Gao et al. in their paper, "Precise Zero-Shot Dense Retrieval without Relevance Labels" (`https://arxiv.org/pdf/2212.10496v1.pdf`). Now, let's proceed to implement this workflow.

Let's move on to implementing this workflow.

</template>
<template #vi>

Như biểu đồ tuần tự trong hình 9.5 cho thấy, các tài liệu giả định sinh ra được dùng để lấy nội dung liên quan, nhằm tăng độ tương đồng ngữ nghĩa giữa câu hỏi người dùng và embedding chunk tài liệu. Kỹ thuật này do Luyu Gao và cộng sự giới thiệu trong bài báo "Precise Zero-Shot Dense Retrieval without Relevance Labels" (`https://arxiv.org/pdf/2212.10496v1.pdf`). Giờ ta hãy triển khai workflow này.

Ta hãy chuyển sang triển khai workflow này.

</template>
</Parallel>

## <span class="hh-en">9.4.1 Generating a Hypothetical Document for the User Question</span> <span class="hh-vi">9.4.1 Sinh tài liệu giả định cho câu hỏi người dùng</span>

<Parallel>
<template #en>

Implementing HyDE follows a familiar pattern: you design a chain to generate a hypothetical document that could answer the user's question, and then use this generated document as input for retrieval within a larger RAG workflow.

First, set up the prompt:

</template>
<template #vi>

Triển khai HyDE theo một khuôn mẫu quen thuộc: bạn thiết kế một chain để sinh tài liệu giả định có thể trả lời câu hỏi người dùng, rồi dùng tài liệu này làm đầu vào cho truy hồi trong một workflow RAG lớn hơn.

Trước tiên, hãy dựng prompt:

</template>
</Parallel>

```python
llm = ChatOpenAI(model="gpt-4o-mini", openai_api_key=OPENAI_API_KEY)

hyde_prompt_template = """
Write one sentence that could answer the provided question. Do not add anything else.
Question: {question}
Sentence:
"""

hyde_prompt = ChatPromptTemplate.from_template(hyde_prompt_template)
```

<Parallel>
<template #en>

Next, build the HyDE chain:

</template>
<template #vi>

Tiếp theo, hãy dựng chain HyDE:

</template>
</Parallel>

```python
hyde_chain = hyde_prompt | llm | StrOutputParser()
```

<Parallel>
<template #en>

Test it with a sample question:

</template>
<template #vi>

Hãy thử nó với một câu hỏi mẫu:

</template>
</Parallel>

```python
user_question = "What are the best beaches in Cornwall?"

hypotetical_document = hyde_chain.invoke(user_question)
```

<Parallel>
<template #en>

When you print `hypothetical_document`, you should see output like:

</template>
<template #vi>

Khi bạn in `hypothetical_document`, bạn sẽ thấy kết quả đại loại như:

</template>
</Parallel>

```text
Some of the best beaches in Cornwall include Fistral Beach, Porthcurno Beach, […]
```

<Parallel>
<template #en>

This generated hypothetical document can then be used in the RAG chain to retrieve relevant content, improving the alignment between the user's question and the document chunks in the vector store. Let's look at integrating this step into the broader RAG workflow next.

</template>
<template #vi>

Tài liệu giả định sinh ra này sau đó có thể dùng trong chain RAG để lấy nội dung liên quan, giúp thẳng hàng câu hỏi người dùng với các chunk tài liệu trong vector store tốt hơn. Tiếp theo ta hãy xem tích hợp bước này vào workflow RAG rộng hơn.

</template>
</Parallel>

## <span class="hh-en">9.4.2 Integrating the HyDE Chain into the RAG Chain</span> <span class="hh-vi">9.4.2 Tích hợp chain HyDE vào chain RAG</span>

<Parallel>
<template #en>

You can incorporate the HyDE chain into a RAG workflow, as shown in Listing 9.4.

**Listing 9.4 Integrating a HyDE Chain within a RAG Workflow**

</template>
<template #vi>

Bạn có thể đưa chain HyDE vào workflow RAG như trong liệt kê 9.4.

**Liệt kê 9.4 Tích hợp chain HyDE trong workflow RAG**

</template>
</Parallel>

```python
retriever = uk_granular_collection.as_retriever()

rag_prompt_template = """
Given a question and some context, answer the question.
Only use the provided context to answer the question.
If you do not know the answer, just say I do not know.

Context: {context}
Question: {question}
"""

rag_prompt = ChatPromptTemplate.from_template(rag_prompt_template)

hyde_rag_chain = (
    {
        "context": {"question": RunnablePassthrough()} | hyde_chain | retriever,  # A
        "question": RunnablePassthrough(),  # B
    }
    | rag_prompt
    | llm
    | StrOutputParser()
)
```

<Parallel>
<template #en>

Now, try the complete RAG chain:

</template>
<template #vi>

Giờ hãy thử toàn bộ chain RAG:

</template>
</Parallel>

```python
user_question = "What are the best beaches in Cornwall?"

answer = hyde_rag_chain.invoke(user_question)
print(answer)
```

<Parallel>
<template #en>

You should see a synthesized answer similar to this:

</template>
<template #vi>

Bạn sẽ thấy đáp án tổng hợp đại loại như sau:

</template>
</Parallel>

```text
The best beaches in Cornwall mentioned in the context include Bude, Polzeath, […]
```

<Parallel>
<template #en>

This concludes the integration of HyDE into the RAG chain, enhancing the retrieval process by using a hypothetical document. Before moving on, I'll briefly revisit the multi-query generation technique we discussed earlier to refine the retrieval focus.

</template>
<template #vi>

Vậy là xong tích hợp HyDE vào chain RAG, giúp tăng cường quy trình truy hồi bằng tài liệu giả định. Trước khi tiếp, tôi sẽ ghé lại kỹ thuật sinh đa truy vấn đã bàn để mài sắc trọng tâm truy hồi.

</template>
</Parallel>

## <span class="hh-en">9.5 Single-Step and Multi-Step Decomposition</span> <span class="hh-vi">9.5 Phân rã một bước và nhiều bước</span>

<Parallel>
<template #en>

In the "multiple questions" or "sub-questions" method covered in section 9.2, the original user question contained several implicit questions. For that case, we instructed the LLM to generate a set of explicit, independent questions, each of which could be executed separately (or in parallel) on the vector store. This approach, called "single-step decomposition," is effective when the questions are independent, and the original "complex question" can be split into simple, single-step questions.

However, if the original question includes several interdependent questions, a different approach is required. For example, if your data store contains tourist information, consider the question: "What is the average August temperature at the most popular sandy beach in Cornwall?" This question requires a sequence of dependent queries, where each answer informs the next question.

In this case, you could instruct the LLM to generate a strategic plan for breaking down the question into a sequence of interdependent queries. Each query would contain a parameter, filled with information from the previous answer. Once the LLM returns this sequence of parameterized questions, you can execute them step-by-step, storing each answer and feeding it into the subsequent query. This process continues until you reach the final answer, as shown in <FigRef figs="9.6">figure 9.6</FigRef>.

</template>
<template #vi>

Trong phương pháp "đa câu hỏi" hay "câu hỏi con" ở mục 9.2, câu hỏi gốc chứa nhiều câu hỏi ngầm. Khi đó ta hướng dẫn LLM sinh một tập câu hỏi tường minh, độc lập để chạy riêng (hay song song) từng cái trên vector store. Cách này gọi là "phân rã đơn bước" (single-step decomposition), hiệu quả khi các câu hỏi độc lập và "câu hỏi phức tạp" gốc có thể tách thành các câu hỏi đơn giản, đơn bước.

Tuy nhiên, nếu câu hỏi gốc gồm nhiều câu hỏi phụ thuộc lẫn nhau, cần một cách khác. Ví dụ, nếu kho dữ liệu của bạn chứa thông tin du lịch, hãy xét câu hỏi: "Nhiệt độ trung bình tháng Tám ở bãi cát phổ biến nhất Cornwall là bao nhiêu?" Câu hỏi này đòi hỏi một chuỗi truy vấn phụ thuộc, trong đó mỗi đáp án định hình câu hỏi tiếp theo.

Khi đó, bạn có thể hướng dẫn LLM sinh một kế hoạch chiến lược để tách câu hỏi thành chuỗi truy vấn phụ thuộc lẫn nhau. Mỗi truy vấn sẽ chứa một tham số điền bằng thông tin từ đáp án trước. Khi LLM trả về chuỗi câu hỏi tham số hóa này, bạn có thể chạy từng bước, lưu mỗi đáp án và đưa vào truy vấn tiếp theo. Quy trình tiếp tục tới khi có đáp án cuối như trong <FigRef figs="9.6">hình 9.6</FigRef>.

</template>
</Parallel>

<figure id="fig-9-6" data-figs="9.6">
  <img src="/figs/ch09/fig-9-6.jpg" alt="Fig. 9.6 Multi-step decomposition workflow" />
  <figcaption><strong>Fig. 9.6</strong> Multi-Step Decomposition Workflow: In this workflow, the original complex question is sent to the LLM, which generates a sequence of parameterized questions. Each question is then executed on the vector store, using answers from previous steps as parameters. Once all questions are answered, the LLM synthesizes a final response based on the collected information.<br><strong>Hình 9.6</strong> Workflow phân rã đa bước: trong workflow này, câu hỏi phức tạp gốc được gửi cho LLM để sinh một chuỗi câu hỏi tham số hóa. Mỗi câu hỏi sau đó chạy trên vector store, dùng đáp án các bước trước làm tham số. Khi mọi câu hỏi có đáp án, LLM tổng hợp câu trả lời cuối dựa trên thông tin thu thập.</figcaption>
</figure>

<Parallel>
<template #en>

In the workflow illustrated in the sequence diagram, the original complex question is sent to the LLM, which breaks it down into a series of parameterized questions. Each question is executed on the vector store, using previous answers as parameters. After all questions are answered, the LLM combines the collected information to generate a final response.

To prompt the LLM to generate this question sequence, use a template like this:

</template>
<template #vi>

Trong workflow minh họa ở biểu đồ tuần tự, câu hỏi phức tạp gốc được gửi cho LLM để tách thành một loạt câu hỏi tham số hóa. Mỗi câu hỏi chạy trên vector store, dùng các đáp án trước làm tham số. Sau khi mọi câu hỏi có đáp án, LLM kết hợp thông tin thu thập để sinh câu trả lời cuối.

Để nhắc LLM sinh chuỗi câu hỏi này, hãy dùng một mẫu như sau:

</template>
</Parallel>

```text
Break down the following question into multiple dependent steps that I can execute step by step.
For each step, include the question and the corresponding parameter that will be filled with the previous answer.
- Question: The text of the question.
- Parameter: The parameter to be filled with the previous answer.
—---
Original question: "What is the average August temperature at the most popular sandy beach in Cornwall?"
Multiple dependent questions:
```

<Parallel>
<template #en>

To illustrate what such a sequence of questions might look like, you can try running the prompt above in ChatGPT. Replacing the user question with "What is the average August temperature at the most popular sandy beach in Cornwall?" will produce a response similar to the one below:

</template>
<template #vi>

Để minh họa chuỗi câu hỏi như vậy trông ra sao, bạn có thể thử chạy prompt trên trong ChatGPT. Thay câu hỏi người dùng bằng "What is the average August temperature at the most popular sandy beach in Cornwall?" sẽ cho câu trả lời đại loại như dưới đây:

</template>
</Parallel>

```json
[
    {
        "Question": "What is the most popular sandy beach in Cornwall?",
        "Parameter": "None (initial query to the full data source)"
    },
    {
        "Question": "What are the recorded daily temperatures in August for [Beach Name]?",
        "Parameter": "Beach Name from the previous answer"
    },
    {
        "Question": "What is the average temperature from the following list of daily temperatures?",
        "Parameter": "Daily Temperatures from the previous answer"
    }
]
```

<Parallel>
<template #en>

Each question can then be executed against the vector store or SQL database, using the answer from the previous step as its parameter value. After processing the final question, you will have the context needed to answer the original question with the LLM.

::: info Note
If using a SQL database, you could simplify this with native SQL functions like AVG. However, this example illustrates the concept rather than the optimal implementation.
:::

While I won't provide a full implementation here, this method builds on advanced RAG techniques, such as:

- Routing a natural language question to the relevant content store.
- Generating a query for specific content stores, like SQL databases, from a natural language question.

While LangChain doesn't offer a dedicated class for multi-step question decomposition, you may find inspiration in LlamaIndex's MultiStepQueryEngine class, which is worth exploring for further ideas.

This concludes our exploration of question transformation techniques for enhancing retrieval effectiveness. In the next chapter, you'll learn additional methods to improve RAG performance.

</template>
<template #vi>

Mỗi câu hỏi sau đó có thể chạy trên vector store hay cơ sở dữ liệu SQL, dùng đáp án bước trước làm giá trị tham số. Sau khi xử lý câu hỏi cuối, bạn sẽ có context cần để trả lời câu hỏi gốc bằng LLM.

::: info Lưu ý
Nếu dùng cơ sở dữ liệu SQL, bạn có thể đơn giản hóa bằng các hàm SQL gốc như AVG. Tuy nhiên ví dụ này minh họa khái niệm chứ không phải triển khai tối ưu.
:::

Dù tôi không trình bày triển khai đầy đủ ở đây, phương pháp này dựa trên các kỹ thuật RAG nâng cao như:

- Định tuyến câu hỏi ngôn ngữ tự nhiên tới kho nội dung liên quan.
- Sinh truy vấn cho các kho nội dung cụ thể như cơ sở dữ liệu SQL từ câu hỏi ngôn ngữ tự nhiên.

Dù LangChain không có lớp chuyên cho phân rã câu hỏi đa bước, bạn có thể tìm cảm hứng ở lớp MultiStepQueryEngine của LlamaIndex vốn đáng khám phá thêm.

Vậy là xong khám phá các kỹ thuật biến đổi câu hỏi để tăng hiệu quả truy hồi. Ở chương sau, bạn sẽ học thêm các phương pháp cải thiện hiệu năng RAG.

</template>
</Parallel>

## <span class="hh-en">9.6 Summary</span> <span class="hh-vi">9.6 Tổng kết</span>

<Parallel compact>
<template #en>

- The quality of LLM answers depends on well-structured questions, as vague or complex queries can mislead the vector store and LLM, resulting in weaker results.
- Poorly phrased questions lead to less accurate retrievals and answers, making clear and concise questions essential.
- The "Rewrite-Retrieve-Read" approach improves answers by refining the original question, helping retrieve better context and enhancing LLM responses.
- Splitting questions into explicit sub-questions, executed separately, ensures better retrieval, and LangChain's MultiQueryRetriever can combine these answers into a comprehensive response.
- Highly detailed queries can return overly specific results, missing the broader context needed for a complete answer.
- Using coarse chunks for synthesis and fine-grained chunks for detail, or employing "step-back questions" to broaden queries, helps capture high-level context.
- Embedding hypothetical questions alongside document chunks improves retrieval by aligning them with potential user questions.
- Generating hypothetical documents with HyDE retrieves semantically aligned content based on user questions without altering chunk embeddings.
- Decomposing questions into independent sub-questions allows for individual retrieval and synthesis.
- Generating a sequence of parameterized questions for interdependent queries ensures that each step builds on the previous answer, systematically resolving dependencies for a final answer.

</template>
<template #vi>

- Chất lượng đáp án LLM phụ thuộc vào câu hỏi cấu trúc tốt, vì truy vấn mơ hồ hay phức tạp có thể đánh lạc hướng vector store và LLM, cho kết quả yếu hơn.
- Câu hỏi diễn đạt kém dẫn tới truy hồi và đáp án kém chính xác, nên câu hỏi rõ ràng, súc tích rất thiết yếu.
- Cách "Rewrite-Retrieve-Read" cải thiện đáp án bằng cách mài giũa câu hỏi gốc, giúp lấy context tốt hơn và tăng cường câu trả lời LLM.
- Tách câu hỏi thành các câu hỏi con tường minh để chạy riêng bảo đảm truy hồi tốt hơn, và MultiQueryRetriever của LangChain có thể kết hợp các đáp án này thành câu trả lời toàn diện.
- Truy vấn rất chi tiết có thể trả kết quả quá cụ thể, sót mất context rộng cần cho đáp án đầy đủ.
- Dùng chunk thô để tổng hợp và chunk mịn để lấy chi tiết, hay dùng "câu hỏi step-back" để nới rộng truy vấn, giúp nắm context bậc cao.
- Nhúng câu hỏi giả định cùng chunk tài liệu cải thiện truy hồi bằng cách thẳng hàng chúng với các câu hỏi tiềm năng của người dùng.
- Sinh tài liệu giả định bằng HyDE lấy nội dung thẳng hàng ngữ nghĩa dựa trên câu hỏi người dùng mà không đổi embedding chunk.
- Phân rã câu hỏi thành các câu hỏi con độc lập cho phép truy hồi và tổng hợp riêng từng cái.
- Sinh chuỗi câu hỏi tham số hóa cho các truy vấn phụ thuộc lẫn nhau bảo đảm mỗi bước dựa trên đáp án trước, tháo gỡ phụ thuộc có hệ thống để có đáp án cuối.

</template>
</Parallel>
