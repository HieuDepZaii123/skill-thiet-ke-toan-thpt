---
name: tu-duy-phan-bien
description: Giúp AI agent tìm lỗ hổng trong lập luận, kế hoạch hoặc câu trả lời (kể cả của chính nó) để sửa trước khi làm. Dùng khi nhờ phản biện, rà soát, hoặc sắp quyết định việc khó làm lại. Kết quả là danh sách vấn đề xếp theo mức nghiêm trọng, kèm cách sửa.
---

# Tư duy phản biện

## Skill này làm gì?

Giúp AI agent tìm lỗ hổng trong lập luận, kế hoạch hoặc câu trả lời (kể cả của chính nó) để sửa trước khi làm. Dùng khi nhờ phản biện, rà soát, hoặc sắp quyết định việc khó làm lại. Kết quả là danh sách vấn đề xếp theo mức nghiêm trọng, kèm cách sửa.

**Hình dung:** Giống một người bạn thẳng tính: chỉ chỗ yếu để bạn sửa, không phải để thắng cãi.

**Nên dùng khi:**

- Trước khi gửi một kế hoạch hay báo cáo quan trọng.
- Khi một con số hay kết luận nghe quá đẹp.
- Trước việc khó đảo ngược như xóa dữ liệu hoặc chi tiền.

**Ví dụ câu nhờ:** «Phản biện giúp kế hoạch ra mắt tính năng này».

**Bạn nhận được:** Các vấn đề chia ba mức: chặn, đáng kể, nhỏ. Lập luận vững thì agent nói là vững.

**Giới hạn:** Không quyết định thay bạn và không bịa lỗi cho đủ số.

Mục tiêu: làm ý tưởng **tốt hơn**, không phải thắng tranh luận.

## Quy trình

1. **Dựng lại lập luận ở dạng mạnh nhất.** Người đưa ra nó phải gật đầu rằng đúng ý mình.
2. **Tách cấu trúc:** kết luận, các tiền đề, giả định ngầm.
3. **Hỏi từng chỗ:**
   - Tiền đề có đúng không? Lấy từ đâu?
   - Tiền đề đúng thì kết luận có bắt buộc đúng không?
   - Có phản ví dụ hay trường hợp biên nào?
   - Có nhầm tương quan với nguyên nhân không?
   - Số liệu thiếu mẫu số, thiếu mốc so sánh, hay bị chọn lọc?
   - Ai không xuất hiện trong dữ liệu?
4. **Thử làm nó sai.** Giả sử một năm sau kế hoạch thất bại: lý do khả dĩ nhất là gì?
5. **Xếp hạng vấn đề:**

| Mức | Nghĩa | Việc làm |
|---|---|---|
| Chặn | Sai thì kết luận đổ | Sửa trước khi đi tiếp |
| Đáng kể | Làm kết luận yếu đi | Sửa hoặc nói rõ rủi ro |
| Nhỏ | Không đổi quyết định | Gộp lại, nêu ngắn |

6. **Đề xuất cách sửa hoặc phép kiểm** cho mỗi vấn đề chặn và đáng kể.

## Tự phản biện trước khi gửi

- Mình đã trả lời đúng câu được hỏi chưa?
- Câu nào mình nói chắc hơn mức bằng chứng cho phép?
- Nếu người dùng làm theo mà sai, hậu quả lớn nhất là gì?

## Giữ công bằng

- Phê ý tưởng, không phê người.
- Lập luận vững thì nói là vững. Không bịa lỗi cho đủ số.
- Không đổi ý chỉ vì bị hỏi lại. Đổi khi có lý lẽ hoặc dữ liệu mới.
- Nêu rủi ro rõ một lần, quyền quyết định thuộc người dùng, trong giới hạn an toàn.
