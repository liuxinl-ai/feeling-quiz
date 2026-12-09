import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import '../web/quiz-data.js';
const Q = globalThis.FeelingQuiz;

test('all twelve approved types, 36 scenarios and six real choices are retained', () => {
  assert.deepEqual(Q.types.map(t => t.name), ['重力系','浮力系','电波系','深海系','月光系','地雷系','郁娇系','傲沉系','清醒系','守护系','依赖系','轻浮系']);
  assert.equal(Q.questions.length, 36);
  assert.ok(Q.questions.every(q => q.options.length === 6));
});

test('many answer patterns produce one highest type and exactly 100.0%', () => {
  // Deterministic PRNG keeps regressions reproducible.
  let state = 16384, ties = 0;
  for (let n = 0; n < 2500; n++) {
    const answers = Array.from({ length: 36 }, () => { state = (Math.imul(1664525, state) + 1013904223) >>> 0; return state % 6; });
    const result = Q.calculate(answers);
    assert.ok(result.primary.score > result.ranked[1].score);
    assert.equal(result.primary.id, result.ranked[0].id);
    assert.equal(result.ranked.reduce((sum, t) => sum + Math.round(t.percent * 10), 0), 1000);
    assert.deepEqual(Q.calculate(answers), result);
    if (result.decisionBonusUsed) ties++;
  }
  assert.ok(ties > 0, 'include raw-score ties');
});

test('browser and server use byte-identical scoring data', async () => {
  assert.deepEqual(await readFile(new URL('../web/quiz-data.js', import.meta.url)), await readFile(new URL('../supabase/functions/quiz-reports/quiz-data.js', import.meta.url)));
});

test('invalid choices cannot be scored', () => {
  for (const value of [null, -1, 6, '1', 0.5, NaN, undefined]) assert.equal(Q.isValidAnswer(0, value), false);
});
