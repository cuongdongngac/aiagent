---
title: "14.2 Guardrails"
description: "Guardrail ở mức router và mức agent cho trợ lý du lịch."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bộ nhớ</span><span class=\"nav-en\">Memory</span></span>"
  link: "/ch14/bo-nho"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xa hơn nữa</span><span class=\"nav-en\">Beyond This Chapter</span></span>"
  link: "/ch14/xa-hon"
---

# <span class="hh-en">14.2 Guardrails</span> <span class="hh-vi">14.2 Guardrails</span>

<Parallel>
<template #en>

Guardrails are application-level mechanisms that keep an AI agent operating within a defined scope, policy framework, and intended purpose. They serve as the "rules of the road" for agent behavior, inspecting and validating both inputs and outputs at critical points to ensure the system stays safe, relevant, compliant, and efficient. Without guardrails, an agent might drift into unrelated subject matter, produce unsafe or non-compliant responses, or waste processing resources on unnecessary actions.

A strong guardrail design can stop a travel assistant from giving stock market tips, prevent a support bot from revealing confidential information, or block poorly formed requests before they reach an expensive language model. In practice, guardrails often fall into three broad categories:

- **Rule-based** — explicit conditions or regular expressions that catch prohibited patterns or topics.
- **Retrieval-based** — checks against approved data sources to confirm that a request is relevant and in scope.
- **Model-based** — compact classification or moderation models that assess intent, safety, or adherence to policy.

These controls can be introduced at multiple points in the agent workflow:

- **Pre-model checks** — reject invalid or irrelevant queries before the LLM runs.
- **Post-model checks** — verify generated responses against policy or safety guidelines.
- **Routing-stage checks** — decide whether a query should trigger certain tools or branches.
- **Tool-level checks** — block unsafe or unauthorized tool actions.

Functionally, guardrails act like validation layers—if a check fails, the agent's normal flow is adjusted, whether by refusing the request, asking for clarification, or redirecting to a safer response path.

In this section, we'll integrate custom guardrails into the router node of the travel information assistant we built earlier (now enhanced with memory) so it can immediately reject irrelevant or out-of-scope requests—such as non-travel queries. We'll also explore LangGraph's pre-model hook, which lets us enforce guardrails before any LLM call, ensuring that both the travel and weather agents remain within coverage boundaries—for example, only handling destinations in Cornwall.

</template>
<template #vi>

Guardrail là các cơ chế mức ứng dụng giữ AI agent vận hành trong một phạm vi, khung chính sách và mục đích định. Chúng đóng vai trò "luật đường" cho hành vi agent, kiểm tra và thẩm định cả input lẫn output ở các điểm cốt yếu để bảo đảm hệ thống an toàn, liên quan, tuân thủ và hiệu quả. Không có guardrail, agent có thể trôi sang chủ đề không liên quan, cho câu trả lời không an toàn hay sai chuẩn, hoặc phí tài nguyên xử lý cho các hành động thừa.

Một thiết kế guardrail chắc có thể chặn trợ lý du lịch đưa mẹo chứng khoán, ngăn bot hỗ trợ lộ thông tin mật, hay chặn các yêu cầu kém định hình trước khi tới mô hình ngôn ngữ đắt đỏ. Thực tế, guardrail thường rơi vào ba nhóm lớn:

- **Dựa trên luật (Rule-based)** — các điều kiện tường minh hay biểu thức chính quy bắt các mẫu hay chủ đề cấm.
- **Dựa trên truy hồi (Retrieval-based)** — đối chiếu với các nguồn dữ liệu phê duyệt để xác nhận yêu cầu liên quan và trong phạm vi.
- **Dựa trên mô hình (Model-based)** — các mô hình phân loại hay kiểm duyệt gọn để đánh giá ý định, an toàn hay tuân thủ chính sách.

Các kiểm soát này có thể đưa vào nhiều điểm trong workflow agent:

