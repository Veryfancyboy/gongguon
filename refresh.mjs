import {extractNextData,parseEvents} from './feed.mjs';
const HOSTS = new Set(['link.inpock.co.kr', 'link.inpock.com', 'inpk.link']);
const HOUR = 3600000, MAX_HTML = 6 * 1024 * 1024;
// Only the bundled roster can supply an initial URL. A canonical-host redirect
// may not switch seller, escape HTTPS, add credentials or forward tracking data.
export function sellerURL(raw, previous) {
  if (typeof raw !== 'string' || !raw || raw.length > 2048 || /[\s\\\p{Cc}]/u.test(raw) ||
      raw.split(/[?#]/, 1)[0].includes('@')) throw new Error('Invalid seller URL');
  const url = new URL(raw, previous);
  if (url.protocol !== 'https:' || url.port || url.username || url.password ||
      !HOSTS.has(url.hostname) || !/^\/[A-Za-z0-9_][A-Za-z0-9._-]{0,79}\/?$/.test(url.pathname) ||
      (!previous && (url.search || url.hash)) ||
      (previous && url.pathname.replace(/\/$/, '') !== previous.pathname.replace(/\/$/, ''))) {
    throw new Error('Unapproved seller URL');
  }
  url.search = url.hash = '';
  return url;
}

async function readHTML(response) {
  if (!/^text\/html(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '') ||
      Number(response.headers.get('content-length')) > MAX_HTML || !response.body) {
    await response.body?.cancel();
    throw new Error('Not a public page');
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.byteLength;
    if (size > MAX_HTML) throw new Error('Page too large');
    chunks.push(chunk);
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks, size));
}

async function loadPage(raw) {
  let url = sellerURL(raw);
  const signal = AbortSignal.timeout(10000);
  for (let hop = 0; hop <= 3; hop++) {
    const res = await fetch(url, {
      signal, redirect: 'manual', credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { accept: 'text/html' }
    });
    if (res.status === 200) return readHTML(res);
    await res.body?.cancel();
    if (![301, 302, 303, 307, 308].includes(res.status)) throw new Error('Seller unavailable');
    url = sellerURL(res.headers.get('location'), url);
  }
  throw new Error('Too many redirects');
}

// No timer and no background warmup. Store failures too so a broken upstream
// cannot trigger a retry storm. Only this process's validated roster is used.
export function createSync(data, load = loadPage, clock = Date.now) {
  const { people, excluded } = data;
  if (!people.length || people.length > 120 || new Set(people.map(p => p.ig)).size !== people.length ||
      new Set(people.map(p => sellerURL(p.url).href)).size !== people.length ||
      people.some(p => !/^[A-Za-z0-9_.]{1,30}$/.test(p.ig) || !Array.isArray(p.events))) {
    throw new Error('Invalid seller roster');
  }
  let cached, expires = 0, pending;
  async function run(started) {
    const results = new Array(people.length);
    let cursor = 0;
    async function worker() {
      while (cursor < people.length) {
        const index = cursor++;
        const person = people[index], ig = person.ig;
        try {
          const payload = extractNextData(await load(person.url));
          const events = parseEvents(payload, person, excluded, started);
          results[index] = { ig, ok: true, events };
        } catch {
          results[index] = { ig, ok: false };
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(3, people.length) }, worker));
    cached = { checkedAt: new Date(started).toISOString(), results };
    expires = clock() + HOUR;
    return cached;
  }
  return function sync() {
    const now = clock();
    if (cached && now < expires) return Promise.resolve(cached);
    pending ??= run(now).finally(() => { pending = undefined; });
    return pending;
  };
}

