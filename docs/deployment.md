# Triển khai và khôi phục

## Kiến trúc

1. Người học mở trang tĩnh GitHub Pages.
2. Cầu nối nhúng một iframe do Google Apps Script cung cấp.
3. Hai bên xác minh origin, cửa sổ nguồn và mã kênh ngẫu nhiên trước khi trao đổi.
4. Iframe gọi đúng các hàm ứng dụng được cho phép qua `google.script.run`.
5. Backend kiểm tra phiên người dùng và chỉ trả dữ liệu của tài khoản đó.

Mật khẩu được gửi tới backend Google hiện có khi đăng nhập/đăng ký. Repository không chứa tài khoản, dữ liệu học viên, ID Sheet hoặc khóa ký phiên. Không đưa Sheet ra công khai và không dùng Google Sheets API trực tiếp từ trình duyệt.

Origin cho phép là `https://huynhcokho.github.io`. Chính sách origin của trình duyệt áp dụng cho cả tên miền, không tách từng đường dẫn repository. Chỉ xuất bản mã đáng tin cậy lên các trang cùng tên miền này.

## Thêm nội dung HSK3

Chạy `npm run export:hsk3` để tạo năm tệp trong `E:/Xingchi/exports/Chinese-HSK3-90-ngay`. Dữ liệu nguồn là `data/hsk3-90.json`; danh sách đối chiếu 500 mục từ cấp 3 ở `data/hsk3-reference.json`.

1. Sao lưu đúng hai vùng `Courses!A1:D1000` và `Curriculum!A1:H1000` qua giao diện Google Sheets vào thư mục backup ngày trên ổ E. Kiểm tra tiêu đề, số hàng, mã khóa, trạng thái hoạt động và SHA-256 trước khi ghi. TSV sao chép từ Sheet có thể bao ô trong dấu nháy; dùng bộ đọc TSV hỗ trợ ô quoted khi so sánh.
2. Đọc bản mới nhất, chỉ nối các cặp `hsk3-90`/ngày chưa tồn tại. Khi có đủ ba khóa cũ và 120 bài, vùng nối bắt đầu tại hàng 122, nhưng phải xác minh lại thực tế trước mỗi lần nhập. Không ghi đè hàng cũ; không dựa vào số hàng trong tài liệu để bỏ qua bước đọc.
3. Đọc lại toàn bộ 90 hàng, so sánh từng ô với `Curriculum-HSK3-rows.tsv`, xác nhận ngày 1–90 duy nhất và JSON không bị cắt. Chỉ sau đó thêm hàng `Courses-HSK3-row.tsv` để bật khóa. Bốn mã khóa phải có đúng một hàng mỗi mã; 120 bài cũ và metadata khóa cũ phải khớp backup.
4. Tạo bản `Index.html` độc lập theo quy trình dưới đây, chỉ thay giao diện Apps Script và giữ nguyên backend/cấu hình riêng. Phát hành cả hai deployment hiện có, sau đó Pages; kiểm tra dropdown, bài học đầu/giữa/cuối, đề 70 câu/78 phút và đọc lại kết quả lưu trên tài khoản kiểm thử hiện có.

HSK3 dùng schema tám cột hiện tại, không cần thay cấu hình hoặc quyền truy cập Sheet. Phần viết câu dùng mô tả tình huống thay tranh của đề thật và chấm theo các đáp án mẫu đã biên soạn; xem giới hạn trong [hướng dẫn HSK3](hsk3-90.md).

## Backend Google

### Thêm nội dung HSK4

Khóa `hsk4-120` có 120 bài; nguồn `data/hsk4-120.json` và danh sách 1.000 mục từ cấp 4 `data/hsk4-reference.json`. Chạy `npm run export:hsk4`; bộ xuất từ chối ghi đè tệp đã có, có thể truyền thư mục xuất mới.

Sao lưu và đọc lại đúng hai tab `Courses`, `Curriculum` trước khi nối dữ liệu. Chỉ nối các cặp `hsk4-120`/ngày còn thiếu theo lô, rồi đọc lại toàn bộ 120 bài để so từng ô với TSV. Xác nhận đủ ngày 1–120, JSON nguyên vẹn và mọi hàng cũ khớp bản sao lưu trước khi bật một hàng khóa **HSK4** ở `Courses`. Không đọc hoặc thay tài khoản, tiến độ của học viên để nhập giáo trình.

