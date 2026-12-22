import {label,line,svg} from './intro_draw.js';
import {reverse} from './intro_reverse.js';
import {unitVariant} from './intro_unit.js';

// Each index encodes the mathematical conditions, never just a name or a colour.
// Tier and index are part of the printable reference so a key is reproducible.
const families=new Map();
const tiers=['easy','same','hard'];
const list=(n,fn=i=>i)=>Array.from({length:n},(_,i)=>fn(i));
const sum=a=>a.reduce((x,y)=>x+y,0);
const name=i=>['지우','민서','수아','하윤','예나','현우','민준','서연'][i%8];
const subj=i=>name(i)+(withFinal(name(i))?'이':'가');
const join=a=>a.join(', ');
const blue='#1758ac',red='#bd224f',teal='#00766c';
function family(codes,size,create){
 for(const code of codes.split(' ')){
  if(families.has(code))throw Error(code);
  families.set(code,{size,create});
 }
}
export function introLimit(row,tier){
 const family=row?.intro&&families.get(row.code),d=tiers.indexOf(tier);
 if(!family||d<0)return 0;
 return Array.isArray(family.size)?family.size[d]:family.size;
}
export function introGenerated(row,tier,i){
 if(!Number.isInteger(i)||i<0||i>=introLimit(row,tier))return null;
 const d=tiers.indexOf(tier);
 const data=families.get(row.code).create(row.code,d,i);
 return {visual:'',solpic:'',...data,answer:String(data.answer),tier,source:row.id,
  ref:row.id+(10+d).toString(16)+i.toString(16).padStart(5,'0'),kind:'유사문제',version:2,canSwap:true};
}
function task(prompt,answer,solution,paint){
 return {prompt,answer,solution,...(paint?{visual:paint(false),solpic:paint(true)}:{})};
}
function cells(rows,answers){
 return solved=>svg(440,rows.length*45+6,rows.map((a,y)=>a.map((s,x)=>{
  const w=428/a.length,u=6+x*w,v=6+y*45;
  const missing=s===null;
  const text=missing?(solved?answers[y][x]:''):s;
  return `<rect x="${u+1}" y="${v}" width="${w-2}" height="36" rx="5" fill="${missing?'#fff6d9':'#edf6fd'}" stroke="#879fb2"/>`+
    label(u+w/2,v+24,text,missing?blue:'#143854');
 }).join('')).join(''),'수 카드');
}
function flow(values,ops,blanks=false){
 return solved=>{
  const n=ops.length,gap=404/n;
  return svg(466,144,values.map((v,k)=>{
   const x=31+k*gap;
   if(k===n)return label(x,54,v);
   const mid=x+gap/2;
   const [op,...num]=ops[k],inverse={'＋':'−','−':'＋','×':'÷','÷':'×'}[op];
   const move=`M${x+gap} 75Q${mid} 126 ${x} 75l4 9m-4 -9l9 -1`;
   return `<rect x="${x-27}" y="28" width="54" height="40" rx="5" fill="white" stroke="#608ba7"/>`+
     (solved?label(x,54,v,blue):'')+line(`M${x+27} 48h${gap-54}l-7 -4m7 4l-7 4`)+label(mid,36,ops[k])+
     line(move,solved?teal:'#acbed1')+label(mid,128,(blanks&&!solved?'○':inverse)+num.join(''),solved?red:blue);
  }).join(''),'화살표를 거꾸로 따라가기');
 };
}
family('d01 d02 007', [72,144,216],(c,d,i)=>{
 const x=3+i%12+d*10,a=1+Math.floor(i/12)%6,b=2+Math.floor(i/72),k=2+d*(i%2),t=2+(i*3)%7;
 if(c==='d02'){
  const z=x+a,y=x+b;
  const v=[z,x,y];
  const sub=Math.min(t-1,x+b-1)||1;
  v.push(y-sub);
  return task('○에 알맞은 연산 기호를 쓰고 □에 들어갈 수를 구하세요.'+(d===0?' 맨 오른쪽에서 시작하세요.':''),
   `왼쪽부터 ＋, −, ＋ / ${join(v.slice(0,3))}`,
   `마지막에 뺀 수부터 더합니다. ${v[3]}＋${sub}＝${y}, ${y}−${b}＝${x}, ${x}＋${a}＝${z}입니다.`,
   flow(v,['−'+a,'＋'+b,'−'+sub],true));
 }
 const v=[x,x+a,(x+a)*(c==='d01'?b:k)],ops=['＋'+a,'×'+(c==='d01'?b:k)];
 if(c==='007'||d===2){v.push(v[2]-t);ops.push('−'+t)}
 if(c==='007'&&d>0){v.push(v[3]+b);ops.push('＋'+b)}
 if(c==='007'&&d===2){v.push(v[4]*2);ops.push('×2')}
 return task('화살표를 따라 계산했습니다. □를 채우고 처음 수를 구하세요.'+(d===0?' 마지막 계산부터 거꾸로 생각하세요.':''),
  `처음 수 ${x}`,ops.map((s,j)=>`${v[j+1]}${{'＋':'−','−':'＋','×':'÷'}[s[0]]}${s.slice(1)}＝${v[j]}`).reverse().join(', '),flow(v,ops));
});

family('M01 M02 M03 M04 M05 M06 M08 M09 M10 M11 M12 M13 M14 M15 M16 M17', [36,60,96],
 (c,d,i)=>unitVariant(c,i,d));


// A single change in the number of the second kind changes the total by hi−lo.
const withFinal=s=>(s.charCodeAt(s.length-1)-44032)%28!==0;
const topic=s=>s+(withFinal(s)?'은':'는');
const pairs={
 '6b01':['학','거북',2,4,'마리','다리','개'],
 '6b02':['두발자전거','세발자전거',2,3,'대','바퀴','개'],
 '6b03':['닭','토끼',2,4,'마리','다리','개'],
 '6b04':['세발자전거 모형','구급차 모형',3,4,'개','바퀴','개',0],
 '6b05':['2점 문제','5점 문제',2,5,'개','점수','점'],
 '6b06':['빨간 과녁','노란 과녁',1,2,'번','점수','점',1],
 '6b07':['오답','정답',-1,3,'개','점수','점',1],
 '6b08':['2개들이 상자','3개들이 상자',2,3,'개','구슬','개'],
 '6b09':['10원짜리','50원짜리',10,50,'개','금액','원'],
 '6b10':['진 판','이긴 판',1,3,'번','쿠키','개',1],
 '6b11':['개미','거미',6,8,'마리','다리','개',1],
 '6b12':['농구팀','배구팀',5,6,'팀','선수','명',0],
 '6b13':['2점 과녁','5점 과녁',2,5,'번','점수','점'],
 '6b14':['오답','정답',-2,5,'개','점수','점',1],
 '6b15':['2개씩 받은 사람','3개씩 받은 사람',2,3,'명','사탕','개',0],
 '6b16':['오답','정답',-1,4,'개','점수','점',1],
 '6b18':['세 명인 가족','네 명인 가족',3,4,'가족','참가자','명',0],
 '8b18':['오리','강아지',2,4,'마리','다리','개'],
 '8b19':['귀뚜라미','거미',6,8,'마리','다리','개'],
 '8b20':['가위','보',2,5,'명','편 손가락','개',0],
 '8b21':['오답','정답',-1,3,'개','점수','점',1],
 '8b22':['진 판','이긴 판',1,4,'번','구슬','개',1]
};
family(Object.keys(pairs).join(' '),[24,48,96],(c,d,i)=>{
 const [left,right,lo,hi,unit,what,measure,ask]=pairs[c];
 const x=1+i%4+d*4,y=1+Math.floor(i/4)+d*(lo<0?3:1)+(lo<0?1:0),n=x+y;
 const start=c==='6b16'?30:c==='8b21'?10:0;
 const total=x*lo+y*hi+start,delta=hi-lo,gap=y*delta;
 const both=`${left} ${x}${unit}, ${right} ${y}${unit}`;
 const desc={
  '바퀴':`${left}${withFinal(left)?'과':'와'} ${right}${withFinal(right)?'을':'를'} 합해 ${n}${unit}입니다. 바퀴는 각각 ${lo}개와 ${hi}개씩이고 모두 ${total}개입니다.`,
  '구슬':`구슬이 2개씩 또는 3개씩 든 상자가 모두 ${n}개입니다. 구슬은 모두 ${total}개입니다.`,
  '금액':`저금통에 10원짜리와 50원짜리 동전이 모두 ${n}개 있습니다. 모두 ${total}원입니다.`,
  '선수':`농구팀과 배구팀이 모두 ${n}팀입니다. 한 팀에 각각 5명, 6명씩이고 선수는 모두 ${total}명입니다.`,
  '사탕':`${name(i)}${withFinal(name(i))?'과':'와'} 친구 ${n-1}명이 사탕 ${total}개를 한 사람에 2개 또는 3개씩 나누어 가졌습니다.`,
  '참가자':`운동회에 ${n+1}가족, 모두 ${total+5}명이 모였습니다. 한 가족만 5명이고 나머지는 3명 또는 4명입니다.`,
  '편 손가락':`친구 ${n}명이 한 손씩 가위 또는 보를 냈습니다. 편 손가락은 모두 ${total}개입니다.`
 };
 let q=desc[what]??`${left}${withFinal(left)?'과':'와'} ${right}${withFinal(right)?'을':'를'} 합해 ${n}마리입니다. 다리는 각각 ${lo}개와 ${hi}개씩이고 모두 ${total}개입니다.`;
 if(what==='점수'){
  if(lo<0)q=`${name(i)}의 퀴즈 점수는 ${start}점에서 시작합니다. 맞히면 ${hi}점을 얻고 틀리면 ${-lo}점을 잃습니다. ${n}문제를 풀어 ${total}점이 되었습니다.`;
  else if(c==='6b05')q=`${subj(i)} 2점짜리와 5점짜리 문제를 모두 ${n}개 맞혀 ${total}점을 받았습니다.`;
  else q=`${left}은 ${lo}점, ${right}은 ${hi}점입니다. 두 과녁에 모두 ${n}번 맞혀 ${total}점을 받았습니다.`;
 }
 if(left==='진 판')q=`가위바위보에서 이기면 ${what} ${hi}개, 지면 ${lo}개를 받습니다. ${subj(i)} ${n}번 겨루어 ${what} ${total}개를 받았습니다. 비긴 적은 없습니다.`;
 const question=ask===undefined?`각각 몇 ${unit}입니까?`:lo<0?'몇 문제를 맞혔습니까?':left==='진 판'?'몇 번 이겼습니까?':c==='8b20'?'가위를 낸 사람은 몇 명입니까?':c==='6b06'?'노란 과녁에 몇 번 맞혔습니까?':`${topic(ask?right:left)} 몇 ${unit}입니까?`;
 const prep=c==='6b18'?`5명인 한 가족을 빼면 ${n}가족, ${total}명입니다. `:c==='6b15'?`친구와 자신을 합해 ${n}명입니다. `:'';
 const first=lo<0?`모두 틀리면 ${n*-lo}점을 잃습니다. 실제 점수와의 차이는 ${total}＋${n*-lo}−${start}＝${gap}점입니다.`:`모두 ${left}${withFinal(left)?'으로':'로'} 보면 ${n}×${lo}＝${n*lo}${measure}입니다.`;
 const solution=prep+first+` ${left} 한 ${unit}${withFinal(unit)?'을':'를'} ${right}${withFinal(right)?'으로':'로'} 바꾸면 ${delta}${measure}씩 늘어납니다. 차이는 ${gap}${measure}이므로 ${right} ${gap}÷${delta}＝${y}${unit}, ${left} ${n}−${y}＝${x}${unit}입니다.`;
 const guide=d===0&&lo>=0?` ${left}만 있다고 생각해 보세요.`:'';
 const paint=solved=>{
  if(lo<0||c==='6b05'){
   const rows=[[left,right,'점수'],...[0,1].map(j=>{const score=start+n*lo+j*delta;return [n-j,j,d===0||solved?(score<0?-score+'점 부족':score):'□']}),[solved?x:'□',solved?y:'□',total]];
   return cells(rows)(solved);
  }
  const dots=list(n,k=>{
   const u=24+32*(k%13),v=25+42*Math.floor(k/13);
   return `<circle cx="${u}" cy="${v}" r="14" stroke="#7297b5" fill="${solved&&k>=x?'#ffeaba':'#eef6ff'}"/>`+
    (solved||d===0&&k===0?label(u,v+6,solved&&k>=x?hi:lo,solved&&k>=x?red:blue):'');
  }).join('');
  return svg(432,46*Math.ceil(n/13),dots,'한 칸에 하나씩 표시하기');
 };
 return task(q+' '+question+guide,ask===undefined?both:[x,y][ask]+unit,solution,paint);
});

