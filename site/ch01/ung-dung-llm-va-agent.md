---
title: "1.3 Building LLM Applications and AI Agents"
description: "Ba họ ứng dụng LLM: engine tóm tắt và hỏi đáp, chatbot hội thoại và AI agent đa bước."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Giới thiệu LangChain</span><span class=\"nav-en\">Introducing LangChain</span></span>"
  link: "/ch01/gioi-thieu-langchain"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Use case và thích ứng LLM</span><span class=\"nav-en\">Use Cases and Adapting LLMs</span></span>"
  link: "/ch01/use-case-va-thich-ung-llm"
---

# <span class="hh-en">1.3 Building LLM Applications and AI Agents</span> <span class="hh-vi">1.3 Xây dựng ứng dụng LLM và AI Agent</span>

<Parallel>
<template #en>

LLMs are great at handling natural language—they can understand text, generate it, and pull out information when you need it. That makes them useful for all kinds of applications: summarization, translation, sentiment analysis, semantic search, chatbots and code generation. Because of this range, you'll now see LLMs showing up in fields as varied as education, healthcare, law, and finance.

Even with all these different use cases, most LLM apps end up looking pretty similar under the hood. They take in natural language input, work with unstructured data, pull in extra context from one or more sources, and then package everything into a prompt for the model to process.

From a high level, these applications generally fall into three main categories:

- **LLM-based applications or engines** – systems that provide a specific capability such as summarization, search, or content generation.
- **Chatbots** – conversational interfaces that maintain context over multiple exchanges.
- **AI agents** – autonomous or semi-autonomous systems that use LLMs to plan and execute multi-step tasks, often interacting with external tools or APIs.

We'll examine each of these categories in turn before exploring how LangChain supports their development—starting with LLM-based applications and engines.

</template>
<template #vi>

LLM rất giỏi xử lý ngôn ngữ tự nhiên — hiểu text, sinh text và moi thông tin khi bạn cần. Nhờ đó chúng hữu ích cho đủ loại ứng dụng: tóm tắt, dịch thuật, phân tích cảm xúc (sentiment analysis), tìm kiếm ngữ nghĩa (semantic search), chatbot và sinh code. Cũng vì sự đa dạng này mà giờ đây bạn thấy LLM xuất hiện trong những lĩnh vực khác nhau như giáo dục, y tế, luật và tài chính.

Dù use case khác nhau, hầu hết app LLM đều khá giống nhau dưới lớp vỏ: nhận input ngôn ngữ tự nhiên, làm việc với dữ liệu phi cấu trúc, lấy thêm context từ một hay nhiều nguồn rồi gói mọi thứ thành prompt cho mô hình xử lý.

Nhìn ở mức cao, các ứng dụng này thường rơi vào ba nhóm chính:

- **Ứng dụng hay engine dùng LLM (LLM-based application/engine)** – hệ thống cung cấp một năng lực cụ thể như tóm tắt, tìm kiếm hay sinh nội dung.
- **Chatbot** – giao diện hội thoại duy trì context qua nhiều lượt trao đổi.
- **AI agent** – hệ thống tự động hoặc bán tự động, dùng LLM để lập kế hoạch và thực thi tác vụ nhiều bước, thường tương tác với công cụ hay API ngoài.

Chúng ta sẽ lần lượt xem xét từng nhóm trước khi khám phá LangChain hỗ trợ phát triển chúng ra sao — bắt đầu với ứng dụng và engine dùng LLM.

</template>
</Parallel>

## <span class="hh-en">1.3.1 LLM-based applications: summarization and Q&A engines</span> <span class="hh-vi">1.3.1 Ứng dụng dựa trên LLM: engine tóm tắt và hỏi đáp</span>

<Parallel>
<template #en>

An LLM-based engine acts as a backend tool that handles specific natural language requests for other systems. For example, a summarization engine condenses lengthy text passages into concise summaries. These summaries can be returned immediately to the client or stored in a database for later use by other applications, as shown in <FigRef figs="1.4">Fig. 1.4</FigRef>.

</template>
<template #vi>

