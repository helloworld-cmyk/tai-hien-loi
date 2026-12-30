# 31. Màn vận đơn và đối soát không cho biết kho đã soạn xong chưa

Hạng 2 trong [top 5 mới](README.md). **Finding ID:** chưa có trong sổ · **Bản được review:** commit `f7e18da`

**Lỗi:** muốn biết bàn giao được chưa thì phải bấm thử. Màn đối soát chỉ ghi lô "Đang giữ hàng", không nói lô đó chờ phân công, đang soạn hay đã xong.

**Mức căn cứ:** màn đối soát có câu tài liệu gần như nói thẳng (`UC-25` bước 1). Màn vận đơn phải suy từ `UC-21` cộng lẽ thường.

**Đơn dùng để thử:** `th-31-chua-soan` (đã lập vận đơn, kho chưa soạn) và `th-31-bu` (lô giao bù kho đang soạn).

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

### Phần A: màn vận đơn

**Bước 1.** Ở menu bên trái, bấm **Vận đơn và bàn giao**.

**Bước 2.** Cuộn xuống khung **Danh sách vận đơn & bàn giao nguyên lô**. Ở ô **Tìm mã vận đơn / đơn / đối tác**, gõ `th-31-chua-soan`. Danh sách lọc ngay, không cần bấm nút.

Thấy chi tiết vận đơn ở bên phải, trạng thái **Nháp**. Không có dòng nào ghi kho đã soạn đến đâu.

**Bước 3.** Ở ô **Chứng cứ bàn giao**, gõ `BB-01`.

Thấy nút **Xác nhận bàn giao nguyên lô** sáng lên, tức là app đang mời bấm. Cả khung vẫn không nói gì về kho.

![Không có trạng thái kho](anh/31/01-van-don-khong-co-trang-thai-kho.png)

**Bước 4.** Bấm **Xác nhận bàn giao nguyên lô**.

Chỗ đang đứng không thấy gì đổi.

**Bước 5.** Cuộn lên đầu trang. Lúc này mới thấy **"Công việc kho chưa sẵn sàng bàn giao."**

![Bấm rồi mới báo](anh/31/02-bam-moi-bao-chua-san-sang.png)

### Phần B: màn đối soát

**Bước 6.** Ở menu bên trái, bấm **Đối soát giao hàng**. Gõ `th-31-bu` vào ô **Mã đơn hàng hoặc ID**, bấm **Tải đối soát**.

**Bước 7.** Bấm dòng **Chi tiết từng lô (2)**.

Thấy lô gốc ghi **Đã xuất kho**, lô giao bổ sung chỉ ghi **Đang giữ hàng**.

![Không có trạng thái nhiệm vụ](anh/31/03-doi-soat-khong-co-trang-thai-nhiem-vu.png)

### Phần C: đối chiếu xem app có biết trạng thái đó không

**Bước 8.** Ở menu bên trái, bấm **Phân bổ & xử lý kho**. Ở ô **Đơn hàng**, chọn `th-31-bu`. Cuộn xuống **Lô phân bổ và nhiệm vụ**.

Thấy lô 2 cái đang ở **Đang soạn**, người phụ trách `warehouse01`. App biết, nhưng hai màn ở phần A và B không hiện.

![Bên phân bổ mới thấy](anh/31/04-ben-phan-bo-moi-thay.png)

## Mong đợi và thực tế

| | |
|---|---|
| **Mong đợi** | Màn vận đơn và màn đối soát ghi trạng thái nhiệm vụ kho của từng lô. Kho chưa báo sẵn sàng thì nút bàn giao mờ đi, kèm lý do |
| **Thực tế** | Không màn nào ghi. Nút bàn giao vẫn sáng, bấm xong mới bị từ chối, và câu báo nằm ngoài tầm nhìn |

**Làm lại:** phần A, B, C không đổi dữ liệu (app từ chối bàn giao), cứ làm lại.

<a id="vi-sao"></a>

## Mâu thuẫn với tài liệu

