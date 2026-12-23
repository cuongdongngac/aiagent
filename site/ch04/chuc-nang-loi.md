---
title: "Core Functionality and Query Rewriting"
description: "Tìm kiếm web, cào trang, khởi tạo LLM và cải tiến kiến trúc bằng viết lại truy vấn."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tổng quan và thiết lập dự án</span><span class=\"nav-en\">Overview and Project Setup</span></span>"
  link: "/ch04/tong-quan-du-an"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Prompt engineering</span><span class=\"nav-en\">Prompt Engineering</span></span>"
  link: "/ch04/prompt-engineering"
---

# <span class="hh-en">Core Functionality and Query Rewriting</span> <span class="hh-vi">Chức năng lõi và viết lại truy vấn</span>

## <span class="hh-en">4.3 Implementing the core functionality</span> <span class="hh-vi">4.3 Cài đặt chức năng lõi</span>

<Parallel>
<template #en>

Looking again at <FigRef figs="4.2">Fig. 4.2</FigRef>, it's clear that our research summarization engine depends on two key capabilities we must provide: one for conducting web searches and another for extracting text from related web pages. Additionally, you'll need a utility function to initialize an instance of the LLM client you'd like to use.

</template>
<template #vi>

Nhìn lại <FigRef figs="4.2">Hình 4.2</FigRef>, rõ ràng engine tóm tắt nghiên cứu của ta phụ thuộc vào hai năng lực then chốt ta phải cung cấp: một để tìm kiếm web, một để trích text từ các trang web liên quan. Ngoài ra, bạn sẽ cần một hàm tiện ích để khởi tạo một thực thể LLM client mà bạn muốn dùng.

</template>
</Parallel>

### <span class="hh-en">4.3.1 Implementing web searching</span> <span class="hh-vi">4.3.1 Cài đặt tìm kiếm web</span>

<Parallel>
<template #en>

We'll use the LangChain wrapper for the DuckDuckGo search engine to perform web searches. Its results method returns a list of objects, each containing the result URL in a property called "link".

Add a new empty file named web_searching.py to the project and fill it with the code below:

```python
from langchain_community.utilities import DuckDuckGoSearchAPIWrapper
from typing import List

def web_search(web_query: str, num_results: int) -> List[str]:
    return [r["link"] for r in DuckDuckGoSearchAPIWrapper().results(web_query, num_results)]
```

Create a separate Python file, such as web_searching_try.py, to test the search function:

```python
from web_searching import web_search

result = web_search(web_query="How many titles did Michael Jordan win?", num_results=3)
print(result)
```

In the terminal, you'll get a list of URLs like the following ones, representing the results of your search.

```python
['https://en.wikipedia.org/wiki/List_of_career_achievements_by_Michael_Jordan', ...]
```

</template>
<template #vi>

Ta sẽ dùng wrapper LangChain cho công cụ tìm kiếm DuckDuckGo để tìm kiếm web. Phương thức results của nó trả về một danh sách đối tượng, mỗi đối tượng chứa URL kết quả trong một thuộc tính tên là "link".

Hãy thêm một file rỗng mới tên web_searching.py vào dự án rồi điền code dưới đây:

```python
from langchain_community.utilities import DuckDuckGoSearchAPIWrapper
from typing import List

def web_search(web_query: str, num_results: int) -> List[str]:
    return [r["link"] for r in DuckDuckGoSearchAPIWrapper().results(web_query, num_results)]
```

Hãy tạo một file Python riêng như web_searching_try.py để thử hàm tìm kiếm:

```python
from web_searching import web_search

result = web_search(web_query="How many titles did Michael Jordan win?", num_results=3)
print(result)
```

Trong terminal, bạn sẽ được một danh sách URL dạng sau, thể hiện kết quả tìm kiếm của bạn.

