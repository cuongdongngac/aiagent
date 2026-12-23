---
title: "Appendix B: Setting up a Jupyter Notebook environment"
description: "Cài Python, môi trường ảo và Jupyter notebook."
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Trải nghiệm LangChain</span><span class=\"nav-en\">Trying out LangChain</span></span>"
  link: "/ch15/trai-nghiem-langchain"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các LLM phổ biến</span><span class=\"nav-en\">Popular LLMs</span></span>"
  link: "/ch17/cac-llm-pho-bien"
---

# <span class="hh-en">Appendix B. Setting up a Jupyter Notebook environment</span> <span class="hh-vi">Phụ lục B. Dựng môi trường Jupyter Notebook</span>

<Parallel>
<template #en>

If you're just starting with Python Jupyter notebooks, think of it as an interactive space where you can type and run code, see the results, and tweak the code to get the outcomes you want in real-time. The code snippets I'll be sharing aren't exclusive to a particular Python version, but for the smoothest experience, it's suggested to run them on Python 3.11 or a newer version if you can.

</template>
<template #vi>

Nếu bạn mới bắt đầu với Python Jupyter notebook, hãy hình dung nó như một không gian tương tác nơi bạn gõ và chạy code, thấy kết quả và chỉnh code để có output muốn theo thời gian thực. Các đoạn code tôi chia sẻ không dành riêng cho bản Python nào, nhưng để trải nghiệm mượt nhất, nên chạy chúng trên Python 3.11 hay mới hơn nếu được.

</template>
</Parallel>

## <span class="hh-en">Installing the Python interpreter or a Python distribution</span> <span class="hh-vi">Cài trình thông dịch Python hoặc bản phân phối Python</span>

<Parallel>
<template #en>

If you haven't actively used Python lately, I suggest installing the latest version of the Python 3 interpreter. You have a few options:

1. **Standalone Python Interpreter:** Download and install Python 3 from `python.org`. Choose the installer appropriate for your operating system and follow the setup instructions. You can find OS-specific guidance in the official documentation here: `https://docs.python.org/3/using/index.html` (you may need to scroll to locate your platform). This option is ideal if you prefer a lightweight Python installation without the additional libraries and tools bundled with distributions like Anaconda or Miniconda.
2. **Anaconda:** Download Anaconda from `anaconda.com/download`. It comes with Python and a wide range of data science libraries, including tools for visualization, data analysis, and numerical/statistical work. This option is perfect for data science and machine learning projects if you have enough disk space. Anaconda also makes it easy to create virtual environments for specific projects. It includes Anaconda Navigator, a user-friendly graphical interface, for those who prefer not to use command-line tools.
3. **Miniconda:** Miniconda is a lighter alternative to Anaconda. It allows you to manage virtual environments for specific applications without taking up much disk space. It only includes essential data science libraries. Learn more at: `docs.conda.io/projects/miniconda/`.

For the remainder of this appendix, let's assume you have Python installed (as described in option 1 above). If you've chosen Miniconda or Anaconda, I assume you're familiar with Python and can adapt my instructions as needed.

Now, you're ready to set up a virtual environment using venv, which is a tool for managing virtual environments, and to update pip, the Python package installer.

</template>
<template #vi>

Nếu gần đây bạn không dùng Python thường xuyên, tôi khuyên cài bản mới nhất của trình thông dịch Python 3. Bạn có vài lựa chọn:

1. **Trình thông dịch Python độc lập (Standalone Python Interpreter):** Tải và cài Python 3 từ `python.org`. Hãy chọn bộ cài phù hợp hệ điều hành và làm theo hướng dẫn. Bạn có thể tìm hướng dẫn theo hệ điều hành trong tài liệu chính thức ở: `https://docs.python.org/3/using/index.html` (có thể cần cuộn để tìm nền tảng của mình). Lựa chọn này lý tưởng nếu bạn thích một bản cài Python nhẹ, không kèm các thư viện và tool đi với các bản phân phối như Anaconda hay Miniconda.
2. **Anaconda:** Tải Anaconda từ `anaconda.com/download`. Nó gồm Python và nhiều thư viện data science, gồm tool trực quan hóa, phân tích dữ liệu và tính toán số/thống kê. Lựa chọn này hoàn hảo cho project data science và machine learning nếu bạn đủ đĩa. Anaconda cũng giúp dễ tạo môi trường ảo cho từng project. Nó gồm Anaconda Navigator, một giao diện đồ họa thân thiện cho ai không thích dùng tool dòng lệnh.
3. **Miniconda:** Miniconda là một lựa chọn nhẹ hơn Anaconda. Nó cho phép bạn quản lý môi trường ảo cho từng ứng dụng mà không tốn nhiều đĩa. Nó chỉ gồm các thư viện data science thiết yếu. Tìm hiểu thêm ở: `docs.conda.io/projects/miniconda/`.

Trong phần còn lại của phụ lục, ta giả sử bạn đã cài Python (như ở lựa chọn 1 trên). Nếu bạn đã chọn Miniconda hay Anaconda, tôi cho rằng bạn đã quen Python và có thể điều chỉnh hướng dẫn khi cần.

Giờ bạn đã sẵn sàng dựng một môi trường ảo bằng venv vốn là tool quản lý môi trường ảo, và cập nhật pip là trình cài gói Python.

</template>
</Parallel>

## <span class="hh-en">Creating a virtual environment with venv and upgrading pip</span> <span class="hh-vi">Tạo môi trường ảo bằng venv và nâng cấp pip</span>

<Parallel>
<template #en>

Open the operating system terminal shell (e.g., cmd on Windows), create a project folder, and navigate into it:

</template>
<template #vi>

Hãy mở shell terminal của hệ điều hành (ví dụ cmd trên Windows), tạo một thư mục project và vào đó:

</template>
</Parallel>

```console
C:\Github\building-llm-applications\ch01>
```

<Parallel>
<template #en>

Create a virtual environment with venv. A virtual environment serves as a self-contained Python installation, specifically for the ch01 folder you've recently created. This ensures that package version conflicts with other projects on your machine are avoided. Create a virtual environment for ch01 using the following command:

</template>
<template #vi>

Hãy tạo một môi trường ảo bằng venv. Một môi trường ảo đóng vai trò một bản cài Python khép kín, dành riêng cho thư mục ch01 bạn vừa tạo. Nhờ vậy tránh xung đột bản gói với các project khác trên máy. Hãy tạo một môi trường ảo cho ch01 bằng lệnh sau:

</template>
</Parallel>

```console
C:\Github\building-llm-applications\ch01>python -m venv env_ch01
```

<Parallel>
<template #en>

You've successfully set up a virtual environment named "env_ch01." Now, activate it using the following command:

</template>
<template #vi>

Bạn đã dựng thành công một môi trường ảo tên "env_ch01". Giờ hãy kích hoạt nó bằng lệnh sau:

</template>
</Parallel>

```console
C:\Github\building-llm-applications\ch01>.\env_ch01\Scripts\activate
```

<Parallel>
<template #en>

You should now observe the updated operating system prompt, displaying the environment name in front as "(env_ch01)":

</template>
<template #vi>

Giờ bạn sẽ thấy prompt hệ điều hành cập nhật, hiển thị tên môi trường ở đầu là "(env_ch01)":

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>
```

<Parallel>
<template #en>

Before proceeding further, it is useful to upgrade pip, the Python package management tool, as follows, so you will be able to install the necessary Python packages with no issues:

</template>
<template #vi>

Trước khi tiếp, nên nâng cấp pip là tool quản lý gói Python như sau để cài được các gói Python cần thiết không trục trặc:

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>python -m pip install --upgrade pip
```

<Parallel>
<template #en>

