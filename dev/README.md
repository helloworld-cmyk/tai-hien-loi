# Tái hiện 5 lỗi DR chọn bảo vệ

Năm lỗi trong sheet `DR - Findings` của GearLoop (nhóm SE_07), bản giao nộp v2.0.0 (commit `10b1095`). Đọc [00-chuan-bi.md](00-chuan-bi.md) trước để dựng bản demo và lấy tài khoản.

| File | Mức | Lỗi | Phần nghiệp vụ | Đã sửa? |
|---|---|---|---|---|
| [B01](01-B01-app-khong-khoi-dong-lai.md) | L3 | Lưu một cảnh báo, khởi động lại là app tắt hẳn | Cả hệ thống | Có, `f48060d` |
| [B02](02-B02-mot-may-giao-cho-hai-nguoi.md) | L3 | Một thiết bị giao cho hai người | Nhận đồ | Có, `1b26793` |
| [B03](03-B03-coc-khong-tu-hoan.md) | L3 | Quá 48 giờ cọc vẫn không hoàn | Tiền cọc | Có, `3260dcc` |
| [B05](04-B05-admin-huy-don-thong-bao-sai.md) | L2 | Admin hủy đơn: báo sai người hủy, hứa voucher không có | Hủy đơn | Chưa |
| [B07](05-B07-bien-ban-nhan-anh-chup-nam-2020.md) | L2 | Biên bản nhận ảnh khai chụp từ 2020 | Bằng chứng bàn giao | Chưa |

Ba bản sửa nằm trên nhánh `dr11/fix-auto-release`. Nhánh này **mới có ở máy, chưa push**; trên repo minh chứng chỉ có ba file patch. Thầy hỏi link nhánh thì đưa patch.

## Trước ngày demo

1. Trong `moi-truong/`, chạy `./dung.sh moi` và `./dung.sh sua` để build sẵn hai image.
2. Chạy thử `./dung.sh test B02 truoc` một lần.
3. Để sẵn một ảnh JPG/PNG trên Desktop.
4. Mở sẵn một cửa sổ thường và một cửa sổ ẩn danh.

## Mỗi lỗi bắt đầu từ database sạch

| Lỗi | Lệnh đầu tiên |
|---|---|
| B01, B02, B03, B05, B07 | `./dung.sh moi` |

Làm liền hai lỗi mà không dựng lại thì đơn thuê cũ còn đó: số đơn lệch so với hướng dẫn, và B01 không xảy ra nữa.
