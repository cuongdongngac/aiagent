---
title: "Chapter 11: Building Tool-Based Agents with LangGraph"
description: "Agent một công cụ với LangGraph: đăng ký tool và giao thức tool calling."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hậu xử lý retrieval</span><span class=\"nav-en\">Retrieval Post-Processing</span></span>"
  link: "/ch10/hau-xu-ly"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ghép đồ thị và thực thi</span><span class=\"nav-en\">Assembling and Running the Graph</span></span>"
  link: "/ch11/ghep-do-thi"
---

# <span class="hh-en">Chapter 11: Building Tool-Based Agents with LangGraph</span> <span class="hh-vi">Chương 11: Xây agent dùng tool bằng LangGraph</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Building LLM-powered agents using LangGraph
- Registering and using tools for dynamic agent execution
- Debugging agent execution and tool calls
- Simplifying agents with pre-built LangGraph components
- Observing agent execution with LangSmith

</template>
<template #vi>

- Xây agent chạy bằng LLM với LangGraph
- Đăng ký và dùng tool cho thực thi agent động
- Gỡ lỗi thực thi agent và các tool call
- Đơn giản hóa agent bằng component LangGraph dựng sẵn
- Quan sát thực thi agent bằng LangSmith

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In chapter 5, you explored the distinction between agentic workflows and agents. You learned that agentic workflows are fundamentally deterministic: their logic is based on flows with conditional paths that depend on the current application state. These workflows can be elegantly modeled using node-based graphs in LangGraph, and you saw a complete, hands-on example of such a system.

Agents, however, operate differently. Rather than following a predetermined flow, agents rely on dynamic, context-sensitive decision-making. With the help of a language model (LLM), an agent chooses which tools to use—and in what order—based on the evolving context of the task at hand. These decisions aren't pre-scripted; instead, they unfold step by step, as the agent continually evaluates the outputs of previous actions and adapts accordingly.

In this chapter, you'll put these ideas into practice by building a multi-tool travel information agent. We'll begin simply, implementing an agent that provides destination information using a single tool. From there, we'll extend it into a true multi-tool agent, able to answer questions about both travel destinations and their current weather conditions.

As we progress, I'll introduce you to the core concepts necessary for constructing multi-tool agents, with particular focus on the tool-calling protocol. You'll first implement this protocol from scratch to grasp every detail, then see how LangGraph's built-in capabilities can streamline and simplify your agent's architecture.

This chapter's multi-tool agent will serve as the foundation for the more advanced, multi-agent systems you'll build in the chapters ahead.

Let's dive in—there's a lot to discover.

</template>
<template #vi>

Ở chương 5, bạn đã khám phá khác biệt giữa workflow agentic và agent. Bạn đã học rằng workflow agentic về căn bản là tất định: logic của chúng dựa trên các luồng có nhánh điều kiện phụ thuộc trạng thái ứng dụng hiện tại. Các workflow này có thể mô hình gọn gàng bằng đồ thị node trong LangGraph, và bạn đã thấy một ví dụ thực hành đầy đủ của hệ như vậy.

Agent thì vận hành khác. Thay vì theo một luồng định trước, agent dựa vào ra quyết định động, nhạy ngữ cảnh. Với sự giúp của mô hình ngôn ngữ (LLM), agent chọn dùng tool nào — và theo thứ tự nào — dựa trên context tiến triển của tác vụ. Các quyết định này không soạn sẵn; thay vào đó chúng mở ra từng bước khi agent liên tục đánh giá output của các hành động trước và thích ứng theo.

Trong chương này, bạn sẽ đưa các ý tưởng vào thực hành bằng cách xây một agent thông tin du lịch đa tool. Ta sẽ bắt đầu đơn giản, triển khai một agent cung cấp thông tin điểm đến bằng một tool duy nhất. Từ đó ta sẽ mở rộng nó thành một agent đa tool thực thụ, có thể trả lời cả về điểm đến du lịch lẫn điều kiện thời tiết hiện tại của chúng.

Càng tiến, tôi sẽ giới thiệu các khái niệm cốt lõi để dựng agent đa tool, đặc biệt tập trung vào giao thức tool-calling. Bạn sẽ trước tiên tự triển khai giao thức này từ đầu để nắm mọi chi tiết, rồi thấy các năng lực dựng sẵn của LangGraph có thể gọn gàng và đơn giản hóa kiến trúc agent ra sao.

Agent đa tool của chương này sẽ làm nền cho các hệ đa agent nâng cao hơn mà bạn sẽ xây ở các chương sau.

Ta hãy lặn vào — còn nhiều điều để khám phá.

</template>
</Parallel>

## <span class="hh-en">11.1 Starting Simple: Building a Single-Tool Travel Info Agent</span> <span class="hh-vi">11.1 Bắt đầu đơn giản: xây agent thông tin du lịch một tool</span>

<Parallel>
<template #en>

In this section, we'll lay the groundwork for our agent-based applications by building a straightforward travel information agent. This first agent will use just one tool: a vector store retriever that answers questions about Cornwall's destinations and resorts, leveraging content from wikivoyage.org. The content is split into chunks and stored in a vector store for efficient retrieval.

