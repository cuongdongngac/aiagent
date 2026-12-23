---
title: "Typical LLM Use Cases and Adapting Models"
description: "Các use case điển hình của LLM, ba cách thích ứng mô hình, cách chọn LLM và bảng thuật ngữ."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ứng dụng LLM và AI Agent</span><span class=\"nav-en\">LLM Applications and AI Agents</span></span>"
  link: "/ch01/ung-dung-llm-va-agent"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chạy prompt bằng code</span><span class=\"nav-en\">Running Prompts Programmatically</span></span>"
  link: "/ch02/chay-prompt-bang-code"
---

# <span class="hh-en">Typical LLM Use Cases and Adapting Models</span> <span class="hh-vi">Use case điển hình và cách thích ứng LLM</span>

## <span class="hh-en">1.4 Typical LLM use cases</span> <span class="hh-vi">1.4 Các use case điển hình của LLM</span>

<Parallel>
<template #en>

LLMs are applied across a wide range of tasks, from text classification to code generation and logical reasoning. Below are some of the most common use cases, along with real-world examples for further exploration:

- **Text Classification and Sentiment Analysis:** this includes categorizing news articles or recommending stocks based on sentiment analysis. For example, GoDaddy uses LLMs to automatically classify support tickets, as described in the article "LLM From the Trenches: 10 Lessons Learned Operationalizing Models at GoDaddy."
- **Natural Language Understanding and Generation:** LLMs can identify main topics in a text and generate summaries tailored by length, tone, or terminology. Duolingo uses AI to accelerate lesson creation, detailed in their blog post "How Duolingo Uses AI to Create Lessons Faster." Summarization is explored in depth in Chapters 3 and 4.
- **Semantic Search:** this involves querying a knowledge base based on the intent and context of a question, rather than relying on simple keywords. The Picnic supermarket app uses LLMs to enhance recipe search, as explained in the Medium post "Enhancing Search Retrieval with Large Language Models (LLMs)." We'll explore this extensively in the context of Q&A chatbot development in Chapters 6 and 7, with deeper dives into advanced techniques in Chapters 8 to 10.
- **Autonomous Reasoning and Workflow Execution:** LLMs can handle tasks like planning a complete holiday package by understanding requests and managing each step of the process. We'll discuss building LLM-powered agents using LangGraph in Chapter 12.
- **Structured Data Extraction:** this involves pulling structured data—like entities and their relationships—from unstructured text, such as financial reports or news articles.
- **Code Understanding and Generation:** LLMs can analyze code to identify issues, suggest improvements, or generate new code components—ranging from simple functions and classes to entire applications—based on user instructions. This capability powers popular IDE extensions like GitHub Copilot and Cline AI, and emerging AI-driven coding assistants such as Cursor and Windsurf, which provide real-time code suggestions and error detection as you work. In addition, CLI-based coding tools like Anthropic's Claude Code and OpenAI Codex allow developers to interact with AI through the command line, enabling code generation, refactoring, and debugging directly from terminal environments.
- **Personalized Education and Tutoring:** LLMs are increasingly used as interactive tutors, providing personalized help and feedback. For instance, Khan Academy's "Khanmigo" uses an LLM to assist students with interactive learning.

These use cases assume the LLM can competently handle user requests. However, real-world tasks often involve specific domains or scenarios that extend beyond the LLM's initial training. How can you ensure your LLM meets user needs effectively in these cases? That's exactly what you'll learn in the next section.

</template>
<template #vi>

LLM được ứng dụng cho rất nhiều tác vụ, từ phân loại text (text classification) đến sinh code và suy luận logic. Dưới đây là những use case phổ biến nhất, kèm ví dụ thực tế để bạn tìm hiểu thêm:

- **Phân loại text và phân tích cảm xúc (Text Classification and Sentiment Analysis):** gồm phân loại bài báo hay gợi ý cổ phiếu dựa trên phân tích cảm xúc. Ví dụ, GoDaddy dùng LLM để tự động phân loại ticket hỗ trợ, như mô tả trong bài "LLM From the Trenches: 10 Lessons Learned Operationalizing Models at GoDaddy" (LLM từ thực chiến: 10 bài học vận hành mô hình tại GoDaddy).
- **Hiểu và sinh ngôn ngữ tự nhiên (Natural Language Understanding and Generation):** LLM có thể xác định chủ đề chính trong text và sinh bản tóm tắt tùy chỉnh theo độ dài, giọng điệu hay thuật ngữ. Duolingo dùng AI để tăng tốc tạo bài học, chi tiết trong bài blog "How Duolingo Uses AI to Create Lessons Faster" (Duolingo dùng AI để tạo bài học nhanh hơn ra sao). Kỹ thuật tóm tắt được khám phá sâu trong chương 3 và 4.
- **Tìm kiếm ngữ nghĩa (Semantic Search):** truy vấn kho tri thức dựa trên ý định và ngữ cảnh của câu hỏi thay vì chỉ dựa vào từ khóa đơn giản. App siêu thị Picnic dùng LLM để cải thiện tìm kiếm công thức nấu ăn, như giải thích trong bài Medium "Enhancing Search Retrieval with Large Language Models (LLMs)" (Tăng cường truy hồi tìm kiếm bằng LLM). Ta sẽ khám phá kỹ trong bối cảnh phát triển chatbot Q&A ở chương 6 và 7, rồi lặn sâu hơn vào kỹ thuật nâng cao ở chương 8 đến 10.
- **Suy luận tự động và thực thi workflow (Autonomous Reasoning and Workflow Execution):** LLM có thể xử lý tác vụ như lập trọn gói du lịch bằng cách hiểu yêu cầu và quản lý từng bước của quy trình. Ta sẽ bàn về xây agent dùng LLM bằng LangGraph ở chương 12.
- **Trích xuất dữ liệu có cấu trúc (Structured Data Extraction):** moi dữ liệu có cấu trúc — như thực thể và quan hệ giữa chúng — từ text phi cấu trúc, ví dụ báo cáo tài chính hay bài báo.
- **Hiểu và sinh code (Code Understanding and Generation):** LLM có thể phân tích code để tìm lỗi, gợi ý cải tiến hay sinh thành phần code mới — từ hàm, lớp đơn giản đến cả ứng dụng — dựa trên chỉ dẫn của người dùng. Năng lực này đứng sau các extension IDE phổ biến như GitHub Copilot và Cline AI, cùng các trợ lý code AI mới nổi như Cursor và Windsurf với gợi ý code và phát hiện lỗi theo thời gian thực ngay khi bạn làm việc. Ngoài ra, các công cụ code chạy trên dòng lệnh (CLI) như Claude Code của Anthropic và OpenAI Codex cho phép lập trình viên tương tác với AI qua command line để sinh code, tái cấu trúc (refactor) và gỡ lỗi ngay trong môi trường terminal.
- **Giáo dục và gia sư cá nhân hóa (Personalized Education and Tutoring):** LLM ngày càng được dùng như gia sư tương tác, hỗ trợ và phản hồi mang tính cá nhân. Ví dụ, "Khanmigo" của Khan Academy dùng LLM để đồng hành học tập tương tác cùng học sinh.

