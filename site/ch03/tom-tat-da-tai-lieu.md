---
title: "Summarizing Across Documents"
description: "Tóm tắt đa nguồn bằng Map-Reduce và Refine, sơ đồ chọn kỹ thuật và tóm tắt chương."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tóm tắt văn bản lớn</span><span class=\"nav-en\">Summarizing Large Documents</span></span>"
  link: "/ch03/tom-tat-van-ban-lon"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tổng quan và thiết lập dự án</span><span class=\"nav-en\">Overview and Project Setup</span></span>"
  link: "/ch04/tong-quan-du-an"
---

# <span class="hh-en">Summarizing Across Documents</span> <span class="hh-vi">Tóm tắt đa tài liệu</span>

## <span class="hh-en">3.2 Summarizing across documents</span> <span class="hh-vi">3.2 Tóm tắt đa tài liệu</span>

<Parallel>
<template #en>

You can easily learn how to summarize information across various data sources, such as Wikipedia or local files in Microsoft Word, PDF, and text formats. This process, as shown in <FigRef figs="3.2">Fig. 3.2</FigRef>, is similar to the map-reduce technique used in the previous section.

</template>
<template #vi>

Bạn có thể dễ dàng học cách tóm tắt thông tin xuyên suốt nhiều nguồn dữ liệu như Wikipedia hay file cục bộ định dạng Microsoft Word, PDF và text. Quy trình này — như minh họa trong <FigRef figs="3.2">Hình 3.2</FigRef> — tương tự kỹ thuật map-reduce đã dùng ở mục trước.

</template>
</Parallel>

<figure id="fig-3-2" data-figs="3.2">
  <img src="/figs/ch03/fig-3-2.jpg" alt="Fig. 3.2 Summarizing across documents with Map-Reduce" />
  <figcaption><strong>Fig. 3.2</strong> Summarizing across documents using the Map-Reduce technique seen earlier: in this method, each document chunk undergoes a map operation to generate a summary. These individual summaries are then further condensed into a single summary through the reduce operation.<br><strong>Hình 3.2</strong> Tóm tắt đa tài liệu bằng kỹ thuật Map-Reduce đã thấy: mỗi chunk tài liệu trải qua thao tác map để sinh bản tóm tắt. Các bản tóm tắt riêng lẻ sau đó được nén tiếp thành một bản duy nhất qua thao tác reduce.</figcaption>
</figure>

<Parallel>
<template #en>

In the sequence diagram in <FigRef figs="3.2">Fig. 3.2</FigRef>, content from each raw text source is loaded into a corresponding Document instance. During the "map" operation, these Document objects are converted into individual summaries, which are then combined into a single summary during the "reduce" operation.

Next, I'll introduce you to an alternative technique called "Refine," illustrated in <FigRef figs="3.3">Fig. 3.3</FigRef>.

</template>
<template #vi>

Trong biểu đồ trình tự ở <FigRef figs="3.2">Hình 3.2</FigRef>, nội dung từ mỗi nguồn text thô được nạp vào một thực thể Document tương ứng. Trong thao tác "map", các đối tượng Document này được chuyển thành từng bản tóm tắt riêng, rồi gộp thành một bản duy nhất trong thao tác "reduce".

Tiếp theo, tôi sẽ giới thiệu với bạn một kỹ thuật khác gọi là "Refine" (mài giũa), minh họa trong <FigRef figs="3.3">Hình 3.3</FigRef>.

</template>
</Parallel>

<figure id="fig-3-3" data-figs="3.3">
  <img src="/figs/ch03/fig-3-3.jpg" alt="Fig. 3.3 Summarizing across documents with Refine" />
  <figcaption><strong>Fig. 3.3</strong> Summarizing across documents using the Refine technique: with this approach, a final summary is constructed incrementally by iteratively summarizing the combination of the current final summary and one of the document chunks. This process continues until all document chunks have been processed, resulting in the completion of the final summary.<br><strong>Hình 3.3</strong> Tóm tắt đa tài liệu bằng kỹ thuật Refine: bản tóm tắt cuối được dựng dần bằng cách tóm tắt lặp đi lặp lại sự kết hợp giữa bản tóm tắt hiện tại với từng chunk tài liệu. Quá trình tiếp diễn tới khi mọi chunk đều được xử lý, cho ra bản tóm tắt cuối hoàn chỉnh.</figcaption>
