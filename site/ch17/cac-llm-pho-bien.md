---
title: "Appendix C: Choosing an LLM"
description: "Tổng quan các mô hình ngôn ngữ lớn phổ biến."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cài đặt môi trường Jupyter</span><span class=\"nav-en\">Setting up Jupyter</span></span>"
  link: "/ch16/cai-dat-jupyter"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cách chọn mô hình</span><span class=\"nav-en\">How to Choose a Model</span></span>"
  link: "/ch17/chon-mo-hinh"
---

# <span class="hh-en">Appendix C. Choosing an LLM</span> <span class="hh-vi">Phụ lục C. Chọn một LLM</span>

## <span class="hh-en">C.1 Popular Large Language Models</span> <span class="hh-vi">C.1 Các mô hình ngôn ngữ lớn phổ biến</span>

<Parallel>
<template #en>

This appendix outlines the key features of the most popular large language models available at the time of writing. It also highlights the criteria to consider when selecting the most suitable LLM for your project.

</template>
<template #vi>

Phụ lục này phác các tính năng chính của các mô hình ngôn ngữ lớn phổ biến nhất ở thời điểm viết. Nó cũng nêu bật các tiêu chí cần cân nhắc khi chọn LLM phù hợp nhất cho project của bạn.

</template>
</Parallel>

### <span class="hh-en">C.1.1 OpenAI GPT-4o and GPT-4.1 series</span> <span class="hh-vi">C.1.1 Dòng OpenAI GPT-4o và GPT-4.1</span>

<Parallel>
<template #en>

OpenAI's GPT-4, launched in March 2023, marked a significant milestone as the first "frontier model" to demonstrate advanced reasoning capabilities. It was also one of the earliest multi-modal models, capable of processing text, images, and later video, enabling diverse applications. While its architecture details remain undisclosed, GPT-4 was rumored to feature 1.8 trillion parameters and employed a "Mixture of Experts" design to enhance accuracy across various use cases.

The GPT-4o series succeeded GPT-4, offering specialized options for different tasks. GPT-4o was optimized for complex, high-accuracy tasks like multi-step reasoning, while GPT-4o-mini targeted simpler applications such as summarization, editing, and translation, replacing GPT-3.5 for these use cases.

The GPT-4.1 series, released in mid-2025, followed GPT-4o and introduced refinements in performance, speed, and cost-efficiency. It retained GPT-4o's strength in complex reasoning while offering better responsiveness and adaptability across a wide range of tasks. With improved balance between accuracy and resource usage, GPT-4.1 became a strong fit for both advanced and general-purpose applications.

LangChain integrates seamlessly with OpenAI models through the langchain-openai package and also supports open-source models using inference engines compatible with the OpenAI REST API, as detailed in Chapter 11.

</template>
<template #vi>

GPT-4 của OpenAI ra mắt tháng 3/2023, đánh dấu một mốc quan trọng với tư cách "mô hình biên" (frontier model) đầu tiên thể hiện năng lực suy luận nâng cao. Nó cũng là một trong các mô hình đa phương thức sớm nhất, xử lý được text, ảnh và sau này video, mở ra các ứng dụng đa dạng. Dù chi tiết kiến trúc không công bố, GPT-4 được đồn có 1,8 nghìn tỷ tham số và dùng thiết kế "Mixture of Experts" để tăng độ chính xác qua nhiều use case.

Dòng GPT-4o kế tiếp GPT-4, cho các lựa chọn chuyên cho từng tác vụ. GPT-4o tối ưu cho các tác vụ phức tạp, đòi chính xác cao như suy luận đa bước, còn GPT-4o-mini nhắm các ứng dụng đơn giản hơn như tóm tắt, biên tập và dịch, thay GPT-3.5 cho các use case này.

Dòng GPT-4.1 ra mắt giữa 2025, nối tiếp GPT-4o và đưa các mài giũa về hiệu năng, tốc độ và hiệu quả chi phí. Nó giữ sức mạnh suy luận phức tạp của GPT-4o mà đáp ứng tốt hơn và thích ứng hơn qua nhiều tác vụ. Với cân bằng tốt hơn giữa chính xác và tài nguyên, GPT-4.1 thành lựa chọn mạnh cho cả ứng dụng nâng cao lẫn đa dụng.

LangChain tích hợp liền mạch với các mô hình OpenAI qua gói langchain-openai và cũng hỗ trợ mô hình mã nguồn mở bằng các engine suy luận tương thích OpenAI REST API như trình bày ở chương 11.

