export function advisor(host,{crumbs,course}){
  const root=document.createElement('section');
  root.className='page advice';
  root.innerHTML=crumbs(['학습 어드바이저'])+
    '<h1>어떤 문제에서 막혔나요?</h1>'+
    '<section class="advice-intro"><h2>단원에서 문제를 고르거나 사진으로 찾아보세요.</h2>'+
    '<p>힌트를 하나씩 열어 보고, 손글씨 풀이를 따라가 보세요. 문제 아래 계통도에서는 먼저 익힐 내용과 다음에 배울 내용을 볼 수 있어요.</p>'+
    '<p>단원별 문제에서 여러 문제를 고르면 유사문제를 문제지로 인쇄할 수 있어요. 문제 옆에 바꾸기가 있으면 그 문제만 다시 만들 수 있어요.</p>'+
    '<a href="#search">글이나 사진으로 찾기 →</a></section>';
  if(course){
    const first=document.createElement('a');
    first.href='#chapters';
    first.textContent=course.name+' 목차 →';
    const intro=root.querySelector('.advice-intro');
    intro.insertBefore(first,intro.querySelector('a'));
  }
  host.replaceChildren(root);
}
