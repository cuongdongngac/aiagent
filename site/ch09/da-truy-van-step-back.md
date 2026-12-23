---
title: "9.2 Generating Multiple Queries"
description: "Sinh đa truy vấn với MultiQueryRetriever và câu hỏi step-back."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Rewrite-Retrieve-Read</span><span class=\"nav-en\">Rewrite-Retrieve-Read</span></span>"
  link: "/ch09/rewrite-retrieve-read"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">HyDE và phân rã</span><span class=\"nav-en\">HyDE and Decomposition</span></span>"
  link: "/ch09/hyde-phan-ra"
---

# <span class="hh-en">9.2 Generating Multiple Queries</span> <span class="hh-vi">9.2 Sinh đa truy vấn</span>

<Parallel>
<template #en>

The "Rewrite-Retrieve-Read" approach assumes the original user question was poorly phrased. But if the question is well-formed and contains multiple implicit questions, rewriting it as a single improved query may not be effective. In these cases, it's better to have the LLM break down the original question into multiple explicit questions. Each question can be executed separately against the vector store, with the answers then synthesized into a comprehensive response. <FigRef figs="9.3">Figure 9.3</FigRef> illustrates this workflow.

</template>
<template #vi>

Cách "Rewrite-Retrieve-Read" giả định câu hỏi gốc diễn đạt kém. Nhưng nếu câu hỏi đã tốt mà chứa nhiều câu hỏi ngầm, viết lại thành một truy vấn cải tiến duy nhất có thể không hiệu quả. Khi đó, tốt hơn là nhờ LLM tách câu hỏi gốc thành nhiều câu hỏi tường minh. Mỗi câu hỏi có thể chạy riêng trên vector store, rồi các đáp án được tổng hợp thành câu trả lời toàn diện. <FigRef figs="9.3">Hình 9.3</FigRef> minh họa workflow này.

</template>
</Parallel>

<figure id="fig-9-3" data-figs="9.3">
  <img src="/figs/ch09/fig-9-3.jpg" alt="Fig. 9.3 Multiple query generation workflow" />
  <figcaption><strong>Fig. 9.3</strong> Workflow for Multiple Query Generation: The LLM application reformulates the original question into multiple explicit questions, which are executed against the vector store to produce the context, and synthesizes the answer from a prompt with the original question and the produced context.<br><strong>Hình 9.3</strong> Workflow sinh đa truy vấn: ứng dụng LLM tái diễn đạt câu hỏi gốc thành nhiều câu hỏi tường minh để chạy trên vector store cho ra context, rồi tổng hợp đáp án từ một prompt gồm câu hỏi gốc và context thu được.</figcaption>
</figure>

<Parallel>
<template #en>

In the figure 9.3, the LLM application reformulates the original question into multiple explicit questions, executes them against the vector store to gather context, and then synthesizes the answer using a prompt that includes both the original question and the retrieved context.

For example, if you prompt ChatGPT with the following:

</template>
<template #vi>

Trong hình 9.3, ứng dụng LLM tái diễn đạt câu hỏi gốc thành nhiều câu hỏi tường minh, chạy chúng trên vector store để gom context, rồi tổng hợp đáp án bằng một prompt gồm cả câu hỏi gốc lẫn context lấy được.

Ví dụ, nếu bạn nhắc ChatGPT như sau:

</template>
</Parallel>

```text
Reformulate the following question into multiple explicit questions for my vector store:
Is LA warmer than Miami in April?
```

<Parallel>
<template #en>

You might receive the following questions, which can be executed individually against the vector store:

</template>
<template #vi>

Bạn có thể nhận các câu hỏi sau để chạy riêng từng cái trên vector store:

</template>
</Parallel>

```text
What is the average temperature in Los Angeles during April?
What is the average temperature in Miami during April?
Can you compare the April temperatures in Los Angeles and Miami and determine which is warmer?
Is there a notable difference in temperature between Los Angeles and Miami in April?
Could you provide insights into how the temperatures in Los Angeles and Miami compare in April?
```

<Parallel>
<template #en>

This approach is especially useful when designing generic LLM applications. You can automatically generate multiple queries for any user question using a prompt like this, adapted from a LangChain example:

</template>
<template #vi>

