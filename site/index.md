---
title: "AI Agent và Ứng dụng với LangChain, LangGraph và MCP — Sách Song ngữ Anh–Việt"
description: "Học xây dựng AI Agent và ứng dụng LLM: LangChain, LangGraph, RAG, chatbot hỏi đáp, multi-agent, MCP, bộ nhớ và guardrails."
layout: doc
sidebar: false
aside: false
---

<div class="book-hero">
  <div class="book-hero-cover">
    <img src="/figs/cover.jpg" alt="AI Agents and Applications Book Cover" />
  </div>
  <div class="book-hero-info">
    <div class="book-hero-badge">Trọn bộ 6 phần + 5 phụ lục · Song ngữ Anh–Việt · Offline PWA</div>
    <h1>AI Agent và Ứng dụng với LangChain, LangGraph và MCP</h1>
    <p class="book-hero-sub">AI Agents and Applications with LangChain, LangGraph, and MCP — <strong>Roberto Infante</strong></p>
    <p class="book-hero-desc">
      Học sách song ngữ linh hoạt trên 1 URL duy nhất với 3 chế độ <strong>VI</strong> (mặc định 1 cột Tiếng Việt trải rộng), <strong>EN</strong> (nguyên bản Tiếng Anh) và <strong>2 cột</strong> (đối chiếu song ngữ) — chuyển chế độ <em>không nhảy trang</em>. Khi đọc 1 cột, bấm nút <code>+ EN</code> / <code>+ VI</code> hoặc <strong>nhấp đúp</strong> vào bất kỳ đoạn nào để mở đối chiếu ngay bên dưới. Hỗ trợ cài App đọc offline và nhấn phím <code>[</code> để thu gọn mục lục trái.
    </p>
    <div class="book-hero-actions">
      <a class="hero-btn primary" href="/ch00/loi-mo-dau">Đọc từ Lời mở đầu →</a>
      <a class="hero-btn secondary" href="/ch01/gioi-thieu-langchain">Vào ngay Chapter 1 →</a>
    </div>
  </div>
</div>

<h2 class="part-title">Book Roadmap</h2>
<p class="section-subtitle-vi">Lộ trình toàn bộ cuốn sách</p>

<h3 class="part-title">Part 1 · Foundations</h3>
<p class="section-subtitle-vi">Phần 1 · Nền tảng: prompt, LangChain và các mẫu ứng dụng LLM</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Mở đầu** | [Welcome](/ch00/loi-mo-dau) | Lời chào độc giả, cách dùng sách | ✅ Hoàn thành |
| **Ch 1** | [Introduction to AI Agents and Applications](/ch01/gioi-thieu-langchain) | Kiến trúc LangChain, engine–chatbot–agent, RAG và prompt engineering | ✅ Hoàn thành |
| **Ch 2** | [Executing Prompts Programmatically](/ch02/chay-prompt-bang-code) | Chạy prompt bằng code, prompt template, suy luận few-shot và CoT | ✅ Hoàn thành |

<h3 class="part-title">Part 2 · Summarization Engines</h3>
<p class="section-subtitle-vi">Phần 2 · Engine tóm tắt: từ Map-Reduce đến engine nghiên cứu đa bước</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Ch 3** | [Summarizing Text Using LangChain](/ch03/tom-tat-van-ban-lon) | Tóm tắt văn bản vượt context, Map-Reduce và Refine | ✅ Hoàn thành |
| **Ch 4** | [Building a Research Summarization Engine](/ch04/tong-quan-du-an) | Tìm kiếm web, cào nội dung, chain LCEL và báo cáo nghiên cứu | ✅ Hoàn thành |

<h3 class="part-title">Part 3 · Agentic Workflows</h3>
<p class="section-subtitle-vi">Phần 3 · Workflow agentic: chuyển từ chain sang đồ thị LangGraph</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Ch 5** | [Agentic Workflows with LangGraph](/ch05/workflow-va-agent) | Workflow vs agent, StateGraph, node–edge và chuyển đổi trợ lý nghiên cứu | ✅ Hoàn thành |

<h3 class="part-title">Part 4 · RAG in Depth</h3>
<p class="section-subtitle-vi">Phần 4 · RAG chuyên sâu: retrieval, indexing và tối ưu truy vấn</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Ch 6** | [RAG Fundamentals with Chroma DB](/ch06/tim-kiem-ngu-nghia) | Tìm kiếm ngữ nghĩa, vector store và RAG từ đầu | ✅ Hoàn thành |
| **Ch 7** | [Q&A Chatbots with LangChain and LangSmith](/ch07/mo-hinh-doi-tuong) | Nạp dữ liệu, chain RAG, bộ nhớ hội thoại và tracing | ✅ Hoàn thành |
| **Ch 8** | [Advanced Indexing](/ch08/cai-thien-do-chinh-xac) | Chia nhỏ, chiến lược nhúng, chunk mở rộng và RAG đa phương thức | ✅ Hoàn thành |
| **Ch 9** | [Question Transformations](/ch09/rewrite-retrieve-read) | Viết lại truy vấn, đa truy vấn, step-back và HyDE | ✅ Hoàn thành |
| **Ch 10** | [Query Generation, Routing and Retrieval Post-Processing](/ch10/truy-van-csdl) | Self-query, SQL ngữ nghĩa, định tuyến chain và RAG Fusion | ✅ Hoàn thành |

<h3 class="part-title">Part 5 · Agents and Multi-Agent Systems</h3>
<p class="section-subtitle-vi">Phần 5 · Agent và hệ đa agent: tool calling, router và supervisor</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Ch 11** | [Building Tool-Based Agents with LangGraph](/ch11/agent-mot-cong-cu) | Tool calling, đồ thị agent, REPL và ReAct agent dựng sẵn | ✅ Hoàn thành |
| **Ch 12** | [Multi-Agent Systems](/ch12/booking-router) | Agent đặt phòng, router và supervisor điều phối | ✅ Hoàn thành |

<h3 class="part-title">Part 6 · MCP and Production</h3>
<p class="section-subtitle-vi">Phần 6 · MCP và production: giao thức ngữ cảnh mở và vận hành thực tế</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Ch 13** | [Building and Consuming MCP Servers](/ch13/xay-dung-mcp-server) | Giao thức MCP, SDK và xây dựng Weather MCP server | ✅ Hoàn thành |
| **Ch 14** | [Productionizing AI Agents](/ch14/bo-nho) | Bộ nhớ checkpoint, guardrails, HITL và đánh giá agent | ✅ Hoàn thành |

<h3 class="part-title">Appendices</h3>
<p class="section-subtitle-vi">Phụ lục: môi trường thực hành, chọn LLM và LLM mã nguồn mở</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **PL A** | [Trying out LangChain](/ch15/trai-nghiem-langchain) | Chạy thử LangChain trên Jupyter Notebook | ✅ Hoàn thành |
| **PL B** | [Setting up a Jupyter Notebook Environment](/ch16/cai-dat-jupyter) | Cài đặt môi trường Jupyter Notebook | ✅ Hoàn thành |
| **PL C** | [Choosing an LLM](/ch17/cac-llm-pho-bien) | Các dòng LLM phổ biến và cách chọn mô hình | ✅ Hoàn thành |
| **PL D** | [Installing SQLite on Windows](/ch18/cai-sqlite-windows) | Cài SQLite trên Windows | ✅ Hoàn thành |
| **PL E** | [Open-Source LLMs](/ch19/loi-ich-llm-mo) | LLM mở, lượng tử hóa, engine suy luận cục bộ và HuggingFace | ✅ Hoàn thành |

<style>
.book-hero {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  gap: 28px;
  align-items: center;
  padding: 24px;
  margin-bottom: 32px;
  max-width: 100%;
  box-sizing: border-box;
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}

.book-hero-info {
  min-width: 0;
}

.book-hero-cover img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}

.book-hero-badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 3px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.book-hero-info h1 {
  margin: 0 0 8px;
  font-size: 30px;
  line-height: 1.2;
}

.book-hero-sub {
  margin: 0 0 12px;
  font-size: 15px;
  color: var(--vp-c-text-2);
}

.book-hero-desc {
  margin: 0 0 18px;
  font-size: 14.5px;
  line-height: 1.65;
}

.book-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  padding: 9px 16px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none !important;
  transition: all 0.15s ease;
}

.hero-btn.primary {
  background: var(--vp-c-brand-1);
  color: #fff !important;
}

.hero-btn.primary:hover {
  background: var(--vp-c-brand-2);
}

.hero-btn.secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-divider);
}

.hero-btn.secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

@media (max-width: 720px) {
  .book-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    padding: 18px 16px;
    text-align: center;
  }

  .book-hero-cover {
    max-width: 160px;
    margin: 0 auto;
  }

  .book-hero-info h1 {
    font-size: 24px;
  }

  .book-hero-actions {
    justify-content: center;
  }
}
</style>
