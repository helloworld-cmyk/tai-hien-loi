# 33. Kết quả giao điền sẵn "đủ", bấm một lần là chốt

Hạng 5 trong [top 5 mới](README.md). **Finding ID:** chưa có trong sổ · **Bản được review:** commit `f7e18da`

**Lỗi:** ô **Khách nhận** điền sẵn đủ số đã bàn giao. Bấm **Xác nhận kết quả** một lần, không hỏi lại, đơn thành "Đã giao đủ" và không sửa được.

**Mức căn cứ:** chỉ là lẽ thường. **Không mâu thuẫn với câu nào trong tài liệu.** Đây là lỗi yếu căn cứ nhất trong năm lỗi.

**Đơn dùng để thử:** `th-33-kq`, đã bàn giao 5 cái, đang chờ kết quả.

## Chuẩn bị

1. Mở Docker Desktop, chờ nó chạy xong.
2. Mở terminal tại thư mục dự án `rv-cnpm` rồi chạy:

   ```sh
   cd TAI_HIEN_LOI/user/moi-truong
   ./dung.sh moi
   ```

   Lệnh này xóa dữ liệu demo cũ, dựng bản đang được review (còn lỗi) và tạo sẵn đơn cho cả 5 lỗi. Demo đang chạy sẵn đúng bản đó và chỉ cần dữ liệu sạch thì chạy `./dung.sh reset`.

   Mỗi đơn chỉ ghi kết quả được **một lần**. Muốn demo lại thì xem mục **Làm lại**.

3. Mở <http://localhost:25180> bằng Chrome. Nếu đang đăng nhập tài khoản khác, bấm **Đăng xuất** ở góc trên bên phải.
4. Ở màn **Đăng nhập hệ thống**, gõ:
   - **Tên đăng nhập:** `coordinator01`
   - **Mật khẩu:** `FulfillOps-Demo-2026!`

   Bấm **Đăng nhập**. Góc trên bên phải hiện `coordinator01 · Điều phối viên`.

Ảnh chụp ở khung 1366×768. Mã vận đơn, mã lô và giờ trên máy bạn sẽ khác ảnh.

## Làm từng bước

**Bước 1.** Ở menu bên trái, bấm **Vận đơn và bàn giao**.

**Bước 2.** Cuộn xuống khung **Danh sách vận đơn & bàn giao nguyên lô**. Ở ô **Tìm mã vận đơn / đơn / đối tác**, gõ `th-33-kq`.

Thấy vận đơn trạng thái **Đã bàn giao**.

**Bước 3.** Cuộn xuống **Ghi kết quả giao hàng**.

Thấy **Đã bàn giao 5**, ô **Khách nhận** đã điền sẵn **5**. Cột lý do bị khuất, phải kéo ngang mới thấy.

![Ô số lượng điền sẵn](anh/33/01-o-so-luong-dien-san.png)

**Bước 4.** Không gõ gì, bấm **Xác nhận kết quả** đúng một lần.

Không có hộp hỏi lại. Form biến mất, vận đơn chuyển sang **Đã có kết quả**.

![Bấm một lần là ghi](anh/33/02-bam-mot-lan-la-ghi.png)

**Bước 5.** Cuộn lên đầu trang, thấy **"Đã ghi kết quả giao hàng."**

![Thông báo đã ghi](anh/33/03-thong-bao-da-ghi.png)

**Bước 6.** Bấm **Đối soát giao hàng**, gõ `th-33-kq`, bấm **Tải đối soát**.

Thấy **Đã giao đủ**: đặt 5, đã giao 5, còn thiếu 0. Không có nút sửa kết quả.

![Đã giao đủ](anh/33/04-doi-soat-da-giao-du.png)

## Mong đợi và thực tế

| | |
|---|---|
| **Mong đợi** | Ô **Khách nhận** để trống cho người dùng tự nhập, hoặc hỏi lại "Ghi khách nhận đủ 5? Sau khi xác nhận không sửa được." |
| **Thực tế** | Điền sẵn 5, một cú bấm là ghi vĩnh viễn |

**Làm lại:** trong terminal (đang ở `TAI_HIEN_LOI/user/moi-truong`) chạy:

```sh
./dung.sh kq
```

Lệnh in ra, ví dụ, `Đơn mới chờ ghi kết quả: th-33-kq-120009`. Tải lại trang rồi làm lại từ bước 1, gõ **đúng mã mới, đủ cả đuôi số** ở bước 2 và 6. Hoặc chạy `./dung.sh reset` để về `th-33-kq`.

<a id="vi-sao"></a>

## Đối chiếu với tài liệu

Tài liệu **không quy định** giá trị điền sẵn hay hộp xác nhận, nên không nói được app sai tài liệu. Các câu dưới đây chỉ cho thấy vì sao bấm nhầm là hết đường sửa.

| Nguồn | Viết gì | App làm gì |
|---|---|---|
| `BR-21`, [DOC-01 dòng 336](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L336) | "... mỗi vận đơn chỉ có đúng một kết quả giao hàng cuối cùng hợp lệ (chống ghi trùng kết quả)." | Làm đúng: không ghi lại được |
| `AC-22.3`, [DOC-02 dòng 696](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L696) | "Hệ thống từ chối (...) chống ghi nhận kết quả cuối cùng hai lần cho cùng một vận đơn." | Làm đúng |

**Lẽ thường:**

- Thao tác không đảo được thì không nên chọn sẵn đáp án "thành công".
- Giao thiếu mà bấm nhầm thì đơn thành giao đủ: không giao bù được, không đóng thiếu được, kho cũng không nhận lại phần chưa giao.

**So với chỗ khác trong app:** vào **Kho & tồn kho**, bấm **Vô hiệu hóa** ở dòng `kho-hn-01` thì app hỏi lại: "Kho còn tồn hoặc nghiệp vụ đang xử lý. (...) Tiếp tục?" Bấm **Hủy** (Cancel) để không đổi gì. Ngừng kho thì app hỏi lại, còn ghi kết quả giao, việc không đảo được, thì không.

## Thầy có thể hỏi

- **"Tài liệu đâu bắt hỏi lại."** Đúng, không có. Em báo theo lẽ thường.
- **"Đây là giả lập (`UC-22`), không phải dữ liệu thật."** Kết quả giả lập vẫn đổi trạng thái đơn và quyết định hàng có được nhận lại kho không. Đây là điểm yếu nhất của lỗi.
- **"Điền sẵn cho nhanh, đa số là giao đủ."** Điền sẵn được, nhưng khi đó nên hỏi lại một câu vì không sửa được.

Nếu không muốn bảo vệ lỗi chỉ dựa vào lẽ thường, đổi sang một lỗi thay thế trong [README](README.md#luu-y).

## Ảnh hưởng

Số khách nhận bị ghi sai vĩnh viễn, phần hàng thực tế chưa giao không còn đường nhập lại.
