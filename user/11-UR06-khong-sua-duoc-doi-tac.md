# 11. Quản trị viên không sửa được thông tin đối tác vận chuyển

- **Finding ID:** `202416182-UR06-KHAC-11` · **Chọn bảo vệ:** Không
- **Tài khoản:** `admin`
- **Dữ liệu:** đối tác bất kỳ

**Lỗi:** giao diện chỉ có bật hoặc tắt đối tác, không sửa được tên.

## Cách tái hiện

1. **Đối tác vận chuyển** → cột **Thao tác** của mọi dòng chỉ có **Ngừng hoạt động** (hoặc **Kích hoạt**).

   ![Chỉ có nút ngừng hoạt động](anh/11/01-chi-co-nut-ngung-hoat-dong.png)

2. Bấm đúp vào tên đối tác: không có gì xảy ra.

   ![Bấm đúp không sửa được](anh/11/02-bam-dup-vao-ten-khong-sua-duoc.png)

## Đúng ra phải thế nào

Sửa được tên đối tác, mã giữ nguyên.

## Căn cứ

- `UC-04` bước 3, `AC-04.1`: quản trị viên chỉnh sửa thông tin đối tác.
- Giao diện chỉ gửi trạng thái `active`: [PartnerAdminPage.tsx L40–47](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/admin/PartnerAdminPage.tsx#L40-L47).

## Ảnh hưởng

Gõ sai tên đối tác thì không sửa được.
