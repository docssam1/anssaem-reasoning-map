import {svg,line,label} from './intro_draw.js';
import {counting} from './intro_count.js';

const blue='#1156b9',red='#c62756',green='#008271',navy='#173e59';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((x,y)=>x+y,0);
const rect=(x,y,w,h,fill='white',stroke='#7391a8')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const dot=(x,y,r,fill='white',stroke='#7391a8')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const frame=(w,h,base,ink)=>svg(w,h,base,'수를 넣는 그림').replace('</svg>',`<g text-anchor="middle" font-size="16" font-family="sans-serif">${ink}</g></svg>`);
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const matrices={
 M01:[[8,1,6,3,5,7,4,9,2]],
 M05:[[18,17,25,27,20,13,15,23,22]],
 M06:[[16,9,14,11,13,15,12,17,10],[11,4,9,6,8,10,7,12,5]],
 M09:[[6,5,10,11,7,3,4,9,8]],
 M11:[[4,3,8,9,5,1,2,7,6],[2,9,4,7,5,3,6,1,8]],
 M17:[[4,3,8,9,5,1,2,7,6]]
};
const visible={M01:[[4]],M05:[[4,6,8]],M06:[[0,4,6],[0,2,3]],M09:[[3,6,7,8]],M11:[[0,2,6],[3,4,5,6]]};
const stages={
 M01:[[[0,1,2],[6,7,8]]],M05:[[[5],[3]]],M06:[[[1,7],[]],[[],[4,5]]],
 M09:[[[],[0,4]]],M11:[[[],[8]],[[],[]]]
};
const traces={
 M01:[[[0],[0,2],[1]]],M05:[[[7,5],[6,3],[1]]],M06:[[[0,7],[2,6],[4]],[[],[3,7],[1]]],
 M09:[[[2],[3,6],[1,4]]],M11:[[[6,7],[6,7],[6,7]],[[],[],[1,3]]]
};
function grids(c,n,i,d){
 const orig=d<0,shift=orig?0:i+1+d*7,mul=d===2?2:1;
 const data=matrices[c].map(g=>g.map(v=>v*mul+shift));
 const change=c==='M17',targets=c==='M11';
 const swap=orig?[2,3]:[[0,4],[1,5],[2,7],[1,6],[3,8],[0,5]][i%6];
 let base='',ink='',notes=[];
 data.forEach((g,j)=>{
  const values=g.slice(),total=3*g[4],x0=j*199+29;
  const at=k=>[x0+46*(k%3),29+46*Math.floor(k/3)];
  if(change)[values[swap[0]],values[swap[1]]]=swap.map(k=>g[k]).reverse();
  const known=new Set(visible[c]?.[j]||[]);
  if(d===0&&!change)for(const k of [0,2,4,6,8])if(!targets||k!==(j?0:8))known.add(k);
  const soldiers=orig&&c==='M01';
  const paint=(x,y,v,color)=>soldiers?([[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8],[0,2,3,4,5,6,8],[0,1,2,3,5,6,7,8],[0,1,2,3,4,5,6,7,8]][v]).map(k=>dot(x+(k%3-1)*11,y+(Math.floor(k/3)-1)*11,3.7,'white',color)).join(''):label(x,y+6,v,color);
  for(let k=0;k<9;k++){
   const [x,y]=at(k),mark=targets&&k===(j?0:8);
   base+=rect(x-23,y-23,46,46);
   if(change||known.has(k))base+=paint(x,y,values[k],soldiers?red:navy);
   else if(mark)base+=label(x,y+6,j?'△':'☆');
   if(!n)continue;
   if(change){
    if(n>1&&swap.includes(k))ink+=rect(x-21,y-21,42,42,'#ffe5ac',red)+label(x,y+6,n===3?g[k]:values[k],n===3?green:red);
   }else if(!known.has(k)&&(n===3||stages[c][j].slice(0,n).flat().includes(k))){
    ink+=rect(x-20,y-20,40,40,'#e9f5ff','none')+paint(x,y,g[k],blue);
   }
  }
  if(soldiers||(!orig&&d===0&&!change))base+=label(75+j*199,168,'한 줄의 합 '+total);
  notes.push(g.slice(0,3).join('＋')+'＝'+total);
  if(!n)return;
  if(change){
   lines.slice(0,n===1?3:6).forEach((indices,k)=>{
    const value=sum(indices.map(t=>n===3?g[t]:values[t]));
    ink+=label(k<3?168:at(k-3)[0],k<3?at(3*k)[1]+5:166,value,value===total?green:red);
   });
  }else{
   traces[c][j][n-1].forEach((idx,t)=>{
    const [a,,b]=lines[idx],p=at(a),q=at(b);
    ink+=`<path d="M${p}L${q}" stroke="${t?green:red}" stroke-width="14" stroke-linecap="round" opacity=".17"/>`;
   });
   if(n===3&&orig&&!targets&&!soldiers)ink+=label(x0+46,168,'합 '+total,blue);
  }

 });
 const a=data[0],total=a[4]*3;
 let prompt='다음 마방진을 완성하고 한 줄의 합을 구하세요.',answer=notes.map(x=>x.split('＝')[1]).join(', '),solution='각 줄에서 이미 적힌 두 수의 합을 한 줄의 합에서 뺍니다. ';
 if(c==='M01'){
  prompt=`${shift+mul}부터 ${shift+9*mul}까지의 수${mul===2?' 중 짝수'+(shift%2?'가 아닌 홀수':''):''}를 한 번씩 써서 가로, 세로, 두 대각선의 합이 모두 같은 마방진을 완성하세요.`;
  if(mul===2)prompt=prompt.replace('짝수가 아닌 홀수','홀수');
  solution=`가운데 ${a[4]}를 사이에 둔 두 수의 합이 ${2*a[4]}이 되도록 짝을 지어 놓습니다. `;
  answer='배치 예는 그림과 같습니다.';
 }else if(targets){
  prompt='두 마방진에서 ☆과 △에 들어갈 수를 각각 구하세요.';
  const b=data[1];
  answer='☆ '+a[8]+', △ '+b[0];
  solution=`두 대각선의 가운데를 가리면 ☆＝${a[2]}＋${a[6]}−${a[0]}＝${a[8]}입니다. 오른쪽은 △＝${b[4]}＋${b[5]}−${b[6]}＝${b[0]}입니다.`;
  if(d===2){prompt+=' 두 수의 합도 구하세요.';answer+=' / 합 '+(a[8]+b[0]);solution+=` 두 수를 더하면 ${a[8]+b[0]}입니다.`}
 }else if(change){
  prompt='두 수의 자리를 바꾸어 마방진을 완성하려고 합니다. 바꿀 두 칸을 색칠하세요.'+(d===0?` 한 줄의 합은 ${total}입니다.`:'');
  answer=swap.map(k=>a[k]).join(', ');
  solution=`전체 합 ${total*3}을 3으로 나누면 한 줄의 합은 ${total}입니다. 합이 다른 가로줄과 세로줄이 만나는 두 칸을 바꾸면 대각선도 맞습니다.`;
 }else if(c==='M09')solution=`맨 아래 줄에서 ${a.slice(6).join('＋')}＝${total}입니다. 왼쪽 위는 ${total}−${a[3]}−${a[6]}＝${a[0]}입니다. 두 수를 아는 줄부터 채웁니다. `;
 else if(c==='M05')solution=`오른쪽 위를 가리면 가운데 오른쪽은 ${a[4]}＋${a[6]}−${a[8]}＝${a[5]}입니다. 왼쪽 위를 가리면 가운데 왼쪽은 ${a[4]}＋${a[8]}−${a[6]}＝${a[3]}입니다. `;
 else if(c==='M06')solution=`왼쪽 윗줄 가운데는 ${a[4]}＋${a[6]}−${a[0]}＝${a[1]}입니다. 오른쪽 중심은 ${data[1][0]}＋${data[1][3]}−${data[1][2]}＝${data[1][4]}입니다. 한 줄의 합은 중심의 세 배입니다. `;
 if(!targets&&!change)solution+=notes.join(', ');
 if(d===2&&c!=='M01'&&!targets&&!change){prompt+=' 두 대각선 위의 수를 겹치지 않게 모두 더한 값도 구하세요.';answer+=' / '+data.map(g=>g[4]*5).join(', ');solution+=' 두 줄의 합에서 가운데 수를 한 번 뺍니다.'}
 return {picture:frame(data.length===2?349:change?192:150,change||orig||d===0?176:150,base,ink),prompt,answer,solution};
}

