# B03. Trả đồ quá 48 giờ mà cọc vẫn bị giữ

- **Finding ID:** `202416182-DR03-01-03` · **Mức:** L3 · **Chọn bảo vệ:** Có
- **Tài khoản:** `an@` (người thuê), `mai@` (chủ máy ảnh)
- **Chuẩn bị:** `./dung.sh moi`
- **Thiết bị:** số 1, **Máy ảnh Sony A7 III**, cọc 19.250.000 ₫.

**Lỗi:** app hứa sau 48 giờ không khiếu nại thì tự hoàn cọc. Chạy bằng Docker Compose thì không bao giờ hoàn, đơn kẹt ở **Đã trả đồ**.

## Các bước

1. `an@` mở <http://localhost:4320/items/1>, chọn **Ngày bắt đầu** và **Ngày kết thúc** đều là hôm nay → **Gửi yêu cầu đặt thuê**. Được đơn #1.
2. `mai@`: **Yêu cầu thuê** → **Duyệt đơn**.
3. **Nhận đồ:** `mai@` đọc mã OTC ở `/bookings/1/handover`; `an@` nhập mã, điền biên bản (1 mục kiểm tra, 1 ảnh) → **Xác nhận nhận đồ**.
4. **Trả đồ:** lần này đổi vai. `an@` đọc **Mã xác thực trả đồ (OTC)**:

   ![Mã trả đồ](anh/B03/01-ma-otc-tra-do.png)

   `mai@` nhập mã, điền biên bản, tải ảnh → **Xác nhận đã nhận lại đồ**.

5. Màn hình ghi lời hứa: không khiếu nại trong 48 giờ thì hệ thống tự hoàn cọc (RELEASE).

   ![Hẹn hoàn cọc](anh/B03/02-da-tra-do-hen-hoan-coc.png)

6. Giả lập 49 giờ trôi qua, rồi khởi động lại app:

   ```sh
   ./dung.sh lui-gio 1
   ./dung.sh khoi-dong-lai
   ```

   Hiện `App đã lên` là xem kết quả được ngay, không phải chờ. Khởi động lại rồi cọc vẫn không được hoàn.

7. `an@` mở **Tiền cọc**: vẫn **Cọc còn giữ 19.250.000 ₫**.

   ![Cọc vẫn giữ](anh/B03/03-qua-49-gio-coc-van-giu.png)

   `mai@` mở **Yêu cầu thuê**: đơn vẫn **Đã trả đồ**.

   ![Đơn kẹt](anh/B03/04-chu-do-don-ket-o-da-tra.png)

8. Gọi tay đường hoàn cọc cũng không được:

   ```sh
   curl -i http://localhost:4320/api/cron/deposits
   ```

   Trả `500` kèm `ERR-SYS-001`.

## Vì sao đây là lỗi

Tiền cọc của người thuê bị giữ quá hạn đã hứa, trên bản chạy bằng Docker.

### Trái tài liệu

