'use strict';

// Exports public teaching material only; no server configuration or learner data is read.
const fs=require('node:fs');
const path=require('node:path');
const files={course:'Courses-HSK4-row.tsv',lessonRows:'Curriculum-HSK4-rows.tsv',curriculum:'Curriculum-HSK4.tsv',json:'HSK4-120-ngay.json',guide:'Lo-trinh-HSK4-120-ngay.md'};
const headers=['courseId','day','week','title','objective','vocab','practice','content'];
const defaultDestination='E:/Xingchi/exports/Chinese-HSK4-120-ngay';

function cell(value){
  const text=String(value??'');
  if(/[\t\r\n]/u.test(text))throw new Error('A TSV cell contains an unsupported tab or newline');
  if(/^\s*[=+@-]/u.test(text))throw new Error('A TSV cell may be interpreted as a formula');
  return text;
}

function table(rows){return rows.map(row=>row.map(cell).join('\t')).join('\r\n')}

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
  return [
    '# Lộ trình HSK4 trong 120 ngày','',data.course.description,'',
    '## Đầu vào và đầu ra','',
    'Khóa nối tiếp HSK3: người học cần sử dụng được khoảng 1.000 mục từ tích lũy của HSK1–HSK3, đọc được chữ Hán cơ bản và trao đổi theo tình huống. Khóa bổ sung 1.000 mục từ cấp 4, nâng danh mục tích lũy lên 2.000 mục từ theo đề cương HSK 3.0. Đây là 120 ngày học tiếp sau HSK3, không phải lộ trình từ số 0.','',
    'Mục tiêu là hiểu nội dung chính và chi tiết trong hội thoại, đọc đoạn văn về học tập, công việc và đời sống, giải thích lựa chọn, kể lại trải nghiệm, viết câu theo gợi ý và viết đoạn văn có liên kết. Năng lực thực tế cần được kiểm tra qua cả nghe, nói, đọc và viết.','',
    '## Cách học mỗi ngày','',
    'Ôn truy hồi trước khi mở đáp án; học từ mới cùng Pinyin, nghĩa và ngữ cảnh; nghe trước khi xem bản chép; đọc to và đóng vai hội thoại; luyện cấu trúc rồi tự nói/viết theo tình huống. Lịch reviewDays truy hồi bài cách 1, 3, 7 và 14 ngày. Có thể chia thời lượng trong bài thành hai lượt học để duy trì tập trung.','',
    'Trong 16 tuần đầu (ngày 1–112), mỗi tuần có năm buổi học mới và hai buổi ôn/luyện tích hợp. Tổng cộng 80 buổi học mới, mỗi buổi 12–13 mục từ, đủ 1.000 mục từ mới. Hai ngày ôn bao quát mục từ cả tuần và luyện các kỹ năng cùng nhau.','',
    'Ngày 113 tổng ôn. Ngày 114, 117 và 120 làm ba đề luyện; các ngày 115–116 và 118–119 chữa lỗi, luyện kỹ năng còn yếu và ôn chủ động. Lịch dưới đây được tạo từ chính dữ liệu bài học để giữ đúng tiêu đề và số ngày.','',
    '## Lịch học 120 ngày','',weekly,'',
    '## Ba đề luyện cuối khóa','',
    'Mỗi đề có 70 câu trong 80 phút: 32 câu nghe, 32 câu đọc và 6 câu viết. Đề mẫu chính thức yêu cầu năm câu tạo câu theo tranh và từ cho sẵn, sau đó một đoạn văn ít nhất 80 chữ Hán. Ứng dụng dùng năm câu viết theo tình huống mô tả bằng tiếng Việt cùng từ cho sẵn để thay phần tranh, và một đoạn văn mở. Các đề do ứng dụng biên soạn để luyện tập; không tái hiện hoàn toàn đề thi chính thức. Bấm Bắt đầu đề để chạy đồng hồ; hết giờ tự nộp, câu tự chấm bỏ trống tính sai.','',
    'Ứng dụng tự chấm 69 câu có đáp án: 64 câu nghe–đọc và năm câu viết có hướng dẫn, theo đáp án mẫu cùng biến thể được biên soạn. Câu đúng khác đáp án hỗ trợ cần được người học hoặc người hướng dẫn đối chiếu. Câu Tự đánh giá đoạn văn được trình bày riêng, có bài mẫu và hướng dẫn nhận xét; không đưa vào mẫu số điểm tự động, không tự chấm đúng/sai hay coi trùng bài mẫu là đạt năng lực viết. Người học cần tự đối chiếu và nhờ người hướng dẫn nhận xét đoạn văn.','',
    'Điểm phần trăm phục vụ tìm lỗi và chọn nội dung cần ôn, không quy đổi sang điểm HSK chính thức. Thời lượng 120 ngày là kế hoạch học đề xuất, không bảo đảm kết quả kỳ thi hoặc chứng chỉ. Nếu còn khó khi nghe, nói hoặc viết độc lập, dành thêm thời gian ôn trước khi thi.','',
    'Giữ tab đang mở khi làm đề. Đóng hoặc tải lại toàn trang có thể làm mất lượt đang làm; chỉ kết quả nộp thành công mới được lưu. Âm nghe sử dụng giọng đọc của trình duyệt và có thể khác bản ghi âm của kỳ thi.','',
    '## Xuất và đồng bộ dữ liệu','',
    'Chạy `npm run export:hsk4` hoặc `node scripts/export-hsk4.cjs <thư-mục-xuất-mới>`. Mặc định xuất tại `'+defaultDestination+'`. Bộ xuất tạo năm tệp: một hàng Courses, 120 hàng Curriculum không tiêu đề, bảng Curriculum có tiêu đề, JSON và lộ trình Markdown. Bộ xuất từ chối ghi đè tệp bàn giao đã tồn tại; dùng thư mục mới cho mỗi đợt.','',
    'Sao lưu và đọc bản mới nhất của hai tab Courses, Curriculum. Chỉ nối khóa hsk4-120 và những cặp mã khóa/ngày còn thiếu. Đọc lại từng ô của đủ 120 bài, xác nhận ngày 1–120 duy nhất và JSON nguyên vẹn rồi mới bật hàng khóa trong Courses. Giữ các khóa và tiến độ cũ. Không ghi dữ liệu học viên hoặc cấu hình riêng vào file xuất hay repository.','',
    'Mỗi ô content giới hạn 48.000 ký tự. Sau khi đồng bộ dữ liệu, phát hành đồng thời Pages và Index của hai deployment Apps Script hiện có theo docs/deployment.md.','',
    '## Nguồn chính thức','',
    '- [HSK4 — Chinese Test Service Website](https://www.chinesetest.cn/HSK/4).',
    '- [Cổng đề cương HSK](https://www.chinesetest.cn/syllabus).',
    '- [PDF đề cương HSK 3.0](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf).',
    '- [Bộ đề mẫu HSK 3.0 chính thức](https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip).','',
    'Nguồn đối chiếu ngày 12/12/2026; danh sách mục từ và dấu vết nguồn chi tiết nằm trong data/hsk4-reference.json của repository.',''
  ].join('\n');
}

