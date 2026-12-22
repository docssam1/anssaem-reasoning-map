import {introPractice} from './fields_intro.js';
import {unitVariant} from './intro_unit.js';
import {svg,label,line,ladder} from './intro_draw.js';
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const item=(prompt,answer,solution,visual='',solpic='')=>({prompt,answer:String(answer),solution,visual,solpic});
const names=['지우','하나','수호','은우','유리','지아','현수','민주','서희','서우','나리','건우'];
function reverse(code,i,d){
 const a=2+i+6*d,b=2+(i*3%5)+d,c=1+(i%3)+d,t=2+d+i, k=2+d;
 const x=names[i],y=names[(i+3)%12],z=names[(i+5)%12];
 switch(+code){
 case 1:case 2:{
  const plus=code==='001',noun=plus?'스티커':'풍선',end=a+b+4,more=d===2?c:0;
  const initial=end+more+(d?(plus?-b:b):0)+a;
  return item(`${x}가 ${noun} ${a}개를 친구에게 주었습니다.${d?` 그 뒤 ${b}개를 ${plus?'받았습니다.':'더 주었습니다.'}`:''}${more?` 마지막에 ${more}개를 더 주었습니다.`:''} 지금 ${noun}${plus?'가':'이'} ${end}개라면 처음에는 몇 개였습니까?`,initial+'개',
    `준 것은 더하고 받은 것은 뺍니다. ${end}${more?'＋'+more:''}${d?(plus?'−':'＋')+b:''}＋${a}＝${initial} (개)`);
 }
 case 3:{
  const moves=[a+5,-b,-c,4,3,-2].slice(0,2+2*d),start=8+a,end=moves.reduce((v,p)=>v+p,start);
  return item(`버스에 승객 몇 명이 타고 있었습니다. 정류장에서 차례로 ${moves.map(v=>Math.abs(v)+'명이 '+(v<0?'내리고':'타고')).join(' ')} 나니 ${end}명이 되었습니다. 처음 승객은 몇 명입니까?`,start+'명',`마지막 변화부터 되돌리면 ${end}${moves.reverse().map(v=>(v<0?'＋':'−')+Math.abs(v)).join('')}＝${start} (명)입니다.`);
 }
 case 4:case 5:case 6:{
  const multi=+code===5,half=+code===6,p=3+t,q=p+1,g=half?3*p:2*p,h=multi?2*q:0,f=d===2?g+5:g;
  return item(`${x}가 ${y}에게 ${y}가 가진 구슬의 ${half?'반만큼':'개수만큼'} 구슬을 주었습니다.${multi?` 또 ${z}에게도 ${z}가 가진 구슬의 개수만큼 주었습니다.`:''} 이제 ${x}는 ${f}개, ${y}는 ${g}개${multi?', '+z+'는 '+h+'개':''}를 가지고 있습니다. 처음에 ${!d?y:multi&&d===1?x:x+'와 '+y}가 가진 구슬은 ${!d||multi&&d===1?'':'각각 '}몇 개입니까?`,!d?p*(half?2:1)+'개':multi&&d===1?f+p+q+'개':`${x} ${f+p+(multi?q:0)}개, ${y} ${half?2*p:p}개`,
   `${y}가 받은 수는 ${g}÷${half?3:2}＝${p}개이고 처음에는 ${g-p}개입니다. ${multi?z+'가 받은 수는 '+h+'÷2＝'+q+'개입니다. ':''}${x}는 처음에 ${f}＋${p}${multi?'＋'+q:''}＝${f+p+(multi?q:0)}개를 가지고 있었습니다.`);
 }
 case 7:{
  const start=3+t,end=(start+a)*k-(d?b:0),last=d===2?end*2:end;
  return item(`어떤 수에 ${a}만큼 더하고 그 합을 ${k}배 하였습니다.${d?' 이 수에서 '+b+'만큼 뺐습니다.':''}${d===2?' 다시 2배 하였습니다.':''} 마지막에 얻은 수가 ${last}일 때, 처음 수를 구하세요.`,start,`거꾸로 계산하면 ${d===2?'('+last+'÷2＋'+b+')':d?'('+end+'＋'+b+')':end}÷${k}−${a}＝${start}입니다.`);
 }
 case 8:{
  const top=[a+4,2+i,a+5,a+b+2],factor=d===2?3:2;
  const bottom=[top[3]-a+c-b,top[0]-b,(top[2]-a)*factor,(top[1]+c)*factor];
  return item('거꾸로 생각하여 사다리타기의 빈칸에 알맞은 수를 왼쪽부터 쓰세요.',top.join(', '),
   `아래에서 위로 가로선을 따라갑니다. 왼쪽 칸부터 ${bottom[1]}＋${b}, ${bottom[3]}÷${factor}−${c}, ${bottom[2]}÷${factor}＋${a}, ${bottom[0]}＋${b}−${c}＋${a}입니다.`,ladder(bottom,top,a,b,c,factor),ladder(bottom,top,a,b,c,factor,4));
 }
 case 9:case 11:case 13:{
  const half=+code===13,twice=+code===11,left=a+7,n=twice?left*k:left+b;
  if(half)return item(`${x}가 가진 쿠키의 반을 ${y}에게 주었습니다. 이제 ${y}는 ${n}개를 가지고 있고 ${x}보다 ${b}개 더 많습니다. 처음에 ${x}가 가진 쿠키는 몇 개입니까?`,2*left+'개',`남은 쿠키가 처음의 반이므로 (${n}−${b})×2＝${2*left} (개)입니다.`);
  if(twice)return item(`${x}가 ${y}에게 사과 ${b}개를 주었습니다. 이제 ${y}는 ${left}개가 있고 ${x}는 그 ${k}배가 있습니다. 처음에 ${x}가 가진 사과는 몇 개입니까?`,n+b+'개',`준 사과를 되찾으면 ${left}×${k}＋${b}＝${n+b} (개)입니다.`);
  return item(`${x}가 사과 ${left+c}개 중 ${c}개를 ${y}에게 주었습니다. 그러자 ${y}의 사과가 ${x}보다 ${b}개 많아졌습니다. 처음에 ${y}가 가진 사과는 몇 개입니까?`,n-c+'개',`남은 ${left}개보다 ${b}개 더 많습니다. 받은 것을 빼면 ${left}＋${b}−${c}＝${n-c} (개)입니다.`);
 }
 case 10:{
  const days=d+1,inc=100*b,cost=c*100,end=inc*days+100*a;
  return item(`${x}는 매일 오후 ${inc+cost}원을 받아 간식에 ${cost}원을 씁니다. ${'화수목'[d]}요일 오전에 ${end}원이 있었다면 같은 주 월요일 오전에는 얼마가 있었습니까?`,a*100+'원',`하루에 ${inc}원씩 늘어납니다. ${end}−${inc}×${days}＝${100*a} (원)입니다.`);
 }
 case 12:case 15:{
  const twice=+code===15,end=twice?2**(2+d)*(t+2):a+b+6;
  const moves=[[0,1],[1,2],[2,0],[0,1]].slice(0,(twice?2:1)+d),v=[end,end,end],letters='㉠㉡㉢';
  const desc=moves.map(([s,r],j)=>`${letters[s]}에서 ${letters[r]} 상자로 ${twice?letters[r]+' 상자에 있던 사과의 개수만큼':'사과 '+[a,b,c][j]+'개'}`);
  const trace=moves.map((_,j)=>moves.length-j-1).map(j=>{
   const [s,r]=moves[j],p=twice?v[r]/2:[a,b,c][j];v[r]-=p;v[s]+=p;
   return v.join(', ');
  });
  return item(`세 상자 ㉠, ㉡, ㉢에 사과가 들어 있습니다. 다음 순서로 사과를 옮겼더니 모두 ${end}개씩 되었습니다. 처음에 각 상자에 있던 사과의 개수를 구하세요.\n${desc.join(' → ')}`,v.map((x,j)=>letters[j]+' '+x+'개').join(', '),`${twice?'받은 상자에 있는 사과의 반을':'옮긴 사과를'} 마지막부터 돌려놓습니다. ㉠, ㉡, ㉢의 순서로 (${trace.join(') → (')})입니다.`);
 }
 case 14:return item(`학급 문고에서 오늘 빌려준 책이 반납받은 책보다 ${b}권 많습니다. 지금 ${a+12}권이 남았다면 처음에는 몇 권이 있었습니까?`,(a+12+b)+'권',`줄어든 책을 더하면 ${a+12}＋${b}＝${a+12+b} (권)입니다.`);
 case 16:{
  const fee=2**(2+d)*(i+2),before=[0];
  for(let j=0;j<2+d;j++)before.push((before.at(-1)+fee)/2);
  return item(`문을 지날 때마다 가진 금화가 두 배가 되고 바로 ${fee}개를 냅니다. 문 ${d+2}개를 지났더니 금화가 하나도 남지 않았습니다. 처음에는 금화가 몇 개였습니까?`,before.at(-1)+'개',`매번 ${fee}개를 더한 뒤 반으로 나눕니다. ${before.join(' → ')} (개)`);
 }
 }
}

