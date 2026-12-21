import {rect,line,label,dot,frame} from './fields_figures.js';
import {diagrams} from './fields_redraw_data.js';
import {entries} from './fields_full_data.js';
import {paint} from './fields_native.js';

const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const join=(n,fn)=>seq(n,fn).join('');
const sum=a=>a.reduce((x,y)=>x+y,0);
const blue='#194f87',red='#c12d43';
const grids={
  l34a:['25.','63.','.41'],l35a:['1..','526','.34'],l35b:['87','65','.4'],l39a:['265','41.','3..'],
  l42a:['8..','569','314','.27'],l43a:['..93','..07','.24.','561.','..8.'],
  l98a:['598','76.']
};
// A bijection preserves Sudoku constraints and distinct Kakuro entries.
function remap(size,n){
  const digits=seq(size);
  return seq(size,()=>{
    const j=n%digits.length;
    n=Math.floor(n/digits.length);
    return digits.splice(j,1)[0];
  });
}
function kakuro(c,n,d,ask){
  const layout=grids[c],rows=layout.length,cols=layout[0].length;
  const mirrored=n%2,offset=1+Math.floor(n%10/2)+d*5;
  const digits=n<10?seq(10):remap(10,n*7919);
  const a=layout.map(row=>Array.from(row,x=>x==='.'?null:digits[+x]+offset));
  if(mirrored)a.forEach(r=>r.reverse());
  const flat=a.flat().filter(Boolean),numbers=[...flat].sort((a,b)=>a-b);
  const rs=a.map(sum),cs=seq(cols,j=>sum(a.map(r=>r[j])));
  const clues=c==='l35a';
  // Remove a leaf of the row/column graph at each step. Reveal a given to break a cycle.
  const open=new Set(flat),givens=new Set(),order=[];
  const lines=[...a,...seq(cols,i=>a.map(r=>r[i]))];
  if(!d&&!clues){givens.add(flat[0]);open.delete(flat[0])}
  while(open.size){
    const l=lines.find(row=>row.filter(x=>open.has(x)).length===1);
    if(!l){const v=open.values().next().value;givens.add(v);open.delete(v);continue}
    const v=l.find(x=>open.has(x));open.delete(v);order.push([v,sum(l),l.filter(y=>y&&y!==v)]);
  }
  const picture=sol=>{
    const k=46,x0=270-(cols+1)*k/2;
    const box=(i,j,val,t)=>{
      const x=x0+j*k,y=8+i*k;
      return (t?line(`M${x} ${y}h46v46H${x}Z`,'#7194b6',1,'#e2f1ff')+line(t===1?`M${x+3} ${y+11}l5 12 -5 12`:`M${x+10} ${y+3}l13 5 13 -5`,blue,1.3):rect(x,y,k,k,'white','#7194b6',0,1))+
        (val!=null?label(x+24,y+30,val,sol&&(t?clues:!clues&&!givens.has(val))?red:blue,17):'');
    };
    return frame('가쿠로',16+(rows+1)*k,join(rows,i=>box(i+1,0,sol||!clues?rs[i]:null,1)+join(cols,j=>a[i][j]?box(i+1,j+1,sol||clues||givens.has(a[i][j])?a[i][j]:null):''))+join(cols,j=>box(0,j+1,sol||!clues?cs[j]:null,2)));
  };
  const answer=clues?'가로 '+rs.join(', ')+' / 세로 '+cs.join(', '):a.map(r=>r.filter(Boolean).join(', ')).join(' / ');
  return ask(clues?'가로줄과 세로줄의 합을 각각 왼쪽과 위쪽의 파란 칸에 쓰세요.':'가로줄과 세로줄의 합이 각각 왼쪽과 위쪽 파란 칸의 수가 되도록 '+numbers.join(', ')+'을 한 번씩만 사용하여 가쿠로를 완성하세요. 주어진 수도 포함합니다.',answer,
    clues?'가로로 더하면 '+a.map(r=>r.filter(Boolean).join('＋')+'＝'+sum(r)).join(', ')+'입니다. 세로줄도 같은 방법으로 더합니다.':'빈칸이 하나인 줄부터 채웁니다. '+order.map(([v,t,known])=>known.length?[t,...known].join('−')+'＝'+v:'한 칸의 합은 '+v).join(', ')+'.',picture(false),picture(true));
}
function sudoku(c,n,d,ask){
  const [[tag,w,h]]=entries[c].fig,[a,k]=diagrams[tag];
  const len=c==='u55a'?9:5,shift=(n+1)%len;
  const digits=n<10?seq(len,i=>(i+shift)%len):remap(len,n*37);
  const convert=x=>String(digits[Number(x)-1]+1);
  const texts=[...a,...k].filter(o=>o[0]==='t');
  const rows=seq(len,i=>[...texts].sort((a,b)=>a[5]-b[5]).slice(i*len,i*len+len).sort((a,b)=>a[4]-b[4]).map(o=>convert(o[3])).join(''));
  const givens=k.filter(o=>o[0]==='t').slice(0,d===0?4:d===1?1:0);
  const picture=sol=>{
    const render=(o,pen=false)=>paint(o[0]==='t'?['t',pen?red.slice(1):blue.slice(1),o[2],convert(o[3]),...o.slice(4)]:o,pen);
    return frame('수 퍼즐',h,a.map(o=>render(o)).join('')+givens.map(o=>render(o)).join(''),sol?k.filter(o=>!givens.includes(o)).map(o=>render(o,true)).join(''):'',w);
  };
  const borders=c==='u54a';
  return ask(entries[c].prompt+(borders?[' 한 구역은 다섯 칸입니다.','',' 각 구역의 수를 확인해 보세요.'][d]:''),
    borders?'풀이 그림의 굵은 선':rows.join(' / '),borders?'서로 다른 다섯 수를 한 구역으로 묶습니다. 같은 수가 두 번 들어가면 경계를 바꿉니다.':'가로줄, 세로줄, 굵은 선 안에서 이미 쓴 수를 지워 가며 채웁니다. 첫 줄은 '+rows[0].split('').join(', ')+'입니다.',picture(false),picture(true));
}
function nonogram(c,n,d,ask){
  const m=4+d, reverse=n%2,up=n%4>1;
  // Sorted column lengths define a unique staircase with these row totals.
  const ids=['u48a','u49a','u51b','u54b','u101a','u50a'];
  const profiles=[];
  function grow(a,max){
    if(a.length===m){if(a[1]!==a[m-1])profiles.push(a);return}
    for(let v=max;v>=1;v--)grow([...a,v],v);
  }
  grow([m],m);
  const heights=profiles[(ids.indexOf(c)*3+Math.floor(n/4))%profiles.length];
  if(reverse)heights.reverse();
  const rows=seq(m,i=>heights.filter(k=>k>(up?m-1-i:i)).length);
  const given=c==='u50a';
  const picture=sol=>frame('가로와 세로의 색칠한 칸 수',42*(m+1),join(m,i=>{
    const x=270+(i-m/2)*40;
    return (sol||!given?label(x+20,28,heights[i])+label(270-20*(m+1),65+i*40,rows[i]):rect(x+4,3,32,30)+rect(270-20*(m+1)-16,43+i*40,32,30))+
      join(m,j=>rect(x,38+j*40,40,40,(sol||given)&&heights[i]>(up?m-1-j:j)?'#65b8cc':'#fff','#6993ac',0,1));
  }));
  return ask(given?'위와 왼쪽 빈칸에 해당 줄에서 색칠한 칸의 수를 쓰세요.':'위와 왼쪽의 수만큼 그 줄에서 이어진 칸을 색칠하세요.',given?'위 '+heights.join(', ')+' / 왼쪽 '+rows.join(', '):'풀이 그림 참고',
    '세로줄은 왼쪽부터 '+heights.join(', ')+'칸, 가로줄은 위부터 '+rows.join(', ')+'칸입니다. 두 방향 모두 '+sum(rows)+'칸입니다.',picture(false),picture(true));
}
export function gridPractice(c,n,d,ask){
  if(grids[c])return kakuro(c,n,d,ask);
  if(['u52b','u54a','u55a'].includes(c))return sudoku(c,n,d,ask);
  if(['u48a','u49a','u50a','u51b','u54b','u101a'].includes(c))return nonogram(c,n,d,ask);
  if(['u45a','u50b'].includes(c)){
    const [[tag,w,h]]=entries[c].fig,[a,k]=diagrams[tag],offset=(d*10+n+1);
    const pic=sol=>frame('두 수 잇기',h,a.map(o=>paint(o[0]==='t'?['t',o[1],o[2],String(+o[3]+offset),o[4],o[5],o[6]*2]:o)).join(''),sol?k.map(o=>paint(o,true)).join(''):'',w);
    return ask((c==='u45a'?'같은 수끼리':'합이 '+(15+2*offset)+'인 두 수끼리')+' 선으로 이으세요. 모든 칸을 한 번씩 지나고 가로 또는 세로로만 움직입니다.','풀이 그림 참고','각 수와 짝이 되는 수를 찾고, 두 길이 겹치지 않게 바깥쪽부터 연결합니다.',pic(false),pic(true));
  }
  if(['u52a','u49b','u53b'].includes(c)){
    const m=4+d,start=1+Math.floor(n/4)%(m-2),flip=n%2===0;
    const path=[];
    for(let x=0;x<=start;x++)path.push([x,0]);
    for(let y=1;y<m-1;y++)path.push([start,y]);
    const end=n%4>=2?0:m-1;
    for(let x=start;;x+=end===0?-1:1){path.push([x,m-1]);if(x===end)break}
    const pts=path.map(([x,y])=>[flip?m-1-x:x,c==='u49b'?m-1-y:y]);
    const xy=(i,j)=>[270+(i-(m-1)/2)*44,58+j*44];
    const pic=sol=>frame('한 번만 지나는 길',48+m*44,join(m,i=>label(xy(i,0)[0],23,pts.filter(p=>p[0]===i).length)+label(xy(0,i)[0]-38,xy(0,i)[1]+7,pts.filter(p=>p[1]===i).length)+join(m,j=>dot(...xy(i,j),3,blue,'none')))+[pts[0],pts.at(-1)].map(p=>dot(...xy(...p),8,red,'none')).join(''),sol?line('M'+pts.map(p=>xy(...p).join(' ')).join('L'),red,3):'');
    return ask(({u49b:'벌이 꽃까지 가는 길입니다. ',u53b:'예원이가 집까지 가는 길입니다. '}[c]||'')+'두 빨간 점을 가로 또는 세로로 이웃한 점을 따라 이으세요. 같은 점을 두 번 지날 수 없습니다. 위와 왼쪽의 수는 양 끝점을 포함하여 그 줄에서 지나는 점의 수입니다.','풀이 그림 참고','가장 많이 지나는 세로줄은 위부터 아래까지 모두 지납니다. 양 끝에서 가로줄의 수만큼 이으세요.',pic(false),pic(true));
  }
}