```python
['https://en.wikipedia.org/wiki/List_of_career_achievements_by_Michael_Jordan', ...]
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

If you're unfamiliar with Visual Studio Code, you can execute the code above by pressing F5 and then selecting Python Debugger > Python File. You can also set breakpoints and run the code step by step by pressing F10 on each line.

</template>
<template #vi>

Nếu chưa quen Visual Studio Code, bạn có thể thực thi code trên bằng cách nhấn F5 rồi chọn Python Debugger > Python File. Bạn cũng có thể đặt breakpoint và chạy code từng bước bằng cách nhấn F10 trên mỗi dòng.

</template>
</Parallel>

</CalloutBox>

<CalloutBox type="note">

<Parallel compact>
<template #en>

Other web search engine wrappers provided by LangChain are TavilySearchResults and GoogleSearchAPIWrapper. Both require an API key, so I chose DuckDuckGoSearchAPIWrapper because it doesn't.

</template>
<template #vi>

Các wrapper công cụ tìm kiếm web khác mà LangChain cung cấp là TavilySearchResults và GoogleSearchAPIWrapper. Cả hai đều cần API key, nên tôi chọn DuckDuckGoSearchAPIWrapper vì nó không cần.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">4.3.2 Implementing web scraping</span> <span class="hh-vi">4.3.2 Cài đặt cạo dữ liệu web</span>

<Parallel>
<template #en>

We'll scrape the web pages from the result list using Beautiful Soup, which is a web scraper library. Place the code shown in the listing below in a file named web_scraping.py:

**Listing 4.1 web_scraping.py**

```python
import requests
from bs4 import BeautifulSoup

def web_scrape(url: str) -> str:
    try:
        response = requests.get(url)

        if response.status_code == 200:
            soup = BeautifulSoup(response.text, "html.parser")
            page_text = soup.get_text(separator=" ", strip=True)

            return page_text
        else:
            return f"Could not retrieve the webpage: Status code {response.status_code}"
    except Exception as e:
        print(e)
        return f"Could not retrieve the webpage: {e}"
```

Let's try out the function by placing the code below in a file named web_scraping_try.py:

```python
from web_scraping import web_scrape
result = web_scrape('https://en.wikipedia.org/wiki/List_of_career_achievements_by_Michael_Jordan')
print(result)
```

After you run this script, the output will be similar to the following excerpt:

```text
List of career achievements by Michael Jordan - Wikipedia Jump to content Main menu […]
```

As you can see, much of the scraped content is not relevant, but don't worry for now; the LLM will extract the relevant bits we're interested in.

</template>
<template #vi>

Ta sẽ cào các trang web từ danh sách kết quả bằng Beautiful Soup — một thư viện cào web. Hãy đặt code trong liệt kê dưới đây vào file tên web_scraping.py:

**Liệt kê 4.1 web_scraping.py**

```python
import requests
from bs4 import BeautifulSoup

def web_scrape(url: str) -> str:
    try:
        response = requests.get(url)

        if response.status_code == 200:
            soup = BeautifulSoup(response.text, "html.parser")
            page_text = soup.get_text(separator=" ", strip=True)

            return page_text
        else:
            return f"Could not retrieve the webpage: Status code {response.status_code}"
    except Exception as e:
        print(e)
        return f"Could not retrieve the webpage: {e}"
```

Hãy thử hàm này bằng cách đặt code dưới đây vào file tên web_scraping_try.py:

```python
from web_scraping import web_scrape
result = web_scrape('https://en.wikipedia.org/wiki/List_of_career_achievements_by_Michael_Jordan')
print(result)
```

Sau khi chạy script, output sẽ tương tự trích đoạn sau:

```text
List of career achievements by Michael Jordan - Wikipedia Jump to content Main menu […]
```

Như bạn thấy, phần lớn nội dung cào về không liên quan, nhưng giờ đừng lo; LLM sẽ trích ra những mẩu liên quan mà ta quan tâm.

</template>
</Parallel>

### <span class="hh-en">4.3.3 Instantiating the LLM client</span> <span class="hh-vi">4.3.3 Khởi tạo LLM client</span>

<Parallel>
<template #en>

For this use case, we'll use the OpenAI GPT-4o-mini model instead of GPT-4o. Create a function to instantiate the OpenAI client as follows and place it in a file named llm_models.py (replace 'YOUR_OPENAI_API_KEY' with your OpenAI key):

```python
from langchain_openai import ChatOpenAI
openai_api_key = 'YOUR_OPENAI_API_KEY'
def get_llm():
    return ChatOpenAI(openai_api_key=openai_api_key,
                      model_name="gpt-4o-mini")
```

</template>
<template #vi>

Với use case này, ta sẽ dùng mô hình OpenAI GPT-4o-mini thay vì GPT-4o. Hãy tạo một hàm khởi tạo OpenAI client như sau rồi đặt vào file tên llm_models.py (thay 'YOUR_OPENAI_API_KEY' bằng key OpenAI của bạn):

```python
from langchain_openai import ChatOpenAI
openai_api_key = 'YOUR_OPENAI_API_KEY'
def get_llm():
    return ChatOpenAI(openai_api_key=openai_api_key,
                      model_name="gpt-4o-mini")
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

