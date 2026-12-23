---
title: "Chapter 13: Building and Consuming MCP Servers"
description: "Giao thức MCP, xây weather MCP server và thử bằng Inspector."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Supervisor</span><span class=\"nav-en\">Supervisor Pattern</span></span>"
  link: "/ch12/supervisor"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bộ nhớ</span><span class=\"nav-en\">Memory</span></span>"
  link: "/ch14/bo-nho"
---

# <span class="hh-en">Chapter 13: Building and Consuming MCP Servers</span> <span class="hh-vi">Chương 13: Xây dựng và dùng MCP server</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- The purpose and architecture behind the Model Context Protocol (MCP)
- Building and exposing your own MCP server, with a practical weather tool example
- Testing and consuming MCP servers and related tools in applications
- Integrating remote MCP tools into agents alongside local tools

</template>
<template #vi>

- Mục đích và kiến trúc của Model Context Protocol (MCP)
- Xây và phơi MCP server của riêng bạn, với ví dụ tool thời tiết thực tế
- Kiểm thử và dùng MCP server cùng các tool liên quan trong ứng dụng
- Tích hợp tool MCP từ xa vào agent cùng các tool cục bộ

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

Building AI agents that can effectively access and use external context is a central challenge for application developers. Previously, integrating context from different sources meant wrapping each one as a tool, following specific protocols—a time-consuming and repetitive process repeated by countless teams. Imagine if, instead, data and service providers could expose their resources as ready-made tools, instantly available for any agent or application. This is the promise of the Model Context Protocol (MCP), introduced by Anthropic.

MCP defines a standardized way for services to expose "tools" through MCP servers. Agents, or "MCP hosts," connect to these servers via MCP clients, discovering and using remote tools as easily as local ones. This approach moves much of the integration work to where it belongs—at the source—allowing developers to focus on building more capable agents rather than reinventing the same plumbing. Once the connection is set up, tools from MCP servers work seamlessly with existing agent architectures.

Since its release in late 2024, MCP has rapidly become a de-facto standard. Major LLM providers like OpenAI and Google have adopted MCP in their APIs and SDKs, while a growing number of companies and communities are making services available as MCP servers. Today, thousands of tools are listed on public MCP server portals, ready to be integrated into new or existing projects with minimal effort.

In this chapter, you'll get hands-on experience with MCP. We'll introduce the core protocol and architecture, highlight the growing ecosystem, and show you where to find both official and community MCP servers. Then, you'll learn to build your own MCP server—starting with a practical weather data example using AccuWeather—test it, and integrate it into an agent application. You'll also see how to combine remote MCP tools with local logic, configure clients, and follow best practices for robust integration.

As the MCP ecosystem grows, understanding how to build and consume MCP servers is becoming essential for developers and service providers alike. Let's dive in and explore how MCP is shaping modern, context-rich AI applications.

</template>
<template #vi>

Xây AI agent truy cập và dùng hiệu quả context ngoài là một thách thức trung tâm với lập trình viên ứng dụng. Trước đây, tích hợp context từ các nguồn khác nhau nghĩa là bọc mỗi nguồn thành một tool theo các giao thức cụ thể — một quy trình tốn thời gian và lặp lại mà vô số team cùng làm. Hãy tưởng tượng nếu thay vào đó, các nhà cung cấp dữ liệu và dịch vụ có thể phơi tài nguyên của họ thành tool làm sẵn, sẵn dùng ngay cho bất kỳ agent hay ứng dụng nào. Đó là lời hứa của Model Context Protocol (MCP) do Anthropic giới thiệu.

MCP định nghĩa một cách chuẩn để các dịch vụ phơi "tool" qua MCP server. Agent — hay "MCP host" — nối tới các server này qua MCP client, khám phá và dùng tool từ xa dễ như tool cục bộ. Cách này chuyển phần lớn việc tích hợp về đúng chỗ của nó — ở nguồn — cho phép lập trình viên tập trung xây agent mạnh hơn thay vì làm lại cùng thứ plumbing. Khi kết nối đã dựng, các tool từ MCP server chạy liền mạch với kiến trúc agent hiện có.

Từ khi ra mắt cuối 2024, MCP đã nhanh chóng thành chuẩn de-facto. Các nhà cung cấp LLM lớn như OpenAI và Google đã nhận MCP vào API và SDK, trong khi ngày càng nhiều công ty và cộng đồng đưa dịch vụ lên dưới dạng MCP server. Nay hàng nghìn tool đã liệt kê trên các cổng MCP server công cộng, sẵn sàng tích hợp vào project mới hay hiện có với ít công sức.

Trong chương này, bạn sẽ thực hành với MCP. Ta sẽ giới thiệu giao thức và kiến trúc cốt lõi, nêu bật hệ sinh thái đang lớn, và chỉ bạn nơi tìm cả MCP server chính thức lẫn cộng đồng. Rồi bạn sẽ học xây MCP server của riêng mình — bắt đầu với ví dụ dữ liệu thời tiết thực tế dùng AccuWeather — kiểm thử nó và tích hợp nó vào một ứng dụng agent. Bạn cũng sẽ thấy cách kết hợp tool MCP từ xa với logic cục bộ, cấu hình client và theo các thực hành tốt cho tích hợp vững.

