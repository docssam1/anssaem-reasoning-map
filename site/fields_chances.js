import {frame,line,rect,dot,label,shape} from './fields_figures.js';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),join=(n,f)=>seq(n,f).join('');
const blue='#1b508e',red='#bc2345',teal='#177e70',signs='㉠㉡㉢㉣㉤㉥';
const shift=(a,i)=>a.slice(i%a.length).concat(a.slice(0,i%a.length));
const ways=a=>a.length?a.flatMap((x,i)=>ways(a.filter((_,j)=>j!==i)).map(row=>[x,...row])):[[]];
function chance(c,n,d,ask){
  const start=n+d*10,m=2*(3+d+(['l73b','l76b','l105b'].includes(c)?Math.floor(n/3):n%3)),fair=m/2;
  if(['l70a','l71a','l75a','l77a','l78a','l104a'].includes(c)){
    const kids=shift(['서현','주원','소윤','한별','민서','지우','지호'],n).slice(0,4);
    const opts=shift(['연필','크레용','공책','지우개','수첩'],n).slice(0,3);
    const len=8+d*2,totals=shift([1,3,2,4].map(v=>v+Math.floor(n/4)),n);
    const wheel=(x,y,r,size,fill,txt)=>dot(x,y,r,'white',blue,1)+join(size,i=>{
      const p=(i,s)=>[x+s*Math.sin(i*2*Math.PI/size),y-s*Math.cos(i*2*Math.PI/size)];
      const [u,v]=p(i+.5,r*.73);
      return line('M'+x+' '+y+'L'+p(i,r).join(' ')+'A'+r+' '+r+' 0 0 1 '+p(i+1,r).join(' ')+'Z','#5884a0',1,fill(i))+(txt?label(u,v+5,txt(i),blue,14):'');
    });
    if(c==='l78a'){
      const ballCount=6+n*2+2*d;
      const fig=sol=>frame('구슬과 회전판',252,join(ballCount,i=>dot(31+i%6*36,37+36*Math.floor(i/6),16,'#fff',blue,1)+label(31+i%6*36,42+36*Math.floor(i/6),i+1,blue,14))+wheel(389,123,108,len,i=>sol?i<len/2?blue:'#ffcb45':'white'));
      return ask('구슬 한 개를 꺼낼 때 홀수가 나올 가능성은 얼마입니까? 파란색에 멈출 가능성이 이와 같도록 회전판을 파란색과 노란색으로 칠하세요.','반반 / 파란색 '+len/2+'칸, 노란색 '+len/2+'칸','구슬 '+ballCount+'개 중 홀수는 '+ballCount/2+'개입니다. 회전판의 '+len+'칸도 절반씩 나눕니다.',fig(false),fig(true));
    }
    if(c==='l104a')return ask('주머니에서 한 개를 꺼낼 때 파란 구슬이 나올 가능성이 작은 것부터 차례로 기호를 쓰세요.',seq(4).sort((a,b)=>totals[a]-totals[b]).map(i=>signs[i]).join(', '),'전체 개수가 같으므로 파란 구슬 수가 적은 순서대로 씁니다. 각각 '+totals.join(', ')+'개입니다.',frame('네 주머니',174,join(4,j=>rect(j*132+8,7,126,125,'white',teal,14)+join(len,i=>dot(27+j*132+i%4*29,28+Math.floor(i/4)*39,11,i<totals[j]?blue:'#ffcb45','none'))+label(71+j*132,161,signs[j]))));
    if(c==='l75a'){
      const prizes=seq(8,i=>opts[(i+n)%8<4?0:(i+n)%8<7?1:2]);
      return ask('회전판에서 차례로 같은 크기의 칸에 경품을 적었습니다. 가장 받을 가능성이 큰 경품은 무엇입니까?',opts[0],opts[0]+' 칸이 4칸이고 나머지 두 경품은 3칸과 1칸입니다.',frame('경품 회전판',290,wheel(270,145,139,8,i=>['#f8e7c3','#e3f9fb','#fbe3ef'][opts.indexOf(prizes[i])],i=>prizes[i])));
    }
    if(c==='l77a'){
      return ask('회전판에서 고른 수 이하가 나오면 사탕을 받습니다. '+kids.map((v,i)=>v+'('+totals[i]+')').join(', ')+'. 가장 유리한 친구는 누구입니까?',kids[totals.indexOf(Math.max(...totals))],'1부터 고른 수까지 사탕을 받으므로 가장 큰 수를 고른 친구가 유리합니다.',frame('사탕 회전판',254,wheel(270,127,120,len,()=> 'white',i=>i+1)));
    }
    const opt=c==='l71a',size=opt?2:4,best=opt?Number(totals[0]>totals[1]):totals.indexOf(Math.max(...totals));
    return ask(opt?'노란색에 멈출 가능성이 더 큰 회전판을 고르세요.':'파란색에 멈출 가능성이 가장 큰 회전판을 만든 친구의 이름을 쓰세요.',opt?signs[best]:kids[best],(opt?'노란':'파란')+' 칸이 왼쪽부터 '+totals.slice(0,size).map(v=>opt?len-v:v).join(', ')+'칸입니다.',frame('회전판 비교',164,join(size,i=>wheel(270+(i-(size-1)/2)*132,67,62,len,j=>(j+n)%len<totals[i]?blue:'#ffcb45')+label(270+(i-(size-1)/2)*132,154,opt?signs[i]:kids[i],blue,17))));
  }
  if(c==='l77b' ||c==='l104b'){
    const vals=shift(c==='l77b'?['민서','지호','예원','한결','정우']:['연필','공책','지우개','자','가방'],start);
    const q=vals.slice(0,3),sizes=shift([1,2,3],Math.floor(n/3)),out=[];
    sizes.forEach((v,i)=>{for(let k=0;k<v;k++)out.push(q[i])});
    const picture=sol=>frame('회전판의 칸 나누기',258,join(6,i=>{
      const point=(i,r)=>[270+r*Math.sin(i*Math.PI/3),129-r*Math.cos(i*Math.PI/3)];
      const [x,y]=point(i+.5,79);
      return line('M270 129L'+point(i,120).join(' ')+'A120 120 0 0 1 '+point(i+1,120).join(' ')+'Z','#4272a3',1.2,'#f6fbff')+(sol?label(x,y+5,out[i],red,14):'');
    }));
    return ask('똑같이 나눈 회전판에서 '+q[sizes.indexOf(3)]+'의 가능성은 반반입니다. '+q[sizes.indexOf(2)]+'의 가능성은 '+q[sizes.indexOf(1)]+'의 두 배입니다. 세 이름을 알맞게 써넣으세요.',q.map((v,i)=>v+' '+sizes[i]+'칸').join(', '),'전체 6칸의 절반은 3칸입니다. 나머지 3칸은 2칸과 1칸으로 나눕니다.',picture(false),picture(true));
  }
  if(c==='l76a'){
    const vals=seq(5+d,i=>n+i+1),limit=vals[2],count=vals.filter(x=>x%2===0).length;
    const rules=shift([['짝수가 나올 수 있습니다.',true],[(limit-3)+' 이하인 수가 나올 수 있습니다.',false],['모두 '+(n+1)+' 이상입니다.',true],['짝수가 '+(count+1)+'장 있습니다.',false]],n);
    return ask('다음 카드 중 한 장을 뽑습니다. 맞는 설명을 모두 고르세요. '+rules.map(([x],i)=>signs[i]+' '+x).join(' '),rules.flatMap(([,ok],i)=>ok?[signs[i]]:[]).join(', '),'가장 작은 수는 '+(n+1)+'이고 짝수는 '+count+'장입니다.',frame('수 카드',94,join(vals.length,i=>rect(270+70*(i-vals.length/2),8,62,76)+label(301+70*(i-vals.length/2),54,vals[i]))));
  }
  if(c==='l72a' ||c==='l105a'||c==='l76a'){
    const p=n%3,counts=shift([fair,fair+1,fair-1],p),cookies=c==='l105a';
    const pic=frame('두 종류의 개수 비교',193,join(3,j=>rect(12+175*j,9,164,135,'#f8fbff')+join(m,i=>{
      const k=(i+n)%m;return shape(35+175*j+k%4*39,33+Math.floor(k/4)*35,cookies&&i<counts[j]?10:0,i<counts[j]?blue:'#fbc251',14);
    })+label(94+175*j,175,signs[j])));
    return ask('한 상자에서 한 개를 꺼낼 때 파란색과 노란색이 나올 가능성이 같은 상자를 찾으세요.',signs[counts.indexOf(fair)],'상자마다 '+m+'개가 있습니다. 파란색은 각각 '+counts.join(', ')+'개이므로 '+fair+'개인 상자를 고릅니다.',pic);
  }
  if(['l73b','l76b','l105b'].includes(c)){
    const unfair=c==='l105b',pos=n%3,counts=shift(unfair?[fair+1,fair,fair]:[fair,fair+1,fair-1],pos);
    const limits=counts.map((v,i)=>signs[i]+' '+v+' 이하').join('　');
    if(c==='l73b')return ask('1부터 '+m+'까지의 수가 한 면에 하나씩 적힌 주사위를 던집니다. 각 면이 나올 가능성은 같습니다. 다음 조건에 맞으면 한결이가 이기고 나머지는 예원이가 이깁니다. 공정한 규칙은 어느 것입니까? '+limits,signs[counts.indexOf(fair)],'각자 이기는 경우가 '+fair+'가지씩이어야 합니다. 1부터 '+fair+'까지가 전체의 절반입니다.');
    return ask('1부터 '+m+'까지 적힌 카드 중 한 장을 뽑습니다. 다음 조건에 맞으면 지호가, 아니면 민서가 이깁니다. '+(unfair?'공정하지 않은':'공정한')+' 규칙을 고르세요. '+limits,signs[counts.indexOf(unfair?fair+1:fair)],'두 사람의 경우가 각각 '+fair+'가지여야 공정합니다. 지호가 이기는 경우는 각각 '+counts.join(', ')+'가지입니다.');
  }
  if(c==='l74b'){
    const v=seq(5+d*2,i=>i+start+1),odds=v.filter(z=>z%2).length;
    return ask('상자 속 공 한 개를 뽑습니다. 홀수와 짝수 중 나올 가능성이 큰 쪽을 쓰세요.',odds>v.length/2?'홀수':'짝수','홀수는 '+odds+'개, 짝수는 '+(v.length-odds)+'개입니다.',frame('숫자 공',85,v.map((z,i)=>dot(270+53*(i-(v.length-1)/2),42,23,'#fff2dc',blue,1)+label(270+53*(i-(v.length-1)/2),48,z,blue,16)).join('')));
  }
  if(['l69a','l74a','l75b','l79a'].includes(c)){
    const a=start+1,b=a+m-1,conditions=shift([['짝수','반반'],[a+' 이상','1'],[(b+1)+' 이상','0']],n);
    const pic=frame('숫자 카드',92,join(m,i=>label(270+(i-(m-1)/2)*36,55,a+i,blue,17)));
    const prompt='아래 수 카드 중 한 장을 뽑습니다. '+conditions.map(([v],i)=>signs[i]+' '+v).join('　')+' ';
    if(c==='l69a')return ask('그림의 카드에서 나올 수 있는 수를 말하면 1점, 없으면 0점입니다. 예원이는 '+a+'과 '+(b-1)+', 지호는 '+(b+1)+'과 '+b+'을 말했습니다. 두 사람의 점수를 각각 쓰세요.','예원 2점, 지호 1점',a+'부터 '+b+'까지 있으므로 '+(b+1)+'만 없습니다.',pic);
    if(c==='l75b')return ask(prompt+'일어날 수 없는 경우를 찾으세요.',signs[conditions.findIndex(o=>o[1]==='0')],'가장 큰 수가 '+b+'이므로 '+(b+1)+' 이상은 없습니다.',pic);
    return ask(prompt+(c==='l74a'?'각각 가능한지 쓰세요.':'가능성을 0, 반반, 1 중에서 골라 차례로 쓰세요.'),conditions.map(o=>c==='l74a'?o[1]==='0'?'불가능':'가능':o[1]).join(', '),'짝수는 전체의 절반입니다. 모든 수가 '+a+' 이상이고 '+b+' 이하입니다.',pic);
  }
}
function order(c,n,d,ask){
  const offset=n+d*10;
  if(['l87a','l90a','l85b','l88a'].includes(c)){
    const colors=c==='l88a',players=shift(colors?['빨강','노랑','파랑','초록','보라']:['한솔','지호','민서','윤서','한결','재희','우진'],n).slice(0,c==='l90a'?4:3);
    const last=['l87a','l90a'].includes(c)?players[Math.floor(n/7)%players.length]:'';
    const poss=ways(players).filter(v=>!last||v.at(-1)===last);
    const prompt={l87a:'세 선수가 양궁 경기에 한 번씩 출전합니다. '+last+' 선수가 마지막에 출전하는 방법은 몇 가지입니까?',l90a:'네 명이 나란히 앉습니다. '+last+' 학생이 항상 넷째 자리에 앉는 방법을 모두 쓰세요.',l85b:'세 명이 나란히 의자에 앉는 방법은 몇 가지입니까?',l88a:'세 가지 색을 한 번씩 사용하여 신호등을 칠하는 방법을 모두 그리세요.'}[c];
    const pic=sol=>frame('순서 정하기',48+(sol||colors?poss.length:1)*45,join(players.length,i=>label(270+110*(i-(players.length-1)/2),24,players[i],blue,17))+join(sol||colors?poss.length:1,i=>join(players.length,j=>{
      const x=270+110*(j-(players.length-1)/2),y=59+i*45;
      return colors?dot(x,y,19,sol?['#ef5350','#ffe45c','#335ddd','#57bd5d','#ae76cb'][['빨강','노랑','파랑','초록','보라'].indexOf(poss[i][j])]:'white',blue,1):rect(x-44,y-18,88,37)+(sol?label(x,y+6,poss[i][j],blue,17):'');
    })));
    return ask(prompt,c==='l90a'?poss.map(v=>v.join(' → ')).join(', '):poss.length+'가지',(last?'마지막은 '+last+' 학생으로 정합니다. ':'')+'나머지는 맨 앞부터 아직 놓지 않은 것을 하나씩 고릅니다. 모두 '+poss.length+'가지입니다.',pic(false),pic(true));
  }
  if(['l83b' ,'l85a','l86a','l87b','l88b','l91a','l106b','l84a','l107a'].includes(c)){
    const digits=['l91a','l84a','l107a'].includes(c);
    const [topic,items,len,fixed]={
      l83b:['놀이기구를 타는',['열차','그네','범퍼카','회전목마','비행기'],3,-1],
      l85a:['모양 카드를 놓는',['○','□','△','☆','◇'],3,0],
      l86a:['젤리를 먹는',['포도','딸기','레몬','사과','복숭아'],2,0],
      l87b:['색깔 카드를 놓는',['빨강','노랑','파랑','초록','보라'],3,1],
      l88b:['관광지를 찾는',['왕릉','박물관','절','연못','궁궐'],3,0],
      l106b:['간식을 먹는',['케이크','쿠키','아이스크림','와플','사과'],3,-1]
    }[c]||['수 카드를 놓는',seq(9,i=>String(i+1)),c==='l91a'?4:3,0];
    const a=shift(items,n+(c==='l107a'?4:0)).slice(0,len);
    if(c==='l107a')a.reverse();
    const locked=a[Math.floor(n/items.length)%len];
    const all=ways(a).filter(v=>!fixed||v[fixed===1?0:len-1]===locked);
    const values=[...new Set(all.map(v=>digits?v.slice(0,c==='l91a'?2:3).join(''):v.join(' → ')))];
    const rows=values.map(v=>digits?[...v]:v.split(' → '));
    const pic=frame(topic+' 순서',90,join(len,i=>rect(270+(i-len/2)*125,6,116,76)+label(328+(i-len/2)*125,51,a[i],blue,18)));
    const branches=frame('나뭇가지로 순서 정리',rows.length*34+12,join(rows.length,i=>join(rows[i].length,j=>{
      const prefix=k=>rows[k].slice(0,j+1).join('/'),at=k=>18+34*(rows.findIndex(r=>r.slice(0,k).join('/')===prefixKey(k))+(rows.filter(r=>r.slice(0,k).join('/')===prefixKey(k)).length-1)/2);
      function prefixKey(k){return rows[i].slice(0,k).join('/')}
      if(i&&prefix(i)===prefix(i-1))return '';
      const x=270+(j-(rows[i].length-1)/2)*160;
      return label(x,at(j+1)+7,rows[i][j],blue,16)+(j?line(`M${x-111} ${at(j)}L${x-49} ${at(j+1)}`,teal,1.3):'');
    })));
    const prompt=digits?'서로 다른 카드 '+(c==='l91a'?'두':'세')+' 장으로 만들 수 있는 '+(c==='l91a'?'두':'세')+' 자리 수를 나뭇가지 그림으로 모두 나타내세요.':(fixed?locked+' 순서는 항상 '+(fixed===1?'처음':'마지막')+'입니다. ':'')+'아래의 '+topic+' 순서를 모두 쓰세요. 각각 한 번씩만 고릅니다.';
    return ask(prompt,values.join(', '),'한 자리를 먼저 정하고 남은 것 중 다음에 올 것을 차례로 고릅니다. 모두 '+values.length+'가지입니다.',pic,branches);
  }
  if(c==='l89b'){
    const first=offset%7+1,next=first+1+Math.floor(n/7);
    const a=[first,next];
    const out=a.flatMap(v=>a.map(w=>v*10+w));
    return ask(first+', '+next+' 카드가 두 장씩 있습니다. 카드 두 장으로 만들 수 있는 두 자리 수를 모두 쓰세요.',out.join(', '),'십의 자리가 '+first+'일 때와 '+next+'일 때로 나눕니다. 같은 수 카드도 두 장 있으므로 두 번 쓸 수 있습니다.');
  }
  if(['l83a','l84b','l86b','l89a','l90b'].includes(c)){
    const coins=c==='l90b',digit=c==='l84b',color=c==='l86b',town=c==='l83a',first=n%4;
    const a=coins?['10원','50원','100원','500원']:digit?[1+n%5,6+n%2,8+n%2].map(String):town?shift(['가','나','다','라','마'],n).slice(0,3):color?shift(['파랑','노랑','빨강','초록','보라'],n).filter((_,i)=>!i||i===1+Math.floor(n/5)%2):ways(['가위','바위','보'])[n%6];
    const fixed=(n+d+Math.floor(n/4))%4,depart=Math.floor(n/5)%3,excluded=Math.floor(n/3)%3;
    const all=ways(a).filter(v=>coins?v[first]===a[fixed]:town?v[0]===a[depart]:c==='l89a'?v[excluded]!==a[0]:true);
    const prompt=coins?a.join(', ')+' 동전을 네 칸에 하나씩 놓습니다. '+a[fixed]+'을 '+(first+1)+'번째 칸에 놓는 방법은 모두 몇 가지입니까?':town?a.join(', ')+' 마을을 한 번씩 방문합니다. '+a[depart]+' 마을에서 출발하는 순서를 모두 쓰세요.':digit?a.join(', ')+'을 한 번씩 사용하여 만들 수 있는 세 자리 수를 나뭇가지 그림으로 나타내세요.':color?a.join(', ')+' 두 색을 한 번씩만 써서 두 칸을 칠하는 방법은 모두 몇 가지입니까?':'세 번에 걸쳐 '+a.join(', ')+'를 한 번씩 냅니다. '+(excluded+1)+'번째에 '+a[0]+'를 내지 않는다면 가능한 순서를 모두 쓰세요.';
    const pic=frame('놓을 자리',93,join(a.length,i=>rect(270+97*(i-a.length/2),11,96,69)+(coins&&i===first?label(318+97*(i-a.length/2),55,a[fixed],blue,19):'')));
    const draw=frame('순서대로 나누기',all.length*39+13,all.map((v,i)=>v.map((s,j)=>label(270+102*(j-(v.length-1)/2),32+i*39,s,blue,17)+(j?line(`M${205+102*(j-(v.length-1)/2)} ${26+39*i}h30`,teal,1):'')).join('')).join(''));
    return ask(prompt,coins||color?all.length+'가지':all.map(v=>v.join(digit?'':'→')).join(', '),'고정된 자리가 있으면 먼저 채우고, 그다음 빈자리에 놓을 수 있는 것을 하나씩 바꿉니다. 모두 '+all.length+'가지입니다.',pic,draw);
  }
}
export function chancePractice(c,n,d,unit,ask){
  if(unit==='l6')return chance(c,n,d,ask);
  if(unit==='l7')return order(c,n,d,ask);
}