Một engine dùng LLM đóng vai trò công cụ backend, xử lý các yêu cầu ngôn ngữ tự nhiên cụ thể cho những hệ thống khác. Ví dụ, engine tóm tắt (summarization engine) nén những đoạn text dài thành bản tóm tắt súc tích. Các bản tóm tắt này có thể trả ngay cho client hoặc lưu vào cơ sở dữ liệu để ứng dụng khác dùng sau, như minh họa trong <FigRef figs="1.4">Hình 1.4</FigRef>.

</template>
</Parallel>

<figure id="fig-1-4" data-figs="1.4">
  <img src="/figs/ch01/fig-1-4.jpg" alt="Fig. 1.4 Summarization engine" />
  <figcaption><strong>Fig. 1.4</strong> A summarization engine efficiently summarizes and stores content from large volumes of text and can be invoked by other systems through REST API.<br><strong>Hình 1.4</strong> Engine tóm tắt tóm gọn và lưu trữ hiệu quả nội dung từ khối lượng text lớn, các hệ thống khác có thể gọi nó qua REST API.</figcaption>
</figure>

<Parallel>
<template #en>

Summarization engines are often deployed as shared services, typically exposed through a REST API so multiple systems can call them on demand. Another common type is the Question & Answer (Q&A) engine, which answers user queries against a knowledge base. A Q&A engine works in two phases: ingestion and query.

In the ingestion phase, the engine builds its knowledge base by pulling in text, splitting it into chunks, and converting those chunks into embeddings—mathematical vectors that capture meaning. Both the embeddings and the original chunks are stored in a vector store for efficient retrieval. Don't worry if "embedding model" or "vector store" sound unfamiliar; we'll cover them in detail later. For now, just think of this step as transforming raw text into a searchable representation.

</template>
<template #vi>

Engine tóm tắt thường được triển khai như dịch vụ dùng chung, điển hình là mở qua REST API để nhiều hệ thống gọi khi cần. Một loại phổ biến khác là engine Hỏi đáp (Question & Answer, Q&A), trả lời truy vấn của người dùng dựa trên kho tri thức. Engine Q&A vận hành theo hai pha: ingestion (nạp dữ liệu) và query (truy vấn).

Ở pha ingestion, engine dựng kho tri thức bằng cách lấy text vào, chia thành chunk rồi chuyển các chunk thành embedding — những vector toán học nắm bắt ý nghĩa. Cả embedding lẫn chunk gốc đều lưu trong vector store để truy hồi hiệu quả. Đừng lo nếu "embedding model" hay "vector store" nghe còn lạ; ta sẽ bàn kỹ sau. Còn bây giờ, bạn chỉ cần hình dung bước này như việc biến text thô thành dạng biểu diễn tìm kiếm được.

</template>
</Parallel>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

Embeddings are vector representations of words, tokens, or larger text units—such as sentences, paragraphs, or document chunks—mapped into a continuous, high-dimensional space (typically with hundreds or thousands of dimensions). These vectors capture semantic and syntactic relationships, allowing language models to understand meaning, context, and similarity. Embeddings are learned during the pre-training phase, where models are trained on large-scale text corpora to predict tokens based on surrounding context. By encoding both individual words and broader semantic meaning, embeddings enable more effective reasoning, retrieval, and language understanding.

</template>
<template #vi>

Embedding là biểu diễn vector của từ, token hay đơn vị text lớn hơn — như câu, đoạn văn hay chunk document — được ánh xạ vào một không gian liên tục nhiều chiều (thường hàng trăm đến hàng nghìn chiều). Các vector này nắm bắt quan hệ ngữ nghĩa và cú pháp, giúp mô hình ngôn ngữ hiểu ý nghĩa, ngữ cảnh và độ tương đồng. Embedding được học trong pha pre-training (tiền huấn luyện), khi mô hình huấn luyện trên kho text khổng lồ để đoán token dựa trên ngữ cảnh xung quanh. Nhờ mã hóa cả từng từ riêng lẻ lẫn ý nghĩa ngữ nghĩa rộng hơn, embedding giúp suy luận, truy hồi và hiểu ngôn ngữ hiệu quả hơn.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

