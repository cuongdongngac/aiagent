---
title: "8.3 Splitting Strategy"
description: "Ảnh hưởng của kích thước chunk và chia theo phân cấp HTML trên dữ liệu Wikivoyage."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cải thiện độ chính xác</span><span class=\"nav-en\">Improving RAG Accuracy</span></span>"
  link: "/ch08/cai-thien-do-chinh-xac"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nhúng chunk con với retriever</span><span class=\"nav-en\">Child Chunk Embeddings</span></span>"
  link: "/ch08/nhung-retriever"
---

# <span class="hh-en">8.3 Splitting Strategy</span> <span class="hh-vi">8.3 Chiến lược chia nhỏ</span>

<Parallel>
<template #en>

During the ingestion phase of RAG, documents are split into chunks before being stored in a vector database or document store. Each chunk is indexed using embeddings and sometimes metadata (e.g., by tagging it with relevant keywords). Vector similarity searches rely on the embeddings index, while metadata searches use the keyword index.

The easiest way to improve the relevance of document chunk retrieval is to choose the right document splitting strategy for your use case. Ideally, the document store should return all relevant chunks that provide the LLM with enough context to generate accurate answers. The size of these chunks plays a critical role in retrieval performance, as shown in <FigRef figs="8.3">figure 8.3</FigRef>.

</template>
<template #vi>

Trong giai đoạn nạp của RAG, tài liệu được chia thành chunk trước khi lưu vào cơ sở dữ liệu vector hay kho tài liệu. Mỗi chunk được đánh chỉ mục bằng embedding và đôi khi metadata (ví dụ gắn tag từ khóa liên quan). Tìm kiếm tương đồng vector dựa vào chỉ mục embedding, còn tìm kiếm metadata dùng chỉ mục từ khóa.

Cách dễ nhất để cải thiện độ liên quan của truy hồi chunk là chọn đúng chiến lược chia tài liệu cho use case của bạn. Lý tưởng nhất, kho tài liệu nên trả về mọi chunk liên quan, cho LLM đủ context để sinh đáp án chính xác. Kích thước các chunk này đóng vai trò cốt yếu trong hiệu năng truy hồi như <FigRef figs="8.3">hình 8.3</FigRef> cho thấy.

</template>
</Parallel>

<figure id="fig-8-3" data-figs="8.3">
  <img src="/figs/ch08/fig-8-3.jpg" alt="Fig. 8.3 Impact of chunk size on accuracy" />
  <figcaption><strong>Fig. 8.3</strong> Impact of Chunk Size on Answer Accuracy. Coarse chunks provide more context but less focus, and they are suitable for broader questions. Granular chunks provide less context but more focus and they are suitable for more detailed questions.<br><strong>Hình 8.3</strong> Ảnh hưởng của kích thước chunk tới độ chính xác đáp án. Chunk thô cho nhiều context hơn nhưng ít tập trung, phù hợp câu hỏi rộng. Chunk mịn cho ít context hơn nhưng tập trung hơn, phù hợp câu hỏi chi tiết hơn.</figcaption>
</figure>

<Parallel>
<template #en>

Smaller, more granular chunks are better suited for answering detailed questions because they focus on specific topics. However, they contain less surrounding context, which can reduce effectiveness for broader queries. In contrast, larger chunks are more effective for general questions since they provide more context but lose focus on fine-grained details.

The challenge is to balance chunk size based on expected question types. Small chunks work well when queries are precise, as the vector representation of the question will match closely with those of the relevant chunks. But for broader questions, small chunks might miss context, making retrieval less accurate. Larger chunks help cover broader topics but at the cost of losing detailed semantic information. The added context in these larger chunks, however, can be valuable during answer generation, as it provides the LLM with more background data to work with.

Finding the right balance between granular and coarse chunks depends on your use case. Ask yourself: are the questions likely to be detailed or broad? The chunk size should match the expected query type.

</template>
<template #vi>

Chunk nhỏ, mịn hơn phù hợp trả lời câu hỏi chi tiết vì chúng tập trung vào chủ đề cụ thể. Tuy nhiên chúng chứa ít context xung quanh, nên kém hiệu quả với truy vấn rộng. Ngược lại, chunk lớn hiệu quả hơn với câu hỏi chung vì cho nhiều context hơn nhưng mất tập trung vào chi tiết mịn.

