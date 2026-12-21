import assert from 'node:assert/strict';
import {capacity,numbered} from '../site/number_variants.js';
import {variants} from '../site/public_variants.js';
const ids=['b976e6f588f733a73f','415841070d40182575','5d27f45b4d3b681e4b','618b3de23c16d22f37','013d0e08c4883bc62a','c5cd8f5d7f2cd20c71','ad4d3427e445197652'];
const seen=new Set(),refs=new Set();
function check(item,index){
  const {prompt,answer,solution,ref}=item;
  assert.match(ref,/^[a-f0-9]{24}$/);
  assert(!seen.has(prompt)&&!refs.has(ref));
  seen.add(prompt);refs.add(ref);
  assert.doesNotMatch(prompt,/undefined|NaN|요[.?]|\(으\)/);
  assert(solution.length>30&&!/undefined|NaN/.test(solution));
  const [a,b,c,d,e,f]=prompt.replace(/(?<=\d),(?=\d)/g,'').match(/\d+/g).map(Number);
  const [x,y]=answer.match(/\d+/g).map(Number);
  // Independently reconstruct the given conditions from the printed exercise.
  switch(index){
  case 0:case 1:
    assert(x>0&&x<c&&b>a);assert.equal(a*x+b*(c-x),d);
    if(index===1)assert.equal(x+y,c);
    assert(solution.includes(`${d}−${a*c}=${d-a*c}`));break;
  case 2:{
    const days=new Date(2025,a,0).getDate();
    assert(x>0&&x<days&&c>b);assert.equal((days-x)*b+x*c,d);
    assert(solution.includes(`${b}×${days}=${b*days}`));break;
  }
  case 3:
    assert(x>1&&x<=30&&d>c);assert.equal(b*((x-1)*c+(31-x)*d),f);
    assert(solution.includes(`30−${31-x}+1=${x}`));break;
  case 4:
    assert.equal(a,c);assert.equal(d-c,b);assert.equal(e-d,b);
    assert.equal(a+b*(x-1),f);assert(solution.includes(`${x-1}+1=${x}`));break;
  case 5:
    assert(x>0&&e>0);assert.equal((x*a+b)/c-d,e);assert(solution.includes(`${x*a}÷${a}=${x}`));break;
  case 6:{
    const count=b/(x-a);
    assert(Number.isInteger(count)&&count>0);assert.equal((c-x)*count,d);
    assert(solution.includes(`${a}+${x-a}=${x}`));break;
  }}
}
for(const [i,id] of ids.entries()){
  for(let j=0;j<capacity(id);j++)check(numbered(id,j),i);
  assert.equal(numbered(id,capacity(id)),null);
  console.log(id,capacity(id));
}
assert(seen.size>300000);
console.log('unique prompts with recomputed answers',seen.size);
const rows=id=>['easy','same','hard'].flatMap((tier,i)=>[1,2,3].map(k=>({tier,source:id,ref:id+(k+i*10).toString().padStart(6,'0'),prompt:tier})));
const options={ids,seed:'76ad19e0e2d7214f',level:'same',generate:true};
const students=await variants(options,rows);
const selected=students.map(s=>s.ref);
for(const s of students){
  assert(!('answer' in s||'solution' in s));assert(seen.has(s.prompt));
}
for(const lookup of [{...options,key:true},{ids,level:'same',refs:selected,key:true}]){
  const keys=await variants(lookup,rows);
  keys.forEach((k,i)=>{
    assert.equal(k.ref,selected[i]);assert.equal(k.prompt,students[i].prompt);
    assert.equal(k.solution,numbered(ids[i],parseInt(k.ref.slice(-5),16)).solution);
  });
}
const swaps=await variants({...options,skip:selected},rows);
swaps.forEach((s,i)=>assert.notEqual(s.prompt,students[i].prompt));
for(const level of ['easy','hard']){
  const draws=await variants({...options,level},rows);
  draws.forEach((q,i)=>{
    if([1,2,3].includes(i)){
      assert.equal(q.ref.slice(0,19),ids[i]+(level==='easy'?'d':'f'));
      assert(q.prompt.length>20 && q.canSwap);
    }else assert.equal(q.prompt,level);
  });
  assert((await variants({...options,level,generate:false},rows)).every(i=>i.prompt===level));
  await assert.rejects(variants({ids,level,refs:selected},rows));
}
