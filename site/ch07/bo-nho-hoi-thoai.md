---
title: "Chatbot Memory of Message History"
description: "Thêm bộ nhớ hội thoại vào chain RAG bằng ChatPromptTemplate và ChatMessageHistory."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nạp dữ liệu</span><span class=\"nav-en\">Content Ingestion</span></span>"
  link: "/ch07/nap-du-lieu"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">LangSmith và RetrievalQA</span><span class=\"nav-en\">LangSmith and RetrievalQA</span></span>"
  link: "/ch07/langsmith-retrievalqa"
---

# <span class="hh-en">Chatbot Memory of Message History</span> <span class="hh-vi">Bộ nhớ lịch sử tin nhắn của chatbot</span>

## <span class="hh-en">7.4 Chatbot memory of message history</span> <span class="hh-vi">7.4 Bộ nhớ lịch sử tin nhắn của chatbot</span>

<Parallel>
<template #en>

One of the most useful features of an LLM-based chatbot, compared to an LLM-based engine, is its ability to remember previous questions and responses, allowing you to continue querying until you get a satisfactory answer. This capability is crucial for providing context to each new prompt.

Let's see how to incorporate message history into the RAG setup we finalized in the previous section, which I have summarized in listing 7.3 for convenience:

**Listing 7.3 Initial RAG Setup Before Incorporating Message History**

```python
from langchain_core.runnables import RunnablePassthrough
from langchain_core.prompts import PromptTemplate

from langchain_openai import ChatOpenAI

rag_prompt_template = """Use the following pieces of context to answer the question at the end.
If you don't know the answer, just say that you don't know, don't try to make up an answer.
Use three sentences maximum and keep the answer as concise as possible.
{context}
Question: {question}
Helpful Answer:"""

rag_prompt = PromptTemplate.from_template(rag_prompt_template)

retriever = vector_db.as_retriever()

question_feeder = RunnablePassthrough()

chatbot = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model_name="gpt-4o-mini")

rag_chain = {"context": retriever, "question": question_feeder} | rag_prompt | chatbot

def execute_chain(chain, question):
    answer = rag_chain.invoke(question)
    return answer
```

First, we should amend the prompt to include message history.

</template>
<template #vi>

Một trong những tính năng hữu ích nhất của chatbot dùng LLM so với engine dùng LLM là khả năng nhớ các câu hỏi và câu trả lời trước, cho phép bạn tiếp tục truy vấn tới khi được đáp án vừa ý. Năng lực này rất cốt yếu để cung cấp context cho mỗi prompt mới.

Ta hãy xem cách đưa lịch sử tin nhắn (message history) vào thiết lập RAG ta đã chốt ở mục trước — tôi đã tóm tắt trong liệt kê 7.3 cho tiện:

**Liệt kê 7.3 Thiết lập RAG ban đầu trước khi đưa lịch sử tin nhắn vào**

```python
from langchain_core.runnables import RunnablePassthrough
from langchain_core.prompts import PromptTemplate

from langchain_openai import ChatOpenAI

rag_prompt_template = """Use the following pieces of context to answer the question at the end.
If you don't know the answer, just say that you don't know, don't try to make up an answer.
Use three sentences maximum and keep the answer as concise as possible.
{context}
Question: {question}
Helpful Answer:"""

rag_prompt = PromptTemplate.from_template(rag_prompt_template)

retriever = vector_db.as_retriever()

question_feeder = RunnablePassthrough()

chatbot = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model_name="gpt-4o-mini")

rag_chain = {"context": retriever, "question": question_feeder} | rag_prompt | chatbot

def execute_chain(chain, question):
    answer = rag_chain.invoke(question)
    return answer
```

Trước hết, ta nên sửa prompt để gồm cả lịch sử tin nhắn.

</template>
</Parallel>

### <span class="hh-en">7.4.1 Amending the Prompt</span> <span class="hh-vi">7.4.1 Sửa đổi prompt</span>

<Parallel>
<template #en>