Khi hệ sinh thái MCP lớn lên, hiểu cách xây và dùng MCP server ngày càng thiết yếu cho cả lập trình viên lẫn nhà cung cấp dịch vụ. Ta hãy lặn vào và khám phá MCP đang định hình các ứng dụng AI giàu context hiện đại ra sao.

</template>
</Parallel>

## <span class="hh-en">13.1 Introduction to MCP Servers</span> <span class="hh-vi">13.1 Giới thiệu MCP server</span>

<Parallel>
<template #en>

Building advanced AI agents increasingly involves giving them access to external sources of context, such as databases, APIs, or other services. Traditionally, this is achieved by wrapping each data source as a "tool" that agents can call using a protocol supported by most large language models (LLMs). However, this approach quickly leads to repeated work—every developer has to build and maintain similar wrappers for common sources, resulting in duplicated effort across the ecosystem.

What if there was a better way? Instead of every developer reinventing the wheel, what if the providers of context could directly expose their data and services as tools, ready to be consumed by any agent? This is the central motivation behind the Model Context Protocol (MCP), an open standard introduced by Anthropic. MCP allows for context and capabilities to be exposed in a unified, tool-based way, as you can appreciate in <FigRef figs="13.1">figure 13.1</FigRef>—eliminating much of the friction in agent development and encouraging a richer, more reusable ecosystem.

</template>
<template #vi>

Xây agent AI nâng cao ngày càng cần cho chúng truy cập các nguồn context ngoài như CSDL, API hay dịch vụ khác. Theo truyền thống, việc này làm bằng cách bọc mỗi nguồn dữ liệu thành một "tool" để agent gọi qua một giao thức mà hầu hết mô hình ngôn ngữ lớn (LLM) hỗ trợ. Tuy nhiên cách này nhanh chóng dẫn tới việc lặp — lập trình viên nào cũng phải xây và giữ các wrapper tương tự cho các nguồn phổ biến, gây trùng công sức khắp hệ sinh thái.

Nếu có cách tốt hơn thì sao? Thay vì ai cũng phát minh lại bánh xe, nếu các nhà cung cấp context trực tiếp phơi dữ liệu và dịch vụ của họ thành tool, sẵn cho bất kỳ agent nào dùng thì sao? Đó là động lực trung tâm của Model Context Protocol (MCP), một chuẩn mở do Anthropic giới thiệu. MCP cho phép phơi context và năng lực theo một cách thống nhất, dùng tool như bạn có thể thấy ở <FigRef figs="13.1">hình 13.1</FigRef> — loại phần lớn ma sát trong phát triển agent và khuyến khích một hệ sinh thái phong phú, tái dùng hơn.

</template>
</Parallel>

<figure id="fig-13-1" data-figs="13.1">
  <img src="/figs/ch13/fig-13-1.jpg" alt="Fig. 13.1 MCP host and servers architecture" />
  <figcaption><strong>Fig. 13.1</strong> MCP host process connecting to multiple local and remote MCP servers via MCP clients, each exposing tools backed by various resources. This architecture enables agents to flexibly access both local documents and online services through standardized tool interfaces<br><strong>Hình 13.1</strong> Tiến trình MCP host nối tới nhiều MCP server cục bộ và từ xa qua MCP client, mỗi server phơi các tool dựa trên nhiều tài nguyên khác nhau. Kiến trúc này cho phép agent linh hoạt truy cập cả tài liệu cục bộ lẫn dịch vụ trực tuyến qua các giao diện tool chuẩn</figcaption>
</figure>

### <span class="hh-en">13.1.1 The Problem: Context Integration at Scale</span> <span class="hh-vi">13.1.1 Vấn đề: tích hợp ngữ cảnh ở quy mô lớn</span>

<Parallel>
<template #en>

As we saw in previous chapters, LLM agents typically consume external data via tools injected into their requests. Each new context source—a weather API, a document database, a search service—means creating yet another wrapper tool and integrating it with the agent, often following slightly different conventions and protocols. This process is not only repetitive but also results in the same work being duplicated by countless teams.

Imagine every agent developer spending time wrapping the same set of public APIs, or every organization hand-rolling integrations for standard services. This approach simply doesn't scale, especially as the range of possible tools and context sources grows.

</template>
<template #vi>

Như ta đã thấy ở các chương trước, agent LLM thường dùng dữ liệu ngoài qua các tool tiêm vào request. Mỗi nguồn context mới — một API thời tiết, một CSDL tài liệu, một dịch vụ tìm kiếm — nghĩa là tạo thêm một tool bọc nữa và tích hợp nó với agent, thường theo các quy ước và giao thức hơi khác nhau. Quy trình này không chỉ lặp lại mà còn khiến cùng một việc bị vô số team làm trùng.