Các use case này giả định LLM đủ khả năng xử lý yêu cầu người dùng. Tuy vậy, tác vụ thực tế thường dính tới miền hay kịch bản cụ thể vượt ra ngoài dữ liệu huấn luyện ban đầu của LLM. Làm sao đảm bảo LLM đáp ứng tốt nhu cầu người dùng trong những trường hợp đó? Đó chính là điều bạn sẽ học ở mục tiếp theo.

</template>
</Parallel>

## <span class="hh-en">1.5 How to adapt an LLM to your needs</span> <span class="hh-vi">1.5 Cách thích ứng LLM theo nhu cầu</span>

<Parallel>
<template #en>

There are several techniques to enhance the LLM's ability to respond to user requests, even without prior knowledge or training in a specific domain. These include:

- Prompt engineering
- Retrieval Augmented Generation
- Fine-tuning

Let's begin with the most basic approach: prompt-engineering.

</template>
<template #vi>

Có nhiều kỹ thuật giúp LLM trả lời yêu cầu người dùng tốt hơn, ngay cả khi không có kiến thức hay huấn luyện trước trong một miền cụ thể. Các kỹ thuật đó gồm:

- Prompt engineering (kỹ thuật viết prompt)
- Retrieval Augmented Generation (tạo sinh tăng cường bằng truy hồi)
- Fine-tuning (tinh chỉnh)

Ta hãy bắt đầu với cách tiếp cận cơ bản nhất: prompt engineering.

</template>
</Parallel>

### <span class="hh-en">1.5.1 Prompt engineering</span> <span class="hh-vi">1.5.1 Prompt engineering</span>

<Parallel>
<template #en>

Prompts for large language models (LLMs) can be as simple as a single command or as complex as a block of instructions enriched with examples and context. Prompt engineering is the practice of designing these inputs so that the model understands the task and produces useful, accurate responses. Done well, it allows developers to guide the model's behavior, adapt it to domain-specific needs, and even handle problems the model wasn't explicitly trained on. A common technique here is in-context learning, where the model infers patterns from examples embedded directly in the prompt—no fine-tuning required.

In practice, prompts are often organized as templates: a fixed instruction with variable fields that accept dynamic input. This makes prompts reusable and easier to manage across different parts of an application. A widely used pattern is few-shot prompting, where you include a handful of examples to teach the model how to generalize to similar inputs.

Well-crafted prompts are surprisingly powerful. They can coax high-quality, domain-aware output from an LLM without needing extra training data. For instance, chatbots often embed recent conversation turns into the prompt so the model maintains context and produces coherent, multi-turn replies. Prompt engineering can often take you very far, making it a lightweight yet effective tool for many real-world applications.

LangChain builds on this idea with abstractions for managing and reusing prompts consistently, which we'll explore in the next chapter. That said, prompt engineering alone has limits—especially when applications need to ground answers in user-specific or enterprise data. In those cases, the natural next step is Retrieval-Augmented Generation (RAG), which augments prompts with knowledge pulled dynamically from external sources.

</template>
<template #vi>

Prompt cho mô hình ngôn ngữ lớn (LLM) có thể đơn giản như một lệnh duy nhất, hoặc phức tạp như một khối chỉ dẫn kèm ví dụ và context. Prompt engineering là nghệ thuật thiết kế các input này sao cho mô hình hiểu tác vụ và cho ra câu trả lời hữu ích, chính xác. Làm tốt, nó cho phép lập trình viên dẫn dắt hành vi mô hình, thích ứng với nhu cầu theo miền, thậm chí xử lý cả những bài toán mô hình chưa từng được huấn luyện tường minh. Một kỹ thuật phổ biến ở đây là in-context learning (học trong ngữ cảnh), nơi mô hình suy ra quy luật từ các ví dụ nhúng thẳng trong prompt — không cần fine-tuning.

Trên thực tế, prompt thường được tổ chức thành template: một chỉ dẫn cố định với các trường biến nhận input động. Nhờ đó prompt tái dùng được và dễ quản lý xuyên suốt các phần của ứng dụng. Một mẫu dùng rộng rãi là few-shot prompting (prompting few-shot), nơi bạn đưa vào vài ví dụ để dạy mô hình cách khái quát hóa sang input tương tự.

Prompt soạn khéo mạnh mẽ đến ngạc nhiên. Chúng có thể khơi ra output chất lượng cao, bám sát miền từ LLM mà không cần thêm dữ liệu huấn luyện. Ví dụ, chatbot thường nhúng các lượt trò chuyện gần đây vào prompt để mô hình giữ được context và trả lời mạch lạc qua nhiều lượt. Prompt engineering thường đưa bạn đi rất xa, khiến nó thành công cụ nhẹ mà hiệu quả cho nhiều ứng dụng thực tế.

LangChain phát triển ý tưởng này bằng các lớp trừu tượng giúp quản lý và tái dùng prompt nhất quán — ta sẽ khám phá ở chương sau. Dù vậy, chỉ riêng prompt engineering cũng có giới hạn — nhất là khi ứng dụng cần neo (ground) đáp án vào dữ liệu riêng của người dùng hay doanh nghiệp. Trong những trường hợp đó, bước tiếp theo tự nhiên là Retrieval-Augmented Generation (RAG), tức bổ sung cho prompt tri thức lấy động từ nguồn ngoài.

