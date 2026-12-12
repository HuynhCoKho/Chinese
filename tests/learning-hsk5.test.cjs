const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');
const L=require('../assets/learning.js');

function curriculum(){
  const quiz=['listening','reading'].flatMap(kind=>Array.from({length:35},(_,i)=>({kind,prompt:kind+' '+(i+1),...(kind==='listening'?{audio:'他在说明自己的理由。'}:{}),options:['理由充分','没有理由'],answer:0,explanation:'选择与内容一致的答案。'})));
  const exercises=[
    {prompt:'Tự đánh giá đoạn văn: viết về một lần thay đổi kế hoạch.',answer:'',explanation:'Đối chiếu nội dung, bố cục, liên kết và ngữ pháp.'},
    {prompt:'Tự đánh giá đoạn văn: trình bày ý kiến về học tập.',answer:'',explanation:'Đối chiếu quan điểm, lý do, ví dụ và cách diễn đạt.'}
  ];
  return [{day:150,title:'Đề mô phỏng HSK5',vocab:[],content:{kind:'mock',minutes:105,quiz,exercises}}];
}

test('HSK5 keeps 72 items and two ungraded essays within a 105-minute mock',()=>{
  for(const source of ['mock','lesson']){
    const built=L.buildQuiz({curriculum:curriculum(),courseId:'hsk5-150',day:150,mockDay:150,source});
    assert.equal(built.timeLimitSeconds,6300);
    assert.equal(built.questions.length,72);
    assert.equal(built.questions.filter(q=>q.kind==='listening').length,35);
    assert.equal(built.questions.filter(q=>q.kind==='reading').length,35);
    assert.equal(built.questions.filter(q=>q.input==='paragraph'&&q.ungraded).length,2);
    const answers=built.questions.map(q=>q.ungraded?'这是我自己写的一篇文章。':q.answer);
    const result=L.gradeQuiz(built.questions,answers);
    assert.equal(result.complete,true);
    assert.equal(result.total,70);
    assert.equal(result.correct,70);
    assert.equal(result.score,100);
    assert.equal(result.questionCount,72);
    assert.deepEqual(result.selfReview,{answered:2,total:2});
    assert.deepEqual(result.sections,{listening:{correct:35,total:35},reading:{correct:35,total:35}});
    assert.deepEqual(result.results.slice(-2),[null,null]);
    answers[71]='English only';
    const incomplete=L.gradeQuiz(built.questions,answers);
    assert.equal(incomplete.complete,false);
    assert.equal(incomplete.total,70);
    assert.deepEqual(incomplete.selfReview,{answered:1,total:2});
  }
});

test('HSK5 open writing with no model answer stays in daily practice',()=>{
  const lesson={practice:{prompt:'Viết một câu',answer:'例子'},content:{exercises:[{prompt:'Tự đánh giá đoạn văn: Viết 100 chữ Hán.',answer:'',explanation:'Tự đánh giá 5 tiêu chí, mỗi tiêu chí 0–2 điểm.'}]}};
  const exercises=L.exercisesFor(lesson);
  assert.equal(exercises.length,1);assert.match(exercises[0].prompt,/Tự đánh giá đoạn văn/);assert.equal(exercises[0].answer,'');
});

test('HSK5 cumulative practice stays untimed and does not import mock essays',()=>{
  const built=L.buildQuiz({curriculum:curriculum(),courseId:'hsk5-150',day:150,source:'cumulative'});
  assert.equal(built.timeLimitSeconds,undefined);
  assert.equal(built.questions.length,20);
  assert.equal(built.questions.some(q=>q.kind==='writing'),false);
});

const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').replace(/\r\n/g,'\n');
const application=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function harness(){
  const elements=new Map(),selected=new Map(),calls=[],intervals=new Map();
  let clock=0,intervalId=0;
  class ClockDate extends Date{static now(){return clock}}
  function element(id){
    if(!elements.has(id))elements.set(id,{id,innerHTML:'',textContent:'',value:id==='quizSource'?'mock':'',style:{},disabled:false,classList:{add(){},remove(){},contains(){return false},toggle(){}},addEventListener(){}});
    return elements.get(id);
  }
  const document={body:element('body'),getElementById:element,querySelectorAll:()=>[],addEventListener(){},querySelector:selector=>{const found=selector.match(/name="q(\d+)"/);return found&&selected.has(Number(found[1]))?{value:selected.get(Number(found[1]))}:null}};
  let success,failure;
  const run=new Proxy({withSuccessHandler(fn){success=fn;return run},withFailureHandler(fn){failure=fn;return run}},{get(target,key){return key in target?target[key]:(...args)=>calls.push({method:key,args,success,failure})}});
  const context=vm.createContext({window:{ChineseLearning:L,matchMedia:()=>({matches:false}),addEventListener(){},scrollTo(){}},document,google:{script:{run}},console,Date:ClockDate,setInterval(fn){intervals.set(++intervalId,fn);return intervalId},clearInterval(id){intervals.delete(id)},setTimeout:()=>1,clearTimeout(){},localStorage:{getItem(){return ''},setItem(){},removeItem(){}},encodeURIComponent,decodeURIComponent});
  vm.runInContext(application,context);
  return {element,selected,calls,eval:code=>vm.runInContext(code,context),tick(ms){clock+=ms;for(const fn of [...intervals.values()])fn()},setData(data){context.fixture=data;vm.runInContext('DATA=fixture;learningCourseId=DATA.courseId;TOKEN="test-session";currentDay=150;',context)}};
}
function data(){return {username:'test',profile:{},courses:[{id:'hsk5-150',name:'HSK5',total:150,done:0}],courseId:'hsk5-150',totalDays:150,progress:[],vocabulary:[],reviews:[],quizzes:[],history:[],curriculum:curriculum()}}

