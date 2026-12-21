// Keep the structural constraint of each small family. In particular the
// equal-sum tasks need a witness, not just a plausible total.
export const shortTopics={
  '906fd7aefa3d437d10':'22t9','d653f44d1c4ad92dd9':'22t2',
  '9142184fdb4f852307':'29y3','75a9d9e858617d1084':'35t5',
  '4d0a6fecac35c50a1d':'34t2','74746eb15cf9182338':'34c2',
  '0ba09fb78b745353cb':'11y1'
};
export const sizes={'22t9':150,'22t2':105,'29y3':48,'35t5':16,'34t2':60,'34c2':12,'11y1':42};
const svg=body=>`<svg viewBox="0 0 360 280" role="img" aria-label="한 변에 원이 네 개씩 있는 삼각형">${body}</svg>`;
function diagram(values){
  const points=[[180,26],[227,102],[274,178],[321,254],[227,254],[133,254],[39,254],[86,178],[133,102]];
  return svg('<path d="M180 26L321 254H39Z" fill="none" stroke="#236590" stroke-width="3"/>'+points.map(([x,y],j)=>
    `<circle cx="${x}" cy="${y}" r="21" fill="white" stroke="${j%3?'#236590':'#b44336'}" stroke-width="2"/>`+
    (values?`<text x="${x}" y="${y+7}" font-size="20" text-anchor="middle">${values[j]}</text>`:'')).join(''));
}
const days='월화수목금토일';
const time=(h,n)=>h+'시 '+Math.floor(n/11)+(n%11?' '+n%11+'/11':'')+'분';
export function small(k,i,e,h){
  if(k==='22t2'||k==='22t9'){
    const cube=k==='22t9',step=1+Math.floor(i/(cube?30:21)),a=2+i%(cube?30:21);
    const count=cube?12:9,last=a+(count-1)*step;
    const witness=(cube?[1,2,11,12,8,9,6,3,7,10,5,4]:[1,2,9,7,3,5,4,6,8]).map(x=>a+(x-1)*step);
    const side=witness.slice(0,4).reduce((x,y)=>x+y);
    const sum=(a+last)*count/2;
    const hint=cube?'한 모서리가 몇 개의 면에 들어가는지 세어 보세요.':'꼭짓점의 수는 이웃한 두 변에 모두 들어갑니다.';
    const condition=`${a}부터 ${last}까지 ${step}씩 커지는 수를 한 번씩`;
    if(cube)return {
      prompt:`정육면체의 열두 모서리에 ${condition} 썼다. 여섯 면에서 각 면의 네 모서리에 적힌 수의 합이 모두 같다. 한 면의 합을 구하여라.`+(e?' 한 모서리는 두 면에 들어간다.':h?' 서로 마주 보는 두 면에 속하지 않는 네 모서리의 합도 구하여라.':''),
      answer:h?`${side}, ${sum-2*side}`:String(side),hint,
      solution:`열두 수의 합은 (${a}+${last})×6=${sum}입니다.\n모서리마다 두 번씩 세므로 한 면의 합은 ${sum}×2÷6=${side}입니다.`+
        (h?`\n마주 보는 두 면에는 공통 모서리가 없으므로 나머지 합은 ${sum}−2×${side}=${sum-2*side}입니다.`:'')
    };
    const corners=3*side-sum;
    return {prompt:`삼각형의 아홉 원에 ${condition} 씁니다. 어느 변에서나 네 수의 합이 ${side}일 때 세 꼭짓점에 쓴 수의 합을 구하세요.`+
      (e?' 세 변을 더하면 꼭짓점의 수는 두 번씩 더해집니다.':h?' 꼭짓점을 제외한 여섯 원에 쓴 수의 합도 구하세요.':''),
      hint,answer:h?`${corners}, ${sum-corners}`:String(corners),visual:diagram(),solpic:diagram(witness),
      solution:`아홉 수의 합은 (${a}+${last})×9÷2=${sum}입니다.\n세 변을 더하면 꼭짓점의 수만 두 번 더해집니다. 따라서 세 꼭짓점의 합은 ${side}×3−${sum}=${corners}입니다.`+
        (h?`\n나머지 여섯 수의 합은 ${sum}−${corners}=${sum-corners}입니다.`:'')};
  }
  if(k==='29y3'){
    const hour=4+i%4,angle=35+5*Math.floor(i/4),move=2+i%4;
    const first=30*hour-angle,second=30*hour+angle;
    return {prompt:`${hour}시와 ${hour+1}시 사이에 시침과 분침이 이루는 작은 각이 ${angle}°인 시각을 모두 구하여라.`+
      (e?' 분침은 1분에 시침보다 5.5° 더 움직인다.':h?` 그중 첫 번째 시각에서 ${move}분 뒤 두 바늘이 이루는 작은 각도 구하여라.`:''),
      answer:time(hour,2*first)+', '+time(hour,2*second)+(h?' / '+(angle-5.5*move)+'°':''),
      hint:'분침이 시침을 따라잡기 전과 지나친 뒤를 나누어 봅시다.',
      solution:`정각에는 시침이 ${30*hour}° 앞서 있습니다. 분침은 1분마다 6°−0.5°=5.5°씩 따라갑니다.\n따라잡기 전에는 ${first}°를 좁히면 되므로 ${first}÷5.5분 뒤인 ${time(hour,2*first)}입니다.\n지나친 뒤에는 ${second}÷5.5분 뒤인 ${time(hour,2*second)}입니다.`+
        (h?`\n${angle}−5.5×${move}=${angle-5.5*move}°입니다.`:'')};
  }
  if(k==='35t5'){
    const age=i<8?8+i:5+i%8,ratio=i<8?2:3,years=age*(ratio*2-2);
    return {prompt:`올해 아버지 나이는 누나 나이의 2배이고 누나 나이는 내 나이의 ${ratio}배이다. ${years}년 뒤 내 나이가 아버지 나이의 절반이 된다. 올해 나는 몇 살인지 구하여라.`+
      (e?` 올해 아버지 나이는 내 나이의 ${ratio*2}배이다.`:h?' 그때 누나와 아버지의 나이의 합도 구하여라.':''),
      answer:age+'살'+(h?' / '+(3*age*ratio+2*years)+'살':''),hint:'몇 년이 지나도 아버지와 나의 나이 차는 같습니다.',
      solution:`올해 내 나이를 한 칸으로 그리면 아버지 나이는 ${ratio*2}칸이고 나이 차는 ${2*ratio-1}칸입니다.\n아버지 나이가 두 배가 되는 때의 내 나이는 이 차와 같습니다. 따라서 ${2*ratio-2}칸이 ${years}년이므로 한 칸은 ${years}÷${2*ratio-2}=${age}살입니다.`+
        (h?`\n그때 누나는 ${ratio*age+years}살, 아버지는 ${2*ratio*age+years}살이므로 합은 ${3*ratio*age+2*years}살입니다.`:'')};
  }
  if(k==='11y1'){
    const day=i%7,month=7+Math.floor(i/7),offset=[181,212,243,273,304,334][month-7],extra=h?10+i:0;
    const date=[31,31,30,31,30,31][month-7],years=offset+date;
    return {prompt:`올해와 내년은 모두 365일이다. 올해 ${days[day]}요일이 53번이라면 내년 ${month}월 마지막 날은 무슨 요일인지 구하여라.`+
      (e?' 365일인 해에는 첫날과 마지막 날의 요일이 같다.':h?` 그날부터 ${extra}일 뒤의 요일도 구하여라.`:''),
      answer:days[(day+years)%7]+'요일'+(h?' / '+days[(day+years+extra)%7]+'요일':''),
      hint:'365일을 일주일씩 묶어 보세요.',
      solution:`365=7×52+1이므로 첫날인 ${days[day]}요일만 53번입니다. 올해 마지막 날도 ${days[day]}요일입니다.\n올해 마지막 날에서 내년 ${month}월 마지막 날까지 ${years}일입니다. 7로 나눈 나머지가 ${years%7}이므로 ${days[(day+years)%7]}요일입니다.`+
        (h?`\n${extra}일은 ${Math.floor(extra/7)}주와 ${extra%7}일이므로 ${days[(day+years+extra)%7]}요일입니다.`:'')};
  }
  const game=k==='34t2',x=2+(i%5),y=2+Math.floor(i/5)%4,pos=Math.floor(i/20);
  if(game){
    const piles=[1,1,1],names='㉠㉡㉢',other=(pos+1)%3;
    piles[pos]=x;piles[other]=y;
    return {prompt:`성냥개비가 세 무더기 ㉠, ㉡, ㉢에 각각 ${piles.join(', ')}개 있다. 갑과 을이 번갈아 한 무더기에서 한 개 이상 가져가고 마지막 성냥개비를 가져가면 진다. 갑이 ${names[other]}에서 ${y-1}개를 가져갔다. 을이 이기려면 어디에서 몇 개를 가져가야 하는지 구하여라.`+
      (e?' 각 무더기에 한 개씩 남기는 방법을 생각하여라.':h?' 이어서 갑이 한 개를 가져가면 을은 몇 개를 가져가야 하는지도 구하여라.':''),
      answer:names[pos]+'에서 '+(x-1)+'개'+(h?' / 1개':''),hint:'마지막 한 개를 누가 가져갈지 거꾸로 생각해 보세요.',
      solution:`갑이 가져간 뒤 ${names[pos]}에는 ${x}개, 나머지 두 무더기에는 한 개씩 있습니다.\n${names[pos]}에서 ${x-1}개를 가져가면 세 무더기에 한 개씩 남습니다. 갑, 을, 갑 순서로 한 개씩 가져가야 하므로 갑이 마지막 것을 가져갑니다.`};
  }
  const n=2+i%6,second=i>=6,amount=second?2*(1+i%6)+1:n;
  const middle=second?amount-1:n;
  return {prompt:`세 상자 가, 나, 다에 구슬이 각각 1개, ${middle}개, ${amount}개 있다. 갑부터 번갈아 한 상자에서 한 개 이상 꺼내고 마지막 구슬을 꺼내면 진다. 누가 반드시 이길 수 있는지 쓰고 그 방법을 설명하여라.`+
    (e?' 한 개씩 세 상자에 남으면 다음 차례의 사람이 진다.':h?' 갑이 나 상자를 모두 비웠다면 을이 이기려면 어떻게 해야 하는지도 구하여라.':''),
    answer:(second?'을':'갑')+(h?' / 다에서 '+amount+'개':''),hint:'구슬이 한 개씩 세 상자에 남을 때와 두 상자에 같은 수가 두 개 이상씩 남을 때를 생각해 보세요.',
    solution:(second?'을이 이깁니다. 가에 한 개, 나머지에 2와 3 또는 4와 5처럼 짝수와 그다음 홀수를 남깁니다. 갑이 큰 두 상자 중 하나를 줄여 두 개 이상 남기면 다른 상자를 줄여 다시 짝을 맞춥니다. 한 개를 남기면 다른 큰 상자에도 한 개만 남겨 갑이 마지막 것을 가져가게 합니다. 한 상자를 비우면 다른 큰 상자를 비워 가만 남깁니다. 갑이 가를 비우면 두 상자의 수를 같게 맞춥니다.':'갑이 가의 한 개를 꺼내면 나와 다에 같은 수가 남습니다.')+
    '\n두 상자의 수가 같고 각각 두 개 이상일 때는 상대가 꺼낸 뒤 두 개 이상 남기면 그 수로 맞춥니다. 한 개만 남기면 다른 상자를 비우고, 다 꺼내면 다른 상자에 한 개만 남깁니다.'+
    (h?`\n갑이 처음에 나를 비우면 을은 다의 ${amount}개를 모두 꺼내 갑에게 마지막 한 개만 남깁니다.`:'')};
}
