# 19. Màn Thông báo hiện JSON, UUID, giờ UTC và không dẫn tới đơn

- **Finding ID:** `202416182-UR03-B03-19` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** `th-19-tre` (hẹn giao đã qua)

**Lỗi:** biết có đơn quá hạn mà không biết đơn nào.

## Cách tái hiện

1. **Thông báo** → thẻ **Đơn quá hạn giao**: dòng đầu là `CRITICAL · OPEN · ORDER · <UUID>`, bên dưới là nguyên khối JSON, giờ ghi `+00:00`. Không có liên kết nào.

   ![Thẻ cảnh báo](anh/19/01-thong-bao.png)

2. Chép UUID → **Đơn hàng** → dán vào ô tìm kiếm → **Tìm kiếm**: ra 0 đơn.

   ![Tìm UUID ra 0 đơn](anh/19/02-tim-uuid-ra-0-don.png)

## Đúng ra phải thế nào

Thẻ ghi mã đơn, hạn giao theo giờ Việt Nam và có liên kết mở đơn.

## Căn cứ

- `UC-026-A` bước 2: hiện mã thực thể và bằng chứng.
- `NFR-09` ([DOC-03 L30](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/03-non-functional-requirements.md?plain=1#L30)): thời hạn hiển thị nhất quán. Màn này dùng giờ UTC, các màn khác dùng giờ Việt Nam.
- In thẳng dữ liệu ra: [NotificationsPage.tsx L146–154](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/control/NotificationsPage.tsx#L146-L154).

## Ảnh hưởng

Không tìm ra đơn từ cảnh báo; dễ đọc nhầm hạn giao lệch 7 giờ.
