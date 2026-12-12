'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'apps-script', 'Code.gs'), 'utf8');
const plain = value => JSON.parse(JSON.stringify(value));
const legacyHeaders = ['courseId', 'day', 'week', 'title', 'objective', 'vocab', 'practice'];

function sheetFixture(initial = []) {
  const cells = initial.map(row => row.slice());
  const writes = [];
  return {
    cells, writes,
    getLastRow: () => cells.length,
    getLastColumn: () => cells.reduce((max, row) => Math.max(max, row.length), 0),
    getMaxRows: () => Math.max(1000, cells.length),
    setFrozenRows() {},
    appendRow(row) { cells.push(Array.from(row)); writes.push('append'); },
    getRange(row, col, rows, cols) {
      const range = {
        getDisplayValues() {
          return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => String(cells[row + r - 1]?.[col + c - 1] ?? '')));
        },
        setValues(values) {
          assert.equal(values.length, rows);
          assert.ok(values.every(value => value.length === cols), 'Sheets requires a rectangular range');
          values.forEach((value, r) => {
            cells[row + r - 1] ||= [];
            value.forEach((cell, c) => { cells[row + r - 1][col + c - 1] = cell; });
          });
          writes.push({ row, col, rows, cols });
          return range;
        },
        setFontWeight() { return range; }, setBackground() { return range; },
        setFontColor() { return range; }, setNumberFormat() { return range; }
      };
      return range;
    }
  };
}

function backend(sheets = {}) {
  const spreadsheet = {
    getSheetByName: name => sheets[name] || null,
    insertSheet(name) { return sheets[name] = sheetFixture(); }
  };
  const context = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'test-only-sheet' }) },
    SpreadsheetApp: { openById: () => spreadsheet },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) }
  });
  vm.runInContext(source, context);
  return context;
}

