---
title: "Chapter 12: Multi-Agent Systems"
description: "Agent đặt phòng và trợ lý du lịch đa agent dùng router."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mở rộng và prebuilt</span><span class=\"nav-en\">Expanding and Prebuilt Components</span></span>"
  link: "/ch11/mo-rong-prebuilt"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Supervisor</span><span class=\"nav-en\">Supervisor Pattern</span></span>"
  link: "/ch12/supervisor"
---

# <span class="hh-en">Chapter 12: Multi-Agent Systems</span> <span class="hh-vi">Chương 12: Hệ đa agent</span>

<CalloutBox type="takeaway" badge="This chapter covers · Nội dung chương">
<Parallel compact>
<template #en>

- Connecting tools to data sources
- Composing multi-agent systems using router and supervisor patterns
- Debugging, testing, and tracing multi-agent interactions

</template>
<template #vi>

- Nối tool với nguồn dữ liệu
- Ghép hệ đa agent bằng mẫu router và supervisor
- Gỡ lỗi, kiểm thử và trace tương tác đa agent

</template>
</Parallel>
</CalloutBox>

<Parallel>
<template #en>

In chapter 11, we explored the foundations of building AI agents by creating a travel information agent capable of answering user queries about destinations, routes, and transportation options. While a single, specialized agent can be powerful, real-world applications often require the coordination of multiple agents, each handling a distinct area of expertise. In this chapter, we'll embark on that journey—transforming our travel information agent into a robust, multi-agent travel assistant system.

Imagine planning a trip where you not only need up-to-date travel information but also want to seamlessly book your accommodation. Our enhanced multi-agent travel assistant will do just that: it will be able to answer travel questions and help you reserve hotels or bed and breakfasts in your chosen destination. To achieve this, we'll begin by building a new agent—the accommodation booking agent.

The accommodation booking agent will empower users to book lodgings from two different sources. First, it will interface with a local accommodation database, which mainly features hotel deals and is exposed via a dedicated tool. Second, it will connect to an external B&B REST API, providing access to a wider selection of bed and breakfast options, also accessible through its own tool. Depending on user requests, the agent will use one or both of these tools to deliver relevant accommodation options.

Once we have our new agent in place, we'll combine it with the travel information agent from the previous chapter. The result will be a unified, multi-agent travel assistant capable of fielding a wide variety of travel-related queries, handling both information requests and accommodation bookings, and even combining both for a more streamlined experience.

Let's begin by constructing our new accommodation booking agent.

</template>
<template #vi>

Ở chương 11, ta đã khám phá nền tảng xây AI agent bằng cách tạo một agent thông tin du lịch có thể trả lời truy vấn về điểm đến, lộ trình và phương tiện. Dù một agent chuyên đơn lẻ có thể mạnh, ứng dụng thực tế thường đòi phối hợp nhiều agent, mỗi agent lo một mảng chuyên riêng. Trong chương này, ta sẽ bước vào hành trình đó — biến agent thông tin du lịch thành một hệ trợ lý du lịch đa agent vững chắc.

Hãy tưởng tượng lên kế hoạch đi chơi mà bạn không chỉ cần thông tin du lịch cập nhật mà còn muốn đặt chỗ ở liền mạch. Trợ lý du lịch đa agent tăng cường của ta sẽ làm đúng vậy: nó trả lời được câu hỏi du lịch lẫn giúp bạn đặt khách sạn hay bed and breakfast ở điểm đến đã chọn. Để làm vậy, ta sẽ bắt đầu bằng việc xây một agent mới — agent đặt chỗ ở (accommodation booking agent).

Agent đặt chỗ ở sẽ giúp người dùng đặt phòng từ hai nguồn khác nhau. Trước tiên, nó giao tiếp với một CSDL chỗ ở cục bộ vốn chủ yếu có deal khách sạn, phơi qua một tool riêng. Thứ hai, nó nối tới một REST API B&B bên ngoài cho nhiều lựa chọn bed and breakfast hơn, cũng qua một tool riêng. Tùy yêu cầu người dùng, agent sẽ dùng một hay cả hai tool để đưa các lựa chọn chỗ ở liên quan.

