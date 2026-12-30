# 04. PBI-06 và PBI-08 ghi vai trò lệch với use case

- **Finding ID:** `202416182-UR01-A02-04` · **Chọn bảo vệ:** Có
- **Loại:** lỗi tài liệu, không cần chạy ứng dụng

**Lỗi:** User Story của PBI-06 chỉ nêu nhân viên kho nhưng bao cả việc của điều phối viên. PBI-08 gộp hai vai trò bằng chữ "hoặc".

## Cách kiểm chứng

1. Mở [DOC-01 L100 và L102](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L89-L103) ([bản trên máy](../../../fulfillops-n14-user/docs/sprint-3/01-business-requirements.md)).

   ![PBI-06 và PBI-08](anh/04/01-doc-01-pbi-06-pbi-08.png)

2. Mở [bảng actor DOC-02 L28–54](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/02-functional-specification.md?plain=1#L28-L54) ([bản trên máy](../../../fulfillops-n14-user/docs/sprint-3/02-functional-specification.md)).

   ![Bảng actor](anh/04/02-doc-02-bang-actor.png)

3. So từng use case:

| PBI | User Story ghi | Use case | Actor theo DOC-02 |
|---|---|---|---|
| PBI-06 | `WAREHOUSE_STAFF` | UC-17, UC-18 | `COORDINATOR` |
| PBI-06 | | UC-19 | `WAREHOUSE_STAFF` |
| PBI-08 | `COORDINATOR` hoặc `WAREHOUSE_STAFF` | UC-22, UC-24, UC-25 | `COORDINATOR` |
| PBI-08 | | UC-23 | `WAREHOUSE_STAFF` |

## Đúng ra phải thế nào

Mỗi User Story một vai trò. Ví dụ tách PBI-06 thành 06A (nhân viên kho, UC-19) và 06B (điều phối viên, UC-17, UC-18), PBI-08 làm tương tự.

## Ảnh hưởng

Khó phân công và nghiệm thu theo vai trò. PBI-06 bỏ sót nhu cầu của điều phối viên.

## Lưu ý khi trình bày

Mã nguồn phân quyền đúng theo `DOC-02`, nên lỗi nằm ở bảng PBI của `DOC-01`.
