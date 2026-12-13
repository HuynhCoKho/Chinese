const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const L = require('../assets/learning.js');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const application = html.match(/<script>([\s\S]*?)<\/script>/)[1];
function harness(){
  const elements=new Map(), calls=[],selected=new Map();
  let clock=0,intervalId=0;
  const intervals=new Map();
  class ClockDate extends Date { static now(){return clock} }
  function element(id){
    if(!elements.has(id)){
      const classes=new Set();
      elements.set(id,{id,innerHTML:'',textContent:'',value:id==='flashSource'?'lesson':id==='quizSource'?'lesson':'',style:{},disabled:false,classList:{add:x=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x),toggle:(x,on)=>{if(on===undefined? !classes.has(x):on)classes.add(x);else classes.delete(x)}},addEventListener(){}});
    }
    return elements.get(id);
  }
  const body=element('body');
  const document={body,getElementById:element,querySelectorAll:()=>[],addEventListener(){},querySelector:selector=>{const m=selector.match(/name="q(\d+)"/);return m&&selected.has(Number(m[1]))?{value:selected.get(Number(m[1]))}:null}};
  let success,failure;
  const run=new Proxy({withSuccessHandler(fn){success=fn;return run},withFailureHandler(fn){failure=fn;return run}},{get(target,key){if(key in target)return target[key];return (...args)=>{calls.push({method:key,args,success,failure})}}});
  const window={ChineseLearning:L,matchMedia:()=>({matches:false}),addEventListener(){},scrollTo(){}};
  const context=vm.createContext({window,document,google:{script:{run}},console,Date:ClockDate,setInterval(fn){intervals.set(++intervalId,fn);return intervalId},clearInterval(id){intervals.delete(id)},setTimeout:()=>1,clearTimeout(){},localStorage:{getItem(){return ''},setItem(){},removeItem(){}},encodeURIComponent,decodeURIComponent});
  vm.runInContext(application,context);
  return {context,element,calls,selected,tick:ms=>{clock+=ms;for(const fn of [...intervals.values()])fn()},eval:code=>vm.runInContext(code,context),setData:data=>{context.fixture=data;vm.runInContext('DATA=fixture;learningCourseId=DATA.courseId;TOKEN="test-session";',context)}};
}
function data(){return {username:'test',profile:{},courses:[{id:'hsk1',name:'HSK 1',description:'Luyện cơ bản',total:2,done:1}],courseId:'hsk1',totalDays:2,progress:[{day:1,status:'completed',title:'Một'}],vocabulary:[],reviews:[],quizzes:[],history:[],curriculum:[{day:1,title:'Một',week:'Cơ bản',objective:'Chào hỏi',vocab:[['我','wǒ','tôi'],['你','nǐ','bạn'],['他','tā','anh ấy']],content:{minutes:60,tasks:['10 phút nghe'],grammar:[{pattern:'我是…',explanation:'Giới thiệu',example:'我是学生。',pinyin:'Wǒ shì xuésheng.',meaning:'Tôi là học sinh.'}],dialogue:[{zh:'你好。',py:'Nǐ hǎo.',vi:'Xin chào.'}],exercises:[{prompt:'Giới thiệu',answer:'我是学生。',explanation:'是 nối chủ ngữ với danh từ.'}],quiz:[{kind:'listening',prompt:'Nghe và chọn',audio:'我是学生',options:['Tôi là học sinh','Bạn là bác sĩ'],answer:0,explanation:'是 là là.'},{kind:'reading',prompt:'我 nghĩa là gì?',options:['tôi','bạn'],answer:0,explanation:'我 chỉ người nói.'}]}},{day:2,title:'Hai',objective:'Số',vocab:[['一','yī','một'],['二','èr','hai']]}]}}

