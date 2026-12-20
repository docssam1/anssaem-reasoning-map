// Browser versions of the 1c1/1t2, 1y1, 1y3, 3y2, 13y1 and 25t4
// parameter rules. Index each tuple once, so the teacher key can replay it.
function prices(fruit) {
  return ([a,b,c,d])=>{
    const low=(fruit?200:220)+50*a, high=low+100+50*b, x=4+c, y=4+d;
    const n=x+y, total=low*x+high*y, extra=total-low*n;
    const [first,second,unit]=fruit?['귤','배','개']:['연필','펜','자루'];
    return {
      prompt:`${first} 한 ${unit}에 ${low}원, ${second} 한 ${unit}에 ${high}원입니다. 두 종류를 합하여 ${n}${unit} 사고 ${total.toLocaleString('ko-KR')}원을 냈습니다. ${fruit?'귤은 몇 개 샀습니까?':'연필과 펜을 각각 몇 자루씩 샀습니까?'}`,
      answer:fruit?`${x}개`:`연필 ${x}자루, 펜 ${y}자루`,
      solution:`① 차이　${high}−${low}=${high-low}원
② 우기기　모두 ${first}만 샀다면 ${low}×${n}=${low*n}원입니다.
③ 실제와의 차이　${total}−${low*n}=${extra}원
④ ③ ÷ ①　${fruit?'배는':'펜은'} ${extra}÷${high-low}=${y}${unit}입니다. ${fruit?'귤은':'연필은'} ${n}−${y}=${x}${unit}입니다.`
    };
  };
}
function coins([m,p,k]){
  const month=[1,4,5,6,7,8,9,10,11,12][m],days=[4,6,9,11].includes(month)?30:31;
  const [a,b]=[[100,500],[50,100],[50,500],[10,100]][p],count=4+k;
  const base=days*a,extra=count*(b-a),total=base+extra;
  return {
    prompt:`${month}월 한 달 동안 날마다 ${a}원짜리 또는 ${b}원짜리 동전을 한 개씩 저금했습니다. 모두 ${total.toLocaleString('ko-KR')}원을 모았다면 ${b}원짜리 동전은 몇 개입니까?`,
    answer:count+'개',
    solution:`① 차이　${b}−${a}=${b-a}원
② 우기기　${month}월은 ${days}일입니다. 모두 ${a}원짜리라면 ${a}×${days}=${base}원입니다.
③ 실제와의 차이　${total}−${base}=${extra}원
④ ③ ÷ ①　한 개를 바꿀 때마다 ${b-a}원씩 늘어나므로 ${b}원짜리는 ${extra}÷${b-a}=${count}개입니다.`
  };
}
function milk([p,a,d,k]){
  const packs=p+2, low=(25+a)*10, high=low+(d+3)*10, days=2+k;
  const diff=packs*(high-low),base=packs*low*30,total=base+diff*days;
  return {
    prompt:`6월 한 달 동안 날마다 우유를 ${packs}팩씩 샀습니다. 한 팩에 ${low}원이던 우유값이 ${high}원으로 올랐습니다. 6월에 낸 우유값이 모두 ${total.toLocaleString('ko-KR')}원이라면 6월 며칠부터 값이 올랐습니까?`,
    answer:31-days+'일',
    solution:`① 차이　하루에 더 내는 돈은 (${high}−${low})×${packs}=${diff}원입니다.
② 우기기　값이 그대로라면 ${low}×${packs}×30=${base}원입니다.
③ 실제와의 차이　${total}−${base}=${total-base}원
④ ③ ÷ ①　오른 값으로 산 날은 ${total-base}÷${diff}=${days}일입니다. 30일을 포함하므로 30−${days}+1=${31-days}, 6월 ${31-days}일부터입니다.`
  };
}
function steps([i,j,k]){
  const start=i+2, step=j+3, index=k+16, end=start+(index-1)*step;
  return {
    prompt:`${start}부터 ${step}씩 뛰어 세면 ${start}, ${start+step}, ${start+step*2}, …, ${end} 순서로 수가 이어진다. 마지막 수는 처음부터 몇 번째 수인지 구하여라.`,
    answer:index+'번째',
    solution:`한 번에 늘어난 수는 ${step}입니다. (${end}−${start})÷${step}=${index-1}번 뛰었습니다. 처음 수도 세므로 ${index-1}+1=${index}번째입니다.`
  };
}
function reverse([i,j,k,l,h]){
  const times=j+2, div=k+2, x=(i+12)*div, add=(l+1)*div, sub=h+4;
  const product=x*times, sum=product+add, quotient=sum/div, end=quotient-sub;
  return {
    prompt:`어떤 수를 ${times}배 한 뒤 ${add}만큼 더하고 ${div}${div===3?'으로':'로'} 나누었다. 마지막으로 ${sub}만큼 빼면 ${end}${'013678'.includes(String(end%10))?'이':'가'} 된다. 처음 수는 얼마인가?`,
    answer:String(x),
    solution:`마지막 계산부터 거꾸로 풀어 봅니다. ${end}+${sub}=${quotient}, ${quotient}×${div}=${sum}, ${sum}−${add}=${product}, ${product}÷${times}=${x}입니다.`
  };
}
function notebooks([i,j,k,l]){
  const n=i+8,price=(j+20)*10,lossPer=(k+1)*10,profitPer=(l+1)*10;
  const cost=price+lossPer,high=cost+profitPer,loss=n*lossPer,profit=n*profitPer;
  return {
    prompt:`문구점에서 공책을 한 권에 ${price}원씩 모두 팔면 ${loss}원의 손해를 보고, 한 권에 ${high}원씩 팔면 ${profit}원의 이익을 본다. 공책 한 권의 원가를 구하여라.`,
    answer:cost+'원',
    solution:`한 권의 판매 가격 차이는 ${high}−${price}=${high-price}원입니다. 손해에서 이익으로 바뀌므로 전체 금액의 차이는 ${loss}+${profit}=${loss+profit}원입니다. 공책은 ${loss+profit}÷${high-price}=${n}권입니다. 한 권당 손해가 ${loss}÷${n}=${lossPer}원이므로 원가는 ${price}+${lossPer}=${cost}원입니다.`
  };
}

const rules=new Map([
  ['b976e6f588f733a73f',[[20,14,16,16],prices(true)]],
  ['415841070d40182575',[[20,14,16,16],prices(false)]],
  ['5d27f45b4d3b681e4b',[[10,4,24],coins]],
  ['618b3de23c16d22f37',[[2,24,7,27],milk]],
  ['013d0e08c4883bc62a',[[33,10,53],steps]],
  ['c5cd8f5d7f2cd20c71',[[37,4,3,5,20],reverse]],
  ['ad4d3427e445197652',[[23,61,10,9],notebooks]]
]);
export function capacity(id){
  return rules.get(id)?.[0].reduce((p,n)=>p*n,1)??0;
}
export function numbered(id,index){
  if(!Number.isInteger(index)||index<0||index>=capacity(id))return null;
  const [radices,make]=rules.get(id);
  const ref='a'+id+index.toString(16).padStart(5,'0');
  const args=radices.map(n=>{const digit=index%n;index=Math.floor(index/n);return digit});
  return {...make(args),ref,source:id,version:'numbers1',kind:'반복 생성',canSwap:true,visual:''};
}