family('5b01 5b02 5b03 5b04 5b05 5b07 5b08 5b09 5b10 5b11 5b12 5b13 5b14 5b15 5b16 5b17 5b18 5b19 8b14 8b15 8b16 8b17',[36,60,96],(c,d,i)=>{
 const n=3+Math.floor(i/6)+[0,6,16][d],w=2+i%6+d,span=n*w,work=1+(i*7)%5,rest=1+i%3+d;
 const k=+c.slice(2),cut=n-1,time=cut*w+(cut-1)*rest;
 const solve=(q,a,s)=>task(q+(d===0&&c.startsWith('5b')&&[2,8,9,12,15].includes(k)?' 사이의 간격부터 세어 보세요.':''),a,s);
 if(c==='8b15')return solve(`통나무 한 개를 ${w}도막으로, 다른 한 개를 ${n+6}도막으로 자릅니다. 한 번에 한 곳씩 자르면 각각 몇 번 잘라야 합니까?`,`${w-1}번, ${n+5}번`,`자른 횟수는 도막 수보다 하나 적습니다. ${w}−1＝${w-1}번, ${n+6}−1＝${n+5}번입니다.`);
 if(c==='8b16')return solve(`강의 ${n}개를 차례로 듣습니다. 강의 사이마다 ${w}분씩 쉬면 모두 몇 분 쉽니까?`,(n-1)*w+'분',`마지막 수업 뒤는 세지 않습니다. (${n}−1)×${w}＝${(n-1)*w}분입니다.`);
 if(c==='8b17'||c==='5b12'){
  const first=c==='8b17'?2+work:1;
  return solve(`${subj(i)} 승강기로 ${first}층에서 ${first+n}층까지 쉬지 않고 올라가는 데 ${span}초 걸렸습니다. 층마다 걸린 시간이 같다면 한 층 올라가는 데 몇 초 걸렸습니까?`,w+'초',`올라간 층수는 ${first+n}−${first}＝${n}입니다. ${span}÷${n}＝${w}초입니다.`);
 }
 switch(k){
 case 1:case 14:{
  if(c==='5b14')return solve(`길이가 ${span} m인 도로 양쪽에 ${w} m 간격으로 꽃을 심습니다. 양 끝에는 심지 않습니다. 모두 몇 송이 필요합니까?`,2*(n-1)+'송이',`한쪽의 간격은 ${span}÷${w}＝${n}개입니다. 양 끝을 빼고 양쪽을 세면 (${n}−1)×2＝${2*(n-1)}송이입니다.`);
  const m=c==='8b14'?n+w:n,unit=c==='8b14'?'개':'송이',obj=c==='8b14'?'깃발을 꽂습니다':'꽃을 심습니다';
  return solve(`길이가 ${span} m인 곧은 길과 둘레가 ${m*w} m인 원형 길을 따라 ${w} m 간격으로 ${obj}. 곧은 길의 양 끝도 포함하면 각각 몇 ${unit}가 필요합니까?`,`${n+1}${unit}, ${m}${unit}`,`곧은 길은 처음과 끝이 달라 ${span}÷${w}＋1＝${n+1}${unit}입니다. 원은 처음과 끝이 만나 ${m*w}÷${w}＝${m}${unit}입니다.`);
 }
 case 2:case 8:return solve(`${k===2?'은행나무':'소나무'} ${n+1}그루를 한 줄로 ${w} m 간격으로 심었습니다. 첫 나무에서 마지막 나무까지의 거리는 몇 m입니까?`,span+' m',`나무 사이는 ${n+1}−1＝${n}곳입니다. ${w}×${n}＝${span} m입니다.`);
 case 3:case 10:{
  const unit=k===3?'송이':'개';
  return solve(`둘레가 ${span} m인 호수를 따라 ${w} m 간격으로 ${k===3?'꽃을 심습니다. 꽃은':'말뚝을 세웁니다. 말뚝은'} 모두 몇 ${unit} 필요합니까?`,n+unit,`한 바퀴 돌아 첫 자리로 돌아오므로 간격 수와 같습니다. ${span}÷${w}＝${n}${unit}입니다.`);
 }
 case 4:return solve(`도로 ${span} km의 양쪽에 처음부터 끝까지 ${w} km 간격으로 나무를 심으면 모두 몇 그루 필요합니까?`,2*(n+1)+'그루',`한쪽은 양 끝을 포함해 ${span}÷${w}＋1＝${n+1}그루입니다. 양쪽은 ${n+1}×2＝${2*(n+1)}그루입니다.`);
 case 5:return solve(`길이가 ${span} m인 통나무를 ${w} m씩 자릅니다. 한 곳을 자르는 데 ${work}분 걸립니다. 쉬지 않고 한 곳씩 자르면 모두 몇 분 걸립니까?`,cut*work+'분',`${span}÷${w}＝${n}도막이므로 ${cut}번 자릅니다. ${cut}×${work}＝${cut*work}분입니다.`);
 case 7:return solve(`통나무를 ${n}도막으로 자릅니다. 한 번에 한 곳씩 자르는 데 ${w}분 걸리고 자르는 사이에 ${rest}분씩 쉽니다. 모두 몇 분 걸립니까?`,time+'분',`${cut}번 자르고 ${cut-1}번 쉽니다. ${cut}×${w}＋${cut-1}×${rest}＝${time}분입니다.`);
 case 9:return solve(`박수를 ${n}번 칩니다. 한 번 치는 데 ${w}초 걸리고 박수 사이에 ${rest}초씩 쉽니다. 모두 몇 초 걸립니까?`,n*w+cut*rest+'초',`마지막 박수 뒤에는 쉬지 않습니다. ${n}×${w}＋${cut}×${rest}＝${n*w+cut*rest}초입니다.`);
 case 11:return solve(`빵 ${rest+1}개를 각각 ${n}조각으로 자릅니다. 한 번에 한 곳씩 자르는 데 ${w}초 걸리면 모두 몇 초 걸립니까?`,(rest+1)*cut*w+'초',`빵 하나마다 ${n}−1＝${cut}번 자릅니다. ${cut}×${rest+1}×${w}＝${(rest+1)*cut*w}초입니다.`);
 case 13:return solve(`한 변이 ${span} m인 정사각형 놀이터 둘레에 ${w} m마다 가로등이 있습니다. 가로등 사이마다 의자 한 개씩을 놓으면 모두 몇 개 필요합니까?`,4*n+'개',`둘레는 ${span}×4＝${span*4} m입니다. 한 바퀴의 간격은 ${span*4}÷${w}＝${n*4}개입니다.`);
 case 15:return solve(`가로가 ${w} cm인 카드 ${n}장을 ${rest} cm 간격으로 한 줄로 놓았습니다. 처음 카드의 오른쪽 끝에서 마지막 카드의 왼쪽 끝까지 몇 cm입니까?`,(n-2)*w+cut*rest+' cm',`가운데 카드 ${n-2}장과 틈 ${cut}곳을 셉니다. ${n-2}×${w}＋${cut}×${rest}＝${(n-2)*w+cut*rest} cm입니다.`);
 case 16:{
  const L=2*(w+3)+span+(n+1)*rest;
  return solve(`모형 기차 양 끝에는 길이가 ${w+3} cm인 기관차가 한 대씩 있고 그 사이에는 ${w} cm인 객차가 ${n}대 있습니다. 이웃한 두 차량 사이가 모두 ${rest} cm라면 기차의 길이는 몇 cm입니까?`,L+' cm',`차량은 ${n+2}대이고 틈은 ${n+1}곳입니다. ${w+3}×2＋${w}×${n}＋${rest}×${n+1}＝${L} cm입니다.`);
 }
 case 17:return solve(`승강기가 1층에서 ${n+1}층까지 쉬지 않고 올라가는 데 ${span}초 걸립니다. 한 층마다 걸리는 시간은 같습니다. 1층에서 ${n+4}층까지 가면서 중간의 모든 층에서 ${rest}초씩 멈추면 모두 몇 초 걸립니까?`,(n+3)*w+(n+2)*rest+'초',`한 층에 ${span}÷${n}＝${w}초입니다. ${n+3}층을 올라가며 ${n+2}번 쉬므로 ${n+3}×${w}＋${n+2}×${rest}＝${(n+3)*w+(n+2)*rest}초입니다.`);
 case 18:return solve(`색 테이프를 ${work+2} cm씩 남김없이 자릅니다. 한 곳을 자르는 데 ${w}초 걸리고 자르는 사이마다 ${rest}초씩 쉽니다. 모두 ${time}초 걸렸다면 처음 길이는 몇 cm입니까?`,n*(work+2)+' cm',`마지막에도 쉬었다고 생각하면 (${time}＋${rest})÷${w+rest}＝${cut}번 자른 셈입니다. ${n}도막의 길이는 ${n}×${work+2}＝${n*(work+2)} cm입니다.`);
 case 19:return solve(`원형 놀이터 둘레에 ${w} m 간격으로 깃발을 꽂을 때보다 ${w-1} m 간격으로 꽂을 때 ${n}개 더 필요합니다. 둘레는 몇 m입니까?`,span*(w-1)+' m',`${w*(w-1)} m마다 ${w-1}개 대신 ${w}개를 꽂아 하나씩 늘어납니다. 둘레는 ${w*(w-1)}×${n}＝${span*(w-1)} m입니다.`);
 }
});

