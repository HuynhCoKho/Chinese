const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const file = path.join(__dirname, '../assets/learning.js');
const L = fs.existsSync(file) ? require(file) : {};
const curriculum = [
  {day:1,vocab:[['我','wǒ','tôi'],['你','nǐ','bạn'],['他','tā','anh ấy']],practice:{prompt:'Viết tôi',answer:'我'}},
  {day:2,vocab:[['是','shì','là'],['不','bù','không'],['我','wǒ','tôi']],content:{reviewDays:[1],exercises:[{prompt:'Giới thiệu',answer:'我是学生。',alternatives:['我是一个学生。'],explanation:'是 nối chủ ngữ với danh từ.'}]}},
  {day:3,vocab:[['明天','míngtiān','ngày mai']],content:{kind:'mock',quiz:Array.from({length:40},(_,i)=>({kind:i<20?'listening':'reading',prompt:'Chọn nghĩa đúng',audio:i<20?'我':'',options:['tôi','bạn','anh ấy'],answer:0,explanation:'我 nghĩa là tôi.'}))}}
];
test('practice accepts only complete normalized model or explicit alternative',()=>{
  assert.equal(typeof L.acceptsAnswer,'function','accepted-answer logic must exist');
  const p=curriculum[1].content.exercises[0];
  assert.equal(L.acceptsAnswer(' 我是学生！ ',p),true);
  assert.equal(L.acceptsAnswer('我是一个学生',p),true);
  assert.equal(L.acceptsAnswer('我不是学生',p),false);
  assert.equal(L.acceptsAnswer('xx我是学生xx',p),false);
  assert.equal(L.acceptsAnswer('',p),false);
  assert.equal(L.acceptsAnswer('。',{answer:'。'}),false);
});
test('legacy exercise and lesson vocabulary remain usable without notebook entries',()=>{
  assert.equal(typeof L.exercisesFor,'function');
  assert.equal(L.exercisesFor(curriculum[0])[0].answer,'我');
  assert.equal(L.wordsFor({curriculum,day:1,source:'lesson',vocabulary:[]}).length,3);
  assert.equal(L.wordsFor({curriculum,day:1,source:'notebook',vocabulary:[]}).length,0);
});
test('learned vocabulary is deduplicated and excludes future or unrelated words',()=>{
  assert.equal(typeof L.wordsFor,'function');
  const words=L.wordsFor({curriculum,day:1,source:'learned',progress:[{day:2,status:'completed'}],vocabulary:[{word:'秘密',meaning:'bí mật'}]});
  assert.deepEqual(words.map(w=>w.word),['我','你','他','是','不']);
});
test('curriculum flashcards retain HSK2 homographs and all 200 official entries',()=>{
  const {lessons}=require('../data/hsk2-60.json');
  const daily=L.wordsFor({curriculum:lessons,day:16,source:'lesson'});
  assert.equal(daily.length,5);
  assert.deepEqual(daily.filter(w=>w.word==='花').map(w=>[w.pinyin,w.meaning]),[['huā','tiêu (tiền)'],['huā','hoa']]);
  const progress=Array.from({length:60},(_,i)=>({day:i+1,status:'completed'}));
  const learned=L.wordsFor({curriculum:lessons,day:60,source:'learned',progress});
  assert.equal(learned.length,200);
  assert.equal(learned.filter(w=>w.word==='过').length,2,'different readings remain separate');
});
test('curriculum deduplicates identical triples and notebook retains its word identity',()=>{
  const lessons=[{day:1,vocab:[['我','wǒ','tôi']]},{day:2,vocab:[['我','wǒ','tôi'],['我','wǒ','tôi']]}];
  const learned=L.wordsFor({curriculum:lessons,day:2,source:'learned',progress:[{day:1,status:'completed'}]});
  assert.deepEqual(learned.map(w=>[w.word,w.pinyin,w.meaning]),[['我','wǒ','tôi']]);
  const notebook=L.wordsFor({source:'notebook',vocabulary:[{word:'花',pinyin:'huā',meaning:'hoa'},{word:'花',pinyin:'huā',meaning:'tiêu tiền'}]});
  assert.equal(notebook.length,1);
  assert.equal(notebook[0].meaning,'hoa');
});
test('cumulative authored quiz is bounded, balanced, deduplicated and covers learned lessons',()=>{
  const duplicate={kind:'reading',prompt:'Trùng',options:['a','b'],answer:0,explanation:'a'};
  const lessons=Array.from({length:5},(_,day)=>({day:day+1,vocab:[],content:{kind:'lesson',quiz:[duplicate,...Array.from({length:16},(_,i)=>({kind:i%2?'reading':'listening',prompt:'Bài '+(day+1)+' câu '+i,audio:i%2?'':'我',options:['a','b'],answer:0,explanation:'a'}))]}}));
  const q=L.buildQuiz({curriculum:lessons,day:2,courseId:'hsk1',source:'cumulative',progress:[{day:1,status:'completed'},{day:3,status:'completed'},{day:4,status:'completed'}]});
  assert.equal(q.questions.length,20);assert.equal(q.questions.filter(x=>x.kind==='listening').length,10);assert.equal(q.questions.filter(x=>x.kind==='reading').length,10);
  assert.ok(!q.questions.some(x=>x.prompt.includes('Bài 5')));
  [1,2,3,4].forEach(day=>assert.ok(q.questions.some(x=>x.prompt.includes('Bài '+day))));
  assert.ok(q.questions.filter(x=>x.prompt==='Trùng').length<=1);
});
test('fallback quiz has unique scoped options and varied correct positions',()=>{
  assert.equal(typeof L.buildQuiz,'function');
  const q=L.buildQuiz({curriculum,day:2,courseId:'hsk1',source:'cumulative',progress:[{day:1,status:'completed'}]});
  assert.equal(q.courseId,'hsk1');assert.equal(q.day,2);
  assert.equal(q.questions.length,5);
  assert.ok(new Set(q.questions.map(x=>x.answer)).size>1);
  for(const item of q.questions){
    assert.equal(new Set(item.options).size,item.options.length);
    assert.ok(!JSON.stringify(item).includes('明天'));
    assert.ok(!JSON.stringify(item).includes('bí mật'));
    assert.ok(item.explanation);
  }
});
test('authored mock preserves forty questions and twenty per section with captured identity',()=>{
  assert.equal(typeof L.buildQuiz,'function');
  const q=L.buildQuiz({curriculum,day:1,courseId:'hsk1',source:'mock',progress:[]});
  assert.equal(q.day,3);assert.equal(q.questions.length,40);
  const g=L.gradeQuiz(q.questions,q.questions.map(x=>x.answer));
  assert.equal(g.score,100);assert.equal(g.sections.listening.total,20);assert.equal(g.sections.reading.total,20);
});
test('grading refuses empty, incomplete and out-of-range answers and computes normalized sections',()=>{
  assert.equal(typeof L.gradeQuiz,'function');
  assert.equal(L.gradeQuiz([],[]).complete,false);
  const qs=[{kind:'listening',options:['a','b'],answer:0},{kind:'reading',options:['c','d'],answer:1},{kind:'reading',options:['e','f'],answer:0}];
  assert.equal(L.gradeQuiz(qs,[0,null,0]).complete,false);
  assert.equal(L.gradeQuiz(qs,[0,99,0]).complete,false);
  const g=L.gradeQuiz(qs,[0,0,0]);assert.equal(g.complete,true);assert.equal(g.score,67);assert.equal(g.sections.listening.correct,1);assert.equal(g.sections.reading.correct,1);
});
test('malformed authored options cannot create an invalid or ambiguous question',()=>{
  assert.equal(typeof L.buildQuiz,'function');
  const lessons=[{day:1,vocab:[],content:{quiz:[{kind:'reading',prompt:'?',options:['a','a'],answer:0},{kind:'reading',prompt:'?',options:['a','b','a'],answer:2},{kind:'listening',prompt:'?',options:['a','b'],answer:0}]}}];
  const q=L.buildQuiz({curriculum:lessons,day:1,courseId:'x',source:'lesson'});
  assert.equal(q.questions.length,1);assert.equal(new Set(q.questions[0].options).size,2);assert.equal(q.questions[0].options[q.questions[0].answer],'a');
});

