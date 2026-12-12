import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import '../web/quiz-v2.js';
import { newTypes, relatedTypes } from '../content/types-v3.mjs';
import { scenarios } from '../content/scenarios-v3.mjs';

const types = structuredClone(globalThis.FeelingQuizLegacy.types).concat(newTypes);
const ids = types.map(t => t.id);
assert.equal(new Set(ids).size, 20);
assert.equal(scenarios.length, 25);
for (const t of types) for (const field of ['tag','intro','strength','friction','need','phrase','action','measure']) assert.ok(t[field], t.id + ':' + field);
const questions = structuredClone(scenarios);
for (let block = 0; block < 5; block++) {
  const group = questions.slice(block * 5, block * 5 + 5);
  const options = group.flatMap((q, qi) => q.options.map(o => ({ ...o, question: qi })));
  assert.deepEqual(options.map(o => o.primary).sort(), [...ids].sort(), 'all primary types once per block');
  const questionOf = Object.fromEntries(options.map(o => [o.primary, o.question]));
  const owner = new Map();
  function place(index, visited) {
    const o = options[index];
    for (const secondary of relatedTypes[o.primary]) {
      if (questionOf[secondary] === o.question || visited.has(secondary)) continue;
      visited.add(secondary);
      const previous = owner.get(secondary);
      if (previous === undefined || place(previous, visited)) { owner.set(secondary, index); return true; }
    }
    return false;
  }
  for (let i = 0; i < options.length; i++) assert.ok(place(i, new Set()), 'secondary matching failed in block ' + block);
  const secondaryFor = new Map([...owner].map(([id, index]) => [options[index].primary, id]));
  for (const q of group) for (const o of q.options) o.weights = { [o.primary]: 3, [secondaryFor.get(o.primary)]: 1 };
}

// Place the authored choices evenly across A-D. This changes presentation only;
// it never changes the meanings or weights of a choice.
let randomState = 20261212;
const random = () => ((randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0) / 4294967296);
const counts = () => Object.fromEntries(ids.map(id => [id, Array(4).fill(0)]));
let positions = counts();
for (const q of questions) q.options.forEach((o, i) => positions[o.primary][i]++);
const cost = () => Object.values(positions).flat().reduce((sum, n) => sum + n * n, 0);
let currentCost = cost(), bestCost = currentCost, best = structuredClone(questions);
for (let n = 0; n < 100000 && bestCost > 140; n++) {
  const q = questions[Math.floor(random() * 25)], a = Math.floor(random() * 4), b = (a + 1 + Math.floor(random() * 3)) % 4;
  const first = q.options[a].primary, second = q.options[b].primary;
  positions[first][a]--; positions[first][b]++; positions[second][b]--; positions[second][a]++;
  const nextCost = cost(), temperature = Math.max(.08, 1.6 * (1 - n / 100000));
  if (nextCost <= currentCost || random() < Math.exp((currentCost - nextCost) / temperature)) {
    [q.options[a], q.options[b]] = [q.options[b], q.options[a]]; currentCost = nextCost;
    if (nextCost < bestCost) { bestCost = nextCost; best = structuredClone(questions); }
  } else { positions[first][a]++; positions[first][b]--; positions[second][b]++; positions[second][a]--; }
}
assert.equal(bestCost, 140, 'each type appears in all four answer positions');

const runtime = await readFile(new URL('./scoring-runtime.txt', import.meta.url), 'utf8');
const source = `(function(root){\n'use strict';\nconst types=${JSON.stringify(types, null, 2)};\nconst questions=${JSON.stringify(best, null, 2)};\n${runtime}\n})(typeof globalThis!=='undefined'?globalThis:this);\n`;
await writeFile(new URL('../web/quiz-data.js', import.meta.url), source);
console.log('Generated v3: 20 types, 25 scenarios × 4 choices; equal primary/secondary opportunities and balanced A-D positions.');