function cases(n,i,d){
 const total=d<0?3:[3,6,9][d]+Math.floor(i/2);
 const b=d<0?2:total-1-(d>0?d:0),g=d<0?1:1+i%2;
 const tables=[],counts=[];
 for(let a=0;a<=Math.min(total-b,total-g);a++){
  let count=0;
  for(let e=0;e<=total-b;e++){
   const t=[a,b,total-b-a,total-g-a,e,g+a-e,g,total-b-e,b+e-g];
   if(t.every(x=>x>=0)){tables.push(t);count++}
  }
  counts.push(count);
 }
 const examples=d<0?tables:[tables[0]];
 const grid=(t,k,solving=true)=>{
  const x=k%2*106+8,y=Math.floor(k/2)*106+6;
  return t.map((v,j)=>{
   const xx=x+j%3*32,yy=y+Math.floor(j/3)*32;
   const given=[1,6].includes(j),show=solving&&(n===3||n&&j===0||n>1&&j===4);
   return rect(xx,yy,32,32,show&&!given&&[0,4].includes(j)?'#fff0bf':'white')+(given||show?label(xx+16,yy+22,v,given?navy:blue):'');
  }).join('');
 };
 const ink=n?(d<0?rect(0,0,218,212,'white','none'):'')+examples.map((t,k)=>grid(t,k)).join(''):'';
 return {picture:frame(d<0?218:112,d<0?212:108,d<0?`<g transform="translate(53 53)">${grid(tables[0],0,false)}</g>`:grid(tables[0],0,false),ink),
 prompt:`각 가로줄과 세로줄의 합이 ${total}이 되도록 빈칸에 0 이상의 정수를 넣는 방법은 모두 몇 가지입니까?`,
 answer:tables.length+'가지',solution:`왼쪽 위에 0부터 ${counts.length-1}까지 차례로 넣고, 가운데 수를 0부터 ${total-b}까지 넣습니다. 나머지 칸을 채워 음수가 되는 경우를 빼면 ${counts.join('＋')}＝${tables.length}가지입니다. 그림은 한 예입니다.`};
}


