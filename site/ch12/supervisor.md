---
title: "12.3 Handling Multi-Agent Requests with a Supervisor"
description: "Mẫu supervisor điều phối đa agent và tổng kết chương."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Booking và Router</span><span class=\"nav-en\">Booking and Router Agents</span></span>"
  link: "/ch12/booking-router"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xây dựng MCP server</span><span class=\"nav-en\">Building an MCP Server</span></span>"
  link: "/ch13/xay-dung-mcp-server"
---

# <span class="hh-en">12.3 Handling Multi-Agent Requests with a Supervisor</span> <span class="hh-vi">12.3 Xử lý yêu cầu đa agent bằng supervisor</span>

<Parallel>
<template #en>

The workflow-based multi-agent architecture we developed in the previous section works well for simple, single-purpose queries—questions that can be clearly routed to either the travel information agent or the accommodation booking agent. But what happens when a user asks for something that spans both domains? Consider a query like:

"Can you find a nice seaside Cornwall town with good weather right now and find availability and price for one double hotel room in that town?"

With our previous router-based design, such a question cannot be answered effectively, as it requires both agents to work together and share intermediate results.

To solve this, we need to shift our architecture towards a more flexible, collaborative agent system—one where multiple specialized agents can be coordinated as "sub-tools" under a higher-level manager. In LangGraph, this is exactly the use case for the Supervisor: a built-in component designed to orchestrate multiple agents, allowing them to collaborate on complex requests.

</template>
<template #vi>

Kiến trúc đa agent dựa trên workflow ta đã phát triển ở mục trước hợp với các truy vấn đơn giản, đơn mục đích — các câu hỏi có thể định tuyến rõ cho agent thông tin du lịch hay agent đặt chỗ ở. Nhưng chuyện gì khi người dùng hỏi thứ bao trùm cả hai mảng? Hãy xét một truy vấn như:

"Can you find a nice seaside Cornwall town with good weather right now and find availability and price for one double hotel room in that town?"

Với thiết kế router trước, câu hỏi như vậy không thể trả lời hiệu quả vì nó đòi cả hai agent cùng làm và chia sẻ kết quả trung gian.

Để giải quyết, ta cần chuyển kiến trúc sang một hệ agent cộng tác, linh hoạt hơn — nơi nhiều agent chuyên được phối hợp như các "sub-tool" dưới một quản lý bậc cao. Trong LangGraph, đây đúng là use case của Supervisor: một component dựng sẵn thiết kế để điều phối nhiều agent, cho phép chúng cộng tác trên các yêu cầu phức tạp.

</template>
</Parallel>

### <span class="hh-en">12.3.1 The Supervisor Pattern: An Agent of Agents</span> <span class="hh-vi">12.3.1 Mẫu supervisor: agent của các agent</span>

<Parallel>
<template #en>

Conceptually, the Supervisor is an "agent of agents." It acts as an orchestrator, managing a collection of other agents (which themselves may use tools) and deciding which agent to activate, possibly multiple times in a single workflow. Each agent acts as a specialized tool that the Supervisor can invoke as needed.

Let's see how to set up this pattern in your multi-agent travel assistant.

Start by copying one of your previous implementation, main_04_01.py, to a new script, main_06_01.py. Next, install the necessary package:

</template>
<template #vi>

Về khái niệm, Supervisor là một "agent của các agent". Nó đóng vai trò điều phối, quản lý một tập agent khác (mà tự chúng có thể dùng tool) và quyết định kích hoạt agent nào, có thể nhiều lần trong một workflow. Mỗi agent đóng vai trò một tool chuyên mà Supervisor có thể gọi khi cần.

Ta hãy xem cách dựng mẫu này trong trợ lý du lịch đa agent.

Hãy bắt đầu bằng việc chép một triển khai trước — main_04_01.py — thành một script mới main_06_01.py. Tiếp theo, hãy cài gói cần thiết:

</template>
</Parallel>

```console
pip install langgraph-supervisor
```

<Parallel>
<template #en>

Then import the Supervisor:

</template>
<template #vi>

Rồi import Supervisor:

</template>
</Parallel>

```python
from langgraph_supervisor.supervisor import create_supervisor
```

<Parallel>
<template #en>

When defining agents to be managed by the Supervisor, it's important to assign each a unique name. You can see how you instantiate your agents with names in listing 12.5.

**Listing 12.5 Setting up the leaf agents**

</template>
<template #vi>

Khi định nghĩa các agent để Supervisor quản lý, điều quan trọng là gán mỗi agent một tên duy nhất. Bạn có thể thấy cách khởi tạo các agent kèm tên trong liệt kê 12.5.

**Liệt kê 12.5 Dựng các agent lá**

</template>
</Parallel>

```python
travel_info_agent = create_react_agent(
    model=llm_model,
    tools=TOOLS,
    state_schema=AgentState,
    name="travel_info_agent",
    prompt="You are a helpful assistant that can search travel information and check weather using the available tools. Always use the tools; do not rely on your own knowledge."
)

accommodation_booking_agent = create_react_agent(
    model=llm_model,
    tools=BOOKING_TOOLS,
    state_schema=AgentState,
    name="accommodation_booking_agent",
    prompt="You are a helpful assistant that can check hotel and BnB room availability and prices. Search both hotels and BnBs unless the user specifies a preference."
)
```

<Parallel>
<template #en>

Now you can implement your travel assistant as a Supervisor, as shown in listing 12.6:

**Listing 12.6 Setting up the Supervisor agent**

</template>
<template #vi>

Giờ bạn có thể triển khai trợ lý du lịch dưới dạng Supervisor như trong liệt kê 12.6:

**Liệt kê 12.6 Dựng agent Supervisor**

</template>
</Parallel>

```python
travel_assistant = create_supervisor(  # A
    agents=[travel_info_agent, accommodation_booking_agent],  # B
    model=ChatOpenAI(model="gpt-4.1", use_responses_api=True),  # C
    supervisor_name="travel_assistant",
    prompt=(  # D
        "You are a supervisor that manages two agents: a travel information agent and an accommodation booking agent. "
        "You can answer user questions that might require calling both agents, possibly multiple times. "
        "Decide which agent(s) to use for each user request and coordinate their work to fully answer the user."
    )
).compile()  # E
```

<Parallel>
<template #en>

You'll notice that configuring a Supervisor is much like setting up a ReAct agent, but instead of passing a list of tools, you provide a list of agents. Since the Supervisor needs to analyze complex multi-step requests and coordinate several agents, it's best to use a more powerful LLM model (like gpt-4.1 or even o3) to maximize accuracy and task decomposition.

::: info Tip
Try experimenting with different models for the Supervisor, such as gpt-4.1, o3 or o4-mini, and compare how well the assistant handles increasingly complex, multi-faceted questions.
:::

As in previous designs, simply update your chat loop to invoke the supervisor-based travel assistant:

</template>
<template #vi>

Bạn sẽ thấy cấu hình Supervisor rất giống dựng một ReAct agent, nhưng thay vì truyền danh sách tool, bạn truyền danh sách agent. Vì Supervisor cần phân tích các yêu cầu đa bước phức tạp và phối hợp nhiều agent, tốt nhất nên dùng một mô hình LLM mạnh hơn (như gpt-4.1 hay thậm chí o3) để tối đa độ chính xác và phân rã tác vụ.

::: info Mẹo
Hãy thử nghiệm các mô hình khác nhau cho Supervisor như gpt-4.1, o3 hay o4-mini, và so sánh xem trợ lý xử lý các câu hỏi đa diện, phức tạp dần tốt ra sao.
:::

Như các thiết kế trước, chỉ cần cập nhật vòng lặp chat để gọi trợ lý du lịch dùng supervisor:

</template>
</Parallel>

```python
result = travel_assistant.invoke(state)
```

### <span class="hh-en">12.3.2 From "One-Way" to "Return Ticket" Interactions</span> <span class="hh-vi">12.3.2 Từ tương tác "một chiều" sang "khứ hồi"</span>