If you've followed the advanced RAG (Retrieval-Augmented Generation) chapters earlier in this book, you should already be comfortable with sourcing content and populating a vector store. Here, we'll build on that foundation, keeping the focus on agent mechanics.

</template>
<template #vi>

Trong mục này, ta sẽ đặt nền cho các ứng dụng agent bằng cách xây một agent thông tin du lịch đơn giản. Agent đầu tiên này chỉ dùng một tool: một retriever vector store trả lời câu hỏi về các điểm đến và khu nghỉ dưỡng của Cornwall, tận dụng nội dung từ wikivoyage.org. Nội dung được chia thành chunk và lưu trong vector store để truy hồi hiệu quả.

Nếu bạn đã theo các chương RAG (Retrieval-Augmented Generation) nâng cao trước trong sách, bạn hẳn đã quen với việc lấy nội dung và đổ đầy vector store. Ở đây ta sẽ dựng trên nền đó, giữ trọng tâm vào cơ chế agent.

</template>
</Parallel>

### <span class="hh-en">11.1.1 Project Setup</span> <span class="hh-vi">11.1.1 Thiết lập dự án</span>

<Parallel>
<template #en>

Let's set up a new Python project using VS Code (this works seamlessly with Cursor as well).

</template>
<template #vi>

Ta hãy dựng một project Python mới bằng VS Code (cách này cũng chạy mượt với Cursor).

</template>
</Parallel>

### <span class="hh-en">Create a virtual environment and install dependencies</span> <span class="hh-vi">Tạo môi trường ảo và cài dependency</span>

<Parallel>
<template #en>

First, set up your Python virtual environment and install all necessary dependencies. You'll find the requirements.txt file either on the Manning website for this book or in the cloned GitHub repository that accompanies chapter 11.

Open a new PowerShell terminal in VS Code (from the menu: Terminal > New Terminal), navigate to the ch11 project folder, then create and activate a new virtual environment:

</template>
<template #vi>

Trước tiên, hãy dựng môi trường ảo Python và cài mọi phụ thuộc cần thiết. Bạn sẽ tìm file requirements.txt trên trang Manning của sách hay trong repository GitHub đã clone đi kèm chương 11.

Hãy mở một terminal PowerShell mới trong VS Code (từ menu: Terminal > New Terminal), vào thư mục project ch11, rồi tạo và kích hoạt một môi trường ảo mới:

</template>
</Parallel>

```powershell
PS C:\Github\building-llm-applications\ch11> python -m venv env_ch11
PS C:\Github\building-llm-applications\ch11> .\env_ch11\Scripts\activate
(env_ch11) PS C:\Github\building-llm-applications\ch11>
```

<Parallel>
<template #en>

Once your environment is activated, install the required dependencies:

</template>
<template #vi>

Khi môi trường đã kích hoạt, hãy cài các phụ thuộc cần thiết:

</template>
</Parallel>

```powershell
(env_ch11) PS C:\Github\building-llm-applications\ch11> pip install -r .\requirements.txt
```

<Parallel>
<template #en>

Your project environment is now ready for development.

</template>
<template #vi>

Môi trường project của bạn giờ đã sẵn sàng để phát triển.

</template>
</Parallel>

### <span class="hh-en">Add your OpenAI API key</span> <span class="hh-vi">Thêm OpenAI API key</span>

<Parallel>
<template #en>

Create a .env file in your project root and add your OpenAI API key:

</template>
<template #vi>

Hãy tạo một file .env trong thư mục gốc project và thêm OpenAI API key:

</template>
</Parallel>

```text
OPENAI_API_KEY=<Your OPENAI_API_KEY>
```

### <span class="hh-en">Configure VS Code debugging</span> <span class="hh-vi">Cấu hình debug VS Code</span>

<Parallel>
<template #en>

For smooth debugging, add the following launch.json to your .vscode directory:

</template>
<template #vi>

Để gỡ lỗi mượt, hãy thêm launch.json sau vào thư mục .vscode:

</template>
</Parallel>

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Python Debugger: Current File",
            "type": "debugpy",
            "request": "launch",
            "program": "${file}",
            "console": "integratedTerminal"
        }
    ]
}
```

<Parallel>
<template #en>

Organize your implementation files:

We'll use the naming convention main_x_y.py for our scripts. The "x" represents the feature (e.g., main_1_1.py for the initial travel info agent, main_2_1.py when adding weather), while "y" is the version of that feature as we iterate. This will make it easy for you to compare versions and follow the progression of the implementation.

::: info Note
The code in these examples is intentionally simplified to focus on core functionality. Error handling and defensive programming are omitted for clarity and learning purposes.
:::

</template>
<template #vi>

Hãy tổ chức các file triển khai:

Ta sẽ dùng quy ước đặt tên main_x_y.py cho các script. "x" biểu diễn tính năng (ví dụ main_1_1.py cho agent thông tin du lịch ban đầu, main_2_1.py khi thêm thời tiết), còn "y" là phiên bản của tính năng đó qua các lần lặp. Nhờ vậy bạn dễ so sánh các bản và theo dõi tiến trình triển khai.

::: info Lưu ý
Code trong các ví dụ này cố ý đơn giản hóa để tập trung vào chức năng cốt lõi. Xử lý lỗi và lập trình phòng thủ được lược cho rõ ràng và dễ học.
:::

</template>
</Parallel>

### <span class="hh-en">11.1.2 Loading Environment Variables</span> <span class="hh-vi">11.1.2 Tải biến môi trường</span>

<Parallel>
<template #en>

Once your .env file is ready, you can load your API key at the top of your script as follows (see Listing 11.1):

**Listing 11.1 Loading environment variables**

</template>
<template #vi>

Khi file .env đã sẵn sàng, bạn có thể tải API key ở đầu script như sau (xem liệt kê 11.1):

**Liệt kê 11.1 Tải biến môi trường**

</template>
</Parallel>

```python
from dotenv import load_dotenv