- **Kiểm tra trước mô hình (Pre-model checks)** — loại truy vấn sai hay không liên quan trước khi LLM chạy.
- **Kiểm tra sau mô hình (Post-model checks)** — thẩm định câu trả lời đã sinh theo chính sách hay hướng dẫn an toàn.
- **Kiểm tra ở chặng định tuyến (Routing-stage checks)** — quyết định truy vấn có nên kích hoạt tool hay nhánh nào không.
- **Kiểm tra ở mức tool (Tool-level checks)** — chặn các hành động tool không an toàn hay trái phép.

Về chức năng, guardrail như các lớp thẩm định — nếu một kiểm tra rớt, luồng thường của agent được điều chỉnh, dù bằng cách từ chối yêu cầu, hỏi làm rõ hay chuyển sang đường trả lời an toàn hơn.

Trong mục này, ta sẽ tích hợp guardrail tùy chỉnh vào node router của trợ lý thông tin du lịch đã xây trước (giờ đã có bộ nhớ) để nó lập tức loại các yêu cầu không liên quan hay ngoài phạm vi — như truy vấn phi du lịch. Ta cũng sẽ khám phá pre-model hook của LangGraph cho phép ép guardrail trước mọi gọi LLM, bảo đảm cả agent du lịch lẫn thời tiết ở trong ranh giới bao phủ — ví dụ chỉ xử lý các điểm đến ở Cornwall.

</template>
</Parallel>

## <span class="hh-en">14.2.1 Implementing Guardrails to Reject Non-Travel-Related Questions</span> <span class="hh-vi">14.2.1 Cài đặt guardrail để từ chối câu hỏi ngoài du lịch</span>

<Parallel>
<template #en>

The first and most obvious guardrail for our UK travel information assistant is a domain relevance check—a pre-filter that screens the user's question before any agent reasoning occurs. If the question falls outside the assistant's remit, we intercept it early and politely refuse to answer. This prevents the system from attempting to handle queries about unrelated topics such as sports results, financial markets, or celebrity gossip.

Introducing this guardrail delivers two key benefits:

1. **Improved Accuracy** — Our agents are trained and configured only for travel and weather information. If we attempt to answer unrelated questions, the results will almost certainly contain inaccuracies or hallucinations. By rejecting irrelevant queries outright, we keep the conversation aligned with the agent's actual capabilities.
2. **Cost Control** — Without this filter, some users might deliberately use our assistant as a free gateway to an expensive LLM, bypassing subscription costs for unrelated questions. By blocking non-travel topics early, we prevent this form of resource abuse and avoid unnecessary processing costs.

</template>
<template #vi>

Guardrail đầu tiên và rõ nhất cho trợ lý thông tin du lịch Anh là một kiểm tra liên quan lĩnh vực — một bộ tiền lọc rà câu hỏi người dùng trước khi bất kỳ suy luận agent nào diễn ra. Nếu câu hỏi nằm ngoài phận sự của trợ lý, ta chặn sớm và lịch sự từ chối trả lời. Nhờ vậy hệ thống không cố xử lý các truy vấn về chủ đề không liên quan như kết quả thể thao, thị trường tài chính hay tin sao.

Đưa guardrail này vào cho hai lợi ích chính:

1. **Độ chính xác tốt hơn (Improved Accuracy)** — Các agent của ta chỉ huấn luyện và cấu hình cho thông tin du lịch và thời tiết. Nếu cố trả lời câu hỏi không liên quan, kết quả gần như chắc chắn chứa thiếu chính xác hay ảo giác. Bằng cách loại thẳng các truy vấn không liên quan, ta giữ hội thoại thẳng hàng với năng lực thực của agent.
2. **Kiểm soát chi phí (Cost Control)** — Không có bộ lọc này, vài người dùng có thể cố tình dùng trợ lý như một cổng miễn phí tới LLM đắt đỏ, lách phí đăng ký cho các câu hỏi không liên quan. Bằng cách chặn sớm các chủ đề phi du lịch, ta ngăn kiểu lạm dụng tài nguyên này và tránh chi phí xử lý thừa.

</template>
</Parallel>

### <span class="hh-en">Defining the Guardrail Policy</span> <span class="hh-vi">Định nghĩa chính sách guardrail</span>

<Parallel>
<template #en>