</template>
</Parallel>

### <span class="hh-en">1.5.2 Retrieval Augmented Generation (RAG)</span> <span class="hh-vi">1.5.2 Tạo sinh tăng cường truy hồi (RAG)</span>

<Parallel>
<template #en>

One of the most effective ways to improve LLM responses is to ground them in your own data. Instead of relying only on what the model learned during pretraining, you can retrieve relevant context from a local knowledge base—usually stored in a vector database—and add it to the prompt. This approach, called Retrieval-Augmented Generation (RAG), has become a core pattern in modern LLM applications.

The workflow begins with building a knowledge base. Documents are ingested, split into smaller chunks, and converted into vector representations using an embedding model. These embeddings capture semantic meaning, making it possible to compare text by similarity rather than exact wording. LangChain provides tools to load documents in many formats, split them efficiently, and generate embeddings, then store everything in a vector database.

</template>
<template #vi>

Một trong những cách hiệu quả nhất để cải thiện câu trả lời của LLM là neo chúng vào dữ liệu của chính bạn. Thay vì chỉ dựa vào những gì mô hình học được lúc tiền huấn luyện, bạn có thể truy hồi context liên quan từ kho tri thức cục bộ — thường lưu trong cơ sở dữ liệu vector — rồi thêm vào prompt. Cách tiếp cận này gọi là Retrieval-Augmented Generation (RAG), đã thành mẫu thiết kế lõi trong các ứng dụng LLM hiện đại.

Workflow bắt đầu bằng việc dựng kho tri thức. Document được nạp vào, chia thành chunk nhỏ hơn rồi chuyển thành biểu diễn vector bằng embedding model. Các embedding này nắm bắt ý nghĩa ngữ nghĩa, giúp so sánh text theo độ tương đồng thay vì khớp từng chữ. LangChain cung cấp công cụ nạp document nhiều định dạng, chia nhỏ hiệu quả, sinh embedding rồi lưu mọi thứ vào cơ sở dữ liệu vector.

</template>
</Parallel>

<figure id="fig-1-9" data-figs="1.9">
  <img src="/figs/ch01/fig-1-9.jpg" alt="Fig. 1.9 Documents chunked and embedded into a vector store" />
  <figcaption><strong>Fig. 1.9</strong> A collection of documents is split into text chunks and transformed into vector-based embeddings. Both text chunks and related embeddings are then stored in a vector store.<br><strong>Hình 1.9</strong> Một tập document được chia thành các chunk text rồi biến thành embedding dạng vector. Cả chunk text lẫn embedding liên quan sau đó đều lưu trong vector store.</figcaption>
</figure>

<Parallel>
<template #en>

RAG offers multiple benefits:

1. **Efficiency:** instead of passing an entire document to the model, you retrieve only the key chunks—keeping inputs concise, reducing token costs, and working within context limits.
2. **Accuracy:** responses are grounded on real data, reducing the risk of hallucinations. In Chapter 6, you'll learn techniques for having the LLM cite its sources, further improving transparency and trust.
3. **Flexibility:** by swapping embedding models, retrievers, or vector stores, you can adapt the same pattern to different domains and requirements.

</template>
<template #vi>

RAG mang lại nhiều lợi ích:

1. **Hiệu quả (Efficiency):** thay vì đưa cả document cho mô hình, bạn chỉ truy hồi những chunk then chốt — giữ input gọn, giảm chi phí token và nằm trong giới hạn context.
2. **Chính xác (Accuracy):** câu trả lời neo vào dữ liệu thật, giảm nguy cơ ảo giác (hallucination). Ở chương 6, bạn sẽ học kỹ thuật bắt LLM trích dẫn nguồn, giúp tăng thêm tính minh bạch và niềm tin.
3. **Linh hoạt (Flexibility):** bằng cách thay embedding model, retriever hay vector store, bạn có thể thích ứng cùng một mẫu cho nhiều miền và yêu cầu khác nhau.

</template>
</Parallel>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

"Grounding" an LLM involves crafting prompts that include context pulled from a trusted knowledge source—often stored in a vector store. This ensures that the LLM generates its response based on verified facts rather than relying solely on its pre-trained knowledge, which may include outdated or unreliable data.

</template>
<template #vi>

"Grounding" (neo căn cứ) một LLM nghĩa là soạn prompt có kèm context lấy từ nguồn tri thức đáng tin — thường lưu trong vector store. Điều này đảm bảo LLM sinh câu trả lời dựa trên sự thật đã kiểm chứng thay vì chỉ dựa vào kiến thức tiền huấn luyện, vốn có thể chứa dữ liệu lỗi thời hay thiếu tin cậy.

</template>
</Parallel>

</CalloutBox>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

A "hallucination" is when a large language model generates an incorrect, misleading, or fabricated response. This happens when the model draws from poor-quality data during training or lacks sufficient information to answer accurately. Due to their auto-regressive nature, LLMs will try to generate a response even when relevant content is missing—leading to hallucinations as they "fill in the gaps" with plausible-sounding but incorrect information.

</template>
<template #vi>

"Hallucination" (ảo giác) là khi mô hình ngôn ngữ lớn sinh ra câu trả lời sai, gây hiểu lầm hoặc bịa đặt. Chuyện này xảy ra khi mô hình học từ dữ liệu kém chất lượng lúc huấn luyện, hoặc thiếu thông tin để trả lời chính xác. Do bản chất tự hồi quy (auto-regressive), LLM vẫn cố sinh câu trả lời ngay cả khi thiếu nội dung liên quan — dẫn tới ảo giác khi chúng "lấp chỗ trống" bằng thông tin nghe có vẻ hợp lý nhưng thực ra sai.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

To make RAG reliable, prompts should explicitly instruct the LLM to rely only on the retrieved context. LangChain also supports guardrails and validators to help enforce safe behavior. In high-stakes cases, human-in-the-loop review remains the best safeguard.

In short, RAG bridges the gap between static pretrained models and dynamic, domain-specific applications. By teaching your app to "speak the same language" as the LLM—vectors—you unlock a practical way to deliver grounded, verifiable, and cost-efficient answers. If prompt engineering and RAG still don't meet your needs, the next step is fine-tuning the model, which we'll revisit later in the book.

