(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.ChineseLearning=api;
})(typeof window!=='undefined'?window:null,function(){
  'use strict';
  const list=value=>Array.isArray(value)?value:[];
  const text=value=>String(value==null?'':value).trim();
  function sortCourses(courses){
    const normalized=value=>text(value).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
    const rank=course=>{
      const id=normalized(course&&course.id),name=normalized(course&&course.name);
      if(/^nen[-\s]tang(?:[-\s]|$)/u.test(id)||/\bnen tang\b/u.test(name))return 0;
      const level=id.match(/^hsk[-\s]*([1-9]\d*)(?:\D|$)/u)||name.match(/\bhsk[-\s]*([1-9]\d*)(?:\D|$)/u);
      return level?Number(level[1]):Infinity;
    };
    return list(courses).map((course,index)=>({course,index,rank:rank(course)}))
      .sort((a,b)=>(a.rank-b.rank)||a.index-b.index).map(item=>item.course);
  }
  const writingFormat=exercise=>/Tự đánh giá đoạn văn:/iu.test(text(exercise&&exercise.prompt))?'paragraph':/chọn bộ phận chữ/u.test(text(exercise&&exercise.prompt))?'components':/điền đúng một chữ Hán/u.test(text(exercise&&exercise.prompt))?'hanzi':/Viết câu theo gợi ý|Sắp xếp từ thành câu:/iu.test(text(exercise&&exercise.prompt))?'sentence':'';
  function normalizeAnswer(value){return text(value).normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu,'').toLowerCase()}
  function acceptsAnswer(value,exercise){
    if(writingFormat(exercise)==='paragraph')return false;
    const answer=normalizeAnswer(value);
    return !!answer&&[exercise&&exercise.answer,...list(exercise&&exercise.alternatives)].some(x=>normalizeAnswer(x)===answer);
  }
  function exercisesFor(lesson){
    if(!lesson)return [];
    const authored=list(lesson.content&&lesson.content.exercises).filter(x=>x&&text(x.prompt)&&(text(x.answer)||writingFormat(x)==='paragraph'));
    // These writing formats store multiple-choice distractors in alternatives.
    if(authored.length)return authored.map(x=>['components','hanzi'].includes(writingFormat(x))?{...x,alternatives:[]}:x);
    if(lesson.practice&&text(lesson.practice.prompt))return [lesson.practice];
    return list(lesson.vocab).filter(v=>v&&text(v[0])&&text(v[2])).map(v=>({prompt:'Viết chữ Hán cho từ: “'+v[2]+'”.',answer:v[0],pinyin:v[1],explanation:v[0]+' nghĩa là '+v[2]+'.'}));
  }
  function scopedLessons(options){
    const curriculum=list(options.curriculum),day=Number(options.day);
    const current=curriculum.find(c=>Number(c.day)===day);
    const days=new Set([day]);
    list(options.progress).forEach(p=>{if(p.status==='completed')days.add(Number(p.day))});
    list(current&&current.content&&current.content.reviewDays).forEach(d=>{if(Number(d)<=day)days.add(Number(d))});
    return curriculum.filter(c=>days.has(Number(c.day)));
  }
  function wordsFor(options){
    let raw=[];
    if(options.source==='notebook')raw=list(options.vocabulary);
    else{
      const lessons=options.source==='lesson'?list(options.curriculum).filter(c=>Number(c.day)===Number(options.day)):scopedLessons(options);
      raw=lessons.flatMap(c=>list(c.vocab).map(v=>({word:v[0],pinyin:v[1],meaning:v[2]})));
    }
    const seen=new Set();
    return raw.filter(v=>{
      if(!v||!text(v.word)||!text(v.meaning))return false;
      const word=normalizeAnswer(v.word);
      const key=options.source==='notebook'?word:JSON.stringify([word,text(v.pinyin).normalize('NFC'),text(v.meaning).normalize('NFC')]);
      if(!word||seen.has(key))return false;
      seen.add(key);return true;
    }).map(v=>({word:text(v.word),pinyin:text(v.pinyin),meaning:text(v.meaning),example:text(v.example),exampleMeaning:text(v.exampleMeaning)}));
  }
  function cleanQuestion(q,index){
    if(!q||!text(q.prompt)||!Array.isArray(q.options)||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)return null;
    const right=text(q.options[q.answer]);
    const options=[...new Set(q.options.map(text).filter(Boolean))];
    if(options.length<2||!right)return null;
    const kind=q.kind==='listening'?'listening':'reading';
    if(kind==='listening'&&!text(q.audio))return null;
    const shift=index%options.length;
    const rotated=options.slice(shift).concat(options.slice(0,shift));
    return {kind,prompt:text(q.prompt),audio:kind==='listening'?text(q.audio):'',options:rotated,answer:rotated.indexOf(right),explanation:text(q.explanation)||'Đáp án đúng: '+right+'.'};
  }
  function vocabQuiz(words){
    const meanings=[...new Set(words.map(w=>w.meaning))];
    if(meanings.length<2)return [];
    return words.slice(0,20).map((w,i)=>{
      const alternatives=meanings.filter(m=>m!==w.meaning).slice(0,3);
      const options=alternatives.slice();options.splice(i%(alternatives.length+1),0,w.meaning);
      const listening=i%2===1;
      return {kind:listening?'listening':'reading',prompt:listening?'Nghe từ và chọn nghĩa đúng.':'“'+w.word+'” có nghĩa là gì?',audio:listening?w.word:'',options,answer:options.indexOf(w.meaning),explanation:w.word+(w.pinyin?' ('+w.pinyin+')':'')+' nghĩa là '+w.meaning+'.'};
    });
  }
  function cumulativeQuestions(lessons){
    const pools=lessons.map(c=>list(c.content&&c.content.quiz).map(cleanQuestion).filter(Boolean));
    const seen=new Set(),sections={listening:[],reading:[]};
    // Round-robin across lessons avoids a long early lesson consuming the whole test.
    while(pools.some(pool=>pool.length))pools.forEach(pool=>{
      const q=pool.shift();if(!q)return;
      const key=JSON.stringify([q.kind,q.prompt,q.audio,q.options[q.answer]]);
      if(seen.has(key))return;seen.add(key);sections[q.kind].push(q);
    });
    const selected=sections.listening.slice(0,10).concat(sections.reading.slice(0,10));
    const extra=sections.listening.slice(10).concat(sections.reading.slice(10));
    return selected.concat(extra.slice(0,20-selected.length));
  }
  function writingQuestion(exercise,index){
    const format=writingFormat(exercise);
    if(!format||!text(exercise.prompt))return null;
    if(format==='paragraph')return {kind:'writing',input:'paragraph',ungraded:true,prompt:text(exercise.prompt),answer:text(exercise.answer),options:[],explanation:text(exercise.explanation)};
    if(!text(exercise.answer))return null;
    if(format==='sentence')return {kind:'writing',input:'sentence',prompt:text(exercise.prompt),answer:text(exercise.answer),alternatives:list(exercise.alternatives).map(text).filter(Boolean),options:[],explanation:text(exercise.explanation)};
    if(format==='hanzi'){
      if(!/^\p{Script=Han}$/u.test(text(exercise.answer)))return null;
      return {kind:'writing',input:'hanzi',prompt:text(exercise.prompt),answer:text(exercise.answer),options:[],explanation:text(exercise.explanation)};
    }
    const options=[...new Set(list(exercise.alternatives).map(text).filter(Boolean))];
    if(!options.includes(text(exercise.answer)))options.push(text(exercise.answer));
    const question=cleanQuestion({kind:'reading',prompt:exercise.prompt,options,answer:options.indexOf(text(exercise.answer)),explanation:exercise.explanation},index);
    return question?{...question,kind:'writing'}:null;
  }
  function buildQuiz(options){
    const curriculum=list(options.curriculum),source=options.source||'lesson';
    let day=Number(options.day),lessons=[];
    if(source==='mock'){
      const mocks=curriculum.filter(c=>c.content&&c.content.kind==='mock');
      const mock=mocks.find(c=>Number(c.day)===Number(options.mockDay))||mocks.find(c=>Number(c.day)===day)||mocks[0];
      if(mock){day=Number(mock.day);lessons=[mock]}
    }else if(source==='cumulative')lessons=scopedLessons(options);
    else lessons=curriculum.filter(c=>Number(c.day)===day);
    let questions=source==='cumulative'?cumulativeQuestions(lessons):lessons.flatMap(c=>list(c.content&&c.content.quiz)).map(cleanQuestion).filter(Boolean);
    const mockMinutes={'hsk2-60':55,'hsk3-90':78,'hsk4-120':80,'hsk5-150':105,'hsk6-180':120}[text(options.courseId)];
    const timedMock=!!mockMinutes&&source!=='cumulative'&&lessons.length===1&&lessons[0].content&&lessons[0].content.kind==='mock';
    if(timedMock)questions=questions.concat(list(lessons[0].content.exercises).map(writingQuestion).filter(Boolean));
    if(source!=='mock'&&!questions.length)questions=vocabQuiz(wordsFor({...options,source:source==='lesson'?'lesson':'learned'}));
    return {courseId:text(options.courseId),day,source,questions,...(timedMock?{timeLimitSeconds:mockMinutes*60}:{})};
  }
  function gradeQuiz(questions,answers){
    const qs=list(questions),as=list(answers);
    const sections={listening:{correct:0,total:0},reading:{correct:0,total:0}};
    let correct=0,answered=0,total=0;const results=[],selfReview={answered:0,total:0};
    qs.forEach((q,i)=>{
      if(q.input==='paragraph'&&q.ungraded){
        selfReview.total++;
        const a=as[i],valid=typeof a==='string'&&text(a).length<=2000&&/\p{Script=Han}/u.test(a);
        if(valid){answered++;selfReview.answered++}
        results.push(null);return;
      }
      total++;
      const kind=q.kind==='writing'?'writing':q.kind==='listening'?'listening':'reading';
      const section=sections[kind]||(sections[kind]={correct:0,total:0});section.total++;
      const a=as[i];
      const valid=q.input==='sentence'?typeof a==='string'&&text(a).length<=500&&/\p{Script=Han}/u.test(a):q.input==='hanzi'?typeof a==='string'&&/^\p{Script=Han}$/u.test(text(a).normalize('NFKC')):Number.isInteger(a)&&a>=0&&a<list(q.options).length;
      const right=valid&&(q.input==='sentence'?acceptsAnswer(a,q):q.input==='hanzi'?normalizeAnswer(a)===normalizeAnswer(q.answer):a===q.answer);
      results.push(right);
      if(valid)answered++;if(right){correct++;section.correct++}
    });
    return {complete:qs.length>0&&answered===qs.length,answered,correct,total,score:total?Math.round(correct/total*100):0,sections,results,...(selfReview.total?{questionCount:qs.length,selfReview}:{})};
  }
  return {sortCourses,normalizeAnswer,acceptsAnswer,exercisesFor,scopedLessons,wordsFor,buildQuiz,gradeQuiz};
});
