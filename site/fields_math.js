import {frame,line,rect,dot,label,match,segments} from './fields_figures.js';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),join=(n,f)=>seq(n,f).join('');
const sum=a=>a.reduce((s,v)=>s+v,0);
const blue='#1853a3',red='#ba2340',teal='#007d69',gold='#ffce61',signs='㉠㉡㉢㉣㉤㉥';
const odd=n=>n%2?'홀수':'짝수';
function parity(c,n,d,ask){
  const a=5+9*d+n,b=2+n%5;
  if(['l22a','l96a','l23a','l29b'].includes(c)){
    const k=2*b+n%2,first=a+k;
    const q=c==='l23a'?'두 손에 사탕이 모두 '+first+'개 있습니다. 왼손에 '+odd(k)+' 개가 있다면 오른손에 있는 사탕은 홀수 개입니까, 짝수 개입니까?':c==='l29b'?'사과가 첫 상자에 '+odd(first)+' 개, 둘째 상자에 짝수 개 있습니다. 두 상자에서 모두 '+k+'개를 팔았습니다. 남은 사과는 모두 홀수 개입니까, 짝수 개입니까?':'□ 안에 들어갈 수가 홀수인지 짝수인지 쓰세요.';
    const expr=c==='l22a'?k+' ＋ □ ＝ '+first:c==='l96a'?first+' − □ ＝ '+k:c==='l23a'?'왼손 '+odd(k)+' 개     오른손 □':'㉠ '+odd(first)+' 개     ㉡ 짝수 개';
    return ask(q,odd(a),c==='l29b'?'두 상자를 합치면 '+odd(first)+' 개입니다. '+odd(k)+' 개를 빼면 '+odd(a)+' 개입니다.':c==='l23a'?odd(first)+'에서 '+odd(k)+'를 빼면 '+odd(a)+'입니다.':first+'−'+k+'＝'+a+'입니다.',frame('홀수와 짝수',80,label(270,47,expr,blue,22)));
  }
  if(c==='l30a'){
    const sit=n%2;
    return ask('두 친구가 서 있다가 한 번에 한 사람만 자세를 바꿉니다. 서 있으면 앉고 앉아 있으면 일어납니다. 두 사람이 합해 '+a+'번 바꾼 뒤 지호가 '+(sit?'앉아':'서')+' 있다면 민서는 어떤 자세입니까?',(a-sit)%2?'앉아 있습니다.':'서 있습니다.','지호가 자세를 바꾼 횟수는 '+odd(sit)+'이고 두 사람이 바꾼 횟수의 합은 '+odd(a)+'이므로 민서가 바꾼 횟수는 '+odd(a-sit)+'입니다.',frame('처음 자세',86,label(154,51,'지호  ↑',blue)+label(380,51,'민서  ↑',blue)));
  }
  if(['l24a','l25a','l25b','l28a','l97a'].includes(c)){
    const cup=c==='l28a',light=c==='l25b',count=light?1:c==='l24a'?2:c==='l97a'?3:4+d;
    const vals=seq(count,i=>a+i*(i+2)),before=vals.map((v,i)=>light?0:(n+i)%2),after=before.map((v,i)=>(v+vals[i])%2);
    const names=light?['꺼짐','켜짐']:cup?['바로 선 컵','엎어진 컵']:['그림','숫자'];
    const pic=sol=>frame('처음 모습과 횟수',130,join(count,i=>{
      const x=270+(i-(count-1)/2)*81,v=sol?after[i]:before[i];
      return (cup?line(`M${x-28} ${v?80:20}h56l-8 ${v?-60:60}h-40Z`,blue,2,'#b4ebf6'):light?dot(x,50,32,v?gold:'#ced6e0',blue,2):rect(x-26,15,52,69,'white',blue)+label(x,59,v?i+1:'★',v?blue:red,25))+label(x,115,vals[i]+'번',blue,17);
    }));
    return ask(light?'버튼을 누를 때마다 불이 켜지거나 꺼집니다. 꺼진 불은 그림의 횟수만큼 누르면 어떻게 됩니까?':(cup?'컵을':'한 면에 별 그림이 있고 반대쪽 면에 숫자가 있는 카드를')+' 각각 아래에 적힌 횟수만큼 뒤집습니다. 왼쪽부터 어떤 모습이 되는지 쓰세요.',after.map(v=>names[v]).join(', '),'두 번 바꾸면 처음으로 돌아옵니다. '+vals.map((v,i)=>v+'번은 '+odd(v)+'이므로 '+names[after[i]]).join(', ')+'입니다.',pic(false),pic(true));
  }
  if(c==='l31a' ||c==='l31b'){
    const cards=c==='l31a',size=cards?2:3,count=a+4;
    const initial=seq(size,i=>i===0?n%2:(d+i+n)%2),known=seq(size-1,i=>(n+i)%2);
    const last=(initial.at(-1)+count+known.filter((v,i)=>initial[i]!==v).length)%2;
    const word=cards?['빨강','파랑']:['바로 선 컵','엎어진 컵'];
    const pic=sol=>frame('뒤집기 전과 후',144,join(size*2,i=>{
      const x=204+(i%size-(size-1)/2)*58+Math.floor(i/size)*174,y=60;
      const v=i<size?initial[i]:i===size*2-1?last:known[i-size];
      return i===size*2-1&&!sol?label(x,y+10,'?'):cards?rect(x-22,y-29,44,58,v?blue:red):line(`M${x-21} ${y+(v?24:-24)}h42l-6 ${v?-48:48}h-30Z`,blue,2,'#dbf3ff');
    })+label(291,67,'→'));
    return ask('한 번에 '+(cards?'카드 한 장':'컵 한 개')+'씩 모두 '+count+'번 뒤집었습니다. 물음표 자리는 어떤 모습입니까?'+(cards?' 카드 앞면은 빨강, 뒷면은 파랑입니다.':''),word[last],'방향이 바뀐 것은 홀수 번, 그대로인 것은 짝수 번 뒤집었습니다. 앞에서 바뀐 것이 '+known.filter((v,i)=>v!==initial[i]).length+'개이므로 마지막은 '+(last===initial.at(-1)?'그대로입니다.':'반대로 바뀝니다.'),pic(false),pic(true));
  }
  if(c==='l26a'){
    const pos=n%3,values=[a+b,a+b+1,a-b];
    const s=values.map((v,i)=>signs[i]+' '+[a+'＋'+b,a+'＋'+(b+1),a+'−'+b][i]+'은 '+odd(v+Number(i!==pos))+'입니다.');
    return ask('다음 중 맞는 말의 기호를 쓰세요. '+s.join('  '),signs[pos],values.map((v,i)=>signs[i]+' '+v+'은 '+odd(v)).join(', ')+'입니다.');
  }
  const [prompt,number,solution]={
    l26b:[`구슬이 ${a+b}개인 목걸이에서 ${a}개가 보입니다. 가려진 구슬 수는 홀수입니까, 짝수입니까?`,b,`${a+b}−${a}＝${b}개입니다.`],
    l27b:[`같은 자연수를 ${2*b+1}번 더한 값이 ${odd(a)}입니다. 이 자연수는 홀수입니까, 짝수입니까?`,a,'두 개씩 짝지어 더하면 짝수가 됩니다. 한 개가 남으므로 그 수와 합의 홀짝이 같습니다.'],
    l28b:[`어린이 ${b}명의 나이의 합은 ${6*b+a}살입니다. ${1+d}년 뒤 나이의 합은 홀수입니까, 짝수입니까?`,6*b+a+b*(1+d),'한 명마다 '+(1+d)+'살씩 늘어나므로 모두 '+b*(1+d)+'살이 늘어납니다.'],
    l29a:[`공을 넣으면 ${2*b+1}점, 넣지 못하면 1점입니다. 공을 ${a}번 던진 뒤 점수의 합은 홀수입니까, 짝수입니까?`,a,'한 번에 받는 점수는 항상 홀수입니다. 홀수를 두 번 더하면 짝수입니다.'],
    l30b:[`둥근 탁자에 빨간 의자와 파란 의자를 번갈아 놓았습니다. 빨간 의자가 ${a}개일 때 의자는 모두 홀수 개입니까, 짝수 개입니까?`,a*2,'빨강과 파랑이 한 쌍이므로 '+a+'＋'+a+'＝'+a*2+'개입니다.']
  }[c]||[];
  if(prompt)return ask(prompt,odd(number),solution+' 따라서 '+odd(number)+'입니다.');
}
function rules(c,n,d,ask){
  const a=2+n+d*4,b=2+n%4+d,t=11+n+10*d;
  const rules={
    l48a:['▲',(u,v)=>u+v,'두 수를 더합니다.'],l52b:['♣',(u,v)=>(u+v)%10,'더한 값의 일의 자리만 씁니다.'],
    l53b:['♥',(u,v)=>u*v,'앞의 수를 뒤의 수만큼 더합니다.'],l101a:['★',(u,v)=>u-2*v,'앞의 수에서 뒤의 수를 두 번 뺍니다.'],
    l50b:['#',(u,v)=>String(v-u).repeat(2),'뒤의 수에서 앞의 수를 뺀 값을 두 번 이어 씁니다.']
  }[c];
  if(rules){
    const [s,op,why]=rules;
    const first=c==='l53b'?a:t,second=c==='l50b'?t+b+9:b;
    const examples=(c==='l50b'?[[12,43],[21,65],[25,40]]:[[8,2],[9,4],[11,3]]).map(([u,v])=>u+s+v+'＝'+op(u,v));
    return ask('다음 약속에서 규칙을 찾아 '+first+s+second+'의 값을 구하세요.',op(first,second),why+' '+first+s+second+'＝'+op(first,second)+'입니다.',frame('연산 약속',87,join(3,i=>label(90+i*180,48,examples[i],blue,18))));
  }
  if(c==='l49b'){
    const choose=n%2,goal=choose?t+b+1:t-b-b;
    return ask('8♡2＝4, 9♡3＝3, 6▲2＝9, 7▲4＝12입니다. '+t+'○'+b+'＝'+goal+'에서 ○에 들어갈 기호를 쓰세요.',choose?'▲':'♡','♡는 앞의 수에서 뒤의 수를 두 번 빼고, ▲는 두 수의 합에 1을 더합니다. 각각 계산하면 '+(t-b-b)+', '+(t+b+1)+'입니다.');
  }
  if(c==='l55b'){
    const vals=seq(5+d,i=>(i+n)%3===0?-b:b+1),answer=a+sum(vals);
    const pic=frame('기호에 따라 이동하기',93,label(35,52,a)+join(vals.length,i=>label(92+i*55,52,vals[i]<0?'★':'●',vals[i]<0?red:blue,24))+label(500,52,'?'));
    return ask('●는 '+(b+1)+'을 더하고 ★은 '+b+'를 빼라는 뜻입니다. 왼쪽에서 시작하면 끝에 어떤 수가 옵니까?',answer,a+vals.map(v=>v>0?'＋'+v:'−'+(-v)).join('')+'＝'+answer+'입니다.',pic);
  }
  if(c==='l55a'){
    const first=1+(t%12),second=1+(first+n%9)%12;
    const clock=(x,h,pen)=>line(`M${x} 72l${34*Math.sin(h*Math.PI/6)} ${-34*Math.cos(h*Math.PI/6)}`,pen,3)+dot(x+34*Math.sin(h*Math.PI/6),72-34*Math.cos(h*Math.PI/6),4,pen,'none');
    const pic=frame('두 바늘의 규칙',151,join(4,i=>{
      const x=68+i*134,u=[12,9,7,first][i],v=[3,3,1,second][i];
      return dot(x,72,47,'none','#8a99b8',1)+join(12,k=>dot(x+43*Math.sin(k*Math.PI/6),72-43*Math.cos(k*Math.PI/6),1.4,blue,'none'))+clock(x,u,blue)+clock(x,v,red)+label(x,141,i===3?'□':Math.abs(u-v),blue,19);
    }));
    return ask('두 바늘이 가리키는 시계의 수를 보고 규칙을 찾아 □ 안의 수를 구하세요.',Math.abs(first-second),'두 수 중 큰 수에서 작은 수를 뺍니다. '+Math.max(first,second)+'−'+Math.min(first,second)+'＝'+Math.abs(first-second)+'입니다.',pic);
  }
  if(c==='l54a'){
    const vals=[[1,2],[2,1],[1+n%4,1+d],[1+d,1+Math.floor(n/2)]];
    const num=([u,v])=>10*u+v;
    const pic=frame('칠한 칸과 빈칸',166,vals.map(([u,v],i)=>{
      const x=32+i*125;return join(u+v,j=>rect(x+j%4*24,12+Math.floor(j/4)*24,24,24,j<u?teal:'white',blue,0,1))+label(x+44,125,i<2?num([u,v]):'?',blue,18);
    }).join(''));
    return ask('앞의 두 그림에서 규칙을 찾아 뒤의 두 그림이 나타내는 수의 합을 구하세요.',num(vals[2])+num(vals[3]),'칠한 칸은 십의 자리, 빈칸은 일의 자리입니다. '+num(vals[2])+'＋'+num(vals[3])+'＝'+(num(vals[2])+num(vals[3]))+'입니다.',pic);
  }
  if(c==='l54b'){
    const target=t+2,twice=target*2;
    return ask('원 속 두 수는 (3, 7), (6, 4), ('+b+', ★)입니다. 직사각형 속 두 수는 [12, 24], [24, 48], ['+target+', ●■]입니다. ★, ●, ■에 알맞은 숫자를 차례로 쓰세요.',[10-b,...String(twice)].join(', '),'원 안의 두 수의 합은 10입니다. 직사각형에서 뒤의 수는 앞의 수의 두 배이므로 '+twice+'입니다.');
  }
  if(c==='l52a'){
    const set=[[1,3,8,5],[2,1,9,12],[1,7,6,11],[Math.floor(t/10),t%10,b,t-b]];
    return ask('앞의 네모 두 개와 뒤의 원 두 개의 관계를 찾아 빈칸에 들어갈 수를 구하세요.',t-b,'네모의 숫자를 이어 쓴 두 자리 수는 원 안의 두 수를 더한 값입니다. '+t+'−'+b+'＝'+(t-b)+'입니다.',frame('네모와 원',211,join(4,i=>join(4,j=>{
      const x=152+j*78,y=29+i*50;return (j<2?rect(x-21,y-21,42,42):dot(x,y,21,'white',blue,1))+label(x,y+6,i===3&&j===3?'?':set[i][j],blue,17);
    }))));
  }
  if(c==='l51a'||c==='l50a'){
    const tri=c==='l51a';
    const pic=frame('꼭짓점의 수',154,join(4,i=>{
      const x=69+i*133,j=i===3?a:i+2,k=tri&&i===3?b:j-1;
      return line(`M${x-43} 113L${x} 26L${x+43} 113Z`,'#8eb6cd',1)+label(x,19,j,blue,17)+label(x-42,135,k,blue,17)+label(x+42,135,i===3?'?':tri?j+1:j+2,blue,17)+(tri?label(x,91,j+k+j+1,red,17):'');
    }));
    return ask('그림의 수에서 규칙을 찾아 물음표에 들어갈 수를 쓰세요.',a+(tri?1:2),tri?'세 꼭짓점 수의 합은 가운데 수입니다. '+(a+b+a+1)+'−'+a+'−'+b+'＝'+(a+1)+'입니다.':'위의 수에서 2만큼 커진 수가 오른쪽 아래에 옵니다. '+a+'＋2＝'+(a+2)+'입니다.',pic);
  }
  if(c==='l45a'){
    const digits=seq(9,i=>(i+n)%9+1),idx=[0,1+d,5,8],total=idx.reduce((s,j)=>s+digits[j],0);
    const glyph=(x,y,i)=>{const u=i%3,v=Math.floor(i/3);return (u?line(`M${x-16} ${y-16}v32`):'')+(u<2?line(`M${x+16} ${y-16}v32`):'')+(v?line(`M${x-16} ${y-16}h32`):'')+(v<2?line(`M${x-16} ${y+16}h32`):'')};
    return ask('왼쪽 암호표에서 숫자를 둘러싼 선이 암호입니다. 오른쪽 암호 네 개가 나타내는 수의 합을 구하세요.',total,idx.map(i=>digits[i]).join('＋')+'＝'+total+'입니다.',frame('암호표',182,join(9,i=>label(50+i%3*50,48+Math.floor(i/3)*50,digits[i]))+line('M75 16V166M125 16V166M25 66H175M25 116H175')+idx.map((v,i)=>glyph(242+80*i,91,v)).join('')));
  }
  if(['l46a','l47a','l53a','l100a'].includes(c)){
    const big=a+b,small=b,op=n%2?'+':'−',val=n%2?big+small:big-small;
    if(c==='l100a')return ask('□＋□＝'+big*2+', ○＋○＝'+small*2+'입니다. □, □＋○, □＋○＋○ 다음에 올 식과 값을 쓰세요.','□＋○＋○＋○＝'+(big+3*small),'□는 '+big+', ○는 '+small+'입니다. 원이 하나씩 늘어나므로 네 번째는 '+big+'＋'+small+'×3입니다.');
    const combo=c==='l47a',inside=c==='l53a';
    return ask('□＋□＝'+big*2+', ○＋○＝'+small*2+'입니다. '+(inside?'네모 안에 원을 넣으면 바깥 수에서 안쪽 수를 뺍니다. 아래 모양의 값을 구하세요.':combo?'□ △ ○＝'+val+'에서 △에 ＋와 − 중 알맞은 기호를 쓰세요.':'□ '+op+' ○의 값을 구하세요.'),inside?a:combo?op:val,'□는 '+big+', ○는 '+small+'입니다. '+big+(inside?'−':op)+small+'＝'+(inside?a:val)+'입니다.',inside?frame('겹친 모양',112,rect(220,6,100,100)+dot(270,56,35,'none',blue)):'');
  }
}
export function mathPractice(c,n,d,ask){
  if(/^l(2|3[01]|96a|97a)/.test(c))return parity(c,n,d,ask);
  if(/^l(4[5-9]|5[0-5]|100|101)/.test(c)&&c!=='l49a'&&c!=='l51b'&&c!=='l101b')return rules(c,n,d,ask);
}
