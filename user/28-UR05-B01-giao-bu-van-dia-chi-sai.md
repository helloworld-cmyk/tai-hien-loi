# 28. Giao hỏng vì sai địa chỉ, lần giao bù vẫn đi địa chỉ sai

- **Finding ID:** `202416182-UR05-B01-28` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** đơn `th-28-dc` (2 cái, địa chỉ "12 Ngõ Nhầm, Quận Sai, Hà Nội", khách nhận 0 vì sai địa chỉ, kho gốc đã nhận hoàn đủ 2). Tạo bằng `node tao-du-lieu.mjs ur05`.

**Lỗi:** hàng đã về kho và sắp giao lại, nhưng không sửa được địa chỉ, số điện thoại của đơn.

## Các bước

1. **Đơn hàng** → dòng `th-28-dc` → **Chi tiết**. Chỉ có hai nút "Tiến độ xử lý" và "Lịch sử thay đổi", không có nút sửa.

   ![Chi tiết đơn không có nút sửa](anh/28/01-chi-tiet-don-khong-co-nut-sua.png)

2. Thử sửa qua máy chủ, và thử hủy đơn để lập lại. Dán vào Console:

   ```js
   (async () => {
     const goi = async (method, path, body) => {
       const csrf = document.cookie.match(/fulfillops_csrf=([^;]+)/)[1];
       const r = await fetch('/api' + path, { method, body: body && JSON.stringify(body),
         headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf } });
       const j = await r.json();
       return { status: r.status, ...(j.data ?? j) };
     };
     const don = (await goi('GET', '/orders?q=th-28-dc')).items[0];
     const ct = await goi('GET', '/orders/' + don.id);
     console.log('Sửa địa chỉ:', JSON.stringify(await goi('PATCH', '/orders/' + don.id,
       { expected_version: ct.version, delivery_address: '45 Phố Đúng, Quận Đúng, Hà Nội', reason: 'Khách báo địa chỉ đúng' })));
     console.log('Sửa số điện thoại:', JSON.stringify(await goi('PATCH', '/orders/' + don.id,
       { expected_version: ct.version, recipient_phone: '0900000999', reason: 'Khách đổi số' })));
     console.log('Hủy đơn để lập lại:', JSON.stringify(await goi('POST', `/orders/${don.id}/cancel`, { reason: 'Sai địa chỉ' })));
   })();
   ```

   Kết quả:

   - Sửa địa chỉ: `409 ORDER_FULFILLMENT_LOCKED`
   - Sửa số điện thoại: `409 ORDER_FULFILLMENT_LOCKED`
   - Hủy đơn: `409 FULFILLMENT_ALREADY_ISSUED`

3. **Đối soát giao hàng** → tải `th-28-dc`. Nhập số lượng `2`, lý do `Giao lại đến địa chỉ đúng` → **Giữ hàng giao bổ sung**.

   ![Nhập lô giao bù](anh/28/02-tao-lo-giao-bu-2-cai.png)

   ![Đã giữ hàng giao bù](anh/28/03-da-giu-hang-giao-bu.png)

4. **Vận đơn và bàn giao**: ô **Lô phân bổ** chọn `th-28-dc`, **Hạn bàn giao** chọn ngày mai, đối tác `TH-GHN` → **Tạo vận đơn nháp**. Vận đơn mới vẫn ghi "12 Ngõ Nhầm, Quận Sai, Hà Nội".

   ![Vận đơn giao bù vẫn địa chỉ sai](anh/28/04-van-don-giao-bu-van-dia-chi-sai.png)

## Đúng ra phải thế nào

Trước lần giao lại, điều phối viên sửa được thông tin nhận hàng cho lần giao mới, có ghi lý do. Thông tin của lần giao cũ giữ nguyên.

## Căn cứ

- `UC-24` ([L739](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L739)) cho giao lại phần còn thiếu.
- `BR-14` ([L274–275](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L274-L275)) khóa địa chỉ, số điện thoại từ lần bàn giao đầu, không có ngoại lệ cho giao lại.

  ![BR-14](anh/28/05-doc-01-br-14.png)

- `QD-01` ([L16](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L16)) và `AC-14.3` ([L455](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L455)) nói cùng một ý.

  ![QD-01 và AC-14.3](anh/28/06-doc-02-qd-01-ac-14-3.png)

## Ảnh hưởng

Lần giao lại đi đúng địa chỉ đã làm giao hỏng.

## Lưu ý khi trình bày

- Mã nguồn làm đúng ba quy tắc trên. Lỗi nằm ở yêu cầu nghiệp vụ: thiếu trường hợp giao lại.
- Cách vòng hiện có: gõ địa chỉ đúng vào ghi chú vận đơn (địa chỉ trên vận đơn vẫn sai), hoặc đóng đơn giao thiếu rồi lập đơn mới.
- Yêu cầu `PATCH` phải có `reason`. Bỏ trường này thì máy chủ trả 422, chưa tới chỗ khóa.
