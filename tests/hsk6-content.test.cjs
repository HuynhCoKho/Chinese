'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,'data',name),'utf8'));
const key=JSON.stringify;

test('HSK6 contains 180 continuous days and introduces all 1800 level-six senses exactly once',()=>{
  assert.ok(fs.existsSync(path.join(root,'data/hsk6-180.json')),'HSK6 curriculum has been built');
  const {course,lessons}=read('hsk6-180.json'),ref=read('hsk6-reference.json');
  assert.equal(course.id,'hsk6-180');assert.equal(course.name,'HSK6');assert.equal(course.days,180);
  assert.equal(course.vocabularyCount,1800);assert.equal(course.cumulativeVocabularyCount,5400);
  assert.deepEqual(ref.vocabulary.map(v=>v.serial),Array.from({length:1800},(_,i)=>3601+i));
  assert.deepEqual(lessons.map(l=>l.day),Array.from({length:180},(_,i)=>i+1));
  const study=lessons.filter(l=>l.content.kind==='lesson'),words=study.flatMap(l=>l.vocab);
  assert.equal(study.length,120);assert.ok(study.every(l=>l.vocab.length===15));
  assert.equal(words.length,1800);assert.equal(new Set(words.map(key)).size,1800);
  assert.deepEqual(new Set(words.map(key)),new Set(ref.vocabulary.map(v=>key([v.hanzi,v.pinyin,v.meaning]))));
  for(let week=1;week<=24;week++)assert.deepEqual(lessons.filter(l=>l.week===week).map(l=>l.content.kind),['lesson','lesson','lesson','lesson','lesson','review','review']);
  assert.ok(lessons.filter(l=>l.content.kind!=='lesson').every(l=>l.vocab.length===0));
});
test('HSK6 source units have substantial reading, trilingual examples and advanced grammar illustrated in context',()=>{
  const units=[...read('hsk6-units-a.json'),...read('hsk6-units-b.json')];
  assert.equal(units.length,120);assert.equal(new Set(units.map(u=>u.title)).size,120);
  assert.ok(new Set(units.map(u=>u.pattern)).size>=60,'at least 60 distinct discourse patterns');
  assert.equal(new Set(units.map(u=>u.reading.passage)).size,120);
  for(const u of units){
    assert.equal(u.dialogue.length,4);assert.ok(u.explanation.length>15);
    for(const d of u.dialogue){assert.ok(d.zh&&d.py&&d.vi);assert.doesNotMatch(d.zh,/[A-Za-zÀ-ỹ]/u);}
    const markers=u.pattern.match(/\p{Script=Han}+/gu)||[];
    assert.ok(markers.length&&markers.every(m=>u.dialogue[1].zh.includes(m)),'illustrated '+u.pattern+' '+u.title);
    assert.ok((u.reading.passage.match(/\p{Script=Han}/gu)||[]).length>=250,u.title);
    assert.equal(u.reading.questions.length,2);
    for(const q of [...u.reading.questions,u.listening]){assert.ok(q.prompt&&q.explanation);assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);}
    assert.ok(u.speaking&&u.writingPrompt);
  }
});
test('HSK6 practices each new sense on its study day and retrieves it during that week',()=>{
  const {lessons}=read('hsk6-180.json');
  for(const l of lessons.filter(l=>l.content.kind==='lesson'))for(const [zh,py,vi]of l.vocab)assert.ok(l.content.quiz.some(q=>q.explanation.startsWith(zh+' ['+py+']:')&&q.options[q.answer]===vi),'daily '+zh);
  for(let week=1;week<=24;week++){
    const study=lessons.filter(l=>l.week===week&&l.content.kind==='lesson'),reviews=lessons.filter(l=>l.week===week&&l.content.kind==='review');
    for(const [zh,py,vi]of study.flatMap(l=>l.vocab))assert.ok(reviews.some(l=>l.content.quiz.some(q=>q.explanation.startsWith(zh+' ['+py+']:')&&q.options[q.answer]===vi)),'weekly '+zh);
  }
  for(const l of lessons){
    const c=l.content;assert.deepEqual(c.reviewDays,[l.day-30,l.day-14,l.day-7,l.day-3,l.day-1].filter(d=>d>0));
    assert.ok(c.grammar.length&&c.exercises.length>=2&&c.tasks.length>=5);
    if(c.kind==='mock')assert.deepEqual(c.dialogue,[]);else assert.ok(c.dialogue.length>=4);
    if(c.kind!=='mock')assert.ok(c.tasks.some(t=>/口头|录音/u.test(t)));
    assert.ok(c.minutes>=120&&c.minutes<=150);
    for(const q of c.quiz){assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);assert.equal(new Set(q.options).size,q.options.length);if(q.kind==='listening')assert.ok(q.audio&&!q.prompt.includes(q.audio));}
    assert.doesNotMatch(JSON.stringify(l),/TODO|TBD|PLACEHOLDER|Lorem ipsum/iu);
  }
});
test('HSK6 has three independent 82-item mocks, functional writing 150 and argument writing 300',()=>{
  const {course,lessons}=read('hsk6-180.json'),mocks=lessons.filter(l=>l.content.kind==='mock'),bank=read('hsk6-mocks.json');
  assert.deepEqual(mocks.map(l=>l.day),[171,175,180]);assert.equal(bank.forms.length,3);
  assert.deepEqual([course.exam.minutes,course.exam.listening,course.exam.reading,course.exam.writing,course.exam.total],[120,40,40,2,82]);
  const audios=[],readings=[];
  for(const l of mocks){
    const c=l.content,listen=c.quiz.filter(q=>q.kind==='listening'),read=c.quiz.filter(q=>q.kind==='reading');
    assert.equal(listen.length,40);assert.equal(read.length,40);assert.equal(c.minutes,120);assert.equal(c.exercises.length,2);
    assert.match(c.exercises[0].prompt,/至少150个汉字/u);assert.match(c.exercises[1].prompt,/至少300个汉字/u);
    assert.ok(c.exercises.every(e=>e.answer===''&&e.prompt.startsWith('Tự đánh giá đoạn văn:')&&/0–2/u.test(e.explanation)));
    const audio=new Set(listen.map(q=>q.audio)),reading=new Set(read.map(q=>q.prompt));
    assert.deepEqual(c.dialogue,[]);
    const visible=JSON.stringify({read,dialogue:c.dialogue,grammar:c.grammar,exercises:c.exercises,practice:l.practice});
    for(const a of audio)assert.ok(!visible.includes(a),'hidden listening transcript');
    audios.push(audio);readings.push(reading);
  }
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){assert.equal([...audios[i]].filter(x=>audios[j].has(x)).length,0);assert.equal([...readings[i]].filter(x=>readings[j].has(x)).length,0);}
});
test('all 180 HSK6 lessons survive backend parsing and the curriculum fits transport limits',()=>{
  const {lessons}=read('hsk6-180.json'),context=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})}});
  vm.runInContext(fs.readFileSync(path.join(root,'apps-script/Code.gs'),'utf8'),context);
  for(const l of lessons){const text=JSON.stringify(l.content);assert.ok(text.length<=48000,'cell '+l.day);const actual=context.parseLessonContent_(text);assert.ok(actual,'parser '+l.day);assert.deepEqual(JSON.parse(JSON.stringify(actual)),l.content,'roundtrip '+l.day);}
  assert.ok(Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8')<3.5*1024*1024);
});
