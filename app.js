'use strict';
(() => {
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {followers,rankPeople,cats,stamp,day,at,move,fmt,full,dow,key,status,official,validIg,urlChecked,validTime,validEvent,validManual,filterRows,mergeRows}=window.CG;
const db=window.MARKET_DATA,pics=window.THUMBS||{};const photo=id=>id&&Object.hasOwn(pics,id)&&/^data:image\/(?:webp|jpeg|png);base64,/.test(pics[id])?pics[id]:'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const external=(url,text,cls='',label='')=>`<a href="${esc(url)}" rel="noopener noreferrer" target="_blank" class="${cls}" ${label?'aria-label="'+esc(label)+'"':''}>${text}</a>`;
const btn=(action,html,cls='',extra='')=>`<button data-do="${action}" class="${cls}" ${extra}>${html}</button>`;
const k='gongguon.pwa.personal.v1',cache='gongguon.pwa.public.v3';const connected=['http:','https:'].includes(location.protocol);
const readStorage=(name,fallback)=>{try{return JSON.parse(localStorage.getItem(name))||fallback}catch{return fallback}};
const stored=readStorage(k,{});let oldCache=readStorage(cache,{});if(!oldCache.checkedAt||Date.parse(oldCache.checkedAt)<Date.parse(db.asOf)||!db.people.every(p=>Array.isArray(oldCache.remote?.[p.ig]?.events)&&oldCache.remote[p.ig].events.every(validEvent)))oldCache={};
let saved=new Set(Array.isArray(stored.saved)?stored.saved.filter(validIg):[]),local=Array.isArray(stored.local)?stored.local.filter(validManual):[];
let remote=connected&&oldCache?.remote&&typeof oldCache.remote==='object'?oldCache.remote:{};
let syncDate=connected?oldCache.checkedAt||'':'',failed=connected?oldCache.failed||0:0,busy=false,syncProblem='',now=Date.now();
let rows=mergeRows(db.people,local,remote), view='browse',mode='live',category='',search='',minFollowers=0,sort='audience',selected=day(now),defaultToday=true;
let msgTimer, settingsOpen=false, activePerson='', activeEdit='';
const today=()=>day(now);
const current=(e)=>status(e,now);
const groups=(m=mode,all=false)=>filterRows(rows,{mode:m,category:all?'':category,search:all?'':search,on:selected,now,saved:[...saved],sort,minFollowers:all?0:minFollowers});
function say(s){const toast=document.getElementById('toast');if(sheet.open)sheet.append(toast);else document.body.append(toast);toast.textContent=s;$('#toast').classList.add('shown');clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('#toast').classList.remove('shown'),2600)}
function saveLocal(){try{localStorage.setItem(k,JSON.stringify({local,saved:[...saved]}));return true}catch{say('저장소 접근이 제한되어 이 창에서만 유지돼요.');return false}}
function mark(ig,name){return btn('mark',icon('bookmark',23,saved.has(ig)),'mark iconbtn'+(saved.has(ig)?' marked':''),`data-ig="${ig}" aria-pressed="${saved.has(ig)}" aria-label="${esc(name)} ${saved.has(ig)?'저장 해제':'저장'}"`)}
function avatar(p){const a=photo(p.pic);return `<img class="avatar" alt="" decoding="async" loading="lazy" src="${esc(a||sticker(p))}">`}
function thumb(e){const a=photo(e.photo);return a?`<img class="thumb" alt="" loading="lazy" decoding="async" src="${a}">`:`<span class="thumb tile t${cats.indexOf(e.category)}">${icon(e.category,32)}</span>`}
function deadline(e){const state=current(e),d=state==='next'?e.start.slice(0,10):e.end.slice(0,10),n=Math.round((at(d)-at(today()))/86400000);
 if(state==='past')return '<span class="badge ended">마감</span>';
 if(state==='next')return `<span class="badge upcoming">${n===0?'오늘':n===1?'내일':fmt(d)} 오픈</span>`;
 return n===0?`<span class="badge hot">${icon('clock',14)} 오늘 마감</span>`:n===1?'<span class="badge tomorrow">내일 마감</span>':`<span class="badge running">D-${n}</span>`;
}
function when(e,detail=false){const a=e.start,b=e.end;const pack=v=>`${detail?v.slice(2,4)+'.':''}${fmt(v)}${detail?' '+v.slice(11,16):''}`;return `${pack(a)} <span class="tilde">~</span> ${pack(b)}${!detail?' '+b.slice(11,16):''}`}
function nav(){ $('#nav').innerHTML=[['browse','home','둘러보기'],['cal','calendar','공구 캘린더'],['saved','bookmark','저장함']].map(([id,g,t])=>btn('nav',icon(g,21)+`<span>${t}${id==='saved'&&saved.size?`<b>${saved.size}</b>`:''}</span>`,'navitem'+(view===id?' on':''),`data-view="${id}" ${view===id?'aria-current="page"':''}`)).join('') }
const additions=db.people,notices=db.notices||[],allNew=[...additions,...notices];

 function ftext(p){return !followers(p)?'':p.f.includes('만')||p.f.includes('천')||p.f.includes('억')?p.f:followers(p).toLocaleString('ko')}
 function followTag(p,tiny=false){const n=followers(p);if(!n)return '';const big=n>=300000;return `<span class="audience${big?' popular':''}${tiny?' compact':''}" title="인스타그램 팔로워 · ${esc(db.followersAsOf.slice(0,10))} 표시값" aria-label="팔로워 ${esc(ftext(p))}명">${icon(big?'crown':'group',tiny?14:16,big)}<span>${tiny?'':'팔로워 '}</span><b>${esc(ftext(p))}</b></span>`}
 function featurePerson(g,i){const e=g[0],ig=e.ig;return btn('detail',`<span class="paperFlag">${followTag(e,true)}<i>${String(i+1).padStart(2,'0')}</i></span><span class="cutout">${avatar(e)}</span><span class="whoLine"><b>${esc(e.name)}</b>${icon('slant',16)}</span>`,`talent talent${i}`,`data-ig="${ig}" data-id="${e.id}" aria-label="팔로워 순위 ${i+1}위 ${esc(e.name)} ${esc(ftext(e))}명 상세 보기"`)}
 function hero(){const host=$('#hero');$('#main').dataset.view=view;$('#main').dataset.mode=mode;
 if(view==='cal'){host.innerHTML='';return}
 if(view==='saved'){host.innerHTML=`<div class="savedTitle"><h1>저장한 진행자 <em>${saved.size}</em></h1><p>관심 있는 사람의 진행 공구와 다음 일정을 모아봤어요.</p></div>`;return}
 const eligible=groups(), pick=rankPeople(eligible).slice(0,3),n=eligible.length,total=eligible.flat().length;
 const caption={live:'지금 공구 중인',next:'공구를 앞둔',closing:'오늘 마감하는',past:'판매를 마친'}[mode];
 const label=[category,minFollowers?minFollowers/10000+'만 이상':''].filter(Boolean).map(t=>t+' · ').join('');
 const summary=(mode==='live'&&n&&groups('closing').length)?btn('closing',`오늘 마감 ${groups('closing').flat().length}건 `+icon('right',14),'todayQuick'):'';
 host.innerHTML=`<div class="spotlight ${pick.length?'':'calm'}"><div class="leadCopy"><div class="eyeline"><span></span>${full(today())} ${dow(today())}요일 <i></i> ${esc(label)}공구 ${total}건</div><h1>${n?caption+'<br><em>진행자 '+n+'명</em>':'조건에 맞는<br><em>공구가 없어요</em>'}</h1><div class="leadMeta">${pick.length?`<div class="rankingLabel">${icon('group',17)} 팔로워 상위 ${pick.length}명</div>`:''}${summary}</div>${n?btn('seeList',icon('tune',17)+' 목록 보기','findAll'):btn(search||category||minFollowers?'clear':mode==='live'?'next':'home',search||category||minFollowers?'필터 초기화':mode==='live'?'오픈 예정 보기':'진행 중 보기','findAll')}</div>${pick.length?`<div class="fan" data-size="${pick.length}" aria-label="현재 목록에서 팔로워가 많은 진행자">${pick.map(featurePerson).join('')}</div>`:''}</div>`;
 }
 function discovery(){const el=$('#discovery');el.hidden=view!=='browse';if(el.hidden)return;el.innerHTML=`<div class="inform"><b>전체 진행자 ${allNew.length}명</b><span>일정 확인 ${additions.length}명 · 공지만 확인 ${notices.length}명</span></div>${btn('directory','전체 보기 '+icon('right',15),'opendir')}`}
 function card(g){const e=g[0],ig=e.ig,other=g.length-1;return `<article class="person ${followers(e)>=300000?'major':''}"><div class="identity">${btn('detail',avatar(e),'avatarBtn',`data-ig="${ig}" aria-label="${esc(e.name)} 상세"`)}<div class="who"><div class="named">${btn('detail',esc(e.name),'name',`data-ig="${ig}"`)}${followTag(e,true)}</div>${external(official(ig),'@'+ig+' '+icon('out',12),'handle',`@${ig} 인스타그램`)}</div>${mark(ig,e.name)}</div>
 ${btn('detail',`${thumb(e)}<span class="copy"><span class="meta">${deadline(e)}<small>${esc(e.category)}</small></span><strong>${esc(e.title)}</strong><span class="period">${when(e)}</span></span>`,'product',`data-ig="${ig}" aria-label="${esc(e.name+' '+e.title)} 공구 상세 보기"`)}
 <div class="cardfoot">${external(official(ig),icon('instagram',16)+' 인스타그램','igbtn',e.name+' 인스타그램 열기')}${btn('detail',`${other?'공구 '+g.length+'개 보기':'공구 보기'} ${icon('right',15)}`,'more',`data-ig="${ig}"`)}</div></article>`}

function profileCover(first,all,dated,focus){const ig=first.ig;const running=all.filter(r=>current(r)==='live').length,coming=all.filter(r=>current(r)==='next').length;const categories=[...new Set(all.map(e=>e.category))].slice(0,3);const line=focus||all.find(r=>current(r)==='live')||all[0];const links=external(official(ig),icon('instagram',17)+' 인스타그램','darkbtn')+(dated.length?external(dated[0].url,icon('out',16)+' 일정 원문','primary'):btn('copy','프로필 복사 '+icon('copy',17),'lightbtn',`data-ig="${ig}"`));return `<div class="profileCover" data-ig="${ig}"><div class="identity big">${avatar(first)}<div class="who"><h2>${esc(first.name)}</h2>${external(official(ig),'@'+ig+' '+icon('out',13),'handle')}</div>${followTag(first,true)}${mark(ig,first.name)}</div><div class="portraitDial"><div class="portraitSun">${avatar(first)}</div></div><div class="profileLinks">${links}</div><div class="sellerText"><span>${esc(categories.join(' · '))}</span><b>${esc(line.title)}</b></div><div class="statOvals"><div><b>${followers(first)?esc(ftext(first)):'미확인'}</b><span>팔로워</span></div><div><b>${running}건</b><span>진행 중 · 예정 ${coming}건</span></div></div></div><div class="oceanEdge"></div><div class="quickPacks" aria-label="상태별 일정으로 이동">${[['live','진행 중',running],['next','예정',coming],['past','종료',all.length-running-coming]].map(([id,t,n])=>btn('showPack',t+' '+n,'packJump',`data-state="${id}" ${n?'':'disabled'}`)).join('')}</div>`}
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
  display.push(`<article class="dirItem ${n>=300000?'major':''}"><div class="dirTop">${avatar(p)}<div class="who"><strong>${esc(p.name)}</strong>${external(official(p.ig),'@'+esc(p.ig)+' '+icon('out',13),'handle')}</div>${followTag(p,true)}</div><div class="dirDesc"><span class="dl ${p.events?'hasDate':''}">${text}</span>${esc(r.category)} · ${esc(r.title)}</div>${p.events?'':'<p>'+esc(p.note)+'</p>'}<div class="dirBtns">${p.events?btn('detail','일정 보기 '+icon('right',15),'textbtn','data-ig="'+p.ig+'" data-id="'+r.id+'"'):''}${external(p.url,'판매자 공지 '+icon('out',13),'textbtn')}${p.post?external(p.post,'게시물 '+icon('out',13),'textbtn'):''}</div></article>`);
 }
 $('#dirHits').textContent='검색 결과 '+display.length+'명 · 팔로워순';$('#dirList').innerHTML=display.join('')||'<p class="guide">조건에 맞는 계정이 없어요. 검색 조건을 바꿔보세요.</p>';
}