Hãy tưởng tượng lập trình viên agent nào cũng tốn thời gian bọc cùng một tập API công cộng, hay tổ chức nào cũng tự làm tích hợp cho các dịch vụ chuẩn. Cách này đơn giản không mở rộng nổi, nhất là khi dải tool và nguồn context có thể ngày càng rộng.

</template>
</Parallel>

### <span class="hh-en">13.1.2 The Solution: The Model Context Protocol (MCP)</span> <span class="hh-vi">13.1.2 Giải pháp: Model Context Protocol (MCP)</span>

<Parallel>
<template #en>

MCP addresses this challenge by providing a standardized way for data and service providers to expose tools via MCP servers. Instead of each agent individually wrapping every service, developers can simply "subscribe" to MCP servers and use the tools they expose, with minimal additional work.

The protocol defines a classic client-server architecture, as you can see in <FigRef figs="13.1">figure 13.1</FigRef>.

Here, the MCP host process—the agent or application—connects to one or more MCP servers using an MCP client. Each MCP server can expose a collection of tools, and the agent subscribes only to the tools it needs. This architecture is familiar from that of REST APIs and WebSockets, which expose endpoints for consumption through a client, and makes it easy to add or swap out new sources of context as requirements change.

As you can also see on figure 13.1, MCP servers can be either remote (accessed over StreamableHTTP, usually in production) or local (accessed via STDIO, typically for development or for accessing local resources such as files). In most cases, and throughout this chapter, we'll assume you are working with remote MCP servers.

Once configured, tools from MCP servers integrate with your agent in exactly the same way as local tools, adhering to the same tool calling protocols you learned in earlier chapters. If your agent is modular and well-architected, you often don't need to change any logic at all to support remote MCP tools.

::: info Note
MCP goes beyond just tools—it can also standardize how prompts, files, and other resources are shared. For our purposes, we'll focus on tool exposure, but for a deeper dive, see the original MCP article by Anthropic (`https://www.anthropic.com/news/model-context-protocol`).
:::

</template>
<template #vi>

MCP xử lý thách thức này bằng cách cho các nhà cung cấp dữ liệu và dịch vụ một cách chuẩn để phơi tool qua MCP server. Thay vì mỗi agent tự bọc từng dịch vụ, lập trình viên chỉ cần "đăng ký" (subscribe) các MCP server và dùng các tool chúng phơi, với thêm ít việc.

Giao thức này định nghĩa một kiến trúc client-server kinh điển như bạn thấy ở <FigRef figs="13.1">hình 13.1</FigRef>.

Ở đây, tiến trình MCP host — agent hay ứng dụng — nối tới một hay nhiều MCP server bằng một MCP client. Mỗi MCP server có thể phơi một tập tool, và agent chỉ đăng ký các tool nó cần. Kiến trúc này quen thuộc từ REST API và WebSocket vốn phơi endpoint để dùng qua client, và giúp dễ thêm hay thay các nguồn context mới khi yêu cầu đổi.

Như bạn cũng thấy ở hình 13.1, MCP server có thể từ xa (truy cập qua StreamableHTTP, thường ở production) hay cục bộ (truy cập qua STDIO, thường để phát triển hay truy cập tài nguyên cục bộ như file). Trong hầu hết trường hợp và suốt chương này, ta sẽ giả sử bạn làm với MCP server từ xa.

Khi đã cấu hình, các tool từ MCP server tích hợp với agent đúng như tool cục bộ, theo cùng các giao thức tool calling bạn đã học ở các chương trước. Nếu agent của bạn mô-đun và kiến trúc tốt, bạn thường không cần đổi chút logic nào để hỗ trợ tool MCP từ xa.

::: info Lưu ý
MCP vượt xa mỗi tool — nó cũng có thể chuẩn hóa cách chia sẻ prompt, file và tài nguyên khác. Ở đây ta sẽ tập trung vào phơi tool, nhưng để lặn sâu, hãy xem bài MCP gốc của Anthropic (`https://www.anthropic.com/news/model-context-protocol`).
:::

</template>
</Parallel>

### <span class="hh-en">13.1.3 The MCP Ecosystem</span> <span class="hh-vi">13.1.3 Hệ sinh thái MCP</span>

<Parallel>
<template #en>

Since its introduction in late 2024, MCP has rapidly gained traction. Leading LLM providers like OpenAI and Google have both adopted MCP, integrating support into their APIs and agent SDKs. On the provider side, companies are increasingly wrapping their services and data with MCP servers, making them instantly "AI-ready" for a wide range of agents and applications.

A number of public MCP server portals have emerged, making it easy to find tools for almost any need. Table 13.1 highlights some of the most prominent directories:

**Table 13.1 MCP server portals**

