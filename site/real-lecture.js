import {fieldsRows,fieldData} from './fields_lessons.js';
import {drawVisual} from './visual.js?v=fb463';
import {practiceKind} from './fields_bank.js?v=intro1';
const topics=[
['u101','9쪽 · 개념 · 몸으로 세는 수'],
['u102','10쪽 · 대표문제 1 · 이집트 수 쓰기'],
['u103','11쪽 · 예제 1 · 이집트 수 읽기'],
['u104','11쪽 · 예제 2 · 이집트 수 더하기'],
['u105','12쪽 · 대표문제 2 · 로마 수 쓰기'],
['u1','13쪽 · 예제 1 · 로마 수 읽기'],
['u106','13쪽 · 예제 2 · 로마 수로 뛰어 세기'],
['u107','14쪽 · 확인문제 1 · 매듭으로 세는 수'],
['u108','14쪽 · 확인문제 2 · 황제의 편지'],
['u109','15쪽 · 확인문제 3 · 점과 줄로 세기'],
['u110','15쪽 · 확인문제 4 · 산가지 놓기'],
['u111','16쪽 · 확인문제 5 · 로마 수의 차'],
['u112','16쪽 · 확인문제 6 · 주판 읽기'],
['u113','17쪽 · 확인문제 7 · 그리스 수로 나타내기'],
['u114','17쪽 · 확인문제 8 · 이집트 수 빼기'],
['u115','18쪽 · 심화문제 1-(1) · 바빌로니아 수'],
['u116','18쪽 · 심화문제 1-(2) · 60씩 묶어 읽기'],
['u117','19쪽 · 경시 기출 유형 · 마야 수로 읽고 쓰기']
];
export const realChapters=topics.map(([code,title],i)=>({code,title,no:i+1,src:'./videos/fields-basic/upper/unit01/ch'+String(i+1).padStart(2,'0')+'.mp4?v=natural1'}));
export const hasRealLecture=(volume,chapter)=>volume==='upper'&&Number(chapter)===1;
export const additionalLectures=[
  {
    "code": "u201",
    "title": "21쪽 · 개념 · 수 하나에 쓰인 숫자"
  },
  {
    "code": "u2",
    "title": "22쪽 · 대표문제 1 · 수와 숫자의 개수"
  },
  {
    "code": "u202",
    "title": "22쪽 · 개념 연습 · 한 자리 수와 두 자리 수"
  },
  {
    "code": "u203",
    "title": "23쪽 · 예제 1 · 여러 수에 쓰인 숫자"
  },
  {
    "code": "u204",
    "title": "23쪽 · 예제 2 · 여행 날짜에 쓰인 숫자"
  },
  {
    "code": "u2b",
    "title": "24쪽 · 대표문제 2 · 숫자 3을 쓴 횟수"
  },
  {
    "code": "u205",
    "title": "24쪽 · 개념 연습 · 숫자 1을 쓴 횟수"
  },
  {
    "code": "u206",
    "title": "25쪽 · 예제 1 · 숫자 2가 나온 횟수"
  },
  {
    "code": "u207",
    "title": "25쪽 · 예제 2 · 숫자 4가 있는 칸"
  },
  {
    "code": "u208",
    "title": "26쪽 · 확인문제 1 · 짝수와 짝수에 쓰인 숫자"
  },
  {
    "code": "u209",
    "title": "26쪽 · 확인문제 2 · 두 자리 수를 쓰는 데 필요한 숫자"
  },
  {
    "code": "u210",
    "title": "27쪽 · 확인문제 3 · 조건에 맞는 수 고르기"
  },
  {
    "code": "u211",
    "title": "27쪽 · 확인문제 4 · 숫자 자판을 누른 횟수"
  },
  {
    "code": "u2c",
    "title": "28쪽 · 확인문제 5 · 숫자를 인쇄하는 시간"
  },
  {
    "code": "u212",
    "title": "28쪽 · 확인문제 6 · 달력에 적힌 수와 숫자"
  },
  {
    "code": "u213",
    "title": "29쪽 · 확인문제 7 · 두 숫자를 쓴 횟수의 차"
  },
  {
    "code": "u214",
    "title": "29쪽 · 확인문제 8 · 번호 스티커로 책 수 구하기"
  },
  {
    "code": "u215",
    "title": "30쪽 · 심화문제 1 · 관찰 시각에 쓰인 숫자"
  },
  {
    "code": "u216",
    "title": "30쪽 · 심화문제 2 · 숫자 2가 든 카드를 빼고 세기"
  },
  {
    "code": "u217",
    "title": "31쪽 · 경시 기출 유형 1 · 100을 지나며 쓴 숫자"
  },
  {
    "code": "u218",
    "title": "31쪽 · 경시 기출 유형 2 · 수 사이에 빈칸을 두고 쓰기"
  }
].map((c,i)=>({...c,no:i+1,src:"./videos/fields-basic/upper/unit02/"+c.code+"-handwritten.mp4?v=natural1"}));
export const additionalLecture=additionalLectures[0];
export const hasAdditionalLecture=(volume,chapter)=>volume==="upper"&&Number(chapter)===2;
export const expandedLectures=[
  {
    "code": "u33a",
    "title": "33쪽 · 개념 · 큰 수·작은 수 만들기",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u3",
    "title": "34쪽 · 대표문제 1 · 카드로 만든 수의 순서",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u34b",
    "title": "34쪽 · 개념 연습 · 순서에 맞는 큰 수·작은 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u35a",
    "title": "35쪽 · 예제 1 · 순서에 맞는 큰 수·작은 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u35b",
    "title": "35쪽 · 예제 2 · 순서에 맞는 작은 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u36a",
    "title": "36쪽 · 대표문제 2 · 조건에 맞는 수의 개수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u36b",
    "title": "36쪽 · 개념 연습 · 조건에 맞는 수의 개수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u37a",
    "title": "37쪽 · 예제 1 · 조건에 맞는 수 만들기",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u37b",
    "title": "37쪽 · 예제 2 · 거꾸로 읽어도 같은 수 세기",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u38a",
    "title": "38쪽 · 확인문제 1 · 가장 큰 수·작은 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u38b",
    "title": "38쪽 · 확인문제 2 · 순서에 맞는 작은 수 비교",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u39a",
    "title": "39쪽 · 확인문제 3 · 범위에 맞는 수의 개수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u39b",
    "title": "39쪽 · 확인문제 4 · 계단 수 순서 찾기",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u40a",
    "title": "40쪽 · 확인문제 5 · 범위 안의 큰 수·작은 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u40b",
    "title": "40쪽 · 확인문제 6 · 짝수·홀수 순서 찾기",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u41a",
    "title": "41쪽 · 확인문제 7 · 순서에 맞는 큰 수·작은 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u41b",
    "title": "41쪽 · 확인문제 8 · 조건에 맞는 수의 개수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u42a",
    "title": "42쪽 · 심화문제 1 · 합이 정해진 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u42b",
    "title": "42쪽 · 심화문제 2 · 순서에 맞는 작은 세 자리 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u43a",
    "title": "43쪽 · 경시 기출 유형 1 · 10번째 작은 수",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u43b",
    "title": "43쪽 · 경시 기출 유형 2 · 대칭수 날짜",
    "volume": "upper",
    "chapter": 3
  },
  {
    "code": "u45a",
    "title": "45쪽 · 개념 · 수 잇기 퍼즐",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u4",
    "title": "46쪽 · 대표문제 1 · 가로와 세로에 빠진 수",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u46b",
    "title": "46쪽 · 개념 연습 · 스도쿠 4×4",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u47a",
    "title": "47쪽 · 예제 1 · 4×4 스도쿠",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u47b",
    "title": "47쪽 · 예제 2 · 5×5 스도쿠",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u48a",
    "title": "48쪽 · 대표문제 2 · 노노그램",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u49a",
    "title": "49쪽 · 예제 1 · 노노그램",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u50a",
    "title": "50쪽 · 확인문제 1 · 노노그램 수 쓰기",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u50b",
    "title": "50쪽 · 확인문제 2 · 합이 15인 수 잇기",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u51a",
    "title": "51쪽 · 확인문제 3 · 4×4 스도쿠",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u51b",
    "title": "51쪽 · 확인문제 4 · 노노그램",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u52a",
    "title": "52쪽 · 확인문제 5 · 점 잇기 노노그램",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u52b",
    "title": "52쪽 · 확인문제 6 · 5×5 스도쿠",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u53a",
    "title": "53쪽 · 확인문제 7 · 4×4 스도쿠 두 가지",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u54a",
    "title": "54쪽 · 심화문제 1 · 스도쿠 굵은 선 긋기",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u54b",
    "title": "54쪽 · 심화문제 2 · 노노그램",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u55a",
    "title": "55쪽 · 경시 기출 유형 1 · 9×9 스도쿠",
    "volume": "upper",
    "chapter": 4
  },
  {
    "code": "u57a",
    "title": "57쪽 · 개념 · 증감 패턴 규칙",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u5",
    "title": "58쪽 · 대표문제 1 · 반복되는 쌓기나무",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u59a",
    "title": "59쪽 · 예제 1 · 패턴의 마디 잇기",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u59b",
    "title": "59쪽 · 예제 2 · 색 반복 패턴",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u60a",
    "title": "60쪽 · 대표문제 2 · 회전 패턴 6번째",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u61a",
    "title": "61쪽 · 예제 1 · 반전 패턴 완성",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u61b",
    "title": "61쪽 · 예제 2 · 회전 패턴 그리기",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u62a",
    "title": "62쪽 · 확인문제 1 · 증감 패턴 쿠키",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u62b",
    "title": "62쪽 · 확인문제 2 · 마디 찾아 그리기",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u63a",
    "title": "63쪽 · 확인문제 3 · 패턴 규칙 짝짓기",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u63b",
    "title": "63쪽 · 확인문제 4 · 마디와 반전 패턴",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u64a",
    "title": "64쪽 · 확인문제 5 · 시계 회전 패턴",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u64b",
    "title": "64쪽 · 확인문제 6 · 회전 색칠 패턴",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u65a",
    "title": "65쪽 · 확인문제 7 · 시계 방향 회전",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u65b",
    "title": "65쪽 · 확인문제 8 · 반전 패턴 완성",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u66a",
    "title": "66쪽 · 심화문제 1 · 증감 패턴 사탕",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u66b",
    "title": "66쪽 · 심화문제 2 · 바둑돌 회전 패턴",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u67a",
    "title": "67쪽 · 경시 기출 유형 1 · 마디로 카드 세기",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u67b",
    "title": "67쪽 · 경시 기출 유형 2 · 점 회전 처음 나오는 번째",
    "volume": "upper",
    "chapter": 5
  },
  {
    "code": "u69a",
    "title": "69쪽 · 개념 · 회전·증감 패턴",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u6",
    "title": "70쪽 · 대표문제 1 · 별의 색과 개수",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u71a",
    "title": "71쪽 · 예제 1 · 모양·색깔 규칙 찾기",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u71b",
    "title": "71쪽 · 예제 2 · 모양·크기 규칙 찾기",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u72a",
    "title": "72쪽 · 대표문제 2 · 위치 이동 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u72b",
    "title": "72쪽 · 개념 연습 · 규칙 찾기(모양·색)",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u73a",
    "title": "73쪽 · 예제 1 · 개수 반복 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u73b",
    "title": "73쪽 · 예제 2 · 모양·개수 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u74a",
    "title": "74쪽 · 확인문제 1 · 모양·개수 규칙 찾기",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u74b",
    "title": "74쪽 · 확인문제 2 · 색깔 반복 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u75a",
    "title": "75쪽 · 확인문제 3 · 카드 규칙 반복",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u76a",
    "title": "76쪽 · 확인문제 5 · 회전·모양 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u76b",
    "title": "76쪽 · 확인문제 6 · 회전·색깔 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u77a",
    "title": "77쪽 · 확인문제 7 · 회전·모양 있다 없다",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u77b",
    "title": "77쪽 · 확인문제 8 · 모양·색깔 규칙 그리기",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u78a",
    "title": "78쪽 · 심화문제 1 · 개수·색깔 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u78b",
    "title": "78쪽 · 심화문제 2 · 두 공 회전 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u79a",
    "title": "79쪽 · 경시 기출 유형 1 · 수 변화 회전 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u79b",
    "title": "79쪽 · 경시 기출 유형 2 · 회전·색칠 규칙",
    "volume": "upper",
    "chapter": 6
  },
  {
    "code": "u81a",
    "title": "81쪽 · 개념 · 분류 규칙 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u82a",
    "title": "82쪽 · 대표문제 1 · 관계가 같은 것끼리 잇기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u83a",
    "title": "83쪽 · 예제 1 · 단어 관계 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u7",
    "title": "83쪽 · 예제 2 · 두 숫자의 차",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u84a",
    "title": "84쪽 · 대표문제 2 · 칸 속 모양 그리기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u85a",
    "title": "85쪽 · 예제 1 · 칸 속 관계 기호",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u85b",
    "title": "85쪽 · 예제 2 · 칸 속 단어 쓰기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u86a",
    "title": "86쪽 · 확인문제 1 · 관계없는 카드 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u86b",
    "title": "86쪽 · 확인문제 2 · 단어 관계 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u87a",
    "title": "87쪽 · 확인문제 3 · 수의 관계 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u87b",
    "title": "87쪽 · 확인문제 4 · 다른 하나 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u88a",
    "title": "88쪽 · 확인문제 5 · 수의 관계 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u88b",
    "title": "88쪽 · 확인문제 6 · 모양 관계 그리기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u89a",
    "title": "89쪽 · 확인문제 7 · 분류 규칙 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u89b",
    "title": "89쪽 · 확인문제 8 · 칸 속 모양 그리기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u90a",
    "title": "90쪽 · 심화문제 1 · 다른 하나 찾기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u90b",
    "title": "90쪽 · 심화문제 2 · 칸 속 모양 그리기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u91a",
    "title": "91쪽 · 경시 기출 유형 1 · 공통점 찾아 잇기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u91b",
    "title": "91쪽 · 경시 기출 유형 2 · 규칙 찾아 그림 그리기",
    "volume": "upper",
    "chapter": 7
  },
  {
    "code": "u801",
    "title": "94쪽 · 리뷰 1-1 · 이집트 수 읽고 쓰기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u802",
    "title": "94쪽 · 리뷰 1-2 · 이집트 수로 뺄셈 완성하기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u803",
    "title": "95쪽 · 리뷰 1-1 · 40보다 큰 수를 로마 수로 쓰기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u804",
    "title": "95쪽 · 리뷰 1-2 · 로마 수로 나타낸 나이",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u805",
    "title": "96쪽 · 리뷰 2-1 · 수 카드와 숫자의 개수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u806",
    "title": "96쪽 · 리뷰 2-2 · 마지막으로 쓴 수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u807",
    "title": "97쪽 · 리뷰 2-1 · 숫자 3을 쓴 횟수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u8",
    "title": "97쪽 · 리뷰 2-2 · 숫자 5가 들어 있는 수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u98a",
    "title": "98쪽 · 리뷰 3-1 · 가장 큰 수·작은 수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u98b",
    "title": "98쪽 · 리뷰 3-2 · 순서에 맞는 큰 수·작은 수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u99a",
    "title": "99쪽 · 리뷰 3-1 · 범위에 맞는 수의 개수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u99b",
    "title": "99쪽 · 리뷰 3-2 · 짝수 중 가장 큰 수",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u100a",
    "title": "100쪽 · 리뷰 4-1 · 4×4 스도쿠",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u100b",
    "title": "100쪽 · 리뷰 4-2 · 4×4 스도쿠",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u101a",
    "title": "101쪽 · 리뷰 4-1 · 노노그램",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u102a",
    "title": "102쪽 · 리뷰 5-1 · 마디 묶기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u102b",
    "title": "102쪽 · 리뷰 5-2 · 증감 패턴 마지막 모양",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u103a",
    "title": "103쪽 · 리뷰 5-1 · 점 회전 패턴",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u104a",
    "title": "104쪽 · 리뷰 6-1 · 회전·개수 증가 규칙",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u104b",
    "title": "104쪽 · 리뷰 6-2 · 맛·개수 규칙",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u105a",
    "title": "105쪽 · 리뷰 6-1 · 화살표 반복 규칙",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u105b",
    "title": "105쪽 · 리뷰 6-2 · 모양·개수 규칙",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u106a",
    "title": "106쪽 · 리뷰 7-1 · 관계가 다른 하나 고르기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u106b",
    "title": "106쪽 · 리뷰 7-2 · 모양 관계 그리기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u107a",
    "title": "107쪽 · 리뷰 7-1 · 단어 관계 찾기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "u107b",
    "title": "107쪽 · 리뷰 7-2 · 칸 속 모양 그리기",
    "volume": "upper",
    "chapter": 8
  },
  {
    "code": "m9a",
    "title": "9쪽 · 개념 · 선대칭 그리기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m10a",
    "title": "10쪽 · 대표문제 1 · 선대칭 그리기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m1",
    "title": "11쪽 · 예제 1 · 펼쳤을 때의 접힌 선",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m11b",
    "title": "11쪽 · 예제 2 · 접어 자르고 펼치기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m12a",
    "title": "12쪽 · 대표문제 2 · 접어 자른 조각 수",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m13a",
    "title": "13쪽 · 예제 1 · 접어 자른 선 그리기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m13b",
    "title": "13쪽 · 예제 2 · 접어 자른 도형 세기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m14a",
    "title": "14쪽 · 확인문제 1 · 한 번 접어 만드는 모양",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m14b",
    "title": "14쪽 · 확인문제 2 · 접어 자르고 펼치기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m15a",
    "title": "15쪽 · 확인문제 3 · 접어 자른 조각 수",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m15b",
    "title": "15쪽 · 확인문제 4 · 투명 종이 펼치기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m16a",
    "title": "16쪽 · 확인문제 5 · 두 번 접어 자르고 펼치기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m16b",
    "title": "16쪽 · 확인문제 6 · 두 번 접어 구멍 뚫기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m17a",
    "title": "17쪽 · 확인문제 7 · 접어 자른 모양 짝짓기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m17b",
    "title": "17쪽 · 확인문제 8 · 접어 자른 도형 세기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m18a",
    "title": "18쪽 · 심화문제 1 · 접어 자른 삼각형 수",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m18b",
    "title": "18쪽 · 심화문제 2 · 세 번 접어 구멍 뚫기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m19a",
    "title": "19쪽 · 경시 기출 유형 1 · 띠 종이 접기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m19b",
    "title": "19쪽 · 경시 기출 유형 2 · 접힌 선 그리기",
    "volume": "middle",
    "chapter": 1
  },
  {
    "code": "m21a",
    "title": "21쪽 · 개념 · 한붓그리기 가능한 모양",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m22a",
    "title": "22쪽 · 대표문제 1 · 연결 상태가 같은 글자 찾기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m2",
    "title": "23쪽 · 예제 1 · 나사로 연결한 막대",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m23b",
    "title": "23쪽 · 예제 2 · 연결 상태가 같은 카드 잇기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m24a",
    "title": "24쪽 · 대표문제 2 · 홀수점·짝수점 세기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m25b",
    "title": "25쪽 · 예제 2 · 한붓그리기 불가능한 모양",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m26a",
    "title": "26쪽 · 확인문제 1 · 같은 연결 상태 모양 찾기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m26b",
    "title": "26쪽 · 확인문제 2 · 한붓그리기 가능한 도형",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m27a",
    "title": "27쪽 · 확인문제 3 · 시작점과 끝점이 같은 모양",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m27b",
    "title": "27쪽 · 확인문제 4 · 시작점이 될 수 있는 점",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m28a",
    "title": "28쪽 · 확인문제 5 · 연결 상태가 다른 알파벳",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m28b",
    "title": "28쪽 · 확인문제 6 · 시작·끝점 다르게 만들기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m29a",
    "title": "29쪽 · 확인문제 7 · 한붓그리기 되게 선 긋기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m29b",
    "title": "29쪽 · 확인문제 8 · 놀이동산 입구 찾기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m30a",
    "title": "30쪽 · 심화문제 1 · 집 구조에서 출발할 방",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m31b",
    "title": "31쪽 · 경시 기출 유형 2 · 점 9개 선 4개로 한붓그리기",
    "volume": "middle",
    "chapter": 2
  },
  {
    "code": "m33a",
    "title": "33쪽 · 개념 · 키 비교",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m34a",
    "title": "34쪽 · 대표문제 1 · 가까운 길 찾기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m3",
    "title": "35쪽 · 예제 1 · 꺾인 길의 길이",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m35b",
    "title": "35쪽 · 예제 2 · 대각선 길이 비교",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m36a",
    "title": "36쪽 · 대표문제 2 · 단위길이 바꾸기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m37a",
    "title": "37쪽 · 예제 1 · 단위길이로 재기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m37b",
    "title": "37쪽 · 예제 2 · 길이 바꿔 재기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m38a",
    "title": "38쪽 · 확인문제 1 · 키 순서 정하기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m38b",
    "title": "38쪽 · 확인문제 2 · 선의 길이 재기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m39a",
    "title": "39쪽 · 확인문제 3 · 길이 비교하기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m39b",
    "title": "39쪽 · 확인문제 4 · 단위길이와 횟수",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m40b",
    "title": "40쪽 · 확인문제 6 · 대각선 개수 비교",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m41a",
    "title": "41쪽 · 확인문제 7 · 보폭 비교",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m41b",
    "title": "41쪽 · 확인문제 8 · 뼘 길이 비교",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m42a",
    "title": "42쪽 · 심화문제 1 · 가까운 곳 순서",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m42b",
    "title": "42쪽 · 심화문제 2 · 같은 길이 찾기",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m43a",
    "title": "43쪽 · 경시 기출 유형 1 · 접은 테이프 길이",
    "volume": "middle",
    "chapter": 3
  },
  {
    "code": "m45a",
    "title": "45쪽 · 개념 · 무게 비교 개념",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m46a",
    "title": "46쪽 · 대표문제 1 · 시소 무게 순서",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m47a",
    "title": "47쪽 · 예제 1 · 시소 가벼운 것 찾기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m4",
    "title": "47쪽 · 예제 2 · 시소로 무게 비교하기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m48a",
    "title": "48쪽 · 대표문제 2 · 양팔 저울 바꾸기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m49a",
    "title": "49쪽 · 예제 1 · 양팔 저울 바꾸기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m49b",
    "title": "49쪽 · 예제 2 · 저울 식 줄이기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m50a",
    "title": "50쪽 · 확인문제 1 · 시소 무게 순서",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m50b",
    "title": "50쪽 · 확인문제 2 · 양팔 저울 바꾸기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m51a",
    "title": "51쪽 · 확인문제 3 · 모빌 무게 순서",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m51b",
    "title": "51쪽 · 확인문제 4 · 저울 무게 더하기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m52a",
    "title": "52쪽 · 확인문제 5 · 구슬 무게 순서",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m52b",
    "title": "52쪽 · 확인문제 6 · 저울 식 바꾸기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m53a",
    "title": "53쪽 · 확인문제 7 · 추로 무게 비교",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m53b",
    "title": "53쪽 · 확인문제 8 · 저울 식 바꾸기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m54a",
    "title": "54쪽 · 심화문제 1 · 도형 무게 구하기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m54b",
    "title": "54쪽 · 심화문제 2 · 구슬 무게 순서",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m55a",
    "title": "55쪽 · 경시 기출 유형 1 · 대저울 무게 구하기",
    "volume": "middle",
    "chapter": 4
  },
  {
    "code": "m57a",
    "title": "57쪽 · 개념 · 벤다이어그램 읽기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m58a",
    "title": "58쪽 · 대표문제 1 · 벤다이어그램 색칠 부분 고르기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m59a",
    "title": "59쪽 · 예제 1 · 벤다이어그램에 놓을 곳 찾기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m5",
    "title": "59쪽 · 예제 2 · 색과 모양으로 분류하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m60a",
    "title": "60쪽 · 대표문제 2 · 두 집합의 합 구하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m61b",
    "title": "61쪽 · 예제 2 · 두 집합의 합 구하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m62a",
    "title": "62쪽 · 확인문제 1 · 도형 분류 벤다이어그램",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m63a",
    "title": "63쪽 · 확인문제 2 · 벤다이어그램 색칠 부분 찾기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m63b",
    "title": "63쪽 · 확인문제 3 · 두 집합의 부분 구하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m64a",
    "title": "64쪽 · 확인문제 4 · 겹친 칸 구하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m64b",
    "title": "64쪽 · 확인문제 5 · 수 분류하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m65a",
    "title": "65쪽 · 확인문제 6 · 두 집합의 합 구하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m65b",
    "title": "65쪽 · 확인문제 7 · 겹친 칸 구하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m66a",
    "title": "66쪽 · 심화문제 1 · 세 집합 벤다이어그램",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m67a",
    "title": "67쪽 · 경시 기출 유형 1 · 둘 다 싫어하는 수 구하기",
    "volume": "middle",
    "chapter": 5
  },
  {
    "code": "m69a",
    "title": "69쪽 · 개념 · 마지막 가져가면 승리(개념)",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m6",
    "title": "70쪽 · 대표문제 1 · 마지막 쿠키를 가져가는 순서",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m71a",
    "title": "71쪽 · 예제 1 · 님 게임 짝수 개",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m71b",
    "title": "71쪽 · 예제 2 · 님 게임 이기는 전략",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m72a",
    "title": "72쪽 · 대표문제 2 · 1개 또는 2개 님 게임",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m73a",
    "title": "73쪽 · 예제 1 · 3장 남기기 전략",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m73b",
    "title": "73쪽 · 예제 2 · 마지막 못 칠하면 지는 게임",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m74a",
    "title": "74쪽 · 확인문제 1 · 1개씩 님 게임 짝수 개",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m74b",
    "title": "74쪽 · 확인문제 2 · 3개 남기기 전략",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m75a",
    "title": "75쪽 · 확인문제 3 · 2개씩 님 게임",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m75b",
    "title": "75쪽 · 확인문제 4 · 1개 또는 3개 님 게임",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m76a",
    "title": "76쪽 · 확인문제 5 · 3개 상자 찾기",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m76b",
    "title": "76쪽 · 확인문제 6 · 구슬 4개 규칙 고르기",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m77a",
    "title": "77쪽 · 확인문제 7 · 달력 날짜 지우기",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m77b",
    "title": "77쪽 · 확인문제 8 · 마지막 수 부르면 지는 게임",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m78a",
    "title": "78쪽 · 심화문제 1 · 1개~5개 가져가기",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m78b",
    "title": "78쪽 · 심화문제 2 · 1개~3개 쿠키 꺼내기",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m79a",
    "title": "79쪽 · 경시 기출 유형 1 · 바둑돌 옮기기 님 게임",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m79b",
    "title": "79쪽 · 경시 기출 유형 2 · 6번 칸에 놓기",
    "volume": "middle",
    "chapter": 6
  },
  {
    "code": "m81a",
    "title": "81쪽 · 개념 · 성냥개비 삼각형 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m7",
    "title": "82쪽 · 대표문제 1 · 세 동전의 금액",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m83a",
    "title": "83쪽 · 예제 1 · 동전 칸 속",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m83b",
    "title": "83쪽 · 예제 2 · 동전 옮겨 삼각형 뒤집기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m84a",
    "title": "84쪽 · 대표문제 2 · 성냥개비 옮겨 집 방향 바꾸기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m85a",
    "title": "85쪽 · 예제 1 · 성냥개비 옮겨 삼각형 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m85b",
    "title": "85쪽 · 예제 2 · 성냥개비 더해 사각형 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m86a",
    "title": "86쪽 · 확인문제 1 · 동전 합과 조건",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m87a",
    "title": "87쪽 · 확인문제 3 · 성냥개비 옮겨 물고기 방향 바꾸기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m87b",
    "title": "87쪽 · 확인문제 4 · 빼빼로 먹어 삼각형 남기기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m88a",
    "title": "88쪽 · 확인문제 5 · 성냥개비 옮겨 의자 세우기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m88b",
    "title": "88쪽 · 확인문제 6 · 성냥개비 없애 사각형 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m89a",
    "title": "89쪽 · 확인문제 7 · 동전 옮겨 사각형 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m89b",
    "title": "89쪽 · 확인문제 8 · 성냥개비로 삼각형 5개 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m90a",
    "title": "90쪽 · 심화문제 1 · 동전 조건 퍼즐",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m90b",
    "title": "90쪽 · 심화문제 2 · 성냥개비 옮겨 탁자 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m91a",
    "title": "91쪽 · 경시 기출 유형 1 · 성냥개비로 삼각형 8개 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m91b",
    "title": "91쪽 · 경시 기출 유형 2 · 금화 옮겨 4개씩 세 줄 만들기",
    "volume": "middle",
    "chapter": 7
  },
  {
    "code": "m94a",
    "title": "94쪽 · 리뷰 1-1 · 선대칭 그리기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m95a",
    "title": "95쪽 · 리뷰 1-1 · 접어 자른 조각 수",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m95b",
    "title": "95쪽 · 리뷰 1-2 · 접어 자른 도형 세기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m96a",
    "title": "96쪽 · 리뷰 2-1 · 연결 상태가 같은 카드 잇기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m97a",
    "title": "97쪽 · 리뷰 2-1 · 홀수점·짝수점 세기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m97b",
    "title": "97쪽 · 리뷰 2-2 · 한붓그리기 불가능한 모양",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m99a",
    "title": "99쪽 · 리뷰 3-1 · 단위길이 바꾸기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m100a",
    "title": "100쪽 · 리뷰 4-1 · 시소 무게 순서",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m101a",
    "title": "101쪽 · 리뷰 4-1 · 양팔 저울 바꾸기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m101b",
    "title": "101쪽 · 리뷰 4-2 · 저울 식 바꾸기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m102a",
    "title": "102쪽 · 리뷰 5-1 · 분류하기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m103a",
    "title": "103쪽 · 리뷰 5-1 · 벤다이어그램 수 구하기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m104a",
    "title": "104쪽 · 리뷰 6-1 · 1개씩 가져가기 전략",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m104b",
    "title": "104쪽 · 리뷰 6-2 · 2개씩 가져가기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m8",
    "title": "105쪽 · 리뷰 6-1 · 마지막 구슬 가져가기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m105b",
    "title": "105쪽 · 리뷰 6-2 · 1개 또는 3개 인형",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m106a",
    "title": "106쪽 · 리뷰 7-1 · 동전 칸 속",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m106b",
    "title": "106쪽 · 리뷰 7-2 · 금화 옮겨 사각형 만들기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m107a",
    "title": "107쪽 · 리뷰 7-1 · 성냥개비 옮겨 삼각형 만들기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "m107b",
    "title": "107쪽 · 리뷰 7-2 · 성냥개비 옮겨 사각형 만들기",
    "volume": "middle",
    "chapter": 8
  },
  {
    "code": "l9a",
    "title": "9쪽 · 개념 · 숫자별 성냥개비 수",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l10a",
    "title": "10쪽 · 대표문제 1 · 성냥개비 더하기",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l11a",
    "title": "11쪽 · 예제 1 · 성냥개비 옮기기",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l1",
    "title": "11쪽 · 예제 2 · 성냥개비 하나로 수 바꾸기",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l12a",
    "title": "12쪽 · 대표문제 2 · 식 만들기(빼기)",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l13a",
    "title": "13쪽 · 예제 1 · 식 만들기(더하기)",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l13b",
    "title": "13쪽 · 예제 2 · 식 만들기(빼기)",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l14a",
    "title": "14쪽 · 확인문제 1 · 성냥개비 5개 숫자",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l14b",
    "title": "14쪽 · 확인문제 2 · 옮기기와 더하기",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l15a",
    "title": "15쪽 · 확인문제 3 · 수의 크기 맞추기",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l15b",
    "title": "15쪽 · 확인문제 4 · 합 맞추기",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l16a",
    "title": "16쪽 · 확인문제 5 · 식 만들기(빼기)",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l16b",
    "title": "16쪽 · 확인문제 6 · 칸 색칠하기 식",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l18b",
    "title": "18쪽 · 심화문제 2 · 성냥개비 개수와 합",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l19a",
    "title": "19쪽 · 경시 기출 유형 1 · 칸 속 합 같게",
    "volume": "lower",
    "chapter": 1
  },
  {
    "code": "l21a",
    "title": "21쪽 · 개념 · 홀짝 땅따먹기",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l22a",
    "title": "22쪽 · 대표문제 1 · □에 들어갈 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l23a",
    "title": "23쪽 · 예제 1 · 양손 사탕 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l2",
    "title": "23쪽 · 예제 2 · 홀수와 짝수로 식 완성하기",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l24a",
    "title": "24쪽 · 대표문제 2 · 카드 뒤집기 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l25a",
    "title": "25쪽 · 예제 1 · 뒤집은 뒤 그림면",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l25b",
    "title": "25쪽 · 예제 2 · 버튼 누르기 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l26b",
    "title": "26쪽 · 확인문제 2 · 목걸이 구슬 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l27a",
    "title": "27쪽 · 확인문제 3 · 6월 놀이터 날수",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l27b",
    "title": "27쪽 · 확인문제 4 · 같은 수 더하기",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l28a",
    "title": "28쪽 · 확인문제 5 · 컵 뒤집기 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l28b",
    "title": "28쪽 · 확인문제 6 · 나이 합 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l29a",
    "title": "29쪽 · 확인문제 7 · 축구 점수 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l29b",
    "title": "29쪽 · 확인문제 8 · 사과 상자 홀짝",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l30a",
    "title": "30쪽 · 심화문제 1 · 앉았다 일어나기",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l30b",
    "title": "30쪽 · 심화문제 2 · 둥근 테이블 학생 수",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l31a",
    "title": "31쪽 · 경시 기출 유형 1 · 카드 두 장 뒤집기",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l31b",
    "title": "31쪽 · 경시 기출 유형 2 · 컵 세 개 뒤집기",
    "volume": "lower",
    "chapter": 2
  },
  {
    "code": "l3",
    "title": "33쪽 · 개념 · 합이 15가 되는 길",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l34a",
    "title": "34쪽 · 대표문제 1 · 가쿠로 퍼즐 만들기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l35a",
    "title": "35쪽 · 예제 1 · 가쿠로 삼각형 수 쓰기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l35b",
    "title": "35쪽 · 예제 2 · 가쿠로 퍼즐 완성하기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l36a",
    "title": "36쪽 · 대표문제 2 · 이웃한 세 수 덧셈식",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l37a",
    "title": "37쪽 · 예제 1 · 합이 되는 세 수 묶기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l37b",
    "title": "37쪽 · 예제 2 · +, -, = 넣어 식 만들기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l38a",
    "title": "38쪽 · 확인문제 1 · 합이 17인 미로 길",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l38b",
    "title": "38쪽 · 확인문제 2 · 합이 같게 둘로 나누기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l39a",
    "title": "39쪽 · 확인문제 3 · 가쿠로 퍼즐 완성하기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l39b",
    "title": "39쪽 · 확인문제 4 · 이웃한 세 수 뺄셈식",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l40a",
    "title": "40쪽 · 확인문제 5 · 합으로 칸 속 채우기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l40b",
    "title": "40쪽 · 확인문제 6 · 연산 퍼즐 빈칸 채우기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l41a",
    "title": "41쪽 · 확인문제 7 · 벌집 이웃한 세 수 덧셈식",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l41b",
    "title": "41쪽 · 확인문제 8 · 잘못 들어간 두 수 찾기",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l42a",
    "title": "42쪽 · 심화문제 1 · 1부터 9까지 가쿠로 퍼즐",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l42b",
    "title": "42쪽 · 심화문제 2 · 카드 두 장의 합 추리",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l43a",
    "title": "43쪽 · 경시 기출 유형 1 · 0부터 9까지 가쿠로 퍼즐",
    "volume": "lower",
    "chapter": 3
  },
  {
    "code": "l46a",
    "title": "46쪽 · 대표문제 1 · 암호 열쇠 모양의 수",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l47a",
    "title": "47쪽 · 예제 1 · 약속 기호 찾기",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l4",
    "title": "47쪽 · 예제 2 · 모양으로 나타낸 두 자리 수",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l48a",
    "title": "48쪽 · 대표문제 2 · 연산 약속 규칙 찾기",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l49a",
    "title": "49쪽 · 예제 1 · 약속에 따른 계산",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l49b",
    "title": "49쪽 · 예제 2 · 약속 기호 찾기",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l50b",
    "title": "50쪽 · 확인문제 2 · 비밀번호 규칙",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l51b",
    "title": "51쪽 · 확인문제 4 · 더하기 모으는 약속",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l52a",
    "title": "52쪽 · 확인문제 5 · 두 자리 수와 합 규칙",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l52b",
    "title": "52쪽 · 확인문제 6 · 일의 자리 연산 약속",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l53a",
    "title": "53쪽 · 확인문제 7 · 도형 모양이 나타내는 수",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l53b",
    "title": "53쪽 · 확인문제 8 · 같은 수 여러 번 더하기",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l54a",
    "title": "54쪽 · 심화문제 1 · 도형 칸 수로 수 읽기",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l54b",
    "title": "54쪽 · 심화문제 2 · 원과 네모 칸 수 규칙",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l55a",
    "title": "55쪽 · 경시 기출 유형 1 · 시곗바늘 규칙",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l55b",
    "title": "55쪽 · 경시 기출 유형 2 · 더하기 빼기 약속 차",
    "volume": "lower",
    "chapter": 4
  },
  {
    "code": "l57a",
    "title": "57쪽 · 개념 · 수 세기 표",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l58a",
    "title": "58쪽 · 대표문제 1 · 분류하여 표 완성",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l58b",
    "title": "58쪽 · 개념 연습 · 분류하여 표 만들기",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l5",
    "title": "59쪽 · 예제 1 · 좋아하는 음식 조사하기",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l60a",
    "title": "60쪽 · 대표문제 2 · 표와 그래프 나타내기",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l60b",
    "title": "60쪽 · 개념 연습 · 표를 보고 그래프 그리기",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l61a",
    "title": "61쪽 · 예제 1 · 표와 그래프 완성",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l62a",
    "title": "62쪽 · 확인문제 1 · 날씨 표 완성",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l62b",
    "title": "62쪽 · 확인문제 2 · 표에서 차 구하기",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l63a",
    "title": "63쪽 · 확인문제 3 · 그래프 합계",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l63b",
    "title": "63쪽 · 확인문제 4 · 그래프 보고 판단",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l64a",
    "title": "64쪽 · 확인문제 5 · 그래프 완성",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l65a",
    "title": "65쪽 · 확인문제 7 · 조건으로 표 완성",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l65b",
    "title": "65쪽 · 확인문제 8 · 그래프에서 가장 많은 것",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l66a",
    "title": "66쪽 · 심화문제 1 · 조건으로 표와 그래프",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l67a",
    "title": "67쪽 · 경시 기출 유형 1 · 막대그래프 경우 따지기",
    "volume": "lower",
    "chapter": 5
  },
  {
    "code": "l69a",
    "title": "69쪽 · 개념 · 가능성 점수 구하기",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l70a",
    "title": "70쪽 · 대표문제 1 · 파란색 가능성 비교",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l71a",
    "title": "71쪽 · 예제 1 · 회전판 가능성 비교",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l6",
    "title": "71쪽 · 예제 2 · 구슬을 뽑을 가능성",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l72a",
    "title": "72쪽 · 대표문제 2 · 공정한 게임 상자 고르기",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l73a",
    "title": "73쪽 · 예제 1 · 공정한 회전판 찾기",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l73b",
    "title": "73쪽 · 예제 2 · 공정한 주사위 규칙",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l74a",
    "title": "74쪽 · 확인문제 1 · 가능성 있다·없다",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l74b",
    "title": "74쪽 · 확인문제 2 · 홀수 짝수 가능성",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l75a",
    "title": "75쪽 · 확인문제 3 · 회전판 경품 가능성",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l75b",
    "title": "75쪽 · 확인문제 4 · 가능성 없는 일 찾기",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l76a",
    "title": "76쪽 · 확인문제 5 · 카드 뽑기 가능성 설명",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l76b",
    "title": "76쪽 · 확인문제 6 · 공정한 게임 말한 친구",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l77a",
    "title": "77쪽 · 확인문제 7 · 회전판 사탕 게임",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l77b",
    "title": "77쪽 · 확인문제 8 · 회전판 이름 쓰기",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l78a",
    "title": "78쪽 · 심화문제 1 · 구슬 가능성과 색칠",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l79a",
    "title": "79쪽 · 경시 기출 유형 1 · 가능성을 수로 나타내기",
    "volume": "lower",
    "chapter": 6
  },
  {
    "code": "l81a",
    "title": "81쪽 · 개념 · 두 개 한 줄 세우기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l7",
    "title": "82쪽 · 대표문제 1 · 맨 앞을 정하고 줄 서기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l83a",
    "title": "83쪽 · 예제 1 · 마을 순서 나타내기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l83b",
    "title": "83쪽 · 예제 2 · 마지막 고정 순서 정하기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l84a",
    "title": "84쪽 · 대표문제 2 · 세 자리 수 만들기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l84b",
    "title": "84쪽 · 개념 연습 · 나뭇가지 그림, 경우의 수",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l85a",
    "title": "85쪽 · 예제 1 · 모양 카드 나란히 놓기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l85b",
    "title": "85쪽 · 예제 2 · 세 명 의자에 앉기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l86a",
    "title": "86쪽 · 확인문제 1 · 두 개 한 줄 세우기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l86b",
    "title": "86쪽 · 확인문제 2 · 두 칸 색칠하기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l87a",
    "title": "87쪽 · 확인문제 3 · 마지막 선수 고정하기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l87b",
    "title": "87쪽 · 확인문제 4 · 맨 앞 고정하기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l88a",
    "title": "88쪽 · 확인문제 5 · 신호등 색칠하기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l88b",
    "title": "88쪽 · 확인문제 6 · 여행 순서 나뭇가지",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l89a",
    "title": "89쪽 · 확인문제 7 · 가위바위보 순서",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l89b",
    "title": "89쪽 · 확인문제 8 · 같은 숫자 카드 두 자리 수",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l90a",
    "title": "90쪽 · 심화문제 1 · 넷째 자리 고정하기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l90b",
    "title": "90쪽 · 심화문제 2 · 동전 칸에 넣기",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l91a",
    "title": "91쪽 · 경시 기출 유형 1 · 두 자리 수 나뭇가지",
    "volume": "lower",
    "chapter": 7
  },
  {
    "code": "l94a",
    "title": "94쪽 · 리뷰 1-1 · 옮기기와 더하기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l94b",
    "title": "94쪽 · 리뷰 1-2 · 수의 크기 맞추기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l95a",
    "title": "95쪽 · 리뷰 1-1 · 식 만들기(빼기)",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l95b",
    "title": "95쪽 · 리뷰 1-2 · 식 만들기(옮기기)",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l96a",
    "title": "96쪽 · 리뷰 2-1 · □ 홀짝 복습",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l96b",
    "title": "96쪽 · 리뷰 2-2 · 반 번호 홀짝",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l97a",
    "title": "97쪽 · 리뷰 2-1 · 카드 뒤집은 모양",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l8",
    "title": "97쪽 · 리뷰 2-2 · 앉기와 일어서기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l98a",
    "title": "98쪽 · 리뷰 3-1 · 주어진 수로 가쿠로 퍼즐",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l99a",
    "title": "99쪽 · 리뷰 3-1 · 합이 같은 세 수 묶기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l99b",
    "title": "99쪽 · 리뷰 3-2 · 이웃한 세 수 뺄셈식",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l100a",
    "title": "100쪽 · 리뷰 4-1 · 암호 열쇠와 도형 넣기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l101a",
    "title": "101쪽 · 리뷰 4-1 · 빼는 약속 계산",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l101b",
    "title": "101쪽 · 리뷰 4-2 · 약속에 따른 계산",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l102a",
    "title": "102쪽 · 리뷰 5-1 · 조사 내용 표 정리",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l103a",
    "title": "103쪽 · 리뷰 5-1 · 표와 그래프 완성",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l104a",
    "title": "104쪽 · 리뷰 6-1 · 파란 구슬 가능성 순서",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l104b",
    "title": "104쪽 · 리뷰 6-2 · 회전판 물건 이름 쓰기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l105a",
    "title": "105쪽 · 리뷰 6-1 · 공정한 쿠키 상자",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l106a",
    "title": "106쪽 · 리뷰 7-1 · 두 명 줄 서기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l106b",
    "title": "106쪽 · 리뷰 7-2 · 마지막 간식 고정하기",
    "volume": "lower",
    "chapter": 8
  },
  {
    "code": "l107a",
    "title": "107쪽 · 리뷰 7-1 · 세 자리 수 나뭇가지",
    "volume": "lower",
    "chapter": 8
  }
]; // verified expanded lectures
export function lectureCollectionFor(volume,chapter){
  if(hasRealLecture(volume,chapter))return realChapters;
  if(hasAdditionalLecture(volume,chapter))return additionalLectures;
  return expandedLectures.filter(c=>c.volume===volume&&c.chapter===Number(chapter)).map((c,i)=>({...c,no:i+1,src:'./videos/fields-basic/'+c.volume+'/unit'+String(c.chapter).padStart(2,'0')+'/'+c.code+'-handwritten.mp4?v=natural1'}));
}
export function realChapterFor(row){return lectureCollectionFor(row.volume,row.chapter).find(c=>c.code===row.code)||null;}
export function unitLecturePanel(volume,chapter,title){const clips=lectureCollectionFor(volume,chapter);if(!clips.length)return '';return hasRealLecture(volume,chapter)?realLecture():lecturePanel(clips,title,'완성 영상 '+clips.length+'편');}
// After a real video, continue with the exact source exercise, not merely the next available clip.
export function lectureActionsFor(code){
  const row=fieldsRows.find(r=>r.code===code);
  if(!row)return null;
  const group=fieldsRows.filter(r=>r.volume===row.volume);
  const next=group[group.findIndex(r=>r.id===row.id)+1];
  return {practice:'#q/'+row.id+'/practice',practiceLabel:practiceKind(row)==='유사문제'?'유사문제 풀기':'단원 연습 풀기',next:next?'#q/'+next.id+'/solve':'#fields/'+row.volume+'/'+row.chapter+'/list',nextLabel:next?'다음 문제 →':'단원으로 돌아가기'};
}
function endActions(){
  return '<aside class="fb-post-lecture" data-lecture-end hidden aria-label="강의 완료 후 학습 선택"><strong>강의 완료!</strong><p>이제 직접 풀어 볼까요?</p><a data-lecture-practice>유사문제 풀기</a><a data-lecture-next>다음 문제 →</a></aside>';
}
function player(chapter){
  return '<div class="fb-think-bar" data-lecture-think><div class="fb-think-copy"><strong data-think-label>먼저 생각해 보세요!</strong><span role="timer" data-think-clock>20초</span></div><div class="fb-think-actions"><button type="button" data-think-start>생각 시간 시작</button><button type="button" data-think-skip>바로 풀이 보기</button></div></div><div class="fb-lesson-media"><div class="fb-player"><section class="fb-thinking-problem" data-thinking-problem hidden aria-label="풀이 전 원문 문제"></section><video playsinline preload="metadata" controls aria-label="'+chapter.title+' 판서 영상" src="'+chapter.src+'"></video></div>'+endActions()+'</div>';
}
// Give children a deliberate, skippable thinking pause, not slowed speech.
function bindThinkingTime(video,section,current){
  const bar=section.querySelector('[data-lecture-think]');if(!bar)return {cancel(){},reset(){}};
  const label=bar.querySelector('[data-think-label]'),clock=bar.querySelector('[data-think-clock]'),start=bar.querySelector('[data-think-start]'),skip=bar.querySelector('[data-think-skip]');
  const waitMs=20000;let state='ready',remaining=waitMs,interval=null,previous=0;
  const paper=section.querySelector('[data-thinking-problem]');
  function showPaper(){
    if(!paper)return;const row=fieldsRows.find(r=>r.code===current()?.code);if(!row)return;
    const item=fieldData('/api/item',row);
    const title=document.createElement('h4');title.textContent=[row.number,row.page+'쪽'].join(' · ');
    const prompt=document.createElement('p');prompt.className='fb-thinking-prompt';prompt.textContent=item.visual?item.prompt.replace(/오른쪽 그림/g,'아래 그림'):item.prompt;
    paper.replaceChildren(title,prompt);
    if(item.visual){const visual=document.createElement('div');visual.className='fb-thinking-visual';drawVisual(visual,item.visual);paper.append(visual)}
    paper.hidden=false;paper.scrollTop=0;video.setAttribute('aria-hidden','true');video.tabIndex=-1;
  }
  function hidePaper(){if(paper)paper.hidden=true;video.removeAttribute('aria-hidden');video.removeAttribute('tabindex')}
  function clear(){if(interval!==null){clearInterval(interval);interval=null}}
  function display(){clock.textContent=Math.ceil(remaining/1000)+'초';bar.dataset.state=state;}
  function reset(){clear();state='ready';remaining=waitMs;bar.hidden=false;label.textContent='먼저 생각해 보세요!';start.textContent='생각 시간 시작';start.hidden=false;skip.textContent='바로 풀이 보기';video.controls=true;showPaper();display()}
  function release(){clear();state='done';bar.hidden=true;hidePaper();video.controls=true;video.play().catch(()=>{if(!section.isConnected||section.hidden)return;bar.hidden=false;label.textContent='이제 풀이를 볼까요?';clock.textContent='';start.hidden=true;skip.textContent='풀이 재생';})}
  function tick(){if(!section.isConnected){clear();return}const now=performance.now();if(!document.hidden&&!section.hidden)remaining=Math.max(0,remaining-(now-previous));previous=now;display();if(remaining===0&&!document.hidden&&!section.hidden)release()}
  function begin(){if(state==='done')return;video.pause();if(video.readyState&&video.currentTime>0)video.currentTime=0;video.controls=false;showPaper();
    state='thinking';remaining=waitMs;previous=performance.now();bar.hidden=false;label.textContent='스스로 풀어 보는 시간';start.textContent='+20초 더 생각';start.hidden=false;skip.textContent='바로 풀이 보기';display();clear();interval=setInterval(tick,200);
  }
  start.onclick=()=>{if(state==='thinking'){remaining+=waitMs;display()}else begin()};skip.onclick=release;
  video.addEventListener('play',()=>{if(state==='ready')begin();else if(state==='thinking')video.pause()});
  video.addEventListener('seeking',()=>{if(state!=='done'&&video.currentTime>.08)video.currentTime=0});
  reset();return {reset,cancel(){if(state==='thinking')reset();video.pause()}};
}
function bindEndActions(video,section,current){
  // Previously published clips were slowed to 78% (unit 2) or 82% (unit 1).
  // Natural-speed files use 1×; legacy slowed clips use temporary compensation.
  const normalRate=()=>{const c=current();return c.src.includes('v=natural1')?1:(c.src.includes('unit02/')?1/.78:1/.82)};
  const restoreRate=()=>{const rate=normalRate();video.defaultPlaybackRate=rate;video.playbackRate=rate;video.preservesPitch=true};
  restoreRate();video.addEventListener('loadedmetadata',restoreRate);
  const actions=section.querySelector('[data-lecture-end]');
  const hide=()=>{actions.hidden=true;};
  video.addEventListener('play',hide);
  video.addEventListener('seeking',()=>{if(!video.ended&&video.currentTime<video.duration-.1)hide()});
  video.addEventListener('loadstart',hide);
  video.addEventListener('ended',()=>{
    const target=lectureActionsFor(current().code);if(!target)return;
    const practice=actions.querySelector('[data-lecture-practice]'),next=actions.querySelector('[data-lecture-next]');
    practice.href=target.practice;practice.textContent=target.practiceLabel;
    next.href=target.next;next.textContent=target.nextLabel;actions.hidden=false;
  });
  return hide;
}
export function mountQuestionLecture(host,row){
  const real=realChapterFor(row);if(!real)return ()=>{};
  const section=document.createElement('section');section.className='fb-clips fb-question-lecture';
  section.innerHTML='<h3>독쌤 실사 판서 강의</h3>'+player(real);
  host.prepend(section);
  const video=section.querySelector('video');bindEndActions(video,section,()=>real);const thinking=bindThinkingTime(video,section,()=>real);
  let starting=false;
  video.addEventListener('play',()=>{
    starting=true;host.closest('#study')?.dispatchEvent(new Event('stop-lesson'));starting=false;
  });
  // Avoid competing board narration and video audio.
  host.addEventListener('click',e=>{if(e.target.closest('.lesson-tabs,.lesson-controls,.lesson-writing-row'))video.pause()});
  return ()=>{if(!starting)thinking.cancel();};
}
function lecturePanel(chapters,title,meta){
  if(!chapters.length)return "";
  return '<section class="fb-clips fb-real-lecture" aria-label="'+title+'">'+
    '<h3>독쌤 실사 판서 강의 · '+title+'</h3>'+
    '<p class="fb-real-meta">'+meta+'</p>'+
    player(chapters[0])+
    '<div class="fb-real-navigation"><button type="button" data-prev aria-label="이전 강의" disabled>‹ 이전</button>'+
    '<label><span class="fb-real-label">강의 선택</span><select aria-label="강의 선택">'+chapters.map(c=>'<option value="'+c.no+'">'+c.no+'. '+c.title+'</option>').join('')+'</select></label>'+
    '<button type="button" data-next aria-label="다음 강의" '+(chapters.length<2?'disabled':'')+'>다음 ›</button></div>'+
    '<p class="fb-real-meta" aria-live="polite" data-current>1 / '+chapters.length+' · '+chapters[0].title+'</p></section>';
}
export function additionalLecturePanel(){
  return lecturePanel(additionalLectures,"수와 숫자","완성 영상 "+additionalLectures.length+"편");
}
export function realLecture(){
  return lecturePanel(realChapters,"고대의 수","총 "+realChapters.length+"편 · 8분 29초");
}
export function mountRealLecture(host,chapters=realChapters){
 const section=host.querySelector?.('.fb-real-lecture'); if(!section)return;
 const video=section.querySelector('video'),select=section.querySelector('select');
 const prev=section.querySelector('[data-prev]'),next=section.querySelector('[data-next]');
 if(!video||!select||!prev||!next||!chapters.length)return;
 let index=0;
 const hideEnd=bindEndActions(video,section,()=>chapters[index]);const thinking=bindThinkingTime(video,section,()=>chapters[index]);
 const change=(n,play)=>{
   if(n<0||n>=chapters.length)return;
   const chapter=chapters[n];index=n;hideEnd();
   thinking.cancel();thinking.reset();video.pause();video.src=chapter.src;video.setAttribute('aria-label',chapter.title+' 판서 영상');video.load();select.value=String(chapter.no);
   prev.disabled=n===0;next.disabled=n===chapters.length-1;
   section.querySelector('[data-current]').textContent=chapter.no+' / '+chapters.length+' · '+chapter.title;
   if(play)video.play().catch(()=>{});
 };
 select.onchange=()=>change(Number(select.value)-1,true);
 prev.onclick=()=>change(index-1,true);next.onclick=()=>change(index+1,true);
 // Plain clicks on row videos play in-page so the post-lecture choices are available.
 // The original direct MP4 link remains accessible with modified clicks/context menu.
 for(const link of host.querySelectorAll?.('[data-media-kind="avatar"][data-solution-video]')||[]){
   link.addEventListener('click',e=>{
     if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     const i=chapters.findIndex(c=>c.code===link.dataset.solutionVideo);if(i<0)return;
     e.preventDefault();change(i,true);section.scrollIntoView({block:'nearest',behavior:'instant'});
   });
 }
}
