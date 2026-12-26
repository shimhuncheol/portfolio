// index.html 만들기 (설치할 것 없이 Node만 있으면 됩니다. 어느 폴더에서 실행해도 됩니다)
//   node src/build.mjs                       → index.html
//   node src/build.mjs --preview 미리보기.html  → 작품 내용까지 넣은 파일 하나(더블클릭으로 열림, index.html은 그대로)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.dirname(SRC);
const SITE = 'https://shimhuncheol.github.io/portfolio/';
const MIME = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.avif': 'image/avif' };

export const readSrc = name => fs.readFileSync(path.join(SRC, name), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
export const readWorks = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'works.json'), 'utf8').replace(/^\uFEFF/, ''));

/** covers.js 를 실행해 표지 이름 목록을 얻습니다 */
export function coverNames() {
  return Object.keys(new Function(readSrc('covers.js') + '\n;return COVERS')());
}
/** img 값이 이 저장소 안의 파일이면 그 경로를, 바깥 주소면 null 을 돌려줍니다 */
export function localImg(img) {
  const p = img.startsWith(SITE) ? img.slice(SITE.length) : img;
  return /^[a-z][a-z0-9+.-]*:|^\/\//i.test(p) ? null : decodeURIComponent(p.split(/[?#]/)[0]);
}

// 스크립트·스타일 안에서 태그가 일찍 닫히지 않게
const safeJs = s => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
function safeCss(s) {
  if (/<\/style/i.test(s)) throw new Error('covers.css 안에 </style 이 있어 페이지가 깨집니다.');
  return s;
}

export function build({ preview = false } = {}) {
  let works = 'null';
  if (preview) {
    const names = new Set(coverNames());
    const list = readWorks().map(w => {
      if (!w.img) return w;
      if (names.has(w.id)) { const { img, ...rest } = w; return rest; }
      const rel = localImg(w.img), file = rel && path.join(ROOT, rel);
      if (!file || !fs.existsSync(file)) return w;
      return { ...w, img: `data:${MIME[path.extname(file).toLowerCase()] || 'application/octet-stream'};base64,${fs.readFileSync(file).toString('base64')}` };
    });
    works = JSON.stringify(list).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  }
  const parts = {
    COVERS_CSS: safeCss(readSrc('covers.css')),
    COVERS_JS: safeJs(readSrc('covers.js')),
    LAYOUT_JS: safeJs(readSrc('layout.js')),
    LOGIC_JS: safeJs(readSrc('logic.js')),
    WORKS: works,
  };
  const seen = new Set();
  // 한 번에 훑고 함수로 바꾸므로, 넣는 글 안의 $& 나 다른 자리 표시가 다시 바뀌지 않습니다
  const html = readSrc('template.html').replace(/\/\*@([A-Z_]+)@\*\//g, (all, k) => {
    if (!(k in parts)) throw new Error(`template.html 의 자리 표시 ${all} 를 알 수 없습니다.`);
    seen.add(k); return parts[k];
  });
  for (const k of Object.keys(parts)) if (!seen.has(k)) throw new Error(`template.html 에 자리 표시 /*@${k}@*/ 가 없습니다.`);
  return html;
}

const real = p => { try { return fs.realpathSync.native(p); } catch { return ''; } };
if (process.argv[1] && real(process.argv[1]) === real(fileURLToPath(import.meta.url))) {
  try {
    const i = process.argv.indexOf('--preview');
    if (i > 0 && !process.argv[i + 1]) throw new Error('--preview 뒤에 저장할 파일 이름을 적어 주세요.');
    const out = i > 0 ? path.resolve(process.argv[i + 1]) : path.join(ROOT, 'index.html');
    const html = build({ preview: i > 0 });
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
    console.log(`만들었습니다: ${out} (${Math.round(Buffer.byteLength(html) / 1024)}KB)`);
  } catch (e) {
    console.error('만들지 못했습니다: ' + e.message);
    process.exit(1);
  }
}
