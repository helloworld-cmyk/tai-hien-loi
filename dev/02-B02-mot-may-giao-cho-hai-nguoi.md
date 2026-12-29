# B02. Một thiết bị được giao cho hai người cùng lúc

- **Finding ID:** `202416182-DR03-01-02` · **Mức:** L3 · **Chọn bảo vệ:** Có
- **Tài khoản:** `lan@` (chủ lều), `linh@` và `huy@` (người thuê)
- **Chuẩn bị:** `./dung.sh moi`
- **Thiết bị:** số 3, **Lều cắm trại 4 người**, chỉ có một cái.

**Lỗi:** người thứ nhất nhận lều mà chưa được ghi nhận trả, người thứ hai vẫn nhận tiếp được. Hệ thống ghi cả hai đang giữ cùng một cái lều.

## Các bước

### Vào trang Lều cắm trại 4 người từ trang chủ

1. Mở <http://localhost:4320>. Nếu chưa đăng nhập: bấm **Đăng nhập** ở góc trên bên phải, nhập `linh@gearloop.local`, mật khẩu `demo123` → **Đăng nhập**. App quay về trang chủ.
2. Ở thanh tab ngay dưới ô tìm kiếm, bấm **Tìm thiết bị**.

   ![Tab Tìm thiết bị trên trang chủ](anh/B02/00-trang-chu-tab-tim-thiet-bi.png)

3. Trang **Tin cho thuê** mở ra. Kéo xuống thẻ **Lều cắm trại 4 người** (danh mục **Cắm trại & Ngoài trời**, 90.000 ₫/ngày, 30% cọc, chủ đồ **Lan — đồ cắm trại**) rồi bấm vào thẻ. Trang chi tiết mở ra ở địa chỉ `http://localhost:4320/items/3`.

   ![Chọn Lều cắm trại 4 người](anh/B02/00-danh-sach-chon-lieu.png)

   Đường ngắn hơn: ở trang chủ bấm thẻ **Cắm trại & dã ngoại** (trang lọc sẵn chỉ còn đúng thẻ lều), hoặc gõ `lều` vào ô tìm kiếm trên đầu trang rồi bấm kính lúp. Cũng có thể bấm nút **Khám phá thiết bị** giữa trang chủ.

### Đơn 1: Linh đặt cho 10 ngày nữa nhưng nhận ngay hôm nay

1. `linh@` đang ở trang **Lều cắm trại 4 người** (nếu chưa, làm như mục trên). **Ngày bắt đầu** = hôm nay + 10, **Ngày kết thúc** = hôm nay + 11 → **Gửi yêu cầu đặt thuê**. Được đơn #1.

   ![Linh đặt](anh/B02/01-linh-dat-cho-10-ngay-sau.png)

2. `lan@` mở **Yêu cầu thuê** → **Duyệt đơn**.

   ![Lan duyệt](anh/B02/02-lan-duyet.png)

3. Vẫn ở **Yêu cầu thuê**, `lan@` bấm **Xem mã OTC & biên bản giao nhận** trên đơn #1 (đường dẫn `/bookings/1/handover`), đọc **Mã xác thực nhận đồ (OTC)**.

   ![Mã OTC](anh/B02/03-ma-otc-cua-don-1.png)

4. `linh@` mở **Đơn thuê của tôi** → bấm **Xác nhận nhận đồ** ở đơn #1 (đường dẫn `/bookings/1/handover`). Nhập mã OTC, **Thời điểm chụp ảnh thực tế** = bây giờ, chọn **Đạt (OK)** cho mọi mục, tải 1 ảnh → **Xác nhận nhận đồ**.

   ![Linh điền biên bản](anh/B02/04-linh-dien-bien-ban.png)

5. Đơn #1 sang **Đang thuê**, dù ngày thuê còn 10 ngày nữa mới tới.

   ![Đơn 1 đang thuê](anh/B02/05-don-1-dang-thue.png)

