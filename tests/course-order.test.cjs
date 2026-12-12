const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');
const L=require('../assets/learning.js');

test('courses follow foundation then numeric HSK levels, retaining stable ties and source data',()=>{
  const courses=[
    {id:'extra-z',name:'Giao tiếp'},
    {id:'hsk10-90',name:'HSK10'},
    {id:'hsk2-60',name:'HSK2 trong 60 ngày'},
    {id:'nen-tang-30',name:'Nền tảng 30 ngày'},
    {id:'hsk1-30',name:'HSK1'},
    {id:'custom-three',name:'HSK 3 – 90 ngày'},
    {id:'hsk9-90',name:'HSK 9'},
    {id:'hsk2-extra',name:'HSK2 bổ trợ'},
    {id:'extra-a',name:'Văn hóa'}
  ];
  const original=courses.slice();
  assert.equal(typeof L.sortCourses,'function');
  assert.deepEqual(L.sortCourses(courses).map(c=>c.id),['nen-tang-30','hsk1-30','hsk2-60','hsk2-extra','custom-three','hsk9-90','hsk10-90','extra-z','extra-a']);
  assert.deepEqual(courses,original);
  assert.notEqual(L.sortCourses(courses),courses);
  assert.deepEqual(L.sortCourses(),[]);
  assert.deepEqual(L.sortCourses([{id:'intro',name:'Nền tảng'}])[0],{id:'intro',name:'Nền tảng'});
});

test('header and course cards render the same learning order while preserving selected HSK2',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  const functions=html.match(/function renderCourseSelect\(\)\{[\s\S]*?(?=function switchCourse\()/)[0];
  const elements={courseSelect:{},courseGrid:{}};
  const courses=[{id:'hsk2-60',name:'HSK2'},{id:'hsk1-30',name:'HSK1'},{id:'nen-tang-30',name:'Nền tảng'},{id:'hsk3-90',name:'HSK3'}];
  const context={Learning:L,DATA:{courses,courseId:'hsk2-60'},$:id=>elements[id],esc:value=>String(value),enc:encodeURIComponent};
  vm.runInNewContext(functions+';renderCourseSelect();renderCourseGrid();',context);
  assert.deepEqual([...elements.courseSelect.innerHTML.matchAll(/value="([^"]+)"/g)].map(m=>m[1]),['nen-tang-30','hsk1-30','hsk2-60','hsk3-90']);
  assert.match(elements.courseSelect.innerHTML,/<option value="hsk2-60" selected>/);
  assert.deepEqual([...elements.courseGrid.innerHTML.matchAll(/<h4>([^<]+)<\/h4>/g)].map(m=>m[1]),['Nền tảng','HSK1','HSK2','HSK3']);
  assert.equal(context.DATA.courseId,'hsk2-60');
  assert.deepEqual(context.DATA.courses,courses);
});