family('4c05 4c06 4c07 4c09 4c11 4c12 8c14 8c15',[48,112,216],(c,d,i)=>{
 const a=2+i%8+d*8,b=1+Math.floor(i/8)+d*2,s=2*a+b,L=a+b;
 const [prompt,answer]={
  '4c05':[`딸기 맛과 포도 맛 젤리가 모두 ${s}개입니다. 딸기 맛이 ${b}개 더 많습니다. 각각 몇 개입니까?`,`딸기 맛 ${L}개, 포도 맛 ${a}개`],
  '4c06':[`빨간색과 파란색 색연필이 모두 ${s}자루입니다. 빨간색이 ${b}자루 더 많다면 빨간색은 몇 자루입니까?`,L+'자루'],
  '4c07':[`강아지를 안고 잰 몸무게가 ${s+16} kg입니다. 주인이 강아지보다 ${b+16} kg 더 무겁다면 강아지의 무게는 몇 kg입니까?`,a+' kg'],
  '4c09':[`♥＋●＝${s}, ♥−●＝${b}입니다. 각 모양이 나타내는 수를 구하세요.`,`♥ ${L}, ● ${a}`],
  '4c11':[`두 반을 합해 학생이 ${s}명입니다. 남학생이 여학생보다 ${b}명 더 많을 때 여학생은 몇 명입니까?`,a+'명'],
  '4c12':[`사슴과 노루가 모두 ${s}마리입니다. 사슴을 ${b}마리 더 들여오면 두 종류의 수가 같아집니다. 노루는 몇 마리입니까?`,L+'마리'],
  '8c14':[`어느 학교의 선생님은 모두 ${s}명입니다. 여자 선생님이 남자 선생님보다 ${b}명 더 많습니다. 여자 선생님은 몇 명입니까?`,L+'명'],
  '8c15':[`사과와 배가 모두 ${s}개입니다. 사과가 배보다 ${b}개 더 많다면 배는 몇 개입니까?`,a+'개']
 }[c];
 const diff=b+(c==='4c07'?16:0),big=a+diff,scale=325/big,end=52+scale*a;
 return task(prompt,answer,`합에서 차를 빼면 작은 수 두 개가 남습니다. (${big+a}−${diff})÷2＝${a}입니다. 큰 수는 ${a}＋${diff}＝${big}입니다.`,solved=>{
  const bars=[big,a].map((v,k)=>`<rect x="52" y="${32+k*54}" width="${scale*v}" height="32" fill="${k?'#e1efff':'#b8e7dd'}" stroke="#477f8e"/>`+
    (solved?label(52+a*scale/2,54+k*54,a,blue):'')).join('');
  const trace=line(`M${end} 26V120`,red)+label((377+end)/2,21,'차 '+diff,red);
  return svg(440,148,bars+(solved||d===0?trace:'')+label(215,141,'합 '+(big+a)),'두 수의 크기 비교');
 });
});

family('4c01 4c02 4c03 4c04 4c08 4c10 4c13 4c14 4c15 4c16 8c01 8c02 8c11 8c12',[48,96,160],(c,d,i)=>{
 const x=5+i%8+8*d,y=1+Math.floor(i/8),m=2+d,u=1+(i*5)%4;
 switch(c){
 case '4c01':{
  const total=m*x+y;
  return task(`어떤 수의 ${m}배에 ${y}를 더하면 ${total}입니다. 수직선에 나타내어 처음 수를 구하세요.`,x,`${y}를 먼저 빼면 ${m*x}입니다. 이를 ${m}등분하면 ${x}입니다.`,sol=>svg(440,95,line('M25 58H413')+[0,...(sol?list(m,l=>(l+1)*x):[]),total].map(v=>{
   const p=25+382*v/total;return line(`M${p} 51v14`,blue)+label(p,v===total?38:85,v);
  }).join(''),'수직선'));
 }
 case '4c02':return task(`쿠키를 더 넣어 처음의 2배로 만들었습니다. ${x}개와 ${y}개를 차례로 꺼내니 처음만큼 남았습니다. 처음에는 몇 개였습니까?`,x+y+'개',`두 배에서 한 배로 줄었으므로 꺼낸 양이 처음 양입니다. ${x}＋${y}＝${x+y}개입니다.`);
 case '4c03':{
  const t=x+y;
  return task(`빈 버스에 첫 정류장에서 몇 명이 타고 다음 두 곳에서 ${x}명, ${(m-1)*t-x}명이 더 탔습니다. 내린 사람은 없고 승객은 처음의 ${m}배가 되었습니다. 처음 탄 사람은 몇 명입니까?`,t+'명',`더 탄 ${(m-1)*t}명이 처음의 ${m-1}배입니다. ${(m-1)*t}÷${m-1}＝${t}명입니다.`);
 }
 case '4c04':return task(`구슬을 ${m+1}상자에 똑같이 나누어 한 상자를 주고 ${y}개를 더 주었더니 ${m*(x+y)-y}개가 남았습니다. 처음에는 몇 개였습니까?`,(m+1)*(x+y)+'개',`${y}개를 돌려놓으면 ${m}상자에 ${m*(x+y)}개입니다. 한 상자에 ${x+y}개이므로 처음에는 ${(m+1)*(x+y)}개입니다.`);
 case '4c08':return task(`가진 돈의 반을 쓰고 ${y*100}원을 더 썼더니 ${x*100}원이 남았습니다. 처음에는 얼마가 있었습니까?`,(x+y)*200+'원',`${x*100}＋${y*100}＝${(x+y)*100}원이 처음의 반입니다. 두 배 하면 ${(x+y)*200}원입니다.`);
 case '4c10':return task(`귤 ${x+2*y}개에 몇 개를 더 넣고 ${x+y}개를 먹었더니 먹기 직전의 반이 남았습니다. 더 넣은 귤은 몇 개입니까?`,x+'개',`먹은 양이 반입니다. 먹기 직전은 ${2*(x+y)}개이므로 ${2*(x+y)}−${x+2*y}＝${x}개입니다.`);
 case '4c13':{
  const first=m+1,second=2+y%3,share=second*(x+Math.floor(y/3)*8),last=(first-1)*share/second*(second-1);
  return task(`구슬을 ${first}봉지에 똑같이 나누어 한 봉지를 주었습니다. 나머지를 다시 ${second}봉지에 똑같이 나누어 한 봉지를 주니 ${last}개가 남았습니다. 처음 준 봉지에는 몇 개가 들어 있었습니까?`,share+'개',`두 번째에 나누기 전에는 ${last}÷${second-1}×${second}＝${share*(first-1)}개였습니다. 이는 처음 ${first-1}봉지이므로 한 봉지는 ${share}개입니다.`);
 }
 case '4c14':case '4c15':{
  const n=c==='4c14'?2:3,v=[x];while(v.length<=n)v.push(2*(v.at(-1)+y));
  return task(`${c==='4c14'?'딱지를 두 번 나누어 주었습니다.':'고개 세 곳을 넘을 때마다 호랑이에게 떡을 주었습니다.'} 매번 그때 가진 것의 반보다 ${y}개 더 주니 ${x}개가 남았습니다. 처음에는 몇 개였습니까?`,v.at(-1)+'개',`준 과정을 한 번씩 되돌려 ${y}개를 더하고 두 배 합니다. ${v.join(' → ')}개입니다.`);
 }
 case '4c16':return task(`쿠키 ${y}개를 주고 ${x*(m-1)}개를 받았더니 받기 직전의 ${m}배가 되었습니다. 맨 처음 쿠키는 몇 개였습니까?`,x+y+'개',`받은 양은 받기 직전의 ${m-1}배입니다. ${x*(m-1)}÷${m-1}＋${y}＝${x+y}개입니다.`);
 case '8c01':return task(`쿠키를 ${y}개, ${u}개 차례로 먹고 ${u+4}개를 더 넣으니 ${x+u+4}개가 되었습니다. 처음에는 몇 개였습니까?`,x+y+u+'개',`넣은 수를 빼고 먹은 수를 더하면 ${x+u+4}−${u+4}＋${u}＋${y}＝${x+y+u}개입니다.`);
 case '8c02':return task(`구슬 ${y}개를 더 받은 뒤 가진 구슬의 반을 주니 ${x+y}개가 남았습니다. 처음에는 몇 개였습니까?`,2*x+y+'개',`반을 주기 전은 ${2*(x+y)}개입니다. 받은 ${y}개를 빼면 ${2*x+y}개입니다.`);
 case '8c11':return task(`클립을 더 사서 처음의 두 배로 만들고 ${2*y+u}개를 사용했더니 ${2*x-u}개가 남았습니다. 처음에는 몇 개였습니까?`,x+y+'개',`사용한 만큼 더하고 반으로 나눕니다. (${2*x-u}＋${2*y+u})÷2＝${x+y}개입니다.`);
 case '8c12':return task(`사탕의 반을 나누어 주고 ${y}개를 받으니 ${x+y}개가 되었습니다. 처음에는 몇 개였습니까?`,2*x+'개',`받은 것을 빼면 처음의 반입니다. (${x+y}−${y})×2＝${2*x}개입니다.`);
 }
});

