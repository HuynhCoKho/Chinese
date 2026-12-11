# Chinese Tutor

Ứng dụng học tiếng Trung bằng tiếng Việt. Giao diện chạy trực tiếp tại **[GitHub Pages](https://huynhcokho.github.io/Chinese/)**.

Gồm tài khoản học viên, chọn khóa học, giáo trình từng ngày, bài tập, sổ tay từ vựng, flashcard, luyện hội thoại, kiểm tra, hồ sơ và báo cáo tiến độ. Giao diện, nội dung hiển thị và logic học tập được chuyển từ ứng dụng Apps Script hiện có.

Riêng thanh đầu trang Pages được thu gọn theo yêu cầu: tên người dùng và nút Đăng xuất luôn nằm cạnh nhau trên một hàng; tên dài được rút gọn khi màn hình hẹp, còn ô chọn khóa học có thể xuống hàng riêng.

## Dữ liệu dùng chung

GitHub Pages phục vụ HTML/CSS/JavaScript. Google Apps Script xử lý đăng nhập và đọc/ghi Google Sheet riêng tư. Hai giao diện dùng cùng tài khoản và dữ liệu học tập; phiên đăng nhập lưu riêng theo từng website.

ID Google Sheet, dữ liệu học viên và khóa ký phiên không nằm trong repository. URL deployment Apps Script trong `assets/config.js` là địa chỉ dịch vụ công khai, không phải ID Sheet hay khóa truy cập.

Giao diện Pages được phát hành độc lập. Cầu nối có deployment riêng; bản Apps Script gốc tiếp tục dùng phiên bản đã phát hành của nó. Hai bản cùng phụ thuộc dịch vụ Google và Sheet để đồng bộ dữ liệu.

## Cấu trúc

- `index.html`: giao diện và logic học tập gốc.
- `assets/gas-client.js`: chuyển các lời gọi `google.script.run` qua iframe Google.
- `assets/config.js`: địa chỉ deployment cầu nối.
- `apps-script/`: mã máy chủ mẫu không chứa cấu hình riêng.
- `tests/`: kiểm tra cầu nối và khả năng giữ nguyên giao diện.

## Kiểm tra cục bộ

Cần Node.js 22 trở lên. Không cần cài dependency.

```sh
npm test
npm run check:public
```

Mở website qua HTTP để xem giao diện. Cầu nối thật chỉ nhận origin GitHub Pages đã cấu hình; localhost không được đọc/ghi dữ liệu thật. Bài kiểm tra mô phỏng xác minh giao thức, không thay thế kiểm tra trên website đã triển khai.

## Vận hành

Push `main` để GitHub Pages phát hành từ thư mục gốc. Xem [hướng dẫn triển khai](docs/deployment.md) trước khi thay endpoint hoặc backend.

Luyện hội thoại giữ nguyên bộ phản hồi theo quy tắc của ứng dụng gốc. Phát âm và nhận dạng giọng nói phụ thuộc Web Speech API, giọng có sẵn và quyền micro của trình duyệt. Đây không phải một dịch vụ mô hình AI mới.
