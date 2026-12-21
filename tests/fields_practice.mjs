import assert from 'node:assert/strict';
import {focusedCodes} from '../site/fields_practice.js';
import {fieldsRows} from '../site/fields_lessons.js';
import {fieldPool} from '../site/fields_bank.js';
const eq=assert.deepEqual,nums=s=>(s.match(/\d+/g)||[]).map(Number),sum=a=>a.reduce((x,y)=>x+y,0);
const range=n=>Array.from({length:n},(_,i)=>i);
const tags=svg=>[...svg.matchAll(/<text x="([^"]+)" y="([^"]+)"[^>]*>([^<]+)<\/text>/g)].map(m=>[+m[1],+m[2],m[3]]);
const circles=svg=>[...svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)" fill="([^"]+)"/g)];
export function checkPractice(code,v){
 const {visual:s,solpic:sol,prompt:p,answer:a}=v;
 const text=tags(s).map(t=>t[2]),args=nums(p),ans=nums(a);
 if(code.startsWith('u')){
   if(code==='u43b'){
     let results=[];
     for(const m of args.slice(3,-2))for(let day=1;day<=args.at(-1);day++){
       const date=String(m)+day;if([...date].reverse().join('')===date)results.push(+date)
     }
     eq(ans,[...new Set(results)]);return;
   }
   if(code==='u37b'){
     const pool=args.slice(0,-2);
     const choices=range(args.at(-1)).filter(i=>i>=100&&String(i)[0]===String(i)[2]&&String(i)[1]!==String(i)[0]&&[...String(i)].every(x=>pool.includes(+x)));
     eq(ans,[choices.length]);return;
   }
   const cards=tags(s).filter(t=>t[1]===51).map(t=>+t[2]);
   assert(new Set(cards).size===cards.length);
   const three=code==='u42b';
   let possible=range(three?1000:100).filter(i=>i>=(three?100:10)&&new Set(String(i)).size===String(i).length&&[...String(i)].every(x=>cards.includes(+x)));
   if(three){eq(ans,[possible.filter(x=>Math.floor(x/100)===args[0])[args[1]-1]]);return}
   if(code==='u39b'){
     const t=tags(s).filter(t=>t[1]!==51).map(t=>t[2]),i=possible.indexOf(+t[0]);
     const answers=[...ans];
     eq(t.map(x=>x==='□'?answers.shift():+x),possible.slice(i,i+t.length));eq(answers.length,0);
     eq(tags(sol).filter(t=>t[1]!==51).map(t=>+t[2]),possible.slice(i,i+t.length));return;
   }
   const ok=possible.filter(x=>{
     const [l,r]=[...String(x)].map(Number);
     if(code==='u37a')return l%2===Number(p.includes('십의 자리 숫자는 홀수'))&&l%2!==r%2;
     if(code==='u41b')return l-r>=(args[0]||1);
     if(code==='u42a')return l+r===args[0];
     return x>args[0]&&x<(args[1]||100);
   });
   assert(ok.length);eq(ans,p.includes('모두 쓰세요')?ok:[ok.length]);return;
 }
 if(code.startsWith('m')){
   if(/(시소|모빌)의 기울기/.test(s)){
     const slopes=[...s.matchAll(/<path d="M[\d.]+ [\d.]+l216 (-?42)" stroke="#ad582c"/g)].map(m=>+m[1]);
     eq(slopes.length,text.length/2);
     const nodes=tags(s),degree={};
     for(let i=0;i<nodes.length;i+=2){
       eq(Math.sign(nodes[i+1][1]-nodes[i][1]),Math.sign(slopes[i/2]));
       let [u,w]=nodes.slice(i,i+2).sort((a,b)=>a[1]-b[1]);
       degree[u[2]]??=[];degree[w[2]]??=[];degree[w[2]].push(u[2]);
     }
     const rank=x=>degree[x].length?1+rank(degree[x][0]):0;
     const order=Object.keys(degree).sort((a,b)=>rank(b)-rank(a));
     eq(order.map(rank),range(order.length).reverse());
     eq(a,p.includes('모두')?order.join(', '):order[p.includes('두 번째')?1:p.includes('가벼운')?order.length-1:0]);return;
   }
   const values=text.filter(x=>x!=='=');
   const loads=[...s.matchAll(/class="pan-item" aria-label="([^"]+)"/g)].map(m=>m[1]);
   eq(loads,values.flatMap(t=>t.endsWith('g')?['표준 추']:t.split('와 ').flatMap(v=>Array(nums(v)[0]).fill(v.slice(0,v.lastIndexOf(' '))))));
   const counts=values.map(x=>nums(x)[0]);
   if(code==='m51b'){const [k,b]=args;eq(ans,[k*counts[1]/counts[0]+b*counts[3]/counts[2]]);return}
   if(code==='m55a'){eq(ans[0]*counts[1],args[0]);eq(ans[1]*counts[3],ans[0]);return}
   if(code==='m45a'||code==='m53a'){
     const weight=side=>{const q=nums(side);return q.length===1?q[0]:q[0]*2+q[1]};
     eq(a,values[weight(values[1])>weight(values[3])?0:2].split(' ')[0]);return;
   }
   if(code==='m54a'){
     const [x,z,y]=values.join('').match(/[㉠-㉤]/g),order=p.match(/[㉠-㉤]/g).slice(-3);
     const sols=[];
     for(let i of args)for(let j of args)for(let k of args)if(i<j&&new Set([i,j,k]).size===3&&i+j===k*2)sols.push(order.map(q=>({[x]:i,[z]:j,[y]:k})[q]));
     eq(sols,[ans]);return;
   }
   const ratios={};
   for(let i=0;i<values.length;i+=2)ratios[values[i][0]]=[values[i+1][0],counts[i]/counts[i+1]];
   const order=a.split(', ');eq(Object.keys(ratios).length+1,order.length);
   order.slice(0,-1).forEach((x,i)=>{eq(ratios[x][0],order[i+1]);assert(ratios[x][1]>1)});return;
 }
 if(code==='l67a'){
   const known=text.filter(x=>x.endsWith('표')).map(x=>parseInt(x));
   eq(ans,range(100).filter(x=>Math.max(...known,x)-Math.min(...known,x)===args[0]));return;
 }
 function counts(svg){
   const map={};
   for(const m of circles(svg)){const x=+m[1];map[x]=(map[x]||0)+1}
   return Object.keys(map).sort((a,b)=>a-b).map(k=>map[k]);
 }
 if(code==='l63b'){
   const c=counts(s),statements=[...p.matchAll(/([가-힣]+) “([㉠-㉤])은 (\d+)명/g)];
   eq(statements.length,c.length);eq(statements.filter((m,i)=>+m[3]!==c[i]).map(m=>m[1]),[a]);return;
 }
 if(code==='l65b'||code==='l64a'){
   const vals=counts(sol);eq(sum(vals),args[0]);eq(vals.slice(2),counts(s));
   if(code==='l65b'){eq(vals[0]-vals[1],args[1]);eq(ans,[Math.max(...vals)]);assert(vals.slice(1).every(t=>t<vals[0]))}
   else{eq(vals[0],vals[1]);eq(ans,vals.slice(0,2))}return;
 }
 if(s.includes('분류하여 세기')){
   const last=tags(s).find(t=>t[2]==='합계')[1],rows=tags(s).filter(t=>t[1]<last).map(t=>t[2]);
   const labels=tags(s).filter(t=>t[1]===last&&t[2]!=='합계').map(t=>t[2]);
   if(code==='l58a'){
     const all=circles(s),colors=all.filter(t=>+t[3]===19).map(t=>t[4]);
     const gaps=all.map((m,i)=>+m[3]===19?i:-1).filter(i=>i!==-1).concat(all.length);
     const holes=gaps.slice(1).map((v,i)=>v-gaps[i]-1);
     eq(ans,[...['#c23348','#164976','#ff8c1f'].map(c=>colors.filter(x=>x===c).length),...[2,3,4].map(k=>holes.filter(x=>x===k).length),colors.length]);return;
   }
   const counts=labels.map(k=>rows.filter(x=>x===k).length);eq(ans,[...counts,rows.length]);eq(sum(counts),rows.length);
   if(code==='l102a'){const second=[...counts].sort((a,b)=>b-a)[1];assert(a.endsWith(labels[counts.indexOf(second)]))}
   return;
 }
 const table=tags(s).filter(t=>t[1]===66).map(t=>parseInt(t[2]));
 eq(sum(ans),table.pop());eq(ans.length,table.length);
 table.forEach((v,i)=>{if(!isNaN(v))eq(v,ans[i])});
 if(code!=='l65a')eq(counts(sol),ans);
 if(['l60a','l66a','l65a'].includes(code)){
   const diffs=[...p.matchAll(/(\d+)명 더/g)].map(m=>+m[1]);eq(diffs,[ans[1]-ans[0],ans[2]-ans[1]]);
 }
 if(['l61a','l103a'].includes(code))eq(counts(s),[ans[0],...ans.slice(3)]);
}
let tested=0;
for(const code of focusedCodes){
 const row=fieldsRows.find(r=>r.code===code);
 for(const tier of ['easy','same','hard'])for(const v of fieldPool(row,tier)){
   try{eq(v.kind,'유사문제');checkPractice(code,v);tested++}catch(err){console.error(code,tier,v.prompt,v.answer);throw err}
 }
}
console.log('전용 생성기',focusedCodes.size,'항목',tested,'문제 검산 통과');