load_dotenv()  # A
```

### <span class="hh-en">11.1.3 Preparing the Travel Information Vector Store</span> <span class="hh-vi">11.1.3 Chuẩn bị kho vector thông tin du lịch</span>

<Parallel>
<template #en>

To enable our travel information agent to answer queries about Cornwall destinations, we first need a way to store and efficiently retrieve relevant information. The approach here draws on techniques you saw in the Retrieval-Augmented Generation (RAG) section, but streamlines them for this agent-centric context. At a high level, we'll download travel content for a set of Cornwall destinations from WikiVoyage, break the text into manageable chunks, embed those chunks into vector representations, and then store everything in a Chroma vector store. We'll also encapsulate the initialization logic in a singleton pattern to ensure the vector store is only built once during the agent's lifetime.

The following code (listing 11.2) sets up this vector store, making it easy to retrieve relevant travel information as the agent operates.

**Listing 11.2 Preparing the Travel Information Vector Store**

</template>
<template #vi>

Để agent thông tin du lịch trả lời được truy vấn về các điểm đến Cornwall, trước tiên ta cần một cách lưu và truy hồi hiệu quả thông tin liên quan. Cách ở đây mượn các kỹ thuật bạn đã thấy trong phần Retrieval-Augmented Generation (RAG) nhưng gọn lại cho ngữ cảnh agent này. Ở mức cao, ta sẽ tải nội dung du lịch cho một tập điểm đến Cornwall từ WikiVoyage, bẻ text thành các chunk vừa tay, nhúng các chunk thành biểu diễn vector, rồi lưu mọi thứ vào một vector store Chroma. Ta cũng sẽ gói logic khởi tạo trong một singleton pattern để bảo đảm vector store chỉ dựng một lần trong đời agent.

Code sau (liệt kê 11.2) dựng vector store này để dễ truy hồi thông tin du lịch liên quan khi agent vận hành.

**Liệt kê 11.2 Chuẩn bị vector store thông tin du lịch**

</template>
</Parallel>

```python
UK_DESTINATIONS = [  # A
    "Cornwall",
    "North_Cornwall",
    "South_Cornwall",
    "West_Cornwall",
]

async def build_vectorstore(destinations: Sequence[str]) -> Chroma:  # B
    """Download WikiVoyage pages and create a Chroma vector store."""
    urls = [f"https://en.wikivoyage.org/wiki/{slug}" for slug in destinations]
    loader = AsyncHtmlLoader(urls)  # C
    print("Downloading destination pages ...")  # C
    docs = await loader.aload()  # C

    splitter = RecursiveCharacterTextSplitter(chunk_size=1024, chunk_overlap=128)
    chunks = sum([splitter.split_documents([d]) for d in docs], [])  # D

    print(f"Embedding {len(chunks)} chunks ...")  # E
    vectordb_client = Chroma.from_documents(chunks, embedding=OpenAIEmbeddings())
    print("Vector store ready.\n")
    return vectordb_client  # F

# Singleton pattern (build once)
_ti_vectorstore_client: Chroma | None = None  # G

def get_travel_info_vectorstore() -> Chroma:  # H
    global _ti_vectorstore_client
    if _ti_vectorstore_client is None:
        if not os.environ.get("OPENAI_API_KEY"):
            raise RuntimeError("Set the OPENAI_API_KEY env variable and re-run.")
        _ti_vectorstore_client = asyncio.run(build_vectorstore(UK_DESTINATIONS))
    return _ti_vectorstore_client  # I

