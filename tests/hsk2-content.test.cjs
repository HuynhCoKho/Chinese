const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, 'data', file), 'utf8'));
const normalize = value => value.replace(/[0-9]+$/u, '');
const normalizePinyin = value => value.normalize('NFC').trim();
const expectedOfficialEntries = ["啊|a", "爱好|àihào", "白色|báisè", "班|bān", "帮|bāng", "帮忙|bāngmáng", "包|bāo", "本子|běnzi", "比|bǐ", "笔|bǐ", "别|bié", "不错|búcuò", "不好意思|bù hǎoyìsi", "长|cháng", "车站|chēzhàn", "出|chū", "出国|chūguó", "出来|chūlái", "出门|chūmén", "出去|chūqù", "床|chuáng", "词|cí", "次|cì", "从|cóng", "从小|cóngxiǎo", "错|cuò", "打|dǎ", "打车|dǎchē", "打开|dǎkāi", "但|dàn", "但是|dànshì", "地|de", "得|de", "等|děng", "地铁|dìtiě", "点|diǎn", "懂|dǒng", "动|dòng", "饭馆|fànguǎn", "飞|fēi", "高|gāo", "高中|gāozhōng", "告诉|gàosu", "个子|gèzi", "跟|gēn", "公交车|gōngjiāochē", "过|guò", "过来|guòlái", "过年|guònián", "过去|guòqù", "过|guo", "还是|háishi", "黑色|hēisè", "红茶|hóngchá", "红色|hóngsè", "后面|hòumiàn", "花|huā", "花|huā", "画|huà", "坏|huài", "回来|huílái", "回去|huíqù", "机场|jīchǎng", "机票|jīpiào", "记得|jìde", "间|jiān", "教|jiāo", "教室|jiàoshì", "介绍|jièshào", "进|jìn", "进来|jìnlái", "进去|jìnqù", "近|jìn", "经常|jīngcháng", "酒店|jiǔdiàn", "就|jiù", "咖啡|kāfēi", "开始|kāishǐ", "开学|kāixué", "考|kǎo", "考试|kǎoshì", "可能|kěnéng", "裤子|kùzi", "快|kuài", "快乐|kuàilè", "快要|kuàiyào", "篮球|lánqiú", "累|lèi", "离|lí", "里面|lǐmiàn", "楼|lóu", "路|lù", "路上|lùshang", "旅游|lǚyóu", "绿茶|lǜchá", "绿色|lǜsè", "慢|màn", "没意思|méi yìsi", "每|měi", "门|mén", "门口|ménkǒu", "门票|ménpiào", "面|miàn", "名|míng", "拿|ná", "那么|nàme", "那样|nàyàng", "奶茶|nǎichá", "奶奶|nǎinai", "男孩儿|nánháir", "鸟|niǎo", "女孩儿|nǚháir", "旁边|pángbiān", "跑|pǎo", "跑步|pǎobù", "票|piào", "妻子|qīzi", "起来|qǐlái", "前面|qiánmiàn", "晴|qíng", "球|qiú", "让|ràng", "肉|ròu", "商场|shāngchǎng", "上来|shànglái", "上面|shàngmiàn", "上去|shàngqù", "上网|shàngwǎng", "身体|shēntǐ", "生日|shēngrì", "时|shí", "事情|shìqing", "手|shǒu", "手表|shǒubiǎo", "书包|shūbāo", "舒服|shūfu", "送|sòng", "虽然|suīrán", "所以|suǒyǐ", "疼|téng", "踢|tī", "题|tí", "条|tiáo", "跳舞|tiàowǔ", "头|tóu", "外国|wàiguó", "外面|wàimiàn", "完|wán", "万|wàn", "网上|wǎngshang", "往|wǎng", "忘|wàng", "为什么|wèi shénme", "位|wèi", "希望|xīwàng", "洗|xǐ", "洗手间|xǐshǒujiān", "下来|xiàlái", "下面|xiàmiàn", "下去|xiàqù", "小孩儿|xiǎoháir", "小时候|xiǎoshíhou", "笑|xiào", "姓|xìng", "姓名|xìngmíng", "颜色|yánsè", "眼睛|yǎnjing", "药|yào", "药店|yàodiàn", "爷爷|yéye", "一会儿|yíhuìr", "一起|yìqǐ", "已经|yǐjīng", "意思|yìsi", "因为|yīnwèi", "阴|yīn", "游|yóu", "游泳|yóuyǒng", "有时|yǒushí", "有意思|yǒu yìsi", "右|yòu", "右边|yòubian", "鱼|yú", "远|yuǎn", "运动|yùndòng", "站|zhàn", "丈夫|zhàngfu", "这么|zhème", "这样|zhèyàng", "着|zhe", "正|zhèng", "周|zhōu", "准备|zhǔnbèi", "自己|zìjǐ", "走|zǒu", "走路|zǒulù", "足球|zúqiú", "最|zuì", "左|zuǒ", "左边|zuǒbian"];

