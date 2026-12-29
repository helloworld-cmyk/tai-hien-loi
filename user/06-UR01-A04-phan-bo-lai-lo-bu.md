# 06. Ba chỗ tài liệu nói khác nhau về phân bổ lại lô giao bù

- **Finding ID:** `202416182-UR01-A04-06` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** đơn `th-06-bu` (đã bàn giao một lần, có lô giao bù 2 cái đang giữ)

**Lỗi:** `UC-16` và `AC-16.3` cho đổi kho với mọi lô chưa bàn giao. `BR-15` chỉ cho đổi với lô ban đầu. Ứng dụng không cho đổi kho lô giao bù.

## Đọc tài liệu

1. `UC-16` nhánh 2 ([DOC-02 L503–511](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L501-L511)) và `AC-16.3` ([L527](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L527)).

   ![UC-16 và AC-16.3](anh/06/05-doc-02-uc-16-va-ac-16-3.png)

2. `BR-15` ([DOC-01 L282](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L279-L287)): chỉ "lô ban đầu".

   ![BR-15](anh/06/06-doc-01-br-15.png)

## Chạy thử trên ứng dụng

1. **Phân bổ & xử lý kho** → ô **Đơn hàng** chọn `th-06-bu`.

   ![Chọn đơn](anh/06/01-chon-don-th-06-bu.png)

2. Lô giao bù 2 cái đang "Chờ phân công", nhưng màn hình không có khối **Phân bổ lại trước bàn giao**.

   ![Không có nút phân bổ lại](anh/06/02-lo-bu-dang-giu-khong-co-nut-phan-bo-lai.png)

3. So sánh: chọn `th-19-tre` (chưa bàn giao) thì khối đó hiện ra.

   ![Đơn chưa bàn giao thì có](anh/06/04-so-sanh-don-chua-ban-giao-co-khoi-phan-bo-lai.png)

4. Gọi thẳng máy chủ. Dán vào Console:

```js
(async () => {
  const goi = async (method, path, body) => {
    const csrf = document.cookie.match(/fulfillops_csrf=([^;]+)/)[1];
    const r = await fetch('/api' + path, { method, body: body && JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf, 'Idempotency-Key': crypto.randomUUID() } });
    const j = await r.json();
    return { status: r.status, ...(j.data ?? j) };
  };
  const don = (await goi('GET', '/orders?q=th-06-bu')).items[0];
  const lo = (await goi('GET', '/fulfillment?order_id=' + don.id)).items.find(x => x.status === 'HELD');
  const kho = (await goi('GET', '/warehouses?active=true')).items.find(x => x.warehouse_code === 'kho-hcm-01');
  console.log(await goi('POST', `/orders/${don.id}/reallocate`, { allocation_id: lo.id, warehouse_id: kho.id, reason: 'Thử đổi kho' }));
})();
```

Kết quả: `status: 409`, mã `ORDER_ALREADY_HANDED_OVER`, "Đơn đã có hàng xuất kho hoặc bàn giao."

Đoạn mã chặn ([orders.service.ts L909–911](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/orders/orders.service.ts#L909-L911)):

![Đoạn mã chặn](anh/06/07-code-reallocate.png)

## Đúng ra phải thế nào

Ba chỗ tài liệu thống nhất một câu trả lời: lô giao bù chưa bàn giao có được đổi kho hay không.

## Ảnh hưởng

Người test không biết kết quả nào là đúng.

## Lưu ý khi trình bày

Mã nguồn làm khớp `BR-15`. Lỗi ở đây là tài liệu tự mâu thuẫn, không phải mã chạy sai. `BR-23` còn buộc giao bù từ kho gốc, nên nhóm có thể chọn sửa `UC-16` và `AC-16.3`.