The original RAG prompt doesn't account for message history, so we need to modify it. Since message history is a core feature of the memory-enabled RAG design, we should use a different prompt helper than PromptTemplate.from_template. This helper was based on a template parameterized by a user question ( {question}) and the context ( {context}) pulled by the retriever from the vector store. LangChain provides a more suitable prompt helper, ChatPromptTemplate.from_messages, which creates a prompt from a list of chat messages.

**Chat Messages**

Most chat-oriented LLMs use a standard format for messages and roles associated with chat messages. A chat message is typically a key-value pair like this:

```python
("role": "message text")
```

Where:

- "role" can be "system", "human", or "ai" (see table 7.1 for descriptions).
- "message text" stands for the text of the exchanged message.

**Table 7.1 Chat Message Roles**

| Role | Description | Sample message |
|---|---|---|
| System | This role represents the chatbot application. You typically create one system message at startup to instruct the chatbot on its persona. | You are a world-class expert in Roman and Greek history, especially in towns located in southern Italy. Provide interesting insights on local history and recommend places to visit with knowledgeable and engaging answers. |
| Human | This message comes from a user, typically a question. | Can you please recommend some attractions around Paestum and give me some information on them? |
| AI | This is the synthesized response from the LLM. | The best attractions in Paestum are the three Greek temples built around 500 BC. |
| Custom | You can use other non-standard roles to incorporate messages containing useful information. For example, "Context" for text retrieved from the vector store, or "Chat History" for the entire chat history. |  |

A chat history is a list of such messages:

```python
chat_history = [
    ("system", "You are a world-class expert in Roman and Greek history, especially in towns located in southern Italy. Provide interesting insights on local history and recommend places to visit with knowledgeable and engaging answers."),
    ("human", "Can you please recommend some attractions around Paestum and give me some information on them?"),
    ("context", "Paestum was a major ancient Greek city on the coast of the Tyrrhenian Sea."),
    ("ai", "The best attractions in Paestum are the three Greek temples built around 500 BC.")
]
```

**Chat-Based Prompt**

Now that you understand how to model chat messages, you can create a message-based prompt:

```python
from langchain_core.prompts import ChatPromptTemplate
rag_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful assistant, world-class expert in Roman and Greek history."),
        ("chat_history", "{chat_history_messages}"),
        ("context", "{retrieved_context}"),
        ("human", "{question}"),
    ]
)
```

You will re-instantiate this prompt at each interaction with the user. Specifically, after the initial interaction, which starts with an empty chat_history, you will feed the new {question}, the newly {retrieved_context}, and the accumulated {chat_history_memory}.

You already know how to feed a new question and a newly retrieved context: it's the same as before, but the prompt is now message-based.

In the next section, I will show you how to update the message history at each user interaction.

</template>
<template #vi>

Prompt RAG gốc không tính tới lịch sử tin nhắn nên ta cần sửa nó. Vì lịch sử tin nhắn là tính năng lõi của thiết kế RAG có bộ nhớ, ta nên dùng một prompt helper khác thay vì PromptTemplate.from_template. Helper này dựa trên template tham số hóa bởi câu hỏi người dùng ( {question}) và context ( {context}) mà retriever lấy từ vector store. LangChain có một prompt helper phù hợp hơn là ChatPromptTemplate.from_messages, vốn tạo prompt từ một danh sách tin nhắn chat.

**Tin nhắn chat (Chat Messages)**

Hầu hết LLM hướng chat dùng một định dạng chuẩn cho tin nhắn và vai (role) gắn với tin nhắn chat. Một tin nhắn chat thường là cặp key-value dạng này:

```python
("role": "message text")
```

Trong đó:

- "role" có thể là "system", "human" hay "ai" (xem mô tả trong bảng 7.1).
- "message text" là text của tin nhắn đã trao đổi.

**Bảng 7.1 Các vai tin nhắn chat**

