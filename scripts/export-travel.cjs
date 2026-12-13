'use strict';
const fs = require('node:fs');
const path = require('node:path');
const units = ['a','b','c'].flatMap(part => require('../data/travel-' + part + '.json'));
const listening = require('../data/travel-listening.json');
const speaking = require('../data/travel-speaking.json');
const stages = ['Làm quen và hỏi lại','Sân bay đi','Nhập cảnh và kết nối','Đi lại trong thành phố',
  'Khách sạn','Ăn uống','Mua sắm và thanh toán','Tham quan','Nhờ hỗ trợ','Tàu cao tốc và đường về'];
const course = {
  id:'du-lich-60', name:'Du lịch', days:60,
  description:'60 ngày giao tiếp tiếng Trung cho chuyến đi tự túc. Mỗi ngày 30 phút nghe, đáp lời và thử một tình huống mới. Qua 10 chặng, bạn tập hỏi đường, nhận phòng, gọi món, mua vé, xử lý sự cố và đổi lịch về nước.'
};

// Keep the answer key reproducible, allowing for the option rotation in learning.js.
function choice(day, index, prompt, options, explanation, audio) {
  const answer = (day * 7 + index * index + Math.floor(day / (index+1))) % 3;
  const order = options.slice(1);
  order.splice(answer,0,options[0]);
  return {kind:audio?'listening':'reading',prompt,...(audio?{audio}:{}),options:order,answer,explanation};
}
function situation(unit, index) {
  const q = listening[unit.day-1];
  const [zh,py,vi] = unit.dialogue[q.line-1];
  return choice(unit.day,index,q.prompt,q.options,zh+' · '+py+' · '+vi,zh);
}
function lesson(u,i) {
  const {day,title,words:vocab,goal:objective} = u;
  const stage = Math.floor(i/6);
  const review = day%6===0;
  const week = 'Chặng '+(stage+1)+' · '+stages[stage];
  const recall = day===60 ? [6,12,18,24,30,36,42,48,54,59] : review ? [day-5,day-4,day-3,day-2] : [];
  const reviewDays = [...new Set([...recall,day-7,day-3,day-1].filter(d=>d>0))].sort((a,b)=>a-b);
  const dialogue = u.dialogue.map(([zh,py,vi])=>({zh,py,vi}));
  const [example,pinyin,meaning] = speaking[i].example;
  const split = u.pattern.indexOf(' ');
  const pattern = u.pattern.slice(0,split);
  const explanation = u.pattern.slice(split+1).replace(/^./u,c=>c.toUpperCase());
  const grammar = [
    {pattern,explanation,example:dialogue[u.model-1].zh,pinyin:dialogue[u.model-1].py,meaning:dialogue[u.model-1].vi},
    {pattern:'Đổi tình huống',explanation:u.tip,example,pinyin,meaning}
  ];
  const exercises = vocab.slice(0,2).map(([answer,pinyin,vi])=>{
    const line = dialogue.find(d=>d.zh.includes(answer));
    return {prompt:'Điền từ còn thiếu bằng chữ Hán để nói “'+vi+'” trong câu '+line.zh.replaceAll(answer,'____'),
      answer,pinyin,explanation:line.zh+' · '+line.vi};
  });
  exercises.push({prompt:'Nói trước, sau đó gõ lại câu của khách trong hội thoại mẫu bằng chữ Hán. “'+dialogue[2].vi+'”',
    answer:dialogue[2].zh,pinyin:dialogue[2].py,explanation:'So sánh với lượt thứ ba của hội thoại.'});
  const {prompt,answer} = exercises[0];
  const practice = {prompt,answer,pinyin:exercises[0].pinyin};
  const quiz = [situation(u,0)];
  for(const d of recall) quiz.push(situation(units[d-1],quiz.length));
  vocab.forEach(([zh,py,vi],j)=>{
    const candidates = [j,(j+1)%5,(j+3)%5].map(k=>vocab[k]);
    const prompt = j<2?'Nghe và chọn nghĩa phù hợp.':j===2?'Chọn cách nói “'+vi+'”.':'“'+zh+'” có nghĩa gì trong bài?';
    quiz.push(choice(day,quiz.length,prompt,candidates.map(v=>v[j===2?0:2]),zh+' · '+py+' · '+vi,j<2?zh:null));
  });
  const tasks = [
    reviewDays.length?'4 phút • Nhớ lại mỗi ngày một câu ở các bài '+reviewDays.join(', ')+'.':'4 phút • Nghe từng từ. Đọc theo dấu thanh trong pinyin, rồi che phiên âm và nhắc lại.',
    '6 phút • '+(review?'Che nghĩa và gọi lại 5 từ trong chặng.':'Nghe 5 từ, tìm từng từ trong hội thoại và đọc cả câu.'),
    '6 phút • Bạn nói lượt 1 và 3. Nghe lượt 2 và 4, che bản dịch rồi kể lại điều vừa nghe.',
    '8 phút • '+u.mission,
    '6 phút • Làm bài tập và kiểm tra. Tự chấm phần nói mỗi ý 1 điểm nếu bạn nêu rõ nhu cầu, hiểu lời đáp và xác nhận đúng thông tin. Dưới 3 điểm, thử lại với dữ kiện khác.'
  ];
  return {day,week,title,objective,vocab,practice,content:{minutes:30,kind:review?'review':'lesson',grammar,dialogue,exercises,quiz,reviewDays,tasks}};
}
function build(){
  if([units,listening,speaking].some(a=>a.length!==60)||units.some((u,i)=>u.day!==i+1||speaking[i].day!==u.day))
    throw Error('Expected matching days 1–60');
  return {course,lessons:units.map(lesson)};
}

