'use strict';
(() => {
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {followers,rankPeople,cats,stamp,day,at,move,fmt,full,dow,key,status,official,validIg,urlChecked,validTime,validEvent,validManual,filterRows,mergeRows:rawRows}=window.CG;
const mergeRows=(...args)=>rawRows(...args).map(window.COST_BOOK.calendarEvent);
const db=window.MARKET_DATA,pics={...window.THUMBS,...window.ON_EDITORIAL?.photos};const photo=id=>id&&Object.hasOwn(pics,id)&&/^data:image\/(?:webp|jpeg|png);base64,/.test(pics[id])?pics[id]:'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const external=(url,text,cls='',label='')=>`<a href="${esc(url)}" rel="noopener noreferrer" target="_blank" class="${cls}" ${label?'aria-label="'+esc(label)+'"':''}>${text}</a>`;
const btn=(action,html,cls='',extra='')=>`<button data-do="${action}" class="${cls}" ${extra}>${html}</button>`;
const k='gongguon.pwa.personal.v1',cache='gongguon.pwa.public.v3';const connected=['http:','https:'].includes(location.protocol);
const readStorage=(name,fallback)=>{try{return JSON.parse(localStorage.getItem(name))||fallback}catch{return fallback}};
const stored=readStorage(k,{});let oldCache=readStorage(cache,{});if(!oldCache.checkedAt||Date.parse(oldCache.checkedAt)<Date.parse(db.asOf)||!db.people.every(p=>Array.isArray(oldCache.remote?.[p.ig]?.events)&&oldCache.remote[p.ig].events.every(validEvent)))oldCache={};
let saved=new Set(Array.isArray(stored.saved)?stored.saved.filter(validIg):[]),local=Array.isArray(stored.local)?stored.local.filter(validManual):[];
let remote=connected&&oldCache?.remote&&typeof oldCache.remote==='object'?oldCache.remote:{};
let lastTry=0;let syncDate=connected?oldCache.checkedAt||'':'',failed=connected?oldCache.failed||0:0,busy=false,syncProblem='',now=Date.now();
let rows=mergeRows(db.people,local,remote), view='browse',mode='live',category='',search='',minFollowers=0,sort='audience',selected=day(now),defaultToday=true;
let msgTimer, settingsOpen=false, activePerson='', activeEdit='';
const today=()=>day(now);
const current=(e)=>status(e,now);
const groups=(m=mode,all=false)=>filterRows(rows,{mode:m,category:all?'':category,search:all?'':search,on:selected,now,saved:[...saved],sort,minFollowers:all?0:minFollowers});
function say(s){const toast=document.getElementById('toast');if(sheet.open)sheet.append(toast);else document.body.append(toast);toast.textContent=s;$('#toast').classList.add('shown');clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('#toast').classList.remove('shown'),2600)}
function saveLocal(){try{localStorage.setItem(k,JSON.stringify({local,saved:[...saved],products:[...productPins],choices:[...savedChoices]}));return true}catch{say('저장소 접근이 제한되어 이 창에서만 유지돼요.');return false}}
function mark(ig,name){return btn('mark',icon('bookmark',23,saved.has(ig)),'mark iconbtn'+(saved.has(ig)?' marked':''),`data-ig="${ig}" aria-pressed="${saved.has(ig)}" aria-label="${esc(name)} ${saved.has(ig)?'저장 해제':'저장'}"`)}
const photoFiles=window.PHOTO_SET||{};
function photoAttrs(id,large=false){const names=Object.hasOwn(photoFiles,id)?photoFiles[id]:null;const detail=large||(matchMedia('(min-width: 736px) and (min-resolution: 1.5dppx)').matches&&/^p/.test(id));const file=names?.[detail?names.length-1:0];return connected&&/^photo-[a-f0-9]{20}\.webp$/.test(file||'')?' data-photo="'+esc(id)+'" srcset="'+file+' 1x"':''}
// Do not let an unavailable high-resolution file turn a cached listing into a broken image.
document.addEventListener('error',e=>{const n=e.target;if(n instanceof HTMLImageElement&&n.dataset.photo&&n.hasAttribute('srcset')){const basic=photo(n.dataset.photo);n.removeAttribute('srcset');if(basic)n.src=basic}},true);
function avatar(p,large=false){const a=photo(p.pic);return `<img class="avatar${large&&a&&!photoFiles[p.pic]?' smallSource':''}" alt="" width="126" height="126" decoding="async" loading="${large?'eager':'lazy'}" src="${esc(a||sticker(p))}"${large&&a?photoAttrs(p.pic):''}>`}
function thumb(e){const a=actualPhoto(e);return a?`<img class="thumb" alt="" loading="lazy" decoding="async" src="${a}"${photoAttrs(imageKey(e))}>`:`<span class="thumb tile t${cats.indexOf(e.category)}">${icon(e.category,32)}</span>`}
function deadline(e){const state=current(e),d=state==='next'?e.start.slice(0,10):e.end.slice(0,10),n=Math.round((at(d)-at(today()))/86400000);
 if(state==='past')return '<span class="badge ended">마감</span>';
 if(state==='next')return `<span class="badge upcoming">${n===0?'오늘':n===1?'내일':fmt(d)} 오픈</span>`;
 return n===0?`<span class="badge hot">${icon('clock',14)} 오늘 마감</span>`:n===1?'<span class="badge tomorrow">내일 마감</span>':`<span class="badge running">D-${n}</span>`;
}
function when(e,detail=false){const priceInfo=typeof cost==='object'&&variants(e).map(v=>cost.identify(e,v)).find(p=>p?.saleTime);const a=priceInfo?.saleTime||e.start,b=e.end;const pack=v=>`${detail?v.slice(2,4)+'.':''}${fmt(v)}${detail?' '+v.slice(11,16):''}`;return `${pack(a)} <span class="tilde">~</span> ${pack(b)}${!detail?' '+b.slice(11,16):''}`}
function nav(){ $('#nav').innerHTML=[['browse','home','둘러보기'],['cal','calendar','공구 캘린더'],['saved','bookmark','저장함']].map(([id,g,t])=>btn('nav',icon(g,21)+`<span>${t}${id==='saved'&&(saved.size+productPins.size)?`<b>${saved.size+productPins.size}</b>`:''}</span>`,'navitem'+(view===id?' on':''),`data-view="${id}" ${view===id?'aria-current="page"':''}`)).join('') }
const additions=db.people,notices=db.notices||[],allNew=[...additions,...notices];

 function ftext(p){return !followers(p)?'':p.f.includes('만')||p.f.includes('천')||p.f.includes('억')?p.f:followers(p).toLocaleString('ko')}
 function followTag(p,tiny=false){const n=followers(p);if(!n)return '';const big=n>=300000;return `<span class="audience${big?' popular':''}${tiny?' compact':''}" title="인스타그램 팔로워 · ${esc(db.followersAsOf.slice(0,10))} 표시값" aria-label="팔로워 ${esc(ftext(p))}명">${icon(big?'crown':'group',tiny?14:16,big)}<span>${tiny?'':'팔로워 '}</span><b>${esc(ftext(p))}</b></span>`}
 function featurePerson(g,i){const e=g[0],ig=e.ig;return btn('detail',`<span class="paperFlag">${followTag(e,true)}<i>${String(i+1).padStart(2,'0')}</i></span><span class="cutout">${avatar(e,true)}</span><span class="whoLine"><b>${esc(e.name)}</b>${icon('slant',16)}</span>`,`talent talent${i}`,`data-ig="${ig}" data-id="${e.id}" aria-label="팔로워 순위 ${i+1}위 ${esc(e.name)} ${esc(ftext(e))}명 상세 보기"`)}
 function hero(){const host=$('#hero');$('#main').dataset.look=isGoods()?'goods':'people';$('#main').dataset.view=view;$('#main').dataset.mode=mode;productLenses();
 if(view==='cal'){host.innerHTML='';return}if(isGoods()){goodsHero(host);return}
 if(view==='saved'){host.innerHTML=`<div class="savedTitle"><h1>저장한 진행자 <em>${saved.size}</em></h1><p>관심 있는 사람의 진행 공구와 다음 일정을 모아봤어요.</p></div>`;return}
 const eligible=groups(), pick=rankPeople(eligible).slice(0,3),n=eligible.length,total=eligible.flat().length;
 const caption={live:'지금 공구 중인',next:'공구를 앞둔',closing:'오늘 마감하는',past:'판매를 마친'}[mode];
 const label=[category,minFollowers?minFollowers/10000+'만 이상':''].filter(Boolean).map(t=>t+' · ').join('');
 const summary=(mode==='live'&&n&&groups('closing').length)?btn('closing',`오늘 마감 ${groups('closing').flat().length}건 `+icon('right',14),'todayQuick'):'';
 host.innerHTML=`<div class="spotlight ${pick.length?'':'calm'}"><div class="leadCopy"><div class="eyeline"><span></span>${full(today())} ${dow(today())}요일 <i></i> ${esc(label)}공구 ${total}건</div><h1>${n?caption+'<br><em>진행자 '+n+'명</em>':'조건에 맞는<br><em>공구가 없어요</em>'}</h1><div class="leadMeta">${pick.length?`<div class="rankingLabel">${icon('group',17)} 팔로워 상위 ${pick.length}명</div>`:''}${summary}</div>${n?btn('seeList',icon('tune',17)+' 목록 보기','findAll'):btn(search||category||minFollowers?'clear':mode==='live'?'next':'home',search||category||minFollowers?'필터 초기화':mode==='live'?'오픈 예정 보기':'진행 중 보기','findAll')}</div>${pick.length?`<div class="fan" data-size="${pick.length}" aria-label="현재 목록에서 팔로워가 많은 진행자">${pick.map(featurePerson).join('')}</div>`:''}</div>`;
 }
 function discovery(){const el=$('#discovery');el.hidden=view!=='browse'||isGoods();if(el.hidden)return;el.innerHTML=`<div class="inform"><b>전체 진행자 ${allNew.length}명</b><span>일정 확인 ${additions.length}명 · 공지만 확인 ${notices.length}명</span></div>${btn('directory','전체 보기 '+icon('right',15),'opendir')}`}
 function card(g){const e=g[0],ig=e.ig,other=g.length-1;return `<article class="person ${followers(e)>=300000?'major':''}"><div class="identity">${btn('detail',avatar(e),'avatarBtn',`data-ig="${ig}" aria-label="${esc(e.name)} 상세"`)}<div class="who"><div class="named">${btn('detail',esc(e.name),'name',`data-ig="${ig}"`)}${followTag(e,true)}</div>${external(official(ig),'@'+ig+' '+icon('out',12),'handle',`@${ig} 인스타그램`)}</div>${mark(ig,e.name)}</div>
 ${btn('detail',`${thumb(e)}<span class="copy"><span class="meta">${deadline(e)}<small>${esc(e.category)}</small></span><strong>${esc(e.title)}</strong><span class="period">${when(e)}</span></span>`,'product',`data-ig="${ig}" aria-label="${esc(e.name+' '+e.title)} 공구 상세 보기"`)}
 <div class="cardfoot">${external(official(ig),icon('instagram',16)+' 인스타그램','igbtn',e.name+' 인스타그램 열기')}${btn('detail',`${other?'공구 '+g.length+'개 보기':'공구 보기'} ${icon('right',15)}`,'more',`data-ig="${ig}"`)}</div></article>`}

function profileCover(first,all,dated,focus){const ig=first.ig;const running=all.filter(r=>current(r)==='live').length,coming=all.filter(r=>current(r)==='next').length;const categories=[...new Set(all.map(e=>e.category))].slice(0,3);const line=focus||all.find(r=>current(r)==='live')||all[0];const links=external(official(ig),icon('instagram',17)+' 인스타그램','darkbtn')+(dated.length?external(dated[0].url,icon('out',16)+' 일정 원문','primary'):btn('copy','프로필 복사 '+icon('copy',17),'lightbtn',`data-ig="${ig}"`));return `<div class="profileCover" data-ig="${ig}"><div class="identity big">${avatar(first)}<div class="who"><h2>${esc(first.name)}</h2>${external(official(ig),'@'+ig+' '+icon('out',13),'handle')}</div>${followTag(first,true)}${mark(ig,first.name)}</div><div class="portraitDial"><div class="portraitSun">${avatar(first,true)}</div></div><div class="profileLinks">${links}</div><div class="sellerText"><span>${esc(categories.join(' · '))}</span><b>${esc(line.title)}</b></div><div class="statOvals"><div><b>${followers(first)?esc(ftext(first)):'미확인'}</b><span>팔로워</span></div><div><b>${running}건</b><span>진행 중 · 예정 ${coming}건</span></div></div></div><div class="oceanEdge"></div><div class="quickPacks" aria-label="상태별 일정으로 이동">${[['live','진행 중',running],['next','예정',coming],['past','종료',all.length-running-coming]].map(([id,t,n])=>btn('showPack',t+' '+n,'packJump',`data-state="${id}" ${n?'':'disabled'}`)).join('')}</div>`}
function directory(){
 modal('전체 진행자 '+allNew.length+'명',`<p class="guide introDir">판매자가 공개한 일정과 공지입니다. 시각이 없는 공지는 진행 중·예정 집계에 포함하지 않습니다.</p><div id="dirFilters"><input type="search" id="dirQ" aria-label="전체 명단 검색" placeholder="이름, 아이디, 상품 검색" maxlength="100"><select aria-label="확인 구분" id="dirState"><option value="">전체 ${allNew.length}명</option><option value="dated">일정 확인 ${additions.length}명</option><option value="open">일정상 진행 중</option><option value="notice">공지만 확인 ${notices.length}명</option></select><select aria-label="명단 분야" id="dirCat"><option value="">전체 분야</option>${cats.map(c=>'<option>'+esc(c)+'</option>').join('')}</select><select aria-label="팔로워 규모" id="dirSize"><option value="">팔로워 전체</option><option value="0">1만 미만</option><option value="1">1만~5만 미만</option><option value="2">5만~10만 미만</option><option value="3">10만 이상</option><option value="4">30만 이상</option><option value="5">50만 이상</option></select></div><div id="dirHits" aria-live="polite"></div><div id="dirList"></div><p class="note">팔로워는 2026.12.19 인스타그램 표시값입니다. 상품은 판매자 공개 일정과 공지에서 확인한 예시이며 재고나 실제 판매 여부를 보장하지 않습니다.</p>`,'directory');
 $('#dirFilters').oninput=dirResults;dirResults();
}
function dirResults(){
 const terms=key($('#dirQ').value),cat=$('#dirCat').value,state=$('#dirState').value,size=$('#dirSize').value;
 const display=[];
 for(const p of [...allNew].sort((a,b)=>followers(b)-followers(a)||a.ig.localeCompare(b.ig,'en'))){const n=followers(p),level=n<10000?0:n<50000?1:n<100000?2:3;
  if((size==='4'?n<300000:size==='5'?n<500000:size!==''&&Number(size)!==level)||state==='notice'&&!!p.events||(state==='dated'||state==='open')&&!p.events)continue;
  let rs=p.events?rows.filter(r=>!r.manual&&r.ig===p.ig):[{category:p.category,title:p.example}];
  rs=rs.filter(r=>(!cat||r.category===cat)&&(!terms||key([p.ig,p.name,r.category,r.title].join(' ')).includes(terms))&&(state!=='open'||current(r)==='live'));
  if(!rs.length){if(p.events&&!cat&&state!=='open'&&(!terms||key(p.ig+p.name).includes(terms)))display.push(`<article class="dirItem"><div class="dirTop">${avatar(p)}<div class="who"><strong>${esc(p.name)}</strong>${external(official(p.ig),'@'+p.ig,'handle')}</div>${followTag(p,true)}</div><div class="dirDesc">표시할 일정이 없어요.</div>${external(p.url,'일정 원문 '+icon('out',14),'textbtn')}</article>`);continue}
  const order={live:0,next:1,past:2};if(p.events)rs.sort((a,b)=>order[current(a)]-order[current(b)]||(current(a)==='next'?Date.parse(a.start)-Date.parse(b.start):current(a)==='past'?Date.parse(b.end)-Date.parse(a.end):Date.parse(a.end)-Date.parse(b.end)));
  const r=rs[0],text=!p.events?'공지만 확인':{live:'진행 중',next:'오픈 예정',past:'종료'}[current(r)];
  display.push(`<article class="dirItem ${n>=300000?'major':''}"><div class="dirTop">${avatar(p)}<div class="who"><strong>${esc(p.name)}</strong>${external(official(p.ig),'@'+esc(p.ig)+' '+icon('out',13),'handle')}</div>${followTag(p,true)}</div><div class="dirDesc"><span class="dl ${p.events?'hasDate':''}">${text}</span>${esc(r.category)} · ${esc(r.title)}</div>${p.events?'':'<p>'+(p.noticeAt?esc(prettyStamp(p.noticeAt).slice(0,10).replaceAll('-','.'))+' 확인 · ':'')+esc(p.note)+'</p>'}<div class="dirBtns">${p.events?btn('detail','일정 보기 '+icon('right',15),'textbtn','data-ig="'+p.ig+'" data-id="'+r.id+'"'):''}${external(p.url,'판매자 공지 '+icon('out',13),'textbtn')}${p.post?external(p.post,'게시물 '+icon('out',13),'textbtn'):''}</div></article>`);
 }
 $('#dirHits').textContent='검색 결과 '+display.length+'명 · 팔로워순';$('#dirList').innerHTML=display.join('')||'<p class="guide">조건에 맞는 계정이 없어요. 검색 조건을 바꿔보세요.</p>';
}

function calendar(){const host=$('#month');host.hidden=view!=='cal';if(host.hidden)return;
 let [y,m]=selected.split('-').map(Number),first=selected.slice(0,7)+'-01',offset=new Date(first+'T00:00:00Z').getUTCDay(),max=new Date(Date.UTC(y,m,0)).getUTCDate(),cells='';
 const terms=search.trim().split(/\s+/).map(key).filter(Boolean),within=rows.filter(e=>(!minFollowers||followers(e)>=minFollowers)&&(!category||e.category===category)&&(isGoods()?matchesInfo(e,infoMode):terms.every(t=>key(e.ig+e.name+e.title+e.category).includes(t))));
 for(let i=0;i<Math.ceil((offset+max)/7)*7;i++){
  const n=i-offset+1;if(n<1||n>max){cells+='<span></span>';continue}
  const d=move(first,n-1),count=within.filter(e=>Date.parse(e.start)<at(move(d,1))&&Date.parse(e.end)>at(d)).length;
  cells+=btn('date',`<b>${n}</b><small>${count?count+'건':'·'}</small>`,'day'+(d===selected?' picked':'')+(d===today()?' today':''),`data-date="${d}" aria-pressed="${d===selected}" aria-label="${full(d)} ${count}건"`)
 }
 host.innerHTML=`<div class="calTop"><h1>${y}년 ${m}월</h1>${btn('prevMonth',icon('left'),'iconbtn','aria-label="이전 달"')}${btn('nextMonth',icon('right'),'iconbtn','aria-label="다음 달"')}${btn('today','오늘','smallbtn')}<span>날짜별 공구 수 · 한국 시간</span></div><div class="calGrid">${[...'일월화수목금토'].map(w=>`<small>${w}</small>`).join('')}${cells}</div>`
}
function scalePicker(){return `<label class="sort threshold ${minFollowers?'chosen':''}">${icon('group',16)}<select id="threshold" aria-label="진행자 팔로워 규모">${[[0,'팔로워 전체'],[10000,'1만 이상'],[50000,'5만 이상'],[100000,'10만 이상'],[300000,'30만 이상'],[500000,'50만 이상']].map(([n,label])=>`<option value="${n}" ${minFollowers===n?'selected':''}>${label}</option>`).join('')}</select>${icon('down',15)}</label>`}
function filters(){
 const browse=view==='browse';
 const menu=browse?[['live','진행 중'],['closing','오늘 마감'],['next','오픈 예정'],['past','종료']]:[];
 const title=view==='cal'?`${full(selected)} (${dow(selected)})`:view==='saved'?'저장함':'';
 const sorts=[...(mode==='next'?[['soon','오픈 빠른순']]:mode==='past'?[['last','최근 마감순']]:[['end','마감 임박순']]),['audience','팔로워순'],['recent','최근 오픈순'],['count','공구 많은순'],['name','이름순']];
 $('#infoChips').hidden=true;if(isGoods())goodsControls();else $('#tabs').innerHTML=`<div class="tabs">${browse?menu.map(([id,t])=>btn('mode',`${t}<span>${groups(id).length}</span>`,id===mode?'on':'',`data-mode="${id}" aria-pressed="${id===mode}"`)).join(''):`<h2>${title} <span>${groups().flat().length}건</span></h2>`}</div>${scalePicker()}<label class="sort">${icon('sort',16)}<select id="order" aria-label="정렬 방식">${sorts.map(([v,t])=>`<option value="${v}" ${v===sort?'selected':''}>${t}</option>`).join('')}</select>${icon('down',15)}</label>`;
 const chips=$('#chips'),left=chips.scrollLeft,top=chips.scrollTop;
 chips.innerHTML=['',...cats].map(c=>btn('chip',icon(c||'전체',17)+'<span>'+(c||'전체')+'</span>',c===category?'selected':'',`data-cat="${c}" aria-pressed="${c===category}"`)).join('');chips.scrollLeft=left;chips.scrollTop=top;
}

function results(){if(isGoods()){goodsResults();return}const list=groups(),someFilter=search||category||minFollowers;
 const desc=someFilter?`<div class="summary">${search?'<b>‘'+esc(search)+'’</b> ':''}진행자 ${list.length}명 · 공구 ${list.flat().length}건 ${btn('clear','초기화 '+icon('close',14),'reset')}</div>`:'';
 const missing=mode==='saved'&&saved.size&&!someFilter?[...saved].filter(ig=>!list.some(g=>g[0].ig===ig)).map(ig=>{const p=db.people.find(p=>p.ig===ig)||{ig,name:ig};return `<article class="person"><div class="identity">${avatar(p)}<div class="who">${external(official(ig),esc(p.name),'name')}${external(official(ig),'@'+ig,'handle')}</div>${mark(ig,p.name)}</div><p class="muted">등록된 공구 일정이 없습니다.</p></article>`}).join(''):'';
 let empty=someFilter?['search','일치하는 공구가 없어요','검색어나 카테고리를 바꿔보세요.','clear','검색 조건 지우기']:view==='saved'?['bookmark','아직 저장한 사람이 없어요','진행자 옆의 북마크를 누르면 여기에 모여요.','home','진행자 둘러보기']:mode==='past'?['clock','종료된 공구가 없어요','마감 시각이 지나면 이곳에서 볼 수 있어요.','home','지금 공구 보기']:mode==='closing'?['clock','오늘 더 마감할 공구가 없어요','다른 진행 중인 공구를 확인해 보세요.','home','전체 공구 보기']:view==='cal'?['calendar','이 날짜에 등록된 공구가 없어요','다른 날짜를 선택하거나 새 공구를 추가하세요.','add','공구 추가']:['calendar','등록된 일정이 없어요','새 공구를 추가하거나 자료를 갱신해 보세요.','config','데이터 관리'];
 $('#results').innerHTML=desc+(list.length||missing?`<div class="grid">${list.map(card).join('')}${missing}</div>`:`<div class="empty">${icon(empty[0],40)}<h2>${empty[1]}</h2><p>${empty[2]}</p>${btn(empty[3],empty[4],'primary')}</div>`);
}
const prettyStamp=s=>s&&Number.isFinite(Date.parse(s))?stamp(Date.parse(s)).replace('T',' '):'';
function footer(){ $('#foot').innerHTML=`<span>팔로워 2026.12.19 기준 · 판매자 공개 일정 · 한국 시간(KST) · 조기 품절 및 변경 가능</span>${btn('config',icon('info',15)+' '+(busy?'갱신 중':'일정 확인 '+prettyStamp(syncDate||db.asOf)+(failed||syncProblem?' · 일부 확인 필요':'')),'dataInfo')}` }
function render(){nav();hero();discovery();calendar();filters();results();footer()}
function resetQuery(){infoMode='all';minFollowers=0;category='';search='';$('#q').value='';$('#chips').scrollLeft=0;$('#chips').scrollTop=0}
function go(m,clear=false){if(clear){if(['cost','total'].includes(productSort))productSort='smart';resetQuery();if(lens==='library')lens='goods'}mode=m;sort=clear?(m==='live'?'audience':m==='past'?'last':m==='next'?'soon':'end'):['count','name','recent','audience'].includes(sort)?sort:m==='next'?'soon':m==='past'?'last':'end';view=m==='day'?'cal':m==='saved'?'saved':'browse';if(m==='day'){selected=today();defaultToday=true}render();window.scrollTo(0,0)}
const sheet=$('#sheet');
function modal(title,body,kind=''){itemOpen='';
 const toast=document.getElementById('toast');document.body.append(toast);toast.classList.remove('shown');sheet.className=kind;sheet.innerHTML=`<div class="sheetHead"><h2 id="sheetTitle">${esc(title)}</h2>${btn('dismiss',icon('close',23),'iconbtn','aria-label="닫기"')}</div><div class="sheetContent">${body}</div>`;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;document.body.classList.add('modal');settingsOpen=kind==='options';if(kind!=='profile')activePerson='';
}
function closeSheet(){closePicture();itemOpen='';const toast=document.getElementById('toast');document.body.append(toast);toast.classList.remove('shown');sheet.close();document.body.classList.remove('modal');settingsOpen=false;activePerson=''}
function detail(ig,focusId){
 const all=rows.filter(e=>e.ig===ig),first=all[0];if(!first){dismiss();return}
 const focus=all.find(e=>e.id===focusId)||groups().find(g=>g[0].ig===ig)?.[0];activePerson=ig;
 const dated=all.filter(e=>!e.manual),last=remote[ig]?.checkedAt||db.people.find(p=>p.ig===ig)?.checked||db.asOf;
 activeItem=focus?.id||first.id;const intro=profileCover(first,all,dated,focus);
 const pack=(s,label)=>{let a=all.filter(e=>current(e)===s).sort((x,y)=>s==='next'?Date.parse(x.start)-Date.parse(y.start):s==='past'?Date.parse(y.end)-Date.parse(x.end):Date.parse(x.end)-Date.parse(y.end));
  if(!a.length)return '';if(focus&&a.includes(focus))a=[focus,...a.filter(x=>x!==focus)];
  return `<section class="pack" data-section="${s}"><h3>${label} <em>${a.length}</em></h3>${a.map(e=>`<div class="event"><div class="product">${thumb(e)}<div class="copy"><div class="meta">${deadline(e)}<small>${esc(e.category)}${e.manual?' · 직접 추가':''}</small></div><strong>${esc(e.title)}</strong><span class="period">${when(e,true)}</span></div></div><div class="actions">${external(e.url,/instagram\.com/.test(e.url)?(e.url===official(ig)?'프로필':'게시물 원문')+' '+icon('out',14):'판매자 공지 '+icon('out',14),'textbtn')}${s!=='past'?btn('ics',icon('calendar',15)+' 일정 저장','textbtn',`data-ig="${ig}" data-id="${e.id}"`):''}${!e.manual?btn('goods',record(e)?'제품 정보':'제품 보기','textbtn',attrsFor(e)):''}${!e.manual?btn('share',icon('share',15)+' 공유','textbtn',`data-ig="${ig}" data-id="${e.id}"`):''}${e.manual?btn('edit','수정','textbtn',`data-id="${e.id}"`):''}</div></div>`).join('')}</section>`};
 const sections=[['live','진행 중'],['next','오픈 예정'],['past','종료']];
 if(focusId&&focus){const selectedState=current(focus);sections.sort(([a],[b])=>Number(b===selectedState)-Number(a===selectedState))}
 modal('진행자 상세',intro+sections.map(([s,label])=>pack(s,label)).join('')+`<div class="note">${dated.length?'판매자 공개 캘린더 · '+prettyStamp(last)+' 확인<br>':''}팔로워는 2026.12.19 인스타그램 표시값이며 실시간 수치가 아닙니다.<br>모든 시간은 한국 기준입니다. 실제 판매 여부와 재고는 판매자 공지에서 확인하세요.</div><div class="actions">${btn('copy',icon('copy',15)+' 인스타 주소 복사','textbtn',`data-ig="${ig}"`)}${btn('add',icon('plus',16)+' 내 일정 추가','textbtn',`data-ig="${ig}"`)}</div>`,'profile');
}
function form(id='',ig=''){
 const e=local.find(t=>t.id===id),p=rows.find(t=>t.ig===(e?.ig||ig)),s=selected>today()&&view==='cal'?selected:today();activeEdit=e?.id||'';
 const field=(label,n,v,attrs='')=>`<label>${label}<input required name="${n}" value="${esc(v)}" ${attrs}></label>`;
 modal(e?'내 일정 수정':'내 일정 추가',`<form id="editForm" autocomplete="off">
 <div class="note topnote">이 브라우저에만 저장돼요. 공개 공지에서 확인한 일정만 입력해 주세요.</div>
 ${field('인스타그램 아이디','ig',p?.ig||'','placeholder="@아이디 또는 프로필 주소" maxlength="150" autocapitalize="none"')}
 ${field('진행자 이름','name',p?.name||'','placeholder="화면에 표시할 이름" maxlength="35"')}
 ${field('공구 상품','title',e?.title||'','placeholder="브랜드와 상품명" maxlength="100"')}
 <label>카테고리<select name="category">${cats.map(c=>`<option ${(e?.category||category)===c?'selected':''}>${c}</option>`).join('')}</select></label>
 ${field('시작 일시 (한국 시간)','start',e?e.start.slice(0,16):s+'T10:00','type="datetime-local"')}
 ${field('마감 일시 (한국 시간)','end',e?e.end.slice(0,16):move(s,3)+'T23:59','type="datetime-local"')}
 <label>공지 링크 <small>선택</small><input type="url" name="url" placeholder="인스타그램 게시물 또는 인포크링크" value="${esc(e?.url||'')}" maxlength="700"></label>
 <div class="error" role="alert" id="formError"></div>
 <div class="formButtons">${e?'<button type="button" data-do="delete" class="danger">삭제</button>':''}<button type="submit" class="primary">${e?'수정 저장':'내 기기에 저장'}</button></div></form>`,'editor');
 const f=$('#editForm');f.elements.ig.onchange=()=>{const h=normalizeIg(f.elements.ig.value),person=rows.find(t=>t.ig===h);if(person)f.elements.name.value=person.name};f.onsubmit=submitForm;
}
function normalizeIg(v){return v.trim().replace(/^https?:\/\/(?:www\.)?instagram\.com\//i,'').replace(/[?#].*$/,'').replace(/\/$/,'').replace(/^@/,'').toLowerCase()}
function submitForm(ev){ev.preventDefault();const f=new FormData(ev.target),v=n=>String(f.get(n)||'').trim(),ig=normalizeIg(v('ig')),url=urlChecked(v('url'),ig);const err=m=>{$('#formError').textContent=m};
 if(!validIg(ig))return err('인스타그램 아이디를 다시 확인해 주세요.');if(!url)return err('해당 계정의 인스타그램 게시물·프로필 또는 인포크링크의 https 주소를 입력해 주세요.');
 const data={id:activeEdit||'local-'+Date.now()+'-'+Math.floor(Math.random()*1e5),ig,name:v('name'),title:v('title'),url,category:v('category'),start:v('start')+':00+09:00',end:v('end')+':00+09:00'};
 if(!validManual(data))return err('이름, 상품명과 날짜를 확인해 주세요. 마감은 시작보다 늦어야 합니다.');
 if(rows.some(r=>r.id!==activeEdit&&r.ig===ig&&key(r.title)===key(data.title)&&r.start.slice(0,10)===data.start.slice(0,10)))return err('이 계정에 같은 날 시작하는 동일 상품이 이미 있어요.');
 local=local.filter(x=>x.id!==activeEdit).concat(data);const ok=saveLocal();rows=mergeRows(db.people,local,remote);dismiss();now=Date.now();go(current(data),true);detail(ig);if(ok)say(activeEdit?'공구를 수정했어요.':'이 브라우저에 공구를 추가했어요.');
}
function config(){const live=groups('live',true),n=live.flat().length;modal('메뉴 및 내 설정',`<div class="datahero"><h3>진행 중 ${live.length}명 · ${n}건</h3><p>${esc(prettyStamp(syncDate||db.asOf))} 확인 · 한국 시간</p></div><div class="optionList">${btn('priceView',icon('sort',19)+' 가격 비교 제품 보기 '+icon('right',16),'','data-kind="match"')}${btn('costTool',amtIcon('math',19)+' 가격 계산기·내 기록 '+icon('right',16))}${btn('priceArchive',icon('clock',19)+' 지난 공구 가격 '+icon('right',16))}${!installed()?btn('install',icon('install',19)+' 홈 화면에 설치 '+icon('right',16)):''}${btn('share',icon('share',19)+' 공구온 공유 '+icon('right',16))}${btn('add',icon('plus',19)+' 내 일정 추가 '+icon('right',16))}${btn('directory',icon('group',19)+' 전체 진행자 '+allNew.length+'명 '+icon('right',16))}${btn('sync',icon('refresh',19)+(busy?' 일정 확인 중':' 최신 일정 확인')+' '+icon('right',16),'',busy?'disabled':'')}${btn('backup',icon('download',19)+' 내 저장함과 일정 백업 '+icon('right',16))}${btn('restore',icon('refresh',19)+' 백업 불러오기 '+icon('right',16))}</div>${syncProblem?`<p class="error">${esc(syncProblem)}</p>`:failed?`<p class="error">${failed}곳은 이전 일정을 유지하고 있습니다.</p>`:''}<p class="note">저장한 진행자 ${saved.size}명 · 직접 추가한 공구 ${local.length}건<br>개인 기록은 지금 쓰는 브라우저에만 보관합니다. 기기를 바꾸기 전에 백업하세요.</p>${local.length?`<h3>내 일정</h3>${local.map(e=>btn('edit',esc(e.title)+' · @'+e.ig+' '+icon('right',16),'editrow',`data-id="${e.id}"`)).join('')}`:''}<details><summary>일정과 팔로워 표시 기준</summary><p class="note">공개 캘린더 ${db.people.length}곳에서 시작과 마감 시각을 확인한 일정만 표시합니다. 공지만 있는 ${notices.length}명은 전체 진행자에서만 볼 수 있어요. 하루의 기준은 한국 시간입니다. 새 분류는 상품명에 따른 추정치이며 일정 변경과 재고는 원문을 확인하세요.<br><br>인스타그램 팔로워는 2026.12.19 표시값입니다. 30만 이상은 금색 배지로 표시합니다. 판매량이나 평점이 아닙니다. 개인 일정은 다른 사람에게 공유되지 않습니다.</p></details><details><summary>개인정보와 이용 안내</summary><p class="note">회원가입·결제·광고 추적 기능이 없는 독립적인 상품 비교·일정 열람 도구입니다. 앱은 방문자의 검색어나 저장함을 서버로 전송하지 않습니다. 기기나 브라우저가 달라지면 저장 내용도 달라집니다. 사이트 데이터를 지우면 이 기기의 기록이 삭제됩니다. 호스팅 업체가 보안·운영을 위해 접속 IP 등 요청 정보를 처리할 수 있습니다. 외부 링크를 열면 각 서비스의 정책이 적용됩니다. 인스타그램·인포크링크의 공식 서비스가 아닙니다.</p></details><details><summary>일정 정정·제외 요청</summary><p class="note">원문이 바뀌었거나 목록에서 제외를 원하는 경우 공개된 계정 아이디와 일정만 알려 주세요. 공개 게시판에 성명, 연락처 같은 개인정보를 쓰지 마세요.</p><div id="requestLink"></div></details>`,'options');const request=$('#requestLink');const publicHelp=document.querySelector('meta[name="help-link"]')?.content;if(publicHelp)request.innerHTML=external(publicHelp,'정정·제외 요청 열기 '+icon('out',15),'textbtn');else request.textContent='배포자에게 요청해 주세요.';}
function download(name,text,mime){const a=document.createElement('a');const href=URL.createObjectURL(new Blob([text],{type:mime}));a.href=href;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000)}

 const siteRoot=new URL('./',location.href).href;
 let offerInstall=null, activeItem='',openedByUs=false,scheduledReload=false;
 const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 function refreshInstall(){const b=$('#installTop');b.dataset.do=installed()?'add':'install';b.innerHTML=installed()?icon('plus',16)+'내 일정':icon('install',17)+'앱 설치'}
 function netState(){const el=$('#netState'),updated=Date.parse(syncDate||db.asOf),old=!Number.isFinite(updated)||Date.now()-updated>36*36e5;el.hidden=!!(navigator.onLine&&!old&&!syncProblem&&!failed&&!scheduledReload);el.innerHTML=el.hidden?'':`<span>${!navigator.onLine?'오프라인 · 저장된 일정입니다.':scheduledReload?'새 버전이 준비됐어요.':old?'마지막 확인 '+esc(prettyStamp(syncDate||db.asOf))+' · 원문을 확인하세요.':syncProblem?'이전 일정을 표시하고 있어요.':esc(failed)+'곳은 이전 일정입니다.'}</span>${navigator.onLine?btn(scheduledReload?'reload':'sync',scheduledReload?'새로 열기':'다시 확인','retry'):''}`}
 function installGuide(){const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),inApp=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp/i.test(navigator.userAgent);const ios='<h3>아이폰 · 아이패드</h3><p>Safari에서 하단 또는 상단의 공유 버튼을 누르고 <b>홈 화면에 추가</b>를 선택하세요. ‘웹 앱으로 열기’가 보이면 켜고 추가하세요.</p>';const other='<h3>안드로이드</h3><p>Chrome 메뉴에서 <b>홈 화면에 추가</b>를 선택한 뒤 앱 설치 또는 추가를 누르세요.</p>';
 modal('공구온 앱 설치',`<div class="introInstall"><img src="icon-192.png" width="61" height="61" alt=""><div><b>공구온</b><span>내 홈 화면에서 바로 만나요.</span></div></div><div class="installSteps">${installed()?'<p>이미 앱으로 실행하고 있어요.</p>':`${inApp?'<p class="note">메신저나 인스타그램 안에서는 설치가 제한돼요. 브라우저에서 열기를 선택해 주세요.</p>':''}${offerInstall?btn('promptInstall',icon('install',20)+'이 기기에 설치','darkbtn wide'):''}${apple?ios+other:other+ios}<h3>컴퓨터</h3><p>Chrome이나 Edge 주소창의 설치 아이콘 또는 브라우저 메뉴에서 이 사이트를 앱으로 설치하세요.</p>`}</div>${btn('share',icon('share',17)+' 공구온 링크 공유','lightbtn wide')}<p class="note">처음에는 인터넷이 필요합니다. 관심 목록과 개인 일정은 이 브라우저에만 저장돼요. 기기를 바꾸기 전 메뉴에서 백업하세요.</p>`,'installPanel');}
 async function startInstall(){if(!offerInstall){installGuide();return}const savedPrompt=offerInstall;offerInstall=null;try{await savedPrompt.prompt();const result=await savedPrompt.userChoice;if(result.outcome==='accepted'&&sheet.open)dismiss()}catch{installGuide()}}
 function deepLink(ig='',id='',option=0){if(!ig)return siteRoot;const e=rows.find(r=>r.id===id&&r.ig===ig&&!r.manual);return siteRoot+'#p/'+encodeURIComponent(ig)+(e?'/'+encodeURIComponent(e.id)+(option>0&&variants(e)[option]?'/'+(option+1):''):'')}
 async function shareIt(ig='',id='',copyOnly=false){const e=rows.find(x=>x.ig===ig&&x.id===id&&!x.manual),p=db.people.find(x=>x.ig===ig);if(ig&&!p){say('직접 추가한 일정은 이 기기에서만 볼 수 있어요.');return}const url=deepLink(ig,id,itemOpen&&e&&itemOpen===productKey(e)?currentVariant:0),title=p?'공구온 · '+p.name:'공구온 | 제품과 공구 캘린더';if(!copyOnly&&navigator.share){try{await navigator.share({title,text:e?e.name+' · '+(itemOpen===productKey(e)?variants(e)[currentVariant]?.name||e.title:e.title):title,url});return}catch(err){if(err?.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);say(ig?'일정 링크를 복사했어요.':'공구온 링크를 복사했어요.')}catch{const input=document.createElement('input');input.readOnly=true;input.value=url;input.className='copyLink';input.setAttribute('aria-label','공유 링크');const host=sheet.open?sheet:document.body;host.querySelector('.copyLink')?.remove();host.append(input);input.focus();input.select();input.onblur=()=>input.remove();say('선택된 주소를 복사해 주세요.')}}
 function openHash(allowRefresh=true){
  const route=location.hash.slice(1);if(sheet.open)closeSheet();
  if(route==='criteria'){infoHelp();return}
  if(route==='metrics'||route==='editorial'){lens='goods';productSort='smart';resetQuery();infoMode=route;go('live');return}
  const match=/^p\/([a-z0-9._]{1,30})(?:\/([a-zA-Z0-9_-]{1,70})(?:\/([1-9][0-9]?))?)?$/.exec(route);
  if(match){
   const [,ig,id]=match,person=db.people.find(p=>p.ig===ig);
   if(!person){say('지금 확인할 수 없는 진행자예요.');return}
   const available=rows.filter(e=>e.ig===ig&&!e.manual);
   if(!available.length||(id&&!available.some(e=>e.id===id))){
    // A new shared event may exist on the server, but not in the bundled roster or this browser's cache.
    if(allowRefresh&&connected&&navigator.onLine){
     modal('공유 일정 확인','<p class="note">판매자의 최신 일정 목록을 확인하고 있어요.</p>','awaitingSchedule');
     if(!busy)sync(true);return;
    }
    const offline=!navigator.onLine||syncProblem;
    const note=offline?'기기에 저장된 목록에 없는 일정이에요. 인터넷에 연결한 뒤 다시 열어 주세요.':'일정이 변경되었거나 더 이상 공개되지 않아요.';
    const link=external(person.url,'판매자 원문 보기 '+icon('out',14),'primary');
    const more=available.length?btn('detail','다른 일정 보기','lightbtn','data-ig="'+ig+'"'):'';
    modal('공유 일정을 찾을 수 없어요','<p class="note">'+note+'</p><div class="actions">'+link+more+'</div>','missingSchedule');return;
   }
   if(id){const hit=available.find(e=>e.id===id),opt=Number(match[3]||1)-1;if(opt>0&&!variants(hit)[opt]){modal('구성을 확인할 수 없어요','<p class="note">공유된 옵션이 변경되었습니다. 판매자 원문에서 지금 구성을 확인해 주세요.</p>'+external(person.url,'판매자 공지 보기','primary'),'missingSchedule');return}showGoods(hit,opt)}else detail(ig);return;
  }
  if(['saved','calendar','next','closing'].includes(route))go(route==='calendar'?'day':route,true)
 }
 function openPerson(ig,id){const pub=rows.find(r=>r.ig===ig&&r.id===id)||groups().find(g=>g[0].ig===ig)?.[0]||rows.find(e=>e.ig===ig);if(pub&&!pub.manual){const link=deepLink(ig,pub.id);if(!location.hash.startsWith('#p/'))history.pushState({gongguonDetail:true},'',link);else history.replaceState(history.state,'',link);openedByUs=!!history.state?.gongguonDetail}detail(ig,id)}
 function dismiss(){const nested=openedByUs&&location.hash.startsWith('#p/');closeSheet();openedByUs=false;if(nested)history.back();else if(location.hash.startsWith('#p/')||location.hash==='#criteria')history.replaceState(null,'',siteRoot)}
 function installListeners(){window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();offerInstall=event;refreshInstall();if(sheet.open&&sheet.classList.contains('installPanel'))installGuide()});window.addEventListener('appinstalled',()=>{offerInstall=null;refreshInstall();say('공구온을 설치했어요.')});window.addEventListener('online',()=>{netState();sync(true)});window.addEventListener('offline',netState);window.addEventListener('hashchange',()=>{openedByUs=!!history.state?.gongguonDetail;openHash()});window.addEventListener('storage',e=>{if(e.key!==k)return;const a=readStorage(k,{});productPins=readPins(a);savedChoices=readChoices(a);saved=new Set(Array.isArray(a.saved)?a.saved.filter(validIg):[]);local=Array.isArray(a.local)?a.local.filter(validManual):[];rows=mergeRows(db.people,local,remote);render();if(activePerson)detail(activePerson,activeItem);else if(itemOpen)updateProductSheet()});refreshInstall();netState();openHash()}

