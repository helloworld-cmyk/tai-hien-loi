# 26. Đơn vị tính hiện "cai" thay vì "cái"

- **Finding ID:** `202416182-UR03-B03-26` · **Chọn bảo vệ:** Không
- **Tài khoản:** `warehouse01`, `coordinator01`

**Lỗi:** thẻ nhiệm vụ kho và chi tiết vận đơn in mã đơn vị thay vì tên.

## Cách tái hiện

1. `warehouse01` → **Nhiệm vụ kho**: số lượng ghi "2 cai", "5 cai".

   ![Nhiệm vụ kho](anh/26/01-nhiem-vu-kho.png)

2. `coordinator01` → **Vận đơn và bàn giao** → chọn một vận đơn: ghi "(cai)".

   ![Chi tiết vận đơn](anh/26/02-chi-tiet-van-don.png)

3. So sánh: màn **Sản phẩm** và **Đơn hàng** ghi "cái".

## Đúng ra phải thế nào

Hiện "cái" như các màn khác.

## Căn cứ

- Cùng một đơn vị phải hiện giống nhau giữa các màn.
- [FulfillmentPage.tsx L56](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/fulfillment/FulfillmentPage.tsx#L56), [CarrierHandoverPanel.tsx L664](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/transport/CarrierHandoverPanel.tsx#L664).

## Ảnh hưởng

Chữ thiếu dấu, trông như dữ liệu nhập sai.
