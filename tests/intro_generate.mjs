import assert from 'node:assert/strict';
import {introRows,introData} from '../site/fields_intro.js';
import {introGenerated,introLimit} from '../site/intro_generate.js';
import {variants} from '../site/public_variants.js';
import {checkFirst} from './intro_first_checks.js';

const nums=s=>(s.match(/\d+/g)||[]).map(Number);
const text=s=>[...s.matchAll(/<text [^>]*>([^<]+)<\/text>/g)].map(m=>m[1]);
const range=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((x,y)=>x+y,0);
const pairs=n=>sum(range(n));
function auditCards(c,v){
 const w=c==='3c13'?3:2;
 const rows=v.answer.split(' / '),cards=text(v.visual).map(Number);
 assert.equal(rows.length,c==='3c01'?2:1);
 for(const [k,row] of rows.entries()){
  const deck=cards.slice(k*4,c==='3c01'?k*4+4:cards.length);
  const sums=[],diffs=[];
  function search(p,unused){
   if(p.length===2*w){
    const x=+p.slice(0,w).join(''),y=+p.slice(w).join('');
    sums.push(x+y);diffs.push(Math.abs(x-y));return;
   }
   for(const x of unused)search(p.concat(x),unused.filter(t=>t!==x));
  }
  search([],deck);
  const results=row.split(', ').map(eq=>{
   const [x,y,r]=nums(eq),used=[...String(x)+String(y)].map(Number);
   assert.equal(new Set(used).size,2*w);assert(used.every(n=>deck.includes(n)));
   assert.equal(eq.includes('＋')?x+y:x-y,r);assert(v.solution.includes(eq.replace('예) ','')));return r;
  });
  assert.deepEqual(results,c==='8c08'?[Math.min(...sums),Math.max(...diffs),Math.min(...diffs)]:['3c01','3c08'].includes(c)?[Math.max(...sums),Math.min(...sums)]:[Math.max(...diffs),Math.min(...diffs)]);
 }
}
function auditRoad(v){
 const roads=[...v.visual.matchAll(/d="M(\d+) (\d+)L(\d+) (\d+)"/g)].map(m=>m.slice(1).map(Number));
 const top=Math.min(...roads.map(r=>r[3])),right=Math.max(...roads.map(r=>r[2]));
 const via=v.visual.match(/<text x="(\d+)" y="(\d+)"[^>]*>(뼈다귀|㉠)</);
 function walk(x,y,passed){
  if(via&&x===+via[1]&&y===+via[2]+16)passed=true;
  if(x===right&&y===top)return +(!via||passed);
  return sum(roads.filter(([a,b])=>a===x&&b===y).map(([,,u,w])=>walk(u,w,passed)));
 }
 const n=walk(Math.min(...roads.map(r=>r[0])),Math.max(...roads.map(r=>r[1])),false);
 assert(n>0);assert.equal(n,nums(v.answer)[0]);assert(text(v.solpic).includes(String(n)));
}
function auditStack(c,v){
 const h=Array(9).fill(0);
 if(c==='3b10')h.splice(0,9,...text(v.visual).slice(0,9).map(Number));
 else for(const m of v.visual.matchAll(/fill="#e6f7fc" d="M(\d+) (\d+)/g)){
  const x=(+m[1]-103)/31;
  const p=range(9).find(k=>k%3-Math.floor(k/3)===x&&94+15*(k%3+Math.floor(k/3))-30*(h[k]+1)===+m[2]);
  assert(p!==undefined);h[p]++;
 }
 if(c==='3b01'){assert.equal(sum(h),nums(v.answer)[0]);return}
 const front=[0,1,2].map(i=>Math.max(h[i],h[i+3],h[i+6]));
 const side=[6,3,0].map(i=>Math.max(h[i],h[i+1],h[i+2]));
 const masks=[h.map(Boolean),...[front,side].map(a=>range(9).map(k=>a[k%3]+Math.floor(k/3)>=3))];
 const order=c==='3b06'?v.answer.split(', ').map(x=>['위','앞','오른쪽 옆'].indexOf(x)):c==='3b10'?[1,2]:[0,1,2];
 if(c==='3b06')assert.equal(new Set(masks.map(m=>m.join())).size,3);
 else assert.deepEqual(nums(v.answer),[...c==='3b10'?[]:[0,3,6].map(i=>h.slice(i,i+3).filter(Boolean).length),...front,...side]);
 for(const pic of c==='3b06'?[v.visual,v.solpic]:[v.solpic]){
  const flags=[...pic.matchAll(/<rect [^>]*fill="([^"]+)"/g)].map(m=>m[1]!=='#fff');
  assert.deepEqual(flags.slice(-order.length*9),order.flatMap(i=>masks[i]));
 }
}
function audit(c,v,d){
 const n=nums(v.prompt),[a,b,t,u,w,z]=n,ans=nums(v.answer),labels=text(v.visual),digits=labels.filter(s=>/^\d+$/.test(s)).map(Number);
 const eq=(...expected)=>assert.deepEqual(ans,expected);
 if(c==='5b06')return eq(...[b,t,u].flatMap(x=>[x+1,a/(x+1)]));
 if(c==='7b19')return eq(a+b);
 if(c==='4c17'){
  const [s1,s2,s3]=nums(labels.join(' '));
  const y=ans[0],x=y+s3,k=s1-x-y;assert.equal(x+y-k,s2);assert.equal(new Set([x,y,k]).size,3);return;
 }
 if(c==='4c18'){
  const [x,y,p,q]=ans;assert.deepEqual(nums(labels.join(' ')),[x+y,y-x]);assert.equal(x,2*p);assert.equal(y,3*q);return;
 }
 if(c.startsWith('4a')||c==='8a13'||c==='8a14'){
  const grid=new Map();
  for(const m of v.solpic.matchAll(/<text x="(\d+)" y="(\d+)" [^>]*>(\d+)<\/text>/g))grid.set([(+m[1]-25)/44,(+m[2]-29)/40].join(),+m[3]);
  const w=grid.size===8?2:4,inner=[],outer=[];
  for(let i=0;i<w;i++){
   const r=range(w).map(x=>grid.get([x,i].join())).filter(Boolean);
   const col=range(w).map(y=>grid.get([i,y].join())).filter(Boolean);
   assert.equal(r.length,2);assert.equal(col.length,2);
   inner.push(...r);outer[i]=r[0]*r[1];outer[i+w]=col[0]*col[1];
   assert.equal(grid.get([w,i].join()),outer[i]);assert.equal(grid.get([i,w].join()),outer[i+w]);
  }
  assert.equal(new Set(inner).size,inner.length);
  if(c==='4a06'||c==='8a13'){assert.deepEqual(digits,inner);return eq(...outer)}
  assert.deepEqual(inner.slice().sort((x,y)=>x-y),n);
  return eq(...inner,...c==='4a08'?[outer[1],outer[w]]:[]);
 }
 if(c[0]==='M')return checkFirst(c,v);
 if(c==='d01'||c==='d02'||c==='007'){
  let value=ans.at(c==='d02'?0:-1);
  const ops=labels.filter((s,j)=>j%2===0).slice(0,-1);
  const all=[];
  for(const s of ops){all.push(value);const x=+s.slice(1);value=s[0]==='×'?value*x:s[0]==='＋'?value+x:value-x}
  if(c==='d02')assert.deepEqual(ans,all);
  assert.equal(value,digits[0]);assert.deepEqual(text(v.solpic).filter(s=>/^\d+$/.test(s)).map(Number),[...all,value]);return;
 }
 if(c.startsWith('3c')||c==='8c08')return auditCards(c,v);
 if(c.startsWith('3b')||c==='8b09')return auditStack(c,v);
 if(c.startsWith('5c')||['8c16','8c17','8c19'].includes(c))return auditRoad(v);
 if(c.startsWith('6b')||/^8b(18|19|20|21|22)$/.test(c)){
  if(c==='6b17'){eq(a-(a*4-b));return}
  if(c==='6b19'){eq((2*a-b)*2/3);return}
  const data={
   '6b05':[t,u,a,b],'6b06':[t,u,a,b],'6b07':[u,w-a,-t,b],'6b08':[t,u,a,b],
   '6b09':[t,u,a,b],'6b10':[t,u,b,a],'6b13':[w,z,a,t],'6b14':[u,w-a,-t,b],
   '6b15':[a+1,b,t,u],'6b16':[u,w-a,-t,b],'6b18':[a-1,b-t,u,w],
    '8b20':[a,b,2,5],'8b21':[u,w-a,-t,b],'8b22':[t,u,b,a]
  };
  const [count,total,lo,hi]=data[c]||[a,u,b,t];
  const solutions=range(count+1).filter(k=>k*lo+(count-k)*hi===total);
  assert.equal(solutions.length,1);
  const x=solutions[0],y=count-x;
  const askX=['6b04','6b12','6b15','6b18','8b20'].includes(c);
  assert(v.solution.includes('＝'+x)&&v.solution.includes('＝'+y));
  if(ans.length===4)eq(lo,x,hi,y);else if(ans.length===2)eq(x,y);else eq(askX?x:y);return;
 }

 if(c.startsWith('7b')||c==='8b23'||c==='8b24'){
  if(['7b01','7b08','7b13'].includes(c)){
   let h=0,k=0;while(h<t){h+=a;k++;if(h>=t)break;h-=b}eq(k);return;
  }
  if(['7b02','7b03','7b04','7b09','8b23','8b24'].includes(c)){
   const paid=c==='7b04'||c==='8b24',start=paid?b/a:a,need=paid?t:b,give=paid?u:t;
   let empty=start,drinks=paid||c==='7b02'?start:0;
   while(empty>=need){empty-=need-give;drinks+=give}
   eq(drinks);return;
  }
  if(c==='7b10'){eq(8,t-Math.log2(u/w));return}
  if(['7b14','7b16','7b17'].includes(c)){eq(a**(b-t));return}
  eq(b+(c==='7b12'?1:-1)*Math.log2(t));return;
 }
 if(c.startsWith('6c')||/^8c2[012]$/.test(c)){
  if(c==='8c22')return eq(pairs(b),a/b*pairs(b),a/b,a/b-1,a/b*pairs(b)+a/b-1);
  if(c==='6c18')return eq(a/b*pairs(b)+2*a/b-t);
  if(c==='6c17')return eq(pairs(a)*b*b);
  if(c==='6c15')return eq(a-b+pairs(b));
  if(c==='6c09')return eq(a+1);
  if(c==='6c10')return eq((t-b+1)*u+1);
  if(c==='6c05'||c==='6c07')return eq(a-b);
  if(['6c04','6c11','6c12'].includes(c)){assert.equal(pairs(ans[0]+(c==='6c11'?1:0)),a);return}
  if(c==='8c20')return eq(a-1,pairs(a));
  return eq(pairs(a));
 }
 if(c.startsWith('2c')||/^8c0[4567]$/.test(c)){
  if(c==='2c03'||c==='2c09')return eq(b/a);
  if(c==='2c10'){assert.equal(sum(ans),a);return eq(...range(4).map(x=>x+ans[0]))}
  if(c==='2c13')return eq(a-a/3-1);
  if(c==='2c14')return eq(...[1,t].flatMap(step=>range(5).map(k=>a/5+(k-2)*step)));
  if(c==='2c11')return eq(sum(range(t+1))*a);
  if(['2c05','2c06','8c06'].includes(c)){
   const left=/초과|＜ □/.test(v.prompt),right=/미만|□ ＜/.test(v.prompt);
   return eq(range(b+1).filter(x=>(left?x>a:x>=a)&&(right?x<b:true)).length);
  }
  if(c==='2c08')return eq(sum(digits));
  const end=n.at(-1),step=c==='2c04'?2:1;
  return eq(sum(range(end+1).filter(x=>x>=a&&(x-a)%step===0)));
 }
 if(['2a02','2a05','8a05','8a07'].includes(c)){
  return eq(...range(b).filter(x=>{
   const [l,m,r]=String(x).split('').map(Number);
   return x>a&&l+m+r===t&&(c==='8a05'||c==='2a02'?m-r:Math.abs(m-r))===u;
  }));
 }
 if(c==='2a07'||c==='2a11'){
  const z=range(100).filter(x=>x>=10&&(c==='2a07'?sum(nums(String(x).split('').join(',')))<a:Math.floor(x/10)+x%10===a&&x%10>b));
  return c==='2a07'?eq(z[b-1]):eq(...z);
 }
 if(c==='2a09'||c==='2a14'){
  const possible=range(c==='2a09'?100:1000).filter(x=>{
   const ds=[...String(x)].map(Number);if(new Set(ds).size!==ds.length||!ds.every(k=>digits.includes(k)))return false;
   return c==='2a09'?x>a&&x%2===+v.prompt.includes('홀수'):x>99&&ds[0]>ds[1]&&ds[1]>ds[2];
  });
  return eq(c==='2a09'?possible.length:possible[a-1]);
 }
 if(c==='5a08'){
  const [x,y]=ans;[digits[x-1],digits[y-1]]=[digits[y-1],digits[x-1]];
  assert.deepEqual(digits.slice(a),digits.slice(0,2*a));return;
 }
 if(c==='3a05'){
  const [r,s,t,l,m]=digits,x=r/3,y=l-2*x,z=(t-y)/2,h=s-x-y;
  assert.equal(m,x+y+z);assert.equal(new Set([x,y,z,h]).size,4);
  return eq(x+h+z);
 }
 if(c==='8a11'){
  const [r,s,t,l,m]=digits,x=l/4,h=s/2-x,z=t-x-2*h,y=r-2*x-z;
  assert.equal(m,r);assert.equal(new Set([x,y,z,h]).size,4);
  return eq(x+2*y+z,2*(y+h),2*(z+h));
 }
 if(c==='3a07'){
  const [x,y,p]=ans;
  assert.deepEqual(digits,[2*x,x+2*y,2*y+2*p]);return;
 }
 if(c==='6a04'||c==='6a09'){
  const width=Math.sqrt(b),list=text(v.solpic).map(Number);
  assert.equal(new Set(list).size,b);
  assert.equal(list[(ans[0]-1)*width+ans[1]-1],t);
  const byPosition=[];for(let i=0;i<list.length;i++)byPosition[list[i]]=i;
  for(let k=2;k<=b;k++)assert([1,width].includes(Math.abs(byPosition[k]-byPosition[k-1])));
  return;
 }
 if(c==='7a11'){
  const repeat=range(a).map(k=>labels[k%labels.length]);
  return eq(...['■','●','▲'].map(s=>repeat.filter(t=>t===s).length));
 }
 if(c==='5a04')return eq(digits[(a-1)%digits.length]);
 if(c==='5a13')return eq(sum(range(a).map(k=>digits[k%digits.length])));
 if(c==='5a11')return eq((digits[0]-digits[1])/((v.visual.match(/<rect/g)||[]).length-1));
 if(c==='5a07'||c==='5a10'){
  const seq=[...digits,...ans];for(let k=a;k<seq.length;k++)assert.equal(seq[k],sum(seq.slice(k-a,k)));return;
 }
 if(c==='8a18')return eq(...range(ans.length).map(k=>digits[0]-pairs(k+4)));
 if(c==='8a16')return eq(digits[0]+(a-1)*(digits[1]-digits[0]));
 if(c.startsWith('5b')||/^8b1[4567]$/.test(c)){
  switch(c){
   case '5b01':case '8b14':return eq(a/t+1,b/t);
   case '5b02':case '5b08':return eq((a-1)*b);
   case '5b03':case '5b10':return eq(a/b);
   case '5b04':return eq(2*(a/b+1));
   case '5b05':return eq((a/b-1)*t);
   case '5b07':return eq((a-1)*b+(a-2)*t);
   case '5b09':return eq(a*b+(a-1)*t);
   case '5b11':return eq(a*(b-1)*t);
   case '5b12':case '8b17':return eq(t/(b-a));
   case '5b13':return eq(4*a/b);
   case '5b14':return eq(2*(a/b-1));
   case '5b15':return eq(a*(b-2)+(b-1)*t);
   case '5b16':return eq(2*a+b*t+(t+1)*u);
   case '5b17':return eq((w-u)*t/(b-a)+(w-u-1)*z);
   case '5b18':return eq(a*((u+t)/(b+t)+1));
   case '5b19':assert.equal(ans[0]/b-ans[0]/a,t);return;
   case '8b15':return eq(a-1,b-1);
   case '8b16':return eq((a-1)*b);
  }
 }

 if(['4c05','4c06','4c07','4c09','4c11','4c12','8c13','8c14','8c15'].includes(c)){
  const x=(a-b)/2,y=(a+b)/2;
  if(c==='8c13')return eq(x,y);
  if(c==='4c05'||c==='4c09')return eq(y,x);
  return eq(['4c06','4c12','8c14'].includes(c)?y:x);
 }
 switch(c){
  case '4c01':return eq((t-b)/a);
  case '4c02':return eq(b+t);
  case '4c03':return eq((a+b)/(t-1));
  case '4c04':return eq((t+b)*a/(a-1));
  case '4c08':return eq(2*(a+b));
  case '4c10':return eq(2*b-a);
  case '4c13':return eq(t*b/(b-1)/(a-1));
  case '4c14':case '4c15':{
   let value=ans[0];for(let j=0;j<(c==='4c14'?2:3);j++)value=value/2-a;assert.equal(value,b);return;
  }
  case '4c16':return eq(a+b/(t-1));
  case '8c01':return eq(u-t+a+b);
  case '8c02':return eq(2*b-a);
  case '8c03':return eq((a+b/2)/2,(a+b/2)/2+b/2);
  case '8c11':return eq((a+b)/2);
  case '8c12':return eq((b-a)*2);
 }
 const code=c,tier=v.tier;
 switch(code){

    case '001':case '002':{
     const end=n.at(-1);
     let start=ans[0]-a;
     if(n.length>2)start+=code==='001'?b:-b;
     if(n.length>3)start-=t;
     assert.equal(start,end);break;
    }
    case '003':{
     let value=ans[0];
     for(const m of v.prompt.matchAll(/(\d+)명이 (타고|내리고)/g))value+=m[2]==='타고'?+m[1]:-m[1];
     assert.equal(value,n.at(-1));break;
    }
    case '004':case '005':case '006':{
     const initialY=code==='006'?2*b/3:b/2;
     const initialX=a+b-initialY+(t||0)/2;
     assert.deepEqual(ans,tier==='easy'?[initialY]:code==='005'&&tier==='same'?[initialX]:[initialX,initialY]);break;
    }
    case '008':{
     const [sub,minus,plus,k,...bottom]=nums(v.visual.replace(/<[^>]+>/g,' '));
     assert.deepEqual([ans[3]-sub+plus-minus,ans[0]-minus,(ans[2]-sub)*k,(ans[1]+plus)*k],bottom);break;
    }
    case '009':assert.equal(ans[0]+b,a-b+t);break;
    case '010':assert.equal(ans[0]+(a-b)*('화수목'.indexOf(v.prompt.match(/([화수목])요일/)[1])+1),t);break;
    case '011':assert.equal(ans[0]-a,b*t);break;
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
    default:assert.fail(code);
 }
}
let total=0;
const totals={upper:0,middle:0,lower:0};
for(const r of introRows){
 if(!introLimit(r,'easy'))continue;
 totals[r.volume]++;
 const original=introData('/api/item',r),seen=new Set();
 for(const tier of ['easy','same','hard']){
  const count=introLimit(r,tier),refs=[];
  assert(count>=10);
  for(let i=0;i<count;i++){
   const v=introGenerated(r,tier,i);
   try{
    assert(v.solution&&v.answer&&v.prompt&&!/undefined|NaN|Infinity/.test(JSON.stringify(v)));
    const key=v.prompt+v.visual;assert(!seen.has(key));seen.add(key);
    assert(key!==original.prompt+original.visual);
    refs.push(v.ref);audit(r.code,v,tier);
   }catch(e){console.error(r.code,tier,i,v.prompt,v.answer,v.solution);throw e}
   total++;
  }
  assert.equal(new Set(refs).size,count);
  const call=o=>variants({ids:[r.id],generate:true,level:tier,seed:'0123456789abcdef',...o},()=>{throw Error(r.code)},null,null,()=>r);
  const [student]=await call({recent:[refs.slice(0,-1)]});
  assert(!('answer'in student||'solution'in student||'solpic'in student));
  assert.equal(student.ref,refs.at(-1));
  const [teacher]=await call({refs:[student.ref],key:true});
  const last=introGenerated(r,tier,count-1);
  for(const k of ['answer','solution','solpic','prompt','visual'])assert.equal(teacher[k],last[k]);
  assert.equal((await call({skip:refs}))[0],null);
 }
}
console.log({totals,total});