function buildFiles(data=require('../data/hsk4-120.json')){
  if(data.course?.id!=='hsk4-120'||data.lessons?.length!==120)throw new Error('HSK4 export must contain course hsk4-120 and exactly 120 lessons');
  if(data.lessons.some((lesson,index)=>lesson.day!==index+1))throw new Error('HSK4 lessons must be ordered from day 1 through day 120');
  if(data.lessons.some(lesson=>!Number.isInteger(lesson.week)||lesson.week<1||lesson.week>18))throw new Error('HSK4 lesson weeks must be integers from 1 through 18');
  if(!data.course.name?.trim()||!data.course.description?.trim())throw new Error('HSK4 course name and description are required');
  const rows=data.lessons.map(lesson=>lessonRow(data.course,lesson));
  if(rows.some(row=>row[7].length>48000))throw new Error('An HSK4 content cell exceeds 48,000 characters');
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
  return {destination,files:[...output.keys()],courses:1,lessons:120,columns:8,largestContentCell:Math.max(...output.get(files.lessonRows).split('\r\n').map(row=>row.split('\t')[7].length))};
}

if(require.main===module){try{console.log(JSON.stringify(writeExports(),null,2))}catch(error){console.error(error.message);process.exitCode=1}}
module.exports={buildFiles,buildGuide,cell,defaultDestination,files,headers,lessonRow,table,writeExports};
