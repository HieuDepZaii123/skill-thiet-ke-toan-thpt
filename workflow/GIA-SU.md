# Workflow huấn luyện gia sư toán

Đúc kết từ cách gia sư AI của Bàn Toán được chuẩn bị. Quy tắc dạy nằm ở [skill gia sư toán](../gia-su-toan/SKILL.md).

```mermaid
flowchart LR
  A[Nội dung đã kiểm] --> B[Sinh dữ liệu học]
  B --> C[Tách bộ chấm]
  C --> D[Chấm trước]
  D --> E[Tinh chỉnh LoRA]
  E --> F[Chấm sau]
  F --> G{Đạt?}
  G -- chưa --> B
  G -- đạt --> H[Dùng kèm bộ kiểm đáp số]
```

## 1. Dữ liệu học

- Chỉ lấy nội dung tự biên soạn và đã kiểm. **Không** dùng tin nhắn hay bài làm của học sinh.
- Sinh dữ liệu bằng mã, có lệnh kiểm để dữ liệu luôn khớp nội dung gốc.
- Bộ của Bàn Toán có 5.745 cặp hỏi đáp:

| Loại | Số mẫu |
|---|---|
| Nghĩa là gì | 2.500 |
| Vì sao | 914 |
| Bài đổi lời, đổi số | 853 |
| Hiểu sai thường gặp | 515 |
| Giải bài | 362 |
| Gợi ý | 362 |
| Chẩn đoán bài làm sai | 157 |
| Để làm gì | 82 |

## 2. Bộ chấm (không nằm trong dữ liệu học)

| Bộ | Số câu | Đo |
|---|---|---|
| Thắc mắc kiểu học sinh | 101 | Câu trả lời có đủ ý chính |
| Bài luyện | 120 | Đúng đáp số |
| Xin gợi ý | 60 | Tỉ lệ lộ đáp số (thấp là tốt) |
| Bài làm sai | 99 | Gọi đúng nguyên nhân |
| Bài viết theo cách mới | 120 | Có chuyển được sang đề lạ |

Thêm thang **dễ hiểu**: trả lời thẳng, ví dụ, lý do, lỗi hay gặp, câu tự kiểm tra, đủ ngắn.

## 3. Huấn luyện

- Mô hình nền mặc định: `Qwen/Qwen2.5-1.5B-Instruct` (giấy phép Apache 2.0).
- Tinh chỉnh LoRA (chỉ học thêm một lớp điều chỉnh nhỏ) r=16, alpha=32, dropout 0,05 trên GPU T4 của Google Colab.
- Trình tự: chấm trước, học, chấm sau, lưu adapter và bảng kết quả.
- Đăng công khai mô hình là quyết định của chủ dự án.

## 4. Đọc kết quả cho đúng

- Chấm bằng từ khóa và cấu trúc **không chứng minh** lập luận đúng.
- Bài cùng dạng đổi số dễ hơn bài hoàn toàn mới. Cần thử đề mới do người khác soạn.
- Mô hình nhỏ vẫn tính sai: để mã kiểm đáp số, mô hình lo gợi ý và giải thích.
- Dùng như trợ giảng có người giám sát, chưa nên để dạy một mình.
