---
title: "11.3 Assembling the Agent Graph"
description: "Ghép đồ thị agent, vòng lặp REPL và gỡ lỗi từng bước."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Agent một công cụ</span><span class=\"nav-en\">Single-Tool Agent</span></span>"
  link: "/ch11/agent-mot-cong-cu"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mở rộng và prebuilt</span><span class=\"nav-en\">Expanding and Prebuilt Components</span></span>"
  link: "/ch11/mo-rong-prebuilt"
---

# <span class="hh-en">11.3 Assembling the Agent Graph</span> <span class="hh-vi">11.3 Ghép đồ thị agent</span>

<Parallel>
<template #en>

With our LLM node and tool execution node ready, the next step is to assemble them into a working agent graph. In LangGraph, an agent is structured as a directed graph, where each node represents a component (such as an LLM or a tool executor), and edges represent the possible flow of data and control between these nodes.

The code in Listing 11.8 demonstrates how we assemble our single-tool travel information agent as a graph. Each node in the graph corresponds to either the LLM (language model) or the tool execution logic.

**Listing 11.8 Graph of the tool-based agent**

</template>
<template #vi>

Khi node LLM và node chạy tool đã sẵn sàng, bước tiếp là ghép chúng thành một đồ thị agent chạy được. Trong LangGraph, một agent có cấu trúc đồ thị có hướng, trong đó mỗi node biểu diễn một thành phần (như LLM hay bộ chạy tool) và các cạnh biểu diễn luồng dữ liệu và điều khiển có thể giữa các node.

Code trong liệt kê 11.8 minh họa cách ta ghép agent thông tin du lịch một tool thành đồ thị. Mỗi node trong đồ thị ứng với LLM (mô hình ngôn ngữ) hay logic chạy tool.

**Liệt kê 11.8 Đồ thị của agent dùng tool**

</template>
</Parallel>

```python
builder = StateGraph(AgentState)  # A
builder.add_node("llm_node", llm_node)  # B
builder.add_node("tools", tools_execution_node)  # B

builder.add_conditional_edges("llm_node", tools_condition)  # C

builder.add_edge("tools", "llm_node")  # D

builder.set_entry_point("llm_node")  # E
travel_info_agent = builder.compile()  # F
```

## <span class="hh-en">11.3.1 Understanding the Agent Graph Structure</span> <span class="hh-vi">11.3.1 Hiểu cấu trúc đồ thị agent</span>

<Parallel>
<template #en>

Our agent graph consists of two main nodes, as shown in <FigRef figs="11.2">figure 11.2</FigRef>: the LLM node, responsible for reasoning and generating tool calls, and the tools node, responsible for executing the requested tools and returning results. The flow of the conversation alternates between these two nodes, reflecting the ReAct pattern described earlier in this chapter.

</template>
<template #vi>

Đồ thị agent của ta gồm hai node chính như trong <FigRef figs="11.2">hình 11.2</FigRef>: node LLM lo suy luận và sinh tool call, và node tools lo chạy các tool được yêu cầu và trả kết quả. Luồng hội thoại luân phiên giữa hai node này, phản ánh mẫu ReAct đã mô tả trước trong chương.

</template>
</Parallel>

<figure id="fig-11-2" data-figs="11.2">
  <img src="/figs/ch11/fig-11-2.jpg" alt="Fig. 11.2 Conditional agent graph" />
  <figcaption><strong>Fig. 11.2</strong> Conditional graph logic routes each user query through the LLM node, then dynamically directs flow to the tools node or ends the process, depending on whether tool calls are required<br><strong>Hình 11.2</strong> Logic đồ thị điều kiện đưa mỗi truy vấn người dùng qua node LLM, rồi động chuyển luồng tới node tools hay kết thúc, tùy có cần tool call không</figcaption>
</figure>

<Parallel>
<template #en>

A critical aspect of this setup is the conditional edge that connects the LLM node to the next step. This is controlled by the tools_condition function—a prebuilt utility in LangGraph. This function examines the latest message from the LLM:

- If the message contains the tool_calls property (meaning the LLM is requesting one or more tool invocations), the graph routes the flow to the node named "tools".
- If there are no tool calls present, the flow is directed to the END node, terminating the graph and producing a final answer for the user.

This mechanism lets the agent dynamically decide, at each turn, whether to continue reasoning, take action, or conclude the interaction.