<Parallel>
<template #en>

Unlike the workflow-based router—where every user question was routed once and only once to a specific agent (a "one-way ticket")—the Supervisor enables a much richer interaction. The Supervisor can invoke each agent as needed, potentially revisiting agents multiple times ("return tickets") in a single session to collect, combine, and reason over intermediate results. This enables the system to handle more sophisticated, open-ended, and multi-part queries.

Below, you can see a diagram representing this supervisor-based architecture:

</template>
<template #vi>

Không như router dựa trên workflow — nơi mỗi câu hỏi người dùng được định tuyến một lần duy nhất cho một agent cụ thể ("vé một chiều") — Supervisor cho tương tác phong phú hơn nhiều. Supervisor có thể gọi mỗi agent khi cần, thậm chí quay lại các agent nhiều lần ("vé khứ hồi") trong một phiên để thu thập, kết hợp và suy luận trên các kết quả trung gian. Nhờ vậy hệ thống lo được các truy vấn tinh vi, mở và nhiều phần hơn.

Dưới đây, bạn có thể thấy biểu đồ biểu diễn kiến trúc dùng supervisor này:

</template>
</Parallel>

<figure id="fig-12-3" data-figs="12.3">
  <img src="/figs/ch12/fig-12-3.jpg" alt="Fig. 12.3 Supervisor-based multi-agent assistant" />
  <figcaption><strong>Fig. 12.3</strong> Supervisor-based multi-agent Travel assistant: the supervisor dispatches user queries to the travel information agent and the accommodation booking agent, coordinating them as needed to answer complex requests<br><strong>Hình 12.3</strong> Trợ lý du lịch đa agent dùng supervisor: supervisor chuyển truy vấn người dùng cho agent thông tin du lịch và agent đặt chỗ ở, phối hợp chúng khi cần để trả lời các yêu cầu phức tạp</figcaption>
</figure>

<Parallel>
<template #en>

As shown in the diagram in <FigRef figs="12.3">figure 12.3</FigRef>, both the high-level (supervisor) and low-level (agent/tool) orchestration follow a tool-based approach, maximizing flexibility and composability. The Supervisor becomes the central decision-maker, ensuring the right agent (or sequence of agents) is activated for every complex travel request.

This Supervisor-driven architecture unlocks a new level of multi-agent collaboration, laying the groundwork for more advanced, open-ended AI travel assistants capable of addressing real-world, multi-step needs.

</template>
<template #vi>

Như biểu đồ trong <FigRef figs="12.3">hình 12.3</FigRef> cho thấy, cả điều phối bậc cao (supervisor) lẫn bậc thấp (agent/tool) đều theo cách dùng tool, tối đa linh hoạt và khả năng ghép. Supervisor thành bên ra quyết định trung tâm, bảo đảm đúng agent (hay chuỗi agent) được kích hoạt cho mỗi yêu cầu du lịch phức tạp.

Kiến trúc dẫn bởi Supervisor này mở một tầm cộng tác đa agent mới, đặt nền cho các trợ lý du lịch AI mở, nâng cao hơn, đủ sức lo các nhu cầu đa bước thực tế.

</template>
</Parallel>

### <span class="hh-en">12.3.3 Trying out the Supervisor agent</span> <span class="hh-vi">12.3.3 Dùng thử supervisor agent</span>

<Parallel>
<template #en>

Now, run the travel assistant by starting main_06_01.py in debug mode (with LangSmith tracing enabled), and try entering a complex, multi-part question such as:

</template>
<template #vi>

Giờ hãy chạy trợ lý du lịch bằng cách khởi động main_06_01.py ở chế độ debug (đã bật LangSmith tracing) và thử nhập một câu hỏi phức tạp, nhiều phần như:

</template>
</Parallel>

```text
UK Travel Assistant (type 'exit' to quit)
You: Can you find a nice seaside Cornwall town with good weather right now and find availability and price for one double hotel room in that town?
```

<Parallel>
<template #en>

