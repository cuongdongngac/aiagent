---
title: "Chapter 1: Introduction to AI Agents and Applications"
description: "Thách thức khi xây dựng ứng dụng LLM, kiến trúc mô-đun của LangChain và mô hình đối tượng lõi."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lời mở đầu</span><span class=\"nav-en\">Welcome</span></span>"
  link: "/ch00/loi-mo-dau"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ứng dụng LLM và AI Agent</span><span class=\"nav-en\">LLM Applications and AI Agents</span></span>"
  link: "/ch01/ung-dung-llm-va-agent"
---

# <span class="hh-en">Chapter 1: Introduction to AI Agents and Applications</span> <span class="hh-vi">Chương 1: Giới thiệu AI Agent và Ứng dụng</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Core challenges in building LLM-powered applications
- LangChain's modular architecture and components
- Patterns for engines, chatbots, and agents
- Foundations of prompt engineering and RAG

</template>
<template #vi>

- Các thách thức cốt lõi khi xây dựng ứng dụng dùng LLM
- Kiến trúc mô-đun và các thành phần của LangChain
- Các mẫu thiết kế cho engine, chatbot và agent
- Nền tảng prompt engineering và RAG

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

After the launch of ChatGPT in late 2022, developers quickly began experimenting with applications powered by large language models (LLMs). Since then, LLMs have moved from novelty to necessity, becoming a new staple in the application development toolbox—much like databases or web interfaces in earlier eras. They give applications the ability to answer complex questions, generate tailored content, summarize long documents, and coordinate actions across systems. More importantly, LLMs have unlocked a new class of applications: AI agents. Agents take input in natural language, decide which tools or services to call, orchestrate multi-step workflows, and return results in a clear, human-friendly format.

</template>
<template #vi>

Sau khi ChatGPT ra mắt cuối năm 2022, các lập trình viên nhanh chóng bắt đầu thử nghiệm những ứng dụng dùng mô hình ngôn ngữ lớn (large language model, LLM). Từ đó đến nay, LLM đã đi từ thứ mới lạ thành thứ thiết yếu, trở thành công cụ quen thuộc trong hộp đồ nghề phát triển ứng dụng — giống như cơ sở dữ liệu hay giao diện web ở các thời kỳ trước. LLM giúp ứng dụng trả lời câu hỏi phức tạp, sinh nội dung theo nhu cầu, tóm tắt tài liệu dài và điều phối hành động xuyên suốt các hệ thống. Quan trọng hơn, LLM đã mở ra một dòng ứng dụng hoàn toàn mới: AI agent (tác tử AI). Agent nhận đầu vào bằng ngôn ngữ tự nhiên, quyết định gọi công cụ hay dịch vụ nào, điều phối các workflow (luồng công việc) nhiều bước rồi trả kết quả dưới dạng rõ ràng, thân thiện với con người.

</template>
</Parallel>

<Parallel>
<template #en>

You could build such systems entirely from scratch, but you would quickly encounter recurring challenges: how to ingest and manage data, how to structure prompts, how to chain model calls reliably, and how to integrate external APIs and services. Reinventing these patterns each time is slow and error-prone. This is where frameworks come in. LangChain, LangGraph, and LangSmith provide modular building blocks that eliminate boilerplate, promote best practices, and let you focus on application logic instead of low-level wiring. Throughout this book, we will use these frameworks as practical tools—not as the goal, but as the means—to learn how to design, build, and scale real LLM-based applications and agents.

</template>
<template #vi>

Bạn hoàn toàn có thể tự xây những hệ thống này từ con số 0, nhưng sẽ nhanh chóng vấp phải những thách thức lặp đi lặp lại: nạp và quản lý dữ liệu ra sao, cấu trúc prompt thế nào, xâu chuỗi các lần gọi mô hình một cách tin cậy bằng cách nào, tích hợp API và dịch vụ ngoài ra sao. Lần nào cũng phát minh lại các mẫu này thì vừa chậm vừa dễ lỗi. Đó chính là lúc cần đến framework. LangChain, LangGraph và LangSmith cung cấp các khối dựng mô-đun giúp loại bỏ code rập khuôn (boilerplate), thúc đẩy thực hành tốt và để bạn tập trung vào logic ứng dụng thay vì đấu nối cấp thấp. Xuyên suốt cuốn sách, chúng ta sẽ dùng các framework này như công cụ thực tế — không phải đích đến, mà là phương tiện — để học cách thiết kế, xây dựng và mở rộng các ứng dụng và agent dùng LLM thật sự.

