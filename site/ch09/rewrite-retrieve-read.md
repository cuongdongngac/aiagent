---
title: "Chapter 9: Question Transformations"
description: "Viết lại câu hỏi với Rewrite-Retrieve-Read để truy hồi tốt hơn."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mở rộng và đa dạng</span><span class=\"nav-en\">Expansion and Multi-Modal</span></span>"
  link: "/ch08/mo-rong-da-dang"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đa truy vấn và Step-Back</span><span class=\"nav-en\">Multi-Query and Step-Back</span></span>"
  link: "/ch09/da-truy-van-step-back"
---

# <span class="hh-en">Chapter 9: Question Transformations</span> <span class="hh-vi">Chương 9: Biến đổi câu hỏi</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Rewrite user questions with "Rewrite-Retrieve-Read" for better embedding alignment.
- Use "step-back" queries to retrieve higher-level context.
- Generate hypothetical documents to align questions with embeddings.
- Decompose complex queries into single or multi-step sequences.

</template>
<template #vi>

- Viết lại câu hỏi người dùng bằng "Rewrite-Retrieve-Read" để thẳng hàng embedding tốt hơn.
- Dùng truy vấn "step-back" để lấy context bậc cao hơn.
- Sinh tài liệu giả định để thẳng hàng câu hỏi với embedding.
- Phân rã truy vấn phức tạp thành chuỗi đơn bước hay đa bước.

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In some cases, you might spend a lot of time preparing RAG data—collecting documents, splitting them into chunks, and generating embeddings for synthesis and retrieval (as covered earlier). Yet, you may still see low-quality results from the vector store. This problem might not come from missing relevant content in the vector store, but from issues in the user's question itself.

For instance, the question might be poorly phrased, unclear, or overly complex. Questions that aren't clearly and simply stated can confuse both the vector store and the LLM, leading to weaker retrieval results. In this section, I'll show you techniques to refine the user's question, making it easier for the query engine and the LLM to understand. By improving the question, you'll likely see better retrieval performance, providing more relevant context for the LLM to deliver a solid answer.

Let's begin with a straightforward method: using the LLM to help rephrase the question.

</template>
<template #vi>

Đôi khi bạn có thể tốn nhiều thời gian chuẩn bị dữ liệu RAG — thu thập tài liệu, chia thành chunk và sinh embedding cho tổng hợp và truy hồi (như đã bàn). Thế mà vẫn thấy kết quả kém từ vector store. Vấn đề này có thể không đến từ việc vector store thiếu nội dung liên quan, mà từ chính câu hỏi của người dùng.

Ví dụ, câu hỏi có thể diễn đạt kém, mơ hồ hay quá phức tạp. Câu hỏi không rõ ràng, đơn giản có thể làm rối cả vector store lẫn LLM, dẫn tới kết quả truy hồi yếu. Trong mục này, tôi sẽ chỉ bạn các kỹ thuật mài giũa câu hỏi người dùng để máy truy vấn và LLM dễ hiểu hơn. Cải thiện câu hỏi, bạn sẽ thấy hiệu năng truy hồi tốt hơn, cho context liên quan hơn để LLM đưa đáp án chắc chắn.

Ta hãy bắt đầu với một phương pháp thẳng thừng: dùng LLM giúp diễn đạt lại câu hỏi.

</template>
</Parallel>

## <span class="hh-en">9.1 Rewrite-Retrieve-Read</span> <span class="hh-vi">9.1 Viết lại–Truy hồi–Đọc</span>

<Parallel>
<template #en>

To improve a poorly worded question, one effective method is to have an LLM rewrite it into a clearer form. This approach, covered in the paper "Query Rewriting for Retrieval-Augmented Large Language Models" by Xinbei Ma et al. (`https://arxiv.org/pdf/2305.14283.pdf`), inspired the diagram in <FigRef figs="9.1">figure 9.1</FigRef>.

</template>
<template #vi>

Để cải thiện một câu hỏi diễn đạt kém, một phương pháp hiệu quả là nhờ LLM viết lại thành dạng rõ ràng hơn. Cách này — trình bày trong bài báo "Query Rewriting for Retrieval-Augmented Large Language Models" của Xinbei Ma và cộng sự (`https://arxiv.org/pdf/2305.14283.pdf`) — là cảm hứng cho biểu đồ trong <FigRef figs="9.1">hình 9.1</FigRef>.

