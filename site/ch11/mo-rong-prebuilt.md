---
title: "11.6 Expanding Your Agent: Adding a Weather Forecast Tool"
description: "Thêm tool thời tiết, dẫn dắt LLM và dùng React agent dựng sẵn."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ghép đồ thị và thực thi</span><span class=\"nav-en\">Assembling and Running the Graph</span></span>"
  link: "/ch11/ghep-do-thi"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Booking và Router</span><span class=\"nav-en\">Booking and Router Agents</span></span>"
  link: "/ch12/booking-router"
---

# <span class="hh-en">11.6 Expanding Your Agent: Adding a Weather Forecast Tool</span> <span class="hh-vi">11.6 Mở rộng agent: thêm tool dự báo thời tiết</span>

<Parallel>
<template #en>

So far, our agent has been able to answer travel-related queries using semantic search over curated travel content. But real-world travel advice often depends on dynamic, real-time information—like the weather! In this section, you'll learn how to extend your agent by adding a second tool, enabling it to respond with context-aware answers based on current conditions.

</template>
<template #vi>

Tới đây, agent của ta đã trả lời được truy vấn du lịch bằng tìm kiếm ngữ nghĩa trên nội dung tuyển. Nhưng lời khuyên du lịch thực tế thường phụ thuộc thông tin động, thời gian thực — như thời tiết! Trong mục này, bạn sẽ học mở rộng agent bằng cách thêm một tool thứ hai để nó trả lời nhạy context dựa trên điều kiện hiện tại.

</template>
</Parallel>

### <span class="hh-en">11.6.1 Implementing a Mock Weather Service</span> <span class="hh-vi">11.6.1 Cài đặt dịch vụ thời tiết giả lập</span>

<Parallel>
<template #en>

To illustrate the process, start by copying your main_01_01.py file to a new script called main_02_01.py. This will help you track each evolutionary step in your agent's development.

First, let's introduce a mock weather service. This service will simulate real-time weather data for any given town, returning both a weather condition (such as "sunny" or "rainy") and a temperature. You can see the implementation of the WeatherForecastService in listing 11.10:

**Listing 11.10 WeatherForecastService**

</template>
<template #vi>

Để minh họa quy trình, hãy bắt đầu bằng việc chép file main_01_01.py thành một script mới tên main_02_01.py. Nhờ vậy bạn theo dõi được từng bước tiến hóa trong phát triển agent.

Trước tiên, ta hãy đưa vào một dịch vụ thời tiết giả (mock). Dịch vụ này sẽ mô phỏng dữ liệu thời tiết thời gian thực cho bất kỳ thị trấn nào, trả về cả điều kiện thời tiết (như "sunny" hay "rainy") lẫn nhiệt độ. Bạn có thể thấy triển khai của WeatherForecastService trong liệt kê 11.10:

**Liệt kê 11.10 WeatherForecastService**

</template>
</Parallel>

```python
class WeatherForecast(TypedDict):
    town: str
    weather: Literal["sunny", "foggy", "rainy", "windy"]
    temperature: int

class WeatherForecastService:
    _weather_options = ["sunny", "foggy", "rainy", "windy"]
    _temp_min = 18
    _temp_max = 31

    @classmethod
    def get_forecast(cls, town: str) -> Optional[WeatherForecast]:  # A

        weather = random.choice(cls._weather_options)
        temperature = random.randint(cls._temp_min, cls._temp_max)
        return WeatherForecast(town=town, weather=weather, temperature=temperature)
```

<Parallel>
<template #en>

This mock service chooses a random weather condition and temperature within a typical summer range for Cornwall. Later, you can swap this out for a real-world weather API if desired.

</template>
<template #vi>

Dịch vụ giả này chọn ngẫu nhiên một điều kiện thời tiết và nhiệt độ trong dải hè điển hình của Cornwall. Sau này bạn có thể thế bằng một API thời tiết thật nếu muốn.

</template>
</Parallel>

### <span class="hh-en">11.6.2 Creating the Weather Forecast Tool</span> <span class="hh-vi">11.6.2 Tạo tool dự báo thời tiết</span>

