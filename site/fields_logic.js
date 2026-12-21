import {frame,line,rect,dot,label,shape,match,segments} from './fields_figures.js';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),join=(n,f)=>seq(n,f).join('');
const sum=a=>a.reduce((s,v)=>s+v,0),blue='#1b508e',red='#bc2345',teal='#177e70',signs='㉠㉡㉢㉣㉤㉥';
const shift=(a,i)=>a.slice(i%a.length).concat(a.slice(0,i%a.length));
function equations(c,n,d,ask){
  const t=1+n+d*10+(c==='l99b'||c==='l99a'?3:0);
  if(['l36a','l39b','l41a','l99b'].includes(c)){
    const sub=c==='l39b'||c==='l99b',hex=c==='l41a';
    const grid=seq(3,i=>{const a=t+2*i,b=i+1+d;return sub?c==='l99b'?[a+b,b,a]:[a+b,a,b]:[a,b,a+b]});
    const picture=frame('이웃한 세 수',178,grid.map((row,i)=>row.map((v,j)=>{
      const x=206+j*63+(hex&&i%2?30:0),y=35+i*54;
      return (hex?shape(x,y,6,'#fff6d6',31):rect(x-31,y-27,62,54,'white','#829fb8',0))+label(x,y+7,v);
    }).join('')).join(''));
    return ask('가로로 이웃한 세 수를 왼쪽부터 읽어 '+(sub?'뺄셈식':'덧셈식')+'을 세 개 만드세요.',grid.map(([a,b,r])=>a+(sub?'−':'＋')+b+'＝'+r).join(', '),'각 줄의 처음 두 수를 계산한 값이 마지막 수와 같은지 확인합니다.',picture);
  }
  if(c==='l37b'){
    const a=t+4,b=2+n%4,k=d+1;
    return ask('이웃한 네 수 사이에 ＋, −, ＝를 한 번씩 사용하여 올바른 식을 만드세요.',a+'＋'+b+'−'+k+'＝'+(a+b-k),'먼저 두 수를 더한 뒤 셋째 수를 빼면 마지막 수와 같습니다.',frame('수 사이에 기호 넣기',88,[a,b,k,a+b-k].map((v,i)=>label(132+92*i,52,v)).join('')));
  }
  if(c==='l38a'){
    const a=t%6+1,b=3+d,k=t+1;
    const pic=sol=>frame('합을 맞추는 길',190,line('M68 94L178 32H361L470 94L361 154H178Z',blue,3)+[[68,94,a],[178,32,b],[361,32,k],[470,94,3],[178,154,k+1],[361,154,b+1]].map(([x,y,v])=>dot(x,y,23,'white',blue,1)+label(x,y+7,v)).join(''),sol?line('M90 82L156 44M202 32H338M382 44L448 82',red,4):'');
    return ask('왼쪽 끝에서 오른쪽 끝까지 같은 곳을 두 번 지나지 않고 지나간 수의 합이 '+(a+b+k+3)+'이 되는 길을 찾으세요.',[a,b,k,3].join(' → '),'위쪽 길은 '+[a,b,k,3].join('＋')+'＝'+(a+b+k+3)+'입니다. 아래 길은 2가 더 큽니다.',pic(false),pic(true));
  }
  if(['l37a','l99a','l38b','l41b'].includes(c)){
    const split=c==='l38b',swapped=c==='l41b';
    const cells=c==='l99a'?[3,4,3,2,4,3,5,6,5,4,2,1,3,5,4,1]:split?[8,5,2,3,1,4,6,7]:swapped?[1,3,8,6,2,9,5,4,7]:[1,4,5,3,1,2,4,5,6,5,3,4,2,3,4,3];
    const vals=cells.map(i=>i+t),w=split||!swapped?4:3;
    const triples=[];
    for(let i=0;i<16;i++){
      if(i%4<=1)triples.push([i,i+1,i+2]);
      if(i<8)triples.push([i,i+4,i+8]);
    }
    const target=10+3*t,valid=triples.filter(ids=>sum(ids.map(i=>vals[i]))===target);
    const pic=sol=>frame('가로와 세로의 합',259,vals.map((v,i)=>{
      const x=148+i%w*60,y=7+Math.floor(i/w)*60;
      return rect(x,y,60,60,sol&&split&&[0,1,2,3].includes(i)?'#d2eafb':'#fff',blue,0,1)+label(x+30,y+37,v);
    }).join('')+(swapped?join(3,j=>label(370,44+60*j,[12,13,20][j]+3*t)+label(178+j*60,225,[16,9,20][j]+3*t)):''),
      sol?split?line('M148 67H388',red,4):swapped?dot(298,97,24,'none',red)+dot(178,157,24,'none',red):valid.map(([i,,j])=>rect(154+i%4*60,13+Math.floor(i/4)*60,48+(j%4-i%4)*60,48+Math.floor((j-i)/4)*60,'none',red,12,2)).join(''):'');
    return ask(split?'크기와 모양이 같고 수의 합도 같게 두 부분으로 나누세요.':swapped?'가로와 세로의 합이 바깥 수와 맞도록 자리를 바꿀 두 수를 찾으세요.':'가로 또는 세로로 이웃한 세 수의 합이 '+target+'인 곳을 모두 묶으세요.',split?'위 한 줄과 아래 한 줄':swapped?(9+t)+', '+(5+t):valid.map(a=>a.map(i=>vals[i]).join('＋')).join(', '),split?'각 줄의 합이 '+(18+t*4)+'로 같습니다.':swapped?'둘째 줄에서 4를 줄이고 셋째 줄에서 4를 늘리면 세로줄의 합도 맞습니다.':'각 줄에서 연속된 세 칸을 한 칸씩 옮겨 가며 더합니다.',pic(false),pic(true));
  }
  if(c==='l40b'){
    const a=18+t,b=16+d,k=10+n,m=9;
    const rows=[[a,'＋','□','＝','□'],['−','','−','','−'],[k,'＋',m,'＝','□'],['＝','','＝','','＝'],['□','＋',b-m,'＝','□']];
    const ans=[b,a+b,k+m,a-k,a+b-k-m];
    return ask('가로와 세로로 계산이 맞도록 위에서부터 한 줄씩 빈칸을 채우세요.',ans.join(', '),'가운데 세로줄의 빈칸은 '+m+'＋'+(b-m)+'＝'+b+'입니다. 가로로 더하고 세로로 빼서 완성합니다.',frame('덧셈과 뺄셈',221,join(25,i=>label(166+i%5*52,31+Math.floor(i/5)*43,rows[Math.floor(i/5)][i%5]))));
  }
  if(c==='l42b'){
    const start=t%6,nums=seq(10,i=>start+i),pairs=seq(4,i=>nums.slice(2*i,2*i+2)),extra=nums.slice(-2);
    if(n%2){nums.reverse();pairs.forEach((v,i)=>pairs[i]=nums.slice(2*i,2*i+2));extra.splice(0,2,...nums.slice(-2))}
    return ask(start+'부터 '+(start+9)+'까지의 수 카드를 다섯 명이 두 장씩 나누어 가졌습니다. 네 명의 카드 합이 각각 '+pairs.map(sum).join(', ')+'입니다. 남은 한 명이 가진 두 수를 구하세요.',extra.join(', '),'가장 '+(n%2?'큰':'작은')+' 두 수부터 묶으면 '+pairs.map(z=>z.join('＋')).join(', ')+'입니다. 남은 두 장을 확인합니다.');
  }
}
const masks=segments.map(s=>[...s].reduce((m,v)=>m|1<<'abcdefg'.indexOf(v),0));
function digitMoves(c,n,d,ask){
  const lt=c==='l15a'||c==='l94b',matrix=c==='l15b'||c==='l19a';
  const pick=(from,mode)=>seq(10).filter(i=>{const f=masks[from],v=masks[i],bits=x=>x.toString(2).replaceAll('0','').length;return bits(f&~v)===(mode==='add'?0:1)&&bits(v&~f)===1});
  if(c==='l14b'||c==='l94a'){
    const paths=[];
    for(const a of seq(10))for(const b of pick(a))for(const j of pick(b,'add'))paths.push([a,b,j]);
    const [a,b,k]=paths[n%paths.length];
    if(c==='l94a')return ask('첫 숫자에서 막대 한 개를 옮겨 가운데 숫자를 만든 다음, 한 개를 더해 마지막 숫자를 만드세요. 가운데에 올 수 있는 숫자를 한 가지 쓰세요.',b,'먼저 '+a+'에서 막대 한 개를 옮겨 '+b+'을 만듭니다. 한 개를 더하면 '+k+'입니다.',frame('사이에 놓일 숫자',128,match(72,26,a)+label(173,71,'옮기기 →',blue,17)+rect(235,13,66,98)+label(362,71,'더하기 →',blue,17)+match(447,26,k)),frame('세 숫자',128,match(72,26,a)+match(252,26,b)+match(447,26,k)));
    return ask('성냥개비 한 개를 옮긴 뒤 한 개를 더하여 세 숫자가 모두 다르게 만드세요. 가능한 방법 한 가지를 쓰세요.',[a,b,k].join(' → '),'한 개를 옮길 때는 개수가 같고, 더하면 한 개 늘어납니다. '+[a,b,k].map(v=>segments[v].length).join(' → ')+'개입니다.',frame('옮기기와 더하기',128,match(72,26,a)+label(173,71,'옮기기 →',blue,17)+rect(235,13,66,98)+label(362,71,'더하기 →',blue,17)+rect(430,13,66,98)),frame('세 숫자',128,match(72,26,a)+match(252,26,b)+match(447,26,k)));
  }
  if(lt||matrix||c==='l16b'){
    const choices=[];
    for(const a of seq(10))for(const b of pick(a,c==='l16b'?'add':'move'))for(const j of seq(10)){
      if(lt&&(a-j)*(b-j)>=0)continue;
      if(c==='l16b'&&j>b)continue;
      choices.push([a,b,j]);
    }
    const [a,b,k]=choices[(n*5+3*d)%choices.length];
    const size=c==='l19a'?3:2,arr=seq(size*size,i=>(i+2+n+d)%10);
    arr[0]=b;
    if(c==='l94b'){
      const rel=b>k?'＜':'＞';
      return ask('오른쪽 숫자의 성냥개비 한 개를 옮겨 부등식이 맞게 하세요. 한 가지 방법만 쓰세요.',k+rel+b,'오른쪽의 '+a+'에서 막대 하나를 옮기면 '+b+'입니다.',frame('부등식',113,match(160,18,k)+label(270,63,rel)+match(346,18,a)),frame('고친 부등식',113,match(160,18,k)+label(270,63,rel)+match(346,18,b)));
    }
    const sign=lt?(b>k?'＞':'＜'):'＋';
    const pic=sol=>frame('성냥개비 한 개',matrix?size*102+46:113,matrix?join(size*size,i=>match(143+i%size*93,12+Math.floor(i/size)*102,i===0&&!sol?a:arr[i]))+join(size,i=>label(155+size*93,55+i*102,sum(arr.slice(i*size,i*size+size)))+label(160+i*93,size*102+23,sum(seq(size,j=>arr[j*size+i])))):match(99,18,lt?(sol?b:a):k)+label(192,63,sign)+match(246,18,lt?k:b-k)+(lt?'':label(341,63,'＝')+match(412,18,sol?b:a)));
    return ask(matrix?'한 숫자 안에서 성냥개비 한 개를 옮겨 각 가로줄과 세로줄의 합을 바깥 수와 맞추세요.':lt?'한 숫자 안에서 성냥개비 한 개를 옮겨 부등식이 맞도록 하세요. 가능한 방법 한 가지를 쓰세요.':'오른쪽 숫자에 막대를 한 개 더 그려 식을 완성하세요.',matrix?a+' → '+b:lt?b+sign+k:k+'＋'+(b-k)+'＝'+b,'숫자 '+a+'에서 '+(c==='l16b'?'막대를 더하면 ':'한 막대를 옮기면 ')+b+'이 됩니다.',pic(false),pic(true));
  }
}
export function logicPractice(c,n,d,ask){
  if(c.startsWith('l1')||c.startsWith('l94'))return digitMoves(c,n,d,ask);
  return equations(c,n,d,ask);
}