Our first task is to clearly define what qualifies as in-scope for this assistant. This ensures the guardrail has unambiguous decision criteria.

To begin, make a copy of the main_08_01.py script from the previous section and save it as main_09_01.py. Then, implement the guardrail policy as shown in Listing 14.5.

**Listing 14.5 Guardrail policy to restrict questions to travel-related topics**

</template>
<template #vi>

Việc đầu tiên là định nghĩa rõ điều gì tính là trong phạm vi của trợ lý này. Nhờ vậy guardrail có tiêu chí quyết định rõ ràng.

Để bắt đầu, hãy chép script main_08_01.py từ mục trước thành main_09_01.py. Rồi triển khai chính sách guardrail như trong liệt kê 14.5.

**Liệt kê 14.5 Chính sách guardrail giới hạn câu hỏi về chủ đề du lịch**

</template>
</Parallel>

```python
class GuardrailDecision(BaseModel):  # A
    is_travel: bool = Field(
        ...,
        description=(
            "True if the user question is about travel information: destinations, attractions, "
            "lodging (hotels/BnBs), prices, availability, or weather in Cornwall/England.",
        ),
    )
    reason: str = Field(..., description="Brief justification for the decision.")

GUARDRAIL_SYSTEM_PROMPT = (  # B
    "You are a strict classifier. Given the user's last message, respond with whether it is "
    "travel-related. Travel-related queries include destinations, attractions, lodging (hotels/BnBs), "
    "room availability, prices, or weather in Cornwall/England."
)

REFUSAL_INSTRUCTION = (  # C

    "You can only help with travel-related questions (destinations, attractions, lodging (hotels/BnBs), prices, "
    "availability, or weather in Cornwall/England). The user's request is not travel-related. "
    "Politely refuse and briefly explain what topics you can help with."
)
llm_guardrail = llm_model.with_structured_output(GuardrailDecision)  # D
```

<Parallel>
<template #en>

This snippet defines a guardrail policy that uses a lightweight LLM classifier to determine whether a user's question is travel-related.

GuardrailDecision is a Pydantic model that structures the classification output. The is_travel flag indicates whether the request falls within the travel domain, and reason provides a brief justification for the decision.

GUARDRAIL_SYSTEM_PROMPT instructs the model to classify strictly, giving a precise definition of "travel-related" for our purposes.

REFUSAL_INSTRUCTION contains a fixed, polite message to explain to the user why their question can't be answered.

llm_guardrail wraps the base LLM with structured output formatting, enabling fast, consistent decision-making before the main routing logic runs.

</template>
<template #vi>

Đoạn này định nghĩa một chính sách guardrail dùng một bộ phân loại LLM nhẹ để xác định câu hỏi người dùng có liên quan du lịch không.

GuardrailDecision là một model Pydantic cấu trúc output phân loại. Cờ is_travel cho biết yêu cầu có thuộc lĩnh vực du lịch không, còn reason cho một lý giải ngắn cho quyết định.

GUARDRAIL_SYSTEM_PROMPT hướng dẫn mô hình phân loại nghiêm, cho một định nghĩa chính xác về "liên quan du lịch" cho mục đích của ta.

REFUSAL_INSTRUCTION chứa một message cố định, lịch sự để giải thích cho người dùng vì sao câu hỏi của họ không trả lời được.

llm_guardrail bọc LLM gốc bằng định dạng output có cấu trúc, cho phép ra quyết định nhanh, nhất quán trước khi logic định tuyến chính chạy.

</template>
</Parallel>

### <span class="hh-en">Updating the Router Graph</span> <span class="hh-vi">Cập nhật đồ thị router</span>

<Parallel>
<template #en>

At a high level, we want irrelevant queries to exit the workflow immediately—without touching any of the downstream agents. That means introducing a dedicated guardrail_refusal node in our LangGraph routing structure. This node simply redirects to the graph's END without performing any work.

The updated workflow is shown in <FigRef figs="14.2">Figure 14.2</FigRef>.

</template>
<template #vi>