test('configuration, bridge and learning library load before the application',()=>{
  const scripts=['assets/config.js','assets/gas-client.js','assets/learning.js'].map(src=>html.indexOf('<script src="'+src+'"></script>'));
  assert.ok(scripts[0]>=0&&scripts[0]<scripts[1]&&scripts[1]<scripts[2]&&scripts[2]<html.indexOf('<script>'));
  new vm.Script(application,{filename:'index.html:inline-script'});
});
test('public configuration contains only the bridge endpoint',()=>{
  const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'assets/config.js'),'utf8'),context);
  assert.deepEqual(Object.keys(context.window.CHINESE_CONFIG),['bridgeUrl']);
  assert.equal(typeof context.window.CHINESE_CONFIG.bridgeUrl,'string');
  assert.ok(!/docs\.google\.com\/spreadsheets|spreadsheetId|sheetId/i.test(html));
});
test('refresh keeps the active lesson while recommending the next incomplete day',()=>{
  const h=harness();h.setData(data());h.eval('currentDay=1;renderAll()');
  assert.equal(h.eval('currentDay'),1);assert.match(h.element('nextLessonText').textContent,/Bài 2/);
  h.eval('openToday()');assert.equal(h.eval('currentDay'),2);
});
test('lesson renders authored tasks, grammar and dialogue with escaped content',()=>{
  const h=harness(),d=data();d.curriculum[0].content.grammar[0].explanation='<img onerror=bad>';h.setData(d);h.eval('openLesson(1)');
  assert.match(h.element('lessonTasks').innerHTML,/10 phút nghe/);
  assert.match(h.element('lessonGrammar').innerHTML,/&lt;img onerror=bad&gt;/);
  assert.match(h.element('sampleDialogue').innerHTML,/Nǐ hǎo/);
  h.element('practiceAnswer').value='我不是学生';h.eval('checkPractice()');assert.doesNotMatch(h.element('practiceFeedback').textContent,/Chính xác/);
  h.element('practiceAnswer').value=' 我是学生！ ';h.eval('checkPractice()');assert.match(h.element('practiceFeedback').textContent,/Chính xác/);assert.match(h.element('practiceFeedback').textContent,/chủ ngữ/);
});
test('flashcards default to lesson vocabulary and show an honest empty notebook',()=>{
  const h=harness();h.setData(data());h.eval('renderFlashcard()');assert.match(h.element('flashCard').innerHTML,/我/);assert.equal(h.element('flashCounter').textContent,'1/3');
  h.element('flashSource').value='notebook';h.eval('changeFlashSource()');assert.equal(h.element('flashCounter').textContent,'0/0');assert.doesNotMatch(h.element('flashCard').innerHTML,/你好/);
});
test('quiz rejects incomplete answers, saves captured course/day once and retains answers on refresh',()=>{
  const h=harness();h.setData(data());h.eval('currentDay=1;renderQuiz()');
  h.eval('submitQuiz()');assert.equal(h.calls.length,0);
  h.selected.set(0,0);h.selected.set(1,1);
  h.eval('submitQuiz();submitQuiz()');
  assert.equal(h.calls.length,1);assert.equal(h.calls[0].method,'saveQuizResult');
  assert.equal(h.calls[0].args[1].day,1);assert.equal(h.calls[0].args[1].courseId,'hsk1');assert.equal(h.calls[0].args[1].total,100);
  const before=h.element('quizQuestions').innerHTML;
  h.calls[0].success({});
  const load=h.calls.find(c=>c.method==='getBootstrapData');assert.ok(load);load.success(data());
  assert.equal(h.element('quizQuestions').innerHTML,before);assert.match(h.element('quizResult').innerHTML,/Kết quả/);
});
test('a notebook refresh preserves a visible unfinished quiz and its selected source day',()=>{
  const h=harness();h.setData(data());h.eval('currentDay=1;renderQuiz()');h.element('quizQuestions').innerHTML='retained answers';h.eval('loadData()');h.calls[0].success(data());
  assert.equal(h.element('quizQuestions').innerHTML,'retained answers');assert.equal(h.eval('currentDay'),1);
});
test('listening transcript is hidden in markup until submission and revealed in review',()=>{
  const h=harness();h.setData(data());h.eval('renderQuiz()');assert.doesNotMatch(h.element('quizQuestions').innerHTML,/我是学生/);
  h.selected.set(0,0);h.selected.set(1,1);h.eval('submitQuiz()');assert.match(h.element('quizResult').innerHTML,/我是学生/);assert.match(h.element('quizResult').innerHTML,/Nghe/);assert.match(h.element('quizResult').innerHTML,/Đọc/);
});
test('course switching clears stale lesson, quiz and flashcard state',()=>{
  const h=harness();h.setData(data());h.eval('renderQuiz();switchCourse("other")');h.calls[0].success({});
  assert.equal(h.eval('currentPractice'),null);assert.equal(h.eval('quizState'),null);assert.equal(h.eval('flashIndex'),0);
});
test('course evidence reports saved normalized quiz results without a guaranteed outcome',()=>{
  const h=harness(),d=data();d.quizzes=[{day:1,score:70,total:100},{day:2,score:90,total:100}];h.setData(d);h.eval('renderAll()');
  assert.match(h.element('courseReadiness').innerHTML,/80/);assert.match(h.element('courseReadiness').innerHTML,/1\/2/);assert.match(h.element('courseReadiness').innerHTML,/không bảo đảm/i);
});
test('changing the study day updates practice and saving progress uses the visible lesson',()=>{
  const h=harness();h.setData(data());h.eval('openLesson(1);setStudyDay(2)');
  assert.match(h.element('lessonTitle').textContent,/Hai/);
  assert.match(h.element('practicePrompt').textContent,/một/);
  h.eval('completeLesson()');assert.equal(h.calls[0].args[1].day,2);assert.equal(h.calls[0].args[1].title,'Hai');
});
test('exercise navigation exposes each authored prompt and resets prior feedback',()=>{
  const h=harness(),d=data();d.curriculum[0].content.exercises.push({prompt:'Nói bạn',answer:'你',explanation:'Đại từ ngôi thứ hai.'});h.setData(d);h.eval('openLesson(1);movePractice(1)');
  assert.equal(h.element('practicePrompt').textContent,'Nói bạn');assert.equal(h.element('practiceCounter').textContent,'2/2');assert.equal(h.element('practiceNext').disabled,true);
  h.element('practiceAnswer').value='你';h.eval('checkPractice();movePractice(-1)');assert.equal(h.element('practiceFeedback').textContent,'');assert.equal(h.element('practiceAnswer').value,'');
});
test('an empty quiz cannot be submitted and a failed save keeps its grade available',()=>{
  const h=harness(),d=data();d.curriculum=[];h.setData(d);h.eval('renderQuiz();submitQuiz()');assert.equal(h.calls.length,0);assert.equal(h.element('quizSubmit').disabled,true);
  h.setData(data());h.eval('renderQuiz(true)');h.selected.set(0,0);h.selected.set(1,1);h.eval('submitQuiz()');h.calls[0].failure(new Error('request failed'));
  assert.equal(h.element('quizSubmit').disabled,false);assert.match(h.element('quizResult').innerHTML,/100\/100/);
});
test('course goal text cannot inject markup into the dashboard',()=>{
  const h=harness(),d=data();d.courses[0].goals=['<script>bad()</script>'];h.setData(d);h.eval('renderAll()');assert.match(h.element('courseGoals').innerHTML,/&lt;script&gt;/);assert.doesNotMatch(h.element('courseGoals').innerHTML,/<script>/);
});
test('changing quiz source while a result is saving preserves the pending attempt',()=>{
  const h=harness();h.setData(data());h.eval('renderQuiz()');h.selected.set(0,0);h.selected.set(1,1);h.eval('submitQuiz()');h.element('quizSource').value='cumulative';h.eval('changeQuizSource();submitQuiz()');
  assert.equal(h.calls.length,1);assert.equal(h.eval('quizState.saving'),true);assert.equal(h.eval('quizState.source'),'lesson');assert.equal(h.element('quizSource').value,'lesson');
});
test('the first bootstrap selects the recommended day and later refreshes preserve a chosen old lesson',()=>{
  const h=harness();h.eval('TOKEN="session";loadData()');h.calls[0].success(data());assert.equal(h.eval('currentDay'),2);
  h.eval('openLesson(1);loadData()');h.calls[1].success(data());assert.equal(h.eval('currentDay'),1);
});
test('cumulative quiz refreshes after saved completion while preserving its captured day and newly learned lesson',()=>{
  const h=harness(),initial=data();initial.progress=[];h.setData(initial);
  h.eval('openLesson(1);completeLesson()');
  assert.equal(h.calls[0].method,'saveLessonProgress');
  h.eval('setStudyDay(2);document.getElementById("quizSource").value="cumulative";changeQuizSource()');
  assert.equal(h.eval('quizState.day'),2);
  assert.doesNotMatch(h.element('quizQuestions').innerHTML,/我是学生/);
  h.calls[0].success({ok:true});
  const updated=data();updated.progress=[{day:1,status:'completed',title:'Một'}];
  h.calls[1].success(updated);
  assert.equal(h.eval('currentDay'),2);
  assert.equal(h.eval('quizState.day'),2);
  assert.match(h.element('quizQuestions').innerHTML,/Tôi là học sinh/);
});
test('a progress refresh does not replace a quiz attempt while its captured result is saving',()=>{
  const h=harness();h.setData(data());h.eval('currentDay=1;renderQuiz()');h.selected.set(0,0);h.selected.set(1,1);h.eval('submitQuiz()');
  const captured=h.eval('quizState');
  h.eval('loadData()');const updated=data();updated.progress=[{day:1,status:'completed',title:'Một'}];h.calls[1].success(updated);
  assert.equal(h.eval('quizState'),captured);assert.equal(h.eval('quizState.saving'),true);assert.equal(h.calls[0].args[1].day,1);
});

