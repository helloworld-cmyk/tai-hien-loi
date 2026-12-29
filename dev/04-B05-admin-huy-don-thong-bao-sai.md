# B05. Admin hủy đơn, cả hai bên nhận thông báo sai

- **Finding ID:** `202416182-DR08-KHAC-07` · **Mức:** L2 · **Chọn bảo vệ:** Có
- **Tài khoản:** `an@` (người thuê), `mai@` (chủ đồ), `admin@` (Admin)
- **Chuẩn bị:** `./dung.sh moi`
- **Chưa sửa.** Cuối file có hướng sửa đề xuất.

**Lỗi:** Admin hủy khẩn cấp một đơn đã duyệt. Người thuê được báo "Chủ thiết bị đã hủy đơn thuê… Bạn đã nhận Voucher 10%" trong khi không có voucher nào. Chủ đồ được báo "Người thuê đã hủy đơn thuê". Cả hai đều sai.

## Các bước

1. Ở cửa sổ ẩn danh, `an@` mở <http://localhost:4320/items/1>, chọn ngày bắt đầu là hôm nay + 5, ngày kết thúc hôm nay + 6, bấm **Gửi yêu cầu đặt thuê**. Ghi lại số đơn (database sạch thì là #1).

2. Ở cửa sổ thường, `mai@` mở <http://localhost:4320/requests>, bấm **Duyệt đơn**. Sau đó đăng xuất `mai@`.

3. Vẫn ở cửa sổ thường, đăng nhập `admin@gearloop.local` (mật khẩu `demo123`). Bấm `Cmd + Option + J`, dán đoạn dưới (Chrome bắt gõ `allow pasting` ở lần đầu). Số đơn khác 1 thì sửa lại trong đường dẫn.

   ```js
   const r = await fetch('/api/admin/bookings/1/cancel', { method: 'POST', headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ reason: 'Thiết bị lỗi pin, có nguy cơ cháy nổ' }) });
   const j = await r.json();
   console.log(r.status, j.data ? 'voucherIssued = ' + j.data.voucherIssued : j.error);
   ```

   ```text
   200 voucherIssued = false
   ```

   Phải dùng Console vì Admin hủy đơn mới chỉ có API, giao diện chưa có nút.

4. `an@` mở <http://localhost:4320/notifications>. Thông báo nói **chủ thiết bị** hủy và **đã tặng voucher 10%**.

   ![Người thuê được báo chủ đồ hủy và được voucher](anh/B05/01-nguoi-thue-bi-bao-chu-do-huy.png)

5. `an@` mở <http://localhost:4320/vouchers>. Ví trống.

   ![Ví voucher trống](anh/B05/02-vi-voucher-trong.png)

6. Đăng xuất `admin@`, đăng nhập lại `mai@`, mở <http://localhost:4320/notifications>. Chủ đồ được báo **người thuê** đã hủy.

   ![Chủ đồ được báo người thuê hủy](anh/B05/03-chu-do-bi-bao-nguoi-thue-huy.png)

7. Đối chứng, để thầy thấy câu thông báo đó vốn dành cho ca nào: `an@` đặt thêm một đơn (hôm nay + 10 đến + 11), `mai@` **Duyệt đơn** rồi bấm **Hủy đơn đã duyệt**. `an@` nhận y câu ở bước 4, lần này ví có voucher thật.

   ![Chủ đồ hủy thì có voucher thật](anh/B05/04-doi-chung-chu-do-huy-thi-co-voucher.png)

Muốn demo lại: `./dung.sh moi`.

## Vì sao đây là lỗi

Thông báo nói sai người hủy và báo có một voucher không tồn tại.

### Trái tài liệu

