# Workflow build và deploy website

Áp dụng cho website dùng Node.js và npm, phát hành trên Vercel. Tệp tự động hóa: [templates/build-deploy.yml](templates/build-deploy.yml).

## Sơ đồ

```mermaid
flowchart LR
    A[Nhánh mới] --> B[Pull request]
    B --> C{Lint, test, build}
    C -- Lỗi --> A
    C -- Đạt --> D[Duyệt và gộp vào main]
    D --> E[Kiểm tra lại]
    E --> F[Deploy production]
    F --> G[Mở trang thật để xác nhận]
```

## Thiết lập một lần

1. Chép `templates/build-deploy.yml` vào `.github/workflows/build-deploy.yml`.
2. Vào **Settings → Secrets and variables → Actions**, thêm:

| Tên | Lấy ở đâu |
|---|---|
| `VERCEL_TOKEN` | Vercel, phần Account Settings → Tokens |
| `VERCEL_ORG_ID` | Tệp `.vercel/project.json` sau khi chạy `vercel link` |
| `VERCEL_PROJECT_ID` | Cùng tệp trên |

3. **Chọn một đường deploy duy nhất.** Nếu Vercel đang tự deploy từ GitHub thì tắt tính năng đó, hoặc bỏ job `deploy` trong mẫu. Giữ cả hai sẽ phát hành hai lần.
4. Đặt nhánh `main` chỉ nhận pull request đã qua kiểm tra.

Không ghi token vào mã nguồn hay tài liệu.

## Mỗi lần phát hành

```bash
git switch -c feat/ten-thay-doi
npm ci && npm run build
git add <các tệp đã sửa> && git commit -m "Mô tả thay đổi"
git push -u origin feat/ten-thay-doi
```

Sau đó mở pull request, chờ kiểm tra đạt, gộp vào `main`.

## Xác nhận sau deploy

- [ ] Trang chủ và một trang vừa sửa mở được.
- [ ] Tải lại trực tiếp một đường dẫn con không bị lỗi 404.
- [ ] Giao diện điện thoại không vỡ.
- [ ] Không có lỗi mới trong console của trình duyệt.

## Khi có lỗi

Trên Vercel, chọn bản deploy ổn định trước đó và **Rollback**, rồi sửa bằng một pull request mới.

## Quy tắc cho AI agent

- Chỉ gộp vào `main` khi người phụ trách đã đồng ý.
- Kiểm tra lỗi thì đọc log và sửa nguyên nhân, không tắt kiểm tra.
- Báo cáo ghi rõ đã phát hành gì và chưa kiểm gì.