</template>
</Parallel>

<Parallel>
<template #en>

In this opening chapter, we will set the foundation. You'll get an overview of the main problems LLM applications aim to solve, explore the architecture and object model that LangChain provides, and examine the three primary families of LLM-powered applications: engines, chatbots, and AI agents. We will also introduce the key patterns—such as Retrieval-Augmented Generation (RAG) and prompt engineering—that you'll return to throughout the book. By the end of this chapter, you will have a clear picture of the challenges in building LLM applications, the patterns that solve them, and the frameworks we will use to bring those solutions to life.

</template>
<template #vi>

Trong chương mở đầu này, chúng ta sẽ đặt nền móng. Bạn sẽ có cái nhìn tổng quan về các bài toán chính mà ứng dụng LLM nhắm tới, khám phá kiến trúc và mô hình đối tượng mà LangChain cung cấp, đồng thời tìm hiểu ba họ ứng dụng LLM chính: engine, chatbot và AI agent. Chúng ta cũng sẽ giới thiệu các mẫu then chốt — như Retrieval-Augmented Generation (RAG, tạo sinh tăng cường bằng truy hồi) và prompt engineering (kỹ thuật viết prompt) — mà bạn sẽ còn gặp lại xuyên suốt cuốn sách. Kết thúc chương này, bạn sẽ nắm rõ các thách thức khi xây dựng ứng dụng LLM, các mẫu giải quyết chúng và các framework ta sẽ dùng để hiện thực hóa những giải pháp đó.

</template>
</Parallel>

## <span class="hh-en">1.1 Introducing LangChain</span> <span class="hh-vi">1.1 Giới thiệu LangChain</span>

<Parallel>
<template #en>

Imagine you've been asked to build a chatbot that can answer customer questions from your company's documentation, or a search engine that retrieves precise answers from thousands of internal reports. You quickly discover the same pain points:

- How do you get your own data into the model reliably, without pasting entire documents into prompts?
- How do you keep prompts, chains, and integrations maintainable as your features grow?
- How do you handle context limits and costs while still preserving accuracy?
- How do you orchestrate multi-step workflows and API calls without fragile glue code?
- And once your app is live, how do you evaluate, debug, and monitor its behavior?

</template>
<template #vi>

Hãy tưởng tượng bạn được giao xây một chatbot trả lời câu hỏi khách hàng dựa trên tài liệu công ty, hay một công cụ tìm kiếm moi ra đáp án chính xác từ hàng nghìn báo cáo nội bộ. Bạn sẽ nhanh chóng vấp phải cùng những nỗi đau:

- Làm sao đưa dữ liệu của mình vào mô hình một cách tin cậy mà không phải dán cả tài liệu vào prompt?
- Làm sao giữ prompt, chain (chuỗi) và các tích hợp dễ bảo trì khi tính năng ngày càng nhiều?
- Làm sao xoay xở với giới hạn context (ngữ cảnh) và chi phí mà vẫn giữ độ chính xác?
- Làm sao điều phối workflow nhiều bước và các lệnh gọi API mà không cần code chắp vá mong manh?
- Và khi app đã chạy thật, làm sao đánh giá, gỡ lỗi và giám sát hành vi của nó?

</template>
</Parallel>

<Parallel>
<template #en>

Without a framework, developers end up re-implementing the same plumbing—load data, split it, embed it, store it, retrieve it, prompt it—again and again. It works for a demo, but it doesn't scale. LangChain addresses these problems by standardizing common patterns into modular, composable components. With loaders, splitters, embeddings, retrievers, vector store retrievers, and prompt templates, you can focus on application logic instead of boilerplate. The LangChain Expression Language (LCEL) and the `Runnable` interface then let you chain these pieces together consistently, making pipelines easier to build, debug, and maintain.

</template>
<template #vi>