In the query phase, the engine takes a user's question, turns it into an embedding using the same model, and performs a semantic search over the vector store. The most relevant chunks are retrieved and combined with the original question to form a prompt, which is then sent to the LLM. The model uses both the question and the retrieved context to generate an accurate, grounded answer.

This workflow is known as Retrieval-Augmented Generation (RAG), shown in <FigRef figs="1.5">Fig. 1.5</FigRef>. RAG has quickly become a cornerstone of modern LLM applications, and we'll spend three full chapters (8, 9, and 10) diving into advanced techniques for making it more powerful and reliable.

</template>
<template #vi>

Ở pha query, engine lấy câu hỏi của người dùng, biến thành embedding bằng cùng mô hình đó rồi tìm kiếm ngữ nghĩa trên vector store. Những chunk liên quan nhất được truy hồi và kết hợp với câu hỏi gốc thành một prompt, gửi tới LLM. Mô hình dùng cả câu hỏi lẫn context truy hồi được để sinh đáp án chính xác, có căn cứ (grounded).

Workflow này gọi là Retrieval-Augmented Generation (RAG), minh họa trong <FigRef figs="1.5">Hình 1.5</FigRef>. RAG đã nhanh chóng thành nền tảng của các ứng dụng LLM hiện đại, và chúng ta sẽ dành trọn ba chương (8, 9 và 10) để đào sâu các kỹ thuật nâng cao giúp nó mạnh mẽ và tin cậy hơn.

</template>
</Parallel>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

Retrieval-Augmented Generation (RAG) is a design pattern where the LLM's text "generation" is "augmented" by incorporating additional context, "retrieved" from a local knowledge base—often stored in a vector store—at query time.

</template>
<template #vi>

Retrieval-Augmented Generation (RAG) là một mẫu thiết kế, trong đó việc "sinh" (generation) text của LLM được "tăng cường" (augmented) bằng cách đưa thêm context, "truy hồi" (retrieved) từ kho tri thức cục bộ — thường lưu trong vector store — ngay tại lúc truy vấn.

</template>
</Parallel>

</CalloutBox>

<figure id="fig-1-5" data-figs="1.5">
  <img src="/figs/ch01/fig-1-5.jpg" alt="Fig. 1.5 Q&A engine with RAG design" />
  <figcaption><strong>Fig. 1.5</strong> A Q&A engine implemented with RAG design: an LLM query engine stores domain-specific document information in a vector store. When an external system sends a query, it converts the natural language question into its embeddings (or vector) representation, retrieves the related documents from the vector store, and then gives the LLM the information it needs to craft a natural language response.<br><strong>Hình 1.5</strong> Engine Q&A cài đặt theo thiết kế RAG: engine truy vấn LLM lưu thông tin tài liệu theo miền trong vector store. Khi hệ thống ngoài gửi truy vấn tới, nó chuyển câu hỏi ngôn ngữ tự nhiên thành biểu diễn embedding (vector), truy hồi các document liên quan từ vector store rồi cung cấp cho LLM thông tin cần thiết để soạn câu trả lời bằng ngôn ngữ tự nhiên.</figcaption>
</figure>

<Parallel>
<template #en>

LangChain makes it straightforward to build engines like question-answering systems by giving you modular components out of the box: document loaders, text splitters, embedding models, vector stores, and retrievers. You can snap these together with minimal boilerplate, which means you spend more time on your application's logic and less time wrestling with low-level details. Later in the book, we'll look at how to evaluate and choose among different embedding models and vector stores. LangChain supports many popular options, so you can mix and match without getting locked into a single vendor.

Engines aren't limited to Q&A. They can also call external tools by running predefined sequences of steps, often called chains. For example, an engine handling a user request might convert natural language instructions into API calls, pull data from outside systems, and then use an LLM to interpret and present the results in a clean, human-readable format.

At their core, these engines are designed for system-level work: automating processes, processing data intelligently, and stitching together different platforms. They simplify workflows that involve natural language by handling the messy parts—retrieval, transformation, orchestration—so you don't have to.

