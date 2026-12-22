import {svg,line,label} from './intro_draw.js';
const range=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const add=(a,b)=>a+b;
const orange='#d13953',blue='#1156b9',teal='#008972';
const join=a=>a.map(n=>n+'개').join(', ');

const poly=(P,col)=>`<polygon points="${P.join(' ')}" fill="${col}" fill-opacity=".13" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/>`;
const dot=([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#163956"/>`;
const cross=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
const center=P=>[0,1].map(k=>P.map(p=>p[k]).reduce(add,0)/P.length);
const around=P=>P.map((p,i)=>[p,P[(i+1)%P.length]]);
const fits=(P,p)=>around(P).every(([a,b])=>cross(a,b,p)>=-1e-5);
const bounds=(w,h,parts)=>{
 const base=parts.map(p=>p.base).join(''),ink=parts.map(p=>p.ink).join('');
 return svg(w,h,base,'도형의 개수').replace('</svg>',`<g font-family="sans-serif" font-size="15" text-anchor="middle">${ink}</g></svg>`);
};
function projection(W,H,x=0,y=0){
 const scale=Math.min(184/W,137/H);
 return ([a,b])=>[x+108+scale*(a-W/2),y+80+scale*(b-H/2)];
}

// Split every intersection, then walk the bounded faces to count actual pieces.
// Straight sides may pass through many intermediate vertices.
export function polygons(edges,sides){
 const V=[];
 function vertex(p){
  let k=V.findIndex(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6);
  if(k===-1){k=V.length;V.push(p)}
  return k;
 }
 for(const [a,b] of edges){
  vertex(a);vertex(b);
  for(const [c,d] of edges){
   const f=cross(c,d,a),g=cross(c,d,b);
   if(Math.abs(f-g)<1e-8||f*g>1e-8||cross(a,b,c)*cross(a,b,d)>1e-8)continue;
   vertex(a.map((x,k)=>x+(b[k]-x)*f/(f-g)));
  }
 }
 const A=V.map(()=>new Set());
 const at=(a,b,c)=>cross(V[a],V[b],V[c]);
 for(const [p,q] of edges){
  const path=V.map((_,k)=>k).filter(k=>Math.abs(cross(p,q,V[k]))<1e-6&&V[k].every((x,j)=>(x-p[j])*(x-q[j])<=1e-6));
  path.sort((a,b)=>V[a][0]-V[b][0]||V[a][1]-V[b][1]);
  if(Math.abs(p[0]-q[0])<1e-6)path.sort((a,b)=>V[a][1]-V[b][1]);
  for(let i=1;i<path.length;i++){A[path[i-1]].add(path[i]);A[path[i]].add(path[i-1])}
 }
 const sorted=A.map((s,i)=>{
  const angle=k=>Math.atan2(V[k][1]-V[i][1],V[k][0]-V[i][0]);
  return [...s].sort((a,b)=>angle(a)-angle(b));
 });
 const faces=[],used=new Set();
 for(const [i,set] of A.entries())for(const j of set){
  let a=i,b=j;const loop=[];
  while(!used.has(a+','+b)){
   used.add(a+','+b);loop.push(V[a]);
   const li=sorted[b];[a,b]=[b,li[(li.indexOf(a)+li.length-1)%li.length]];
  }
  if(around(loop).map(([u,v])=>cross([0,0],u,v)).reduce(add,0)>1e-6)faces.push(center(loop));
 }
 const links=A.map((adj,i)=>{
  const group=[];
  for(const j of adj){
   let k=j,prev=i;
   while(k!==undefined){
    group.push(k);
    const next=[...A[k]].find(t=>t!==prev&&Math.abs(at(i,k,t))<1e-6);
    prev=k;k=next;
   }
  }
  return group;
 });
 const shapes=[];
 function step(path){
  const i=path[0],a=path.at(-1),b=path.at(-2);
  if(path.length===sides){
   if(!links[a].includes(i)||at(b,a,i)<=1e-6||at(a,i,path[1])<=1e-6)return;
   const pts=path.map(k=>V[k]);
   shapes.push({pts,count:faces.filter(p=>fits(pts,p)).length});return;
  }
  for(const j of links[a])if(j>i&&!path.includes(j)&&(b===undefined||at(b,a,j)>1e-6))step([...path,j]);
 }
 V.forEach((_,i)=>step([i]));
 return shapes;
}
const square=(x,y,w,h=w)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const palette=['#ffcc87','#b7dd97','#88cbed','#ffe590','#ffad96','#bba8de','#a5e4d9'];
const grid=(w,h)=>[...range(w+1,x=>[[x,0],[x,h]]),...range(h+1,y=>[[0,y],[w,y]])];
function triangleMesh(s){
 const pos=(x,y)=>[s/2-y/2+x,y*Math.sqrt(.75)];
 return range(s,j=>[ [pos(0,j+1),pos(j+1,j+1)], [pos(j,j),pos(j,s)], [pos(0,j),pos(s-j,s)] ]).flat();
}
function geometry(c,i,d){
 const orig=d<0,b=orig?0:i%3,k=orig?0:Math.floor(i/3);
 const tiles=pieces=>({edges:pieces.flatMap(around),pieces});
 switch(c){
 case 'G01':{
  const [w,h]=orig?[3,3]:[[[2,2],[3,1],[4,1],[3,2],[5,1],[6,1]],[[4,2],[5,2],[4,3],[6,2],[5,3],[7,2]],[[4,4],[6,3],[5,4],[7,3],[6,4],[5,5]]][d][i];
  return [{w,h,edges:grid(w,h),side:4}];
 }
 case 'G03':{
  const a=orig?1:1+b+(d===2?1:0),u=orig?1:d===0?0:d+k;
  const top=[3,0],L=[0,5],R=[6,5],p=[orig?2:1+k,5];
  const lines=[...around([top,L,R]),[top,p],...range(a-1,j=>[top,[p[0]*(j+1)/a,5]]),
   ...range(u,j=>[p,[3+3*(j+1)/(u+1),5*(j+1)/(u+1)]])];
  const depth=orig?2:1+d;
  return [{w:6,h:5,edges:lines,side:3},{w:6,h:6,side:3,edges:[...range(depth,j=>around(square(j*3/depth,j*3/depth,6-6*j/depth))).flat(),[[0,0],[6,6]],[[0,6],[6,0]]]}];
 }
 case 'G04':{
  const W=orig?5.5:5+b,H=orig?3:3+d,left=orig?2:1+b,right=orig?4:W-1,cut=orig?1:1+k;
  const pieces=[square(0,0,right,cut),square(right,0,W-right,cut),square(0,cut,left,H-cut),...range(H-cut,j=>square(left,cut+j,right-left,1)),square(right,cut,W-right,H-cut)];
  if(d===0){
   if(!b&&cut===1)pieces.splice(3,2,square(left,cut,right-left,H-cut));
   if(b===2||k&&b===1)pieces.splice(0,1,square(0,0,left,cut),square(left,0,right-left,cut));
   if(k&&b===2)pieces.splice(4,1,square(left,cut,1,1),square(left+1,cut,right-left-1,1));
  }
  if(d>=1)pieces.splice(0,1,square(0,0,left,cut),square(left,0,right-left,cut));
  if(d>0&&b===1)pieces.splice(3,1,square(0,cut,left,1),square(0,cut+1,left,H-cut-1));
  if(d>0&&b===2)pieces.splice(1,1,square(left,0,1,cut),square(left+1,0,right-left-1,cut));
  if(d===2)pieces.splice(-1,1,...range(H-cut,y=>square(right,cut+y,W-right,1)));
  return [{w:W,h:H,...tiles(pieces),side:4}];
 }
 case 'G08':{
  const h=orig?3:2+d+k,w=orig?2:2+b,cut=orig?1:1+k;
  const squares=range(h,y=>range(y===h-1?w-1:w,x=>square(x,y,1))).flat();
  const len=orig?3:3+b+d,top=orig?1:cut,bottom=orig?2:len-1;
  return [{w,h,...tiles(squares),pieces:[],side:4},{w:len,h:2,edges:[...around(square(0,0,len,2)),[[0,1],[len,1]],[[top,0],[top,1]],[[bottom,1],[bottom,2]],...(d>0?[[[1,1],[1,2]]]:[]),...(d===2?[[[len-2,0],[len-2,1]]]:[])],side:4}];
 }
 case 'G09':{
  const [a,z]=orig?[3,2]:[[[1,1],[1,2],[2,1],[2,2],[1,3],[3,1]],[[2,3],[3,3],[4,1],[1,4],[4,2],[2,4]],[[4,3],[3,4],[5,2],[2,5],[4,4],[5,3]]][d][i];
  return [{w:6,h:3,side:3,edges:[...around(square(0,0,6,3)),[[0,0],[6,3]],...range(a-1,j=>[[6,3],[6*(j+1)/a,0]]),...range(z-1,j=>[[0,0],[6*(j+1)/z,3]])]}];
 }
 case 'G11':case 'G13':{
  const s=orig?(c==='G11'?2:4):c==='G11'?(d===2?3:2):[2,3,4][d]+b;
  let edges=triangleMesh(s);
  if(!orig&&c==='G11'){
   if(d===0)edges=edges.filter((_,j)=>![[0],[1+3],[2+3],[0,4],[0,5],[4,5]][i].includes(j));
   else if(d===1){
    const mid=[[1,0],[1,Math.sqrt(3)]],half=[[1,Math.sqrt(.75)],[1,Math.sqrt(3)]];
    const extra=[mid,half,[[0,Math.sqrt(3)],[1.5,Math.sqrt(.75)]]][b];
    if(k)edges=edges.filter((_,j)=>j!==0);
    edges.push(extra);
   }else edges=edges.filter((_,j)=>![[0],[3],[4],[5],[7],[8]][i].includes(j));
  }
  return [{w:s,h:s*Math.sqrt(.75),edges,side:c==='G11'?34:3,down:k===1,s}];
 }
 case 'G12':{
  const w=orig?3:3+b,h=orig?3:2+d+k;
  const heart=[d===2||d===1&&!b&&!k||d===0&&!b&&k?1.5:0.5,h-.5];
  const pieces=range(h,y=>range(y===h-1?w:w-1,x=>square(x,y,1))).flat();
  return [{w,h,...tiles(pieces),pieces:[],heart,side:4}];
 }
 case 'G14':{
  const star=range(5,j=>[1+Math.sin(j*Math.PI*.4),1-Math.cos(j*Math.PI*.4)]);
  const diag=star.map((p,j)=>[p,star[(j+2)%5]]);
  const missing=orig||d===2?[]:d===0?[[0,1],[1,2],[0,2],[0,3],[1,3],[2,4]][i]:[[0],[1],[2],[3],[4],[0,4]][i];
  const edges=[...around(star),...diag.filter((_,j)=>!missing.includes(j))];
  if(d===2)edges.push([star[0],center([star[2],star[3]])]);
  return [{w:2,h:2,edges,side:3,star}];
 }
 case 'G19':{
  const w=orig?3:2+d+k;
  const edges=grid(w,1);
  for(let j=0;j<w;j++){
   const y=orig?j%2:+[[ '00','01','10','000','001','011'],['111','110','100','0000','0110','0010'],['1111','1010','0101','00101','10110','11001']][d][i][j];
   edges.push([[j,1-y],[j+1,y]]);
  }
  return [{w,h:1,edges,side:34}];
 }
 }
}


const histogram=items=>{
 const m=new Map();
 for(const v of items)m.set(v.count,(m.get(v.count)||0)+1);
 return [...m].sort((a,b)=>a[0]-b[0]);
};
function sizes(i,d){
 if(d===2)return [[1,2],[1,3],[1,4],[2,4],[3,4],[2,3]][i];
 return d<0?[2,3]:[[1,2],[1,3],[2,3]][i%3];
}
function panel(c,s,n,index,d,i){
 const {edges,w,h,side,heart,pieces=[],down}=s;
 const proj=projection(w,h,index*216),p=([x,y])=>proj([x,down?h-y:y]);
 let base=pieces.map((a,j)=>`<polygon points="${a.map(p).join(' ')}" fill="${palette[j%palette.length]}"/>`).join('');
 base+=edges.map(e=>line('M'+e.map(p).join('L'),navy,1.65)).join('');
 if(heart)base+=label(p(heart)[0],p(heart)[1]+5,'♥',orange);
 const tris=side===4?[]:polygons(edges,3),quads=side===3?[]:polygons(edges,4).filter(q=>!heart||fits(q.pts,heart));
 let shapes=side===4?quads:tris;
 let groups=histogram(shapes),reason='',answer='',ink='',caption='';
 const L=(a,k)=>a[Math.min(a.length-1,k)];
 if(c==='G14'){
  const [a,b]=sizes(i,d);
  const nums=[a,b].map(k=>shapes.filter(m=>m.count===k).length);
  reason=`한 꼭짓점에서 출발하여 선을 따라 삼각형을 닫아 갑니다. ${a}조각은 ${nums[0]}개, ${b}조각은 ${nums[1]}개입니다.`;
  answer=Math.abs(nums[0]-nums[1])+'개';
  const found=shapes.filter(q=>q.count===(n===1?a:b));
  if(d<0){
   const star=s.star,outer=q=>q.pts.filter(t=>star.includes(t)).length;
   const group=n===1?found:found.filter(q=>outer(q)===(n===2?3:2));
   shapes=[group.find(q=>q.pts.includes(star[0]))||group[0]];
   caption=['','2조각 · 5×2','3조각 · 5개','3조각 · 5개 더'][n];
  }else{shapes=[shapes.find(q=>q.count===a),shapes.find(q=>q.count===b)];caption=`${a}조각 ${nums[0]}개 · ${b}조각 ${nums[1]}개`}
 }else if(side===34){
  answer=join([tris.length,quads.length]);
  const group=n===1?tris:quads;
  const hist=histogram(group);
  reason=[['삼각형',tris],['사각형',quads]].map(([name,qs])=>name+'은 '+histogram(qs).map(([k,v])=>k+'조각 '+v+'개').join(', ')+'입니다.').join(' ');
  const size=n===1?hist.at(-1)?.[0]:n===2?hist[0]?.[0]:hist[1]?.[0]||hist[0]?.[0];
  shapes=[group.find(m=>m.count===size)];
  caption=(n===1?'삼각형 ':'사각형 ')+group.length+'개';
 }else{
  const name=side===4?'사각형':'삼각형';
  reason=`${heart?'하트 칸이 빠진 모양은 제외합니다. ':''}${name}을 작은 조각 수로 나누면 ${groups.map(([k,v])=>k+'조각 '+v+'개').join(', ')}로 모두 ${shapes.length}개입니다.`;
  answer=shapes.length+'개';
  const stage=Math.max(0,n-1);
  let which=L(groups,Math.round(stage*(groups.length-1)/2))?.[0];
  if(c==='G12'){
   const height=Math.min(h,Math.round(1+stage*(h-1)/2));
   const eligible=shapes.filter(m=>Math.max(...m.pts.map(x=>x[1]))-Math.min(...m.pts.map(x=>x[1]))===height);
   shapes=[eligible.sort((a,b)=>b.count-a.count)[0]];caption='높이 '+height+'칸 · '+eligible.length+'개';
  }else if(c==='G13'){
   const k=n<2?1:n===2?2:s.s;
   const ofSize=shapes.filter(q=>q.count===k*k);
   const up=ofSize.filter(q=>q.pts.filter(t=>t[1]===Math.min(...q.pts.map(u=>u[1]))).length===1);
   const rev=ofSize.filter(q=>!up.includes(q));
   shapes=[up[0],rev.at(-1)];
   caption=`한 변 ${k}칸 · ${ofSize.length}개`;
   if(d===0&&s.s===4&&!s.down){
    const singles=tris.filter(q=>q.count===1).length;
    answer=singles+'개';
    reason=`한 변이 한 칸인 삼각형은 위로 1＋2＋3＋4개, 아래로 1＋2＋3개입니다. 합하면 ${singles}개입니다.`;
    shapes=[tris.find(q=>q.count===1)];caption='한 변 1칸 · '+answer;
   }else if(d===1&&s.s===4&&!s.down){
    answer=tris.filter(q=>q.count>1).length+'개';
    reason+=' 한 칸짜리 16개를 빼면 '+answer+'입니다.';
   }else if(d===2){
    const upwards=tris.filter(q=>q.pts.filter(t=>t[1]===Math.min(...q.pts.map(u=>u[1]))).length===1).length;
    answer=join(down?[tris.length-upwards,upwards]:[upwards,tris.length-upwards]);
    reason+=' 위쪽, 아래쪽을 향한 순서로 '+answer+'입니다.';
   }
  }else{
   if(c==='G01'&&d<0)which=[2,4,6][stage];
   if(c==='G03'&&index===1&&n===2)which=2;
   const found=shapes.filter(q=>q.count===which);
   shapes=[found[0]];caption=which+'조각 · '+found.length+'개';
   if(c==='G01'&&d>=0)answer=groups.map(([k,v])=>k+'칸 '+v+'개').join(', ')+' / 총 '+quads.length+'개';
  }
 }
 if(d<0&&(c==='G03'&&((index===0)!==(n===1))||c==='G08'&&((index===0)!==(n<3))))return {base,ink,answer,reason};
 if(n){
  ink=shapes.filter(Boolean).map((q,j)=>poly(q.pts.map(p),j?teal:orange)).join('');
  if(c==='G19'){
   const centers=tris.filter(q=>q.count===1).map(q=>center(q.pts)).sort((a,b)=>a[0]-b[0]);
   ink+=centers.map((a,j)=>label(p(a)[0],p(a)[1]+4,j+1,blue)).join('');
  }
  ink+=label(index*216+108,171,caption,blue);
 }else if(['G03','G08'].includes(c))base+=label(108+index*216,171,index?'⑵':'⑴');
 return {base,ink,answer,reason};
}
const navy='#234661';
function dots(c,n,i,d){
 const orig=d<0,b=orig?0:i%3,k=orig?0:Math.floor(i/3);
 const boundary=c==='G18',quad=c==='G05';
 const [w,h,t]=orig?(boundary?[6,4,6]:[3,2,quad?3:2]):boundary?[4+b+d,3+d+k,4+b+d]:
 (quad?[[[2,2],[3,2],[2,3],[4,2],[2,4],[3,3]],[[3,4],[4,3],[5,2],[2,5],[4,4],[5,3]],[[4,5],[5,4],[5,5],[6,3],[3,6],[4,6]]]:
 [[[2,1],[3,1],[4,1],[2,2],[1,3],[2,3]],[[4,2],[2,4],[3,3],[5,2],[2,5],[4,3]],[[3,5],[5,3],[4,4],[4,5],[5,4],[5,5]]])[d].map(([a,b])=>[a,2,b])[i];

 const shifted=quad&&d===0&&i===5;
 const pts=(y,num)=>range(num,x=>[x+(Math.max(t,w)-num)/2+(shifted&&y===0?.5:0),y]);
 const grid=range(h,y=>pts(y,y===0?t:w)).flat();
 const project=projection(Math.max(w,t)-1+(shifted?.5:0),h-1);
 let base=grid.map(project).map(dot).join(''),ink='',answer,solution,prompt;
 const paint=(q,color=orange)=>poly(q.map(project),color);
 if(boundary){
  const half=orig?6:[3,5,7][d]+(b===2?1:0);
  let total=0;
  const variants=[];
  for(let a=w-1;a>=1;a--){
   const z=half-a;if(z<=0||z>=h)continue;
   const m=(w-a)*(h-z);total+=m;variants.push([a,z,m]);
  }
  const [x,y,num]=variants[Math.min(variants.length-1,Math.max(n-1,0))];
  if(n)ink=paint(square(0,0,x,y))+label(108,173,`${x}칸 × ${y}칸 · ${num}개`,blue);
  if(orig){
   base=`<g transform="translate(0 47)">${base}</g>`;
   ink=`<g transform="translate(0 47)">${ink}</g>`;
   for(const [j,z] of [1,2].entries()){
    const x=12+j*105,y=6;
    base+=line(`M${x} ${y}h${z*15}v${z*15}h-${z*15}Z`,orange);
    base+=range(z+1,a=>range(z+1,b=>dot([x+15*a,y+15*b])).join('')).join('')+label(x+59,26,4*z+'개');
   }
  }
  answer=total+'개';prompt=`점판에서 네 변이 모두 합쳐 점 ${2*half}개를 지나는 직사각형을 몇 개 그릴 수 있습니까? 가로와 세로를 따라 그리고, 위치가 다르면 따로 셉니다.`;
  solution=`가로와 세로의 칸 수를 더하면 ${half}입니다. ${variants.map(([a,z,m])=>a+'칸과 '+z+'칸은 '+(w-a)+'×'+(h-z)+'＝'+m+'개').join(', ')}로 모두 ${total}개입니다.`;
 }else{
  const pairs=x=>x*(x-1)/2;
  const top=pts(0,t),bottom=pts(1,w);
  if(quad){
   prompt='두 줄의 점 중 네 점을 이어 그릴 수 있는 사각형은 모두 몇 개입니까? 위치가 다르면 따로 셉니다.';
   if(d===0)prompt+=' 윗줄과 아랫줄에서 두 점씩 고르세요.';
   answer=pairs(t)*pairs(w)+'개';
   solution=`위에서 두 점을 고르는 방법은 ${pairs(t)}가지, 아래는 ${pairs(w)}가지입니다. 따라서 ${pairs(t)}×${pairs(w)}＝${answer}입니다.`;
   const sample=[[top[0],top[1],bottom[1],bottom[0]],[top[0],top[1],bottom.at(-1),bottom[0]],[top[0],top.at(-1),bottom.at(-1),bottom[0]]];
   if(n)ink=paint(sample[n-1]);
   if(n===1&&Math.min(t,w)>=3)ink+=paint([top[1],top[2],bottom[2],bottom[1]],teal);
   if(n===2&&Math.min(t,w)>=3)ink+=paint([top[1],top[2],bottom[1],bottom[0]],teal);
  }else{
   prompt='점판의 세 점을 이어 그릴 수 있는 삼각형은 모두 몇 개입니까? 위치가 다르면 따로 셉니다.';
   answer=pairs(t)*w+pairs(w)*t+'개';
   solution=`윗줄에서 두 점을 고르면 ${pairs(t)}×${w}개, 아랫줄에서 두 점을 고르면 ${pairs(w)}×${t}개입니다. 더하면 ${answer}입니다.`;
   if(n)ink=paint(n===1&&t>1||w===1?[top[0],top[1],bottom[0]]:[top[0],bottom[0],n===2?bottom[1]:bottom.at(-1)]);
  }
 }
 return {picture:bounds(216,orig&&boundary?229:185,[{base,ink}]),answer,solution,prompt};
}
export function counting(c,n,i,d){
 if(['G05','G10','G18'].includes(c))return dots(c,n,i,d);
 const specs=geometry(c,i,d),panels=specs.map((s,j)=>panel(c,s,n,j,d,i));
 const star=sizes(i,d);
 const prompt=({
  G01:'칸 수에 따라 사각형이 각각 몇 개인지 구하고, 모두 몇 개인지 쓰세요.',
  G11:'그림의 선을 따라 그릴 수 있는 삼각형과 사각형의 개수를 각각 구하세요.',
  G13:d===0&&i===2?'한 변이 한 칸인 삼각형은 모두 몇 개입니까?':d===1&&i===1?'한 변이 두 칸 이상인 삼각형은 모두 몇 개입니까?':d===2?'위를 향하는 삼각형과 아래를 향하는 삼각형은 각각 몇 개입니까?':'크고 작은 삼각형은 모두 몇 개입니까?',
  G14:`그림에서 ${star[0]}조각으로 된 삼각형과 ${star[1]}조각으로 된 삼각형의 개수의 차를 구하세요.`,
  G19:'선을 따라 만들 수 있는 삼각형과 사각형은 각각 몇 개입니까?'
 })[c]||`다음 모양에서 ${c==='G12'?'♥를 포함하는 ':''}크고 작은 ${specs[0].side===3?'삼각형':'사각형'}의 개수를 구하세요.`;
 const cue=d!==0?'':({G12:' 하트 칸에서 위로 늘려 가며 높이별로 세세요.',G13:i===2?' 위와 아래를 향한 삼각형을 모두 세세요.':' 한 변이 한 칸인 것부터 세세요.',G03:' 작은 조각부터 세어 보세요.',G14:' 작은 조각부터 하나씩 붙여 보세요.'})[c]||'';
 return {picture:bounds(216*panels.length,185,panels),prompt:prompt+cue+(d===1&&c==='G13'?' 한 변의 길이에 따라 나누어 세세요.':''),answer:panels.map(r=>r.answer).join(' / '),solution:panels.map((r,j)=>(panels.length>1?(j?'⑵ ':'⑴ '):'')+r.reason).join(' ')};
}
