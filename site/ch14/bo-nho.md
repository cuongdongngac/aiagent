---
title: "Chapter 14: Productionizing AI Agents"
description: "Bộ nhớ ngắn hạn với checkpoint LangGraph cho trợ lý du lịch."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xây dựng MCP server</span><span class=\"nav-en\">Building an MCP Server</span></span>"
  link: "/ch13/xay-dung-mcp-server"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Guardrails</span><span class=\"nav-en\">Guardrails</span></span>"
  link: "/ch14/guardrails"
---

# <span class="hh-en">Chapter 14: Productionizing AI Agents: memory, guardrails, and beyond</span> <span class="hh-vi">Chương 14: Đưa AI agent vào production: bộ nhớ, guardrail và xa hơn</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Adding short-term memory with LangGraph checkpoints
- Implementing guardrails at multiple workflow stages
- Additional considerations for production deployment

</template>
<template #vi>

- Thêm bộ nhớ ngắn hạn bằng checkpoint LangGraph
- Triển khai guardrail ở nhiều chặng workflow
- Các lưu ý khác cho triển khai production

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

Building AI agents that behave reliably in real-world environments is about more than just connecting a language model to some tools. Production systems need to maintain context across turns, respect application boundaries, handle edge cases gracefully, and keep operating even when something unexpected happens. Without these safeguards, even the most capable model will eventually produce errors, off-topic answers, or inconsistent behavior that undermines user trust.

In this chapter, we'll focus on two of the most important capabilities for making AI agents production-ready: memory and guardrails. Memory allows an agent to "remember" past interactions, enabling it to hold natural conversations, answer follow-up questions, and recover from interruptions. Guardrails keep the agent within its intended scope and policy framework, filtering out irrelevant or unsafe requests before they reach the model—and, if needed, catching inappropriate responses after the model has generated them.

We'll explore how these features work in LangGraph, using our travel information assistant as the running example. You'll see how to persist conversation state using checkpoints, enforce scope restrictions at both the router and agent level, and extend the design to include post-model checks and human-in-the-loop review. By the end of the chapter, you'll have the tools to build assistants that are not only smart, but also safe, focused, and resilient.

</template>
<template #vi>

Xây AI agent hành xử tin cậy trong môi trường thực tế không chỉ là nối một mô hình ngôn ngữ với vài tool. Hệ production cần giữ context qua các lượt, tôn trọng ranh giới ứng dụng, xử lý uyển chuyển các ca biên và tiếp tục vận hành ngay cả khi có chuyện bất ngờ. Thiếu các biện pháp này, ngay cả mô hình mạnh nhất rồi cũng sẽ lỗi, lạc đề hay hành xử thiếu nhất quán, làm xói mòn niềm tin người dùng.

Trong chương này, ta sẽ tập trung vào hai năng lực quan trọng nhất để đưa AI agent lên production: bộ nhớ (memory) và guardrail. Bộ nhớ cho phép agent "nhớ" các tương tác trước, giúp nó trò chuyện tự nhiên, trả lời câu hỏi tiếp theo và phục hồi sau gián đoạn. Guardrail giữ agent trong phạm vi và khung chính sách định, lọc bỏ các yêu cầu không liên quan hay không an toàn trước khi tới mô hình — và nếu cần, chặn các câu trả lời không phù hợp sau khi mô hình đã sinh.

Ta sẽ khám phá các tính năng này chạy ra sao trong LangGraph, dùng trợ lý thông tin du lịch làm ví dụ xuyên suốt. Bạn sẽ thấy cách lưu state hội thoại bằng checkpoint, ép giới hạn phạm vi ở cả mức router lẫn agent, và mở rộng thiết kế gồm kiểm tra sau mô hình và duyệt human-in-the-loop. Hết chương, bạn sẽ có các tool để xây trợ lý không chỉ thông minh mà còn an toàn, tập trung và kiên cường.

</template>
</Parallel>

## <span class="hh-en">14.1 Memory</span> <span class="hh-vi">14.1 Bộ nhớ</span>

<Parallel>
<template #en>

When designing AI agent-based systems—especially those exposed via chatbots—one of the most important steps towards production readiness is adding memory. Memory allows the system to maintain context between user interactions, enabling stateful workflows and natural conversations.

Without memory, each interaction between the user and the LLM starts fresh, with no knowledge of what was said before. For simple Q&A this might be acceptable, but for anything that requires follow-up, refinement, or reference to past turns, it quickly becomes frustrating.

LangGraph provides a powerful and flexible mechanism for implementing memory: checkpoints. In this section we will explore short-term memory using checkpoints, and see how to integrate them into our existing travel_assistant agent.

</template>
<template #vi>

