# 27. Đối tác làm mất hàng thì không giao bù được cho khách

- **Finding ID:** `202416182-UR05-B01-27` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** đơn `th-27-mat` (đặt 5, khách nhận 3, kho gốc nhận hoàn 1, còn 1 ngoài kho). Tạo bằng `node tao-du-lieu.mjs ur05`.
- **Chỉ làm được một lần:** bước 4 đóng đơn, không mở lại được.

**Lỗi:** khách còn thiếu 2 và vẫn muốn nhận đủ. Hệ thống chỉ cho giao bù khi kho đã nhận đủ phần chưa giao, mà cái bị mất thì không bao giờ về.

## Các bước

1. **Đối soát giao hàng** → gõ `th-27-mat` → **Tải đối soát**. Mở **Chi tiết từng lô**, kéo bảng sang phải: còn thiếu 2, ngoài kho 1.

   ![Còn 1 cái ngoài kho](anh/27/01-con-1-cai-ngoai-kho.png)

2. Ở khối **Tạo lô giao bổ sung**, nhập số lượng `1`, lý do `Khách vẫn muốn nhận đủ 5`. Nút **Giữ hàng giao bổ sung** bị khóa, kèm dòng "Chưa thể giao bù vì còn hàng chưa về kho".

   ![Nút giao bù bị khóa](anh/27/02-nut-giao-bu-bi-khoa.png)

3. Gọi thẳng máy chủ để thấy không phải chỉ giao diện khóa. Dán vào Console:

   ```js
   (async () => {
     const goi = async (method, path, body) => {
       const csrf = document.cookie.match(/fulfillops_csrf=([^;]+)/)[1];
       const r = await fetch('/api' + path, { method, body: body && JSON.stringify(body),
         headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf } });
       const j = await r.json();
       return { status: r.status, ...(j.data ?? j) };
     };
     const don = (await goi('GET', '/orders?q=th-27-mat')).items[0];
     const doiSoat = await goi('GET', '/reconciliation/orders/' + don.id);
     const kho = (await goi('GET', '/warehouses?active=true')).items.find(x => x.warehouse_code === 'kho-hn-01');
     console.log(JSON.stringify(await goi('POST', `/reconciliation/orders/${don.id}/supplements`, {
       warehouse_id: kho.id, reason: 'Khách vẫn muốn nhận đủ',
       lines: [{ order_item_id: doiSoat.items[0].order_item_id, quantity: 1 }] })));
   })();
   ```

   Kết quả: `409 SUPPLEMENT_ORIGIN_RECONCILIATION_PENDING`. Cái đã về kho cũng không gửi lại được.

4. Cách duy nhất để gỡ cái bị mất là khối **Đóng đơn giao thiếu**. Điền số lượng mất `1`, lý do `Đối tác xác nhận làm mất`, chứng cứ `BB-MAT-01`, lý do kết thúc đơn `Đóng giao thiếu để xử lý hàng mất`. Dòng chữ phía trên ghi chỉ khai báo mất khi "khách đồng ý dừng nhận". Bấm **Đóng đơn giao thiếu** (không hỏi lại).

   ![Khai báo mất là đóng đơn](anh/27/03-khai-bao-mat-la-dong-don.png)

5. Đơn chuyển sang "Đã đóng thiếu", form giao bù biến mất. Dán lại đoạn mã ở bước 3: `409 SUPPLEMENT_BLOCKED`.

   ![Đơn đã đóng](anh/27/04-don-da-dong-het-form-giao-bu.png)

## Đúng ra phải thế nào

Ghi nhận được hàng mất mà đơn vẫn mở, rồi giao bù đủ số khách còn thiếu.

## Căn cứ

- Mục tiêu `UC-24` ([L739](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L739)) là giao bổ sung phần thiếu. `AC-24.1` ([L762](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L762)) tính số giao bù được bằng số còn thiếu trừ số đang xử lý. Hàng đã mất không còn được xử lý ở đâu.

  ![UC-24 và AC-24](anh/27/05-doc-02-uc-24-ac-24.png)

- `BR-23` ([L352](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L352)), `QD-04` ([L19](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L19)) và `AC-24.2` ([L763](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L763)) đòi kho nhận đủ phần chưa giao rồi mới giao bù.

  ![BR-23](anh/27/06-doc-01-br-23.png)

- Đoạn mã chặn ([reconciliation.service.ts L560–571](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/reconciliation/reconciliation.service.ts#L560-L571)):

  ![Đoạn mã chặn](anh/27/07-code-supplement.png)

## Ảnh hưởng

Khách không nhận được phần đã đặt trên đơn đó. Muốn gửi bù phải đóng đơn giao thiếu rồi lập đơn mới, mã khác, không liên kết với đơn gốc.

## Lưu ý khi trình bày

Mã nguồn làm đúng `BR-23`. Lỗi nằm ở yêu cầu nghiệp vụ: thiếu trường hợp hàng bị mất mà khách vẫn muốn nhận.
