'use strict';

// Export only public course material. Never read server configuration or learner rows.
const fs = require('node:fs');
const path = require('node:path');
const course = require('../data/hsk1-30.json');
const destination = path.resolve(process.argv[2] || 'E:/Xingchi/exports/Chinese-HSK1-30-ngay');
const cell = value => {
  const text = String(value ?? '');
  if (/[\t\r\n]/.test(text)) throw new Error('A TSV cell contains an unsupported line break');
  if (/^[=+@]/.test(text)) throw new Error('A TSV cell may be interpreted as a formula');
  return text;
};
const table = rows => rows.map(row => row.map(cell).join('\t')).join('\r\n');
const rows = course.lessons.map(lesson => [
  course.course.id, lesson.day, lesson.week, lesson.title, lesson.objective,
  lesson.vocab.map(word => word.join('|')).join(';'),
  [lesson.practice.prompt, lesson.practice.answer, lesson.practice.pinyin].join('|'),
  JSON.stringify(lesson.content)
]);
if (rows.length !== 30 || rows.some(row => row[7].length > 48000)) throw new Error('Invalid curriculum export');
fs.mkdirSync(destination, { recursive: true });
const files = {
  'Curriculum-HSK1-rows.tsv': table(rows),
  'Curriculum-HSK1.tsv': table([['courseId','day','week','title','objective','vocab','practice','content'],...rows]),
  'Courses-HSK1-row.tsv': table([[course.course.id,course.course.name,course.course.description,'yes']]),
  'HSK1-30-ngay.json': JSON.stringify(course,null,2),
  'Lo-trinh-HSK1-30-ngay.md': '# HSK1 trong 30 ngày\n\n60–75 phút mỗi ngày. Mục tiêu 300 từ theo đề cương HSK mới.\n\n'+course.lessons.map(lesson=>`## Ngày ${lesson.day}: ${lesson.title}\n\n${lesson.objective}\n\n${lesson.content.tasks.map(task=>'- '+task).join('\n')}\n\nTừ vựng: ${lesson.vocab.map(w=>`${w[0]} (${w[1]}): ${w[2]}`).join('; ')}.\n`).join('\n')
};
for(const [name,content] of Object.entries(files)) {
  const target=path.join(destination,name);
  fs.writeFileSync(target,content,'utf8');
  if(fs.readFileSync(target,'utf8')!==content) throw new Error('Export readback failed');
}
console.log(JSON.stringify({destination,files:Object.keys(files),rows:rows.length,largestContentCell:Math.max(...rows.map(row=>row[7].length))},null,2));