### Đơn 2: Huy đặt cho hôm nay và cũng nhận được

6. Bấm tên tài khoản ở góc trên bên phải → **Đăng xuất**, rồi đăng nhập `huy@gearloop.local` / `demo123`. Từ trang chủ, vào lại **Lều cắm trại 4 người** như mục đầu (bấm **Tìm thiết bị** → thẻ **Lều cắm trại 4 người**), đặt cùng cái lều: **Ngày bắt đầu** = hôm nay, **Ngày kết thúc** = ngày mai. `lan@` duyệt đơn #2 rồi bấm **Xem mã OTC & biên bản giao nhận** để đọc mã (trang `/bookings/2/handover`); `huy@` mở **Đơn thuê của tôi** → **Xác nhận nhận đồ** và lập biên bản như bước 4 của Đơn 1.

   Đơn #2 cũng sang **Đang thuê**.

   ![Đơn 2 cũng đang thuê](anh/B02/06-don-2-cung-dang-thue.png)

7. `lan@` mở **Yêu cầu thuê**: hai đơn **Đang thuê** cho một cái lều.

   ![Chủ đồ thấy hai đơn](anh/B02/07-chu-do-thay-hai-don-dang-thue.png)

8. Xem thẳng database:

   ```sh
   ./dung.sh don
   ```

   Hai dòng cùng `thiet_bi` = 3, cùng `status` = `PICKED_UP`.

## Vì sao đây là lỗi

Một cái lều, hai người cùng được ghi là đang giữ.

### Trái tài liệu

**1. Trách nhiệm bảo quản phải được ghi đúng.** [đặc tả US-010, dòng 864](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L864):

> Là Renter, tôi muốn xác nhận tình trạng sản phẩm và nhận được thiết bị khi bắt đầu phiên thuê, để trách nhiệm bảo quản và thời hạn thuê được ghi nhận chính xác từ đúng thời điểm.

Hệ thống ghi hai người cùng chịu trách nhiệm một cái lều, nên ít nhất một bản ghi sai.

**2. Nhận đồ là bắt đầu thuê thật.** [AC-010-01, dòng 870](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L870):

> chuyển trạng thái Booking B từ CONFIRMED sang PICKED_UP; ghi nhận thời điểm bắt đầu phiên thuê thực tế

Cả hai đơn đều có phiên thuê thực tế bắt đầu từ hôm nay, trên cùng một món đồ.

**3. Cấm hai lượt thuê giao nhau (căn cứ phụ).** [BR-005-01, dòng 381](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L381):

> Một Item không được phép tồn tại 2 Booking có khoảng thời gian thuê giao nhau khi trạng thái booking thuộc nhóm chiếm lịch (REQUESTED, CONFIRMED, PICKED_UP).

Theo ngày đặt thì hai đơn không giao nhau (một đơn 10 ngày nữa, một đơn hôm nay). Câu này chỉ đúng với ca lỗi nếu hiểu "khoảng thời gian thuê" là lúc thực sự giữ đồ, nên đừng nêu nó đầu tiên.

### Trái lẽ thường

