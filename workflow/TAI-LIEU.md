# Workflow tạo tài liệu

Dùng cùng skill [tai-lieu](../tai-lieu/SKILL.md).

```mermaid
flowchart TD
    A[1. Chốt người đọc và định dạng] --> B[2. Dàn ý]
    B --> C[3. Viết bản nguồn]
    C --> D[4. Xuất]
    D --> E{5. Xem từng trang}
    E -- Lỗi --> C
    E -- Đạt --> F[6. Duyệt và gửi]
```

## Cách xuất

| Đích | Cách làm |
|---|---|
| PDF từ TeX | `lualatex tep.tex`, chạy hai lần để có mục lục |
| PDF từ Word | Save As → PDF |
| PDF từ Docs | File → Download → PDF |
| Word từ Markdown | `pandoc tep.md -o tep.docx` (cần cài Pandoc) |
| Docs từ Word | Tải lên Google Drive, mở bằng Google Docs |

Sau mỗi lần chuyển định dạng, kiểm tra lại công thức và bảng.
