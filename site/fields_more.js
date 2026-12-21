import {frame,label,rect,dot,shape,line,segments,match,bag} from './fields_figures.js';

const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const join=(n,f)=>seq(n,f).join('');
const sum=a=>a.reduce((s,x)=>s+x,0);
const red='#c72c50',blue='#23518b',teal='#00806c',signs='㉠㉡㉢㉣㉤㉥';
const groups=new Map();
const add=(codes,build)=>codes.split(' ').forEach((code,j)=>groups.set(code,[build,j]));
const q=(prompt,answer,solution,visual='',solpic='')=>({prompt,answer:String(answer),solution,visual,solpic});
function perm(a,n){
  const b=[...a],out=[];
  while(b.length){const j=n%b.length;n=Math.floor(n/b.length);out.push(b.splice(j,1)[0])}
  return out;
}
function choose(a,n){
  if(!n)return [[]];
  return a.flatMap((x,i)=>choose(a.slice(i+1),n-1).map(t=>[x,...t]));
}
const each=(n,f)=>seq(n,f).filter(Boolean);
const values=seq(10);
const sudokuTables=[];
function complete(a){
  const i=a.length;
  if(i===16){sudokuTables.push(a);return}
  for(let v=1;v<=4;v++)if(!a.some((x,j)=>x===v&&(i%4===j%4||(i>>2)===(j>>2)||(i&10)===(j&10))))complete([...a,v]);
}
complete([]);
const catalog=new Map();
function sudoku(c,d,j){
  const double=c==='u53a',blanks=(double?6:4)+2*d,goal=double?2:1,key=goal+'/'+d;
  if(!catalog.has(key)){
    const masks=[],origin=sudokuTables[0];
    const patterns=choose(seq(16),blanks);
    for(let step=0;step<patterns.length;step++){
      const pick=patterns[(step*479)%patterns.length];
      const fixed=seq(16).filter(x=>!pick.includes(x));

      const hits=sudokuTables.filter(b=>fixed.every(i=>b[i]===origin[i]));
      if(hits.length===goal)masks.push([pick,hits]);
      if(masks.length>=216)break;
    }
    catalog.set(key,masks);
  }
  const masks=catalog.get(key);
  return each(864,n=>{
    const slot=(n*13+j)%masks.length;
    const [hidden,answers]=masks[slot],digits=perm([1,2,3,4],(Math.floor(n/masks.length)+j*4+slot)%24);
    const reindex=i=>(i%4)*4+(i>>2);
    const boards=answers.map(b=>seq(16,i=>digits[b[reindex(i)]-1]));
    const empty=seq(16).filter(i=>hidden.includes(reindex(i)));
    const draw=(left,a)=>join(16,i=>{
      const x=left+i%4*46,y=10+(i>>2)*46,blank=empty.includes(i);
      return rect(x,y,46,46,'white','#9bafc2',0,1)+(!blank||a?label(x+23,y+31,(a||boards[0])[i],blank?red:blue,24):'');
    })+join(3,i=>line('M'+(left+92*i)+' 10v184M'+left+' '+(10+i*92)+'h184',blue,3));
    const first=empty.find(i=>boards.every(b=>b[i]===boards[0][i]));
    const clue=first===undefined?'':(1+(first>>2))+'행 '+(1+first%4)+'열에 '+boards[0][first]+'부터 넣어 보세요.';
    const show=b=>seq(4,i=>b.slice(i*4,i*4+4).join('')).join(' / ');
    const branch=double?empty.find(i=>boards[0][i]!==boards[1][i]):null;
    return q('가로줄과 세로줄, 굵은 선으로 나눈 네 칸에 1부터 4까지 한 번씩 들어가게 하세요.'+(double?' 완성하는 방법 두 가지를 모두 찾으세요.':'')+(!d?' '+clue:''),
      boards.map(show).join(' 또는 '),'빈칸마다 1부터 4까지의 수 중 같은 가로줄, 세로줄, 굵은 네모에 이미 있는 수를 제외합니다. 한 수만 남은 칸부터 채웁니다. 막히면 한 칸에 가능한 수를 하나씩 넣어 보고, 같은 수가 겹치면 되돌아갑니다.'+(double?' '+(1+(branch>>2))+'행 '+(1+branch%4)+'열에 '+boards.map(b=>b[branch]).join(' 또는 ')+' 가운데 하나를 넣어 두 경우를 완성합니다.':''),
      frame('스도쿠',204,draw(178)),frame('완성한 수 퍼즐',204,boards.map((a,i)=>draw(double?50+254*i:178,a)).join('')));
  });
}
add('u46b u47a u51a u53a u100a u100b',sudoku);
function venn(c,d){
  const names=['빨간색','노란색','초록색'],colors=['#df444a','#ffce3b','#189963'];
  const fruit=c==='m59a';
  const words=['딸기','바나나','수박','토마토','옥수수','오이'];
  return each(fruit?18:54,n=>{
    const color=fruit?Math.floor(n/6):n%3,place=Math.floor(n/3)%3;
    const items=fruit?perm(seq(6),n*17).slice(0,d+1):perm([0,1,2,3,1,0],n*17);
    const kind=fruit?'과일':'큰 삼각형',cond=fruit?names[color]:names[color]+' 삼각형';
    const loc=['왼쪽 원에만','두 원에 모두','오른쪽 원에만','두 원 밖에'];
    const classify=i=>fruit?i<3?(i%3===color?1:0):i%3===color?2:3:i;
    const circles=marks=>dot(200,106,90,'#cfeaff55',blue)+dot(330,106,90,'#a2e8d455',teal)+label(176,43,kind,blue,15)+label(354,43,cond,teal,15)+
      marks.map((s,i)=>{
        const lines=fruit?s.split(' '):[s];
        return lines.map((word,j)=>label([175,265,354,476][i],116+23*(j-(lines.length-1)/2),word,red,16)).join('');
      }).join('');
    if(fruit){
      const list=items.map(i=>['빨간색','노란색','초록색'][i%3]+' '+words[i]),places=items.map(classify);
      return q('그림 카드에서 딸기, 바나나, 수박은 과일로, 토마토, 옥수수, 오이는 채소로 정했습니다. '+list.join(', ')+' 카드를 각각 어디에 놓을지 표시하세요.',
        places.map((v,i)=>words[items[i]]+' → '+loc[v]).join(', '),list.map((v,i)=>v+' 카드는 두 조건 중 '+['왼쪽만','양쪽 모두','오른쪽만','어느 쪽도'][places[i]]+(places[i]===3?' 맞지 않습니다.':' 맞습니다.')).join(' '),
        frame('두 조건에 맞게 놓기',210,circles([])),frame('카드 위치',210,circles(seq(4,i=>places.flatMap((v,j)=>v===i?[words[items[j]]]:[]).join(' ')))));
    }
    const correct=items.flatMap((t,i)=>t===place?[signs[i]]:[]);
    const icons=items.map((t,i)=>shape(65+i*82,38,3,colors[(color+Number(t===0||t===3)*(1+(d===2?i%2:0)))%3],t<2?29:14)+label(65+i*82,91,signs[i],blue,17)).join('');
    const draw=sol=>frame('크기와 색깔',309,icons+'<g transform="translate(0 99)">'+circles(seq(4,i=>i===place?(sol?correct.join(' '):'★'):''))+'</g>');
    return q('별표가 있는 곳에 들어갈 삼각형의 기호를 모두 쓰세요.'+(!d?' 크기부터 비교하세요.':d===2?' 고른 까닭도 쓰세요.':''),correct.join(', '),
      '별표는 '+loc[place]+' 있습니다. '+['크고 '+names[color]+'이 아닌','크면서 '+names[color]+'인','작으면서 '+names[color]+'인'][place]+' 삼각형은 '+correct.join(', ')+'입니다.',draw(false),draw(true));
  });
}
add('m58a m59a',venn);
function cards(c,d){
  // Pick pairs forced by the two lowest or two highest remaining cards.
  return each(400,n=>{
    const start=n%10, gap=1+Math.floor(n/50), deck=seq(10,i=>i+start+(i>=gap?1:0)),pairs=[];
    const list=deck.join(', ');
    for(let k=0;k<4;k++)pairs.push(deck.splice(k<Math.floor(n/10)%5?-2:0,2));
    const totals=pairs.map(sum);
    return q('다섯 명이 다음 수 카드를 두 장씩 나누어 가졌습니다.\n'+list+'\n네 명이 가진 카드의 합은 각각 '+(d===2?perm(totals,n+5):totals).join(', ')+'입니다. 남은 한 명의 두 수를 구하세요.'+(!d?' 가장 작은 합이나 가장 큰 합부터 살펴보세요.':d===2?' 두 수를 찾은 방법도 쓰세요.':''),
      deck.join(', '),'남은 카드 중 가장 작은 두 수나 가장 큰 두 수를 더해 주어진 합을 찾습니다. '+pairs.map(a=>a.join('＋')+'＝'+sum(a)).join(', ')+'. 따라서 '+deck.join(', ')+'만 남습니다.');
  });
}
add('l42b',cards);
function spinners(c,d){
  const n=6+2*d,count=3+d;
  return each(48,i=>{
    const a=perm(seq(n-1,k=>k+1).filter(x=>x!==n/2),i*53).slice(0,count-1);
    a.splice(i%count,0,n/2);
    if(d===2&&i%2)a[(i+2)%count]=n/2;
    const correct=a.flatMap((v,j)=>v===n/2?[signs[j]]:[]);
    const draw=sol=>frame('공정한 회전판',150,join(count,j=>{
      const x=270+((j+.5)-count/2)*106;
      const pt=k=>[x+44*Math.sin(2*Math.PI*k/n),62-44*Math.cos(2*Math.PI*k/n)].join(' ');
      const slots=perm(seq(n),13*i+29*j);
      return join(n,k=>line('M'+x+' 62L'+pt(k)+'A44 44 0 0 1 '+pt(k+1)+'Z','white',1.2,slots[k]<a[j]?'#e55858':'#347dd9'))+
        dot(x,62,3,'white',blue,1)+label(x,133,signs[j],sol&&a[j]===n/2?red:blue,17);
    }));
    return q('똑같이 '+n+'칸으로 나눈 회전판에서 빨간색과 파란색이 나올 가능성이 같은 것을 모두 고르세요.'+(!d?' 두 색의 칸 수를 비교하세요.':d===2?' 고른 까닭도 쓰세요.':''),
      correct.join(', '),'왼쪽부터 빨간색은 '+a.join(', ')+'칸입니다. 두 색이 각각 '+n/2+'칸인 '+correct.join(', ')+'에서 가능성이 같습니다.',draw(false),draw(true));
  });
}
add('l73a',spinners);
function bags(c,d){
  return each(120,n=>{
    const counts=perm([1,2,3,4,5],n).slice(0,3+d);
    const rank=seq(counts.length).sort((i,j)=>counts[j]-counts[i]).map(i=>signs[i]);
    return q('각 주머니에서 구슬을 한 개씩 뽑습니다. 노란색 구슬이 나올 가능성이 '+(!d?'가장 큰 주머니의 기호를 쓰세요.':'큰 주머니부터 차례로 기호를 쓰세요.'),
      d?rank.join(', '):rank[0],'구슬은 모두 5개씩입니다. 노란색 구슬은 왼쪽부터 '+counts.join(', ')+'개이므로 노란색 구슬이 많을수록 뽑힐 가능성이 큽니다.',
      frame('주머니 속 구슬',178,counts.map((v,i)=>{const x=(i+.5)*540/counts.length;return bag(x,6,v)+label(x,157,signs[i])}).join('')));
  });
}
add('l6',bags);
function graphs(c,d){
  const repair=c==='m29a',rooms=c==='m30a',n=5+d,letters='가나다라마바사';
  const p=seq(n,i=>[270+108*Math.sin(i*2*Math.PI/n),133-108*Math.cos(i*2*Math.PI/n)]);
  const chords=choose(seq(n),2).filter(([a,b])=>b-a>1&&b-a<n-1);
  const cycle=seq(n,i=>[i,(i+1)%n]);
  const sets=repair?choose(chords,2).filter(a=>new Set(a.flat()).size===4):chords.map(e=>[e]);
  const rows=[];
  for(const a of sets){
    const odd=a.flat(),extra=repair?chords.find(([x,y])=>odd.includes(x)&&odd.includes(y)&&!a.some(([u,v])=>x===u&&y===v)):null;
    if(repair&&!extra)continue;
    for(const reverse of [false,true]){
      const names=seq(n,i=>letters[reverse?n-1-i:i]);
      const edge=([x,y],color=blue)=>line('M'+p[x].join(' ')+'L'+p[y].join(' '),color,3);
      const pic=sol=>frame('한붓그리기',268,cycle.concat(a).map(e=>edge(e)).join('')+(sol&&extra?edge(extra,red):'')+join(n,i=>dot(...p[i],17,'white',sol&&odd.includes(i)?red:blue,2)+label(p[i][0],p[i][1]+6,names[i],blue,17)));
      const text=ids=>ids.map(x=>names[x]).join(', '),end=names[odd[1]];
      const question=repair?'한붓그리기가 되도록 두 점 사이에 새 선분 하나를 그으세요. 한 가지 방법을 보이세요.':rooms?'점은 방이고 선은 두 방 사이의 문입니다. 모든 문을 한 번씩 지나 '+end+' 방에 도착하려면 어느 방에서 출발해야 합니까?':'놀이동산의 모든 길을 한 번씩만 지나려면 어느 입구에서 출발할 수 있습니까? 가능한 입구를 모두 쓰세요.';
      rows.push(q(question+' 글자가 없는 교차점에서는 방향을 바꿀 수 없습니다.'+(!d?' 선이 홀수 개 모인 곳을 찾으세요.':d===2?' 까닭도 쓰세요.':''),
        repair?text(extra)+' 잇기':rooms?names[odd[0]]:text(odd),'지나가는 곳에서는 들어오는 길과 나가는 길이 짝을 이룹니다. 선이 홀수 개 모이는 곳은 '+text(odd)+'입니다. '+(repair?text(extra)+' 사이에 선을 더하면 '+text(odd.filter(x=>!extra.includes(x)))+' 두 곳만 홀수로 남습니다.':rooms?end+' 방에 도착해야 하므로 '+names[odd[0]]+' 방에서 출발합니다.':'이 두 곳이 출발점과 도착점입니다. 어느 쪽에서 출발해도 됩니다.'),pic(false),pic(true)));
    }
  }
  return rows;
}
add('m29a m29b m30a',graphs);
function align(c,d){
  const jelly=c==='l86a',colors=c==='l88a',people=c==='l85b',travel=c==='l88b',count=jelly?2:3;
  const deck=people?'민서 지호 현우 다은 지민 서준 윤서 하준':colors?'빨강 파랑 노랑 초록 보라 주황 분홍':travel?'궁궐 박물관 공원 연못 동물원 성문 전망대':jelly?'딸기 사과 포도 레몬 복숭아 수박 자두':'○ □ △ ☆ ◇ ♡';
  const inks=['#df3a44','#2869ca','#ffcf29','#15945f','#8d57c7','#fe8b28','#f484b9'];
  const title=people?'세 사람이 나란히 앉는':colors?'신호등을 위에서 아래로 칠하는':travel?'세 곳을 차례로 방문하는':jelly?'두 가지 맛 젤리를 하나씩 먹는':'카드를 한 줄로 놓는';
  return choose(deck.split(' '),count).map((a,j)=>{
    const orders=seq(jelly?2:6,k=>perm(a,k)).sort((x,y)=>a.indexOf(x[0])-a.indexOf(y[0]));
    const ask=people||jelly?'방법은 모두 몇 가지입니까?':colors?'방법을 모두 그리세요.':'방법을 나뭇가지 그림으로 나타내고 가짓수를 쓰세요.';
    const visual=frame('한 번씩 사용할 보기',94,join(count,i=>{
      const x=270+132*(i-(count-1)/2);
      return colors?dot(x,42,24,inks[deck.split(' ').indexOf(a[i])],blue,1):rect(x-57,14,114,61,'#f4faff',blue,9)+label(x,53,a[i],blue,21);
    }));
    const sol=colors?frame('신호등',162,orders.map((o,k)=>rect(56+k*76,5,48,149,'#1f3046','none',12)+o.map((v,m)=>dot(80+k*76,33+47*m,17,inks[deck.split(' ').indexOf(v)],'white',1)).join('')).join('')):
      frame('첫 자리별로 순서 나누기',count===2?110:232,orders.map((o,k)=>{
        const y=22+38*k,root=y+(count===3?(k%2?-19:19):0);
        return line('M151 '+root+'L226 '+y+(count===3?'H399':''),'#5996aa',2)+(count===2||k%2===0?label(109,root+6,o[0],teal,17):'')+rect(226,y-16,90,32,'white','none')+label(271,y+6,o[1],blue,17)+(count===3?label(443,y+6,o[2],blue,17):'');
      }).join(''));
    return q('아래 보기를 하나씩 모두 사용합니다. '+title+' '+ask+(!d?' 첫 자리를 하나씩 정해 보세요.':d===2?' 빠진 경우가 없는지 설명하세요.':''),
      orders.length+'가지',(count===2?'먼저 먹을 맛을 정하면 남은 맛은 하나입니다. 2×1＝2가지입니다.':'첫 자리는 3가지입니다. 각각 남은 두 자리의 순서를 바꿀 수 있으므로 3×2×1＝6가지입니다.'),visual,sol);
  });
}
add('l85a l85b l86a l88a l88b',align);
function length(c,d){
  return each(16,i=>{
    const a=2+i%4,b=2+Math.floor(i/4)+d;
    const icons=(x,y,t)=>t===0?dot(x,y,13,'#ecc391','#94512a',2)+dot(x,y,5,'white','#94512a',1):
      t===1?line('M'+(x-12)+' '+y+'h24l-12 23Z','#935d31',1.5,'#ffc86d')+dot(x,y-3,13,'#fc9d9d','#8f5044',1):
      line('M'+x+' '+y+'v22',blue,3)+dot(x,y-6,16,'#8fd9f1',blue,1);
    const fig=frame('길이가 같은 묶음',168,join(2,k=>icons(79,39+k*80,k+1)+label(133,49+k*80,'＝')+join(k?b:a,j=>icons(175+j*48,39+k*80,k))));
    return q('한 줄에서 왼쪽과 오른쪽의 길이는 같습니다. 솜사탕 '+(d===2?'2':'1')+'개는 도넛 몇 개의 길이와 같습니까?'+(!d?' 아이스크림 한 개부터 바꾸세요.':''),
      a*b*(d===2?2:1)+'개','아이스크림 한 개는 도넛 '+a+'개입니다. 솜사탕 한 개는 아이스크림 '+b+'개와 같으므로 도넛 '+a+'×'+b+'＝'+a*b+'개입니다.'+(d===2?' 두 개는 '+a*b*2+'개입니다.':''),fig);
  });
}
add('m39a',length);
function stickDigits(c,d){
  const counts=c==='l14a',move=c==='l11a',path=['l14b','l94a'].includes(c);
  const to=(a,t)=>values.filter(b=>[...segments[a]].filter(x=>!segments[b].includes(x)).length===t&&[...segments[b]].filter(x=>!segments[a].includes(x)).length===1);
  if(path){
    const rows=[];
    for(const swap of [true,false])for(const a of values)for(const b of to(a,+swap))for(const z of to(b,+!swap)){
      const first=swap?'옮기기':'더하기',second=swap?'더하기':'옮기기',middle=c==='l94a';
      const fig=sol=>frame('성냥개비 숫자',120,match(61,20,a)+label(165,65,first+' →',blue,16)+(sol?match(253,20,b):rect(241,10,57,94))+label(362,65,second+' →',blue,16)+(middle||sol?match(448,20,z):rect(436,10,57,94)));
      rows.push(q('화살표마다 성냥개비 한 개를 옮기거나 더합니다. 그림의 순서대로 '+(middle?'가운데에 들어갈 숫자를 한 가지 쓰세요.':'서로 다른 세 숫자를 만드는 방법 한 가지를 쓰세요.')+(!d?' 옮길 때는 개수가 같습니다.':d===2?' 각 단계의 막대 수도 쓰세요.':''),
        (middle?String(b):[a,b,z].join(' → '))+(d===2?' / '+[a,b,z].map(x=>segments[x].length).join(', '):''),
        a+'에서 '+(swap?'하나를 옮겨':'하나를 더해')+' '+b+', 다시 '+(swap?'하나를 더해':'하나를 옮겨')+' '+z+' 모양을 만듭니다. 막대 수는 '+[a,b,z].map(x=>segments[x].length).join(' → ')+'개입니다.',fig(false),fig(true)));
    }
    return rows;
  }
  const starts=counts?[2,3,4,5,6,7]:values.filter(a=>to(a,+move).length);
  const rows=[];
  for(const a of starts){
    const all=counts?values.filter(x=>segments[x].length===a):to(a,+move);
    for(const subset of [all,...all.filter(()=>all.length>1).map(x=>[x])]){
      const selected=subset!==all;
      const condition=selected?(subset[0]===all[0]?'가장 작은':subset[0]===all.at(-1)?'가장 큰':'두 번째로 작은'):'';
      const base=counts?'성냥개비 '+a+'개로':('그림의 숫자에서 성냥개비 한 개를 '+(move?'옮겨':'더하여'));
      const fig=frame('성냥개비',115,counts?join(a,j=>line('M'+(270+(j-(a-1)/2)*40)+' 18v72','#b96e30',5)):match(256,18,a));
      rows.push(q(base+' 만들 수 있는 '+condition+' 한 자리 숫자를 '+(selected?'':'모두 ')+'쓰세요.'+(!d?' 0부터 9까지 차례대로 살펴보세요.':d===2?' 가능한 숫자가 더 없는 까닭도 설명하세요.':''),
        subset.join(', '),(counts?'막대 수가 정확히 '+a+'개인':move?'원래 막대에서 한 곳만 비우고 새로 한 곳만 채운':'원래 막대를 그대로 두고 한 곳만 채운')+' 숫자를 0부터 9까지 찾으면 '+all.join(', ')+'입니다.'+(selected?' 이 중 '+condition+' 숫자는 '+subset[0]+'입니다.':''),fig,
        frame('가능한 숫자',115,subset.map((x,j)=>match(256+84*(j-(subset.length-1)/2),18,x)).join(''))));
    }
  }
  return rows;
}
add('l10a l11a l14a l14b l94a',stickDigits);
const cache=new Map();
export function moreFields(c,d){
  if(!groups.has(c))return;
  const key=c+'/'+d;
  if(!cache.has(key)){
    if(cache.size>=8)cache.delete(cache.keys().next().value);
    const [build,j]=groups.get(c);
    cache.set(key,build(c,d,j));
  }
  return cache.get(key);
}
function topological(c,d){
  const alphabet=c==='m28a',matching=c==='m23b'||c==='m96a';
  if(matching)return each(36,n=>{
    const cards=['C','O','T'],keys=c==='m96a'?['ㄷ','ㅁ','ㅜ']:['∪','△','Y'];
    const a=perm([0,1,2],n),b=perm([0,1,2],Math.floor(n/6));
    const fig=sol=>frame('같은 연결 상태 찾기',220,join(3,i=>label(131,51+i*65,cards[a[i]],blue,28)+label(410,51+i*65,keys[b[i]],teal,28)+
      (sol||!d&&!i?line('M167 '+(42+i*65)+'L372 '+(42+65*b.indexOf(a[i])),red,2):'')));
    return q('선을 끊거나 붙이지 않고 휘거나 펴서 같은 모양이 되는 것끼리 이으세요.'+(d===2?' 각 쌍의 끝점 수도 쓰세요.':''),
      a.map(v=>cards[v]+' → '+keys[v]+(d===2?' ('+[2,0,3][v]+'개)':'')).join(', '),
      'C는 끝이 두 곳이고 O는 끝이 없는 고리입니다. T는 세 갈래로 나뉘므로 끝이 세 곳입니다.',fig(false),fig(true));
  });
  return each(60,n=>{
    const a=perm([...(alphabet?'CLMVZN':'ㄱㄴㄷㄹㅡㅣ')],n*37).slice(0,2+d);
    const closed=(alphabet?'OD':'ㅁㅇ')[Math.floor(n/3)%2];
    a.splice(n%(3+d),0,closed);
    return q(alphabet?'알파벳을 선으로 보았을 때 끝점의 개수가 다른 하나를 찾으세요.':'선을 끊거나 붙이지 않고 휘어서 고리 한 개로 만들 수 있는 글자를 찾으세요.',closed,
      closed+'은 끝이 없는 고리입니다. 나머지 글자는 끝이 두 곳입니다.',
      frame('연결 상태',104,a.map((s,j)=>label(270+(j-(a.length-1)/2)*93,65,s,blue,38)).join('')));
  });
}
add('m23b m96a m22a m28a',topological);
function analogies(c,d){
  const kinds=[0,3,4,5,10],mode=['u84a','u106b','u107b'].indexOf(c);
  if(c==='u90a')return each((4+d)*4,n=>{
    const len=4+d,odd=n%len;
    const fig=sol=>frame('세 모양의 겹친 부분',135,join(len,i=>{
      const x=270+(i-(len-1)/2)*87;
      const inside=dot(-10,0,23,'none',blue)+rect(-6,-26,40,48,'none',teal,0)+shape(i===odd?27:0,5,3,'none',13);
      return '<g transform="translate('+x+' 55) rotate('+90*((Math.floor(n/len)+i)%4)+')">'+inside+'</g>'+label(x,122,signs[i],sol&&i===odd?red:blue,17);
    }));
    return q('세 도형이 한꺼번에 겹치는 부분이 없는 그림을 찾으세요.'+(!d?' 원과 네모부터 보세요.':d===2?' 이유도 쓰세요.':''),signs[odd],'원과 네모가 겹치는 부분을 살펴보면 '+signs[odd]+'에서만 그 안에 세모가 들어오지 않습니다.',fig(false),fig(true));
  });
  return each(20,i=>{
    const a=i%5,b=(a+1+Math.floor(i/5))%5;
    const pic=sol=>frame('두 줄의 관계',224,join(4,j=>{
      const x=198+j%2*144,y=58+Math.floor(j/2)*108,type=kinds[j<2?a:b],right=j%2;
      const cell=rect(x-72,y-54,144,108,'white','#7c99b9',0,1);
      if(j===3&&!sol)return cell+label(x,y+8,'?');
      if(mode===0)return cell+(right?shape(x,y-22,type,blue,17)+shape(x,y+22,type,blue,17):shape(x,y,type,blue,17));
      if(mode===1)return cell+shape(x,y,type,'none',40)+(right?shape(x,y,type,'#ffbd39',15):'');
      return cell+shape(x,y,type,right?'#fa9842':blue,26);
    }));
    const rule=['같은 모양 두 개를 위아래로 놓습니다.','같은 모양을 작게 그려 안에 넣고 노란색으로 칠합니다.','모양과 크기는 그대로 두고 주황색으로 바꿉니다.'][mode];
    return q('윗줄과 같은 규칙으로 물음표 자리에 알맞은 그림을 그리세요.'+(!d?' '+['개수를','안쪽 모양을','색깔을'][mode]+' 살펴보세요.':d===2?' 바뀐 점도 쓰세요.':''),'풀이 그림 참고',rule,pic(false),pic(true));
  });
}
add('u84a u106b u107b u90a',analogies);
function roll(c,d){
  const size=6+d*2;
  return each(size*4,n=>{
    const start=n%size,step=[1,-1,2,-2][Math.floor(n/size)];
    const at=i=>(start+size*3+i*step)%size;
    const pic=sol=>frame('바둑돌이 움직이는 규칙',120,join(6,i=>{
      const x=47+89*i,y=52;
      const polar=(j,r)=>[x+r*Math.sin(j*2*Math.PI/size),y-r*Math.cos(j*2*Math.PI/size)];
      return dot(x,y,39,'white',blue,1)+join(size,j=>line('M'+x+' '+y+'L'+polar(j,39).join(' '),blue,1))+
        (i!==5||sol?dot(...polar(at(i)+.5,27),6,'#172634','none'):'')+label(x,113,i+1,blue,15);
    }));
    return q('규칙을 찾아 여섯 번째 그림에서 검은 바둑돌이 놓일 곳을 표시하세요.'+(!d?' 한 번에 몇 칸씩 움직이는지 보세요.':''),
      '맨 위 선에서 시계 방향으로 '+(at(5)+1)+'번째 칸','바둑돌은 '+(step>0?'시계':'시계 반대')+' 방향으로 '+Math.abs(step)+'칸씩 옮겨 갑니다. 맨 위 선에서 시계 방향으로 세면 '+seq(6,j=>at(j)+1).join(' → ')+'번째 칸입니다.',pic(false),pic(true));
  });
}
add('u66b',roll);
