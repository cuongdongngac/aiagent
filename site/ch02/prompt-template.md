---
title: "Prompt Templates and Types of Prompt"
description: "Mẫu prompt tham số hóa với hàm Python và PromptTemplate, các loại prompt theo tác vụ."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chạy prompt bằng code</span><span class=\"nav-en\">Running Prompts Programmatically</span></span>"
  link: "/ch02/chay-prompt-bang-code"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Suy luận chi tiết</span><span class=\"nav-en\">Reasoning in Detail</span></span>"
  link: "/ch02/suy-luan-chi-tiet"
---

# <span class="hh-en">Prompt Templates and Types of Prompt</span> <span class="hh-vi">Mẫu prompt và các loại prompt</span>

## <span class="hh-en">2.3 Prompt templates</span> <span class="hh-vi">2.3 Mẫu prompt</span>

<Parallel>
<template #en>

When building LLM applications, creating flexible prompt templates that incorporate user input through parameters is crucial. LangChain makes this easier with its `PromptTemplate` class, which lets you manage and reuse parametrized prompts without the need for custom functions. This not only streamlines the creation of dynamic prompts but also enhances the efficiency and adaptability of your LLM interactions, as I'll demonstrate shortly.

</template>
<template #vi>

Khi xây ứng dụng LLM, việc tạo mẫu prompt (prompt template) linh hoạt, đưa input người dùng vào qua tham số là điều cốt yếu. LangChain giúp việc này dễ hơn với lớp `PromptTemplate`, cho phép bạn quản lý và tái dùng các prompt tham số hóa mà không cần hàm tự viết. Điều này không chỉ gọn nhẹ hóa việc tạo prompt động mà còn tăng hiệu quả và khả năng thích ứng của các tương tác LLM — như tôi sẽ demo ngay sau đây.

</template>
</Parallel>

### <span class="hh-en">2.3.1 Implementing a prompt template with a Python function</span> <span class="hh-vi">2.3.1 Cài đặt mẫu prompt bằng hàm Python</span>

<Parallel>
<template #en>

To illustrate the concept of a template, let's create a text summarization template that requests the text, desired summary length, and preferred tone. You could implement this using a simple Python function:

```python
def generate_text_summary_prompt(text, num_words, tone):
    return f"You are an experienced copywriter. Write a {num_words} words summary of the following text in a {tone} tone:\n\n{text}"
```

Let's use the prompt template to generate a prompt and then execute it through LangChain's ChatOpenAI wrapper as usual:

```python
segovia_aqueduct_text = "The Aqueduct of Segovia (Spanish: Acueducto de Segovia) is a Roman aqueduct in Segovia, Spain. It was built around the first century AD and is one of the best-preserved ancient monuments on the Iberian Peninsula."

input_prompt = generate_text_summary_prompt(text=segovia_aqueduct_text, num_words=20, tone="formal")

response = llm.invoke(input_prompt)
print(response.content)
```

You should be output similar to:

```text
The Aqueduct of Segovia, built in the 1st century AD, is a well-preserved Roman aqueduct in Spain.
```

</template>
<template #vi>

Để minh họa khái niệm template, ta hãy tạo một mẫu tóm tắt text nhận vào text, độ dài bản tóm tắt mong muốn và giọng điệu ưa thích. Bạn có thể cài đặt bằng một hàm Python đơn giản:

```python
def generate_text_summary_prompt(text, num_words, tone):
    return f"You are an experienced copywriter. Write a {num_words} words summary of the following text in a {tone} tone:\n\n{text}"
```

Hãy dùng mẫu prompt này để sinh prompt rồi thực thi qua wrapper ChatOpenAI của LangChain như thường lệ:

```python
segovia_aqueduct_text = "The Aqueduct of Segovia (Spanish: Acueducto de Segovia) is a Roman aqueduct in Segovia, Spain. It was built around the first century AD and is one of the best-preserved ancient monuments on the Iberian Peninsula."

input_prompt = generate_text_summary_prompt(text=segovia_aqueduct_text, num_words=20, tone="formal")

response = llm.invoke(input_prompt)
print(response.content)
```

Bạn sẽ được output tương tự như:

```text
The Aqueduct of Segovia, built in the 1st century AD, is a well-preserved Roman aqueduct in Spain.
```

</template>
</Parallel>

### <span class="hh-en">2.3.2 Using LangChain's PromptTemplate</span> <span class="hh-vi">2.3.2 Dùng PromptTemplate của LangChain</span>

<Parallel>
<template #en>

With LangChain, you don't need to implement a prompt template function manually. Instead, you can use the convenient `PromptTemplate` class to handle parametrized templates, as I showed in chapter 1. Here's how you can use it:

```python
from langchain_core.prompts import PromptTemplate

prompt_template = PromptTemplate.from_template("You are an experienced copywriter. Write a {num_words} words summary of the following text in a {tone} tone:\n\n{text}")
```

To use the prompt template, create a prompt instance and format it with your parameters:

```python
prompt = prompt_template.format(text=segovia_aqueduct_text, num_words=20, tone="formal")
```

Then, invoke the ChatOpenAI client with the formatted prompt:

```python
response = llm.invoke(prompt)
print(response.content)
```

This will generate output similar to what's shown here (as you now understand, the exact output may differ from what's printed in the book, so I won't repeat this point on the next page):

```text
The Aqueduct of Segovia, a Roman marvel built in the 1st century AD, channels water across the Spanish city of Segovia.
```