</figure>

<Parallel>
<template #en>

In this method, you progressively build the final summary by refining it with each step. Each document is sent to the LLM for summarization, along with the current draft of the summary. This continues until all documents are processed, leading to the final summary. Map-reduce works well for summarizing large volumes of text, where some content loss is acceptable to manage the processing load. In contrast, the refine technique is better when you want to ensure that the essence of each part is fully captured in the final summary.

</template>
<template #vi>

Với phương pháp này, bạn dựng dần bản tóm tắt cuối bằng cách mài giũa nó qua từng bước. Mỗi tài liệu được gửi cho LLM để tóm tắt, kèm theo bản nháp hiện tại của bản tóm tắt. Việc này tiếp diễn tới khi mọi tài liệu đều được xử lý, cho ra bản tóm tắt cuối cùng. Map-reduce hợp với tóm tắt khối lượng text lớn, nơi hao hụt chút nội dung là chấp nhận được để xoay xở tải xử lý. Ngược lại, kỹ thuật refine tốt hơn khi bạn muốn đảm bảo tinh túy của từng phần đều được giữ trọn trong bản tóm tắt cuối.

</template>
</Parallel>

### <span class="hh-en">3.2.1 Creating a list of Document objects</span> <span class="hh-vi">3.2.1 Tạo danh sách đối tượng Document</span>

<Parallel>
<template #en>

When summarizing a large document, you typically start by breaking it into smaller chunks, treating each chunk as a separate document. In this case, we're beginning with a set of existing documents, so there's no need to split anything. How you create each Document object will depend on the source of the text. I'll show you how to summarize content from four different sources: a Wikipedia page and a set of files in various formats (txt, docx, PDF) stored in a local folder. All the content is related to Paestum, a Greek colony on the Cilento coast in southern Italy around 500 BC. You'll use the appropriate DocumentLoader for each data source, selecting from the many options introduced earlier in section 1.6 on LangChain's Document object model.

</template>
<template #vi>

Khi tóm tắt một tài liệu lớn, bạn thường bắt đầu bằng việc tách nó thành các chunk nhỏ hơn, coi mỗi chunk như một tài liệu riêng. Trong trường hợp này ta bắt đầu từ một tập tài liệu có sẵn nên không cần tách gì cả. Cách tạo mỗi đối tượng Document sẽ tùy vào nguồn của text. Tôi sẽ chỉ bạn tóm tắt nội dung từ bốn nguồn khác nhau: một trang Wikipedia và một bộ file nhiều định dạng (txt, docx, PDF) lưu trong thư mục cục bộ. Mọi nội dung đều xoay quanh Paestum — thuộc địa Hy Lạp trên bờ biển Cilento miền nam nước Ý khoảng năm 500 TCN. Bạn sẽ dùng DocumentLoader phù hợp cho từng nguồn dữ liệu, chọn trong nhiều lựa chọn đã giới thiệu ở mục 1.6 về mô hình đối tượng Document của LangChain.

</template>
</Parallel>

### <span class="hh-en">3.2.2 Wikipedia content</span> <span class="hh-vi">3.2.2 Nội dung Wikipedia</span>

<Parallel>
<template #en>

Let's begin with the Wikipedia content. While you can create a document from web-based data content using the WebBaseLoader, specific loaders are customized to retrieve content from particular websites, such as the IMSDbLoader for the Internet Movie Script Database (IMSDb) website, the AZLyricsLoader for the AZ Lyrics website, and the WikipediaLoader for the Wikipedia website.

Firstly, install the package for the loaders, including the ones for Docx2txtLoader (for Word files) and the PyPDFLoader (for PDFs). You can install them all at once to avoid stopping and restarting the Jupyter notebook multiple times. Alternatively, you can open a separate OS shell and install the packages there after activating your virtual environment:

```powershell
(env_ch03) C:\Github\Building-llm-applications\ch03>pip install wikipedia docx2txt pypdf
```

If you cloned the repository from Github and run pip install -r requirements.txt after activating the virtual environment, all the required packages should already be installed.

Once everything is installed, start the Jupyter notebook as usual:

```powershell
(env_ch03) C:\Github\Building-llm-applications\ch03>jupyter notebook
```

Now, import the content from the Paestum Wikipedia page:

```python
from langchain.document_loaders import WikipediaLoader

wikipedia_loader = WikipediaLoader(query="Paestum", load_max_docs=2)
wikipedia_docs = wikipedia_loader.load()
```

</template>
<template #vi>

Hãy bắt đầu với nội dung Wikipedia. Dù bạn có thể tạo document từ dữ liệu web bằng WebBaseLoader, vẫn có các loader chuyên biệt để lấy nội dung từ từng website cụ thể như IMSDbLoader cho website Internet Movie Script Database (IMSDb), AZLyricsLoader cho website AZ Lyrics, và WikipediaLoader cho website Wikipedia.

Trước hết, hãy cài gói cho các loader, gồm cả gói cho Docx2txtLoader (file Word) và PyPDFLoader (file PDF). Bạn có thể cài tất cả một lượt để khỏi phải dừng rồi khởi động lại Jupyter notebook nhiều lần. Hoặc bạn mở một shell hệ điều hành riêng và cài các gói ở đó sau khi kích hoạt môi trường ảo:

```powershell
(env_ch03) C:\Github\Building-llm-applications\ch03>pip install wikipedia docx2txt pypdf
```

Nếu bạn đã clone repository từ Github và chạy pip install -r requirements.txt sau khi kích hoạt môi trường ảo, mọi gói cần thiết hẳn đã được cài.

Cài xong mọi thứ, hãy khởi động Jupyter notebook như thường lệ:

```powershell
(env_ch03) C:\Github\Building-llm-applications\ch03>jupyter notebook
```

Giờ hãy import nội dung từ trang Wikipedia Paestum:

```python
from langchain.document_loaders import WikipediaLoader

wikipedia_loader = WikipediaLoader(query="Paestum", load_max_docs=2)
wikipedia_docs = wikipedia_loader.load()
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

The WikipediaLoader may load content from other Wikipedia hyperlinks referenced in the requested article. For example, the Paestum article references the National Archeological Museum of Paestum, the Lucania region, Lucanians, and the temples of Hera and Athena, resulting in additional content loaded. Thus, it returns a Document list rather than a single Document object. I've set the maximum number of documents returned to 2 to save on summarization costs, but you can adjust it as needed.

</template>
<template #vi>

WikipediaLoader có thể nạp cả nội dung từ các siêu liên kết Wikipedia khác được dẫn trong bài yêu cầu. Ví dụ, bài Paestum dẫn tới Bảo tàng Khảo cổ Quốc gia Paestum, vùng Lucania, người Lucan, cùng các đền Hera và Athena, nên nội dung nạp về sẽ dôi thêm. Do đó nó trả về một danh sách Document chứ không phải một đối tượng Document duy nhất. Tôi đã đặt số tài liệu trả về tối đa là 2 để tiết kiệm chi phí tóm tắt, nhưng bạn có thể chỉnh lại tùy nhu cầu.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">3.2.3 File based content</span> <span class="hh-vi">3.2.3 Nội dung từ file</span>

<Parallel>
<template #en>

To get started, download or pull the Paestum folder from GitHub and place it in your local ch03 directory (if you didn't clone the entire repository). The Paestum subfolder within ch03 contains three files:

- Paestum-Britannica.docx: Content sourced from the Encyclopedia Britannica website.
- PaestumRevisited.pdf: An excerpt from "Paestum Revisited," a master thesis submitted at Stockholm University. The extract comprises only 4 pages, but you have the option to use the full document located in the same folder (PaestumRevisited-StocholmsUniversitet.pdf).
- Paestum-Encyclopedia.txt: Content taken from Encyclopedia.com.

Below is the process to load these files into corresponding documents:

```python
from langchain.document_loaders import Docx2txtLoader
from langchain.document_loaders import PyPDFLoader
from langchain.document_loaders import TextLoader

