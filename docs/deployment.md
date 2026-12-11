# Triển khai và khôi phục

## Kiến trúc

1. Người học mở trang tĩnh GitHub Pages.
2. Cầu nối nhúng một iframe do Google Apps Script cung cấp.
3. Hai bên xác minh origin, cửa sổ nguồn và mã kênh ngẫu nhiên trước khi trao đổi.
4. Iframe gọi đúng các hàm ứng dụng được cho phép qua `google.script.run`.
5. Backend kiểm tra phiên người dùng và chỉ trả dữ liệu của tài khoản đó.

Mật khẩu được gửi tới backend Google hiện có khi đăng nhập/đăng ký. Repository không chứa tài khoản, dữ liệu học viên, ID Sheet hoặc khóa ký phiên. Không đưa Sheet ra công khai và không dùng Google Sheets API trực tiếp từ trình duyệt.

Origin cho phép là `https://huynhcokho.github.io`. Chính sách origin của trình duyệt áp dụng cho cả tên miền, không tách từng đường dẫn repository. Chỉ xuất bản mã đáng tin cậy lên các trang cùng tên miền này.

## Backend Google

`apps-script/Code.gs` là bản nguồn mẫu đã bỏ ID riêng. Khi cài mới, đặt Script Property tên `SHEET_ID` trong giao diện quản trị Google Apps Script; không viết giá trị đó vào file hoặc GitHub Actions.

Dự án đang vận hành có cấu hình máy chủ riêng. Thêm `Bridge.html`, nhánh xử lý `bridge=1` trong `doGet(e)` và ba hàm `bridgeCall`, `bridgeJsonValue_`, `bridgeError_` từ bản nguồn mẫu để phục vụ cầu nối. Giữ nguyên cấu hình máy chủ, `Index.html` và các hàm nghiệp vụ. Tạo một deployment web app riêng cho Pages, chạy với chủ sở hữu và dùng cơ chế tài khoản sẵn có của ứng dụng. Không chuyển bản triển khai gốc sang phiên bản mới chỉ để phát hành Pages.

Cầu nối chỉ cho phép: `register`, `login`, `getBootstrapData`, `setCurrentCourse`, `saveLessonProgress`, `saveVocabulary`, `saveQuizResult`, `saveProfile`. Hàm quản trị không thuộc giao thức cầu nối. Thông báo lỗi hạ tầng không được chuyển nguyên văn về trình duyệt để tránh lộ cấu hình riêng.

## Frontend Pages

Đặt URL `/exec` của deployment cầu nối vào `assets/config.js`. Đây là cấu hình công khai. Không thay bằng URL Sheet hay URL trình chỉnh sửa Apps Script.

Pages dùng nhánh `main`, thư mục `/`, với entrypoint `index.html`. Không có bước build, mã chạy hoặc dữ liệu sinh tự động được chèn trong CI.

Trước push, chạy `npm test` và `npm run check:public`. Trình kiểm tra quét các file chuẩn bị công khai cùng toàn bộ commit/blob có thể truy cập từ refs trong checkout; nó tìm các mẫu phổ biến, không chứng minh mọi loại bí mật đều được phát hiện. Khi cần kiểm tra một giá trị riêng cụ thể, thực hiện riêng ngoài repo và chỉ ghi kết quả đếm.

## Khôi phục

Frontend: dùng `git revert` commit cần hoàn tác rồi push bình thường. Không force push hoặc viết lại lịch sử.

Backend: chuyển deployment cầu nối về phiên bản đã kiểm chứng trước đó. Bản triển khai web app gốc vẫn là deployment riêng. Mã nguồn trước thay đổi được sao lưu riêng trên máy của chủ sở hữu; không đưa backup vào repository.

## Giới hạn

Hai giao diện có lịch phát hành riêng nhưng cùng dùng một backend nghiệp vụ, quota Apps Script và Google Sheet. Khi Google hoặc backend gián đoạn, cả hai không thể đồng bộ. Cầu nối không cung cấp chế độ dữ liệu giả hay tự ghi đè bằng cache cũ.

Nhận dạng giọng nói có thể dùng dịch vụ của nhà cung cấp trình duyệt theo hành vi Web Speech API gốc; chỉ kích hoạt khi người học bấm và cấp quyền micro.
