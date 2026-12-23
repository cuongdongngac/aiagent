---
title: "C.2 How to choose a model"
description: "Tiêu chí chọn LLM, ví dụ thực tế và lời cảnh báo."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các LLM phổ biến</span><span class=\"nav-en\">Popular LLMs</span></span>"
  link: "/ch17/cac-llm-pho-bien"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cài SQLite trên Windows</span><span class=\"nav-en\">Installing SQLite on Windows</span></span>"
  link: "/ch18/cai-sqlite-windows"
---

# <span class="hh-en">C.2 How to choose a model</span> <span class="hh-vi">C.2 Cách chọn một mô hình</span>

<Parallel>
<template #en>

Each use case has its unique requirements. Selecting the ideal LLM for your specific needs can be a complex task. It often involves testing multiple models to identify the most suitable one. However, you can employ certain criteria to streamline the selection process.

Several key factors to consider include:

- Model Purpose
- Proprietary vs. Open Source
- Model size
- Context Window size
- Supported Languages
- Accuracy vs. Speed
- Cost and Hardware Requirements
- Task suitability
- Safety and Bias

In the following sections, I'll explore these factors in greater depth to help you make a well-informed decision.

</template>
<template #vi>

Mỗi use case có yêu cầu riêng. Chọn LLM lý tưởng cho nhu cầu cụ thể có thể là việc phức tạp. Nó thường cần thử nhiều mô hình để tìm cái phù hợp nhất. Tuy nhiên bạn có thể dùng vài tiêu chí để gọn quy trình chọn.

Vài yếu tố chính cần cân nhắc gồm:

- Mục đích mô hình (Model Purpose)
- Độc quyền hay mã nguồn mở (Proprietary vs. Open Source)
- Cỡ mô hình (Model size)
- Cỡ cửa sổ context (Context Window size)
- Ngôn ngữ hỗ trợ (Supported Languages)
- Chính xác hay tốc độ (Accuracy vs. Speed)
- Chi phí và yêu cầu phần cứng (Cost and Hardware Requirements)
- Phù hợp tác vụ (Task suitability)
- An toàn và thiên kiến (Safety and Bias)

Ở các mục sau, tôi sẽ khám phá sâu hơn các yếu tố này để giúp bạn quyết định sáng suốt.

</template>
</Parallel>

## <span class="hh-en">C.2.1 Model Purpose</span> <span class="hh-vi">C.2.1 Mục đích mô hình</span>

<Parallel>
<template #en>

Some LLMs are flexible and can manage various tasks, while others are tailored for specific functions. For instance, OpenAI's GPT-4 or Gemini 1.5 Pro are versatile and adaptable models, suitable for a range of tasks, while Code Llama, or Qwen Coder as their names suggest, are specialized for generating programming code.

Specialized models are usually smaller than their more general counterparts. If you have a clear use case in mind, it's a good idea to choose an LLM specifically created and trained for that purpose. There are common LLM specializations, ranging from simpler tasks like text classification and sentiment analysis to more advanced functions like text summarization, translation, code analysis, text generation, question-answering, and logic and reasoning.

Many foundational LLMs can handle combinations of these functions, offering a wide range of possibilities to meet your specific needs.

</template>
<template #vi>

Vài LLM linh hoạt và lo được nhiều tác vụ, trong khi số khác chuyên cho chức năng cụ thể. Ví dụ, GPT-4 của OpenAI hay Gemini 1.5 Pro là các mô hình đa năng và thích ứng, hợp với nhiều tác vụ, còn Code Llama hay Qwen Coder như tên gọi chuyên về sinh code lập trình.

Mô hình chuyên thường nhỏ hơn các bản đa dụng. Nếu bạn đã rõ use case, nên chọn một LLM tạo và huấn luyện riêng cho mục đích đó. Có các chuyên môn LLM phổ biến, từ các tác vụ đơn giản như phân loại text và phân tích cảm xúc tới các chức năng nâng cao hơn như tóm tắt text, dịch, phân tích code, sinh text, hỏi đáp và logic cùng suy luận.

Nhiều LLM nền tảng lo được các kết hợp các chức năng này, cho nhiều khả năng đáp ứng nhu cầu cụ thể của bạn.

</template>
</Parallel>

## <span class="hh-en">C.2.2 Proprietary vs. Open-Source</span> <span class="hh-vi">C.2.2 Độc quyền và mã nguồn mở</span>

<Parallel>
<template #en>

Many language models are proprietary, meaning their developers keep the internal details private. Information such as architecture, parameter count (discussed in the next section), or training specifics is often undisclosed. Proprietary models from providers like OpenAI, Gemini, Cohere, Anthropic and Stability AI are typically offered as cloud-based subscription services accessed through REST APIs. Pricing depends on the accuracy of the model used and the number of tokens processed. This approach provides convenience, allowing users to access ready-to-use services without managing hardware or infrastructure. However, data submitted to these services is retained and potentially processed by the provider, which can be a concern for sensitive data.

In contrast, open-source models offer full transparency, providing access to their underlying implementation as well as detailed information about their architecture and training processes. This transparency brings two key advantages. First, it enables you to deploy a fully private solution, avoiding the need to send sensitive data to third-party vendors—an important consideration for privacy and security. Second, it allows for fine-tuning on domain-specific datasets, giving you the flexibility to adapt the model to your unique needs. The trade-off, however, is that you typically need to host and manage the infrastructure yourself, which involves provisioning GPUs and dedicating IT resources to maintain and scale the service. As an alternative, you can opt for managed LLM hosting platforms such as IBM Watsonx, Amazon Bedrock, Azure AI Studio, or Google Vertex AI. These services provide a scalable, secure environment for running both open-source and proprietary models—eliminating much of the operational complexity associated with self-hosting.

LangChain supports both proprietary models, such as OpenAI, Gemini, and Cohere, and open-source models through inference engine wrappers like Ollama.

</template>
<template #vi>

