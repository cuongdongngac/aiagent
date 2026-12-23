---
title: "Chapter 5: Agentic Workflows with LangGraph"
description: "Phân biệt workflow agentic với agent, nền tảng LangGraph và chuyển từ chain sang đồ thị."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Triển khai lại bằng LCEL</span><span class=\"nav-en\">Reimplementing with LCEL</span></span>"
  link: "/ch04/lcel-trien-khai"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chuyển đổi sang LangGraph</span><span class=\"nav-en\">Moving to LangGraph</span></span>"
  link: "/ch05/langgraph-chuyen-doi"
---

# <span class="hh-en">Chapter 5: Agentic Workflows with LangGraph</span> <span class="hh-vi">Chương 5: Workflow agentic với LangGraph</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Overview of agentic workflows and agents
- LangGraph fundamentals and state management
- Transition from LangChain chains to an agentic workflow

</template>
<template #vi>

- Tổng quan workflow agentic và agent
- Nền tảng LangGraph và quản lý state
- Chuyển đổi từ chain LangChain sang workflow agentic

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

Large language models are driving a new generation of applications that require more than simple prompt-response exchanges. As applications become more complex, agentic workflows have become essential—a pattern where the LLM orchestrates a structured, multi-step process using predefined components and explicit state management. Unlike fully autonomous agents, agentic workflows follow a predictable sequence of steps and do not dynamically select tools or adapt to context in real time. Instead, they offer reliability, transparency, and modularity by guiding the application through a set flow, using the LLM to make decisions within fixed boundaries.

</template>
<template #vi>

Các mô hình ngôn ngữ lớn đang thúc đẩy một thế hệ ứng dụng mới đòi hỏi hơn cả trao đổi prompt–response đơn giản. Khi ứng dụng ngày càng phức tạp, workflow agentic (agentic workflow) trở nên thiết yếu — một mẫu trong đó LLM điều phối một quy trình nhiều bước có cấu trúc, dùng các thành phần định sẵn và quản lý state tường minh. Khác với agent hoàn toàn tự chủ, workflow agentic tuân theo trình tự bước có thể đoán định, không tự chọn tool hay thích ứng context theo thời gian thực. Thay vào đó, chúng mang lại độ tin cậy, tính minh bạch và tính mô-đun bằng cách dẫn ứng dụng qua một luồng cố định, dùng LLM để ra quyết định trong ranh giới đã định.

</template>
</Parallel>

## <span class="hh-en">5.1 Understanding Agentic Workflows and Agents</span> <span class="hh-vi">5.1 Hiểu workflow agentic và agent</span>

<Parallel>
<template #en>

LLM-powered agent-based systems typically follow one of two core design patterns: agentic workflows and agents. Each pattern shapes how the application operates, as illustrated in <FigRef figs="5.1">Fig. 5.1</FigRef>. Because these terms are often used interchangeably—but have important differences—it's essential to understand exactly what is meant by "agentic workflow" and "agent" before diving deeper.

</template>
<template #vi>

Các hệ thống agent dùng LLM thường theo một trong hai mẫu thiết kế lõi: workflow agentic và agent. Mỗi mẫu định hình cách ứng dụng vận hành, như minh họa trong <FigRef figs="5.1">Hình 5.1</FigRef>. Vì hai thuật ngữ này thường bị dùng thay nhau — dù có khác biệt quan trọng — nên hiểu chính xác "workflow agentic" và "agent" nghĩa là gì trước khi lặn sâu là điều thiết yếu.

</template>
</Parallel>

