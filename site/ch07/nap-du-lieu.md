---
title: "Vector Store Content Ingestion"
description: "Nạp đa nguồn vào Chroma, truy vấn trực tiếp và dựng chain RAG LangChain."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình đối tượng</span><span class=\"nav-en\">Object Model</span></span>"
  link: "/ch07/mo-hinh-doi-tuong"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bộ nhớ hội thoại</span><span class=\"nav-en\">Chatbot Memory</span></span>"
  link: "/ch07/bo-nho-hoi-thoai"
---

# <span class="hh-en">Vector Store Content Ingestion</span> <span class="hh-vi">Nạp nội dung vào vector store</span>

## <span class="hh-en">7.2 Vector Store Content Ingestion</span> <span class="hh-vi">7.2 Nạp nội dung vào kho vector</span>

<Parallel>
<template #en>

Before querying your documents, you must store them in a vector database. To make it more interesting, we'll import content about Paestum from various sources and in different formats, rather than just using the small Britannica article on Paestum as before.

First, install the required packages for loading, splitting documents, and creating embeddings. We'll use the open-source embeddings model from the sentence-transformers package, which includes the Chroma embeddings model all-MiniLM-L6-v2. This helps save on costs, but feel free to use the OpenAI embeddings model if cost isn't an issue.

Open a new OS shell, navigate to the folder for this chapter, create and activate the virtual environment for Chapter 7, and install the required packages (as usual, if you have cloned the repository from Github you can install the packages with pip install -r requirements.txt instead, after activating the virtual environment):

```powershell
C:\Github\building-llm-applications\ch07>python -m venv env_ch07
C:\Github\building-llm-applications\ch07>.\env_ch07\Scripts\activate
(env_ch07) C:\Github\building-llm-applications\ch07>pip install wikipedia docx2txt pypdf
```

Once the installation is complete, start a Jupyter notebook, as usual:

```powershell
(env_ch07) C:\Github\building-llm-applications\ch07>jupyter notebook
```

Create a new notebook with File > New > Notebook, give it a name (e.g., ch07-QA_across_documents), and save it.

Import the necessary libraries on the notebook:

```python
from langchain_community.document_loaders import WikipediaLoader, Docx2txtLoader, PyPDFLoader, TextLoader

from langchain_chroma import Chroma
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
```

Capture the OpenAI API key as usual:

```python
import getpass
OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

</template>
<template #vi>

Trước khi truy vấn tài liệu, bạn phải lưu chúng trong cơ sở dữ liệu vector. Cho thú vị hơn, ta sẽ nhập nội dung về Paestum từ nhiều nguồn và định dạng khác nhau, thay vì chỉ dùng bài Britannica ngắn về Paestum như trước.

Trước hết, hãy cài các gói cần thiết để nạp, tách tài liệu và tạo embedding. Ta sẽ dùng embedding model mã nguồn mở từ gói sentence-transformers — gồm embedding model all-MiniLM-L6-v2 của Chroma. Việc này giúp tiết kiệm chi phí, nhưng nếu chi phí không thành vấn đề bạn cứ dùng embedding model của OpenAI.

Hãy mở một shell hệ điều hành mới, di chuyển tới thư mục của chương này, tạo và kích hoạt môi trường ảo cho chương 7, rồi cài các gói cần thiết (như thường lệ, nếu bạn đã clone repository từ Github thì có thể cài các gói bằng pip install -r requirements.txt sau khi kích hoạt môi trường ảo):

```powershell
C:\Github\building-llm-applications\ch07>python -m venv env_ch07
C:\Github\building-llm-applications\ch07>.\env_ch07\Scripts\activate
(env_ch07) C:\Github\building-llm-applications\ch07>pip install wikipedia docx2txt pypdf
```

Cài xong, hãy khởi động Jupyter notebook như thường lệ:

```powershell
(env_ch07) C:\Github\building-llm-applications\ch07>jupyter notebook
```

Hãy tạo notebook mới bằng File > New > Notebook, đặt tên (ví dụ ch07-QA_across_documents) rồi lưu lại.

Hãy import các thư viện cần thiết trong notebook:

```python
from langchain_community.document_loaders import WikipediaLoader, Docx2txtLoader, PyPDFLoader, TextLoader

from langchain_chroma import Chroma
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
```

Hãy lấy OpenAI API key như thường lệ:

```python
import getpass
OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