function network(c,n,i,d){
 const orig=d<0,t=orig?0:i+1+7*d,scale=d===2?2:1;
 const ring=c==='M16',overlap=c==='M14',mul=orig?1:i+2+6*d;
 const transform=v=>ring||overlap?v*mul:v*scale+t;
 const stars=['M02','M03','M04','M08','M10'].includes(c);
 const panels=stars&&!(orig&&['M04','M08'].includes(c))?3:1;

 let pts,paths,sets,prompt,answer,solution,fixed=[],square=false,extra='';
 if(stars){
  const len={M02:7,M03:9,M04:5,M08:7,M10:5}[c],m=(len-1)/2,first={M04:4,M08:2,M10:2}[c]||1;
  const all=many(len,k=>transform(first+k));
  const centers=[all[0],all[m],all[len-1]];
  sets=centers.map(v=>{
   const rest=all.filter(x=>x!==v);
   return [v,...rest.slice(0,m),...rest.slice(m).reverse()];
  });
  pts=[[90,90],...many(2*m,k=>[90+66*Math.sin(k*Math.PI/m),90-66*Math.cos(k*Math.PI/m)])];
  if(c==='M04')pts=[[40,140],[40,90],[90,140],[40,40],[140,140]];
  if(c==='M08')pts=[[90,93],[90,56],[58,112],[122,112],[90,19],[26,131],[154,131]];
  square=['M04','M08','M10'].includes(c);
  if(c==='M10')pts=[[90,90],[90,46],[134,90],[90,134],[46,90]];
  paths=many(m,k=>[k+1,0,k+1+m]);
  if(c==='M04'||c==='M08')paths=many(m,k=>[0,k+1,k+1+m]);
  const sums=sets.map(v=>v[1]+v[1+m]);
  prompt=`${all.join(', ')}을 한 번씩 넣어 각 줄의 세 수의 합이 같게 하세요. ${d===0?'첫 그림의 색칠한 칸에 적힌 수를 참고하여 ':''}세 그림의 공통 칸에는 서로 다른 수를 쓰세요.`;
  if(c==='M04'||c==='M08')prompt=`${all.join(', ')}을 한 번씩 넣어 한 줄의 합을 같게 합니다. 색칠한 칸에 들어갈 수를 모두 구하세요.`;
  answer=centers.join(', ');
  if(d===0&&['M04','M08'].includes(c))prompt+=` 가장 작은 후보는 ${centers[0]}입니다.`;
  if(d===2||c==='M08'&&d===1){prompt+=' 그 수들의 합도 구하세요.';answer+=' / 합 '+sum(centers)}
  solution=`공통 칸에 ${answer.split(' /')[0]}을 차례로 놓고, 남은 수 중 가장 작은 수와 가장 큰 수부터 짝지으면 두 수의 합은 각각 ${sums.join(', ')}입니다. 다른 수를 공통 칸에 놓으면 양 끝부터 짝지을 때 합이 서로 달라집니다.`;
  extra=all;
 }else if(c==='M12'||c==='M13'||c==='M15'){
  const tilted=c==='M13',inside=c==='M15';
  pts=tilted?[[64,20],[85,56],[64,92],[106,92],[148,92],[43,128]]:[[90,19],[54,82],[126,82],[18,145],[90,145],[162,145]];
  paths=tilted?[[0,1,3],[1,2,5],[2,3,4]]:[[0,1,3],[0,2,5],[3,4,5]];
  if(inside){pts.push([90,103]);paths=paths.map(p=>[...p,6,p[0]])}
  const a=(tilted?[5,2,4,6,3,7]:inside?[1,7,6,2,5,3,4]:[1,6,5,2,4,3]).map(transform);
  sets=[a];extra=a.slice().sort((x,y)=>x-y);
  fixed=inside?[3,6]:tilted?[1]:[];
  if(d===0)fixed.push(0);
  if(d===2)fixed=inside?[6]:[];
  const total=sum(paths[0].slice(0,inside?4:3).map(k=>a[k]));
  prompt=`${extra.join(', ')}을 한 번씩 사용하여 ${inside?'작은 삼각형에 놓인 네 수':'한 줄의 세 수'}의 합이 모두 ${total}이 되도록 ○ 안을 채우세요.`;
  const vertices=(tilted?[1,2,3]:[0,3,5]).map(k=>a[k]);
  answer='그림은 한 가지 예입니다.';
  if(d===2){prompt+=' 두 번씩 쓰인 세 수의 합도 구하세요.';answer+=' 합 '+sum(vertices)}
  solution=(inside?`가운데 ${a[6]}을 빼고 생각합니다. `:'')+paths.map(p=>p.slice(0,3).map(k=>a[k]).join('＋')).join('＝')+'입니다. 두 번 쓰인 '+vertices.join(', ')+'을 두 줄이 만나는 곳에 넣습니다.';
 }else if(overlap){
  pts=[34,120,166,212,298].map(x=>[x,86]);paths=[];fixed=[2];
  sets=[[5,1,3,2,4].map(transform)];
  if(d===0)fixed.push(0);
  prompt=`${sets[0].slice().sort((a,b)=>a-b).join(', ')}을 한 번씩 사용하여 세 원 안의 수의 합이 같도록 채우세요.`;
  answer=sets[0].join(', ')+(d===0?'':' (좌우를 바꾸어도 됩니다.)');
  solution=`양 끝 원의 합은 ${mul}＋${5*mul}＝${2*mul}＋${4*mul}＝${6*mul}입니다. 가운데 원에는 ${3*mul}과 합쳐 ${6*mul}이 되는 ${mul}, ${2*mul}을 넣습니다.`;
  if(d===2){prompt+=' 두 원에 겹쳐 들어간 수의 합도 구하세요.';answer+=' 합 '+3*mul}
 }else if(ring){
  pts=[[90,90],[90,24],[156,90],[90,156],[24,90]];
  paths=[[1,0,3],[2,0,4]];sets=[[5,1,3,4,2].map(transform)];
  extra=many(5,j=>(j+1)*mul);
  if(d===0)fixed=[1,3];
  prompt=`${extra.join(', ')}을 한 번씩 사용하여 한 줄의 세 수의 합과 원 위의 네 수의 합이 같게 하세요.`;
  answer='가운데 '+5*mul+' (그림은 한 가지 예입니다.)';
  if(d===2){prompt+=' 한 줄의 합도 구하세요.';answer+=' 합 '+10*mul}
  solution=`마주 보는 두 수의 합은 가운데 수와 같습니다. 전체를 세 묶음으로 나누면 가운데는 ${15*mul}÷3＝${5*mul}입니다. ${mul}＋${4*mul}＝${2*mul}＋${3*mul}입니다.`;
 }
 const w=overlap?340:panels*188,dy=extra?31:0;
 let base='',ink='';
 if(extra)base+=label(w/2,17,extra.join('  '));
 for(let j=0;j<panels;j++){
  const vi=panels===1&&stars?Math.max(0,n-1):j,a=sets[vi];
  const P=pts.map(([x,y])=>[x+4+j*188,y+dy]);
  const draw=(p,color,width)=>line('M'+p.map(k=>P[k]).join('L'),color,width);
  if(ring)base+=dot(94,90+dy,66,'none');
  if(overlap)for(let k=0;k<3;k++){
   const cx=80+90*k;
   if(n===1&&k!==1||n===2&&k===1||n===3)ink+=`<ellipse cx="${cx}" cy="86" rx="75" ry="64" fill="none" stroke="${k===1?green:red}" stroke-width="3"/>`;
   base+=`<ellipse cx="${cx}" cy="86" rx="75" ry="64" fill="none" stroke="${'#7191a3'}" stroke-width="1.8"/>`;
  }
  for(const p of paths)base+=draw(p,'#7494a8',1.6);
  if(n&&(!stars||panels===1||j===n-1)&&paths.length)ink+=draw(paths[(n-1)%paths.length],red,3.5);
  P.forEach(([x,y],k)=>{
   const given=fixed.includes(k)||stars&&d===0&&!j&&!k;
   const cell=(fill,stroke)=>overlap?rect(x-16,y-13,32,26,fill,stroke):square?rect(x-16,y-16,32,32,fill,stroke):dot(x,y,16,fill,stroke);
   const front=cell(stars&&!k?'#fff2bb':'white','#64889c')+(given?label(x,y+6,a[k],navy):'');
   base+=front;
   if(!n)return;
   const show=stars?(panels===1||j<n):n===3||(overlap?n>=2&&[1,3].includes(k):ring?n===2&&!k:n===2&&(c==='M13'?[1,2,3]:[0,3,5]).includes(k));
   ink+=given?front:cell(show?(stars&&!k?'#fff2bb':'#edf6ff'):'white',show?blue:'#64889c')+(show?label(x,y+6,a[k],blue):'');
  });
 }
 return {picture:frame(w,dy+(overlap?168:181),base,ink),prompt,answer,solution};
}
function build(c,n,i,d){
 if(c[0]==='G')return counting(c,n,i,d);
 if(c==='M18')return cases(n,i,d);
 return matrices[c]?grids(c,n,i,d):network(c,n,i,d);
}
export function unitBoard(c,n){return build(c,n,0,-1).picture}
export function unitVariant(c,i,d){
 const {picture:visual,prompt,answer,solution}=build(c,0,i,d);
 return {prompt,answer,solution,visual,solpic:build(c,3,i,d).picture};
}
