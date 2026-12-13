'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {lessons} = require('../data/hsk6-180.json');
const mocks = lessons.filter(l => l.content.kind === 'mock');
const oldQuestions = lessons.filter(l => l.content.kind === 'lesson').flatMap(l=>l.content.quiz);

test('HSK6 timed questions are self-contained and do not disclose the listening material', () => {
  const unitAudio = new Set(oldQuestions.map(q=>q.audio).filter(Boolean));
  const seen = new Set();
  for (const {content,practice} of mocks) {
    const visible = JSON.stringify([content.dialogue,content.grammar,content.exercises,practice]);
    for (const q of content.quiz) {
      if (q.kind === 'listening') {
        assert.ok(!unitAudio.has(q.audio), 'lesson audio repeated in exam');
        assert.ok(!visible.includes(q.audio), 'audio text in visible pre-exam material');
      } else {
        assert.match(q.prompt,/^阅读材料：.{55,} 问题：.+/u);
        assert.doesNotMatch(q.prompt,/材料见本组|见上一题/u);
      }
      const key = (q.audio || '') + q.prompt;
      assert.ok(!seen.has(key), 'repeated question: '+key);
      seen.add(key);
      assert.doesNotMatch(q.explanation,/…$/u);
    }
  }
});
test('HSK6 mocks offer six distinct prompts and include the text to summarize', () => {
  const writing=mocks.flatMap(l=>l.content.exercises);
  assert.equal(new Set(writing.map(e=>e.prompt)).size,6);
  for (const {content} of mocks) {
    assert.deepEqual(content.dialogue,[]);
    assert.match(content.exercises[0].prompt,/材料：.{35,}/u);
    assert.match(content.exercises[1].prompt,/材料：.{35,}/u);
  }
});
