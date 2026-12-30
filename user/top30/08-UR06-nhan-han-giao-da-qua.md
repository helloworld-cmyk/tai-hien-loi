# 08. Nhận hạn giao đã qua, giữ hàng rồi không lập được vận đơn

- **Finding ID:** `202416182-UR06-KHAC-08` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** tạo mới trong lúc demo

**Lỗi:** ứng dụng cho tạo và xác nhận đơn hẹn giao trong quá khứ, giữ hàng, rồi chặn mọi hạn bàn giao.

## Cách tái hiện

1. **Đơn hàng** → **+ Tạo đơn thủ công**. Đặt mã chưa dùng (ví dụ `th-08-qua-khu`), điền người nhận, địa chỉ, điện thoại.
2. **Hẹn giao (giờ Việt Nam)**: chọn một ngày đã qua. Thêm sản phẩm `th-sp-chung`, số lượng 1 → **Lưu đơn nháp (DRAFT)**. Lưu được, không cảnh báo.

   ![Tạo đơn hẹn giao đã qua](anh/08/01-tao-don-hen-giao-qua-khu.png)

3. **Chi tiết** đơn vừa tạo → **Kiểm tra khả năng đáp ứng** → chọn `kho-hn-01` → **Xác nhận và giữ hàng**.

   ![Đủ hàng, có nút xác nhận](anh/08/02-du-hang-co-nut-xac-nhan.png)

4. Đơn chuyển "Đã xác nhận", hàng đã bị giữ.

   ![Xác nhận thành công](anh/08/03-xac-nhan-thanh-cong.png)

5. **Vận đơn và bàn giao** → chọn lô của đơn, chọn đối tác, hạn bàn giao là ngày mai → **Tạo vận đơn nháp**. Báo "Hạn bàn giao phải trước hạn giao đủ của đơn hàng."

   ![Hạn tương lai bị từ chối](anh/08/04-han-tuong-lai-bi-tu-choi.png)

6. Đổi hạn bàn giao sang hôm qua → bấm lại. Báo "Hạn bàn giao phải ở tương lai."

   ![Hạn quá khứ cũng bị từ chối](anh/08/05-han-qua-khu-cung-bi-tu-choi.png)

## Đúng ra phải thế nào

Từ chối hạn giao đã qua ngay khi tạo, sửa và xác nhận đơn.

## Căn cứ

- `AC-20.1`: lô phân bổ hợp lệ, chưa hủy, chưa bàn giao thì lập được vận đơn. `UC-11` chỉ ghi hạn giao "nếu có", không nói gì về ngày đã qua.
- Mã nguồn chỉ kiểm định dạng ngày ([orders.validation.ts L326–333](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.validation.ts#L326-L333)), còn hai điều kiện chặn nằm ở lúc lập vận đơn ([carrier-shipment.service.ts L190–214](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.service.ts#L190-L214)).

## Ảnh hưởng

Tồn bị giữ cho một đơn không giao được. Hạn giao khóa sau khi xác nhận, chỉ còn cách hủy rồi tạo đơn mới.
