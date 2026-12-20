import {routes} from './types.js';
import {board} from './boards.js';
// Teacher-only lessons. The video is requested only on an explicit play action.
const lessons={
 1:[
  [8,'우기기란?','한 가지라고 정해 보고, 실제와 얼마나 다른지 살펴봐요.'],
  [69,'그림','도깨비 10마리의 뿔은 모두 16개예요. 뿔이 1개인 도깨비는 몇 마리일까요?'],
  [260,'표','뿔 1개짜리와 3개짜리를 한 마리씩 바꿔요.'],
  [371,'우기기 네 단계','① 차이　3 − 1 = 2개\n② 우기기　10 × 1 = 10개\n③ 실제와의 차이　16 − 10 = 6개\n④ ③ ÷ ①　6 ÷ 2 = 3마리\n바꾼 3마리는 뿔이 3개예요. 뿔이 1개인 도깨비는 10 − 3 = 7마리예요.'],
  [483,'식','○는 뿔이 1개인 도깨비 수, △는 3개인 도깨비 수예요.\n○ + △ = 10\n○ + △ + △ + △ = 16\n같은 부분을 빼면 △ + △ = 6이에요.'],
  [584,'수직선','−1에서 0까지 한 칸, 0에서 +3까지 세 칸이에요. 모두 네 칸이죠.\n−2와 +4는 여섯 칸, −4와 −1은 세 칸 차이예요.'],
  [757,'자전거와 자동차','15대가 모두 자동차라면 바퀴는 60개예요. 실제로는 40개예요.\n(60 − 40) ÷ (4 − 2) = 10대\n자동차 대신 자전거가 10대 있었어요.']
 ],
 2:[
  [8,'수와 숫자','숫자 7과 2로 수 72를 써요. 수는 하나, 쓴 숫자는 두 개예요.'],
  [86,'수 세기','3부터 72까지는 몇 개일까요? 1부터 72까지에서 1과 2만 빼요.\n72 − 2 = 72 − 3 + 1 = 70개'],
  [157,'숫자 세기','한 자리 수는 9개, 두 자리 수는 90개예요.\n9 × 1 + 90 × 2 = 189개'],
  [430,'앞자리의 0','00부터 99까지 두 자리로 쓰면 3은 각 자리에 10번씩 나와요.\n1부터 99까지 쓸 때는 00과 앞자리의 0을 쓰지 않아요. 0은 10, 20, …, 90에 한 번씩, 모두 9번이에요.'],
  [650,'범위로 나누기','1부터 376까지 숫자 3을 세어 봐요.\n1~99, 100~199, 200~299에서 각각 20번이에요.\n300~376에서는 77 + 10 + 8 = 95번이에요.\n20 × 3 + 95 = 155번'],
  [760,'자리를 고정하기','3□□는 300부터 376까지 77번이에요.\n□3□는 30~39부터 330~339까지 40번이에요.\n□□3은 3부터 373까지 38번이에요.\n77 + 40 + 38 = 155번']
 ],
 3:[
  [0,'수열이란?','수를 차례로 늘어놓은 줄이에요. 가로로도, 세로로도 놓을 수 있어요. 먼저 이웃한 두 수를 비교해 봐요.'],
  [64,'늘어난 수와 줄어든 수','1, 3, 5, 7, …에서 한 번에 늘어난 수는 2예요.\n거꾸로 7, 5, 3, 1로 읽으면 한 번에 줄어든 수는 2예요.\n\n열두 번째 수까지는 11번 뛰어요.\n1 + 2 × 11 = 23'],
  [128,'57은 몇 번째 수일까요?','1에서 57까지 2씩 몇 번 뛰었나요?\n(57 − 1) ÷ 2 = 28번\n출발한 수도 세면 28 + 1 = 29번째예요.'],
  [193,'홀수를 더하면','1부터 홀수를 차례로 더해요.\n1 + 3 + 5 + 7 = 4 × 4 = 16\n1부터 57까지는 홀수가 29개예요.\n29 × 29 = 841'],
  [258,'짝수를 더하면','2부터 짝수를 차례로 더해요.\n2 + 4 + 6 = 3 × 4 = 12\n더한 수의 개수에 그보다 1 큰 수를 곱해요.'],
  [323,'두 배씩 커질 때','1, 2, 4, 8, 16, …\n첫째 수 1에 2를 아홉 번 곱하면 열 번째 수 512가 돼요.'],
  [391,'늘어난 수가 달라질 때','1, 2, 4, 7, 11, 16, 22, …\n늘어난 수만 읽으면 1, 2, 3, 4, 5, 6이에요.\n일곱 번째 수는 1 + (1 + 2 + 3 + 4 + 5 + 6) = 22예요.'],
  [455,'앞의 수를 더할 때','1, 1, 2, 3, 5, 8, …처럼 앞의 두 수를 더하면 다음 수가 돼요.\n앞의 세 수를 더하는 규칙도 있어요.'],
  [586,'징검다리처럼 건너뛰기','첫째, 셋째, 다섯째 수끼리 읽어 봐요. 둘째, 넷째, 여섯째 수도 따로 읽으면 숨어 있는 규칙을 찾기 쉬워요.'],
  [651,'묶어서 보기','한 묶음에 몇 개씩 들어 있는지 먼저 세어요. 묶음마다 같은 자리에 있는 수를 비교해 봐요.'],
  [714,'54번째 수의 자리','한 묶음에 1개, 2개, 3개, …씩 들어 있어요.\n아홉 묶음까지 1 + 2 + … + 9 = 45개예요.\n54 − 45 = 9이므로 열 번째 묶음의 아홉 번째 자리예요.']
 ],
 4:[
  [0,'정삼각형의 세 변과 세 각','세 변의 길이가 같고 세 각의 크기도 같아요.\n세 각을 더하면 180°이므로 한 각은 180° ÷ 3 = 60°예요.'],
  [53,'밑변을 더 그리면','밑변을 곧게 늘이면 60°인 안쪽 각과 바깥쪽 각이 나란히 놓여요.\n180° − 60° = 120°'],
  [81,'정삼각형을 반으로 접으면','두 변이 포개지도록 접어요. 꼭짓점의 60°가 30°씩 나뉘고 접은 선과 밑변은 직각을 이뤄요.'],
  [106,'짧은 변과 빗변','밑변도 반으로 나뉘어요. 원래 한 변이 6cm라면 짧은 변은 3cm, 빗변은 6cm예요.\n빗변의 길이 = 짧은 변의 길이 × 2'],
  [161,'색종이로 정삼각형 만들기','정사각형을 반으로 접었다 펴서 가운데 선을 만들어요. 꼭짓점 하나가 가운데 선 위에 오도록 접어 보세요. 접기 전과 길이가 같은 변을 찾아보세요.']
 ],
 6:[
  [0,'분모와 분자','피자 한 판을 똑같이 3조각으로 나눠 2조각을 골랐어요.\n아래에 쓴 3은 전체 조각 수, 위에 쓴 2는 고른 조각 수예요.\n2/3 = 2 ÷ 3'],
  [49,'크기가 같은 분수','한 조각을 둘씩 나누면 6조각 중 4조각이에요. 셋씩 나누면 9조각 중 6조각이에요. 고른 양은 같아요.\n2/3 = 4/6 = 6/9\n분자와 분모에 0이 아닌 같은 수를 곱하거나 둘 다 같은 수로 나누어도 크기는 같아요.'],
  [75,'같은 크기끼리 묶으면','3칸 중 2칸, 6칸 중 4칸을 칠했어요. 각 칸의 크기가 같을 때 두 줄을 한데 모으면 9칸 중 6칸이에요.\n(2 + 4) ÷ (3 + 6) = 6/9\n이렇게 묶어도 비율이 그대로인 건 두 분수의 크기가 같기 때문이에요. 분수의 덧셈과 구분해요.'],
  [127,'엇갈려 곱하기','1/2과 2/4의 크기가 같은지 확인해 봐요.\n왼쪽 분자와 오른쪽 분모를 곱하면 1 × 4 = 4예요.\n오른쪽 분자와 왼쪽 분모를 곱해도 2 × 2 = 4예요.'],
  [211,'분수의 크기 비교','4/7 > □/5 에서 □에 들어갈 자연수를 찾아요.\n분모를 35로 맞추면 4 × 5 > □ × 7이에요.\n7 × 2 = 14, 7 × 3 = 21이므로 20보다 작은 쪽은 □가 1이나 2일 때예요.'],
  [292,'직사각형을 나눠 곱하기','세로가 2이고 가로가 가 + 3인 직사각형을 두 부분으로 나눠요.\n2 × (가 + 3) = 2 × 가 + 2 × 3\n각 부분의 넓이를 더하면 처음 직사각형의 넓이가 돼요.']
 ],
 7:[
  [0,'주머니는 그대로예요','구슬 100개가 든 주머니는 200g이에요. 20개를 꺼내니 주머니와 남은 구슬이 190g이에요.\n구슬 20개의 무게는 200 − 190 = 10g\n구슬 100개의 무게는 10 × 5 = 50g\n빈 주머니는 200 − 50 = 150g'],
  [112,'사과 한 개만 늘었어요','배 1개와 사과 1개는 300원이에요.\n배 1개와 사과 2개는 500원이에요.\n사과 1개는 500 − 300 = 200원\n배 1개는 300 − 200 = 100원'],
  [161,'배의 수를 먼저 맞춰요','이번에는 가격이 달라요. 배 2개와 사과 3개는 450원, 배 1개와 사과 1개는 200원이에요.\n둘째 묶음을 두 배 하면 배 2개와 사과 2개가 400원이에요.\n사과 1개는 450 − 400 = 50원\n배 1개는 200 − 50 = 150원'],
  [291,'우기기와 연결해 봐요','양과 오리가 30마리이고 다리가 80개인 경우를 생각해 봐요. 모두 오리라고 우기면 다리는 30 × 2 = 60개예요.\n양 한 마리마다 다리가 2개씩 더 있어요.\n양은 (80 − 60) ÷ 2 = 10마리\n오리는 30 − 10 = 20마리예요.']
 ],
 8:[
  [2,'가장 짧은 길','출발점에서 오른쪽으로 세 칸, 위로 두 칸 가면 도착해요. 돌아가지 않으려면 어느 쪽으로 가야 할까요?'],
  [90,'갈림길에 수 쓰기','갈 수 있는 길이 하나뿐인 점에 1을 써요. 왼쪽과 아래에서 들어오는 길의 수를 더해 보세요. 도착점에서는 6 + 4 = 10가지예요.'],
  [241,'가로 세 번, 세로 두 번','다섯 걸음 중 위로 갈 두 자리를 골라요. 첫 자리를 고르는 방법은 5가지, 다음은 4가지예요. 같은 두 자리를 바꿔 고른 경우를 빼면 5 × 4 ÷ 2 = 10가지예요.'],
  [452,'조금 더 큰 길에서 확인하기','오른쪽으로 네 칸, 위로 세 칸 가는 길은 몇 가지일까요? 가장자리부터 더하면 마지막에는 20 + 15 = 35가지예요.'],
  [571,'꼭 지나야 하는 점','가에서 다까지 6가지, 다에서 나까지 4가지예요. 앞길 하나마다 뒷길을 4가지씩 고를 수 있어요.\n6 × 4 = 24가지'],
  [678,'지날 수 없는 점','지나면 안 되는 점에 연못을 그려 보세요. 그 점을 지나서 오는 길은 0가지예요. 나머지 길만 더해요.']
 ],
 9:[
  [0,'값을 넓이로 나타내요','200원짜리 과자 10봉지 값은 2,000원이에요. 가로는 봉지 수, 세로는 한 봉지 값을 나타내요. 직사각형의 넓이는 전체 값이에요.'],
  [100,'겹치는 부분을 빼요','400원짜리를 살 때도 가진 돈을 다 써요. 두 직사각형의 넓이가 같으니 겹친 곳을 빼도 남은 두 부분의 넓이가 같아요.'],
  [146,'남은 두 부분을 비교해요','남은 두 부분의 높이는 모두 200원이에요. 넓이가 같으니 가로 길이도 같아요.\n10 ÷ 2 = 5봉지\n200 × 10 = 400 × 5 = 2,000원'],
  [506,'학생을 두 번씩 세어 봐요','2학년을 뺀 학생 30명과 3학년을 뺀 학생 20명을 더하면 2학년과 3학년만 한 번씩 세었어요. 두 학년 16명을 한 번 더 더하면 모두 두 번씩 세게 돼요.\n(30 + 20 + 16) ÷ 2 = 33명',629]
 ],
 10:[
  [22,'한 번에 늘어난 수','1, 3, 5, 7, 9, 11을 차례로 보세요. 옆으로 한 칸씩 갈 때마다 2씩 늘어요. 거꾸로 읽으면 한 번에 줄어든 수는 2예요.'],
  [46,'6번째 수까지는 다섯 번','첫 번째 수 1에서 시작해요. 수는 6개지만 수 사이의 화살표는 5개예요.\n1 + 2 × 5 = 11'],
  [79,'20번째 수를 찾으려면','처음 수에서 몇 번 바뀌었는지 먼저 세어요.\n20 − 1 = 19번\n1 + 2 × 19 = 39'],
  [121,'분자와 분모를 따로 보기','대분수를 가분수로 고치고 분자와 분모를 두 줄로 써요. 분모가 갑자기 작아졌다면 약분하기 전의 분수를 찾아보세요.\n예를 들어 4/3은 분자와 분모에 5를 곱하면 20/15가 돼요.']
 ],
 11:[
  [1041,'1년은 몇 주일까요?','일주일은 7일이에요. 365일을 7일씩 묶으면 52주와 하루가 돼요.\n365 = 7 × 52 + 1'],
  [1081,'7일 뒤에도 같은 요일','4일이 월요일이면 11일, 18일, 25일도 월요일이에요. 달력에서 같은 세로줄을 짚어 보세요.'],
  [1138,'첫날과 마지막 날','365일인 해의 첫날에서 마지막 날까지는 364일이 지나가요. 꼭 52주라서 첫날과 마지막 날의 요일이 같아요.'],
  [1213,'달을 건너갈 때','3월 4일이 월요일이라고 해 봐요. 5월 2일까지 며칠이 지날까요? 3월 5일부터 세어요.\n27 + 30 + 2 = 59일\n59일은 8주와 사흘이니 월요일에서 세 칸 더 가면 목요일이에요.'],
  [1318,'다음 해 첫날','1월 1일에서 다음 해 1월 1일까지는 한 해가 꼬박 지나가요. 평년은 한 칸, 2월이 29일까지 있는 윤년은 두 칸 움직여요.'],
  [1379,'윤년 찾기','연도가 4의 배수이면 윤년이에요. 단, 100의 배수인 해는 400의 배수일 때만 윤년이에요. 그래서 1900년은 평년이고 2000년은 윤년이에요.']
 ],
 12:[
  [0,'그림에서 같은 모양 찾기','긴 줄과 짧은 줄을 따로 모아 보세요. 각 줄에 놓인 색종이 수와 줄 수가 어떻게 달라질까요?'],
  [24,'두 정사각형으로 나누기','두 번째는 2장씩 2줄과 1장, 세 번째는 3장씩 3줄과 2장씩 2줄이에요.\n2 × 2 + 1 × 1 = 5장\n3 × 3 + 2 × 2 = 13장'],
  [52,'10단계까지 그리지 않아도 돼요','긴 줄만 모으면 한 변에 10장, 짧은 줄만 모으면 한 변에 9장인 정사각형이 돼요.\n100 + 81 = 181장'],
  [71,'되풀이되는 부분 찾기','29와 11을 지나면 2부터 같은 순서로 돌아와요.\n2 → 4 → 8 → 16 → 7 → 14 → 5 → 10 → 1\n다시 2가 나올 때까지가 한 묶음이에요. 처음 두 수는 빼고 세어요.',149]
 ],
 13:[
  [0,'끝에서 처음으로','마지막에 한 일부터 하나씩 되돌려요. 더했다면 빼고, 곱했다면 나눠요.'],
  [33,'식으로 되돌리기','어떤 수를 2로 나누고 4를 곱한 다음 3을 더했더니 27이 됐어요.\n27 − 3 = 24\n24 ÷ 4 = 6\n6 × 2 = 12'],
  [80,'세 친구가 나눠 먹은 감자','친구 세 명이 한 명씩 일어나 그때 있던 감자의 3분의 1씩 먹었어요. 마지막에 8개가 남았어요.'],
  [234,'두 몫을 세 몫으로','남은 8개가 두 몫이니 한 몫은 4개예요. 먹은 한 몫을 다시 놓아요. 세 사람의 차례를 거슬러 가요.\n8 → 12 → 18 → 27개\n처음부터 확인하면 27개에서 9개, 6개, 4개를 먹고 8개가 남아요.']
 ],
 14:[
  [0,'1부터 99까지','1부터 9까지는 9개, 10부터 99까지는 90개의 수에 숫자를 두 개씩 써요.\n9 + 90 × 2 = 189개\n1부터 9까지의 숫자는 각각 20번, 0은 10, 20, …, 90에서 9번 써요.'],
  [42,'1부터 999까지','000부터 999까지 세 자리를 모두 채워 보면 각 숫자가 자리마다 100번씩 나와요. 실제로 쓰지 않는 맨 앞의 0과 000을 빼야 해요.\n0은 300 − (100 + 10 + 1) = 189번 써요.'],
  [62,'1부터 9999까지','1부터 9까지의 숫자는 각각 4000번 나와요. 쓰지 않는 0은 천의 자리 1000개, 백의 자리 100개, 십의 자리 10개, 일의 자리 1개예요.\n0은 4000 − 1111 = 2889번 써요.'],
  [112,'20부터 30번째 수','20을 첫 번째로 세면 21이 두 번째예요. 30번째까지는 29번만 더해요.\n20 + 29 = 49']
 ],
 15:[
  [1164,'안쪽 각과 바깥쪽 각','삼각형의 한 변을 곧게 늘여 보세요. 안쪽 각과 그 옆에 새로 생긴 바깥쪽 각을 더하면 180°예요. 이 바깥쪽 각을 외각이라고 해요.'],
  [1177,'같은 각을 빼요','삼각형 안의 세 각을 더해도 180°예요. 두 식에서 같은 안쪽 각을 빼 보세요.\n외각 = 바로 옆에 있지 않은 두 내각의 합'],
  [1194,'그림으로 확인하기','두 내각을 40°와 60°로 놓아 볼게요. 나머지 내각은 80°예요.\n180° − 80° = 100°\n40° + 60° = 100°']

 ],
 16:[
  [10,'대책 문제란?','친구가 어떻게 하든 내가 이길 수 있는 방법을 찾아봐요. 먼저 마지막 수를 부르면 이기는지, 지는지 살펴봐요.'],
  [43,'구슬 전략 · 마지막 수 부르기','1부터 1~3개의 수를 이어서 불러요. 31을 부르면 져요.\n① 최소 + 최대 = 1 + 3 = 4\n둘이 부르는 수의 개수를 4개로 맞춰요.'],
  [97,'win수는 어떤 수일까요?','② 이기려면 내가 마지막으로 잡아야 하는 수예요. 31을 부르면 지니까 win수는 30이에요. 31을 부르면 이기는 놀이로 바꾸면 win수는 31이에요.'],
  [137,'내 차례에 멈출 수 찾기','30 → 26 → 22 → 18 → 14 → 10 → 6 → 2\n거꾸로 4씩 빼면 2가 남아요.'],
  [299,'먼저 할까요, 나중에 할까요?','③ win수 ÷ (최소 + 최대)\n30 ÷ 4 = 7 … 2\n먼저 1, 2를 부르고 친구와 네 수씩 불러요. 나머지가 0이면 나중에 시작해요.\n말을 옮길 때는 이미 서 있는 첫 칸을 빼고, 앞으로 움직일 칸 수를 나눠요.'],
  [490,'팀 전략','한 팀의 두 사람이 연달아 1~3개씩 불러요. 한 팀은 최소 2개, 최대 6개를 불러요.\n30 ÷ (2 + 6) = 3 … 6\n우리 팀이 먼저 3개씩 불러 6까지 가요. 그다음 두 팀의 합을 8개로 맞춰요.'],
  [913,'두 그룹의 개수 맞추기','한쪽에서만 돌을 꺼내고 마지막 돌을 가져가면 이겨요. 많은 쪽에서 차이만큼 가져가요. 그다음부터 친구가 가져간 만큼 반대쪽에서 가져가요.'],
  [990,'길에서도 똑같이','가로 5칸, 세로 4칸이 남았어요. 오른쪽으로 한 칸 가서 남은 거리를 똑같이 만들어요. 친구가 위로 두 칸 가면 나는 오른쪽으로 두 칸 가요.'],
  [1103,'절반 이하 가져가기','돌이 한 개면 가져갈 수 없어요. 세 개면 친구가 한 개를 가져간 뒤 내가 한 개를 가져가요. 일곱 개면 친구가 몇 개를 가져가도 나는 세 개를 남길 수 있어요.'],
  [1205,'친구에게 몇 개를 남길까요?','1 → 3 → 7 → 15 → 31 → 63\n두 배 하고 1개를 더해요. 15개에서 친구가 1~7개를 가져가면 8~14개가 남아요. 나는 남은 돌의 절반을 넘기지 않고 7개를 남길 수 있어요.']
 ]
};
const examples=new Map();
export function registerNotes(topic){
 examples.set(topic.chapter,topic);
 lessons[topic.chapter]=topic.steps.map(([,title,body,math])=>[null,title,body+'\n'+math]);
}
export const hasMaterials=chapter=>Object.hasOwn(lessons,chapter);