word_loader = Docx2txtLoader("Paestum/Paestum-Britannica.docx")
word_docs = word_loader.load()

pdf_loader = PyPDFLoader("Paestum/PaestumRevisited.pdf")
pdf_docs = pdf_loader.load()

txt_loader = TextLoader("Paestum/Paestum-Encyclopedia.txt")
txt_docs = txt_loader.load()
```

The document variables (word_docs, pdf_docs, txt_docs) are in plural mode because a loader always returns a list of documents, even if the list contains only one item.

</template>
<template #vi>

Để bắt đầu, hãy tải hoặc pull thư mục Paestum từ GitHub rồi đặt vào thư mục ch03 trên máy bạn (nếu bạn không clone cả repository). Thư mục con Paestum trong ch03 chứa ba file:

- Paestum-Britannica.docx: Nội dung lấy từ website Encyclopedia Britannica.
- PaestumRevisited.pdf: Trích đoạn từ "Paestum Revisited" — luận văn thạc sĩ nộp tại Đại học Stockholm. Trích đoạn chỉ gồm 4 trang, nhưng bạn có thể dùng toàn văn nằm cùng thư mục (PaestumRevisited-StocholmsUniversitet.pdf).
- Paestum-Encyclopedia.txt: Nội dung lấy từ Encyclopedia.com.

Dưới đây là quy trình nạp các file này thành document tương ứng:

```python
from langchain.document_loaders import Docx2txtLoader
from langchain.document_loaders import PyPDFLoader
from langchain.document_loaders import TextLoader

word_loader = Docx2txtLoader("Paestum/Paestum-Britannica.docx")
word_docs = word_loader.load()

pdf_loader = PyPDFLoader("Paestum/PaestumRevisited.pdf")
pdf_docs = pdf_loader.load()