function hsk2Data(){
  const course=require('../data/hsk2-60.json');
  return {...data(),courses:[{id:'hsk2-60',name:'HSK2',total:60,done:0}],courseId:'hsk2-60',totalDays:60,progress:[],curriculum:course.lessons};
}
test('HSK2 renders sixty questions, collects written characters and saves writing scores',()=>{
  const h=harness();h.setData(hsk2Data());h.eval('currentDay=58;renderQuiz();startQuiz()');
  assert.match(h.element('quizScope').textContent,/60 câu \(25 nghe, 25 đọc, 10 viết\)/);
  assert.equal((h.element('quizQuestions').innerHTML.match(/type="text"/g)||[]).length,5);
  assert.equal(h.element('quizTimer').textContent,'Còn lại 55:00');
  const questions=h.eval('quizState.questions');
  questions.forEach((q,i)=>{if(q.input==='hanzi')h.element('quizAnswer'+i).value=q.answer;else h.selected.set(i,q.answer)});
  h.eval('submitQuiz()');
  assert.equal(h.calls[0].args[1].score,100);
  assert.match(h.calls[0].args[1].details,/60\/60; nghe 25\/25; đọc 25\/25; viết 10\/10/);
  assert.match(h.element('quizResult').innerHTML,/Viết: 10\/10/);
  h.tick(3300000);assert.equal(h.calls.length,1,'submitted timer must not save twice');
});
test('HSK2 deadline survives delayed callbacks, submits unanswered items once, and supports save retry',()=>{
  const h=harness();h.setData(hsk2Data());h.eval('currentDay=60;renderQuiz();startQuiz()');
  h.tick(3299000);assert.equal(h.element('quizTimer').textContent,'Còn lại 00:01');assert.equal(h.calls.length,0);
  h.eval('renderQuiz()');h.tick(2000);
  assert.equal(h.calls.length,1);assert.equal(h.calls[0].method,'saveQuizResult');
  assert.match(h.calls[0].args[1].details,/0\/60; nghe 0\/25; đọc 0\/25; viết 0\/10/);
  assert.match(h.element('quizResult').innerHTML,/Hết thời gian/);
  assert.match(h.element('quizResult').innerHTML,/Chưa trả lời/);
  h.calls[0].failure(new Error('offline'));h.eval('submitQuiz()');
  assert.equal(h.calls.length,2);assert.equal(h.calls[1].args[1].score,0);
  h.tick(5000);assert.equal(h.calls.length,2);
});
test('HSK2 reporting recognizes a completed sixty-question mock',()=>{
  const h=harness(),d=hsk2Data();d.quizzes=[{day:58,score:90,total:100,details:'Đúng 54/60; nghe 24/25; đọc 22/25; viết 8/10; nguồn mock câu'}];
  h.setData(d);h.eval('renderReport()');
  assert.match(h.element('courseReadiness').innerHTML,/Đề mô phỏng gần nhất: 90\/100/);
});
test('a mock loaded outside the quiz view waits for an explicit start and refreshing does not restart it',()=>{
  const h=harness();h.setData(hsk2Data());h.eval('currentDay=58;renderAll()');
  assert.equal(h.element('quizSubmit').disabled,true);
  h.tick(3600000);assert.equal(h.calls.length,0);assert.ok(!h.eval('quizState.deadline'));
  h.eval('startQuiz()');h.tick(60000);h.eval('renderAll();startQuiz()');
  assert.equal(h.element('quizTimer').textContent,'Còn lại 54:00');
  h.eval('openLesson(1)');h.tick(3600000);assert.equal(h.calls.length,0,'changing lessons cancels the previous attempt');
});