</template>
</Parallel>

### <span class="hh-en">C.1.2 OpenAI o1 and o3 series</span> <span class="hh-vi">C.1.2 Dòng OpenAI o1 và o3</span>

<Parallel>
<template #en>

In September 2024, OpenAI introduced o1, designed for advanced reasoning and multi-step problem-solving with higher accuracy but at significantly higher costs — over 30 times that of GPT-4o-mini.

In December 2024, OpenAI announced the upcoming release of o3 and GPT-o3-mini, scheduled for early 2025, as an evolution of the o1 model with enhanced performance and capabilities.

o3 demonstrates exceptional results across various benchmarks. On the ARC-AGI test, which evaluates "general AI" capabilities, it scored 87.5%, surpassing the 87% achieved by top human performers. For comparison, GPT-3 scored 0%, and GPT-4o scored around 5%. In the Frontier Math benchmark, o3 solved 25% of complex problems, a ground-breaking achievement since no prior LLM managed more than 2%. Its programming abilities were equally remarkable, achieving 99% on a competitive programming benchmark where only top human programmers reach 100%.

o3 is positioned as the first LLM nearing AGI-level (Artificial General Intelligence) capabilities, setting new standards in reasoning, problem-solving, and programming.

</template>
<template #vi>

Tháng 9/2024, OpenAI giới thiệu o1, thiết kế cho suy luận nâng cao và giải quyết vấn đề đa bước với độ chính xác cao hơn nhưng chi phí cao hơn hẳn — gấp hơn 30 lần GPT-4o-mini.

Tháng 12/2024, OpenAI công bố sắp phát hành o3 và GPT-o3-mini, dự kiến đầu 2025, như một tiến hóa của mô hình o1 với hiệu năng và năng lực tăng cường.

o3 cho kết quả xuất sắc qua nhiều benchmark. Ở bài ARC-AGI đánh giá năng lực "AI tổng quát", nó đạt 87,5%, vượt 87% của các cá nhân xuất sắc nhất. Để so sánh, GPT-3 đạt 0% còn GPT-4o khoảng 5%. Ở benchmark Frontier Math, o3 giải 25% bài phức tạp, một thành tựu đột phá vì chưa LLM nào trước đó quá 2%. Khả năng lập trình của nó cũng đáng kể không kém, đạt 99% ở một benchmark lập trình thi đấu mà chỉ các lập trình viên hàng đầu mới chạm 100%.

o3 được định vị là LLM đầu tiên tiệm cận năng lực cấp AGI (Trí tuệ tổng quát nhân tạo), đặt chuẩn mới về suy luận, giải quyết vấn đề và lập trình.

</template>
</Parallel>

### <span class="hh-en">C.1.3 Gemini</span> <span class="hh-vi">C.1.3 Gemini</span>

<Parallel>
<template #en>

In December 2023, Google introduced Gemini 1.5, a family of multimodal models capable of processing text, audio, images, and code. The lineup ranged from Gemini Ultra, designed for advanced tasks using a Mixture of Experts architecture, to Gemini Nano, optimized for lightweight mobile applications. Gemini Ultra surpasses PaLM-2 in benchmarks, excelling in reasoning, math comprehension, and code generation.

Gemini Ultra's standout feature is its large context window, accommodating vast data inputs: up to 1 hour of video, 11 hours of audio, codebases exceeding 30,000 lines, or over 700,000 words. Research tests extended to 10 million tokens, demonstrating its capacity for extensive workloads.

Gemini 2.0, introduced in December 2024, marks a significant advancement in AI, enabling sophisticated reasoning for tasks like multimodal queries, coding, and complex math, powered by Trillium TPUs. Its leading model, Gemini 2.0 Flash, offers fast, high-performance capabilities with support for multimodal input and output, including text, images, video, audio, and steerable multilingual TTS. Enhancing its predecessor, 2.0 Flash operates at twice the speed of 1.5 Pro, integrates native tools, and sets new standards in AI performance.

Gemini 2.5, launched in May 2025, builds on the foundation of Gemini 2.0 with enhanced performance, efficiency, and broader multimodal capabilities. Designed for both advanced and real-time applications, Gemini 2.5 Pro offers improved reasoning, longer context handling, and faster response times across text, image, audio, and video inputs. It introduces better integration with Google's ecosystem, tighter tool use, and more reliable multilingual support, positioning it as a competitive alternative to other state-of-the-art models.

LangChain offers seamless access to Gemini models through the langchain-google-genai package, enabling developers to integrate these powerful models into their applications effortlessly.