Nhiều mô hình ngôn ngữ là độc quyền, nghĩa là nhà phát triển giữ kín chi tiết nội bộ. Thông tin như kiến trúc, số tham số (bàn ở mục sau) hay chi tiết huấn luyện thường không công bố. Các mô hình độc quyền từ các nhà cung cấp như OpenAI, Gemini, Cohere, Anthropic và Stability AI thường bán dưới dạng dịch vụ đăng ký cloud, truy cập qua REST API. Giá phụ thuộc độ chính xác của mô hình dùng và số token xử lý. Cách này tiện lợi, cho phép người dùng dùng ngay dịch vụ có sẵn mà không quản phần cứng hay hạ tầng. Tuy nhiên, dữ liệu gửi tới các dịch vụ này bị giữ lại và có thể bị nhà cung cấp xử lý, điều đáng lo với dữ liệu nhạy cảm.

Ngược lại, mô hình mã nguồn mở cho minh bạch đầy đủ, cho truy cập triển khai bên dưới cùng thông tin chi tiết về kiến trúc và quy trình huấn luyện. Minh bạch này mang hai lợi chính. Thứ nhất, nó cho phép bạn triển khai một giải pháp hoàn toàn riêng tư, khỏi gửi dữ liệu nhạy cảm cho bên thứ ba — một lưu ý quan trọng cho riêng tư và bảo mật. Thứ hai, nó cho phép fine-tune trên dataset chuyên lĩnh vực, giúp bạn linh hoạt điều chỉnh mô hình theo nhu cầu riêng. Đánh đổi là bạn thường phải tự host và quản hạ tầng, gồm cấp GPU và dành nguồn IT để giữ và mở rộng dịch vụ. Hoặc bạn có thể chọn các nền tảng host LLM quản trị như IBM Watsonx, Amazon Bedrock, Azure AI Studio hay Google Vertex AI. Các dịch vụ này cho một môi trường mở rộng, an toàn để chạy cả mô hình mở lẫn độc quyền — loại phần lớn phức tạp vận hành của tự host.

LangChain hỗ trợ cả mô hình độc quyền như OpenAI, Gemini và Cohere lẫn mô hình mở qua các wrapper engine suy luận như Ollama.

</template>
</Parallel>

## <span class="hh-en">C.2.3 Model size (Number of Parameters)</span> <span class="hh-vi">C.2.3 Kích thước mô hình (số tham số)</span>

<Parallel>
<template #en>

A model's parameters represent its internal variables, specifically the weights in the artificial neural network. These weights are adjusted during training and enable the model to learn patterns from data. More parameters allow a model to capture greater complexity and nuance, potentially increasing accuracy. However, larger models with more parameters require substantial hardware resources—such as increased memory and high-performance GPUs—and often result in higher latency during inference. Compression techniques can reduce a model's size without major loss of accuracy, which we'll discuss in the chapter on open-source LLMs.

Language models vary widely in parameter count, from trillions in GPT-4 and Gemini 1.5 Ultra to a few billion in Mistral and Gemma. Parameters form the foundation of a model's ability to process text tasks.

</template>
<template #vi>

Các tham số của một mô hình biểu diễn các biến nội bộ của nó, cụ thể là các trọng số trong mạng nơ-ron nhân tạo. Các trọng số này điều chỉnh trong huấn luyện và cho phép mô hình học các mẫu từ dữ liệu. Nhiều tham số hơn cho phép mô hình nắm phức tạp và sắc thái lớn hơn, có thể tăng độ chính xác. Tuy nhiên, mô hình lớn với nhiều tham số hơn đòi tài nguyên phần cứng đáng kể — như bộ nhớ lớn hơn và GPU hiệu năng cao — và thường cho độ trễ cao hơn lúc suy luận. Các kỹ thuật nén có thể giảm cỡ mô hình mà không mất nhiều chính xác, điều ta sẽ bàn ở chương về LLM mã nguồn mở.

Các mô hình ngôn ngữ chênh nhau lớn về số tham số, từ hàng nghìn tỷ ở GPT-4 và Gemini 1.5 Ultra tới vài tỷ ở Mistral và Gemma. Tham số là nền cho khả năng xử lý tác vụ text của mô hình.

</template>
</Parallel>

## <span class="hh-en">C.2.4 Context Window size</span> <span class="hh-vi">C.2.4 Kích thước cửa sổ ngữ cảnh</span>

<Parallel>
<template #en>

The number of input tokens allowed in Large Language Models (LLMs) directly impacts their functionality and suitability for different tasks. Token limits vary across models, influencing the complexity of prompts they can handle.

Models with smaller token limits are well-suited for concise prompts and straightforward interactions. These limitations often stem from design choices or computational constraints, and such models are typically specialized for a narrow set of tasks. In contrast, LLMs with higher token capacities—often designed as generalists—can handle more detailed, context-rich inputs, making them better suited for complex, multi-step tasks.

Choosing the right token limit depends on the task. For short, straightforward inputs, smaller token allowances may suffice. For applications requiring detailed interactions or extended context, models with larger token limits are more appropriate.

In summary, token capacity is a key consideration when selecting an LLM. Aligning the token limit with your project's requirements ensures effective use of the model's capabilities.

</template>
<template #vi>

Số token input cho phép trong các mô hình ngôn ngữ lớn (LLM) ảnh hưởng trực tiếp chức năng và phù hợp của chúng với từng tác vụ. Hạn mức token khác nhau giữa các mô hình, chi phối độ phức tạp của prompt chúng xử lý được.

Các mô hình hạn mức token nhỏ hợp với prompt súc tích và tương tác thẳng thừng. Các hạn chế này thường từ lựa chọn thiết kế hay ràng buộc tính toán, và các mô hình như vậy thường chuyên cho một tập tác vụ hẹp. Ngược lại, các LLM dung lượng token cao hơn — thường thiết kế đa năng — xử lý được input chi tiết, giàu context hơn, nên hợp hơn với các tác vụ phức tạp, đa bước.

Chọn hạn mức token đúng tùy tác vụ. Với input ngắn, đơn giản, hạn mức token nhỏ có thể đủ. Với ứng dụng cần tương tác chi tiết hay context dài, các mô hình hạn mức token lớn hơn phù hợp hơn.