test('HSK3 guided writing uses text inputs and the 78-minute label and deadline',()=>{
  const h=harness(),d=data();d.courseId='hsk3-90';d.courses=[{id:d.courseId,name:'HSK3'}];
  d.curriculum=[{day:88,title:'Đề luyện',content:{kind:'mock',quiz:[{kind:'reading',prompt:'Chọn nghĩa',options:['a','b'],answer:0,explanation:'a'}],exercises:[{prompt:'Viết câu theo gợi ý: Tôi học tiếng Trung mỗi ngày.',answer:'我每天学习汉语。',alternatives:['每天我学习汉语。'],pinyin:'Wǒ měitiān xuéxí Hànyǔ.',explanation:'Thời gian đứng trước động từ.'},{prompt:'điền đúng một chữ Hán: 我___学习 (đang).',answer:'在',pinyin:'zài',explanation:'在 chỉ tiếp diễn.'}]}}];
  h.setData(d);h.eval('currentDay=88;renderQuiz()');
  assert.equal(h.element('quizStart').textContent,'Bắt đầu đề · 78 phút');
  assert.equal(h.element('quizTimer').textContent,'Chưa bắt đầu · 78 phút');
  assert.match(h.element('quizQuestions').innerHTML,/Nhập câu tiếng Trung/);
  assert.match(h.element('quizQuestions').innerHTML,/đáp án mẫu/);
  assert.equal((h.element('quizQuestions').innerHTML.match(/type="text"/g)||[]).length,2);
  h.eval('startQuiz()');assert.equal(h.element('quizTimer').textContent,'Còn lại 78:00');
  h.selected.set(0,0);h.element('quizAnswer1').value='每天我学习汉语。';h.element('quizAnswer2').value='在';h.eval('submitQuiz()');
  assert.equal(h.calls[0].args[1].score,100);assert.match(h.calls[0].args[1].details,/viết 2\/2/);
  assert.match(h.element('quizResult').innerHTML,/每天我学习汉语/);
  const expired=harness();expired.setData(d);expired.eval('currentDay=88;renderQuiz();startQuiz()');
  expired.tick(4679000);assert.equal(expired.calls.length,0);assert.equal(expired.element('quizTimer').textContent,'Còn lại 00:01');
  expired.tick(2000);assert.equal(expired.calls.length,1);assert.match(expired.element('quizResult').innerHTML,/Hết thời gian/);
});