Không có framework, lập trình viên cứ phải cài đặt lại cùng một mớ đường ống — nạp dữ liệu, chia nhỏ, nhúng (embed), lưu trữ, truy hồi, rồi tạo prompt — hết lần này đến lần khác. Cách đó đủ cho bản demo, nhưng không mở rộng được. LangChain giải quyết các vấn đề này bằng cách chuẩn hóa những mẫu phổ biến thành các thành phần mô-đun, ghép nối được. Với loader (bộ nạp), splitter (bộ chia nhỏ), embedding (vector nhúng), retriever (bộ truy hồi), vector store retriever và prompt template (mẫu prompt), bạn có thể tập trung vào logic ứng dụng thay vì code rập khuôn. Ngôn ngữ biểu thức LangChain (LangChain Expression Language, LCEL) và giao diện `Runnable` giúp bạn xâu chuỗi các mảnh ghép này một cách nhất quán, khiến pipeline dễ xây, dễ gỡ lỗi và dễ bảo trì hơn.

</template>
</Parallel>

<Parallel>
<template #en>

LangChain has also evolved rapidly, fueled by an active open-source community. It continues to keep pace with advances in LLM architectures, new data sources, and retrieval technologies, while helping to establish shared best practices for building and deploying LLM-based systems.

Three principles guide its design: modularity, composability, and extensibility. Components follow standard interfaces, so you can swap an LLM, change a vector store, or add a new data connector without rewriting your entire application. Real-world tasks can be composed from multiple components, forming chains or agent workflows that dynamically select the right tools for the job. And while default implementations exist, you can always extend or replace them with custom logic or third-party integrations, avoiding lock-in and promoting interoperability.

</template>
<template #vi>

LangChain cũng tiến hóa rất nhanh nhờ cộng đồng mã nguồn mở năng động. Nó liên tục bắt kịp những tiến bộ trong kiến trúc LLM, nguồn dữ liệu mới và công nghệ truy hồi, đồng thời góp phần hình thành các thực hành tốt chung cho việc xây dựng và triển khai hệ thống dùng LLM.

Ba nguyên tắc dẫn dắt thiết kế của nó: tính mô-đun (modularity), tính ghép nối (composability) và tính mở rộng (extensibility). Các thành phần tuân theo giao diện chuẩn, nên bạn có thể đổi LLM, thay vector store (kho vector) hay thêm bộ nối dữ liệu mới mà không phải viết lại toàn bộ ứng dụng. Các tác vụ thực tế có thể ghép từ nhiều thành phần thành chain hay workflow agent, tự động chọn đúng công cụ cho từng việc. Và dù đã có sẵn cài đặt mặc định, bạn luôn có thể mở rộng hoặc thay thế bằng logic riêng hay tích hợp bên thứ ba — tránh bị khóa nhà cung cấp (lock-in) và tăng khả năng tương tác.

</template>
</Parallel>

<Parallel>
<template #en>

By learning LangChain, you not only gain the ability to build production-grade LLM applications, but also acquire transferable skills. Competing frameworks solve similar problems in similar ways, so once you understand these patterns, you can adapt them to whatever stack you choose in the future.

</template>
<template #vi>

Học LangChain, bạn không chỉ có khả năng xây ứng dụng LLM đạt chuẩn production mà còn tích lũy kỹ năng chuyển đổi được. Các framework cạnh tranh giải quyết những bài toán tương tự theo cách tương tự, nên một khi đã hiểu các mẫu này, bạn có thể thích ứng với bất kỳ stack nào mình chọn sau này.

</template>
</Parallel>

### <span class="hh-en">1.1.1 LangChain architecture</span> <span class="hh-vi">1.1.1 Kiến trúc LangChain</span>

<Parallel>
<template #en>

LangChain's documentation is thorough, but the best way to really understand how it works is by building with it. This section gives you a high-level overview that we'll keep coming back to in later chapters. Think of it as the map you'll use while we dive into the details and code examples later on.

Most LLM frameworks follow a similar overall pattern, but each one defines its own components. In LangChain, the workflow looks roughly like what you see in <FigRef figs="1.1">Fig. 1.1</FigRef>. You start by pulling in text from different sources—files, databases, or websites—and wrapping it into `Document` objects. Those documents are often split into smaller chunks so they're easier to handle. Next, each chunk is passed through an embedding model, which turns the text into vectors that capture its meaning. Both the raw chunks and their embeddings are stored in a vector store, which lets you quickly retrieve the most relevant pieces of text based on similarity search.

</template>
<template #vi>