Tóm lại, dung lượng token là một lưu ý chính khi chọn LLM. Thẳng hàng hạn mức token với yêu cầu project bảo đảm dùng hiệu quả năng lực mô hình.

</template>
</Parallel>

## <span class="hh-en">C.2.5 Multilingual Support</span> <span class="hh-vi">C.2.5 Hỗ trợ đa ngôn ngữ</span>

<Parallel>
<template #en>

When considering an LLM for multilingual support, it's essential to research which one aligns with your requirements. Some LLMs are proficient in multiple languages, including ancient ones like Latin, ancient Greek, and even Phoenician, while others are primarily English-focused. Typically, LLMs excel with languages that have extensive training data, like English, Chinese, and Spanish. If your needs involve a less common language, you might need to seek a specialized LLM or even undertake fine-tuning yourself. It's crucial to match your language requirements with the capabilities of the chosen LLM for optimal results.

</template>
<template #vi>

Khi cân nhắc một LLM cho hỗ trợ đa ngữ, điều thiết yếu là tìm hiểu xem cái nào thẳng hàng với yêu cầu của bạn. Vài LLM giỏi nhiều ngôn ngữ, kể cả các ngôn ngữ cổ như Latin, Hy Lạp cổ, thậm chí Phoenicia, trong khi số khác chủ yếu tập trung tiếng Anh. Thường LLM xuất sắc với các ngôn ngữ có dữ liệu huấn luyện lớn như tiếng Anh, tiếng Trung và tiếng Tây Ban Nha. Nếu nhu cầu của bạn liên quan một ngôn ngữ ít phổ biến, bạn có thể cần tìm một LLM chuyên hay thậm chí tự fine-tune. Rất cốt yếu là khớp yêu cầu ngôn ngữ với năng lực của LLM đã chọn để có kết quả tối ưu.

</template>
</Parallel>

## <span class="hh-en">C.2.6 Accuracy vs. Speed</span> <span class="hh-vi">C.2.6 Độ chính xác và tốc độ</span>

<Parallel>
<template #en>

Choosing an LLM often requires balancing accuracy and processing speed. Larger models with more parameters deliver higher precision and nuanced responses, especially for complex language tasks. However, this accuracy comes at the cost of slower processing and significant computational requirements.

Smaller models, with fewer parameters, are faster and better suited for real-time applications. While they sacrifice some accuracy, they excel in tasks requiring quick responses. The decision between a large or small model depends on the specific needs of the application—detailed comprehension favors larger models, while speed-sensitive tasks benefit from smaller ones.

Advances in compression techniques, discussed in Chapter 10 on open-source models, have bridged this gap. Compact models with lower parameter counts now achieve accuracy comparable to much larger models, making the trade-off between speed and precision less of a limitation.

</template>
<template #vi>

Chọn một LLM thường đòi cân bằng chính xác và tốc độ xử lý. Mô hình lớn với nhiều tham số cho độ chính xác cao hơn và câu trả lời sắc thái hơn, nhất là với các tác vụ ngôn ngữ phức tạp. Tuy nhiên chính xác này phải trả bằng xử lý chậm hơn và yêu cầu tính toán đáng kể.

Mô hình nhỏ với ít tham số hơn nhanh hơn và hợp hơn với ứng dụng thời gian thực. Dù hy sinh chút chính xác, chúng xuất sắc ở các tác vụ cần đáp ứng nhanh. Quyết định giữa mô hình lớn hay nhỏ tùy nhu cầu cụ thể của ứng dụng — hiểu sâu chuộng mô hình lớn, còn tác vụ nhạy tốc độ hưởng lợi từ mô hình nhỏ.

Các tiến bộ trong kỹ thuật nén — bàn ở chương 10 về mô hình mở — đã bắc qua khoảng cách này. Các mô hình gọn với ít tham số hơn giờ đạt chính xác tương đương các mô hình lớn hơn nhiều, khiến đánh đổi giữa tốc độ và chính xác bớt là hạn chế.

</template>
</Parallel>

## <span class="hh-en">C.2.7 Cost and Hardware Requirements</span> <span class="hh-vi">C.2.7 Chi phí và yêu cầu phần cứng</span>

<Parallel>
<template #en>

Cost and hardware requirements are key factors when deploying Large Language Models (LLMs). Organizations must carefully weigh financial and technical considerations to ensure effective use of these models.

Proprietary LLMs are typically priced based on their accuracy and the number of tokens processed. While they deliver high precision, enhanced capabilities result in higher costs, requiring organizations to balance accuracy against budget constraints.

Open-source LLMs, though more affordable in terms of licensing, shift the cost burden to hardware and infrastructure. Deploying these models demands powerful GPUs, sufficient RAM, and reliable virtual machines. Additionally, organizations need skilled IT staff to manage deployment, maintenance, and support.

The choice between proprietary and open-source LLMs depends on organizational goals and resources. Proprietary models offer convenience and performance for a fee, while open-source models provide flexibility and cost savings at the expense of hardware and IT investment. Careful evaluation ensures the solution aligns with both objectives and available resources.

</template>
<template #vi>

Chi phí và yêu cầu phần cứng là các yếu tố chính khi triển khai mô hình ngôn ngữ lớn (LLM). Tổ chức phải cân kỹ các lưu ý tài chính và kỹ thuật để dùng hiệu quả các mô hình này.

LLM độc quyền thường định giá theo độ chính xác và số token xử lý. Dù chúng cho độ chính xác cao, năng lực tăng cường dẫn tới chi phí cao hơn, đòi tổ chức cân bằng chính xác với ràng buộc ngân sách.

LLM mã nguồn mở dù rẻ hơn về giấy phép, chuyển gánh chi phí sang phần cứng và hạ tầng. Triển khai các mô hình này đòi GPU mạnh, RAM đủ và máy ảo tin cậy. Ngoài ra, tổ chức cần nhân sự IT thạo để quản triển khai, bảo trì và hỗ trợ.

Lựa chọn giữa LLM độc quyền và mã nguồn mở tùy mục tiêu và nguồn lực tổ chức. Mô hình độc quyền cho tiện lợi và hiệu năng có phí, còn mô hình mở cho linh hoạt và tiết kiệm chi phí với giá đầu tư phần cứng và IT. Đánh giá kỹ bảo đảm giải pháp thẳng hàng cả mục tiêu lẫn nguồn lực hiện có.

