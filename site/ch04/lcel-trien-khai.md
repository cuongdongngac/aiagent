---
title: "Reimplementing the Engine in LCEL"
description: "Tổ chức engine thành các mini-chain LCEL chạy song song và tóm tắt chương."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Prompt engineering</span><span class=\"nav-en\">Prompt Engineering</span></span>"
  link: "/ch04/prompt-engineering"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Workflow và Agent</span><span class=\"nav-en\">Workflows and Agents</span></span>"
  link: "/ch05/workflow-va-agent"
---

# <span class="hh-en">Reimplementing the Engine in LCEL</span> <span class="hh-vi">Triển khai lại engine bằng LCEL</span>

## <span class="hh-en">4.7 Reimplementing the research summary engine in LCEL</span> <span class="hh-vi">4.7 Triển khai lại engine tóm tắt nghiên cứu bằng LCEL</span>

<Parallel>
<template #en>

The LangChain Expression Language (LCEL) offers a structured approach to organizing the core components of your LLM applications—such as web search, page scraping, and summarization—into an efficient chain or pipeline. This framework not only simplifies the creation of complex workflows from simple elements but also enhances them with advanced features like streaming, parallel execution, and logging. While you got an initial glimpse of LCEL in Chapter 4, this sidebar will provide a more in-depth look at its full capabilities.

</template>
<template #vi>

Ngôn ngữ biểu thức LangChain (LCEL) mang đến cách tiếp cận có cấu trúc để tổ chức các thành phần lõi của ứng dụng LLM — như tìm kiếm web, cào trang và tóm tắt — thành một chain hay pipeline hiệu quả. Framework này không chỉ đơn giản hóa việc tạo workflow phức tạp từ các thành tố đơn giản mà còn tăng cường chúng bằng các tính năng nâng cao như streaming (truyền dần), thực thi song song và ghi log. Dù bạn đã thoáng thấy LCEL ở chương 4, hộp hướng dẫn này sẽ cho cái nhìn sâu hơn về toàn bộ năng lực của nó.

</template>
</Parallel>

<CalloutBox type="note" badge="LangChain Expression Language (LCEL) · Ngôn ngữ biểu thức LangChain">

<Parallel compact>
<template #en>

For those developing LLM applications, using LCEL is highly recommended. It allows you to interact with LLMs and chat models efficiently by creating and executing chains, providing several benefits:

- **Fallback:** Enables adding a fallback action for error handling.
- **Parallel Execution:** Executes independent chain components simultaneously to boost performance.
- **Execution Modes:** Supports developing in synchronous mode and then switching to streaming, batch, or asynchronous execution modes as needed.
- **LangSmith Tracing:** Automatically logs execution steps when upgrading to LangSmith, facilitating debugging and monitoring.

A chain follows the Runnable protocol, meaning it requires the implementation of specific methods like invoke(), stream(), and batch(), including their asynchronous versions. LangChain's framework ensures that its components, such as PromptTemplate and JsonOutputFunctionsParser, adhere to these standards.

For detailed information and examples, visiting the official LCEL documentation is recommended, especially the How To and Cookbook sections: https://python.langchain.com/docs/expression_language/

LCEL streamlines complex chain creation by offering a unified interface (the Runnable protocol), composition tools, and the ability to easily parallelize processes. Though mastering LCEL may require some practice, the effort is rewarding as it significantly enhances application performance and scalability.

</template>
<template #vi>

Với những ai phát triển ứng dụng LLM, dùng LCEL rất được khuyến khích. Nó cho phép bạn tương tác hiệu quả với LLM và mô hình chat bằng cách tạo và thực thi chain, mang lại nhiều lợi ích:

- **Fallback (Dự phòng):** Cho phép thêm hành động dự phòng để xử lý lỗi.
- **Parallel Execution (Thực thi song song):** Chạy đồng thời các thành phần chain độc lập để tăng hiệu năng.
- **Execution Modes (Chế độ thực thi):** Hỗ trợ phát triển ở chế độ đồng bộ rồi chuyển sang streaming, batch hay bất đồng bộ khi cần.
- **LangSmith Tracing (Truy vết LangSmith):** Tự động ghi log các bước thực thi khi nâng cấp lên LangSmith, giúp gỡ lỗi và giám sát.

Một chain tuân theo giao thức Runnable, nghĩa là cần cài đặt các phương thức cụ thể như invoke(), stream() và batch(), gồm cả bản bất đồng bộ. Framework LangChain đảm bảo các thành phần của nó như PromptTemplate và JsonOutputFunctionsParser đều tuân thủ các chuẩn này.

Muốn biết chi tiết và ví dụ, bạn nên ghé tài liệu LCEL chính thức, nhất là các mục How To và Cookbook: https://python.langchain.com/docs/expression_language/

LCEL gọn nhẹ hóa việc tạo chain phức tạp bằng cách cho một giao diện thống nhất (giao thức Runnable), công cụ ghép nối và khả năng song song hóa quy trình dễ dàng. Dù thành thạo LCEL có thể cần luyện tập, công sức bỏ ra xứng đáng vì nó tăng đáng kể hiệu năng và khả năng mở rộng của ứng dụng.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

My chain implementation strategy, shown in <FigRef figs="4.6">Fig. 4.6</FigRef>, involves constructing a mini-chain for each processing step seen earlier and integrating these into a master Web Research chain.

</template>
<template #vi>

Chiến lược cài đặt chain của tôi — minh họa trong <FigRef figs="4.6">Hình 4.6</FigRef> — gồm dựng một mini-chain cho mỗi bước xử lý đã thấy rồi tích hợp chúng thành một chain Web Research chủ.

</template>
</Parallel>

<figure id="fig-4-6" data-figs="4.6">
  <img src="/figs/ch04/fig-4-6.jpg" alt="Fig. 4.6 Architecture of the chain-based engine" />
  <figcaption><strong>Fig. 4.6</strong> Architecture of the chain-based research summarization engine: Each step of the process is re-implemented as a mini-chain; all mini-chains are assembled into a master Web Research chain.<br><strong>Hình 4.6</strong> Kiến trúc engine tóm tắt nghiên cứu dạng chain: Mỗi bước của quy trình được cài đặt lại thành một mini-chain; mọi mini-chain được ráp thành một chain Web Research chủ.</figcaption>