test('HSK5 interface counts open writing and saves only the 70 automatic marks',()=>{
  const h=harness(),d=data();h.setData(d);h.eval('renderQuiz()');
  assert.match(h.element('quizScope').textContent,/72 câu \(35 nghe, 35 đọc, 2 viết\)/);
  assert.match(h.element('quizScope').textContent,/2 đoạn văn tự đánh giá; 70 câu chấm tự động/);
  assert.equal((h.element('quizQuestions').innerHTML.match(/<textarea/g)||[]).length,2);
  assert.doesNotMatch(h.element('quizQuestions').innerHTML,/一次意外让我/);
  assert.equal(h.element('quizStart').textContent,'Bắt đầu đề · 105 phút');
  h.tick(7000000);assert.equal(h.calls.length,0,'the mock waits for an explicit start');
  h.eval('startQuiz()');assert.equal(h.element('quizTimer').textContent,'Còn lại 105:00');
  h.eval('quizState.questions').forEach((q,i)=>{if(q.ungraded)h.element('quizAnswer'+i).value='这是我自己写的文章。<img onerror=bad>';else h.selected.set(i,q.answer)});
  h.eval('submitQuiz()');
  assert.equal(h.calls.length,1);
  assert.equal(h.calls[0].method,'saveQuizResult');
  assert.equal(h.calls[0].args[1].score,100);
  assert.match(h.calls[0].args[1].details,/70\/70; nghe 35\/35; đọc 35\/35; tự đánh giá đoạn 2\/2; số câu 72; nguồn mock/);
  assert.doesNotMatch(h.calls[0].args[1].details,/文章/,'the remote record contains summary results only');
  assert.match(h.element('quizResult').innerHTML,/2 đoạn văn cần tự đánh giá/);
  assert.doesNotMatch(h.element('quizResult').innerHTML,/Đáp án: <\/div>/,'open writing has criteria instead of an empty model answer');
  assert.match(h.element('quizResult').innerHTML,/&lt;img onerror=bad&gt;/);
  assert.doesNotMatch(h.element('quizResult').innerHTML,/<img/);
  h.tick(7000000);assert.equal(h.calls.length,1,'a submitted mock does not save again');
  d.quizzes=[{day:150,score:100,total:100,details:h.calls[0].args[1].details}];
  h.setData(d);h.eval('renderReport()');
  assert.match(h.element('courseReadiness').innerHTML,/70 câu chấm tự động; 2 đoạn văn cần đánh giá riêng/);
  assert.match(h.element('courseReadiness').innerHTML,/Đề mô phỏng gần nhất: 100\/100/);
});

test('HSK5 expiry submits unanswered essays separately and saves once',()=>{
  const h=harness();h.setData(data());h.eval('renderQuiz();startQuiz()');
  h.tick(6299000);assert.equal(h.element('quizTimer').textContent,'Còn lại 00:01');assert.equal(h.calls.length,0);
  h.tick(2000);assert.equal(h.calls.length,1);
  assert.match(h.calls[0].args[1].details,/0\/70; nghe 0\/35; đọc 0\/35; tự đánh giá đoạn 0\/2; số câu 72/);
  assert.match(h.element('quizResult').innerHTML,/Hết thời gian/);
  assert.match(h.element('quizResult').innerHTML,/2 đoạn văn cần tự đánh giá/);
  h.tick(5000);assert.equal(h.calls.length,1);
});

test('the report derives writing counts from the selected course instead of an HSK4 constant',()=>{
  const h=harness(),d=data();d.courseId='hsk4-120';d.courses=[{id:d.courseId,name:'HSK4'}];
  d.curriculum[0].content.quiz=d.curriculum[0].content.quiz.slice(0,1);
  d.curriculum[0].content.exercises=d.curriculum[0].content.exercises.slice(0,1);
  h.setData(d);h.eval('renderReport()');
  assert.match(h.element('courseReadiness').innerHTML,/1 câu chấm tự động; 1 đoạn văn cần đánh giá riêng/);
  assert.doesNotMatch(h.element('courseReadiness').innerHTML,/69 câu/);
});

test('daily open writing shows its rubric even when it has no model answer',()=>{
  const h=harness();h.setData(data());
  h.eval("setupPractice({content:{exercises:[{prompt:'Tự đánh giá đoạn văn: Viết 100 chữ Hán.',answer:'',explanation:'Tiêu chí: nội dung, bố cục, ngữ pháp.'}]}})");
  h.element('practiceAnswer').value='这是我自己写的文章。';h.eval('checkPractice()');
  assert.match(h.element('practiceFeedback').textContent,/Tiêu chí: nội dung, bố cục, ngữ pháp/);
  assert.doesNotMatch(h.element('practiceFeedback').textContent,/Bài mẫu:|chưa có đáp án/);
});
