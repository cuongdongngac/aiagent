---
title: "Chapter 6: RAG Fundamentals with Chroma DB"
description: "Tìm kiếm ngữ nghĩa, chatbot Q&A cơ bản và mẫu thiết kế RAG hai giai đoạn."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chuyển đổi sang LangGraph</span><span class=\"nav-en\">Moving to LangGraph</span></span>"
  link: "/ch05/langgraph-chuyen-doi"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Vector store</span><span class=\"nav-en\">Vector Stores</span></span>"
  link: "/ch06/vector-store"
---

# <span class="hh-en">Chapter 6: RAG Fundamentals with Chroma DB</span> <span class="hh-vi">Chương 6: Nền tảng RAG với Chroma DB</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Implementing semantic search using the RAG architecture
- Understanding vector stores and their functionality
- Implementing RAG with Chroma DB and OpenAI

</template>
<template #vi>

- Cài đặt tìm kiếm ngữ nghĩa bằng kiến trúc RAG
- Hiểu vector store và chức năng của nó
- Cài đặt RAG với Chroma DB và OpenAI

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In this chapter, you'll dive into two essential concepts: semantic search and Retrieval Augmented Generation (RAG). You'll explore how large language models (LLMs) are used for semantic search through a chatbot, enabling you to query a system for information across multiple documents and retrieve the fragments that best match the meaning of your question, rather than just matching keywords. This approach is also known as Q&A over documents or querying a knowledge base.

In earlier chapters, you learned about summarization, a typical use case for large language models. Now, I'll walk you through the basics of building a Q&A chatbot that searches across multiple documents. You'll interact with the LLM to find the answers you're looking for.

This chapter focuses on RAG, the design pattern that powers semantic search systems, with a particular emphasis on the vector store—a key component of these systems. You'll learn the technical terminology related to Q&A and RAG systems and understand how terms like "semantic search" and "Q&A" are often used interchangeably.

By the end of this chapter, you'll have implemented a basic RAG-based architecture using the APIs of an LLM (OpenAI) and a vector store (Chroma DB). In chapter 7, you'll build on this foundation to create Q&A chatbots using RAG architecture. There's a lot to cover, so let's get started.

</template>
<template #vi>

Trong chương này, bạn sẽ lặn vào hai khái niệm thiết yếu: tìm kiếm ngữ nghĩa (semantic search) và Retrieval Augmented Generation (RAG). Bạn sẽ khám phá cách các mô hình ngôn ngữ lớn (LLM) được dùng cho tìm kiếm ngữ nghĩa qua chatbot, giúp bạn truy vấn hệ thống lấy thông tin xuyên suốt nhiều tài liệu và lấy ra các mảnh khớp nhất với ý nghĩa câu hỏi — chứ không chỉ khớp từ khóa. Cách này còn gọi là Q&A trên tài liệu (Q&A over documents) hay truy vấn kho tri thức (querying a knowledge base).

Ở các chương trước, bạn đã học về tóm tắt — một use case điển hình của mô hình ngôn ngữ lớn. Giờ tôi sẽ dắt bạn qua căn bản xây một chatbot Q&A tìm kiếm xuyên suốt nhiều tài liệu. Bạn sẽ tương tác với LLM để tìm đáp án mình cần.

Chương này tập trung vào RAG — mẫu thiết kế đứng sau các hệ thống tìm kiếm ngữ nghĩa — với điểm nhấn là vector store, thành phần chính của các hệ thống này. Bạn sẽ học thuật ngữ kỹ thuật liên quan tới hệ thống Q&A và RAG, đồng thời hiểu vì sao các cụm như "semantic search" và "Q&A" thường được dùng thay nhau.

Kết thúc chương này, bạn sẽ đã cài đặt một kiến trúc RAG cơ bản dùng API của LLM (OpenAI) và vector store (Chroma DB). Ở chương 7, bạn sẽ xây trên nền này để tạo chatbot Q&A dùng kiến trúc RAG. Còn nhiều thứ phải bàn, ta bắt đầu thôi.

</template>
</Parallel>

## <span class="hh-en">6.1 Semantic Search</span> <span class="hh-vi">6.1 Tìm kiếm ngữ nghĩa</span>

<Parallel>
<template #en>

Semantic search is a popular use case for LLMs, alongside summarization and code generation. It's one of the key applications driving the LLM and Generative AI boom.

</template>
<template #vi>

Tìm kiếm ngữ nghĩa là một use case phổ biến của LLM, bên cạnh tóm tắt và sinh code. Đó là một trong những ứng dụng chính thúc đẩy cơn bùng nổ LLM và AI tạo sinh (Generative AI).

</template>
</Parallel>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

Semantic search means searching for information by focusing on its meaning. This involves understanding a query's meaning, retrieving relevant document fragments from a document store that closely match the query's meaning, and optionally generating a natural language answer.

</template>
<template #vi>

Tìm kiếm ngữ nghĩa (semantic search) nghĩa là tìm thông tin bằng cách tập trung vào ý nghĩa của nó. Việc này gồm hiểu ý nghĩa truy vấn, lấy ra các mảnh tài liệu liên quan từ kho tài liệu khớp sát với ý nghĩa truy vấn, và tùy chọn sinh một đáp án bằng ngôn ngữ tự nhiên.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Semantic search differs from traditional keyword-based searches, which fail to find information if exact words don't match. Semantic search produces relevant results even if the query and result don't share a single word.

Before diving into the code, I want to give you a clear understanding of a semantic search chatbot's architecture. I'll start with a simple example to ease you in, but by the end of this section, you'll grasp the architecture of a real-world Q&A chatbot.

</template>
<template #vi>

Tìm kiếm ngữ nghĩa khác với tìm kiếm từ khóa truyền thống vốn bó tay khi từ không khớp chính xác. Tìm kiếm ngữ nghĩa vẫn cho kết quả liên quan ngay cả khi truy vấn và kết quả chẳng chung một từ nào.