But once a human is directly interacting with the system in real time, the game changes. At that point, the engine takes on a conversational role, shifting from pure automation into dialogue. This is where chatbots come into play.

</template>
<template #vi>

LangChain giúp việc xây các engine như hệ thống hỏi đáp trở nên thẳng tuột nhờ sẵn các thành phần mô-đun: document loader, text splitter, embedding model, vector store và retriever. Bạn có thể ráp chúng lại với nhau mà gần như không cần code rập khuôn, nghĩa là dành nhiều thời gian hơn cho logic ứng dụng và bớt vật lộn với chi tiết cấp thấp. Ở phần sau của sách, ta sẽ xem cách đánh giá và lựa chọn giữa các embedding model và vector store khác nhau. LangChain hỗ trợ nhiều lựa chọn phổ biến, nên bạn có thể phối hợp tùy ý mà không bị khóa vào một nhà cung cấp duy nhất.

Engine không chỉ giới hạn ở Q&A. Chúng còn có thể gọi công cụ ngoài bằng cách chạy các trình tự bước định sẵn, thường gọi là chain. Ví dụ, một engine xử lý yêu cầu người dùng có thể chuyển chỉ dẫn ngôn ngữ tự nhiên thành lệnh gọi API, lấy dữ liệu từ hệ thống ngoài rồi dùng LLM diễn giải và trình bày kết quả dưới dạng gọn gàng, dễ đọc.

Về cốt lõi, các engine này được thiết kế cho công việc ở tầng hệ thống: tự động hóa quy trình, xử lý dữ liệu thông minh và khâu nối các nền tảng khác nhau. Chúng đơn giản hóa những workflow dính tới ngôn ngữ tự nhiên bằng cách gánh hết phần lắt léo — truy hồi, biến đổi, điều phối — để bạn khỏi phải lo.

Nhưng một khi con người trực tiếp tương tác với hệ thống theo thời gian thực, cuộc chơi thay đổi. Lúc đó engine mang thêm vai trò hội thoại, chuyển từ tự động hóa thuần túy sang đối thoại. Đó chính là lúc chatbot lên sân khấu.

</template>
</Parallel>

## <span class="hh-en">1.3.2 LLM-based chatbots</span> <span class="hh-vi">1.3.2 Chatbot dựa trên LLM</span>

<Parallel>
<template #en>

An LLM-based chatbot acts as an intelligent assistant, enabling ongoing, natural conversations with a language model. Unlike simple question–answer scripts, these systems aim to keep interactions both useful and safe. They rely heavily on prompt design: clear instructions shape the model's behavior and help prevent irrelevant, inaccurate, or unsafe replies. Modern chat APIs—such as those from OpenAI—support role-based messaging formats (system, user, assistant), which let you define an assistant's persona and enforce consistent behavior across a conversation.

To improve accuracy, chatbots often pull in factual context from local knowledge sources like vector stores. This lets them blend conversational fluency with domain-specific grounding, so the answers aren't just smooth but also relevant and reliable.

A key strength of chatbots is conversation memory. By tracking earlier turns, they can keep responses coherent and personalized. This memory is limited by the model's context window. Larger windows help, but many systems still compress or summarize conversation history to stay within limits—and to manage cost.

</template>
<template #vi>

Một chatbot dùng LLM đóng vai trò trợ lý thông minh, giúp duy trì cuộc trò chuyện liên tục, tự nhiên với mô hình ngôn ngữ. Khác với kịch bản hỏi–đáp đơn giản, các hệ thống này hướng tới tương tác vừa hữu ích vừa an toàn. Chúng phụ thuộc nhiều vào thiết kế prompt: chỉ dẫn rõ ràng định hình hành vi mô hình và giúp tránh câu trả lời lạc đề, thiếu chính xác hay thiếu an toàn. Các chat API hiện đại — như của OpenAI — hỗ trợ định dạng nhắn tin theo vai (role: system, user, assistant), cho phép bạn định nghĩa persona (tính cách) của trợ lý và ép hành vi nhất quán xuyên suốt cuộc trò chuyện.

