# 21. Điều phối viên không xem được danh sách nhiệm vụ kho

Hạng 4 trong [top 5 mới](README.md). **Finding ID:** `202416182-UR03-B03-21` · **Bản được review:** commit `f7e18da`

**Lỗi:** muốn biết nhiệm vụ nào chưa ai nhận hay đang vướng thì phải chọn lần lượt từng đơn.

**Mức căn cứ:** tài liệu nói thẳng (`UC-18` bước 1). Đây là lỗi có câu chữ rõ nhất trong năm lỗi.

**Đơn dùng để thử:** `th-21-vuong` (kho báo sai lệch), `th-21-a`, `th-21-b`, `th-21-c` (chưa phân công).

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

**Bước 1.** Ở menu bên trái, bấm **Phân bổ & xử lý kho**.

Thấy khung **Đơn đã xác nhận** (ô tìm và ô chọn **Đơn hàng**), khung **Nhân viên kho**, khung **Lô phân bổ và nhiệm vụ**. Khung cuối chỉ có nhiệm vụ của một đơn đang chọn. Không có bảng nhiệm vụ.

![Chỉ có ô chọn đơn](anh/21/01-chi-co-o-chon-don.png)

**Bước 2.** Mở ô **Đơn hàng**.

Thấy toàn mã đơn. Không biết đơn nào chưa phân công, đơn nào đang vướng. (Ảnh chụp ô ở dạng mở rộng.)

![Danh sách chỉ có mã đơn](anh/21/02-danh-sach-chi-co-ma-don.png)

**Bước 3.** Chọn `th-21-a`, cuộn xuống **Lô phân bổ và nhiệm vụ**.

Thấy **Chờ phân công**, **Người phụ trách: Chưa phân công**. Muốn biết `th-21-b`, `th-21-c` thì phải chọn lại từng đơn.

**Bước 4.** Chọn `th-21-vuong`, cuộn xuống.

Thấy **Có sai lệch**, ghi chú **Thiếu 1 cái trên kệ**.

![Chọn đúng đơn mới thấy](anh/21/03-phai-chon-dung-don-moi-thay.png)

**Bước 5 (đối chiếu).** Bấm **Đăng xuất**. Đăng nhập `warehouse01` / `FulfillOps-Demo-2026!`. Ở menu bên trái bấm **Nhiệm vụ kho**.

Thấy **Nhiệm vụ của tôi**: danh sách các nhiệm vụ kèm trạng thái. Nhân viên kho có danh sách, điều phối viên là người phân công thì không.

![Nhân viên kho có danh sách](anh/21/05-thu-kho-co-danh-sach.png)

## Mong đợi và thực tế

| | |
|---|---|
| **Mong đợi** | Điều phối viên có bảng nhiệm vụ của mọi đơn: mã đơn, kho, trạng thái, người phụ trách, lọc được theo trạng thái |
| **Thực tế** | Chỉ xem được từng đơn một |

**Làm lại:** không bước nào đổi dữ liệu. Đăng xuất, đăng nhập lại `coordinator01` rồi làm từ bước 1.

<a id="vi-sao"></a>

## Mâu thuẫn với tài liệu

| Nguồn | Viết gì | App làm gì | Vênh ở đâu |
|---|---|---|---|
| `UC-18` bước 1, [DOC-02 dòng 566](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L566) | "`COORDINATOR` tra cứu **danh sách** và tiến độ các nhiệm vụ kho." | Không có danh sách nhiệm vụ cho điều phối viên. Phải chọn đơn rồi mới thấy nhiệm vụ của đơn đó | Bước đầu tiên của use case không làm được |
| `UC-18` mục tiêu, [DOC-02 dòng 562](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L562) | "Cho phép `COORDINATOR` phân công, chuyển giao nhiệm vụ soạn hàng và rà soát giải quyết các nhiệm vụ kho gặp vướng mắc (`BLOCKED`)." | Phân công và xử lý được, nhưng phải tự biết đơn nào cần xử lý | Suy ra: không tìm được việc vướng thì khó rà soát |

`BLOCKED` chính là nhãn **Có sai lệch** trên màn hình.

**Lẽ thường:** người điều phối cần biết việc nào chưa ai nhận. Có vài chục đơn thì không thể mở từng đơn.

## Thầy có thể hỏi

- **"Trang Thông báo có cảnh báo nhiệm vụ bị chặn mà."** Bấm **Thông báo** sẽ thấy: nội dung là một khối chữ với các mã dài kiểu `84770310-af10-…`, không có mã đơn. Nhiệm vụ chưa phân công chỉ lên cảnh báo khi quá 4 giờ ([DOC-02 dòng 834](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L834)).

  ![Thông báo chỉ có mã dài](anh/21/04-thong-bao-chi-co-ma-uuid.png)

- **"Màn Đơn hàng lọc được Có ngoại lệ."** Đó là danh sách đơn. Chọn **Có ngoại lệ** ra `th-21-vuong` và `th-28-dc`, không ghi đơn nào vướng ở kho, ai phụ trách, lý do gì. **Đang xử lý tại kho** liệt kê `th-21-a`, `th-32-doi-kho` và vài đơn khác, không cho biết đơn nào chưa phân công.

  ![Lọc đơn có ngoại lệ](anh/21/06-loc-don-co-ngoai-le.png)

- **"Tra từng đơn cũng là tra cứu."** `UC-18` viết "tra cứu danh sách ... các nhiệm vụ kho", tức danh sách nhiệm vụ, không phải danh sách đơn.

## Ảnh hưởng

Nhiệm vụ chưa phân công hoặc đang vướng dễ bị bỏ quên, đơn bị trễ.
