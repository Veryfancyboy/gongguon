import {readFile,writeFile,copyFile,mkdir,rm} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {parseMarketData} from './feed.mjs';
import {createSync} from './refresh.mjs';
import assert from 'node:assert/strict';
// Only these assets are deployed. No server code, source notes, admin documents or browser storage.
const base=existsSync('./public/index.html')?'./public/':'./';
const C=(await import(base+'core.js')).default;
const files=['index.html','app.css','app.js','core.js','art.js','book.js','offers.js','journal.js','metrics.js','editorial.js','road.webp','data.js','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','maskable.png','app.webmanifest','pretendard.woff2','OFL.txt','thumbs.js','sw.js'];
const output='./site/';
const read=name=>readFile(base+name,'utf8');
const raw=parseMarketData(await read('data.js'));
const skip=JSON.parse(await readFile('./skip.json','utf8'));
const allowed=new Set([...raw.people,...raw.notices].map(p=>p.ig));
assert.equal(raw.people.length,85);assert.equal(raw.notices.length,23);assert.equal(allowed.size,108);
assert.equal(new Set(skip).size,23);assert.ok(skip.every(id=>/^\d+$/.test(id)));
for(const p of [...raw.people,...raw.notices]){
 assert.ok(C.validIg(p.ig)&&C.urlChecked(p.url,p.ig));assert.equal(new URL(p.url).search,'');
 if(p.post)assert.ok(C.urlChecked(p.post,p.ig));if(p.events)assert.ok(p.events.every(e=>C.validEvent(e)&&!skip.includes(e.id)));
 assert.ok(!Object.keys(p).some(k=>['evidence','email','phone','token','permission'].includes(k)));
}

// Product records are curated separately from schedules. New events never inherit a source by name alone.
const book=JSON.parse((await read('book.js')).replace(/^window\.PRODUCT_BOOK\s*=\s*/, '').replace(/;?\s*$/,''));
const thumbs=JSON.parse((await read('thumbs.js')).replace(/^window\.THUMBS\s*=\s*/, '').replace(/;?\s*$/,''));
const approvedLink=v=>{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&u.hostname.includes('.')};
for(const [id,r] of Object.entries(book.records)){
 const [ig,eventId]=id.split(':');assert.ok(allowed.has(ig)&&/^\d+$/.test(eventId)&&r.title&&r.variants.length&&Number.isFinite(Date.parse(r.date)));
 for(const v of r.variants){assert.ok(v.name&&v.size&&Array.isArray(v.reviews));if(v.picture)assert.ok(/^data:image\/(webp|jpeg|png);base64,/.test(thumbs[v.picture]||''));
 if(v.productUrl)assert.ok(approvedLink(v.productUrl));if(v.compare)assert.ok(v.compare.title&&v.compare.note&&approvedLink(v.compare.url));
 if(v.ing){assert.ok(v.ing.text&&v.ing.highlights.every(tag=>v.ing.text.includes(tag))&&approvedLink(v.ing.url));}
 if(v.via)assert.ok(approvedLink(v.via));if(v.specLink)assert.ok(approvedLink(v.specLink));
 for(const src of v.reviews){assert.ok(src.name&&approvedLink(src.url));assert.ok(['외부','공식몰','매체','판매처'].includes(src.kind));if(src.score!==null)assert.ok(Number.isFinite(src.score)&&src.score>0&&src.score<=5&&Number.isInteger(src.n)&&src.n>0)}
 }
}
for(const [id,p] of Object.entries(book.photos))assert.ok(allowed.has(p.ig)&&/^\d+$/.test(id)&&p.title&&thumbs[p.key]);
console.log('Product records:',Object.keys(book.records).length,'extra event pictures:',Object.keys(book.photos).length);