</template>
<template #vi>

Tháng 12/2023, Google giới thiệu Gemini 1.5, một họ mô hình đa phương thức xử lý được text, âm thanh, ảnh và code. Dải sản phẩm từ Gemini Ultra thiết kế cho tác vụ nâng cao bằng kiến trúc Mixture of Experts, tới Gemini Nano tối ưu cho ứng dụng di động nhẹ. Gemini Ultra vượt PaLM-2 ở các benchmark, xuất sắc về suy luận, hiểu toán và sinh code.

Tính năng nổi bật của Gemini Ultra là cửa sổ context lớn, chứa được input dữ liệu khổng lồ: tới 1 giờ video, 11 giờ âm thanh, codebase hơn 30.000 dòng hay hơn 700.000 từ. Các test nghiên cứu mở tới 10 triệu token, cho thấy năng lực tải việc lớn.

Gemini 2.0 ra mắt tháng 12/2024, đánh dấu một tiến bộ lớn trong AI, cho suy luận tinh vi ở các tác vụ như truy vấn đa phương thức, lập trình và toán phức tạp, chạy bằng Trillium TPU. Mô hình đầu bảng Gemini 2.0 Flash cho năng lực nhanh, hiệu năng cao, hỗ trợ input và output đa phương thức gồm text, ảnh, video, âm thanh và TTS đa ngữ điều khiển được. Cải tiến so với bản trước, 2.0 Flash chạy nhanh gấp đôi 1.5 Pro, tích hợp tool gốc và đặt chuẩn mới về hiệu năng AI.

Gemini 2.5 ra mắt tháng 5/2025, dựng trên nền Gemini 2.0 với hiệu năng, hiệu quả và năng lực đa phương thức rộng hơn. Thiết kế cho cả ứng dụng nâng cao lẫn thời gian thực, Gemini 2.5 Pro cho suy luận tốt hơn, xử lý context dài hơn và đáp ứng nhanh hơn qua input text, ảnh, âm thanh và video. Nó đưa tích hợp tốt hơn với hệ sinh thái Google, dùng tool chặt hơn và hỗ trợ đa ngữ tin cậy hơn, định vị nó như một lựa chọn cạnh tranh với các mô hình tân tiến khác.

LangChain cho truy cập liền mạch các mô hình Gemini qua gói langchain-google-genai, giúp lập trình viên tích hợp các mô hình mạnh này vào ứng dụng dễ dàng.

</template>
</Parallel>

### <span class="hh-en">C.1.4 Gemma</span> <span class="hh-vi">C.1.4 Gemma</span>

<Parallel>
<template #en>

In February 2024, Google rolled out Gemma, an open-source counterpart to Gemini, designed with a focus on lightweight functionality. Built on the same research and tech-stack as Gemini, Gemma offers model weight files at 2B and 7B parameters, freely accessible for use. The models are optimized to run on NVIDIA GPUs and Google Cloud TPUs. Additionally, Gemma is provided with a toolkit to facilitate effective utilization for both fine-tuning and inference tasks.

</template>
<template #vi>

Tháng 2/2024, Google tung Gemma, một bản mã nguồn mở tương ứng với Gemini, thiết kế chú trọng chức năng nhẹ. Dựng trên cùng nghiên cứu và tech-stack với Gemini, Gemma cho các file trọng số mô hình ở 2B và 7B tham số, truy cập tự do để dùng. Các mô hình tối ưu để chạy trên GPU NVIDIA và Google Cloud TPU. Ngoài ra, Gemma kèm một toolkit để dùng hiệu quả cho cả fine-tuning lẫn suy luận.

</template>
</Parallel>

### <span class="hh-en">C.1.5 Claude</span> <span class="hh-vi">C.1.5 Claude</span>

<Parallel>
<template #en>

In March 2023, Anthropic and Google launched Claude, a language model designed with a strong emphasis on honesty and safety. Claude excels in summarization, coding, writing, and chatbot-based question answering. Although Anthropic has not shared details about its architecture or training, Claude set a new standard by supporting 100,000 tokens, which at the time was the biggest context window, enabling it to handle complex tasks. To improve speed, Anthropic released Claude Instant, optimized for faster performance.

Subsequent updates, including Claude 2 in July 2023, Claude 3 in March 2024, Claude 3.5 in October 2024, and Claude 3.7 in February 2025, enhanced accuracy, safety, and versatility across diverse language tasks. Claude 3.7 is available in the bigger accurate version, called Sonnet and the smaller faster version called Haiku. Claude 3.7 Sonnet is in the same segment as GPT-4.1 and Gemini 2.5 Pro. Haiku can be considered in the same group as GPT-4o-mini.