test('official HSK 3.0 Level 2 reference covers serials 301–500 and matches each taught entry', () => {
  const referencePath = path.join(root, 'data', 'hsk2-reference.json');
  assert.ok(fs.existsSync(referencePath), 'Missing official HSK2 vocabulary reference: data/hsk2-reference.json');
  const reference = read('hsk2-reference.json');
  assert.match(reference.standard, /HSK 3\.0.*Level 2/u);
  assert.match(reference.source, /^https:\/\//u);
  assert.equal(reference.vocabulary.length, 200, 'Reference contains 200 vocabulary entries.');
  assert.deepEqual(reference.vocabulary.map(v => v.serial), Array.from({length: 200}, (_, i) => i + 301), 'Reference serials cover 301–500 exactly once and in order.');
  assert.ok(reference.vocabulary.every(v => v.hanzi && v.pinyin && v.meaning), 'Each reference entry has Hanzi, pinyin, and a Vietnamese gloss.');

  const identity = ([hanzi, pinyin, meaning]) => JSON.stringify([normalize(hanzi), normalizePinyin(pinyin), meaning]);
  const referenceEntries = reference.vocabulary.map(v => [v.hanzi, v.pinyin, v.meaning]);
  assert.equal(new Set(referenceEntries.map(identity)).size, 200, 'Each official entry has a distinct Hanzi, pinyin, and gloss identity.');

  const {lessons} = read('hsk2-60.json');
  const taughtEntries = lessons.filter(l => l.content.kind === 'lesson').flatMap(l => l.vocab);
  assert.equal(taughtEntries.length, 200, 'Teaching lessons introduce 200 new vocabulary entries.');
  const expectedCounts = new Map();
  for (const entry of referenceEntries) expectedCounts.set(identity(entry), (expectedCounts.get(identity(entry)) || 0) + 1);
  const remaining = new Map(expectedCounts);
  const unexpected = [];
  for (const [hanzi, pinyin, meaning] of taughtEntries) {
    const key = identity([hanzi, pinyin, meaning]);
    const count = remaining.get(key) || 0;
    if (count === 0) unexpected.push({hanzi: normalize(hanzi), pinyin: normalizePinyin(pinyin), meaning});
    else remaining.set(key, count - 1);
  }
  const placementMismatches = reference.vocabulary.flatMap((v, index) => {
    const actual = taughtEntries[index];
    if (identity([v.hanzi, v.pinyin, v.meaning]) === identity(actual)) return [];
    return [{serial: v.serial, expected: [v.hanzi, v.pinyin, v.meaning], actual: actual && [normalize(actual[0]), normalizePinyin(actual[1]), actual[2]]}];
  });
  const missing = reference.vocabulary.flatMap(v => {
    const key = identity([v.hanzi, v.pinyin, v.meaning]);
    const left = remaining.get(key) || 0;
    if (left === 0) return [];
    remaining.set(key, left - 1);
    return [{serial: v.serial, hanzi: v.hanzi, pinyin: v.pinyin, meaning: v.meaning}];
  });
  assert.ok(
    missing.length === 0 && unexpected.length === 0 && placementMismatches.length === 0,
    `Teaching vocabulary must match all official entries exactly once in serial order: ${JSON.stringify({missing, unexpected, placementMismatches})}`
  );
});

test('HSK 3.0 Level 2 has 60 continuous days and exactly 200 official new entries after HSK1', () => {
  const {course, lessons} = read('hsk2-60.json');
  const level1 = read('hsk1-reference.json');
  const level1Keys = new Set(level1.vocabulary.map(v => normalize(v.hanzi) + '|' + v.pinyin + '|' + v.meaningVi));
  assert.equal(course.id, 'hsk2-60');
  assert.equal(course.days, 60);
  assert.equal(course.vocabularyCount, 200);
  assert.equal(course.cumulativeVocabularyCount, 500);
  assert.match(course.standard, /HSK 3\.0/u);
  assert.equal(lessons.length, 60);
  assert.deepEqual(lessons.map(l => l.day), Array.from({length:60}, (_, i) => i + 1));
  const study = lessons.filter(l => l.content.kind === 'lesson');
  assert.equal(study.length, 40);
  assert.ok(study.every(l => l.vocab.length === 5));
  assert.ok(lessons.filter(l => l.content.kind !== 'lesson').every(l => l.vocab.length === 0));
  const entries = study.flatMap(l => l.vocab);
  assert.deepEqual(entries.map(v => normalize(v[0]) + '|' + v[1]).sort(), expectedOfficialEntries.map(x => x.replace(/[0-9]+(?=\|)/u, '')).sort());
  const lexical = entries.map(v => normalize(v[0]) + '|' + v[1] + '|' + v[2]);
  assert.equal(new Set(lexical).size, 200, 'No duplicate word-and-sense entries; official homographs retain distinct meanings.');
  assert.ok(entries.every(v => v.length === 3 && v.every(x => typeof x === 'string' && x.trim())));
  assert.ok(entries.every(v => !level1Keys.has(normalize(v[0]) + '|' + v[1] + '|' + v[2])));
});

test('schedule has eight weeks of five new-word days, review/catch-up days, a midpoint check, and four final days', () => {
  const {lessons} = read('hsk2-60.json');
  for (let week=1; week<=8; week++) {
    const days=lessons.slice((week-1)*7,week*7);
    assert.deepEqual(days.map(x=>x.content.kind),['lesson','lesson','lesson','lesson','lesson','review','review']);
    assert.ok(days.every(l=>l.week===week));
    assert.match(days[5].title,/Ôn liên kỹ năng/u);
    assert.match(days[6].title,/truy hồi.*bù bài/u);
  }
  const middle=lessons[29];
  assert.equal(middle.vocab.length,5);
  assert.match(middle.title,/chẩn đoán giữa khóa/iu);
  assert.ok(middle.content.quiz.length>=12);
  assert.deepEqual(lessons.slice(56).map(x=>x.content.kind),['review','mock','review','mock']);
  assert.deepEqual(lessons.slice(56).map(x=>x.day),[57,58,59,60]);
});

test('days include listening, reading, writing exercises, spaced retrieval, and bounded payloads', () => {
  const {lessons}=read('hsk2-60.json');
  const seen=new Set();
  for (const lesson of lessons) {
    const c=lesson.content;
    assert.ok(c.minutes>=60 && c.minutes<=75);
    assert.deepEqual(c.reviewDays,[lesson.day-7,lesson.day-3,lesson.day-1].filter(x=>x>0));
    assert.ok(c.grammar.length>=1 && c.dialogue.length>=4 && c.exercises.length>=3 && c.tasks.length>=4);
    assert.ok(lesson.practice.prompt && lesson.practice.answer && lesson.practice.pinyin && lesson.practice.meaning);
    assert.ok(c.quiz.filter(q=>q.kind==='listening').length>0 && c.quiz.filter(q=>q.kind==='reading').length>0);
    for (const q of c.quiz) {
      assert.ok(q.options.length>=3 && q.options.length<=4);
      assert.equal(new Set(q.options).size,q.options.length);
      assert.ok(Number.isInteger(q.answer) && q.answer>=0 && q.answer<q.options.length);
      assert.ok(q.explanation && q.explanation.trim());
      if (q.kind==='listening') {
        assert.match(q.audio,/\p{Script=Han}/u);
        assert.doesNotMatch(q.audio,/\p{Script=Latin}/u);
        assert.equal(q.options[q.answer],q.audio,'Listening key must match spoken vocabulary.');
      } else {
        const m=q.prompt.match(/đọc “(.+?)” \[(.+?)\]/u);
        assert.ok(m,'Reading question identifies its target and pronunciation.');
        const allowed=lessons.flatMap(x=>x.vocab).filter(v=>normalize(v[0])===normalize(m[1]) && v[1]===m[2]).map(v=>v[2]);
        assert.ok(allowed.includes(q.options[q.answer]),'Reading key agrees with official vocabulary.');
      }
      const key=q.kind+'|'+q.prompt+'|'+(q.audio||'')+'|'+q.options.join('|');
      assert.ok(!seen.has(key),'Duplicate question.');
      seen.add(key);
    }
    assert.ok(c.exercises.some(e=>/viết|chữ Hán|điền/u.test(e.prompt)));
    assert.ok(Buffer.byteLength(JSON.stringify(c),'utf8')<=48000,'Apps Script cell limit');
    assert.doesNotMatch(JSON.stringify(lesson),/TODO|TBD|Lorem ipsum|PLACEHOLDER/i);
  }
});

test('mock tests have 25 Listening, 25 Reading, and official-style 5+5 Writing items', () => {
  const {lessons}=read('hsk2-60.json');
  for (const lesson of lessons.filter(l=>l.content.kind==='mock')) {
    assert.equal(lesson.content.quiz.filter(q=>q.kind==='listening').length,25);
    assert.equal(lesson.content.quiz.filter(q=>q.kind==='reading').length,25);
    assert.equal(lesson.content.exercises.length,10);
    assert.equal(lesson.content.exercises.filter(e=>/chọn bộ phận chữ/u.test(e.prompt)).length,5);
    const blanks=lesson.content.exercises.filter(e=>/điền đúng một chữ Hán/u.test(e.prompt));
    assert.equal(blanks.length,5);
    for (const item of blanks) {
      assert.match(item.prompt,/chỗ trống/u);
      assert.equal(Array.from(item.answer).length,1);
      assert.ok(item.alternatives.includes(item.answer));
    }
    const tasks=lesson.content.tasks.join(' ');
    assert.match(tasks,/17 phút.*25 câu nghe/su);
    assert.match(tasks,/25 phút.*25 câu đọc/su);
    assert.match(tasks,/10 phút.*10 câu viết/su);
    assert.match(tasks,/55 phút/u);
  }
  for (let week=1;week<=8;week++) {
    const day=lessons.find(l=>l.day===week*7);
    assert.ok(day.content.quiz.filter(q=>q.kind==='listening').length>=5);
    assert.ok(day.content.quiz.filter(q=>q.kind==='reading').length>=5);
  }
});

test('all 60 content objects round-trip through the existing Apps Script parser', () => {
  const {lessons}=read('hsk2-60.json');
  const source=fs.readFileSync(path.join(root,'apps-script','Code.gs'),'utf8');
  const sandbox={PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})}}; vm.createContext(sandbox); vm.runInContext(source,sandbox,{filename:'Code.gs'});
  assert.equal(typeof sandbox.parseLessonContent_,'function');
  for (const lesson of lessons) {
    const parsed=sandbox.parseLessonContent_(JSON.stringify(lesson.content));
    assert.ok(parsed,'Parser rejected day '+lesson.day);
    assert.deepEqual(JSON.parse(JSON.stringify(parsed)),lesson.content,'Parser round-trip changed day '+lesson.day);
  }
});