<Parallel>
<template #en>

With the mock service in place, the next step is to create a tool that wraps it, making weather data available to the agent. Here's how you can define the tool function and add it to your agent's toolkit:

</template>
<template #vi>

Khi dịch vụ giả đã có, bước tiếp là tạo một tool bọc nó để agent dùng được dữ liệu thời tiết. Dưới đây là cách định nghĩa hàm tool và thêm nó vào bộ tool của agent:

</template>
</Parallel>

```python
@tool
def weather_forecast(town: str) -> dict:
    """Get a mock weather forecast for a given town. Returns a WeatherForecast dict."""
    forecast = WeatherForecastService.get_forecast(town)
    if forecast is None:
        return {"error": f"No weather data available for '{town}'."}
    return forecast
```

<Parallel>
<template #en>

The weather_forecast tool provides a mock weather forecast for a given town. When called with a town name, it returns a dictionary containing the weather conditions (such as sunny, foggy, rainy, or windy) and temperature for that location. If no data is available, it returns an error message instead. This tool allows the agent to incorporate simulated real-time weather information into its responses.

</template>
<template #vi>

Tool weather_forecast cho dự báo thời tiết giả của một thị trấn. Khi gọi với tên thị trấn, nó trả một từ điển chứa điều kiện thời tiết (như sunny, foggy, rainy hay windy) và nhiệt độ của nơi đó. Nếu không có dữ liệu, nó trả một thông báo lỗi. Tool này cho phép agent đưa thông tin thời tiết thời gian thực mô phỏng vào câu trả lời.

</template>
</Parallel>

### <span class="hh-en">11.6.3 Updating the Agent for Multi-Tool Support</span> <span class="hh-vi">11.6.3 Cập nhật agent để hỗ trợ đa tool</span>

<Parallel>
<template #en>

Finally, make sure your LLM model is set up to use tool calling and recognizes both available tools:

</template>
<template #vi>

Cuối cùng, hãy chắc mô hình LLM đã dựng để dùng tool calling và nhận cả hai tool hiện có:

</template>
</Parallel>

```python
TOOLS = [search_travel_info, weather_forecast]  # A

llm_model = ChatOpenAI(
    temperature=0,
    model="gpt-4.1-mini",  # B
    use_responses_api=True  # B
)
llm_with_tools = llm_model.bind_tools(TOOLS)  # C
```

<Parallel>
<template #en>

With this setup, your agent is now equipped to handle both travel queries and weather checks, giving it the foundation to provide much more accurate and useful responses. In the next sections, you'll see how to guide the LLM to use both tools effectively, and observe the agent's new capabilities in action.

This workflow not only shows how to extend your agent's toolset, but also demonstrates the modular, incremental approach that makes agentic systems with LangGraph and LangChain so powerful.

</template>
<template #vi>

Với thiết lập này, agent của bạn giờ lo được cả truy vấn du lịch lẫn kiểm tra thời tiết, có nền để cho câu trả lời chính xác và hữu ích hơn nhiều. Ở các mục sau, bạn sẽ thấy cách dẫn LLM dùng hiệu quả cả hai tool và quan sát năng lực mới của agent lúc hành động.

Workflow này không chỉ cho thấy cách mở rộng bộ tool của agent mà còn minh họa cách tiếp cận mô-đun, tăng dần vốn khiến các hệ agentic bằng LangGraph và LangChain mạnh đến vậy.

</template>
</Parallel>

## <span class="hh-en">11.7 Executing the Multi-Tool Agent</span> <span class="hh-vi">11.7 Thực thi agent đa tool</span>

<Parallel>
<template #en>

With your weather forecast tool registered, your agent can now synthesize answers that combine travel information and real-time weather conditions. The beauty of this modular approach is that adding a new tool requires no changes to your agent's graph structure. All orchestration is handled by the LLM and the tool calling protocol.

</template>
<template #vi>

