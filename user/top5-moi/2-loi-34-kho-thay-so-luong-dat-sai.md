# 34. Màn Đơn hàng của kho ghi "Số lượng đặt" là 7, khách đặt 5

Hạng 2 trong [top 3 mới](README.md). **Finding ID:** chưa có trong sổ · **Bản được review:** commit `f7e18da`

**Lỗi:** đơn có giao bù thì nhân viên kho thấy cột **Số lượng đặt** bị cộng cả lô đã đi lẫn lô giao bù.

**Mức căn cứ:** con số sai rõ ràng so với nhãn cột. Tài liệu cấm cộng lặp ở `AC-13.1`, câu đó viết cho điều phối viên.

**Đơn dùng để thử:** `th-34-bu`. Khách đặt 5 đèn, nhận 3, kho đã nhận lại 2, lô giao bù 2 cái đang soạn.

Muốn tự tạo đơn và đi cả luồng: [2-loi-34-tai-hien-tu-dau.md](2-loi-34-tai-hien-tu-dau.md).

## Chuẩn bị

1. Mở Docker Desktop, chờ nó chạy xong.
2. Mở terminal tại thư mục dự án `rv-cnpm` rồi chạy:

   ```sh
   cd TAI_HIEN_LOI/user/moi-truong
   ./dung.sh moi
   ```

   Lệnh này xóa dữ liệu demo cũ, dựng bản đang được review (còn lỗi) và tạo sẵn đơn cho cả 3 lỗi. Demo đang chạy sẵn đúng bản đó và chỉ cần dữ liệu sạch thì chạy `./dung.sh reset`.
3. Mở <http://localhost:25180> bằng Chrome. Nếu đang đăng nhập tài khoản khác, bấm **Đăng xuất** ở góc trên bên phải.

Ảnh chụp ở khung 1366×768. Mã nội bộ và giờ trên máy bạn sẽ khác ảnh.

## Làm từng bước

**Bước 1.** Đăng nhập `warehouse01` / `FulfillOps-Demo-2026!`.

**Bước 2.** Bấm **Đơn hàng** ở menu trái. Ở dòng `th-34-bu` bấm **Chi tiết**, cuộn xuống.

Cột **Số lượng đặt** ghi **7**.

![Số lượng đặt ghi 7](anh/34/01-man-don-hang-ghi-7.png)

**Bước 3 (đối chiếu).** Bấm **Nhiệm vụ kho**.

Lô cần soạn chỉ có **2 cái**. Lô 5 cái đã bàn giao.

![Nhiệm vụ chỉ có 2 cái](anh/34/02-nhiem-vu-kho-chi-2.png)

**Bước 4 (đối chiếu).** Đăng xuất, đăng nhập `coordinator01` / `FulfillOps-Demo-2026!`. Bấm **Đơn hàng**, mở `th-34-bu`.

Cùng đơn đó, điều phối viên thấy **Số lượng đặt: 5**.

![Điều phối viên thấy 5](anh/34/03-dieu-phoi-thay-5.png)

## Mong đợi và thực tế

| | |
|---|---|
| **Mong đợi** | Cột **Số lượng đặt** ghi 5. Nếu muốn cho kho biết phần mình phải soạn thì ghi 2, dưới một nhãn khác |
| **Thực tế** | Ghi 7, là 5 đã bàn giao cộng 2 đang soạn |

**Làm lại:** không bước nào đổi dữ liệu.

## Nguyên nhân

[orders.service.ts dòng 513](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts#L513) cộng mọi lô giao cho nhân viên đó mà chưa bị hủy (điều kiện ở [dòng 36](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts#L36)). Lô đã bàn giao và lô giao bù cùng được tính. Kết quả đổ vào cột **Số lượng đặt**.

Theo mã, nếu lô giao bù được giao cho người khác thì người đó sẽ thấy **Số lượng đặt: 2**. Trường hợp này tôi chưa bấm thử.

## Mâu thuẫn với tài liệu

| Nguồn | Viết gì | App làm gì |
|---|---|---|
| `AC-13.1`, [DOC-02 dòng 430](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L430) | Xem tiến độ theo từng sản phẩm "mà không bị cộng lặp số lượng" | Cộng lặp 2 cái hàng giao bù vào số đặt |
| `AC-13.2`, [DOC-02 dòng 431](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L431) | Nhân viên kho "chỉ tra cứu được dữ liệu đơn hàng cần thiết thuộc kho mình được phân công" | Dữ liệu cho kho xem bị sai số |

Trang chủ của nhân viên kho giới thiệu màn này là "Xem chi tiết mặt hàng và số lượng cần đối chiếu khi soạn". Số cần soạn là 2.

## Thầy có thể hỏi

- **"7 là tổng phần việc của nhân viên đó."** Nhãn cột ghi **Số lượng đặt**, khách đặt 5.
- **"Màn Nhiệm vụ kho vẫn đúng."** Đúng, nên hàng khó bị soạn thừa nếu người soạn chỉ nhìn màn đó. Lỗi nằm ở màn dùng để đối chiếu đơn.
- **"Người khác đã báo cộng lặp rồi."** `DR-SE12-10` báo màn **Tiến độ xử lý** của điều phối viên, hàm `orderProgress` trong `transport.service.ts`. Lỗi này ở màn chi tiết đơn của nhân viên kho, hàm khác. Sửa bên kia thì bên này vẫn còn. Thầy vẫn có thể coi là cùng chủ đề.

## Ảnh hưởng

Người soạn đối chiếu đơn thấy 7 trong khi phiếu nhiệm vụ ghi 2, có thể soạn thừa hoặc phải dừng lại hỏi.
