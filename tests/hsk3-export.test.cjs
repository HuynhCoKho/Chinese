'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..');
const exporter=require('../scripts/export-hsk3.cjs');

function fixture(){
  return {course:{id:'hsk3-90',name:'HSK3',description:'Học tiếp sau HSK2 trong 90 ngày.'},lessons:Array.from({length:90},(_,i)=>({
    day:i+1,week:Math.ceil((i+1)/7),title:'Chủ đề '+(i+1),objective:'Giao tiếp theo tình huống.',
    vocab:[['安排','ānpái','sắp xếp; bố trí']],practice:{prompt:'Viết: sắp xếp',answer:'安排',pinyin:'ānpái'},
    content:{kind:'lesson',minutes:75,grammar:[],dialogue:[],exercises:[],quiz:[],reviewDays:[],tasks:['Nghe và nhắc lại.']}
  }))};
}

test('HSK3 export produces one four-column course and 90 eight-column rows with all 13 weeks in its guide',()=>{
  const data=fixture(),files=exporter.buildFiles(data);
  assert.equal(files.size,5);
  const course=files.get('Courses-HSK3-row.tsv').split('\r\n');
  assert.equal(course.length,1);assert.equal(course[0].split('\t').length,4);
  const rows=files.get('Curriculum-HSK3-rows.tsv').split('\r\n').map(row=>row.split('\t'));
  assert.equal(rows.length,90);assert.ok(rows.every(row=>row.length===8));
  assert.deepEqual(rows.map(row=>Number(row[1])),Array.from({length:90},(_,i)=>i+1));
  assert.deepEqual(JSON.parse(files.get('HSK3-90-ngay.json')),data);
  const table=files.get('Curriculum-HSK3.tsv').split('\r\n');
  assert.equal(table.length,91);assert.deepEqual(table[0].split('\t'),exporter.headers);
  const guide=files.get('Lo-trinh-HSK3-90-ngay.md');
  for(let week=1;week<=13;week++)assert.match(guide,new RegExp('### Tuần '+week+' ·'));
  assert.match(guide,/Ngày 90: Chủ đề 90/u);assert.match(guide,/30 câu nghe, 30 câu đọc và 10 câu viết/u);
  assert.match(guide,/78 phút/u);assert.match(guide,/12\/12\/2026/u);
  assert.doesNotMatch([...files.values()].join('\n'),/docs\.google\.com\/spreadsheets|SHEET_ID|SESSION_SECRET/u);
});

test('HSK3 export rejects formula cells, hidden formula prefixes, TSV delimiters and malformed sequence',()=>{
  for(const value of ['=SUM(1,1)','+1+1','@SUM(1,1)','-1+1','  =1','\t=1','a\nb','a\rb','a\tb'])assert.throws(()=>exporter.cell(value));
  assert.equal(exporter.cell('hsk3-90'),'hsk3-90');
  const short=fixture();short.lessons.pop();assert.throws(()=>exporter.buildFiles(short),/exactly 90 lessons/u);
  const duplicate=fixture();duplicate.lessons[1].day=1;assert.throws(()=>exporter.buildFiles(duplicate),/ordered/u);
  const large=fixture();large.lessons[0].content={payload:'x'.repeat(48000)};assert.throws(()=>exporter.buildFiles(large),/48,000/u);
  const delimiter=fixture();delimiter.lessons[0].practice.prompt='Hãy chọn A|B';assert.throws(()=>exporter.buildFiles(delimiter),/practice/u);
});

test('actual HSK3 CLI export saves five exact files and all vocabulary/content round-trip through Apps Script',t=>{
  const data=JSON.parse(fs.readFileSync(path.join(root,'data/hsk3-90.json'),'utf8'));
  const destination=fs.mkdtempSync(path.join(os.tmpdir(),'hsk3-export-'));
  t.after(()=>fs.rmSync(destination,{recursive:true,force:true}));
  const result=spawnSync(process.execPath,[path.join(root,'scripts/export-hsk3.cjs'),destination],{cwd:root,encoding:'utf8'});
  assert.equal(result.status,0,result.stderr||result.stdout);
  const expected=exporter.buildFiles(data);
  assert.equal(fs.readdirSync(destination).length,5);
  for(const [name,content]of expected)assert.equal(fs.readFileSync(path.join(destination,name),'utf8'),content,name);
  const rows=fs.readFileSync(path.join(destination,'Curriculum-HSK3-rows.tsv'),'utf8').split('\r\n').map(row=>row.split('\t'));
  const gas=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:()=> 'test-only-sheet'})}});
  vm.runInContext(fs.readFileSync(path.join(root,'apps-script/Code.gs'),'utf8'),gas);
  const plain=value=>JSON.parse(JSON.stringify(value));
  assert.equal(rows.length,90);
  for(const [i,row]of rows.entries()){
    assert.equal(row.length,8);assert.ok(row[7].length<=48000);
    assert.deepEqual(plain(gas.parseVocab_(row[5])),data.lessons[i].vocab,'vocab day '+(i+1));
    assert.deepEqual(plain(gas.parseLessonContent_(row[7])),data.lessons[i].content,'content day '+(i+1));
  }
});