const time=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function button(text,action){
 const el=document.createElement('button');el.type='button';el.textContent=text;el.onclick=action;return el;
}
function notebook(ch,strategy,rows){
 const sheet=document.createElement('div');sheet.className='course-paper';
 const example=examples.get(ch);
 if(example){
  const q=document.createElement('strong');q.textContent=example.question;sheet.append(q);
 }
 for(const [index,[sec,title,body]] of lessons[ch].entries()){
  const h=document.createElement('h3'),note=document.createElement('p');
  h.textContent=title;note.textContent=body;sheet.append(h,note);
  if(ch===21&&index===2){
   const extra=document.createElement('p');
   extra.textContent='빗금을 늘여 사각형을 만들 수 있다면 네 각의 합이 360°라는 점도 이용해 보세요.';
   sheet.append(extra);
  }
  if(example){
   const art=document.createElement('div');art.setAttribute('role','img');art.setAttribute('aria-label',body);
   art.innerHTML=board(ch,index,0);sheet.append(art);
  }
  if(ch===16){
   const figure={43:['win',0],97:['win',1],299:['win',2],490:['team',1],913:['equal',0],990:['equal',3],1103:['half',2],1205:['half',3]}[sec];
   if(figure){
    const art=document.createElement('div');
    art.innerHTML=board(ch,figure[1],0,figure[0]);sheet.append(art);
   }
   if(strategy?.jump===sec)h.className='note-start';
  }
  const scene=({11:{1081:0,1213:2},12:{24:1,52:2,71:3},13:{33:0,234:3},14:{0:0,112:3},15:{1164:0,1194:3}})[ch]?.[sec];
  if(scene!==undefined){
   const art=document.createElement('div');art.setAttribute('role','img');art.setAttribute('aria-label',body);
   art.innerHTML=board(ch,scene,0);sheet.append(art);
  }
  if(ch===10&&(sec===46||sec===121)){
   const art=document.createElement('div');art.setAttribute('role','img');art.setAttribute('aria-label',body);
   art.innerHTML=board(ch,sec===46?1:3,0);sheet.append(art);
  }
  if(ch===8&&sec===90||ch===9&&sec===100){
   const art=document.createElement('div');art.setAttribute('role','img');art.setAttribute('aria-label',body);
   art.innerHTML=board(ch,ch===8?3:2,0);sheet.append(art);
  }
  if(ch===9&&sec===506)sheet.insertAdjacentHTML('beforeend','<table><thead><tr><th>1학년</th><th>2학년</th><th>3학년</th><th>4학년</th><th>합계</th></tr></thead><tbody><tr><td>○</td><td>–</td><td>○</td><td>○</td><td>30명</td></tr><tr><td>○</td><td>○</td><td>–</td><td>○</td><td>20명</td></tr><tr><td>–</td><td>○</td><td>○</td><td>–</td><td>16명</td></tr></tbody></table>');
  if(ch===6||ch===10){
   note.replaceChildren(...body.split(/(\d+\/\d+|□\/5)/g).map(t=>{
    if(!t.includes('/'))return t;
    const [a,b]=t.split('/'),fraction=document.createElement('span');
    fraction.className='note-fraction';fraction.setAttribute('aria-label',b+'분의 '+a);
    for(const n of [a,b]){const part=document.createElement('span');part.textContent=n;fraction.append(part)}
    return fraction;
   }));
  }
  if(ch===6&&sec===49){
   const rows=[1,2,3].map(n=>'<div class="fraction-strip">'+Array.from({length:3*n},(_,i)=>'<i class="'+(i<2*n?'chosen':'')+'"></i>').join('')+'</div>');
   sheet.insertAdjacentHTML('beforeend','<div role="img" aria-label="3칸 중 2칸, 6칸 중 4칸, 9칸 중 6칸의 길이가 같아요.">'+rows.join('')+'</div>');
  }
  if(ch===6&&sec===292)sheet.insertAdjacentHTML('beforeend','<div class="area-note"><span>2 × 가</span><span>2 × 3</span></div>');
  if(ch===7&&sec===161)sheet.insertAdjacentHTML('beforeend','<table><thead><tr><th>배</th><th>사과</th><th>값</th></tr></thead><tbody><tr><td>2개</td><td>3개</td><td>450원</td></tr><tr><td>2개</td><td>2개</td><td>400원</td></tr><tr><td>차이 없음</td><td>1개</td><td>50원</td></tr></tbody></table>');
  if(ch===4&&sec===106){
   sheet.insertAdjacentHTML('beforeend','<svg viewBox="0 0 380 220" role="img" aria-label="한 변이 6cm인 정삼각형을 반으로 나누면 밑변은 3cm씩 나뉘고 꼭짓각은 30도씩 나뉘어요.">'+
    '<path d="M190 16L285 180.54H190Z" fill="#d1efe8"/><path d="M190 16L95 180.54H285Z" stroke="#244884" stroke-width="2" fill="none"/>'+
    '<path d="M190 16V180.54" stroke="#b72552" stroke-width="2" stroke-dasharray="5 4"/><path d="M190 166h14v14" stroke="#b72552" fill="none"/>'+
    '<g font-size="18" text-anchor="middle"><text x="208" y="86">30°</text><text x="172" y="86">30°</text><text x="268" y="108">6cm</text><text x="237" y="203">3cm</text><text x="143" y="203">3cm</text></g></svg>');
  }
  if(ch===3&&sec===64){
   sheet.insertAdjacentHTML('beforeend','<table class="seq-table"><tbody>'+
    ['몇 번째','뛴 횟수','수'].map((name,j)=>'<tr><th>'+name+'</th>'+
     [0,1,2,3,null,10,11].map(i=>'<td>'+(i===null?'…':[i+1,i,1+2*i][j])+'</td>').join('')+'</tr>').join('')+'</tbody></table>');
  }
  if(ch===1&&sec===69)sheet.insertAdjacentHTML('beforeend','<div class="ink-horns" aria-label="뿔이 한 개인 도깨비 일곱 마리와 세 개인 도깨비 세 마리">'+
   Array.from({length:10},(_,i)=>'<span>'+(i<7?'1':'1<b>+2</b>')+'</span>').join('')+'</div>');
  if(ch===1&&sec===260)sheet.insertAdjacentHTML('beforeend','<table><thead><tr><th>뿔 1개</th><th>뿔 3개</th><th>뿔의 합</th></tr></thead><tbody>'+
    [0,1,2,3].map(i=>'<tr><td>'+(10-i)+'마리</td><td>'+i+'마리</td><td>'+(10+2*i)+'개</td></tr>').join('')+'</tbody></table>');
  if(ch===1&&sec===584)sheet.insertAdjacentHTML('beforeend','<svg viewBox="0 0 500 88" role="img" aria-label="수직선에서 마이너스 1부터 3까지 네 칸"><path d="M10 40H490" stroke="#627687" stroke-width="2"/><path d="M196 40H250" stroke="#db4967" stroke-width="7"/><path d="M250 40H412" stroke="#2372bb" stroke-width="7"/>'+
    Array.from({length:9},(_,i)=>'<g transform="translate('+(34+i*54)+' 40)"><path d="M0 -6v12" stroke="currentColor"/><text text-anchor="middle" y="30">'+(i-4)+'</text></g>').join('')+'</svg>');
 }
 for(const type of routes[ch]||[]){
  const h=document.createElement('h3'),p=document.createElement('p');
  h.textContent=type.label+' · '+type.name;p.textContent=type.lead;sheet.append(h,p);
  const row=rows.find(r=>r.number===type.label);
  if(row){
   const practice=document.createElement('div');
   practice.className='note-links';
   const slug=({1:'coins',4:'angles',6:'pizza'})[ch]||'unit-'+ch;
   for(const [name,dest] of [['그림으로 보기','lab/'+slug+'/'+type.id],['손글씨 풀이','q/'+row.id+'/lesson']]){
    const link=document.createElement('a');
    link.href='#'+dest;link.textContent=name;link.setAttribute('aria-label',type.label+' '+name);
    practice.append(link);
   }
   sheet.append(practice);
  }
 }
 return sheet;
}
function viewer(ch,clip,kind,launch,strategy,rows=[]){
 const d=document.createElement('dialog');d.className='course-dialog';
 d.setAttribute('aria-label',ch+'단원 '+(clip.label||'개념'));
 const bar=document.createElement('header'),body=document.createElement('div');
 const title=document.createElement('strong');title.textContent=ch+'단원 · '+(clip.label||examples.get(ch)?.name||{1:'우기기(가정하기)',2:'숫자 개수에 관한 문제 ①',3:'차가 같은 수열(등차수열)',4:'정삼각형의 성질을 이용하여 풀기',6:'분수 기본 문제',7:'차를 이용하여 풀기 ①',8:'길 찾기 ①',9:'그림 그려 해결하기',10:'차가 같은 수열(등차수열)의 응용',11:'요일에 관한 문제',12:'규칙 찾기',13:'거꾸로 생각하기',14:'숫자 개수에 관한 문제 ②',15:'식을 이용한 각 구하기',16:'대책 문제 ①'}[ch]);
 bar.append(title,button('닫기 ×',()=>d.close()));
 d.append(bar,body);document.body.append(d);
 let dispose=()=>{};
 const cleanup=()=>{dispose();d.remove();window.removeEventListener('hashchange',close);if(launch.isConnected)launch.focus({preventScroll:true})};
 const close=()=>d.close();window.addEventListener('hashchange',close);
 d.onclose=cleanup;
 function display(mode){
  dispose();d.scrollTop=0;body.replaceChildren();
  if(!clip.rid){
   const nav=document.createElement('nav');
   ['손글씨 필기로 보기','영상으로 보기'].slice(0,clip.video?2:1).forEach((text,i)=>{
    const btn=button(text,()=>display(i));btn.setAttribute('aria-pressed',mode===i);nav.append(btn);
   });body.append(nav);
  }
  if(!mode){
   body.append(notebook(ch,strategy,rows));
   const target=body.querySelector('.note-start');
   if(target&&strategy.id!=='win')requestAnimationFrame(()=>{
    if(target.isConnected)d.scrollTop=target.offsetTop-bar.offsetHeight-12;
   });
   return;
  }
  const meta=document.createElement('div'),jump=document.createElement('nav');
  function newFrame(){
   const frame=document.createElement('iframe');
   frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;
   frame.referrerPolicy='strict-origin';frame.title=title.textContent+' 강의';
   return frame;
  }
  const span=document.createElement('span');meta.append(span);meta.className='course-time';
  const cues=ch===32&&!clip.rid?[
   [clip.start,clip.end,'어림수'],[147,306,'반올림한 수의 범위'],[306,538,'올림'],[538,clip.end,'버림']]:
   ch===21&&!clip.rid?[
   [0,clip.end,'맞꼭지각'],[80,142,'엇각과 동위각'],[142,241,'꺾인 선'],[241,337,'사각형 만들기'],[337,clip.end,'종이띠 접기']]:
   ch===20&&!clip.rid&&clip.alternate?[
   [0,clip.end,'도형의 개수'],[687,1313,'선분'],[1313,2065,'삼각형'],[2065,clip.end,'사각형'],
   [clip.alternate.start,clip.alternate.end,'교재 칠판 강의',clip.alternate.video]]:
   ch===19&&!clip.rid?[[0,clip.end,'두 묶음의 값'],[46,72,'양팔저울'],[145,238,'비례식'],[238,clip.end,'연비']]:
   ch===26&&!clip.rid?[[0,265,'숫자 카드 놓기'],[390,642,'0이 있는 카드']]:
   clip.intro?[[...clip.intro,'조건 살펴보기'],[clip.start,clip.end,'풀이']]:
   clip.methods?clip.methods.map(([s,t],i)=>[s,clip.methods[i+1]?.[0]??clip.end,t]):
   clip.rid?[]:lessons[ch].filter(([s,,,e])=>s!=null&&s>=0&&s<(e??clip.end)).map(([s,t,,end])=>[s,end??clip.end,t]);
  const screen=document.createElement('div');
  function start(s,e,video=clip.video){
   dispose();
   const frame=newFrame();
   meta.querySelector('.retry')?.remove();
   screen.replaceChildren(frame);
   const origin='https://www.youtube-nocookie.com';
   {
    // The shared upload continues into another unit. Stop at the selected
    // endpoint even if the player seeks or offers a different video.
    let retryTimer;
    const retry=button('다시 불러오기',()=>start(s,e,video));
    retry.className='retry';
    function watchBuffer(){
     clearTimeout(retryTimer);
     retryTimer=setTimeout(()=>meta.append(retry),9000);
    }
    watchBuffer();
    const stop=()=>{
     dispose();
     const replay=button('이 구간 다시 보기',()=>start(s,e,video));
     screen.replaceChildren(replay);
     span.textContent=time(e)+' · 여기까지 봤어요.';
    };
    const message=event=>{
     if(event.origin!==origin||event.source!==frame.contentWindow)return;
     let data;
     try{data=JSON.parse(event.data)}catch{return}
     const info=data?.info;
     if(!info)return;
     if(info.playerState===1||info.playerState===2){
      clearTimeout(retryTimer);retry.remove();
     }else if(info.playerState===3)watchBuffer();
     const id=info.videoData?.video_id;
     if((id&&id!==video)||info.currentTime>=e-.25||info.playerState===0)stop();
    };
    window.addEventListener('message',message);
    frame.onload=()=>frame.contentWindow?.postMessage(JSON.stringify({event:'listening',id:'course'}),origin);
    dispose=()=>{clearTimeout(retryTimer);retry.remove();window.removeEventListener('message',message);frame.onload=null;frame.remove();dispose=()=>{}};
   }
   frame.src='https://www.youtube-nocookie.com/embed/'+video+'?start='+s+'&end='+e+'&autoplay=1&playsinline=1&rel=0'+'&enablejsapi=1&disablekb=1&controls=0&origin='+encodeURIComponent(location.origin);

   span.textContent=time(s)+' – '+time(e);
   [...jump.children].forEach((el,i)=>el.setAttribute('aria-pressed',cues[i][0]===s&&(cues[i][3]||clip.video)===video));
  }
  for(const [s,e,label,video] of cues)jump.append(button((video?'':time(s))+' '+label,()=>start(s,e,video)));
  if(clip.example){
   const note=document.createElement('p');note.className='example-note';
   note.textContent=clip.example;body.append(note);
  }
  body.append(screen,meta);if(cues.length)body.append(jump);
  start(strategy?.jump??clip.start,clip.end);
 }
 display(kind);d.showModal();
}
export async function materials(host,api,course,ch,unit,exampleKey=null,strategy=null){
 if(!unit)unit=(await api('/api/units?id='+course.id)).find(u=>+u.chapter===ch);
 const data=await api('/api/course-clips?id='+unit.id);
 if(!host.isConnected)return;
 const rows=(await api('/api/rows?id='+unit.id)).filter(row=>row.play&&/^(핵심문제 [12]|유제 [1-4])$/.test(row.number));
 if(!host.isConnected)return;
 exampleKey=strategy?.exercise||exampleKey;
 const target=exampleKey&&rows.find(row=>row.number===(exampleKey.at(-2)==='c'?'핵심문제 ':'유제 ')+exampleKey.at(-1));
 const exampleClip=target&&data.lessons?.find(lesson=>lesson.rid===target.id);
 const video=exampleKey?exampleClip:data.video;
 const bar=document.createElement('div');bar.className='course-modes';
 ['손글씨 필기로 보기',exampleClip?.key==='7y3'?'비슷한 예로 보기':'영상으로 보기'].slice(0,video?2:1).forEach((label,i)=>bar.append(button(label,e=>{
  const play=host.querySelector('.play');if(play?.textContent.includes('일시정지'))play.click();
  if(target&&!i){location.hash='q/'+target.id+'/lesson';return}
  viewer(ch,exampleClip||data,i,e.currentTarget,strategy,rows);
 })));
 if(host.matches('.lab')){
   host.querySelector('.lab-head').after(bar);
   const links=host.querySelector('.lab-links');
   const example=ch===4?links.querySelector('a[href^="#lab/"]'):null;
   links.replaceChildren();
   if(example)bar.append(example);
   for(const l of rows){
    const a=document.createElement('a');a.href='#q/'+l.id+'/lesson';a.textContent=l.number;if(l===target)a.setAttribute('aria-current','page');links.append(a);
   }
 }else host.querySelector('.lab-entry')?.after(bar);
}
export async function videoTab(host,row,api){
 const data=await api('/api/course-clips?id='+row.uid);
 const clip=data.lessons?.find(l=>l.rid===row.id);
 if(!clip||!host.isConnected)return;
 // Keep labels clear of the bottom edge or the highlighted side.
 // Move the captions only in the lesson view, keeping the artwork coordinates.
 if(['10y3','10y4','15y2'].includes(clip.key)){
  const svg=host.closest('.lesson')?.querySelector('.lesson-visual')?.shadowRoot?.querySelector('svg');
  for(const t of svg?.querySelectorAll('text')||[]){
   if(clip.key==='15y2'&&t.textContent==='㉮'){
    t.setAttribute('x','190');t.setAttribute('y','82');
   }
   if('①②③④'.includes(t.textContent))t.setAttribute('y','207');
   if(t.textContent==='…')t.setAttribute('x','746');
  }
 }
 const tabs=host.querySelector('.lesson-tabs');
 const btn=button(clip.key==='7y3'?'비슷한 예로 보기':'영상으로 보기',e=>{
  const play=host.querySelector('.lesson-controls button');
  if(play?.textContent.includes('일시정지'))play.click();
  viewer(+row.chapter,clip,1,e.currentTarget);
 });
 tabs.children[1].textContent='손글씨 필기로 보기';
 tabs.classList.add('with-film');tabs.append(btn);
}