// Quality is gated separately: a similar name, a paid assessment, and syndicated copies do not count.
const J=(await import(base+'journal.js')).default;
for(const [picture,p] of Object.entries(J.catalog)){
 const [ig,id]=p.key.split(':'),r=book.records[p.key],v=r?.variants.find(x=>x.picture===picture),e={ig,id,title:r.title,start:p.start,end:p.end};
 assert.ok(v&&r.day===p.start.slice(0,10)&&J.valid(p)&&approvedLink(p.source)&&(!p.story||p.story==='road.webp'));
 const t=Date.parse(p.checked),end=J.expiry(p);
 assert.equal(J.lookup(e,v,t),p);assert.equal(J.lookup(e,v,end-1),p);assert.equal(J.lookup(e,v,t-1),null);assert.equal(J.lookup(e,v,end),null);
 assert.ok(J.changes(t-1,t)&&J.changes(end-1,end));
 for(const x of [{manual:true},{ig:'changed'},{id:id+'0'},{title:'other'},{start:p.checked},{end:p.start}])assert.equal(J.lookup({...e,...x},v,t),null);
 for(const x of [{ref:true},{name:'other'},{size:'other'},{picture:'changed'},{productUrl:''}])assert.equal(J.lookup(e,{...v,...x},t),null);
 for(const fn of [x=>x.sources.length=1,x=>x.sources[1].origin=x.sources[0].origin,x=>x.sources[0].kind='seller',x=>x.notes[0].disclosure='sponsored',x=>x.notes[0].original=false,x=>x.notes[0].model='old',x=>x.notes[0].record=x.notes[1].record,x=>x.notes[0].excerpt=x.notes[1].excerpt,x=>x.notes.forEach(n=>n.month=false),x=>x.notes.forEach(n=>n.limit=''),x=>x.audit.unresolvedRisk=true,x=>x.sellable=false,x=>x.audit.lowReviewsChecked=false,x=>x.match='name',x=>x.points.length=1,x=>x.notes.length=5,x=>x.notes.forEach(n=>n.tags=[]),x=>x.option='another model',x=>x.checked=x.end]){
  const c=structuredClone(p);fn(c);assert.equal(J.valid(c),false,String(fn));
 }
}
console.log('Reviewed, dated editorial records:',Object.keys(J.catalog).length);

const Offers=(await import(base+'offers.js')).default;

// Do not infer a price from similar products or schedules.
for (const [picture,p] of Object.entries(Offers.catalog)){
 const r=book.records[p.key],v=r?.variants.find(x=>x.picture===picture),[ig,id]=p.key.split(':');
 assert.ok(r&&v&&!v.ref&&p.title===r.title&&p.start.slice(0,10)===r.day&&p.product===v.name&&p.unit===v.size&&p.retailer);
 assert.ok(C.validTime(p.start)&&C.validTime(p.end)&&C.validTime(p.checked)&&Date.parse(p.start)<=Date.parse(p.checked)&&Date.parse(p.checked)<Date.parse(p.end));
 assert.ok(!p.saleTime||(C.validTime(p.saleTime)&&Date.parse(p.saleTime)>=Date.parse(p.start)&&Date.parse(p.saleTime)<=Date.parse(p.checked)));
 const match={ig,id,title:r.title,start:p.start,end:p.end};
 assert.equal(Offers.lookup(match,v,Date.parse(p.checked)),p);assert.equal(Offers.lookup(match,v,Date.parse(p.end)),null);
 assert.equal(Offers.lookup({...match,manual:true},v,Date.parse(p.checked)),null);
 if(p.saleEnd)assert.ok(C.validTime(p.saleEnd)&&Date.parse(p.checked)<Date.parse(p.saleEnd)&&Date.parse(p.saleEnd)<=Date.parse(p.end));
 const item=Offers.calendarEvent(match);assert.equal(item.end,Offers.closing(p));
 const when=Date.parse(p.checked),rec=Offers.recommend(item,v,when);
 assert.equal(!!rec,!!p.pick);assert.equal(Offers.recommend(item,v,when-1),null);assert.equal(Offers.recommend(item,v,Offers.expiry(p)),null);
 assert.equal(Offers.recommend({...item,manual:true},v,when),null);assert.equal(Offers.recommend({...item,id:id+'0'},v,when),null);
 if(p.pick){assert.ok(p.pick.detail.trim()&&rec.delta>=5000&&rec.rate>=10&&rec.r.q===1&&rec.r.ref.same&&p.pick.matched===true&&p.pick.inStock===true);assert.deepEqual(p.pick.one,p.lines[0]);}
 for(const url of [p.source,p.regular,p.help,p.announcement,...(p.proof||[]),...Object.values(p.perLink||{})].filter(Boolean))assert.ok(approvedLink(url));
 assert.ok(approvedLink(p.source)&&p.lines?.length&&new Set(p.lines.map(a=>a[0])).size===p.lines.length);
 p.lines.forEach((row,i)=>{const [q,a,s]=row;assert.ok([3,5].includes(row.length)&&Number.isSafeInteger(q)&&q>0&&Number.isSafeInteger(a)&&a>0&&Number.isSafeInteger(s)&&s>=0);
 const val=Offers.breakdown(p,i);assert.ok(row.length===3?!val.ref:val.ref&&approvedLink(val.url)&&!p.unconfirmed)})
}
console.log('Verified products:',Object.keys(Offers.catalog).length,'offers:',Object.values(Offers.catalog).reduce((n,p)=>n+p.lines.length,0));

