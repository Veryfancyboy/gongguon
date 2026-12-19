// No JS evaluation: the shipped assignment and public page payload are JSON only.
export function parseMarketData(source) {
  const assignment = /^\s*window\.MARKET_DATA\s*=\s*/.exec(source);
  if (!assignment) throw new Error('Invalid market assignment');
  const json = source.slice(assignment[0].length).trim();
  const data = JSON.parse(json.endsWith(';') ? json.slice(0, -1) : json);
  if (!Array.isArray(data?.people) || !Array.isArray(data.excluded) ||
      !data.excluded.every(key => typeof key === 'string')) throw new Error('Invalid market data');
  return data;
}

export function extractNextData(html) {
  // Skip other scripts as a whole, including apparent tags in their string literals.
  const open = /<!--|<script\b([^>]{0,4096})>/gi;
  const close = /<\/script\s*>/gi;
  for (let match; (match = open.exec(html));) {
    if (match[0] === '<!--') {
      const end = html.indexOf('-->', open.lastIndex);
      if (end < 0) break;
      open.lastIndex = end + 3;
      continue;
    }
    close.lastIndex = open.lastIndex;
    const end = close.exec(html);
    if (!end) break;
    const attrs = new Map();
    const pairs = /\s+([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+))/g;
    for (const [, name, double, single, bare] of match[1].matchAll(pairs)) {
      attrs.set(name.toLowerCase(), double ?? single ?? bare);
    }
    if (attrs.get('id') === '__NEXT_DATA__' && !attrs.has('src') &&
        attrs.get('type')?.toLowerCase() === 'application/json') {
      return JSON.parse(html.slice(open.lastIndex, end.index));
    }
    open.lastIndex = close.lastIndex;
  }
  throw new Error('No public page JSON');
}

const DAY = 86400000;
const KST = 9 * 3600000;

// Reject calendar rollovers (e.g. Feb 30), 24:00 and invalid offsets. An ISO
// local wall time without an offset is interpreted in Korea, never system time.
function instant(text) {
  if (typeof text !== 'string') return NaN;
  const parts = /^(\d{4}-\d\d-\d\d)T([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d)(?:\.(\d{1,9}))?)?(Z|[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00))?$/.exec(text);
  if (!parts) return NaN;
  const [, date, h, m, s = '00', fraction = '', zone = '+09:00'] = parts;
  const day = Date.parse(date + 'T00:00:00Z');
  if (!Number.isFinite(day) || new Date(day).toISOString().slice(0,10) !== date) return NaN;
  return Date.parse(date + 'T' + h + ':' + m + ':' + s + '.' + (fraction + '000').slice(0,3) + zone);
}

function inKorea(ms) {
  return new Date(ms + KST).toISOString().replace(/(?:\.000)?Z$/, '+09:00');
}

function plain(text) {
  return text.normalize('NFKC')
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\uFE0E\uFE0F\u20E3\p{Cf}]/gu, '')
    .replace(/[\s\p{Cc}]+/gu, ' ').trim();
}

function key(title) {
  return plain(title).toLowerCase().replace(/[\s&,·/]+/gu, '');
}