txt_loader = TextLoader("Paestum/Paestum-Encyclopedia.txt")
txt_docs = txt_loader.load()
```

Các biến document (word_docs, pdf_docs, txt_docs) ở dạng số nhiều vì loader luôn trả về một danh sách document, ngay cả khi danh sách chỉ chứa một mục.

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

You may have noticed the direct creation of a Document object from Paestum-Encyclopedia.txt using a TextLoader. You might wonder why the Moby-Dick.txt file was read with the Python file reader previously. The reason is that in that case, the intention was to split the content into a specific number of tokens to fit the LLM prompt, requiring manual creation of a Document for each.

</template>
<template #vi>

Bạn có thể để ý rằng đối tượng Document được tạo thẳng từ Paestum-Encyclopedia.txt bằng TextLoader. Bạn hẳn thắc mắc sao trước đó file Moby-Dick.txt lại đọc bằng trình đọc file của Python. Lý do là trong trường hợp đó, ý đồ là chia nội dung theo đúng số token để vừa prompt của LLM, nên cần tự tạo Document cho từng phần.

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">3.2.4 Creating the Document list</span> <span class="hh-vi">3.2.4 Tạo danh sách Document</span>

<Parallel>
<template #en>

You can now merge all the documents from various sources into a single Document list:

```python
all_docs = wikipedia_docs + word_docs + pdf_docs + txt_docs
```

With everything compiled, you're ready to summarize the content using the "refine" technique. Before you move forward, take a moment to check out the sidebar on Document Loaders for alternative ways to create your document list.

</template>
<template #vi>

Giờ bạn có thể gộp mọi tài liệu từ các nguồn thành một danh sách Document duy nhất:

```python
all_docs = wikipedia_docs + word_docs + pdf_docs + txt_docs
```

Đã gom đủ mọi thứ, bạn sẵn sàng tóm tắt nội dung bằng kỹ thuật "refine". Trước khi đi tiếp, hãy dành chút thời gian xem hộp hướng dẫn về Document Loader để biết thêm cách tạo danh sách document.

</template>
</Parallel>

<CalloutBox type="note" badge="Document Loaders · Bộ nạp Document">

<Parallel compact>
<template #en>

While the sections above have introduced document loaders for specific data sources, I encourage you to explore the UnstructuredLoader as well. It enables you to import content from various file types, including Word, PDF, and txt files, among others.

Another option is the DirectoryLoader, which utilizes the UnstructuredLoader internally. It allows you to load content from files of different formats located in the same folder in a single operation.

As an exercise, I recommend recreating the documents from the Word, PDF, and txt Paestum content using either the UnstructuredLoader or the DirectoryLoader. If you choose to do so, you'll need to install the related package and refer to the documentation on the LangChain website:

```powershell
pip install "unstructured[all-docs]"
```

The LangChain framework provides numerous loaders for retrieving content from diverse data sources. I highly encourage you to explore the list and experiment with any loaders that pique your interest:

https://python.langchain.com/docs/integrations/document_loaders

</template>
<template #vi>

Dù các mục trên đã giới thiệu document loader cho từng nguồn dữ liệu cụ thể, tôi vẫn khuyến khích bạn khám phá thêm UnstructuredLoader. Nó cho phép import nội dung từ nhiều loại file như Word, PDF và txt.

Một lựa chọn khác là DirectoryLoader vốn dùng UnstructuredLoader bên trong. Nó cho phép nạp nội dung từ các file khác định dạng nằm cùng thư mục chỉ trong một thao tác.

Như một bài tập, tôi gợi ý bạn tái tạo các document từ nội dung Paestum dạng Word, PDF và txt bằng UnstructuredLoader hoặc DirectoryLoader. Nếu làm vậy, bạn cần cài gói liên quan và tham khảo tài liệu trên website LangChain:

```powershell
pip install "unstructured[all-docs]"
```

Framework LangChain có vô số loader để lấy nội dung từ nhiều nguồn dữ liệu khác nhau. Tôi rất khuyến khích bạn khám phá danh sách và thử nghiệm bất kỳ loader nào khiến bạn tò mò:

https://python.langchain.com/docs/integrations/document_loaders

</template>
</Parallel>

</CalloutBox>

### <span class="hh-en">3.2.5 Progressively refining the final summary</span> <span class="hh-vi">3.2.5 Tinh chỉnh dần bản tóm tắt cuối</span>

<Parallel>
<template #en>

Now that everything is set up, you can create a chain to generate the final summary step by step. Begin by importing the necessary modules:

```python
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
import getpass
```

Next, capture the OPENAI_API_KEY and set up the LLM model as before:

```python
OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

```python
llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,model_name="gpt-4o-mini")
```

Now, define the chain, with related prompt, for summarizing individual documents:

```python
doc_summary_template = """Write a concise summary of the following text:
{text}
DOC SUMMARY:"""
doc_summary_prompt = PromptTemplate.from_template(doc_summary_template)

doc_summary_chain = doc_summary_prompt | llm
```

Next, set up the chain for refining the summary by iteratively combining the current summary with the summary of an additional document:

```python
refine_summary_template = """
You must produce a final summary from the current refined summary
which has been generated so far and from the content of an additional document.
This is the current refined summary generated so far: {current_refined_summary}
This is the content of the additional document: {text}
Only use the content of the additional document if it is useful,
otherwise return the current full summary as it is."""

refine_summary_prompt = PromptTemplate.from_template(refine_summary_template)

refine_chain = refine_summary_prompt | llm | StrOutputParser()
```

Finally, define a function that loops over each document, summarizes it using the doc_summary_chain, and refines the overall summary using the refine_chain:

```python
def refine_summary(docs):

    intermediate_steps = []
    current_refined_summary = ''
    for doc in docs:
        intermediate_step = \
            {"current_refined_summary": current_refined_summary,
             "text": doc.page_content}
        intermediate_steps.append(intermediate_step)

        current_refined_summary = refine_chain.invoke(intermediate_step)

    return {"final_summary": current_refined_summary,
            "intermediate_steps": intermediate_steps}
```

You can now start the summarization process by calling refine_summary() on your prepared document list:

```python
full_summary = refine_summary(all_docs)
```