Khi thiết kế hệ agent AI — nhất là các hệ phơi qua chatbot — một trong các bước quan trọng nhất để sẵn sàng production là thêm bộ nhớ. Bộ nhớ cho phép hệ thống giữ context giữa các tương tác người dùng, cho phép workflow có trạng thái và hội thoại tự nhiên.

Không có bộ nhớ, mỗi tương tác giữa người dùng và LLM bắt đầu mới, không biết gì đã nói trước. Với Q&A đơn giản điều này có thể chấp nhận được, nhưng với bất cứ gì cần hỏi tiếp, mài giũa hay nhắc lại các lượt trước, nó nhanh chóng gây bực.

LangGraph cung cấp một cơ chế mạnh và linh hoạt để triển khai bộ nhớ: checkpoint. Trong mục này ta sẽ khám phá bộ nhớ ngắn hạn dùng checkpoint và xem cách tích hợp chúng vào agent travel_assistant hiện có.

</template>
</Parallel>

### <span class="hh-en">14.1.1 Types of Memory</span> <span class="hh-vi">14.1.1 Các loại bộ nhớ</span>

<Parallel>
<template #en>

In AI agents, memory can exist at different scopes:

- **Short-term memory** — Context retained during a single session between a user and the LLM. This is ideal for ongoing conversations until the user achieves their goal. Typically stored in-memory or in a session-scoped store.
- **Long-term user memory** — Persistent across multiple sessions for the same user, enabling the system to remember preferences or past activities.
- **Long-term application-level memory** — Persistent across all users and sessions, storing general knowledge useful for everyone (e.g., current exchange rates).

Long-term user and application memory tend to be highly system-specific, so in this section we will focus exclusively on short-term conversational memory.

</template>
<template #vi>

Trong AI agent, bộ nhớ có thể tồn tại ở các phạm vi khác nhau:

- **Bộ nhớ ngắn hạn (Short-term memory)** — Context giữ trong một phiên duy nhất giữa người dùng và LLM. Lý tưởng cho các hội thoại đang diễn ra tới khi người dùng đạt mục tiêu. Thường lưu trong bộ nhớ hay trong một kho theo phiên.
- **Bộ nhớ dài hạn người dùng (Long-term user memory)** — Bền vững qua nhiều phiên của cùng một người dùng, cho phép hệ thống nhớ sở thích hay hoạt động trước.
- **Bộ nhớ dài hạn mức ứng dụng (Long-term application-level memory)** — Bền vững qua mọi người dùng và phiên, lưu tri thức chung hữu ích cho mọi người (ví dụ tỷ giá hiện tại).

Bộ nhớ dài hạn người dùng và ứng dụng thường rất đặc thù hệ thống, nên trong mục này ta sẽ chỉ tập trung vào bộ nhớ hội thoại ngắn hạn.

</template>
</Parallel>

### <span class="hh-en">14.1.2 Why Short-Term Memory is Needed</span> <span class="hh-vi">14.1.2 Vì sao cần bộ nhớ ngắn hạn</span>

<Parallel>
<template #en>

In a conversational application that uses the tool-calling protocol (as described in earlier chapters), a typical interaction works like this:

1. The user sends a message.
2. The LLM may issue tool calls.
3. The application executes these tools and returns results to the LLM.
4. The LLM synthesises a final answer.

If the user follows up with a clarifying or related question, a stateless system would lose all prior context, forcing the conversation to restart. This is both inefficient and unnatural.

The solution is to store the entire conversation history after each interaction and feed it back to the LLM on subsequent turns. This makes the system stateful and allows the model to resolve references like "same town" or "that hotel" based on prior turns.

</template>
<template #vi>

Trong một ứng dụng hội thoại dùng giao thức tool-calling (như đã mô tả ở các chương trước), một tương tác điển hình chạy như sau:

1. Người dùng gửi một message.
2. LLM có thể phát tool call.
3. Ứng dụng chạy các tool và trả kết quả về cho LLM.
4. LLM tổng hợp một đáp án cuối.

Nếu người dùng hỏi tiếp một câu làm rõ hay liên quan, một hệ phi trạng thái sẽ mất mọi context trước, buộc hội thoại khởi động lại. Việc này vừa kém hiệu quả vừa thiếu tự nhiên.

Giải pháp là lưu toàn bộ lịch sử hội thoại sau mỗi tương tác và đưa lại cho LLM ở các lượt sau. Nhờ vậy hệ thống có trạng thái và mô hình có thể khớp các tham chiếu như "same town" hay "that hotel" dựa trên các lượt trước.

</template>
</Parallel>

### <span class="hh-en">14.1.3 Checkpoints in LangGraph</span> <span class="hh-vi">14.1.3 Checkpoint trong LangGraph</span>

<Parallel>
<template #en>

