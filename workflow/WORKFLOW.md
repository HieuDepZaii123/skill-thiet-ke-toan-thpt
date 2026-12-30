# Workflow cho AI agent: soạn một bài Toán THPT

Quy trình để một trợ lý AI đi từ yêu cầu đến bài học đã được kiểm tra. Dùng cùng skill [thiet-ke-toan-thpt](../thiet-ke-toan-thpt/SKILL.md).

## Sơ đồ

```mermaid
flowchart TD
    A[1. Nhận yêu cầu] --> B[2. Lập dàn bài]
    B --> C[3. Viết bài]
    C --> D[4. Kiểm toán độc lập]
    D -- Sai --> C
    D -- Đúng --> E[5. Rà trình bày]
    E -- Chưa đạt --> C
    E -- Đạt --> F[6. Người duyệt]
    F -- Cần sửa --> C
    F -- Đồng ý --> G[7. Phát hành và kiểm tra lại]
```

## Các bước

| Bước | Agent làm | Đầu ra | Chỉ đi tiếp khi |
|---|---|---|---|
| 1. Nhận yêu cầu | Xác định lớp, chủ đề, mục tiêu | Phiếu yêu cầu | Mục tiêu gói được trong một câu |
| 2. Lập dàn bài | Theo [mẫu bài](../thiet-ke-toan-thpt/references/bai-hoc.md) | Dàn ý, danh sách bài tập | Đủ năm phần của khung |
| 3. Viết bài | Viết lời giải từng bước | Tệp `.md` | Mọi ký hiệu đã được định nghĩa |
| 4. Kiểm toán | Giải lại **từ đề gốc**, không nhìn đáp án | Bảng đối chiếu đáp số | Mọi đáp số khớp |
| 5. Rà trình bày | Chạy [danh sách kiểm tra](../thiet-ke-toan-thpt/SKILL.md) | Danh sách lỗi đã sửa | Không còn mục trượt |
| 6. Người duyệt | Gửi bản nháp, nêu chỗ chưa chắc | Đồng ý hoặc góp ý | Có đồng ý rõ ràng |
| 7. Phát hành | Đăng bài, mở lại trang thật | Đường dẫn và kết quả kiểm tra | Trang hiển thị đúng |

## Phiếu yêu cầu

```yaml
lop: 12            # 10, 11 hoặc 12
chu_de: ""
muc_tieu: ""       # học sinh làm được gì sau bài
dang: bai-hoc      # bai-hoc | bai-tap | de-thi
so_cau: 5
```

## Quy tắc cho agent

- Thiếu dữ kiện thì nêu giả định ngay đầu bài.
- Không coi kết quả phần mềm là chứng minh.
- Không bịa nguồn, số liệu hoặc "đề thi chính thức".
- Sửa tối đa ba vòng ở bước 4 hoặc 5; vẫn chưa đạt thì dừng và báo người duyệt.
- Không phát hành khi chưa được đồng ý.
- Báo cáo cuối ghi rõ: đã làm, đã kiểm, chưa kiểm.

## Câu lệnh mẫu

> Đọc `workflow/WORKFLOW.md` và skill `thiet-ke-toan-thpt`. Soạn bài lớp 10 về định lý côsin, mục tiêu: tìm cạnh còn lại khi biết hai cạnh và một góc. Dừng ở bước 6 để tôi duyệt.
