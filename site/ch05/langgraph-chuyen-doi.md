---
title: "LangGraph Core Components and Conversion"
description: "Thành phần lõi LangGraph và chuyển trợ lý nghiên cứu web thành hệ agent."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Workflow và Agent</span><span class=\"nav-en\">Workflows and Agents</span></span>"
  link: "/ch05/workflow-va-agent"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tìm kiếm ngữ nghĩa</span><span class=\"nav-en\">Semantic Search</span></span>"
  link: "/ch06/tim-kiem-ngu-nghia"
---

# <span class="hh-en">LangGraph Core Components and Conversion</span> <span class="hh-vi">Thành phần lõi và chuyển đổi sang LangGraph</span>

## <span class="hh-en">5.4 LangGraph Core Components</span> <span class="hh-vi">5.4 Các thành phần lõi của LangGraph</span>

<Parallel>
<template #en>

LangGraph provides a robust framework for building stateful, multi-step AI applications. <FigRef figs="5.3">Fig. 5.3</FigRef> presents the core components that form LangGraph application's foundation.

</template>
<template #vi>

LangGraph cung cấp một framework mạnh mẽ để xây ứng dụng AI có trạng thái, nhiều bước. <FigRef figs="5.3">Hình 5.3</FigRef> trình bày các thành phần lõi tạo nên nền tảng ứng dụng LangGraph.

</template>
</Parallel>

<figure id="fig-5-3" data-figs="5.3">
  <img src="/figs/ch05/fig-5-3.jpg" alt="Fig. 5.3 LangGraph core components" />
  <figcaption><strong>Fig. 5.3</strong> LangGraph core Components: a strongly typed state (in this example, modelled with ResearchState) flows through the workflow. Nodes, usually Python functions (like def select_assistant), perform tasks, and edges create directed data flows between nodes, in some cases with conditional paths.<br><strong>Hình 5.3</strong> Các thành phần lõi LangGraph: một state kiểu mạnh (trong ví dụ này mô hình bằng ResearchState) chảy qua workflow. Các node — thường là hàm Python (như def select_assistant) — thực hiện tác vụ, còn các edge tạo luồng dữ liệu có hướng giữa các node, trong vài trường hợp kèm đường có điều kiện.</figcaption>
</figure>

<Parallel>
<template #en>

At the heart of every LangGraph application is a state object — in our example, ResearchState — which defines a clear and strongly typed state for the entire workflow. This state is typically defined as a Python TypedDict, ensuring that data passed between components is well-structured and type-checked.

In a LangGraph, each node functions as a processing unit. Nodes can handle tasks such as generating search queries, calling external APIs, summarizing results, or transforming data. These nodes are usually implemented as Python functions. The edges between nodes determine the directed flow of data, defining how information moves through the graph.

One of LangGraph's powerful features is its conditional edges, which allow you to define dynamic execution paths based on the runtime state. Combined with entry points and end conditions, this gives you full control over where the graph begins, how it progresses, and when it completes.

The following sections walk through how to define and connect these components, enabling you to build systems that can handle complex workflows and adaptive decision-making.

</template>
<template #vi>

Ở trái tim mọi ứng dụng LangGraph là một đối tượng state — trong ví dụ ta là ResearchState — định nghĩa một state rõ ràng, kiểu mạnh cho toàn bộ workflow. State này thường được định nghĩa thành TypedDict của Python, đảm bảo dữ liệu chuyển giữa các thành phần có cấu trúc tốt và được kiểm tra kiểu.

Trong LangGraph, mỗi node hoạt động như một đơn vị xử lý. Node có thể đảm đương các tác vụ như sinh truy vấn tìm kiếm, gọi API ngoài, tóm tắt kết quả hay biến đổi dữ liệu. Các node này thường được cài đặt thành hàm Python. Các edge giữa các node quyết định luồng dữ liệu có hướng, định nghĩa thông tin di chuyển qua đồ thị ra sao.

Một trong những tính năng mạnh của LangGraph là edge có điều kiện, cho phép bạn định nghĩa đường thực thi động dựa trên state lúc chạy. Kết hợp với điểm vào (entry point) và điều kiện kết thúc, bạn có toàn quyền kiểm soát đồ thị bắt đầu ở đâu, tiến triển ra sao và hoàn thành khi nào.

Các mục sau sẽ dắt bạn qua cách định nghĩa và nối các thành phần này, giúp bạn xây hệ thống xử lý được workflow phức tạp và ra quyết định thích ứng.

</template>
</Parallel>

### <span class="hh-en">5.4.1 StateGraph Structure</span> <span class="hh-vi">5.4.1 Cấu trúc StateGraph</span>

<Parallel>
<template #en>

A core utility in LangGraph is the StateGraph class, which you use to define the graph that models your application's workflow. For example:

```python
from langgraph.graph import StateGraph
from typing import TypedDict

class ResearchState(TypedDict): #A
    input_query: str
    intermediate_result: str
    final_output: str

graph = StateGraph(ResearchState) #B
```

</template>
<template #vi>

