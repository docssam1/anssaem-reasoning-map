// All teacher marks use the coordinates of the student diagram.
const blue='#2059b8',red='#d23154',dark='#173351',teal='#008476',gold='#ffbd31';
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export const label=(x,y,t,c=dark,s=22)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle">${t}</text>`;
export const rect=(x,y,w,h,f='white',s='#7796b5',r=4,b=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
export const dot=(x,y,r,f='none',s=red,b=2.7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
export const line=(d,s=blue,b=3,f='none',dash='')=>`<path d="${d}" stroke="${s}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round" fill="${f}" stroke-dasharray="${dash}"/>`;
export const frame=(name,h,base,ink='',w=540)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">${base}<g>${ink}</g></svg>`;
export const segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
const sticks=['M0 0h28','M32 4v28','M32 40v28','M28 72H0','M-4 68V40','M-4 32V4','M0 36h28'];
export function match(x,y,n,ghost=false){
  return `<g transform="translate(${x} ${y})">${sticks.map((d,i)=>ghost||segments[n].includes('abcdefg'[i])?line(d,ghost?'#dddfdf':'#be6332',5):'').join('')}</g>`;
}
export function shape(x,y,n,c,r=16){
  if(n===0)return dot(x,y,r,c,dark,1);
  const star=n===10;
  return line(times(n,i=>{
    const a=2*Math.PI*i/n-Math.PI/2, t=star&&i%2?r*.49:r;
    return (i?'L':'M')+(x+Math.cos(a)*t)+' '+(y+Math.sin(a)*t);
  })+'Z',dark,1,c);
}
export const paths=[[[0,0],[1,0],[1,1],[2,1],[2,2],[1,2],[1,3],[3,3]],[[0,0],[1,0],[1,3],[3,3]],[[0,0],[1,0],[1,1],[0,1],[0,2],[1,2],[1,3],[2,3],[2,2],[3,2],[3,3]]];
export function trail(x,path,color){
  return times(4,i=>line(`M${x+i*40} 20v120M${x} ${20+i*40}h120`,'#adbed0',1.3))+
    line(path.map(([a,b],i)=>(i?'L':'M')+(x+a*40)+' '+(20+b*40)).join(''),color,5);
}
export function maze(nums,route=[],stage=0){
  const xy=i=>[183+87*(i%3),42+82*Math.floor(i/3)];
  let paper=times(3,i=>line(`M183 ${42+i*82}h174M${183+i*87} 42v164`,'#bacceb',13));
  const ink=stage===3?line(route.map((i,j)=>(j?'L':'M')+xy(i).join(' ')).join(''),blue,8)+
    route.map(i=>dot(...xy(i),19,'#fff7bc',blue)+label(xy(i)[0],xy(i)[1]+7,nums[i])).join(''):
    stage?[0,8].map(i=>dot(...xy(i),25)).join('')+(stage===2?label(90,130,'15－7＝8',blue):''):'';
  paper+=times(9,i=>dot(...xy(i),22,'#eef3ff','#819fcc',1.5)+label(xy(i)[0],xy(i)[1]+7,nums[i]));
  return frame('왼쪽 위에서 오른쪽 아래로 가는 수 미로',250,paper+label(115,49,'출발 →',teal,18)+label(425,212,'→ 도착',teal,18),ink);
}
export function tower(x,y,h){
  return times(h,i=>{
    const t=y-i*23;
    return line(`M${x} ${t}h24v-23h-24Z`,dark,1,'#ffbe65')+
      line(`M${x+24} ${t}l10 -7v-23l-10 7Z`,dark,1,'#ef8653')+
      line(`M${x} ${t-23}l10 -7h24l-10 7Z`,dark,1,'#ffe5a5');
  });
}
export function bag(x,y,count,total=5){
  return line(`M${x-22} ${y}h44l-8 16q75 100 -14 99q-89 1 -14 -99Z`,'#6785ac',2,'#eaf5ff')+
    line(`M${x-16} ${y+16}h32`,teal,4)+times(total,i=>dot(x+(i%3-1)*24,y+91-23*Math.floor(i/3),10,i<count?'#ffdc35':'#ed6073','#795442',1));
}
const foods=['떡볶이','피자','햄버거','치킨'];
export function illustrate(code,n){
  let p='',k='';
  const add=(stage,s)=>{if(n>=stage)k+=s};
  const page=(alt,h)=>frame(alt,h,p,k);
  switch(code){
    case 'u1':
      ['I','II','III','IV','V','VI','VII','VIII','IX','X','L'].forEach((a,i)=>{
        const x=30+48*i;
        p+=rect(x-24,6,48,68,'#f0f8ff','#8bb1c6',0)+label(x,34,a,dark,18)+label(x,64,i===10?50:i+1);
        if([3,9,10].includes(i))add(i===10?3:1,rect(x-22,8,44,64,'none',red,6,2.5));
      });
      p+=label(114,135,'XXIV →')+rect(168,101,70,48)+label(345,135,'LIII →')+rect(397,101,70,48);
      add(1,line('M74 144h31M110 144h21',blue));add(2,label(203,134,24,blue));add(3,label(432,134,53,blue));
      return page('로마 수 표와 XXIV, LIII',163);
    case 'u2':case 'u2c':{
      const first=code==='u2'?1:6, last=first===1?15:16;
      for(let a=first;a<=last;a++){
        const x=30+(a<10?a-first:a-10)*58,y=a<10?33:98;
        const card=rect(x-23,y-23,46,46,'#fff8e4','#d6b577',6)+label(x,y+8,a);
        if(first===1)p+=card;else add(a<10?1:2,card);
        add(a<10?1:2,line(`M${x-(a<10?6:14)} ${y+14}h12`,red,2)+(a<10?'':line(`M${x+2} ${y+14}h12`,red,2)));
      }
      add(2,label(448,106,`${last-9} × 2 = ${(last-9)*2}`,blue));
      add(3,label(270,160,first===1?'수 15개　·　숫자 9＋12＝21개':'4＋14＝18초',red));
      return page(first===1?'1부터 15까지의 수 카드':'수의 자릿수별 풀이 공간',175);
    }
    case 'u2b':case 'u8':{
      const d=code==='u8'?5:3,len=d===5?6:4;
      add(1,times(len,i=>(i?label(35+i*49,37,i):'')+label(45+i*49+(i?10:0),37,d)+dot(45+i*49+(i?10:0),30,11)));
      add(2,times(d===5?6:10,i=>label(35+i*49,96,d)+label(55+i*49,96,i)+dot(35+i*49,89,11,'none',teal)));
      add(3,line(`M${55+(len-1)*49} 44L${45+d*49} 73`,blue,2,'none','4 4')+label(423,39,d===5?'55는 한 번':'33은 두 번',blue));
      return page('자리별로 수를 적어 보는 공간',119);
    }
    case 'u3':
      p=times(4,i=>rect(97+i*95,8,62,66,'#fef5dc')+label(128+i*95,53,[2,5,6,8][i],dark,30));
      add(1,dot(413,42,26));add(2,label(228,118,'86   >   85   >   82   >',blue,26));add(3,label(390,118,'68',red,26));
      return page('수 카드 2, 5, 6, 8',135);
    case 'u4':
      ['1.2.....3','..1...2.3','2.3.....1'].forEach((grid,b)=>{
        [...grid].forEach((v,i)=>{
          const x=16+b*178+i%3*50,y=15+Math.floor(i/3)*50;
          p+=rect(x,y,50,50,'white','#92aec5',0)+(v==='.'?'':label(x+25,y+33,v));
          if(v==='.')add(i===(b===1?7:1)||i===5?2:3,label(x+25,y+33,['132321213','321132213','213132321'][b][i],blue));
        });
        add(1,rect(19+b*178,b===1?118:18,144,44,'none',red,7,2.5));
      });
      return page('가로와 세로 세 칸씩인 수 퍼즐 세 판',182);
    case 'u5':
      p=times(10,i=>tower(10+i*48,104,[1,2,3,2][i%4]))+rect(484,15,49,96,'none');
      add(1,line('M8 116v6h183v-6M200 116v6h183v-6',blue));add(2,line('M392 116v6h139v-6',red));add(3,tower(491,104,3));
      return page('높이가 바뀌는 쌓기나무',136);
    case 'u6':
      p=times(9,i=>times(i%3+1,j=>shape(36+52*i,94-34*j,10,i%2?teal:gold)))+rect(482,10,46,102)+label(82,178,'( 노란색 별,',dark,20)+label(181,178,'초록색 별',dark,20)+label(267,178,') 모양이 (',dark,20)+label(317,178,'1',dark,20)+label(415,178,',  2,  3 )개 있습니다.',dark,20);
      add(1,times(9,i=>dot(36+52*i,122,4,i%2?teal:gold,'none')));add(2,times(3,i=>line(`M${15+i*156} 132v5h145v-5`)));add(3,shape(505,94,10,teal)+rect(137,154,88,33,'none',red,15,2.5)+dot(317,171,12));
      return page('별의 색과 개수',196);
    case 'u7':
      p=label(50,36,'보기',teal,18)+times(4,i=>label(142+i*109,36,['26 → 4','75 → 2','17 → 6','91 → 8'][i])+label(87+i*122,119,['㉠ 43 → 7','㉡ 86 → 8','㉢ 92 → 3','㉣ 15 → 4'][i],dark,20));
      add(1,label(142,70,'6－2＝4',blue,18)+label(251,70,'7－5＝2',blue,18));
      add(2,times(3,i=>label(87+i*122,153,['4－3＝1','8－6＝2','9－2＝7'][i],blue,18)));add(3,dot(419,112,15)+label(453,153,'5－1＝4',red,18));
      return page('두 수의 관계와 보기 네 개',168);
    case 'm1':
      p=rect(25,16,130,130,'#d7f5dc',dark,0)+line('M25 146L155 16',dark,2,'none','5 5')+label(178,90,'→')+line('M205 146L335 16V146Z',dark,2,'#d7f5dc')+line('M270 81L335 146',dark,2,'none','5 5')+label(359,90,'→')+rect(385,16,130,130,'#d7f5dc',dark,0);
      add(1,line('M25 146L155 16M385 146L515 16'));add(2,line('M270 81L335 146M450 81L515 146',red));add(3,line('M385 16L450 81',red));
      return page('점선을 따라 두 번 접고 펼치기',165);
    case 'm3':
      paths.forEach((path,i)=>{
        const x=30+180*i;
        p+=trail(x,path,[red,teal,blue][i])+rect(x+37,182,46,38);
        add(1,label(x+60,168,[8,6,10][i]+'칸',blue));
        add(2,times(path.length,j=>dot(x+path[j][0]*40,20+path[j][1]*40,4,'white',dark,1.6)));
        add(3,label(x+60,210,[2,3,1][i],red));
      });
      return page('세 모눈판의 빨강, 초록, 파랑 길',230);
    case 'm4':
      for(const [i,a,b] of [[0,0,1],[1,2,0]]){
        const x=30+i*270;
        p+=line(`M${x} 118l210 -44M${x+105} 96l-23 45h46Z`,dark,4,'#dae2ed');
        for(const [j,h] of [a,b].entries()){
          const u=x+25+j*148,v=82-j*31;
          p+=dot(u,v,30,['#ffc77d','#a7d7ff','#a4eaba'][h],dark,1.5)+label(u,v+7,'㉠㉡㉢'[h]);
          if(j===1)add(1,dot(u,v,35));
        }
        add(2,label(x+105,174,i?'㉢ > ㉠':'㉠ > ㉡',blue));
      }
      add(3,label(270,209,'㉡ < ㉠ < ㉢',teal));
      return page('두 시소 위의 구슬',223);
    case 'm5':{
      const orange='#ff9c44',pink='#f399bc';
      p=times(6,i=>i===2?rect(178,16,32,32,orange,dark,0):shape(42+i*76,32,[6,3,4,0,4,6][i],[orange,pink,orange,teal,orange,'#ac8af4'][i],20));
      p+=dot(211,188,100,'none','#a1aab8',2)+dot(329,188,100,'none','#a1aab8',2)+line('M270 107.26A100 100 0 0 1 270 268.74A100 100 0 0 1 270 107.26Z','#7292b1',1,'#d3edff');
      for(let i=0;i<4;i++)p+=shape(158+i%2*47,156+Math.floor(i/2)*57,[5,3,0,4][i],orange)+shape(339+i%2*47,156+Math.floor(i/2)*57,6,[pink,'#9ae2ce',teal,blue][i]);
      add(1,label(175,80,'주황색',blue,18)+label(365,80,'육각형',blue,18));add(2,dot(270,188,35));add(3,shape(270,188,6,orange,22)+dot(42,32,28));
      return page('주황색과 육각형을 분류한 벤다이어그램',300);
    }
    case 'm6':case 'm8':{
      const cookie=code==='m6';
      p=times(cookie?10:5,i=>{
        const x=cookie?38+51*i:100+85*i;
        return dot(x,45,19,cookie?'#f9bd6b':'#ff9462','#99552c',1.6)+(cookie?times(3,j=>dot(x-8+j*8,40+j%2*12,3,'#925023','none')):'');
      });
      if(cookie)p+=label(166,146,'먼저 시작합니다.')+label(370,146,'나중에 시작합니다.');
      add(1,cookie?times(5,i=>rect(13+i*102,17,100,56,'none',blue,17,2.5)):rect(233,15,240,60,'none',blue,18,2.5));
      add(2,cookie?times(5,i=>label(63+102*i,102,(i+1)+'번째',i%2?teal:red,19)):label(354,110,'1＋2 또는 2＋1',blue));
      add(3,cookie?rect(78,119,176,40,'none',red,17,2.5):rect(55,15,175,60,'none',red,18,2.5));
      return page(cookie?'쿠키 열 개와 두 가지 선택':'구슬 다섯 개',cookie?172:126);
    }
    case 'm7':
      p=times(3,i=>dot(124+i*146,71,54,'#fff8d9','#c29849',2));
      add(1,label(270,161,'500원 > 160원',blue));add(2,label(270,196,'100＋50＋10＝160',blue));add(3,times(3,i=>label(124+i*146,78,[100,50,10][i]+'원',red)));
      return page('금액을 쓸 동전 세 개',210);
    case 'l1':
      p=match(228,35,3)+match(282,35,8)+label(153,85,'← 빼기')+label(393,85,'더하기 →');
      for(const x of [20,69,436,485])p+=match(x,35,0,true);
      add(1,line('M278 75v28','#e2e4e9',6)+match(20,35,3)+match(69,35,9)+label(62,143,'30, 36, 39',blue,19));
      add(2,line('M278 75v28','#be6332',5)+line('M224 39v28',blue,6)+match(436,35,9)+match(485,35,8));add(3,label(450,146,'98',red,26));
      return page('성냥개비로 만든 38',164);
    case 'l3':return maze([4,3,2,1,5,2,3,1,3],[0,3,4,5,8],n);
    case 'l4':{
      const glyph=(x,y,t)=>label(x,y,t,/[♥]/.test(t)?red:dark,25);
      [['','□',1],['','♥♥',4],['','□△△',7],['♥','□',21],['△','△',33]].forEach(([a,b,t],i)=>{
        const x=62+i*104;
        p+=glyph(x,30,a)+glyph(x,58,b)+line(`M${x-40} 69h80`,'#aec3cc',1)+label(x,97,t);
      });
      p+=glyph(98,150,'□')+glyph(98,178,'♥♥')+rect(154,133,74,53)+glyph(329,150,'□□')+glyph(329,178,'△△△')+rect(390,133,74,53);
      add(1,label(170,120,'♥＝2',blue,17)+label(270,120,'△＝3',blue,17));add(2,dot(374,88,21)+dot(478,88,21));add(3,label(192,167,14,blue)+label(427,167,29,blue));
      return page('모양으로 쓴 수 다섯 가지와 풀어 볼 두 수',205);
    }
    case 'l5':
      [0,1,2,3,0,3,1,2,1,3,0,0].forEach((v,i)=>{
        const x=72+i%4*132,y=31+Math.floor(i/4)*45;
        p+=label(x,y,'수아 지호 예원 지한 광일 지아 시현 하린 아리 혜연 승주 설민'.split(' ')[i]+' · '+foods[v],dark,18);
        add(1,line(`M${x-8} ${y-4}h55`,[red,teal,blue,'#9741bf'][v]));
      });
      [...foods,'합계'].forEach((v,i)=>{
        const x=10+i*104;
        p+=rect(x,146,104,40,'#f0f8ff','#899cb2',0)+label(x+52,173,v,dark,19)+rect(x,186,104,40,'white','#899cb2',0);
        add(1,label(x+52,213,[4,3,2,3,12][i]+'명',blue,19));
      });
      add(2,dot(62,206,24));add(3,label(318,260,'3－2＝1(명)',red));
      return page('열두 명이 고른 음식과 집계표',277);
    case 'l6':
      [4,1,3,2].forEach((count,i)=>{
        const x=75+i*130;
        p+=bag(x,10,count)+label(x,159,'㉠㉡㉢㉣'[i]);
        add(1,label(x,193,count+'개',blue));add(2,line(`M${x-34} 208h${count*17}`,teal,7));
      });
      add(3,label(270,248,'㉠ → ㉢ → ㉣ → ㉡',red));
      return page('노란 구슬과 빨간 구슬이 든 주머니 네 개',265);
    case 'l7':
      [0,1].forEach(i=>{
        const y=13+i*75;
        p+=label(92,y+34,'지호')+label(181,y+34,'→')+rect(209,y,122,53)+label(360,y+34,'→')+rect(387,y,122,53);
        add(1,rect(37,y,110,53,'none',red,14,2.5));add(i+2,label(270,y+34,i?'예원':'수아',blue)+label(448,y+34,i?'수아':'예원',blue));
      });
      return page('지호가 앞에 선 두 줄',156);
    case 'l8':
      add(1,label(95,58,'서기 → 앉기',blue));add(2,label(316,58,'→ 서기 → 앉기 → …',blue));add(3,label(270,108,'49＝2×24＋1  →  앉기',red));
      return page('움직인 순서 풀이 공간',130);
    default:throw Error('그림 자료를 확인해 주세요.');
  }
}
