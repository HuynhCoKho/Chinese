'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..');
const exporter=require('../scripts/export-hsk4.cjs');

function fixture(){
  return {course:{id:'hsk4-120',name:'HSK4',description:'Học tiếp sau HSK3 trong 120 ngày.'},lessons:Array.from({length:120},(_,i)=>({
    day:i+1,week:Math.ceil((i+1)/7),title:'Chủ đề '+(i+1),objective:'Trình bày quan điểm và xử lý tình huống.',
    vocab:[['按照','ànzhào','theo; căn cứ theo']],practice:{prompt:'Viết: theo kế hoạch',answer:'按照计划',pinyin:'ànzhào jìhuà'},
    content:{kind:'lesson',minutes:90,grammar:[],dialogue:[],exercises:[],quiz:[],reviewDays:[],tasks:['Nghe và nhắc lại.']}
  }))};
}

test('HSK4 export provides one course, 120 eight-column rows and a guide generated from every day',()=>{
  const data=fixture(),files=exporter.buildFiles(data);
  assert.equal(files.size,5);
  const course=files.get(exporter.files.course).split('\r\n');
  assert.equal(course.length,1);assert.deepEqual(course[0].split('\t'),['hsk4-120','HSK4',data.course.description,'yes']);
  const rows=files.get(exporter.files.lessonRows).split('\r\n').map(row=>row.split('\t'));
  assert.equal(rows.length,120);assert.ok(rows.every(row=>row.length===8));
  assert.deepEqual(rows.map(row=>Number(row[1])),Array.from({length:120},(_,i)=>i+1));
  assert.deepEqual(JSON.parse(files.get(exporter.files.json)),data);
  const table=files.get(exporter.files.curriculum).split('\r\n');
  assert.equal(table.length,121);assert.deepEqual(table[0].split('\t'),exporter.headers);
  const guide=files.get(exporter.files.guide);
  for(const lesson of data.lessons)assert.ok(guide.includes('Ngày '+lesson.day+': '+lesson.title+'.'));
  for(const week of new Set(data.lessons.map(l=>l.week)))assert.ok(guide.includes('### Tuần '+week+' ·'));
  assert.match(guide,/32 câu nghe, 32 câu đọc và 6 câu viết/u);
  assert.match(guide,/80 phút/u);assert.match(guide,/69 câu/u);assert.match(guide,/không đưa vào mẫu số điểm tự động/u);
  assert.match(guide,/12\/12\/2026/u);
  assert.doesNotMatch([...files.values()].join('\n'),/docs\.google\.com\/spreadsheets|SHEET_ID|SESSION_SECRET/u);
});

test('HSK4 export refuses unsafe TSV cells, malformed days and oversized structured content',()=>{
  for(const value of ['=SUM(1,1)','+1+1','@SUM(1,1)','-1+1','  =1','\t=1','a\nb','a\rb','a\tb'])assert.throws(()=>exporter.cell(value));
  assert.equal(exporter.cell('hsk4-120'),'hsk4-120');
  const short=fixture();short.lessons.pop();assert.throws(()=>exporter.buildFiles(short),/exactly 120 lessons/u);
  const duplicate=fixture();duplicate.lessons[1].day=1;assert.throws(()=>exporter.buildFiles(duplicate),/ordered/u);
  const badWeek=fixture();badWeek.lessons[0].week=19;assert.throws(()=>exporter.buildFiles(badWeek),/weeks/u);
  const large=fixture();large.lessons[0].content={payload:'x'.repeat(48000)};assert.throws(()=>exporter.buildFiles(large),/48,000/u);
  const delimiter=fixture();delimiter.lessons[0].practice.prompt='Hãy chọn A|B';assert.throws(()=>exporter.buildFiles(delimiter),/practice/u);
  const fullwidth=fixture();fullwidth.lessons[0].vocab[0][2]='một｜hai';assert.throws(()=>exporter.buildFiles(fullwidth),/vocabulary/u);
  const formula=fixture();formula.lessons[0].title=' =HYPERLINK("bad")';assert.throws(()=>exporter.buildFiles(formula),/formula/u);
});

test('actual HSK4 CLI preserves all fields through the production Apps Script parsers and does not overwrite exports',t=>{
  const data=JSON.parse(fs.readFileSync(path.join(root,'data/hsk4-120.json'),'utf8'));
  const destination=fs.mkdtempSync(path.join(os.tmpdir(),'hsk4-export-'));
  t.after(()=>fs.rmSync(destination,{recursive:true,force:true}));
  const invoke=()=>spawnSync(process.execPath,[path.join(root,'scripts/export-hsk4.cjs'),destination],{cwd:root,encoding:'utf8'});
  const result=invoke();assert.equal(result.status,0,result.stderr||result.stdout);
  const expected=exporter.buildFiles(data);
  assert.equal(fs.readdirSync(destination).length,5);
  for(const [name,content]of expected)assert.equal(fs.readFileSync(path.join(destination,name),'utf8'),content,name);
  const rows=fs.readFileSync(path.join(destination,exporter.files.lessonRows),'utf8').split('\r\n').map(row=>row.split('\t'));
  const gas=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:()=> 'test-only-sheet'})}});
  vm.runInContext(fs.readFileSync(path.join(root,'apps-script/Code.gs'),'utf8'),gas);
  const plain=value=>JSON.parse(JSON.stringify(value));
  assert.equal(rows.length,120);
  for(const [i,row]of rows.entries()){
    assert.equal(row.length,8);assert.ok(row[7].length<=48000);
    assert.deepEqual(plain(gas.parseVocab_(row[5])),data.lessons[i].vocab,'vocab day '+(i+1));
    assert.deepEqual(plain(gas.parsePractice_(row[6])),{prompt:data.lessons[i].practice.prompt,answer:data.lessons[i].practice.answer,pinyin:data.lessons[i].practice.pinyin},'practice day '+(i+1));
    const parsed=gas.parseLessonContent_(row[7]);
    assert.ok(parsed,'backend rejected exported content day '+(i+1));
    assert.deepEqual(plain(parsed),data.lessons[i].content,'content day '+(i+1));
  }
  const second=invoke();assert.notEqual(second.status,0);assert.match(second.stderr,/Refusing to overwrite/u);
  for(const [name,content]of expected)assert.equal(fs.readFileSync(path.join(destination,name),'utf8'),content,'existing '+name);
});

test('HSK4 export preflights all target names before writing any file',t=>{
  const destination=fs.mkdtempSync(path.join(os.tmpdir(),'hsk4-export-existing-'));
  t.after(()=>fs.rmSync(destination,{recursive:true,force:true}));
  const protectedPath=path.join(destination,exporter.files.guide);
  fs.writeFileSync(protectedPath,'previous reviewed guide','utf8');
  assert.throws(()=>exporter.writeExports(destination),/Refusing to overwrite/u);
  assert.deepEqual(fs.readdirSync(destination),[exporter.files.guide]);
  assert.equal(fs.readFileSync(protectedPath,'utf8'),'previous reviewed guide');
});
