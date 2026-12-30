# Workflow tư duy cho AI agent

Ghép ba skill: [phân tích độc lập](../phan-tich-doc-lap/SKILL.md), [tư duy sáng tạo](../tu-duy-sang-tao/SKILL.md), [tư duy phản biện](../tu-duy-phan-bien/SKILL.md).

```mermaid
flowchart LR
  A[Nhận việc] --> B[Phân tích độc lập]
  B --> C[Sáng tạo nhiều hướng]
  C --> D[Phản biện]
  D --> E{Còn lỗi chặn?}
  E -- có --> C
  E -- không --> F[Đề xuất và thử nhỏ]
```

## Dùng mức nào

| Việc | Cần làm |
|---|---|
| Nhỏ, dễ làm lại | Trả lời ngay, tự rà một lượt |
| Vừa | Phân tích và tự phản biện |
| Lớn, khó đảo ngược | Đủ cả ba bước, người dùng duyệt trước khi làm |

Nếu sau 2 vòng vẫn còn lỗi chặn, dừng lại và báo: vướng ở đâu, thiếu dữ liệu gì.

## Ví dụ minh họa

Yêu cầu: «Người dùng bỏ app sau ngày đầu, hãy thêm thông báo đẩy».

1. **Phân tích:** có số liệu người bỏ ở màn nào chưa? «Thiếu nhắc nhở» mới là giả định.
2. **Sáng tạo:** rút ngắn bước vào bài đầu, cho học thử không đăng ký, lưu tiến độ, nhắc qua lịch do người dùng chọn.
3. **Phản biện:** thông báo có thể gây phiền và không chạm đến nguyên nhân.
4. **Đề xuất:** đo điểm rời bỏ trước, rồi thử một thay đổi nhỏ.