Although you could implement short-term memory simply by storing the list of exchanged messages after each LLM response, LangGraph provides a more powerful and generalized mechanism: the checkpointer.

A checkpoint is a snapshot of the graph's execution state taken at a specific moment in the flow.

In practice, LangGraph takes these snapshots at each node in the graph—starting from the entry point (also called the START node) and continuing until the exit point (END node).

This approach is more flexible than storing messages alone, because it preserves all aspects of the graph state, not just the conversation text.

That flexibility enables a range of use cases beyond chat memory:

- **State rehydration after failure** — If an execution fails partway through, you can resume from the last successful checkpoint without re-running the entire process. This is especially valuable when some steps are expensive or slow.
- **Human-in-the-loop workflows** — You can pause at a checkpoint to collect manual input or approval, then resume exactly where you left off using the stored state.
- **Multi-turn conversational context** — For chatbots, checkpoints ensure the conversation history is preserved across turns without having to reconstruct it manually.

In this chapter we will focus solely on the last use case—maintaining conversational state for the entire duration of a user–LLM session—while keeping in mind that the same mechanism is equally capable of powering the others.

</template>
<template #vi>

Dù bạn có thể triển khai bộ nhớ ngắn hạn đơn giản bằng cách lưu danh sách message đã trao đổi sau mỗi câu trả lời LLM, LangGraph có một cơ chế mạnh và tổng quát hơn: checkpointer.

Một checkpoint là một ảnh chụp (snapshot) trạng thái thực thi của đồ thị tại một thời điểm cụ thể trong luồng.

Thực tế, LangGraph chụp các snapshot này ở mỗi node trong đồ thị — bắt đầu từ điểm vào (còn gọi là node START) tới điểm thoát (node END).

Cách này linh hoạt hơn chỉ lưu message vì nó giữ mọi khía cạnh của state đồ thị, không chỉ text hội thoại.

Linh hoạt đó mở ra một dải use case vượt xa bộ nhớ chat:

- **Nạp lại state sau lỗi (State rehydration after failure)** — Nếu một thực thi lỗi giữa chừng, bạn có thể tiếp tục từ checkpoint thành công cuối mà không chạy lại toàn bộ. Việc này đặc biệt quý khi vài bước tốn kém hay chậm.
- **Workflow human-in-the-loop** — Bạn có thể dừng ở một checkpoint để lấy input hay phê duyệt thủ công, rồi tiếp tục đúng chỗ đã dừng bằng state đã lưu.
- **Context hội thoại đa lượt (Multi-turn conversational context)** — Với chatbot, checkpoint bảo đảm lịch sử hội thoại được giữ qua các lượt mà không phải dựng lại thủ công.

Trong chương này ta sẽ chỉ tập trung vào use case cuối — giữ state hội thoại suốt phiên user–LLM — mà vẫn nhớ rằng cùng cơ chế này đủ sức chạy các use case kia.

</template>
</Parallel>

### <span class="hh-en">What is a Checkpoint?</span> <span class="hh-vi">Checkpoint là gì?</span>

<Parallel>
<template #en>

A checkpoint represents the saved state of the graph at a given super-step, where:

- A super-step corresponds to the execution of a single graph node.
- Parallel nodes processed within the same step are grouped together.

By saving a checkpoint at each super-step, we can:

- Reuse the current execution state in a follow-up question.
- Replay the persisted execution up to a specific point—useful when recovering from errors or resuming after manual intervention.

</template>
<template #vi>

Một checkpoint biểu diễn state đã lưu của đồ thị tại một super-step cho trước, trong đó:

- Một super-step ứng với thực thi của một node đồ thị đơn.
- Các node song song xử lý trong cùng một bước được gom lại.

Bằng cách lưu một checkpoint ở mỗi super-step, ta có thể:

- Tái dùng state thực thi hiện tại trong một câu hỏi tiếp theo.
- Chạy lại thực thi đã lưu tới một điểm cụ thể — hữu ích khi phục hồi sau lỗi hay tiếp tục sau can thiệp thủ công.

</template>
</Parallel>

### <span class="hh-en">How Checkpoints Work in LangGraph</span> <span class="hh-vi">Checkpoint hoạt động thế nào trong LangGraph</span>

<Parallel>
<template #en>

LangGraph's checkpointing system is built around two main concepts:

1. **Checkpointer** — The component responsible for capturing and storing state snapshots. After each super-step (i.e., completion of a node), the checkpointer records the current graph state, as illustrated in <FigRef figs="14.1">figure 14.1</FigRef>. This snapshot can include conversation history, tool outputs, intermediate variables, and execution metadata—ensuring the workflow can be resumed or inspected at any point.
2. **Configuration** — Defines the session that checkpoints belong to. In LangGraph, a session is called a thread.
   - a. Each thread is identified by a thread ID (a unique value, typically a UUID).
   - b. A single user may have multiple threads (sessions) active or saved at different times.
   - c. The configuration links the checkpoint to a specific thread so the system knows which session state to load later.

