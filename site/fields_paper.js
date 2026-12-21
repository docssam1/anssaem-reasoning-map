import {line,rect,dot,label,frame} from './fields_figures.js';

// Coordinates are relative to the unfolded sheet, not a page or a scan.
const edge='#4c7087',pink='#c6265b',blue='#195eb3',cut='#d24b32',mint='#c4e9df',peach='#ffe0ba',lilac='#e1ddfb';
const g=(transform,s)=>`<g transform="${transform}">${s}</g>`;
const at=(x,y,k,s)=>g(`translate(${x} ${y}) scale(${k})`,s);
const rotate=(s,r)=>g(`rotate(${r*90} 50 50)`,s);
const mirror=(s,axis='x')=>g({x:'translate(100 0) scale(-1 1)',y:'translate(0 100) scale(1 -1)',diag:'matrix(0 -1 -1 0 100 100)',back:'matrix(0 1 1 0 0 0)'}[axis],s);
const plane=(d,c=mint)=>line(d,edge,1.2,c);
const sq=(c=mint)=>rect(0,0,100,100,c,edge,0,1.2);
const pen=(d,c=blue)=>line(d,c,2.65);
const dash=d=>line(d,edge,1.2,'none','3 3');
const v='M50 0V100',h='M0 50H100',x='M0 100L100 0',y='M0 0L100 100';
const arrow=pen('M36 56Q47 28 65 53M57 51L65 53L65 45',pink);
const fold=(axis,angle=0)=>dash(axis)+g(`rotate(${angle} 50 50)`,arrow);
const snip=(a,b,r=0)=>at(a,b,.85,g(`rotate(${r})`,
  line('M-20 -6L0 2M-20 6L0 -2','#678097',2.6)+dot(-23,-6,4,'white',blue,2)+dot(-23,6,4,'white',blue,2)+dot(-9,0,1.5,pink,'none')));
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const marks='㉠㉡㉢㉣';
const grid=(cols,rows,w)=>range(cols+1,i=>line(`M${w*i} 0v${rows*w}`,edge,1))+
  range(rows+1,i=>line(`M0 ${w*i}h${cols*w}`,edge,1));
const left=plane('M0 0H50V100H0Z'),bottom=plane('M0 50H100V100H0Z');
const quarter=plane('M0 0H50V50H0Z');
const triangle=plane('M0 0H100L0 100Z',peach);
const seqV=[sq()+fold(v,180),left+at(-25,0,1,fold('M25 50H75',-90))];
const seqH=[sq()+fold(h,90),bottom+at(0,25,1,fold('M50 25V75',180))];
const diagSteps=[sq(peach)+fold(y,135),plane('M0 0V100H100Z',peach)+at(-25,25,1,fold('M25 75L75 25',45))];