// Verify all supported categories and every exact sale/option pairing, even after expiry.
const M=(await import(base+'metrics.js')).default;
assert.deepEqual(Object.keys(M.guide),C.cats);
for(const [title,url] of Object.values(M.refs))assert.ok(title&&approvedLink(url));
for(const g of Object.values(M.guide))assert.ok(g.main&&g.compare&&g.limit&&g.refs.length&&g.refs.every(k=>M.refs[k]));
for(const [key,p] of Object.entries(M.files)){
 assert.equal(key,p.key+'/'+(p.picture||'-'));assert.ok(M.valid(p)&&allowed.has(p.ig),key);
 const e={ig:p.ig,id:p.id,start:p.start,end:p.end,listedEnd:p.listedEnd,category:p.category,title:p.title};
 const v=book.records[p.key]?.variants.find(x=>x.picture===p.picture);
 if(p.picture)assert.ok(v&&!v.ref);else assert.ok(!book.records[p.key]);
 const t=Date.parse(p.checked),end=M.expiry(p);
 assert.equal(M.lookup(e,v,t),p);assert.equal(M.lookup(e,v,end-1),p);assert.equal(M.lookup(e,v,t-1),null);assert.equal(M.lookup(e,v,end),null);assert.ok(M.changes(t-1,t)&&M.changes(end-1,end));
 assert.equal(M.lookup(e,v,NaN),null);
 for(const change of [{manual:true},{ig:'different'},{id:'999999999'},{title:p.title+'2'},{category:'other'},{start:p.end},{end:p.start},{listedEnd:p.start}])assert.equal(M.lookup({...e,...change},v,t),null);
 for(const change of [{ref:true},{picture:'wrong'},{name:'other'},{size:'other'},{productUrl:'https://example.org'}])assert.equal(M.lookup(e,{...v,...change},t),null);
 assert.ok(M.method(e,v,p).focus&&M.method(e,v,p).refs.length);
 assert.ok(!M.valid({...p,sources:[]})&&!M.valid({...p,sources:[['source','http://example.com']]}));
 if(p.review==='cleared')assert.ok(M.distinction(p,t));else assert.equal(M.distinction(p,t),null);
 assert.equal(M.distinction({...p,type:'brand',review:'cleared'},t),null);
 assert.equal(M.distinction({...p,type:'independent',review:'cleared',test:{}},t),null);
 assert.equal(M.distinction(p,end),null);
}
for(const [pic,p] of Object.entries(Offers.catalog))if(p.pick){const o=M.files[p.key+'/'+pic];assert.ok(o&&o.unit===p.unit&&o.product===p.product,'Missing exact product evidence review: '+pic)}
assert.ok((await read('sw.js')).includes('"metrics.js"')&&(await read('index.html')).includes('src="metrics.js"'));
console.log('Category methods:',Object.keys(M.guide).length,'verified scopes:',Object.keys(M.files).length,'comparative awards:',Object.values(M.files).filter(p=>M.distinction(p,Date.parse(p.checked))).length);

