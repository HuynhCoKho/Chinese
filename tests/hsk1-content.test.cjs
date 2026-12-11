const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => JSON.parse(fs.readFileSync(path.join(root, 'data', name), 'utf8'));

test('30-day HSK1 course covers the current official 300-word list exactly once', () => {
  assert.ok(fs.existsSync(path.join(root, 'data/hsk1-30.json')), 'Authored 30-day course must exist');
  const {course, lessons} = read('hsk1-30.json');
  const reference = read('hsk1-reference.json');
  assert.equal(course.id, 'hsk1-30');
  assert.equal(course.name, 'HSK1');
  assert.equal(course.days, 30);
  assert.equal(course.competencies.length, 15, 'All official Level 1 communication task groups must be represented');
  assert.deepEqual(lessons.map(l => l.day), Array.from({length:30}, (_, i) => i + 1));
  assert.equal(reference.vocabulary.length, 300);
  const teaching = lessons.filter(l => l.content.kind === 'lesson');
  assert.equal(teaching.length, 24);
  assert.ok(teaching.every(l => l.vocab.length >= 12 && l.vocab.length <= 13));
  const introduced = teaching.flatMap(l => l.vocab.map(v => v[0]));
  assert.equal(new Set(introduced).size, 300, 'No duplicate new words');
  assert.deepEqual([...introduced].sort(), reference.vocabulary.map(v => v.hanzi).sort());
});