Let's take a short break from coding with LangChain. I want to delve deeper into prompt engineering. In the upcoming pages, you'll see that a good prompt can have various elements, depending on your goal, task complexity, and desired accuracy. By learning from different prompt variations, you'll be able to handle both simple and complex prompts, adjusting their complexity to fit specific cases.

</template>
<template #vi>

Với LangChain, bạn không cần tự cài hàm mẫu prompt thủ công. Thay vào đó, bạn có thể dùng lớp `PromptTemplate` tiện lợi để xử lý các template tham số hóa, như tôi đã chỉ ở chương 1. Cách dùng như sau:

```python
from langchain_core.prompts import PromptTemplate

prompt_template = PromptTemplate.from_template("You are an experienced copywriter. Write a {num_words} words summary of the following text in a {tone} tone:\n\n{text}")
```

Để dùng mẫu prompt, hãy tạo một prompt instance và format nó với các tham số của bạn:

```python
prompt = prompt_template.format(text=segovia_aqueduct_text, num_words=20, tone="formal")
```

Rồi gọi ChatOpenAI client với prompt đã format:

```python
response = llm.invoke(prompt)
print(response.content)
```

Lệnh này sẽ sinh output tương tự như sau (như bạn đã hiểu, output thực tế có thể khác sách in, nên tôi sẽ không nhắc lại điểm này ở trang sau):

```text
The Aqueduct of Segovia, a Roman marvel built in the 1st century AD, channels water across the Spanish city of Segovia.
```

Ta hãy nghỉ code LangChain một lát. Tôi muốn đào sâu hơn vào prompt engineering. Trong các trang tới, bạn sẽ thấy một prompt tốt có thể gồm nhiều thành tố khác nhau, tùy mục tiêu, độ phức tạp tác vụ và độ chính xác mong muốn. Học qua các biến thể prompt khác nhau, bạn sẽ xử lý được cả prompt đơn giản lẫn phức tạp, điều chỉnh độ phức tạp cho vừa từng trường hợp.

</template>
</Parallel>

## <span class="hh-en">2.4 Types of prompt</span> <span class="hh-vi">2.4 Các loại prompt</span>

<Parallel>
<template #en>

Creating effective prompts is crucial for getting the best results in LangChain applications. Whether your app is focused on text classification, sentiment analysis, summarization, text generation, or question answering, each task requires a carefully designed prompt. In the following sections, we'll dive into how to craft prompts tailored to these specific tasks, ensuring your application functions as intended.

Although these prompting techniques are key to developing LangChain applications, we'll use ChatGPT for now to keep things simple and explain prompt engineering concepts more clearly. The patterns you learn here will directly apply to the LLM apps we build with LangChain in the upcoming chapters.

</template>
<template #vi>

Tạo prompt hiệu quả là điều cốt yếu để có kết quả tốt nhất trong ứng dụng LangChain. Dù app của bạn tập trung vào phân loại text, phân tích cảm xúc, tóm tắt, sinh text hay hỏi đáp, mỗi tác vụ đều cần một prompt thiết kế cẩn thận. Trong các mục sau, ta sẽ đào sâu cách soạn prompt vừa vặn từng tác vụ cụ thể, để ứng dụng của bạn chạy đúng như ý.

Dù các kỹ thuật prompting này là chìa khóa phát triển ứng dụng LangChain, trước mắt ta sẽ dùng ChatGPT cho đơn giản và để giải thích khái niệm prompt engineering rõ ràng hơn. Các mẫu bạn học ở đây sẽ áp dụng trực tiếp vào các app LLM ta xây bằng LangChain trong những chương tới.

</template>
</Parallel>

### <span class="hh-en">2.4.1 Text classification</span> <span class="hh-vi">2.4.1 Phân loại văn bản</span>

<Parallel>
<template #en>

In classification, the aim is to place an input text into one of several predefined categories, as demonstrated in the following prompt:

Instruction: Classify the following text into one of these categories: history, tech, gardening.

Text: Headphones provide immersive audio experiences for music lovers and gamers alike.

Output:

The text "Headphones provide immersive audio experiences for music lovers and gamers alike." should be classified as "tech" because it discusses technology-related products and their functionality.

The output is overly detailed. Let's revise the prompt and specify to only display the category.

Instruction: Classify the following text into one of these categories: history, tech, gardening.

Text: Headphones provide immersive audio experiences for music lovers and gamers alike.

Output: only the category

Output:

Tech

Now, categorize another sentence by applying the same prompt and only altering the text:

Instruction: Classify the following text into one of these categories: history, tech, gardening.

Text: Julius Caesar was a Roman general and statesman who played a pivotal role in the demise of the Roman Republic and the rise of the Roman Empire.

Output: only the category

Output:

History

In summary, in a standard text classification prompt, you find three components: an Instruction, the input Text, and an Output specification.

Now, let's delve into a slightly specialized text classification: sentiment analysis.

</template>
<template #vi>

Trong phân loại (classification), mục tiêu là xếp một text đầu vào vào một trong các nhóm định sẵn, như demo trong prompt sau:

Instruction (Chỉ dẫn): Classify the following text into one of these categories: history, tech, gardening. (Hãy phân loại text sau vào một trong các nhóm: history, tech, gardening.)

Text: Headphones provide immersive audio experiences for music lovers and gamers alike. (Tai nghe mang lại trải nghiệm âm thanh đắm chìm cho người yêu nhạc lẫn game thủ.)

Output (Đầu ra):