test('exercises use the target pronunciation and distinct, answer-containing choices', () => {
  const {lessons}=read('hsk2-60.json');
  const componentReadings={好:'hǎo',妈:'mā',妹:'mèi',明:'míng',休:'xiū',你:'nǐ',时:'shí',姐:'jiě',们:'men',林:'lín'};
  for (const lesson of lessons) {
    for (const exercise of lesson.content.exercises) {
      if (exercise.alternatives) {
        assert.equal(new Set(exercise.alternatives).size,exercise.alternatives.length,'Duplicate writing choice on day '+lesson.day);
        assert.ok(exercise.alternatives.includes(exercise.answer),'Writing choices must include the key on day '+lesson.day);
      }
      if (!exercise.prompt.includes('chọn bộ phận chữ')) continue;
      const target=exercise.prompt.match(/chữ “(.+?)”/u)?.[1];
      assert.ok(target && componentReadings[target],'Unknown component target on day '+lesson.day);
      assert.equal(exercise.pinyin,componentReadings[target],'Component exercise must pronounce its target on day '+lesson.day);
    }
  }
});

test('vocabulary quiz choices exclude indistinguishable sounds and multiple valid senses', () => {
  const {lessons}=read('hsk2-60.json');
  const vocabulary=read('hsk2-reference.json').vocabulary;
  const pronunciations=hanzi=>vocabulary.filter(v=>v.hanzi===hanzi).map(v=>normalizePinyin(v.pinyin));
  const similarMeanings=[['chạy','chạy bộ'],['phía bên trái','bên trái'],['phía bên phải','bên phải'],['như thế này','như vậy; thế này'],['ra; xuất hiện','đi ra; xuất hiện ra','đi ra ngoài','ra khỏi nhà']];
  for (const lesson of lessons) {
    for (const question of lesson.content.quiz) {
      if (question.kind==='listening') {
        const targetSounds=pronunciations(question.audio);
        for (const option of question.options.filter(option=>option!==question.audio)) {
          assert.ok(!pronunciations(option).some(sound=>targetSounds.includes(sound)),'Indistinguishable listening choices on day '+lesson.day+': '+question.audio+' / '+option);
        }
      } else {
        const target=question.prompt.match(/đọc “(.+?)” \[(.+?)\]/u);
        if (!target) continue;
        const senses=vocabulary.filter(v=>v.hanzi===target[1] && v.pinyin===target[2]).map(v=>v.meaning);
        assert.equal(question.options.filter(option=>senses.includes(option)).length,1,'Multiple correct meanings on day '+lesson.day+': '+target[1]);
        for (const group of similarMeanings) {
          assert.ok(question.options.filter(option=>group.includes(option)).length<2,'Equivalent distractors on day '+lesson.day+': '+target[1]);
        }
      }
    }
  }
});

