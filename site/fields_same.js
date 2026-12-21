import {relationPractice} from './fields_relations.js?v=cont1';
import {chancePractice} from './fields_chances.js?v=cont1';
import {mathPractice} from './fields_math.js';
import {logicPractice} from './fields_logic.js';
import {movePractice,turnPractice} from './fields_moves.js?v=more68';
import {gridPractice} from './fields_grids.js?v=cont1';
import {groupPractice} from './fields_groups.js?v=cont1';
import {entries} from './fields_full_data.js';
import {frame,label,dot,line,rect,shape} from './fields_figures.js';
const range=n=>Array.from({length:n},(_,i)=>i);
const join=(n,f)=>range(n).map(f).join('');
const blue='#1853a3',red='#ba2340',teal='#007d69',gold='#ffce61',signs='㉠㉡㉢㉣㉤㉥';
const objects=['원','세모','네모','별','오각형'],palette=['#f18166','#73bde2','#a181d7','#f6c33d','#43cd95'];
const token=(x,y,i,r=14)=>shape(x,y,[0,3,4,10,5][i%5],palette[i%5],r);
function specificGuide(c,unit,prompt){
  if(unit==='u7')return prompt.includes('낱말')?'한 쌍씩 소리 내어 읽어 보세요.':'같은 점과 다른 점을 찾아보세요.';
  if(unit==='m5')return '두 조건을 하나씩 따로 살펴보세요.';
  if(unit==='m7')return '첫 조건부터 그림에 표시해 보세요.';
  if(unit==='l1')return '숫자를 이루는 막대를 하나씩 세어 보세요.';
  if(unit==='l4')return '먼저 주어진 예에서 규칙을 확인해 보세요.';
  if(unit==='l3')return '이미 알고 있는 수부터 표시해 보세요.';
  if(unit==='l2')return '두 개씩 짝을 지어 생각해 보세요.';
  if(unit==='m6')return '두 사람이 한 번씩 한 뒤를 생각해 보세요.';
  if(unit==='m3')return '시작점과 끝점을 짚어 보세요.';
  if(unit==='l6')return '가능한 경우부터 하나씩 표시해 보세요.';
  return '한 자리를 먼저 정해 보세요.';
}
export function samePractice(c,n,d){
  const {unit}=entries[c];
  const index=Object.keys(entries).indexOf(c);
  const guide={u4:'먼저 빈칸이 적은 줄을 살펴보세요.',u5:'바로 옆 그림과 하나씩 비교해 보세요.',u6:'모양, 색, 자리를 따로 살펴보세요.',m2:'끝점부터 손가락으로 따라가 보세요.'};
  const ask=(prompt,answer,solution,visual='',solpic='')=>({
    prompt:prompt+(d===0?' '+(guide[unit]||specificGuide(c,unit,prompt)):d===2?' 그렇게 생각한 까닭도 쓰세요.':''),answer:String(answer),solution,visual,solpic,kind:'유사문제',family:c
  });
  if(['u7','m2','m3'].includes(unit))return relationPractice(c,n,d,unit,ask);
  if(['l6','l7'].includes(unit))return chancePractice(c,n,d,unit,ask);
  if(['l1','l2','l3','l4'].includes(unit)){
    const v=mathPractice(c,n,d,ask)||logicPractice(c,n,d,ask);
    if(v)return v;
  }
  const x=n+1+d*10;
  const easy=!d,hard=d===2;
  if(unit==='m7'||unit==='l1'){
    const m=movePractice(c,n,d,ask)||turnPractice(c,n,d,ask);
    if(m!==undefined)return m;
  }
  if(unit==='u4'||unit==='l3'){
    const g=gridPractice(c,n,d,ask);
    if(g)return g;
  }
  if(unit==='m5'||unit==='m6')return groupPractice(c,n,d,ask);
  if(unit==='u5'||unit==='u6'){
    if(['u59a','u62b','u102a','u67a','u75a','u59b'].includes(c)){
      const a=n%5,b=(a+1+Math.floor(n/5))%5;
      const patterns=[[a,b],[a,a,b],[a,b,b]];
      const order=[1,2,0].map(i=>(i+n)%3);
      const indexOf=i=>order.indexOf(i);
      const card=(x,y,v)=>rect(x-20,y-19,40,38,'white','#b2c9de',4,1)+token(x,y,v,14);
      const strip=(x,y,len,pat,dx=45)=>join(len,j=>card(x+dx*j,y,pat[j%pat.length]));
      const describe=pat=>pat.map(t=>objects[t]).join(' → ');
      if(c==='u59a'){
        const pic=sol=>frame('패턴과 마디 잇기',213,join(3,i=>strip(27,36+i*69,6,patterns[i])+strip(415,36+i*69,patterns[order[i]].length,patterns[order[i]])+dot(291,36+i*69,3,blue,'none')+dot(380,36+i*69,3,blue,'none')),sol?join(3,i=>line(`M291 ${36+i*69}L380 ${36+indexOf(i)*69}`,red,2)):'');
        return ask('왼쪽에서 반복되는 가장 짧은 마디를 찾아 오른쪽과 선으로 이으세요.',patterns.map((_,i)=>(i+1)+'번째 → '+(indexOf(i)+1)+'번째').join(', '),'처음으로 돌아가 같은 순서가 이어지는지 확인합니다. 위부터 '+patterns.map(describe).join(', ')+'입니다.',pic(false),pic(true));
      }
      const part=patterns[1+n%2],total=10+x,pick=i=>part[i%3];
      if(c==='u75a'){
        const pic=sol=>frame('두 친구의 카드',161,join(2,i=>label(41,45+i*74,i?'지한':'지호',blue,16)+strip(97,40+i*74,8,patterns[i])+label(457,45+i*74,'…')+(sol?card(505,40+i*74,patterns[i][(total-1)%(i+2)]):rect(485,21+i*74,40,38))));
        return ask('두 친구가 규칙에 따라 카드를 냅니다. '+total+'번째에 지호와 지한이가 내는 모양을 각각 쓰세요.',objects[patterns[0][(total-1)%2]]+', '+objects[patterns[1][(total-1)%3]],'지호는 두 장, 지한이는 세 장씩 반복합니다. 각각의 마디에서 몇 번째인지 찾습니다.',pic(false),pic(true));
      }
      if(c==='u67a'){
        const count=range(total).filter(i=>pick(i)===a).length;
        return ask('같은 규칙으로 카드 '+total+'장을 놓을 때 '+objects[a]+' 카드와 '+objects[b]+' 카드는 각각 몇 장 필요합니까?',count+'장, '+(total-count)+'장','세 장씩 '+Math.floor(total/3)+'묶음을 놓은 뒤 남은 '+(total%3)+'장을 앞에서부터 셉니다.',frame('카드 수 세기',78,strip(50,38,9,part)+label(482,44,'…')));
      }
      if(c==='u59b'){
        const choices=range(3).map(i=>(a+i)%5),pos=5+n%3;
        return ask('규칙에 맞게 빈 곳에 들어갈 카드의 기호를 쓰세요.',signs[choices.indexOf(pick(pos))],'세 장씩 반복되므로 세 칸 앞에 있는 '+objects[pick(pos)]+' 카드입니다.',frame('빠진 카드',161,join(9,i=>i===pos?rect(30+i*49,12,40,38):card(50+i*49,31,pick(i)))+join(3,i=>card(170+i*100,98,choices[i])+label(170+i*100,146,signs[i],blue,17))));
      }
      const pic=sol=>frame('반복되는 마디',91,strip(48,41,9,part,54),sol?join(3,i=>rect(22+i*162,13,158,56,'none',red,11,2.5)):'');
      return ask(c==='u62b'?'반복되는 가장 짧은 마디를 한 번만 그리세요.':'같은 마디끼리 둥근 네모로 묶으세요.',describe(part),'세 장씩 끊으면 같은 모양이 같은 순서로 반복됩니다.',pic(false),pic(true));
    }
    if(c==='u73a'||c==='u74b'){
      const hole=c==='u73a',target=10+x,len=3+d,values=range(len).map(i=>(i+n)%len),color=['빨간색','하늘색','보라색','노란색','초록색'];
      const val=i=>values[i%len];
      const fig=sol=>frame(hole?'색종이 구멍':'볼링핀 색깔',137,join(9,i=>{
        const x=30+60*i,t=i===8?target-1:i;
        const pin=line(`M${x-8} 19q8 -9 16 0q-5 24 2 35q13 17 3 37h-26q-10 -20 3 -37q7 -11 2 -35Z`,blue,1,palette[val(t)])+line(`M${x-5} 34h10m-10 6h10`,'white',2);
        return (i===8&&!sol?rect(x-22,9,44,86):hole?rect(x-24,20,48,68,'#a8d6ed',blue)+join(val(t)+1,j=>dot(x-10+20*(j%2),35+18*Math.floor(j/2),7,'white',blue,1)):pin)+label(x,121,t+1,blue,16);
      }));
      return ask('규칙을 찾아 '+target+'번째 '+(hole?'색종이에 뚫린 구멍 수':'볼링핀의 색깔')+'를 쓰세요.',hole?(val(target-1)+1)+'개':color[val(target-1)],len+'개마다 반복됩니다. 마디에서 '+((target-1)%len+1)+'번째와 같습니다.',fig(false),fig(true));
    }
    if(c==='u63b'){
      const a=n%5,b=(a+1+Math.floor(n/5))%5,top=n%2===0;
      const pic=sol=>frame('마디와 반전',193,join(10,i=>i===9&&!sol?rect(472,8,44,47):shape(26+i*52,33,i%3===2?3:0,i%3===1?'white':palette[a],18))+
        join(4,j=>join(4,i=>rect(81+113*j+38*(i%2),96+38*Math.floor(i/2),38,38,(j<3||sol)&&(i<2)===(j%2===0?top:!top)?palette[b]:'white',blue,0,1))));
      return ask('위에서는 빈칸에 모양을 그리고 아래에서는 마지막 네모에 색칠하세요.','색칠한 원, '+(top?'아래':'위')+' 두 칸','윗줄은 색칠한 원, 빈 원, 세모가 반복됩니다. 아랫줄은 위와 아래의 색이 바뀝니다.',pic(false),pic(true));
    }
    if(c==='u76b'){
      const start=n%4,step=n%2?1:3,target=12+n+3*d,color=i=>(i+Math.floor(n/4))%2;
      const arrow=i=>['↑','→','↓','←'][(start+step*i)%4];
      const pic=sol=>frame('방향과 색',108,join(8,i=>{
        const x=37+66*i,t=i===7?target-1:i;
        return label(x,54,i===7&&!sol?'?':arrow(t),i===7&&!sol?teal:color(t)?red:blue,40)+label(x,91,t+1,blue,16);
      }));
      return ask('화살표의 방향과 색을 살펴보고 '+target+'번째 화살표를 그리세요.',(color(target-1)?'빨간색 ':'파란색 ')+arrow(target-1),'방향은 네 번마다, 색은 두 번마다 처음과 같아집니다. '+target+'번째는 '+((target-1)%4+1)+'번째와 같습니다.',pic(false),pic(true));
    }
    if(c==='u64a'){
      const a=x%12,step=1+(n%3)+2*d,count=3+d;
      const time=i=>[(a+Math.floor((i*step)/2))%12||12,i*step%2*30];
      const pic=sol=>frame('시계 규칙',126,join(count+1,i=>{
        const cx=270+(i-count/2)*87;
        const [h,m]=time(i);
        const hand=(t,r,color)=>line(`M${cx} 62l${r*Math.sin(t)} ${-r*Math.cos(t)}`,color,3);
        return dot(cx,62,39,'#fff','#81b8c1',2)+join(12,j=>dot(cx+34*Math.sin(j*Math.PI/6),62-34*Math.cos(j*Math.PI/6),1.4,blue,'none'))+
         (i<count||sol?hand((h+m/60)*Math.PI/6,20,blue)+hand(m*Math.PI/30,29,red):label(cx,70,'?'));
      }));
      const [h,m]=time(count);
      return ask('규칙을 찾아 마지막 시계의 시각을 쓰세요.',h+'시 '+m+'분','한 번에 '+step*30+'분씩 지납니다. 첫 시각에서 '+count+'번 더합니다.',pic(false),pic(true));
    }
    if(['u57a','u62a','u66a','u102b'].includes(c)){
      const step=1+x%3,start=1+Math.floor(x/3),target=5+d+n%3;
      const v=i=>start+i*step;
      const pic=frame('개수의 변화',188,join(4,i=>join(v(i),j=>token(48+i*130+j%5*19,21+Math.floor(j/5)*18,c==='u62a'?3:0,8))+
        (c==='u57a'||c==='u62a'?join((4-i)*(1+n%2),j=>token(48+i*130+j%5*19,110+Math.floor(j/5)*20,2,9)):'')+label(87+i*130,178,(i+1)+'번째',blue,16)));
      if(c==='u57a')return ask('위쪽 원은 몇 개씩 늘어나고 아래 네모는 몇 개씩 줄어듭니까?',step+'개, '+(1+n%2)+'개','이웃한 두 그림에서 같은 모양끼리 비교합니다. '+v(1)+'−'+v(0)+'＝'+step+', '+(4*(1+n%2))+'−'+(3*(1+n%2))+'＝'+(1+n%2)+'입니다.',pic);
      if(c==='u62a')return ask('쿠키를 그림처럼 놓습니다. 다섯 번째에 놓을 별과 네모 쿠키의 수를 각각 구하세요.',v(4)+'개, 0개','별은 '+step+'개씩 늘어나고 네모는 '+(1+n%2)+'개씩 줄어듭니다. 네 번째에서 한 번 더 바꿉니다.',pic);
      const pair=c==='u66a';
      return ask('그림의 규칙이 계속될 때 '+target+'번째'+(pair?'와 '+(target+1)+'번째에 쓸 사탕':'에 놓을 원')+'은 모두 몇 개입니까?',(v(target-1)+(pair?v(target):0))+'개','한 번에 '+step+'개씩 늘어납니다. '+start+'＋'+step+'×'+(target-1)+'＝'+v(target-1)+'입니다.'+(pair?' 그다음은 '+v(target)+'개이므로 두 수를 더합니다.':''),pic);
    }
    if(['u61a','u65b','u103b','u61b','u103a','u104a','u76b','u69a','u79b','u77a','u60a','u76a','u67b','u64b','u65a','u66b'].includes(c)){
      const flip=['u61a','u65b','u103b'].includes(c),len=6+2*d,step=c==='u67b'?1:1+Number(n%2),a=(n+index)%len;

      const accent=j=>palette[(n+(c==='u76b'?j%2:0)+index)%5];
      const at=i=>range(len).filter(j=>flip?(i%2?j!==a:j===a):c==='u69a'?(j+2*len-a-i)%len<=i:(j+len-a-i*step%len)%len===0);
      const count=['u69a','u60a','u65a','u66b','u65b'].includes(c)?5:['u104a','u103a','u64b','u79b'].includes(c)?4:4+(n%2);
      const goal=({u76a:7,u77a:14,u76b:14,u79b:11})[c]??count;
      const target=c==='u67b'?1+n%(len-1):goal;
      const rule=flip?'색칠한 칸과 빈칸을 매번 서로 바꿉니다.':c==='u69a'?'시작점을 시계 방향으로 한 칸씩 옮기고 칠하는 칸도 하나씩 늘립니다.':'시계 방향으로 '+(c==='u67b'?1:step)+'칸씩 옮깁니다.'+({u76a:' 원과 세모가 번갈아 나옵니다.',u77a:' 홀수 번째에만 가운데 별이 있습니다.',u76b:' 두 색이 번갈아 나옵니다.',u104a:' 점도 하나씩 늘어납니다.'}[c]||'');
      const skip=c==='u64b'||c==='u79b';
      const pic=sol=>frame('색칠한 칸의 규칙',134,join(count+(c==='u103a'?2:1),i=>{
        const cx=270+(i-(count+Number(c==='u103a'))/2)*88;
        const t=i<count?i:target+i-count,show=(i<count&&!(skip&&i===2)&&!(c==='u65b'&&i%2))||sol||c==='u67b',mark=at(t);
        const pt=j=>[cx+38*Math.sin(j*2*Math.PI/len),58-38*Math.cos(j*2*Math.PI/len)].join(' ');
        const icon=['u61b','u66b','u76a','u103a','u67b'].includes(c);
        const bg=join(len,j=>line(`M${cx} 58L${pt(j)}A38 38 0 0 1 ${pt(j+1)}Z`,'#789bb4',1,show&&!icon&&mark.includes(j)?accent(t):'white'));
        const ink=show&&icon?mark.map(j=>shape(cx+27*Math.sin((j+.5)*2*Math.PI/len),58-27*Math.cos((j+.5)*2*Math.PI/len),c==='u76a'?t%2*3:c==='u61b'?4:0,c==='u66b'?'#273645':accent(t),7)).join(''):'';
        return bg+ink+(show&&c==='u77a'&&t%2===0?shape(cx,58,10,gold,12):'')+(show&&c==='u104a'?join(t+1,k=>dot(cx+10*(k-t/2),103,3,blue,'none')):'')+label(cx,125,c==='u67b'&&i===count?'?':(t+1)+'번째',blue,15);
      }));
      if(c==='u67b')return ask('점은 한 번에 시계 방향으로 한 칸씩 움직입니다. 맨 끝 그림이 처음 나오는 것은 몇 번째입니까?',(target+1)+'번째','첫 그림에서 '+target+'칸 움직이면 됩니다. 처음을 포함해 '+(target+1)+'번째입니다.',pic(false),pic(true));
      if(c==='u65b')return ask('색칠한 칸과 빈칸의 색을 번갈아 바꿉니다. 2번째, 4번째, 6번째 그림을 완성하세요.','풀이 그림 참고',rule+' 짝수 번째 그림은 모두 같습니다.',pic(false),pic(true));
      if(skip||c==='u103a'){
        const steps=skip?[2,target]:[4,5];
        return ask(steps.map(t=>(t+1)+'번째').join(', ')+' 그림을 완성하세요.',steps.map(t=>(t+1)+'번째 그림은 위에서 시계 방향으로 '+(at(t)[0]+1)+'번째 칸').join(' / '),rule,pic(false),pic(true));
      }
      const task={u60a:'6번째에 칠할 칸을 찾으세요.',u64b:'빈 부채꼴 그림에 이어서 색칠하세요.',u65a:'시계 방향으로 움직이는 칸을 찾아 다음 칸을 칠하세요.',u79b:'회전 규칙에 맞게 마지막 그림을 색칠하세요.',u61a:'색이 서로 바뀌는 규칙에 따라 마지막 그림을 완성하세요.',u65b:'처음과 둘째 그림처럼 빈칸과 색칠한 칸을 바꾸어 계속 그리세요.',u103b:'색이 바뀌는 규칙을 찾아 빈 그림에 색칠하세요.'};
      return ask(task[c]||'그림의 규칙을 찾아 '+(target+1)+'번째 그림을 완성하세요.','맨 위 선부터 시계 방향으로 '+at(target).map(i=>i+1).join(', ')+'번째 칸'+(c==='u76a'?target%2?'에 세모':'에 원':c==='u77a'?target%2?' / 별 없음':' / 가운데 별':c==='u104a'?' / 점 '+(target+1)+'개':''),rule,pic(false),pic(true));
    }
    if(c==='u78b')return;
    if(c==='u63a'){
      const rules=[[0,1,0,1],[0,1,1,0],[0,0,1,1]],p=n%3;
      const seq=[0,1,2,p],offset=n%5;
      const pic=frame('반복 규칙이 같은 카드',176,join(4,i=>{
        const x=26+i%2*260,y=10+Math.floor(i/2)*84;
        return rect(x,y,224,70)+label(x+21,y+43,signs[i])+join(6,j=>token(x+53+j*30,y+35,offset+i+rules[seq[i]][j%4],12));
      }));
      return ask('모양은 달라도 반복하는 규칙이 같은 카드 두 장의 기호를 쓰세요.',signs[p]+', ㉣','같은 모양이 놓인 자리끼리 비교합니다. '+signs[p]+'과 ㉣은 같은 자리가 반복됩니다.',pic);
    }
    if(c==='u79a'){
      const first=1+x,a=1+n%3;
      const v=(i,j)=>first+a*Math.floor((i+j)/4);
      const pic=sol=>frame('네 방향의 수',133,join(5,i=>join(4,j=>{const cx=52+i*108+[0,29,0,-29][j],cy=65+[-29,0,29,0][j];return dot(cx,cy,19,'#fff',blue,1)+label(cx,cy+5,i===4&&!sol?'?':v(i,j),blue,15)})));
      return ask('규칙을 찾아 마지막 그림의 위, 오른쪽, 아래, 왼쪽에 들어갈 수를 차례로 쓰세요.',range(4).map(j=>v(4,j)).join(', '),'왼쪽, 아래, 오른쪽, 위 순서로 한 곳씩 '+a+'만큼 커집니다.',pic(false),pic(true));
    }
    if(c==='u72a'||c==='u105a'){
      const count=4+d,a=n%count,k=1+Math.floor(n/count)%2,at=i=>(a+k*i)%count;
      const target=7+n+d*4;
      const pic=sol=>frame('이동 규칙',193,join(7,i=>{
        const t=i===6?target-1:i,x=53+i*72;
        return (c==='u72a'?join(count,j=>rect(x-12,6+j*25,24,25,(sol||i<6)&&j===at(t)?teal:'white',blue,0)):
          label(x,88,i===6&&!sol?'?':'↑↗→↘↓↙'[at(t)],blue,31))+label(x,180,t+1,blue,16);
      }));
      return ask((c==='u72a'?'아래로 이동하다 맨 아래 칸을 지나면 맨 위 칸부터 다시 셉니다. ':'화살표가 반복되는 규칙을 찾으세요. ')+target+'번째를 그리세요.',c==='u72a'?'위에서 '+(at(target-1)+1)+'번째 칸':'↑↗→↘↓↙'[at(target-1)],c==='u72a'?'한 번에 '+k+'칸씩 '+(target-1)+'번 이동합니다.':'처음과 같은 화살표가 다시 나올 때까지의 묶음을 반복합니다.',pic(false),pic(true));
    }
    const period=easy?2:3+(index%2),start=(n+index)%5;
    const multi=['u73a','u73b','u74a','u78a','u104a','u105b','u104b'].includes(c);
    const sizes=['u71b','u75b'].includes(c),target=9+x+index%4;
    const amount=i=>multi?1+(i+n)%(hard?4:3):1;
    const value=i=>(start+(c==='u59b'||c==='u74b'?0:i%period))%5;
    const tone=i=>(start+i%(['u71a','u72b','u75b','u77b','u78a'].includes(c)?2:period))%5;
    const paint=i=>['빨간색','하늘색','보라색','노란색','초록색'][tone(i)];
    const flavors=['딸기','바닐라','포도','레몬','사과'];
    const cone=c==='u104b';
    const text=i=>(sizes?(i%2?'작은 ':'큰 '):'')+(cone?flavors[tone(i)]+' 맛':paint(i)+' '+objects[value(i)])+' '+amount(i)+'개';
    const count=8;
    const pic=sol=>frame('모양과 개수의 규칙',174,join(count+1,i=>{
      const t=i===count?target-1:i,cx=32+i*59;
      return (cone?line(`M${cx-13} 119h26l-13 23Z`,'#bf791d',1,'#ffcb86'):'')+(i<count||sol?join(amount(t),j=>shape(cx,105-j*29,cone?0:[0,3,4,10,5][value(t)],palette[tone(t)],sizes?(t%2?8:18):13)):rect(cx-23,8,46,127))+label(cx,156,t+1,blue,15);
    }));
    const goal={u59a:'반복되는 한 묶음을 찾으세요.',u59b:'색이 반복되는 순서를 살펴보세요.',u62b:'반복되는 한 묶음씩 끊어 보세요.',u63b:'색과 모양이 되풀이되는 순서를 살펴보세요.',u71a:'모양과 색을 함께 살펴보세요.',u72b:'모양과 색이 반복되는 규칙을 찾으세요.',u74b:'색깔의 규칙을 찾으세요.',u75a:'같은 카드가 다시 나오는 자리를 살펴보세요.',u77b:'색과 모양이 바뀌는 순서를 살펴보세요.',u67a:'카드를 한 묶음씩 세어 보세요.',u102a:'같은 순서로 반복되는 묶음을 찾으세요.',u104a:'모양의 규칙을 찾으세요.'}[c]||'그림의 규칙을 찾으세요.';
    if(c==='u71a'||c==='u74a'){
      const amountRule=c==='u74a',len=amountRule?(hard?4:3):2;
      const forms=range(period).map(i=>objects[value(i)]).join(' → ');
      const other=range(len).map(i=>amountRule?amount(i)+'개':paint(i)).join(' → ');
      return ask('그림에서 모양과 '+(amountRule?'개수':'색깔')+'가 바뀌는 규칙을 각각 쓰세요.',forms+' / '+other,'모양은 '+period+'번마다, '+(amountRule?'개수':'색깔')+'는 '+len+'번마다 같은 순서로 반복됩니다.',pic(true));
    }
    return ask((cone?'딸기, 바닐라, 포도, 레몬, 사과 맛을 각각 빨간색, 하늘색, 보라색, 노란색, 초록색으로 나타냈습니다. ':goal+' ')+target+'번째 '+(cone?'아이스크림의 맛과 개수':multi?'모양과 개수':'모양과 색')+'를 쓰세요.',text(target-1),'색은 '+(tone(2)===tone(0)?2:period)+'개씩 반복됩니다. '+(multi?'개수는 '+(hard?4:3)+'번마다 처음과 같아집니다. ':sizes?'크기는 큰 것과 작은 것이 번갈아 나옵니다. ':'')+target+'번째는 '+text(target-1)+'입니다.',pic(false),pic(true));
  }
}
