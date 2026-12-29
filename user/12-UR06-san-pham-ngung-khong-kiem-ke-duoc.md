# 12. Sản phẩm đã ngừng, chưa có tồn thì không chọn được để kiểm kê

- **Finding ID:** `202416182-UR06-KHAC-12` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** `sp-headset-legacy` (có sẵn, đã ngừng)

**Lỗi:** ô chọn mặt hàng kiểm kê không có sản phẩm đã ngừng nếu kho chưa từng ghi tồn cho nó.

## Cách tái hiện

1. **Kho & tồn kho** → chọn `kho-hn-01`.
2. Mở ô **Tra cứu / chọn mặt hàng kiểm kê**: không có `sp-headset-legacy`.

   ![Danh sách chọn không có sản phẩm](anh/12/01-kho-hn-01-khong-co-sp-headset-legacy.png)

   Trong ảnh danh sách được mở bung ra (thêm thuộc tính `size`) để thấy hết lựa chọn. Trên máy bạn chỉ cần bấm mở ô.

3. **Sản phẩm**: `sp-headset-legacy` vẫn có trong danh mục, trạng thái "Ngừng kinh doanh".

   ![Sản phẩm vẫn trong danh mục](anh/12/02-sp-headset-legacy-van-co-trong-danh-muc.png)

## Đúng ra phải thế nào

Chọn được sản phẩm đã ngừng để khai báo tồn kiểm kê.

## Căn cứ

- `BR-06`, `AC-07.4`: đối tượng `inactive` vẫn được khởi tạo, điều chỉnh tồn kiểm kê.
- Bộ lọc danh sách: [CatalogInventoryPage.tsx L1074–1082](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/catalog/CatalogInventoryPage.tsx#L1074-L1082).

## Ảnh hưởng

Hàng ngừng bán còn nằm trong kho mà chưa khai báo thì không đưa được vào sổ tồn.

## Lưu ý khi trình bày

Khai báo qua API thì được, sau đó sản phẩm mới hiện trong danh sách. Lỗi nằm ở giao diện.
