# 13. Ngừng sản phẩm đang có hàng trên đường giao mà không cảnh báo

- **Finding ID:** `202416182-UR06-KHAC-13` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Dữ liệu:** `th-sp-13` (tồn 5, đã bàn giao cả 5 trong đơn `th-13-dang-giao`, chưa ghi kết quả)

**Lỗi:** còn hàng ngoài đường mà bấm **Vô hiệu hóa** là ngừng ngay.

## Cách tái hiện

1. **Kho & tồn kho** → `kho-hn-01`: `th-sp-13` tồn thực tế 0, đang giữ 0.

   ![Tồn bằng 0](anh/13/01-ton-kho-bang-0.png)

2. **Vận đơn và bàn giao**: vận đơn của `th-13-dang-giao` đang "Đã bàn giao", chưa có kết quả.

   ![Vận đơn đang giao](anh/13/02-van-don-dang-giao-chua-co-ket-qua.png)

3. **Sản phẩm** → ở `th-sp-13` bấm **Vô hiệu hóa**.

   ![Trước khi vô hiệu hóa](anh/13/03-truoc-khi-vo-hieu-hoa.png)

4. Ngừng ngay: "Đã ngừng kinh doanh sản phẩm.", không có hộp xác nhận.

   ![Ngừng ngay không hỏi](anh/13/04-ngung-ngay-khong-hoi.png)

   ![Dòng sản phẩm đã ngừng](anh/13/05-dong-san-pham-da-ngung.png)

5. So sánh: bấm **Vô hiệu hóa** ở `th-sp-chung` (còn tồn) thì có hộp "Sản phẩm còn tồn kho hoặc tồn giữ. Cần xác nhận cảnh báo...". **Bấm Hủy (Cancel)**, đừng đồng ý, vì các lỗi khác còn dùng sản phẩm này.

## Đúng ra phải thế nào

Cảnh báo vì còn hàng đang giao.

## Căn cứ

- `AC-07.4`: còn tồn kho **hoặc còn nghiệp vụ đang xử lý** thì phải cảnh báo.
- Sản phẩm chỉ xét tồn ([products.service.ts L69–72](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/products/products.service.ts#L69-L72)), còn kho thì có xét cả lô đang mở ([warehouses.service.ts L72–76](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/backend/src/modules/warehouses/warehouses.service.ts#L72-L76)).

## Ảnh hưởng

Điều phối viên không biết còn hàng ngoài kho của sản phẩm vừa ngừng.
