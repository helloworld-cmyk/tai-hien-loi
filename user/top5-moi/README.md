# Top 5 mới: lỗi không trùng, nằm trên luồng nghiệp vụ, ít thao tác

Ba điều kiện chọn:

1. Không thấy ai khác báo trong sổ review của 10 người đã tải được.
2. Nằm trên luồng đơn hàng → giữ tồn → soạn hàng → bàn giao → giao, hoàn, giao bù.
3. Sau khi chạy script dựng dữ liệu, mỗi lỗi chỉ cần vài thao tác.

Cả năm lỗi đã được bấm lại từng bước trên bản demo cổng 25180, commit `f7e18da`. Mỗi file tự đủ để làm theo từ đầu.

| Hạng | Lỗi | Hậu quả | Vênh tài liệu đến mức nào | Trong sổ |
|---|---|---|---|---|
| 1 | [30. Gõ mã một đơn, đối soát mở đơn khác](1-loi-30-doi-soat-mo-nham-don.md) | Có thể giao bù hoặc đóng nhầm đơn | Không có câu trực tiếp. Dựa vào chữ trên màn hình và hậu quả | Chưa |
| 2 | [31. Không biết kho đã soạn xong chưa](2-loi-31-khong-thay-kho-soan-xong-chua.md) | Bấm bàn giao rồi mới biết chưa được | Có câu (`UC-25` bước 1), câu không nêu tên màn | Chưa |
| 3 | [32. Ô "Kho thay thế" không cho biết kho đủ hàng](3-loi-32-o-kho-thay-the-khong-cho-biet-du-hang.md) | Đổi kho bằng cách thử sai | Suy từ `UC-16`, `AC-16.3` | Chưa |
| 4 | [21. Không có danh sách nhiệm vụ kho](4-loi-21-khong-co-danh-sach-nhiem-vu.md) | Việc chưa ai nhận dễ bị bỏ quên | **Nói thẳng** (`UC-18` bước 1) | Có |
| 5 | [33. Kết quả giao điền sẵn, bấm một lần là chốt](5-loi-33-ket-qua-giao-dien-san-bam-mot-lan.md) | Ghi giao đủ nhầm, không sửa được | Không mâu thuẫn tài liệu, chỉ là lẽ thường | Chưa |

Bảng xếp theo hậu quả. Nếu thầy chấm theo tài liệu thì thứ tự chắc là 21, 31, 32, 30, 33.

## Dựng dữ liệu và đăng nhập

Mở Docker Desktop. Từ thư mục dự án `rv-cnpm`:

```sh
cd TAI_HIEN_LOI/user/moi-truong
./dung.sh moi      # xóa dữ liệu cũ, dựng bản còn lỗi, có sẵn đơn cho cả 5 lỗi
./dung.sh reset    # làm lại dữ liệu, giữ bản đang chạy
./dung.sh kq       # thêm một đơn mới để demo lại lỗi 33
```

Mở <http://localhost:25180>.

| Tài khoản | Mật khẩu | Dùng ở |
|---|---|---|
| `coordinator01` (điều phối viên) | `FulfillOps-Demo-2026!` | Cả năm lỗi |
| `warehouse01` (nhân viên kho) | `FulfillOps-Demo-2026!` | Bước đối chiếu của lỗi 21 và 31 |

Muốn demo cả năm lỗi trong một lượt, làm theo thứ tự trong bảng. Chỉ có hai chỗ đổi dữ liệu: ba bước chứng minh thêm ở lỗi 31 (kho đánh dấu sẵn sàng) và lỗi 33.

Chi tiết môi trường: [00-chuan-bi.md](../top30/00-chuan-bi.md).

<a id="luu-y"></a>

## Lưu ý trước khi chọn bảo vệ

- **Kém bộ cũ về độ nặng.** Ở lỗi 31 và 32 hệ thống từ chối đúng, dữ liệu không sai. Đây là lỗi giao diện trên luồng nghiệp vụ.
- **Chưa đối chiếu đủ người.** Thiếu sổ của Hoàng Quốc Đạt (SE_13), Đào Tiến Đạt (SE_15), Ngụy Hán Linh (SE_21b), Nguyễn Phi Hùng (SE_04), Lê Khánh Ngọc (SE_08).
- **Lỗi 30** gần với `DR03-01-04` của SE_19 (đơn có thật mà màn đối soát không tìm ra khi có hơn 20 đơn mới hơn khớp mã; họ không chọn bảo vệ). Hai triệu chứng khác nhau, nhưng nếu sửa cho màn này tra đúng nguyên mã thì cả hai cùng hết. Thầy có thể coi là cùng gốc.
- **Lỗi 31 và 21** cùng chủ đề "điều phối viên không thấy tiến độ kho", khác màn. Thầy có thể gộp.
- **Lỗi 30, 31, 32, 33 chưa có trong sổ.** Cần thêm dòng và gán mã trước khi bảo vệ. Số 30–33 là số tạm trong thư mục này.

## Lỗi thay thế

| Lỗi | Dùng khi | Điểm yếu |
|---|---|---|
| [01. Kho ngừng vẫn mời giao bù](../top30/01-UR02-B01-form-giao-bu-khi-kho-ngung.md) | Bỏ lỗi 33 vì không có căn cứ tài liệu. Lỗi này có `BR-06` và đã có trong sổ | Phải ngừng kho trước, bấm xong hệ thống vẫn từ chối đúng |
| [02. Bắt buộc nhập hạn bàn giao](../top30/02-UR02-B01-bat-buoc-han-ban-giao.md) | Cần một lỗi có câu chữ rõ (`UC-20` ghi "nếu có") | Điền đại một hạn là làm tiếp được. SE_06 (`UR04-B02-07`) cũng dẫn đúng câu này, nên lỗi 01 an toàn hơn |

## Đã loại

- **"Chứng cứ bàn giao, chứng cứ mất hàng nhập xong không xem lại được":** xem được ở **Đơn hàng** → **Lịch sử thay đổi** → **Dữ liệu trước/sau**.
- **08, 09, 10, 14, 29:** đã nằm trong [top 5 cũ](../top5/README.md).
- **28:** đúng luồng nhưng nhiều bước, và app làm đúng như `BR-14` viết.