// The value of a card depends on its place. Enumerate disjoint choices,
// retaining one witness when several arrangements have the same value.
function decks(n,start=1){
 if(!n)return [[]];
 return list(11-start-n,k=>start+k).flatMap(x=>decks(n-1,x+1).map(a=>[x,...a]));
}
const packs=[4,5,6].map(n=>decks(n));
function extremes(deck,width){
 const choices=[];
 function place(a,x,k){
  if(!k){choices.push([x,a]);return}
  a.forEach((v,j)=>place(a.filter((_,p)=>p!==j),10*x+v,k-1));
 }
 place(deck,0,width);
 const limits=[Infinity,-Infinity,Infinity,-Infinity],eq=[];
 for(const [x,rest] of choices)for(const [y] of choices){
  if(y>x||![...String(y)].every(t=>rest.includes(+t)))continue;
  const values=[x+y,x+y,x-y,x-y];
  values.forEach((v,j)=>{
   if(j%2?v>limits[j]:v<limits[j]){
    limits[j]=v;eq[j]=`${x}${j<2?'＋':'−'}${y}＝${v}`;
   }
  });
 }
 return eq;
}
for(const c of ['3c01','3c02','3c03','3c08','3c13','8c08']){
 const width=c==='3c13'?3:2,select=c==='3c03',add=['3c01','3c08'].includes(c);
 family(c,[32,60,84],(_,d,i)=>{
  const pack=packs[width===3?2:select?1:0];
  const sets=list(c==='3c01'?2:1,j=>pack[((i+[91,13,37][d]+j*17)*31)%pack.length]);
  const indices=c==='8c08'?[0,3,2]:add?[1,0]:[3,2];
  const names=['합이 가장 작은 식','합이 가장 큰 식','차가 가장 작은 식','차가 가장 큰 식'];
  const answers=sets.map(deck=>{
   const eq=extremes(deck,width);
   return indices.map(k=>eq[k]).join(', ');
  });
  const guide=add?'합을 크게 하려면 큰 수 두 개를 십의 자리에 놓습니다. 작게 하려면 반대로 놓습니다.':'차를 크게 하려면 큰 수부터 가장 큰 자리에 놓고 가장 작은 수를 뺍니다. 차를 작게 하려면 맨 앞 숫자가 가까운 두 수를 만들고, 큰 수의 뒷자리는 작게, 작은 수의 뒷자리는 크게 놓아 비교합니다.';
  const q=(sets.length===2?'각 줄에서 ':'')+(select?'카드 4장을 골라':'카드를 모두')+' 한 번씩 사용하여 '+(width===3?'세':'두')+' 자리 수 두 개를 만드세요. '+indices.map(k=>names[k]).join(', ')+'을 만들어 계산하세요.';
  return task(q+(d===0?' 가장 높은 자리부터 정하세요.':d===2?' 그렇게 놓은 까닭도 쓰세요.':''),'예) '+answers.join(' / '),
    (c==='8c08'?'작은 카드 두 장을 십의 자리에 놓으면 합이 가장 작습니다. ':'')+guide+' '+answers.join(' / '),cells(sets));
 });
}


// Row zero is at the back. The right view reads from front to back.
// A taller stack cannot hide a lower neighbour behind it or to its left.
function views(h){
 const front=list(3,x=>Math.max(h[x],h[x+3],h[x+6]));
 const side=list(3,k=>Math.max(...h.slice(6-3*k,9-3*k)));
 const profile=a=>list(9,k=>a[k%3]>=3-Math.floor(k/3)?1:0);
 return [h.map(Number).map(v=>+!!v),profile(front),profile(side)];
}
const towers=new Map();
function towerSets(d,distinct){
 const key=d+':'+distinct;
 if(towers.has(key))return towers.get(key);
 const sets=[];
 function visit(a){
  const k=a.length;
  if(k===9){
   if(distinct&&new Set(views(a).map(v=>v.join(''))).size!==3)return;
   sets.push(a);return;
  }
  const max=Math.min(k%3?a[k-1]:3,k>=3?a[k-3]:3);
  const min=k===0?(d===0?2:3):k%3===0||k<3?1:0;
  for(let h=min;h<=Math.min(max,d===0?2:3);h++)visit([...a,h]);
 }
 visit([]);
 towers.set(key,sets);return sets;
}
function stackPicture(h,ink){
 let s='';
 for(let k=0;k<9;k++){
  const x=103+31*(k%3-Math.floor(k/3)),y=94+15*(k%3+Math.floor(k/3));
  for(let t=1;t<=h[k];t++){
   const v=y-30*t;
   s+=`<g stroke="#3d6985" stroke-linejoin="round"><path fill="#aad6ec" d="M${x-31} ${v+15}l31 15v30l-31 -15Z"/><path fill="#78b6d6" d="M${x+31} ${v+15}l-31 15v30l31 -15Z"/><path fill="#e6f7fc" d="M${x} ${v}l31 15l-31 15l-31 -15Z"/></g>`;
   if(t===h[k]&&(ink===true||ink==='hint'&&k===0))s+=label(x,v+20,t,red);
  }
 }
 return s+label(42,182,'앞')+label(163,182,'오른쪽');
}
function squares(values,x,y,title,step=29,ink=false){
 return values.map((v,k)=>{
  const u=x+k%3*step,w=y+Math.floor(k/3)*step;
  return `<rect x="${u}" y="${w}" width="${step}" height="${step}" fill="${v?(ink?'#ffe7b4':'#c5e6fa'):'#fff'}" stroke="#7892af"/>`+
   (v&&typeof v!=='boolean'?label(u+step/2,w+step/2+5,v,ink?red:blue):'');
 }).join('')+label(x+step*1.5,y+step*3+22,title);
}
for(const c of ['3b01','3b05','3b06','3b10','8b09']){
 const match=c==='3b06',table=c==='3b10',count=c==='3b01';
 const sizes=[0,1,2].map(d=>table?[48,96,160][d]:Math.min([48,84,128][d],towerSets(d,match).length));
 family(c,sizes,(_,d,i)=>{
  const sets=towerSets(d,match);
  const h=table?list(9,k=>k===4?d+1:Math.floor((i*7919%6561)/3**(k<4?k:k-1))%3+1):
   sets[(i+Math.floor(sets.length*(d===2 ? .54 : .09)))%sets.length];
  const V=views(h),titles=['위','앞','오른쪽 옆'];
  const order=table?[1,2]:match?[[2,1,0],[1,0,2],[2,0,1],[0,2,1]][i%4]:[0,1,2];
  const heights=j=>list(3,x=>sum(V[j].filter((_,k)=>k%3===x)));
  const question=count?'쌓기표에 각 자리의 층수를 쓰고 쌓기나무는 모두 몇 개인지 구하세요.':match?'세 그림은 각각 어느 쪽에서 본 모양입니까? 왼쪽부터 위, 앞, 오른쪽 옆 중에서 골라 쓰세요.':(table?'쌓기표를 보고 ':'쌓기나무를 보고 ')+order.map(j=>titles[j]).join(', ')+'에서 본 모양을 그리세요.';
  const answer=count?sum(h)+'개':match?order.map(k=>titles[k]).join(', '):order.map(j=>titles[j]+' '+(j?join(heights(j))+'층':join(list(3,y=>sum(V[0].slice(y*3,y*3+3))))+'칸')).join(' / ');
  const solution=count?'위에서 내려다보고 각 자리에 쌓인 개수를 더합니다. '+h.filter(Boolean).join('＋')+'＝'+answer+'입니다.':'위에서는 쌓기나무가 놓인 칸을 표시합니다. 앞에서는 왼쪽부터, 오른쪽 옆에서는 앞쪽부터 가장 높은 층을 찾습니다. 앞은 '+join(heights(1))+'층, 옆은 '+join(heights(2))+'층입니다.';
  return task(question+(table?'':' 쌓기나무 바로 아래에 빈 층은 없습니다.')+(d===0?' 한 줄씩 살펴보세요.':d===2?' 각 줄을 어떻게 셌는지도 설명하세요.':''),answer,solution,ink=>{
   const left=table?squares(h,38,15,'앞',43):stackPicture(h,ink||d===0&&'hint');
   const right=count?squares(ink?h:h.map(()=>0),285,26,'앞',39,true):order.map((j,n)=>squares(V[j].map(v=>!!v&&(ink||match)),219+99*n,35,match&&!ink?'□':titles[j],29,ink)).join('');
   return svg(count?436:table?424:520,198,left+right,'쌓기나무와 쌓기표');
  });
 });
}


family('6b17 6b19 8c03 8c13',[32,64,120],(c,d,i)=>{
 const x=2+d*8+i%8,y=1+Math.floor(i/8)+d*3,n=2*x+y;
 const hint=d===0;
 if(c==='6b17')return task(`오리, 돼지, 젖소가 모두 ${n}마리입니다. 다리는 모두 ${4*n-2*x}개이고 오리와 돼지는 수가 같습니다. 젖소는 몇 마리입니까?`+(hint?' 모두 다리가 네 개라고 생각해 보세요.':''),
  y+'마리',`모두 네 발이면 ${4*n}개입니다. 실제보다 ${2*x}개 많으므로 오리는 ${2*x}÷2＝${x}마리입니다. 돼지도 ${x}마리이므로 젖소는 ${n}−${x}×2＝${y}마리입니다.`);
 if(c==='6b19')return task(`학생 ${n}명이 귤 ${x+2*y}개를 남김없이 나누어 먹었습니다. 남학생은 두 명이 한 개씩, 여학생은 한 명이 두 개씩 먹었습니다. 남학생은 몇 명입니까?`+(hint?' 모두 두 개씩 먹었다고 생각해 보세요.':''),
  2*x+'명',`모두 두 개씩 먹으면 ${2*n}개입니다. 남학생 두 명마다 세 개씩 적게 먹으므로 (${2*n}−${x+2*y})÷3＝${x}쌍, 곧 ${2*x}명입니다.`);
 if(c==='8c13')return task(`두 수의 합은 ${n}이고 차는 ${y}입니다. 작은 수부터 쓰세요.`+(hint?' 합에서 차를 빼 보세요.':''),join([x,x+y]),`작은 수는 (${n}−${y})÷2＝${x}이고 큰 수는 ${x}＋${y}＝${x+y}입니다.`);
 const a=x+y,b=2*y;
 return task(`민서와 지우가 가위바위보를 두 번 했습니다. 진 사람이 이긴 사람이 가진 만큼 동전을 줍니다. 민서가 먼저 이기고 다음에는 지우가 이겨서 민서는 ${2*a-b}개, 지우는 ${2*b}개가 되었습니다. 처음에 각각 몇 개였습니까?`+(hint?' 마지막에 이긴 지우부터 살펴보세요.':''),
  `민서 ${a}개, 지우 ${a+b}개`,`지우가 이기기 전에는 ${2*b}÷2＝${b}개였습니다. 민서에게 ${b}개를 돌려주면 ${2*a}개입니다. 민서가 처음 가진 동전은 ${2*a}÷2＝${a}개, 지우는 ${b}＋${a}＝${a+b}개입니다.`);
});

