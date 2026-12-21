import assert from 'node:assert/strict';
import {fieldsRows} from '../site/fields_lessons.js';
import {fieldPool} from '../site/fields_bank.js';
import {moreFields} from '../site/fields_more.js';
const eq=assert.deepEqual,seq=n=>Array.from({length:n},(_,i)=>i);
const nums=s=>(s.match(/\d+/g)||[]).map(Number);
const texts=s=>[...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m=>m[1]);
const signs='㉠㉡㉢㉣㉤㉥';
function solve(b){
 const i=b.indexOf(0);
 if(i===-1)return [b.join('')];
 const used=new Set(b.filter((_,j)=>j%4===i%4||Math.floor(j/4)===Math.floor(i/4)||
  Math.floor(i/8)===Math.floor(j/8)&&Math.floor(i%4/2)===Math.floor(j%4/2)));
 return [1,2,3,4].filter(v=>!used.has(v)).flatMap(v=>solve(b.with(i,v)));
}
function leftovers(cards,totals){
 if(!totals.length)return [cards.join(', ')];
 return cards.flatMap((x,i)=>{
  const j=cards.indexOf(totals[0]-x);
  return j>i?leftovers(cards.filter((_,k)=>k!==i&&k!==j),totals.slice(1)):[];
 });
}
const sticks=['M0 0h28','M32 4v28','M32 40v28','M28 72H0','M-4 68V40','M-4 32V4','M0 36h28'];
const masks=[63,6,91,79,102,109,125,7,127,111];
const bits=x=>x.toString(2).replaceAll('0','').length;
function digits(s){
 return [...s.matchAll(/<g transform="translate[^>]*>(.*?)<\/g>/g)].map(([,svg])=>
 masks.indexOf(sticks.reduce((m,path,i)=>m+(svg.includes('"'+path+'"')?2**i:0),0)));
}
const special='m2 m7 m18a m19b m84a m85a m87a m87b m88a m88b m90b m91a m91b m107a m107b'.split(' ');
let checked=0,rows=0;
for(const row of fieldsRows){
 const c=row.code;
 if(!special.includes(c)&&!moreFields(c,0))continue;
 rows++;
 const refs=new Set();
 for(const [d,t] of ['easy','same','hard'].entries()){
  const pool=fieldPool(row,t);
  assert(pool.length>=8,c);eq(new Set(pool.map(v=>v.prompt+v.visual)).size,pool.length);
  for(const v of pool){
   const {visual:s,solpic:k,prompt:q,answer:a,solution:why}=v;
   eq(v.source,row.id);eq(v.tier,t);assert(!refs.has(v.ref));refs.add(v.ref);
   assert(a&&why&&q);assert.doesNotMatch(JSON.stringify(v),/undefined|NaN|Infinity|<image/);
   if(s.includes('스도쿠')){
    const b=s.split('<rect ').slice(1).map(x=>+(x.match(/>(\d)<\/text>/)?.[1]||0));
    eq(b.length,16);eq(b.filter(x=>!x).length,(c==='u53a'?6:4)+2*d);
    const solutions=solve(b).sort();
    eq(solutions.length,c==='u53a'?2:1);
    const expected=a.split(' 또는 ').map(x=>x.replaceAll(' / ',''));
    eq(texts(k).join(''),expected.join(''));eq(expected.sort(),solutions);
    if(q.includes('행')){const [r,col,num]=nums(q).slice(-3);assert(solutions.every(x=>+x[r*4+col-5]===num))}
   }
   if(c==='l42b'){
    const cards=nums(q).slice(0,10),totals=nums(q).slice(10);
    eq([...new Set(leftovers(cards,totals))],[a]);
   }
   if(['l10a','l11a','l14a'].includes(c)){
    const from=masks[digits(s)[0]];
    const choices=seq(10).filter(x=>c==='l14a'?bits(masks[x])===nums(q)[0]:
     bits(from&~masks[x])===Number(c==='l11a')&&bits(masks[x]&~from)===1);
    const result=q.includes('가장 큰')?choices.slice(-1):q.includes('가장 작은')?choices.slice(0,1):q.includes('두 번째')?[choices[1]]:choices;
    eq(nums(a),result);eq(digits(k),result);
   }
   if(['l14b','l94a'].includes(c)){
    const b=digits(k);
    eq(b.length,3);eq(new Set(b).size,3);eq(digits(s),c==='l14b'?[b[0]]:[b[0],b[2]]);
    for(const [i,action] of texts(s).entries()){
     const x=masks[b[i]],y=masks[b[i+1]];
     eq(bits(y&~x),1);eq(bits(x&~y),Number(action.includes('옮기기')));
    }
    eq(nums(a),(c==='l14b'?b:[b[1]]).concat(d===2?b.map(x=>bits(masks[x])):[]));
   }
   if(c==='l73a'){
    const sectors=[...s.matchAll(/fill="(#e55858|#347dd9)"/g)].map(x=>x[1]);
    const n=nums(q)[0];
    const counts=seq(sectors.length/n).map(i=>sectors.slice(i*n,i*n+n).filter(x=>x==='#e55858').length);
    eq(counts.flatMap((x,i)=>2*x===n?[signs[i]]:[]).join(', '),a);
    eq(nums(why).slice(0,counts.length),counts);
   }
   if(['m29a','m29b','m30a'].includes(c)){
    const labels=texts(s),degree=new Map();
    for(const [,x,y,z,w] of s.matchAll(/ d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)"/g)){
     for(const pt of [x+' '+y,z+' '+w])degree.set(pt,1+(degree.get(pt)||0));
    }
    const odd=[...degree.values()].flatMap((x,i)=>x%2?[labels[i]]:[]);
    eq(odd.length,c==='m29a'?4:2);
    if(c==='m29a'){
     const ends=a.replace(' 잇기','').split(', ');
     assert(ends.every(y=>odd.includes(y)));eq(new Set(ends).size,2);
     eq((k.match(/<path /g)||[]).length,degree.size+3);
    }else if(c==='m30a')eq(odd.filter(x=>!q.includes(' '+x+' 방에')),[a]);
    else eq(odd,a.split(', '));
   }
   if(c==='m39a')eq(nums(a)[0],(s.split('#ecc391').length-1)*(s.split('#fc9d9d').length-2)*nums(q)[0]);
   if(c==='u66b'){
    const marks=[...k.matchAll(/cx="([\d.]+)" cy="([\d.]+)" r="6" fill="#172634"/g)];
    const n=(k.match(/<path /g)||[]).length/6;
    const indexes=marks.map(([,x,y],j)=>Math.floor(n*(1+Math.atan2(x-47-j*89,52-y)/(2*Math.PI)))%n);
    eq(indexes.length,6);eq(new Set(indexes.slice(1).map((x,j)=>(x-indexes[j]+n)%n)).size,1);
    eq(nums(a),[indexes[5]+1]);eq(nums(why).slice(-6),indexes.map(x=>x+1));
   }
   if(c==='u90a'){
    const pos=s.split('<g transform=').slice(1).flatMap((x,i)=>x.includes('d="M27 -8L')?[signs[i]]:[]);
    eq(pos,[a]);
   }
   if(c==='m59a'){
    const color=texts(s)[1],names=q.split('정했습니다. ')[1].split(' 카드를')[0].split(', ');
    eq(a,names.map(card=>{
     const [col,word]=card.split(' '),fruit=['딸기','바나나','수박'].includes(word);
     return word+' → '+(col===color?(fruit?'두 원에 모두':'오른쪽 원에만'):(fruit?'왼쪽 원에만':'두 원 밖에'));
    }).join(', '));
   }
   if(['l85a','l85b','l86a','l88a','l88b'].includes(c))eq(a,c==='l86a'?'2가지':'6가지');
   if(special.slice(4).includes(c)){
    assert(k.includes('<g transform=')&&k.length>s.length);
    const trans=svg=>[...svg.matchAll(/transform="(translate[^"]*rotate[^"]*scale[^"]*)"/g)].map(m=>m[1]);
    eq(trans(k)[0],trans(s)[0]);eq(trans(k).at(-1),trans(s)[0]);
   }
   checked++;
  }
 }
}
eq(rows,49);console.log('Fields Basic',rows,'sources',checked,'variants');
