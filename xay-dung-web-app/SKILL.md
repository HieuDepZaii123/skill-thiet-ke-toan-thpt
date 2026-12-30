---
name: xay-dung-web-app
description: Lập phạm vi, thiết kế, viết mã, kiểm thử và phát hành website hoặc ứng dụng. Dùng khi làm sản phẩm mới, thêm tính năng hoặc rà soát một web/app đang chạy.
---

# Xây dựng web và app

Làm **một lát mỏng chạy được từ đầu đến cuối** trước, rồi mới mở rộng.

## 1. Chốt phạm vi
- Ai dùng, để làm được việc gì.
- Ba chức năng cần nhất; ghi rõ những gì **chưa làm**.
- Đo thành công bằng gì.

## 2. Chọn nền tảng
| Nhu cầu | Bắt đầu với |
|---|---|
| Giới thiệu, bài viết | Website tĩnh |
| Công cụ dùng trên trình duyệt | Web app |
| Cần cài lên màn hình, dùng khi mất mạng | PWA (web cài được như ứng dụng) |
| Cần cảm biến, thông báo sâu, cửa hàng ứng dụng | App di động |

Ưu tiên công nghệ đội đã biết và dự án đang dùng.

## 3. Thiết kế
- Vẽ luồng của người dùng trước, màn hình sau.
- Mỗi màn hình đủ bốn trạng thái: đang tải, trống, lỗi, thành công.
- Thiết kế cho điện thoại trước; dùng được bằng bàn phím.
- Mô tả dữ liệu: có gì, ai đọc, ai sửa.

## 4. Viết mã
- Đọc quy ước của dự án, dùng lại thành phần đã có.
- Mỗi thay đổi nhỏ, một nhánh, một pull request.
- Lỗi phải báo cho người dùng cách làm tiếp.

## 5. Bảo mật
- [ ] Kiểm tra quyền **ở máy chủ**, không chỉ ẩn nút.
- [ ] Kiểm tra mọi dữ liệu đầu vào.
- [ ] Khóa bí mật không nằm trong mã hoặc phía trình duyệt.
- [ ] Chỉ thu dữ liệu cần dùng.

## 6. Kiểm thử trước khi phát hành
- [ ] Luồng chính và trường hợp lỗi có kiểm thử.
- [ ] Lint, kiểm thử, build đều đạt.
- [ ] Đã bấm thử trên bản chạy thật, cả điện thoại.
- [ ] Biết cách quay về bản trước.