Anthropic models, including the Claude family, are accessible by installing the langchain-anthropic package.

</template>
<template #vi>

Tháng 3/2023, Anthropic và Google ra mắt Claude, một mô hình ngôn ngữ thiết kế rất chú trọng trung thực và an toàn. Claude xuất sắc về tóm tắt, lập trình, viết lách và hỏi đáp qua chatbot. Dù Anthropic chưa chia sẻ chi tiết kiến trúc hay huấn luyện, Claude đã đặt chuẩn mới khi hỗ trợ 100.000 token — lúc đó là cửa sổ context lớn nhất — giúp nó lo các tác vụ phức tạp. Để tăng tốc, Anthropic phát hành Claude Instant tối ưu cho hiệu năng nhanh hơn.

Các bản cập nhật sau, gồm Claude 2 tháng 7/2023, Claude 3 tháng 3/2024, Claude 3.5 tháng 10/2024 và Claude 3.7 tháng 2/2025, đã tăng cường chính xác, an toàn và đa năng qua nhiều tác vụ ngôn ngữ. Claude 3.7 có bản lớn chính xác tên Sonnet và bản nhỏ nhanh tên Haiku. Claude 3.7 Sonnet cùng phân khúc với GPT-4.1 và Gemini 2.5 Pro. Haiku có thể xếp cùng nhóm với GPT-4o-mini.

Các mô hình Anthropic gồm họ Claude truy cập được bằng cách cài gói langchain-anthropic.

</template>
</Parallel>

### <span class="hh-en">C.1.6 Cohere</span> <span class="hh-vi">C.1.6 Cohere</span>

<Parallel>
<template #en>

Cohere, backed by former Google Brain employees, including Aidan Gomez, co-author of the influential "Attention Is All You Need" paper, focuses exclusively on enterprise needs. Known for precision and consistency, Cohere offers models ranging from 6 billion to 52 billion parameters, allowing organizations to tailor their approach.

Cohere has achieved the highest accuracy among large language models at some point, making it a dependable choice for businesses. Major corporations like Jasper and Spotify have adopted Cohere for advanced natural language processing, highlighting its practical applicability. However, it's worth noting that Cohere's technology comes at a higher cost compared to more widely recognized models from OpenAI. You can access Cohere models from LangChain by installing the langchain-cohere package.

</template>
<template #vi>

Cohere — hậu thuẫn bởi các cựu nhân viên Google Brain, gồm Aidan Gomez đồng tác giả bài báo ảnh hưởng "Attention Is All You Need" — chỉ tập trung vào nhu cầu doanh nghiệp. Nổi tiếng chính xác và nhất quán, Cohere cho các mô hình từ 6 tỷ tới 52 tỷ tham số, giúp tổ chức tùy biến cách tiếp cận.

Cohere từng đạt độ chính xác cao nhất trong các mô hình ngôn ngữ lớn, nên là lựa chọn đáng tin cho doanh nghiệp. Các tập đoàn lớn như Jasper và Spotify đã nhận Cohere cho xử lý ngôn ngữ tự nhiên nâng cao, cho thấy tính ứng dụng thực tế. Tuy nhiên đáng lưu ý là công nghệ Cohere đắt hơn so với các mô hình phổ biến hơn của OpenAI. Bạn có thể truy cập các mô hình Cohere từ LangChain bằng cách cài gói langchain-cohere.

</template>
</Parallel>

### <span class="hh-en">C.1.7 Llama</span> <span class="hh-vi">C.1.7 Llama</span>

<Parallel>
<template #en>

Meta's Llama series of large language models has played a major role in advancing open-access AI. First introduced in 2023 with a 70B-parameter model, Llama quickly evolved into a flexible, open-source platform with smaller variants to suit different computational needs. Built on transformer architecture and trained on diverse public datasets, Llama inspired derivative models like Vicuna and Orca. Over 2023 and 2024, Meta released Llama-2 and Llama-3, including a 405B-parameter model and the introduction of vision capabilities. In April 2025, Meta launched Llama 4, featuring major architectural improvements. The Llama 4 lineup includes Scout (109B parameters, multimodal, 10M token context), Maverick (400B parameters, optimized for reasoning), and Behemoth (a 2T-parameter model still in training, aimed at outperforming current benchmarks). While open-weight, these models come with licensing constraints for commercial use. Llama's scalability, openness, and compatibility with tools like LangChain—via wrappers such as GPT4All and Ollama—make it a powerful resource for both researchers and developers in AI and NLP.

