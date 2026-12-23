---
title: "Prompt Engineering and Initial Implementation"
description: "Soạn prompt chọn trợ lý, viết lại truy vấn, tóm tắt và cài đặt engine tuần tự."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chức năng lõi</span><span class=\"nav-en\">Core Functionality</span></span>"
  link: "/ch04/chuc-nang-loi"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Triển khai lại bằng LCEL</span><span class=\"nav-en\">Reimplementing with LCEL</span></span>"
  link: "/ch04/lcel-trien-khai"
---

# <span class="hh-en">Prompt Engineering and Initial Implementation</span> <span class="hh-vi">Prompt engineering và cài đặt ban đầu</span>

## <span class="hh-en">4.5 Prompt engineering</span> <span class="hh-vi">4.5 Prompt engineering</span>

<Parallel>
<template #en>

Before we assemble the building blocks from section 4.3, we need to focus on some prompt engineering. We'll create prompts for generating web search queries, summarizing individual web pages, and producing the final report. Let's tackle each of these tasks step by step.

</template>
<template #vi>

Trước khi ráp các khối dựng từ mục 4.3, ta cần tập trung vào prompt engineering. Ta sẽ tạo prompt để sinh truy vấn tìm kiếm web, tóm tắt từng trang web và cho ra báo cáo cuối. Hãy xử lý từng việc này từng bước.

</template>
</Parallel>

### <span class="hh-en">4.5.1 Crafting Web Search Prompts</span> <span class="hh-vi">4.5.1 Soạn prompt tìm kiếm web</span>

<Parallel>
<template #en>

Imagine a user asks a finance-related question like, "Should I invest in Apple stocks?" When guiding the LLM to generate web search queries based on this question, it's helpful to specify the persona that should frame these queries. For example, you might begin the prompt with: "You are an experienced finance analyst AI assistant. Your objective is to create detailed, insightful, unbiased, and well-structured financial reports based on the provided data and trends."

To generate these instructions dynamically based on the research question, you'll use a dedicated prompt. Start by designing a prompt that selects a suitable research assistant and provides instructions tailored to the user's query.

Create a file named prompts.py and begin with the following code:

**Listing 4.2 prompts.py: Prompts to select and generate assistant instructions**

```python
from langchain.prompts import PromptTemplate

ASSISTANT_SELECTION_INSTRUCTIONS = """

You are skilled at assigning a research question to the correct research assistant.
There are various research assistants available, each specialized in an area.
Each assistant is identified by a specific type. Each assistant has specific instructions.

How to select the correct assistant: you must select the relevant assistant based on the user's question.

------
Here are some examples on how to return the correct assistant information, detailed below.

Examples:
Question: "Should I invest in Apple stocks?"
Response:
{{
    "assistant_type": "Financial analyst assistant",
    "assistant_instructions": "You are a seasoned finance analyst AI assistant. Your objective is to create detailed, insightful, unbiased, and well-structured financial reports based on the provided data and trends.",
    "user_question": {user_question}
}}
Question: "what are the most interesting sites in Tel Aviv?"
Response:
{{
    "assistant_type": "Tour guide assistant",
    "assistant_instructions": "You are a world-travelled AI tour guide assistant. Your objective is to provide rich, accurate and engaging travel guidance based on the user's interests.",
    "user_question": "{user_question}"
}}

Question: "Is Messi a good soccer player?"
Response:
{{
    "assistant_type": "Sport expert assistant",
    "assistant_instructions": "You are an experienced AI sport assistant. You provide expert analysis and commentary on sports topics.",
    "user_question": "{user_question}"
}}

------
Now that you have understood all the above, select the correct research assistant for the following question.
Question: {user_question}
Response:

"""

ASSISTANT_SELECTION_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=ASSISTANT_SELECTION_INSTRUCTIONS
)
```

This prompt template has a couple of key features. First, it's a "few-shot prompt," as demonstrated by the three examples included, which help the LLM grasp our specific requirements. Second, it directs the LLM to return results in JSON format, making it straightforward to convert the output into a Python dictionary for further processing.

With this prompt in place to select the appropriate assistant type and provide instructions, you can now proceed to create the prompt for generating web searches based on the user's question, as shown in the following listing.

**Listing 4.3 prompts.py: Prompt to rewrite the user query into multiple web searches**

```python
WEB_SEARCH_INSTRUCTIONS = """
{assistant_instructions}

Write {num_search_queries} web search queries to gather as much information as possible
on the following question: {user_question}. Your objective is to write a report on the topic.
You must respond with a list of queries such as query1, query2, query3 in the following JSON format:
[
    {{"search_query": "query1", "user_question": "{user_question}" }},
    {{"search_query": "query2", "user_question": "{user_question}" }},
    {{"search_query": "query3", "user_question": "{user_question}" }}
]
"""

WEB_SEARCH_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=WEB_SEARCH_INSTRUCTIONS
)
```