test('final practice mocks use different vocabulary targets', () => {
  const mocks=read('hsk2-60.json').lessons.filter(l=>l.content.kind==='mock');
  const targets=mock=>new Set(mock.content.quiz.map(q=>q.kind==='listening'?q.audio:q.prompt.match(/đọc “(.+?)”/u)?.[1]));
  const first=targets(mocks[0]);
  const second=targets(mocks[1]);
  assert.equal(first.size,50);
  assert.equal(second.size,50);
  assert.ok([...second].every(target=>!first.has(target)),'The second mock should retrieve a different set of 50 vocabulary entries.');
});


test('official sense markers keep Level 2 homographs and word classes distinct', () => {
  const reference=read('hsk2-reference.json');
  const bySerial=new Map(reference.vocabulary.map(v=>[v.serial,v]));
  assert.equal(bySerial.get(357).sourceHanzi,'花1');
  assert.equal(bySerial.get(358).sourceHanzi,'花2');
  assert.equal(bySerial.get(350).sourceHanzi,'过去1');
  assert.equal(bySerial.get(486).sourceHanzi,'站1');
  assert.equal(bySerial.get(486).sourcePartOfSpeech,'名');
  assert.equal(bySerial.get(486).meaning,'nhà ga; bến; trạm');
  assert.doesNotMatch(bySerial.get(350).meaning,/quá khứ/u);
  assert.doesNotMatch(bySerial.get(404).meaning,/kính trọng/u);
});