function arithmetic(code,i,d){
 const a=2+i+d*7;
 if(code==='6c31b'){
  const n=d?4:3,base=n===3?[8,1,6,3,5,7,4,9,2]:[16,2,3,13,5,11,10,8,9,7,6,12,4,14,15,1];
  const values=base.map(x=>x+a),target=1+n,other=2,blank=n*other+1;
  const sum=values.slice(0,n).reduce((v,x)=>v+x);
  const first=values.slice(n*other,n*(other+1)).filter((_,i)=>i!==1);
  const second=values.filter((_,i)=>i%n===1&&i!==target&&i!==blank);
  const paint=sol=>svg(44*n+12,44*n+12,values.map((v,j)=>{
   const x=j%n*44+6,y=Math.floor(j/n)*44+6,known=!d||(j%n===1||Math.floor(j/n)===other);
   return line(`M${x} ${y}h44v44h-44Z`)+label(x+22,y+28,sol?v:j===target?'㉠':!known||d&&j===blank?'':v,sol&&j===target?'#c22455':'#153959');
  }).join(''),'한 줄의 합이 같은 마방진');
  return item(`가로, 세로, 두 대각선의 합이 같은 마방진입니다. ${d===2?'한 줄의 합도 구하세요. 이 마방진에는 '+(a+1)+'부터 '+(a+16)+'까지의 수가 한 번씩 들어갑니다. ':''}㉠에 알맞은 수를 구하세요.`,d===2?`한 줄의 합 ${sum}, ㉠ ${values[target]}`:values[target],`겹친 칸을 양쪽에서 빼면 ${first.join('＋')}＝㉠＋${second.join('＋')}입니다. 따라서 ㉠은 ${values[target]}입니다.${d===2?' 전체 합 '+(4*sum)+'을 4로 나누면 한 줄의 합은 '+sum+'입니다.':''}`,paint(false),paint(true));
 }
 if(code==='80a53'){
  const n=[3,5,7][d],v=list(n,j=>2+((i+j*(i<8?3:5))%8));
  const points=list(n,j=>[155+120*Math.sin(2*Math.PI*j/n),146-120*Math.cos(2*Math.PI*j/n)]);
  const paint=sol=>svg(310,290,points.map(([x,y],j)=>{
   const [u,w]=points[(j+1)%n];
   return line(`M${x} ${y}L${u} ${w}`)+`<rect x="${(x+u)/2-17}" y="${(y+w)/2-13}" width="34" height="26" rx="4" fill="#fff0c7"/>`+label((x+u)/2,(y+w)/2+6,v[j]*v[(j+1)%n]);
  }).join('')+points.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="17" stroke="#16566b" fill="white"/>`+(sol?label(x,y+6,v[j],'#ba2351'):'')).join(''),'두 이웃한 수의 곱');
  return item('네모 안의 수는 양 끝의 두 수를 곱한 값입니다. 원 안에 1부터 9까지의 수 중 알맞은 수를 맨 위부터 시계 방향으로 쓰세요.',v.join(', '),`맨 위에 1부터 9까지 차례로 넣고 이웃한 곱을 나누어 보세요. 마지막 곱까지 맞는 경우는 ${v.map((x,j)=>x+'×'+v[(j+1)%n]+'＝'+x*v[(j+1)%n]).join(', ')}입니다.`,paint(false),paint(true));
 }
 if(code==='6cff5'){
  const n=4+d*2+i%2,start=1+Math.floor(i/2);
  let row=[start],all=[row];
  for(let j=1;j<n;j++){row=[start,...row.slice(1).map((v,k)=>v+row[k]),start];all.push(row)}
  const paint=sol=>svg(40*n,30*n,all.map((r,k)=>r.map((v,j)=>label(20*(n-k)+40*j,21+30*k,!sol&&k===n-1?'□':v)).join('')).join(''),'수 삼각형');
  return item(`각 줄의 양 끝은 ${start}입니다. 바로 위의 이웃한 두 수를 더해 안쪽 칸을 채웁니다. 마지막 줄의 수를 왼쪽부터 쓰세요.`,row.join(', '),`양 끝은 ${start}입니다. 가운데는 ${all[n-2].slice(1).map((v,k)=>all[n-2][k]+'＋'+v+'＝'+row[k+1]).join(', ')}입니다.`,paint(false),paint(true));
 }
 const n=code==='2567a'?9:4+3*d+i%3;
 const pairs=new Map();
 for(let x=1;x<=n;x++)for(let y=1;y<=n;y++){
  if(!pairs.has(x*y))pairs.set(x*y,[]);
  pairs.get(x*y).push(x+'×'+y);
 }
 const odd=code==='2567a',values=[...pairs.keys()].sort((a,b)=>a-b);
 const squares=list(n,j=>(j+1)**2),other=values.filter(v=>!squares.includes(v));
 const candidates=odd?[...list(1+d,j=>squares[(i+3*j)%9]),...list(3+d,j=>other[(i+j*4)%other.length])].sort((a,b)=>a-b):values;
 const cnt=[1,2,4,3][Math.floor(i/3)],selected=candidates.filter(v=>odd?pairs.get(v).length%2:pairs.get(v).length===cnt);
 if(!selected.length)return null;
 return item(odd?`${candidates.join(', ')} 중 한 자리 자연수 두 개의 곱으로 나타내는 식이 홀수 개인 수를 모두 쓰세요. 순서를 바꾼 식도 따로 셉니다.`:`가로와 세로에 1부터 ${n}까지 적은 곱셈표에서 ${cnt}번 나오는 곱을 모두 구하세요.`,selected.join(', '),(odd?'순서를 바꾸어 짝을 지으면 같은 수끼리 곱한 식만 혼자 남습니다. ':'가로와 세로의 수를 바꾸어 놓은 칸까지 셉니다. ')+selected.map(v=>v+'＝'+pairs.get(v).join('＝')).join('\n'));
}


function geometry(code,i,d){
 const size=i%4;
 if(code==='a1fa5'){
  const n=2+size+4*d,across=i>=4;
  const body=line('M20 165H340')+list(n+1,j=>line(`M180 15L${20+j*320/n} 165`)).join('')+(across?line('M100 90H260'):'');
  const count=n*(n+1)/2;
  return item('그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개입니까?',count*(across?2:1)+'개',
    `꼭짓점에서 뻗은 선을 두 개 고르면 밑변이 정해집니다. ${list(n,j=>n-j).join('＋')}＝${count}개입니다.${across?' 가운데 가로선을 밑변으로 하는 경우도 같으므로 '+count+'×2＝'+2*count+'개입니다.':''}`,svg(360,180,body,'나누어진 삼각형'));
 }
 if(code==='d1f4f'){
  const w=3+d+size,h=2+d,j=1+Math.floor(i/4),s=38;
  const body=list(w+1,k=>line(`M${8+s*k} 8v${h*s}`)).join('')+list(h+1,k=>line(`M8 ${8+s*k}h${w*s}`)).join('')+line(`M${8+j*s} ${8+h*s}l${s} -${s}`);
  const rect=w*(w+1)*h*(h+1)/4;
  return item('다음 그림에서 선을 따라 그릴 수 있는 크고 작은 사각형은 모두 몇 개입니까?',rect+w+h-2+'개',
   `직사각형은 세로선 두 개와 가로선 두 개를 골라 ${w*(w+1)/2}×${h*(h+1)/2}＝${rect}개입니다. 대각선을 한 변으로 쓰면 양 끝점을 지나지 않는 세로선 ${w-1}개 또는 가로선 ${h-1}개마다 한 개씩 더 생깁니다. 합하면 ${rect+w+h-2}개입니다.`,svg(16+w*s,16+h*s,body,'한 칸에 대각선이 있는 모눈'));
 }
 const square=code==='91ff2',eq=code==='c65a6',fixed=code==='5a7ab';
 const triangles=code==='113cf';
 const w=eq?3+2*d+i%2:triangles?3+d:(fixed?3:2)+d+size;
 const h=triangles?2:2+2*d+Math.floor(i/4);
 const pts=[];
 if(eq){
  for(let y=0;y<w;y++)for(let x=0;x<=y;x++)pts.push([x-y/2,y]);
  const omit=[null,0,1,4][Math.floor(i/2)];
  if(omit!==null)pts.splice(omit,1);
 }else for(let y=0;y<h;y++)for(let x=0;x<w;x++)pts.push([x,y]);
 if(triangles){
  // Keep both rows small enough to draw every distinct shape.
  const omitted=[[0],[1],[w],[w+1],[0,w+1],[1,w],[w-1],[2]][i];
  for(const idx of [...omitted].sort((a,b)=>b-a))pts.splice(idx,1);
 }
 const groups=new Map(),add=(key,list)=>{
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(list);
 };
 const dist=([x,y],[u,v])=>(x-u)**2+(y-v)**2*(eq ? 0.75 : 1);
 if(square){
  for(const [x,y] of pts)for(let a=1;a<w;a++)for(let b=0;b<h;b++){
   if(x<b||x+a>=w||y+a+b>=h)continue;
   add(a*a+b*b,[[x,y],[x+a,y+b],[x+a-b,y+a+b],[x-b,y+a]]);
  }
 }else{
  for(let p=0;p<(fixed?1:pts.length);p++)for(let q=p+1;q<(fixed?2:pts.length);q++)for(let r=q+1;r<pts.length;r++){
   const A=pts[p],B=pts[q],C=pts[r];
   if((B[1]-A[1])*(C[0]-A[0])===(B[0]-A[0])*(C[1]-A[1]))continue;
   const sizes=[dist(A,B),dist(A,C),dist(B,C)].sort((a,b)=>a-b);
   if(eq&&sizes[0]!==sizes[2])continue;
   add(eq?sizes[0]:sizes.join(','),[A,B,C]);
  }
 }
 if(!groups.size)return null;
 const x0=eq?20+20*(w-1):20,xy=([x,y])=>[x0+40*x,20+y*40*(eq?Math.sqrt(.75):1)];
 const draw=example=>svg(40*w,40*(eq?w:h),
   (fixed?line('M20 20H60','#1c547a',3):'')+
   (example?line('M'+example.map(xy).join('L')+'Z','#c92050',2.5):'')+
   pts.map(xy).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#173654"/>`).join(''),'도형을 그릴 점판');
 const sets=[...groups.values()],counts=sets.map(s=>s.length);
 const kind=square?'정사각형':eq?'정삼각형':'삼각형';
 const total=fixed?groups.size:counts.reduce((x,y)=>x+y,0);
 const question=fixed?'주어진 선분을 한 변으로 하는 서로 다른 삼각형을 모두 그리세요. 돌리거나 뒤집어서 겹치는 모양은 한 가지로 봅니다.':`점판 위의 ${square?'네':'세'} 점을 이어 ${triangles?'모양이나 크기가':'크기가'} 다른 ${kind}을 모두 그리고, 각각 몇 개씩 그릴 수 있는지 쓰세요. 위치나 기울기가 다르면 따로 셉니다.`;
 const reason=fixed?'한 직선에 놓인 점을 빼고 세 번째 꼭짓점을 정합니다. 세 변의 길이가 모두 같은 모양끼리 묶습니다.':square?'가장 위의 점부터 오른쪽으로 향하는 한 변을 긋고 직각으로 같은 길이만큼 돌려 네 점을 확인합니다.':eq?'세 변의 길이가 같은 것만 남겨 크기별로 셉니다.':'한 직선에 있지 않은 점 세 개를 골라 세 변의 길이가 같은 모양끼리 모읍니다.';
 const columns=Math.min(4,Math.ceil(Math.sqrt(sets.length*1.5)));
 const gallery=sets.map((group,j)=>{
  const scale=82/(40*Math.max(w,eq?w:h)),x=106*(j%columns)+53,y=111*Math.floor(j/columns);
  const shape=line('M'+group[0].map(xy).join('L')+'Z','#c92050',2.6/scale)+
   pts.map(xy).map(([u,v])=>`<circle cx="${u}" cy="${v}" r="${1.7/scale}" fill="#173654"/>`).join('');
  return `<g transform="translate(${x-20*w*scale} ${y+44-20*(eq?w:h)*scale}) scale(${scale})">${shape}</g>`+
    label(x,y+101,fixed?(j+1)+'번':group.length+'개');
 }).join('');
 const key=svg(106*columns,111*Math.ceil(sets.length/columns),gallery,kind+'의 모양별 풀이');
 return item(question,total+(fixed?'가지':'개'),reason+(fixed?` 꼭짓점 후보 ${counts.reduce((a,b)=>a+b,0)}개를 묶으면 ${total}가지입니다.`:` 그림 아래에 각 모양의 개수를 적었습니다. 모두 ${total}개입니다.`),draw(),key);
}
export function introPool(row,tier='same'){
 const d=['easy','same','hard'].indexOf(tier),pool=[],seen=new Set();
 if(d<0)return pool;
 const prepared=introPractice(row.id,d);
 if(prepared)return prepared.map((item,i)=>({...item,kind:'유사문제',tier,source:row.id,canSwap:true,version:1,ref:row.id+(d+1)+i.toString(16).padStart(5,'0')}));
 const first=/^[MG]\d{2}$/.test(row.code);
 for(let i=0;i<(first?6:row.volume==='middle'?8:12);i++){
  const result=first?unitVariant(row.code,i,d):({lower:reverse,upper:arithmetic,middle:geometry})[row.volume](row.code,i,d);
  if(!result)continue;
  const key=result.prompt+result.visual;
  if(seen.has(key))continue;
  seen.add(key);
  pool.push({...result,kind:'유사문제',tier,source:row.id,canSwap:true,version:1,ref:row.id+(d+1)+i.toString(16).padStart(5,'0')});
 }
 return pool;
}