</figure>

<Parallel>
<template #en>

This master Web Research chain handles the entire process, as shown in <FigRef figs="4.5">Fig. 4.5</FigRef>, which illustrates the architecture of the chain-based research summarization engine. Each processing step is implemented as a mini-chain, all integrated into the master Web Research chain:

- **Assistant Instructions chain:** This chain selects the best research assistant from available options to answer the user's question. It also creates the system prompt that defines the assistant's skills and purpose.
- **Web Searches chain:** This chain generates multiple web searches based on the user's question. It provides context from different perspectives or breaks down complex queries into simpler ones.
- **Search and Summarization chain:** This chain performs web searches, retrieves URLs from search results, scrapes the relevant web pages, and summarizes the content of each page.
- **Research Report chain:** The final chain synthesizes the answer using the original question and the summaries generated from the search results.

The Search and Summarization chain, detailed in <FigRef figs="4.7">Fig. 4.7</FigRef>, is itself a composite of three chains: one for web search, one for scraping and summarizing web pages, and one for compiling summaries into a single text block.

</template>
<template #vi>

Chain Web Research chủ này xử lý toàn bộ quy trình, như minh họa trong <FigRef figs="4.5">Hình 4.5</FigRef> về kiến trúc engine tóm tắt nghiên cứu dạng chain. Mỗi bước xử lý được cài đặt thành một mini-chain, tất cả tích hợp vào chain Web Research chủ:

- **Assistant Instructions chain (chain chỉ dẫn trợ lý):** Chain này chọn trợ lý nghiên cứu tốt nhất trong các lựa chọn để trả lời câu hỏi người dùng. Nó cũng tạo system prompt định nghĩa kỹ năng và mục đích của trợ lý.
- **Web Searches chain (chain tìm kiếm web):** Chain này sinh nhiều web search dựa trên câu hỏi người dùng. Nó cung cấp context từ nhiều góc nhìn hoặc tách truy vấn phức tạp thành truy vấn đơn giản hơn.
- **Search and Summarization chain (chain tìm kiếm và tóm tắt):** Chain này tìm kiếm web, lấy URL từ kết quả tìm kiếm, cào các trang web liên quan rồi tóm tắt nội dung từng trang.
- **Research Report chain (chain báo cáo nghiên cứu):** Chain cuối tổng hợp đáp án dùng câu hỏi gốc và các bản tóm tắt sinh từ kết quả tìm kiếm.

Chain Search and Summarization — chi tiết trong <FigRef figs="4.7">Hình 4.7</FigRef> — bản thân là tổ hợp của ba chain: một chain tìm kiếm web, một chain cào và tóm tắt trang web, và một chain biên soạn các bản tóm tắt thành một khối text duy nhất.

</template>
</Parallel>

<figure id="fig-4-7" data-figs="4.7">
  <img src="/figs/ch04/fig-4-7.jpg" alt="Fig. 4.7 Search and Summarization chain" />
  <figcaption><strong>Fig. 4.7</strong> The Search and Summarization chain is made up of three chains: a web search chain, a scraping and summarization chain, and a summary compilation chain.<br><strong>Hình 4.7</strong> Chain Search and Summarization gồm ba chain: một chain tìm kiếm web, một chain cào và tóm tắt, và một chain biên soạn tóm tắt.</figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="4.7">Fig. 4.7</FigRef> shows the Search and Summarization chain, which combines three separate chains: one for web searches, another for scraping and summarizing web content, and a third for merging these summaries into a single text block. Reimplementing this process into chains, as shown in <FigRef figs="4.8">Fig. 4.8</FigRef>, allows for parallel execution, significantly improving efficiency compared to the sequential approach in <FigRef figs="4.6">Fig. 4.6</FigRef>.

</template>
<template #vi>

<FigRef figs="4.7">Hình 4.7</FigRef> cho thấy chain Search and Summarization vốn gộp ba chain riêng: một chain tìm kiếm web, một chain cào và tóm tắt nội dung web, và chain thứ ba gộp các bản tóm tắt thành một khối text duy nhất. Cài đặt lại quy trình này thành chain — như minh họa trong <FigRef figs="4.8">Hình 4.8</FigRef> — cho phép thực thi song song, cải thiện hiệu quả đáng kể so với cách tuần tự trong <FigRef figs="4.6">Hình 4.6</FigRef>.

</template>
</Parallel>

<figure id="fig-4-8" data-figs="4.8">
  <img src="/figs/ch04/fig-4-8.jpg" alt="Fig. 4.8 Parallelization in the engine" />
  <figcaption><strong>Fig. 4.8</strong> Chain architectural diagram showing how parallelization is applied in the research summarization engine, highlighting the execution of separate chain instances in parallel for efficiency.<br><strong>Hình 4.8</strong> Biểu đồ kiến trúc chain cho thấy song song hóa được áp dụng ra sao trong engine tóm tắt nghiên cứu, nhấn mạnh việc thực thi song song các thực thể chain riêng lẻ để tăng hiệu quả.</figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="4.7">Fig. 4.7</FigRef> highlights parallelization at two key stages:

1. A separate instance of the Search and Summarization chain is created and executed simultaneously for each web search initiated by the Web Searches chain.
2. For each search result generated by the Search Result URLs chain, an individual Search Result Text and Summary chain instance is launched to run in parallel.

With this overview of the chain-based approach, we'll now explore the individual "mini chains," starting with the "Assistant Instructions" chain.

</template>
<template #vi>

<FigRef figs="4.7">Hình 4.7</FigRef> nhấn mạnh song song hóa ở hai giai đoạn then chốt:

1. Một thực thể riêng của chain Search and Summarization được tạo và thực thi đồng thời cho mỗi web search do chain Web Searches khởi xướng.
2. Với mỗi kết quả tìm kiếm do chain Search Result URLs sinh ra, một thực thể chain Search Result Text and Summary riêng lẻ được khởi động để chạy song song.

Đã có cái nhìn tổng quan về cách tiếp cận dạng chain, giờ ta sẽ khám phá từng "mini-chain", bắt đầu với chain "Assistant Instructions".

</template>
</Parallel>

### <span class="hh-en">4.7.1 Assistant Instructions chain</span> <span class="hh-vi">4.7.1 Chain Assistant Instructions</span>

