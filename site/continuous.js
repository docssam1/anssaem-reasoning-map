import {newLimits,buildMore} from './olympiad_more.js';
import {small,sizes,shortTopics} from './short_ranges.js';
import {topics} from './continuous_ids.js';

const list=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((x,y)=>x+y,0);
const result=(prompt,answer,solution,hint,visual='',solpic='')=>({prompt,answer:String(answer),solution,hint,visual,solpic});
const minutes=s=>Math.floor(s/60)+'분 '+s%60+'초';
const labels=['일','십','백','천','만'];
function counts(a,b,step=1){
  const rows=list(10,()=>Array(String(b).length).fill(0));
  for(let x=a;x<=b;x+=step){
    for(let j=0,t=x;t>0;j++,t=Math.floor(t/10))rows[t%10][j]++;
  }
  return rows;
}
function frequency(k,i,e,h){
  const odd=['2c1','2t3','2t10'].includes(k),even=k==='2y2',step=odd||even?2:1;
  const restricted=['2y1','2t2','2t3'].includes(k);
  let a=restricted?(e?51:k==='2t3'?307:k==='2t2'?300:100):even?2:1;
  let b=(h?1001:e?103:303)+i*step;
  if(k==='2t3')b+=200;
  if(k==='2t2'&&!e)b+=180;
  if(even)b++;
  if(k==='2c2')b=h?10001+i:e?101+i:5000+i;
  if(k==='2y3')b=(e?40:h?500:70)+i%60;
  if(k==='2t4')b=(h?1100:e?110:300)+i;
  const rows=counts(a,b,step);
  const omit=h&&k!=='2y3';
  const from=a+step*(4+i%7),to=from+step*(15+i%12);
  if(omit){
    const except=counts(from,to,step);
    rows.forEach((places,digit)=>places.forEach((value,j)=>places[j]=value-(except[digit][j]||0)));
  }
  const freq=rows.map(sum),all=sum(freq);
  const category=odd?'홀수':even?'짝수':'자연수';
  const except=omit?`단, ${from}부터 ${to}까지는 건너뛰었다. `:'';
  const start=`${a}부터 ${b}까지의 ${category}를 차례로 썼다. `+except;
  const support=e?' (한 자리씩 나누어 세어라.)':'';
  const hint='한 자리만 보이게 구멍을 뚫었다고 생각하고 일의 자리부터 차례로 세어 봅시다.';
  const deduction=omit?`${from}부터 ${to}까지 건너뛴 부분은 각 자리에서 빼고 셉니다.\n`:'';
  const work=n=>`숫자 ${n}${omit?"(건너뛴 부분 제외)":""} → ${rows[n].map((v,j)=>labels[j]+'의 자리 '+v+'번').join(', ')}. 합하면 ${freq[n]}번입니다.`;
  const d=1+i%9,other=d%9+1;
  if(k==='2y3'){
    const t=2+Math.floor(i/60)%3,gap=e?0:h?3:2;
    const p=`숫자 ${d} 한 개를 쓰는 데 ${t+1}초, 다른 숫자 한 개를 쓰는 데 ${t}초가 걸린다. 1부터 ${b}까지 자연수를 차례로 쓸 때 ${gap?'한 수를 쓴 뒤 다음 수를 쓰기 전까지 '+gap+'초씩 쉰다. ':''}모두 몇 초가 걸리는지 구하여라.`;
    const pause=gap*(b-1);
    return result(p,(t*all+freq[d]+pause)+'초',work(d)+`\n숫자는 모두 ${all}개입니다. 모두 ${t}초씩 걸린다고 보고 숫자 ${d}마다 1초씩 더합니다.`+
      (gap?` 마지막에는 쉬지 않으므로 쉬는 시간은 ${gap}×${b-1}=${pause}초입니다.`:'')+`\n${t}×${all}+${freq[d]}${gap?'+'+pause:''}=${t*all+freq[d]+pause}초입니다.`,hint);
  }
  if(k==='2t9'){
    const removed=[d,other,other%9+1],n=sum(removed.map(x=>freq[x]));
    return result(start+`숫자 ${removed.join(', ')} 대신 각각 별표를 하나씩 그렸다. 별표를 빼면 실제로 쓴 숫자는 낱개로 모두 몇 개인지 구하여라.`+support,
      all-n+'개',removed.map(work).join('\n')+`\n원래 숫자는 ${all}개이고 별표는 ${n}개이므로 ${all}−${n}=${all-n}개입니다.`,hint);
  }
  if(k==='2t4'){
    const [x,y]=freq[1]>=freq[9]?[1,9]:[9,1];
    return result(start+`숫자 1과 9를 쓴 횟수의 차를 구하여라.`+support,Math.abs(freq[1]-freq[9])+'번',work(1)+'\n'+work(9)+`\n${freq[x]}−${freq[y]}=${freq[x]-freq[y]}번입니다.`,hint);
  }
  if(['2y1','2t1','2t2'].includes(k))return result(start+`숫자 ${d}${'13678'.includes(String(d))?'과':'와'} ${other}${'13678'.includes(String(other))?'을':'를'} 각각 몇 번씩 썼는지 구하여라.`+support,
    `${d} → ${freq[d]}번, ${other} → ${freq[other]}번`,work(d)+'\n'+work(other),hint);
  if(['2c1','2c2','2y2','2t3'].includes(k)){
    const digit=odd?1+2*(i%5):even?2+2*(i%4):d;
    return result(start+`숫자 ${digit}${'13678'.includes(String(digit))?'을':'를'} 모두 몇 번 썼는지 구하여라.`+support,freq[digit]+'번',work(digit),hint);
  }
  const ds=odd?[1,3,5,7,9]:list(10);
  const ordered=[...new Set(ds.map(x=>freq[x]))].sort((x,y)=>y-x);
  const group=n=>ds.filter(x=>freq[x]===n).join(', ');
  const proof=ordered.map(n=>group(n)+' → '+n+'번').join('\n');
  const large=ordered[0],small=ordered.at(-1);
  const explain=deduction+'각 숫자가 일의 자리, 십의 자리 등 각 자리에 나온 횟수를 더해 같은 횟수끼리 묶습니다.\n'+proof;
  if(k==='2t10')return result(start+'숫자 1, 3, 5, 7, 9 중 가장 많이 쓴 숫자와 가장 적게 쓴 숫자의 횟수 차를 구하여라.'+support,(large-small)+'번',explain+`\n${large}−${small}=${large-small}번입니다.`,hint);
  const pages=`책에 1쪽부터 ${b}쪽까지 쪽 번호를 적었다. `+except;
  if(k==='2t6')return result(pages+'0부터 9까지의 숫자를 많이 쓴 순서대로 나열하여라. 횟수가 같으면 한데 묶어라.'+support,ordered.map(n=>'('+group(n)+')').join(' → '),explain,hint);
  if(k==='2t5')return result(pages+'가장 많이 쓴 숫자는 몇 번 썼는지 구하여라.'+support,large+'번',explain,hint);
  const low=k==='2t7',n=low?small:large;
  return result((low?start:pages)+`가장 ${low?'적게':'많이'} 쓴 숫자를 모두 찾고 각각 몇 번 썼는지 구하여라.`+support,
    group(n)+' ('+n+'번)',explain,hint);
}