Tài liệu của LangChain rất đầy đủ, nhưng cách tốt nhất để thật sự hiểu nó vận hành ra sao là bắt tay vào xây. Mục này cho bạn cái nhìn tổng quan ở mức cao mà chúng ta sẽ còn quay lại trong các chương sau. Hãy coi đó như tấm bản đồ bạn mang theo khi lặn vào chi tiết và ví dụ code sau này.

Hầu hết framework LLM đều theo cùng một mô hình chung, nhưng mỗi framework định nghĩa thành phần riêng. Trong LangChain, workflow trông đại khái như <FigRef figs="1.1">Hình 1.1</FigRef>. Bạn bắt đầu bằng việc lấy text từ nhiều nguồn — file, cơ sở dữ liệu hay website — rồi gói thành các đối tượng `Document`. Các document này thường được chia thành những chunk (mẩu) nhỏ hơn cho dễ xử lý. Tiếp theo, mỗi chunk đi qua một embedding model (mô hình nhúng), biến text thành các vector nắm bắt ý nghĩa của nó. Cả chunk thô lẫn vector nhúng đều được lưu trong vector store, giúp bạn nhanh chóng truy hồi những đoạn text liên quan nhất dựa trên tìm kiếm tương đồng (similarity search).

</template>
</Parallel>

<figure id="fig-1-1" data-figs="1.1">
  <img src="/figs/ch01/fig-1-1.jpg" alt="Fig. 1.1 LangChain architecture" />
  <figcaption><strong>Fig. 1.1</strong> LangChain architecture: The Document Loader imports data, which the Text Splitter divides into chunks. These are vectorized by an Embedding Model, stored in a Vector Store, and retrieved through a Retriever for the LLM. The LLM Cache checks for prior requests to return cached responses, while the Output Parser formats the LLM's final response.<br><strong>Hình 1.1</strong> Kiến trúc LangChain: Document Loader nạp dữ liệu, Text Splitter chia thành các chunk. Các chunk được vector hóa bởi Embedding Model, lưu trong Vector Store rồi truy hồi qua Retriever cho LLM. LLM Cache kiểm tra các yêu cầu trước đó để trả đáp án đã lưu, còn Output Parser định dạng phản hồi cuối của LLM.</figcaption>
</figure>

<Parallel>
<template #en>

When an LLM app runs a task—say summarization or semantic search—it builds a prompt that combines the user's question with extra context. That context usually comes from document chunks pulled out of a vector store. Sometimes, though, you'll also want to bring in information from a graph database. Vector stores are still the backbone of most retrieval-augmented generation (RAG) workflows, but graph databases are becoming more common in apps that need to represent and reason about relationships between entities. LangChain already integrates with popular options like Neo4j, and it lets you use graph-based memory or planning components—features that are showing up more and more in advanced agent architectures.

</template>
<template #vi>

Khi một app LLM chạy một tác vụ — ví dụ tóm tắt hay tìm kiếm ngữ nghĩa (semantic search) — nó dựng một prompt kết hợp câu hỏi của người dùng với context bổ sung. Context này thường đến từ các chunk document lấy ra từ vector store. Tuy vậy, đôi khi bạn cũng muốn đưa thêm thông tin từ cơ sở dữ liệu đồ thị (graph database). Vector store vẫn là xương sống của hầu hết workflow tạo sinh tăng cường bằng truy hồi (RAG), nhưng graph database ngày càng phổ biến trong các app cần biểu diễn và suy luận về quan hệ giữa các thực thể. LangChain đã tích hợp sẵn các lựa chọn phổ biến như Neo4j, cho phép bạn dùng bộ nhớ hay thành phần lập kế hoạch dựa trên đồ thị — những tính năng xuất hiện ngày càng nhiều trong các kiến trúc agent nâng cao.

</template>
</Parallel>

<Parallel>
<template #en>

To make all of this easier to wire together, LangChain introduced the `Runnable` interface and the LangChain Expression Language (LCEL). These give you a clean, consistent way to chain components without writing piles of glue code. We'll go deeper into both later in this chapter.

It's also worth keeping in mind that LangChain's workflow isn't locked into a simple pipeline. You can arrange components as graphs to handle more complex, branching flows—a capability formalized in the LangGraph module. We'll dig into these patterns and architectural variations in the next section, where the bigger picture of LLM application design comes into focus.

</template>
<template #vi>