Để tăng độ chính xác, chatbot thường lấy thêm context thực tế từ nguồn tri thức cục bộ như vector store. Nhờ đó chúng pha trộn sự trôi chảy trong hội thoại với căn cứ theo miền chuyên biệt, khiến đáp án không chỉ mượt mà mà còn đúng trọng tâm và đáng tin.

Một điểm mạnh then chốt của chatbot là bộ nhớ hội thoại (conversation memory). Nhờ theo dõi các lượt trao đổi trước đó, chúng giữ câu trả lời mạch lạc và mang tính cá nhân. Bộ nhớ này bị giới hạn bởi context window của mô hình. Cửa sổ lớn hơn thì đỡ hơn, nhưng nhiều hệ thống vẫn nén hoặc tóm tắt lịch sử hội thoại để nằm trong giới hạn — và để kiểm soát chi phí.

</template>
</Parallel>

<Parallel>
<template #en>

LLM-based chatbots are usually specialized for tasks such as summarization, question answering, or translation. They can either respond directly to user input or combine it with stored knowledge. For example, the architecture of a summarization chatbot (<FigRef figs="1.6">Fig. 1.6</FigRef>) builds on a basic summarization engine, but adds dialogue management and context-awareness layers.

</template>
<template #vi>

Chatbot dùng LLM thường chuyên biệt cho các tác vụ như tóm tắt, hỏi đáp hay dịch thuật. Chúng có thể trả lời trực tiếp input người dùng hoặc kết hợp input với tri thức đã lưu. Ví dụ, kiến trúc của một chatbot tóm tắt (<FigRef figs="1.6">Hình 1.6</FigRef>) xây trên engine tóm tắt cơ bản, nhưng bổ sung thêm tầng quản lý hội thoại (dialogue management) và tầng nhận biết ngữ cảnh (context-awareness).

</template>
</Parallel>

<figure id="fig-1-6" data-figs="1.6">
  <img src="/figs/ch01/fig-1-6.jpg" alt="Fig. 1.6 Summarization chatbot" />
  <figcaption><strong>Fig. 1.6</strong> A summarization chatbot has some similarities with a summarization engine, but it offers an interactive experience where the LLM and the user can work together to fine-tune and improve the results.<br><strong>Hình 1.6</strong> Chatbot tóm tắt có vài điểm giống engine tóm tắt, nhưng mang lại trải nghiệm tương tác nơi LLM và người dùng cùng nhau tinh chỉnh và cải thiện kết quả.</figcaption>
</figure>

<Parallel>
<template #en>

The crucial difference between a summarization engine and a summarization chatbot is interactivity. A chatbot lets you refine responses in real time: if you want a shorter or more casual summary, you can just ask, as illustrated in the sequence diagram in <FigRef figs="1.7">Fig. 1.7</FigRef>.

</template>
<template #vi>

Điểm khác biệt cốt yếu giữa engine tóm tắt và chatbot tóm tắt là tính tương tác. Chatbot cho bạn tinh chỉnh câu trả lời theo thời gian thực: muốn bản tóm tắt ngắn hơn hay thân mật hơn, bạn chỉ cần nói, như minh họa trong biểu đồ trình tự (sequence diagram) ở <FigRef figs="1.7">Hình 1.7</FigRef>.

</template>
</Parallel>

<figure id="fig-1-7" data-figs="1.7">
  <img src="/figs/ch01/fig-1-7.jpg" alt="Fig. 1.7 Chatbot sequence diagram" />
  <figcaption><strong>Fig. 1.7</strong> Sequence diagram that outlines how a user interacts with an LLM through a chatbot to create a more concise summary.<br><strong>Hình 1.7</strong> Biểu đồ trình tự phác thảo cách người dùng tương tác với LLM qua chatbot để tạo bản tóm tắt súc tích hơn.</figcaption>
</figure>

<Parallel>
<template #en>

This back-and-forth makes the process collaborative—producing answers that feel more tailored and context-aware. In the next chapter, we'll explore techniques like role instructions, few-shot examples, and advanced prompt engineering to give you more control over chatbot behavior and output.

</template>
<template #vi>

