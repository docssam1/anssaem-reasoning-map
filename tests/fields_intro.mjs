import {checkFirst,checkOriginal} from './intro_first_checks.js';
import assert from 'node:assert/strict';
import {introRows,introVolumes,introById,introData} from '../site/fields_intro.js';
import {introPool} from '../site/intro_pool.js';
import {routesById} from '../site/intro_map.js';
import {search} from '../site/public_search.js';
import {variants} from '../site/public_variants.js';
import {fieldsById} from '../site/fields_lessons.js';
function checkCards(code,visual,answer,original=false){
 if(code!=='8c09'&&code!=='8c10')return;
 const lines=[...visual.matchAll(/>([^<>]+)→\s*(\d+)<\/text>/gu)];
 const equations=answer.split(', ');
 assert.equal(lines.length,code==='8c09'?1:2);
 assert.equal(equations.length,lines.length);
 if(original)assert.deepEqual(lines.map(m=>+m[2]),code==='8c09'?[10]:[11,4]);
 for(const [i,[,cards,target]] of lines.entries()){
  const [lhs,rhs]=equations[i].split('＝');
  assert.match(lhs,/^\d+(?:[＋−]\d+)+$/);
  const terms=[...lhs.matchAll(/([＋−]?)(\d+)/g)];
  const digits=terms.map(m=>m[2]);
  assert.deepEqual(code==='8c09'?digits:digits.sort(),cards.match(/\d+/g));
  assert.equal(terms.reduce((sum,[,op,v])=>sum+(op==='−'?-1:1)*Number(v),0),+target);
  assert.equal(+rhs,+target);
 }
}
const firstItems=new Set();
const ids=new Set(),sources=new Set();
assert.equal(introVolumes.flatMap(v=>v.units).length,24);
assert.equal(introRows.length,introById.size);
const openings=introRows.filter(r=>r.volume==='lower'&&Number(r.page)===7);
assert.deepEqual(openings.map(r=>r.code),['d01','d02']);
assert.deepEqual(openings.map(r=>introData('/api/teacher-key',r).answer.split('처음 수 ').at(-1)),['9','22']);
for(const row of openings)assert.deepEqual(search('필즈 입문 하 7쪽 '+row.number,introRows).map(r=>r.id),[row.id]);
const chapterTwo=introRows.filter(row=>row.chapter==='2');
assert.deepEqual(introVolumes.map(v=>chapterTwo.filter(r=>r.volume===v.slug).length),[19,18,19]);
const chapterThree=introRows.filter(row=>row.chapter==='3');
assert.deepEqual(introVolumes.map(v=>chapterThree.filter(r=>r.volume===v.slug).length),[19,19,18]);
const chapterFour=introRows.filter(row=>row.chapter==='4');
assert.deepEqual(introVolumes.map(v=>chapterFour.filter(r=>r.volume===v.slug).length),[17,19,18]);
assert.deepEqual(introVolumes.map(v=>introRows.filter(r=>r.chapter==='5'&&r.volume===v.slug).length),[19,19,18]);
assert.deepEqual(introVolumes.map(v=>introRows.filter(r=>r.chapter==='6'&&r.volume===v.slug).length),[19,19,18]);
assert.deepEqual(introVolumes.map(v=>introRows.filter(r=>r.chapter==='7'&&r.volume===v.slug).length),[19,19,19]);
assert.deepEqual(introVolumes.map(v=>introRows.filter(r=>r.chapter==='8'&&r.volume===v.slug).length),[23,26,24]);
for(const row of introRows.filter(r=>+r.chapter>=2&&!r.legacy)){
 const item=introData('/api/item',row);
 const lesson=introData('/api/lesson',row);
 const key=introData('/api/teacher-key',row);
 checkCards(row.code,item.visual,key.answer,true);
 assert.equal(key.answer,lesson.answer);
 assert.equal(key.visual,lesson.inkSteps.at(-1).figure);
 assert.equal(key.solution,lesson.inkSteps.map(s=>s.text).join('\n'));
 assert(!item.answer&&!item.solution&&!item.row.practice);
 const view=svg=>svg.match(/viewBox="([^"]+)"/)[1];
 for(const step of lesson.inkSteps){
  assert(step.onProblem&&step.anchors.every(anchor=>anchor&&item.prompt.includes(anchor)));
  assert.equal(view(step.figure),view(item.visual));
  assert.notEqual(step.figure,item.visual);
 }
}
let total=0;
for(const row of introRows){
 const {id,code}=row;
 assert.match(id,/^[a-f0-9]{18}$/);
 assert(!fieldsById.has(id));
 assert(row.idea&&row.prompt&&row.caption);
 const loc=[row.book,row.page,row.number].join('/');
 assert(!sources.has(loc));sources.add(loc);
 const network=routesById.get(id);
 assert(network.length&&network.every(path=>path.row===row&&path.ask&&path.school&&fieldsById.has(path.ids[0])));
 for(const path of network){
  for(const k of [...path.ids,path.related].filter(Boolean))assert(routesById.get(k).includes(path));
 }
 for(const k of row.connected)assert(network.some(o=>o.ids[2]===k));
 if(/^[MG]/.test(code))checkOriginal(row);
 const item=introData('/api/item',row);
 const keys=new Set();
 for(const tier of ['easy','same','hard']){
  const pool=introPool(row,tier);
  assert(pool.length>=4);
  for(const v of pool){
   total++;
   checkCards(code,v.visual,v.answer);
   if(+row.chapter>=2&&!row.legacy)assert(v.prompt!==item.prompt||v.visual!==item.visual,code);
   assert.equal(v.source,id);assert.equal(v.tier,tier);
   assert(v.answer&&v.prompt&&v.solution);
   if(/^[MG]/.test(code)){
    assert.equal(pool.length,6);
    const pair=v.prompt+v.visual;
    assert(!firstItems.has(pair));firstItems.add(pair);
   }
   assert(!ids.has(v.ref));ids.add(v.ref);
   assert(!keys.has(v.prompt+v.visual));keys.add(v.prompt+v.visual);
   assert(!/undefined|NaN|Infinity|\d\.\d/.test(v.answer+v.solution));
   const nums=t=>Array.from(t.matchAll(/\d+/g),m=>+m[0]);
   const n=nums(v.prompt),ans=nums(v.answer),[a,b,c,e]=n;
   switch(code){
    case '001':case '002':{
     const end=n.at(-1);
     let start=ans[0]-a;
     if(n.length>2)start+=code==='001'?b:-b;
     if(n.length>3)start-=c;
     assert.equal(start,end);break;
    }
    case '003':{
     let value=ans[0];
     for(const m of v.prompt.matchAll(/(\d+)명이 (타고|내리고)/g))value+=m[2]==='타고'?+m[1]:-m[1];
     assert.equal(value,n.at(-1));break;
    }
    case '004':case '005':case '006':{
     const initialY=code==='006'?2*b/3:b/2;
     const initialX=a+b-initialY+(c||0)/2;
     assert.deepEqual(ans,tier==='easy'?[initialY]:code==='005'&&tier==='same'?[initialX]:[initialX,initialY]);break;
    }
    case '007':assert.equal(((ans[0]+a)*b-(n.length>3?c:0))*(n.length>4?2:1),n.at(-1));break;
    case 'd01':case 'd02':assert(v.solpic!==v.visual);break;
    case '008':{
     const [sub,minus,plus,k,...bottom]=nums(v.visual.replace(/<[^>]+>/g,' '));
     assert.deepEqual([ans[3]-sub+plus-minus,ans[0]-minus,(ans[2]-sub)*k,(ans[1]+plus)*k],bottom);break;
    }
    case '009':assert.equal(ans[0]+b,a-b+c);break;
    case '010':assert.equal(ans[0]+(a-b)*('화수목'.indexOf(v.prompt.match(/([화수목])요일/)[1])+1),c);break;
    case '011':assert.equal(ans[0]-a,b*c);break;
    case '012':case '015':{
     const values=[...ans];
     for(const [i,m] of [...v.prompt.matchAll(/에서/g)].entries()){
      const from=i%3,to=(i+1)%3,amount=code==='015'?values[to]:n[i+1];
      values[from]-=amount;values[to]+=amount;assert(values[from]>=0);
     }
     assert.deepEqual(values,Array(3).fill(n[0]));break;
    }
    case '013':assert.equal(ans[0]/2+b,a);break;
    case '014':assert.equal(ans[0]-a,b);break;
    case '016':{
     let x=ans[0];for(let j=0;j<b;j++)x=2*x-a;assert.equal(x,0);break;
    }
    case '80a53':{
     const products=nums(v.visual.replace(/<[^>]+>/g,' '));
     assert.deepEqual(ans.map((x,i)=>x*ans[(i+1)%ans.length]),products);break;
    }
    case '3f181':case '2567a':{
     const limit=code==='3f181'?b:9,expected=[];
     const candidates=code==='3f181'?Array.from({length:b*b},(_,i)=>i+1):n;
     for(const p of candidates){
      let count=0;for(let j=1;j<=limit;j++)if(!(p%j)&&p/j<=limit)count++;
      if(code==='3f181'?count===c:count%2)expected.push(p);
     }
     assert.deepEqual(ans,expected);break;
    }
    case '6cff5':assert.equal(ans.reduce((x,y)=>x+y),a*2**(ans.length-1));break;
    case '6c31b':{
      const g=nums(v.solpic.replace(/<[^>]+>/g,' ')),m=Math.sqrt(g.length);
      assert.equal(g[m+1],ans.at(-1));
      const sum=g.reduce((x,y)=>x+y)/m;
      for(let j=0;j<m;j++){
       assert.equal(g.slice(j*m,j*m+m).reduce((x,y)=>x+y),sum);
       assert.equal(g.filter((_,i)=>i%m===j).reduce((x,y)=>x+y),sum);
      }break;
    }
    case 'a1fa5':{
     const rays=v.visual.match(/M180 15L/g).length;
     assert.equal(ans[0],rays*(rays-1)/2*(v.visual.includes('M100 90H260')?2:1));break;
    }
    case '91ff2':case '113cf':case '5a7ab':case 'c65a6':{
     const pts=[...v.visual.matchAll(/cx="([\d.]+)" cy="([\d.]+)"/g)].map(m=>[+m[1],+m[2]]);
     const d=(i,j)=>Math.round(((pts[i][0]-pts[j][0])**2+(pts[i][1]-pts[j][1])**2)/1600);
     let count=0;const shapes=new Set();
     for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)for(let k=j+1;k<pts.length;k++){
      const [x,y,z]=[d(i,j),d(i,k),d(j,k)].sort((x,y)=>x-y);
      if(4*x*y===(z-x-y)**2)continue;
      if(code==='91ff2'){
       if(x!==y||z!==2*x)continue;
       for(let l=k+1;l<pts.length;l++){
        const lens=[x,y,z,d(i,l),d(j,l),d(k,l)].sort((x,y)=>x-y);
        if(lens[0]===lens[3]&&lens[4]===lens[5]&&lens[4]===2*lens[0])count++;
       }
      }else if(code==='5a7ab'){if(i===0&&j===1)shapes.add([x,y,z].join());}
      else if(code==='113cf'||x===z)count++;
     }
     assert.equal(ans[0],code==='5a7ab'?shapes.size:count);
     const labels=nums(v.solpic.replace(/<[^>]+>/g,' '));
     if(code==='5a7ab')assert.equal(labels.length,shapes.size);
     else assert.equal(labels.reduce((a,b)=>a+b),count);
     break;
    }
    case 'd1f4f':{
     const vertical=v.visual.match(/v\d+"/g).length,horizontal=v.visual.match(/h\d+"/g).length;
     let count=0;
     for(let x=1;x<vertical;x++)for(let y=1;y<horizontal;y++)count+=(vertical-x)*(horizontal-y);
     assert.equal(ans[0],count+vertical-2+horizontal-2);break;
    }
    default:if(/^[2-8][abc]\d{2}$/.test(code)){
      assert(v.visual.startsWith('<svg')&&v.solpic.startsWith('<svg')&&v.visual!==v.solpic);
      assert.equal(pool.length,4);
      break;
     }
     if(/^[MG]/.test(code)){checkFirst(code,v);break;}assert.fail('Add an independent answer check for '+code);
   }
  }
  const seen=[];
  for(let j=0;j<4;j++){
   const req={ids:[id],level:tier,seed:'0123456789abcdef',generate:true,skip:seen};
   const [q]=await variants(req,()=>pool,undefined,undefined,k=>introById.get(k));
   assert(!q.answer&&!q.solution&&!q.solpic&&!seen.includes(q.ref));
   const [key]=await variants({...req,refs:[q.ref],key:true},()=>pool,undefined,undefined,k=>introById.get(k));
   assert.equal(q.prompt,key.prompt);assert.equal(q.visual,key.visual);
   const old=pool[j];
   const [replay]=await variants({...req,skip:[],refs:[old.ref],key:true},()=>pool,undefined,undefined,k=>introById.get(k));
   assert.equal(replay.answer,old.answer);
   assert.equal(replay.prompt,old.prompt);
   assert(key.answer&&key.solution);
   seen.push(q.ref);
  }
 }
}
console.log({originals:introRows.length,variants:total,paths:introRows.reduce((a,r)=>a+routesById.get(r.id).length,0),nodes:routesById.size});