Trước khi lặn vào code, tôi muốn bạn hiểu rõ kiến trúc của chatbot tìm kiếm ngữ nghĩa. Tôi sẽ bắt đầu bằng một ví dụ đơn giản cho bạn dễ vào, nhưng kết thúc mục này bạn sẽ nắm được kiến trúc của một chatbot Q&A thực tế.

</template>
</Parallel>

### <span class="hh-en">6.1.1 A Basic Q&A Chatbot Over a Single Document</span> <span class="hh-vi">6.1.1 Chatbot hỏi đáp cơ bản trên một tài liệu</span>

<Parallel>
<template #en>

I'll start with a simple scenario to help you understand how a Q&A chatbot works and to familiarize you with its components. The first chatbot example answers questions about a single document, as shown in <FigRef figs="6.1">Fig. 6.1</FigRef>.

</template>
<template #vi>

Tôi sẽ bắt đầu bằng một kịch bản đơn giản để bạn hiểu chatbot Q&A vận hành ra sao và làm quen với các thành phần của nó. Ví dụ chatbot đầu tiên trả lời câu hỏi về một tài liệu duy nhất, như minh họa trong <FigRef figs="6.1">Hình 6.1</FigRef>.

</template>
</Parallel>

<figure id="fig-6-1" data-figs="6.1">
  <img src="/figs/ch06/fig-6-1.jpg" alt="Fig. 6.1 Simple Q&A chatbot process" />
  <figcaption><strong>Fig. 6.1</strong> A simple Q&A chatbot process: 1) The user sends a prompt containing a document (context) and a question to the chatbot; 2) The chatbot returns an initial answer; 3) The user follows up with a more detailed question; 4) The chatbot provides a more accurate answer.<br><strong>Hình 6.1</strong> Quy trình chatbot Q&A đơn giản: 1) Người dùng gửi prompt chứa tài liệu (context) và câu hỏi cho chatbot; 2) Chatbot trả đáp án ban đầu; 3) Người dùng hỏi tiếp chi tiết hơn; 4) Chatbot cho đáp án chính xác hơn.</figcaption>
</figure>

<Parallel>
<template #en>

The main elements of this basic setup are:

- **Document:** Contains the text for semantic search or information extraction.
- **Prompt:** Encapsulates the user's question (semantic search) and the context (the document) with the information needed for the answer.
- **LLM-based Chatbot:** Sends the prompt to the LLM, which understands the question and context, selects relevant information, and formulates an answer for the user.

Let's break down these concepts further.

</template>
<template #vi>

Các thành tố chính của thiết lập cơ bản này là:

- **Document:** Chứa text cho tìm kiếm ngữ nghĩa hay trích thông tin.
- **Prompt:** Gói gọn câu hỏi của người dùng (tìm kiếm ngữ nghĩa) và context (tài liệu) chứa thông tin cần cho đáp án.
- **LLM-based Chatbot:** Gửi prompt tới LLM để nó hiểu câu hỏi và context, chọn thông tin liên quan rồi soạn đáp án cho người dùng.

Ta hãy mổ xẻ các khái niệm này kỹ hơn.

</template>
</Parallel>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

Context is the text or information in the prompt, along with the user's question, used to formulate an answer.

</template>
<template #vi>

Context (ngữ cảnh) là text hay thông tin trong prompt, đi cùng câu hỏi của người dùng, dùng để soạn đáp án.

</template>
</Parallel>

</CalloutBox>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

Synthesize means to generate an answer from the question and context provided.

</template>
<template #vi>

Synthesize (tổng hợp) nghĩa là sinh một đáp án từ câu hỏi và context đã cho.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

You don't need to write any code to implement this initial setup. Just log into ChatGPT or an alternative LLM-based chatbot like Gemini or Claude, and you're ready to go. Let's try a simple Q&A interaction using text about Paestum from britannica.com. Submit this prompt to ChatGPT (you can find this prompt in a text file of the Github repository):

Read the following text and let me know how many temples are in Paestum, who constructed them, and what architectural style they are:

---

Paestum, Greek Poseidonia, ancient city in southern Italy near the west coast, 22 miles (35 km) southeast of modern Salerno and 5 miles (8 km) south of the Sele (ancient Silarus) River. Paestum is noted for its splendidly preserved Greek temples.

Visit the ruins of the ancient Greek colony of Paestum and discover its history, culture, and society. See all videos for this article

Poseidonia was probably founded about 600 BC by Greek colonists from Sybaris, along the Gulf of Taranto, and it had become a flourishing town by 540, judging from its temples. After many years' resistance the city came under the domination of the Lucanians (an indigenous Italic people) sometime before 400 BC, after which its name was changed to Paestum. Alexander, the king of Epirus, defeated the Lucanians at Paestum about 332 BC, but the city remained Lucanian until 273, when it came under Roman rule and a Latin colony was founded there. The city supported Rome during the Second Punic War. The locality was still prosperous during the early years of the Roman Empire, but the gradual silting up of the mouth of the Silarus River eventually created a malarial swamp, and Paestum was finally deserted after being sacked by Muslim raiders in AD 871. The abandoned site's remains were rediscovered in the 18th century.

Temple ruins of columns and statures at Karnak, Egypt (Egyptian architecture; Egyptian archaelogy; Egyptian history)

The ancient Greek part of Paestum consists of two sacred areas containing three Doric temples in a remarkable state of preservation. During the ensuing Roman period a typical forum and town layout grew up between the two ancient Greek sanctuaries. Of the three temples, the Temple of Athena (the so-called Temple of Ceres) and the Temple of Hera I (the so-called Basilica) date from the 6th century BC, while the Temple of Hera II (the so-called Temple of Neptune) was probably built about 460 BC and is the best preserved of the three. The Temple of Peace in the forum is a Corinthian-Doric building begun perhaps in the 2nd century BC. Traces of a Roman amphitheatre and other buildings, as well as intersecting main streets, have also been found. The circuit of the town walls, which are built of travertine blocks and are 15–20 feet (5–6 m) thick, is about 3 miles (5 km) in circumference. In July 1969 a farmer uncovered an ancient Lucanian tomb that contained Greek frescoes painted in the early classical style. Paestum's archaeological museum contains these and other treasures from the site.