test('every lesson has usable bilingual practice, spaced review, and correctly keyed questions', () => {
  const {lessons} = read('hsk1-30.json');
  const introduced = new Set();
  const questionKeys = new Set();
  for (const lesson of lessons) {
    const c = lesson.content;
    assert.equal(lesson.week, Math.ceil(lesson.day / 7));
    assert.ok(JSON.stringify(c).length <= 48000, `Day ${lesson.day} cell too large`);
    assert.ok(c.minutes >= 60 && c.minutes <= 75);
    assert.ok(c.grammar.length >= 1);
    assert.ok(c.dialogue.length >= 4);
    assert.ok(c.exercises.length >= 3);
    assert.ok(c.tasks.length >= 4);
    const minimum = c.kind === 'mock' ? 40 : c.kind === 'review' ? 10 : 6;
    assert.ok(c.quiz.length >= minimum, `Day ${lesson.day} quiz too short`);
    assert.equal(c.quiz.filter(q => q.kind === 'listening').length, c.quiz.length / 2);
    if (c.kind !== 'mock') {
      assert.ok(new Set(c.quiz.map(q => q.answer)).size >= 3, `Day ${lesson.day} answer positions need variation`);
    }
    assert.ok(c.reviewDays.every(day => Number.isInteger(day) && day >= 1 && day < lesson.day));
    for (const triple of lesson.vocab) {
      assert.equal(triple.length, 3);
      if (c.kind !== 'lesson') assert.ok(introduced.has(triple[0]), `Review introduces ${triple[0]}`);
    }
    if (c.kind === 'lesson') lesson.vocab.forEach(v => introduced.add(v[0]));
    for (const g of c.grammar) for (const k of ['pattern','explanation','example','pinyin','meaning']) assert.ok(g[k]?.trim(), `${lesson.day} grammar ${k}`);
    for (const d of c.dialogue) for (const k of ['zh','py','vi']) assert.ok(d[k]?.trim());
    for (const e of c.exercises) for (const k of ['prompt','answer','pinyin','explanation']) assert.ok(e[k]?.trim());
    for (const q of c.quiz) {
      assert.ok(['listening','reading'].includes(q.kind));
      assert.ok(q.options.length >= 3 && q.options.length <= 4);
      assert.equal(new Set(q.options).size, q.options.length, `Duplicate options day ${lesson.day}`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
      assert.ok(q.explanation?.trim());
      if (q.kind === 'listening') assert.ok(q.audio?.trim());
      const key = `${q.kind}|${q.prompt}|${q.audio || ''}|${q.options.join('|')}`;
      assert.ok(!questionKeys.has(key), `Duplicate question day ${lesson.day}: ${q.prompt}`);
      questionKeys.add(key);
    }
    const strings = JSON.stringify(lesson);
    assert.ok(!/TODO|TBD|Lorem ipsum|PLACEHOLDER/i.test(strings));
    assert.ok(!/[\t\r\n]/.test(JSON.parse(JSON.stringify(lesson)).objective));
    assert.ok(lesson.practice.prompt && lesson.practice.answer && lesson.practice.pinyin);
  }
  assert.equal(lessons.filter(l => l.content.kind === 'review').length, 4);
  assert.equal(lessons.filter(l => l.content.kind === 'mock').length, 2);
  const outOfLevelMockTerms = ['咖啡','厨房','果汁','裤子','公园','北京','但是','可是','听懂','一次','每天'];
  for (const lesson of lessons.filter(l => l.content.kind === 'mock')) {
    for (const question of lesson.content.quiz.filter(q => q.kind === 'listening')) {
      for (const term of outOfLevelMockTerms) assert.ok(!question.audio.includes(term), `Out-of-level mock term ${term} on day ${lesson.day}`);
    }
  }
});

test('listening questions keep Chinese speech separate from the visible Vietnamese question', () => {
  const {lessons} = read('hsk1-30.json');
  for (const lesson of lessons) {
    for (const [index, question] of lesson.content.quiz.entries()) {
      if (question.kind !== 'listening') continue;
      const label = `Day ${lesson.day}, question ${index + 1}`;
      assert.match(question.audio, /\p{Script=Han}/u, `${label}: audio must contain Chinese speech`);
      assert.doesNotMatch(question.audio, /\p{Script=Latin}/u, `${label}: Chinese TTS must not receive the Vietnamese question`);
      assert.match(question.prompt, /\p{Script=Latin}/u, `${label}: show the Vietnamese question before playback`);
      assert.match(question.prompt, /\?\s*$/u, `${label}: prompt must ask a question`);
    }
  }
});

test('mock listening questions and answers describe what the Chinese speaker actually says', async t => {
  const {lessons} = read('hsk1-30.json');
  const question = (day, audio) => {
    const found = lessons.find(lesson => lesson.day === day).content.quiz.find(q => q.kind === 'listening' && q.audio === audio);
    assert.ok(found, `Day ${day}: missing listening question for ${audio}`);
    return found;
  };

  await t.test('the destination is China', () => {
    const destination = question(29, '下午我们坐车去中国。');
    assert.match(destination.prompt, /Trung Quốc/u);
    assert.doesNotMatch(destination.prompt, /Bắc Kinh/u);
    assert.equal(destination.options[destination.answer], 'Đi xe');
  });

  await t.test('the rain prevents a visit to the cinema', () => {
    const weather = question(30, '今天下雨，我们不去电影院。');
    assert.match(weather.prompt, /rạp chiếu phim/u);
    assert.doesNotMatch(weather.prompt, /công viên/u);
    assert.equal(weather.options[weather.answer], 'Trời mưa');
  });

  await t.test('the clothes are too large', () => {
    const clothes = question(30, '这件衣服太大了。');
    assert.match(clothes.prompt, /quần áo/u);
    assert.equal(clothes.options[clothes.answer], 'Quá lớn');
    assert.match(clothes.explanation, /太大了/u);
    assert.doesNotMatch(clothes.explanation, /太长了/u);
  });

  await t.test('morning does not assert a frequency', () => {
    const morning = question(30, '我早上喝牛奶。');
    assert.match(morning.prompt, /buổi sáng/u);
    assert.doesNotMatch(morning.prompt, /thường|mỗi/u);
    assert.doesNotMatch(morning.explanation, /thường|mỗi/u);
    assert.equal(morning.options[morning.answer], 'Sữa');
  });
});
