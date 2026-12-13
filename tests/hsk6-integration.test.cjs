'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const L=require('../assets/learning.js');
const {lessons,course}=require('../data/hsk6-180.json');
const {buildFiles,files}=require('../scripts/export-hsk6.cjs');

test('HSK6 answer positions vary after the actual UI rotation and preserve the authored answer',()=>{
  for(const l of lessons){
    const q=L.buildQuiz({courseId:course.id,curriculum:lessons,day:l.day,source:'lesson'}).questions.filter(q=>!q.ungraded);
    assert.equal(q.length,l.content.quiz.length);
    q.forEach((item,i)=>assert.equal(item.options[item.answer],l.content.quiz[i].options[l.content.quiz[i].answer]));
    assert.ok(new Set(q.map(item=>item.answer)).size>=2,'day '+l.day);
    if(l.content.kind==='mock'){
      for(let pos=0;pos<3;pos++)assert.ok(q.filter(x=>x.answer===pos).length>=13);
    }
  }
});
test('HSK6 final reviews retrieve 450 distinct senses from all 24 weeks',()=>{
  const pool=new Set(lessons.slice(168).filter(l=>l.content.kind==='review').flatMap(l=>l.content.quiz.filter(q=>q.explanation.includes(' [')).map(q=>q.explanation.split(']:')[0])));
  assert.equal(pool.size,450);
  for(let week=1;week<=24;week++)assert.ok(lessons.filter(l=>l.week===week).flatMap(l=>l.vocab).some(([zh,py])=>pool.has(zh+' ['+py)));
});
test('HSK6 Google Sheets rows fit the observed paste limit and survive the live schema',()=>{
  const vm=require('node:vm'),fs=require('node:fs');
  const context=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})}});
  vm.runInContext(fs.readFileSync(require.resolve('../apps-script/Code.gs'),'utf8'),context);
  const output=buildFiles(),[header,...rows]=output.get(files.curriculum).split('\r\n').map(line=>line.split('\t'));
  assert.equal(rows.length,180);
  for(const row of rows){assert.equal(row.length,8);assert.ok(row[7].length<28000); }
  const result=context.getCurriculumFor_(course.id,rows.map(row=>Object.fromEntries(header.map((k,i)=>[k,row[i]]))));
  for(const l of lessons){
    const actual=JSON.parse(JSON.stringify(result[l.day-1]));
    assert.deepEqual(actual.vocab,l.vocab);
    assert.deepEqual(actual.content,l.content);
  }
});