// Reviewed source/display pairs where only removing decorations is insufficient.
// Never infer identity from an ID alone, a prefix, or a fuzzy substring match.
const editorial = new Map([
  ["꿀뚝뚝 고구마","고구마"],
  ["새콤달콤 제주노지감귤!","제주 노지감귤"],
  ["am압력솥","AM 압력솥"],
  ["알사탕뮤지컬","알사탕 뮤지컬"],
  ["울산맛집 등대갈비, LA갈비, 돼지갈비 9차","등대갈비·LA갈비·돼지갈비 9차"],
  ["무첨가 건강한 새우계란 볶음밥","새우계란 볶음밥"],
  ["동결건조 오리목뼈 허브홀릭","허브홀릭 동결건조 오리목뼈"],
  ["베베데코 올핏 쇼파커버","베베데코 올핏 소파커버"],
  ["뉴트리원 콜라겐 7차 (컬리케일 & 레몬즙)","뉴트리원 콜라겐·컬리케일·레몬즙 7차"],
  ["15차) 명정어가 반건조 생선","명정어가 반건조 생선 15차"],
  ["3차) 유기농 엑스트라버진 올리브유","유기농 엑스트라버진 올리브유 3차"],
  ["2차) 미틀리 비프칩/파오리버터","미틀리 비프칩/파오리버터 2차"],
  ["20차) 구워먹는 춘천닭갈비 ( 간장/매콤)","춘천닭갈비 20차"],
  ["1차) 무첨가 해물모둠( 무인산염)","해물모둠 1차"],
  ["54차) 명희홈쿡 떡갈비","명희홈쿡 떡갈비 54차"],
  ["3차) 무항생제 손질장어( 초벌/ 생)","손질장어 3차"],
  ["1차) 짤순이 플러스 (국내생산)","짤순이 플러스 1차"],
  ["11차) 난각 1번 자유방사 유정란","유정란 11차"],
  ["15차) 트루티 액상차","트루티 액상차 15차"],
  ["페루애플망고항공직송","페루 애플망고"],
  ["프로D 아기유산균(리뉴얼예정)","프로D 아기유산균"],
  ["살냄새 아기냄새 보로탈코 바디 크림","보로탈코 바디크림"],
  ["떡바떡,깨꿀가래떡,앙금떡,콩떡","떡바떡·깨꿀가래떡·앙금떡·콩떡"],
  ["떡바떡,깨꿀가래떡,앙금떡,콩떡","떡바떡·깨꿀가래떡·앙금떡·콩떡"],
  ["부라더 스케치 미싱 4차공구","부라더 스케치 미싱 4차"],
  ["캐논 4980 단독공구 추가수량!!","캐논 4980 추가 수량"],
  ["스티커소화기 4차 공구","스티커소화기 4차"],
  ["욕실 필수템 휴젠뜨 신상!","휴젠뜨"],
  ["가격인상전 마지막일정! 미세스롤 돌돌이","미세스롤 돌돌이"],
  ["베키고구마 시즌 마지막","베키 고구마"],
  ["항공운송 유기농 올리브오일 엘푸엘레 9차","엘푸엘레 유기농 올리브오일 9차"],
  ["드디어 돌아온 로얄 벌꿀 고구마 16차","로얄 벌꿀 고구마 16차"],
  ["완도 전복키트, 슈퍼 전복이 28차","완도 전복키트·슈퍼 전복이 28차"],
  ["가시제거 고등어&가자미밥상, 새우&가자미까스","고등어·가자미·새우·가자미까스"],
  ["트롤리와 모듈 시스템 수납장 공동구매","트롤리와 모듈 시스템 수납장"],
  ["교찢스 신상(한국사)","교찢스 한국사"],
  ["가성비 텀블러 새컬러","텀블러"],
  ["[나비타] 브루더,슐라이히 크리스마스 선물","나비타 브루더·슐라이히"],
  ["[두두스토리] 그림자극장 무빙","두두스토리 그림자극장 무빙"],
  ["[정기공구] 사육환경 난각1번 달걀","난각번호 1번 달걀"],
  ["[김엄마픽] 싱하 탄산수 & 차바 주스","싱하 탄산수·차바 주스"],
  ["[식비절약] 배달피자 대신 가성비 수제 피자","수제 피자"],
  ["[정기공구] 유일한 유기농 사료! 유기농달걀","유기농 달걀"],
  ["[김엄마픽] 믿고 먹을 수 있는 진미채","진미채"],
  ["[김엄마픽] 항공 2만원대 유기농올리브오일","유기농 올리브오일"],
  ["[정기공구] 사육환경 난각1번 무항생제 달걀","난각번호 1번 무항생제 달걀"],
  ["[김엄마픽] 프랑스 천일 토판염 게랑드소금","게랑드 소금"],
  ["[2차] 올스텐 빨래 건조대 2종","올스텐 빨래 건조대 2종 2차"],
  ["초신선 냉장 목초램","냉장 목초램"],
  ["무첨가 치킨너겟","치킨너겟"],
  ["심플리떡볶이 42차 공구","심플리떡볶이 42차"],
  ["GNE올리브오일 2027햇오일 공구","GNE 올리브오일 2027 햇오일"],
  ["비타바움 9차 공구","비타바움 9차"],
  ["메이드인랩 EPA100% 오메가3","메이드인랩 오메가3"],
  ["프로젝트21 동결건조 트릿 공구","프로젝트21 동결건조 트릿"],
  ["캣츠태그 묘래박스, 모래통 공구","캣츠태그 묘래박스·모래통"],
  ["데오큐브캣 휴지통 공구","데오큐브캣 휴지통"],
  ["내꼬냥 쌀포대 공구","내꼬냥 쌀포대"],
  ["초코펫하우스 논슬립 계단 공구","초코펫하우스 논슬립 계단"],
  ["[프리미엄 두피영양제] 판토모나 공구","판토모나"],
  ["[국민육아템]튤립사운드북 공구","튤립 사운드북"],
  ["[제왕절개 필수템] 힐텀 3차 공구","힐텀 3차"],
  ["2차 NEW 우리떠기","우리떠기 2차"],
  ["2차 벨르랑코 톤업 선크림&쿠션","벨르랑코 톤업 선크림·쿠션 2차"],
  ["미드센추리 모듈수납장 1단더블 신상","미드센추리 모듈수납장 1단 더블"],
  ["루미노바 물튐 방지 수전헤드 신규+기존","루미노바 수전헤드"],
  ["팝퓰러 1인 보드게임 공구","팝퓰러 1인 보드게임"],
  ["낫또 네임테이프 공구","낫또 네임테이프"],
  ["사파 복합기 공구","사파 복합기"],
  ["고녀석맛있겠다 시리즈 공구","고녀석맛있겠다 시리즈"],
  ["프라이밍 색연필 공구","프라이밍 색연필"],
  ["파스퇴르 우유 공구","파스퇴르 우유"],
  ["꾸미쌤 그리기 3차 공구","꾸미쌤 그리기 3차"],
  ["별똥별 부릉부릉 씽씽&뛰뛰빵빵 핸드북","별똥별 부릉부릉 씽씽·뛰뛰빵빵 핸드북"],
  ["가격인상전 마지막베스트 차일드 애플1,2","베스트 차일드 애플 1·2"],
  ["NEW 아기별 입체놀이 그림책","아기별 입체놀이 그림책"],
  ["미소다 실온 이유식.유아식 치트키","미소다 실온 이유식·유아식"],
  ["아담데코 셔닐 방수 리브러그 단모 거실 카페","아담데코 셔닐 방수 러그"],
  ["나와아기 자기주도 일회용 턱받이","나와아기 일회용 턱받이"],
  ["뽀로로/타요 배변팬티+순면팬티","뽀로로·타요 배변팬티 및 순면팬티"],
  ["늘안암미역국2차","늘안암미역국 2차"],
  ["닌자에어그릴7차","닌자 에어그릴 7차"],
  ["난각번호1번 유정란","난각번호 1번 유정란"],
  ["소세지1+1","소시지 1+1"],
  ["롤린더 만년달력(연말 선물 특집)","롤린더 만년달력"],
  ["New 신상국내생산 '접시팬 바첸' 5차","바첸 접시팬 5차"],
  ["첫런칭! 304 스텐 'am 미니스파츌라'","AM 스텐 미니 스파츌라"],
  ["첨가물 없는 순수한 백진미채","백진미채"],
  ["일본 대란 디저트 #동경 수제 초코파이","동경 수제 초코파이"],
  ["스탠딩 헤어드라이기 #제니퍼룸 pro x","제니퍼룸 PRO X 스탠딩 헤어드라이기"],
  ["다이어트 식단 #샐러드바이브","샐러드바이브"],
  ["디톡스 런드리 부스터(얼룩&냄새 제거)","디톡스 런드리 부스터"],
  ["근막뿌시기 너클랙스","너클랙스"],
  ["페블 캡슐 세제 11차_드엘전용","페블 캡슐 세제"],
  ["세라젬 신상 2종+비밀모델","세라젬 신제품 2종 외"],
  ["엔퍼센트 5초 세척 가습기 3차","엔퍼센트 5초 세척 가습기"],
  ["야식대첩 로스트치킨,감바스 알 아히요","야식대첩 로스트치킨·감바스"],
  ["호텔납품 전용 제품을 생산하는 호텔인홈 핫팩","호텔인홈 핫팩"],
  ["비타바움 연말 특가","비타바움"],
  ["썬크림 + 비비크림","선크림 + 비비크림"],
  ["[바디셀트] 퉁퉁 붓는 다리엔, 인생압스","바디셀트 압박스타킹"],
  ["[이고진] 신상과 입문자용 두가지","이고진 운동기구 2종"],
  ["디어랑쥬 딱딱치발기 2차","디어랑쥬 딱딱치발기"],
  ["리엔더 하이체어/기저귀갈이대(매티7종)","리엔더 하이체어·기저귀 갈이대"],
  ["에이비팜 더마 솔트 크림(매진템)","에이비팜 더마 솔트 크림"],
  ["피노 센서 휴지통(쿠팡 인기템)","피노 센서 휴지통"],
  ["마이아 마이쿠커(이유식부터 다양하게)","마이아 마이쿠커"],
  ["마더니아 제품 모음(임산부 가능)","마더니아 제품 모음"],
  ["파이토뉴트리언트 햄프씨드 오일(초초초왕특가)","파이토뉴트리언트 햄프씨드 오일"],
  ["오은영쌤 추천! 똑똑성교육 동화","똑똑성교육 동화"],
  ["시크릿! 커트러리 최초","시크릿 커트러리"],
  ["따숨 힛텍 7,900원","따숨 힛텍"],
  ["바이어트 20차 [다이어터,유지어터 진리템]","바이어트 20차"],
  ["먹는 샤넬주사 오리진아미네이드 8차","오리진아미네이드 8차"],
  ["노워터 콜라겐팩 10차!! 오랜만","노워터 콜라겐팩 10차"],
  ["붙이면 끝, 샵 다녀온 손톱처럼 네일패치","네일패치"],
  ["이부진,제니 쑥찜팩","쑥찜팩"],
  ["안구건조 탈출! 리드블레프","리드블레프"],
  ["1등급 목초원유 바스크 치즈케이크","목초원유 바스크 치즈케이크"],
].map(([raw, display]) => [key(raw), key(display)]));