<Parallel>
<template #en>

To begin processing a research question, the first task is to determine the most relevant research assistant and their prompt instructions. This is handled by the assistant_instructions_chain, as shown below. Place this code in a file named chain_1_1.py:

```python
from llm_models import get_llm
from prompts import (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE,
)
from langchain.schema.output_parser import StrOutputParser

assistant_instructions_chain = (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE | get_llm()
)
```

For those new to LCEL syntax, the flow here is straightforward: the selection prompt feeds into the LLM, which then selects a research assistant based on the user's question.

To test this setup, use the following script, saved as chain_try_1_1.py:

```python
from chain_1_1 import assistant_instructions_chain

question = 'What can I see and do in the Spanish town of Astorga?'

assistant_instructions = assistant_instructions_chain.invoke(question)
print(assistant_instructions)
```

Running this code will produce output similar to what was shown in section 4.6.4, detailing the assistant type, instructions, and the user question (the output will come after a few seconds, and the metadata might look slightly different from what I have reported here):

```python
content='{\n "assistant_type": "Tour guide assistant",\n "assistant_instructions": "You are a world-travelled AI tour guide assistant. ..."}'
```

While you could manually extract the needed output from the content property, using LCEL offers a more efficient approach. By adding a StrOutputParser() block to your chain, you can automatically extract the LLM's response directly from the content property. Update the chain accordingly and save it as chain_1_2.py.

```python
from llm_models import get_llm
from utilities import to_obj
from prompts import (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE,
)
from langchain.schema.runnable import RunnablePassthrough
from langchain.schema.output_parser import StrOutputParser

assistant_instructions_chain = (
    {'user_question': RunnablePassthrough()}
    | ASSISTANT_SELECTION_PROMPT_TEMPLATE | get_llm() | StrOutputParser() | to_obj
)
```

This updated version introduces several enhancements:

- While the ASSISTANT_SELECTION_PROMPT_TEMPLATE automatically matches the input text question to the {user_question} field (refer back to section 4.5.1 for a refresh on {user_question}), it's safer to explicitly map the input question to a user_question property in a Python dictionary using the RunnablePassthrough() function, which binds the external input to the user_question variable through an unnamed parameter. This is also beneficial as this piece of information is important for subsequent steps.
- The StrOutputParser() block extracts text from the LLM's content property, simplifying output handling.
- The response is converted to a Python dictionary by to_obj(), making it easier to work with in the chain.

Test the revised chain with this script, saved as chain_try_1_2.py:

```python
from chain_1_2 import assistant_instructions_chain
question = 'What can I see and do in the Spanish town of Astorga?'

assistant_instructions_dict = assistant_instructions_chain.invoke(question)
print(assistant_instructions_dict)
```

Running this should produce the expected output:

```python
{'assistant_type': 'Tour guide assistant', 'assistant_instructions': 'You are a world-travelled AI tour guide assistant. ...'}
```

</template>
<template #vi>

Để bắt đầu xử lý một câu hỏi nghiên cứu, việc đầu tiên là xác định trợ lý nghiên cứu liên quan nhất cùng chỉ dẫn prompt của họ. Việc này do assistant_instructions_chain đảm nhiệm như dưới đây. Hãy đặt code này vào file tên chain_1_1.py:

```python
from llm_models import get_llm
from prompts import (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE,
)
from langchain.schema.output_parser import StrOutputParser

assistant_instructions_chain = (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE | get_llm()
)
```

Với ai mới làm quen cú pháp LCEL, luồng ở đây rất thẳng: prompt lựa chọn đưa vào LLM, rồi LLM chọn một trợ lý nghiên cứu dựa trên câu hỏi người dùng.

Để thử thiết lập này, hãy dùng script sau, lưu thành chain_try_1_1.py:

```python
from chain_1_1 import assistant_instructions_chain

question = 'What can I see and do in the Spanish town of Astorga?'

assistant_instructions = assistant_instructions_chain.invoke(question)
print(assistant_instructions)
```

Chạy code này sẽ cho output tương tự như ở mục 4.6.4, ghi chi tiết loại trợ lý, chỉ dẫn và câu hỏi người dùng (output sẽ tới sau vài giây, và metadata có thể trông hơi khác những gì tôi ghi ở đây):

```python
content='{\n "assistant_type": "Tour guide assistant",\n "assistant_instructions": "You are a world-travelled AI tour guide assistant. ..."}'
```

Dù bạn có thể trích thủ công output cần từ thuộc tính content, dùng LCEL cho cách hiệu quả hơn. Bằng cách thêm khối StrOutputParser() vào chain, bạn có thể tự động trích câu trả lời của LLM thẳng từ thuộc tính content. Hãy cập nhật chain tương ứng rồi lưu thành chain_1_2.py.

```python
from llm_models import get_llm
from utilities import to_obj
from prompts import (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE,
)
from langchain.schema.runnable import RunnablePassthrough
from langchain.schema.output_parser import StrOutputParser

assistant_instructions_chain = (
    {'user_question': RunnablePassthrough()}
    | ASSISTANT_SELECTION_PROMPT_TEMPLATE | get_llm() | StrOutputParser() | to_obj
)
```

Bản cập nhật này mang vài cải tiến:

- Dù ASSISTANT_SELECTION_PROMPT_TEMPLATE tự khớp câu hỏi text đầu vào với trường {user_question} (hãy xem lại mục 4.5.1 để nhớ về {user_question}), việc ánh xạ tường minh câu hỏi đầu vào thành thuộc tính user_question trong dictionary Python bằng hàm RunnablePassthrough() — vốn gắn input ngoài vào biến user_question qua một tham số không tên — vẫn an toàn hơn. Việc này cũng có lợi vì mẩu thông tin này quan trọng cho các bước sau.
- Khối StrOutputParser() trích text từ thuộc tính content của LLM, đơn giản hóa xử lý output.
- Câu trả lời được chuyển thành dictionary Python bởi to_obj(), giúp làm việc trong chain dễ hơn.

Hãy thử chain đã sửa bằng script này, lưu thành chain_try_1_2.py:

```python
from chain_1_2 import assistant_instructions_chain
question = 'What can I see and do in the Spanish town of Astorga?'

assistant_instructions_dict = assistant_instructions_chain.invoke(question)
print(assistant_instructions_dict)
```

