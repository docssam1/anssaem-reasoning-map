import {ladder} from './intro_draw.js';
const item=(prompt,answer,solution,visual='',solpic='')=>({prompt,answer:String(answer),solution,visual,solpic});
const names=['지우','하나','수호','은우','유리','지아','현수','민주','서희','서우','나리','건우'];
export function reverse(code,i,d){
 const a=2+i+6*d,b=2+(i*3%5)+d,c=1+(i%3)+d,t=2+d+i, k=2+d;
 const x=names[i%12],y=names[(i+3)%12],z=names[(i+5)%12];
 switch(+code){
 case 1:case 2:{
  const plus=code==='001',noun=plus?'스티커':'풍선',end=a+b+4,more=d===2?c:0;
  const initial=end+more+(d?(plus?-b:b):0)+a;
  return item(`${x}가 ${noun} ${a}개를 친구에게 주었습니다.${d?` 그 뒤 ${b}개를 ${plus?'받았습니다.':'더 주었습니다.'}`:''}${more?` 마지막에 ${more}개를 더 주었습니다.`:''} 지금 ${noun}${plus?'가':'이'} ${end}개라면 처음에는 몇 개였습니까?`,initial+'개',
    `준 것은 더하고 받은 것은 뺍니다. ${end}${more?'＋'+more:''}${d?(plus?'−':'＋')+b:''}＋${a}＝${initial} (개)`);
 }
 case 3:{
  const moves=[a+5,-b,-c,4,3,-2].slice(0,2+2*d),start=8+a,end=moves.reduce((v,p)=>v+p,start);
  return item(`버스에 승객 몇 명이 타고 있었습니다. 정류장에서 차례로 ${moves.map(v=>Math.abs(v)+'명이 '+(v<0?'내리고':'타고')).join(' ')} 나니 ${end}명이 되었습니다. 처음 승객은 몇 명입니까?`,start+'명',`마지막 변화부터 되돌리면 ${end}${moves.reverse().map(v=>(v<0?'＋':'−')+Math.abs(v)).join('')}＝${start} (명)입니다.`);
 }
 case 4:case 5:case 6:{
  const multi=+code===5,half=+code===6,p=3+t,q=p+1,g=half?3*p:2*p,h=multi?2*q:0,f=d===2?g+5:g;
  return item(`${x}가 ${y}에게 ${y}가 가진 구슬의 ${half?'반만큼':'개수만큼'} 구슬을 주었습니다.${multi?` 또 ${z}에게도 ${z}가 가진 구슬의 개수만큼 주었습니다.`:''} 이제 ${x}는 ${f}개, ${y}는 ${g}개${multi?', '+z+'는 '+h+'개':''}를 가지고 있습니다. 처음에 ${!d?y:multi&&d===1?x:x+'와 '+y}가 가진 구슬은 ${!d||multi&&d===1?'':'각각 '}몇 개입니까?`,!d?p*(half?2:1)+'개':multi&&d===1?f+p+q+'개':`${x} ${f+p+(multi?q:0)}개, ${y} ${half?2*p:p}개`,
   `${y}가 받은 수는 ${g}÷${half?3:2}＝${p}개이고 처음에는 ${g-p}개입니다. ${multi?z+'가 받은 수는 '+h+'÷2＝'+q+'개입니다. ':''}${x}는 처음에 ${f}＋${p}${multi?'＋'+q:''}＝${f+p+(multi?q:0)}개를 가지고 있었습니다.`);
 }
 case 7:{
  const start=3+t,end=(start+a)*k-(d?b:0),last=d===2?end*2:end;
  return item(`어떤 수에 ${a}만큼 더하고 그 합을 ${k}배 하였습니다.${d?' 이 수에서 '+b+'만큼 뺐습니다.':''}${d===2?' 다시 2배 하였습니다.':''} 마지막에 얻은 수가 ${last}일 때, 처음 수를 구하세요.`,start,`거꾸로 계산하면 ${d===2?'('+last+'÷2＋'+b+')':d?'('+end+'＋'+b+')':end}÷${k}−${a}＝${start}입니다.`);
 }
 case 8:{
  const top=[a+4,2+i,a+5,a+b+2],factor=d===2?3:2;
  const bottom=[top[3]-a+c-b,top[0]-b,(top[2]-a)*factor,(top[1]+c)*factor];
  return item('거꾸로 생각하여 사다리타기의 빈칸에 알맞은 수를 왼쪽부터 쓰세요.',top.join(', '),
   `아래에서 위로 가로선을 따라갑니다. 왼쪽 칸부터 ${bottom[1]}＋${b}, ${bottom[3]}÷${factor}−${c}, ${bottom[2]}÷${factor}＋${a}, ${bottom[0]}＋${b}−${c}＋${a}입니다.`,ladder(bottom,top,a,b,c,factor),ladder(bottom,top,a,b,c,factor,4));
 }
 case 9:case 11:case 13:{
  const half=+code===13,twice=+code===11,left=a+7,n=twice?left*k:left+b;
  if(half)return item(`${x}가 가진 쿠키의 반을 ${y}에게 주었습니다. 이제 ${y}는 ${n}개를 가지고 있고 ${x}보다 ${b}개 더 많습니다. 처음에 ${x}가 가진 쿠키는 몇 개입니까?`,2*left+'개',`남은 쿠키가 처음의 반이므로 (${n}−${b})×2＝${2*left} (개)입니다.`);
  if(twice)return item(`${x}가 ${y}에게 사과 ${b}개를 주었습니다. 이제 ${y}는 ${left}개가 있고 ${x}는 그 ${k}배가 있습니다. 처음에 ${x}가 가진 사과는 몇 개입니까?`,n+b+'개',`준 사과를 되찾으면 ${left}×${k}＋${b}＝${n+b} (개)입니다.`);
  return item(`${x}가 사과 ${left+c}개 중 ${c}개를 ${y}에게 주었습니다. 그러자 ${y}의 사과가 ${x}보다 ${b}개 많아졌습니다. 처음에 ${y}가 가진 사과는 몇 개입니까?`,n-c+'개',`남은 ${left}개보다 ${b}개 더 많습니다. 받은 것을 빼면 ${left}＋${b}−${c}＝${n-c} (개)입니다.`);
 }
 case 10:{
  const days=d+1,inc=100*b,cost=c*100,end=inc*days+100*a;
  return item(`${x}는 매일 오후 ${inc+cost}원을 받아 간식에 ${cost}원을 씁니다. ${'화수목'[d]}요일 오전에 ${end}원이 있었다면 같은 주 월요일 오전에는 얼마가 있었습니까?`,a*100+'원',`하루에 ${inc}원씩 늘어납니다. ${end}−${inc}×${days}＝${100*a} (원)입니다.`);
 }
 case 12:case 15:{
  const twice=+code===15,end=twice?2**(2+d)*(t+2):a+b+6;
  const moves=[[0,1],[1,2],[2,0],[0,1]].slice(0,(twice?2:1)+d),v=[end,end,end],letters='㉠㉡㉢';
  const desc=moves.map(([s,r],j)=>`${letters[s]}에서 ${letters[r]} 상자로 ${twice?letters[r]+' 상자에 있던 사과의 개수만큼':'사과 '+[a,b,c][j]+'개'}`);
  const trace=moves.map((_,j)=>moves.length-j-1).map(j=>{
   const [s,r]=moves[j],p=twice?v[r]/2:[a,b,c][j];v[r]-=p;v[s]+=p;
   return v.join(', ');
  });
  return item(`세 상자 ㉠, ㉡, ㉢에 사과가 들어 있습니다. 다음 순서로 사과를 옮겼더니 모두 ${end}개씩 되었습니다. 처음에 각 상자에 있던 사과의 개수를 구하세요.\n${desc.join(' → ')}`,v.map((x,j)=>letters[j]+' '+x+'개').join(', '),`${twice?'받은 상자에 있는 사과의 반을':'옮긴 사과를'} 마지막부터 돌려놓습니다. ㉠, ㉡, ㉢의 순서로 (${trace.join(') → (')})입니다.`);
 }
 case 14:return item(`학급 문고에서 오늘 빌려준 책이 반납받은 책보다 ${b}권 많습니다. 지금 ${a+12}권이 남았다면 처음에는 몇 권이 있었습니까?`,(a+12+b)+'권',`줄어든 책을 더하면 ${a+12}＋${b}＝${a+12+b} (권)입니다.`);
 case 16:{
  const fee=2**(2+d)*(i+2),before=[0];
  for(let j=0;j<2+d;j++)before.push((before.at(-1)+fee)/2);
  return item(`문을 지날 때마다 가진 금화가 두 배가 되고 바로 ${fee}개를 냅니다. 문 ${d+2}개를 지났더니 금화가 하나도 남지 않았습니다. 처음에는 금화가 몇 개였습니까?`,before.at(-1)+'개',`매번 ${fee}개를 더한 뒤 반으로 나눕니다. ${before.join(' → ')} (개)`);
 }
 }
}