Cách này đặc biệt hữu ích khi thiết kế ứng dụng LLM đa dụng. Bạn có thể tự động sinh đa truy vấn cho bất kỳ câu hỏi nào bằng một prompt như sau, phỏng theo một ví dụ LangChain:

</template>
</Parallel>

```python
QUERY_PROMPT = PromptTemplate(
    input_variables=["question"],
    template="""You are an AI language model assistant. Your task is to generate five
different versions of the given user question to retrieve relevant documents from a vector
database. By generating multiple perspectives on the user question, your goal is to help
the user overcome some of the limitations of the distance-based similarity search.
Provide these alternative questions separated by newlines.
Original question: {question}""",
)
```

<Parallel>
<template #en>

LangChain's MultiQueryRetriever class allows you to use a prompt, an LLM reference, and a retriever (e.g., derived from a vector database). When a MultiQueryRetriever instance processes a user query, it executes the entire multi-query workflow automatically, as shown in Figure 7.10. This approach combines multi-retrieval with answer synthesis.

Next, I'll show you how to implement a custom MultiQueryRetriever.

</template>
<template #vi>

Lớp MultiQueryRetriever của LangChain cho phép bạn dùng một prompt, một tham chiếu LLM và một retriever (ví dụ suy từ cơ sở dữ liệu vector). Khi một instance MultiQueryRetriever xử lý truy vấn người dùng, nó tự động chạy toàn bộ workflow đa truy vấn như trong hình 7.10. Cách này kết hợp đa truy hồi với tổng hợp đáp án.

Tiếp theo, tôi sẽ chỉ bạn cách triển khai một MultiQueryRetriever tùy chỉnh.

</template>
</Parallel>

## <span class="hh-en">9.2.1 Setting Up the Chain for Generating Multiple Queries</span> <span class="hh-vi">9.2.1 Thiết lập chain sinh đa truy vấn</span>

<Parallel>
<template #en>

First, import the necessary libraries:

</template>
<template #vi>

Trước tiên, hãy import các thư viện cần thiết:

</template>
</Parallel>

```python
from langchain.retrievers.multi_query import MultiQueryRetriever
from langchain_core.prompts import ChatPromptTemplate

from typing import List
from langchain_core.output_parsers import BaseOutputParser
from pydantic import BaseModel, Field
```

<Parallel>
<template #en>

Begin by setting up the prompt shown earlier to instruct the LLM to generate multiple variations of a single user question:

</template>
<template #vi>

Hãy bắt đầu bằng việc dựng prompt đã nêu để hướng dẫn LLM sinh nhiều biến thể của một câu hỏi người dùng:

</template>
</Parallel>

```python
multi_query_gen_prompt_template = """
You are an AI language model assistant. Your task is to generate five
different versions of the given user question to retrieve relevant documents from a vector
database. By generating multiple perspectives on the user question, your goal is to help
the user overcome some of the limitations of the distance-based similarity search.
Provide these alternative questions separated by newlines.
Original question: {question}
"""

multi_query_gen_prompt = ChatPromptTemplate.from_template(multi_query_gen_prompt_template)
```

<Parallel>
<template #en>

Since the LLM is generating five alternative questions, it's useful to format the output as a list of strings, with each string representing one question. This lets you process each question independently. To do this, implement a custom result parser instead of the standard `StrOutputParser`:

</template>
<template #vi>

Vì LLM sinh năm câu hỏi thay thế, sẽ tiện nếu định dạng output thành danh sách chuỗi, mỗi chuỗi là một câu hỏi. Nhờ đó bạn xử lý riêng từng câu hỏi. Để làm vậy, hãy triển khai một bộ phân tích kết quả tùy chỉnh thay vì `StrOutputParser` chuẩn:

</template>
</Parallel>

```python
class LineListOutputParser(BaseOutputParser[List[str]]):
    """Parse out a question from each output line."""

    def parse(self, text: str) -> List[str]:
        lines = text.strip().split("\n")
        return list(filter(None, lines))

questions_parser = LineListOutputParser()
```

<Parallel>
<template #en>

With these components, you can set up the chain to generate multiple queries:

</template>
<template #vi>

Với các thành phần này, bạn có thể dựng chain để sinh đa truy vấn:

</template>
</Parallel>

```python
llm = ChatOpenAI(model="gpt-4o-mini", openai_api_key=OPENAI_API_KEY)
multi_query_gen_chain = multi_query_gen_prompt | llm | questions_parser
```

