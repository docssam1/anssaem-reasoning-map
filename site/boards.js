// All coordinates are in a 560 × 320 teaching area. The active marks change with the cue.
const ink='#1e3851',teal='#007565',red='#be285d',gold='#ffdf7c',blue='#c7e1ff',mint='#9de5d1',paper='#fffef8',light='#d9e2e4';
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const label=(x,y,t,size=23,c=ink)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" dominant-baseline="central" font-weight="750">${t}</text>`;
const line=(x,y,X,Y,c=ink,w=3)=>`<path d="M${x},${y} L${X},${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const box=(x,y,w,h,c,t='',size=23,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${ink}" stroke-width="1.8"/>`+(t!==''?label(x+w/2,y+h/2,t,size):'');
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="2"/>`;
const cards=(items,y,fill,w=58,h=54)=>range(items.length,i=>box(280+(i-items.length/2)*w+2,y,w-4,h,fill(i),items[i],Math.min(23,Math.floor(w*.72/String(items[i]).length*1.5))));
const polar=(x,y,r,d)=>[x+r*Math.cos(Math.PI*d/180),y+r*Math.sin(Math.PI*d/180)];
const ray=(x,y,r,d,c,w)=>line(x,y,...polar(x,y,r,d),c,w);
const arc=(x,y,r,a,b,c)=>`<path fill="none" d="M${polar(x,y,r,a)} A${r} ${r} 0 0 1 ${polar(x,y,r,b)}" stroke="${c}" stroke-width="5"/>`;
const strip=(x,y,n,w,h,c)=>range(n,i=>box(x+i*w,y,w,h,c(i),'',22,2));
const pile=(x,y,n,c)=>range(n,i=>dot(x+40*i,y,16,c));
// List each pair just once, starting at the leftmost or uppermost line.
const pairs=n=>Array.from({length:n},(_,a)=>Array.from({length:n-a},(_,j)=>[a,a+1+j])).flat();
const sides=pairs(3),levels=pairs(2);
export function rectangleBoard(index=0){
 const side=Math.floor(index/levels.length),level=index%levels.length;
 const [a,b]=sides[side],[c,d]=levels[level];
 const x=i=>151+86*i,y=j=>79+86*j;
 const navy='#1558b3',letters='가나다라',digits='①②③';
 const pairList=(list,selected,keys,X,start,step,color)=>range(list.length,i=>{
  const Y=start+i*step,[l,r]=list[i];
  return (selected===i?box(X-45,Y-17,90,34,color,'',18,9):'')+label(X,Y,keys[l]+'–'+keys[r],21,selected===i?'white':color);
 });
 let v=label(62,30,'양옆',21,navy)+label(498,30,'위아래',21,red);
 v+=pairList(sides,side,letters,62,73,37,navy)+pairList(levels,level,digits,498,102,62,red);
 v+=box(x(a),y(c),x(b)-x(a),y(d)-y(c),gold,'',18,0);
 v+=range(4,i=>line(x(i),y(0),x(i),y(2),'#9babb7',2)+label(x(i),46,letters[i],24,i===a||i===b?navy:'#6a7785'));
 v+=range(3,i=>line(x(0),y(i),x(3),y(i),'#9babb7',2)+label(431,y(i),digits[i],23,i===c||i===d?red:'#6a7785'));
 for(const i of [a,b])v+=line(x(i),y(c),x(i),y(d),navy,6);
 for(const j of [c,d])v+=line(x(a),y(j),x(b),y(j),red,6);
 for(const i of [a,b])for(const j of [c,d])v+=dot(x(i),y(j),5,ink);
 v+=label(280,292,'양옆 6가지 × 위아래 3가지',20);
 return '<svg xmlns="http://www.w3.org/2000/svg" class="rectangle-demo" viewBox="0 0 560 320" data-bounds="'+[a,b,c,d].join(',')+'" aria-label="양옆 '+letters[a]+'–'+letters[b]+', 위아래 '+digits[c]+'–'+digits[d]+'">'+v+'</svg>';
}
// Keep measuring diagrams and number lines face-on. Only solids get camera controls.
export const canTurn=ch=>ch<=16||[17,18,19,22,23,24,25,26,28,30,31,34,35,36].includes(ch);
export function board(ch,s,yaw=-20,strategy){
 let v='';
 switch(ch){
 case 2:
  v=digitBlocks(s,yaw);break;
 case 3:
  v=sequenceBlocks(s,yaw);break;
 case 5:
  v=range(Math.min(3,s+1),j=>label(70,70+j*90,'500원 × '+j,17)+range(j,i=>dot(153+45*i,70+j*90,21,gold)+label(153+45*i,70+j*90,500,15))+range(12-5*j,i=>dot(151+j*46+32*i,70+j*90,15,blue)+label(151+j*46+32*i,70+j*90,100,12)));break;
 case 6:
  if(s===4){
   v=line(194,69,366,181,teal,5)+line(194,181,366,69,red,5)+
    range(2,j=>{const x=152+256*j;return line(x-46,125,x+46,125)+
      label(x,69,1+j,51,j?red:teal)+label(x,181,2+2*j,51,j?teal:red)})+
    label(152,265,'1 × 4 = 4',28,teal)+label(408,265,'2 × 2 = 4',28,red);
  }else if(s===5){
   v=label(280,32,'4/7 > □/5',32)+range(3,j=>{
    const y=79+88*j,n=[20,14,21][j],color=[blue,mint,gold][j];
    return label(105,y,['4/7','2/5','3/5'][j],24)+label(247,y,n+'칸',22,j===2?red:ink)+
      strip(35,y+21,35,14,27,k=>k<n?color:paper);
   })+line(315,94,315,310,red,3);
  }else{
   v=label(191,53,'가',27)+label(409,53,3,27)+label(38,151,2,27)+
    box(68,81,246,140,mint,'2 × 가',30,1)+box(314,81,190,140,gold,'2 × 3',30,1)+
    label(280,274,'2 × 가 + 6',30,teal);
  }
  break;
 case 7:{
  const model=blocks(yaw);
  v=range(2,i=>{
   const x=144+i*272;
   let bag='<path d="M'+(x-63)+' 83 q0 -66 63 -66 t63 66" fill="none" stroke="#b57e4a" stroke-width="10"/>';
   bag+=box(x-117,65,234,160,'#ffe6c8','',22,28)+label(x,41,i?'꺼낸 뒤':'처음',19);
   for(let j=0;j<5;j++){
    const cx=x+(j<3?j-1:j-3.5)*70,cy=j<3?110:180;
    if(i&&j===4)bag+='<rect x="'+(cx-27)+'" y="'+(cy-27)+'" width="54" height="54" rx="8" fill="'+paper+'" stroke="'+red+'" stroke-dasharray="5 5" stroke-width="2"/>';
    else model.block(cx,cy,s>=2?'10':'20',s===1&&j===4?gold:mint,53);
   }
   return bag+label(x,250,i?'190g':'200g',26,teal);
  })+model.render()+label(280,293,['한 묶음에 구슬 20개','꺼낸 한 묶음은 10g','10g씩 다섯 묶음은 50g','빈 주머니는 150g'][s],22,red);
  break;
 }
 case 8:{
  // Project a grid of intersections. Keep the counts facing the reader.
  const a=yaw*Math.PI/180;
  const at=(i,j)=>[280+(i-1.5)*110*Math.cos(a)+(j-1)*94*Math.sin(a),158+(1-j)*98+(i-1.5)*32*Math.sin(a)];
  const paths=[];
  for(let j=0;j<=2;j++)for(let i=0;i<=3;i++){
   const k=j*4+i;
   paths[k]=!i||!j?1:paths[k-1]+paths[k-4];
   for(const [u,w] of [[i-1,j],[i,j-1]]){
    if(u<0||w<0)continue;
    const [x,y]=at(u,w),[X,Y]=at(i,j);
    const active=!s?(j===0||u===3):s===2?k===5:s===3&&k===11;
    const color=active?red:'#7c9aab',width=active?7:4;
    v+=line(x,y+4,X,Y+4,light,width+2)+line(x,y,X,Y,color,width);
    if(active){
     const m=(x+X)/2,n=(y+Y)/2,d=Math.atan2(Y-y,X-x)*180/Math.PI;
     v+=ray(m,n,15,d+145,color,5)+ray(m,n,15,d-145,color,5);
    }
   }
  }
  v+=range(12,k=>{
   const i=k%4,j=Math.floor(k/4),[x,y]=at(i,j);
   const visible=s===3||s===2&&k===5||s>0&&(!i||!j);
   return dot(x,y+4,19,'#a9c4cb')+dot(x,y,19,k===11?gold:k===0||k===5&&s===2?mint:paper)+
    label(x,y,visible?paths[k]:k===11?'?':'',21);
  });
  v+=label(at(0,0)[0]-53,at(0,0)[1],'출발',18)+label(at(3,2)[0]+53,at(3,2)[1],'도착',18);
  break;
 }
 case 9:{
  // Equal-area rectangles on a common base. Only their exposed parts remain
  // coloured after step 2. The tick marks belong to the ten-bag rectangle.
  const a=yaw*Math.PI/180,dx=39*Math.cos(a),dy=7*Math.sin(a);
  const at=(x,h,z=0)=>[280+(x-5)*dx+z*15*Math.sin(a),239-h*84+(x-5)*dy-z*12];
  const poly=(points,fill)=>'<polygon points="'+points.map(p=>at(...p).join(',')).join(' ')+'" stroke="'+ink+'" stroke-width="2" fill="'+fill+'"/>';
  function tile(x,h,w,fill){
   return poly([[x,h+1],[x+w,h+1],[x+w,h+1,1],[x,h+1,1]],'#f9f8ee')+
    poly([[x,h],[x,h+1],[x,h+1,1],[x,h,1]],'#81a9be')+
    poly([[x+w,h],[x+w,h+1],[x+w,h+1,1],[x+w,h,1]],'#81a9be')+
    poly([[x,h],[x+w,h],[x+w,h+1],[x,h+1]],fill);
  }
  v=tile(0,0,5,s===2?light:mint)+tile(5,0,5,blue);
  if(s)v+=tile(0,1,5,gold);
  v+=range(11,i=>line(...at(i,0),...at(i,-.09),ink,2));
  v+=label(...at(5,-.56),'10봉지',22)+label(at(0,0)[0]-40,at(0,.5)[1],'200원',17);
  if(s){
   v+=label(at(0,0)[0]-40,at(0,1.5)[1],'200원',17)+
    label(...at(2.5,1.5),s===3?'5봉지':'○봉지',21)+
    label(...at(7.5,.5),s===3?'5봉지':'10 − ○',21);
   if(s===2)v+=label(...at(2.5,.5),'겹친 곳',20);
   if(s>=2)v+=label(...at(7.5,1.5),'넓이가 같아요',18,teal);
  }else v+=label(280,85,'200원 × 10봉지',26,teal);
  break;
 }
 case 10:{
  const model=blocks(yaw);
  if(s<2){
   const count=s?6:4;
   const x=i=>280+(i-(count-1)/2)*89;
   for(let i=0;i<count;i++){
    model.block(x(i),152,1+2*i,i===0?mint:i===count-1?gold:blue,52);
    v+=label(x(i),216,['첫째','둘째','셋째','넷째','다섯째','여섯째'][i],18);
    if(!i)continue;
    v+='<g class="seq-jump" style="animation-delay:'+i*.16+'s">'+
      '<path d="M'+x(i-1)+' 109q44.5 -52 89 0l-15 -4m15 4l-2 -15" stroke="'+teal+'" fill="none" stroke-width="4"/>'+
      label(x(i)-44.5,56,'+2',23,teal)+'</g>';
   }
   v+=label(280,277,s?'수 6개   ·   화살표 5개':'한 칸 갈 때마다 2씩 더해요',25,teal);
  }else if(s===2){
   for(let i=0;i<20;i++){
    const j=i%10,row=Math.floor(i/10),x=55+j*50,y=78+row*121;
    model.block(x,y,1+2*i,!i?mint:i===19?gold:blue,38);
    if([0,5,9,10,19].includes(i))v+=label(x,y+41,i?(i+1)+'번째':'첫째',16);
   }
   v+=label(280,285,'19번 더하면  1 + 2 × 19 = 39',24,teal);
  }else{
   for(const [i,n,d] of [[0,2,3],[1,8,7],[2,14,11],[3,20,15]]){
    const x=118+i*114;
    model.block(x,89,n,i===3?gold:mint,54);
    model.block(x,190,d,i===3?gold:blue,54);
    v+=line(x-37,139,x+37,139);
    if(i)v+=label(x-57,88,'+6',18,teal)+label(x-57,192,'+4',18,red);
   }
   v+=label(45,89,'분자',21)+label(45,190,'분모',21)+label(280,274,'4/3의 분자와 분모를 5배 하면 20/15',22);
  }
  v+=model.render();break;
 }
 case 11:case 12:case 13:case 14:
  v=lessonBlocks(ch,s,yaw);break;
 case 15:
  v=exteriorAngle(s,yaw);break;
 case 16:
  v=strategyBoard(strategy,s,yaw);break;
 case 17:
  v=box(30,26,500,266,paper)+dot(211,145,102,'#b6eadabb')+dot(349,145,102,'#f9cc7f99')+label(162,109,s===3?'축구만':'축구 12명',19)+label(398,109,s===3?'농구만':'농구 11명',19)+label(162,165,s===3?'6명':'')+label(398,165,s===3?'5명':'')+label(280,145,s>=2?'6명':'?',24,red)+label(446,258,'둘 다 아님 3명',17);
  if(!s)v+=box(368,240,156,36,gold,'둘 다 아님 3명',17);
  if(s===1)v+=box(218,38,124,36,paper,'두 번 센 곳',17)+line(280,77,280,113,red,2);
  if(s===3)v+=box(242,38,76,36,paper,'둘 다',16);break;
 case 18:{
  if(s<2){
   const values=s?[1,4,7,'…',55,58]:[1,4,7,10],dx=s?83:115;
   v=cards(values,130,i=>i===0?mint:i===values.length-1?gold:paper,dx,64);
   values.forEach((value,i)=>{
    const x=280+(i-(values.length-1)/2)*dx;
    if(value==='…')return;
    v+=label(x,222,(value+2)/3+'번째',19);
    if(i&&values[i-1]!=='…'){
     v+='<path d="M'+(x-dx)+' 120 q'+dx/2+' -65 '+dx+' 0 l-14 -5 m14 5 l0 -14" fill="none" stroke="'+teal+'" stroke-width="3"/>';
     v+=label(x-dx/2,65,'+3',22,teal);
    }
   });
   v+=label(280,272,s?'19번 뛰면 수는 20개':'3번 뛰면 수는 4개',23,red);
  }else{
   const pairs=s===2?3:10,dx=s===2?130:51;
   v=label(280,40,s===2?'양 끝부터 짝을 지어요':'20개를 둘씩 묶으면 10쌍',24);
   for(let i=0;i<pairs;i++){
    const x=280+(i-(pairs-1)/2)*dx,w=Math.min(96,dx-4);
    v+=box(x-w/2,74,w,52,mint,1+i*3)+label(x,144,'+',21,teal)+box(x-w/2,162,w,52,blue,58-i*3)
      +line(x-w/2,229,x+w/2,229)+box(x-w/2,244,w,47,gold,59);
   }
  }
  break;
 }
 case 19:{
  if(s<2){
   for(let j=0;j<2;j++){
    const n=2+j,w=330/n,y=73+j*105;
    v+=label(75,y+28,j?'샤프':'연필',23);
    for(let i=0;i<n;i++){
     const x=128+i*w;
     v+=box(x,y,w-6,58,j?blue:gold,s?'':'1자루',21);
     if(s)v+=range(6/n,k=>dot(x+24+55*k,y+29,14,paper));
    }
   }
   v+=label(288,36,s?'동그라미 하나는 100원':'두 줄의 값이 같아요',23)+label(287,273,s?'300원 × 2 = 200원 × 3':'2자루 값 = 3자루 값',22,teal);
  }else if(s===2){
   v=label(280,38,'사과와 배 한 개 값의 비는 5 대 4',23);
   for(let j=0;j<2;j++){
    const y=78+j*88;
    v+=label(68,y+27,j?'배':'사과',22)+range(5-j,i=>box(115+63*i,y,60,54,j?gold:mint,'120',20))
      +label(482,y+27,j?'480원':'600원',20,teal);
   }
   v+=label(280,267,'600 × 4 = 480 × 5',24);
  }else{
   ['사과','배','귤'].forEach((name,i)=>{v+=label(125+155*i,46,name,23)});
   [['3','2',''],['','4','5'],['6','4','5']].forEach((vals,j)=>vals.forEach((value,i)=>{
    if(value)v+=box(61+155*i,74+j*72,128,56,i===1?gold:j===2?mint:paper,value,25);
   }));
   v+=label(275,299,'3 대 2를 6 대 4로 바꿔요',19,teal);
  }
  break;
 }
 case 20:{
  if(!s){
   const pts=[[128,55],[432,55],[432,241],[128,241]];
   pts.forEach((p,i)=>{for(const q of pts.slice(i+1))v+=line(...p,...q,[teal,red,ink][i],4)});
   pts.forEach((p,i)=>{v+=dot(...p,20,[mint,'#ffcbde',blue,gold][i])+label(...p,i+1,20)});
   v+=label(280,285,'처음에 찍은 네 점만 이어요',20);
  }else if(s===1){
   v=range(5,i=>line(280,39,80+i*100,218))+line(80,218,480,218);
   v+='<polygon points="280,39 180,218 380,218" fill="#ffbc3270"/>'+line(180,218,380,218,red,6);
   v+=range(5,i=>dot(80+100*i,218,8,i===1||i===3?gold:paper))+dot(280,39,7,teal);
   v+=label(280,270,'밑변이 두 칸인 삼각형 하나',22);
  }else if(s===2){
   return rectangleBoard();
  }else{
   for(let i=0;i<3;i++){
    const x=30+174*i;
    v+=range(3,j=>strip(x,79+j*50,3,50,50,()=>paper));
    v+=box(x,79,(i+1)*50,(i+1)*50,[gold+'99','#9de5d199','#c7e1ff99'][i],'',18,0);
    v+=label(x+75,42,(i+1)+'칸씩',20)+label(x+75,268,(3-i)+' × '+(3-i)+' = '+(3-i)**2,21);
   }
  }
  break;
 }
 case 21:{
  const rule=(y)=>line(36,y,524,y);
  if(s<=1){
   const dx=68/Math.tan(Math.PI/3),x=280+dx;
   v=rule(92)+rule(228)+ray(280,160,164,-60,ink,3)+ray(280,160,164,120,ink,3)
    +arc(x,92,36,-60,0,red)+arc(x,92,36,120,180,red);
   if(!s){
    v+=label(x+60,59,'60°',23,red)+label(x-60,125,'60°',23,red)+label(280,282,'가위처럼 마주 보는 두 각',21);
   }else{
    v+=arc(280-dx,228,36,-60,0,red)+label(x+77,54,'60°',22,red)+label(x-74,130,'60°',22,red)+label(280-dx+68,194,'60°',22,red)
     +label(124,57,'오른쪽 위 ↗',20,teal)+label(280,282,'빨간색으로 표시한 세 각이 같아요',21);
   }
  }else if(s===2){
   const x=165,y=157,a=x+100/Math.tan(Math.PI/6),b=x+100/Math.tan(40*Math.PI/180);
   v=rule(57)+rule(257)+line(a,57,x,y)+line(x,y,b,257)
    +'<path d="M56 157H500" stroke="#1368b4" stroke-width="3" stroke-dasharray="9 6"/>'
    +arc(a,57,44,150,180,teal)+arc(x,y,54,-30,0,teal)+arc(x,y,54,0,40,red)+arc(b,257,44,180,220,red)
    +label(a-84,79,'30°',20,teal)+label(x+87,135,'30°',20,teal)+label(x+79,185,'40°',20,red)+label(b-72,231,'40°',20,red)
    +dot(x,y,5,gold)+label(402,131,'평행한 보조선',19,'#1368b4');
  }else{
   // Reflect the top edge about the crease. Its intersection with the bottom edge
   // and the two crease endpoints form the isosceles triangle.
   const A=[323,58],B=polar(...A,104,75),P=[A[0]-(B[1]-A[1])/Math.tan(Math.PI/6),B[1]];
   const C=polar(...A,275,150),D=polar(...C,B[1]-A[1],60);
   v='<path d="M50 58H515V'+B[1]+'H50Z" fill="#ebf4ff" stroke="'+ink+'" stroke-width="3"/>'
    +'<polygon points="'+[A,B,D,C].join(' ')+'" fill="#c3e8de" stroke="'+ink+'" stroke-width="3"/>'
    +'<polygon points="'+[P,A,B].join(' ')+'" fill="'+gold+'"/>'
    +'<path d="M'+P+'L'+B+'M'+A+'L'+B+'" fill="none" stroke="'+ink+'" stroke-width="3" stroke-dasharray="7 4"/>'
    +arc(...A,28,0,75,teal)+arc(...A,28,75,150,red)+arc(...B,28,180,255,red)
    +label(430,97,'접는 선',20)+line(390,106,341,117,ink,2)
    +label(384,262,'같은 두 각',22,red);
  }
  break;
 }
 case 22:
  v=range(9,i=>box(145+90*(i%3),25+Math.floor(i/3)*90,90,90,i===1?gold:s===3&&i%3===1?mint:s===1&&i<3?blue:paper,[8,s>=2?1:'?',6,3,5,7,4,9,2][i],30,1));break;
 case 23:{
  const factors=s===3?[[2,3],[2,3]]:[[2,2],[3,3]];
  v=line(280,65,160,145)+line(280,65,400,145)+dot(280,55,37,gold)+label(280,55,36);
  for(const [i,[a,b]] of factors.entries()){
   const x=160+i*240;
   v+=dot(x,143,31,blue)+label(x,143,a*b);
   if(s>i)v+=range(2,j=>{
    const X=x-60+j*120,n=j?b:a;
    return line(x,175,X,247)+dot(X,250,29,n===2?mint:'#ffd4de')+label(X,250,n);
   });
  }
  break}
 case 24:
  v=range(2,i=>label(239+i*88,30,i?'일':'십',18)+range(3,j=>box(202+88*i,60+79*j,74,64,(s===1&&i||s===2&&!i)?gold:paper,[[2,s>=2?5:'□'],[s>=2?5:'□',2],[7,7]][j][i],30)))+label(162,170,'+',33)+line(135,211,397,211);break;
 case 25:{
  // A single scale on both rows. Reveal the number of notebooks only at the end.
  v=box(80,60,400,58,blue)+box(80,200,300,58,mint);
  if(s<2){
   v+=label(203,89,'비싼 공책',21)+label(203,229,'싼 공책',21);
  }else if(s===2){
   v+=box(80,60,80,58,gold,'800원',18)+box(80,200,60,58,gold,'600원',16)+
    line(140,119,140,199,teal,2)+line(160,119,160,162,teal,2)+line(140,160,160,160,teal,5)+label(231,160,'한 권에 200원 차이',15,teal);
  }else{
   v+=strip(80,60,5,80,58,()=>blue)+strip(80,200,5,60,58,()=>mint)+
    range(5,i=>label(120+i*80,89,i+1,20)+label(110+i*60,229,i+1,20))+
    label(279,286,'한 권에 200원씩, 다섯 권이면 1,000원',18,teal);
  }
  v+=line(420,36,420,261,red)+label(420,20,s===3?'가진 돈 3,400원':'가진 돈',18,red);
  if(s)v+=line(380,158,420,158,teal,6)+line(420,158,480,158,red,6)+
    line(380,158,380,200,teal,2)+line(480,118,480,158,red,2)+
    label(368,139,'남은 400원',16,teal)+label(477,179,'부족한 600원',16,red);
  break}
 case 26:
  v=cards([1234,1243,1324,1342,1423,1432],55,()=>blue,85)
   +label(280,138,'1로 시작하는 수 6개',20);
  if(s)v+=cards([s>=2?'2134':'2□□□',s>=2?'2143':'2□□□'],198,i=>i&&s===3?gold:mint,144)+label(208,278,'7번째',19)+label(352,278,'8번째',19);break;
 case 27:{
  const a=245*Math.tan(20*Math.PI/180);
  v=line(280,28,280-a,273)+line(280,28,280+a,273)+line(280-a,273,280+a,273)+arc(280,28,52,70,110,red)+label(280,106,'40°',18,red);
  for(const d of [-1,1])v+=line(269+d*a/2,146,291+d*a/2,154,teal,5)+label(280+d*(a+38),246,s===3?'70°':'?',20);
  if(s)v+=arc(280-a,273,35,-70,0,teal)+arc(280+a,273,35,180,250,teal);
  if(s===2)v+=label(280,209,'합 140°',19,teal);
  if(s===1||s===3)v+=line(280,28,280,79,teal,2)+line(280,125,280,273,teal,2);break}
 case 28:
  v=range(3,i=>label(206+116*i,38,['축구','농구','배구'][i],20)+label(90,99+76*i,['하나','두리','세미'][i],20));
  v+=range(9,i=>{const mark=['×',s===3?'○':'',s>=2?'×':'','×',s?'×':'',s>=2?'○':'','○','×','×'][i];return box(149+116*(i%3),62+76*Math.floor(i/3),115,75,mark==='○'?mint:mark?light:paper,mark,28,2)});break;
 case 29:
  v=dot(280,160,147,paper)+range(12,i=>label(...polar(280,160,124,30*i-90),i||12,19))
   +ray(280,160,80,s>=2?10:0,ink,8)+ray(280,160,108,s?30:-90,red,5)+dot(280,160,8,teal);
  if(s===3)v+=arc(280,160,56,10,30,teal)+label(456,202,'20°',22,teal);break;
 case 30:{
  const repeat=s>=2;
  v=label(280,35,repeat?'같은 수를 묶어요':'다시 1부터 시작해요',22,teal);
  let x=44;
  for(let k=1;k<=4;k++){
   v+=range(k,j=>box(x+j*43,67,40,44,k%2?blue:mint,repeat?k:j+1));
   x+=k*43+14;
   if(k<4)v+=line(x-9,59,x-9,119,ink,2);
  }
  if(!s){
   v+=range(4,i=>label(64+57*i+21.5*i*(i+1),149,(i+1)+'개',18));
   v+=label(280,224,'각 묶음의 끝은 몇 번째일까요?',23);
  }else{
   const n=repeat?12:8,prev=n*(n-1)/2;
   v+=label(280,157,(n-1)+'번째 묶음까지 '+prev+'개',21);
   v+=range(n,i=>box(280+(i-n/2)*40,211,38,44,i===(repeat?5:7)?gold:paper,repeat?(s===2?'?':12):i+1,20)+label(299+(i-n/2)*40,194,prev+i+1,15));
   v+=label(280,281,n+'번째 묶음의 '+(repeat?'여섯 번째':'마지막')+' 수',20,teal);
  }
  break;
 }
 case 31:{
  const row=(name,y,n,extra,answer)=>label(53,y,name,22)+range(n,j=>dot(109+j*47,y,18,mint)+(s===3?label(109+j*47,y,18,17):''))+
    (extra?label(115+n*47,y,extra,21,red):'')+(s===3?label(481,y,answer+'개',22,teal):'');
  v=label(280,39,'갑 + 을 + 병 = 161개',24)+row('갑',98,s?2:0,s?'+ 1':'?',37)+row('을',156,1,'',18);
  if(s===1){
   v+=label(78,224,'갑의 3배',18)+range(3,i=>dot(155+i*127,224,17,mint)+dot(194+i*127,224,17,mint)+label(235+i*127,224,'+ 1',19,red));
  }else v+=row('병',214,s?6:0,s?'− 2':'?',106);
  v+=label(280,279,['을이 가진 구슬은 ○ 한 덩어리','여기서 5개를 빼면 병의 구슬 수예요','○ 아홉 개보다 구슬 한 개가 적어요','○ = (161 + 1) ÷ 9 = 18개'][s],21,teal);
  break;
 }
 case 32:{
  if(!s){
   v=label(280,50,'백의 자리까지 반올림',24,teal)+cards([2,6,5,0],106,i=>i===2?gold:paper,85,84);
   v+=range(4,i=>label(153+i*85,83,['천','백','십','일'][i],19))+label(280,248,'십의 자리 숫자가 5예요',22);
  }else{
   v=label(280,34,'백의 자리까지 나타내면 2,700',22);
   for(let i=1;i<=s;i++){
    const y=i*76+36,left=i===1?225:i===2?130:320;
    v+=label(65,y,['','반올림','올림','버림'][i],20)+line(114,y,528,y,light)+
       range(5,j=>line(130+95*j,y-5,130+95*j,y+5,ink,1.5)+label(130+95*j,y-23,['2,600','2,650','2,700','2,750','2,800'][j],16));
    v+=line(left,y,left+190,y,teal,6)+dot(left,y,8,i===2?paper:teal)+dot(left+190,y,8,i===2?teal:paper);
   }
   v+=label(280,293,'●  포함해요       ○  포함하지 않아요',17,teal);
  }
  break;
 }
 case 33:{
  const pts=Array.from({length:6},(_,i)=>polar(280,160,155,i*60));
  if(s===1||s===2)v=range(4,i=>{
   const tri=[pts[0],pts[i+1],pts[i+2]];
   const mid=[0,1].map(j=>tri.reduce((a,p)=>a+p[j],0)/3);
   return '<polygon points="'+tri.join(' ')+'" fill="'+[mint,gold,blue,'#ffd4de'][i]+'"/>'+
    label(...mid,s===1?i+1:'180°',20);
  });
  v+=range(6,i=>line(...pts[i],...pts[(i+1)%6]))+range(3,i=>line(...pts[0],...pts[i+2],teal))+dot(...pts[0],6,red);
  if(s===3)v+=range(6,i=>arc(...pts[i],30,120+i*60,240+i*60,i===3?red:teal))+label(189,185,'120°',19,red);break}
 case 34:{
  const model=blocks(yaw),counts=[[3,5],[3,3],[2,2],[0,0]][s];
  for(let j=0;j<2;j++)for(let i=0;i<counts[j];i++){
   model.block(116+82*i,94+134*j,i+1,j?gold:mint,58);
  }
  v=model.render();
  if(s===3)v+=label(280,94,'친구가 2개')+label(280,228,'나도 2개');break;
 }
 case 35:{
  const age=[8,7,5,5][s];
  if(s===3)v+=range(2,i=>strip(420-i*160,66+123*i,3,32,55,()=>light)+label(468-i*160,94+123*i,'+3살',17));
  v+=range(2,i=>label(54,94+123*i,i?'동생':'언니',18)+strip(100,66+123*i,age+(i?0:5),32,55,j=>j<age?blue:gold)+label(100+age*32/2,93+123*i,age+'살',18))+label(180+age*32,93,'5살',18);break}
 case 36:
  v=box(52,118,456,172,'#c7eaff','',20,1)+label(109,96,'물높이',18,teal)+range(2,i=>{const h=i?41:s?41:82,n=i?5:s?6:3;return range(n,j=>box(188+i*133,282-(j+1)*h,65,h,(j+1)*h<=164?mint:gold,'',18,1))});
  v+=line(54,118,506,118,teal,3);
  if(s>=2)v+=line(253,36,290,36,red)+line(290,36,290,77,red)+line(290,77,321,77,red)+label(338,54,'6cm',19,red);
  if(s===3)v+=line(386,118,412,118,teal)+line(412,118,412,282,teal)+line(386,282,412,282,teal)+label(461,200,'24cm',21,teal);break;
 }
 if(ch>=17&&ch!==34&&canTurn(ch)){
  // The board has a front and back at different depths. The orthographic
  // projection keeps equal lengths equal and labels readable at any yaw.
  const a=yaw*Math.PI/180,cos=Math.cos(a),sin=Math.sin(a);
  const project=(x,y,z)=>[280+(x-280)*cos+z*sin,160+(y-160)*.963+(.267*(z*cos-(x-280)*sin))];
  // A rigid teaching board, including transparent Venn regions, rotates
  // about its centre. Render the two visible edges behind its front.
  const corner=(i,z)=>project(i&1?556:4,i&2?316:4,z);
  const face=(i,j,color)=>'<polygon fill="'+color+'" points="'+[corner(i,0),corner(j,0),corner(j,-13),corner(i,-13)].join(' ')+'"/>';
  const matrix=[cos,-.267*sin,0,.963,280*(1-cos),160*(1-.963)+280*.267*sin];
  const fit=Math.min(.97,153/(156*.963+276*.267*Math.abs(sin)+4));
  const edges=face(0,1,'#a0b9cc')+(sin>0?face(0,2,'#7597aa'):face(1,3,'#7597aa'));
  v='<g transform="translate(280 160) scale('+fit+') translate(-280 -160)">'+edges+
    '<g transform="matrix('+matrix.join(' ')+')">'+box(4,4,552,312,'#fffef9','',0,3)+v+'</g></g>';
 }
 return `<svg viewBox="0 0 560 320"  aria-hidden="true">${v}</svg>`;
}

// Rotate all eight corners, then draw the visible faces of each digit block.
function blocks(yaw){
 let svg='';
 const a=yaw*Math.PI/180, tilt=.26;
 function block(x,y,d,fill,size=64){
  const project=(u,v,w)=>{
   const h=u*Math.cos(a)+w*Math.sin(a),z=w*Math.cos(a)-u*Math.sin(a);
   return [x+h*size,y+(v*Math.cos(tilt)+z*Math.sin(tilt))*size];
  };
  const at=(i)=>project(i&1 ? .5 : -.5,i&2 ? .5 : -.5,i&4 ? .32 : -.32);
  const face=(indices,color)=>'<polygon points="'+indices.map(i=>at(i).join(',')).join(' ')+'" fill="'+color+'" stroke="#224056" stroke-width="1.6" stroke-linejoin="round"/>';
  svg+=face([0,1,5,4],'#effdff')+face(a>0?[0,4,6,2]:[1,5,7,3],'#78adaf')+face([4,5,7,6],fill);
  const [X,Y]=project(0,0,.32);
  svg+='<g transform="matrix('+[Math.cos(a),-Math.sin(a)*Math.sin(tilt),0,Math.cos(tilt),X,Y].join(' ')+')">'+label(0,0,d,size*(String(d).length>2?.31:String(d).length>1?.47:.59))+'</g>';
 }
 return {block,render:()=>svg};
}

// Keep the same blocks in place when reading the sequence backwards.
function sequenceBlocks(step,yaw){
 const model=blocks(yaw);
 let marks='';
 if(step<2){
  const reverse=step===1, color=reverse?red:teal;
  for(let i=0;i<4;i++){
   const x=85+130*i;
   model.block(x,160,1+2*i,i===(reverse?3:0)?mint:blue,77);
   marks+=label(x,245,i===(reverse?3:0)?'출발':(reverse?3-i:i)+'번',21,color);
   if(i===3)continue;
   const left=reverse?x+122:x+8, direction=reverse?-1:1;
   marks+='<g class="seq-jump" style="animation-delay:'+(reverse?2-i:i)*.34+'s">'+
    '<path d="M'+left+' 111 q'+direction*57+' -69 '+direction*114+' 0 l'+(-direction*14)+' -3 m'+direction*14+' 3 l0 -14" stroke="'+color+'" fill="none" stroke-width="4" stroke-linecap="round"/>'+
    label(x+65,49,reverse?'−2':'+2',26,color)+'</g>';
  }
  marks+=label(280,296,reverse?'한 번에 줄어든 수는 2예요.':'한 번에 늘어난 수는 2예요.',22,color);
 }else{
  const count=step===2?12:29;
  const indices=step===2?Array.from({length:12},(_,i)=>i):[0,1,2,3,4,5,23,24,25,26,27,28];
  indices.forEach((i,j)=>{
   const x=68+85*(j%6), y=j<6?71:211;
   model.block(x,y,1+2*i,i===0?mint:i===count-1?gold:blue,57);
   marks+=label(x,y+56,(i+1)+'번째',19,i===count-1?red:ink);
  });
  marks+=label(280,step===2?160:159,step===2?'2씩 11번 더해요.':'⋯   중간의 수는 건너뛰어 표시했어요.   ⋯',19,teal);
  marks+=label(280,304,step===2?'11번 뛰면 12번째 수는 23':'28번 뛰면 29번째 수는 57',21,red);
 }
 return model.render()+marks;
}

function digitBlocks(step,yaw){
 const model=blocks(yaw), block=model.block;
 let svg='';
 const row=(y,digits,highlight,detail)=>{
   [...digits].forEach((d,i)=>block(54+i*75,y,d,i===highlight?gold:d==='□'?paper:mint,54));
   svg+=label(385,y,detail,21);
 };
 if(step===0){
  svg+=label(280,37,'수는 하나, 숫자는 두 개',25);
  block(221,135,'7',gold,89);block(339,135,'2',mint,89);
  svg+=label(280,229,'72',34,teal)+label(280,282,'십의 자리 7   ·   일의 자리 2',23);
 }else if(step===1){
  svg+=label(280,32,'1부터 99까지 쓴 숫자',25);
  row(99,'8',0,'1~9     9 × 1 = 9개');
  row(193,'72',0,'10~99   90 × 2 = 180개');
  svg+=label(280,281,'9 + 180 = 189개',28,teal);
 }else if(step===2){
  svg+=label(280,31,'33에서는 3을 두 번 써요',24);
  row(102,'3□',0,'30, 31, 32, 33, …, 39');
  row(196,'□3',1,'3, 13, 23, 33, …, 93');
  svg+=label(280,281,'10 + 10 = 20번',28,teal);
 }else{
  row(47,'3□□',0,'300 ~ 376     77번');
  row(129,'□3□',1,'30 ~ 39, …, 330 ~ 339     40번');
  row(211,'□□3',2,'3, 13, …, 373     38번');
  svg+=label(280,287,'77 + 40 + 38 = 155번',27,teal);
 }
 return model.render()+svg;
}

// Date, tile, sharing and place-value models all use the same rotatable solids.
function lessonBlocks(ch,s,yaw){
 const model=blocks(yaw),block=model.block;
 let marks='';
 const say=(x,y,t,c=ink,size=23)=>{marks+=label(x,y,t,size,c)};
 const grid=(x,y,n,gap,color)=>{
  for(let r=0;r<n;r++)for(let i=0;i<n;i++)block(x+(i-(n-1)/2)*gap,y+r*gap,'',color,gap*.79);
 };
 const row=(items,y,gap,size,fill)=>items.forEach((t,i)=>block(280+(i-(items.length-1)/2)*gap,y,t,fill(i),size));
 if(ch===11){
  if(!s){
   for(let i=0;i<7;i++)say(76+68*i,31,'금토일월화수목'[i],i===3?teal:ink,20);
   for(let r=0;r<4;r++)row(Array.from({length:7},(_,i)=>7*r+i+1),75+52*r,68,41,i=>i===3?gold:blue);
   say(280,282,'3월의 월요일   4 → 11 → 18 → 25',teal);
  }else if(s===1){
   say(280,30,'일주일씩 52번, 그리고 하루');
   row([1,2,3,4,5,6,7],98,64,49,i=>i?blue:mint);
   say(280,158,'⋮');
   row([358,359,360,361,362,363,364],208,67,52,i=>i?blue:mint);
   block(79,275,365,gold,49);say(305,275,'첫날과 같은 요일',teal);
  }else if(s===2){
   ['3월 5~31일','4월 1~30일','5월 1~2일'].forEach((t,i)=>say(110+170*i,55,t,ink,21));
   row([27,30,2],145,170,91,i=>[blue,mint,gold][i]);
   for(const x of [195,365])say(x,145,'+');
   say(280,255,'59일 = 8주 + 3일',teal,29);
  }else{
   say(280,41,'3월 4일에서 여덟 주 뒤도 월요일');
   row(['월','화','수','목'],148,121,76,i=>i===3?gold:i?blue:mint);
   ['4월 29일','4월 30일','5월 1일','5월 2일'].forEach((t,i)=>say(98.5+121*i,231,t,ink,21));
   for(let i=0;i<3;i++)say(159+121*i,148,'→',teal);
   say(280,282,'사흘 더 가면 목요일',teal);
  }
 }else if(ch===12){
  if(!s){
   say(280,36,'2단계');
   block(224,90,'',mint,47);block(336,90,'',mint,47);
   block(280,146,'',gold,47);
   block(224,202,'',mint,47);block(336,202,'',mint,47);
   say(280,271,'긴 줄 4장 + 짧은 줄 1장',teal);
  }else if(s<3){
   const n=s===1?3:10,gap=s===1?57:20;
   say(280,25,n+'단계');
   grid(146,s===1?95:51,n,gap,mint);grid(414,s===1?123:61,n-1,gap,gold);
   say(280,145,'+',ink,33);
   say(146,274,n+' × '+n+' = '+n*n,teal);say(414,274,(n-1)+' × '+(n-1)+' = '+(n-1)**2,red);
  }else{
   say(280,36,'29 → 11 다음부터 한 묶음');
   row([2,4,8,16,7,14,5,10,1],138,57,43,i=>i===0?mint:i===7?gold:blue);
   marks+='<path d="M508 180V211H52V180M43 193L52 180L61 193" fill="none" stroke="#007565" stroke-width="4"/>';
   say(280,269,'1 × 2 = 2   다시 처음으로',teal);
  }
 }else if(ch===13){
  if(!s){
   say(280,32,'처음부터   →');
   row([12,6,24,27],149,134,66,i=>i===3?gold:mint);
   for(let i=0;i<3;i++){
    say(146+134*i,88,['÷ 2','× 4','+ 3'][i]);
    say(146+134*i,213,['× 2','÷ 4','− 3'][i],red);
    say(146+134*i,149,'←',red,30);
   }
   say(280,275,'←   거꾸로',red);
  }else{
   const share=[0,4,6,9][s];
   say(280,32,'남은 두 몫에 한 몫을 돌려놓아요');
   for(let i=0;i<3;i++){
    const x=109+171*i;
    marks+=box(x-78,76,156,149,i===2?'#fff3cb':'#e0f6f3');
    for(let j=0;j<share;j++){
     const cols=share===4?2:3;
     block(x+(j%cols-(cols-1)/2)*43,150+(Math.floor(j/cols)-(share/cols-1)/2)*42,'',i===2?gold:mint,33);
    }
    say(x,259,(i===2?'+ ':'')+share+'개',i===2?red:teal);
   }
  }
 }else if(s===0){
  say(280,35,'수 하나에 필요한 숫자');
  block(127,142,9,mint,85);block(334,142,1,blue,85);block(437,142,0,blue,85);
  say(127,237,'1~9',teal);say(385,237,'10~99',teal);
  say(127,275,'9개');say(385,275,'90 × 2 = 180개');
 }else if(s===1){
  say(280,35,'0은 일의 자리에만 있어요');
  for(let i=0;i<9;i++){
   block(60+55*i,114,i+1,blue,41);block(60+55*i,175,0,gold,41);
  }
  say(280,262,'10부터 90까지 0은 모두 9개',teal);
 }else if(s===2){
  say(280,33,'000부터 999까지 세 칸씩 채워 봐요');
  row([0,0,7],119,131,76,i=>i<2?gold:mint);
  say(280,202,'7을 쓸 때 앞의 0 두 개는 빼요',teal);
  say(280,264,'300 − 100 − 10 − 1 = 189',ink,26);
 }else{
  say(280,39,'20부터 30번째 수 찾기');
  row([20,21,22,'…',48,49],143,85,61,i=>i===5?gold:i?blue:mint);
  ['첫째','둘째','셋째','','29번째','30번째'].forEach((t,i)=>say(67.5+85*i,215,t,ink,19));
  say(280,279,'20에서 29칸 더 가요',teal);
 }
 return marks+model.render();
}

// Front face stays true to scale. Swing the prism's depth axis behind it.
function exteriorAngle(step,yaw){
 const rad=d=>d*Math.PI/180, B=[57,247], C=[350,247];
 const h=(C[0]-B[0])/(1/Math.tan(rad(40))+1/Math.tan(rad(80)));
 const A=[C[0]-h/Math.tan(rad(80)),C[1]-h];
 const back=([x,y])=>[x+33*Math.sin(rad(yaw)),y-19*Math.cos(rad(yaw))];
 const poly=(points,c)=>'<polygon points="'+points.join(' ')+'" stroke="'+ink+'" stroke-width="2" fill="'+c+'"/>';
 const wedge=([x,y],a,b,r,c)=>'<path d="M'+x+','+y+' L'+polar(x,y,r,a)+' A'+r+' '+r+' 0 0 1 '+polar(x,y,r,b)+' Z" stroke="'+ink+'" stroke-width="1.6" fill="'+c+'"/>';
 let art=poly([back(A),back(B),back(C)],light);
 for(const [u,v] of [[B,C],[A,B],[C,A]])art+=poly([u,v,back(v),back(u)],'#a3c5d7');
 art+=poly([A,B,C],paper)+line(...C,524,C[1]);
 art+=wedge(C,180,260,52,blue)+wedge(C,260,360,52,gold);
 if(step){
  art+=wedge(B,320,360,55,mint)+wedge(A,80,140,49,mint);
  art+=label(136,219,'40°',21)+label(A[0]-23,A[1]+69,'60°',21)+label(290,197,'80°',21);
 }
 art+=label(415,180,step>=2?'100°':'?',27,red);
 return art+label(280,286,['한 변을 오른쪽으로 늘여요','삼각형 안의 세 각','곧은 각에서 80°를 빼요','40° + 60° = 100°'][step],22,teal);
}

// Each beat uses the same ordering as the spoken explanation and notebook.
function strategyBoard(id='win',s,yaw){
 const m=blocks(yaw),rose='#ffbcb5';
 let v='';
 const heading=t=>label(280,30,t,24,teal);
 const note=t=>label(280,285,t,21);
 function row(values,y,paint,dx=72,size=52){
  values.forEach((n,i)=>m.block(280+(i-(values.length-1)/2)*dx,y,n,paint(i,n),size));
 }
 if(id==='win'){
  if(s===0){
   v=label(114,30,'친구',22)+label(298,30,'나',22,teal);
   for(let i=1;i<=3;i++){
    const y=5+78*i;
    for(let j=0;j<4;j++)m.block(103+66*j,y,27+j,j<i?blue:mint,53);
    v+=label(437,y,i+' + '+(4-i)+' = 4',23);
   }
   v+=note('26 다음부터 네 수씩 불러 봐요');
  }else if(s===1){
   v=heading('31을 부르면 져요');
   row([28,29,30,31],145,i=>[paper,paper,mint,rose][i],112,84);
   v+=label(336,226,'win수',24,teal)+label(448,226,'친구',22,red)+note('내가 30까지 부르면 31만 남아요');
  }else if(s===2){
   v=heading('30개를 네 개씩 묶으면?');
   for(let i=0;i<7;i++){
    const x=102+i*63;
    v+=box(x-28,62,56,183,'#e3f5f1')+label(x,261,(i+1),17,teal);
    for(let j=0;j<4;j++)m.block(x,89+j*43,3+4*i+j,mint,35);
   }
   [1,2].forEach((n,i)=>m.block(36,89+i*43,n,gold,35));
   v+=label(36,170,'먼저',17)+label(280,299,'처음 두 수  +  네 수씩 일곱 묶음',20);
  }else{
   v=heading('내가 여기까지 불러요');
   row([2,6,10,14,18,22,26,30],155,i=>i===0?gold:mint,66,49);
   for(let i=0;i<7;i++)v+=label(82+66*i,i%2?218:95,'+4',20,teal);
   v+=note('다음은 친구 차례예요. 31!');
  }
 }else if(id==='team'){
  if(s===0){
   v=heading('가 → 나 → 다 → 라')+label(167,85,'우리 팀',22,teal)+label(393,85,'상대 팀',22);
   row(['가','나','다','라'],153,i=>i<2?mint:blue,110,76);
   v+=note('한 팀에서 두 사람이 연달아 불러요');
  }else if(s===1){
   v=heading('상대 팀과 우리 팀이 합쳐서 8개');
   for(let i=2;i<=6;i++){
    const y=68+48*(i-2);
    for(let j=0;j<8;j++)m.block(72+43*j,y,'',j<i?blue:mint,34);
    v+=label(463,y,i+' + '+(8-i)+' = 8',20);
   }
  }else if(s===2){
   v=heading('30 = 8 × 3 + 6')+label(157,91,'가',24)+label(403,91,'나',24);
   row([1,2,3,4,5,6],165,i=>i<3?gold:mint,80,62);
   v+=note('우리 팀이 먼저 여섯 수를 불러요');
  }else{
   v=heading('상대 팀 5개 + 우리 팀 3개');
   row([7,8,9,10,11,12,13,14],109,i=>i<5?blue:mint,66,48);
   v+=label(280,178,'우리 팀의 마지막 수',19,teal);
   row([6,14,22,30],238,i=>i===3?gold:mint,99,58);
  }
 }else if(id==='equal'){
  if(s===3){
   v=heading('오른쪽 한 칸을 먼저 가요');
   const pt=(x,y)=>[144+53*x,265-49*y];
   for(let x=0;x<=5;x++)v+=line(...pt(x,0),...pt(x,4),light,2);
   for(let y=0;y<=4;y++)v+=line(...pt(0,y),...pt(5,y),light,2);
   const path=[[0,0],[1,0],[1,2],[3,2],[5,2],[5,4]];
   path.slice(1).forEach(([x,y],j)=>{
    const c=j===0?'#c47900':j%2?'#4270ca':teal;
    v+=line(...pt(...path[j]),...pt(x,y),c,6)+dot(...pt(x,y),7,c);
   });
   m.block(...pt(1,0),'1',gold,31);
   v+=label(90,266,'출발',19)+label(462,67,'도착',19)+label(280,303,'친구가 위로 2칸 → 나는 오른쪽으로 2칸',19);
  }else{
   v=heading(['두 쪽을 세 개씩 맞춰요','한 개씩 가져가요','두 개씩 가져가요'][s]);
   const before=[5,3,2][s],after=[3,2,0][s];
   for(let j=0;j<2;j++){
    const y=103+102*j;
    for(let i=0;i<(s===0&&j?3:before);i++){
     const x=116+82*i;
     if(i<after)m.block(x,y,'',mint,54);
     else v+=box(x-25,y-25,50,50,paper)+line(x-19,y+19,x+19,y-19,red,4);
    }
   }
   v+=note(['위에서 2개를 가져가요','위에서 친구가 1개, 아래에서 내가 1개','아래에서 친구가 2개, 위에서 내가 2개'][s]);
  }
 }else if(id==='half'){
  if(s<2){
   v=heading(s?'세 개가 남았다면?':'한 개가 남았다면?');
   const vals=s?[3,2,1]:[2,1];
   vals.forEach((n,j)=>{
    const y=(s?89:122)+j*79;
    v+=label(116,y,(s?['친구','나','친구']:['나','친구'])[j]+' 차례',20);
    for(let i=0;i<n;i++)m.block(224+62*i,y,'',n===1?gold:mint,47);
    v+=label(455,y,n===1?'못 가져가요':'1개 가져가요',19,n===1?red:teal);
   });
  }else if(s===2){
   v=heading('7개 중 친구가 가져간 뒤');
   for(let j=0;j<3;j++){
    const y=88+j*73;
    for(let i=0;i<6-j;i++)m.block(69+i*56,y,'',i<3?mint:gold,43);
    v+=label(470,y,(6-j)+' − '+(3-j)+' = 3',20);
   }
   v+=note('노란 돌을 내가 가져가면 세 개씩 남아요');
  }else{
   v=heading('친구에게 남길 돌의 수');
   row([1,3,7,15,31],157,i=>i===3?gold:mint,106,65);
   for(let i=0;i<4;i++)v+=label(121+106*i,i%2?223:91,'× 2 + 1',17,teal);
   v+=note('20개에서 5개를 가져가면 15개');
  }
 }else if(id==='cards'){
  v=heading(['차가 1인 두 수','이웃한 두 장씩 묶어요','갑이 13을 고르면 을은 12','마지막 두 장도 이웃해요'][s]);
  const pairs=[10,12,98];
  pairs.forEach((n,i)=>{
   if(s===0&&i>0||s===3&&i!==2)return;
   const x=s===0||s===3?280:[87,253,470][i];
   v+=box(x-75,80,150,144,i===1&&s===2?'#fff1cf':paper);
   m.block(x-34,152,n,mint,54);m.block(x+34,152,n+1,blue,54);
  });
  if(s===1||s===2)v+=label(362,151,'…',22);
  v+=note(['11 − 10 = 1','10과 11부터 98과 99까지 45쌍','12와 13을 함께 빼도 다른 짝은 그대로예요','99 − 98 = 1'][s]);
 }else if(id==='divisors'){
  v=heading(['6과 5의 약수를 지워요','4와 8을 비교해요','4를 쓰면 네 수가 남아요','한 사람씩 번갈아 써요'][s]);
  if(s===0){
   for(let i=1;i<=10;i++){
    const x=96+(i-1)%5*92,y=i<=5?105:210;
    if(6%i===0||5%i===0)v+=box(x-29,y-29,58,58,paper,i)+line(x-28,y+28,x+28,y-28,red,4);
    else m.block(x,y,i,mint,58);
   }
   v+=note('지운 수는 1, 2, 3, 5, 6');
  }else if(s===1){
   [[7,9,10],[7,8,9,10]].forEach((nums,j)=>{
    const y=110+104*j;
    v+=label(101,y,j?'4를 쓰면':'8을 쓰면',21);
    nums.forEach((n,i)=>m.block(217+i*78,y,n,n===8?gold:mint,56));
   });
  }else{
   row([7,8,9,10],148,i=>s===2?mint:i%2?gold:blue,108,74);
   if(s===3)for(let i=0;i<4;i++)v+=label(118+108*i,224,i%2?'갑':'을',22);
   v+=note(s===2?'서로 다른 수의 약수가 되지 않아요':'어떤 순서로 골라도 마지막은 갑이에요');
  }
 }
 return v+m.render();
}