We explicitly set the entry point of the graph to "llm_node", ensuring that each user question is first processed by the language model. (As an alternative, you could achieve the same effect by adding an edge from the START node to "llm_node" with graph_builder.add_edge(START, "llm_node").)

By compiling the graph with builder.compile(), we finalize our travel information agent, ready to receive queries and intelligently use its tool to find relevant travel information.

</template>
<template #vi>

Một khía cạnh cốt yếu của thiết lập này là cạnh điều kiện nối node LLM tới bước tiếp. Nó do hàm tools_condition điều khiển — một tiện ích dựng sẵn trong LangGraph. Hàm này xem xét message mới nhất từ LLM:

- Nếu message chứa thuộc tính tool_calls (nghĩa là LLM đang yêu cầu một hay nhiều lần gọi tool), đồ thị chuyển luồng tới node tên "tools".
- Nếu không có tool call nào, luồng được đưa tới node END, kết thúc đồ thị và cho đáp án cuối cho người dùng.

Cơ chế này cho phép agent động quyết định mỗi lượt nên suy luận tiếp, hành động hay kết thúc tương tác.

Ta đặt tường minh điểm vào của đồ thị là "llm_node" để bảo đảm mỗi câu hỏi người dùng đều được mô hình ngôn ngữ xử lý trước. (Hoặc bạn có thể đạt hiệu ứng tương tự bằng cách thêm một cạnh từ node START tới "llm_node" bằng graph_builder.add_edge(START, "llm_node").)

Bằng cách biên dịch đồ thị với builder.compile(), ta chốt agent thông tin du lịch, sẵn sàng nhận truy vấn và dùng tool thông minh để tìm thông tin du lịch liên quan.

</template>
</Parallel>

## <span class="hh-en">11.4 Running the Agent Chatbot: The REPL Loop</span> <span class="hh-vi">11.4 Chạy chatbot agent: vòng lặp REPL</span>

<Parallel>
<template #en>

The final step in building our agent-powered chatbot is to implement the user interface—a simple loop that continuously accepts user questions and returns answers, until the user chooses to exit. This classic pattern, known as a REPL (Read-Eval-Print Loop), is the main bridge between the user and your travel information agent.

At a high level, the chat loop listens for input, wraps the user's question in a message structure, invokes the agent graph, and prints the assistant's reply. This interaction continues indefinitely, enabling a true conversational experience.

Listing 11.9 shows how you can implement this chat loop in Python:

**Listing 11.9 Chatbot REPL loop**

</template>
<template #vi>

Bước cuối để xây chatbot chạy bằng agent là triển khai giao diện người dùng — một vòng lặp đơn giản liên tục nhận câu hỏi và trả đáp án cho tới khi người dùng chọn thoát. Mẫu kinh điển này gọi là REPL (Read-Eval-Print Loop), là cầu nối chính giữa người dùng và agent thông tin du lịch của bạn.

Ở mức cao, vòng lặp chat lắng nghe input, gói câu hỏi người dùng trong một cấu trúc message, gọi đồ thị agent và in câu trả lời của trợ lý. Tương tác này tiếp tục vô hạn, cho trải nghiệm hội thoại thực thụ.

Liệt kê 11.9 cho thấy cách triển khai vòng lặp chat này bằng Python:

**Liệt kê 11.9 Vòng lặp REPL của chatbot**

</template>
</Parallel>

```python
def chat_loop():  # A
    print("UK Travel Assistant (type 'exit' to quit)")
    while True:
        user_input = input("You: ").strip()  # B
        if user_input.lower() in {"exit", "quit"}:  # C
            break
        state = {"messages": [HumanMessage(content=user_input)]}  # D
        result = travel_info_agent.invoke(state)  # E
        response_msg = result["messages"][-1]  # F
        print(f"Assistant: {response_msg.content}\n")  # G

if __name__ == "__main__":
    chat_loop()
```

<Parallel>
<template #en>

This loop welcomes the user, waits for their question, and continues processing until the user types "exit" or "quit." Each input is packaged as a HumanMessage and passed to the travel information agent you just built. The agent's reply is extracted from the graph's output and displayed back to the user.

With this in place, you are now ready to run your first agent-based chatbot. Try asking it about destinations or activities in Cornwall—and experience how the agent reasons, retrieves information, and converses, all within the framework you've just constructed, as we are about to see.