test('writing and dialogue prompts provide enough context for their answers', () => {
  const {lessons}=read('hsk2-60.json');
  for(const lesson of lessons) {
    for(const exercise of lesson.content.exercises) {
      if(exercise.answer==='旁') {
        assert.match(exercise.prompt,/bên cạnh/u,'Location blank needs its intended meaning on day '+lesson.day);
      }
      assert.doesNotMatch(exercise.prompt,/你为什么___到这么晚|___完考试/u,'Use a natural completed Chinese sentence on day '+lesson.day);
    }
    for(const line of lesson.content.dialogue) {
      assert.doesNotMatch(line.zh,/这个票|生日是哪一周/u,'Use the correct classifier and weekday question on day '+lesson.day);
    }
  }
});


test('listening places polyphonic targets in Chinese sentence context', () => {
  const standalonePolyphones=new Set(['地','得','过','教','长']);
  const {lessons}=read('hsk2-60.json');
  for(const lesson of lessons) {
    for(const question of lesson.content.quiz.filter(q=>q.kind==='listening')) {
      assert.ok(!standalonePolyphones.has(question.audio),'Add sentence context for '+question.audio+' on day '+lesson.day);
    }
  }
});


test('each weekly review retrieves all 25 entries introduced in that week', () => {
  const {lessons}=read('hsk2-60.json');
  const reference=read('hsk2-reference.json').vocabulary;
  const identity=word=>[word.hanzi,word.pinyin,word.meaning].join('|');
  for(let week=1;week<=8;week++) {
    const expected=reference.slice((week-1)*25,week*25).map(identity).sort();
    const actual=lessons.filter(l=>l.week===week && l.day<=56 && l.content.kind==='review').flatMap(l=>l.content.quiz).flatMap(question=>{
      if(question.kind==='listening')return reference.filter(word=>word.hanzi===question.audio).map(identity);
      const match=question.prompt.match(/đọc “(.+?)” \[(.+?)\]/u);
      return reference.filter(word=>word.hanzi===match?.[1] && word.pinyin===match?.[2] && word.meaning===question.options[question.answer]).map(identity);
    }).sort();
    assert.deepEqual(actual,expected,'Review questions must retrieve all 25 distinct entries of week '+week+' once.');
  }
});


