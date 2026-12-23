---
title: "Reasoning in Detail"
description: "Học trong ngữ cảnh: one-shot, few-shot, chain of thought và cài đặt bằng LangChain."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Prompt template</span><span class=\"nav-en\">Prompt Templates</span></span>"
  link: "/ch02/prompt-template"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cấu trúc prompt</span><span class=\"nav-en\">Prompt Structure</span></span>"
  link: "/ch02/cau-truc-prompt"
---

# <span class="hh-en">Reasoning in Detail</span> <span class="hh-vi">Suy luận chi tiết</span>

## <span class="hh-en">2.5 Reasoning in detail</span> <span class="hh-vi">2.5 Suy luận chi tiết</span>

<Parallel>
<template #en>

When developing LLM applications, particularly those requiring complex reasoning, it's important to understand the limitations of different prompt techniques. For instance, "zero-shot learning" is a method where you provide no examples, expecting the LLM to grasp and perform the task based purely on the instructions given. While this approach can work well in some scenarios, it doesn't always yield accurate results for more intricate tasks, such as teaching an LLM to identify palindromes. In the following sections, I'll demonstrate how to go beyond zero-shot learning to refine LLM prompts for more reliable performance in reasoning tasks.

</template>
<template #vi>

Khi phát triển ứng dụng LLM, nhất là những ứng dụng đòi hỏi suy luận phức tạp, điều quan trọng là hiểu giới hạn của từng kỹ thuật prompt. Ví dụ, "zero-shot learning" (học zero-shot) là phương pháp bạn không cho ví dụ nào, kỳ vọng LLM tự nắm và làm tác vụ thuần dựa trên chỉ dẫn. Cách này hiệu quả trong một số kịch bản, nhưng không phải lúc nào cũng cho kết quả chính xác với tác vụ lắt léo hơn — như dạy LLM nhận biết số đối xứng. Trong các mục sau, tôi sẽ demo cách vượt ra ngoài zero-shot để mài prompt cho hiệu năng suy luận đáng tin hơn.

</template>
</Parallel>

### <span class="hh-en">2.5.1 One-shot learning</span> <span class="hh-vi">2.5.1 Học one-shot</span>

<Parallel>
<template #en>

When you provide just one example in the prompt, it's called "one-shot learning." Here's how I attempted to address the palindrome problem by giving a single example:

Instruction: Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

Example: 33 is a palindrome

I got this output:

I apologize for the previous oversight. Let's correctly identify and sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, and 7.

The palindromes in the sequence are 1331, 121, 232, and 7. To find their sum:

1331 + 121 + 232 + 7 = 1691

So, the sum of the palindromes in this sequence is indeed 1691.

Unfortunately, even after using one-shot learning, the issue persisted. So, I made adjustments to the prompt and included two examples.

</template>
<template #vi>

Khi bạn chỉ cho một ví dụ trong prompt, đó gọi là "one-shot learning" (học one-shot). Dưới đây là cách tôi thử xử lý bài toán số đối xứng bằng một ví dụ duy nhất:

Instruction: Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7 (Hãy cộng các số đối xứng trong dãy: 13, 1331, 121, 73, 99, 56, 232, 7)

Example: 33 is a palindrome (Ví dụ: 33 là số đối xứng)

I got this output: (Tôi được output này:)

I apologize for the previous oversight. Let's correctly identify and sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, and 7. (Tôi xin lỗi vì thiếu sót trước đó. Hãy nhận đúng và cộng các số đối xứng trong dãy: 13, 1331, 121, 73, 99, 56, 232 và 7.)

The palindromes in the sequence are 1331, 121, 232, and 7. To find their sum: (Các số đối xứng trong dãy là 1331, 121, 232 và 7. Để tính tổng:)

1331 + 121 + 232 + 7 = 1691

So, the sum of the palindromes in this sequence is indeed 1691. (Vậy tổng các số đối xứng trong dãy đúng là 1691.)

Tiếc là dù đã dùng one-shot learning, vấn đề vẫn còn. Vì vậy tôi đã chỉnh prompt và đưa vào hai ví dụ.

</template>
</Parallel>

### <span class="hh-en">2.5.2 Two-shot learning</span> <span class="hh-vi">2.5.2 Học two-shot</span>

<Parallel>
<template #en>

Here is the amended prompt I used:

Instruction: Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

Examples:

33 is a palindrome

44 is a palindrome

This is the output I got:

Certainly, let's identify and sum the palindromes in the sequence: 13, 1331, 121, 73, 99, 56, 232, and 7.

The palindromes in this sequence are 1331, 121, 232, and 7. To find their sum:

1331 + 121 + 232 + 7 = 1691

So, the sum of the palindromes in this sequence is 1691.

Still incorrect: 99 got overlooked once again.

Following another unsuccessful attempt, I explored different approaches and found a standard solution. It suggested breaking down the problem into "steps" and providing clear instructions for each step. This is similar to guiding a colleague who may be struggling with a specific step in a procedure.

</template>
<template #vi>

Dưới đây là prompt đã chỉnh mà tôi dùng:

Instruction: Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

Examples: (Các ví dụ:)

33 is a palindrome (33 là số đối xứng)

44 is a palindrome (44 là số đối xứng)