Để đấu nối mọi thứ dễ dàng hơn, LangChain giới thiệu giao diện `Runnable` và Ngôn ngữ biểu thức LangChain (LCEL). Chúng cho bạn cách xâu chuỗi các thành phần gọn gàng, nhất quán mà không phải viết đống code chắp vá. Chúng ta sẽ đi sâu vào cả hai ở phần sau của chương này.

Cũng cần nhớ rằng workflow của LangChain không bị khóa cứng vào một pipeline đơn giản. Bạn có thể sắp xếp các thành phần thành đồ thị (graph) để xử lý các luồng rẽ nhánh phức tạp hơn — khả năng được chính thức hóa trong mô-đun LangGraph. Chúng ta sẽ đào sâu các mẫu này và các biến thể kiến trúc ở mục tiếp theo, nơi bức tranh lớn của thiết kế ứng dụng LLM sẽ hiện rõ.

</template>
</Parallel>

<Parallel>
<template #en>

A detailed description of each component follows below (it references the numbering in <FigRef figs="1.1">Fig. 1.1</FigRef>):

- **Document loaders (1):** in LangChain, document loaders play a pivotal role by extracting data from various sources and transforming it into `Document` objects. These `Document`s serve as the fundamental entities processed within the system.
- **Text splitters (2):** as we'll discuss in upcoming chapters, text splitters are crucial for breaking down text from a data source into smaller `Document` instances or "chunks." This approach helps overcome the limitation of the maximum prompt size, also known as "context window". It's especially relevant in the ingestion phase of the Question & Answer use case, where the original text is split before being indexed with embeddings and stored in the vector database.
- **Document:** in LangChain, a `Document` is a fundamental data structure that encapsulates both content and metadata. It represents a unit of text—structured or unstructured—along with relevant contextual information. For example, the text extracted from a PDF file can be wrapped in a `Document` object, with metadata storing details like the source file name or page number. When working with larger texts, a Text Splitter can divide them into smaller segments, each represented as an individual `Document`, making it easier to process them in chunks.
- **Embedding models (3):** LangChain provides support for the most popular embedding models through convenient wrappers. These models are designed to capture the semantic meaning of text and convert it into numerical vectors.
- **Vector stores (4):** vector stores operate as specialized databases designed for the efficient retrieval of `Document` objects. These objects typically represent fragments or "chunks" of the original document, indexed based on their associated embeddings or vector-based semantic representations. This indexing allows for search queries to match the embeddings of the chunks against those of the query, retrieving the most similar embeddings and their related chunks. By ingesting `Document`s along with their associated embeddings, the vector store can serve as an offline knowledge base for proprietary data. LangChain is compatible with various popular vector stores.
- **Knowledge Graph databases:** although not a key component of the architecture, LangChain offers client wrappers for leading graph databases to facilitate Knowledge Graph functionality. These databases store entities and their relationships in a graph form.
- **Retrievers (5):** in LangChain, retrievers efficiently fetch data, often a list of `Document`s containing unstructured text, from indexed databases like vector stores. LangChain provides support for various retrievers, catering not only to vector stores but also to relational databases and more complex data stores, such as knowledge graph databases like Neo4j.
- **Prompts (6):** LangChain provides tools for defining prompt templates—reusable structures that can be dynamically filled with input to create prompt instances. These inputs may come from users or external sources such as vector stores. Once a prompt instance is fully constructed, it is sent to the Language Model (LLM) for processing. To improve prompt quality and guide the model's behavior, you can enhance templates by including examples, a technique often used in few-shot learning.
- **LLM Cache (7):** an optional component that improves performance and reduces costs by minimizing calls to the underlying LLM. It provides immediate answers to previously asked questions.
- **LLM / ChatModel (8):** this component acts as an interface to an LLM or a chat model built on an LLM. LangChain supports multiple LLMs and associated chat models, including those from OpenAI, Cohere, and HuggingFace. Additionally, LangChain supports a Fake LLM for unit testing purposes.
- **Output Parser (9):** this component transforms an LLM's natural language response into a structured format, such as JSON, making it easier for the LLM application to process.

</template>
<template #vi>

Dưới đây là mô tả chi tiết từng thành phần (đánh số theo <FigRef figs="1.1">Hình 1.1</FigRef>):