Khi tool dự báo thời tiết đã đăng ký, agent của bạn giờ có thể tổng hợp đáp án kết hợp thông tin du lịch và điều kiện thời tiết thời gian thực. Vẻ đẹp của cách mô-đun này là thêm tool mới không đòi đổi cấu trúc đồ thị agent. Mọi điều phối do LLM và giao thức tool calling lo.

</template>
</Parallel>

### <span class="hh-en">11.7.1 Running the Multi-Tool Agent (Initial Behavior)</span> <span class="hh-vi">11.7.1 Chạy agent đa tool (hành vi ban đầu)</span>

<Parallel>
<template #en>

Let's put the new capabilities to the test. Set the same breakpoints as before—especially in the tool execution and LLM nodes—and add a breakpoint at the start of weather_forecast().

Run main_02_01.py in debug mode (F5) and enter the following prompt:

</template>
<template #vi>

Ta hãy thử năng lực mới. Hãy đặt lại các breakpoint như trước — nhất là ở node chạy tool và node LLM — và thêm một breakpoint ở đầu weather_forecast().

Hãy chạy main_02_01.py ở chế độ debug (F5) và nhập prompt sau:

</template>
</Parallel>

```text
You: Suggest two Cornwall beach towns with nice weather
```

### <span class="hh-en">Incorrect Behavior: LLM Defaults to Internal Knowledge</span> <span class="hh-vi">Hành vi sai: LLM mặc định dùng kiến thức nội tại</span>

<Parallel>
<template #en>

After submitting your query, your first breakpoint will hit in llm_node(). Step through to the last line and inspect the value of response_message.tool_calls:

</template>
<template #vi>

Sau khi gửi truy vấn, breakpoint đầu của bạn sẽ dừng ở llm_node(). Hãy bước tới dòng cuối và kiểm tra giá trị của response_message.tool_calls:

</template>
</Parallel>

```python
[{'name': 'weather_forecast', 'args': {'town': 'Newquay'}, 'id': 'call_[...]'},
{'name': 'weather_forecast', 'args': {'town': 'Falmouth'}, 'id': 'call_[...]'}]
```

<Parallel>
<template #en>

Here, the LLM has simply picked two towns it "knows" (Newquay and Falmouth) and asked for their weather, without consulting your semantic search tool at all. This is typical of a model using its internal knowledge base rather than the tools provided—something we want to avoid for reliability and accuracy.

Why does this happen? The LLM is acting on its pre-training and defaulting to what it already "knows" about Cornwall, rather than querying your up-to-date data.

</template>
<template #vi>

Ở đây, LLM đơn giản chọn hai thị trấn nó "biết" (Newquay và Falmouth) rồi hỏi thời tiết của chúng, không hề hỏi tool tìm kiếm ngữ nghĩa. Đây là điển hình của mô hình dùng tri thức nội tại thay vì tool cung cấp — điều ta muốn tránh vì độ tin cậy và chính xác.

Sao lại vậy? LLM đang hành động theo tiền huấn luyện và mặc định dùng điều nó đã "biết" về Cornwall thay vì truy vấn dữ liệu cập nhật của bạn.

</template>
</Parallel>

### <span class="hh-en">11.7.2 Improving LLM Tool Usage with System Guidance</span> <span class="hh-vi">11.7.2 Cải thiện dùng tool của LLM bằng hướng dẫn hệ thống</span>

<Parallel>
<template #en>

To nudge the LLM towards tool use and away from hallucinations, let's make its instructions and tool descriptions clearer. Make a copy of your script as main_02_02.py, and update the tool definitions:

</template>
<template #vi>

Để đẩy LLM về phía dùng tool và xa ảo giác, ta hãy làm hướng dẫn và mô tả tool của nó rõ hơn. Hãy chép script thành main_02_02.py và cập nhật các định nghĩa tool:

</template>
</Parallel>

```python
@tool(description="Search travel information about destinations in England.")
def search_travel_info(query: str) -> str:
    ...

@tool(description="Get the weather forecast, given a town name.")
def weather_forecast(town: str) -> dict:
    ...
```

<Parallel>
<template #en>

Next, introduce a guiding SystemMessage in your llm_node():