</template>
<template #vi>

Hệ thống checkpoint của LangGraph xây quanh hai khái niệm chính:

1. **Checkpointer** — Thành phần lo chụp và lưu các snapshot state. Sau mỗi super-step (tức hoàn thành một node), checkpointer ghi lại state đồ thị hiện tại như minh họa trong <FigRef figs="14.1">hình 14.1</FigRef>. Snapshot này có thể gồm lịch sử hội thoại, output tool, biến trung gian và metadata thực thi — bảo đảm workflow có thể tiếp tục hay kiểm tra ở bất kỳ điểm nào.
2. **Configuration** — Định nghĩa phiên mà các checkpoint thuộc về. Trong LangGraph, một phiên gọi là thread.
   - a. Mỗi thread xác định bằng một thread ID (một giá trị duy nhất, thường là UUID).
   - b. Một người dùng có thể có nhiều thread (phiên) hoạt động hay đã lưu ở các thời điểm khác nhau.
   - c. Cấu hình nối checkpoint với một thread cụ thể để hệ thống biết sau này tải state phiên nào.

</template>
</Parallel>

<figure id="fig-14-1" data-figs="14.1">
  <img src="/figs/ch14/fig-14-1.jpg" alt="Fig. 14.1 Checkpoint sequence diagram" />
  <figcaption><strong>Fig. 14.1</strong> Sequence diagram of the travel assistant with checkpoints saved after each node execution, allowing state restoration across turns using a shared thread_id.<br><strong>Hình 14.1</strong> Biểu đồ tuần tự của trợ lý du lịch với checkpoint lưu sau mỗi lần chạy node, cho phép khôi phục state qua các lượt bằng một thread_id chung.</figcaption>
</figure>

<Parallel>
<template #en>

When you pass a thread ID to the graph on subsequent invocations, LangGraph retrieves the stored state from the last checkpoint in that thread and resumes execution from there—or, in a conversational context, uses it to provide the LLM with the correct history.

</template>
<template #vi>

Khi bạn truyền một thread ID cho đồ thị ở các lần gọi sau, LangGraph lấy state đã lưu từ checkpoint cuối trong thread đó và tiếp tục thực thi từ đó — hay trong ngữ cảnh hội thoại, dùng nó để cho LLM đúng lịch sử.

</template>
</Parallel>

### <span class="hh-en">14.1.4 Adding Short-Term Memory to Our Travel Assistant</span> <span class="hh-vi">14.1.4 Thêm bộ nhớ ngắn hạn cho trợ lý du lịch</span>

<Parallel>
<template #en>

To demonstrate how LangGraph's persistence and checkpointing work, we'll enhance our router-based travel_assistant from section 12.2 with short-term memory.

For clarity, we'll walk through the changes step-by-step.

Start by making a copy of your existing main_05_01.py and name it main_08_01.py.

We'll add persistence features to this copy so you can compare with the original.

</template>
<template #vi>

Để minh họa persistence và checkpoint của LangGraph chạy ra sao, ta sẽ tăng cường travel_assistant dùng router từ mục 12.2 bằng bộ nhớ ngắn hạn.

Cho rõ ràng, ta sẽ đi qua các thay đổi từng bước.

Hãy bắt đầu bằng việc chép file main_05_01.py hiện có thành main_08_01.py.

Ta sẽ thêm tính năng persistence vào bản chép này để bạn so sánh với bản gốc.

</template>
</Parallel>

### <span class="hh-en">Step 1 — The Original Stateless Chat Loop</span> <span class="hh-vi">Bước 1 — Vòng lặp chat phi trạng thái gốc</span>

<Parallel>
<template #en>

First, let's revisit the existing chat loop. In this version, each time the user interacts, we only pass the new message as the state to travel_assistant. There is no concept of session or continuity—each turn is treated as completely separate.

**Listing 14.1 Original chat loop from router based agent solution**

</template>
<template #vi>

Trước tiên, ta hãy xem lại vòng lặp chat hiện có. Ở bản này, mỗi lần người dùng tương tác, ta chỉ truyền message mới làm state cho travel_assistant. Không có khái niệm phiên hay liên tục — mỗi lượt xử lý hoàn toàn riêng.

**Liệt kê 14.1 Vòng lặp chat gốc từ giải pháp agent dùng router**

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
        result = travel_assistant.invoke(state)  # E
        response_msg = result["messages"][-1]  # F
        print(f"Assistant: {response_msg.content}\n")  # G
