'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,'data',name),'utf8'));
const key=v=>JSON.stringify(v);

test('HSK5 source units contain 100 original trilingual conversations and illustrative grammar',()=>{
  const {units}=require('../scripts/build-hsk5.cjs');
  assert.equal(units.length,100);
  assert.equal(new Set(units.map(u=>u.d.map(d=>d.zh).join(''))).size,100);
  assert.ok(new Set(units.map(u=>u.pattern)).size>=70);
  for(const [i,u]of units.entries()){
    assert.equal(u.d.length,4,'four dialogue turns '+(i+1));
    for(const d of u.d){
      assert.ok(d.zh&&d.py&&d.vi,'trilingual dialogue '+(i+1));
      assert.doesNotMatch(d.zh,/[A-Za-zÀ-ỹ]/u,'Mandarin line should not contain Latin/Vietnamese '+(i+1));
    }
    const alternatives=u.pattern.split('/').map(p=>p.match(/\p{Script=Han}+/gu)??[]);
    assert.ok(alternatives.some(markers=>markers.length&&markers.every(m=>u.d[1].zh.includes(m))),'grammar is illustrated '+u.pattern+' unit '+(i+1));
    assert.ok(u.explanation.length>15&&u.d[1].vi.length>5);
  }
});

test('HSK5 has 150 continuous days, 100 study days and exact coverage of the level-five reference',()=>{
  const {course,lessons}=read('hsk5-150.json'),ref=read('hsk5-reference.json');
  assert.equal(course.id,'hsk5-150');assert.equal(course.name,'HSK5');assert.equal(course.days,150);
  assert.equal(course.vocabularyCount,1600);assert.equal(course.cumulativeVocabularyCount,3600);
  assert.equal(ref.vocabulary.length,1600);
  assert.deepEqual(ref.vocabulary.map(v=>v.serial),Array.from({length:1600},(_,i)=>2001+i));
  assert.deepEqual(lessons.map(l=>l.day),Array.from({length:150},(_,i)=>i+1));
  const study=lessons.filter(l=>l.content.kind==='lesson'),entries=study.flatMap(l=>l.vocab);
  assert.equal(study.length,100);assert.ok(study.every(l=>l.vocab.length===16));
  const actual=new Set(entries.map(key));assert.equal(entries.length,1600);assert.equal(actual.size,1600);
  for(const v of ref.vocabulary)assert.ok(actual.has(key([v.hanzi,v.pinyin,v.meaning])),'missing sense '+v.serial+' '+v.hanzi);
  assert.ok(lessons.filter(l=>l.content.kind!=='lesson').every(l=>l.vocab.length===0));
  for(let week=1;week<=20;week++)assert.deepEqual(lessons.filter(l=>l.week===week).map(l=>l.content.kind),['lesson','lesson','lesson','lesson','lesson','review','review']);
  assert.deepEqual(lessons.slice(140).map(l=>l.content.kind),['review','review','mock','review','review','mock','review','review','review','mock']);
});

test('HSK5 lessons provide contextual trilingual study, illustrative grammar, output and 30-day retrieval',()=>{
  const {lessons}=read('hsk5-150.json'),study=lessons.filter(l=>l.content.kind==='lesson');
  assert.equal(new Set(study.map(l=>l.content.dialogue.map(d=>d.zh).join(''))).size,100);
  assert.ok(new Set(study.flatMap(l=>l.content.grammar.map(g=>g.pattern))).size>=70);
  for(const l of lessons){
    const c=l.content;assert.ok(c.minutes>=90&&c.minutes<=150,'workload '+l.day);
    assert.ok(c.grammar.length&&c.dialogue.length>=4&&c.exercises.length>=(c.kind==='mock'?2:3)&&c.tasks.length>=5,'complete day '+l.day);
    assert.ok(c.dialogue.every(d=>d.zh&&d.py&&d.vi),'trilingual '+l.day);
    assert.deepEqual(c.reviewDays,[l.day-30,l.day-14,l.day-7,l.day-3,l.day-1].filter(d=>d>0));
    assert.ok(c.tasks.some(t=>/nói|ghi âm|đóng vai/iu.test(t)),'speaking '+l.day);
    for(const g of c.grammar){
      assert.ok(g.pattern&&g.explanation&&g.example&&g.pinyin&&g.meaning);
      if(c.kind!=='mock'){
        const variants=g.pattern.split('/').map(p=>p.match(/\p{Script=Han}+/gu)??[]);
        assert.ok(variants.some(markers=>markers.every(marker=>g.example.includes(marker))),'example '+g.pattern+' day '+l.day);
      }
    }
    for(const q of c.quiz){
      assert.ok(q.options.length>=3&&q.options.length<=4);assert.equal(new Set(q.options).size,q.options.length);
      assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&q.explanation);
      if(q.kind==='listening'){assert.match(q.audio,/\p{Script=Han}/u);assert.ok(!q.prompt.includes(q.audio),'transcript '+l.day);}
    }
    assert.ok(c.quiz.some(q=>q.kind==='listening'&&q.audio.length>30),'context listening '+l.day);
    assert.ok(c.quiz.some(q=>q.kind==='reading'&&q.prompt.length>60),'context reading '+l.day);
    assert.ok(JSON.stringify(c).length<=48000,'Sheet limit '+l.day);
    assert.doesNotMatch(JSON.stringify(l),/TODO|TBD|PLACEHOLDER|Lorem ipsum/iu);
  }
});

