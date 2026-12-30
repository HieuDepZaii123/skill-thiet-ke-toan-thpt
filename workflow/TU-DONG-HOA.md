# Workflow tự động hóa doanh nghiệp

Dùng cùng skill [tu-dong-hoa-doanh-nghiep](../tu-dong-hoa-doanh-nghiep/SKILL.md).

## Sơ đồ

```mermaid
flowchart TD
    A[1. Khảo sát] --> B[2. Chấm điểm và chọn]
    B --> C[3. Thiết kế]
    C --> D{4. Chủ quy trình duyệt}
    D -- Cần sửa --> C
    D -- Đồng ý --> E[5. Xây và thử dữ liệu giả]
    E --> F[6. Chạy song song]
    F -- Lệch --> E
    F -- Khớp --> G{7. Duyệt bật thật}
    G -- Đồng ý --> H[8. Vận hành và đo]
    G -- Chưa --> E
    H -- Lỗi --> I[Tắt, làm tay, sửa]
    I --> E
```

## Các bước

| Bước | Đầu ra | Chỉ đi tiếp khi |
|---|---|---|
| 1. Khảo sát | Phiếu quy trình | Người đang làm xác nhận đúng |
| 2. Chọn | Bảng điểm, lợi ích ước tính | Lợi ích dương |
| 3. Thiết kế | Sơ đồ, quy tắc, ngoại lệ | Mọi ngoại lệ có người nhận |
| 4. Duyệt thiết kế | Đồng ý bằng văn bản | Có đồng ý rõ ràng |
| 5. Xây và thử | Kết quả thử | Đạt cả trường hợp lỗi và trùng |
| 6. Chạy song song | Bảng đối chiếu | Khớp theo ngưỡng đã thống nhất trước |
| 7. Duyệt bật thật | Đồng ý, cách tắt | Danh sách kiểm tra đạt hết |
| 8. Vận hành | Báo cáo tháng | So được với số đo ban đầu |

## Ví dụ: xử lý hóa đơn đầu vào

1. **Kích hoạt:** email có tệp hóa đơn đến hộp thư kế toán.
2. Đọc số hóa đơn, nhà cung cấp, ngày, số tiền.
3. Trùng số và nhà cung cấp thì gắn cờ, không tạo mới.
4. Đối chiếu đơn đặt hàng; lệch thì chuyển kế toán.
5. Khớp thì tạo **bản nháp** thanh toán.
6. Người có thẩm quyền duyệt chi.

## Câu lệnh mẫu cho AI agent

> Đọc skill `tu-dong-hoa-doanh-nghiep` và `workflow/TU-DONG-HOA.md`. Khảo sát quy trình xử lý đơn hàng của tôi: hỏi những gì còn thiếu, điền phiếu, chấm điểm. Dừng ở bước 4 để tôi duyệt.
