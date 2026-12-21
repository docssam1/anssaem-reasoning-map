import assert from 'node:assert/strict';
import {topics} from '../site/continuous_ids.js';
import {dynamicItem,limit} from '../site/continuous.js';
import {variants} from '../site/public_variants.js';
const nums=s=>(s.match(/[0-9]+/g)||[]).map(Number);
const seq=Array.from({length:12000},(_,j)=>String(j+1));
const digits=seq.join('');
const positions=[0],nonzero=[0];
for(const x of seq){
  positions.push(positions.at(-1)+x.length);
  nonzero.push(nonzero.at(-1)+x.replaceAll('0','').length);
}
const minute=t=>[Math.floor(t/60),t%60];
function lengthAnswer(k,p){
  const [a,b,c,d]=nums(p);
  switch(k){
    case '14c1':return [positions[c]*a];
    case '14c2':return [positions.indexOf(b)];
    case '14t1':case '14t2':return [positions[b]];
    case '14t3':return minute(positions[b]*c+(b-1)*d);
    case '14t4':case '14y1':return [digits.slice(0,positions[b]).replaceAll(String(c),'').length];
    case '14t5':return [positions[b]-1];
    case '14t6':return [nonzero.indexOf(c)];
    case '14t7':return [+digits.slice(b-3,b)];
    case '14y3':case '14t8':return [positions.findIndex(x=>x>=b)];
    case '14y4':return [+digits[c-1]];
    case '14t9':return [+digits[b-1]];
    case '14y2':return minute(positions[b]*1.2-1);
    case '14t10':return [positions.indexOf((d*60+nums(p)[4]+c)/(b+c))];
  }
}
function frequencyAnswer(k,p){
  const args=nums(p);
  if(k==='2y3'){
    const [j,x,y,,b,gap]=args;
    return [[...digits.slice(0,positions[b])].reduce((s,d)=>s+(+d===j?x:y),0)+(gap||0)*(b-1)];
  }
  const [lo,hi]=args.splice(0,2);
  const [first,last]=p.includes('건너뛰었다')?args.splice(0,2):[0,0];
  const f=Array(10).fill(0);
  for(let j=lo;j<=hi;j++){
    if((first<=j&&j<=last)||(p.includes('홀수')&&j%2===0)||(p.includes('짝수')&&j%2))continue;
    for(const d of seq[j-1])f[+d]++;
  }
  const [a,b,c]=args;
  const order=Array.from(f.keys()).sort((x,y)=>f[y]-f[x]);
  const extremes=j=>[...order.filter(d=>f[d]===f[j]),f[j]];
  switch(k){
    case '2t1':case '2t2':case '2y1':return [a,f[a],b,f[b]];
    case '2t4':return [Math.abs(f[1]-f[9])];
    case '2t5':return [Math.max(...f)];
    case '2t6':return order;
    case '2t7':return extremes(order.at(-1));
    case '2t9':return [f.reduce((x,y)=>x+y)-f[a]-f[b]-f[c]];
    case '2t10':{
      const odd=f.filter((_,j)=>j%2);return [Math.max(...odd)-Math.min(...odd)];
    }
    case '2y4':return extremes(order[0]);
    default:return [f[a]];
  }
}
function rectangles(svg,excludeSquares){
  const rows=[],cols=[];
  for(const [s] of svg.matchAll(/<line [^>]+>/g)){
    const [a,b,c,d]=[...s.matchAll(/="(\d+)"/g)].map(x=>+x[1]);
    if(s.startsWith('<line x')&&s.indexOf('y1')<s.indexOf('x2')){
      if(a===c)cols.push([a,b,d]);else rows.push([b,a,c]);
      continue;
    }
    (s.startsWith('<line x')?rows:cols).push([c,a,b]);
  }
  let n=0;
  for(const [l,t,b] of cols)for(const [r,u,v] of cols)if(r>l)
    for(const [y,a,c] of rows)if(y>=Math.max(t,u)&&a<=l&&c>=r)
      for(const [z,g,h] of rows)if(z>y&&z<=Math.min(b,v)&&g<=l&&h>=r&&(!excludeSquares||z-y!==r-l))n++;
  return [n];
}
function quiz(p){
  const [start,right,wrong,n,...tail]=nums(p);
  return Array.from({length:n+1},(_,i)=>i).filter(i=>start+i*right-(n-i)*wrong+(p.includes('참가')?tail[0]:0)===tail[p.includes('참가')?1:0]);
}
let checked=0;
for(const [id,k] of Object.entries(topics)){
  for(const level of ['easy','same','hard']){
    const seen=new Set();
    for(let i=0;i<limit(id);i++){
      const v=dynamicItem(id,level,i),p=v.prompt;
      assert(!seen.has(p+v.visual),k+' '+i+' repeat');seen.add(p+v.visual);
      assert(v.hint&&v.solution&&!/undefined|NaN|Infinity/.test(JSON.stringify(v)));
      const answer=k==='1c2'?quiz(p):k.startsWith('20')?rectangles(v.visual,k!=='20t5'&&level==='hard'):
        k.startsWith('14')?lengthAnswer(k,p):frequencyAnswer(k,p);
      assert.deepEqual(nums(v.answer),answer,k+' '+p+' '+v.answer);
      checked++;
    }
    const opts={ids:[id],level,generate:true,seed:'abcdef1234567890'};
    const refs=[];
    for(let j=0;j<20;j++){
      const [v]=await variants({...opts,recent:[refs]});
      assert(v.canSwap&&!v.answer&&!v.solution&&!refs.includes(v.ref));
      const [t]=await variants({...opts,teacher:true,refs:[v.ref]});
      assert(t.prompt===v.prompt&&t.solution&&t.answer);refs.push(v.ref);
    }
  }
}
const id='000000000000000001',base=['1','2','3'].map(n=>({ref:n.repeat(24),prompt:n,tier:'hard',source:id,canSwap:true}));
const extra={...base[0],ref:'4'.repeat(24),prompt:'4',answer:'2',solution:'1+1'};
const args={ids:[id],level:'hard',generate:true,seed:'0123456789abcdef',recent:[base.map(v=>v.ref)]};
const run=overrides=>variants({...args,...overrides},()=>base,null,()=>[extra]);
assert.equal((await run({}))[0].ref,extra.ref);
assert.equal((await run({refs:[extra.ref],key:true}))[0].answer,extra.answer);
assert.equal((await run({skip:[extra.ref]}))[0],null);
await assert.rejects(run({recent:[['x']]}));
console.log('Recomputed from printed questions and SVG edges',checked);

