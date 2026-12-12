'use strict';

// Export only public course material. Never read server configuration or learner rows.
const fs = require('node:fs');
const path = require('node:path');
const courseData = require('../data/hsk2-60.json');

const files = {
  course: 'Courses-HSK2-row.tsv',
  lessonRows: 'Curriculum-HSK2-rows.tsv',
  curriculum: 'Curriculum-HSK2.tsv',
  json: 'HSK2-60-ngay.json',
  guide: 'Lo-trinh-HSK2-60-ngay.md'
};
const headers = ['courseId', 'day', 'week', 'title', 'objective', 'vocab', 'practice', 'content'];
const defaultDestination = 'E:/Xingchi/exports/Chinese-HSK2-60-ngay';

function cell(value) {
  const text = String(value ?? '');
  if (/[\t\r\n]/u.test(text)) throw new Error('A TSV cell contains an unsupported tab or newline');
  if (/^[=+@]/u.test(text)) throw new Error('A TSV cell may be interpreted as a formula');
  return text;
}

function table(rows) {
  return rows.map(row => row.map(cell).join('\t')).join('\r\n');
}

function lessonRow(course, lesson) {
  return [
    course.id,
    lesson.day,
    lesson.week,
    lesson.title,
    lesson.objective,
    lesson.vocab.map(word => word.join('|')).join(';'),
    [lesson.practice.prompt, lesson.practice.answer, lesson.practice.pinyin].join('|'),
    JSON.stringify(lesson.content)
  ];
}

function buildGuide(data) {
  const weekly = Array.from({ length: 8 }, (_, index) => {
    const week = index + 1;
    const lessons = data.lessons.filter(lesson => lesson.week === week);
    const days = lessons.map(lesson => '- Ngày ' + lesson.day + ': ' + lesson.title + '.').join('\n');
    return '### Tuần ' + week + ' · Ngày ' + lessons[0].day + '–' + lessons.at(-1).day + '\n\n' + days;
  }).join('\n\n');
  const finalDays = data.lessons.filter(lesson => lesson.week === 9)
    .map(lesson => '- Ngày ' + lesson.day + ': ' + lesson.title + '.')
    .join('\n');
  const lines = [
    '# Lộ trình HSK2 trong 60 ngày',
    '',
    data.course.description,
    '',
    '## Lịch học tám tuần',
    '',
    weekly,
    '',
    '### Bốn ngày tổng kết',
    '',
    finalDays,
    '',
    '## Cấu trúc đề và phạm vi luyện tập',
    '',
    'Trang HSK2 của Chinese Test Service Website mô tả đề gồm 60 câu: 25 câu nghe, 25 câu đọc và 10 câu viết; tổng thời gian là 55 phút. Phần viết có hai dạng thể hiện trong bộ PDF đề mẫu chính thức: chọn bộ phận chữ để hoàn thành chữ Hán, và điền một chữ còn thiếu vào ngữ cảnh. Hai đề trong khóa chỉ là bài mô phỏng do ứng dụng biên soạn, không phải câu hỏi chính thức. Lộ trình này phục vụ học tập, không cấp chứng chỉ và không bảo đảm kết quả thi.',
    '',
    '## Cách xuất và đồng bộ',
    '',
    'Chạy **npm run export:hsk2** để tạo tệp TSV, JSON và bản Markdown trong ' + defaultDestination + '. Có thể truyền thư mục khác bằng lệnh node scripts/export-hsk2.cjs <thư-mục-xuất>. Trước khi nhập Sheet, đọc hướng dẫn [đồng bộ dữ liệu khóa học](deployment.md#thêm-nội-dung-hsk2).',
    '',
    '## Nguồn chính thức',
    '',
    '- [Trang HSK2 của Chinese Test Service Website](https://www.chinesetest.cn/HSK/2) — số câu, ba phần thi và thời gian 55 phút.',
    '- [Đề cương HSK chính thức](https://www.chinesetest.cn/syllabus) — chọn HSK3.0 và tải đề cương cấp độ.',
    '- [PDF đề cương HSK3.0](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf).',
    '- [Bộ đề mẫu HSK3.0 chính thức (ZIP có PDF đề mẫu)](https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip), được liên kết từ trang HSK2.',
    '',
    'Đối chiếu các trang nguồn ngày 12/12/2026.'
  ];
  return lines.join('\n') + '\n';
}

function buildFiles(data = courseData) {
  if (data.course?.id !== 'hsk2-60' || data.lessons?.length !== 60) {
    throw new Error('HSK2 export must contain course hsk2-60 and exactly 60 lessons');
  }
  if (data.lessons.some((lesson, index) => lesson.day !== index + 1)) {
    throw new Error('HSK2 lessons must be ordered from day 1 through day 60');
  }

  const rows = data.lessons.map(lesson => lessonRow(data.course, lesson));
  if (rows.some(row => row.length !== 8)) throw new Error('Each HSK2 lesson must export to exactly eight columns');
  const contentLengths = rows.map(row => row[7].length);
  if (contentLengths.some(length => length > 48000)) throw new Error('An HSK2 content cell exceeds 48,000 characters');

  return new Map([
    [files.course, table([[data.course.id, data.course.name, data.course.description, 'yes']])],
    [files.lessonRows, table(rows)],
    [files.curriculum, table([headers, ...rows])],
    [files.json, JSON.stringify(data, null, 2)],
    [files.guide, buildGuide(data)]
  ]);
}

function writeExports(destination = path.resolve(process.argv[2] || defaultDestination)) {
  const output = buildFiles();
  fs.mkdirSync(destination, { recursive: true });
  for (const [name, content] of output) {
    const target = path.join(destination, name);
    fs.writeFileSync(target, content, 'utf8');
    if (fs.readFileSync(target, 'utf8') !== content) throw new Error('Export readback failed: ' + name);
  }
  return {
    destination,
    files: [...output.keys()],
    courses: 1,
    lessons: courseData.lessons.length,
    columns: headers.length,
    largestContentCell: Math.max(...courseData.lessons.map(lesson => JSON.stringify(lesson.content).length))
  };
}

if (require.main === module) {
  try {
    console.log(JSON.stringify(writeExports(), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { buildFiles, cell, defaultDestination, files, headers, table, writeExports };
