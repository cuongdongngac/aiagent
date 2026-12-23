---
title: "Prompt Structure and Summary"
description: "Cấu trúc prompt chuẩn tám thành tố, tài nguyên học thêm và tóm tắt chương."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Suy luận chi tiết</span><span class=\"nav-en\">Reasoning in Detail</span></span>"
  link: "/ch02/suy-luan-chi-tiet"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tóm tắt văn bản lớn</span><span class=\"nav-en\">Summarizing Large Documents</span></span>"
  link: "/ch03/tom-tat-van-ban-lon"
---

# <span class="hh-en">Prompt Structure and Summary</span> <span class="hh-vi">Cấu trúc prompt và tóm tắt</span>

## <span class="hh-en">2.6 Prompt structure</span> <span class="hh-vi">2.6 Cấu trúc prompt</span>

<Parallel>
<template #en>

Combining all the prompt elements from earlier sections results in the following generalized structure:

- **Persona:** Specify the role you want the language model (LLM) to embody. Whether a skilled marketing manager, an award-winning sci-fi author, or a proficient copy editor for a computing magazine, set the expectations high.
- **Context:** Provide detailed background information to help the LLM comprehend the context surrounding your request. Precision enhances the likelihood of aligning with your expectations.
- **Instruction:** Clearly define the action you want the LLM to take with your input text. Whether it's translation, writing, rewriting, improving, classifying, ordering, or finding, be explicit.
- **Input:** This refers to specific context details, which could take the form of a paragraph, a query, or a list of key points. You may choose to label it accordingly, such as "Text" or "Question.", etc
- **Steps:** Outline the processing steps the LLM should follow to generate the output.
- **Tone:** Specify the desired tone of the LLM's answer—formal, informal, witty, enthusiastic, sober, friendly, etc. Combinations are possible.
- **Output Format:** Optionally specify the desired output format. If not specified, the LLM assumes a text answer. However, you can request formats like a table, CSV file (with column names), JSON (with attribute names), or other structured formats.
- **Examples:** In cases where the LLM may lack sufficient training for certain tasks, especially in text classification and reasoning, provide mini-inline training through examples. Even a few examples significantly enhance answer quality.

This list acts as a guide or checklist for organizing prompts. Customize it based on your requirements, choosing relevant sections or making modifications. Here's a prompt that includes many of these elements, structured with clear sections:

Persona: You are an experienced Large Language Model (LLM) developer and renowned speaker.

Context: You have been invited to give a keynote speech for a LLM event.

Instruction: Write the punch lines for the speech.

Input: Include the following facts:

- LLMs have become mainstream with the launch of ChatGPT in November 2022
- many popular LLMs and LLM based chatbots have been launched since then, such as LLAMA-2, Falcon180B, Bard.
- LLMs becoming as popular as search engines
- many companies want to integrate LLMs in their applications

Tone: Use a witty but entertaining tone.

Output format: Present the text in two paragraphs of 5 lines each.

Output:

Ladies and gentlemen, as we embark on this linguistic odyssey, remember this: In November 2022, ChatGPT didn't just enter the scene; it was the linguistic equivalent of a rockstar's encore, setting the stage for an epic word-tastic journey! Today, with LLAMA-2, Falcon180B, and Bard, it's safe to say that LLMs have become the Beatles of the digital era, making search engines feel like yesterday's news.

But here's the kicker – companies are now falling over themselves, desperately trying to get these LLMs into their applications. It's like the gold rush, but instead of panning for precious metal, we're sifting through bytes of brilliant language. So, my friends, in this age where words wield the power, and LLMs are the mighty pens, we're not just scripting the future; we're penning a linguistic saga that's bound to be a best-seller! Welcome to the age of LLMs, where we're rewriting the rules, one sentence at a time, and words are the currency of change!

</template>
<template #vi>

Kết hợp mọi thành tố prompt từ các mục trước, ta được cấu trúc khái quát sau:

- **Persona:** Chỉ rõ vai bạn muốn mô hình ngôn ngữ (LLM) nhập vào. Dù là quản lý marketing lão luyện, tác giả sci-fi đoạt giải hay biên tập viên giỏi của tạp chí máy tính, hãy đặt kỳ vọng thật cao.
- **Context:** Cung cấp thông tin nền chi tiết để LLM thấu hiểu bối cảnh quanh yêu cầu của bạn. Càng chính xác càng dễ khớp kỳ vọng.
- **Instruction:** Định nghĩa rõ hành động bạn muốn LLM làm với text đầu vào. Dù là dịch, viết, viết lại, cải thiện, phân loại, sắp xếp hay tìm kiếm, hãy nói thẳng.
- **Input:** Chỉ các chi tiết context cụ thể, có thể là đoạn văn, truy vấn hay danh sách ý chính. Bạn có thể dán nhãn tương ứng như "Text" hay "Question.", v.v.
- **Steps:** Vạch ra các bước xử lý mà LLM nên theo để sinh output.
- **Tone:** Chỉ rõ giọng điệu mong muốn cho câu trả lời của LLM — trang trọng, thân mật, hóm hỉnh, nhiệt tình, điềm đạm, thân thiện, v.v. Có thể phối hợp nhiều giọng.
- **Output Format:** Tùy chọn chỉ định định dạng đầu ra mong muốn. Nếu không chỉ định, LLM mặc định trả lời bằng text. Tuy vậy bạn có thể yêu cầu các định dạng như bảng, file CSV (kèm tên cột), JSON (kèm tên thuộc tính) hay định dạng có cấu trúc khác.
- **Examples:** Trong trường hợp LLM chưa được huấn luyện đủ cho vài tác vụ — nhất là phân loại text và suy luận — hãy huấn luyện mini ngay trong prompt bằng ví dụ. Chỉ vài ví dụ cũng đã tăng chất lượng đáp án đáng kể.

Danh sách này đóng vai trò chỉ dẫn hay checklist để tổ chức prompt. Hãy tùy biến theo nhu cầu của bạn, chọn các phần liên quan hoặc chỉnh sửa. Dưới đây là một prompt gồm nhiều thành tố trên, cấu trúc theo từng phần rõ ràng:

Persona: You are an experienced Large Language Model (LLM) developer and renowned speaker. (Persona: Bạn là lập trình viên LLM giàu kinh nghiệm và diễn giả nổi tiếng.)

Context: You have been invited to give a keynote speech for a LLM event. (Context: Bạn được mời phát biểu keynote tại một sự kiện LLM.)

Instruction: Write the punch lines for the speech. (Instruction: Hãy viết các câu chốt cho bài phát biểu.)

Input: Include the following facts: (Input: Hãy đưa vào các sự kiện sau:)

- LLMs have become mainstream with the launch of ChatGPT in November 2022 (LLM đã thành xu hướng chính thống từ khi ChatGPT ra mắt tháng 11 năm 2022)
- many popular LLMs and LLM based chatbots have been launched since then, such as LLAMA-2, Falcon180B, Bard. (từ đó nhiều LLM và chatbot LLM phổ biến đã ra mắt như LLAMA-2, Falcon180B, Bard.)
- LLMs becoming as popular as search engines (LLM đang phổ biến ngang công cụ tìm kiếm)
- many companies want to integrate LLMs in their applications (nhiều công ty muốn tích hợp LLM vào ứng dụng của họ)

Tone: Use a witty but entertaining tone. (Tone: Dùng giọng hóm hỉnh mà duyên dáng.)

Output format: Present the text in two paragraphs of 5 lines each. (Output format: Trình bày text thành hai đoạn, mỗi đoạn 5 dòng.)

Output:

Ladies and gentlemen, as we embark on this linguistic odyssey, remember this: In November 2022, ChatGPT didn't just enter the scene; it was the linguistic equivalent of a rockstar's encore, setting the stage for an epic word-tastic journey! Today, with LLAMA-2, Falcon180B, and Bard, it's safe to say that LLMs have become the Beatles of the digital era, making search engines feel like yesterday's news.

But here's the kicker – companies are now falling over themselves, desperately trying to get these LLMs into their applications. It's like the gold rush, but instead of panning for precious metal, we're sifting through bytes of brilliant language. So, my friends, in this age where words wield the power, and LLMs are the mighty pens, we're not just scripting the future; we're penning a linguistic saga that's bound to be a best-seller! Welcome to the age of LLMs, where we're rewriting the rules, one sentence at a time, and words are the currency of change!

(Thưa quý vị, khi ta bắt đầu chuyến phiêu lưu ngôn từ này, hãy nhớ: tháng 11 năm 2022, ChatGPT không chỉ bước lên sân khấu; nó như màn encore của ngôi sao nhạc rock, mở màn cho hành trình từ ngữ sử thi! Hôm nay, với LLAMA-2, Falcon180B và Bard, có thể nói LLM đã thành Beatles của kỷ nguyên số, khiến công cụ tìm kiếm như chuyện hôm qua.

Nhưng điểm đắt giá là đây — các công ty giờ đang chen nhau, cố nhét LLM vào ứng dụng của họ. Giống cơn sốt vàng, nhưng thay vì đãi kim loại quý, ta đang sàng từng byte ngôn ngữ rực rỡ. Vậy nên bạn bè ơi, trong thời đại mà ngôn từ nắm quyền năng và LLM là những cây bút hùng mạnh, ta không chỉ viết nên tương lai; ta đang chấp bút một thiên anh hùng ca ngôn ngữ chắc chắn thành best-seller! Chào mừng tới kỷ nguyên LLM, nơi ta viết lại luật chơi từng câu một, và ngôn từ là đồng tiền của đổi thay!)

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

