---
title: "10.3 Generating a Structured SQL Query"
description: "Sinh truy vấn SQL từ ngôn ngữ tự nhiên với CSDL UkBooking."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Truy vấn CSDL và Self-Query</span><span class=\"nav-en\">Database Queries and Self-Querying</span></span>"
  link: "/ch10/truy-van-csdl"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">SQL ngữ nghĩa và Graph</span><span class=\"nav-en\">Semantic SQL and Graph Queries</span></span>"
  link: "/ch10/sql-ngu-nghia-graph"
---

# <span class="hh-en">10.3 Generating a Structured SQL Query</span> <span class="hh-vi">10.3 Sinh truy vấn SQL có cấu trúc</span>

<Parallel>
<template #en>

Many LLMs can transform user questions into SQL queries, enabling access to relational databases directly from LLM applications. While LLMs are continually improving in generating accurate SQL, challenges remain, especially when working with complex schemas or specific database structures. LangChain enhances these capabilities with evolving Text-to-SQL features, but there are some common issues you should consider.

A helpful reference here is the paper "Evaluating the Text-to-SQL Capabilities of Large Language Models" by Nitarshan Rajkumar et al. (`https://arxiv.org/pdf/2204.00498.pdf`). Though dated, this paper offers practical insights into common pitfalls and solutions. The main finding was that "hallucinations"—incorrect table and column names—can often be reduced by using few-shot prompts that include the schema and sample records for the target table. An example schema from the paper looks like this:

</template>
<template #vi>

Nhiều LLM có thể biến câu hỏi người dùng thành truy vấn SQL, cho phép truy cập cơ sở dữ liệu quan hệ ngay từ ứng dụng LLM. Dù LLM ngày càng giỏi sinh SQL chính xác, thách thức vẫn còn, nhất là với schema phức tạp hay cấu trúc CSDL đặc thù. LangChain tăng cường các năng lực này bằng tính năng Text-to-SQL không ngừng tiến hóa, nhưng có vài vấn đề phổ biến bạn nên lưu ý.

Một tham khảo hữu ích ở đây là bài báo "Evaluating the Text-to-SQL Capabilities of Large Language Models" của Nitarshan Rajkumar và cộng sự (`https://arxiv.org/pdf/2204.00498.pdf`). Dù đã cũ, bài báo cho góc nhìn thực tế về các cạm bẫy phổ biến và giải pháp. Phát hiện chính là "ảo giác" (hallucination) — tên bảng và cột sai — thường có thể giảm bằng prompt few-shot gồm schema và bản ghi mẫu của bảng đích. Một schema ví dụ từ bài báo như sau:

</template>
</Parallel>

```sql
CREATE TABLE "state" (
    "state_name" TEXT,
    "population" INT DEFAULT NULL,
    "area" DOUBLE DEFAULT NULL,
    "country_name" VARCHAR(3) NOT NULL DEFAULT '',
    "capital" TEXT,
    "density" DOUBLE DEFAULT NULL
);
/* example rows
state_name population area country_name capital density
alabama 3894000 51700.0 usa montgomery 75.31
alaska 401800 591000.0 usa juneau 0.6798
arizona 2718000 114000.0 usa phoenix 23.842
*/
-- Answer the following question using the above table schema:
-- {user_question}
```

<Parallel>
<template #en>

Using the CREATE TABLE command along with sample data helps the LLM better understand the structure and constraints, minimizing incorrect column and table references.

</template>
<template #vi>

Dùng lệnh CREATE TABLE cùng dữ liệu mẫu giúp LLM hiểu rõ hơn cấu trúc và ràng buộc, giảm thiểu tham chiếu sai cột và bảng.

</template>
</Parallel>

## <span class="hh-en">10.3.1 Installing SQLite</span> <span class="hh-vi">10.3.1 Cài đặt SQLite</span>

<Parallel>
<template #en>

SQLite does not require full installation. Unzip the package, place it in a folder, and add the folder to your system's Path environment variable. Refer to Appendix D for setup instructions on Windows. For other operating systems, consult the SQLite documentation.

</template>
<template #vi>

SQLite không cần cài đặt đầy đủ. Hãy giải nén gói, đặt vào một thư mục và thêm thư mục vào biến môi trường Path của hệ thống. Hãy xem phụ lục D để biết hướng dẫn dựng trên Windows. Với hệ điều hành khác, hãy tham khảo tài liệu SQLite.

</template>
</Parallel>

## <span class="hh-en">10.3.2 Setting Up and Connecting to the Database</span> <span class="hh-vi">10.3.2 Thiết lập và kết nối cơ sở dữ liệu</span>

<Parallel>
<template #en>

