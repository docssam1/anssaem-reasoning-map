import assert from 'node:assert/strict';
import {replacements} from '../site/replacements.js';
import {variants} from '../site/public_variants.js';
const ids='5d27f45b4d3b681e4b 361ea8ed0de58586d1 618b3de23c16d22f37 455f9e3c1c467ebf23 c755c7a99f82ac04b9 415841070d40182575 6f0f6ce0b733df1ef3 0a390c36f298087020 663a424bdcd58148d2 62b792a0af4f373271 550b82860869014c6a 7518ce84cdcaa6954d d917b690e510292164 05966277881fa25fda 8b447c7f3faa3dea25 9828cabd6532726e9b'.split(' ');
const nums=s=>s.match(/\d+(?:\.\d+)?/g)?.map(Number)||[];
const one=(n,f)=>{
  const matches=Array.from({length:n+1},(_,i)=>i).filter(f);
  assert.equal(matches.length,1);
  return matches[0];
};
// Read the *printed* operands, then enumerate possible answers using the
// forward problem. No dependency on the generator's hidden parameters.
function solve(i,v){
  const e=v.tier==='easy',h=v.tier==='hard';
  const z=nums(v.prompt),[a,b,c,d,f,g,j]=z;
  switch(i){
    case 0:{
      const n=e?a:new Date(2025,a,0).getDate()+(h?d:0);
      return [one(n,k=>(n-k)*b+k*c===(h?f:d))];
    }
    case 1:return [one(a,k=>(a-k)*b-c*k+(h?d:0)===(e||h?f:d))];
    case 2:return [one(30,k=>k>1&&b*(c*(k-1)+d*(31-k))-(h?f:0)===(h?g:f))];
    case 3:return [one(a,k=>b*k===c*(a-k-(h?d:0)))];
    case 4:return [one(a,k=>k*4+2*(a-k-(h?b:0))===(h?c:b))];
    case 5:{
      const x=one(c,k=>k*a+(c-k)*b+(h?f:0)===d);
      return e?[c-x]:[x,c-x];
    }
    case 6:return [one(a,k=>k*c-(a-k-(h?f:0))*d===0)];
    case 7:{
      const n=e?c:c-f;
      const x=one(n,k=>k*a+(n-k)*b===(e?d:g));
      const score=x*b+(n-x)*a;
      return h?[score,one(f,k=>g+k*b+(f-k)*a===d)]:[score];
    }
    case 8:{
      const sum=h?d+f:d,n=e?c:sum/c;
      assert(Number.isInteger(n));
      return [one(n,k=>a*k+(n-k)*b===sum)];
    }
    case 9:{
      const x=one(c,k=>k*a+(c-k)*b-(e?f:g*(f-j))===d);
      return [a,x,b,c-x];
    }
    case 10:{
      const n=b-(h?f:0),x=one(n,k=>a+k*c-(n-k)*d===(h?g:f));
      return [a+(n-x)*c-x*d];
    }
    case 11:return [Array.from({length:c+1},(_,k)=>k).find(k=>k*a-(c-k)*b>=d)];
    case 12:return [one(b,k=>c*(b-k)-a*b-(h?d:0)===(h||e?f:d))];
    case 13:return [one(b,k=>k>a&&(k-a)*c+(b-k+1)*d-(h?f:0)===(h?g:f))];
    case 14:return division(v);
    case 15:return angle(v);
  }
}

function division(v){
  const rows=s=>s.match(/aria-label="([^"]+)"/)[1].split(' ');
  const shown=rows(v.visual),solution=rows(v.solpic);
  for(const img of [v.visual,v.solpic]){
    const text=[...img.matchAll(/<text [^>]+>([^<]+)<\/text>/g)].map(m=>m[1]).join('');
    assert.equal(text,rows(img).join(''));
  }
  const [t,u]=shown[0],candidates=[];
  for(let d=100;d<=999;d++)for(let q=10*t;q<=10*t+9;q++){
    if(u!=='□'&&+u!==q%10)continue;
    const n=q*d+q,head=Math.floor(n/10);
    const digits=[q,d,n,head-head%d,(head%d)*10+n%10,d*(q%10),n%d].map(String);
    if(digits.every((s,j)=>s.length===shown[j].length&&[...s].every((c,k)=>shown[j][k]==='□'||shown[j][k]===c)))candidates.push(digits);
  }
  assert.deepEqual(candidates,[solution]);
  assert(v.solution.endsWith('='+v.answer+'입니다.'));
  return [+solution[2]];
}