There are various ways to store secrets like the OpenAI key in Visual Studio Code, each with its pros and cons. I'm hardcoding the OpenAI key inline here, but you're free to implement it with your preferred approach.

</template>
<template #vi>

Có nhiều cách lưu secret như OpenAI key trong Visual Studio Code, mỗi cách có ưu nhược riêng. Tôi đang ghi cứng OpenAI key ngay trong code ở đây, nhưng bạn cứ tự triển khai theo cách mình thích.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">4.3.4 JSON to Python object converter</span> <span class="hh-vi">4.3.4 Bộ chuyển JSON sang đối tượng Python</span>

<Parallel>
<template #en>

Let's make a utility function that converts JSON text from the LLM into a Python object, usually a dictionary or sometimes a list. If the JSON is malformed, it will return an empty dictionary. Add the following code to a file called utilities.py:

```python
import json

def to_obj(s):
    try:
        return json.loads(s)
    except Exception:
        return {}
```

To recap: we've set up a Visual Studio Code project and implemented the core capabilities we need. Before building the engine to orchestrate web searching, web scraping, and summarization requests to the LLM, let's step back and take a second look at the big picture.

</template>
<template #vi>

Ta hãy làm một hàm tiện ích chuyển text JSON từ LLM thành đối tượng Python — thường là dictionary, đôi khi là list. Nếu JSON sai định dạng, nó sẽ trả về dictionary rỗng. Hãy thêm code sau vào file tên utilities.py:

```python
import json

def to_obj(s):
    try:
        return json.loads(s)
    except Exception:
        return {}
```

Tóm lại: ta đã dựng một dự án Visual Studio Code và cài đặt các năng lực lõi cần thiết. Trước khi xây engine điều phối tìm kiếm web, cào web và các yêu cầu tóm tắt tới LLM, ta hãy lùi một bước nhìn lại bức tranh lớn lần nữa.

</template>
</Parallel>

## <span class="hh-en">4.4 Enhancing the architecture with query rewriting</span> <span class="hh-vi">4.4 Tăng cường kiến trúc bằng viết lại truy vấn</span>

<Parallel>
<template #en>

Let's revisit the diagram in <FigRef figs="4.2">Fig. 4.2</FigRef>, which I've included again for convenience as <FigRef figs="4.4">Fig. 4.4</FigRef> below.

</template>
<template #vi>

Ta hãy xem lại biểu đồ trong <FigRef figs="4.2">Hình 4.2</FigRef> mà tôi đưa lại cho tiện thành <FigRef figs="4.4">Hình 4.4</FigRef> dưới đây.

</template>
</Parallel>

<figure id="fig-4-4" data-figs="4.4">
  <img src="/figs/ch04/fig-4-4.jpg" alt="Fig. 4.4 Automated research summarization engine" />
  <figcaption><strong>Fig. 4.4</strong> Automated research summarization engine: Ask a question, and the engine performs a web search, returns URLs, scrapes and summarizes web pages, and compiles a research report for you.<br><strong>Hình 4.4</strong> Engine tóm tắt nghiên cứu tự động: Bạn đặt câu hỏi, engine tìm kiếm web, trả về URL, cào và tóm tắt các trang web rồi biên soạn báo cáo nghiên cứu cho bạn.</figcaption>
</figure>

<Parallel>
<template #en>

If you look closely at the architecture diagram in <FigRef figs="4.4">Fig. 4.4</FigRef>, you might notice a potential improvement: instead of sending the original research request directly to the web search engine, you can use the LLM to create multiple search queries. This technique, called "query rewriting" or "multiple query generation," is similar to a method used to enhance RAG searches, which I'll cover in later chapters. Rewriting the original question into multiple queries offers several advantages. It can clarify ambiguous or unclear queries, fix grammar or syntax errors that could confuse the search engine, and add context to short queries to improve search results. For complex queries, breaking them into simpler queries provides useful context for better answers. This is the key reason for rewriting a single query into multiple targeted searches.

For instance, rather than querying the search engine "How many titles did Michael Jordan win?", you can prompt ChatGPT as follows:

Generate three web search queries to research the following topic, aiming for a comprehensive report: "How many titles did Michael Jordan win?"

You'll receive queries like these:

1. "Michael Jordan NBA championships total"
2. "List of NBA titles won by Michael Jordan"
3. "Michael Jordan basketball career championships count"

Consequently, the engine will conduct research by performing these three web searches and gathering results from each. This updated workflow is depicted in the diagram in <FigRef figs="4.5">Fig. 4.5</FigRef>.