This is the output I got: (Đây là output tôi nhận được:)

Certainly, let's identify and sum the palindromes in the sequence: 13, 1331, 121, 73, 99, 56, 232, and 7. (Chắc chắn rồi, hãy nhận biết và cộng các số đối xứng trong dãy: 13, 1331, 121, 73, 99, 56, 232 và 7.)

The palindromes in this sequence are 1331, 121, 232, and 7. To find their sum:

1331 + 121 + 232 + 7 = 1691

So, the sum of the palindromes in this sequence is 1691.

Vẫn sai: 99 lại bị bỏ sót lần nữa.

Sau thêm một lần thất bại, tôi đã thử các hướng khác và tìm ra một giải pháp chuẩn. Nó gợi ý tách bài toán thành các "step" (bước) và đưa chỉ dẫn rõ cho từng bước. Việc này giống như dẫn dắt một đồng nghiệp đang lúng túng ở một bước cụ thể trong quy trình.

</template>
</Parallel>

### <span class="hh-en">2.5.3 Providing steps</span> <span class="hh-vi">2.5.3 Cung cấp các bước</span>

<Parallel>
<template #en>

This is the amended prompt I entered:

Instruction: Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

Examples:

33 is a palindrome

44 is a palindrome

Steps: 1) identify the palindromes; 2) add them up

I got this output:

Certainly, let's follow your instructions step by step:

Step 1: Identify the palindromes in the sequence.

Palindromes in the sequence:

- 1331
- 121
- 99
- 232
- 7

Step 2: Add them up.

1331 + 121 + 99 + 232 + 7 = 1790

So, the sum of the palindromes in this sequence is 1790.

Finally, I nailed it!

Interestingly, it appears that ChatGPT has undergone a similar training process (on a much larger scale, of course) to fix this issue. It's likely that other users encountered the same problem.

If you enter the original prompt:

Instruction:

Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

You'll now see the output below.

Let's identify the palindromes in the given sequence:

1331 is a palindrome

121 is a palindrome

99 is a palindrome

232 is a palindrome

7 is a palindrome

Now, let's add these palindromes together:

1331 + 121 + 99 + 232 + 7 = 1790

Therefore, the sum of the palindromes in the sequence is 1790.

It appears ChatGPT is addressing the problem step by step, much like how I resolved the issue.

I found it interesting to share an example that's no longer relevant. This is something you might experience while working with LLMs: you could invest time in teaching the LLM certain tasks using advanced prompt engineering techniques, only to find that a newer model version can handle the task without any additional training. For instance, OpenAI's o1 model performed reasoning tasks with minimal prompts, which previously required more complex prompts like the few-shot techniques you're about to learn.

</template>
<template #vi>

Đây là prompt đã chỉnh mà tôi nhập:

Instruction: Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

Examples:

33 is a palindrome

44 is a palindrome

Steps: 1) identify the palindromes; 2) add them up (Các bước: 1) nhận biết các số đối xứng; 2) cộng chúng lại)

I got this output:

Certainly, let's follow your instructions step by step: (Chắc chắn rồi, hãy làm theo chỉ dẫn của bạn từng bước:)

Step 1: Identify the palindromes in the sequence. (Bước 1: Nhận biết các số đối xứng trong dãy.)

Palindromes in the sequence: (Các số đối xứng trong dãy:)

- 1331
- 121
- 99
- 232
- 7

Step 2: Add them up. (Bước 2: Cộng chúng lại.)

1331 + 121 + 99 + 232 + 7 = 1790

So, the sum of the palindromes in this sequence is 1790. (Vậy tổng các số đối xứng trong dãy là 1790.)

Cuối cùng tôi đã làm được!

Thú vị là dường như ChatGPT cũng đã trải qua quá trình huấn luyện tương tự (ở quy mô lớn hơn nhiều, tất nhiên) để sửa lỗi này. Có lẽ nhiều người dùng khác cũng gặp cùng vấn đề.

Nếu bạn nhập prompt gốc:

Instruction:

Sum the palindromes in this sequence: 13, 1331, 121, 73, 99, 56, 232, 7

Giờ bạn sẽ thấy output dưới đây.

Let's identify the palindromes in the given sequence: (Hãy nhận biết các số đối xứng trong dãy đã cho:)

1331 is a palindrome (1331 là số đối xứng)

121 is a palindrome (121 là số đối xứng)

99 is a palindrome (99 là số đối xứng)

232 is a palindrome (232 là số đối xứng)

7 is a palindrome (7 là số đối xứng)

Now, let's add these palindromes together: (Giờ hãy cộng các số đối xứng này lại:)

1331 + 121 + 99 + 232 + 7 = 1790

Therefore, the sum of the palindromes in the sequence is 1790. (Do đó tổng các số đối xứng trong dãy là 1790.)

Dường như ChatGPT đang xử lý bài toán từng bước, rất giống cách tôi đã giải quyết.

Tôi thấy thú vị khi chia sẻ một ví dụ giờ đã không còn đúng nữa. Đây là điều bạn có thể gặp khi làm việc với LLM: bạn đầu tư thời gian dạy LLM vài tác vụ bằng kỹ thuật prompt engineering nâng cao, để rồi thấy phiên bản mô hình mới hơn xử lý được tác vụ mà chẳng cần huấn luyện thêm. Ví dụ, mô hình o1 của OpenAI làm các tác vụ suy luận với prompt tối thiểu — những tác vụ trước đây cần prompt phức tạp hơn như kỹ thuật few-shot mà bạn sắp học.