Thách thức là cân bằng kích thước chunk dựa trên loại câu hỏi kỳ vọng. Chunk nhỏ hợp khi truy vấn chính xác, vì biểu diễn vector của câu hỏi sẽ khớp sát với các chunk liên quan. Nhưng với câu hỏi rộng, chunk nhỏ có thể sót context, khiến truy hồi kém chính xác. Chunk lớn giúp bao phủ chủ đề rộng hơn nhưng phải trả giá bằng việc mất thông tin ngữ nghĩa chi tiết. Tuy vậy, context thêm trong các chunk lớn này có thể quý giá lúc sinh đáp án, vì nó cho LLM nhiều dữ liệu nền hơn để làm việc.

Tìm đúng thế cân bằng giữa chunk mịn và chunk thô tùy thuộc use case của bạn. Hãy tự hỏi: câu hỏi thường chi tiết hay rộng? Kích thước chunk nên khớp với loại truy vấn kỳ vọng.

</template>
</Parallel>

### <span class="hh-en">Splitting strategies</span> <span class="hh-vi">Các chiến lược chia nhỏ</span>

<Parallel>
<template #en>

The size of the chunks isn't the only factor. You also need to decide how to split the document. There are two main approaches:

1. **Splitting by Document Hierarchy:** This approach respects the natural structure of the document (e.g., chapters, sections, paragraphs). It works well when the document is organized by topics, as chunks represent coherent subtopics. Tools like HTMLHeaderTextSplitter and MarkdownHeaderTextSplitter in LangChain target specific document types and maintain semantic accuracy. However, chunk sizes can vary greatly.
2. **Splitting by Absolute Size:** You can define chunk size by characters, tokens, sentences, or words. This results in more consistent chunk sizes, but context might be lost if chunks split mid-sentence. CharacterTextSplitter and its variants support different granularity levels, but you'll need to test for optimal size. Evaluating a range of fixed sizes is necessary to find what works best for your use case.

</template>
<template #vi>

Kích thước chunk không phải yếu tố duy nhất. Bạn còn phải quyết định cách chia tài liệu. Có hai cách tiếp cận chính:

1. **Chia theo phân cấp tài liệu (Splitting by Document Hierarchy):** Cách này tôn trọng cấu trúc tự nhiên của tài liệu (ví dụ chương, mục, đoạn). Nó hợp khi tài liệu được tổ chức theo chủ đề, vì chunk biểu diễn các chủ đề con mạch lạc. Các công cụ như HTMLHeaderTextSplitter và MarkdownHeaderTextSplitter trong LangChain nhắm vào loại tài liệu cụ thể và giữ độ chính xác ngữ nghĩa. Tuy nhiên kích thước chunk có thể chênh lệch lớn.
2. **Chia theo kích thước tuyệt đối (Splitting by Absolute Size):** Bạn có thể định kích thước chunk theo ký tự, token, câu hay từ. Việc này cho kích thước chunk đều hơn, nhưng context có thể mất nếu chunk cắt giữa câu. CharacterTextSplitter và các biến thể hỗ trợ nhiều mức độ mịn khác nhau, nhưng bạn sẽ phải thử để tìm kích thước tối ưu. Cần đánh giá một dải kích thước cố định để tìm cái hợp nhất với use case của bạn.

</template>
</Parallel>

### <span class="hh-en">Factors to Consider</span> <span class="hh-vi">Các yếu tố cần cân nhắc</span>

<Parallel>
<template #en>

For each splitting strategy, keep in mind:

- **Document Type:** If you're working with mixed content (e.g., text, tables, images), maintaining related content within the same chunk is crucial. In this case, splitting by document hierarchy is more effective than a fixed-size approach.
- **Search Type:** if you are planning to use metadata search, keywords can be refined depending on the chunk granularity. You can also attach a mix of broad and detailed tags to each chunk to increase retrieval flexibility.

</template>
<template #vi>

Với mỗi chiến lược chia, hãy lưu ý:

- **Loại tài liệu (Document Type):** Nếu bạn làm với nội dung hỗn hợp (ví dụ text, bảng, ảnh), giữ nội dung liên quan trong cùng một chunk rất cốt yếu. Khi đó, chia theo phân cấp tài liệu hiệu quả hơn cách kích thước cố định.
- **Loại tìm kiếm (Search Type):** Nếu bạn định dùng tìm kiếm metadata, từ khóa có thể tinh chỉnh tùy độ mịn chunk. Bạn cũng có thể gắn cho mỗi chunk một hỗn hợp tag rộng và tag chi tiết để tăng tính linh hoạt truy hồi.

</template>
</Parallel>

### <span class="hh-en">Choosing the Right Strategy</span> <span class="hh-vi">Chọn chiến lược phù hợp</span>

<Parallel>
<template #en>

Selecting the best strategy often requires a mix of trial and error, but experience will eventually guide you to the right balance between document hierarchy and absolute size. Table 8.2 summarizes the pros and cons of each strategy and provides relevant LangChain classes to implement them.

**Table 8.2 Splitting Strategies, Pros and Cons, and Related LangChain Classes**

| Splitting Strategy | Pros | Cons | LangChain Classes |
|---|---|---|---|
| Document Hierarchy | More accurate semantic meaning | Chunk size varies significantly | HTMLHeaderTextSplitter, MarkdownHeaderTextSplitter |
| By Size - Number of Tokens | Consistent chunk size | Incomplete sentences at boundaries | CharacterTextSplitter.from_tiktoken_encoder |
| By Size - Number of Characters | Consistent chunk size | Incomplete sentences may reduce semantic value | CharacterTextSplitter |
| By Sentence, Paragraph, or Word | Retains semantic meaning in most cases | Small chunks may lack enough context | RecursiveCharacterTextSplitter |

Each method has its use case, and the choice depends on your specific needs and document structure. In the following sections, I'll cover these strategies in detail, starting with document hierarchy splitting.

</template>
<template #vi>

Chọn chiến lược tốt nhất thường cần thử-sai kết hợp, nhưng kinh nghiệm cuối cùng sẽ dẫn bạn tới thế cân bằng đúng giữa phân cấp tài liệu và kích thước tuyệt đối. Bảng 8.2 tóm tắt ưu nhược điểm từng chiến lược và cho các lớp LangChain liên quan để triển khai.

**Bảng 8.2 Chiến lược chia nhỏ, ưu nhược điểm và các lớp LangChain liên quan**

| Chiến lược chia | Ưu điểm | Nhược điểm | Lớp LangChain |
|---|---|---|---|
| Phân cấp tài liệu | Ý nghĩa ngữ nghĩa chính xác hơn | Kích thước chunk chênh lệch lớn | HTMLHeaderTextSplitter, MarkdownHeaderTextSplitter |
| Theo kích thước - Số token | Kích thước chunk đều | Câu dở dang ở ranh giới | CharacterTextSplitter.from_tiktoken_encoder |
| Theo kích thước - Số ký tự | Kích thước chunk đều | Câu dở dang có thể giảm giá trị ngữ nghĩa | CharacterTextSplitter |
| Theo câu, đoạn hay từ | Giữ ý nghĩa ngữ nghĩa trong hầu hết trường hợp | Chunk nhỏ có thể thiếu context | RecursiveCharacterTextSplitter |

Mỗi phương pháp có use case của nó, và lựa chọn tùy nhu cầu cụ thể cùng cấu trúc tài liệu của bạn. Trong các mục sau, tôi sẽ bàn kỹ các chiến lược này, bắt đầu với chia theo phân cấp tài liệu.

</template>
</Parallel>

## <span class="hh-en">8.3.1 Splitting by HTML Header</span> <span class="hh-vi">8.3.1 Chia nhỏ theo tiêu đề HTML</span>

<Parallel>
<template #en>

In this section, I'll show you how to split documents using the HTMLHeaderTextSplitter class on various online documents from Wikivoyage.org, a travel-focused site from the same group as Wikipedia. We'll explore how different levels of splitting granularity affect the accuracy of responses.

First, set up your environment by creating a new folder and virtual environment, and then install the required packages. If you've cloned the repository from GitHub, you can install dependencies directly with the provided requirements file:

</template>
<template #vi>

