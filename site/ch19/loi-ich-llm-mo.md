---
title: "Appendix E: Open-source LLMs"
description: "Lợi ích và các họ LLM mã nguồn mở phổ biến."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cài SQLite trên Windows</span><span class=\"nav-en\">Installing SQLite on Windows</span></span>"
  link: "/ch18/cai-sqlite-windows"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chạy LLM cục bộ</span><span class=\"nav-en\">Running LLMs Locally</span></span>"
  link: "/ch19/chay-local"
---

# <span class="hh-en">Appendix E. Open-source LLMs</span> <span class="hh-vi">Phụ lục E. LLM mã nguồn mở</span>

<CalloutBox type="takeaway" badge="This appendix covers · Nội dung phụ lục">
<Parallel compact>
<template #en>

- Advantages of open-source LLMs: flexibility, transparency, and control.
- Performance benchmarks and key features of leading open-source LLMs.
- Challenges of local deployment and strategies to address them.
- Selecting an optimal inference engine for your use case.

</template>
<template #vi>

- Ưu điểm của LLM mã nguồn mở: linh hoạt, minh bạch và kiểm soát.
- Benchmark hiệu năng và tính năng chính của các LLM mở hàng đầu.
- Thách thức khi triển khai cục bộ và chiến lược xử lý.
- Chọn engine suy luận tối ưu cho use case của bạn.

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In earlier chapters, you worked with OpenAI's public REST API. It's a straightforward way to build LLM applications since you don't need to set up a local LLM host. After signing up with OpenAI and generating an API key, you can send requests to their endpoints and access LLM capabilities. This quick setup lets you work with state-of-the-art models like GPT-4o, 4o-mini, or o1 and o3 efficiently. The main drawback is cost—running examples like summarization might cost a few cents or even dollars. If you're working on projects for your company, privacy might also be a concern. Some employers block OpenAI entirely to avoid the risk of leaking sensitive or proprietary data.

This chapter introduces open-source LLMs, a practical solution for reducing costs and addressing privacy concerns. These models are especially appealing to individuals and organizations that prioritize data confidentiality or are new to AI. I'll guide you through the most popular open-source LLM families, their features, and the advantages they offer. The focus will be on running these models, ranging from high-performance, advanced setups to user-friendly tools ideal for learning and experimentation.

Finally, I'll show you how to transition the summarization and QA systems you built earlier to a local open-source LLM. By the end of this chapter, you'll understand open-source LLMs well and feel confident using them when they're the right choice.

</template>
<template #vi>

Ở các chương trước, bạn đã làm với REST API công cộng của OpenAI. Đó là cách thẳng thừng để xây ứng dụng LLM vì bạn không cần dựng một LLM host cục bộ. Sau khi đăng ký với OpenAI và tạo API key, bạn có thể gửi request tới các endpoint của họ và dùng năng lực LLM. Dựng nhanh này giúp bạn làm với các mô hình tân tiến như GPT-4o, 4o-mini hay o1 và o3 hiệu quả. Nhược điểm chính là chi phí — chạy các ví dụ như tóm tắt có thể tốn vài xu, thậm chí vài đô. Nếu bạn làm project cho công ty, riêng tư cũng có thể đáng lo. Vài hãng chặn hẳn OpenAI để tránh rủi ro rò rỉ dữ liệu nhạy cảm hay độc quyền.

Chương này giới thiệu LLM mã nguồn mở, một giải pháp thực tế để giảm chi phí và xử lý lo ngại riêng tư. Các mô hình này đặc biệt hấp dẫn với cá nhân và tổ chức ưu tiên bảo mật dữ liệu hay mới với AI. Tôi sẽ dẫn bạn qua các họ LLM mở phổ biến nhất, tính năng và ưu điểm của chúng. Trọng tâm sẽ là chạy các mô hình này, từ các setup nâng cao, hiệu năng cao tới các tool thân thiện lý tưởng cho học và thử nghiệm.

Cuối cùng, tôi sẽ chỉ bạn cách chuyển các hệ tóm tắt và QA đã xây trước sang một LLM mở cục bộ. Hết chương này, bạn sẽ hiểu rõ LLM mở và tự tin dùng chúng khi chúng là lựa chọn đúng.

</template>
</Parallel>

## <span class="hh-en">E.1 Benefits of open-source LLMs</span> <span class="hh-vi">E.1 Lợi ích của LLM mã nguồn mở</span>

<Parallel>
<template #en>

