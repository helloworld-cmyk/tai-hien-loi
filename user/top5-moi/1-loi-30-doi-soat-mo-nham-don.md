# 30. Gõ mã một đơn, màn đối soát mở đơn khác

Hạng 1 trong [top 3 mới](README.md). **Finding ID:** chưa có trong sổ · **Bản được review:** commit `f7e18da`

**Lỗi:** ở màn **Đối soát giao hàng**, gõ `th-30-1` thì app mở đơn `th-30-10`, có sẵn nút tạo lô giao bù và nút đóng đơn. Không có cảnh báo nào.

**Mức căn cứ:** không có câu nào trong tài liệu nói phải khớp đúng mã. Lỗi đứng được nhờ lẽ thường, chữ trên chính màn hình và hậu quả.

**Đơn dùng để thử:** `th-30-1` (còn nháp) và `th-30-10` (đã xác nhận, đặt 3, mới giao được 1).

## Chuẩn bị

1. Mở Docker Desktop, chờ nó chạy xong.
2. Mở terminal tại thư mục dự án `rv-cnpm` rồi chạy:

   ```sh
   cd TAI_HIEN_LOI/user/moi-truong
   ./dung.sh moi
   ```

   Lệnh này xóa dữ liệu demo cũ, dựng bản đang được review (còn lỗi) và tạo sẵn đơn cho cả 3 lỗi. Demo đang chạy sẵn đúng bản đó và chỉ cần dữ liệu sạch thì chạy `./dung.sh reset`.
3. Mở <http://localhost:25180> bằng Chrome. Nếu đang đăng nhập tài khoản khác, bấm **Đăng xuất** ở góc trên bên phải.
4. Ở màn **Đăng nhập hệ thống**, gõ:
   - **Tên đăng nhập:** `coordinator01`
   - **Mật khẩu:** `FulfillOps-Demo-2026!`

   Bấm **Đăng nhập**. Góc trên bên phải hiện `coordinator01 · Điều phối viên`.

Ảnh chụp ở khung 1366×768. Mã vận đơn, mã lô và giờ trên máy bạn sẽ khác ảnh.

## Làm từng bước

**Bước 1.** Ở menu bên trái, bấm **Đơn hàng**.

**Bước 2.** Bấm vào ô **Tìm theo mã đơn hoặc tên người nhận…**, gõ `th-30-1`, bấm **Tìm kiếm**.

Thấy **Tổng số: 2 đơn**: `th-30-10` là **Đã xác nhận (CONFIRMED)**, `th-30-1` là **Nháp (DRAFT)**. Đây là hai đơn khác nhau, khác cả người nhận.

![Hai đơn khác nhau](anh/30/01-th-30-1-dang-nhap.png)

**Bước 3.** Ở menu bên trái, bấm **Đối soát giao hàng**.

**Bước 4.** Ở ô **Mã đơn hàng hoặc ID**, gõ `th-30-1`.

**Bước 5.** Bấm **Tải đối soát**.

Thấy app mở **th-30-10**: nhãn **Đang xử lý**, đặt 3, đã giao 1, còn thiếu 2, kèm nút **Tạo lô giao bổ sung** và **Đóng đơn giao thiếu**. Dừng ở đây, đừng bấm hai nút đó.

![Gõ th-30-1 ra th-30-10](anh/30/02-go-th-30-1-ra-th-30-10.png)

**Bước 6 (đối chứng).** Xóa ô mã, gõ `th-23`, bấm **Tải đối soát**.

Thấy báo **"Không tìm thấy đơn đã xác nhận theo mã đã nhập."** Cũng là gõ một mã không đầy đủ, nhưng lần này app từ chối, còn ở bước 5 thì tự mở đơn khác. Khác nhau ở chỗ `th-23` khớp một phần với ba đơn đã xác nhận (`th-23a-nhap`, `th-23b-nhap`, `th-23c-nhap`), còn `th-30-1` chỉ khớp một phần với đúng một đơn đã xác nhận.

![Gõ th-23 thì báo không thấy](anh/30/03-go-th-23-thi-bao-khong-thay.png)

## Mong đợi và thực tế

| | |
|---|---|
| **Mong đợi** | Ở bước 5 app báo không tìm thấy đơn đã xác nhận có mã `th-30-1`, hoặc nói rõ đơn này còn nháp |
| **Thực tế** | App mở `th-30-10`, sẵn sàng cho giao bù hoặc đóng đơn |

**Làm lại:** các bước trên không đổi dữ liệu, cứ làm lại từ bước 3.

<a id="nguyen-nhan"></a>

## Tại sao bị lỗi

Màn đối soát không có API tra đơn theo mã. Nó mượn API tìm kiếm của màn **Đơn hàng**, rồi nếu kết quả chỉ có một đơn thì lấy luôn đơn đó, dù mã không khớp.