```

<Parallel>
<template #en>

In this approach, travel_assistant.invoke() receives only the state—a fresh message each time:

</template>
<template #vi>

Trong cách này, travel_assistant.invoke() chỉ nhận state — một message mới mỗi lần:

</template>
</Parallel>

```python
state = {"messages": [HumanMessage(content=user_input)]}
result = travel_assistant.invoke(state)
```

### <span class="hh-en">Step 2 — Introducing a Thread ID</span> <span class="hh-vi">Bước 2 — Thêm thread ID</span>

<Parallel>
<template #en>

To persist state across turns, we need a way to uniquely identify the conversation.

LangGraph does this using a thread ID, passed in a RunnableConfig.

We can generate one at the start of the chat loop:

</template>
<template #vi>

Để lưu state qua các lượt, ta cần một cách xác định duy nhất hội thoại.

LangGraph làm vậy bằng một thread ID truyền trong RunnableConfig.

Ta có thể sinh một cái ở đầu vòng lặp chat:

</template>
</Parallel>

```python
import uuid
thread_id = uuid.uuid1()
config = {"configurable": {"thread_id": thread_id}}
```

<Parallel>
<template #en>

Listing 14.2 shows the revised chat loop implementation, where the thread ID is created once, printed, and passed with every invoke() call

**Listing 14.2 Revised chat loop implementation with thread_id**

</template>
<template #vi>

Liệt kê 14.2 cho thấy triển khai vòng lặp chat sửa đổi, trong đó thread ID tạo một lần, in ra và truyền với mỗi gọi invoke()

**Liệt kê 14.2 Triển khai vòng lặp chat sửa đổi với thread_id**

</template>
</Parallel>

```python
def chat_loop():  # A
    thread_id=uuid.uuid1()  # B
    print(f'Thread ID: {thread_id}')
    config={"configurable": {"thread_id": thread_id}}  # B

    print("UK Travel Assistant (type 'exit' to quit)")
    while True:
        user_input = input("You: ").strip()  # C
        if user_input.lower() in {"exit", "quit"}:  # D
            break
        state = {"messages": [HumanMessage(content=user_input)]}  # E
        result = travel_assistant.invoke(state, config=config)  # F
        response_msg = result["messages"][-1]  # G
        print(f"Assistant: {response_msg.content}\n")  # H
```

<Parallel>
<template #en>

Now, instead of just passing state, we pass two arguments:

</template>
<template #vi>

Giờ thay vì chỉ truyền state, ta truyền hai argument:

</template>
</Parallel>

```python
result = travel_assistant.invoke(state, config)
```

<Parallel>
<template #en>

The config ensures that all checkpoints and state belong to this specific session (thread_id).

</template>
<template #vi>

config bảo đảm mọi checkpoint và state thuộc về phiên cụ thể này (thread_id).

</template>
</Parallel>

### <span class="hh-en">Step 3 — Adding a Checkpointer</span> <span class="hh-vi">Bước 3 — Thêm checkpointer</span>

<Parallel>
<template #en>

With the thread ID in place, we can add an in-memory checkpointer to store state snapshots.

</template>
<template #vi>

Khi đã có thread ID, ta có thể thêm một checkpointer trong bộ nhớ để lưu các snapshot state.

</template>
</Parallel>

```python
from langgraph.checkpoint.memory import InMemorySaver
checkpointer = InMemorySaver()
```

<Parallel>
<template #en>

::: info Note
InMemorySaver is ideal for development, testing, and quick proof-of-concepts. In a production environment, you should use a persistent storage backend to ensure state survives restarts and can be shared across multiple application instances. LangGraph provides built-in options such as a SqliteSaver (from the langgraph-checkpoint-sqlite package, backed by a SQLite database) and a PostgresSaver (from the langgraph-checkpoint-postgres package, backed by PostgreSQL). It also provides the async versions, SqliteSaverAsync and PostgresSaverAsync (from the same packages). For production deployments, the PostgreSQL-based checkpointer is generally recommended for its scalability, reliability, and concurrency support.
:::

When compiling the graph, pass the checkpointer, as shown in Listing 14.3.

**Listing 14.3 Graph enriched with checkpointer**

</template>
<template #vi>

::: info Lưu ý
InMemorySaver lý tưởng cho phát triển, kiểm thử và proof-of-concept nhanh. Trong môi trường production, bạn nên dùng một backend lưu trữ bền để bảo đảm state sống qua khởi động lại và chia sẻ được qua nhiều instance ứng dụng. LangGraph có sẵn các lựa chọn như SqliteSaver (từ gói langgraph-checkpoint-sqlite, dựa trên CSDL SQLite) và PostgresSaver (từ gói langgraph-checkpoint-postgres, dựa trên PostgreSQL). Nó cũng có các bản async là SqliteSaverAsync và PostgresSaverAsync (từ cùng các gói). Với triển khai production, checkpointer dựa trên PostgreSQL thường được khuyên nhờ khả năng mở rộng, tin cậy và hỗ trợ đồng thời.
:::

Khi biên dịch đồ thị, hãy truyền checkpointer như trong liệt kê 14.3.

**Liệt kê 14.3 Đồ thị bổ sung checkpointer**

</template>
</Parallel>

```python
graph = StateGraph(AgentState)  # A
graph.add_node("router_agent", router_agent_node)  # B
graph.add_node("travel_info_agent", travel_info_agent)  # C
graph.add_node("accommodation_booking_agent", accommodation_booking_agent)  # D