function calendarFile(e){if(!e)return;const time=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace('.000','');const safe=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/([,;])/g,'\\$1');const fold=line=>{let s='',bytes=0;const enc=new TextEncoder();for(const c of line){let n=enc.encode(c).length;if(bytes+n>74){s+='\r\n ';bytes=1}s+=c;bytes+=n}return s};let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//GongguOn//Market//KO','BEGIN:VEVENT',`UID:${e.ig}-${e.id}@gongguon.local`,`DTSTAMP:${time(Date.now())}`,`DTSTART:${time(e.start)}`,`DTEND:${time(e.end)}`,`SUMMARY:${safe(e.name+' · '+e.title)}`,`DESCRIPTION:${safe(official(e.ig)+'\n'+e.url)}`,`URL:${e.url}`,'END:VEVENT','END:VCALENDAR',''];download('공구온_'+e.ig+'_'+e.start.slice(0,10)+'.ics',lines.map(fold).join('\r\n'),'text/calendar;charset=utf-8')}
$('#file').onchange=async e=>{const file=e.target.files[0];if(!file)return;e.target.value='';try{
 if(file.size>2e6)throw Error();const b=JSON.parse(await file.text());if(b.format!=='gongguon-1'||!Array.isArray(b.saved)||!Array.isArray(b.local)||!b.saved.every(validIg)||!b.local.every(validManual))throw Error();
 const add=b.local.filter((r,i)=>!rows.some(t=>t.id===r.id||t.ig===r.ig&&key(t.title)===key(r.title)&&t.start.slice(0,10)===r.start.slice(0,10))&&i===b.local.findIndex(t=>t.id===r.id)).map(({ig,id,title,name,url,category,start,end})=>({ig,id,title,name,url:urlChecked(url,ig),category,start,end}));
 local.push(...add);readPins(b).forEach(p=>productPins.add(p));readChoices(b).forEach((v,k)=>{if(productPins.has(k)&&!savedChoices.has(k))savedChoices.set(k,v)});b.saved.forEach(ig=>saved.add(ig));rows=mergeRows(db.people,local,remote);const ok=saveLocal();render();config();if(ok)say(`백업을 합쳤어요. 공구 ${add.length}건 추가`);
 }catch{say('올바른 공구온 백업 파일을 선택해 주세요.')}};
