# B01. Lưu một cảnh báo tìm kiếm xong, khởi động lại là app tắt hẳn

- **Finding ID:** `202416182-DR01-KHAC-01` · **Mức:** L3 · **Chọn bảo vệ:** Có
- **Tài khoản:** `an@gearloop.local`
- **Chuẩn bị:** `./dung.sh moi`. Phải chạy lại ngay trước khi demo, vì lỗi chỉ xảy ra khi database **chưa có đơn thuê, sổ cọc và nhật ký** nào.

**Lỗi:** người thuê dùng đúng một tính năng bình thường (lưu cảnh báo "có thiết bị phù hợp thì báo tôi"). Lần khởi động sau, app thoát mã 1 và không lên lại, không ai vào được.

## Các bước

1. Đăng nhập `an@`, mở **Tìm thiết bị**. Ở ô **Nhận cảnh báo khi có thiết bị phù hợp mới**, nhập **Ngày nhận** và **Ngày trả** là hai ngày trong tương lai (dạng `dd/mm/yyyy`). Bấm ra ngoài để đóng lịch chọn ngày, tích ô **Tôi đồng ý lưu bộ lọc…**, bấm **Save alert · Lưu cảnh báo**.

   ![Lưu cảnh báo](anh/B01/01-luu-canh-bao.png)

2. Thấy dòng **Đã đăng ký theo dõi tìm kiếm cho ngày thuê …** là xong.

   ![Đã lưu](anh/B01/02-da-luu.png)

3. Khởi động lại app:

   ```sh
   ./dung.sh khoi-dong-lai
   ```

   Kết quả: `App KHÔNG lên: container thoát mã 1`.

4. Tải lại trình duyệt: không kết nối được.

   ![App không lên](anh/B01/03-sau-khi-khoi-dong-lai.png)

5. Xem lý do:

   ```sh
   ./dung.sh nhat-ky 25
   ```

   ```text
   → Xoá dữ liệu cũ ...
   Seed thất bại: PrismaClientKnownRequestError:
   Foreign key constraint violated on the constraint: `SavedSearchAlert_renterId_fkey`
       at async wipe (/app/src/db/seed.ts:43:3)
   ```

Muốn app chạy lại để demo tiếp: `./dung.sh moi`.

## Vì sao đây là lỗi

- **Kỳ vọng:** lưu cảnh báo xong, khởi động lại app vẫn lên và cảnh báo của `an@` vẫn còn.
- **Thực tế:** app thoát mã 1, không ai vào được cho tới khi có người xóa cảnh báo hoặc bỏ database.

Database từ chối lệnh xóa user khi user còn cảnh báo là làm đúng việc bảo vệ dữ liệu. Chỗ sai nằm ở seed: nó gọi lệnh xóa đó dù database đã có dữ liệu nghiệp vụ, rồi lỗi làm cả container không khởi động được. Cụ thể:

1. **Thao tác gây lỗi là thao tác hợp lệ.** Lưu cảnh báo là tính năng có thật trong bản giao nộp: có ô chọn ngày, ô đồng ý, nút **Save alert**, gửi `POST /api/saved-search-alerts` ([route.ts, dòng 21–31](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/app/api/saved-search-alerts/route.ts#L21-L31)) và được trả `201`. `an@` chỉ làm đúng theo giao diện, không sửa database, không nhập gì lạ.

2. **Hậu quả là cả app chết, không riêng tính năng cảnh báo.** Seed nằm trên đường khởi động container, chạy trước khi app mở cổng và trước `npm run start`. Seed lỗi thì app không bao giờ được chạy: mọi người, mọi trang, kể cả đăng nhập, đều không vào được. Một người thuê lưu một bộ lọc làm cả dịch vụ ngừng hoạt động.

3. **Lỗi lặp mãi, không tự khỏi.** Transaction seed lỗi thì rollback toàn bộ, nên dòng cảnh báo vẫn nằm nguyên trong database. Lần khởi động sau seed gặp đúng tình trạng cũ và lỗi lại. Trong lúc app không lên thì không có cách nào vào sửa từ giao diện.

4. **Seed đi ngược điều kiện an toàn của chính nó.** Seed chỉ được phép xóa và nạp lại dữ liệu mẫu khi database chưa có dữ liệu nghiệp vụ; có dữ liệu nghiệp vụ thì bỏ qua, exit 0. Cảnh báo tìm kiếm là dữ liệu do người thuê tạo, có khóa ngoại tới `User`, `Category`, `Item`, `Notification`, nên thuộc đúng loại phải giữ. Vậy mà seed coi database là rỗng rồi đi xóa.

5. **Đây là hậu quả của việc đổi schema mà quên code dùng schema.** Hai bảng cảnh báo mới thêm khóa ngoại trỏ vào các bảng mà `wipe()` xóa, còn `seed.ts` vẫn giữ danh sách bảng cũ. Không phải ca hiếm hay dữ liệu bẩn: bản mới cài chưa có đơn thuê là trạng thái mặc định, chỉ cần một cảnh báo rồi khởi động lại là dính.

### Trái tài liệu

**1. Seed phải chạy lại được.** [README.md, dòng 243](https://github.com/BTL-IT3180/gearloop/blob/10b1095/README.md?plain=1#L243):

> Seed idempotent (bỏ qua nếu đã có dữ liệu nghiệp vụ).

Tiêu chí nghiệm thu GL-109 ghi rõ hơn, [sprint-1.md, dòng 52–53](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/sprints/sprint-1.md?plain=1#L52-L53):

> `npm run db:seed` idempotent: 6 users, 3 categories, 4 items, 240 ngày
>
> Chạy được khi boot Docker và chạy lại không lỗi

Ở đây lần khởi động thứ hai thì seed lỗi và thoát mã 1.

**2. Seed phải giữ dữ liệu nghiệp vụ và không được làm app đứng.** [setup.md, dòng 152](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/guides/setup.md?plain=1#L152):

> Docker tự lo: lệnh khởi động container chạy `migrate deploy` rồi seed trước khi mở cổng app.

[setup.md, dòng 153](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/guides/setup.md?plain=1#L153):

> Seed giữ dữ liệu nghiệp vụ: trước khi wipe, seed kiểm tra `Booking`, `DepositLedger`, `AuditLog`; còn dữ liệu ở bất kỳ bảng nào thì bỏ qua và exit 0 để app tiếp tục chạy.

Và [setup.md, dòng 38](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/guides/setup.md?plain=1#L38):

> Container tự chạy migration và nạp dữ liệu mẫu ở lần khởi động đầu tiên (seed giữ dữ liệu nghiệp vụ — xem mục 8).

Seed chạy trước khi mở cổng, nên seed lỗi thì không ai vào được. Cảnh báo là dữ liệu nghiệp vụ, nên đáng lẽ phải được giữ chứ không phải để seed chết vì nó.

### Trái quy ước của nhóm

[AGENTS.md, dòng 129](https://github.com/BTL-IT3180/gearloop/blob/10b1095/AGENTS.md?plain=1#L129):

> Khi schema thay đổi, phải xem xét migration, ảnh hưởng đến dữ liệu, code sử dụng schema và `docs/architecture/database-design.md`.

Seed là code sử dụng schema. PR #389 (commit `8716ed4`) thêm hai bảng cảnh báo, sửa `schema.prisma`, migration, `database-design.md` và `api-contract.md`, nhưng không sửa `src/db/seed.ts` (cũng không sửa ghi chú trong `Dockerfile` và `setup.md`).

### Trái lẽ thường

Lưu một bộ lọc để nhận thông báo không đáng làm sập cả dịch vụ. Seed là bước nạp dữ liệu mẫu cho demo, không phải thứ được quyền coi dữ liệu người dùng là lỗi khiến app không khởi động được.

### Nhóm có thể cãi gì

**"setup.md ghi seed chỉ kiểm ba bảng, mã làm đúng vậy."** Đúng: câu ở dòng 153 chỉ kể `Booking`, `DepositLedger`, `AuditLog`. Nhưng câu đó viết ngày 12/11, trước khi có bảng cảnh báo (PR #389 merge ngày 19/12), và chính câu đó nói "còn dữ liệu ở bất kỳ bảng nào thì bỏ qua". Trả lời: phép đếm ba bảng chỉ là cách cài đặt lúc chưa có bảng mới; mục đích "giữ dữ liệu nghiệp vụ" và "để app tiếp tục chạy" ghi ngay trong câu thì không đạt.

**"Cảnh báo tìm kiếm (US-014) chưa được duyệt."** [backlog.md, dòng 101](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/backlog.md?plain=1#L101):

> Giữ US-014 ngoài phạm vi v2; không thêm bảng cảnh báo và không sửa `Notification_code_valid_check`

Trả lời: tính năng vẫn nằm trong bản giao nộp v2.0.0, người dùng bấm được, và nó làm sập cả app. Bản đã giao vẫn phải chạy được.

**"Seed chỉ dùng cho demo, không phải production."** [Dockerfile, dòng 14–22](https://github.com/BTL-IT3180/gearloop/blob/10b1095/Dockerfile#L14-L22) build production (`npm run build`) rồi chạy `npm run db:seed && npm run start` mỗi lần container khởi động; [docker-compose.yml, dòng 23](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docker-compose.yml#L23) đặt `NODE_ENV: production`. Đường chạy Docker mà chính setup.md hướng dẫn có seed ở mỗi lần khởi động, nên đây là lỗi của đường chạy được tài liệu hóa, không phải của môi trường thử nghiệm.

## Nguyên nhân trong mã

Mỗi lần container khởi động, [Dockerfile, dòng 22](https://github.com/BTL-IT3180/gearloop/blob/10b1095/Dockerfile#L22) chạy một dây lệnh nối bằng `&&`:

```sh
npx prisma migrate deploy && npm run db:seed && npm run start
```

(Bản gốc còn nhánh `if [ -d prisma/migrations ]`; bản giao nộp có thư mục `prisma/migrations` nên đi nhánh `migrate deploy`. Lệnh sau chỉ chạy khi lệnh trước trả mã 0.)

Chuỗi sự kiện khi `an@` đã lưu cảnh báo:

1. **Database lúc đó:** `Booking`, `DepositLedger`, `AuditLog` đều 0 dòng; `SavedSearchAlert` có 1 dòng với `renterId` trỏ tới user `an@gearloop.local`.

2. **Seed đếm ba bảng** ([seed.ts, dòng 322–333](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/db/seed.ts#L322-L333)):

   ```ts
   const [bookings, ledger, audits] = await Promise.all([
     tx.booking.count(), tx.depositLedger.count(), tx.auditLog.count(),
   ]);
   if (bookings > 0 || ledger > 0 || audits > 0) {
     console.log("Skip seed: existing booking/ledger/audit data is preserved.");
     return;
   }
   await seed(tx);
   ```

   Cả ba bằng 0 nên seed không bỏ qua; nó gọi `seed(tx)`, và `seed()` gọi [`wipe()`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/db/seed.ts#L24-L45) ngay đầu.

3. **`wipe()` xóa theo danh sách viết tay** ([seed.ts, dòng 24–45](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/db/seed.ts#L24-L45)): `notification`, `damageClaim`, …, `item`, `pickupPoint`, …, `category`, `user`, `policySetting`. Danh sách không có `SavedSearchAlert` vì bảng này ra đời sau.

4. **Tới `tx.user.deleteMany()` (dòng 43):** PostgreSQL thấy dòng cảnh báo vẫn trỏ `renterId` tới user `an@` qua khóa ngoại `SavedSearchAlert_renterId_fkey`, đặt `ON DELETE RESTRICT` ([migration.sql, dòng 40](https://github.com/BTL-IT3180/gearloop/blob/10b1095/prisma/migrations/20261219120000_add_saved_search_alerts/migration.sql#L40); [schema.prisma, dòng 470](https://github.com/BTL-IT3180/gearloop/blob/10b1095/prisma/schema.prisma#L470)) → chặn lệnh xóa. Prisma ném `PrismaClientKnownRequestError` (P2003), stack trỏ `wipe (/app/src/db/seed.ts:43:3)`.

   Tùy cảnh báo mà khóa ngoại chặn có thể khác: cảnh báo có chọn danh mục thì `category.deleteMany()` (dòng 42) đã vướng `SavedSearchAlert_categoryId_fkey` trước; đã có lượt gửi thông báo (`SavedSearchAlertDelivery`) thì `notification.deleteMany()` (dòng 26) hoặc `item.deleteMany()` (dòng 39) vướng khóa ngoại tương ứng. Ca B01 để trống danh mục và chưa có lượt gửi nên lỗi rơi vào `user.deleteMany()`.

5. **Transaction rollback:** mọi lệnh xóa bị hủy, database trở về đúng như trước khi seed (cảnh báo còn nguyên). `.catch` in `Seed thất bại:` rồi `process.exit(1)` ([seed.ts, dòng 335–340](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/db/seed.ts#L335-L340)).

6. **Container thoát mã 1:** vì `&&`, `npm run start` không chạy. Lần khởi động sau lặp lại từ bước 2 với đúng dữ liệu cũ, nên seed lỗi mãi.

Gốc lỗi: `seed.ts` dùng hai danh sách bảng viết tay — một danh sách để quyết định bỏ qua (3 bảng) và một danh sách để xóa (19 bảng) — trong khi PR #389 thêm hai bảng mới có khóa ngoại tới các bảng bị xóa. PR đó sửa `schema.prisma` và migration nhưng không sửa `seed.ts`.

Nói ngắn: **PR #389 thêm hai bảng cảnh báo mà không sửa seed.**

Vì vậy, thêm `tx.savedSearchAlert.deleteMany()` vào `wipe()` không phải cách sửa đúng: app sẽ lên nhưng mỗi lần khởi động lại xóa mất cảnh báo người thuê đã lưu. Cảnh báo phải được tính vào điều kiện bỏ qua, giống `Booking`, `DepositLedger`, `AuditLog`.

## Đã sửa thế nào

Commit `f48060d` trên nhánh `dr11/fix-auto-release` ([patch](../../final-rv-202416182/dev-review/dr11/minh-chung/0002-fix-seed-kh-ng-wipe-khi-c-c-nh-b-o-t-m-ki-m-l-u.patch)): đếm thêm bảng cảnh báo.

```diff
-    const [bookings, ledger, audits] = await Promise.all([
-      tx.booking.count(), tx.depositLedger.count(), tx.auditLog.count(),
+    const [bookings, ledger, audits, alerts] = await Promise.all([
+      tx.booking.count(), tx.depositLedger.count(), tx.auditLog.count(), tx.savedSearchAlert.count(),
     ]);
-    if (bookings > 0 || ledger > 0 || audits > 0) {
+    if (bookings > 0 || ledger > 0 || audits > 0 || alerts > 0) {
```

### Diff từng file

Commit `f48060d`.

Cách đọc: `-` là dòng bỏ đi, `+` là dòng thêm vào. Cột số là số dòng trong file: dòng `-` tính theo file cũ, dòng còn lại tính theo file sau khi sửa. File cũ là bản giao nộp v2.0.0 (commit `10b1095`).

#### 1. [`src/db/seed.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/db/seed.ts)

Đếm thêm cảnh báo tìm kiếm trước khi quyết định có xóa dữ liệu hay không. Thay đổi: `-` 4 dòng (dòng cũ 324–325, 327–328); `+` 6 dòng (dòng mới 324–327, 329–330).

```diff
@@ -321,11 +321,13 @@
   321
   322  async function main() {
   323    await prisma.$transaction(async (tx) => {
-  324      const [bookings, ledger, audits] = await Promise.all([
-  325        tx.booking.count(), tx.depositLedger.count(), tx.auditLog.count(),
+  324      // Cảnh báo tìm kiếm trỏ khóa ngoại tới User/Category/Item/Notification và là dữ liệu do
+  325      // Renter tạo: còn cảnh báo thì không được wipe.
+  326      const [bookings, ledger, audits, alerts] = await Promise.all([
+  327        tx.booking.count(), tx.depositLedger.count(), tx.auditLog.count(), tx.savedSearchAlert.count(),
   328      ]);
-  327      if (bookings > 0 || ledger > 0 || audits > 0) {
-  328        console.log("Skip seed: existing booking/ledger/audit data is preserved.");
+  329      if (bookings > 0 || ledger > 0 || audits > 0 || alerts > 0) {
+  330        console.log("Skip seed: existing booking/ledger/audit/saved-search data is preserved.");
   331        return;
   332      }
   333      await seed(tx);
```

Commit này còn sửa câu comment trong `Dockerfile`, một đoạn trong `docs/guides/setup.md` và `tests/seed.test.ts`. Ba chỗ đó không đổi cách app chạy nên không chép ở đây.

### Cho thầy xem bản đã sửa

`./dung.sh sua`, rồi làm lại bước 1–3. App lên bình thường, `./dung.sh nhat-ky` có dòng `Skip seed: existing booking/ledger/audit/saved-search data is preserved.`

![Bản đã sửa vẫn vào được](anh/B01/sua-03-sau-khi-khoi-dong-lai.png)

### Kiểm thử trước và sau

```sh
./dung.sh test B01 truoc    # 1 failed | 6 passed (7)
./dung.sh test B01 sau      # 7 passed
```

Ca hỏng ở mã cũ là `saved-search-alert`.

### Quay lại bản có lỗi

Xem bản sửa xong, muốn roll back về bản giao nộp v2.0.0 thì chạy:

```sh
./dung.sh moi
```

Lệnh này xóa sạch database demo rồi dựng lại app từ image `taihien-dr-app:v2.0.0` (tag `v2.0.0`, commit `10b1095`). `./dung.sh dang-chay` phải hiện `image=taihien-dr-app:v2.0.0`; bản sửa là `image=taihien-dr-app:sua`.

Database mới sạch nên app lên bình thường, chưa có lỗi. Muốn thấy app tắt lại thì làm lại bước 1 rồi bước 3.

## Thầy có thể hỏi

- **Sao phải là database chưa có đơn thuê?** Có đơn, sổ cọc hoặc nhật ký thì seed bỏ qua ngay, không chạy tới `wipe()`.
- **Vậy ngoài thực tế có gặp không?** Gặp ở bản mới cài, chưa có giao dịch: một người lưu cảnh báo, server khởi động lại (deploy, mất điện) là tắt. Khi đã có đơn thuê đầu tiên thì không còn gặp.
- **Sao không cho `wipe()` xóa luôn bảng cảnh báo?** App sẽ lên được, nhưng cảnh báo người dùng đã lưu bị mất.
- **Sao chỉ đếm `SavedSearchAlert`, không đếm `SavedSearchAlertDelivery`?** Mỗi dòng delivery bắt buộc trỏ tới một cảnh báo qua `alertId`, nên có delivery thì chắc chắn có cảnh báo và điều kiện `alerts > 0` đã bỏ qua seed từ trước, không bao giờ tới `wipe()`.