</template>
<template #vi>

Vòng lặp này chào người dùng, chờ câu hỏi và tiếp tục xử lý cho tới khi người dùng gõ "exit" hay "quit". Mỗi input được gói thành HumanMessage và chuyển cho agent thông tin du lịch bạn vừa xây. Câu trả lời của agent được trích từ output đồ thị và hiển thị lại cho người dùng.

Có vậy là bạn đã sẵn sàng chạy chatbot agent đầu tiên. Hãy thử hỏi nó về các điểm đến hay hoạt động ở Cornwall — và trải nghiệm cách agent suy luận, truy hồi thông tin và trò chuyện, tất cả trong framework bạn vừa dựng như ta sắp thấy.

</template>
</Parallel>

## <span class="hh-en">11.5 Executing a Request</span> <span class="hh-vi">11.5 Thực thi một yêu cầu</span>

<Parallel>
<template #en>

Now that your travel information agent is ready, let's step through the agent in action by running and debugging your implementation. This hands-on walkthrough will show you how the agent orchestrates the flow between the LLM and the tool, helping you see the LangGraph framework in motion.

</template>
<template #vi>

Giờ agent thông tin du lịch đã sẵn sàng, ta hãy bước qua agent lúc hành động bằng cách chạy và gỡ lỗi triển khai. Tour thực hành này sẽ cho bạn thấy agent điều phối luồng giữa LLM và tool ra sao, giúp bạn thấy framework LangGraph chuyển động.

</template>
</Parallel>

### <span class="hh-en">11.5.1 Step-by-Step Debugging</span> <span class="hh-vi">11.5.1 Debug từng bước</span>

<Parallel>
<template #en>

Begin by opening your main_01_01.py file and running it in debug mode, using the Python Debug configuration you set up in your launch.json earlier. To trace the agent's flow, place breakpoints at the beginning of the following functions:

- search_travel_info()
- ToolsExecutionNode.__call__()
- llm_node()

Ready? Hit F5 (or click the play icon in your IDE), and let's walk through the agent's workflow together.

</template>
<template #vi>

Hãy bắt đầu bằng việc mở file main_01_01.py và chạy nó ở chế độ debug, dùng cấu hình Python Debug bạn đã dựng trong launch.json trước. Để lần luồng agent, hãy đặt breakpoint ở đầu các hàm sau:

- search_travel_info()
- ToolsExecutionNode.__call__()
- llm_node()

Sẵn sàng chưa? Hãy nhấn F5 (hay bấm biểu tượng play trong IDE), rồi ta cùng đi qua workflow của agent.

</template>
</Parallel>

### <span class="hh-en">Vector Store Creation</span> <span class="hh-vi">Tạo kho vector</span>

<Parallel>
<template #en>

When you start the script, you'll see the vector store being created and populated with travel information. In your debug console, you'll see the output similar to that in <FigRef figs="11.3">figure 11.3</FigRef>.

</template>
<template #vi>

Khi bạn khởi động script, bạn sẽ thấy vector store được tạo và đổ đầy thông tin du lịch. Trong console debug, bạn sẽ thấy kết quả tương tự như trong <FigRef figs="11.3">hình 11.3</FigRef>.

</template>
</Parallel>

<figure id="fig-11-3" data-figs="11.3">
  <img src="/figs/ch11/fig-11-3.jpg" alt="Fig. 11.3 Startup output" />
  <figcaption><strong>Fig. 11.3</strong> Output at startup, during vector store creation<br><strong>Hình 11.3</strong> Kết quả lúc khởi động, trong khi tạo vector store</figcaption>
</figure>

### <span class="hh-en">Chatbot Loop Launch</span> <span class="hh-vi">Khởi động vòng lặp chatbot</span>

<Parallel>
<template #en>

Next, chatbot loop starts up, waiting for your input:

</template>
<template #vi>

Tiếp theo, vòng lặp chatbot khởi động, chờ input của bạn:

</template>
</Parallel>

```text
UK Travel Assistant (type 'exit' to quit)
You:
```

<Parallel>
<template #en>

Enter your question and press Enter:

</template>
<template #vi>

Hãy nhập câu hỏi và nhấn Enter:

</template>
</Parallel>

```text
You: Suggest three towns with a nice beach in Cornwall
```

### <span class="hh-en">LLM Node Activation</span> <span class="hh-vi">Kích hoạt node LLM</span>