</template>
</Parallel>

## <span class="hh-en">C.2.8 Task suitability (standard benchmarks)</span> <span class="hh-vi">C.2.8 Độ phù hợp tác vụ (benchmark chuẩn)</span>

<Parallel>
<template #en>

The effectiveness of a language model for specific tasks depends on its architecture, size, training data, and fine-tuning. Different models are optimized for different use cases, and standardized benchmarks help evaluate their performance across various tasks.

Leaderboards like the Hugging Face Open LLM Leaderboard and LMSYS Chatbot Arena Leaderboard offer a centralized way to compare models across benchmarks, streamlining the evaluation process. Below are some widely recognized benchmarks, with descriptions drawn from the corresponding research publications.

- **Instruction-Following Evaluation (IFEval):** IFEval is an evaluation benchmark for Large Language Models (LLMs) designed to assess their ability to follow natural language instructions. It uses 25 types of "verifiable instructions," such as word count or keyword mentions, and includes 500 prompts. IFEval provides a simple, reproducible alternative to human evaluations, which are costly and inconsistent, and LLM-based evaluations, which may be biased. Paper: `https://arxiv.org/abs/2311.07911`.
- **Big Bench Hard (BBH):** The BIG-Bench Hard (BBH) benchmark is a subset of 23 challenging tasks from the BIG-Bench evaluation suite, designed to test areas where language models have historically underperformed compared to average human raters. These tasks often require multi-step reasoning and highlight the limitations of language models without advanced prompting techniques. Using chain-of-thought (CoT) prompting, models like PaLM and Codex demonstrated significant improvements, surpassing human performance on 10 and 17 tasks, respectively. The benchmark emphasizes that few-shot prompting alone underestimates the potential of language models, and CoT prompting reveals their advanced reasoning capabilities, particularly as model scale increases. Paper: `https://arxiv.org/abs/2210.09261`.
- **Mathematics Aptitude Test for Euristics - Level 5 (MATH, L5):** The MATH benchmark is a dataset of 12,500 challenging mathematics problems designed to evaluate the mathematical problem-solving abilities of machine learning models. Each problem includes a detailed step-by-step solution, enabling models to learn answer derivations and explanations. Alongside MATH, an auxiliary pretraining dataset is provided to help models grasp fundamental mathematical concepts. Despite improvements, model accuracy on MATH remains low, indicating that scaling Transformer models alone is insufficient for strong mathematical reasoning. Advancing this capability will likely require novel algorithms and research breakthroughs. Paper: `https://arxiv.org/abs/2103.03874`.
- **Google Proof Q&A (GPQA):** GPQA is a dataset of 448 multiple-choice questions in biology, physics, and chemistry, created by domain experts to be exceptionally difficult. Expert participants with advanced degrees achieve 65% accuracy (74% excluding identified errors), while non-experts with unrestricted web access average only 34%, making the questions effectively "Google-proof." GPQA is designed to aid in developing scalable oversight methods, enabling humans to supervise and extract reliable, truthful information from AI systems, even those surpassing human capabilities. Paper: `https://arxiv.org/abs/2311.12022`.
- **Multistep Soft Reasoning (MuSR):** MuSR is a benchmark designed to evaluate LLMs on multistep reasoning tasks framed within natural language narratives. It features complex reasoning scenarios, such as 1000-word murder mysteries, generated using a neurosymbolic synthetic-to-natural algorithm. These tasks are challenging for advanced models and can scale to match future LLM advancements. MuSR emphasizes real-world reasoning, offering narratives that are more realistic and difficult than typical synthetic benchmarks while remaining accessible for human annotation. The benchmark highlights limitations in current reasoning techniques, such as chain-of-thought prompting, and helps identify areas for improvement in robust reasoning capabilities. Paper: `https://arxiv.org/abs/2310.16049`.
- **More Robust Massive Multitask Language Understanding (MMLU-PRO):** MMLU-Pro is an advanced benchmark that builds on the Massive Multitask Language Understanding (MMLU) dataset by introducing more challenging, reasoning-focused questions and expanding answer options from four to ten. It removes trivial and noisy questions, resulting in a dataset that better evaluates complex reasoning capabilities. Compared to MMLU, MMLU-Pro decreases model accuracy by 16% to 33% and reduces sensitivity to prompt variations, improving stability. Models using Chain of Thought (CoT) reasoning perform better on MMLU-Pro, highlighting its emphasis on complex reasoning over direct answering. This benchmark provides a more effective tool for tracking advancements in AI reasoning and comprehension. Paper: `https://arxiv.org/abs/2406.01574`.

The table below provides a snapshot of how leading LLMs perform across key benchmarks at the time of publication. For the most accurate insights, check for updated scores on the latest versions of the models you plan to use.

**Table C.2 Benchmark scores (%) of the most popular LLMs**

| Model | IfEval | BBH | MATH-L5 | GPQA | MuSR | MMLU-PRO |
|---|---|---|---|---|---|---|
| GPT-4o | 85.60 | 83.10 | 76.60 | 53.60 | N/A | 74.68 |
| Gemini 2.0 Flash | N/A | 86.80 | 89.70 | 62.10 | N/A | 76.40 |
| Claude 3.5 Sonnet | 88.00 | N/A | 71.1 | 59.40 | N/A | 78.00 |
| Command R+ | N/A | N/A | 44.0 | N/A | N/A | N/A |
| Grok 2 | 75.50 | N/A | 76.1 | N/A | N/A | N/A |
| DeepSeek-V3 | 86.10 | N/A | N/A | 59.10 | N/A | 75.90 |
| Qwen2.5-72B-Instruct | 86.38 | 61.87 | 1.21 | 16.67 | 11.74 | 51.40 |
| Qwen2.5-Coder-32B | 43.63 | 48.51 | 30.59 | 12.86 | 15.87 | 47.81 |
| Qwen2.5-Math-7B | 24.60 | 22.01 | 30.51 | 5.82 | 5.00 | 19.09 |
| Llama-3.3-70B-Instruct | 89.98 | 56.56 | 0.23 | 10.51 | 15.57 | 48.13 |
| Mixtral-8x22B-Instruct-v0.1 | 71.84 | 44.11 | 18.73 | 16.44 | 13.49 | 38.70 |
| Mistral-7B-v0.3 | 22.66 | 23.95 | 3.02 | 5.59 | 8.36 | 21.70 |
| Gemma-2-27b-it | 79.78 | 49.27 | 0.76 | 16.67 | 9.11 | 38.35 |
| Falcon3-10B-Base | 36.48 | 41.38 | 24.77 | 12.75 | 14.17 | 36.00 |
| Phi-3.5-MoE-instruct | 69.25 | 48.77 | 22.66 | 14.09 | 17.33 | 40.64 |

