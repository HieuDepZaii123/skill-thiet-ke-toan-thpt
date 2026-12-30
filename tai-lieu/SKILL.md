---
name: tai-lieu
description: Soạn và xuất tài liệu PDF, LaTeX (TeX), Word hoặc Google Docs có cấu trúc rõ. Dùng khi làm báo cáo, đề thi, giáo án, hợp đồng nháp, hướng dẫn hoặc chuyển đổi giữa các định dạng.
---

# Tài liệu PDF, TeX, Word, Docs

Viết **một bản nguồn**, rồi xuất ra định dạng người nhận cần.

## Chọn định dạng
| Nhu cầu | Dùng |
|---|---|
| Nhiều công thức, in ấn | TeX rồi xuất PDF |
| Người nhận cần sửa | Word |
| Nhiều người cùng sửa | Google Docs |
| Chỉ đọc, giữ nguyên bố cục | PDF |

## Cấu trúc
Tiêu đề → tóm tắt → nội dung theo mục → việc cần làm → nguồn và phụ lục.

- Dùng kiểu **Heading 1, 2, 3** trong Word và Docs, không tô đậm giả làm tiêu đề.
- Tài liệu dài có mục lục và số trang.
- Bảng có hàng tiêu đề; ảnh có mô tả thay thế.

## TeX
Dùng [mẫu tiếng Việt](templates/mau.tex), biên dịch bằng `lualatex mau.tex`.

## Kiểm tra
- [ ] Mở bản đã xuất và xem từng trang.
- [ ] Dấu tiếng Việt, công thức, bảng không vỡ hoặc tràn lề.
- [ ] Không còn chỗ trống mẫu, ghi chú nội bộ hay dữ liệu thừa.
