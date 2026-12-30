# 01. Form vẫn mời giao bù khi kho gốc đã ngừng

- **Finding ID:** `202416182-UR02-B01-01` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** đơn `th-01-bu` (đặt 5, khách nhận 3, kho đã nhận lại 2), kho `kho-th-01`

**Lỗi:** kho đã ngừng hoạt động mà màn đối soát vẫn mời tạo lô giao bù "tối đa 2". Bấm nút rồi mới báo không được.

## Cách tái hiện

1. **Kho & tồn kho** → ở `kho-th-01` bấm **Vô hiệu hóa** → đồng ý hộp cảnh báo.

   ![Vô hiệu hóa kho gốc](anh/01/01-vo-hieu-hoa-kho-goc.png)

2. **Đối soát giao hàng** → gõ `th-01-bu` → **Tải đối soát**. Form **Tạo lô giao bổ sung** vẫn hiện, ghi "tối đa 2".
3. Nhập 2, lý do "Khách vẫn muốn nhận đủ".

   ![Form vẫn mời giao bù](anh/01/02-form-van-moi-giao-bu-toi-da-2.png)

4. Bấm **Giữ hàng giao bổ sung**. Lúc này mới hiện "Kho được chọn đã ngừng hoạt động."

   ![Bấm rồi mới báo](anh/01/03-bam-moi-bao-kho-ngung.png)

## Đúng ra phải thế nào

Kho gốc đã ngừng thì không mời tạo lô bù, và nói rõ còn hai lối: đóng giao thiếu, hoặc kích hoạt lại kho.

## Căn cứ

`BR-06` ([DOC-01 L204–211](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L204-L211)) và `UC-16` ([DOC-02 L516](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L516)) cấm phân bổ mới vào kho `inactive`.

## Ảnh hưởng

Điều phối viên điền xong mới biết không giao bù được. Màn hình không gợi ý phải làm gì tiếp.

## Lưu ý khi trình bày

Máy chủ chặn đúng, dữ liệu không sai. Lỗi nằm ở giao diện: vẫn mời làm một việc chắc chắn bị từ chối.

Đã làm xong lỗi này thì `kho-th-01` ở trạng thái ngừng, giao diện không có nút bật lại (lỗi 10).
