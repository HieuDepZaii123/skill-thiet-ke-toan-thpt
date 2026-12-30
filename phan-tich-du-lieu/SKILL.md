---
name: phan-tich-du-lieu
description: Làm sạch, khám phá, phân tích và trình bày dữ liệu để trả lời một câu hỏi cụ thể. Dùng khi phân tích doanh thu, chi phí, khách hàng, khảo sát, bảng tính hoặc dựng báo cáo, biểu đồ.
---

# Phân tích dữ liệu

Bắt đầu từ **quyết định cần đưa ra**, không bắt đầu từ biểu đồ.

## Quy trình
1. **Câu hỏi:** ai sẽ làm gì khác đi khi biết câu trả lời?
2. **Nguồn:** ghi nơi lấy, thời điểm, đơn vị và định nghĩa từng cột.
3. **Làm sạch:** giữ bản gốc; đếm dòng trước và sau; ghi lý do loại hoặc sửa.
4. **Khám phá:** phân bố, giá trị thiếu, trùng, ngoại lệ.
5. **Phân tích:** dùng cách đơn giản nhất trả lời được câu hỏi.
6. **Kiểm tra:** tổng có khớp nguồn độc lập không; cắt theo nhóm xem kết luận có đổi không.
7. **Trình bày:** kết luận trước, rồi bằng chứng, giới hạn và việc nên làm.

## Bẫy thường gặp
- **Trung bình bị kéo lệch:** 8, 9, 10, 11, 62 có trung bình 20 nhưng trung vị 10.
- **Tương quan không phải nhân quả.**
- **Phần trăm thiếu mẫu số:** luôn ghi số lượng đi kèm.
- **So hai kỳ không cùng độ dài hoặc mùa vụ.**

## Chọn biểu đồ
| Muốn thấy | Dùng |
|---|---|
| Thay đổi theo thời gian | Đường |
| So sánh nhóm | Cột |
| Phân bố | Biểu đồ tần suất |
| Quan hệ hai biến | Điểm |
