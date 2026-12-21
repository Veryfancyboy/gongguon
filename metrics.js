/* Public sources, not a popularity score. A method in the guide is never a test of a sale item. */
(function(root){
'use strict';
const guide={
  "뷰티": {
    "main": "완제품의 효과와 자극을 따로 봐요",
    "compare": "클렌저는 오염별 제거율(%), 보습제는 같은 시간 뒤 수분량과 수분 손실, 쿠션은 커버 유지율과 묻어남, 선크림은 SPF와 PA를 봐요.",
    "limit": "호수·처방·도포량·측정 시간이 같아야 해요. 성분 하나나 전후 사진, 첩포시험만으로 효과를 판정하지 않아요.",
    "refs": [
      "cos",
      "foam"
    ],
    "ex": "한국소비자원의 2024년 폼클렌저 10종 시험에서 클렌징 오일 제거 성능은 모두 우수했지만, 자외선차단제를 제거하는 성능은 제품마다 달랐어요."
  },
  "리빙": {
    "main": "실사용 조건에서의 기능과 내구성",
    "compare": "세제는 오염·수온·세탁량별 세척력과 용해성, 선반은 고정 방식별 허용 하중(kg)과 처짐(mm), 직물은 세탁 후 수축률(%)을 봐요.",
    "limit": "생활화학제품은 신고·승인 대상 여부와 번호를 먼저 확인해요. 안전기준 적합은 세정력 우위를 뜻하지 않아요.",
    "refs": [
      "deter",
      "chem",
      "recall"
    ],
    "ex": "2026년 한국소비자원 캡슐세제 8종 시험은 일상·혈액과 잉크·피지·음식물 오염을 나눴어요. 혈액과 잉크에는 2종이 상대적으로 우수했지만 피지와 음식물 오염에는 우수 등급이 없었어요."
  },
  "식품": {
    "main": "같은 식품을 같은 양으로 비교해요",
    "compare": "가공식품은 100 g 또는 100 mL와 실제 1회분의 열량(kcal), 당류·단백질(g), 나트륨(mg)을 구분해요. 신선식품은 등급·순중량·생산일과 보관 조건을 봐요.",
    "limit": "가열 전후, 고형량과 총량을 섞지 않아요. 알레르기·회수 대상과 소비기한은 따로 확인하며 맛이나 건강 효과를 수치로 추정하지 않아요.",
    "refs": [
      "food",
      "foodbase"
    ]
  },
  "육아": {
    "main": "연령·체중에 맞는 안전성과 내구성",
    "compare": "대상 제품의 KC 신고·모델과 리콜을 확인하고, 이동기구는 같은 하중·속도에서 제동거리(m)와 충격 후 파손, 가구는 전도와 잠금 장치를 봐요.",
    "limit": "안전 적합은 성능 순위가 아니에요. 어린이용 음료는 식품의 영양표시로, 전기제품은 해당 기기의 시험으로 봐요.",
    "refs": [
      "kc",
      "recall",
      "scoot"
    ],
    "ex": "2023년 어린이용 킥보드 시험은 50 kg을 싣고 초속 2.5 m로 15 cm 턱에 3회 충돌시켰어요. 10종 중 5종의 충격 내구성이 상대적으로 우수했어요. 안전기준의 초속 2 m 시험과는 달라요."
  },
  "패션": {
    "main": "착용과 세탁 뒤의 변화",
    "compare": "내의는 같은 두께와 온도 조건의 보온성(%), 흡수·건조 시간(분), 양말·의류는 세탁 후 치수 변화율(%), 보풀·마찰 견뢰도 등급을 봐요.",
    "limit": "색상과 혼용률, 세탁 조건이 다르면 직접 비교하지 않아요. 기능성 원사나 원단 이름만으로 보온성을 판정하지 않아요.",
    "refs": [
      "warm",
      "search"
    ],
    "ex": "서울YWCA의 2015년 기능성 내의 시험은 발열체를 천으로 덮었을 때의 열 손실을 비교했어요. 21종 중 보온성 30.4%와 36.2%가 상대적으로 우수했지만 모든 내의의 기준은 아니에요."
  },
  "건강": {
    "main": "기능성 원료와 허가 목적을 구분해요",
    "compare": "건강기능식품은 신고번호·인정 기능과 1일 섭취량당 기능성분(mg·μg·CFU 등), 의료기기는 모델·허가 목적과 측정 오차, 운동기구는 하중과 내구성을 봐요.",
    "limit": "일반식품·의료기기·운동용품을 구별해요. 원료 중량이나 고함량, 허가 사실만으로 치료 효과나 우월성을 판단하지 않아요.",
    "refs": [
      "health",
      "med",
      "sport"
    ]
  },
  "가전": {
    "main": "정격 수치가 아닌 실제 작동 성능",
    "compare": "보조배터리는 같은 전압·전류에서 방전량(Wh)과 표시량 대비 비율(%), 조리기는 조리 시간(분)과 소비전력량(Wh), 가습기는 분무량(mL/h)과 소음(dB)을 봐요.",
    "limit": "부하·모드·측정 거리가 다르면 순위를 내지 않아요. 안전인증과 과열·리콜은 성능과 따로 확인해요.",
    "refs": [
      "power",
      "kc",
      "recall"
    ],
    "ex": "2019년 보조배터리 7종 시험은 고속(9 V·1.6 A)과 일반(5 V·2 A) 방전량을 평균했어요. 표시 에너지 대비 69~91%였고, 91%는 그 시험의 최고치이지 보편적인 합격선이 아니에요."
  },
  "주방": {
    "main": "소재 안전과 반복 사용 후 성능",
    "compare": "식품 접촉 재질과 용출 시험을 확인해요. 코팅 팬은 같은 하중·온도에서 마모 횟수와 금속 노출, 냄비는 열 분포와 변형, 가위는 반복 절단 후 성능을 봐요.",
    "limit": "코팅 팬 기준을 스테인리스 냄비에 그대로 적용하지 않아요. 재질 등급과 두께만으로는 내구성을 알 수 없어요.",
    "refs": [
      "pan",
      "search"
    ],
    "ex": "한국소비자원은 2023년 코팅 팬 13종을 비교했어요. 스테인리스 뒤집개와 하중을 달리한 철수세미로 각 조건에서 3,000회씩 마찰한 뒤 금속이 드러나는지 봤어요. 이 시험에서 8종의 코팅 내구성이 상대적으로 우수했어요."
  },
  "반려동물": {
    "main": "동물·급여 목적에 맞춘 영양표시",
    "compare": "주식·간식·보조사료를 구분하고 원료, 등록성분, 수분(%), 열량(kcal)과 체중별 급여량(g)을 봐요. 수분이 다르면 필요한 실측값이 있을 때만 건물 또는 열량 기준으로 비교해요.",
    "limit": "조단백 ‘이상’과 수분 ‘이하’는 측정값이 아니에요. 완전사료 영양 기준으로 간식이나 보조사료의 우열을 가리지 않아요.",
    "refs": [
      "feed",
      "pets"
    ]
  },
  "여행·문화": {
    "main": "같은 날짜와 이용권의 실제 조건",
    "compare": "입장권은 사용 가능일·운영 시간·제외일·필수 추가금과 미사용 환불률(%), 공연은 좌석 등급·관람 시간·취소 시점별 수수료를 봐요.",
    "limit": "환불 조건은 확인할 수 있지만 공연 만족도나 시설 품질과는 달라요. 다른 시즌·다른 좌석·시설 전체 별점을 해당 티켓에 옮기지 않아요.",
    "refs": [
      "terms"
    ]
  },
  "도서·교육": {
    "main": "판본과 실제 구성, 기기와 학습 효과",
    "compare": "도서는 ISBN·판차·권수·부록, 전자 교구는 연령·호환 교재·인식 오류율(%)과 사용시간(h)을 봐요. 학습 효과는 대상 연령과 비교집단, 같은 평가 도구를 갖춘 연구로 구분해요.",
    "limit": "아이가 좋아한다는 후기나 KC 표시는 학습 효과의 증거가 아니에요. 전자 완구는 해당 모델의 안전확인과 리콜을 따로 봐요.",
    "refs": [
      "isbn",
      "study",
      "kc"
    ]
  },
  "기타": {
    "main": "제품의 용도를 먼저 특정해요",
    "compare": "운동기구는 제조사 최대 하중(kg), 실제 연속 사용시간(분), 반복 내구성(회), 같은 조건의 소음(dB)을 봐요. 다른 품목은 같은 용도와 시험법을 확인한 뒤 항목을 정해요.",
    "limit": "기준이 맞지 않으면 비교를 보류해요. 시험하중과 사용자 허용 체중은 다르고 운동량 표시가 체중 감소를 보장하지 않아요.",
    "refs": [
      "search",
      "sport",
      "walking"
    ]
  }
};
const refs={
  "search": [
    "소비자24 · 품질 비교시험",
    "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptList.do"
  ],
  "principle": [
    "한국소비자원 · 시험 절차",
    "https://www.kca.go.kr/webzine/board/view?div=kca_2611&linkId=1089&menuId=MENU00307"
  ],
  "cos": [
    "식약처 · 화장품 실증 고시",
    "https://www.mfds.go.kr/brd/m_211/view.do?seq=14520"
  ],
  "foam": [
    "한국소비자원 · 폼클렌저 10종",
    "https://korea.kr/briefing/policyBriefingView.do?newsId=156661090"
  ],
  "deter": [
    "소비자24 · 캡슐세제 8종",
    "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?cntntsId=00000566&infoId=A1081402"
  ],
  "chem": [
    "초록누리 · 신고 대상",
    "https://ecolife.mcee.go.kr/ecolife/sysInfo/safeDclrProdIntro?pMENU_NO=2149"
  ],
  "food": [
    "식품안전나라 · 영양표시",
    "https://www.foodsafetykorea.go.kr/portal/board/boardDetail.do?bbs_no=bbs420&menu_grp=MENU_NEW03&menu_no=3714&ntctxt_no=1069325"
  ],
  "health": [
    "식약처 · 건강기능식품 조회",
    "https://data.mfds.go.kr/hid/opbaa01/prdtSrchLst.do"
  ],
  "med": [
    "식약처 · 의료기기 조회",
    "https://udiportal.mfds.go.kr/search/data/MNU20237"
  ],
  "sport": [
    "헬스기구 안전확인기준",
    "https://www.law.go.kr/LSW/flDownload.do?flSeq=171618889"
  ],
  "feed": [
    "농림축산식품부 · 사료 표시",
    "https://www.mafra.go.kr/bbs/home/792/583313/download.do"
  ],
  "pets": [
    "국립축산과학원 · 사료 영양표준",
    "https://www.nias.go.kr/front/soboarddown.do?boardSeqNum=4172&cmCode=M090814150850297&fileSeqNum=3781"
  ],
  "pan": [
    "한국소비자원 · 프라이팬 13종",
    "https://www.kca.go.kr/home/sub.do?menukey=4002&mode=view&no=1003437619"
  ],
  "warm": [
    "소비자24 · 기능성 내의 시험",
    "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A0000534"
  ],
  "power": [
    "소비자24 · 보조배터리 시험",
    "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1078033"
  ],
  "scoot": [
    "한국소비자원 · 어린이 킥보드",
    "https://www.kca.go.kr/smartconsumer/sub.do?menukey=7301&mode=view&no=1003519570"
  ],
  "terms": [
    "소비자분쟁해결기준 · 공연·숙박",
    "https://www.kca.go.kr/home/board/downloadlink.do?bid=00000152&did=1003039356&fno=10028882"
  ],
  "isbn": [
    "국립중앙도서관 · 도서 식별",
    "https://www.nl.go.kr/NL/contents/N31101030500.do"
  ],
  "study": [
    "공정위 · 표시광고 실증",
    "https://www.ftc.go.kr/www/selectBbsNttView.do?bordCd=3&key=12&nttSn=47957"
  ],
  "walking": [
    "한국소비자원 · 워킹머신 시험",
    "https://www.kca.go.kr/webzine/board/view?div=kca_2204&linkId=405&menuId=MENU00307"
  ],
  "kc": [
    "제품안전정보센터 · 인증·리콜",
    "https://www.safetykorea.kr/"
  ],
  "foodbase": [
    "식품안전나라 · 회수 정보",
    "https://www.foodsafetykorea.go.kr/"
  ],
  "recall": [
    "제품안전정보센터 · 리콜 조회",
    "https://www.safetykorea.kr/recall/recallBoard"
  ]
};
const files={
  "som.u.i:290004/picharuni": {
    "key": "som.u.i:290004",
    "ig": "som.u.i",
    "id": "290004",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-24T21:00:00+09:00",
    "listedEnd": "2026-12-24T23:59:00+09:00",
    "category": "뷰티",
    "title": "하루니 듀얼 포밍 캡슐 클렌저",
    "picture": "picharuni",
    "unit": "150 mL",
    "product": "하루니 듀얼 폼 캡슐 클렌저",
    "binding": "https://haruni.kr/product/detail.html?product_no=45",
    "type": "missing",
    "scope": "세안제 · 150 mL",
    "brief": "세정력 수치 미확인",
    "lead": "어떤 성분이 들었는지는 알 수 있지만, 얼마나 잘 지워지는지는 확인되지 않았어요.",
    "stats": [
      [
        "차단제·클렌징 오일 제거율",
        "미확인"
      ],
      [
        "피부 일차자극 지수",
        "미확인"
      ],
      [
        "세안 후 수분량·pH",
        "미확인"
      ]
    ],
    "limits": "손등 전후 사진과 저자극 문구만으로는 제거율이나 자극도를 판단할 수 없어요. 한국소비자원 폼클렌저 시험 10종에 이 제품은 포함되지 않았어요.",
    "sources": [
      [
        "제품 표시",
        "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261012/copy-1791810413-haruni_detail_10.jpg"
      ],
      [
        "손등 시연",
        "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261012/copy-1791810398-haruni_detail_08.jpg"
      ],
      [
        "저자극 설명",
        "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261214/08_POINT02.jpg"
      ],
      [
        "소비자원 10종 시험",
        "https://korea.kr/briefing/policyBriefingView.do?newsId=156661090"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "focus": "자외선차단제와 클렌징 오일을 따로 시험해 각각 세정 전후 잔여량과 자극도를 봐요. 전성분 개수는 세정 점수가 아니에요."
  },
  "hongmerry__:221572/pic11": {
    "key": "hongmerry__:221572",
    "ig": "hongmerry__",
    "id": "221572",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "뷰티",
    "title": "케이스키니 바디앰플",
    "picture": "pic11",
    "unit": "50 mL",
    "product": "케이스키니 PCL 바디앰플",
    "binding": "https://kskinny.co.kr/surl/P/19",
    "type": "brand",
    "scope": "바디앰플 50 mL · 동명 시험, 현 처방 일치 미확인",
    "brief": "브랜드 시험 · 현 처방 미확인",
    "lead": "브랜드 자료에서 8주 후 복부 피하지방층 길이 변화는 6.83%예요. 광고의 34%는 최댓값이지 체중이나 허리둘레 감소율이 아니에요.",
    "stats": [
      [
        "복부 피하지방층 길이 · 8주",
        "6.83% · 최대 34%"
      ],
      [
        "대퇴부 피하지방층 길이 · 8주",
        "4.97% · 최대 13%"
      ],
      [
        "복부 육안 등급 · 전 → 4주 → 8주",
        "3.650 → 3.600 → 3.350"
      ],
      [
        "피부 자극 지수 · 별도 32명",
        "0.00"
      ]
    ],
    "limits": "대조군과 보고서 전문은 미확인이에요. 사용 전후 변화만으로 제품의 효과나 타 제품 대비 우위가 입증되지는 않아요.",
    "sources": [
      [
        "시험 조건·수치",
        "https://ecimg.cafe24img.com/pg376b23476244059/kskinny/web/upload/NNEditor/20250728/copy-1753683356-21_EC8898ECA095.jpg"
      ],
      [
        "연구자 평가표",
        "https://ecimg.cafe24img.com/pg376b23476244059/kskinny/web/upload/NNEditor/20250728/copy-1753683357-28_EC8898ECA095.jpg"
      ],
      [
        "별도 첩포시험",
        "https://ecimg.cafe24img.com/pg376b23476244059/kskinny/web/upload/NNEditor/20250728/copy-1753683357-25_EC8898ECA095.jpg"
      ],
      [
        "공구 표시",
        "https://ecimg.cafe24img.com/pg376b23476244059/kskinny/web/upload/NNEditor/20260608/31.jpg"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "method": "브랜드가 공개한 ‘피씨엘바디앰플의 일시적 셀룰라이트 개선’ 시험 발췌예요. 20~50세 여성 23명 대상, 사용 전·4주·8주 피부 측정. 복부 육안 등급은 4주 p=0.317, 8주 p=0.014로 보정 기준(p<0.025)을 8주에만 충족했어요. 이 유의확률은 피하지방층 길이에 해당하지 않아요. 길이의 실측값(mm)과 분석 인원은 미확인이에요. 자극 지수는 32명이 24시간 첩포한 별도 시험 결과로, 발생률 0%를 뜻하지 않아요.",
    "focus": "같은 부위의 사용 전후 측정값, 대조군 대비 변화와 인원·기간을 비교해요. 단품과 로션을 함께 쓴 결과는 구별해요."
  },
  "som.u.i:291115/prod291115c": {
    "key": "som.u.i:291115",
    "ig": "som.u.i",
    "id": "291115",
    "start": "2026-12-17T09:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "뷰티",
    "title": "벨르랑코 톤업 선크림·쿠션 2차",
    "picture": "prod291115c",
    "unit": "13 g",
    "product": "벨르랑코 하이 커버 퓨어 쿠션",
    "binding": "https://hailcomu.cafe24.com/product/소영-x-벨르랑코-하이커버-퓨어-쿠션/107/category/55/display/1/",
    "type": "brand",
    "scope": "쿠션 본품 · 13 g · 21호와 23호 공통 표시",
    "brief": "SPF50+ PA+++ · 제품 표시",
    "lead": "자외선 차단 표시는 확인했지만, 24시간 뒤 커버가 얼마나 남는지는 확인되지 않았어요.",
    "stats": [
      [
        "자외선 차단 표시",
        "SPF50+ / PA+++"
      ],
      [
        "피부 일차자극 · 33명",
        "무자극 판정"
      ],
      [
        "24시간 커버 유지율",
        "미확인"
      ],
      [
        "묻어남 감소율",
        "미확인"
      ]
    ],
    "limits": "33명은 자극 시험 인원이지 커버력 시험 인원이 아니에요. 호수별 시험은 확인되지 않았고 사용 전후 예시 사진은 유지율을 대신할 수 없어요.",
    "sources": [
      [
        "공식 표시",
        "https://bellelanco.com/web/upload/NNEditor/20250502/ef4cb4b032d07401fcf7963428773c3c.jpg"
      ],
      [
        "자극 시험 요약",
        "https://bellelanco.com/web/upload/NNEditor/20250502/a97b2f922bd34b53325f437cfe01ed74.jpg"
      ],
      [
        "24시간 예시",
        "https://bellelanco.com/web/upload/NNEditor/20250502/bc4264adb2946d5d47abb680428d61d3.jpg"
      ],
      [
        "호수 구분",
        "https://bellelanco.com/web/upload/NNEditor/20250502/24abd641e13d83488d33c06685ccc958.jpg"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "method": "브랜드가 공개한 ㈜KC피부임상연구센터의 피부 일차자극 시험 요약이에요. 시험 기간·색상별 인원·자극지수는 공개 이미지에서 확인되지 않았어요. 개인에 따라 반응이 다를 수 있어요.",
    "focus": "같은 호수와 도포량에서 일정 시간이 지난 뒤 커버 유지율(%)과 동일 압력에서 묻어나는 양을 봐요."
  },
  "som.u.i:291115/prod291115": {
    "key": "som.u.i:291115",
    "ig": "som.u.i",
    "id": "291115",
    "start": "2026-12-17T09:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "뷰티",
    "title": "벨르랑코 톤업 선크림·쿠션 2차",
    "picture": "prod291115",
    "unit": "50 mL",
    "product": "벨르랑코 워터글로우 디펜스 톤업 선크림",
    "binding": "https://hailcomu.cafe24.com/product/소영x-벨르랑코-톤업-선크림/92/category/55/display/1/",
    "type": "label",
    "scope": "톤업 선크림 · 50 mL",
    "brief": "SPF50+ PA++++ · 용기 표시",
    "lead": "용기에 표시된 UVB와 UVA 차단 등급이에요. 실제 지속 시간이나 내수성을 뜻하지 않아요.",
    "stats": [
      [
        "자외선 B 차단 지수",
        "SPF50+"
      ],
      [
        "자외선 A 차단 등급",
        "PA++++"
      ],
      [
        "물에 닿은 뒤 차단 지속성",
        "미확인"
      ],
      [
        "현 판매품의 자극 지수",
        "미확인"
      ]
    ],
    "limits": "자극 시험의 이름에는 ‘톤업’이 없고 같은 처방인지 확인되지 않았어요. 이 제품의 자극 지수로 인용하지 않았어요.",
    "sources": [
      [
        "용기 원문",
        "https://bellelanco.com/web/upload/NNEditor/20250716/3c61b3d10d3a0d9501ed341baa3d70a9.jpg"
      ],
      [
        "시험명 대조",
        "https://bellelanco.com/web/upload/NNEditor/20250716/d8ee62e5aa184a365b3c3215f9016ee2.jpg"
      ],
      [
        "제품 표시",
        "https://bellelanco.com/web/upload/NNEditor/20250317/b05eeadd97f2b7ec1214c41e80fd66cd.jpg"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "focus": "동일한 도포량·조건의 SPF와 PA, 필요하면 내수성 시험을 확인해요. 피부 자극과 자외선 차단은 별개예요."
  },
  "seonju0815:299792/picT0": {
    "key": "seonju0815:299792",
    "ig": "seonju0815",
    "id": "299792",
    "start": "2026-12-18T00:00:00+09:00",
    "end": "2026-12-24T23:59:00+09:00",
    "listedEnd": null,
    "category": "도서·교육",
    "title": "리틀퓨처북 뽀로로펜 코딩S",
    "picture": "picT0",
    "unit": "품번 8809758733480",
    "product": "토이트론 리틀퓨처북 뽀로로펜 코딩S",
    "binding": "https://shop.srookpay.com/ibuild/Detail/SIB38627989",
    "type": "registry",
    "scope": "코딩S · 단독 옵션",
    "brief": "37개월 이상 · AAA 2개 별매",
    "lead": "제조사 표시와 안전확인 등록은 대조했어요. 학습 효과나 내구성의 우위는 확인되지 않았어요.",
    "stats": [
      [
        "제조사 권장 연령",
        "37개월 이상"
      ],
      [
        "건전지",
        "AAA 2개 · 별매"
      ],
      [
        "그림책 · 포스터",
        "3권 · 3종"
      ],
      [
        "안전확인 신고번호",
        "CB064R4121-2001"
      ],
      [
        "인식 오류율·배터리 사용시간",
        "미확인"
      ]
    ],
    "limits": "KC 안전확인은 완구 안전기준에 관한 판단이에요. 녹음 품질이나 내구성, 교육 효과의 근거가 아니에요. 실제 출고품의 포장 번호를 확인하세요.",
    "sources": [
      [
        "제조사 표시",
        "https://www.toytronmall.co.kr/goods/goods_view.php?goodsNo=1000003537"
      ],
      [
        "구성·연령",
        "https://toytron1454.cafe24.com/b001/fl0016/01.jpg"
      ],
      [
        "안전확인 원문",
        "https://www.safetykorea.kr/release/certDetail?certNum=CB064R4121-2001&certUid=5742602"
      ],
      [
        "리콜 조회",
        "https://www.safetykorea.kr/recall/recallBoard?selectedOption=5&textWord=CB064R4121&pageNo=0"
      ],
      [
        "다른 기재 번호 조회",
        "https://www.safetykorea.kr/search/searchPop?certNum=CB064R4121-2002"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "method": "제조사 공식몰은 코딩S에 위 번호를 표시해요. 제품안전정보센터의 등록 모델은 ‘리틀퓨처북’, 수입자는 토이트론, 확인일은 2022.08.11이며 적합으로 기재돼 있어요. 등록 모형과 공구 사진을 대조했지만 발송될 실물까지 검사한 것은 아니에요. 다른 판매처의 끝자리 2002는 조회되지 않아 제외했어요. 미조회만으로 미인증을 뜻하지는 않아요.",
    "focus": "같은 교재와 펜으로 눌렀을 때 인식 오류율과 연속 재생 시간을 확인해요. 교육 효과는 실제 비교 연구가 있어야 해요."
  },
  "teenywishmarket:295277/-": {
    "key": "teenywishmarket:295277",
    "ig": "teenywishmarket",
    "id": "295277",
    "start": "2026-12-21T00:00:00+09:00",
    "end": "2026-12-31T23:59:00+09:00",
    "listedEnd": null,
    "category": "육아",
    "title": "뉴케어 마이키즈 12차",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "어린이 음료 · 여섯 맛 모두 1팩 150 mL",
    "brief": "1팩 당류 3.7 g 또는 8 g",
    "lead": "저당 고소한맛은 다른 다섯 맛보다 당류가 한 팩에 4.3 g 적어요. 열량과 단백질은 같아요.",
    "stats": [
      [
        "당류 · 저당 고소한맛",
        "3.7 g"
      ],
      [
        "당류 · 나머지 다섯 맛",
        "8 g"
      ],
      [
        "열량 · 단백질 / 전 맛",
        "150 kcal · 5 g"
      ],
      [
        "나트륨 · 초코맛",
        "85 mg"
      ],
      [
        "나트륨 · 초코 외 다섯 맛",
        "75 mg"
      ]
    ],
    "limits": "초코·딸기·밀크·바나나·블루베리·저당 고소한맛의 판매 라벨 기준입니다. 우유·대두 함유. 영양표만으로 성장 효과나 개인에게 맞는 섭취량을 판단할 수 없어요.",
    "sources": [
      [
        "기본 5종 영양표",
        "https://img.srookpay.com/userfiles/vitalplant00/thumb/202608210426225688149f385ec7-a400-483b-bda8-24934f984251.jpg"
      ],
      [
        "저당 영양표",
        "https://img.srookpay.com/userfiles/vitalplant00/thumb/2026082104265393596206faf796-e35d-47cc-880e-6442197fbaff.jpg"
      ],
      [
        "공구 옵션",
        "https://shop.srookpay.com/vitalplant00/Detail/SVI89258268"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "guide": "식품",
    "focus": "같은 150 mL로 맞춘 영양표예요. 100 mL로 환산하면 당류는 저당 약 2.5 g, 다른 다섯 맛 약 5.3 g이에요. 당류가 적다고 총열량이 낮다는 뜻은 아니에요."
  },
  "amor___ha:289995/-": {
    "key": "amor___ha:289995",
    "ig": "amor___ha",
    "id": "289995",
    "start": "2026-12-21T10:00:00+09:00",
    "end": "2026-12-23T23:58:00+09:00",
    "listedEnd": null,
    "category": "기타",
    "title": "이고진 스텝퍼 2종",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "운동기구 · 공구 중인 2종",
    "brief": "최대 하중 120 kg 또는 100 kg",
    "lead": "제조사가 표시한 최대 하중은 더리얼 120 kg, 트위스트 파워플러스 100 kg이에요.",
    "stats": [
      [
        "더리얼 · 계단형",
        "120 kg"
      ],
      [
        "파워플러스 · 트위스트형",
        "100 kg"
      ],
      [
        "파워플러스 연속 사용 안내",
        "최대 60분"
      ],
      [
        "같은 하중의 소음·내구성",
        "미확인"
      ]
    ],
    "limits": "공구에 없는 ST7은 뺐어요. 표시된 하중은 성능 시험 하중이나 운동 효과가 아니에요. 연속 사용은 제품 설명서와 개인 상태를 우선하세요.",
    "sources": [
      [
        "제조사 비교표",
        "https://egojin.hgodo.com/common_banner/ect/insta/hyuna_insta_04_compare.jpg"
      ],
      [
        "공구 2종",
        "https://egojin.com/product/detail.html?product_no=8439"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "focus": "제조사가 정한 한도, 같은 속도·체중에서의 소음과 반복 후 유압 성능을 나눠 봐요."
  },
  "j_ujjjj:300951/prod299099": {
    "key": "j_ujjjj:300951",
    "ig": "j_ujjjj",
    "id": "300951",
    "start": "2026-12-17T00:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "여행·문화",
    "title": "테르메덴",
    "picture": "prod299099",
    "unit": "시설 전체",
    "product": "이천 테르메덴",
    "binding": "https://m.place.naver.com/place/11701945/review/visitor",
    "type": "terms",
    "scope": "이천 테르메덴 · 풀앤스파 종일권",
    "brief": "종일권 · 기간 내 미사용 100% 환불",
    "lead": "공구 판매처의 풀앤스파 종일권 기준이에요. 찜질스파를 이용할 때만 찜질복 대여료가 추가돼요.",
    "stats": [
      [
        "유효기간 종료",
        "2027.03.01"
      ],
      [
        "평일 / 토·일·공휴일",
        "09~18시 / 09~21시"
      ],
      [
        "마지막 입장",
        "마감 1시간 전"
      ],
      [
        "찜질스파 이용 시 찜질복",
        "대여 5,000원"
      ],
      [
        "미사용 / 사용 후 환불",
        "기간 내 100% / 불가"
      ]
    ],
    "limits": "숙박이나 다른 패키지에는 적용되지 않아요. 혼잡 시 대기할 수 있고 운영시간은 바뀔 수 있어요. 시설 전체 별점으로 이 이용권의 품질을 평가하지 않아요.",
    "sources": [
      [
        "판매 조건 원문",
        "https://experiences.myrealtrip.com/products/7507031"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "focus": "같은 이용 날짜, 입장 시간, 추가 비용과 환불 조건을 확인해요. 다른 패키지나 숙박에는 이 조건을 적용하지 않아요."
  },
  "school__lab:298435/-": {
    "key": "school__lab:298435",
    "ig": "school__lab",
    "id": "298435",
    "start": "2026-12-21T00:00:00+09:00",
    "end": "2026-12-27T23:59:00+09:00",
    "listedEnd": null,
    "category": "도서·교육",
    "title": "나민애의 문해력게임",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "terms",
    "scope": "겜툰 · 학습만화 1~7권 세트",
    "brief": "본책 7권 · 학습 효과 미확인",
    "lead": "공구 원문과 판매 선택지에서 1~7권 구성을 확인했어요. 사은품은 본책 권수에 넣지 않았어요.",
    "stats": [
      [
        "본책",
        "전 7권"
      ],
      [
        "사은품",
        "밍꼬발랄 페이퍼 토이북"
      ],
      [
        "세트 ISBN·판차",
        "미확인"
      ],
      [
        "비교집단을 둔 독해력 평가",
        "미확인"
      ]
    ],
    "limits": "같은 제목의 다른 세트나 단권 후기를 합치지 않았어요. 권수는 확인할 수 있지만 실제 독해력 향상을 입증하지는 않아요.",
    "sources": [
      [
        "공구 원문",
        "https://cafe.naver.com/schoollabbbb/7554"
      ],
      [
        "판매 구성 · 일부 접속 제한",
        "https://item.gmarket.co.kr/Item?goodscode=4771542483"
      ]
    ],
    "checked": "2026-12-21T11:25:00+09:00",
    "review": "pending",
    "focus": "ISBN·판차와 빠진 권이 없는지, 학습 효과라면 같은 연령의 비교집단과 평가 도구를 봐요."
  },
  "mollyjjang:297388/-": {
    "key": "mollyjjang:297388",
    "ig": "mollyjjang",
    "id": "297388",
    "start": "2026-12-13T09:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "식품",
    "title": "핀카라로카 유기농 올리브오일 4차",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "핀카 라 로카 4차 · 500 mL",
    "brief": "500 mL · 6월 수입분 검사",
    "lead": "한글 표시에는 스페인산 유기농 올리브유 100%, 국내 소분으로 적혀 있어요. 판매자가 제시한 검사 수치는 2026년 6월 수입분 기준이에요.",
    "stats": [
      [
        "원재료",
        "스페인산 유기농 올리브유 100%"
      ],
      [
        "산도 · 6월 수입분",
        "0.18%"
      ],
      [
        "과산화물가 · 같은 수입분",
        "4.3 meq O₂/kg"
      ],
      [
        "총폴리페놀 · 카페산 환산",
        "456 mg/kg"
      ],
      [
        "기본 배송비 포함 · 2병 / 4병",
        "28,900원 / 51,900원"
      ]
    ],
    "limits": "456 mg은 한 병 함량이 아니에요. 현재 출고품과 검사한 수입분이 같은지는 미확인이에요. 공구 달력은 23일, 판매 버튼은 25일 마감으로 달라 이른 일정까지만 표시해요.",
    "sources": [
      [
        "한글 표시·시험 발췌",
        "https://cafeptthumb-phinf.pstatic.net/MjAyNjEyMTdfNDEg/MDAxNzk3NDg2MjUyNDYx.5Xco9ZiX5RlHv2R-SRiQD3MMFWfiElF0IrzV4GWv9FAg.fyOF-zsgSJ5IFSo_-RwtKE8Qaqbcc2aI6GkbeOD2qGsg.PNG/%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%9C%A02.png?type=w1600"
      ],
      [
        "판매 조건",
        "https://sanjitalk.com/article/3691"
      ],
      [
        "4차 일정",
        "https://link.inpock.co.kr/mollyjjang"
      ]
    ],
    "checked": "2026-12-21T11:49:00+09:00",
    "review": "pending",
    "focus": "검사한 생산분과 출고품의 일치 여부, 수확 시점과 보관 조건을 확인하고 소진할 양으로 비교해요."
  },
  "minhi.house:298818/-": {
    "key": "minhi.house:298818",
    "ig": "minhi.house",
    "id": "298818",
    "start": "2026-12-18T10:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "주방",
    "title": "스프링클 주방가위",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "기코아티크 스프링클 미세톱니 주방가위",
    "brief": "판매자 표시 106 g · 색상 랜덤",
    "lead": "판매자 저울 사진과 제원을 확인했어요. 식재료를 자르는 시연은 있지만 반복 사용 후 절삭력을 비교한 시험은 아니에요.",
    "stats": [
      [
        "판매자 표시 · 무게",
        "106 g"
      ],
      [
        "미세톱니 표시",
        "0.5 mm"
      ],
      [
        "1개 / 2개 · 기본 배송비 포함",
        "6,900원 / 9,800원"
      ],
      [
        "색상 지정",
        "불가 · 무작위 발송"
      ],
      [
        "분리 세척·식기세척기 사용",
        "미확인"
      ]
    ],
    "limits": "일반 식재료 시연으로 뼈나 냉동육 절단, 장기 날 유지력이나 손목 피로 감소를 판단하지 않아요.",
    "sources": [
      [
        "판매처 원문",
        "https://shop.srookpay.com/moenzinc/Detail/SMO35237303"
      ],
      [
        "톱니 제원",
        "https://shop-phinf.pstatic.net/20261103_127/1793697492806cVRVj_JPEG/129794680667426526_593699912.jpg?type=w848"
      ],
      [
        "공구 일정",
        "https://link.inpock.co.kr/minhi.house"
      ]
    ],
    "checked": "2026-12-21T11:49:00+09:00",
    "review": "pending",
    "focus": "반복 절단 뒤의 성능과 손잡이 크기, 날을 분리해 씻을 수 있는지, 세척 후 건조 방법을 봐요."
  },
  "salrim_ggoma:298179/-": {
    "key": "salrim_ggoma:298179",
    "ig": "salrim_ggoma",
    "id": "298179",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "가전",
    "title": "VOVA 보조배터리 4차",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "보바 4차 · 기획전 중 4개 모델",
    "brief": "77 Wh와 38.5 Wh · 정격 에너지",
    "lead": "전압이 다르면 mAh 숫자를 직접 비교할 수 없어요. 아래는 제조사 표시 에너지와 공구 상품가예요. 배송비는 제외했어요.",
    "stats": [
      [
        "VA-116 도킹형",
        "38.5 Wh · 33,900원"
      ],
      [
        "VA-123 그립형",
        "77 Wh · 40,900원"
      ],
      [
        "VA-117 자석 부착형",
        "38.5 Wh · 73,900원"
      ],
      [
        "IN-28F 손난로",
        "35.52 Wh · 36,900원"
      ],
      [
        "같은 조건의 실측 방전량",
        "미확인"
      ]
    ],
    "limits": "실제 휴대폰에 전달되는 전력량은 변환 손실과 기종에 따라 달라요. 손난로 모델은 발열과 충전을 동시에 할 수 없어요. 도킹형은 판매처와 제조사의 무게 표기가 달라 비교에서 제외했어요.",
    "sources": [
      [
        "기획전 4차",
        "https://shop.srookpay.com/connecthub/Detail/SCO41326758"
      ],
      [
        "제조사 매뉴얼",
        "https://vova.co.kr/board/free/list.html?board_no=7"
      ],
      [
        "공구 일정",
        "https://link.inpock.co.kr/salrim_ggoma"
      ]
    ],
    "checked": "2026-12-21T11:49:00+09:00",
    "review": "pending",
    "focus": "같은 전압·전류에서 방전량과 충전 속도를 측정하고, 접속 방식과 휴대 무게를 따로 비교해요."
  },
  "de_elisa_shop:298091/-": {
    "key": "de_elisa_shop:298091",
    "ig": "de_elisa_shop",
    "id": "298091",
    "start": "2026-12-15T10:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "listedEnd": null,
    "category": "리빙",
    "title": "페블 캡슐 세제",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "페블 11차 · 일반 파워와 딥클린 하프",
    "brief": "일반 30알 · 하프 60알",
    "lead": "각각 한 포장에 15,000원이고 기본 배송비 3,000원을 더했어요. 권장 세탁량이 달라 한 알 가격으로만 비교하면 안 돼요.",
    "stats": [
      [
        "일반 파워 · 12 g × 30알",
        "1알 600원"
      ],
      [
        "딥클린 하프 · 60알",
        "1알 300원"
      ],
      [
        "하프 권장량 · 판매자 안내",
        "3~4 kg에 1알"
      ],
      [
        "일반형 신고번호 표기",
        "EA23-03-0147"
      ]
    ],
    "limits": "일반형 상세표의 7 kg 이하와 이상이 겹쳐 경계량의 권장 개수는 보류했어요. 향 알레르기 물질도 표시돼 있어요. 산소계 표백제 시험을 이 세제의 결과로 쓰지 않았어요.",
    "sources": [
      [
        "고시·옵션 · 접속 제한 가능",
        "https://smartstore.naver.com/buynpium/products/9927917099"
      ],
      [
        "공구 안내",
        "https://www.instagram.com/de_elisa_shop/p/Dg7pR0zozp-/"
      ],
      [
        "일정",
        "https://link.inpock.co.kr/deelisa"
      ]
    ],
    "checked": "2026-12-21T11:49:00+09:00",
    "review": "pending",
    "focus": "같은 세탁물 무게에 들어가는 비용과 물 온도별 용해성을 봐요. 신고번호는 판매자 표시이지 세척력 수치가 아니에요."
  },
  "23.___.home:299482/-": {
    "key": "23.___.home:299482",
    "ig": "23.___.home",
    "id": "299482",
    "start": "2026-12-21T10:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "listedEnd": null,
    "category": "육아",
    "title": "아가드 미아방지 스마트태그 2차",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "아가드 커넥티드 태그 2차 · OS별 전용",
    "brief": "주변 기기 이용 · 실시간 GPS 아님",
    "lead": "자체 GPS가 아니라 주변의 호환 기기가 감지한 위치를 활용해요. iOS용과 안드로이드용은 서로 호환되지 않아요.",
    "stats": [
      [
        "iOS 전용 · iOS 18.4 이상",
        "9,900원"
      ],
      [
        "안드로이드 전용 · 9 이상",
        "11,900원"
      ],
      [
        "기본 배송비 · 3만 원 미만",
        "3,000원"
      ],
      [
        "배터리",
        "CR2032 교체형"
      ],
      [
        "고정 갱신 주기",
        "보장되지 않음"
      ]
    ],
    "limits": "마지막 감지 위치만 나올 수 있어요. 제조사도 보호자의 감독을 대신하는 기기가 아니라고 안내해요. 가격은 케이스 제외 태그 단품이에요.",
    "sources": [
      [
        "공식몰 2차 공구",
        "https://aguardmall.com/product/공구채쓰맘-커넥티드-미아방지-스마트태그/1492/"
      ],
      [
        "제조사 주의사항",
        "https://gi.esmplus.com/agaurd/Single_code/J_babyidea/B_Outside_Godds/1JB-034_Smart_tag/detail/gif_v/05.jpg"
      ],
      [
        "공구 일정",
        "https://link.inpock.co.kr/23.___.home"
      ]
    ],
    "checked": "2026-12-21T11:49:00+09:00",
    "review": "pending",
    "focus": "휴대폰 운영체제, 위치가 갱신되는 조건, 계정과 권한, 케이스 등 별매 비용을 봐요.",
    "guide": "육아"
  },
  "0909iii09:292615/-": {
    "key": "0909iii09:292615",
    "ig": "0909iii09",
    "id": "292615",
    "start": "2026-12-21T00:00:00+09:00",
    "end": "2026-12-28T00:00:00+09:00",
    "listedEnd": null,
    "category": "반려동물",
    "title": "펫스낵스 우신, 허파, 간",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "terms",
    "scope": "펫스낵스 · 우신 소형, 한우 허파, 한우 소간",
    "brief": "3종 각 1개 · 배송 포함 28,400원",
    "lead": "세 옵션의 판매 중량과 가격을 대조했어요. 상품정보 고시에는 다른 간식도 섞여 있어요.",
    "stats": [
      [
        "소간 · 200 g",
        "4,200원"
      ],
      [
        "허파 · 300 g",
        "7,200원"
      ],
      [
        "우신 소형 · 100 g",
        "13,500원"
      ],
      [
        "기본 배송비 · 3만 원 미만",
        "3,500원"
      ]
    ],
    "limits": "사진은 간과 허파 예시이며 우신이 빠져 있어요. 옵션과 다른 중량의 사진만으로 한 봉지의 개수·등록성분·권장 연령을 확정하지 않았어요.",
    "sources": [
      [
        "판매처 옵션 · 접속 제한 가능",
        "https://smartstore.naver.com/petsnacks/products/11140739971"
      ],
      [
        "판매자 급여 안내",
        "https://shop-phinf.pstatic.net/20250720_163/1753005912232Ud8FN_JPEG/15.jpg?type=w848"
      ],
      [
        "공구 일정",
        "https://link.inpock.co.kr/0909iii09"
      ]
    ],
    "checked": "2026-12-21T11:49:00+09:00",
    "review": "pending",
    "focus": "실물 표시의 대상 동물, 급여 가능 연령, 원재료와 보관법을 확인해요. 일반 간식은 주식과 따로 봐요."
  },
  "bybana__:300737/-": {
    "key": "bybana__:300737",
    "ig": "bybana__",
    "id": "300737",
    "start": "2026-12-21T11:00:00+09:00",
    "end": "2026-12-25T23:59:00+09:00",
    "listedEnd": null,
    "category": "패션",
    "title": "따숨 힛텍",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "label",
    "scope": "바이바나 × 에끌 따숨힛텍 상하의",
    "brief": "아동 M 상의 45 cm · 바지 64 cm",
    "lead": "폴리에스터 91%, 폴리우레탄 9%예요. 안쪽 기모와 흡착열 원리에 대한 설명은 있지만, 해당 제품의 보온율이나 온도 변화 수치는 찾지 못했어요.",
    "stats": [
      [
        "아동 M · 상의 / 바지 총장",
        "45 / 64 cm"
      ],
      [
        "성인 M · 상의 / 바지 총장",
        "61 / 88 cm"
      ],
      [
        "기본 아동 XS~L · 상품가",
        "7,900원"
      ],
      [
        "배송비 · 5만 원 미만",
        "3,000원"
      ],
      [
        "교환·반품 배송비 안내",
        "6,000원"
      ]
    ],
    "limits": "실측 오차는 1~2 cm예요. 사이즈·디자인에 따라 가격이 달라요. 판매처 타임세일 종료와 일정이 달라 공구 달력의 이른 마감까지만 표시해요.",
    "sources": [
      [
        "공구 판매처",
        "https://srok.kr/pPBc"
      ],
      [
        "치수·소재",
        "https://img.srookpay.com/userfiles/superge/thumb/202609031154257606987e117926-af6e-4e62-a0e5-f07f96a4c7ad.jpg"
      ],
      [
        "공구 일정",
        "https://inpk.link/bybana_shop"
      ]
    ],
    "checked": "2026-12-21T11:49:00+09:00",
    "review": "pending",
    "focus": "같은 조건에서의 보온율과 세탁 후 수축, 내복으로 겹쳐 입을 때의 실측을 봐요."
  },
  "t.minnn_:298937/-": {
    "key": "t.minnn_:298937",
    "ig": "t.minnn_",
    "id": "298937",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "listedEnd": null,
    "category": "가전",
    "title": "스테나 히토레인 가습기",
    "picture": "",
    "unit": "",
    "product": "",
    "binding": "",
    "type": "missing",
    "scope": "트민녀 × 스테나 가습기 · 세부 모델 미확인",
    "brief": "세척 범위와 가습량 미확인",
    "lead": "판매자는 ‘3초 세척’을 강조하지만 어느 부품까지 포함해 시간을 쟀는지 확인하지 못했어요. 물통 용량과 시간당 가습량도 서로 다른 값이에요.",
    "stats": [
      [
        "판매자 표기 · 세척",
        "3초 · 범위 미확인"
      ],
      [
        "같은 운전 모드의 가습량과 소음",
        "미확인"
      ],
      [
        "연장 일정 · 판매자 공지",
        "12월 21일 23:59"
      ]
    ],
    "limits": "일정에는 ‘히토레인’, 구매 링크에는 ‘하토레인’으로 적혀 있어요. 판매자와 연결은 확인했지만 정확한 모델 번호가 없어 유사 기종의 사양이나 가격은 쓰지 않았어요.",
    "sources": [
      [
        "판매자 연장 공지·일정",
        "https://link.inpock.co.kr/t.minnn_"
      ],
      [
        "구매 링크 · 네이버 앱 필요할 수 있음",
        "https://mkt.shopping.naver.com/link/6b20c6013389755bf879fd12"
      ]
    ],
    "checked": "2026-12-21T12:09:00+09:00",
    "review": "pending",
    "focus": "물에 닿는 부품을 모두 분리해 닦을 수 있는지, 같은 운전 모드에서 시간당 가습량(mL/h)과 소음(dB)이 얼마인지 확인하세요."
  }
};
const names={missing:'시험 수치 미확인',brand:'브랜드 공개 시험',label:'제품 표시',terms:'판매 조건',registry:'안전확인·제원',independent:'독립 비교시험'};
const text=x=>typeof x==='string'&&x.trim().length>0;
const url=x=>{try{const u=new URL(x);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&u.hostname.includes('.')}catch{return false}};
const pair=a=>Array.isArray(a)&&a.length===2&&a.every(text);
const valid=p=>!!p&&Object.hasOwn(guide,p.category)&&(!p.guide||Object.hasOwn(guide,p.guide))&&Object.hasOwn(names,p.type)&&[p.ig,p.title,p.id,p.brief,p.scope,p.lead,p.limits,p.focus].every(text)&&p.key===p.ig+':'+p.id&&p.picture!==undefined&&(!p.picture||[p.product,p.unit].every(text)&&url(p.binding))&&Array.isArray(p.sources)&&p.sources.length>0&&p.sources.every(x=>pair(x)&&url(x[1]))&&Array.isArray(p.stats)&&p.stats.length>0&&p.stats.every(pair)&&Date.parse(p.start)<=Date.parse(p.checked)&&Date.parse(p.checked)<Date.parse(p.end)&&(!p.listedEnd||Date.parse(p.listedEnd)>Date.parse(p.end));
const expiry=p=>Math.min(Date.parse(p.end),Date.parse(p.checked)+96*3600000);
const rowkey=(e,v)=>e.ig+':'+e.id+'/'+(v?.picture||'-');
function lookup(e,v,time){
 if(!e||e.manual||v?.ref||!Number.isFinite(time))return null;
 const k=rowkey(e,v);if(!Object.hasOwn(files,k))return null;
 const p=files[k];if(!valid(p)||p.ig!==e.ig||p.id!==e.id||p.title!==e.title||p.category!==e.category||p.start!==e.start||p.end!==e.end||(p.listedEnd||null)!==(e.listedEnd||null))return null;
 if(p.picture?(!v||p.picture!==v.picture||p.product!==v.name||p.unit!==v.size||p.binding!==v.productUrl):!!v)return null;
 return Date.parse(p.checked)<=time&&time<expiry(p)?p:null;
}
// The issuer, study and safety status must be individually reviewed. Only the named result may be highlighted.
function distinction(p,time){
 if(!valid(p)||!Number.isFinite(time)||time<Date.parse(p.checked)||time>=expiry(p)||p.type!=='independent'||p.review!=='cleared'||!p.picture)return null;
 const a=p.test;if(!a||a.label!=='상대적 우수'||![a.endpoint,a.comparator,a.method,a.issuer,a.sample,a.result,a.published,a.otherResults,a.model].every(text)||a.model!==p.product||a.size!==p.unit)return null;
 if(a.sameVersion!==true||a.independent!==true||a.allResultsChecked!==true||a.sharedProtocol!==true||a.materialLimit!==false||a.recallChecked!==true||a.safetyChecked!==true||a.secondaryPass!==true)return null;
 if(!url(a.fullReport)||!url(a.safetySource)||!p.sources.some(x=>x[1]===a.fullReport)||!p.sources.some(x=>x[1]===a.safetySource)||!p.stats.some(([metric,result])=>metric===a.endpoint&&result===a.result))return null;
 if(!['www.kca.go.kr','www.consumer.go.kr'].includes(new URL(a.fullReport).hostname)||!/^\d{4}-\d\d-\d\d$/.test(a.published)||!(Date.parse(a.published+'T00:00:00+09:00')<=Date.parse(p.checked)))return null;
 return a.endpoint+' · '+a.label;
}
const changes=(a,b)=>Object.values(files).some(p=>[Date.parse(p.checked),expiry(p)].some(t=>(a<t)!==(b<t)));
// Keyword matches only choose a reading guide. Never use these to inherit a result or identify an SKU.
const topics=[
 ['뷰티',/클렌저|폼클렌|클렌징/,'클렌저','자외선차단제와 클렌징 오일을 따로 측정한 제거율(%)과 세안 뒤 수분량, 자극도를 봐요.'],
 ['뷰티',/쿠션|파운데이션/,'베이스 메이크업','같은 색상·도포량에서 커버 유지율(%)과 묻어남을 봐요. 자외선 차단 등급으로 대신하지 않아요.'],
 ['뷰티',/선크림|선블록|자외선/,'자외선 차단제','SPF와 PA, 내수성은 각각 다른 지표예요. 바른 양과 시험 조건이 맞아야 해요.'],
 ['뷰티',/샴푸|트리트먼트|헤어|염색/,'모발 제품','세정 전후 피지량, 빗질에 드는 힘, 반복 세척 후 색 변화 등 해당 기능의 완제품 시험을 봐요.'],
 ['뷰티',/로션|크림|팩|에센스|앰플|볼륨샷/,'피부 관리','같은 시간의 피부 수분량·수분 손실량, 사용 전후와 대조군의 차이를 봐요. 원료의 시험 결과는 완제품 성능이 아니에요.'],
 ['리빙',/세제|세정제|탈취제|푸푸리/,'생활화학제품','신고·승인 대상과 사용 범위를 확인해요. 같은 사용량·오염·수온에서 세척력, 또는 같은 공간·시간에서 탈취율을 비교해요.'],
 ['리빙',/선반|거치대|건조대|행거|테이블|바스켓|정리함/,'수납·가구','설치 방식과 고정 위치가 같을 때의 허용 하중(kg), 처짐(mm), 반복 사용 후 흔들림을 봐요.'],
 ['리빙',/티슈|휴지/,'티슈','같은 매수·면적과 겹수에서 흡수량(g), 젖은 뒤 인장 강도와 먼지 발생량을 봐요.'],
 ['리빙',/핫팩|찜팩/,'온열용품','최고·평균 온도(℃), 기준 온도 유지 시간과 저온 화상 주의사항을 확인해요. 더 뜨겁다고 좋지는 않아요.'],
 ['리빙',/러그|패드|방수/,'생활 직물','세탁 전후 방수·흡수 성능, 치수 변화율(%)과 미끄러짐을 비교해요.'],
 ['식품',/마이키즈|요거트|주스|탄산수|음료|진저샷|생강차/,'식품·음료','맛별로 1팩과 100 mL당 열량·당류·단백질·나트륨을 나누고 알레르기 표시를 확인해요.'],
 ['식품',/감귤|고구마|애플망고|양배추|해산물|장어/,'신선식품','원산지와 수확·포장일, 가식부 순중량, 크기·등급·보관 온도를 확인해요. 한 상자 가격만으로 비교하지 않아요.'],
 ['식품',/올리브오일/,'식용유','등급·수확 시기·원산지와 산도·산패 지표, 차광 포장과 보관 조건을 확인해요.'],
 ['육아',/정리함|수납/,'어린이 수납용품','전도·뚜껑 끼임 위험과 장착 방식, 적재 하중 및 재질의 안전 기준을 확인해요.'],
 ['육아',/빕|방수패드/,'유아용 직물','사용 연령, 피부 접촉 재질과 안전기준을 확인하고 세탁 전후 흡수량·방수성·치수 변화를 봐요.'],
 ['육아',/치발기|인형|과일자르기|장난감/,'완구·입에 닿는 제품','대상 연령과 KC 모델, 작은 부품의 분리·파손과 재질별 유해물질 시험을 확인해요.'],
 ['육아',/킥보드|바이크|하이체어|기저귀 갈이대/,'어린이 이동기구·가구','사용 연령과 허용 하중, 전도·충격·잠금장치, 필요한 경우 제동거리와 해당 모델 리콜을 봐요.'],
 ['가전',/보조배터리/,'보조배터리','동일 전압·전류에서 실제 방전량(Wh), 표시 에너지 대비 비율(%), 충전 시간과 발열을 봐요.'],
 ['가전',/가습기/,'가습기','물통 크기(L)보다 같은 운전 모드의 시간당 가습량(mL/h)과 소음(dB), 물에 닿는 부품의 분리·세척 방법을 확인해요.'],
 ['가전',/드라이기/,'헤어드라이어','같은 거리에서의 바람 온도와 풍량, 같은 양의 머리카락을 말리는 데 걸린 시간과 소음을 확인해요.'],
 ['가전',/발열매트/,'온열매트','접촉면의 온도 편차와 과열 차단, 자동 종료 조건, 실제 사용 모드의 소비 전력량을 봐요.'],
 ['가전',/스마트태그/,'위치 확인 태그','자체 GPS인지 주변 기기 네트워크를 쓰는지, 지원하는 운영체제와 위치 갱신 조건을 먼저 확인해요.'],
 ['가전',/쿠커|냉장고|복합기/,'전기·전자제품','같은 모드에서 전력량(Wh), 온도 편차나 소음, 배터리 사용시간 등 용도에 맞는 항목과 모델별 안전 정보를 확인해요.'],
 ['건강',/유산균|비타민|철분|다이어트환|디톡스/,'식품 유형부터 확인','일반식품과 건강기능식품을 구분하고 신고된 기능, 1일 섭취량당 기능성분과 섭취 주의사항을 확인해요.'],
 ['건강',/EMS|압박스타킹/,'사용 목적과 기기 구분','의료기기 해당 여부와 허가된 사용 목적, 부위별 압력이나 출력 범위를 따로 봐요. 다른 옵션의 결과를 섞지 않아요.'],
 ['반려동물',/트릿|스낵|허파/,'반려동물 간식','동물 종류별 급여 용도, 원재료와 수분, 열량, 1일 급여량을 확인해요. 주식의 영양 기준으로 간식을 평가하지 않아요.'],
 ['반려동물',/유산균/,'반려동물 유산균','균주명과 유통기한까지 보장하는 1일 급여량당 생균수(CFU), 보관법, 해당 동물종의 연구 여부를 봐요.'],
 ['주방',/주전자|파티웍/,'조리 용기','식품 접촉 재질과 용출 시험, 바닥 변형·온도 분포, 손잡이 온도와 호환 열원을 확인해요.'],
 ['주방',/스파츌라|커트러리|주방가위/,'조리 도구','식품 접촉 부위와 재질, 날·이음부 내구성과 반복 세척 뒤 부식 또는 변형을 확인해요.'],
 ['여행·문화',/뮤지컬|콘서트|공연/,'공연권','같은 공연일·회차·좌석 등급에서 관람 시간과 관람 연령, 시야 제한·취소일별 수수료를 봐요.'],
 ['도서·교육',/사운드북|코딩S|소리펜/,'전자 교구','사용 연령·KC 등록 모델·교재 호환 여부와 같은 조건의 인식 오류율·사용시간을 봐요.'],
 ['기타',/스텝퍼|쉐이크 보드|러닝머신/,'운동기구','설계 하중과 연속 사용시간, 동일 하중의 소음과 반복 내구성을 구분해요.'],
 ['기타',/액자|만년달력/,'장식·문구','같은 규격과 재질에서 치수 오차, 표면 마모, 안전한 설치 조건과 교환 기준을 확인해요.']
];
function method(e,v,p){const category=Object.hasOwn(guide,e.category)?e.category:'기타';const name=v&&!v.ref?v.name:e.title;const a=topics.find(([k,re])=>re.test(name)&&(k===category||(['육아','도서·교육'].includes(category)&&['식품','가전','육아','도서·교육'].includes(k))||category==='건강'&&['기타','리빙'].includes(k)||category==='리빙'&&k==='기타'));const id=p?.guide||a?.[0]||category;return {id,title:a?.[2]||id,focus:p?.focus||a?.[3]||guide[id].compare,refs:guide[id].refs}}
const api={files,guide,refs,names,valid,lookup,method,distinction,expiry,changes};
if(typeof module==='object'&&module.exports)module.exports=api;else root.PRODUCT_METRICS=api;
})(globalThis);