const content = {
  minutes: 60, kind: 'lesson',
  grammar: [{ pattern: 'A 是 B', explanation: 'Dùng 是 để giới thiệu.', example: '我是学生。', pinyin: 'Wǒ shì xuésheng.', meaning: 'Tôi là học sinh.' }],
  dialogue: [{ zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?' }],
  exercises: [{ prompt: 'Viết: Tôi là học sinh.', answer: '我是学生。', alternatives: ['我是学生'], pinyin: 'Wǒ shì xuésheng.', explanation: 'Chủ ngữ + 是 + danh từ.' }],
  quiz: [{ kind: 'listening', prompt: 'Chọn nghĩa đúng.', audio: '我是学生。', options: ['Tôi là học sinh.', 'Tôi là bác sĩ.'], answer: 0, explanation: '学生 là học sinh.' }],
  reviewDays: [1, 3, 7], tasks: ['Nghe và nhắc lại 3 lần.']
};

test('curriculum keeps legacy lessons readable and returns only the selected course content', () => {
  const gas = backend();
  const rows = [
    { courseId: 'old', day: '1', week: 'Một', title: 'Bài cũ', objective: 'Chào hỏi', vocab: '你好|nǐ hǎo|Xin chào', practice: 'Chào?|你好|nǐ hǎo' },
    { courseId: 'hsk1', day: '2', title: 'Giới thiệu', vocab: '我|wǒ|Tôi', content: JSON.stringify(content) },
    { courseId: 'hsk1', day: '1', title: 'Bắt đầu', content: '' }
  ];
  const legacy = plain(gas.getCurriculumFor_('old', rows));
  assert.equal(legacy.length, 1);
  assert.equal(legacy[0].content, null);
  assert.deepEqual(legacy[0].vocab, [['你好', 'nǐ hǎo', 'Xin chào']]);
  assert.deepEqual(legacy[0].practice, { prompt: 'Chào?', answer: '你好', pinyin: 'nǐ hǎo' });
  const hsk = plain(gas.getCurriculumFor_('hsk1', rows));
  assert.deepEqual(hsk.map(row => row.day), [1, 2]);
  assert.equal(hsk[0].content, null);
  assert.deepEqual(hsk[1].content, content);
});

test('lesson content accepts bounded structured JSON and normalizes omitted optional lists', () => {
  const gas = backend();
  assert.equal(typeof gas.parseLessonContent_, 'function');
  assert.deepEqual(plain(gas.parseLessonContent_(JSON.stringify(content))), content);
  assert.deepEqual(plain(gas.parseLessonContent_('{"minutes":45,"kind":"review"}')), {
    minutes: 45, kind: 'review', grammar: [], dialogue: [], exercises: [], quiz: [], reviewDays: [], tasks: []
  });
  assert.equal(gas.parseLessonContent_('{"minutes":60,"kind":"mock"}').kind, 'mock');
});

test('lesson content rejects malformed, null, excessive or mistyped data without evaluating it', () => {
  const gas = backend();
  assert.equal(typeof gas.parseLessonContent_, 'function');
  const invalid = [undefined, null, '', ' ', 'null', '[]', 'true', '42', '{}', '{broken', '(function(){return {minutes:60,kind:"lesson"};})()',
    JSON.stringify({ ...content, minutes: 0 }), JSON.stringify({ ...content, minutes: 601 }),
    JSON.stringify({ ...content, kind: 'unknown' }), JSON.stringify({ ...content, tasks: 'read' }),
    JSON.stringify({ ...content, dialogue: [{ zh: '你好', py: 5, vi: 'Xin chào' }] }),
    JSON.stringify({ ...content, grammar: [null] }), JSON.stringify({ ...content, exercises: [{ ...content.exercises[0], alternatives: [9] }] }),
    JSON.stringify({ ...content, quiz: [{ ...content.quiz[0], answer: 2 }] }),
    JSON.stringify({ ...content, quiz: [{ ...content.quiz[0], answer: 0.5 }] }),
    JSON.stringify({ ...content, reviewDays: [0] }), JSON.stringify({ ...content, reviewDays: [1.5] }),
    JSON.stringify({ ...content, tasks: ['x'.repeat(48001)] }), JSON.stringify({ ...content, quiz: Array(101).fill(content.quiz[0]) }),
    '{"minutes":60,"kind":"lesson","__proto__":{"polluted":true}}'
  ];
  for (const value of invalid) assert.equal(gas.parseLessonContent_(value), null, 'invalid input should fall back to legacy content');
});

test('open paragraph writing accepts an empty model answer while guided exercises still require one', () => {
  const gas = backend();
  const essay = { prompt: 'Tự đánh giá đoạn văn: Viết 100 chữ Hán về một lần thay đổi kế hoạch.', answer: '', pinyin: '', explanation: 'Tự đối chiếu nội dung và mạch lạc; không chấm tự động.' };
  const lesson = { ...content, exercises: [content.exercises[0], essay] };
  assert.deepEqual(plain(gas.parseLessonContent_(JSON.stringify(lesson))), lesson);
  for (const invalid of [
    { ...essay, prompt: 'Dịch: Tôi là học sinh.' },
    { ...essay, answer: null },
    { ...essay, answer: undefined },
    { ...essay, prompt: 'Tự đánh giá đoạn văn' }
  ]) assert.equal(gas.parseLessonContent_(JSON.stringify({ ...content, exercises: [invalid] })), null);
});

test('migrating a seven-column curriculum appends content without changing existing cells', () => {
  const original = [legacyHeaders, ['old', '1', 'Một', 'Bài hiện có', 'Giữ nguyên', '我|wǒ|Tôi', 'Câu?|我|wǒ']];
  const sheet = sheetFixture(original);
  const gas = backend({ Curriculum: sheet });
  const rows = plain(gas.readAll_('Curriculum'));
  assert.deepEqual(sheet.cells.map(row => row.slice(0, 7)), original);
  assert.equal(sheet.cells[0][7], 'content');
  assert.equal(rows[0].content, '');
  assert.ok(sheet.writes.every(write => typeof write === 'object' && write.row === 1 && write.col === 8));
});

test('eight-column curriculum reads content without writing or moving existing data', () => {
  const original = [[...legacyHeaders, 'content'], ['hsk1', '1', 'Một', 'Bài mới', 'Giới thiệu', '', '', JSON.stringify(content)]];
  const sheet = sheetFixture(original);
  const gas = backend({ Curriculum: sheet });
  assert.deepEqual(plain(gas.getCurriculumFor_('hsk1', gas.readAll_('Curriculum')))[0].content, content);
  assert.deepEqual(sheet.cells, original);
  assert.deepEqual(sheet.writes, []);
});

test('unexpected curriculum headers fail before any write', () => {
  for (const headers of [
    ['day', 'courseId', ...legacyHeaders.slice(2)],
    [...legacyHeaders, 'teacher-notes'],
    [...legacyHeaders, 'content', 'unmapped']
  ]) {
    const original = [headers, ['old', '1', 'Một', 'Bài cũ', '', '', '', 'keep', 'also keep'].slice(0, headers.length)];
    const sheet = sheetFixture(original);
    const gas = backend({ Curriculum: sheet });
    assert.throws(() => gas.readAll_('Curriculum'), /Cấu trúc.*Curriculum/);
    assert.deepEqual(sheet.cells, original);
    assert.deepEqual(sheet.writes, []);
  }
});

test('first-run seed creates rectangular eight-column curriculum without replacing populated sheets', () => {
  const sheets = {};
  const gas = backend(sheets);
  gas.seedIfEmpty_();
  assert.equal(sheets.Curriculum.cells.length, 31);
  assert.ok(sheets.Curriculum.cells.every(row => row.length === 8));
  assert.equal(sheets.Curriculum.cells[0][7], 'content');
  assert.ok(sheets.Curriculum.cells.slice(1).every(row => row[7] === ''));
  sheets.Curriculum.cells[1][3] = 'Tên mới do chủ sở hữu sửa';
  const before = JSON.stringify(sheets.Curriculum.cells);
  gas.seedIfEmpty_();
  assert.equal(JSON.stringify(sheets.Curriculum.cells), before);
});

function quizBackend() {
  const gas = backend();
  // Keep save, locking, row serialization and readback real; isolate auth and time.
  gas.requireUser_ = () => 'learner-one';
  gas.now_ = () => '2026-12-11 12:00:00';
  return gas;
}

test('saving a mixed listening and reading result preserves both sections and its source on readback', () => {
  const gas = quizBackend();
  const result = gas.saveQuizResult('test-session', {
    day: 29, score: 75, total: 100, courseId: 'hsk1-30',
    details: '30/40; nghe 16/20; đọc 14/20; nguồn mock'
  });
  assert.deepEqual(plain(result), { ok: true });
  assert.deepEqual(plain(gas.mine_('Quizzes', 'learner-one')), [{
    time: '2026-12-11 12:00:00', day: '29', score: '75', total: '100',
    details: 'Đúng 30/40; nghe 16/20; đọc 14/20; nguồn mock câu',
    courseId: 'hsk1-30', userId: 'learner-one'
  }]);
});

test('saving quiz details retains a bounded summary when the caller sends excessive text', () => {
  const gas = quizBackend();
  gas.saveQuizResult('test-session', {
    day: 1, score: 100, courseId: 'hsk1-30', details: 'a'.repeat(400)
  });
  const [saved] = plain(gas.mine_('Quizzes', 'learner-one'));
  assert.equal(saved.details, 'Đúng ' + 'a'.repeat(300) + ' câu');
});

test('saving a legacy short quiz summary keeps its existing display text', () => {
  const gas = quizBackend();
  gas.saveQuizResult('test-session', {
    day: 1, score: 60, courseId: 'foundation-30', details: '12/20'
  });
  const [saved] = plain(gas.mine_('Quizzes', 'learner-one'));
  assert.equal(saved.details, 'Đúng 12/20 câu');
});
