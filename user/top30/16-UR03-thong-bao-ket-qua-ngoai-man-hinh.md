# 16. Thông báo kết quả thao tác nằm ngoài vùng đang xem

- **Finding ID:** `202416182-UR03-B03-16` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** đơn nháp `th-16-ngung`, vận đơn nháp của `th-23a-nhap`
- **Màn hình:** 1366×768

**Lỗi:** bấm nút xong màn hình đứng yên, dòng báo thành công hay lỗi nằm tít phía trên.

## Cách tái hiện A: màn Đơn hàng

1. **Đơn hàng** → **Chi tiết** đơn `th-16-ngung` → **Kiểm tra khả năng đáp ứng** → chọn `kho-hn-01`.

   ![Trước khi xác nhận](anh/16/01-truoc-khi-xac-nhan.png)

2. Bấm **Xác nhận và giữ hàng**. Màn hình không đổi gì.

   ![Sau khi bấm](anh/16/02-sau-khi-bam-khong-thay-gi.png)

3. Cuộn lên mới thấy "Có sản phẩm đã ngừng hoạt động."

   ![Cuộn lên thấy lỗi](anh/16/03-cuon-len-moi-thay-loi.png)

## Cách tái hiện B: màn Vận đơn

1. **Vận đơn và bàn giao** → chọn vận đơn nháp của `th-23a-nhap` → cuộn tới **Chỉnh sửa / Đổi chỗ vận đơn nháp** → sửa **Ghi chú mới**.

   ![Trước khi lưu](anh/16/04-van-don-truoc-khi-luu.png)

2. Bấm **Lưu thay đổi nháp**. Chỉ lịch sử ở dưới thêm một dòng.

   ![Sau khi lưu](anh/16/05-van-don-sau-khi-luu.png)

3. Dòng "Đã cập nhật vận đơn DEMO-…" nằm ở đầu trang.

   ![Thông báo ở trên cùng](anh/16/06-van-don-thong-bao-o-tren-cung.png)

## Đúng ra phải thế nào

Kết quả thao tác hiện ngay chỗ người dùng đang nhìn, hoặc trang tự cuộn tới.

## Căn cứ

- Người dùng phải thấy được kết quả sau khi thao tác. `UC-16` từ chối sản phẩm đã ngừng thì người dùng cần đọc được lý do.
- Dòng báo đặt ở đầu khu vực: [OrdersPage.tsx L1054–1064](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L1054-L1064), [CarrierHandoverPanel.tsx L353–362](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/transport/CarrierHandoverPanel.tsx#L353-L362).

## Ảnh hưởng

Tưởng nút không chạy rồi bấm lại; không biết thao tác đã lưu hay bị từ chối.

## Lưu ý khi trình bày

Số pixel tùy dữ liệu. Sổ ghi 361 px và 1166 px; trên bản demo này đo được 317 px và 1208 px phía trên mép màn hình.