<Parallel>
<template #en>

Your breakpoint inside llm_node() will trigger. Inspect the state.messages property:

</template>
<template #vi>

Breakpoint trong llm_node() của bạn sẽ kích hoạt. Hãy kiểm tra thuộc tính state.messages:

</template>
</Parallel>

```python
HumanMessage(content='Suggest three towns with a nice beach in Cornwall', [...])
```

<Parallel>
<template #en>

Step over (F10) to the next line to send this message to the LLM. Since the LLM is configured for tool calling, examine the resulting response_message:

</template>
<template #vi>

Hãy step over (F10) sang dòng tiếp để gửi message này cho LLM. Vì LLM đã cấu hình tool calling, hãy xem response_message thu được:

</template>
</Parallel>

```python
AIMessage(content=[],
...
tool_calls=[
{'name': 'search_travel_info', 'args': {'query': 'beach towns in Cornwall'}, ...},
{'name': 'search_travel_info', 'args': {'query': 'best beaches in Cornwall'}, ...},
{'name': 'search_travel_info', 'args': {'query': 'top seaside towns Cornwall'}, ...}])
```

<Parallel>
<template #en>

Here, the LLM has generated three tool calls—each targeting your semantic search tool with a slightly different query. Notice how the model rewrites the queries to maximize information coverage, as discussed in the Read-Rewrite pattern from the Advanced RAG section. You do not need to manually handle query rewriting: the LLM handles it.

</template>
<template #vi>

Ở đây, LLM đã sinh ba tool call — mỗi cái nhắm tool tìm kiếm ngữ nghĩa với một truy vấn hơi khác. Hãy để ý cách mô hình viết lại các truy vấn để bao phủ thông tin tối đa như đã bàn trong mẫu Read-Rewrite ở phần RAG nâng cao. Bạn không cần tự lo viết lại truy vấn: LLM lo việc đó.

</template>
</Parallel>

### <span class="hh-en">Tools Execution Node</span> <span class="hh-vi">Node thực thi tool</span>

<Parallel>
<template #en>

Continue execution (F5). The list of tool calls is added to the message list. The conditional edge's tools_condition detects tool calls, routing execution to ToolsExecutionNode.__call__(). Your breakpoint will trigger there.

Inspect state.messages:

</template>
<template #vi>

Hãy tiếp tục chạy (F5). Danh sách tool call được thêm vào danh sách message. tools_condition của cạnh điều kiện phát hiện tool call, chuyển thực thi tới ToolsExecutionNode.__call__(). Breakpoint của bạn sẽ kích hoạt ở đó.

Hãy kiểm tra state.messages:

</template>
</Parallel>

```python
[
HumanMessage(content='Suggest three towns with a nice beach in Cornwall', [...]),
AIMessage(content=[], ... ,
tool_calls=[
{'name': 'search_travel_info', 'args': {'query': 'beach towns in Cornwall'}, ...},
{'name': 'search_travel_info', 'args': {'query': 'best beaches in Cornwall'}, ...},
{'name': 'search_travel_info', 'args': {'query': 'top seaside towns Cornwall'}, ...}])
]
```

<Parallel>
<template #en>