Trong mục này, tôi sẽ chỉ bạn cách chia tài liệu bằng lớp HTMLHeaderTextSplitter trên các tài liệu trực tuyến từ Wikivoyage.org, một trang về du lịch cùng nhóm với Wikipedia. Ta sẽ khám phá các mức độ mịn chia khác nhau ảnh hưởng ra sao tới độ chính xác của câu trả lời.

Trước tiên, dựng môi trường bằng cách tạo thư mục mới và môi trường ảo, rồi cài các gói cần thiết. Nếu bạn đã clone repository từ GitHub, có thể cài phụ thuộc trực tiếp bằng file requirements đi kèm:

</template>
</Parallel>

```console
C:\Github\building-llm-applications\ch08> python -m venv env_ch08
C:\Github\building-llm-applications\ch08> env_ch08\Scripts\activate
(env_ch08) C:\Github\building-llm-applications\ch08> pip install notebook langchain langchain-community langchain-openai langchain-chroma langchain-text-splitters
```

<Parallel>
<template #en>

Next, start a new Jupyter notebook or open the existing one in the cloned repository:

</template>
<template #vi>

Tiếp theo, khởi động một Jupyter notebook mới hay mở notebook có sẵn trong repository đã clone:

</template>
</Parallel>

```console
(env_ch08) C:\Github\building-llm-applications\ch08> jupyter notebook
```

<Parallel>
<template #en>

Save the notebook as `08-advanced_indexing.ipynb` and import the required libraries:

</template>
<template #vi>

Lưu notebook với tên `08-advanced_indexing.ipynb` và import các thư viện cần thiết:

</template>
</Parallel>

```python
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
import getpass

OPENAI_API_KEY = getpass.getpass('Enter your OPENAI_API_KEY')
```

### <span class="hh-en">Setting Up Chroma DB Collections</span> <span class="hh-vi">Thiết lập collection Chroma DB</span>

<Parallel>
<template #en>

Now, create a Chroma DB collection to store the more granular chunks:

</template>
<template #vi>

Giờ hãy tạo một collection Chroma DB để lưu các chunk mịn hơn:

</template>
</Parallel>

```python
cornwall_granular_collection = Chroma(  # A
    collection_name="cornwall_granular",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

cornwall_granular_collection.reset_collection()  # B
```

<Parallel>
<template #en>

This will initialize a new Chroma collection called `cornwall_granular_collection`. If the collection already exists, it will be reset to start fresh.

</template>
<template #vi>

Việc này sẽ khởi tạo một collection Chroma mới tên `cornwall_granular_collection`. Nếu collection đã tồn tại, nó sẽ bị reset để bắt đầu mới.

</template>
</Parallel>

<Parallel>
<template #en>

Next, set up a second collection for coarser chunks:

</template>
<template #vi>

Tiếp theo, hãy dựng collection thứ hai cho các chunk thô hơn:

</template>
</Parallel>

```python
cornwall_coarse_collection = Chroma(  # A
    collection_name="cornwall_coarse",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)

cornwall_coarse_collection.reset_collection()  # B
```

### <span class="hh-en">Loading HTML Content with AsyncHtmlLoader</span> <span class="hh-vi">Tải nội dung HTML bằng AsyncHtmlLoader</span>

<Parallel>
<template #en>

The final step is to ingest some content about Cornwall, a region in the UK known for its stunning seaside resorts, using an HTML loader:

</template>
<template #vi>

Bước cuối là nạp một ít nội dung về Cornwall, một vùng ở Anh nổi tiếng với các khu nghỉ mát ven biển tuyệt đẹp, bằng một HTML loader:

</template>
</Parallel>

```python
from langchain_community.document_loaders import AsyncHtmlLoader
destination_url = "https://en.wikivoyage.org/wiki/Cornwall"
html_loader = AsyncHtmlLoader(destination_url)
docs = html_loader.load()
```

<Parallel>
<template #en>

This snippet fetches the Cornwall page content, which we'll use to create both granular and coarse chunks. In the following steps, I'll show how to split the content based on HTML headers and analyze the impact on retrieval accuracy.

</template>
<template #vi>

Đoạn này lấy nội dung trang Cornwall để ta tạo cả chunk mịn lẫn chunk thô. Trong các bước sau, tôi sẽ chỉ cách chia nội dung dựa trên header HTML và phân tích ảnh hưởng tới độ chính xác truy hồi.