Schema backend được giữ nguyên. Hai giao diện cần bản `assets/learning.js` mới: HSK4 có đồng hồ 80 phút và 70 câu, trong đó 69 câu chấm tự động và một đoạn văn mở tự đánh giá. Năm câu viết có hướng dẫn dùng mô tả tình huống thay tranh của đề thật; phần viết đoạn có bài mẫu và tiêu chí, cần người học/giáo viên nhận xét. Báo cáo nhận diện kết quả đề theo 69 câu tự chấm, không quy đổi thành điểm chứng chỉ. Nội dung bài viết mở chỉ còn trong lượt làm hiện tại; backend lưu kết quả tổng hợp, không lưu nguyên văn bài viết.

Tạo `Index.html` độc lập theo quy trình phía dưới, cập nhật cả hai deployment hiện có cùng phiên bản mới và phát hành Pages. Kiểm tra bài đầu/giữa/cuối, ba đề ở ngày 114/117/120, trường nhập đoạn văn, đồng hồ và kết quả lưu bằng tài khoản kiểm thử đã có. Muốn hoàn tác nội dung, tắt riêng trạng thái `active` của `hsk4-120` và giữ dữ liệu tiến độ; hoàn tác giao diện bằng phiên bản đã sao lưu.

### Thêm nội dung HSK5

Khóa `hsk5-150` có 150 ngày; nguồn biên soạn `scripts/build-hsk5.cjs`, danh sách đối chiếu `data/hsk5-reference.json`, ngân hàng ba đề `data/hsk5-mocks.json`. Chạy `npm run build:hsk5` để tạo `data/hsk5-150.json`, rồi `npm run export:hsk5 -- <thư-mục-xuất-mới>`. Bộ xuất tạo đúng năm tệp và từ chối ghi đè bản đã có.

Đọc bản mới nhất và sao lưu đúng hai tab `Courses`, `Curriculum`. Đối chiếu metadata khóa và từng cặp mã/ngày trước khi chỉ nối dữ liệu thiếu. Đọc lại đủ 150 bài, so sánh từng ô với TSV, ngày 1–150 duy nhất và JSON nguyên vẹn; kiểm tra mọi hàng khóa/giáo trình cũ khớp backup. Chỉ sau đó bật đúng một hàng HSK5 trong `Courses`. Giữ schema tám cột, cấu hình riêng và dữ liệu học viên.

Giao diện hỗ trợ đề 105 phút, 35 nghe + 35 đọc + hai bài viết mở ở ngày 143/146/150. Điểm tự động tính trên 70 câu, hai đoạn văn chỉ tự đánh giá theo rubric; nguyên văn bài viết không gửi vào bản ghi điểm. Backend cần nhận bài có tiền tố `Tự đánh giá đoạn văn:` với `answer` rỗng, vẫn yêu cầu đáp án cho bài tự chấm; kiểm tra parser hiện tại trước phát hành. Tái tạo Index độc lập theo quy trình bên dưới và chuyển cả hai deployment hiện có sang cùng phiên bản, rồi phát hành Pages. Kiểm tra khóa xuất hiện, bài đầu/giữa/cuối, đủ 72 câu, hai ô viết, đồng hồ, hết giờ/nộp một lần và kết quả được lưu bằng tài khoản kiểm thử đã có. Mô phỏng cục bộ không thay kiểm tra các bản đang phục vụ.

Hoàn tác dữ liệu: tắt riêng `active` của `hsk5-150`, giữ tiến độ; hoàn tác giao diện bằng phiên bản đã sao lưu và chuyển cả hai deployment về phiên bản trước. Xem [lộ trình HSK5](hsk5-150.md) để biết đầu vào và giới hạn bài luyện.

### Thêm nội dung HSK6

Khóa `hsk6-180` có 180 ngày; nguồn từ vựng `data/hsk6-reference.json`, 120 đơn vị chủ đề `data/hsk6-units-a.json` và `data/hsk6-units-b.json`. Chạy `npm run build:hsk6` để tạo ngân hàng ba đề `data/hsk6-mocks.json` và giáo trình `data/hsk6-180.json`, rồi `npm run export:hsk6` để xuất năm tệp vào `E:/Xingchi/exports/Chinese-HSK6-180-ngay`; có thể truyền thư mục đích mới để không ghi đè gói đã duyệt.