| Vai | Mô tả | Tin nhắn mẫu |
|---|---|---|
| System | Vai này thể hiện ứng dụng chatbot. Bạn thường tạo một tin nhắn system lúc khởi động để chỉ dẫn chatbot về persona của nó. | You are a world-class expert in Roman and Greek history, especially in towns located in southern Italy. Provide interesting insights on local history and recommend places to visit with knowledgeable and engaging answers. (Bạn là chuyên gia hàng đầu thế giới về lịch sử La Mã và Hy Lạp, nhất là các thị trấn miền nam nước Ý. Hãy cho góc nhìn thú vị về lịch sử địa phương và gợi ý nơi nên thăm bằng đáp án am hiểu, cuốn hút.) |
| Human | Tin nhắn này đến từ người dùng, thường là câu hỏi. | Can you please recommend some attractions around Paestum and give me some information on them? (Bạn gợi ý giúp tôi vài điểm tham quan quanh Paestum và cho tôi ít thông tin về chúng được không?) |
| AI | Đây là câu trả lời tổng hợp từ LLM. | The best attractions in Paestum are the three Greek temples built around 500 BC. (Các điểm tham quan đẹp nhất ở Paestum là ba đền Hy Lạp xây khoảng năm 500 TCN.) |
| Custom | Bạn có thể dùng các vai không chuẩn khác để đưa tin nhắn chứa thông tin hữu ích. Ví dụ, "Context" cho text lấy từ vector store, hay "Chat History" cho toàn bộ lịch sử chat. |  |

Lịch sử chat là một danh sách các tin nhắn như vậy:

```python
chat_history = [
    ("system", "You are a world-class expert in Roman and Greek history, especially in towns located in southern Italy. Provide interesting insights on local history and recommend places to visit with knowledgeable and engaging answers."),
    ("human", "Can you please recommend some attractions around Paestum and give me some information on them?"),
    ("context", "Paestum was a major ancient Greek city on the coast of the Tyrrhenian Sea."),
    ("ai", "The best attractions in Paestum are the three Greek temples built around 500 BC.")
]
```

**Prompt dạng chat (Chat-Based Prompt)**

Đã hiểu cách mô hình hóa tin nhắn chat, giờ bạn có thể tạo một prompt dạng tin nhắn:

```python
from langchain_core.prompts import ChatPromptTemplate
rag_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful assistant, world-class expert in Roman and Greek history."),
        ("chat_history", "{chat_history_messages}"),
        ("context", "{retrieved_context}"),
        ("human", "{question}"),
    ]
)
```

Bạn sẽ khởi tạo lại prompt này ở mỗi lần tương tác với người dùng. Cụ thể, sau tương tác đầu — khởi đầu với chat_history rỗng — bạn sẽ đưa {question} mới, {retrieved_context} mới lấy và {chat_history_memory} đã tích lũy.

Bạn đã biết cách đưa câu hỏi mới và context mới lấy: vẫn như trước, nhưng prompt giờ dạng tin nhắn.

Ở mục tiếp theo, tôi sẽ chỉ bạn cách cập nhật lịch sử tin nhắn ở mỗi lần tương tác người dùng.

</template>
</Parallel>

### <span class="hh-en">7.4.2 Updating the Chat Message History</span> <span class="hh-vi">7.4.2 Cập nhật lịch sử tin nhắn chat</span>

<Parallel>
<template #en>

LangChain provides the ChatMessageHistory class to model chat message history. We can instantiate the chat_history_memory variable as a ChatMessageHistory type to hold the chat history:

```python
from langchain_community.chat_message_histories import ChatMessageHistory
chat_history_memory = ChatMessageHistory()
```

You can add messages for Human (user question) and AI (LLM response) to the chat history using the ChatMessageHistory convenience methods listed in Table 7.2.

**Table 7.2 ChatMessageHistory Convenience Methods for Standard Roles**

| Role | Convenience Method |
|---|---|
| Human | add_user_message(user_question) |
| AI | add_ai_message(llm_response) |

You don't need to add messages associated with the System and Context roles to the chat message history, as they are already part of the prompt and won't provide the LLM with additional information. The only messages that need tracking are those encapsulating user questions and LLM responses.