</template>
<template #vi>

Để RAG đáng tin, prompt nên chỉ dẫn tường minh để LLM chỉ dựa vào context đã truy hồi. LangChain cũng hỗ trợ guardrail (lan can an toàn) và validator (bộ kiểm định) giúp ép hành vi an toàn. Trong các trường hợp rủi ro cao, rà soát human-in-the-loop vẫn là chốt chặn tốt nhất.

Tóm lại, RAG bắc cầu nối giữa mô hình tiền huấn luyện tĩnh và ứng dụng động theo miền. Bằng cách dạy app của bạn "nói cùng ngôn ngữ" với LLM — tức vector — bạn mở ra cách thực tế để mang đến đáp án có căn cứ, kiểm chứng được và tiết kiệm chi phí. Nếu prompt engineering và RAG vẫn chưa đủ, bước tiếp theo là fine-tuning mô hình — ta sẽ còn quay lại sau trong sách.

</template>
</Parallel>

### <span class="hh-en">1.5.3 Fine-tuning</span> <span class="hh-vi">1.5.3 Fine-tuning</span>

<Parallel>
<template #en>

Fine-tuning is the process of adapting a pre-trained LLM to perform better in a specific task or domain. This is done by training the model on a curated dataset of examples that capture the style, terminology, and reasoning patterns you want it to master. Traditionally, fine-tuning required specialized ML frameworks and access to powerful hardware, but today many platforms—including OpenAI's fine-tuning API and several open-source toolkits—make it possible with just a dataset upload and minimal configuration.

The main benefit of fine-tuning is efficiency: once a model has absorbed domain-specific knowledge, you don't need to stuff every prompt with long instructions or examples. Instead, the model "knows" how to respond in your context. The trade-offs, however, are real. Preparing high-quality datasets takes time and expertise, and training runs can be costly since they often require GPUs.

Recent advances like Low-Rank Adaptation (LoRA) and other parameter-efficient fine-tuning methods have lowered both cost and complexity, making fine-tuning more accessible. Related techniques, such as instruction tuning and reinforcement learning from human feedback (RLHF), push models to follow directions more reliably, though they typically demand more engineering effort and infrastructure.

Whether fine-tuning is truly necessary is an ongoing debate. General-purpose LLMs are surprisingly strong out-of-the-box, especially when paired with Retrieval-Augmented Generation (RAG). In fact, research by Heydar Soudani, Evangelos Kanoulas, and Faegheh Hasibi ("Fine-Tuning vs. Retrieval-Augmented Generation for Less Popular Knowledge") shows that RAG often outperforms fine-tuning by letting you provide context dynamically at runtime, reducing both costs and retraining needs.

That said, in highly specialized domains—such as medicine, law, or finance—fine-tuning remains invaluable. It allows models to capture domain-specific jargon and workflows in ways generic models struggle to match. Well-known examples include:

- BioMistral (biology and life sciences)
- LexisNexis's legal-domain LLM ("LexiGPT")
- BloombergGPT (finance)
- Anthropic's Claude Code and similar code-focused models

In summary, fine-tuning customizes an LLM for domain expertise and specialized accuracy, but it comes at a cost in time, money, and complexity. As a developer, you'll need to weigh when it's truly worth it versus when RAG or prompt engineering will get you there faster.

</template>
<template #vi>

Fine-tuning (tinh chỉnh) là quá trình thích ứng một LLM tiền huấn luyện để làm tốt hơn trong một tác vụ hay miền cụ thể. Việc này thực hiện bằng cách huấn luyện mô hình trên tập dữ liệu ví dụ được tuyển chọn, nắm bắt văn phong, thuật ngữ và kiểu suy luận mà bạn muốn nó thành thạo. Trước đây fine-tuning đòi hỏi framework ML chuyên dụng và phần cứng mạnh, nhưng ngày nay nhiều nền tảng — gồm fine-tuning API của OpenAI và một số bộ công cụ mã nguồn mở — giúp bạn làm được chỉ bằng cách tải dataset lên với cấu hình tối thiểu.

Lợi ích chính của fine-tuning là hiệu quả: một khi mô hình đã thấm nhuần tri thức theo miền, bạn không cần nhồi mọi prompt bằng chỉ dẫn hay ví dụ dài dòng. Thay vào đó, mô hình "biết" cách trả lời trong ngữ cảnh của bạn. Tuy nhiên, đánh đổi cũng là thật. Chuẩn bị dataset chất lượng cao tốn thời gian và chuyên môn, còn các lượt huấn luyện có thể đắt đỏ vì thường cần GPU.

Những tiến bộ gần đây như Low-Rank Adaptation (LoRA, thích ứng hạng thấp) và các phương pháp fine-tuning hiệu quả tham số (parameter-efficient) khác đã hạ cả chi phí lẫn độ phức tạp, khiến fine-tuning dễ tiếp cận hơn. Các kỹ thuật liên quan như instruction tuning (tinh chỉnh theo chỉ dẫn) và học tăng cường từ phản hồi con người (reinforcement learning from human feedback, RLHF) thúc mô hình tuân thủ hướng dẫn đáng tin hơn, dù thường đòi hỏi thêm công sức kỹ thuật và hạ tầng.

Liệu fine-tuning có thật sự cần thiết hay không vẫn là chủ đề tranh luận. Các LLM đa dụng vốn đã mạnh đáng ngạc nhiên ngay khi dùng, nhất là khi kết hợp với Retrieval-Augmented Generation (RAG). Thực tế, nghiên cứu của Heydar Soudani, Evangelos Kanoulas và Faegheh Hasibi ("Fine-Tuning vs. Retrieval-Augmented Generation for Less Popular Knowledge" — Tinh chỉnh so với RAG cho tri thức ít phổ biến) cho thấy RAG thường vượt fine-tuning nhờ cho phép cung cấp context động lúc chạy, giảm cả chi phí lẫn nhu cầu huấn luyện lại.

