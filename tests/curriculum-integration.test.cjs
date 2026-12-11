'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const vm = require('node:vm');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const { course, lessons } = JSON.parse(fs.readFileSync(path.join(root, 'data', 'hsk1-30.json'), 'utf8'));
const source = fs.readFileSync(path.join(root, 'apps-script', 'Code.gs'), 'utf8');
const Learning = require(path.join(root, 'assets', 'learning.js'));
const plain = value => JSON.parse(JSON.stringify(value));

function backend() {
  const context = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'test-only-sheet' }) }
  });
  vm.runInContext(source, context);
  return context;
}

test('actual HSK1 TSV export preserves every vocabulary triple through the backend parser', t => {
  const destination = fs.mkdtempSync(path.join(os.tmpdir(), 'chinese-hsk1-vocab-'));
  t.after(() => {
    for (const file of fs.readdirSync(destination)) fs.unlinkSync(path.join(destination, file));
    fs.rmdirSync(destination);
  });
  execFileSync(process.execPath, [path.join(root, 'scripts', 'export-hsk1.cjs'), destination], { cwd: root });
  const rows = fs.readFileSync(path.join(destination, 'Curriculum-HSK1-rows.tsv'), 'utf8').trimEnd().split(/\r?\n/).map(line => line.split('\t'));
  const gas = backend();
  assert.equal(rows.length, 30);
  for (const [index, row] of rows.entries()) {
    assert.equal(row.length, 8);
    assert.equal(Number(row[1]), lessons[index].day);
    assert.deepEqual(plain(gas.parseVocab_(row[5])), lessons[index].vocab, `day ${row[1]} must preserve all words, Pinyin and meanings`);
  }
});

test('legacy foundation vocabulary still round-trips for all thirty seed lessons', () => {
  const gas = backend();
  const seed = plain(gas.getSeedCurriculum_());
  assert.equal(seed.length, 30);
  for (const lesson of seed) {
    const cell = lesson.vocab.map(word => word.join('|')).join(';');
    assert.deepEqual(plain(gas.parseVocab_(cell)), lesson.vocab, `legacy day ${lesson.day}`);
  }
  assert.deepEqual(plain(gas.parseVocab_('')), []);
  assert.deepEqual(plain(gas.parseVocab_(null)), []);
});

test('vocabulary preserves meanings with semicolons while accepting fullwidth and newline record separators', () => {
  const gas = backend();
  const cell = ' 您 ｜ nín ｜ ngài; ông/bà (kính ngữ) ； 我们 | wǒmen | chúng tôi； chúng ta\r\n在|zài|ở; tại; đang\n家｜jiā｜nhà; gia đình';
  assert.deepEqual(plain(gas.parseVocab_(cell)), [
    ['您', 'nín', 'ngài; ông/bà (kính ngữ)'],
    ['我们', 'wǒmen', 'chúng tôi； chúng ta'],
    ['在', 'zài', 'ở; tại; đang'],
    ['家', 'jiā', 'nhà; gia đình']
  ]);
});

test('all 30 authored lessons survive Apps Script parsing and Sheets row serialization', () => {
  const gas = backend();
  assert.equal(lessons.length, 30);
  for (const lesson of lessons) {
    const cell = JSON.stringify(lesson.content);
    assert.ok(cell.length <= 48000, `day ${lesson.day} exceeds Google Sheets cell allowance`);
    const parsed = plain(gas.parseLessonContent_(cell));
    assert.deepEqual(parsed, lesson.content, `day ${lesson.day} content must round-trip without dropping quizzes`);
    const row = [course.id, String(lesson.day), String(lesson.week), lesson.title, lesson.objective,
      lesson.vocab.map(word => word.join('|')).join(';'), lesson.practice.prompt + '|' + lesson.practice.answer + '|' + lesson.practice.pinyin, cell];
    assert.equal(row.length, 8);
    assert.equal(row[7], cell);
  }
});

test('every authored lesson quiz remains complete when the frontend builds its scoped assessment', () => {
  const gas = backend();
  const curriculum = lessons.map(lesson => ({ ...lesson, content: plain(gas.parseLessonContent_(JSON.stringify(lesson.content))) }));
  for (const lesson of curriculum) {
    const quiz = Learning.buildQuiz({ curriculum, progress: [], day: lesson.day, courseId: course.id, source: lesson.content.kind === 'mock' ? 'mock' : 'lesson', mockDay: lesson.day });
    assert.equal(quiz.questions.length, lesson.content.quiz.length, `day ${lesson.day} quiz count`);
    assert.equal(quiz.questions.filter(q => q.kind === 'listening').length, lesson.content.quiz.filter(q => q.kind === 'listening').length, `day ${lesson.day} listening count`);
    for (const question of quiz.questions) {
      const correct = question.options[question.answer];
      const preserved = lesson.content.quiz.some(original => original.kind === question.kind && original.prompt === question.prompt &&
        (original.audio || '') === question.audio && original.answer >= 0 && original.answer < original.options.length &&
        new Set(original.options).size === new Set(question.options).size && original.options.slice().sort().join('\n') === question.options.slice().sort().join('\n') &&
        original.options[original.answer] === correct);
      assert.ok(preserved, `day ${lesson.day} correct option remains intact for ${question.prompt}`);
    }
  }
});

test('representative 30-day curriculum bootstrap stays under the cross-frame response ceiling', () => {
  const gas = backend();
  const curriculum = lessons.map(lesson => ({ ...lesson, content: plain(gas.parseLessonContent_(JSON.stringify(lesson.content))) }));
  const payload = {
    username: 'learner', profile: { learnerName: 'Học viên', dailyGoal: '60' },
    courses: [{ id: course.id, name: course.name, description: course.description, total: 30, done: 0 }],
    courseId: course.id, totalDays: 30, curriculum, progress: [], quizzes: [], vocabulary: [], reviews: [], history: []
  };
  const bytes = Buffer.byteLength(JSON.stringify(payload), 'utf8');
  assert.ok(bytes < 4 * 1024 * 1024, `representative bootstrap is ${bytes} bytes; bridge limit is 4 MiB`);
});