Here's the answer I got (keep in mind, you might get a slightly different result because of the stochastic nature of LLMs, but it's still likely to be incomplete):

There are three temples in Paestum, and they are constructed in the Doric architectural style. These temples are:

- The Temple of Athena (also known as the Temple of Ceres), from the 6th century BC.
- The Temple of Hera I (also known as the Basilica), also from the 6th century BC.
- The Temple of Hera II (also known as the Temple of Neptune), built around 460 BC and the best-preserved of the three.

These temples are remarkable for their well-preserved Doric architecture and are important historical landmarks.

This is almost what I wanted, but it's missing who built the temples. If this had been a Q&A engine instead of a chatbot, the client system wouldn't have received any answer about who built the temples.

</template>
<template #vi>

Bạn không cần viết code nào để dựng thiết lập ban đầu này. Chỉ cần đăng nhập ChatGPT hay một chatbot LLM khác như Gemini hoặc Claude là sẵn sàng. Ta hãy thử một tương tác Q&A đơn giản dùng text về Paestum từ britannica.com. Hãy gửi prompt này cho ChatGPT (bạn có thể tìm prompt này trong một file text của repository Github):

Read the following text and let me know how many temples are in Paestum, who constructed them, and what architectural style they are: (Hãy đọc text sau và cho biết Paestum có bao nhiêu đền, ai xây chúng và chúng theo phong cách kiến trúc nào:)

---

Paestum, Greek Poseidonia, ancient city in southern Italy near the west coast, 22 miles (35 km) southeast of modern Salerno and 5 miles (8 km) south of the Sele (ancient Silarus) River. Paestum is noted for its splendidly preserved Greek temples. (Paestum, tiếng Hy Lạp là Poseidonia, thành phố cổ miền nam nước Ý gần bờ tây, cách Salerno hiện đại 22 dặm (35 km) về phía đông nam và cách sông Sele (xưa là Silarus) 5 dặm (8 km) về phía nam. Paestum nổi tiếng với các đền Hy Lạp bảo tồn tuyệt vời.)

Visit the ruins of the ancient Greek colony of Paestum and discover its history, culture, and society. See all videos for this article (Hãy thăm tàn tích thuộc địa Hy Lạp cổ Paestum để khám phá lịch sử, văn hóa và xã hội của nó.)

Poseidonia was probably founded about 600 BC by Greek colonists from Sybaris, along the Gulf of Taranto, and it had become a flourishing town by 540, judging from its temples. After many years' resistance the city came under the domination of the Lucanians (an indigenous Italic people) sometime before 400 BC, after which its name was changed to Paestum. Alexander, the king of Epirus, defeated the Lucanians at Paestum about 332 BC, but the city remained Lucanian until 273, when it came under Roman rule and a Latin colony was founded there. The city supported Rome during the Second Punic War. The locality was still prosperous during the early years of the Roman Empire, but the gradual silting up of the mouth of the Silarus River eventually created a malarial swamp, and Paestum was finally deserted after being sacked by Muslim raiders in AD 871. The abandoned site's remains were rediscovered in the 18th century. (Poseidonia có lẽ được lập khoảng năm 600 TCN bởi thực dân Hy Lạp từ Sybaris ven vịnh Taranto, và đã thành thị trấn thịnh vượng trước năm 540, xét theo các đền thờ. Sau nhiều năm kháng cự, thành phố rơi vào tay người Lucan (dân bản địa Ý) trước năm 400 TCN, rồi đổi tên thành Paestum. Alexander, vua xứ Epirus, đánh bại người Lucan tại Paestum khoảng năm 332 TCN, nhưng thành phố vẫn thuộc người Lucan tới năm 273 mới về tay La Mã và một thuộc địa Latin được lập ở đó. Thành phố ủng hộ Rome trong Chiến tranh Punic lần hai. Vùng này vẫn thịnh vượng đầu thời Đế chế La Mã, nhưng việc cửa sông Silarus bồi lấp dần tạo ra đầm lầy sốt rét, và Paestum cuối cùng bị bỏ hoang sau khi bị cướp biển Hồi giáo tàn phá năm 871 SCN. Tàn tích bị bỏ hoang được tái phát hiện vào thế kỷ 18.)

Temple ruins of columns and statures at Karnak, Egypt (Egyptian architecture; Egyptian archaelogy; Egyptian history) (Tàn tích đền với cột và tượng tại Karnak, Ai Cập.)

The ancient Greek part of Paestum consists of two sacred areas containing three Doric temples in a remarkable state of preservation. During the ensuing Roman period a typical forum and town layout grew up between the two ancient Greek sanctuaries. Of the three temples, the Temple of Athena (the so-called Temple of Ceres) and the Temple of Hera I (the so-called Basilica) date from the 6th century BC, while the Temple of Hera II (the so-called Temple of Neptune) was probably built about 460 BC and is the best preserved of the three. The Temple of Peace in the forum is a Corinthian-Doric building begun perhaps in the 2nd century BC. Traces of a Roman amphitheatre and other buildings, as well as intersecting main streets, have also been found. The circuit of the town walls, which are built of travertine blocks and are 15–20 feet (5–6 m) thick, is about 3 miles (5 km) in circumference. In July 1969 a farmer uncovered an ancient Lucanian tomb that contained Greek frescoes painted in the early classical style. Paestum's archaeological museum contains these and other treasures from the site. (Phần Hy Lạp cổ của Paestum gồm hai khu thiêng chứa ba đền Doric bảo tồn remarkably tốt. Sang thời La Mã, một diễn đàn và bố cục thị trấn điển hình mọc lên giữa hai thánh địa Hy Lạp cổ. Trong ba đền, đền Athena (còn gọi đền Ceres) và đền Hera I (còn gọi Basilica) có từ thế kỷ 6 TCN, còn đền Hera II (còn gọi đền Neptune) có lẽ xây khoảng năm 460 TCN và là đền bảo tồn tốt nhất trong ba. Đền Hòa bình trong diễn đàn là công trình Corinthian–Doric khởi công có lẽ từ thế kỷ 2 TCN. Dấu vết giảng đường La Mã và các công trình khác cùng các phố chính giao nhau cũng được tìm thấy. Vòng tường thành xây bằng khối travertine dày 15–20 feet (5–6 m), chu vi khoảng 3 dặm (5 km). Tháng 7 năm 1969, một nông dân phát hiện ngôi mộ Lucan cổ chứa bích họa Hy Lạp vẽ theo phong cách cổ điển sớm. Bảo tàng khảo cổ Paestum lưu giữ các báu vật này cùng nhiều bảo vật khác từ di chỉ.)