<figure id="fig-5-1" data-figs="5.1">
  <img src="/figs/ch05/fig-5-1.jpg" alt="Fig. 5.1 Workflows and agents" />
  <figcaption><strong>Fig. 5.1</strong> Workflows and agents: workflows use the LLM to choose the next step from a fixed set of options, such as routing a request to a SQL database or a REST API and synthesizing the answer with the related results. Agents, however, dynamically select and combine tools to achieve their objectives.<br><strong>Hình 5.1</strong> Workflow và agent: workflow dùng LLM để chọn bước tiếp theo từ một tập lựa chọn cố định, như định tuyến yêu cầu tới cơ sở dữ liệu SQL hay REST API rồi tổng hợp đáp án cùng kết quả liên quan. Agent thì tự động chọn và kết hợp các tool để đạt mục tiêu.</figcaption>
</figure>

<Parallel>
<template #en>

Agentic workflows —often called simply workflows —guide an application through a fixed sequence of predetermined steps. The LLM is used to select among predefined options, helping the system complete tasks and manage the overall flow. In contrast, agents use language models for more than just task execution: they reason, make decisions, and dynamically determine the next steps based on available tools and evolving context. Here, a "tool" typically refers to a function that returns or processes data. While both patterns rely on the LLM to drive application behavior, workflows maintain a structured and predictable path, whereas agents can adapt in real time based on new information and shifting goals.

</template>
<template #vi>

Workflow agentic — thường gọi gọn là workflow — dẫn ứng dụng qua một trình tự cố định các bước định sẵn. LLM được dùng để chọn trong các lựa chọn định sẵn, giúp hệ thống hoàn thành tác vụ và quản lý luồng chung. Ngược lại, agent dùng mô hình ngôn ngữ không chỉ để thực thi tác vụ: chúng suy luận, ra quyết định và tự xác định các bước tiếp dựa trên tool khả dụng cùng context đang biến đổi. Ở đây, "tool" (công cụ) thường chỉ một hàm trả về hay xử lý dữ liệu. Dù cả hai mẫu đều dựa vào LLM để dẫn dắt hành vi ứng dụng, workflow giữ một lộ trình có cấu trúc và đoán định được, còn agent có thể thích ứng theo thời gian thực dựa trên thông tin mới và mục tiêu thay đổi.

</template>
</Parallel>

### <span class="hh-en">5.1.1 Workflows</span> <span class="hh-vi">5.1.1 Workflow</span>

<Parallel>
<template #en>

Workflows use the LLM to pick the next step from a limited set of choices. They typically implement patterns such as Controller-Worker or Router, as illustrated in <FigRef figs="5.2">Fig. 5.2</FigRef>.

</template>
<template #vi>

Workflow dùng LLM để chọn bước tiếp từ một tập lựa chọn giới hạn. Chúng thường cài đặt các mẫu như Controller-Worker (Điều phối–Thực thi) hay Router (Bộ định tuyến), như minh họa trong <FigRef figs="5.2">Hình 5.2</FigRef>.

</template>
</Parallel>

<figure id="fig-5-2" data-figs="5.2">
  <img src="/figs/ch05/fig-5-2.jpg" alt="Fig. 5.2 Common workflow patterns" />
  <figcaption><strong>Fig. 5.2</strong> Common Workflows patterns: the Controller-Worker pattern uses the LLM in the controller orchestrates the flow by assigning various tasks to workers following a certain sequence. In the Router pattern, the LLM simply directs the task to the appropriate worker based on the context.<br><strong>Hình 5.2</strong> Các mẫu workflow phổ biến: mẫu Controller-Worker dùng LLM trong controller để điều phối luồng bằng cách giao các tác vụ cho worker theo một trình tự nhất định. Trong mẫu Router, LLM chỉ việc dẫn tác vụ tới worker phù hợp dựa trên context.</figcaption>
</figure>

<Parallel>
<template #en>

In the Controller-Worker pattern, the controller spawns tasks for workers following a certain sequence. In the Router pattern, the LLM simply directs the task to the proper processor (or worker).

</template>
<template #vi>

Trong mẫu Controller-Worker, controller sinh tác vụ cho các worker theo một trình tự nhất định. Trong mẫu Router, LLM chỉ việc dẫn tác vụ tới bộ xử lý (hay worker) đúng.