Một tiện ích lõi trong LangGraph là lớp StateGraph mà bạn dùng để định nghĩa đồ thị mô hình hóa workflow ứng dụng. Ví dụ:

```python
from langgraph.graph import StateGraph
from typing import TypedDict

class ResearchState(TypedDict): #A
    input_query: str
    intermediate_result: str
    final_output: str

graph = StateGraph(ResearchState) #B
```

</template>
</Parallel>

### <span class="hh-en">5.4.2 State Management and Typing</span> <span class="hh-vi">5.4.2 Quản lý state và kiểu dữ liệu</span>

<Parallel>
<template #en>

State management is central to LangGraph applications. Unlike chain-based methods that rely on implicit or loosely typed state, LangGraph enforces explicit, strongly typed state, making workflows more robust and predictable.

Here's an extended version of the ResearchState that adds more detail:

```python
from typing import TypedDict, Optional, List

class ResearchState(TypedDict):
    user_question: str
    assistant_info: Optional[dict]
    search_queries: Optional[List[dict]]
    search_results: Optional[List[dict]]
    research_summary: Optional[str]
    final_report: Optional[str]
```

Each node receives the current state and returns updates that merge into the overall state:

```python
def process_node(state: dict) -> dict:

    result = do_something(state["input_data"]) #A

    return {"output_data": result} #B
```

</template>
<template #vi>

Quản lý state là trung tâm của ứng dụng LangGraph. Khác với phương pháp dạng chain dựa vào state ngầm hay kiểu lỏng, LangGraph ép state tường minh, kiểu mạnh, khiến workflow vững chắc và đoán định hơn.

Dưới đây là bản mở rộng của ResearchState với thêm chi tiết:

```python
from typing import TypedDict, Optional, List

class ResearchState(TypedDict):
    user_question: str
    assistant_info: Optional[dict]
    search_queries: Optional[List[dict]]
    search_results: Optional[List[dict]]
    research_summary: Optional[str]
    final_report: Optional[str]
```

Mỗi node nhận state hiện tại và trả về các cập nhật để gộp vào state chung:

```python
def process_node(state: dict) -> dict:

    result = do_something(state["input_data"]) #A

    return {"output_data": result} #B
```

</template>
</Parallel>

### <span class="hh-en">5.4.3 Node Functions and Edge Definitions</span> <span class="hh-vi">5.4.3 Hàm node và định nghĩa edge</span>

<Parallel>
<template #en>

Nodes represent processing steps. Each node is a function that takes the current state and returns updates. For instance:

```python
def generate_search_queries(state: dict) -> dict:
    """Generate search queries based on user question."""
    question = state["user_question"]
    # Generate queries using an LLM
    queries = llm_generate_queries(question)
    return {"search_queries": queries}

graph.add_node("generate_queries", generate_search_queries) #A
```

Edges define valid transitions between nodes. A simple linear edge looks like this:

```python
graph.add_edge("generate_queries", "perform_searches")
```

A conditional edge uses a function to choose the next node based on the state:

```python
def should_refine_queries(state: dict) -> str:
    if len(state["search_results"]) < 2:
        return "refine_queries"
    else:
        return "summarize_results"

graph.add_conditional_edge("perform_searches", should_refine_queries)
```

</template>
<template #vi>

Node thể hiện các bước xử lý. Mỗi node là một hàm nhận state hiện tại và trả về cập nhật. Ví dụ:

```python
def generate_search_queries(state: dict) -> dict:
    """Generate search queries based on user question."""
    question = state["user_question"]
    # Generate queries using an LLM
    queries = llm_generate_queries(question)
    return {"search_queries": queries}

graph.add_node("generate_queries", generate_search_queries) #A
```

Edge định nghĩa các chuyển tiếp hợp lệ giữa các node. Một edge tuyến tính đơn giản trông thế này:

```python
graph.add_edge("generate_queries", "perform_searches")
```

Edge có điều kiện dùng một hàm để chọn node tiếp theo dựa trên state:

```python
def should_refine_queries(state: dict) -> str:
    if len(state["search_results"]) < 2:
        return "refine_queries"
    else:
        return "summarize_results"

graph.add_conditional_edge("perform_searches", should_refine_queries)
```

</template>
</Parallel>

### <span class="hh-en">5.4.4 Entry Points and End Conditions</span> <span class="hh-vi">5.4.4 Điểm vào và điều kiện kết thúc</span>

<Parallel>
<template #en>

Every graph needs a starting point and clear end conditions. For example:

```python
graph.set_entry_point("parse_question") #A

from langgraph.graph import END
graph.add_edge("write_final_report", END) #B
```

Let's explore a practical application of LangGraph.

</template>
<template #vi>

Mọi đồ thị đều cần một điểm khởi đầu và điều kiện kết thúc rõ ràng. Ví dụ:

```python
graph.set_entry_point("parse_question") #A

from langgraph.graph import END
graph.add_edge("write_final_report", END) #B
```

Ta hãy khám phá một ứng dụng thực tế của LangGraph.

</template>
</Parallel>