The text "Headphones provide immersive audio experiences for music lovers and gamers alike." should be classified as "tech" because it discusses technology-related products and their functionality. (Text trên nên xếp vào nhóm "tech" vì nó bàn về sản phẩm công nghệ và chức năng của chúng.)

Output này chi tiết quá. Hãy sửa prompt và yêu cầu chỉ hiển thị nhóm.

Instruction: Classify the following text into one of these categories: history, tech, gardening.

Text: Headphones provide immersive audio experiences for music lovers and gamers alike.

Output: only the category (chỉ in tên nhóm)

Output:

Tech

Giờ hãy phân loại thêm một câu nữa bằng cùng prompt, chỉ đổi text:

Instruction: Classify the following text into one of these categories: history, tech, gardening.

Text: Julius Caesar was a Roman general and statesman who played a pivotal role in the demise of the Roman Republic and the rise of the Roman Empire. (Julius Caesar là tướng và chính khách La Mã, đóng vai trò then chốt trong sự sụp đổ của Cộng hòa La Mã và sự trỗi dậy của Đế chế La Mã.)

Output: only the category

Output:

History

Tóm lại, trong một prompt phân loại text chuẩn, bạn thấy ba thành tố: Instruction (chỉ dẫn), Text đầu vào và đặc tả Output.

Giờ ta đào sâu một dạng phân loại text hơi chuyên biệt: phân tích cảm xúc (sentiment analysis).

</template>
</Parallel>

### <span class="hh-en">2.4.2 Sentiment analysis</span> <span class="hh-vi">2.4.2 Phân tích cảm xúc</span>

<Parallel>
<template #en>

Sentiment analysis is a specific type of text classification that aims to determine whether a given text is perceived as positive, neutral, or negative. Below are three sample prompts you can experiment with independently.

First prompt example:

Instruction: Classify the following text as positive, neutral or negative

Text: Apple have announced stellar quarterly results

Expected output:

Positive

Second prompt example:

Instruction: Classify the following text as positive, neutral or negative

Text: this is the worst movie I have watched this month

Expected output:

Negative

Third prompt example:

Instruction: Classify the following text as positive, neutral or negative

Text: The customer bought a green dress

Expected output:

Neutral

If you have a list of texts and wish to analyze their sentiments collectively, you can input them all into a single prompt:

Instruction: classify the sentiment of following stock reports as positive, neutral or negative

Stock 1: Apple: the launch of the new iPhone has been a success

Stock 2: Nvidia: sales are being propelled by consumer demand on LLMs

Stock 3: GX oil: demand of carbon based energy is dropping thanks to the increase of renewable energy

Output: output a table with the columns "stock name", "sentiment"

Expected output:

| Stock Name | Sentiment |
|---|---|
| Apple | positive |
| Nvidia | positive |
| GX oil | negative |

As you observe, in this scenario, the output is formatted in a table and can be readily processed programmatically.

Now, let's create a prompt for one of the most common LLM use cases: text summarization.

</template>
<template #vi>

Phân tích cảm xúc (sentiment analysis) là một dạng phân loại text chuyên biệt, nhằm xác định một text được cảm nhận là tích cực (positive), trung tính (neutral) hay tiêu cực (negative). Dưới đây là ba prompt mẫu bạn có thể thử độc lập.

Ví dụ prompt thứ nhất:

Instruction: Classify the following text as positive, neutral or negative (Hãy phân loại text sau là positive, neutral hay negative)

Text: Apple have announced stellar quarterly results (Apple vừa công bố kết quả quý xuất sắc)

Expected output (Output mong đợi):

Positive

Ví dụ prompt thứ hai:

Instruction: Classify the following text as positive, neutral or negative

Text: this is the worst movie I have watched this month (đây là phim dở nhất tôi xem tháng này)

Expected output:

Negative

Ví dụ prompt thứ ba:

Instruction: Classify the following text as positive, neutral or negative

Text: The customer bought a green dress (Khách hàng đã mua một chiếc váy xanh lá)

Expected output:

Neutral

Nếu bạn có một danh sách text và muốn phân tích cảm xúc gộp, bạn có thể đưa tất cả vào một prompt duy nhất:

Instruction: classify the sentiment of following stock reports as positive, neutral or negative (hãy phân loại cảm xúc các báo cáo chứng khoán sau là positive, neutral hay negative)

Stock 1: Apple: the launch of the new iPhone has been a success (Apple: đợt ra mắt iPhone mới đã thành công)

Stock 2: Nvidia: sales are being propelled by consumer demand on LLMs (Nvidia: doanh số được thúc đẩy bởi nhu cầu tiêu dùng về LLM)

Stock 3: GX oil: demand of carbon based energy is dropping thanks to the increase of renewable energy (GX oil: nhu cầu năng lượng carbon giảm nhờ năng lượng tái tạo tăng)

Output: output a table with the columns "stock name", "sentiment" (in bảng gồm các cột "stock name", "sentiment")

Expected output:

| Stock Name | Sentiment |
|---|---|
| Apple | positive |
| Nvidia | positive |
| GX oil | negative |

Như bạn thấy, trong kịch bản này output được định dạng thành bảng và có thể xử lý bằng code ngay.

Giờ ta hãy tạo prompt cho một trong những use case LLM phổ biến nhất: tóm tắt text (text summarization).

</template>
</Parallel>

### <span class="hh-en">2.4.3 Text summarization</span> <span class="hh-vi">2.4.3 Tóm tắt văn bản</span>

<Parallel>
<template #en>

Creating a text summarization prompt is simple: you only need to ask for a summary of an input text with your preferred length.