Here's the answer I got (keep in mind, you might get a slightly different result because of the stochastic nature of LLMs, but it's still likely to be incomplete): (Dưới đây là đáp án tôi nhận được — hãy nhớ bạn có thể được kết quả hơi khác do bản chất ngẫu nhiên của LLM, nhưng nó vẫn có thể chưa đầy đủ:)

There are three temples in Paestum, and they are constructed in the Doric architectural style. These temples are: (Paestum có ba đền, xây theo phong cách kiến trúc Doric. Các đền đó là:)

- The Temple of Athena (also known as the Temple of Ceres), from the 6th century BC. (Đền Athena, còn gọi đền Ceres, từ thế kỷ 6 TCN.)
- The Temple of Hera I (also known as the Basilica), also from the 6th century BC. (Đền Hera I, còn gọi Basilica, cũng từ thế kỷ 6 TCN.)
- The Temple of Hera II (also known as the Temple of Neptune), built around 460 BC and the best-preserved of the three. (Đền Hera II, còn gọi đền Neptune, xây khoảng năm 460 TCN và là đền bảo tồn tốt nhất trong ba.)

These temples are remarkable for their well-preserved Doric architecture and are important historical landmarks. (Các đền này nổi bật với kiến trúc Doric bảo tồn tốt và là những di tích lịch sử quan trọng.)

This is almost what I wanted, but it's missing who built the temples. If this had been a Q&A engine instead of a chatbot, the client system wouldn't have received any answer about who built the temples. (Đáp án này gần đúng ý tôi, nhưng thiếu mất ai đã xây các đền. Nếu đây là engine Q&A thay vì chatbot, hệ thống client đã chẳng nhận được đáp án nào về việc ai xây đền.)

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

A Q&A engine, like a summarization engine, is called by a client system and returns one answer. A chatbot, used by a person, allows for multiple questions so you can refine the answer through interaction.

</template>
<template #vi>

Engine Q&A — như engine tóm tắt — được hệ thống client gọi và trả về một đáp án. Chatbot do con người dùng, cho phép hỏi nhiều câu để bạn mài giũa đáp án qua tương tác.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Next, I send this prompt:

This answer is almost what I expected, but you forgot to answer something: who built the temples?

ChatGPT responds:

I apologize for missing that part. The temples in Paestum were built by Greek colonists from Sybaris who founded the city of Poseidonia (later Paestum) around 600 BC. So, the Greek colonists constructed these temples in the Doric architectural style.

This shows the advantage of a chatbot over an engine: after a couple of rounds of questions, ChatGPT answered all my questions about the temples in Paestum. Importantly, I didn't have to resubmit the full text; ChatGPT remembered the initial text.

</template>
<template #vi>

Tiếp theo, tôi gửi prompt này:

This answer is almost what I expected, but you forgot to answer something: who built the temples? (Đáp án này gần đúng ý tôi, nhưng bạn quên trả lời một điều: ai đã xây các đền?)

ChatGPT responds: (ChatGPT trả lời:)

I apologize for missing that part. The temples in Paestum were built by Greek colonists from Sybaris who founded the city of Poseidonia (later Paestum) around 600 BC. So, the Greek colonists constructed these temples in the Doric architectural style. (Tôi xin lỗi đã sót phần đó. Các đền ở Paestum do thực dân Hy Lạp từ Sybaris xây dựng — những người đã lập thành phố Poseidonia, sau là Paestum, khoảng năm 600 TCN. Vậy thực dân Hy Lạp đã xây các đền này theo phong cách kiến trúc Doric.)

Điều này cho thấy lợi thế của chatbot so với engine: sau vài vòng hỏi, ChatGPT đã trả lời mọi câu hỏi của tôi về các đền ở Paestum. Quan trọng là tôi không phải gửi lại toàn văn; ChatGPT vẫn nhớ text ban đầu.

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

A chatbot like ChatGPT creates a stateful session that remembers the exchange by passing the history of the conversation as an additional context, allowing the user to refine the answer without resending the initial text.

</template>
<template #vi>

Một chatbot như ChatGPT tạo một phiên có trạng thái (stateful session) ghi nhớ cuộc trao đổi bằng cách chuyển lịch sử hội thoại làm context bổ sung, cho phép người dùng mài giũa đáp án mà không phải gửi lại text ban đầu.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Let's try another prompt:

Is the archaeological site in Paestum recognized by UNESCO?

ChatGPT answered:

Yes, the archaeological site of Paestum is recognized by UNESCO. In 1998, it was designated a UNESCO World Heritage Site. This designation acknowledges the historical and architectural significance of the well-preserved Greek temples and ancient ruins in Paestum.

Hold on! The original text didn't include this information. ChatGPT used its own knowledge, likely from Wikipedia or other sources, to answer correctly. This eagerness to answer questions using unprovided content can be helpful, as shown in the example, but it can also be dangerous, as you will see shortly.

Let's try another question:

How many columns do the three temples have in total?

ChatGPT answered:

The three temples in Paestum have a total of 94 columns:

- The Temple of Athena (Temple of Ceres) has 6 columns on its shorter sides and 13 columns on its longer sides, for a total of 32 columns.
- The Temple of Hera I (Basilica) has 6 columns on its shorter sides and 9 columns on its longer sides, for a total of 30 columns.
- The Temple of Hera II (Temple of Neptune) has 6 columns on its shorter sides and 14 columns on its longer sides, for a total of 32 columns.

ChatGPT tried to answer, but the answer is wrong. The Temple of Hera I has 50 columns, not 30, as you can check yourself on the Wikipedia.

