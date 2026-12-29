# B07. Biên bản nhận đồ chấp nhận ảnh "chụp từ năm 2020"

- **Finding ID:** `202416182-DR07-KHAC-08` · **Mức:** L2 · **Chọn bảo vệ:** Có
- **Tài khoản:** `linh@` (người thuê), `lan@` (chủ lều)
- **Chuẩn bị:** `./dung.sh moi`
- **Chưa sửa.** Cuối file có hướng sửa đề xuất.

**Lỗi:** giờ chụp ảnh trong biên bản do người thuê tự gõ. Gõ 01/01/2020 vẫn được nhận và hiện ra như bằng chứng cho cả hai bên.

## Các bước

1. `linh@` đặt <http://localhost:4320/items/3> từ hôm nay đến ngày mai. `lan@` duyệt, đọc mã OTC ở `/bookings/1/handover`.

2. `linh@` mở `/bookings/1/handover`. Ở ô **Thời điểm chụp ảnh thực tế** nhập `08:00 01/01/2020`. Nhập mã OTC, chọn **Đạt (OK)**, tải 1 ảnh.

   ![Nhập giờ năm 2020](anh/B07/01-nhap-gio-chup-nam-2020.png)

3. Bấm **Xác nhận nhận đồ**. Biên bản được nhận, đơn sang **Đang thuê**.

   ![Được chấp nhận](anh/B07/02-bien-ban-duoc-chap-nhan.png)

4. Biên bản đã khóa ghi: **Thời điểm chụp ảnh: 08:00 01/01/2020**, bên cạnh giờ xác nhận là hôm nay.

   ![Biên bản ghi năm 2020](anh/B07/03-bien-ban-ghi-anh-chup-nam-2020.png)

5. `lan@` mở cùng đường dẫn cũng thấy năm 2020.

   ![Chủ đồ cũng thấy](anh/B07/04-chu-do-cung-thay-nam-2020.png)

### Đối chứng: giờ tương lai thì bị chặn

Làm trước bước 3, hoặc trên một đơn mới: đặt giờ chụp là **một tiếng nữa** rồi chọn ảnh. Form báo ngay "Thời điểm chụp ảnh không được vượt quá hiện tại quá 10 phút."

![Giờ tương lai bị chặn](anh/B07/05-gio-tuong-lai-bi-chan.png)

Vậy hệ thống chỉ kiểm một phía.

## Vì sao đây là lỗi

Ảnh khai chụp từ năm 2020 được nhận làm bằng chứng tình trạng lúc giao đồ hôm nay.

### Trái tài liệu

**1. Dấu thời gian phải xác thực (căn cứ mạnh nhất).** [AC-010-06, dòng 889–890](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L889-L890):

> **When:** Renter tải lên tệp ảnh bị lỗi định dạng, vượt quá dung lượng quy định hoặc ảnh không có thông tin dấu thời gian xác thực;
>
> **Then:** Hệ thống từ chối nhận ảnh, yêu cầu chụp/tải lại ảnh hợp lệ và không cho phép bấm xác nhận nhận đồ.

Giờ do người thuê tự gõ thì không phải giờ xác thực.

**2. Ảnh phải là ảnh hiện trạng.** [BR-010-02, dòng 894](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L894):

> ảnh chụp hiện trạng có dấu thời gian (timestamp)

**3. Ảnh dùng làm căn cứ trừ cọc.** [AC-010-04, dòng 882](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L882):

> dữ liệu này trở thành căn cứ pháp lý đối trừ khi trả đồ để bảo vệ Renter không bị trừ cọc oan