</template>
<template #vi>

Dòng mô hình ngôn ngữ lớn Llama của Meta đã đóng vai trò lớn thúc đẩy AI mở. Ra mắt năm 2023 với một mô hình 70B tham số, Llama nhanh chóng tiến hóa thành một nền mã nguồn mở linh hoạt với các bản nhỏ hơn cho từng nhu cầu tính toán. Dựng trên kiến trúc transformer và huấn luyện trên các dataset công đa dạng, Llama truyền cảm hứng cho các mô hình phái sinh như Vicuna và Orca. Qua 2023 và 2024, Meta phát hành Llama-2 và Llama-3, gồm một mô hình 405B tham số và năng lực thị giác. Tháng 4/2025, Meta ra mắt Llama 4 với các cải tiến kiến trúc lớn. Dải Llama 4 gồm Scout (109B tham số, đa phương thức, context 10M token), Maverick (400B tham số, tối ưu suy luận) và Behemoth (mô hình 2T tham số còn đang huấn luyện, nhắm vượt các benchmark hiện tại). Dù mở trọng số, các mô hình này có ràng buộc giấy phép khi dùng thương mại. Khả năng mở rộng, tính mở và tương thích với các tool như LangChain — qua các wrapper như GPT4All và Ollama — khiến Llama thành tài nguyên mạnh cho cả nhà nghiên cứu lẫn lập trình viên AI và NLP.

</template>
</Parallel>

### <span class="hh-en">C.1.8 Falcon</span> <span class="hh-vi">C.1.8 Falcon</span>

<Parallel>
<template #en>

Developed by the Technology Innovation Institute, Falcon is a transformer-based, causal decoder-only model designed for natural language processing tasks.

Falcon 3, released in December 2024, demonstrates strong performance compared to its peers. For instance, Falcon 3 10B achieves results comparable to Qwen 2.5 7B and Gemma 9B across benchmarks like MUSR and MMLU_PRO, while outperforming them on the MATH benchmark. This positions Falcon 3 as a competitive option among contemporary open-source LLMs.

</template>
<template #vi>

Do Technology Innovation Institute phát triển, Falcon là một mô hình causal decoder-only dựa trên transformer, thiết kế cho các tác vụ xử lý ngôn ngữ tự nhiên.

Falcon 3 ra mắt tháng 12/2024 cho hiệu năng mạnh so với các mô hình cùng lứa. Ví dụ, Falcon 3 10B đạt kết quả tương đương Qwen 2.5 7B và Gemma 9B qua các benchmark như MUSR và MMLU_PRO, mà vượt chúng ở benchmark MATH. Nhờ vậy Falcon 3 là một lựa chọn cạnh tranh trong các LLM mã nguồn mở đương thời.

</template>
</Parallel>

### <span class="hh-en">C.1.9 Mistral</span> <span class="hh-vi">C.1.9 Mistral</span>

<Parallel>
<template #en>

Founded in 2023, Mistral AI has rapidly become a leader in open-source large language models, known for its efficient and high-performing designs. It introduced the Mistral 7B model, followed by the Mixtral 8x7B and 8x22B models—both using Sparse Mixture-of-Experts (MoE) architectures that activate only a subset of parameters per token to improve cost-efficiency and performance. In May 2025, the company released Mistral Medium 3, a mid-sized model optimized for enterprise use, offering strong performance at lower cost and supporting hybrid deployments. Mistral's ongoing innovation and open-source approach position it as a major competitor in the AI space, balancing scalability, affordability, and flexibility across a range of applications.

</template>
<template #vi>

Thành lập năm 2023, Mistral AI đã nhanh chóng thành một tên tuổi hàng đầu về mô hình ngôn ngữ lớn mã nguồn mở, nổi tiếng với các thiết kế hiệu quả và hiệu năng cao. Hãng giới thiệu mô hình Mistral 7B, rồi các mô hình Mixtral 8x7B và 8x22B — cả hai dùng kiến trúc Sparse Mixture-of-Experts (MoE) chỉ kích hoạt một tập con tham số mỗi token để tăng hiệu quả chi phí và hiệu năng. Tháng 5/2025, hãng phát hành Mistral Medium 3, một mô hình cỡ vừa tối ưu cho doanh nghiệp, cho hiệu năng mạnh với chi phí thấp hơn và hỗ trợ triển khai lai. Đổi mới liên tục và cách tiếp cận mã nguồn mở định vị Mistral như một đối thủ lớn trong AI, cân bằng khả năng mở rộng, giá phải chăng và linh hoạt qua nhiều ứng dụng.