// Editorial opinions are not product merit awards.
const Desk=(await import(base+'editorial.js')).default;
assert.ok((await read('sw.js')).includes('"editorial.js"') && (await read('index.html')).includes('src="editorial.js"'));
for(const [key,p] of Object.entries(Desk.reviews)){
 assert.ok(Desk.valid(p)&&allowed.has(p.ig),key);assert.equal(key,p.key+'/'+(p.picture||'-'));
 const v=book.records[p.key]?.variants.find(v=>v.picture===p.picture);
 assert.equal(!!v,!!p.picture);if(p.ref)assert.ok([...p.citation,...p.notice||[]].every(x=>approvedLink(x[1])));
 const t=Date.parse(p.checked),until=Desk.until(p),e={ig:p.ig,id:p.id,title:p.title,category:p.category,start:p.start,end:p.end,listedEnd:p.listedEnd};
 const m=M.lookup(e,v,t),price=Offers.lookup(e,v,t),j=J.lookup(e,v,t);
 const get=(time,entry=e,sku=v,metric=m,rate=price,note=j)=>Desk.lookup(entry,sku,time,metric,rate,note);
 assert.equal(get(t),p,'Editorial lookup: '+key);assert.equal(get(until-1),p);assert.equal(get(t-1),null);assert.equal(get(until),null);assert.equal(get(Date.parse(e.end)),null);assert.equal(get(NaN),null);
 assert.ok(Desk.changes(until-1,until));assert.equal(get(t,{...e,manual:true}),null);
 for(const field of ['id','ig','category','start','end','title','listedEnd'])assert.equal(get(t,{...e,[field]:'different'}),null);
 for(const field of v?['name','picture','size','productUrl','ref']:['picture'])assert.equal(get(t,e,{...v,[field]:field==='ref'?!v.ref:'different'}),null);
 if(p.price){assert.equal(get(t,e,v,m,null),null);for(const change of [{lines:[[1,1,0]]},{source:'https://example.org'},{checked:p.end}])assert.equal(get(t,e,v,m,{...price,...change}),null)}
 if(p.metric){assert.equal(get(t,e,v,null),null);assert.equal(get(t,e,v,{...m,stats:[['changed','changed']]}),null);assert.equal(get(t,e,v,{...m,sources:[]}),null)}
 if(p.journal)assert.equal(get(t,e,v,m,price,null),null);
}
for(const [key,p] of Object.entries(Desk.tips)){
 assert.equal(key,p.ig+':'+p.id);assert.ok(allowed.has(p.ig)&&Desk.prose(p));assert.ok(!Desk.reviews[key+'/-']);
 if(p.noticeSource) {assert.ok(approvedLink(p.noticeSource));assert.ok(Date.parse(p.start)<=Date.parse(p.noticeChecked)&&Date.parse(p.noticeChecked)<Date.parse(p.end));}
 const t=Date.parse(p.start);assert.equal(Desk.tip(p,null,t),p);assert.equal(Desk.tip(p,null,Date.parse(p.end)),null);assert.equal(Desk.tip({...p,title:'different'},null,t),null);assert.equal(Desk.tip(p,{picture:'other'},t),null);
}
console.log('Editorial decisions',Object.keys(Desk.reviews).length,'individual buying checks',Object.keys(Desk.tips).length);

