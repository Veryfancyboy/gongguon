/* Calendar math uses Korea Standard Time regardless of the computer's zone. */
(function (root) {
  'use strict';
  function followers(p){if(typeof p?.f!=='string')return 0;const match=p.f.trim().replace(/,/g,'').match(/^(\d+(?:\.\d+)?)(천|만|억)?$/);return match?Math.round(Number(match[1])*({천:1e3,만:1e4,억:1e8}[match[2]]||1)):0}
  function rankPeople(groups){return [...groups].filter(g=>followers(g[0])>0).sort((a,b)=>followers(b[0])-followers(a[0])||a[0].ig.localeCompare(b[0].ig,'en'))}
  const cats = ['뷰티','리빙','식품','육아','패션','건강','가전','주방','반려동물','여행·문화','도서·교육','기타'];
  const stamp = t => new Date(Number(t) + 32400000).toISOString().slice(0,16);
  const day = t => stamp(t).slice(0,10);
  const at = d => Date.parse(d+'T00:00:00+09:00');
  const move = (d,n) => day(at(d)+n*86400000);
  const fmt = d => d.slice(5,10).replace('-','.');
  const full = d => `${Number(d.slice(5,7))}월 ${Number(d.slice(8,10))}일`;
  const dow = d => '일월화수목금토'[new Date(d+'T00:00:00Z').getUTCDay()];
  const key = s => String(s).normalize('NFKC').toLowerCase().replace(/[\s@\-·•&/]/g,'');
  const status = (e,t) => t < Date.parse(e.start) ? 'next' : t >= Date.parse(e.end) ? 'past' : 'live';
  const official = ig => 'https://www.instagram.com/'+ig+'/';
  const validIg = s => typeof s === 'string' && /^[a-z0-9_](?:[a-z0-9_.]{0,28}[a-z0-9_])?$/.test(s) && !s.includes('..') && !['p','reel','reels','direct','accounts','explore','stories','about','tv'].includes(s);
  function urlChecked(str,ig) {
    if(!str) return official(ig);
    try {
      const u=new URL(str);
      if (u.protocol!=='https:' || u.port || u.username || u.password) return '';
      if (['instagram.com','www.instagram.com'].includes(u.hostname)) {
        const parts=u.pathname.split('/').filter(Boolean);
        if(parts.length===1&&parts[0].toLowerCase()===ig) return official(ig);
        if(parts.length===3&&parts[0].toLowerCase()===ig) parts.shift();
        if(parts.length===2&&['p','reel','tv'].includes(parts[0])&&/^[\w-]{4,40}$/.test(parts[1])) return 'https://www.instagram.com/'+parts.join('/')+'/';
      }
      if(['link.inpock.co.kr','link.inpock.com','inpk.link'].includes(u.hostname)&&/^\/[a-z0-9_.-]{1,100}\/?$/i.test(u.pathname)) return u.origin+u.pathname;
    }catch{}
    return '';
  }
  const validTime = s => typeof s==='string' && /^20\d\d-\d\d-\d\dT\d\d:\d\d(?::\d\d)?\+09:00$/.test(s) && Number.isFinite(Date.parse(s)) && stamp(Date.parse(s))===s.slice(0,16);
  const validEvent = e => e && typeof e.id==='string' && /^[\w-]{1,70}$/.test(e.id) && cats.includes(e.category) && typeof e.title==='string' && e.title.trim() && e.title.length<=200 && validTime(e.start) && validTime(e.end) && Date.parse(e.start)<Date.parse(e.end);
  const validManual = e => !!(validEvent(e) && validIg(e.ig) && e.id.startsWith('local-') && typeof e.name==='string' && e.name.trim() && e.name.length<=35 && typeof e.url==='string' && urlChecked(e.url,e.ig));
  const sortDate = (a,b,sorting) => sorting==='recent' ? Date.parse(b.start)-Date.parse(a.start) : sorting==='soon' ? Date.parse(a.start)-Date.parse(b.start) : sorting==='last' ? Date.parse(b.end)-Date.parse(a.end) : Date.parse(a.end)-Date.parse(b.end);
  function filterRows(rows, {mode='live',category='',search='',on='',now=Date.now(),saved=[],sort='end',minFollowers=0}) {
    const terms=search.trim().split(/\s+/).map(key).filter(Boolean);
    const selected=rows.filter(e=>{
      if(minFollowers>0&&followers(e)<minFollowers)return false;
      if(category&&category!==e.category) return false;
      if(terms.length){const hay=key([e.ig,e.name,e.title,e.category].join(' '));if(!terms.every(w=>hay.includes(w)))return false}
      if(mode==='day')return Date.parse(e.start)<at(move(on,1)) && Date.parse(e.end)>at(on);
      if(mode==='saved')return saved.includes(e.ig);
      if(mode==='closing')return status(e,now)==='live' && e.end.slice(0,10)===day(now);
      return status(e,now)===mode;
    });
    const groups=new Map();
    for(const e of selected){if(!groups.has(e.ig))groups.set(e.ig,[]);groups.get(e.ig).push(e)}
    const order={live:0,next:1,past:2};
    const cmp=(a,b)=>{const sa=status(a,now),sb=status(b,now);if(mode==='saved'||mode==='day'){if(sa!==sb)return order[sa]-order[sb];if(sa==='past')return sortDate(a,b,'last');if(sa==='next')return sortDate(a,b,'soon')}
      return sortDate(a,b,sort==='audience'?(mode==='next'?'soon':mode==='past'?'last':'end'):sort) || Number(!!b.photo)-Number(!!a.photo) || a.name.localeCompare(b.name,'ko')};
    return [...groups.values()].map(g=>g.sort(cmp)).sort((a,b)=>sort==='audience'?(followers(b[0])-followers(a[0])||a[0].ig.localeCompare(b[0].ig,'en')):sort==='name'?a[0].name.localeCompare(b[0].name,'ko'):sort==='count'?b.length-a.length||cmp(a[0],b[0]):cmp(a[0],b[0]));
  }
  function mergeRows(people,local,remote){
    const out=[];
    for(const p of people){
      const cached=remote[p.ig];
      const rows=Array.isArray(cached?.events)&&cached.events.every(validEvent)?cached.events:p.events;
      for(const e of rows)out.push({...e,ig:p.ig,pic:p.pic,f:p.f,name:p.name,url:p.url,manual:false});
    }
    for(const e of local.filter(validManual)){
      const p=people.find(p=>p.ig===e.ig);
      out.push({...e,name:p?.name||e.name,url:urlChecked(e.url,e.ig),photo:'',pic:p?.pic||'',f:p?.f,manual:true});
    }
    return out;
  }
  const api={followers,rankPeople,cats,stamp,day,at,move,fmt,full,dow,key,status,official,validIg,urlChecked,validTime,validEvent,validManual,filterRows,mergeRows};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CG=api;
})(globalThis);
