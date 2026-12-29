# 10. Không kích hoạt lại được sản phẩm, kho trên giao diện

Hạng 4 trong [top 5](README.md). Cách sửa: [CACH-SUA.md](CACH-SUA.md#loi-10).

- **Finding ID:** `202416182-UR06-KHAC-10` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** tạo một sản phẩm mới trong lúc demo

**Lỗi:** bấm **Vô hiệu hóa** một lần là không bật lại được từ giao diện.

**Căn cứ:** `AC-07.1`, `BR-06`, tài liệu nói thẳng. Xem [vì sao đây là lỗi](#vi-sao).

## Cách tái hiện

1. **Sản phẩm** → **+ Thêm sản phẩm** (mã chưa dùng, ví dụ `th-sp-10`) → **Lưu sản phẩm**.
2. Ở dòng đó bấm **Vô hiệu hóa**. Không có hộp xác nhận vì sản phẩm chưa có tồn.

   ![Trước khi vô hiệu hóa](anh/10/01-truoc-khi-vo-hieu-hoa.png)

3. Dòng đó chuyển "Ngừng kinh doanh" và chỉ còn nút **Sửa**.

   ![Chỉ còn nút Sửa](anh/10/02-sau-khi-bam-chi-con-nut-sua.png)

4. Bấm **Sửa**: form không có trường trạng thái.

   ![Form sửa không có trạng thái](anh/10/03-form-sua-khong-co-trang-thai.png)

5. **Kho & tồn kho**: kho đã ngừng `kho-cu-01` cũng chỉ có **Sửa**.

   ![Kho đã ngừng chỉ có Sửa](anh/10/04-kho-ngung-chi-con-nut-sua.png)

Cần xem nhanh mà không tạo gì: `sp-headset-legacy` và `kho-cu-01`.

## Chứng minh chỉ giao diện thiếu

Dán vào Console (đổi `th-sp-10` thành mã bạn vừa tạo), rồi tải lại trang: sản phẩm hoạt động trở lại.

```js
(async () => {
  const goi = async (method, path, body) => {
    const csrf = document.cookie.match(/fulfillops_csrf=([^;]+)/)[1];
    const r = await fetch('/api' + path, { method, body: body && JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf } });
    const j = await r.json();
    return { status: r.status, ...(j.data ?? j) };
  };
  const sp = (await goi('GET', '/products?page_size=100')).items.find(x => x.product_code === 'th-sp-10');
  console.log(await goi('PATCH', '/products/' + sp.id, { active: true }));
})();
```

## Đúng ra phải thế nào

Có nút kích hoạt lại cho sản phẩm và kho đã ngừng.

<a id="vi-sao"></a>

## Vì sao đây là lỗi

**Mức căn cứ:** tài liệu nói thẳng là phải kích hoạt lại được.

### Theo tài liệu

**1. `AC-07.1`** ([DOC-02 L267](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L267))

> `COORDINATOR` tạo mới, cập nhật, ngừng hoạt động và kích hoạt lại được sản phẩm và kho hàng; không tồn tại chức năng xóa cứng sản phẩm hoặc kho hàng.

**2. `BR-06`** ([DOC-01 L205](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L205))

> `COORDINATOR` quyết định ngừng hoạt động hoặc kích hoạt lại kho hàng/sản phẩm (hệ thống phát cảnh báo nếu đối tượng đang còn tồn kho hoặc nghiệp vụ đang xử lý).

**3. `UC-07` bước 2** ([DOC-02 L257–258](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L257-L258)) kể trạng thái là một trường sửa được:

> *Sản phẩm:* Mã sản phẩm (duy nhất), tên sản phẩm, giá sản phẩm, khối lượng sản phẩm, đơn vị tính, trạng thái hoạt động (`active`).

> *Kho hàng:* Mã kho (duy nhất), tên kho, địa chỉ kho, trạng thái hoạt động (`active`).

Form **Sửa** không có trường trạng thái, ngoài form cũng không có nút bật lại.

### Theo quy ước của chính app

Màn đối tác vận chuyển có một nút đổi qua lại giữa **Ngừng hoạt động** và **Kích hoạt** ([PartnerAdminPage.tsx L63](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/admin/PartnerAdminPage.tsx#L63)). Sản phẩm và kho cùng kiểu trạng thái đó mà chỉ đi được một chiều.

### Theo lẽ thường

- Đã cấm xóa cứng mà ngừng rồi không bật lại được thì ngừng chẳng khác gì xóa.
- Sản phẩm chưa có tồn bị vô hiệu hóa ngay khi bấm, không hỏi lại. Thao tác một cú bấm thì phải có đường quay lại.

### Chỗ dễ bị bắt bẻ: "API làm được mà"

`AC-07.1` nói điều phối viên "kích hoạt lại được". Điều phối viên dùng giao diện, không gõ lệnh vào Console.

### Chỗ trong mã

Nút chỉ hiện khi đang hoạt động và không có nhánh ngược lại: [CatalogInventoryPage.tsx L753](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/catalog/CatalogInventoryPage.tsx#L753) và [L932](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/catalog/CatalogInventoryPage.tsx#L932).

```tsx
{p.active && ( <button …>Vô hiệu hóa</button> )}
{warehouse.active && ( <button …>Vô hiệu hóa</button> )}
```

## Ảnh hưởng

Bấm nhầm một lần là không lấy lại được sản phẩm hoặc kho.