</template>
</Parallel>

### <span class="hh-en">C.1.10 Qwen</span> <span class="hh-vi">C.1.10 Qwen</span>

<Parallel>
<template #en>

Qwen, open-sourced on GitHub in August 2023, is a family of LLMs developed by Alibaba Cloud. The models range from 1.8 billion to 72 billion parameters, trained on datasets between 2.2 trillion and 3 trillion tokens. While Qwen models are designed for general purposes, there are fine-tuned versions for specific tasks, such as Code-Qwen for coding and Math-Qwen for mathematics. Qwen-Chat has been fine-tuned using Reinforcement Learning from Human Feedback (RLHF), similar to ChatGPT. The models support a context length of around 30,000 tokens and perform particularly well in English and Chinese.

</template>
<template #vi>

Qwen mở mã trên GitHub tháng 8/2023, là một họ LLM do Alibaba Cloud phát triển. Các mô hình từ 1,8 tỷ tới 72 tỷ tham số, huấn luyện trên dataset từ 2,2 nghìn tỷ tới 3 nghìn tỷ token. Dù các mô hình Qwen thiết kế đa dụng, có các bản fine-tune cho tác vụ cụ thể như Code-Qwen cho lập trình và Math-Qwen cho toán. Qwen-Chat đã fine-tune bằng học tăng cường từ phản hồi người (RLHF) tương tự ChatGPT. Các mô hình hỗ trợ độ dài context khoảng 30.000 token và chạy đặc biệt tốt ở tiếng Anh và tiếng Trung.

</template>
</Parallel>

### <span class="hh-en">C.1.11 Grok</span> <span class="hh-vi">C.1.11 Grok</span>

<Parallel>
<template #en>

Grok, developed by xAI, has rapidly advanced since its debut in late 2023. Initially focused on conversational tasks and integrated with the X platform, Grok used a mixture-of-experts architecture and supported up to 128,000 tokens. Subsequent versions—Grok-2 and Grok-2 Mini—added features like image generation and improved performance and speed. In February 2025, xAI released Grok 3, significantly upgraded with 10x more compute, new reasoning modes ("Think" and "Big Brain"), real-time data retrieval via "DeepSearch," and image editing capabilities. In May 2025, Grok 3.5 launched in beta with enhanced technical reasoning and a redesigned RAG system. Microsoft also partnered with xAI to host Grok 3 and Grok 3 Mini on Azure AI Foundry, bringing the models to a broader enterprise audience.

</template>
<template #vi>

Grok do xAI phát triển đã tiến nhanh từ khi ra mắt cuối 2023. Ban đầu tập trung vào tác vụ hội thoại và tích hợp với nền tảng X, Grok dùng kiến trúc mixture-of-experts và hỗ trợ tới 128.000 token. Các bản sau — Grok-2 và Grok-2 Mini — thêm tính năng như sinh ảnh và cải thiện hiệu năng cùng tốc độ. Tháng 2/2025, xAI phát hành Grok 3, nâng cấp lớn với compute gấp 10 lần, các chế độ suy luận mới ("Think" và "Big Brain"), truy hồi dữ liệu thời gian thực qua "DeepSearch" và năng lực sửa ảnh. Tháng 5/2025, Grok 3.5 ra mắt beta với suy luận kỹ thuật tăng cường và một hệ RAG thiết kế lại. Microsoft cũng hợp tác với xAI để host Grok 3 và Grok 3 Mini trên Azure AI Foundry, đưa các mô hình tới đông đảo doanh nghiệp hơn.

</template>
</Parallel>

### <span class="hh-en">C.1.12 Phi</span> <span class="hh-vi">C.1.12 Phi</span>

<Parallel>
<template #en>

The Phi-3 family comprises small language models (SLMs) designed to provide many capabilities of large language models while being more resource-efficient. These models outperform others of the same and next size up in benchmarks for language, coding, and math tasks, thanks to Microsoft's innovative training methods. The Phi-3-mini (3.8 billion parameters) delivers exceptional performance, rivaling models twice its size, with future releases including Phi-3-small (7 billion parameters) and Phi-3-medium (14 billion parameters). The models are accessible through Microsoft Azure AI Model Catalog, Hugging Face, Ollama for local deployment, and as NVIDIA NIM microservices with standard API interfaces.