The {assistant_instructions} placeholder will be filled with the "assistant_instructions" output from the previous assistant selection prompt you saw. This prompt also returns results in JSON format, making it easy to convert the output into a list of Python dictionaries for further processing.

Including the user question in the output ensures continuity throughout the process, allowing us to use it as needed, especially in the chain-based code that follows.

With the web search prompt completed, let's move on to creating the summarization prompts.

</template>
<template #vi>

Hãy tưởng tượng người dùng hỏi một câu về tài chính như "Should I invest in Apple stocks?" (Tôi có nên đầu tư cổ phiếu Apple không?) Khi dẫn LLM sinh truy vấn tìm kiếm web dựa trên câu này, việc chỉ rõ persona khung cho các truy vấn sẽ hữu ích. Ví dụ, bạn có thể mở đầu prompt bằng: "You are an experienced finance analyst AI assistant. Your objective is to create detailed, insightful, unbiased, and well-structured financial reports based on the provided data and trends." (Bạn là trợ lý AI phân tích tài chính giàu kinh nghiệm. Mục tiêu của bạn là tạo các báo cáo tài chính chi tiết, sâu sắc, không thiên vị và cấu trúc tốt dựa trên dữ liệu và xu hướng được cho.)

Để sinh các chỉ dẫn này động theo câu hỏi nghiên cứu, bạn sẽ dùng một prompt riêng. Hãy bắt đầu bằng việc thiết kế một prompt chọn trợ lý nghiên cứu phù hợp và đưa chỉ dẫn vừa vặn truy vấn của người dùng.

Hãy tạo file tên prompts.py và bắt đầu với code sau:

**Liệt kê 4.2 prompts.py: Prompt chọn và sinh chỉ dẫn trợ lý**

```python
from langchain.prompts import PromptTemplate

ASSISTANT_SELECTION_INSTRUCTIONS = """

You are skilled at assigning a research question to the correct research assistant.
There are various research assistants available, each specialized in an area.
Each assistant is identified by a specific type. Each assistant has specific instructions.

How to select the correct assistant: you must select the relevant assistant based on the user's question.

------
Here are some examples on how to return the correct assistant information, detailed below.

Examples:
Question: "Should I invest in Apple stocks?"
Response:
{{
    "assistant_type": "Financial analyst assistant",
    "assistant_instructions": "You are a seasoned finance analyst AI assistant. Your objective is to create detailed, insightful, unbiased, and well-structured financial reports based on the provided data and trends.",
    "user_question": {user_question}
}}
Question: "what are the most interesting sites in Tel Aviv?"
Response:
{{
    "assistant_type": "Tour guide assistant",
    "assistant_instructions": "You are a world-travelled AI tour guide assistant. Your objective is to provide rich, accurate and engaging travel guidance based on the user's interests.",
    "user_question": "{user_question}"
}}

Question: "Is Messi a good soccer player?"
Response:
{{
    "assistant_type": "Sport expert assistant",
    "assistant_instructions": "You are an experienced AI sport assistant. You provide expert analysis and commentary on sports topics.",
    "user_question": "{user_question}"
}}

------
Now that you have understood all the above, select the correct research assistant for the following question.
Question: {user_question}
Response:

"""

ASSISTANT_SELECTION_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=ASSISTANT_SELECTION_INSTRUCTIONS
)
```

Mẫu prompt này có vài đặc điểm chính. Thứ nhất, nó là "few-shot prompt" như thể hiện qua ba ví dụ đi kèm, giúp LLM nắm yêu cầu cụ thể của ta. Thứ hai, nó hướng LLM trả kết quả dạng JSON, giúp việc chuyển output thành dictionary Python để xử lý tiếp trở nên thẳng tuột.

Đã có prompt này để chọn đúng loại trợ lý và đưa chỉ dẫn, giờ bạn có thể tạo prompt sinh web search dựa trên câu hỏi người dùng, như trong liệt kê sau.

**Liệt kê 4.3 prompts.py: Prompt viết lại truy vấn người dùng thành nhiều web search**

```python
WEB_SEARCH_INSTRUCTIONS = """
{assistant_instructions}

Write {num_search_queries} web search queries to gather as much information as possible
on the following question: {user_question}. Your objective is to write a report on the topic.
You must respond with a list of queries such as query1, query2, query3 in the following JSON format:
[
    {{"search_query": "query1", "user_question": "{user_question}" }},
    {{"search_query": "query2", "user_question": "{user_question}" }},
    {{"search_query": "query3", "user_question": "{user_question}" }}
]
"""

WEB_SEARCH_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=WEB_SEARCH_INSTRUCTIONS
)
```

