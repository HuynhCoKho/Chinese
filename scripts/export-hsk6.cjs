'use strict';

const fs=require('node:fs');
const path=require('node:path');
const files={course:'Courses-HSK6-row.tsv',lessonRows:'Curriculum-HSK6-rows.tsv',curriculum:'Curriculum-HSK6.tsv',json:'HSK6-180-ngay.json',guide:'Lo-trinh-HSK6-180-ngay.md'};
const headers=['courseId','day','week','title','objective','vocab','practice','content'];
const defaultDestination='E:/Xingchi/exports/Chinese-HSK6-180-ngay';

function cell(value){
  const text=String(value??'');
  if(/[\t\r\n]/u.test(text))throw new Error('A TSV cell contains an unsupported tab or newline');
  if(/^\s*[=+@-]/u.test(text))throw new Error('A TSV cell may be interpreted as a formula');
  return text;
}

function table(rows){return rows.map(row=>row.map(cell).join('\t')).join('\r\n');}

function lessonRow(course,lesson){
  if(!Array.isArray(lesson.vocab)||lesson.vocab.some(word=>!Array.isArray(word)||word.length!==3||word.some(part=>typeof part!=='string'||/[|｜\t\r\n]/u.test(part))))throw new Error('Each vocabulary entry needs three delimiter-safe strings');
  const practice=[lesson.practice?.prompt,lesson.practice?.answer,lesson.practice?.pinyin];
  if(practice.some(part=>typeof part!=='string'||/[|｜\t\r\n]/u.test(part)))throw new Error('Each practice entry needs delimiter-safe prompt, answer and pinyin');
  if(!lesson.content||typeof lesson.content!=='object'||Array.isArray(lesson.content))throw new Error('Each lesson needs structured content');
  return [course.id,lesson.day,lesson.week,lesson.title,lesson.objective,lesson.vocab.map(word=>word.join('|')).join(';'),practice.join('|'),JSON.stringify(lesson.content)];
}

function buildGuide(data){
  const weeks=[...new Set(data.lessons.map(lesson=>lesson.week))].sort((a,b)=>a-b);
  const weekly=weeks.map(week=>{
    const lessons=data.lessons.filter(lesson=>lesson.week===week);
    return '### Tuần '+week+' · Ngày '+lessons[0].day+'–'+lessons.at(-1).day+'\n\n'+lessons.map(lesson=>'- Ngày '+lesson.day+': '+lesson.title+'.').join('\n');
  }).join('\n\n');
  const exam=data.course.exam;
  return [
    '# Lộ trình HSK6 trong 180 ngày','',data.course.description,'',
    '## Đầu vào và mục tiêu','',
    'Khóa nối tiếp HSK5. Người học nên hoàn thành lộ trình HSK1–HSK5 hoặc có nền tảng tương đương 3.600 mục từ. Chương trình bổ sung 1.800 mục từ cấp 6, serial 3601–5400, nâng danh mục tích lũy trong giáo trình lên 5.400 theo đề cương HSK 3.0. Đây là mục tiêu học tập, không phải lời bảo đảm đạt chứng chỉ.','',
    'Mục tiêu thực hành là nghe lập luận dài, đọc văn bản nhiều góc nhìn, phân biệt dữ kiện với suy luận, trình bày quan điểm có điều kiện, phản hồi ý kiến đối lập và viết bản tóm tắt cùng bài nghị luận có cấu trúc. Giáo trình và bài luyện do ứng dụng biên soạn; cần giáo viên hiệu đính độc lập để xác nhận mức tương đương.','',
    '## Lịch 180 ngày','',
    'Ngày 1–168 gồm 24 tuần, mỗi tuần năm ngày học mới và hai ngày ôn. Có 120 bài mới, mỗi bài 15 mục từ. Ngày 169–180 dành cho tổng ôn, ba đề luyện tại ngày 171, 175 và 180, cùng các ngày chữa lỗi và củng cố.','',
    'Bài mới và ngày ôn kết hợp từ vựng, giải thích ngữ pháp bằng tiếng Việt, hội thoại Hán–Pinyin–Việt, nghe, bài đọc dài, nói/ghi âm và viết mở. Hai buổi ôn trong tuần chia thành 38 và 37 mục từ. Chín buổi tổng ôn cuối khóa lấy 450 mục từ khác nhau từ cả 24 tuần. Gợi ý ôn truy hồi sau 1, 3, 7, 14 và 30 ngày.','',
    '## Thời lượng và cách học','',
    'Dành khoảng 120–150 phút mỗi ngày. Trước khi đọc giải thích, hãy truy hồi từ và tự nêu ý chính; khi nghe, ghi luận điểm và điều kiện trước khi xem giải thích; khi đọc, đánh dấu bằng chứng và ý kiến khác; sau khi nói hoặc viết, sửa một lỗi cụ thể thay vì chỉ tăng thời lượng.','',
    'Bài viết mở không có đáp án mẫu cố định và không được chấm tự động. Rubric 0–2 điểm cho từng tiêu chí giúp tự đối chiếu hoặc nhận phản hồi từ giáo viên. Điểm phần trăm nội bộ chỉ phản ánh câu lựa chọn trong ứng dụng, không quy đổi sang thang điểm thi HSK.','',
    '## Khung đề luyện','',
    'Trang HSK6 chính thức công bố 82 mục trong 120 phút: 40 nghe, 40 đọc và 2 bài viết; phần nghe khoảng 30 phút, có 5 phút chuyển đáp án, phần đọc 40 phút và phần viết khoảng 45 phút. Ba đề trong ứng dụng dùng khung số lượng và thời gian này; toàn bộ câu hỏi, hội thoại và bài đọc là nội dung tự biên soạn, không phải đề chính thức. Ba đề tái sử dụng tình huống trong khóa với câu hỏi nghe và đọc khác nhau giữa các đề. Sáu bài viết được soạn riêng. Phần đọc luyện hiểu văn bản, chưa mô phỏng đầy đủ mọi dạng bài thi.','',
    'Đề ứng dụng có 80 câu trắc nghiệm để tự chấm và hai bài viết mở để tự đánh giá. Giọng đọc dùng TTS trình duyệt, không thay thế bản ghi âm phòng thi. Độ khó và mức tương đương chưa được giáo viên độc lập thẩm định; hoàn thành 180 ngày không tự xác nhận kết quả thi hoặc chứng chỉ.','',
    '## Lịch học theo tuần','',weekly,'',
    '## Xuất và đồng bộ Google Sheets','',
    'Chạy `npm run build:hsk6` để tạo `data/hsk6-mocks.json` và `data/hsk6-180.json`, rồi `npm run export:hsk6` hoặc `node scripts/export-hsk6.cjs <thư-mục-xuất-mới>`. Mặc định xuất tại `'+defaultDestination+'`. Bộ xuất tạo một hàng Courses, 180 hàng Curriculum không tiêu đề, bản Curriculum có tiêu đề, JSON giáo trình và hướng dẫn Markdown. Bộ xuất từ chối ghi đè tệp đã có.','',
    'Trước khi nhập, sao lưu đúng hai tab Courses và Curriculum theo `docs/deployment.md`. Đọc bản mới nhất, đối chiếu tiêu đề, khóa và ngày; chỉ nối các mã `hsk6-180`/ngày còn thiếu. Đọc lại đủ 180 hàng và so sánh từng ô với TSV; xác nhận các hàng khóa và giáo trình cũ không đổi. Chỉ bật một hàng HSK6 sau khi nội dung được đọc lại đầy đủ.','',
    'Schema dùng tám cột hiện tại; `content` dưới 28.000 ký tự mỗi ô để tránh lỗi cắt khi dán và tổng payload nằm dưới giới hạn Apps Script hiện đặt. Không đưa dữ liệu người học, ID bảng tính, cấu hình riêng, thông tin phiên hoặc bí mật vào file export hay repository. Pages và hai giao diện Apps Script cần cùng hỗ trợ đồng hồ 120 phút.','',
    '## Nguồn tham chiếu','',
    '- [HSK6 — Chinese Test Service Website](https://www.chinesetest.cn/HSK/6?lang=en): số mục và thời lượng công bố.','- [Cổng đề cương HSK chính thức](https://www.chinesetest.cn/syllabus): danh mục từ vựng cấp 6, serial 3601–5400.','',
    'Nguồn từ vựng được lưu trong `data/hsk6-reference.json` cùng ngày đối chiếu và SHA-256 nguồn. Câu hỏi, hội thoại, bài đọc và bản dịch là nội dung học liệu tự biên soạn; cần hiệu đính ngôn ngữ độc lập.'
  ].join('\n');
}