Sự qua lại này khiến quá trình mang tính cộng tác — cho ra đáp án hợp gu và bám ngữ cảnh hơn. Trong chương tiếp theo, ta sẽ khám phá các kỹ thuật như chỉ dẫn theo vai (role instruction), ví dụ few-shot và prompt engineering nâng cao để bạn kiểm soát hành vi và đầu ra của chatbot tốt hơn.

</template>
</Parallel>

## <span class="hh-en">1.3.3 AI agents</span> <span class="hh-vi">1.3.3 AI agent</span>

<Parallel>
<template #en>

An AI agent is a system that works with a large language model (LLM) to carry out multi-step tasks—often involving multiple data sources, branching logic, and adaptive decision-making. Unlike simple pipelines, agents can operate with a degree of independence: they follow the constraints you set, but they make choices about what to do next.

At each step, the agent consults the LLM to decide which tools to use, runs those tools, and processes the results before moving on. This loop continues until the agent produces a complete solution. In practice, that might mean pulling information from both structured sources (like databases or APIs) and unstructured ones (like documents or web pages), combining the results, and presenting them in a coherent format.

Consider this example: a tour operator uses an AI agent to generate holiday packages based on natural language requests from a booking website. As shown in <FigRef figs="1.8">Fig. 1.8</FigRef>, the process could look like this:

1. The agent sends a prompt to the LLM asking it to choose the most relevant tools for the request—for example, flight, hotel, and car rental providers; weather forecast services; and internal holiday deals databases.
2. Guided by a developer-crafted prompt listing available tools and their descriptions, the LLM selects the appropriate ones and generates the required queries—such as SQL for the holiday deals database or REST API calls for external providers.
3. The agent executes the queries, gathers the results, and sends another prompt to the LLM containing both the original holiday request and the collected data.
4. The LLM responds with a summarized holiday plan that includes all bookings, which the agent then returns to the booking website.

</template>
<template #vi>

AI agent là một hệ thống phối hợp với mô hình ngôn ngữ lớn (LLM) để thực hiện tác vụ nhiều bước — thường dính tới nhiều nguồn dữ liệu, logic rẽ nhánh và ra quyết định thích ứng. Khác với pipeline đơn giản, agent có thể vận hành với một mức độ độc lập nhất định: tuân theo ràng buộc bạn đặt ra, nhưng tự quyết định bước tiếp theo làm gì.

Ở mỗi bước, agent hỏi ý LLM để chọn tool nào cần dùng, chạy các tool đó rồi xử lý kết quả trước khi đi tiếp. Vòng lặp này tiếp diễn cho tới khi agent cho ra lời giải hoàn chỉnh. Trên thực tế, điều đó có thể nghĩa là lấy thông tin từ cả nguồn có cấu trúc (như cơ sở dữ liệu hay API) lẫn nguồn phi cấu trúc (như tài liệu hay trang web), kết hợp kết quả rồi trình bày dưới dạng mạch lạc.

Hãy xét ví dụ này: một công ty lữ hành dùng AI agent để tạo gói du lịch (holiday package) dựa trên yêu cầu ngôn ngữ tự nhiên từ website đặt tour. Như minh họa trong <FigRef figs="1.8">Hình 1.8</FigRef>, quá trình có thể diễn ra như sau:

1. Agent gửi một prompt tới LLM, nhờ chọn những tool liên quan nhất cho yêu cầu — ví dụ nhà cung cấp vé máy bay, khách sạn, thuê xe; dịch vụ dự báo thời tiết; và cơ sở dữ liệu deal du lịch nội bộ.
2. Dựa vào prompt do lập trình viên soạn sẵn liệt kê các tool khả dụng cùng mô tả, LLM chọn tool phù hợp và sinh truy vấn cần thiết — như câu SQL cho cơ sở dữ liệu deal du lịch hay lệnh gọi REST API cho nhà cung cấp ngoài.
3. Agent thực thi các truy vấn, gom kết quả rồi gửi thêm một prompt nữa tới LLM chứa cả yêu cầu du lịch gốc lẫn dữ liệu đã thu thập.
4. LLM trả về kế hoạch du lịch tóm tắt gồm mọi booking, và agent chuyển lại cho website đặt tour.