When you examine the LangSmith trace, you'll notice a more intricate agent utilization trajectory, similar to that in <FigRef figs="12.4">figure 12.4</FigRef>, in which the travel_assistant is the supervisor agent.

</template>
<template #vi>

Khi bạn xem trace LangSmith, bạn sẽ thấy một quỹ đạo dùng agent chằng chịt hơn, tương tự như trong <FigRef figs="12.4">hình 12.4</FigRef>, trong đó travel_assistant là supervisor agent.

</template>
</Parallel>

<figure id="fig-12-4" data-figs="12.4">
  <img src="/figs/ch12/fig-12-4.jpg" alt="Fig. 12.4 LangSmith trace of combined question" />
  <figcaption><strong>Fig. 12.4</strong> LangSmith execution trace of a combined travel information and booking question<br><strong>Hình 12.4</strong> Trace thực thi LangSmith của một câu hỏi kết hợp thông tin du lịch và đặt phòng</figcaption>
</figure>

<Parallel>
<template #en>

I have summarized below the key steps from the execution trace below, so you can understand the flow better (remember the travel_assistant is the supervisor):

- travel_assistant
  - tools
  - transfer_to_travel_info_agent
- travel_info_agent
  - tools
  - search_travel_info
  - tools
  - weather_forecast
- travel_assistant
  - tools
  - transfer_to_accommodation_booking_agent
- accommodation_booking_agent
  - tools
  - check_bnb_availability
  - tools
  - sql_db_query

This shows that the supervisor-based travel assistant was able to coordinate both agents, using each one and its underlying tools as needed to fully answer the user's question. Technically, agents are now orchestrated as tools, and the Supervisor manages this collaboration dynamically.

</template>
<template #vi>

Tôi đã tóm tắt dưới đây các bước chính từ trace thực thi để bạn hiểu luồng rõ hơn (nhớ rằng travel_assistant là supervisor):

- travel_assistant
  - tools
  - transfer_to_travel_info_agent
- travel_info_agent
  - tools
  - search_travel_info
  - tools
  - weather_forecast
- travel_assistant
  - tools
  - transfer_to_accommodation_booking_agent
- accommodation_booking_agent
  - tools
  - check_bnb_availability
  - tools
  - sql_db_query

Việc này cho thấy trợ lý du lịch dùng supervisor đã phối hợp được cả hai agent, dùng mỗi agent và các tool bên dưới khi cần để trả lời đầy đủ câu hỏi người dùng. Về kỹ thuật, các agent giờ được điều phối như tool, và Supervisor quản lý cộng tác này một cách động.

</template>
</Parallel>

## <span class="hh-en">12.4 Summary</span> <span class="hh-vi">12.4 Tổng kết</span>

<Parallel compact>
<template #en>

- By integrating external tools—such as SQL databases and REST APIs—agents can retrieve real-time data and perform actions beyond simple information retrieval.
- Router-based agent designs enable modularity by directing each user query to the most appropriate specialist agent, simplifying single-task scenarios.
- The supervisor pattern goes further, orchestrating collaboration among agents, so multiple agents can be used together to answer complex, multi-part questions.
- Tracing and debugging with LangSmith provides valuable visibility into agent decisions and tool usage, making it easier to optimize and extend your system.

</template>
<template #vi>

- Bằng cách tích hợp các tool ngoài — như CSDL SQL và REST API — agent có thể lấy dữ liệu thời gian thực và hành động vượt xa truy hồi thông tin đơn thuần.
- Thiết kế agent dùng router cho tính mô-đun bằng cách đưa mỗi truy vấn tới agent chuyên phù hợp nhất, đơn giản hóa các kịch bản đơn tác vụ.
- Mẫu supervisor đi xa hơn, điều phối cộng tác giữa các agent để nhiều agent cùng dùng trả lời các câu hỏi phức tạp, nhiều phần.
- Trace và gỡ lỗi bằng LangSmith cho tầm nhìn quý giá vào quyết định agent và dùng tool, giúp tối ưu và mở rộng hệ dễ hơn.

</template>
</Parallel>
