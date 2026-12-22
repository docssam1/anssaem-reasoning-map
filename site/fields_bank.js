import {moreFields} from './fields_more.js';
import {paperVariant} from './fields_paper.js?v=more68';
import {extraVariant} from './fields_extra_bank.js?v=more68';
import {entries} from './fields_full_data.js';
import {digitTopics,digitVariant} from './fields_digits.js?v=cont1';
import {ancientTopics,ancientVariant} from './fields_ancient.js';
import {label,rect,dot,line,frame,segments,match,shape,trail,maze,tower,bag} from './fields_figures.js';

const names=['민서','지우','서준','지호','수아','현우','예원','하준','유나','서진','하늘','세진'];
const symbols='㉠㉡㉢㉣㉤㉥', blue='#1954a7',red='#c93356',teal='#008270';
const list=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const seq=(a,b)=>list(b-a+1,i=>a+i);
const sum=a=>a.reduce((s,x)=>s+x,0);
const range=(n,offset)=>list(n,i=>offset+i);
const rotate=(a,i)=>a.slice(i%a.length).concat(a.slice(0,i%a.length));
function perm(a,n){
  const rest=a.slice();
  return list(a.length,()=>{const i=n%rest.length;n=Math.floor(n/rest.length);return rest.splice(i,1)[0]});
}
const order=a=>list(a.length).sort((i,j)=>a[j]-a[i]).map(i=>symbols[i]).join(', ');
const roman=x=>['','X','XX','XXX','XL','L','LX','LXX','LXXX','XC'][Math.floor(x/10)]+['','I','II','III','IV','V','VI','VII','VIII','IX'][x%10];
// These four exercises used to fall back to an unrelated unit exercise.
const dedicated=new Set(['m31b','l21a','l27a','l96b']);
const parity=n=>n%2?'홀수':'짝수';
function dedicatedPractice(code,n,d){
  const easy=d===0,hard=d===2;
  const first=['민서','지우','수아','현우','유나'][n%5];
  const other=['지호','세아','하루','예지','시우'][n%5];
  const ask=(prompt,answer,solution,visual='',solpic='')=>({prompt,answer,solution,visual,solpic});
  if(code==='m31b'){
    // Affine transforms preserve the incidences of all nine dots on four strokes.
    const point=([x,y])=>{
      x--;y--;
      if(n&4)x=-x;
      for(let i=0;i<n%4;i++)[x,y]=[-y,x];
      return [270+54*x+(hard?12*y:0),134+54*y];
    };
    const path=[[2,0],[-1,0],[2,3],[2,0],[0,2]].map(point);
    const points=list(9,i=>point([i%3,Math.floor(i/3)]));
    const trace=steps=>line('M'+path.slice(0,steps+1).map(p=>p.join(' ')).join('L'),teal,4);
    const dots=points.map(([x,y])=>dot(x,y,6,'#163753','white',1)).join('');
    const marks=dot(...path[0],11,'none',red,3)+(hard?rect(path[4][0]-10,path[4][1]-10,20,20,'none',blue,1,3):'');
    const diagram=solved=>frame('아홉 점과 출발점',268,(solved?trace(4):easy?trace(1):'')+dots+marks);
    const prompt=easy?'빨간 동그라미에서 시작해 선을 하나 그었습니다. 그 끝에서 연필을 떼지 않고 곧은 선 3개를 더 그어 아홉 점을 모두 지나세요.':
      '빨간 동그라미에서 출발해 연필을 떼지 않고 곧은 선 4개로 아홉 점을 모두 지나세요.'+(hard?' 파란 네모에서 끝나야 합니다.':'');
    return ask(prompt,'그림과 같이 그릴 수 있습니다.',
      '첫 줄의 세 점을 지나 한 칸 더 뻗습니다. 다음 두 점을 비스듬히 지나 바깥에서 꺾어 출발점으로 돌아옵니다. 마지막으로 가운데 점을 지나 맞은편 끝까지 긋습니다.',diagram(false),diagram(true));
  }
  if(code==='l21a'){
    const all=12+n, taken=3+Math.floor(n/2),unused=hard?1+Math.floor(n/2)%3:0,left=all-unused;
    const intro=`${first}와 ${other}가 땅따먹기를 했습니다. 전체 ${all}칸 중 ${unused?unused+'칸을 빼고 나머지를':'모든 칸을'} 둘이 나누어 가졌습니다. `;
    if(easy)return ask(intro+`${first}가 ${taken}칸을 가졌다면 ${other}가 가진 칸 수는 홀수입니까, 짝수입니까?`,
      parity(all-taken),`${all}−${taken}=${all-taken}칸으로 ${parity(all-taken)}입니다.`);
    const a=parity(left),b=parity(left-1);
    return ask(intro+`${first}가 가진 칸 수가 ⑴ 짝수일 때와 ⑵ 홀수일 때, ${other}가 가진 칸 수는 각각 홀수입니까, 짝수입니까?`,
      `⑴ ${a} ⑵ ${b}`,`둘이 가진 칸은 모두 ${left}칸입니다. ${left}에서 짝수를 빼면 ${a}, 홀수를 빼면 ${b}입니다.`);
  }
  if(code==='l27a'){
    const month=3+n%9,days=m=>[4,6,9,11].includes(m)?30:31;
    const total=days(month)+(hard?days(month+1):0),visits=(easy?4:hard?31:13)+n;
    const span=hard?`${month}월과 ${month+1}월 두 달`:`${month}월 한 달`;
    return ask(`${first}는 ${span} 동안${easy?' 모두 '+total+'일 중':''} ${visits}일을 도서관에 갔습니다. 도서관에 가지 않은 날 수는 홀수입니까, 짝수입니까?`,
      parity(total-visits),`${span}은 ${hard?days(month)+'+'+days(month+1)+'=':''}${total}일입니다. ${total}−${visits}=${total-visits}일로 ${parity(total-visits)}입니다.`);
  }
  const a=3+n,b=18+Math.floor(n/2)%4,want=parity(Math.floor(n/2));
  if(easy)return ask(`${first}는 ${a}번이고 ${other}는 ${b}번입니다. 두 사람의 번호를 더하면 홀수입니까, 짝수입니까?`,
    parity(a+b),`${a}+${b}=${a+b}입니다. 따라서 합은 ${parity(a+b)}입니다.`);
  const known=a+(hard?b:0);
  return ask(`${first}는 ${a}번입니다. ${hard?'하늘이는 '+b+'번입니다. ':''}${other}의 번호까지 더한 ${hard?'세':'두'} 사람의 번호의 합이 ${want}라면 ${other}의 번호는 홀수입니까, 짝수입니까?`,
    parity(known)===want?'짝수':'홀수',`${hard?`${a}+${b}=${known}입니다. 두 번호의 합은`:`${first}의 번호는`} ${parity(known)}입니다. ${want}가 되려면 ${parity(known)===want?'짝수':'홀수'}를 더해야 합니다.`);
}
function puzzle(code,n,d){
  if(dedicated.has(code))return dedicatedPractice(code,n,d);
  if(entries[code])return extraVariant(code,n,d);
  if(digitTopics[code])return digitVariant(code,n,d);
  if(ancientTopics[code])return ancientVariant(code,n,d);
  const easy=d===0,hard=d===2, name=names[n%names.length];
  const question=(prompt,answer,solution,visual='',solpic='')=>({prompt,answer:String(answer),solution,visual,solpic});
  switch(code){
    case 'u1':{
      const a=[11+n,24+n,41+n][d],b=[0,51+n,68+n][d];
      const nums=easy?[a]:[a,b];
      return question('I는 1, V는 5, X는 10, L은 50을 나타냅니다. '+(hard?'XL은 40입니다. ':'')+'다음 로마 수를 아라비아 수로 나타내세요. '+nums.map(roman).join(', '),nums.join(', '),
        nums.map(v=>{const t=v-v%10;return roman(v)+' → '+roman(t)+'('+t+')'+(v%10?'＋'+roman(v%10)+'('+v%10+')':'')+'＝'+v}).join(' '));
    }
    case 'u2':case 'u2c':{
      const a=easy?10:hard?3+n%4:1+n%6,b=easy?13+n:hard?101+n:14+n, secs=hard?2:1;
      const nums=seq(a,b),digits=nums.join('').length,printer=code==='u2c';
      const why=[1,2,3].map(k=>nums.filter(v=>String(v).length===k).length).map((v,i)=>v?v+'×'+(i+1):'').filter(Boolean).join('＋');
      return question(`${a}부터 ${b}까지의 수를 차례로 `+(printer?`인쇄합니다. 숫자 한 개를 인쇄하는 데 ${secs}초가 걸린다면 모두 몇 초가 걸립니까?`:'카드 한 장에 하나씩 적었습니다. 사용한 카드와 숫자는 각각 몇 개입니까?'),
        printer?digits*secs+'초':`카드 ${nums.length}장, 숫자 ${digits}개`,`수는 ${b}－${a}＋1＝${nums.length}개입니다. 자릿수별로 세면 숫자는 ${why}＝${digits}개입니다.`+(printer?` 따라서 ${digits}×${secs}＝${digits*secs}초입니다.`:''));
    }
    case 'u2b':case 'u8':{
      const digit=String(easy?3+n%6:1+n%8),end=easy?13+n:hard?110+n*8:10*Number(digit)+9+Math.floor(n/8)*7;
      const start=easy?1+n%2:1, nums=seq(start,end);
      const places=[0,1,2].map(j=>nums.filter(v=>String(v).at(-j-1)===digit).length);
      const total=sum(places),unique=nums.filter(v=>String(v).includes(digit)).length;
      return question(`${name} 학생이 ${start}부터 ${end}까지의 수를 차례로 썼습니다. 숫자 ${digit}`+(code==='u8'?('13678'.includes(digit)?'이':'가')+' 들어 있는 수는 모두 몇 개입니까?':('13678'.includes(digit)?'을':'를')+' 모두 몇 번 썼습니까?'),
        code==='u8'?unique+'개':total+'번',`일의 자리부터 차례로 ${places.slice(0,String(end).length).join('번, ')}번이므로 총 ${total}번입니다.`+(code==='u8'?` 한 수는 한 번만 세므로 ${total}－${total-unique}＝${unique}개입니다.`:''));
    }
    case 'u3':{
      const cards=perm([1,2,3,4,5,6,7,8,9],n*109+3).slice(0,d+3), rank=[1,4+n%3,8+n%5][d];
      const values=cards.flatMap(x=>cards.filter(y=>y!==x).map(y=>10*x+y)).sort((a,b)=>b-a);
      return question(`수 카드 ${cards.join(', ')} 중 두 장을 골라 두 자리 수를 만듭니다. ${rank}번째로 큰 수를 구하세요.`,values[rank-1],
        '십의 자리부터 큰 순서로 놓으면 '+values.slice(0,rank).join(', ')+'입니다.');
    }
    case 'u4':{
      const letters=perm([1,2,3],n), rows=perm([0,1,2],Math.floor(n/6));
      const a=list(9,i=>letters[(rows[Math.floor(i/3)]+i%3)%3]);
      const hidden=[1,5,6,4,0].slice(0,[2,4,5][d]);
      const draw=key=>frame('수 퍼즐',192,a.map((v,i)=>{
        const x=180+i%3*60,y=6+Math.floor(i/3)*60,blank=hidden.includes(i);
        return rect(x,y,60,60,'#f4faff','#7898b2',0)+(key||!blank?label(x+30,y+38,v,blank?blue:'#192538',28):'');
      }).join(''));
      return question('각 가로줄과 세로줄에 1, 2, 3이 한 번씩만 들어가도록 빈칸을 채우세요.',
        hidden.slice().sort().map(i=>a[i]).join(', '),'빈칸이 하나인 줄부터 빠진 수를 채웁니다. 답은 위에서 아래로, 같은 줄에서는 왼쪽부터 읽습니다.',draw(false),draw(true));
    }
    case 'u5':case 'u6':{
      const stars=code==='u6', period=stars?[2,3,4][d]:[2,4,5][d];
      const a=perm([1,2,3],n),rule=period===5?[...a,a[1],a[2]]:period===4?[...a,a[1]]:a.slice(0,period);
      const count=period*2+1+Math.floor(n/6),color=i=>(i+n)%2?'초록색':'노란색';
      const row=list(count,i=>rule[i%period]),next=rule[count%period];
      const step=528/(count+1);
      const fig=frame(stars?'별의 색과 개수':'쌓기나무의 높이',120,row.map((v,i)=>{
        const x=5+step*i;
        return stars?list(v,j=>shape(x+19,94-j*35,10,color(i)==='초록색'?teal:'#ffbf28')).join(''):tower(x,104,v);
      }).join('')+rect(5+step*count,8,step-5,101));
      return question('같은 규칙으로 이어질 때 빈칸에 들어갈 '+(stars?'별의 색과 개수를':'쌓기나무의 개수를')+' 쓰세요.',
        (stars?color(count)+' 별 ':'')+next+'개',`${rule.join(', ')}개씩 반복됩니다. 다음은 한 마디의 ${count%period+1}번째이므로 ${next}개입니다.`+(stars?' 색은 노랑과 초록이 번갈아 나옵니다.':''),fig);
    }
    case 'u7':{
      const numbers=[24,73,52,86,41+n],f=v=>{const a=Math.floor(v/10),b=v%10;return [a+b,Math.abs(a-b),a*b][d]};
      const v=numbers.pop();
      return question(`${numbers.map(x=>x+' → '+f(x)).join(', ')}입니다. 같은 규칙으로 ${v} → □에서 □에 들어갈 수를 구하세요.`,f(v),
        '각 수의 두 숫자를 이용합니다. '+['두 숫자를 더하면 ','큰 숫자에서 작은 숫자를 빼면 ','두 숫자를 곱하면 '][d]+f(v)+'입니다.');
    }
    case 'm1':return paperVariant(code,n,d);
    case 'm2':{
      const size=d?5:3, odd=n%size,flip=Math.floor(n/size)%2, w=520/size;
      const figure=frame('나사로 연결한 막대',180,list(size,i=>{
        const x=10+(i+.5)*w;
        const corners=[[-16,-16],[16,-16],[16,16],[-16,16]];
        const hub=[0,0],joint=[0,32],angle=(n+i+Math.floor(n/size)*(i+1))%3;
        const tip=[[32,32],[-32,32],[0,64]][angle];
        const tips=angle===2?[[-32,0],[32,0]]:[[0,-32],[angle?32:-32,0]];
        const bars=i===odd?corners.map((v,j)=>[v,corners[(j+1)%4]]):
          [[hub,tips[0]],[hub,tips[1]],[hub,joint],[joint,tip]];
        const screws=i===odd?corners:[hub,joint];
        const rods=bars.map(([a,b])=>line('M'+a.join(' ')+'L'+b.join(' '),'#a25726',11)+line('M'+a.join(' ')+'L'+b.join(' '),'#f7bd85',8)).join('');
        const pivot=screws.map(([a,b])=>dot(a,b,4,'#fff7db','#8a4d26',1.5)).join('');
        const rotation=angle===2?180*((n+i+flip)%2):90*((n+i+flip)%4);
        return `<g transform="translate(${x} 72) rotate(${rotation})">${rods}${pivot}</g>`+label(x,166,symbols[i]);
      }).join(''));
      return question('막대 네 개를 나사로 이었습니다. 나사를 빼지 않고 움직일 때 나머지와 같은 모양을 만들 수 없는 것의 기호를 쓰세요.'+(d===2?' 다른 모양으로 바꿀 수 없는 까닭도 쓰세요.':''),symbols[odd],
        '한 바퀴 돌아 처음 자리로 이어지는 고리는 '+symbols[odd]+'뿐입니다. 나머지는 한 나사에 막대 세 개가 모여 있습니다.',figure);
    }
    case 'm3':{
      const colors=[red,teal,blue];
      const vals=perm([6,8,10],n), length=easy?2:3;
      const p=vals.slice(0,length).map((v,i)=>{
        const route=v===6?[[0,0],[2,0],[2,3],[3,3]]:v===8?[[0,0],[2,0],[2,1],[1,1],[1,3],[3,3]]:[[0,0],[3,0],[3,1],[1,1],[1,3],[3,3]];
        const points=route.map(([x,y])=>n>=6?[y,x]:[x,y]);
        return trail(30+i*180,points,colors[i])+label(90+180*i,174,symbols[i]);
      });
      const a=vals.slice(0,length);
      return question('한 칸의 길이가 같습니다. 긴 길부터 차례로 기호를 쓰세요.'+(hard?' 가장 긴 길과 가장 짧은 길의 차이도 구하세요.':''),order(a)+(hard?', 4칸':''),
        '가로와 세로로 간 칸 수를 모두 더하면 왼쪽부터 '+a.join('칸, ')+'칸입니다.'+(hard?' 10－6＝4(칸)입니다.':''),frame('모눈 위의 길',190,p.join('')));
    }
    case 'm4':{
      const objs=perm(['㉠','㉡','㉢','㉣'],n*5).slice(0,hard?4:3);
      const pairs=objs.slice(1).map((v,i)=>[objs[i],v]);
      const pic=frame('시소의 기울기',160,rotate(pairs,n).map(([a,b],i)=>{
        const x=270+(i-(pairs.length-1)/2)*176;
        return line(`M${x-74} 64l148 40M${x} 84l-20 47h40Z`,'#516989',3,'#deecff')+dot(x-51,47,22,'#ffdd99',blue,1)+label(x-51,54,a)+dot(x+51,75,22,'#e0f5ee',teal,1)+label(x+51,82,b);
      }).join(''));
      return question('시소의 양쪽에 구슬을 놓았습니다. '+(easy?'가장 가벼운 구슬의 기호를':'가벼운 구슬부터 차례로 기호를')+' 쓰세요.',easy?objs[0]:objs.join(', '),'아래로 내려간 쪽이 더 무겁습니다. 따라서 '+objs.join(' < ')+'입니다.',pic);
    }
    case 'm5':{
      const colors=['파란색','빨간색','초록색'],k=n%3,sides=[3,5,6][Math.floor(n/3)%3],c=[blue,red,teal];
      const options=perm([[k,sides],[k,sides===3?5:3],[(k+1)%3,sides],[(k+2)%3,0]],n);
      const match=([a,b])=>easy?a===k:hard?(a===k)!==(b===sides):a===k&&b===sides;
      const chosen=options.map((o,i)=>match(o)?symbols[i]:'').filter(Boolean).join(', ');
      return question((easy?colors[k]+'인 도형':hard?`‘${colors[k]}이다’와 ‘변이 ${sides}개이다’ 중 한 가지에만 해당하는 도형`:`${colors[k]}이면서 변이 ${sides}개인 도형`)+'의 기호를 모두 쓰세요.',chosen,
        '색을 먼저 살펴보고 '+(easy?'같은 색끼리 모읍니다.':hard?'변을 세어 두 조건에 모두 맞는 것은 뺍니다.':'변의 수까지 맞는 것을 찾습니다.'),
        frame('색과 모양이 다른 도형',126,options.map(([a,b],i)=>shape(75+i*130,46,b,c[a],34)+label(75+i*130,111,symbols[i])).join('')));
    }
    case 'm6':case 'm8':{
      const nim=code==='m8',step=d+2,turn=2+n,small=n%step+1;
      const count=nim?(1+Math.floor(n/step))*(step+1)+small:turn*step;
      return question(nim?`두 사람이 구슬 ${count}개를 번갈아 1개부터 ${step}개까지 가져갑니다. 마지막 구슬을 가져가면 이깁니다. 먼저 하는 사람은 이기려면 처음에 몇 개를 가져가야 합니까?`:
        `두 사람이 쿠키 ${count}개를 번갈아 ${step}개씩 가져갑니다. 마지막 쿠키를 가져가면 이깁니다. 먼저 시작하는 것과 나중에 시작하는 것 중 어느 쪽이 유리합니까?`,
        nim?small+'개':turn%2?'먼저 시작하기':'나중에 시작하기',
        nim?`${small}개를 가져가면 ${step+1}개씩 묶을 수 있습니다. 다음부터 상대와 내가 가져가는 수의 합을 ${step+1}로 맞춥니다.`:
        `${count}÷${step}＝${turn}이므로 마지막은 ${turn}번째입니다. 홀수 번째는 먼저 시작한 사람, 짝수 번째는 나중에 시작한 사람의 차례입니다.`);
    }
    case 'm7':{
      const coins=[10,50,100,500],count=d+2;
      const sets=[];
      function extend(a,start){if(a.length===count)sets.push(a);else for(let i=start;i<4;i++)extend([...a,coins[i]],i)}
      extend([],0);
      const a=sets.filter(a=>new Set(a).size>=2&&sum(a)!==160&&sets.filter(b=>sum(b)===sum(a)).length===1)[Math.floor(n/2)];
      if(!a)return null;
      const result=n%2?a:a.slice().reverse();
      return question(`10원, 50원, 100원, 500원짜리 동전 중 ${count}개의 합이 ${sum(a)}원입니다. 같은 종류를 여러 개 써도 됩니다. ${n%2?'작은':'큰'} 금액부터 차례로 쓰세요.`,result.join('원, ')+'원',
        `동전 ${count}개를 더하면 ${a.join('＋')}＝${sum(a)}(원)입니다. 금액 순서를 확인합니다.`);
    }

    case 'l1':{
      const value=easy?10+n:hard?132+n:23+n;
      const digits=[...String(value)];
      const possible=[];
      digits.forEach((v,i)=>segments.forEach((s,w)=>{
        if(i===0&&!w)return;
        const a=segments[v],delta=s.length-a.length;
        if(Math.abs(delta)!==1||easy&&delta<0)return;
        if([...new Set(a+s)].length===Math.max(a.length,s.length)){
          const next=digits.slice();next[i]=w;possible.push(Number(next.join('')));
        }
      }));
      if(!possible.length)return null;
      const best=Math.max(...possible);
      return question('그림의 성냥개비에 한 개를 '+(easy?'더해서':'더하거나 빼서')+' 만들 수 있는 수 중 가장 큰 수를 쓰세요. 숫자의 자릿수는 바꾸지 않습니다.',
        best,'한 자리씩 성냥개비 한 개로 바꿀 수 있는 수는 '+possible.sort((a,b)=>b-a).join(', ')+'입니다. 가장 큰 수는 '+best+'입니다.',
        frame('성냥개비 숫자 '+value,107,digits.map((v,i)=>match(227+i*56,16,v)).join('')));
    }
    case 'l2':{
      const cards=perm(range(4+d,2+n*3).map((v,i)=>v+2*i),n*13),odd=n%2;
      return question(`수 카드 ${cards.join(', ')} 중 `+(easy?(odd?'홀수':'짝수'):`${n+3}＋□${hard?'＋'+(n+4):''}의 값이 ${(odd+n+3+(hard?n+4:0))%2?'홀수':'짝수'}가 되도록 □에 넣을 수 있는 수`)+'를 모두 쓰세요.',
        cards.filter(v=>v%2===odd).join(', '), (easy?'일의 자리를 살펴봅니다.':`이미 주어진 수의 합은 ${n+3+(hard?n+4:0)}입니다. 홀수를 더하면 홀짝이 바뀌고 짝수를 더하면 그대로입니다.`)+' 따라서 '+(odd?'홀수':'짝수')+' 카드를 고릅니다.');
    }
    case 'l3':{
      const nums=list(9,i=>1+((i*i*7+13*n+i*(n+3))%11)%7);
      const all=mazeRoutes(nums);
      const result=all.find(r=>r.path.length===(hard?7:5)&&(!easy||r.path.every((v,i)=>!i||v>r.path[i-1]))&&all.filter(t=>t.sum===r.sum).length===1);
      if(!result)return null;
      return question(`출발부터 도착까지 지나는 수의 합이 ${result.sum}이 되도록 선을 그으세요. ${easy?'오른쪽이나 아래로':'위, 아래, 왼쪽, 오른쪽으로'} 한 칸씩 움직이고 같은 칸은 두 번 지나지 않습니다.`,result.path.map(i=>nums[i]).join(' → '),
        '두 끝의 수를 빼면 중간에 필요한 합은 '+(result.sum-nums[0]-nums[8])+'입니다. 선을 따라 차례로 더하면 '+result.sum+'입니다.',maze(nums),maze(nums,result.path,3));
    }
    case 'l4':{
      const a=1+n%4,b=1+Math.floor(n/4)%4;
      if(a===b)return null;
      const top=easy?b:a*2, bottom=easy?a:hard?2*b:b;
      const fig=frame('위와 아래에 놓인 기호',147,label(95,51,'□ = '+a)+label(95,100,'△△ = '+b*2)+label(256,54,'□')+label(256,88,'△')+label(313,73,'→ '+(10*a+b))+label(403,54,easy?'△':'□□')+label(403,88,easy?'□':hard?'△△':'△')+label(478,73,'→ ？'));
      return question('옆으로 놓인 기호의 값은 더합니다. 위에는 십의 자리, 아래에는 일의 자리를 놓았습니다. 물음표에 알맞은 수를 구하세요.',
        top*10+bottom,`△ 한 개는 ${b*2}÷2＝${b}입니다. 위는 ${top}, 아래는 ${bottom}이므로 ${top*10+bottom}입니다.`,fig);
    }
    case 'l5':{
      const foods=['김밥','만두','피자','국수'].slice(0,2+d);
      const counts=perm(list(foods.length,i=>i+1+Math.floor(n/5)),n);
      const votes=perm(foods.flatMap((x,i)=>Array(counts[i]).fill(x)),n*7291+2431);
      const a=foods[counts.indexOf(Math.max(...counts))], b=Math.max(...counts)-Math.min(...counts);
      return question(`한 사람씩 좋아하는 음식을 골랐습니다. ${votes.join(', ')}. ${easy?'김밥을 고른 사람은 몇 명입니까?':'가장 많이 고른 음식은 무엇입니까?'}`+(hard?' 가장 적게 고른 음식과 몇 명 차이인지도 구하세요.':''),
        easy?counts[0]+'명':a+(hard?', '+b+'명':''),foods.map((x,i)=>x+' '+counts[i]+'명').join(', ')+'입니다.'+(hard?' 가장 큰 수에서 가장 작은 수를 빼면 '+b+'명입니다.':''));
    }
    case 'l6':{
      const counts=perm(range(3+d,1),n),size=counts.length;
      return question('각 주머니에서 구슬을 한 개씩 뽑습니다. 노란색 구슬을 뽑을 가능성이 '+(easy?'가장 큰 주머니의 기호를 쓰세요.':'큰 주머니부터 차례로 기호를 쓰세요.'),easy?order(counts)[0]:order(counts),
        '모두 구슬이 5개씩입니다. 노란색은 왼쪽부터 '+counts.join('개, ')+'개이므로 노란색이 많은 순서로 비교합니다.',
        frame('주머니 속 구슬',178,counts.map((v,i)=>{const x=(i+.5)*540/size;return bag(x,6,v)+label(x,157,symbols[i])}).join('')));
    }
    case 'l7':{
      const a=rotate(names,n).slice(0,hard?4:3),fixed=a.shift();
      const arrangements=list(hard?6:2,i=>[fixed,...perm(a,i)].join(' → '));
      return question(`${[fixed,...a].join(', ')} 학생이 한 줄로 섭니다. ${fixed} 학생은 항상 맨 앞에 섭니다. `+(easy?'줄을 서는 방법은 모두 몇 가지입니까?':'줄을 서는 방법을 모두 쓰세요.'),
        easy?'2가지':arrangements.join(' / '),'맨 앞을 정하면 두 번째 자리에는 '+a.length+'명이 올 수 있습니다. '+(hard?'각 경우마다 뒤의 두 사람을 바꿀 수 있어 3×2＝6가지입니다.':'뒤의 두 사람을 바꾸어 서면 2가지입니다.'));
    }
    case 'l8':{
      const count=[3+n,25+n,62+n][d],start=hard&&n%2?'앉은':'선';
      const sit=(start==='선')===Boolean(count%2);
      return question(`${name} 학생은 ${start} 자세에서 시작해 앉기와 일어서기를 번갈아 합니다. 자세를 바꿀 때마다 한 번씩 셉니다. ${count}번 움직인 뒤에는 어떤 자세입니까?`,
        sit?'앉은 자세':'선 자세',`두 번마다 처음 자세로 돌아옵니다. ${count}＝2×${Math.floor(count/2)}＋${count%2}이므로 처음과 ${count%2?'반대 자세':'같은 자세'}입니다.`);
    }
    default:throw Error('유사문제 유형을 확인해 주세요.');
  }
}
export function mazeRoutes(nums){
  const routes=[];
  function walk(path){
    const v=path.at(-1);
    if(v===8){routes.push({path,sum:sum(path.map(i=>nums[i]))});return}
    for(const w of [v-1,v+1,v-3,v+3]){
      if(w<0||w>=9||path.includes(w)||Math.abs(v%3-w%3)>1)continue;
      walk([...path,w]);
    }
  }
  walk([0]);return routes;
}
// Extend only families whose constraints remain valid beyond the first ten.
const ranges=new Map();
for(const [count,codes] of [
  [30,'m2 m7'],
  [16,'m84a m85a m87a m87b m88a m88b m90b m91a m91b m107a m107b'],
  [20,'u201 u202 u203 u205 u206 u208 u209 u216 u807'],
  [12,'u83a u85b u86b u107a'],
  [25,'u86a u106a'],
  [15,'l83a'],
  [16,'l90b'],
  [144,'m60a m61a m61b m63b m64a m65a m67a m103a'],
  [96,'u52b u54a u55a l34a l35a l35b l39a l42a l43a l98a'],
  [72,'u36a u36b u37a u37b u39a u39b u41b u42a u42b u99a'],
  [50,'l57a l58a l58b l60a l60b l61a l62a l63b l64a l65a l65b l66a l67a l102a l103a'],
  [25,'m69a m71a m71b m72a m73a m73b m74a m74b m75a m75b m76a m76b m77b m78a m78b m79a m79b m104a m104b m105b'],
  [32,'l36a l39b l41a l99b l37b l38a l37a l99a l38b l41b l40b'],
  [60,'l21a u2 u2c u3 m6 m8 l1 l8'],
])for(const code of codes.split(' '))ranges.set(code,count);