| Portal | Description |
|---|---|
| `https://github.com/modelcontextprotocol/servers` | Anthropic's official MCP portal, listing both official and community servers |
| `https://mcp.so/` | A community-driven directory featuring over 16,000 servers |
| `https://smithery.ai/` | A portal with over 5,000 tools, mostly MCP-compliant |
| `https://mcpservers.org/` | A collection of around 1,500 servers |

With such a broad and growing ecosystem, agents can increasingly draw on a shared library of tools—whether built in-house, offered by major companies, or shared by the community.

After this overview of the motivation, architecture, and ecosystem behind MCP servers, we are ready to look at how to build, expose, and consume these tools in real-world applications. In the next sections, we'll explore how to create your own MCP server and how to integrate MCP tools seamlessly into your agents.

</template>
<template #vi>

Từ khi ra mắt cuối 2024, MCP đã nhanh chóng được đón nhận. Các nhà cung cấp LLM hàng đầu như OpenAI và Google đều đã nhận MCP, tích hợp hỗ trợ vào API và agent SDK. Ở phía cung cấp, các công ty ngày càng bọc dịch vụ và dữ liệu của họ bằng MCP server, khiến chúng "sẵn sàng AI" ngay cho nhiều loại agent và ứng dụng.

Một số cổng MCP server công cộng đã xuất hiện, giúp dễ tìm tool cho hầu mọi nhu cầu. Bảng 13.1 nêu vài thư mục nổi bật nhất:

**Bảng 13.1 Các cổng MCP server**

| Cổng | Mô tả |
|---|---|
| `https://github.com/modelcontextprotocol/servers` | Cổng MCP chính thức của Anthropic, liệt kê cả server chính thức lẫn cộng đồng |
| `https://mcp.so/` | Thư mục cộng đồng với hơn 16.000 server |
| `https://smithery.ai/` | Cổng với hơn 5.000 tool, đa số tương thích MCP |
| `https://mcpservers.org/` | Tuyển tập khoảng 1.500 server |

Với một hệ sinh thái rộng và đang lớn như vậy, agent ngày càng có thể dùng chung một thư viện tool — dù tự xây, do các công ty lớn cung cấp hay cộng đồng chia sẻ.

Sau tổng quan về động lực, kiến trúc và hệ sinh thái của MCP server, ta đã sẵn sàng xem cách xây, phơi và dùng các tool này trong ứng dụng thực tế. Ở các mục sau, ta sẽ khám phá cách tạo MCP server của riêng bạn và cách tích hợp tool MCP liền mạch vào agent.

</template>
</Parallel>

## <span class="hh-en">13.2 How to Build MCP Servers</span> <span class="hh-vi">13.2 Cách xây MCP server</span>

<Parallel>
<template #en>

With a clear understanding of what MCP servers are and their role in the modern AI agent ecosystem, the next step is to learn how to actually build, deploy, and integrate MCP servers. This section will guide you through the key resources, official tools, and best practices to help you create robust MCP servers and make them available to agents and applications.

</template>
<template #vi>

Khi đã hiểu rõ MCP server là gì và vai trò của chúng trong hệ sinh thái AI agent hiện đại, bước tiếp là học cách thực sự xây, triển khai và tích hợp MCP server. Mục này sẽ dẫn bạn qua các tài nguyên chính, tool chính thức và thực hành tốt để tạo các MCP server vững và đưa chúng tới agent cùng ứng dụng.

</template>
</Parallel>

### <span class="hh-en">13.2.1 Essential Resources for MCP Server Development</span> <span class="hh-vi">13.2.1 Tài nguyên thiết yếu để phát triển MCP server</span>

<Parallel>
<template #en>

Before diving into code, it's important to familiarize yourself with the foundational documentation and tools for MCP development. The official hub for the protocol is `modelcontextprotocol.io`, which provides a wealth of information on the architecture, design principles, tutorials, and the complete protocol specification. Whether you are new to MCP or looking for advanced features, this site should be your starting point.

::: info Tip
Pay particular attention to the MCP protocol specification (`https://modelcontextprotocol.io/specification`), which is regularly updated and details every aspect of the protocol—including transport mechanisms, security considerations, and best practices. The specification itself is technology-agnostic, making it valuable no matter which language or platform you use.
:::

While understanding the protocol is crucial, implementing MCP from scratch in your own application is not recommended. Doing so would mean duplicating a significant amount of effort, and you'd likely end up reimplementing features already solved in mature SDKs. Instead, you should leverage one of the official language-specific SDKs available for MCP.

</template>
<template #vi>

Trước khi lặn vào code, điều quan trọng là làm quen với tài liệu và tool nền cho phát triển MCP. Trung tâm chính thức của giao thức là `modelcontextprotocol.io`, nơi có nhiều thông tin về kiến trúc, nguyên tắc thiết kế, hướng dẫn và đặc tả giao thức đầy đủ. Dù bạn mới với MCP hay đang tìm tính năng nâng cao, trang này nên là điểm khởi đầu.

