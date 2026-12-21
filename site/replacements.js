// Each family preserves the unknown and the relation in the source. The tier
// changes what has to be inferred, not just the range of the operands.
import {division, polygons} from './replacement_figures.js?v=cont1';
const families=new Map([
  ['5d27f45b4d3b681e4b',coins], ['361ea8ed0de58586d1',mirrors],
  ['618b3de23c16d22f37',milk], ['455f9e3c1c467ebf23',dice],
  ['c755c7a99f82ac04b9',animals], ['415841070d40182575',pens],
  ['6f0f6ce0b733df1ef3',quiz], ['0a390c36f298087020',points],
  ['663a424bdcd58148d2',potatoes], ['62b792a0af4f373271',seats],
  ['550b82860869014c6a',stairs], ['7518ce84cdcaa6954d',toss],
  ['d917b690e510292164',spinach], ['05966277881fa25fda',magazine],
  ['8b447c7f3faa3dea25',division], ['9828cabd6532726e9b',polygons]
]);
const cache=new Map();
export function replacements(source,tier){
  const make=families.get(source);
  if(!make)return;
  const prefix=source+({easy:'d',same:'e',hard:'f'})[tier];
  if(!cache.has(prefix)){
    const pool=[],seen=new Set();
    const count=make===polygons?14:make===division?120:480;
    for(let i=0;i<count;i++){
      const item=make({i,e:tier==='easy',h:tier==='hard',name:['지우','민재','유나','수아','준서'][i%5]});
      if(!item)continue;
      const key=item.prompt.replace(/^(지우|민재|유나|수아|준서)는 /,'')+(item.visual||'');
      if(seen.has(key))continue;
      seen.add(key);
      pool.push({source,tier,ref:prefix+i.toString(16).padStart(5,'0'),version:'renew1',
        kind:'반복 생성',canSwap:true,visual:'',solpic:'',...item});
    }
    cache.set(prefix,pool);
  }
  return cache.get(prefix);
}

function steps(prompt,answer,difference,assume,compare,divide){
  return {prompt,answer,solution:`① 차이　${difference}
② 우기기　${assume}
③ 실제와의 차이　${compare}
④ ③ ÷ ①　${divide}`};
}

function coins({i,e,h,name}){
  const month=[3,4,6,7,9,10][i%6],days=[4,6,9].includes(month)?30:31;
  const bonus=h?2+i%5:0,n=e?12+i%9+Math.floor(i/120)*9:days+bonus,x=3+i%(e?8:23),a=e?100:[50,100][i%2],d=500-a;
  return steps(`${name}는 ${e?n+'일 동안':month+'월 한 달 동안'} 매일 ${a}원짜리와 500원짜리 동전 중 한 개를 골라 저금했습니다.${h?' 그중 '+bonus+'일은 이 두 종류 중 한 개씩 더 넣었습니다.':''} 모두 ${n*a+x*d}원을 모았다면 500원짜리 동전은 몇 개입니까?`,
    x+'개',`500−${a}=${d}원`,
    `${e?'':month+'월은 '+days+'일입니다. '}${h?days+'+'+bonus+'='+n+'개를 넣었습니다. ':''}모두 ${a}원짜리라면 ${a}×${n}=${a*n}원입니다.`,
    `${n*a+x*d}−${a*n}=${x*d}원`,`500원짜리는 ${x*d}÷${d}=${x}개입니다.`);
}

function mirrors({i,e,h}){
  const n=(e?20:70)+i%19,a=e?500:1000,b=(e?2:5+i%4)*a,x=1+Math.floor(i/4)%(e?5:7),fee=h?100*(3+i%11):0;
  const d=a+b,total=n*a-x*d;
  return steps(`거울 ${n}개를 옮겼습니다. 거울 한 개를 무사히 옮기면 ${a}원을 받지만 깨뜨리면 운반비를 받지 못하고 ${b}원을 물어야 합니다.${e?' 한 개를 깨뜨릴 때마다 받을 돈이 '+d+'원씩 줄어듭니다.':''}${h?' 포장비 '+fee+'원을 따로 받아 합한 금액이':' 실제로 받은 돈이'} ${total+fee}원이라면 깨뜨린 거울은 몇 개입니까?`,
    x+'개',`깨뜨리면 받을 돈도 잃으므로 ${a}+${b}=${d}원 차이입니다.`,
    `모두 무사히 옮겼다면 ${a}×${n}=${a*n}원입니다.`,
    `${h?'포장비를 빼면 '+(total+fee)+'−'+fee+'='+total+'원입니다. ':''}${n*a}−${total}=${d*x}원`,`깨뜨린 거울은 ${x*d}÷${d}=${x}개입니다.`);
}