family('2c01 2c02 2c03 2c04 2c05 2c06 2c07 2c08 2c09 2c10 2c11 2c13 2c14 8c04 8c05 8c06 8c07',[28,52,96],(c,d,i)=>{
 const a=1+i%14+d*14,b=2+Math.floor(i/14)+d,k=2*b+1,m=5+i+[0,28,80][d];
 const guide=t=>d===0?' '+t:'';
 if(['2c05','2c06','8c06'].includes(c)){
  const end=a+5*b+i%4,left=+(i%2===0),right=+(i%3===1),x=a+left,y=end-right;
  const q=c==='2c06'?`${a} ${left?'＜':'≤'} □ ${right?'＜':'≤'} ${end}입니다. □에 들어갈 수 있는`:`${a} ${left?'초과':'이상'} ${end} ${right?'미만':'이하'}인`;
  return task(q+' 자연수는 모두 몇 개입니까?'+guide('처음 수와 끝 수를 찾아보세요.'),y-x+1+'개',`${x}부터 ${y}까지 양 끝을 포함해 ${y}−${x}＋1＝${y-x+1}개입니다.`);
 }
 if(c==='2c10'){
  const t=1+i+[0,28,80][d];
  return task(`${4*t+6}을 차이가 1씩 나는 네 자연수의 합으로 나타내세요.`+guide('양 끝의 두 수를 짝지어 보세요.'),list(4,j=>t+j).join('＋'),`양 끝의 합과 가운데 두 수의 합은 각각 ${2*t+3}입니다. 가운데 두 수는 ${t+1}, ${t+2}이므로 양 끝은 ${t}, ${t+3}입니다.`);
 }
 if(c==='2c13')return task(`사탕 ${3*m}개를 세 상자에 한 개 이상씩 나누어 담습니다. 첫째 상자부터 차례로 같은 수만큼 많아집니다. 셋째 상자에 가장 많이 담으면 몇 개입니까?`+guide('둘째 상자에는 몇 개가 들어갈까요?'),2*m-1+'개',`둘째 상자는 ${3*m}÷3＝${m}개입니다. 첫째 상자에 한 개만 담으면 셋째는 ${3*m}−${m}−1＝${2*m-1}개입니다.`);
 if(c==='2c14'){
  const g=d+2,mid=m+2;
  const answer=[1,g].map(step=>join(list(5,j=>mid+(j-2)*step))).join(' / ');
  return task(`구슬 ${5*mid}개를 다섯 명이 나누어 갖습니다. 한 명씩 차례로 1개씩 더 갖는 경우와 ${g}개씩 더 갖는 경우를 각각 작은 수부터 쓰세요.`,answer,`가운데 사람은 ${5*mid}÷5＝${mid}개입니다. 양쪽으로 1개씩, 다음에는 ${g}개씩 차이가 나게 씁니다. ${answer}`);
 }
 if(c==='2c03'||c==='2c09'){
  const mid=a+b;
  return task(`연속한 자연수 ${k}개${c==='2c09'?'가 적힌 카드가 있습니다. 카드마다 수가 하나씩 적혀 있습니다. 이 수들':''}의 합은 ${k*mid}입니다. 가운데 수를 구하세요.`+guide('양 끝의 두 수를 더하면 가운데 수의 두 배입니다.'),mid,`가운데에서 같은 만큼 떨어진 두 수의 합은 가운데 수의 두 배입니다. 따라서 ${k*mid}÷${k}＝${mid}입니다.`);
 }
 const pages=c==='2c11',step=pages?a+1:c==='2c04'?2:1;
 const first=pages?step:a,count=c==='2c01'?k-1:pages?b+2:k;
 const nums=list(count,j=>first+j*step),end=nums.at(-1),t=sum(nums);
 const q=pages?`동화책 ${step}쪽부터 ${step}쪽마다 그림이 한 장씩 있습니다. 처음 ${count}장의 그림이 나오는 쪽수를 모두 더하세요.`:
  c==='8c05'?`${subj(i)} ${a}쪽부터 ${end}쪽까지 읽었습니다. 읽은 쪽수를 모두 더하세요.`:
  c==='2c08'?'수 카드에 적힌 수의 합을 구하세요.':
  ['2c07','8c07'].includes(c)?`${a}부터 ${end}까지 모든 자연수의 합을 구하세요.`:
  (count>10?nums.slice(0,3).join('＋')+'＋⋯＋'+end:nums.join('＋'))+'을 계산하세요.';
 return task(q+guide('양 끝부터 짝지어 보세요.'),t,`양 끝부터 짝지으면 한 쌍은 ${first}＋${end}＝${first+end}입니다. ${Math.floor(count/2)}쌍${count%2?'과 가운데 수 '+nums[(count-1)/2]+'을':'을'} 더하면 ${t}입니다.`,c==='2c08'?cells(count>11?[nums.slice(0,b+1),nums.slice(b+1)]:[nums]):null);
});


family('7b01 7b08 7b13',[32,72,144],(c,d,i)=>{
 const robot=c==='7b13',step=1+i%4+4*d,back=1+Math.floor(i/4)%4+d,up=step+back;
 const times=3+Math.floor(i/16)+d*4,target=(times-1)*step+up;
 const actor=c==='7b01'?'달팽이':'애벌레';
 const q=robot?`로봇이 앞으로 ${up} m, 뒤로 ${back} m씩 번갈아 갑니다. 처음으로 출발점에서 앞으로 ${target} m 떨어진 곳에 가려면 앞으로 몇 번 가야 합니까?`:`${actor}가 낮에 ${up} m 올라가고 밤에 ${back} m 미끄러집니다. 높이가 ${target} m인 나무 아래에서 아침에 출발하면 며칠째에 꼭대기에 처음 닿습니까?`;
 const unit=robot?'번':'일';
 return task(q+(d===0?' 마지막에는 되돌아오지 않습니다.':''),times+unit+(robot?'':'째'),`마지막 ${up} m를 남겨 두면 ${target}−${up}＝${target-up} m입니다. 한 번 전진하고 물러나면 ${step} m씩 가므로 ${target-up}÷${step}＝${times-1}입니다. 마지막 한 번을 더하면 ${times}${unit}입니다.`);
});
family('7b02 7b03 7b04 7b09 8b23 8b24',[28,56,104],(c,d,i)=>{
 const price=100*(2+i%5),buy=['7b02','7b04','8b24'].includes(c),paid=buy&&c!=='7b02';
 const give=c==='7b09'?2:1,need=give+1+(i%3)+(d===2?1:0);
 const n=need+2+Math.floor(i/3)+[0,10,29][d];
 let left=n,gained=0;
 const rewards=[];
 while(left>=need){
  const earned=Math.floor(left/need)*give;
  left=left%need+earned;gained+=earned;rewards.push(earned);
 }
 const intro=paid?`한 병에 ${price}원인 음료수를 ${price*n}원어치 샀습니다.`:buy?`음료수 ${n}병을 샀습니다.`:`빈 병 ${n}개가 있습니다.`;
 const question=c==='7b03'?'새로 받은 음료수를 한 사람에 한 병씩 마시면 최대 몇 명이 마실 수 있습니까?':buy?'처음 산 것까지 모두 몇 병을 마실 수 있습니까?':'새로 받는 음료수는 모두 몇 병입니까?';
 return task(`${intro} 빈 병 ${need}개를 내면 음료수 ${give}병을 줍니다. 마신 뒤 빈 병을 다시 모아 바꿀 수 없을 때까지 바꿉니다. ${question}`,
  (gained+(buy?n:0))+(c==='7b03'?'명':'병'),(paid?`${price*n}÷${price}＝${n}병을 샀습니다. `:'')+`바꾸고 남은 빈 병에 새로 마신 병을 더합니다. 차례로 ${join(rewards)}병을 받고 빈 병 ${left}개가 남습니다. `+(buy?`처음 산 것까지 ${n}＋${gained}＝${n+gained}병입니다.`:`새로 받은 음료수는 모두 ${gained}병입니다.`));
});
family('7b05 7b07 7b10 7b11 7b12 7b14 7b16 7b17',[12,24,36],(c,d,i)=>{
 const factor=c==='7b16'?3:2,k=1+i%(2+d)+d,day=5+Math.floor(i/(2+d))+[0,6,14][d],power=factor**k;
 const [obj,unit]=({'7b07':['버섯','개'],'7b11':['미생물','마리'],'7b14':['풀','포기'],'7b16':['버섯','개'],'7b17':['동전','개']})[c]||['개구리밥','개'];
 const interval=c==='7b11'?'시간':'일';
 const reason=`${factor}배씩 ${k}번 늘어나면 ${power}배입니다.`;
 if(c==='7b10'){
  const h=2+(i*5)%17;
  return task(`매일 높이가 2배가 되는 콩나무가 8월 ${day}일에는 ${h*power} cm였습니다. 높이가 ${h} cm였던 날은 언제입니까?`,`8월 ${day-k}일`,`${h*power}÷${h}＝${power}입니다. ${reason} 따라서 ${k}일 전인 8월 ${day-k}일입니다.`);
 }
 if(c==='7b05'||c==='7b12'){
  const larger=c==='7b12',ans=larger?day+k:day-k;
  return task(`매일 덮는 넓이가 2배가 되는 개구리밥이 ${day}일째에 연못을 가득 덮습니다. `+(larger?`처음 양은 같고 연못이 ${power}배 넓다면 가득 덮는 날은 며칠째입니까?`:`연못의 ${power}분의 1을 덮은 날은 며칠째입니까?`),ans+'일째',`${reason} ${day}일째에서 ${k}일 ${larger?'뒤':'전'}인 ${ans}일째입니다.`);
 }
 const findStart=['7b14','7b16','7b17'].includes(c);
 const base=`${obj}의 수가 ${interval==='일'?'하루':'한 시간'}마다 ${factor}배가 됩니다. 하나로 시작하면 ${day}${interval}째에 통을 가득 채웁니다. `;
 return task(base+(findStart?`${day-k}${interval}째에 가득 채우려면 처음에 몇 ${unit}가 필요합니까?`:`${power}${unit}로 시작하면 ${interval==='일'?'며칠':'몇 시간'}째에 가득 찹니까?`),findStart?power+unit:(day-k)+interval+'째',`${reason} 따라서 ${power}${unit}로 시작하면 ${k}${interval} 일찍, 곧 ${day-k}${interval}째에 가득 찹니다.`);
});