ti_vectorstore_client = get_travel_info_vectorstore()  # J
ti_retriever = ti_vectorstore_client.as_retriever()  # K
```

<Parallel>
<template #en>

This setup starts by defining a list of Cornwall-related destinations that serve as the basis for information retrieval. The build_vectorstore() asynchronous function constructs URLs for each destination and uses an asynchronous loader to fetch the corresponding WikiVoyage pages. Once the pages are downloaded, the text is split into overlapping chunks to ensure that information remains contextually meaningful. These chunks are then embedded using OpenAI's embedding models and stored in a Chroma vector store, making them quickly searchable by semantic similarity.

To prevent unnecessary recomputation and data downloads, the singleton pattern is used for the vector store client. The get_travel_info_vectorstore() function ensures that the vector store is only built once and is reused for all future retrievals. At the end, the vector store client is instantiated, and a retriever object is created from it—this retriever will be the agent's interface for accessing Cornwall travel information. This foundation allows the agent to efficiently answer user queries about destinations, using up-to-date knowledge sourced directly from WikiVoyage.

</template>
<template #vi>

Thiết lập này bắt đầu bằng việc định nghĩa một danh sách điểm đến Cornwall làm nền cho truy hồi thông tin. Hàm bất đồng bộ build_vectorstore() dựng URL cho mỗi điểm đến và dùng một loader bất đồng bộ để lấy các trang WikiVoyage tương ứng. Khi các trang đã tải, text được chia thành các chunk chồng lấn để bảo đảm thông tin vẫn ý nghĩa về ngữ cảnh. Các chunk sau đó được nhúng bằng embedding model của OpenAI và lưu trong vector store Chroma để tìm nhanh theo tương đồng ngữ nghĩa.

Để tránh tính lại và tải lại không cần, singleton pattern được dùng cho client vector store. Hàm get_travel_info_vectorstore() bảo đảm vector store chỉ dựng một lần và tái dùng cho mọi lần truy hồi sau. Cuối cùng, client vector store được khởi tạo và một đối tượng retriever được tạo từ nó — retriever này sẽ là giao diện của agent để truy cập thông tin du lịch Cornwall. Nền này cho phép agent trả lời hiệu quả truy vấn người dùng về các điểm đến bằng tri thức cập nhật lấy thẳng từ WikiVoyage.

</template>
</Parallel>

## <span class="hh-en">11.2 Enabling Agents to Call Tools</span> <span class="hh-vi">11.2 Cho phép agent gọi tool</span>

<Parallel>
<template #en>

Now that we have our vector store retriever ready, the next step is to expose this retrieval capability as a tool the agent can use. This is where the concept of tool calling—a major advance in modern agent frameworks—enters the picture.

</template>
<template #vi>

Giờ vector store retriever đã sẵn sàng, bước tiếp là phơi năng lực truy hồi này thành một tool để agent dùng. Đây là lúc khái niệm tool calling — một tiến bộ lớn trong các framework agent hiện đại — bước vào bức tranh.

</template>
</Parallel>

### <span class="hh-en">11.2.1 From Function Calling to Tool Calling</span> <span class="hh-vi">11.2.1 Từ gọi hàm sang gọi tool</span>

<Parallel>
<template #en>

LLMs like those from OpenAI initially introduced function calling: a mechanism that allows the model to request specific functions, passing structured arguments, based on the needs of a given prompt. This concept quickly evolved into the more general tool calling protocol, now widely supported by major LLM providers. With tool calling, models can invoke not just custom functions but also a variety of built-in or external "tools," handling everything from code execution to external API lookups.

This evolution has made agent implementations dramatically simpler and more robust, particularly when using the ReAct (Reasoning and Acting) design pattern. The ReAct pattern, introduced by Yao et al. in their 2022 paper "ReAct: Synergizing Reasoning and Acting in Language Models", enables LLMs to interleave reasoning steps ("thoughts") with tool invocations ("actions"). In effect, the model can break a task into smaller pieces, use tools where appropriate, and synthesize an answer step by step.

Here's a simplified view of the ReAct pattern as a process diagram (see <FigRef figs="11.1">figure 11.1</FigRef>):

</template>
<template #vi>

Các LLM như của OpenAI ban đầu giới thiệu function calling: một cơ chế cho phép mô hình yêu cầu các hàm cụ thể, truyền argument có cấu trúc, dựa trên nhu cầu của prompt. Khái niệm này nhanh chóng tiến hóa thành giao thức tool calling tổng quát hơn, giờ được các nhà cung cấp LLM lớn hỗ trợ rộng rãi. Với tool calling, mô hình có thể gọi không chỉ hàm tùy chỉnh mà cả nhiều "tool" dựng sẵn hay bên ngoài, lo mọi thứ từ chạy code tới tra cứu API ngoài.

Tiến hóa này khiến triển khai agent đơn giản và vững hơn hẳn, nhất là khi dùng mẫu thiết kế ReAct (Reasoning and Acting). Mẫu ReAct — do Yao và cộng sự giới thiệu trong bài báo 2022 "ReAct: Synergizing Reasoning and Acting in Language Models" — cho phép LLM xen kẽ các bước suy luận ("thought") với các lần gọi tool ("action"). Thực chất, mô hình có thể bẻ tác vụ thành mảnh nhỏ, dùng tool nơi phù hợp và tổng hợp đáp án từng bước.

Dưới đây là góc nhìn đơn giản của mẫu ReAct dưới dạng biểu đồ quy trình (xem <FigRef figs="11.1">hình 11.1</FigRef>):

</template>
</Parallel>

<figure id="fig-11-1" data-figs="11.1">
  <img src="/figs/ch11/fig-11-1.jpg" alt="Fig. 11.1 The ReAct pattern" />
  <figcaption><strong>Fig. 11.1</strong> The ReAct pattern alternates between reasoning ("Re") and action ("Act"), enabling the agent to process a user question by thinking, calling tools as needed, and following up with further reasoning before delivering the final answer.<br><strong>Hình 11.1</strong> Mẫu ReAct luân phiên giữa suy luận ("Re") và hành động ("Act"), cho phép agent xử lý câu hỏi bằng cách suy nghĩ, gọi tool khi cần và tiếp tục suy luận thêm trước khi đưa đáp án cuối.</figcaption>
</figure>

<Parallel>
<template #en>

The ReAct pattern, as illustrated in the diagram, begins with a user question that initiates the process. The agent first enters a Reasoning phase (labeled as "Re: Reasoning - Thought"), where the language model considers the user's input and determines the necessary next steps. If additional information or actions are needed, the agent transitions to the Action phase ("Act: Action - Tool Call"), where it calls one or more tools—such as performing a semantic search or invoking an API.

After the tool call is completed, the agent returns to another Reasoning phase ("Re: Reasoning - Follows Up"), in which it incorporates the results from the tool into its ongoing line of reasoning. This may lead to further tool calls, or the agent may determine that it now has enough information to formulate a response. Finally, the process concludes with the agent providing a Final Answer to the user.

This stepwise interplay between reasoning ("Re") and acting ("Act") embodies the core of the ReAct pattern, allowing agents to dynamically combine thought and action as they work toward solving the user's query.

::: info Note
With the introduction of the OpenAI Responses API, the transition from function calling to tool calling has accelerated. The Responses API is designed specifically for structured tool use, and has largely superseded the older Completion API for agentic applications.
:::

</template>
<template #vi>

Mẫu ReAct như minh họa trong biểu đồ bắt đầu bằng một câu hỏi người dùng khởi động quy trình. Agent trước tiên vào pha Suy luận (nhãn "Re: Reasoning - Thought"), nơi mô hình ngôn ngữ cân nhắc input người dùng và xác định các bước tiếp cần thiết. Nếu cần thêm thông tin hay hành động, agent chuyển sang pha Hành động ("Act: Action - Tool Call") để gọi một hay nhiều tool — như tìm kiếm ngữ nghĩa hay gọi API.

Sau khi gọi tool xong, agent quay lại một pha Suy luận nữa ("Re: Reasoning - Follows Up") để đưa kết quả từ tool vào mạch suy luận. Việc này có thể dẫn tới thêm tool call, hay agent có thể thấy đã đủ thông tin để soạn câu trả lời. Cuối cùng, quy trình kết thúc khi agent đưa Đáp án cuối (Final Answer) cho người dùng.

Tương tác từng bước giữa suy luận ("Re") và hành động ("Act") này là cốt lõi của mẫu ReAct, cho phép agent kết hợp động suy nghĩ và hành động khi giải quyết truy vấn.

::: info Lưu ý
Với sự ra đời của OpenAI Responses API, chuyển đổi từ function calling sang tool calling đã tăng tốc. Responses API thiết kế riêng cho dùng tool có cấu trúc và đã thay thế phần lớn Completion API cũ cho các ứng dụng agentic.
:::

</template>
</Parallel>

### <span class="hh-en">11.2.2 How Tool Calling Works with LLMs</span> <span class="hh-vi">11.2.2 Gọi tool hoạt động thế nào với LLM</span>

<Parallel>
<template #en>

OpenAI's tool calling supports several types of tools—including user-defined functions, code interpreters, and native capabilities like web browsing. At a high level, when you register a tool with the LLM, you expose both the function signature (name and parameters) and a textual description. The model then decides, at runtime, when and how to use each tool based on the user's input and the context of the conversation.

In LangGraph, tools can be registered using either a class-based or decorator-based approach. We'll use the decorator-based approach for clarity and conciseness.

Let's implement our semantic search tool as a function decorated with `@tool`, making it available to the agent for tool calling, as shown in listing 11.3:

**Listing 11.3 LangGraph attribute-based tool definition**

</template>
<template #vi>

Tool calling của OpenAI hỗ trợ nhiều loại tool — gồm hàm người dùng định nghĩa, trình thông dịch code và năng lực gốc như duyệt web. Ở mức cao, khi bạn đăng ký một tool với LLM, bạn phơi cả chữ ký hàm (tên và tham số) lẫn một mô tả text. Mô hình sau đó quyết định lúc chạy khi nào và ra sao dùng mỗi tool dựa trên input người dùng và context hội thoại.

Trong LangGraph, tool có thể đăng ký bằng cách dựa trên lớp hay dựa trên decorator. Ta sẽ dùng cách decorator cho rõ ràng và gọn.

Ta hãy triển khai tool tìm kiếm ngữ nghĩa dưới dạng một hàm trang trí bằng `@tool` để agent dùng cho tool calling như trong liệt kê 11.3:

**Liệt kê 11.3 Định nghĩa tool theo thuộc tính trong LangGraph**

</template>
</Parallel>

```python
@tool  # A
def search_travel_info(query: str) -> str:  # B
    """Search embedded WikiVoyage content for information about destinations."""
    docs = ti_retriever.invoke(query)  # C
    top = docs[:4] if isinstance(docs, list) else docs  # C
    return "\n---\n".join(d.page_content for d in top)  # D