<Parallel>
<template #en>

Now, try running this chain:

</template>
<template #vi>

Giờ hãy thử chạy chain này:

</template>
</Parallel>

```python
user_question = " Tell me some fun things I can do in Cornwall."

multiple_queries = multi_query_gen_chain.invoke(user_question)
```

<Parallel>
<template #en>

When you print `multiple_queries`, you should get a list of questions similar to this:

</template>
<template #vi>

Khi bạn in `multiple_queries`, bạn sẽ được một danh sách câu hỏi đại loại như sau:

</template>
</Parallel>

```python
['What are some enjoyable activities to explore in Cornwall? ',
'Can you suggest interesting attractions or events in Cornwall for a fun experience? ',
'What are the top leisure activities to try out while visiting Cornwall? '
'What fun experiences or adventures does Cornwall have to offer? ',
'Could you recommend some entertaining things to do while in Cornwall?']
```

<Parallel>
<template #en>

One final step remains to complete the setup.

</template>
<template #vi>

Còn một bước cuối để hoàn tất thiết lập.

</template>
</Parallel>

## <span class="hh-en">9.2.2 Setting Up a Custom Multi-Query Retriever</span> <span class="hh-vi">9.2.2 Thiết lập multi-query retriever tùy chỉnh</span>

<Parallel>
<template #en>

To configure a custom multi-query retriever, start by creating a standard retriever and then embedding it within the multi-query retriever, as shown below:

</template>
<template #vi>

Để cấu hình một multi-query retriever tùy chỉnh, hãy bắt đầu bằng việc tạo một retriever chuẩn rồi nhúng nó trong multi-query retriever như dưới đây:

</template>
</Parallel>

```python
basic_retriever = uk_granular_collection.as_retriever()

multi_query_retriever = MultiQueryRetriever(
    retriever=basic_retriever, llm_chain=multi_query_gen_chain,
    parser_key="lines"  # A
)
```

<Parallel>
<template #en>

Now, test it with an example query:

</template>
<template #vi>

Giờ hãy thử nó với một truy vấn ví dụ:

</template>
</Parallel>

```python
user_question = "Tell me some fun things I can do in Cornwall"

retrieved_docs = multi_query_retriever.invoke(user_question)
```

<Parallel>
<template #en>

When you print `retrieved_docs`, you should see output similar to this:

</template>
<template #vi>

Khi bạn in `retrieved_docs`, bạn sẽ thấy kết quả đại loại như sau:

</template>
</Parallel>

```python
[Document(metadata={'Header 2': 'Do'}, page_content='Do \n [ edit ] \n \n Co[...]'),
Document(metadata={'Header 2': 'Do'}, page_content='Do \n [ edit ] \n \n Th[...]'),
Document(metadata={'Header 2': 'Contents'}, page_content='Contents \n \n \n [...]'),
Document(metadata={'Header 2': 'Do'}, page_content="Do \n [ edit ] \n \n Th[...]"),
Document(metadata={'Header 2': 'Festivals'}, page_content='Festivals \n [ e[...]'),
Document(metadata={'Header 2': 'Contents'}, page_content='Contents \n \n \n [...]'),
Document(metadata={'Header 2': 'See'}, page_content="See \n [ edit ] \n \n [...]")]
```

## <span class="hh-en">9.2.3 Using a Standard MultiQueryRetriever Instance</span> <span class="hh-vi">9.2.3 Dùng một instance MultiQueryRetriever chuẩn</span>

<Parallel>
<template #en>

For straightforward use cases, you can set up multi-query generation with a standard `MultiQueryRetriever` instance. First, instantiate the multi-query retriever:

</template>
<template #vi>

Với các use case đơn giản, bạn có thể dựng sinh đa truy vấn bằng một instance `MultiQueryRetriever` chuẩn. Trước tiên, hãy khởi tạo multi-query retriever:

</template>
</Parallel>

```python
std_multi_query_retriever = MultiQueryRetriever.from_llm(
    retriever=basic_retriever, llm=llm
)
```

<Parallel>
<template #en>

Now, test it with the same question:

</template>
<template #vi>

Giờ hãy thử nó với cùng câu hỏi:

</template>
</Parallel>