</template>
</Parallel>

### <span class="hh-en">5.1.2 Agents</span> <span class="hh-vi">5.1.2 Agent</span>

<Parallel>
<template #en>

LLM agents use language models to perceive data, reason about it, decide on actions, and achieve goals. Advanced agents learn from feedback, retain memory of past interactions, and build dynamic workflows with branching logic. Unlike fixed prompt-response systems, agents generate new flows based on real-time data and available tools.

</template>
<template #vi>

LLM agent dùng mô hình ngôn ngữ để cảm nhận dữ liệu, suy luận về nó, quyết định hành động và đạt mục tiêu. Agent nâng cao học từ phản hồi, giữ bộ nhớ về các tương tác trước và dựng workflow động với logic rẽ nhánh. Khác với hệ thống prompt–response cố định, agent sinh luồng mới dựa trên dữ liệu thời gian thực và tool khả dụng.

</template>
</Parallel>

### <span class="hh-en">5.1.3 When to Use Agent-Based Architectures</span> <span class="hh-vi">5.1.3 Khi nào dùng kiến trúc dựa trên agent</span>

<Parallel>
<template #en>

The concepts of LLM-based workflows and agents are closely related and often overlap, with no sharp dividing line between them. In this chapter, our focus is on agentic workflows; we'll explore agents in greater depth later in the book. Both approaches are most valuable when your application needs to break complex tasks into smaller steps, make decisions based on previous results, access external tools or data, or maintain context throughout extended interactions. It's best to adopt agentic workflows or agents when your use case genuinely benefits from explicit state management and dynamic control —balancing the added power against the increased complexity.

</template>
<template #vi>

Khái niệm workflow và agent dùng LLM liên quan chặt chẽ và thường chồng lấn, không có ranh giới sắc nét giữa chúng. Trong chương này, ta tập trung vào workflow agentic; ta sẽ khám phá agent sâu hơn ở phần sau của sách. Cả hai cách đều giá trị nhất khi ứng dụng của bạn cần tách tác vụ phức tạp thành bước nhỏ hơn, ra quyết định dựa trên kết quả trước, truy cập tool hay dữ liệu ngoài, hoặc duy trì context xuyên suốt các tương tác dài. Tốt nhất hãy dùng workflow agentic hay agent khi use case của bạn thật sự hưởng lợi từ quản lý state tường minh và điều khiển động — cân bằng sức mạnh tăng thêm với độ phức tạp tăng theo.

</template>
</Parallel>

<CalloutBox type="note" badge="TIP · Mẹo">

<Parallel compact>
<template #en>

I highly recommend Anthropic's article "Building Effective AI Agents" for a deeper understanding of workflows, agents, and when to use them. You can read it here: https://www.anthropic.com/engineering/building-effective-agents

</template>
<template #vi>

Tôi đặc biệt khuyên bài viết "Building Effective AI Agents" (Xây dựng AI Agent hiệu quả) của Anthropic để hiểu sâu hơn về workflow, agent và khi nào dùng chúng. Bạn có thể đọc tại: https://www.anthropic.com/engineering/building-effective-agents

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">5.1.4 Agent Development Frameworks</span> <span class="hh-vi">5.1.4 Framework phát triển agent</span>

<Parallel>
<template #en>

A variety of frameworks are available for building agent-based systems, each with its own focus and trade-offs. LangGraph is designed for stateful, persistent agentic workflows using graph-based execution, making it powerful for complex applications—though it may require more technical expertise. AutoGPT emphasizes fully autonomous, goal-driven agents with minimal supervision, but can face challenges with task consistency. LlamaIndex stands out in knowledge retrieval, though its scope is narrower than broader agent frameworks. Microsoft Autogen supports highly customizable multi-agent conversations, but comes with a steeper learning curve. n8n provides a visual interface and extensive integrations, making it accessible to non-developers, though advanced reasoning may require additional components. Microsoft Semantic Kernel prioritizes memory and planning and integrates well with Azure services. CrewAI enables collaborative, multi-agent systems for specialized teams, but is a newer tool with a smaller community.