test('HSK4 submits open writing separately from automatic marks and recognizes its saved mock',()=>{
  const h=harness(),d=data();d.courseId='hsk4-120';d.courses=[{id:d.courseId,name:'HSK4'}];
  d.curriculum=[{day:114,title:'Đề HSK4',vocab:[],content:{kind:'mock',quiz:[{kind:'reading',prompt:'原因是什么？',options:['堵车','生病'],answer:0,explanation:'交通原因。'}],exercises:[{prompt:'Sắp xếp từ thành câu: 我 / 已经 / 完成 / 作业 / 了',answer:'我已经完成作业了。',pinyin:'',explanation:'已经 đứng trước động từ.'},{prompt:'Tự đánh giá đoạn văn: kể một trải nghiệm.',answer:'这是一个写作示例。',pinyin:'',explanation:'Kiểm tra nội dung, ngữ pháp và mạch kể.'}]}}];
  h.setData(d);h.eval('currentDay=114;renderQuiz()');
  assert.equal(h.element('quizStart').textContent,'Bắt đầu đề · 80 phút');
  assert.match(h.element('quizScope').textContent,/3 câu \(0 nghe, 1 đọc, 2 viết\)/);
  assert.match(h.element('quizQuestions').innerHTML,/<textarea[^>]*id="quizAnswer2"/);
  assert.doesNotMatch(h.element('quizQuestions').innerHTML,/这是一个写作示例/);
  h.eval('startQuiz()');h.selected.set(0,0);h.element('quizAnswer1').value='我已经完成作业了。';
  h.element('quizAnswer2').value='我昨天帮助了一个同学。<img onerror=bad>';
  h.eval('submitQuiz()');
  assert.equal(h.calls.length,1);assert.equal(h.calls[0].args[1].score,100);
  assert.match(h.calls[0].args[1].details,/2\/2;.*viết 1\/1; tự đánh giá đoạn 1\/1; số câu 3/);
  assert.match(h.element('quizResult').innerHTML,/Câu 3: Tự đánh giá theo tiêu chí/);
  assert.match(h.element('quizResult').innerHTML,/&lt;img onerror=bad&gt;/);
  assert.doesNotMatch(h.element('quizResult').innerHTML,/<img/);
  h.calls[0].success({});d.quizzes=[{day:114,score:100,total:100,details:h.calls[0].args[1].details}];h.setData(d);h.eval('renderReport()');
  assert.match(h.element('courseReadiness').innerHTML,/Đề mô phỏng gần nhất: 100\/100/);
  h.eval('openLesson(114);movePractice(1)');h.element('practiceAnswer').value='这是一个写作示例。';h.eval('checkPractice()');
  assert.match(h.element('practiceFeedback').textContent,/cần tự đối chiếu/);
  assert.doesNotMatch(h.element('practiceFeedback').textContent,/Chính xác/);
});
test('Travel lessons, flashcards and listening questions have playable MP3 sources',()=>{
  const h=harness(),{course,lessons}=require('../scripts/export-travel.cjs').build();
  h.setData({...data(),courseId:course.id,courses:[course],curriculum:lessons});
  h.eval('currentDay=60;renderQuiz()');
  assert.match(h.element('quizQuestions').innerHTML,/assets\/audio\/travel\/[a-f0-9]{8}\.mp3/);
  for(const {vocab,content} of lessons){
    const words=vocab.map(v=>v[0]);
    for(const line of [...words,words.join('，')+'。',...content.dialogue.map(d=>d.zh),
      ...content.grammar.map(g=>g.example),...content.quiz.filter(q=>q.audio).map(q=>q.audio)]){
      const clip=h.context.quizClip(line);
      assert.ok(fs.statSync(path.join(root,'assets/audio/travel',clip)).size>1024,line);
    }
  }
});
test('HSK6 listening prompts resolve to real clips without showing the transcript',()=>{
  const h=harness(),course=require('../data/hsk6-180.json');
  h.setData({...data(),courseId:course.course.id,courses:[course.course],curriculum:course.lessons});
  h.eval('currentDay=1;renderQuiz()');
  const markup=h.element('quizQuestions').innerHTML;
  assert.match(markup,/Nghe câu 1/);
  assert.ok(!markup.includes(course.lessons[0].content.quiz[0].audio));
  const seen=new Map();
  for(const lesson of course.lessons)for(const q of lesson.content.quiz.filter(q=>q.kind==='listening')){
    const filename=h.context.quizClip(q.audio);
    assert.match(filename,/^[a-f0-9]{8}\.mp3$/);
    if(seen.has(filename))assert.equal(seen.get(filename),q.audio);
    seen.set(filename,q.audio);
    assert.ok(fs.statSync(path.join(root,'assets/audio/hsk6',filename)).size>1024);
  }
});