Open-source Large Language Models (LLMs) offer clear advantages in cost, privacy, and flexibility. They provide control over data, lower costs by avoiding licensing fees, and allow customization. Community-driven development fuels innovation, making these models competitive with proprietary ones. This section explores the key benefits of open-source LLMs.

</template>
<template #vi>

Mô hình ngôn ngữ lớn (LLM) mã nguồn mở cho các ưu điểm rõ về chi phí, riêng tư và linh hoạt. Chúng cho kiểm soát dữ liệu, giảm chi phí nhờ tránh phí giấy phép và cho phép tùy chỉnh. Phát triển dẫn bởi cộng đồng thúc đẩy đổi mới, khiến các mô hình này cạnh tranh được với mô hình độc quyền. Mục này khám phá các lợi ích chính của LLM mở.

</template>
</Parallel>

### <span class="hh-en">E.1.1 Transparency</span> <span class="hh-vi">E.1.1 Minh bạch</span>

<Parallel>
<template #en>

Closed-source models often function as "black boxes," making them difficult to understand and potentially problematic for compliance, especially in industries like healthcare and finance. Their lack of transparency limits customizability and creates challenges for auditing and accountability.

Open-source LLMs, by contrast, are transparent in their architecture, training data, and methods. Organizations can inspect, validate, and modify the code to suit specific needs, ensuring compliance and fostering trust. Developers gain flexibility to extend and adapt models for unique applications, improving control and oversight.

Transparent origins enhance trust in the model's integrity, offering verifiable assurances instead of relying on blind faith. This clarity also helps address potential privacy risks. However, with transparency comes responsibility—users bear accountability for flaws and financial impacts. Open access can pose cybersecurity risks if not adequately protected.

</template>
<template #vi>

Mô hình đóng thường vận hành như "hộp đen", khó hiểu và có thể gây vấn đề tuân thủ, nhất là trong các ngành như y tế và tài chính. Thiếu minh bạch hạn chế khả năng tùy chỉnh và gây khó cho kiểm toán cùng trách nhiệm giải trình.

Ngược lại, LLM mở minh bạch về kiến trúc, dữ liệu huấn luyện và phương pháp. Tổ chức có thể xem xét, thẩm định và sửa code cho hợp nhu cầu cụ thể, bảo đảm tuân thủ và vun đắp niềm tin. Lập trình viên có linh hoạt để mở rộng và điều chỉnh mô hình cho các ứng dụng riêng, tăng kiểm soát và giám sát.

Nguồn gốc minh bạch tăng niềm tin vào tính toàn vẹn của mô hình, cho các bảo đảm kiểm chứng được thay vì tin mù. Rõ ràng này cũng giúp xử lý các rủi ro riêng tư tiềm ẩn. Tuy nhiên, minh bạch đi kèm trách nhiệm — người dùng chịu trách nhiệm cho lỗi và tác động tài chính. Truy cập mở có thể gây rủi ro an ninh mạng nếu không bảo vệ thỏa đáng.

</template>
</Parallel>

### <span class="hh-en">E.1.2 Privacy</span> <span class="hh-vi">E.1.2 Riêng tư</span>

<Parallel>
<template #en>

Privacy and security are critical, particularly in regulated industries like finance and healthcare. Leaks of sensitive data or Personally Identifiable Information (PII) can harm trust and reputation. Using proprietary public-cloud LLMs may raise concerns about security and intellectual property risks, especially for companies processing sensitive data.

Open-source LLMs mitigate these concerns by enabling on-premises or private cloud deployment. Data stays within the corporate network, reducing exposure risks. These models can be customized to meet privacy needs, including implementing security protocols, content filtering, and data anonymization. They also support compliance with privacy laws and industry standards.

As privacy regulations grow stricter, open-source LLMs become increasingly appealing to organizations seeking control over their data.

</template>
<template #vi>

Riêng tư và bảo mật rất cốt yếu, nhất là trong các ngành chịu quản lý như tài chính và y tế. Rò rỉ dữ liệu nhạy cảm hay thông tin định danh cá nhân (PII) có thể hại niềm tin và danh tiếng. Dùng LLM độc quyền trên public cloud có thể dấy lo ngại về rủi ro bảo mật và sở hữu trí tuệ, nhất với các công ty xử lý dữ liệu nhạy cảm.

