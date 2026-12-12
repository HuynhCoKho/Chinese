'use strict';

const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,'data',name),'utf8'));
const key=v=>JSON.stringify(v);

test('HSK4 covers 120 continuous days and exactly 1,000 referenced senses once across 80 study days',()=>{
  const {course,lessons}=read('hsk4-120.json'),ref=read('hsk4-reference.json');
  assert.equal(course.id,'hsk4-120');assert.equal(course.days,120);
  assert.equal(course.vocabularyCount,1000);assert.equal(course.cumulativeVocabularyCount,2000);
  assert.deepEqual(lessons.map(l=>l.day),Array.from({length:120},(_,i)=>i+1));
  assert.equal(ref.vocabulary.length,1000);
  assert.deepEqual(ref.vocabulary.map(v=>v.serial),Array.from({length:1000},(_,i)=>i+1001));
  const study=lessons.filter(l=>l.content.kind==='lesson'),entries=study.flatMap(l=>l.vocab);
  assert.equal(study.length,80);assert.equal(entries.length,1000);
  assert.ok(study.every(l=>l.vocab.length>=12&&l.vocab.length<=13));
  const senses=new Set(entries.map(key));
  assert.equal(senses.size,1000,'sense keys preserve different readings and meanings');
  for(const word of ref.vocabulary)assert.ok(senses.has(key([word.hanzi,word.pinyin,word.meaning])),'missing reference sense '+word.serial+': '+word.hanzi+' ['+word.pinyin+'] '+word.meaning);
  assert.ok(lessons.filter(l=>l.content.kind!=='lesson').every(l=>l.vocab.length===0));
  for(let week=1;week<=16;week++)assert.deepEqual(lessons.filter(l=>l.week===week).map(l=>l.content.kind),['lesson','lesson','lesson','lesson','lesson','review','review'],'week '+week);
  assert.deepEqual(lessons.slice(112).map(l=>l.content.kind),['review','mock','review','review','mock','review','review','mock']);
});

test('HSK4 daily lessons combine contextual language, independent speaking and spaced retrieval',()=>{
  const {lessons}=read('hsk4-120.json'),study=lessons.filter(l=>l.content.kind==='lesson');
  assert.equal(new Set(study.map(l=>l.content.dialogue.map(d=>d.zh).join(''))).size,80,'distinct study dialogues');
  assert.ok(new Set(study.flatMap(l=>l.content.grammar.map(g=>g.pattern))).size>=60,'broad grammar coverage');
  for(const l of lessons){
    const c=l.content;assert.ok(c.minutes>=60&&c.minutes<=150,'reasonable daily workload '+l.day);
    assert.ok(c.grammar.length>=1&&c.dialogue.length>=4&&c.exercises.length>=3&&c.tasks.length>=5,'complete day '+l.day);
    assert.ok(c.dialogue.every(d=>d.zh&&d.py&&d.vi),'trilingual dialogue '+l.day);
    assert.deepEqual(c.reviewDays,[l.day-14,l.day-7,l.day-3,l.day-1].filter(d=>d>0),'retrieval '+l.day);
    assert.ok(c.tasks.some(t=>/nói|ghi âm|đóng vai/u.test(t)),'speaking '+l.day);
    for(const g of c.grammar){
      assert.ok(g.pattern&&g.explanation&&g.example&&g.pinyin&&g.meaning,'grammar fields '+l.day);
      const variants=g.pattern.split('/').map(alternative=>alternative.match(/\p{Script=Han}+/gu)??[]);
      assert.ok(variants.some(markers=>markers.every(marker=>g.example.includes(marker))),'grammar example must illustrate '+g.pattern+' on day '+l.day);
    }
    for(const q of c.quiz){
      assert.ok(q.options.length>=3&&q.options.length<=4);assert.equal(new Set(q.options).size,q.options.length);
      assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&q.explanation);
      if(q.kind==='listening'){
        assert.match(q.audio,/\p{Script=Han}/u);
        assert.ok(!q.prompt.includes(q.audio),'listening prompt discloses transcript '+l.day);
      }
    }
    assert.ok(c.quiz.some(q=>q.kind==='listening'&&q.audio.length>12),'contextual listening '+l.day);
    assert.ok(c.quiz.some(q=>q.kind==='reading'&&q.prompt.length>45),'contextual reading '+l.day);
    assert.ok(JSON.stringify(c).length<=48000,'Sheet content limit '+l.day);
    assert.doesNotMatch(JSON.stringify(l),/TODO|TBD|PLACEHOLDER|Lorem ipsum/iu);
  }
});

test('weekly reviews retrieve every new sense and never target future vocabulary',()=>{
  const {lessons}=read('hsk4-120.json');
  for(let week=1;week<=16;week++){
    const study=lessons.filter(l=>l.week===week&&l.content.kind==='lesson');
    const reviews=lessons.filter(l=>l.week===week&&l.content.kind==='review');
    for(const [hanzi,pinyin,meaning]of study.flatMap(l=>l.vocab))assert.ok(reviews.some(l=>l.content.quiz.some(q=>q.explanation.includes(hanzi+' ['+pinyin+']')&&q.options[q.answer]===meaning)),'weekly recall '+hanzi+' ['+pinyin+']');
    for(const review of reviews){
      const learned=new Set(lessons.filter(l=>l.day<review.day&&l.content.kind==='lesson').flatMap(l=>l.vocab).map(key));
      for(const q of review.content.quiz){
        const target=q.explanation.match(/^(.+) \[([^\]]+)\]:/u);
        if(target)assert.ok(learned.has(key([target[1],target[2],q.options[q.answer]])),'future or unknown recall target '+target[1]+' day '+review.day);
      }
    }
  }
});

