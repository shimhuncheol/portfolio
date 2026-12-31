# 밀어라! 러시아워

초등 4학년 2학기 6단원 '평면도형의 이동(밀기)' 수업용 자동차 퍼즐 게임.

- 바로 하기: https://shimhuncheol.github.io/portfolio/rush-hour/
- 기획: 심훈철 / 게임 코드: Claude / 그림과 글꼴 배치: GPT-6.3 Astra
- 학생 기록은 Firebase(Firestore)에 저장. 혼자 연습하기는 기기에만 저장

| 파일 | 하는 일 |
|---|---|
| `index.html` | 화면 구성과 Firebase 연결 정보 |
| `game.js` | 단계, 자동차 밀기, 퀴즈, 교사 화면 |
| `ui.js` | 지도, 표지판, 소리, 음악 |
| `style.css` / `type.css` | 화면 모양 / 글꼴 배치 |
| `img/` | 그림. 같은 이름으로 바꿔 넣으면 바로 반영 (`img/README.txt` 목록, `img/PROMPTS.md` 생성 프롬프트) |
| `fonts/` | 카페24 써라운드, 써라운드에어, 학교안심 둥근미소, Bungee (사용 조건은 `fonts/LICENSES.md`) |