</template>
<template #vi>

Tiếp theo, hãy đưa một SystemMessage dẫn dắt vào llm_node():

</template>
</Parallel>

```python
system_message = SystemMessage(content="You are a helpful assistant that can search travel information and check weather using the available tools. Always use the tools; do not rely on your own knowledge.")

current_messages.append(system_message)
```

<Parallel>
<template #en>

You can see the amended llm_node() function in listing 11.11:

**Listing 11.11 Guiding tool selection**

</template>
<template #vi>

Bạn có thể thấy hàm llm_node() sửa đổi trong liệt kê 11.11:

**Liệt kê 11.11 Dẫn dắt chọn tool**

</template>
</Parallel>

```python
def llm_node(state: AgentState):  # A
    """LLM node that decides whether to call the search tool."""
    current_messages = state["messages"]  # B
    system_message = SystemMessage(content="You are a helpful assistant that can search travel information and check weather using the available tools. Always use the tools; do not rely on your own knowledge.")  # C
    current_messages.append(system_message)  # D
    respose_message = llm_with_tools.invoke(current_messages)  # E

    return {"messages": [respose_message]}  # F
```

<Parallel>
<template #en>

Restart your application in debug mode and ask:

</template>
<template #vi>

Hãy khởi động lại ứng dụng ở chế độ debug và hỏi:

</template>
</Parallel>

```text
You: Suggest two Cornwall beach towns with nice weather
```

<Parallel>
<template #en>

At your first breakpoint in llm_node(), examine current_messages before and after appending the system message. Then, check respose_message—now, you'll see the following tool call:

</template>
<template #vi>

Ở breakpoint đầu trong llm_node(), hãy xem current_messages trước và sau khi nối system message. Rồi kiểm tra respose_message — giờ bạn sẽ thấy tool call sau:

</template>
</Parallel>

```python
[{'name': 'search_travel_info', 'args': {'query': 'beach towns in Cornwall'}, ...}]
```

<Parallel>
<template #en>

What does this mean?

The LLM is now forced to use your semantic search tool for candidate beach towns, and won't pick them "from its own knowledge." This minimizes hallucinations and guarantees the data used comes from your knowledge base.

Continue stepping through the code (F5). Right before you submit the current_messages to the LLM again, your messages will look like:

</template>
<template #vi>

Điều này nghĩa là gì?

LLM giờ buộc phải dùng tool tìm kiếm ngữ nghĩa để tìm thị trấn biển ứng viên, không chọn chúng "từ tri thức của nó" nữa. Việc này giảm thiểu ảo giác và bảo đảm dữ liệu dùng đến từ cơ sở tri thức của bạn.

Hãy bước tiếp qua code (F5). Ngay trước khi gửi current_messages cho LLM lần nữa, các message của bạn sẽ như sau:

</template>
</Parallel>

```python
[HumanMessage(content='Suggest 2 Cornwall beach towns with nice weather', [...]),
SystemMessage(content='You are a helpful assistant that can search travel information and check weather [...]', [...]),
AIMessage(content=[], ..., tool_calls=[{'name': 'search_travel_info', 'args': {...}}, ...]),
ToolMessage(content='"<p id=\\"mwrg\\">Cornwall, in particular Newquay, is the UK\'s surfing capital [...]", [...]'),
SystemMessage(content='You are a helpful assistant that can search travel information and check weather [...]', [...])]
```

<Parallel>
<template #en>

From the ToolMessage, the LLM now receives a list of possible beach towns from your vector store.

Next, as you step through and reach llm_node() again, the LLM will issue calls for the weather forecast in two of these towns:

</template>
<template #vi>

Từ ToolMessage, LLM giờ nhận một danh sách thị trấn biển có thể từ vector store của bạn.

Tiếp theo, khi bạn bước tới và lại tới llm_node(), LLM sẽ phát các call dự báo thời tiết cho hai thị trấn trong đó:

</template>
</Parallel>

```python
AIMessage(content=[], ..., tool_calls=[
{'name': 'weather_forecast', 'args': {'town': 'Newquay'}, 'id': 'call_[...]'},
{'name': 'weather_forecast', 'args': {'town': 'St Ives'}, 'id': 'call_[...]'}])
```

