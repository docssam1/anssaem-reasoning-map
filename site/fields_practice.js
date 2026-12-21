import {label,rect,dot,line,frame} from './fields_figures.js';
const blue='#164976',red='#c23348',mint='#dff5ef',dark='#263c51';
const range=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((s,x)=>s+x,0);
const join=(n,f)=>range(n).map(f).join('');
const repeat=(a,n)=>range(n).map(()=>a);
const sorted=a=>[...a].sort((x,y)=>x-y);
function mix(a,k){
  const left=[...a];
  return a.map(()=>{k=(Math.imul(1664525,k)+1013904223)>>>0;return left.splice(Math.floor(k/4294967296*left.length),1)[0]});
}
const centered=(i,len,w)=>270+(i-(len-1)/2)*w;
function question(prompt,answer,solution,visual='',solpic=''){
  return {prompt,answer:String(answer),solution,visual,solpic,kind:'유사문제'};
}
const cardIds='u36a u36b u37a u37b u39a u39b u41b u42a u42b u43b u99a'.split(' ');
const weightIds='m45a m46a m47a m50a m51a m51b m52a m53a m54a m54b m55a m100a'.split(' ');
const graphIds='l57a l58a l58b l60a l60b l61a l62a l63b l64a l65a l65b l66a l67a l102a l103a'.split(' ');
export const focusedCodes=new Set([...cardIds,...weightIds,...graphIds]);
export function focusedPractice(code,n,d){
  const i=[...focusedCodes].indexOf(code),seed=(i+1)*991+n*439+d*1289;
  if(cardIds.includes(code))return cardTask(code,n,d,seed);
  if(weightIds.includes(code))return weights(code,n,d,seed);
  return graphs(code,n,d,seed);
}
function cardTask(code,n,d,seed){
  const hard=d===2,easy=!d;
  if(code==='u43b'){
    const start=hard?7+n%4:easy?1+n%9:7+n%5;
    const months=range(1+d).map(i=>start+i),end=(easy?11:hard?22:15)+n%(easy?9:7);
    const dates=months.flatMap(m=>range(end).map(i=>String(m)+(i+1))).filter(s=>s===[...s].reverse().join(''));
    const unique=[...new Set(dates)];
    return question(`월과 일을 이어 씁니다. 예를 들어 4월 7일은 47로 씁니다. ${months.map(m=>m+'월').join(', ')}의 1일부터 ${end}일까지 앞뒤로 읽어도 같은 수를 모두 쓰세요.`,unique.join(', '),
      `앞자리와 끝자리가 같은 날짜부터 찾습니다. 가운데 숫자도 앞뒤로 같은지 확인하면 ${unique.join(', ')}입니다.`);
  }
  const pool=sorted(mix(range(9).map(i=>i+1),seed).slice(0,3+d));
  if(code==='u37b'){
    const cutoff=pool[1+n%(pool.length-1)]*100;
    const out=pool.filter(x=>100*x<cutoff).flatMap(x=>pool.filter(y=>y!==x).map(y=>x*101+y*10));
    return question(`숫자 ${pool.join(', ')}가 적힌 카드가 각각 2장씩 있습니다. ${cutoff}보다 작은 세 자리 수 중 거꾸로 읽어도 같은 수는 모두 몇 개입니까?`,
      out.length+'개',`첫 숫자와 끝 숫자가 같아야 합니다. 같은 카드는 두 장뿐이므로 가운데에는 다른 숫자를 놓습니다. 가능한 수는 ${out.join(', ')}입니다.`);
  }
  if(['u36a','u39a','u42a','u42b','u99a'].includes(code))pool[0]=0;
  if(code==='u37a')pool.splice(0,pool.length,1,2,...mix([3,4,5,6,7,8,9],seed).slice(0,d+1));
  const a=mix(pool,seed+133);
  const cards=join(a.length,i=>{const x=centered(i,a.length,74);return rect(x-30,6,60,68,'#eef7fe',blue,8)+label(x,51,a[i],blue,30)});
  const pic=frame('수 카드',83,cards);
  const start=code==='u99a'?'수 카드 두 장을 뽑아 두 자리 수를 만듭니다. ':'아래 수 카드 중에서 두 장을 골라 두 자리 수를 만듭니다. ';
  const nums=sorted(pool.filter(Boolean).flatMap(x=>pool.filter(y=>y!==x).map(y=>10*x+y)));
  if(code==='u42b'){
    const first=pool[1+n%(pool.length-1)];
    const options=sorted(pool.filter(x=>x!==first).flatMap(x=>pool.filter(y=>y!==x&&y!==first).map(y=>100*first+x*10+y)));
    const rank=easy?2:Math.min(options.length,3+d+n%4);
    return question(`아래 수 카드 중 세 장을 골라 세 자리 수를 만듭니다. 백의 자리 숫자가 ${first}인 수 중 ${rank}번째로 작은 수를 구하세요.`,options[rank-1],
      `숫자 ${first} 카드를 맨 앞에 놓고 남은 카드에서 십의 자리, 일의 자리 순으로 작은 수부터 고릅니다. ${options.slice(0,rank).join(' → ')}입니다.`,pic);
  }
  if(code==='u39b'){
    const count=4+d,offset=n%(nums.length-count+1),list=nums.slice(offset,offset+count);
    const holes=range(d+1).map(x=>x+1);
    const stairs=show=>frame('수 카드와 계단',254,cards+join(count,i=>{
      const x=centered(i,count,76),y=226-22*i,missing=holes.includes(i);
      return rect(x-38,y-27,76,49+22*i,'#fff9ed',blue,1)+label(x,y+2,missing&&!show?'□':list[i],missing?red:blue);
    }));
    return question(start+'만들 수 있는 수를 작은 수부터 빠짐없이 차례로 놓은 계단의 일부입니다. 빈칸에 들어갈 수를 낮은 곳부터 쓰세요.',
      holes.map(i=>list[i]).join(', '),`십의 자리가 같을 때는 일의 자리를 비교합니다. ${list[0]}부터 순서대로 쓰면 ${list.join(', ')}입니다.`,stairs(false),stairs(true));
  }
  let condition,valid,all=false,why;
  if(code==='u37a'){
    const odd=n%2;
    condition=`십의 자리 숫자는 ${odd?'홀수':'짝수'}이고 일의 자리 숫자는 ${odd?'짝수':'홀수'}인 수`;
    valid=nums.filter(x=>Math.floor(x/10)%2===odd&&x%2!==odd);
    all=true;why='십의 자리에 놓을 수 있는 카드를 정하고, 일의 자리에는 홀짝이 다른 카드를 놓습니다.';
  }else if(code==='u41b'){
    const gap=1+n%3;
    condition=`십의 자리 숫자가 일의 자리 숫자보다 ${gap===1?'큰':gap+' 이상 큰'} 수`;
    valid=nums.filter(x=>Math.floor(x/10)-x%10>=gap);
    if(!valid.length)return;
    why=`각 카드보다 ${gap} 이상 작은 숫자를 오른쪽에 놓습니다.`;
  }else if(code==='u42a'){
    const pair=nums[n%nums.length],target=Math.floor(pair/10)+pair%10;
    condition=`십의 자리와 일의 자리 숫자의 합이 ${target}인 수`;all=true;
    valid=nums.filter(x=>Math.floor(x/10)+x%10===target);
    why='합이 맞는 두 장을 골라 자리를 바꿉니다. 0은 앞에 올 수 없습니다.';
  }else{
    const both=['u39a','u99a'].includes(code);
    const lo=code==='u99a'||hard?nums[n%Math.floor(nums.length/2)]:pool[1]*10;
    const hi=nums.at(-1-n%2);
    condition=lo+'보다 크고 '+hi+'보다 작은 수';
    if(!both)condition=lo+'보다 큰 수';
    valid=nums.filter(v=>v>lo&&(!both||v<hi));
    if(!valid.length)return;
    why='십의 자리부터 정합니다. 기준이 되는 수와 같은 수는 넣지 않습니다.';
  }
  return question(start+condition+(all?'를 모두 쓰세요.':'는 모두 몇 개입니까?'),all?valid.join(', '):valid.length+'개',
    why+` 조건에 맞는 수는 ${valid.join(', ')}입니다.`+(all?'':` 모두 ${valid.length}개입니다.`),pic);
}