function milk({i,e,h}){
  const n=e?1:2+i%3,a=e?300+50*Math.floor(i/120):310+10*(i%11),b=a+(e?100:30+10*(i%4)),x=2+i%27,d=(b-a)*n;
  const total=a*30*n+x*d,off=h?100*(i%6+1):0;
  return steps(`4월 한 달 동안 매일 우유를 ${n}팩씩 샀습니다. 한 팩에 ${a}원이던 우유값이 ${b}원으로 올랐습니다. ${h?'한 달치 우유값에서 '+off+'원을 할인받아 ':''}모두 ${total-off}원을 냈다면 4월 며칠부터 우유값이 올랐습니까?`,
    (31-x)+'일',`하루에 더 내는 돈은 (${b}−${a})×${n}=${d}원입니다.`,
    `처음 값으로만 샀다면 ${a}×${n}×30=${a*n*30}원입니다.`,
    `${h?'할인 전에는 '+(total-off)+'+'+off+'='+total+'원입니다. ':''}${total}−${a*n*30}=${x*d}원`,
    `오른 값으로 산 날은 ${x*d}÷${d}=${x}일입니다. 마지막 날도 세므로 30−${x}+1=${31-x}, 4월 ${31-x}일부터입니다.`);
}

function dice({i,e,h}){
  const a=e?1+Math.floor(i/120):2+i%3,b=a+1+i%4,d=a+b,k=2+i%7,n=d*k,x=k*a,tie=h?2+i%5:0;
  return steps(`형과 동생이 주사위 놀이를 ${n+tie}번 했습니다. 동생이 이기면 형에게서 연필 ${b}자루를 받고, 지면 형에게 ${a}자루를 줍니다. ${h?'비긴 '+tie+'번은 연필을 주고받지 않았습니다.':'비긴 적은 없습니다.'} 놀이가 끝난 뒤 동생의 연필 수가 처음과 같았습니다. ${e?'모두 졌다면 연필을 '+n*a+'자루 잃었을 것입니다. ':''}동생은 몇 번 이겼습니까?`,
    x+'번',`진 판을 이긴 판으로 바꾸면 ${a}+${b}=${d}자루가 늘어납니다.`,
    `${h?'승부가 난 판은 '+(n+tie)+'−'+tie+'='+n+'판입니다. ':''}모두 졌다면 ${n}×${a}=${n*a}자루를 잃습니다.`,
    `실제로는 처음과 같으므로 모두 졌을 때보다 ${n*a}자루가 더 있습니다.`,`동생은 ${n*a}÷${d}=${x}번 이겼습니다.`);
}

function animals({i,e,h}){
  const n=(e?7+Math.floor(i/120)*8:25)+i%(e?8:21),x=2+i%(e?5:19),out=h?1+i%4:0;
  return steps(`농장에 돼지와 닭이 모두 ${n}마리 있습니다. ${h?'닭 '+out+'마리가 밖으로 나간 뒤 남은 동물의 ':''}다리를 세어 보니 모두 ${2*(n-out)+2*x}개였습니다. ${e?'모두 닭이라면 다리는 '+2*n+'개입니다. ':''}돼지는 몇 마리입니까?`,
    x+'마리','돼지는 닭보다 다리가 4−2=2개 더 많습니다.',
    `모두 닭이라면 다리는 ${n}×2=${n*2}개입니다.`,
    `${h?'나간 닭의 다리도 더하면 '+(2*(n-out)+2*x)+'+'+out+'×2='+(2*n+2*x)+'개입니다. ':''}${2*n+2*x}−${n*2}=${2*x}개`,
    `돼지는 ${2*x}÷2=${x}마리입니다.`);
}

