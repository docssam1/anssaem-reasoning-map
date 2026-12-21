import {label,rect,dot,line,frame} from './fields_figures.js';

// All loads and captions share the same anchor. Positive slope means right is lower.
const ink='#293b50', metal='#387885', cream='#fff7dc';
const paint=(d,c)=>line(d,'none',0,c);
const spot=(x,y,r,c)=>dot(x,y,r,c,'none',0);
const group=(x,y,s,body,mirror=1)=>`<g transform="translate(${x} ${y}) scale(${s*mirror} ${s})">${body}</g>`;
const both=fn=>[-1,1].map(fn).join('');
const smile=line('M-4 4q4 5 8 0','#743d38',1.6);
function child(name){
  const k=['민서','한결','지우','하윤','서진','유나','서준'].indexOf(name);
  const shirt=['#e75962','#299795','#507fce','#fd9d31','#9063bc','#e66a97','#6ca249'][k];
  const hair=['#694336','#322d39','#9c552f'][k%3],skin='#ffdbb4';
  return line('M3 -10L13 9l10 2',ink,8)+line('M22 -18V-2',metal,4)+line('M17 -19h10',ink,4)+
    paint('M-11 -16Q-15 -2 -7 -2H7L14 16L22 13L15 -11Z','#305073')+
    line('M16 17l10 -4',shirt,7)+line('M15 21l15 -5',ink,2)+
    paint('M-14 -11Q-13 -34 -6 -36H4Q13 -27 12 -11Z',shirt)+
    line('M-12 -17h15',cream,3)+line('M4 -28L12 -19H21',skin,6)+line('M1 -28l7 6',shirt,10)+
    group(0,-49,1,
      (k%2===0?spot(-19,-5,10,hair)+spot(-15,-11,4,shirt):'')+
      spot(-2,-3,20,hair)+spot(2,0,17,skin)+spot(-14,3,4,skin)+
      paint('M-17 3Q-24 -17 -5 -20Q15 -23 20 -6Q10 -6 5 -13L6 -6L-1 -10Q-5 -2 -14 2Z',hair)+
      (k===1||k===6?paint('M-22 -4Q-21 -25 -3 -24Q14 -24 17 -10Z',shirt)+line('M0 -7L26 -11',shirt,4):'')+
      spot(1,0,1.8,ink)+spot(14,-1,1.8,ink)+spot(-4,6,3,'#fa9984')+group(8,1,.9,smile));
}

function plush(name){
  const index=['토끼','하마','기린','사슴','여우','곰','물개','고래','나비','오리'].indexOf(name);
  const c=['#f397a4','#84bdde','#ffc755','#c0825e','#f78544','#ba805a','#87c7c6','#5291cc','#a576cc','#ffc345'][index];
  const paws=both(i=>spot(i*11,30,6,c)+spot(i*10,29,3,cream));
  let ears='',features=smile,back='',body=spot(0,19,15,c)+spot(0,20,10,cream)+paws;
  switch(name){
    case '토끼': ears=both(i=>line(`M${8*i} -12l${4*i} -17`,c,10)+line(`M${8*i} -12l${4*i} -16`,'#ffdfd3',4));break;
    case '기린':case '사슴':
      ears=both(i=>line(`M${7*i} -12v-12`,c,4)+spot(7*i,-24,4,'#965331')+
        paint(`M${i*10} -11q${i*4} -9 ${i*14} -7q${-i*2} 10 ${-i*14} 7`,c));
      features=spot(0,6,9,cream)+spot(0,3,3,ink)+smile+both(i=>spot(4*i,-10,2,cream));break;
    case '하마':case '곰':
      ears=both(i=>spot(i*14,-13,7,c)+spot(i*14,-13,3,cream));
      features=name==='곰'?spot(0,6,8,cream)+spot(0,3,3,ink)+smile:
        rect(-18,1,36,16,'#b9e4ef','none',8)+both(i=>spot(i*9,6,2,ink))+group(0,5,1,smile);break;
    case '여우':
      ears=both(i=>paint(`M${i*6} -13l${i*13} -11v23Z`,c));
      features=paint('M-18 0Q0 2 0 11Q0 2 18 0Q12 18 0 18Q-12 18 -18 0',cream)+spot(0,7,3,ink);break;
    case '고래':
      body=paint('M-15 -6Q-25 33 13 31Q28 30 28 11Q38 8 36 -1Q30 -1 26 5Q22 -2 16 0Q17 9 24 11Q16 19 12 0Z',c)+
        paint('M-14 13Q-4 32 19 23Q2 40 -14 20Z',cream);
      ears=line('M0 -15Q-3 -27 -11 -23M0 -15Q3 -27 11 -23','#79cada',3);break;
    case '나비':
      back=both(i=>spot(i*16,2,14,'#f294b6')+spot(i*18,1,7,'#fff0ad')+spot(i*14,22,12,'#faaf73')+spot(i*15,22,6,cream));
      ears=both(i=>line(`M0 -12l${i*9} -10`,ink,2)+spot(i*9,-22,3,ink));
      body=rect(-7,5,14,30,c,'none',7)+line('M-6 22H6',cream,4);break;
    case '오리': features=rect(-10,2,20,8,'#ea7332','none',5);ears=spot(-4,-16,5,c);break;
    case '물개':features=spot(0,3,3,ink)+smile+both(i=>line(`M${i*6} 5l${i*15} -1M${i*6} 7l${i*14} 4`,ink,1.5));break;
  }
  return back+body+ears+spot(0,0,18,c)+both(i=>spot(7*i,-2,2,ink)+spot(12*i,3,2.8,'#ee8b81'))+features;
}