Dù vậy, trong những miền rất chuyên biệt — như y khoa, luật hay tài chính — fine-tuning vẫn vô giá. Nó giúp mô hình nắm được biệt ngữ và quy trình theo miền theo cách mà mô hình generic khó bì kịp. Các ví dụ nổi tiếng gồm:

- BioMistral (sinh học và khoa học sự sống)
- LLM mảng luật của LexisNexis ("LexiGPT")
- BloombergGPT (tài chính)
- Claude Code của Anthropic và các mô hình chuyên code tương tự

Tóm lại, fine-tuning tùy biến LLM cho chuyên môn theo miền và độ chính xác chuyên biệt, nhưng phải trả giá bằng thời gian, tiền bạc và độ phức tạp. Là lập trình viên, bạn cần cân nhắc khi nào nó thật sự đáng, và khi nào RAG hay prompt engineering sẽ đưa bạn tới đích nhanh hơn.

</template>
</Parallel>

## <span class="hh-en">1.6 Which LLMs to choose</span> <span class="hh-vi">1.6 Nên chọn LLM nào</span>

<Parallel>
<template #en>

When developing LLM-based applications, you'll find a wide range of models to choose from. Some are proprietary, accessible via subscription or pay-as-you-go APIs, while others are open source and can be self-hosted. Most modern LLMs offer REST APIs for easy integration and user-friendly chat interfaces. Many also come in different size variants, letting you balance performance, speed, and cost.

LangChain makes it simple to integrate with a variety of LLMs. Thanks to its standardized interface, you can switch models with minimal code changes—an essential feature in today's fast-evolving LLM landscape. Below are key considerations for choosing the right LLM for a specific task.

- **Model Purpose:** for general tasks like summarization, translation, classification, or sentiment analysis, most large model families (GPT, Gemini, Claude, Llama, Mistral) handle these as standard capabilities. For specialized tasks—such as code generation—seek out models that are optimized or fine-tuned for that purpose. For instance, Claude Sonnet and Meta's Code Llama variants are well-regarded for coding tasks.
- **Context Window size:** a larger context window lets your application handle longer prompts and documents. For example, some models support up to 2 million tokens, while many others offer 128K–256K tokens. Keep in mind: larger windows can increase both performance overhead and cost, especially for commercial APIs that charge per token.
- **Multilingual Support:** if your app needs to handle multiple languages, opt for models with strong multilingual training. Qwen and Llama are especially capable in both Western and Asian languages. Some models may specialize—for example, certain Gemma releases are optimized for Japanese.
- **Model size:** LLMs range from small (1B parameters) to very large (trillions of parameters). Smaller models can be more cost-effective and faster, often sufficient for simpler tasks. For example, OpenAI mini and nano versions offer impressive accuracy at a lower cost and latency than its full-size counterpart.
- **Speed:** smaller and mid-size models typically respond faster. If responsiveness is critical (e.g., in chatbots), benchmark both performance and accuracy.
- **Instruction vs Reasoning:** a key distinction in LLM behavior is between instruction models and reasoning models. Instruction models, such as OpenAI's GPT-4 series or Google Gemini Pro, are best suited when you already know exactly how a task should be performed and want the LLM to follow your detailed directions. They excel at accurately executing well-described instructions. You can think of them as reliable junior assistants: fast, precise, and effective when the steps are clear. Reasoning models, such as OpenAI's o-series or Google Gemini Thinking, are designed for situations where the task is defined but the method is not. These models not only execute work but also decide how to approach it. They are closer to senior problem-solvers—capable of planning, adapting, and filling in missing details. The trade-offs are cost and speed: reasoning models are generally slower and more expensive, while instruction models are faster and more economical. Choosing between them depends on whether you want the model to simply follow a plan you provide or to figure out the plan itself.
- **Open-Source vs. Proprietary:** open-source models (Llama, Mistral, Qwen, Falcon) provide stronger data privacy and allow on-premise or private cloud deployment. Proprietary models are easier to set up via API and may deliver best-in-class performance out of the box—but long-term costs can be high. Many teams start with commercial APIs, then migrate to open-source hosting for cost or compliance reasons.

By weighing these factors, you can select an LLM that aligns with your project's goals, technical requirements, and budget. Keep in mind that your application may involve multiple tasks, each with its own demands for accuracy, speed, and cost-efficiency. In many cases, it's wise to configure your system to use different models for different tasks. For example, in one recent project, I used GPT-4o Mini for summarization and sentiment analysis, o3 to interpret and route user queries to the appropriate agents, and GPT-4.1 for answer synthesis—balancing performance and cost across the workflow.

</template>
<template #vi>

Khi phát triển ứng dụng dùng LLM, bạn sẽ thấy rất nhiều mô hình để lựa chọn. Có mô hình độc quyền (proprietary), truy cập qua gói thuê bao hay API trả theo dùng; có mô hình mã nguồn mở, tự host được. Hầu hết LLM hiện đại đều có REST API để tích hợp dễ dàng và giao diện chat thân thiện. Nhiều mô hình còn có các biến thể kích cỡ khác nhau để bạn cân bằng hiệu năng, tốc độ và chi phí.

LangChain giúp tích hợp đa dạng LLM thật đơn giản. Nhờ giao diện chuẩn hóa, bạn có thể đổi mô hình mà chỉ sửa code chút ít — tính năng thiết yếu trong bối cảnh LLM biến đổi nhanh như hiện nay. Dưới đây là các yếu tố then chốt khi chọn đúng LLM cho một tác vụ cụ thể.