</template>
</Parallel>

### <span class="hh-en">7.2.1 Splitting and Storing the Documents</span> <span class="hh-vi">7.2.1 Chia nhỏ và lưu tài liệu</span>

<Parallel>
<template #en>

To make the content more searchable:

1. Split each document into chunks of about 500 characters. You can add overlap, usually around 10%, but for now, set the overlap to 0. The size of chunks and overlap considerations will be covered in Chapter 8 on advanced indexing techniques;
2. calculate the embeddings of the document chunks and store them in the Chroma vector database.

Instantiate the splitter, embeddings model, and vector database client as follows:

```python
text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=0)
embeddings_model = OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY)
vector_db = Chroma("tourist_info", embeddings_model)
```

Process each document by loading it, splitting it into chunks, and storing the chunks with the related embeddings into the vector database:

```python
wikipedia_loader = WikipediaLoader(query="Paestum")
wikipedia_chunks = text_splitter.split_documents(wikipedia_loader.load())
vector_db.add_documents(wikipedia_chunks)
```

Once the content has been split and stored in the vector database, you will see an output similar to this:

```python
['d3197373-7df1-4c24-8a0a-0145c176042c',
'435add06-6b85-421a-8ad8-be88b7defe08',
'7fbd7575-5f56-4fed-9642-34f587325699',
'6a798aca-9dcb-433c-b0d3-196acfd83b0e',
…
]
```

</template>
<template #vi>

Để nội dung dễ tìm hơn:

1. Hãy chia mỗi tài liệu thành các chunk khoảng 500 ký tự. Bạn có thể thêm overlap (chồng lấn) thường khoảng 10%, nhưng trước mắt hãy đặt overlap là 0. Việc cân nhắc kích thước chunk và overlap sẽ được bàn ở chương 8 về kỹ thuật đánh chỉ mục nâng cao;
2. tính embedding của các chunk tài liệu rồi lưu chúng vào cơ sở dữ liệu vector Chroma.

Hãy khởi tạo splitter, embedding model và vector database client như sau:

```python
text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=0)
embeddings_model = OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY)
vector_db = Chroma("tourist_info", embeddings_model)
```

Hãy xử lý mỗi tài liệu bằng cách nạp nó, chia thành chunk rồi lưu các chunk cùng embedding liên quan vào cơ sở dữ liệu vector:

```python
wikipedia_loader = WikipediaLoader(query="Paestum")
wikipedia_chunks = text_splitter.split_documents(wikipedia_loader.load())
vector_db.add_documents(wikipedia_chunks)
```

Khi nội dung đã được chia và lưu trong cơ sở dữ liệu vector, bạn sẽ thấy output tương tự thế này:

```python
['d3197373-7df1-4c24-8a0a-0145c176042c',
'435add06-6b85-421a-8ad8-be88b7defe08',
'7fbd7575-5f56-4fed-9642-34f587325699',
'6a798aca-9dcb-433c-b0d3-196acfd83b0e',
…
]
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

The WikipediaLoader also loads content from other Wikipedia hyperlinks referenced in the requested article. For example, the Paestum article references the National Archaeological Museum of Paestum, the Lucania region, Lucanians, and the temples of Hera and Athena. As a result, it will load these related articles, providing more content than you might expect.

</template>
<template #vi>

WikipediaLoader cũng nạp cả nội dung từ các siêu liên kết Wikipedia khác được dẫn trong bài yêu cầu. Ví dụ, bài Paestum dẫn tới Bảo tàng Khảo cổ Quốc gia Paestum, vùng Lucania, người Lucan cùng các đền Hera và Athena. Nhờ đó nó sẽ nạp cả các bài liên quan, cho nhiều nội dung hơn bạn tưởng.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

For other document formats:

```python
word_loader = Docx2txtLoader("Paestum/Paestum-Britannica.docx")
word_chunks = text_splitter.split_documents(word_loader.load())
vector_db.add_documents(word_chunks)

pdf_loader = PyPDFLoader("Paestum/PaestumRevisited.pdf")
pdf_chunks = text_splitter.split_documents(pdf_loader.load())
vector_db.add_documents(pdf_chunks)

txt_loader = TextLoader("Paestum/Paestum-Encyclopedia.txt")
txt_chunks = text_splitter.split_documents(txt_loader.load())
vector_db.add_documents(txt_chunks)
```

</template>
<template #vi>

Với các định dạng tài liệu khác:

```python
word_loader = Docx2txtLoader("Paestum/Paestum-Britannica.docx")
word_chunks = text_splitter.split_documents(word_loader.load())
vector_db.add_documents(word_chunks)