**1. Quy tắc nền.** [E-R4, dòng 24](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/requirements/business-rules.md?plain=1#L24):

> 48h sau `RETURNED` không có khiếu nại ⇒ hệ thống tự `RELEASE` (đồng hồ mô phỏng)

**2. Quy tắc đã chốt, nói rõ cả cơ chế.** [BR-009-02, dòng 769](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/user-stories/gearloop_user_story_specs.md?plain=1#L769):

> hệ thống tự động ghi bản ghi RELEASE 100% số tiền HOLD và chuyển lượt thuê sang CLOSED. Cơ chế thực thi áp dụng đối soát khi truy vấn (reconciliation-on-read).

Bản v2.0.0 mở trang **Tiền cọc** không đối soát gì cả.

**3. Sau 48 giờ cũng hết quyền khiếu nại.** [backlog.md, Q4, dòng 86](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/backlog.md?plain=1#L86):

> đã chốt 30/11/2026: 48h từ `Booking.returnedAt` (`claim_window_hours`) vừa là hạn auto-RELEASE vừa là hạn cuối mở khiếu nại

Qua mốc này tiền kẹt cả hai phía: người thuê không nhận lại được, chủ đồ cũng không khiếu nại được nữa.

**4. Hợp đồng API hứa có cron.** [api-contract.md, dòng 145–146](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/architecture/api-contract.md?plain=1#L145-L146):

> Cron nền chạy mỗi phút và gọi service tất toán; việc mở trang Tiền cọc không kích hoạt xử lý tài chính.

Trên Docker không có cron nào chạy, nên không còn đường nào hoàn cọc.

**5. README hứa ngay trong phần demo.** [README.md, dòng 84](https://github.com/BTL-IT3180/gearloop/blob/10b1095/README.md?plain=1#L84):

> Sau khi hết cửa sổ khiếu nại, cron nền tự động giải phóng cọc

### Trái lẽ thường

Cọc 19.250.000 ₫ là tiền của người thuê. Không ai khiếu nại, hạn khiếu nại đã hết, mà tiền vẫn bị giữ không biết đến bao giờ, và người thuê không có nút nào để lấy lại.

### Nhóm có thể cãi gì

**"Local thì không cần cron, hoặc tự gọi tay."** [setup.md, dòng 87–88](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/guides/setup.md?plain=1#L87-L88):

> Không tự gọi route trong môi trường local nếu chưa cấu hình `CRON_SECRET`.

[sơ đồ triển khai, dòng 38](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/architecture/diagrams/deployment-local-docker.puml#L38):

> Local: host cron / manual trigger

Trả lời: cả hai cách đều cần `CRON_SECRET` trong container, mà Compose không truyền biến này. [setup.md, dòng 82](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/guides/setup.md?plain=1#L82):

> `docker-compose.yml` tự đặt `DATABASE_URL` (trỏ tới service `db`) và `AUTH_SECRET` riêng cho container, không đọc `.env`.

Làm đúng tài liệu vẫn không gọi được, trừ khi tự sửa cấu hình Compose.

**Tài liệu của nhóm mâu thuẫn nhau:** BR-009-02 ghi đối soát khi truy vấn, còn hợp đồng API ghi cron nền. Bản sửa của mình theo cron nền (chạy trong app mỗi phút), vì v2 đã đổi sang hướng này. [e4-f2-t1-policy-decisions.md, dòng 144](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/planning/e4-f2-t1-policy-decisions.md?plain=1#L144):

> Yêu cầu task mới là không phụ thuộc việc người dùng mở lịch sử cọc; triển khai phương án **(B) job định kỳ** bằng Vercel Cron mỗi phút.

Tài liệu này còn ghi **CHỜ DUYỆT**.

## Nguyên nhân trong mã

Chỉ có một đường tất toán cọc quá hạn: ai đó gọi `/api/cron/deposits`. Lịch gọi nó chỉ khai trong [vercel.json](https://github.com/BTL-IT3180/gearloop/blob/10b1095/vercel.json), tức chỉ chạy khi deploy lên Vercel.

Route lại đòi biến `CRON_SECRET` ([route.ts, dòng 9–10](https://github.com/BTL-IT3180/gearloop/blob/10b1095/src/app/api/cron/deposits/route.ts#L9-L10)):

```ts
const secret = process.env.CRON_SECRET;
if (!secret || secret.length < 32) throw new AppError("ERR-SYS-001");
```

[docker-compose.yml, dòng 22–28](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docker-compose.yml#L22-L28) không đặt biến này. Vậy trên Docker: không có lịch gọi, gọi tay cũng bị từ chối.

## Đã sửa thế nào

Commit `3260dcc` ([patch](../../final-rv-202416182/dev-review/dr11/minh-chung/0001-fix-deposits-t-nh-c-c-qu-h-n-tr-n-b-n-ch-y-Node-kh-n.patch)): server tự tất toán lúc khởi động rồi lặp mỗi phút. Trên Vercel thì tắt để giữ lịch cũ.

```ts
// src/instrumentation.ts
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && !process.env.VERCEL) {
    const { startDepositScheduler } = await import("./server/services/deposit-scheduler");
    startDepositScheduler();
  }
}
```

Bộ lên lịch gọi lại đúng hàm `settleDueDeposits` sẵn có. Hàm này khóa từng đơn, nên chạy trùng cũng không hoàn hai lần.

### Diff từng file

Commit `3260dcc`.

Cách đọc: `-` là dòng bỏ đi, `+` là dòng thêm vào. Cột số là số dòng trong file: dòng `-` tính theo file cũ, dòng còn lại tính theo file sau khi sửa. File cũ là bản giao nộp v2.0.0 (commit `10b1095`).

#### 1. `src/instrumentation.ts`

Next.js gọi file này khi server khởi động; không chạy trên Vercel thì bật bộ lên lịch. Thay đổi: file mới, `+` 13 dòng.

```diff
@@ -0,0 +1,13 @@
+    1  /**
+    2   * Next.js gọi register() một lần khi tiến trình server khởi động.
+    3   *
+    4   * Trên Vercel, cọc quá hạn được tất toán bởi Cron gọi GET /api/cron/deposits (vercel.json).
+    5   * Bản chạy bằng Node (Docker Compose, Codespaces, `npm start`) không có Cron đó nên server
+    6   * tự lên lịch trong tiến trình.
+    7   */
+    8  export async function register() {
+    9    if (process.env.NEXT_RUNTIME === "nodejs" && !process.env.VERCEL) {
+   10      const { startDepositScheduler } = await import("./server/services/deposit-scheduler");
+   11      startDepositScheduler();
+   12    }
+   13  }
```

#### 2. `src/server/services/deposit-scheduler.ts`

Gọi `settleDueDeposits` lúc khởi động rồi lặp mỗi phút. Thay đổi: file mới, `+` 39 dòng.

```diff
@@ -0,0 +1,39 @@
+    1  import { settleDueDeposits } from "./deposit-history.service";
+    2
+    3  export const DEPOSIT_SCHEDULE_INTERVAL_MS = 60_000;
+    4
+    5  let timer: NodeJS.Timeout | undefined;
+    6  let running = false;
+    7
+    8  async function runSettlement() {
+    9    if (running) return;
+   10    running = true;
+   11    try {
+   12      const result = await settleDueDeposits();
+   13      if (result.settledCount > 0) {
+   14        console.info("[deposits-scheduler] completed", { at: new Date().toISOString(), ...result });
+   15      }
+   16    } catch (error) {
+   17      console.error("[deposits-scheduler] failed", error);
+   18    } finally {
+   19      running = false;
+   20    }
+   21  }
+   22
+   23  /**
+   24   * E-R4 / BR-009-02: thay cho Vercel Cron trên server Node chạy lâu dài.
+   25   * Chạy ngay khi khởi động rồi lặp mỗi phút. Nhiều tiến trình cùng chạy vẫn an toàn vì
+   26   * `settleDueDeposits` khóa từng booking và chỉ ghi một bút toán cho mỗi đơn.
+   27   */
+   28  export function startDepositScheduler() {
+   29    if (timer) return;
+   30    console.info("[deposits-scheduler] started", { intervalMs: DEPOSIT_SCHEDULE_INTERVAL_MS });
+   31    timer = setInterval(() => void runSettlement(), DEPOSIT_SCHEDULE_INTERVAL_MS);
+   32    timer.unref();
+   33    void runSettlement();
+   34  }
+   35
+   36  export function stopDepositScheduler() {
+   37    clearInterval(timer);
+   38    timer = undefined;
+   39  }
```

Commit này còn thêm một đoạn trong `docs/guides/setup.md` và file `tests/deposit-auto-release.test.ts`, không chép ở đây.

### Cho thầy xem bản đã sửa

`./dung.sh sua`, làm lại bước 1–6. Lần khởi động lại ở bước 6 làm bộ lên lịch chạy ngay, nên **Tiền cọc** có dòng **Hoàn cọc**, còn giữ 0 ₫.

![Cọc đã hoàn](anh/B03/sua-05-coc-da-hoan.png)

Ở bản đã sửa, lệnh `curl` ở bước 8 **vẫn trả 500**. Đúng như thiết kế: bản sửa không dùng route đó khi chạy Docker.

### Kiểm thử trước và sau

```sh
./dung.sh test B03 truoc    # 1 failed: expected 'RETURNED' to be 'CLOSED'
./dung.sh test B03 sau      # 1 passed
```

## Thầy có thể hỏi

- **`lui-gio` làm gì, có phải ép cho ra lỗi không?** Nó chỉ lùi giờ trả đồ 49 tiếng để khỏi chờ hai ngày. Database không cho sửa giờ trả nên lệnh tạm tắt trigger `Booking_check_links`, sửa một dòng rồi bật lại. Bản đã sửa cũng dùng đúng lệnh này và hoàn cọc được.
- **Đặt `CRON_SECRET` là xong chứ?** Đặt rồi vẫn cần ai gọi route mỗi phút. Compose không có service nào làm việc đó.
- **Ở v1 có lỗi này không?** Không. v1.0.0 tất toán khi mở trang **Tiền cọc**; PR #350 bỏ cách đó và chỉ đặt lịch trên Vercel.
- **Nhóm không ghi nhận lỗi này sao?** `BUG-S3-02` trong [bug log](https://github.com/BTL-IT3180/gearloop/blob/10b1095/docs/testing/bug-log-sprint-3.md) ghi đã viết mã khắc phục bằng cron, còn chờ cấu hình. Lỗi vẫn còn trên bản giao nộp.