function lengths(k,i,e,h){
  let b=(e?101:h?1010:250)+i;
  if(k==='14y1')b+=h?1350:e?0:950;
  if(k==='14t7'&&h)b+=100;
  if(k==='14y2')b+=4*i;
  if(k==='14y2')while((b<1000?189+3*(b-99):2889+4*(b-999))%5)b++;
  const width=String(b).length,base=10**(width-1),before=width===4?2889:189;
  const n=before+(b-base+1)*width;
  const hint='한 자리 수, 두 자리 수처럼 자릿수가 바뀌는 곳에서 끊어 봅시다.';
  const helper=e?' (1부터 99까지 쓴 숫자는 189개이다.)':'';
  const proof=`1부터 ${base-1}까지 쓴 숫자는 ${width===4?'9+90×2+900×3':'9+90×2'}=${before}개입니다.`;
  const forward=proof+`\n${base}부터 ${b}까지는 ${b-base+1}개이므로 ${before}+${b-base+1}×${width}=${n}개입니다.`;
  const backward=proof+`\n(${n}−${before})÷${width}=${b-base+1}이므로 ${base}부터 ${b-base+1}번째 수인 ${b}까지 썼습니다.`;
  const pages=`1쪽부터 ${b}쪽까지 쪽 번호를 차례로 적었다. `;
  const write=`1부터 ${b}까지 자연수를 차례로 `;
  const t=e?1:i%4+2,gap=1+i%3;
  switch(k){
    case '14c1':return result(`숫자 한 자리를 인쇄하는 데 ${t}초가 걸립니다. 1부터 ${b}까지 차례로 인쇄하면 몇 초가 걸립니까?`+helper,n*t+'초',forward+`\n${n}×${t}=${n*t}초입니다.`,hint);
    case '14c2':return result(`1쪽부터 차례로 쪽 번호를 적었더니 숫자를 모두 ${n}개 썼습니다. 마지막은 몇 쪽입니까?`+helper,b+'쪽',backward,hint);
    case '14t1':return result(pages+'한 번에 숫자 한 개씩 찍는 인쇄기로 쪽 번호를 모두 찍으려면 몇 번 찍어야 하는지 구하여라.'+helper,n+'번',forward,hint);
    case '14t2':return result(`의자에 1번부터 ${b}번까지 번호를 붙인다. 카드 한 장에 숫자를 한 개씩 쓴다면 카드는 모두 몇 장 필요한지 구하여라.`+helper,n+'장',forward,hint);
    case '14y2':case '14t3':{
      const typing=k==='14y2',secs=typing?n/5+n-1:t*n+(b-1)*gap;
      return result(write+(typing?'입력한다. 숫자 한 개를 누르는 데 0.2초가 걸리고 다음 숫자를 누르기 전에 1초씩 쉰다.':`쓴다. 숫자 한 자리를 쓰는 데 ${t}초가 걸리고 다음 자연수를 쓰기 전에 ${gap}초씩 쉰다.`)+' 모두 몇 분 몇 초가 걸리는지 구하여라.'+helper,
        minutes(secs),forward+`\n마지막에는 쉬지 않습니다. ${typing?'0.2×'+n+'+'+(n-1):t+'×'+n+'+'+gap+'×'+(b-1)}=${secs}초이므로 ${minutes(secs)}입니다.`,hint);
    }
    case '14t10':{
      const time=n*(t+gap)-gap;
      return result(`1부터 자연수를 차례로 썼다. 숫자 한 자리를 쓰는 데 ${t}초가 걸리고 다음 자리를 쓰기 전에는 ${gap}초씩 쉬었다. 마지막 숫자까지 쓰는 데 ${minutes(time)}가 걸렸다면 마지막에 쓴 자연수를 구하여라.`+helper,b,
        `맨 끝에도 쉰 것으로 보면 (${time}+${gap})÷${t+gap}=${n}개의 숫자를 썼습니다.\n`+backward,hint);
    }
    case '14t7':return result(`1부터 자연수를 차례로 이어 쓴 수가 ${n}자리 수이다. 마지막 세 자리가 나타내는 수를 구하여라.`+helper,
      String(b).slice(-3),backward+`\n마지막 세 자리는 ${String(b).slice(-3)}입니다.`,hint);
    case '14t5':return result(`1부터 자연수를 차례로 이어 쓸 때 ${b}의 십의 자리 숫자는 왼쪽에서 몇 번째인지 구하여라.`+helper,n-1+'번째',forward+`\n일의 자리 바로 앞이므로 ${n}−1=${n-1}번째입니다.`,hint);
    case '14y1':case '14t4':case '14t6':{
      // No ambiguous inverse at a plateau (e.g. ignoring every digit of 333).
      const d=k==='14y1'?0:k==='14t6'?0:i%9+1;
      const row=counts(1,b)[d],excluded=sum(row);
      const detail=`숫자 ${d}의 개수는 ${row.map((v,j)=>labels[j]+'의 자리 '+v+'개').join(', ')}입니다. ${n}−${excluded}=${n-excluded}개입니다.`;
      if(k==='14t6'){
        const boundary=Math.floor(b/100)*100-1;
        const prefix=sum(counts(1,boundary).slice(1).map(sum));
        const tail=excluded-sum(counts(1,boundary)[0]);
        return result(`1부터 어떤 자연수까지 이어 쓰고 숫자 0을 빼고 세었더니 ${n-excluded}개였다. 마지막에 쓴 자연수를 구하여라.`+helper,b,
        `100개씩 묶어 0이 아닌 숫자를 셉니다. 1부터 ${boundary}까지 ${prefix}개이므로 ${n-excluded-prefix}개가 더 필요합니다.\n${boundary+1}부터 10개씩 묶고 끝에서는 한 수씩 세면 ${b}까지입니다. 이 구간은 ${width}×${b-boundary}−${tail}=${n-excluded-prefix}개입니다. 자연수를 하나 더 쓰면 0이 아닌 숫자가 반드시 늘어납니다.`,hint);
      }
      return result(pages+`숫자 ${d}을 제외하면 모두 몇 개의 숫자를 썼는지 구하여라.`.replace(/([2459])을/,'$1를')+helper,n-excluded+'개',forward+'\n'+detail,hint);
    }
    default:{
      const offset=i%width,pos=n-width+1+offset,part=String(b)[offset];
      const find=['14y3','14t8'].includes(k);
      const ask=find?`1부터 자연수를 차례로 이어 썼다. 왼쪽에서 ${pos}번째 숫자가 들어 있는 자연수를 구하여라.`:
        k==='14t9'?`자연수를 1부터 차례로 이어 써서 소수점 아래 ${pos}자리에서 끊었다. 0.123456789101112…의 마지막 자리 숫자를 구하여라.`:
        `소수 0.123456789101112…에서 소수점 아래 ${pos}번째 자리의 숫자를 구하여라.`;
      return result(ask+helper,find?b:part,proof+`\n${pos}−${before}=${width}×${b-base}+${offset+1}입니다. ${base}부터 ${b-base}개를 지나면 ${b}입니다. 그 수의 왼쪽에서 ${offset+1}번째 숫자는 ${part}입니다.`+(find?`\n따라서 이 숫자가 들어 있는 수는 ${b}입니다.`:''),hint);
    }
  }
}

