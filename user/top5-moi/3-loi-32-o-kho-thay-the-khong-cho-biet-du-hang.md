# 32. Đổi kho: ô "Kho thay thế" không cho biết kho nào đủ hàng

Hạng 3 trong [top 5 mới](README.md). **Finding ID:** chưa có trong sổ · **Bản được review:** commit `f7e18da`

**Lỗi:** đổi kho cho đơn đã giữ hàng, ô chọn liệt kê mọi kho đang hoạt động, kể cả kho không có món đó. Chọn, gõ lý do, bấm xong mới biết không đủ.

**Mức căn cứ:** suy từ `UC-16`, `AC-16.3` và việc chính app lọc sẵn kho đủ hàng ở bước xác nhận đơn. Tài liệu không viết thẳng "ô chọn phải lọc".

**Đơn dùng để thử:** `th-32-doi-kho`, đang giữ 2 cái `th-sp-chung` ở `kho-hn-01`.

## Chuẩn bị

1. Mở Docker Desktop, chờ nó chạy xong.
2. Mở terminal tại thư mục dự án `rv-cnpm` rồi chạy:

   ```sh
   cd TAI_HIEN_LOI/user/moi-truong
   ./dung.sh moi
   ```

   Lệnh này xóa dữ liệu demo cũ, dựng bản đang được review (còn lỗi) và tạo sẵn đơn cho cả 5 lỗi. Demo đang chạy sẵn đúng bản đó và chỉ cần dữ liệu sạch thì chạy `./dung.sh reset`.
3. Mở <http://localhost:25180> bằng Chrome. Nếu đang đăng nhập tài khoản khác, bấm **Đăng xuất** ở góc trên bên phải.
4. Ở màn **Đăng nhập hệ thống**, gõ:
   - **Tên đăng nhập:** `coordinator01`
   - **Mật khẩu:** `FulfillOps-Demo-2026!`

   Bấm **Đăng nhập**. Góc trên bên phải hiện `coordinator01 · Điều phối viên`.

Ảnh chụp ở khung 1366×768. Mã vận đơn, mã lô và giờ trên máy bạn sẽ khác ảnh.

## Làm từng bước

### Phần A: đổi kho

**Bước 1.** Ở menu bên trái, bấm **Phân bổ & xử lý kho**.

**Bước 2.** Ở ô **Tìm theo mã đơn**, gõ `th-32-doi-kho`, bấm **Tìm đơn**.

**Bước 3.** Cuộn tới khung **Phân bổ lại trước bàn giao**. Ở ô **Lô đang giữ hàng**, chọn `kho-hn-01 · Kho Trung tâm Hà Nội`.

**Bước 4.** Mở ô **Kho thay thế**.

Thấy bốn kho: `kho-hcm-01`, `kho-th-00`, `kho-th-01`, `kho-th-05`. Chỉ có mã và tên, không ghi đủ hay thiếu. (Ảnh chụp ô ở dạng mở rộng.)

![Ô kho thay thế](anh/32/01-o-kho-thay-the.png)

**Bước 5.** Chọn `kho-th-00 · Kho thử chưa có hàng`. Ở ô **Lý do phân bổ lại**, gõ `Đổi kho gấp`.

**Bước 6.** Bấm **Phân bổ lại**.

Đầu trang hiện **"Kho không đủ tồn khả dụng cho toàn bộ lô."**

![Bấm rồi mới báo](anh/32/03-bam-moi-bao-thieu-hang.png)

### Phần B: cho thấy cả bốn kho đều không đủ

**Bước 7.** Ở menu bên trái, bấm **Kho & tồn kho**, rồi bấm lần lượt từng kho trong bốn kho trên.

| Kho | Có gì |
|---|---|
| `kho-hcm-01` | Chỉ `sp-keyboard-k2` và `sp-monitor-24` |
| `kho-th-00` | Chưa có mặt hàng nào |
| `kho-th-01` | Chỉ `th-sp-01` |
| `kho-th-05` | Chỉ `th-sp-29` |

Không kho nào có `th-sp-chung`, mà app vẫn mời chọn cả bốn.

![Kho th-00 không có hàng](anh/32/04-kho-th-00-khong-co-hang.png)

### Phần C: cùng app, lúc xác nhận đơn thì có lọc