Khi agent mới đã có, ta sẽ kết hợp nó với agent thông tin du lịch từ chương trước. Kết quả là một trợ lý du lịch đa agent thống nhất, lo được nhiều loại truy vấn du lịch, xử lý cả yêu cầu thông tin lẫn đặt chỗ ở, thậm chí kết hợp cả hai cho trải nghiệm mượt hơn.

Ta hãy bắt đầu bằng việc dựng agent đặt chỗ ở mới.

</template>
</Parallel>

## <span class="hh-en">12.1 Building an Accommodation Booking Agent</span> <span class="hh-vi">12.1 Xây agent đặt chỗ lưu trú</span>

<Parallel>
<template #en>

To build a practical, helpful travel assistant, we need more than just information retrieval—we need the ability to act. In this section, we'll develop an accommodation booking agent from the ground up, starting by building the tools it needs: one for hotel bookings based on a local room availability database, and another for B&B bookings from an external REST API. By the end of this section, you'll have a ReAct-style agent that can check and book both hotel and B&B rooms in Cornwall.

</template>
<template #vi>

Để xây một trợ lý du lịch thực tế, hữu ích, ta cần hơn cả truy hồi thông tin — ta cần khả năng hành động. Trong mục này, ta sẽ phát triển một agent đặt chỗ ở từ đầu, bắt đầu bằng việc xây các tool nó cần: một cho đặt khách sạn dựa trên CSDL phòng trống cục bộ, và một cho đặt B&B từ REST API ngoài. Hết mục này, bạn sẽ có một agent kiểu ReAct có thể kiểm tra và đặt cả phòng khách sạn lẫn B&B ở Cornwall.

</template>
</Parallel>

### <span class="hh-en">12.1.1 Hotel Booking Tool</span> <span class="hh-vi">12.1.1 Tool đặt khách sạn</span>

<Parallel>
<template #en>

Let's start by creating the hotel booking tool. To enable our agent to retrieve hotel offers and availability, we'll use the LangChain SQL Database Toolkit, which exposes a SQL database as a set of agent tools. This toolkit makes it straightforward for an agent to run queries, retrieve hotel details, and check room availability—all through tool calls, without needing to write raw SQL in your prompts.

The hotel data, including current offers and availability, is stored in a local SQLite database cornwall_hotels.db which is kept up-to-date by our backend partners. We don't need to worry about how the data is pushed—just trust that it's there and refreshed as needed.

First, copy the latest script, main_03_01.py, to a new script, main_04_01.py. Then, prepare your environment:

1. Create a folder named hotel_db.
2. Place the provided SQL schema file cornwall_hotels_schema.sql into that folder.
3. Open a terminal (inside VS Code or standalone), navigate to the folder, and create the database with (I have omitted the root of the ch11 folder for convenience):

</template>
<template #vi>

Ta hãy bắt đầu bằng việc tạo tool đặt khách sạn. Để agent lấy được ưu đãi và tình trạng phòng khách sạn, ta sẽ dùng LangChain SQL Database Toolkit vốn phơi một CSDL SQL thành một tập tool agent. Toolkit này giúp agent chạy truy vấn, lấy chi tiết khách sạn và kiểm tra phòng trống thật thẳng thừng — tất cả qua tool call, không cần viết SQL thô trong prompt.

Dữ liệu khách sạn gồm ưu đãi và tình trạng phòng hiện tại lưu trong một CSDL SQLite cục bộ cornwall_hotels.db do các đối tác backend giữ cập nhật. Ta không cần lo dữ liệu đẩy vào ra sao — cứ tin là nó ở đó và được làm mới khi cần.

Trước tiên, hãy chép script mới nhất main_03_01.py thành một script mới main_04_01.py. Rồi chuẩn bị môi trường:

1. Tạo một thư mục tên hotel_db.
2. Đặt file schema SQL cung cấp cornwall_hotels_schema.sql vào thư mục đó.
3. Mở một terminal (trong VS Code hay riêng), vào thư mục và tạo CSDL bằng lệnh (tôi đã lược gốc thư mục ch11 cho tiện):