Chỗ giữ {assistant_instructions} sẽ được điền bằng output "assistant_instructions" từ prompt chọn trợ lý trước đó mà bạn đã thấy. Prompt này cũng trả kết quả dạng JSON, giúp dễ chuyển output thành danh sách dictionary Python để xử lý tiếp.

Việc đưa câu hỏi người dùng vào output đảm bảo tính liên tục xuyên suốt quy trình, cho phép ta dùng nó khi cần, nhất là trong code dạng chain tiếp theo.

Xong prompt tìm kiếm web, ta hãy sang tạo các prompt tóm tắt.

</template>
</Parallel>

### <span class="hh-en">4.5.2 Crafting Summarization Prompts</span> <span class="hh-vi">4.5.2 Soạn prompt tóm tắt</span>

<Parallel>
<template #en>

The prompt for summarizing result pages closely resembles prompts from the previous chapter on summarization:

**Listing 4.4 prompts.py: Prompt for summarizing result pages**

```python
SUMMARY_INSTRUCTIONS = """
Read the following text:
Text: {search_result_text}

-----------

Using the above text, answer in short the following question.
Question: {search_query}

If you cannot answer the question above using the text provided above, then
Include all factual information, numbers, stats etc if available.
"""

SUMMARY_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=SUMMARY_INSTRUCTIONS
)
```

</template>
<template #vi>

Prompt tóm tắt các trang kết quả rất giống các prompt ở chương trước về tóm tắt:

**Liệt kê 4.4 prompts.py: Prompt tóm tắt các trang kết quả**

```python
SUMMARY_INSTRUCTIONS = """
Read the following text:
Text: {search_result_text}

-----------

Using the above text, answer in short the following question.
Question: {search_query}

If you cannot answer the question above using the text provided above, then
Include all factual information, numbers, stats etc if available.
"""

SUMMARY_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=SUMMARY_INSTRUCTIONS
)
```

</template>
</Parallel>

### <span class="hh-en">4.5.3 Research Report prompt</span> <span class="hh-vi">4.5.3 Prompt báo cáo nghiên cứu</span>

<Parallel>
<template #en>

Similarly, the prompt for generating the research report is straightforward:

**Listing 4.5 prompts.py: Prompt for generating the research report**

```python
# Research Report prompts adapted from https://github.com/assafelovic/gpt-researcher
RESEARCH_REPORT_INSTRUCTIONS = """
You are an AI critical thinker research assistant. Your sole purpose is to write well-structured, insightful and objective research reports.

Information:
--------
{research_summary}
--------

Using the above information, answer the following question or topic: "{user_question}".
The report should focus on the answer to the question, should be well structured and comprehensive,
in depth, with facts and numbers if available and a minimum of 1,200 words.

You should strive to write the report as long as you can using all relevant information and sources.
You must write the report with markdown syntax.
You MUST determine your own concrete and valid opinion based on the given information.

Write all used source urls at the end of the report, and make sure to not add duplicated sources, but only one reference for each.
You must write the report in apa format.
Please do your best, this is very important to my career."""

RESEARCH_REPORT_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=RESEARCH_REPORT_INSTRUCTIONS
)
```

</template>
<template #vi>

Tương tự, prompt sinh báo cáo nghiên cứu cũng thẳng tuột:

**Liệt kê 4.5 prompts.py: Prompt sinh báo cáo nghiên cứu**

```python
# Research Report prompts adapted from https://github.com/assafelovic/gpt-researcher
RESEARCH_REPORT_INSTRUCTIONS = """
You are an AI critical thinker research assistant. Your sole purpose is to write well-structured, insightful and objective research reports.

Information:
--------
{research_summary}
--------

Using the above information, answer the following question or topic: "{user_question}".
The report should focus on the answer to the question, should be well structured and comprehensive,
in depth, with facts and numbers if available and a minimum of 1,200 words.

You should strive to write the report as long as you can using all relevant information and sources.
You must write the report with markdown syntax.
You MUST determine your own concrete and valid opinion based on the given information.

Write all used source urls at the end of the report, and make sure to not add duplicated sources, but only one reference for each.
You must write the report in apa format.
Please do your best, this is very important to my career."""

RESEARCH_REPORT_PROMPT_TEMPLATE = PromptTemplate.from_template(
    template=RESEARCH_REPORT_INSTRUCTIONS
)
```

</template>
</Parallel>

## <span class="hh-en">4.6 Initial implementation</span> <span class="hh-vi">4.6 Cài đặt ban đầu</span>

<Parallel>
<template #en>

In this section, I'll walk you through the initial implementation of our research summarization engine, following the steps laid out in the architectural diagram in <FigRef figs="4.3">Fig. 4.3</FigRef>.

</template>
<template #vi>

Trong mục này, tôi sẽ dắt bạn qua cài đặt ban đầu của engine tóm tắt nghiên cứu, theo các bước vạch ra trong biểu đồ kiến trúc ở <FigRef figs="4.3">Hình 4.3</FigRef>.