**1. Màn đối soát gửi gì đi.** Khi bấm **Tải đối soát**, chuỗi đã gõ được gửi làm từ khóa tìm kiếm, kèm điều kiện chỉ lấy đơn đã xác nhận ([ReconciliationPage.tsx dòng 160–170](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/reconciliation/ReconciliationPage.tsx?plain=1#L160-L170)):

```ts
const result = await ordersApi.listOrders({
  page: 1,
  page_size: 20,
  status: "CONFIRMED",
  q: query,
});
resolvedId = result.items.find(
    (candidate) =>
      candidate.order_code.toLocaleLowerCase("vi") ===
      query.toLocaleLowerCase("vi"),
  )?.id ?? (result.items.length === 1 ? result.items[0].id : undefined);
```

**2. API tìm theo kiểu "có chứa".** Với điều phối viên, `q` khớp mọi đơn có mã **hoặc tên người nhận** chứa chuỗi đó ([orders.service.ts dòng 295–312](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts?plain=1#L295-L312)). Kiểu tìm này hợp với ô tìm kiếm ở màn danh sách. `th-30-10` chứa `th-30-1` nên được coi là khớp.

**3. Đơn đúng bị loại trước.** `th-30-1` còn nháp nên điều kiện `status: "CONFIRMED"` bỏ nó ra. Kết quả chỉ còn một đơn là `th-30-10`.

**4. Nhánh dự phòng chọn thay người dùng.** Đoạn `find(...)` so đúng mã và không tìm thấy gì. Vế sau `??` thấy danh sách có đúng một đơn nên lấy `result.items[0]`. Đây là chỗ sai: app đã biết mã không khớp mà vẫn mở.

| Gõ | API trả về | Khớp đúng mã | App làm |
|---|---|---|---|
| `th-30-1` | 1 đơn: `th-30-10` | không có | Mở `th-30-10` (nhánh dự phòng) |
| `th-23` | 3 đơn: `th-23a-nhap`, `th-23b-nhap`, `th-23c-nhap` | không có | Báo "Không tìm thấy..." |

Vì nhánh dự phòng tìm cả theo tên người nhận, gõ một phần tên mà chỉ một đơn đã xác nhận khớp thì đơn đó cũng được mở.

**Hướng sửa:** bỏ vế `?? (result.items.length === 1 ? ...)`, chỉ nhận đơn khớp đúng mã.

<a id="vi-sao"></a>

## Mâu thuẫn với tài liệu và lẽ thường

Không có câu nào trong tài liệu viết "tra đối soát phải khớp đúng mã đơn". Đừng nói với thầy là tài liệu cấm.

| Nguồn | Viết gì | App làm gì | Vênh ở đâu |
|---|---|---|---|
| Chữ trên màn hình (không phải tài liệu) | Ô ghi **"Mã đơn hàng hoặc ID"**, câu báo lỗi ghi **"theo mã đã nhập"** | Mã đã nhập là `th-30-1`, đơn mở ra là `th-30-10` | Màn hình hứa tra theo mã, thực tế lấy đơn có mã chứa chuỗi đã gõ |
| `BR-10`, [DOC-01 dòng 241](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L241) | "Không được trùng mã đơn hàng trên hệ thống; ..." | Một mã đã gõ dẫn sang đơn mang mã khác | Suy ra: mã đơn là duy nhất nên một mã chỉ được chỉ tới một đơn |
| `UC-25` bước 1, [DOC-02 dòng 775](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L775) | "`COORDINATOR` rà soát số lượng đã giao thành công, số lượng còn thiếu của từng sản phẩm và trạng thái của mọi phân bổ, nhiệm vụ kho, vận đơn và hàng hoàn liên quan." | Đưa ra số liệu của một đơn người dùng không hỏi | Suy ra: rà soát sai đơn thì bước này vô nghĩa |
| `UC-25` điều kiện sau, [DOC-02 dòng 792](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L792) | "Đơn hàng mang kết quả kết thúc `CLOSED_SHORT` bất biến kèm `AuditLog` đối soát; ..." | Nút đóng đơn của `th-30-10` nằm ngay dưới | Đóng nhầm thì không mở lại được. Đây là phần hậu quả |

**Lẽ thường:** người điều phối gõ mã theo lời khách. Đơn đó đang nháp, đã hủy hoặc gõ thiếu một số thì phải được báo, không được thay bằng đơn gần giống.

## Thầy có thể hỏi

- **"Tiêu đề ghi rõ `th-30-10`, nhìn là biết."** Hai mã chỉ khác một chữ số, app không cảnh báo, và form bên dưới bấm được ngay.
- **"Đó là tìm gần đúng, một tiện ích."** Tìm gần đúng thì phải đưa danh sách cho người dùng chọn, như màn **Đơn hàng** ở bước 2. Màn đối soát tự chọn thay.
- **"Tài liệu đâu bắt khớp đúng."** Đúng, tài liệu không nói. Em báo vì chữ trên màn nói "theo mã đã nhập" và thao tác tiếp theo là đóng đơn không đảo được.
- **"Trùng với lỗi của SE_19 (`DR03-01-04`)."** Khác triệu chứng. Lỗi đó là đơn có thật mà không tìm ra khi có hơn 20 đơn mới hơn khớp mã. Lỗi này là mở ra đơn khác dù chỉ có hai đơn. Xem [Lưu ý](README.md#luu-y) trước khi chọn.

## Ảnh hưởng

Điều phối viên có thể giữ thêm hàng để giao bù cho nhầm đơn, hoặc đóng giao thiếu nhầm đơn.
