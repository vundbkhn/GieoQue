# Hái Quẻ Bình An – Đón Ngàn Lộc Tết

## Chạy thử
- Mở thư mục bằng VS Code + Live Server, hoặc chạy `python3 -m http.server 8000` rồi vào `http://localhost:8000`.
- Không mở `index.html` trực tiếp bằng `file://` nếu muốn kiểm tra Service Worker/offline.

## Đưa lên GitHub Pages
1. Tạo repository mới.
2. Upload toàn bộ file trong thư mục này lên nhánh `main` (đặt `index.html` ở root).
3. Vào Settings → Pages → Deploy from a branch → `main` / `/ (root)`.
4. Mở URL GitHub Pages. Truy cập lần đầu khi có mạng để cache tài nguyên, sau đó có thể chạy offline.

## Tính năng
- Chạm ống quẻ: lắc 4 giây, phát âm thanh rung/lắc, sau đó hiện quẻ trong popup và pháo hoa.
- Nhạc nền Tết không lời được tạo bằng Web Audio API, không dùng Media Session/không tạo tiến trình phát nền màn hình khoá.
- Nút nhạc bật/tắt; do giới hạn autoplay của iOS/Safari, âm thanh có thể chỉ bắt đầu sau lần chạm đầu tiên.
- Cài đặt: chỉnh nội dung và trọng số của 8 quẻ; lưu trên thiết bị.
- Lịch sử: lưu 100 lần gieo gần nhất trên thiết bị.
- Service Worker cache các tài nguyên cốt lõi và kiểm tra cập nhật khi online.
- Phiên bản hiện tại: 1.0.0.

## Lưu ý tỉ lệ
Các trọng số người dùng cung cấp cộng lại thành 90 (20 + 7×10). Game dùng chúng làm trọng số tương đối và tự chuẩn hoá khi rút thẻ: quẻ 1 tương đương 22,22%; mỗi quẻ còn lại tương đương 11,11%.
