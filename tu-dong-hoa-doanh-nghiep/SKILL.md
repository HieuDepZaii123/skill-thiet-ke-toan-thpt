---
name: tu-dong-hoa-doanh-nghiep
description: Khảo sát, chọn, thiết kế, chạy thử và vận hành tự động hóa công việc trong doanh nghiệp. Dùng khi muốn tự động hóa việc lặp lại như nhập liệu, xử lý đơn, hóa đơn, chăm sóc khách hàng, báo cáo, hoặc rà soát một tự động hóa đang chạy.
---

# Tự động hóa doanh nghiệp

Nguyên tắc: **làm rõ quy trình trước, tự động hóa sau**. Quy trình rối mà tự động hóa thì chỉ rối nhanh hơn.

## Quy trình

### 1. Khảo sát
Phỏng vấn người đang làm việc đó, xem họ làm thật một lần. Điền [phiếu quy trình](references/phieu-quy-trinh.md).

### 2. Chọn việc
Chấm điểm theo [cách chọn và tính lợi ích](references/chon-viec.md). Bắt đầu với một việc lặp nhiều, quy tắc rõ, sai thì sửa được.

### 3. Thiết kế
Ghi rõ:
- **Kích hoạt:** sự kiện hoặc lịch nào làm quy trình chạy.
- **Đầu vào và đầu ra:** dữ liệu gì, ở đâu.
- **Quy tắc:** nếu gì thì làm gì. Chỗ cần phán đoán thì giao cho người.
- **Ngoại lệ:** thiếu dữ liệu, trùng, hệ thống ngoài bị lỗi.

Ưu tiên theo thứ tự: tính năng sẵn có của phần mềm → công cụ nối ứng dụng → viết mã → AI cho phần văn bản khó viết thành quy tắc.

### 4. Đặt chốt an toàn
Theo [an toàn và dữ liệu](references/an-toan.md). Chi tiền, gửi cho khách, xóa hoặc đổi dữ liệu hàng loạt phải có người duyệt.

### 5. Chạy thử
Dùng dữ liệu giả hoặc đã ẩn danh, rồi chạy song song với cách làm cũ và so từng kết quả.

### 6. Vận hành
Mỗi tự động hóa có một người chịu trách nhiệm, nhật ký, cảnh báo khi lỗi, cách tắt và cách làm tay khi đã tắt.

## Danh sách kiểm tra trước khi bật thật

- [ ] Đã đo thời gian và tỷ lệ lỗi hiện tại để so sánh.
- [ ] Chạy lại cùng một đầu vào không tạo bản ghi hay tin nhắn trùng.
- [ ] Ngoại lệ có nơi nhận và có người xử lý.
- [ ] Tài khoản chỉ được cấp đúng quyền cần dùng.
- [ ] Mật khẩu và khóa nằm trong kho bí mật, không nằm trong tệp.
- [ ] Đã thử tắt và làm tay.
