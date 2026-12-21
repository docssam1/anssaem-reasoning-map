import {frame,line,dot,label} from './fields_figures.js';

// The question and the solution always share the same geometric construction.
const ids = [
  '8f481c4fc0e3dac035',
  'af853d439066ffb756',
  'daeb0ad8094893eabd',
  'd77a79df0fb479a5ff',
  '5ed194498ef6fe09e2',
  '702593de87f13dade9',
  '928c971b955fbc3f95',
  '318d6a3fad477c3166',
  '606fb339e454adf3f4',
  'e8b19ccce67d3f7629',
  '96bf3d5d215a4090b8',
  '712d6e2b705a97e869',
  'c343e9b583ce69d4f0',
  '14c1e79f6f4b301618',
  '1498f38f314b236e90',
  'cdc9c2610d243bc497',
  '146f8a6bf1bace710b',
  '305ea90d322b3ab3e8',
  '72b903b6465aa195cc',
];
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((s,x)=>s+x,0);
const blue='#214e7a',pink='#c32f57',green='#008270';
const pt=p=>p.map(x=>+x.toFixed(3)).join(' ');
const edge=(a,b,c=blue,w=2)=>line('M'+pt(a)+'L'+pt(b),c,w);
const word=(p,s,c=blue)=>label(...p,s,c,16);
const poly=points=>line('M'+points.map(pt).join('L')+'Z',blue,2);
const rad=x=>Math.PI*x/180;
const ring=(n,x=270,y=133,r=112,offset=-90)=>seq(n,i=>[x+r*Math.cos(rad(offset+360*i/n)),y+r*Math.sin(rad(offset+360*i/n))]);
const task=(prompt,answer,solution,hint,visual='',solpic='')=>({prompt,answer:String(answer),solution,hint,visual,solpic});

