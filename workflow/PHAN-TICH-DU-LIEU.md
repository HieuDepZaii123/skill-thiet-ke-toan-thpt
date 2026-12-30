# Workflow phân tích dữ liệu

Dùng cùng skill [phan-tich-du-lieu](../phan-tich-du-lieu/SKILL.md).

```mermaid
flowchart LR
    A[Câu hỏi] --> B[Thu dữ liệu]
    B --> C[Làm sạch]
    C --> D[Phân tích]
    D --> E{Khớp nguồn?}
    E -- Không --> C
    E -- Có --> F[Báo cáo]
    F --> G[Quyết định và theo dõi]
```

## Mẫu báo cáo

1. **Kết luận:** một đến ba câu.
2. **Bằng chứng:** bảng hoặc biểu đồ, có đơn vị và thời gian.
3. **Giới hạn:** dữ liệu thiếu, giả định.
4. **Đề xuất:** việc làm, người làm, chỉ số theo dõi.

Không đưa dữ liệu cá nhân vào báo cáo khi không cần thiết.
