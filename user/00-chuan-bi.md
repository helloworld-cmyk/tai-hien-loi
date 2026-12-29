# Chuẩn bị trước khi tái hiện

## 1. Dựng bản demo

Cần Docker Desktop đang chạy và Node 18 trở lên. Mở terminal tại thư mục `TAI_HIEN_LOI/user/moi-truong`.

```sh
./dung.sh                       # dựng bản demo (chỉ lần đầu hoặc sau khi tắt)
node tao-du-lieu.mjs            # dữ liệu chung, chạy một lần
node tao-du-lieu.mjs ur05       # dữ liệu cho lỗi 27, 28, 29
node tao-du-lieu.mjs doi-tac    # 23 đối tác vận chuyển, cho lỗi 15
```

Mở <http://localhost:25180>. Bản demo này tách hẳn khỏi bản đang chạy ở cổng 5173.

Muốn làm lại từ đầu (xóa sạch dữ liệu demo):

```sh
./dung.sh moi && node tao-du-lieu.mjs && node tao-du-lieu.mjs ur05 && node tao-du-lieu.mjs doi-tac
```

Riêng lỗi 09 cần đơn sắp quá hạn: chạy `node tao-du-lieu.mjs qua-han` ngay trước khi demo, rồi chờ khoảng 4 phút.

## 2. Tài khoản

| Tài khoản | Mật khẩu | Vai trò |
|---|---|---|
| `coordinator01` | `FulfillOps-Demo-2026!` | Điều phối viên |
| `warehouse01` | `FulfillOps-Demo-2026!` | Nhân viên kho `kho-hn-01` |
| `thukho01` | `FulfillOps-Demo-2026!` | Nhân viên kho `kho-th-01` |
| `thukho05` | `FulfillOps-Demo-2026!` | Nhân viên kho `kho-th-05` (lỗi 29) |
| `admin` | `FulfillOps-Admin-2026!` | Quản trị viên |

Trình duyệt dùng chung cookie cho mọi cổng `localhost`, nên đăng nhập ở 25180 thì phiên ở 5173 bị đăng xuất. Cần hai tài khoản cùng lúc thì mở thêm cửa sổ ẩn danh.

## 3. Chạy lệnh trong Console

Lỗi 02, 06, 10, 27, 28, 29 có bước gọi thẳng máy chủ để cho thấy phía sau giao diện trả gì. Làm như sau:

1. Đăng nhập đúng tài khoản ghi trong file.
2. Bấm `Cmd + Option + J` (Windows: `Ctrl + Shift + J`).
3. Dán đoạn lệnh, bấm Enter. Lần đầu Chrome bắt gõ `allow pasting` rồi mới cho dán.

## 4. Cỡ màn hình

Ảnh chụp ở khung 1366×768. Lỗi 16, 17, 23 phụ thuộc chiều cao màn hình, nên chỉnh cửa sổ về cỡ này: mở DevTools, bấm biểu tượng điện thoại (`Cmd + Shift + M`), nhập 1366 × 768.

## 5. Tự dựng một đơn đến bước "đã giao"

Script đã dựng sẵn đơn cho từng lỗi. Phần này để dùng khi thầy bảo làm từ đầu.

| Bước | Tài khoản | Thao tác |
|---|---|---|
| Tạo đơn | `coordinator01` | **Đơn hàng** → **+ Tạo đơn thủ công** → điền, **Lưu đơn nháp (DRAFT)** |
| Giữ hàng | `coordinator01` | **Chi tiết** → **Kiểm tra khả năng đáp ứng** → chọn kho → **Xác nhận và giữ hàng** |
| Phân công | `coordinator01` | **Phân bổ & xử lý kho** → chọn đơn → chọn `warehouse01` → **Phân công** |
| Soạn hàng | `warehouse01` | **Nhiệm vụ kho** → **Bắt đầu soạn** → **Đánh dấu sẵn sàng** |
| Lập vận đơn | `coordinator01` | **Vận đơn và bàn giao** → chọn lô, đối tác, hạn bàn giao → **Tạo vận đơn nháp** |
| Bàn giao | `coordinator01` | Chọn vận đơn → nhập **Chứng cứ bàn giao** → **Xác nhận bàn giao nguyên lô** |
| Ghi kết quả | `coordinator01` | Cùng màn, **Ghi kết quả giao hàng** → số khách nhận, lý do → **Xác nhận kết quả** |
| Nhận hàng trả | `warehouse01` | **Nhận hàng trả** → **Hàng tốt** → **Xác nhận thực nhận** |
