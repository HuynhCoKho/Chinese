'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..');
const exporter=require('../scripts/export-hsk5.cjs');

test('HSK5 export provides course, 150 safe eight-column rows, JSON and a guide covering all days',()=>{
  const data=JSON.parse(fs.readFileSync(path.join(root,'data/hsk5-150.json'),'utf8'));
  const files=exporter.buildFiles(data);
  assert.equal(files.size,5);
  const course=files.get(exporter.files.course).split('\r\n');
  assert.equal(course.length,1);
  assert.deepEqual(course[0].split('\t'),[data.course.id,data.course.name,data.course.description,'yes']);
  const rows=files.get(exporter.files.lessonRows).split('\r\n').map(row=>row.split('\t'));
  assert.equal(rows.length,150);
  assert.ok(rows.every(row=>row.length===8));
  assert.deepEqual(rows.map(row=>Number(row[1])),Array.from({length:150},(_,i)=>i+1));
  assert.deepEqual(JSON.parse(files.get(exporter.files.json)),data);
  assert.deepEqual(files.get(exporter.files.curriculum).split('\r\n')[0].split('\t'),exporter.headers);
  const guide=files.get(exporter.files.guide);
  for(const lesson of data.lessons)assert.ok(guide.includes('Ngày '+lesson.day+': '+lesson.title+'.'));
  assert.match(guide,/1600/u);assert.match(guide,/3600/u);assert.match(guide,/35 câu nghe/u);assert.match(guide,/35 câu đọc/u);assert.match(guide,/2 bài viết/u);assert.match(guide,/105 phút/u);
  assert.match(guide,/chưa tái hiện.*điền từ.*điền câu/u);
  assert.doesNotMatch([...files.values()].join('\n'),/docs\.google\.com\/spreadsheets|SHEET_ID|SESSION_SECRET/u);
});

test('HSK5 export rejects formulas, delimiters, malformed days and oversized cells',()=>{
  for(const value of ['=SUM(1,1)','+1+1','@SUM(1,1)','-1+1','  =1','\t=1','a\nb','a\rb','a\tb'])assert.throws(()=>exporter.cell(value));
  assert.equal(exporter.cell('hsk5-150'),'hsk5-150');
  const data=JSON.parse(fs.readFileSync(path.join(root,'data/hsk5-150.json'),'utf8'));
  const short=structuredClone(data);short.lessons.pop();assert.throws(()=>exporter.buildFiles(short),/exactly 150 lessons/u);
  const duplicate=structuredClone(data);duplicate.lessons[1].day=1;assert.throws(()=>exporter.buildFiles(duplicate),/ordered/u);
  const large=structuredClone(data);large.lessons[0].content={payload:'x'.repeat(48000)};assert.throws(()=>exporter.buildFiles(large),/48,000/u);
  const bad=structuredClone(data);bad.lessons[0].practice.prompt='choose A|B';assert.throws(()=>exporter.buildFiles(bad),/practice/u);
});

test('HSK5 export writes five exact outputs and never overwrites a prior reviewed bundle',t=>{
  const destination=fs.mkdtempSync(path.join(os.tmpdir(),'hsk5-export-'));
  t.after(()=>fs.rmSync(destination,{recursive:true,force:true}));
  const invoke=()=>spawnSync(process.execPath,[path.join(root,'scripts/export-hsk5.cjs'),destination],{cwd:root,encoding:'utf8'});
  const run=invoke();assert.equal(run.status,0,run.stderr||run.stdout);
  const expected=exporter.buildFiles(JSON.parse(fs.readFileSync(path.join(root,'data/hsk5-150.json'),'utf8')));
  assert.equal(fs.readdirSync(destination).length,5);
  for(const [name,content]of expected)assert.equal(fs.readFileSync(path.join(destination,name),'utf8'),content,name);
  const data=JSON.parse(fs.readFileSync(path.join(root,'data/hsk5-150.json'),'utf8'));
  const rows=fs.readFileSync(path.join(destination,exporter.files.lessonRows),'utf8').split('\r\n').map(row=>row.split('\t'));
  const gas=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:()=> 'test-only-sheet'})}});
  vm.runInContext(fs.readFileSync(path.join(root,'apps-script/Code.gs'),'utf8'),gas);
  const plain=value=>JSON.parse(JSON.stringify(value));
  for(const [i,row]of rows.entries()){
    assert.equal(row.length,8);assert.ok(row[7].length<=48000);
    assert.deepEqual(plain(gas.parseVocab_(row[5])),data.lessons[i].vocab,'vocab day '+(i+1));
    assert.deepEqual(plain(gas.parsePractice_(row[6])),{prompt:data.lessons[i].practice.prompt,answer:data.lessons[i].practice.answer,pinyin:data.lessons[i].practice.pinyin},'practice day '+(i+1));
    const parsed=gas.parseLessonContent_(row[7]);
    assert.ok(parsed,'backend rejected exported content day '+(i+1));
    assert.deepEqual(plain(parsed),data.lessons[i].content,'content day '+(i+1));
  }
  const second=invoke();assert.notEqual(second.status,0);assert.match(second.stderr,/Refusing to overwrite/u);
  for(const [name,content]of expected)assert.equal(fs.readFileSync(path.join(destination,name),'utf8'),content,name);
});