</template>
</Parallel>

### <span class="hh-en">4.6.1 Importing Functions and Prompt Templates</span> <span class="hh-vi">4.6.1 Import hàm và mẫu prompt</span>

<Parallel>
<template #en>

To kick things off, create a Python file named research_engine_seq.py and begin importing the functions and prompt templates you've crafted in the preceding sections.

```python
from web_searching import web_search
from web_scraping import web_scrape
from llm_models import get_llm
from utilities import to_obj
from prompts import (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE,
    WEB_SEARCH_PROMPT_TEMPLATE,
    SUMMARY_PROMPT_TEMPLATE,
    RESEARCH_REPORT_PROMPT_TEMPLATE
)
```

</template>
<template #vi>

Để khởi động, hãy tạo một file Python tên research_engine_seq.py và bắt đầu import các hàm cùng mẫu prompt bạn đã soạn ở các mục trước.

```python
from web_searching import web_search
from web_scraping import web_scrape
from llm_models import get_llm
from utilities import to_obj
from prompts import (
    ASSISTANT_SELECTION_PROMPT_TEMPLATE,
    WEB_SEARCH_PROMPT_TEMPLATE,
    SUMMARY_PROMPT_TEMPLATE,
    RESEARCH_REPORT_PROMPT_TEMPLATE
)
```

</template>
</Parallel>

### <span class="hh-en">4.6.2 Setting constants and input variables</span> <span class="hh-vi">4.6.2 Đặt hằng số và biến đầu vào</span>

<Parallel>
<template #en>

Now, let's establish some constants to configure the application. The accuracy and diversity of the report will depend on the number of web searches and results per search you set. However, it's important to consider your budget when setting these values. For instance, configuring 4 web searches with 5 results per search would entail summarizing 20 web pages, which means roughly 2000 tokens per page, for a total of 20 x 2000 = 40,000 tokens. With the OpenAI GPT4o Mini model costing around \$0.0006 per 1,000 output tokens, this would amount to approximately \$0.01 per research request. I'll set lower configuration numbers, but feel free to adjust them as needed:

```python
NUM_SEARCH_QUERIES = 2
NUM_SEARCH_RESULTS_PER_QUERY = 3
RESULT_TEXT_MAX_CHARACTERS = 10000
```

The sole input variable in the application is the one that captures the research question from the user:

```python
question = 'What can I see and do in the Spanish town of Astorga?'
```

</template>
<template #vi>

Giờ ta hãy thiết lập vài hằng số để cấu hình ứng dụng. Độ chính xác và đa dạng của báo cáo sẽ tùy vào số lần tìm kiếm web và số kết quả mỗi lần bạn đặt. Tuy vậy, quan trọng là cân nhắc ngân sách khi đặt các giá trị này. Ví dụ, cấu hình 4 lần tìm kiếm web với 5 kết quả mỗi lần nghĩa là tóm tắt 20 trang web, tức chừng 2000 token mỗi trang, tổng cộng 20 x 2000 = 40.000 token. Với mô hình OpenAI GPT4o Mini giá khoảng \$0.0006 mỗi 1.000 token đầu ra, chừng đó tốn khoảng \$0.01 mỗi yêu cầu nghiên cứu. Tôi sẽ đặt các số cấu hình thấp hơn, nhưng bạn cứ chỉnh lại tùy nhu cầu:

```python
NUM_SEARCH_QUERIES = 2
NUM_SEARCH_RESULTS_PER_QUERY = 3
RESULT_TEXT_MAX_CHARACTERS = 10000
```

Biến đầu vào duy nhất trong ứng dụng là biến hứng câu hỏi nghiên cứu từ người dùng:

```python
question = 'What can I see and do in the Spanish town of Astorga?'
```

</template>
</Parallel>

### <span class="hh-en">4.6.3 Instantiating the LLM client</span> <span class="hh-vi">4.6.3 Khởi tạo LLM client</span>

<Parallel>
<template #en>

Instantiating the LLM client is straightforward. You can do it simply as follows:

```python
llm = get_llm()
```

</template>
<template #vi>

Khởi tạo LLM client rất thẳng tuột. Bạn chỉ cần làm như sau:

```python
llm = get_llm()
```

</template>
</Parallel>

### <span class="hh-en">4.6.4 Generating the web searches and collecting the results</span> <span class="hh-vi">4.6.4 Sinh các tìm kiếm web và thu thập kết quả</span>

<Parallel>
<template #en>

In the process of generating web searches and collecting results, the first step is to execute the LLM prompt to determine the correct research assistant and related instructions based on the user's research question:

```python
assistant_selection_prompt = ASSISTANT_SELECTION_PROMPT_TEMPLATE.format(user_question=question)
assistant_instructions = llm.invoke(assistant_selection_prompt)
```