Update the chat history in the execute_chain() function as follows:

```python
def execute_chain_with_memory(chain, question):
    chat_history_memory.add_user_message(question)
    answer = chain.invoke(question)
    chat_history_memory.add_ai_message(answer)
    print(f'Full chat message history: {chat_history_memory.messages}\n\n')
    return answer
```

When the chat_history_memory object is updated with the latest Human or AI messages, you can retrieve the entire message history using the messages property of the ChatMessageHistory class:

```python
full_message_history = chat_history_memory.messages
```

You will inject this into the prompt each time the user asks a new question.

</template>
<template #vi>

LangChain có lớp ChatMessageHistory để mô hình hóa lịch sử tin nhắn chat. Ta có thể khởi tạo biến chat_history_memory kiểu ChatMessageHistory để giữ lịch sử chat:

```python
from langchain_community.chat_message_histories import ChatMessageHistory
chat_history_memory = ChatMessageHistory()
```

Bạn có thể thêm tin nhắn của Human (câu hỏi người dùng) và AI (câu trả lời LLM) vào lịch sử chat bằng các phương thức tiện lợi của ChatMessageHistory liệt kê trong bảng 7.2.

**Bảng 7.2 Phương thức tiện lợi của ChatMessageHistory cho các vai chuẩn**

| Vai | Phương thức tiện lợi |
|---|---|
| Human | add_user_message(user_question) |
| AI | add_ai_message(llm_response) |

Bạn không cần thêm tin nhắn gắn với vai System và Context vào lịch sử tin nhắn chat vì chúng đã là một phần của prompt và sẽ không cho LLM thêm thông tin. Chỉ những tin nhắn gói gọn câu hỏi người dùng và câu trả lời LLM mới cần theo dõi.

Hãy cập nhật lịch sử chat trong hàm execute_chain() như sau:

```python
def execute_chain_with_memory(chain, question):
    chat_history_memory.add_user_message(question)
    answer = chain.invoke(question)
    chat_history_memory.add_ai_message(answer)
    print(f'Full chat message history: {chat_history_memory.messages}\n\n')
    return answer
```

Khi đối tượng chat_history_memory đã cập nhật với các tin nhắn Human hay AI mới nhất, bạn có thể lấy toàn bộ lịch sử tin nhắn bằng thuộc tính messages của lớp ChatMessageHistory:

```python
full_message_history = chat_history_memory.messages
```

Bạn sẽ chèn nó vào prompt mỗi khi người dùng hỏi câu mới.

</template>
</Parallel>

### <span class="hh-en">7.4.3 Feeding the Chat History to the RAG Chain</span> <span class="hh-vi">7.4.3 Nạp lịch sử chat vào chain RAG</span>

<Parallel>
<template #en>

After updating your code to include message history in the prompt and updating it after each user question and LLM response, you need to feed the updated message history to the RAG chain. You can do this by redefining the chain with LCEL:

```python
rag_chain = {
    "retrieved_context": retriever,
    "question": question_feeder,
    "chat_history_messages": chat_history_memory.messages
} | rag_prompt | chatbot
```

In this setup, the chat_history_messages prompt parameter is fed through the corresponding chat_history_messages property above.

</template>
<template #vi>

Sau khi cập nhật code để đưa lịch sử tin nhắn vào prompt và cập nhật nó sau mỗi câu hỏi người dùng cùng câu trả lời LLM, bạn cần đưa lịch sử tin nhắn đã cập nhật cho chain RAG. Bạn có thể làm bằng cách định nghĩa lại chain với LCEL:

```python
rag_chain = {
    "retrieved_context": retriever,
    "question": question_feeder,
    "chat_history_messages": chat_history_memory.messages
} | rag_prompt | chatbot
```

Trong thiết lập này, tham số prompt chat_history_messages được đưa qua thuộc tính chat_history_messages tương ứng ở trên.

</template>
</Parallel>

