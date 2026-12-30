# 20. Chi tiết và lịch sử đơn hiện UUID và mã sự kiện

- **Finding ID:** `202416182-UR03-B03-20` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** `th-18-du`

**Lỗi:** không đọc được ai đã làm gì trên đơn.

## Cách tái hiện

1. **Đơn hàng** → **Chi tiết** `th-18-du`: **Cập nhật bởi** và **Xác nhận bởi** là UUID.

   ![Người thực hiện là UUID](anh/20/01-chi-tiet-uuid.png)

2. Bấm **Lịch sử thay đổi**: tên sự kiện là mã (`ORDER_CONFIRMED`, `ALLOCATION_RESERVED`…), người làm là UUID.

   ![Lịch sử toàn mã](anh/20/02-lich-su.png)

## Đúng ra phải thế nào

Hiện tên tài khoản và mô tả sự kiện bằng tiếng Việt.

## Căn cứ

- `UC-13` bước 2, `AC-13.1`: xem lịch sử đơn.
- `NFR-06` ([DOC-03 L27](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/03-non-functional-requirements.md?plain=1#L27)): lưu người thực hiện. Dữ liệu có, màn hình chỉ đưa ra ID.
- [OrdersPage.tsx L1190–1191](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L1190-L1191), [L1207](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L1207).

## Ảnh hưởng

Cần biết ai giữ hàng, bàn giao hay nhận hoàn thì màn hình không trả lời được.