</template>
</Parallel>

### <span class="hh-en">2.5.4 Few-shot learning</span> <span class="hh-vi">2.5.4 Học few-shot</span>

<Parallel>
<template #en>

In some cases, providing only two examples may not be enough to teach the LLM a new concept. In such instances, you need to provide several examples, known as "few-shot learning." To demonstrate this, let me create a game where a number can be classified as Abra, Kadabra, or Abra Kadabra. Let's see what happens when no information about the classification rules is provided.

Classify the following numbers as Abra, Kadabra or Abra Kadabra:

3, 5, 8, 2, 7, 12, 13

Output:

The classification of numbers into "Abra," "Kadabra," or "Abra Kadabra" doesn't follow a conventional mathematical pattern. These are just words, not related to numbers. Therefore, it's not possible to classify the numbers you provided as "Abra," "Kadabra," or "Abra Kadabra" based on any mathematical or logical criteria.

ChatGPT hasn't experienced any hallucinations but rightfully pointed out that you haven't clarified the classification rules.

I'll show you a prompt that, instead of directly explaining the rules, offers an interpretation based on a specific list of numbers, different from the ones I originally asked to be addressed:

Classify the following numbers as Abra, Kadabra or Abra Kadabra:

3, 4, 5, 7, 8, 10, 11, 13, 35

Examples:

6 // not divisible by 5, not divisible by 7 // None

15 // divisible by 5, not divisible by 7 // Abra

12 // not divisible by 5, not divisible by 7 // None

21 // not divisible by 5, divisible by 7 // Kadabra

70 // divisible by 5, divisible by 7 // Abra Kadabra