### <span class="hh-en">7.4.4 Putting Everything Together</span> <span class="hh-vi">7.4.4 Ghép mọi thứ lại</span>

<Parallel>
<template #en>

To clarify the changes made for integrating chatbot memory into the RAG chain, here's the complete code in Listing 7.4.

**Listing 7.4 RAG Chain with Chatbot Memory**

```python
from langchain_core.runnables import RunnablePassthrough
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_community.chat_message_histories import ChatMessageHistory
from langchain_core.runnables import RunnableLambda

rag_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful assistant, world-class expert in Roman and Greek history."),
        ("placeholder", "{chat_history_messages}"),
        ("assistant", "{retrieved_context}"),
        ("human", "{question}"),
    ]
)

retriever = vector_db.as_retriever()
question_feeder = RunnablePassthrough()
chatbot = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model_name="gpt-4o-mini")
chat_history_memory = ChatMessageHistory()

def get_messages(x):
    return chat_history_memory.messages

rag_chain = {
    "retrieved_context": retriever,
    "question": question_feeder,
    "chat_history_messages": RunnableLambda(get_messages)
} | rag_prompt | chatbot

def execute_chain_with_memory(chain, question):
    chat_history_memory.add_user_message(question)
    answer = chain.invoke(question)
    chat_history_memory.add_ai_message(answer)
    print(f'Full chat message history: {chat_history_memory.messages}\n\n')
    return answer
```

**Testing the Amended Chain**

Now, let's test the updated chain with the same question we asked previously:

```python
question = "Where was Poseidonia and who renamed it to Paestum? Also tell me the source"
answer = execute_chain_with_memory(rag_chain, question)
print(answer.content)
```

Here is the chat message history accumulated so far, followed by the answer:

```text
Full chat message history: [HumanMessage(content='Where was Poseidonia and who renamed it to Paestum? Also tell me the source'), …]
```

Poseidonia was an ancient Greek city located on the coast of the Tyrrhenian Sea in what is now southern Italy. It was renamed Paestum by the Romans after they took control of the city in 273 BC, following its conquest by the Lucanians. The source of this information is from Wikipedia.

The answer is similar to what you got with the memoryless chatbot. Let's see what happens if we now ask the same follow up-question we asked previously:

```python
question = "And then what did they do? Also tell me the source"
answer = execute_chain_with_memory(rag_chain, question)
print(answer.content)
```

Now we get the following response:

```text
Full chat message history: [HumanMessage(content='Where was Poseidonia and who renamed it to Paestum? …'), …]
```

After the Romans renamed Poseidonia to Paestum, they developed the city further, enhancing its infrastructure and economy, particularly through agriculture and trade. They also constructed significant buildings, including temples dedicated to Greek gods, which demonstrate the city's cultural continuity. The source of this information is from historical texts on Roman history and archaeology.

As you can see, the chat history now contains all the exchanged questions and answers. Most importantly, the chatbot understands that "they" refers to the Romans and provides a coherent response. Congratulations! You have now completed a fully functional chatbot that remembers previous messages and can sustain a proper conversation.

Before considering the chatbot complete, I would like to cover another important topic: tracing its chain execution with LangSmith.

</template>
<template #vi>

Để làm rõ các thay đổi khi tích hợp bộ nhớ chatbot vào chain RAG, dưới đây là code đầy đủ trong liệt kê 7.4.

**Liệt kê 7.4 Chain RAG với bộ nhớ chatbot**

```python
from langchain_core.runnables import RunnablePassthrough
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_community.chat_message_histories import ChatMessageHistory
from langchain_core.runnables import RunnableLambda

rag_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful assistant, world-class expert in Roman and Greek history."),
        ("placeholder", "{chat_history_messages}"),
        ("assistant", "{retrieved_context}"),
        ("human", "{question}"),
    ]
)

retriever = vector_db.as_retriever()
question_feeder = RunnablePassthrough()
chatbot = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model_name="gpt-4o-mini")
chat_history_memory = ChatMessageHistory()

def get_messages(x):
    return chat_history_memory.messages

rag_chain = {
    "retrieved_context": retriever,
    "question": question_feeder,
    "chat_history_messages": RunnableLambda(get_messages)
} | rag_prompt | chatbot

def execute_chain_with_memory(chain, question):
    chat_history_memory.add_user_message(question)
    answer = chain.invoke(question)
    chat_history_memory.add_ai_message(answer)
    print(f'Full chat message history: {chat_history_memory.messages}\n\n')
    return answer
```