// Stable candidate order is also used when re-opening the answer sheet.
import {introPool} from './intro_pool.js';
export function fieldPool(row,tier='same'){
  if(row.intro)return introPool(row,tier);
  const d=['easy','same','hard'].indexOf(tier), seen=new Set(), pool=[];
  if(d<0)return pool;
  const fresh=moreFields(row.code,d);
  if(fresh){
    fresh.forEach((v,n)=>{
      const key=v.prompt+'|'+v.visual;
      if(seen.has(key))return;
      seen.add(key);
      pool.push({...v,family:row.code,kind:'유사문제',source:row.id,tier,version:2,canSwap:true,
        ref:row.id+(10+d).toString(16)+n.toString(16).padStart(5,'0')});
    });
    return pool;
  }
  const count=ranges.get(row.code);
  for(let n=0;n<(count||24)&&pool.length<(count||10);n++){
    const v=puzzle(row.code,n,d);
    if(!v)continue;
    const key=v.prompt+'|'+v.visual;
    if(seen.has(key))continue;
    seen.add(key);
    pool.push({...v,ref:row.id+(['m2','m7','m18a','m19b'].includes(row.code)?(10+d).toString(16):dedicated.has(row.code)?d+3:d)+n.toString(16).padStart(5,'0'),source:row.id,kind:v.kind||'유사문제',tier,version:1,canSwap:true});
  }
  return pool;
}

// The label must match the sheet before a family is selected.
const kinds=new Map();
export function practiceKind(row){
  if(dedicated.has(row.code)||!entries[row.code])return '유사문제';
  if(!kinds.has(row.code)){
    for(let n=0;n<24;n++){
      const variant=extraVariant(row.code,n,1);
      if(variant){kinds.set(row.code,variant.kind);break}
    }
  }
  return kinds.get(row.code)||'단원 연습';
}