function pens({i,e,h}){
  const a=e?100+50*Math.floor(i/120):250+10*(i%5),d=e?100:150+50*(i%3),b=a+d,x=2+i%(e?6:13),y=3+i%(e?7:14),n=x+y;
  const total=a*n+d*y,change=h?100*(i%8+1):0;
  return steps(`색연필은 한 자루에 ${a}원, 펜은 한 자루에 ${b}원입니다. 두 종류를 합하여 ${n}자루 사고 ${total+change}원을 냈습니다. ${h?'거스름돈으로 '+change+'원을 받았습니다. ':''}${e?'펜은 몇 자루 샀습니까?':'색연필과 펜을 각각 몇 자루씩 샀습니까?'}`,
    e?y+'자루':`색연필 ${x}자루, 펜 ${y}자루`,`${b}−${a}=${d}원`,
    `모두 색연필이라면 ${a}×${n}=${a*n}원입니다.`,
    `${h?'물건값은 '+(total+change)+'−'+change+'='+total+'원입니다. ':''}${total}−${a*n}=${d*y}원`,
    `펜은 ${y*d}÷${d}=${y}자루입니다.${e?'':' 색연필은 '+n+'−'+y+'='+x+'자루입니다.'}`);
}

function quiz({i,e,h,name}){
  const a=e?10+10*Math.floor(i/120):20+10*(i%4)+10*Math.floor(i/120),b=a+10*(1+i%3),d=a+b,k=1+i%5,n=d*k/10,x=a*k/10,skip=h?1+i%6:0;
  return steps(`${name}는 ${n+skip}문제가 나온 퀴즈 대회에 참가했습니다. 0점에서 시작하여 맞히면 ${b}점을 얻고 틀리면 ${a}점을 잃습니다. ${h?'풀지 않은 '+skip+'문제는 점수가 그대로입니다.':'모든 문제를 풀었습니다.'} ${e?'모두 틀리면 '+a*n+'점을 잃습니다. ':''}마지막 점수가 0점이라면 몇 문제를 맞혔습니까?`,
    x+'문제',`틀린 문제를 맞힌 것으로 바꾸면 ${a}+${b}=${d}점이 늘어납니다.`,
    `${h?'푼 문제는 '+(n+skip)+'−'+skip+'='+n+'문제입니다. ':''}모두 틀리면 ${n}×${a}=${n*a}점을 잃습니다.`,
    `0점이 되려면 ${a*n}점이 더 필요합니다.`,`맞힌 문제는 ${a*n}÷${d}=${x}문제입니다.`);
}

function points({i,e,h,name}){
  const a=(e?2:3)+Math.floor(i/120),b=a+2,d=b-a,x=3+i%8,y=x+1+i%6,c=1+i%3,w=c+1+i%4,n=x+y,score=a*x+b*y,max=score+a*c+b*w;
  return steps(`수학 대회에 ${a}점짜리와 ${b}점짜리 문제가 나왔습니다. ${e?'':'전체 '+(n+c+w)+'문제를 모두 맞히면 '+max+'점입니다. '}${name}는 ${e?n+'문제를 맞혀':(c+w)+'문제를 틀려'} ${score}점을 받았습니다. 맞힌 문제의 배점을 서로 바꾸면 몇 점입니까?${h?' 틀린 문제 중 '+b+'점짜리는 몇 문제입니까?':''}`,
    (b*x+a*y)+'점'+(h?', '+w+'문제':''),`${b}−${a}=${d}점`,
    `${e?'':'맞힌 문제는 '+(n+c+w)+'−'+(c+w)+'='+n+'문제입니다. '}모두 ${a}점짜리라면 ${a}×${n}=${a*n}점입니다.`,
    `${score}−${n*a}=${y*d}점`,
    `${b}점짜리는 ${y*d}÷${d}=${y}문제, ${a}점짜리는 ${n}−${y}=${x}문제입니다. 바꾸면 ${b}×${x}+${a}×${y}=${b*x+a*y}점입니다.${h?' 틀린 문제도 모두 '+a+'점으로 보면 ('+max+'−'+score+'−'+a+'×'+(c+w)+')÷'+d+'='+w+'문제가 '+b+'점짜리입니다.':''}`);
}

