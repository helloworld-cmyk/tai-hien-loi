# Chuẩn bị trước khi tái hiện

## 1. Dựng bản demo GearLoop

Cần Docker Desktop đang chạy. Mở terminal tại thư mục `TAI_HIEN_LOI/dev/moi-truong`.

```sh
./dung.sh moi     # database mới, bản giao nộp v2.0.0 (còn đủ 5 lỗi)
```

Mở <http://localhost:4320>. Bản demo này dùng database riêng (project Docker `taihien-dr`), không đụng bản GearLoop đang chạy ở cổng 4300.

`moi` và `sua` còn rút checklist nhóm máy ảnh từ 5 mục xuống 1 (`Cảm biến không bụi bẩn`) để biên bản điền nhanh. Đây là chỉnh dữ liệu mẫu trong database demo, không đụng mã ứng dụng.

Image nào chưa có thì script tự build từ đúng tag trong repo `gearloop/`. Build mất vài phút và cần mạng, nên **chạy thử cả hai lệnh `moi`, `sua` từ hôm trước**.

## 2. Tài khoản

Mật khẩu chung: `demo123`.

| Tài khoản | Vai trò | Dùng cho |
|---|---|---|
| `an@gearloop.local` | Người thuê | B01, B03, B05 |
| `linh@gearloop.local` | Người thuê | B02, B07 |
| `huy@gearloop.local` | Người thuê | B02 |
| `mai@gearloop.local` | Chủ đồ (thiết bị 1, máy ảnh Sony) | B03, B05 |
| `lan@gearloop.local` | Chủ đồ (thiết bị 3, lều) | B02, B07 |
| `admin@gearloop.local` | Admin | B05 |

Nhiều lỗi cần hai người cùng lúc. Để chủ đồ ở cửa sổ thường, người thuê ở cửa sổ ẩn danh. Các cửa sổ ẩn danh dùng chung một phiên, nên đổi từ `linh@` sang `huy@` thì đăng xuất rồi đăng nhập lại.

Cổng 4300 và 4320 cùng là `localhost` nên dùng chung cookie: đăng nhập ở cổng này thì cổng kia bị đăng xuất.

## 3. Lệnh dùng khi demo

| Lệnh | Làm gì |
|---|---|
| `./dung.sh moi` | Database mới, bản có lỗi |
| `./dung.sh sua` | Database mới, bản đã sửa B01–B03 |
| `./dung.sh khoi-dong-lai` | Khởi động lại app (B01, B03) |
| `./dung.sh nhat-ky 25` | 25 dòng log cuối của app |
| `./dung.sh don` | Bảng đơn thuê và sổ cọc |
| `./dung.sh lui-gio 1` | Giả lập 49 giờ sau khi trả đồ ở đơn 1 (B03) |
| `./dung.sh test B02 truoc` | Chạy test của bản sửa trên mã cũ (`sau`: trên mã đã sửa) |
| `./dung.sh tat` | Tắt bản demo |

`moi`, `sua` **xóa sạch database demo**. Đơn thuê đánh số lại từ 1.

## 4. Ảnh để tải lên biên bản

Biên bản nhận và trả đồ bắt buộc có ít nhất 1 ảnh JPG hoặc PNG, tối đa 5 MB. Để sẵn một ảnh bất kỳ trên Desktop.

## 5. Về ảnh trong các file này

Khung đỏ do người viết tài liệu khoanh thêm. Ảnh "Ảnh thử nghiệm" trong biên bản là ảnh tự tạo. Ngày trong ảnh là ngày chụp (27/12/2026); khi bạn demo thì ngày sẽ khác.