## <span class="hh-en">5.5 Turning the Web Research Assistant into an AI Agent</span> <span class="hh-vi">5.5 Biến trợ lý nghiên cứu web thành AI agent</span>

<Parallel>
<template #en>

To demonstrate how LangGraph works, I'll show you how to transform the web research assistant from chapter 4—originally built with LangChain—into an agent-based system. This upgrade allows the application to assess the relevance of summaries from web page results and, if less than 50% of them are relevant, redirect the flow back to generating new search queries. If enough summaries are relevant, the application can proceed to write the final report as usual. Achieving this level of dynamic control would be very complex with plain LangChain, which justifies the move to an agent-based approach with LangGraph. This case study guides you through each step, highlighting the benefits of explicit state management and modular design.

</template>
<template #vi>

Để demo LangGraph vận hành ra sao, tôi sẽ chỉ bạn cách biến trợ lý nghiên cứu web từ chương 4 — vốn xây bằng LangChain — thành một hệ agent. Nâng cấp này cho phép ứng dụng đánh giá độ liên quan của các bản tóm tắt từ kết quả trang web, và nếu chưa tới 50% trong số đó liên quan, nó sẽ chuyển luồng về sinh truy vấn tìm kiếm mới. Nếu đủ bản tóm tắt liên quan, ứng dụng tiến hành viết báo cáo cuối như thường. Đạt mức điều khiển động này bằng LangChain thuần sẽ rất phức tạp — đó chính là lý do chuyển sang cách tiếp cận agent với LangGraph. Nghiên cứu tình huống này dẫn bạn qua từng bước, nhấn mạnh lợi ích của quản lý state tường minh và thiết kế mô-đun.

</template>
</Parallel>

### <span class="hh-en">5.5.1 Original LangChain Implementation Overview</span> <span class="hh-vi">5.5.1 Tổng quan bản cài đặt LangChain gốc</span>

<Parallel>
<template #en>

Our original web research assistant used LangChain's sequential chains. The process followed these steps:

1. Choose the appropriate research assistant based on the user's question.
2. Generate search queries.
3. Perform web searches and collect URLs.
4. Scrape and summarize each search result.
5. Compile a final research report.

Each step fed its output into the next step, as you can see in the extract from the original implementation in listing 5.1:

**Listing 5.1 Original LangChain implementation of the Web Research Assistant**

```python
assistant_instructions_chain = (
    {'user_question': RunnablePassthrough()}
    | ASSISTANT_SELECTION_PROMPT_TEMPLATE
    | get_llm()
    | StrOutputParser()
    | to_obj
)

web_searches_chain = (
    # ...input processing...
    | WEB_SEARCH_PROMPT_TEMPLATE
    | get_llm()
    | StrOutputParser()
    | to_obj
)

web_research_chain = ( #A
    assistant_instructions_chain
    | web_searches_chain
    | search_and_summarization_chain.map()
    | RunnableLambda(lambda x: # ...process results...)
    | RESEARCH_REPORT_PROMPT_TEMPLATE
    | get_llm()
    | StrOutputParser()
)
```

This approach works but has clear limitations:

- The flow is rigid and linear, making it difficult to adapt dynamically based on intermediate results. For instance, a conditional flow that redirects the application to generate new search queries if less than 50% of the summaries are relevant would be cumbersome to implement.
- Error handling is challenging, as the lack of explicit state makes it hard to track and manage failures effectively.
- State is not explicitly managed, which complicates maintaining context across multiple steps.
- Debugging becomes difficult when issues arise, especially with complex flows, since it is unclear which part of the chain failed or why.

</template>
<template #vi>

Trợ lý nghiên cứu web gốc của ta dùng các chain tuần tự của LangChain. Quy trình theo các bước:

1. Chọn trợ lý nghiên cứu phù hợp dựa trên câu hỏi người dùng.
2. Sinh truy vấn tìm kiếm.
3. Tìm kiếm web và gom URL.
4. Cào và tóm tắt từng kết quả tìm kiếm.
5. Biên soạn báo cáo nghiên cứu cuối cùng.

Mỗi bước đưa output cho bước sau, như bạn thấy trong trích đoạn cài đặt gốc ở liệt kê 5.1:

**Liệt kê 5.1 Cài đặt LangChain gốc của Trợ lý nghiên cứu web**

```python
assistant_instructions_chain = (
    {'user_question': RunnablePassthrough()}
    | ASSISTANT_SELECTION_PROMPT_TEMPLATE
    | get_llm()
    | StrOutputParser()
    | to_obj
)

web_searches_chain = (
    # ...input processing...
    | WEB_SEARCH_PROMPT_TEMPLATE
    | get_llm()
    | StrOutputParser()
    | to_obj
)

web_research_chain = ( #A
    assistant_instructions_chain
    | web_searches_chain
    | search_and_summarization_chain.map()
    | RunnableLambda(lambda x: # ...process results...)
    | RESEARCH_REPORT_PROMPT_TEMPLATE
    | get_llm()
    | StrOutputParser()
)
```