async function sync(silent=false){if(!connected||busy)return;lastTry=Date.now();busy=true;footer();if(settingsOpen)config();try{const response=await fetch('./list.json',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)});if(!response.ok||Number(response.headers.get('content-length'))>4e6)throw Error('feed');const data=await response.json(),ts=Date.parse(data.checkedAt);if(!Number.isFinite(ts)||ts>Date.now()+12*36e5||!Array.isArray(data.results)||data.results.length!==db.people.length)throw Error('timestamp');if(ts<Date.parse(syncDate||db.asOf)){if(!silent)say('더 최근에 받은 일정을 유지합니다.');return}const changed={};let count=0;for(const p of db.people){const r=data.results.find(x=>x.ig===p.ig);if(!r||!Array.isArray(r.events)||!r.events.every(validEvent)||r.events.length>500||!Number.isFinite(Date.parse(r.checkedAt)))throw Error('invalid');if(r.ok===true)count++;changed[p.ig]={checkedAt:r.checkedAt,events:r.events}}remote=changed;failed=db.people.length-count;syncDate=data.checkedAt;syncProblem='';rows=mergeRows(db.people,local,remote);try{localStorage.setItem(cache,JSON.stringify({remote,checkedAt:syncDate,failed}))}catch{syncProblem='저장 공간이 부족해 이번 창에서만 갱신합니다.'}if(!silent)say('일정 기준 '+prettyStamp(syncDate)+(failed?' · '+failed+'곳 이전 자료 유지':''))}catch{syncProblem='일정 서버에 연결할 수 없어 이전 자료를 표시합니다.';if(!silent)say(syncProblem)}finally{busy=false;now=Date.now();render();netState();if(sheet.open&&sheet.className==='awaitingSchedule')openHash(false);else if(itemOpen)updateProductSheet();else if(settingsOpen)config();else if(activePerson)detail(activePerson,activeItem);else if(sheet.open&&sheet.className==='directory')dirResults()}}
function pulse(){const before=today(),old=now;now=Date.now();const changed=before!==today()||journal?.changes(old,now)||metrics?.changes(old,now)||desk?.changes(old,now)||Object.values(cost.catalog).some(p=>(old<Date.parse(p.checked))!==(now<Date.parse(p.checked))||(old<cost.expiry(p))!==(now<cost.expiry(p)))||rows.some(e=>status(e,old)!==current(e));if(changed){if(defaultToday)selected=today();render();if(activePerson)detail(activePerson,activeItem);else if(itemOpen)updateProductSheet();else if(settingsOpen)config();else if(sheet.open&&sheet.className==='directory')dirResults()}}
async function copy(ig){try{await navigator.clipboard.writeText(official(ig));say('프로필 주소를 복사했어요.')}catch{const f=document.createElement('input');f.value=official(ig);sheet.querySelector('.sheetContent').append(f);f.select();try{if(document.execCommand('copy')){f.remove();say('복사했어요.');return}}catch{}say('선택된 프로필 주소를 복사하세요.')}}
document.addEventListener('click',ev=>{const a=ev.target.closest('button[data-do]');if(!a)return;const {do:action,ig,id}=a.dataset;if(a.closest('#calcBox'))return;
 switch(action){
 
case 'costTool':priceTool();break;
case 'priceArchive':priceArchive();break;
case 'jumpPrice':{const region=$('#priceDetail');if(region){region.open=true;sheet.scrollTop+=region.getBoundingClientRect().top-sheet.getBoundingClientRect().top-68}break}
case 'priceView':{if(sheet.open)dismiss();history.replaceState(null,'',siteRoot);lens='goods';productSort='smart';resetQuery();infoMode=a.dataset.kind;go('live');break}
case 'pickQuantity':{const e=rows.find(r=>productKey(r)===itemOpen),v=e&&variants(e)[currentVariant],p=e&&check(e,v),qtyIndex=Number(a.dataset.num);if(!p||!p.lines[qtyIndex]){updateProductSheet();break}const y=sheet.scrollTop;groupSizes.set(v.picture,qtyIndex);$('#dealPanel').outerHTML=dealPanel(e,v);$('#priceDetail > summary').innerHTML=priceSummary(e,v);sheet.scrollTop=y;$('#dealPanel button[data-num="'+qtyIndex+'"]')?.focus({preventScroll:true});break}

 case 'lens':lens=a.dataset.lens;infoMode='all';if(['cost','total'].includes(productSort))productSort='smart';if(lens==='people')sort='audience';render();window.scrollTo(0,0);break;
 case 'infoFilter':infoMode=a.dataset.kind;if(['quality','picks','metrics','editorial'].includes(infoMode))productSort='smart';render();if(view==='browse')window.scrollTo(0,0);break;
 case 'prHow':infoHelp();break;
 case 'imageOpen':openPicture(a);break;case 'imageClose':closePicture();break;case 'imageSize':zoomPicture(!frame.classList.contains('zoomed'));break;
 case 'jumpLabel':case 'jumpReviews':{const target=sheet.querySelector(action==='jumpLabel'?'#labelFacts':'#reviewFacts');if(target){const block=target.querySelector('details');if(block)block.open=true;sheet.scrollTop+=target.getBoundingClientRect().top-sheet.getBoundingClientRect().top-55}break}
 case 'goods':openGoods(rows.find(e=>e.id===id&&e.ig===ig),a.dataset.pick===undefined?undefined:Number(a.dataset.pick));break;
 case 'keepProduct':pinProduct(rows.find(e=>e.id===id&&e.ig===ig),a.dataset.pick===undefined?undefined:Number(a.dataset.pick));break;
 case 'option':{const e=rows.find(e=>productKey(e)===itemOpen);if(e)showGoods(e,Number(a.dataset.idx));break}
 case 'nav':history.replaceState(null,'',siteRoot+({cal:'#calendar',saved:'#saved'}[a.dataset.view]||''));go(a.dataset.view==='cal'?'day':a.dataset.view==='saved'?'saved':'live',true);break;
 case 'home':lens='goods';productSort='smart';history.replaceState(null,'',siteRoot);go('live',true);break;case 'next':case 'closing':go(action);break;
 case 'mode':if(!['live','closing'].includes(a.dataset.mode)){if(['picks','quality','metrics','editorial','match','priced'].includes(infoMode))infoMode='all';if(['cost','total'].includes(productSort))productSort='smart'}go(a.dataset.mode);break;case 'clear':resetQuery();render();break;
 case 'chip':{const top=$('#chips').scrollTop;category=category===a.dataset.cat?'':a.dataset.cat;filters();$('#chips').scrollTop=top;hero();calendar();results();if(view==='browse')window.scrollTo(0,0);break}
 case 'seeList':$('.controls').scrollIntoView({block:'start'});break;
 case 'showPack':{const k=sheet.querySelector('.pack[data-section="'+a.dataset.state+'"]');if(k){sheet.scrollTo({top:Math.max(0,sheet.scrollTop+k.getBoundingClientRect().top-sheet.getBoundingClientRect().top-77),behavior:'instant'});k.setAttribute('tabindex','-1');k.focus({preventScroll:true})}break;}

 case 'mark':{const before=saved.has(ig);if(before)saved.delete(ig);else saved.add(ig);if(saveLocal())say(before?'저장함에서 뺐어요.':'저장함에 추가했어요.');nav();if(view==='saved'){hero();filters()}results();if(activePerson)detail(ig,activeItem);break}
 case 'install':case 'promptInstall':startInstall();break;case 'share':shareIt(ig,id);break;case 'reload':location.reload();break;case 'directory':directory();break;case 'detail':openPerson(ig,id);break;case 'dismiss':dismiss();break;case 'add':form('',ig);break;case 'edit':form(id);break;
 case 'delete':if(a.dataset.confirm!=='yes'){a.dataset.confirm='yes';a.textContent='삭제 확정';break}local=local.filter(t=>t.id!==activeEdit);rows=mergeRows(db.people,local,remote);dismiss();render();if(saveLocal())say('직접 추가한 공구를 삭제했어요.');break;
 case 'date':selected=a.dataset.date;defaultToday=false;render();break;case 'today':selected=today();defaultToday=true;render();break;
 case 'prevMonth':case 'nextMonth':{let [y,m]=selected.split('-').map(Number);selected=new Date(Date.UTC(y,m+(action==='prevMonth'?-2:0),1)).toISOString().slice(0,10);defaultToday=false;render();break}
 case 'ics':calendarFile(rows.find(e=>e.ig===ig&&e.id===id));break;
 case 'backup':download('공구온_백업_'+today()+'.json',JSON.stringify({format:'gongguon-1',saved:[...saved],products:[...productPins],choices:[...savedChoices],local},null,2),'application/json');break;
 case 'restore':$('#file').click();break;case 'config':config();break;case 'sync':sync();break;case 'copy':copy(ig);break;
 }
});
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()});sheet.addEventListener('click',e=>{if(e.target===sheet){let r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}});
$('#q').oninput=e=>{search=e.target.value.trim();hero();filters();calendar();results()};
document.addEventListener('keydown',e=>{if(sheet.open||calcWindow.open)return;if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!=='INPUT'){e.preventDefault();$('#q').focus()}if(e.key==='Escape'&&search){resetQuery();render()}});
$('#tabs').onchange=e=>{if(e.target.id==='prodSort'){const val=e.target.value;if(val==='match'||val==='priced'){infoMode=val;productSort='smart'}else{if(['quality','picks','metrics','editorial'].includes(infoMode)&&val!=='smart')infoMode='all';if((infoMode==='match'||infoMode==='priced')&&val!=='total')infoMode='all';productSort=val}hero();filters();results();$('#prodSort')?.focus({preventScroll:true})}else if(e.target.id==='order'){sort=e.target.value;results()}else if(e.target.id==='threshold'){minFollowers=Number(e.target.value);const prev=$('#tabs').getBoundingClientRect().top;hero();filters();calendar();results();window.scrollBy(0,$('#tabs').getBoundingClientRect().top-prev);$('#threshold').focus({preventScroll:true})}};
// Product view. Match a reviewed record only to the original public seller, event and title.
const library=window.PRODUCT_BOOK||{records:{},photos:{}};
const productKey=e=>e.ig+':'+e.id;
const sameItem=(p,e)=>!!p&&!e.manual&&p.title===e.title&&p.day===e.start.slice(0,10);
const record=e=>{const r=library.records[productKey(e)];return sameItem(r,e)?r:undefined};
const variants=e=>record(e)?.variants||[];
const photoEntry=e=>{const p=library.photos[e.id];return sameItem(p,e)&&p.ig===e.ig?p:undefined};
const imageKey=(e,opt)=>opt?.picture||photoEntry(e)?.key||'';
const actualPhoto=e=>photo(imageKey(e));
const extraReview=v=>(v.reviews||[]).some(r=>r.kind==='외부'||r.kind==='매체');
const validPin=x=>typeof x==='string'&&/^[a-z0-9._]{1,30}:[\w-]{1,70}$/.test(x);
const readPins=obj=>new Set(Array.isArray(obj.products)?obj.products.filter(validPin):[]);
let productPins=readPins(stored), lens='goods', infoMode='all', productSort='smart', itemOpen='', currentVariant=0;