family('6c02 6c03 6c04 6c05 6c07 6c08 6c09 6c10 6c11 6c12 6c15 6c17 6c18 8c20 8c21 8c22',[16,32,64],(c,d,i)=>{
 const n=4+i+[0,16,48][d],t=n*(n-1)/2;
 const pairs=`한 쌍을 두 번 세지 않도록 ${n}×${n-1}÷2＝${t}입니다.`;
 const inversePairs=`${n-1}×${n}＝${2*t}이므로 두 번씩 센 횟수가 ${t}×2가 되려면 ${n}이어야 합니다.`;
 const hint=d===0?' 같은 두 팀의 경기는 한 번만 셉니다.':'';
 switch(c){
 case '8c20':return task(`주민 ${n}명이 서로 한 번씩 팔씨름을 합니다. 한 사람이 하는 횟수와 전체 횟수를 구하세요.`,`${n-1}번, ${t}번`,`자신을 빼고 ${n-1}명과 합니다. `+pairs);
 case '6c02':case '6c03':case '8c21':{
  const players=c==='6c03';
  return task(`${players?'배드민턴 선수':'축구 대회에 참가한'} ${n}${players?'명':'팀'}이 서로 한 번씩 경기합니다. 모두 몇 번 경기합니까?`+(players?'':hint),t+'번',pairs);
 }
 case '6c04':return task(`모인 사람들이 서로 한 번씩 악수하니 모두 ${t}번이었습니다. 몇 명이 모였습니까?`,n+'명',inversePairs);
 case '6c08':return task(`원 위에 서로 다른 점이 ${n}개 있습니다. 두 점을 이어 만들 수 있는 선분은 모두 몇 개입니까?`,t+'개',pairs);
 case '6c05':case '6c07':{
  const winners=c==='6c07'?2+i%2:1;
  return task(`${n}팀이 참가한 대회에서 한 경기마다 진 한 팀이 탈락합니다. ${winners}팀이 남을 때까지 모두 몇 번 경기합니까?`,n-winners+'번',`한 경기에서 한 팀씩 줄어드므로 ${n}−${winners}＝${n-winners}번입니다.`);
 }
 case '6c09':case '6c10':{
  const a=1+i%10,b=2+[0,2,6][d]+Math.floor(i/10),games=c==='6c09'?n-1:b*(a+1);
  return task((c==='6c09'?`모두 ${games}경기를 했습니다.`:`5월 ${a}일부터 ${2*a}일까지 매일 ${b}경기씩 했습니다.`)+' 매 경기에서 진 팀만 탈락하여 한 팀이 남았다면 처음에 몇 팀이 참가했습니까?',games+1+'팀',(c==='6c10'?`${a+1}일 동안 ${games}경기를 했습니다. `:'')+`탈락한 ${games}팀과 우승한 한 팀을 합하면 ${games+1}팀입니다.`);
 }
 case '6c11':case '6c12':return task(`모든 팀이 서로 한 번씩 경기하여 모두 ${t}경기를 했습니다. `+(c==='6c11'?'같은 참가 팀들이 한 번 지면 탈락하는 방식으로 우승 팀을 정한다면 몇 경기입니까?':'모두 몇 팀이 참가했습니까?'),c==='6c11'?n-1+'경기':n+'팀',inversePairs+(c==='6c11'?` 우승 팀을 빼고 ${n-1}팀이 탈락하므로 ${n-1}경기입니다.`:''));
 case '6c15':{
  const a=3+i%6,total=n+9;
  return task(`${total}팀이 참가했습니다. ${a}팀이 남을 때까지 한 번 지면 탈락하고, 남은 팀끼리는 서로 한 번씩 경기합니다. 모두 몇 경기입니까?`,total-a+a*(a-1)/2+'경기',`먼저 ${total-a}팀이 탈락합니다. 남은 팀끼리 ${a}×${a-1}÷2＝${a*(a-1)/2}경기를 더 하므로 모두 ${total-a+a*(a-1)/2}경기입니다.`);
 }
 case '6c17':{
  const p=2+d+i%3;
  return task(`${n}개 나라에서 대표 ${p}명씩이 왔습니다. 서로 다른 나라에서 온 사람끼리 한 번씩 악수하면 모두 몇 번입니까?`,t*p*p+'번',`두 나라를 고르는 방법은 ${t}가지이고 두 나라끼리 ${p}×${p}번씩 악수하므로 모두 ${t*p*p}번입니다.`);
 }
 case '8c22':{
  const g=3+i%8+d,s=3+[0,2,6][d]+Math.floor(i/8),u=s*(s-1)/2;
  return task(`씨름 선수 ${g*s}명이 ${s}명씩 조를 이루어 조 안에서 서로 한 번씩 겨룹니다. 각 조의 1위가 모여 토너먼트로 우승자를 정합니다. 한 조의 경기 수, 조별 경기 수의 합, 결선 참가자 수와 결선 경기 수, 전체 경기 수를 차례로 구하세요.`,`${u}경기, ${u*g}경기, ${g}명, ${g-1}경기, ${u*g+g-1}경기`,`한 조는 ${s}×${s-1}÷2＝${u}경기이고 ${g}개 조에서 ${u*g}경기를 합니다. 결선에서 ${g}명 중 ${g-1}명이 탈락하므로 모두 ${u*g+g-1}경기입니다.`);
 }
 case '6c18':{
  const g=3+i%8+d,s=3+[0,2,6][d]+Math.floor(i/8),end=2+d,r=g*s*(s-1)/2;
  return task(`${g*s}팀을 ${s}팀씩 나누어 조 안에서 서로 한 번씩 경기합니다. 각 조에서 두 팀씩 뽑고, 이후에는 한 번 지면 탈락합니다. ${end}팀이 남을 때까지 모두 몇 경기입니까?`,r+2*g-end+'경기',`${g}개 조에서 ${s}×${s-1}÷2×${g}＝${r}경기를 합니다. ${2*g}팀 중 ${2*g-end}팀이 탈락하므로 모두 ${r+2*g-end}경기입니다.`);
 }
 }
});


family('001 002 003 004 005 006 008 009 010 011 012 013 014 015 016',[48,96,176],(c,d,i)=>reverse(c,i,d));

family('5a04 5a07 5a10 5a11 5a13 7a11 8a16 8a18',[48,96,160],(c,d,i)=>{
 const a=1+i%8,b=1+Math.floor(i/8),k=4+d*2;
 if(c==='5a07'||c==='5a10'){
  const width=c==='5a07'?3:2,n=width+4+3*d;
  const z=width===3?[a,b,a+b]:[a,b];
  while(z.length<n)z.push(sum(z.slice(-width)));
  const rows=[z.slice(0,width),z.slice(width,width+5)];
  if(n>width+5)rows.push(z.slice(width+5));
  return task(`바로 앞의 ${width}개 수를 더해 다음 수를 씁니다. 처음 ${width}개 수가 주어졌습니다. 빈칸에 들어갈 수를 차례로 쓰세요.`,join(z.slice(width)),`먼저 ${z.slice(0,width).join('＋')}＝${z[width]}입니다. 한 칸씩 옮겨 가며 더하면 ${join(z)}입니다.`,cells(rows.map((r,j)=>j?r.map(()=>null):r),rows));
 }
 if(c==='5a11'||c==='8a18'||c==='8a16'){
  const diff=b+1,count=c==='8a16'?k+5+(a%4):k+2,down=c!=='8a16';
  const z=[c==='8a18'?21+i+40*d:down?a+40+i+d*35+diff*count:a];
  for(let j=1;j<count;j++)z.push(z.at(-1)+(down?-1:1)*(c==='8a18'?j:diff));
  if(c==='5a11')return task('일정한 규칙에 따라 같은 수만큼 작아집니다. 한 칸마다 얼마나 작아지는지 구하세요.',diff+'씩 작아집니다.',`처음과 끝의 차이는 ${z[0]-z.at(-1)}이고 사이는 ${count-1}칸입니다. ${z[0]-z.at(-1)}÷${count-1}＝${diff}입니다.`,cells([z.map((x,j)=>j&&j<count-1?null:x)],[z]));
  if(down)return task('처음에 1을 빼고, 그다음부터 빼는 수를 1씩 늘립니다. 빈칸을 차례로 채우세요.',join(z.slice(3)),`세 번째 수 ${z[2]}에서 3, 4, …, ${count-1}을 차례로 빼면 ${join(z.slice(3))}입니다.`,cells([z.map((x,j)=>j<3?x:null)],[z]));
  return task(`같은 수만큼 늘어납니다. ${count}번째 수를 구하세요.`,z.at(-1),`한 번에 ${diff}씩 ${count-1}번 늘어나므로 ${a}＋${diff}×${count-1}＝${z.at(-1)}입니다.`,cells([z.slice(0,5)]));
 }
 const shapes=c==='7a11',m=shapes?4+2*d:3+d,pos=2*m+1+i+5*d;
 const block=shapes?['■','●','▲','●','■','▲','▲','●'].slice(0,m):list(m,j=>(a+3*j+b)%10);
 const reps=Math.floor(pos/m),tail=pos%m;
 const why=`${m}개씩 반복됩니다. ${pos}개는 ${reps}묶음과 ${tail}개입니다. `;
 if(shapes){
  const counts=['■','●','▲'].map(s=>reps*block.filter(v=>v===s).length+block.slice(0,tail).filter(v=>v===s).length);
  return task(`모양이 같은 순서로 반복됩니다. ${pos}번째까지 ■, ●, ▲는 각각 몇 개입니까?`,counts.join('개, ')+'개',why+'온전한 묶음을 먼저 세고 남은 모양을 더하면 각각 '+counts.join('개, ')+'개입니다.',cells([block,block]));
 }
 return c==='5a04'?task(`수가 같은 순서로 반복됩니다. ${pos}번째 수를 구하세요.`,block[(pos-1)%m],why+`반복되는 부분의 ${tail||m}번째 수는 ${block[(pos-1)%m]}입니다.`,cells([block,block])):
 task(`수가 같은 순서로 반복됩니다. 처음부터 ${pos}번째까지 수의 합을 구하세요.`,sum(block)*reps+sum(block.slice(0,tail)),why+`한 묶음의 합은 ${sum(block)}이므로 ${sum(block)}×${reps}＋${sum(block.slice(0,tail))}＝${sum(block)*reps+sum(block.slice(0,tail))}입니다.`,cells([block,block]));
});