Cách này chạy được nhưng có giới hạn rõ ràng:

- Luồng cứng nhắc và tuyến tính, khó thích ứng động dựa trên kết quả trung gian. Ví dụ, một luồng có điều kiện chuyển ứng dụng về sinh truy vấn tìm kiếm mới nếu chưa tới 50% bản tóm tắt liên quan sẽ rất lằng nhằng khi cài đặt.
- Xử lý lỗi đầy thách thức vì thiếu state tường minh khiến việc theo dõi và quản lý lỗi hiệu quả trở nên khó khăn.
- State không được quản lý tường minh, gây phức tạp cho việc duy trì context xuyên suốt nhiều bước.
- Gỡ lỗi trở nên khó khi sự cố nảy sinh, nhất là với luồng phức tạp, vì không rõ phần nào của chain lỗi hay vì sao.

</template>
</Parallel>

### <span class="hh-en">5.5.2 Identifying Components for Conversion</span> <span class="hh-vi">5.5.2 Xác định thành phần cần chuyển đổi</span>

<Parallel>
<template #en>

To convert the web research assistant to LangGraph, I first identify the key components that will serve as nodes. Each node handles a specific part of the process:

- **Assistant Selector:** Determines which type of research assistant to use based on the user's question.
- **Query Generator:** Creates search queries derived from the user's input.
- **Web Searcher:** Conducts searches and gathers URLs based on the generated queries.
- **Content Summarizer:** Scrapes and summarizes the content of web pages.
- **Relevance Evaluator:** Assesses if the summaries are relevant enough to proceed or if new search queries are needed.
- **Report Writer:** Compiles the final research report using the relevant summaries.

Unlike a simple linear flow, this setup introduces a conditional element. After evaluating the relevance of the summaries, the flow can either proceed to the Report Writer if enough content is relevant or redirect back to the Query Generator to create new search queries. This decision is based on a defined threshold (for example, if less than 50% of summaries are relevant) and can repeat up to a maximum of three iterations to avoid infinite loops.

The flow control is managed by a conditional routing function, the route_based_on_relevance, which checks the relevance of the search results and the current iteration count. If the relevance is insufficient and the maximum number of iterations has not been reached, the application generates new queries and repeats the search and evaluation steps. If the maximum iteration count is reached, the application proceeds to compile a report using the available results, regardless of their relevance.

For each component, I define:

- The input state: The data each node requires to function.
- The processing: The tasks each node performs.
- The state updates: The information each node returns to update the overall state.

This modular and conditional approach makes the system flexible and adaptive, which would be cumbersome to achieve with plain LangChain's linear chains.

</template>
<template #vi>

Để chuyển trợ lý nghiên cứu web sang LangGraph, trước hết tôi xác định các thành phần chính sẽ đóng vai node. Mỗi node đảm đương một phần cụ thể của quy trình:

- **Assistant Selector (Bộ chọn trợ lý):** Xác định dùng loại trợ lý nghiên cứu nào dựa trên câu hỏi người dùng.
- **Query Generator (Bộ sinh truy vấn):** Tạo truy vấn tìm kiếm suy từ input người dùng.
- **Web Searcher (Bộ tìm kiếm web):** Tìm kiếm và gom URL dựa trên các truy vấn đã sinh.
- **Content Summarizer (Bộ tóm tắt nội dung):** Cào và tóm tắt nội dung các trang web.
- **Relevance Evaluator (Bộ đánh giá liên quan):** Đánh giá các bản tóm tắt đã đủ liên quan để tiếp tục hay cần truy vấn tìm kiếm mới.
- **Report Writer (Bộ viết báo cáo):** Biên soạn báo cáo nghiên cứu cuối cùng dùng các bản tóm tắt liên quan.

Khác với luồng tuyến tính đơn giản, thiết lập này đưa vào một thành tố có điều kiện. Sau khi đánh giá độ liên quan của các bản tóm tắt, luồng có thể tiến tới Report Writer nếu đủ nội dung liên quan, hoặc chuyển về Query Generator để tạo truy vấn tìm kiếm mới. Quyết định này dựa trên một ngưỡng đã định (ví dụ, nếu chưa tới 50% bản tóm tắt liên quan) và có thể lặp tối đa ba vòng để tránh lặp vô hạn.

Điều khiển luồng do một hàm định tuyến có điều kiện quản lý là route_based_on_relevance, vốn kiểm tra độ liên quan của kết quả tìm kiếm và số vòng hiện tại. Nếu độ liên quan chưa đủ mà chưa chạm số vòng tối đa, ứng dụng sinh truy vấn mới rồi lặp lại các bước tìm kiếm và đánh giá. Nếu chạm số vòng tối đa, ứng dụng tiến hành biên soạn báo cáo bằng kết quả hiện có, bất kể độ liên quan của chúng.

Với mỗi thành phần, tôi định nghĩa:

- Input state: Dữ liệu mỗi node cần để hoạt động.
- Processing: Các tác vụ mỗi node thực hiện.
- State update: Thông tin mỗi node trả về để cập nhật state chung.

