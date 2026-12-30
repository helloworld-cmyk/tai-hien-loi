# 22. Nhân viên kho không lọc hay sắp được nhiệm vụ theo trạng thái

- **Finding ID:** `202416182-UR03-B03-22` · **Chọn bảo vệ:** Không
- **Tài khoản:** `warehouse01`
- **Dữ liệu:** `th-22-mo` (tạo đầu tiên, còn mở)

**Lỗi:** việc còn phải làm nằm lẫn và bị đẩy xuống dưới việc đã xong.

## Cách tái hiện

1. **Nhiệm vụ kho**: không có ô lọc hay sắp xếp.

   ![Danh sách nhiệm vụ](anh/22/01-danh-sach-nhiem-vu.png)

2. Cuộn xuống cuối: `th-22-mo` vẫn "Sẵn sàng bàn giao" nhưng nằm dưới ba nhiệm vụ đã bàn giao.

   ![Toàn trang](anh/22/02-toan-trang.png)

## Đúng ra phải thế nào

Lọc được theo trạng thái, hoặc việc còn mở xếp lên trên.

## Căn cứ

- `UC-19` bước 1: nhân viên xem danh sách nhiệm vụ của kho và mở nhiệm vụ được giao.
- Danh sách sắp theo ngày tạo ([fulfillment.service.ts L144](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/fulfillment/fulfillment.service.ts#L144)), màn hình không lọc ([FulfillmentPage.tsx L496–501](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/fulfillment/FulfillmentPage.tsx#L496-L501)).

## Ảnh hưởng

Càng nhiều đơn, việc còn mở càng khó thấy.

## Lưu ý khi trình bày

Sổ ghi 7 nhiệm vụ với 6 cái đã bàn giao đứng trên (dữ liệu cũ, đơn còn mở là `dh-20261225-001`). Bản demo có ba đơn mới ở trên, ba đơn đã bàn giao ở giữa, `th-22-mo` ở cuối.
