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

Dự án đang vận hành có cấu hình máy chủ riêng. Thêm `Bridge.html`, nhánh xử lý `bridge=1` trong `doGet(e)` và ba hàm `bridgeCall`, `bridgeJsonValue_`, `bridgeError_` từ bản nguồn mẫu để phục vụ cầu nối. Luôn giữ cấu hình máy chủ riêng khi áp dụng thay đổi mã nguồn; không thay toàn bộ dự án bằng bản mẫu công khai. Cầu nối Pages dùng deployment web app riêng, chạy với chủ sở hữu và dùng cơ chế tài khoản sẵn có của ứng dụng. Khi chỉ phát hành Pages, giữ `Index.html` và phiên bản deployment ứng dụng gốc.

Cầu nối chỉ cho phép: `register`, `login`, `getBootstrapData`, `setCurrentCourse`, `saveLessonProgress`, `saveVocabulary`, `saveQuizResult`, `saveProfile`. Hàm quản trị không thuộc giao thức cầu nối. Thông báo lỗi hạ tầng không được chuyển nguyên văn về trình duyệt để tránh lộ cấu hình riêng.

### Cập nhật đồng thời hai giao diện

Khi đợt phát hành bao gồm ứng dụng Apps Script gốc, tạo `Index.html` độc lập từ `index.html` theo các bước sau:

1. Chuẩn hóa xuống dòng CRLF/CR thành LF.
2. Bỏ ba thẻ script ngoài trỏ tới `assets/config.js`, `assets/gas-client.js` và `assets/learning.js`. Apps Script gốc dùng trực tiếp `google.script.run` do Google cung cấp.
3. Chuẩn hóa xuống dòng của `assets/learning.js`, rồi chèn toàn bộ nội dung tệp ngay trước dòng `const Learning=window.ChineseLearning;` trong khối script ứng dụng. Giữ nguyên phần giao diện và logic còn lại.
4. Cập nhật tệp `Index` trong trình soạn thảo Apps Script bằng bản vừa tạo. Áp dụng các thay đổi backend cần thiết và giữ nguyên cấu hình riêng đang vận hành.

Tạo một phiên bản Apps Script mới, rồi cập nhật cả deployment ứng dụng gốc và deployment cầu nối hiện có sang phiên bản đó. Hai deployment vẫn giữ ID và URL riêng. Sau phát hành, kiểm tra cả hai giao diện đọc được hai khóa và cùng dữ liệu; chỉ thực hiện kiểm tra ghi bằng tài khoản và thao tác được phép.

### Thêm nội dung HSK1

`data/hsk1-30.json` chỉ chứa giáo trình công khai; `data/hsk1-reference.json` giữ danh sách đối chiếu và nguồn. `node scripts/export-hsk1.cjs` xuất một hàng HSK1 cho `Courses` và 30 hàng cho `Curriculum` sang TSV. Trong bảng riêng tư đã cấu hình, thêm hàng khóa mới và nối các bài vào cuối dữ liệu hiện có. Hàng `Curriculum` dùng các cột hiện hành A:G và JSON nội dung bài ở cột H `content`. Không ghi ID bảng, tài khoản học viên, tiến độ hay token vào tệp xuất hoặc repository.

`content` lưu JSON giới hạn 48.000 ký tự mỗi bài và được đọc như dữ liệu, không thực thi. Khóa nền tảng cũ vẫn hợp lệ khi cột H trống. Migration chỉ thêm H khi tiêu đề A:G khớp; nếu tiêu đề khác hoặc bị đổi thứ tự, backend dừng và giữ nguyên bảng để kiểm tra.

Trước khi nhập dữ liệu, lưu bản sao các tab `Courses` và `Curriculum`; ghi nhận tiêu đề, mã khóa và số bài của từng khóa từ dữ liệu mới nhất. Thêm `hsk1-30` vào hàng trống mới của `Courses`, không thay hàng khóa đang có. Chỉ nối những cặp mã khóa/ngày chưa tồn tại vào cuối `Curriculum`; nếu đã có thì đối chiếu nội dung trước khi quyết định cập nhật.

Sau khi nhập, `Courses` phải còn cả `nen-tang-30` và `hsk1-30`, mỗi mã đúng một hàng; `Curriculum` phải có đủ ngày 1–30 cho từng mã, tổng cộng 60 bài của hai khóa. Đối chiếu lại trạng thái bật/tắt và thông tin khóa nền tảng với bản sao trước nhập, không chỉ đếm số bài. Sau đó phát hành backend đọc cột H; nếu cập nhật cả hai giao diện, dùng quy trình đồng thời ở trên, còn phát hành riêng Pages thì chỉ chuyển deployment cầu nối.

## Frontend Pages

Đặt URL `/exec` của deployment cầu nối vào `assets/config.js`. Đây là cấu hình công khai. Không thay bằng URL Sheet hay URL trình chỉnh sửa Apps Script.

Pages dùng nhánh `main`, thư mục `/`, với entrypoint `index.html`. Không có bước build, mã chạy hoặc dữ liệu sinh tự động được chèn trong CI.

Trước push, chạy `npm test` và `npm run check:public`. Trình kiểm tra quét các file chuẩn bị công khai cùng toàn bộ commit/blob có thể truy cập từ refs trong checkout; nó tìm các mẫu phổ biến, không chứng minh mọi loại bí mật đều được phát hiện. Khi cần kiểm tra một giá trị riêng cụ thể, thực hiện riêng ngoài repo và chỉ ghi kết quả đếm.

## Khôi phục

Frontend: dùng `git revert` commit cần hoàn tác rồi push bình thường. Không force push hoặc viết lại lịch sử.

Backend: chuyển các deployment đã cập nhật về phiên bản đã kiểm chứng trước đó; đợt nâng cấp đồng thời cần kiểm tra cả deployment gốc và cầu nối. Hai deployment giữ ID riêng. Mã nguồn trước thay đổi được sao lưu riêng trên máy của chủ sở hữu; không đưa backup vào repository.

## Giới hạn

Hai giao diện có lịch phát hành riêng nhưng cùng dùng một backend nghiệp vụ, quota Apps Script và Google Sheet. Khi Google hoặc backend gián đoạn, cả hai không thể đồng bộ. Cầu nối không cung cấp chế độ dữ liệu giả hay tự ghi đè bằng cache cũ.

Nhận dạng giọng nói có thể dùng dịch vụ của nhà cung cấp trình duyệt theo hành vi Web Speech API gốc; chỉ kích hoạt khi người học bấm và cấp quyền micro.