</template>
</Parallel>

```console
\ch11>cd hotel_db
\ch11>sqlite3 cornwall_hotels.db < cornwall_hotels_schema.sql
```

<Parallel>
<template #en>

Now, let's check that the database is working. Open the SQLite shell:

</template>
<template #vi>

Giờ ta hãy kiểm tra CSDL chạy chưa. Hãy mở SQLite shell:

</template>
</Parallel>

```console
\ch11>sqlite3 cornwall_hotels.db
```

<Parallel>
<template #en>

Within the SQLite shell, run these queries to verify your setup:

</template>
<template #vi>

Trong SQLite shell, hãy chạy các truy vấn này để kiểm tra đã dựng xong:

</template>
</Parallel>

```sql
sqlite> .tables

sqlite> SELECT * FROM hotels;

sqlite> SELECT * FROM hotel_room_offers;
```

<Parallel>
<template #en>

With the database ready, let's move on to the Python implementation. Import the necessary LangChain SQL integration libraries:

</template>
<template #vi>

Khi CSDL đã sẵn sàng, ta hãy sang triển khai Python. Hãy import các thư viện tích hợp SQL LangChain cần thiết:

</template>
</Parallel>

```python
from langchain_community.utilities.sql_database import SQLDatabase
from langchain_community.agent_toolkits import SQLDatabaseToolkit
```

<Parallel>
<template #en>

Instantiate the SQLite database:

</template>
<template #vi>

Hãy khởi tạo CSDL SQLite:

</template>
</Parallel>

```python
hotel_db = SQLDatabase.from_uri("sqlite:///hotel_db/cornwall_hotels.db")
```

<Parallel>
<template #en>

Now, create an instance of the SQL Database toolkit:

</template>
<template #vi>

Giờ hãy tạo một instance của SQL Database toolkit:

</template>
</Parallel>

```python
hotel_db_toolkit = SQLDatabaseToolkit(db=hotel_db, llm=llm_model)
```

<Parallel>
<template #en>

That's it! Now you can access the toolkit's tools with:

</template>
<template #vi>

Vậy là xong! Giờ bạn có thể truy cập các tool của toolkit bằng:

</template>
</Parallel>

```python
hotel_db_toolkit_tools = hotel_db_toolkit.get_tools()
```

### <span class="hh-en">12.1.2 B&B Booking Tool</span> <span class="hh-vi">12.1.2 Tool đặt B&B</span>

<Parallel>
<template #en>

Next, let's create a Bed & Breakfast booking tool. This tool will retrieve B&B room availability from a REST service. For development and testing, we'll mock this service.

First, we'll define the return type for our tool, and then create a mock implementation of the BnB booking service, as shown in Listing 12.1. (For convenience, the example here uses a reduced set of mock data. You can find the complete implementation in the code files provided with this book.).

**Listing 12.1 BnB Booking Service**

</template>
<template #vi>

Tiếp theo, ta hãy tạo một tool đặt Bed & Breakfast. Tool này sẽ lấy tình trạng phòng B&B từ một dịch vụ REST. Để phát triển và kiểm thử, ta sẽ giả lập (mock) dịch vụ này.

Trước tiên, ta sẽ định nghĩa kiểu trả về cho tool, rồi tạo một triển khai giả của dịch vụ đặt BnB như trong liệt kê 12.1. (Cho tiện, ví dụ ở đây dùng một tập dữ liệu giả rút gọn. Bạn có thể tìm triển khai đầy đủ trong các file code kèm sách.).

**Liệt kê 12.1 Dịch vụ đặt BnB**

</template>
</Parallel>