</template>
<template #vi>

Nếu nhìn kỹ biểu đồ kiến trúc trong <FigRef figs="4.4">Hình 4.4</FigRef>, bạn có thể nhận ra một điểm cải tiến tiềm năng: thay vì gửi yêu cầu nghiên cứu gốc thẳng tới công cụ tìm kiếm web, bạn có thể dùng LLM để tạo nhiều truy vấn tìm kiếm. Kỹ thuật này — gọi là "query rewriting" (viết lại truy vấn) hay "multiple query generation" (sinh đa truy vấn) — tương tự một phương pháp dùng để tăng cường tìm kiếm RAG mà tôi sẽ bàn ở các chương sau. Viết lại câu hỏi gốc thành nhiều truy vấn mang lại nhiều lợi thế. Nó có thể làm rõ truy vấn mơ hồ hay khó hiểu, sửa lỗi ngữ pháp hay cú pháp có thể làm công cụ tìm kiếm bối rối, và thêm context cho truy vấn ngắn để cải thiện kết quả. Với truy vấn phức tạp, tách thành truy vấn đơn giản hơn sẽ cho context hữu ích để có đáp án tốt hơn. Đây là lý do then chốt để viết lại một truy vấn thành nhiều tìm kiếm nhắm đích.

Ví dụ, thay vì truy vấn công cụ tìm kiếm "How many titles did Michael Jordan win?" (Michael Jordan đã thắng bao nhiêu chức vô địch?), bạn có thể ra prompt cho ChatGPT như sau:

Generate three web search queries to research the following topic, aiming for a comprehensive report: "How many titles did Michael Jordan win?" (Hãy sinh ba truy vấn tìm kiếm web để nghiên cứu chủ đề sau, nhắm tới một báo cáo toàn diện: "How many titles did Michael Jordan win?")

Bạn sẽ nhận các truy vấn dạng này:

1. "Michael Jordan NBA championships total" (Tổng số chức vô địch NBA của Michael Jordan)
2. "List of NBA titles won by Michael Jordan" (Danh sách các danh hiệu NBA Michael Jordan đã thắng)
3. "Michael Jordan basketball career championships count" (Đếm số chức vô địch trong sự nghiệp bóng rổ của Michael Jordan)

Nhờ đó engine sẽ nghiên cứu bằng cách thực hiện ba lần tìm kiếm web này và gom kết quả từ mỗi lần. Workflow cập nhật này được mô tả trong biểu đồ ở <FigRef figs="4.5">Hình 4.5</FigRef>.

</template>
</Parallel>

<figure id="fig-4-5" data-figs="4.5">
  <img src="/figs/ch04/fig-4-5.jpg" alt="Fig. 4.5 Revised architecture with query rewriting" />
  <figcaption><strong>Fig. 4.5</strong> Revised system architecture diagram, incorporating query rewriting: The process begins by tasking the LLM to generate a specified number of queries based on the user's research question. These queries are then submitted to the search engine. The subsequent processing remains consistent with the illustration in figure 4.2.<br><strong>Hình 4.5</strong> Biểu đồ kiến trúc hệ thống sửa lại, tích hợp viết lại truy vấn: Quy trình bắt đầu bằng việc giao cho LLM sinh một số truy vấn nhất định dựa trên câu hỏi nghiên cứu của người dùng. Các truy vấn này sau đó được gửi tới công cụ tìm kiếm. Các bước xử lý tiếp theo nhất quán với minh họa trong hình 4.2.</figcaption>
</figure>

<Parallel>
<template #en>

Technically, the updated architecture is more complex, which could raise concerns about performance due to the additional web searches. If processed sequentially, the response time would increase linearly; for instance, running four web searches would take four times as long. However, you can speed up processing through parallelization, which I'll cover in later sections. For now, we'll start with a sequential processing approach and explore parallelization later.

</template>
<template #vi>

Về mặt kỹ thuật, kiến trúc cập nhật phức tạp hơn, có thể gây lo ngại về hiệu năng do thêm các lần tìm kiếm web. Nếu xử lý tuần tự, thời gian phản hồi sẽ tăng tuyến tính; ví dụ chạy bốn lần tìm kiếm web sẽ tốn gấp bốn thời gian. Tuy vậy bạn có thể tăng tốc xử lý bằng song song hóa (parallelization) — tôi sẽ bàn ở các mục sau. Còn bây giờ, ta sẽ bắt đầu với cách xử lý tuần tự rồi khám phá song song hóa sau.

</template>
</Parallel>
