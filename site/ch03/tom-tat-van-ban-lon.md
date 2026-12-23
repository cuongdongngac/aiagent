---
title: "Chapter 3: Summarizing Text Using LangChain"
description: "Tóm tắt tài liệu vượt context window bằng Map-Reduce và LCEL với LangChain."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cấu trúc prompt</span><span class=\"nav-en\">Prompt Structure</span></span>"
  link: "/ch02/cau-truc-prompt"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tóm tắt đa tài liệu</span><span class=\"nav-en\">Summarizing Across Documents</span></span>"
  link: "/ch03/tom-tat-da-tai-lieu"
---

# <span class="hh-en">Chapter 3: Summarizing Text Using LangChain</span> <span class="hh-vi">Chương 3: Tóm tắt văn bản bằng LangChain</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Summarization of large documents exceeding the LLM's context window
- Summarization across multiple documents
- Summarization of structured data

</template>
<template #vi>

- Tóm tắt tài liệu lớn vượt context window của LLM
- Tóm tắt xuyên suốt nhiều tài liệu
- Tóm tắt dữ liệu có cấu trúc

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In Chapter 1, you explored three major LLM application types: summarization engines, chatbots, and autonomous agents. In this chapter, you'll begin building practical summarization chains using LangChain, with a particular focus on the LangChain Expression Language (LCEL) to handle various real-world scenarios. A chain is a sequence of connected operations where the output of one step becomes the input for the next—ideal for automating tasks like summarization. This work lays the foundation for constructing a more advanced summarization engine in the next chapter.

</template>
<template #vi>

Ở chương 1, bạn đã khám phá ba loại ứng dụng LLM chính: engine tóm tắt, chatbot và agent tự chủ. Trong chương này, bạn sẽ bắt đầu xây các chain tóm tắt thực tế bằng LangChain, đặc biệt tập trung vào Ngôn ngữ biểu thức LangChain (LangChain Expression Language, LCEL) để xử lý nhiều kịch bản thực tế. Chain là một trình tự các thao tác nối nhau, nơi output của bước này thành input của bước sau — rất hợp để tự động hóa các tác vụ như tóm tắt. Công việc này đặt nền móng để xây engine tóm tắt nâng cao hơn ở chương sau.

</template>
</Parallel>

<Parallel>
<template #en>

Summarization engines are essential for automating the summarization of large document volumes, a task that would be impractical and costly to handle manually, even with tools like ChatGPT. Starting with a summarization engine is a practical entry point for developing LLM applications, providing a solid base for more complex projects and showcasing LangChain's capabilities, which we'll further explore in later chapters.

</template>
<template #vi>

Engine tóm tắt rất thiết yếu để tự động hóa việc tóm tắt khối lượng tài liệu lớn — việc mà làm tay sẽ bất khả thi và tốn kém, ngay cả với công cụ như ChatGPT. Bắt đầu từ engine tóm tắt là điểm vào thực tế để phát triển ứng dụng LLM, vừa tạo nền vững cho các dự án phức tạp hơn, vừa phô diễn năng lực của LangChain mà ta sẽ còn khám phá ở các chương sau.

</template>
</Parallel>

<Parallel>
<template #en>

Before we start building, we'll look at different summarization techniques, each suited to specific scenarios like large documents, content consolidation, and handling structured data. Since you've already worked with summarizing small documents using a PromptTemplate in section 1.3.2, we'll skip that and focus on more complex examples.

</template>
<template #vi>

Trước khi bắt tay xây, ta sẽ xem qua các kỹ thuật tóm tắt khác nhau, mỗi kỹ thuật hợp với từng kịch bản như tài liệu lớn, hợp nhất nội dung và xử lý dữ liệu có cấu trúc. Vì bạn đã làm quen với tóm tắt tài liệu nhỏ bằng PromptTemplate ở mục 1.3.2, ta sẽ bỏ qua phần đó và tập trung vào các ví dụ phức tạp hơn.

</template>
</Parallel>

## <span class="hh-en">3.1 Summarizing a document bigger than context window</span> <span class="hh-vi">3.1 Tóm tắt tài liệu lớn hơn cửa sổ ngữ cảnh</span>

<Parallel>
<template #en>

As mentioned in chapter 2, each LLM has a maximum prompt size, also referred to as the "context window."

</template>
<template #vi>

Như đã nhắc ở chương 2, mỗi LLM có một kích thước prompt tối đa, còn gọi là "context window" (cửa sổ ngữ cảnh).

</template>
</Parallel>

