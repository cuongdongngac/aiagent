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
    <div class="book-hero-badge">
      <span class="nav-bi">
        <span class="nav-vi">Trọn bộ 6 phần + 5 phụ lục · Song ngữ Anh–Việt · Offline PWA</span>
        <span class="nav-en">All 6 Parts + 5 Appendices · Bilingual EN–VI · Offline PWA</span>
      </span>
    </div>
    <h1>
      <span class="hh-en">AI Agents and Applications with LangChain, LangGraph, and MCP</span>
      <span class="hh-vi">AI Agent và Ứng dụng với LangChain, LangGraph và MCP</span>
    </h1>
    <p class="book-hero-sub">
      <span class="bi-vi">Tác giả: <strong>Roberto Infante</strong></span>
      <span class="bi-en">By <strong>Roberto Infante</strong></span>
    </p>
    <p class="book-hero-desc bi-vi">
      Học sách song ngữ linh hoạt trên 1 URL duy nhất với 3 chế độ <strong>VI</strong> (mặc định 1 cột Tiếng Việt trải rộng), <strong>EN</strong> (nguyên bản Tiếng Anh) và <strong>2 cột</strong> (đối chiếu song ngữ) — chuyển chế độ <em>không nhảy trang</em>. Khi đọc 1 cột, bấm nút <code>+ EN</code> / <code>+ VI</code> hoặc <strong>nhấp đúp</strong> vào bất kỳ đoạn nào để mở đối chiếu ngay bên dưới. Hỗ trợ cài App đọc offline và nhấn phím <code>[</code> để thu gọn mục lục trái.
    </p>
    <p class="book-hero-desc bi-en">
      Read flexibly on a single URL across 3 modes: <strong>VI</strong> (single-column Vietnamese), <strong>EN</strong> (original single-column English), and <strong>2 cột</strong> (side-by-side bilingual) — switching modes with <em>zero scroll jump</em>. In single-column mode, click <code>+ EN</code> / <code>+ VI</code> or <strong>double-click</strong> any paragraph to peek at the counterpart inline. Supports offline PWA installation and pressing <code>[</code> to collapse the left sidebar.
    </p>
    <div class="book-hero-actions">
      <a class="hero-btn primary" href="/ch00/loi-mo-dau">
        <span class="nav-bi">
          <span class="nav-vi">Đọc từ Lời mở đầu →</span>
          <span class="nav-en">Start from Welcome →</span>
        </span>
      </a>
      <a class="hero-btn secondary" href="/ch01/gioi-thieu-langchain">
        <span class="nav-bi">
          <span class="nav-vi">Vào ngay Chương 1 →</span>
          <span class="nav-en">Jump to Chapter 1 →</span>
        </span>
      </a>
    </div>
  </div>
</div>

<h2 class="part-title"><span class="hh-en">Book Roadmap</span> <span class="hh-vi">Lộ trình toàn bộ cuốn sách</span></h2>

<h3 class="part-title"><span class="hh-en">Part 1 · Foundations</span> <span class="hh-vi">Phần 1 · Nền tảng: prompt, LangChain và các mẫu ứng dụng LLM</span></h3>

| <span class="nav-bi"><span class="nav-vi">Chương</span><span class="nav-en">Ch.</span></span> | <span class="nav-bi"><span class="nav-vi">Tiêu đề chương</span><span class="nav-en">Chapter Title</span></span> | <span class="nav-bi"><span class="nav-vi">Nội dung cốt lõi</span><span class="nav-en">Key Topics</span></span> | <span class="nav-bi"><span class="nav-vi">Trạng thái</span><span class="nav-en">Status</span></span> |
|---|---|---|---|
| **<span class="nav-bi"><span class="nav-vi">Mở đầu</span><span class="nav-en">Intro</span></span>** | [<span class="nav-bi"><span class="nav-vi">Lời mở đầu</span><span class="nav-en">Welcome</span></span>](/ch00/loi-mo-dau) | <span class="nav-bi"><span class="nav-vi">Lời chào độc giả, cách dùng sách</span><span class="nav-en">Author's welcome and book overview</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 1** | [<span class="nav-bi"><span class="nav-vi">Giới thiệu AI Agent và Ứng dụng</span><span class="nav-en">Introduction to AI Agents and Applications</span></span>](/ch01/gioi-thieu-langchain) | <span class="nav-bi"><span class="nav-vi">Kiến trúc LangChain, engine–chatbot–agent, RAG và prompt engineering</span><span class="nav-en">LangChain architecture, engines–chatbots–agents, RAG, and prompt engineering</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 2** | [<span class="nav-bi"><span class="nav-vi">Thực thi prompt bằng code</span><span class="nav-en">Executing Prompts Programmatically</span></span>](/ch02/chay-prompt-bang-code) | <span class="nav-bi"><span class="nav-vi">Chạy prompt bằng code, prompt template, suy luận few-shot và CoT</span><span class="nav-en">Programmatic prompts, templates, few-shot and CoT reasoning</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |

<h3 class="part-title"><span class="hh-en">Part 2 · Summarization Engines</span> <span class="hh-vi">Phần 2 · Engine tóm tắt: từ Map-Reduce đến engine nghiên cứu đa bước</span></h3>

| <span class="nav-bi"><span class="nav-vi">Chương</span><span class="nav-en">Ch.</span></span> | <span class="nav-bi"><span class="nav-vi">Tiêu đề chương</span><span class="nav-en">Chapter Title</span></span> | <span class="nav-bi"><span class="nav-vi">Nội dung cốt lõi</span><span class="nav-en">Key Topics</span></span> | <span class="nav-bi"><span class="nav-vi">Trạng thái</span><span class="nav-en">Status</span></span> |
|---|---|---|---|
| **Ch 3** | [<span class="nav-bi"><span class="nav-vi">Tóm tắt văn bản bằng LangChain</span><span class="nav-en">Summarizing Text Using LangChain</span></span>](/ch03/tom-tat-van-ban-lon) | <span class="nav-bi"><span class="nav-vi">Tóm tắt văn bản vượt context, Map-Reduce và Refine</span><span class="nav-en">Summarizing beyond context limits, Map-Reduce, and Refine</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 4** | [<span class="nav-bi"><span class="nav-vi">Xây dựng engine tóm tắt nghiên cứu</span><span class="nav-en">Building a Research Summarization Engine</span></span>](/ch04/tong-quan-du-an) | <span class="nav-bi"><span class="nav-vi">Tìm kiếm web, cào nội dung, chain LCEL và báo cáo nghiên cứu</span><span class="nav-en">Web search, scraping, LCEL chains, and research reports</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |

<h3 class="part-title"><span class="hh-en">Part 3 · Agentic Workflows</span> <span class="hh-vi">Phần 3 · Workflow agentic: chuyển từ chain sang đồ thị LangGraph</span></h3>

| <span class="nav-bi"><span class="nav-vi">Chương</span><span class="nav-en">Ch.</span></span> | <span class="nav-bi"><span class="nav-vi">Tiêu đề chương</span><span class="nav-en">Chapter Title</span></span> | <span class="nav-bi"><span class="nav-vi">Nội dung cốt lõi</span><span class="nav-en">Key Topics</span></span> | <span class="nav-bi"><span class="nav-vi">Trạng thái</span><span class="nav-en">Status</span></span> |
|---|---|---|---|
| **Ch 5** | [<span class="nav-bi"><span class="nav-vi">Workflow agentic với LangGraph</span><span class="nav-en">Agentic Workflows with LangGraph</span></span>](/ch05/workflow-va-agent) | <span class="nav-bi"><span class="nav-vi">Workflow vs agent, StateGraph, node–edge và chuyển đổi trợ lý nghiên cứu</span><span class="nav-en">Workflows vs agents, StateGraph, nodes/edges, and research assistant conversion</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |

<h3 class="part-title"><span class="hh-en">Part 4 · RAG in Depth</span> <span class="hh-vi">Phần 4 · RAG chuyên sâu: retrieval, indexing và tối ưu truy vấn</span></h3>

| <span class="nav-bi"><span class="nav-vi">Chương</span><span class="nav-en">Ch.</span></span> | <span class="nav-bi"><span class="nav-vi">Tiêu đề chương</span><span class="nav-en">Chapter Title</span></span> | <span class="nav-bi"><span class="nav-vi">Nội dung cốt lõi</span><span class="nav-en">Key Topics</span></span> | <span class="nav-bi"><span class="nav-vi">Trạng thái</span><span class="nav-en">Status</span></span> |
|---|---|---|---|
| **Ch 6** | [<span class="nav-bi"><span class="nav-vi">Nền tảng RAG với Chroma DB</span><span class="nav-en">RAG Fundamentals with Chroma DB</span></span>](/ch06/tim-kiem-ngu-nghia) | <span class="nav-bi"><span class="nav-vi">Tìm kiếm ngữ nghĩa, vector store và RAG từ đầu</span><span class="nav-en">Semantic search, vector stores, and RAG from scratch</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 7** | [<span class="nav-bi"><span class="nav-vi">Chatbot hỏi đáp với LangChain và LangSmith</span><span class="nav-en">Q&A Chatbots with LangChain and LangSmith</span></span>](/ch07/mo-hinh-doi-tuong) | <span class="nav-bi"><span class="nav-vi">Nạp dữ liệu, chain RAG, bộ nhớ hội thoại và tracing</span><span class="nav-en">Content ingestion, RAG chains, chat memory, and LangSmith tracing</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 8** | [<span class="nav-bi"><span class="nav-vi">Đánh chỉ mục nâng cao</span><span class="nav-en">Advanced Indexing</span></span>](/ch08/cai-thien-do-chinh-xac) | <span class="nav-bi"><span class="nav-vi">Chia nhỏ, chiến lược nhúng, chunk mở rộng và RAG đa phương thức</span><span class="nav-en">Splitting, embedding strategies, chunk expansion, and multimodal RAG</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 9** | [<span class="nav-bi"><span class="nav-vi">Biến đổi câu hỏi</span><span class="nav-en">Question Transformations</span></span>](/ch09/rewrite-retrieve-read) | <span class="nav-bi"><span class="nav-vi">Viết lại truy vấn, đa truy vấn, step-back và HyDE</span><span class="nav-en">Query rewriting, multi-query, step-back prompting, and HyDE</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 10** | [<span class="nav-bi"><span class="nav-vi">Sinh truy vấn, định tuyến và hậu xử lý retrieval</span><span class="nav-en">Query Generation, Routing and Retrieval Post-Processing</span></span>](/ch10/truy-van-csdl) | <span class="nav-bi"><span class="nav-vi">Self-query, SQL ngữ nghĩa, định tuyến chain và RAG Fusion</span><span class="nav-en">Self-querying, semantic SQL, chain routing, and RAG Fusion</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |

<h3 class="part-title"><span class="hh-en">Part 5 · Agents and Multi-Agent Systems</span> <span class="hh-vi">Phần 5 · Agent và hệ đa agent: tool calling, router và supervisor</span></h3>

| <span class="nav-bi"><span class="nav-vi">Chương</span><span class="nav-en">Ch.</span></span> | <span class="nav-bi"><span class="nav-vi">Tiêu đề chương</span><span class="nav-en">Chapter Title</span></span> | <span class="nav-bi"><span class="nav-vi">Nội dung cốt lõi</span><span class="nav-en">Key Topics</span></span> | <span class="nav-bi"><span class="nav-vi">Trạng thái</span><span class="nav-en">Status</span></span> |
|---|---|---|---|
| **Ch 11** | [<span class="nav-bi"><span class="nav-vi">Xây dựng Agent dùng công cụ với LangGraph</span><span class="nav-en">Building Tool-Based Agents with LangGraph</span></span>](/ch11/agent-mot-cong-cu) | <span class="nav-bi"><span class="nav-vi">Tool calling, đồ thị agent, REPL và ReAct agent dựng sẵn</span><span class="nav-en">Tool calling, agent graphs, REPL, and prebuilt ReAct agents</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 12** | [<span class="nav-bi"><span class="nav-vi">Hệ thống đa agent</span><span class="nav-en">Multi-Agent Systems</span></span>](/ch12/booking-router) | <span class="nav-bi"><span class="nav-vi">Agent đặt phòng, router và supervisor điều phối</span><span class="nav-en">Booking agents, router, and supervisor orchestration</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |

<h3 class="part-title"><span class="hh-en">Part 6 · MCP and Production</span> <span class="hh-vi">Phần 6 · MCP và production: giao thức ngữ cảnh mở và vận hành thực tế</span></h3>

| <span class="nav-bi"><span class="nav-vi">Chương</span><span class="nav-en">Ch.</span></span> | <span class="nav-bi"><span class="nav-vi">Tiêu đề chương</span><span class="nav-en">Chapter Title</span></span> | <span class="nav-bi"><span class="nav-vi">Nội dung cốt lõi</span><span class="nav-en">Key Topics</span></span> | <span class="nav-bi"><span class="nav-vi">Trạng thái</span><span class="nav-en">Status</span></span> |
|---|---|---|---|
| **Ch 13** | [<span class="nav-bi"><span class="nav-vi">Xây dựng và dùng MCP server</span><span class="nav-en">Building and Consuming MCP Servers</span></span>](/ch13/xay-dung-mcp-server) | <span class="nav-bi"><span class="nav-vi">Giao thức MCP, SDK và xây dựng Weather MCP server</span><span class="nav-en">MCP protocol, SDKs, and building a Weather MCP server</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **Ch 14** | [<span class="nav-bi"><span class="nav-vi">Đưa AI Agent vào production: bộ nhớ, guardrail và xa hơn</span><span class="nav-en">Productionizing AI Agents: Memory, Guardrails, and Beyond</span></span>](/ch14/bo-nho) | <span class="nav-bi"><span class="nav-vi">Bộ nhớ checkpoint, guardrails, HITL và đánh giá agent</span><span class="nav-en">Checkpoint memory, guardrails, HITL, and agent evaluation</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |

<h3 class="part-title"><span class="hh-en">Appendices</span> <span class="hh-vi">Phụ lục: môi trường thực hành, chọn LLM và LLM mã nguồn mở</span></h3>

| <span class="nav-bi"><span class="nav-vi">Phụ lục</span><span class="nav-en">App.</span></span> | <span class="nav-bi"><span class="nav-vi">Tiêu đề phụ lục</span><span class="nav-en">Appendix Title</span></span> | <span class="nav-bi"><span class="nav-vi">Nội dung cốt lõi</span><span class="nav-en">Key Topics</span></span> | <span class="nav-bi"><span class="nav-vi">Trạng thái</span><span class="nav-en">Status</span></span> |
|---|---|---|---|
| **<span class="nav-bi"><span class="nav-vi">PL A</span><span class="nav-en">App A</span></span>** | [<span class="nav-bi"><span class="nav-vi">Trải nghiệm LangChain</span><span class="nav-en">Trying out LangChain</span></span>](/ch15/trai-nghiem-langchain) | <span class="nav-bi"><span class="nav-vi">Chạy thử LangChain trên Jupyter Notebook</span><span class="nav-en">Running LangChain hands-on in Jupyter Notebook</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **<span class="nav-bi"><span class="nav-vi">PL B</span><span class="nav-en">App B</span></span>** | [<span class="nav-bi"><span class="nav-vi">Cài đặt môi trường Jupyter Notebook</span><span class="nav-en">Setting up a Jupyter Notebook Environment</span></span>](/ch16/cai-dat-jupyter) | <span class="nav-bi"><span class="nav-vi">Cài đặt môi trường Jupyter Notebook</span><span class="nav-en">Installing and configuring Jupyter Notebook</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **<span class="nav-bi"><span class="nav-vi">PL C</span><span class="nav-en">App C</span></span>** | [<span class="nav-bi"><span class="nav-vi">Chọn LLM</span><span class="nav-en">Choosing an LLM</span></span>](/ch17/cac-llm-pho-bien) | <span class="nav-bi"><span class="nav-vi">Các dòng LLM phổ biến và cách chọn mô hình</span><span class="nav-en">Popular LLM families and model selection criteria</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **<span class="nav-bi"><span class="nav-vi">PL D</span><span class="nav-en">App D</span></span>** | [<span class="nav-bi"><span class="nav-vi">Cài SQLite trên Windows</span><span class="nav-en">Installing SQLite on Windows</span></span>](/ch18/cai-sqlite-windows) | <span class="nav-bi"><span class="nav-vi">Cài SQLite trên Windows</span><span class="nav-en">Setting up SQLite on Windows</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |
| **<span class="nav-bi"><span class="nav-vi">PL E</span><span class="nav-en">App E</span></span>** | [<span class="nav-bi"><span class="nav-vi">LLM mã nguồn mở</span><span class="nav-en">Open-Source LLMs</span></span>](/ch19/loi-ich-llm-mo) | <span class="nav-bi"><span class="nav-vi">LLM mở, lượng tử hóa, engine suy luận cục bộ và HuggingFace</span><span class="nav-en">Open-source LLMs, quantization, local inference engines, and HuggingFace</span></span> | <span class="nav-bi"><span class="nav-vi">✅ Hoàn thành</span><span class="nav-en">✅ Done</span></span> |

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

html[data-bilingual-mode='both'] .book-hero-sub .bi-en {
  display: none;
}

html[data-bilingual-mode='both'] .book-hero-desc.bi-vi {
  margin-bottom: 10px;
}

html[data-bilingual-mode='both'] .book-hero-desc.bi-en {
  font-size: 13.5px;
  color: var(--vp-c-text-2);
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
