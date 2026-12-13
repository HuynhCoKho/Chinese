'use strict';

const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,'data',name),'utf8'));
const write=(name,value)=>fs.writeFileSync(path.join(root,'data',name),JSON.stringify(value,null,2)+'\n','utf8');
const reviewDays=day=>[day-30,day-14,day-7,day-3,day-1].filter(value=>value>0);
const topics=[
  ['chính sách','công bằng','dịch vụ','cộng đồng','quyền','nguồn lực','đại diện','tiếp cận','phân bổ','trợ cấp'],
  ['tin tức','truyền thông','báo chí','phỏng vấn','thông tin','tiêu đề','dư luận','đính chính','lan truyền','tin cậy'],
  ['học tập','giáo dục','ghi nhớ','kiến thức','học thuật','vận dụng','phản hồi','năng lực','tự chủ'],
  ['khảo sát','nghiên cứu','thí nghiệm','mẫu','dữ liệu','bằng chứng','nhân quả','thống kê','kết quả'],
  ['môi trường','rác','tái chế','sản phẩm','tài nguyên','ô nhiễm','sinh thái','tiêu dùng','chất thải'],
  ['giao thông','đô thị','đường','xe buýt','thành phố','cư dân','đi bộ','vận chuyển','không gian'],
  ['tình nguyện','giúp đỡ','hỗ trợ','chia sẻ','gánh nặng','phụ thuộc','người nhận','quyên góp'],
  ['trách nhiệm','quản lý','ủy quyền','thẩm quyền','hiệu quả','quyết định','tốc độ','lãnh đạo'],
  ['truyền thống','văn hóa','nghề','di sản','bản sắc','sản phẩm','nghệ thuật','người kế thừa'],
  ['lịch sử','tư liệu','hồi ức','ký ức','quá khứ','bản đồ','lời kể','lưu trữ'],
  ['doanh thu','dòng tiền','kinh doanh','tài chính','thị trường','khách hàng','giá cả','lợi nhuận'],
  ['công nghệ','dữ liệu','phần mềm','máy tính','kỹ thuật','số hóa','quyền riêng tư','thuật toán'],
  ['lập luận','kết luận','giả thuyết','chứng cứ','suy đoán','tranh luận','nguyên nhân','bằng chứng'],
  ['truyện','văn học','đọc','kể chuyện','biểu tượng','sách','tác phẩm','người kể'],
  ['công bằng','tự do','trách nhiệm','quyền lợi','nghĩa vụ','đạo đức','lựa chọn','giới hạn'],
  ['y tế','bệnh','chăm sóc','sức khỏe','gia đình','khám','điều trị','hỗ trợ'],
  ['giao tiếp','lời nói','đối thoại','ngôn ngữ','từ chối','thỏa thuận','bất đồng','phản hồi'],
  ['thí điểm','thử nghiệm','đánh giá','so sánh','đo lường','phản hồi','hiệu quả','kết quả'],
  ['hợp đồng','đàm phán','giá','cam kết','nghiệm thu','thỏa thuận','sai lệch','khách hàng'],
  ['quy định','khiếu nại','trách nhiệm','quyền','điều khoản','thông tin','ngoại lệ','thủ tục'],
  ['tỷ lệ','trung bình','thống kê','số liệu','đồ thị','mẫu số','phân bố','dữ liệu'],
  ['du lịch','khách','di sản','văn hóa','tham quan','trải nghiệm','lợi ích','cư dân'],
  ['thuyết trình','diễn đạt','khán giả','biểu đồ','thảo luận','trả lời','người nghe','phản biện'],
  ['tự học','kế hoạch','mục tiêu','tiến bộ','kỹ năng','nghỉ','lịch học','tự đánh giá']
];