Instruction: write a 30 word summary for the following text

Text: Home PCs from the 1980s were iconic pioneers of personal computing. Computers like the Apple II, IBM PC, and Commodore 64 revolutionized how we lived and worked. They introduced us to word processing, gaming, and the possibilities of home computing. The graphical user interface, as seen in the Apple Macintosh, changed the way we interacted with machines. These PCs, though less powerful by today's standards, ignited a digital revolution, shaping the technology landscape we know today. They hold a special place in history, symbolizing the dawn of a new era in computing that laid the foundation for the modern digital age.

Output:

1980s home PCs like Apple II, IBM PC, Commodore 64 pioneered personal computing, introducing word processing, gaming, and GUIs. They shaped today's tech, symbolizing a digital era's dawn.

You can also ask the LLM to provide a summary for a text it's already familiar with:

Instruction: Write a one sentence summary of the Lord of the Rings

Output:

"The Lord of the Rings" follows the epic journey of a diverse group of characters as they seek to destroy a powerful ring and save Middle-earth from the dark lord Sauron.

</template>
<template #vi>

Tạo prompt tóm tắt text rất đơn giản: bạn chỉ cần yêu cầu tóm tắt một text đầu vào với độ dài ưa thích.

Instruction: write a 30 word summary for the following text (hãy viết bản tóm tắt 30 từ cho text sau)

Text: Home PCs from the 1980s were iconic pioneers of personal computing. Computers like the Apple II, IBM PC, and Commodore 64 revolutionized how we lived and worked. They introduced us to word processing, gaming, and the possibilities of home computing. The graphical user interface, as seen in the Apple Macintosh, changed the way we interacted with machines. These PCs, though less powerful by today's standards, ignited a digital revolution, shaping the technology landscape we know today. They hold a special place in history, symbolizing the dawn of a new era in computing that laid the foundation for the modern digital age.

Output:

1980s home PCs like Apple II, IBM PC, Commodore 64 pioneered personal computing, introducing word processing, gaming, and GUIs. They shaped today's tech, symbolizing a digital era's dawn. (PC gia đình thập niên 1980 như Apple II, IBM PC, Commodore 64 đã tiên phong máy tính cá nhân, mang đến xử lý văn bản, game và GUI. Chúng định hình công nghệ ngày nay, tượng trưng cho bình minh kỷ nguyên số.)

Bạn cũng có thể nhờ LLM tóm tắt một text mà nó đã quen thuộc:

Instruction: Write a one sentence summary of the Lord of the Rings (Hãy viết bản tóm tắt một câu cho Chúa tể những chiếc nhẫn)

Output:

"The Lord of the Rings" follows the epic journey of a diverse group of characters as they seek to destroy a powerful ring and save Middle-earth from the dark lord Sauron. ("Chúa tể những chiếc nhẫn" theo chân hành trình sử thi của một nhóm nhân vật đa dạng trên đường hủy chiếc nhẫn quyền năng và cứu Trung Địa khỏi chúa tể bóng tối Sauron.)

</template>
</Parallel>

### <span class="hh-en">2.4.4 Composing text</span> <span class="hh-vi">2.4.4 Soạn văn bản</span>

<Parallel>
<template #en>

LLMs are part of the AI category called "generative AI." While LLMs can handle audio and video, with text they generate new content, like a paragraph or sentence, based on a list of facts, for example:

Write a piece on the diver watches, mentioning the following facts:

- the Rolex Oyster Perpetual was among the first to be water resistant
- Omega produced the Seamaster in 1948 as the first purpose designed diver watch was the Seamaster
- the Seamaster set a world record of immersion of 62.5m in 1955.
- Rolex produced the first Submariner in 1953
- the Submariner became popular also because of the association with James Bond until 1995
- James Bond started to wear the Seamaster in 1995

Output:

Diver Watches: A Journey into Time's Abyss

Diver watches have a storied history, encapsulating the spirit of adventure and resilience against the unforgiving depths of the oceans. These timepieces not only serve as reliable companions for professional divers but have also become iconic symbols of style and innovation. Here, we delve into the fascinating world of diver watches, highlighting key milestones and legendary timepieces that have defined this genre.

The Rolex Oyster Perpetual, introduced in the early 20th century, played a pioneering role in the evolution of diver watches. Among its notable features was its remarkable water-resistant design, which set the stage for the development of truly waterproof timepieces. This innovation marked a crucial step in ensuring that watches could withstand the rigors of underwater exploration.

Omega, a respected Swiss watchmaker, made its mark on the diver watch scene in 1948 with the introduction of the Seamaster. This timepiece was a game-changer as it was purposefully designed for divers, combining style and functionality. It was a clear indication that dive watches were evolving beyond mere timekeeping instruments into specialized tools for underwater adventurers.

The Seamaster didn't stop at design; it also showcased its capabilities in the depths. In 1955, it set a remarkable world record for immersion, descending to an astonishing 62.5 meters underwater. This achievement solidified the Seamaster's reputation as a reliable and robust diver's companion.

Not to be outdone, Rolex joined the fray by producing the first Submariner in 1953. This iconic watch quickly became synonymous with underwater exploration and adventure. Its success was further boosted by its association with the fictional British spy, James Bond. The Submariner's appearance on the wrist of the suave secret agent added a layer of mystique and sophistication to this already legendary timepiece. It's a partnership that endured until 1995, firmly establishing the Submariner as a symbol of timeless style and rugged functionality.

