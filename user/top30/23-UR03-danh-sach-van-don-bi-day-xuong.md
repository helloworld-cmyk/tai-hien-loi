# 23. Danh sách vận đơn bị đẩy xuống, chừa khoảng trắng lớn

- **Finding ID:** `202416182-UR03-B03-23` · **Chọn bảo vệ:** Không
- **Tài khoản:** `coordinator01`
- **Màn hình:** 1366×768

**Lỗi:** chọn vận đơn nháp thì danh sách bên trái tụt xuống đáy khung.

## Cách tái hiện

1. **Vận đơn và bàn giao** → cuộn tới **Danh sách vận đơn & bàn giao nguyên lô** → chọn một vận đơn "Nháp". Phía trên danh sách là khoảng trắng.

   ![Khoảng trắng](anh/23/01-khoang-trang-tren-danh-sach.png)

2. Chọn một vận đơn "Đã có kết quả" (của `th-18-du`): khung chi tiết ngắn lại, danh sách nhảy lên.

   ![Danh sách nhảy](anh/23/03-chon-van-don-khac-danh-sach-nhay.png)

## Đúng ra phải thế nào

Danh sách và chi tiết canh theo đỉnh, danh sách không nhảy khi đổi dòng.

## Căn cứ

- `.ops-grid { align-items: end }` ([styles.css L1451–1456](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/styles.css#L1451-L1456)) dùng cho hai cột ở [CarrierHandoverPanel.tsx L555](https://github.com/naclnacloh2o-blip/fulfillops/blob/f7e18da00e584b84fbe18edd2d4c4b067abf1ccc/frontend/src/features/transport/CarrierHandoverPanel.tsx#L555).
- Muốn chỉ cho thầy: chuột phải vào một dòng vận đơn → **Inspect**, đi ngược lên tới thẻ `ops-grid` gần nhất (trang có nhiều thẻ cùng tên), đổi `align-items` thành `start`. Danh sách lên đúng chỗ ngay.

## Ảnh hưởng

Tưởng không có vận đơn nào; mỗi lần đổi dòng lại mất vị trí đang đọc.

## Lưu ý khi trình bày

Tọa độ tùy dữ liệu. Sổ ghi 722 → 1215 → 1046 px; bản demo đo 722 → 1363 → 770 px (đỉnh khung, dòng đầu khi chọn nháp, dòng đầu khi chọn vận đơn đã có kết quả).