const triangle=n=>n*(n+1)/2;
// Nested frames can share their interior lines, never a corner across frames.
function nested(i,e,h){
  const frames=2+i%5,choice=Math.floor(i/5);
  const [across,down]=(h?[[2,2],[3,2],[2,3],[4,2],[3,3],[2,4]]:[[1,1],[1,2],[2,1],[3,1],[1,3],[4,1]])[choice];
  const one=triangle(across+1)*triangle(down+1);
  // If both verticals (or both horizontals) are continuous, the
  // perpendicular sides CAN come from different frames.
  const va=triangle(across-1),ha=triangle(down-1);
  const same=(triangle(across+1)-va)*(triangle(down+1)-ha)*frames;
  const vertical=va*triangle(2*frames+down-1);
  const horizontal=ha*(triangle(2*frames+across-1)-va);
  const total=same+vertical+horizontal;
  const diagram=key=>{
    const line=(x1,y1,x2,y2,stroke)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}"/>`;
    const neutral='#234760';
    let art='';
    for(let j=0;j<frames;j++){
      const x=10+j*16,y=10+j*14,c=key?['#1e5291','#cb3650','#008374'][j%3]:neutral;
      art+=line(x,y,390-x,y,c)+line(x,310-y,390-x,310-y,c)+line(x,y,x,310-y,c)+line(390-x,y,390-x,310-y,c);
    }
    const ink=key?'#b36900':neutral;
    for(let j=0;j<across;j++){
      const x=195+32*j-16*(across-1);
      art+=line(x,10,x,300,ink);
    }
    for(let j=0;j<down;j++){
      const y=155+28*j-14*(down-1);
      art+=line(10,y,380,y,ink);
    }
    return `<svg viewBox="0 0 390 310" role="img" aria-label="여러 겹의 직사각형과 가로세로 선" stroke-width="2.3">${art}</svg>`;
  };
  const proof=`한 테두리와 가운데를 지나는 선만 보면, 세로선 ${across+2}개에서 두 개를 고르는 방법은 ${triangle(across+1)}가지, 가로선 ${down+2}개에서 두 개를 고르는 방법은 ${triangle(down+1)}가지입니다.`;
  const correction=(!va&&!ha)?`서로 다른 테두리는 모서리에서 만나지 않습니다. 테두리마다 3×3=9개씩이므로 9×${frames}=${total}개입니다.`:[
    `세로 두 변과 가로 두 변에 각각 테두리 선이 하나 이상 있으면 같은 테두리를 써야 네 모서리가 이어집니다. (${triangle(across+1)}−${va})×(${triangle(down+1)}−${ha})×${frames}=${same}개입니다.`,
    va?`두 세로변이 모두 가운데를 지나는 선이면 가로선 ${2*frames+down}개 중 어느 두 개를 골라도 됩니다. ${va}×${triangle(2*frames+down-1)}=${vertical}개입니다.`:'',
    ha?`두 가로변이 모두 가운데를 지나는 선일 때는 이미 센 세로선 쌍을 빼면 ${ha}×(${triangle(2*frames+across-1)}−${va})=${horizontal}개입니다.`:'',
    `모두 ${[same,vertical,horizontal].filter(Boolean).join('+')}${va||ha?'='+total:''}개입니다.`
  ].filter(Boolean).join('\n');
  return result('그림의 선을 따라 만들 수 있는 직사각형은 모두 몇 개인지 구하여라. 정사각형도 포함한다.'+(e?` 테두리 하나와 가운데를 지나는 선만 보면 ${one}개이다.`:''),
    total+'개',proof+'\n'+correction,'테두리 하나만 남기고 가운데를 지나는 선을 함께 보세요.',diagram(false),diagram(true));
}
function overlap(i,e,h,wide){
  // The two bars span every row and column of their intersection.
  const x=2+i%4,y=2+Math.floor(i/4)%4;
  const w=x+(wide?7:2)+Math.floor(i/16)%5,height=y+2+Math.floor(i/80)%4;
  const left=Math.floor((w-x)/2),top=Math.floor((height-y)/2);
  const a=triangle(w)*triangle(y),b=triangle(x)*triangle(height),c=triangle(x)*triangle(y);
  function squares(m,n){return sum(list(Math.min(m,n),j=>(m-j)*(n-j)))}
  const squareCount=squares(w,y)+squares(x,height)-squares(x,y);
  const total=a+b-c;
  const side=Math.floor(292/Math.max(height,w));
  function diagram(key){
    const rect=(l,t,m,n,fill)=>`<rect x="${l*side}" y="${t*side}" width="${m*side}" height="${n*side}" fill="${fill}"/>`;
    let art=key?rect(0,top,w,y,'#def1ff')+rect(left,0,x,height,'#ffe0e6')+rect(left,top,x,y,'#ffdb86'):'';
    for(let j=0;j<=height;j++){
      const full=j>=top&&j<=top+y;
      art+=`<line x1="${full?0:left*side}" x2="${(full?w:left+x)*side}" y1="${j*side}" y2="${j*side}"/>`;
    }
    for(let j=0;j<=w;j++){
      const full=j>=left&&j<=left+x;
      art+=`<line y1="${full?0:top*side}" y2="${(full?height:top+y)*side}" x1="${j*side}" x2="${j*side}"/>`;
    }
    return `<svg viewBox="-8 -8 ${w*side+16} ${height*side+16}" role="img" aria-label="두 직사각형이 겹친 모눈" stroke="#224866" stroke-width="1.6">${art}</svg>`;
  }
  const prompt='그림의 선을 따라 만들 수 있는 직사각형은 모두 몇 개인지 구하여라. '+(h?'정사각형은 제외한다.':'정사각형도 포함한다.')+
    (e?` 가로로 뻗은 부분에서 ${a}개, 세로로 뻗은 부분에서 ${b}개를 찾았다.`:'');
  const proof=(m,n)=>`가로 선분 ${m}×${m+1}÷2=${triangle(m)}가지, 세로 선분 ${n}×${n+1}÷2=${triangle(n)}가지 → ${triangle(m)*triangle(n)}개`;
  const line=(m,n)=>list(Math.min(m,n),j=>`${m-j}×${n-j}`).join('+');
  return result(prompt,(total-(h?squareCount:0))+'개',
    `가로로 뻗은 부분은 ${proof(w,y)}입니다.\n세로로 뻗은 부분은 ${proof(x,height)}입니다.\n노란 부분은 ${proof(x,y)}입니다. 두 번 센 것을 한 번 빼면 ${a}+${b}−${c}=${total}개입니다.`+
    (h?`\n정사각형은 한 변이 한 칸인 것부터 셉니다. (${line(w,y)})+(${line(x,height)})−(${line(x,y)})=${squareCount}개이므로 ${total}−${squareCount}=${total-squareCount}개입니다.`:''),
    '가로와 세로로 뻗은 두 부분에서 똑같이 세는 곳을 찾아봅시다.',diagram(false),diagram(true));
}
function quiz(i,e,h){
  const count=10+i%12,correct=5+Math.floor(i/12)%5,plus=60+10*(Math.floor(i/60)%6);
  const bonus=h?50:0,minus=e?10:30,initial=700;
  const score=initial+correct*plus-(count-correct)*minus+bonus;
  return result(`퀴즈 대회에서 ${initial}점으로 시작해 맞히면 ${plus}점을 더하고 틀리면 ${minus}점을 뺍니다. ${count}문제에 모두 답하고 ${h?'참가 점수 50점까지 더해 ':''}${score}점을 받았습니다. 몇 문제를 맞혔습니까?`+(e?` 모두 틀렸다면 ${initial-count*minus}점입니다.`:''),
    correct+'문제',`① 차이　${plus}+${minus}=${plus+minus}점\n② 우기기　모두 틀렸다면 ${initial}−${count}×${minus}=${initial-count*minus}점입니다.\n③ 실제와의 차이　${score}${h?'−50':''}−${initial-count*minus}=${correct*(plus+minus)}점\n④ ③ ÷ ①　${correct*(plus+minus)}÷${plus+minus}=${correct}문제입니다.`,'틀린 문제 하나가 맞힌 문제로 바뀌면 몇 점이 늘어날까요?');
}