- **Document loader — bộ nạp tài liệu (1):** trong LangChain, document loader đóng vai trò then chốt khi trích xuất dữ liệu từ nhiều nguồn và biến thành các đối tượng `Document`. Các `Document` này là thực thể cơ bản được xử lý trong hệ thống.
- **Text splitter — bộ chia text (2):** như ta sẽ bàn trong các chương tới, text splitter rất quan trọng để tách text từ nguồn dữ liệu thành các thực thể `Document` nhỏ hơn, tức các "chunk". Cách này giúp vượt qua giới hạn kích thước prompt tối đa, còn gọi là "context window" (cửa sổ ngữ cảnh). Nó đặc biệt liên quan ở pha ingestion (nạp dữ liệu) của use case Hỏi đáp (Question & Answer), nơi text gốc được chia nhỏ trước khi đánh chỉ mục (index) bằng embedding rồi lưu vào cơ sở dữ liệu vector.
- **Document — tài liệu:** trong LangChain, `Document` là cấu trúc dữ liệu cơ bản gói gọn cả nội dung lẫn metadata. Nó biểu diễn một đơn vị text — có cấu trúc hay không — kèm thông tin ngữ cảnh liên quan. Ví dụ, text trích từ file PDF có thể gói trong đối tượng `Document`, với metadata lưu chi tiết như tên file nguồn hay số trang. Khi làm việc với text lớn, Text Splitter có thể chia chúng thành đoạn nhỏ hơn, mỗi đoạn là một `Document` riêng, giúp xử lý theo chunk dễ dàng hơn.
- **Embedding model — mô hình nhúng (3):** LangChain hỗ trợ hầu hết embedding model phổ biến thông qua các wrapper tiện lợi. Các mô hình này được thiết kế để nắm bắt ý nghĩa ngữ nghĩa của text và chuyển thành vector số.
- **Vector store — kho vector (4):** vector store hoạt động như cơ sở dữ liệu chuyên dụng cho việc truy hồi hiệu quả các đối tượng `Document`. Các đối tượng này thường là mảnh hay "chunk" của document gốc, được đánh chỉ mục theo embedding đi kèm, tức biểu diễn ngữ nghĩa dạng vector. Việc đánh chỉ mục này cho phép truy vấn tìm kiếm khớp embedding của các chunk với embedding của câu truy vấn, lấy ra những embedding tương đồng nhất cùng chunk liên quan. Bằng cách nạp các `Document` kèm embedding của chúng, vector store có thể đóng vai trò kho tri thức offline cho dữ liệu độc quyền. LangChain tương thích với nhiều vector store phổ biến.
- **Knowledge Graph database — cơ sở dữ liệu đồ thị tri thức:** dù không phải thành phần then chốt của kiến trúc, LangChain vẫn có các client wrapper cho những graph database hàng đầu để hỗ trợ chức năng Knowledge Graph (đồ thị tri thức). Các cơ sở dữ liệu này lưu thực thể và quan hệ giữa chúng dưới dạng đồ thị.
- **Retriever — bộ truy hồi (5):** trong LangChain, retriever tìm nạp dữ liệu hiệu quả — thường là danh sách các `Document` chứa text phi cấu trúc — từ các cơ sở dữ liệu đã đánh chỉ mục như vector store. LangChain hỗ trợ nhiều retriever, phục vụ không chỉ vector store mà cả cơ sở dữ liệu quan hệ lẫn kho dữ liệu phức tạp hơn như graph database (ví dụ Neo4j).
- **Prompt (6):** LangChain cung cấp công cụ định nghĩa prompt template — các cấu trúc tái dùng được, điền động input vào để tạo prompt instance (thể hiện prompt). Input này có thể đến từ người dùng hay nguồn ngoài như vector store. Khi prompt instance đã dựng xong, nó được gửi tới mô hình ngôn ngữ (LLM) để xử lý. Để nâng chất lượng prompt và dẫn dắt hành vi mô hình, bạn có thể bổ sung ví dụ vào template — kỹ thuật thường dùng trong few-shot learning (học few-shot).
- **LLM Cache — bộ nhớ đệm LLM (7):** thành phần tùy chọn giúp tăng hiệu năng và giảm chi phí bằng cách hạn chế gọi tới LLM bên dưới. Nó trả ngay đáp án cho những câu hỏi đã hỏi trước đó.
- **LLM / ChatModel (8):** thành phần này đóng vai trò giao diện tới LLM hay mô hình chat xây trên LLM. LangChain hỗ trợ nhiều LLM và chat model đi kèm, gồm các mô hình của OpenAI, Cohere và HuggingFace. Ngoài ra LangChain còn hỗ trợ Fake LLM phục vụ kiểm thử đơn vị (unit testing).
- **Output Parser — bộ phân tích đầu ra (9):** thành phần này biến phản hồi ngôn ngữ tự nhiên của LLM thành định dạng có cấu trúc như JSON, giúp ứng dụng LLM xử lý dễ dàng hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The components above can be organized into a chain or structured around agents:

- **Chain:** a composite arrangement guiding LangChain's processing workflow, customized for specific use cases and based on a sequence of the described components.
- **Agent:** this component manages a dynamic workflow, extending a sequential chain. The agent's processing is flexible and can adapt based on user input or component output. Resources in the dynamic workflow are called "tools" or "plugins" in most frameworks' documentation, and the collection of all tools is referred to as the "toolkit."

LangChain's comprehensive design supports three primary application types, which we'll examine in detail shortly: summarization and query services, chatbots, and agents. Although the framework can seem complex at first glance, the detailed explanations in upcoming chapters will break down each component and clear up any uncertainties.

</template>
<template #vi>

Các thành phần trên có thể tổ chức thành chain hoặc cấu trúc xoay quanh agent:

- **Chain — chuỗi:** cách sắp xếp tổng hợp dẫn dắt workflow xử lý của LangChain, tùy biến theo từng use case cụ thể và dựa trên một trình tự các thành phần đã mô tả.
- **Agent — tác tử:** thành phần này quản lý workflow động, mở rộng từ một chain tuần tự. Quá trình xử lý của agent linh hoạt, có thể thích ứng theo input người dùng hay output của thành phần. Các tài nguyên trong workflow động được gọi là "tool" (công cụ) hay "plugin" trong tài liệu của hầu hết framework, và tập hợp mọi tool được gọi là "toolkit" (bộ công cụ).

Thiết kế toàn diện của LangChain hỗ trợ ba loại ứng dụng chính mà ta sẽ xem xét kỹ ngay sau đây: dịch vụ tóm tắt và truy vấn, chatbot và agent. Dù framework thoạt nhìn có vẻ phức tạp, những giải thích chi tiết trong các chương tới sẽ mổ xẻ từng thành phần và gỡ bỏ mọi điều còn mơ hồ.

</template>
</Parallel>

## <span class="hh-en">1.2 LangChain core object model</span> <span class="hh-vi">1.2 Mô hình đối tượng lõi của LangChain</span>

<Parallel>
<template #en>

With a good understanding of LangChain's high-level architecture, we can now turn to its core object model for a clearer picture of how the framework operates. Gaining familiarity with the key objects and their interactions will significantly improve your ability to use LangChain effectively.

The object model is organized into class hierarchies, beginning with abstract base classes from which multiple concrete implementations are derived. <FigRef figs="1.2">Fig. 1.2</FigRef> provides a visual overview of the main class families used across various tasks, all centered around the `Document` entity. It illustrates how loaders generate `Document` objects, how splitters divide them into smaller segments, and how these are then passed into vector stores and retrievers for downstream processing.

</template>
<template #vi>

Đã nắm vững kiến trúc mức cao của LangChain, giờ ta chuyển sang mô hình đối tượng lõi để thấy rõ hơn framework vận hành ra sao. Quen thuộc với các đối tượng chính và cách chúng tương tác sẽ giúp bạn dùng LangChain hiệu quả hơn hẳn.

Mô hình đối tượng được tổ chức thành các phân cấp lớp, bắt đầu từ lớp cơ sở trừu tượng (abstract base class) rồi suy ra nhiều cài đặt cụ thể. <FigRef figs="1.2">Hình 1.2</FigRef> cho cái nhìn trực quan về các họ lớp chính dùng trong nhiều tác vụ, tất cả xoay quanh thực thể `Document`. Hình minh họa cách loader sinh đối tượng `Document`, splitter chia chúng thành đoạn nhỏ hơn, rồi các đoạn này được đưa vào vector store và retriever để xử lý tiếp.

</template>
</Parallel>

<Parallel>
<template #en>

