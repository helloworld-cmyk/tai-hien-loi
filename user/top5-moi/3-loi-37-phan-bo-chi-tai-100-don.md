# 37. Màn phân bổ chỉ tải 100 đơn mới nhất, đơn cũ hơn biến mất khỏi ô chọn

Hạng 3 trong [top 3 mới](README.md). **Finding ID:** chưa có trong sổ · **Bản được review:** commit `f7e18da`

**Lỗi:** ở màn **Phân bổ & xử lý kho**, ô **Đơn hàng** chỉ chứa 100 đơn đã xác nhận mới nhất. Không có nút chuyển trang hay dòng nào báo danh sách đã bị cắt.

**Mức căn cứ:** `UC-18` bắt đầu bằng việc điều phối viên tra cứu danh sách nhiệm vụ kho, mà ô chọn này là lối duy nhất để tới nhiệm vụ. Không câu tài liệu nào quy định màn này phải phân trang.

**Đơn dùng để thử:** `th-37-cu`, đã xác nhận, chờ phân công. Sau nó có hơn 100 đơn đã xác nhận mới hơn.

## Chuẩn bị

1. Mở Docker Desktop, chờ nó chạy xong.
2. Mở terminal tại thư mục dự án `rv-cnpm` rồi chạy:

   ```sh
   cd TAI_HIEN_LOI/user/moi-truong
   ./dung.sh moi
   ```

   Lệnh này xóa dữ liệu demo cũ, dựng bản đang được review (còn lỗi) và tạo sẵn đơn cho cả 3 lỗi, gồm `th-37-cu` và 100 đơn `th-37-moi-001` đến `th-37-moi-100`. Demo đang chạy sẵn đúng bản đó và chỉ cần dữ liệu sạch thì chạy `./dung.sh reset`.
3. Mở <http://localhost:25180>, đăng nhập `coordinator01` / `FulfillOps-Demo-2026!`.

Ảnh chụp ở khung 1366×768. Giờ trên máy bạn sẽ khác ảnh.

## Làm từng bước

**Bước 1.** Bấm **Đơn hàng**, ở ô trạng thái chọn **Đã xác nhận (CONFIRMED)**.

Thấy **Tổng số: 117 đơn**.

**Bước 2.** Bấm **Phân bổ & xử lý kho**, mở ô **Đơn hàng** và kéo xuống cuối.

Danh sách dừng ở `th-37-moi-017`. Không có `th-37-cu`, cũng không có chỗ nào để xem tiếp.

![Danh sách dừng ở 100 đơn](anh/37/01-danh-sach-dung-o-100-don.png)

Ảnh đã mở ô chọn thành khung nhiều dòng để chụp được. Trên máy bạn nó xổ xuống như bình thường.

**Bước 3.** Quay lại **Đơn hàng**, gõ `th-37-cu` vào ô tìm, bấm **Tìm kiếm**.

Đơn vẫn **Đã xác nhận (CONFIRMED)**.

![Đơn vẫn đã xác nhận](anh/37/02-don-th-37-cu-van-da-xac-nhan.png)

**Bước 4.** Về **Phân bổ & xử lý kho**, gõ `th-37-cu` vào **Tìm theo mã đơn**, bấm **Tìm đơn**.

Giờ đơn mới hiện. Cuộn xuống thấy nhiệm vụ **Chờ phân công**.

![Gõ đúng mã mới thấy](anh/37/03-go-dung-ma-moi-thay.png)

![Nhiệm vụ còn chờ phân công](anh/37/04-don-nay-con-cho-phan-cong.png)

## Mong đợi và thực tế

| | |
|---|---|
| **Mong đợi** | Duyệt được hết đơn đang cần xử lý (phân trang hoặc lọc theo trạng thái nhiệm vụ). Nếu cắt bớt thì phải nói rõ đang hiện bao nhiêu trên tổng số |
| **Thực tế** | Chỉ có 100 đơn mới nhất, 17 đơn còn lại không hiện và không có thông báo |

Bốn bước này không đổi dữ liệu, làm lại được ngay.

## Nguyên nhân

Màn này [gọi trang 1 với 100 dòng](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/fulfillment/FulfillmentPage.tsx?plain=1#L112-L116) rồi bỏ qua tổng số trang máy chủ trả về. Máy chủ xếp đơn [mới tạo lên trước](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts?plain=1#L360-L365), nên đơn bị rơi ra là đơn cũ nhất.

Đơn chỉ có ba trạng thái `DRAFT`, `CONFIRMED`, `CANCELLED` ([schema.prisma](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/prisma/schema.prisma?plain=1#L31-L37)). Đơn giao xong vẫn là `CONFIRMED` và vẫn chiếm chỗ trong 100 dòng.

## Đối chiếu với tài liệu

| Nguồn | Viết gì | App làm gì |
|---|---|---|
| `UC-18` bước 1, [DOC-02 dòng 566](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L566) | "`COORDINATOR` tra cứu danh sách và tiến độ các nhiệm vụ kho" | Chỉ tới được nhiệm vụ qua ô chọn đơn, mà ô này thiếu đơn |

## Thầy có thể hỏi

- **"Có ô tìm theo mã mà."** Phải biết trước mã mới tìm được. Người đi rà việc còn tồn không biết mã nào đang bị khuất.
- **"Bao giờ mới quá 100 đơn?"** Đơn giao xong vẫn tính là `CONFIRMED`, nên con số này chỉ tăng.
- **"Tài liệu không bắt phân trang."** Đúng, đây là điểm yếu của lỗi này.

## Ảnh hưởng

Đơn chờ lâu nhất là đơn bị khuất trước. Điều phối viên rà ô chọn sẽ không thấy để phân công.