Cách tiếp cận mô-đun và có điều kiện này khiến hệ thống linh hoạt, thích ứng — điều sẽ rất lằng nhằng nếu làm bằng chain tuyến tính của LangChain thuần.

</template>
</Parallel>

### <span class="hh-en">5.5.3 Step-by-Step Transformation Process</span> <span class="hh-vi">5.5.3 Quy trình chuyển đổi từng bước</span>

<Parallel>
<template #en>

Now, I'll guide you through the process of converting a LangChain application to LangGraph. The following is a simplified version of the actual code, which you can find in the GitHub repository.

**Step 1: Define the State**

The first step is to design the state structure that will flow through the graph. A well-defined state helps you keep track of data across all nodes. In our case we'll model a composite state using inner types, as shown in listing 5.2.

**Listing 5.2 State type of the LangGraph based Research assistant**

```python
from typing import TypedDict, List, Optional

class AssistantInfo(TypedDict): #A
    assistant_type: str
    assistant_instructions: str
    user_question: str

class SearchQuery(TypedDict): #A
    search_query: str
    user_question: str

class SearchResult(TypedDict): #A
    result_url: str
    search_query: str
    user_question: str
    is_fallback: Optional[bool]

class SearchSummary(TypedDict): #A
    summary: str
    result_url: str
    user_question: str
    is_fallback: Optional[bool]

class ResearchReport(TypedDict): #A
    report: str

class ResearchState(TypedDict): #B
    user_question: str
    assistant_info: Optional[AssistantInfo]
    search_queries: Optional[List[SearchQuery]]
    search_results: Optional[List[SearchResult]]
    search_summaries: Optional[List[SearchSummary]]
    research_summary: Optional[str]
    final_report: Optional[str]
    used_fallback_search: Optional[bool]
    relevance_evaluation: Optional[Dict[str, Any]]
    should_regenerate_queries: Optional[bool]
    iteration_count: Optional[int]
```

This state structure clearly defines the data available at each stage, reducing ambiguity and simplifying debugging.

**Step 2: Convert Components to Node Functions**

Next, I convert each component into a node function. Each function takes the current state, processes it, and returns updated state information, as you can see in listing 5.3.

**Listing 5.3 Node functions**

```python
def select_assistant(state: dict) -> dict:
    """Select the appropriate research assistant."""
    user_question = state["user_question"]

    # Use the LLM to select an assistant
    prompt = ASSISTANT_SELECTION_PROMPT_TEMPLATE.format(
        user_question=user_question
    )
    response = get_llm().invoke(prompt)

    assistant_info = parse_assistant_info(response.content) #A

    return {"assistant_info": assistant_info} #B

def generate_search_queries(state: dict) -> dict:
    """Generate search queries based on the question."""
    assistant_info = state["assistant_info"]
    user_question = state["user_question"]

    prompt = WEB_SEARCH_PROMPT_TEMPLATE.format( #C
        assistant_instructions=assistant_info["assistant_instructions"],
        user_question=user_question,
        num_search_queries=3
    )
    response = get_llm().invoke(prompt)

    search_queries = parse_search_queries(response.content) #D

    return {"search_queries": search_queries} #E
```

Additional node functions follow the same pattern, each handling its own task.

**Step 3: Define the Graph Structure**

With node functions in place, I create the graph and define how the nodes connect, establishing the execution order and data flow, as shown in Listing 5.4. Unlike a simple linear chain, this version of the graph introduces a new node for relevance evaluation and a conditional edge that dynamically alters the flow based on the relevance of the search results.

**Listing 5.4 Graph structure**

```python
from langgraph.graph import StateGraph, END

graph = StateGraph(ResearchState) #A

graph.add_node("select_assistant", select_assistant) #B
graph.add_node("generate_search_queries", generate_search_queries) #B
graph.add_node("perform_web_searches", perform_web_searches) #B
graph.add_node("summarize_search_results", summarize_search_results) #B
graph.add_node("evaluate_search_relevance", evaluate_search_relevance) #B
graph.add_node("write_research_report", write_research_report) #B

def route_based_on_relevance(state): #C
    iteration_count = state.get("iteration_count", 0) + 1
    state["iteration_count"] = iteration_count

    if iteration_count >= 3:
        return "write_research_report"
    if state.get("should_regenerate_queries", False):
        return "generate_search_queries"
    return "write_research_report"

graph.add_edge("select_assistant", "generate_search_queries") #D
graph.add_edge("generate_search_queries", "perform_web_searches") #D
graph.add_edge("perform_web_searches", "summarize_search_results") #D
graph.add_edge("summarize_search_results", "evaluate_search_relevance") #D
graph.add_edge("write_research_report", END) #D

graph.add_conditional_edges( #E
    "evaluate_search_relevance",
    route_based_on_relevance,
    {
        "generate_search_queries": "generate_search_queries",
        "write_research_report": "write_research_report"
    }
)

graph.set_entry_point("select_assistant") #F
```

