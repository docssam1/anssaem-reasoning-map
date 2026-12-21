import assert from 'node:assert/strict';
import {fieldData,fieldsRows} from '../site/fields_lessons.js';
import {fieldPool} from '../site/fields_bank.js';

const paper=fieldsRows.filter(r=>r.volume==='middle'&&(+r.page<20||[94,95].includes(+r.page)));
assert.equal(paper.length,23);
let count=0;
const standard={m12a:'3조각',m13b:'삼각형 4개',m15a:'6조각',m17a:'㉡',m17b:'삼각형 8개, 사각형 4개',m18a:'8개',m18b:'16개',m19a:'1',m95a:'4조각',m95b:'삼각형 4개'};
const numeric=s=>[...s.matchAll(/<text [^>]*>(\d+)<\/text>/g)].map(m=>+m[1]);
const displays=new Set();
for(const r of paper){
  const {code}=r,lesson=fieldData('/api/lesson',r);
  const figures=[fieldData('/api/item',r).visual,...lesson.inkSteps.map(s=>s.figure)];
  assert.equal(new Set(figures).size,4,code);
  for(const s of figures)assert.doesNotMatch(s,/<image|data:image|assets\//);
  if(standard[code])assert.equal(lesson.answer,standard[code]);
  for(const level of ['easy','same','hard'])for(const v of fieldPool(r,level)){
    count++;
    const {prompt,answer,solution,visual,solpic}=v;
    assert(!displays.has(prompt+visual)); displays.add(prompt+visual);
    assert.equal(v.kind,'유사문제');
    assert.doesNotMatch(visual+solpic,/<image|data:image|undefined|NaN/);
    assert.notEqual(visual,solpic);
    assert.equal(prompt.includes('구멍'),r.prompt.includes('구멍'),code);
    if(/자른|잘랐|잘라|자르면|자릅니다/.test(r.prompt))assert.match(prompt,/자른|잘랐|잘라|자르면|자릅니다/);
    if(code==='m18b'||code==='m16b'){
      const holes=(visual.match(/<circle /g)||[]).length;
      const expected=holes*(code==='m18b'?8:4);
      assert.equal(answer,expected+'개');
      assert.equal((solpic.match(/<circle /g)||[]).length,expected+holes);
    }
    if(code==='m19a'){
      const [a,b,c,d]=numeric(visual);
      const [,first,second]=visual.match(/① (왼쪽|오른쪽).*② (왼쪽|오른쪽)/);
      const folded=first==='오른쪽'?[[a,d],[b,c]]:[[c,b],[d,a]];
      assert.equal(answer,String(folded[second==='왼쪽'?0:1].reverse().at(-1)));
    }
    if(['m12a','m15a','m95a','m18a'].includes(code)){
      const lines=visual.match(/d="([^"]+)" stroke="#d24b32"/)?.[1];
      const pieces=code==='m12a'?2*lines.split('V').length-1:code==='m18a'?8:code==='m95a'?4:6;
      assert.equal(parseInt(answer),pieces);
      assert.deepEqual(numeric(solpic),Array.from({length:pieces},(_,i)=>i+1));
    }
    if(['m13b','m17b','m95b'].includes(code)){
      const cut=visual.match(/d="([^"]+)" stroke="#d24b32"/)[1];
      const centre=cut.includes('M0 0L50 50');
      const corner=cut.match(/M0 (\d+)L\d+ 0/);
      if(!centre)assert.equal(answer,'삼각형 4개, 사각형 1개');
      else if(!corner)assert.equal(answer,'삼각형 4개');
      else assert.equal(answer,'삼각형 8개, '+(+corner[1]===50?'사':'오')+'각형 4개');
    }
    if(code==='m17a'){
      const columns=visual.split(/>㉠<|>㉡<|>㉢<|>㉣</).slice(1);
      const wrong=columns.findIndex(col=>/M0 \d+L\d+ 50M\d+ 0L50/.test(col));
      assert.equal(answer,'㉠㉡㉢㉣'[wrong]);
    }
    assert(solution.length>10);
  }
}
console.log(paper.length,'paper tasks,',count,'practice variants');