Let's create a booking database called UkBooking to store UK destinations, accommodations, and special offers.

Here is the relational diagram for the UKBooking database. Each table shows its primary key (PK) and foreign key (FK) columns, with relationships marked by arrows connecting related tables. This setup visually represents the structure and relationships within the database.

</template>
<template #vi>

Ta hãy tạo một CSDL đặt phòng tên UkBooking để lưu các điểm đến Anh, chỗ ở và ưu đãi đặc biệt.

Dưới đây là biểu đồ quan hệ của CSDL UkBooking. Mỗi bảng cho thấy các cột khóa chính (PK) và khóa ngoại (FK), với các quan hệ đánh dấu bằng mũi tên nối các bảng liên quan. Thiết lập này biểu diễn trực quan cấu trúc và quan hệ trong CSDL.

</template>
</Parallel>

<figure id="fig-10-2" data-figs="10.2">
  <img src="/figs/ch10/fig-10-2.jpg" alt="Fig. 10.2 UkBooking entity-relationship diagram" />
  <figcaption><strong>Fig. 10.2</strong> Entity-Relationship diagram of the UkBooking DB<br><strong>Hình 10.2</strong> Biểu đồ thực thể–quan hệ của CSDL UkBooking</figcaption>
</figure>

<Parallel>
<template #en>

The database schema, shown in <FigRef figs="10.2">figure 10.2</FigRef>, includes the relationships between tables for destinations, accommodations, and offers.

Open your OS shell, navigate to the code folder, and enter the following command to create the UkBooking database:

</template>
<template #vi>

Schema CSDL trong <FigRef figs="10.2">hình 10.2</FigRef> gồm các quan hệ giữa các bảng điểm đến, chỗ ở và ưu đãi.

Hãy mở shell hệ điều hành, vào thư mục code và nhập lệnh sau để tạo CSDL UkBooking:

</template>
</Parallel>

```console
C:\Github\building-llm-applications\ch10>sqlite3 UkBooking.db
```

<Parallel>
<template #en>

This opens the SQLite terminal:

</template>
<template #vi>

Lệnh này mở terminal SQLite:

</template>
</Parallel>

```text
SQLite version 3.46.1 2024-08-13 09:16:08 (UTF-16 console I/O)
Enter ".help" for usage hints.
sqlite>
```

<Parallel>
<template #en>

In the SQLite terminal, load the SQL scripts to create and populate the UkBooking database. Ensure these files are in `C:\Github\building-llm-applications\ch10`. Download them from GitHub if necessary:

</template>
<template #vi>

Trong terminal SQLite, hãy tải các script SQL để tạo và đổ dữ liệu cho CSDL UkBooking. Hãy chắc các file này nằm trong `C:\Github\building-llm-applications\ch10`. Tải chúng từ GitHub nếu cần:

</template>
</Parallel>

```sql
sqlite> .read CreateUkBooking.sql
sqlite> .read PopulateUkBooking.sql
```

<Parallel>
<template #en>

To confirm the setup, check for records in the Offer table:

</template>
<template #vi>

Để xác nhận đã dựng xong, hãy kiểm tra các bản ghi trong bảng Offer:

</template>
</Parallel>

```sql
sqlite> SELECT * FROM Offer;
```

<Parallel>
<template #en>

You should see output similar to this:

</template>
<template #vi>

Bạn sẽ thấy kết quả đại loại như sau:

</template>
</Parallel>

```text
1|1|Summer Special|0.15|2024-06-01|2024-08-31
2|2|Weekend Getaway|0.1|2024-09-01|2024-12-31
3|3|Early Bird Discount|0.2|2024-05-01|2024-06-30
4|4|Stay 3 Nights, Get 1 Free|0.25|2024-01-01|2024-03-31
…
```

<Parallel>
<template #en>

Now the UkBooking database is ready for use with LangChain.

Return to the Jupyter notebook and import the libraries needed for SQL database connections:

</template>
<template #vi>

Giờ CSDL UkBooking đã sẵn sàng dùng với LangChain.

Hãy quay lại Jupyter notebook và import các thư viện cần cho kết nối CSDL SQL:

</template>
</Parallel>

```python
from langchain_community.utilities import SQLDatabase
from langchain_community.tools import QuerySQLDataBaseTool
from langchain.chains import create_sql_query_chain
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
import getpass
import os
```

<Parallel>
<template #en>

Use the following code to connect to the database and list available tables:

</template>
<template #vi>

Hãy dùng code sau để kết nối CSDL và liệt kê các bảng hiện có:

</template>
</Parallel>

```python
db = SQLDatabase.from_uri("sqlite:///UkBooking.db")
print(db.get_usable_table_names())
```