Chạy lệnh này sẽ cho output mong đợi:

```python
{'assistant_type': 'Tour guide assistant', 'assistant_instructions': 'You are a world-travelled AI tour guide assistant. ...'}
```

</template>
</Parallel>

### <span class="hh-en">4.7.2 Web Searches chain</span> <span class="hh-vi">4.7.2 Chain Web Searches</span>

<Parallel>
<template #en>

After the LLM selects the appropriate research assistant and details their role, you can prompt the LLM to generate web searches related to the user's query. Use the code below, saved as chain_2_1.py, for this step:

**Listing 4.6 Web Searches chain for rewriting the user query into web searches**

```python
from llm_models import get_llm
from utilities import to_obj
from prompts import (
    WEB_SEARCH_PROMPT_TEMPLATE
)
from langchain.schema.output_parser import StrOutputParser
from langchain.schema.runnable import RunnableLambda

NUM_SEARCH_QUERIES = 2

web_searches_chain = (
    RunnableLambda(lambda x:
        {
            'assistant_instructions': x['assistant_instructions'],
            'num_search_queries': NUM_SEARCH_QUERIES,
            'user_question': x['user_question']
        }
    )
    | WEB_SEARCH_PROMPT_TEMPLATE | get_llm() | StrOutputParser() | to_obj
)
```

This implementation uses a RunnableLambda block to process input from the previous chain, transforming it into the format needed by WEB_SEARCH_PROMPT_TEMPLATE. The chain then continues similarly to previous examples.

To test this chain, you can use the following script, saved as chain_try_2_1:

**Listing 4.7 Script to test the Web Searches chain**

```python
from utilities import to_obj
from chain_2_1 import web_searches_chain

# test chain invocation
assistant_instruction_str = '{"assistant_type": "Tour guide assistant", "assistant_instructions": "You are a world-travelled AI tour guide assistant. ...", "user_question": "What can I see and do in the Spanish town of Astorga?"}'
assistant_instruction_dict = to_obj(assistant_instruction_str)
web_searches_list = web_searches_chain.invoke(assistant_instruction_dict)
print(web_searches_list)
```

This script uses a mock input in assistant_instruction_str to mimic the output from the Assistant Instructions chain, testing the chain's response to this input.

Expected output:

```python
[{'search_query': 'Things to do in Astorga Spain', 'user_question': 'What can I see and do in the Spanish town of Astorga?'}, ...]
```

With the web searches now generated, you can now proceed to the Search and Summarization chain.

</template>
<template #vi>

Sau khi LLM chọn đúng trợ lý nghiên cứu và ghi chi tiết vai trò của họ, bạn có thể ra prompt cho LLM sinh web search liên quan tới truy vấn người dùng. Hãy dùng code dưới đây, lưu thành chain_2_1.py, cho bước này:

**Liệt kê 4.6 Chain Web Searches viết lại truy vấn người dùng thành web search**

```python
from llm_models import get_llm
from utilities import to_obj
from prompts import (
    WEB_SEARCH_PROMPT_TEMPLATE
)
from langchain.schema.output_parser import StrOutputParser
from langchain.schema.runnable import RunnableLambda

NUM_SEARCH_QUERIES = 2

web_searches_chain = (
    RunnableLambda(lambda x:
        {
            'assistant_instructions': x['assistant_instructions'],
            'num_search_queries': NUM_SEARCH_QUERIES,
            'user_question': x['user_question']
        }
    )
    | WEB_SEARCH_PROMPT_TEMPLATE | get_llm() | StrOutputParser() | to_obj
)
```

Cài đặt này dùng khối RunnableLambda để xử lý input từ chain trước, biến nó thành định dạng mà WEB_SEARCH_PROMPT_TEMPLATE cần. Chain sau đó tiếp diễn tương tự các ví dụ trước.

Để thử chain này, bạn có thể dùng script sau, lưu thành chain_try_2_1:

**Liệt kê 4.7 Script thử chain Web Searches**

```python
from utilities import to_obj
from chain_2_1 import web_searches_chain

# test chain invocation
assistant_instruction_str = '{"assistant_type": "Tour guide assistant", "assistant_instructions": "You are a world-travelled AI tour guide assistant. ...", "user_question": "What can I see and do in the Spanish town of Astorga?"}'
assistant_instruction_dict = to_obj(assistant_instruction_str)
web_searches_list = web_searches_chain.invoke(assistant_instruction_dict)
print(web_searches_list)
```

Script này dùng input giả trong assistant_instruction_str để bắt chước output từ chain Assistant Instructions, nhằm thử phản ứng của chain với input này.

Output mong đợi:

```python
[{'search_query': 'Things to do in Astorga Spain', 'user_question': 'What can I see and do in the Spanish town of Astorga?'}, ...]
```

Đã sinh xong web search, giờ bạn có thể sang chain Search and Summarization.

</template>
</Parallel>

### <span class="hh-en">4.7.3 Search and Summarization chain</span> <span class="hh-vi">4.7.3 Chain Search and Summarization</span>

<Parallel>
<template #en>

The Search and Summarization chain is designed to perform a web search based on a query from the previous chain, retrieve URLs from the search results, scrape the corresponding web pages, and then summarize each page. As shown in <FigRef figs="4.5">Fig. 4.5</FigRef>, this process is broken down into smaller sub-chains:

- Search result URLs chain
- Search result Text and Summary chain
- Joined summary chain

We'll begin by building these sub-chains, starting with the Search Result URLs chain.

**Search result URLs chain**

This sub-chain carries out a web search, retrieving a specific number of URLs from the search results. Save the following code as chain_3_1.py:

**Listing 4.8 Search and Summarization chain**

```python
from web_searching import web_search
from langchain.schema.runnable import RunnableLambda

NUM_SEARCH_RESULTS_PER_QUERY = 3

search_result_urls_chain = (
    RunnableLambda(lambda x:

        [
            {
                'result_url': url,
                'search_query': x['search_query'],
                'user_question': x['user_question']
            }
            for url in web_search(web_query=x['search_query'],
                                  num_results=NUM_SEARCH_RESULTS_PER_QUERY)
        ]
    )
)
```

A couple of key points to highlight:

- A lambda function is used to pass the web_query parameter to the web_search() function. This function also formats the output as a list of dictionaries, each containing the resulting URL along with data from the previous chain, such as the search query and the original user question. These elements will be useful in subsequent stages.
- The lambda function receives its input from the output of the previous chain, specifically the Web Searches chain.

To test this sub-chain, we'll use simulated input that mirrors what would come from the Web Searches chain. Save the testing code in a file named chain_try_3_1.py:

**Listing 4.9 Script to test the Search and Summarization chain**

```python
from utilities import to_obj
from chain_3_1 import search_result_urls_chain

# test chain invocation
web_search_str = '{"search_query": "Astorga Spain attractions", "user_question": "What can I see and do in the Spanish town of Astorga?"}'
web_search_dict = to_obj(web_search_str)
result_urls_list = search_result_urls_chain.invoke(web_search_dict)
print(result_urls_list)
```

After executing it, you should see output similar to this:

```python
[{'result_url': 'https://loveatfirstadventure.com/astorga-spain/', 'search_query': 'Astorga Spain attractions', ...}]
```

**Search Result Text and Summary chain**

The Search Result Text and Summary sub-chain handles a URL from the previous sub-chain by:

- Scraping the webpage's text using the provided URL.
- Generating a summary of the scraped text.
- Incorporating the source URL into the summary.

These steps are effectively implemented in the following code, which should be saved as chain_4_1.py:

**Listing 4.10 Search Result Text and Summary chain**

```python
from llm_models import get_llm
from web_scraping import web_scrape
from langchain.schema.output_parser import StrOutputParser
from langchain.schema.runnable import RunnableLambda, RunnableParallel
from prompts import (
    SUMMARY_PROMPT_TEMPLATE
)

RESULT_TEXT_MAX_CHARACTERS = 10000

search_result_text_and_summary_chain = (
    RunnableLambda(lambda x:
        {
            'search_result_text': web_scrape(url=x['result_url'])[:RESULT_TEXT_MAX_CHARACTERS],
            'result_url': x['result_url'],
            'search_query': x['search_query'],
            'user_question': x['user_question']
        }
    )
    | RunnableParallel (
        {
            'text_summary': SUMMARY_PROMPT_TEMPLATE | get_llm() | StrOutputParser(),
            'result_url': lambda x: x['result_url'],
            'user_question': lambda x: x['user_question']
        }
    )
    | RunnableLambda(lambda x:
        {
            'summary': f"Source Url: {x['result_url']}\nSummary: {x['text_summary']}",
            'user_question': x['user_question']
        }
    )
)
```

The code follows the conventions established in previous chains, and you might recall the purpose of RunnableParallel from Chapter 3. The RunnableParallel block allows for the simultaneous execution of an inner chain (next to text_summary) along with other operations (in this case, two lambda functions) that depend on the same input, which comes from the initial RunnableLambda block.

To execute this chain, save the following script as chain_try_4_1.py:

**Listing 4.11 Script to test the Search Result Text and Summary chain**

```python
from utilities import to_obj
from chain_4_1 import search_result_text_and_summary_chain

# test chain invocation
result_url_str = '{"result_url": "https://citiesandattractions.com/spain/astorga-spain-uncovering-hidden-gems", "search_query": "Astorga attractions", "user_question": "What can I see and do in the Spanish town of Astorga?"}'
result_url_dict = to_obj(result_url_str)

search_text_summary = search_result_text_and_summary_chain.invoke(result_url_dict)
print(search_text_summary)
```

You will get output similar to this:

```python
{'summary': 'Source Url: https://citiesandattractions.com/spain/astorga-spain-uncovering-hidden-gems\nSummary: Astorga is a municipality […]', 'user_question': 'What can I see and do in the Spanish town of Astorga?'}
```

**Assembling the Search and Summarization chain**

We've now assembled all the key components to build the Search and Summarization chain. Before diving into the LCEL implementation, take a moment to review <FigRef figs="4.9">Fig. 4.9</FigRef>. This diagram provides a clearer understanding of the process compared to the earlier <FigRef figs="4.7">Fig. 4.7</FigRef>.

</template>
<template #vi>

Chain Search and Summarization được thiết kế để tìm kiếm web dựa trên truy vấn từ chain trước, lấy URL từ kết quả tìm kiếm, cào các trang web tương ứng rồi tóm tắt từng trang. Như minh họa trong <FigRef figs="4.5">Hình 4.5</FigRef>, quy trình này được tách thành các sub-chain nhỏ hơn:

- Search result URLs chain (chain URL kết quả tìm kiếm)
- Search result Text and Summary chain (chain text và tóm tắt kết quả tìm kiếm)
- Joined summary chain (chain gộp tóm tắt)

Ta sẽ bắt đầu bằng việc dựng các sub-chain này, trước hết là chain Search Result URLs.

**Search result URLs chain**

Sub-chain này thực hiện tìm kiếm web, lấy một số URL nhất định từ kết quả tìm kiếm. Hãy lưu code sau thành chain_3_1.py:

**Liệt kê 4.8 Chain Search and Summarization**

```python
from web_searching import web_search
from langchain.schema.runnable import RunnableLambda

NUM_SEARCH_RESULTS_PER_QUERY = 3

search_result_urls_chain = (
    RunnableLambda(lambda x:

        [
            {
                'result_url': url,
                'search_query': x['search_query'],
                'user_question': x['user_question']
            }
            for url in web_search(web_query=x['search_query'],
                                  num_results=NUM_SEARCH_RESULTS_PER_QUERY)
        ]
    )
)
```

Vài điểm chính cần nhấn mạnh:

- Một hàm lambda được dùng để truyền tham số web_query cho hàm web_search(). Hàm này cũng định dạng output thành danh sách dictionary, mỗi cái chứa URL kết quả cùng dữ liệu từ chain trước như truy vấn tìm kiếm và câu hỏi gốc của người dùng. Các thành tố này sẽ hữu ích ở các giai đoạn sau.
- Hàm lambda nhận input từ output của chain trước, cụ thể là chain Web Searches.

Để thử sub-chain này, ta sẽ dùng input mô phỏng giống thứ mà chain Web Searches sẽ cho ra. Hãy lưu code thử nghiệm vào file tên chain_try_3_1.py:

**Liệt kê 4.9 Script thử chain Search and Summarization**

