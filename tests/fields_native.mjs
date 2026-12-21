import assert from 'node:assert/strict';
import {fieldData,fieldsRows} from '../site/fields_lessons.js';
import {fieldPool,practiceKind} from '../site/fields_bank.js';
import {entries} from '../site/fields_full_data.js';
import {diagrams} from '../site/fields_redraw_data.js';
import {nativeFigure} from '../site/fields_native.js';

const eq=assert.deepEqual, nums=s=>(s.match(/\d+/g)||[]).map(Number);
const sum=a=>a.reduce((x,y)=>x+y,0);
const words=s=>[...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m=>m[1]);
const seq=n=>Array.from({length:n},(_,i)=>i);
const sticks=[63,6,91,79,102,109,125,7,127,111];
const bits=x=>x.toString(2).split('1').length-1;
const banned=/<image|<foreignObject|data:image|assets\/basic|NaN|Infinity|undefined/;
export function checkNative(c,v){
  const {prompt:p,answer:a,visual:s,solpic:k,solution}=v;
  eq(c,v.family);eq(v.kind,'유사문제');
  assert(a.trim()&&p.trim()&&solution.trim());
  assert.doesNotMatch([p,s,k,a,solution].join(' '),banned);
  const z=nums(p),result=nums(a),t=words(s);
  if(a.includes('풀이 그림'))assert(k&&k!==s,c);
  if(['u52b','u55a'].includes(c)){
    const rows=a.split(' / '),n=rows.length,expected=seq(n).map(i=>i+1).join('');
    eq(n,c==='u52b'?5:9);
    for(let i=0;i<n;i++){
      eq([...rows[i]].sort().join(''),expected);
      eq(rows.map(r=>r[i]).sort().join(''),expected);
      if(n===9)eq(seq(9).map(j=>rows[3*Math.floor(i/3)+Math.floor(j/3)][3*(i%3)+j%3]).sort().join(''),expected);
    }
  }
  if(s.includes('가로와 세로의 색칠한 칸 수')){
    const clues=words(k).map(Number),n=clues.length/2;
    const fill=[...k.matchAll(/<rect [^>]*fill="([^"]+)"/g)].map(m=>Number(m[1]==='#65b8cc'));
    eq(fill.length,n*n);
    for(const j of seq(n)){
      eq(sum(fill.slice(j*n,(j+1)*n)),clues[2*j]);
      eq(sum(seq(n).map(i=>fill[n*i+j])),clues[2*j+1]);
    }
  }
  if(s.includes('가쿠로')){
    const cells=[...k.matchAll(/<text x="([^"]+)" y="([^"]+)" [^>]+>(\d+)<\/text>/g)].map(m=>m.slice(1).map(Number));
    for(const axis of [0,1]){
      const coords=[...new Set(cells.map(v=>v[axis]))].sort((a,b)=>a-b);
      for(const val of coords.slice(1)){
        const [total,...vals]=cells.filter(o=>o[axis]===val).sort((a,b)=>a[1-axis]-b[1-axis]).map(o=>o[2]);
        eq(total,sum(vals));
      }
    }
  }
  if(c==='m83a'||c==='m106a'){
    const n=c==='m83a'?2:3,cells=result.slice(0,n*n),totals=words(k).slice(n*n).map(Number);
    assert(cells.every(x=>[10,50,100,500].includes(x)));
    if(n===2)eq(new Set(cells).size,4);
    for(const i of seq(n)){
      eq(sum(cells.slice(i*n,i*n+n)),totals[i*2]);
      eq(sum(seq(n).map(j=>cells[j*n+i])),totals[i*2+1]);
    }
  }
  if(c==='m86a'||c==='m90a'){
    const count=z[4],values=result.slice(0,count);
    eq(sum(values),z[5]);eq(words(k).map(Number),values);
    if(count===6)eq(new Set(values).size,4);
    eq(values.filter(x=>x===10).length,1);
  }
  if(['m83b','m86b'].includes(c)){
    const rows=(Math.sqrt(1+8*z[0])-1)/2;
    // Overlap is maximal for centered rows or half a spacing to either side.
    const keep=Math.max(...seq(2*rows).map(t=>sum(seq(rows).map(i=>t-i>=rows?0:Math.max(0,Math.min(i+1,t-i+1))))));
    eq(result[0],z[0]-keep);
  }
  if(['m89a','m106b'].includes(c)){
    const n=Math.sqrt(z[0]);eq(result[0],sum(seq(n).map(i=>Math.max(0,n-(2*i+1)))));
    eq((k.match(/stroke-width="2.6"/g)||[]).length,result[0]);
    eq((k.match(/stroke-width="2.4"/g)||[]).length,result[0]);
  }
  if(c==='m85b')eq((k.match(/<path /g)||[]).length-(s.match(/<path /g)||[]).length,result[0]);
  if(c==='m89b')eq((k.match(/<path /g)||[]).length,9);
  if(c==='m79b'||c==='m72a'||c==='m78a'){
    const goal=c==='m79b'?z[2]:z[0],win=[false],m=c==='m78a'?5:2;
    for(let i=1;i<=goal;i++)win.push(win.slice(-m).includes(false));
    eq(a,win[goal]?'민서':'수아');
  }
  if(c==='m77a')eq(a.split(' / ')[0],z[1]%4?'먼저':'나중');
  if(c==='l14b'){
    const [x,y,j]=result;
    const firstMove=s.indexOf('옮기기')<s.indexOf('더하기');
    assert(s.includes('옮기기')&&s.includes('더하기'));
    for(const [u,v,move] of [[x,y,firstMove],[y,j,!firstMove]]){
      eq(bits(sticks[v]&~sticks[u]),1);
      eq(bits(sticks[u]&~sticks[v]),Number(move));
    }
    if(v.tier==='hard')eq(result.slice(3),[x,y,j].map(i=>bits(sticks[i])));
  }
  if(c==='l18b'){eq(sum(result.slice(0,3)),z[1]);eq(sum(result.slice(0,3).map(i=>bits(sticks[i]))),z[0]);}
  if(c==='l89b'||c==='l91a'){
    const data=c==='l89b'?z:t.map(Number);
    eq([...result].sort(),data.flatMap(x=>data.filter(y=>c==='l89b'||y!==x).map(y=>10*x+y)).sort());
  }
  if(c==='l90a'||c==='l87a'||c==='l88a'||c==='l85b'){
    if(c==='l90a'){
      const orders=a.split(', ');eq(new Set(orders).size,6);
      for(const r of orders){eq(new Set(r.split(' → ')).size,4);assert(p.includes(r.split(' → ').at(-1)))}
    }else eq(result[0],c==='l87a'?2:6);
  }
  if(c==='l42b')eq(sum(result)+sum(z.slice(10)),sum(z.slice(0,10)));
  if(c==='l40b'){
    const f=t.filter(x=>/^\d+$/.test(x)).map(Number);
    const [x,y,u,w,r]=result;eq(x+f[0],y);eq(f[1]+f[2],u);eq(f[0]-f[1],w);eq(y-u,r);eq(x-f[2],f[3]);
  }
  if(c==='l26b')eq(a,(z[0]-z[1])%2?'홀수':'짝수');
  if(c==='l28b')eq(a,(z[1]+z[0]*z[2])%2?'홀수':'짝수');
  if(c==='l29a')eq(a,z[2]%2?'홀수':'짝수');
  if(c==='l30b')eq(a,'짝수');
  if(c==='l52a')eq(result[0],Number(t.slice(-4,-2).join(''))-Number(t.at(-2)));
}
const targets=fieldsRows.filter(r=>diagrams[r.code+'0']);
eq(targets.length,362);eq(Object.keys(diagrams).length,372);
let variants=0;
for(const r of targets){
  const c=r.code;
  eq(practiceKind(r),'유사문제');
  const student=fieldData('/api/item',r),lesson=fieldData('/api/lesson',r);
  assert(!student.answer&&!student.solution);
  for(const [tag] of entries[c].fig){
    const [base]=nativeFigure(tag,0,0,0,1);
    assert(base);eq(nativeFigure(tag,0,0,0,1)[1],'');
    for(let i=1;i<=3;i++){
      const [sheet,ink]=nativeFigure(tag,i,0,0,1);eq(sheet,base);assert(ink,tag+' '+i);
    }
  }
  const frames=[student.visual,...lesson.inkSteps.map(s=>s.figure)];
  eq(new Set(frames).size,4,c);assert.doesNotMatch(frames.join(''),banned);
  for(const tier of ['easy','same','hard']){
    const pool=fieldPool(r,tier);assert(pool.length>=4,c);
    for(const v of pool){eq(v.kind,'유사문제');variants++}
  }
}
console.log('필즈 베이직 원문·그림·유사문항',targets.length,Object.keys(diagrams).length,variants);
