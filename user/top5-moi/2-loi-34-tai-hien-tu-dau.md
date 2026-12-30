# Lỗi 34, tái hiện từ lúc tạo đơn

Bản tạo sẵn đơn: [2-loi-34-kho-thay-so-luong-dat-sai.md](2-loi-34-kho-thay-so-luong-dat-sai.md). File này đi cả luồng bằng tay, từ lúc tạo đơn đến khi lỗi hiện ra.

**Lỗi:** khách đặt 5, nhân viên kho thấy cột **Số lượng đặt** ghi **7**.

**Luồng:** đặt 5 → giao đi 5 → khách nhận 3 → kho nhận lại 2 → giao bù 2 → kho thấy 7.

## Chuẩn bị

1. Mở Docker Desktop. Demo chưa chạy thì từ thư mục `rv-cnpm`:

   ```sh
   cd TAI_HIEN_LOI/user/moi-truong
   ./dung.sh moi
   ```

   Lệnh này xóa dữ liệu demo cũ. Demo đang chạy bản còn lỗi thì không cần chạy lại.
2. Mở <http://localhost:25180> bằng Chrome.
3. **Chọn mã đơn của bạn**, chỉ gồm chữ thường, số, `_`, `-` và chưa dùng lần nào, ví dụ `loi34-003`. Ảnh bên dưới dùng `loi34-002`, chỗ nào thấy mã này thì thay bằng mã của bạn.

| Tài khoản | Mật khẩu | Vai trò |
|---|---|---|
| `coordinator01` | `FulfillOps-Demo-2026!` | Điều phối viên |
| `warehouse01` | `FulfillOps-Demo-2026!` | Nhân viên kho |

Đổi tài khoản bằng nút **Đăng xuất** ở góc trên bên phải.

## Phần 1. Tạo đơn 5 cái và giao đi

### Bước 1. Tạo đơn (`coordinator01`)

**Đơn hàng** → **+ Tạo đơn thủ công**. Điền:

- **Mã đơn hàng:** mã bạn chọn.
- **Tên, địa chỉ, điện thoại:** điền gì cũng được.
- **Hẹn giao:** một ngày trong tuần tới.
- **Sản phẩm:** `th-sp-chung — Ổ cắm thử` (tồn nhiều, làm lại nhiều lần không hết).
- **Số lượng:** `5`.

Bấm **Lưu đơn nháp (DRAFT)**.

![Tạo đơn 5 cái](anh/34-tu-dau/01-tao-don.png)

### Bước 2. Xác nhận đơn (`coordinator01`)

Ở dòng đơn vừa tạo bấm **Chi tiết** → **Kiểm tra khả năng đáp ứng**. Ô **Kho giữ đủ hàng** chọn `kho-hn-01` → **Xác nhận và giữ hàng**.

![Xác nhận đơn](anh/34-tu-dau/02-xac-nhan.png)

### Bước 3. Giao việc cho kho (`coordinator01`)

**Phân bổ & xử lý kho** → ô **Đơn hàng đã xác nhận** chọn đơn của bạn → cuộn xuống **Lô phân bổ và nhiệm vụ** → **Người phụ trách** chọn `warehouse01` → **Phân công**.

![Phân công lô 5 cái](anh/34-tu-dau/03-phan-cong.png)

### Bước 4. Soạn hàng (`warehouse01`)

**Nhiệm vụ kho** → ở đơn của bạn bấm **Bắt đầu soạn**, rồi **Đánh dấu sẵn sàng**.

![Đang soạn 5 cái](anh/34-tu-dau/04-soan-hang.png)

### Bước 5. Lập vận đơn (`coordinator01`)

**Vận đơn và bàn giao** → gõ mã đơn vào ô **Tìm lô** → **Tìm lô** → **Đối tác vận chuyển** chọn `TH-GHN` (gần cuối danh sách) → **Tạo vận đơn nháp**.

![Tạo vận đơn](anh/34-tu-dau/05-tao-van-don.png)

### Bước 6. Bàn giao (`coordinator01`)

Vẫn màn đó, ở vận đơn vừa tạo: **Chứng cứ bàn giao** gõ `BB-01` hoặc bất kỳ chữ gì → **Xác nhận bàn giao nguyên lô**.

![Bàn giao 5 cái](anh/34-tu-dau/06-ban-giao.png)

## Phần 2. Khách chỉ nhận 3

### Bước 7. Ghi kết quả giao (`coordinator01`)

Cuộn xuống **Ghi kết quả giao hàng**. **Khách nhận** sửa thành `3`, điền **Lý do phần chưa giao** → **Xác nhận kết quả**. Bảng này hẹp, phải cuộn ngang mới thấy ô lý do.

![Khách nhận 3](anh/34-tu-dau/07-ghi-ket-qua.png)

### Bước 8. Kho nhận lại 2 (`warehouse01`)

**Nhận hàng trả** → ở đơn của bạn, ô **Hàng tốt** gõ `2` → **Xác nhận thực nhận**.

![Nhận lại 2](anh/34-tu-dau/08-nhan-hang-tra.png)

## Phần 3. Giao bù 2 và xem lỗi

### Bước 9. Tạo lô giao bù (`coordinator01`)

**Đối soát giao hàng** → gõ **đủ** mã đơn → **Tải đối soát**. Ở **Tạo lô giao bổ sung** gõ `2`, điền **Lý do giao bù** → **Giữ hàng giao bổ sung**.

Bảng phía trên ghi **Đặt 5**, **Đã giao 3**, **Còn thiếu 2**.

![Tạo lô giao bù](anh/34-tu-dau/09-tao-lo-giao-bu.png)

### Bước 10. Giao lô bù cho đúng người (`coordinator01`)

Làm lại như bước 3, lần này lô chỉ có 2 cái. **Phải chọn `warehouse01`**, vì app chỉ cộng các lô giao cho chính người đang xem.

![Phân công lô bù 2 cái](anh/34-tu-dau/10-phan-cong-lo-bu.png)

### Bước 11. Lỗi hiện ra (`warehouse01`)

**Đơn hàng** → ở đơn của bạn bấm **Chi tiết** → cuộn xuống.

Cột **Số lượng đặt** ghi **7**.

![Kho thấy 7](anh/34-tu-dau/11-kho-thay-7.png)

## Đối chiếu

**Nhiệm vụ kho** (`warehouse01`): đơn có hai lô, 5 cái đã bàn giao và 2 cái cần soạn. 5 + 2 = 7.

![Hai lô 2 và 5](anh/34-tu-dau/12-nhiem-vu-kho.png)

**Đơn hàng** → **Chi tiết** (`coordinator01`): cùng đơn, **Số lượng đặt** ghi **5**.

![Điều phối viên thấy 5](anh/34-tu-dau/13-dieu-phoi-thay-5.png)

## Mong đợi và thực tế

| | Cột **Số lượng đặt** nhân viên kho thấy |
|---|---|
| **Mong đợi** | 5, đúng số khách đặt |
| **Thực tế** | 7, là lô đầu 5 cộng lô bù 2 |

2 cái giao bù thay cho 2 cái khách chưa nhận, nên đã nằm trong 5. App đếm chúng thêm lần nữa.

Nguyên nhân trong mã và căn cứ tài liệu nằm ở [file lỗi 34](2-loi-34-kho-thay-so-luong-dat-sai.md#nguyên-nhân).