Khóa bổ sung 1.800 mục từ serial 3601–5400, phân thành 120 bài mới x 15 từ. Ngày 1–168 có 24 tuần, mỗi tuần năm bài mới và hai ngày ôn; ngày 169–180 có tổng ôn, chữa lỗi và ba đề ở ngày 171/175/180. Dữ liệu giữ nguyên schema tám cột, mỗi ô `content` dưới 28.000 ký tự (hai ô từng bị cắt khi dán ở mốc này) và không vượt giới hạn payload Apps Script.

Trước khi nhập, sao lưu đúng hai tab `Courses` và `Curriculum` theo quy trình HSK3 ở trên. Đọc bản mới nhất, xác nhận thứ tự tiêu đề và trạng thái các khóa hiện có; chỉ nối mã `hsk6-180` và cặp mã/ngày còn thiếu. Đọc lại toàn bộ 180 hàng, so từng ô với `Curriculum-HSK6-rows.tsv`, xác nhận các hàng cũ và metadata không đổi. Chỉ thêm/bật một hàng HSK6 trong `Courses` sau khi đã đọc lại nội dung đầy đủ. Không đọc hoặc thay tiến độ và dữ liệu người học.

Giao diện Pages và `Index.html` cần dùng `assets/learning.js` có thời lượng HSK6 120 phút. Đề tham khảo gồm 40 câu nghe, 40 câu đọc và hai bài viết mở; 80 câu trắc nghiệm chấm tự động, hai bài viết tự đánh giá theo rubric. Mỗi đề dùng câu hỏi tự biên soạn từ các bài học, không phải đề chính thức. Sau khi cập nhật, phát hành Pages và cả hai deployment Apps Script hiện có theo quy trình phía dưới; giữ nguyên ID, URL và cấu hình riêng. Kiểm tra khóa, bài đầu/giữa/cuối, đề 82 mục, đồng hồ và kết quả tổng hợp bằng tài khoản kiểm thử đã có.

Hoàn tác dữ liệu: chỉ tắt `active` của `hsk6-180`, giữ bài học và tiến độ; hoàn tác giao diện bằng bản đã sao lưu và chuyển cả hai deployment về phiên bản đã kiểm chứng trước.

`apps-script/Code.gs` là bản nguồn mẫu đã bỏ ID riêng. Khi cài mới, đặt Script Property tên `SHEET_ID` trong giao diện quản trị Google Apps Script; không viết giá trị đó vào file hoặc GitHub Actions.

Dự án đang vận hành có cấu hình máy chủ riêng. Thêm `Bridge.html`, nhánh xử lý `bridge=1` trong `doGet(e)` và ba hàm `bridgeCall`, `bridgeJsonValue_`, `bridgeError_` từ bản nguồn mẫu để phục vụ cầu nối. Luôn giữ cấu hình máy chủ riêng khi áp dụng thay đổi mã nguồn; không thay toàn bộ dự án bằng bản mẫu công khai. Cầu nối Pages dùng deployment web app riêng, chạy với chủ sở hữu và dùng cơ chế tài khoản sẵn có của ứng dụng. Khi chỉ phát hành Pages, giữ `Index.html` và phiên bản deployment ứng dụng gốc.

Cầu nối chỉ cho phép: `register`, `login`, `getBootstrapData`, `setCurrentCourse`, `saveLessonProgress`, `saveVocabulary`, `saveQuizResult`, `saveProfile`. Hàm quản trị không thuộc giao thức cầu nối. Thông báo lỗi hạ tầng không được chuyển nguyên văn về trình duyệt để tránh lộ cấu hình riêng.

### Cập nhật đồng thời hai giao diện

Tab **Bộ thủ** nằm trong `index.html`, gồm nút điều hướng và iframe trỏ đến trang tra cứu đã có. Iframe chỉ nhận URL khi mở tab lần đầu, không gửi token hay dữ liệu học viên qua cầu nối. Khi đổi tab này, áp dụng quy trình đồng bộ dưới đây để Pages và Apps Script cùng hiển thị.

