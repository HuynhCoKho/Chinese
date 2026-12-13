'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const L=require('../assets/learning.js');

function lesson(){return {day:180,content:{kind:'mock',minutes:120,quiz:['listening','reading'].flatMap(kind=>Array.from({length:40},(_,i)=>({kind,prompt:kind+' '+i,...(kind==='listening'?{audio:'研究人员提醒，观察到的联系不足以证明因果关系。'}:{}),options:['需要进一步研究','已经证明因果'],answer:0,explanation:'区分相关与因果。'}))),exercises:[150,300].map(n=>({prompt:'Tự đánh giá đoạn văn: Viết '+n+' chữ Hán.',answer:'',pinyin:'',explanation:'Tự đánh giá nội dung, lập luận, liên kết và diễn đạt.'}))}}}

test('HSK6 starts a 120-minute 82-item mock and separates two essays from 80 automatic marks',()=>{
  for(const source of ['mock','lesson']){
    const built=L.buildQuiz({curriculum:[lesson()],courseId:'hsk6-180',day:180,mockDay:180,source});
    assert.equal(built.timeLimitSeconds,7200);
    assert.equal(built.questions.length,82);
    assert.equal(built.questions.filter(q=>q.kind==='listening').length,40);
    assert.equal(built.questions.filter(q=>q.kind==='reading').length,40);
    assert.equal(built.questions.filter(q=>q.ungraded).length,2);
    const result=L.gradeQuiz(built.questions,built.questions.map(q=>q.ungraded?'我根据证据提出自己的看法。':q.answer));
    assert.equal(result.total,80);assert.equal(result.correct,80);assert.equal(result.score,100);assert.equal(result.complete,true);
    assert.deepEqual(result.selfReview,{answered:2,total:2});
  }
});
test('HSK6 cumulative practice remains untimed and excludes mock essays',()=>{
  const built=L.buildQuiz({curriculum:[lesson()],courseId:'hsk6-180',day:180,source:'cumulative'});
  assert.equal(built.timeLimitSeconds,undefined);assert.equal(built.questions.length,20);assert.equal(built.questions.some(q=>q.ungraded),false);
});