function route(i,d){
  const n=[10,12,14][d]+i%5,step=466/(n-1);
  // The first zigzag is intact. Choose one or two breaks in the rails.
  const stops=[...seq(6,j=>[3+j])];
  for(let j=3;j<=8;j++)for(let k=j+1;k<=8;k++)stops.push([j,k]);
  const breaks=stops[Math.floor(i/5)];
  const p=seq(n,j=>[37+step*j,j%2?50:145]);
  const ways=[1],links=[];
  for(let j=1;j<n;j++){
    ways[j]=ways[j-1];
    links.push(edge(p[j-1],p[j]));
    if(j>=2&&!breaks.includes(j)){ways[j]+=ways[j-2];links.push(edge(p[j-2],p[j]))}
  }
  const pic=key=>frame('오른쪽으로 가는 길',198,links.join('')+p.map(([x,y],j)=>dot(x,y,4,blue,blue,1)+
    (key||(!d&&j<3)?label(x,y+(j%2?-12:24),ways[j],pink,13):'')).join('')+
    word([17,150],'가')+word([523,p.at(-1)[1]+6],'나'));
  return task('그림에 그어진 길을 따라 가에서 나까지 오른쪽, 오른쪽 위, 오른쪽 아래로만 간다. 가는 방법은 모두 몇 가지인지 구하여라.',
    ways.at(-1)+'가지','가에 1을 쓰고 왼쪽부터 도착하는 길의 수를 더합니다. 가로 길이 끊긴 '+breaks.map(j=>(j+1)+'번째').join(', ')+' 점에는 바로 앞 점의 수만 씁니다.\n'+ways.join(' → ')+'가지입니다.',
    '왼쪽에서 길이 몇 개씩 들어오는지 확인하세요.',pic(false),pic(true));
}
const cross=([x,y],[u,v])=>x*v-y*u;
const sub=([x,y],[u,v])=>[x-u,y-v];
const dist=(p,q)=>sum(sub(p,q).map(x=>x*x));
const area=(a,b,c)=>Math.abs(cross(sub(b,a),sub(c,a)));
function meet([a,b],[c,d]){
  const v=sub(b,a),w=sub(d,c),z=cross(v,w);
  if(Math.abs(z)<1e-7)return;
  const t=cross(sub(c,a),w)/z,u=cross(sub(c,a),v)/z;
  if(t>1e-7&&t<1-1e-7&&u>1e-7&&u<1-1e-7)return a.map((x,j)=>x+t*v[j]);
}
function triples(points,visit){
  points.forEach((p,a)=>{for(let b=0;b<a;b++)for(let c=0;c<b;c++)
    if(area(p,points[b],points[c])>1e-6)visit(a,b,c)});
}
// Join collinear pieces only where a complete drawn side exists.
function triangles(i,d,polygon){
  const segments=[],points=[],add=p=>{
    const j=points.findIndex(q=>dist(q,p)<1e-8);
    if(j>=0)return j;
    return points.push(p)-1;
  };
  let corners;
  if(polygon){
    const n=[5,6,7][d],v=ring(n,270,127,111);
    corners=n;
    v.forEach((p,j)=>segments.push([p,v[(j+1)%n]]));
    const chords=v.flatMap((p,j)=>v.slice(j+2).filter(q=>j||q!==v.at(-1)).map(q=>[p,q]));
    // Select distinct chord sets, independent of the order in the SVG.
    const count=3+d+i%2;
    let rank=Math.floor(i/2);
    function select(start,left){
      if(!left)return rank--===0;
      for(let j=start;j<=chords.length-left;j++){
        if(select(j+1,left-1)){segments.push(chords[j]);return true}
      }
      return false;
    }
    select(0,count);
  }else{
    const w=2+i%3,h=d+1,s=210/Math.max(w,h),p=(x,y)=>[270+(x-w/2)*s,126+(y-h/2)*s];
    corners=(w+1)*(h+1);
    for(let x=0;x<=w;x++)segments.push([p(x,0),p(x,h)]);
    for(let y=0;y<=h;y++)segments.push([p(0,y),p(w,y)]);
    for(let x=0;x<w;x++)for(let y=0;y<h;y++){
      const at=y*w+x,style=Math.floor(i/3);
      if(style!==1||at!==0)segments.push([p(x,y),p(x+1,y+1)]);
      if(style!==2||at!==1)segments.push([p(x+1,y),p(x,y+1)]);
      add(p(x,y));add(p(x+1,y));add(p(x,y+1));add(p(x+1,y+1));
    }
  }
  segments.forEach(([a,b])=>{add(a);add(b)});
  segments.forEach((s,j)=>segments.slice(0,j).forEach(t=>{const p=meet(s,t);if(p)add(p)}));
  const links=points.map(()=>new Set());
  for(const [a,b] of segments){
    const ids=points.map((p,j)=>area(a,b,p)<1e-6&&dist(a,p)+dist(b,p)<=dist(a,b)+1e-6?j:-1).filter(j=>j>=0);
    for(const x of ids)for(const y of ids)links[x].add(y);
  }
  // Continue through a grid vertex when adjacent diagonals line up.
  for(const [x,p] of points.entries())for(const a of links[x])for(const b of links[x]){
    if(a!==b&&area(p,points[a],points[b])<1e-6){links[a].add(b);links[b].add(a)}
  }
  const bins=[0,0,0,0];
  triples(points,(a,b,c)=>{if(links[a].has(b)&&links[b].has(c)&&links[c].has(a))bins[[a,b,c].filter(x=>x<corners).length]++});
  const name=polygon?'바깥 다각형의 꼭짓점':'가로선과 세로선이 만나는 점';
  const pic=key=>frame('삼각형 세기',258,segments.map(s=>edge(...s)).join('')+(key?points.map((p,j)=>dot(...p,3,j<corners?pink:green,'none')).join(''):''));
  return task('그림의 선을 따라 만들 수 있는 크고 작은 삼각형은 모두 몇 개인지 구하여라.'+(d?'':' '+name+'을 세 곳 모두 쓰는 삼각형은 '+bins[3]+'개이다.'),
    sum(bins)+'개',name+'을 빨간색으로 표시합니다. 빨간 점을 꼭짓점으로 쓰는 수에 따라 나눕니다.\n'+bins.map((v,j)=>j+'곳인 경우 '+v+'개').join(', ')+'.\n'+bins.join('＋')+'＝'+sum(bins)+'개입니다.',
    '작은 삼각형 여러 개를 합한 모양도 살펴보세요.',pic(false),pic(true));
}
function dots(i,d,square){
  const w=(square?4+d:3+Math.max(0,d-1))+i%2,h=square?4+d:3+Math.max(0,d-1);
  const missing=Math.floor(i/2),pts=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((!missing||y*w+x!==[0,0,1,w+1][missing])&&(d!==1||i!==0||x+y!==0&&x+y!==w+h-2))pts.push([x,y]);
  const scale=210/Math.max(w-1,h-1),xy=([x,y])=>[270+(x-(w-1)/2)*scale,131+(y-(h-1)/2)*scale];
  const pic=frame('점판',262,pts.map(p=>dot(...xy(p),4,blue,blue,1)).join(''));
  if(square){
    const gains=new Map(),has=(x,y)=>pts.some(([a,b])=>a===x&&b===y);
    for(const [x,y] of pts)for(let a=1;a<w;a++)for(let b=0;b<h;b++)
      if(has(x+a,y+b)&&has(x-b,y+a)&&has(x+a-b,y+a+b))gains.set(a*a+b*b,[a,b]);
    const keys=[...gains.keys()].sort((a,b)=>a-b);
    return task('그림의 점 네 개를 꼭짓점으로 하여 만들 수 있는 정사각형의 크기는 모두 몇 가지인지 구하여라. 기울어져도 크기가 같으면 한 가지로 센다.'+(d?'':' 가로로 놓인 변부터 찾아라.'),
      keys.length+'가지','한 변을 따라 가로로 a칸, 세로로 b칸 가면 넓이는 a×a＋b×b입니다. 나머지 두 꼭짓점에도 점이 있는지 확인합니다.\n'+keys.map(k=>'('+gains.get(k).join(', ')+') → '+k).join(', ')+'\n같은 넓이를 한 번씩 세면 '+keys.length+'가지입니다.',
      '변 하나를 직각으로 돌렸을 때에도 끝에 점이 있어야 합니다.',pic);
  }
  const bins=Array(w).fill(0);
  triples(pts,(a,b,c)=>{
    const [x,y,z]=[dist(pts[a],pts[b]),dist(pts[b],pts[c]),dist(pts[c],pts[a])];
    const j=x===y?b:y===z?c:z===x?a:-1;
    if(j>=0)bins[pts[j][0]]++;
  });
  return task('그림의 점 세 개를 꼭짓점으로 하는 이등변삼각형은 모두 몇 개인지 구하여라. 위치가 다르면 따로 센다.'+(d?'':' 길이가 같은 두 변이 만나는 점이 맨 왼쪽 줄에 있는 것은 '+bins[0]+'개이다.'),
    sum(bins)+'개','한 점을 정하고 그 점에서 같은 거리에 있는 두 점을 짝짓습니다. 세 점이 한 줄에 있으면 뺍니다. 꼭짓점이 놓인 세로줄별로 왼쪽부터 더하면 '+bins.join('＋')+'＝'+sum(bins)+'개입니다.',
    '길이가 같은 두 변이 만나는 점을 하나씩 정하세요.',pic);
}
// Three families of parallel lines. Classify each quadrilateral by its
// parallel sides; a parallelogram occurs under two different directions.
function mesh(i,d){
  const n=3+d+i%2,points=[],segments=[];
  const omitted=[[],[[0,1]],[[0,2]],[[0,1],[1,1]],[[0,1],[1,2]]][Math.floor(i/2)];
  for(let x=0;x<=n;x++)for(let y=0;y<=n-x;y++)points.push([x,y,n-x-y]);
  const pos=([x,y,z])=>[270+250*(x-y)/n,232-216*z/n];
  const buckets=[0,0,0],pairs=[[],[],[]];
  for(let k=0;k<3;k++)for(let t=0;t<n;t++){
    if(omitted.some(([a,b])=>a===k&&b===t))continue;
    const row=points.filter(p=>p[k]===t);
    segments.push(edge(pos(row[0]),pos(row.at(-1))));
    row.forEach((a,j)=>row.slice(j+1).forEach(b=>pairs[k].push([a,b])));
  }
  const joins=(a,b)=>a.some((v,k)=>v===b[k]&&!omitted.some(([x,y])=>x===k&&y===v));
  let twice=0;
  pairs.forEach((rows,k)=>rows.forEach(([a,b],j)=>rows.slice(j+1).forEach(([p,q])=>{
    if(a[k]===p[k]||!joins(a,p)||!joins(b,q))return;
    buckets[k]++;
    if(dist(a,b)===dist(p,q))twice++;
  })));
  const total=sum(buckets)-twice/2;
  return task('그림에 그어진 선을 따라 만들 수 있는 사각형은 모두 몇 개인지 구하여라.'+(d?'':' 평행사변형은 '+twice/2+'개이다.'),
    total+'개','변의 방향이 세 가지이므로 마주 보는 두 변 중 적어도 한 쌍은 평행합니다. 평행한 두 선분을 고르고 양 끝을 이을 수 있는지 살펴봅니다.\n오른쪽 위로 뻗는 방향, 왼쪽 위로 뻗는 방향, 가로 방향에서 각각 '+buckets.join(', ')+'개입니다. 평행사변형은 두 번씩 세었으므로 '+buckets.join('＋')+'−'+twice/2+'＝'+total+'개입니다.',
    '평행한 두 변을 먼저 고르세요.',frame('세 방향의 선분',250,segments.join('')));
}
const alphabet='ㄱㄴㄷㄹ';
function productCases(n){
  const by=new Map();
  for(let a=10**(n-1);a<10**n;a++){
    const s=String(a);
    if(new Set(s).size!==n)continue;
    for(let m=2;m<=9;m++){
      const b=String(a*m);
      if(b.length!==4||[...b].some(t=>!s.includes(t))||n===4&&new Set(b).size!==4)continue;
      const pattern=[...b].map(t=>alphabet[s.indexOf(t)]).join('');
      for(const v of [String(m),...(s.includes(String(m))?[alphabet[s.indexOf(String(m))]]:[])]){
        const key=v+pattern,rows=by.get(key)||[];
        rows.push({a,m,v,pattern});by.set(key,rows);
      }
    }
  }
  return [...by.values()].filter(x=>x.length===1).flat().filter(x=>x.a!==1089&&x.a!==748);
}
function differences(){
  const data=new Map();
  for(let a=1;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)for(let r=0;r<10;r++){
    if(new Set([a,b,c,r]).size<4)continue;
    for(let p=1;p<a;p++){
      const f=100*a+10*b+c,g=100*a+10*r+b,j=100*p+10*c+b;
      const diff=f-j,l=g-diff;
      if(diff<100||diff%10!==r||l<100||l%10!==c)continue;
      const x=String(diff).slice(0,2),y=String(l).slice(0,2);
      const digits=[...new Set(p+x+y)];
      if(digits.some(v=>[a,b,c,r].includes(+v)))continue;
      const key=[p,x,y].join('/');
      const rows=data.get(key)||[];rows.push({p,x,y,digits,f,g,j,l,r,diff});data.set(key,rows);
    }
  }
  return [...data.values()].filter(v=>v.length===1).flat();
}
const factors=[];
for(let a=2;a<=11;a++)for(let b=2;b<=7;b++){
  const x=2**a,y=5**b;
  if(!String(x*y).includes('0')||/[0]/.test(''+x+y)||x*y===100000)continue;
  factors.push([x,y,a,b]);
}
const cases=[productCases(3),productCases(4),differences()];
function arithmetic(k,i,d){
  if(k===8){
    const [x,y,a,b]=factors[i],s=x*y;
    return task('두 자연수의 곱은 '+s.toLocaleString('en-US')+'이다. 두 수에 숫자 0이 하나도 없을 때 두 수를 구하여라.'+(!d?' 이 곱은 2를 '+a+'번, 5를 '+b+'번 곱한 수이다.':d===2?' 이 두 수의 차도 구하여라.':''),
      [x,y].sort((a,b)=>a-b).join(', ')+(d===2?' / '+Math.abs(x-y):''),'주어진 곱을 2로 계속 나누면 '+a+'번 나누고 '+y+'가 남습니다. 이 수는 5를 '+b+'번 곱한 값입니다. 한 수에 2와 5가 함께 있으면 끝에 0이 생기므로 두 종류를 따로 모읍니다. '+x+'×'+y+'＝'+s+'입니다.'+(d===2?' 두 수의 차는 '+Math.abs(x-y)+'입니다.':''),
      '일의 자리가 0이 되려면 어떤 두 수가 곱해져야 할까요?');
  }
  const v=cases[k-9][i];
  const intro='같은 글자는 같은 숫자이고 서로 다른 글자는 다른 숫자이다. 맨 앞자리에는 0이 올 수 없다.\n';
  if(k===11){
    const {p,x,y,digits,f,g,j,l,r,diff}=v;
    return task(intro+'글자에는 '+digits.join(', ')+' 중 어느 숫자도 쓸 수 없다.\nㄱㄴㄷ − '+p+'ㄷㄴ ＝ '+x+'ㄹ\nㄱㄹㄴ − '+y+'ㄷ ＝ '+x+'ㄹ\nㄹ과 ㄱㄹㄴ을 구하여라.'+(!d?' 두 식의 일의 자리에서 빼는 순서를 비교하여라.':d===2?' 두 식에서 빼는 수의 합도 구하여라.':''),
      'ㄹ은 '+r+', ㄱㄹㄴ은 '+g+(d===2?' / '+(j+l):''),
      '일의 자리에서 ㄷ과 ㄴ을 서로 바꿔 뺍니다. 한쪽만 받아내리므로 두 차를 더하면 10입니다. 따라서 ㄹ은 5이고 ㄴ과 ㄷ의 차도 5입니다. 금지된 숫자를 빼고 십의 자리까지 맞춰 보면 '+f+'−'+j+'＝'+diff+', '+g+'−'+l+'＝'+diff+'입니다.'+(d===2?' '+j+'＋'+l+'＝'+(j+l)+'입니다.':''),
      '일의 자리에서 어느 쪽이 받아내리는지 살펴보세요.');
  }
  const {a,m,v:mult,pattern}=v,s=String(a),what=k===9?'ㄱ':'ㄱㄴㄷㄹ';
  let carry=0;
  const steps=[...s].reverse().map(t=>{const v=+t*m+carry,step=t+'×'+m+'＋'+carry+'＝'+v;carry=Math.floor(v/10);return step});
  return task(intro+alphabet.slice(0,s.length)+' × '+mult+' ＝ '+pattern+'\n'+what+'에 알맞은 수를 구하여라.'+(!d?' ㄴ은 '+s[1]+'이다.':d===2?' 곱의 각 자리 숫자의 합도 구하여라.':''),
    (k===9?s[0]:s)+(d===2?' / '+sum([...String(a*m)].map(Number)):''),
    '일의 자리부터 곱해 끝자리와 같은 글자가 맞는지 확인하고, 올림을 다음 자리에 더합니다. '+steps.join(', ')+'.\n'+a+'×'+m+'＝'+a*m+'입니다. 따라서 '+what+'에 들어가는 수는 '+(k===9?s[0]:s)+'입니다.'+(d===2?' '+[...String(a*m)].join('＋')+'＝'+sum([...String(a*m)].map(Number))+'입니다.':''),
    '일의 자리끼리 곱한 결과에서 끝자리와 올림을 따로 보세요.');
}
function angles(k,i,d){
  const right=k===7,para=k===12;
  let pic='',aux='',question,why,a,hint;
  if(right){
    const factor=2+i%3,small=[18,13,10][i%3]+Math.floor(i/3),big=small*factor,total=small+big;
    const reach=190/(Math.tan(rad(small))+Math.tan(rad(big)));
    const x=170+reach,p=[170,42+reach*Math.tan(rad(small))];
    pic=edge([38,42],[510,42])+edge([38,232],[510,232])+edge([x,42],p)+edge(p,[x,232])+
      word([40,29],'㉮')+word([40,256],'㉯')+word([80,29],'ㄱ')+word([x,29],'ㄴ')+word([144,p[1]+16],'ㄷ')+word([x,254],'ㄹ')+word([80,254],'ㅁ');
    aux=line('M170 '+p[1]+'H500',pink,2,'none','6 5');
    question='두 직선 ㉮와 ㉯는 평행하다. 각 ㄴㄷㄹ은 '+total+'°이고 각 ㅁㄹㄷ은 각 ㄱㄴㄷ의 '+factor+'배이다. 각 ㅁㄹㄷ은 몇 도인지 구하여라.';
    hint='ㄷ을 지나는 평행선을 그어 보세요.';
    why='ㄷ에서 평행선을 그으면 엇각이 같으므로 두 각의 합은 '+total+'°입니다. 작은 각은 '+total+'°÷'+(factor+1)+'＝'+small+'°이므로 큰 각은 '+small+'°×'+factor+'＝'+big+'°입니다.';
    a=big;
  }else if(para){
    const b=48+i,r=160,x=r*Math.cos(rad(b)),y=218-r*Math.sin(rad(b));
    const A=[68+x,y],B=[68,218],C=[68+2*x,218],D=[68+3*x,y],E=[C[0]+r,218];
    pic=poly([A,B,C,D])+edge(A,C)+edge(C,E)+edge(A,E)+
      [A,B,C,D,E].map(([x,y],j)=>word([x,y+(y===218?23:-12)],'ㄱㄴㄷㄹㅁ'[j])).join('');
    question='평행사변형 ㄱㄴㄷㄹ에서 변 ㄴㄷ을 ㄷ 쪽으로 늘여 점 ㅁ을 찍었습니다. ㄱㄴ, ㄱㄷ, ㄷㅁ의 길이가 같고 각 ㄱㄴㄷ이 '+b+'°일 때, 각 ㄹㄱㅁ은 몇 도입니까?';
    hint='길이가 같은 두 변을 가진 삼각형을 두 개 찾아보세요.';
    why='각 ㄴㄷㄱ도 '+b+'°입니다. 이 각은 삼각형 ㄱㄷㅁ의 외각이므로 같은 두 밑각의 합과 같습니다. 각 ㄱㅁㄷ은 '+b+'°÷2＝'+b/2+'°입니다. ㄱㄹ과 ㄷㅁ은 평행하므로 엇각인 각 ㄹㄱㅁ도 같습니다.';
    a=b/2;
  }else{
    const top=50+2*i,b=90-top/2,H=206,x=H/Math.tan(rad(b)),t=Math.tan(rad(90-b/2)),m=H*x/(H+x*(1+t));
    const A=[270,32],B=[270-x,238],C=[270+x,238],D=[270+m,32+H*m/x],E=[270-m,D[1]],F=[270+m,238];
    // Choose the crossbar so the two internal bisectors meet over the midpoint.
    const S=[270,238-m];
    pic=poly([A,B,C])+edge(E,D)+edge(D,F)+edge(E,S,green)+edge(S,F,green)+
      line('M'+pt([D[0]-9,D[1]])+'v9h9',blue,1.5)+
      [A,B,C,D,E,F,S].map(([x,y],j)=>word([x+[0,-14,14,18,-18,0,-18][j],y+[-11,5,5,4,4,22,9][j]],'ㄱㄴㄷㄹㅁㅂㅅ'[j])).join('');
    question='ㄱㄴ과 ㄱㄷ의 길이가 같고 각 ㄴㄱㄷ은 '+top+'°, 각 ㅁㄹㅂ은 직각입니다. 각 ㄴㅁㄹ과 각 ㄴㅂㄹ의 이등분선이 만나는 점이 ㅅ일 때 각 ㅁㅅㅂ은 몇 도입니까?';
    hint='사각형 ㄴㅁㄹㅂ에서 두 각의 합을 먼저 구하세요.';
    a=270-(270-b)/2;
    why='삼각형의 밑각은 (180°−'+top+'°)÷2＝'+b+'°입니다. 사각형 ㄴㅁㄹㅂ에서 ㅁ과 ㅂ의 각을 더하면 360°−90°−'+b+'°＝'+(270-b)+'°입니다. 사각형 ㅁㄹㅂㅅ에서는 두 각이 각각 반이므로 360°−90°−'+(270-b)+'°÷2＝'+a+'°입니다.';
  }
  return task(question+(!d?' '+hint:d===2?' 이 각의 한 변을 연장해 이 각과 일직선을 이루는 이웃한 각의 크기도 구하세요.':''),
    a+'°'+(d===2?', '+(180-a)+'°':''),why+(d===2?' 이웃한 각은 180°−'+a+'°＝'+(180-a)+'°입니다.':''),hint,frame('각의 크기',270,pic),
    right?frame('평행한 보조선',270,pic+aux):'');
}

