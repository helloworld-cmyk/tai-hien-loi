# 10. Không kích hoạt lại được sản phẩm, kho trên giao diện

- **Finding ID:** `202416182-UR06-KHAC-10` · **Chọn bảo vệ:** Có
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** tạo một sản phẩm mới trong lúc demo

**Lỗi:** bấm **Vô hiệu hóa** một lần là không bật lại được từ giao diện.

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

## Căn cứ

- `AC-07.1`: điều phối viên tạo, cập nhật, ngừng hoạt động và **kích hoạt lại** được sản phẩm, kho.
- Giao diện chỉ hiện nút khi đang hoạt động: [CatalogInventoryPage.tsx L753](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/catalog/CatalogInventoryPage.tsx#L753) và [L932](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/catalog/CatalogInventoryPage.tsx#L932).

## Ảnh hưởng

Bấm nhầm một lần là không lấy lại được sản phẩm hoặc kho.