- **Mục đích mô hình (Model Purpose):** với tác vụ chung như tóm tắt, dịch thuật, phân loại hay phân tích cảm xúc, hầu hết các họ mô hình lớn (GPT, Gemini, Claude, Llama, Mistral) đều coi đó là năng lực chuẩn. Với tác vụ chuyên biệt — như sinh code — hãy tìm mô hình được tối ưu hay fine-tuning riêng cho mục đích đó. Ví dụ, Claude Sonnet và các biến thể Code Llama của Meta rất được đánh giá cao cho tác vụ code.
- **Kích thước context window:** context window lớn hơn giúp ứng dụng xử lý prompt và tài liệu dài hơn. Ví dụ, có mô hình hỗ trợ tới 2 triệu token, trong khi nhiều mô hình khác ở mức 128K–256K token. Lưu ý: cửa sổ lớn hơn có thể tăng cả chi phí hiệu năng lẫn tiền bạc, nhất là với API thương mại tính phí theo token.
- **Hỗ trợ đa ngôn ngữ (Multilingual Support):** nếu app cần xử lý nhiều ngôn ngữ, hãy chọn mô hình được huấn luyện đa ngữ tốt. Qwen và Llama đặc biệt giỏi cả ngôn ngữ phương Tây lẫn châu Á. Một số mô hình có thể chuyên biệt — ví dụ vài bản Gemma được tối ưu cho tiếng Nhật.
- **Kích thước mô hình (Model size):** LLM trải từ nhỏ (1B tham số) đến rất lớn (hàng nghìn tỷ tham số). Mô hình nhỏ hơn có thể rẻ và nhanh hơn, thường đã đủ cho tác vụ đơn giản. Ví dụ, các bản mini và nano của OpenAI cho độ chính xác ấn tượng với chi phí và độ trễ thấp hơn hẳn bản full-size.
- **Tốc độ (Speed):** mô hình nhỏ và vừa thường trả lời nhanh hơn. Nếu độ phản hồi là cốt yếu (ví dụ trong chatbot), hãy đo cả hiệu năng lẫn độ chính xác.
- **Instruction và Reasoning:** một điểm phân biệt quan trọng trong hành vi LLM là giữa instruction model (mô hình tuân lệnh) và reasoning model (mô hình suy luận). Instruction model như dòng GPT-4 của OpenAI hay Gemini Pro của Google phù hợp nhất khi bạn đã biết chính xác tác vụ phải làm ra sao và muốn LLM tuân thủ đúng chỉ dẫn chi tiết của mình. Chúng xuất sắc trong việc thực thi chính xác các chỉ dẫn được mô tả rõ. Bạn có thể coi chúng như trợ lý junior đáng tin: nhanh, chuẩn và hiệu quả khi các bước đã rõ ràng. Reasoning model như dòng o-series của OpenAI hay Gemini Thinking của Google được thiết kế cho tình huống mà tác vụ đã rõ nhưng cách làm thì chưa. Các mô hình này không chỉ thực thi mà còn quyết định cách tiếp cận. Chúng gần với chuyên gia giải quyết vấn đề cấp senior hơn — có khả năng lập kế hoạch, thích ứng và tự lấp chi tiết còn thiếu. Đánh đổi nằm ở chi phí và tốc độ: reasoning model thường chậm và đắt hơn, còn instruction model nhanh và kinh tế hơn. Chọn bên nào tùy vào việc bạn muốn mô hình chỉ tuân theo kế hoạch bạn đưa, hay tự vạch ra kế hoạch.
- **Mã nguồn mở và độc quyền (Open-Source vs. Proprietary):** mô hình mở (Llama, Mistral, Qwen, Falcon) cho riêng tư dữ liệu tốt hơn và cho phép triển khai on-premise hay cloud riêng. Mô hình độc quyền dựng qua API dễ hơn và có thể cho hiệu năng hàng đầu ngay khi dùng — nhưng chi phí dài hạn có thể cao. Nhiều team khởi đầu bằng API thương mại rồi chuyển sang tự host mô hình mở vì lý do chi phí hay tuân thủ.

Cân nhắc các yếu tố này, bạn có thể chọn LLM phù hợp với mục tiêu dự án, yêu cầu kỹ thuật và ngân sách. Hãy nhớ rằng ứng dụng của bạn có thể gồm nhiều tác vụ, mỗi tác vụ đòi hỏi riêng về độ chính xác, tốc độ và hiệu quả chi phí. Trong nhiều trường hợp, khôn ngoan nhất là cấu hình hệ thống dùng mô hình khác nhau cho tác vụ khác nhau. Ví dụ, trong một dự án gần đây tôi dùng GPT-4o Mini cho tóm tắt và phân tích cảm xúc, o3 để diễn giải và định tuyến truy vấn người dùng tới agent phù hợp, còn GPT-4.1 để tổng hợp đáp án — cân bằng hiệu năng và chi phí xuyên suốt workflow.

</template>
</Parallel>

## <span class="hh-en">1.7 What You'll Learn from this Book</span> <span class="hh-vi">1.7 Bạn sẽ học được gì từ cuốn sách này</span>

<Parallel>
<template #en>

If you've read this far, you already recognize the value of building applications powered by large language models. LLM interaction is rapidly becoming a core feature of modern software—similar to how websites, in the early 2000s, opened up a new communication channel for server-based applications. And this shift is only accelerating.

We'll begin with prompt engineering, the foundational skill for effective interaction with LLMs. You'll start by experimenting interactively with ChatGPT, then move to programmatic access via REST APIs. These exercises will establish the backbone for many projects in this book.

From there, we'll use LangChain to build two categories of applications: custom engines (such as summarization and Q&A systems) and chatbots that combine conversational fluency with knowledge retrieval. Each project will be small and self-contained, but all will share a common background theme in the travel industry, so you can see how the ideas fit together in a coherent domain.

Once those foundations are in place, we'll move to LangGraph to build AI agents—applications that can orchestrate multi-step workflows, coordinate tools, and make adaptive decisions. This will be your introduction to the most advanced class of LLM-powered systems, where engines and tools come together into dynamic, autonomous applications. To make this approachable, I'll start with a simple Python script and then extend it step by step. Each extension will branch into a different capability—such as tool use, planning, or memory—so you can see how agents grow in sophistication without being overwhelmed all at once.

We'll also take a deep dive into Retrieval-Augmented Generation (RAG), the architectural pattern behind many real-world systems. RAG concepts will be introduced through short, focused scripts—some independent, others progressively refined into more advanced workflows—so you can master both fundamentals and cutting-edge techniques.

Although the examples reference OpenAI models for accessibility and quick wins, you'll also learn how to use open-source models through the inference engines listed in Appendix E. This way, you'll gain the skills to build and deploy applications that are cost-effective, privacy-conscious, and fully under your control.

Beyond building, you'll explore the entire lifecycle of LLM applications: debugging, monitoring, and refining with LangSmith; orchestrating complex workflows with LangGraph; and applying best practices for production deployment to ensure scalability and maintainability.