</template>
<template #vi>

Ta hãy thử một prompt nữa:

Is the archaeological site in Paestum recognized by UNESCO? (Di chỉ khảo cổ ở Paestum có được UNESCO công nhận không?)

ChatGPT answered: (ChatGPT trả lời:)

Yes, the archaeological site of Paestum is recognized by UNESCO. In 1998, it was designated a UNESCO World Heritage Site. This designation acknowledges the historical and architectural significance of the well-preserved Greek temples and ancient ruins in Paestum. (Có, di chỉ khảo cổ Paestum được UNESCO công nhận. Năm 1998, nó được xếp hạng Di sản Thế giới UNESCO. Việc xếp hạng này ghi nhận ý nghĩa lịch sử và kiến trúc của các đền Hy Lạp bảo tồn tốt cùng tàn tích cổ ở Paestum.)

Khoan đã! Text gốc không hề có thông tin này. ChatGPT đã dùng kiến thức riêng — có lẽ từ Wikipedia hay nguồn khác — để trả lời đúng. Sự hăng hái trả lời bằng nội dung không được cung cấp này có thể hữu ích như ví dụ cho thấy, nhưng cũng có thể nguy hiểm như bạn sắp thấy.

Ta hãy thử một câu nữa:

How many columns do the three temples have in total? (Ba đền tổng cộng có bao nhiêu cột?)

ChatGPT answered:

The three temples in Paestum have a total of 94 columns: (Ba đền ở Paestum tổng cộng có 94 cột:)

- The Temple of Athena (Temple of Ceres) has 6 columns on its shorter sides and 13 columns on its longer sides, for a total of 32 columns. (Đền Athena có 6 cột ở cạnh ngắn và 13 cột ở cạnh dài, tổng 32 cột.)
- The Temple of Hera I (Basilica) has 6 columns on its shorter sides and 9 columns on its longer sides, for a total of 30 columns. (Đền Hera I có 6 cột ở cạnh ngắn và 9 cột ở cạnh dài, tổng 30 cột.)
- The Temple of Hera II (Temple of Neptune) has 6 columns on its shorter sides and 14 columns on its longer sides, for a total of 32 columns. (Đền Hera II có 6 cột ở cạnh ngắn và 14 cột ở cạnh dài, tổng 32 cột.)

ChatGPT đã cố trả lời, nhưng đáp án sai. Đền Hera I có 50 cột chứ không phải 30, như bạn có thể tự kiểm trên Wikipedia.

</template>
</Parallel>

<CalloutBox type="note" badge="Warning · Cảnh báo">

<Parallel compact>
<template #en>

When a chatbot can't find the information in the provided text, it might rely on its own knowledge, which can lead to incorrect or made-up information, known as "hallucination." You can limit this by forcing the LLM to only use the information in the prompt and admit when it doesn't know the answer. Beyond prompt engineering, you can reduce hallucinations by testing the application using an evaluation framework, which I'll cover in later chapters.

</template>
<template #vi>

Khi chatbot không tìm thấy thông tin trong text được cho, nó có thể dựa vào kiến thức riêng — dẫn tới thông tin sai hay bịa đặt, gọi là "ảo giác" (hallucination). Bạn có thể hạn chế bằng cách ép LLM chỉ dùng thông tin trong prompt và thừa nhận khi không biết đáp án. Ngoài prompt engineering, bạn có thể giảm ảo giác bằng cách kiểm thử ứng dụng với framework đánh giá — tôi sẽ bàn ở các chương sau.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

In one instance, ChatGPT provided accurate information about UNESCO, yet in another, it gave an incorrect answer about the number of columns in a structure. This raises an important question: how can you tell when ChatGPT is providing reliable information and when it's not? As a general rule, you should be cautious about trusting ChatGPT for facts or details you haven't independently verified or supplied yourself.

</template>
<template #vi>

Có lúc ChatGPT cho thông tin chính xác về UNESCO, lúc khác lại trả lời sai về số cột của công trình. Điều này đặt ra câu hỏi quan trọng: làm sao biết khi nào ChatGPT cho thông tin đáng tin, khi nào không? Nguyên tắc chung là bạn nên thận trọng khi tin ChatGPT về các sự kiện hay chi tiết mà bạn chưa tự kiểm chứng hay cung cấp.

</template>
</Parallel>

<CalloutBox type="note" badge="Tip · Mẹo">

<Parallel compact>
<template #en>

To avoid this issue, instruct ChatGPT to use only the information you provided and indicate if it doesn't know the answer.

</template>
<template #vi>

Để tránh vấn đề này, hãy chỉ dẫn ChatGPT chỉ dùng thông tin bạn đã cho và báo rõ nếu nó không biết đáp án.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

You can try to address the previous issue with this prompt:

How many columns do the three temples have in total? Use only the information I gave you in the text. If you don't know the answer, just say so.

You'll get a more accurate response:

I apologize for the error in my previous response. The text you provided doesn't mention the total number of columns in the three temples in Paestum.

</template>
<template #vi>

Bạn có thể thử xử lý vấn đề trên bằng prompt này:

How many columns do the three temples have in total? Use only the information I gave you in the text. If you don't know the answer, just say so. (Ba đền tổng cộng có bao nhiêu cột? Chỉ dùng thông tin tôi đã cho trong text. Nếu không biết đáp án, cứ nói vậy.)

Bạn sẽ được câu trả lời chính xác hơn:

I apologize for the error in my previous response. The text you provided doesn't mention the total number of columns in the three temples in Paestum. (Tôi xin lỗi vì lỗi trong câu trả lời trước. Text bạn cho không nhắc tới tổng số cột của ba đền ở Paestum.)

</template>
</Parallel>

<CalloutBox type="note" badge="Spoiler Alert · Hé lộ trước">

<Parallel compact>
<template #en>

Designing safe prompts for Q&A chatbots reduces the chance of hallucinations. You'll learn more about this in the rest of the book.

</template>
<template #vi>

Thiết kế prompt an toàn cho chatbot Q&A giúp giảm nguy cơ ảo giác. Bạn sẽ còn học thêm về điều này trong phần còn lại của sách.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Now, let's move to a more complex use case.