```python
class BnBBookingService:  # A
    @staticmethod
    def get_offers_near_town(town: str, num_rooms: int) -> List[BnBOffer]:  # B
        # Mocked REST API response: multiple BnBs per destination
        mock_bnb_offers = [  # C
            # Newquay
            {"bnb_id": 1, "bnb_name": "Seaside BnB", "town": "Newquay", "available_rooms": 5, "price_per_room": 95},
            {"bnb_id": 2, "bnb_name": "Surfside Guesthouse", "town": "Newquay", "available_rooms": 3, "price_per_room": 110},
            # Falmouth
            {"bnb_id": 3, "bnb_name": "Harbour View BnB", "town": "Falmouth", "available_rooms": 4, "price_per_room": 85},
            {"bnb_id": 4, "bnb_name": "Seafarer's Rest", "town": "Falmouth", "available_rooms": 2, "price_per_room": 75},
            # St Austell
            {"bnb_id": 5, "bnb_name": "Garden Gate BnB", "town": "St Austell", "available_rooms": 6, "price_per_room": 80},
            {"bnb_id": 6, "bnb_name": "Coastal Cottage BnB", "town": "St Austell", "available_rooms": 2, "price_per_room": 90},
            ...
            # Port Isaac
            {"bnb_id": 27, "bnb_name": "Port Isaac View BnB", "town": "Port Isaac", "available_rooms": 3, "price_per_room": 100},
            {"bnb_id": 28, "bnb_name": "Fisherman's Cottage BnB", "town": "Port Isaac", "available_rooms": 2, "price_per_room": 105},
            # Fowey
            {"bnb_id": 29, "bnb_name": "Fowey Quay BnB", "town": "Fowey", "available_rooms": 4, "price_per_room": 88},
            {"bnb_id": 30, "bnb_name": "Riverside Rest BnB", "town": "Fowey", "available_rooms": 3, "price_per_room": 92},
        ]
        offers = [offer for offer in mock_bnb_offers if offer["town"].lower() == town.lower() and offer["available_rooms"] >= num_rooms]
        return offers
```

<Parallel>
<template #en>

Now we can define the check_bnb_availability tool:

**Listing 12.2 BnB Availability tool**

</template>
<template #vi>

Giờ ta có thể định nghĩa tool check_bnb_availability:

**Liệt kê 12.2 Tool kiểm tra phòng B&B**

</template>
</Parallel>

```python
@tool(description="Check BnB room availability and price for a destination in Cornwall.")
def check_bnb_availability(destination: str, num_rooms: int) -> List[Dict]:
    """Check BnB room availability and price for the requested destination and number of rooms."""
    offers = BnBBookingService.get_offers_near_town(destination, num_rooms)
    if not offers:
        return [{"error": f"No available BnBs found in {destination} for {num_rooms} rooms."}]
    return offers
```

### <span class="hh-en">12.1.3 ReAct Accommodation Booking Agent</span> <span class="hh-vi">12.1.3 Agent đặt chỗ lưu trú ReAct</span>

<Parallel>
<template #en>

With both the hotel and B&B booking tools ready, it's time to build the ReAct accommodation booking agent. This agent will use both tools in response to user requests. If the user doesn't specify a preference, the agent will search both hotels and B&Bs for available rooms.

</template>
<template #vi>

Khi cả tool đặt khách sạn lẫn B&B đã sẵn sàng, đã tới lúc xây agent đặt chỗ ở ReAct. Agent này sẽ dùng cả hai tool theo yêu cầu người dùng. Nếu người dùng không nêu thích loại nào, agent sẽ tìm cả khách sạn lẫn B&B có phòng trống.

</template>
</Parallel>

```python
BOOKING_TOOLS = hotel_db_toolkit_tools + [check_bnb_availability]  # A

accommodation_booking_agent = create_react_agent(  # B
    model=llm_model,
    tools=BOOKING_TOOLS,
    state_schema=AgentState,
    prompt="You are a helpful assistant that can check hotel and BnB room availability and prices. Search both hotels and BnBs unless the user specifies a preference."
)
```

<Parallel>
<template #en>

You can now try out the agent by replacing the agent line in chat_loop() with:

</template>
<template #vi>

Giờ bạn có thể thử agent bằng cách thay dòng agent trong chat_loop() bằng:

</template>
</Parallel>

```python
...
result = accommodation_booking_agent.invoke(state)
...
```

<Parallel>
<template #en>

Let's run the main_04_01.py script in debug mode and ask the following question:

</template>
<template #vi>