The new relevance evaluation node checks if enough of the summarized results are relevant. If less than 50% of them meet the criteria, the graph redirects the flow back to the Query Generator to refine the search. If the summaries are sufficient or if the maximum of three iterations is reached, it moves forward to compile the final report. This conditional flow is a significant enhancement over the rigid linear chains of LangChain, allowing the system to adapt dynamically based on intermediate results.

**Step 4: Compile and Run the Graph**

After defining the graph, I compile it and run it using an initial state, as shown in listing 5.5. This step involves setting up an initial state with all required fields, including additional parameters for controlling the conditional flow, such as should_regenerate_queries and iteration_count.

**Listing 5.5 Running the graph**

```python
app = graph.compile() #A

initial_state = { #B
    "user_question": " What can you tell me about Astorga's roman spas?",
    "assistant_info": None,
    "search_queries": None,
    "search_results": None,
    "search_summaries": None,
    "research_summary": None,
    "final_report": None,
    "used_fallback_search": False,
    "relevance_evaluation": None,
    "should_regenerate_queries": None,
    "iteration_count": 0
}

result = app.invoke(initial_state) #C

final_report = result["final_report"] #D
```

By introducing conditional edges and relevance evaluation, this step-by-step process transforms a rigid, linear chain into a flexible, stateful, and adaptive agent-based workflow. The system can now evaluate its own results, adapt by refining search queries if needed, and ensure that the final report is based on sufficiently relevant information. This adaptability would be cumbersome to implement in plain LangChain, justifying the shift to LangGraph for complex LLM applications.

</template>
<template #vi>

Giờ tôi sẽ dẫn bạn qua quy trình chuyển một ứng dụng LangChain sang LangGraph. Sau đây là bản đơn giản hóa của code thực tế mà bạn có thể tìm trong repository GitHub.

**Bước 1: Định nghĩa State**

Bước đầu là thiết kế cấu trúc state sẽ chảy qua đồ thị. Một state định nghĩa tốt giúp bạn theo dõi dữ liệu trên mọi node. Trong trường hợp ta, ta sẽ mô hình một state phức hợp dùng các kiểu trong, như trong liệt kê 5.2.

**Liệt kê 5.2 Kiểu state của Trợ lý nghiên cứu dùng LangGraph**

```python
from typing import TypedDict, List, Optional

class AssistantInfo(TypedDict): #A
    assistant_type: str
    assistant_instructions: str
    user_question: str

class SearchQuery(TypedDict): #A
    search_query: str
    user_question: str

class SearchResult(TypedDict): #A
    result_url: str
    search_query: str
    user_question: str
    is_fallback: Optional[bool]

class SearchSummary(TypedDict): #A
    summary: str
    result_url: str
    user_question: str
    is_fallback: Optional[bool]

class ResearchReport(TypedDict): #A
    report: str

class ResearchState(TypedDict): #B
    user_question: str
    assistant_info: Optional[AssistantInfo]
    search_queries: Optional[List[SearchQuery]]
    search_results: Optional[List[SearchResult]]
    search_summaries: Optional[List[SearchSummary]]
    research_summary: Optional[str]
    final_report: Optional[str]
    used_fallback_search: Optional[bool]
    relevance_evaluation: Optional[Dict[str, Any]]
    should_regenerate_queries: Optional[bool]
    iteration_count: Optional[int]
```

Cấu trúc state này định nghĩa rõ dữ liệu khả dụng ở mỗi giai đoạn, giảm mơ hồ và đơn giản hóa gỡ lỗi.

**Bước 2: Chuyển các thành phần thành hàm node**

Tiếp theo, tôi chuyển mỗi thành phần thành một hàm node. Mỗi hàm nhận state hiện tại, xử lý rồi trả về thông tin state đã cập nhật, như bạn thấy trong liệt kê 5.3.

**Liệt kê 5.3 Các hàm node**

```python
def select_assistant(state: dict) -> dict:
    """Select the appropriate research assistant."""
    user_question = state["user_question"]

    # Use the LLM to select an assistant
    prompt = ASSISTANT_SELECTION_PROMPT_TEMPLATE.format(
        user_question=user_question
    )
    response = get_llm().invoke(prompt)

    assistant_info = parse_assistant_info(response.content) #A

    return {"assistant_info": assistant_info} #B

def generate_search_queries(state: dict) -> dict:
    """Generate search queries based on the question."""
    assistant_info = state["assistant_info"]
    user_question = state["user_question"]

    prompt = WEB_SEARCH_PROMPT_TEMPLATE.format( #C
        assistant_instructions=assistant_info["assistant_instructions"],
        user_question=user_question,
        num_search_queries=3
    )
    response = get_llm().invoke(prompt)

    search_queries = parse_search_queries(response.content) #D

    return {"search_queries": search_queries} #E
```

Các hàm node còn lại theo cùng mẫu, mỗi hàm xử lý việc riêng của nó.

**Bước 3: Định nghĩa cấu trúc đồ thị**