let savedChoices=readChoices(stored);
function readChoices(obj){const pairs=Array.isArray(obj?.choices)?obj.choices:[];return new Map(pairs.filter(x=>Array.isArray(x)&&x.length===2&&validPin(x[0])&&typeof x[1]==='string'&&/^[a-zA-Z0-9_]{1,80}$/.test(x[1])))}
function pickSaved(e){const values=variants(e),chosen=savedChoices.get(productKey(e));return chosen?values.findIndex(v=>v.picture===chosen):-1}
const directFix=()=>{const link=document.querySelector('meta[name="help-link"]')?.content;return link?recordLink(link,'정보 정정 요청','rcSource'):''};

const isGoods=()=>lens!=='people',inLibrary=()=>view==='browse'&&lens==='library';
const pickWindow=()=>view==='browse'&&!inLibrary()&&['live','closing'].includes(mode);
// Market offers, customer opinions and controlled comparisons have different meanings.
const metrics=window.PRODUCT_METRICS;
const measured=(e,v)=>metrics?.lookup(e,v,now)||null;
const verdict=(e,v)=>metrics?.distinction(measured(e,v),now)||null;
const mqLinksHtml=links=>`<div class="mqLinks">${links.map(([title,url])=>recordLink(url,title,'mqLink')).join('')}</div>`;
const mqRefs=ids=>mqLinksHtml(ids.map(id=>metrics.refs[id]));
const mqShort=(e,v,price=false)=>{
 if(infoMode==='editorial'){const review=opinion(e,v);if(review)return '<span class="mqShort edTease">'+esc(review.headline.join(' '))+'</span>'}
 const p=measured(e,v),result=verdict(e,v);if(!p&&!price)return '';
 return `<span class="mqShort${!p||p.type==='missing'?' mqUnknown':''}">${esc(result||p?.brief||'성능 수치 미확인')}</span>`;
};
const mqRule='같은 모델·용량·버전끼리 같은 조건에서 비교한 독립 시험의 전체 결과를 봐요. 안전·리콜과 다른 중요한 약점까지 검토한 뒤, 시험기관이 상대적으로 우수하다고 판정한 항목만 표시해요.';
function mqCriteria(){
 if(!metrics)return '';
 const groups=Object.keys(metrics.guide);if(groups.includes(category))groups.unshift(...groups.splice(groups.indexOf(category),1));
 const rows=groups.map(id=>{const g=metrics.guide[id];return `<details class="mqCat"${id===category?' open':''}><summary><b>${esc(id)}</b><span>${esc(g.main)}</span></summary><div><p>${esc(g.compare)}</p><p class="mqDim">${esc(g.limit)}</p>${g.ex?`<p class="mqEx"><b>공개 시험 사례</b>${esc(g.ex)}</p>`:''}${mqRefs(g.refs)}</div></details>`}).join('');
 return `<section class="mqBook" aria-label="제품력 판단 기준"><h3>공구온의 냉정한 평가는?</h3><p>누가 어떤 목적으로 얼마에 살 때 유리한지 따져 보는 편집 의견이에요. 공구온 평가의 건수는 공구별로 세며, 같은 공구라도 옵션에 따라 결론이 달라질 수 있어요. 직접 써 본 후기나 독립 비교시험의 우수 판정과 달라요. 공구 이외의 별점이나 할인율로 성능을 짐작하지 않아요. 자료가 부족하면 구매 판단을 보류하고 꼭 확인할 조건만 알려드려요.</p><h3>어떤 제품을 추천하나요?</h3><p>${mqRule}</p><p>모든 제품을 한 줄로 세우는 종합점수는 없어요. 가격·후기·인증만으로는 성능을 판정하지 않아요.</p>${mqRefs(['search','principle'])}<h3>카테고리별 비교 기준</h3><p>상품의 실제 용도에 맞춰요. 아래 시험은 방법을 보여 주는 사례로, 지금 판매 중인 제품의 성적이 아니에요.</p><div class="mqIndex">${rows}</div><h3>제품 지표 읽는 법</h3><dl class="mqKey"><dt>독립 비교시험</dt><dd>같은 시험 안에서 비교한 항목만 판단해요. 시험 대상이 아니면 결과를 옮기지 않아요.</dd><dt>브랜드 공개 시험</dt><dd>대상자 수·기간·측정값·한계를 함께 봐요. 대조군 없는 전후 변화는 제품만의 효과로 단정하지 않아요.</dd><dt>제품 표시·제원</dt><dd>포장이나 제조사가 밝힌 수치예요. 독립적으로 측정한 값과 달라요.</dd><dt>안전확인·판매 조건</dt><dd>안전기준 적합이나 환불 조건을 확인하는 자료예요. 성능 순위가 아니에요.</dd><dt>미확인</dt><dd>맞는 자료가 없거나 같은 제품인지 대조하지 못했어요. 0점이나 효과 없음이 아니에요.</dd></dl><p>‘지표 확인’은 수치가 없다는 사실까지 검토한 공구를 회차별로 모아요. 한 공구 안의 제품은 옵션별로 확인할 수 있어요. 검토 뒤 최대 96시간 또는 판매 종료 중 이른 시점에 해당 회차의 지표를 내려요. 일정 자동 갱신으로 지표까지 갱신되지는 않아요.</p></section>`;
}
function mqDetail(e,v){
 if(!metrics||e.manual)return '';
 const p=measured(e,v),g=metrics.method(e,v,p),result=verdict(e,v),badge=p?metrics.names[p.type]:'미확인';
 const rule=`<details class="mqFold"><summary>${esc(g.id)} · 비교 기준</summary><p>${esc(g.focus)}</p><p class="mqDim">${esc(metrics.guide[g.id].limit)}</p><small>아래는 기준을 정할 때 참고한 자료예요. 이 제품의 시험 결과가 아니에요.</small>${mqRefs(g.refs)}</details>`;
 const head=`<header><h3>제품 지표</h3><span>${esc(badge)}</span></header>`;
 if(!p){const reason=v?.ref?'공구 옵션과 같은 제품인지 확인되지 않아 참고 제품의 수치를 옮기지 않았어요.':current(e)==='past'?'종료된 회차예요. 이전 수치를 현재 제품에 적용하지 않아요.':'이 공구에 맞는 시험·표시 자료는 아직 확인되지 않았어요. 성능이 낮다는 뜻은 아니에요.';
 return `<section class="mqPanel mqEmpty" aria-label="제품 지표">${head}<p>${reason}</p><p class="mqTip"><b>${esc(g.title)} 확인 포인트</b>${esc(g.focus)}</p><details class="mqFold"><summary>${esc(g.id)} · 기준과 출처</summary><p>${esc(metrics.guide[g.id].limit)}</p><small>비교 방법에 관한 자료이며 이 제품의 성적이 아니에요.</small>${mqRefs(g.refs)}</details></section>`}
 const stats=p.stats.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd${b==='미확인'?' class="mqUnverified"':''}>${esc(b)}</dd></div>`).join('');
 const assessment=result?`<div class="mqResult"><b>${esc(result)}</b><p>${esc(p.test.issuer)} · ${esc(p.test.published)} · ${esc(p.test.comparator)} · ${esc(p.test.sample)}</p><p>${esc(p.test.method)} ${esc(p.test.otherResults)}</p></div>`:'<div class="mqVerdict">독립 비교시험에 따른 우위는 미확인</div>';
 const ttl=stamp(metrics.expiry(p)),date=prettyStamp(p.checked);
 return `<section class="mqPanel" aria-label="제품 지표" data-model="${esc(p.picture||p.id)}">${head}<div class="mqScope">${esc(p.scope)}</div><p class="mqLead">${esc(p.lead)}</p><dl class="mqValues">${stats}</dl>${assessment}<p class="mqLimits"><b>해석할 때</b> ${esc(p.limits)}</p><details class="mqFold"><summary>${p.method?'시험 조건과 ':''}원문 ${p.sources.length}건</summary>${p.method?`<p>${esc(p.method)}</p>`:''}${mqLinksHtml(p.sources)}</details>${rule}<small class="mqStamp">${esc(date)} 확인 · ${esc(fmt(ttl.slice(0,10)))} ${esc(ttl.slice(11,16))}까지 표시</small></section>`;
}

const journal=window.PRODUCT_JOURNAL;
const qualityFor=(e,v)=>journal?.lookup(e,v,now)||null;
const visibleQuality=e=>pickWindow()&&!priceView()&&record(e)?qualityFor(e,variants(e)[selectVariant(e)]):null;
const pickFor=(e,v)=>v&&!v.ref?cost.recommend(e,v,now):null;
const priority=()=>pickWindow()&&productSort==='smart'&&!priceView()&&!['metrics','quality','editorial'].includes(infoMode);
const visiblePick=e=>pickWindow()&&!priceView()&&record(e)?pickFor(e,variants(e)[selectVariant(e)]):null;
const variantInfo=(v,id,e)=>id==='editorial'?!!opinion(e,v):id==='quality'?!!verdict(e,v):id==='metrics'?!!measured(e,v):id==='picks'?!!pickFor(e,v):id==='all'||(!!v&&!v.ref&&(id==='match'?activePrice(e,v):id==='priced'?!!check(e,v):id==='full'?v.ing?.label==='전성분':id==='food'?v.ing?.label==='원재료':id==='rated'?extraReview(v):!!v.ing));

function cardRows(e){
 if(!priceView()||view!=='browse'||inLibrary()||e.manual)return [e];
 const vs=variants(e);if(vs.length<2)return [e];
 if(!vs.every(v=>check(e,v)))return [e];
 return vs.map((v,i)=>({...e,rcPick:i}));
}
function bundleGuide(p,r){
 const first=cost.breakdown(p),ml=/^(\d+)\s*(mL|g)$/.exec(p.unit),per=ml&&(+ml[1]>=50?10:1),unitName=ml?per+' '+ml[2]:'';
 const unit=ml?unitName+'당 공구 '+won(r.unit*per/Number(ml[1]))+(r.ref?' · 일반몰 '+won(r.ref.other*per/Number(ml[1])):''):'';
 const more=r.sum-first.sum,less=first.unit-r.unit;
 const spend=r.q!==first.q&&more>0?'1개보다 총 '+won(more)+' 더 내고, 개당 '+won(Math.abs(less))+(less>0?' 아껴요.':' 더 내요.'):'';
 return unit||spend?`<p class="rcCombo">${[unit,spend].filter(Boolean).join('<br>')}</p>`:'';
}

function bestVariant(e,query,info='all'){
 const terms=query.trim().split(/\s+/).map(key).filter(Boolean),base=key([e.name,e.ig,e.title,e.category].join(' ')),vv=variants(e);let index=-1,best=-1;
 for(const [i,v] of (vv.length?vv:[undefined]).entries()){
  if((e.rcPick!==undefined&&i!==e.rcPick)||!variantInfo(v,info,e))continue;
  const name=key([v?.name,v?.card,v?.size,v?.short].join(' ')),ingredients=key(v?.ref||cost.catalog[v?.picture]?.unconfirmed?'':v?.ing?.text||'');let score=0;
  if(!terms.every(t=>{if(name.includes(t)){score+=5;return true}if(ingredients.includes(t)){score+=3;return true}return base.includes(t)}))continue;
  if(score>best||(score===best&&priority()&&((info!=='picks'&&Number(!!qualityFor(e,vv[index]))-Number(!!qualityFor(e,v)))||cost.compare(pickFor(e,v),pickFor(e,vv[index])))<0)){index=i;best=score}
 }return index;
}
const productMatch=(e,query,info='all')=>bestVariant(e,query,info)>=0;
const matchesInfo=(e,id)=>productMatch(e,search,id);
const rankHints=['291115','295879','294682','290004','298508','296044','221572','247321','298093','298816','299792','294239','300951','299099','298238','288636'];
function productSet(m=mode,info=infoMode){
 const lib=inLibrary(),data=rows.filter(e=>(!category||category===e.category)&&(!minFollowers||followers(e)>=minFollowers)).flatMap(cardRows).filter(e=>matchesInfo(e,info));
 const chosen=data.filter(e=>lib?!!record(e):m==='saved'?productPins.has(productKey(e)):m==='day'?Date.parse(e.start)<at(move(selected,1))&&Date.parse(e.end)>at(selected):m==='closing'?current(e)==='live'&&e.end.slice(0,10)===today():current(e)===m);
 const smart=e=>{const ix=rankHints.indexOf(e.id);return record(e)?(ix<0?18:ix):actualPhoto(e)?25:30};
 const costRank=e=>priceRank(e)*100+smart(e);
 const picks=priority()&&['live','closing'].includes(m)?new Map(chosen.filter(e=>record(e)).map(e=>[e,visiblePick(e)])):null;
 const smartOrder=(a,b)=>(picks&&cost.compare(picks.get(a),picks.get(b)))||smart(a)-smart(b);
 const part=e=>({live:0,next:1,past:2})[current(e)];const time=e=>current(e)==='next'?Date.parse(e.start):current(e)==='past'?-Date.parse(e.end):Date.parse(e.end);
 return chosen.sort((a,b)=>(productSort==='total'?priceValue(a)-priceValue(b)||part(a)-part(b)||time(a)-time(b):productSort==='alpha'?a.title.localeCompare(b.title,'ko'):productSort==='newest'?Date.parse(b.start)-Date.parse(a.start):productSort==='followers'?followers(b)-followers(a):part(a)-part(b)||(productSort==='cost'?costRank(a)-costRank(b):productSort==='smart'?smartOrder(a,b):productSort==='facts'?smart(a)-smart(b):0)||time(a)-time(b))||a.title.localeCompare(b.title,'ko')||productKey(a).localeCompare(productKey(b)));
}
const attrsFor=e=>`data-ig="${esc(e.ig)}" data-id="${esc(e.id)}"${e.rcPick!==undefined?' data-pick="'+e.rcPick+'"':''}`;
const productImage=(e,isBig=false,opt)=>{const id=imageKey(e,opt),src=photo(id),alt=esc(opt?.name||e.title);if(!src)return `<span class="prNoImage t${cats.indexOf(e.category)}">${icon(e.category,33)}<small>${esc(e.category)}</small></span>`;
 const tag=`<img class="prPhoto" width="448" height="448" src="${esc(src)}"${photoAttrs(id,isBig)} alt="${alt}" decoding="async" loading="${isBig?'eager':'lazy'}"${isBig?' fetchpriority="high"':''}>`;
 return isBig?btn('imageOpen',tag+'<span class="expandMark" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M10 7v6M7 10h6"/></svg></span>','prEnlarge','aria-label="'+alt+' 사진 크게 보기" data-photo="'+esc(id)+'"'):tag;
};
const pictureBox=$('#pictureBox'),frame=$('#pictureFrame');
function closePicture(){if(pictureBox.open)pictureBox.close();frame.querySelector('button').replaceChildren()}
function zoomPicture(active){const b=frame.querySelector('button');b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'사진 축소':'사진 확대');frame.classList.toggle('zoomed',active);frame.scrollLeft=Math.max(0,(frame.scrollWidth-frame.clientWidth)/2);frame.scrollTop=Math.max(0,(frame.scrollHeight-frame.clientHeight)/2)}
function openPicture(button){const img=button.querySelector('img');const id=button.dataset.photo;if(!img||!photo(id))return;$('#pictureName').textContent=img.alt;const large=img.cloneNode();large.removeAttribute('width');large.removeAttribute('height');frame.querySelector('button').replaceChildren(large);pictureBox.showModal();zoomPicture(false)}
pictureBox.addEventListener('cancel',e=>{e.preventDefault();closePicture()});pictureBox.addEventListener('click',e=>{if(e.target===pictureBox||e.target===frame)closePicture()});
const addProductButton=(e,option)=>{const selected=productPins.has(productKey(e)),saveName=option&&!option.ref?(option.card||option.name):e.title;return btn('keepProduct',icon('bookmark',21,selected),'prPin'+(selected?' set':''),`${attrsFor(e)} aria-label="${esc(saveName)} ${variants(e).length>1?'공구 회차':'제품'} ${selected?'저장 해제':'저장'}" aria-pressed="${selected}"`)};
function productLenses(){const host=$('#lens');const num=rows.filter(e=>record(e)).length;const n=rows.filter(e=>productPins.has(productKey(e))).length;
 host.innerHTML=`<div class="prSwitch" role="group" aria-label="목록 기준">${[['goods',view==='saved'?'저장한 제품 '+n:'제품별'],['people',view==='saved'?'저장한 진행자 '+saved.size:'진행자별'],...(view==='browse'&&num?[['library','성분·후기 '+num]]:[])].map(([id,label])=>btn('lens',label,lens===id?'isOn':'',`data-lens="${id}" aria-pressed="${id===lens}"`)).join('')}</div>${view==='browse'?btn('directory',`진행자 ${allNew.length}명 `+icon('right',14),'prDirectory'):''}`;
 $('#q').placeholder=isGoods()?'제품명, 성분, 진행자 검색':'진행자, 아이디, 상품 검색';$('#q').setAttribute('aria-label',$('#q').placeholder);
}
function goodsHero(host){const a=productSet(),lib=inLibrary();let copy=view==='saved'?'저장한 제품':lib?'성분과 후기 모아보기':{live:'지금 열린 공구',next:'곧 열리는 공구',past:'종료된 공구',closing:'오늘 마감하는 공구'}[mode];
 const hint=lib?'진행 중과 오픈 예정 등 전체 일정에서 제품 정보를 확인한 공구를 모았어요.':view==='saved'?'이 기기에 저장한 제품이에요.':`${full(today())} ${dow(today())}요일 · ${new Set(a.map(e=>e.ig)).size}명의 진행자`;
 host.innerHTML=`<div class="prTitle"><div><h1>${copy} <em>${a.length}건</em></h1><p>${esc(hint)}</p></div>${view==='saved'?btn('costTool',amtIcon('math',16)+' 가격 기록 '+priceRecords().length,'prHow'):btn('prHow',icon('info',16)+' 제품 기준','prHow')}</div>`;
}
function goodsControls(){const browse=view==='browse'&&!inLibrary(),cal=view==='cal',menu=[['live','진행 중'],['closing','오늘 마감'],['next','오픈 예정'],['past','종료']];
 const src=productSet(mode,'all'),hasPrice=pickWindow()&&src.some(e=>matchesInfo(e,'picks')),hasQuality=pickWindow()&&src.some(e=>matchesInfo(e,'quality')||variants(e).some(v=>qualityFor(e,v))),hasPicks=hasQuality||hasPrice;
 const opts=[['smart',hasPicks?'추천순':'제품 정보순'],...(hasPicks?[['facts','제품 정보순']]:[]),['time',mode==='next'&&!inLibrary()?'오픈 빠른순':mode==='past'&&!inLibrary()?'최근 마감순':'일정순'],['newest','최근 오픈순'],['alpha','제품명순'],['followers','팔로워순']];
 if(browse&&['live','closing'].includes(mode))opts.push(['cost','비교 우선'],['total','총액 낮은순'],['match','가격 비교'],['priced','공구가 확인']);
 const shownSort=productSort==='smart'&&['match','priced'].includes(infoMode)?infoMode:productSort==='facts'&&!hasPicks?'smart':productSort;
 $('#tabs').innerHTML=`<div class="tabs">${browse?menu.map(([m,n])=>btn('mode',n+'<span>'+productSet(m).length+'</span>',m===mode?'on':'',`data-mode="${m}" aria-pressed="${m===mode}"`)).join(''):`<h2>${cal?full(selected)+' ('+dow(selected)+')':inLibrary()?'전체 일정':'제품 목록'} <span>${productSet().length}건</span></h2>`}</div>${scalePicker()}<label class="sort">${icon('sort',16)}<select id="prodSort" aria-label="제품 정렬">${opts.map(([v,t])=>`<option value="${v}" ${v===shownSort?'selected':''}>${t}</option>`).join('')}</select>${icon('down',15)}</label>`;
 const ids=priceFilters.filter(([id])=>!['match','priced'].includes(id)||id===infoMode);if(pickWindow()){ids.splice(1,0,['editorial','공구온 평가'],['metrics','지표 확인'],['picks','가격 추천'],['quality','제품력 추천'])}$('#infoChips').classList.toggle('hasPicks',pickWindow());$('#infoChips').hidden=false;$('#infoChips').innerHTML=ids.map(([id,n])=>{const matching=src.filter(e=>matchesInfo(e,id)),c=['metrics','picks','quality','editorial'].includes(id)?new Set(matching.map(productKey)).size:matching.length;return btn('infoFilter',n+' <b>'+c+'</b>',infoMode===id?'pick':'',`data-kind="${id}" aria-pressed="${infoMode===id}"`)}).join('');
}
function productItem(e,index){const all=variants(e),sel=selectVariant(e),v=all[sel],rate=!v?.ref&&v?.reviews?.find(r=>r.score&&r.kind==='외부');const line=v?.ing?.highlights?.join(' · ')||v?.spec||'';
 const badge=v?.ing?.label||'';const name=v&&!v.ref?(v.card||v.name):e.title;
 const pick=visiblePick(e),selected=visibleQuality(e);
 const marker=verdict(e,v)||selected||pick?'<span class="jnSmall">'+(verdict(e,v)?'제품력 추천':selected?'사용 후기':'가격 추천')+'</span>':'';
 const showPrice=cardPrice(e,v);
 const spoken=(infoMode==='editorial'?esc(opinion(e,v)?.headline?.join(' '))+' ':'')+(verdict(e,v)?'제품력 추천 ':selected?'사용 후기 ':pick?'가격 추천 ':'')+esc(name)+' 제품 정보 보기'+(measured(e,v)?' · '+esc(measured(e,v).brief):'');
 return `<article class="prCard${all.length?' hasFacts':''}${imageKey(e,v)?' illustrated':' noPhoto'}">${btn('goods',`<span class="prVisual">${productImage(e,false,v)}${marker}</span><span class="prIntro"><span class="prMeta">${deadline(e)}<small>${v?.ref?'참고 제품':!v&&photoEntry(e)?.sample?'대표 사진':esc(e.category)}</small></span><strong>${esc(name)}</strong>${pick?showPrice:''}<span class="prDate">${when(e)}</span>${pick?'':showPrice}${mqShort(e,v,!!pick)}${v?`<span class="prModel">${esc(v.size)}${all.length>1&&e.rcPick===undefined?' · '+all.length+'종 보기':''}</span>`:''}${rate?`<span class="prRating">${starSvg()}<b>${rate.score}</b><small>${esc(rate.name)} · ${rate.n.toLocaleString('ko-KR')}건</small></span>`:''}</span>`,'prOpen',`${attrsFor(e)} aria-label="${spoken}"`)}${addProductButton(e)}${line?`<p class="prLine">${badge?`<b>${esc(badge)}${v.ref?' · 참고':''}</b>`:''}<span>${esc(line)}</span></p>`:''}<div class="prBottom">${btn('detail',avatar(e)+`<span>${esc(e.name)}</span>`,'prOwner',`data-ig="${e.ig}" aria-label="${esc(e.name)} 진행자 보기"`)}${btn('goods',(opinion(e,v)?'공구온 평가':!e.manual&&current(e)==='live'?'살 때 볼 점':measured(e,v)?'지표 보기':selected?'사용 후기':pick?'가격 근거':check(e,v)&&priceView()?'판매 조건':badge&&extraReview(v)?'성분·평가':badge?'성분 보기':v?'평가 보기':'확인 기준')+icon('right',14),'prDetail',attrsFor(e))}</div></article>`;
}
function selectVariant(e){if(view==='saved'&&!search&&infoMode==='all'&&pickSaved(e)>=0)return pickSaved(e);return Math.max(0,bestVariant(e,search,infoMode))}
function starSvg(){return '<svg class="rateStar" aria-label="별점" viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 1.5 15.2 8l7.2 1-5.2 5.1 1.2 7.2-6.4-3.4-6.4 3.4 1.2-7.2L1.6 9l7.2-1Z"/></svg>'}
function goodsResults(){const list=productSet(),isFiltered=search||category||minFollowers||infoMode!=='all';
 const bar=isFiltered?`<div class="prSummary">${search?'<b>‘'+esc(search)+'’</b> ':''}${esc(category)} ${list.length}건 ${btn('clear','초기화 '+icon('close',13),'reset')}</div>`:'';
 const no=infoMode==='editorial'?['지금 볼 수 있는 편집 의견이 없어요','이 조건의 공구는 최신 원문을 확인한 뒤 의견을 올려요. 각 상세에서 구매 체크를 볼 수 있어요.','clear','전체 보기']:infoMode==='metrics'?['확인한 지표가 없어요','상품 상세에서 이 품목에 맞는 비교 기준을 먼저 볼 수 있어요.','clear','전체 보기']:infoMode==='quality'?['시험에서 우위가 확인된 제품이 없어요','선택한 공구 중 같은 모델의 독립 비교시험으로 우위를 확인한 제품이 없어요. 지표 확인에서 공개 수치와 한계를 볼 수 있어요.','clear','전체 보기']:infoMode==='picks'?['가격 기준을 통과한 공구가 없어요','같은 제품의 공구가와 공식몰 가격을 대조한 단품만 소개해요.','clear','전체 보기']:isFiltered?['일치하는 제품이 없어요','다른 상태 탭을 보거나 조건을 지워 보세요. 성분 검색은 등록한 표기만 찾습니다.','clear','조건 지우기']:view==='saved'?['아직 저장한 제품이 없어요','관심 있는 제품의 북마크를 누르면 여기서 볼 수 있어요.','home','제품 둘러보기']:['표시할 제품이 없어요','다른 날짜나 일정을 선택해 보세요.','home','지금 열린 공구'];
 $('#results').innerHTML=bar+(list.length?`<div class="prGrid">${productGrid(list)}</div>`:`<div class="empty">${icon('search',34)}<h2>${no[0]}</h2><p>${no[1]}</p>${btn(no[2],no[3],'primary')}</div>`);

}
function infoHelp(){modal('제품 정보 기준',`<div class="infoGuide">${mqCriteria()}<h3>사용 후기는 어떻게 고르나요?</h3><p>후기는 사용상의 장점과 불편을 소개하는 글이에요. 제품력 추천과는 구별합니다.</p>${confirmRules()}<p>${ruleNote}</p><h3>가격 추천은 어떤 기준인가요?</h3><p>판매 중인 공구와 공식몰에서 같은 본품 1개를 살 수 있는지 확인해요. 기본 배송비를 각각 더해 공식몰보다 5,000원 이상이면서 10% 이상 저렴해야 추천합니다. 가격이나 구성이 불분명한 상품은 제외해요.</p><p>가격 추천은 절약액이 큰 순서로, 같으면 절약률이 높은 순서와 마감이 빠른 순서로 보여줘요. 한 공구에 여러 제품이 있으면 가격 추천에 해당하는 제품을 각각 보여줍니다. 위쪽 건수는 공구 회차 기준입니다. 광고비나 팔로워 수, 판매처의 혼합 평점은 순위에 반영하지 않아요.</p><p>가격 확인 뒤 최대 96시간 또는 판매 마감 중 더 이른 시점에 추천을 내립니다. 실시간 재고나 온라인 최저가를 뜻하지 않아요.</p><h3>공구가와 일반몰의 비교 기준</h3><p>판매자·회차·제품과 옵션을 확인한 경우만 표시합니다. 동일한 수량에 기본 배송비를 더하고, 일반몰 총액에서 공구 총액을 빼 차이를 구합니다. 비율의 기준은 일반몰 총액입니다. 소비자가나 품절 가격을 비교가로 쓰지 않으며 온라인 최저가나 결제 금액을 보장하지 않습니다.</p><h3>언제 바뀌나요?</h3><p>가격은 표기된 시점에 직접 확인한 기록입니다. 실시간 조회가 아니며 판매가, 배송지, 쿠폰과 재고에 따라 달라질 수 있습니다. 만료한 회차의 가격은 진행 중인 가격에 섞지 않습니다.</p><h3>광고와 판매 주체</h3><p>현재 유료 노출과 제휴 수수료는 없습니다. 구매·배송·환불은 각 판매처에서 진행합니다. 검색이나 필터 결과에 참고 제품의 평점·성분을 확정 자료로 포함하지 않습니다.</p><h3>목록과 정렬</h3><p>제품 정보순은 자료와 사진이 있는 제품을 먼저 보여줍니다. 기본 목록은 공구 회차별로 표시합니다. 제품 정렬에서 가격 비교 또는 공구가 확인을 고르면 확인된 제품을 따로 볼 수 있어요. 총액 낮은순은 첫 구성의 배송비 포함 금액 기준입니다.</p><h3>사진과 실제 구성</h3><p>판매자가 공개한 대표 사진과 제품별 사진을 사용합니다. 여러 옵션 중 하나만 보이거나 실제 패키지와 다를 수 있습니다. 사진을 누르면 크게 볼 수 있어요.</p><h3>전성분과 원재료</h3><p>전성분과 일부만 공개된 주요성분을 구분합니다. ‘참고’는 공구 옵션과 동일한지 확인되지 않은 제품입니다. 검색 결과에 없다고 해당 성분이 없다는 뜻은 아닙니다. 알레르기나 민감한 성분은 실제 포장 표시와 판매처에 확인하세요.</p><h3>다른 곳의 평가</h3><p>외부 쇼핑몰과 리뷰 사이트, 공식몰과 공구 판매처를 구분합니다. 매체의 의견은 구매자 평균이 아닙니다. 평가 수는 판매처마다 따로 보며 합산하지 않습니다. 후기에는 대가성 글도 포함될 수 있습니다.</p><h3>언제 확인했나요?</h3><p>판매 일정은 4시간마다 확인하도록 설정되어 있습니다. 별점·성분·후기는 해당 제품에 적힌 확인일 기준이며 실시간으로 바뀌지 않습니다. 새 일정의 자료를 확인하지 못했다면 검색과 공지 링크를 제공합니다.</p></div>`,'productSheet')}

const recordLink=(url,label,cls='prSource')=>external(url,esc(label)+icon('out',13),cls);
function labelSection(v){const t=v?.ing;if(!t)return '';
 return `<section class="prFacts" id="labelFacts"><div class="prBlockTitle"><h3>${esc(t.label)}</h3>${recordLink(t.url,t.name)}</div><div class="prTags">${t.highlights.map(h=>`<span>${esc(h)}</span>`).join('')}</div>${t.label==='원재료'?`<p class="prFoodText">${esc(t.text)}</p>`:`<details class="prIngs"><summary>${esc(t.label)} 전체 보기 ${icon('down',16)}</summary><label class="prFind">${icon('search',16)}<input id="ingQuery" autocomplete="off" aria-label="성분표에서 찾기" placeholder="성분표에서 찾기" maxlength="65" type="search"></label><p class="prFound" role="status"></p><p class="prIngText">${esc(t.text)}</p></details>`}<p class="prSmall">실제 포장의 최신 표시를 우선하세요. 검색되지 않아도 무첨가를 뜻하지 않습니다.</p></section>`;
}
function reviewLine(r){return external(r.url,`<span><b>${esc(r.name)}</b>${r.scope?`<small>${esc(r.scope)}</small>`:''}</span><span class="prScore">${r.score?starSvg()+'<strong>'+r.score+'</strong><small>/ 5</small>':''}${r.n?`<em>${r.n.toLocaleString('ko-KR')}건</em>`:r.kind==='매체'?'매체 의견':'후기 보기'}${icon('out',13)}</span>`,'prReview',`${r.name} ${r.scope||''} ${r.score?`${r.score}점 `:''}${r.n?r.n+'건 ':''}원문 열기`)}
function reviewsSection(v){if(!v)return '';if(v.ref)return `<section class="prFacts" id="reviewFacts"><h3>참고 제품</h3><p class="prSmall">공구 구성과의 일치가 확인되지 않아 별점은 표시하지 않습니다.</p>${v.reviews.map(x=>recordLink(x.url,x.name+' 참고 원문')).join(' ')}</section>`;const outside=v.reviews.filter(r=>['외부','매체'].includes(r.kind)),own=v.reviews.filter(r=>!outside.includes(r));
 return `<section class="prFacts" id="reviewFacts"><div class="prBlockTitle"><h3>다른 곳의 평가</h3></div>${outside.length?outside.map(reviewLine).join(''):'<p class="prSmall">같은 제품의 외부 평점과 평가 수를 함께 확인하지 못했어요.</p>'}${own.length?`<h4 class="prSub">${cost.catalog[v.picture]?.unconfirmed?'참고용 공식몰':own[0].kind==='판매처'?'공구 판매처':'브랜드 공식몰'} 후기</h4>${own.map(r=>cost.catalog[v.picture]?.unconfirmed?reviewLine({...r,scope:'공구와 처방 일치 미확인 · 점수 제외',score:null,n:null}):/여러 옵션 합산|이전 회차/.test(r.scope||'')?reviewLine({...r,scope:'여러 제품·회차가 섞인 게시판 · 제품별 평점 제외',score:null,n:null}):reviewLine(r)).join('')}`:''}${v.compare?`<aside class="prCompare"><b>${esc(v.compare.title)}</b><p>${esc(v.compare.note)}</p>${recordLink(v.compare.url,v.compare.source)}</aside>`:''}${v.pros?`<div class="prVoices"><div><b>좋았던 점</b><p>${esc(v.pros)}</p></div>${v.cons?`<div><b>아쉬운 점</b><p>${esc(v.cons)}</p></div>`:''}${v.via?recordLink(v.via,v.opinion):`<small>${esc(v.opinion)}</small>`}</div>`:''}<p class="prSmall">사이트별 후기에는 체험단·협찬이 포함될 수 있습니다. 평가 수가 적거나 옵션이 다른 경우 해석에 주의하세요.</p></section>`;
}
function researchTools(e,v){if(e.manual)return '';const product=(v?.name||e.title).replace(/\s*\d+차(?:공구)?\s*$/,'').trim();const term=q=>encodeURIComponent(product+' '+q);const offers=[['네이버 쇼핑','https://search.shopping.naver.com/search/all?query='+encodeURIComponent(product)],['사용 후기','https://search.naver.com/search.naver?query='+term('사용 후기')]];if(!v?.ing&&['식품','뷰티','건강','육아','반려동물'].includes(e.category)){const what=e.category==='뷰티'?'전성분':e.category==='육아'?'상품정보':'원재료';offers.push([what,'https://www.google.com/search?q='+term(what)])}
 return `<section class="prFacts prLookup"><h3>${v?'더 찾아보기':'제품 정보 찾아보기'}</h3>${v?'':`<p>이 제품의 ${e.category==='뷰티'?'전성분과 ':['식품','건강'].includes(e.category)?'원재료와 ':''}외부 평가는 아직 등록되지 않았어요. 판매자 공지에서 모델과 구성을 먼저 확인해 주세요.</p>`}<div class="prLinks">${offers.map(([s,u])=>recordLink(u,s+' 검색','prLookupLink')).join('')}${!v?btnCalc('prLookupLink','가격 계산기'):''}</div><p class="prSmall">검색 결과에는 다른 옵션이나 광고도 포함될 수 있어요.</p></section>`;
}
function quickFacts(v,e){const r=!v.ref&&v.reviews.find(x=>x.kind==='외부'&&x.score);return '<div class="prQuick">'+(v.ing?btn('jumpLabel',esc(v.ing.label)+icon('down',15),'prJump'):'')+(r?btn('jumpReviews',starSvg()+r.score+' · '+esc(r.name)+' '+r.n.toLocaleString('ko-KR')+'건 '+icon('down',14),'prJump scoreJump'):v.reviews.length?btn('jumpReviews','후기 보기'+icon('down',14),'prJump'):'')+(check(e,v)?btn('jumpPrice',activePrice(e,v)?'가격 비교':'공구가', 'prJump scoreJump'):btnCalc('prJump scoreJump','직접 계산'))+'</div>'}
// Product detail cover. Price, a purchase opinion and an independent test stay separate.
const desk=window.ON_EDITORIAL;
function opinion(e,v){
 const a=check(e,v),price=a?.pick&&!pickFor(e,v)?null:a;
 return desk?.lookup(e,v,now,measured(e,v),price,qualityFor(e,v))||null;
}
function edWave(top,words){
 const tag=top?'edStatement':'edLabel',route=top?'M-6,46 C62,88 119,-16 210,34':'M-4,30 C61,75 121,-13 204,32';
 return `<svg class="${tag}" viewBox="${top?'-11 0 227 85':'-12 -2 224 72'}" aria-hidden="true" focusable="false"><defs><path id="${tag}Curve" d="${route}"/></defs><use href="#${tag}Curve" fill="none" stroke="currentColor" stroke-width="${top?36:33}"/><text fill="white" text-anchor="middle" dy="${top?'5.6':'6.1'}" font-size="${top?'17.2':'18.5'}" font-weight="690" letter-spacing="${top?'-.3':'.7'}"><textPath href="#${tag}Curve" startOffset="50%">${esc(words)}</textPath></text></svg>`;
}
const edSprig=`<svg class="edSprig" aria-hidden="true" viewBox="0 0 125 166" fill="currentColor"><path d="M10 156C31 79 73 40 119 7Q52 63 10 156"/><path d="M44 89Q21 40 59 5Q71 36 44 89M60 67Q55 24 92 1Q93 37 60 67M78 49Q97 31 122 43Q109 62 78 49M55 77Q108 49 124 82Q98 92 55 77M27 120Q-8 68 23 46Q42 79 27 120M38 104Q86 77 107 114Q73 124 38 104M20 136Q67 109 87 145Q54 154 20 136"/></svg>`;
const edArrow=`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M7 6h11v11"/></svg>`;
function edArt(e){
 const drawings={
 '295277':'<path d="M27 34h47v52H27zM27 34l10-14h30l7 14M37 20V11h30v9M27 34h31l9-14M58 34v52M38 57c0-6 6-14 6-14s7 8 7 14a6.5 6.5 0 0 1-13 0Z"/><path d="M64 43h4m-4 6h4m-4 6h4M34 73h16m-13 6h10"/>',
 '289995':'<path d="M10 76h80v9H10zM20 36l17-12 14 14-19 18zM65 15l19 13-12 30-21-13zM17 39l14 22 21-18m-30 8 2 24m43-17-6 17m13-14-1 14M40 55l9 20m-9-30-10-9m15 4-10-9m29 6 9 6m-12 1 9 6"/>',
 '298435':'<path d="M49 31Q31 17 9 22v51q22-5 40 9 21-14 42-9V22q-24-5-42 9v51M17 34q12-2 23 5M17 45q12-2 23 5M17 56q12-2 23 5M58 39q10-6 24-5M58 50q10-6 24-5m-24 16q10-6 24-5M66 22v-9h12v9"/>'};
 const shape=drawings[e.id]?`<svg aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.7">${drawings[e.id]}</svg>`:icon(e.category,61);
 return `<span class="edSketch" aria-hidden="true"><i></i>${shape}<em>${esc(e.category)}</em></span>`;
}
function edCover(e,v,o,tag){
 const name=(v?.ref?'참고 제품 · ':'')+(v?.name||e.title),key=o?.illustration||imageKey(e,v),src=photo(key);
 const pic=src?`<img width="448" height="448" class="prPhoto" src="${esc(src)}"${photoAttrs(key,true)} alt="${esc(name)}" decoding="async" fetchpriority="high">`:'';
 const layer=`<span class="edFrame">${pic||edArt(e)}${src?`<span class="edZoom">${edArrow}</span>`:''}</span>${edWave(false,tag)}`;
 return `<div class="edStage"><div class="edFan">${src?('<span aria-hidden="true" class="edPrint"><img src="'+esc(src)+'" alt=""></span>').repeat(2):''}${src?btn('imageOpen',layer,'edEnlarge',`data-photo="${esc(key)}" aria-label="${esc(name)} 사진 크게 보기"`):`<span class="edEnlarge">${layer}</span>`}</div></div>`;
}
function edIntro(e,v,options){
 const name=v?.ref?e.title:v?.card||v?.name||e.title;
 return `<div class="edIntro"><div class="edProduct"><div><span class="edMeta">${deadline(e)}<span>${esc(e.category)}</span><span>${when(e,true)}</span></span><h2>${esc(name)}</h2></div>${addProductButton(e,v)}</div>${options}</div>`;
}
function edSourceList(e,v,o,tip){
 const p=measured(e,v),price=check(e,v),j=qualityFor(e,v);const sources=[];
 if(tip?.noticeSource)sources.push(['판매자의 연장 공지 · 구성과 적용 과목',tip.noticeSource]);
 if(p)sources.push(...p.sources);if(o?.ref)sources.push(...(o.notice||[]),...o.citation);
 if(price&&o?.price){sources.push(['공구 판매가',price.source]);const first=cost.breakdown(price);if(first.ref&&first.url)sources.push(['비교 판매가',first.url])}
 if(j&&o?.journal)sources.push(...j.sources.map(x=>[x.name+' 후기',x.url]));
 const distinct=sources.filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i);
 if(!distinct.length)return '';
 return `<details class="edProof"><summary><span>판단 근거 <b>${distinct.length}</b></span><span>원문 보기 ${icon('down',15)}</span></summary><div>${mqLinksHtml(distinct)}<p>${tip?.noticeSource?'판매자 공지 상단에 적힌 연장 시각을 따랐어요. 기존 구매 링크에는 이전 마감일이 남아 있어 결제 가능 여부는 다시 확인하세요. 학습 효과를 검증한 자료는 아니에요.':o?.ref?'이번 공구와 비교한 참고 자료예요. 다른 세대나 옵션의 후기는 판매 제품의 성능 근거로 쓰지 않았어요.':o?.mode==='price'?'확인 당시의 판매 조건이에요. 결제 전 구성과 배송비를 다시 확인하세요.':p?.type==='brand'?'브랜드가 공개한 시험 발췌예요. 전문을 검토한 독립 비교시험과 구분해 주세요.':p?.type==='terms'?'판매자가 안내한 구성과 조건을 검토했어요. 실제 결제 금액은 옵션과 배송지에 따라 달라져요.':'제품 표시와 판매 안내는 독립 시험의 결과가 아니에요. 아래 제품 지표에서 자료별 한계를 확인하세요.'}</p></div></details>`;
}
function edMark(t,mark){if(!mark||!t.includes(mark))return esc(t);const i=t.indexOf(mark);return esc(t.slice(0,i))+'<mark>'+esc(mark)+'</mark>'+esc(t.slice(i+mark.length))}
function edBrief(e,v){
 if(e.manual||current(e)!=='live')return '';
 const o=opinion(e,v),tip=desk?.tip(e,v,now),p=measured(e,v),g=metrics?.method(e,v,p),copy=o||tip;
 const mark=o?.label||'판단 보류',hd=copy?.headline||['지금은 구매 판단을','보류합니다.'];
 const points=copy?.points||[['왜 보류했나',v?.ref?'이번 공구의 옵션과 참고 제품이 같은지 확인하지 못했어요.':'이 회차에 유효한 제품별 평가 근거가 충분하지 않아요. 다른 회차나 비슷한 상품의 결과를 쓰지 않았어요.'],['확인할 것',g?.focus||'판매 원문에서 정확한 모델과 구성을 확인하세요.']];
 const note=tip?.noticeChecked?'판매자 공지 확인 '+prettyStamp(tip.noticeChecked)+' · 이용 조건에 관한 설명이며 학습 효과를 판정한 결과가 아니에요.':!o?'일정에 나온 품목을 기준으로 쓴 구매 전 조언이에요. 이 제품의 성능을 판정한 결과가 아니에요.':o.ref?'참고 제품과 이번 판매 옵션의 일치 여부를 확인하지 못했어요. 직접 사용한 후기가 아니에요.':o.mode==='price'?'가격과 판매 조건을 검토했어요. 직접 사용하거나 시험한 결과는 아니에요.':(p?.type==='terms'?'판매 조건을':'공개 자료를')+' 검토했어요. 직접 사용하거나 시험한 결과는 아니에요.';
 const alt=v?.ref?'참고 제품 사진':o?.id==='292615'?'간·허파 예시':o?.id==='298179'?'기획전 대표 사진':o?.id==='298091'?'일반형 사진' :o?.id==='298818'?'판매자 사진 · 4개 예시' :o?.id==='290004'?'사진 2통 · 가격 1통 기준':!v&&!o?.illustration&&photoEntry(e)?.sample?'대표 사진':'';
 const figure=o?`<div class="edStat"><strong>${esc(o.figure)}</strong><span>${esc(o.badge)}</span><small>${esc(o.basis)}</small></div>`:`<div class="edStat edHeld"><span>제품 성능 · 미확인</span></div>`;
 const proof=edSourceList(e,v,o,tip);
 return `<section class="edBrief${o?'':' edPending'}" aria-label="공구온의 냉정한 평가" data-case="${esc(o?.picture||e.id)}" data-kind="${o?.mode||'hold'}"><div class="edCover">${edSprig}${edCover(e,v,o,mark)}<div class="edTake"><span class="edSr">${esc(mark)}</span>${edWave(true,'공구온의 냉정한 평가')}<h3><span>${esc(hd[0])}</span><span>${esc(hd[1])}</span></h3>${figure}</div></div>${alt?`<div class="edCaption">${esc(alt)}</div>`:''}<dl class="edReason">${points.map(([q,a],i)=>`<div><dt><i aria-hidden="true">${i===0?'01':'02'}</i>${esc(q)}</dt><dd>${edMark(a,o?.mark)}</dd></div>`).join('')}</dl><div class="edCredit"><span>${o?'<b>공구온 편집 의견</b> · '+esc(prettyStamp(o.checked).slice(0,10).replaceAll('-','.')):'<b>공구온 구매 체크</b> · 평가 보류'}</span><p>${esc(note)}</p></div>${proof}</section>`;
}
function edFooter(e,links){return `<div class="edTools">${links}</div>`}