Observe the format I've employed for every example: I've delineated each field with a double forward slash (//), although I haven't explicitly outlined the meaning of each field. Trusting the LLM to decipher it.

Here is the output:

Let's classify the numbers as Abra, Kadabra, or Abra Kadabra based on whether they are divisible by 5 and/or 7:

3: Not divisible by 5, not divisible by 7 - None

4: Not divisible by 5, not divisible by 7 - None

5: Divisible by 5, not divisible by 7 - Abra

7: Not divisible by 5, divisible by 7 - Kadabra

8: Not divisible by 5, not divisible by 7 - None

10: Divisible by 5, not divisible by 7 - Abra

11: Not divisible by 5, not divisible by 7 - None

13: Not divisible by 5, not divisible by 7 - None

35: Divisible by 5, divisible by 7 - Abra Kadabra

So, here's the classification:

Abra: 5, 10, 35

Kadabra: 7

Abra Kadabra: 35

None: 3, 4, 8, 11, 13

ChatGPT not only provided accurate results but also explained the reasoning behind them. It successfully deduced the general rules from the given examples and articulated them well. Quite impressive, isn't it?

</template>
<template #vi>

Trong vài trường hợp, chỉ cho hai ví dụ có thể không đủ để dạy LLM một khái niệm mới. Khi đó bạn cần cho nhiều ví dụ — gọi là "few-shot learning" (học few-shot). Để demo, tôi sẽ tạo một trò chơi trong đó một số được phân loại thành Abra, Kadabra hay Abra Kadabra. Hãy xem chuyện gì xảy ra khi không cho biết gì về luật phân loại.

Classify the following numbers as Abra, Kadabra or Abra Kadabra: (Hãy phân loại các số sau thành Abra, Kadabra hay Abra Kadabra:)

3, 5, 8, 2, 7, 12, 13

Output:

The classification of numbers into "Abra," "Kadabra," or "Abra Kadabra" doesn't follow a conventional mathematical pattern. These are just words, not related to numbers. Therefore, it's not possible to classify the numbers you provided as "Abra," "Kadabra," or "Abra Kadabra" based on any mathematical or logical criteria. (Việc phân loại số thành "Abra," "Kadabra" hay "Abra Kadabra" không theo quy luật toán học thông thường nào. Đây chỉ là từ ngữ, không liên quan tới số. Do đó không thể phân loại các số bạn đưa theo bất kỳ tiêu chí toán học hay logic nào.)

ChatGPT không hề ảo giác mà đã chỉ đúng rằng bạn chưa làm rõ luật phân loại.

Tôi sẽ cho bạn xem một prompt mà thay vì giải thích thẳng luật, lại đưa cách diễn giải dựa trên một danh sách số cụ thể, khác với những số tôi hỏi ban đầu:

Classify the following numbers as Abra, Kadabra or Abra Kadabra:

3, 4, 5, 7, 8, 10, 11, 13, 35

Examples:

6 // not divisible by 5, not divisible by 7 // None (6 // không chia hết cho 5, không chia hết cho 7 // None)

15 // divisible by 5, not divisible by 7 // Abra (15 // chia hết cho 5, không chia hết cho 7 // Abra)

12 // not divisible by 5, not divisible by 7 // None

21 // not divisible by 5, divisible by 7 // Kadabra (21 // không chia hết cho 5, chia hết cho 7 // Kadabra)

70 // divisible by 5, divisible by 7 // Abra Kadabra (70 // chia hết cho 5, chia hết cho 7 // Abra Kadabra)

Hãy để ý định dạng tôi dùng cho mỗi ví dụ: tôi phân tách các trường bằng hai dấu gạch chéo (//), dù không giải thích tường minh ý nghĩa từng trường. Tôi tin LLM tự giải mã được.

Đây là output:

Let's classify the numbers as Abra, Kadabra, or Abra Kadabra based on whether they are divisible by 5 and/or 7: (Hãy phân loại các số thành Abra, Kadabra hay Abra Kadabra dựa trên việc chúng có chia hết cho 5 và/hoặc 7 không:)

3: Not divisible by 5, not divisible by 7 - None

4: Not divisible by 5, not divisible by 7 - None

5: Divisible by 5, not divisible by 7 - Abra

7: Not divisible by 5, divisible by 7 - Kadabra

8: Not divisible by 5, not divisible by 7 - None

10: Divisible by 5, not divisible by 7 - Abra

11: Not divisible by 5, not divisible by 7 - None

13: Not divisible by 5, not divisible by 7 - None

35: Divisible by 5, divisible by 7 - Abra Kadabra

So, here's the classification: (Vậy đây là kết quả phân loại:)

Abra: 5, 10, 35

Kadabra: 7

Abra Kadabra: 35

None: 3, 4, 8, 11, 13

ChatGPT không chỉ cho kết quả chính xác mà còn giải thích lý do đằng sau. Nó đã suy ra thành công luật chung từ các ví dụ đã cho và diễn đạt rất tốt. Ấn tượng đấy chứ?

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

You may be familiar with a similar "number classification game" or "Divisibility Test Algorithm" (https://stackoverflow.com/questions/20486231/divisibility-test-algorithm) where a number divisible by 3 is labeled "Foo," a number divisible by 5 is labeled "Bar," and a number divisible by both 3 and 5 is labeled "Foo Bar." I haven't used this as an example because ChatGPT already knows it and can correctly classify numbers without examples, using "zero-shot" learning.

</template>
<template #vi>

Có thể bạn đã quen với một "trò chơi phân loại số" tương tự hay "Divisibility Test Algorithm" (Thuật toán kiểm tra chia hết, https://stackoverflow.com/questions/20486231/divisibility-test-algorithm), nơi số chia hết cho 3 dán nhãn "Foo", số chia hết cho 5 dán nhãn "Bar", còn số chia hết cho cả 3 và 5 dán nhãn "Foo Bar". Tôi không dùng ví dụ này vì ChatGPT đã biết nó và có thể phân loại đúng mà không cần ví dụ, bằng học "zero-shot".

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">2.5.5 Implementing few-shot learning with LangChain</span> <span class="hh-vi">2.5.5 Cài đặt học few-shot bằng LangChain</span>

<Parallel>
<template #en>

Let's implement the AbraKadabra game with LangChain. First, establish a connection to the LLM, as you did previously:

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,
                 model_name="gpt-4o-mini")
```

Now, define and run the same few-shot prompt you executed previously directly against ChatGPT:

```python
prompt_input = """Classify the following numbers as Abra, Kadabra or Abra Kadabra:

3, 4, 5, 7, 8, 10, 11, 13, 35

Examples:

6 // not divisible by 5, not divisible by 7 // None
15 // divisible by 5, not divisible by 7 // Abra
12 // not divisible by 5, not divisible by 7 // None
21 // not divisible by 5, divisible by 7 // Kadabra
70 // divisible by 5, divisible by 7 // Abra Kadabra
"""

response = llm.invoke(prompt_input)
print(response.content)
```

The output, is, as expected:

```text
3 // not divisible by 5, not divisible by 7 // None
4 // not divisible by 5, not divisible by 7 // None
5 // divisible by 5, not divisible by 7 // Abra
7 // not divisible by 5, divisible by 7 // Kadabra
8 // not divisible by 5, not divisible by 7 // None
10 // divisible by 5, not divisible by 7 // Abra
11 // not divisible by 5, not divisible by 7 // None
13 // not divisible by 5, not divisible by 7 // None
35 // divisible by 5, divisible by 7 // Abra Kadabra
```

The output is accurate, but the implementation isn't ideal because the examples are hardcoded in the prompt. LangChain provides a cleaner solution for creating a few-shot prompt. It lets you separate the training examples from the prompt template and inject them later, as shown in listing 2.1.

**Listing 2.1 Few-shot prompt using FewShotPromptTemplate**

```python
from langchain_core.prompts.few_shot import FewShotPromptTemplate
from langchain_core.prompts.prompt import PromptTemplate

examples = [
    {
        "number": 6,
        "reasoning": "not divisible by 5 nor by 7",
        "result": "None"
    },
    {
        "number": 15,
        "reasoning": "divisible by 5 but not by 7",
        "result": "Abra"
    },
    {
        "number": 12,
        "reasoning": "not divisible by 5 nor by 7",
        "result": "None"
    },
    {
        "number": 21,
        "reasoning": "divisible by 7 but not by 5",
        "result": "Kadabra"
    },
    {
        "number": 70,
        "reasoning": "divisible by 5 and by 7",
        "result": "Abra Kadabra"
    } ]

example_prompt = PromptTemplate(input_variables=["number", "reasoning", "result"], template="{number} \\ {reasoning} \\ {result}")
few_shot_prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    suffix="Classify the following numbers as Abra, Kadabra or Abra Kadabra:",
    input_variables=["comma_delimited_input_numbers"]
)

prompt_input = few_shot_prompt.format(comma_delimited_input_numbers="3, 4, 5, 7, 8, 10, 11, 13, 35")

response = llm.invoke(prompt_input)
print(response.content)
```

And the result is still correct:

```text
3 \ not divisible by 5 nor by 7 \ None
4 \ not divisible by 5 nor by 7 \ None
5 \ divisible by 5 but not by 7 \ Abra
7 \ divisible by 7 but not by 5 \ Kadabra
8 \ not divisible by 5 nor by 7 \ None
10 \ divisible by 5 but not by 7 \ Abra
11 \ not divisible by 5 nor by 7 \ None
13 \ not divisible by 5 nor by 7 \ None
35 \ divisible by 5 and by 7 \ Abra Kadabra
```

Before concluding this section, I want to introduce you to a technique known as "chain of thought," which blends "providing logical steps" with "few-shot learning."

</template>
<template #vi>

Hãy cài trò chơi AbraKadabra bằng LangChain. Trước hết, hãy thiết lập kết nối tới LLM như bạn đã làm trước đó:

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,
                 model_name="gpt-4o-mini")
```

Giờ hãy định nghĩa và chạy đúng prompt few-shot mà trước đó bạn đã chạy thẳng với ChatGPT:

```python
prompt_input = """Classify the following numbers as Abra, Kadabra or Abra Kadabra:

3, 4, 5, 7, 8, 10, 11, 13, 35

Examples:

6 // not divisible by 5, not divisible by 7 // None
15 // divisible by 5, not divisible by 7 // Abra
12 // not divisible by 5, not divisible by 7 // None
21 // not divisible by 5, divisible by 7 // Kadabra
70 // divisible by 5, divisible by 7 // Abra Kadabra
"""

response = llm.invoke(prompt_input)
print(response.content)
```

Output thì đúng như mong đợi:

```text
3 // not divisible by 5, not divisible by 7 // None
4 // not divisible by 5, not divisible by 7 // None
5 // divisible by 5, not divisible by 7 // Abra
7 // not divisible by 5, divisible by 7 // Kadabra
8 // not divisible by 5, not divisible by 7 // None
10 // divisible by 5, not divisible by 7 // Abra
11 // not divisible by 5, not divisible by 7 // None
13 // not divisible by 5, not divisible by 7 // None
35 // divisible by 5, divisible by 7 // Abra Kadabra
```

Output chính xác, nhưng cách cài đặt chưa lý tưởng vì các ví dụ bị ghi cứng trong prompt. LangChain có giải pháp gọn hơn để tạo prompt few-shot. Nó cho phép tách các ví dụ huấn luyện khỏi mẫu prompt rồi chèn vào sau, như trong liệt kê 2.1.

**Liệt kê 2.1 Prompt few-shot dùng FewShotPromptTemplate**

```python
from langchain_core.prompts.few_shot import FewShotPromptTemplate
from langchain_core.prompts.prompt import PromptTemplate

examples = [
    {
        "number": 6,
        "reasoning": "not divisible by 5 nor by 7",
        "result": "None"
    },
    {
        "number": 15,
        "reasoning": "divisible by 5 but not by 7",
        "result": "Abra"
    },
    {
        "number": 12,
        "reasoning": "not divisible by 5 nor by 7",
        "result": "None"
    },
    {
        "number": 21,
        "reasoning": "divisible by 7 but not by 5",
        "result": "Kadabra"
    },
    {
        "number": 70,
        "reasoning": "divisible by 5 and by 7",
        "result": "Abra Kadabra"
    } ]

example_prompt = PromptTemplate(input_variables=["number", "reasoning", "result"], template="{number} \\ {reasoning} \\ {result}")
few_shot_prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    suffix="Classify the following numbers as Abra, Kadabra or Abra Kadabra:",
    input_variables=["comma_delimited_input_numbers"]
)

prompt_input = few_shot_prompt.format(comma_delimited_input_numbers="3, 4, 5, 7, 8, 10, 11, 13, 35")

response = llm.invoke(prompt_input)
print(response.content)
```

Và kết quả vẫn đúng:

```text
3 \ not divisible by 5 nor by 7 \ None
4 \ not divisible by 5 nor by 7 \ None
5 \ divisible by 5 but not by 7 \ Abra
7 \ divisible by 7 but not by 5 \ Kadabra
8 \ not divisible by 5 nor by 7 \ None
10 \ divisible by 5 but not by 7 \ Abra
11 \ not divisible by 5 nor by 7 \ None
13 \ not divisible by 5 nor by 7 \ None
35 \ divisible by 5 and by 7 \ Abra Kadabra
```

Trước khi kết thúc mục này, tôi muốn giới thiệu với bạn một kỹ thuật gọi là "chain of thought" (chuỗi suy nghĩ), vốn pha trộn "đưa ra các bước logic" với "học few-shot".

</template>
</Parallel>

### <span class="hh-en">2.5.6 Chain of Thought (CoT)</span> <span class="hh-vi">2.5.6 Chuỗi suy nghĩ (Chain of Thought, CoT)</span>

<Parallel>
<template #en>

I'm making up a new mathematical definition: I'll name a sequence of numbers "Strange" if it contains at least two odd numbers, and the sum of all odd numbers is divisible by 3.

Initially, I check whether the LLM is unfamiliar with the rules of "Strange" sequences:

Is the following sequence "Strange"?

1, 3, 4, 5, 7, 10, 15, 18, 22, 24

Output:

The sequence you provided appears to be increasing, but it doesn't follow a common mathematical pattern like arithmetic or geometric progressions. Whether it's considered "strange" depends on the context or criteria you're using to define "strange." In a mathematical sense, it might be considered an unusual or non-standard sequence. If you have specific criteria or rules that define what a "strange" sequence is, please provide more details for a more precise classification.

As expected, ChatGPT doesn't seem to understand the concept of a "Strange sequence," reaffirming that, luckily, it hasn't developed psychic abilities… yet.

I will now create a prompt using the Chain of Thought technique, as introduced by Wei et al (https://arxiv.org/abs/2201.11903). This prompt, an extension of a few-shot learning prompt, will include:

1. Several sample sequences for few-shot learning
2. For each sample sequence, an explanation of the logical steps to determine if a sequence is Strange

Q: Is the following sequence "Strange"?

3, 4, 5, 7, 10, 18, 22, 24

A:

Examples:

Q: is the following sequence strange: 1, 4, 6, 8, 20

A: 1 is an odd number; I need at least two odd numbers // Not Strange

Q: is the following sequence strange: 5, 6, 7, 8, 20

A: 5 and 7 are odd numbers; the sum of 5 and 7 is 12; 12 is divisible by 3 // Strange

Q: is the following sequence strange: 1, 5, 6, 7, 8, 20

A: 1, 5 and 7 are odd numbers; the sum of 1, 5 and 7 is 13; 13 is not divisible by 3 // Not Strange

Q: is the following sequence strange: 5, 6, 7, 8, 9, 20

A: 5, 7, 9 are odd numbers; the sum of 5, 7 and 9 is 21; 21 is divisible by 3 // Strange

Output:

Thank you for providing the examples and clarifications. Based on the criteria you've presented:

The sequence "3, 4, 5, 7, 10, 18, 22, 24" has 3 odd numbers: 3, 5, and 7. The sum of these odd numbers is 15. 15 is divisible by 3. So, according to the criteria, this sequence is **Strange**.

ChatGPT gave the right answer and explained its thought process. To reinforce your understanding, try using a similar prompt with a different set of numbers. Also, observe how it responds when the sequence contains just one odd number.

In essence, in this section you've discovered how to introduce ChatGPT to a new task by offering various examples or outlining the necessary steps. This approach is known as "in-context" learning, as you're instructing the LLM using information provided within the context of a prompt.

</template>
<template #vi>

Tôi sẽ bịa ra một định nghĩa toán học mới: tôi gọi một dãy số là "Strange" (Lạ) nếu nó chứa ít nhất hai số lẻ, và tổng mọi số lẻ chia hết cho 3.

Trước hết, tôi kiểm tra xem LLM có lạ lẫm với luật của dãy "Strange" không:

Is the following sequence "Strange"? (Dãy sau có "Strange" không?)

1, 3, 4, 5, 7, 10, 15, 18, 22, 24

Output:

The sequence you provided appears to be increasing, but it doesn't follow a common mathematical pattern like arithmetic or geometric progressions. Whether it's considered "strange" depends on the context or criteria you're using to define "strange." In a mathematical sense, it might be considered an unusual or non-standard sequence. If you have specific criteria or rules that define what a "strange" sequence is, please provide more details for a more precise classification. (Dãy bạn đưa có vẻ tăng dần, nhưng không theo quy luật toán học phổ biến nào như cấp số cộng hay cấp số nhân. Việc nó có bị coi là "strange" hay không tùy vào ngữ cảnh hay tiêu chí bạn dùng để định nghĩa "strange". Theo nghĩa toán học, nó có thể bị coi là dãy bất thường hay không chuẩn. Nếu bạn có tiêu chí hay luật cụ thể định nghĩa thế nào là dãy "strange", hãy cho thêm chi tiết để phân loại chính xác hơn.)

Đúng như dự đoán, ChatGPT dường như không hiểu khái niệm "dãy Strange" — càng khẳng định rằng may thay, nó chưa phát triển năng lực ngoại cảm… ít nhất là chưa.

Giờ tôi sẽ tạo một prompt dùng kỹ thuật Chain of Thought như Wei và cộng sự giới thiệu (https://arxiv.org/abs/2201.11903). Prompt này — mở rộng từ prompt học few-shot — sẽ gồm:

1. Vài dãy số mẫu cho học few-shot
2. Với mỗi dãy mẫu, lời giải thích các bước logic để xác định một dãy có Strange không

Q: Is the following sequence "Strange"? (Hỏi: Dãy sau có "Strange" không?)

3, 4, 5, 7, 10, 18, 22, 24

A: (Đáp:)

Examples: (Các ví dụ:)

Q: is the following sequence strange: 1, 4, 6, 8, 20 (Hỏi: dãy sau có strange không: 1, 4, 6, 8, 20)

A: 1 is an odd number; I need at least two odd numbers // Not Strange (Đáp: 1 là số lẻ; tôi cần ít nhất hai số lẻ // Not Strange)

Q: is the following sequence strange: 5, 6, 7, 8, 20

A: 5 and 7 are odd numbers; the sum of 5 and 7 is 12; 12 is divisible by 3 // Strange (Đáp: 5 và 7 là số lẻ; tổng 5 và 7 là 12; 12 chia hết cho 3 // Strange)

Q: is the following sequence strange: 1, 5, 6, 7, 8, 20

A: 1, 5 and 7 are odd numbers; the sum of 1, 5 and 7 is 13; 13 is not divisible by 3 // Not Strange (Đáp: 1, 5 và 7 là số lẻ; tổng 1, 5 và 7 là 13; 13 không chia hết cho 3 // Not Strange)

Q: is the following sequence strange: 5, 6, 7, 8, 9, 20

A: 5, 7, 9 are odd numbers; the sum of 5, 7 and 9 is 21; 21 is divisible by 3 // Strange (Đáp: 5, 7, 9 là số lẻ; tổng 5, 7 và 9 là 21; 21 chia hết cho 3 // Strange)

Output:

Thank you for providing the examples and clarifications. Based on the criteria you've presented: (Cảm ơn bạn đã cho ví dụ và giải thích. Dựa trên tiêu chí bạn đưa:)

The sequence "3, 4, 5, 7, 10, 18, 22, 24" has 3 odd numbers: 3, 5, and 7. The sum of these odd numbers is 15. 15 is divisible by 3. So, according to the criteria, this sequence is **Strange**. (Dãy "3, 4, 5, 7, 10, 18, 22, 24" có 3 số lẻ: 3, 5 và 7. Tổng các số lẻ này là 15. 15 chia hết cho 3. Vậy theo tiêu chí, dãy này **Strange**.)

ChatGPT đã cho đáp án đúng và giải thích quá trình suy nghĩ của nó. Để củng cố hiểu biết, hãy thử prompt tương tự với một bộ số khác. Đồng thời quan sát nó phản ứng ra sao khi dãy chỉ chứa một số lẻ.

Về bản chất, trong mục này bạn đã khám phá cách giới thiệu cho ChatGPT một tác vụ mới bằng cách cho nhiều ví dụ hoặc vạch ra các bước cần thiết. Cách tiếp cận này gọi là học "in-context" (trong ngữ cảnh), vì bạn đang dạy LLM bằng thông tin cung cấp trong context của prompt.

</template>
</Parallel>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

"In-context learning" refers to any method that instructs an LLM on an unfamiliar task or instruction requested by the user, utilizing examples within the prompt context. Common techniques include one-shot, two-shot, or few-shot learning, as well as providing step-by-step guidance, often referred to as a "chain of thought." Compared to fine-tuning, in-context learning is a more cost-effective and less resource-intensive approach, as it doesn't demand high-end hardware resources like GPUs or in-depth knowledge of transformer architectures.

</template>
<template #vi>

"In-context learning" (học trong ngữ cảnh) chỉ mọi phương pháp dạy LLM một tác vụ hay chỉ dẫn lạ mà người dùng yêu cầu, bằng cách dùng các ví dụ trong context của prompt. Các kỹ thuật phổ biến gồm học one-shot, two-shot hay few-shot, cùng việc hướng dẫn từng bước — thường gọi là "chain of thought" (chuỗi suy nghĩ). So với fine-tuning, học in-context là cách tiết kiệm chi phí và ít tốn tài nguyên hơn, vì không đòi hỏi phần cứng cao cấp như GPU hay hiểu biết sâu về kiến trúc transformer.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

This section covered a range of in-context learning prompts, which I have summarized, for convenience, in table 2.2.

**Table 2.2 In-context learning prompts**

| In-Context learning technique | Explanation |
|---|---|
| Zero-shot learning | No example is provided in the prompt |
| One-shot learning | One example is provided in the prompt |
| Two-shot learning | Two examples are provided in the prompt |
| Few-shot learning | A number of examples are provided in the prompt |
| Chain of Thought | A number of examples are provided in the prompt, and for each example, all the logical steps to achieve an objective are clearly explained |

If you want to explore advanced techniques beyond Chain of Thought, check the related sidebar. It includes detailed pointers on Tree of Thought and Thread of Thought, two powerful methods that enhance reasoning and problem-solving in language models.

</template>
<template #vi>

Mục này đã bao quát một loạt prompt học in-context mà tôi tóm tắt cho tiện trong bảng 2.2.

**Bảng 2.2 Các prompt học in-context**

| Kỹ thuật học In-Context | Giải thích |
|---|---|
| Học Zero-shot (Zero-shot learning) | Không cho ví dụ nào trong prompt |
| Học One-shot (One-shot learning) | Cho một ví dụ trong prompt |
| Học Two-shot (Two-shot learning) | Cho hai ví dụ trong prompt |
| Học Few-shot (Few-shot learning) | Cho một số ví dụ trong prompt |
| Chain of Thought (Chuỗi suy nghĩ) | Cho một số ví dụ trong prompt, và với mỗi ví dụ, mọi bước logic để đạt mục tiêu đều được giải thích rõ ràng |

Nếu muốn khám phá các kỹ thuật nâng cao vượt xa Chain of Thought, hãy xem hộp hướng dẫn liên quan. Nó có các chỉ dẫn chi tiết về Tree of Thought (Cây suy nghĩ) và Thread of Thought (Luồng suy nghĩ) — hai phương pháp mạnh giúp tăng cường suy luận và giải quyết vấn đề trong mô hình ngôn ngữ.

</template>
</Parallel>

<CalloutBox type="note" badge="Beyond Chain of Thought · Vượt xa Chain of Thought">

<Parallel compact>
<template #en>

Chain of Thought improves how language models handle complex reasoning by breaking problems into smaller, logical steps. However, it has limitations, such as missing deeper exploration or struggling with messy contexts. Two advanced techniques address these gaps: Tree of Thought (ToT) and Thread of Thought (ThoT):

- **Tree of Thought (ToT):** ToT improves problem-solving by allowing language models to explore multiple reasoning paths. Traditional models make token-by-token decisions, which limits their ability to plan ahead or revisit earlier choices. ToT structures the process into coherent steps, enabling models to evaluate and refine options as they go. This method (https://arxiv.org/abs/2305.10601) is highly effective in tasks requiring strategic thinking, such as the Game of 24, creative writing, and mini crosswords. For example, ToT helped GPT-4 solve 74% of Game of 24 problems, compared to just 4% using Chain of Thought. This approach improves deliberate decision-making, backtracking, and strategic foresight.
- **Thread of Thought (ThoT):** ThoT addresses challenges with chaotic contexts, where irrelevant details distract models or lead to errors. Inspired by human cognition, ThoT (https://arxiv.org/abs/2311.08734) systematically breaks down and analyzes large chunks of information while focusing on relevant details. It works as a modular add-on that integrates with various models and prompts. Experiments on datasets like PopQA, EntityQ, and a Multi-Turn Conversation Response dataset show ThoT significantly enhances reasoning accuracy. It excels in filtering noise and maintaining focus in complex contexts.

Both techniques push language models beyond simple response generation, improving reasoning, planning, and decision-making in structured and chaotic scenarios. For technical details and examples, refer to the published research and code repositories.

</template>
<template #vi>

Chain of Thought cải thiện cách mô hình ngôn ngữ xử lý suy luận phức tạp bằng cách tách bài toán thành các bước logic nhỏ hơn. Tuy vậy nó có giới hạn, như bỏ sót đào sâu hay chật vật với context lộn xộn. Hai kỹ thuật nâng cao khắc phục các thiếu hụt này: Tree of Thought (ToT, Cây suy nghĩ) và Thread of Thought (ThoT, Luồng suy nghĩ):

- **Tree of Thought (ToT):** ToT cải thiện giải quyết vấn đề bằng cách cho phép mô hình ngôn ngữ khám phá nhiều đường suy luận. Mô hình truyền thống ra quyết định từng token, nên hạn chế khả năng hoạch định trước hay quay lại lựa chọn cũ. ToT cấu trúc quá trình thành các bước mạch lạc, giúp mô hình đánh giá và mài giũa các lựa chọn ngay khi làm. Phương pháp này (https://arxiv.org/abs/2305.10601) rất hiệu quả trong các tác vụ cần tư duy chiến lược như Game of 24 (trò chơi 24 điểm), viết sáng tạo và ô chữ mini. Ví dụ, ToT đã giúp GPT-4 giải 74% bài Game of 24, so với chỉ 4% khi dùng Chain of Thought. Cách này cải thiện việc ra quyết định thận trọng, quay lui (backtracking) và tầm nhìn chiến lược.
- **Thread of Thought (ThoT):** ThoT xử lý thách thức từ context hỗn loạn, nơi chi tiết thừa làm mô hình xao nhãng hay mắc lỗi. Lấy cảm hứng từ nhận thức con người, ThoT (https://arxiv.org/abs/2311.08734) tách nhỏ và phân tích có hệ thống các khối thông tin lớn mà vẫn tập trung vào chi tiết liên quan. Nó hoạt động như mô-đun bổ sung, tích hợp được với nhiều mô hình và prompt. Thử nghiệm trên các dataset như PopQA, EntityQ và dataset Multi-Turn Conversation Response cho thấy ThoT tăng đáng kể độ chính xác suy luận. Nó xuất sắc trong việc lọc nhiễu và giữ tập trung trong context phức tạp.

Cả hai kỹ thuật đều đẩy mô hình ngôn ngữ vượt xa việc sinh câu trả lời đơn thuần, cải thiện suy luận, lập kế hoạch và ra quyết định trong cả kịch bản có cấu trúc lẫn hỗn loạn. Muốn biết chi tiết kỹ thuật và ví dụ, hãy tham khảo các nghiên cứu đã công bố và kho code.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Before closing this chapter, let's try to extract a standard prompt format from our examination of various use cases up to this point.

</template>
<template #vi>

Trước khi khép lại chương này, ta hãy thử rút ra một định dạng prompt chuẩn từ những use case đã khảo sát tới đây.

</template>
</Parallel>