pdf_loader = PyPDFLoader("Paestum/PaestumRevisited.pdf")
pdf_chunks = text_splitter.split_documents(pdf_loader.load())
vector_db.add_documents(pdf_chunks)

txt_loader = TextLoader("Paestum/Paestum-Encyclopedia.txt")
txt_chunks = text_splitter.split_documents(txt_loader.load())
vector_db.add_documents(txt_chunks)
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

If you prefer, you can process the full PaestumRevisited-StockholmsUniversitet.pdf document instead of its shorter version, PaestumRevisited.pdf. This will take considerably longer, but it will provide information for a wider range of questions.

</template>
<template #vi>

Nếu thích, bạn có thể xử lý toàn văn PaestumRevisited-StockholmsUniversitet.pdf thay vì bản rút gọn PaestumRevisited.pdf. Việc này sẽ tốn thời gian hơn đáng kể nhưng sẽ cho thông tin về nhiều câu hỏi hơn.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

**Removing duplication**

You might have noticed that the code above has a lot of duplication. Let's extract some common functionality into a function:

```python
def split_and_import(loader):
    chunks = text_splitter.split_documents(loader.load())
    vector_db.add_documents(chunks)
    print(f"Ingested chunks created by {loader}")
```

Now you can call this function after instantiating each loader, as shown in Listing 7.1:

**Listing 7.1 Refactored ingestion of different file types**

```python
wikipedia_loader = WikipediaLoader(query="Paestum")
split_and_import(wikipedia_loader)

word_loader = Docx2txtLoader("Paestum/Paestum-Britannica.docx")
split_and_import(word_loader)

pdf_loader = PyPDFLoader("Paestum/PaestumRevisited.pdf")
split_and_import(pdf_loader)

txt_loader = TextLoader("Paestum/Paestum-Encyclopedia.txt")
split_and_import(txt_loader)
```

After running this code, you will see output like this:

```python
Ingested chunks created by <langchain_community.document_loaders.wikipedia.WikipediaLoader object at 0x…>
Ingested chunks created by [… SHORTENED]
```

</template>
<template #vi>

**Gỡ trùng lặp**

Bạn có thể nhận ra code trên trùng lặp nhiều. Ta hãy tách chức năng chung thành một hàm:

```python
def split_and_import(loader):
    chunks = text_splitter.split_documents(loader.load())
    vector_db.add_documents(chunks)
    print(f"Ingested chunks created by {loader}")
```

Giờ bạn có thể gọi hàm này sau khi khởi tạo mỗi loader như trong liệt kê 7.1:

**Liệt kê 7.1 Nạp gọn các loại file khác nhau**

```python
wikipedia_loader = WikipediaLoader(query="Paestum")
split_and_import(wikipedia_loader)

word_loader = Docx2txtLoader("Paestum/Paestum-Britannica.docx")
split_and_import(word_loader)

pdf_loader = PyPDFLoader("Paestum/PaestumRevisited.pdf")
split_and_import(pdf_loader)

txt_loader = TextLoader("Paestum/Paestum-Encyclopedia.txt")
split_and_import(txt_loader)
```

Chạy xong code này, bạn sẽ thấy output dạng này:

```python
Ingested chunks created by <langchain_community.document_loaders.wikipedia.WikipediaLoader object at 0x…>
Ingested chunks created by [… SHORTENED]
```

</template>
</Parallel>

### <span class="hh-en">7.2.2 Ingesting Multiple Documents from a Folder</span> <span class="hh-vi">7.2.2 Nạp nhiều tài liệu từ một thư mục</span>

<Parallel>
<template #en>

I have just shown you how to ingest different types of documents (web, MS Word, PDF, txt) using a specialized document loader for each type. This approach works fine for a few documents, but if you need to load many documents, a more efficient method is needed. After placing all the documents in a folder (e.g., /CilentoTouristInfo), there are a couple of ways to achieve this:

1. Iterating over the files in the folder and calling the relevant loader.
2. Using the purpose-built DirectoryLoader.

Let's explore both approaches.

**Iterating over all files in a folder**

