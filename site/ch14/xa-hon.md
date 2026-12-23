---
title: "14.3 Beyond this chapter"
description: "Bộ nhớ dài hạn, HITL, guardrail sau mô hình, đánh giá và triển khai."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Guardrails</span><span class=\"nav-en\">Guardrails</span></span>"
  link: "/ch14/guardrails"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Trải nghiệm LangChain</span><span class=\"nav-en\">Trying out LangChain</span></span>"
  link: "/ch15/trai-nghiem-langchain"
---

# <span class="hh-en">14.3 Beyond this chapter</span> <span class="hh-vi">14.3 Xa hơn chương này</span>

<Parallel>
<template #en>

By this point, you've seen how to equip AI agents with memory and guardrails—two of the most critical building blocks for making them production-ready. But depending on your application's domain, scale, and compliance requirements, there are additional considerations you may need to address before deploying to real users.

Some of these areas have been mentioned in passing throughout the book but not explored in depth, either because they are highly domain-specific or because they deserve their own dedicated treatment. Below are a few directions worth exploring further.

</template>
<template #vi>

Tới đây, bạn đã thấy cách trang bị cho AI agent bộ nhớ và guardrail — hai khối xây cốt yếu nhất để đưa chúng lên production. Nhưng tùy lĩnh vực, quy mô và yêu cầu tuân thủ của ứng dụng, còn các lưu ý khác bạn có thể cần xử lý trước khi triển khai tới người dùng thật.

Vài mảng trong đó đã được nhắc qua trong sách nhưng chưa khám phá sâu, hoặc vì rất đặc thù lĩnh vực, hoặc vì xứng đáng được bàn riêng. Dưới đây là vài hướng đáng khám phá thêm.

</template>
</Parallel>

## <span class="hh-en">14.3.1 Long-term user and application memory</span> <span class="hh-vi">14.3.1 Bộ nhớ dài hạn cho người dùng và ứng dụng</span>

<Parallel>
<template #en>

In this chapter, we focused on short- to medium-term memory—keeping track of relevant state within a single conversation or across a limited session history.

However, production agents often benefit from persistent, long-term memory that stores user preferences, past interactions, and contextual information across weeks, months, or even years. This might involve:

- Dedicated vector stores for each user.
- Periodic summarization and pruning to keep memory manageable.
- Privacy and compliance controls for personally identifiable information (PII).
- Long-term memory can dramatically improve personalization, but it also brings engineering, scaling, and regulatory challenges you'll need to plan for.

Table 14.1 summarizes the various types of memory your AI agent-based system might need to accommodate user needs.

**Table 14.1 Type of memory in AI agents**

| Memory type | Scope | Persistence | Example (Travel Assistant) | Challenges |
|---|---|---|---|---|
| Short-term | Single user session | Until session ends | Remembering "same town" in a weather follow-up within one conversation | Limited continuity; lost when session closes |
| Long-term (user) | Across multiple sessions for one user | Weeks, months, or years | Remembering a user's preferred Cornwall destinations or accommodation types | Privacy compliance |
| Long-term (application) | Across all users and sessions | Ongoing | Storing general travel updates (e.g., Cornwall event calendar, seasonal attraction info schedules) | Keeping data fresh; avoiding outdated or incorrect info |

</template>
<template #vi>

Trong chương này, ta tập trung vào bộ nhớ ngắn tới trung hạn — theo dõi state liên quan trong một hội thoại hay qua một lịch sử phiên giới hạn.

Tuy nhiên, agent production thường hưởng lợi từ bộ nhớ dài hạn, bền vững để lưu sở thích người dùng, tương tác trước và thông tin ngữ cảnh qua nhiều tuần, tháng, thậm chí năm. Việc này có thể gồm:

- Vector store riêng cho mỗi người dùng.
- Tóm tắt và tỉa định kỳ để giữ bộ nhớ gọn.
- Kiểm soát riêng tư và tuân thủ cho thông tin định danh cá nhân (PII).
- Bộ nhớ dài hạn có thể cải thiện ấn tượng cá nhân hóa, nhưng cũng mang các thách thức kỹ thuật, mở rộng và pháp lý bạn cần lên kế hoạch.

Bảng 14.1 tóm tắt các loại bộ nhớ mà hệ agent AI của bạn có thể cần để đáp ứng nhu cầu người dùng.

**Bảng 14.1 Các loại bộ nhớ trong AI agent**