```python
user_question = " Tell me some fun things I can do in Cornwall"

retrieved_docs = multi_query_retriever.invoke(user_question)
```

<Parallel>
<template #en>

The output in `retrieved_docs` will be similar to the results you saw previously.

In some cases, rewriting the original question or breaking it into multiple explicit questions may not yield the desired results. Continue reading to explore a technique that can improve accuracy in these situations.

</template>
<template #vi>

Kết quả trong `retrieved_docs` sẽ tương tự các kết quả bạn đã thấy trước.

Đôi khi, viết lại câu hỏi gốc hay tách nó thành nhiều câu hỏi tường minh vẫn không cho kết quả mong muốn. Hãy đọc tiếp để khám phá một kỹ thuật có thể cải thiện độ chính xác trong các trường hợp này.

</template>
</Parallel>

## <span class="hh-en">9.3 Step-Back Question</span> <span class="hh-vi">9.3 Câu hỏi step-back</span>

<Parallel>
<template #en>

When you send a highly detailed question directly to the vector store—assuming your documents are split into small, specific chunks—you might retrieve information that's too focused, missing broader context. This can limit the LLM's ability to generate a comprehensive answer.

As discussed in section 7.4, one solution is to create two sets of document chunks: coarse chunks for synthesis and fine-grained chunks for detailed retrieval. Another solution is to adjust the user question rather than the document chunks, using an approach called a "step-back question."

In this approach, you start with the user's detailed question but then create a broader question to retrieve a more generalized context. This "step-back context" provides a higher-level view than the "original context" derived from the specific question. You then provide the LLM with both the detailed context and the broader context to enable a fuller response, as illustrated in <FigRef figs="9.4">figure 9.4</FigRef>.

</template>
<template #vi>

Khi bạn gửi một câu hỏi rất chi tiết thẳng tới vector store — giả sử tài liệu của bạn chia thành các chunk nhỏ, cụ thể — bạn có thể lấy thông tin quá tập trung, sót mất context rộng. Điều này có thể hạn chế khả năng sinh đáp án toàn diện của LLM.

Như đã bàn ở mục 7.4, một giải pháp là tạo hai tập chunk: chunk thô để tổng hợp và chunk mịn để truy hồi chi tiết. Một giải pháp khác là điều chỉnh câu hỏi người dùng thay vì chunk tài liệu, bằng một cách gọi là "câu hỏi step-back" (step-back question).

Trong cách này, bạn bắt đầu với câu hỏi chi tiết của người dùng rồi tạo một câu hỏi rộng hơn để lấy context khái quát hơn. "Context step-back" này cho góc nhìn bậc cao hơn "context gốc" suy từ câu hỏi cụ thể. Bạn sau đó đưa cho LLM cả context chi tiết lẫn context rộng để nó cho câu trả lời đầy hơn như minh họa trong <FigRef figs="9.4">hình 9.4</FigRef>.

</template>
</Parallel>

<figure id="fig-9-4" data-figs="9.4">
  <img src="/figs/ch09/fig-9-4.jpg" alt="Fig. 9.4 Step-back question workflow" />
  <figcaption><strong>Fig. 9.4</strong> Step-Back Question Workflow: The LLM application first sends the detailed question (Q_D) to the vector store to retrieve a detailed context (C_D). It then prompts the LLM to generate a more abstract question (Q_A) based on Q_D, which is also executed on the vector store to obtain an abstract context (C_A). Finally, the LLM application combines Q_D, C_D, and C_A into a single prompt, enabling the LLM to synthesize a comprehensive answer.<br><strong>Hình 9.4</strong> Workflow câu hỏi step-back: ứng dụng LLM trước tiên gửi câu hỏi chi tiết (Q_D) tới vector store để lấy context chi tiết (C_D). Rồi nó nhắc LLM sinh một câu hỏi trừu tượng hơn (Q_A) dựa trên Q_D để chạy trên vector store lấy context trừu tượng (C_A). Cuối cùng ứng dụng kết hợp Q_D, C_D và C_A vào một prompt duy nhất để LLM tổng hợp đáp án toàn diện.</figcaption>
</figure>

<Parallel>
<template #en>

The LLM application sends the original detailed question to the vector store to retrieve detailed context, then generates and executes a broader question to obtain abstract context. It combines both contexts with the original question to enable the LLM to create a comprehensive answer.