function mixQuestion(kind,prompt,options,explanation,seed,audio){
  if(!Array.isArray(options)||options.length<3||new Set(options).size!==options.length)throw new Error('Câu hỏi cần tối thiểu ba lựa chọn khác nhau: '+prompt);
  // The client rotates by question index. A linear shift would cancel that rotation.
  const digest=require('node:crypto').createHash('sha256').update(seed+'|'+prompt+'|'+options[0]).digest();
  const shift=digest.readUInt32LE(0)%options.length;
  const mixed=options.map((_,index)=>options[(index-shift+options.length)%options.length]);
  const question={kind,prompt,options:mixed,answer:shift,explanation};
  if(audio)question.audio=audio;
  return question;
}

function shortExplanation(value){
  return String(value||'').replace(/^Đối chiếu chi tiết “(.+?)” với tình huống cuối bài: .*$/u,'Chi tiết cần xác định trong tình huống là “$1”.').replace(/^Từ tình huống “.+” có thể rút ra nhận định: /u,'Suy luận có căn cứ từ tình huống: ').replace(/\s+/gu,' ').trim();
}

function assignVocabulary(reference,units){
  const bins=Array.from({length:units.length},()=>[]);
  const targetBins=new Map();
  units.forEach((unit,index)=>unit.targets.forEach(target=>{
    if(!targetBins.has(target))targetBins.set(target,[]);
    targetBins.get(target).push(index);
  }));
  const choose=(candidates,serial)=>candidates.filter(index=>bins[index].length<15)
    .sort((a,b)=>bins[a].length-bins[b].length||((a-serial*37%units.length+units.length)%units.length)-((b-serial*37%units.length+units.length)%units.length))[0];
  const meaningScore=(meaning,week)=>topics[week].reduce((score,term)=>score+(meaning.includes(term)?term.length:0),0);
  for(const word of reference.vocabulary){
    const exact=targetBins.get(word.hanzi)||[];
    let destination=choose(exact,word.serial);
    if(destination===undefined){
      const scored=topics.map((_,week)=>meaningScore(word.meaning.toLowerCase(),week));
      const best=Math.max(...scored);
      let candidates=units.map((_,index)=>index).filter(index=>bins[index].length<15&&(!best||scored[Math.floor(index/5)]===best));
      if(!candidates.length)candidates=units.map((_,index)=>index).filter(index=>bins[index].length<15);
      destination=choose(candidates,word.serial);
    }
    if(destination===undefined)throw new Error('Could not distribute HSK6 vocabulary serial '+word.serial);
    bins[destination].push(word);
  }
  bins.forEach(bin=>bin.sort((a,b)=>a.serial-b.serial));
  if(bins.some(bin=>bin.length!==15))throw new Error('Each new HSK6 lesson must receive 15 new vocabulary items');
  return bins;
}