As covered in section 1.1.1 on LangChain architecture, the primary classes include:

- `Document`
- `DocumentLoader`
- `TextSplitter`
- `VectorStore`
- `Retriever`

LangChain integrates with a wide variety of third-party tools and services across these components, offering great flexibility. You can find a full list of supported integrations in the official documentation. In addition, LangChain provides the LangChain Hub, a community-driven repository for discovering and sharing reusable components such as prompts, chains, and tools.

A key architectural feature shared by many of these components—from loaders to LLMs—is the `Runnable` interface. This common interface allows objects to be composed and chained together consistently, enabling highly modular workflows. We'll dive deeper into this feature, and into the LangChain Expression Language (LCEL), in a later section focused on building composable and expressive LLM pipelines.

</template>
<template #vi>

Như đã trình bày ở mục 1.1.1 về kiến trúc LangChain, các lớp chính gồm:

- `Document`
- `DocumentLoader`
- `TextSplitter`
- `VectorStore`
- `Retriever`

LangChain tích hợp với rất nhiều công cụ và dịch vụ bên thứ ba trên khắp các thành phần này, mang lại sự linh hoạt lớn. Bạn có thể xem danh sách đầy đủ các tích hợp được hỗ trợ trong tài liệu chính thức. Ngoài ra LangChain còn có LangChain Hub — kho lưu trữ do cộng đồng đóng góp để khám phá và chia sẻ các thành phần tái dùng như prompt, chain và tool.

Một đặc điểm kiến trúc quan trọng mà nhiều thành phần này dùng chung — từ loader đến LLM — là giao diện `Runnable`. Giao diện chung này cho phép các đối tượng ghép nối và xâu chuỗi nhất quán, tạo nên những workflow có tính mô-đun rất cao. Chúng ta sẽ đào sâu tính năng này cùng Ngôn ngữ biểu thức LangChain (LCEL) ở một mục sau, tập trung vào việc xây pipeline LLM ghép nối được và giàu biểu đạt.

</template>
</Parallel>

<figure id="fig-1-2" data-figs="1.2">
  <img src="/figs/ch01/fig-1-2.jpg" alt="Fig. 1.2 Object model around the Document entity" />
  <figcaption><strong>Fig. 1.2</strong> Object model of classes associated with the Document core entity, including Document loaders (which create Document objects), splitters (which create a list of Document objects), vector stores (which store Document objects in vector stores) and retrievers (which retrieve Document objects from vector stores and other sources).<br><strong>Hình 1.2</strong> Mô hình đối tượng của các lớp gắn với thực thể lõi Document, gồm Document loader (tạo đối tượng Document), splitter (tạo danh sách đối tượng Document), vector store (lưu đối tượng Document trong kho vector) và retriever (truy hồi đối tượng Document từ kho vector và các nguồn khác).</figcaption>
</figure>

<Parallel>
<template #en>

In <FigRef figs="1.3">Fig. 1.3</FigRef>, you can see the object model related to Language Models, including `PromptTemplate` and `PromptValue`. This figure illustrates how these classes connect to the LLM interface, exposing a somewhat more complex hierarchy than the classes presented earlier.

Now that you've reviewed LangChain's architecture and object model, let's pause and explore the types of applications you can build with it.

</template>
<template #vi>

Trong <FigRef figs="1.3">Hình 1.3</FigRef>, bạn có thể thấy mô hình đối tượng liên quan đến Language Model, gồm `PromptTemplate` và `PromptValue`. Hình này minh họa cách các lớp ấy kết nối tới giao diện LLM, cho thấy một phân cấp hơi phức tạp hơn các lớp đã trình bày trước đó.

Đã ôn lại kiến trúc và mô hình đối tượng của LangChain, giờ ta hãy dừng một nhịp để khám phá các loại ứng dụng bạn có thể xây bằng nó.

</template>
</Parallel>

<figure id="fig-1-3" data-figs="1.3">
  <img src="/figs/ch01/fig-1-3.jpg" alt="Fig. 1.3 Object model around Language Models" />
  <figcaption><strong>Fig. 1.3</strong> Object model of classes associated with Language Models, including Prompt Templates and Prompt Values.<br><strong>Hình 1.3</strong> Mô hình đối tượng của các lớp gắn với Language Model, gồm Prompt Template và Prompt Value.</figcaption>
</figure>