LLM mở giảm các lo này bằng cách cho phép triển khai on-premises hay private cloud. Dữ liệu ở trong mạng công ty, giảm rủi ro lộ. Các mô hình này có thể tùy chỉnh theo nhu cầu riêng tư, gồm triển khai giao thức bảo mật, lọc nội dung và ẩn danh hóa dữ liệu. Chúng cũng hỗ trợ tuân thủ luật riêng tư và chuẩn ngành.

Khi các quy định riêng tư ngày càng chặt, LLM mở ngày càng hấp dẫn với các tổ chức muốn kiểm soát dữ liệu của mình.

</template>
</Parallel>

### <span class="hh-en">E.1.3 Community driven</span> <span class="hh-vi">E.1.3 Cộng đồng dẫn dắt</span>

<Parallel>
<template #en>

Proprietary LLMs are typically developed with a fixed vision by a single organization. Open-source LLMs, however, benefit from contributions by a diverse community of developers, ranging from individuals to enterprises. These contributions improve features, provide flexibility, and foster growth through public forks and private customizations.

The open-source community produces a wide variety of models and training methods, advancing the field rapidly. While prominent contributors influence direction, the open nature allows anyone to contribute, driving collaboration and innovation. This dynamic reduces the performance gap with proprietary models as advancements in architecture, datasets, and training methods evolve.

However, community projects can face challenges, including disputes or mismanagement, which may slow progress. Despite these risks, open-source models empower smaller organizations to compete with industry leaders, leveling the playing field.

Choosing between proprietary and open-source LLMs depends on your priorities. If control, customization, and community engagement are essential, open-source models are ideal. If strict SLAs or turnkey solutions are more critical, proprietary models might be better suited. The decision depends on your project's needs and goals.

</template>
<template #vi>

LLM độc quyền thường phát triển theo một tầm nhìn cố định của một tổ chức duy nhất. LLM mở thì hưởng lợi từ đóng góp của một cộng đồng lập trình viên đa dạng, từ cá nhân tới doanh nghiệp. Các đóng góp này cải thiện tính năng, cho linh hoạt và thúc đẩy tăng trưởng qua các fork công cộng và tùy chỉnh riêng.

Cộng đồng mở tạo ra nhiều loại mô hình và phương pháp huấn luyện, thúc ngành tiến nhanh. Dù các đóng góp nổi bật định hướng, bản chất mở cho phép ai cũng đóng góp, thúc đẩy cộng tác và đổi mới. Động lực này thu hẹp khoảng cách hiệu năng với mô hình độc quyền khi các tiến bộ về kiến trúc, dataset và phương pháp huấn luyện tiến hóa.

Tuy nhiên, project cộng đồng có thể gặp thách thức, gồm tranh chấp hay quản lý kém, làm chậm tiến độ. Dù các rủi ro này, mô hình mở giúp tổ chức nhỏ cạnh tranh với các tên tuổi lớn, san bằng sân chơi.

Chọn giữa LLM độc quyền và mã nguồn mở tùy ưu tiên của bạn. Nếu kiểm soát, tùy chỉnh và gắn kết cộng đồng thiết yếu, mô hình mở lý tưởng. Nếu SLA nghiêm hay giải pháp chìa khóa trao tay quan trọng hơn, mô hình độc quyền có thể hợp hơn. Quyết định tùy nhu cầu và mục tiêu project của bạn.

</template>
</Parallel>

### <span class="hh-en">E.1.4 Cost Savings</span> <span class="hh-vi">E.1.4 Tiết kiệm chi phí</span>

<Parallel>
<template #en>

Open-source LLMs are typically more cost-effective than proprietary models due to the lack of licensing fees. However, deploying them on-premises may involve significant upfront capital costs, and running them in the cloud can incur ongoing operational expenses. Even with these factors, the total cost of ownership (TCO) for open-source models is usually lower over the medium to long term compared to the recurring fees of proprietary LLMs. The right choice depends on your use case, expected text processing volume, and readiness to handle initial deployment costs.

For low initial usage, a pay-as-you-go proprietary model might be more practical. As usage grows and the client base justifies investment in infrastructure, transitioning to an open-source model can save money. If you already have the skills to deploy and manage an open-source LLM, starting locally might be cost-effective. However, you must consider hidden costs, such as time spent by staff on setup and maintenance.

The cost-effectiveness of an LLM also depends on its application. Proprietary vendors charge based on the number of tokens processed, which can become expensive for tasks like summarizing large amounts of text. In such cases, an open-source model may reduce costs. On the other hand, for applications using efficient strategies like Retrieval Augmented Generation (RAG) with minimal text processing, proprietary models might be more economical.