Ở mức cao, ta muốn các truy vấn không liên quan thoát workflow ngay — không chạm tới agent xuôi nào. Nghĩa là đưa vào một node guardrail_refusal riêng trong cấu trúc định tuyến LangGraph. Node này đơn giản chuyển hướng tới END của đồ thị mà không làm gì.

Workflow cập nhật được trình bày trong <FigRef figs="14.2">hình 14.2</FigRef>.

</template>
</Parallel>

<figure id="fig-14-2" data-figs="14.2">
  <img src="/figs/ch14/fig-14-2.jpg" alt="Fig. 14.2 Travel assistant workflow with guardrail" />
  <figcaption><strong>Fig. 14.2</strong> Updated travel assistant workflow: A guardrail checks if the user's question is in scope. Irrelevant queries are routed to guardrail_refusal, which sends them directly to END, bypassing all other agents.<br><strong>Hình 14.2</strong> Workflow trợ lý du lịch cập nhật: một guardrail kiểm tra câu hỏi người dùng có trong phạm vi không. Các truy vấn không liên quan được chuyển cho guardrail_refusal để đưa thẳng tới END, bỏ qua mọi agent khác.</figcaption>
</figure>

<Parallel>
<template #en>

The router agent now checks whether a question is in scope. If it is, the query is routed to either the travel information agent or the weather agent as before. If it isn't, the router sends it to the new guardrail_refusal node, which is linked directly to the END node.

The corresponding graph definition is shown in Listing 14.6.

**Listing 14.6 Adding a guardrail_refusal node to the router graph**

</template>
<template #vi>

Router agent giờ kiểm tra câu hỏi có trong phạm vi không. Nếu có, truy vấn được chuyển cho agent thông tin du lịch hay agent thời tiết như trước. Nếu không, router gửi nó tới node guardrail_refusal mới vốn nối thẳng với node END.

Định nghĩa đồ thị tương ứng trong liệt kê 14.6.

**Liệt kê 14.6 Thêm node guardrail_refusal vào đồ thị router**

</template>
</Parallel>

```python
def guardrail_refusal_node(state: AgentState):  # A
    return {}

graph = StateGraph(AgentState)
graph.add_node("router_agent", router_agent_node)
graph.add_node("travel_info_agent", travel_info_agent)
graph.add_node("accommodation_booking_agent", accommodation_booking_agent)
graph.add_node("guardrail_refusal", guardrail_refusal_node)  # B

graph.add_edge("travel_info_agent", END)
graph.add_edge("accommodation_booking_agent", END)
graph.add_edge("guardrail_refusal", END)  # C

graph.set_entry_point("router_agent")

checkpointer = InMemorySaver()
travel_assistant = graph.compile(checkpointer=checkpointer)
```

<Parallel>
<template #en>

As you can see, the guardrail_refusal node is intentionally a no-op—its only role is to create a clean shortcut to END.

</template>
<template #vi>

Như bạn thấy, node guardrail_refusal cố ý là một no-op — vai trò duy nhất của nó là tạo một lối tắt sạch tới END.

</template>
</Parallel>

### <span class="hh-en">Updating the Router Agent</span> <span class="hh-vi">Cập nhật router agent</span>

<Parallel>
<template #en>

With the guardrail policy defined and the graph updated, the final step is to implement the logic that enforces it. Previously, our router agent only decided whether to send a query to the travel or weather agent. Now it must first run the guardrail check, as illustrated in the diagram of <FigRef figs="14.3">figure 14.3</FigRef>.

</template>
<template #vi>

Khi chính sách guardrail đã định nghĩa và đồ thị đã cập nhật, bước cuối là triển khai logic ép nó. Trước đây, router agent chỉ quyết định gửi truy vấn cho agent du lịch hay thời tiết. Giờ nó phải chạy kiểm tra guardrail trước như minh họa trong biểu đồ ở <FigRef figs="14.3">hình 14.3</FigRef>.

</template>
</Parallel>

