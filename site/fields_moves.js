import {frame,label,dot,line,rect,segments,match} from './fields_figures.js';
import {nativeFigure} from './fields_native.js';
import {entries} from './fields_full_data.js';
const range=n=>Array.from({length:n},(_,i)=>i),join=(n,f)=>range(n).map(f).join('');
const blue='#1853a3',red='#ba2340',gold='#ffce61';
const cross=(x,y,r)=>line(`M${x-r} ${y-r}l${2*r} ${2*r}m0 ${-2*r}l${-2*r} ${2*r}`,red,2.6);
const circle=(x,y,r)=>dot(x,y,r,'none',blue,2.4);
const money=[10,50,100,500];
const sum=a=>a.reduce((x,y)=>x+y,0);
function coinGrid(code,n,d,ask){
  const m=code==='m83a'?2:3,arr=[],left=money.slice();
  let k=(n*7+d*13)%24;
  for(let i=0;i<m*m;i++){
    if(!left.length)left.push(...money);
    const index=k%left.length;
    arr.push(left.splice(index,1)[0]);
    k=Math.floor(k/(left.length+1))+m*n+d;
  }
  const row=range(m).map(i=>sum(arr.slice(i*m,(i+1)*m)));
  const col=range(m).map(i=>sum(range(m).map(j=>arr[i+j*m])));
  const hints=new Set([...(d===0?[0]:[]),...(m===3?[1,3,8]:[])]),work=[];
  function count(i){
    if(i===m*m)return 1;
    const x=i%m,y=Math.floor(i/m);
    let total=0;
    for(const v of hints.has(i)?[arr[i]]:money){
      if(m===2&&work.slice(0,i).includes(v))continue;
      const a=sum(work.slice(y*m,i))+v,b=sum(range(y).map(j=>work[j*m+x]))+v;
      if(x===m-1?a!==row[y]:a>=row[y])continue;
      if(y===m-1?b!==col[x]:b>=col[x])continue;
      work[i]=v;total+=count(i+1);if(total>1)break;
    }
    return total;
  }
  while(count(0)>1)hints.add(range(m*m).find(i=>!hints.has(i)));
  const visual=sol=>frame('동전의 금액 맞추기',(m+1)*61+8,join(m*m,i=>{
    const x=270-36*m+i%m*72,y=5+Math.floor(i/m)*60;
    return rect(x,y,72,60,'#f7fbff','#9cb7c9',0)+(sol||hints.has(i)?label(x+36,y+37,arr[i],hints.has(i)?blue:red,19):'');
  })+join(m,i=>label(309+m*36,42+i*60,row[i],blue,18)+label(306-m*36+i*72,42+m*60,col[i],blue,18)));
  return ask('10원, 50원, 100원, 500원짜리 동전을 '+(m===2?'각각 한 번씩':'여러 번 써도 됩니다. 한 칸에 하나씩')+' 놓아 가로와 세로의 합을 맞추세요.'+(d===2?' 대각선 두 줄의 금액도 각각 구하세요.':''),
    range(m).map(i=>arr.slice(i*m,i*m+m).join(', ')).join(' / ')+(d===2?' · '+[sum(range(m).map(i=>arr[i*(m+1)])),sum(range(m).map(i=>arr[(i+1)*(m-1)]))].join('원, ')+'원':''),
    '큰 금액이 들어가는 줄을 먼저 찾고 남은 금액은 뺄셈으로 구합니다. '+range(m).map(i=>arr.slice(i*m,i*m+m).join('＋')+'＝'+row[i]).join(', ')+'입니다. 세로로 더해도 '+col.join(', ')+'원이 됩니다.',visual(false),visual(true));
}
function flipTriangle(c,n,d,ask){
  const m=(c==='m83b'?3:4)+d+Math.floor(n/2),flip=n%2?-1:1;
  const dots=sign=>range(m).flatMap(i=>range(i+1).map(j=>[2*j-i,i*sign]));
  const src=dots(1),start=new Set(src.map(String));
  let keep=-1,best;
  for(let x=-m;x<=m;x++)for(let y=0;y<=2*m;y++){
    const to=dots(-1).map(([a,b])=>[a+x,b+y]);
    const k=to.filter(z=>start.has(String(z))).length;
    if(k>keep){keep=k;best=to}
  }
  const target=new Set(best.map(String)),moved=src.filter(z=>!target.has(String(z))),added=best.filter(z=>!start.has(String(z)));
  const low=Math.min(0,...best.map(z=>z[1])),high=Math.max(m-1,...best.map(z=>z[1]));
  const step=Math.min(23,112/m,116/(high-low+1)),r=step*.91;
  const point=([a,b])=>[137+a*step,134+(b-(low+high)/2)*step*1.732*flip];
  const moneyAt=(z,x)=>{const [u,v]=point(z);return dot(x+u,v,r,gold,'#ac7316',1.3)+dot(x+u,v,r*.65,'none','#dc9424',1)};
  const base=src.map(z=>moneyAt(z,0)).join('')+label(270,138,'→')+best.map(z=>moneyAt(z,266)).join('');
  const marks=moved.map(z=>cross(...point(z),r*.75)).join('')+added.map(z=>circle(...point(z),r)).join('');
  return ask((c==='m83b'?'왼쪽 동전 ':'왼쪽의 금화 ')+src.length+'개로 오른쪽처럼 삼각형을 뒤집으려고 합니다. '+(!d?'동전 '+moved.length+'개를 옮깁니다. ':'동전을 가장 적게 옮기세요. ')+'옮길 동전에 ×표 하세요.'+(d===2?' 옮길 곳에는 ○표 하세요.':''),
    moved.length+'개','두 삼각형을 포개어 같은 자리에 있는 동전을 가장 많이 남깁니다. '+keep+'개를 남기고 '+src.length+'−'+keep+'＝'+moved.length+'개를 옮깁니다.',frame('삼각형 뒤집기',268,base),frame('옮길 동전과 빈자리',268,base,marks));
}
function sticks(c,n,d,ask){
  const add=c==='l10a',move=c==='l11a',counts=c==='l14a';
  if(add||move||counts){
    const choices=range(10).map(i=>[i,range(10).filter(j=>{
      const gained=[...segments[j]].filter(t=>!segments[i].includes(t)).length;
      const lost=[...segments[i]].filter(t=>!segments[j].includes(t)).length;
      return counts?lost===gained:gained===1&&lost===Number(move);
    })]).filter(t=>t[1].length);
    const [a,answers]=choices[n%choices.length],len=segments[a].length;
    const operation=move?'한 개를 옮겨':add?'한 개를 더하여':'딱 '+len+'개로';
    const question=counts?'성냥개비 '+len+'개로 만들 수 있는 한 자리 숫자를 모두 쓰세요.':'그림의 숫자에서 성냥개비 '+operation+' 만들 수 있는 다른 숫자를 모두 쓰세요.';
    const target=(n+1)%10;
    const guide=d===0?' 0부터 9까지 차례로 살펴보세요.':d===2?' 그중 '+target+'보다 큰 숫자는 몇 개입니까?':'';
    const display=counts?join(len,i=>line(`M${270+(i-(len-1)/2)*40} 22v60`,'#b96e30',6)):match(256,15,a);
    return ask(question+guide,answers.join(', ')+(d===2?' / '+answers.filter(x=>x>target).length+'개':''),'가로와 세로 막대를 세고, '+(counts?'막대가 '+len+'개인 숫자만 고릅니다.':move?'한 곳을 비우고 한 곳을 채운 숫자를 찾습니다.':'원래 막대를 모두 둔 채 한 곳만 채웁니다.'),frame('숫자 만들기',110,display),frame('만들 수 있는 숫자',110,answers.map((v,i)=>match(256+80*(i-(answers.length-1)/2),15,v)).join('')));
  }
  if(c==='l18b'){
    const triples=[];
    for(let a=0;a<8;a++)for(let b=a+1;b<9;b++)for(let j=b+1;j<10;j++){
      const nums=[a,b,j];triples.push([nums,sum(nums),sum(nums.map(x=>segments[x].length))]);
    }
    const [abc,total,size]=triples.filter(([abc,t,s])=>triples.filter(([,x,y])=>t===x&&s===y).length===1)[n+d*5];
    return ask(`성냥개비 ${size}개로 서로 다른 한 자리 수 세 개를 만들었습니다. 세 수의 합은 ${total}입니다. ${!d?'가장 작은 수는 '+abc[0]+'입니다. ':''}세 수를 모두 구하세요.${d===2?' 가장 큰 수와 가장 작은 수의 차도 구하세요.':''}`,abc.join(', ')+(d===2?' / '+(abc[2]-abc[0]):''),abc.map(i=>segments[i].length).join('＋')+'＝'+size+'이고 '+abc.join('＋')+'＝'+total+'입니다.',frame('세 자리',108,join(3,i=>rect(142+i*95,6,68,94))),frame('세 숫자',108,join(3,i=>match(162+i*95,16,abc[i]))));
  }
}
export function movePractice(code,n,d,ask){
  if(['m86a','m90a'].includes(code)){
    const six=code==='m90a',len=six?6:3,b=six?[50,100][n%2]:money[1+n%3];
    const vals=six?[b,10,b===50?100:50,b,500,b]:[10,b,b];
    const at=i=>vals[(i+Math.floor(n/(six?2:3))+d)%len];
    const points=six?[[270,43],[222,127],[318,127],[174,211],[270,211],[366,211]]:[[170,45],[270,45],[370,45]];
    const pic=sol=>frame('동전의 자리',six?255:90,points.map(([x,y],i)=>dot(x,y,38,at(i)===10?'#ffddba':'#f2f6fa',six&&at(i)===500?red:at(i)===b?blue:'#8e9fb3',3)+label(x,y+7,sol||!d&&at(i)===10?at(i):'',blue,20)).join(''));
    const total=sum(vals);
    return ask('10원, 50원, 100원, 500원짜리 동전 중 '+len+'개를 놓으니 모두 '+total+'원입니다. 살구색 칸에는 10원짜리, 파란 테두리에는 같은 금액의 동전을 놓습니다. '+(six?'네 종류를 모두 쓰고 빨간 테두리에 가장 큰 금액을 놓습니다. ':'')+'각 칸에 금액을 쓰세요.'+(d===2?' 파란 테두리의 금액을 모두 더하면 얼마입니까?':''),range(len).map(at).join(', ')+(d===2?' / '+(six?3:2)*b+'원':''),six?'네 종류를 하나씩 놓으면 660원입니다. 남은 '+(total-660)+'원은 파란 칸 두 곳의 금액이므로 한 개는 '+b+'원입니다.':'10원을 빼면 '+(total-10)+'원입니다. 같은 금액 두 개이므로 한 개는 '+b+'원입니다.',pic(false),pic(true));
  }
  if(code==='m85b'||code==='m89b'){
    const tri=code==='m89b',m=2+Math.floor(n/2)+d,k=tri?2:m+n%2;
    const size=tri?98:Math.min(60,210/k),added=m*(k-1)+k*(m-1);
    const stick=([x,y],[u,v],pen)=>line(`M${x} ${y}L${u} ${v}`,pen?blue:'#c0844b',4)+dot(x,y,3.8,pen?blue:'#ae3528','none');
    const A=[270,22],B=[172,192],C=[368,192],mid=(p,q)=>p.map((x,i)=>(x+q[i])/2);
    const points=[A,mid(A,B),B,mid(B,C),C,mid(C,A)],turn=n%4*90;
    const pic=sol=>{
      if(tri){
        const given=(d===0?4:d===1?2:1)+Number(n>=4);
        const body=join(6,i=>i<given||sol?stick(points[i],points[(i+1)%6],i>=given):'')+(sol?join(3,i=>stick(points[2*i+1],points[(2*i+3)%6],true)):'');
        return frame('보태어 삼각형 만들기',256,`<g transform="rotate(${turn} 270 128)">${body}</g>`);
      }
      const pt=(x,y)=>[270+(x-k/2)*size,14+y*size];
      return frame('성냥개비로 나누기',28+m*size,join(m+1,j=>j===0||j===m||sol?join(k,i=>stick(pt(i,j),pt(i+1,j),j>0&&j<m)):'')+join(k+1,i=>i===0||i===k||sol?join(m,j=>stick(pt(i,j),pt(i,j+1),i>0&&i<k)):''));
    };
    if(tri)return ask('그림에 성냥개비를 더 놓아 모두 9개로 크고 작은 삼각형 5개를 만드세요.'+(!d?' 큰 삼각형의 한 변에 두 개씩 놓습니다.':d===2?' 더 놓은 개수도 쓰세요.':''),'풀이 그림 참고'+(d===2?' / '+(8-Number(n>=4))+'개':''),'바깥에 6개를 놓고 각 변의 가운데를 3개로 이으면 작은 삼각형 4개와 큰 삼각형 1개가 됩니다.',pic(false),pic(true));
    return ask('그림의 테두리 안에 성냥개비를 '+(d===2?'':added+'개 ')+'더 놓아 크기가 같은 정사각형 '+m*k+'칸으로 나누세요.'+(d===2?' 더 놓은 개수도 구하세요.':!d?' 한 칸의 한 변은 성냥개비 한 개 길이입니다.':''),'풀이 그림 참고 / '+added+'개','가로로 '+k+'개씩 '+(m-1)+'줄, 세로로 '+m+'개씩 '+(k-1)+'줄을 더 놓습니다.',pic(false),pic(true));
  }
  if(['m83a' ,'m106a'].includes(code))return coinGrid(code,n,d,ask);
  if(['m83b','m86b'].includes(code))return flipTriangle(code,n,d,ask);
  if(['l10a','l11a','l14a','l18b'].includes(code))return sticks(code,n,d,ask);
  if(code==='m89a'||code==='m106b'){
    const m=(code==='m89a'?4:3)+d+Math.floor(n/2),side=Math.min(31,246/m),r=side*.43;
    const count=Math.floor(m*m/4);
    const draw=sol=>frame('동전을 옮겨 각 줄 맞추기',m*side+12,join(m,i=>{
      const k=n%2?m-1-i:i;
      const start=Math.floor((2*k+1-m)/2),y0=(i+.5)*side+6;
      return (sol?join(m,j=>j+start<0||j+start>=2*k+1?circle(270+(start+j-k)*side,y0,r):''):'')+join(2*k+1,j=>{
        const x=270+(j-k)*side,y=(i+.5)*side+6;
        return dot(x,y,r,gold,'#af7511',1.25)+(sol&&(j<Math.floor((2*k+1-m)/2)||j>=Math.floor((2*k+1-m)/2)+m)?cross(x,y,r*.7):'');
      });
    }));
    return ask(code==='m106b'?`금화 ${m*m}개 중 ${count}개를 옮겨 가로와 세로가 ${m}개씩인 정사각형을 만드세요. 옮길 금화에 ×표, 옮길 곳에 ○표 하세요.`:`동전 ${m*m}개를 가장 적게 옮겨 가로와 세로가 ${m}개씩인 정사각형을 만들려고 합니다. ${!d?'한 줄에 '+m+'개씩 놓으세요. ':''}옮길 동전은 몇 개입니까?${d===2?' 어느 줄에서 몇 개씩 옮기는지도 쓰세요.':''}`,count+'개','각 줄에 '+m+'개씩 놓습니다. '+range(m).map(i=>n%2?2*(m-1-i)+1:2*i+1).map(v=>Math.max(0,v-m)).filter(Boolean).join('＋')+'＝'+count+'개를 옮깁니다.',draw(false),draw(true));
  }
}