**Bước 8.** Bấm **Đơn hàng**, gõ `th-30-1` vào ô tìm, bấm **Tìm kiếm**. Ở dòng **Nháp (DRAFT)** bấm **Chi tiết**.

**Bước 9.** Bấm **Kiểm tra khả năng đáp ứng**.

Thấy ô **Chọn kho đủ hàng** chỉ có `kho-hn-01`, và bên dưới ghi từng kho **Đủ hàng (ENOUGH)** hay **Chưa rõ tồn (UNKNOWN)**. **Đừng bấm Xác nhận và giữ hàng.**

![Đơn nháp có kiểm tra kho](anh/32/05-don-nhap-co-kiem-tra-kho.png)

## Mong đợi và thực tế

| | |
|---|---|
| **Mong đợi** | Ô **Kho thay thế** chỉ cho chọn kho đủ hàng, hoặc ghi đủ/thiếu cạnh từng kho |
| **Thực tế** | Liệt kê bốn kho không đủ hàng như thể chọn được, bấm xong mới báo |

**Làm lại:** không bước nào đổi dữ liệu (lần đổi kho bị từ chối), cứ làm lại.

<a id="vi-sao"></a>

## Mâu thuẫn với tài liệu

| Nguồn | Viết gì | App làm gì | Vênh ở đâu |
|---|---|---|---|
| `UC-16` nhánh 2, [DOC-02 dòng 510](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L510) | "`COORDINATOR` chọn phương án kho `active` mới **đáp ứng đủ lượng hàng của lô** kèm lý do phân bổ lại." | Đưa ra để chọn cả những kho không đáp ứng đủ, không cho biết kho nào đủ | Người dùng được giao việc chọn kho đủ hàng nhưng không được cho thông tin để chọn |
| `AC-16.3`, [DOC-02 dòng 527](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L527) | "Trước khi lô hàng được bàn giao thành công, `COORDINATOR` phân bổ lại được sang kho `active` đủ hàng trong một giao dịch nguyên tử (...)" | Chỉ biết kho đủ hay không sau khi bấm | Suy ra, câu này nói về kết quả chứ không nói về ô chọn |
| `UC-16` nhánh 1, [DOC-02 dòng 507](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L507) | "`COORDINATOR` tự chọn một kho `active` đáp ứng đủ **100% từng sản phẩm trong toàn bộ đơn** (...)" | Ở bước xác nhận, ô chọn chỉ có kho đủ (phần C) | Hai nhánh viết cùng kiểu, app lọc ở nhánh 1 mà không lọc ở nhánh 2 |

`active` là kho đang hoạt động.

Tài liệu còn một câu nói thẳng việc lọc, [DOC-02 dòng 521](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L521): "Giao diện chỉ cho chọn các kho `active` đáp ứng đủ 100% (`ENOUGH`)." Câu này viết cho thẻ **"Giữ hàng cho đơn lịch sử"**, **không phải** ô phân bổ lại. Chỉ dùng nó để cho thấy ý của nhóm, đừng nói ô này vi phạm câu đó.

**Chỗ app làm đúng:** `BR-15` ([DOC-01 dòng 286](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L286)) yêu cầu "... nếu kho mới không đủ hàng hoặc gặp lỗi thì phải **bảo toàn nguyên vẹn phương án và lượng tồn giữ cũ**." App giữ đúng phương án cũ.

**Lẽ thường:** không biết kho nào đủ thì phải thử từng kho, hoặc sang **Kho & tồn kho** tra từng nơi.

## Thầy có thể hỏi

- **"Hệ thống từ chối, dữ liệu không sai."** Đúng. Đây là lỗi giao diện bắt người dùng đoán.
- **"Muốn biết thì vào chi tiết đơn mà kiểm tra."** Đơn đã xác nhận không có nút **Kiểm tra khả năng đáp ứng**. Mở chi tiết `th-32-doi-kho` là thấy.
- **"Tài liệu đâu bắt lọc ô chọn."** Đúng, không có câu nào cho ô này. Em dựa vào `UC-16` nhánh 2 và cách chính app làm ở nhánh 1.

## Ảnh hưởng

Cần đổi kho gấp thì mất thời gian thử sai, càng nhiều kho càng lâu.
