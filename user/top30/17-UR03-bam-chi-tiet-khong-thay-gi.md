# 17. Bấm "Chi tiết" đơn hàng mà không thấy gì thay đổi

- **Finding ID:** `202416182-UR03-B03-17` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** danh sách từ 17 đơn trở lên (có sẵn sau khi chạy script)
- **Màn hình:** 1366×768

**Lỗi:** khối chi tiết mở ra ở dưới đáy trang, ngoài màn hình.

## Cách tái hiện

1. **Đơn hàng**, đứng ở đầu trang.

   ![Trước khi bấm](anh/17/01-truoc-khi-bam.png)

2. Bấm **Chi tiết** ở dòng đầu. Màn hình giữ nguyên.

   ![Sau khi bấm](anh/17/02-sau-khi-bam.png)

3. Cuộn xuống hết danh sách mới thấy chi tiết. Ảnh toàn trang:

   ![Toàn trang](anh/17/03-toan-trang.png)

## Đúng ra phải thế nào

Trang cuộn tới khối chi tiết, hoặc chi tiết mở ngay cạnh danh sách.

## Căn cứ

- `UC-13` bước 2: mở chi tiết đơn thì hệ thống hiển thị tiến độ và lịch sử.
- Khối chi tiết đặt sau bảng: [OrdersPage.tsx L1048–1067](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L1048-L1067).

## Ảnh hưởng

Tưởng nút hỏng; lần nào cũng phải tự cuộn qua hết danh sách.

## Lưu ý khi trình bày

Số trong sổ (trang dài từ 1531 lên 2114 px) đo trên dữ liệu cũ. Bản demo này là 1762 lên 2301 px. Vị trí cuộn vẫn là 0 ở cả hai.
