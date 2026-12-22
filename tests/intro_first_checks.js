import assert from 'node:assert/strict';
import {introData} from '../site/fields_intro.js';

const numbers=s=>Array.from(s.matchAll(/\d+/g),m=>+m[0]);
const labels=s=>Array.from(s.matchAll(/<text x="([^"]+)" y="([^"]+)"[^>]*>([^<]+)<\/text>/g),m=>[+m[1],+m[2],m[3]]);
const sum=a=>a.reduce((x,y)=>x+y,0);
const sorted=a=>[...a].sort((x,y)=>x-y);
const values=s=>labels(s).flatMap(t=>numbers(t[2]));
function equalLines(a,lines){
 const totals=lines.map(line=>sum(line.map(i=>a[i])));
 assert.equal(new Set(totals).size,1,JSON.stringify(a));
 return totals[0];
}
function magic(c,v){
 const ans=numbers(v.answer),nums=numbers(v.prompt);
 const marks=v.solpic.split('</g>')[1];
 if(c==='M18'){
  const [n]=nums,[b,g]=values(v.visual);
  let ways=0;
  const rows=[];
  for(let x=0;x<=n;x++)for(let y=0;y<=n-x;y++)rows.push([x,y,n-x-y]);
  for(const first of rows.filter(a=>a[1]===b))for(const last of rows.filter(a=>a[0]===g)){
   if(first.every((x,j)=>x+last[j]<=n))ways++;
  }
  assert.deepEqual(ans,[ways]);return;
 }
 if(['M01','M05','M06','M09','M11','M17'].includes(c)){
  const grids=Array.from({length:['M06','M11'].includes(c)?2:1},()=>Array(9).fill(null));
  for(const [x,y,t] of labels(c==="M17"?v.visual:v.solpic)){
   if(!/^\d+$/.test(t)||y>150||x===168)continue;
   grids[+(x>=200)][(x%199-29)/46+3*((y-35)/46)]=+t;
  }
  const [a,b]=grids;
  if(c==='M17'){
   const [x,y]=ans.map(x=>a.indexOf(x));assert(x>=0&&y>=0&&x!==y);
   [a[x],a[y]]=[a[y],a[x]];
  }
  const totals=grids.map(g=>{
   assert(!g.includes(null));assert.equal(new Set(g).size,9);
   return equalLines(g,[[0,3,6],[1,4,7],[2,5,8],[0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6]]);
  });
  if(c==='M01')assert.deepEqual(sorted(a),Array.from({length:9},(_,i)=>nums[0]+i*(nums[1]-nums[0])/8));
  else if(c==='M11')assert.deepEqual(ans,[a[8],b[0],...v.tier==='hard'?[a[8]+b[0]]:[]]);
  else if(c!=='M17')assert.deepEqual(ans,[...totals,...v.tier==='hard'?grids.map(g=>sum([g[0],g[2],g[4],g[6],g[8]])):[]]);
  return;
 }
 const a=values(marks);
 const len=({M02:7,M03:9,M04:5,M08:7,M10:5})[c];
 if(len){
  assert.equal(a.length,3*len);
  const centers=[];
  for(let j=0;j<3;j++){
   const set=a.slice(j*len,(j+1)*len);
   assert.deepEqual(sorted(set),nums.slice(0,len));
   const k=(len-1)/2;
   equalLines(set,Array.from({length:k},(_,i)=>[i+1,0,i+1+k]));
   centers.push(set[0]);
  }
  assert.equal(new Set(centers).size,3);
  assert.deepEqual(ans,[...centers,...v.prompt.includes('합도')?[sum(centers)]:[]]);return;
 }
 assert.deepEqual(sorted(a),nums.slice(0,a.length));
 const lines=({
  M12:[[0,1,3],[0,2,5],[3,4,5]],M13:[[0,1,3],[1,2,5],[2,3,4]],
  M14:[[0,1],[1,2,3],[3,4]],M15:[[0,1,3,6],[0,2,5,6],[3,4,5,6]],
  M16:[[1,0,3],[2,0,4],[1,2,3,4]]
 })[c];
 const total=equalLines(a,lines);
 if(!['M14','M16'].includes(c))assert.equal(total,nums.at(-1));
 if(c==='M14')assert.deepEqual(ans.slice(0,5),a);
 if(c==='M16')assert.equal(ans[0],a[0]);
 if(v.tier==='hard')assert.equal(ans.at(-1),c==='M16'?total:sum(a.filter((_,i)=>lines.filter(l=>l.includes(i)).length===2)));
}