test('HSK5 new words are all tested on their study day and retrieved within their own week',()=>{
  const {lessons}=read('hsk5-150.json');
  for(const l of lessons.filter(l=>l.content.kind==='lesson'))for(const [hanzi,py,vi]of l.vocab)assert.ok(l.content.quiz.some(q=>q.explanation.startsWith(hanzi+' ['+py+']:')&&q.options[q.answer]===vi),'daily recall '+hanzi);
  for(let week=1;week<=20;week++){
    const study=lessons.filter(l=>l.week===week&&l.content.kind==='lesson'),reviews=lessons.filter(l=>l.week===week&&l.content.kind==='review');
    for(const [hanzi,py,vi]of study.flatMap(l=>l.vocab))assert.ok(reviews.some(l=>l.content.quiz.some(q=>q.explanation.startsWith(hanzi+' ['+py+']:')&&q.options[q.answer]===vi)),'weekly recall '+hanzi);
    for(const review of reviews){
      const learned=new Set(lessons.filter(l=>l.day<review.day).flatMap(l=>l.vocab).map(key));
      for(const q of review.content.quiz){const target=q.explanation.match(/^(.+) \[([^\]]+)\]:/u);if(target)assert.ok(learned.has(key([target[1],target[2],q.options[q.answer]])),'future target '+target[1]);}
    }
  }
});

test('HSK5 progressively prompts for 100, 150 and 200 Han characters with a self-review rubric',()=>{
  const {lessons}=read('hsk5-150.json'),study=lessons.filter(l=>l.content.kind==='lesson');
  for(const l of study){
    const paragraphs=l.content.exercises.filter(e=>e.prompt.startsWith('Tự đánh giá đoạn văn:'));
    assert.equal(paragraphs.length,1,'paragraph practice '+l.day);
    const minimum=l.week<=6?100:l.week<=13?150:200;
    assert.ok(paragraphs[0].prompt.includes(String(minimum)),'length cue '+l.day);
    assert.equal(paragraphs[0].answer,'','open writing remains learner-authored');
    assert.match(paragraphs[0].explanation,/0–2|0-2/u);assert.match(paragraphs[0].explanation,/không chấm tự động/u);
  }
});

test('HSK5 mocks are three independent forms, preserve hidden listening and require independent writing',()=>{
  const {course,lessons}=read('hsk5-150.json'),mocks=lessons.filter(l=>l.content.kind==='mock');
  assert.deepEqual(mocks.map(l=>l.day),[143,146,150]);
  const heard=new Set(),readSets=[];
  for(const l of mocks){
    const c=l.content,listening=c.quiz.filter(q=>q.kind==='listening'),reading=c.quiz.filter(q=>q.kind==='reading');
    assert.ok(listening.length>=20&&reading.length>=20);assert.equal(c.minutes,course.exam.minutes);
    assert.equal(listening.length,course.exam.listening);assert.equal(reading.length,course.exam.reading);
    assert.equal(c.exercises.length,course.exam.writing);
    const paragraphs=c.exercises.filter(e=>e.prompt.startsWith('Tự đánh giá đoạn văn:'));
    assert.equal(paragraphs.length,2);assert.equal(paragraphs[0].answer,'');assert.equal(paragraphs[1].answer,'');
    assert.ok(paragraphs[0].prompt.includes('100 chữ Hán'));assert.ok(paragraphs[1].prompt.includes('200 chữ Hán'));
    const visible=JSON.stringify({reading:reading.map(q=>q.prompt),dialogue:c.dialogue,grammar:c.grammar,exercises:c.exercises,practice:l.practice});
    const formAudio=new Set(listening.map(q=>q.audio));
    for(const audio of formAudio){assert.ok(!heard.has(audio),'reused form audio '+l.day);assert.ok(!visible.includes(audio),'visible transcript '+l.day);heard.add(audio);}
    readSets.push(new Set(reading.map(q=>q.prompt)));
  }
  for(let i=0;i<readSets.length;i++)for(let j=i+1;j<readSets.length;j++)assert.equal([...readSets[j]].filter(q=>readSets[i].has(q)).length,0);
});

test('mock source bank has verified counts, real contextual passages and two open writing tasks per form',()=>{
  const bank=read('hsk5-mocks.json');assert.equal(bank.forms.length,3);
  const audio=new Set(),passages=new Set();
  for(const form of bank.forms){
    assert.ok(form.provenance);assert.equal(form.listening.length,35);assert.equal(form.reading.length,35);assert.equal(form.writing.length,2);
    for(const q of form.listening){assert.ok(q.audio.length>=25);assert.match(q.audio,/\p{Script=Han}/u);assert.ok(!audio.has(q.audio));audio.add(q.audio);}
    for(const q of form.reading){assert.ok(q.passage.length>=40);assert.match(q.passage,/\p{Script=Han}/u);assert.ok(!passages.has(q.passage));passages.add(q.passage);}
    assert.deepEqual(form.writing.map(q=>[q.section,q.minCharacters]),[['Q71',100],['Q72',200]]);
    assert.ok(form.writing.every(q=>q.prompt&&q.explanation&&q.adaptationNote));
  }
});

test('150 HSK5 content cells survive the real backend parser and stay under the bridge ceiling',()=>{
  const {lessons}=read('hsk5-150.json'),sandbox={PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})}};
  vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(root,'apps-script','Code.gs'),'utf8'),sandbox);
  for(const l of lessons){const parsed=sandbox.parseLessonContent_(JSON.stringify(l.content));assert.ok(parsed,'backend day '+l.day);assert.deepEqual(JSON.parse(JSON.stringify(parsed)),l.content,'roundtrip '+l.day);}
  assert.ok(Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8')<3.5*1024*1024);
});