You can ingest all the files located in a folder into a vector store by iterating over the files, identifying the file type, and using the relevant loader as described in the previous section. Before iterating over the files, create a loader factory as shown below:

**Listing 7.2 Loader factory: instantiating the relevant extension-specific loader**

```python
loader_classes = {
    'docx': WordLoader,
    'pdf': PdfLoader,
    'txt': TxtLoader
}

import os

def get_loader(filename):
    _, file_extension = os.path.splitext(filename)
    file_extension = file_extension.lstrip('.')

    loader_class = loader_classes.get(file_extension)

    if loader_class:
        return loader_class(filename)
    else:
        raise ValueError(f"No loader available for file extension '{file_extension}'")
```

</template>
<template #vi>

Tôi vừa chỉ bạn cách nạp các loại tài liệu khác nhau (web, MS Word, PDF, txt) bằng một document loader chuyên biệt cho từng loại. Cách này ổn với vài tài liệu, nhưng nếu cần nạp nhiều tài liệu thì cần phương pháp hiệu quả hơn. Sau khi đặt mọi tài liệu vào một thư mục (ví dụ /CilentoTouristInfo), có vài cách để làm:

1. Lặp qua các file trong thư mục rồi gọi loader liên quan.
2. Dùng DirectoryLoader dựng sẵn cho mục đích này.

Ta hãy khám phá cả hai cách.

**Lặp qua mọi file trong thư mục**

Bạn có thể nạp mọi file trong một thư mục vào vector store bằng cách lặp qua các file, nhận diện loại file rồi dùng loader liên quan như mô tả ở mục trước. Trước khi lặp qua các file, hãy tạo một loader factory (nhà máy loader) như dưới đây:

**Liệt kê 7.2 Loader factory: khởi tạo loader chuyên theo đuôi mở rộng**

```python
loader_classes = {
    'docx': WordLoader,
    'pdf': PdfLoader,
    'txt': TxtLoader
}

import os

def get_loader(filename):
    _, file_extension = os.path.splitext(filename)
    file_extension = file_extension.lstrip('.')

    loader_class = loader_classes.get(file_extension)

    if loader_class:
        return loader_class(filename)
    else:
        raise ValueError(f"No loader available for file extension '{file_extension}'")
```

</template>
</Parallel>

<CalloutBox type="note" badge="Exercise · Bài tập">

<Parallel compact>
<template #en>

I leave you with an exercise to iterate over the files in /CilentoTouristInfo and load them into the vector store using get_loader() and split_and_import(). If you're unsure, check the section "Ingesting Multiple Documents from a Folder" in my Python notebook ch07-QA_across_documents.ipynb on GitHub.

</template>
<template #vi>

Tôi để lại cho bạn một bài tập: lặp qua các file trong /CilentoTouristInfo rồi nạp chúng vào vector store bằng get_loader() và split_and_import(). Nếu chưa chắc, hãy xem mục "Ingesting Multiple Documents from a Folder" (Nạp nhiều tài liệu từ một thư mục) trong notebook Python ch07-QA_across_documents.ipynb của tôi trên GitHub.

</template>
</Parallel>

</CalloutBox>

<Parallel>
<template #en>

**Ingesting all files with DirectoryLoader**

An alternative method for loading all files in a folder into the vector store is by using the DirectoryLoader. This loader, part of a third-party package by Unstructured (Unstructured offers a platform and tools for ingesting and processing unstructured documents for RAG and fine-tuning), takes a folder path and a glob pattern (a string with wildcard characters to specify a set of filenames).