**4. Bug log ghi đã kiểm cả hai phía.** [bug log, BUG-S3-01, dòng 11](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/testing/bug-log-sprint-3.md?plain=1#L11):

> `capturedAt` do client gửi được kiểm tra trong ±10 phút
>
> **Đã xác minh / Pass trên CI**

Mã chỉ chặn phía tương lai (+10 phút), không chặn phía quá khứ.

### Trái lẽ thường

Đơn mới tạo hôm nay, còn ảnh khai chụp từ năm 2020. Ảnh có trước đơn thuê thì không cho biết tình trạng đồ lúc giao.

### Nhóm có thể cãi gì

**"Chỉ cần chặn giờ tương lai, đã ghi trong tài liệu."** [api-contract.md, dòng 166](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/architecture/api-contract.md?plain=1#L166):

> `capturedAt` ISO-8601 hợp lệ (không vượt quá hiện tại + 10 phút)

[e4-f2-t1-policy-decisions.md, dòng 165](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/e4-f2-t1-policy-decisions.md?plain=1#L165):

> `capturedAt` do trình duyệt gửi, chỉ kiểm độ lệch tương lai — chấp nhận là hạn chế của MVP (không phải bằng chứng pháp lý).

Trả lời:

- Tài liệu e4-f2-t1 còn ghi **CHỜ DUYỆT**, còn AC-010-06 nằm trong đặc tả và không gắn nhãn đề xuất.
- "Không phải bằng chứng pháp lý" trái với "căn cứ pháp lý" ở AC-010-04.
- Câu hỏi Q7 đã đóng, nhưng [câu chốt](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/backlog.md?plain=1#L89) chỉ nói số ảnh, URL ảnh và checklist, không nhắc dấu thời gian.

## Nguyên nhân trong mã

[condition-report.ts, dòng 139–161](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/lib/validation/condition-report.ts#L139-L161) chỉ từ chối giờ tương lai, không có giới hạn phía quá khứ:

```ts
if (ms > now.getTime() + MAX_CAPTURE_FUTURE_SKEW_MS) {
  return "Thời điểm chụp ảnh không được vượt quá hiện tại quá 10 phút.";
}

return null;
```

Cả form và server dùng chung hàm này. Server cũng không đọc thông tin EXIF trong ảnh.

## Hướng sửa đề xuất

- Chặn thêm phía quá khứ, đúng con số ±10 phút bug log đã ghi.
- Hoặc bỏ ô cho người dùng gõ, server tự đóng dấu giờ lúc nhận ảnh.

### Diff đề xuất

**Đây là đề xuất:** chưa commit, chưa chạy typecheck hay test. Bản demo vẫn là bản chưa sửa. Đi theo gạch đầu dòng thứ nhất: chặn cả giờ quá khứ, lệch tối đa 10 phút.

Cách đọc: `-` là dòng bỏ đi, `+` là dòng thêm vào. Cột số là số dòng trong file: dòng `-` tính theo file cũ, dòng còn lại tính theo file sau khi sửa. File cũ là bản giao nộp v2.0.0 (commit `10b1095`).

#### 1. [`src/lib/validation/condition-report.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/lib/validation/condition-report.ts)

Form và server dùng chung hàm này nên cả hai cùng chặn. Nhãn lỗi lúc tải ảnh được tách riêng cho giờ quá khứ. Thay đổi: `+` 6 dòng (dòng mới 11, 160–162, 220–221).

```diff
@@ -8,6 +8,7 @@
     8    "image/png",
     9  ] as const;
    10  export const MAX_CAPTURE_FUTURE_SKEW_MS = 10 * 60 * 1000;
+   11  export const MAX_CAPTURE_PAST_SKEW_MS = 10 * 60 * 1000;
    12  export const HANDOVER_OTC_LENGTH = 6;
    13  export const MAX_HANDOVER_IDEMPOTENCY_KEY_LENGTH = 128;
    14
@@ -156,6 +157,9 @@
   157    if (ms > now.getTime() + MAX_CAPTURE_FUTURE_SKEW_MS) {
   158      return "Thời điểm chụp ảnh không được vượt quá hiện tại quá 10 phút.";
   159    }
+  160    if (ms < now.getTime() - MAX_CAPTURE_PAST_SKEW_MS) {
+  161      return "Thời điểm chụp ảnh không được sớm hơn hiện tại quá 10 phút.";
+  162    }
   163
   164    return null;
   165  }
@@ -213,6 +217,8 @@
   217      const label =
   218        typeof input.capturedAt !== "string" || !input.capturedAt.trim()
   219          ? "Dấu thời gian chụp ảnh thực tế"
+  220          : capturedAtError.includes("sớm hơn")
+  221            ? "Dấu thời gian chụp ảnh không sớm hơn hiện tại quá 10 phút"
   222          : capturedAtError.includes("10 phút")
   223            ? "Dấu thời gian chụp ảnh không vượt quá hiện tại quá 10 phút"
   224            : "Dấu thời gian chụp ảnh đúng định dạng";
```

#### 2. [`src/server/services/condition-report.service.ts`](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/server/services/condition-report.service.ts)

Khi trình duyệt gửi lại đúng yêu cầu cũ, không so giờ chụp với giờ hiện tại nữa. Thiếu chỗ này thì gửi lại sau hơn 10 phút sẽ bị báo lỗi dù đơn đã ghi nhận. Thay đổi: `-` 1 dòng (dòng cũ 300); `+` 2 dòng (dòng mới 300–301).

```diff
@@ -297,7 +297,8 @@
   297      const parsed = parseConditionReportInput(
   298        params.rawInput,
   299        params.booking.item.category.checklistItems,
-  300        params.now,
+  300        // Gửi lại cùng yêu cầu: giờ chụp đã được kiểm ở lần đầu, không so lại với giờ hiện tại.
+  301        new Date(String(readRawField(params.rawInput, "capturedAt"))),
   302      );
   303      const candidateFingerprint = computeHandoverRequestFingerprint({
   304        bookingId: params.booking.id,
```

Khi làm thật còn phải sửa câu về `capturedAt` trong `docs/architecture/api-contract.md` và rà các test đang dùng giờ chụp cố định. Form điền sẵn giờ lúc mở trang, nên ai điền quá 10 phút sẽ phải chọn lại giờ.

## Thầy có thể hỏi

- **Có giờ xác nhận của hệ thống rồi mà?** Có, và giờ đó đúng. Nhưng nó là giờ bấm nút, không phải giờ chụp. Người thuê vẫn đưa được một ảnh cũ và khai giờ tùy ý.
- **Sao chỉ L2?** Không mất dữ liệu, không chặn nghiệp vụ, và hai tài liệu của nhóm chấp nhận hạn chế này. Hậu quả là khi tranh chấp thì mốc thời gian không tin được.
- **Chặn ±10 phút là hết gian lận?** Không. Ảnh vẫn có thể là ảnh cũ, chỉ là không khai lùi giờ được nữa. Muốn chắc hơn phải chụp trực tiếp trong app.