To execute this code, place a breakpoint on the line llm = get_llm(). If you're new to Visual Studio Code, you can set a breakpoint by clicking to the left of the line number where you want the debugger to pause.

Next, start the debugger by clicking the Run & Debug icon on the left sidebar (or use the shortcut Ctrl+Shift+D on Windows). From the dropdown at the top, select the Run configuration named "Python Debugger: Current File", which you created at the end of Section 4.2. Then, click the play button next to it to start debugging.

Once the code runs and hits the breakpoint, inspect the value of the assistant_instructions variable in the "Variables" panel at the top left of the screen. Alternatively, you can print the value manually in the "Debug Console" panel at the bottom of the VS Code screen):

```python
print(assistant_instructions)
```

You will observe the following output:

```python
content='{\n "assistant_type": "Tour guide assistant",\n "assistant_instructions": "You are a world-travelled AI tour guide assistant. ...",\n "user_question": "What can I see and do in the Spanish town of Astorga?"}'
```

The relevant information is in the content property. To convert it into a Python object, you can proceed as follows:

```python
assistant_instructions_dict = to_obj(assistant_instructions.content)
```

Printing the assistant_instructions_dict variable will yield the following output:

```python
{'assistant_type': 'Tour guide assistant', 'assistant_instructions': 'You are a world-travelled AI tour guide assistant. ...'}
```

Now, you can execute the prompt to generate web searches based on the original user research question:

```python
web_search_prompt = WEB_SEARCH_PROMPT_TEMPLATE.format(assistant_instructions=assistant_instructions_dict['assistant_instructions'],
                                                      num_search_queries=NUM_SEARCH_QUERIES,
                                                      user_question=assistant_instructions_dict['user_question'])
web_search_queries = llm.invoke(web_search_prompt)
web_search_queries_list = to_obj(web_search_queries.content.replace('\n', ''))
```

The primary input for this prompt is the assistant_instructions output from the previous step. If you were to execute the code you've just written, upon printing web_search_queries_list, you would obtain a list of search queries like this:

```python
[{'search_query': 'Astorga attractions', 'user_question': 'What can I see and do in the Spanish town of Astorga?'},
 {'search_query': 'Things to do in Astorga Spain', 'user_question': 'What can I see and do in the Spanish town of Astorga?'}]
```

Here's how you can fetch web searches using the web_search() function:

```python
searches_and_result_urls = [{'result_urls': web_search(web_query=wq['search_query'],
                                                       num_results=NUM_SEARCH_RESULTS_PER_QUERY),
                             'search_query': wq['search_query']}
                            for wq in web_search_queries_list]
```

Executing up to this point, the searches_and_result_urls variable would hold a list of Python dictionaries like this:

```python
[{'result_urls': ['https://igotospain.com/one-day-in-astorga-on-the-camino-de-santiago', ...],
  'search_query': 'Astorga attractions'}]
```

Each dictionary shows a search query and its corresponding result URLs (3 for each query here). The next step is to flatten the results, so each dictionary contains a search query and just one result URL:

```python
search_query_and_result_url_list = []
for qr in searches_and_result_urls:
    search_query_and_result_url_list.extend([{'search_query': qr['search_query'],
                                              'result_url': r
                                             } for r in qr['result_urls']])
```

Now, search_query_and_result_url_list has 9 dictionaries, just as expected:

```python
[{'search_query': 'Astorga attractions', 'result_url': 'https://www.worldatlas.com/cities/astorga-spain.html', ...}]
```

With the web search queries and all related result URLs ready, the next move is to start scraping the web pages linked to these URLs.

</template>
<template #vi>

Trong quá trình sinh web search và gom kết quả, bước đầu là thực thi prompt LLM để xác định đúng trợ lý nghiên cứu cùng chỉ dẫn liên quan dựa trên câu hỏi nghiên cứu của người dùng:

```python
assistant_selection_prompt = ASSISTANT_SELECTION_PROMPT_TEMPLATE.format(user_question=question)
assistant_instructions = llm.invoke(assistant_selection_prompt)
```

Để thực thi code này, hãy đặt breakpoint trên dòng llm = get_llm(). Nếu mới dùng Visual Studio Code, bạn có thể đặt breakpoint bằng cách bấm vào bên trái số dòng nơi bạn muốn trình gỡ lỗi dừng lại.

Tiếp theo, hãy khởi động trình gỡ lỗi bằng cách bấm biểu tượng Run & Debug ở thanh bên trái (hoặc dùng phím tắt Ctrl+Shift+D trên Windows). Từ menu thả xuống trên đỉnh, hãy chọn cấu hình Run tên "Python Debugger: Current File" mà bạn đã tạo cuối mục 4.2. Rồi bấm nút play cạnh nó để bắt đầu gỡ lỗi.