</template>
<template #vi>

Hiệu quả của một mô hình ngôn ngữ với từng tác vụ cụ thể tùy thuộc kiến trúc, cỡ, dữ liệu huấn luyện và fine-tune của nó. Các mô hình khác nhau tối ưu cho các use case khác nhau, và các benchmark chuẩn giúp đánh giá hiệu năng của chúng qua nhiều tác vụ.

Các bảng xếp hạng như Hugging Face Open LLM Leaderboard và LMSYS Chatbot Arena Leaderboard cho một cách tập trung để so sánh các mô hình qua các benchmark, giúp quy trình đánh giá gọn hơn. Dưới đây là vài benchmark được công nhận rộng rãi, với mô tả rút từ các công bố nghiên cứu tương ứng.

- **Đánh giá tuân thủ hướng dẫn (Instruction-Following Evaluation, IFEval):** IFEval là một benchmark đánh giá mô hình ngôn ngữ lớn (LLM), thiết kế để đo khả năng tuân theo hướng dẫn ngôn ngữ tự nhiên. Nó dùng 25 loại "hướng dẫn kiểm chứng được" như đếm từ hay nhắc từ khóa, và gồm 500 prompt. IFEval là một lựa chọn đơn giản, tái lập được thay cho đánh giá người vốn tốn kém và thiếu nhất quán, và đánh giá bằng LLM vốn có thể thiên kiến. Bài báo: `https://arxiv.org/abs/2311.07911`.
- **Big Bench Hard (BBH):** Benchmark BIG-Bench Hard (BBH) là một tập con 23 tác vụ khó từ bộ đánh giá BIG-Bench, thiết kế để kiểm các mảng mà mô hình ngôn ngữ trước nay kém hơn người chấm trung bình. Các tác vụ này thường đòi suy luận đa bước và nêu bật hạn chế của mô hình ngôn ngữ khi không có kỹ thuật prompting nâng cao. Dùng prompting chain-of-thought (CoT), các mô hình như PaLM và Codex cho cải tiến đáng kể, vượt hiệu năng người ở 10 và 17 tác vụ tương ứng. Benchmark nhấn mạnh rằng chỉ prompting few-shot đánh giá thấp tiềm năng của mô hình ngôn ngữ, còn prompting CoT phơi bày năng lực suy luận nâng cao của chúng, nhất là khi cỡ mô hình tăng. Bài báo: `https://arxiv.org/abs/2210.09261`.
- **Kiểm tra năng khiếu toán (Mathematics Aptitude Test, MATH mức 5):** Benchmark MATH là một dataset 12.500 bài toán khó, thiết kế để đánh giá khả năng giải toán của các mô hình học máy. Mỗi bài có một lời giải chi tiết từng bước để mô hình học cách suy đáp án và giải thích. Cùng với MATH, một dataset tiền huấn luyện phụ được cung cấp để giúp mô hình nắm các khái niệm toán nền. Dù đã cải tiến, độ chính xác của mô hình trên MATH vẫn thấp, cho thấy chỉ mở rộng mô hình Transformer không đủ cho suy luận toán mạnh. Nâng năng lực này có thể cần thuật toán mới và đột phá nghiên cứu. Bài báo: `https://arxiv.org/abs/2103.03874`.
- **Hỏi đáp Google-proof (GPQA):** GPQA là một dataset 448 câu trắc nghiệm sinh, lý, hóa do chuyên gia lĩnh vực tạo ra, khó đặc biệt. Người dự thi chuyên gia có bằng cao đạt 65% chính xác (74% nếu trừ các lỗi đã xác định), còn người không chuyên truy cập web tự do chỉ trung bình 34%, khiến các câu hỏi thực sự "Google-proof". GPQA thiết kế để hỗ trợ phát triển các phương pháp giám sát mở rộng, giúp con người giám sát và trích thông tin tin cậy, trung thực từ hệ AI, kể cả các hệ vượt năng lực người. Bài báo: `https://arxiv.org/abs/2311.12022`.
- **Suy luận mềm đa bước (Multistep Soft Reasoning, MuSR):** MuSR là một benchmark đánh giá LLM ở các tác vụ suy luận đa bước đặt trong các câu chuyện ngôn ngữ tự nhiên. Nó có các kịch bản suy luận phức tạp như các truyện trinh thám 1000 từ, sinh bằng thuật toán neurosymbolic từ tổng hợp sang tự nhiên. Các tác vụ này khó với cả mô hình nâng cao và có thể mở rộng theo tiến bộ LLM tương lai. MuSR nhấn mạnh suy luận thực tế, cho các câu chuyện chân thực và khó hơn các benchmark tổng hợp điển hình mà vẫn thuận tiện cho gán nhãn người. Benchmark nêu bật hạn chế của các kỹ thuật suy luận hiện tại như prompting chain-of-thought và giúp xác định mảng cần cải thiện cho năng lực suy luận vững. Bài báo: `https://arxiv.org/abs/2310.16049`.
- **Hiểu ngôn ngữ đa tác vụ mạnh hơn (MMLU-PRO):** MMLU-Pro là một benchmark nâng cao dựa trên dataset Massive Multitask Language Understanding (MMLU), bằng cách đưa các câu hỏi khó hơn, nặng suy luận và mở rộng lựa chọn đáp án từ bốn lên mười. Nó bỏ các câu hỏi tầm thường và nhiễu, cho một dataset đánh giá tốt hơn năng lực suy luận phức tạp. So với MMLU, MMLU-Pro giảm độ chính xác mô hình 16% tới 33% và giảm nhạy cảm với biến thể prompt, giúp ổn định hơn. Các mô hình dùng suy luận Chain of Thought (CoT) chạy tốt hơn trên MMLU-Pro, cho thấy nó nhấn suy luận phức tạp hơn trả lời trực tiếp. Benchmark này là tool hiệu quả hơn để theo dõi tiến bộ suy luận và hiểu của AI. Bài báo: `https://arxiv.org/abs/2406.01574`.