export function comparePairs(order,links,phase,code){
  const mobile=code==='m51a',kids=code==='m50a';
  const h=mobile?196:164;
  return frame((mobile?'모빌':'시소')+'의 기울기',h*Math.ceil(links.length/2),links.map((i,j)=>{
    const cx=j===links.length-1&&j%2===0?270:135+j%2*270;
    const cy=h*Math.floor(j/2)+(mobile?43:94),dir=(phase+i)%2?1:-1;
    const bar=`M${cx-108} ${cy-dir*21}l216 ${dir*42}`;
    const stand=mobile?line(`M${cx-20} ${cy-32}h40m-20 0v32`,metal,3):
      paint(`M${cx-25} ${cy+36}l18 -37h14l18 37Z`,metal)+rect(cx-30,cy+33,60,7,ink,'none',4);
    return stand+line(bar,'#ad582c',mobile?7:11)+line(bar,'#ffb94b',mobile?4:7)+dot(cx,cy,7,cream,ink,2)+spot(cx,cy,3,metal)+
      both(side=>{
        const x=cx+side*90,y=cy+side*dir*17.5,name=order[i+Number(side===dir)];
        const actor=mobile?line(`M${x} ${y}v55`,metal,2)+spot(x,y,4,ink)+group(x,y+71,1,plush(name)):
          kids?group(x,y,.95,child(name),-side):group(x,y-38,.96,plush(name));
        return actor+label(x,y+(mobile?129:42),name,ink,20);
      });
  }).join(''));
}

function item(name){
  const brass='#e4a127';
  if(name==='금화')return dot(0,-14,13,'#ffd85a','#ac701c',2)+dot(0,-14,9,'none',brass,2)+paint('M0 -22l2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z',brass);
  if(name==='지우개')return rect(-13,-18,26,18,'#fef5e4','#856b63',3,1)+rect(-7,-18,15,18,'#559ec6','none',1)+line('M-5 -15H6','#a1e3ee',2);
  if(name==='수첩'||name==='공책'){
    const c=name==='수첩'?'#fa9777':'#4c9ca1';
    return rect(-12,-29,24,29,'#fffbda',ink,2,1)+rect(-12,-32,24,29,c,'none',2)+line('M-8 -31v27',ink,1)+rect(-5,-26,14,6,cream,'none',1);
  }
  if(name==='다리미')return paint('M-17 -2Q-10 -18 12 -17L17 -2Z','#279597')+line('M-6 -15Q11 -29 12 -13',ink,4)+line('M-17 -2H17',ink,3)+spot(4,-12,2,cream);
  if(name==='선풍기')return line('M0 -20V-2M-10 -2H10',metal,4)+dot(0,-20,13,'#d5f3f4',metal,1)+
    [0,90,180,270].map(a=>`<g transform="rotate(${a} 0 -20)">${paint('M0 -20Q-9 -30 0 -31Q7 -31 0 -20',metal)}</g>`).join('')+spot(0,-20,2.5,cream);
  if(name==='사탕')return paint('M-16 -18L0 -10L16 -18V-2L0 -10L-16 -2Z','#de6a75')+spot(0,-10,10,'#f58b8a')+line('M-7 -6l8 -12M0 -2l7 -10',cream,3);
  if(name==='젤리')return paint('M-13 -3L-9 -18Q0 -24 9 -18L13 -3Q0 3 -13 -3','#8a64ba')+line('M-7 -16l-2 10','#deb4f6',3);
  if(/[㉠-㉤]/.test(name)){
    const c=['#2876ad','#bc6197','#37937c','#e59328','#8376c9']['㉠㉡㉢㉣㉤'.indexOf(name)];
    return spot(0,-13,13,c)+spot(-4,-18,3.5,cream)+line('M3 -4q5 -2 6 -7',ink,1);
  }
  const c=name==='빨간 추'?'#d64b54':name==='파란 추'?'#3171bd':'#697f94';
  return dot(0,-22,5,'none',c,4)+line('M-12 -2L-8 -18H8L12 -2Z',c,3,c)+line('M-7 -6l2 -9','#fff',2)+line('M-12 -1h24',ink,1.5);
}

function tray(text,x,y){
  const items=Array.from(text.matchAll(/(빨간 추|파란 추|금화|지우개|다리미|선풍기|공책|수첩|사탕|젤리|[㉠-㉤])\s*(\d+)[개권]/g),
    ([,name,n])=>Array(Number(n)).fill(name)).flat();
  if(!items.length)items.push('표준 추');
  const gap=Math.min(48,(text.includes(" 추 ")&&items.length<=6?156:208)/items.length);
  return group(x,y,1,paint('M-108 0H108Q103 12 90 12H-90Q-103 12 -108 0',metal)+
    line('M-109 0H109',ink,3)+items.map((name,i)=>
      `<g class="pan-item" aria-label="${name}">${group(gap*(i-(items.length-1)/2),-2,Math.min(1.32,gap/34),item(name))}</g>`).join(''))+
    label(x,y+47,text,ink,text.length>12?16:20);
}
export function scaleRows(title,pairs,hanging){
  return frame(title,pairs.length*144,pairs.map(([left,right],i)=>{
    const y=i*144+80;
    const stand=hanging?
      line(`M250 ${y-72}h40m-20 0v16m-132 0h264`,metal,3)+spot(270,y-56,6,ink)+
      [138,402].map(x=>line(`M${x-105} ${y}l105 -56 105 56`,'#779fa7',2)+spot(x,y-56,4,ink)).join(''):
      line(`M138 ${y}v17h264v-17`,metal,6)+
      paint(`M246 ${y+38}l16 -29h16l16 29Z`,ink)+line(`M244 ${y+38}h52`,ink,5)+dot(270,y+17,7,'#ffbf49',ink,2);
    return stand+tray(left,138,y)+tray(right,402,y);
  }).join(''));
}
