# 05. AC-24.2 không nói làm gì khi kho gốc đã ngừng

- **Finding ID:** `202416182-UR01-A03-05` · **Chọn bảo vệ:** Không
- **Loại:** lỗi tài liệu, chạy thử được bằng lỗi 01

**Lỗi:** tài liệu vừa bắt giao bù từ kho gốc, vừa cấm phân bổ mới vào kho đã ngừng. `AC-24.2` không nói khi hai điều này gặp nhau thì làm gì.

## Cách kiểm chứng

1. `AC-24.2` ([DOC-02 L763](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L763)): phải giao bù từ kho gốc.

   ![AC-24.2](anh/05/01-doc-02-ac-24-2.png)

2. `BR-23` ([DOC-01 L348–354](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L348-L354)): cũng buộc lô bù tạo từ kho gốc.

   ![BR-23](anh/05/03-doc-01-br-23.png)

3. `BR-06` ([DOC-01 L204–211](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L204-L211)): cấm phân bổ mới vào kho `inactive`.

   ![BR-06](anh/05/02-doc-01-br-06.png)

4. `UC-16` ([DOC-02 L516](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L516)): kho được chọn `inactive` thì từ chối.

   ![UC-16](anh/05/04-doc-02-uc-16-kho-inactive.png)

5. Muốn thấy trên ứng dụng: làm [lỗi 01](01-UR02-B01-form-giao-bu-khi-kho-ngung.md).

## Đúng ra phải thế nào

`AC-24.2` ghi điều kiện kho gốc đang hoạt động, và nói phần còn thiếu xử lý thế nào khi kho đã ngừng.

## Ảnh hưởng

Người test không có kết quả mong đợi để nghiệm thu trường hợp này.