```

<Parallel>
<template #en>

This decorated function, search_travel_info(), is now recognized as a tool: it takes a user query, searches the vector store for relevant WikiVoyage content, and returns up to four top results as a single string. The `@tool` decorator ensures that the function's name, description, and parameter schema are all available to the LLM for tool calling.

</template>
<template #vi>

Hàm trang trí này — search_travel_info() — giờ được nhận là một tool: nó nhận truy vấn người dùng, tìm trong vector store nội dung WikiVoyage liên quan và trả tối đa bốn kết quả đầu thành một chuỗi duy nhất. Decorator `@tool` bảo đảm tên hàm, mô tả và schema tham số đều sẵn cho LLM dùng tool calling.

</template>
</Parallel>

### <span class="hh-en">11.2.3 Registering Tools with the LLM</span> <span class="hh-vi">11.2.3 Đăng ký tool với LLM</span>

<Parallel>
<template #en>

To enable the agent to use our semantic search tool, we must register it with the LLM so that the model knows both the function's signature and its intended purpose. In LangChain, this is achieved using the bind_tools protocol, but it is instructive to see how this works at the OpenAI API level first.

With the introduction of the OpenAI Responses API, the way tools (and functions) are registered has become more standardized and explicit. Now, you provide a structured definition of your tool—specifying its name, description, and parameter schema. The model can then return responses that explicitly request tool invocations, passing arguments as needed. For further details, you can consult the OpenAI function calling documentation (`https://platform.openai.com/docs/guides/function-calling?api-mode=responses`).