<Parallel>
<template #en>

The towns selected by the LLM might differ in your run, but they'll always come from the results of your semantic search tool.

Step through the weather tool calls—each ToolMessage you inspect should look like:

</template>
<template #vi>

Các thị trấn LLM chọn có thể khác ở lần chạy của bạn, nhưng chúng luôn đến từ kết quả của tool tìm kiếm ngữ nghĩa.

Hãy bước qua các tool call thời tiết — mỗi ToolMessage bạn xem sẽ như sau:

</template>
</Parallel>

```python
ToolMessage(content='{"town": "Newquay", "weather": "foggy", "temperature": [...]}', [...])
ToolMessage(content='{"town": "St Ives", "weather": "windy", "temperature": [...]}', [...])
```

### <span class="hh-en">What If the Weather Isn't Good?</span> <span class="hh-vi">Nếu thời tiết xấu thì sao?</span>

<Parallel>
<template #en>

Suppose the weather is less than ideal in those towns. Continue to the next LLM response and you'll see:

</template>
<template #vi>

Giả sử thời tiết ở các thị trấn đó chưa đẹp. Hãy tới câu trả lời LLM tiếp và bạn sẽ thấy:

</template>
</Parallel>

```python
AIMessage(content=[], ...,
tool_calls=[
{'name': 'weather_forecast', 'args': {'town': 'Perranporth'}, 'id': 'call_[...]'},
{'name': 'weather_forecast', 'args': {'town': 'Falmouth'}, 'id': 'call_[...]'}])
```

<Parallel>
<template #en>

Here, the LLM is asking for the weather in two more towns, likely because the previous results didn't meet the "nice weather" requirement. This process continues until the agent finds two towns with suitable conditions.

After the final tool calls, the LLM generates a synthesized, fact-based answer:

</template>
<template #vi>

Ở đây, LLM đang hỏi thời tiết ở hai thị trấn nữa, có lẽ vì kết quả trước chưa đạt yêu cầu "thời tiết đẹp". Quy trình này tiếp tục tới khi agent tìm được hai thị trấn có điều kiện phù hợp.

Sau các tool call cuối, LLM sinh một đáp án tổng hợp, dựa trên sự kiện:

</template>
</Parallel>

```python
AIMessage(content=[{'type': 'text', 'text': 'Two beach towns in Cornwall with nice weather: [...]'}])
```

<Parallel>
<template #en>

Which appears to the user as:

</template>
<template #vi>

Nó hiện với người dùng như sau:

</template>
</Parallel>

```text
UK Travel Assistant (type 'exit' to quit)
You: Suggest two Cornwall beach towns with nice weather
Assistant: [{'type': 'text', 'text': 'Two beach towns in Cornwall with nice weather: [...]'}]
```

<Parallel>
<template #en>

In summary, by enhancing tool descriptions and providing explicit instructions via system prompts, you can guide the LLM to chain tool use in a multi-step, fact-grounded workflow—first searching for beach towns, then filtering by real-time weather—producing answers that are both dynamic and reliable.

::: info Exercise
Try replacing the mock weather tool with a real API, like OpenWeatherMap, using LangChain's OpenWeatherMap integration. This will make your agent truly real-time!
:::

</template>
<template #vi>

Tóm lại, bằng cách tăng cường mô tả tool và đưa hướng dẫn tường minh qua system prompt, bạn có thể dẫn LLM chuỗi các lần dùng tool trong một workflow đa bước, neo vào sự kiện — trước tìm thị trấn biển, rồi lọc theo thời tiết thời gian thực — cho đáp án vừa động vừa tin cậy.

::: info Bài tập
Hãy thử thay tool thời tiết giả bằng một API thật như OpenWeatherMap, dùng tích hợp OpenWeatherMap của LangChain. Việc này sẽ khiến agent của bạn thời gian thực thực sự!
:::

</template>
</Parallel>

