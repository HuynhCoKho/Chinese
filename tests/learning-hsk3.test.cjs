const assert=require('node:assert/strict');
const test=require('node:test');
const L=require('../assets/learning.js');

function mock(){return [{day:88,content:{kind:'mock',quiz:[{kind:'listening',prompt:'Nghe và chọn.',audio:'他正在准备考试。',options:['Anh ấy chuẩn bị thi.','Anh ấy đi du lịch.'],answer:0,explanation:'准备考试 là chuẩn bị thi.'}],exercises:[{prompt:'Viết câu theo gợi ý: dùng 每天, diễn đạt Tôi học tiếng Trung mỗi ngày.',answer:'我每天学习汉语。',alternatives:['每天我学习汉语。'],pinyin:'Wǒ měitiān xuéxí Hànyǔ.',explanation:'Thời gian đứng trước động từ.'},{prompt:'điền đúng một chữ Hán: 我___学习。 Nghĩa: Tôi đang học.',answer:'在',alternatives:['再','才'],pinyin:'Wǒ zài xuéxí.',explanation:'在 diễn tả hành động đang diễn ra.'}]}}]}

test('HSK3 mocks have 78 minutes and grade guided sentences plus single-character completion',()=>{
  for(const source of ['mock','lesson']){
    const quiz=L.buildQuiz({curriculum:mock(),courseId:'hsk3-90',day:88,mockDay:88,source});
    assert.equal(quiz.timeLimitSeconds,4680);
    assert.equal(quiz.questions.length,3);
    assert.equal(quiz.questions[1].input,'sentence');
    const result=L.gradeQuiz(quiz.questions,[quiz.questions[0].answer,' 每天我学习汉语！ ','在']);
    assert.equal(result.complete,true);
    assert.equal(result.correct,3);
    assert.deepEqual(result.sections.writing,{correct:2,total:2});
    assert.equal(L.gradeQuiz([quiz.questions[1]],['我学习每天汉语']).correct,0);
    assert.equal(L.gradeQuiz([quiz.questions[1]],['abc']).complete,false);
    assert.equal(L.gradeQuiz([quiz.questions[1]],['']).complete,false);
    assert.equal(L.gradeQuiz([quiz.questions[1]],['我'.repeat(501)]).complete,false);
    assert.equal(L.gradeQuiz([quiz.questions[2]],['再']).correct,0);
  }
  const cumulative=L.buildQuiz({curriculum:mock(),courseId:'hsk3-90',day:88,source:'cumulative'});
  assert.equal(cumulative.timeLimitSeconds,undefined);
});

test('sentence practice preserves legitimate variants and character distractors remain rejected',()=>{
  const exercises=L.exercisesFor(mock()[0]);
  assert.equal(L.acceptsAnswer('每天我学习汉语。',exercises[0]),true);
  assert.equal(L.acceptsAnswer('我学习每天汉语。',exercises[0]),false);
  assert.equal(L.acceptsAnswer('再',exercises[1]),false);
});

test('both authored HSK3 mocks retain all seventy items through frontend construction and grading',()=>{
  const {course,lessons}=require('../data/hsk3-90.json');
  for(const day of [86,90])for(const source of ['mock','lesson']){
    const built=L.buildQuiz({curriculum:lessons,courseId:course.id,day,mockDay:day,source});
    assert.equal(built.questions.length,70);
    assert.equal(built.timeLimitSeconds,78*60);
    assert.equal(built.questions.filter(q=>q.input==='hanzi').length,5);
    assert.equal(built.questions.filter(q=>q.input==='sentence').length,5);
    const grade=L.gradeQuiz(built.questions,built.questions.map(q=>q.answer));
    assert.equal(grade.score,100);
    assert.equal(grade.complete,true);
    assert.deepEqual(grade.sections,{listening:{correct:30,total:30},reading:{correct:30,total:30},writing:{correct:10,total:10}});
  }
});
