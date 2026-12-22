import {records} from './fields_intro_lessons.js';
import {unitBoard} from './intro_unit.js';
import {ladder,table} from './intro_draw.js';
export const introVolumes=[
  {slug:'upper',label:'상',art:4,areas:['수·연산','패턴'],units:['마방진','조건에 맞는 수','복면산과 도형이 나타내는 수','곱셈구구','수열','수 배열의 규칙','도형 패턴','리뷰']},
  {slug:'middle',label:'중',art:3,areas:['도형과 측정','문제 해결 방법'],units:['도형의 개수','도형 붙이기','쌓기나무','잴 수 있는 길이','간격과 개수','여러 가지 방법으로 해결하기','재치있게 해결하기','리뷰']},
  {slug:'lower',label:'하',art:0,areas:['수와 연산의 활용','경우의 수와 논리'],units:['어떤 수 구하기 1','연속수의 합','수 만들기','어떤 수 구하기 2','길의 가짓수','리그와 토너먼트','논리 추리','리뷰']}
];
const ideas={
 '잴 수 있는 길이':'눈금 두 곳에 쓰인 수의 차가 길이예요. 연결자를 접을 때는 겹친 부분을 살펴보세요.',
 '어떤 수 구하기 2':'같은 양은 같은 길이로 그려요. 차이만큼 맞춰 보면 한 묶음의 크기를 알 수 있어요.',
 '수열':'이웃한 두 수를 비교해 보세요. 늘어난 수나 줄어든 수에도 규칙이 있나요?',
 '도형 패턴':'그대로 남는 부분과 새로 생기는 부분을 나눠서 살펴보세요.',
 '간격과 개수':'양 끝에 모두 놓는지, 한쪽 끝에만 놓는지, 둥글게 놓는지부터 살펴보세요.',
 '여러 가지 방법으로 해결하기':'그림과 표 중에서 조건을 빠짐없이 나타낼 방법을 골라 보세요.',
 '재치있게 해결하기':'움직여도 그대로 남는 부분이 있나요? 생각하는 순서를 바꿔 보세요.',
 '길의 가짓수':'도착하기 바로 전에 어디를 지날 수 있나요? 그곳까지 오는 방법을 모아 보세요.',
 '리그와 토너먼트':'모든 팀이 한 번씩 만나는지, 한 번 지면 탈락하는지 확인해요.',
 '논리 추리':'확실한 조건부터 표시하고 맞지 않는 경우를 하나씩 지워 보세요.',
 '리뷰':'문제에서 알려 준 것과 구하려는 것을 구분하고, 앞에서 배운 방법을 떠올려 보세요.',
 '복면산과 도형이 나타내는 수':'같은 모양은 같은 수예요. 같은 모양만 있는 줄이나 받아올림부터 찾아보세요.',
 '쌓기나무':'위에서는 바닥에 놓인 자리를 보고, 앞과 옆에서는 줄마다 가장 높은 기둥을 찾아요.',
 '수 만들기':'자리나 기호를 바꾸면 계산 결과가 얼마나 달라지는지 살펴보세요.',
 '조건에 맞는 수':'각 자리의 조건을 살펴보고 먼저 알 수 있는 숫자부터 써 보세요.',
 '도형 붙이기':'길이가 같은 변을 끝까지 맞붙여요. 돌리거나 뒤집어 겹치는 모양은 한 가지예요.',
 '연속수의 합':'양 끝에서 하나씩 짝지어 보세요. 안쪽으로 옮겨도 두 수의 합은 같아요.',
 '마방진':'가로, 세로, 대각선의 합이 같아요. 두 줄에 공통으로 들어 있는 칸을 가려 보세요.',
 '곱셈구구':'같은 곱이 되는 두 수를 짝지어 보세요. 두 수의 순서를 바꾸어도 곱은 같아요.',
 '수 배열의 규칙':'앞줄의 어떤 수들이 다음 줄의 한 수를 만드는지 찾아보세요.',
 '도형의 개수':'작은 도형부터 차례로 세어 보세요. 모양만 다른 것을 묻는지, 위치가 다른 것까지 세는지 살펴보세요.',
 '어떤 수 구하기 1':'마지막에 일어난 일부터 하나씩 되돌려요. 준 것은 다시 받고, 받은 것은 다시 돌려줘요.'
};
export const introRows=records.map(({code,caption,prompt,volume,page,number,id,bid,legacy,connected})=>{
 const v=introVolumes[volume],chapter=+page>=91?8:1+Math.floor((+page-6)/12),unit=v.units[chapter-1];
 return {id,bid,code,caption,prompt,volume:v.slug,chapter:String(chapter),book:'필즈 입문 '+v.label,page,number,
   unit,idea:ideas[unit],section:number.startsWith('도입 활동')?'도입 활동':number.split(' ')[0],intro:true,legacy,connected,original:true,play:true,types:[caption,unit]};
});
export const introById=new Map(introRows.map(r=>[r.id,r]));
const sources=new Map(records.map(r=>[r.id,r]));
export const introPractice=(id,d)=>sources.get(id)?.practice?.[d];
export const introPath=id=>sources.get(id)?.path;
const tables={
 '004':[['지호','예원'],['나중',20,20],['처음',30,10]],
 '005':[['지한','민서','수아'],['나중',12,12,12],['처음',24,6,6]],
 '006':[['민서','지호'],['나중',15,12],['처음',19,8]],
 '012':[['㉠','㉡','㉢'],['나중',7,7,7],['두 번째 전',7,10,4],['처음',12,5,4]],
 '015':[['㉠','㉡','㉢'],['나중',32,32,32],['③ 전',16,32,48],['② 전',16,56,24],['① 전',44,28,24]],
 '016':[['주기 전','받기 전'],['셋째 동굴',8,4],['둘째 동굴',12,6],['첫째 동굴',14,7]]
};
function board(c,m,n,total){
 if(/^[MG]\d{2}$/.test(c))return unitBoard(c,n);
 const final=n===total;
 if(c==='008')return ladder([5,2,6,14],[5,4,5,7],2,3,3,2,n);
 if(tables[c])return table(tables[c],n,final,c);
 const base=m?.item.visual||'';
 if(!n||!base)return base;
 const path=d=>`<path d="${d}" fill="#ffa920" fill-opacity=".15" stroke="#d33152" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
 const text=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="17" fill="#075ec2">${t}</text>`;
 let marks='';
 if(c==='6c31b')marks=path('M12 92H172V132H12Z M52 12H92V172H52Z')+(n>1?path('M56 96L88 128M88 96L56 128'):'')+
  (final?'<rect x="55" y="55" width="34" height="34" fill="#fff9d8"/>'+text(72,78,11):'');
 if(c==='a1fa5')marks=path(['','M12 12H76V76Z','M12 12H140L76 76Z','M12 12H140V140Z'][n]);
 if(c==='d1f4f')marks=path(['','M12 12V108M156 12V108','M12 12H156V108H12Z','M60 108L108 60H204V108Z'][n]);
 if(c==='6cff5')marks=[1,6,15,20,15,6,1].map((v,i)=>final||!i||i===6||n===2&&i<3?text(28+i*40,218,v):'').join('');
 if(c==='3f181')marks=path('M249 49L49 249');
 if(c==='80a53'&&n===1)marks=text(160,27,7);
 else if(m.key.visual){
  if(c==='3f181')return final?m.key.visual.replace('</svg>',marks+'</svg>'):base.replace('</svg>',marks+'</svg>');
  if(c==='5a7ab'){
   const points=[[16.5,41],[16.5,15],[68.5,41],[68.5,15]];
   marks=points.slice(0,[0,1,2,4][n]).map(([x,y],i)=>path(`M${16.5+85*i} 67h26L${x+85*i} ${y}Z`)).join('');
  }else{
   let i=0;
   const count=({'113cf':[0,1,3,4],c65a6:[0,1,3,4],'91ff2':[0,3,4,5]})[c]?.[n];
   if(count)return m.key.visual.replace(/<path [^>]*stroke="#ba2351"[^>]*\/>|<text [^>]*fill="#ba2351"[^>]*>.*?<\/text>/g,s=>{if(s.startsWith('<path'))i++;return i<=count?s:''});
   return m.key.visual;
  }
 }
 return base.replace('</svg>',marks+'</svg>');
}
export function introData(route,row,doc){
 const {answer,steps,hint,anchors}=sources.get(row.id);
 const draw=n=>sources.get(row.id).frames?.[n]??board(row.code,doc?.modes.main,n,steps.length);
 if(route==='/api/item')return {row,prompt:row.prompt,draw:row.volume==='middle',review:true,visual:draw(0),hints:[row.idea,hint],concept:row.idea};
 const key={answer,solution:steps.join('\n'),visual:draw(steps.length)};
 if(route==='/api/teacher-key')return key;
 return {...key,fields:true,inkSteps:steps.map((text,i)=>({text,anchors:[anchors[i%anchors.length]],onProblem:true,figure:draw(i+1)}))};
}