</template>
<template #vi>

Có nhiều framework để xây hệ thống agent, mỗi cái có trọng tâm và đánh đổi riêng. LangGraph được thiết kế cho workflow agentic có trạng thái, bền bỉ, dùng thực thi dạng đồ thị — mạnh mẽ cho ứng dụng phức tạp, dù có thể đòi hỏi chuyên môn kỹ thuật cao hơn. AutoGPT nhấn mạnh agent hoàn toàn tự chủ, bám mục tiêu với giám sát tối thiểu, nhưng có thể chật vật với tính nhất quán tác vụ. LlamaIndex nổi bật về truy hồi tri thức, dù phạm vi hẹp hơn các framework agent rộng. Microsoft Autogen hỗ trợ hội thoại đa agent tùy biến cao, nhưng kèm đường cong học tập dốc hơn. n8n có giao diện trực quan và tích hợp phong phú, dễ tiếp cận với người không chuyên, dù suy luận nâng cao có thể cần thêm thành phần. Microsoft Semantic Kernel ưu tiên bộ nhớ và lập kế hoạch, tích hợp tốt với dịch vụ Azure. CrewAI cho phép hệ đa agent cộng tác theo nhóm chuyên biệt, nhưng là công cụ mới hơn với cộng đồng nhỏ hơn.

</template>
</Parallel>

## <span class="hh-en">5.2 LangGraph Basics</span> <span class="hh-vi">5.2 Cơ bản về LangGraph</span>

<Parallel>
<template #en>

LangGraph builds on LangChain to manage more complex agentic workflows with branching paths, stateful processing, and clear transitions between steps. It's a framework for building stateful, multi-step AI applications using a graph-based structure. In LangGraph, nodes represent individual tasks, such as generating text, calling an API, or analyzing data. Edges define the paths that connect these tasks. The state is information that moves between nodes and updates at each step.

This setup is better than traditional chains when you need to make decisions, manage state, or handle complex agentic workflows.

</template>
<template #vi>

LangGraph xây trên LangChain để quản lý các workflow agentic phức tạp hơn với đường rẽ nhánh, xử lý có trạng thái và chuyển tiếp rõ ràng giữa các bước. Đó là framework xây ứng dụng AI có trạng thái, nhiều bước bằng cấu trúc dạng đồ thị. Trong LangGraph, node (nút) thể hiện từng tác vụ riêng như sinh text, gọi API hay phân tích dữ liệu. Edge (cạnh) định nghĩa các đường nối các tác vụ. State là thông tin di chuyển giữa các node và cập nhật ở mỗi bước.

Thiết lập này tốt hơn chain truyền thống khi bạn cần ra quyết định, quản lý state hay xử lý workflow agentic phức tạp.

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

LangGraph isn't a replacement for LangChain but an extension. Think of LangChain as providing the building blocks and LangGraph as offering a blueprint to connect those parts into a complex system. LangChain gives you components like LLMs, embeddings, and retrievers, while LangGraph helps you organize those components into a structured, stateful workflow.

</template>
<template #vi>

LangGraph không thay thế LangChain mà là phần mở rộng. Hãy coi LangChain như nơi cung cấp các khối dựng, còn LangGraph là bản thiết kế nối các mảnh ấy thành hệ thống phức tạp. LangChain cho bạn các thành phần như LLM, embedding và retriever, còn LangGraph giúp bạn tổ chức chúng thành workflow có cấu trúc, có trạng thái.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

To use LangGraph effectively, it's important to understand a few key concepts—like the core components of a graph (nodes and edges), how state flows through the graph, and how conditional edges control its behavior. These are the building blocks you'll explore in the next section.

</template>
<template #vi>

