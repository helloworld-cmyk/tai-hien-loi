# 09. Đơn quá hạn giao không lập được vận đơn, kể cả lô giao bù

- **Finding ID:** `202416182-UR06-KHAC-09` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** phải tạo ngay trước khi demo

**Lỗi:** qua hạn giao của đơn thì mọi hạn bàn giao đều bị từ chối. Lô giao bù vẫn giữ được hàng nhưng không gửi đi được.

## Chuẩn bị

```sh
cd TAI_HIEN_LOI/user/moi-truong
node tao-du-lieu.mjs qua-han
```

Script in ra hai mã đơn, dạng `th-09a-HHMM` (chưa lập vận đơn) và `th-09b-HHMM` (đang thiếu 2, chờ giao bù), cùng giờ phải chờ qua (khoảng 4 phút). Ảnh dưới chụp với đuôi `1759`.

## Cách tái hiện

Làm sau giờ script in ra.

1. **Đối soát giao hàng** → gõ `th-09b-HHMM` → **Tải đối soát** → giao bổ sung 2, nhập lý do → **Giữ hàng giao bổ sung**.

   ![Giữ hàng giao bù sau hạn](anh/09/01-giu-hang-giao-bu-sau-han.png)

2. Thành công: "Đã giữ tồn và tạo nhiệm vụ cho lô giao bổ sung."

   ![Giữ hàng thành công](anh/09/02-giu-hang-giao-bu-thanh-cong.png)

3. **Vận đơn và bàn giao** → chọn lô của `th-09b`, hạn bàn giao là ngày mai → **Tạo vận đơn nháp**: bị từ chối.

   ![Lô giao bù, hạn tương lai](anh/09/03-th-09b-han-tuong-lai.png)

4. Đổi sang hôm qua: cũng bị từ chối.

   ![Lô giao bù, hạn quá khứ](anh/09/04-th-09b-han-qua-khu.png)

5. Làm lại với lô của `th-09a` (lô đầu tiên): kết quả giống hệt.

   ![Lô đầu, hạn tương lai](anh/09/05-th-09a-han-tuong-lai.png)

   ![Lô đầu, hạn quá khứ](anh/09/06-th-09a-han-qua-khu.png)

## Đúng ra phải thế nào

Đơn trễ vẫn lập được vận đơn (việc trễ đã có cảnh báo riêng), hoặc cho đặt lại hạn giao kèm lý do.

## Căn cứ

- `AC-20.1`; `UC-24` bước 3 và `AC-24.2` cho lô giao bù đi lại đủ chuỗi giữ hàng, soạn, lập vận đơn, bàn giao.
- Điều kiện "hạn bàn giao trước hạn giao đơn" áp cho mọi lô: [carrier-shipment.service.ts L480–483](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.service.ts#L480-L483) và [L663–668](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.service.ts#L663-L668).

## Ảnh hưởng

Đơn giao trễ hoặc cần giao bù bị kẹt, tồn vẫn bị giữ.

## Lưu ý khi trình bày

Quy tắc "hạn bàn giao trước hạn giao đơn" có trong tài liệu thiết kế tv8 của nhóm, `DOC-02` không có.