By the end of this book, you'll have built a portfolio of working applications, learned the core architectural patterns, and developed the skills to design and implement LLM-powered systems with confidence. You won't just understand how these applications work—you'll be ready to keep innovating and pushing the boundaries of what's possible with LangChain, LangGraph, and large language models.

</template>
<template #vi>

Nếu đã đọc tới đây, bạn hẳn đã thấy rõ giá trị của việc xây ứng dụng dùng mô hình ngôn ngữ lớn. Tương tác với LLM đang nhanh chóng thành tính năng lõi của phần mềm hiện đại — tương tự cách website hồi đầu những năm 2000 đã mở ra kênh giao tiếp mới cho các ứng dụng chạy trên server. Và sự chuyển dịch này chỉ ngày càng tăng tốc.

Ta sẽ bắt đầu với prompt engineering — kỹ năng nền tảng để tương tác hiệu quả với LLM. Bạn sẽ khởi động bằng cách thử nghiệm tương tác với ChatGPT, rồi chuyển sang truy cập bằng code qua REST API. Các bài tập này sẽ tạo xương sống cho nhiều dự án trong sách.

Từ đó, ta dùng LangChain để xây hai nhóm ứng dụng: engine tùy chỉnh (như hệ thống tóm tắt và Q&A) và chatbot kết hợp sự trôi chảy hội thoại với truy hồi tri thức. Mỗi dự án đều nhỏ gọn, khép kín, nhưng tất cả cùng chia sẻ một bối cảnh chung trong ngành du lịch để bạn thấy các ý tưởng khớp với nhau ra sao trong một miền nhất quán.

Khi nền móng đã vững, ta chuyển sang LangGraph để xây AI agent — những ứng dụng có thể điều phối workflow nhiều bước, phối hợp tool và ra quyết định thích ứng. Đây sẽ là lời giới thiệu của bạn với dòng hệ thống dùng LLM tiên tiến nhất, nơi engine và tool hòa vào nhau thành ứng dụng động, tự chủ. Để dễ tiếp cận, tôi sẽ bắt đầu từ một script Python đơn giản rồi mở rộng từng bước. Mỗi lần mở rộng rẽ sang một năng lực khác — như dùng tool, lập kế hoạch hay bộ nhớ — để bạn thấy agent tinh vi dần lên mà không bị ngợp ngay một lúc.

Ta cũng sẽ lặn sâu vào Retrieval-Augmented Generation (RAG) — mẫu kiến trúc đứng sau nhiều hệ thống thực tế. Các khái niệm RAG sẽ được giới thiệu qua những script ngắn, tập trung — có script độc lập, có script được mài giũa dần thành workflow nâng cao — để bạn nắm vững cả nền tảng lẫn kỹ thuật tiên tiến nhất.

Dù các ví dụ dùng mô hình OpenAI cho dễ tiếp cận và có thành quả nhanh, bạn cũng sẽ học cách dùng mô hình mã nguồn mở qua các engine suy luận (inference engine) liệt kê trong Phụ lục E. Nhờ đó bạn có kỹ năng xây và triển khai ứng dụng vừa tiết kiệm chi phí, vừa tôn trọng riêng tư, lại hoàn toàn nằm trong tầm kiểm soát của mình.

Không chỉ dừng ở xây dựng, bạn còn khám phá trọn vòng đời ứng dụng LLM: gỡ lỗi, giám sát và mài giũa bằng LangSmith; điều phối workflow phức tạp bằng LangGraph; và áp dụng thực hành tốt khi triển khai production để đảm bảo mở rộng và bảo trì được.

Kết thúc cuốn sách, bạn sẽ có trong tay một loạt ứng dụng chạy được, đã học các mẫu kiến trúc lõi và rèn được kỹ năng thiết kế, cài đặt hệ thống dùng LLM một cách tự tin. Bạn sẽ không chỉ hiểu các ứng dụng này vận hành ra sao — mà còn sẵn sàng tiếp tục sáng tạo và nới rộng giới hạn của những điều khả thi với LangChain, LangGraph và các mô hình ngôn ngữ lớn.

</template>
</Parallel>

## <span class="hh-en">1.8 Recap on LLM terminology</span> <span class="hh-vi">1.8 Ôn lại thuật ngữ LLM</span>

<Parallel>
<template #en>

If you're new to LangChain, LLMs, and LLM applications, you'll encounter many terms in this chapter. The following table will help clarify these concepts.

**Table 1.1 LLM Application Glossary**

</template>
<template #vi>

Nếu bạn mới đến với LangChain, LLM và ứng dụng LLM, bạn sẽ gặp nhiều thuật ngữ trong chương này. Bảng sau sẽ giúp làm rõ các khái niệm đó.

**Bảng 1.1 Bảng thuật ngữ ứng dụng LLM**

</template>
</Parallel>

<Parallel>
<template #en>

| Term | Definition |
|---|---|
| LLM | A Large Language Model trained on vast text datasets to perform tasks like understanding, generating, and summarizing text. |
| Embedding | Numerical vector representations of words or tokens in a high-dimensional space, capturing their semantic and syntactic meaning. |
| Embedding Model | Models that convert text into vectors, capturing the meaning for efficient processing and retrieval in LangChain. |
| Vector Store | A specialized database for storing and retrieving vector-based representations of documents, supporting efficient search and retrieval. |
| Prompt | A request to guide the LLM, often created from templates and user inputs, for processing specific tasks. |
| Prompt Engineering | The craft of designing effective prompts to guide the LLM in generating accurate responses, often through trial and refinement. |
| Completion | The response generated by an LLM when given a prompt, based on the model's predictive text abilities. |
| LLM-Based Engine | A backend service using LLMs for tasks like summarization or analysis, powering other applications with language processing. |
| LLM-Based Chatbot | A chatbot using an LLM, optimized with prompts and instructions to guide interactions and maintain safety and relevance. |
| RAG | Retrieval Augmented Generation combines LLM outputs with context retrieved from a local knowledge base for better accuracy. |
| Grounding | Supplying the LLM with verified context from a trusted source to ensure reliable responses. |
| Hallucination | The model's tendency to generate incorrect or fabricated information when lacking sufficient context or relying on low-quality data. |
| LLM-Based Agent | An autonomous system that orchestrates complex workflows by coordinating across multiple tools, including remote tools hosted by MCP servers, and data sources, executing multi-step tasks through interactions with a language model. |
| Fine-Tuning | Adapting a pre-trained LLM for specific tasks by training it on examples, enhancing its domain-specific knowledge. |