<Parallel>
<template #en>

You should see a list of table names:

</template>
<template #vi>

Bạn sẽ thấy danh sách tên bảng:

</template>
</Parallel>

```python
['Accommodation', 'AccommodationType', 'Booking', 'Customer', 'Destination', 'Offer']
```

<Parallel>
<template #en>

Run a sample query to verify the connection:

</template>
<template #vi>

Hãy chạy một truy vấn mẫu để kiểm tra kết nối:

</template>
</Parallel>

```python
db.run("SELECT * FROM Offer;")
```

<Parallel>
<template #en>

The output should display entries from the Offer table:

</template>
<template #vi>

Kết quả sẽ hiển thị các mục từ bảng Offer:

</template>
</Parallel>

```python
"[(1, 1, 'Summer Special', 0.15, '2024-06-01', '2024-08-31'), (2, 2, 'Weekend Getaway', 0.1, '2024-09-01', '2024-12-31'), [...]]"
```

<Parallel>
<template #en>

Now, you're set up to query the UkBooking database programmatically using LangChain.

</template>
<template #vi>

Giờ bạn đã dựng xong để truy vấn CSDL UkBooking bằng code qua LangChain.

</template>
</Parallel>

## <span class="hh-en">10.3.3 Generating SQL Queries from Natural Language</span> <span class="hh-vi">10.3.3 Sinh truy vấn SQL từ ngôn ngữ tự nhiên</span>

<Parallel>
<template #en>

Now that the setup is complete, you can start generating SQL queries directly from natural language questions. Here's how to test a simple query:

</template>
<template #vi>

Khi đã dựng xong, bạn có thể bắt đầu sinh truy vấn SQL trực tiếp từ câu hỏi ngôn ngữ tự nhiên. Dưới đây là cách thử một truy vấn đơn giản:

</template>
</Parallel>

```python
llm = ChatOpenAI(openai_api_key=OPENAI_API_KEY, model="gpt-4o-mini", temperature=0)
sql_query_gen_chain = create_sql_query_chain(llm, db)
response = sql_query_gen_chain.invoke({"question": "Give me some offers for Cardiff, including the accommodation name and discount rate"})
```

<Parallel>
<template #en>

Printing `response` will show the generated SQL query:

</template>
<template #vi>

In `response` sẽ cho thấy truy vấn SQL đã sinh:

</template>
</Parallel>

```python
'```sql\nSELECT "Offer"."OfferDescription", "Offer"."DiscountRate", "Accommodation"."Name" [...]\n```'
```

<Parallel>
<template #en>

However, if you attempt to execute this SQL directly against the database, you'll encounter an error due to the backticks (```), which are non-SQL characters:

</template>
<template #vi>