const safe=(events)=>Array.isArray(events)&&events.length<=500&&events.every(e=>C.validEvent(e)&&!skip.includes(String(e.id)))&&new Set(events.map(e=>e.id)).size===events.length;
const initial=()=>({checkedAt:raw.asOf,results:raw.people.map(p=>({ig:p.ig,checkedAt:p.checked||raw.asOf,ok:true,events:p.events}))});
let baseline=initial();
const repo=process.env.GITHUB_REPOSITORY||'';
const context=/^[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+$/.test(repo);
const host=context?'https://'+repo.split('/')[0].toLowerCase()+'.github.io/'+repo.split('/')[1]+'/':'';
const validStamp=t=>Number.isFinite(Date.parse(t))&&Date.parse(t)<=Date.now()+300000;
if(host&&!process.argv.includes('--offline')){
 try{const res=await fetch(host+'list.json',{redirect:'error',signal:AbortSignal.timeout(10000)});
 if(res.ok){const old=await res.json();if(validStamp(old.checkedAt)&&Date.parse(old.checkedAt)>Date.parse(raw.asOf)&&Array.isArray(old.results)&&old.results.length===raw.people.length&&raw.people.every(p=>old.results.some(r=>r.ig===p.ig&&validStamp(r.checkedAt)&&safe(r.events))))baseline=old}}
 catch{console.warn('No previous published calendar. Using the packaged dataset.')}
}
let data=baseline;
if(!process.argv.includes('--offline')){
 const sync=createSync({...raw,excluded:raw.people.flatMap(p=>skip.map(id=>p.ig+':'+id))});
 const changed=await sync();
 const next=raw.people.map(p=>{const stored=baseline.results.find(r=>r.ig===p.ig),fresh=changed.results.find(r=>r.ig===p.ig);if(!fresh?.ok||!safe(fresh.events))return {...stored,ok:false};
 const recent=fresh.events.filter(e=>Date.parse(e.end)>Date.parse(raw.asOf)-86400000);return {ig:p.ig,checkedAt:changed.checkedAt,ok:true,events:recent.map(({id,title,start,end,category,photo})=>({id,title,start,end,category,...(photo?{photo}:{})}))}});
 const successes=next.filter(r=>r.ok).length;console.log('Source results:',successes,'of',next.length);
 const oldCount=baseline.results.flatMap(r=>r.events).length,newCount=next.flatMap(r=>r.events).length;
 if(successes>=Math.ceil(raw.people.length*.7)&&newCount>=Math.min(30,oldCount*.25))data={checkedAt:changed.checkedAt,results:next};else if(process.env.GITHUB_EVENT_NAME==='schedule')throw Error('Too many failed calendars. Keeping last published site.');else console.warn('Source check incomplete. Publishing last verified data without changing its timestamp.');
}
assert.ok(data.results.every(r=>allowed.has(r.ig)&&safe(r.events)));assert.equal(data.results.length,raw.people.length);
await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});
for(const fname of files)await copyFile(base+fname,output+fname);
// Keep the offline set small. Full-size photographs are separate, immutable and fetched on demand.
const photoPack=JSON.parse(await read('photos.json')), photoIndex={};
for (const [id,images] of Object.entries(photoPack)) {
 assert.ok(/^[a-z0-9_]+$/i.test(id)&&Object.hasOwn(thumbs,id)&&Array.isArray(images)&&images.length>=1&&images.length<=2);
 photoIndex[id]=[];
 for(const encoded of images){
  const b=Buffer.from(encoded,'base64');assert.ok(b.length>100&&b.length<1600000&&b.toString('base64')===encoded&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP');
  const f='photo-'+createHash('sha256').update(b).digest('hex').slice(0,20)+'.webp';
  await writeFile(output+f,b);photoIndex[id].push(f);
 }
}
for(const v of Object.values(book.photos))assert.match(v.day,/^\d{4}-\d{2}-\d{2}$/);
for(const r of Object.values(book.records)){assert.match(r.day,/^\d{4}-\d{2}-\d{2}$/);for(const v of r.variants)assert.ok(photoIndex[v.picture])}
await writeFile(output+'thumbs.js',(await read('thumbs.js'))+'\nwindow.PHOTO_SET = '+JSON.stringify(photoIndex)+';\n');
console.log('Individual photo files:',new Set(Object.values(photoIndex).flat()).size);
const hash=createHash('sha256');for(const fname of files)hash.update(await readFile(output+fname));
let html=await read('index.html');if(context){html=html.replace('</head>','<meta name="help-link" content="https://github.com/'+repo+'/issues/new"><meta property="og:url" content="'+host+'"><meta property="og:image" content="'+host+'icon-512.png"></head>')}
await writeFile(output+'index.html',html);
const version=hash.update(html).digest('hex').slice(0,12);
const worker=(await read('sw.js')).replace(/rev=prefix\+'[^']+'/g,()=>"rev=prefix+'"+version+"'");
assert.ok(worker.includes(version));await writeFile(output+'sw.js',worker);
await writeFile(output+'list.json',JSON.stringify(data));
console.log('Ready',version,'people',data.results.length,'events',data.results.flatMap(r=>r.events).length,'as-of',data.checkedAt);