function weights(code,n,d,seed){
  const easy=d===0,hard=d===2;
  const things=mix(['토끼','하마','기린','사슴','여우','곰','물개','고래','나비','오리'],seed);
  const symbols=mix(['㉠','㉡','㉢','㉣','㉤'],seed);
  const [x,y,z,w]=symbols;
  const a=2+n%4,b=2+d+n%3;
  const rows=(title,pairs)=>frame(title,pairs.length*59+10,pairs.map(([l,r],i)=>rect(10,6+i*59,520,52,i%2?'#f2f7fa':mint,'none')+label(137,41+i*59,l)+label(270,41+i*59,'=')+label(403,41+i*59,r,dark,r.length>12?16:21)).join(''));
  if(code==='m51b'||code==='m55a'||code==='m45a'||code==='m53a'){
    if(code==='m51b'){
      const g=(n+2)*10,h=(n+1+d)*5,k=1+d;
      return question(`저울이 모두 수평입니다. 사탕 ${k}개와 젤리 ${a}개의 무게를 합하면 초콜릿 1개의 무게와 같습니다. 초콜릿 1개는 몇 g입니까?`,(g*k+h*a)+'g',
        `사탕 1개는 ${2*g} ÷ 2 = ${g}g, 젤리 1개는 ${h*b} ÷ ${b} = ${h}g입니다. ${g} × ${k} + ${h} × ${a} = ${g*k+h*a}g입니다.`,rows('같은 무게',[['사탕 2개',2*g+'g'],['젤리 '+b+'개',b*h+'g']]));
    }
    if(code==='m55a'){
      const total=(n+2)*b*a;
      return question(`금화 한 개의 무게는 ${total}g입니다. 파란 추 한 개와 빨간 추 한 개의 무게를 각각 구하세요.`,
        `파란 추 ${total/a}g, 빨간 추 ${n+2}g`,`금화의 무게를 ${a}로 나누면 파란 추 한 개는 ${total/a}g입니다. 이를 다시 ${b}로 나누면 빨간 추 한 개는 ${n+2}g입니다.`,rows('저울에서 같은 무게',[['금화 1개','파란 추 '+a+'개'],['파란 추 1개','빨간 추 '+b+'개']]));
    }
    const common=1+n%5,delta=1+d+n%2;
    if(code==='m53a'){
      const inv=!!(n%2),names=inv?['다리미','선풍기']:['선풍기','다리미'];
      return question(`빨간 추가 파란 추보다 무겁습니다. 다음 두 물건 중 어느 것이 더 무겁습니까?`,names[0],
        `두 물건에 해당하는 추에서 파란 추 ${common}개씩을 빼면 빨간 추 ${delta}개와 파란 추 ${delta}개가 남습니다. 빨간 추 쪽이 더 무겁습니다.`,
        rows('같은 무게',[[names[0]+' 1개',`빨간 추 ${delta}개와 파란 추 ${common}개`],[names[1]+' 1개',`파란 추 ${delta+common}개`]].sort((a,b)=>a[0].localeCompare(b[0],'ko'))));
    }
    const order=n%2?['수첩','공책']:['공책','수첩'];
    return question('양팔저울에서 무게를 재었더니 다음과 같았습니다. 수첩과 공책 중 더 무거운 것을 쓰세요.',order[0],
      `양쪽에서 지우개 ${common}개씩을 덜어 내면 ${order[0]} 쪽에 지우개 ${delta}개만큼의 무게가 더 남습니다.`,rows('같은 무게',[[order[0]+' 1권','지우개 '+(common+delta)+'개'],[order[1]+' 1권','지우개 '+common+'개']].sort((a,b)=>a[0].localeCompare(b[0],'ko'))));
  }
  if(code==='m54a'){
    const sortedKeys=[x,y,z].sort();
    const low=(d+1)*2+n,step=1+(n+d)%4,mid=low+step,hi=mid+step;
    return question(`구슬 ${x}, ${y}, ${z}의 무게는 ${low}g, ${mid}g, ${hi}g 중 하나로 서로 다릅니다. ${z} 쪽이 ${x} 쪽보다 무겁습니다. ${sortedKeys.join(', ')} 순서로 무게를 쓰세요.`,
      sortedKeys.map(s=>({[x]:low,[y]:mid,[z]:hi})[s]+'g').join(', '),`${low} + ${hi} = ${mid} × 2이므로 ${y}의 무게가 가운데입니다. 무거운 구슬 ${z}의 무게는 ${hi}g입니다.`,rows('같은 무게',[[x+' 1개와 '+z+' 1개',y+' 2개']]));
  }
  if(code==='m52a'||code==='m54b'){
    const four=code==='m54b',pairs=[[x+' '+b+'개',y+' 1개'],[y+' '+(a+d)+'개',z+' '+(a+d-1)+'개']];
    if(four)pairs.push([z+' '+(n+2)+'개',w+' '+(n+1)+'개']);
    const results=symbols.slice(0,four?4:3);
    return question('같은 기호의 구슬은 무게가 같습니다. 한 개의 무게가 가벼운 것부터 차례로 기호를 쓰세요.',results.join(', '),
      '무게가 같을 때 개수가 더 많은 쪽의 구슬 한 개가 더 가볍습니다. '+results.join(' < ')+' 순입니다.',rows('같은 무게',mix(pairs,seed)));
  }
  const count=3+d,light=code==='m47a'||code==='m50a',second=code==='m51a',all=code==='m100a';
  const order=code==='m50a'?mix(['민서','한결','지우','하윤','서진','유나','서준'],seed).slice(0,count):things.slice(0,count);
  const noun=code==='m50a'?'친구':'동물 인형';
  const links=mix(range(count-1),seed+1);
  const visual=frame('시소의 기울기',120*Math.ceil((count-1)/2),links.map((i,j)=>{
    const cx=135+j%2*270,cy=74+120*Math.floor(j/2),dir=(n+i+d)%2?1:-1;
    return line(`M${cx-17} ${cy+30}l17 -30 17 30Z`,dark,2,'#c8dfeb')+
      line(`M${cx-108} ${cy-dir*21}l216 ${dir*42}`,dark,5)+join(2,h=>{
        const dx=h?1:-1,heavy=dir===dx,xx=cx+dx*81,yy=cy+dir*dx*15.75;
        return rect(xx-35,yy-40,70,37,mint,blue,8)+label(xx,yy-14,order[i+Number(heavy)],blue,20);
      })+dot(cx,cy,5,'white',dark);
  }).join(''));
  const ask=all?'무거운 순서대로 이름을 모두 쓰세요.':(light?'가장 가벼운':second?'두 번째로 무거운':'가장 무거운')+' '+noun+'의 이름을 쓰세요.';
  return question('시소의 양쪽 끝에서 받침점까지의 거리는 같습니다. '+ask,
    all?[...order].reverse().join(', '):order.at(light?0:second?-2:-1),
    '내려간 쪽이 더 무겁습니다. 시소마다 함께 나온 이름을 찾아 비교하면 가벼운 순서로 '+order.join(' → ')+'입니다.',visual);
}