Đã có các hàm node, tôi tạo đồ thị và định nghĩa cách các node nối nhau, thiết lập thứ tự thực thi và luồng dữ liệu như trong liệt kê 5.4. Khác với chain tuyến tính đơn giản, bản đồ thị này đưa thêm một node đánh giá liên quan và một edge có điều kiện làm thay đổi động luồng dựa trên độ liên quan của kết quả tìm kiếm.

**Liệt kê 5.4 Cấu trúc đồ thị**

```python
from langgraph.graph import StateGraph, END

graph = StateGraph(ResearchState) #A

graph.add_node("select_assistant", select_assistant) #B
graph.add_node("generate_search_queries", generate_search_queries) #B
graph.add_node("perform_web_searches", perform_web_searches) #B
graph.add_node("summarize_search_results", summarize_search_results) #B
graph.add_node("evaluate_search_relevance", evaluate_search_relevance) #B
graph.add_node("write_research_report", write_research_report) #B

def route_based_on_relevance(state): #C
    iteration_count = state.get("iteration_count", 0) + 1
    state["iteration_count"] = iteration_count

    if iteration_count >= 3:
        return "write_research_report"
    if state.get("should_regenerate_queries", False):
        return "generate_search_queries"
    return "write_research_report"

graph.add_edge("select_assistant", "generate_search_queries") #D
graph.add_edge("generate_search_queries", "perform_web_searches") #D
graph.add_edge("perform_web_searches", "summarize_search_results") #D
graph.add_edge("summarize_search_results", "evaluate_search_relevance") #D
graph.add_edge("write_research_report", END) #D

graph.add_conditional_edges( #E
    "evaluate_search_relevance",
    route_based_on_relevance,
    {
        "generate_search_queries": "generate_search_queries",
        "write_research_report": "write_research_report"
    }
)

graph.set_entry_point("select_assistant") #F
```

Node đánh giá liên quan mới kiểm tra xem đã đủ kết quả tóm tắt liên quan chưa. Nếu chưa tới 50% đạt tiêu chí, đồ thị chuyển luồng về Query Generator để mài lại tìm kiếm. Nếu các bản tóm tắt đã đủ hoặc chạm tối đa ba vòng, nó tiến tới biên soạn báo cáo cuối. Luồng có điều kiện này là cải tiến đáng kể so với chain tuyến tính cứng nhắc của LangChain, cho phép hệ thống thích ứng động dựa trên kết quả trung gian.

**Bước 4: Biên dịch và chạy đồ thị**

Định nghĩa xong đồ thị, tôi biên dịch nó rồi chạy bằng một state khởi đầu như trong liệt kê 5.5. Bước này gồm dựng state khởi đầu với đầy đủ trường cần thiết, kể cả các tham số bổ sung điều khiển luồng có điều kiện như should_regenerate_queries và iteration_count.

**Liệt kê 5.5 Chạy đồ thị**

```python
app = graph.compile() #A

initial_state = { #B
    "user_question": " What can you tell me about Astorga's roman spas?",
    "assistant_info": None,
    "search_queries": None,
    "search_results": None,
    "search_summaries": None,
    "research_summary": None,
    "final_report": None,
    "used_fallback_search": False,
    "relevance_evaluation": None,
    "should_regenerate_queries": None,
    "iteration_count": 0
}

result = app.invoke(initial_state) #C

final_report = result["final_report"] #D
```

Bằng cách đưa vào edge có điều kiện và đánh giá liên quan, quy trình từng bước này biến một chain tuyến tính cứng nhắc thành workflow agent linh hoạt, có trạng thái và thích ứng. Hệ thống giờ có thể tự đánh giá kết quả, thích ứng bằng cách mài lại truy vấn tìm kiếm khi cần, và đảm bảo báo cáo cuối dựa trên thông tin đủ liên quan. Khả năng thích ứng này sẽ rất lằng nhằng nếu cài bằng LangChain thuần — đó là lý do chuyển sang LangGraph cho các ứng dụng LLM phức tạp.

</template>
</Parallel>

### <span class="hh-en">5.5.4 Code Comparison and Benefits Realized</span> <span class="hh-vi">5.5.4 Đối chiếu code và lợi ích đạt được</span>

<Parallel>
<template #en>

The LangGraph approach offers significant benefits:

- **Explicit State Management:** The state is clearly defined and passed through each node, making data handling transparent and reliable.
- **Modular Components:** Each node handles a single task, simplifying testing, debugging, and maintenance.
- **Clear Flow Control:** The graph structure visually represents the execution order and data flow, making it easier to trace and understand complex processes.
- **Easier Debugging:** With well-defined nodes and edges, it's straightforward to identify where errors occur and what data caused them.
- **Enhanced Error Handling:** Each node can implement specific error-handling strategies without affecting the rest of the system.
- **Conditional Flow Control:** The introduction of conditional edges based on relevance evaluation allows the application to dynamically alter its path—either refining search queries if results are insufficient or proceeding to report writing. This adaptability ensures that the application can respond intelligently to intermediate results, which would be cumbersome to implement in plain LangChain.
- **Future Extensibility:** Adding or modifying nodes requires minimal changes to the overall system, allowing for smooth upgrades and new capabilities.

