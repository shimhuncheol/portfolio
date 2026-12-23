# 퀴즈 포트리스 그래픽·소리 리소스

세계관: **나무 장난감 상자 속 숫자·글자 블록 요새.** 재료는 호두나무 상자, 자작나무 판자, 종이, 빨강·초록 물감, 쇠못.
외곽선 색은 모두 `#33241c` 하나로 통일.

**바꾸는 방법:** 같은 이름, 같은 형식의 파일로 덮어쓰면 게임 전체에 적용돼요. PNG로 바꾸려면 파일을 넣고 `js/toys.js`(보상)나 `index.html`·`style.css`(화면 부품)의 확장자를 `.png`로 고쳐요.

## 1. 보상 아이템 `assets/items/` — 정사각형, 투명 배경, 512×512 이상 권장
| 파일 | 그림 | 쓰는 곳 | 상태 |
|---|---|---|---|
| aim.svg | 놋쇠 망원경 | 조준선 | 완성 |
| double.svg | 심지 달린 포탄 두 개 | 더블샷 | 완성 |
| power.svg | 번개 무늬 빨간 포탄 | 파워업 | 완성 |
| shield.svg | 쇠 장식 나무 방패 | 방어막 | 완성 |
| teleport.svg | 소용돌이가 보이는 나무문 | 순간이동 | 완성 |
| wind.svg | 바람개비 | 바람 뒤집기, 바람 표시 | 완성 |
| special.svg | 별 박힌 포탄 | 필살탄, 탭 아이콘 | 완성 |

## 2. 화면 부품 `assets/ui/` — 정사각형, 투명 배경
arrow(방향 버튼, 위쪽 기준) · power-mark(지난번 파워) · nail(못) · medal-on / medal-off(결과 메달) · sound-on / off · music-on / off · next(다음 대화)

## 3. 질감 `assets/textures/` — 이어 붙는 무늬
| 파일 | 크기 | 쓰는 곳 |
|---|---|---|
| wood-dark.webp | 512×512 | 상자, 간판, 콘솔, 결과 화면 |
| wood-light.webp | 512×512 | 버튼, 보기, 차례 간판 |
| paper.webp | 512×512 | 대화창, 문제 종이 |
| cloth-red.webp | 256×256 | 이름표, 보상 상자 |

## 4. 코드로 만든 3D 모형 (그림 파일 없음)
| 대상 | 위치 |
|---|---|
| 거북 탱크, 로켓 토끼, 풍선 구름 | `js/world3d.js`의 `makeTank3D` |
| 종이 구름, 종이 산 | `js/world3d.js`의 `paperCloud`, `paperMountain` |
| 글자 블록 요새, 깃발 | `js/lobby.js`의 `buildLobby` |

## 5. 소리
효과음 15종과 배경음악 2곡(시작 장면, 전투)은 `js/sound.js`가 직접 연주해요. 음원 파일이 없어 저작권 걱정이 없어요.

## 6. 그림을 더 좋게 바꾸고 싶을 때 쓸 생성 프롬프트
공통 앞부분: `hand-painted wooden toy style, thick dark brown outline (#33241c), warm studio light, single object centered, transparent background, no text, no logo`

| 파일명 | 규격 | 공통 앞부분 뒤에 붙일 내용 |
|---|---|---|
| aim.png | 512×512 | `a small brass spyglass with a wooden grip, tilted 35 degrees` |
| double.png | 512×512 | `two round iron toy cannonballs with short fuses, one spark` |
| power.png | 512×512 | `a red painted wooden rocket shell with a yellow lightning bolt` |
| shield.png | 512×512 | `a round-bottom wooden shield with a steel boss in the middle` |
| teleport.png | 512×512 | `a tiny arched wooden door with a glowing cream swirl inside` |
| wind.png | 512×512 | `a four-colour paper pinwheel on a wooden stick` |
| special.png | 512×512 | `a black iron cannonball with a big golden star painted on it` |
| wood-dark.webp | 1024×1024 | (공통 앞부분 없이) `seamless tileable dark walnut planks, horizontal grain, hand-painted game texture` |

## 7. 글꼴 `fonts/` (3종, 모두 SIL OFL 1.1)
제목·숫자 Bagel Fat One · 메뉴·대화 Jua · 문제·해설 Pretendard
