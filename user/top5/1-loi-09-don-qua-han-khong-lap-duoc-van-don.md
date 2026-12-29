# 09. Đơn quá hạn giao không lập được vận đơn, kể cả lô giao bù

Hạng 1 trong [top 5](README.md). Cách sửa: [CACH-SUA.md](CACH-SUA.md#loi-09).

- **Finding ID:** `202416182-UR06-KHAC-09` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** phải tạo ngay trước khi demo

**Lỗi:** qua hạn giao của đơn thì mọi hạn bàn giao đều bị từ chối. Lô giao bù vẫn giữ được hàng nhưng không gửi đi được.

**Căn cứ:** `AC-20.1` và `AC-24.2`; tài liệu thiết kế Sprint 2 lại nói khác. Xem [vì sao đây là lỗi](#vi-sao).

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

<a id="vi-sao"></a>

## Vì sao đây là lỗi

**Mức căn cứ:** tài liệu Sprint 3 nói thẳng là lô hợp lệ thì lập được vận đơn. Điều kiện khiến mã từ chối không có trong tài liệu Sprint 3.

### Theo tài liệu

**1. `AC-20.1`** ([DOC-02 L632](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L632))

> `COORDINATOR` lập được vận đơn giả lập có mã duy nhất với đối tác đang `active` cho lô phân bổ hợp lệ chưa hủy và chưa bàn giao (kể cả khi nhiệm vụ kho chưa đạt `READY`, không yêu cầu trạng thái xuất kho trừ tồn trước đó).

Lô của `th-09a` và `th-09b` đang giữ tồn, chưa hủy, chưa bàn giao, đối tác đang hoạt động. Đủ mọi điều kiện mà vẫn bị từ chối. `BR-19` ([DOC-01 L318](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L318)) nêu cùng các điều kiện đó.

**2. Ngoại lệ của `UC-20`** ([DOC-02 L626](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L626)) liệt kê các trường hợp được phép từ chối, không có trường hợp nào dính tới hạn giao của đơn:

> *Lô hàng đã có một vận đơn chưa bị hủy, lô đã hủy/đã bàn giao hoặc chọn đối tác `inactive`:* Hệ thống từ chối tạo hoặc đổi sang đối tác đó.

**3. Hạn bàn giao chỉ để theo dõi** (`UC-20` bước 2, [DOC-02 L622](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L622))

> (cùng ghi chú hoặc mốc hạn bàn giao theo dõi tiến độ nếu có)

Theo câu này, hạn bàn giao là mốc theo dõi và có thể không điền. Mã lại lấy chính mốc đó để chặn lập vận đơn.

**4. `AC-24.2`** cho lô giao bù ([DOC-02 L763](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L763))

> Chờ kho gốc nhận đủ hàng chưa giao từ lần trước. Điều phối viên dùng kho gốc còn đủ tồn khả dụng cho số lượng giao bù. Tái sử dụng quy trình giữ hàng, soạn, lập vận đơn và bàn giao.

Giao bù diễn ra sau lần giao đầu nên rất dễ đã quá hạn giao. App cho giữ hàng rồi chặn ở bước lập vận đơn, quy trình đứt giữa chừng.

### Theo lẽ thường

- Đơn đã trễ thì càng phải gửi đi sớm. Chặn gửi vì trễ làm đơn trễ mãi, còn tồn vẫn bị giữ.
- App đã có cảnh báo riêng cho đơn trễ (`ORDER_DELIVERY_OVERDUE`, [DOC-02 L835](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L835)), không cần chặn vận đơn để báo trễ.
- Người dùng không tự gỡ được vì hạn giao bị khóa sau khi xác nhận (`AC-14.3`). Đơn chưa bàn giao còn hủy rồi tạo lại được. Đơn giao bù thì không hủy được (`AC-14.5`), chỉ còn cách hủy lô bù rồi đóng giao thiếu trong khi khách vẫn muốn nhận.

### Chỗ dễ bị bắt bẻ: "mã làm đúng thiết kế mà"

Đúng là tài liệu thiết kế của thành viên 8, viết ở Sprint 2, có quy tắc này ([tv8 L157](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/specs/tv8-uc033-034-carrier-handover.md?plain=1#L157)):

> Hạn bàn giao `CarrierShipment.handover_due_at` là mốc riêng ở Transport, phải ở tương lai khi ghi và `< Order.expected_delivery_at` (nếu đơn đã đặt hạn).

Trả lời:

- DOC-02 của Sprint 3 ghi "Bản đặc tả chuẩn hóa hiện hành" ([L4](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L4)) và không giữ điều kiện này.
- Cùng file tv8 còn đòi lô phải `ISSUED` và đối tác có `daily_lot_limit`. Sprint 3 đã bỏ cả hai ([DOC-04 L211](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/04-test-cases.md?plain=1#L211)). Mã đã bỏ hai thứ đó nhưng còn giữ điều kiện hạn giao.
- Đây là chỗ hai tài liệu của nhóm lệch nhau, không phải người code tự nghĩ ra. Khi bảo vệ nên nói đúng như vậy.

### Chỗ trong mã

Điều kiện "hạn bàn giao trước hạn giao đơn" áp cho mọi lô: [carrier-shipment.service.ts L200–210](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.service.ts#L200-L210), gọi ở [L480–483](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.service.ts#L480-L483) và [L663–668](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.service.ts#L663-L668).

```ts
if (orderDeadline && due >= orderDeadline) {   // báo INVALID_HANDOVER_DEADLINE
```

Cạnh đó, `ensureFuture` đòi hạn bàn giao phải ở tương lai. Đơn đã quá hạn thì không mốc nào vừa sau bây giờ vừa trước hạn giao.

## Ảnh hưởng

Đơn giao trễ hoặc cần giao bù bị kẹt, tồn vẫn bị giữ.
