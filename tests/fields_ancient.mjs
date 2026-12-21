import assert from 'node:assert/strict';
import {fieldsRows,fieldData} from '../site/fields_lessons.js';
import {ancientTopics,ancientInputs} from '../site/fields_ancient.js';
import {fieldPool} from '../site/fields_bank.js';
import {search} from '../site/public_search.js';

const keys={
 u101:'11살',u102:'둥근 모양 1개 막대 8개 / 지팡이 1개 둥근 모양 2개 막대 4개',
 u103:'53, 126',u104:'둥근 모양 3개 막대 5개 / 지팡이 1개 둥근 모양 5개 막대 2개',
 u105:'XXXII, LVI',u1:'24, 53',u106:'XVI',u107:'9, 36, 49',u108:'V',u109:'3, 15',
 u110:'세로 4개 / 가로 1개 아래 세로 2개 / 가로 3개',u111:'42',u112:'4, 7, 9, 3, 6',
 u113:'H△ (110명)',u114:'윗줄 42, 115 / 아랫줄 157과 115의 이집트 수',
 u115:'26 / 꺾쇠 3개, 작은 쐐기 4개',u116:'87, 139',u117:'32, 65 / 위 2, 아래 3 / 위 1, 아래 19',
 u801:'둥근 모양 4개 막대 3개 / 125',u802:'윗줄 63, 150 / 아랫줄 213과 150의 이집트 수',
 u803:'XLII',u804:'87살'
};
const val={I:1,V:5,X:10,L:50,C:100};
function readRoman(s){
 let n=0,last=0;
 for(const c of [...s].reverse()){
  n+=val[c]<last?-val[c]:val[c];
  last=val[c];
 }
 return n;
}
const egypt=s=>[...s.matchAll(/(지팡이|둥근 모양|막대) (\d+)개/g)].reduce((n,[,k,m])=>n+m*({'지팡이':100,'둥근 모양':10,'막대':1})[k],0);
const numbers=s=>(s.match(/\d+/g)||[]).map(Number);
const parts=['','엄지','검지','중지','약지','새끼손가락','손목','팔꿈치','어깨','귀','눈','코','눈','입','귀','어깨','팔꿈치','손목','엄지','검지','중지'];
assert.equal(fieldsRows.filter(r=>r.volume==='upper'&&r.chapter==='1').length,18);
assert.deepEqual(search('필즈 베이직 상 18쪽 심화문제 1-(2)',fieldsRows).map(r=>r.code),['u116']);
assert.deepEqual(search('필즈 베이직 상 95쪽 리뷰 1-2',fieldsRows).map(r=>r.code),['u804']);
let count=0;
for(const [k,expected] of Object.entries(keys)){
 const row=fieldsRows.find(r=>r.code===k);
 const lesson=fieldData('/api/lesson',row),paper=fieldData('/api/item',row);
 assert.equal(lesson.answer,expected,k);
 const pictures=[paper.visual,...lesson.inkSteps.map(s=>s.figure)];
 assert.equal(new Set(pictures).size,4,k);
 if(!ancientTopics[k])continue;
 for(const [d,t] of ['easy','same','hard'].entries()){
  const variants=fieldPool(row,t);
  assert.equal(variants.length,10);
  for(const [i,q] of variants.entries()){
   assert.notEqual(q.prompt+q.visual,paper.prompt+paper.visual);
   assert(q.solpic.startsWith(q.visual.slice(0,-11)));
   const a=ancientInputs(k,i,d),[x,y]=a;
   const n=numbers(q.answer);
   switch(k){
    case 'u101':assert(q.prompt.includes(parts[x]));assert.equal(n[0],x+(d===2?3:0));break;
    case 'u102':assert.deepEqual(q.answer.split(' / ').map(egypt),a);break;
    case 'u104':assert.deepEqual(q.answer.split(' / ').map(egypt),a.map(([m,j])=>m+j));break;
    case 'u801':assert.equal(egypt(q.answer),x);assert.equal(n.at(-1),y);break;
    case 'u105':case 'u803':assert.deepEqual(q.answer.split(', ').map(readRoman),a);break;
    case 'u106':assert.equal(readRoman(q.answer),x+5*y);break;
    case 'u108':assert.equal(readRoman(q.answer)+y,x);break;
    case 'u110':{
     const values=q.answer.split(' / ').map(s=>{
      const b=numbers(s);const tens=b.length===1?s.startsWith('가로'):s.startsWith('세로');
      return (tens?10:1)*(b.at(-1)+(b.length===2?5:0));
     });
     assert.deepEqual(values,a);break;
    }
    case 'u111':assert.equal(n[0],a.slice().sort((p,q)=>q-p)[0]-Math.min(...a));break;
    case 'u113':assert.equal(n[0],x+y+a[2]);break;
    case 'u114':case 'u802':assert.deepEqual(n,[y,x-y,x,x-y]);break;
    case 'u115':assert.deepEqual([n[0],10*n[1]+n[2]],a);break;
    case 'u117':assert.deepEqual([n[0],n[1],n[2]*20+n[3],...(n.length>4?[n[4]*20+n[5]]:[])],a);assert(a.every(v=>v%20));break;
    case 'u107':case 'u112':case 'u103':case 'u109':case 'u116':case 'u804':assert.deepEqual(n,a);break;
    default:assert.fail(k);
   }
   // Check all arithmetic statements in the generated explanations.
   for(const [,p,op,b,op2,c,r] of q.solution.matchAll(/(\d+)([＋−×])(\d+)(?:([＋−×])(\d+))?＝(\d+)/g)){
     const calc=(a,o,b)=>o==='×'?a*b:o==='−'?a-b:a+b;
     const z=calc(+p,op,+b);
     assert.equal(op2?calc(z,op2,+c):z,+r,q.solution);
   }
   count++;
  }
 }
}
assert.equal(count,630);
console.log('상 1단원과 리뷰',Object.keys(keys).length,'답안 일치, 신규 변형',count,'검산 통과');