| Nguồn | Viết gì | App làm gì | Vênh ở đâu |
|---|---|---|---|
| `UC-25` bước 1, [DOC-02 dòng 775](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L775) | "`COORDINATOR` rà soát số lượng đã giao thành công, số lượng còn thiếu của từng sản phẩm và **trạng thái của mọi phân bổ, nhiệm vụ kho, vận đơn** và hàng hoàn liên quan." | Màn đối soát chỉ có số lượng và trạng thái lô. Không có trạng thái nhiệm vụ kho | Một trong những thứ tài liệu bắt rà soát không có trên màn dùng để rà soát rồi đóng đơn |
| `UC-21` điều kiện trước, [DOC-02 dòng 644](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L644) | "... nhiệm vụ kho của lô đã đạt trạng thái `READY`; ..." | Màn vận đơn không cho biết điều kiện này đạt chưa | Suy ra: điều kiện để bấm nút mà người bấm không nhìn thấy |
| `UC-20` bước 1, [DOC-02 dòng 621](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L621) | "... (vận đơn có thể được chuẩn bị trước khi nhiệm vụ kho đạt `READY`)." | Có vận đơn nháp, không kèm trạng thái kho | Thấy có vận đơn không suy ra được hàng đã sẵn sàng |

`READY` là trạng thái kho đã soạn xong, chờ bàn giao.

**Chỗ app làm đúng, đừng báo nhầm:**

- `AC-21.1` ([DOC-02 dòng 662](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L662)): "Hệ thống từ chối xác nhận bàn giao nếu nhiệm vụ kho chưa đạt trạng thái `READY`, ..." App có từ chối. Lỗi là không báo trước.
- Màn chi tiết đơn gộp "đang soạn" với "chờ bàn giao" là theo đúng `UC-13` ([DOC-02 dòng 418](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L418)): "Số lượng đang soạn và chờ bàn giao."

**Lẽ thường:** đối tác đang đứng chờ lấy hàng thì điều phối viên phải biết trước, không phải sau khi bấm.

## Thầy có thể hỏi

- **"Hệ thống chặn đúng rồi, lỗi gì?"** Dữ liệu không sai. Lỗi ở chỗ người dùng không có thông tin để quyết định, và `UC-25` bước 1 bắt họ rà soát thông tin đó.
- **"Tài liệu đâu bắt hiện trên màn này."** Đúng, `UC-25` không nêu tên màn. Nhưng đây là màn đối soát và đóng đơn, đúng việc của `UC-25`.
- **"Chi tiết đơn có Tiến độ xử lý mà."** Ở đó chỉ có con số gộp theo sản phẩm, "Đang soạn/chờ 2". Kho soạn xong rồi nó vẫn ghi y như vậy.

  ![Tiến độ xử lý của đơn chưa soạn](anh/31/05-tien-do-xu-ly-th-31-chua-soan.png)

  Muốn chứng minh tại chỗ thì làm thêm ba bước dưới đây. Ba bước này **đổi dữ liệu**, nên làm sau cùng.

  1. **Đăng xuất**, đăng nhập `warehouse01` / `FulfillOps-Demo-2026!`. Bấm **Nhiệm vụ kho**, tìm thẻ `th-31-bu` đang ghi **Đang soạn**, bấm **Đánh dấu sẵn sàng**. Thẻ chuyển sang **Sẵn sàng bàn giao**.
  2. **Đăng xuất**, đăng nhập lại `coordinator01`. Vào **Đơn hàng**, tìm `th-31-bu`, bấm **Chi tiết**, bấm **Tiến độ xử lý**: vẫn **"Đang soạn/chờ 2"**.
  3. Mở lại **Đối soát giao hàng** như bước 6–7: lô giao bổ sung vẫn **Đang giữ hàng**.

  ![Kho đã xong mà vẫn ghi đang soạn/chờ](anh/31/06-kho-da-xong-ma-van-ghi-dang-soan-cho.png)

  Xong thì chạy `./dung.sh reset`.

- **"Lọc đơn Đang xử lý tại kho là biết."** Bộ lọc đó ở màn **Đơn hàng**, tính theo cả đơn, không theo từng lô hay vận đơn.

## Ảnh hưởng

Điều phối viên phải sang màn phân bổ, tìm từng đơn, rồi quay lại bàn giao.