**1. Mỗi mã thông báo có nghĩa riêng.** [api-contract.md, dòng 423–424](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/architecture/api-contract.md?plain=1#L423-L424):

> | NTF-005 | Người thuê hủy | Chủ thiết bị |
>
> | NTF-006 | Chủ thiết bị hủy | Người thuê |

Đặc tả [Phụ lục B3, dòng 1854–1855](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L1854-L1855) ghi y như vậy. Admin hủy thì không phải người thuê hủy, cũng không phải chủ đồ hủy.

**2. Voucher chỉ đi với việc chủ đồ hủy.** [E-R5, dòng 25](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/requirements/business-rules.md?plain=1#L25):

> Owner hủy Booking `CONFIRMED` trước giờ nhận ⇒ ghi hoàn tiền thuê mô phỏng 100% + RELEASE 100% cọc + voucher 10% một lần cho lượt đặt tiếp theo của Renter + 1 strike cho Owner

**3. Chính sách Admin hủy.** [e4-f2-t1-policy-decisions.md, dòng 221](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/e4-f2-t1-policy-decisions.md?plain=1#L221):

> mặc định **không** strike Owner và **không** cấp voucher; chỉ khi Admin chọn `faultParty = OWNER` thì áp dụng như Owner hủy (strike + voucher 10%).

Theo chính câu này, ca demo không được cấp voucher, nên câu "Bạn đã nhận Voucher 10%" là sai.

### Trái quy ước của nhóm

Mã thông báo cho Admin hủy vốn chưa được chốt. [e4-f2-t1-policy-decisions.md, dòng 224](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/e4-f2-t1-policy-decisions.md?plain=1#L224):

> dùng lại `NTF-005`/`NTF-006` hay thêm mã mới (cần migration)
>
> Đến khi duyệt, **không** triển khai API này.

Tôi không thấy chỗ nào trong docs ghi câu hỏi này (Q-A1) đã được duyệt, nhưng PR #370 vẫn triển khai và dùng lại mã. [AGENTS.md, dòng 43](https://github.com/BTL-IT3180/gearloop/blob/10b1095/AGENTS.md?plain=1#L43):

> không triển khai dựa trên giả định chưa được xác nhận.

### Trái lẽ thường

Người thuê tưởng chủ đồ bỏ kèo, chủ đồ tưởng người thuê đổi ý. Cả hai thông báo đều không cho biết Admin hủy vì lý do an toàn.

### Nhóm có thể cãi gì

**"Sơ đồ đã ghi Admin hủy phát NTF-005 / NTF-006."** Đúng là có. [activity-booking-cancellation.puml, dòng 68](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/architecture/diagrams/activity-booking-cancellation.puml#L68):

> and emit notification (NTF-005 / NTF-006)

Trả lời: sơ đồ chỉ nêu mã, không đổi nghĩa của mã trong hợp đồng API. Cũng trong sơ đồ đó, nhánh này không cấp voucher, mà nội dung `NTF-006` lại nói đã nhận voucher.

## Nguyên nhân trong mã

Hàm ghi hậu quả của việc Admin hủy [mượn lại hai mã thông báo có sẵn](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/server/services/booking/booking-effects.ts#L297-L309):

```ts
await emitNotification(tx, { userId: params.renterId, code: "NTF-006", ... });
await emitNotification(tx, { userId: params.ownerId,  code: "NTF-005", ... });
```

Hai mã này có [nội dung viết riêng](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/lib/notifications.ts#L203-L216) cho ca khác:

- `NTF-006` là "Chủ thiết bị đã hủy đơn thuê", luôn kèm câu "Bạn đã nhận Voucher 10%".
- `NTF-005` là "Người thuê đã hủy đơn thuê".

Admin hủy thì chỉ cấp voucher khi khai `faultParty: "OWNER"`. Đoạn gọi ở bước 3 không khai, nên không có voucher nhưng câu "đã nhận" vẫn hiện.

## Hướng sửa đề xuất

1. Thêm hai mã thông báo riêng cho Admin hủy, một gửi người thuê, một gửi chủ đồ. Nội dung nói rõ Admin hủy, chỉ nhắc voucher khi có cấp thật. Cần thêm migration vì database có ràng buộc `CHECK` danh sách mã.
2. Sửa test để so nội dung thông báo.

### Diff đề xuất

**Đây là đề xuất:** chưa commit, chưa chạy typecheck hay test. Bản demo vẫn là bản chưa sửa.

Cách đọc: `-` là dòng bỏ đi, `+` là dòng thêm vào. Cột số là số dòng trong file: dòng `-` tính theo file cũ, dòng còn lại tính theo file sau khi sửa. File cũ là bản giao nộp v2.0.0 (commit `10b1095`).

#### 1. [`src/server/services/booking/booking-effects.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/server/services/booking/booking-effects.ts)

Admin hủy thì phát hai mã mới, không mượn mã của người thuê và chủ đồ nữa. Thay đổi: `-` 2 dòng (dòng cũ 299, 306); `+` 2 dòng (dòng mới 299, 306).

```diff
@@ -296,14 +296,14 @@
   296
   297    await emitNotification(tx, {
   298      userId: params.renterId,
-  299      code: "NTF-006",
+  299      code: "NTF-015",
   300      bookingId: params.bookingId,
   301      itemId: params.itemId,
   302    });
   303
   304    await emitNotification(tx, {
   305      userId: params.ownerId,
-  306      code: "NTF-005",
+  306      code: "NTF-016",
   307      bookingId: params.bookingId,
   308      itemId: params.itemId,
   309    });
```

#### 2. [`src/lib/notifications.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/lib/notifications.ts)

Khai báo hai mã và viết nội dung; chỉ nhắc voucher khi đơn có voucher thật. Thay đổi: `-` 1 dòng (dòng cũ 6); `+` 24 dòng (dòng mới 6, 23–24, 64, 218–237).

```diff
@@ -3,7 +3,7 @@
     3  import { formatDay, formatVnd } from "./format";
     4
     5  /**
-    6   * 13 mã sự kiện thông báo đang kích hoạt (12 mã B3 + NTF-014 cho US-014).
+    6   * 15 mã sự kiện thông báo đang kích hoạt (12 mã B3, NTF-014 cho US-014, NTF-015/016 cho Admin hủy).
     7   * NTF-004 bị loại theo Q3 (không triển khai trạng thái EXPIRED).
     8   */
     9  export const ACTIVE_NOTIFICATION_CODES = [
@@ -20,6 +20,8 @@
    20    "NTF-012",
    21    "NTF-013",
    22    "NTF-014",
+   23    "NTF-015",
+   24    "NTF-016",
    25  ] as const;
    26
    27  export type NotificationCode = (typeof ACTIVE_NOTIFICATION_CODES)[number];
@@ -59,6 +61,7 @@
    61    totalVnd: number;
    62    depositVnd: number;
    63    rentalRefundPolicyVnd: number;
+   64    voucherIssued?: { id: number } | null;
    65    claims?: readonly {
    66      id: number;
    67      status: ClaimStatus;
@@ -212,6 +215,26 @@
   215        message = booking
   216          ? `Tiền thuê đủ điều kiện hoàn (mô phỏng): ${formatVnd(booking.rentalRefundPolicyVnd)}. Bạn đã nhận Voucher 10% cho đơn thuê tiếp theo.`
   217          : `Chủ thiết bị đã hủy đơn thuê "${itemTitle}".`;
+  218        break;
+  219      }
+  220      case "NTF-015": {
+  221        title = "Quản trị viên đã hủy đơn thuê";
+  222        message = booking
+  223          ? `Quản trị viên đã hủy đơn thuê "${itemTitle}" (${dateRange}) vì lý do an toàn. Tiền thuê đủ điều kiện hoàn (mô phỏng): ${formatVnd(booking.rentalRefundPolicyVnd)}.`
+  224          : `Quản trị viên đã hủy đơn thuê "${itemTitle}".`;
+  225        if (booking && booking.depositVnd > 0) {
+  226          message += " GearLoop đã hoàn lại tiền cọc cho bạn.";
+  227        }
+  228        if (booking?.voucherIssued) {
+  229          message += " Bạn đã nhận Voucher 10% cho đơn thuê tiếp theo.";
+  230        }
+  231        break;
+  232      }
+  233      case "NTF-016": {
+  234        title = "Quản trị viên đã hủy đơn thuê";
+  235        message = booking
+  236          ? `Quản trị viên đã hủy đơn thuê "${itemTitle}" (${dateRange}) của ${booking.renter.fullName} vì lý do an toàn.`
+  237          : `Quản trị viên đã hủy đơn thuê "${itemTitle}".`;
   238        break;
   239      }
   240      case "NTF-007": {
```

#### 3. [`src/server/repositories/notification.repository.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/server/repositories/notification.repository.ts)

Đọc thêm voucher được cấp từ đơn. Thay đổi: `+` 1 dòng (dòng mới 30).

```diff
@@ -27,6 +27,7 @@
    27        totalVnd: true,
    28        depositVnd: true,
    29        rentalRefundPolicyVnd: true,
+   30        voucherIssued: { select: { id: true } },
    31        claims: {
    32          orderBy: [{ resolvedAt: { sort: "desc", nulls: "last" } }, { id: "asc" }],
    33          take: 1,
```

#### 4. [`src/lib/notification-events.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/lib/notification-events.ts)

Đặt tên loại sự kiện cho hai mã. Thay đổi: `+` 2 dòng (dòng mới 21–22).

```diff
@@ -18,6 +18,8 @@
    18    "NTF-012": "locked",
    19    "NTF-013": "suspended",
    20    "NTF-014": "matched",
+   21    "NTF-015": "adminCancelledForRenter",
+   22    "NTF-016": "adminCancelledForOwner",
    23  } as const satisfies Record<NotificationCode, string>;
    24
    25  export function notificationKind(code: NotificationCode) {
```

#### 5. [`src/features/notifications/NotificationRow.tsx`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/features/notifications/NotificationRow.tsx)

Nhãn trên danh sách thông báo. Thay đổi: `+` 2 dòng (dòng mới 16–17).

```diff
@@ -13,6 +13,8 @@
    13    rejected: { label: "Bị từ chối", variant: "danger", icon: "close" },
    14    renterCancelled: { label: "Người thuê đã hủy", variant: "warning", icon: "calendar" },
    15    ownerCancelled: { label: "Chủ thiết bị đã hủy", variant: "warning", icon: "calendar" },
+   16    adminCancelledForRenter: { label: "Quản trị viên đã hủy", variant: "warning", icon: "calendar" },
+   17    adminCancelledForOwner: { label: "Quản trị viên đã hủy", variant: "warning", icon: "calendar" },
    18    pickup: { label: "Đã nhận đồ", variant: "info", icon: "box" },
    19    returned: { label: "Đã trả đồ", variant: "success", icon: "box" },
    20    refunded: { label: "Đã hoàn lại tiền cọc", variant: "success", icon: "shield" },
```

#### 6. [`src/features/notifications/NotificationDetail.tsx`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/features/notifications/NotificationDetail.tsx)

Tiêu đề và nội dung ở khung chi tiết. Thay đổi: `-` 1 dòng (dòng cũ 163); `+` 3 dòng (dòng mới 17–18, 165).

```diff
@@ -14,6 +14,8 @@
    14    rejected: "Chủ thiết bị đã từ chối đơn thuê",
    15    renterCancelled: "Người thuê đã hủy đơn thuê",
    16    ownerCancelled: "Chủ thiết bị đã hủy đơn thuê",
+   17    adminCancelledForRenter: "Quản trị viên đã hủy đơn thuê",
+   18    adminCancelledForOwner: "Quản trị viên đã hủy đơn thuê",
    19    pickup: "Người thuê đã nhận thiết bị",
    20    returned: "Chủ thiết bị đã xác nhận trả đồ",
    21    refunded: "Đã hoàn lại tiền cọc",
@@ -160,7 +162,7 @@
   162          {booking ? (
   163            <>
   164              <BookingDetails booking={booking} />
-  163              {(kind === "claimResolved" || kind === "ownerCancelled") && <p>{item.message}</p>}
+  165              {(kind === "claimResolved" || kind === "ownerCancelled" || kind === "adminCancelledForRenter" || kind === "adminCancelledForOwner") && <p>{item.message}</p>}
   166              {kind === "request" && !item.isActionable && (
   167                <p className="text-[var(--color-status-warning)]">
   168                  {pending
```

#### 7. `prisma/migrations/20261228000000_add_admin_cancel_notification_codes/migration.sql`

Cho ràng buộc `CHECK` của database nhận hai mã mới. Thay đổi: file mới, `+` 21 dòng.

```diff
@@ -0,0 +1,21 @@
+    1  -- Cho phép NTF-015, NTF-016 (Admin hủy khẩn cấp)
+    2  ALTER TABLE "Notification" DROP CONSTRAINT "Notification_code_valid_check";
+    3  ALTER TABLE "Notification" ADD CONSTRAINT "Notification_code_valid_check" CHECK (
+    4      "code" IN (
+    5          'NTF-001',
+    6          'NTF-002',
+    7          'NTF-003',
+    8          'NTF-005',
+    9          'NTF-006',
+   10          'NTF-007',
+   11          'NTF-008',
+   12          'NTF-009',
+   13          'NTF-010',
+   14          'NTF-011',
+   15          'NTF-012',
+   16          'NTF-013',
+   17          'NTF-014',
+   18          'NTF-015',
+   19          'NTF-016'
+   20      )
+   21  );
```

Khi làm thật còn phải thêm hai dòng vào bảng mã trong `docs/architecture/api-contract.md` và sửa `tests/notifications.test.ts` (đang đòi đúng 13 mã). `AGENTS.md` yêu cầu được duyệt trước khi thêm mã hoặc migration.

## Thầy có thể hỏi

- **Giao diện không có nút thì có tính là lỗi không?** Có. Route này nằm trong [hợp đồng API](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/architecture/api-contract.md?plain=1#L219) và chạy được trên bản giao nộp. Cứ Admin dùng là hai bên nhận tin sai.
- **Tiền có sai không?** Không. Cọc hoàn đủ 100%. Cái sai là thông báo: nói sai người hủy và hứa một voucher không tồn tại.
- **Khai `faultParty: "OWNER"` thì hết lỗi không?** Người thuê có voucher thật, nhưng chủ đồ vẫn nhận "Người thuê đã hủy đơn thuê".