Địa chỉ anh cung cấp mở CK Station, bên trong nhúng ứng dụng 214 Bộ Thủ. CK Station từ chối được nhúng trên Pages; vì vậy iframe dùng địa chỉ ứng dụng Bộ Thủ đang hiển thị bên trong CK Station, còn nút **Mở trang riêng** giữ địa chỉ CK Station gốc. Không sao chép lại nội dung hay sửa ứng dụng nguồn.

Khi đợt phát hành bao gồm ứng dụng Apps Script gốc, tạo `Index.html` độc lập từ `index.html` theo các bước sau:

1. Chuẩn hóa xuống dòng CRLF/CR thành LF.
2. Bỏ ba thẻ script ngoài trỏ tới `assets/config.js`, `assets/gas-client.js` và `assets/learning.js`. Apps Script gốc dùng trực tiếp `google.script.run` do Google cung cấp.
3. Chuẩn hóa xuống dòng của `assets/learning.js`, rồi chèn toàn bộ nội dung tệp ngay trước dòng `const Learning=window.ChineseLearning;` trong khối script ứng dụng. Giữ nguyên phần giao diện và logic còn lại.
4. Cập nhật tệp `Index` trong trình soạn thảo Apps Script bằng bản vừa tạo. Áp dụng các thay đổi backend cần thiết và giữ nguyên cấu hình riêng đang vận hành.

Tạo một phiên bản Apps Script mới, rồi cập nhật cả deployment ứng dụng gốc và deployment cầu nối hiện có sang phiên bản đó. Hai deployment vẫn giữ ID và URL riêng. Sau phát hành, kiểm tra cả hai giao diện đọc được các khóa và cùng dữ liệu; chỉ thực hiện kiểm tra ghi bằng tài khoản và thao tác được phép.

### Thêm nội dung HSK1

`data/hsk1-30.json` chỉ chứa giáo trình công khai; `data/hsk1-reference.json` giữ danh sách đối chiếu và nguồn. `node scripts/export-hsk1.cjs` xuất một hàng HSK1 cho `Courses` và 30 hàng cho `Curriculum` sang TSV. Trong bảng riêng tư đã cấu hình, thêm hàng khóa mới và nối các bài vào cuối dữ liệu hiện có. Hàng `Curriculum` dùng các cột hiện hành A:G và JSON nội dung bài ở cột H `content`. Không ghi ID bảng, tài khoản học viên, tiến độ hay token vào tệp xuất hoặc repository.

`content` lưu JSON giới hạn 48.000 ký tự mỗi bài và được đọc như dữ liệu, không thực thi. Khóa nền tảng cũ vẫn hợp lệ khi cột H trống. Migration chỉ thêm H khi tiêu đề A:G khớp; nếu tiêu đề khác hoặc bị đổi thứ tự, backend dừng và giữ nguyên bảng để kiểm tra.

Trước khi nhập dữ liệu, lưu bản sao các tab `Courses` và `Curriculum`; ghi nhận tiêu đề, mã khóa và số bài của từng khóa từ dữ liệu mới nhất. Thêm `hsk1-30` vào hàng trống mới của `Courses`, không thay hàng khóa đang có. Chỉ nối những cặp mã khóa/ngày chưa tồn tại vào cuối `Curriculum`; nếu đã có thì đối chiếu nội dung trước khi quyết định cập nhật.

Sau khi nhập, `Courses` phải còn cả `nen-tang-30` và `hsk1-30`, mỗi mã đúng một hàng; `Curriculum` phải có đủ ngày 1–30 cho từng mã, tổng cộng 60 bài của hai khóa. Đối chiếu lại trạng thái bật/tắt và thông tin khóa nền tảng với bản sao trước nhập, không chỉ đếm số bài. Sau đó phát hành backend đọc cột H; nếu cập nhật cả hai giao diện, dùng quy trình đồng thời ở trên, còn phát hành riêng Pages thì chỉ chuyển deployment cầu nối.

### Thêm nội dung HSK2

