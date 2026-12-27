/* 방(분류)과 배치 규칙. 화면(index.html)과 점검 도구(check.mjs)가 함께 씁니다. */
const ROOMS=[
  {c:'game',t:'수업 게임·웹앱',d:'교실과 행사에서 바로 열어 함께하는 게임과 웹앱'},
  {c:'web',t:'교사용 웹앱·사이트',d:'선생님의 일을 덜어 주는 도구, 함께 쓰는 사이트'},
  {c:'train',t:'연수·강의 자료',d:'연수에서 함께 따라 하는 실습 페이지와 교안',more:{t:'2024년부터 한 연수 보기',u:'training/'}},
  {c:'video',t:'영상·애니메이션',d:'수업 개념을 보여 주는 애니메이션과 이야기·기록 영상'}
];
const isWip=it=>it.st==='제작 중';
const isNew=(it,now=Date.now())=>!!it.added&&now-new Date(it.added).getTime()<30*864e5;

/* 방 안의 순서: 대표작(f:1, 많아도 2개) → 나머지(works.json 순서) → 제작 중 */
function roomOrder(works,c){
  const all=works.filter(w=>w.c===c),pool=[...all.filter(w=>!isWip(w)),...all.filter(isWip)];
  let leads=pool.filter(w=>w.f&&!isWip(w)).slice(0,2);
  if(!leads.length)leads=pool.slice(0,1);
  return{leads:leads.length,items:[...leads,...pool.filter(w=>!leads.includes(w))]};
}

/* 카드 모양 이름과 차지하는 칸 [가로, 세로]. 넓은 화면은 12칸, 태블릿은 2칸으로 셉니다.
   big 큰 카드 · duo 나란한 대표작 · wide 가로 한 줄 대표작 · one 보통 · third 셋이 한 줄 · half 둘이 한 줄 · full 하나가 한 줄 */
const SHAPE={
  4:{cols:12,big:[6,2],duo:[6,1],wide:[12,1],one:[3,1],third:[4,1],half:[6,1],full:[12,1]},
  2:{cols:2,big:[2,1],duo:[1,1],one:[1,1],full:[2,1]}
};
const TAIL={4:[[],['full'],['half','half'],['third','third','third']],2:[[],['full']]};

/* 작품 n개를 빈칸 없이 채우는 카드 모양 목록. k는 한 줄에 놓는 보통 카드 수(4 또는 2) */
function plan(n,leads,k){
  if(n<1)return[];
  const rows=m=>[...Array(m-m%k).fill('one'),...TAIL[k][m%k]];
  if(leads>1)return['duo','duo',...rows(n-2)];
  if(k===2)return['big',...rows(n-1)];
  return n>=5?['big','one','one','one','one',...rows(n-5)]:['wide',...rows(n-1)];
}