</template>
<template #vi>

Giờ ta hãy sang một use case phức tạp hơn.

</template>
</Parallel>

### <span class="hh-en">6.1.2 A More Complex Q&A Chatbot Over a Knowledge Base</span> <span class="hh-vi">6.1.2 Chatbot hỏi đáp phức tạp hơn trên kho tri thức</span>

<Parallel>
<template #en>

Let's summarize the design of the basic LLM-based Q&A chatbot, like ChatGPT, which processes a single piece of text:

1. You send a prompt to the chatbot with the text you want to search for and the question you want to ask.
2. The prompt should instruct the chatbot to formulate an answer using only the provided text.
3. The chatbot should create a session, retaining the conversation history to refine answers.

The approach described so far works well for searching within a single text. But what if your chatbot needs to answer questions about company information scattered across multiple sources—such as intranet pages, shared folders, and documents in various formats like PDF, Word, TXT, or PowerPoint? That's the challenge we'll tackle in the next chapters.

When designing an enterprise Q&A chatbot, one of the main obstacles is that you can't include all of the company's content in the prompt along with the user's question—especially when dealing with large documents, this would quickly exceed the model's context window. In practice, narrowing down the context to what's most relevant improves speed, cost-efficiency, and accuracy. In fact, providing less—but more focused—context often yields better results than overloading the model with loosely related information.

To achieve this, the chatbot must be able to access the company's knowledge base and retrieve only the specific content needed to answer a given question. Ideally, it should "understand" the knowledge base well enough that you can ask a question naturally—without manually supplying background context each time. This concept is illustrated in <FigRef figs="6.2">Fig. 6.2</FigRef>.

</template>
<template #vi>

Ta hãy tóm tắt thiết kế của chatbot Q&A LLM cơ bản như ChatGPT, vốn xử lý một mẩu text duy nhất:

1. Bạn gửi cho chatbot một prompt gồm text bạn muốn tìm kiếm và câu hỏi bạn muốn hỏi.
2. Prompt nên chỉ dẫn chatbot soạn đáp án chỉ dùng text đã cho.
3. Chatbot nên tạo một phiên, giữ lại lịch sử hội thoại để mài giũa đáp án.

Cách làm tới đây hiệu quả khi tìm trong một text duy nhất. Nhưng nếu chatbot của bạn cần trả lời câu hỏi về thông tin công ty rải rác nhiều nguồn — như trang intranet, thư mục dùng chung, tài liệu đủ định dạng PDF, Word, TXT hay PowerPoint thì sao? Đó là thách thức ta sẽ xử lý trong các chương tới.

Khi thiết kế chatbot Q&A doanh nghiệp, một trở ngại chính là bạn không thể nhét toàn bộ nội dung công ty vào prompt cùng câu hỏi người dùng — nhất là với tài liệu lớn, việc đó sẽ nhanh chóng vượt context window của mô hình. Trên thực tế, thu hẹp context về đúng thứ liên quan nhất sẽ cải thiện tốc độ, hiệu quả chi phí và độ chính xác. Thậm chí, cho ít context hơn — nhưng tập trung hơn — thường cho kết quả tốt hơn là nhồi mô hình bằng thông tin liên quan lỏng lẻo.

Để làm được, chatbot phải truy cập được kho tri thức công ty và chỉ lấy đúng nội dung cụ thể cần để trả lời từng câu hỏi. Lý tưởng nhất, nó "hiểu" kho tri thức đủ tốt để bạn hỏi tự nhiên — không phải cung cấp tay context nền mỗi lần. Khái niệm này được minh họa trong <FigRef figs="6.2">Hình 6.2</FigRef>.

</template>
</Parallel>

<figure id="fig-6-2" data-figs="6.2">
  <img src="/figs/ch06/fig-6-2.jpg" alt="Fig. 6.2 Enterprise Q&A chatbot design" />
  <figcaption><strong>Fig. 6.2</strong> Hypothetical design for an enterprise Q&A chatbot: the knowledge of the chatbot is expanded with various data sources: the enterprise intranet, knowledge bases and documents.<br><strong>Hình 6.2</strong> Thiết kế giả định cho chatbot Q&A doanh nghiệp: tri thức của chatbot được mở rộng bằng nhiều nguồn dữ liệu: intranet doanh nghiệp, kho tri thức và tài liệu.</figcaption>
</figure>

<Parallel>
<template #en>

Now, you might wonder: how can you connect the ChatGPT chatbot (or Gemini chat, or Claude chat) to company intranet, knowledge bases and documents, as shown in <FigRef figs="6.2">Fig. 6.2</FigRef> above, so you can send just the question in the prompt? Unfortunately, you can't connect ChatGPT to your local data directly. The above solution doesn't work with standard ChatGPT. The closest alternative is to use ChatGPT Plus and configure a custom version through OpenAI's My GPTs offering, allowing you to upload documents for lookup by later queries. This is convenient for simple use cases. However, for more control over how the chatbot interacts with text sources and the LLM, you need a different approach. Enter the RAG design pattern.

</template>
<template #vi>

Giờ bạn hẳn thắc mắc: làm sao nối chatbot ChatGPT (hay Gemini chat, Claude chat) với intranet công ty, kho tri thức và tài liệu như trong <FigRef figs="6.2">Hình 6.2</FigRef> trên, để chỉ cần gửi câu hỏi trong prompt? Tiếc là bạn không thể nối ChatGPT thẳng tới dữ liệu cục bộ của mình. Giải pháp trên không chạy với ChatGPT chuẩn. Lựa chọn gần nhất là dùng ChatGPT Plus và cấu hình một bản tùy chỉnh qua gói My GPTs của OpenAI, cho phép tải tài liệu lên để các truy vấn sau tra cứu. Cách này tiện cho use case đơn giản. Tuy vậy, muốn kiểm soát hơn cách chatbot tương tác với nguồn text và LLM, bạn cần cách khác. Xin giới thiệu mẫu thiết kế RAG.

</template>
</Parallel>