</template>
<template #vi>

Để agent dùng được tool tìm kiếm ngữ nghĩa, ta phải đăng ký nó với LLM để mô hình biết cả chữ ký hàm lẫn mục đích dụng. Trong LangChain, việc này làm bằng giao thức bind_tools, nhưng xem trước cách nó chạy ở mức OpenAI API sẽ bổ ích.

Với sự ra đời của OpenAI Responses API, cách đăng ký tool (và hàm) đã chuẩn và tường minh hơn. Giờ bạn cung cấp một định nghĩa có cấu trúc của tool — nêu tên, mô tả và schema tham số. Mô hình sau đó có thể trả câu trả lời yêu cầu tường minh các lần gọi tool, truyền argument khi cần. Để biết thêm, bạn có thể tham khảo tài liệu function calling của OpenAI (`https://platform.openai.com/docs/guides/function-calling?api-mode=responses`).

</template>
</Parallel>

### <span class="hh-en">Example: Manual Tool Registration with OpenAI API</span> <span class="hh-vi">Ví dụ: Đăng ký tool thủ công bằng OpenAI API</span>

<Parallel>
<template #en>

Suppose you wanted to expose our search_travel_info function directly to the OpenAI API (without using LangChain). You would define the tool's schema as shown in Listing 11.4. Note that this example is for illustration only and is not included in the book's provided source code.

**Listing 11.4 Manual tool registration with OpenAI API**

</template>
<template #vi>

Giả sử bạn muốn phơi hàm search_travel_info thẳng cho OpenAI API (không dùng LangChain). Bạn sẽ định nghĩa schema của tool như trong liệt kê 11.4. Lưu ý ví dụ này chỉ để minh họa và không có trong source code kèm sách.

**Liệt kê 11.4 Đăng ký tool thủ công với OpenAI API**

</template>
</Parallel>

```python
search_travel_info_tool = {
    "type": "function",  # A
    "function": {
        "name": "search_travel_info",  # B
        "description": "Search embedded WikiVoyage content for information about destinations and resorts.",  # C
        "parameters": {  # D
            "type": "object",  # E
            "properties": {
                "query": {  # F
                    "type": "string",
                    "description": "A natural language query about a destination.",  # G
                }
            },
            "required": ["query"]  # H
        }
    }
}

# Register the tool (function) when making a chat completion request
response = client.chat.completions.create(
    model="gpt-4o",  # I
    messages=[
        {"role": "user", "content": "Tell me about surfing in Cornwall."}  # J
    ],
    tools=[search_travel_info_tool],  # K
    tool_choice="auto",  # let the model decide when to use the tool #L
)
```

<Parallel>
<template #en>

In this example, you explicitly define the tool's metadata and parameters, and then pass it in the tools argument of your API call. When the model decides it needs to call search_travel_info, it will return a structured tool call in its response. Your application must then handle the invocation of the Python function, passing the model-generated arguments, and send the results back to the LLM if the conversation continues.

</template>
<template #vi>

Trong ví dụ này, bạn định nghĩa tường minh metadata và tham số của tool rồi truyền nó trong argument tools của gọi API. Khi mô hình thấy cần gọi search_travel_info, nó sẽ trả một tool call có cấu trúc trong câu trả lời. Ứng dụng của bạn sau đó phải lo gọi hàm Python, truyền các argument do mô hình sinh, và gửi kết quả về cho LLM nếu hội thoại tiếp tục.

</template>
</Parallel>

### <span class="hh-en">Registering Tools in LangChain</span> <span class="hh-vi">Đăng ký tool trong LangChain</span>

<Parallel>
<template #en>

LangChain automates much of this process. You simply define your tool as a decorated Python function, and then register it with the LLM. You can see in listing 11.5 how this looks in code:

**Listing 11.5 Registering tools in LangChain**

</template>
<template #vi>