<figure id="fig-14-3" data-figs="14.3">
  <img src="/figs/ch14/fig-14-3.jpg" alt="Fig. 14.3 Router logic with guardrail check" />
  <figcaption><strong>Fig. 14.3</strong> Flowchart of updated router logic with guardrail check: queries first pass a relevance filter, and irrelevant ones are sent with a refusal message directly to the guardrail_refusal node.<br><strong>Hình 14.3</strong> Lưu đồ logic router cập nhật với kiểm tra guardrail: các truy vấn trước tiên qua một bộ lọc liên quan, và các truy vấn không liên quan được gửi kèm message từ chối thẳng tới node guardrail_refusal.</figcaption>
</figure>

<Parallel>
<template #en>

If the guardrail check fails—meaning the question is judged irrelevant to the travel assistant—the router generates a refusal message and routes execution directly to the guardrail_refusal node, as shown in Figure 14.3.

This logic is implemented in Listing 14.7.

**Listing 14.7 Router agent with guardrail enforcement**

</template>
<template #vi>

Nếu kiểm tra guardrail rớt — nghĩa là câu hỏi bị xem không liên quan với trợ lý du lịch — router sinh một message từ chối và chuyển thực thi thẳng tới node guardrail_refusal như trong hình 14.3.

Logic này được triển khai trong liệt kê 14.7.

**Liệt kê 14.7 Router agent ép guardrail**

</template>
</Parallel>

```python
def router_agent_node(state: AgentState) -> Command[AgentType]:
    """Router node: decides which agent should handle the user query."""
    messages = state["messages"]
    last_msg = messages[-1] if messages else None
    if isinstance(last_msg, HumanMessage):
        user_input = last_msg.content

        classifier_messages = [
            SystemMessage(content=GUARDRAIL_SYSTEM_PROMPT),  # A
            HumanMessage(content=user_input),
        ]
        decision = llm_guardrail.invoke(classifier_messages)  # B
        if not decision.is_travel:  # C
            refusal_text = (  # D
                "Sorry, I can only help with travel-related questions (destinations, attractions, "
                "lodging, prices, availability, or weather in Cornwall/England). "
                "Please rephrase your request to be travel-related."
            )
            return Command(  # E
                update={"messages": [AIMessage(content=refusal_text)]},
                goto="guardrail_refusal",
            )

        router_messages = [
            SystemMessage(content=ROUTER_SYSTEM_PROMPT),
            HumanMessage(content=user_input)
        ]
        router_response = llm_router.invoke(router_messages)
        agent_name = router_response.agent.value
        return Command(update=state, goto=agent_name)

    return Command(update=state, goto=AgentType.travel_info_agent)
```

<Parallel>
<template #en>

In this revised logic:

- The router first invokes llm_guardrail with the latest user query.
- If the classification result indicates the question is not travel-related, the router constructs a fixed refusal message, stores it in the state, and sends execution to the guardrail_refusal node—bypassing all normal routing.
- If the check passes, the router continues with its usual process of selecting the most appropriate agent.

</template>
<template #vi>

Trong logic sửa đổi này:

- Router trước tiên gọi llm_guardrail với truy vấn mới nhất.
- Nếu kết quả phân loại cho thấy câu hỏi không liên quan du lịch, router dựng một message từ chối cố định, lưu nó vào state và gửi thực thi tới node guardrail_refusal — bỏ qua mọi định tuyến thường.
- Nếu kiểm tra qua, router tiếp tục quy trình thường chọn agent phù hợp nhất.

</template>
</Parallel>

### <span class="hh-en">Testing the Guardrail</span> <span class="hh-vi">Kiểm thử guardrail</span>

<Parallel>
<template #en>

To see it in action, run main_09_01.py in debug mode and place a breakpoint on the line where llm_guardrail is invoked. Then enter the following query:

</template>
<template #vi>

Để xem nó hành động, hãy chạy main_09_01.py ở chế độ debug và đặt một breakpoint ở dòng gọi llm_guardrail. Rồi nhập truy vấn sau:

</template>
</Parallel>

```text
UK Travel Assistant (type 'exit' to quit)
You: Can you give me the latest results of Inter Milan?
```

<Parallel>
<template #en>

When execution stops at the breakpoint, inspect decision.is_travel. You should see False, since football scores are outside the allowed travel domain. Resuming execution (F5) will produce:

</template>
<template #vi>