function showGoods(e,ix=0){if(!e)return;const rec=record(e),vs=variants(e);currentVariant=vs[ix]?ix:0;const v=vs[currentVariant];const readyDate=remote[e.ig]?.checkedAt||db.asOf;
 const picker=vs.length>1?`<div class="prOptions" aria-label="구성별 제품 정보">${vs.map((x,i)=>btn('option',esc(x.short||x.size)+(x.ref&&!x.short?.includes('참고')?' · 참고':''),i===currentVariant?'pick':'',`data-idx="${i}" aria-pressed="${i===currentVariant}"`)).join('')}</div>`:'';
 const marketing=`<div class="prHead"><div class="prHeading${imageKey(e,v)?' withPhoto':''}">${productImage(e,true,v)}<div><span class="prMeta">${deadline(e)}<small>${esc(e.category)}</small></span><h2>${esc(v?.card||v?.name||e.title)}</h2><p>${when(e,true)}</p></div>${addProductButton(e)}</div>${!v&&photoEntry(e)?.sample?'<p class="sampleHint">대표 사진 · 실제 구성은 판매자 공지를 확인하세요.</p>':''}<div class="prHeadLinks">${btn('detail',avatar(e)+`<span>${esc(e.name)}</span>`+icon('right',14),'prOwner',`data-ig="${e.ig}" aria-label="${esc(e.name)} 진행자 보기"`)}${!e.manual?btn('share',icon('share',16)+' 공유','prDo',attrsFor(e)):btn('edit','수정','prDo',attrsFor(e))}${current(e)!=='past'?btn('ics',icon('calendar',16)+' 일정 저장','prDo',attrsFor(e)):''}</div></div>`;
 const liveEditorial=!e.manual&&current(e)==='live'&&!!desk;
 const cover=liveEditorial?edIntro(e,v,picker)+edBrief(e,v)+edFooter(e,`<div class="prHeadLinks">${btn('detail',avatar(e)+`<span>${esc(e.name)}</span>`+icon('right',14),'prOwner',`data-ig="${e.ig}" aria-label="${esc(e.name)} 진행자 보기"`)}${!e.manual?btn('share',icon('share',16)+' 공유','prDo',attrsFor(e)):btn('edit','수정','prDo',attrsFor(e))}${current(e)!=='past'?btn('ics',icon('calendar',16)+' 일정 저장','prDo',attrsFor(e)):''}</div>`):marketing;
 const body=v?`<div class="prModelBlock">${liveEditorial?'':picker}${liveEditorial?quickFacts(v,e):''}${mqDetail(e,v)}${journalDetail(e,v)}${pickReason(e,v)}${liveEditorial?'':quickFacts(v,e)}${v.ref?'<span class="prRef">참고 제품 · 공구 옵션 일치 미확인</span>':''}${v.card&&v.card!==v.name?`<h3>${esc(v.name)}</h3>`:''}<p class="prSize">${esc(v.size)}${v.productUrl?recordLink(v.productUrl,v.ref?'참고 제품 원문':'제품 원문'):''}</p>${v.spec?`<p class="prSpec">${esc(v.spec)} ${v.specLink?recordLink(v.specLink,'제품 사양'):''}</p>`:''}${v.note?`<p class="prCaution">${esc(v.note)}</p>`:''}<p class="prStamped">제품 정보 확인 ${esc(rec.date.replaceAll('-','.'))} · 실시간 수치 아님</p>${priceDetail(e,v)}</div>${labelSection(v)}${reviewsSection(v)}`:mqDetail(e,v);
 modal('제품 상세',cover+body+researchTools(e,v)+`<div class="prEnd">${v&&v.name!==e.title?'공구명 · '+esc(e.title)+'<br>':''}${e.manual?'이 기기에 직접 등록한 일정입니다.':'공개 일정 확인 '+prettyStamp(readyDate)+' · 한국 시간'}<br>공구 구성과 재고는 판매자 원문을 확인해 주세요.</div><div class="prCta">${external(official(e.ig),icon('instagram',18)+' 인스타그램','prSocial')}${external(check(e,v)?.source||e.url,(check(e,v)?'공구 판매처 보기 ':'판매자 공지 보기 ')+icon('out',16),'prSales')}</div>`,'productSheet');
 itemOpen=productKey(e);activePerson='';if(!e.manual&&location.hash.startsWith('#p/')){const link=deepLink(e.ig,e.id,currentVariant);if(link!==location.href)history.replaceState(history.state,'',link)}const q=$('#ingQuery');if(q){q.oninput=()=>{const t=v.ing.text,s=q.value.trim(),el=sheet.querySelector('.prIngText');const msg=sheet.querySelector('.prFound');el.textContent='';if(!s){el.textContent=t;msg.textContent='';return}let p=0,n=0,atIndex;while((atIndex=t.toLowerCase().indexOf(s.toLowerCase(),p))!==-1){el.append(t.slice(p,atIndex));const mark=document.createElement('mark');mark.textContent=t.slice(atIndex,atIndex+s.length);el.append(mark);p=atIndex+s.length;n++}el.append(t.slice(p));msg.textContent=n?'표기 '+n+'곳을 찾았어요.':'일치하는 표기가 없어요. 무첨가를 뜻하지 않으니 원문도 확인해 주세요.'};if(search&&v.ing.text.toLowerCase().includes(search.toLowerCase())){sheet.querySelector('.prIngs').open=true;q.value=search;q.oninput()}}
}
function openGoods(e,forced){if(!e)return;if(!e.manual){const link=deepLink(e.ig,e.id);if(!location.hash.startsWith('#p/'))history.pushState({gongguonDetail:true},'',link);else history.replaceState(history.state,'',link);openedByUs=!!history.state?.gongguonDetail}showGoods(e,forced??selectVariant(e))}
function updateProductSheet(){if(!itemOpen||!sheet.open||sheet.className!=='productSheet')return;const e=rows.find(r=>productKey(r)===itemOpen);if(!e){if(location.hash.startsWith('#p/'))openHash(false);else dismiss();return}const p=sheet.scrollTop,kept=['.jnCriteria','.jnSources','.edProof','.mqFold:first-of-type','.mqFold:last-of-type'].filter(sel=>sheet.querySelector(sel)?.open),wasPriceOpen=$('#priceDetail')?.open,expanded=sheet.querySelector('.prIngs')?.open,query=$('#ingQuery')?.value||'',foc=$('#ingQuery')&&document.activeElement===$('#ingQuery');showGoods(e,currentVariant);for(const sel of kept){const el=sheet.querySelector(sel);if(el)el.open=true}if(wasPriceOpen&&$('#priceDetail'))$('#priceDetail').open=true;if(expanded&&$('#ingQuery')){sheet.querySelector('.prIngs').open=true;$('#ingQuery').value=query;$('#ingQuery').oninput();if(foc)$('#ingQuery').focus({preventScroll:true})}sheet.scrollTop=p}
function pinProduct(e,forced){if(!e)return;const id=productKey(e),had=productPins.has(id),v=variants(e)[forced??(itemOpen===id?currentVariant:selectVariant(e))];if(had){productPins.delete(id);savedChoices.delete(id)}else{productPins.add(id);if(v?.picture)savedChoices.set(id,v.picture)}const success=saveLocal();nav();productLenses();hero();filters();results();if(itemOpen===id){const b=sheet.querySelector('.prPin');if(b)b.outerHTML=addProductButton(e,variants(e)[currentVariant])}if(success)say(had?'저장한 제품에서 뺐어요.':'제품을 저장했어요.')}


