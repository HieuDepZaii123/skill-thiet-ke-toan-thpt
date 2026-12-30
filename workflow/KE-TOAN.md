# Workflow khóa sổ tháng

Dùng cùng skill [ke-toan](../ke-toan/SKILL.md).

```mermaid
flowchart TD
    A[1. Thu chứng từ] --> B[2. Ghi nhận]
    B --> C[3. Đối chiếu]
    C -- Lệch --> B
    C -- Khớp --> D[4. Bút toán cuối kỳ]
    D --> E[5. Lập báo cáo]
    E --> F{6. Kế toán trưởng duyệt}
    F -- Sửa --> B
    F -- Đồng ý --> G[7. Khóa kỳ và lưu]
```

| Bước | Việc chính | Đầu ra |
|---|---|---|
| 1 | Hóa đơn, sao kê, bảng lương, phiếu kho | Danh sách chứng từ thiếu |
| 2 | Định khoản, gắn chứng từ | Nhật ký |
| 3 | Ngân hàng, công nợ, kho | Bảng chênh lệch |
| 4 | Khấu hao, phân bổ, trích trước | Bút toán có giải thích |
| 5 | Bảng cân đối, kết quả kinh doanh, lưu chuyển tiền | Báo cáo nháp |
| 6 | So với tháng trước, giải thích biến động lớn | Đồng ý bằng văn bản |
| 7 | Khóa kỳ | Hồ sơ lưu |

AI agent được soạn và đối chiếu. Không tự chuyển tiền, nộp tờ khai hoặc khóa kỳ khi chưa được duyệt.