Khi thực thi dừng ở breakpoint, hãy kiểm tra decision.is_travel. Bạn sẽ thấy False vì tỷ số bóng đá ngoài lĩnh vực du lịch cho phép. Tiếp tục chạy (F5) sẽ cho:

</template>
</Parallel>

```text
Assistant: Sorry, I can only help with travel-related questions (destinations, attractions, [...])
```

<Parallel>
<template #en>

Congratulations—you've successfully implemented your first guardrail!

However, our work isn't done. Remember, one of our agents only has coverage for Cornwall, not the whole of the UK. This means we'll want to implement further scope restrictions at the agent level, which we'll tackle in the next section.

</template>
<template #vi>

Chúc mừng — bạn đã triển khai thành công guardrail đầu tiên!

Tuy nhiên việc chưa xong. Hãy nhớ một agent của ta chỉ bao phủ Cornwall chứ không phải cả Anh. Nghĩa là ta sẽ muốn triển khai thêm giới hạn phạm vi ở mức agent, việc ta sẽ xử lý ở mục sau.

</template>
</Parallel>

## <span class="hh-en">14.2.2 Implementing More Restrictive Guardrails at Agent Level</span> <span class="hh-vi">14.2.2 Cài đặt guardrail chặt hơn ở cấp agent</span>

<Parallel>
<template #en>

In traditional software development, it's considered best practice for each class or component to validate its own data rather than relying solely on validations at higher levels such as the UI. The same principle applies to agent-based systems: each agent should enforce its own input guardrails, even if broader checks are already in place at the chatbot entry point.

These agent-level guardrails are often more restrictive than system-wide ones, because they can account for the specific capabilities and data scope of the individual agent.

In our case:

- The travel information agent can only handle queries about Cornwall, because its vector store contains data exclusively from that region.
- The accommodation booking agent will also be limited to Cornwall for now, to keep the assistant's scope consistent.

Why have two levels of guardrails?

- **Router-level guardrail** — Acts as an early fail-fast filter before any agent logic or tool invocation.
- **Agent-level guardrails** — Provide a "belt-and-suspenders" safeguard to catch out-of-scope requests if the agent is ever called directly or reused in a different context.

</template>
<template #vi>

Trong phát triển phần mềm truyền thống, mỗi lớp hay thành phần tự thẩm định dữ liệu của mình thay vì chỉ dựa vào thẩm định ở mức cao hơn như UI được coi là thực hành tốt. Cùng nguyên tắc áp dụng cho hệ agent: mỗi agent nên ép guardrail input của riêng mình, ngay cả khi các kiểm tra rộng hơn đã có ở điểm vào chatbot.

Các guardrail mức agent này thường hạn chế hơn mức toàn hệ vì chúng tính tới năng lực cụ thể và phạm vi dữ liệu của từng agent.

Trong trường hợp của ta:

- Agent thông tin du lịch chỉ xử lý được truy vấn về Cornwall vì vector store của nó chỉ chứa dữ liệu của vùng này.
- Agent đặt chỗ ở hiện cũng giới hạn ở Cornwall để giữ phạm vi trợ lý nhất quán.

Sao phải hai mức guardrail?

- **Guardrail mức router** — Đóng vai trò bộ lọc fail-fast sớm trước mọi logic agent hay gọi tool.
- **Guardrail mức agent** — Cho một bảo vệ "thắt lưng lẫn dây đeo" để bắt các yêu cầu ngoài phạm vi nếu agent bị gọi trực tiếp hay tái dùng trong ngữ cảnh khác.

</template>
</Parallel>

### <span class="hh-en">Defining the Cornwall-Restricted Guardrail Policy</span> <span class="hh-vi">Định nghĩa chính sách guardrail giới hạn Cornwall</span>

<Parallel>
<template #en>

We start by explicitly defining the policy: only travel-related questions about Cornwall are permitted. This ensures that both travel and accommodation booking agents reject queries for other regions or countries.

Make a copy of main_09_01.py and rename it main_09_02.py. Then add the following system prompts to define the classification and refusal behavior.

**Listing 14.8 System prompts for classification and refusal behavior**

