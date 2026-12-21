import assert from 'node:assert/strict';
import {fieldData,fieldsRows} from '../site/fields_lessons.js';
import {digitInputs,digitTopics} from '../site/fields_digits.js';
import {fieldPool} from '../site/fields_bank.js';
import {lectureCue} from '../site/fields_videos.js';
import {search} from '../site/public_search.js';

// Checked against the printed solutions, upper volume pp. 8–13 and 45.
const keys={
 u201:[1,1,2,3],u2:[15,21],u202:[11,17],u203:[6,10],u204:[16],u2b:[14],u205:[13],u206:[13],
 u207:[14],u208:[7,14],u209:[50],u210:[1,18,245,2,8,2,5,7,309],u211:[12],u2c:[18],u212:[31,52],
 u213:[1,9],u214:[21],u215:[8],u216:[37],u217:[73],u218:[56],u805:[20,31],u806:[51],u807:[14],u8:[11]
};
const numerals=s=>(s.match(/\d+/g)||[]).map(Number);
const seq=(lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>lo+i);
const hits=(s,n)=>[...s].filter(c=>c===String(n)).length;
function checkChoices([count,total,options]){
  assert.equal(options.length,new Set(options).size);
  const matches=[];
  function walk(chosen,j){
    if(chosen.length===count){
      if(chosen.join('').length===total)matches.push(chosen);
      return;
    }
    for(let i=j;i<options.length;i++)walk([...chosen,options[i]],i+1);
  }
  walk([],0);
  assert.equal(matches.length,1);
  return matches[0];
}
function solve(k,input){
  const [x,y,z,w]=input,nums=()=>seq(x,y);
  switch(k){
    case 'u201':return [1,...input.map(v=>String(v).length)];
    case 'u202':case 'u203':case 'u208':case 'u805':{
      const ns=k==='u203'?input:k==='u208'?nums().filter(n=>!(n%2)):nums();
      return [ns.length,ns.join('').length];
    }
    case 'u204':return [seq(y,z).join('').length];
    case 'u205':case 'u206':case 'u211':case 'u807':return [hits(nums().join(''),z)];
    case 'u207':return [nums().filter(n=>String(n).includes(String(z))).length];
    case 'u209':return [String(10**(x-1)).repeat(y).length];
    case 'u210':return input.flatMap((row,i)=>[i+1,...checkChoices(row)]);
    case 'u212':{
      assert(z<=new Date(2026,x,0).getDate());
      const ns=[...(w?[x]:[]),...seq(y,z)];
      return [ns.length,ns.join('').length];
    }
    case 'u213':{
      const s=nums().join(''),lhs=hits(s,z),rhs=hits(s,w);
      assert.notEqual(lhs,rhs);
      return [lhs>rhs?z:w,Math.abs(lhs-rhs)];
    }
    case 'u214':case 'u806':{
      let n=x,rest=y;
      while(rest>0)rest-=String(n++).length;
      assert.equal(rest,0);
      return [n-1];
    }
    case 'u215':{
      let s='';
      for(let t=x*60;t<=y*60;t+=z)s+=Math.floor(t/60)+'시'+(t%60?t%60+'분':'');
      return [hits(s,w)];
    }
    case 'u216':return [nums().filter(n=>!String(n).includes(String(z))).length];
    case 'u217':return [nums().join('').length];
    case 'u218':{
      let n=x;
      while(!String(n).includes(String(y).repeat(2)))n++;
      return [seq(x,n).join(' '.repeat(z)).length];
    }
    default:assert.fail(k);
  }
}
const chapter=fieldsRows.filter(r=>r.volume==='upper'&&r.chapter==='2');
assert.deepEqual(chapter.map(r=>r.code),Object.keys(keys).slice(0,21));
for(const [q,code] of [['2단원 확인문제 6','u212'],['31쪽 경시 기출 유형 2','u218'],['97쪽 리뷰 2-2','u8'],['2단원 25쪽 예제 2','u207']]){
  assert.deepEqual(search('필즈 베이직 상 '+q,fieldsRows).map(r=>r.code),[code]);
}
let count=0;
for(const [code,key] of Object.entries(keys)){
  const row=fieldsRows.find(r=>r.code===code);
  const student=fieldData('/api/item',row),lesson=fieldData('/api/lesson',row);
  assert.deepEqual(numerals(lesson.answer),key,code);
  assert.equal(!!lectureCue(row),row.chapter!=='8');
  const pictures=[student.visual,...lesson.inkSteps.map(s=>s.figure)];
  assert.equal(new Set(pictures).size,4,code);
  if(!digitTopics[code])continue;
  const orig=digitTopics[code][6];
  assert.deepEqual(solve(code,orig),key,code);
  const seen=new Set([JSON.stringify(orig)]);
  for(const [d,level] of ['easy','same','hard'].entries()){
    const pool=fieldPool(row,level);
    assert.equal(pool.length,['u201','u202','u203','u205','u206','u208','u209','u216','u807'].includes(code)?20:10,code);
    for(const [n,v] of pool.entries()){
      const values=digitInputs(code,n,d);
      assert(!seen.has(JSON.stringify(values)),code+' '+n);
      seen.add(JSON.stringify(values));
      assert.deepEqual(numerals(v.answer),solve(code,values),code+' '+n);
      assert.notEqual(v.prompt+v.visual,row.prompt+student.visual);
      assert(v.solpic.startsWith(v.visual.slice(0,-11)));
      assert(!v.visual.includes('#c22248" stroke-width="2.7" fill="none"'));
      for(const [,expr,rhs] of v.solution.matchAll(/([0-9]+(?:[＋−×][0-9]+)+)＝(\d+)/g)){
        const exprParts=expr.split(/([＋−×])/);
        let result=+exprParts[0];
        for(let j=1;j<exprParts.length;j+=2){
          const b=+exprParts[j+1];
          result=exprParts[j]==='×'?result*b:exprParts[j]==='＋'?result+b:result-b;
        }
        assert.equal(result,+rhs,v.solution);
      }
      count++;
    }
  }
}
assert.equal(count,900);
console.log('상 2단원 및 리뷰',Object.keys(keys).length,'답안 일치, 신규 변형',count,'검산 통과');
