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
  return p.key===e.ig+':'+e.id&&p.title===e.title&&p.start===e.start&&p.end===e.end&&p.product===v.name&&p.unit===v.size?p:null;
 }
 function lookup(e,v,when){const p=identify(e,v);return p&&Date.parse(p.saleTime||p.start)<=when&&Date.parse(p.checked)<=when&&when<Date.parse(p.end)?p:null}
 function breakdown(p,i=0){const r=p?.lines[i];if(!r)return null;const [q,a,s,b,h]=r;const ref=pair(a,s,q,b,h,q);return {q,a,s,b,h,sum:a+s,unit:(a+s)/q,label:p.names?.[q]||q+'개',url:ref?p.perLink?.[q]||p.regular:'',ref}}
 return {catalog,pair,identify,lookup,breakdown};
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
    "notes": "공구는 1개부터 무료배송, 일반몰은 5만 원 이상 무료배송입니다. 제품 고시명·용량·전성분을 대조했습니다. 사진은 구성 예시입니다.",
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
    "checked": "2026-12-20T17:31:00+09:00",
    "proof": [
      "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261214/12_ECA09CED9288ECA095EBB3B4.jpg",
      "https://ecimg.cafe24img.com/pg2259b69542089094/haruni100/web/upload/NNEditor/20261012/copy-1791810413-haruni_detail_10.jpg"
    ]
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
    "notes": "50 mL 본품 1개 기준입니다. 공구는 5만 원, 일반몰은 4만 원 이상 무료배송입니다. 제품명·용량·고시 이미지를 대조했습니다.",
    "lines": [
      [
        1,
        34000,
        3000,
        42000,
        0
      ]
    ],
    "checked": "2026-12-20T17:30:00+09:00",
    "proof": [
      "https://ecimg.cafe24img.com/pg2490b05684235068/hailcomu/web/upload/NNEditor/20260507/9089ecff691a7cd241288d68e36cf9d9.jpg"
    ],
    "saleTime": "2026-12-17T10:00:00+09:00"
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
    "notes": "13 g 본품 1개 · 21호 또는 23호를 동일한 호수끼리 비교 기준입니다. 공구는 5만 원, 일반몰은 4만 원 이상 무료배송입니다. 제품명·용량·고시 이미지를 대조했습니다.",
    "lines": [
      [
        1,
        32000,
        3000,
        38000,
        2500
      ]
    ],
    "checked": "2026-12-20T17:30:00+09:00",
    "proof": [
      "https://ecimg.cafe24img.com/pg2490b05684235068/hailcomu/web/upload/NNEditor/20260320/115d2bbdf4a54c921c9af3a2fc07eb75.jpg"
    ],
    "saleTime": "2026-12-17T10:00:00+09:00"
  },
  "pic11": {
    "key": "hongmerry__:221572",
    "title": "케이스키니 바디앰플",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "product": "케이스키니 PCL 바디앰플",
    "unit": "50 mL",
    "source": "https://kskinny.co.kr/surl/P/19",
    "regular": "https://kskinny.co.kr/product/detail.html?product_no=24&cate_no=52&display_group=1",
    "retailer": "주식회사 케이스키니",
    "store": "케이스키니 공식몰",
    "notes": "공구·일반몰 모두 기본 배송비 무료. 제품명·용량·제조사·표시 성분을 대조했습니다. 2개는 공식몰 1+1 구성과 비교했습니다. 3개는 동일 구성 비교가를 확인하지 못했습니다.",
    "lines": [
      [
        1,
        89000,
        0,
        132000,
        0
      ],
      [
        2,
        170000,
        0,
        229000,
        0
      ],
      [
        3,
        249000,
        0
      ]
    ],
    "checked": "2026-12-20T17:31:00+09:00",
    "help": "https://kskinny.co.kr/board/faq/list2.html",
    "perLink": {
      "2": "https://kskinny.co.kr/product/detail.html?product_no=31&cate_no=52&display_group=1"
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
    "regular": "https://kskinny.co.kr/product/detail.html?product_no=26&cate_no=52&display_group=1",
    "retailer": "주식회사 케이스키니",
    "store": "케이스키니 공식몰",
    "notes": "공구·일반몰 모두 기본 배송비 무료. 제품명·용량·제조사·표시 성분을 대조했습니다. 일반몰 2개 묶음 가격이 단품 두 개 합계보다 높아 비교에서 제외했습니다.",
    "lines": [
      [
        1,
        69000,
        0,
        165000,
        0
      ],
      [
        2,
        119000,
        0
      ]
    ],
    "checked": "2026-12-20T17:31:00+09:00",
    "help": "https://kskinny.co.kr/board/faq/list2.html"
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