Bảng dưới đây cho một ảnh chụp các LLM hàng đầu thể hiện ra sao qua các benchmark chính ở thời điểm xuất bản. Để có insight chính xác nhất, hãy kiểm tra điểm cập nhật của các bản mô hình mới nhất bạn định dùng.

**Bảng C.2 Điểm benchmark (%) của các LLM phổ biến nhất**

| Mô hình | IfEval | BBH | MATH-L5 | GPQA | MuSR | MMLU-PRO |
|---|---|---|---|---|---|---|
| GPT-4o | 85,60 | 83,10 | 76,60 | 53,60 | N/A | 74,68 |
| Gemini 2.0 Flash | N/A | 86,80 | 89,70 | 62,10 | N/A | 76,40 |
| Claude 3.5 Sonnet | 88,00 | N/A | 71,1 | 59,40 | N/A | 78,00 |
| Command R+ | N/A | N/A | 44,0 | N/A | N/A | N/A |
| Grok 2 | 75,50 | N/A | 76,1 | N/A | N/A | N/A |
| DeepSeek-V3 | 86,10 | N/A | N/A | 59,10 | N/A | 75,90 |
| Qwen2.5-72B-Instruct | 86,38 | 61,87 | 1,21 | 16,67 | 11,74 | 51,40 |
| Qwen2.5-Coder-32B | 43,63 | 48,51 | 30,59 | 12,86 | 15,87 | 47,81 |
| Qwen2.5-Math-7B | 24,60 | 22,01 | 30,51 | 5,82 | 5,00 | 19,09 |
| Llama-3.3-70B-Instruct | 89,98 | 56,56 | 0,23 | 10,51 | 15,57 | 48,13 |
| Mixtral-8x22B-Instruct-v0.1 | 71,84 | 44,11 | 18,73 | 16,44 | 13,49 | 38,70 |
| Mistral-7B-v0.3 | 22,66 | 23,95 | 3,02 | 5,59 | 8,36 | 21,70 |
| Gemma-2-27b-it | 79,78 | 49,27 | 0,76 | 16,67 | 9,11 | 38,35 |
| Falcon3-10B-Base | 36,48 | 41,38 | 24,77 | 12,75 | 14,17 | 36,00 |
| Phi-3.5-MoE-instruct | 69,25 | 48,77 | 22,66 | 14,09 | 17,33 | 40,64 |

</template>
</Parallel>

## <span class="hh-en">C.2.9 Safety and Bias</span> <span class="hh-vi">C.2.9 An toàn và thiên kiến</span>

<Parallel>
<template #en>

Ensuring the safety and fairness of Large Language Models (LLMs) is essential for ethical and responsible AI use. The focus is on preventing harmful, offensive, or biased outputs that could negatively impact individuals or reinforce stereotypes.

To improve safety, LLMs must avoid generating content that is sexist, racist, or hateful. Since these models learn from extensive internet text, which can contain harmful material, implementing robust filtering and monitoring is critical to align outputs with ethical standards.

Reducing bias is equally important. Without careful oversight, LLMs can unintentionally perpetuate stereotypes. For example, assuming doctors are male and nurses are female reinforces outdated gender biases, undermining inclusivity and fairness.

This challenge is especially important in fields like healthcare, customer service, and education, where unbiased and accurate responses are vital. Regularly refining training data and fine-tuning models are necessary steps to ensure fairness and inclusivity.

In summary, promoting safety and reducing bias in LLMs requires continuous effort and a commitment to ethical AI practices. As you explore and implement AI solutions, prioritize testing and refinement to address potential issues, as covered in the next section.

</template>
<template #vi>

Bảo đảm an toàn và công bằng của các mô hình ngôn ngữ lớn (LLM) rất thiết yếu cho dùng AI có đạo đức và trách nhiệm. Trọng tâm là ngăn các output gây hại, xúc phạm hay thiên kiến có thể tác động xấu tới cá nhân hay củng cố định kiến.

Để tăng an toàn, LLM phải tránh sinh nội dung phân biệt giới, phân biệt chủng tộc hay thù ghét. Vì các mô hình này học từ text internet rộng lớn vốn có thể chứa nội dung hại, triển khai lọc và giám sát vững rất cốt yếu để thẳng hàng output với chuẩn đạo đức.

Giảm thiên kiến cũng quan trọng không kém. Không giám sát cẩn thận, LLM có thể vô tình duy trì định kiến. Ví dụ, cho rằng bác sĩ là nam và y tá là nữ củng cố thiên kiến giới lỗi thời, làm xói mòn bao trùm và công bằng.

Thách thức này nhất là quan trọng trong các lĩnh vực như y tế, chăm sóc khách hàng và giáo dục, nơi câu trả lời không thiên kiến và chính xác rất sống còn. Thường xuyên mài giũa dữ liệu huấn luyện và fine-tune mô hình là các bước cần để bảo đảm công bằng và bao trùm.

Tóm lại, thúc đẩy an toàn và giảm thiên kiến trong LLM đòi nỗ lực liên tục và cam kết với thực hành AI đạo đức. Khi bạn khám phá và triển khai giải pháp AI, hãy ưu tiên kiểm thử và mài giũa để xử lý các vấn đề tiềm ẩn như bàn ở mục sau.

</template>
</Parallel>

## <span class="hh-en">C.2.10 A practical example</span> <span class="hh-vi">C.2.10 Một ví dụ thực tế</span>

