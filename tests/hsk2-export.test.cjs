'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const exporter = require('../scripts/export-hsk2.cjs');

function runExport(destination) {
  return spawnSync(process.execPath, [path.join(root, 'scripts/export-hsk2.cjs'), destination], {
    cwd: root,
    encoding: 'utf8'
  });
}

test('HSK2 exporter writes the five checked deliverables with one course and 60 eight-column lessons', t => {
  const destination = fs.mkdtempSync(path.join(os.tmpdir(), 'hsk2-export-'));
  t.after(() => fs.rmSync(destination, { recursive: true, force: true }));

  const result = runExport(destination);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const files = [
    'Courses-HSK2-row.tsv',
    'Curriculum-HSK2-rows.tsv',
    'Curriculum-HSK2.tsv',
    'HSK2-60-ngay.json',
    'Lo-trinh-HSK2-60-ngay.md'
  ];
  for (const [name, expected] of exporter.buildFiles()) {
    assert.equal(fs.readFileSync(path.join(destination, name), 'utf8'), expected, `${name} matches its readback`);
  }
  for (const name of files) assert.ok(fs.existsSync(path.join(destination, name)), `${name} is written`);
  assert.equal(fs.readdirSync(destination).length, files.length);

  const courseRows = fs.readFileSync(path.join(destination, files[0]), 'utf8').split('\r\n');
  const rawRows = fs.readFileSync(path.join(destination, files[1]), 'utf8').split('\r\n');
  const curriculum = fs.readFileSync(path.join(destination, files[2]), 'utf8').split('\r\n');
  assert.equal(courseRows.length, 1);
  assert.equal(courseRows[0].split('\t').length, 4);
  assert.equal(rawRows.length, 60);
  assert.equal(curriculum.length, 61);
  assert.deepEqual(curriculum[0].split('\t'), ['courseId','day','week','title','objective','vocab','practice','content']);

  for (const row of [...courseRows, ...rawRows, ...curriculum]) {
    assert.equal(row.split('\t').length, row === curriculum[0] ? 8 : row === courseRows[0] ? 4 : 8);
    assert.doesNotMatch(row, /[\r\n]/);
  }
  const contentCells = rawRows.map(row => row.split('\t')[7]);
  assert.ok(contentCells.every(cell => cell.length <= 48000));
  assert.ok(contentCells.every(cell => JSON.parse(cell).minutes >= 1));
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(destination, files[3]), 'utf8')).lessons.map(item => item.day),
    Array.from({length: 60}, (_, index) => index + 1));
  assert.match(fs.readFileSync(path.join(destination, files[4]), 'utf8'), /HSK2 trong 60 ngày/u);
});

test('HSK2 exporter rejects TSV formula-leading values and embedded tabs or newlines', () => {
  for (const value of ['=SUM(1,1)', '+1+1', '@SUM(1,1)']) {
    assert.throws(() => exporter.cell(value), /formula/u);
  }
  for (const value of ['a\tb', 'a\nb', 'a\rb']) {
    assert.throws(() => exporter.cell(value), /tab or newline/u);
  }
  assert.equal(exporter.cell('hsk2-60'), 'hsk2-60');
});

test('HSK2 exporter rejects a missing lesson and a content cell over 48,000 characters', () => {
  const course = JSON.parse(fs.readFileSync(path.join(root, 'data/hsk2-60.json'), 'utf8'));
  const shortCourse = structuredClone(course);
  shortCourse.lessons.pop();
  assert.throws(() => exporter.buildFiles(shortCourse), /exactly 60 lessons/u);

  const oversizedCourse = structuredClone(course);
  oversizedCourse.lessons[0].content = { payload: 'x'.repeat(48000) };
  assert.throws(() => exporter.buildFiles(oversizedCourse), /48,000 characters/u);
});
