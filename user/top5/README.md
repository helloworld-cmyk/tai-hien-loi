# 5 lỗi nặng nhất cần sửa mã

Chọn từ 29 lỗi, chỉ lấy lỗi nằm trên luồng chính của app: đơn hàng → giữ tồn → soạn hàng → bàn giao → giao, hoàn, giao bù. Xếp theo ba câu hỏi: luồng có bị chặn không, tồn kho có bị kẹt hoặc sai không, người dùng có tự gỡ được trên giao diện không.

Cách sửa, diff và lệnh chạy: **[CACH-SUA.md](CACH-SUA.md)**. Mỗi file lỗi có mục **Vì sao đây là lỗi**, trích nguyên văn tài liệu, xếp theo thứ tự tài liệu, quy ước trong app, rồi lẽ thường.

| Hạng | Lỗi | Hậu quả | Căn cứ | Chọn bảo vệ |
|---|---|---|---|---|
| 1 | [09. Đơn quá hạn giao không lập được vận đơn](1-loi-09-don-qua-han-khong-lap-duoc-van-don.md) | Đơn trễ, kể cả lô giao bù, không gửi đi được mà tồn vẫn bị giữ | `AC-20.1`, `AC-24.2`. Mã làm theo tài liệu thiết kế Sprint 2, tài liệu Sprint 3 không có quy tắc đó | Có |
| 2 | [29. Ngừng kho rồi không ai nhận được hàng hoàn](2-loi-29-ngung-kho-khong-nhan-hoan-duoc.md) | Hàng về kho mà không nhập lại được, sổ tồn thiếu | Tài liệu nói thẳng: `BR-06`, `AC-23.1`, `UC-17` | Có |
| 3 | [08. Nhận hạn giao đã qua](3-loi-08-nhan-han-giao-da-qua.md) | Giữ tồn cho đơn không lập được vận đơn | Chủ yếu lẽ thường. Tài liệu không cấm ngày đã qua | Có |
| 4 | [10. Không kích hoạt lại được sản phẩm, kho](4-loi-10-khong-kich-hoat-lai-duoc.md) | Bấm nhầm một lần là mất sản phẩm hoặc kho khỏi mọi đơn mới | Tài liệu nói thẳng: `AC-07.1`, `BR-06` | Có |
| 5 | [14. Sản phẩm đã ngừng vẫn báo "Đủ hàng"](5-loi-14-bao-du-hang-voi-san-pham-da-ngung.md) | Được mời xác nhận rồi bị từ chối, không biết sản phẩm nào | Suy từ `BR-06`, `UC-15`, cộng lẽ thường | Có |

## Lỗi nặng nhưng không đưa vào

- [27. Hàng mất thì không giao bù được](../top30/27-UR05-B01-hang-mat-khong-giao-bu-duoc.md) và [28. Giao bù vẫn đi địa chỉ sai](../top30/28-UR05-B01-giao-bu-van-dia-chi-sai.md) đụng thẳng nghiệp vụ lõi, nhưng **mã làm đúng tài liệu** (`BR-23`, `BR-14`). Sửa mã trước khi nhóm đổi yêu cầu thì mã lại lệch tài liệu. Nếu thầy hỏi về 27, đây là lỗi yêu cầu nghiệp vụ, không phải lỗi người code.
- [01](../top30/01-UR02-B01-form-giao-bu-khi-kho-ngung.md): giao diện mời làm việc chắc chắn bị từ chối, nhưng máy chủ chặn đúng, dữ liệu không sai.
- [13](../top30/13-UR06-ngung-san-pham-dang-giao-khong-canh-bao.md) chỉ thiếu cảnh báo. [02](../top30/02-UR02-B01-bat-buoc-han-ban-giao.md) vẫn làm tiếp được bằng cách điền một hạn bàn giao.

## Lưu ý trước khi demo

Năm file lỗi ở đây mô tả mã **chưa sửa**. Áp bản sửa rồi build lại thì không tái hiện được nữa, kể cả trên bản demo cổng 25180. Xem mục [Xem trên trình duyệt](CACH-SUA.md#xem) để build lại bản còn lỗi.

Dựng dữ liệu và tài khoản: [00-chuan-bi.md](../top30/00-chuan-bi.md).