const ngon=n=>({3:'정삼각형',4:'정사각형',5:'정오각형',6:'정육각형',8:'정팔각형',10:'정십각형'}[n]||'정'+n+'각형');
function corner(a,b,c,r=14){
  const vec=p=>sub(p,b).map(v=>v*r/Math.sqrt(dist(p,b)));
  const u=vec(a),v=vec(c);
  return line('M'+pt(b.map((x,j)=>x+u[j]))+'a'+r+' '+r+' 0 0 '+Number(cross(u,v)>0)+' '+pt(sub(v,u)),pink,2);
}
function star(n,s,x){
  const a=ring(n,x,132,112);
  return a.map((p,j)=>edge(p,a[(j+s)%n])+corner(a[(j+s)%n],p,a[(j+n-s)%n],12)).join('');
}
const starSizes=[[5,2],[7,2],[9,2],[11,2],[13,2],[7,3],[8,3],[10,3],[11,3],[13,3]];
const polygons=[5,6,8,9,10,12,15,16];
function shapes(k,i,d){
  let q,ans,why,hint,pic,extra,more,derive;
  if(k===13||k===17){
    const dual=k===17,[n,s]=dual?[[5,2],[7,2],[9,2],[11,2]][i%4]:starSizes[i];
    pic=star(n,s,dual?140:270);
    q='그림에서 빨간색으로 표시한 각의 합을 '+(dual?'왼쪽과 오른쪽에서 각각 ':'')+'구하여라.';
    hint='별을 따라 처음 자리로 돌아올 때까지 몇 바퀴 도는지 살펴보세요.';
    ans=(n-2*s)*180+'°';
    why='별의 선을 따라가면 '+s+'바퀴 돕니다. 꼭짓점마다 표시한 각과 방향을 바꾸는 각의 합이 180°이므로 '+n+'×180°−'+s+'×360°＝'+ans+'입니다.';
    if(dual){
      const m=6+Math.floor(i/4),p=ring(m,401,128,112,90+180/m),a=ring(4,401,111,47,135);
      const v=p.concat(a);
      pic+=poly(v)+v.map((b,j)=>corner(v[(j+v.length-1)%v.length],b,v[(j+1)%v.length],10)).join('');
      ans+=', '+m*180+'°';
      why+=' 오른쪽 그림의 아래 두 점과 안쪽 사각형의 아래 두 점을 각각 이으면 교점의 맞꼭지각이 같습니다. 두 삼각형의 밑각 합이 같아 바깥 '+m+'각형과 안쪽 사각형의 내각을 더하면 됩니다. '+(m-2)+'×180°＋360°＝'+m*180+'°입니다.';
      extra=' 두 합의 차도 구하여라.';more=Math.abs(m-n+2*s)+'×180°＝'+Math.abs(m-n+2*s)*180+'°';derive=Math.abs(m-n+2*s)*180+'°';
    }else{
      extra=' 이 합이 어느 볼록다각형의 내각의 합과 같은지도 구하여라.';derive=(n-2*s+2)+'각형';more='180°로 나눈 몫에 2를 더하면 '+derive+'입니다.';
    }
  }else if(k===14){
    const center=[3,4,6,10,5,6,8,12][i],pieces=i<4?2:1;
    const gap=360-(180-360/center),a=gap/2;
    pic=poly(ring(center,270,132,104))+word([270,142],ngon(center));
    q=pieces===2?'그림의 정다각형의 각 변에 같은 정다각형을 하나씩 붙입니다. 한 꼭짓점에서 이웃한 두 도형이 틈이나 겹침 없이 만나려면 어떤 정다각형을 붙여야 합니까?':
      '그림의 정다각형과 똑같은 도형 두 개를 한 변끼리 맞붙였습니다. 그 변의 한 끝점에서 남은 각을 정다각형 하나로 채우려면 어떤 도형이 필요합니까?';
    const angle=pieces===2?a:2*360/center;
    const target=360/(180-angle);
    ans=ngon(target);hint='한 꼭짓점에 모인 각의 합은 360°입니다.';
    why='그림의 한 내각은 180°−360°÷'+center+'＝'+(360-gap)+'°입니다. '+(pieces===2?'남은 '+gap+'°를 똑같이 둘로 나누면':'360°에서 두 내각의 합을 빼면')+' 필요한 내각은 '+angle+'°입니다. 360°÷(180°−'+angle+'°)＝'+target+'이므로 '+ans+'입니다.';
    extra=' 새로 붙이는 도형 한 개의 대각선 수도 구하세요.';derive=target*(target-3)/2+'개';more=target+'×'+(target-3)+'÷2＝'+derive+'입니다.';
  }else if(k===18){
    const n=[6,8,9,10,12,15,16,18,20,24,30,36][i],b=90-180/n;
    const v=[[140,202],[400,202],[400-110/Math.tan(rad(b)),92],[140+110/Math.tan(rad(b)),92]];
    pic=poly(v)+corner(v[1],v[0],v[3],24)+word([202,185],b+'°')+corner(v[0],v[1],v[2],24)+word([338,185],b+'°');
    q='그림과 같은 사다리꼴을 짧은 밑변이 안쪽을 향하도록 비스듬한 변끼리 이어 붙입니다. 한 바퀴를 채우려면 모두 몇 장이 필요합니까?';
    ans=n+'장';hint='비스듬한 두 변을 늘여 삼각형을 만드세요.';
    why='두 변을 늘여 만든 삼각형의 꼭짓각은 180°−'+b+'°×2＝'+360/n+'°입니다. 한 바퀴를 이 각으로 나누면 360°÷'+360/n+'°＝'+ans+'입니다.';
    extra=' 안쪽에 생긴 다각형의 내각의 합도 구하세요.';derive=(n-2)*180+'°';more='('+n+'−2)×180°＝'+derive+'입니다.';
  }else{
    const n=polygons[i],b=180/n,a=180-2*b;
    const v=ring(n,270,144,112,-90-540/n),[A,B,C,D]=v,P=meet([A,C],[B,D]);
    // Magnify the two marked angles on polygons with short sides.
    const detail=(B,C,P)=>edge(B,C)+edge(B,P)+edge(C,P)+corner(B,P,C,16)+(k===16?corner(P,C,B,26):'');
    pic='<g transform="translate(-144 0)">'+poly(v)+edge(A,C)+edge(B,D)+corner(B,P,C,8)+(k===16?corner(P,C,B,13):'')+'</g>';
    const h=108*Math.tan(rad(b));
    pic+=detail([277,98],[493,98],[385,98+h])+word([385,224],'교점 위쪽 확대',green);
    q=ngon(n)+'에 그림처럼 두 대각선을 그었습니다. 빨간색으로 표시한 '+(k===16?'두 각의 합':'각의 크기')+'은 몇 도입니까?';
    hint='이웃한 두 변의 길이가 같은 삼각형을 찾으세요.';
    ans=(k===16?a+b:a)+'°';
    why='한 외각은 360°÷'+n+'＝'+2*b+'°입니다. 이웃한 두 변이 만드는 이등변삼각형의 밑각은 '+b+'°입니다. 교점 위 삼각형의 두 밑각이 각각 '+b+'°이므로 교점의 각은 180°−2×'+b+'°＝'+a+'°입니다.'+(k===16?' 두 각의 합은 '+a+'°＋'+b+'°＝'+ans+'입니다.':'');
    extra=' 교점에서 표시한 각과 이웃한 각의 크기도 구하세요.';derive=2*b+'°';more='180°−'+a+'°＝'+derive+'입니다.';
  }
  return task(q+(!d?' '+hint:d===2?extra:''),ans+(d===2?' / '+derive:''),why+(d===2?' '+more:''),hint,frame('각의 관계',270,pic));
}
const sizes=[105,20,10,8,9,8,10,30,factors.length,...cases.map(a=>a.length),30,10,8,8,8,16,12];
export const newLimits=new Map(ids.map((id,j)=>[id,sizes[j]]));
export function buildMore(id,i,d){
  const k=ids.indexOf(id);
  if(k===0)return route(i,d);
  if([1,7,12].includes(k))return angles(k,i,d);
  if(k===2||k===4)return triangles(i,d,k===2);
  if(k===3||k===5)return dots(i,d,k===3);
  if(k===6)return mesh(i,d);
  if(k<12)return arithmetic(k,i,d);
  return shapes(k,i,d);
}
