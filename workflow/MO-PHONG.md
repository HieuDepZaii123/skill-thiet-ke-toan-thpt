# Workflow tạo mô phỏng từ nội dung có sẵn của Bàn Toán

Biến một bài học đã có thành hình kéo được: đổi số, thấy kết quả đổi theo. Mẫu mã: [templates/mo-phong.tsx](templates/mo-phong.tsx).

```mermaid
flowchart TD
    A[1. Chọn bài đã có] --> B{2. Đã có mô phỏng?}
    B -- Có --> C[Dùng lại hoặc liên kết thêm bài]
    B -- Chưa --> D[3. Viết kịch bản]
    D --> E[4. Viết mã]
    E --> F[5. Đăng ký]
    F --> G{6. Kiểm thử và xem thật}
    G -- Lỗi --> E
    G -- Đạt --> H[7. Duyệt và phát hành]
```

## 1–2. Chọn bài và tránh trùng

Nội dung nằm ở `src/content/grades/` (bài theo lớp) và `src/content/knowledge/` (chuyên đề). Mô phỏng đã có được liệt kê trong `src/simulations/catalog.ts`. Nếu một mô phỏng cũ dạy được bài này, chỉ cần thêm liên kết vào `linkedLessons`.

Chọn bài có đại lượng thay đổi được và quan hệ nhìn thấy được.

## 3. Kịch bản (viết trước khi viết mã)

```yaml
bai: ""            # lớp/mã bài
cau_hoi: ""        # một điều để tò mò
dai_luong: []      # tên, mặc định, nhỏ nhất, lớn nhất, bước
hinh: ""           # vẽ gì, gì đổi khi kéo
muc_tieu: ""       # thử thách kiểm tra được bằng máy
goi_y: ""
so_do: []          # ít nhất hai con số hiển thị
bien: []           # 0, âm, chia cho 0, vô nghiệm
```

## 4. Viết mã

Dùng `experiment({...})` từ `model.ts` và các nét vẽ trong `Marks.tsx`.

- Trạng thái ban đầu **chưa** đạt mục tiêu.
- Có câu mô tả hình cho trình đọc màn hình.
- Điểm kéo được luôn có thanh trượt tương ứng cho bàn phím.
- Không để hiện `NaN`, `Infinity` hoặc hình tràn khung.
- Ghi `≈` khi số đã làm tròn.
- Đủ chữ tiếng Việt và tiếng Anh. Tiếng Pháp, Nhật cần kiểm tra riêng.

## 5. Đăng ký

| Tệp | Thêm gì |
|---|---|
| Một tệp nhóm trong `src/simulations/`, ví dụ `algebra.tsx` | Định nghĩa mô phỏng |
| `catalog.ts` | Mã, tên Việt và Anh, bài học đích |
| `experiments.test.tsx` | Bộ giá trị đạt mục tiêu trong `solutions` |

## 6. Kiểm tra

```bash
npx vitest run src/simulations
npm run lint
npm run build
```

Sau đó mở bài học với `?tab=mo-phong`: kéo bằng chuột, bằng bàn phím, thử điện thoại và chế độ giảm chuyển động. Tự tính lại vài giá trị bằng tay.

## 7. Phát hành

Theo [workflow build và deploy](BUILD-DEPLOY.md).

## Câu lệnh mẫu cho AI agent

> Đọc `workflow/MO-PHONG.md`. Chọn một bài lớp 10 chưa có mô phỏng, viết kịch bản và dừng để tôi duyệt trước khi viết mã.