Printing the full_summary object will show the final summary under final_summary and the intermediate steps under intermediate_steps. Although the results steps are shortened for convenience, I encourage you to observe how the summary evolves at each stage:

```python
print(full_summary )
```

Here is an excerpt from the output:

```text
{'final_summary': "**Final Summary:**\n\nPaestum, an ancient Greek city located in southern Italy, […]"}
```

We have covered a few summarization techniques, so let's pause briefly to reflect on what we have learnt.

</template>
<template #vi>

Giờ mọi thứ đã sẵn sàng, bạn có thể tạo chain để sinh bản tóm tắt cuối từng bước. Hãy bắt đầu bằng việc import các mô-đun cần thiết:

```python
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
import getpass
```

Tiếp theo, hãy lấy OPENAI_API_KEY và thiết lập mô hình LLM như trước:

```python
OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

```python
llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY,model_name="gpt-4o-mini")
```

Giờ hãy định nghĩa chain — kèm prompt liên quan — để tóm tắt từng tài liệu:

```python
doc_summary_template = """Write a concise summary of the following text:
{text}
DOC SUMMARY:"""
doc_summary_prompt = PromptTemplate.from_template(doc_summary_template)

doc_summary_chain = doc_summary_prompt | llm
```

Tiếp theo, hãy dựng chain mài giũa bản tóm tắt bằng cách kết hợp lặp đi lặp lại bản tóm tắt hiện tại với bản tóm tắt của thêm một tài liệu:

```python
refine_summary_template = """
You must produce a final summary from the current refined summary
which has been generated so far and from the content of an additional document.
This is the current refined summary generated so far: {current_refined_summary}
This is the content of the additional document: {text}
Only use the content of the additional document if it is useful,
otherwise return the current full summary as it is."""

refine_summary_prompt = PromptTemplate.from_template(refine_summary_template)

refine_chain = refine_summary_prompt | llm | StrOutputParser()
```

Cuối cùng, hãy định nghĩa một hàm lặp qua từng tài liệu, tóm tắt nó bằng doc_summary_chain rồi mài giũa bản tóm tắt chung bằng refine_chain:

```python
def refine_summary(docs):

    intermediate_steps = []
    current_refined_summary = ''
    for doc in docs:
        intermediate_step = \
            {"current_refined_summary": current_refined_summary,
             "text": doc.page_content}
        intermediate_steps.append(intermediate_step)

        current_refined_summary = refine_chain.invoke(intermediate_step)

    return {"final_summary": current_refined_summary,
            "intermediate_steps": intermediate_steps}