function calendar(){const host=$('#month');host.hidden=view!=='cal';if(host.hidden)return;
 let [y,m]=selected.split('-').map(Number),first=selected.slice(0,7)+'-01',offset=new Date(first+'T00:00:00Z').getUTCDay(),max=new Date(Date.UTC(y,m,0)).getUTCDate(),cells='';
 const terms=search.trim().split(/\s+/).map(key).filter(Boolean),within=rows.filter(e=>(!minFollowers||followers(e)>=minFollowers)&&(!category||e.category===category)&&terms.every(t=>key(e.ig+e.name+e.title+e.category).includes(t)));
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
 $('#tabs').innerHTML=`<div class="tabs">${browse?menu.map(([id,t])=>btn('mode',`${t}<span>${groups(id).length}</span>`,id===mode?'on':'',`data-mode="${id}" aria-pressed="${id===mode}"`)).join(''):`<h2>${title} <span>${groups().flat().length}건</span></h2>`}</div>${scalePicker()}<label class="sort">${icon('sort',16)}<select id="order" aria-label="정렬 방식">${sorts.map(([v,t])=>`<option value="${v}" ${v===sort?'selected':''}>${t}</option>`).join('')}</select>${icon('down',15)}</label>`;
 const chips=$('#chips'),left=chips.scrollLeft,top=chips.scrollTop;
 chips.innerHTML=['',...cats].map(c=>btn('chip',icon(c||'전체',17)+'<span>'+(c||'전체')+'</span>',c===category?'selected':'',`data-cat="${c}" aria-pressed="${c===category}"`)).join('');chips.scrollLeft=left;chips.scrollTop=top;
}

