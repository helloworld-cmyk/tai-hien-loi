# 08. Nhận hạn giao đã qua, giữ hàng rồi không lập được vận đơn

Hạng 3 trong [top 5](README.md). Cách sửa: [CACH-SUA.md](CACH-SUA.md#loi-08).

- **Finding ID:** `202416182-UR06-KHAC-08` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** tạo mới trong lúc demo

**Lỗi:** ứng dụng cho tạo và xác nhận đơn hẹn giao trong quá khứ, giữ hàng, rồi chặn mọi hạn bàn giao.

**Căn cứ:** chủ yếu là lẽ thường; tài liệu không cấm ngày đã qua. Xem [vì sao đây là lỗi](#vi-sao).

## Cách tái hiện

1. **Đơn hàng** → **+ Tạo đơn thủ công**. Đặt mã chưa dùng (ví dụ `th-08-qua-khu`), điền người nhận, địa chỉ, điện thoại.
2. **Hẹn giao (giờ Việt Nam)**: chọn một ngày đã qua. Thêm sản phẩm `th-sp-chung`, số lượng 1 → **Lưu đơn nháp (DRAFT)**. Lưu được, không cảnh báo.

   ![Tạo đơn hẹn giao đã qua](anh/08/01-tao-don-hen-giao-qua-khu.png)

3. **Chi tiết** đơn vừa tạo → **Kiểm tra khả năng đáp ứng** → chọn `kho-hn-01` → **Xác nhận và giữ hàng**.

   ![Đủ hàng, có nút xác nhận](anh/08/02-du-hang-co-nut-xac-nhan.png)

4. Đơn chuyển "Đã xác nhận", hàng đã bị giữ.

   ![Xác nhận thành công](anh/08/03-xac-nhan-thanh-cong.png)

5. **Vận đơn và bàn giao** → chọn lô của đơn, chọn đối tác, hạn bàn giao là ngày mai → **Tạo vận đơn nháp**. Báo "Hạn bàn giao phải trước hạn giao đủ của đơn hàng."

   ![Hạn tương lai bị từ chối](anh/08/04-han-tuong-lai-bi-tu-choi.png)

6. Đổi hạn bàn giao sang hôm qua → bấm lại. Báo "Hạn bàn giao phải ở tương lai."

   ![Hạn quá khứ cũng bị từ chối](anh/08/05-han-qua-khu-cung-bi-tu-choi.png)

## Đúng ra phải thế nào

Từ chối hạn giao đã qua ngay khi tạo, sửa và xác nhận đơn.

<a id="vi-sao"></a>

## Vì sao đây là lỗi

**Mức căn cứ:** chủ yếu là lẽ thường. Tài liệu không có câu nào cấm nhập hạn giao đã qua.

### Theo tài liệu

**1. `AC-20.1`** ([DOC-02 L632](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L632)) là chỗ mâu thuẫn rõ nhất, ở hậu quả:

> `COORDINATOR` lập được vận đơn giả lập có mã duy nhất với đối tác đang `active` cho lô phân bổ hợp lệ chưa hủy và chưa bàn giao

App nhận đơn, xác nhận và tạo ra một lô hợp lệ, rồi không cho lập vận đơn cho lô đó.

**2. `UC-11` bước 1** ([DOC-02 L361](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L361)) gọi trường này là hạn giao **dự kiến**:

> tên người nhận, số điện thoại, địa chỉ nhận hàng và hạn giao dự kiến nếu có

"Dự kiến" là ngày định sẽ giao, hiểu tự nhiên là ngày chưa tới. Tài liệu chỉ nói tới vậy.

**3. `NFR-08`** ([DOC-03 L29](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/03-non-functional-requirements.md?plain=1#L29)), căn cứ hỗ trợ:

> Mọi dữ liệu đầu vào phải được kiểm tra kiểu, miền giá trị (số lượng nguyên không âm, phép tính tiền tệ nguyên chính xác không sai số dấu phẩy động) và độ dài chuỗi.

Mã chỉ kiểm kiểu của hạn giao (chuỗi ngày giờ đúng định dạng), không kiểm miền giá trị. Ví dụ trong ngoặc chỉ nhắc số lượng và tiền, nên đừng coi câu này là căn cứ chính.

### Theo quy ước của chính app

App đã từ chối ngày quá khứ ở ô hạn bàn giao ("Hạn bàn giao phải ở tương lai.") nhưng lại nhận ở ô hạn giao của đơn. Hai ô cùng là mốc hẹn mà xử lý khác nhau. Hai ô còn ràng buộc nhau: hạn bàn giao phải sau bây giờ và trước hạn giao, nên hạn giao đã qua thì không mốc nào thỏa.

### Theo lẽ thường

Không ai hẹn giao hàng vào hôm qua. Gõ nhầm ngày hay năm là chuyện thường, chặn ngay lúc nhập thì người dùng sửa được liền. Để tới sau khi xác nhận thì hạn giao đã khóa, tồn đã giữ.

### Chỗ dễ bị bắt bẻ: "tài liệu không cấm"

Đúng là không cấm. Nên trình bày đây là thiếu kiểm đầu vào: app nhận một đơn mà chính nó không bao giờ thực hiện được. Đừng nói mã lệch tài liệu ở khâu tạo đơn.

Khác lỗi 09: ở đây đơn sai ngay từ lúc nhập, còn lỗi 09 là đơn đúng nhưng bị trễ. Sửa 09 xong thì 08 vẫn còn.

### Chỗ trong mã

Mã chỉ kiểm định dạng ngày ([orders.validation.ts L326–333](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.validation.ts#L326-L333)):

```ts
const instant = parseIsoInstant(raw);
if (instant) result.expected_delivery_at = instant;
else details.push({ field: "expected_delivery_at", reason: "invalid_timestamp_with_timezone" });
```

Hai điều kiện chặn lại nằm ở lúc lập vận đơn ([carrier-shipment.service.ts L190–211](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.service.ts#L190-L211)).

## Ảnh hưởng

Tồn bị giữ cho một đơn không giao được. Hạn giao khóa sau khi xác nhận, chỉ còn cách hủy rồi tạo đơn mới.