The last message (from the LLM) has no content (the LLM hasn't answered yet because it needs more information), but it contains the tool calls that must be executed. The node extracts these, then iterates through each one, extracting the tool name and arguments, and invokes the corresponding tool:

</template>
<template #vi>

Message cuối (từ LLM) không có content (LLM chưa trả lời vì cần thêm thông tin), nhưng chứa các tool call phải chạy. Node trích chúng, rồi lặp qua từng cái, trích tên tool và argument, và gọi tool tương ứng:

</template>
</Parallel>

```python
result = tool.invoke(tool_args)
```

<Parallel>
<template #en>

Step through this to watch search_travel_info() execute. Each semantic search result (a document returned from the vector store) is collected as a ToolMessage and added to the list for the next LLM step.

</template>
<template #vi>

Hãy bước qua dòng này để xem search_travel_info() chạy. Mỗi kết quả tìm kiếm ngữ nghĩa (một tài liệu trả từ vector store) được gom thành ToolMessage và thêm vào danh sách cho bước LLM tiếp.

</template>
</Parallel>

### <span class="hh-en">Tool Call Results Passed Back to LLM</span> <span class="hh-vi">Kết quả gọi tool trả về LLM</span>

<Parallel>
<template #en>

Continue (F5), and you'll return to llm_node(). Now, state.messages contains your original question, the LLM's tool call instructions, and the results from each tool execution:

</template>
<template #vi>

Hãy tiếp tục (F5) để quay về llm_node(). Giờ state.messages chứa câu hỏi gốc, hướng dẫn tool call của LLM và kết quả mỗi lần chạy tool:

</template>
</Parallel>

```python
[HumanMessage(content='Suggest three towns with a nice beach in Cornwall', [...]),
AIMessage(content=[], ...
tool_calls=[{'name': 'search_travel_info', 'args': {'query': 'beach towns in Cornwall'}, ...}, ...]
ToolMessage(content='...', name='search_travel_info', tool_call_id='call_[...]'),
ToolMessage(content='...', name='search_travel_info', tool_call_id='call_[...]'),
ToolMessage(content='...', name='search_travel_info', tool_call_id='call_[...]')]
```

<Parallel>
<template #en>

The content of each tool message gives the LLM the facts it needs to synthesize a final answer. Step over the following line:

</template>
<template #vi>

Content của mỗi tool message cho LLM các sự kiện cần để tổng hợp đáp án cuối. Hãy step over dòng sau:

</template>
</Parallel>

```python
response_message = llm_with_tools.invoke(current_messages)
```

<Parallel>
<template #en>

Inspect response_message:

</template>
<template #vi>

Hãy kiểm tra response_message:

</template>
</Parallel>

```python
AIMessage(content=[{'type': 'text', 'text': "Three towns in Cornwall with nice beaches: [...]"}])
```

<Parallel>
<template #en>

Now, the content field is populated with the LLM's answer. The tool_calls field is gone—the LLM no longer needs external tools and has synthesized a response.

</template>
<template #vi>

Giờ trường content đã có đáp án của LLM. Trường tool_calls đã mất — LLM không cần tool ngoài nữa và đã tổng hợp câu trả lời.

</template>
</Parallel>

### <span class="hh-en">Completing the Request</span> <span class="hh-vi">Hoàn tất yêu cầu</span>

<Parallel>
<template #en>

As execution leaves llm_node(), the tools_condition on the conditional edge checks for further tool calls. Finding none, it ends the conversation.

When your main invocation returns:

</template>
<template #vi>

Khi thực thi rời llm_node(), tools_condition trên cạnh điều kiện kiểm tra thêm tool call. Không thấy, nó kết thúc hội thoại.

Khi lần gọi chính của bạn trả về:

</template>
</Parallel>

```python
result = travel_info_agent.invoke(state)
```

<Parallel>
<template #en>

The result.messages list concludes with the final AIMessage containing the answer:

</template>
<template #vi>

Danh sách result.messages kết thúc bằng AIMessage cuối chứa đáp án:

</template>
</Parallel>

```python
{'messages': [
HumanMessage(content='Suggest three towns with a nice beach in Cornwall', [...]),
AIMessage(content=[], tool_calls=[...]),
ToolMessage(...), ToolMessage(...), ToolMessage(...),
AIMessage(content=[{'type': 'text', 'text': "Three towns in Cornwall with nice beaches: [...]"}])]
}
```

<Parallel>
<template #en>

The chatbot will now display the answer and prompt for your next question:

</template>
<template #vi>

Chatbot giờ sẽ hiển thị đáp án và hỏi câu tiếp của bạn:

</template>
</Parallel>

```text
UK Travel Assistant (type 'exit' to quit)
You: Suggest three towns with a nice beach in Cornwall
Assistant: [{'type': 'text', 'text': "Three towns in Cornwall with nice beaches: [...]"}]

You:
```

<Parallel>
<template #en>

You have now observed, step by step, how your agent processes a user request: interpreting the question, generating tool calls, executing them, and synthesizing a final, well-informed answer. This debug-driven walkthrough offers deep insight into the mechanics of agentic reasoning and action in LangGraph.

</template>
<template #vi>

Bạn đã quan sát từng bước cách agent xử lý một yêu cầu: diễn giải câu hỏi, sinh tool call, chạy chúng và tổng hợp một đáp án cuối đầy đủ thông tin. Tour gỡ lỗi này cho cái nhìn sâu vào cơ chế suy luận và hành động agentic trong LangGraph.

</template>
</Parallel>
