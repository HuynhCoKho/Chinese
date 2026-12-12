'use strict';

// Xuất đúng giáo trình HSK5 công khai; không đọc cấu hình hoặc dữ liệu người học.
const fs=require('node:fs');
const path=require('node:path');
const files={course:'Courses-HSK5-row.tsv',lessonRows:'Curriculum-HSK5-rows.tsv',curriculum:'Curriculum-HSK5.tsv',json:'HSK5-150-ngay.json',guide:'Lo-trinh-HSK5-150-ngay.md'};
const headers=['courseId','day','week','title','objective','vocab','practice','content'];
const defaultDestination='E:/Xingchi/exports/Chinese-HSK5-150-ngay';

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
  const exam=data.course.exam||{minutes:105,listening:35,reading:35,writing:2,total:72};
  return [
    '# Lộ trình HSK5 trong 150 ngày','',data.course.description,'',
    '## Đầu vào và mục tiêu','',
    'Khóa nối tiếp HSK4. Người học nên có nền tảng tích lũy tương đương 2.000 mục từ HSK1–HSK4, đọc hiểu văn bản dài hơn và trao đổi được về học tập, công việc, xã hội, văn hóa, khoa học cùng các tình huống thường ngày. Khóa bổ sung 1.600 mục từ cấp 5 (serial 2001–3600), nâng số mục từ tích lũy trong giáo trình lên 3.600 theo đề cương HSK 3.0. Đây là 150 ngày học tiếp, không phải khóa từ số 0.','',
    'Mục tiêu thực hành: nắm ý chính và chi tiết của bài nghe dài; đọc văn bản có nhiều quan điểm và suy luận theo bằng chứng; trình bày ý kiến, nguyên nhân và phương án; viết hai đoạn có tổ chức. Học hết danh sách từ không tự nó xác nhận năng lực tương đương hoặc kết quả chứng chỉ.','',
    '## Lịch 150 ngày','',
    'Ngày 1–140 gồm 20 tuần. Mỗi tuần có năm bài học mới và hai ngày ôn/truy hồi. Một trăm bài mới phân bố đủ 1.600 mục từ, 16 từ mỗi bài. Các bài kết hợp giải thích ngữ pháp bằng tiếng Việt, hội thoại Hán–Pinyin–Việt, nghe, đọc, nói và viết. Ngày ôn truy hồi từ của tuần, chữa lỗi và thực hành tổng hợp.','',
    'Ngày 141–150 là giai đoạn tổng ôn, chữa đề và thực hành; ba đề luyện đặt ở các mốc cuối khóa theo dữ liệu. Lộ trình chi tiết dưới đây được tạo từ cùng JSON dùng để xuất dữ liệu.','',
    '## Cách học và thời lượng','',
    'Dành khoảng 105 phút mỗi ngày theo bài: truy hồi trước khi xem đáp án, học từ trong câu/ngữ cảnh, nghe trước khi đọc transcript, phân tích cấu trúc, đọc thành tiếng, đóng vai và ghi âm. Lịch reviewDays gợi ý ôn lại sau 1, 3, 7, 14 và 30 ngày; bỏ qua mốc trước ngày bắt đầu. Nếu không đạt mức tự đặt ra, quay lại nhóm từ/cấu trúc còn yếu thay vì chạy theo lịch.','',
    'Các bài viết trong quá trình học tăng dần độ dài gợi ý từ 100 đến 150 rồi 200 chữ Hán. Đây là mức luyện tập do chương trình đặt ra, không phải ngưỡng chính thức của đề thi. Bài mở có yêu cầu và tiêu chí để người học tự viết, tự nhận xét hoặc nhờ giáo viên phản hồi; ứng dụng không chấm tự động hay yêu cầu bài viết giống một mẫu cố định.','',
    '## Cấu trúc và giới hạn của đề luyện','',
    'Trang thông tin HSK5 chính thức công bố đề có '+exam.total+' câu trong '+exam.minutes+' phút: '+exam.listening+' câu nghe, '+exam.reading+' câu đọc, '+exam.writing+' bài viết. Đề ứng dụng dùng cấu trúc số phần này làm khung luyện tập; các câu hỏi và đoạn văn là nội dung do ứng dụng biên soạn, không phải đề chính thức. Bài Q71 luyện kể theo mô tả tình huống thay cho bốn tranh, tối thiểu 100 chữ Hán; Q72 viết theo chủ đề tối thiểu 200 chữ Hán. Phần đọc hiện luyện hiểu đoạn văn, chưa tái hiện các dạng điền từ và điền câu của đề chính thức. Độ khó chưa được thẩm định độc lập; số câu và thời lượng là khung luyện, chưa phải mô phỏng đầy đủ mọi dạng bài.','',
    'Ứng dụng tự chấm các câu lựa chọn có đáp án. '+exam.writing+' bài viết mở cần người học tự đánh giá theo rubric hoặc nhờ giáo viên nhận xét; không tính vào điểm trắc nghiệm tự động và không yêu cầu giống đoạn mẫu. Điểm phần trăm nội bộ chỉ giúp tìm phần cần ôn, không quy đổi sang thang điểm thi HSK. Âm thanh do trình duyệt đọc, có thể khác bản ghi âm phòng thi.','',
    'Giữ trang mở khi đang làm. Tải lại hoặc đóng trang có thể làm mất lượt đang thực hiện; chỉ lượt nộp thành công mới lưu kết quả tổng hợp. Bài viết được giữ trong phiên làm bài để xem lại, không gửi nguyên văn lên hồ sơ lưu điểm.','',
    '## Lịch học theo tuần','',weekly,'',
    '## Xuất và đồng bộ Google Sheets','',
    'Chạy `npm run build:hsk5` để tạo lại giáo trình từ dữ liệu nguồn, rồi `npm run export:hsk5` hoặc `node scripts/export-hsk5.cjs <thư-mục-xuất-mới>`. Mặc định xuất tại `'+defaultDestination+'`. Bộ xuất tạo một hàng Courses, 150 hàng Curriculum không tiêu đề, bản Curriculum có tiêu đề, JSON giáo trình và hướng dẫn Markdown. Không ghi đè file đã xuất; dùng thư mục mới cho mỗi đợt.','',
    'Trước khi nhập, sao lưu đúng hai tab Courses và Curriculum theo docs/deployment.md. Đối chiếu tiêu đề, khóa và ngày hiện có; chỉ nối mã `hsk5-150` và cặp mã khóa/ngày còn thiếu. Đọc lại đủ 150 hàng, từng cột, nhận diện khóa đang bật và xác nhận không đổi metadata hay tiến độ cũ. Chỉ bật một hàng khóa sau khi giáo trình được đọc lại đầy đủ.','',
    'Schema dùng tám cột hiện tại; `content` tối đa 48.000 ký tự mỗi ô. Không đưa dữ liệu người học, cấu hình riêng, mã bảng tính, thông tin phiên hoặc bí mật vào file export hay repository. Bản Pages và Index Apps Script cần cùng hỗ trợ bộ hẹn giờ 105 phút.','',
    '## Nguồn tham chiếu','',
    '- [HSK5 — Chinese Test Service Website](https://www.chinesetest.cn/HSK/5): thông tin cấu trúc đề.','- [Cổng đề cương HSK chính thức](https://www.chinesetest.cn/syllabus).','- [Đề cương HSK 3.0 PDF](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf): danh sách cấp 5, trang in 127–166 (PDF 130–169), serial 2001–3600.','',
    'Cấu trúc đề được đối chiếu trực tiếp trang HSK5 chính thức ngày 13/12/2026. Danh mục từ được đối chiếu trong đợt biên soạn ngày 12/12/2026; pinyin, ký hiệu từ loại và ghi chú dịch nằm trong `data/hsk5-reference.json`.'
  ].join('\n');
}