test('HSK2 mocks include all three sections with five component choices and five written characters',()=>{
  const hsk2=require('../data/hsk2-60.json');
  for(const day of [58,60])for(const source of ['mock','lesson']){
    const quiz=L.buildQuiz({curriculum:hsk2.lessons,day,mockDay:day,courseId:'hsk2-60',source});
    assert.equal(quiz.questions.length,60);
    assert.equal(quiz.timeLimitSeconds,3300);
    const writing=quiz.questions.filter(q=>q.kind==='writing');
    assert.equal(writing.filter(q=>q.input!=='hanzi').length,5);
    assert.equal(writing.filter(q=>q.input==='hanzi').length,5);
    const grade=L.gradeQuiz(quiz.questions,quiz.questions.map(q=>q.answer));
    assert.equal(grade.complete,true);
    assert.equal(grade.score,100);
    assert.deepEqual(grade.sections,{listening:{correct:25,total:25},reading:{correct:25,total:25},writing:{correct:10,total:10}});
    const written=writing.find(q=>q.input==='hanzi');
    assert.equal(L.gradeQuiz([written],[' '+written.answer+' ']).correct,1);
    assert.equal(L.gradeQuiz([written],['我'+written.answer]).complete,false);
    assert.equal(L.gradeQuiz([written],['。']).complete,false);
    const original=hsk2.lessons.find(l=>l.day===day).content.exercises.find(e=>e.answer===written.answer);
    const distractor=original.alternatives.find(x=>x!==original.answer);
    assert.equal(L.gradeQuiz([written],[distractor]).correct,0);
  }
  const legacy=L.buildQuiz({curriculum,day:3,courseId:'hsk1',source:'mock'});
  assert.equal(legacy.questions.length,40);
  assert.ok(!legacy.timeLimitSeconds);
});
test('daily HSK2 practice rejects writing distractors while preserving its model answer',()=>{
  const lesson=require('../data/hsk2-60.json').lessons[57];
  const component=L.exercisesFor(lesson)[0];
  const distractor=lesson.content.exercises[0].alternatives.find(x=>x!==component.answer);
  assert.equal(L.acceptsAnswer(distractor,component),false);
  assert.equal(L.acceptsAnswer(component.answer,component),true);
});