However, the tides of popularity shifted in 1995 when James Bond, portrayed by Pierce Brosnan, made a bold move by strapping on an Omega Seamaster in "GoldenEye." This marked the beginning of a new era for the Seamaster, as it became the watch of choice for the world's most famous secret agent. The Seamaster seamlessly blended style, innovation, and precision, making it a perfect match for 007's daring missions.

In conclusion, diver watches have come a long way since their inception. The Rolex Oyster Perpetual and Omega Seamaster stand as pioneers, shaping the path for future innovations. These watches not only broke records but also captured the imaginations of generations. The Rolex Submariner and the Omega Seamaster, each with its unique charm, continue to be revered in the world of horology, leaving an indelible mark on the wrists of adventurers and style enthusiasts alike.

You may notice that ChatGPT has used the limited information to create a quite lengthy article. On the other hand, you might have expected a shorter piece and may not be a fan of the complex vocabulary or somewhat formal tone it used. In such a situation, try restructuring the prompt more systematically to get the generated text to match your preferred length, vocabulary, and tone:

Persona: you are a watch enthusiast, experienced in writing high quality articles for watch magazines for a general audience

Instruction: Write a piece on the diver watches

Facts to mention:

- the Rolex Oyster Perpetual was among the first to be water resistant
- Omega produced the Seamaster in 1948 as the first purpose designed diver watch was the Seamaster
- the Seamaster set a world record of immersion of 62.5m in 1955.
- Rolex produced the first Submariner in 1953
- the Submariner became popular also because of the association with James Bond until 1995
- James Bond started to wear the Seamaster in 1995

Tone: use a sober, knowledgeable but not too formal tone and use everyday vocabulary

Output: the length of the article should be 150 words at most

Output:

**Diver Watches: Timepieces of Exploration and Style**

Diver watches have long been cherished for their blend of functionality and aesthetics, a perfect companion for both the adventurous spirit and the style-conscious.

Rolex deserves recognition for pioneering water resistance with the Oyster Perpetual, setting the stage for a new era in watchmaking.

Omega, however, made a significant splash in 1948 with the Seamaster, the world's first purpose-designed diver watch. Its 1955 record dive of 62.5 meters underlines its prowess in the deep.

Rolex didn't lag behind, introducing the Submariner in 1953, a watch that became synonymous with exploration, partly due to its affiliation with James Bond on-screen.

Speaking of James Bond, it's worth noting that in 1995, the iconic secret agent started sporting the Omega Seamaster, a move that reinforced the Seamaster's reputation as a sophisticated yet rugged timepiece for those who dare to explore both land and sea. These diver watches are more than instruments; they're symbols of adventure and style.

By adding more details to the prompt, the article has been generated exactly as you wanted it.

</template>
<template #vi>

LLM thuộc nhóm AI gọi là "generative AI" (AI tạo sinh). LLM có thể xử lý âm thanh và video, còn với text chúng sinh nội dung mới — như đoạn văn hay câu — dựa trên một danh sách sự kiện, ví dụ:

Write a piece on the diver watches, mentioning the following facts: (Hãy viết một bài về đồng hồ lặn, nhắc tới các sự kiện sau:)

- the Rolex Oyster Perpetual was among the first to be water resistant (Rolex Oyster Perpetual thuộc nhóm đầu tiên chống nước)
- Omega produced the Seamaster in 1948 as the first purpose designed diver watch was the Seamaster (Omega ra mắt Seamaster năm 1948, chiếc đồng hồ lặn thiết kế chuyên dụng đầu tiên)
- the Seamaster set a world record of immersion of 62.5m in 1955. (Seamaster lập kỷ lục lặn sâu 62,5m năm 1955.)
- Rolex produced the first Submariner in 1953 (Rolex ra mắt chiếc Submariner đầu tiên năm 1953)
- the Submariner became popular also because of the association with James Bond until 1995 (Submariner nổi tiếng một phần nhờ gắn với James Bond tới năm 1995)
- James Bond started to wear the Seamaster in 1995 (James Bond bắt đầu đeo Seamaster năm 1995)

Output:

Diver Watches: A Journey into Time's Abyss (Đồng hồ lặn: Hành trình vào vực thẳm thời gian)

Diver watches have a storied history, encapsulating the spirit of adventure and resilience against the unforgiving depths of the oceans. These timepieces not only serve as reliable companions for professional divers but have also become iconic symbols of style and innovation. Here, we delve into the fascinating world of diver watches, highlighting key milestones and legendary timepieces that have defined this genre.

The Rolex Oyster Perpetual, introduced in the early 20th century, played a pioneering role in the evolution of diver watches. Among its notable features was its remarkable water-resistant design, which set the stage for the development of truly waterproof timepieces. This innovation marked a crucial step in ensuring that watches could withstand the rigors of underwater exploration.

Omega, a respected Swiss watchmaker, made its mark on the diver watch scene in 1948 with the introduction of the Seamaster. This timepiece was a game-changer as it was purposefully designed for divers, combining style and functionality. It was a clear indication that dive watches were evolving beyond mere timekeeping instruments into specialized tools for underwater adventurers.

The Seamaster didn't stop at design; it also showcased its capabilities in the depths. In 1955, it set a remarkable world record for immersion, descending to an astonishing 62.5 meters underwater. This achievement solidified the Seamaster's reputation as a reliable and robust diver's companion.

Not to be outdone, Rolex joined the fray by producing the first Submariner in 1953. This iconic watch quickly became synonymous with underwater exploration and adventure. Its success was further boosted by its association with the fictional British spy, James Bond. The Submariner's appearance on the wrist of the suave secret agent added a layer of mystique and sophistication to this already legendary timepiece. It's a partnership that endured until 1995, firmly establishing the Submariner as a symbol of timeless style and rugged functionality.