function buildMockBank(units){
  // Each week shares a general introduction. Keep the full, individual case
  // from the first sentence after it, including any details needed for inference.
  const cases=units.map((unit,index)=>{
    const text=unit.reading.passage;
    if(text.includes('补充案例：'))return text.split('补充案例：').at(-1);
    const start=index-index%5;
    const group=units.slice(start,start+5);
    const sentences=text.match(/[^。！？]+[。！？]?/gu);
    let common='';
    for(const sentence of sentences){
      if(!group.every(other=>other.reading.passage.startsWith(common+sentence)))break;
      common+=sentence;
    }
    return text.slice(common.length);
  });
  const essays=[
    ['社区图书馆试行夜间借阅，首月延长到晚上九点。管理人员发现，晚间到访人数逐周上升，借出的图书数量却没有同步增加。有人据此提出取消夜间开放。馆员随后分时段访谈，发现不少读者下班后需要安静的自习场所，有些家长则希望在接孩子之前查阅资料。与此同时，值班人员连续加班，原有安排难以维持。馆方决定保留周三和周五的晚间时段，其他工作日提前一小时闭馆，并调整轮班。三个月后，馆方将同时比较座位使用率、读者反馈、借阅量和人力成本，再决定是否延续试行。','学校准备延长自习室开放时间。有人认为应该先增加座位，也有人主张先改善晚间交通。请给校方写一份建议，说明优先次序，回应一种不同意见，并指出应当怎样检验建议的效果。'],
    ['一座老车站改建为展览馆后，最受欢迎的是一张拍于四十年前的站台照片。展签依据捐赠者的回忆，写着照片记录了最后一班客车离站的情景。后来，一位退休职工从制服样式判断，照片可能拍得更早。策展人员查阅当年的时刻表和报纸，确认该线路停运的年份，却找不到证明拍摄日期的直接记录。经过讨论，展览馆把确定的停运日期与两种口述分开呈现，并请观众提供带日期的相关照片。有人嫌新展签不够简洁，馆方则认为，对照片含义尚存的分歧，本身也是理解地方记忆如何形成的重要线索。','一座老厂房将改为艺术空间。应当尽量恢复它最初的面貌，还是允许社区按今天的需要重新设计？请结合一个具体情境提出方案，比较得失，并说明你会保留哪些历史痕迹。'],
    ['某校举行跨学科写作课，起初要求学生每周交一篇新稿。几周后，教师发现学生交稿越来越准时，但常把同一种推理错误带进下一篇文章。于是课程改为两周完成一篇，第一周提交初稿，第二周交换阅读意见并附修改说明。为了避免同伴只纠正错别字，教师要求每位评阅者先复述作者的主要观点，再标出一处缺少依据的推断。期末，参加试行的两个班在修改旧稿时表现更好，但面对陌生题目时，进步并不一致。教研组决定下学期增加独立写作任务，观察学生能否把修改中学到的方法用到新的主题上。','在语言学习中，有人主张大量接触新材料，有人更看重反复修改同一份作品。请结合自身经历或具体案例，讨论两种做法适用的阶段，提出一套安排，并说明如何判断学习者是否真正掌握了方法。']
  ];
  const forms=[];
  for(let formIndex=0;formIndex<3;formIndex++){
    const offset=formIndex*40;
    const section=units.slice(offset,offset+40);
    const listening=section.map((_,index)=>{
      const sourceIndex=((formIndex+1)%3)*40+index;
      const source=units[sourceIndex].reading.questions[0];
      return {audio:cases[sourceIndex],prompt:source.prompt,options:source.options,answer:0,explanation:shortExplanation(source.explanation)};
    });
    const reading=section.map((unit,index)=>{
      const question=unit.reading.questions[1],passage=cases[offset+index];
      return {passage,prompt:question.prompt,options:question.options,answer:0,explanation:shortExplanation(question.explanation)};
    });
    const [summary,argument]=essays[formIndex];
    const writing=[
      {section:'写作一 · 信息概括',minCharacters:150,prompt:'请用自己的话概括问题、证据和处理办法，保留尚未确定的内容。材料：'+summary,adaptationNote:'本题为自编语言练习，不是官方试题。',explanation:'自评：概括准确、证据对应、逻辑连贯、表达清楚、汉字标点，各0–2分。'},
      {section:'写作二 · 观点论证',minCharacters:300,prompt:'材料：'+argument,adaptationNote:'本题为自编语言练习，不是官方试题。',explanation:'自评：立场明确、证据相关、回应异议、结构连贯、语言准确，各0–2分。'}
    ];
    forms.push({number:formIndex+1,provenance:'听读改编自本课程的案例，分卷交叉复习不同问题，写作为新编题目。非官方试题，未经教师独立审校。',listening,reading,writing});
  }
  return {forms};
}

function makeRecall(word,pool,reference,seed,review=false){
  const choices=[];
  for(const candidate of [...pool.slice(seed%Math.max(pool.length,1)),...reference.vocabulary]){
    if(candidate.meaning!==word.meaning&&!choices.includes(candidate.meaning)){choices.push(candidate.meaning);if(choices.length===2)break;}
  }
  if(choices.length<2)throw new Error('Not enough distinct HSK6 distractors for '+word.hanzi);
  return mixQuestion('reading',review?'复习词语：'+word.hanzi+'（'+word.pinyin+'）。':'选择词语的合适释义：'+word.hanzi+'（'+word.pinyin+'）。',[word.meaning,...choices],word.hanzi+' ['+word.pinyin+']: '+word.meaning+'。'+(review?'不用看资料造一个新句。':'结合一个真实语境造句。'),seed);
}