function potatoes({i,e,h}){
  const p=3+i%5,x=2+i%4,n=p*x,a=5+i%6+Math.floor(i/120)*6,d=p*(2+i%3),b=a+d,total=b*n-x*d,g=h?3+i%7:0;
  return steps(`비가 오는 날에는 하루에 감자를 ${a}상자씩, 맑은 날에는 ${b}상자씩 캤습니다. ${e?n+'일 동안 ':'하루 평균 '+total/n+'상자씩 '}${h?'캐서 '+g+'상자를 이웃에 나누어 주고 '+(total-g)+'상자가 남았습니다.':'모두 '+total+'상자를 캤습니다.'} 비가 온 날은 며칠입니까?`,
    x+'일',`하루에 ${b}−${a}=${d}상자 차이가 납니다.`,
    `${h?'모두 '+(total-g)+'+'+g+'='+total+'상자를 캤습니다. ':''}${e?'':'감자를 캔 날은 '+total+'÷'+total/n+'='+n+'일입니다. '}날마다 맑았다면 ${b}×${n}=${b*n}상자입니다.`,
    `${b*n}−${total}=${d*x}상자`,`비가 온 날은 ${x*d}÷${d}=${x}일입니다.`);
}

function seats({i,e,h}){
  const a=2,b=e?4:5+i%2,d=b-a,n=(e?14:51)+i%23,x=4+i%(e?9:32),k=h?2+i%3:1,s=1+i%(b-1),empty=k*(b-s),total=a*n+d*x;
  const result=steps(`강당에 ${b}인용 의자와 ${a}인용 의자가 모두 ${n}개 있습니다. ${total-empty}명이 앉았더니 ${e?'빈자리가 모두 '+empty+'개였습니다.':b+'인용 의자 '+k+'개에만 '+(h?'각각 ':'')+s+'명'+(h?'씩':'이')+' 앉고 나머지 의자는 모두 찼습니다.'} ${b}인용 의자와 ${a}인용 의자는 각각 몇 개입니까?`,
    `${b}인용 ${x}개, ${a}인용 ${n-x}개`,`${b}−${a}=${d}자리`,
    `모두 ${a}인용이라면 ${a}×${n}=${a*n}자리입니다.`,
    `${e?'':'빈자리는 ('+b+'−'+s+')×'+k+'='+empty+'개입니다. '}전체는 ${total-empty}+${empty}=${total}자리이므로 ${total}−${n*a}=${d*x}자리 차이입니다.`,
    `${b}인용은 ${x*d}÷${d}=${x}개, ${a}인용은 ${n}−${x}=${n-x}개입니다.`);
  const counts=[0,1,x-1,x];
  result.comparison={
    caption:`앉은 사람 수에 빈자리 ${empty}개를 더하면 모두 ${total}자리입니다.`,
    headers:[a+'인용 의자',b+'인용 의자','전체 자리'],
    rows:counts.map(y=>[(n-y)+'개',y+'개',(a*n+d*y)+'석']),
    lines:[`모두 ${a}인용이면 ${a*n}자리입니다.`,`한 개를 바꾸면 ${d}자리가 늘어납니다.`,
      `${b}인용이 ${x-1}개이면 ${total-d}자리로 ${d}자리가 부족합니다.`,
      `한 개 더 바꾸면 ${total}자리가 됩니다. ${result.answer}입니다.`]
  };
  return result;
}

function stairs({i,e,h}){
  const n=(e?9:16)+i%8,a=e?1:2+i%2,b=a+2+i%3,d=a+b,x=5+i%(e?4:11),start=a*n+5+i%9,tie=h?1+i%5:0,base=start-n*a,end=base+x*d;
  return steps(`지우와 민재가 ${start}번째 계단에서 가위바위보를 ${n+tie}번 했습니다. 이기면 ${b}계단 올라가고 지면 ${a}계단 내려갑니다. ${h?'비긴 '+tie+'번은 움직이지 않았습니다.':'비긴 적은 없습니다.'} 지우가 ${end}번째 계단에 있다면 민재는 몇 번째 계단에 있습니까?${e?' 지우가 이긴 횟수만큼 민재가 졌습니다.':''}`,
    (base+(n-x)*d)+'번째 계단',`이긴 때와 진 때는 ${b}+${a}=${d}계단 차이입니다.`,
    `${h?'승부가 난 횟수는 '+(n+tie)+'−'+tie+'='+n+'번입니다. ':''}지우가 모두 졌다면 ${start}−${a}×${n}=${base}번째입니다.`,
    `${end}−${base}=${d*x}계단`,`지우가 ${d*x}÷${d}=${x}번 이겨 민재는 ${n}−${x}=${n-x}번 이겼습니다. 민재는 ${start}+${b}×${n-x}−${a}×${x}=${base+(n-x)*d}번째입니다.`);
}