| Loại bộ nhớ | Phạm vi | Bền vững | Ví dụ (trợ lý du lịch) | Thách thức |
|---|---|---|---|---|
| Ngắn hạn | Một phiên người dùng | Tới khi phiên kết thúc | Nhớ "same town" trong câu hỏi thời tiết tiếp theo của một hội thoại | Liên tục hạn chế; mất khi phiên đóng |
| Dài hạn (người dùng) | Qua nhiều phiên của một người dùng | Nhiều tuần, tháng hay năm | Nhớ các điểm đến Cornwall hay loại chỗ ở ưa thích của người dùng | Tuân thủ riêng tư |
| Dài hạn (ứng dụng) | Qua mọi người dùng và phiên | Liên tục | Lưu cập nhật du lịch chung (ví dụ lịch sự kiện Cornwall, lịch info điểm đến theo mùa) | Giữ dữ liệu mới; tránh info cũ hay sai |

</template>
</Parallel>

## <span class="hh-en">14.3.2 Human-in-the-loop (HITL)</span> <span class="hh-vi">14.3.2 Con người trong vòng lặp (HITL)</span>

<Parallel>
<template #en>

Even a well-designed travel information assistant will encounter situations where automated handling is not enough—cases where the query is ambiguous, the available data is incomplete, or a decision could have a significant real-world impact. A human-in-the-loop approach allows such requests to be escalated to a human travel expert for review before a response is sent.

For our Cornwall-focused travel assistant, common HITL scenarios could include:

- Requests for personalized itineraries involving unusual combinations of activities where safety, feasibility, or timing is uncertain.
- Queries about real-time disruptions—such as severe weather, transport strikes, or event cancellations—where up-to-date human judgment is needed.
- Special accommodation or accessibility requests that require confirming details with local providers.

In early production deployments, HITL is especially valuable: it helps ensure accuracy, prevents reputational damage, and provides real-world feedback to refine the assistant's automated policies. Over time, insights from human reviews can be incorporated into improved guardrails, better prompts, or expanded knowledge bases—reducing the number of cases that need escalation.

</template>
<template #vi>

Ngay cả một trợ lý thông tin du lịch thiết kế tốt cũng sẽ gặp các tình huống mà xử lý tự động không đủ — các ca truy vấn mơ hồ, dữ liệu có hạn thiếu, hay một quyết định có thể tác động thực tế đáng kể. Cách human-in-the-loop cho phép leo thang các yêu cầu này tới một chuyên gia du lịch người để duyệt trước khi gửi câu trả lời.

Với trợ lý du lịch chuyên Cornwall, các kịch bản HITL phổ biến có thể gồm:

- Yêu cầu lịch trình cá nhân hóa với các kết hợp hoạt động lạ mà tính an toàn, khả thi hay thời gian chưa chắc.
- Truy vấn về gián đoạn thời gian thực — như thời tiết xấu, đình công giao thông hay hủy sự kiện — nơi cần phán đoán người cập nhật.
- Yêu cầu chỗ ở hay tiếp cận đặc biệt cần xác nhận chi tiết với nhà cung cấp địa phương.

Trong các triển khai production đầu, HITL đặc biệt quý: nó giúp bảo đảm chính xác, ngăn tổn hại danh tiếng và cho phản hồi thực tế để mài chính sách tự động của trợ lý. Dần dần, các insight từ duyệt người có thể đưa vào guardrail tốt hơn, prompt hay hơn hay cơ sở tri thức rộng hơn — giảm số ca cần leo thang.

</template>
</Parallel>

## <span class="hh-en">14.3.3 Post-model guardrails</span> <span class="hh-vi">14.3.3 Guardrail sau mô hình</span>

<Parallel>
<template #en>

In this chapter, we focused on guardrails that run before invoking the LLM—screening queries for relevance and redirecting out-of-scope requests. In a production travel information assistant, you may also want post-model guardrails that inspect the model's output before it is shown to the user or sent to a downstream service (such as a booking API).

For our Cornwall-focused assistant, post-model guardrails could include:

- Filtering outdated or incorrect details—for example, removing references to attractions that have permanently closed or events that have already passed.
- Redacting sensitive information—such as private contact numbers for small BnBs that should only be shared after confirmed bookings.
- Enforcing brand tone and style—ensuring that all travel advice is given in a warm, welcoming, and concise manner consistent with the assistant's persona.
- Verifying structured output—making sure any booking recommendations, price quotes, or itineraries follow the correct format expected by other systems.