function makeContextQuestions(unit,index){
  const audio=unit.dialogue.map(line=>line.zh).join(' ');
  const listen=mixQuestion('listening',unit.listening.prompt,unit.listening.options,unit.listening.explanation,index,audio);
  const reading=unit.reading.questions.map((question,questionIndex)=>mixQuestion('reading','阅读：'+unit.reading.passage+' 问题：'+question.prompt,question.options,question.explanation,index+questionIndex+1));
  return [listen,...reading];
}

function openWriting(unit,week){
  const minimum=week<=8?150:week<=16?220:300;
  const rubric='Tự chấm 0–2 điểm mỗi tiêu chí: đúng yêu cầu, dẫn chứng chính xác, lập luận mạch lạc, dùng từ và ngữ pháp, chữ Hán và dấu câu. Viết lại đoạn yếu nhất.';
  return [
    {prompt:'Tự đánh giá đoạn văn: '+unit.writingPrompt+' Viết ít nhất '+minimum+' chữ Hán. Dùng cấu trúc '+unit.pattern+' và hai từ vừa ôn.',answer:'',pinyin:'',explanation:rubric},
    {prompt:'Tự đánh giá đoạn văn: Tóm tắt bằng 150–180 chữ Hán. Nêu vấn đề, dẫn chứng và giới hạn của kết luận bằng lời của em. Văn bản: '+unit.reading.passage,answer:'',pinyin:'',explanation:'Mỗi tiêu chí 0–2 điểm: đúng ý chính, giữ điều kiện, chọn chi tiết tiêu biểu, diễn đạt độc lập và liên kết câu. Không tự thêm dữ kiện.'}
  ];
}

function practice(unit){return {prompt:'使用“'+unit.pattern+'”表达一个有条件的观点。',answer:unit.dialogue[1].zh,pinyin:unit.dialogue[1].py};}
function grammar(unit){return {pattern:unit.pattern,explanation:unit.explanation,example:unit.dialogue[1].zh,pinyin:unit.dialogue[1].py,meaning:unit.dialogue[1].vi};}
function tasks(unit,minutes,review=false){
  return [
    review?'20 phút · Ôn theo trí nhớ trước khi mở đáp án. Đặt câu mới với 5 từ còn nhầm.':'25 phút · Học 15 từ mới. Chia theo từ loại, ghép cụm và đặt câu với 5 từ khó.',
    '15 phút · Nghe hội thoại hai lần, ghi ý chính và thái độ của từng người. Đọc lại để sửa chỗ nghe nhầm.',
    '25 phút · Đọc và đánh dấu luận điểm, bằng chứng và điều chưa thể kết luận. '+unit.reading.passage,
    '15 phút · Nói và ghi âm (口头录音). '+unit.speaking,
    (minutes-(review?90:95))+' phút · Viết một bài theo yêu cầu bên dưới, dùng bảng tiêu chí để sửa. Có thể làm bài còn lại vào buổi ôn.',
    '15 phút · Vào Kiểm tra, chọn Bài đang chọn. Ghi lại lỗi và ví dụ đúng để ôn sau 1, 3, 7, 14 và 30 ngày.'
  ];
}