function results(){const list=groups(),someFilter=search||category||minFollowers;
 const desc=someFilter?`<div class="summary">${search?'<b>‘'+esc(search)+'’</b> ':''}진행자 ${list.length}명 · 공구 ${list.flat().length}건 ${btn('clear','초기화 '+icon('close',14),'reset')}</div>`:'';
 const missing=mode==='saved'&&saved.size&&!someFilter?[...saved].filter(ig=>!list.some(g=>g[0].ig===ig)).map(ig=>{const p=db.people.find(p=>p.ig===ig)||{ig,name:ig};return `<article class="person"><div class="identity">${avatar(p)}<div class="who">${external(official(ig),esc(p.name),'name')}${external(official(ig),'@'+ig,'handle')}</div>${mark(ig,p.name)}</div><p class="muted">등록된 공구 일정이 없습니다.</p></article>`}).join(''):'';
 let empty=someFilter?['search','일치하는 공구가 없어요','검색어나 카테고리를 바꿔보세요.','clear','검색 조건 지우기']:view==='saved'?['bookmark','아직 저장한 사람이 없어요','진행자 옆의 북마크를 누르면 여기에 모여요.','home','진행자 둘러보기']:mode==='past'?['clock','종료된 공구가 없어요','마감 시각이 지나면 이곳에서 볼 수 있어요.','home','지금 공구 보기']:mode==='closing'?['clock','오늘 더 마감할 공구가 없어요','다른 진행 중인 공구를 확인해 보세요.','home','전체 공구 보기']:view==='cal'?['calendar','이 날짜에 등록된 공구가 없어요','다른 날짜를 선택하거나 새 공구를 추가하세요.','add','공구 추가']:['calendar','등록된 일정이 없어요','새 공구를 추가하거나 자료를 갱신해 보세요.','config','데이터 관리'];
 $('#results').innerHTML=desc+(list.length||missing?`<div class="grid">${list.map(card).join('')}${missing}</div>`:`<div class="empty">${icon(empty[0],40)}<h2>${empty[1]}</h2><p>${empty[2]}</p>${btn(empty[3],empty[4],'primary')}</div>`);
}
const prettyStamp=s=>s&&Number.isFinite(Date.parse(s))?stamp(Date.parse(s)).replace('T',' '):'';
function footer(){ $('#foot').innerHTML=`<span>팔로워 2026.12.19 기준 · 판매자 공개 일정 · 한국 시간(KST) · 조기 품절 및 변경 가능</span>${btn('config',icon('info',15)+' '+(busy?'갱신 중':'일정 확인 '+prettyStamp(syncDate||db.asOf)+(failed||syncProblem?' · 일부 확인 필요':'')),'dataInfo')}` }
function render(){nav();hero();discovery();calendar();filters();results();footer()}
function resetQuery(){minFollowers=0;category='';search='';$('#q').value='';$('#chips').scrollLeft=0;$('#chips').scrollTop=0}
function go(m,clear=false){if(clear)resetQuery();mode=m;sort=clear?(m==='live'?'audience':m==='past'?'last':m==='next'?'soon':'end'):['count','name','recent','audience'].includes(sort)?sort:m==='next'?'soon':m==='past'?'last':'end';view=m==='day'?'cal':m==='saved'?'saved':'browse';if(m==='day'){selected=today();defaultToday=true}render();window.scrollTo(0,0)}
const sheet=$('#sheet');
function modal(title,body,kind=''){
 const toast=document.getElementById('toast');document.body.append(toast);toast.classList.remove('shown');sheet.className=kind;sheet.innerHTML=`<div class="sheetHead"><h2 id="sheetTitle">${esc(title)}</h2>${btn('dismiss',icon('close',23),'iconbtn','aria-label="닫기"')}</div><div class="sheetContent">${body}</div>`;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;document.body.classList.add('modal');settingsOpen=kind==='options';if(kind!=='profile')activePerson='';
}
function closeSheet(){const toast=document.getElementById('toast');document.body.append(toast);toast.classList.remove('shown');sheet.close();document.body.classList.remove('modal');settingsOpen=false;activePerson=''}
function detail(ig,focusId){
 const all=rows.filter(e=>e.ig===ig),first=all[0];if(!first){dismiss();return}
 const focus=all.find(e=>e.id===focusId)||groups().find(g=>g[0].ig===ig)?.[0];activePerson=ig;
 const dated=all.filter(e=>!e.manual),last=remote[ig]?.checkedAt||db.people.find(p=>p.ig===ig)?.checked||db.asOf;
 activeItem=focus?.id||first.id;const intro=profileCover(first,all,dated,focus);
 const pack=(s,label)=>{let a=all.filter(e=>current(e)===s).sort((x,y)=>s==='next'?Date.parse(x.start)-Date.parse(y.start):s==='past'?Date.parse(y.end)-Date.parse(x.end):Date.parse(x.end)-Date.parse(y.end));
  if(!a.length)return '';if(focus&&a.includes(focus))a=[focus,...a.filter(x=>x!==focus)];
  return `<section class="pack" data-section="${s}"><h3>${label} <em>${a.length}</em></h3>${a.map(e=>`<div class="event"><div class="product">${thumb(e)}<div class="copy"><div class="meta">${deadline(e)}<small>${esc(e.category)}${e.manual?' · 직접 추가':''}</small></div><strong>${esc(e.title)}</strong><span class="period">${when(e,true)}</span></div></div><div class="actions">${external(e.url,/instagram\.com/.test(e.url)?(e.url===official(ig)?'프로필':'게시물 원문')+' '+icon('out',14):'판매자 공지 '+icon('out',14),'textbtn')}${s!=='past'?btn('ics',icon('calendar',15)+' 일정 저장','textbtn',`data-ig="${ig}" data-id="${e.id}"`):''}${!e.manual?btn('share',icon('share',15)+' 공유','textbtn',`data-ig="${ig}" data-id="${e.id}"`):''}${e.manual?btn('edit','수정','textbtn',`data-id="${e.id}"`):''}</div></div>`).join('')}</section>`};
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
function config(){const live=groups('live',true),n=live.flat().length;modal('메뉴 및 내 설정',`<div class="datahero"><h3>진행 중 ${live.length}명 · ${n}건</h3><p>${esc(prettyStamp(syncDate||db.asOf))} 확인 · 한국 시간</p></div><div class="optionList">${!installed()?btn('install',icon('install',19)+' 홈 화면에 설치 '+icon('right',16)):''}${btn('share',icon('share',19)+' 공구온 공유 '+icon('right',16))}${btn('add',icon('plus',19)+' 내 일정 추가 '+icon('right',16))}${btn('directory',icon('group',19)+' 전체 진행자 '+allNew.length+'명 '+icon('right',16))}${btn('sync',icon('refresh',19)+(busy?' 일정 확인 중':' 최신 일정 확인')+' '+icon('right',16),'',busy?'disabled':'')}${btn('backup',icon('download',19)+' 내 저장함과 일정 백업 '+icon('right',16))}${btn('restore',icon('refresh',19)+' 백업 불러오기 '+icon('right',16))}</div>${syncProblem?`<p class="error">${esc(syncProblem)}</p>`:failed?`<p class="error">${failed}곳은 이전 일정을 유지하고 있습니다.</p>`:''}<p class="note">저장한 진행자 ${saved.size}명 · 직접 추가한 공구 ${local.length}건<br>개인 기록은 지금 쓰는 브라우저에만 보관합니다. 기기를 바꾸기 전에 백업하세요.</p>${local.length?`<h3>내 일정</h3>${local.map(e=>btn('edit',esc(e.title)+' · @'+e.ig+' '+icon('right',16),'editrow',`data-id="${e.id}"`)).join('')}`:''}<details><summary>일정과 팔로워 표시 기준</summary><p class="note">공개 캘린더 ${db.people.length}곳에서 시작과 마감 시각을 확인한 일정만 표시합니다. 공지만 있는 ${notices.length}명은 전체 진행자에서만 볼 수 있어요. 하루의 기준은 한국 시간입니다. 새 분류는 상품명에 따른 추정치이며 일정 변경과 재고는 원문을 확인하세요.<br><br>인스타그램 팔로워는 2026.12.19 표시값입니다. 30만 이상은 금색 배지로 표시합니다. 판매량이나 평점이 아닙니다. 개인 일정은 다른 사람에게 공유되지 않습니다.</p></details><details><summary>개인정보와 이용 안내</summary><p class="note">회원가입·결제·광고 추적 기능이 없는 독립적인 일정 열람 도구입니다. 앱은 방문자의 검색어나 저장함을 서버로 전송하지 않습니다. 기기나 브라우저가 달라지면 저장 내용도 달라집니다. 사이트 데이터를 지우면 이 기기의 기록이 삭제됩니다. 호스팅 업체가 보안·운영을 위해 접속 IP 등 요청 정보를 처리할 수 있습니다. 외부 링크를 열면 각 서비스의 정책이 적용됩니다. 인스타그램·인포크링크의 공식 서비스가 아닙니다.</p></details><details><summary>일정 정정·제외 요청</summary><p class="note">원문이 바뀌었거나 목록에서 제외를 원하는 경우 공개된 계정 아이디와 일정만 알려 주세요. 공개 게시판에 성명, 연락처 같은 개인정보를 쓰지 마세요.</p><div id="requestLink"></div></details>`,'options');const request=$('#requestLink');const publicHelp=document.querySelector('meta[name="help-link"]')?.content;if(publicHelp)request.innerHTML=external(publicHelp,'정정·제외 요청 열기 '+icon('out',15),'textbtn');else request.textContent='배포자에게 요청해 주세요.';}
function download(name,text,mime){const a=document.createElement('a');const href=URL.createObjectURL(new Blob([text],{type:mime}));a.href=href;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000)}

 const siteRoot=new URL('./',location.href).href;
 let offerInstall=null, activeItem='',openedByUs=false,scheduledReload=false;
 const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 function refreshInstall(){const b=$('#installTop');b.dataset.do=installed()?'add':'install';b.innerHTML=installed()?icon('plus',16)+'내 일정':icon('install',17)+'앱 설치'}
 function netState(){const el=$('#netState'),updated=Date.parse(syncDate||db.asOf),old=!Number.isFinite(updated)||Date.now()-updated>36*36e5;el.hidden=!!(navigator.onLine&&!old&&!syncProblem&&!failed&&!scheduledReload);el.innerHTML=el.hidden?'':`<span>${!navigator.onLine?'오프라인 · 저장된 일정입니다.':scheduledReload?'새 버전이 준비됐어요.':old?'마지막 확인 '+esc(prettyStamp(syncDate||db.asOf))+' · 원문을 확인하세요.':syncProblem?'이전 일정을 표시하고 있어요.':esc(failed)+'곳은 이전 일정입니다.'}</span>${navigator.onLine?btn(scheduledReload?'reload':'sync',scheduledReload?'새로 열기':'다시 확인','retry'):''}`}
 function installGuide(){const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),inApp=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp/i.test(navigator.userAgent);const ios='<h3>아이폰 · 아이패드</h3><p>Safari에서 하단 또는 상단의 공유 버튼을 누르고 <b>홈 화면에 추가</b>를 선택하세요. ‘웹 앱으로 열기’가 보이면 켜고 추가하세요.</p>';const other='<h3>안드로이드</h3><p>Chrome 메뉴에서 <b>홈 화면에 추가</b>를 선택한 뒤 앱 설치 또는 추가를 누르세요.</p>';
 modal('공구온 앱 설치',`<div class="introInstall"><img src="icon-192.png" width="61" height="61" alt=""><div><b>공구온</b><span>내 홈 화면에서 바로 만나요.</span></div></div><div class="installSteps">${installed()?'<p>이미 앱으로 실행하고 있어요.</p>':`${inApp?'<p class="note">메신저나 인스타그램 안에서는 설치가 제한돼요. 브라우저에서 열기를 선택해 주세요.</p>':''}${offerInstall?btn('promptInstall',icon('install',20)+'이 기기에 설치','darkbtn wide'):''}${apple?ios+other:other+ios}<h3>컴퓨터</h3><p>Chrome이나 Edge 주소창의 설치 아이콘 또는 브라우저 메뉴에서 이 사이트를 앱으로 설치하세요.</p>`}</div>${btn('share',icon('share',17)+' 공구온 링크 공유','lightbtn wide')}<p class="note">처음에는 인터넷이 필요합니다. 관심 목록과 개인 일정은 이 브라우저에만 저장돼요. 기기를 바꾸기 전 메뉴에서 백업하세요.</p>`,'installPanel');}
 async function startInstall(){if(!offerInstall){installGuide();return}const savedPrompt=offerInstall;offerInstall=null;try{await savedPrompt.prompt();const result=await savedPrompt.userChoice;if(result.outcome==='accepted'&&sheet.open)dismiss()}catch{installGuide()}}
 function deepLink(ig='',id=''){if(!ig)return siteRoot;const e=rows.find(r=>r.id===id&&r.ig===ig&&!r.manual);return siteRoot+'#p/'+encodeURIComponent(ig)+(e?'/'+encodeURIComponent(e.id):'')}
 async function shareIt(ig='',id='',copyOnly=false){const e=rows.find(x=>x.ig===ig&&x.id===id&&!x.manual),p=db.people.find(x=>x.ig===ig);if(ig&&!p){say('직접 추가한 일정은 이 기기에서만 볼 수 있어요.');return}const url=deepLink(ig,id),title=p?'공구온 · '+p.name:'공구온 | 나의 공구 캘린더';if(!copyOnly&&navigator.share){try{await navigator.share({title,text:e?e.name+' · '+e.title:title,url});return}catch(err){if(err?.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);say(ig?'일정 링크를 복사했어요.':'공구온 링크를 복사했어요.')}catch{const input=document.createElement('input');input.readOnly=true;input.value=url;input.className='copyLink';input.setAttribute('aria-label','공유 링크');const host=sheet.open?sheet:document.body;host.querySelector('.copyLink')?.remove();host.append(input);input.focus();input.select();input.onblur=()=>input.remove();say('선택된 주소를 복사해 주세요.')}}
 function openHash(allowRefresh=true){
  const route=location.hash.slice(1);if(sheet.open)closeSheet();
  const match=/^p\/([a-z0-9._]{1,30})(?:\/([a-zA-Z0-9_-]{1,70}))?$/.exec(route);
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
   detail(ig,id);return;
  }
  if(['saved','calendar','next','closing'].includes(route))go(route==='calendar'?'day':route,true)
 }
 function openPerson(ig,id){const pub=rows.find(r=>r.ig===ig&&r.id===id)||groups().find(g=>g[0].ig===ig)?.[0]||rows.find(e=>e.ig===ig);if(pub&&!pub.manual){const link=deepLink(ig,pub.id);if(!location.hash.startsWith('#p/'))history.pushState({gongguonDetail:true},'',link);else history.replaceState(history.state,'',link);openedByUs=!!history.state?.gongguonDetail}detail(ig,id)}
 function dismiss(){const nested=openedByUs&&location.hash.startsWith('#p/');closeSheet();openedByUs=false;if(nested)history.back();else if(location.hash.startsWith('#p/'))history.replaceState(null,'',siteRoot)}
 function installListeners(){window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();offerInstall=event;refreshInstall();if(sheet.open&&sheet.classList.contains('installPanel'))installGuide()});window.addEventListener('appinstalled',()=>{offerInstall=null;refreshInstall();say('공구온을 설치했어요.')});window.addEventListener('online',()=>{netState();sync(true)});window.addEventListener('offline',netState);window.addEventListener('hashchange',()=>{openedByUs=!!history.state?.gongguonDetail;openHash()});window.addEventListener('storage',e=>{if(e.key!==k)return;const a=readStorage(k,{});saved=new Set(Array.isArray(a.saved)?a.saved.filter(validIg):[]);local=Array.isArray(a.local)?a.local.filter(validManual):[];rows=mergeRows(db.people,local,remote);render();if(activePerson)detail(activePerson,activeItem)});refreshInstall();netState();openHash()}

