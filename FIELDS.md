# 필즈 베이직

상·중·하의 시작 경로는 각각 `#fields/upper`, `#fields/middle`, `#fields/lower`입니다. 리뷰는 8단원에 있습니다.

교재 본문·판서·강의 목록과 삽화는 기존 학습 자료와 함께 배포할 때 추가됩니다. 공개 저장소의 코드만 내려받으면 교재가 열리지 않습니다. 원본 PDF, 강의 대본, 검수 파일은 배포 묶음에 넣지 않습니다. 필요한 필즈 모듈과 그림 경로는 .gitignore의 교재 항목을 참고하세요.

배포 전에는 권별 항목 수, 학생용 및 교사용 분리, 정답 검산, 지문 강조 위치를 확인합니다. 로컬 학습 자료가 있는 환경에서 `for f in tests/*.mjs; do node "$f" || exit 1; done`을 실행합니다. 유사문제와 단원 연습은 선택 단계부터 인쇄까지 같은 분류를 유지해야 합니다.

## 필즈 입문

필즈 입문은 `#fields-intro`에서 시작합니다. 상·중·하는 `#fields-intro/upper`, `#fields-intro/middle`, `#fields-intro/lower`이며 문제은행은 `#bank/fields-intro`입니다.

교재 데이터 `site/fields_intro_lessons.js`는 베이직 자료와 같은 방식으로 별도 보관합니다. 문항을 등록하면 `site/fields_intro.js`의 판서, `site/intro_pool.js`의 난이도별 변형, `site/intro_map.js`의 앞뒤 문항과 교과 단원도 함께 갱신합니다. 상권 마방진과 중권 도형의 개수에서 추가한 문항은 `site/intro_unit.js`와 `site/intro_count.js`에서 원문과 변형에 같은 그림 규칙을 씁니다. `tests/intro_first_checks.js`는 학생용 그림의 점과 선, 풀이 그림의 수를 읽어 정답을 다시 계산합니다. 기존 관련 문항은 `connected`에 유지합니다. `node tests/fields_intro.mjs`로 교재 위치 중복, 경로 누락, 정답, 문제 교체와 답안 재현을 검사한 뒤 실제 화면에서 양방향 이동과 인쇄를 확인합니다.