### <span class="hh-en">6.1.3 The RAG Design Pattern</span> <span class="hh-vi">6.1.3 Mẫu thiết kế RAG</span>

<Parallel>
<template #en>

The Retrieval Augmented Generation (RAG) design pattern is a classic solution for building a Q&A chatbot. Let's break down what RAG stands for:

- **Retrieval:** This step involves retrieving context from a pre-prepared data source, typically a vector store optimized for semantic search. Retrieval is a key part of the RAG architecture.
- **Augmented:** This means the answer is improved or enhanced by the context provided during the retrieval step.
- **Generation:** This refers to generating the answer to your question. Since this book focuses on LLMs and generative AI, the answer generation is performed by an LLM, requiring the chatbot to interact with it.

You might wonder where this information is retrieved from and how. The key is preparing the information so your custom chatbot can easily access it and then use it to augment the LLM's generated answer.

The RAG design pattern has two stages:

1. Content Ingestion Stage (Indexing Stage): All the content users will query is stored in a "special" database and indexed in a "special" format for efficient retrieval (I will clarify what "special" means shortly).
2. Question-Answering Stage (Retrieval and Generation Stage): The chatbot takes a user's question, retrieves relevant information from the special database, and feeds it along with the user's question to the LLM. The LLM generates and returns the augmented answer.

Let's dive into each phase.

**Content Ingestion Stage (Indexing Stage)**

Before users can query the Q&A chatbot, you need to store relevant content, such as enterprise documents from various sources and formats, into a vector store, a database optimized for quick search and retrieval, as shown in <FigRef figs="6.3">Fig. 6.3</FigRef>.

</template>
<template #vi>

Mẫu thiết kế Retrieval Augmented Generation (RAG) là giải pháp kinh điển để xây chatbot Q&A. Ta hãy tách xem RAG nghĩa là gì:

- **Retrieval (Truy hồi):** Bước này gồm lấy context từ nguồn dữ liệu chuẩn bị sẵn — thường là vector store tối ưu cho tìm kiếm ngữ nghĩa. Truy hồi là phần chính của kiến trúc RAG.
- **Augmented (Tăng cường):** Nghĩa là đáp án được cải thiện, nâng tầm nhờ context cung cấp ở bước truy hồi.
- **Generation (Tạo sinh):** Chỉ việc sinh đáp án cho câu hỏi của bạn. Vì cuốn sách tập trung vào LLM và AI tạo sinh, việc sinh đáp án do LLM thực hiện, đòi hỏi chatbot phải tương tác với nó.

Bạn hẳn thắc mắc thông tin này lấy từ đâu và bằng cách nào. Chìa khóa là chuẩn bị thông tin để chatbot tùy chỉnh của bạn dễ truy cập, rồi dùng nó tăng cường đáp án do LLM sinh.

Mẫu thiết kế RAG có hai giai đoạn:

1. Content Ingestion Stage — Giai đoạn nạp nội dung (giai đoạn đánh chỉ mục): Mọi nội dung người dùng sẽ truy vấn được lưu trong một cơ sở dữ liệu "đặc biệt" và đánh chỉ mục theo định dạng "đặc biệt" để truy hồi hiệu quả (tôi sẽ làm rõ "đặc biệt" nghĩa là gì ngay sau đây).
2. Question-Answering Stage — Giai đoạn hỏi đáp (giai đoạn truy hồi và tạo sinh): Chatbot lấy câu hỏi người dùng, lấy thông tin liên quan từ cơ sở dữ liệu đặc biệt rồi đưa cùng câu hỏi cho LLM. LLM sinh và trả về đáp án đã tăng cường.

Ta hãy lặn vào từng pha.

**Content Ingestion Stage (Giai đoạn nạp nội dung)**

Trước khi người dùng truy vấn chatbot Q&A, bạn cần lưu nội dung liên quan — như tài liệu doanh nghiệp từ nhiều nguồn và định dạng — vào vector store, cơ sở dữ liệu tối ưu cho tìm kiếm và truy hồi nhanh, như minh họa trong <FigRef figs="6.3">Hình 6.3</FigRef>.

</template>
</Parallel>

<figure id="fig-6-3" data-figs="6.3">
  <img src="/figs/ch06/fig-6-3.jpg" alt="Fig. 6.3 RAG ingestion stage" />
  <figcaption><strong>Fig. 6.3</strong> RAG Ingestion Stage: Documents are extracted from sources, split into chunks, and converted into embeddings while being stored in a vector database, which stores a copy of the original chunks and their embeddings (vector form).<br><strong>Hình 6.3</strong> Giai đoạn nạp của RAG: Tài liệu được trích từ các nguồn, chia thành chunk rồi chuyển thành embedding trong lúc lưu vào cơ sở dữ liệu vector — nơi lưu một bản sao các chunk gốc cùng embedding (dạng vector) của chúng.</figcaption>
</figure>

<Parallel>
<template #en>

During the content ingestion stage, text is extracted from the sources, split into small chunks, and each chunk is transformed into an "embedding," a numerical vector representation of the text. Splitting content into chunks is crucial because embedding models work on finite sizes, and you want the search to target small, relevant content pieces instead of large, mixed-relevance sections. You can create embeddings using the vector store's proprietary model, an LLM provider's model (like OpenAI), or a dedicated embedding library. The embeddings and content chunks are then stored in a vector database. The purpose of the embeddings is to index the content for efficient lookup during the Q&A stage. This means the text in the user's question doesn't need to match the text in the results exactly to produce relevant answers. For example, querying the vector store for "feline animals" will return chunks mentioning "cat," "lion," and "tiger," even if the word "feline" isn't in any document chunk.

**Question & Answer Stage (Retrieval & Generation Stage)**

Once the information has been split into small chunks, transformed into embeddings, and stored in a vector store, users can query your Q&A chatbot. Let's walk through the Q&A stage workflow, as shown in <FigRef figs="6.4">Fig. 6.4</FigRef>.

</template>
<template #vi>