function calendarFile(e){if(!e)return;const time=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace('.000','');const safe=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/([,;])/g,'\\$1');const fold=line=>{let s='',bytes=0;const enc=new TextEncoder();for(const c of line){let n=enc.encode(c).length;if(bytes+n>74){s+='\r\n ';bytes=1}s+=c;bytes+=n}return s};let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//GongguOn//Market//KO','BEGIN:VEVENT',`UID:${e.ig}-${e.id}@gongguon.local`,`DTSTAMP:${time(Date.now())}`,`DTSTART:${time(e.start)}`,`DTEND:${time(e.end)}`,`SUMMARY:${safe(e.name+' · '+e.title)}`,`DESCRIPTION:${safe(official(e.ig)+'\n'+e.url)}`,`URL:${e.url}`,'END:VEVENT','END:VCALENDAR',''];download('공구온_'+e.ig+'_'+e.start.slice(0,10)+'.ics',lines.map(fold).join('\r\n'),'text/calendar;charset=utf-8')}
$('#file').onchange=async e=>{const file=e.target.files[0];if(!file)return;e.target.value='';try{
 if(file.size>2e6)throw Error();const b=JSON.parse(await file.text());if(b.format!=='gongguon-1'||!Array.isArray(b.saved)||!Array.isArray(b.local)||!b.saved.every(validIg)||!b.local.every(validManual))throw Error();
 const add=b.local.filter((r,i)=>!rows.some(t=>t.id===r.id||t.ig===r.ig&&key(t.title)===key(r.title)&&t.start.slice(0,10)===r.start.slice(0,10))&&i===b.local.findIndex(t=>t.id===r.id)).map(({ig,id,title,name,url,category,start,end})=>({ig,id,title,name,url:urlChecked(url,ig),category,start,end}));
 local.push(...add);b.saved.forEach(ig=>saved.add(ig));rows=mergeRows(db.people,local,remote);const ok=saveLocal();render();config();if(ok)say(`백업을 합쳤어요. 공구 ${add.length}건 추가`);
 }catch{say('올바른 공구온 백업 파일을 선택해 주세요.')}};
