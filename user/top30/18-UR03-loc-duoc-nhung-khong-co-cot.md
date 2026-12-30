# 18. Lọc theo kết quả và hạn giao, nhưng bảng không có hai cột này

- **Finding ID:** `202416182-UR03-B03-18` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** `th-18-du` (khách đã nhận đủ)

**Lỗi:** lọc "Đã giao đủ" ra đơn, nhưng bảng vẫn ghi "Đã xác nhận" và không có cột nào nói đã giao đủ.

## Cách tái hiện

1. **Đơn hàng** → ô **Tất cả kết quả** chọn **Đã giao đủ** → **Tìm kiếm**.

   ![Chọn Đã giao đủ](anh/18/01-chon-da-giao-du.png)

2. Ra `th-18-du`, cột **Trạng thái** ghi "Đã xác nhận (CONFIRMED)". Không có cột kết quả thực hiện hay hạn giao.

   ![Kết quả lọc](anh/18/02-ket-qua.png)

## Đúng ra phải thế nào

Bảng có cột kết quả thực hiện và hạn giao.

## Căn cứ

- `UC-13`, `AC-13.1` ([DOC-02 L430](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L430)): theo dõi danh sách, lọc theo kết quả thực hiện và hạn giao.
- Có bộ lọc ([OrdersPage.tsx L878–897](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L878-L897)) mà bảng không có cột ([L938–962](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L938-L962)).

## Ảnh hưởng

Nhìn bảng không biết đơn nào giao đủ hay quá hạn, phải mở từng đơn.

## Lưu ý khi trình bày

Sổ ghi đơn `ur05-20261226-03` của lần chạy cũ; bản demo này dùng `th-18-du`.