For additional details on the steps you've taken, refer to the following documentation on the python.org website: `https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/`

</template>
<template #vi>

Để biết thêm chi tiết về các bước đã làm, hãy tham khảo tài liệu sau trên trang python.org: `https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/`

</template>
</Parallel>

## <span class="hh-en">Setting up a Jupyter notebook</span> <span class="hh-vi">Thiết lập Jupyter notebook</span>

<Parallel>
<template #en>

Having activated the virtual environment, you're now prepared to configure a Jupyter notebook for executing prompts with OpenAI models. Proceed to install Jupyter and the LangChain packages using the following steps:

</template>
<template #vi>

Khi đã kích hoạt môi trường ảo, giờ bạn đã sẵn sàng cấu hình một Jupyter notebook để chạy prompt với các mô hình OpenAI. Hãy cài Jupyter và các gói LangChain bằng các bước sau:

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>pip install notebook langchain
```

<Parallel>
<template #en>

After about a minute, the installation of the notebook and LangChain packages should be finished. If you'd like, you can confirm it by using the following command:

</template>
<template #vi>

Sau khoảng một phút, cài đặt các gói notebook và LangChain sẽ xong. Nếu muốn, bạn có thể xác nhận bằng lệnh sau:

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>pip list
```

<Parallel>
<template #en>

You can start the Jupyter notebook by executing the following command:

</template>
<template #vi>

Bạn có thể khởi động Jupyter notebook bằng lệnh sau:

</template>
</Parallel>

```console
(env_ch01) C:\Github\building-llm-applications\ch01>jupyter notebook
```

<Parallel>
<template #en>

After a few seconds, you should see this output in the terminal:

</template>
<template #vi>

Sau vài giây, bạn sẽ thấy kết quả này trong terminal:

</template>
</Parallel>

```text
[I 2023-10-23 22:43:26.870 ServerApp] Jupyter Server 2.8.0 is running at:
[I 2023-10-23 22:43:26.870 ServerApp] http://localhost:8888/tree?token=da9d3[...]
[I 2023-10-23 22:43:26.871 ServerApp] http://127.0.0.1:8888/tree?token=d[...]
[I 2023-10-23 22:43:26.872 ServerApp] Use Control-C to stop this server and
[C 2023-10-23 22:43:26.978 ServerApp]
```

<Parallel>
<template #en>

Subsequently a browser window will open up at this URL: `http://localhost:8888/tree`

Once you have created the notebook, select: File > Rename … and name the notebook file: prompt_examples.ipynb.

</template>
<template #vi>

Sau đó một cửa sổ trình duyệt sẽ mở ở URL: `http://localhost:8888/tree`

Khi đã tạo notebook, hãy chọn: File > Rename … và đặt tên file notebook: prompt_examples.ipynb.

</template>
</Parallel>

<figure id="fig-B-1" data-figs="B.1">
  <img src="/figs/ch16/fig-B-1.jpg" alt="Fig. B.1 Creating a new Jupyter notebook" />
  <figcaption><strong>Fig. B.1</strong> Creating a new Jupyter notebook: create the notebook with the menu File > New > Notebook and then rename the file to langchain_examples.ipynb<br><strong>Hình B.1</strong> Tạo một Jupyter notebook mới: tạo notebook bằng menu File > New > Notebook rồi đổi tên file thành langchain_examples.ipynb</figcaption>
</figure>

<Parallel>
<template #en>

Now, you're prepared to input code into the notebook cells.

::: info TIP
If you are unfamiliar with Jupyter notebook, remember to press Ctrl + Enter to execute the code in each cell.
:::

</template>
<template #vi>

Giờ bạn đã sẵn sàng nhập code vào các cell notebook.

::: info MẸO
Nếu bạn chưa quen Jupyter notebook, hãy nhớ nhấn Ctrl + Enter để chạy code trong mỗi cell.
:::

</template>
</Parallel>
