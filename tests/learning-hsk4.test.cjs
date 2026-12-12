const assert=require('node:assert/strict');
const test=require('node:test');
const L=require('../assets/learning.js');

const paragraph={prompt:'Tự đánh giá đoạn văn: viết khoảng 80 chữ về một lần giúp bạn.',answer:'上周我帮助一位同学准备考试。',explanation:'Đối chiếu nội dung, độ dài, mạch kể và ngữ pháp với bài mẫu.'};
const sentence={prompt:'Sắp xếp từ thành câu: 已经 / 我 / 完成 / 作业 / 了',answer:'我已经完成作业了。',alternatives:['作业我已经完成了。'],explanation:'已经 đứng trước động từ.'};
const curriculum=[{day:114,content:{kind:'mock',minutes:80,quiz:[{kind:'reading',prompt:'他为什么迟到？因为堵车。',options:['堵车','生病'],answer:0}],exercises:[sentence,paragraph]}}];

test('HSK4 mock keeps reordered sentences and open writing with an 80-minute timer',()=>{
  for(const source of ['mock','lesson']){
    const built=L.buildQuiz({curriculum,courseId:'hsk4-120',day:114,mockDay:114,source});
    assert.equal(built.timeLimitSeconds,4800);
    assert.equal(built.questions.length,3);
    assert.equal(built.questions[1].input,'sentence');
    assert.equal(built.questions[2].input,'paragraph');
    assert.equal(built.questions[2].ungraded,true);
    const result=L.gradeQuiz(built.questions,[built.questions[0].answer,'作业我已经完成了。','昨天我和朋友一起复习汉语。']);
    assert.equal(result.complete,true);
    assert.equal(result.total,2);
    assert.equal(result.score,100);
    assert.equal(result.questionCount,3);
    assert.equal(result.selfReview.total,1);
    assert.equal(result.selfReview.answered,1);
    assert.deepEqual(result.sections.writing,{correct:1,total:1});
    assert.equal(result.results[2],null);
  }
});

test('open paragraphs never earn an automatic point and require meaningful Chinese input',()=>{
  const q={kind:'writing',input:'paragraph',ungraded:true,...paragraph};
  for(const value of ['', 'English only', '我'.repeat(2001)])assert.equal(L.gradeQuiz([q],[value]).complete,false);
  const result=L.gradeQuiz([q],[paragraph.answer]);
  assert.equal(result.correct,0);
  assert.equal(result.total,0);
  assert.equal(result.score,0);
  assert.equal(result.complete,true);
  assert.equal(L.acceptsAnswer(paragraph.answer,paragraph),false);
  assert.equal(L.acceptsAnswer('我已经完成作业了。',sentence),true);
});
