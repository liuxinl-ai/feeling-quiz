import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import '../web/quiz-data.js';
import '../web/quiz-v2.js';
const Q=globalThis.FeelingQuiz, legacy=globalThis.FeelingQuizLegacy;
let seed=20261212;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%4;

test('20 approved types, 25 ordinary scenarios, exactly 4 choices each',()=>{
  assert.deepEqual(Q.types.map(t=>t.name),['重力系','浮力系','电波系','深海系','月光系','地雷系','郁娇系','傲沉系','清醒系','守护系','依赖系','轻浮系','病娇系','控制系','残念系','三无系','反差系','傲娇系','天然系','暴娇系']);
  assert.equal(Q.version,3);assert.equal(Q.questions.length,25);
  assert.equal(new Set(Q.questions.map(q=>q.id)).size,25);
  for(const q of Q.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.text)).size,4);assert.ok(q.options.every(o=>o.text.length>=12&&o.text.length<90));}
});

test('equal primary/secondary opportunities in every five-question block and balanced A-D positions',()=>{
  const positions=Object.fromEntries(Q.types.map(t=>[t.id,Array(4).fill(0)]));
  for(let block=0;block<5;block++){
    const primary={},secondary={},primaryQuestion={},secondaryQuestion={};
    Q.questions.slice(block*5,block*5+5).forEach((q,qi)=>q.options.forEach((o,position)=>{
      assert.equal(o.weights[o.primary],3);assert.equal(Object.keys(o.weights).length,2);
      const extra=Object.keys(o.weights).find(id=>id!==o.primary);assert.equal(o.weights[extra],1);
      primary[o.primary]=(primary[o.primary]||0)+1;secondary[extra]=(secondary[extra]||0)+1;
      primaryQuestion[o.primary]=qi;secondaryQuestion[extra]=qi;positions[o.primary][position]++;
    }));
    for(const t of Q.types){assert.equal(primary[t.id],1);assert.equal(secondary[t.id],1);assert.notEqual(primaryQuestion[t.id],secondaryQuestion[t.id]);}
  }
  for(const t of Q.types)assert.deepEqual(positions[t.id].sort(),[1,1,1,2]);
});

test('each type is reachable as a unique main type',()=>{
  for(const target of Q.types){
    let witness=null;
    for(let attempt=0;attempt<1000&&!witness;attempt++){
      const answers=Q.questions.map(q=>{
        const best=Math.max(...q.options.map(o=>o.weights[target.id]||0));
        return best?q.options.findIndex(o=>(o.weights[target.id]||0)===best):random();
      });
      const report=Q.calculate(answers);if(report.primary.id===target.id)witness=report;
    }
    assert.ok(witness,'unreachable main type: '+target.name);assert.notEqual(witness.primary.id,witness.secondary.id);
  }
});

test('5000 varied profiles: unique main, distinct auxiliary, 20 percentages totaling 100.0%',()=>{
  let ties=0;const winners=new Set();
  for(let n=0;n<5000;n++){
    const answers=Array.from({length:25},random),r=Q.calculate(answers);winners.add(r.primary.id);
    assert.equal(r.ranked.length,20);assert.ok(r.primary.score>r.secondary.score);assert.equal(r.primary.id,r.ranked[0].id);assert.equal(r.secondary.id,r.ranked[1].id);
    assert.equal(r.ranked.reduce((s,t)=>s+Math.round(t.percent*10),0),1000);
    assert.equal(r.ranked.reduce((s,t)=>s+t.raw,0),100);
    if(r.decisionBonusUsed)ties++;if(n<20)assert.deepEqual(Q.calculate(answers),r);
  }
  assert.ok(ties>0);assert.equal(winners.size,20);
});

test('browser and backend current/legacy scoring stay byte-identical',async()=>{
  for(const name of ['quiz-data.js','quiz-v2.js'])assert.deepEqual(await readFile(new URL('../web/'+name,import.meta.url)),await readFile(new URL('../supabase/functions/quiz-reports/'+name,import.meta.url)));
  assert.equal(legacy.version,2);assert.equal(legacy.questions.length,36);assert.equal(legacy.types.length,12);assert.equal(legacy.calculate(Array(36).fill(5)).ranked.length,12);
});

test('reject invalid length, sparse arrays and invalid choice/index values',()=>{
  for(const value of [null,-1,4,'1',.5,NaN,undefined])assert.equal(Q.isValidAnswer(0,value),false);
  for(const index of [-1,25,1.5])assert.equal(Q.isValidAnswer(index,0),false);
  for(const answers of [Array(24).fill(0),Array(36).fill(0),Array(25),Array(25).fill(4)])assert.throws(()=>Q.calculate(answers));
});