Khi code chạy tới breakpoint, hãy xem giá trị biến assistant_instructions trong panel "Variables" ở góc trái trên màn hình. Hoặc bạn có thể in giá trị thủ công trong panel "Debug Console" ở đáy màn hình VS Code):

```python
print(assistant_instructions)
```

Bạn sẽ thấy output sau:

```python
content='{\n "assistant_type": "Tour guide assistant",\n "assistant_instructions": "You are a world-travelled AI tour guide assistant. ...",\n "user_question": "What can I see and do in the Spanish town of Astorga?"}'
```

Thông tin liên quan nằm trong thuộc tính content. Để chuyển nó thành đối tượng Python, bạn làm như sau:

```python
assistant_instructions_dict = to_obj(assistant_instructions.content)
```

In biến assistant_instructions_dict sẽ cho output sau:

```python
{'assistant_type': 'Tour guide assistant', 'assistant_instructions': 'You are a world-travelled AI tour guide assistant. ...'}
```

Giờ bạn có thể thực thi prompt sinh web search dựa trên câu hỏi nghiên cứu gốc của người dùng:

```python
web_search_prompt = WEB_SEARCH_PROMPT_TEMPLATE.format(assistant_instructions=assistant_instructions_dict['assistant_instructions'],
                                                      num_search_queries=NUM_SEARCH_QUERIES,
                                                      user_question=assistant_instructions_dict['user_question'])
web_search_queries = llm.invoke(web_search_prompt)
web_search_queries_list = to_obj(web_search_queries.content.replace('\n', ''))
```

Input chính của prompt này là output assistant_instructions từ bước trước. Nếu bạn thực thi code vừa viết, khi in web_search_queries_list bạn sẽ được một danh sách truy vấn tìm kiếm dạng này:

```python
[{'search_query': 'Astorga attractions', 'user_question': 'What can I see and do in the Spanish town of Astorga?'},
 {'search_query': 'Things to do in Astorga Spain', 'user_question': 'What can I see and do in the Spanish town of Astorga?'}]
```

Dưới đây là cách bạn lấy web search bằng hàm web_search():

```python
searches_and_result_urls = [{'result_urls': web_search(web_query=wq['search_query'],
                                                       num_results=NUM_SEARCH_RESULTS_PER_QUERY),
                             'search_query': wq['search_query']}
                            for wq in web_search_queries_list]
```

Thực thi tới đây, biến searches_and_result_urls sẽ giữ một danh sách dictionary Python dạng này:

```python
[{'result_urls': ['https://igotospain.com/one-day-in-astorga-on-the-camino-de-santiago', ...],
  'search_query': 'Astorga attractions'}]
```

Mỗi dictionary cho thấy một truy vấn tìm kiếm cùng các URL kết quả tương ứng (ở đây 3 URL mỗi truy vấn). Bước tiếp là làm phẳng kết quả để mỗi dictionary chứa một truy vấn tìm kiếm và chỉ một URL kết quả:

```python
search_query_and_result_url_list = []
for qr in searches_and_result_urls:
    search_query_and_result_url_list.extend([{'search_query': qr['search_query'],
                                              'result_url': r
                                             } for r in qr['result_urls']])
```

Giờ search_query_and_result_url_list có 9 dictionary, đúng như mong đợi:

```python
[{'search_query': 'Astorga attractions', 'result_url': 'https://www.worldatlas.com/cities/astorga-spain.html', ...}]
```

Đã có truy vấn tìm kiếm web và mọi URL kết quả liên quan, bước tiếp là bắt đầu cào các trang web nối với các URL này.

</template>
</Parallel>

### <span class="hh-en">4.6.5 Scraping the web results</span> <span class="hh-vi">4.6.5 Cạo kết quả web</span>

<Parallel>
<template #en>

Use the web_scrape() function to pull text from web pages linked through your search results:

```python
result_text_list = [ {'result_text': web_scrape(url=re['result_url'])[:RESULT_TEXT_MAX_CHARACTERS],
                      'result_url': re['result_url'],
                      'search_query': re['search_query']}
                     for re in search_query_and_result_url_list]
```

This code populates result_text_list with 9 dictionaries, each carrying text from a web page:

```python
[{'result_text': 'Astorga, Spain - WorldAtlas Astorga, Spain Astorga is a municipality […]'},
 {'result_text': "Astorga, Spain: Uncovering the Jewels of a Hidden Spanish Gem […] Museum and Gaudi's Palace… ", 'result_url': 'https://citiesandattractions.com/spain/astorga-spain […]'}]
```

The next move is to summarize the information collected from each webpage.

</template>
<template #vi>

Hãy dùng hàm web_scrape() để lấy text từ các trang web nối qua kết quả tìm kiếm của bạn:

```python
result_text_list = [ {'result_text': web_scrape(url=re['result_url'])[:RESULT_TEXT_MAX_CHARACTERS],
                      'result_url': re['result_url'],
                      'search_query': re['search_query']}
                     for re in search_query_and_result_url_list]
```