graph.add_edge("travel_info_agent", END)  # E
graph.add_edge("accommodation_booking_agent", END)  # F

graph.set_entry_point("router_agent")  # G

checkpointer = InMemorySaver()  # H

travel_assistant = graph.compile(checkpointer=checkpointer)  # I
```

<Parallel>
<template #en>

This enables the graph to save a snapshot after every node execution, so it can resume with full context on the next turn.

</template>
<template #vi>

Nhờ vậy đồ thị lưu một snapshot sau mỗi lần chạy node để có thể tiếp tục với đầy đủ context ở lượt sau.

</template>
</Parallel>

### <span class="hh-en">Step 4 — Configuring the LLM for Conversation Continuity</span> <span class="hh-vi">Bước 4 — Cấu hình LLM để hội thoại liên tục</span>

<Parallel>
<template #en>

Finally, we need to configure the LLM to reference previous turns without resending the entire conversation history every time.

OpenAI's Responses API allows this using the use_previous_response_id flag.

</template>
<template #vi>

Cuối cùng, ta cần cấu hình LLM tham chiếu các lượt trước mà không gửi lại toàn bộ lịch sử hội thoại mỗi lần.

Responses API của OpenAI cho phép vậy bằng cờ use_previous_response_id.

</template>
</Parallel>

```python
llm_model = ChatOpenAI(model="gpt-5",  # A
    use_responses_api=True,  # B
    use_previous_response_id=True)  # C