</template>
</Parallel>

<figure id="fig-9-1" data-figs="9.1">
  <img src="/figs/ch09/fig-9-1.jpg" alt="Fig. 9.1 Rewrite-Retrieve-Read vs Retrieve-and-Read" />
  <figcaption><strong>Fig. 9.1</strong> In the standard Retrieve-and-Read setup, the retriever processes the user question directly, delivering results to the LLM for synthesis. In the "Rewrite-Retrieve-Read" approach, an initial Rewrite step uses an LLM to rephrase the query before it reaches the retriever, enhancing the clarity of the retrieval process (diagram adapted from the paper "Query Rewriting for Retrieval-Augmented Large Language Models", https://arxiv.org/pdf/2305.14283.pdf).<br><strong>Hình 9.1</strong> Trong thiết lập Retrieve-and-Read chuẩn, retriever xử lý thẳng câu hỏi người dùng rồi đưa kết quả cho LLM tổng hợp. Trong cách "Rewrite-Retrieve-Read", một bước Rewrite khởi đầu dùng LLM diễn đạt lại truy vấn trước khi tới retriever, giúp quy trình truy hồi rõ ràng hơn (biểu đồ phỏng theo bài báo "Query Rewriting for Retrieval-Augmented Large Language Models", https://arxiv.org/pdf/2305.14283.pdf).</figcaption>
</figure>

<Parallel>
<template #en>

In the standard "Retrieve-and-Read" workflow, the retriever processes the original question directly and sends results to the LLM for synthesis. By adding a Rewrite step upfront, a rewriter (often an LLM) reformulates the question before passing it to the retriever. This improved workflow is known as "Rewrite-Retrieve-Read."

I usually apply this technique to create a tailored search query for the vector store, keeping the original question in the RAG prompt. This approach allows the rewritten query to optimize retrieval, particularly for semantic searches in the vector database, while preserving the original question for the LLM to synthesize the answer. See the workflow in <FigRef figs="9.2">figure 9.2</FigRef>, which is an amended version of the RAG diagram you saw in figure 5.2.

</template>
<template #vi>

Trong workflow "Retrieve-and-Read" chuẩn, retriever xử lý thẳng câu hỏi gốc và gửi kết quả cho LLM tổng hợp. Thêm một bước Rewrite ở đầu, một bộ viết lại (thường là LLM) sẽ tái diễn đạt câu hỏi trước khi chuyển cho retriever. Workflow cải tiến này gọi là "Rewrite-Retrieve-Read".

Tôi thường áp dụng kỹ thuật này để tạo một truy vấn tìm kiếm vừa vặn cho vector store, đồng thời giữ câu hỏi gốc trong prompt RAG. Cách này cho phép truy vấn đã viết lại tối ưu truy hồi, nhất là cho tìm kiếm ngữ nghĩa trong cơ sở dữ liệu vector, mà vẫn giữ câu hỏi gốc để LLM tổng hợp đáp án. Hãy xem workflow trong <FigRef figs="9.2">hình 9.2</FigRef>, một bản sửa đổi của biểu đồ RAG bạn đã thấy ở hình 5.2.

</template>
</Parallel>

<figure id="fig-9-2" data-figs="9.2">
  <img src="/figs/ch09/fig-9-2.jpg" alt="Fig. 9.2 Query rewriting in RAG" />
  <figcaption><strong>Fig. 9.2</strong> Using query rewriting to generate an optimized vector store query, while preserving the original question for answer synthesis via the chatbot prompt.<br><strong>Hình 9.2</strong> Dùng viết lại truy vấn để sinh truy vấn vector store tối ưu, đồng thời giữ câu hỏi gốc để tổng hợp đáp án qua prompt chatbot.</figcaption>
</figure>

<Parallel>
<template #en>

A prompt for rewriting the query can be as simple as the one below, adapted from a popular prompt in the Langchain Hub:

</template>
<template #vi>

Một prompt để viết lại truy vấn có thể đơn giản như dưới đây, phỏng theo một prompt phổ biến trong Langchain Hub:

</template>
</Parallel>

```text
Revise the original question to make it more refined and precise for search
Original question: {user_question}
Revised Chroma DB query:
```

<Parallel>
<template #en>

To apply the Rewrite-Retrieve-Read technique and use the prompt above to rewrite the original user question, open a new OS shell, navigate to the Chapter 9 code folder, and set up your environment:

</template>
<template #vi>

Để áp dụng kỹ thuật Rewrite-Retrieve-Read và dùng prompt trên viết lại câu hỏi gốc, hãy mở một shell hệ điều hành mới, vào thư mục code chương 9 và dựng môi trường:

</template>
</Parallel>

```console
C:\Github\building-llm-applications\ch09>
C:\Github\building-llm-applications\ch09>python -m venv env_ch09
C:\Github\building-llm-applications\ch09>pip install notebook langchain langchain-community langchain-openai langchain-chroma langchain-text-splitters
C:\Github\building-llm-applications\ch09>env_ch09\Scripts\activate
(env_ch09) C:\Github\building-llm-applications\ch09>jupyter notebook
```

<Parallel>
<template #en>

After launching Jupyter Notebook, create a new notebook named `09-question_transformations.ipynb`. Then, re-import the UK tourist destination content from Wikivoyage as in the previous chapter. For convenience, I've included the code below.

**Listing 9.1 Splitting and Ingesting Content from URLs**

</template>
<template #vi>

Sau khi khởi động Jupyter Notebook, hãy tạo một notebook mới tên `09-question_transformations.ipynb`. Rồi nạp lại nội dung điểm đến du lịch Anh từ Wikivoyage như chương trước. Cho tiện, tôi đã kèm code dưới đây.

**Liệt kê 9.1 Chia và nạp nội dung từ các URL**

</template>
</Parallel>

```python
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import HTMLSectionSplitter
from langchain_community.document_loaders import AsyncHtmlLoader

import getpass

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')

uk_granular_collection = Chroma(
    collection_name="uk_granular",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

uk_granular_collection.reset_collection()  # A

uk_destinations = [
    "Cornwall", "North_Cornwall", "South_Cornwall", "West_Cornwall",
    "Tintagel", "Bodmin", "Wadebridge", "Penzance", "Newquay",
    "St_Ives", "Port_Isaac", "Looe", "Polperro", "Porthleven",
    "East_Sussex", "Brighton", "Battle", "Hastings_(England)",
    "Rye_(England)", "Seaford", "Ashdown_Forest"
]

wikivoyage_root_url = "https://en.wikivoyage.org/wiki"

uk_destination_urls = [f'{wikivoyage_root_url}/{d}' for d in uk_destinations]

headers_to_split_on = [("h1", "Header 1"),("h2", "Header 2")]
html_section_splitter = HTMLSectionSplitter(headers_to_split_on=headers_to_split_on)

def split_docs_into_granular_chunks(docs):
    all_chunks = []
    for doc in docs:
        html_string = doc.page_content  # B
        temp_chunks = html_section_splitter.split_text(html_string)  # C
        h2_temp_chunks = [chunk for chunk in temp_chunks if "Header 2" in chunk.metadata]  # D
        all_chunks.extend(h2_temp_chunks)

    return all_chunks

for destination_url in uk_destination_urls:
    html_loader = AsyncHtmlLoader(destination_url)  # E
    docs = html_loader.load()  # F

    for doc in docs:
        print(doc.metadata)
        granular_chunks = split_docs_into_granular_chunks(docs)
        uk_granular_collection.add_documents(documents=granular_chunks)
```

<Parallel>
<template #en>

This setup prepares your data for effective query rewriting and retrieval using the Rewrite-Retrieve-Read workflow. The Rewrite step will help craft refined search queries, improving retrieval results and the overall quality of the responses generated.

</template>
<template #vi>

Thiết lập này chuẩn bị dữ liệu cho việc viết lại truy vấn và truy hồi hiệu quả bằng workflow Rewrite-Retrieve-Read. Bước Rewrite sẽ giúp soạn các truy vấn tìm kiếm mài giũa, cải thiện kết quả truy hồi và chất lượng chung của các câu trả lời sinh ra.

</template>
</Parallel>

## <span class="hh-en">9.1.1 Retrieving Content Using the Original User Question</span> <span class="hh-vi">9.1.1 Truy hồi nội dung bằng câu hỏi gốc của người dùng</span>

<Parallel>
<template #en>

Let's start by performing a search with the original user question:

</template>
<template #vi>

Hãy bắt đầu bằng việc tìm kiếm với câu hỏi gốc của người dùng:

</template>
</Parallel>

```python
user_question = "Tell me some fun things I can enjoy in Cornwall"
initial_results = uk_granular_collection.similarity_search(query=user_question)
for doc in initial_results:
    print(doc)
```

<Parallel>
<template #en>

The output will look something like this (I have reduced it in various places):

</template>
<template #vi>

Kết quả sẽ trông đại loại như sau (tôi đã rút gọn ở nhiều chỗ):

</template>
</Parallel>

```text
page_content='Do
[ edit ]

Cornwall, in particular Newquay, is the UK's surfing capital, with equipm[...]
The South West Coast Path runs [REDUCED…]
The Camel Trail is an 18-mile (29 km) [REDUCED…]
The Cornish Film Festival is held annually [REDUCED…]
The Royal Cornwall Show is an agricultural show [REDUCED…]
Camel Creek Adventure Park , Tredinnick, Wadebridge offers great family da[...]

Festivals
[ edit ]

Mummer's Day , or "Darkie Day" as it is sometimes known [REDUCED…]
' Obby 'Oss is held annually on May Day (1 May), mainly in Padstow [REDUC[...]
St Piran's Day (Cornish: Gool Peran ) is the national day of Cornwall, [R[...]
page_content='Do
[ edit ]

The South West Coast Path runs [REDUCED…]
The Camel Trail is an 18-mile (29 km) off-road cycle-track [REDUCED…]
The Cornish Film Festival is held annually [REDUCED…]
Cornwall, in particular Newquay, is the UK's surfing capital, [REDUCED…]

Cricket: Cornwall CCC play in the National Counties [REDUCED…] ' metadat[...]
page_content='Buy
[ edit ]

In the village centre you will find the usual [REDUCED…] ' metadata={'Heade[...]
page_content='Do
[ edit ]

The South West Coast Path runs along [REDUCED…]
St Piran's Day (Cornish: Gool Peran ) is the national day of Cornwall[RED[...]
```

<Parallel>
<template #en>

This output provides some information on fun activities, but it appears somehow limited. This might be due to the way the question has been worded.

</template>
<template #vi>

Kết quả này cho một ít thông tin về hoạt động vui chơi, nhưng có vẻ hơi hạn chế. Có thể do cách câu hỏi được diễn đạt.

</template>
</Parallel>

## <span class="hh-en">9.1.2 Setting Up the Query Rewriter Chain</span> <span class="hh-vi">9.1.2 Thiết lập chain viết lại truy vấn</span>

<Parallel>
<template #en>

To refine the user question into a more effective query for Chroma DB, we'll use the LLM to rewrite it into a format better suited for semantic search. Setting up a query rewriter chain will help us automate this transformation.

Start by importing the necessary libraries:

</template>
<template #vi>

Để mài câu hỏi người dùng thành truy vấn hiệu quả hơn cho Chroma DB, ta sẽ dùng LLM viết lại thành định dạng hợp hơn với tìm kiếm ngữ nghĩa. Dựng một chain viết lại truy vấn sẽ giúp ta tự động hóa phép biến đổi này.

Hãy bắt đầu bằng việc import các thư viện cần thiết:

</template>
</Parallel>

```python
from langchain_openai import ChatOpenAI
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
llm = ChatOpenAI(model="gpt-4o-mini", openai_api_key=OPENAI_API_KEY)
```

<Parallel>
<template #en>

Next, define the prompt that instructs the LLM to rewrite the user question:

</template>
<template #vi>

Tiếp theo, hãy định nghĩa prompt hướng dẫn LLM viết lại câu hỏi người dùng:

</template>
</Parallel>

```python
rewriter_prompt_template = """
Generate search query for the Chroma DB vector store from a user question, and nothing else.
Just return the revised Chroma DB query, with quotes around it.

User question: {user_question}
Revised Chroma DB query:
"""

rewriter_prompt = ChatPromptTemplate.from_template(rewriter_prompt_template)
```

<Parallel>
<template #en>

Now, construct the chain to execute the rewriting process:

</template>
<template #vi>

Giờ hãy dựng chain để thực hiện quy trình viết lại:

</template>
</Parallel>

```python
rewriter_chain = rewriter_prompt | llm | StrOutputParser()
```

<Parallel>
<template #en>

This setup allows you to pass a user question to the rewriter chain, which generates a tailored query optimized for Chroma DB, enhancing retrieval accuracy.

</template>
<template #vi>

Thiết lập này cho phép bạn truyền câu hỏi người dùng cho chain viết lại để nó sinh một truy vấn vừa vặn, tối ưu cho Chroma DB, giúp tăng độ chính xác truy hồi.

</template>
</Parallel>

## <span class="hh-en">9.1.3 Retrieving Content with the Rewritten Query</span> <span class="hh-vi">9.1.3 Truy hồi nội dung bằng truy vấn đã viết lại</span>

<Parallel>
<template #en>

Now, let's use the rewriter chain to create a more targeted query and see if it returns more accurate results compared to the original question.

First, generate the rewritten query:

</template>
<template #vi>

Giờ ta hãy dùng chain viết lại để tạo một truy vấn trúng đích hơn và xem nó có trả kết quả chính xác hơn câu hỏi gốc không.

Trước tiên, hãy sinh truy vấn đã viết lại:

</template>
</Parallel>

```python
user_question ="Tell me some fun things I can do in Cornwall"

search_query = rewriter_chain.invoke({"user_question": user_question})
print(search_query)
```

<Parallel>
<template #en>

If you print `search_query`, you should see something like:

</template>
<template #vi>

Nếu bạn in `search_query`, bạn sẽ thấy đại loại như:

</template>
</Parallel>

```text
"fun activities to do in Cornwall"
```

<Parallel>
<template #en>

Now, use this refined query to perform the vector store search:

</template>
<template #vi>

Giờ hãy dùng truy vấn mài giũa này để tìm kiếm trong vector store:

</template>
</Parallel>

```python
improved_results = uk_granular_collection.similarity_search(query=search_query)
```

<Parallel>
<template #en>

Finally, print the results to review their relevance:

</template>
<template #vi>

Cuối cùng, hãy in kết quả để xét độ liên quan:

</template>
</Parallel>

```python
for doc in improved_results:
    print(doc)
```

<Parallel>
<template #en>

You will get the following output, which I have reduced to save space:

</template>
<template #vi>

Bạn sẽ được kết quả sau, tôi đã rút gọn để tiết kiệm chỗ:

</template>
</Parallel>

```text
page_content='Do
[ edit ]

Cornwall, in particular Newquay, is the UK's surfing capital, [REDUCED…]
The South West Coast Path runs along the coastline [REDUCED…]
The Cornish section is supposed to be the most [REDUCED…]
The Camel Trail is an 18-mile (29 km) off-road cycle-track [REDUCED…
The Cornish Film Festival is held annually each November around Newquay
The Royal Cornwall Show is an agricultural show [REDUCED…]
Camel Creek Adventure Park , Tredinnick, Wadebridge offers [REDUCED…]
Festivals
[ edit ]

Mummer's Day , or "Darkie Day" as it is sometimes [REDUCED…]
' Obby 'Oss is held annually on May Day (1 May), [REDUCED…]
St Piran's Day (Cornish: Gool Peran ) is the national day [REDUCED…]' me[...]
page_content='Do
[ edit ]

The South West Coast Path runs [REDUCED…]
The Camel Trail is an 18-mile (29 km) off-road cycle- [REDUCED…]
The Cornish Film Festival is held annually each November around Newquay
Cornwall, in particular Newquay, is the UK's surfing capital, [REDUCED…]
Cricket: Cornwall CCC play in the National Counties Cricket [REDUCED…]'
page_content='Do
[ edit ]

Helford River is an idyllic river estuary between Falmouth and Penzance. A[...]
The South West Coast Path runs along the coastline [REDUCED…]. [REDUCED[...]
Festivals
[ edit ]

Allantide (Cornish: Kalan Gwav or Nos Kalan Gwav ) ia a Cornish festiva[...]

Furry Dance , also known as Flora Day, takes place in [REDUCED…].
Golowan , sometimes also Goluan or Gol-Jowan , is the Cornish word for t[...]
Guldize is an ancient harvest festival in Autumn, [REDUCED…]
Montol Festival is an annual heritage, arts and community [REDUCED…].
Nickanan Night is traditionally held on the Monday before Lent. [REDUCED…]
St Piran's Day (Cornish: Gool Peran ) is the national day of Cornwall [RE[...]
```

<Parallel>
<template #en>

This approach should yield results that align more closely with your original intent, displaying a broader selection of content on activities available in Cornwall. Using the rewritten question, the vector store retriever provides a more diverse set of text chunks compared to the results from the original question.

</template>
<template #vi>

Cách này sẽ cho kết quả thẳng hàng sát hơn với ý định gốc của bạn, hiển thị một tuyển chọn rộng hơn về các hoạt động ở Cornwall. Dùng câu hỏi đã viết lại, retriever của vector store cho một tập chunk text đa dạng hơn so với kết quả từ câu hỏi gốc.

</template>
</Parallel>

## <span class="hh-en">9.1.4 Combining Everything into a Single RAG Chain</span> <span class="hh-vi">9.1.4 Kết hợp mọi thứ thành một chain RAG duy nhất</span>

<Parallel>
<template #en>

Now, you can build a complete workflow that transforms the initial user question into a search query for vector retrieval. The original question is retained in the prompt to generate the final answer. Listing 9.2 shows the full RAG chain, including the query rewriting step.

**Listing 9.2 Combined RAG Chain with Query Rewriting**

</template>
<template #vi>

Giờ bạn có thể xây một workflow hoàn chỉnh biến câu hỏi ban đầu thành truy vấn tìm kiếm cho truy hồi vector. Câu hỏi gốc được giữ trong prompt để sinh đáp án cuối. Liệt kê 9.2 cho thấy toàn bộ chain RAG, gồm cả bước viết lại truy vấn.

**Liệt kê 9.2 Chain RAG kết hợp với viết lại truy vấn**

</template>
</Parallel>

```python
from langchain_core.runnables import RunnablePassthrough
retriever = uk_granular_collection.as_retriever()

rag_prompt_template = """
Given a question and some context, answer the question.
If you do not know the answer, just say I do not know.

Context: {context}
Question: {question}
"""

rag_prompt = ChatPromptTemplate.from_template(rag_prompt_template)

rewrite_retrieve_read_rag_chain = (
    {
        "context": {"user_question": RunnablePassthrough()} | rewriter_chain | retriever,  # A
        "question": RunnablePassthrough(),  # B
    }
    | rag_prompt
    | llm
    | StrOutputParser()
)
```

<Parallel>
<template #en>

Now, run the complete workflow:

</template>
<template #vi>

Giờ hãy chạy toàn bộ workflow:

</template>
</Parallel>

```python
user_question = "Tell me some fun things I can do in Cornwall"

answer = rewrite_retrieve_read_rag_chain.invoke(user_question)
print(answer)
```

<Parallel>
<template #en>

When you print the answer, you should see a response like this:

</template>
<template #vi>

Khi bạn in đáp án, bạn sẽ thấy câu trả lời đại loại như sau:

</template>
</Parallel>

```text
In Cornwall, you can enjoy a variety of fun activities such as:

1. Surfing in Newquay, known as the UK's surfing capital, where you can find[...]
2. Walking along the scenic South West Coast Path, which offers beautiful vi[...]
3. Cycling on the Camel Trail, an 18-mile off-road cycle track that follows[...]
4. Attending the Cornish Film Festival held annually in November around Newq[...]
5. Exploring the Helford River, where you can take a ferry ride, visit pubs,[...]
6. Participating in local festivals such as St Piran's Day or the Furry Danc[...]
7. Visiting Camel Creek Adventure Park for family-friendly entertainment and[...]
8. Enjoying various agricultural shows, like the Royal Cornwall Show in June[...]
There are plenty of options for both adventure and relaxation in Cornwall!
```

<Parallel>
<template #en>

This output demonstrates a satisfying answer based on the combined Rewrite-Retrieve-Read workflow.

Next, I'll show you further ways to refine the "Rewrite-Retrieve-Read" process.

</template>
<template #vi>

Kết quả này cho thấy một đáp án thỏa mãn dựa trên workflow Rewrite-Retrieve-Read kết hợp.

Tiếp theo, tôi sẽ chỉ bạn thêm các cách mài giũa quy trình "Rewrite-Retrieve-Read".

</template>
</Parallel>