Phi-3.5-MoE, the latest addition to the Phi family, is a lightweight, state-of-the-art open model optimized for reasoning-intensive tasks such as code, math, and logic. It supports multilingual applications with a 128K token context length. Developed using high-quality datasets, it incorporates advanced fine-tuning and optimization techniques for precise instruction adherence and robust safety. Designed for memory-constrained and latency-sensitive environments, Phi-3.5-MoE powers general-purpose AI systems and is accessible through Azure AI Studio and GitHub via a serverless API, offering scalable and cost-efficient deployment.

</template>
<template #vi>

Họ Phi-3 gồm các mô hình ngôn ngữ nhỏ (SLM) thiết kế để cho nhiều năng lực của mô hình ngôn ngữ lớn mà tiết kiệm tài nguyên hơn. Các mô hình này vượt các mô hình cùng cỡ và cỡ lớn hơn một bậc ở các benchmark ngôn ngữ, lập trình và toán nhờ phương pháp huấn luyện sáng tạo của Microsoft. Phi-3-mini (3,8 tỷ tham số) cho hiệu năng xuất sắc, sánh ngang mô hình gấp đôi cỡ nó, với các bản sau gồm Phi-3-small (7 tỷ tham số) và Phi-3-medium (14 tỷ tham số). Các mô hình truy cập được qua Microsoft Azure AI Model Catalog, Hugging Face, Ollama cho triển khai cục bộ và dưới dạng microservice NVIDIA NIM với giao diện API chuẩn.

Phi-3.5-MoE — thành viên mới nhất họ Phi — là một mô hình mở nhẹ, tân tiến, tối ưu cho các tác vụ nặng suy luận như code, toán và logic. Nó hỗ trợ ứng dụng đa ngữ với độ dài context 128K token. Phát triển bằng dataset chất lượng cao, nó có các kỹ thuật fine-tune và tối ưu nâng cao cho tuân thủ hướng dẫn chính xác và an toàn vững. Thiết kế cho môi trường hạn chế bộ nhớ và nhạy độ trễ, Phi-3.5-MoE chạy các hệ AI đa dụng và truy cập được qua Azure AI Studio và GitHub bằng API serverless, cho triển khai mở rộng và rẻ.

</template>
</Parallel>

### <span class="hh-en">C.1.13 DeepSeek</span> <span class="hh-vi">C.1.13 DeepSeek</span>

<Parallel>
<template #en>

DeepSeek, a Chinese AI company founded in 2023 by Liang Wenfeng, has developed open-source large language models (LLMs) that rival leading systems in performance and cost-efficiency. Its DeepSeek-V3 model, a Mixture-of-Experts (MoE) architecture with 671 billion parameters (activating 37 billion per token), was trained on 14.8 trillion tokens using supervised fine-tuning and reinforcement learning. Despite its scale, training required only 2.788 million GPU hours on Nvidia H800 chips, costing less than $6 million. It outperforms other open-source models and matches top proprietary systems, excelling in mathematics, programming, reasoning, and multilingual tasks, with its AI assistant surpassing ChatGPT as the top free app on Apple's App Store.

DeepSeek-R1 also competes with high-end LLMs like OpenAI's o1, specializing in complex reasoning and coding through "chain-of-thought" reasoning. Trained with 2,000 Nvidia H800 chips at a cost of $5.6 million, R1's efficiency sparked debates on sustainable AI training. While both models are open-source, they avoid politically sensitive topics, raising privacy concerns and prompting global discussions about China's growing influence in AI and the shifting balance of technological power.

Table C.1 provides a summary of the key characteristics of the LLMs discussed in this appendix.

**Table C.1 Comparison among LLM models (*sizes with an asterisk are estimated)**