This technique, developed by Huaixiu Steven Zheng et al., is explained in their paper "Take a Step Back: Evoking Reasoning via Abstraction in Large Language Models" (`https://arxiv.org/pdf/2310.06117.pdf?ref=blog.langchain.dev`).

To implement this, use a prompt like the following to generate the step-back question:

</template>
<template #vi>

Ứng dụng LLM gửi câu hỏi chi tiết gốc tới vector store để lấy context chi tiết, rồi sinh và chạy một câu hỏi rộng hơn để lấy context trừu tượng. Nó kết hợp cả hai context với câu hỏi gốc để LLM tạo đáp án toàn diện.

Kỹ thuật này do Huaixiu Steven Zheng và cộng sự phát triển, được giải thích trong bài báo "Take a Step Back: Evoking Reasoning via Abstraction in Large Language Models" (`https://arxiv.org/pdf/2310.06117.pdf?ref=blog.langchain.dev`).

Để triển khai, hãy dùng một prompt như sau để sinh câu hỏi step-back:

</template>
</Parallel>

```text
Generate a less specific question (aka Step-back question) for the following
Detailed question: {detailed_question}
Step-back question:
```

<Parallel>
<template #en>

For example, if you input the prompt with the detailed question, "Can you give me some tips for a trip to Brighton?" the more abstract (step-back) question might look like:

</template>
<template #vi>

Ví dụ, nếu bạn nhập prompt với câu hỏi chi tiết "Can you give me some tips for a trip to Brighton?" thì câu hỏi trừu tượng hơn (step-back) có thể như:

</template>
</Parallel>

```text
Step-back question: "What should I know before visiting a popular coastal town?"
```

<Parallel>
<template #en>

This broader question helps retrieve more general information, which, combined with the detailed context, allows the LLM to produce a well-rounded answer.

</template>
<template #vi>

Câu hỏi rộng hơn này giúp lấy thông tin chung hơn để kết hợp với context chi tiết, cho phép LLM cho đáp án tròn trịa.

</template>
</Parallel>

## <span class="hh-en">9.3.1 Setting Up the Chain to Generate a Step-Back Question</span> <span class="hh-vi">9.3.1 Thiết lập chain sinh câu hỏi step-back</span>

<Parallel>
<template #en>

Implementing the step-back question technique is straightforward: it involves crafting an effective prompt to generate a broader question and then following a standard RAG workflow. Here's a sample implementation, which closely resembles the pattern used for the rewrite-retrieve-read technique.

Start by setting up the prompt in your Jupyter notebook:

</template>
<template #vi>

Triển khai kỹ thuật câu hỏi step-back khá thẳng thừng: nó gồm soạn một prompt hiệu quả để sinh câu hỏi rộng hơn rồi theo một workflow RAG chuẩn. Dưới đây là một triển khai mẫu rất giống khuôn mẫu của kỹ thuật rewrite-retrieve-read.

Hãy bắt đầu bằng việc dựng prompt trong Jupyter notebook:

</template>
</Parallel>

```python
llm = ChatOpenAI(model="4o-mini", openai_api_key=OPENAI_API_KEY)

step_back_prompt_template = """
Generate a less specific question (aka Step-back question) for the following
Detailed question: {detailed_question}
Step-back question:
"""

step_back_prompt = ChatPromptTemplate.from_template(step_back_prompt_template)
```

<Parallel>
<template #en>

::: info Note
I've chosen to use 4o-mini over gpt-4o and gpt-4o-mini because it tends to generate more abstract yet contextually relevant queries, along with more coherent and well-synthesized final answers. That said, I encourage you to experiment with different models to see how their outputs vary.
:::

Now, create the chain:

</template>
<template #vi>

::: info Lưu ý
Tôi chọn dùng 4o-mini thay vì gpt-4o và gpt-4o-mini vì nó có xu hướng sinh các truy vấn trừu tượng hơn mà vẫn hợp ngữ cảnh, cùng các đáp án cuối mạch lạc và tổng hợp tốt hơn. Dù vậy, tôi khuyến khích bạn thử nghiệm các mô hình khác nhau để xem output của chúng khác nhau ra sao.
:::

Giờ hãy tạo chain:

</template>
</Parallel>

```python
step_back_question_gen_chain = step_back_prompt | llm | StrOutputParser()
```

<Parallel>
<template #en>

