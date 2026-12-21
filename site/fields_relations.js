import {frame,line,rect,dot,label,shape} from './fields_figures.js';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),join=(n,f)=>seq(n,f).join('');
const blue='#1b508e',red='#bc2345',teal='#177e70',signs='㉠㉡㉢㉣㉤㉥';
const shift=(a,i)=>a.slice(i%a.length).concat(a.slice(0,i%a.length));
const kinds=[0,3,4,5,10],words=['원','삼각형','사각형','오각형','별'];
function relation(c,n,d,ask){
  const a=n%5,b=(a+d+1)%5;
  const pairs=[
    [['병원','의사'],['학교','선생님'],['소방서','소방관'],['경찰서','경찰관']],
    [['손','장갑'],['발','양말'],['머리','모자'],['눈','안경']],
    [['소','송아지'],['개','강아지'],['말','망아지'],['닭','병아리']],
    [['꿀벌','꿀'],['젖소','우유'],['닭','달걀'],['누에','비단']],
    [['자동차','바퀴'],['꽃','꽃잎'],['손','손가락'],['나무','나뭇가지']]
  ];
  if(['u83a','u85b','u86b','u107a'].includes(c)){
    const offset=n+d,cat={u83a:0,u85b:1,u86b:2,u107a:3}[c];
    const rows=shift(pairs[cat],offset),take=2+Number(d===2);
    // Keep the example pair fixed while varying the relation to complete.
    rows.splice(1,3,...shift(rows.slice(1),Math.floor(n/4)));
    const pic=sol=>frame('낱말 사이의 관계',take*70+8,join(take,i=>rect(86,7+70*i,146,55)+rect(310,7+70*i,146,55)+label(271,41+70*i,'→')+label(159,41+70*i,rows[i][0])+label(383,41+70*i,i===0||sol?rows[i][1]:'?',i?red:blue)));
    return ask('첫째 줄과 같은 관계가 되도록 물음표에 알맞은 낱말을 쓰세요.',rows.slice(1,take).map(p=>p[1]).join(', '),['일하는 장소와 사람','몸의 부분과 거기에 착용하는 물건','동물과 그 새끼','동물과 그 동물에게서 얻는 것','전체와 그 일부분'][cat]+'의 관계입니다.',pic(false),pic(true));
  }
  if(['u86a','u81a','u106a'].includes(c)){
    const categories=['과일','동물','학용품','악기','탈것'],sets=[['사과','배','포도','수박','복숭아'],['사자','곰','다람쥐','기린','고래'],['연필','필통','자','공책','지우개'],['피아노','바이올린','북','기타','나팔'],['버스','기차','자동차','자전거','비행기']];
    const len=3+d,idx=(n+Math.floor(n/5))%len,out=sets[b][(n+Math.floor(n/5))%5],row=shift(sets[a],n).slice(0,len);
    row[idx]=out;
    if(c==='u81a')return ask(sets[a][0]+', '+sets[a][1]+'은 ‘나리’이고 '+sets[b][0]+', '+sets[b][1]+'은 ‘나리’가 아닙니다. '+sets[n%2?a:b][3]+'도 나리입니까?',n%2?'예':'아니요','‘나리’는 '+categories[a]+'에 붙인 이름입니다.');
    if(c==='u106a')return ask('분류가 잘못된 짝을 찾으세요. '+row.map((v,i)=>signs[i]+' '+categories[a]+'과 '+v).join('　'),signs[idx],out+'의 분류는 '+categories[b]+'입니다.');
    return ask('나머지와 종류가 다른 낱말을 쓰세요.',out,'나머지는 모두 '+categories[a]+'입니다.',frame('낱말 카드',84,row.map((v,i)=>label(270+100*(i-(len-1)/2),47,v,blue,18)).join('')));
  }
  if(['u87b','u90a','u89a'].includes(c)){
    const count=4+d,idx=n%count,offset=Math.floor(n/count),curves=c==='u89a',overlap=c==='u90a';
    const pic=frame('다른 모양 찾기',128,join(count,i=>{
      const x=270+(i-(count-1)/2)*87;
      return (overlap?dot(x-10,46,23,'none',blue)+rect(x-6,20,40,48,'none',teal,0)+shape(x+(i===idx?30:0),51,3,'none',14):
        i===idx?curves?dot(x,49,25,'none',red):line(`M${x-26} 76h54l-12 -52h-41Z`,blue,2):
        shape(x,48,curves?[3,4,5,6][(i+offset)%4]:kinds[(i+offset)%5],'#d3edff',27))+label(x,110,signs[i],blue,16);
    }));
    return ask(curves?'곡선이 들어 있는 모양을 찾으세요.':overlap?'세 도형이 한꺼번에 겹치는 부분이 없는 그림을 찾으세요.':'반으로 접어서 양쪽이 딱 겹치게 할 수 없는 모양을 찾으세요.',signs[idx],curves?'원에는 굽은 선이 있고 나머지는 곧은 선으로만 되어 있습니다.':overlap?'세모가 원과 네모의 공통 부분에서 벗어나 있습니다.':'기울어진 사각형은 어느 쪽으로 접어도 양쪽이 딱 맞지 않습니다.',pic);
  }
  if(c==='u91a'||c==='u82a'){
    const counts=shift([2,3,4],n),order=shift([0,1,2],1+n%2);
    const pic=sol=>frame('같은 관계 잇기',203,join(3,i=>{
      const y=36+i*65;
      return join(counts[i],k=>shape(48+k*42,y,kinds[a],gold,16))+(c==='u91a'?label(395,y+7,counts[order[i]],teal,23):join(counts[order[i]],k=>shape(349+k*42,y,kinds[b],teal,16)))+
        (sol?line(`M206 ${y}L310 ${36+65*order.indexOf(i)}`,red,2):'');
    }));
    return ask(c==='u91a'?'왼쪽 그림을 알맞은 수와 이으세요.':'모양은 달라도 개수가 같은 묶음끼리 선으로 이으세요.',counts.map((v,i)=>(i+1)+'번째 → '+(order.indexOf(i)+1)+'번째').join(', '),'왼쪽은 위에서부터 '+counts.join(', ')+'개입니다. 오른쪽에서도 하나씩 세어 맞춥니다.',pic(false),pic(true));
  }
  const mode=({u84a:'pair',u89b:'twice',u106b:'inside',u107b:'color',u88b:'half',u90b:'grow',u91b:'cut',u85a:'pair'})[c];
  if(!mode)return;
  const count=mode==='twice'?2+n%2:1;
  const pic=sol=>frame('가로와 세로의 관계',222,join(4,i=>{
    const x=195+i%2*150,y=58+Math.floor(i/2)*106,change=i%2,type=i<2?a:b;
    const base=rect(x-74,y-52,148,104,'white','#7395b3',0,1);
    if(!sol&&i===3)return base+label(x,y+8,'?');
    const color=mode==='color'&&change?'#f69c45':blue;
    if(mode==='grow'){const w=(13+n%10)*(change?2:1),h=(i<2?15:32)+d*3;return base+rect(x-w,y-h,2*w,2*h,'#f4fcff',blue,0);}
    if(mode==='cut'||mode==='half'){
      const r=24+n%8;
      return base+(i<2?line(`M${x} ${y-r}a${r} ${r} 0 1 0 0 ${2*r}`+(change?'Z':`a${r} ${r} 0 1 0 0 ${-2*r}`),blue,2):rect(x-r,y-r,change?r:2*r,r*2,'none',blue,0));
    }
    if(mode==='inside')return base+shape(x,y,kinds[type],'none',37)+(change?shape(x,y,kinds[type],gold,16):'');
    const len=count*(change&&mode!=='color'?2:1);
    return base+join(len,j=>shape(x+37*(j%count-(count-1)/2),y+37*(Math.floor(j/count)-(len/count-1)/2),kinds[type],color,15));
  }));
  if(c==='u85a'){
    const choices=shift([1,2,3],n);
    const options=frame('보기',330,pic(false).replace(/^<svg[^>]*>|<\/svg>$/g,'')+join(3,i=>label(166+i*104,316,signs[i],blue,16)+join(choices[i],k=>shape(166+i*104,259+25*(k-(choices[i]-1)/2),kinds[b],blue,11))));
    return ask('위 가로줄의 규칙에 맞게 물음표에 들어갈 그림의 기호를 쓰세요.',signs[choices.indexOf(2)],'같은 모양 두 개를 위아래로 놓은 것을 고릅니다.',options,pic(true));
  }
  return ask(c==='u91b'?'윗줄에서 동그라미가 바뀐 규칙을 찾아 아랫줄에 적용하세요.':'위 가로줄과 같은 관계가 되도록 오른쪽 아래에 알맞은 모양을 그리세요.','풀이 그림 참고',({pair:'같은 모양을 위아래로 두 개 놓습니다.',twice:'한 줄을 아래에 한 번 더 그립니다.',inside:'바깥과 같은 모양을 작게 그려 넣습니다.',color:'모양은 그대로 두고 색만 주황색으로 바꿉니다.',half:'왼쪽 절반만 남깁니다.',cut:'왼쪽 절반만 남깁니다.',grow:'높이는 그대로 두고 가로만 두 배로 늘립니다.'})[mode],pic(false),pic(true));
}
const gold='#ffcb4d';
function topology(c,n,d,ask){
  if(['m24a','m25a','m25b','m26b','m27a','m27b','m28b','m97a','m97b'].includes(c)){
    const len=5+d,letters='가나다라마바사',multi=['m25b','m26b','m97b'].includes(c);
    const sides=shift([0,1,2],n),k=c==='m25a'?1:c==='m28b'?0:c==='m27b'||c==='m27a'?n%2:n%3;
    const fig=sol=>frame('점에서 만나는 선',multi?226:265,join(multi?3:1,z=>{
      const radius=multi?66:101,cx=multi?91+z*179:270,cy=multi?95:132;
      const pt=seq(len,i=>[cx+radius*Math.sin(i*2*Math.PI/len+n*.09),cy-radius*Math.cos(i*2*Math.PI/len+n*.09)]);
      const cnt=multi?sides[z]:k;
      const seg=(i,j,col)=>line('M'+pt[i].join(' ')+'L'+pt[j].join(' '),col,2.3);
      return join(len,i=>seg(i,(i+1)%len,blue))+join(cnt,i=>seg(i,i+2,blue))+(sol&&c==='m28b'?seg(0,2,red):'')+join(len,i=>{
        const mark=sol&&(c==='m28b'?i===0||i===2:cnt===1?i===0||i===2:cnt===2?i<4:c==='m27b');
        return dot(...pt[i],multi?7:16,mark?'#ffe0ac':'white',mark?red:blue,1.5)+(multi?'':label(pt[i][0],pt[i][1]+6,letters[i],blue,16));
      })+(multi?label(cx,206,signs[z],blue):'');
    }));
    const possible=c==='m26b';
    const task={m24a:'홀수점과 짝수점은 각각 몇 개입니까? 한붓그리기가 되는지도 쓰세요.',m97a:'홀수점과 짝수점의 개수를 차례로 쓰세요.',m25a:'가에서 출발하여 한붓그리기를 하면 어느 점에서 끝납니까?',m27a:'한붓그리기를 할 때 처음 점에서 끝낼 수 있습니까?',m27b:'한붓그리기를 시작할 수 있는 점을 모두 쓰세요.',m28b:'선 하나를 더 그어 시작점과 끝점이 다르게 한붓그리기를 할 수 있도록 만드세요.',m97b:'한붓그리기가 안 되는 그림에 ×표 하세요.',m25b:'한붓그리기가 불가능한 그림의 기호를 쓰세요.',m26b:'한붓그리기가 가능한 그림을 모두 찾으세요.'};
    const result={m25a:'다',m27a:k?'아니요':'예',m27b:k?'가, 다':letters.slice(0,len).split('').join(', '),m28b:'가와 다 잇기'};
    const ans=multi?sides.flatMap((v,i)=>possible===(v<2)?[signs[i]]:[]).join(', '):result[c]||2*k+'개, '+(len-2*k)+'개'+(c==='m24a'?k<2?' / 가능':' / 불가능':'');
    return ask('점이 없는 교차점은 곧장 지나갑니다. '+task[c],ans,(multi?'왼쪽부터 홀수점이 '+sides.map(i=>2*i).join(', ')+'개입니다. ':c==='m28b'?'가와 다를 이으면 그 두 점만 홀수점이 됩니다. ':'홀수점이 '+2*k+'개입니다. ')+'홀수점이 없으면 출발점으로 돌아오고, 두 개면 그 두 점에서 시작하고 끝납니다. 네 개면 한 번에 그릴 수 없습니다.',fig(false),fig(true));
  }
  if(['m22a' ,'m23b','m96a','m28a','m26a'].includes(c)){
    if(c==='m23b'||c==='m96a'){
      const left=shift(['C','O','T'],n),right=shift(c==='m96a'?['ㄷ','ㅁ','ㅜ']:['∪','△','Y'],1+Math.floor(n/3)%2),types=['C','O','T'];
      const to=left.map(t=>right.indexOf((c==='m96a'?['ㄷ','ㅁ','ㅜ']:['∪','△','Y'])[types.indexOf(t)]));
      const fig=sol=>frame('연결 상태 짝짓기',214,join(3,i=>label(136,49+i*66,left[i],blue,29)+label(404,49+i*66,right[i],teal,29)),sol?join(3,i=>line(`M171 ${39+i*66}L369 ${39+to[i]*66}`,red,2)):'');
      return ask('휘거나 펴서 같은 모양이 되는 것끼리 선으로 이으세요.',left.map((v,i)=>v+' → '+right[to[i]]).join(', '),'끝이 두 곳인 선, 끝이 없는 고리, 세 갈래로 나뉜 선을 구별합니다.',fig(false),fig(true));
    }
    if(c==='m26a'){
      const types=shift([0,1,2,3],n),angle=12*Math.floor(n/4);
      const pic=sol=>frame('고무줄과 가로줄 하나',153,join(5,i=>{
        const k=i?types[i-1]:0,x=i*105+60;
        const path=['M-32 -32H32V32H-32Z M-32 0H32','M-31 -31H31V31H-31Z','M-32 -32L32 32M-32 32L32 -32','M-32 32V-32H32V32'][k];
        return (i?`<g transform="translate(${x} 61) rotate(${angle})">${line(path,blue,2)}</g>`:dot(x,61,35,'none',teal,2)+line(`M${x} 26v70`,teal,2))+label(x,139,i?signs[i-1]:'보기',blue,16)+(sol&&i&&k===0?dot(x,61,49,'none',red,2):'');
      }));
      return ask('보기의 고무줄을 자르거나 붙이지 않고 바꾸어 만들 수 있는 모양을 고르세요.',signs[types.indexOf(0)],'고리 안쪽을 가로지르는 선의 양 끝이 고리에 붙어 있어야 합니다.',pic(false),pic(true));
    }
    const alphabet=c==='m28a';
    const simple=alphabet?['C','L','M','V','Z','N']:['ㄱ','ㄴ','ㄷ','ㄹ','ㅡ','ㅣ'];
    const choices=shift(simple,n).slice(0,3+d),pos=(n+d)%choices.length;
    choices[pos]=(alphabet?['O','D']:['ㅁ','ㅇ'])[n%2];
    const pic=frame('연결된 모양',108,choices.map((t,i)=>{
      const x=270+(i-(choices.length-1)/2)*85;return rect(x-34,8,68,60)+label(x,48,t,blue,30)+label(x,94,signs[i],blue,16);
    }).join(''));
    return ask(c==='m26a'?'고무줄 한 개를 자르지 않고 만들 수 있는 글자를 고르세요.':c==='m28a'?'끝점의 개수가 다른 알파벳을 찾으세요.':'각 글자를 굵기가 없는 선으로 생각합니다. 선을 끊거나 붙이지 않고 모양을 바꿀 때 고리 하나와 연결 상태가 같은 글자를 찾으세요.',choices[pos],'끝점이 없는 닫힌 선은 '+choices[pos]+'입니다. 나머지는 양 끝이 떨어져 있습니다.',pic);
  }
  if(c==='m31a'){
    const pts=[[120,29],[420,29],[120,138],[420,138]];
    pts[n%4][0]+=12*(1+Math.floor(n/4));
    const order=shift([0,1,3,2],n);
    return ask('네 점을 모두 지나도록 곧은 선분 세 개로 한붓그리기 하세요. '+signs[order[0]]+'에서 출발하세요.','풀이 그림 참고','이미 지난 점으로 돌아가지 않고 나머지 세 점을 차례로 이으면 됩니다.',...([false,true].map(sol=>frame('네 점 잇기',180,pts.map(([x,y],i)=>dot(x,y,5,blue,'none')+label(x,y+25,signs[i],blue,15)).join(''),sol?line('M'+order.map(i=>pts[i].join(' ')).join('L'),red,3):''))));
  }
  if(['m29a','m29b','m30a'].includes(c)){
    const len=5+d,pt=seq(len,i=>[270+109*Math.sin(i*2*Math.PI/len),134-109*Math.cos(i*2*Math.PI/len)]),order=shift(seq(len),n);
    const repair=c==='m29a',edges=seq(len,i=>[i,(i+1)%len]).concat([[order[0],order[2]]]);
    if(repair)edges.push([order[1],order[3]]);
    const pts='가나다라마바사';
    const edge=([i,j],col=blue)=>line('M'+pt[i].join(' ')+'L'+pt[j].join(' '),col,3);
    const pic=sol=>frame('한붓그리기',268,edges.map(e=>edge(e)).join('')+(sol&&repair?edge([order[0],order[3]],red):'')+join(len,i=>dot(...pt[i],17,'white',blue,1.6)+label(pt[i][0],pt[i][1]+6,pts[i],blue,17)));
    return ask('글자가 없는 교차점에서는 방향을 바꿀 수 없습니다. '+(repair?'한붓그리기가 되도록 선분 하나를 더 그으세요. 가능한 방법 한 가지를 보이세요.':c==='m30a'?'방 사이의 선은 문입니다. 모든 문을 한 번씩 지나 '+pts[order[2]]+' 방에 도착하려면 어디서 출발해야 합니까?':'모든 길을 한 번씩만 지나려면 어느 두 곳을 출발점과 도착점으로 해야 합니까?'),repair?pts[order[0]]+'와 '+pts[order[3]]+' 잇기':c==='m30a'?pts[order[0]]:pts[order[0]]+', '+pts[order[2]],'홀수 개의 선이 모인 곳을 찾습니다. '+(repair?'네 곳 중 두 곳을 연결하면 홀수점 두 곳만 남습니다.':'홀수점 두 곳이 출발점과 도착점입니다.'),pic(false),pic(true));
  }
}
function lengths(c,n,d,ask){
  if(['m36a','m37a','m39b','m41a','m41b','m99a'].includes(c)){
    const a=2+n%4,b=2+d+Math.floor(n/4);
    if(c==='m41a'||c==='m41b'||c==='m39b'){
      const tool=c==='m39b',step=c==='m41a',names=tool?['연필','책','지우개','자']:step?['지우','소율']:['하늘','은우','민서'];
      const vals=shift(seq(names.length,i=>i+3+Math.floor(n/names.length)+d),n);
      const idx=vals.indexOf((tool?Math.max:Math.min)(...vals));
      const fig=frame('같은 길이 재기',64*names.length+8,join(names.length,i=>label(60,43+i*64,names[i],blue,16)+join(vals[i],j=>rect(112+j*360/vals[i],16+i*64,360/vals[i],40,j%2?'#abdceb':'#fff',blue,0,1))+label(506,42+i*64,vals[i],blue,16)));
      return ask(tool?'같은 책상을 그림처럼 재었습니다. 여러 번 재야 하는 물건일수록 짧습니다. 가장 짧은 물건은 무엇입니까?':step?'두 친구가 같은 거리를 걸었습니다. 한 걸음이 더 긴 친구의 이름을 쓰세요.':'세 친구가 같은 칠판의 길이를 뼘으로 재었습니다. 한 뼘이 가장 긴 친구는 누구입니까?',names[idx],'같은 길이를 나누어 재므로 '+(tool?'많이 잴수록 한 번의 길이가 짧습니다.':'적게 잴수록 한 번의 길이가 깁니다.'),fig);
    }
    const umbrella=c==='m37a',brush=c==='m99a',labels=umbrella?['우산','가','나','다']:brush?['붓','물감','클립']:['가위','연필','클립'];
    const counts=umbrella?[1,a,b+1,a+b]:[1,a,a*b];
    const pic=frame('한 줄에 놓아 길이 재기',counts.length*48+12,join(counts.length,i=>label(62,36+i*48,labels[i],blue,17)+join(counts[i],j=>rect(115+396*j/counts[i],11+i*48,396/counts[i],35,i%2?'#ace1dd':'#fff0bb',blue,0,1))));
    return ask(umbrella?'우산의 길이는 가, 나, 다를 각각 몇 번씩 이어 놓은 길이입니까?':brush?'붓은 물감 몇 개, 물감은 클립 몇 개의 길이입니까? 붓은 클립 몇 개의 길이인지도 구하세요.':'가위 한 자루의 길이는 클립 몇 개의 길이입니까?',umbrella?counts.slice(1).join(', '):brush?[a,b,a*b].join(', '):a*b+'개',umbrella?'같은 길이를 나눈 칸 수가 각각 '+counts.slice(1).join(', ')+'칸입니다.':'한 묶음은 클립 '+b+'개이고 '+a+'묶음이므로 '+b+'×'+a+'＝'+a*b+'개입니다.',pic);
  }
  const amount=3+n+d*10;
  if(c==='m43a'){
    const a=3+n%3,b=2+Math.floor(n/3)+d;
    return ask('한 칸의 길이가 1 cm인 테이프를 직각으로 한 번 접었습니다. 처음 테이프는 몇 cm입니까?',a+b-1+' cm','가로 '+a+'칸과 세로 '+b+'칸에서 두 번 센 모서리 한 칸을 뺍니다.',frame('접은 테이프',b*33+12,join(a+b-1,i=>rect(190+Math.min(i,a-1)*33,5+Math.max(i-a+1,0)*33,33,33,teal,'white',0))));
  }
  if(c==='m34a'||c==='m42a'){
    const route=c==='m34a',size=7+d,unit=25,X=270-size*unit/2,Y=19;
    const dest=shift([[1,2],[3,1],[2,4],[4,3]],n).map(([x,y])=>[x+Math.floor(n/4),y]);
    const bends=shift([1,2,3],n).map(i=>i+Math.floor(n/3));
    const lengths=route?bends.map(x=>size+2*x):dest.map(([x,y])=>x+y);
    const rank=route?0:1,idx=lengths.indexOf([...lengths].sort((a,b)=>a-b)[rank]);
    const pt=(x,y)=>[X+unit*x,Y+unit*y].join(' ');
    const map=sol=>frame('가로와 세로로 걷는 길',size*unit+52,join(size+1,i=>line(`M${pt(i,0)}V${Y+unit*size}M${pt(0,i)}H${X+unit*size}`,'#c5deeb',1))+
      label(X-25,Y+5,'집',blue,16)+(route?label(X+unit*size+28,Y+5,'가게',blue,15):'')+
      join(lengths.length,i=>{
        if(!route){const [x,y]=dest[i];return dot(X+x*unit,Y+y*unit,10,'#fff',blue,1)+label(X+x*unit,Y+y*unit+5,signs[i],blue,14)}
        const h=bends[i],j=i+1;
        return line('M'+[[0,0],[j,0],[j,h],[size-j,h],[size-j,0],[size,0]].map(z=>pt(...z)).join('L'),[blue,teal,red][i],2.5)+label(X+size*unit/2,Y+h*unit-4,signs[i],blue,15);
      }),sol&&!route?line(`M${pt(0,0)}H${X+unit*dest[idx][0]}V${Y+unit*dest[idx][1]}`,red,2):'');
    return ask(route?'집에서 가게까지 가는 세 길 중 가장 짧은 길의 기호를 쓰세요.':'모눈의 선을 따라 집에서 각 장소까지 가장 짧은 길로 갑니다. 두 번째로 가까운 곳의 기호를 쓰세요.',signs[idx],(route?'가로 거리는 같고 아래로 간 만큼 다시 올라옵니다.':'오른쪽으로 간 칸 수와 아래로 간 칸 수를 더합니다.')+' 순서대로 '+lengths.join(', ')+'칸입니다.',map(false),map(true));
  }
  if(c==='m38b'){
    const len=4+n+d;
    const dims=shift([len,len-1,len+1,len],n),unit=370/(len+1);
    return ask('작은 선분 한 개의 길이가 1일 때 길이가 '+len+'인 선을 모두 고르세요.',dims.flatMap((v,i)=>v===len?signs[i]:[]).join(', '),'양 끝을 포함한 점의 수보다 선분의 수는 하나 적습니다. 위부터 '+dims.join(', ')+'입니다.',frame('선분의 길이',191,join(4,i=>label(45,35+44*i,signs[i])+line(`M85 ${28+44*i}h${dims[i]*unit}`,teal,2)+join(dims[i]+1,j=>dot(85+j*unit,28+44*i,3,blue,'none')))));
  }
  if(['m33a' ,'m38a','m40a'].includes(c)){
    const hide=c==='m40a',idx=n%4,levels=shift([1,3,2,4],idx),order=seq(4).sort((i,j)=>levels[j]-levels[i]);
    const rank=hide?3:c==='m33a'?0:1;
    return ask(hide?'길이가 같은 초 네 개를 케이크에 꽂았습니다. 가장 깊게 꽂힌 초의 기호를 쓰세요.':'네 막대를 같은 높이에 세웠습니다. '+(rank+1)+'번째로 긴 막대의 기호를 쓰세요.',signs[order[rank]],hide?'전체 길이가 같으므로 밖으로 가장 짧게 나온 초가 가장 깊이 들어갔습니다.':'위쪽 끝이 높은 순서로 세면 '+order.map(i=>signs[i]).join(', ')+'입니다.',frame('길이 비교',206,line('M56 156H484',blue,3)+join(4,i=>{
      const h=levels[i]*(24+Math.floor(n/4));
      return rect(106+i*100,156-h,28,h,hide?'#fd8b77':gold,blue,3,1)+label(120+i*100,190,signs[i]);
    })));
  }
  if(['m37b','m39a'].includes(c)){
    const a=2+n%4,b=2+d,k=1+Math.floor(n/4);
    if(c==='m39a')return ask('아이스크림의 길이는 도넛 '+a+'개, 솜사탕은 아이스크림 '+b+'개를 이은 길이와 같습니다. 솜사탕은 도넛 몇 개의 길이입니까?',a*b+'개','도넛 '+a+'개씩 '+b+'묶음이므로 '+(a*b)+'개입니다.',frame('길이 비교',108,rect(48,10,a*42,22,gold)+join(a,i=>dot(69+i*42,64,20,'none',teal,3))));
    return ask('긴 막대 한 개의 길이는 작은 고리 '+a+'개와 같습니다. 연필 한 자루는 긴 막대 '+b+'개와 작은 고리 '+k+'개를 이은 길이입니다. 연필은 작은 고리 몇 개의 길이입니까?',a*b+k+'개','긴 막대를 고리로 바꾸면 '+a+'×'+b+'＋'+k+'＝'+(a*b+k)+'개입니다.',frame('길이의 단위 바꾸기',106,rect(48,10,a*42,22,gold)+join(a,i=>dot(69+i*42,64,20,'none',teal,3))));
  }
  if(['m34a','m35b','m38b','m40b','m42a','m42b','m98a','m98b'].includes(c)){
    const equal=c==='m42b',order=shift(equal?[0,2,2,1]:[0,1,3,2],n),rank=c==='m42a'?1:c==='m40b'?3:0;
    const size=4+d+Math.floor(n/4),u=105/size;
    const pic=frame('모눈 위의 길',178,join(4,j=>{
      const x=16+132*j;
      return join(size+1,i=>line(`M${x+i*u} 12v105M${x} ${12+i*u}h105`,'#c9daea',1))+
        line('M'+seq(size+1,i=>[x+i*u,12+Math.min(i,order[j])*u].join(' ')).join('L'),blue,3)+label(x+53,150,signs[j],blue,18);
    }));
    return ask(c==='m35b'?'대각선으로 간 칸을 비교하여 가장 짧은 길을 찾으세요.':equal?'길이가 같은 두 길을 찾으세요.':c==='m98a'?'네 길을 짧은 순서대로 쓰세요.':(rank===0?'가장 짧은':rank===1?'두 번째로 짧은':'가장 긴')+' 길의 기호를 쓰세요.',equal?seq(4).filter(i=>order[i]===2).map(i=>signs[i]).join(', '):c==='m98a'?seq(4).map(i=>signs[order.indexOf(i)]).join(', '):signs[order.indexOf(rank)],'모두 '+size+'칸을 지나고 대각선은 각각 '+order.join(', ')+'칸입니다. 대각선이 많을수록 깁니다.',pic);
  }
}
export function relationPractice(c,n,d,unit,ask){
  if(unit==='u7')return relation(c,n,d,ask);
  if(unit==='m2')return topology(c,n,d,ask);
  if(unit==='m3')return lengths(c,n,d,ask);
}
