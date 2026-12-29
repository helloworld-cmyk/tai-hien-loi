# Tái hiện 29 lỗi UR

Mỗi file là một dòng trong sheet `UR - Findings`: các bước, ảnh, căn cứ và cách trả lời khi bị hỏi. Đọc [00-chuan-bi.md](00-chuan-bi.md) trước để dựng bản demo và lấy tài khoản.

Mã đơn, sản phẩm trong các file này bắt đầu bằng `th-`. Sheet ghi mã của lần chạy cũ (`ur05-…`, `ur06-…`, `dh-…`), nên đừng tìm các mã đó trên bản demo.

## Trước ngày demo

1. Làm lại dữ liệu từ đầu, vì nhiều lỗi làm thay đổi dữ liệu khi tái hiện:

   ```sh
   cd moi-truong
   ./dung.sh moi && node tao-du-lieu.mjs && node tao-du-lieu.mjs ur05 && node tao-du-lieu.mjs doi-tac
   ```

2. Chỉnh cửa sổ trình duyệt về 1366×768.
3. Lỗi 09: chạy `node tao-du-lieu.mjs qua-han` ngay trước khi demo, chờ khoảng 4 phút.

## Lỗi làm thay đổi dữ liệu

Đã tái hiện một lần thì muốn làm lại phải dựng lại dữ liệu (lệnh ở trên).

| Lỗi | Thay đổi gì |
|---|---|
| 01 | Ngừng `kho-th-01` |
| 13 | Ngừng sản phẩm `th-sp-13` |
| 27 | Đóng đơn `th-27-mat` |
| 28 | Tạo lô giao bù và vận đơn nháp cho `th-28-dc` |
| 29 | Ngừng `kho-th-05`, chuyển nhân viên `thukho05` |

Lỗi 08 và 10 làm lại được, chỉ cần dùng mã đơn hoặc mã sản phẩm chưa có.

## Mục lục

**Có** ở cột Bảo vệ nghĩa là lỗi được chọn để bảo vệ trong sheet. Cột "Lỗi ở" giúp trả lời khi thầy hỏi mã sai hay tài liệu sai.

### Lỗi được chọn bảo vệ

| Lỗi | Nội dung | Lỗi ở |
|---|---|---|
| [01](01-UR02-B01-form-giao-bu-khi-kho-ngung.md) | Form vẫn mời giao bù khi kho gốc đã ngừng | Giao diện |
| [03](03-UR01-A01-thieu-product-vision.md) | Product Vision thiếu phần lớn cấu phần | Tài liệu |
| [04](04-UR01-A02-pbi-lech-vai-tro.md) | PBI-06, PBI-08 ghi lệch vai trò | Tài liệu |
| [08](08-UR06-nhan-han-giao-da-qua.md) | Nhận hạn giao đã qua rồi không lập được vận đơn | Ứng dụng |
| [09](09-UR06-don-qua-han-khong-lap-duoc-van-don.md) | Đơn quá hạn không lập được vận đơn | Ứng dụng |
| [10](10-UR06-khong-kich-hoat-lai-duoc.md) | Không kích hoạt lại được sản phẩm, kho | Giao diện |
| [27](27-UR05-B01-hang-mat-khong-giao-bu-duoc.md) | Hàng mất thì không giao bù được | Yêu cầu nghiệp vụ, mã làm đúng |
| [29](29-UR05-B01-ngung-kho-khong-nhan-hoan-duoc.md) | Ngừng kho rồi không ai nhận được hàng hoàn | Ứng dụng |

### Còn lại

| Lỗi | Nội dung | Lỗi ở |
|---|---|---|
| [02](02-UR02-B01-bat-buoc-han-ban-giao.md) | Bắt buộc hạn bàn giao dù đặc tả ghi "nếu có" | Ứng dụng lệch đặc tả |
| [05](05-UR01-A03-ac-24-2-kho-ngung.md) | `AC-24.2` không nói gì về kho gốc đã ngừng | Tài liệu |
| [06](06-UR01-A04-phan-bo-lai-lo-bu.md) | Ba chỗ tài liệu nói khác nhau về phân bổ lại | Tài liệu, mã làm theo `BR-15` |
| [07](07-UR01-A04-so-user-story-khong-khop.md) | Số User Story không khớp: 27, 32, 8 | Tài liệu |
| [11](11-UR06-khong-sua-duoc-doi-tac.md) | Không sửa được thông tin đối tác | Giao diện |
| [12](12-UR06-san-pham-ngung-khong-kiem-ke-duoc.md) | Sản phẩm đã ngừng không chọn được để kiểm kê | Giao diện |
| [13](13-UR06-ngung-san-pham-dang-giao-khong-canh-bao.md) | Ngừng sản phẩm đang giao mà không cảnh báo | Ứng dụng |
| [14](14-UR06-bao-du-hang-voi-san-pham-da-ngung.md) | Sản phẩm đã ngừng vẫn báo "Đủ hàng" | Ứng dụng |
| [15](15-UR06-danh-sach-doi-tac-chi-20-dong.md) | Danh sách đối tác chỉ 20 dòng, không phân trang | Giao diện |
| [16](16-UR03-thong-bao-ket-qua-ngoai-man-hinh.md) | Thông báo kết quả nằm ngoài vùng đang xem | Giao diện |
| [17](17-UR03-bam-chi-tiet-khong-thay-gi.md) | Bấm "Chi tiết" không thấy gì đổi | Giao diện |
| [18](18-UR03-loc-duoc-nhung-khong-co-cot.md) | Lọc được nhưng bảng không có cột | Giao diện |
| [19](19-UR03-thong-bao-hien-json.md) | Thông báo hiện JSON, UUID, giờ UTC | Giao diện |
| [20](20-UR03-lich-su-hien-uuid.md) | Lịch sử đơn hiện UUID, mã sự kiện | Giao diện |
| [21](21-UR03-dieu-phoi-khong-co-danh-sach-nhiem-vu.md) | Điều phối viên không có danh sách nhiệm vụ kho | Giao diện |
| [22](22-UR03-nhan-vien-khong-loc-duoc-nhiem-vu.md) | Nhân viên kho không lọc được nhiệm vụ | Giao diện |
| [23](23-UR03-danh-sach-van-don-bi-day-xuong.md) | Danh sách vận đơn bị đẩy xuống | Giao diện |
| [24](24-UR03-giao-dien-toi-chu-mo.md) | Giao diện tối, chữ gợi ý mờ | Giao diện |
| [25](25-UR03-cot-ton-hien-tai-la-kha-dung.md) | Cột "Tồn hiện tại" hiện tồn khả dụng | Giao diện |
| [26](26-UR03-don-vi-hien-cai.md) | Đơn vị hiện "cai" | Giao diện |
| [28](28-UR05-B01-giao-bu-van-dia-chi-sai.md) | Giao bù vẫn đi địa chỉ sai | Yêu cầu nghiệp vụ, mã làm đúng |
