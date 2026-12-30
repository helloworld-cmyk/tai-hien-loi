# 14. Đơn nháp có sản phẩm đã ngừng vẫn báo "Đủ hàng"

- **Finding ID:** `202416182-UR06-KHAC-14` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** đơn nháp `th-16-ngung` (sản phẩm `th-sp-ngung` đã bị vô hiệu hóa)

**Lỗi:** kiểm tra đáp ứng báo đủ hàng và mời xác nhận, bấm xác nhận thì bị từ chối.

## Cách tái hiện

1. **Sản phẩm**: `th-sp-ngung` đang "Ngừng kinh doanh".

   ![Sản phẩm đã ngừng](anh/14/01-san-pham-da-ngung.png)

2. **Đơn hàng** → tìm `th-16-ngung` → **Chi tiết** → **Kiểm tra khả năng đáp ứng**. `kho-hn-01` ghi "Đủ hàng (ENOUGH)", có nút **Xác nhận và giữ hàng**.

   ![Bảng ghi đủ hàng](anh/14/04-bang-van-ghi-du-hang.png)

3. Chọn `kho-hn-01`, bấm **Xác nhận và giữ hàng**.

   ![Được mời xác nhận](anh/14/02-bao-du-hang-va-moi-xac-nhan.png)

4. Cuộn lên: "Có sản phẩm đã ngừng hoạt động." Đơn vẫn là nháp.

   ![Bị từ chối](anh/14/03-bam-xac-nhan-thi-bi-tu-choi.png)

## Đúng ra phải thế nào

Bảng đáp ứng chỉ ra sản phẩm đã ngừng và không mời xác nhận.

## Căn cứ

- `BR-06` (`UC-15` dẫn chiếu): không phân bổ mới cho đối tượng `inactive`.
- Đánh giá chỉ xét kho đang hoạt động: [orders.service.ts L1025](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts#L1025), [L1105](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts#L1105).

## Ảnh hưởng

Được mời xác nhận rồi bị từ chối, thông báo không nói sản phẩm nào.