function angle(v){
  const curves=[...v.visual.matchAll(/<polyline points="([^"]+)"/g)].map(m=>m[1].split(' ').map(x=>x.split(',').map(Number)));
  const [outer,p,[l,r],bisect]=curves;
  const [x,y,s,t]=nums(v.visual.match(/<path d="M([^"]+)"/)[1].replace(/A19 19 0 0 1 /,' '));

  const cross=([a,b],[c,d])=>a*d-b*c;
  const sub=([a,b],[c,d])=>[a-c,b-d];
  const w=sub(p[4],p[3]),u=sub(r,l),k=cross(sub(l,p[3]),u)/cross(w,u);
  assert(k>0&&k<1);
  const center=[p[3][0]+k*w[0],p[3][1]+k*w[1]];
  const inside=cross(sub(p[3],l),w)/cross(u,w);
  assert(inside>0&&inside<1);
  const delta=(a,b)=>Math.abs(Math.atan2(cross(a,b),a[0]*b[0]+a[1]*b[1])*180/Math.PI);
  const start=sub([x,y],center),end=sub([s,t],center);
  const close=(x,y)=>assert(Math.abs(x-y)<.03,[x,y]);
  close(Math.hypot(...start),19);close(Math.hypot(...end),19);
  const actual=delta(start,end);
  const acute=delta(start,sub(l,center))<1;
  const a=acute?sub(l,center):w,b=acute?w:u;
  close(delta(a,b),actual*(bisect?2:1));
  close(delta(start,!acute&&bisect?sub(bisect[1],center):a),0);
  close(delta(end,acute&&bisect?sub(bisect[1],center):b),0);
  assert.equal(v.tier==='hard',!!bisect);
  if(v.tier==='easy')close(nums(v.prompt)[0],delta(u,[1,0]));
  assert.equal(p.length,6);assert.deepEqual(outer.slice(0,2),p.slice(0,2));
  assert(v.solution.includes('='+v.answer));
  return [Math.round(actual*4)/4];
}

let count=0;
for(const level of ['easy','same','hard']){
  for(const [i,id] of ids.entries()){
    const items=replacements(id,level),seen=new Set();
    assert(items.length>=(i===15?14:i===14?36:40));
    for(const v of items){
      if(i===9){
        const [a,x,b,y]=nums(v.answer);
        assert.deepEqual(v.comparison.rows.at(-1),[y+'개',x+'개',(a*x+b*y)+'석']);
      }
      assert.equal(v.tier,level);assert.equal(v.source,id);
      assert(!seen.has(v.ref));seen.add(v.ref);
      assert.deepEqual(solve(i,v),nums(v.answer),v.prompt+' '+v.answer);
      assert(v.solution && !/NaN|undefined/.test(v.solution));
      if(i<14){
        assert.deepEqual(v.solution.split('\n').map(s=>s[0]),['①','②','③','④']);
        for(const n of nums(v.answer))assert(nums(v.solution.split('\n')[3]).includes(n));
      }
      count++;
    }
  }
  const opts={ids,level,generate:true,seed:'1111111122222222'};
  const load=id=>[0,1,2].map(j=>({source:id,tier:level,ref:id+'00000'+j}));
  const skip=[];
  for(let attempt=0;attempt<8;attempt++){
    const q=await variants({...opts,skip},load);
    const refs=q.map(v=>v.ref);
    const keys=await variants({ids,level,refs,key:true},load);
    q.forEach((v,j)=>{
      assert(v.canSwap&&!skip.includes(v.ref)&&!('answer' in v||'solution' in v));
      assert.equal(v.prompt,keys[j].prompt);assert.equal(keys[j].visual,v.visual);
      assert(keys[j].answer&&keys[j].solution);
    });
    skip.push(...refs);
  }
}
console.log('Independent checks',count);
