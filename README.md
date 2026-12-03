# HÁI QUẺ BÌNH AN - ĐÓN NGÀN LỘC TẾT

Trò chơi gieo quẻ đầu năm thiết kế tối ưu để tải lên GitHub Pages và chạy mượt mà trên điện thoại lẫn máy tính.

## CẤU TRÚC THƯ MỤC

- `index.html`: Toàn bộ giao diện, các lớp SVG ống quẻ và 8 thẻ tre tách biệt, hiệu ứng pháo hoa, âm thanh Web Audio Tết và menu cài đặt.
- `bgm.mp3`: Nhạc nền Tết không lời (phối tự soạn, lặp liền mạch). Có thể thay bằng file mp3 của bạn, giữ nguyên tên `bgm.mp3`.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`: Icon app 3D hình hộp quẻ (hiện khi thêm ra màn hình chính).
- `bg.png`: Hình nền gốc giữ nguyên 100% thiết kế và bố cục.
- `sw.js`: Service Worker hỗ trợ chơi Offline toàn diện và tự động cập nhật khi có phiên bản mới.
- `manifest.json`: Cấu hình ứng dụng web (PWA) khi thêm ra màn hình chính điện thoại.
- `version.json`: Quản lý số phiên bản để tự động kiểm tra và cập nhật.

## HƯỚNG DẪN ĐƯA LÊN GITHUB PAGES

1. Tạo một Repository mới trên GitHub (ví dụ: `hai-que-tet`).
2. Tải toàn bộ 10 tệp trong gói này (`index.html`, `bg.png`, `bgm.mp3`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `sw.js`, `manifest.json`, `version.json`, `README.md`) lên thư mục gốc của Repository.
3. Vào **Settings** > **Pages** > mục **Branch**, chọn nhánh `main` và thư mục `/ (root)` rồi nhấn **Save**.
4. Mở đường link GitHub Pages được cấp để trải nghiệm.

## MẬT KHẨU CÀI ĐẶT QUẺ VÀ TỈ LỆ

- Mở nút **Cài đặt** (biểu tượng bánh răng) ở thanh dưới cùng > chọn **Quẻ Thẻ & Tỉ Lệ Trúng**.
- Nhập mật khẩu mặc định: `1234` để chỉnh sửa tên quẻ, nội dung hiển thị trên popup và tỉ lệ phần trăm của từng quẻ.


## CHỌN NHẠC NỀN TỪ YOUTUBE

- Cài đặt > tab **Âm thanh** > mục **Chọn Nhạc Nền** > chọn *Nhạc từ YouTube*.
- Tìm kiếm cần **YouTube Data API v3 key** (miễn phí, tạo ở Google Cloud). Dán vào mục *Khóa API YouTube*; nên giới hạn khóa theo tên miền GitHub Pages.
- Không có khóa vẫn thêm được bài bằng cách **dán link YouTube**.
- Tick các bài muốn dùng, game phát lần lượt và lặp lại. Không có mạng hoặc bài không phát được thì tự quay về nhạc mặc định.


## GHI CHÚ PHIÊN BẢN 1.3.6

- Sửa nhạc nền/âm thanh không phát trên iPhone khi bật công tắc im lặng (audioSession `playback`).
- Tăng âm lượng nhạc nền (0.55 → 0.9) và âm lượng nhạc dự phòng.
- Sửa lỗi giải mã `bgm.mp3` bị đánh dấu hỏng nhầm khi ẩn/hiện lại ứng dụng.
- `sw.js` không còn thất bại toàn bộ khi thiếu một tệp phụ; chỉ `index.html` là bắt buộc.