Một `Item` là một món đồ thật. Schema không có trường số lượng, chỉ có một trường tình trạng. [schema.prisma, dòng 140](https://github.com/BTL-IT3180/gearloop/blob/10b1095/prisma/schema.prisma#L140):

> // tình trạng hiện tại của thiết bị

Một cái lều không thể nằm trong tay hai người cùng lúc. Khi có hỏng hóc thì dễ trừ cọc nhầm người (suy ra từ mã, chưa chạy thử).

### Nhóm có thể cãi gì

**"Không quy tắc nào cấm."** Đúng là không câu nào viết nguyên văn "một thiết bị chỉ một người giữ". E-R1 chỉ nói về lịch. [business-rules.md, dòng 21](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/requirements/business-rules.md?plain=1#L21):

> Không đặt chồng: một (Item, ngày) chỉ một dòng lịch

Trả lời: `PICKED_UP` là lời khẳng định người thuê đang giữ đồ. Hai lời khẳng định như vậy cho một món không thể cùng đúng.

## Nguyên nhân trong mã

Khi người thuê bấm **Xác nhận nhận đồ**, hệ thống chỉ kiểm tra **đơn đang xin nhận**: đúng người thuê chưa, đã duyệt chưa, mã OTC và biên bản có hợp lệ không. Nó không kiểm tra **cái lều** đã được trả về hay còn đang ở chỗ người khác.

Đoạn xét trạng thái nằm ở [condition-report.service.ts, dòng 685–687](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/server/services/condition-report.service.ts#L685-L687):

```ts
if (booking.status !== PICKUP_ALLOWED_SOURCE_STATUS) {
  throw new AppError("ERR-USR-016");
}
```

`booking` là đơn đang xin nhận, còn `PICKUP_ALLOWED_SOURCE_STATUS` là `APPROVED` (đã duyệt). Điều kiện này chỉ có nghĩa: đơn không ở trạng thái đã duyệt thì từ chối. Các đơn khác của cùng cái lều không được đọc tới.

Lúc Huy bấm nhận đơn #2:

| Câu hỏi | Trả lời |
|---|---|
| Đơn #2 đã được duyệt chưa? | Rồi |
| Mã OTC của đơn #2 đúng không? | Đúng |
| Biên bản hợp lệ không? | Hợp lệ |
| Đơn #1 đã trả lều chưa? | **Hệ thống không hỏi** |

Vì vậy đơn #2 chuyển sang `PICKED_UP`, trong khi đơn #1 cũng đang `PICKED_UP`.

### Vì sao lịch đặt không chặn được

Lịch đặt là bảng `CalendarDay`, trong đó mỗi thiết bị chỉ có một dòng cho mỗi ngày. Mỗi đơn giữ những ngày đã đặt:

- Đơn #1 của Linh giữ hôm nay + 10 và hôm nay + 11.
- Đơn #2 của Huy giữ hôm nay và ngày mai.

Hai đơn không trùng ngày nào nên lịch cho đặt cả hai. Lịch chỉ ghi lều được **hẹn** cho đơn nào vào ngày nào, không ghi lúc này ai đang **giữ** lều. Linh nhận sớm 10 ngày, nên lều đã rời tay chủ mà lịch hôm nay vẫn trống cho Huy đặt.

Database cũng không có ràng buộc nào cấm hai đơn của cùng một thiết bị cùng ở `PICKED_UP`. Mã đã không kiểm tra thì phía sau không còn gì chặn lại.

## Đã sửa thế nào

Commit `1b26793` ([patch](../../final-rv-202416182/dev-review/dr11/minh-chung/0003-fix-handover-kh-ng-cho-nh-n-m-t-thi-t-b-ang-l-t-thu-.patch)): trước khi giao, đếm đơn khác của cùng thiết bị đang `PICKED_UP` hoặc `RETURN_PENDING`.

```ts
const holders = await conditionReportRepository.countOtherItemHolders(tx, {
  itemId: booking.itemId,
  bookingId: booking.id,
});
if (holders > 0) {
  throw new AppError("ERR-SYS-002");
}
```

Đoạn này nằm trong transaction `SERIALIZABLE` sẵn có, nên hai người bấm nhận cùng một lúc cũng chỉ một người được.

### Diff từng file

Commit `1b26793`.

Cách đọc: `-` là dòng bỏ đi, `+` là dòng thêm vào. Cột số là số dòng trong file: dòng `-` tính theo file cũ, dòng còn lại tính theo file sau khi sửa. File cũ là bản giao nộp v2.0.0 (commit `10b1095`).

#### 1. [`src/server/repositories/condition-report.repository.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/server/repositories/condition-report.repository.ts)

Thêm hàm đếm đơn khác đang giữ cùng thiết bị. Thay đổi: `+` 11 dòng (dòng mới 116–126).

```diff
@@ -113,6 +113,17 @@
   113      });
   114    },
   115
+  116    /** Số lượt khác của cùng thiết bị còn đang giữ đồ (đã nhận, chưa ghi nhận trả). */
+  117    countOtherItemHolders(db: DbClient, params: { itemId: number; bookingId: number }) {
+  118      return db.booking.count({
+  119        where: {
+  120          itemId: params.itemId,
+  121          id: { not: params.bookingId },
+  122          status: { in: ["PICKED_UP", "RETURN_PENDING"] },
+  123        },
+  124      });
+  125    },
+  126
   127    findHandoverAuditLogs(db: DbClient = prisma, bookingId: number) {
   128      return db.auditLog.findMany({
   129        where: {
```

#### 2. [`src/server/services/condition-report.service.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/server/services/condition-report.service.ts)

Gọi hàm đó ngay sau bước xét trạng thái, còn người giữ thì từ chối. Thay đổi: `+` 10 dòng (dòng mới 689–698).

```diff
@@ -686,6 +686,16 @@
   686            throw new AppError("ERR-USR-016");
   687          }
   688
+  689          // Một thiết bị chỉ ở tay một người thuê: lượt trước chưa được ghi nhận trả thì chưa
+  690          // giao lượt này. Hai lượt nhận đồng thời do transaction SERIALIZABLE chặn.
+  691          const holders = await conditionReportRepository.countOtherItemHolders(tx, {
+  692            itemId: booking.itemId,
+  693            bookingId: booking.id,
+  694          });
+  695          if (holders > 0) {
+  696            throw new AppError("ERR-SYS-002");
+  697          }
+  698
   699          const verifiedOtc = verifyHandoverOtcForPhase({
   700            bookingId: booking.id,
   701            phase: "PICKUP",
```

Commit này còn thêm test trong `tests/`, không chép ở đây.

### Cho thầy xem bản đã sửa

`./dung.sh sua`, làm lại các bước của Đơn 1 và Đơn 2 (bước 1–6). Đến lúc `huy@` bấm **Xác nhận nhận đồ** thì bị từ chối, đơn #2 vẫn ở trạng thái đã duyệt.

![Bị từ chối](anh/B02/sua-08-bi-tu-choi.png)

### Kiểm thử trước và sau

```sh
./dung.sh test B02 truoc    # 2 failed | 9 passed (11)
./dung.sh test B02 sau      # 11 passed
```

Hai ca hỏng ở mã cũ: "không giao cho lượt sau khi lượt trước chưa được ghi nhận trả" và "hai lượt của cùng thiết bị nhận đồ đồng thời chỉ một lượt thành công".

## Thầy có thể hỏi

- **Ai lại nhận trước 10 ngày?** Đây là cách nhanh nhất để tái hiện. Trường hợp dễ gặp hơn: người trước đã trả đồ nhưng chủ đồ quên lập biên bản trả, người sau đến nhận.
- **Sao không cấm nhận trước ngày bắt đầu?** Không quy tắc nào cấm, và cấm vậy vẫn không chặn được trường hợp quên ghi trả.
- **Sao báo "xung đột dữ liệu"?** Dùng lại mã `ERR-SYS-002` vì [AGENTS.md](https://github.com/BTL-IT3180/gearloop/blob/10b1095/AGENTS.md?plain=1#L92) cấm tự thêm mã lỗi.
- **Cách chắc hơn?** Ràng buộc unique ngay trong database. Cần migration được duyệt, và dữ liệu đang sai phải dọn trước.
- **Hậu quả với tiền cọc?** Có thể trừ cọc nhầm người. Đây là suy ra từ code, chưa chạy thử.
- **Bản sửa có chữa dữ liệu đã sai không?** Không. Nó chỉ chặn phát sinh thêm.