`data/hsk2-60.json` là nguồn nội dung khóa HSK2 trong 60 ngày. Chạy `npm run export:hsk2` để tạo `Courses-HSK2-row.tsv`, `Curriculum-HSK2-rows.tsv`, `Curriculum-HSK2.tsv`, `HSK2-60-ngay.json` và `Lo-trinh-HSK2-60-ngay.md` trong thư mục xuất mặc định. Có thể truyền thư mục thử riêng: `node scripts/export-hsk2.cjs <thư-mục-xuất>`. Bảng `Curriculum-HSK2.tsv` có hàng tiêu đề; tệp `Curriculum-HSK2-rows.tsv` chỉ chứa các hàng dữ liệu để nối vào bảng hiện tại.

Trước khi chỉnh Sheet:

1. Trong giao diện Google Sheets, mở lần lượt tab `Courses` và `Curriculum`, rồi tải đúng tab hoặc sao chép vùng dữ liệu của tab đó thành TSV qua clipboard. Lưu đúng hai bản này vào thư mục backup ngày, ví dụ `E:\Backup\[yyyyMMdd]\Chinese\HSK2-60`. Xác nhận hàng tiêu đề của từng bản sao vì chức năng xuất CSV tự động có thể lấy nhầm tab. Không tải hoặc sao chép các tab người học không liên quan.
2. Ghi vào manifest tên tab, thời điểm xuất, số dòng, tên tệp và SHA-256. Mở lại hai tệp backup, đối chiếu số dòng và hash rồi mới tiếp tục. Ghi nhận riêng các mã khóa, trạng thái hoạt động và số dòng hiện có; không đưa mã nhận dạng bảng vào manifest hoặc repository.
3. Kiểm tra hàng tiêu đề mới nhất trước khi nhập. `Courses` cần đúng thứ tự `courseId`, `name`, `description`, `active`; `Curriculum` cần đúng thứ tự `courseId`, `day`, `week`, `title`, `objective`, `vocab`, `practice`, `content`. Dừng để rà soát nếu tiêu đề khác, thiếu hoặc đổi vị trí.
4. So sánh mã `hsk2-60` và các ngày 1–60 với dữ liệu hiện có. Chỉ nối các hàng còn thiếu. Nếu mã khóa/ngày đã có, so sánh cả hàng trước khi quyết định cập nhật; không ghi đè hoặc sắp xếp lại các hàng đang có. Dùng hàng duy nhất trong `Courses-HSK2-row.tsv` và 60 hàng trong `Curriculum-HSK2-rows.tsv`.
5. Sau khi nhập, đọc lại hai tab và xác nhận `hsk2-60` có đúng một hàng đang bật, `Curriculum` có đúng 60 ngày duy nhất từ 1 đến 60, mỗi hàng có đủ tám cột và dữ liệu `content` không bị cắt. Đối chiếu nội dung đã nhập với tệp TSV xuất.

Khóa HSK2 nối tiếp HSK1 với 200 mục từ mới, đưa tổng danh mục lên 500 mục từ. Bài thi HSK2 theo trang chính thức có 25 câu nghe, 25 câu đọc, 10 câu viết và thời gian tổng cộng 55 phút; bài trong ứng dụng chỉ là mô phỏng luyện tập. Giao diện HSK2 bổ sung phần viết và nút **Bắt đầu đề** chạy đồng hồ 55 phút, tự chấm khi hết giờ. Phát hành Pages và cập nhật `Index.html` cùng hai deployment hiện có theo quy trình phía trên; không cần đổi schema hoặc cấu hình backend. Xem [lộ trình HSK2](hsk2-60.md) để biết lịch học và nguồn.

Luồng backend hiện tại đọc danh sách khóa và giáo trình theo `courseId`, không cần đổi `Code.gs` để đọc thêm 60 bài. Thay đổi giao diện `Index.html` vẫn cần phát hành để có đủ phần viết và đồng hồ. Kiểm tra trên bản Pages/Apps Script đang dùng: khóa xuất hiện, mở được bài thường và đề mô phỏng, tiến độ tiếp tục gắn đúng khóa.

Nếu cần ẩn khóa để hoàn tác dữ liệu, tắt trạng thái `active` của riêng `hsk2-60`, giữ lại lịch sử tiến độ của học viên; không xóa hoặc thay dữ liệu các khóa khác.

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