LangChain tự động hóa phần lớn quy trình này. Bạn chỉ cần định nghĩa tool dưới dạng hàm Python trang trí rồi đăng ký nó với LLM. Bạn có thể thấy trong liệt kê 11.5 code trông ra sao:

**Liệt kê 11.5 Đăng ký tool trong LangChain**

</template>
</Parallel>

```python
TOOLS = [search_travel_info]  # A

llm_model = ChatOpenAI(temperature=0, model="gpt-4.1-mini",  # B
    use_responses_api=True)  # B
llm_with_tools = llm_model.bind_tools(TOOLS)  # C
```

<Parallel>
<template #en>

Here, we list the available tools (currently just search_travel_info), instantiate the GPT-4.1-mini chat model (with Responses API support), and use .bind_tools(TOOLS) to expose those tools to the model for tool calling.

LangChain handles the translation between your Python code and the OpenAI function/tool-calling protocol, including automatically generating the appropriate JSON schema from your function signature and docstring.

This setup ensures that whenever the model receives a user message, it can autonomously decide if and when to call any registered tool, structuring its responses according to the tool calling protocol.

::: info Note
If you're using a model other than OpenAI, or you prefer not to use the Responses API, tool calling can still work—though the capabilities and structure of the responses may differ. The older Completion API is still available, but for most agentic use cases, the newer Responses API is recommended for its clarity, power, and alignment with evolving best practices.
:::

</template>
<template #vi>

Ở đây ta liệt kê các tool hiện có (hiện chỉ search_travel_info), khởi tạo chat model GPT-4.1-mini (có hỗ trợ Responses API) và dùng .bind_tools(TOOLS) để phơi các tool cho mô hình dùng tool calling.

LangChain lo dịch giữa code Python của bạn và giao thức function/tool-calling của OpenAI, gồm cả tự sinh JSON schema phù hợp từ chữ ký hàm và docstring.

Thiết lập này bảo đảm mỗi khi mô hình nhận một message người dùng, nó có thể tự quyết có gọi và khi nào gọi bất kỳ tool đã đăng ký nào, cấu trúc câu trả lời theo giao thức tool calling.

::: info Lưu ý
Nếu bạn dùng mô hình khác OpenAI hay không muốn dùng Responses API, tool calling vẫn chạy được — dù năng lực và cấu trúc câu trả lời có thể khác. Completion API cũ vẫn dùng được, nhưng với hầu hết use case agentic, Responses API mới được khuyên nhờ rõ ràng, mạnh và ăn khớp với thực hành tốt đang tiến hóa.
:::

</template>
</Parallel>

### <span class="hh-en">11.2.4 Agent State: Tracking the Conversation</span> <span class="hh-vi">11.2.4 State agent: theo dõi hội thoại</span>

<Parallel>
<template #en>

In our implementation, the agent's state is simply a collection of LLM messages that track the entire conversation. This is defined as follows:

</template>
<template #vi>

Trong triển khai của ta, state của agent đơn giản là một tập message LLM theo dõi toàn bộ hội thoại. Nó được định nghĩa như sau:

</template>
</Parallel>

```python
class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], operator.add]
```

<Parallel>
<template #en>

Here, AgentState only contains the sequence of messages exchanged between the user, the agent, and any tool responses. This keeps the design simple.

</template>
<template #vi>

Ở đây, AgentState chỉ chứa chuỗi message trao đổi giữa người dùng, agent và các câu trả lời tool. Nhờ vậy thiết kế đơn giản.

</template>
</Parallel>

### <span class="hh-en">11.2.5 Executing Tool Calls</span> <span class="hh-vi">11.2.5 Thực thi gọi tool</span>

<Parallel>
<template #en>

The core of the tool execution logic is implemented in a node that examines the LLM's most recent message, extracts any tool calls requested by the model, and invokes the corresponding functions with the provided arguments. Each tool's output is then wrapped in a message and appended to the conversation state.

A simplified implementation is shown in listing 11.6.

**Listing 11.6 Tool execution implemented from scratch**

</template>
<template #vi>

Lõi của logic chạy tool được triển khai trong một node xem xét message mới nhất của LLM, trích các tool call mà mô hình yêu cầu và gọi các hàm tương ứng với argument cung cấp. Output mỗi tool sau đó được gói trong một message và nối vào state hội thoại.

Một triển khai đơn giản được trình bày trong liệt kê 11.6.

**Liệt kê 11.6 Chạy tool tự triển khai từ đầu**

</template>
</Parallel>

```python
class ToolsExecutionNode:  # A
    """Execute tools requested by the LLM in the last AIMessage."""

    def __init__(self, tools: Sequence):  # B
        self._tools_by_name = {t.name: t for t in tools}

    def __call__(self, state: dict):  # C
        messages: Sequence[BaseMessage] = state.get("messages", [])

        last_msg = messages[-1]  # D
        tool_messages: list[ToolMessage] = []  # E
        tool_calls = getattr(last_msg, "tool_calls", [])  # F

        for tool_call in tool_calls:  # G
            tool_name = tool_call["name"]  # H
            tool_args = tool_call["args"]  # I
            tool = self._tools_by_name[tool_name]  # J
            result = tool.invoke(tool_args)  # K
            tool_messages.append(
                ToolMessage(
                    content=json.dumps(result),  # L
                    name=tool_name,
                    tool_call_id=tool_call["id"],
                )
            )

        return {"messages": tool_messages}  # M

tools_execution_node = ToolsExecutionNode(TOOLS)  # N
```