Post-model guardrails act as a final safety net, catching cases where the LLM's answer might look reasonable but contains factual errors, tone mismatches, or details that are inappropriate for immediate user delivery.

</template>
<template #vi>

Trong chương này, ta tập trung vào guardrail chạy trước khi gọi LLM — rà truy vấn về liên quan và chuyển hướng các yêu cầu ngoài phạm vi. Trong một trợ lý thông tin du lịch production, bạn cũng có thể muốn guardrail sau mô hình (post-model) để kiểm tra output của mô hình trước khi hiện cho người dùng hay gửi cho dịch vụ xuôi (như API đặt phòng).

Với trợ lý chuyên Cornwall, guardrail sau mô hình có thể gồm:

- Lọc chi tiết cũ hay sai — ví dụ bỏ các nhắc tới điểm đến đã đóng vĩnh viễn hay sự kiện đã qua.
- Che thông tin nhạy cảm — như số liên hệ riêng của các B&B nhỏ chỉ nên chia sẻ sau khi đặt phòng xác nhận.
- Ép giọng và phong cách thương hiệu — bảo đảm mọi lời khuyên du lịch đều ấm áp, chào đón và súc tích, nhất quán với persona trợ lý.
- Thẩm định output có cấu trúc — chắc chắn mọi gợi ý đặt phòng, báo giá hay lịch trình theo đúng định dạng các hệ khác mong đợi.

Guardrail sau mô hình đóng vai trò lưới an toàn cuối, bắt các ca đáp án LLM trông hợp lý nhưng chứa lỗi thực tế, lệch giọng hay chi tiết chưa phù hợp để đưa ngay cho người dùng.

</template>
</Parallel>

## <span class="hh-en">14.3.4 Evaluation of AI agents and applications</span> <span class="hh-vi">14.3.4 Đánh giá AI agent và ứng dụng</span>

<Parallel>
<template #en>

One of the most overlooked—but absolutely essential—steps in preparing an agent for production is systematic evaluation. This is a broad and evolving discipline, complex enough to deserve an entire book of its own, but it is critical for ensuring that your travel assistant remains accurate, safe, and efficient once deployed.

For our Cornwall-focused travel information assistant, evaluation might include:

- **Functional testing** – Verifying that the assistant provides correct, relevant, and complete answers across a wide set of test queries, such as "Best family-friendly beaches in Cornwall" or "Current weather forecast for St Ives." This ensures it stays within scope and retrieves accurate, up-to-date information.
- **Behavioral testing** – Confirming that the assistant follows policy and safety rules, avoids giving irrelevant or unsafe travel advice, and maintains a consistent, friendly tone suitable for tourism and customer service.
- **Performance testing** – Measuring latency and API costs under realistic user loads, such as peak summer tourist season when requests might surge.
- **Regression testing** – Ensuring the assistant's reliability is not compromised when prompts are refined, tools are updated, or the underlying LLM is replaced.

While this book does not cover evaluation frameworks and methodologies in detail, you should treat evaluation as a core part of your pre-production checklist and as an ongoing process after launch. Continuous evaluation helps you catch issues before users do, adapt to changes in local events or services, and maintain the trustworthiness of your travel assistant over time.

Equipping your agents with memory and guardrails is an important milestone, but it's only part of the journey. True production readiness requires a holistic approach that includes safety, compliance, reliability, and continuous evaluation. The good news is that the foundations you've built in this chapter will make it much easier to layer in these additional capabilities as your applications grow in scope and complexity.

</template>
<template #vi>

Một trong các bước hay bị bỏ qua nhất — nhưng tuyệt đối thiết yếu — khi chuẩn bị agent lên production là đánh giá có hệ thống. Đây là một ngành rộng và đang tiến hóa, phức tạp tới mức xứng đáng cả một cuốn sách riêng, nhưng nó cốt yếu để bảo đảm trợ lý du lịch vẫn chính xác, an toàn và hiệu quả khi đã triển khai.

Với trợ lý thông tin du lịch chuyên Cornwall, đánh giá có thể gồm:

- **Kiểm thử chức năng (Functional testing)** – Xác minh trợ lý cho đáp án đúng, liên quan và đầy đủ qua một tập rộng truy vấn kiểm thử như "Best family-friendly beaches in Cornwall" hay "Current weather forecast for St Ives." Nhờ vậy nó ở trong phạm vi và lấy thông tin chính xác, cập nhật.
- **Kiểm thử hành vi (Behavioral testing)** – Xác nhận trợ lý theo chính sách và luật an toàn, tránh đưa lời khuyên du lịch không liên quan hay không an toàn, và giữ giọng nhất quán, thân thiện hợp với du lịch và chăm sóc khách hàng.
- **Kiểm thử hiệu năng (Performance testing)** – Đo độ trễ và chi phí API dưới tải người dùng thực tế như mùa du lịch hè cao điểm khi yêu cầu có thể tăng vọt.
- **Kiểm thử hồi quy (Regression testing)** – Bảo đảm độ tin cậy của trợ lý không suy khi prompt được mài, tool cập nhật hay LLM nền bị thay.

Dù sách này không bàn chi tiết các framework và phương pháp đánh giá, bạn nên coi đánh giá là phần cốt lõi của checklist tiền production và là một quy trình liên tục sau khi ra mắt. Đánh giá liên tục giúp bạn bắt vấn đề trước người dùng, thích ứng với thay đổi sự kiện hay dịch vụ địa phương, và giữ độ đáng tin của trợ lý du lịch theo thời gian.

Trang bị cho agent bộ nhớ và guardrail là một mốc quan trọng, nhưng mới là một phần hành trình. Sẵn sàng production thực sự đòi cách tiếp cận toàn diện gồm an toàn, tuân thủ, tin cậy và đánh giá liên tục. Tin tốt là nền bạn đã xây trong chương này sẽ giúp chồng thêm các năng lực này dễ hơn nhiều khi ứng dụng lớn dần về phạm vi và phức tạp.

</template>
</Parallel>

## <span class="hh-en">14.3.5 Deployment on LangGraph Platform and Open Agent Platform (OAP)</span> <span class="hh-vi">14.3.5 Triển khai trên LangGraph Platform và Open Agent Platform (OAP)</span>

<Parallel>
<template #en>

The final step in preparing agents for production is deployment. How you deploy depends heavily on your organization's infrastructure strategy—whether applications run on-premises or in the cloud, and on IT policies around privacy, security, and compliance. It also reflects organizational choices: some teams favor local DevOps and SRE-driven deployments, while others rely on SaaS-based hosting for simplicity and scalability.

Once you've developed your LangGraph-based multi-agent system, a natural path is to deploy it on the LangGraph Platform. This is LangChain's fully managed hosting solution for agentic applications. It provides built-in features such as horizontal scalability, persistent state management, and end-to-end monitoring through the familiar LangSmith dashboard. The platform abstracts away much of the operational overhead, letting you move from prototype to production with minimal friction while still retaining observability and fine-grained debugging tools.

Another powerful option is to integrate your agents into the Agent Open Platform (OAP). OAP is a flexible runtime and orchestration layer for AI agents that comes with a set of prebuilt agent patterns—including the multi-tool agent and the supervisor agent. These can be customized and extended to fit enterprise use cases, whether by plugging into MCP servers, local vector stores, or other enterprise data sources. OAP is designed to act as a bridge between bespoke LangGraph agents and a broader ecosystem of composable, interoperable agents, making it especially valuable for organizations planning to run multiple agents in coordination.

Both LangGraph Platform and OAP are available as fully managed SaaS offerings, but can also be deployed into a client's own cloud environment for teams that need to maintain tighter control over data residency and compliance. This dual deployment model means you can start quickly with managed hosting and later migrate to a private setup if regulatory or operational needs demand it.

Together, these deployment paths provide a smooth continuum—from development on your laptop, to scalable production hosting, to enterprise-wide agent orchestration—allowing you to choose the right trade-off between control, convenience, and operational complexity.

</template>
<template #vi>

Bước cuối để chuẩn bị agent lên production là triển khai. Triển khai ra sao phụ thuộc nhiều vào chiến lược hạ tầng của tổ chức — ứng dụng chạy on-premises hay cloud — và vào chính sách IT về riêng tư, bảo mật và tuân thủ. Nó cũng phản ánh lựa chọn tổ chức: vài team chuộng triển khai DevOps cục bộ dẫn bởi SRE, trong khi số khác dựa vào hosting SaaS cho đơn giản và mở rộng.

Khi bạn đã phát triển hệ đa agent dựa trên LangGraph, một đường tự nhiên là triển khai nó trên LangGraph Platform. Đây là giải pháp hosting quản trị toàn phần của LangChain cho ứng dụng agentic. Nó có sẵn các tính năng như mở rộng ngang, quản lý state bền và giám sát đầu-cuối qua dashboard LangSmith quen thuộc. Nền tảng trừu tượng hóa phần lớn gánh vận hành, giúp bạn đi từ prototype tới production với ít ma sát mà vẫn giữ khả năng quan sát và tool gỡ lỗi mịn.