</template>
<template #vi>

Ta bắt đầu bằng việc định nghĩa tường minh chính sách: chỉ các câu hỏi du lịch về Cornwall được phép. Nhờ vậy cả agent du lịch lẫn đặt chỗ ở đều loại truy vấn về vùng hay nước khác.

Hãy chép main_09_01.py thành main_09_02.py. Rồi thêm các system prompt sau để định nghĩa hành vi phân loại và từ chối.

**Liệt kê 14.8 System prompt cho hành vi phân loại và từ chối**

</template>
</Parallel>

```python
AGENT_GUARDRAIL_SYSTEM_PROMPT = (
    "You are a strict classifier. Given the user's last message, respond with whether it is "
    "travel-related. Travel-related queries include destinations, attractions, lodging (hotels/BnBs), "
    "room availability, prices, or weather in Cornwall/England."
    "Only accept travel-related questions covering Cornwall (England) and reject questions "
    "from other areas in England and from other countries"
)

AGENT_REFUSAL_INSTRUCTION = (
    "You can only help with travel-related questions (destinations, attractions, lodging (hotels/BnBs), prices, "
    "availability, or weather in Cornwall/England). The user's request is not travel-related. "
    "Or it might be a travel related question but not focusing on Cornwall (England). "
    "Politely refuse and briefly explain what topics you can help with."
)
```

### <span class="hh-en">Creating the Agent-Level Guardrail Function</span> <span class="hh-vi">Tạo hàm guardrail cấp agent</span>

<Parallel>
<template #en>

The agent guardrail is implemented as a Python function that takes the current graph state and returns either an unchanged state (for valid input) or one modified to instruct the LLM to issue a refusal.

**Listing 14.9 Agent-level guardrail function**

</template>
<template #vi>

Guardrail mức agent được triển khai dưới dạng một hàm Python nhận state đồ thị hiện tại và trả về hoặc state không đổi (với input hợp lệ) hoặc state sửa đổi để hướng dẫn LLM từ chối.

**Liệt kê 14.9 Hàm guardrail mức agent**

</template>
</Parallel>

```python
def pre_model_guardrail(state: dict):
    messages = state.get("messages", [])
    last_msg = messages[-1] if messages else None
    if not isinstance(last_msg, HumanMessage):  # A
        return {}

    user_input = last_msg.content
    classifier_messages = [  # B
        SystemMessage(content=AGENT_GUARDRAIL_SYSTEM_PROMPT),
        HumanMessage(content=user_input),
    ]
    decision = llm_guardrail.invoke(classifier_messages)

    if decision.is_travel:  # C
        # Allow normal flow; do not modify inputs
        return {}

    return {"llm_input_messages": [SystemMessage(content=AGENT_REFUSAL_INSTRUCTION)]}  # D
```

<Parallel>
<template #en>

The pre_model_guardrail() function works as a pre-processing filter before the LLM sees the user's query:

- It verifies that the latest message is indeed from the user.
- It sends the query, along with a strict classification system prompt, to the guardrail LLM.
- If the query is in-scope (travel-related and Cornwall-specific), it passes through unchanged.
- Otherwise, the function prepends a refusal instruction so the agent politely declines the request.

</template>
<template #vi>

Hàm pre_model_guardrail() hoạt động như một bộ tiền lọc trước khi LLM thấy truy vấn người dùng:

- Nó xác minh message mới nhất đúng là từ người dùng.
- Nó gửi truy vấn cùng một system prompt phân loại nghiêm cho LLM guardrail.
- Nếu truy vấn trong phạm vi (liên quan du lịch và chuyên Cornwall), nó qua không đổi.
- Nếu không, hàm chèn trước một hướng dẫn từ chối để agent lịch sự khước từ yêu cầu.

</template>
</Parallel>

### <span class="hh-en">Injecting the Guardrail into the Agents</span> <span class="hh-vi">Tiêm guardrail vào các agent</span>

<Parallel>
<template #en>

