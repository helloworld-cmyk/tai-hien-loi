# 15. Danh sách đối tác chỉ hiện 20 dòng, không phân trang

- **Finding ID:** `202416182-UR06-KHAC-15` · **Chọn bảo vệ:** Không
- **Tài khoản:** `admin`
- **Dữ liệu:** 23 đối tác (`node tao-du-lieu.mjs doi-tac`)

**Lỗi:** từ đối tác thứ 21 trở đi không hiện khi duyệt danh sách.

## Cách tái hiện

1. **Đối tác vận chuyển** → cuộn xuống cuối bảng: dừng ở `TH-DT-20`, không có nút chuyển trang.

   ![Hết bảng ở dòng 20](anh/15/01-het-bang-o-dong-20-khong-co-nut-trang.png)

2. Gõ `TH-GHN` vào ô tìm kiếm: đối tác này có thật, chỉ bị khuất.

   ![Tìm theo mã mới thấy](anh/15/03-tim-theo-ma-moi-thay-doi-tac-bi-khuat.png)

## Đúng ra phải thế nào

Có phân trang để xem hết.

## Căn cứ

- `UC-04` bước 1: quản trị viên tra cứu danh sách đối tác.
- Cỡ trang cố định 20 ([admin-api.ts L89](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/admin/admin-api.ts#L89)) và không truyền số trang ([PartnerAdminPage.tsx L14–17](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/admin/PartnerAdminPage.tsx#L14-L17)).

## Ảnh hưởng

Phải biết trước mã hoặc tên mới tìm ra đối tác bị khuất.