</template>
</Parallel>

<figure id="fig-1-8" data-figs="1.8">
  <img src="/figs/ch01/fig-1-8.jpg" alt="Fig. 1.8 AI agent holiday package workflow" />
  <figcaption><strong>Fig. 1.8</strong> Workflow of an AI agent tasked with assembling holiday packages: An external client system sends a customized holiday request in natural language. The agent prompts the LLM to select tools and formulate queries in technology-specific formats. The agent executes the queries, gathers the results, and sends them back to the LLM, along with the original request, to obtain a comprehensive holiday package summary. Finally, the agent forwards the summarized package to the client system.<br><strong>Hình 1.8</strong> Workflow của AI agent được giao ráp gói du lịch: hệ thống client ngoài gửi yêu cầu du lịch tùy chỉnh bằng ngôn ngữ tự nhiên. Agent ra prompt cho LLM để chọn tool và soạn truy vấn theo đúng định dạng từng công nghệ. Agent thực thi truy vấn, gom kết quả rồi gửi lại cho LLM cùng yêu cầu gốc để có bản tóm tắt gói du lịch đầy đủ. Cuối cùng agent chuyển gói đã tóm tắt cho hệ thống client.</figcaption>
</figure>

<CalloutBox type="note">

<Parallel compact>
<template #en>

The workflow can involve multiple iterations between the agent and the LLM before producing a final output—such as a complete holiday plan. Also, the architecture shown in <FigRef figs="1.8">Fig. 1.8</FigRef> is only one of the possible ones. An alternative design could be based on a set of more granular agents coordinated by a supervisor agent at the top. We'll explore these designs in chapters 11, 12 and 13. In high-stakes domains like finance or healthcare, it's common to include a human-in-the-loop step. This ensures that a human can review and validate critical actions—such as approving a financial transaction or confirming a complex medical recommendation—before finalizing them. In the holiday planning example, the agent could be programmed to pause and request human approval of the proposed itinerary before sending it to the client, adding an extra layer of oversight and trust. LangChain's agent framework also allows developers to incorporate human validation steps as part of the toolchain.

</template>
<template #vi>

Workflow có thể cần nhiều vòng lặp qua lại giữa agent và LLM trước khi cho ra output cuối — như một kế hoạch du lịch hoàn chỉnh. Ngoài ra, kiến trúc trong <FigRef figs="1.8">Hình 1.8</FigRef> chỉ là một trong các phương án khả thi. Một thiết kế khác có thể dựa trên tập hợp các agent nhỏ hơn, do một supervisor agent (agent giám sát) ở trên điều phối. Ta sẽ khám phá các thiết kế này trong chương 11, 12 và 13. Trong những miền rủi ro cao như tài chính hay y tế, người ta thường đưa thêm bước human-in-the-loop (con người trong vòng lặp). Điều này đảm bảo con người có thể rà soát và phê duyệt các hành động trọng yếu — như duyệt giao dịch tài chính hay xác nhận khuyến nghị y khoa phức tạp — trước khi chốt. Trong ví dụ lập kế hoạch du lịch, agent có thể được lập trình để dừng lại và xin người phê duyệt lịch trình đề xuất trước khi gửi cho client, thêm một lớp giám sát và niềm tin. Framework agent của LangChain cũng cho phép lập trình viên đưa các bước thẩm định của con người vào toolchain (chuỗi công cụ).

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

There's been a surge of interest in AI agents, and major players like OpenAI, Google, and Amazon have all released agent SDKs to encourage developers and companies to adopt the approach. LangChain's agent framework—especially with the introduction of LangGraph—is built to handle these multi-step, multi-tool workflows in a modular, controlled way.

LangGraph provides pre-built agent and orchestrator classes, along with ready-to-use tool integrations, so you don't have to reinvent the wheel. Between Chapters 11 and 13, you'll get hands-on experience building advanced agents with LangGraph, learning how to design, orchestrate, and refine them in practice.