function graphs(code,n,d,seed){
  const count=3+d,bins=range(count);
  const resolve=(a,unit='명')=>a.map(x=>x+unit).join(', ');
  const names=mix(['민서','지우','하준','수빈','지호','유나','시우','소윤'],seed);
  const base=2+n%4;
  // A missing value is marked explicitly so it cannot be read as zero.
  function dataTable(labels,values,y=6,unit='명',showSum=false){
    const w=Math.min(125,516/(labels.length+Number(showSum))),len=labels.length+Number(showSum);
    return join(len,i=>{
      const x=centered(i,len,w);
      return rect(x-w/2,y,w,35,mint,blue,0)+rect(x-w/2,y+35,w,36,'white',blue,0)+
        label(x,y+24,labels[i]??'합계',dark,18)+label(x,y+60,values[i]==null?'□':values[i]+unit,blue,18);
    });
  }
  function plot(labels,values,y,cap){
    const w=Math.min(105,500/labels.length),step=Math.min(24,188/cap),bottom=y+step*cap;
    return join(labels.length,i=>{
      const x=centered(i,labels.length,w);
      return rect(x-w/2,y,w,cap*step,'#f9fbff','#a3b8c9',0)+label(x,bottom+23,labels[i],dark,17)+
        (values[i]==null?label(x,bottom-8,'?',red,19):join(values[i],j=>dot(x,bottom-(j+.5)*step,step*.37,'white',blue,2)));
    });
  }
  function summary(labels,v,hidden,unit='명',tableOnly=false,hideGraph=[]){
    const cap=Math.max(...v)+1;
    const filled=sol=>frame('표와 그래프',tableOnly?89:134+Math.min(188,24*cap),
      dataTable(labels,[...v.map((x,i)=>sol||!hidden.includes(i)?x:null),sum(v)],6,unit,true)+
      (tableOnly?'':plot(labels,v.map((x,i)=>sol||!hideGraph.includes(i)?x:null),94,cap)));
    return [filled(false),filled(true)];
  }
  const letters=['㉠','㉡','㉢','㉣','㉤'];
  if(['l57a','l58b','l102a','l62a','l58a'].includes(code)){
    const buttons=code==='l58a'||code==='l58b',weather=code==='l62a';
    const keys=({l57a:['딸기','초코','바닐라','녹차','포도'],l58b:['○','△','□'],l102a:['그네','시소','정글짐','미끄럼틀','철봉'],l62a:['맑음','흐림','비','눈','안개'],l58a:['빨강','파랑','주황']})[code].slice(0,count);
    const freq=mix(range(keys.length).map(i=>i+1+((n+d)%2)),seed);
    if(weather)freq[freq.length-1]+=28-sum(freq);
    if(buttons)freq[n%3]+=d;
    const seq=mix(freq.flatMap((q,i)=>repeat(i,q)),seed+n+1);
    const holes=seq.map((x,i)=>2+(i+2*x+n)%3);
    const byHole=[2,3,4].map(h=>holes.filter(x=>x===h).length);
    const cols=weather?7:buttons?6:5,dy=buttons?48:weather?32:35,top=dy*Math.ceil(seq.length/cols)+14;
    const unit=buttons?'개':weather?'일':'명';
    const pic=sol=>frame('분류하여 세기',top+(code==='l58a'?170:88),seq.map((k,i)=>{
      const x=centered(i%cols,cols,510/cols),y=8+dy*(Math.floor(i/cols)+.5);
      if(code==='l58b')return label(x,y+9,keys[k],blue,29);
      if(code==='l58a')return dot(x,y,19,[red,blue,'#ff8c1f'][k],'none')+join(holes[i],j=>dot(x+8*Math.cos(2*Math.PI*j/holes[i]),y+8*Math.sin(2*Math.PI*j/holes[i]),2.6,'white','none'));
      return label(x,y+6,keys[k],blue,17);
    }).join('')+dataTable(keys,sol?[...freq,seq.length]:[],top,unit,true)+
      (code==='l58a'?dataTable(['구멍 2개','구멍 3개','구멍 4개'],sol?[...byHole,seq.length]:[],top+82,unit,true):''));
    const intro=({l57a:'한 사람씩 좋아하는 아이스크림을 골랐습니다.',l58a:'단추를 색깔과 구멍 수에 따라 각각 나누세요.',l58b:'단추를 모양별로 나누세요.',l102a:'한 사람씩 좋아하는 놀이 기구를 골랐습니다.',l62a:'4주 동안 하루에 한 번씩 날씨를 기록했습니다.'})[code];
    const second=code==='l102a'?keys[freq.indexOf(sorted(freq).at(-2))]:'';
    return question(intro+' 표를 완성하세요.'+(second?' 두 번째로 많이 고른 놀이 기구도 쓰세요.':''),
      resolve(freq,unit)+(code==='l58a'?' / '+resolve(byHole,unit):'')+' / 합계 '+seq.length+unit+(second?' / '+second:''),
      '한 줄씩 살피며 센 곳에 표시합니다. '+keys.map((x,i)=>x+' '+freq[i]+unit).join(', ')+'입니다. '+(code==='l58a'?'구멍이 2개, 3개, 4개인 단추도 따로 세면 '+resolve(byHole,unit)+'입니다. ':'')+
      `합계는 ${freq.join(' + ')} = ${seq.length}입니다.`+(second?' 두 번째로 많은 수는 '+sorted(freq).at(-2)+'명입니다.':''),pic(false),pic(true));
  }
  if(code==='l67a'){
    const lo=3+n%4,hi=lo+4+d+n%3,gap=hi-lo+1+n%2,v=mix([lo,hi,...range(d+1).map(x=>lo+x+1)],seed);
    const options=[hi-gap,lo+gap],allNames=names.slice(0,v.length+1),x=allNames.at(-1);
    const graph=frame('회장 선거 득표수',234,join(allNames.length,i=>{
      const cx=centered(i,allNames.length,82);
      return label(cx,223,allNames[i],blue,18)+(i<v.length?rect(cx-25,196-v[i]*11,50,v[i]*11,mint,blue,2)+label(cx,188-v[i]*11,v[i]+'표',blue,17):label(cx,182,'?',red,24));
    }));
    return question(`회장 선거에서 가장 많은 표와 가장 적은 표의 차는 ${gap}표입니다. 마지막 후보가 받을 수 있는 표의 수를 모두 쓰세요.`,resolve(options,'표'),
      `알려진 표의 차는 ${hi} − ${lo} = ${hi-lo}표입니다. ${x} 후보가 가장 적으면 ${hi} − ${gap} = ${options[0]}표, 가장 많으면 ${lo} + ${gap} = ${options[1]}표입니다.`,graph);
  }
  if(code==='l63b'){
    const vals=mix(bins.map(i=>i+base),seed),wrong=n%count;
    const pic=frame('그래프 읽기',249,plot(letters.slice(0,count),vals,6,Math.max(...vals)+1));
    return question('○ 한 개는 한 명입니다. 그래프를 잘못 읽은 친구의 이름을 쓰세요. '+bins.map(i=>names[i]+' “'+letters[i]+'은 '+(vals[i]+Number(i===wrong))+'명이야.”').join(' '),
      names[wrong],`${letters[wrong]}의 ○는 ${vals[wrong]}개입니다. ${vals[wrong]+1}명이라고 읽은 ${names[wrong]}의 말이 틀렸습니다.`,pic);
  }
  if(['l64a','l65b'].includes(code)){
    const sport=code==='l65b',gap=sport?1+n%3:0,keys=(sport?['야구','배구','축구','농구','수영']:['토끼','기린','곰','사슴','여우']).slice(0,count);
    const v=[base+gap,base,...range(count-2).map(i=>1+(n+i)%base)];
    const pic=sol=>frame('○ 한 개는 한 명',236,plot(keys,sol?v:[null,null,...v.slice(2)],7,Math.max(...v)+1));
    return question(`학생 ${sum(v)}명이 좋아하는 ${sport?'운동':'동물'}을 한 가지씩 골랐습니다. ○ 한 개는 한 명입니다. `+
      (sport?`야구를 고른 학생은 배구를 고른 학생보다 ${gap}명 더 많습니다. 가장 많이 고른 운동과 그 학생 수를 쓰세요.`:'토끼와 기린을 고른 학생 수가 같습니다. 두 칸의 그래프를 완성하세요.'),
      sport?'야구, '+v[0]+'명':resolve(v.slice(0,2)),
      `두 칸에 들어갈 학생은 ${sum(v)} − ${sum(v.slice(2))} = ${v[0]+v[1]}명입니다. `+
      (sport?`더 많은 ${gap}명을 빼고 반으로 나누면 배구는 ${base}명입니다. 야구는 ${base+gap}명으로 가장 많습니다.`:`똑같이 나누면 ${base}명씩입니다.`),pic(false),pic(true));
  }
  if(['l60a','l65a','l66a'].includes(code)){
    const labels=code==='l60a'?['봄','여름','가을','겨울']:code==='l65a'?['배','사과','포도','감','귤']:['1반','2반','3반','4반','5반'];
    const delta=1+n%3,values=[base,base+delta,base+delta+d+1,1+n%5,2+n%6].slice(0,labels.length);
    const clues=`${labels[1]} 칸은 ${labels[0]} 칸보다 ${delta}명 더 많고, ${labels[2]} 칸은 ${labels[1]} 칸보다 ${d+1}명 더 많습니다.`;
    const tableOnly=code==='l65a',hidden=[1,2,3];
    const intro=code==='l60a'?'태어난 계절을 조사했습니다. ':tableOnly?'좋아하는 과일을 한 가지씩 조사했습니다. ':'각 반에서 안경을 쓴 학생 수를 조사했습니다. ';
    return question(intro+clues+(tableOnly?' 표를 완성하세요.':' 표와 그래프를 완성하세요. ○ 한 개는 한 명입니다.'),resolve(values),
      `${base} + ${delta} = ${values[1]}명이고, ${values[1]} + ${d+1} = ${values[2]}명입니다. 합계에서 나머지 칸의 수를 빼면 ${labels[3]} 칸은 ${sum(values)} − ${sum(values)-values[3]} = ${values[3]}명입니다.`,...summary(labels,values,hidden,'명',tableOnly,hidden));
  }
  const labels=({l60b:['공원','바다','산','계곡','들판'],l61a:['김치','나물','두부','당근','파'],l103a:['축구','술래잡기','피구','줄넘기','야구']})[code].slice(0,count);
  const values=mix(bins.map(i=>1+(n+2*i+d)%8),seed),fromTable=code==='l60b';
  const blank=fromTable?[]:[0,2],plotBlank=fromTable?bins:[1,2];
  return question((fromTable?'표를 보고 그래프에 ○를 그리세요.':'표와 그래프의 빈칸을 채우세요.')+' ○ 한 개는 한 명입니다.',resolve(values),
    (fromTable?'표에 적힌 수만큼 아래부터 ○를 그립니다.':`그래프에서 첫 칸은 ${values[0]}명, 표에서 둘째 칸은 ${values[1]}명입니다. 셋째 칸은 합계에서 나머지를 빼면 ${sum(values)} − ${sum(values)-values[2]} = ${values[2]}명입니다.`)+` 모두 ${sum(values)}명입니다.`,...summary(labels,values,blank,'명',false,plotBlank));
}
