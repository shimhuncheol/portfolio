# 퀴즈 포트리스 그림·소리 리소스

세계관: **장난감 요새 앞 놀이터.** 색칠한 나무와 비닐 장난감처럼 보이는 입체 그림, 짙은 갈색 테두리(`#33241c`), 왼쪽 위에서 비추는 빛.

그림은 2026-12-31에 **ChatGPT(GPT-6.3 Astra)** 로 만든 원본 11장을 잘라 썼어요. 글자가 들어간 로고(`ui/logo.svg`)만 카페24 써라운드로 따로 만든 것이라 그대로예요.

**바꾸는 방법:** 같은 이름의 `.webp` 파일로 덮어쓰면 게임 전체에 적용돼요. 탱크 그림의 모양이 달라지면 `js/art.js`의 `SPR`에서 포신이 달리는 자리(`px`, `py`)만 맞춰 주세요.

| 폴더 | 파일 | 규격 | 쓰는 곳 |
|---|---|---|---|
| `tanks/` | turtle, rabbit, cloud / 각각 `-gun`(포신) | 투명 배경, 오른쪽 보기 | 시작 장면, 전투, 결과 |
| `scenes/` | title, field, desert, snow | 16:9, 글자·캐릭터 없이 | 시작 장면, 전투 배경 |
| `ground/` | field·desert·snow의 `-top`(윗면 띠), `-soil`(흙) | 좌우가 이어지는 무늬 | 전투 땅 |
| `items/` | aim, double, power, shield, teleport, wind, special | 정사각형, 투명 배경 | 보상 |
| `fx/` | boom, boom-gold, smoke, dust, ball 4종, cloud1·2, halo, bubble, rain | 투명 배경 | 폭발, 포탄, 상태 표시 |
| `ui/` | arrow, check, cross, medal-on·off, music·sound-on·off, nail, next, power-mark, mill | 투명 배경 | 버튼, 메달, 바람개비 |
| `textures/` | paint-mint, paint-yellow, paint-red, paint-sky(예비), wood-light, paper | 이어지는 무늬 | 판, 버튼, 종이 |

## 원본을 만든 프롬프트
공통: `premium 3D-rendered wooden-and-vinyl toy look, glossy painted surfaces, soft studio light from the upper left, warm cheerful saturated colors, clean chunky silhouettes, thin dark-brown rim line (#33241c), no text, no logos, everything original`

투명하게 쓸 그림은 `perfectly flat solid magenta #FF00FF background`에 그려 달라고 한 뒤 배경을 지웠어요.

| 원본 | 내용 |
|---|---|
| 01 | `character sprite sheet, 3 columns x 2 rows. Top: three toy vehicles in exact side view facing right, WITHOUT cannon, brass socket on top: green turtle tank / cream rocket bunny car / light-blue cloud with a yellow balloon. Bottom: matching cannon barrels, horizontal, muzzle on the right` |
| 02 | `item icons, 4 x 2: brass spyglass / two cannonballs with lit fuses / red rocket shell with lightning bolt / wooden shield with star / purple door with glowing spiral / four-color pinwheel / iron cannonball with golden star / grumpy rain cloud` |
| 03 | `title background: toy block fortress in the middle distance on a felt lawn, paper-craft hills, clouds on strings, round sand play area in front` |
| 04~06 | `battle backgrounds: green toy hills with a windmill / layered sandstone mesas with cacti / snowy mountains with frosted pines, distant scenery only, simple haze in the lower 40 percent` |
| 07 | `three full-width terrain top strips, seamless: grass with daisies / sand with pebbles / snow with drips` |
| 08 | `three soil textures: brown soil / wavy sandstone / grey frozen soil` |
| 09 | `effects, 4 x 3: explosion / golden star burst / smoke / dust / iron, golden, purple swirl, cracked stone balls / two clouds / sunburst halo / blue ring` |
| 10 | `interface parts, 4 x 3: gold medal / wooden medal / brass screw / arrow / check / X / speaker on, off / music on, off / red marker / play arrow` |
| 11 | `six seamless swatches: mint, yellow, red, sky-blue painted wood / birch / cream paper` |

## 소리
효과음과 배경음악 2곡은 `js/sound.js`가 직접 연주해요. 음원 파일이 없어요.

## 글꼴 `fonts/`
제목 카페24 써라운드, 메뉴 카페24 써라운드에어, 문제·설명 학교안심 둥근미소, 숫자 Bungee. 모두 SIL OFL 1.1이고 자세한 조건은 `fonts/LICENSES.md`에 있어요.