::: info Mẹo
Hãy đặc biệt chú ý đặc tả giao thức MCP (`https://modelcontextprotocol.io/specification`) vốn cập nhật thường xuyên và chi tiết mọi khía cạnh giao thức — gồm cơ chế vận chuyển, lưu ý bảo mật và thực hành tốt. Bản thân đặc tả không phụ thuộc công nghệ nên giá trị dù bạn dùng ngôn ngữ hay nền tảng nào.
:::

Dù hiểu giao thức rất cốt yếu, tự triển khai MCP từ đầu trong ứng dụng của bạn không được khuyên. Làm vậy nghĩa là trùng lặp nhiều công sức, và bạn có thể rốt cuộc cài lại các tính năng mà các SDK trưởng thành đã giải. Thay vào đó, bạn nên tận dụng một trong các SDK chính thức theo ngôn ngữ cho MCP.

</template>
</Parallel>

### <span class="hh-en">13.2.2 Official Language-Specific MCP SDKs</span> <span class="hh-vi">13.2.2 SDK MCP chính thức theo ngôn ngữ</span>

<Parallel>
<template #en>

The official MCP GitHub repository aggregates a variety of resources, with particular emphasis on the official SDKs for several major programming languages—including Python, JavaScript, Java, Kotlin, and C#. This book will primarily focus on Python, but the same general principles apply to the other supported languages.

</template>
<template #vi>

Repository GitHub MCP chính thức gom nhiều tài nguyên, đặc biệt nhấn các SDK chính thức cho vài ngôn ngữ lập trình lớn — gồm Python, JavaScript, Java, Kotlin và C#. Sách này sẽ chủ yếu tập trung vào Python, nhưng cùng nguyên tắc chung áp dụng cho các ngôn ngữ hỗ trợ khác.

</template>
</Parallel>

### <span class="hh-en">FastMCP 1</span> <span class="hh-vi">FastMCP 1</span>

<Parallel>
<template #en>

The initial Python SDK, often referred to as FastMCP 1, is available at `https://github.com/modelcontextprotocol/python-sdk`. This library provided the community with the first robust framework for building and consuming MCP servers in Python.

</template>
<template #vi>

SDK Python ban đầu, thường gọi là FastMCP 1, có ở `https://github.com/modelcontextprotocol/python-sdk`. Thư viện này đã cho cộng đồng framework vững đầu tiên để xây và dùng MCP server bằng Python.

</template>
</Parallel>

### <span class="hh-en">FastMCP 2</span> <span class="hh-vi">FastMCP 2</span>

<Parallel>
<template #en>

Building on the experience with FastMCP 1, the MCP community released FastMCP 2—a major upgrade that addresses limitations of the original implementation and aligns more closely with the latest protocol specifications. FastMCP 2 offers significant improvements, such as:

- Easier deployment and server composition
- Enhanced security features
- Improved client connectivity and advanced capabilities, like dynamic tool rewriting
- Built-in testing utilities and integration hooks for other libraries

FastMCP 2 is actively maintained at `https://github.com/jlowin/fastmcp`, and you'll find comprehensive documentation and tutorials at `https://gofastmcp.com/getting-started/welcome`. We'll use FastMCP 2 for hands-on examples, so keep these resources handy as you follow along.

</template>
<template #vi>

Dựa trên kinh nghiệm với FastMCP 1, cộng đồng MCP đã phát hành FastMCP 2 — một nâng cấp lớn xử lý các hạn chế của bản gốc và thẳng hàng hơn với đặc tả giao thức mới nhất. FastMCP 2 cho các cải tiến đáng kể như:

- Triển khai và ghép server dễ hơn
- Tính năng bảo mật tăng cường
- Kết nối client tốt hơn và năng lực nâng cao như viết lại tool động
- Tiện ích kiểm thử dựng sẵn và hook tích hợp cho các thư viện khác

FastMCP 2 được duy trì tích cực ở `https://github.com/jlowin/fastmcp`, và bạn sẽ tìm tài liệu cùng hướng dẫn toàn diện ở `https://gofastmcp.com/getting-started/welcome`. Ta sẽ dùng FastMCP 2 cho các ví dụ thực hành, nên hãy giữ các tài nguyên này gần tay khi theo dõi.

</template>
</Parallel>

### <span class="hh-en">13.2.3 Consuming MCP Servers in LLM Applications and Agents</span> <span class="hh-vi">13.2.3 Dùng MCP server trong ứng dụng LLM và agent</span>

<Parallel>
<template #en>

While the previous sections focused on building MCP servers, it's equally important to understand how to consume these servers in your own AI-powered applications. Thanks to wide adoption, integrating MCP tools has become remarkably straightforward—especially with leading platforms like OpenAI.

OpenAI's API natively supports tools provided by public MCP servers via the Responses API. Not only can you discover and reference these tools, but OpenAI will also execute them for you—eliminating the need for manual client code in many cases.

::: info Tip
Review the OpenAI documentation on remote MCP tool integration. The process is simple, but it's recommended to carefully consider your authorization strategy—deciding whether to approve such calls automatically or interactively.
:::

