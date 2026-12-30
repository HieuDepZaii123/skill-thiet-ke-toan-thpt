# Workflow xây dựng web/app

Dùng cùng skill [xay-dung-web-app](../xay-dung-web-app/SKILL.md); phát hành theo [build và deploy](BUILD-DEPLOY.md).

```mermaid
flowchart TD
    A[1. Phạm vi] --> B[2. Luồng và màn hình nháp]
    B --> C{Duyệt}
    C -- Sửa --> B
    C -- Đồng ý --> D[3. Lát mỏng đầu tiên]
    D --> E[4. Thêm từng tính năng]
    E --> F{5. Kiểm thử}
    F -- Lỗi --> E
    F -- Đạt --> G[6. Bản xem trước]
    G --> H{Duyệt phát hành}
    H -- Sửa --> E
    H -- Đồng ý --> I[7. Phát hành, theo dõi]
```

## Phiếu phạm vi

```yaml
nguoi_dung: ""
viec_can_lam: ""
chuc_nang_dau_tien: []
chua_lam: []
du_lieu: []
do_thanh_cong: ""
```

## Câu lệnh mẫu cho AI agent

> Đọc skill `xay-dung-web-app` và workflow này. Hỏi những gì còn thiếu, điền phiếu phạm vi, phác luồng màn hình. Dừng để tôi duyệt trước khi viết mã.