async function sync(silent=false){if(!connected||busy)return;busy=true;footer();if(settingsOpen)config();try{const response=await fetch('./list.json',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)});if(!response.ok||Number(response.headers.get('content-length'))>4e6)throw Error('feed');const data=await response.json(),ts=Date.parse(data.checkedAt);if(!Number.isFinite(ts)||ts>Date.now()+12*36e5||!Array.isArray(data.results)||data.results.length!==db.people.length)throw Error('timestamp');if(ts<Date.parse(syncDate||db.asOf)){if(!silent)say('더 최근에 받은 일정을 유지합니다.');return}const changed={};let count=0;for(const p of db.people){const r=data.results.find(x=>x.ig===p.ig);if(!r||!Array.isArray(r.events)||!r.events.every(validEvent)||r.events.length>500||!Number.isFinite(Date.parse(r.checkedAt)))throw Error('invalid');if(r.ok===true)count++;changed[p.ig]={checkedAt:r.checkedAt,events:r.events}}remote=changed;failed=db.people.length-count;syncDate=data.checkedAt;syncProblem='';rows=mergeRows(db.people,local,remote);try{localStorage.setItem(cache,JSON.stringify({remote,checkedAt:syncDate,failed}))}catch{syncProblem='저장 공간이 부족해 이번 창에서만 갱신합니다.'}if(!silent)say('일정 기준 '+prettyStamp(syncDate)+(failed?' · '+failed+'곳 이전 자료 유지':''))}catch{syncProblem='일정 서버에 연결할 수 없어 이전 자료를 표시합니다.';if(!silent)say(syncProblem)}finally{busy=false;now=Date.now();render();netState();if(sheet.open&&sheet.className==='awaitingSchedule')openHash(false);else if(settingsOpen)config();else if(activePerson)detail(activePerson,activeItem);else if(sheet.open&&sheet.className==='directory')dirResults()}}
function pulse(){const before=today(),old=now;now=Date.now();const changed=before!==today()||rows.some(e=>status(e,old)!==current(e));if(changed){if(defaultToday)selected=today();render();if(activePerson)detail(activePerson,activeItem);else if(settingsOpen)config();else if(sheet.open&&sheet.className==='directory')dirResults()}}
async function copy(ig){try{await navigator.clipboard.writeText(official(ig));say('프로필 주소를 복사했어요.')}catch{const f=document.createElement('input');f.value=official(ig);sheet.querySelector('.sheetContent').append(f);f.select();try{if(document.execCommand('copy')){f.remove();say('복사했어요.');return}}catch{}say('선택된 프로필 주소를 복사하세요.')}}
document.addEventListener('click',ev=>{const a=ev.target.closest('button[data-do]');if(!a)return;const {do:action,ig,id}=a.dataset;
 switch(action){
 case 'nav':history.replaceState(null,'',siteRoot+({cal:'#calendar',saved:'#saved'}[a.dataset.view]||''));go(a.dataset.view==='cal'?'day':a.dataset.view==='saved'?'saved':'live',true);break;
 case 'home':history.replaceState(null,'',siteRoot);go('live',true);break;case 'next':case 'closing':go(action);break;
 case 'mode':go(a.dataset.mode);break;case 'clear':resetQuery();render();break;
 case 'chip':{const top=$('#chips').scrollTop;category=category===a.dataset.cat?'':a.dataset.cat;filters();$('#chips').scrollTop=top;hero();calendar();results();if(view==='browse')window.scrollTo(0,0);break}
 case 'seeList':$('.controls').scrollIntoView({block:'start'});break;
 case 'showPack':{const k=sheet.querySelector('.pack[data-section="'+a.dataset.state+'"]');if(k){sheet.scrollTo({top:Math.max(0,sheet.scrollTop+k.getBoundingClientRect().top-sheet.getBoundingClientRect().top-77),behavior:'instant'});k.setAttribute('tabindex','-1');k.focus({preventScroll:true})}break;}

 case 'mark':{const before=saved.has(ig);if(before)saved.delete(ig);else saved.add(ig);if(saveLocal())say(before?'저장함에서 뺐어요.':'저장함에 추가했어요.');nav();if(view==='saved'){hero();filters()}results();if(activePerson)detail(ig,activeItem);break}
 case 'install':case 'promptInstall':startInstall();break;case 'share':shareIt(ig,id);break;case 'reload':location.reload();break;case 'directory':directory();break;case 'detail':openPerson(ig,id);break;case 'dismiss':dismiss();break;case 'add':form('',ig);break;case 'edit':form(id);break;
 case 'delete':if(a.dataset.confirm!=='yes'){a.dataset.confirm='yes';a.textContent='삭제 확정';break}local=local.filter(t=>t.id!==activeEdit);rows=mergeRows(db.people,local,remote);dismiss();render();if(saveLocal())say('직접 추가한 공구를 삭제했어요.');break;
 case 'date':selected=a.dataset.date;defaultToday=false;render();break;case 'today':selected=today();defaultToday=true;render();break;
 case 'prevMonth':case 'nextMonth':{let [y,m]=selected.split('-').map(Number);selected=new Date(Date.UTC(y,m+(action==='prevMonth'?-2:0),1)).toISOString().slice(0,10);defaultToday=false;render();break}
 case 'ics':calendarFile(rows.find(e=>e.ig===ig&&e.id===id));break;
 case 'backup':download('공구온_백업_'+today()+'.json',JSON.stringify({format:'gongguon-1',saved:[...saved],local},null,2),'application/json');break;
 case 'restore':$('#file').click();break;case 'config':config();break;case 'sync':sync();break;case 'copy':copy(ig);break;
 }
});
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()});sheet.addEventListener('click',e=>{if(e.target===sheet){let r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}});
$('#q').oninput=e=>{search=e.target.value.trim();hero();filters();calendar();results()};
document.addEventListener('keydown',e=>{if(sheet.open)return;if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!=='INPUT'){e.preventDefault();$('#q').focus()}if(e.key==='Escape'&&search){resetQuery();render()}});
$('#tabs').onchange=e=>{if(e.target.id==='order'){sort=e.target.value;results()}else if(e.target.id==='threshold'){minFollowers=Number(e.target.value);const prev=$('#tabs').getBoundingClientRect().top;hero();filters();calendar();results();window.scrollBy(0,$('#tabs').getBoundingClientRect().top-prev);$('#threshold').focus({preventScroll:true})}};
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));render();installListeners();
let timer;function tick(){pulse();timer=setTimeout(tick,60040-(Date.now()%60000))}tick();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){clearTimeout(timer);tick();if(connected&&Date.now()-Date.parse(syncDate||db.asOf)>=36e5)sync(true)}});
if(connected){if(navigator.onLine)sync(true);setInterval(()=>{if(!document.hidden&&navigator.onLine)sync(true)},18e5);if('serviceWorker' in navigator){const hasWorker=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hasWorker){scheduledReload=true;netState()}});navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{console.warn('Offline unavailable')})}}
})();