```python
from utilities import to_obj
from chain_3_1 import search_result_urls_chain

# test chain invocation
web_search_str = '{"search_query": "Astorga Spain attractions", "user_question": "What can I see and do in the Spanish town of Astorga?"}'
web_search_dict = to_obj(web_search_str)
result_urls_list = search_result_urls_chain.invoke(web_search_dict)
print(result_urls_list)
```

Thực thi xong, bạn sẽ thấy output tương tự thế này:

```python
[{'result_url': 'https://loveatfirstadventure.com/astorga-spain/', 'search_query': 'Astorga Spain attractions', ...}]
```

**Search Result Text and Summary chain**

Sub-chain Search Result Text and Summary xử lý một URL từ sub-chain trước bằng cách:

- Cào text trang web bằng URL được cho.
- Sinh bản tóm tắt của text đã cào.
- Đưa URL nguồn vào bản tóm tắt.

Các bước này được cài đặt hiệu quả trong code sau, cần lưu thành chain_4_1.py:

**Liệt kê 4.10 Chain Search Result Text and Summary**

```python
from llm_models import get_llm
from web_scraping import web_scrape
from langchain.schema.output_parser import StrOutputParser
from langchain.schema.runnable import RunnableLambda, RunnableParallel
from prompts import (
    SUMMARY_PROMPT_TEMPLATE
)

RESULT_TEXT_MAX_CHARACTERS = 10000

search_result_text_and_summary_chain = (
    RunnableLambda(lambda x:
        {
            'search_result_text': web_scrape(url=x['result_url'])[:RESULT_TEXT_MAX_CHARACTERS],
            'result_url': x['result_url'],
            'search_query': x['search_query'],
            'user_question': x['user_question']
        }
    )
    | RunnableParallel (
        {
            'text_summary': SUMMARY_PROMPT_TEMPLATE | get_llm() | StrOutputParser(),
            'result_url': lambda x: x['result_url'],
            'user_question': lambda x: x['user_question']
        }
    )
    | RunnableLambda(lambda x:
        {
            'summary': f"Source Url: {x['result_url']}\nSummary: {x['text_summary']}",
            'user_question': x['user_question']
        }
    )
)
```

Code tuân theo các quy ước đã lập ở các chain trước, và bạn có thể còn nhớ mục đích của RunnableParallel từ chương 3. Khối RunnableParallel cho phép thực thi đồng thời một chain trong (cạnh text_summary) cùng các thao tác khác (ở đây là hai hàm lambda) vốn cùng phụ thuộc một input đến từ khối RunnableLambda đầu tiên.

Để thực thi chain này, hãy lưu script sau thành chain_try_4_1.py:

**Liệt kê 4.11 Script thử chain Search Result Text and Summary**

```python
from utilities import to_obj
from chain_4_1 import search_result_text_and_summary_chain

# test chain invocation
result_url_str = '{"result_url": "https://citiesandattractions.com/spain/astorga-spain-uncovering-hidden-gems", "search_query": "Astorga attractions", "user_question": "What can I see and do in the Spanish town of Astorga?"}'
result_url_dict = to_obj(result_url_str)

search_text_summary = search_result_text_and_summary_chain.invoke(result_url_dict)
print(search_text_summary)
```

Bạn sẽ được output tương tự thế này:

```python
{'summary': 'Source Url: https://citiesandattractions.com/spain/astorga-spain-uncovering-hidden-gems\nSummary: Astorga is a municipality […]', 'user_question': 'What can I see and do in the Spanish town of Astorga?'}
```

**Ráp chain Search and Summarization**

Giờ ta đã ráp đủ mọi thành phần chính để xây chain Search and Summarization. Trước khi lặn vào cài đặt LCEL, hãy dành chút thời gian xem lại <FigRef figs="4.9">Hình 4.9</FigRef>. Biểu đồ này cho hiểu biết rõ hơn về quy trình so với <FigRef figs="4.7">Hình 4.7</FigRef> trước đó.

</template>
</Parallel>

<figure id="fig-4-9" data-figs="4.9">
  <img src="/figs/ch04/fig-4-9.jpg" alt="Fig. 4.9 Enhanced Search and Summarization chain" />
  <figcaption><strong>Fig. 4.9</strong> Enhanced Search and Summarization chain diagram: The Search Result URLs chain generates multiple URLs; each URL initiates an instance of the Result Text and Summary chain, which in turn produces a corresponding summary. These summaries are then consolidated into a single text string by the Joined Summary chain.<br><strong>Hình 4.9</strong> Biểu đồ chain Search and Summarization tăng cường: Chain Search Result URLs sinh nhiều URL; mỗi URL khởi động một thực thể chain Result Text and Summary để cho ra bản tóm tắt tương ứng. Các bản tóm tắt này sau đó được hợp nhất thành một chuỗi text duy nhất bởi chain Joined Summary.</figcaption>
</figure>

<Parallel>
<template #en>

As illustrated in <FigRef figs="4.9">Fig. 4.9</FigRef>, the Search Result URLs chain generates multiple URLs, each of which triggers an instance of the Result Text and Summary chain. These instances run in parallel, each producing a summary for its respective web page. The Joined Summary chain then consolidates these summaries into a single text block.

To implement this process, place the necessary code in a file named chain_5_1.py:

**Listing 4.12 Search and Summarization chain**

```python
from llm_models import get_llm
from prompts import (
    RESEARCH_REPORT_PROMPT_TEMPLATE
)
from chain_1_2 import assistant_instructions_chain
from chain_2_1 import web_searches_chain
from chain_3_1 import search_result_urls_chain
from chain_4_1 import search_result_text_and_summary_chain

from langchain.schema.output_parser import StrOutputParser
from langchain.schema.runnable import RunnableLambda

search_and_summarization_chain = (
    search_result_urls_chain
    | search_result_text_and_summary_chain.map() # parallelize for each url
    | RunnableLambda(lambda x:
        {
            'summary': '\n'.join([i['summary'] for i in x]),
            'user_question': x[0]['user_question'] if len(x) > 0 else ''
        })
)
```

The map() operator triggers multiple instances of the Result Text and Summary chain, one for each dictionary from the Search Result URLs chain containing a URL. This allows each instance to run simultaneously.

Additionally, the Joined Summaries sub-chain is integrated directly within the larger Search and Summarization chain rather than as a separate entity. This sub-chain merges summaries from each instance of the Result Text and Summary chain, functioning as a core part of the overall process.