test('three distinct HSK4 mocks contain 32 listening, 32 reading, five guided sentences and one ungraded paragraph',()=>{
  const mocks=read('hsk4-120.json').lessons.filter(l=>l.content.kind==='mock');
  assert.deepEqual(mocks.map(l=>l.day),[114,117,120]);
  const heard=new Set(),readingSets=[];
  for(const l of mocks){
    const c=l.content,listening=c.quiz.filter(q=>q.kind==='listening'),reading=c.quiz.filter(q=>q.kind==='reading');
    assert.equal(c.minutes,80);assert.equal(listening.length,32);assert.equal(reading.length,32);
    assert.equal(c.exercises.length,6);
    assert.equal(c.exercises.filter(e=>e.prompt.startsWith('Viết câu theo gợi ý:')).length,5);
    assert.equal(c.exercises.filter(e=>e.prompt.startsWith('Tự đánh giá đoạn văn:')).length,1);
    assert.ok(c.exercises.slice(0,5).every(e=>e.prompt.startsWith('Viết câu theo gợi ý:')));
    assert.ok(c.exercises[5].prompt.startsWith('Tự đánh giá đoạn văn:'));
    assert.match(c.tasks.join(' '),/80 phút/u);
    assert.ok(listening.every(q=>q.audio.length>12));
    const visible=JSON.stringify({reading:reading.map(q=>q.prompt),dialogue:c.dialogue,grammar:c.grammar,exercises:c.exercises,practice:l.practice});
    for(const q of listening){
      assert.ok(!visible.includes(q.audio),'listening transcript leaks in mock '+l.day);
      assert.ok(!heard.has(q.audio),'mock listening reused across forms '+l.day);
    }
    for(const q of listening)heard.add(q.audio);
    readingSets.push(new Set(reading.map(q=>q.prompt)));
    for(const e of c.exercises.slice(0,5)){
      const keyword=e.prompt.match(/dùng “([^”]+)”/u)?.[1];
      assert.ok(keyword&&e.answer.includes(keyword),'guided answer includes the supplied keyword '+l.day);
    }
    assert.match(c.exercises[5].prompt,/80/u,'paragraph minimum stated '+l.day);
    assert.ok((c.exercises[5].answer.match(/\p{Script=Han}/gu)??[]).length>=80,'paragraph model is at least 80 Han characters '+l.day);
  }
  for(let i=0;i<readingSets.length;i++)for(let j=i+1;j<readingSets.length;j++)assert.ok([...readingSets[j]].filter(prompt=>!readingSets[i].has(prompt)).length>=24,'distinct reading forms');
});

test('all 120 HSK4 content payloads survive the real backend parser without dropped fields and fit the bridge',()=>{
  const {lessons}=read('hsk4-120.json');
  const sandbox={PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})}};
  vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(root,'apps-script','Code.gs'),'utf8'),sandbox);
  for(const l of lessons){
    const parsed=sandbox.parseLessonContent_(JSON.stringify(l.content));
    assert.ok(parsed,'backend rejected content day '+l.day);
    assert.deepEqual(JSON.parse(JSON.stringify(parsed)),l.content,'backend roundtrip day '+l.day);
  }
  assert.ok(Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8')<3.5*1024*1024,'curriculum remains below bridge response ceiling with overhead');
});

test('all three published HSK4 mocks build 70 questions but score only 69 automatic answers',()=>{
  const learning=require('../assets/learning.js'),{lessons}=read('hsk4-120.json');
  for(const lesson of lessons.filter(l=>l.content.kind==='mock')){
    const quiz=learning.buildQuiz({curriculum:lessons,courseId:'hsk4-120',source:'mock',mockDay:lesson.day,day:lesson.day});
    assert.equal(quiz.questions.length,70,'built mock '+lesson.day);assert.equal(quiz.timeLimitSeconds,4800);
    const paragraphs=quiz.questions.filter(q=>q.input==='paragraph');
    assert.equal(paragraphs.length,1);assert.equal(paragraphs[0].ungraded,true);
    const answers=quiz.questions.map(q=>q.answer),grade=learning.gradeQuiz(quiz.questions,answers);
    assert.equal(grade.complete,true);assert.equal(grade.questionCount,70);
    assert.equal(grade.total,69);assert.equal(grade.correct,69);assert.equal(grade.score,100);
    assert.deepEqual(grade.sections,{listening:{correct:32,total:32},reading:{correct:32,total:32},writing:{correct:5,total:5}});
    assert.deepEqual(grade.selfReview,{answered:1,total:1});
    const paragraphIndex=quiz.questions.findIndex(q=>q.input==='paragraph');
    assert.equal(grade.results[paragraphIndex],null);
    answers[paragraphIndex]='我正在练习用汉语表达自己的看法。';
    assert.equal(learning.gradeQuiz(quiz.questions,answers).score,100,'an independently written paragraph is not matched to a fixed answer');
    answers[paragraphIndex]='';
    const incomplete=learning.gradeQuiz(quiz.questions,answers);
    assert.equal(incomplete.complete,false);assert.equal(incomplete.total,69);assert.equal(incomplete.score,100);
    assert.deepEqual(incomplete.selfReview,{answered:0,total:1});
  }
});