const turnCodes=new Set('m84a m85a m85b m87a m87b m88a m88b m89b m90b m91a m91b m107a m107b'.split(' '));
export function turnPractice(code,n,d,ask){
  if(!turnCodes.has(code))return;
  const row=entries[code],[[tag,w,h]]=row.fig;
  const [base,ink]=nativeFigure(tag,3,0,0,1);
  // A rigid motion of both the sticks and the solution preserves joins and lengths.
  // Exclude the unchanged book pose. In the reverse task pupils identify
  // the fixed pieces by eliminating the pieces marked on the solution.
  if(n%8===3)return null;
  const fixed=n>=8;
  if(n>=16)return null;
  const angles=[180,0,180,0,90,-90,90,-90],a=angles[n%8],mirror=n%4<2?-1:1;
  const off=code==='m91b'?25:0,extra=off*2;
  const portrait=Math.abs(a)===90,ww=(portrait?h:w+extra)+20,hh=(portrait?w+extra:h)+20;
  const mat=`translate(${ww/2} ${hh/2}) rotate(${a}) scale(${mirror} 1) translate(${-w/2} ${-h/2})`;
  const place=s=>`<g transform="${mat}">${s}</g>`;
  const hasTarget=['m84a','m85a','m87a','m88a','m107a','m107b','m91a'].includes(code);
  if(!hasTarget){
    const [hint,why,extra,value]={
      m87b:['한쪽 가장자리부터 살펴보세요.','×표 한 과자 세 개를 빼면 같은 크기의 삼각형 네 개가 남습니다.','남은 삼각형의 변을 각각 세어 모두 더하면 몇 개입니까?',12],
      m88b:['가장 큰 사각형을 남겨 보세요.','테두리를 남기고 안쪽에서 서로 만나는 두 개만 남기면 작은 사각형 한 개가 완성됩니다.','남은 작은 사각형과 큰 사각형의 한 변은 각각 성냥개비 몇 개 길이입니까?','1개, 2'],
      m90b:['가운데 의자의 등받이를 살펴보세요.','두 의자 중 탁자에 가까운 의자의 등받이와 같은 선에 놓인 다리, 탁자 윗면의 막대 한 개를 옮기면 가운데가 탁자입니다.','옮기기 전과 뒤의 의자 수를 더하면 몇 개입니까?',4],
      m91b:['가로와 세로뿐 아니라 비스듬한 줄도 살펴보세요.','○에 금화를 놓으면 가로, 세로, 비스듬한 줄에 네 개씩 놓입니다. 세 모서리의 금화를 두 줄에서 함께 셉니다.','두 줄에 함께 놓인 금화는 몇 개입니까?',3]
    }[code];
    const check=d===2?({m87b:' 네 삼각형의 변을 각각 세면 4×3＝12개입니다.',m88b:' 작은 정사각형의 한 변은 막대 1개, 큰 정사각형은 2개입니다.',m90b:' 의자는 전과 후에 두 개씩이므로 2＋2＝4개입니다.',m91b:' 두 줄이 만나는 꼭짓점은 세 곳입니다.'})[code]:'';
    if(fixed){
      const action=code==='m91b'?'옮기지 않은 금화 8개를 모두 표시하세요.':code==='m87b'?'먹지 않고 남긴 빼빼로를 모두 표시하세요.':code==='m88b'?'없애지 않고 남긴 막대를 모두 표시하세요.':'옮기지 않은 막대를 모두 표시하세요.';
      const stem=row.prompt.split('. ').slice(0,-1).join('. ')+'. ';
      return ask(stem+action+(!d?' '+hint:d===2?' '+extra:''),'풀이에서 ×표가 없는 원래 자리'+(d===2?' / '+value+'개':''),why+check+' 처음 그림에서 ×표가 없는 것을 고릅니다.',frame(row.title,hh,place(base),'',ww),frame(row.title,hh,place(base),place(ink),ww));
    }
    return ask(row.prompt+(!d?' '+hint:d===2?' '+extra:''),'풀이 그림 참고'+(d===2?' / '+value+'개':''),why+check,frame(row.title,hh,place(base),'',ww),frame(row.title,hh,place(base),place(ink),ww));
  }
  const loc=portrait?(a*mirror>0?'위':'아래'):(mirror*(a? -1:1)>0?'왼쪽':'오른쪽');
  const other={위:'아래',아래:'위',왼쪽:'오른쪽',오른쪽:'왼쪽'}[loc];
  const which=code==='m91a'?'삼각형과 성냥개비가 있는 그림':loc+' 그림';
  const goal={m84a:'집의 방향을 바꾸세요.',m85a:'꼭짓점만 맞닿는 같은 크기의 삼각형 3개를 만드세요.',m87a:'물고기의 방향을 바꾸세요.',m88a:'의자의 방향을 바꾸세요.',m107a:'큰 삼각형 하나를 만드세요.',m107b:'큰 정사각형 하나를 만드세요.',m91a:'크고 작은 삼각형이 8개가 되도록 놓으세요.'}[code];
  const count=({m87a:3,m107b:4,m91a:3})[code]||2;
  const build=['m107a','m107b','m91a'].includes(code);
  const prompt=which+'에서 성냥개비 '+count+'개를 '+(code==='m91a'?'더하여 ':'옮겨 ')+(build?'':other+' 그림처럼 ')+goal+(build?' 빈칸에 완성한 모양을 그리세요.':' 옮길 성냥개비에 ×표 하세요.');
  const hint=code==='m91a'?'삼각형 두 개를 겹쳐 보세요.':build?'한 변에 성냥개비가 두 개씩 옵니다.':'두 그림의 같은 부분부터 찾아보세요.';
  const key=code==='m91a'?'작은 삼각형 6개와 큰 삼각형 2개로 모두 8개입니다.':build?'바깥쪽 변을 남기고 안쪽 막대를 빈 변으로 옮깁니다.':'두 그림을 포개면 서로 다른 막대가 보입니다. ×표 한 막대를 빠진 곳으로 옮깁니다.';
  const total={m84a:10,m85a:9,m87a:8,m88a:10,m107a:6,m107b:8,m91a:3}[code];
  if(fixed){
    const reverse=code==='m91a'?'완성한 그림에서 처음부터 있던 삼각형에 색을 칠하세요.':'처음 그림에서 옮기지 않는 성냥개비를 모두 표시하세요.';
    const stem=prompt.slice(0,prompt.indexOf('.')+1);
    return ask(stem+' '+reverse+(d===0?' '+hint:d===2?' 그렇게 표시한 까닭도 쓰세요.':''),
      code==='m91a'?'처음 삼각형의 세 변':'×표가 없는 원래 막대 '+(total-count)+'개',key+(code==='m91a'?' 서로 반대 방향인 두 삼각형 중 처음과 방향이 같은 것을 고릅니다.':' '+total+'개 중 '+count+'개를 옮기므로 '+(total-count)+'개를 그대로 둡니다.'),
      frame(row.title,hh,place(base),'',ww),frame(row.title,hh,place(base),place(ink),ww));
  }
  const more=code==='m91a'?'작은 삼각형은 몇 개인지도 쓰세요.':'제자리에 남는 성냥개비는 몇 개인지도 쓰세요.';
  return ask(prompt+(d===0?' '+hint:d===2?' '+more:''),'풀이 그림 참고'+(d===2?' · '+(code==='m91a'?6:total-count)+'개':''),key+(d===2&&code!=='m91a'?' '+total+'−'+count+'＝'+(total-count)+'개가 남습니다.':''),frame(row.title,hh,place(base),'',ww),frame(row.title,hh,place(base),place(ink),ww));
}