In many enterprise environments, MCP servers might be available only within organizational boundaries, so you cannot expect the OpenAI Responses API to execute the remote tools for you. For these scenarios, there are two primary approaches:

1. **Use the FastMCP Client:** The official FastMCP SDK provides client facilities to connect, authenticate, and consume tools from MCP servers directly.
2. **Take advantage of LangChain/LangGraph Integrations:** If you are developing agents with LangGraph or LangChain, you can use the LangChain MCP client library—particularly the MultiServerMCPClient class—to easily aggregate and consume tools from multiple MCP servers through a simple configuration interface.

In the following sections, we'll demonstrate both approaches in practice. You'll learn how to build a practical MCP server, test it, and integrate it into an agent workflow—whether you're working directly with SDKs or leveraging modern agent frameworks like LangChain.

</template>
<template #vi>

Dù các mục trước tập trung vào xây MCP server, hiểu cách dùng các server này trong ứng dụng AI của riêng bạn cũng quan trọng không kém. Nhờ được nhận rộng rãi, tích hợp tool MCP đã thẳng thừng đáng kể — nhất là với các nền tảng hàng đầu như OpenAI.

API của OpenAI hỗ trợ gốc các tool do MCP server công cộng cung cấp qua Responses API. Bạn không chỉ khám phá và tham chiếu được các tool này mà OpenAI còn chạy chúng cho bạn — khỏi cần code client thủ công trong nhiều trường hợp.

::: info Mẹo
Hãy xem tài liệu OpenAI về tích hợp tool MCP từ xa. Quy trình đơn giản, nhưng nên cân nhắc kỹ chiến lược ủy quyền — quyết định duyệt các gọi này tự động hay tương tác.
:::

Trong nhiều môi trường doanh nghiệp, MCP server có thể chỉ có trong ranh giới tổ chức, nên bạn không thể trông OpenAI Responses API chạy hộ các tool từ xa. Với các kịch bản này, có hai cách chính:

1. **Dùng FastMCP Client:** SDK FastMCP chính thức có phương tiện client để kết nối, xác thực và dùng tool từ MCP server trực tiếp.
2. **Tận dụng tích hợp LangChain/LangGraph:** Nếu bạn phát triển agent bằng LangGraph hay LangChain, bạn có thể dùng thư viện client MCP của LangChain — nhất là lớp MultiServerMCPClient — để dễ gom và dùng tool từ nhiều MCP server qua một giao diện cấu hình đơn giản.

Ở các mục sau, ta sẽ minh họa cả hai cách trong thực tế. Bạn sẽ học xây một MCP server thực tế, kiểm thử nó và tích hợp nó vào workflow agent — dù bạn làm trực tiếp với SDK hay tận dụng các framework agent hiện đại như LangChain.

</template>
</Parallel>

## <span class="hh-en">13.3 Building a Weather MCP Server</span> <span class="hh-vi">13.3 Xây MCP server thời tiết</span>

<Parallel>
<template #en>

After learning about what MCP Servers are, their purpose, and the available libraries and ecosystem, it is time to build one! In this section, we'll replace the mockup weather tool that you used to build agents in previous chapters with a real-world weather MCP server based on the AccuWeather REST API. We'll also integrate this server into one of the agent-based solutions built earlier. Step by step, you'll see how to build, test, and connect the MCP server to your agent.

</template>
<template #vi>

Sau khi học MCP server là gì, mục đích của chúng cùng các thư viện và hệ sinh thái hiện có, đã tới lúc xây một cái! Trong mục này, ta sẽ thay tool thời tiết giả mà bạn đã dùng để xây agent ở các chương trước bằng một weather MCP server thực tế dựa trên AccuWeather REST API. Ta cũng sẽ tích hợp server này vào một trong các giải pháp agent đã xây trước. Từng bước, bạn sẽ thấy cách xây, kiểm thử và nối MCP server tới agent.

</template>
</Parallel>

### <span class="hh-en">13.3.1 Implementing the MCP Server</span> <span class="hh-vi">13.3.1 Cài đặt MCP server</span>

<Parallel>
<template #en>

We begin by replacing our previous mock weather tool with a proper MCP server that exposes live weather data from AccuWeather.

Before implementing the code, go to the AccuWeather developer portal and register (for free at: `https://developer.accuweather.com/user/register`) to claim an API key.

- After registering, navigate to the My Apps tab and click "Add a new App".
- Fill in the details, such as:
  - App name: accu-mcp-server
  - Products: Core Weather Limited Trial
  - Where will the app be used: Desktop Website
  - What will you be creating with this API: Weather App
  - Programming language: Python
  - Choose other settings as desired, then click Create App.
- Once your new app is registered, locate the API key in the My Apps dashboard and copy it.
- Add the API key to your .env file in your Python project, as shown below (replace the API key accordingly):

</template>
<template #vi>

Ta bắt đầu bằng việc thay tool thời tiết giả trước bằng một MCP server đúng đắn phơi dữ liệu thời tiết trực tiếp từ AccuWeather.

