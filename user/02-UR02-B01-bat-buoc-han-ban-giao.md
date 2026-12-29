# 02. Bắt buộc nhập hạn bàn giao dù đặc tả ghi "nếu có"

- **Finding ID:** `202416182-UR02-B01-02` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** một lô chưa có vận đơn, ví dụ lô của `th-22-mo`

**Lỗi:** không lập được vận đơn khi để trống hạn bàn giao.

## Cách tái hiện

### Trên giao diện

1. **Vận đơn và bàn giao** → chọn **Lô phân bổ** `th-22-mo` và một đối tác.
2. Để trống **Hạn bàn giao (giờ Việt Nam)** → bấm **Tạo vận đơn nháp**.

   ![Để trống hạn bàn giao](anh/02/01-de-trong-han-ban-giao.png)

3. Trình duyệt chặn: "Vui lòng điền vào trường này."

   ![Trình duyệt bắt điền](anh/02/02-trinh-duyet-bat-dien.png)

### Gọi thẳng máy chủ

Để thầy thấy máy chủ cũng bắt buộc, không chỉ form. Dán vào Console:

```js
(async () => {
  const goi = async (method, path, body) => {
    const csrf = document.cookie.match(/fulfillops_csrf=([^;]+)/)[1];
    const r = await fetch('/api' + path, { method, body: body && JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf, 'Idempotency-Key': crypto.randomUUID() } });
    const j = await r.json();
    return { status: r.status, ...(j.data ?? j) };
  };
  const don = (await goi('GET', '/orders?q=th-22-mo')).items[0];
  const lo = (await goi('GET', '/fulfillment?order_id=' + don.id)).items[0];
  const han = new Date(Date.now() + 86400000).toISOString();   // chỉ dùng để lấy danh sách đối tác
  const doiTac = (await goi('GET', '/carrier-demo/carriers/eligible?handover_due_at=' + encodeURIComponent(han))).items[0];
  console.log(await goi('POST', '/carrier-demo/shipments', { allocation_id: lo.id, carrier_id: doiTac.id }));
})();
```

Kết quả: `status: 400`, "handover_due_at phải là ISO-8601 có timezone."

## Đúng ra phải thế nào

Để trống hạn bàn giao vẫn tạo được vận đơn nháp.

## Căn cứ

- `UC-20` bước 2 ([DOC-02 L622](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L622)): mốc hạn bàn giao chỉ ghi "nếu có".

  ![UC-20 ghi "nếu có"](anh/02/03-doc-02-uc-20-neu-co.png)

- Mã nguồn bắt buộc ([carrier-shipment.validation.ts L208](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/transport/carrier-shipment.validation.ts#L208)).

  ![Mã nguồn bắt buộc](anh/02/04-code-bat-buoc-han-ban-giao.png)

## Ảnh hưởng

Chưa biết hạn bàn giao thì không lập được vận đơn.

## Lưu ý khi trình bày

Tài liệu thiết kế cũ của nhóm (`docs/specs/tv8-uc033-034-carrier-handover.md`) lại ghi trường này bắt buộc. Sổ tính theo `DOC-02` vì đó là đặc tả Sprint 3 đang dùng.