<Parallel>
<template #en>

This pattern allows the agent to handle multiple tool calls in a single step. The tools execution node inspects the LLM's latest response, invokes each requested tool by name, collects the results, and formats them for the next stage in the conversation. In a typical agent workflow, these tool results are sent back to the LLM, which incorporates the new information to either reason further or generate a direct answer to the user's query.

Although I've shown you how to implement tool calling from scratch for learning purposes, you usually won't need to write this logic yourself in practice, as shown in the sidebar.

</template>
<template #vi>

Mẫu này cho phép agent xử lý nhiều tool call trong một bước. Node chạy tool xem xét câu trả lời mới nhất của LLM, gọi mỗi tool được yêu cầu theo tên, gom kết quả và định dạng chúng cho chặng tiếp trong hội thoại. Trong một workflow agent điển hình, các kết quả tool này được gửi về cho LLM để nó đưa thông tin mới vào suy luận tiếp hay sinh thẳng đáp án cho truy vấn.

Dù tôi đã chỉ bạn cách tự triển khai tool calling từ đầu để học, thực tế bạn thường không cần tự viết logic này như khung bên cho thấy.

</template>
</Parallel>

### <span class="hh-en">The Built-in ToolNode Class</span> <span class="hh-vi">Lớp ToolNode dựng sẵn</span>

<Parallel>
<template #en>

LangGraph provides a built-in class, ToolNode, which performs the same function as our custom ToolsExecutionNode. For most applications, you can use:

</template>
<template #vi>

LangGraph có sẵn một lớp dựng sẵn là ToolNode, làm đúng chức năng của ToolsExecutionNode tự viết. Với hầu hết ứng dụng, bạn có thể dùng:

</template>
</Parallel>

```python
tools_execution_node = ToolNode(TOOLS)
```

<Parallel>
<template #en>

This saves you from having to implement the tools execution logic manually, streamlining your agent development process.

Now that you understand how tool execution is managed, let's explore how the agent, guided by the LLM, determines which tools to call—or whether it already has enough information to generate the final answer.

</template>
<template #vi>

Nhờ vậy bạn khỏi phải tự triển khai logic chạy tool, giúp quy trình phát triển agent gọn gàng.

Giờ bạn đã hiểu việc chạy tool được quản lý ra sao, ta hãy khám phá cách agent — dẫn dắt bởi LLM — xác định gọi tool nào, hay liệu đã đủ thông tin để sinh đáp án cuối.

</template>
</Parallel>

### <span class="hh-en">11.2.6 The LLM Node: Coordinating Reasoning and Action</span> <span class="hh-vi">11.2.6 Node LLM: điều phối suy luận và hành động</span>

<Parallel>
<template #en>

Next, we add an LLM node to our LangGraph workflow, as shown in listing 11.7.

**Listing 11.7 LLM Node**

</template>
<template #vi>

Tiếp theo, ta thêm một node LLM vào workflow LangGraph như trong liệt kê 11.7.

**Liệt kê 11.7 Node LLM**

</template>
</Parallel>

```python
def llm_node(state: AgentState):  # A
    """LLM node that decides whether to call the search tool."""
    current_messages = state["messages"]  # B
    respose_message = llm_with_tools.invoke(current_messages)  # C

    return {"messages": [respose_message]}  # D
```

<Parallel>
<template #en>

This node takes the agent state (a list of messages) and forwards them to the LLM for processing. Because we are using an LLM with tool calling enabled (llm_with_tools), the model automatically understands when to issue tool calls and when to produce a final answer:

- If the last message is a user question, the LLM can decide to request a tool call (or multiple calls) to retrieve relevant information.
- If the last message(s) are tool results, the LLM integrates those responses, reasons further, and may either produce a final answer or request additional tool calls if needed.

The model returns either an AIMessage with a final answer in the content field, or additional tool calls in the tool_calls field, depending on the situation. This flexible, reactive loop is at the heart of all modern agent implementations—and it's what makes today's LLM-based agents so capable.

</template>
<template #vi>

Node này nhận state agent (một danh sách message) và chuyển chúng cho LLM xử lý. Vì ta dùng một LLM đã bật tool calling (llm_with_tools), mô hình tự hiểu khi nào phát tool call và khi nào cho đáp án cuối:

- Nếu message cuối là câu hỏi người dùng, LLM có thể quyết định yêu cầu một tool call (hay nhiều call) để lấy thông tin liên quan.
- Nếu các message cuối là kết quả tool, LLM tích hợp các câu trả lời đó, suy luận tiếp và có thể cho đáp án cuối hay yêu cầu thêm tool call nếu cần.

Mô hình trả về hoặc một AIMessage với đáp án cuối trong trường content, hoặc thêm tool call trong trường tool_calls, tùy tình huống. Vòng lặp linh hoạt, phản ứng này là trái tim của mọi triển khai agent hiện đại — và là điều khiến các agent LLM ngày nay mạnh đến vậy.

</template>
</Parallel>