</template>
</Parallel>

### <span class="hh-en">Splitting Content into Granular Chunks Using HTMLSectionSplitter</span> <span class="hh-vi">Chia nội dung thành chunk mịn bằng HTMLSectionSplitter</span>

<Parallel>
<template #en>

Before storing the content from the `docs` object into the vector database, decide on a splitting strategy. Since this content is from an HTML page, you can split it by H1 and H2 tags, which separate the content into sections. This will generate more granular chunks, as shown in listing 8.1.

**Listing 8.1 Splitting content with the HTML Section splitter**

</template>
<template #vi>

Trước khi lưu nội dung từ đối tượng `docs` vào cơ sở dữ liệu vector, hãy quyết định chiến lược chia. Vì nội dung này từ một trang HTML, bạn có thể chia theo thẻ H1 và H2 vốn tách nội dung thành các mục. Việc này sẽ sinh các chunk mịn hơn như trong liệt kê 8.1.

**Liệt kê 8.1 Chia nội dung bằng HTML Section splitter**

</template>
</Parallel>

```python
from langchain_text_splitters import HTMLSectionSplitter

headers_to_split_on = [("h1", "Header 1"), ("h2", "Header 2")]
html_section_splitter = HTMLSectionSplitter(headers_to_split_on=headers_to_split_on)

def split_docs_into_granular_chunks(docs):
    all_chunks = []
    for doc in docs:
        html_string = doc.page_content  # A
        temp_chunks = html_section_splitter.split_text(html_string)  # B
        all_chunks.extend(temp_chunks)
    return all_chunks
```

<Parallel>
<template #en>

You can now generate the granular chunks:

</template>
<template #vi>

Giờ bạn có thể sinh các chunk mịn:

</template>
</Parallel>

```python
granular_chunks = split_docs_into_granular_chunks(docs)
```

<Parallel>
<template #en>

Now, insert the granular chunks into the Chroma collection:

</template>
<template #vi>

Giờ hãy chèn các chunk mịn vào collection Chroma:

</template>
</Parallel>

```python
cornwall_granular_collection.add_documents(documents=granular_chunks)
```

### <span class="hh-en">Searching Granular Chunks</span> <span class="hh-vi">Tìm kiếm trên chunk mịn</span>

<Parallel>
<template #en>

You can now run a search for specific content within the granular chunks:

</template>
<template #vi>

Giờ bạn có thể chạy tìm kiếm nội dung cụ thể trong các chunk mịn:

</template>
</Parallel>

```python
results = cornwall_granular_collection.similarity_search(query="Events or festivals in Cornwall")
for doc in results:
    print(doc)
```

### <span class="hh-en">Splitting Content into Coarse Chunks Using RecursiveCharacterTextSplitter</span> <span class="hh-vi">Chia nội dung thành chunk thô bằng RecursiveCharacterTextSplitter</span>

<Parallel>
<template #en>

For larger, coarser chunks, use the `RecursiveCharacterTextSplitter` class. Start by creating the necessary objects:

</template>
<template #vi>

Với các chunk lớn, thô hơn, hãy dùng lớp `RecursiveCharacterTextSplitter`. Hãy bắt đầu bằng việc tạo các đối tượng cần thiết:

</template>
</Parallel>

```python
from langchain_community.document_transformers import Html2TextTransformer
from langchain_text_splitters import RecursiveCharacterTextSplitter

html2text_transformer = Html2TextTransformer()
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=3000, chunk_overlap=300
)
```

<Parallel>
<template #en>

Next, define a function to split the content into coarse chunks:

</template>
<template #vi>

Tiếp theo, hãy định nghĩa hàm chia nội dung thành chunk thô:

</template>
</Parallel>

```python
def split_docs_into_coarse_chunks(docs):
    text_docs = html2text_transformer.transform_documents(docs)  # A
    coarse_chunks = text_splitter.split_documents(text_docs)  # B
    return coarse_chunks
```

<Parallel>
<template #en>

Then generate the coarse chunks:

</template>
<template #vi>

Rồi sinh các chunk thô:

</template>
</Parallel>

```python
coarse_chunks = split_docs_into_coarse_chunks(docs)
```

