import {focusedCodes,focusedPractice} from './fields_practice.js';
import {specificPuzzle} from './fields_puzzles.js';
import {entries} from './fields_full_data.js';
import {label,rect,dot,line,frame,match,segments} from './fields_figures.js';

const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const join=(n,f)=>seq(n,f).join('');
const sum=a=>a.reduce((s,v)=>s+v,0);
const blue='#1b57a5',red='#c63358',green='#00826c';
const names='지우 민서 하린 현우 서윤 지한 수민 유나 재희 도윤 가은 지수 윤서 민재 민지 준서 시우 다은 주원 지호 하윤 서진 서영 은우 지아 채원 수연 예준 가온 예지 서아 하준'.split(' ');
const unitRows={};
for(const [k,row] of Object.entries(entries))(unitRows[row.unit]??=[]).push(k);
function shuffled(a,n){
  const rest=[...a];
  return seq(a.length,()=>{const i=n%rest.length;n=Math.floor(n/rest.length);return rest.splice(i,1)[0]});
}
function arrangements(a,size){
  if(!size)return [''];
  return a.flatMap((c,i)=>arrangements(a.filter((_,j)=>j!==i),size-1).map(x=>String(c)+x));
}
const digits=[0,1,2,3,4,5,6,7,8,9];
const cards=(arr)=>frame('카드',88,join(arr.length,i=>{const x=270+68*(i-(arr.length-1)/2);return rect(x-27,8,54,68,'#f4faff',blue,7)+label(x,53,arr[i],blue,29)}));
const icons=['○','△','□','☆','◇','♡'];
const signs='㉠㉡㉢㉣㉤㉥';
export function extraVariant(code,n,d){
  if(focusedCodes.has(code))return focusedPractice(code,n,d);
  const {unit,title}=entries[code];
  const j=unitRows[unit].indexOf(code),k=30*j+n*3+d;
  const name=names[j],easy=d===0,hard=d===2;
  const ask=(prompt,answer,solution,visual='',solpic='',exact=false)=>({
    prompt,answer:String(answer),solution,visual,solpic,kind:exact?'유사문제':'단원 연습'
  });
  const tailored=specificPuzzle(code,unit,title,name,n,d,j,ask);
  if(tailored)return tailored;
  switch(unit){
    case 'u3':{
      const a=shuffled(digits,739*k+145).slice(0,3+d);
      const count=hard?3:2,odd=/홀수|짝수/.test(title)?n%2:null;
      const desc=(n+j)%2===0;
      const numbers=arrangements(a,count).filter(t=>t[0]!=='0').map(Number).filter(x=>odd===null||x%2===odd).sort((a,b)=>desc?b-a:a-b);
      if(numbers.length<2)return;
      const rank=easy?1:2+n%Math.min(numbers.length-1,hard?8:4);
      const what=(odd===null?'수':odd?'홀수':'짝수');
      return ask(`${name} 학생이 아래 카드 중 ${count}장을 골라 ${count}자리 수를 만듭니다. 만들 수 있는 ${what} 중 ${rank===1?'가장':rank+'번째로'} ${desc?'큰':'작은'} 수를 구하세요.`,numbers[rank-1],
        '맨 앞에 0을 놓지 않아요. '+(odd===null?'':odd?'끝에 홀수를 놓아요. ':'끝에 짝수를 놓아요. ')+`큰 자리부터 비교하면 ${numbers.slice(0,rank).join(' → ')}입니다.`,cards(a),'',/큰 수|작은 수|홀수|짝수/.test(title));
    }
    case 'u4':{
      if(/노노그램/.test(title)){
        const len=7+d*2,first=1+n%(len-2),second=len-first-1;
        const count=hard?2:1+((j+n)%2);
        const a=count===2?[first,second]:[len];
        const cells=seq(len,i=>count===1||i!==first);
        const pic=sol=>frame('한 줄 색칠 퍼즐',92,label(62,54,a.join('  '))+join(len,i=>rect(90+i*40,22,39,40,sol&&cells[i]?blue:'white')));
        if(easy&&count===1)return;
        return ask(`${name} 학생의 퍼즐입니다. 수만큼 연이어 칠하고 묶음 사이에 한 칸 이상 띄웁니다. ${hard?'왼쪽에서 몇 번째 칸을 비워야 하는지 쓰세요.':'알맞게 색칠하세요.'}`,hard?(count===1?'없음':(first+1)+'번째'):cells.map(c=>c?'■':'□').join(''),
          count===1?'칸 수와 수가 같아서 모두 칠합니다.':`${first}칸과 ${second}칸을 칠하면 한 칸만 남습니다. 두 묶음 사이의 ${first+1}번째 칸입니다.`,pic(false),pic(true),true);
      }
      const len=3+d,a=shuffled(seq(len,i=>i+1),n*7+j);
      const missing=seq(len,i=>(i+Math.floor(n/len))%len);
      const pic=show=>frame('가로와 세로의 수',len*55+16,join(len*len,i=>{
        const row=Math.floor(i/len),col=i%len,x=270+(col-(len-1)/2)*55,y=35+55*row;
        const hide=col===missing[row]||hard&&row<3&&col===(missing[row]+1)%len;
        return rect(x-27,y-27,54,54)+(!hide||show?label(x,y+8,a[(row+col)%len],hide?red:blue):'');
      }));
      const rows=seq(len,r=>seq(len,c=>a[(r+c)%len]).join('')).join(' / ');
      return ask(`${name} 학생이 만든 수 퍼즐입니다. 가로줄과 세로줄에 1부터 ${len}까지 한 번씩 들어가도록 빈칸을 채우세요.`,rows,'빈칸이 하나인 줄부터 빠진 수를 적습니다. 가로줄과 세로줄을 번갈아 확인합니다.',pic(false),pic(true),code==='u47b');
    }
    case 'u5': case 'u6':{
      const double=unit==='u6',period=2+d,colors=['빨간색','파란색','초록색'];
      const pattern=shuffled(icons,k*7).slice(0,period),p=double?(hard?3:2):1;
      const idx=easy?period*2+n%period:period*(2+n)+1+(n+j)%period;
      const color=i=>(i+j+n)%p;
      const pic=frame('되풀이되는 모양',92,join(8,i=>label(46+i*64,52,pattern[i%period],[red,blue,green][color(i)],33)));
      const ans=(double?colors[color(idx)]+' ':'')+pattern[idx%period];
      return ask(`${name} 학생은 ${pattern.join(' ')} 순서로 모양을 반복하여 그립니다. `+(double?`색은 ${seq(p,i=>colors[color(i)]).join(', ')} 순서로 반복합니다. `:'')+`${idx+1}번째 ${double?'색과 ':''}모양을 쓰세요.`,ans,
        `처음에서 ${idx}번 움직입니다. ${idx} ÷ ${period}의 나머지는 ${idx%period}입니다. 따라서 마디의 ${idx%period+1}번째입니다.`+(double?` 색은 ${p}개씩 묶은 뒤 ${idx%p+1}번째를 봅니다.`:''),pic,'',/마디|반복|모양·색깔/.test(title));
    }
    case 'u7':{
      const a=2+n+j%3,b=a+3+d,c=b+1+n%3,op=x=>easy?x+2+j%5:hard?x*2+1+j%4:x*2;
      return ask(`${name} 학생이 같은 규칙으로 수를 짝지었습니다. ${easy?'같은 수를 더합니다.':hard?'두 배 한 다음 같은 수를 더합니다.':'몇 배인지 찾아보세요.'} □에 알맞은 수를 쓰세요.`,op(c),
        `${a}에서 ${op(a)}, ${b}에서 ${op(b)}로 바뀝니다. ${c}${easy?' + '+(2+j%5):hard?' × 2 + '+(1+j%4):' × 2'} = ${op(c)}입니다.`,frame('수의 관계',130,join(3,i=>label(270,32+41*i,[a,b,c][i]+'   →   '+[op(a),op(b),'□'][i]))),'',/수의 관계/.test(title));
    }
    case 'm1':{
      const size=hard?6:5,cell=34;
      const holes=new Set([n%(size*size)]);
      if(hard)holes.add((n+size+3)%(size*size));
      const pic=sol=>frame('접은 종이와 펼친 종이',size*cell+60,join(2*size*size,i=>{
        const x=i%(size*2),y=Math.floor(i/(size*2)),on=holes.has(y*size+(x<size?x:2*size-x-1));
        return rect(270+(x-size)*cell,8+y*cell,cell,cell,x<size?'#edf8ff':'white','#abc5d1',0,1)+(on&&(x<size||sol)?dot(270+(x-size+.5)*cell,25+y*cell,7,x<size?blue:red,'none'):'' );
      })+line(`M270 8v${size*cell}`,red,2,'none','4 4')+label(270,cell*size+38,'접은 선',red,17));
      const answer=[...holes].map(i=>`위에서 ${Math.floor(i/size)+1}번째 줄, 왼쪽에서 ${size*2-i%size}번째 칸`).join(' / ');
      return ask(`${name} 학생은 종이를 빨간 선을 따라 오른쪽에서 왼쪽으로 접고 파란 점에 구멍을 뚫었습니다. ${easy?'펼쳤을 때 구멍은 모두 몇 개입니까?':'다시 펼쳤을 때 오른쪽에 생길 구멍을 모두 표시하세요.'}`,easy?'2개':answer,'접은 선에서 같은 거리만큼 오른쪽으로 옮기면 됩니다. '+answer+'에 구멍이 생깁니다.',pic(false),pic(true),/구멍|대칭/.test(title));
    }
    case 'm2':{
      const len=4+d,skip=n%len;
      const edges=seq(len,i=>[i,(i+1)%len]);
      if(n%3)edges.push([skip,(skip+2)%len]);
      if(n%3===2)edges.push([(skip+1)%len,(skip+3)%len]);
      const odd=seq(len).filter(i=>edges.flat().filter(x=>x===i).length%2);
      const pts=seq(len,i=>[270+106*Math.cos(i*2*Math.PI/len+n*.14),140+106*Math.sin(i*2*Math.PI/len+n*.14)]);
      const pic=sol=>frame('점과 선',282,edges.map(([a,b])=>line('M'+pts[a].join(' ')+'L'+pts[b].join(' '),blue)).join('')+join(len,i=>dot(...pts[i],16,'white',sol&&odd.includes(i)?red:blue)+label(pts[i][0],pts[i][1]+6,signs[i],blue,17)));
      return ask(`${name} 학생의 그림에서 점이 없는 교차점은 그냥 지나갑니다. ${easy?'선이 홀수 개 만나는 점은 모두 몇 개입니까?':hard?'모든 선을 한 번씩 지나도록 한붓그리기를 할 수 있는 출발점을 모두 쓰세요.':'한붓그리기가 가능한지 쓰세요.'}`,easy?odd.length+'개':odd.length>2?'불가능':hard?(odd.length?odd:seq(len)).map(i=>signs[i]).join(', '):'가능',
        `선이 홀수 개 만나는 점은 ${odd.length}개입니다. ${odd.length>2?'두 개보다 많아 한붓그리기를 할 수 없습니다.':odd.length?'두 홀수점 중 하나에서 시작합니다.':'어느 점에서 출발해도 그 점으로 돌아옵니다.'}`,pic(false),pic(true),/홀수점|한붓그리기 가능|한붓그리기 불가능|끝점|시작점/.test(title));
    }
    case 'm3':{
      const a=3+n%5,b=2+Math.floor(n/5),c=1+(j+n)%3;
      if(/단위|보폭|뼘/.test(title)){
        const m=2+d,small=a*2,big=small*m,total=big*(b+1);
        return ask(`${name} 학생이 길이가 ${total}cm인 띠를 ${big}cm짜리 막대와 ${small}cm짜리 막대로 각각 재려고 합니다. `+(easy?'짧은 막대로 몇 번 재야 합니까?':hard?'긴 막대로 2번 잰 뒤 나머지를 짧은 막대로 몇 번 재야 합니까?':'짧은 막대로 재면 몇 번 더 재야 합니까?'),(easy?total/small:hard?(total-2*big)/small:total/small-total/big)+'번',
          hard?`${total} − ${big} × 2 = ${total-2*big}입니다. ${total-2*big} ÷ ${small} = ${(total-2*big)/small}입니다.`:`짧은 막대로는 ${total} ÷ ${small} = ${total/small}번입니다.`+(easy?'':` 긴 막대로는 ${b+1}번이므로 ${total/small-b-1}번 더 잽니다.`),'','',true);
      }
      const lengths=[a+b,a+b+2*c],pic=frame('모눈의 두 길',230,join(2,i=>{
        const x=16+i*267,u=25;
        return join(10,q=>line(`M${x+q*u} 8v175`,'#d2dde8',1))+join(8,q=>line(`M${x} ${8+q*u}h225`,'#d2dde8',1))+line(`M${x} ${8+c*u}h50v${-i*c*u}h${(a-2)*u}v${(b+i*c)*u}`,i?red:blue,5)+label(x+113,215,signs[i]);
      }));
      return ask(`${name} 학생이 그린 길입니다. 한 칸의 길이는 ${hard?3:1}cm입니다. ${easy?'㉠의 길이':hard?'두 길의 길이의 차':'두 길의 길이'}를 구하세요.`,easy?lengths[0]+'cm':hard?6*c+'cm':lengths.join('cm, ')+'cm',`㉠은 ${a} + ${b} = ${a+b}칸입니다.`+(easy?'':` ㉡은 위와 아래로 ${c}칸씩 더 가서 ${lengths[1]}칸입니다.`)+(hard?` 차는 ${2*c} × 3 = ${6*c}cm입니다.`:''),pic);
    }
    case 'm4':{
      const a=2+n%4,b=2+Math.floor(n/4),c=hard?2:1;
      const pic=frame('같은 무게끼리 바꾸기',142,label(270,37,`□ 1개 = ○ ${a}개`,blue)+label(270,83,`△ 1개 = □ ${b}개`,green)+label(270,129,easy?`□ ${b}개 = ○ ?개`:`△ ${c}개 + □ ${d}개 = ○ ?개`,red));
      return ask(`${name} 학생의 양팔저울은 수평입니다. 물음표에 알맞은 수를 쓰세요.`,easy?a*b:a*(b*c+d),easy?`□ 하나가 ○ ${a}개이므로 ${a} × ${b} = ${a*b}입니다.`:`△ ${c}개는 □ ${b*c}개입니다. □는 모두 ${b*c+d}개이므로 ○는 ${a} × ${b*c+d} = ${a*(b*c+d)}개입니다.`,pic,'',/저울 식|양팔/.test(title));
    }
    case 'm5':{
      const both=1+(j+n)%5,A=both+3+n,B=both+2+n%3,total=A+B-both,out=1+j%4;
      if(code==='m67a'||/두 집합의 합/.test(title)){
        const neither=code==='m67a';
        const prompt=`${name} 학생의 반에서 축구를 좋아하는 학생은 ${A}명, 수영을 좋아하는 학생은 ${B}명입니다. `+
          (hard?`축구만 좋아하는 학생은 ${A-both}명입니다. `:`두 가지를 모두 좋아하는 학생은 ${both}명입니다. `)+
          (neither?`반 전체가 ${total+out}명이라면 축구도 수영도 좋아하지 않는 학생은 몇 명입니까?`:'둘 중 하나라도 좋아하는 학생은 몇 명입니까?');
        const picture=frame('좋아하는 운동',182,dot(218,90,82,'none',blue)+dot(322,90,82,'none',red)+label(169,68,'축구')+label(370,68,'수영')+label(174,104,A-both)+label(270,104,both)+label(365,104,B-both));
        return ask(prompt,(neither?out:total)+'명',(hard?`두 가지를 모두 좋아하는 학생은 ${A} − ${A-both} = ${both}명입니다. `:'')+
          `두 번 센 ${both}명을 한 번 빼면 ${A} + ${B} − ${both} = ${total}명입니다.`+(neither?` 나머지는 ${total+out} − ${total} = ${out}명입니다.`:''),easy?picture:'',picture,true);
      }
      const prompt=`${name} 학생의 반에서 축구를 좋아하는 학생은 ${A}명, 수영을 좋아하는 학생은 ${B}명입니다. `+
        (easy?`두 운동을 모두 좋아하는 학생이 ${both}명일 때, 축구만 좋아하는 학생은 몇 명입니까?`:
        (hard?`반 전체는 ${total+out}명입니다. 축구도 수영도 좋아하지 않는 학생은 ${out}명입니다.`:`둘 중 하나라도 좋아하는 학생은 ${total}명입니다.`)+' 두 운동을 모두 좋아하는 학생은 몇 명입니까?');
      const solpic=frame('두 운동을 좋아하는 학생',197,dot(208,106,85,'none',blue)+dot(332,106,85,'none',red)+label(167,76,'축구')+label(370,76,'수영')+label(176,119,A-both)+label(270,119,both)+label(360,119,B-both));
      return ask(prompt,(easy?A-both:both)+'명',easy?`축구를 좋아하는 학생 중 두 운동을 모두 좋아하는 ${both}명을 빼면 ${A-both}명입니다.`:(hard?`적어도 하나를 좋아하는 학생은 ${total+out} − ${out} = ${total}명입니다. `:'')+`두 번 센 학생은 ${A} + ${B} − ${total} = ${both}명입니다.`,'',solpic,/합 구하기|겹친|수 구하기/.test(title));
    }
    case 'm6':{
      if(/1개 또는 3개/.test(title)){
        const qty=6+j+n+12*d;
        return ask(`${name} 학생과 친구가 구슬 ${qty}개를 놓고 번갈아 1개 또는 3개를 가져갑니다. 마지막 구슬을 가져가는 사람이 이깁니다. `+
          (easy?'한 번씩 가져가면 줄어드는 구슬 수는 홀수입니까, 짝수입니까?':hard?'먼저 하는 사람이 이길 수 있다면 처음에 가져갈 수 있는 개수를 모두 쓰고, 이길 수 없다면 ‘없음’이라고 쓰세요.':'먼저 하는 사람과 나중에 하는 사람 중 누가 이깁니까?'),
          easy?'짝수':hard?(qty%2?'1개, 3개':'없음'):(qty%2?'먼저 하는 사람':'나중에 하는 사람'),
          '두 사람이 한 번씩 가져가면 2개, 4개, 6개 중 하나로 항상 짝수입니다.'+(easy?'':` ${qty}개에서 시작하면 ${qty%2?'홀수 번째':'짝수 번째'} 차례에 끝나므로 ${qty%2?'먼저':'나중에'} 하는 사람이 이깁니다.`)+(hard&&qty%2?' 처음에 1개를 가져가도 3개를 가져가도 됩니다.':''),'','',true);
      }
      const max=1+d,rem=n%max+1,amount=easy?n+4:(2+Math.floor(n/max))*(max+1)+rem;
      return ask(`${name} 학생과 친구가 구슬 ${amount}개를 놓고 번갈아 `+(easy?'1개씩':`한 번에 1개부터 ${max}개까지`)+' 가져갑니다. 마지막 구슬을 가져가면 이깁니다. '+(easy?'먼저 하는 사람과 나중에 하는 사람 중 누가 이깁니까?':'먼저 시작해서 반드시 이기려면 처음에 몇 개를 가져가야 합니까?'),
        easy?(amount%2?'먼저 하는 사람':'나중에 하는 사람'):rem+'개',easy?`${amount}번째가 ${amount%2?'홀수':'짝수'} 번째입니다. 홀수 번째는 먼저 하는 사람, 짝수 번째는 나중에 하는 사람의 차례입니다.`:`${rem}개를 가져가면 ${amount-rem}개가 남습니다. 이후 친구가 가져간 수와 내가 가져간 수의 합을 ${max+1}로 맞추면 마지막 구슬을 가져갑니다.`,'','',/마지막 가져가면|1개 또는 2개|3장 남기기|3개 남기기|1개씩|1개~/.test(title));
    }
    case 'm7':{
      if(/동전|금화/.test(title)){
        const a=1+n%4,b=1+Math.floor(n/4),amt=a*100+b*10;
        return ask(`${name} 학생이 100원짜리 동전과 10원짜리 동전을 모두 ${a+b}개 가지고 있습니다. `+(easy?`100원짜리가 ${a}개일 때 모두 얼마입니까?`:`금액의 합은 ${amt}원입니다. ${hard?'두 종류의 개수 차이':'100원짜리 동전 수'}를 구하세요.`),easy?amt+'원':(hard?Math.abs(a-b):a)+'개',
        (easy?'':`모두 10원짜리라면 ${(a+b)*10}원입니다. 차액 ${90*a}원을 90으로 나누면 ${a}개입니다. `)+`100원짜리 ${a}개와 10원짜리 ${b}개로 ${amt}원입니다.`+(hard?` 개수 차이는 ${Math.abs(a-b)}개입니다.`:''));
      }
      const num=n+2+d*10;
      const pic=frame('한 변을 함께 쓰는 삼각형',140,line('M80 119L144 9L208 119H80M144 9H272L208 119',blue,5)+label(386,78,'삼각형 2개'));
      return ask(`${name} 학생은 같은 길이의 성냥개비로 그림처럼 삼각형을 한 줄로 잇습니다. 옆 삼각형과 한 변씩만 함께 씁니다. `+(hard?`성냥개비 ${2*num+1}개를 다 쓰면 작은 삼각형은 몇 개입니까?`:`작은 삼각형 ${num}개에 성냥개비는 몇 개 필요합니까?`),(hard?num:2*num+1)+'개',`첫 삼각형은 3개, 다음부터는 2개씩 더 듭니다. 3 + 2 × ${num-1} = ${2*num+1}입니다. 작은 삼각형은 ${num}개입니다.`,pic,'',code==='m81a');
    }
    case 'l1':{
      const a=shuffled(digits,(k+3)*413).slice(0,2+d);
      if(!a[0])a.reverse();
      const sizes=a.map(x=>segments[x].length);
      const pic=frame('성냥개비로 쓴 수',110,join(a.length,i=>match(254+(i-(a.length-1)/2)*72,18,a[i])));
      return ask(`${name} 학생이 성냥개비로 아래 수를 만들었습니다. `+(hard?`성냥개비 ${sum(sizes)+n+2}개 중 이 수를 만드는 데 쓰고 남은 것은 몇 개입니까?`:'사용한 성냥개비는 몇 개입니까?'),(hard?n+2:sum(sizes))+'개',
        `왼쪽부터 ${sizes.join('개, ')}개이므로 모두 ${sum(sizes)}개입니다.`+(hard?` ${sum(sizes)+n+2} − ${sum(sizes)} = ${n+2}입니다.`:''),pic,'',code==='l9a');
    }
    case 'l2':{
      const a=5+n+j,b=hard?3+(n+j)%5:2+n%3;
      if(/뒤집|버튼|앉/.test(title)){
        const r=easy?a:a*b+(hard?1:0);
        return ask(`${name} 학생이 앞면이 보이는 카드를 ${easy?a+'번':b+'번씩 '+a+'차례'} 뒤집습니다. `+(hard?'마지막으로 한 번 더 뒤집습니다. ':'')+'어느 면이 보입니까?',r%2?'뒷면':'앞면',`두 번 뒤집으면 처음과 같습니다. 모두 ${r}번은 ${r%2?'홀수':'짝수'} 번이므로 ${r%2?'뒷면':'앞면'}입니다.`,'','',!/두 장|세 개/.test(title));
      }
      const total=16+n+j+d+(n+j)%4;
      return ask(`${name} 학생에게 사탕이 ${total}개 있습니다. ${easy?3:a}개를 먹었습니다. `+(hard?`친구에게 ${b}개를 더 주었습니다. `:'')+'남은 사탕 수는 홀수입니까, 짝수입니까?',(total-(easy?3:a)-(hard?b:0))%2?'홀수':'짝수',
        `${total} − ${easy?3:a}${hard?' − '+b:''} = ${total-(easy?3:a)-(hard?b:0)}입니다. 둘씩 묶어 하나 남으면 홀수, 남지 않으면 짝수입니다.`,'','',/양손 사탕|사과 상자|□/.test(title));
    }
    case 'l3':{
      const a=1+n%5,b=2+Math.floor(n/5),c=3+j%5,e=1+(n+j)%7;
      const pic=sol=>frame('가로와 세로의 합',198,join(4,i=>{const x=191+66*(i%2),y=12+66*Math.floor(i/2);return rect(x,y,66,66)+label(x+33,y+42,sol||i===0||easy&&i===3?[a,b,c,e][i]:'□',sol?red:blue)})+label(360,56,a+b)+label(360,122,c+e)+label(224,179,a+c)+label(290,179,b+e));
      return ask(`${name} 학생의 수 퍼즐입니다. 오른쪽 수는 가로줄의 합이고 아래 수는 세로줄의 합입니다. `+(hard?'빈칸을 모두 채운 뒤 두 대각선의 합의 차를 구하세요.':'빈칸을 위에서부터 왼쪽에서 오른쪽 순서로 채우세요.'),hard?Math.abs(a+e-b-c):[b,c,...(easy?[]:[e])].join(', '),
        `첫 줄에서 ${a+b} − ${a} = ${b}, 첫 세로줄에서 ${a+c} − ${a} = ${c}입니다. 아래 줄은 ${c} + ${e} = ${c+e}입니다.`+(hard?` 대각선의 합은 ${a+e}, ${b+c}이므로 차는 ${Math.abs(a+e-b-c)}입니다.`:''),pic(false),pic(true),/합으로 칸 속/.test(title));
    }
    case 'l4':{
      const a=3+n,b=2+j%6,c=hard?2+j%3:1;
      const op=(x,y)=>x+c*y+(easy?0:2);
      return ask(`${name} 학생이 가 ★ 나 = 가 + ${hard?c+' × ':''}나${easy?'':' + 2'}로 약속했습니다. ${a} ★ ${b}의 값을 구하세요.`,op(a,b),`가 = ${a}, 나 = ${b}로 놓으면 ${a} + ${c*b}${easy?'':' + 2'} = ${op(a,b)}입니다.`,'','',/약속에 따른 계산|더하기 모으는 약속/.test(title));
    }
    case 'l5':{
      const a=1+n%5,b=1+Math.floor(n/5),c=a+b+1+n%3;
      const pic=frame('좋아하는 과일 · 한 칸은 한 명',160,['사과','배','포도'].map((v,i)=>label(64,41+i*50,v)+join([a,b,c][i],t=>rect(108+t*36,16+i*50,33,33,[red,blue,green][i],'none'))).join(''));
      return ask(`${name} 학생의 반에서 좋아하는 과일을 한 가지씩 조사했습니다. 한 칸은 한 명입니다. `+(easy?'사과를 고른 학생은 몇 명입니까?':hard?'포도를 고른 학생은 나머지 두 과일을 고른 학생 수의 합보다 몇 명 더 많습니까?':'조사에 참여한 학생은 모두 몇 명입니까?'),(easy?a:hard?c-a-b:a+b+c)+'명',`사과 ${a}명, 배 ${b}명, 포도 ${c}명입니다. `+(easy?'첫 줄의 칸을 셉니다.':hard?`${c} − (${a} + ${b}) = ${c-a-b}입니다.`:`${a} + ${b} + ${c} = ${a+b+c}입니다.`),pic,'',/차 구하기|합계/.test(title));
    }
    case 'l6':{
      const len=7+d*2,picks=shuffled(seq(len+1),k*7+13).slice(0,2+d);
      const pic=frame('구슬 주머니',54*picks.length,join(picks.length,i=>label(64,35+i*54,signs[i])+join(len,t=>dot(110+t*45,27+i*54,18,t<picks[i]?blue:'#ffd95c','#4b6683',1))));
      const order=seq(picks.length).sort((a,b)=>picks[b]-picks[a]);
      return ask(`${name} 학생이 주머니에서 보지 않고 구슬 한 개를 꺼냅니다. 파란 구슬이 나올 가능성이 ${easy?'더 큰 주머니의 기호를':'큰 것부터 차례로 기호를'} 쓰세요.`+(hard?' 또 파란 구슬이 나올 수 없는 주머니가 있으면 기호를 쓰고 없으면 ‘없음’이라고 쓰세요.':''),
        (easy?signs[order[0]]:order.map(i=>signs[i]).join(', '))+(hard?' / '+(signs[picks.indexOf(0)]||'없음'):''),
        `전체가 ${len}개씩으로 같습니다. 파란 구슬은 차례로 ${picks.join('개, ')}개입니다. 많을수록 뽑힐 가능성이 큽니다.`+(hard?' 0개이면 나올 수 없습니다.':''),pic,'',/구슬|가능성 비교/.test(title));
    }
    case 'l7':{
      if(/한 줄|두 명|세 명|마지막|고정|신호등|모양 카드|여행 순서/.test(title)){
        const count=2+d,colors=['빨강','파랑','노랑','초록','보라','주황'];
        const people=!/신호등|카드|간식|여행/.test(title);
        const kinds=shuffled(people?names.slice(0,12):colors,k*17+53).slice(0,count);
        const fixed=!easy&&(/고정/.test(title)||hard),first=title.includes('맨 앞');
        const stem=people?'다음 친구들이 한 줄로 서려고 합니다. ':code==='l88a'?'신호등에 다음 색을 한 번씩 칠합니다. ':'다음 색의 카드를 한 장씩 한 줄로 놓습니다. ';
        const limit=fixed?`${first?'첫':'마지막'} 자리는 ${kinds[0]}입니다. `:'';
        const all=arrangements(seq(count),count).filter(s=>!fixed||s.at(first?0:-1)==='0');
        const ways=all.map(s=>[...s].map(i=>kinds[i]).join('→'));
        const diagram=frame('순서 정하기',81,join(count,i=>label(270+(i-(count-1)/2)*125,50,kinds[i])));
        return ask(`${name} 학생의 문제입니다. `+stem+limit+(code==='l88a'?'왼쪽부터 색을 칠하는':people?'한 줄로 서는':'카드를 놓는')+' 방법은 모두 몇 가지입니까?',all.length+'가지',
          (fixed?`${kinds[0]}의 자리를 먼저 정합니다. `:'')+ways.join(', ')+`의 ${all.length}가지입니다.`,diagram,'',true);
      }
      const a=shuffled([1,2,3,4,5,6,7,8,9],k*17+53).slice(0,2+d);
      const fixed=hard||!easy&&/고정/.test(title);
      const result=arrangements(a,a.length).filter(v=>!fixed||v.endsWith(String(a[n%a.length]))).sort();
      return ask(`${name} 학생이 다음 수 카드를 모두 한 번씩 사용하여 ${a.length}자리 수를 만듭니다. `+(fixed?`일의 자리는 반드시 ${a[n%a.length]}입니다. `:'')+`만들 수 있는 수를 ${hard?'작은 수부터 ':''}모두 쓰세요.`,result.join(', '), (fixed?'일의 자리를 고정합니다. ':'')+`앞자리부터 한 장씩 골라 남은 카드를 차례로 놓으면 모두 ${result.length}가지입니다.`,cards(a),'',/자리 수/.test(title)&&!title.includes('같은 숫자'));
    }
    default:throw Error(code);
  }
}
