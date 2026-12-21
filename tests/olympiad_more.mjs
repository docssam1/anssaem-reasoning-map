import assert from 'node:assert/strict';
import {newLimits} from '../site/olympiad_more.js';
import {dynamicItem} from '../site/continuous.js';
import {variants} from '../site/public_variants.js';
const nums=s=>(s.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
const eq=assert.deepEqual,seq=n=>Array.from({length:n},(_,i)=>i);
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const near=(a,b)=>assert(Math.abs(a-b)<.03,[a,b].join(' ≠ '));
const ang=(a,b,c)=>Math.acos(Math.min(1,(distance(a,b)**2+distance(b,c)**2-distance(a,c)**2)/(2*distance(a,b)*distance(b,c))))*180/Math.PI;
const total=a=>a.reduce((x,y)=>x+y,0);
function lines(v){
 return [...v.matchAll(/ d="M([\d. ]+(?:L[\d. ]+)+)Z?"/g)].map(m=>m[1].split('L').map(nums));
}
function countPolygons(paths,n){
 // Find intersections of the actual paths. Test each possible side by
 // projecting all collinear segments onto it and checking interval coverage.
 const points=[];
 const add=p=>{if(!points.some(q=>distance(p,q)<.01))points.push(p)};
 const diff=(a,b)=>a.map((v,j)=>v-b[j]);
 const det=([a,b],[x,y])=>a*y-b*x;
 const inside=(p,a,b)=>distance(p,a)+distance(p,b)-distance(a,b)<.005;
 for(const [a,b] of paths){
  add(a);add(b);
  for(const [c,d] of paths){
   const x=diff(a,b),y=diff(c,d),z=det(x,y);
   if(Math.abs(z)<.01)continue;
   const f=det(diff(c,a),y)/z,p=a.map((v,i)=>v+x[i]*f);
   if(inside(p,a,b)&&inside(p,c,d))add(p);
  }
 }
 const col=(a,b,c)=>Math.abs(det(diff(b,a),diff(c,a)))<.007*distance(a,b);
 const connected=(a,b)=>{
  const dx=diff(b,a),l=distance(a,b);
  const proj=p=>total(diff(p,a).map((v,i)=>v*dx[i]))/l;
  const spans=paths.filter(([p,q])=>col(a,b,p)&&col(a,b,q)).map(p=>p.map(proj).sort((x,y)=>x-y)).sort((x,y)=>x[0]-y[0]);
  let end=0;
  for(const [x,y] of spans)if(x<=end+.01)end=Math.max(end,y);
  return end>=l-.01;
 };
 const neighbors=points.map((a,i)=>seq(points.length).filter(j=>i!==j&&connected(a,points[j])));
 let count=0;
 function walk(path){
  const j=path.at(-1);
  if(path.length===n){
   if(!neighbors[j].includes(path[0])||j<path[1])return;
   const signs=path.map((x,i)=>{const a=points[x],b=points[path[(i+1)%n]],c=points[path[(i+2)%n]];return col(a,b,c)?0:Math.sign(det(diff(b,a),diff(c,a)))});
   if(signs[0]&&signs.every(x=>x===signs[0]))count++;
   return;
  }
  for(const k of neighbors[j])if(k>path[0]&&!path.includes(k))walk([...path,k]);
 }
 for(let i=0;i<points.length;i++)walk([i]);
 return count;
}
function pointsCheck(v,square){
 const p=[...v.matchAll(/cx="([^"]+)" cy="([^"]+)"/g)].map(m=>m.slice(1).map(Number));
 const areas=new Set();let count=0;
 const len=(a,b)=>Math.round(distance(p[a],p[b])**2*100);
 for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
  const tri=[len(i,j),len(i,k),len(j,k)].sort((a,b)=>a-b);
  if(new Set(tri).size<3&&Math.abs(Math.sqrt(tri[2])-Math.sqrt(tri[1])-Math.sqrt(tri[0]))>.01)count++;
  if(square)for(let m=0;m<k;m++){
   const [a,b,c,d,e,f]=tri.concat(len(i,m),len(j,m),len(k,m)).sort((x,y)=>x-y);
   if(a===d&&e===f&&Math.abs(e-2*a)<=1)areas.add(a);
  }
 }
 return square?areas.size:count;
}
function crypt(k,q,a){
 const [head,expr,next]=q.split('\n');
 if(k===11){
  const banned=nums(expr),answers=[];
  for(let u=100;u<1000;u++){
   for(let l=0;l<10;l++){
    const vars=[...String(u)].map(Number).concat(l);
    if(new Set(vars).size!==4||vars.some(x=>banned.includes(x)))continue;
    const calc=str=>Number(str.replace(/[ㄱㄴㄷㄹ]/g,t=>vars['ㄱㄴㄷㄹ'.indexOf(t)]));
    const [x,y]=q.split('\n').slice(2,4).map(s=>s.split(' ').slice(0,5).filter((_,i)=>i%2===0).map(calc));
    if(x[0]-x[1]===x[2]&&y[0]-y[1]===y[2])answers.push([l,y[0],x[1]+y[1]].slice(0,a.length));
   }
  }
  eq(answers,[a]);return;
 }
 const [left,,m,,target]=expr.split(' '),answers=[];
 for(let x=10**(left.length-1);x<10**left.length;x++){
   if(new Set(String(x)).size!==left.length)continue;
   const decode=t=>left.includes(t)?String(x)[left.indexOf(t)]:t;
   const y=[...target].map(decode).join('');
   if(y[0]!=='0'&&x*Number(decode(m))===+y)answers.push([k===9?+String(x)[0]:x,total([...y].map(Number))].slice(0,a.length));
 }
 eq(answers,[a]);
}
let count=0;
for(const [k,[id,n]] of [...newLimits].entries()){
 for(const level of ['easy','same','hard']){
  const seen=new Set();
  for(let i=0;i<n;i++){
   const x=dynamicItem(id,level,i),{visual:v,answer,prompt:q,solution}=x;
   const paths=lines(v),a=nums(answer),z=nums(q);
   const sig=q+paths.map(p=>p.join()).sort().join('/')+v.replace(/<path [^>]+>/g,'');
   assert(!seen.has(sig),[k,i,level].join(' '));seen.add(sig);
   assert(!/undefined|NaN|Infinity/.test(JSON.stringify(x))&&solution.length>10);
   if(k===0){
    const ways=point=>{const next=paths.filter(p=>distance(point,p[0])<.01);return next.length?total(next.map(p=>ways(p[1]))):1};
    eq(ways(paths[0][0]),a[0]);
   }
   if(k===1){
    const [[A,B,C],[E,D],[,F],[,S]]=paths;
    assert(S[1]<B[1]&&S[1]>E[1]);near(ang(B,A,C),z[0]);near(ang(B,E,S),ang(S,E,D));near(ang(B,F,S),ang(S,F,D));near(ang(E,S,F),a[0]);
   }
   if(k===2||k===4||k===6)eq(countPolygons(paths,k===6?4:3),a[0]);
   if(k===3||k===5)eq(pointsCheck(v,k===3),a[0]);
   if(k===7){
    const [[A],[M],[B,C],[,D]]=paths;
    near(ang(B,C,D),z[0]);near(ang(M,D,C),a[0]);near(ang(A,B,C)*z[1],a[0]);
   }
   if(k===8){
    const prod=nums(q.replaceAll(',',''))[0],pairs=[];
    for(let t=1;t*t<=prod;t++)if(!(prod%t)&&!(''+t+prod/t).includes('0'))pairs.push([t,prod/t]);
    eq(pairs,[a.slice(0,2)]);if(a.length>2)eq(a[1]-a[0],a[2]);
   }
   if([9,10,11].includes(k))crypt(k,q,a);
   if(k===12){
    const [[A,B,C,D],,[,E]]=paths;
    near(ang(A,B,C),z[0]);near(distance(A,B),distance(A,C));near(distance(A,C),distance(C,E));near(ang(D,A,E),a[0]);
   }
   if([1,7,12].includes(k)&&a.length>1)eq(total(a),180);
   if(k===13||k===17){
    const star=paths.filter(p=>p.length===2);
    near(total(star.map(([p,t])=>ang(star.find(e=>distance(e[1],p)<.01)[0],p,t))),a[0]);
    if(k===17){
     const v=paths.at(-1);
     near(total(v.map((p,i)=>ang(v.at(i-1),p,v[(i+1)%v.length]))),a[1]);
     if(a.length>2)eq(a[2],Math.abs(a[0]-a[1]));
    }
   }
   if(k===14){
    const t=({'정삼각형':3,'정사각형':4,'정오각형':5,'정육각형':6,'정팔각형':8,'정십각형':10,'정12각형':12})[answer.split(' / ')[0]];
    const m=paths[0].length;near(q.includes('두 개를')?2/m+1/t:1/m+2/t,.5);
   }
   if(k===15||k===16){
    const [B,P]=paths.at(-2),C=paths.at(-1)[0];
    near(ang(B,P,C)+(k===16?ang(P,C,B):0),a[0]);
    near(ang(B,P,C),180-360/paths[0].length);
   }
   if(k===18){
    const [[A,B,C,D]]=paths;
    near(ang(B,A,D),ang(A,B,C));near(a[0]*(180-2*ang(B,A,D)),360);
   }
   const [key]=await variants({ids:[id],level,refs:[x.ref],key:true});
   eq([key.prompt,key.answer,key.solution],[q,answer,solution]);count++;
  }
 }
}
console.log('Verified olympiad geometry, numeric constraints and answer replay',count);