With these components in place, you're ready to complete the Web Research chain.

</template>
<template #vi>

Như minh họa trong <FigRef figs="4.9">Hình 4.9</FigRef>, chain Search Result URLs sinh nhiều URL, mỗi URL kích hoạt một thực thể chain Result Text and Summary. Các thực thể này chạy song song, mỗi cái cho ra bản tóm tắt của trang web tương ứng. Chain Joined Summary sau đó hợp nhất các bản tóm tắt thành một khối text duy nhất.

Để cài đặt quy trình này, hãy đặt code cần thiết vào file tên chain_5_1.py:

**Liệt kê 4.12 Chain Search and Summarization**

```python
from llm_models import get_llm
from prompts import (
    RESEARCH_REPORT_PROMPT_TEMPLATE
)
from chain_1_2 import assistant_instructions_chain
from chain_2_1 import web_searches_chain
from chain_3_1 import search_result_urls_chain
from chain_4_1 import search_result_text_and_summary_chain

from langchain.schema.output_parser import StrOutputParser
from langchain.schema.runnable import RunnableLambda

search_and_summarization_chain = (
    search_result_urls_chain
    | search_result_text_and_summary_chain.map() # parallelize for each url
    | RunnableLambda(lambda x:
        {
            'summary': '\n'.join([i['summary'] for i in x]),
            'user_question': x[0]['user_question'] if len(x) > 0 else ''
        })
)
```

Toán tử map() kích hoạt nhiều thực thể chain Result Text and Summary, một thực thể cho mỗi dictionary chứa URL từ chain Search Result URLs. Nhờ đó mỗi thực thể chạy đồng thời.

Ngoài ra, sub-chain Joined Summaries được tích hợp thẳng trong chain Search and Summarization lớn hơn thay vì đứng riêng. Sub-chain này gộp các bản tóm tắt từ mỗi thực thể chain Result Text and Summary, hoạt động như phần lõi của toàn bộ quy trình.

Đã có các thành phần này, bạn sẵn sàng hoàn thiện chain Web Research.

</template>
</Parallel>

### <span class="hh-en">4.7.4 Web Research chain</span> <span class="hh-vi">4.7.4 Chain Web Research</span>

<Parallel>
<template #en>

Before diving into the implementation, let's take a look at <FigRef figs="4.10">Fig. 4.10</FigRef> for a detailed overview of the Web Research chain, building on what we introduced in <FigRef figs="4.8">Fig. 4.8</FigRef>, similar to our approach with the Search and Summarization chain.

</template>
<template #vi>

Trước khi lặn vào cài đặt, ta hãy xem <FigRef figs="4.10">Hình 4.10</FigRef> để có cái nhìn chi tiết về chain Web Research, xây trên những gì ta đã giới thiệu trong <FigRef figs="4.8">Hình 4.8</FigRef> — tương tự cách ta làm với chain Search and Summarization.

</template>
</Parallel>

<figure id="fig-4-10" data-figs="4.10">
  <img src="/figs/ch04/fig-4-10.jpg" alt="Fig. 4.10 Web Research chain" />
  <figcaption><strong>Fig. 4.10</strong> Web Research chain: This illustrates how each web search initiated by the Web Searches chain triggers a separate instance of the Search and Summarization chain. These instances operate concurrently, each producing a summary. These summaries are then compiled by the Research Report chain into the comprehensive final research report.<br><strong>Hình 4.10</strong> Chain Web Research: Hình minh họa mỗi web search do chain Web Searches khởi xướng kích hoạt một thực thể riêng của chain Search and Summarization ra sao. Các thực thể này vận hành đồng thời, mỗi cái cho ra một bản tóm tắt. Các bản tóm tắt sau đó được chain Research Report biên soạn thành báo cáo nghiên cứu cuối toàn diện.</figcaption>
</figure>

<Parallel>
<template #en>

As shown in <FigRef figs="4.10">Fig. 4.10</FigRef>, web searches from the Web Searches chain trigger multiple instances of the Search and Summarization chains to run in parallel. Each chain generates a summary for a specific web search, and these summaries are then combined by the Research Report chain to create the final research report.

The LCEL implementation of this process is outlined below, to be added to the chain_5_1.py file:

**Listing 4.13 Web Research chain**

```python
web_research_chain = (
    assistant_instructions_chain
    | web_searches_chain
    | search_and_summarization_chain.map() # parallelize for each web search
    | RunnableLambda(lambda x:
        {
            'research_summary': '\n\n'.join([i['summary'] for i in x]),

            'user_question': x[0]['user_question'] if len(x) > 0 else ''
        })
    | RESEARCH_REPORT_PROMPT_TEMPLATE | get_llm() | StrOutputParser()
)
```

This setup follows the same logic as the Search and Summarization chain. The map() operator is used here to initiate multiple instances of the Search and Summarization sub-chain, allowing them to run concurrently. The Research Report chain is then integrated as part of the overall Web Research chain.

To test the Web Research chain, use the following script, saving it as chain_try_5_1.py:

**Listing 4.14 Script to test Web Research chain**

```python
from chain_5_1 import web_research_chain

# test chain invocation
question = 'What can I see and do in the Spanish town of Astorga?'

web_research_report = web_research_chain.invoke(question)
print(web_research_report)
```

After running this, you'll get a research report formatted in Markdown, as specified by the prompt. Note, the example report is shortened here for brevity:

```text
# Introduction
Astorga, a small town in northwestern Spain, may not be on everyone's travel […]
stunning architecture, delicious local cuisine, and natural beauty, there is […]
along with practical information for planning a trip to this charming Spanish town […]

# History of Astorga
Astorga's history dates back to the ancient Roman settlement of Asturica Augusta […]
Christians. It has also been the site of many violent campaigns, including the […]
# Top Attractions in Astorga
## Episcopal Palace
One of the most iconic …
```

Congratulations! You've built an LCEL-based chain that integrates sub-chains, inline chains, lambda functions, and parallelization. This hands-on experience will make it easier for you to create your own LCEL chains. I recommend taking some time to experiment with the different chains in this application. Adjust the prompts, change the number of queries generated, or tailor the application to a specific type of web research you have in mind.

</template>
<template #vi>