Trước khi viết code, hãy vào cổng developer AccuWeather và đăng ký (miễn phí ở: `https://developer.accuweather.com/user/register`) để lấy API key.

- Sau khi đăng ký, hãy vào tab My Apps và bấm "Add a new App".
- Điền chi tiết, ví dụ:
  - App name: accu-mcp-server
  - Products: Core Weather Limited Trial
  - Where will the app be used: Desktop Website
  - What will you be creating with this API: Weather App
  - Programming language: Python
  - Chọn các thiết lập khác tùy ý rồi bấm Create App.
- Khi app mới đã đăng ký, hãy tìm API key trong dashboard My Apps và chép nó.
- Thêm API key vào file .env trong project Python như dưới đây (thay API key tương ứng):

</template>
</Parallel>

```text
ACCUWEATHER_API_KEY=<Your API key>
```

<Parallel>
<template #en>

You are now ready to implement a real MCP server that exposes the weather service. Create a folder named mcp within the ch11 folder, and create an empty Python script called accuweather_mcp.py.

You can see the MCP server implementation in listing 13.1, adapted from this GitHub repository: `https://github.com/adhikasp/mcp-weather`.

**Listing 13.1 Accuweather MCP server**

</template>
<template #vi>

Giờ bạn đã sẵn sàng triển khai một MCP server thật phơi dịch vụ thời tiết. Hãy tạo một thư mục tên mcp trong thư mục ch11 và tạo một script Python rỗng tên accuweather_mcp.py.

Bạn có thể thấy triển khai MCP server trong liệt kê 13.1, phỏng theo repository GitHub: `https://github.com/adhikasp/mcp-weather`.

**Liệt kê 13.1 Accuweather MCP server**

</template>
</Parallel>

```python
import os
import json
from typing import Dict
from fastmcp import FastMCP
from dotenv import load_dotenv
from aiohttp import ClientSession

load_dotenv()  # A

mcp = FastMCP("mcp-accuweather")  # B

@mcp.tool(description="Get weather conditions for a location.")  # C
async def get_weather_conditions(location: str) -> Dict:
    """Get weather conditions for a location."""
    api_key = os.getenv("ACCUWEATHER_API_KEY")  # D
    base_url = "http://dataservice.accuweather.com"

    async with ClientSession() as session:
        location_search_url = f"{base_url}/locations/v1/cities/search"  # E
        params = {  # F
            "apikey": api_key,
            "q": location,
        }
        async with session.get(location_search_url, params=params) as response:
            locations = await response.json()  # G
            if response.status != 200:
                raise Exception(f"Error fetching location data: {response.status}")
            if not locations or len(locations) == 0:
                raise Exception("Location not found")

        location_key = locations[0]["Key"]  # H

        # Get current conditions
        current_conditions_url = f"{base_url}/currentconditions/v1/{location_key}"  # I
        params = {  # J
            "apikey": api_key,
            "details": "true"
        }
        async with session.get(current_conditions_url, params=params) as response:
            current_conditions = await response.json()  # K

        # Format current conditions
        if current_conditions and len(current_conditions) > 0:
            current = current_conditions[0]  # L
            current_data = {
                "temperature": {
                    "value": current["Temperature"]["Metric"]["Value"],
                    "unit": current["Temperature"]["Metric"]["Unit"]
                },
                "weather_text": current["WeatherText"],
                "relative_humidity": current.get("RelativeHumidity"),
                "precipitation": current.get("HasPrecipitation", False),
                "observation_time": current["LocalObservationDateTime"]
            }
        else:
            current_data = "No current conditions available"  # M

        return {  # N
            "location": locations[0]["LocalizedName"],
            "location_key": location_key,
            "country": locations[0]["Country"]["LocalizedName"],
            "current_conditions": current_data,
        }

if __name__ == "__main__":
    mcp.run(transport="streamable-http", host="127.0.0.1",  # O
        port=8020, path="/accu-mcp-server")
```

<Parallel>
<template #en>

This implementation relies on the fastmcp package (which is FastMCP 2). Make sure to install the required package in your virtual environment (or add fastmcp to your requirements.txt and run pip install -r requirements.txt).

The core logic of the implementation is simple: it searches the underlying AccuWeather locations REST endpoint to resolve the user's input, then queries current weather conditions using AccuWeather's API.

</template>
<template #vi>

Triển khai này dựa vào gói fastmcp (chính là FastMCP 2). Hãy chắc đã cài gói cần thiết trong môi trường ảo (hay thêm fastmcp vào requirements.txt rồi chạy pip install -r requirements.txt).

Logic cốt lõi của triển khai đơn giản: nó tìm trên endpoint REST locations của AccuWeather để khớp input người dùng, rồi truy vấn điều kiện thời tiết hiện tại bằng API AccuWeather.

</template>
</Parallel>

```powershell
(env_ch11) C:\Github\building-llm-applications\ch11> pip install fastmcp
```

