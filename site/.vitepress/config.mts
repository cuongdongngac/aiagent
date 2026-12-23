// ============================================================================
// Config sách: AI Agent và Ứng dụng với LangChain, LangGraph và MCP
// (Roberto Infante) — 14 chương + 5 phụ lục, sidebar theo từng chương.
// Khung giữ nguyên từ _TEMPLATE (head/PWA, search, outline, docFooter).
// ============================================================================
import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  title: 'AI Agent và Ứng dụng với LangChain, LangGraph và MCP',
  description:
    'Sách song ngữ Anh–Việt: xây dựng AI Agent và ứng dụng LLM với LangChain, LangGraph và MCP — RAG, chatbot hỏi đáp, multi-agent, bộ nhớ và guardrails.',
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'AI Agents' }],
    ['link', { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icons/icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/icon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' }],
    [
      'script',
      {},
      `(function(){try{var m=localStorage.getItem('bilingual-book-mode');if(m!=='vi'&&m!=='en'&&m!=='both')m='vi';document.documentElement.dataset.bilingualMode=m;document.documentElement.classList.add('bilingual-mode-'+m);}catch(e){document.documentElement.dataset.bilingualMode='vi';document.documentElement.classList.add('bilingual-mode-vi');}window.__pwaDeferredPrompt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});window.addEventListener('appinstalled',function(){window.__pwaDeferredPrompt=null;window.dispatchEvent(new Event('pwa-app-installed'));});})();`,
    ],
  ],

  markdown: {
    math: true,
  },

  transformHtml(code) {
    return code.replace(
      /<meta name="viewport" content="width=device-width,initial-scale=1">/,
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    );
  },

  themeConfig: {
    siteTitle: 'AI Agent và Ứng dụng với LangChain, LangGraph và MCP',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm',
            buttonAriaLabel: 'Tìm kiếm nội dung sách',
          },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'Chọn',
              navigateText: 'Di chuyển',
              closeText: 'Đóng',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: 'Trong trang này',
    },

    docFooter: {
      prev: bi('Mục trước', 'Previous'),
      next: bi('Mục tiếp theo', 'Next'),
    },

    sidebarMenuLabel: 'Mục lục chương',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',

    sidebar: {
      '/ch00/': [
        {
          text: bi('Mở đầu · Lời chào độc giả', 'Intro · Welcome'),
          items: [{ text: bi('Lời mở đầu', 'Welcome'), link: '/ch00/loi-mo-dau' }],
        },
      ],
      '/ch01/': [
        {
          text: bi('Chương 1 · Giới thiệu AI Agent và Ứng dụng', 'Chapter 1 · Introduction to AI Agents and Applications'),
          items: [
            { text: bi('Giới thiệu LangChain', 'Introducing LangChain'), link: '/ch01/gioi-thieu-langchain' },
            { text: bi('Ứng dụng LLM và AI Agent', 'LLM Applications and AI Agents'), link: '/ch01/ung-dung-llm-va-agent' },
            { text: bi('Use case và thích ứng LLM', 'Use Cases and Adapting LLMs'), link: '/ch01/use-case-va-thich-ung-llm' },
          ],
        },
      ],
      '/ch02/': [
        {
          text: bi('Chương 2 · Thực thi prompt bằng code', 'Chapter 2 · Executing Prompts Programmatically'),
          items: [
            { text: bi('Chạy prompt bằng code', 'Running Prompts Programmatically'), link: '/ch02/chay-prompt-bang-code' },
            { text: bi('Prompt template', 'Prompt Templates'), link: '/ch02/prompt-template' },
            { text: bi('Suy luận chi tiết', 'Reasoning in Detail'), link: '/ch02/suy-luan-chi-tiet' },
            { text: bi('Cấu trúc prompt', 'Prompt Structure'), link: '/ch02/cau-truc-prompt' },
          ],
        },
      ],
      '/ch03/': [
        {
          text: bi('Chương 3 · Tóm tắt văn bản bằng LangChain', 'Chapter 3 · Summarizing Text Using LangChain'),
          items: [
            { text: bi('Tóm tắt văn bản lớn', 'Summarizing Large Documents'), link: '/ch03/tom-tat-van-ban-lon' },
            { text: bi('Tóm tắt đa tài liệu', 'Summarizing Across Documents'), link: '/ch03/tom-tat-da-tai-lieu' },
          ],
        },
      ],
      '/ch04/': [
        {
          text: bi('Chương 4 · Engine tóm tắt nghiên cứu', 'Chapter 4 · Building a Research Summarization Engine'),
          items: [
            { text: bi('Tổng quan và thiết lập dự án', 'Overview and Project Setup'), link: '/ch04/tong-quan-du-an' },
            { text: bi('Chức năng lõi', 'Core Functionality'), link: '/ch04/chuc-nang-loi' },
            { text: bi('Prompt engineering', 'Prompt Engineering'), link: '/ch04/prompt-engineering' },
            { text: bi('Triển khai lại bằng LCEL', 'Reimplementing with LCEL'), link: '/ch04/lcel-trien-khai' },
          ],
        },
      ],
      '/ch05/': [
        {
          text: bi('Chương 5 · Workflow agentic với LangGraph', 'Chapter 5 · Agentic Workflows with LangGraph'),
          items: [
            { text: bi('Workflow và Agent', 'Workflows and Agents'), link: '/ch05/workflow-va-agent' },
            { text: bi('Chuyển đổi sang LangGraph', 'Moving to LangGraph'), link: '/ch05/langgraph-chuyen-doi' },
          ],
        },
      ],
      '/ch06/': [
        {
          text: bi('Chương 6 · Nền tảng RAG với Chroma DB', 'Chapter 6 · RAG Fundamentals with Chroma DB'),
          items: [
            { text: bi('Tìm kiếm ngữ nghĩa', 'Semantic Search'), link: '/ch06/tim-kiem-ngu-nghia' },
            { text: bi('Vector store', 'Vector Stores'), link: '/ch06/vector-store' },
            { text: bi('RAG từ đầu', 'RAG from Scratch'), link: '/ch06/rag-tu-dau' },
          ],
        },
      ],
      '/ch07/': [
        {
          text: bi('Chương 7 · Chatbot hỏi đáp với LangChain và LangSmith', 'Chapter 7 · Q&A Chatbots with LangChain and LangSmith'),
          items: [
            { text: bi('Mô hình đối tượng', 'Object Model'), link: '/ch07/mo-hinh-doi-tuong' },
            { text: bi('Nạp dữ liệu', 'Content Ingestion'), link: '/ch07/nap-du-lieu' },
            { text: bi('Bộ nhớ hội thoại', 'Chatbot Memory'), link: '/ch07/bo-nho-hoi-thoai' },
            { text: bi('LangSmith và RetrievalQA', 'LangSmith and RetrievalQA'), link: '/ch07/langsmith-retrievalqa' },
          ],
        },
      ],
      '/ch08/': [
        {
          text: bi('Chương 8 · Đánh chỉ mục nâng cao', 'Chapter 8 · Advanced Indexing'),
          items: [
            { text: bi('Cải thiện độ chính xác RAG', 'Improving RAG Accuracy'), link: '/ch08/cai-thien-do-chinh-xac' },
            { text: bi('Chiến lược chia nhỏ', 'Splitting Strategy'), link: '/ch08/chien-luoc-chia-nho' },
            { text: bi('Nhúng với Retriever', 'Embedding with Retrievers'), link: '/ch08/nhung-retriever' },
            { text: bi('Nhúng tóm tắt và câu hỏi giả định', 'Embedding Summaries and Hypothetical Questions'), link: '/ch08/nhung-tom-tat' },
            { text: bi('Mở rộng và đa dạng', 'Expansion and Multi-Modal'), link: '/ch08/mo-rong-da-dang' },
          ],
        },
      ],
      '/ch09/': [
        {
          text: bi('Chương 9 · Biến đổi câu hỏi', 'Chapter 9 · Question Transformations'),
          items: [
            { text: bi('Rewrite-Retrieve-Read', 'Rewrite-Retrieve-Read'), link: '/ch09/rewrite-retrieve-read' },
            { text: bi('Đa truy vấn và Step-Back', 'Multi-Query and Step-Back'), link: '/ch09/da-truy-van-step-back' },
            { text: bi('HyDE và phân rã', 'HyDE and Decomposition'), link: '/ch09/hyde-phan-ra' },
          ],
        },
      ],
      '/ch10/': [
        {
          text: bi('Chương 10 · Sinh truy vấn, định tuyến và hậu xử lý', 'Chapter 10 · Query Generation, Routing and Retrieval Post-Processing'),
          items: [
            { text: bi('Truy vấn CSDL và Self-Query', 'Database Queries and Self-Querying'), link: '/ch10/truy-van-csdl' },
            { text: bi('SQL có cấu trúc', 'Structured SQL Queries'), link: '/ch10/sql-co-cau' },
            { text: bi('SQL ngữ nghĩa và Graph', 'Semantic SQL and Graph Queries'), link: '/ch10/sql-ngu-nghia-graph' },
            { text: bi('Định tuyến chain', 'Chain Routing'), link: '/ch10/dinh-tuyen-chain' },
            { text: bi('Hậu xử lý retrieval', 'Retrieval Post-Processing'), link: '/ch10/hau-xu-ly' },
          ],
        },
      ],
      '/ch11/': [
        {
          text: bi('Chương 11 · Agent dùng công cụ với LangGraph', 'Chapter 11 · Building Tool-Based Agents with LangGraph'),
          items: [
            { text: bi('Agent một công cụ', 'Single-Tool Agent'), link: '/ch11/agent-mot-cong-cu' },
            { text: bi('Ghép đồ thị và thực thi', 'Assembling and Running the Graph'), link: '/ch11/ghep-do-thi' },
            { text: bi('Mở rộng và prebuilt', 'Expanding and Prebuilt Components'), link: '/ch11/mo-rong-prebuilt' },
          ],
        },
      ],
      '/ch12/': [
        {
          text: bi('Chương 12 · Hệ thống đa agent', 'Chapter 12 · Multi-Agent Systems'),
          items: [
            { text: bi('Booking và Router', 'Booking and Router Agents'), link: '/ch12/booking-router' },
            { text: bi('Supervisor', 'Supervisor Pattern'), link: '/ch12/supervisor' },
          ],
        },
      ],
      '/ch13/': [
        {
          text: bi('Chương 13 · Xây dựng và dùng MCP server', 'Chapter 13 · Building and Consuming MCP Servers'),
          items: [{ text: bi('Xây dựng MCP server', 'Building an MCP Server'), link: '/ch13/xay-dung-mcp-server' }],
        },
      ],
      '/ch14/': [
        {
          text: bi('Chương 14 · Đưa AI Agent vào production', 'Chapter 14 · Productionizing AI Agents'),
          items: [
            { text: bi('Bộ nhớ', 'Memory'), link: '/ch14/bo-nho' },
            { text: bi('Guardrails', 'Guardrails'), link: '/ch14/guardrails' },
            { text: bi('Xa hơn nữa', 'Beyond This Chapter'), link: '/ch14/xa-hon' },
          ],
        },
      ],
      '/ch15/': [
        {
          text: bi('Phụ lục A · Trải nghiệm LangChain', 'Appendix A · Trying out LangChain'),
          items: [{ text: bi('Trải nghiệm LangChain', 'Trying out LangChain'), link: '/ch15/trai-nghiem-langchain' }],
        },
      ],
      '/ch16/': [
        {
          text: bi('Phụ lục B · Cài đặt Jupyter', 'Appendix B · Setting up Jupyter'),
          items: [{ text: bi('Cài đặt môi trường Jupyter', 'Setting up Jupyter'), link: '/ch16/cai-dat-jupyter' }],
        },
      ],
      '/ch17/': [
        {
          text: bi('Phụ lục C · Chọn LLM', 'Appendix C · Choosing an LLM'),
          items: [
            { text: bi('Các LLM phổ biến', 'Popular LLMs'), link: '/ch17/cac-llm-pho-bien' },
            { text: bi('Cách chọn mô hình', 'How to Choose a Model'), link: '/ch17/chon-mo-hinh' },
          ],
        },
      ],
      '/ch18/': [
        {
          text: bi('Phụ lục D · Cài SQLite trên Windows', 'Appendix D · Installing SQLite on Windows'),
          items: [{ text: bi('Cài SQLite trên Windows', 'Installing SQLite on Windows'), link: '/ch18/cai-sqlite-windows' }],
        },
      ],
      '/ch19/': [
        {
          text: bi('Phụ lục E · LLM mã nguồn mở', 'Appendix E · Open-Source LLMs'),
          items: [
            { text: bi('Lợi ích LLM mở', 'Benefits of Open-Source LLMs'), link: '/ch19/loi-ich-llm-mo' },
            { text: bi('Chạy LLM cục bộ', 'Running LLMs Locally'), link: '/ch19/chay-local' },
            { text: bi('Engine suy luận (1)', 'Local Inference Engines (1)'), link: '/ch19/engine-suy-luan-1' },
            { text: bi('Engine suy luận (2)', 'Local Inference Engines (2)'), link: '/ch19/engine-suy-luan-2' },
            { text: bi('Engine suy luận (3)', 'Local Inference Engines (3)'), link: '/ch19/engine-suy-luan-3' },
            { text: bi('HuggingFace và engine tóm tắt', 'HuggingFace and Local Engine'), link: '/ch19/huggingface-tom-tat' },
          ],
        },
      ],
    },
  },
});