export function limit(id){
  if(newLimits.has(id))return newLimits.get(id);
  const k=topics[id]||shortTopics[id];
  if(sizes[k])return sizes[k];
  if(!k)return 0;
  if(k==='20t5')return 30;
  if(k.startsWith('20'))return 320;
  if(k==='1c2')return 360;
  if(k==='14y2')return 128;
  if(k==='2y3')return 180;
  return 640;
}
export function dynamicItem(id,tier,i){
  const k=topics[id]||shortTopics[id],d=['easy','same','hard'].indexOf(tier);
  if((!k&&!newLimits.has(id))||d<0||!Number.isInteger(i)||i<0||i>=limit(id))return null;
  const build=newLimits.has(id)?null:k==='1c2'?quiz:k==='20t5'?nested:k.startsWith('20')?overlap:null;
  const item=newLimits.has(id)?buildMore(id,i,d):sizes[k]?small(k,i,d===0,d===2):build?build(i,d===0,d===2,k==='20t10'):k.startsWith('14')?lengths(k,i,d===0,d===2):frequency(k,i,d===0,d===2);
  return {visual:'',solpic:'',...item,source:id,tier,ref:id+(d+7)+i.toString(16).padStart(5,'0'),version:'continuous1',kind:'반복 생성',canSwap:true};
}