However, the tides of popularity shifted in 1995 when James Bond, portrayed by Pierce Brosnan, made a bold move by strapping on an Omega Seamaster in "GoldenEye." This marked the beginning of a new era for the Seamaster, as it became the watch of choice for the world's most famous secret agent. The Seamaster seamlessly blended style, innovation, and precision, making it a perfect match for 007's daring missions.

In conclusion, diver watches have come a long way since their inception. The Rolex Oyster Perpetual and Omega Seamaster stand as pioneers, shaping the path for future innovations. These watches not only broke records but also captured the imaginations of generations. The Rolex Submariner and the Omega Seamaster, each with its unique charm, continue to be revered in the world of horology, leaving an indelible mark on the wrists of adventurers and style enthusiasts alike.

(Bản dịch tóm tắt: Đồng hồ lặn có lịch sử hào hùng gắn với tinh thần phiêu lưu. Rolex Oyster Perpetual tiên phong chống nước; Omega Seamaster 1948 là đồng hồ lặn chuyên dụng đầu tiên và lập kỷ lục lặn 62,5m năm 1955; Rolex Submariner 1953 gắn liền với James Bond tới 1995, trước khi 007 chuyển sang Seamaster trong phim "GoldenEye".)

You may notice that ChatGPT has used the limited information to create a quite lengthy article. (Bạn có thể nhận ra ChatGPT đã dùng thông tin ít ỏi để tạo một bài khá dài.) On the other hand, you might have expected a shorter piece and may not be a fan of the complex vocabulary or somewhat formal tone it used. (Ngược lại, có thể bạn mong một bài ngắn hơn và không chuộng vốn từ phức tạp hay giọng hơi trang trọng của nó.) In such a situation, try restructuring the prompt more systematically to get the generated text to match your preferred length, vocabulary, and tone: (Trong trường hợp đó, hãy cấu trúc lại prompt có hệ thống hơn để text sinh ra khớp độ dài, vốn từ và giọng điệu bạn muốn:)

Persona: you are a watch enthusiast, experienced in writing high quality articles for watch magazines for a general audience (Persona: bạn là người mê đồng hồ, giàu kinh nghiệm viết bài chất lượng cao cho tạp chí đồng hồ dành cho độc giả phổ thông)

Instruction: Write a piece on the diver watches (Instruction: Hãy viết một bài về đồng hồ lặn)

Facts to mention: (Các sự kiện cần nhắc:)

- the Rolex Oyster Perpetual was among the first to be water resistant
- Omega produced the Seamaster in 1948 as the first purpose designed diver watch was the Seamaster
- the Seamaster set a world record of immersion of 62.5m in 1955.
- Rolex produced the first Submariner in 1953
- the Submariner became popular also because of the association with James Bond until 1995
- James Bond started to wear the Seamaster in 1995

Tone: use a sober, knowledgeable but not too formal tone and use everyday vocabulary (Tone: dùng giọng điềm đạm, am hiểu nhưng không quá trang trọng và dùng từ vựng đời thường)

Output: the length of the article should be 150 words at most (Output: bài dài tối đa 150 từ)

Output:

**Diver Watches: Timepieces of Exploration and Style** (**Đồng hồ lặn: Cỗ máy thời gian của khám phá và phong cách**)

Diver watches have long been cherished for their blend of functionality and aesthetics, a perfect companion for both the adventurous spirit and the style-conscious. (Đồng hồ lặn từ lâu được yêu mến nhờ hòa quyện công năng và thẩm mỹ — người bạn đồng hành hoàn hảo cho cả tâm hồn phiêu lưu lẫn người chuộng phong cách.)

Rolex deserves recognition for pioneering water resistance with the Oyster Perpetual, setting the stage for a new era in watchmaking. (Rolex xứng đáng được ghi nhận đã tiên phong chống nước với Oyster Perpetual, mở đường cho kỷ nguyên mới của ngành chế tác đồng hồ.)

Omega, however, made a significant splash in 1948 with the Seamaster, the world's first purpose-designed diver watch. Its 1955 record dive of 62.5 meters underlines its prowess in the deep. (Tuy vậy Omega đã tạo tiếng vang lớn năm 1948 với Seamaster, chiếc đồng hồ lặn chuyên dụng đầu tiên của thế giới. Cú lặn kỷ lục 62,5 mét năm 1955 càng khẳng định bản lĩnh của nó dưới biển sâu.)

Rolex didn't lag behind, introducing the Submariner in 1953, a watch that became synonymous with exploration, partly due to its affiliation with James Bond on-screen. (Rolex cũng không kém cạnh khi giới thiệu Submariner năm 1953 — chiếc đồng hồ đồng nghĩa với khám phá, một phần nhờ gắn với James Bond trên màn ảnh.)

Speaking of James Bond, it's worth noting that in 1995, the iconic secret agent started sporting the Omega Seamaster, a move that reinforced the Seamaster's reputation as a sophisticated yet rugged timepiece for those who dare to explore both land and sea. These diver watches are more than instruments; they're symbols of adventure and style. (Nhắc tới James Bond, đáng chú ý là năm 1995 điệp viên huyền thoại bắt đầu đeo Omega Seamaster — bước đi càng củng cố danh tiếng của Seamaster như cỗ máy vừa tinh tế vừa bền bỉ cho những ai dám khám phá cả đất liền lẫn biển khơi. Những chiếc đồng hồ lặn này hơn cả dụng cụ; chúng là biểu tượng của phiêu lưu và phong cách.)