function buildFiles(data=require('../data/hsk6-180.json')){
  if(data.course?.id!=='hsk6-180'||data.lessons?.length!==180)throw new Error('HSK6 export must contain course hsk6-180 and exactly 180 lessons');
  if(data.lessons.some((lesson,index)=>lesson.day!==index+1))throw new Error('HSK6 lessons must be ordered from day 1 through day 180');
  if(data.lessons.some(lesson=>!Number.isInteger(lesson.week)||lesson.week<1||lesson.week>26))throw new Error('HSK6 lesson weeks must be integers from 1 through 26');
  if(!data.course.name?.trim()||!data.course.description?.trim())throw new Error('HSK6 course name and description are required');
  const rows=data.lessons.map(lesson=>lessonRow(data.course,lesson));
  if(rows.some(row=>row[7].length>=28000))throw new Error('An HSK6 content cell reaches the observed 28,000-character paste cutoff');
  return new Map([[files.course,table([[data.course.id,data.course.name,data.course.description,'yes']])],[files.lessonRows,table(rows)],[files.curriculum,table([headers,...rows])],[files.json,JSON.stringify(data,null,2)],[files.guide,buildGuide(data)]]);
}

function writeExports(destination=path.resolve(process.argv[2]||defaultDestination)){
  const output=buildFiles();
  const existing=[...output.keys()].find(name=>fs.existsSync(path.join(destination,name)));
  if(existing)throw new Error('Refusing to overwrite an existing export: '+existing+'. Choose a new destination directory.');
  fs.mkdirSync(destination,{recursive:true});
  for(const [name,content]of output){
    const target=path.join(destination,name);
    fs.writeFileSync(target,content,{encoding:'utf8',flag:'wx'});
    if(fs.readFileSync(target,'utf8')!==content)throw new Error('Export readback failed: '+name);
  }
  return {destination,files:[...output.keys()],courses:1,lessons:180,columns:8,largestContentCell:Math.max(...output.get(files.lessonRows).split('\r\n').map(row=>row.split('\t')[7].length))};
}

if(require.main===module){try{console.log(JSON.stringify(writeExports(),null,2));}catch(error){console.error(error.message);process.exitCode=1;}}
module.exports={buildFiles,buildGuide,cell,defaultDestination,files,headers,lessonRow,table,writeExports};
