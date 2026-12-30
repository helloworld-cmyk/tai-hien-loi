# 21. Điều phối viên không xem được danh sách nhiệm vụ kho

- **Finding ID:** `202416182-UR03-B03-21` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`

**Lỗi:** muốn biết nhiệm vụ nào đang chờ hay đang vướng thì phải chọn lần lượt từng đơn.

## Cách tái hiện

1. **Phân bổ & xử lý kho**: chỉ có ô chọn **Đơn hàng**.

   ![Chỉ có ô chọn đơn](anh/21/01-chi-co-o-chon-don.png)

2. Mở ô đó: chỉ có mã đơn, không kèm trạng thái.

   ![Danh sách mã đơn](anh/21/02-mo-rong-o-chon-don.png)

3. Cuối trang chỉ hiện lô của đúng đơn đang chọn.

   ![Lô của một đơn](anh/21/03-cuoi-trang-chi-lo-cua-mot-don.png)

## Đúng ra phải thế nào

Có danh sách nhiệm vụ của mọi đơn kèm trạng thái.

## Căn cứ

- `UC-18` bước 1 ([DOC-02 L566](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L566)): "`COORDINATOR` tra cứu danh sách và tiến độ các nhiệm vụ kho."
- [FulfillmentPage.tsx L112–135](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/fulfillment/FulfillmentPage.tsx#L112-L135), [L496–501](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/fulfillment/FulfillmentPage.tsx#L496-L501).

## Ảnh hưởng

Không nắm được tình hình kho trên một màn.
