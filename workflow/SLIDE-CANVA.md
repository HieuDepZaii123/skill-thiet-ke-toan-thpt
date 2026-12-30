# Workflow làm slide Canva

Dùng cùng skill [slide-canva](../slide-canva/SKILL.md).

```mermaid
flowchart LR
    A[Mục tiêu] --> B[Dàn ý]
    B --> C{Duyệt}
    C -- Sửa --> B
    C -- Đồng ý --> D[Dựng trên Canva]
    D --> E[Kiểm tra]
    E --> F[Xuất và chia sẻ]
```

## Dàn ý mẫu (10 phút)

| Slide | Vai trò |
|---|---|
| 1 | Tên và lời hứa với người nghe |
| 2 | Vấn đề |
| 3 | Kết luận chính |
| 4–7 | Bằng chứng, mỗi slide một ý |
| 8 | Phương án và rủi ro |
| 9 | Việc cần làm |
| 10 | Hỏi đáp |

## Câu lệnh mẫu cho AI agent

> Lập bảng dàn ý gồm: số slide, tiêu đề kết luận, nội dung, hình minh họa, ghi chú người nói. Dừng để tôi duyệt trước khi dựng.

Nếu agent không kết nối được Canva, nó giao bảng dàn ý để bạn dán vào và **không được nói là đã tạo slide**.