const productTypes = [
  ['반려동물', /반려견|반려묘|반려동물|동결건조트릿|캣그라스|강아지|고양이|덴탈껌|펫스낵|펫매트|펫하우스|캣타워|사료/],
  ['여행·문화', /리조트|숙박|풀빌라|호텔숙박|뮤지컬|워터파크|입장권|투어패키지|테르메덴/],
  ['도서·교육', /그림책|도서|전집|동화|사운드북|그림사전|워크북|팝업북|교재|한자|과학실험|파닉스|영어책|문해력|학습지|보드북|실험책|소설|세이펜|몬테소리|코딩교육/],
  ['주방', /주방가위|집게|냄비|웍세트|파티웍|프라이팬|후라이팬|코팅팬|커트러리|유리용기|도마|수저|주전자|스텐밧드|식기세트|그릇|한식기|텀블러|스파츌라/],
  ['육아', /유아|아기|아동|육아|키즈|베이비|어린이|베베|기저귀|유모차|분유|이유식|젖병|치발기|임산부|수유|카시트|하이체어|턱받이|놀이|장난감|교구|동화|그림책|초등|문해력|영어책|아기띠|수면조끼|유치원|아이방|차량가리개|아기내복|슈크림내복|떡뻥|떡벙|고전소설|학습지/],
  ['가전', /가전|청소기|공기청정|가습기|제습기|건조기|세탁기|냉장고|정수기|히터|선풍기|서큘레이터|온풍기|드라이기|드라이어|고데기|보조배터리|충전기|안마기|마사지기|전기장판|온수매트|전자레인지|오븐|밥솥|압력솥|스마트워치|전기포트|전동칫솔살균기|쿠커|믹서기|블렌더|커피머신|에어프라이|식기세척|인덕션|처리기|헤드폰|이어폰|카메라|스피커/],
  ['건강', /건강|영양제|유산균|프로바이오|비타민|오메가|루테인|마그네슘|철분|아연|칼슘|밀크씨슬|홍삼|효소|다이어트|콜라겐스틱|압박스타킹|운동기구|보호대|찜팩|붓기차|쉐이크보드|디톡스환|햄프씨드|근막|운동밴드|체중계|스트레칭|요가|omega|vitamin|\bdha\b/i],
  ['식품', /아이스크림|생크림|크림치즈|크림빵|크림파스타|크림스프|크림수프/],
  ['뷰티', /뷰티|화장품|선크림|썬크림|선스틱|세럼|에센스|토너|앰플|마스크팩|패드|크림|로션|쿠션|메이크업|립스틱|립밤|틴트|파운데이션|아이섀도|아이라이너|향수|네일|스킨|미스트|클렌징|샴푸|린스|트리트먼트|헤어|바디워시|염색약|데오드란트|피부|두피|화장솜|글로우팩|콜라겐팩|중안부|기초세트|투명팩|모델링팩|화장퍼프|립글로스|바디미스트/],
  ['패션', /패션|의류|티셔츠|블라우스|원피스|바지|데님|청바지|코트|자켓|재킷|패딩|니트|가디건|맨투맨|후드티|점퍼|치마|스커트|잠옷|속옷|언더웨어|노브라|히트텍|힛텍|브라탑|팬티|양말|장갑|모자|머플러|스카프|가방|백팩|지갑|귀걸이|목걸이|반지|팔찌|주얼리|신발|운동화|부츠|슬리퍼|샌들|레깅스|선글라스/],
  ['리빙', /리빙|주방|욕실|침구|이불|베개|베딩|러그|담요|블랭킷|매트|수건|타월|휴지|세제|세정제|탈취|방향제|런드리|런더리|섬유유연제|스텐밧드|쟁반|청소|정리|수납|행거|바스켓|건조대|물티슈|티슈|핫팩|용기|냄비|프라이팬|후라이팬|그릇|접시|식기|텀블러|도마|칼세트|가위|수저|커트러리|머그|유리컵|가구|소파|테이블|의자|침대|책상|칫솔|치약|거치대|수세미|밀폐|커튼|디퓨저/],
  ['식품', /식품|식단|간식|밀키트|김치|한우|소고기|돼지|삼겹|닭|갈비|고기|치킨|돈까스|곰탕|국밥|만두|쭈꾸미|새우|생선|명란|참치|수산|해산|라면|파스타|피자|소스|참기름|올리브유|올리브오일|스테이크|감바스|순환차|진저샷|된장|고추장|샐러드|두부|치즈|우유|요거트|버터|달걀|계란|구운란|과일|사과|딸기|귤|망고|포도|고구마|감자|견과|초코|쿠키|과자|베이커리|케이크|케익|디저트|떡|빵|꿀|커피|원두|주스|쥬스|음료|카페라떼|녹차|홍차|보리차|단백질|쉐이크|셰이크|그래놀라/]
];