An additional advantage of open-source LLMs is the ability to fine-tune them through specialized training, creating a custom model. However, this involves expenses such as consultancy fees, staff time, computational resources, and extended timelines. In cases where no proprietary model suits your specific domain, building and fine-tuning an open-source LLM may be the only option, albeit at your own expense.

</template>
<template #vi>

LLM mở thường rẻ hơn mô hình độc quyền nhờ không có phí giấy phép. Tuy nhiên, triển khai chúng on-premises có thể tốn vốn đầu tư ban đầu đáng kể, còn chạy trên cloud có thể phát sinh chi phí vận hành liên tục. Ngay cả vậy, tổng chi phí sở hữu (TCO) của mô hình mở thường thấp hơn về trung và dài hạn so với phí định kỳ của LLM độc quyền. Lựa chọn đúng tùy use case, khối lượng xử lý text kỳ vọng và sẵn sàng gánh chi phí triển khai ban đầu của bạn.

Với mức dùng ban đầu thấp, một mô hình độc quyền trả theo dùng có thể thực tế hơn. Khi mức dùng tăng và tệp khách hàng đủ để đầu tư hạ tầng, chuyển sang mô hình mở có thể tiết kiệm tiền. Nếu bạn đã có kỹ năng triển khai và quản một LLM mở, bắt đầu cục bộ có thể rẻ. Tuy nhiên bạn phải tính các chi phí ẩn như thời gian nhân sự cho dựng và bảo trì.

Hiệu quả chi phí của một LLM cũng tùy ứng dụng. Hãng độc quyền tính phí theo số token xử lý, có thể đắt với các tác vụ như tóm tắt lượng text lớn. Khi đó mô hình mở có thể giảm chi phí. Ngược lại, với các ứng dụng dùng chiến lược hiệu quả như Retrieval Augmented Generation (RAG) với ít xử lý text, mô hình độc quyền có thể kinh tế hơn.

Một ưu điểm nữa của LLM mở là khả năng fine-tune chúng qua huấn luyện chuyên biệt để tạo mô hình tùy chỉnh. Tuy nhiên việc này tốn các chi phí như phí tư vấn, thời gian nhân sự, tài nguyên tính toán và tiến độ kéo dài. Trong các ca không có mô hình độc quyền nào hợp lĩnh vực cụ thể của bạn, xây và fine-tune một LLM mở có thể là lựa chọn duy nhất, dù tốn kém của bạn.

</template>
</Parallel>

## <span class="hh-en">E.2 Popular open-source LLMs</span> <span class="hh-vi">E.2 Các LLM mã nguồn mở phổ biến</span>

<Parallel>
<template #en>

The world of open-source Large Language Models (LLMs) is moving fast, making it tricky to figure out which ones stand out. To help, I've pulled together key details about popular open-source LLMs into a series of tables, starting with Table E.1. This table gives a straightforward overview of some of the most interesting open-source LLMs available just before this book was published. Models are grouped by their type, listed under the "Model Type" column:

- **Foundation:** General-purpose models trained on raw data. Great for research, experimenting, or fine-tuning, but not usually ready for direct use with end-users.
- **Instruction:** Models fine-tuned to follow instructions or handle question answering.
- **Chat:** Models tailored for interactive conversations, similar to ChatGPT.
- **Code:** Built to generate, explain, or debug code.
- **Domain-Specific:** Designed for specialized industries or business needs.

This setup makes it easier to see what each type of model is good at and how it fits your needs.

**Table E.1 Most popular open-source LLMs at the time of publication**

| Model | Developer | HuggingFace URL | Model Type | Size | Context window |
|---|---|---|---|---|---|
| DeepSeek-V3 | Deepseek AI | /deepseek-ai/DeepSeek-V3 | Foundation | 671B | 128K |
| Qwen2.5-72B-Instruct | Qwen | /Qwen/Qwen2.5-72B-Instruct | Instruct | 72B | 128K |
| Qwen2.5-Coder-32B | Qwen | /Qwen/Qwen2.5-Coder-32B | Code | 32B | 32K |
| Qwen2.5-Math-7B | Qwen | Qwen/Qwen2.5-Math-7B | Domain specific (Math) | 7B | 32K |
| Llama-3.3-70B-Instruct | Meta | /meta-llama/Llama-3.3-70B-Instruct | Instruct | 70B | 128K |
| Mixtral-8x22B-Instruct-v0.1 | Mistral AI | /mistralai/Mixtral-8x22B-Instruct-v0.1 | Instruct | 141B | 64K |
| Mistral-7B-v0.3 | Mistral AI | mistralai/Mistral-7B-v0.3 | Foundation | 7B | 32K |
| gemma-2-27b-it | Google | google/gemma-2-27b-it | Foundation | 27B | 8K |
| Falcon3-10B-Base | TII/UAE | tiiuae/Falcon3-10B-Base | Foundation | 10B | 32K |
| Phi-3.5-MoE-instruct | Microsoft | microsoft/Phi-3.5-MoE-instruct | Instruct | 41.9B | 128K |