<Parallel>
<template #en>

Let's integrate all the key factors and decisions involved in selecting an LLM for a specific application, using a practical example. Imagine implementing a code assistant chatbot to generate Python snippets for stock trading strategies. The target users are software developers supporting traders in a financial organization.

The code generator must utilize proprietary in-house trading libraries, making confidentiality a critical concern. Company policy strictly prohibits submitting any code referencing proprietary trading libraries to external systems. The assistant must generate code quickly while maintaining high accuracy to minimize bugs and avoid delays, especially during volatile trading periods. As this is for a financial company, cost is not a limiting factor.

The flowchart below illustrates the decision-making workflow for selecting an LLM for this use case.

</template>
<template #vi>

Ta hãy tích hợp mọi yếu tố và quyết định chính khi chọn một LLM cho một ứng dụng cụ thể bằng một ví dụ thực tế. Hãy tưởng tượng triển khai một chatbot trợ lý code để sinh đoạn Python cho chiến lược giao dịch chứng khoán. Người dùng đích là các lập trình viên hỗ trợ trader trong một tổ chức tài chính.

Bộ sinh code phải dùng các thư viện giao dịch độc quyền nội bộ, khiến bảo mật thành mối lo cốt yếu. Chính sách công ty nghiêm cấm gửi bất kỳ code nào nhắc tới thư viện giao dịch độc quyền cho hệ ngoài. Trợ lý phải sinh code nhanh mà giữ độ chính xác cao để giảm bug và tránh chậm trễ, nhất là trong các phiên giao dịch biến động. Vì đây là công ty tài chính, chi phí không phải yếu tố giới hạn.

Lưu đồ dưới đây minh họa workflow ra quyết định để chọn một LLM cho use case này.

</template>
</Parallel>

<figure id="fig-C-1" data-figs="C.1">
  <img src="/figs/ch17/fig-C-1.jpg" alt="Fig. C.1 Flowchart for selecting an LLM" />
  <figcaption><strong>Fig. C.1</strong> Flowchart for selecting an LLM for a Python coding assistant designed to generate code for trading strategies. The process begins with choosing between a general-purpose and a specialized model, with a preference for LLMs tailored for code generation, particularly in Python. The next step focuses on selecting open-source models to comply with strict IT policies requiring all proprietary code to remain confidential. The final decision balances speed and accuracy, leading to the selection of Qwen2.5 Coder 32b based on its strong performance, including a high Python HumanEval score for accurate Python code generation.<br><strong>Hình C.1</strong> Lưu đồ chọn một LLM cho trợ lý code Python thiết kế để sinh code cho chiến lược giao dịch. Quy trình bắt đầu bằng chọn giữa mô hình đa dụng và mô hình chuyên, ưu tiên các LLM chuyên cho sinh code, nhất là Python. Bước tiếp tập trung chọn mô hình mã nguồn mở để tuân thủ chính sách IT nghiêm đòi mọi code độc quyền phải bảo mật. Quyết định cuối cân bằng tốc độ và chính xác, dẫn tới chọn Qwen2.5 Coder 32b nhờ hiệu năng mạnh, gồm điểm Python HumanEval cao cho sinh code Python chính xác.</figcaption>
</figure>

<Parallel>
<template #en>

The process begins with defining requirements and progresses through the following decision points:

1. **General-purpose vs. Specialized Models:** The focus is on specialized LLMs optimized for code generation, particularly for Python. These models are better suited to the task than general-purpose models.
2. **Privacy and Confidentiality:** Given the sensitivity of the proprietary trading libraries, company policy mandates that the code cannot be exposed externally. This requires selecting an open-source model to ensure data remains within the organization.
3. **Model Size:** While cost is not a concern, the model must balance accuracy and speed. A medium-sized model is ideal to achieve this trade-off. The selection process narrows the options to a shortlist of seven LLMs, including general-purpose code generators and Python-specific models.
4. **Accuracy Evaluation:** The shortlisted models are evaluated using the Python HumanEval score (refer to Table C.3, sourced from Hugging Face leaderboard at: `https://huggingface.co/spaces/bigcode/bigcode-models-leaderboard`), which measures Python code generation accuracy. Qwen2.5-Coder-32b is chosen for its superior balance of accuracy and speed compared to other options.

**Table C.3 Python HumanEval rankings, sourced from the Hugging Face leaderboard**

| Model | humaneval-python |
|---|---|
| Qwen2.5-Coder-32B-Instruct | 83.20 |
| DeepSeek-Coder-7b-instruct | 80.22 |
| CodeLlama-70b-Instruct | 75.60 |
| Phind-CodeLlama-34B-v2 | 71.95 |
| CodeLlama-70b-Python | 55.49 |
| CodeLlama-7b-Python | 40.48 |
| StarCoder2-7B | 34.09 |

Although Qwen2.5-Coder-32b has been selected as the top candidate, it is valuable to evaluate other strong alternatives, including Phind CodeLlama 34b, Deepseek Coder 7b, and Code Llama 7b Python.

</template>
<template #vi>

Quy trình bắt đầu bằng định nghĩa yêu cầu và đi qua các điểm quyết định sau:

1. **Mô hình đa dụng hay chuyên:** Trọng tâm là các LLM chuyên tối ưu cho sinh code, nhất là Python. Các mô hình này hợp với tác vụ hơn mô hình đa dụng.
2. **Riêng tư và bảo mật:** Vì tính nhạy cảm của các thư viện giao dịch độc quyền, chính sách công ty bắt buộc code không được lộ ra ngoài. Việc này đòi chọn một mô hình mã nguồn mở để bảo đảm dữ liệu ở trong tổ chức.
3. **Cỡ mô hình:** Dù chi phí không đáng lo, mô hình phải cân bằng chính xác và tốc độ. Một mô hình cỡ vừa lý tưởng cho đánh đổi này. Quy trình chọn thu hẹp lựa chọn xuống bảy LLM, gồm các bộ sinh code đa dụng và các mô hình chuyên Python.
4. **Đánh giá chính xác:** Các mô hình lọt danh sách được đánh giá bằng điểm Python HumanEval (xem bảng C.3, lấy từ bảng Hugging Face ở: `https://huggingface.co/spaces/bigcode/bigcode-models-leaderboard`) vốn đo độ chính xác sinh code Python. Qwen2.5-Coder-32b được chọn nhờ cân bằng chính xác và tốc độ vượt trội so với các lựa chọn khác.