// Independently reconstruct uninterrupted sides from the printable student drawing.
const cross=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
const eps=1e-5;
function figures(lines){
 const pts=[];
 function add(p){if(!pts.some(a=>Math.hypot(a[0]-p[0],a[1]-p[1])<eps))pts.push(p)}
 for(const [a,b] of lines){
  add(a);add(b);
  for(const [u,v] of lines){
   const x=cross(u,v,a),y=cross(u,v,b);
   if(Math.abs(x-y)<eps||x*y>eps||cross(a,b,u)*cross(a,b,v)>eps)continue;
   add(a.map((e,k)=>e+(b[k]-e)*x/(x-y)));
  }
 }
 function joined(a,b){
  const k=Math.abs(a[0]-b[0])>eps?0:1;
  const spans=lines.filter(l=>l.every(t=>Math.abs(cross(a,b,t))<eps)).map(l=>sorted(l.map(t=>t[k]))).sort((x,y)=>x[0]-y[0]);
  let [z,end]=sorted([a[k],b[k]]);
  for(const [l,r] of spans)if(l<=z+eps)z=Math.max(z,r);
  return z>=end-eps;
 }
 const adj=pts.map(a=>pts.filter(b=>b!==a&&joined(a,b)));
 const connected=(a,b)=>adj[pts.indexOf(a)].includes(b);
 const triangles=[],quads=[];
 for(const [i,a] of pts.entries())for(const b of adj[i])if(pts.indexOf(b)>i){
  for(const c of adj[pts.indexOf(b)])if(pts.indexOf(c)>i&&cross(a,b,c)>eps){
   if(connected(c,a))triangles.push([a,b,c]);
   for(const d of adj[i])if(pts.indexOf(d)>i&&connected(d,c)&&cross(b,c,d)>eps&&cross(c,d,a)>eps&&cross(d,a,b)>eps)quads.push([a,b,c,d]);
  }
 }
 return {triangles,quads,pts};
}
const inside=(q,t)=>q.every((a,i)=>cross(a,q[(i+1)%q.length],t)>eps);
function geometry(c,v){
 const nums=numbers(v.prompt);
 const dots=Array.from(v.visual.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g),m=>[+m[1],+m[2]]);
 const choose=x=>x*(x-1)/2;
 if(c==='G05'||c==='G10'){
  const a=dots.filter(t=>t[1]===dots[0][1]).length,b=dots.length-a;
  return [c==='G05'?choose(a)*choose(b):choose(dots.length)*(dots.length-2)/3-choose(a)*(a-2)/3-choose(b)*(b-2)/3];
 }
 if(c==='G18'){
  let count=0;
  const board=dots.slice(0,v.original?24:undefined);
  for(const [x,y] of board)for(const [u,w] of board)if(x<u&&y<w){
   const n=board.filter(([a,b])=>((x===a||u===a)&&y<=b&&b<=w)||((y===b||w===b)&&x<a&&a<u)).length;
   if(n===nums[0])count++;
  }
  return [count];
 }
 const lines=Array.from(v.visual.matchAll(/<path d="M([^"]+)"/g),m=>m[1].split('L').map(t=>t.split(',').map(Number)));
 const panels=['G03','G08'].includes(c)?[0,1]:[0];
 return panels.flatMap(j=>{
  const edges=lines.filter(l=>Math.floor(l[0][0]/216)===j);
  const {triangles,quads,pts}=figures(edges);
  if(c==='G14'){
   // Each cut across a triangle adds one region, plus one per internal crossing.
   const pieces=triangles.map(q=>1+edges.filter(([a,b])=>q.some(t=>cross(a,b,t)<-eps)&&q.some(t=>cross(a,b,t)>eps)).length+pts.filter(p=>inside(q,p)).length);
   return [Math.abs(pieces.filter(x=>x===nums[0]).length-pieces.filter(x=>x===nums[1]).length)];
  }
  if(c==='G12'){
   const [x,y]=labels(v.visual)[0];
   return [quads.filter(q=>inside(q,[x,y-5])).length];
  }
  if(c==='G13'&&/^한 변이 (한 칸인|두 칸 이상인)/.test(v.prompt)){
   const side=q=>Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]);
   const min=Math.min(...triangles.map(side));
   return [triangles.filter(q=>(side(q)<min+eps)===v.prompt.includes('한 칸인')).length];
  }
  if(c==='G13'&&v.tier==='hard'){
   const up=triangles.filter(q=>{const [a,b]=sorted(q.map(t=>t[1]));return b-a>eps}).length;
   return [up,triangles.length-up];
  }
  if(['G11','G19'].includes(c))return [triangles.length,quads.length];
  return [['G01','G04','G08'].includes(c)?quads.length:triangles.length];
 });
}
const ledger={G01:[36],G03:[5,16],G04:[14],G05:[9],G08:[12,7],G09:[9],G10:[9],G11:[5,6],G12:[7],G13:[27],G14:[0],G18:[10],G19:[8,13]};
export function checkOriginal(row){
 const lesson=introData('/api/lesson',row);
 assert.equal(lesson.inkSteps.length,3);
 assert.equal(new Set(lesson.inkSteps.map(s=>s.figure)).size,3,row.code);
 const base=introData('/api/item',row);
 if(row.code==='M01'){
  const dots=Array(9).fill(0);
  for(const m of lesson.visual.matchAll(/<circle cx="([0-9]+)" cy="([0-9]+)"/g))dots[Math.floor(+m[1]/46)+3*Math.floor(+m[2]/46)]++;
  assert.deepEqual(dots,numbers(lesson.answer));
 }else if(['M05','M06','M11','M17','M18'].includes(row.code)){
  magic(row.code,{...base,solpic:lesson.visual,answer:lesson.answer});
 }else if(row.code==='M09'){
  assert.equal(equalLines(numbers(lesson.answer),[[0,3,6],[1,4,7],[2,5,8],[0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6]]),21);
 }else if(row.code.startsWith('M')){
  const board=values(lesson.visual.split('</g>')[1]);
  const finals={M02:[1,4,7],M03:[1,5,9],M04:[4,6,8],M08:[2,5,8],M10:[2,4,6]};
  if(finals[row.code]){
   const states=['M04','M08'].includes(row.code)?lesson.inkSteps.map(x=>values(x.figure.split('</g>')[1])):finals[row.code].map((_,i)=>board.slice(i*board.length/3,(i+1)*board.length/3));
   assert.deepEqual(states.map(a=>a[0]),finals[row.code]);
   for(const a of states)equalLines(a,Array.from({length:(a.length-1)/2},(_,i)=>[i+1,0,i+(a.length+1)/2]));
  }else{
   const key={M12:[1,6,5,2,4,3],M13:[5,2,4,6,3,7],M14:[5,1,3,2,4],M15:[1,7,6,2,5,3,4],M16:[5,1,3,4,2]};
   assert.deepEqual(board,key[row.code]);
  }
 }
 if(ledger[row.code]){
  const v=introData('/api/item',row);
  assert.deepEqual(geometry(row.code,{...v,original:true}),ledger[row.code],row.code);
  assert.deepEqual(numbers(lesson.answer).slice(-ledger[row.code].length),ledger[row.code]);
 }
}
export function checkFirst(c,v){
 if(c.startsWith('M'))return magic(c,v);
 assert.deepEqual(geometry(c,v),numbers(v.answer).slice(c==='G01'?-1:0),c+' '+v.tier+' '+v.answer);
}