In many ways, an AI agent represents the most advanced form of LLM application. It leverages the full spectrum of LLM capabilities—understanding, generating, and reasoning over text—to drive complex, automated workflows. Agents dynamically select and use multiple tools, guided by prompts you design, making them powerful across industries like finance, healthcare, and logistics where multi-step reasoning and data integration are essential.

</template>
<template #vi>

Mối quan tâm dành cho AI agent đang bùng nổ, và các ông lớn như OpenAI, Google, Amazon đều đã phát hành agent SDK để khuyến khích lập trình viên và doanh nghiệp theo cách tiếp cận này. Framework agent của LangChain — nhất là từ khi có LangGraph — được xây để xử lý các workflow nhiều bước, nhiều tool này một cách mô-đun và có kiểm soát.

LangGraph cung cấp sẵn các lớp agent và orchestrator (bộ điều phối) dựng trước cùng tích hợp tool dùng ngay, nên bạn không phải phát minh lại bánh xe. Từ chương 11 đến 13, bạn sẽ trực tiếp thực hành xây agent nâng cao bằng LangGraph, học cách thiết kế, điều phối và tinh chỉnh chúng trong thực tế.

Theo nhiều nghĩa, AI agent là dạng ứng dụng LLM tiên tiến nhất. Nó tận dụng toàn bộ phổ năng lực của LLM — hiểu, sinh và suy luận trên text — để vận hành các workflow tự động phức tạp. Agent tự động chọn và dùng nhiều tool theo sự dẫn dắt của prompt do bạn thiết kế, khiến chúng đầy sức mạnh trong các ngành như tài chính, y tế và logistics, nơi suy luận nhiều bước và tích hợp dữ liệu là thiết yếu.

</template>
</Parallel>

<Parallel>
<template #en>

Interest in agents has accelerated with the introduction of the Model Context Protocol (MCP) by Anthropic. MCP defines a standard way for services to expose tools through MCP servers, which agents can then access via MCP clients as easily as if they were local components. This shifts the integration burden to the service itself, letting developers focus on building capable agents rather than writing and maintaining custom connectors. Since its release in late 2024, MCP has quickly become a de facto standard—adopted by major LLM providers like OpenAI and Google—and thousands of tools are now available through public MCP portals.

We'll dive into MCP in Chapter 13, where you'll learn the protocol, explore the ecosystem in practice, and build your own MCP server that can plug directly into an agent application.

Now that you've seen LangChain's purpose, architecture, and the core application types it supports, I encourage you to try out LangChain using the Jupyter notebook described in Appendix A. It's a quick way to get a feel for the framework before we dive deeper!

</template>
<template #vi>

Mối quan tâm với agent còn tăng tốc nhờ sự ra đời của Model Context Protocol (MCP, giao thức ngữ cảnh mô hình) do Anthropic giới thiệu. MCP định nghĩa cách chuẩn để các dịch vụ mở tool ra ngoài thông qua MCP server, và agent có thể truy cập chúng qua MCP client dễ dàng như thể đó là thành phần cục bộ. Việc này chuyển gánh nặng tích hợp sang chính phía dịch vụ, để lập trình viên tập trung xây agent giỏi thay vì viết và bảo trì các bộ nối tùy chỉnh. Từ khi ra mắt cuối năm 2024, MCP đã nhanh chóng thành chuẩn thực tế (de facto standard) — được các nhà cung cấp LLM lớn như OpenAI và Google áp dụng — và hàng nghìn tool hiện đã có mặt trên các cổng MCP công cộng.

Chúng ta sẽ lặn sâu vào MCP ở chương 13, nơi bạn học giao thức, khám phá hệ sinh thái trong thực tế và tự xây một MCP server cắm thẳng được vào ứng dụng agent.

Giờ bạn đã thấy mục đích, kiến trúc của LangChain cùng các loại ứng dụng lõi mà nó hỗ trợ, tôi khuyến khích bạn trải nghiệm LangChain bằng Jupyter notebook mô tả trong Phụ lục A. Đó là cách nhanh để cảm nhận framework trước khi ta lặn sâu hơn!

</template>
</Parallel>