**Bảng C.3 Xếp hạng Python HumanEval, lấy từ bảng Hugging Face**

| Mô hình | humaneval-python |
|---|---|
| Qwen2.5-Coder-32B-Instruct | 83,20 |
| DeepSeek-Coder-7b-instruct | 80,22 |
| CodeLlama-70b-Instruct | 75,60 |
| Phind-CodeLlama-34B-v2 | 71,95 |
| CodeLlama-70b-Python | 55,49 |
| CodeLlama-7b-Python | 40,48 |
| StarCoder2-7B | 34,09 |

Dù Qwen2.5-Coder-32b đã được chọn làm ứng viên đầu, vẫn đáng đánh giá các lựa chọn mạnh khác, gồm Phind CodeLlama 34b, Deepseek Coder 7b và Code Llama 7b Python.

</template>
</Parallel>

## <span class="hh-en">C.3 A Word of Caution</span> <span class="hh-vi">C.3 Lời cảnh báo</span>

<Parallel>
<template #en>

Large Language Models (LLMs) have revolutionized natural language processing, but they come with limitations and risks you need to understand.

- **Bias:** LLMs can inherit and reproduce biases present in their training data, which may result in harmful stereotypes or unfair outcomes. Addressing these issues is crucial for building ethical and trustworthy AI systems. If your application involves sensitive user profiles, it's important to implement guardrails—such as content filtering, human oversight, or prompt engineering—and to evaluate multiple LLMs to identify the one that exhibits the least bias in your specific use case.
- **Privacy and Security:** Proprietary LLMs may use prompt data for model improvement, which can raise privacy and confidentiality concerns. To mitigate this risk, consider deploying open-source models in a private environment where you retain full control over data handling. Some providers, such as OpenAI, offer enterprise plans that guarantee prompt data will not be used for training. However, it ultimately comes down to whether you trust the provider to uphold their data privacy commitments.
- **Hallucinations:** LLMs sometimes produce incorrect or fabricated answers, known as hallucinations. Transparency and explainability are key when users question an output. Tools like LangChain's evaluation framework help reduce hallucinations by improving response accuracy.
- **Responsibility and Liability:** The legal landscape for LLMs remains unclear. Determining who is responsible for errors or harm caused by LLM outputs is complex. Providers often include disclaimers in their terms and chatbot interfaces to limit liability. When deploying an LLM, consider accountability standards and define clear usage guidelines.
- **Intellectual Property (IP) Rights:** LLMs trained on unrestricted data can inadvertently generate content that violates IP laws. Some models address this by training exclusively on public domain material to avoid legal issues. If your application requires strict IP compliance, verify that your chosen LLM avoids proprietary or copyrighted content.
- Understanding these challenges ensures you deploy LLMs responsibly and avoid unintended risks.

</template>
<template #vi>

Các mô hình ngôn ngữ lớn (LLM) đã cách mạng hóa xử lý ngôn ngữ tự nhiên, nhưng chúng có các hạn chế và rủi ro bạn cần hiểu.

- **Thiên kiến (Bias):** LLM có thể kế thừa và tái hiện các thiên kiến trong dữ liệu huấn luyện, dẫn tới định kiến hại hay kết quả bất công. Xử lý các vấn đề này rất cốt yếu để xây hệ AI đạo đức và đáng tin. Nếu ứng dụng của bạn liên quan hồ sơ người dùng nhạy cảm, điều quan trọng là triển khai guardrail — như lọc nội dung, giám sát người hay prompt engineering — và đánh giá nhiều LLM để tìm cái ít thiên kiến nhất trong use case cụ thể của bạn.
- **Riêng tư và bảo mật (Privacy and Security):** LLM độc quyền có thể dùng dữ liệu prompt để cải thiện mô hình, gây lo ngại riêng tư và bảo mật. Để giảm rủi ro này, hãy cân nhắc triển khai mô hình mở trong một môi trường riêng nơi bạn giữ toàn quyền kiểm soát xử lý dữ liệu. Vài nhà cung cấp như OpenAI có gói doanh nghiệp bảo đảm dữ liệu prompt không dùng để huấn luyện. Tuy nhiên rốt cuộc vẫn tùy bạn có tin nhà cung cấp giữ cam kết riêng tư dữ liệu không.
- **Ảo giác (Hallucinations):** LLM đôi khi cho đáp án sai hay bịa đặt, gọi là ảo giác. Minh bạch và khả năng giải thích rất quan trọng khi người dùng chất vấn một output. Các tool như framework đánh giá của LangChain giúp giảm ảo giác bằng cách tăng độ chính xác câu trả lời.
- **Trách nhiệm và trách nhiệm pháp lý (Responsibility and Liability):** Khung pháp lý cho LLM còn chưa rõ. Xác định ai chịu trách nhiệm cho lỗi hay hại do output LLM gây ra rất phức tạp. Nhà cung cấp thường kèm miễn trừ trách nhiệm trong điều khoản và giao diện chatbot để giới hạn trách nhiệm pháp lý. Khi triển khai một LLM, hãy cân nhắc các chuẩn trách nhiệm và định nghĩa rõ hướng dẫn dùng.
- **Quyền sở hữu trí tuệ (IP):** LLM huấn luyện trên dữ liệu không giới hạn có thể vô tình sinh nội dung vi phạm luật IP. Vài mô hình xử lý bằng cách chỉ huấn luyện trên tài liệu công cộng để tránh vấn đề pháp lý. Nếu ứng dụng của bạn đòi tuân thủ IP nghiêm, hãy xác minh LLM đã chọn tránh nội dung độc quyền hay có bản quyền.
- Hiểu các thách thức này bảo đảm bạn triển khai LLM có trách nhiệm và tránh các rủi ro ngoài ý muốn.

</template>
</Parallel>
