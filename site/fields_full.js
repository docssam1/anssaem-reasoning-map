import {paperDiagram} from './fields_paper.js';
import {entries} from './fields_full_data.js';
import {frame,label,rect,dot,line,shape} from './fields_figures.js';

export const fullTopics={},fullBoards={};
for(const [code,r] of Object.entries(entries)){
  fullTopics[code]=[r.page,r.number,r.title,r.answer,r.idea,r.hint];
  fullBoards[code]={prompt:r.prompt,steps:r.steps};
}
const blue='#185ab0',pink='#bf2556';
const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function added(code,n,answer){
  let base='',ink='';
  if(code==='m65b'){
    base=label(188,32,'줄넘기 9명')+label(352,32,'훌라후프 8명')+dot(219,132,92,'#83dcea29',blue)+dot(321,132,92,'#ffb48a29',pink);
    if(n>0)ink=label(270,258,'모두 12명',blue);
    if(n>1)ink+=label(366,140,'3명',blue);
    if(n>2)ink+=label(270,140,'5명',pink)+label(174,140,'4명',blue);
    return frame('줄넘기와 훌라후프',272,base,ink);
  }
  if(code==='m81a'){
    const sticks=['M104 64h52','M174 64h52','M244 64h52','M314 64h52','M384 64h52'];
    base=sticks.map(d=>line(d,'#b6692c',7)).join('');
    if(n>0)ink=line('M190 176l54 -94 54 94Z',blue,5);
    if(n>1)ink+=line('M244 82h108l-54 94',pink,5);
    if(n>2)ink+=line('M352 82l54 94H298','#00826c',5);
    if(n>1)ink+=label(270,215,n===2?'3 + 2 = 5':'5 + 2 = 7',blue);
    return frame('성냥개비 5개',230,base,ink);
  }
  const cards={u33a:['1','7','9'],u40b:['0','3','5','6','7'],l21a:['4','4','4','4'],l27a:['6월','30일','19일'],l96b:['합','홀수','26번'],l81a:['동화책','만화책','강아지','고양이'],l106a:['민서','한결']}[code];
  if(code==='l21a')base=loop(16,i=>rect(206+32*(i%4),4+32*Math.floor(i/4),30,30,'#effaff'));
  else base=cards.map((a,i)=>{const x=270+94*(i-(cards.length-1)/2);return rect(x-41,16,82,62,'#f4faff',blue,10)+label(x,55,a)}).join('');
  const words={u33a:['십의 자리부터','9□  ·  1□','97  ·  17'],u40b:['일의 자리부터','76 → 70     35 → 37','70  ·  37'],l21a:['16칸','16 − 짝수 = 짝수','16 − 홀수 = 홀수'],l27a:['30일 중 19일','30 − 19 = 11','11일 → 홀수'],l96b:['26은 짝수','홀수 − 짝수','지호는 홀수 번호'],l81a:['동화책 → 만화책','만화책 → 동화책','강아지 → 고양이  /  고양이 → 강아지'],l106a:['맨 앞 한 사람','민서 → 한결','한결 → 민서']}[code];
  const y=code==='l21a'?164:111;
  return frame('문제에 주어진 조건',y+82,base,loop(n,i=>label(270,y+32*i,words[i],i===2?pink:blue)));
}
const img=(tag,x,y,w,h)=>`<image x="${x}" y="${y}" width="${w}" height="${h}" href="./assets/basic/${tag}.svg"/>`;
export function drawFull(code,n){
  if(entries[code].unit==='m1')return paperDiagram(code,n);
  const {fig,title,answer}=entries[code];
  if(code==='u46b'){
    const rows=['4132','2314','1243','3421'],given=['_13_','23__','1__3','_4_1'];
    const board=join=>loop(16,i=>{
      const r=Math.floor(i/4),c=i%4,x=155+58*c,y=12+58*r;
      if(!join)return rect(x,y,58,58,'white','#7594b2',0)+(given[r][c]==='_'?'':label(x+29,y+39,rows[r][c]));
      return given[r][c]==='_'&&n>=(i===0?1:i===3||i===9?2:3)?label(x+29,y+39,rows[r][c],pink):'';
    });
    return frame('네 줄 수 퍼즐',258,board(false)+line('M155 128H387M271 12V244','#3a5570',3),board(true));
  }
  if(code==='m31b'){
    const points=loop(9,i=>dot(185+i%3*83,28+Math.floor(i/3)*83,4,'#23364a','none'));
    const stroke=(d,c)=>line(d,c,3.4);
    const marks=(n>0?stroke('M351 28 H102',blue):'')+(n>1?stroke('M102 28 L351 277',pink):'')+
      (n>2?stroke('M351 277 V28 L185 194','#00826c'):'');
    return frame('아홉 점을 네 선분으로 한 번에 잇기',297,points,marks);
  }
  if(!fig.length)return added(code,n,answer);
  const scale=Math.min(2,510/Math.max(...fig.map(a=>a[1])),510/fig.reduce((sum,a)=>sum+a[2],0));
  let y=10,base='',ink='';
  for(const [tag,w,h,mark] of fig){
    const width=w*scale,height=h*scale,x=(540-width)/2;
    base+=img(tag,x,y,width,height);
    const point=(a,b,r,c)=>dot(x+a*width,y+b*height,r*width,c,c,0);
    if(n>0&&mark){
      const [a,b,c,d]=mark.map(z=>z/100);
      if(n===1)ink+=line(`M${x+a*width} ${y+d*height+3}h${Math.max(15,(c-a)*width)}`,blue,2.4);
      if(n===2)ink+=rect(x+a*width-3,y+b*height-3,(c-a)*width+6,(d-b)*height+6,'none',blue,6,2);
      if(n===3)ink+=code==='u72b'?shape(x+.926*width,y+.407*height,10,'#ffdc68',.025*width):img(tag+'k',x,y,width,height);
    }
    const ring=(a,b,r=.045)=>dot(x+width*a,y+height*b,width*r,'none',pink,2.6);
    const emphasis={
      m29b:[[.232,.083],[.62,.066]],m41b:[[.5,.87,.055]],
      m47a:[[.91,.36,.076]],m51a:[[.35,.62,.074],[.61,.6,.074]],
      m50a:[[.079,.32,.082]],m76a:[[.632,.81,.04]],
      l72a:[[.631,.86,.037]],l73a:[[.095,.87,.032],[.91,.87,.032]],
      l31a:[[.107,.86,.044],[.89,.86,.044]]
    }[code];
    if(emphasis&&n>1)ink+=emphasis.slice(0,n===2?1:emphasis.length).map(a=>ring(...a)).join('');
    if((tag==='l63a0'||tag==='l63b0')&&n){
      const counts=[2,3,7,3,5];
      for(const i of (code==='l63b'?[1,4]:[0,1,2,3,4]).slice(0,n===1?1:5)){
        const xx=x+width*(.307+i*.133);
        ink+=line(`M${xx-13} ${y+height*.86}v${-height*counts[i]*.11}`,pink,2.5);
      }
    }
    if(code==='l78a'&&n===3){
      const cx=x+228.74*scale,cy=y+480.9*scale,r=70*scale;
      const pt=i=>[cx+r*Math.sin(i*Math.PI/4),cy-r*Math.cos(i*Math.PI/4)].join(' ');
      ink+='<g opacity=".65">'+loop(8,i=>`<path d="M${cx} ${cy}L${pt(i)}A${r} ${r} 0 0 1 ${pt(i+1)}Z" fill="${i%2?'#ffca28':'#22bbef'}"/>`)+'</g>';
    }
    if(code==='u78b'&&n>=2)ink+=point(.466,.734,.007,'#ec4057')+(n===3?point(.455,.819,.007,blue):'');
    if(code==='l88a')ink+=loop(n*2,i=>loop(3,j=>point(.068+.335*Math.floor(i/2)+.097*j,.229+.527*(i%2),.031,['#f15136','#ffd444','#35b4ee'][+['012','021','102','120','201','210'][i][j]])));
    if(code==='m40a'&&n>1)ink+=dot(x+width*.18,y+.09*height,16,'none',pink);
    if(tag==='m63a0'&&n>1)ink+=dot(x+.78*width,y+.48*height,.155*width,'none',blue);
    if(tag==='u81a1')ink+=loop(n,i=>label(x+width+48,y+height*[.13,.52,.89][i],['○','×','○'][i],pink,25));
    y+=height+10;
  }
  const short=answer.length<=30&&!/그림에|표시한|그린 대로/.test(answer);
  if(n&&short){
    const text=n===3?answer:entries[code].cue[n-1];
    ink+=label(270,y+25,text,n===3?pink:blue,Math.min(21,Math.floor(505/text.length)));
  }else if(n&& !fig.some(a=>a[3]) && !short){
    ink+=label(270,y+25,entries[code].cue[Math.min(n-1,1)],blue,18);
  }
  return frame(title,y+(short||!fig.some(a=>a[3])?40:0),base,ink);
}