## <span class="hh-en">11.8 Using Pre-Built Components for Rapid Development</span> <span class="hh-vi">11.8 Dùng component dựng sẵn để phát triển nhanh</span>

<Parallel>
<template #en>

Up to this point, you've built an agent from the ground up: wiring together the graph, orchestrating tool calls, and stepping through every detail in the debugger. You now have a solid grasp of how tool calling works under the hood.

However, for most production scenarios, you'll want to reduce boilerplate and move faster—while still retaining transparency and observability when needed. The LangGraph library provides pre-built agent components, such as the react agent, that encapsulate much of this orchestration logic for you.

Let's see how dramatically you can simplify your agent by switching to a pre-built approach.

</template>
<template #vi>

Tới đây, bạn đã xây một agent từ đầu: nối đồ thị, điều phối tool call và bước qua mọi chi tiết trong debugger. Giờ bạn đã nắm chắc tool calling chạy ra sao bên dưới.

Tuy nhiên, với hầu hết kịch bản production, bạn sẽ muốn giảm boilerplate và đi nhanh hơn — mà vẫn giữ minh bạch và khả năng quan sát khi cần. Thư viện LangGraph có các component agent dựng sẵn như react agent, gói phần lớn logic điều phối này cho bạn.

Ta hãy xem bạn có thể đơn giản hóa agent ấn tượng ra sao bằng cách chuyển sang cách dựng sẵn.

</template>
</Parallel>

### <span class="hh-en">11.8.1 Refactoring to Use the LangGraph React Agent</span> <span class="hh-vi">11.8.1 Tái cấu trúc để dùng LangGraph React Agent</span>

<Parallel>
<template #en>

Start by copying your previous script (main_02_02.py) to a new file: main_03_01.py.

</template>
<template #vi>

Hãy bắt đầu bằng việc chép script trước (main_02_02.py) thành một file mới: main_03_01.py.

</template>
</Parallel>

### <span class="hh-en">Import the RemainingSteps Utility</span> <span class="hh-vi">Import tiện ích RemainingSteps</span>

<Parallel>
<template #en>

At the top of your script, add the following import:

</template>
<template #vi>

Ở đầu script, hãy thêm import sau:

</template>
</Parallel>

```python
from langgraph.managed.is_last_step import RemainingSteps
```

### <span class="hh-en">Remove Manual Tool Binding</span> <span class="hh-vi">Xóa ràng buộc tool thủ công</span>

<Parallel>
<template #en>

You can now delete the line where you bound tools to the LLM:

</template>
<template #vi>

Giờ bạn có thể xóa dòng đã ràng tool vào LLM:

</template>
</Parallel>

```python
llm_with_tools = llm_model.bind_tools(TOOLS)
```

<Parallel>
<template #en>

The pre-built agent will handle this for you internally.

</template>
<template #vi>

Agent dựng sẵn sẽ lo việc này cho bạn nội bộ.

</template>
</Parallel>

### <span class="hh-en">Update the AgentState</span> <span class="hh-vi">Cập nhật AgentState</span>

<Parallel>
<template #en>

Modify your AgentState definition to include a remaining_steps field. This field allows the agent to manage how many tool-calling rounds are left in a controlled way:

</template>
<template #vi>

Hãy sửa định nghĩa AgentState để gồm một trường remaining_steps. Trường này cho phép agent quản lý còn bao nhiêu vòng gọi tool một cách kiểm soát:

</template>
</Parallel>

```python
class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], operator.add]
    remaining_steps: RemainingSteps
```

### <span class="hh-en">Remove Node and Graph Construction</span> <span class="hh-vi">Xóa code dựng node và đồ thị</span>

<Parallel>
<template #en>

Now for the biggest simplification: delete your custom ToolsExecutionNode, llm_node, and any explicit graph wiring code. Replace it all with a single instantiation of the built-in LangGraph React agent:

</template>
<template #vi>

Giờ tới đơn giản hóa lớn nhất: hãy xóa ToolsExecutionNode, llm_node tự viết và mọi code nối đồ thị tường minh. Hãy thay tất cả bằng một lần khởi tạo duy nhất React agent dựng sẵn của LangGraph:

</template>
</Parallel>

```python
travel_info_agent = create_react_agent(
    model=llm_model,
    tools=TOOLS,
    state_schema=AgentState,
    prompt="You are a helpful assistant that can search travel information and check weather using the available tools. Always use the tools; do not rely on your own knowledge.")
```

<Parallel>
<template #en>

That's it! The React agent now orchestrates the flow, tool calling, and synthesis for you.

</template>
<template #vi>

Vậy là xong! React agent giờ điều phối luồng, tool calling và tổng hợp cho bạn.

</template>
</Parallel>

### <span class="hh-en">11.8.2 Running the Pre-Built Agent</span> <span class="hh-vi">11.8.2 Chạy agent dựng sẵn</span>

<Parallel>
<template #en>

When you run main_03_01.py and ask your usual test question:

</template>
<template #vi>

Khi bạn chạy main_03_01.py và hỏi câu kiểm thử quen thuộc:

</template>
</Parallel>

```text
You: Suggest two Cornwall beach towns with nice weather
Assistant: [{'type': 'text', 'text': 'Two beach towns in Cornwall with nice weather: [...]'}]
```

<Parallel>
<template #en>

You get the correct, grounded answer—with much less code.

</template>
<template #vi>

Bạn được đáp án đúng, có căn cứ — với ít code hơn nhiều.

</template>
</Parallel>

### <span class="hh-en">11.8.3 Observing and Debugging with LangSmith</span> <span class="hh-vi">11.8.3 Quan sát và debug bằng LangSmith</span>

<Parallel>
<template #en>

A common concern when switching to high-level abstractions is loss of visibility: How do you know the agent is actually following the right reasoning steps?

While you can still debug tool functions directly, the flow inside the agent itself is less exposed.

This is where LangSmith comes in. LangSmith enables full tracing and inspection of agent behavior, including tool calls, LLM reasoning, and intermediate states.

</template>
<template #vi>

Một lo ngại phổ biến khi chuyển sang trừu tượng bậc cao là mất tầm nhìn: làm sao bạn biết agent có thực sự theo đúng các bước suy luận?

Dù bạn vẫn gỡ lỗi trực tiếp được các hàm tool, luồng bên trong agent ít lộ ra hơn.

Đây là lúc LangSmith vào cuộc. LangSmith cho phép trace và kiểm tra đầy đủ hành vi agent, gồm tool call, suy luận LLM và các state trung gian.

</template>
</Parallel>

### <span class="hh-en">Enabling LangSmith Tracing</span> <span class="hh-vi">Bật truy vết LangSmith</span>

<Parallel>
<template #en>

To enable tracing, add the following lines to your .env file:

</template>
<template #vi>

Để bật tracing, hãy thêm các dòng sau vào file .env:

</template>
</Parallel>

```text
LANGSMITH_TRACING=true
LANGSMITH_ENDPOINT="https://api.smith.langchain.com"
LANGSMITH_API_KEY="<your-langsmith-api-key>"
LANGSMITH_PROJECT="langchain-in-action-react-agent"
```

<Parallel>
<template #en>

After re-running your application and submitting a question, you can log into LangSmith (`https://smith.langchain.com`):

1. Select Tracing projects in the Observability menu (left-hand sidebar).
2. Click your project (langchain-in-action-react-agent) in the right-hand panel.
3. Open the latest trace.

You'll see the full execution trace, as shown in <FigRef figs="11.4">figure 11.4</FigRef>.

</template>
<template #vi>

Sau khi chạy lại ứng dụng và gửi một câu hỏi, bạn có thể đăng nhập LangSmith (`https://smith.langchain.com`):

1. Chọn Tracing projects trong menu Observability (sidebar trái).
2. Bấm project của bạn (langchain-in-action-react-agent) ở panel phải.
3. Mở trace mới nhất.

Bạn sẽ thấy toàn bộ trace thực thi như trong <FigRef figs="11.4">hình 11.4</FigRef>.

</template>
</Parallel>