function buildFiles(data=require('../data/hsk5-150.json')){
  if(data.course?.id!=='hsk5-150'||data.lessons?.length!==150)throw new Error('HSK5 export must contain course hsk5-150 and exactly 150 lessons');
  if(data.lessons.some((lesson,index)=>lesson.day!==index+1))throw new Error('HSK5 lessons must be ordered from day 1 through day 150');
  if(data.lessons.some(lesson=>!Number.isInteger(lesson.week)||lesson.week<1||lesson.week>22))throw new Error('HSK5 lesson weeks must be integers from 1 through 22');
  if(!data.course.name?.trim()||!data.course.description?.trim())throw new Error('HSK5 course name and description are required');
  const rows=data.lessons.map(lesson=>lessonRow(data.course,lesson));
  if(rows.some(row=>row[7].length>48000))throw new Error('An HSK5 content cell exceeds 48,000 characters');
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
  return {destination,files:[...output.keys()],courses:1,lessons:150,columns:8,largestContentCell:Math.max(...output.get(files.lessonRows).split('\r\n').map(row=>row.split('\t')[7].length))};
}

if(require.main===module){try{console.log(JSON.stringify(writeExports(),null,2))}catch(error){console.error(error.message);process.exitCode=1}}
module.exports={buildFiles,buildGuide,cell,defaultDestination,files,headers,lessonRow,table,writeExports};