// Price views do not infer a price from a title, photograph, list price or another event.
const cost=window.COST_BOOK, check=(e,v)=>cost.lookup(e,v,now);
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const pct=n=>(Math.abs(n)<.05&&n!==0?'0.1% 미만':Math.abs(n).toFixed(1).replace(/\.0$/,'')+'%');
const deltaText=(d,per='')=>Math.abs(d.delta)<0.000001?'같은 가격':per+(Math.abs(d.delta)<1?'1원 미만':won(Math.abs(d.delta)))+(d.delta>0?' 절약':' 더 비쌈');
const priceView=()=>infoMode==='match'||infoMode==='priced'||productSort==='total'||productSort==='cost';
const firstPrice=(e,v)=>cost.breakdown(check(e,v));
const amtIcon=(k='math',n=18)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k==='math'?'<rect x="4.5" y="2.75" width="15" height="18.5" rx="3"/><path d="M8 7h8M8.4 11.3h.1m3.45 0h.1m3.45 0h.1M8.4 14.3h.1m3.45 0h.1m3.45 0h.1M8.4 17.3h.1m3.45 0h.1m3.45 0h.1"/>':k==='left'?'<path d="m15 5-7 7 7 7"/>':k==='check'?'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>':'<path d="m9 5 7 7-7 7"/>'}</svg>`;
const priceFilters=[['all','전체'],['match','가격 비교'],['priced','공구가 확인'],['full','전성분'],['food','원재료'],['rated','외부 평가']];
const btnCalc=(cls='rcCalc',txt='가격 계산기')=>btn('costTool',amtIcon()+txt,cls);
const activePrice=(e,v)=>!!firstPrice(e,v)?.ref;
const priceRank=e=>{const d=firstPrice(e,variants(e)[selectVariant(e)]);return d?.ref?0:d?1:2};
const priceValue=e=>firstPrice(e,variants(e)[selectVariant(e)])?.sum??Number.MAX_SAFE_INTEGER;
const groupSizes=new Map();
const chooseEnd=(p,i)=>p.lines[i]?i:0;
const sizeButtons=(p,i,what)=>p.lines.length<2?`<span class="rcSingle">${esc(cost.breakdown(p,0).label)} 기준</span>`:`<div class="rcQty" role="group" aria-label="구매 수량">${p.lines.map((a,j)=>btn(what,esc(cost.breakdown(p,j).label),i===j?'sel':'',`data-num="${j}" aria-pressed="${i===j}"`)).join('')}</div>`;
function priceSummary(e,v){const p=check(e,v);if(!p)return '';const r=cost.breakdown(p,chooseEnd(p,groupSizes.get(v.picture)||0));return `<span>배송비 포함 ${esc(r.label)} <b>${won(r.sum)}</b></span>${r.ref?`<em>${deltaText(r.ref)}</em>`:'<em>공구가만 확인</em>'}${icon('down',16)}`}
function priceDetail(e,v){const p=check(e,v);if(!p){const raw=cost.identify(e,v);if(raw&&Date.parse(cost.closing(raw))<=now)return `<div class="prQuick rcPast">${btn('priceArchive','지난 공구 가격 '+icon('right',15),'prJump scoreJump')}</div>`;return ''}
 return `<details id="priceDetail" class="priceFold"${priceView()?' open':''}><summary>${priceSummary(e,v)}</summary>${dealPanel(e,v)}</details>`}
// These are clipping outlines for the existing product photographs, not substitute pack shots.
const pickCrops={
 picharuni:['241 280 290 680','M244 358Q237 335 250 334L397 312Q427 303 451 285Q477 276 493 303Q497 310 493 353L494 450L500 523Q504 559 516 578L514 634Q507 683 522 710L519 780L523 863L526 946L520 960H365Q378 931 360 895Q342 855 344 802L302 605Q279 550 275 470Q255 393 244 358Z'],
 pic11:['245 70 155 520','M251 79Q253 72 321 72Q389 72 393 79L395 250L397 253L398 568Q396 585 324 586Q249 585 248 571L249 254L251 250Z'],
 prod291115c:['54 42 350 382','M80 153C84 108 91 77 134 60C236 18 417 90 395 181L387 214Q381 238 367 246C388 406 174 486 84 346C51 295 55 230 86 184Q79 170 80 153Z'],
 prod291115:['93 12 251 375','M96 66Q109 44 171 25Q208 13 216 15L342 330Q341 338 290 358Q239 381 220 384Z']
};
function pickPicture(e,v){
 const id=v.picture,crop=pickCrops[id];if(!crop)return '<span class="whyPhoto plain">'+productImage(e,false,v)+'</span>';
 const name='cut-'+id,side=id==='pic11'?650:id==='picharuni'?960:448;
 return '<span class="whyPhoto" aria-hidden="true"><svg focusable="false" viewBox="'+crop[0]+'"><defs><clipPath id="'+name+'"><path d="'+crop[1]+'"/></clipPath></defs><foreignObject width="'+side+'" height="'+side+'" clip-path="url(#'+name+')">'+productImage(e,false,v)+'</foreignObject></svg></span>';
}
// A small editorial spread inside the existing product grid. No automatic slides or duplicated products.
const journalInk='<svg viewBox="0 0 28 24" width="25" height="23" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.8Q8 3.6 13.6 7.1L14 21Q9 17.5 2 18.3ZM14 21Q18 17.5 25.5 18V4.2L22 4.6M14 7Q16 5 21 2.2L20.5 15.3Q17 16 14 21"/><path d="M5.6 8.2Q8 8 10.7 9.4m-5.2 2q2.5 0 4.4 1.1"/></g></svg>';
const confirmRules=()=>'<ol class="jnRules"><li><b>판매 옵션부터 확인</b>진행 중인 공구의 모델과 외부 후기의 모델이 같아야 해요. 처방이나 버전이 다르거나 여러 옵션이 섞여 구별할 수 없으면 보류해요.</li><li><b>외부 후기 6건 이상</b>공구 판매처 밖에서 서로 다른 원문 출처 2곳 이상을 봐요. 협찬·체험단·판매 수수료 표시가 있거나 다른 곳에 복제된 글은 빼요.</li><li><b>반복된 강점 2가지 이상</b>강점마다 두 곳 이상에서 최소 3건씩 확인해요. 최근 1년 안의 사용 경험과 한 달 사용기도 필요해요. 단순 별점이나 할인율은 쓰지 않아요.</li><li><b>아쉬운 점까지 공개</b>낮은 평가와 사용상 제약도 확인해요. 불편한 점을 확인할 수 없거나 중대한 우려가 남으면 추천하지 않아요.</li></ol>';
const ruleNote='후기에서 확인한 사용성에 대한 편집 판단이에요. 직접 시험한 결과나 품질 보증은 아닙니다. 확인 후 96시간과 공구 마감 중 빠른 시점에 추천을 내려요.';
function featureEntry(e){
 const i=selectVariant(e),v=variants(e)[i],j=qualityFor(e,v);if(!j)return '';
 const entry={...e,rcPick:i},name=v.card||v.name;
 const scene=j.story?`<img class="jnScene" src="${esc(j.story)}" width="1128" height="752" alt="" fetchpriority="high">`:'';
 const deck=`<span class="jnSpread">${scene}<span class="jnTop">${journalInk}사용 후기<span class="jnRule"></span><span class="jnCredit">${esc(j.sources.map(x=>x.name).join('·'))} 후기 ${j.notes.length}건</span></span><span class="jnTitle">${j.headline.map(esc).join('<br>')}</span><span class="jnCopy">${esc(j.intro)}</span></span>`;
 const line=`<span class="jnCaption"><span class="jnProduct">${productImage(e,false,v)}</span><span class="jnName"><strong>${esc(name)}</strong>${mqShort(e,v)}<span>${esc(j.warning)}</span></span>${icon('right',18)}</span>`;
 const el=btn('goods',deck+line,'jnOpen',attrsFor(entry)+` aria-label="사용 후기 · ${esc(name)}. ${esc(j.intro)} ${esc(j.warning)} 사용 후기와 선정 근거 보기"`);
 return `<article class="jnStory" data-product="${esc(v.picture)}">${el}${addProductButton(entry)}</article>`;
}
function priceRow(e){
 const i=selectVariant(e),v=variants(e)[i],pick={...e,rcPick:i},d=pickFor(e,v),name=v.card||v.name;if(!d)return '';
 const a=d.p.pick,tag=d.p.store.includes('특가')?'공식몰 특가':'공식몰';
 const note=({picharuni:'한 통부터 무료배송',pic11:'공식몰 단품 특가 기준',prod291115c:'리필 제외 · 21호와 23호',prod291115:'단품 · 배송비 포함'})[v.picture]||v.size;
 const text=`<span class="jnThumb">${pickPicture(e,v)}</span><span class="jnItem"><strong>${esc(name)}</strong><small>${esc(note)}</small>${mqShort(e,v,true)}</span><span class="jnExtra"><span>${esc(e.name)} · ${fmt(e.end)} ${esc(e.end.slice(11,16))} 마감</span><span>${tag} ${won(d.r.ref.regular)}</span></span><span class="jnNum"><b>${won(d.r.sum)}</b><small>${won(d.delta)} 낮음</small></span>`;
 const label=`가격 추천 · ${esc(name)} ${esc(a.pack||'1개')} · 배송 포함 ${won(d.r.sum)}, ${tag}보다 ${won(d.delta)} 저렴. ${esc(measured(e,v)?.brief||'성능 수치 미확인')}. 비교 근거 보기`;
 return `<article class="jnRow tone-${esc(v.picture)}" data-product="${esc(v.picture)}">${btn('goods',text,'jnPriceOpen',attrsFor(pick)+` aria-label="${label}"`)}${addProductButton(pick)}</article>`;
}
function priceNotes(list){
 const items=list.flatMap(e=>variants(e).flatMap((v,i)=>{const x={...e,rcPick:i};return pickFor(x,v)&&matchesInfo(x,'picks')?[x]:[]})).sort((a,b)=>cost.compare(visiblePick(a),visiblePick(b)));
 const note=items.length>list.length?list.length+'개 공구 · '+items.length+'개 제품':'공식몰 대비';
 return `<section class="jnPrices" aria-label="가격 추천"><div class="jnHeading"><h2>가격으로 고른 공구</h2><span class="mqPriceNote">${note} · 배송비 포함</span></div>${items.map(priceRow).join('')}</section>`
}
function productGrid(list){
 if(!priority())return list.map(productItem).join('');
 const stories=[],deals=[],others=[];
 for(const e of list){if(infoMode!=='picks'&&visibleQuality(e))stories.push(e);else if(infoMode!=='quality'&&visiblePick(e))deals.push(e);else others.push(e)}
 const hasBoth=stories.length&&deals.length;
 const spread=stories.length||deals.length?`<div class="jnLayout ${hasBoth?'jnPair':''}">${stories.length?'<section class="jnFeatures" aria-label="사용 후기">'+stories.map(featureEntry).join('')+'</section>':''}${deals.length?priceNotes(deals):''}</div>`:'';
 return spread+others.map(productItem).join('');
}
function journalDetail(e,v){
 const j=qualityFor(e,v);if(!j||current(e)!=='live')return '';
 const points=j.points.map(a=>`<div class="jnPoint"><b>${esc(a.title)}</b><p>${esc(a.text)}</p></div>`).join('');
 const sources=j.sources.map(s=>{const notes=j.notes.filter(n=>n.via===s.id);return `<section class="jnOriginal"><h4>${recordLink(s.url,s.name+' · '+s.option,'jnLink')}</h4>${notes.map(n=>`<div>${n.ref===s.url?'<time>'+esc(n.date)+'</time>':recordLink(n.ref,n.date,'jnLink')}<span>${esc(n.excerpt)}</span></div>`).join('')}</section>`}).join('');
 return `<section class="jnEssay" aria-label="사용 후기 근거"><div class="jnTop">${journalInk}사용 후기<span class="jnRule"></span>${esc(j.scope)}</div><h3>${j.headline.map(esc).join(' ')}</h3>${points}<div class="jnPoint jnCaveat"><b>아쉬운 점</b><p>${esc(j.warning)} ${esc(j.limit)}</p></div><details class="jnSources"><summary>${esc(j.sources.map(x=>x.name).join(' · '))} 후기 ${j.notes.length}건과 원문${icon('down',16)}</summary><p>읽은 글을 요약했어요. ${j.notes.length}명의 서로 다른 구매자를 뜻하지 않아요. 개별 주소가 없는 후기는 상품평 탭에서 날짜로 확인하세요.</p>${sources}<p>${esc(j.reviewNote)}</p><p>${esc(j.scopeNote)}</p><p>공구 선택 옵션 · ${recordLink(j.source,j.option,'jnLink')}</p></details><details class="jnCriteria"><summary>후기 선정 기준${icon('down',16)}</summary>${confirmRules()}<p>${ruleNote}</p></details><small>${esc(prettyStamp(j.checked))} 확인 · ${fmt(stamp(journal.expiry(j)).slice(0,10))} ${esc(stamp(journal.expiry(j)).slice(11,16))}까지 표시</small></section>`;
}
function pickReason(e,v){
 const d=pickFor(e,v);if(!d||current(e)!=='live')return '';
 const {p,r}=d,a=p.pick,review=a.fitLabel==='글로우픽 후기',via=review?v.via:v.ing?.url;
 const fit=via&&a.fit?`<div class="jnFit">${recordLink(via,a.fitLabel,'jnLink')}<p>${esc(a.fit)}</p></div>`:'';
 const costLine=(href,label,x)=>external(href,`<span>${esc(label)}${icon('out',13)}</span><b>${won(x)}</b>`,'jnMoney');
 return `<section class="jnCompare" aria-label="가격 추천 근거"><div class="jnHeading"><h3>가격 추천</h3><span>${esc(a.pack||'1개')} · 기본 배송비 포함</span></div><p>${esc(a.detail)}</p><div class="jnDuo">${costLine(p.source,'공구가',r.sum)}${costLine(r.url,p.store.includes('특가')?'공식몰 특가':'공식몰',r.ref.regular)}</div><p class="jnGap">같은 구성 기준 ${won(d.delta)} 차이</p>${a.caution?`<p>${esc(a.caution)}</p>`:''}${fit}<small>${esc(prettyStamp(p.checked))} 확인 · 쿠폰 제외<br>가격만 비교했어요. 실제 가격과 재고는 판매처에서 확인하세요.</small></section>`;
}

function cardPrice(e,v){const p=check(e,v);if(!p||!priceView())return '';const r=cost.breakdown(p);return `<span class="prModel rcShownPrice"><b>${won(r.sum)}</b> · 배송비 포함${r.ref?`<br>${deltaText(r.ref)}`:''}</span>`}
function dealPanel(e,v){
 const p=check(e,v),raw=cost.identify(e,v),past=raw&&Date.parse(cost.closing(raw))<=now;
 if(!p)return '';
 const idx=chooseEnd(p,groupSizes.get(v.picture)||0),r=cost.breakdown(p,idx),q=r.q,d=r.ref;
 const match=d?`${deltaText(d)}${d.delta?' · '+pct(d.rate):''}`:'일반몰 비교가 미확인';
 const line=(name,x,y,css='')=>`<div class="rcTR ${css}"><span>${name}</span><b>${x}</b>${d?`<b>${y}</b>`:''}</div>`;
 const proof=(p.proof||[]).map((u,n)=>recordLink(u,(p.proof.length===2?(n?'일반몰':'공구')+' 고시':p.names?'공구 구성표':'제품 고시'),'rcSource')).join('');
 return `<section class="rcDealPanel" id="dealPanel"><div class="rcDPTop"><h3>${d?'같은 구성 가격 비교':'수량별 공구가'}</h3>${sizeButtons(p,idx,'pickQuantity')}</div><div class="rcDPSum" aria-live="polite"><div><span>배송비 포함 · ${esc(r.label)}</span><strong>${won(r.sum)}</strong></div><div><b>${match}</b><span>공구 개당 ${won(r.unit)}</span></div></div><div class="rcTable ${d?'':'solo'}">${line('구성','공구','일반몰','ths')}${line('상품 금액',won(r.a),d?won(r.b):'')}${line('기본 배송비',r.s?won(r.s):'무료',d?(r.h?won(r.h):'무료'):'')}${line('총액',won(r.sum),d?won(d.regular):'','sums')}${line('개당 가격',won(r.unit),d?won(d.other):'')}</div>${bundleGuide(p,r)}<div class="rcProvenance">${recordLink(p.source,'공구 판매가','rcSource')}${d?recordLink(r.url,p.store,'rcSource'):''}${proof}${p.announcement?recordLink(p.announcement,'공구 안내','rcSource'):''}</div><p class="rcInfo">${esc(p.notes)}</p><p class="rcInfo">${prettyStamp(p.checked)} 확인 · 일반 지역 단독 주문, 쿠폰·멤버십 제외. 결제 전 배송지와 실제 가격을 확인하세요.</p><div class="rcMerchant"><div><span>판매·배송·교환 문의</span>${recordLink(p.help||p.source,p.retailer,'rcSource')}</div>${btnCalc('rcCalc','조건 변경')}</div><div class="rcMeta"><span>광고·제휴 수수료 없음</span>${directFix()}</div></section>`;
}
function priceArchive(){const list=Object.values(cost.catalog).filter(p=>Date.parse(cost.closing(p))<=now).sort((a,b)=>Date.parse(cost.closing(b))-Date.parse(cost.closing(a)));modal('지난 공구 가격',`<p class="note">판매 종료 시점이 지난 공구의 확인 기록입니다. 현재 가격이나 새 회차의 가격이 아닙니다.</p>${list.map(p=>`<div class="rcHistRow"><strong>${esc(p.product)}</strong><p>${esc(p.unit)} · ${prettyStamp(p.checked)} 확인</p><p>${p.lines.map((_,i)=>{const x=cost.breakdown(p,i);return x.label+' '+won(x.sum)}).join(' / ')} · 배송비 포함</p>${recordLink(p.source,'당시 판매 링크')}</div>`).join('')||'<p class="note">아직 마감된 가격 기록이 없습니다.</p>'}`,'rcArchive')}


const calcWindow=$('#calcBox'),calcKey='gongguon.pwa.price-notes.v1';
const priceRecords=()=>{const list=readStorage(calcKey,[]);return Array.isArray(list)?list.filter(z=>z&&typeof z.name==='string'&&z.name.length<=80&&Number.isSafeInteger(z.time)&&z.time>0&&z.time<9e12&&Array.isArray(z.data)&&z.data.length===6&&cost.pair(...z.data)).slice(0,20):[]};
const validateNumber=(v,max,zero=false)=>{const a=v.trim();return /^\d+$/.test(a)&&Number(a)>=(zero?0:1)&&Number(a)<=max?Number(a):NaN};
function currentQuote(){const fields=[...calcWindow.querySelectorAll('input[data-field]')];const nums=fields.map((el,i)=>{const n=validateNumber(el.value,i%3===2?9999:999999999,i%3===1);el.setAttribute('aria-invalid',String(!!el.value&&Number.isNaN(n)));return n});return {nums,d:cost.pair(...nums)}}
function updateEstimate(){const {nums,d}=currentQuote(),result=$('#estimate');$('#saveEstimate').disabled=!d;
 const bad=calcWindow.querySelector('[aria-invalid=true]');
 if(!d){result.innerHTML=`<p>${bad?'금액은 9자리 이하의 정수, 수량은 1~9,999 사이로 입력하세요.':'두 곳의 묶음 상품가와 배송비, 총수량을 모두 입력하세요. 무료배송은 0원입니다.'}</p>`;return}
 result.innerHTML=`<div class="rcMathResult"><span>${d.same?'같은 수량 · 총액 기준':'수량이 달라 개당 가격으로 비교'}</span><strong>${deltaText(d,d.same?'':'개당 ')}${d.delta?' <small>'+pct(d.rate)+'</small>':''}</strong></div><div class="rcMathBoth"><div>공구 총액 <b>${won(d.deal)}</b><span>개당 ${won(d.one)}</span></div><div>일반몰 총액 <b>${won(d.regular)}</b><span>개당 ${won(d.other)}</span></div></div>`;
}
function showNotes(){const archive=priceRecords();$('#calcEntries').innerHTML=`<div class="rcNoteTop"><h3>내 가격 기록 <em>${archive.length}</em></h3><span>이 브라우저에 최근 20건</span></div>${archive.map((z,j)=>{const d=cost.pair(...z.data);return `<div class="rcHistRow">${btn('useEstimate',`<span>${esc(z.name)}</span><small>${prettyStamp(new Date(z.time).toISOString())} · 직접 저장</small><span>공구 ${z.data[2]}개 ${won(d.deal)} / 일반몰 ${z.data[5]}개 ${won(d.regular)}</span>`,'rcHistLabel',`data-num="${j}"`)}${btn('rmEstimate','삭제','rcRemove',`data-num="${j}" aria-label="${esc(z.name)} 기록 삭제"`)}</div>`}).join('')||'<p class="note">계산한 가격을 저장하면 다음 공구 때 다시 불러올 수 있어요.</p>'}`}
function fillEstimate(name='',entry=['',0,1,'',0,1]){const field=$('#calcName');field.value=name.slice(0,80);calcWindow.querySelectorAll('input[data-field]').forEach((el,i)=>el.value=entry[i]);$('#calcMsg').textContent='';updateEstimate();calcWindow.scrollTop=0}
function priceTool(){const e=sheet.open&&itemOpen&&rows.find(r=>productKey(r)===itemOpen),v=e?variants(e)[currentVariant]:null,p=e?check(e,v):null,r=p?cost.breakdown(p,chooseEnd(p,groupSizes.get(v.picture)||0)):null;
 const sides=['공구','일반몰'];const form=sides.map((s,j)=>`<fieldset><legend>${s}</legend>${['묶음 상품가','배송비','총수량'].map((label,i)=>`<label><span>${label}</span><span class="rcInput"><input inputmode="numeric" data-field="${j*3+i}" maxlength="${i===2?4:9}" autocomplete="off" aria-label="${s} ${label}" placeholder="${i===2?'1':i===1?'0':'상품가'}"><small>${i===2?'개':'원'}</small></span></label>`).join('')}</fieldset>`).join('');
 calcWindow.innerHTML=`<div class="sheetHead"><h2 id="calcNameTitle">가격 계산기</h2>${btn('closeTool',icon('close',22),'iconbtn','aria-label="계산기 닫기"')}</div><div class="rcPad"><p class="rcTip">같은 제품·용량끼리 비교하세요. 묶음 상품가는 할인을 적용한 전체 금액, 수량은 같은 제품의 증정분까지 포함하세요.</p><label class="rcTitleField">제품명<input id="calcName" maxlength="80" autocomplete="off" placeholder="선택 입력 · 예: 샴푸 300 mL"></label><div class="rcInputGrid">${form}</div><div id="estimate" role="status" aria-live="polite"></div><div class="rcSaveLine">${btn('wipeTool','초기화','rcClear')}${btn('saveEstimate',icon('bookmark',17)+' 가격 기록 저장','rcCta','id="saveEstimate"')}</div><div role="status" id="calcMsg"></div><p class="rcQuiet">직접 입력한 가격은 화면의 판매가를 바꾸지 않아요. 단가는 원 단위 반올림이며, 차이는 반올림 전 금액으로 계산합니다. 기록은 계정·기기 간 동기화나 일정 백업에 포함되지 않아요.</p><div id="calcEntries"></div></div>`;
 fillEstimate((e&&(v?.name||e.title)+(v?' · '+v.size:''))||'',r?[r.a,r.s,r.q,r.b??'',r.h??0,r.q]:undefined);showNotes();calcWindow.showModal();document.body.classList.add('mathOpen');
}
function writeNotes(a,msg){try{localStorage.setItem(calcKey,JSON.stringify(a));showNotes();$('#calcMsg').textContent=msg}catch{$('#calcMsg').textContent='브라우저 저장 공간을 사용할 수 없습니다.'}}
calcWindow.addEventListener('input',()=>{$('#calcMsg').textContent='';updateEstimate()});
calcWindow.addEventListener('click',e=>{if(e.target===calcWindow){const b=calcWindow.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)calcWindow.close();return}
 const a=e.target.closest('button[data-do]');if(!a)return;const i=Number(a.dataset.num),notes=priceRecords();switch(a.dataset.do){
 case 'closeTool':calcWindow.close();break;
 case 'wipeTool':fillEstimate();break;
 case 'saveEstimate':{const {nums,d}=currentQuote();if(!d)return;const name=$('#calcName').value.trim()||'직접 비교';const data=notes.filter(n=>!(n.name===name&&n.data.join()===nums.join()));writeNotes([{name,time:Date.now(),data:nums},...data].slice(0,20),'이 기기에 가격을 저장했어요.');break}
 case 'useEstimate':if(notes[i])fillEstimate(notes[i].name,notes[i].data);break;
 case 'rmEstimate':if(a.dataset.confirm!=='true'){a.dataset.confirm='true';a.textContent='삭제 확인';return}if(notes[i]){notes.splice(i,1);writeNotes(notes,'기록을 삭제했어요.')}break;
 }});
calcWindow.addEventListener('close',()=>{document.body.classList.remove('mathOpen');if(!sheet.open&&view==='saved')hero()});

$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));render();installListeners();
let timer;function tick(){pulse();timer=setTimeout(tick,60040-(Date.now()%60000))}tick();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){clearTimeout(timer);tick();if(connected&&Date.now()-lastTry>60000&&Date.now()-Date.parse(syncDate||db.asOf)>=36e5)sync(true)}});
if(connected){if(navigator.onLine)sync(true);setInterval(()=>{if(!document.hidden&&navigator.onLine)sync(true)},18e5);if('serviceWorker' in navigator){const hasWorker=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hasWorker){scheduledReload=true;netState()}});navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{console.warn('Offline unavailable')})}}
})();
