# Workflow ra quyết định tài chính

Cho các việc như mua thiết bị, mở rộng, vay vốn, thuê hay mua. Đây là khung phân tích, không phải lời khuyên đầu tư.

```mermaid
flowchart TD
    A[1. Nêu quyết định] --> B[2. Liệt kê phương án, gồm không làm gì]
    B --> C[3. Ước tính dòng tiền]
    C --> D[4. Tính chỉ số]
    D --> E[5. Thử kịch bản xấu]
    E --> F{Chịu được mức xấu nhất?}
    F -- Không --> B
    F -- Có --> G[6. Người có quyền quyết định]
    G --> H[7. So thực tế với dự tính]
```

## Các chỉ số

- **Giá trị hiện tại ròng (NPV):** `NPV = −vốn ban đầu + Σ dòng tiền năm t ÷ (1 + r)^t`, với `r` là tỷ suất bạn yêu cầu.
- **Thời gian hoàn vốn:** bao lâu thu lại vốn. Bỏ qua giá trị thời gian của tiền và dòng tiền sau hoàn vốn.
- **Khả năng thanh khoản:** tháng nào thiếu tiền mặt nhất.

## Ví dụ (số giả định)

Đầu tư 100 triệu, thu ròng cuối mỗi năm trong 3 năm, `r = 10%`.

| Kịch bản | Thu mỗi năm | Hoàn vốn | NPV |
|---|---|---|---|
| Cơ sở | 45 triệu | khoảng 2,2 năm | khoảng +11,9 triệu |
| Xấu | 40 triệu | 2,5 năm | khoảng −0,5 triệu |

Hoàn vốn trong 2,5 năm nghe ổn, nhưng NPV âm cho thấy chưa đạt tỷ suất yêu cầu.

## Phiếu quyết định

```yaml
quyet_dinh: ""
phuong_an: []
gia_dinh: []          # ghi nguồn từng con số
r: 0
kich_ban_xau: ""
mat_toi_da: 0
co_the_dao_nguoc: ""  # có hoặc không
nguoi_quyet_dinh: ""
ngay_xem_lai: ""
```

## Quy tắc cho AI agent

- Không bịa dự báo; thiếu số thì hỏi.
- Nêu giả định nào làm đổi kết luận.
- Không tự chuyển tiền, vay hoặc mua bán.
- Khoản lớn, khó đảo ngược hoặc liên quan thuế, pháp lý: hỏi chuyên gia.
