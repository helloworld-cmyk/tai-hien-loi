# 14. Đơn nháp có sản phẩm đã ngừng vẫn báo "Đủ hàng"

Hạng 5 trong [top 5](README.md). Cách sửa: [CACH-SUA.md](CACH-SUA.md#loi-14).

- **Finding ID:** `202416182-UR06-KHAC-14` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** đơn nháp `th-16-ngung` (sản phẩm `th-sp-ngung` đã bị vô hiệu hóa)

**Lỗi:** kiểm tra đáp ứng báo đủ hàng và mời xác nhận, bấm xác nhận thì bị từ chối.

**Căn cứ:** suy từ `BR-06` và `UC-15`, cộng lẽ thường. Xem [vì sao đây là lỗi](#vi-sao).

## Cách tái hiện

1. **Sản phẩm**: `th-sp-ngung` đang "Ngừng kinh doanh".

   ![Sản phẩm đã ngừng](anh/14/01-san-pham-da-ngung.png)

2. **Đơn hàng** → tìm `th-16-ngung` → **Chi tiết** → **Kiểm tra khả năng đáp ứng**. `kho-hn-01` ghi "Đủ hàng (ENOUGH)", có nút **Xác nhận và giữ hàng**.

   ![Bảng ghi đủ hàng](anh/14/04-bang-van-ghi-du-hang.png)

3. Chọn `kho-hn-01`, bấm **Xác nhận và giữ hàng**.

   ![Được mời xác nhận](anh/14/02-bao-du-hang-va-moi-xac-nhan.png)

4. Cuộn lên: "Có sản phẩm đã ngừng hoạt động." Đơn vẫn là nháp.

   ![Bị từ chối](anh/14/03-bam-xac-nhan-thi-bi-tu-choi.png)

## Đúng ra phải thế nào

Bảng đáp ứng chỉ ra sản phẩm đã ngừng và không mời xác nhận.

<a id="vi-sao"></a>

## Vì sao đây là lỗi

**Mức căn cứ:** tài liệu nói gián tiếp, cộng thêm lẽ thường. Máy chủ chặn đúng, cái sai nằm ở bảng đáp ứng.

### Theo tài liệu

**1. `BR-06`** ([DOC-01 L207](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L207))

> **Không cho phép cho nghiệp vụ mới:** Cấm tạo đơn mới dùng sản phẩm `inactive`; cấm phân bổ mới vào kho `inactive`; cấm tăng hoặc tạo cam kết phân bổ mới cho đối tượng `inactive`; cấm gán nhân sự mới vào kho `inactive`.

`UC-15`, tức màn kiểm tra đáp ứng, ghi `BR-06` trong danh sách quy tắc liên quan ([DOC-02 L480](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L480)).

**2. Mục tiêu và bước 3 của `UC-15`** ([DOC-02 L470](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L470), [L476](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L476))

> Kiểm tra tồn khả dụng trên các kho đang hoạt động và hiển thị các kho có khả năng đáp ứng trọn vẹn 100% đơn hàng mà không tạo bất kỳ cam kết dữ liệu nào.

> Hệ thống hiển thị các kho đáp ứng đủ **100% mọi dòng sản phẩm của đơn (`ENOUGH`)** cùng bảng chi tiết khả năng đáp ứng để `COORDINATOR` tự chọn tại `UC-14` / `UC-16`.

Kho được báo đủ là để chọn mà xác nhận. Đơn này không kho nào xác nhận được vì `BR-06`, nên không kho nào "đáp ứng trọn vẹn".

### Theo quy ước của chính app

- Kho đã ngừng thì app loại khỏi bảng ([orders.service.ts L1025](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts#L1025)). Sản phẩm đã ngừng thì không loại, không đánh dấu.
- Nhập CSV lỗi thì app chỉ ra dòng nào sai (`UC-12`, [DOC-02 L392](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L392): "chỉ rõ dòng khi xác định được lỗi dữ liệu"). Ở đây chỉ báo "Có sản phẩm đã ngừng hoạt động.", không nói sản phẩm nào.

### Theo lẽ thường

Không nên đưa ra một nút mà bấm vào chắc chắn bị từ chối. Đơn nháp còn sửa được (`AC-14.1`), nên chỉ cần biết sản phẩm nào đã ngừng là người dùng tự gỡ được.

### Chỗ dễ bị bắt bẻ: "`AC-15.1` chỉ bảo xét tồn"

Đúng vậy, và mã làm đúng câu đó ([DOC-02 L482](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L482)):

> Hệ thống chỉ đánh giá trên các kho đang `active`, phân biệt đúng `ENOUGH`, `SHORTAGE` và `UNKNOWN` theo tồn khả dụng của từng dòng sản phẩm

Không câu nào bảo phải báo sản phẩm đã ngừng trên bảng này. Lập luận ở trên là suy ra từ việc `UC-15` gắn với `BR-06`, nên trình bày là thiếu sót của màn đánh giá, đừng nói là trái tiêu chí nghiệm thu.

### Chỗ trong mã

`can_confirm` chỉ xét trạng thái đơn và tồn, không xét sản phẩm còn hoạt động hay không ([orders.service.ts L1105](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts#L1105)):

```ts
can_confirm: order.status === "DRAFT" && order.items.length > 0 && warehouseResults.some((warehouse) => warehouse.status === "ENOUGH"),
```

## Ảnh hưởng

Được mời xác nhận rồi bị từ chối, thông báo không nói sản phẩm nào.
