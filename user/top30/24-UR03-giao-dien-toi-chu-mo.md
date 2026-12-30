# 24. Giao diện tối: chữ gợi ý trong ô lọc rất mờ

- **Finding ID:** `202416182-UR03-B03-24` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`

**Lỗi:** chữ xám trên nền xám, khó đọc ô nào tìm gì.

## Cách tái hiện

1. Bấm biểu tượng mặt trăng cạnh tên tài khoản để chuyển giao diện tối → mở **Đơn hàng**.

   ![Giao diện tối](anh/24/01-giao-dien-toi.png)

2. Nhìn hai ô tìm kiếm và `import_batch_id`.

   ![Phóng to bộ lọc](anh/24/02-phong-to-bo-loc.png)

3. Đo tương phản: chữ `#757575` (rgb 117,117,117), nền `#3B3B3B` (rgb 59,59,59). Dán hai mã vào [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/): 2,43:1. Giao diện sáng là 4,61:1.

Xong thì bấm lại biểu tượng để về giao diện sáng.

## Đúng ra phải thế nào

Tỷ lệ tối thiểu 4,5:1.

## Căn cứ

- `DOC-03` §2.1 ([L42](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/03-non-functional-requirements.md?plain=1#L42)): giữ tương phản chữ rõ ràng trên cả hai nền.
- WCAG 2.1 AA, tiêu chí 1.4.3.
- Các ô: [OrdersPage.tsx L859–897](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/orders/OrdersPage.tsx#L859-L897).

## Ảnh hưởng

Ở giao diện tối khó biết ô nào dùng để tìm gì.