family('2a02 2a05 2a07 2a11 8a05 8a07',[24,48,72],(c,d,i)=>{
 if(c==='2a07'){
  const n=5+d*4+i%4,nums=list(90,j=>10+j).filter(x=>Math.floor(x/10)+x%10<n);
  const k=1+Math.floor(i/4)+d*8;
  return task(`각 자리 숫자의 합이 ${n}보다 작은 두 자리 수를 작은 수부터 늘어놓았습니다. ${k}번째 수는 얼마입니까?`,nums[k-1],`십의 자리부터 작은 순서로 정하고 일의 자리를 0부터 확인합니다. 처음 ${k}개는 ${join(nums.slice(0,k))}입니다.`);
 }
 if(c==='2a11'){
  const v=Math.floor(i/9),s=2+v+i%9;
  return digitPair(s,v,d);
 }
 const h=1+(i+d+(c==='2a02'?4:0))%9,x=1+Math.floor(i/9)%5,y=x+1+Math.floor(i/45)+d+(d===2&&x===1?1:0);
 const t=h+x+y,delta=y-x,one=c==='8a05'||c==='2a02';
 const q=`${100*h}보다 크고 ${100*h+100}보다 작은 수입니다. 각 자리 숫자의 합은 ${t}입니다. `+(one?`십의 자리 숫자가 일의 자리 숫자보다 ${delta} 큽니다.`:`십의 자리 숫자와 일의 자리 숫자의 차는 ${delta}입니다.`)+' 조건에 맞는 수를 모두 쓰세요.'+(d===0?' 백의 자리부터 찾아보세요.':'');
 const nums=one?[100*h+10*y+x]:[100*h+10*x+y,100*h+10*y+x];
 return task(q,join(nums),`백의 자리 숫자는 ${h}입니다. 나머지 두 숫자의 합은 ${x+y}이고 차는 ${delta}이므로 두 숫자는 ${x}, ${y}입니다. 자리 조건에 맞추면 ${join(nums)}입니다.`);
});
function digitPair(s,v,d){
 const nums=list(90,j=>10+j).filter(x=>Math.floor(x/10)+x%10===s&&x%10>v);
 return task(`각 자리 숫자의 합이 ${s}이고 일의 자리 숫자가 ${v}보다 큰 두 자리 수를 모두 쓰세요.`+(d===0?' 일의 자리부터 하나씩 정해 보세요.':d===2?' 빠진 수가 없는 까닭도 설명하세요.':''),join(nums),`일의 자리 숫자를 ${v+1}부터 9까지 정하고 ${s}에서 빼 봅니다. 십의 자리 숫자가 1부터 9까지인 경우는 ${join(nums)}입니다.`);
}


// Each road is an edge, not a background picture. Label each junction in
// the key with the number of admissible paths that actually reach it.
for(const c of ['5c04','5c06','5c09','5c13','5c17','8c16','8c17','8c19']){
 const via=['5c06','8c19'].includes(c),block=['5c04','5c13','5c17','8c17'].includes(c);
 family(c,via?[12,36,64]:block?[24,48,96]:[10,15,15],(_,d,i)=>{
  const w=via||block?3+d+i%2:2+d+i%5,h=via||block?3+d+Math.floor(i/2)%2:1+[0,2,5][d]+Math.floor(i/5);
  const j=Math.floor(i/4),p=1+j%(w-1),q=1+Math.floor(j/(w-1))%(h-1);
  const target=via?[p,q]:[w,h];
  const broken=block?[j%w,1+Math.floor(j/w)%h]:null;
  const count=new Map(),edges=[];
  const X=x=>46+56*x,Y=y=>44+42*(h-y);
  for(let y=0;y<=h;y++)for(let x=0;x<=w;x++){
   const [u,v]=target;
   let n=+(x===0&&y===0);
   for(const [a,b] of [[x-1,y],[x,y-1]]){
    if(a<0||b<0)continue;
    const skip=broken&&a===broken[0]&&b===broken[1]&&x>a;
    if(!skip)edges.push([a,b,x,y]);
    if(!skip&&(!via||x<=u&&y<=v||x>=u&&y>=v&&a>=u&&b>=v))n+=count.get(a+','+b);
   }
   count.set(x+','+y,n);
  }
  const total=count.get(w+','+h),first=count.get(target.join(','));
  const stop=c==='5c06'?'뼈다귀':'㉠';
  const prompt='출발점에서 '+(via?stop+(c==='5c06'?'를':'을')+' 거쳐 ':'')+'도착점까지 가장 짧게 가는 길은 모두 몇 가지입니까?'+(block?' 끊어진 길은 지날 수 없습니다.':'')+(d===0?' 오른쪽이나 위쪽으로만 가세요.':d===2?' 갈림길마다 도착하는 방법의 수를 적으세요.':'');
  const solution='출발점에 1을 쓰고 각 갈림길에서 왼쪽과 아래쪽에서 오는 길의 수를 더합니다. '+(via?`${stop}까지 ${first}가지, 그 뒤 ${total/first}가지이므로 ${first}×${total/first}＝${total}가지입니다.`:`${block?'끊어진 쪽에서는 오는 길이 없습니다. ':''}도착점까지 ${total}가지입니다.`);
  return task(prompt,total+'가지',solution,sol=>{
   let body=edges.map(([a,b,x,y])=>line(`M${X(a)} ${Y(b)}L${X(x)} ${Y(y)}`,'#65829a',3)).join('');
   if(broken){
    const x=X(broken[0])+28,y=Y(broken[1]);
    body+=line(`M${x-6} ${y-6}l12 12m-12 0l12 -12`,red,3);
   }
   for(let y=0;y<=h;y++)for(let x=0;x<=w;x++){
    const here=via&&x===p&&y===q,n=count.get(x+','+y);
    const u=X(x),v=Y(y);
    if(here)body+=`<rect x="${u-27}" y="${v-31}" width="54" height="20" fill="#fff"/>`+label(u,v-16,stop,red);
    if(sol&&n)body+=`<rect x="${u-21}" y="${v-11}" width="42" height="22" rx="9" fill="${here?'#fff2ba':'#e7f4fc'}"/>`+label(u,v+5,n,here?red:blue);
    else body+=`<circle cx="${u}" cy="${v}" r="${here?7:4}" fill="${here?red:'#284666'}"/>`;
   }
   return svg(X(w)+46,Y(0)+34,body+label(X(0),Y(0)+29,'출발')+label(X(w),19,'도착'),'갈림길');
  });
 });
}


family('2a09 2a14 5a08',[36,72,120],(c,d,i)=>{
 const deck=packs[1][(i*11+13*d)%126],[a,b,f,g,h]=deck;
 if(c==='5a08'){
  const width=3+d,group=decks(width)[i%decks(width).length],p=i%width,q=(p+1+i%(width-1))%width;
  const changed=group.slice();
  [changed[p],changed[q]]=[changed[q],changed[p]];
  const positions=[width+p+1,width+q+1].sort((l,r)=>l-r);
  return task(`${width}장씩 같은 순서로 반복되는 카드 중 가운데 줄에서 두 장의 자리가 바뀌었습니다. 맨 위 왼쪽부터 한 줄씩 세어 몇 번째와 몇 번째인지 쓰세요.`,
   positions.join('번째, ')+'번째',`첫 줄의 ${join(group)}와 둘째 줄을 비교하면 ${group[p]} 카드와 ${group[q]} 카드의 자리가 바뀌었습니다.`,sol=>cells([group,sol?group:changed,group])(sol));
 }
 if(c==='2a14'){
  const k=2+d*3+i%3,choices=[f*100+b*10+a,g*100+b*10+a,g*100+f*10+a,g*100+f*10+b,h*100+b*10+a,h*100+f*10+a,h*100+f*10+b,h*100+g*10+a,h*100+g*10+b,h*100+g*10+f];
  return task(`수 카드 중 세 장을 골라 한 번씩 써서 백의 자리부터 숫자가 차례로 작아지는 수를 만듭니다. 작은 수부터 ${k}번째 수는 얼마입니까?`,choices[k-1],`백의 자리가 작은 것부터 정하고 십의 자리, 일의 자리 순으로 비교합니다. ${join(choices.slice(0,k))}입니다.`,cells([deck]));
 }
 const threshold=a*10+b+d*10,odd=deck.some(v=>v%2===1&&v!==h)&&(!deck.some(v=>v%2===0&&v!==h)||i%2===0);
 const options=deck.flatMap(x=>deck.filter(y=>y!==x&&y%2===+odd).map(y=>10*x+y)).filter(v=>v>threshold);
 return task(`카드 두 장을 골라 한 번씩 써서 ${threshold}보다 큰 두 자리 ${odd?'홀수':'짝수'}를 만들려고 합니다. 모두 몇 개 만들 수 있습니까?`,options.length+'개',`일의 자리가 ${odd?'홀수':'짝수'}인 것 중 ${threshold}보다 큰 수는 ${options.length?join(options)+'입니다.':'없습니다.'}`,cells([deck]));
});

family('3a05 3a07 8a11',[40,80,144],(c,d,i)=>{
 const a=1+i%6+6*d,b=a+1+Math.floor(i/6)%6,e=b+1+Math.floor(i/36);
 if(c==='3a07'){
  const r=2*a,s=a+2*b,t=2*b+2*e;
  return task('같은 모양은 같은 수입니다. 각 줄의 합을 보고 ◆, ●, ★에 알맞은 수를 차례로 구하세요.',join([a,b,e]),
   `◆ 두 개가 ${r}이므로 ◆는 ${a}입니다. ● 두 개는 ${s}−${a}＝${2*b}이므로 ●는 ${b}입니다. ★는 (${t}−${2*b})÷2＝${e}입니다.`,
   cells([['◆','◆','＝',r],['◆','●','●','＝',s],['●','★','★','●','＝',t]]));
 }
 const f=e+1,review=c==='8a11';
 const rows=review?[
  ['■','★','●','■',2*a+b+e],['■','▲','▲','■',2*(a+f)],['■','★','●','★',a+2*b+e],
  ['■','▲','▲','●',a+2*f+e],[4*a,2*b+2*f,2*e+2*f,2*a+b+e,'']
 ]:[['■','■','■',3*a],['■','★','▲',a+b+f],['★','●','●',b+2*e],[2*a+b,a+b+e,a+f+e,'']];
 const blanks=review?[[2,4],[4,1],[4,2]]:[[3,2]];
 const given=rows.map(r=>r.slice());
 for(const [y,x] of blanks)given[y][x]=null;
 const how=review?`첫째 열에서 ■＝${a}, 둘째 줄에서 ▲＝${f}입니다. 넷째 줄에서 ●＝${e}이므로 첫째 줄에서 ★＝${b}입니다.`:
  `첫째 줄에서 ■＝${a}, 첫째 열에서 ★＝${b}입니다. 둘째 줄에서 ▲＝${f}, 셋째 줄에서 ●＝${e}입니다.`;
 const answer=join(blanks.map(([y,x])=>rows[y][x]));
 return task('가로줄의 합은 오른쪽에, 세로줄의 합은 아래쪽에 씁니다. 같은 모양은 같은 수입니다. '+(review?'오른쪽 빈칸부터 채우고 아래쪽은 왼쪽부터 쓰세요.':'빈칸을 채우세요.'),answer,how+' 각 줄을 더하면 '+answer+'입니다.',cells(given,rows));
});