import {shortTopics} from '../site/short_ranges.js';
const results=new Map([['0,0,0',true]]);
function winning(piles){
  const key=piles.slice().sort((a,b)=>a-b).join(',');
  if(results.has(key))return results.get(key);
  for(const [j,x] of piles.entries())for(let a=0;a<x;a++){
    if(!winning(piles.map((y,i)=>i===j?a:y))){results.set(key,true);return true}
  }
  results.set(key,false);return false;
}
let shortCount=0;
for(const [id,k] of Object.entries(shortTopics)){
  for(const tier of ['easy','same','hard']){
    const h=tier==='hard',seen=new Set();
    for(let i=0;i<limit(id);i++){
      const v=dynamicItem(id,tier,i),[a,b,c,d,f]=nums(v.prompt),answer=nums(v.answer);
      assert(!seen.has(v.prompt));seen.add(v.prompt);
      assert(v.hint&&v.solution&&!/NaN|undefined/.test(JSON.stringify(v)));
      if(k==='22t9'){
        const edges=[1,2,11,12,8,9,6,3,7,10,5,4].map(x=>a+(x-1)*c);
        const face=ids=>ids.reduce((sum,j)=>sum+edges[j],0);
        assert.equal(edges[3],b);
        for(const ids of [[0,1,2,3],[4,5,6,7],...[0,1,2,3].map(j=>[j,j+4,j+8,8+(j+1)%4])])assert.equal(face(ids),answer[0]);
        if(h)assert.equal(answer[1],face([8,9,10,11]));
      }else if(k==='22t2'){
        const x=[...v.solpic.matchAll(/>(\d+)<\/text>/g)].map(m=>+m[1]);
        assert.deepEqual([...x].sort((x,y)=>x-y),Array.from({length:9},(_,j)=>a+j*c));
        for(const j of [0,3,6])assert.equal(x[j]+x[j+1]+x[j+2]+x[(j+3)%9],d);
        assert.equal(x[0]+x[3]+x[6],answer[0]);
        if(h)assert.equal(answer[1],x.reduce((a,b)=>a+b)-answer[0]);
      }else if(k==='29y3'){
        const times=[];
        for(let t=1;t<660;t++){
          const diff=Math.abs(60*a-t);
          if(Math.min(diff,720-diff)===2*c)times.push(a+'시 '+Math.floor(t/11)+(t%11?' '+t%11+'/11':'')+'분');
        }
        assert.equal(v.answer,times.join(', ')+(h?' / '+(c-5.5*d)+'°':''));
      }else if(k==='35t5'){
        const ages=Array.from({length:99},(_,i)=>i+1).filter(x=>2*(x+c)===a*b*x+c);
        assert.deepEqual(ages,[answer[0]]);
        if(h)assert.equal(answer[1],3*b*answer[0]+2*c);
      }else if(k==='11y1'){
        const days='일월화수목금토',month=c;
        let year=1990;
        while([0,3].includes(year%4)||days[new Date(Date.UTC(year,0,1)).getUTCDay()]!==v.prompt.match(/올해 (.)요일/)[1])year++;
        const week=plus=>days[new Date(Date.UTC(year+1,month,plus)).getUTCDay()]+'요일';
        assert.equal(v.answer,week(0)+(h?' / '+week(d):''));
      }else if(k==='34c2'){
        assert.equal(v.answer[0],winning([a,b,c])?'갑':'을');
        if(h)assert(!winning([a,0,c-answer[0]]));
      }else{
        const piles=[a,b,c],j='㉠㉡㉢'.indexOf(v.prompt.match(/갑이 (.)에서/)[1]);
        piles[j]-=d;
        assert(winning(piles));
        piles['㉠㉡㉢'.indexOf(v.answer[0])]-=answer[0];
        assert.deepEqual(piles,[1,1,1]);assert(!winning(piles));
      }
      shortCount++;
    }
  }
}
console.log('Short families, including independent game-tree search',shortCount);