test('all one-character blanks specify the intended Vietnamese sentence, including all 10 mock blanks', () => {
  const fixtures=new Map([
    ['他___我高。',['比','Anh ấy cao hơn tôi.']],
    ['我们一起踢___。',['球','Chúng ta cùng đá bóng.']],
    ['你想喝红茶还___绿茶？',['是','Bạn muốn uống trà đen hay trà xanh?']],
    ['她___时在家听歌。',['有','Thỉnh thoảng cô ấy nghe nhạc ở nhà.']],
    ['你为什___这么晚才来？',['么','Tại sao mãi muộn thế này bạn mới đến?']],
    ['我每天走___去学校。',['路','Hằng ngày tôi đi bộ đến trường.']],
    ['我___经常去车站。',['不','Tôi không thường xuyên đến nhà ga.']],
    ['请___一会儿，车马上来。',['等','Xin đợi một lát, xe sắp đến ngay.']],
    ['我已经考完___了。',['试','Tôi đã thi xong rồi.']],
    ['药店在车站___边。',['旁','Hiệu thuốc ở ngay bên cạnh nhà ga.']]
  ]);
  const {lessons}=read('hsk2-60.json');
  let total=0;
  let mockTotal=0;
  for(const lesson of lessons) {
    for(const exercise of lesson.content.exercises.filter(e=>e.prompt.includes('điền đúng một chữ Hán'))) {
      const sentence=[...fixtures.keys()].find(sentence=>exercise.prompt.includes(sentence));
      assert.ok(sentence,'Audit the meaning of a new blank on day '+lesson.day);
      const [answer,meaning]=fixtures.get(sentence);
      assert.equal(exercise.answer,answer,'The blank answer must express its intended meaning on day '+lesson.day);
      assert.ok(exercise.prompt.includes('Nghĩa: “'+meaning+'”'),'Show the full intended sentence meaning on day '+lesson.day);
      if(answer==='路') assert.match(exercise.prompt,/hoàn thành từ chỉ “đi bộ”/u,'Distinguish 走路 from 走着.');
      total++;
      if(lesson.content.kind==='mock')mockTotal++;
    }
  }
  assert.equal(total,68);
  assert.equal(mockTotal,10);
});
