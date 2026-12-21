import {checkNative} from './fields_native.mjs';
import {focusedCodes} from '../site/fields_practice.js';
import {checkPractice} from './fields_practice.mjs';
import assert from 'node:assert/strict';
import {entries} from '../site/fields_full_data.js';
import {fieldsRows,fieldData} from '../site/fields_lessons.js';
import {practiceKind,fieldPool} from '../site/fields_bank.js';

const nums=s=>(s.match(/\d+/g)||[]).map(Number);
const texts=v=>[...v.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m=>m[1]);
const idx='㉠㉡㉢㉣㉤㉥',range=n=>Array.from({length:n},(_,i)=>i);
const total=a=>a.reduce((v,b)=>v+b,0);
const eq=assert.deepEqual;
const originalAnswers={
  u33a:'97, 17',u34b:'70, 27',u35a:'75, 13',u35b:'41',u36a:'5개',u36b:'6개',u37a:'12, 14, 32, 34',
  u37b:'6개',u38a:'95, 10',u38b:'지호',u39a:'5개',u39b:'91, 59',u40a:'63, 36',u40b:'70, 37',
  u41a:'76, 67',u41b:'10개',u42a:'13, 31, 40',u42b:'168',u43a:'65',u43b:'101, 111, 1111, 121, 1221',
  u98a:'74, 20',u98b:'59, 21',u99a:'6개',u99b:'78',u78b:'빨간 공은 6번 칸, 파란 공은 5번 칸',
  u72b:'노란색 별',u46b:'4132 / 2314 / 1243 / 3421'
};
for(const [code,answer]of Object.entries(originalAnswers))eq(entries[code].answer,answer,code);
function latin(v){
  const sudoku=v.visual.includes('"스도쿠"'),n=v.answer.split(' / ').length;
  const a=v.visual.split('<rect ').slice(1).map(x=>+(x.match(/>(\d)<\/text>/)?.[1]||0));
  eq(a.length,n*n);
  const solutions=[];
  function solve(){
    const i=a.indexOf(0);
    if(i<0){solutions.push(a.join(''));return}
    for(let val=1;val<=n;val++){
      if(a.some((v,k)=>v===val&&(i%n===k%n||Math.floor(i/n)===Math.floor(k/n)||sudoku&&(k&10)===(i&10))))continue;
      a[i]=val;solve();a[i]=0;
    }
  }
  solve();eq(solutions,[v.answer.replaceAll(' / ','')]);
}
const stickPaths=['M0 0h28','M32 4v28','M32 40v28','M28 72H0','M-4 68V40','M-4 32V4','M0 36h28'];
const digitMasks=[63,6,91,79,102,109,125,7,127,111];
const sticks=s=>[...s.matchAll(/<g transform="translate[^>]*>(.*?)<\/g>/g)].map(m=>{
  const mask=total(stickPaths.map((x,i)=>m[1].includes('"'+x+'"')?2**i:0));
  assert(digitMasks.includes(mask));return mask;
});
const size=m=>m.toString(2).replaceAll('0','').length;
function matches(v){
  const orig=sticks(v.visual),ans=nums(v.answer);
  if(!v.visual.includes('성냥개비 식')){
    const used=total(orig.map(size));
    eq(ans,[v.tier==='hard'?nums(v.prompt)[0]-used:used]);return;
  }
  const op=texts(v.visual)[0],answers=[];
  const wantRemoved=v.prompt.includes('더하여')?0:1,wantAdded=v.prompt.includes('빼서')?0:1;
  for(let i=0;i<10;i++)for(let j=0;j<10;j++){
    const k=op==='+'?i+j:i-j;
    if(k<0||k>9)continue;
    const goal=[i,j,k].map(x=>digitMasks[x]);
    if(total(goal.map((x,h)=>size(x&~orig[h])))===wantAdded&&total(goal.map((x,h)=>size(orig[h]&~x)))===wantRemoved)answers.push([i,j,k]);
  }
  eq(answers,[ans.slice(0,3)]);
  eq(sticks(v.solpic),answers[0].map(i=>digitMasks[i]));
  if(v.tier==='hard')eq(ans[3],total(sticks(v.solpic).map(size)));
}
function verify(v,u,code){
  const parity=n=>n%2?'홀수':'짝수';
  if(code==='m31b'){
    const points=Array.from(v.solpic.matchAll(/<circle cx="(\d+)" cy="(\d+)"/g),m=>[+m[1],+m[2]]);
    const path=v.solpic.match(/<path d="M([^"]+)"/)[1].split('L').map(x=>x.split(' ').map(Number));
    eq(path.length,5);eq(points.length,10);eq(path[0],points.pop());
    for(const [x,y] of points)assert(path.slice(1).some(([u,w],i)=>{
      const [a,b]=path[i];
      return (x-a)*(w-b)===(y-b)*(u-a)&&(x-a)*(x-u)<=0&&(y-b)*(y-w)<=0;
    }));
    if(v.tier==='hard')eq(path[4],nums(v.visual.match(/<rect x="\d+" y="\d+"/)[0]).map(n=>n+10));
    if(v.tier==='easy')eq(v.visual.match(/<path d="M([^"]+)"/)[1],path.slice(0,2).map(p=>p.join(' ')).join('L'));
    return;
  }
  if(code==='l21a'){
    const [a,b=0]=nums(v.prompt);
    eq(v.answer,v.tier==='easy'?parity(a-b):`⑴ ${parity(a-b-2)} ⑵ ${parity(a-b-1)}`);return;
  }
  if(code==='l27a'){
    const values=nums(v.prompt),used=values.pop();
    if(v.tier==='easy')values.pop();
    eq(v.answer,parity(total(values.map(m=>new Date(2026,m,0).getDate()))-used));return;
  }
  if(code==='l96b'){
    const known=total(nums(v.prompt));
    if(v.tier==='easy')eq(v.answer,parity(known));
    else eq(parity(known+(v.answer==='홀수'?1:2)),v.prompt.match(/합이 (홀수|짝수)/)[1]);
    return;
  }
  const {prompt:p,visual:s,answer:a}=v,t=texts(s),z=nums(p),ans=nums(a),e=v.tier==='easy',h=v.tier==='hard';
  if(s.includes('순서 정하기')){
    const fixed=p.includes('자리는');
    eq(new Set(t).size,t.length);
    eq(ans,[range(t.length-Number(fixed)).reduce((a,i)=>a*(i+1),1)]);
    const ways=v.solution.split('. ').at(-1).split('의 ')[0].split(', ');
    eq(new Set(ways).size,ans[0]);
    for(const w of ways){
      const items=w.split('→');eq([...items].sort(),[...t].sort());
      if(fixed)eq(items.at(p.includes('첫 자리')?0:-1),t[0]);
    }
  }else if(u==='u3'||u==='l7'){
    const digits=t.map(Number),count=z[0],choices=[];
    function grow(n,left,depth){
      if(depth===0){
        if(p.includes('짝수')&&n%2||p.includes('홀수')&&!(n%2)||p.includes('반드시')&&n%10!==z[1])return;
        choices.push(n);return;
      }
      for(const x of left)if(n||x)grow(n*10+x,left.filter(v=>x!==v),depth-1);
    }
    grow(0,digits,count);choices.sort((a,b)=>a-b);
    if(u==='l7')eq(ans,choices);
    else{if(p.includes('큰'))choices.reverse();eq(ans,[choices[(z[2]||1)-1]])}
  }else if(u==='u4'){
    if(!s.includes('한 줄 색칠'))latin(v);
    else{
      const blocks=nums(t[0]),n=s.split('<rect ').length-1;
      const result=blocks.map(b=>'■'.repeat(b)).join('□');eq(result.length,n);eq(a,h?result.indexOf('□')+1+'번째':result);
    }
  }else if(s.includes('공이 움직이는 규칙')){
    const positions=html=>[...html.matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="[67]"/g)].map(m=>{
      const x=+m[1],cx=x<180?88:x<360?270:452;
      return (Math.round(Math.atan2(x-cx,84-(+m[2]))*4/Math.PI)+8)%8+1;
    });
    const shown=positions(s),n=shown.length/2;
    const target=nums(t.at(-1))[0],last=shown.slice(0,n);
    for(let i=1;i<target;i++)for(let j=0;j<n;j++)last[j]=(last[j]+shown[n+j]-shown[j]+7)%8+1;
    eq(ans,last);eq(positions(v.solpic).slice(-n),last);
  }else if(['u5','u6'].includes(u)){
    const period=t.indexOf(t[0],1);
    const colors=[...s.matchAll(/<text [^>]*fill="([^"]+)"/g)].map(m=>({'#c63358':'빨간색','#1b57a5':'파란색','#00826c':'초록색'})[m[1]]);
    const i=z.at(-1)-1;eq(a,(u==='u6'?colors[i%colors.indexOf(colors[0],1)]+' ':'')+t[i%period]);
  }else if(u==='u7'){
    const [[a,b],[c,d],[x]]=t.map(nums);eq(ans,[b+(x-a)*(d-b)/(c-a)]);
  }else if(u==='m1'){
    assert(s.includes('색종이 접고 자르기')&&v.solpic!==s);
    assert.doesNotMatch(s+v.solpic,/<image|data:image/);
  }else if(u==='m2'){
    const points=[...s.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)].map(m=>m[1]+' '+m[2]);
    const edges=[...s.matchAll(/<path d="M([^L"]+)L([^"]+)"/g)].flatMap(m=>m.slice(1));
    const odd=points.map((v,i)=>edges.filter(x=>x===v).length%2?idx[i]:'').filter(Boolean);
    eq(a,e?odd.length+'개':odd.length>2?'불가능':h?(odd.length?odd:[...idx.slice(0,points.length)]).join(', '):'가능');
  }else if(u==='m3'){
    if(s){
      const lengths=[...s.matchAll(/<path d="M[^"]+?(h50v[^"]+)"/g)].map(m=>total(nums(m[1]))/25*z[0]);
      eq(ans,e?[lengths[0]]:h?[lengths[1]-lengths[0]]:lengths);
    }else{const [full,big,small]=z;eq(ans,[(full-(h?2*big:0))/small-(e||h?0:full/big)])}
  }else if(u==='m4'){
    const [,square]=nums(t[0]),[,tri]=nums(t[1]),[b,c]=nums(t[2]);eq(ans,[square*(e?b:b*tri+c)]);
  }else if(u==='m5'){
    const [x,y,m,o]=z;
    if(p.includes('둘 중 하나라도 좋아하는 학생은 몇')||p.includes('수영도 좋아하지 않는 학생은 몇')){
      const inside=h?m+y:x+y-m;
      eq(ans,[o===undefined?inside:o-inside]);
    }else if(e)eq(ans,[x-m]);else eq(ans,range(Math.min(x,y)+1).filter(both=>x-both+y+(o||0)===m));
  }else if(u==='m6'){
    if(p.includes('1개 또는 3개')){
      const can=[false];
      for(let n=1;n<=z[0];n++)can.push(!can[n-1]||n>=3&&!can[n-3]);
      const moves=[1,3].filter(i=>!can[z[0]-i]);
      eq(a,e?'짝수':h?moves.map(v=>v+'개').join(', ')||'없음':can.at(-1)?'먼저 하는 사람':'나중에 하는 사람');
      return;
    }
    const wins=[false],max=z.at(-1);
    for(let left=1;left<=z[0];left++)wins.push(range(Math.min(left,max)).some(i=>!wins[left-1-i]));
    if(e)eq(a,wins.at(-1)?'먼저 하는 사람':'나중에 하는 사람');
    else eq(ans,range(max).map(i=>i+1).filter(i=>!wins[z[0]-i]));
  }else if(u==='m7'){
    if(p.includes('원짜리')){
      const [x,y,count]=z;
      if(e)eq(ans,[x*z.at(-1)+y*(count-z.at(-1))]);
      else eq(ans,range(count+1).filter(i=>x*i+y*(count-i)===z[3]).map(i=>h?Math.abs(count-2*i):i));
    }else eq(ans,[h?(z[0]-1)/2:3+2*(z[0]-1)]);
  }else if(u==='l1')matches(v);
  else if(u==='l2'){
    if(p.includes('뒤집'))eq(a,((e?z[0]:z[0]*z[1])+Number(h))%2?'뒷면':'앞면');
    else eq(a,total(z)%2?'홀수':'짝수');
  }else if(u==='l3'){
    const [x,,,y,row1,row2,col1,col2]=t.map(Number);
    const b=row1-x,c=col1-x,d=col2-b;eq(c+d,row2);if(e)eq(d,y);
    eq(ans,h?[Math.abs(x+d-b-c)]:e?[b,c]:[b,c,d]);
  }else if(u==='l4'){
    eq(ans,[z.at(-2)+z.at(-1)*(h?z[0]:1)+(e?0:2)]);
  }else if(u==='l5'){
    const bars=t.map((_,i)=>s.split('</text>')[i+1].split('<rect ').length-1);
    eq(ans,[e?bars[0]:h?2*bars[2]-total(bars):total(bars)]);
  }else if(u==='l6'){
    const spinner=s.includes('회전판'),counts=spinner?s.split('<circle ').filter(x=>x.includes('<path ')).map(x=>x.split('<path ').slice(1).join('').split('fill="#14529a"').length-1):s.split('</text>').slice(1).map(x=>x.split('fill="#1b57a5"').length-1);
    const order=range(counts.length).sort((i,j)=>counts[j]-counts[i]);
    if(p.includes('가능성이 같은'))eq(a,idx[counts.indexOf(z[0]/2)]);
    else eq(a,e||spinner&&!h?idx[order[0]]:order.map(i=>idx[i]).join(', ')+(h&&!spinner?' / '+(idx[counts.indexOf(0)]||'없음'):''));
  }else assert.fail(u);
}
let count=0;
for(const r of fieldsRows.filter(r=>entries[r.code])){
  const {unit}=entries[r.code],ink=fieldData('/api/lesson',r).inkSteps;
  const used=new Set();
  for(const step of ink){
    const str=step.anchors[0],pos=r.prompt.indexOf(str);assert(pos>=0);
    for(let i=pos;i<pos+str.length;i++){assert(!used.has(i),r.code);used.add(i)}
  }
  for(const tier of ['easy','same','hard'])for(const v of fieldPool(r,tier)){
    eq(v.kind,practiceKind(r));
    try{if(v.family)checkNative(r.code,v);else if(focusedCodes.has(r.code))checkPractice(r.code,v);else verify(v,unit,r.code);count++}catch(err){console.error(r.code,v.ref,v.prompt,v.answer);throw err}
  }
}
console.log('신규 문제은행 정답 검산',count);