Table E.2 shows the performance of these models based on standard benchmarks, fully defined in Appendix C.

**Table E.2 Extract from the HuggingFace Open LLM Leaderboard, showing standard performance benchmarks on the most popular open-source LLMs at the time of publication:** `https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard`

| Model | IfEval | BBH | MATH-L5 | GPQA | MuSR | MMLU-PRO |
|---|---|---|---|---|---|---|
| DeepSeek-V3 | 86.10 | N/A | N/A | 59.10 | N/A | 75.90 |
| Qwen2.5-72B-Instruct | 86.38 | 61.87 | 1.21 | 16.67 | 11.74 | 51.40 |
| Qwen2.5-Coder-32B | 43.63 | 48.51 | 30.59 | 12.86 | 15.87 | 47.81 |
| Qwen2.5-Math-7B | 24.60 | 22.01 | 30.51 | 5.82 | 5.00 | 19.09 |
| Llama-3.3-70B-Instruct | 89.98 | 56.56 | 0.23 | 11.51 | 15.57 | 48.13 |
| Mixtral-8x22B-Instruct-v0.1 | 71.84 | 44.11 | 18.73 | 16.44 | 13.49 | 38.70 |
| Mistral-7B-v0.3 | 22.66 | 23.95 | 3.02 | 5.59 | 8.36 | 21.70 |
| Gemma-2-27b-it | 79.78 | 49.27 | 0.76 | 16.67 | 9.11 | 38.35 |
| Falcon3-10B-Base | 36.48 | 41.38 | 24.77 | 12.75 | 14.17 | 36.00 |
| Phi-3.5-MoE-instruct | 69.25 | 48.77 | 22.66 | 14.09 | 17.33 | 40.64 |

As shown in table E.2, models from the same family can vary in suitability depending on the use case. For instance, if you need an LLM for an instruction-based chatbot, you should look for one with a high IFEval score. In that case, Qwen2.5-72B-Instruct is a strong option with an impressive IFEval score of 86.38. On the other hand, if your focus is solving math problems, Qwen2.5-Math-7B might be a better choice due to its high MATH score of 30.51, combined with the advantage of being smaller in size.

Now that you know about popular open-source LLMs and their features, I'll show you how to run these models on your own computer. This will let you experiment and explore their capabilities firsthand.

</template>
<template #vi>

Thế giới mô hình ngôn ngữ lớn (LLM) mã nguồn mở chuyển động nhanh, khiến khó biết cái nào nổi bật. Để giúp, tôi đã gom các chi tiết chính về các LLM mở phổ biến vào một loạt bảng, bắt đầu với bảng E.1. Bảng này cho cái nhìn thẳng thừng về vài LLM mở thú vị nhất có ngay trước khi sách xuất bản. Các mô hình nhóm theo loại, liệt kê dưới cột "Model Type":

- **Nền tảng (Foundation):** Các mô hình đa dụng huấn luyện trên dữ liệu thô. Tuyệt cho nghiên cứu, thử nghiệm hay fine-tune, nhưng thường chưa sẵn dùng thẳng với người dùng cuối.
- **Hướng dẫn (Instruction):** Các mô hình fine-tune để tuân hướng dẫn hay xử lý hỏi đáp.
- **Chat:** Các mô hình chuyên cho hội thoại tương tác, tương tự ChatGPT.
- **Code:** Dựng để sinh, giải thích hay gỡ lỗi code.
- **Chuyên lĩnh vực (Domain-Specific):** Thiết kế cho các ngành hay nhu cầu kinh doanh chuyên biệt.

Cách này giúp dễ thấy mỗi loại mô hình giỏi gì và hợp nhu cầu của bạn ra sao.

**Bảng E.1 Các LLM mã nguồn mở phổ biến nhất ở thời điểm xuất bản**