This case study demonstrates how LangGraph enhances flexibility, control, and adaptability in complex, multi-step AI applications compared to traditional LangChain chains. The ability to implement conditional flows based on runtime evaluations makes LangGraph a powerful choice for building smart, context-aware agent-based systems.

</template>
<template #vi>

Cách tiếp cận LangGraph mang lại lợi ích đáng kể:

- **Quản lý state tường minh (Explicit State Management):** State được định nghĩa rõ và chuyển qua từng node, khiến xử lý dữ liệu minh bạch và đáng tin.
- **Thành phần mô-đun (Modular Components):** Mỗi node xử lý một việc duy nhất, đơn giản hóa kiểm thử, gỡ lỗi và bảo trì.
- **Điều khiển luồng rõ ràng (Clear Flow Control):** Cấu trúc đồ thị thể hiện trực quan thứ tự thực thi và luồng dữ liệu, giúp truy vết và hiểu quy trình phức tạp dễ hơn.
- **Gỡ lỗi dễ hơn (Easier Debugging):** Với node và edge định nghĩa tốt, việc xác định lỗi xảy ra ở đâu và dữ liệu nào gây ra rất thẳng tuột.
- **Xử lý lỗi tốt hơn (Enhanced Error Handling):** Mỗi node có thể cài chiến lược xử lý lỗi riêng mà không ảnh hưởng phần còn lại của hệ thống.
- **Điều khiển luồng có điều kiện (Conditional Flow Control):** Việc đưa edge có điều kiện dựa trên đánh giá liên quan cho phép ứng dụng thay đổi động lộ trình — hoặc mài lại truy vấn tìm kiếm nếu kết quả chưa đủ, hoặc tiến tới viết báo cáo. Khả năng thích ứng này đảm bảo ứng dụng phản ứng thông minh với kết quả trung gian — điều sẽ rất lằng nhằng nếu cài bằng LangChain thuần.
- **Mở rộng tương lai (Future Extensibility):** Thêm hay sửa node chỉ cần thay đổi tối thiểu lên toàn hệ thống, cho phép nâng cấp mượt mà và thêm năng lực mới.

Nghiên cứu tình huống này demo LangGraph tăng cường linh hoạt, kiểm soát và thích ứng ra sao trong các ứng dụng AI phức tạp, nhiều bước so với chain LangChain truyền thống. Khả năng cài luồng có điều kiện dựa trên đánh giá lúc chạy khiến LangGraph thành lựa chọn mạnh mẽ để xây hệ agent thông minh, nhận biết context.

</template>
</Parallel>

## <span class="hh-en">5.6 Summary</span> <span class="hh-vi">5.6 Tổng kết</span>

<Parallel>
<template #en>

- Agentic workflows follow fixed, predictable steps, while agents use LLMs for reasoning, dynamic tool selection, and real-time adaptation.
- Moving from basic LangChain apps to agentic workflows with LangGraph gives greater control and flexibility for complex tasks.
- LangGraph extends LangChain with stateful, multi-step workflows organized as nodes, edges, and explicit state updates.
- Replacing linear chains with LangGraph enables explicit state tracking and conditional branching, simplifying debugging and error handling.
- Conditional flows based on runtime evaluations let applications adapt, such as re-running searches when results are insufficient.
- Core components include the StateGraph, node functions, and well-defined edges and entry points for maintainable, extensible designs.
- The case study shows converting a web research assistant from a rigid chain to a flexible agent-based system with modular design and clear state management.
- LangGraph boosts control, modularity, and future scalability, enabling complex decision-making and better overall performance.

</template>
<template #vi>

- Workflow agentic theo các bước cố định, đoán định được, còn agent dùng LLM để suy luận, chọn tool động và thích ứng thời gian thực.
- Chuyển từ app LangChain cơ bản sang workflow agentic với LangGraph cho khả năng kiểm soát và linh hoạt lớn hơn cho tác vụ phức tạp.
- LangGraph mở rộng LangChain bằng workflow có trạng thái, nhiều bước, tổ chức thành node, edge và cập nhật state tường minh.
- Thay chain tuyến tính bằng LangGraph cho phép theo dõi state tường minh và rẽ nhánh có điều kiện, đơn giản hóa gỡ lỗi và xử lý lỗi.
- Luồng có điều kiện dựa trên đánh giá lúc chạy giúp ứng dụng thích ứng, như chạy lại tìm kiếm khi kết quả chưa đủ.
- Các thành phần lõi gồm StateGraph, hàm node cùng edge và điểm vào định nghĩa tốt cho thiết kế dễ bảo trì, dễ mở rộng.
- Nghiên cứu tình huống cho thấy việc chuyển trợ lý nghiên cứu web từ chain cứng nhắc thành hệ agent linh hoạt với thiết kế mô-đun và quản lý state rõ ràng.
- LangGraph tăng cường kiểm soát, tính mô-đun và khả năng mở rộng tương lai, cho phép ra quyết định phức tạp và hiệu năng tổng thể tốt hơn.

</template>
</Parallel>