family('6a04 6a09',[12,24,40],(c,d,i)=>{
 const side=(c==='6a04'?5:6)+2*d+2*(i%2),n=side**2-Math.floor(i/2);
 const grid=list(side,()=>Array(side).fill(0));
 let x=0,y=0,t=0;
 const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
 for(let j=1;j<=side**2;j++){
  grid[y][x]=j;
  if(grid[y+dirs[t][1]]?.[x+dirs[t][0]]!==0)t=(t+1)%4;
  x+=dirs[t][0];y+=dirs[t][1];
 }
 const row=grid.findIndex(a=>a.includes(n)),col=grid[row].indexOf(n);
 const ring=Math.min(row,col,side-1-row,side-1-col);
 const first=side**2-(side-2*ring)**2+1;
 return task(`왼쪽 위에서 오른쪽으로 시작해 시계 방향으로 한 바퀴씩 안으로 돌며 1부터 ${side**2}까지 씁니다. 수 ${n}의 위치는 위에서 몇 행, 왼쪽에서 몇 열입니까?`+(d===0?' 한 바퀴마다 마지막 수를 적으세요.':d===2?' 그 수가 몇 번째 바퀴에서 나오는지도 설명하세요.':''),`${row+1}행 ${col+1}열`,
  `바깥쪽 ${ring}바퀴에 ${first-1}개가 있습니다. 다음 칸의 ${first}부터 시계 방향으로 ${n-first}칸 움직이면 ${row+1}행 ${col+1}열입니다.`,sol=>{
   const size=35;
   return svg(side*size+4,side*size+4,grid.flatMap((r,y)=>r.map((v,x)=>{
    const u=x*size+2,w=y*size+2;
    return `<rect x="${u}" y="${w}" width="35" height="35" fill="${sol&&v===n?'#ffeec5':'white'}" stroke="#829eb5"/>`+((sol||v<=side+1)?label(u+17,w+23,v,v===n?red:blue):'');
   })).join(''),'소용돌이 수 배열');
  });
});


family('5b06 7b19 4c17 4c18',[24,48,96],(c,d,i)=>{
 const a=2+i%6+d*6,b=a+1+Math.floor(i/6);
 if(c==='5b06'){
  const pieces=[2+i%3,5+i%2,8+d],len=pieces.reduce((x,y)=>x*y)*(1+Math.floor(i/6));
  const cuts=pieces.map(x=>x-1);
  return task(`길이가 ${len} cm인 색 테이프를 한 번에 한 곳씩 잘라 길이가 같은 도막을 만듭니다. 각각 ${cuts.join('번, ')}번 자르면 몇 도막이 되고 한 도막은 몇 cm입니까?`,
   pieces.map(x=>`${x}도막, ${len/x} cm`).join(' / '),'도막 수는 자른 횟수보다 하나 많습니다. 한 도막의 길이는 차례로 '+pieces.map(x=>`${len}÷${x}＝${len/x} cm`).join(', ')+'입니다.');
 }
 if(c==='7b19'){
  const t=a*(2+Math.floor(i/6));
  return task(`미생물이 ${a}시간마다 두 배로 늘어납니다. 한 마리로 시작하면 ${t}시간 후 비커의 반을 채웁니다. 같은 비커 ${3+d}개에 동시에 한 마리씩 넣으면 모두 가득 차는 데 몇 시간이 걸립니까?`,t+a+'시간',`비커마다 동시에 늘어납니다. 반에서 한 번 더 두 배가 되면 가득 차므로 ${t}＋${a}＝${t+a}시간입니다.`);
 }
 if(c==='4c17'){
  const m=a+b-1;
  return task('●, ▲, ■는 서로 다른 수입니다. 다음 식을 보고 ▲가 나타내는 수를 구하세요.',a,`위의 두 식을 더하면 ■가 없어집니다. ●와 ▲의 합은 ${2*(a+b)}÷2＝${a+b}입니다. 두 수의 차가 ${b-a}이므로 ▲는 (${a+b}−${b-a})÷2＝${a}입니다.`,cells([['●＋▲＋■＝'+(m+a+b)],['●＋▲−■＝'+(a+b-m)],['●−▲＝'+(b-a)]]));
 }
 const diff=3*b-2*a,total=2*a+3*b;
 return task('두 저울이 모두 수평입니다. 공 두 개와 블록 세 개의 무게를 각각 구한 뒤 공 한 개와 블록 한 개의 무게를 구하세요.',
  `공 두 개 ${2*a} g, 블록 세 개 ${3*b} g / 공 ${a} g, 블록 ${b} g`,
  `블록 세 개가 공 두 개보다 ${diff} g 더 무겁습니다. 공 두 개는 (${total}−${diff})÷2＝${2*a} g, 블록 세 개는 ${3*b} g입니다. 각각 2와 3으로 나누면 ${a} g, ${b} g입니다.`,
  sol=>svg(440,204,[0,1].map(j=>{
   const y=73+98*j;
   const blocks=list(3,k=>`<rect x="${36+26*k}" y="${y-25}" width="23" height="23" rx="3" fill="#90d6ad" stroke="#2d7253"/>`+(sol?label(48+26*k,y-8,b):'')).join('');
   const balls=list(2,k=>`<circle cx="${(j?280:131)+28*k}" cy="${y-14}" r="13" stroke="#9f521b" fill="#ffc795"/>`+(sol?label((j?280:131)+28*k,y-9,a):'')).join('');
   return blocks+balls+line(`M18 ${y}H422M220 ${y}l-17 22h34Z`,'#486b82',3)+label(366,y-8,(j?diff:total)+' g')+line(`M335 ${y-2}v-25h62v25`);
  }).join(''),'공과 블록을 올린 양팔저울'));
});


// Resolve by intersecting possible factors in the two crossing lines.
// Only offer layouts which can be completed without guessing.
const layouts={
 '4a05':'1100010110100011','4a06':'0110100111000011','4a07':'0101101001011010',
 '4a08':'0011010110101100','4a11':'1111','8a13':'1100010110100011','8a14':'1001011001101001'
};
function productGrid(c,d,i){
 const output=c==='4a06'||c==='8a13',mixed=c==='4a08';
 const mask=output&&!d?'1111':layouts[c],w=Math.sqrt(mask.length);
 const places=rangeIndices(mask),digits=list(8,k=>2+k);
 const rows=list(w*2,j=>places.filter(k=>j<w?Math.floor(k/w)===j:k%w===j-w));
 const blanks=output?list(2*w):mixed?[1,w]:[];
 const given=output?places:places.filter((k,j)=>j<([places.length/2,1,0][d])||mixed&&k===5);
 let permutation,products,trace;
 for(let attempt=0;attempt<400;attempt++){
  let seed=1+i+1000*d+attempt*7777;
  permutation=digits.slice();
  for(let j=7;j>0;j--){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const k=(seed>>>12)%(j+1);
   [permutation[j],permutation[k]]=[permutation[k],permutation[j]];
  }
  const values=Object.fromEntries(places.map((k,j)=>[k,permutation[j]]));
  products=rows.map(([x,y])=>values[x]*values[y]);
  const known=new Set(given);
  trace=[];
  while(known.size<places.length){
   const remaining=places.filter(k=>!known.has(k)).map(k=>values[k]);
   const pos=places.find(k=>!known.has(k)&&remaining.filter(a=>rows.every((r,j)=>{
    if(!r.includes(k)||blanks.includes(j))return true;
    const other=r.find(t=>t!==k);
    if(known.has(other))return a*values[other]===products[j];
    return remaining.some(b=>a!==b&&a*b===products[j]);
   })).length===1);
   if(pos===undefined)break;
   trace.push(pos);known.add(pos);
  }
  if(known.size!==places.length)continue;
  const answer=output?'가로 '+join(products.slice(0,w))+' / 세로 '+join(products.slice(w)):
   rows.slice(0,w).map(r=>join(r.map(k=>values[k]))).join(' / ')+(mixed?' / 바깥 '+join(blanks.map(j=>products[j])):'');
  const p=trace[0],x=rows[0];
  const reason=output?`첫 가로줄은 ${values[x[0]]}×${values[x[1]]}＝${products[0]}입니다. 나머지 줄도 색칠한 칸을 빼고 두 수를 곱합니다.`:
    `아직 쓰지 않은 수로 각 곱을 만듭니다. 가로와 세로 조건에 모두 맞는 수를 찾으면 위에서 ${Math.floor(p/w)+1}번째 줄 왼쪽에서 ${p%w+1}번째 칸은 ${values[p]}입니다. 같은 방법으로 남은 수를 채웁니다.`;
  const q='각 줄에서 색칠한 칸을 빼고 두 수를 곱하면 가로는 오른쪽, 세로는 아래쪽 수가 됩니다. '+(output?'가로와 세로의 곱을 각각 구하세요.':`표 안에 ${join(permutation.slice(0,places.length).sort((a,b)=>a-b))}을 한 번씩 써서 빈칸을 채우세요.`);
  return task(q,answer,reason,sol=>{
   let body='';
   for(let y=0;y<=w;y++)for(let x=0;x<=w;x++){
    if(x===w&&y===w)continue;
    const outside=x===w||y===w,k=y*w+x,j=x===w?y:w+x;
    const missing=outside?blanks.includes(j):!given.includes(k);
    const v=outside?products[j]:values[k],u=x*44+3,t=y*40+3;
    body+=`<rect x="${u}" y="${t}" width="44" height="40" stroke="#6789a2" fill="${outside?'#fff2cc':v?'white':'#c5dbe9'}"/>`+
      (v&&(sol||!missing)?label(u+22,t+26,v,missing?blue:'#183a55'):'');
   }
   return svg((w+1)*44+6,(w+1)*40+6,body,'곱셈 매트릭스');
  });
 }
 throw Error(c+' '+i);
}
function rangeIndices(mask){return list(mask.length).filter(k=>mask[k]==='1')}
for(const c of Object.keys(layouts))family(c,c==='4a11'?[24,48,60]:[24,48,80],productGrid);