Try out the chain with a sample question:

</template>
<template #vi>

Hãy thử chain với một câu hỏi mẫu:

</template>
</Parallel>

```python
user_question = "Can you give me some tips for a trip to Brighton?"

step_back_question = step_back_question_gen_chain.invoke(user_question)
```

<Parallel>
<template #en>

When you print `step_back_question`, you should get a response like:

</template>
<template #vi>

Khi bạn in `step_back_question`, bạn sẽ được câu trả lời đại loại như:

</template>
</Parallel>

```python
'What are some general tips for planning a successful trip to a coastal city?'
```

<Parallel>
<template #en>

This generated step-back question can then be used within a RAG architecture to retrieve broader context from the vector store, which can subsequently be provided to the LLM to help synthesize a more complete answer.

</template>
<template #vi>

Câu hỏi step-back sinh ra này sau đó có thể dùng trong kiến trúc RAG để lấy context rộng hơn từ vector store, rồi đưa cho LLM giúp tổng hợp đáp án đầy đủ hơn.

</template>
</Parallel>

## <span class="hh-en">9.3.2 Incorporating Step-Back Question Generation into the RAG Chain</span> <span class="hh-vi">9.3.2 Đưa sinh câu hỏi step-back vào chain RAG</span>

<Parallel>
<template #en>

You can integrate the step-back question generation chain into a RAG workflow, as shown in Listing 9.3.

**Listing 9.3 Integrating Step-Back Question Generation within a RAG Architecture**

</template>
<template #vi>

Bạn có thể tích hợp chain sinh câu hỏi step-back vào workflow RAG như trong liệt kê 9.3.

**Liệt kê 9.3 Tích hợp sinh câu hỏi step-back trong kiến trúc RAG**

</template>
</Parallel>

```python
retriever = uk_granular_collection.as_retriever()

rag_prompt_template = """
Given a question and some context, answer the question.
If you do not know the answer, just say I do not know.

Context: {context}
Question: {question}
"""

rag_prompt = ChatPromptTemplate.from_template(rag_prompt_template)

step_back_question_rag_chain = (
    {
        "context": {"detailed_question": RunnablePassthrough()} | step_back_question_gen_chain | retriever,  # A
        "question": RunnablePassthrough(),  # B
    }
    | rag_prompt
    | llm
    | StrOutputParser()
)
```

<Parallel>
<template #en>

Now, try running the chain:

</template>
<template #vi>

Giờ hãy thử chạy chain:

</template>
</Parallel>

```python
user_question = "Can you give me some tips for a trip to Brighton?"

answer = step_back_question_rag_chain.invoke(user_question)
print(answer)
```

<Parallel>
<template #en>

You should see a synthesized response like this:

</template>
<template #vi>

Bạn sẽ thấy câu trả lời tổng hợp đại loại như sau:

</template>
</Parallel>

```text
Here are some tips for a trip to Brighton:

1. **Stay Safe**: While Brighton is generally safe, be cautious in busy area[...]
2. **Watch for Traffic**: Be mindful of traffic, especially in busy areas.
3. **Valuables**: Take standard precautions with your valuables to avoid the[...]
4. **Homelessness**: Be aware that there may be homeless individuals asking[...]
5. **Beaches**: Lifeguards patrol the beaches from late May to early Septemb[...]
6. **Emergency Contacts**: In case of emergencies related to the sea, call 9[...]
7. **Explore Local Venues**: Enjoy local venues favored by residents for a c[...]
8. **Cultural Areas**: Visit areas like The Lanes and North Laine for a vibr[...]
9. **Stay Informed**: Keep an eye on your surroundings, especially in crowde[...]

Enjoy your trip to Brighton!
```

<Parallel>
<template #en>

This technique offers an alternative to embedding-focused methods, enhancing retrieval by broadening the question itself to improve context. Next, I'll introduce another technique that also optimizes retrieval through question transformation.

</template>
<template #vi>

Kỹ thuật này là một lựa chọn khác ngoài các phương pháp tập trung vào embedding, giúp tăng cường truy hồi bằng cách nới rộng chính câu hỏi để cải thiện context. Tiếp theo, tôi sẽ giới thiệu một kỹ thuật nữa cũng tối ưu truy hồi qua biến đổi câu hỏi.

</template>
</Parallel>