First, install the unstructured package or the langchain-unstructured wrapper along with its dependencies. Follow the instructions for your operating system in the LangChain documentation (https://python.langchain.com/)> Integrations > Providers table > Unstructured) or the Unstructured documentation (https://docs.unstructured.io/).

In your Jupyter notebook, import the DirectoryLoader:

```python
from langchain_community.document_loaders import DirectoryLoader
```

You can now load and ingest the files into the vector store with the following code:

```python
folder_path = "CilentoTouristInfo"
pattern = "**/*.{docx,pdf,txt}" #A

directory_loader = DirectoryLoader(folder_path, pattern) #B
split_and_import(directory_loader)
```

</template>
<template #vi>

**Nạp mọi file bằng DirectoryLoader**

Một cách khác để nạp mọi file trong thư mục vào vector store là dùng DirectoryLoader. Loader này — thuộc gói bên thứ ba của Unstructured (Unstructured cung cấp nền tảng và công cụ nạp, xử lý tài liệu phi cấu trúc cho RAG và fine-tuning) — nhận một đường dẫn thư mục và một glob pattern (chuỗi có ký tự đại diện để chỉ định một tập tên file).

Trước hết, hãy cài gói unstructured hoặc wrapper langchain-unstructured kèm các dependency của nó. Hãy làm theo hướng dẫn cho hệ điều hành của bạn trong tài liệu LangChain (https://python.langchain.com/)> Integrations > bảng Providers > Unstructured) hoặc tài liệu Unstructured (https://docs.unstructured.io/).

Trong Jupyter notebook của bạn, hãy import DirectoryLoader:

```python
from langchain_community.document_loaders import DirectoryLoader
```

Giờ bạn có thể nạp và nhập các file vào vector store bằng code sau:

```python
folder_path = "CilentoTouristInfo"
pattern = "**/*.{docx,pdf,txt}" #A

directory_loader = DirectoryLoader(folder_path, pattern) #B
split_and_import(directory_loader)
```

</template>
</Parallel>

<CalloutBox type="note">

<Parallel compact>
<template #en>

While the code above is included in the GitHub repository, its execution depends on successfully installing the unstructured or langchain-unstructured package. Because setup can vary across operating systems, the code may not run consistently in all environments. I've added comments in the code to clarify this.

</template>
<template #vi>

Dù code trên có trong repository GitHub, việc thực thi nó phụ thuộc vào việc cài thành công gói unstructured hay langchain-unstructured. Vì cách dựng có thể khác nhau giữa các hệ điều hành, code có thể không chạy nhất quán ở mọi môi trường. Tôi đã thêm chú thích trong code để làm rõ điều này.

</template>
</Parallel>

</CalloutBox>

## <span class="hh-en">7.3 Q&A Across Stored Documents</span> <span class="hh-vi">7.3 Hỏi đáp trên các tài liệu đã lưu</span>

<Parallel>
<template #en>

Now that you have stored all the content about Paestum, let's query the vector store directly to see which documents are retrieved.

</template>
<template #vi>

Đã lưu mọi nội dung về Paestum, giờ ta hãy truy vấn thẳng vector store để xem tài liệu nào được lấy ra.

</template>
</Parallel>

### <span class="hh-en">7.3.1 Querying the vector store directly</span> <span class="hh-vi">7.3.1 Truy vấn trực tiếp kho vector</span>

<Parallel>
<template #en>

Let's query the vector store to see what documents are retrieved for a question that requires information from different sources:

```python
query = "Where was Poseidonia and who renamed it to Paestum?"
results = vector_db.similarity_search(query, 4) #A
print(results)
```

Here is an excerpt from the results, showing that the most relevant chunks returned by the vector store come from different sources, as you can verify in the related metadata:

```python
[Document(metadata={'source': 'Paestum/Paestum-Britannica.docx'}, page_content='...'), ...]
```

Although you now know which documents the vector store returns for your query, the next step is to get a well-formulated answer.

</template>
<template #vi>

Ta hãy truy vấn vector store để xem tài liệu nào được lấy ra cho một câu hỏi cần thông tin từ nhiều nguồn:

```python
query = "Where was Poseidonia and who renamed it to Paestum?"
results = vector_db.similarity_search(query, 4) #A
print(results)
```

Dưới đây là trích đoạn kết quả, cho thấy các chunk liên quan nhất mà vector store trả về đến từ nhiều nguồn khác nhau — như bạn có thể kiểm trong metadata liên quan:

```python
[Document(metadata={'source': 'Paestum/Paestum-Britannica.docx'}, page_content='...'), ...]
```

Dù giờ bạn đã biết vector store trả tài liệu nào cho truy vấn, bước tiếp là lấy một đáp án soạn chuẩn chỉnh.

</template>
</Parallel>

### <span class="hh-en">7.3.2 Asking a Question through a LangChain Chain</span> <span class="hh-vi">7.3.2 Đặt câu hỏi qua một chain LangChain</span>

<Parallel>
<template #en>

Unlike when you implemented RAG using the OpenAI gpt-4o-mini model directly in section 5.3, with LangChain, you don't need to manually craft a prompt and configure it with the original question and the context from the vector store. You can set up a RAG chain, which will automatically instantiate and execute a prompt template, as shown in <FigRef figs="7.5">Fig. 7.5</FigRef> below.

</template>
<template #vi>

Khác với khi bạn cài RAG dùng thẳng mô hình OpenAI gpt-4o-mini ở mục 5.3, với LangChain bạn không cần soạn tay prompt và cấu hình nó với câu hỏi gốc cùng context từ vector store. Bạn có thể dựng một chain RAG để nó tự khởi tạo và thực thi mẫu prompt như trong <FigRef figs="7.5">Hình 7.5</FigRef> dưới đây.

</template>
</Parallel>

<figure id="fig-7-5" data-figs="7.5">
  <img src="/figs/ch07/fig-7-5.jpg" alt="Fig. 7.5 LangChain RAG chain" />
  <figcaption><strong>Fig. 7.5</strong> LangChain RAG chain, LangChain RAG chain, packaging the prompt parameters into a prompt instance, which is then sent to the chat or LLM model.<br><strong>Hình 7.5</strong> Chain RAG LangChain: gói các tham số prompt thành một prompt instance rồi gửi tới mô hình chat hay LLM.</figcaption>
</figure>

<Parallel>
<template #en>

Set up the prompt using a template from LangChain Hub (https://smith.langchain.com/hub). For clarity I have simply copied it and set it explicitly below:

```python
from langchain_core.prompts import PromptTemplate

rag_prompt_template = """Use the following pieces of context to answer the question at the end.
If you don't know the answer, just say that you don't know, don't try to make up an answer.
Use three sentences maximum and keep the answer as concise as possible.
{context}
Question: {question}
Helpful Answer:"""

rag_prompt = PromptTemplate.from_template(rag_prompt_template)
```

Alternatively, you can pull the prompt instance directly from LangChain Hub:

```python
from langchain import hub
rag_prompt = hub.pull("rlm/rag-prompt")
```

</template>
<template #vi>

Hãy dựng prompt dùng một mẫu từ LangChain Hub (https://smith.langchain.com/hub). Cho rõ ràng, tôi chép nguyên nó ra và đặt tường minh dưới đây:

```python
from langchain_core.prompts import PromptTemplate

rag_prompt_template = """Use the following pieces of context to answer the question at the end.
If you don't know the answer, just say that you don't know, don't try to make up an answer.
Use three sentences maximum and keep the answer as concise as possible.
{context}
Question: {question}
Helpful Answer:"""

rag_prompt = PromptTemplate.from_template(rag_prompt_template)
```

Hoặc bạn có thể kéo prompt instance thẳng từ LangChain Hub:

```python
from langchain import hub
rag_prompt = hub.pull("rlm/rag-prompt")
```

</template>
</Parallel>

### <span class="hh-en">7.3.3 Completing the RAG Chain Setup</span> <span class="hh-vi">7.3.3 Hoàn tất thiết lập chain RAG</span>

<Parallel>
<template #en>

To complete the setup of the RAG chain, we need a few more components, as shown in <FigRef figs="7.6">Fig. 7.6</FigRef> below.

</template>
<template #vi>

Để hoàn tất dựng chain RAG, ta cần thêm vài thành phần như trong <FigRef figs="7.6">Hình 7.6</FigRef> dưới đây.

</template>
</Parallel>

<figure id="fig-7-6" data-figs="7.6">
  <img src="/figs/ch07/fig-7-6.jpg" alt="Fig. 7.6 Amended RAG chain" />
  <figcaption><strong>Fig. 7.6</strong> Amended RAG chain, including runnable passthrough and retriever.<br><strong>Hình 7.6</strong> Chain RAG bổ sung, gồm runnable passthrough và retriever.</figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="7.6">Fig. 7.6</FigRef> shows your RAG chain, which includes:

- **Retriever:** Retrieves relevant text content from the vector store and injects it into the "context" parameter of the prompt.
- **Question Feeder:** Implemented as a simple "pass-through" component, it feeds the user's question through the Runnable interface (an abstract class on which every LangChain component is based).
- **Chat Model:** Processes the prompt to generate the answer.

Instantiate the retriever, question feeder, and chat model:

```python
retriever = vector_db.as_retriever()

from langchain_core.runnables import RunnablePassthrough
question_feeder = RunnablePassthrough()

from langchain_openai import ChatOpenAI
chatbot = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model_name="gpt-4o-mini")
```

Set up the RAG chain. As mentioned earlier, each block in a LangChain chain implements the Runnable interface and accepts a dictionary as input. This is why the first block in the chain is a dictionary:

```python
rag_chain = {"context": retriever, "question": question_feeder} | rag_prompt | chatbot
```

Create a utility function to execute the chain:

```python
def execute_chain(chain, question):
    answer = chain.invoke(question)
    return answer
```

Ask a question:

```python
question = "Where was Poseidonia and who renamed it to Paestum? Also tell me the source"
answer = execute_chain(rag_chain, question)
print(answer.content)
```

The answer you will get should be similar to:

```text
Poseidonia was located on the coast of the Tyrrhenian Sea in Magna Graecia, […]
```

Inspect the full answer object if needed:

```python
print(answer)
```

You should see something like:

```text
content='Poseidonia was located on the coast of the Tyrrhenian Sea in Magna Graecia, […]'
```

**Follow-up Question**

Let's find out if the chatbot can sustain the conversation by asking a follow-up question. I'll make it deliberately vague to see if the chatbot can understand what I'm after:

```python
Question = "And then, what did they do? Also tell me the source"
answer = execute_chain(rag_chain, question)
print(answer.content)
```

The chatbot returns:

```text
I don't know. The source is not provided in the context.
```

It seems the chatbot is a bit lost and doesn't understand that "they" refers to the Romans. This is because the chatbot has no memory of previous questions and answers. Currently, it is stateless and simply passes questions from the user to the LLM and back, without retaining any memory of the conversation flow.

Let's see how we can fix this.

</template>
<template #vi>

<FigRef figs="7.6">Hình 7.6</FigRef> cho thấy chain RAG của bạn gồm:

- **Retriever:** Lấy nội dung text liên quan từ vector store rồi chèn vào tham số "context" của prompt.
- **Question Feeder (Bộ đưa câu hỏi):** Cài đặt như một thành phần "pass-through" (xuyên qua) đơn giản, nó đưa câu hỏi người dùng qua giao diện Runnable (một lớp trừu tượng mà mọi thành phần LangChain đều dựa vào).
- **Chat Model:** Xử lý prompt để sinh đáp án.

Hãy khởi tạo retriever, question feeder và chat model:

```python
retriever = vector_db.as_retriever()

from langchain_core.runnables import RunnablePassthrough
question_feeder = RunnablePassthrough()

from langchain_openai import ChatOpenAI
chatbot = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model_name="gpt-4o-mini")
```

Hãy dựng chain RAG. Như đã nhắc, mỗi khối trong chain LangChain cài đặt giao diện Runnable và nhận dictionary làm input. Đó là lý do khối đầu trong chain là một dictionary:

```python
rag_chain = {"context": retriever, "question": question_feeder} | rag_prompt | chatbot
```

Hãy tạo một hàm tiện ích để thực thi chain:

```python
def execute_chain(chain, question):
    answer = chain.invoke(question)
    return answer
```

Hãy hỏi một câu:

```python
question = "Where was Poseidonia and who renamed it to Paestum? Also tell me the source"
answer = execute_chain(rag_chain, question)
print(answer.content)
```

Đáp án bạn nhận được sẽ tương tự:

```text
Poseidonia was located on the coast of the Tyrrhenian Sea in Magna Graecia, […]
```

Hãy xem toàn bộ đối tượng đáp án nếu cần:

```python
print(answer)
```

Bạn sẽ thấy dạng như:

```text
content='Poseidonia was located on the coast of the Tyrrhenian Sea in Magna Graecia, […]'
```

**Câu hỏi tiếp theo**

Ta hãy xem chatbot có duy trì được hội thoại không bằng cách hỏi một câu tiếp theo. Tôi sẽ cố tình hỏi mơ hồ để xem chatbot có hiểu tôi muốn gì không:

```python
Question = "And then, what did they do? Also tell me the source"
answer = execute_chain(rag_chain, question)
print(answer.content)
```

Chatbot trả về:

```text
I don't know. The source is not provided in the context.
```

Dường như chatbot hơi lạc và không hiểu "they" (họ) chỉ người La Mã. Đó là vì chatbot không có bộ nhớ về các câu hỏi và đáp án trước. Hiện nó không trạng thái (stateless), chỉ chuyển câu hỏi từ người dùng tới LLM và ngược lại, mà không giữ bộ nhớ nào về luồng hội thoại.

Ta hãy xem cách khắc phục.

</template>
</Parallel>
