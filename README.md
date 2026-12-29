# Cổng thông tin điện tử — Trung tâm GDNN–GDTX Dầu Tiếng (Bản Demo)

Bản Demo giao diện tương tác Cổng thông tin điện tử cho **Trung tâm Giáo dục nghề nghiệp – Giáo dục thường xuyên Dầu Tiếng** (trực thuộc Sở Giáo dục và Đào tạo TP. Hồ Chí Minh), thiết kế đáp ứng định hướng **Thông tư 37/2020/TT-BGDĐT** và **Thông tư 09/2024/TT-BGDĐT**.

- **Bản live (Cloudflare Workers Static Assets):** https://gdnn-gdtx-dau-tieng-demo.ths-organizer-nngocit.workers.dev

> **Lưu ý:** Toàn bộ nội dung, số liệu thống kê, tệp PDF xem trước và lịch công tác là **dữ liệu minh họa** phục vụ khảo sát, tư vấn và báo giá. Khi triển khai chính thức, máy chủ và cơ sở dữ liệu sẽ đặt tại Việt Nam kèm sao lưu tách biệt.

## Tính năng chính
- **Giao diện chuẩn cổng giáo dục công lập:** Full-bleed nền tràn mép, trục nội dung khóa thẳng `1320px`, font **Be Vietnam Pro** (`400 / 600 / 700`), không quảng cáo/popup, tối ưu tốc độ 4G.
- **Đổi bộ màu 1-click:** Mặc định **Xanh dương – Trắng** (`#0B4690`), có nút chuyển nhanh sang tông **Đỏ – Xanh kiểu Sở GD&ĐT TP.HCM**.
- **Đủ 9 chuyên mục chính:** Trang chủ, Giới thiệu, Tin tức & Sự kiện, Hoạt động dạy và học, Thư viện & Học liệu số, Tuyển sinh & Hướng nghiệp, CĐS & Bình dân học vụ số, Cải cách hành chính, Liên hệ & Góp ý.
- **Công khai giáo dục (TT 09/2024):** Lọc và tra cứu theo **05 năm học** (`2022–2023` đến `2026–2027`).
- **Văn bản & Biểu mẫu PDF:** Lọc kết hợp số/ký hiệu, loại văn bản, ngày ban hành, trích yếu; xem trước & in tài liệu.
- **Lịch công tác Tuần & Tháng:** Chuyển đổi Tuần ↔ Tháng, thêm sự kiện demo và **In lịch chuẩn A4**.
- **Kiểm duyệt hỏi đáp / góp ý & Quy trình duyệt bài 4 cấp (Demo CMS):** Chuyển vai trò trực tiếp giữa Tổ KHXH/KHTN → Tổ HC-TH & CLB Truyền thông → Lãnh đạo Trung tâm → Ban Chuyển đổi số, kèm **Nhật ký Audit Log** và **xuất dữ liệu gốc JSON/CSV thật**.
- **Mã QR thật** dẫn thẳng tới bản demo trên điện thoại (`assets/qr-demo.png`).

## Cấu trúc thư mục
```text
.
├── index.html                  # Khung HTML chính
├── styles.css                  # CSS thống nhất + CSS in A4
├── data.js                     # Dữ liệu mẫu minh họa
├── app.js                      # Logic SPA, bộ lọc, CMS 4 cấp, Audit Log
├── assets/                     # 8 ảnh minh họa tối ưu 4G + qr-demo.png
├── gdnn-gdtx-dau-tieng-demo/   # Cấu hình Cloudflare Workers Static Assets (public/)
└── screenshots/                # 4 ảnh chụp cuối (final-b-*)
```

*(Các thư mục hồ sơ nội bộ `Ho_so_website_TTGDNN_GDTX_Dau_Tieng/`, `VanBanPhapLy/` và ảnh chụp nháp được loại trừ khỏi Git qua `.gitignore`.)*

## Chạy cục bộ
```powershell
python -m http.server 8765
```
Sau đó mở `http://localhost:8765/`.

## Cập nhật & Deploy lên Cloudflare
Chép các tệp web đã sửa vào `gdnn-gdtx-dau-tieng-demo/public/` rồi chạy:
```powershell
cd gdnn-gdtx-dau-tieng-demo
cf deploy public
```