```

<Parallel>
<template #en>

With use_previous_response_id=True, the LangChain ChatOpenAI wrapper sends only the ID of the previous response, and OpenAI rehydrates the full history internally.

::: warning Important
If you enable use_responses_api=True but not use_previous_response_id=True, LangChain will try to resend the full history on every turn. The Responses API treats this as a duplicate submission and returns an error. When using LangGraph memory with the Responses API, enabling use_previous_response_id is mandatory.
:::

</template>
<template #vi>

Với use_previous_response_id=True, wrapper ChatOpenAI của LangChain chỉ gửi ID của câu trả lời trước, và OpenAI nạp lại đầy đủ lịch sử nội bộ.

::: warning Quan trọng
Nếu bạn bật use_responses_api=True mà không bật use_previous_response_id=True, LangChain sẽ cố gửi lại toàn bộ lịch sử mỗi lượt. Responses API coi đây là gửi trùng và trả lỗi. Khi dùng bộ nhớ LangGraph với Responses API, bật use_previous_response_id là bắt buộc.
:::

</template>
</Parallel>

### <span class="hh-en">14.1.5 Executing the Checkpointer-Enabled Assistant</span> <span class="hh-vi">14.1.5 Chạy trợ lý đã bật checkpointer</span>

<Parallel>
<template #en>

With the checkpointer integrated into our travel_assistant, we can now see short-term conversational memory in action.

Run the updated router-based assistant and enter a typical question:

</template>
<template #vi>

Khi checkpointer đã tích hợp vào travel_assistant, giờ ta có thể thấy bộ nhớ hội thoại ngắn hạn lúc hành động.

Hãy chạy trợ lý dùng router đã cập nhật và nhập một câu hỏi điển hình:

</template>
</Parallel>

```text
Thread ID: e683b337-752b-11f0-84a9-34f39a8d3195
You: What's the weather like in Penzance?
Assistant: [{'type': 'text', 'text': 'The weather in Penzance is currently [...]'}]
```

<Parallel>
<template #en>

Now, enter a follow-up question that refers to the previous turn:

</template>
<template #vi>

Giờ hãy nhập một câu hỏi tiếp theo nhắc tới lượt trước:

</template>
</Parallel>

```text
You: What's the weather in the same town now?
Assistant: [{'type': 'text', 'text': 'Current weather in Penzance: foggy, [...]'}]
```

<Parallel>
<template #en>

Notice how the assistant correctly resolves "same town" to Penzance—it was able to do this because the LangGraph checkpointer supplied the LLM with the entire conversation history, not just the latest user input.

Congratulations—you've just implemented a stateful conversational chatbot!

Although this is satisfying, it's worth taking a deeper look at what's happening under the bonnet so you can understand exactly how the checkpointer maintains short-term memory.

</template>
<template #vi>

Hãy để ý trợ lý khớp đúng "same town" thành Penzance — nó làm được vì checkpointer LangGraph đã cho LLM toàn bộ lịch sử hội thoại, không chỉ input mới nhất.

Chúc mừng — bạn vừa triển khai một chatbot hội thoại có trạng thái!

Dù vậy đã thỏa mãn, vẫn đáng nhìn sâu hơn điều gì diễn ra bên dưới để hiểu chính xác checkpointer giữ bộ nhớ ngắn hạn ra sao.

</template>
</Parallel>

### <span class="hh-en">14.1.6 Rewinding the State to a Past Checkpoint</span> <span class="hh-vi">14.1.6 Tua state về checkpoint cũ</span>

<Parallel>
<template #en>

To better understand how LangGraph manages conversational memory, we'll simulate what happens internally when restoring from a checkpoint. This exercise will:

1. Ask the chatbot a question.
2. Retrieve the last checkpoint from the checkpointer.
3. Rehydrate the graph state to that checkpoint.
4. Ask a follow-up question that depends on that restored context.

This is effectively what LangGraph does automatically when you pass the same thread_id on subsequent turns.

</template>
<template #vi>

Để hiểu rõ hơn LangGraph quản lý bộ nhớ hội thoại ra sao, ta sẽ mô phỏng điều diễn ra nội bộ khi khôi phục từ một checkpoint. Bài này sẽ:

1. Hỏi chatbot một câu hỏi.
2. Lấy checkpoint cuối từ checkpointer.
3. Nạp lại state đồ thị tới checkpoint đó.
4. Hỏi một câu tiếp theo phụ thuộc context đã khôi phục.

Đây thực chất là điều LangGraph tự làm khi bạn truyền cùng thread_id ở các lượt sau.

</template>
</Parallel>

### <span class="hh-en">Step 1 — Updating the Chat Loop for State Inspection</span> <span class="hh-vi">Bước 1 — Cập nhật vòng lặp chat để xem state</span>

<Parallel>
<template #en>

Create a copy of main_08_01.py and name it main_08_02.py.

Replace the chat_loop() with the implementation shown in listing 14.4.

**Listing 14.4 Step-by-step state inspection**

</template>
<template #vi>

Hãy chép main_08_01.py thành main_08_02.py.

Hãy thay chat_loop() bằng triển khai trong liệt kê 14.4.

**Liệt kê 14.4 Kiểm tra state từng bước**

</template>
</Parallel>

```python
def chat_loop():

    thread_id=uuid.uuid1()  # A
    print(f'Thread ID: {thread_id}')
    config={"configurable": {"thread_id": thread_id}}  # B

    user_input = input("You: ").strip()  # C

    question = {"messages": [HumanMessage(content=user_input)]}  # D
    result = travel_assistant.invoke(question, config=config)  # E
    response_msg = result["messages"][-1]  # F
    print(f"Assistant: {response_msg.content}\n")  # G

    state_history = travel_assistant.get_state_history(config)  # H
    state_history_list = list(state_history)  # I
    print(f'State history: {state_history_list}')  # I

    last_snapshot = list(state_history_list)[0]  # J
    print(f'Last snapshot: {last_snapshot.config}')

    thread_id = last_snapshot.config["configurable"]["thread_id"]  # K
    last_checkpoint_id = last_snapshot.config["configurable"]["checkpoint_id"]  # L

    new_config = {"configurable":  # M
        {"thread_id": thread_id,
         "checkpoint_id": last_checkpoint_id}}

    retrieved_snapshot = travel_assistant.get_state(new_config)  # N
    print(f'Retrieved snapshot: {retrieved_snapshot}')  # O

    travel_assistant.invoke(None, config=new_config)  # P

    new_question = {"messages": [HumanMessage(content="What is the weather in the same town now?")]}
    result = travel_assistant.invoke(new_question, config=new_config)  # Q
    response_msg = result["messages"][-1]  # R

    print(f"Assistant: {response_msg.content}\n")  # S