By adding more details to the prompt, the article has been generated exactly as you wanted it. (Bằng cách thêm chi tiết vào prompt, bài viết đã được sinh ra đúng như ý bạn.)

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

Creating a well-structured prompt with defined sections (Persona, Instruction, Facts, Tone, Output Format) helps the LLM understand your requirements better and generate the expected text.

</template>
<template #vi>

Tạo prompt cấu trúc tốt với các phần rõ ràng (Persona, Instruction, Facts, Tone, Output Format) giúp LLM hiểu yêu cầu của bạn hơn và sinh đúng text mong đợi.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">2.4.5 Question answering</span> <span class="hh-vi">2.4.5 Hỏi đáp</span>

<Parallel>
<template #en>

The ability of LLMs to "understand" text makes them suitable not only for summarizing but also for retrieving specific information, known as the "Question answering" use case.

Now, let's go back to the same text we used in the summarization example and ask focused questions about its content.

Instruction: read the following text, and tell me which home computers were popular in the 80s.

Text: Home PCs from the 1980s were iconic pioneers of personal computing. Computers like the Apple II, IBM PC, and Commodore 64 revolutionized how we lived and worked. They introduced us to word processing, gaming, and the possibilities of home computing. The graphical user interface, as seen in the Apple Macintosh, changed the way we interacted with machines. These PCs, though less powerful by today's standards, ignited a digital revolution, shaping the technology landscape we know today. They hold a special place in history, symbolizing the dawn of a new era in computing that laid the foundation for the modern digital age.

Output: just output the names of the computers in a list

Output:

The popular home computers in the 1980s were:

1. Apple II
2. IBM PC
3. Commodore 64
4. Apple Macintosh

Question answering is such a common use case most LLMs understand Q and A as shorthand for Question and Answer. For example:

Text: Java is a popular programming language that compiles code into bytecode, which is executed by the Java Virtual Machine (JVM) for platform-independent application development.

Q: Where is Java code executed?

A:

Output:

Java code is executed by the Java Virtual Machine (JVM).

LLMs are skilled not just at finding requested information in a text but also at making logical deductions. This will become apparent in the next section.

</template>
<template #vi>

Khả năng "hiểu" text của LLM khiến chúng phù hợp không chỉ để tóm tắt mà còn để moi thông tin cụ thể — gọi là use case "Question answering" (Hỏi đáp).

Giờ ta quay lại đúng text đã dùng trong ví dụ tóm tắt và hỏi những câu tập trung vào nội dung của nó.

Instruction: read the following text, and tell me which home computers were popular in the 80s. (Hãy đọc text sau và cho biết máy tính gia đình nào phổ biến trong thập niên 80.)

Text: Home PCs from the 1980s were iconic pioneers of personal computing. Computers like the Apple II, IBM PC, and Commodore 64 revolutionized how we lived and worked. They introduced us to word processing, gaming, and the possibilities of home computing. The graphical user interface, as seen in the Apple Macintosh, changed the way we interacted with machines. These PCs, though less powerful by today's standards, ignited a digital revolution, shaping the technology landscape we know today. They hold a special place in history, symbolizing the dawn of a new era in computing that laid the foundation for the modern digital age.

Output: just output the names of the computers in a list (chỉ in tên các máy tính thành danh sách)

Output:

The popular home computers in the 1980s were: (Các máy tính gia đình phổ biến trong thập niên 1980 là:)

1. Apple II
2. IBM PC
3. Commodore 64
4. Apple Macintosh

Hỏi đáp là use case phổ biến tới mức hầu hết LLM đều hiểu Q và A là viết tắt của Question và Answer. Ví dụ:

Text: Java is a popular programming language that compiles code into bytecode, which is executed by the Java Virtual Machine (JVM) for platform-independent application development. (Java là ngôn ngữ lập trình phổ biến, biên dịch code thành bytecode để máy ảo Java (JVM) thực thi, giúp phát triển ứng dụng độc lập nền tảng.)

Q: Where is Java code executed? (Code Java được thực thi ở đâu?)

A:

Output:

Java code is executed by the Java Virtual Machine (JVM). (Code Java được thực thi bởi máy ảo Java (JVM).)

LLM không chỉ giỏi tìm thông tin được yêu cầu trong text mà còn giỏi suy luận logic. Điều này sẽ rõ hơn ở mục tiếp theo.

</template>
</Parallel>

### <span class="hh-en">2.4.6 Reasoning</span> <span class="hh-vi">2.4.6 Suy luận</span>

<Parallel>
<template #en>

While reasoning is a powerful capability, it's an area where LLMs aren't exceptional yet. Therefore, you might need more advanced prompt engineering techniques to get the results you want.

Here's a simple example involving mathematical reasoning:

Instruction: Add the square numbers in this sequence: 19, 13, 1, 17, 4, 64, 900

Output:

The square numbers in the sequence 19, 13, 1, 17, 4, 64, and 900 are 1, 4, 64, and 900. To find their sum:

1 + 4 + 64 + 900 = 969

So, the sum of the square numbers in this sequence is 969.

ChatGPT identified the square numbers, picked them out, and then figured out their total. The next example is more challenging, involving palindromes—numbers that read the same forward and backward, such as 1661 or 27872:

Instruction:

Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

I got this output:

The palindromes in the sequence 13, 1331, 121, 73, 99, 56, 232, and 7 are 1331, 121, 232, and 7. To find their sum:

1331 + 121 + 232 + 7 = 1691

So, the sum of the palindromes in this sequence is 1691.

This is incorrect! A palindrome is a number that reads the same forward and backward. Therefore, 99 should have been considered a palindrome, but it wasn't.

I'll be frank with you: the output above is what I encountered in the early stages of writing this book. However, you should now see a different and, more importantly, accurate output. It's still valuable to explain how I corrected ChatGPT's mistake before OpenAI addressed this in a later version of the model.

So, how did I fix it? Since the LLM didn't fully grasp the concept of a palindrome, I "taught" ChatGPT to correctly identify all relevant cases, as I'll explain in the next section. Before moving on, take a moment to review the types of prompts you've learned. I've summarized them in Table 2.1 below for your reference.

**Table 2.1 Prompt types and examples**

</template>
<template #vi>

Dù suy luận (reasoning) là năng lực mạnh, đây vẫn là mảng mà LLM chưa xuất sắc. Vì vậy bạn có thể cần kỹ thuật prompt engineering nâng cao hơn để có kết quả muốn.

Dưới đây là ví dụ đơn giản về suy luận toán học:

Instruction: Add the square numbers in this sequence: 19, 13, 1, 17, 4, 64, 900 (Hãy cộng các số chính phương trong dãy: 19, 13, 1, 17, 4, 64, 900)

Output:

The square numbers in the sequence 19, 13, 1, 17, 4, 64, and 900 are 1, 4, 64, and 900. To find their sum: (Các số chính phương trong dãy là 1, 4, 64 và 900. Để tính tổng:)

1 + 4 + 64 + 900 = 969

So, the sum of the square numbers in this sequence is 969. (Vậy tổng các số chính phương trong dãy là 969.)

ChatGPT đã nhận ra các số chính phương, nhặt chúng ra rồi tính tổng. Ví dụ tiếp theo khó hơn, dính tới số đối xứng (palindrome) — số đọc xuôi ngược đều giống nhau, như 1661 hay 27872:

Instruction:

Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7 (Hãy cộng các số đối xứng trong dãy: 13, 1331, 121, 73, 99, 56, 232, 7)

I got this output: (Tôi được output này:)

The palindromes in the sequence 13, 1331, 121, 73, 99, 56, 232, and 7 are 1331, 121, 232, and 7. To find their sum:

1331 + 121 + 232 + 7 = 1691

So, the sum of the palindromes in this sequence is 1691.

Thế này là sai! Số đối xứng là số đọc xuôi ngược đều giống nhau. Do đó 99 phải được tính là số đối xứng, nhưng nó đã bị bỏ sót.

Tôi nói thẳng với bạn: output trên là thứ tôi gặp ở giai đoạn đầu viết sách. Tuy vậy giờ bạn sẽ thấy output khác và quan trọng hơn là chính xác. Việc giải thích cách tôi sửa lỗi của ChatGPT trước khi OpenAI khắc phục trong phiên bản mô hình sau vẫn rất đáng giá.

Vậy tôi đã sửa ra sao? Vì LLM chưa nắm trọn khái niệm số đối xứng, tôi đã "dạy" ChatGPT nhận đúng mọi trường hợp liên quan — như tôi sẽ giải thích ở mục tiếp theo. Trước khi đi tiếp, hãy dành chút thời gian ôn lại các loại prompt bạn đã học. Tôi đã tóm tắt chúng trong Bảng 2.1 dưới đây để bạn tiện tra cứu.

**Bảng 2.1 Các loại prompt và ví dụ**

</template>
</Parallel>

<Parallel>
<template #en>

| Prompt type | Prompt example |
|---|---|
| Text classification | Classify the following text into one of these categories: history, tech, gardening. |
| Sentiment analysis | Classify the following text as positive, neutral or negative |
| Text summarization | Write a 30 word summary for the following text |
| Composing Text | Write a piece on the diver watches, mentioning the following facts: - the Rolex Oyster Perpetual was among the first to be water resistant - Omega produced the Seamaster in 1948 as the first purpose designed diver watch was the Seamaster … |
| Question answering | Read the following text, and tell me which home computers were popular in the 80s. |
| Reasoning | Add the square numbers in this sequence: 19, 13, 1, 17, 4, 64, 900 |

</template>
<template #vi>

| Loại prompt | Ví dụ prompt |
|---|---|
| Phân loại text (Text classification) | Classify the following text into one of these categories: history, tech, gardening. (Hãy phân loại text sau vào một trong các nhóm: history, tech, gardening.) |
| Phân tích cảm xúc (Sentiment analysis) | Classify the following text as positive, neutral or negative (Hãy phân loại text sau là positive, neutral hay negative) |
| Tóm tắt text (Text summarization) | Write a 30 word summary for the following text (Hãy viết bản tóm tắt 30 từ cho text sau) |
| Sáng tác text (Composing Text) | Write a piece on the diver watches, mentioning the following facts: … (Hãy viết một bài về đồng hồ lặn, nhắc tới các sự kiện sau: …) |
| Hỏi đáp (Question answering) | Read the following text, and tell me which home computers were popular in the 80s. (Hãy đọc text sau và cho biết máy tính gia đình nào phổ biến trong thập niên 80.) |
| Suy luận (Reasoning) | Add the square numbers in this sequence: 19, 13, 1, 17, 4, 64, 900 (Hãy cộng các số chính phương trong dãy: 19, 13, 1, 17, 4, 64, 900) |

</template>
</Parallel>
