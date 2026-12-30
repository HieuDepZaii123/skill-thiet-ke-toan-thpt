# Giao diện: phong cách "giấy và mực"

## Màu gọi theo vai trò

Đặt tên biến theo nhiệm vụ (nền, chữ, nhấn) để đổi chế độ ngày/đêm mà không sửa từng trang.

| Vai trò | Biến | Ngày | Đêm |
|---|---|---|---|
| Nền trang | `--bg` | `#e7e0d2` | `#1c1612` |
| Mặt giấy, thẻ | `--sheet` | `#f7f3ea` | `#2a211b` |
| Chữ chính | `--ink` | `#1c1915` | `#f6ead7` |
| Chữ phụ | `--muted` | `#5f584e` | `#b7a48e` |
| Viền trang trí | `--line` | `#ddd2c0` | `#3d332b` |
| Viền ô nhập | `--control-line` | `#857a69` | `#857360` |
| Màu nhấn | `--accent` | `#0e6b5e` | `#e0b56a` |
| Chữ trên nền nhấn | `--on-accent` | `#ffffff` | `#1c140c` |
| Sai, cảnh báo | `--clay` | `#8d3d32` | `#f0a090` |
| Đúng | `--ok` | `#1c6b45` | `#d7c48a` |

### Độ tương phản đã tính (chuẩn WCAG về khả năng đọc)

| Cặp | Ngày | Đêm |
|---|---|---|
| Chữ chính trên thẻ | 15,81:1 | 13,27:1 |
| Chữ phụ trên nền | 5,34:1 | 7,43:1 |
| Màu nhấn trên thẻ | 5,78:1 | 8,25:1 |
| Chữ trên nền nhấn | 6,40:1 | 9,51:1 |
| Viền ô nhập trên thẻ | 3,80:1 | 3,47:1 |
| Viền trang trí trên thẻ | 1,35:1 | 1,28:1 |

Chữ thường cần từ 4,5:1; viền để nhận ra ô nhập cần từ 3:1. Vì vậy **không dùng viền trang trí cho ô nhập**.

## Chữ và khoảng cách

- Phông `Be Vietnam Pro` (dự phòng `Noto Sans`, `Segoe UI`), cỡ gốc 17px, giãn dòng 1,65.
- Khoảng cách theo bậc: 8, 16, 24, 32, 48px.
- Bo góc: thẻ 18px, nút và ô 12px.

## Tương tác

- Vùng chạm tối thiểu 44px; 48px trên màn cảm ứng.
- Viền tiêu điểm 3px, cách phần tử 2px.
- Chuyển động ngắn (0,15–0,22 giây), tắt khi người dùng chọn giảm chuyển động.
- Bảng rộng nằm trong khung cuộn có tên và nhận tiêu điểm bàn phím.