Như minh họa trong <FigRef figs="4.10">Hình 4.10</FigRef>, các web search từ chain Web Searches kích hoạt nhiều thực thể chain Search and Summarization chạy song song. Mỗi chain sinh một bản tóm tắt cho một web search cụ thể, rồi các bản tóm tắt này được chain Research Report gộp lại thành báo cáo nghiên cứu cuối cùng.

Cài đặt LCEL của quy trình này phác thảo dưới đây, cần thêm vào file chain_5_1.py:

**Liệt kê 4.13 Chain Web Research**

```python
web_research_chain = (
    assistant_instructions_chain
    | web_searches_chain
    | search_and_summarization_chain.map() # parallelize for each web search
    | RunnableLambda(lambda x:
        {
            'research_summary': '\n\n'.join([i['summary'] for i in x]),

            'user_question': x[0]['user_question'] if len(x) > 0 else ''
        })
    | RESEARCH_REPORT_PROMPT_TEMPLATE | get_llm() | StrOutputParser()
)
```

Thiết lập này theo cùng logic với chain Search and Summarization. Toán tử map() ở đây dùng để khởi động nhiều thực thể sub-chain Search and Summarization, cho phép chúng chạy đồng thời. Chain Research Report sau đó được tích hợp thành một phần của chain Web Research tổng thể.

Để thử chain Web Research, hãy dùng script sau, lưu thành chain_try_5_1.py:

**Liệt kê 4.14 Script thử chain Web Research**

```python
from chain_5_1 import web_research_chain

# test chain invocation
question = 'What can I see and do in the Spanish town of Astorga?'

web_research_report = web_research_chain.invoke(question)
print(web_research_report)
```

Chạy xong, bạn sẽ được một báo cáo nghiên cứu định dạng Markdown như prompt yêu cầu. Lưu ý, báo cáo mẫu rút gọn ở đây cho ngắn:

```text
# Introduction
Astorga, a small town in northwestern Spain, may not be on everyone's travel […]
stunning architecture, delicious local cuisine, and natural beauty, there is […]
along with practical information for planning a trip to this charming Spanish town […]

# History of Astorga
Astorga's history dates back to the ancient Roman settlement of Asturica Augusta […]
Christians. It has also been the site of many violent campaigns, including the […]
# Top Attractions in Astorga
## Episcopal Palace
One of the most iconic …
```

Chúc mừng! Bạn đã xây một chain LCEL tích hợp sub-chain, chain nội tuyến (inline chain), hàm lambda và song song hóa. Trải nghiệm thực hành này sẽ giúp bạn tạo chain LCEL của riêng mình dễ dàng hơn. Tôi khuyên bạn dành thời gian thử nghiệm các chain khác nhau trong ứng dụng này. Hãy chỉnh prompt, đổi số truy vấn được sinh, hoặc may ứng dụng cho vừa một loại nghiên cứu web cụ thể mà bạn có trong đầu.

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

The research summarization engine you've built draws inspiration from an open-source project named GPT Researcher. Exploring its GitHub repository (https://github.com/assafelovic/gpt-researcher) will show you a robust platform supporting various search engines and LLMs, with features like memory and compression. While it doesn't use LCEL, adapting its core functionalities into an LCEL-based framework was intended to clarify several technical aspects for you. I recommend exploring the GPT Researcher's codebase and running the project on your computer if possible. It's an excellent way to learn about building an LLM application, including aspects like web UI integration, beyond just the engine itself.

</template>
<template #vi>

Engine tóm tắt nghiên cứu bạn đã xây lấy cảm hứng từ một dự án mã nguồn mở tên GPT Researcher. Khám phá repository GitHub của nó (https://github.com/assafelovic/gpt-researcher) sẽ cho bạn thấy một nền tảng mạnh mẽ hỗ trợ nhiều công cụ tìm kiếm và LLM, với các tính năng như bộ nhớ và nén. Dù nó không dùng LCEL, việc chuyển các chức năng lõi của nó sang framework LCEL nhằm làm rõ cho bạn vài khía cạnh kỹ thuật. Tôi khuyên bạn khám phá codebase của GPT Researcher và chạy dự án trên máy mình nếu có thể. Đó là cách tuyệt vời để học xây ứng dụng LLM, gồm cả các khía cạnh như tích hợp giao diện web, chứ không chỉ riêng engine.

</template>
</Parallel>

</CalloutBox>

## <span class="hh-en">4.8 Summary</span> <span class="hh-vi">4.8 Tổng kết</span>

<Parallel>
<template #en>

- A research summarization engine is built around an LLM for efficient processing.
- The engine's workflow involves:
  - Receiving a research question from the user.
  - Generating web searches to gather relevant information with LLM assistance.
  - Summarizing the content from each search result using the LLM.
  - Combining these summaries into a detailed report.
- This engine can be developed using Visual Studio Code.
- Key components of the engine include web searching, web scraping, and LLM interaction.
- Prompt engineering is critical in three areas:
  - Crafting web searches from the user's question.
  - Summarizing search results.
  - Creating the final report.
- LangChain Expression Language (LCEL) helps organize the workflow into a main chain with secondary chains.
- Various techniques can parallelize the execution of these secondary chains for efficiency.

</template>
<template #vi>

- Engine tóm tắt nghiên cứu được xây quanh một LLM để xử lý hiệu quả.
- Workflow của engine gồm:
  - Nhận câu hỏi nghiên cứu từ người dùng.
  - Sinh web search để gom thông tin liên quan với sự trợ giúp của LLM.
  - Tóm tắt nội dung từ mỗi kết quả tìm kiếm bằng LLM.
  - Gộp các bản tóm tắt thành báo cáo chi tiết.
- Engine này có thể phát triển bằng Visual Studio Code.
- Các thành phần chính của engine gồm tìm kiếm web, cào web và tương tác LLM.
- Prompt engineering cốt yếu ở ba mảng:
  - Soạn web search từ câu hỏi người dùng.
  - Tóm tắt kết quả tìm kiếm.
  - Tạo báo cáo cuối cùng.
- Ngôn ngữ biểu thức LangChain (LCEL) giúp tổ chức workflow thành một chain chính với các chain phụ.
- Nhiều kỹ thuật có thể song song hóa việc thực thi các chain phụ này để tăng hiệu quả.

</template>
</Parallel>