Ta hãy chạy script main_04_01.py ở chế độ debug và hỏi câu sau:

</template>
</Parallel>

```text
UK Travel Assistant (type 'exit' to quit)
You: Are there any rooms available in Penzance?
```

<Parallel>
<template #en>

After you hit ENTER, you might see an answer similar to the following one:

</template>
<template #vi>

Sau khi nhấn ENTER, bạn có thể thấy một đáp án tương tự như sau:

</template>
</Parallel>

```text
I have found Penzance Pier BnB with available rooms at £95 per room, and Cornwall [...]

For hotels, Penzance Palace has 3 available rooms with prices of £130 for a double room.
```

<Parallel>
<template #en>

As you can see, the agent used both tools to retrieve results from both the hotel database and the mock B&B service.

At this point, your accommodation booking agent is working as expected. It's strongly recommended to debug the execution and inspect the LangSmith traces to better understand how the agent is reasoning and acting step by step.

Although you now have both a travel information agent and an accommodation booking agent, they are still disconnected. You can use either one or the other, but not both in a unified experience. In the next section, we'll build a multi-agent travel assistant that brings these capabilities together, providing a seamless experience for travel planning and accommodation booking.

</template>
<template #vi>

Như bạn thấy, agent đã dùng cả hai tool để lấy kết quả từ cả CSDL khách sạn lẫn dịch vụ B&B giả.

Tới đây, agent đặt chỗ ở của bạn chạy như mong đợi. Rất nên gỡ lỗi thực thi và xem các trace LangSmith để hiểu rõ hơn agent suy luận và hành động từng bước ra sao.

Dù giờ bạn đã có cả agent thông tin du lịch lẫn agent đặt chỗ ở, chúng vẫn rời nhau. Bạn có thể dùng cái này hay cái kia, nhưng chưa có trải nghiệm thống nhất cả hai. Ở mục sau, ta sẽ xây một trợ lý du lịch đa agent gom các năng lực này lại, cho trải nghiệm liền mạch từ lên kế hoạch tới đặt chỗ ở.

</template>
</Parallel>

## <span class="hh-en">12.2 Building a router-based Travel assistant</span> <span class="hh-vi">12.2 Xây trợ lý du lịch dùng router</span>

<Parallel>
<template #en>

So far, we have developed two independent agents: a travel information agent and an accommodation booking agent, each with specialized capabilities. While this modular approach is powerful, it raises an essential design question: how can we combine these agents to deliver a seamless user experience—one that can answer travel information queries and handle accommodation bookings in a single conversation?

A common and effective solution is to introduce a router agent. This agent acts as an intelligent entry point: it receives the user's message, determines which specialized agent should handle the request, and dispatches the task accordingly.

</template>
<template #vi>

Tới đây, ta đã phát triển hai agent độc lập: một agent thông tin du lịch và một agent đặt chỗ ở, mỗi agent có năng lực chuyên riêng. Dù cách mô-đun này mạnh, nó đặt ra một câu hỏi thiết kế thiết yếu: làm sao kết hợp các agent để cho trải nghiệm liền mạch — vừa trả lời truy vấn thông tin du lịch vừa lo đặt chỗ ở trong một hội thoại?

Một giải pháp phổ biến và hiệu quả là đưa vào một router agent. Agent này đóng vai trò điểm vào thông minh: nó nhận message người dùng, xác định agent chuyên nào nên xử lý yêu cầu và điều phối tác vụ tương ứng.

</template>
</Parallel>

### <span class="hh-en">12.2.1 Designing the Router Agent</span> <span class="hh-vi">12.2.1 Thiết kế router agent</span>

<Parallel>
<template #en>

To implement our multi-agent travel assistant, begin by copying your previous script, main_04_01.py, to main_05_01.py. Next, we need to bring in some extra libraries to support graph-based workflows:

</template>
<template #vi>

Để triển khai trợ lý du lịch đa agent, hãy bắt đầu bằng việc chép script trước main_04_01.py thành main_05_01.py. Tiếp theo, ta cần thêm vài thư viện hỗ trợ workflow đồ thị:

</template>
</Parallel>

```python
from langgraph.graph import StateGraph, END
from langgraph.types import Command
```

<Parallel>
<template #en>

The next step is to clearly define the set of agents available for routing. We do this by declaring an enumeration for the two agent types:

</template>
<template #vi>

Bước tiếp là định nghĩa rõ tập agent có thể định tuyến. Ta làm vậy bằng cách khai báo một enumeration cho hai loại agent:

</template>
</Parallel>

```python
class AgentType(str, Enum):
    travel_info_agent = "travel_info_agent"
    accommodation_booking_agent = "accommodation_booking_agent"
```

<Parallel>
<template #en>

To ensure our router agent receives clear and structured decisions from the LLM, we define a Pydantic model that captures the LLM's output—specifying which agent should handle each query:

</template>
<template #vi>

Để bảo đảm router agent nhận được quyết định rõ ràng, có cấu trúc từ LLM, ta định nghĩa một model Pydantic nắm output của LLM — nêu agent nào nên xử lý mỗi truy vấn:

</template>
</Parallel>

```python
class AgentTypeOutput(BaseModel):
    agent: AgentType = Field(..., description="Which agent should handle the user query.")
```

<Parallel>
<template #en>

By configuring the OpenAI LLM client to produce responses in this structured format, we eliminate any need for string parsing or manual post-processing. The router will always produce a result of either "travel_info_agent" or "accommodation_booking_agent".

</template>
<template #vi>

Bằng cách cấu hình client LLM OpenAI cho câu trả lời ở định dạng có cấu trúc này, ta khỏi cần phân tích chuỗi hay hậu xử lý thủ công. Router sẽ luôn cho kết quả là "travel_info_agent" hay "accommodation_booking_agent".

</template>
</Parallel>

### <span class="hh-en">12.2.2 Routing Logic</span> <span class="hh-vi">12.2.2 Logic định tuyến</span>

<Parallel>
<template #en>

The heart of the router agent is its system prompt, which concisely instructs the LLM how to classify each user request:

</template>
<template #vi>

Trái tim của router agent là system prompt vốn hướng dẫn súc tích LLM cách phân loại mỗi yêu cầu người dùng:

</template>
</Parallel>

```python
ROUTER_SYSTEM_PROMPT = (
    "You are a router. Given the following user message, decide if it is a travel information question "
    "or an accommodation booking question (about hotels, BnBs, room availability and prices). "
    "If it is a travel information question, respond with 'travel_info_agent'. "
    "If it is an accommodation booking question, respond with 'accommodation_booking_agent'."
)
```

<Parallel>
<template #en>

With this system prompt, the router agent evaluates each user input and decides which specialist agent should take over. The router is implemented as the entry node of our LangGraph workflow, with the travel information agent and the accommodation booking agent as subsequent nodes. You can see the router implementation in listing 12.3.

**Listing 12.3 Router Agent node**

</template>
<template #vi>

Với system prompt này, router agent đánh giá mỗi input người dùng và quyết định agent chuyên nào tiếp quản. Router được triển khai làm node vào của workflow LangGraph, với agent thông tin du lịch và agent đặt chỗ ở làm các node tiếp theo. Bạn có thể thấy triển khai router trong liệt kê 12.3.

**Liệt kê 12.3 Node Router Agent**

</template>
</Parallel>

```python
def router_agent_node(state: AgentState) -> Command[AgentType]:
    """Router node: decides which agent should handle the user query."""
    messages = state["messages"]  # A
    last_msg = messages[-1] if messages else None  # B
    if isinstance(last_msg, HumanMessage):  # C
        user_input = last_msg.content  # D
        router_messages = [  # E
            SystemMessage(content=ROUTER_SYSTEM_PROMPT),
            HumanMessage(content=user_input)
        ]
        router_response = llm_router.invoke(router_messages)  # F
        agent_name = router_response.agent.value  # G
        return Command(update=state, goto=agent_name)  # H

    return Command(update=state, goto=AgentType.travel_info_agent)  # I
```

<Parallel>
<template #en>

