# Chinese Tutor

Ứng dụng học tiếng Trung bằng tiếng Việt. Giao diện chạy trực tiếp tại **[GitHub Pages](https://huynhcokho.github.io/Chinese/)**.

Gồm tài khoản học viên, chọn khóa học, giáo trình từng ngày, bài tập, sổ tay từ vựng, flashcard, luyện hội thoại, kiểm tra, hồ sơ và báo cáo tiến độ. Giao diện, nội dung hiển thị và logic học tập được chuyển từ ứng dụng Apps Script hiện có.

Tab **Bộ thủ** nhúng nguyên trang tra cứu 214 bộ thủ của Huỳnh Cỏ Khô. Trang chỉ tải khi chọn tab lần đầu và giữ trạng thái khi chuyển sang mục khác; có nút **Mở trang riêng** để xem trong tab mới. Nội dung phụ thuộc trang Apps Script được nhúng, dùng chung trên Pages và giao diện Apps Script gốc.

Khóa **HSK1 trong 30 ngày** bổ sung lộ trình theo danh sách 300 từ của đề cương HSK 3.0 đang áp dụng: 24 ngày học theo chủ đề, 4 ngày ôn và 2 bài luyện tổng hợp 40 câu nghe–đọc. Mỗi ngày có ngữ pháp, hội thoại, bài tập, thời lượng và lịch ôn. Đây là nội dung luyện tập, không phải đề thi hoặc chứng chỉ.

Giáo trình nằm trong `data/hsk1-30.json`; danh sách tham chiếu 300 từ và nguồn công khai nằm trong `data/hsk1-reference.json`. Xem [thiết kế và cách cập nhật Sheet](docs/hsk1-30.md). Dùng `node scripts/export-hsk1.cjs` để tạo bảng TSV có thể dán vào hai tab `Courses` và `Curriculum` cùng bản JSON bàn giao trong thư mục xuất.

Khóa **HSK2 trong 60 ngày** nối tiếp HSK1, giới thiệu 200 mục từ cấp 2 và dùng các bài luyện theo cấu trúc HSK 3.0. Hai đề cuối khóa có 25 câu nghe, 25 câu đọc, 10 câu viết và đồng hồ 55 phút bắt đầu bằng nút **Bắt đầu đề**; hết giờ tự chấm, câu bỏ trống tính sai. Nội dung trong ứng dụng là để học tập, không cấp chứng chỉ hoặc bảo đảm kết quả thi. Xem [lộ trình và nguồn HSK2](docs/hsk2-60.md), rồi chạy `npm run export:hsk2` để tạo các tệp bàn giao. Đợt bổ sung này cần phát hành giao diện Pages và `Index.html` Apps Script để hỗ trợ phần viết và đồng hồ; backend đọc Sheet giữ schema hiện có.

Khóa **HSK3 trong 90 ngày** nối tiếp HSK2, bổ sung đủ 500 mục từ cấp 3 theo đề cương HSK 3.0, nâng danh mục tích lũy lên 1.000 mục từ. Gồm 12 tuần học và ôn xen kẽ, sáu ngày tổng kết và hai đề luyện 70 câu (30 nghe, 30 đọc, 10 viết), đồng hồ 78 phút. Phần viết câu chấm theo đáp án mẫu cùng các biến thể đã biên soạn; người học tự đối chiếu những câu đúng khác. Xem [lộ trình HSK3](docs/hsk3-90.md), chạy `npm run export:hsk3` để xuất dữ liệu.

Danh sách chọn khóa và thẻ khóa học cùng xếp **Nền tảng → HSK1 → HSK2 → HSK3…**, theo số cấp HSK. Thanh đầu trang giữ ô chọn khóa học, tên người dùng và nút Đăng xuất trên cùng một hàng; ô chọn tự co lại và tên dài được rút gọn khi màn hình hẹp.

Khóa **HSK4** gồm **120 ngày học tiếp sau HSK3**, bổ sung đủ 1.000 mục từ cấp 4 theo đề cương HSK 3.0, nâng danh mục tích lũy lên 2.000 mục từ. Gồm 80 bài học mới trong 16 tuần, các buổi ôn xen kẽ và tám ngày cuối tổng ôn, chữa lỗi, làm ba đề 70 câu/80 phút. Mỗi đề có 32 câu nghe, 32 câu đọc, năm câu viết có gợi ý và một đoạn văn tối thiểu 80 chữ Hán. Ứng dụng chấm 69 câu có đáp án; đoạn văn được đối chiếu bài mẫu và tiêu chí riêng, không cộng/trừ điểm tự động. Xem [lộ trình, đầu vào và giới hạn HSK4](docs/hsk4-120.md); chạy `npm run export:hsk4` để xuất giáo trình và lịch học. Giao diện Pages và Apps Script cần cùng bản cập nhật hỗ trợ HSK4.

Khóa **HSK5** gồm **150 ngày học tiếp sau HSK4**, bổ sung 1.600 mục từ cấp 5 theo đề cương HSK 3.0, nâng danh mục tích lũy lên 3.600 mục từ. Hai mươi tuần gồm 100 bài mới (16 mục từ/bài), 40 buổi ôn và 10 ngày tổng ôn/chữa đề. Ba đề ở ngày 143/146/150 có 35 câu nghe, 35 câu đọc và hai bài viết mở, đồng hồ 105 phút. Điểm tự động tính trên 70 câu nghe–đọc; hai đoạn văn tự đánh giá theo tiêu chí, không chấm tự động. Q71 dùng mô tả tình huống thay bốn tranh của đề thật; âm thanh dùng giọng trình duyệt. Xem [lộ trình và giới hạn HSK5](docs/hsk5-150.md); chạy `npm run build:hsk5` rồi `npm run export:hsk5` để tái tạo và xuất giáo trình. Cần đồng bộ cả Pages và Index Apps Script.

Khóa **HSK6** gồm **180 ngày học tiếp sau HSK5**, bổ sung 1.800 mục từ cấp 6 theo đề cương HSK 3.0, nâng danh mục tích lũy lên 5.400 mục từ. Hai mươi bốn tuần gồm 120 bài mới (15 mục từ/bài), 48 ngày ôn và 12 ngày tổng kết/chữa đề. Ba đề ở ngày 171/175/180 theo khung 82 mục/120 phút: 40 câu nghe, 40 câu đọc và hai bài viết mở. Điểm tự động tính trên 80 câu nghe–đọc; bài viết tự đánh giá theo rubric. Câu hỏi và văn bản do ứng dụng biên soạn, chưa được giáo viên độc lập thẩm định và không phải đề chính thức. Xem [lộ trình và giới hạn HSK6](docs/hsk6-180.md); chạy `npm run build:hsk6` rồi `npm run export:hsk6` để tái tạo và xuất giáo trình. Cần đồng bộ cả Pages và Index Apps Script.

## Du lịch

Chọn **Du lịch** để học độc lập trong 60 ngày, mỗi ngày 30 phút. Mỗi chặng có năm tình huống và một buổi nhập vai. Bạn nói lượt 1 và 3, nghe hai lượt còn lại rồi tự xử lý tình huống đã thay đổi. Ngày 60 nối ba cảnh trả phòng, đổi vé tàu và ra sân bay. Phần nói tự đánh giá theo ba tiêu chí trong bài. Phần nghe dùng MP3 tổng hợp bằng Microsoft Huihui Desktop, dự phòng bằng giọng thiết bị. Để dựng lại âm thanh, chạy `./scripts/build-travel-audio.ps1` trong PowerShell 7 từ thư mục gốc trên Windows có giọng này và FFmpeg.

Nguồn gồm ba tập 20 ngày trong `data/travel-{a,b,c}.json`, câu nghe hiểu trong `data/travel-listening.json` và câu gợi ý trong `data/travel-speaking.json`. Trường `model` và `line` đánh số lượt thoại từ 1. Chạy `node --test tests/travel.test.cjs` rồi `node scripts/export-travel.cjs <thư-mục-mới>` để xuất giáo trình, JSON và hai bảng TSV không kèm tiêu đề. Đối chiếu mã `du-lich-60` trước khi thêm. Ghi 60 dòng Curriculum vào A:H, kiểm tra nội dung rồi mới thêm một dòng Courses vào A:D. Hai giao diện đọc chung các bảng này.

## Dữ liệu dùng chung

GitHub Pages phục vụ HTML/CSS/JavaScript. Google Apps Script xử lý đăng nhập và đọc/ghi Google Sheet riêng tư. Hai giao diện dùng cùng tài khoản và dữ liệu học tập; phiên đăng nhập lưu riêng theo từng website.

ID Google Sheet, dữ liệu học viên và khóa ký phiên không nằm trong repository. URL deployment Apps Script trong `assets/config.js` là địa chỉ dịch vụ công khai, không phải ID Sheet hay khóa truy cập.

Giao diện Pages và ứng dụng Apps Script gốc có deployment riêng. Khi chỉ phát hành Pages, giữ phiên bản ứng dụng gốc; khi nâng cấp đồng thời cả hai giao diện, cập nhật `Index.html` của Apps Script và chuyển cả hai deployment hiện có sang cùng phiên bản mới. Hai bản cùng phụ thuộc dịch vụ Google và Sheet để đồng bộ dữ liệu. Xem [cách tạo bản Index độc lập và kiểm tra hai khóa học](docs/deployment.md).

## Cấu trúc

- `index.html`: giao diện và logic học tập gốc.
- `assets/gas-client.js`: chuyển các lời gọi `google.script.run` qua iframe Google.
- `assets/learning.js`: logic bài tập, flashcard và chấm điểm dùng chung cho hai giao diện.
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
