import {frame,line,rect,label,dot,match,segments} from './fields_figures.js';
const range=n=>Array.from({length:n},(_,i)=>i);
const join=(n,f)=>range(n).map(f).join('');
const red='#cc304d',blue='#14529a',gold='#ffcd44';
const wrap=(i,n)=>(i%n+n)%n;
const polar=(x,y,r,i,len)=>[x+r*Math.sin(i*2*Math.PI/len),y-r*Math.cos(i*2*Math.PI/len)];
const signs='㉠㉡㉢㉣';

// Build wrong equations backwards from true ones. Keep only unique repairs.
const repairs=new Map();
function equations(mode){
  if(repairs.has(mode))return repairs.get(mode);
  const all=new Map();
  const bits=segments.map(s=>[...s].reduce((v,c)=>v|1<<'abcdefg'.indexOf(c),0));
  for(const op of ['+','−'])for(const a of range(10))for(const b of range(10)){
    const c=op==='+'?a+b:a-b;
    if(c<0||c>9)continue;
    const goal=[a,b,c];
    const mask=bits[a]|bits[b]<<7|bits[c]<<14;
    for(const off of mode==='빼기'?[0]:range(21).map(i=>1<<i)){
      if(off&&!(mask&off))continue;
      for(const on of mode==='더하기'?[0]:range(21).map(i=>1<<i)){
        if(mask&on)continue;
        const board=(mask^off)|on;
        const from=range(3).map(i=>bits.indexOf(board>>(i*7)&127));
        if(from.includes(-1)||(op==='+'?from[0]+from[1]:from[0]-from[1])===from[2])continue;
        const key=op+from.join('');
        all.set(key,all.has(key)?null:{from,op,goal,off,on});
      }
    }
  }
  const valid=[...all.values()].filter(Boolean);
  repairs.set(mode,valid);return valid;
}
const positions=['맨 위','오른쪽 위','오른쪽 아래','맨 아래','왼쪽 아래','왼쪽 위','가운데'];
function stickDescription(v,eq){
  const i=Math.log2(v);
  return ['첫째','둘째','셋째'][Math.floor(i/7)]+' 숫자 '+eq.from[Math.floor(i/7)]+'의 '+positions[i%7];
}
function equationPicture(a,op,guide){
  return frame('성냥개비 식',138,join(3,i=>match(115+140*i,19,a[i]))+label(199,67,op,blue,36)+label(339,67,'=',blue,36)+(guide?label(270,128,guide,red,17):''));
}
export function specificPuzzle(code,unit,title,name,n,d,j,ask){
  const easy=d===0,hard=d===2;
  if(unit==='l1'&&/^식 만들기/.test(title)){
    const mode=title.match(/\((.+)\)/)[1];
    const valid=equations(mode);
    const eq=valid[(n+j*13+d*23)%valid.length];
    const {from,op,goal,off,on}=eq;
    const desc=(on?stickDescription(on,eq)+' 성냥개비를 ':'')+
      (off?stickDescription(off,eq)+'에 '+(on?'옮깁니다.':'성냥개비를 더합니다.'):'뺍니다.');
    const verb={더하기:'더하여',빼기:'빼서',옮기기:'옮겨서'}[mode];
    const changed=from.findIndex((v,i)=>v!==goal[i]);
    const guide=easy?['첫째','둘째','셋째'][changed]+' 숫자를 바꿔 보세요.':'';
    const result=goal[0]+' '+op+' '+goal[1]+' = '+goal[2],total=goal.reduce((s,v)=>s+segments[v].length,0);
    return ask(`${name} 학생이 만든 식입니다. 숫자에 있는 성냥개비 한 개를 ${verb} 올바른 식을 만드세요. 연산 기호와 등호는 바꾸지 않습니다.`+(hard?' 고친 식의 세 숫자에 사용한 성냥개비의 개수도 구하세요.':''),
      result+(hard?' / '+total+'개':''),desc+' '+result+'입니다.'+(hard?' 세 숫자에는 '+goal.map(v=>segments[v].length).join(' + ')+' = '+total+'개를 씁니다.':''),
      equationPicture(from,op,guide),equationPicture(goal,op,''),true);
  }
  if(unit==='u4'&&/4×4/.test(title)){
    const order=[0,2,1,3],start=(j+n)%4;
    const grid=range(16).map(i=>1+wrap((i%4+order[i>>2]+start)*(n%2?3:1),4));
    const blanks=new Set([0,6,9,15,1,10,4,3,5,11].slice(0,[4,7,10][d]).map(i=>n%3===0?i:n%3===1?15-i:(i%4)*4+(i>>2)));
    const pic=sol=>frame('스도쿠',252,join(16,i=>{
      const x=150+i%4*60,y=6+(i>>2)*60;
      return rect(x,y,60,60,'white','#9db7c9',0,1)+(!blanks.has(i)||sol?label(x+30,y+39,grid[i],blanks.has(i)?red:blue,26):'');
    })+join(3,i=>line(`M150 ${6+120*i}h240M${150+120*i} 6v240`,'#153b58',3)));
    return ask(`${name} 학생의 수 퍼즐입니다. 가로줄과 세로줄, 굵은 선으로 나눈 네 칸에 1, 2, 3, 4가 한 번씩만 들어가도록 빈칸을 채우세요.`,
      range(4).map(i=>grid.slice(i*4,i*4+4).join('')).join(' / '),'가로줄, 세로줄, 굵은 선 안에서 이미 쓴 수를 지워 봅니다. 들어갈 수가 하나뿐인 칸부터 채웁니다.',pic(false),pic(true),true);
  }
  if(['u5','u6'].includes(unit)&&/회전/.test(title)&&code!=='u64a'){
    const two=unit==='u6',len=8,redStart=(j+n)%8,blueStart=(2*j+3*n+3)%8;
    const jump=easy?1:1+(n+j)%2,back=easy?1:3-jump;
    const target=(easy?4:d===1?9+j%4:23+j%4)+n;
    const r=t=>wrap(redStart+jump*t,len),b=t=>wrap(blueStart-back*t,len);
    const wheel=(cx,t,empty)=>dot(cx,84,61,'white','#7e9fba',1.4)+dot(cx,84,37,'white','#7e9fba',1.3)+
      join(8,i=>{
        const [x,y]=polar(cx,84,61,i-.5,len),[tx,ty]=polar(cx,84,73,i,len);
        return line(`M${cx} 84L${x} ${y}`,'#a3bbce',1)+label(tx,ty+5,i+1,blue,14);
      })+(empty?'':dot(...polar(cx,84,26,r(t),len),6,red,'none')+(two?dot(...polar(cx,84,49,b(t),len),7,blue,'none'):''))+label(cx,187,(t+1)+'번째',blue,18);
    const pic=sol=>frame('공이 움직이는 규칙',202,wheel(88,0,false)+wheel(270,1,false)+wheel(452,target-1,!sol));
    return ask(`${name} 학생은 ${two?'빨간 공은 시계 방향으로, 파란 공은 반대 방향으로':'빨간 공을 시계 방향으로'} 매번 같은 칸 수만큼 움직입니다. ${easy?'한 번에 한 칸씩 움직입니다. ':''}${target}번째 그림에서 ${two?'두 공이 각각':'빨간 공이'} 놓일 칸의 번호를 쓰세요.`,
      '빨간 공 '+(r(target-1)+1)+'번'+(two?', 파란 공 '+(b(target-1)+1)+'번':''),
      `첫 그림에서 ${target-1}번 움직입니다. 빨간 공은 ${redStart+1}번에서 시계 방향으로 ${jump}칸씩, 모두 ${(target-1)*jump}칸 갑니다.`+(two?` 파란 공은 ${blueStart+1}번에서 반대 방향으로 ${back}칸씩, 모두 ${(target-1)*back}칸 갑니다.`:'')+' 8칸을 돌면 처음 자리로 돌아옵니다.',pic(false),pic(true),code==='u78b'||(!two&&code!=='u67b'));
  }
  if(unit==='l6'&&['l70a','l71a','l73a','l75a','l77a'].includes(code)){
    const len=easy?6:hard?10:8,fair=code==='l73a',count=easy?2:3;
    const counts=range(count).map(i=>wrap(i+n,count)+(fair?len/2-1:1+(n+j)%(len-count)));
    const best=counts.indexOf(fair?len/2:Math.max(...counts));
    const pic=sol=>frame('회전판',197,join(count,i=>{
      const cx=270+(i-(count-1)/2)*178,pt=j=>polar(cx,81,74,j,len).join(' ');
      return join(len,t=>line(`M${cx} 81L${pt(t)}A74 74 0 0 1 ${pt(t+1)}Z`,'white',2,wrap(t+n,len)<counts[i]?blue:gold))+
        dot(cx,81,74,'none','#6c8498',1.4)+dot(cx,81,5,'white','#6c8498',1)+label(cx,185,signs[i]+(sol?' '+counts[i]+'칸':''),sol&&best===i?red:blue,19);
    }));
    const order=range(count).sort((a,b)=>counts[b]-counts[a]);
    return ask(`${name} 학생이 똑같이 ${len}칸으로 나눈 회전판을 만들었습니다. ${fair?'파란색과 노란색에 멈출 가능성이 같은 회전판의 기호를 쓰세요.':hard?'파란색에 멈출 가능성이 큰 순서대로 기호를 쓰세요.':'파란색에 멈출 가능성이 가장 큰 회전판의 기호를 쓰세요.'}`,
      hard&&!fair?order.map(i=>signs[i]).join(', '):signs[best],
      `파란색은 왼쪽부터 ${counts.join('칸, ')}칸입니다. `+(fair?`전체 ${len}칸 중 ${len/2}칸이 파란색이면 두 색의 가능성이 같습니다.`:'칸 수가 같으므로 파란색이 더 많은 쪽에 멈출 가능성이 더 큽니다.'),pic(false),pic(true),true);
  }
}
