# HÁI QUẺ BÌNH AN - ĐÓN NGÀN LỘC TẾT

Trò chơi gieo quẻ đầu năm thiết kế tối ưu để tải lên GitHub Pages và chạy mượt mà trên điện thoại lẫn máy tính.

## CẤU TRÚC THƯ MỤC

- `index.html`: Toàn bộ giao diện, các lớp SVG ống quẻ và 8 thẻ tre tách biệt, hiệu ứng pháo hoa, âm thanh Web Audio Tết và menu cài đặt.
- `bgm.mp3`: Nhạc nền Tết không lời (phối tự soạn, lặp liền mạch). Có thể thay bằng file mp3 của bạn, giữ nguyên tên `bgm.mp3`.
- `bg.png`: Hình nền gốc giữ nguyên 100% thiết kế và bố cục.
- `sw.js`: Service Worker hỗ trợ chơi Offline toàn diện và tự động cập nhật khi có phiên bản mới.
- `manifest.json`: Cấu hình ứng dụng web (PWA) khi thêm ra màn hình chính điện thoại.
- `version.json`: Quản lý số phiên bản để tự động kiểm tra và cập nhật.

## HƯỚNG DẪN ĐƯA LÊN GITHUB PAGES

1. Tạo một Repository mới trên GitHub (ví dụ: `hai-que-tet`).
2. Tải toàn bộ 7 tệp trong gói này (`index.html`, `bg.png`, `bgm.mp3`, `sw.js`, `manifest.json`, `version.json`, `README.md`) lên thư mục gốc của Repository.
3. Vào **Settings** > **Pages** > mục **Branch**, chọn nhánh `main` và thư mục `/ (root)` rồi nhấn **Save**.
4. Mở đường link GitHub Pages được cấp để trải nghiệm.

## MẬT KHẨU CÀI ĐẶT QUẺ VÀ TỈ LỆ

- Mở nút **Cài đặt** (biểu tượng bánh răng) ở thanh dưới cùng > chọn **Quẻ Thẻ & Tỉ Lệ Trúng**.
- Nhập mật khẩu mặc định: `1234` để chỉnh sửa tên quẻ, nội dung hiển thị trên popup và tỉ lệ phần trăm của từng quẻ.
