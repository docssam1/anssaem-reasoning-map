import {frame,label,dot,line,rect,shape} from './fields_figures.js';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const join=(n,f)=>seq(n,f).join('');

const blue='#165696',red='#c92c4e',mint='#178872';
const signs='㉠㉡㉢㉣㉤㉥';
const colorNames=['빨강','파랑','초록','노랑','보라','주황'];
const colors=['#f15b61','#5195eb','#3dc996','#ffda55','#c998eb','#ef8836'];
const shift=(a,i)=>a.slice(i%a.length).concat(a.slice(0,i%a.length));
const sum=a=>a.reduce((s,v)=>s+v,0);
function nim(code,n,d,ask){
  const pair=['m75a','m104b'].includes(code),misere=code==='m77b',step=pair?2:1;
  const objects={m69a:'구슬',m71a:'동전',m71b:'말',m72a:'구슬',m73a:'꽃잎',m73b:'칸',m74a:'초콜릿',m74b:'깃발',m75a:'도토리',m75b:'사탕',m76a:'쿠키',m76b:'구슬',m77a:'날짜',m77b:'수',m78a:'인형',m78b:'쿠키',m79a:'돌',m79b:'칸',m104a:'단추',m104b:'초콜릿',m105b:'인형'};
  const object=objects[code];
  if(!object)return;
  const t=3+n+7*d,amount=t*step;
  const track=(c,ends=false)=>frame('한 칸씩 세기',96,join(c+(ends?2:0),i=>{
    const u=506/(c+(ends?2:0)),x=17+i*u;
    return rect(x,25,u,42,i%2?'#edf7ff':'#fff','#77a0bb',0,1)+(ends&&(i===0||i===c+1)?dot(x+u/2,46,Math.min(13,u*.4),i?'#fff':'#1d3555',blue,1):'');
  }));
  if(code==='m76a'||code==='m76b'){
    const k=2+n%3,mod=k+1,pos=(n+d)%3;
    const values=seq(3,i=>mod*(1+d+Math.floor(n/3))+(i===pos?0:i<pos?1:2));
    const choose=code==='m76a',q=2*(n+2+d*5)*3;
    const limits=[1,2,3].map((v,i)=>i===pos?4:i<pos?1:2);
    const boxes=choose?values:limits;
    const pic=frame('세 가지 선택',98,join(3,i=>rect(20+i*173,12,154,70)+label(97+i*173,54,signs[i]+' '+(choose?boxes[i]+'개':'1~'+boxes[i]+'개'),blue,19)));
    if(!choose&&q%5===0)return null;
    return ask((choose?'세 상자 중 하나를 골라 쿠키를 한 번에 1개부터 '+k+'개까지 가져갑니다.':'구슬 '+q+'개를 가져가는 규칙을 하나 고릅니다.')+' 두 사람이 번갈아 가져가고 마지막 것을 가져가면 이깁니다. '+(choose?'나중에 시작한 사람이 항상 이기는 상자':'먼저 시작한 사람이 항상 이기는 규칙')+'의 기호를 쓰세요.',signs[pos],choose?mod+'개씩 한 묶음으로 보면 '+values[pos]+'개만 나누어떨어집니다. 상대와 합쳐 매번 '+mod+'개씩 가져갑니다.':q+'은 2와 3으로 나누어떨어지지만 5로 나누면 '+q%5+'개 남습니다. 처음에 남는 만큼 가져갑니다.',pic);
  }
  if(['m69a','m71a','m71b','m74a','m75a','m77a','m77b','m104a','m104b'].includes(code)){
    const turns=code==='m77a'?6+n:t,days=turns*2;
    const board=code==='m77a'?frame('날짜 지우기',Math.ceil(days/7)*36+10,join(days,i=>rect(102+i%7*48,5+Math.floor(i/7)*36,48,36,'white',blue,0,1)+label(126+i%7*48,28+Math.floor(i/7)*36,i+1,blue,16))):track(turns);
    const first=Boolean(turns%2)!==misere;
    const rules=code==='m71b'?'말을 출발 칸에서 한 칸씩 움직여 '+turns+'칸 뒤의 도착점에 먼저 닿으면 이깁니다.':
      misere?'1부터 '+turns+'까지 한 번에 한 수씩 부릅니다. 마지막 수를 부르면 집니다.':
      code==='m77a'?'달력의 1일부터 '+days+'일까지 한 번에 이틀씩 지웁니다. 마지막 날짜를 지우면 이깁니다.':
      object+' '+amount+'개를 한 번에 '+step+'개씩 가져갑니다. 마지막 것을 가져가면 이깁니다.';
    return ask('두 사람이 번갈아 게임을 합니다. '+rules+' 이기려면 먼저 시작해야 합니까, 나중에 시작해야 합니까?'+(!d?' 두 번씩 짝을 지어 보세요.':d===2?' 이긴 사람은 몇 번 차례가 왔는지도 쓰세요.':''), (first?'먼저':'나중')+(d===2?' / '+(first?Math.ceil(turns/2):Math.floor(turns/2))+'번':''),'모두 '+turns+'번입니다. 홀수 번째는 먼저 시작한 사람, 짝수 번째는 나중에 시작한 사람입니다. 마지막 차례인 사람이 '+(misere?'집니다.':'이깁니다.'),board);
  }
  if(['m75b','m105b'].includes(code)){
    return ask(object+' '+t+'개를 두 사람이 한 번에 1개 또는 3개씩 번갈아 가져갑니다. 마지막 것을 가져가면 이깁니다. 먼저 시작한 사람이 항상 이길 수 있습니까?',t%2?'있습니다':'없습니다','1개와 3개는 모두 홀수입니다. 한 번 가져갈 때마다 남은 개수의 홀짝이 바뀌므로 마지막은 '+(t%2?'먼저':'나중에')+' 시작한 사람 차례입니다.',track(t));
  }
  if(['m72a','m78a','m79b'].includes(code)){
    const max=code==='m78a'?5:2,total=3+n+4*d,rest=total%(max+1),stone=code==='m79b';
    const task=stone?'민서와 수아가 빈칸에 바둑돌을 왼쪽부터 한 칸에 하나씩 차례로 놓습니다. 한 번에 1개 또는 2개씩 놓을 때 '+total+'번째 칸에 항상 놓을 수 있는 친구는 누구입니까?':
      '민서와 수아가 '+object+' '+total+'개를 한 번에 1개부터 '+max+'개까지 가져갑니다. 마지막 것을 가져가서 항상 이길 수 있는 친구는 누구입니까?';
    return ask(task+' 민서가 먼저 시작하고 둘이 번갈아 합니다.',rest?'민서':'수아',(rest?'민서가 먼저 '+rest+'개를 '+(stone?'놓습니다.':'가져갑니다.'):'처음부터 '+(max+1)+'개씩 묶을 수 있습니다.')+' '+(rest?'민서':'수아')+'가 상대와 합쳐 매번 '+(max+1)+'개씩 맞추면 됩니다.',track(total));
  }
  const max=code==='m78b'?3:code==='m78a'?5:2;
  const total=(1+d+Math.floor(n/max))*(max+1)+1+n%max;
  const where=code==='m79a'?'양 끝에 놓인 두 돌을 한 사람은 오른쪽으로, 다른 사람은 왼쪽으로 옮깁니다. 두 돌 사이에 빈칸이 '+total+'개 있습니다. 한 번에 1칸부터 '+max+'칸까지 움직입니다. 더 움직일 수 없으면 집니다.':
    code==='m79b'||code==='m73b'?'왼쪽부터 '+total+'칸을 차례로 한 번에 1칸 또는 2칸씩 색칠합니다. 마지막 칸을 칠하면 이깁니다.':
    object+' '+total+'개를 한 번에 1개부터 '+max+'개까지 가져갑니다. 마지막 것을 가져가면 이깁니다.';
  const u=['m79a','m79b','m73b'].includes(code)?'칸':'개',r=total%(max+1);
  return ask('두 사람이 번갈아 게임을 합니다. '+where+' 먼저 시작한 사람이 항상 이기려면 첫 차례에 몇 '+u+'을 '+(u==='개'?'가져가야':'사용해야')+' 합니까?'+(!d?' 둘이 합쳐 '+(max+1)+u+'씩 맞춰 보세요.':''),r+u,'처음에 '+r+u+'을 쓰면 '+(total-r)+u+'이 남습니다. 그다음부터 두 사람이 합쳐 '+(max+1)+u+'씩 쓰면 마지막 차례가 돌아옵니다.',track(total,code==='m79a'));
}
function venn(c,n,d,ask){
  // Vary the three disjoint regions, then derive the two totals.
  const x=3+d+(n<10?n:n%12),y=1+(n<10?n%4:Math.floor(n/12)%6),
    z=4+d+(n<10?n%5:(n+Math.floor(n/72))%8),a=x+y,b=y+z,total=x+y+z;
  const nums=['m60a','m61a','m61b','m63b','m64a','m65a','m67a','m103a'];
  const pic=(left,right,values)=>frame('겹치는 곳은 한 번만',200,dot(208,109,87,'#d9f4fc',blue,1.8)+dot(332,109,87,'#d3fbe963',mint,1.8)+label(164,20,left,blue,17)+label(369,20,right,mint,17)+values.map((t,i)=>label(166+i*104,117,t,red,20)).join(''));
  if(c==='m60a'||c==='m103a'){
    const keys=c==='m60a'?['안경','모자']:['컴퓨터','휴대전화'];
    if(c==='m60a')return ask('안경을 쓴 학생은 '+a+'명, 모자를 쓴 학생은 '+b+'명입니다. 그림의 두 빈칸에 들어갈 수를 왼쪽부터 쓰세요.',x+', '+z,'둘 다 쓴 '+y+'명을 각각 빼면 '+a+'−'+y+'＝'+x+', '+b+'−'+y+'＝'+z+'입니다.',pic(...keys,['□',y,'□']),pic(...keys,[x,y,z]));
    return ask('모두 컴퓨터나 휴대전화 중 적어도 한 가지는 가지고 있습니다. 둘 다 가진 학생 수, 컴퓨터만 가진 학생 수, 전체 학생 수를 차례로 쓰세요.',y+'명, '+x+'명, '+total+'명','겹친 부분은 '+y+'명, 왼쪽만 보면 '+x+'명입니다. 세 부분을 더하면 '+total+'명입니다.',pic(...keys,[x,y,z]));
  }
  if(c==='m61a')return ask('치킨을 좋아하는 친구는 '+a+'명, 피자를 좋아하는 친구는 '+b+'명입니다. 적어도 하나를 좋아하는 친구가 '+total+'명일 때, 벤다이어그램의 세 칸을 왼쪽부터 채우세요.',[x,y,z].join(', '),'두 번 센 친구는 '+a+'＋'+b+'−'+total+'＝'+y+'명입니다. 양쪽에서 각각 '+y+'명을 뺍니다.',pic('치킨','피자',['□','□','□']),pic('치킨','피자',[x,y,z]));
  const people=shift(['지원','현우','지호','수아','민지','다예','한결','서준','은우','지나','우진'],n+d);
  if(c==='m57a'||c==='m63a'){
    const [a,b,e]=people,read=c==='m57a',region=(n+d)%3;
    const vals=[a,b,e],groups=['수학만','수학과 체육을 모두','체육만'];
    return read?ask('수학을 좋아하는 친구와 체육을 좋아하는 친구를 각각 모두 쓰고 두 과목을 다 좋아하는 친구를 찾으세요.',[a+'·'+b,b+'·'+e,b].join(' / '),'겹친 자리에 있는 '+b+'의 이름은 두 과목에 모두 들어갑니다.',pic('수학','체육',vals)):
      ask(a+' 학생은 수학만, '+b+' 학생은 두 과목 모두, '+e+' 학생은 체육만 좋아합니다. 그림에서 ★에 들어갈 이름을 쓰세요.',vals[region],'별표는 '+groups[region]+' 좋아하는 친구가 들어가는 곳입니다.',pic('수학','체육',seq(3,i=>i===region?'★':'')),pic('수학','체육',vals));
  }
  if(c==='m66a'){
    const labels=['젤리','사탕','초콜릿'],loc=[[165,83],[373,83],[270,227],[270,58],[217,159],[323,159],[270,114]];
    const masks=shift([1,2,4,3,5,6,7],n),lst=seq(4+d,i=>labels.filter((_,j)=>masks[i]&(1<<j)).join('와 '));
    const diagram=sol=>frame('좋아하는 간식',282,dot(213,95,88,'#9ed7ff44',blue)+dot(327,95,88,'#ffe69c44',mint)+dot(270,186,88,'#fcacc744',red)+label(114,28,'젤리',blue,17)+label(432,28,'사탕',mint,17)+label(408,249,'초콜릿',red,17),sol?join(lst.length,i=>label(...loc[[1,2,4,3,5,6,7].indexOf(masks[i])],people[i],blue,14)):'');
    return ask('각 친구가 좋아하는 간식을 보고 세 원 안에 이름을 쓰세요. '+lst.map((s,i)=>people[i]+'('+s.replaceAll('와 ', ', ')+')').join(', '),lst.map((s,i)=>people[i]+' → '+s.replaceAll('와 ','·')).join(' / '),'한 가지면 그 원에만, 두 가지면 두 원이 겹치는 곳에, 세 가지면 한가운데에 씁니다.',diagram(false),diagram(true));
  }
  if(nums.includes(c)){
    const both=c==='m64a'||c==='m61a',neither=c==='m67a',only=c==='m63b',alone=c==='m61b',outside=n%10+2+d;
    const p=only?'두 운동 중 한 가지 이상을 좋아하는 학생이 '+total+'명입니다. 수영을 좋아하는 학생이 '+a+'명이면 달리기만 좋아하는 학생은 몇 명입니까?':
      alone?'수영만 좋아하는 학생은 '+x+'명, 달리기를 좋아하는 학생은 '+b+'명입니다. 둘 중 한 가지 이상을 좋아하는 학생은 몇 명입니까?':
      '수영을 좋아하는 학생은 '+a+'명, 달리기를 좋아하는 학생은 '+b+'명입니다. '+(both?'한 가지 이상을 좋아하는 학생이 '+total+'명이면 둘 다 좋아하는 학생은 몇 명입니까?':'두 가지 모두 좋아하는 학생은 '+y+'명입니다. '+(neither?'전체 '+(total+outside)+'명 중 둘 다 좋아하지 않는 학생은 몇 명입니까?':'한 가지 이상 좋아하는 학생은 몇 명입니까?'));
    return ask(p+(d===0?' 두 원이 겹친 곳을 한 번만 세세요.':''),(both?y:neither?outside:only?z:total)+'명',only?total+'−'+a+'＝'+z+'명입니다.':alone?x+'＋'+b+'＝'+total+'명입니다.':both?a+'＋'+b+'−'+total+'＝'+y+'명입니다.':a+'＋'+b+'−'+y+'＝'+total+'명입니다.'+(neither?' '+(total+outside)+'−'+total+'＝'+outside+'명입니다.':''),pic('수영','달리기',['','','']),only||alone?'':pic('수영','달리기',[x,y,z]));
  }
  if(c==='m64b'||c==='m66a'){
    const triple=c==='m66a',values=seq(6+d,i=>n+2+i*3+d*7);
    const cond=t=>[t%2===0,t%3===0,...(triple?[t>=15]:[])];
    const answer=values.map(t=>t+' → '+(cond(t).flatMap((v,i)=>v?['가','나','다'][i]:[]).join('·')||'바깥'));
    const fig=frame('수 분류',triple?270:185,dot(216,93,83,'#9ed7ff44',blue)+dot(324,93,83,'#ffe69c44',mint)+label(171,70,'가')+label(367,70,'나')+(triple?dot(270,182,83,'#fcacc744',red)+label(270,227,'다'):''));
    return ask(values.join(', ')+'을 분류하세요. 가는 짝수, 나는 3의 배수'+(triple?', 다는 15 이상인 수':'')+'입니다. 해당하는 곳에 수를 모두 쓰세요.',answer.join(' / '),'각 수가 어느 조건에 맞는지 하나씩 살피고, 여러 조건에 맞으면 겹친 곳에 씁니다.',fig);
  }
  const start=(n+d)%5,shapes=shift([3,4,0,5,10],start),col=shift(colors,n+2*d);
  const region=(n+d)%3;
  const left=t=>shapes[t]===shapes[0]||shapes[t]===shapes[1],right=t=>t%2===0;
  const set=seq(6,i=>i%5);set[5]=0;
  const vals=set.map((t,i)=>[left(t),right(i)]);
  const test=([l,r])=>region===0?l&&!r:region===1?l&&r:r&&!l;
  const symbols={0:'원',3:'삼각형',4:'사각형',5:'오각형',10:'별'};
  const l=symbols[shapes[0]]+' 또는 '+symbols[shapes[1]],r=colorNames[colors.indexOf(col[0])]+'색';
  const answer=vals.flatMap((v,i)=>test(v)?signs[i]:[]);
  const visual=frame('분류할 카드',86,join(6,i=>shape(65+i*82,27,shapes[set[i]],col[i%2],22)+label(65+i*82,76,signs[i],blue,17)));
  const cond=['왼쪽 원에만','두 원이 겹친 곳에','오른쪽 원에만'][region];
  if(c==='m58a'){
    const groups=seq(6,i=>[i%3!==n%3,i%2===0]);
    const input=frame('삼각형 고르기',100,join(6,i=>shape(65+i*82,38,3,col[i%2],groups[i][0]?29:14)+label(65+i*82,93,signs[i],blue,17)));
    const correct=groups.flatMap((p,i)=>test(p)?[signs[i]]:[]);
    const contents=input.replace(/^<svg[^>]*>|<\/svg>$/g,'');
    return ask('큰 삼각형과 '+r+' 삼각형으로 나누었습니다. 별표 자리에 들어갈 기호를 모두 쓰세요.',correct.join(', '),'먼저 크기를 나누고 '+r+'인지 살펴봅니다. '+cond+' 있는 삼각형을 찾습니다.',frame('크기와 색깔',308,contents+'<g transform="translate(0 102)">'+pic('큰 삼각형',r,seq(3,i=>i===region?'★':'')).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</g>'));
  }
  if(c==='m59a'){
    const item=shift(['사과','오이','바나나','토마토'],n)[0],redFruit=['사과','토마토'].includes(item),fruit=['사과','바나나'].includes(item),idx=fruit?(redFruit?1:0):redFruit?2:3;
    const colors={사과:'빨간',토마토:'빨간',오이:'초록',바나나:'노란'};
    return ask('사과와 바나나는 과일로, 오이와 토마토는 채소로 분류합니다. '+colors[item]+' '+item+' 그림을 놓을 자리를 표시하세요.',['왼쪽 원에만','겹친 곳','오른쪽 원에만','두 원 밖'][idx],'과일인지와 빨간색인지를 각각 살펴봅니다.',pic('과일','빨간색',['','','']),pic('과일','빨간색',seq(3,i=>i===idx?'★':'')).replace('</svg>',(idx===3?label(464,130,'★',red):'')+'</svg>'));
  }
  if(c==='m102a'||c==='m62a'){
    const groups=[0,1,2].map(k=>vals.flatMap(([a,b],i)=>(a?(b?1:0):b?2:3)===k?[signs[i]]:[]).join(', '));
    const q=(n+d)%6;
    const pos=groups.findIndex(s=>s.includes(signs[q]));
    const empty=pic('모양','색깔',c==='m102a'?['1','2','3']:['','','']);
    const parts=t=>t.replace(/^<svg[^>]*>|<\/svg>$/g,'');
    return ask('왼쪽 원에는 '+l+'을, 오른쪽 원에는 '+r+' 도형을 놓습니다. '+(c==='m102a'?signs[q]+'의 영역 번호를 쓰세요. 두 원 밖이면 4라고 쓰세요.':'각 영역에 알맞은 기호를 모두 쓰세요. 원 밖도 살펴보세요.'),c==='m102a'?String(pos===-1?4:pos+1):groups.join(' / ')+' / 바깥 ㉣','두 조건을 모두 만족하는 ㉠은 겹친 곳에 놓습니다. 한 가지만 맞으면 해당 원에만 넣습니다.',frame('두 조건에 따라 분류하기',294,parts(visual)+'<g transform="translate(0 92)">'+parts(empty)+'</g>'),pic('모양','색깔',groups).replace('</svg>',label(457,136,'㉣',red)+'</svg>'));
  }
  return ask('왼쪽 원에는 ' +l+'을, 오른쪽 원에는 '+r+' 도형을 놓습니다. '+cond+' 들어갈 카드의 기호를 모두 쓰세요.',answer.join(', '),'왼쪽 조건은 '+vals.flatMap(([v],i)=>v?signs[i]:[]).join(', ')+', 오른쪽 조건은 ㉠, ㉢, ㉤입니다. '+cond+' 들어가는 것을 찾습니다.',visual,pic('모양','색깔',seq(3,i=>i===region?answer.join(' '):'')));
}
export function groupPractice(c,n,d,ask){
  if(c.startsWith('m')&&/^m(69a|7[1-9][ab]|104[ab]|105b)$/.test(c))return nim(c,n,d,ask);
  if(/^m(5[7-9]|6[0-7]|102|103)[ab]$/.test(c))return venn(c,n,d,ask);
}