<figure id="fig-11-4" data-figs="11.4">
  <img src="/figs/ch11/fig-11-4.jpg" alt="Fig. 11.4 LangSmith agent trace" />
  <figcaption><strong>Fig. 11.4</strong> LangSmith agent execution trace: this trace visualizes each step of the agent's workflow—including LLM calls, tool invocations, and message flow—when answering the question, "Suggest two Cornwall beach towns with nice weather."<br><strong>Hình 11.4</strong> Trace thực thi agent trong LangSmith: trace này trực quan hóa từng bước workflow của agent — gồm các gọi LLM, lần gọi tool và luồng message — khi trả lời câu hỏi "Suggest two Cornwall beach towns with nice weather."</figcaption>
</figure>

<Parallel>
<template #en>

The LangSmith graphical trace shows every tool call, every LLM step, and the flow of messages—so even when you use a pre-built agent, you retain the ability to audit, debug, and understand exactly what the agent is doing at every stage.

In summary, by combining pre-built LangGraph agent components with LangSmith for observability, you can quickly build robust, production-ready agentic applications—while still maintaining full transparency and control when needed. This workflow has become the foundation for many modern AI agent systems in real-world use today.

</template>
<template #vi>

Trace đồ họa LangSmith cho thấy mọi tool call, mọi bước LLM và luồng message — nên ngay cả khi dùng agent dựng sẵn, bạn vẫn giữ khả năng kiểm tra, gỡ lỗi và hiểu chính xác agent đang làm gì ở mọi chặng.

Tóm lại, bằng cách kết hợp component agent dựng sẵn của LangGraph với LangSmith cho khả năng quan sát, bạn có thể nhanh chóng xây các ứng dụng agentic vững chắc, sẵn sàng production — mà vẫn giữ đầy đủ minh bạch và kiểm soát khi cần. Workflow này đã thành nền cho nhiều hệ AI agent hiện đại dùng thực tế ngày nay.

</template>
</Parallel>

## <span class="hh-en">11.9 Summary</span> <span class="hh-vi">11.9 Tổng kết</span>

<Parallel compact>
<template #en>

- LangGraph enables you to build both deterministic workflows and dynamic LLM agents using node-based and tool-based architectures.
- You can register tools—like semantic search and weather APIs—so that LLMs can choose and call them step by step.
- By stepping through code with breakpoints, you can trace agent reasoning, tool invocation, and message flow for debugging and understanding.
- Clear tool descriptions and system messages help control LLM behavior and reduce hallucination.
- Multi-tool agents can chain together tool outputs (e.g., finding towns, then filtering by weather), all orchestrated by the LLM.
- Using pre-built agent components, like the LangGraph React agent, dramatically reduces boilerplate and speeds up development.
- LangSmith provides rich observability, showing each LLM step and tool call even for high-level agent abstractions.
- This agent-centric pattern lays the groundwork for more advanced agent and multi-agent systems explored in later chapters.

</template>
<template #vi>

- LangGraph cho phép bạn xây cả workflow tất định lẫn agent LLM động bằng kiến trúc node và kiến trúc tool.
- Bạn có thể đăng ký tool — như tìm kiếm ngữ nghĩa và API thời tiết — để LLM chọn và gọi từng bước.
- Bằng cách bước qua code với breakpoint, bạn có thể lần suy luận agent, gọi tool và luồng message để gỡ lỗi và thấu hiểu.
- Mô tả tool rõ ràng và system message giúp kiểm soát hành vi LLM và giảm ảo giác.
- Agent đa tool có thể chuỗi các output tool (ví dụ tìm thị trấn rồi lọc theo thời tiết), tất cả do LLM điều phối.
- Dùng component agent dựng sẵn như React agent của LangGraph giảm ấn tượng boilerplate và tăng tốc phát triển.
- LangSmith cho khả năng quan sát phong phú, hiển thị từng bước LLM và tool call ngay cả với trừu tượng agent bậc cao.
- Mẫu agent-centric này đặt nền cho các hệ agent và đa agent nâng cao hơn ở các chương sau.

</template>
</Parallel>