| Model | Developer | Launch | Num params | Max tokens | Open source |
|---|---|---|---|---|---|
| GPT-4o | OpenAI | May 24 | 200B* | 128K | No |
| GPT-4.1 | OpenAI | Apr 25 | N/A | 1M | No |
| o1 | OpenAI | Oct 24 | 400B* | 128K | No |
| o3 | OpenAI | Dec 24 | 200B* | 128K | No |
| Gemini 2.5 Pro | Google | May 25 | N/A | 1M | No |
| Gemma-3 | Google | Mar 25 | 1B-27B | 128K | Yes |
| Claude Sonnet-3.7 | Anthropic | Feb 25 | N/A | 200K | No |
| Command R+ | Cohere | Aug 24 | 100B | 128K | No |
| Llama-4 | Meta | Sep 24 | 90B | 128K | Yes |
| Falcon3-10B-Base | TII/UAE | Dec 24 | 10B | 32K | Yes |
| Mixtral-8x22B-Instruct-v0.1 | Mistral AI | Mar 24 | 141B | 64K | Yes |
| Qwen2.5 72B | Alibaba Cloud | Sep 24 | 72B | 128K | Yes |
| Grok 3.5 | xAI | Feb 25 | 314B | 1M | No |
| DeepSeek-V3 | Deepseek AI | Dec 24 | 671B | 128K | Yes |
| DeepSeek-R1 | Deepseek AI | Jan 25 | 671B | 132K | Yes |
| Phi-4.0 | Microsoft | Dec 24 | 14B | 128K | Yes |

</template>
<template #vi>

DeepSeek — một công ty AI Trung Quốc thành lập năm 2023 bởi Liang Wenfeng — đã phát triển các mô hình ngôn ngữ lớn (LLM) mã nguồn mở sánh ngang các hệ hàng đầu về hiệu năng và hiệu quả chi phí. Mô hình DeepSeek-V3 của hãng — kiến trúc Mixture-of-Experts (MoE) với 671 tỷ tham số (kích hoạt 37 tỷ mỗi token) — huấn luyện trên 14,8 nghìn tỷ token bằng fine-tune có giám sát và học tăng cường. Dù quy mô lớn, huấn luyện chỉ cần 2,788 triệu giờ GPU trên chip Nvidia H800, tốn chưa tới 6 triệu đô. Nó vượt các mô hình mở khác và sánh ngang các hệ độc quyền hàng đầu, xuất sắc về toán, lập trình, suy luận và tác vụ đa ngữ, với trợ lý AI vượt ChatGPT thành app miễn phí top đầu trên Apple App Store.

DeepSeek-R1 cũng cạnh tranh với các LLM cao cấp như o1 của OpenAI, chuyên về suy luận phức tạp và lập trình qua suy luận "chain-of-thought". Huấn luyện bằng 2.000 chip Nvidia H800 với chi phí 5,6 triệu đô, hiệu quả của R1 làm dấy tranh luận về huấn luyện AI bền vững. Dù cả hai mô hình đều mở, chúng tránh các chủ đề nhạy cảm chính trị, làm dấy lo ngại riêng tư và các thảo luận toàn cầu về ảnh hưởng ngày càng lớn của Trung Quốc trong AI cùng cán cân quyền lực công nghệ đang chuyển.

Bảng C.1 tóm tắt các đặc trưng chính của các LLM đã bàn trong phụ lục này.

**Bảng C.1 So sánh các mô hình LLM (*cỡ có dấu sao là ước tính)**

| Mô hình | Nhà phát triển | Ra mắt | Số tham số | Token tối đa | Mã nguồn mở |
|---|---|---|---|---|---|
| GPT-4o | OpenAI | Th.5/24 | 200B* | 128K | Không |
| GPT-4.1 | OpenAI | Th.4/25 | N/A | 1M | Không |
| o1 | OpenAI | Th.10/24 | 400B* | 128K | Không |
| o3 | OpenAI | Th.12/24 | 200B* | 128K | Không |
| Gemini 2.5 Pro | Google | Th.5/25 | N/A | 1M | Không |
| Gemma-3 | Google | Th.3/25 | 1B-27B | 128K | Có |
| Claude Sonnet-3.7 | Anthropic | Th.2/25 | N/A | 200K | Không |
| Command R+ | Cohere | Th.8/24 | 100B | 128K | Không |
| Llama-4 | Meta | Th.9/24 | 90B | 128K | Có |
| Falcon3-10B-Base | TII/UAE | Th.12/24 | 10B | 32K | Có |
| Mixtral-8x22B-Instruct-v0.1 | Mistral AI | Th.3/24 | 141B | 64K | Có |
| Qwen2.5 72B | Alibaba Cloud | Th.9/24 | 72B | 128K | Có |
| Grok 3.5 | xAI | Th.2/25 | 314B | 1M | Không |
| DeepSeek-V3 | Deepseek AI | Th.12/24 | 671B | 128K | Có |
| DeepSeek-R1 | Deepseek AI | Th.1/25 | 671B | 132K | Có |
| Phi-4.0 | Microsoft | Th.12/24 | 14B | 128K | Có |

</template>
</Parallel>
