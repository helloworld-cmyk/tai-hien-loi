# 25. Cột "Tồn hiện tại" đang hiện tồn khả dụng

- **Finding ID:** `202416182-UR03-B03-25` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** `sp-keyboard-k2` tại `kho-hn-01`, đơn nháp `th-25-nhap`

**Lỗi:** tên cột nói tồn hiện tại, số lại là tồn khả dụng.

## Cách tái hiện

1. **Kho & tồn kho** → `kho-hn-01`: `sp-keyboard-k2` tồn thực tế 50, đang giữ 5, khả dụng 45.

   ![Màn tồn kho](anh/25/01-man-ton-kho.png)

2. **Đơn hàng** → **Chi tiết** `th-25-nhap` → **Kiểm tra khả năng đáp ứng**.

   ![Bấm kiểm tra](anh/25/02-bam-kiem-tra-dap-ung.png)

3. Cột **Tồn hiện tại** của `kho-hn-01` ghi 45.

   ![Bảng đáp ứng](anh/25/03-bang-dap-ung.png)

## Đúng ra phải thế nào

Đổi tên cột thành "Khả dụng", hoặc hiện đúng tồn thực tế.

## Căn cứ

- `UC-08` và `UC-15` phân biệt tồn thực tế với tồn khả dụng (thực tế trừ đang giữ).
- [OrdersPage.tsx L1407](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L1407) (tiêu đề), [L1434–1436](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L1434-L1436) (giá trị).

## Ảnh hưởng

Đối chiếu hai màn sẽ tưởng số tồn bị lệch. Phép tính đủ hay thiếu hàng không sai.

## Lưu ý khi trình bày

Số trong sổ (99, 7, 92 của `ur06-sp-a`) là dữ liệu cũ.
