import assert from 'node:assert/strict';
import {fieldData,fieldsRows} from '../site/fields_lessons.js';
import {fieldPool,mazeRoutes} from '../site/fields_bank.js';
import {lectureCue} from '../site/fields_videos.js';
import {variants} from '../site/public_variants.js';
import {search} from '../site/public_search.js';

const tiers=['easy','same','hard'], refs=new Set(), content=new Set(), counts=[0,0,0];
const latin=[];
for(const a of ['123','132','213','231','312','321'])for(const b of ['123','132','213','231','312','321']){
  if([...a].some((x,i)=>x===b[i]))continue;
  latin.push(a+b+[...a].map((x,i)=>6-x-b[i]).join(''));
}
const numbers=s=>Array.from(s.matchAll(/\d+/g),m=>+m[0]);
const texts=s=>Array.from(s.matchAll(/<text [^>]*>([^<]*)<\/text>/g),m=>m[1]);
function verify(code,v){
  const a=numbers(v.prompt),ans=numbers(v.answer);
  const symbols='㉠㉡㉢㉣㉤';
  const order=counts=>[...counts.keys()].sort((i,j)=>counts[j]-counts[i]).map(i=>symbols[i]);
  const labels=texts(v.visual);
  if(code==='u1'){
    const value={I:1,V:5,X:10,L:50};
    const roman=v.prompt.split('나타내세요. ')[1].split(', ');
    assert.deepEqual(ans,roman.map(s=>[...s].reduce((a,c,i)=>a+(value[c]<value[s[i+1]]?-value[c]:value[c]),0)));
  }
  if(code==='u5'||code==='u6'){
    const columns=new Map();
    for(const [,x,color] of v.visual.matchAll(/<path d="M([\d.]+) [^"]+"[^>]*fill="(#ffbe65|#ffbf28|#008270)"/g)){
      const col=columns.get(x)||{color,n:0};
      col.n++;columns.set(x,col);
    }
    const heights=[...columns.values()].map(c=>c.n);
    let i=1;
    while(i<heights.length&&!heights.every((v,j)=>v===heights[j%i]))i++;
    assert(i<=heights.length/2);assert.equal(ans[0],heights[heights.length%i]);
    if(code==='u6')assert.equal(v.answer.includes('초록색'),[...columns.values()].at(-1).color==='#ffbf28');
  }
  if(code==='u7'){
    const digits=String(a.at(-1)).split('').map(Number);
    const [x,y]=digits;
    assert.equal(ans[0],a[1]===6?x+y:a[1]===2?Math.abs(x-y):x*y);
  }
  if(code==='m1'){
    const dots=Array.from(v.solpic.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g),m=>[+m[1],+m[2]]);
    const [x,y]=dots.shift(), X=x+270;
    assert.equal(dots.length,ans[0]);
    const expected=[X,862-X].flatMap(a=>(v.prompt.includes('다시')?[y,216-y]:[y]).map(b=>a+','+b));
    assert.deepEqual(dots.map(t=>t.join(',')).sort(),expected.sort());
  }
  if(code==='m2'){
    const choices=[...v.visual.matchAll(/<g transform="[^"]+">(.*?)<\/g>/g)];
    let closed=0;
    choices.forEach(([_,svg],i)=>{
      const ends={};
      for(const seg of svg.matchAll(/<path d="M(-?\d+) (-?\d+)L(-?\d+) (-?\d+)"[^>]*stroke-width="11"/g)){
        const [,x,y,u,w]=seg;
        assert.equal(Math.hypot(x-u,y-w),32);
        for(const p of [[x,y],[u,w]])ends[p]=(ends[p]||0)+1;
      }
      if(Object.values(ends).every(n=>n===2)){assert.equal(v.answer,symbols[i]);closed++}
      else assert.deepEqual(Object.values(ends).sort(),[1,1,1,2,3]);
    });
    assert.equal(closed,1);
  }
  if(code==='m4'){
    const heavier=new Map();
    for(let i=0;i<labels.length;i+=2)heavier.set(labels[i],labels[i+1]);
    const start=labels.find(x=>![...heavier.values()].includes(x));
    const result=[start];while(heavier.has(result.at(-1)))result.push(heavier.get(result.at(-1)));
    assert.equal(v.answer,v.tier==='easy'?start:result.join(', '));
  }
  if(code==='m5'){
    const expected=[];
    const key=v.prompt.includes('파란')?'#1954a7':v.prompt.includes('빨간')?'#c93356':'#008270';
    const opts=[...v.visual.matchAll(/<(path|circle) [^>]+>/g)];
    opts.forEach(([shape],i)=>{
      const color=shape.includes(key),sides=shape.startsWith('<path')&&shape.split('L').length===a[0];
      if(v.tier==='easy'?color:v.tier==='hard'?color!==sides:color&&sides)expected.push(symbols[i]);
    });
    assert.equal(v.answer,expected.join(', '));
  }
  if(code==='m6'){
    let left=a[0],first=false;
    while(left>0){left-=a[1];first=!first}
    assert.equal(left,0);assert.equal(first,v.answer.startsWith('먼저'));
  }
  if(code==='l1'){
    const source=v.visual.match(/성냥개비 숫자 (\d+)/)[1];
    const mask=[63,6,91,79,102,109,125,7,127,111];
    let best=0;
    for(let i=0;i<source.length;i++)for(let j=i?0:1;j<=9;j++){
      const x=mask[source[i]],y=mask[j];
      if(v.tier==='easy'&&(x&y)!==x)continue;
      if((x^y).toString(2).split('1').length===2)best=Math.max(best,Number(source.slice(0,i)+j+source.slice(i+1)));
    }
    assert.equal(ans[0],best);
  }
  if(code==='l4'){
    const units={'□':numbers(labels[0])[0],'△':numbers(labels[1])[0]/2};
    const total=s=>[...s].reduce((a,c)=>a+units[c],0);
    assert.equal(ans[0],total(labels[5])*10+total(labels[6]));
  }
  if(code==='l5'){
    const votes=v.prompt.split('. ')[1].split(', '),totals={};
    for(const vote of votes)totals[vote]=(totals[vote]||0)+1;
    const values=Object.values(totals),max=Math.max(...values);
    if(v.tier==='easy')assert.equal(ans[0],totals['김밥']);
    else assert.equal(totals[v.answer.split(',')[0]],max);
    if(v.tier==='hard')assert.equal(ans[0],max-Math.min(...values));
  }
  if(code==='l6'){
    const counts=v.visual.split('<text ').slice(0,-1).map(s=>(s.match(/#ffdc35/g)||[]).length);
    assert.equal(v.answer,v.tier==='easy'?order(counts)[0]:order(counts).join(', '));
  }
  if(code==='l7'){
    const names=v.prompt.split(' 학생')[0].split(', ');
    if(v.tier==='easy')assert.equal(ans[0],2);
    else{
      const orders=v.answer.split(' / ');
      assert.equal(new Set(orders).size,names.length===3?2:6);
      for(const s of orders){
        const result=s.split(' → ');
        assert.equal(result[0],names[0]);assert.deepEqual(result.sort(),[...names].sort());
      }
    }
  }
  if(code==='l8'){
    let sit=v.prompt.includes('앉은 자세');
    for(let i=0;i<a[0];i++)sit=!sit;
    assert.equal(v.answer,sit?'앉은 자세':'선 자세');
  }
  if(['u2','u2c','u2b','u8'].includes(code)){
    let count=0;
    for(let i=a[0];i<=a[1];i++){
      if(code==='u8')count+=Number(String(i).includes(String(a[2])));
      else if(code==='u2b')count+=String(i).split(String(a[2])).length-1;
      else count+=String(i).length;
    }
    assert.equal(ans.at(-1),code==='u2c'?count*a[2]:count);
  }
  if(code==='u3'){
    const rank=a.pop(),all=[];
    for(let i=98;i>=10;i--)if(i%11&&[...String(i)].every(x=>a.includes(+x)))all.push(i);
    assert.equal(ans[0],all[rank-1]);
  }
  if(code==='u4'){
    const given=Array(9).fill(null);
    for(const m of v.visual.matchAll(/<text x="(\d+)" y="(\d+)"[^>]*>(\d)<\/text>/g)){
      given[(m[1]-210)/60+3*(m[2]-44)/60]=m[3];
    }
    const matches=latin.filter(s=>given.every((x,i)=>!x||s[i]===x));
    assert.equal(matches.length,1);
    assert.equal(matches[0],texts(v.solpic).join(''));
    assert.equal(ans.join(''),[...matches[0]].filter((_,i)=>!given[i]).join(''));
  }
  if(code==='m3'){
    const lengths=Array.from(v.visual.matchAll(/<path d="(M[^"]+)"[^>]*stroke-width="5"/g),m=>{
      const c=numbers(m[1]);return c.slice(2).reduce((s,x,i)=>s+Math.abs(x-c[i]),0)/40;
    });
    const expected=lengths.map((v,i)=>[v,'㉠㉡㉢'[i]]).sort((a,b)=>b[0]-a[0]).map(a=>a[1]).join(', ');
    assert(v.answer.startsWith(expected));if(ans.length)assert.equal(ans[0],Math.max(...lengths)-Math.min(...lengths));
  }
  if(code==='m7'){
    let ways=0;
    for(let i=0;i<=a[4];i++)for(let j=0;j<=a[4]-i;j++)for(let k=0;k<=a[4]-i-j;k++)if(10*i+50*j+100*k+(a[4]-i-j-k)*500===a[5])ways++;
    assert.equal(ways,1);assert.equal(ans.length,a[4]);assert.equal(ans.reduce((s,x)=>s+x),a[5]);
  }
  if(code==='m8'){
    const win=[false];
    for(let i=1;i<=a[0];i++)win.push(win.slice(-a[2]).includes(false));
    assert(win[a[0]]&&!win[a[0]-ans[0]]);
  }
  if(code==='l2'){
    const cards=numbers(v.prompt.split(' 중 ')[0]),given=a.slice(cards.length).reduce((s,x)=>s+x,0);
    assert.equal(new Set(cards).size,cards.length);
    assert.deepEqual(ans,cards.filter(c=>(c+given)%2===Number(v.prompt.includes('홀수'))));
  }
  if(code==='l3'){
    const nums=texts(v.visual).slice(0,9).map(Number);
    const paths=mazeRoutes(nums).filter(r=>r.sum===a[0]);
    assert.equal(paths.length,1);
    assert.deepEqual(ans,paths[0].path.map(i=>nums[i]));
  }
}
let steps=0,cues=0;
assert.equal(new Set(fieldsRows.map(r=>r.id)).size,463);
for(const row of fieldsRows){
  const student=fieldData('/api/item',row),lesson=fieldData('/api/lesson',row);
  assert(search(row.book+' '+row.page+'쪽',fieldsRows).some(r=>r.id===row.id));
  assert(!student.answer&&!student.solution&&student.visual);
  if(lectureCue(row))cues++;
  if(row.chapter==='8')assert(!lectureCue(row));
  for(const s of lesson.inkSteps){
    assert(row.prompt.includes(s.anchors[0])&&s.text&&s.onProblem&&s.figure!==student.visual,row.code);
    steps++;
  }
  assert.equal(lesson.inkSteps.at(-1).figure,lesson.visual);
  for(const [i,level] of tiers.entries()){
    const pool=fieldPool(row,level);
    assert(pool.length>=4);
    assert.equal(new Set(pool.map(v=>v.prompt+v.visual)).size,pool.length);
    const skip=[];
    for(const v of pool){
      assert(v.prompt&&v.answer&&v.solution&&v.tier===level);
      assert(!/undefined|NaN|Infinity/.test(JSON.stringify(v)));
      assert(!refs.has(v.ref));refs.add(v.ref);counts[i]++;
      assert(!content.has(v.prompt+v.visual),row.code);content.add(v.prompt+v.visual);
      verify(row.code,v);
      const [item]=await variants({ids:[row.id],level,refs:[v.ref]},()=>pool);
      assert.equal(item.prompt,v.prompt);assert(!item.answer&&!item.solution&&!item.solpic);
      const [teacher]=await variants({ids:[row.id],level,refs:[v.ref],key:true},()=>pool);
      assert.equal(teacher.answer,v.answer);assert.equal(teacher.solution,v.solution);
    }
    for(let j=0;j<4;j++){
      const [item]=await variants({ids:[row.id],level,seed:'1234567890abcdef',skip},()=>pool);
      assert(!skip.includes(item.ref));skip.push(item.ref);
    }
  }
}
assert.equal(cues,371);assert.equal(steps,1391);
console.log({steps,cues,counts,variants:refs.size});