Tuy nhiên, nếu bạn thử chạy thẳng SQL này trên CSDL, bạn sẽ gặp lỗi do các backtick (```) vốn không phải ký tự SQL:

</template>
</Parallel>

```python
db.run(response)
```

```python
'Error: (sqlite3.OperationalError) near "```sql\nSELECT "Offer"."OfferDescription", [...]'
```

<Parallel>
<template #en>

To clean up the SQL formatting, you can use the LLM to strip unnecessary characters and output a properly formatted SQL statement. Here's a simple chain setup for this:

**Listing 10.9 Chain to fix the formatting of the generated SQL**

</template>
<template #vi>

Để dọn định dạng SQL, bạn có thể dùng LLM lột các ký tự thừa và cho ra một câu lệnh SQL định dạng đúng. Dưới đây là cách dựng chain đơn giản cho việc này:

**Liệt kê 10.9 Chain sửa định dạng của SQL đã sinh**

</template>
</Parallel>

```python
clean_sql_prompt_template = """You are an expert in SQL Lite. You are asked to clean up SQL queries
which might contain unneeded prefixes or suffixes. Given the following unclean SQL,
transform it to a clean, executable SQL statement for SQL lite.
Only return an executable SQL statement which terminates with a semicolon. Do not add anything else.
Do not include the language name or symbols like ```.

Unclean SQL: {unclean_sql}"""

clean_sql_prompt = ChatPromptTemplate.from_template(clean_sql_prompt_template)

clean_sql_chain = clean_sql_prompt | llm

full_sql_gen_chain = sql_query_gen_chain | clean_sql_chain | StrOutputParser()
```

<Parallel>
<template #en>

Let's try out this full chain with a sample question and verify the output:

</template>
<template #vi>

Ta hãy thử chain đầy đủ này với một câu hỏi mẫu và kiểm tra kết quả:

</template>
</Parallel>

```python
question = "Give me some offers for Cardiff, including the accommodation name and discount rate"

response = full_sql_gen_chain.invoke({"question": question})

print(response)
```

<Parallel>
<template #en>

The output should be a clean SQL statement:

</template>
<template #vi>

Kết quả sẽ là một câu lệnh SQL sạch:

</template>
</Parallel>

```python
"SELECT Offer.OfferDescription, Offer.DiscountRate, Accommodation.Name \nFROM Offer JOIN Accommodation ON [...] ;"
```

<Parallel>
<template #en>

This approach ensures the SQL statement is correctly formatted and ready to execute against the database.

</template>
<template #vi>

Cách này bảo đảm câu lệnh SQL định dạng đúng và sẵn sàng chạy trên CSDL.

</template>
</Parallel>

## <span class="hh-en">10.3.4 Executing the SQL Query</span> <span class="hh-vi">10.3.4 Thực thi truy vấn SQL</span>

<Parallel>
<template #en>

Now, let's create a chain to generate and execute SQL queries.

</template>
<template #vi>

Giờ ta hãy tạo một chain để sinh và chạy truy vấn SQL.

</template>
</Parallel>

```python
sql_query_exec_chain = QuerySQLDataBaseTool(db=db)

sql_query_gen_and_exec_chain = full_sql_gen_chain | sql_query_exec_chain | StrOutputParser()

response = sql_query_gen_and_exec_chain.invoke({"question":question})
```

<Parallel>
<template #en>

Printing `response` should show the following output:

</template>
<template #vi>

In `response` sẽ cho kết quả sau:

</template>
</Parallel>

```python
"[('Early Bird Discount', 0.2, 'Cardiff Camping')]"
```

<Parallel>
<template #en>

This setup allows you to retrieve data from a relational database by using a combined chain (`sql_query_gen_and_exec_chain`) that handles both SQL generation and execution. You can easily integrate this chain within a broader RAG (Retrieval-Augmented Generation) setup, as discussed in earlier sections. Try extending this integration as an exercise.

</template>
<template #vi>

Thiết lập này cho phép bạn lấy dữ liệu từ CSDL quan hệ bằng một chain kết hợp (`sql_query_gen_and_exec_chain`) lo cả sinh lẫn chạy SQL. Bạn có thể dễ dàng tích hợp chain này trong một thiết lập RAG (Retrieval-Augmented Generation) rộng hơn như đã bàn ở các mục trước. Hãy thử mở rộng tích hợp này như một bài tập.

</template>
</Parallel>

<figure id="fig-10-3" data-figs="10.3">
  <img src="/figs/ch10/fig-10-3.jpg" alt="Fig. 10.3 RAG with SQL workflow" />
  <figcaption><strong>Fig. 10.3</strong> RAG with SQL Workflow: The LLM converts the natural language question into a SQL query, which is executed on the SQL database. The database returns records that are then processed by the LLM to generate the final answer.<br><strong>Hình 10.3</strong> Workflow RAG với SQL: LLM chuyển câu hỏi ngôn ngữ tự nhiên thành truy vấn SQL để chạy trên CSDL SQL. CSDL trả về các bản ghi để LLM xử lý sinh đáp án cuối.</figcaption>
</figure>

<Parallel>
<template #en>

The sequence diagram in <FigRef figs="10.3">figure 10.3</FigRef> can give you a visual idea of what the full RAG with SQL workflow would look like.

::: info TIP
LangChain's SQLDatabaseChain class provides a streamlined way to generate SQL queries directly from user questions. This tool uses an LLM and your database connection to automatically create "few-shot" prompts, similar to those recommended in the Rajkumar paper. Experimenting with SQLDatabaseChain can be highly beneficial if you plan to incorporate relational databases into your RAG setup. A sequence diagram (Figure 10.3) shows a high-level overview of this complete RAG workflow.
:::

</template>
<template #vi>

Biểu đồ tuần tự trong <FigRef figs="10.3">hình 10.3</FigRef> cho bạn hình dung trực quan workflow RAG với SQL đầy đủ trông ra sao.

::: info MẸO
Lớp SQLDatabaseChain của LangChain là cách gọn để sinh truy vấn SQL trực tiếp từ câu hỏi người dùng. Công cụ này dùng một LLM và kết nối CSDL của bạn để tự tạo các prompt "few-shot" tương tự loại khuyên trong bài báo Rajkumar. Thử nghiệm SQLDatabaseChain có thể rất bổ ích nếu bạn định đưa CSDL quan hệ vào thiết lập RAG. Một biểu đồ tuần tự (hình 10.3) cho cái nhìn tổng quan bậc cao của workflow RAG hoàn chỉnh này.
:::

</template>
</Parallel>