function toss({i,e,h}){
  const n=(e?8+Math.floor(i/120)*7:15)+i%7,a=e?1:1+i%2,b=a+2+i%3,d=a+b,x=n-2-i%(e?2:5),goal=d*x-a*n-(h?1+i%(d-1):0);
  return steps(`동전을 던져 앞면이 나오면 앞으로 ${b}걸음, 뒷면이 나오면 뒤로 ${a}걸음 갑니다. ${n}번 던진 뒤 출발점보다 앞으로 ${goal}걸음 이상 가려면 앞면이 최소 몇 번 나와야 합니까?${e?' 모두 뒷면이면 출발점에서 '+a*n+'걸음 뒤에 있습니다.':''}`,
    x+'번',`뒷면을 앞면으로 바꾸면 ${b}+${a}=${d}걸음 더 갑니다.`,
    `모두 뒷면이라면 ${a}×${n}=${a*n}걸음 뒤에 있습니다.`,
    `목표까지 ${goal}+${a*n}=${goal+a*n}걸음이 필요합니다.`,
    `${goal+a*n}÷${d}=${h?(x-1)+' 나머지 '+(goal+a*n-d*(x-1))+'이므로 한 번 더 필요합니다.':x+'.'} 앞면은 최소 ${x}번입니다. 한 번 적으면 ${d*(x-1)-a*n}걸음으로 목표에 못 미칩니다.`);
}

function spinach({i,e,h}){
  const a=e?200:300+50*(i%6),b=a+200+50*(i%3),n=(e?20:41)+i%14,x=1+Math.floor(i/3)%(e?5:9),cost=h?100*(2+i%8):0,full=(b-a)*n,profit=full-b*x-cost;
  return steps(`시금치를 한 단에 ${a}원씩 ${n}단 샀습니다. 상한 시금치는 버리고 나머지는 한 단에 ${b}원씩 팔았습니다. ${e?'모두 팔면 '+full+'원의 이익이 납니다. ':''}${h?'운반비 '+cost+'원까지 빼고 남은 이익이':'실제 이익이'} ${profit}원이라면 버린 시금치는 몇 단입니까?`,
    x+'단',`버린 시금치도 살 때 돈을 냈으므로 한 단을 버리면 판매가 ${b}원만큼 덜 받습니다.`,
    `모두 팔았다면 (${b}−${a})×${n}${h?'−'+cost:''}=${full-cost}원의 이익이 납니다.`,
    `${full-cost}−${profit}=${x*b}원`,`버린 시금치는 ${b*x}÷${b}=${x}단입니다.`);
}

function magazine({i,e,h,name}){
  const a=(e?10:35)+i%9,b=a+2+i%5,x=1+i%11,total=100*(12*a+x*(b-a)),off=h?500+100*(i%4):0;
  return steps(`${name}는 1월부터 12월까지 매달 잡지를 한 권씩 샀습니다. 한 권에 ${100*a}원이던 잡지값이 ${100*b}원으로 올랐습니다. ${h?'연말에 '+off+'원을 돌려받아 실제로 ':''}모두 ${total-off}원을 냈다면 몇 월부터 값이 올랐습니까?${e?' 처음 값으로 열두 권을 사면 '+a*1200+'원입니다.':''}`,
    (13-x)+'월',`${100*b}−${100*a}=${100*(b-a)}원`,
    `처음 값으로만 샀다면 ${100*a}×12=${1200*a}원입니다.`,
    `${h?'돌려받기 전에는 '+(total-off)+'+'+off+'='+total+'원입니다. ':''}${total}−${1200*a}=${100*x*(b-a)}원`,
    `오른 값으로 산 기간은 ${100*x*(b-a)}÷${100*(b-a)}=${x}개월입니다. 12월까지 거꾸로 세면 12−${x}+1=${13-x}, ${13-x}월부터입니다.`);
}