Một lựa chọn mạnh khác là tích hợp agent vào Agent Open Platform (OAP). OAP là một lớp runtime và điều phối linh hoạt cho AI agent, kèm một tập mẫu agent dựng sẵn — gồm multi-tool agent và supervisor agent. Các mẫu này có thể tùy chỉnh và mở rộng cho use case doanh nghiệp, dù bằng cách cắm vào MCP server, vector store cục bộ hay nguồn dữ liệu doanh nghiệp khác. OAP thiết kế làm cầu nối giữa các agent LangGraph đặt riêng với một hệ sinh thái rộng hơn gồm các agent ghép được, tương tác được, nên đặc biệt giá trị với các tổ chức định chạy nhiều agent phối hợp.

Cả LangGraph Platform lẫn OAP đều có dạng SaaS quản trị toàn phần, nhưng cũng có thể triển khai vào cloud riêng của khách cho các team cần kiểm soát chặt nơi lưu dữ liệu và tuân thủ. Mô hình triển khai kép này nghĩa là bạn có thể khởi động nhanh với hosting quản trị rồi sau chuyển sang setup riêng nếu nhu cầu pháp lý hay vận hành đòi hỏi.

Cùng nhau, các đường triển khai này cho một dải liên tục mượt — từ phát triển trên laptop, tới hosting production mở rộng, tới điều phối agent toàn doanh nghiệp — cho phép bạn chọn đánh đổi đúng giữa kiểm soát, tiện lợi và phức tạp vận hành.

</template>
</Parallel>

## <span class="hh-en">14.4 Summary</span> <span class="hh-vi">14.4 Tổng kết</span>

<Parallel compact>
<template #en>

- Memory enables natural conversation — Short-term conversational memory preserves context across turns, allowing the assistant to handle follow-up questions without repeating information.
- Checkpoints store full execution state — LangGraph saves snapshots after each node, enabling both conversation continuity and recovery from failures.
- Guardrails maintain scope and safety — They filter or redirect requests that fall outside the assistant's domain or policy guidelines.
- Multiple guardrail layers are valuable — Use router-level checks for fast rejection and agent-level checks for specific data or domain constraints.
- Post-model guardrails act as a final safety net — They verify output correctness, tone, and format before the user sees it or a downstream system processes it.
- Human-in-the-loop improves reliability — Escalating certain cases to human review can prevent costly mistakes and provide training data for future automation.
- Evaluation is ongoing, not one-off — Regular functional, behavioral, performance, and regression testing ensures the assistant remains trustworthy over time.
- Production readiness is holistic — Combining memory, guardrails, human review, and evaluation sets the foundation for safe, effective, and scalable AI agents.

</template>
<template #vi>

- Bộ nhớ cho hội thoại tự nhiên — Bộ nhớ hội thoại ngắn hạn giữ context qua các lượt, cho phép trợ lý xử lý câu hỏi tiếp theo mà không lặp thông tin.
- Checkpoint lưu toàn bộ state thực thi — LangGraph lưu snapshot sau mỗi node, cho phép cả liên tục hội thoại lẫn phục hồi sau lỗi.
- Guardrail giữ phạm vi và an toàn — Chúng lọc hay chuyển hướng các yêu cầu ngoài lĩnh vực hay hướng dẫn chính sách của trợ lý.
- Nhiều lớp guardrail rất giá trị — Dùng kiểm tra mức router để loại nhanh và kiểm tra mức agent cho các ràng buộc dữ liệu hay lĩnh vực cụ thể.
- Guardrail sau mô hình là lưới an toàn cuối — Chúng thẩm định đúng đắn, giọng và định dạng output trước khi người dùng thấy hay hệ xuôi xử lý.
- Human-in-the-loop tăng độ tin cậy — Leo thang vài ca cho người duyệt có thể ngăn lỗi đắt và cho dữ liệu huấn luyện để tự động hóa sau.
- Đánh giá là liên tục, không một lần — Kiểm thử chức năng, hành vi, hiệu năng và hồi quy thường xuyên bảo đảm trợ lý đáng tin theo thời gian.
- Sẵn sàng production là toàn diện — Kết hợp bộ nhớ, guardrail, duyệt người và đánh giá đặt nền cho AI agent an toàn, hiệu quả và mở rộng được.

</template>
</Parallel>