```

Giờ bạn có thể khởi động quá trình tóm tắt bằng cách gọi refine_summary() trên danh sách tài liệu đã chuẩn bị:

```python
full_summary = refine_summary(all_docs)
```

In đối tượng full_summary sẽ cho thấy bản tóm tắt cuối ở final_summary và các bước trung gian ở intermediate_steps. Dù các bước kết quả đã rút gọn cho tiện, tôi vẫn khuyến khích bạn quan sát bản tóm tắt tiến hóa ra sao qua từng giai đoạn:

```python
print(full_summary )
```

Dưới đây là trích đoạn output:

```text
{'final_summary': "**Final Summary:**\n\nPaestum, an ancient Greek city located in southern Italy, […]"}
```

Ta đã bao quát vài kỹ thuật tóm tắt, vậy hãy dừng một nhịp để ngẫm lại những gì đã học.

</template>
</Parallel>

## <span class="hh-en">3.3 Summarization flowchart</span> <span class="hh-vi">3.3 Lưu đồ tóm tắt</span>

<Parallel>
<template #en>

To wrap up this chapter, I've included a flowchart to help you choose the most appropriate summarization technique for your specific needs:

</template>
<template #vi>

Để khép lại chương này, tôi đưa vào một sơ đồ luồng (flowchart) giúp bạn chọn kỹ thuật tóm tắt phù hợp nhất với nhu cầu cụ thể:

</template>
</Parallel>

<figure id="fig-3-4" data-figs="3.4">
  <img src="/figs/ch03/fig-3-4.jpg" alt="Fig. 3.4 Summarization flowchart" />
  <figcaption><strong>Fig. 3.4</strong> Summarization flowchart. This flowchart guides you in selecting the right summarization approach based on whether you need to summarize multiple unrelated documents and whether the input text fits within the context window.<br><strong>Hình 3.4</strong> Sơ đồ chọn kỹ thuật tóm tắt. Sơ đồ này dẫn bạn chọn đúng cách tóm tắt dựa trên việc bạn có cần tóm tắt nhiều tài liệu không liên quan không và text đầu vào có vừa context window không.</figcaption>
</figure>

<Parallel>
<template #en>

As shown in the flowchart in <FigRef figs="3.4">Fig. 3.4</FigRef>, the first key decision is whether you're summarizing one or multiple documents. If it's just one document and it fits within the context window, you can "stuff" the entire document into a single prompt for summarization. If it doesn't fit, use the map-reduce method. For multiple documents, if they all fit within the context window, you can also stuff them into a single prompt. If not, use map-reduce for a large number of documents, or the refine technique if you want to ensure the core of each document is included in the final summary.

</template>
<template #vi>

Như sơ đồ trong <FigRef figs="3.4">Hình 3.4</FigRef> cho thấy, quyết định then chốt đầu tiên là bạn đang tóm tắt một hay nhiều tài liệu. Nếu chỉ một tài liệu mà vừa context window, bạn có thể "nhồi" (stuff) cả tài liệu vào một prompt duy nhất để tóm tắt. Nếu không vừa, hãy dùng phương pháp map-reduce. Với nhiều tài liệu, nếu tất cả vừa context window, bạn cũng có thể nhồi chúng vào một prompt duy nhất. Nếu không, hãy dùng map-reduce cho số lượng tài liệu lớn, hoặc kỹ thuật refine nếu muốn đảm bảo cốt lõi của từng tài liệu đều có mặt trong bản tóm tắt cuối.

</template>
</Parallel>

## <span class="hh-en">3.4 Summary</span> <span class="hh-vi">3.4 Tổng kết</span>

<Parallel>
<template #en>

- Summarization is a great starting point for building LLM applications due to its straightforwardness.
- The choice of technique depends on whether you're summarizing a single document or multiple documents and if the text fits within the context window.
- Typically, the first step in summarization involves loading each raw text source into a LangChain Document object.
- For many summarization tasks, a map-reduce approach is effective. This method summarizes each document or chunk individually in the "map" stage, then combines these summaries in the "reduce" stage to create a final summary.
- When summarizing multiple documents, load each document with the appropriate loader, summarize them individually, and progressively refine the summary by integrating each document's summary until all are included.
- Map-reduce is suited for large text summaries where some content loss is acceptable to handle the processing load, while the refine technique ensures the essence of each part is fully retained in the final summary.

</template>
<template #vi>

- Tóm tắt là điểm khởi đầu tuyệt vời để xây ứng dụng LLM nhờ tính thẳng tuột của nó.
- Việc chọn kỹ thuật tùy vào việc bạn tóm tắt một hay nhiều tài liệu và text có vừa context window không.
- Thông thường, bước đầu tóm tắt là nạp mỗi nguồn text thô vào một đối tượng Document của LangChain.
- Với nhiều tác vụ tóm tắt, cách tiếp cận map-reduce rất hiệu quả. Phương pháp này tóm tắt từng tài liệu hay chunk riêng lẻ ở giai đoạn "map", rồi gộp các bản tóm tắt ở giai đoạn "reduce" thành bản tóm tắt cuối cùng.
- Khi tóm tắt nhiều tài liệu, hãy nạp mỗi tài liệu bằng loader phù hợp, tóm tắt từng cái riêng, rồi mài giũa dần bản tóm tắt bằng cách tích hợp bản tóm tắt của từng tài liệu cho tới khi đủ tất cả.
- Map-reduce hợp với tóm tắt text lớn nơi hao hụt chút nội dung là chấp nhận được để xoay xở tải xử lý, còn kỹ thuật refine đảm bảo tinh túy của từng phần được giữ trọn trong bản tóm tắt cuối.

</template>
</Parallel>
