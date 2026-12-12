'use strict';

// Public curriculum only: this exporter never reads server configuration or learner data.
const fs=require('node:fs');
const path=require('node:path');
const files={course:'Courses-HSK3-row.tsv',lessonRows:'Curriculum-HSK3-rows.tsv',curriculum:'Curriculum-HSK3.tsv',json:'HSK3-90-ngay.json',guide:'Lo-trinh-HSK3-90-ngay.md'};
const headers=['courseId','day','week','title','objective','vocab','practice','content'];
const defaultDestination='E:/Xingchi/exports/Chinese-HSK3-90-ngay';

function cell(value){
  const text=String(value??'');
  if(/[\t\r\n]/u.test(text))throw new Error('A TSV cell contains an unsupported tab or newline');
  if(/^\s*[=+@-]/u.test(text))throw new Error('A TSV cell may be interpreted as a formula');
  return text;
}

function table(rows){return rows.map(row=>row.map(cell).join('\t')).join('\r\n')}

function lessonRow(course,lesson){
  if(!Array.isArray(lesson.vocab)||lesson.vocab.some(word=>!Array.isArray(word)||word.length!==3||word.some(part=>typeof part!=='string'||/[|\t\r\n]/u.test(part))))throw new Error('Each vocabulary entry needs three delimiter-safe strings');
  const practice=[lesson.practice?.prompt,lesson.practice?.answer,lesson.practice?.pinyin];
  if(practice.some(part=>typeof part!=='string'||/[|\t\r\n]/u.test(part)))throw new Error('Each practice entry needs delimiter-safe prompt, answer and pinyin');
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
    '# Lộ trình HSK3 trong 90 ngày','',data.course.description,'',
    '## Cách học','',
    'Khóa bổ sung 500 mục từ cấp 3 (số thứ tự 501–1000 của đề cương), nâng danh mục tích lũy cùng HSK1 và HSK2 lên 1.000 mục từ. Trong 12 tuần đầu, mỗi tuần có năm buổi từ mới, một buổi luyện tích hợp và một buổi truy hồi/bù bài. Sáu ngày cuối tổng ôn, làm hai đề và chữa lỗi có mục tiêu.','',
    'Khóa nối tiếp HSK2, dùng tiếng Việt để giải thích từ vựng, cấu trúc câu và bài tập. Học theo thứ tự từng ngày; nghe trước khi xem bản chép, đọc to hội thoại, viết lại câu rồi tự nói theo tình huống. Các ngày ôn giúp truy hồi và bù bài. Thời lượng từng bài là gợi ý, có thể chia thành các lượt ngắn.','',
    '## Lịch học 13 tuần','',weekly,'',
    '## Bài luyện cuối khóa','',
    'Cấu trúc HSK3 3.0 trên Chinese Test Service Website gồm 70 câu: 30 câu nghe, 30 câu đọc và 10 câu viết; tổng thời gian 78 phút. Các đề trong ứng dụng là nội dung luyện tập do ứng dụng biên soạn. Bấm Bắt đầu đề để chạy đồng hồ; hết giờ tự nộp, câu bỏ trống tính sai. Điểm phần trăm trong ứng dụng phục vụ tự đánh giá, không thay điểm thi chính thức.','',
    'Phần viết luyện năm câu điền một chữ Hán theo Pinyin và năm câu viết theo từ/tình huống gợi ý. Dạng viết câu của đề mẫu chính thức dùng từ cho sẵn cùng hình ảnh; ứng dụng thay bằng mô tả tình huống tiếng Việt, chấm theo đáp án mẫu và các biến thể đã biên soạn. Đây là bài luyện có hướng dẫn; hệ thống không đánh giá mọi câu trả lời mở hợp ngữ pháp.','',
    'Hoàn thành 90 ngày không tự bảo đảm đạt trình độ hoặc chứng chỉ. Người học cần đối chiếu khả năng nghe hiểu, đọc hiểu, viết và giao tiếp thực tế; ôn lại kỹ năng còn yếu trước khi đăng ký kỳ thi.','',
    '## Xuất và đồng bộ dữ liệu','',
    'Chạy `npm run export:hsk3` để xuất năm tệp tại `'+defaultDestination+'`. Khi cần thư mục khác, chạy `node scripts/export-hsk3.cjs <thư-mục-xuất>`. Tệp Courses-HSK3-row.tsv chứa một hàng khóa; Curriculum-HSK3-rows.tsv chứa 90 hàng dữ liệu; Curriculum-HSK3.tsv có thêm tiêu đề để đối chiếu.','',
    'Chỉ nối khóa và các cặp mã khóa/ngày chưa tồn tại trong hai tab Courses, Curriculum sau khi sao lưu và so sánh dữ liệu mới nhất. Không thay hoặc sắp xếp lại hàng hiện hữu. Đọc lại dữ liệu sau nhập để đối chiếu đầy đủ tám cột và JSON nội dung. Hướng dẫn vận hành: https://github.com/HuynhCoKho/Chinese/blob/main/docs/deployment.md.','',
    '## Nguồn chính thức','',
    '- [HSK3 — Chinese Test Service Website](https://www.chinesetest.cn/HSK/3): số câu, các phần thi và tổng thời gian.',
    '- [Cổng đề cương HSK](https://www.chinesetest.cn/syllabus).',
    '- [PDF đề cương HSK3.0](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf).',
    '- [Bộ đề mẫu HSK3.0 chính thức](https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip).','',
    'Đối chiếu nguồn ngày 12/12/2026. Mục từ và nguồn đối chiếu chi tiết được lưu trong data/hsk3-reference.json của repository.',''
  ].join('\n');
}

function buildFiles(data=require('../data/hsk3-90.json')){
  if(data.course?.id!=='hsk3-90'||data.lessons?.length!==90)throw new Error('HSK3 export must contain course hsk3-90 and exactly 90 lessons');
  if(data.lessons.some((lesson,index)=>lesson.day!==index+1))throw new Error('HSK3 lessons must be ordered from day 1 through day 90');
  if(data.lessons.some(lesson=>!Number.isInteger(lesson.week)||lesson.week<1||lesson.week>13))throw new Error('HSK3 lesson weeks must be integers from 1 through 13');
  const rows=data.lessons.map(lesson=>lessonRow(data.course,lesson));
  if(rows.some(row=>row[7].length>48000))throw new Error('An HSK3 content cell exceeds 48,000 characters');
  return new Map([[files.course,table([[data.course.id,data.course.name,data.course.description,'yes']])],[files.lessonRows,table(rows)],[files.curriculum,table([headers,...rows])],[files.json,JSON.stringify(data,null,2)],[files.guide,buildGuide(data)]]);
}

function writeExports(destination=path.resolve(process.argv[2]||defaultDestination)){
  const output=buildFiles();
  fs.mkdirSync(destination,{recursive:true});
  for(const [name,content]of output){
    const target=path.join(destination,name);
    fs.writeFileSync(target,content,'utf8');
    if(fs.readFileSync(target,'utf8')!==content)throw new Error('Export readback failed: '+name);
  }
  return {destination,files:[...output.keys()],courses:1,lessons:90,columns:8,largestContentCell:Math.max(...output.get(files.lessonRows).split('\r\n').map(row=>row.split('\t')[7].length))};
}

if(require.main===module){try{console.log(JSON.stringify(writeExports(),null,2))}catch(error){console.error(error.message);process.exitCode=1}}
module.exports={buildFiles,buildGuide,cell,defaultDestination,files,headers,table,writeExports};
