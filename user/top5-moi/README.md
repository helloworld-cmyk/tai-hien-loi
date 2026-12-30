# Top 3 mới: lỗi không trùng, nằm trên luồng nghiệp vụ, ít thao tác

Ba điều kiện chọn:

1. Không thấy ai khác báo trong sổ review của 10 người đã tải được (đối chiếu lại ngày 30/12/2026).
2. Nằm trên luồng đơn hàng → giữ tồn → soạn hàng → bàn giao → giao, hoàn, giao bù.
3. Sau khi chạy script dựng dữ liệu, mỗi lỗi chỉ cần vài thao tác.

Cả ba lỗi đã được bấm lại từng bước trên bản demo cổng 25180, commit `f7e18da`. Mỗi file tự đủ để làm theo từ đầu.

| Hạng | Lỗi | Hậu quả | Vênh tài liệu đến mức nào | Trong sổ |
|---|---|---|---|---|
| 1 | [30. Gõ mã một đơn, đối soát mở đơn khác](1-loi-30-doi-soat-mo-nham-don.md) | Có thể giao bù hoặc đóng nhầm đơn | Không có câu trực tiếp. Dựa vào chữ trên màn hình và hậu quả | Chưa |
| 2 | [34. Kho thấy "Số lượng đặt" là 7, khách đặt 5](2-loi-34-kho-thay-so-luong-dat-sai.md) | Người soạn đối chiếu với số sai | Gần sát (`AC-13.1`, câu viết cho điều phối viên) | Chưa |
| 3 | [37. Màn phân bổ chỉ tải 100 đơn mới nhất](3-loi-37-phan-bo-chi-tai-100-don.md) | Đơn chờ lâu nhất biến mất khỏi ô chọn | Suy từ `UC-18`, không có câu về phân trang | Chưa |

Bảng xếp theo hậu quả. Nếu thầy chấm theo tài liệu thì thứ tự chắc là 34, 37, 30.

## Dựng dữ liệu và đăng nhập

Mở Docker Desktop. Từ thư mục dự án `rv-cnpm`:

```sh
cd TAI_HIEN_LOI/user/moi-truong
./dung.sh moi      # xóa dữ liệu cũ, dựng bản còn lỗi, có sẵn đơn cho cả 3 lỗi
./dung.sh reset    # làm lại dữ liệu, giữ bản đang chạy
```

Mở <http://localhost:25180>.

| Tài khoản | Mật khẩu | Dùng ở |
|---|---|---|
| `coordinator01` (điều phối viên) | `FulfillOps-Demo-2026!` | Cả ba lỗi |
| `warehouse01` (nhân viên kho) | `FulfillOps-Demo-2026!` | Lỗi 34 |

Muốn demo cả ba lỗi trong một lượt, làm theo thứ tự trong bảng. Muốn dựng lại dữ liệu thì `./dung.sh reset`.

`./dung.sh moi` và `./dung.sh reset` tạo thêm 101 đơn đã xác nhận ở kho riêng `kho-th-37` cho lỗi 37. Các đơn này được tạo đầu tiên nên đơn của hai lỗi kia vẫn nằm đầu ô chọn. Nhiệm vụ để quá 4 giờ sẽ sinh cảnh báo quá hạn cho từng đơn, vì vậy nên `./dung.sh reset` ngay trước giờ demo.

Chi tiết môi trường: [00-chuan-bi.md](../top30/00-chuan-bi.md).

<a id="luu-y"></a>

## Lưu ý trước khi chọn bảo vệ

- **Chưa đối chiếu đủ người.** Đến ngày 30/12/2026 vẫn chưa thấy sổ của Hoàng Quốc Đạt (SE_13), Đào Tiến Đạt (SE_15), Ngụy Hán Linh (SE_21b), Nguyễn Phi Hùng (SE_04), Lê Khánh Ngọc (SE_08) trên Drive.
- **Lỗi 30** gần với `DR03-01-04` của SE_19 (đơn có thật mà màn đối soát không tìm ra khi có hơn 20 đơn mới hơn khớp mã; họ không chọn bảo vệ). Hai triệu chứng khác nhau, nhưng nếu sửa cho màn này tra đúng nguyên mã thì cả hai cùng hết. Thầy có thể coi là cùng gốc.
- **Lỗi 34** cùng chủ đề cộng lặp với `DR-SE12-10`, khác màn, khác vai trò, khác hàm. Thầy có thể gộp.
- **Cả ba lỗi chưa có trong sổ.** Cần thêm dòng và gán mã trước khi bảo vệ. Số 30, 34, 37 là số tạm trong thư mục này.
- **Lỗi 37** chưa thấy ai báo ở màn này, nhưng kiểu "chỉ lấy trang đầu" đã có nhiều người báo ở màn khác: `DR-SE19-04` (đối soát, 20 đơn), `UR-SE01-08` (đối tác, 20 dòng, SE_01 chọn bảo vệ), `UR-SE07-03` (phản hồi của nhóm có nhắc 20 dòng) và `UR-SE09-15` trong sổ của mình. `UR-SE09-21` của mình cùng màn, cùng đoạn mã. Thầy có thể gộp theo kiểu lỗi.

## Lỗi thay thế

| Lỗi | Dùng khi | Điểm yếu |
|---|---|---|
| [01. Kho ngừng vẫn mời giao bù](../top30/01-UR02-B01-form-giao-bu-khi-kho-ngung.md) | Cần một lỗi đã có trong sổ (`202416182-UR02-B01-01`) | Cột **Chọn bảo vệ** đang ghi "Không" (bản tải ngày 30/12/2026). Máy chủ chặn đúng |
| [02. Bắt buộc nhập hạn bàn giao](../top30/02-UR02-B01-bat-buoc-han-ban-giao.md) | Cần một lỗi có câu chữ rõ (`UC-20` ghi "nếu có") | Điền đại một hạn là làm tiếp được. SE_06 (`UR04-B02-07`) cũng dẫn đúng câu này, dễ bị coi là trùng |

## Đã loại

- **"Chứng cứ bàn giao, chứng cứ mất hàng nhập xong không xem lại được":** xem được ở **Đơn hàng** → **Lịch sử thay đổi** → **Dữ liệu trước/sau**.
- **08, 09, 10, 14, 29:** đã nằm trong [top 5 cũ](../top5/README.md).
- **35 (đổi đơn vị, đơn nháp cũ vẫn xác nhận được):** đã bỏ khỏi bộ này.
- **33 (kết quả giao điền sẵn):** tài liệu không quy định, khó gọi là lỗi.
- **31, 32:** bỏ vì hệ thống từ chối đúng, chỉ thiếu thông tin trên màn hình.
- **36 (người soạn bị khóa mà điều phối không biết):** đã bỏ khỏi bộ này.
- **21:** đã bỏ khỏi bộ này; bản tái hiện vẫn ở [top 30](../top30/21-UR03-dieu-phoi-khong-co-danh-sach-nhiem-vu.md).
- **28:** đúng luồng nhưng nhiều bước, và app làm đúng như `BR-14` viết.
