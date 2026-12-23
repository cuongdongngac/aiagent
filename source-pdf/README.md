# source-pdf — Copy file PDF sách vào đây

Dự án mới bắt đầu bằng **1 file duy nhất**: file PDF gốc của cuốn sách.

- Copy file PDF vào đúng thư mục này (chỉ giữ **1 file** `*.pdf`).
- Các tool (`inspect-pdf`, `analyze-book`, `extract-text`) sẽ tự tìm file này,
  không cần sửa tên file trong code.
- File PDF không đưa lên git (đã có `*.pdf` trong `.gitignore`).
