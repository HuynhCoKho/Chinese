'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,'data',name),'utf8'));
const key=v=>JSON.stringify(v);

test('HSK3 covers 90 continuous days and all 500 official level-three entries once',()=>{
  const {course,lessons}=read('hsk3-90.json'),ref=read('hsk3-reference.json');
  assert.equal(course.id,'hsk3-90');assert.equal(course.days,90);
  assert.equal(course.vocabularyCount,500);assert.equal(course.cumulativeVocabularyCount,1000);
  assert.deepEqual(lessons.map(l=>l.day),Array.from({length:90},(_,i)=>i+1));
  assert.deepEqual(ref.vocabulary.map(v=>v.serial),Array.from({length:500},(_,i)=>i+501));
  const study=lessons.filter(l=>l.content.kind==='lesson');
  assert.equal(study.length,60);
  assert.ok(study.every(l=>l.vocab.length>=8&&l.vocab.length<=9));
  assert.deepEqual(study.flatMap(l=>l.vocab).map(key).sort(),ref.vocabulary.map(v=>[v.hanzi,v.pinyin,v.meaning]).map(key).sort());
  assert.ok(lessons.filter(l=>l.content.kind!=='lesson').every(l=>l.vocab.length===0));
  for(let week=1;week<=12;week++)assert.deepEqual(lessons.filter(l=>l.week===week).map(l=>l.content.kind),['lesson','lesson','lesson','lesson','lesson','review','review']);
  assert.deepEqual(lessons.slice(84).map(l=>l.content.kind),['review','mock','review','review','review','mock']);
});

test('every day teaches contextual language, writing, speaking, and spaced retrieval',()=>{
  const {lessons}=read('hsk3-90.json');
  const study=lessons.filter(l=>l.content.kind==='lesson');
  assert.equal(new Set(study.map(l=>l.content.dialogue.map(d=>d.zh).join(''))).size,60);
  assert.ok(new Set(study.flatMap(l=>l.content.grammar.map(g=>g.pattern))).size>=45);
  for(const l of lessons){
    const c=l.content;assert.ok(c.minutes>=60&&c.minutes<=90);
    assert.ok(c.grammar.length>=1&&c.dialogue.length>=4&&c.exercises.length>=3&&c.tasks.length>=5,'complete day '+l.day);
    assert.ok(c.dialogue.every(d=>d.zh&&d.py&&d.vi));
    assert.deepEqual(c.reviewDays,[l.day-14,l.day-7,l.day-3,l.day-1].filter(d=>d>0));
    assert.ok(c.tasks.some(t=>/nói|ghi âm|đóng vai/u.test(t)));
    assert.ok(c.exercises.some(e=>e.prompt.includes('điền đúng một chữ Hán')));
    assert.ok(c.exercises.some(e=>e.prompt.includes('Viết câu theo gợi ý')));
    for(const e of c.exercises.filter(e=>e.prompt.includes('Viết câu theo gợi ý'))){
      const keyword=e.prompt.match(/dùng “([^”]+)”/u)?.[1];assert.ok(keyword&&e.answer.includes(keyword),'writing keyword '+l.day);
    }
    for(const q of c.quiz){
      assert.ok(q.options.length>=3&&q.options.length<=4);assert.equal(new Set(q.options).size,q.options.length);
      assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&q.explanation);
      if(q.kind==='listening'){assert.match(q.audio,/\p{Script=Han}/u);assert.doesNotMatch(q.prompt,new RegExp(q.audio.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'u'));}
    }
    assert.ok(c.quiz.some(q=>q.kind==='listening'&&q.audio.length>12),'context listening '+l.day);
    assert.ok(c.quiz.some(q=>q.kind==='reading'&&q.prompt.length>45),'context reading '+l.day);
    assert.ok(JSON.stringify(c).length<=48000);
    assert.doesNotMatch(JSON.stringify(l),/TODO|TBD|PLACEHOLDER|Lorem ipsum/iu);
  }
});

test('weekly reviews retrieve all new entries and contain no future vocabulary targets',()=>{
  const {lessons}=read('hsk3-90.json');
  for(let week=1;week<=12;week++){
    const study=lessons.filter(l=>l.week===week&&l.content.kind==='lesson');
    const reviews=lessons.filter(l=>l.week===week&&l.content.kind==='review');
    for(const [hanzi,pinyin,meaning] of study.flatMap(l=>l.vocab)){
      assert.ok(reviews.some(l=>l.content.quiz.some(q=>q.explanation.includes(hanzi+' ['+pinyin+']')&&q.options[q.answer]===meaning)),'missing weekly recall '+hanzi);
    }
  }
});

test('two distinct practice mocks have 30 listening, 30 reading, and five plus five writing items',()=>{
  const mocks=read('hsk3-90.json').lessons.filter(l=>l.content.kind==='mock');assert.equal(mocks.length,2);
  for(const l of mocks){
    assert.equal(l.content.quiz.filter(q=>q.kind==='listening').length,30);
    assert.equal(l.content.quiz.filter(q=>q.kind==='reading').length,30);
    assert.equal(l.content.exercises.length,10);
    assert.equal(l.content.exercises.filter(e=>e.prompt.includes('điền đúng một chữ Hán')).length,5);
    assert.equal(l.content.exercises.filter(e=>e.prompt.includes('Viết câu theo gợi ý')).length,5);
    assert.match(l.content.tasks.join(' '),/78 phút/u);
    assert.ok(l.content.quiz.filter(q=>q.kind==='listening').every(q=>q.audio.length>12));
    assert.ok(l.content.exercises.slice(0,5).every(e=>e.prompt.includes('điền đúng một chữ Hán')));
    assert.ok(l.content.exercises.slice(5).every(e=>e.prompt.includes('Viết câu theo gợi ý')));
    const visible=JSON.stringify({reading:l.content.quiz.filter(q=>q.kind==='reading').map(q=>q.prompt),dialogue:l.content.dialogue,grammar:l.content.grammar,exercises:l.content.exercises,practice:l.practice});
    for(const q of l.content.quiz.filter(q=>q.kind==='listening'))assert.ok(!visible.includes(q.audio),'listening transcript leaks in mock '+l.day);
  }
  const first=new Set(mocks[0].content.quiz.filter(q=>q.kind==='listening').map(q=>q.audio));
  assert.ok(mocks[1].content.quiz.filter(q=>q.kind==='listening').every(q=>!first.has(q.audio)));
});

test('polyphonic single characters use pinyin reading recall and grammar examples illustrate their pattern',()=>{
  const {lessons}=read('hsk3-90.json'),ambiguous=new Set(['得','还','长','干','地','为','行','只','种','子','差']);
  for(const l of lessons)for(const q of l.content.quiz.filter(q=>q.kind==='listening'))assert.ok(!ambiguous.has(q.audio),'ambiguous bare listening '+q.audio+' day '+l.day);
  for(const [day,pattern] of [[58,/最好/u],[60,/起来/u],[65,/听说/u],[74,/越说越/u],[79,/做到/u],[80,/下来/u]]){
    assert.match(lessons[day-1].content.grammar[0].example,pattern,'grammar example '+day);
  }
});

test('all 90 HSK3 payloads round-trip and fit the bridge size limit',()=>{
  const {lessons}=read('hsk3-90.json');const sandbox={PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})}};
  vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(root,'apps-script','Code.gs'),'utf8'),sandbox);
  for(const l of lessons)assert.deepEqual(JSON.parse(JSON.stringify(sandbox.parseLessonContent_(JSON.stringify(l.content)))),l.content,'day '+l.day);
  assert.ok(Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8')<3.5*1024*1024);
});