// mode null is the book. Answer layers are separate, in the very same coordinate system.
function paper(code,n=0,mode=null){
  const book=mode===null,d=mode?.d??1,k=mode?.k??0;
  const r=book?0:k%4,t=book?0:Math.floor(k/4);
  const numbered=points=>points.map(([a,b],i)=>g(`rotate(${-r*90} ${a} ${b})`,label(a,b+4,i+1,blue,points.length>5?11:14))).join('');
  const one=n>=1,two=n>=2,end=n===3;
  const pass=(a,b,c)=>(one?a:'')+(two?b:'')+(end?c:'');
  const finish=(base,ink,height)=>frame('색종이 접고 자르기',height,base,ink);
  const row=(panels,ink,angle=r)=>{
    const pitch=520/panels.length,z=Math.min(1.65,(pitch-32)/100),pad=code==='m15a'||code==='m95a'?47:26;
    const ratio=!book&&['m13b','m95b','m17b'].includes(code)?1-t*.09-(code==='m17b' ? .04 : 0):1;
    const draw=(p,i)=>at(10+pitch*(i+.5)-50*z,pad,z,rotate(ratio===1?p:g(`translate(0 ${50*(1-ratio)}) scale(1 ${ratio})`,p),angle));
    return finish(panels.map((p,i)=>draw(p,i)+(i?label(10+i*pitch,pad+8+z*50,'→',edge,21):'')).join(''),
      ink.map((p,i)=>p?draw(p,i):'').join(''),Math.ceil(z*100+pad*2));
  };

  let answer='',prompt='',solution='',art;
  const assign=(q,a,s,pic)=>{prompt=q;answer=a;solution=s;art=pic};
  const unfold='색종이를 반으로 접어서 선을 따라 잘랐습니다. 펼친 모양을 그려 보세요.';
  const removed='색종이를 반으로 접어 색칠한 부분을 잘라냈습니다. 남은 색종이를 펼친 모양을 그려 보세요.';
  const pieceQ='색종이를 그림과 같이 접은 후 빨간 선을 따라 잘랐습니다. 모두 몇 조각이 됩니까?';
  const shapeQ='색종이를 두 번 접어서 빨간 선을 따라 잘랐습니다. 어떤 도형이 몇 개씩 나옵니까?';
  if(['m9a','m10a','m14b','m94a'].includes(code)){
    const u=book?40:23+6*t+(code==='m94a'?3:code==='m14b'?1:0),b=book?(code==='m94a'?10:18):12+5*t;
    const notch=(style)=>{
      const mid=50+u;
      return [
        `M50 ${b}L${mid} ${100-b}H50`,
        `M50 ${b}H${mid}V${100-b}H50`,
        `M50 ${b}H${mid}L${58+t*5} 50L${mid} ${100-b}H50`,
        `M50 ${b}L${mid} 50L50 ${100-b}`,
        `M50 ${b}Q${mid} ${b} ${mid} ${100-b}H50`,
        `M50 ${b}C${50+u*1.3} ${b} ${50+u*1.3} ${100-b} 50 ${100-b}`,
        `M50 ${b}H${mid}V44H${mid-13}V${100-b}H50`
      ][style];
    };
    const pair=(style,rev=false)=>{
      const path=notch(style),half=plane('M50 0H100V100H50Z',lilac);
      const trace=pen(path,blue),other=mirror(pen(path,pink));
      const filled=plane(path,'white');
      return {base:[half+(rev?'':filled+pen(path,cut)),sq(lilac)+dash(v)+(rev?filled+mirror(filled)+line(`M50 ${b+1}V${99-b}`,'white',3):'')],
        ink:rev?[pass('','',trace),pass(one&&!two?pen(v):'',trace,'')]:[one?trace:'',pass(one&&!two?pen(v):'',trace,other)]};
    };
    const styles={m9a:[0,1,6],m10a:[1,4,6],m14b:[3,2,6],m94a:[0,3,2]};
    const style=styles[code][d],rev=code==='m10a',p=pair(style,rev);
    if(code==='m9a'&&book){
      let base=label(118,57,'보기',edge,19),ink='';
      for(const [a,bx,by,z] of [[5,159,5,.95],[0,0,127,1.12],[1,260,127,1.12]]){
        const q=pair(a);
        base+=at(bx,by,z,q.base[0]+label(121,56,'→',edge,21)+at(144,0,1,q.base[1]));
        if(a===5)base+=at(bx+144*z,by,z,pen(notch(a),pink)+mirror(pen(notch(a),pink)));
        else ink+=at(bx,by,z,q.ink[0]+at(144,0,1,q.ink[1]));
      }
      return {art:finish(base,ink,250)};
    }
    assign(rev?'오른쪽은 반으로 접어 자른 색종이를 펼친 모양입니다. 왼쪽 색종이에 자른 선을 그려 보세요.':unfold,
      rev?'펼친 모양의 절반을 따라 그린 선':['삼각형','직사각형','모래시계 모양','마름모','아치 모양','타원','계단 모양'][style],
      rev?'가운데 점선을 따라 다시 접어 보세요. 두 선이 포개지므로 한쪽 선만 남습니다.':'접힌 변에 닿는 두 끝을 표시합니다. 꺾이는 곳마다 점선에서 같은 거리만큼 반대쪽에 표시한 뒤 차례로 잇습니다.',row(p.base,p.ink));
  }else if(['m11b','m94b','m16a'].includes(code)){
    const double=code==='m16a',a=book?25:14+t*5+d*2;
    const shapes=[
      `M0 100v-${a}h${a}v${a}Z`,`M50 100H100V${book?50:50+t*8+2*d}Z`,
      `M0 50V${book?100:95-t*6-d*2}H${book?50:25+t*7}Z`,`M100 50h-${a}v${a}h${a}Z`
    ];
    const part=i=>{
      const axis=i===1?'x':'y',wide=axis==='y';
      let path=shapes[i];
      if(!book&&d===2)path+=i===3?'M50 84H61V100H50Z':i===1?'M64 0H82V13H64Z':'M76 100H94V84H76Z';
      const removedInk=line(path,pink,2,'white');
      const paper=i===3?plane('M50 50H100V100H50Z'):wide?bottom:plane('M50 0H100V100H50Z',lilac);
      const steps=[sq()+fold(v),mirror(left)+at(25,0,1,fold('M25 50H75',90))];
      const panels=[...(i===3?steps:[sq(lilac)+fold(wide?h:v,wide?90:0)]),paper+line(path,edge,1,'#8272bf'),sq('#fff6eb')+dash(v+h)];
      const halfCut=i===3?removedInk+mirror(removedInk,axis):removedInk;
      let ink=pass('',halfCut,mirror(halfCut,i===3?'x':axis));
      if(book&&two){
        // Draw only the surviving contour. The edges that were cut off disappear.
        const outlines=['M25 0H100V100H25V75H0V25H25Z','M0 0H100V50L50 100L0 50Z',
          'M50 0H100V100H50L0 50Z','M0 0H100V25H75V75H100V100H0V75H25V25H0Z'];
        if(end)ink=rect(-2,-2,104,104,'white','none',0)+line(outlines[i],pink,2.2,'#ffdee9');
        else if(i===3)ink+=line('M100 25H75V75H100',blue,2.5);
      }
      return [panels,[...Array(panels.length-2).fill(''),one?pen(path):'',ink]];
    };
    if(book&&code==='m11b'){
      let base='',ink='';
      for(const i of [0,1]){
        const [panels,overlay]=part(i);
        for(let j=0;j<3;j++){
          const xx=70+j*166, yy=10+141*i;
          base+=at(xx,yy,1.24,panels[j])+label(xx-26,yy+70,j?'→':'⑴⑵'[i],edge,20);
          ink+=at(xx,yy,1.24,overlay[j]);
        }
      }
      return {art:finish(base,ink,285)};
    }
    const [panels,ink]=part(double?3:code==='m94b'?2:t%2);
    assign(double?removed.replace('반으로','두 번'):removed,double?'두 번 펼친 그림':'한 번 펼친 그림',
      double?'마지막에 접은 선부터 펼쳐 잘린 곳을 마주 그립니다. 처음 접은 선도 펼쳐 양쪽을 맞춥니다.':'오려 낸 곳은 비워 둡니다. 접힌 변 건너편에 잘린 모양을 비춰 그립니다.',row(panels,ink));
  }else if(code==='m15b'){
    const a=book?20:10+5*t,b=book?60:40+10*d;
    const pattern=`M${a} 20H60V${b}L${book?40:a+10} 80H${a}Z`+(!book&&d===2?'M0 0H10V10H0Z':'');
    const paint=line(pattern,'none',0,mint);
    const q=at(92,17,1.65,paint+grid(3,5,20))+label(220,107,'→')+at(250,17,1.65,grid(6,5,20));
    const colored=line(pattern,blue,1.5,'#acd5fa')+grid(3,5,20);
    const ink=at(250,17,1.65,pass(pen('M60 0V100'),colored,g('translate(120 0) scale(-1 1)',colored)));
    assign('투명 종이를 반으로 접어 앞뒤가 겹치는 곳에 똑같이 색칠했습니다. 펼친 모양을 그려 보세요.','색칠한 부분이 서로 마주 보는 모양','색칠한 부분을 모눈에 맞춰 옮기고 접힌 선 건너편에 마주 그립니다. 비스듬한 선은 반대쪽으로 기울어요.',
      finish(g(`translate(0 ${r%2?86:0}) rotate(${r*90} 270 100)`,q),g(`translate(0 ${r%2?86:0}) rotate(${r*90} 270 100)`,ink),r%2?372:200));
  }else if(code==='m12a'){
    const count=book?1:d+1;
    const xs=Array.from({length:count},(_,i)=>book?25:8+t*3+i*13);
    const half=xs.map(a=>`M${a} 50V100`).join(''),full=xs.map(a=>`M${a} 0V100`).join('');
    const bounds=[0,...xs,...xs.map(a=>100-a).reverse(),100];
    const tags=numbered(bounds.slice(1).map((a,i)=>[(a+bounds[i])/2,50]));
    assign(pieceQ,(2*count+1)+'조각',`한 번 펴면 자른 선이 길어집니다. 다시 펴면 양쪽에 ${count}줄씩 생겨 모두 ${count*2+1}조각입니다.`,
      row([seqV[0],left+at(-25,0,1,fold('M25 50H75',90)),plane('M0 50H50V100H0Z')+pen(half,cut),sq()+dash(h+v)],['','',one?pen(half):'',pass('',pen(full),mirror(pen(full,pink))+tags)]));
  }else if(code==='m13a'||code==='m1'||code==='m18a'){
    const creases=code==='m1',three=code==='m18a';
    const path=book?'M50 50V100':`M50 50L${20+t*12+d*5} 100`;
    const first=pen(path),half=first+mirror(first,'diag');
    if(creases){
      const line2=book?'M50 50L100 100':`M${14+t*10+d*4} ${86-t*10-d*4}L100 100`;
      assign('색종이를 점선을 따라 두 번 접었다 펼쳤습니다. 접힌 선을 모두 그려 보세요.','두 번 접힌 자국','처음 접은 선을 그린 뒤 두 번째 접힌 자국을 처음 선의 양쪽에 마주 보게 그립니다.',
        row([sq()+fold(x,45),plane('M0 100H100V0Z')+dash(line2),sq()],['','',pass(pen(x),pen(line2,pink),mirror(pen(line2,pink),'diag'))]));
    }else if(three){

      const creaseHint=book||d===2?'':d===0?dash(x+y):dash(x);
      assign('색종이를 그림처럼 세 번 접었다 펼친 뒤 접힌 선을 따라 자릅니다. 삼각형은 몇 개입니까?','8개','한 번 펼칠 때마다 삼각형이 두 배가 됩니다. 2 × 2 × 2 = 8입니다.',
        row([sq()+fold(x,-135),plane('M0 0H100L0 100Z')+dash('M0 0L50 50'),plane('M0 0H100L50 50Z')+dash('M50 0V50'),plane('M0 0H50L0 50Z'),sq()+creaseHint],['','','','',pass(pen(x),pen(y),pen(v+h,pink)+numbered([[33,12],[67,12],[87,32],[87,68],[67,87],[33,87],[13,68],[13,32]]))]));
    }else assign('색종이를 두 번 접어 빨간 선을 따라 잘랐습니다. 펼쳤을 때 잘린 선을 그려 보세요.','펼친 그림에 표시한 네 선분','삼각형을 한 번 펴서 선을 하나 더 그립니다. 처음 접은 대각선을 따라 나머지 두 선을 그립니다.',
      row([...diagSteps,plane('M0 100L50 50L100 100Z',peach)+pen(path,cut),sq(peach)+dash(x+y)],['','',one?first:'',pass('',half,mirror(half,'back'))]));
  }
  else if(['m13b','m17b','m95b'].includes(code)){
    const cross=code==='m17b'||(!book&&d===2),below=code!=='m13b';
    const a=book?50:cross?(d===0?50:25+6*t+3*d+(code==='m17b'?2:0)):50;
    const diagonal='M0 0L50 50',outer=`M0 ${a}L${a} 0`;
    const diamond=!book&&!cross&&d===0;
    const pattern=cross?diagonal+outer:diamond?outer:diagonal;
    const turn=s=>below?mirror(s,'y'):s;
    const first=turn(pen(pattern)),second=mirror(first,below?'x':'y');
    const rest=mirror(first+second,below?'y':'x');
    const pieces=cross?(a===50?'삼각형 8개, 사각형 4개':'삼각형 8개, 오각형 4개'):diamond?'삼각형 4개, 사각형 1개':'삼각형 4개';
    const explain=cross?'각 귀퉁이에 삼각형이 두 개씩 있습니다. 가운데 남은 네 조각은 각각 변이 '+(a===50?'4':'5')+'개입니다.':
      diamond?'네 귀퉁이에서 삼각형이 하나씩 떨어지고 가운데에 마름모 한 개가 남습니다.':'펼치면 두 대각선이 됩니다. 접었던 점선은 자른 선이 아니므로 삼각형은 네 개입니다.';
    assign(shapeQ,pieces,explain,
      row([...(below?seqH:seqV),turn(quarter+pen(pattern,cut)+snip(0,diamond?50:0,42)),sq()+dash(v+h)],['','',one?first:'',pass('',first+second,rest)]));
  }else if(code==='m95a'||code==='m15a'){
    const count=code==='m95a'?2:3;
    const a=book?50:27+t*6+d*4;
    const path=code==='m95a'?`M${a} 0V${100-a}H0`:`M0 0L50 50M0 ${a}L${a} 0`;
    const trace=pen(path),opposite=mirror(pen(path,pink),'diag');
    const nums=code==='m95a'?[[a/2,(100-a)/2],[(a+100)/2,(100-a)/2],[a/2,100-a/2],[(a+100)/2,100-a/2]]:
      [[a*.15,a*.55],[a*.55,a*.15],[22,65],[65,22],[100-a*.55,100-a*.15],[100-a*.15,100-a*.55]];
    assign(pieceQ,count*2+'조각','대각선은 접기만 했으므로 그 선에서 이어진 부분은 한 조각입니다. 잘린 선을 모두 그린 뒤 한 조각씩 번호를 매깁니다.',
      row([triangle+pen(path,cut)+snip(0,code==='m95a'?100-a:a),sq(peach)+dash(x)],['',pass(trace,opposite,numbered(nums))]));
  }else if(code==='m16b'||code==='m18b'){
    const three=code==='m18b',amount=book?(three?2:1):(d===2?3:d===0?1:2);
    const spots=range(amount,i=>dot(three?(book?12.5:8+((t*4+i*3)%10)):50+(book?0:t*2-3)+(i-(amount-1)/2)*13,
      three?50+(i+.5)*50/amount:book?80:81+d*2,three?4.8:5,'white',edge,1.3));
    const twin=three?g('translate(50 0) scale(-1 1)',spots):mirror(spots,'diag');
    const half=spots+twin;
    const more=three?mirror(half,'y'):mirror(half,'back');
    const figures=three?[sq(lilac)+fold(v,180),left+at(-25,0,1,fold('M25 50H75',90)),plane('M0 50H50V100H0Z',lilac)+at(0,50,.5,fold(v,180)),plane('M0 50H25V100H0Z',lilac)+spots]:
      [...diagSteps,plane('M0 100L50 50L100 100Z',lilac)+spots];
    assign(three?'색종이를 세 번 접은 후 구멍을 뚫었습니다. 펼치면 구멍은 모두 몇 개입니까?':'색종이를 두 번 접어 구멍을 뚫었습니다. 펼쳤을 때 구멍의 위치를 그려 보세요.',
      amount*(three?8:4)+'개',`접힌 선을 하나씩 펼칠 때마다 구멍의 수가 두 배가 됩니다. ${amount} × ${three?8:4} = ${amount*(three?8:4)}입니다.`,
      row([...figures,sq(lilac)+dash(three?v+h:x+y)],[...figures.map(()=>''),pass(spots,twin,three?mirror(more+half)+more:more)]));
  }else if(code==='m19a'){
    const start=book?1:2+k*2+d,vals=[0,1,2,3].map(i=>start+i*(book?1:d+1));
    const first=book||k%2===0,second=book||d!==2;
    const strips=first?[[0,3],[1,2]]:[[2,1],[3,0]];
    const top=strips[second?0:1][0];
    const strip=(list,left,y)=>list.map((id,i)=>rect(left+i*52,y,52,40,mint,edge,0)+label(left+26+i*52,y+27,vals[id],blue,21)).join('');
    const a=first?'오른쪽을 왼쪽':'왼쪽을 오른쪽',b=second?'왼쪽을 오른쪽':'오른쪽을 왼쪽';
    assign('띠 종이의 앞뒤에 같은 수가 적혀 있습니다. 그림의 순서대로 반씩 접으면 맨 위에 오는 수는 무엇입니까?',String(vals[top]),
      `처음 접으면 밑에 ${strips.map(s=>vals[s[0]]).join(', ')}이 남습니다. ${b}으로 넘기면 맨 밑에 있던 ${vals[top]}이 맨 위로 옵니다.`,
      finish(label(270,26,'① '+a+'으로 접습니다.',edge,18)+label(270,54,'② '+b+'으로 접습니다.',edge,18)+strip([0,1,2,3],166,72),
        pass(pen('M270 69V115'),strip(strips.map(s=>s[0]),218,165)+strip(strips.map(s=>s[1]),218,125),label(414,171,'→  '+vals[top],pink,24)),216));
  }else if(code==='m19b'){
    const top=50,height=86.6;
    const shape=plane(`M${top} 0L0 ${height}H100Z`,lilac);
    const seg=[`M${top/2} ${height/2}h50`,`M50 ${height}L${top/2} ${height/2}`,`M50 ${height}L${top/2+50} ${height/2}`];
    const panels=[shape+dash(seg[0]),plane(`M0 ${height}L${top/2} ${height/2}h50L100 ${height}Z`,lilac)+dash(`M50 ${height/2}V${height}`),
      plane(`M50 ${height}V${height/2}H${top/2+50}L100 ${height}Z`,lilac)+dash(seg[2]),plane(`M50 ${height}L${top/2+50} ${height/2}L100 ${height}Z`,lilac),shape];
    if(!book&&d===0)panels[4]+=dash(seg[0]+'M50 0V86.6');
    if(!book&&d===1)panels[4]+=dash(seg[0]);
    assign('삼각형 종이를 그림처럼 세 번 접었다 펼쳤습니다. 접힌 선을 그려 보세요.','꼭짓점과 맞은편 변의 가운데를 이은 선과 안쪽 삼각형','처음에 접은 선을 긋습니다. 두 번째 접힌 선은 꼭짓점까지 이어집니다. 마지막 접힌 선과 그 선을 마주 그린 선을 더하면 안쪽에 작은 삼각형이 생깁니다.',
      row(panels,['','','','',pass(pen(seg[0]),pen('M50 0V86.6'),pen(seg[1]+seg[2],pink))]));
  }else if(code==='m14a'){
    const a=book?49:32+t*5+d*6;
    const choices=[plane(`M0 0H100V50L${a+16} 100H0Z`),bottom,
      book?plane('M0 32H30L67 12L78 32H100V67L0 92L-19 58L0 48Z'):triangle,
      plane(`M0 100V${a}H${a}V0H100V100Z`)];
    const target=book?3:(3*k+d)%4;
    [choices[3],choices[target]]=[choices[target],choices[3]];
    const opts=choices.map((c,i)=>at(14+i*132,20,1,rotate(c,r))).join('');
    if(book){
      const base=choices.map((s,i)=>at(193+170*(i%2),5+140*Math.floor(i/2),1,s)).join('');
      return {art:finish(at(32,8,1,sq())+base,pass(at(193,5,1,pen('M66 100L100 50')),at(363,5,1,pen(h)),at(363,145,1,pen('M25 25L75 75M75 25L25 75',pink))),258)};
    }
    const pos=14+target*132;
    assign('정사각형 색종이를 한 번 접어서 만들 수 없는 모양에 ×표 하세요.',marks[target],
      '안으로 파인 모서리가 있는 모양은 한 번 접어서는 만들 수 없습니다.',
      finish(opts+range(4,i=>label(64+132*i,150,marks[i])),pass(pen('M18 124H113'),at(pos,20,1,rotate(pen(`M0 ${a}H${a}V0`),r)),at(pos,20,1,pen('M18 18L82 82M82 18L18 82',pink))),164));
  }else if(code==='m17a'){
    const a=book?19:10+d*3+t;
    const paths=[`M50 ${50-a}A${a} ${a} 0 0 0 ${50-a} 50`,
      `M0 ${a}L${50-a} 50M${50-a} 0L50 ${a}`,`M0 ${a}L${a} 0`,`M50 17H${a}V34H50`];
    const target=book?1:(k+d)%4;
    let base=at(152,6,.66,seqV[0])+at(247,6,.66,seqV[1])+at(337,6,.66,quarter)+label(229,45,'→')+label(303,45,'→'),ink='';
    for(let i=0;i<4;i++){
      const j=i===target?1:i===1?target:i;
      const stroke=pen(paths[j],cut);
      const xx=12+i%2*265,yy=80+Math.floor(i/2)*108;
      const silhouettes=[
        sq()+dot(50,50,a,'white',edge,1.2),
        plane(`M0 0H100V${a}L${50+a} 50L100 ${100-a}V100H0V${100-a}L${50-a} 50L0 ${a}Z`),
        plane(`M${a} 0H${100-a}L100 ${a}V${100-a}L${100-a} 100H${a}L0 ${100-a}V${a}Z`),
        sq()+rect(a,17,100-a*2,17,'white',edge,0,1)+rect(a,66,100-a*2,17,'white',edge,0,1)
      ];
      base+=label(xx+17,yy+57,marks[i],edge,21)+at(xx+44,yy+26,.94,quarter+stroke)+label(xx+118,yy+56,'→')+at(xx+144,yy,.94,silhouettes[j]);
      if(i===target)ink=at(xx+144,yy,.94,pass(dash(v+h),pen(paths[1],blue)+mirror(pen(paths[1],blue),'y'),mirror(pen(paths[1],blue)+mirror(pen(paths[1],blue),'y'))+dot(-135,53,15,'none',pink,3)));
    }
    assign('색종이를 두 번 접어 잘랐습니다. 펼친 모양과 잘못 짝지은 것의 기호를 쓰세요.',marks[target],
      '두 귀퉁이를 잘랐으므로 양옆뿐 아니라 위아래에도 삼각형 모양이 빠져야 합니다.',finish(base,ink,292));
  }else throw Error(code);
  return {prompt,answer,solution,art};
}
export const paperDiagram=(code,step)=>paper(code,step).art;
export function paperVariant(code,k,d){
  const {prompt,answer,solution,art:visual}=paper(code,0,{k,d});
  return {prompt,answer,solution,visual,solpic:paper(code,3,{k,d}).art,kind:'유사문제'};
}
