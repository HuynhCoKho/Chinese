'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const Learning = require('../assets/learning.js');

test('Travel survives Sheets serialization, Apps Script parsing, practice and grading', () => {
  const { build, tables } = require('../scripts/export-travel.cjs');
  const data = build();
  const [course, rows] = tables(data);
  assert.equal(course.split('\t').join('/'), ['du-lich-60','Du lịch',data.course.description,'yes'].join('/'));
  const gas = vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})}});
  vm.runInContext(fs.readFileSync(require.resolve('../apps-script/Code.gs'),'utf8'), gas);
  const headers = ['courseId','day','week','title','objective','vocab','practice','content'];
  const records = rows.split(/\r?\n/).map(line => {
    const cells = line.split('\t');
    assert.equal(cells.length, 8);
    return Object.fromEntries(headers.map((k,i)=>[k,cells[i]]));
  });
  const lessons = JSON.parse(JSON.stringify(gas.getCurriculumFor_('du-lich-60', records)));
  assert.equal(lessons.length,60);
  assert.deepEqual(lessons,data.lessons);
  assert.equal(new Set(lessons.map(l=>l.title)).size,60);
  lessons.forEach(({day,content:c,vocab},i)=>{
    assert.equal(day,i+1);
    assert.equal(c.kind,day%6?'lesson':'review');
    assert.equal(c.dialogue.length,4);
    assert.equal(new Set(vocab.map(v=>v[0])).size,5);
    for(const [zh,py,vi] of vocab){
      assert.ok(py && vi && c.dialogue.some(line=>line.zh.includes(zh)), day+' '+zh);
      if(day%6===0) assert.ok(lessons.slice(i-5,i).some(l=>l.vocab.some(w=>w[0]===zh)),day+' '+zh);
    }
    assert.ok(c.reviewDays.every(d=>d>0 && d<day));
    const exercises=Learning.exercisesFor(lessons[i]);
    assert.equal(exercises.length,3);
    assert.ok(exercises.every(e=>Learning.acceptsAnswer(e.answer,e)));
    const {questions}=Learning.buildQuiz({curriculum:lessons,day,courseId:data.course.id});
    assert.equal(questions.length,day===60?16:day%6?6:10);
    assert.ok(questions.filter(q=>q.kind==='listening' && q.audio).length>=3);
    for(const q of questions) assert.equal(new Set(q.options).size,3);
    assert.equal(Learning.gradeQuiz(questions,questions.map(q=>q.answer)).correct, questions.length);
  });
});