| Mô hình | Nhà phát triển | URL HuggingFace | Loại mô hình | Cỡ | Cửa sổ context |
|---|---|---|---|---|---|
| DeepSeek-V3 | Deepseek AI | /deepseek-ai/DeepSeek-V3 | Nền tảng | 671B | 128K |
| Qwen2.5-72B-Instruct | Qwen | /Qwen/Qwen2.5-72B-Instruct | Hướng dẫn | 72B | 128K |
| Qwen2.5-Coder-32B | Qwen | /Qwen/Qwen2.5-Coder-32B | Code | 32B | 32K |
| Qwen2.5-Math-7B | Qwen | Qwen/Qwen2.5-Math-7B | Chuyên lĩnh vực (Toán) | 7B | 32K |
| Llama-3.3-70B-Instruct | Meta | /meta-llama/Llama-3.3-70B-Instruct | Hướng dẫn | 70B | 128K |
| Mixtral-8x22B-Instruct-v0.1 | Mistral AI | /mistralai/Mixtral-8x22B-Instruct-v0.1 | Hướng dẫn | 141B | 64K |
| Mistral-7B-v0.3 | Mistral AI | mistralai/Mistral-7B-v0.3 | Nền tảng | 7B | 32K |
| gemma-2-27b-it | Google | google/gemma-2-27b-it | Nền tảng | 27B | 8K |
| Falcon3-10B-Base | TII/UAE | tiiuae/Falcon3-10B-Base | Nền tảng | 10B | 32K |
| Phi-3.5-MoE-instruct | Microsoft | microsoft/Phi-3.5-MoE-instruct | Hướng dẫn | 41.9B | 128K |

Bảng E.2 cho thấy hiệu năng của các mô hình này dựa trên các benchmark chuẩn, định nghĩa đầy đủ ở phụ lục C.

**Bảng E.2 Trích từ HuggingFace Open LLM Leaderboard, cho các benchmark hiệu năng chuẩn của các LLM mã nguồn mở phổ biến nhất ở thời điểm xuất bản:** `https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard`

| Mô hình | IfEval | BBH | MATH-L5 | GPQA | MuSR | MMLU-PRO |
|---|---|---|---|---|---|---|
| DeepSeek-V3 | 86,10 | N/A | N/A | 59,10 | N/A | 75,90 |
| Qwen2.5-72B-Instruct | 86,38 | 61,87 | 1,21 | 16,67 | 11,74 | 51,40 |
| Qwen2.5-Coder-32B | 43,63 | 48,51 | 30,59 | 12,86 | 15,87 | 47,81 |
| Qwen2.5-Math-7B | 24,60 | 22,01 | 30,51 | 5,82 | 5,00 | 19,09 |
| Llama-3.3-70B-Instruct | 89,98 | 56,56 | 0,23 | 11,51 | 15,57 | 48,13 |
| Mixtral-8x22B-Instruct-v0.1 | 71,84 | 44,11 | 18,73 | 16,44 | 13,49 | 38,70 |
| Mistral-7B-v0.3 | 22,66 | 23,95 | 3,02 | 5,59 | 8,36 | 21,70 |
| Gemma-2-27b-it | 79,78 | 49,27 | 0,76 | 16,67 | 9,11 | 38,35 |
| Falcon3-10B-Base | 36,48 | 41,38 | 24,77 | 12,75 | 14,17 | 36,00 |
| Phi-3.5-MoE-instruct | 69,25 | 48,77 | 22,66 | 14,09 | 17,33 | 40,64 |

Như bảng E.2 cho thấy, các mô hình cùng họ có thể phù hợp khác nhau tùy use case. Ví dụ, nếu bạn cần một LLM cho chatbot hướng dẫn, bạn nên tìm cái có điểm IFEval cao. Khi đó Qwen2.5-72B-Instruct là một lựa chọn mạnh với điểm IFEval ấn tượng 86,38. Ngược lại, nếu trọng tâm của bạn là giải toán, Qwen2.5-Math-7B có thể tốt hơn nhờ điểm MATH cao 30,51, cộng thêm lợi thế cỡ nhỏ hơn.

Giờ bạn đã biết các LLM mở phổ biến và tính năng của chúng, tôi sẽ chỉ bạn cách chạy các mô hình này trên máy của mình. Nhờ vậy bạn thử nghiệm và khám phá năng lực của chúng tận tay.

</template>
</Parallel>
