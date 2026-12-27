// 작품집 정기 점검 (설치할 것 없이 Node만 있으면 됩니다. 어느 폴더에서 실행해도 됩니다)
//   node src/check.mjs            → 전체 점검(주소도 열어 봄, 1분 안)
//   node src/check.mjs --offline  → 주소 확인은 건너뜀
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, build, coverNames, localImg, readSrc } from './build.mjs';

const { ROOMS, SHAPE, isWip, roomOrder, plan } = new Function(readSrc('layout.js') + '\n;return{ROOMS,SHAPE,isWip,roomOrder,plan}')();
const offline = process.argv.includes('--offline');
const fix = [], look = [], good = [];
const NEED = { id: '고유 이름', c: '분류', t: '제목', aud: '대상', st: '상태', d: '한 줄 소개', l: '설명', tools: '만든 도구' };
const DAY = 864e5, EACH = 10_000, TOTAL = 45_000;
const isText = v => typeof v === 'string' && v.trim() !== '';
const isUrl = v => { try { return /^https?:$/.test(new URL(v).protocol); } catch { return false; } };

/** 파일이 대소문자까지 똑같은 이름으로 있는지 (윈도우에서는 열려도 GitHub Pages에서는 안 열리는 경우를 찾음) */
function exists(rel) {
  let dir = ROOT;
  for (const part of rel.split('/').filter(p => p && p !== '.')) {
    if (part === '..') return false;
    try { if (!fs.readdirSync(dir).includes(part)) return false; } catch { return false; }
    dir = path.join(dir, part);
  }
  return true;
}

/* 1. 작품 목록 */
let works = null;
try {
  works = JSON.parse(fs.readFileSync(path.join(ROOT, 'works.json'), 'utf8').replace(/^\uFEFF/, ''));
  if (!Array.isArray(works)) { works = null; fix.push('works.json 전체가 [ ] 로 감싼 목록이 아닙니다.'); }
} catch (e) {
  fix.push(`works.json 을 읽을 수 없습니다. 쉼표나 따옴표를 확인하세요. (${e.message})`);
}
let covers = null;
try { covers = new Set(coverNames()); } catch (e) { fix.push(`표지 파일 src/covers.js 를 읽을 수 없습니다. (${e.message})`); }

const targets = [];
if (works) {
  const nFix = fix.length, ids = new Map(), titles = new Map();
  works.forEach((w, i) => {
    if (!w || typeof w !== 'object' || Array.isArray(w)) { fix.push(`${i + 1}번째 항목이 작품 형식이 아닙니다.`); return; }
    const name = `「${isText(w.t) ? w.t : `${i + 1}번째 작품`}」${isText(w.id) ? `(${w.id})` : ''}`;
    const missing = Object.keys(NEED).filter(k => k === 'tools' ? !(Array.isArray(w.tools) && w.tools.length && w.tools.every(isText)) : !isText(w[k]));
    if (missing.length) fix.push(`${name} 필수 칸이 비었습니다: ${missing.map(k => `${k}(${NEED[k]})`).join(', ')}`);
    if (isText(w.id)) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.id)) fix.push(`${name} id는 영문 소문자·숫자·하이픈만 씁니다.`);
      if (ids.has(w.id)) fix.push(`id "${w.id}" 가 두 번 쓰였습니다: ${ids.get(w.id)}, ${name}`); else ids.set(w.id, name);
      if (covers && !covers.has(w.id)) look.push(`${name} 전용 표지가 없습니다. ${w.img ? '그림 파일이' : '분류 기본 그림이'} 대신 나옵니다. (src/COVERS.md)`);
    }
    if (isText(w.c) && !ROOMS.some(r => r.c === w.c)) fix.push(`${name} 모르는 분류 "${w.c}" 라서 화면에 나오지 않습니다. ${ROOMS.map(r => r.c).join(' / ')} 중 하나로 적으세요.`);
    if (isText(w.t)) { const k = w.t.replace(/\s/g, ''); titles.set(k, [...(titles.get(k) || []), name]); }
    const temp = ['예정', '채울 자리', '보완'].filter(x => [w.t, w.d, w.l].some(v => isText(v) && v.includes(x)));
    if (temp.length) look.push(`${name} 소개에 임시 문구로 보이는 말이 있습니다: ${temp.join(', ')}`);
    if (isText(w.d) && [...w.d].length > 60) look.push(`${name} 한 줄 소개가 ${[...w.d].length}자입니다. 60자 안으로 줄이면 카드가 가지런합니다.`);
    let added = null;
    if (w.added !== undefined) {
      added = new Date(w.added);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(w.added) || isNaN(added) || added.toISOString().slice(0, 10) !== w.added) { fix.push(`${name} added 날짜는 2026-12-01 처럼 적습니다. (지금: ${w.added})`); added = null; }
    }
    if (isWip(w) && added && Date.now() - added > 60 * DAY) look.push(`${name} '제작 중'으로 ${Math.floor((Date.now() - added) / DAY)}일 지났습니다. 상태를 바꿀 때인지 확인하세요.`);
    if (isWip(w) && w.f) look.push(`${name} 대표작(f)이지만 '제작 중'이라 큰 카드로 나오지 않습니다.`);
    if (w.img) {
      const rel = localImg(String(w.img));
      if (rel === null) targets.push({ name, url: w.img, what: '표지 그림 주소' });
      else if (!exists(rel)) fix.push(`${name} 표지 그림 파일이 없습니다: ${rel} (대문자·소문자까지 같아야 합니다)`);
    }
    if (!w.url) look.push(`${name} 바로 열기 주소가 없습니다. ('${isWip(w) ? '공개' : '링크'} 준비 중'으로 나옵니다)`);
    else if (!isUrl(w.url)) fix.push(`${name} 주소 형식이 잘못됐습니다: ${w.url}`);
    else {
      // 작품집 저장소 안의 작품은 올리기 전에도 확인할 수 있게 인터넷 대신 파일로 확인합니다
      const rel = localImg(String(w.url));
      if (rel === null) targets.push({ name, url: w.url, what: '바로 열기 주소' });
      else if (!exists(rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel)) fix.push(`${name} 바로 열기 주소의 파일이 저장소에 없습니다: ${rel}`);
    }
  });
  for (const list of titles.values()) if (list.length > 1) look.push(`제목이 같은 작품이 있습니다: ${list.join(', ')}`);
  if (fix.length === nFix) good.push(`작품 목록 ${works.length}개의 형식이 모두 맞습니다.`);

  for (const r of ROOMS) {
    const room = works.filter(w => w && w.c === r.c), leads = room.filter(w => w.f && !isWip(w)).length;
    if (!room.length) look.push(`'${r.t}' 방에 작품이 없어 화면에 나오지 않습니다.`);
    else if (!leads) look.push(`'${r.t}' 방에 대표작(f:1)이 없습니다. 첫 작품이 큰 카드로 나옵니다.`);
    else if (leads > 2) look.push(`'${r.t}' 방에 대표작이 ${leads}개입니다. 앞의 2개만 큰 카드로 나옵니다.`);
  }
}