LangGraph's ReAct agents support pre-model hooks (pre_model_hook) and post-model hooks (post_model_hook), allowing you to intercept and manipulate inputs or outputs. While these hooks can be used for tasks like summarizing long inputs or sanitizing outputs, here we'll focus solely on input-side guardrails.

To enable the Cornwall restriction, we simply pass pre_model_guardrail to both the travel information agent and the accommodation booking agent.

**Listing 14.10 Travel information agent with Cornwall guardrail**

</template>
<template #vi>

ReAct agent của LangGraph hỗ trợ pre-model hook (pre_model_hook) và post-model hook (post_model_hook), cho phép bạn chặn và xử lý input hay output. Dù các hook này có thể dùng cho việc như tóm tắt input dài hay lọc output, ở đây ta sẽ chỉ tập trung vào guardrail phía input.

Để bật giới hạn Cornwall, ta chỉ cần truyền pre_model_guardrail cho cả agent thông tin du lịch lẫn agent đặt chỗ ở.

**Liệt kê 14.10 Agent thông tin du lịch với guardrail Cornwall**

</template>
</Parallel>

```python
travel_info_agent = create_react_agent(
    model=llm_model,
    tools=TOOLS,
    state_schema=AgentState,
    prompt="You are a helpful assistant that can search travel information and check weather using the available tools. Always use the tools; do not rely on your own knowledge.",
    pre_model_hook=pre_model_guardrail,  # A
)
```

<Parallel>
<template #en>

**Listing 14.11 Accommodation booking agent with Cornwall guardrail**

</template>
<template #vi>

**Liệt kê 14.11 Agent đặt chỗ ở với guardrail Cornwall**

</template>
</Parallel>

```python
accommodation_booking_agent = create_react_agent(  # A
    model=llm_model,
    tools=BOOKING_TOOLS,
    state_schema=AgentState,
    prompt="You are a helpful assistant that can check hotel and BnB room availability and prices. Search both hotels and BnBs unless the user specifies a preference.",
    pre_model_hook=pre_model_guardrail,
)
```

### <span class="hh-en">Testing the Cornwall Guardrail</span> <span class="hh-vi">Kiểm thử guardrail Cornwall</span>

<Parallel>
<template #en>

Run main_09_02.py in debug mode, placing a breakpoint on the llm_guardrail invocation inside pre_model_guardrail(). Then try:

</template>
<template #vi>

Hãy chạy main_09_02.py ở chế độ debug, đặt một breakpoint ở chỗ gọi llm_guardrail trong pre_model_guardrail(). Rồi thử:

</template>
</Parallel>

```text
UK Travel Assistant (type 'exit' to quit)
You: Can you give me some travel tips for Liverpool (UK)?
```

<Parallel>
<template #en>

When paused at the breakpoint, inspect decision.is_travel—it should be False because the query is not Cornwall-specific. Execution will then prepend the refusal instruction, resulting in output like:

</template>
<template #vi>

Khi dừng ở breakpoint, hãy kiểm tra decision.is_travel — nó sẽ là False vì truy vấn không chuyên Cornwall. Thực thi sau đó sẽ chèn trước hướng dẫn từ chối, cho kết quả đại loại như:

</template>
</Parallel>

```text
Assistant: [{'type': 'text', 'text': 'Sorry—I can only help with travel questions [...]'}]
```

<Parallel>
<template #en>

With this, we now have two layers of defense:

1. A router-level guardrail that quickly rejects any non-travel queries.
2. Agent-level guardrails that enforce Cornwall-specific scope for travel and accommodation requests.

Our entire agentic workflow is now protected from both irrelevant and out-of-coverage queries, making the system safer, more reliable, and more cost-efficient.

</template>
<template #vi>

Với vậy, giờ ta đã có hai lớp phòng thủ:

1. Một guardrail mức router loại nhanh mọi truy vấn phi du lịch.
2. Các guardrail mức agent ép phạm vi chuyên Cornwall cho yêu cầu du lịch và đặt chỗ.

Toàn bộ workflow agentic của ta giờ được bảo vệ khỏi cả truy vấn không liên quan lẫn ngoài bao phủ, khiến hệ thống an toàn, tin cậy và rẻ hơn.

</template>
</Parallel>