Trong giai đoạn nạp nội dung, text được trích từ các nguồn, chia thành chunk nhỏ, và mỗi chunk được biến thành một "embedding" — biểu diễn vector số của text. Chia nội dung thành chunk rất cốt yếu vì embedding model chỉ làm việc với kích thước hữu hạn, và bạn muốn tìm kiếm nhắm vào các mẩu nội dung nhỏ, liên quan thay vì các đoạn lớn lẫn lộn độ liên quan. Bạn có thể tạo embedding bằng mô hình độc quyền của vector store, mô hình của nhà cung cấp LLM (như OpenAI), hay một thư viện embedding chuyên dụng. Embedding và chunk nội dung sau đó được lưu trong cơ sở dữ liệu vector. Mục đích của embedding là đánh chỉ mục nội dung để tra cứu hiệu quả ở giai đoạn Q&A. Nghĩa là text trong câu hỏi người dùng không cần khớp chính xác text trong kết quả mà vẫn cho đáp án liên quan. Ví dụ, truy vấn vector store cụm "feline animals" (động vật họ mèo) sẽ trả về các chunk nhắc tới "cat", "lion" và "tiger", dù từ "feline" chẳng có trong chunk nào.

**Question & Answer Stage (Giai đoạn hỏi đáp)**

Khi thông tin đã được chia chunk nhỏ, biến thành embedding và lưu trong vector store, người dùng có thể truy vấn chatbot Q&A của bạn. Ta hãy đi qua workflow giai đoạn Q&A như minh họa trong <FigRef figs="6.4">Hình 6.4</FigRef>.

</template>
</Parallel>

<figure id="fig-6-4" data-figs="6.4">
  <img src="/figs/ch06/fig-6-4.jpg" alt="Fig. 6.4 RAG question and answer stage" />
  <figcaption><strong>Fig. 6.4</strong> RAG Question & Answer Stage: 1) The chatbot uses a retriever to transform the user question into embeddings; 2) then the retriever uses the embedding to perform a similarity search in the vector store. 3) The vector store returns several relevant text chunks; 4) The retrieved content is fed into a prompt as a "context" along with the original user question. 5) The chatbot sends the prompt to the LLM which synthesizes a response and returns it to the user.<br><strong>Hình 6.4</strong> Giai đoạn hỏi đáp của RAG: 1) Chatbot dùng retriever biến câu hỏi người dùng thành embedding; 2) rồi retriever dùng embedding đó tìm kiếm tương đồng trong vector store. 3) Vector store trả về vài chunk text liên quan; 4) Nội dung lấy được đưa vào prompt làm "context" cùng câu hỏi gốc. 5) Chatbot gửi prompt tới LLM để nó tổng hợp câu trả lời rồi trả về cho người dùng.</figcaption>
</figure>

<Parallel>
<template #en>

When the chatbot receives a user question, a retriever converts the natural language query into its vector representation using an embedding model. This step must use the same embedding model as the ingestion stage. The chatbot then uses the vectorized question to query the vector store, which understands the query's semantic meaning and returns document chunks with embeddings similar to the query. It performs a vector distance calculation between the vectorized question and the items in the vector index stored in the database. The chatbot can retrieve the closest text chunk or a set number of the closest chunks (ordered by distance).

Once the relevant content chunks are retrieved, the chatbot sends the LLM a prompt that includes the initial question and a "context" incorporating the retrieved document chunks. The LLM then generates (or "synthesizes" in RAG terminology) the answer and returns it to the chatbot, which then delivers it to the user.

This final step is similar to the basic "Q&A over a single document" use case. You provide the LLM with the initial question and a "context" (previously the entire input text in the simple scenario) that provides the information for the answer. Now, the "context" is represented by chunks retrieved from the vector store. The main difference between Q&A over a single document and over a range of documents in a vector database is the additional components: the vector store provides the information for the answer. The role ChatGPT played in the basic chatbot use case is now split between an orchestrating chatbot (which accepts the query and retrieves the information) and an LLM (which synthesizes the answer).

Now that you understand the high-level architecture of the RAG design pattern, let's examine one of its key components: the vector store. After that, you'll be ready to attempt your first RAG implementation.

</template>
<template #vi>

Khi chatbot nhận câu hỏi người dùng, một retriever chuyển truy vấn ngôn ngữ tự nhiên thành biểu diễn vector của nó bằng embedding model. Bước này phải dùng đúng embedding model của giai đoạn ingestion. Chatbot sau đó dùng câu hỏi đã vector hóa để truy vấn vector store — nơi hiểu ý nghĩa ngữ nghĩa của truy vấn và trả về các chunk tài liệu có embedding tương đồng với truy vấn. Nó tính khoảng cách vector giữa câu hỏi đã vector hóa với các mục trong chỉ mục vector lưu ở cơ sở dữ liệu. Chatbot có thể lấy chunk text gần nhất hoặc một số lượng chunk gần nhất (xếp theo khoảng cách).

Khi đã lấy được các chunk nội dung liên quan, chatbot gửi cho LLM một prompt gồm câu hỏi ban đầu và một "context" chứa các chunk tài liệu đã lấy. LLM sau đó sinh (hay "tổng hợp" theo thuật ngữ RAG) đáp án rồi trả về cho chatbot, và chatbot chuyển tới người dùng.

Bước cuối này giống use case cơ bản "Q&A trên một tài liệu". Bạn đưa cho LLM câu hỏi ban đầu và một "context" (trước đây là toàn bộ text đầu vào trong kịch bản đơn giản) cung cấp thông tin cho đáp án. Giờ "context" là các chunk lấy từ vector store. Điểm khác chính giữa Q&A trên một tài liệu với Q&A trên loạt tài liệu trong cơ sở dữ liệu vector là các thành phần bổ sung: vector store cung cấp thông tin cho đáp án. Vai mà ChatGPT đóng trong use case chatbot cơ bản giờ tách thành chatbot điều phối (nhận truy vấn và lấy thông tin) và LLM (tổng hợp đáp án).

Đã hiểu kiến trúc mức cao của mẫu thiết kế RAG, ta hãy xem xét một trong các thành phần chính của nó: vector store. Sau đó bạn sẽ sẵn sàng thử cài đặt RAG đầu tiên.

</template>
</Parallel>