**Thử chain đã sửa**

Giờ ta hãy thử chain đã cập nhật với đúng câu hỏi đã hỏi trước đó:

```python
question = "Where was Poseidonia and who renamed it to Paestum? Also tell me the source"
answer = execute_chain_with_memory(rag_chain, question)
print(answer.content)
```

Dưới đây là lịch sử tin nhắn chat tích lũy tới đây, kèm theo đáp án:

```text
Full chat message history: [HumanMessage(content='Where was Poseidonia and who renamed it to Paestum? Also tell me the source'), …]
```

Poseidonia was an ancient Greek city located on the coast of the Tyrrhenian Sea in what is now southern Italy. It was renamed Paestum by the Romans after they took control of the city in 273 BC, following its conquest by the Lucanians. The source of this information is from Wikipedia. (Poseidonia là thành phố Hy Lạp cổ ven biển Tyrrhenian thuộc miền nam nước Ý ngày nay. Nó được người La Mã đổi tên thành Paestum sau khi họ nắm quyền kiểm soát thành phố năm 273 TCN, tiếp sau cuộc chinh phục của người Lucan. Nguồn thông tin này từ Wikipedia.)

The answer is similar to what you got with the memoryless chatbot. (Đáp án tương tự thứ bạn được với chatbot không bộ nhớ.) Let's see what happens if we now ask the same follow up-question we asked previously: (Hãy xem chuyện gì nếu giờ ta hỏi đúng câu tiếp theo đã hỏi trước đó:)

```python
question = "And then what did they do? Also tell me the source"
answer = execute_chain_with_memory(rag_chain, question)
print(answer.content)
```

Now we get the following response: (Giờ ta được câu trả lời sau:)

```text
Full chat message history: [HumanMessage(content='Where was Poseidonia and who renamed it to Paestum? …'), …]
```

After the Romans renamed Poseidonia to Paestum, they developed the city further, enhancing its infrastructure and economy, particularly through agriculture and trade. They also constructed significant buildings, including temples dedicated to Greek gods, which demonstrate the city's cultural continuity. The source of this information is from historical texts on Roman history and archaeology. (Sau khi người La Mã đổi tên Poseidonia thành Paestum, họ phát triển thành phố hơn nữa, tăng cường hạ tầng và kinh tế — nhất là qua nông nghiệp và thương mại. Họ cũng xây nhiều công trình quan trọng gồm các đền thờ thần Hy Lạp, thể hiện tính liên tục văn hóa của thành phố. Nguồn thông tin này từ các văn bản lịch sử về lịch sử và khảo cổ La Mã.)

As you can see, the chat history now contains all the exchanged questions and answers. Most importantly, the chatbot understands that "they" refers to the Romans and provides a coherent response. Congratulations! You have now completed a fully functional chatbot that remembers previous messages and can sustain a proper conversation. (Như bạn thấy, lịch sử chat giờ chứa mọi câu hỏi và đáp án đã trao đổi. Quan trọng nhất, chatbot hiểu "they" chỉ người La Mã và cho câu trả lời mạch lạc. Chúc mừng! Giờ bạn đã hoàn thành một chatbot đầy đủ chức năng biết nhớ các tin nhắn trước và duy trì được cuộc hội thoại đúng nghĩa.)

Before considering the chatbot complete, I would like to cover another important topic: tracing its chain execution with LangSmith. (Trước khi coi chatbot đã xong, tôi muốn bàn thêm một chủ đề quan trọng: truy vết thực thi chain của nó bằng LangSmith.)

</template>
</Parallel>