function tables({course,lessons}){
  const row = cells=>cells.map(v=>{
    if(/[\t\r\n]|^[=+@-]/u.test(v)||String(v).length>48000) throw Error('Invalid TSV cell');
    return v;
  }).join('\t');
  return [row([course.id,course.name,course.description,'yes']),lessons.map(l=>row([course.id,l.day,l.week,l.title,
    l.objective,l.vocab.map(v=>v.join('|')).join(';'),[l.practice.prompt,l.practice.answer,l.practice.pinyin].join('|'),
    JSON.stringify(l.content)])).join('\n')];
}

function guide({lessons}){
  const lines=['# Du lịch · 60 ngày tiếng Trung',course.description,
    'Bạn đóng vai khách ở lượt 1 và 3. Nghe câu trả lời trước khi xem bản dịch. Với bài nhập vai, hãy tự nói trước khi mở gợi ý. Giá cả, giờ và tuyến đi trong bài là ví dụ luyện tập.'];
  for(const l of lessons){
    const c=l.content;
    if(l.day%6===1) lines.push('## '+l.week);
    lines.push('### Ngày '+l.day+' · '+l.title,l.objective,
      l.vocab.map(v=>'- '+v.join(' · ')).join('\n'),
      '**Mẫu câu** '+c.grammar[0].pattern+' '+c.grammar[0].explanation,
      c.dialogue.map((d,i)=>'**'+(i%2?'Người đối thoại':'Bạn')+'** '+d.zh+'  \n'+d.py+'  \n'+d.vi).join('\n\n'),
      c.grammar[1].explanation,'**Thử nói** '+units[l.day-1].mission,
      '**Gợi ý** '+speaking[l.day-1].example.join(' · '));
  }
  return lines.join('\n\n')+'\n';
}
if(require.main===module){
  const target=path.resolve(process.argv[2]||'E:/Xingchi/exports/Chinese-Du-lich-60');
  const data=build();
  const [courses,curriculum]=tables(data);
  fs.mkdirSync(target,{recursive:true});
  for(const [file,text] of Object.entries({'Courses.tsv':courses,'Curriculum.tsv':curriculum,
    'Du-lich-60.json':JSON.stringify(data,null,2),'Giao-trinh-Du-lich.md':guide(data)})){
    fs.writeFileSync(path.join(target,file),text,{flag:'wx'});
  }
  console.log(target);
}
module.exports={build,tables};