Each term has been introduced in the chapter to support your understanding of LangChain and its applications.

</template>
<template #vi>

| Thuật ngữ (Term) | Định nghĩa |
|---|---|
| LLM | Mô hình ngôn ngữ lớn huấn luyện trên tập text khổng lồ để làm các tác vụ như hiểu, sinh và tóm tắt text. |
| Embedding | Biểu diễn vector số của từ hay token trong không gian nhiều chiều, nắm bắt ý nghĩa ngữ nghĩa và cú pháp của chúng. |
| Embedding Model | Mô hình chuyển text thành vector, nắm bắt ý nghĩa để xử lý và truy hồi hiệu quả trong LangChain. |
| Vector Store | Cơ sở dữ liệu chuyên dụng để lưu và truy hồi biểu diễn dạng vector của document, hỗ trợ tìm kiếm và truy hồi hiệu quả. |
| Prompt | Yêu cầu dẫn dắt LLM, thường tạo từ template và input người dùng, để xử lý tác vụ cụ thể. |
| Prompt Engineering | Nghệ thuật thiết kế prompt hiệu quả để dẫn dắt LLM sinh câu trả lời chính xác, thường qua thử nghiệm và mài giũa. |
| Completion | Câu trả lời do LLM sinh ra khi được cho prompt, dựa trên khả năng đoán text của mô hình. |
| LLM-Based Engine | Dịch vụ backend dùng LLM cho các tác vụ như tóm tắt hay phân tích, tiếp sức xử lý ngôn ngữ cho ứng dụng khác. |
| LLM-Based Chatbot | Chatbot dùng LLM, tối ưu bằng prompt và chỉ dẫn để dẫn dắt tương tác, giữ an toàn và đúng trọng tâm. |
| RAG | Retrieval Augmented Generation kết hợp output của LLM với context truy hồi từ kho tri thức cục bộ để chính xác hơn. |
| Grounding | Cung cấp cho LLM context đã kiểm chứng từ nguồn đáng tin để đảm bảo câu trả lời tin cậy. |
| Hallucination | Xu hướng của mô hình khi sinh thông tin sai hay bịa đặt lúc thiếu context hoặc dựa vào dữ liệu kém chất lượng. |
| LLM-Based Agent | Hệ thống tự chủ điều phối workflow phức tạp bằng cách phối hợp nhiều tool — gồm tool từ xa host trên MCP server — và nguồn dữ liệu, thực thi tác vụ nhiều bước qua tương tác với mô hình ngôn ngữ. |
| Fine-Tuning | Thích ứng LLM tiền huấn luyện cho tác vụ cụ thể bằng cách huấn luyện trên ví dụ, tăng cường tri thức theo miền của nó. |

Mỗi thuật ngữ đều đã được giới thiệu trong chương để hỗ trợ bạn hiểu LangChain và các ứng dụng của nó.

</template>
</Parallel>

## <span class="hh-en">1.9 Summary</span> <span class="hh-vi">1.9 Tổng kết</span>

<Parallel>
<template #en>

- LLMs have rapidly evolved into core building blocks for modern applications, enabling tasks like summarization, semantic search, and conversational assistants.
- Without frameworks, teams often reinvent the wheel—managing ingestion, embeddings, retrieval, and orchestration with brittle, one-off code. LangChain addresses this by standardizing these patterns into modular, reusable components.
- LangChain's modular architecture builds on loaders, splitters, embedding models, retrievers, and vector stores, making it straightforward to build engines such as summarization and Q&A systems.
- Conversational use cases demand more than static pipelines. LLM-based chatbots extend engines with dialogue management and memory, allowing adaptive, multi-turn interactions.
- Beyond chatbots, AI agents represent the most advanced type of LLM application. Agents orchestrate multi-step workflows and tools under LLM guidance, with frameworks like LangGraph designed to make this practical and maintainable.
- Retrieval-Augmented Generation (RAG) is a foundational pattern that grounds LLM outputs in external knowledge, improving accuracy while reducing hallucinations and token costs.
- Prompt engineering remains a critical skill for shaping LLM behavior, but when prompts alone aren't enough, RAG or even fine-tuning can extend capabilities further.

</template>
<template #vi>

- LLM đã nhanh chóng tiến hóa thành khối dựng lõi của ứng dụng hiện đại, đảm đương các tác vụ như tóm tắt, tìm kiếm ngữ nghĩa và trợ lý hội thoại.
- Không có framework, các team thường phát minh lại bánh xe — quản lý ingestion, embedding, truy hồi và điều phối bằng code một lần mong manh. LangChain giải quyết điều này bằng cách chuẩn hóa các mẫu đó thành thành phần mô-đun, tái dùng được.
- Kiến trúc mô-đun của LangChain xây trên loader, splitter, embedding model, retriever và vector store, giúp việc xây engine như hệ thống tóm tắt và Q&A trở nên thẳng tuột.
- Use case hội thoại đòi hỏi hơn pipeline tĩnh. Chatbot dùng LLM mở rộng engine bằng quản lý hội thoại và bộ nhớ, cho phép tương tác nhiều lượt thích ứng.
- Vượt lên chatbot, AI agent là loại ứng dụng LLM tiên tiến nhất. Agent điều phối workflow và tool nhiều bước dưới sự dẫn dắt của LLM, với các framework như LangGraph được thiết kế để việc này khả thi và dễ bảo trì.
- Retrieval-Augmented Generation (RAG) là mẫu nền tảng neo output của LLM vào tri thức ngoài, tăng độ chính xác đồng thời giảm ảo giác và chi phí token.
- Prompt engineering vẫn là kỹ năng cốt yếu để định hình hành vi LLM, nhưng khi chỉ prompt thôi chưa đủ, RAG hay thậm chí fine-tuning có thể mở rộng năng lực xa hơn.

</template>
</Parallel>