Studies (for example "The Prompt Report: A Systematic Survey of Prompting Techniques", https://arxiv.org/abs/2406.06608) have found that explicitly naming different parts of a prompt tends to improve results. However, you don't have to name every section. Most LLMs can figure out the purpose of the text in the prompt on their own. So, you can mix things up by naming some parts (like Question or Examples) and leaving out names for others (like Context or Tone). Experiment and see what works best for your case and the results you're getting.

</template>
<template #vi>

Các nghiên cứu (ví dụ "The Prompt Report: A Systematic Survey of Prompting Techniques" — Báo cáo Prompt: Khảo sát hệ thống các kỹ thuật prompting, https://arxiv.org/abs/2406.06608) đã thấy rằng gọi tên tường minh từng phần của prompt có xu hướng cải thiện kết quả. Tuy vậy bạn không phải đặt tên mọi phần. Hầu hết LLM tự đoán được mục đích của text trong prompt. Vì vậy bạn có thể phối hợp: đặt tên vài phần (như Question hay Examples) và bỏ tên các phần khác (như Context hay Tone). Hãy thử nghiệm xem cách nào hợp nhất với trường hợp và kết quả của bạn.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

If you want to delve deeper into prompt engineering, I highly recommend the following resources:

- https://www.promptingguide.ai/techniques
- https://github.com/dair-ai/Prompt-Engineering-Guide
- https://github.com/promptslab/Awesome-Prompt-Engineering

</template>
<template #vi>

Nếu muốn đào sâu hơn vào prompt engineering, tôi đặc biệt khuyên các tài nguyên sau:

- https://www.promptingguide.ai/techniques
- https://github.com/dair-ai/Prompt-Engineering-Guide
- https://github.com/promptslab/Awesome-Prompt-Engineering

</template>
</Parallel>

## <span class="hh-en">2.7 Summary</span> <span class="hh-vi">2.7 Tổng kết</span>

<Parallel>
<template #en>

- A prompt is a specific request that guides the LLM, giving it instructions based on provided background information.
- Different types of prompts are tailored for specific tasks, such as text classification, sentiment analysis, text summarization, text generation, or question and answering.
- If a prompt doesn't produce the expected result, it means the underlying LLM isn't familiar with the requested task and needs training.
- Training involves enhancing the prompt with examples, categorized as one-shot, two-shot, or few-shot learning based on the number of examples given.
- As you create various prompts, you might notice a common prompt structure with sections like persona, context, instruction, input, steps, examples, etc.
- You should adapt the prompt structure to your use case by choosing relevant sections or adding custom ones. You can also drop some explicit section names.
- While users often create and execute prompts directly through a chat LLM UI like ChatGPT, software developers typically automate prompt generation programmatically using directly the LLM API or LangChain.
- LangChain supports prompt engineering with a range of classes, from PromptTemplate to the more advanced FewShotPromptTemplate.
- In LLM application development, it's crucial to design parameterized prompts, also known as prompt templates.

</template>
<template #vi>

- Prompt là một yêu cầu cụ thể dẫn dắt LLM, đưa cho nó chỉ dẫn dựa trên thông tin nền đã cung cấp.
- Các loại prompt khác nhau được thiết kế riêng cho từng tác vụ như phân loại text, phân tích cảm xúc, tóm tắt text, sinh text hay hỏi đáp.
- Nếu prompt không cho kết quả mong đợi, nghĩa là LLM bên dưới chưa quen với tác vụ được yêu cầu và cần được dạy.
- Việc dạy bao gồm bổ sung ví dụ vào prompt, phân thành học one-shot, two-shot hay few-shot tùy số ví dụ đã cho.
- Khi tạo nhiều prompt khác nhau, bạn có thể nhận ra một cấu trúc prompt chung với các phần như persona, context, instruction, input, steps, examples, v.v.
- Bạn nên thích ứng cấu trúc prompt theo use case của mình bằng cách chọn các phần liên quan hoặc thêm phần tùy chỉnh. Bạn cũng có thể bỏ bớt vài tên phần tường minh.
- Trong khi người dùng thường tạo và chạy prompt trực tiếp qua giao diện chat LLM như ChatGPT, lập trình viên phần mềm thường tự động hóa việc sinh prompt bằng code, dùng thẳng LLM API hoặc LangChain.
- LangChain hỗ trợ prompt engineering bằng loạt lớp, từ PromptTemplate tới FewShotPromptTemplate nâng cao hơn.
- Trong phát triển ứng dụng LLM, việc thiết kế prompt tham số hóa — còn gọi là mẫu prompt (prompt template) — là điều cốt yếu.

</template>
</Parallel>