/* 1-2. 연수 이력 (trainings.json → training/index.html) */
try {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, 'trainings.json'), 'utf8').replace(/^\uFEFF/, ''));
  if (!Array.isArray(list)) throw new Error('전체가 [ ] 로 감싼 목록이 아님');
  const nFix = fix.length, seen = new Set(), now = new Date(), thisMonth = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}`;
  let last = '9999.99', total = 0;
  list.forEach((x, i) => {
    const name = `연수 ${i + 1}번째 줄「${isText(x?.t) ? x.t : '제목 없음'}」`;
    if (!isText(x?.t)) fix.push(`${name} 제목(t)이 비었습니다.`);
    if (!/^\d{4}\.(0[1-9]|1[0-2])$/.test(x?.m ?? '')) { fix.push(`${name} 월(m)은 2026.12 처럼 적습니다. (지금: ${x?.m})`); return; }
    if (x.m > last) fix.push(`${name} 순서가 어긋났습니다. 최근 연수가 위에 오게 적으세요.`);
    last = x.m;
    if (x.m > thisMonth) fix.push(`${name} 아직 하지 않은 연수입니다. 끝난 뒤에 넣으세요. (${x.m})`);
    for (const k of ['aud', 'at']) if (x[k] !== undefined && !isText(x[k])) fix.push(`${name} ${k === 'aud' ? '대상(aud)' : '장소(at)'}: 모르면 칸을 지우세요.`);
    if (x.n !== undefined && !(Number.isInteger(x.n) && x.n > 1)) fix.push(`${name} 횟수(n)는 2 이상일 때만 숫자로 적습니다. (지금: ${x.n})`);
    if (/01[016-9][\s.-]?\d{3,4}[\s.-]?\d{4}|\d{2,3}-\d{3,4}-\d{4}|[\w.+-]+@[\w-]+\.\w/.test(JSON.stringify(x))) fix.push(`${name} 전화번호나 메일 주소가 들어 있습니다. 지우세요.`);
    const key = [x.m, x.t, x.at].join('|');
    if (seen.has(key)) look.push(`${name} 같은 달·제목·장소가 두 번 있습니다. 한 줄로 합치고 횟수(n)를 적으세요.`);
    seen.add(key); total += x.n || 1;
  });
  if (!exists('training/index.html')) fix.push('연수 페이지 training/index.html 이 없습니다.');
  if (fix.length === nFix) good.push(`연수 이력 ${list.length}줄, 모두 ${total}회의 형식이 맞습니다.`);
} catch (e) { fix.push(`trainings.json 을 읽을 수 없습니다. 쉼표나 따옴표를 확인하세요. (${e.message})`); }

/* 2. 배치: 카드를 실제로 놓아 보고 빈칸을 셉니다 */
function holes(shapes, k) {
  const S = SHAPE[k], used = [];
  const free = (r, c, w, h) => c + w <= S.cols && [...Array(h)].every((_, y) => [...Array(w)].every((_, x) => !used[r + y]?.[c + x]));
  for (const s of shapes) {
    const [w, h] = S[s]; let r = 0, c = 0;
    while (!free(r, c, w, h)) if (++c >= S.cols) { c = 0; r++; }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) (used[r + y] ||= [])[c + x] = true;
  }
  return used.length * S.cols - used.flat().filter(Boolean).length;
}
const gaps = [];
for (const k of [4, 2]) for (let n = 1; n <= 14; n++) for (const leads of n > 1 ? [1, 2] : [1]) if (holes(plan(n, leads, k), k)) gaps.push(`${n}개`);
if (works) for (const r of ROOMS) { const o = roomOrder(works.filter(Boolean), r.c); for (const k of [4, 2]) if (o.items.length && holes(plan(o.items.length, o.leads, k), k)) gaps.push(r.t); }
if (gaps.length) fix.push(`배치에 빈칸이 생깁니다: ${[...new Set(gaps)].join(', ')} (src/layout.js)`);
else good.push('방마다 작품이 1~14개일 때 모두 빈칸 없이 채워집니다.');

/* 3. index.html 이 src 와 같은지 */
try {
  const now = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  if (now === build()) good.push('index.html 이 src 폴더와 같습니다.');
  else fix.push('index.html 이 src 폴더와 다릅니다. node src/build.mjs 로 다시 만드세요.');
} catch (e) { fix.push(`index.html 을 확인하지 못했습니다. (${e.message})`); }

/* 4. 주소 열어 보기 */
const LOGIN = /(^|\.)accounts\.google\.com$|(^|\.)login\.microsoftonline\.com$|(^|\.)nid\.naver\.com$/;
const BLIND = /(^|\.)(instagram|facebook|threads)\.(com|net)$/; // 없는 글도 정상처럼 답하는 곳
const WHY = { ENOTFOUND: '없는 주소(서버를 찾을 수 없음)', ECONNREFUSED: '서버가 연결을 받지 않음', ECONNRESET: '연결이 끊김', CERT_HAS_EXPIRED: '보안 인증서가 만료됨', ERR_TLS_CERT_ALTNAME_INVALID: '보안 인증서가 주소와 맞지 않음', UND_ERR_CONNECT_TIMEOUT: '10초 안에 답이 없음' };
async function visit(url, stop) {
  for (let tryNo = 1; ; tryNo++) {
    try {
      const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.any([stop, AbortSignal.timeout(EACH)]), headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)', accept: 'text/html,*/*' } });
      r.body?.cancel().catch(() => {});
      if (r.status >= 500 && tryNo < 2) continue;
      return { status: r.status, host: new URL(r.url).hostname };
    } catch (e) {
      if (tryNo < 2 && !stop.aborted && e.name !== 'TimeoutError') continue;
      return { error: stop.aborted || e.name === 'TimeoutError' ? '10초 안에 답이 없음' : (WHY[e.cause?.code] || e.cause?.code || e.cause?.message || e.message) };
    }
  }
}
if (offline) look.push('주소 확인을 건너뛰었습니다. (--offline)');
else if (targets.length) {
  const stop = AbortSignal.timeout(TOTAL);
  const seen = new Map(targets.map(t => [t.url, null]));
  await Promise.all([...seen.keys()].map(async u => seen.set(u, await visit(u, stop))));
  let ok = 0;
  for (const { name, url, what } of targets) {
    const r = seen.get(url), at = `${name} ${what}`;
    if (r.error) fix.push(`${at}가 열리지 않습니다: ${r.error} — ${url}`);
    else if (LOGIN.test(r.host) || r.status === 401) look.push(`${at}는 로그인해야 열립니다. 다른 선생님이 볼 수 있는지 확인하세요 — ${url}`);
    else if (BLIND.test(r.host)) look.push(`${at}는 ${r.host.replace(/^www\./, '')} 특성상 자동으로 확인할 수 없습니다. 직접 눌러 보세요 — ${url}`);
    else if (r.status === 403 || r.status === 429) look.push(`${at}는 자동 확인이 막혀 있습니다(${r.status}). 직접 눌러 보세요 — ${url}`);
    else if (r.status >= 400) fix.push(`${at}가 열리지 않습니다: ${r.status}${r.status === 404 ? ' 페이지 없음' : ''} — ${url}`);
    else ok++;
  }
  if (ok) good.push(`주소 ${targets.length}개 중 ${ok}개가 잘 열립니다.`);
}

/* 결과 */
const print = (title, list) => { console.log(`\n■ ${title} ${list.length}건`); for (const x of list) console.log('  - ' + x); };
const d = new Date(), z = n => String(n).padStart(2, '0');
console.log(`작품집 점검 (${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())})`);
print('고칠 것', fix); print('확인할 것', look); print('좋음', good);
console.log(fix.length ? '\n고칠 것이 있습니다.' : '\n고칠 것이 없습니다.');
process.exitCode = fix.length ? 1 : 0;