If you examine the implementation in listing 12.3, you'll notice that the router extracts the user's message and submits it to the LLM along with the system prompt. The LLM returns a structured output of type AgentTypeOutput, which contains the agent name to which the request should be routed. The router then uses a Command to redirect the conversation flow to the selected agent node in the graph. In simple workflows, the Command can hand off the unchanged state to the new node, but it also allows for state updates in more complex flows.

</template>
<template #vi>

Nếu bạn xem kỹ triển khai trong liệt kê 12.3, bạn sẽ thấy router trích message người dùng và gửi nó cho LLM cùng system prompt. LLM trả output có cấu trúc kiểu AgentTypeOutput chứa tên agent cần chuyển yêu cầu tới. Router sau đó dùng một Command để chuyển luồng hội thoại tới node agent đã chọn trong đồ thị. Trong các workflow đơn giản, Command có thể bàn giao state không đổi cho node mới, nhưng nó cũng cho phép cập nhật state trong các luồng phức tạp hơn.

</template>
</Parallel>

### <span class="hh-en">12.2.3 Building the Multi-Agent Graph</span> <span class="hh-vi">12.2.3 Xây đồ thị đa agent</span>

<Parallel>
<template #en>

At this point, you have all the components needed to assemble the graph-based multi-agent system. You can see the graph implementation in listing 12.4.

**Listing 12.4 Router-based multi-agent travel assistant graph**

</template>
<template #vi>

Tới đây, bạn đã có mọi thành phần cần để ráp hệ đa agent dựa trên đồ thị. Bạn có thể thấy triển khai đồ thị trong liệt kê 12.4.

**Liệt kê 12.4 Đồ thị trợ lý du lịch đa agent dùng router**

</template>
</Parallel>

```python
graph = StateGraph(AgentState)  # A
graph.add_node("router_agent", router_agent_node)  # B
graph.add_node("travel_info_agent", travel_info_agent)  # C
graph.add_node("accommodation_booking_agent", accommodation_booking_agent)  # D

graph.add_edge("travel_info_agent", END)  # E
graph.add_edge("accommodation_booking_agent", END)  # F

graph.set_entry_point("router_agent")  # G
travel_assistant = graph.compile()  # H
```

<Parallel>
<template #en>

The workflow graph connects the router agent to the two specialized agents. Notably, the only explicit edges you define are those from the travel information agent and the accommodation booking agent to the end of the workflow. The connection from the router to the specialized agents is determined dynamically at runtime by the LLM's response and is handled via Command.

Below is a graphical representation of the current multi-agent travel assistant graph:

</template>
<template #vi>

Đồ thị workflow nối router agent với hai agent chuyên. Đáng chú ý, các cạnh tường minh duy nhất bạn định nghĩa là từ agent thông tin du lịch và agent đặt chỗ ở tới cuối workflow. Kết nối từ router tới các agent chuyên được xác định động lúc chạy theo câu trả lời của LLM và xử lý qua Command.

Dưới đây là biểu diễn đồ họa của đồ thị trợ lý du lịch đa agent hiện tại:

</template>
</Parallel>

<figure id="fig-12-1" data-figs="12.1">
  <img src="/figs/ch12/fig-12-1.jpg" alt="Fig. 12.1 Router-based multi-agent assistant" />
  <figcaption><strong>Fig. 12.1</strong> Router-based multi-agent Travel assistant: the router agent dispatches user queries to either the travel information agent or the accommodation booking agent, each equipped with their own specialized tools<br><strong>Hình 12.1</strong> Trợ lý du lịch đa agent dùng router: router agent chuyển truy vấn người dùng cho agent thông tin du lịch hay agent đặt chỗ ở, mỗi agent có các tool chuyên riêng</figcaption>
</figure>

<Parallel>
<template #en>

As the diagram in <FigRef figs="12.1">figure 12.1</FigRef> shows, this is a hybrid architecture. At the top, the system exhibits a deterministic, workflow-driven routing logic. At the lower level, each specialist agent uses its own set of tools (such as travel data APIs or accommodation booking interfaces) and follows an agentic, tool-based decision process, which is inherently more flexible and dynamic.

