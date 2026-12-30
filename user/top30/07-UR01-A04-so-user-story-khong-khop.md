# 07. Số User Story không khớp: 27, 32 hay 8

- **Finding ID:** `202416182-UR01-A04-07` · **Chọn bảo vệ:** Không
- **Loại:** lỗi tài liệu, không cần chạy ứng dụng

**Lỗi:** checklist ghi 27 User Story, file mà checklist dẫn tới ghi 32, hỏi lại thì nhóm trả lời 8.

## Cách kiểm chứng

1. Mở file [172880-CheckListv2-Nhóm 14.xlsx](<../../../fulfillops-n14-user/172880-CheckListv2-Nhóm 14.xlsx>), sheet **Checklist v2**, dòng 5 "User Stories": ô C5 ghi 27.

   ![Dòng User Stories](anh/07/01-checklist-dong-user-stories.png)

   Ảnh này là bản trích ô từ file xlsx, không phải ảnh chụp Excel.

2. Mở [user-stories.md dòng 67](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/specs/user-stories.md?plain=1#L67): tổng 32 (Sprint 1: 15, Sprint 2: 4, Sprint 3: 6, Sprint 4: 7).

   ![File ghi 32](anh/07/02-user-stories-32.png)

3. Mở [bản mới hơn, commit afdc635](https://github.com/naclnacloh2o-blip/fulfillops/blob/afdc63536e5ef2d5a3f54898152e102d7850dcf2/docs/specs/user-stories.md?plain=1#L3): nhóm đã viết lại thành 8.

   ![Bản mới ghi 8](anh/07/03-user-stories-8-afdc635.png)

## Đúng ra phải thế nào

Một danh sách User Story duy nhất; checklist ghi đúng số lượng và dẫn đúng file.

## Ảnh hưởng

Không biết bộ nào là chuẩn để rà soát và truy vết.

## Lưu ý khi trình bày

- Nếu thầy nói "nhóm sửa thành 8 rồi": bản sửa là `afdc635` ngày 25/12. Checklist vẫn ghi 27, và bản được review (`f7e18da`) vẫn ghi 32.
- Con số 8 lúc đầu là câu trả lời miệng của nhóm, sau mới thấy trong `afdc635`.
- Link ở ô O5 của checklist bị dính thêm `9b00c5f` vào cuối tên file, bấm vào ra trang 404.