function build(){
  const reference=read('hsk6-reference.json');
  const units=[...read('hsk6-units-a.json'),...read('hsk6-units-b.json')];
  if(reference.vocabulary?.length!==1800||reference.vocabulary.some((word,index)=>word.serial!==3601+index||!word.meaning||!word.pinyin))throw new Error('HSK6 reference must contain 1800 sourced vocabulary senses, serial 3601–5400');
  if(units.length!==120||units.some(unit=>!unit.targets?.length||unit.dialogue?.length!==4||unit.reading?.questions?.length!==2))throw new Error('HSK6 needs 120 complete themed units');
  const vocabulary=assignVocabulary(reference,units),mockBank=buildMockBank(units),lessons=[];
  for(let week=1;week<=24;week++){
    const weekUnits=units.slice((week-1)*5,week*5),weekWords=vocabulary.slice((week-1)*5,week*5).flat();

    for(let weekday=0;weekday<5;weekday++){
      const index=(week-1)*5+weekday,day=(week-1)*7+weekday+1,unit=units[index],words=vocabulary[index];
      const quiz=[...makeContextQuestions(unit,index),...words.map((word,wordIndex)=>makeRecall(word,words,reference,index+wordIndex))];
      const lesson={day,week,title:unit.title,objective:'Vận dụng 15 mục từ mới và mẫu '+unit.pattern+' để trình bày chủ đề “'+unit.title+'”. Phân biệt dẫn chứng với suy luận.',vocab:words.map(word=>[word.hanzi,word.pinyin,word.meaning]),practice:practice(unit),content:{kind:'lesson',minutes:135,grammar:[grammar(unit)],dialogue:unit.dialogue,exercises:openWriting(unit,week),quiz,reviewDays:reviewDays(day),tasks:tasks(unit,135)}};
      lessons.push(lesson);
    }
    const pool=weekWords;
    for(let reviewIndex=0;reviewIndex<2;reviewIndex++){
      const day=(week-1)*7+6+reviewIndex,unit=weekUnits[reviewIndex?4:1];
      const selected=pool.filter((_,index)=>index%2===reviewIndex);
      const context=makeContextQuestions(unit,week*10+reviewIndex);
      const questions=[...context,...selected.map((word,index)=>makeRecall(word,selected,reference,week*100+index,true))];
      lessons.push({day,week,title:(reviewIndex?'Truy hồi và bù bài: ':'Ôn tích hợp: ')+unit.title,objective:'Ôn '+selected.length+' trong 75 mục từ của tuần. Đối chiếu năm cấu trúc đã học và sửa lỗi diễn đạt.',vocab:[],practice:practice(unit),content:{kind:'review',minutes:120,grammar:weekUnits.map(grammar),dialogue:unit.dialogue,exercises:openWriting(unit,week),quiz:questions,reviewDays:reviewDays(day),tasks:tasks(unit,120,true)}});
    }
  }
  const allWords=vocabulary.flat();
  const finalDays=[
    [169,'Tổng ôn 1: nối ý kiến với bằng chứng',[0,5,10,15,20,25,30,35,40,45]],
    [170,'Tổng ôn 2: nghe và đọc nhiều quan điểm',[50,55,60,65,70,75,80,85,90,95]],
    [172,'Chữa đề 1: phân tích lỗi và điều kiện',[0,10,20,30,40,50,60,70,80,90]],
    [173,'Ôn tích hợp: từ vựng trong ngữ cảnh mới',[5,15,25,35,45,55,65,75,85,95]],
    [174,'Chuẩn bị đề 2: đọc dài và lập luận',[1,11,21,31,41,51,61,71,81,91]],
    [176,'Chữa đề 2: tốc độ và độ chính xác',[2,12,22,32,42,52,62,72,82,92]],
    [177,'Viết mở: tóm tắt và phản biện',[3,13,23,33,43,53,63,73,83,93]],
    [178,'Luyện tổng hợp: diễn đạt kết luận có giới hạn',[4,14,24,34,44,54,64,74,84,94]],
    [179,'Chuẩn bị đề cuối và kế hoạch duy trì',[6,16,26,36,46,56,66,76,86,96]]
  ];
  for(const [slot,[day,title,indices]] of finalDays.entries()){
    const chosen=indices.map(index=>units[index]),unit=chosen[0];
    const context=chosen.slice(0,3).flatMap((item,index)=>makeContextQuestions(item,day*10+index));
    // Sample evenly across 1,800 senses; each of the nine sessions has its own offset.
    const selected=Array.from({length:50},(_,i)=>allWords[i*36+slot*4+(i%4)]);
    const focus=[
      'Chọn ba nhận định trong bài. Trích một câu làm chứng cứ cho mỗi nhận định và nêu một giới hạn.',
      'So sánh hai lập trường trong các bài nghe. Lập bảng điểm đồng thuận và điểm còn tranh luận.',
      'Mở kết quả ngày 171. Làm lại năm câu sai, chỉ ra từ khóa bị bỏ sót và sửa phần tóm tắt.',
      'Dùng mười từ vừa ôn để chuyển một câu chuyện sang bối cảnh công việc. Nhờ người nghe kể lại ý chính.',
      'Đọc trong 15 phút, ghi dàn ý từ trí nhớ rồi so với văn bản trước khi làm đề thứ hai.',
      'Xem lại đề ngày 175. Tách lỗi do thiếu thời gian khỏi lỗi hiểu sai. Làm lại phần yếu và ghi thời lượng.',
      'Viết bản tóm tắt trước, sau đó phản biện một nhận định bằng ví dụ riêng. Soát xem hai phần đã tách bạch chưa.',
      'Sửa ba nhận định tuyệt đối bằng cách bổ sung điều kiện áp dụng, đối tượng và giới hạn bằng chứng.',
      'Ôn sổ lỗi. Chọn hai kỹ năng cần duy trì trong tháng tới và đặt lịch kiểm tra lại sau đề cuối.'
    ][slot];
    const questions=[...context,...selected.map((word,index)=>makeRecall(word,selected,reference,day*100+index,true))];
    lessons.push({day,week:Math.ceil(day/7),title,objective:focus,vocab:[],practice:practice(unit),content:{kind:'review',minutes:135,grammar:chosen.map(grammar),dialogue:unit.dialogue,exercises:openWriting(unit,24),quiz:questions,reviewDays:reviewDays(day),tasks:[focus,...tasks(unit,135,true)]}});
  }
  for(const [day,number]of [[171,1],[175,2],[180,3]]){
    const form=mockBank.forms[number-1];
    const quiz=[
      ...form.listening.map((question,index)=>mixQuestion('listening',question.prompt,question.options,question.explanation,day+index,question.audio)),
      ...form.reading.map((question,index)=>mixQuestion('reading','阅读材料：'+question.passage+' 问题：'+question.prompt,question.options,question.explanation,day+index+40))
    ];
    const exercises=form.writing.map(item=>({prompt:'Tự đánh giá đoạn văn: '+item.section+' · 至少'+item.minCharacters+'个汉字。'+item.prompt+' '+item.adaptationNote,answer:'',pinyin:'',explanation:item.explanation+' 不自动评分；写完后可请老师反馈。'}));
    const exam='HSK6参考结构：82项，120分钟，包括听力40项（约30分钟，另有5分钟誊写）、阅读40项、写作2项约45分钟。此为自编练习，不是官方试卷。';
    const objectives='Vào Kiểm tra → Đề cuối khóa và chọn đề '+number+'. Hoàn thành 40 câu nghe, 40 câu đọc và hai bài viết trong 120 phút.';
    const mockGrammar={pattern:'HSK6 đề luyện tham khảo',explanation:exam,example:'请先听录音，再选择答案。',pinyin:'Qǐng xiān tīng lùyīn, zài xuǎnzé dá’àn.',meaning:'Hãy nghe trước rồi chọn đáp án.'};
    const content={kind:'mock',minutes:120,grammar:[mockGrammar],dialogue:[],exercises,quiz,reviewDays:reviewDays(day),tasks:['120 phút: nghe khoảng 30 phút, chuyển đáp án 5 phút, đọc 40 phút, viết khoảng 45 phút.','40 câu nghe: ghi ý chính, lập trường và điều kiện; chỉ nghe bản ghi âm khi bắt đầu đề.','40 câu đọc: xác định bằng chứng, suy luận và giới hạn của từng kết luận.','Hai bài viết mở yêu cầu tối thiểu 150 và 300 chữ Hán; tự đánh giá theo rubric, không tính vào 80 câu tự chấm.','Sau nộp, xem giải thích 80 câu, phân loại lỗi từ vựng, đọc, nghe và lập luận.','Đây là đề luyện do ứng dụng biên soạn; không quy đổi điểm ứng dụng thành điểm chứng chỉ.']};
    lessons.push({day,week:Math.ceil(day/7),title:'Đề luyện HSK6 số '+number+' · 120 phút',objective:objectives,vocab:[],practice:{prompt:'',answer:'',pinyin:''},content});
  }
  lessons.sort((a,b)=>a.day-b.day);
  if(lessons.length!==180||lessons.some((lesson,index)=>lesson.day!==index+1))throw new Error('HSK6 lessons must be continuous for 180 days');
  const course={id:'hsk6-180',name:'HSK6',description:'Khóa HSK6 trong 180 ngày nối tiếp HSK5. Gồm 24 tuần học mới và ôn truy hồi (120 bài mới, 1.800 mục từ serial 3601–5400), tiếp theo là 12 ngày tổng ôn, chữa lỗi và ba đề luyện ở ngày 171, 175, 180. Mỗi bài học khoảng 135 phút, luyện nghe–nói–đọc–viết với văn bản dài, suy luận theo bằng chứng, sắc thái diễn đạt, giải thích tiếng Việt và ôn cách quãng. Mục tiêu là hướng tới năng lực thực hành tương đương cấp HSK6; hoàn thành lịch không bảo đảm kết quả thi hoặc chứng chỉ.',days:180,standard:reference.standard,vocabularyCount:1800,cumulativeVocabularyCount:5400,studyWeeks:24,exam:{minutes:120,durationSeconds:7200,listening:40,listeningMinutes:30,answerTransferMinutes:5,reading:40,readingMinutes:40,writing:2,writingMinutes:45,writingMinimumCharacters:[150,300],total:82},sources:[reference.source,'https://www.chinesetest.cn/HSK/6?lang=en','https://www.chinesetest.cn/syllabus'],competencies:['Nghe và phân tích lập luận trong hội thoại dài.','Đọc văn bản dài, phân biệt dữ kiện, nhận định, suy luận và giới hạn.','Trình bày quan điểm có bằng chứng, phản hồi ý kiến đối lập và điều kiện áp dụng.','Viết tóm tắt và bài nghị luận có cấu trúc, tự đánh giá theo rubric.']};
  const mockSizes=mockBank.forms.map(form=>JSON.stringify(form).length);
  const largest=Math.max(...lessons.map(lesson=>JSON.stringify(lesson.content).length));
  const payloadBytes=Buffer.byteLength(JSON.stringify({curriculum:lessons}),'utf8');
  if(largest>=28000||payloadBytes>=3.5*1024*1024||mockSizes.some(size=>size>200000))throw new Error('HSK6 exceeds a transport limit: largest content '+largest+', payload '+payloadBytes+', mock forms '+mockSizes.join(', '));
  write('hsk6-mocks.json',mockBank);write('hsk6-180.json',{course,lessons});
  return {days:180,studyDays:120,weeklyReviewDays:48,finalDays:12,vocabulary:allWords.length,forms:mockBank.forms.length,maxContentChars:largest,payloadBytes,mockSizes};
}

if(require.main===module){try{console.log(JSON.stringify(build(),null,2));}catch(error){console.error(error.stack||error.message);process.exitCode=1;}}
module.exports={assignVocabulary,build,buildMockBank,makeContextQuestions,mixQuestion,reviewDays,shortExplanation};