<Parallel>
<template #en>

Now, open a new terminal (within VS Code or otherwise), activate your virtual environment, move into the mcp folder, and run the server:

</template>
<template #vi>

Giờ hãy mở một terminal mới (trong VS Code hay ngoài), kích hoạt môi trường ảo, vào thư mục mcp và chạy server:

</template>
</Parallel>

```powershell
C:\Github\building-llm-applications\ch11>env_ch11\Scripts\activate
(env_ch11) C:\Github\building-llm-applications\ch11>cd mcp
(env_ch11) C:\Github\building-llm-applications\ch11\mcp>python accuweather_mcp.py
```

<Parallel>
<template #en>

You will see the MCP server starting up, and finally you'll see this output:

</template>
<template #vi>

Bạn sẽ thấy MCP server khởi động, và cuối cùng bạn sẽ thấy kết quả này:

</template>
</Parallel>

```text
INFO: Started server process [20712]
INFO: Waiting for application startup.
INFO: Application startup complete.
INFO: Uvicorn running on http://0.0.0.0:8020 (Press CTRL+C to quit)
```

<Parallel>
<template #en>

Congratulations! Your first MCP server is up and running!

</template>
<template #vi>

Chúc mừng! MCP server đầu tiên của bạn đã chạy!

</template>
</Parallel>

### <span class="hh-en">13.3.2 Trying out the MCP Server with MCP Inspector</span> <span class="hh-vi">13.3.2 Dùng thử MCP server bằng MCP Inspector</span>

<Parallel>
<template #en>

One of the fastest ways to interactively test your newly created MCP server is by using the MCP Inspector. This tool provides a user-friendly interface that lets you connect to any MCP server, explore its tools, and run live queries without needing to write any client code. The process is straightforward, and the Inspector is a great way to build confidence before integrating the server into your applications.

</template>
<template #vi>

Một trong các cách nhanh nhất để kiểm thử tương tác MCP server mới tạo là dùng MCP Inspector. Công cụ này cho một giao diện thân thiện để bạn nối tới bất kỳ MCP server nào, khám phá các tool của nó và chạy truy vấn trực tiếp mà không cần viết code client. Quy trình thẳng thừng, và Inspector là cách hay để vững tin trước khi tích hợp server vào ứng dụng.

</template>
</Parallel>

### <span class="hh-en">Installing MCP Inspector</span> <span class="hh-vi">Cài đặt MCP Inspector</span>

<Parallel>
<template #en>

To get started, you'll need to install the MCP Inspector on your computer. MCP Inspector is a Node.js application, so ensure you have Node.js installed. If not, you can download and install it from `nodejs.org`.

Once Node.js is ready, open a new command prompt or terminal. It's a good practice to keep your tools organized, so create a new folder under your project directory—such as mcp-inspector inside ch11. Then run the following command to launch MCP Inspector using npx:

</template>
<template #vi>

Để bắt đầu, bạn cần cài MCP Inspector trên máy. MCP Inspector là một ứng dụng Node.js nên hãy chắc bạn đã cài Node.js. Nếu chưa, bạn có thể tải và cài từ `nodejs.org`.

Khi Node.js đã sẵn sàng, hãy mở một command prompt hay terminal mới. Nên giữ tool gọn gàng, vì vậy hãy tạo một thư mục mới dưới thư mục project — như mcp-inspector trong ch11. Rồi chạy lệnh sau để khởi động MCP Inspector bằng npx:

</template>
</Parallel>

```console
c:\Github\building-llm-applications\ch11\mcp-inspector>npx @modelcontextprotocol/inspector
```

<Parallel>
<template #en>

During installation, you will be asked to confirm before proceeding:

</template>
<template #vi>

Trong lúc cài, bạn sẽ được hỏi xác nhận trước khi tiếp:

</template>
</Parallel>

```text
Need to install the following packages:
@modelcontextprotocol/inspector@0.16.212
Ok to proceed? (y) y
```

<Parallel>
<template #en>

After confirmation, the installation will proceed, and MCP Inspector will automatically launch in your browser.

::: warning Source gap
The source PDF for this book ends chapter 13 here, mid-section: the remaining Inspector walkthrough, the MCP client integration, and the chapter summary are missing from the provided file (chapter 14 starts on the very next page). This page includes everything the source contains; the missing parts will be added once a complete source is available.
:::

</template>
<template #vi>

Sau khi xác nhận, cài đặt sẽ tiếp tục và MCP Inspector sẽ tự khởi động trong trình duyệt của bạn.

::: warning Khuyết nguồn
File PDF nguồn của sách kết thúc chương 13 ở đây, giữa mục: phần còn lại của tour Inspector, tích hợp MCP client và tóm tắt chương đều thiếu trong file cung cấp (chương 14 bắt đầu ngay trang tiếp theo). Trang này gồm mọi thứ nguồn có; các phần thiếu sẽ bổ sung khi có nguồn đầy đủ.
:::

</template>
</Parallel>
