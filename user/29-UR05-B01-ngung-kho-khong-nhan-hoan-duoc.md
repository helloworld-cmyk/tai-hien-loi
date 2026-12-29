# 29. Ngừng kho sau khi chuyển nhân viên, hàng hoàn không ai nhận được

- **Finding ID:** `202416182-UR05-B01-29` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`, `thukho05`
- **Dữ liệu:** đơn `th-29-kho` (2 cái `th-sp-29` ở `kho-th-05`, đã bàn giao, chưa ghi kết quả). `thukho05` là nhân viên duy nhất của kho. Tạo bằng `node tao-du-lieu.mjs ur05`.
- **Chỉ làm được một lần:** kho đã ngừng không bật lại được trên giao diện.

**Lỗi:** chuyển nhân viên đi, ngừng kho, rồi hàng quay về thì không tài khoản nào ghi nhận hàng hoàn được.

## Các bước

1. `coordinator01`: **Phân bổ & xử lý kho** → bảng **Nhân viên kho**. Ở dòng `thukho05` chọn `kho-hn-01` → **Lưu kho**. Hệ thống cho phép vì không còn nhiệm vụ mở.

   ![Chuyển nhân viên](anh/29/01-chuyen-thukho05-sang-kho-hn-01.png)

2. **Kho & tồn kho** → `kho-th-05` → **Vô hiệu hóa**. Hộp xác nhận ghi: "Kho còn tồn hoặc nghiệp vụ đang xử lý. Cần xác nhận cảnh báo trước khi ngừng hoạt động. Các nghiệp vụ cũ vẫn được tiếp tục xử lý. Tiếp tục?" Bấm **OK**.

   ![Trước khi ngừng kho](anh/29/02-truoc-khi-ngung-kho-th-05.png)

   ![Kho đã ngừng](anh/29/03-kho-th-05-da-ngung.png)

3. **Vận đơn và bàn giao** → vận đơn của `th-29-kho`. Khách nhận `0`, lý do `Khách không nhận` → **Xác nhận kết quả**.

   ![Ghi khách không nhận](anh/29/04-ghi-khach-khong-nhan.png)

4. Đăng xuất, đăng nhập `thukho05` → **Nhận hàng trả**: "Không có hàng hoàn chờ nhận".

   ![Nhân viên đã chuyển không thấy phiếu](anh/29/05-thukho05-khong-thay-th-29-kho.png)

5. Đăng nhập lại `coordinator01`, thử gán nhân viên về kho cũ: ô **Kho làm việc** của `thukho05` không còn `kho-th-05` (ảnh mở sẵn cả danh sách).

   ![Danh sách kho không còn kho đã ngừng](anh/29/06-danh-sach-kho-khong-con-kho-th-05.png)

6. **Đối soát giao hàng** → tải `th-29-kho`: còn 2 ngoài kho, chỉ còn cách khai báo mất.

   ![Chỉ còn khai báo mất](anh/29/07-doi-soat-chi-con-khai-bao-mat.png)

7. Vẫn ở `coordinator01`, gọi thẳng máy chủ. Dán vào Console:

   ```js
   (async () => {
     const goi = async (method, path, body) => {
       const csrf = document.cookie.match(/fulfillops_csrf=([^;]+)/)[1];
       const r = await fetch('/api' + path, { method, body: body && JSON.stringify(body),
         headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf, 'Idempotency-Key': crypto.randomUUID() } });
       const j = await r.json();
       return { status: r.status, ...(j.data ?? j) };
     };
     const don = (await goi('GET', '/orders?q=th-29-kho')).items[0];
     const nhatKy = await goi('GET', `/orders/${don.id}/audit`);
     const kq = nhatKy.items.find(x => x.action === 'DELIVERY_RESULT_RECORDED').after_state;
     localStorage.setItem('th29', JSON.stringify(kq));   // để bước nhân viên kho dùng lại
     const nv = (await goi('GET', '/fulfillment/staff?q=thukho05')).items[0];
     const kho = (await goi('GET', '/warehouses?active=false')).items.find(x => x.warehouse_code === 'kho-th-05');
     console.log('Gán lại nhân viên:', JSON.stringify(await goi('PATCH', '/fulfillment/staff/' + nv.id, { warehouse_id: kho.id })));
     console.log('Điều phối viên nhận hoàn:', JSON.stringify(await goi('POST', '/reconciliation/returns', {
       delivery_attempt_id: kq.delivery_attempt_id, reason: 'Nhận hàng hoàn',
       lines: kq.lines.map(l => ({ allocation_item_id: l.allocation_item_id, eligible_quantity: 2 })) })));
   })();
   ```

   Kết quả: gán lại nhân viên `409 WAREHOUSE_INACTIVE`, điều phối viên tự nhận hoàn `403 FORBIDDEN`.

8. Đăng xuất, đăng nhập `thukho05` trên **cùng trình duyệt** (đoạn mã ở bước 7 đã lưu ID phiếu giao lại cho bước này). Dán vào Console:

   ```js
   (async () => {
     const goi = async (method, path, body) => {
       const csrf = document.cookie.match(/fulfillops_csrf=([^;]+)/)[1];
       const r = await fetch('/api' + path, { method, body: body && JSON.stringify(body),
         headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf, 'Idempotency-Key': crypto.randomUUID() } });
       const j = await r.json();
       return { status: r.status, ...(j.data ?? j) };
     };
     const kq = JSON.parse(localStorage.getItem('th29'));
     console.log('Nhân viên nhận hoàn:', JSON.stringify(await goi('POST', '/reconciliation/returns', {
       delivery_attempt_id: kq.delivery_attempt_id, reason: 'Nhận hàng hoàn',
       lines: kq.lines.map(l => ({ allocation_item_id: l.allocation_item_id, eligible_quantity: 2 })) })));
   })();
   ```

   Kết quả: `403 RETURN_WAREHOUSE_MISMATCH`, "Chỉ kho gốc được xác nhận hàng hoàn." Nhân viên kho khác cũng bị chặn ở cùng chỗ.

## Đúng ra phải thế nào

Chặn việc chuyển nhân viên cuối cùng hoặc ngừng kho khi còn hàng chưa về, hoặc cho một người khác nhận hoàn thay kho đã ngừng.

## Căn cứ

- `BR-06` ([L209–210](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L209-L210)): kho ngừng vẫn phải "tiếp nhận hàng hoàn về kho gốc", không được "làm kẹt các lô hàng hợp lệ đang đi dở".

  ![BR-06](anh/29/08-doc-01-br-06.png)

- `AC-23.1` ([L729](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L729)): xác nhận được hàng hoàn kể cả khi kho đã `inactive`.

  ![AC-23.1](anh/29/09-doc-02-ac-23-1.png)

- Chuyển nhân viên chỉ kiểm nhiệm vụ đang mở ([fulfillment.service.ts L80–92](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/fulfillment/fulfillment.service.ts#L80-L92)); ngừng kho chỉ cảnh báo ([warehouses.service.ts L70–76](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/warehouses/warehouses.service.ts#L70-L76)).

  ![Hai chỗ kiểm](anh/29/10-code-gan-nhan-vien-va-ngung-kho.png)

- Nhận hoàn bắt buộc nhân viên thuộc đúng kho gốc ([reconciliation.service.ts L388–389](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/reconciliation/reconciliation.service.ts#L388-L389)).

  ![Kiểm kho của người nhận](anh/29/11-code-nhan-hoan.png)

## Ảnh hưởng

2 sản phẩm về đến kho mà không nhập lại được, tồn thiếu 2. Trên giao diện, điều phối viên chỉ còn cách khai báo mất số hàng thực ra vẫn còn.

## Lưu ý khi trình bày

- Từng quy tắc con đều đúng tài liệu: `AC-17.2` ([L555](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L555)) chỉ chặn chuyển kho khi còn nhiệm vụ mở, `BR-06` cấm gán người vào kho ngừng. Đi nối nhau thì phá yêu cầu nhận hàng hoàn của chính `BR-06`.
- Hộp xác nhận hứa "nghiệp vụ cũ vẫn được tiếp tục xử lý" ([CatalogInventoryPage.tsx L143](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/catalog/CatalogInventoryPage.tsx#L143)), thực tế không làm được.