```

### <span class="hh-en">Step 2 — Running the Example and Viewing State History</span> <span class="hh-vi">Bước 2 — Chạy ví dụ và xem lịch sử state</span>

<Parallel>
<template #en>

Run main_08_02.py in debug mode and enter the usual question:

</template>
<template #vi>

Hãy chạy main_08_02.py ở chế độ debug và nhập câu hỏi quen thuộc:

</template>
</Parallel>

```text
You: What's the weather like in Penzance?
Assistant: [{'type': 'text', 'text': 'It’s currently foggy in Penzance with [...]'}]
```

<Parallel>
<template #en>

Retrieve the state history:

</template>
<template #vi>

Hãy lấy lịch sử state:

</template>
</Parallel>

```python
state_history = travel_assistant.get_state_history(config)
state_history_list = list(state_history)
print(f'State history: {state_history_list}')
```

<Parallel>
<template #en>

You'll see multiple StateSnapshot entries, each representing a checkpoint, starting from the most recent and moving backwards to the initial START node. Each snapshot contains:

- The messages exchanged so far.
- Tool call information (if any).
- Metadata about the graph execution step.

</template>
<template #vi>

Bạn sẽ thấy nhiều mục StateSnapshot, mỗi mục là một checkpoint, từ mới nhất ngược về node START ban đầu. Mỗi snapshot chứa:

- Các message đã trao đổi tới đây.
- Thông tin tool call (nếu có).
- Metadata về bước thực thi đồ thị.

</template>
</Parallel>

### <span class="hh-en">Step 3 — Rehydrating from a Specific Checkpoint</span> <span class="hh-vi">Bước 3 — Khôi phục từ một checkpoint cụ thể</span>

<Parallel>
<template #en>

From the most recent snapshot:

</template>
<template #vi>

Từ snapshot mới nhất:

</template>
</Parallel>

```python
last_snapshot = list(state_history_list)[0]
print(f'Last snapshot: {last_snapshot.config}')
```

<Parallel>
<template #en>

Extract the thread_id and checkpoint_id:

</template>
<template #vi>

Hãy trích thread_id và checkpoint_id:

</template>
</Parallel>

```python
thread_id = last_snapshot.config["configurable"]["thread_id"]
last_checkpoint_id = last_snapshot.config["configurable"]["checkpoint_id"]
```

<Parallel>
<template #en>

Build a new config pointing to that checkpoint:

</template>
<template #vi>

Hãy dựng một config mới trỏ tới checkpoint đó:

</template>
</Parallel>

```python
new_config = {"configurable":
    {"thread_id": thread_id,
     "checkpoint_id": last_checkpoint_id}}
```

<Parallel>
<template #en>

Retrieve the state at this checkpoint to confirm it matches expectations:

</template>
<template #vi>

Hãy lấy state ở checkpoint này để xác nhận nó khớp kỳ vọng:

</template>
</Parallel>

```python
retrieved_snapshot = travel_assistant.get_state(new_config)
print(f'Retrieved snapshot: {retrieved_snapshot}')
```

<Parallel>
<template #en>

You should see the full conversation history up to that checkpoint, including user messages, tool outputs, and assistant responses.

</template>
<template #vi>

Bạn sẽ thấy đầy đủ lịch sử hội thoại tới checkpoint đó, gồm message người dùng, output tool và câu trả lời trợ lý.

</template>
</Parallel>

### <span class="hh-en">Step 4 — Resuming from the Restored State</span> <span class="hh-vi">Bước 4 — Tiếp tục từ state đã khôi phục</span>

<Parallel>
<template #en>

To rewind the graph to that point:

</template>
<template #vi>

Để tua đồ thị về điểm đó:

</template>
</Parallel>

```python
travel_assistant.invoke(None, config=new_config)
```

<Parallel>
<template #en>

Now ask a follow-up that depends on that past context:

</template>
<template #vi>

Giờ hãy hỏi một câu tiếp theo phụ thuộc context cũ đó:

</template>
</Parallel>

```python
new_question = {"messages": [HumanMessage(content="What is the weather in the same town now?")]}
result = travel_assistant.invoke(new_question, config=new_config)
response_msg = result["messages"][-1]
```

<Parallel>
<template #en>

You might see output like:

</template>
<template #vi>

Bạn có thể thấy kết quả như:

</template>
</Parallel>

```text
Assistant: [{'type': 'text', 'text': 'In Penzance it’s currently windy with [...]'}]
```

<Parallel>
<template #en>

The assistant correctly infers "same town" as Penzance, confirming that the rehydrated state was passed back to the LLM.

By stepping through this manual rewind, you now have a low-level understanding of how LangGraph's checkpointer powers short-term conversational memory—storing the entire execution context at each node, and restoring it later to continue exactly where the conversation left off.

</template>
<template #vi>

Trợ lý suy đúng "same town" là Penzance, xác nhận state nạp lại đã được chuyển về cho LLM.

Bằng cách bước qua lần tua thủ công này, giờ bạn đã hiểu ở mức thấp cách checkpointer của LangGraph chạy bộ nhớ hội thoại ngắn hạn — lưu toàn bộ context thực thi ở mỗi node và khôi phục nó sau để tiếp tục đúng chỗ hội thoại dừng.

</template>
</Parallel>