<CalloutBox type="definition">

<Parallel compact>
<template #en>

The "LLM context window" represents the maximum size of the prompt provided to an LLM, comprising instructions and context. Different LLMs have varying token limits for the context window: GPT-3.5 used to accept up to 16K tokens, GPT-4 and Claude-3 up to 100K, and Gemini-1.5 up to 1M.

</template>
<template #vi>

"LLM context window" là kích thước tối đa của prompt đưa cho LLM, gồm cả chỉ dẫn lẫn context. Các LLM khác nhau có giới hạn token cho context window khác nhau: GPT-3.5 từng nhận tới 16K token, GPT-4 và Claude-3 tới 100K, còn Gemini-1.5 tới 1M.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

As the context window for popular LLMs continues to grow, you may still encounter situations where a document exceeds the token limit of your chosen model. In these cases, you can use a map-reduce approach, as illustrated in <FigRef figs="3.1">Fig. 3.1</FigRef>.

</template>
<template #vi>

Dù context window của các LLM phổ biến ngày càng lớn, bạn vẫn có thể gặp tình huống tài liệu vượt giới hạn token của mô hình đã chọn. Khi đó bạn có thể dùng cách tiếp cận map-reduce (ánh xạ–rút gọn), như minh họa trong <FigRef figs="3.1">Hình 3.1</FigRef>.

</template>
</Parallel>

<figure id="fig-3-1" data-figs="3.1">
  <img src="/figs/ch03/fig-3-1.jpg" alt="Fig. 3.1 Summarizing a document bigger than the context window" />
  <figcaption><strong>Fig. 3.1</strong> Summarizing a document bigger than the LLM's context window: this involves splitting the document into smaller chunks, summarizing each chunk, and then summarizing the combined chunk summaries.<br><strong>Hình 3.1</strong> Tóm tắt tài liệu lớn hơn context window của LLM: chia tài liệu thành các chunk nhỏ hơn, tóm tắt từng chunk rồi tóm tắt tiếp các bản tóm tắt chunk đã gộp lại.</figcaption>
</figure>

<Parallel>
<template #en>

This workflow involves splitting the document into smaller segments, summarizing each one, and then summarizing the combined summaries.

To start, you need to split the text into chunks using a tokenizer. A tokenizer reads the text and breaks it into tokens, which are the smallest units of text, often parts of words. After tokenizing the document, the tokens are grouped into chunks of a specific size. This lets you control the content size being processed by the LLM and ensures the token count stays within your LLM's prompt limit. I'll show you how to use TokenTextSplitter, part of the tiktoken package, a tokenizer developed by OpenAI.

Begin by opening a terminal and creating a new folder named ch03 for this chapter's code. Then, create and activate a virtual environment:

```powershell
C:\Github\building-llm-applications>md ch03
C:\Github\building-llm-applications>cd ch03
C:\Github\building-llm-applications\ch03>python -m venv env_ch03
C:\Github\building-llm-applications\ch03>.\env_ch03\Scripts\activate
(env_ch03) C:\Github\building-llm-applications\ch03>
```

Next, install the required packages—tiktoken, notebook, and langchain. If you've cloned the repo from GitHub, use pip install -r requirements.txt. Otherwise, install them as follows:

```powershell
(env_ch03) C:\Github\building-llm-applications\ch03>pip install tiktoken notebook langchain
```

Once the installation is complete, start the Jupyter notebook:

```powershell
(env_ch03) C:\Github\Building-llm-applications\ch03>jupyter notebook
```

Now, open or create a notebook and name it 03-summarization_examples.ipynb, then save it.

</template>
<template #vi>

Workflow này gồm chia tài liệu thành các đoạn nhỏ hơn, tóm tắt từng đoạn rồi tóm tắt tiếp các bản tóm tắt đã gộp.

Để bắt đầu, bạn cần chia text thành chunk bằng tokenizer. Tokenizer đọc text và tách thành token — đơn vị text nhỏ nhất, thường là mảnh của từ. Sau khi token hóa tài liệu, các token được gom thành chunk cỡ nhất định. Nhờ đó bạn kiểm soát được lượng nội dung LLM xử lý và giữ số token trong giới hạn prompt của LLM. Tôi sẽ chỉ bạn dùng TokenTextSplitter thuộc gói tiktoken — tokenizer do OpenAI phát triển.

Hãy mở terminal, tạo thư mục mới tên ch03 cho code chương này, rồi tạo và kích hoạt môi trường ảo:

```powershell
C:\Github\building-llm-applications>md ch03
C:\Github\building-llm-applications>cd ch03
C:\Github\building-llm-applications\ch03>python -m venv env_ch03
C:\Github\building-llm-applications\ch03>.\env_ch03\Scripts\activate
(env_ch03) C:\Github\building-llm-applications\ch03>
```

Tiếp theo, hãy cài các gói cần thiết — tiktoken, notebook và langchain. Nếu bạn đã clone repo từ GitHub, hãy dùng pip install -r requirements.txt. Nếu không, hãy cài như sau:

```powershell
(env_ch03) C:\Github\building-llm-applications\ch03>pip install tiktoken notebook langchain
```

Cài xong, hãy khởi động Jupyter notebook:

```powershell
(env_ch03) C:\Github\Building-llm-applications\ch03>jupyter notebook
```

Giờ hãy mở hoặc tạo một notebook đặt tên là 03-summarization_examples.ipynb, rồi lưu lại.

</template>
</Parallel>

### <span class="hh-en">3.1.1 Chunking the text into Document objects</span> <span class="hh-vi">3.1.1 Chia văn bản thành các Document</span>

<Parallel>
<template #en>

Let's summarize the book "Moby Dick" using its text file, Moby-Dick.txt, downloaded from The Project Gutenberg. You can locate the Moby-Dick.txt file in the chapter's subfolder on my Github page (https://github.com/roberto-inf/building-llm-applications/tree/main/ch03). Place this file in your ch03 folder and load the text into a variable:

```python
with open("./Moby-Dick.txt", 'r', encoding='utf-8') as f:
    moby_dick_book = f.read()
```

</template>
<template #vi>

Ta hãy tóm tắt cuốn "Moby Dick" dùng file text Moby-Dick.txt tải từ Project Gutenberg. Bạn có thể tìm file Moby-Dick.txt trong thư mục con của chương trên trang Github của tôi (https://github.com/roberto-inf/building-llm-applications/tree/main/ch03). Hãy đặt file này vào thư mục ch03 của bạn rồi nạp text vào một biến:

```python
with open("./Moby-Dick.txt", 'r', encoding='utf-8') as f:
    moby_dick_book = f.read()
```

</template>
</Parallel>

<CalloutBox type="note" badge="IMPORTANT · Lưu ý quan trọng">

<Parallel compact>
<template #en>

Keep in mind that running the code on the full "Moby Dick" text can get expensive. The provided "Moby-Dick.txt" file is a shorter version, containing only 5 chapters and about 18,000 tokens. Running the code a few times with this version shouldn't cost much. However, if you plan to run many tests, you may want to reduce the file size even more to save money. Each time you execute a chain with an LLMChain block, you'll be charged. If budget allows, you can use the full version of the book, labeled "Moby-Dick_ORIGINAL_EXPENSIVE.txt." The entire "Moby Dick" text has around 300,000 words, or about 350,000 tokens. Using GPT-4o, which costs \$2.50 per million tokens, processing the full text would cost about \$0.75. Running it multiple times will add up. If you switch to GPT-4o-mini, which costs \$0.15 per million tokens, the cost drops to around \$0.05, making it much cheaper.

</template>
<template #vi>

Hãy nhớ rằng chạy code trên toàn văn "Moby Dick" có thể tốn kém. File "Moby-Dick.txt" đi kèm là bản rút gọn, chỉ gồm 5 chương và khoảng 18.000 token. Chạy code vài lần với bản này thì không tốn bao nhiêu. Tuy vậy nếu định chạy thử nhiều, bạn nên rút file nhỏ nữa để tiết kiệm tiền. Mỗi lần bạn thực thi một chain có khối LLMChain là mỗi lần bị tính phí. Nếu ngân sách cho phép, bạn có thể dùng bản đầy đủ của sách tên là "Moby-Dick_ORIGINAL_EXPENSIVE.txt". Toàn văn "Moby Dick" có khoảng 300.000 từ, tức chừng 350.000 token. Dùng GPT-4o giá \$2.50 mỗi triệu token, xử lý toàn văn tốn khoảng \$0.75. Chạy nhiều lần sẽ đội lên. Nếu chuyển sang GPT-4o-mini giá \$0.15 mỗi triệu token, chi phí giảm còn khoảng \$0.05, rẻ hơn nhiều.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

I'll cover chunking strategies in detail—like chunking by size and content structure—in chapter 8. For now, let's split the text into chunks of about 3,000 tokens each to simulate a context window shorter than the GPT4o-mini model we'll be using.

</template>
<template #vi>

Tôi sẽ bàn kỹ chiến lược chia chunk — như chia theo kích thước và theo cấu trúc nội dung — ở chương 8. Còn bây giờ, ta hãy chia text thành các chunk khoảng 3.000 token mỗi chunk để mô phỏng context window ngắn hơn mô hình GPT4o-mini ta sẽ dùng.

</template>
</Parallel>

### <span class="hh-en">3.1.2 Split</span> <span class="hh-vi">3.1.2 Tách (Split)</span>

<Parallel>
<template #en>

First, import the necessary libraries:

```python
from langchain_openai import ChatOpenAI
from langchain_text_splitters import TokenTextSplitter
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnableLambda, RunnableParallel
import getpass
```

Next, retrieve your OpenAI API key using the getpass function:

```python
OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

You'll be prompted to enter your OPENAI_API_KEY. After that, instantiate the OpenAI model in a new notebook cell:

```python
llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,model_name="gpt-4o-mini")
```

Now you're ready to set up the first chain, which will break the document into chunks of the specified size. In this chapter, you'll learn the basics of LCEL, with a more detailed exploration in the next chapter:

```python
text_chunks_chain = (
    RunnableLambda(lambda x:
        [
            {
                'chunk': text_chunk,
            }
            for text_chunk in
                TokenTextSplitter(chunk_size=3000, chunk_overlap=100).split_text(x)
        ]
    )
)
```

</template>
<template #vi>

Trước hết, hãy import các thư viện cần thiết:

```python
from langchain_openai import ChatOpenAI
from langchain_text_splitters import TokenTextSplitter
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnableLambda, RunnableParallel
import getpass
```

Tiếp theo, hãy lấy OpenAI API key bằng hàm getpass:

```python
OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

Bạn sẽ được nhắc nhập OPENAI_API_KEY. Sau đó, hãy khởi tạo mô hình OpenAI trong một cell notebook mới:

```python
llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,model_name="gpt-4o-mini")
```

Giờ bạn đã sẵn sàng dựng chain đầu tiên để tách tài liệu thành các chunk cỡ đã chỉ định. Trong chương này bạn sẽ học căn bản LCEL, còn đào sâu hơn ở chương sau:

```python
text_chunks_chain = (
    RunnableLambda(lambda x:
        [
            {
                'chunk': text_chunk,
            }
            for text_chunk in
                TokenTextSplitter(chunk_size=3000, chunk_overlap=100).split_text(x)
        ]
    )
)
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

LangChain chains are made up of components that implement the Runnable interface, an abstract Python class that defines how a component takes input, processes it, and returns output. Any class implementing Runnable can be part of a chain. RunnableLambda lets you turn any Python callable into a `Runnable`, making it easy to include custom functions in a LangChain chain. It's similar to Python's lambda expression, where you run code with a parameter and optionally return output without defining a full function. With RunnableLambda, you can create a chain component without writing a separate class to implement the Runnable interface. In this example, the code wrapped by RunnableLambda takes input text as a string through the x parameter and passes it to the split_text() function, which breaks the text into chunks.

</template>
<template #vi>

Chain trong LangChain gồm các thành phần cài đặt giao diện Runnable — một lớp Python trừu tượng định nghĩa cách một thành phần nhận input, xử lý và trả output. Mọi lớp cài đặt Runnable đều có thể góp mặt trong chain. RunnableLambda cho phép biến bất kỳ callable nào của Python thành `Runnable`, giúp đưa hàm tự viết vào chain LangChain dễ dàng. Nó giống biểu thức lambda của Python, nơi bạn chạy code với một tham số và tùy chọn trả output mà không cần định nghĩa hàm đầy đủ. Với RunnableLambda, bạn có thể tạo thành phần chain mà không phải viết lớp riêng để cài giao diện Runnable. Trong ví dụ này, code được RunnableLambda bọc lấy text đầu vào dạng chuỗi qua tham số x rồi chuyển cho hàm split_text() để tách text thành chunk.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">3.1.3 Map</span> <span class="hh-vi">3.1.3 Ánh xạ (Map)</span>

<Parallel>
<template #en>

The next step is to set up the "map" chain, which will run a summarization prompt for each document chunk. If you're unfamiliar with "map-reduce," refer to the sidebar for more details.

```python
summarize_chunk_prompt_template = """
Write a concise summary of the following text, and include the main details.
Text: {chunk}
"""

summarize_chunk_prompt = PromptTemplate.from_template(summarize_chunk_prompt_template)
summarize_chunk_chain = summarize_chunk_prompt | llm

summarize_map_chain = (
    RunnableParallel (
        {
            'summary': summarize_chunk_chain | StrOutputParser()
        }
    )
)
```

</template>
<template #vi>

Bước tiếp theo là dựng chain "map" để chạy prompt tóm tắt cho từng chunk tài liệu. Nếu chưa quen với "map-reduce", hãy xem hộp hướng dẫn để biết thêm chi tiết.

```python
summarize_chunk_prompt_template = """
Write a concise summary of the following text, and include the main details.
Text: {chunk}
"""

summarize_chunk_prompt = PromptTemplate.from_template(summarize_chunk_prompt_template)
summarize_chunk_chain = summarize_chunk_prompt | llm

summarize_map_chain = (
    RunnableParallel (
        {
            'summary': summarize_chunk_chain | StrOutputParser()
        }
    )
)
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

In this chain, I've used RunnableParallel, which is similar to RunnableLambda, but it operates on a sequence, processing each element in parallel. In this case, we'll feed the sequence of text chunks to the summarize_map_chain, and each chunk will be summarized in parallel by the inner summarize_map_chain.

</template>
<template #vi>

Trong chain này, tôi đã dùng RunnableParallel — giống RunnableLambda nhưng vận hành trên một dãy, xử lý mỗi phần tử song song. Ở đây ta sẽ đưa dãy chunk text cho summarize_map_chain, và mỗi chunk sẽ được tóm tắt song song bởi summarize_map_chain bên trong.

</template>
</Parallel>

</CalloutBox>

<CalloutBox type="note" badge="Map-reduce">

<Parallel compact>
<template #en>

Map-reduce is a programming model for processing large datasets in two steps. First, the "map" operation splits the data into smaller subsets, each processed independently by the same function. This step typically returns a list of results, grouped by a key. Next is the "reduce" operation, where results for each key are aggregated into a single outcome. The final output is a list of key-value pairs, where the keys come from the map step and the values are the result of aggregating the mapped data in the reduce step.

</template>
<template #vi>

Map-reduce là mô hình lập trình xử lý tập dữ liệu lớn theo hai bước. Trước hết, thao tác "map" (ánh xạ) tách dữ liệu thành các tập con nhỏ hơn, mỗi tập được xử lý độc lập bởi cùng một hàm. Bước này thường trả về danh sách kết quả gom theo key. Tiếp theo là thao tác "reduce" (rút gọn), nơi kết quả của mỗi key được gộp thành một kết quả duy nhất. Đầu ra cuối cùng là danh sách cặp key-value, trong đó key đến từ bước map còn value là kết quả gộp dữ liệu đã map ở bước reduce.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">3.1.4 Reduce</span> <span class="hh-vi">3.1.4 Rút gọn (Reduce)</span>

<Parallel>
<template #en>

Setting up the reduce chain, which summarizes the summaries from each document chunk, follows a process similar to the map chain but requires a bit more setup. Start by defining the prompt template:

```python
summarize_summaries_prompt_template = """
Write a concise summary of the following text, which joins several summaries.
Text: {summaries}
"""

summarize_summaries_prompt = PromptTemplate.from_template(summarize_summaries_prompt_template)
```

Next, you can configure the reduce chain:

```python
summarize_reduce_chain = (
    RunnableLambda(lambda x:
        {
            'summaries': '\n'.join([i['summary'] for i in x]),
        })
    | summarize_summaries_prompt
    | llm
    | StrOutputParser()
)
```

The reduce chain includes a lambda function that combines the summaries from the map chain into a single string. This string is then processed by the summarize_summaries_prompt prompt, which generates a final summary of the combined content.

</template>
<template #vi>

Dựng chain reduce để tóm tắt các bản tóm tắt từ từng chunk tài liệu cũng tương tự chain map nhưng cần thiết lập thêm chút ít. Hãy bắt đầu bằng việc định nghĩa mẫu prompt:

```python
summarize_summaries_prompt_template = """
Write a concise summary of the following text, which joins several summaries.
Text: {summaries}
"""

summarize_summaries_prompt = PromptTemplate.from_template(summarize_summaries_prompt_template)
```

Tiếp theo, bạn có thể cấu hình chain reduce:

```python
summarize_reduce_chain = (
    RunnableLambda(lambda x:
        {
            'summaries': '\n'.join([i['summary'] for i in x]),
        })
    | summarize_summaries_prompt
    | llm
    | StrOutputParser()
)
```

Chain reduce gồm một hàm lambda gộp các bản tóm tắt từ chain map thành một chuỗi duy nhất. Chuỗi này sau đó được prompt summarize_summaries_prompt xử lý để sinh bản tóm tắt cuối cùng của nội dung đã gộp.

</template>
</Parallel>

### <span class="hh-en">3.1.5 Map-reduce combined chain</span> <span class="hh-vi">3.1.5 Chain map-reduce kết hợp</span>

<Parallel>
<template #en>

Finally, we combine the document-splitting chain, the map chain, and the reduce chain into a single map-reduce chain:

```python
map_reduce_chain = (
    text_chunks_chain #A
    | summarize_map_chain.map() #B
    | summarize_reduce_chain #C
)
```

This setup efficiently splits the input document in chunks, summarizes each chunk, and then compiles those summaries into a final summary. The map() function on summarize_map_chain is essential to enable parallel processing of the chunks.

</template>
<template #vi>

Cuối cùng, ta gộp chain tách tài liệu, chain map và chain reduce thành một chain map-reduce duy nhất:

```python
map_reduce_chain = (
    text_chunks_chain #A
    | summarize_map_chain.map() #B
    | summarize_reduce_chain #C
)
```

Thiết lập này tách tài liệu đầu vào thành chunk một cách hiệu quả, tóm tắt từng chunk rồi biên soạn các bản tóm tắt đó thành bản tóm tắt cuối cùng. Hàm map() trên summarize_map_chain rất thiết yếu để cho phép xử lý song song các chunk.

</template>
</Parallel>

### <span class="hh-en">3.1.6 Map-reduce execution</span> <span class="hh-vi">3.1.6 Thực thi map-reduce</span>

<Parallel>
<template #en>

Everything is set up. Start the map-reduce summarization of the large document with this command (if you are on the OpenAI free-tier, this might fail with a 429 Rate Limit error):

```python
summary = map_reduce_chain.invoke(moby_dick_book)
```

If you run print(summary), you'll get output similar to the following:

```text
The introduction to the Project Gutenberg eBook of "Moby-Dick; or The Whale"

As Ishmael shares a bed with Queequeg, whom he initially fears to be a cannibal, the two become fast friends […]
```

</template>
<template #vi>

Mọi thứ đã sẵn sàng. Hãy khởi động quá trình tóm tắt map-reduce tài liệu lớn bằng lệnh này (nếu bạn dùng gói OpenAI miễn phí, lệnh có thể lỗi 429 Rate Limit):

```python
summary = map_reduce_chain.invoke(moby_dick_book)
```

Nếu bạn chạy print(summary), bạn sẽ được output tương tự sau:

```text
The introduction to the Project Gutenberg eBook of "Moby-Dick; or The Whale"

As Ishmael shares a bed with Queequeg, whom he initially fears to be a cannibal, the two become fast friends […]
```

</template>
</Parallel>

<CalloutBox type="note" badge="WARNING · Cảnh báo">

<Parallel compact>
<template #en>

As previously mentioned, running the map_reduce_chain will incur costs; the longer the text you wish to summarize, the higher the cost. Therefore, consider further shortening the input text (in our case, the Moby-Dick.txt ebook file) if you want to limit expenses. Additionally, ensure your OpenAI API credit balance remains positive to avoid errors such as: RateLimitError: Error code: 429 - {'error': {'message': 'You exceeded your current quota, please check your plan and billing details [...]. If necessary, log in to the OpenAI API page, navigate to Settings > Billing, and set a credit of at least \$5.

</template>
<template #vi>

Như đã nhắc, chạy map_reduce_chain sẽ tốn phí; text cần tóm tắt càng dài thì phí càng cao. Vì vậy hãy cân nhắc rút ngắn thêm text đầu vào (trong trường hợp ta là file ebook Moby-Dick.txt) nếu muốn hạn chế chi tiêu. Ngoài ra, hãy đảm bảo số dư credit OpenAI API của bạn vẫn dương để tránh các lỗi như: RateLimitError: Error code: 429 - {'error': {'message': 'You exceeded your current quota, please check your plan and billing details [...]. Nếu cần, hãy đăng nhập trang OpenAI API, vào Settings > Billing và nạp credit ít nhất \$5.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

Let's now proceed to the next use case: summarizing across documents.

</template>
<template #vi>

Giờ ta hãy sang use case tiếp theo: tóm tắt xuyên suốt nhiều tài liệu.

</template>
</Parallel>
