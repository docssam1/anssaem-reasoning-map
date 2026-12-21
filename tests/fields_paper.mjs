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
  if(['m1','m11b','m12a','m13a','m13b','m16a','m16b','m17a','m17b','m18a','m18b','m19b','m94b','m95b'].includes(code)){
    for(const [idx,svg] of figures.entries()){
      assert.equal(svg.split('<g>')[0],figures[0].split('<g>')[0],code);
      const layers=[...svg.matchAll(/class="fb-unfold-(\d)"/g)].map(m=>+m[1]);
      assert.deepEqual([...new Set(layers)].sort(),[1,2,3].slice(0,idx),code);
    }
  }
  if(code==='m16a'){
    assert.match(figures[0],/M0 50H100.*M50 25V75/);
    assert.match(figures[2],/translate\(100 0\) scale\(-1 1\)/);
    assert.doesNotMatch(figures[2],/translate\(0 100\) scale\(1 -1\)/);
    assert.match(figures[3],/translate\(0 100\) scale\(1 -1\)/);
    assert.match(figures[3],/M0 0H100V25H75V75H100V100H0V75H25V25H0Z/);
    assert.match(lesson.inkSteps[1].text,/왼쪽/);
    assert.match(lesson.inkSteps[2].text,/위로/);
  }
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
      // Original holes and the overlay on the folded panel, then each
      // intermediate doubling and a separate final answer.
      const ink=solpic.split(/class="fb-unfold-\d">/).slice(1);
      const marks=ink.map(x=>(x.match(/<circle /g)||[]).length).filter(Boolean);
      assert.deepEqual(marks,code==='m18b'?[8,4,2,1,8].map(x=>x*holes):[4,2,1,4].map(x=>x*holes));
      assert.equal(marks.at(-1),expected);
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