export function classify(title) {
  const compact = title.replace(/\s+/g, '');
  return productTypes.find(([, re]) => re.test(compact))?.[0] ?? '기타';
}

function cleanTitle(raw) {
  return raw.replace(/^\s*(?:\[(?:공구|공동구매|오픈|open)\]|(?:공구|공동구매|오픈|open)\s+)+/i, '')
    .replace(/(?:\s+|\[)(?:공구|공동구매|오픈|open)(?:\s*오픈)?\]?[!~.]*$/i, '')
    .replace(/#/g, '').replace(/^[!~:|\s-]+|[!~:|\s-]+$/g, '').trim();
}

const unavailable = /품절|매진(?!템)|취소|판매중[지단]|(?:판매|공구|주문|접수)(?:종료|마감)|마감완료|완판|sold[-_]?out|cancel(?:led|ed)?/i;
const promotion = /미정|골라담기|모음전|특별전|패밀리위크|familyweek|기획전|판매전|특가전|브랜드데이|패밀리세일|세일|할인전|할인행사|정기할인|할인이벤트|전제품할인|%할인|전품목|전상품|균일가|블랙프라이데이|블프|연말특가|새해특가|시즌오프|blackfriday|sale/i;
const generic = /^(?:공구|공동구매|오픈|예정|마감|종료|세일|할인|이벤트|특가|공지|일정|미정|준비중|커밍순|comingsoon|open|d\d+|\d+%?할인)+$/i;

function visible(item, text) {
  return item.is_open !== false && item.is_public !== false && item.is_private !== true &&
    !item.is_hidden && !item.is_sold_out && !item.is_soldout && !item.sold_out &&
    !item.is_canceled && !item.is_cancelled && !item.canceled && !item.cancelled &&
    !/^(?:sold[_ -]?out|cancelled|canceled|private|hidden|unavailable)$/i.test(item.status ?? '') &&
    !unavailable.test(key(text)) && !/[<>]|(?:https?:|www\.)/i.test(text);
}

function eventId(id) {
  if (Number.isSafeInteger(id) && id > 0) return String(id);
  if (typeof id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(id)) return id;
  return null;
}

// A failure throws, *not* an empty replacement for the seller's last good list.
export function parseEvents(payload, person, excluded = [], now = Date.now()) {
  const blocks = payload?.props?.pageProps?.blocks;
  if (!Array.isArray(blocks)) throw new Error('Unknown page format');
  const today = Math.floor((new Date(now).getTime() + KST) / DAY) * DAY - KST;
  if (!Number.isFinite(today)) throw new Error('Invalid reference time');
  const omitted = new Set(excluded);
  const catalog = new Map(person.events.map(e => [String(e.id), e]));
  const ids = new Set(), products = new Set(), events = [];
  let total = 0, valid = 0;
  for (const block of blocks) {
    if (block?.block_type !== 'calendar' || block.is_open !== true ||
        block.is_private === true || block.is_public === false) continue;
    if (!Array.isArray(block.schedule_list)) throw new Error('Unknown schedule format');
    total += block.schedule_list.length;
    if (total > 10000) throw new Error('Schedule too large');
    for (const item of block.schedule_list) {
      const id = eventId(item?.id);
      if (!id || typeof item.title !== 'string' || item.title.length > 512) continue;
      const start = instant(item.start_at), end = instant(item.end_at);
      if (!(start < end)) continue;
      valid++;
      // Include ongoing events overlapping the inclusive KST calendar-day window.
      if (end < today - 30 * DAY || start >= today + 91 * DAY ||
          omitted.has(person.ig + ':' + id) || ids.has(id)) continue;
      const raw = plain(item.title);
      if (!visible(item, raw)) continue;
      const old = catalog.get(id), source = key(raw);
      const same = old && (source === key(old.title) || editorial.get(source) === key(old.title));
      if (!same && promotion.test(source)) continue;
      const title = same ? old.title : cleanTitle(raw);
      if (!/\p{L}/u.test(title) || generic.test(key(title)) || title.length > 120) continue;
      const signature = JSON.stringify([key(title), start, end]);
      if (products.has(signature)) continue;
      ids.add(id);
      products.add(signature);
      events.push({ id, title, start: inKorea(start), end: inKorea(end),
        category: same ? old.category : classify(title), photo: same ? old.photo : '' });
    }
  }
  if (total && !valid) throw new Error('No readable schedule entries');
  return events;
}
