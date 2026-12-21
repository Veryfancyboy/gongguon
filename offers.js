/* Public, time-bound offer observations. [count, bundle, shipping, regular bundle?, regular shipping?] */
(function(root){
const make=function(catalog){
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const nat=(n,zero=false,max=999999999)=>Number.isSafeInteger(n)&&n>=(zero?0:1)&&n<=max;
 function pair(a,shipA,qtyA,b,shipB,qtyB){
  if(![a,b].every(n=>nat(n))||![shipA,shipB].every(n=>nat(n,true))||![qtyA,qtyB].every(n=>nat(n,false,9999)))return null;
  const deal=a+shipA,regular=b+shipB,one=deal/qtyA,other=regular/qtyB;
  const same=qtyA===qtyB,delta=same?regular-deal:other-one;
  return {deal,regular,one,other,same,delta,rate:(regular*qtyA-deal*qtyB)/(regular*qtyA)*100};
 }
 function identify(e,v){
  if(!e||!v||e.manual||v.ref||!own(catalog,v.picture))return null;
  const p=catalog[v.picture];
  return p.key===e.ig+':'+e.id&&p.title===e.title&&p.start===e.start&&(p.end===e.end||(p.saleEnd&&e.listedEnd===p.end&&e.end===p.saleEnd))&&p.product===v.name&&p.unit===v.size?p:null;
 }
 // A seller's shorter window is applied only to the exact scheduled event, never to a re-run.
 const closing=p=>p.saleEnd||p.end;
 function calendarEvent(e){
  if(e.manual)return e;
  const p=Object.values(catalog).find(p=>p.saleEnd&&p.key===e.ig+':'+e.id&&p.title===e.title&&p.start===e.start&&p.end===e.end&&Date.parse(p.saleEnd)<Date.parse(e.end)&&Date.parse(p.saleEnd)>Date.parse(p.start));
  return p?{...e,listedEnd:e.end,end:closing(p)}:e;
 }
 function lookup(e,v,when){const p=identify(e,v);return p&&Date.parse(p.saleTime||p.start)<=when&&Date.parse(p.checked)<=when&&when<Date.parse(closing(p))?p:null}
 const expiry=p=>Math.min(Date.parse(closing(p)),Date.parse(p.checked)+96*3600000);
 function recommend(e,v,when){
  const p=lookup(e,v,when),a=p?.pick;
  if(!a||a.inStock!==true||a.matched!==true||p.unconfirmed||a.checked!==p.checked||when>=expiry(p)||!a.detail||!p.store||!p.source?.startsWith('https://')||!p.regular?.startsWith('https://'))return null;
  const r=breakdown(p);if(!r||r.q!==1||!r.ref?.same||r.ref.delta<5000||r.ref.rate<10||!Array.isArray(a.one)||a.one.length!==5||a.one.some((x,i)=>x!==p.lines[0][i]))return null;
  return {p,r,delta:r.ref.delta,rate:r.ref.rate,end:Date.parse(closing(p))};
 }
 const compare=(a,b)=>!a||!b?Number(!!b)-Number(!!a):b.delta-a.delta||b.rate-a.rate||a.end-b.end;
 function breakdown(p,i=0){const r=p?.lines[i];if(!r)return null;const [q,a,s,b,h]=r;const ref=pair(a,s,q,b,h,q);return {q,a,s,b,h,sum:a+s,unit:(a+s)/q,label:p.names?.[q]||q+'개',url:ref?p.perLink?.[q]||p.regular:'',ref}}
 return {catalog,pair,identify,lookup,breakdown,closing,calendarEvent,expiry,recommend,compare};
};
const rc=make({
  "picharuni": {
    "key": "som.u.i:290004",
    "title": "하루니 듀얼 포밍 캡슐 클렌저",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-24T23:59:00+09:00",
    "product": "하루니 듀얼 폼 캡슐 클렌저",
    "unit": "150 mL",
    "source": "https://haruni.kr/product/detail.html?product_no=45",
    "regular": "https://haruni.kr/product/듀얼-포밍-캡슐-클렌저/30",
    "retailer": "달전 · 하루니",
    "store": "하루니 공식몰",
    "notes": "공구 전용 안내 기준으로 1개부터 무료배송입니다. 공식몰은 5만 원부터 무료배송입니다. 제품명·용량·제조사·전성분을 대조했습니다. 사진은 구성 예시입니다.",
    "lines": [
      [
        1,
        19900,
        0,
        28900,
        3000
      ],
      [
        2,
        34900,
        0,
        53900,
        0
      ],
      [
        4,
        64900,
        0,
        98900,
        0
      ]
    ],
    "checked": "2026-12-21T10:21:44+09:00",
    "proof": [
      "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261214/12_ECA09CED9288ECA095EBB3B4.jpg",
      "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261012/copy-1791810413-haruni_detail_10.jpg"
    ],
    "saleEnd": "2026-12-24T21:00:00+09:00",
    "pick": {
      "checked": "2026-12-21T10:21:44+09:00",
      "one": [
        1,
        19900,
        0,
        28900,
        3000
      ],
      "inStock": true,
      "matched": true,
      "detail": "한 개만 사도 무료배송이에요. 묶음 구매 없이 클렌저 한 통만 써 보고 싶은 분께 유리해요."
    },
    "announcement": "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261216/EAB3B5EAB5AC_01_EAB3B5EAB5ACEC9588EB82B42028129.jpg"
  },
  "prod291115": {
    "key": "som.u.i:291115",
    "title": "벨르랑코 톤업 선크림·쿠션 2차",
    "start": "2026-12-17T09:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "product": "벨르랑코 워터글로우 디펜스 톤업 선크림",
    "unit": "50 mL",
    "source": "https://hailcomu.cafe24.com/product/소영x-벨르랑코-톤업-선크림/92/category/55/display/1/",
    "regular": "https://bellelanco.com/product/detail.html?product_no=45&cate_no=1&display_group=6",
    "retailer": "하일커뮤니케이션",
    "store": "벨르랑코 공식몰",
    "notes": "50 mL 본품 1개 기준입니다. 공구는 5만 원, 공식몰은 4만 원부터 무료배송입니다. 양쪽 제품 고시의 이름·용량·전성분을 대조했습니다.",
    "lines": [
      [
        1,
        34000,
        3000,
        42000,
        0
      ]
    ],
    "checked": "2026-12-21T10:22:13+09:00",
    "proof": [
      "https://ecimg.cafe24img.com/pg2490b05684235068/hailcomu/web/upload/NNEditor/20260507/9089ecff691a7cd241288d68e36cf9d9.jpg",
      "https://bellelanco.com/web/upload/NNEditor/20250317/b05eeadd97f2b7ec1214c41e80fd66cd.jpg"
    ],
    "saleTime": "2026-12-17T10:00:00+09:00",
    "pick": {
      "checked": "2026-12-21T10:22:13+09:00",
      "one": [
        1,
        34000,
        3000,
        42000,
        0
      ],
      "inStock": true,
      "matched": true,
      "detail": "한 개만 주문해도 배송비를 포함한 총액이 공식몰보다 낮아요. 두 개부터는 공구 배송비가 없어요."
    },
    "announcement": "https://ecimg.cafe24img.com/pg2490b05684235068/hailcomu/web/upload/NNEditor/20261215/78f7bfe2159a5529cb561368375a5123.jpg"
  },
  "prod291115c": {
    "key": "som.u.i:291115",
    "title": "벨르랑코 톤업 선크림·쿠션 2차",
    "start": "2026-12-17T09:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "product": "벨르랑코 하이 커버 퓨어 쿠션",
    "unit": "13 g",
    "source": "https://hailcomu.cafe24.com/product/소영-x-벨르랑코-하이커버-퓨어-쿠션/107/category/55/display/1/",
    "regular": "https://bellelanco.com/product/detail.html?product_no=11&cate_no=1&display_group=6",
    "retailer": "하일커뮤니케이션",
    "store": "벨르랑코 공식몰",
    "notes": "13 g 본품 1개를 동일한 호수끼리 비교했습니다. 공구는 5만 원, 공식몰은 4만 원부터 무료배송입니다. 양쪽 제품 고시의 이름·용량·전성분을 대조했습니다.",
    "lines": [
      [
        1,
        32000,
        3000,
        38000,
        2500
      ]
    ],
    "checked": "2026-12-21T10:22:13+09:00",
    "proof": [
      "https://ecimg.cafe24img.com/pg2490b05684235068/hailcomu/web/upload/NNEditor/20260320/115d2bbdf4a54c921c9af3a2fc07eb75.jpg",
      "https://bellelanco.com/web/upload/NNEditor/20250502/7f92ecc2c1233b23aa8adda6dc8a18e8.jpg"
    ],
    "saleTime": "2026-12-17T10:00:00+09:00",
    "pick": {
      "checked": "2026-12-21T10:22:13+09:00",
      "one": [
        1,
        32000,
        3000,
        38000,
        2500
      ],
      "inStock": true,
      "matched": true,
      "detail": "리필 없이 본품만 필요할 때 유리해요. 21호와 23호 모두 같은 가격이에요."
    },
    "announcement": "https://ecimg.cafe24img.com/pg2490b05684235068/hailcomu/web/upload/NNEditor/20261215/feec9d01d905143a312b5e7f8a8c01ec.jpg"
  },
  "pic11": {
    "key": "hongmerry__:221572",
    "title": "케이스키니 바디앰플",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "product": "케이스키니 PCL 바디앰플",
    "unit": "50 mL",
    "source": "https://kskinny.co.kr/surl/P/19",
    "regular": "https://kskinny.co.kr/product/detail.html?product_no=13",
    "retailer": "주식회사 케이스키니",
    "store": "케이스키니 공식 특가",
    "notes": "양쪽 모두 기본 배송비가 무료입니다. 제품명·용량·제조사·전성분을 대조한 공식몰 특가로 비교했습니다. 3병은 같은 구성의 비교가를 확인하지 못했습니다.",
    "lines": [
      [
        1,
        89000,
        0,
        99000,
        0
      ],
      [
        2,
        170000,
        0,
        179000,
        0
      ],
      [
        3,
        249000,
        0
      ]
    ],
    "checked": "2026-12-21T10:22:00+09:00",
    "help": "https://kskinny.co.kr/board/faq/list2.html",
    "pick": {
      "checked": "2026-12-21T10:22:00+09:00",
      "one": [
        1,
        89000,
        0,
        99000,
        0
      ],
      "inStock": true,
      "matched": true,
      "detail": "처음 써 본다면 1병부터 살 만해요. 2병 묶음은 병당 가격이 낮지만, 공식몰 특가와의 총액 차이는 1병 쪽이 더 커요."
    }
  },
  "piclotion": {
    "key": "hongmerry__:221572",
    "title": "케이스키니 바디앰플",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "product": "케이스키니 바디로션",
    "unit": "450 mL",
    "source": "https://kskinny.co.kr/surl/P/19",
    "regular": "",
    "retailer": "주식회사 케이스키니",
    "store": "",
    "notes": "공구 안내의 기준가와 할인율이 서로 맞지 않아 비교가와 절약액은 표시하지 않습니다. 로션만 선택해도 기본 배송비는 무료입니다.",
    "lines": [
      [
        1,
        69000,
        0
      ],
      [
        2,
        119000,
        0
      ]
    ],
    "checked": "2026-12-21T10:22:00+09:00",
    "help": "https://kskinny.co.kr/board/faq/list2.html",
    "announcement": "https://ecimg.cafe24img.com/pg376b23476244059/kskinny/web/upload/NNEditor/20261211/KakaoTalk_20261211_125947455_01.png"
  },
  "p3_1": {
    "key": "hongmerry__:247321",
    "title": "라파 미네랄 샴푸 & 바디워시",
    "start": "2026-12-16T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "product": "라파 바이 혜경 미네랄 샴푸",
    "unit": "300 mL",
    "source": "https://theroutineclub.kr/product/detail.html?product_no=23",
    "regular": "",
    "retailer": "(주)드멜 · 더루틴클럽",
    "store": "",
    "notes": "샴푸만 해당합니다. 10만 원 이상 무료배송. 외부몰의 동명 샴푸는 품절이거나 동일한 처방인지 확인되지 않아 비교가에 넣지 않았습니다.",
    "lines": [
      [
        1,
        58000,
        3000
      ],
      [
        2,
        112000,
        0
      ],
      [
        6,
        290000,
        0
      ]
    ],
    "checked": "2026-12-20T17:31:00+09:00",
    "names": {
      "6": "5+1개"
    },
    "proof": [
      "https://ecimg.cafe24img.com/pg2556b57621548056/theroutineclub/web/upload/NNEditor/20260416/KakaoTalk_20240820_201901504_01.png"
    ]
  },
  "p20_0": {
    "key": "double_joo:298238",
    "title": "바이더닥터 볼륨샷",
    "start": "2026-12-17T00:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "product": "바이더닥터 볼륨 샷 리프팅 에센스",
    "unit": "45 mL",
    "source": "https://doublejoo.shop.blogpay.co.kr/good/product_view?goodNum=205790414",
    "regular": "",
    "retailer": "주식회사 더블쥬",
    "store": "",
    "notes": "공구는 5만 원 이상 무료배송입니다. 45 mL 본품과 일반몰의 처방 일치가 확인되지 않아 가격 차이를 계산하지 않았습니다. 성분과 후기는 공식몰 기준입니다.",
    "lines": [
      [
        1,
        28600,
        3500
      ],
      [
        2,
        55800,
        0
      ],
      [
        5,
        105000,
        0
      ],
      [
        8,
        162000,
        0
      ]
    ],
    "checked": "2026-12-20T17:31:00+09:00",
    "help": "https://blog.naver.com/luvu0735/222557501593",
    "saleTime": "2026-12-17T11:00:00+09:00",
    "names": {
      "5": "4+1개",
      "8": "6+2개"
    },
    "proof": [
      "https://doublejoo.shop.blogpay.co.kr/img/editor/doublejoo/0470178001797297288.jpg"
    ],
    "unconfirmed": true
  }
});
if(typeof module==="object" && module.exports)module.exports=rc;else root.COST_BOOK=rc;
})(globalThis);