</template>
<template #vi>

Như biểu đồ trong <FigRef figs="12.1">hình 12.1</FigRef> cho thấy, đây là một kiến trúc lai. Ở trên, hệ thống thể hiện logic định tuyến tất định, dẫn bởi workflow. Ở dưới, mỗi agent chuyên dùng tập tool riêng (như API dữ liệu du lịch hay giao diện đặt chỗ ở) và theo một quy trình quyết định agentic, dùng tool vốn linh hoạt và động hơn hẳn.

</template>
</Parallel>

### <span class="hh-en">12.2.4 Trying Out the Router Agent</span> <span class="hh-vi">12.2.4 Dùng thử router agent</span>

<Parallel>
<template #en>

To see the system in action, run your multi-agent travel assistant by starting main_05_01.py in debug mode and try the following two user queries:

- What are the main attractions in St Ives?
- Are there any rooms available in Penzance this weekend?

One important thing to note with this design is that each user question is routed to a single agent for handling—in other words, each query takes a "one-way ticket" through the workflow. The router makes a clean and unambiguous handoff, and the selected agent responds directly to the user before the workflow ends.

For example, when you ask:

</template>
<template #vi>

Để xem hệ thống hành động, hãy chạy trợ lý du lịch đa agent bằng cách khởi động main_05_01.py ở chế độ debug và thử hai truy vấn sau:

- What are the main attractions in St Ives?
- Are there any rooms available in Penzance this weekend?

Một điều quan trọng cần lưu ý với thiết kế này là mỗi câu hỏi người dùng được định tuyến cho một agent duy nhất xử lý — nói cách khác, mỗi truy vấn đi một "vé một chiều" qua workflow. Router bàn giao sạch và rõ ràng, và agent được chọn trả lời thẳng cho người dùng trước khi workflow kết thúc.

Ví dụ, khi bạn hỏi:

</template>
</Parallel>

```text
What are the main attractions in St Ives?
```

<Parallel>
<template #en>

the request is routed to the travel information agent. You can see the related LangSmith execution trace in <FigRef figs="12.2">figure 12.2</FigRef>.

</template>
<template #vi>

yêu cầu được định tuyến cho agent thông tin du lịch. Bạn có thể thấy trace thực thi LangSmith liên quan trong <FigRef figs="12.2">hình 12.2</FigRef>.

</template>
</Parallel>

<figure id="fig-12-2" data-figs="12.2">
  <img src="/figs/ch12/fig-12-2.jpg" alt="Fig. 12.2 LangSmith trace of travel question" />
  <figcaption><strong>Fig. 12.2</strong> LangSmith execution trace of a travel information question<br><strong>Hình 12.2</strong> Trace thực thi LangSmith của một câu hỏi thông tin du lịch</figcaption>
</figure>

<Parallel>
<template #en>

If you ask:

</template>
<template #vi>

Nếu bạn hỏi:

</template>
</Parallel>

```text
Are there any rooms available in Penzance this weekend?
```

<Parallel>
<template #en>

the system dispatches the query to the accommodation booking agent.

In both cases, the workflow (which can be followed in figure 12.2) is clear: the router agent evaluates the intent and hands the query off to the most appropriate specialist agent, which then handles the response and ends the session.

This modular, graph-based design provides a strong foundation for more advanced workflows. In later sections, you'll see how you can evolve this system to handle more complex, multi-step, or even collaborative agentic scenarios.

</template>
<template #vi>

hệ thống chuyển truy vấn cho agent đặt chỗ ở.

Trong cả hai trường hợp, workflow (có thể theo dõi ở hình 12.2) đều rõ ràng: router agent đánh giá ý định và bàn giao truy vấn cho agent chuyên phù hợp nhất để nó xử lý câu trả lời rồi kết thúc phiên.

Thiết kế mô-đun, dựa trên đồ thị này là nền vững cho các workflow nâng cao hơn. Ở các mục sau, bạn sẽ thấy cách tiến hóa hệ này để lo các kịch bản agentic phức tạp, đa bước, thậm chí cộng tác.

</template>
</Parallel>
