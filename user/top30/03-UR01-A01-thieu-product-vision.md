# 03. Tài liệu dùng làm Product Vision thiếu phần lớn cấu phần

- **Finding ID:** `202416182-UR01-A01-03` · **Chọn bảo vệ:** Có
- **Loại:** lỗi tài liệu, không cần chạy ứng dụng

**Lỗi:** `DOC-01` §1 (L11–47) được dùng làm Product Vision nhưng không có tuyên bố tầm nhìn, định vị khác biệt, chỉ số thành công đo được, nguyên tắc/giả định/rủi ro.

## Cách kiểm chứng

1. Mở [DOC-01 L1–76 trên GitHub](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/docs/sprint-3/01-business-requirements.md?plain=1#L1-L76) hoặc [bản trên máy](../../../fulfillops-n14-user/docs/sprint-3/01-business-requirements.md).
2. Tiêu đề file là "Đặc tả Yêu cầu Nghiệp vụ", không phải Product Vision.

   ![DOC-01 mục 1](anh/03/01-doc-01-muc-1.png)

3. Đối chiếu từng cấu phần:

| Cấu phần | Có trong DOC-01? |
|---|---|
| Tuyên bố tầm nhìn | Không |
| Người dùng và bài toán | Có (L13–36) |
| Giá trị khác biệt, định vị | Không. §1.4 (L38–47) chỉ liệt kê giá trị, không so với cách làm khác |
| Phạm vi và ưu tiên | Một phần: có phạm vi (§1.5–1.6), không có ưu tiên |
| Chỉ số thành công đo được | Không. `BO-01..08` chỉ định tính |
| Nguyên tắc, giả định, rủi ro | Không |

## Đúng ra phải thế nào

Có một Product Vision đủ các phần trên để đối chiếu User Story với nó.

## Ảnh hưởng

Không có chuẩn để kiểm tra User Story có phù hợp Product Vision hay không.

## Lưu ý khi trình bày

- Bộ 6 cấu phần là tiêu chí dùng trong lần review này, không phải tài liệu của Nhóm 14 đưa ra. Thầy có thể hỏi về điểm này.
- Checklist v2 ghi Product Vision dựa trên `Kế hoạch Agile.xlsx`. File đó không có trong bộ được review, nên kết luận chỉ áp dụng cho `DOC-01`.