Để dùng LangGraph hiệu quả, điều quan trọng là hiểu vài khái niệm chính — như các thành phần lõi của đồ thị (node và edge), state chảy qua đồ thị ra sao, và edge có điều kiện (conditional edge) điều khiển hành vi của nó thế nào. Đó là những khối dựng bạn sẽ khám phá ở mục tiếp theo.

</template>
</Parallel>

## <span class="hh-en">5.3 Moving from LangChain Chains to LangGraph</span> <span class="hh-vi">5.3 Từ chain LangChain sang LangGraph</span>

<Parallel>
<template #en>

LangChain's simple, linear chains work for straightforward tasks but have limits when your applications get more complex. A typical LangChain setup often looks like this:

```python
chain = (
    prompt_template
    | llm
    | output_parser
)
```

This setup struggles when tasks need to split into different paths, when you need to repeat steps based on new information, or when you want to manage state across multiple steps. It also falls short when multiple processes need to happen in parallel.

LangGraph solves these problems by offering better state management, conditional branching, and support for cyclical workflows. With explicit state management, you can define and track data consistently across the workflow, which is essential for memory and reasoning. Conditional branching allows agents to take different paths based on previous results, making decision-making smoother. Cyclical workflows let agents repeat tasks until they meet specific conditions, which helps refine results.

LangGraph also makes it easier to understand and debug complex workflows. Its graph-based structure offers a clearer view of how data flows through the system, which helps when you need to trace or fix problems.

This graph-based approach works well for a range of use cases, such as multi-step reasoning, task planning, managing context in long conversations, coordinating research tasks, and automating business processes. As your applications get more complex, the benefits of using LangGraph's agent-based architecture become clearer. It gives you the control and flexibility needed to build smart, multi-step systems that can adapt and make decisions on their own.

</template>
<template #vi>

Các chain tuyến tính đơn giản của LangChain hợp với tác vụ thẳng tuột nhưng có giới hạn khi ứng dụng của bạn phức tạp hơn. Một thiết lập LangChain điển hình thường trông thế này:

```python
chain = (
    prompt_template
    | llm
    | output_parser
)
```

Thiết lập này chật vật khi tác vụ cần tách thành đường khác nhau, khi bạn cần lặp lại bước dựa trên thông tin mới, hay khi bạn muốn quản lý state xuyên suốt nhiều bước. Nó cũng đuối khi nhiều quy trình cần chạy song song.

LangGraph giải quyết các vấn đề này bằng quản lý state tốt hơn, rẽ nhánh có điều kiện và hỗ trợ workflow vòng lặp (cyclical workflow). Với quản lý state tường minh, bạn có thể định nghĩa và theo dõi dữ liệu nhất quán xuyên suốt workflow — điều thiết yếu cho bộ nhớ và suy luận. Rẽ nhánh có điều kiện cho phép agent đi đường khác nhau dựa trên kết quả trước, giúp ra quyết định mượt hơn. Workflow vòng lặp cho phép agent lặp lại tác vụ tới khi đạt điều kiện cụ thể, giúp mài giũa kết quả.

LangGraph cũng giúp hiểu và gỡ lỗi workflow phức tạp dễ hơn. Cấu trúc dạng đồ thị cho cái nhìn rõ hơn về cách dữ liệu chảy qua hệ thống, rất hữu ích khi bạn cần truy vết hay sửa lỗi.

Cách tiếp cận dạng đồ thị này hợp với loạt use case như suy luận nhiều bước, lập kế hoạch tác vụ, quản lý context trong hội thoại dài, điều phối tác vụ nghiên cứu và tự động hóa quy trình kinh doanh. Khi ứng dụng của bạn phức tạp hơn, lợi ích của kiến trúc agent dùng LangGraph càng rõ. Nó cho bạn khả năng kiểm soát và linh hoạt cần thiết để xây các hệ thống thông minh, nhiều bước, có thể tự thích ứng và ra quyết định.

</template>
</Parallel>