<Parallel>
<template #en>

Insert these chunks into the corresponding Chroma collection:

</template>
<template #vi>

Hãy chèn các chunk này vào collection Chroma tương ứng:

</template>
</Parallel>

```python
cornwall_coarse_collection.add_documents(documents=coarse_chunks)
```

### <span class="hh-en">Searching Coarse Chunks</span> <span class="hh-vi">Tìm kiếm trên chunk thô</span>

<Parallel>
<template #en>

You can now search for more general content within the coarse chunks:

</template>
<template #vi>

Giờ bạn có thể tìm nội dung chung hơn trong các chunk thô:

</template>
</Parallel>

```python
results = cornwall_coarse_collection.similarity_search(query="Events or festivals in Cornwall")
for doc in results:
    print(doc)
```

### <span class="hh-en">Ingesting Content from Multiple URLs</span> <span class="hh-vi">Nạp nội dung từ nhiều URL</span>

<Parallel>
<template #en>

To make the searches more comprehensive, load additional content into the collections. Listing 8.2 shows how to set up new granular and coarse collections for various UK destinations and ingest the related content chunks. If you'd like to minimize processing costs, consider reducing the size of the `uk_destinations` list.

**Listing 8.2 Creating collections for multiple UK destinations**

</template>
<template #vi>

Để tìm kiếm toàn diện hơn, hãy tải thêm nội dung vào các collection. Liệt kê 8.2 cho thấy cách dựng các collection mịn và thô mới cho nhiều điểm đến ở Anh và nạp các chunk nội dung liên quan. Nếu muốn giảm chi phí xử lý, hãy cân nhắc thu nhỏ danh sách `uk_destinations`.

**Liệt kê 8.2 Tạo collection cho nhiều điểm đến ở Anh**

</template>
</Parallel>

```python
uk_granular_collection = Chroma(  # A
    collection_name="uk_granular",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)
uk_granular_collection.reset_collection()  # B

uk_coarse_collection = Chroma(  # A
    collection_name="uk_coarse",
    embedding_function=OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY),
)
uk_coarse_collection.reset_collection()  # B

uk_destinations = [
    "Cornwall", "North_Cornwall", "South_Cornwall", "West_Cornwall",
    "Tintagel", "Bodmin", "Wadebridge", "Penzance", "Newquay",
    "St_Ives", "Port_Isaac", "Looe", "Polperro", "Porthleven",
    "East_Sussex", "Brighton", "Battle", "Hastings_(England)",
    "Rye_(England)", "Seaford", "Ashdown_Forest"
]

wikivoyage_root_url = "https://en.wikivoyage.org/wiki"

uk_destination_urls = [f'{wikivoyage_root_url}/{d}' for d in uk_destinations]

for destination_url in uk_destination_urls:
    html_loader = AsyncHtmlLoader(destination_url)  # C
    docs = html_loader.load()  # D

    granular_chunks = split_docs_into_granular_chunks(docs)
    uk_granular_collection.add_documents(documents=granular_chunks)

    coarse_chunks = split_docs_into_coarse_chunks(docs)
    uk_coarse_collection.add_documents(documents=coarse_chunks)
```

<Parallel>
<template #en>

You can now perform both granular and coarse searches:

</template>
<template #vi>

Giờ bạn có thể tìm kiếm cả mịn lẫn thô:

</template>
</Parallel>

```python
granular_results = uk_granular_collection.similarity_search(query="Events or festivals in Cornwall")
for doc in granular_results:
    print(doc)

coarse_results = uk_coarse_collection.similarity_search(query="Events or festivals in Cornwall")
for doc in coarse_results:
    print(doc)
```

<Parallel>
<template #en>

Try experimenting with different queries, like "Beaches in Cornwall", to see how the results vary between granular and coarse chunks. This approach will help you fine-tune the balance between detailed and general content retrieval.

</template>
<template #vi>

Hãy thử nghiệm với các truy vấn khác nhau như "Beaches in Cornwall" để xem kết quả khác nhau ra sao giữa chunk mịn và chunk thô. Cách này sẽ giúp bạn tinh chỉnh thế cân bằng giữa truy hồi nội dung chi tiết và nội dung chung.

</template>
</Parallel>