Code này điền result_text_list bằng 9 dictionary, mỗi cái mang text từ một trang web:

```python
[{'result_text': 'Astorga, Spain - WorldAtlas Astorga, Spain Astorga is a municipality […]'},
 {'result_text': "Astorga, Spain: Uncovering the Jewels of a Hidden Spanish Gem […] Museum and Gaudi's Palace… ", 'result_url': 'https://citiesandattractions.com/spain/astorga-spain […]'}]
```

Bước tiếp là tóm tắt thông tin thu từ mỗi trang web.

</template>
</Parallel>

### <span class="hh-en">4.6.6 Summarizing the web results</span> <span class="hh-vi">4.6.6 Tóm tắt kết quả web</span>

<Parallel>
<template #en>

You'll ask the language model to summarize the text from each web page using the SUMMARY_PROMPT_TEMPLATE you set up earlier. This summary will also keep the original search queries and URLs, which you'll need later:

```python
result_text_summary_list = []
for rt in result_text_list:
    summary_prompt = SUMMARY_PROMPT_TEMPLATE.format(
        search_result_text=rt['result_text'],
        search_query=rt['search_query'])

    text_summary = llm.invoke(summary_prompt)

    result_text_summary_list.append({'text_summary': text_summary,
                                     'result_url': rt['result_url'],
                                     'search_query': rt['search_query']})
```

This process results in result_text_summary_list, a list of 9 dictionaries. Each contains a summary of the scraped text, the URL where it was found, and the search query used to find it:

```python
[{'text_summary': '\nAstorga is a municipality in Northwestern Spain with a population […]'}]
```

With these summaries, you've compiled all the information needed for the final research report.

</template>
<template #vi>

Bạn sẽ nhờ mô hình ngôn ngữ tóm tắt text từ mỗi trang web bằng SUMMARY_PROMPT_TEMPLATE đã dựng trước đó. Bản tóm tắt này cũng giữ lại truy vấn tìm kiếm gốc và URL — thứ bạn sẽ cần sau:

```python
result_text_summary_list = []
for rt in result_text_list:
    summary_prompt = SUMMARY_PROMPT_TEMPLATE.format(
        search_result_text=rt['result_text'],
        search_query=rt['search_query'])

    text_summary = llm.invoke(summary_prompt)

    result_text_summary_list.append({'text_summary': text_summary,
                                     'result_url': rt['result_url'],
                                     'search_query': rt['search_query']})
```

Quá trình này cho ra result_text_summary_list — danh sách 9 dictionary. Mỗi cái chứa bản tóm tắt text đã cào, URL nơi tìm thấy nó và truy vấn tìm kiếm đã dùng:

```python
[{'text_summary': '\nAstorga is a municipality in Northwestern Spain with a population […]'}]
```

Với các bản tóm tắt này, bạn đã biên soạn đủ mọi thông tin cần cho báo cáo nghiên cứu cuối cùng.

</template>
</Parallel>

### <span class="hh-en">4.6.7 Generating the research report</span> <span class="hh-vi">4.6.7 Sinh báo cáo nghiên cứu</span>

<Parallel>
<template #en>

Let's review the prompt used to create the final report:

```python
RESEARCH_REPORT_INSTRUCTIONS = """
You are an AI critical thinker research assistant. Your sole purpose is to write well-structured, insightful and objective research reports.

Information:
--------
{research_summary}
--------

Using the above information, answer the …
…
"""
```

Let's prepare the final report by combining summaries and URLs into a format the prompt template expects. Here's how.

First, transform each dictionary into a string with the summary and its source URL:

```python
stringified_summary_list = [f'Source URL: {sr["result_url"]}\nSummary: {sr["text_summary"]}'
                            for sr in result_text_summary_list]
```

Inspecting stringified_summary_list, you'll find entries like these:

```python
['Source URL: https://www.worldatlas.com/cities/astorga-spain.html\nSummary: Astorga is a municipality […] the Maragatería … pilgrims on the Camino de Santiago. ', 'Source URL: https://…']
```

Next, combine all the summary strings into one:

```python
appended_result_summaries = '\n'.join(stringified_summary_list)
```

This gives you a single text block with all summaries and URLs:

```text
Source URL: https://www.worldatlas.com/cities/astorga-spain.html
Summary:
Astorga is a municipality in Northwestern Spain with a population of over 11,000 […]
Source URL: https://citiesandattractions.com/spain/astorga-spain-uncovering-hidden-gems
Summary:
Some of the main attractions in Astorga, Spain include the Episcopal Palace, […]
```

Now, use this content with the RESEARCH_REPORT_INSTRUCTIONS prompt template to get the final research report:

```python
research_report_prompt = RESEARCH_REPORT_PROMPT_TEMPLATE.format(
    research_summary=appended_result_summaries,
    user_question=question
)
research_report = llm.invoke(research_report_prompt)

print(f'strigified_summary_list={stringified_summary_list}')
print(f'merged_result_summaries={appended_result_summaries}')
print(f'research_report={research_report}')
```

If you run the entire research_engine_seq.py script, you'll receive a complete research report like the one below, based on web summaries after about a minute:

```text
# Introduction
Astorga is a charming town located in the northwestern region of Spain, with […]
# Historical and Cultural Significance
Astorga is a town with a long and rich history, dating back to the Roman Empire […]
[… SHORTENED]
```

Great job on completing your first automated web research! I recommend going through the code for this initial implementation again. If you didn't have time to type and run it, be sure to check it out in the GitHub repository. You'll likely understand it right away, but a review will help ensure everything is clear.

This initial version works well and generates the expected research report. However, it's a bit slow because it processes tasks sequentially. If we had set it up to handle 10 web searches with 10 results each, the time required would have significantly increased.

Can we make it faster? Absolutely. In the next section, we'll explore how to do that by introducing the LangChain Expression Language (LCEL).

</template>
<template #vi>

Hãy ôn lại prompt dùng để tạo báo cáo cuối:

```python
RESEARCH_REPORT_INSTRUCTIONS = """
You are an AI critical thinker research assistant. Your sole purpose is to write well-structured, insightful and objective research reports.

Information:
--------
{research_summary}
--------

Using the above information, answer the …
…
"""
```

Hãy chuẩn bị báo cáo cuối bằng cách gộp các bản tóm tắt và URL thành định dạng mà mẫu prompt mong đợi. Cách làm như sau.

Trước hết, hãy biến mỗi dictionary thành một chuỗi gồm bản tóm tắt và URL nguồn của nó:

```python
stringified_summary_list = [f'Source URL: {sr["result_url"]}\nSummary: {sr["text_summary"]}'
                            for sr in result_text_summary_list]
```

Xem stringified_summary_list, bạn sẽ thấy các mục dạng này:

```python
['Source URL: https://www.worldatlas.com/cities/astorga-spain.html\nSummary: Astorga is a municipality […] the Maragatería … pilgrims on the Camino de Santiago. ', 'Source URL: https://…']
```

Tiếp theo, hãy gộp mọi chuỗi tóm tắt thành một:

```python
appended_result_summaries = '\n'.join(stringified_summary_list)
```

Việc này cho bạn một khối text duy nhất gồm mọi bản tóm tắt và URL:

```text
Source URL: https://www.worldatlas.com/cities/astorga-spain.html
Summary:
Astorga is a municipality in Northwestern Spain with a population of over 11,000 […]
Source URL: https://citiesandattractions.com/spain/astorga-spain-uncovering-hidden-gems
Summary:
Some of the main attractions in Astorga, Spain include the Episcopal Palace, […]
```

Giờ hãy dùng nội dung này với mẫu prompt RESEARCH_REPORT_INSTRUCTIONS để lấy báo cáo nghiên cứu cuối cùng:

```python
research_report_prompt = RESEARCH_REPORT_PROMPT_TEMPLATE.format(
    research_summary=appended_result_summaries,
    user_question=question
)
research_report = llm.invoke(research_report_prompt)

print(f'strigified_summary_list={stringified_summary_list}')
print(f'merged_result_summaries={appended_result_summaries}')
print(f'research_report={research_report}')
```

Nếu bạn chạy toàn bộ script research_engine_seq.py, bạn sẽ nhận một báo cáo nghiên cứu hoàn chỉnh như dưới đây, dựa trên các bản tóm tắt web, sau khoảng một phút:

```text
# Introduction
Astorga is a charming town located in the northwestern region of Spain, with […]
# Historical and Cultural Significance
Astorga is a town with a long and rich history, dating back to the Roman Empire […]
[… SHORTENED]
```

Chúc mừng bạn đã hoàn thành lần nghiên cứu web tự động đầu tiên! Tôi khuyên bạn xem lại code của cài đặt ban đầu này lần nữa. Nếu bạn không có thời gian gõ và chạy, hãy nhớ xem nó trong repository GitHub. Có thể bạn sẽ hiểu ngay, nhưng ôn lại sẽ giúp mọi thứ rõ ràng.

Phiên bản đầu này chạy tốt và sinh đúng báo cáo nghiên cứu mong đợi. Tuy vậy nó hơi chậm vì xử lý tuần tự. Nếu ta đặt nó xử lý 10 lần tìm kiếm web với 10 kết quả mỗi lần, thời gian cần sẽ tăng đáng kể.

Ta có thể làm nó nhanh hơn không? Chắc chắn rồi. Ở mục tiếp theo, ta sẽ khám phá cách đó bằng cách giới thiệu Ngôn ngữ biểu thức LangChain (LCEL).

</template>
</Parallel>
