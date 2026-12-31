# 밀어라! 러시아워

초등학교 4학년 수학 「평면도형의 이동」에서 자동차를 밀어 보는 퍼즐의 그림과 글자 규격이다.

## 적용 방법

- `img/`에는 실제로 교체할 WebP 139개가 들어 있다. 시트와 작업용 원본은 제외했다.
- `type.css`는 게임의 글꼴 선언과 기본 스타일 뒤에 불러온다. 글꼴 파일과 `@font-face`는 기존 게임의 것을 사용한다.
- `preview.png`는 같은 퍼즐을 왼쪽에 위에서 본 모습, 오른쪽에 기울여 본 모습으로 배치한 2560 × 1190 비교 그림이다. 실제 배포용 그림을 합성했다.
- 아래의 P1~P8은 원화에 사용한 생성 프롬프트다. 한 장에서 분리한 그림은 같은 프롬프트를 공유한다. R1, M1, M2에는 회전 처리와 입체 모형, 놀이판의 제작 방식을 기록했다. 마지막 표에서 파일별로 찾아볼 수 있다.

## 좌표와 배치

모든 좌표의 원점은 이미지의 왼쪽 위다. 오른쪽이 x의 양의 방향이고 아래쪽이 y의 양의 방향이다.

| 항목 | 기준 |
| --- | --- |
| 가로 첫 화면 | 아래쪽 가운데 30%를 버튼 영역으로 비웠다. |
| 세로 첫 화면 | 제목을 위쪽 38% 안에 두 줄로 넣었다. 좌우 6%를 잘라도 제목이 보인다. 아래쪽 가운데 25%는 버튼 영역이다. |
| 위에서 본 놀이판 | 안쪽 원점 (75, 75), 너비 900, 높이 900, 한 칸 150 × 150 |
| 비스듬한 놀이판 | 안쪽 원점 (75, 75), 너비 900, 높이 709, 한 칸 150 × 709/6 |
| 공통 출구 | 폭 51인 나무 틀의 오른쪽 셋째 줄에서만 길이 열린다. 길의 끝 경계는 x = 1158이다. |
| 위에서 본 차 | 바닥 칸의 시작점 (26, 26), 기준 칸 160 × 160 |
| 비스듬한 차 | 바닥 칸의 시작점 (26, 70), 왼쪽과 아래 여백 26, 기준 칸 160 × 126 |
| 차단봉 | 수평 봉의 왼쪽 회전축 (32, 32). 원본에 대한 비율은 가로 12.5%, 세로 50%다. |
| 버튼 | x = 13~455, y = 15~127. 9분할의 왼쪽 48, 오른쪽 58, 위 40, 아래 58을 고정한다. 두 상태의 전체 외곽은 같다. |
| 표지판 | x = 13~455, y = 14~142. 네 가장자리를 각각 54px씩 고정해 잘라 쓸 수 있다. |
| 블록 및 뒤로 가기 | 숫자 중심은 (80, 78) 부근이다. 왼쪽 화살표의 오른쪽 몸통에 뒤로 글자를 올린다. |
| 꼬깔이 | 다섯 그림의 신발을 같은 픽셀에 맞췄다. 맨 아래의 부드러운 그림자까지 포함해 263 × 261이다. |

미리보기에서는 0부터 세는 열과 행을 사용했다. 위에서 본 자동차의 가로와 세로 배율은 모두 150/160이다. 비스듬한 자동차의 가로 배율은 150/160, 세로 배율은 709/(6 × 126)이다. 칸의 왼쪽 위에서 그림의 바닥 시작점에 해당하는 픽셀만큼 거꾸로 이동해 배치한다. 경계 좌표를 계산한 뒤에만 반올림하면 마지막 줄까지 오차가 누적되지 않는다. 비스듬한 화면에서는 차가 차지한 마지막 행이 위에 있는 차부터 그린다.

## 색과 모형

색 번호는 게임의 문제에 사용되는 순서를 유지한다. 색 견본은 승인된 2칸 자동차 지붕의 중간색이다. 조명과 결에 따라 바깥쪽의 색은 조금 달라진다. 가로형의 앞은 오른쪽이며 세로형의 앞은 아래쪽이다.

| 번호 | 색 | 지붕 기준색 | 그림 수 |
| --- | --- | --- | ---: |
| 0 | 노랑 | `#F1B50D` | 8 |
| 1 | 파랑 | `#0E5CC7` | 8 |
| 2 | 초록 | `#299E41` | 8 |
| 3 | 보라 | `#693994` | 8 |
| 4 | 분홍 | `#F57893` | 8 |
| 5 | 청록 | `#068687` | 8 |
| 6 | 주황 | `#F77114` | 8 |
| 7 | 회색 | `#888586` | 8 |
| 8 | 연두 | `#9BD31F` | 8 |
| 9 | 자주 | `#A72062` | 8 |
| 10 | 남색 | `#2B3D6C` | 8 |
| 11 | 갈색 | `#8A482A` | 8 |
| 12 | 하늘색 | `#60BBE8` | 8 |
| red | 빨강 | `#E22E28` | 2 |

### R1 · 승인된 승용차

14색 원화의 투명도와 경계를 정리해 가로 시트를 만들었다. 승인된 시트를 371 × 211로 분리해 픽셀을 유지했다. 세로 승용차는 그림자를 합치기 전의 가로 승용차를 시계 방향으로 90도 돌린 후, 화면 기준 오른쪽 아래에 새 그림자를 합성했다. 빨간 차는 요청대로 가로 2칸의 두 시점에만 사용한다.

### M1 · 자동차 입체 모형

승인된 차체의 비율과 색을 기준으로 Blender에서 두 모형을 만들었다. 칠한 나무 차체에 둥근 전조등과 후미등, 원목 범퍼, 어두운 창문, 원반 모양의 바퀴를 붙였다. 승용차에는 바퀴 축 두 개, 짐칸 트럭에는 뒤쪽 두 축과 앞쪽 한 축을 사용했다. 트럭의 짐칸과 운전석에는 같은 색을 칠했다. 빨간 차에만 두 줄의 크림색 띠를 둘렀다.

직교 카메라를 수직 방향에서 38도 기울였다. 바닥의 160px가 세로로 약 126px로 보이며, 승용차 지붕과 트럭의 높이는 각각 105, 106 모델 단위다. 위쪽으로 돌출되는 최대 투영량은 약 65.3px다. 가로 모형과 세로 모형은 같은 장면에서 차의 방향만 돌려 촬영했다. 모든 시점에서 왼쪽 위를 주광으로 유지했다. P5의 나뭇결을 표면과 미세한 요철에 입히고 2배로 렌더링한 뒤, 바닥 모양을 기준으로 그림자를 더했다.

### M2 · 놀이판과 소품

P5에서 추출한 회색 펠트와 원목을 지정한 격자에 맞게 잘랐다. 나무 틀의 둥근 안팎 모서리와 비스듬한 화면의 앞면을 따로 계산했다. 격자에는 밝은 실과 그늘을 겹쳐 한 칸에 아홉 땀을 넣었다. 오른쪽 출구에만 노란 방향 표시를 두 개 넣었다. 모서리의 작은 황동 장식은 P7 차단봉의 축에서 가져왔다.

P6의 원목 블록으로 네 가지 색을 만들었다. P7에서는 버튼과 표지판을 분리한 뒤 빨강을 조색하고, 누른 상태의 아래쪽 두께를 16px에서 6px로 줄였다. P4는 첫째 줄의 세 자세와 둘째 줄의 왼쪽 두 자세만 사용했다. 펠트와 종이는 가장자리를 겹쳐 혼합한 뒤 가로와 세로 경계의 픽셀을 맞췄다.

## 글꼴과 대비

가로 화면은 1366 × 768, 세로 화면은 390 × 844를 기준으로 정했다. 세로와 정사각 화면에는 `@media (max-aspect-ratio:1/1)` 규칙이 적용된다. 두 경우 모두 본문과 작은 설명은 16px 이상이다. 글꼴 파일은 포함하지 않는다. 실제 게임 화면과 글꼴 파일 없이 CSS 규칙과 그림의 색을 검사했으므로, 게임 코드의 너비와 문장 길이에 따라 줄바꿈은 달라질 수 있다.

- 제목과 큰 표제에는 Cafe24 Ssurround를 쓴다.
- 메뉴와 버튼에는 Cafe24 Ssurround Air를 쓴다.
- 문제와 설명에는 Hakgyoansim Dunggeunmiso를 쓴다.
- 숫자 자리에는 Bungee를 먼저 쓰고, 한글은 Cafe24 Ssurround로 대체한다.
- 블록의 기본 글자색은 진갈색이다. 초록과 빨간 블록에서는 크림색을 적용한다. `.node`에서 색 이름 클래스, `data-color`, 인라인 스타일의 `block_green`과 `block_red` 파일명을 인식한다. 기존 게임에서 색이 외부 스타일에만 정의돼 있으면 해당 상태 선택자를 색상 규칙에도 연결해야 한다.

### 글자 영역의 대비 검사

최종 WebP를 다시 읽어 지정한 글자 영역의 각 픽셀과 글자색의 상대 휘도로 대비를 계산했다. 표는 가장 낮은 값을 보인다. 범위는 왼쪽·위쪽을 포함하고 오른쪽·아래쪽을 제외한다. 글자 그림자와 외곽선에 따른 보강은 계산에 넣지 않았다.

| 바탕 | 검사 영역 (x₀, y₀, x₁, y₁) | 글자색 | 최소 대비 |
| --- | --- | --- | ---: |
| `btn_plain_up` | (52, 36, 418, 101) | `#321B0E` | 6.97 대 1 |
| `btn_plain_down` | (52, 36, 418, 101) | `#321B0E` | 6.09 대 1 |
| `btn_yellow_up` | (52, 36, 418, 101) | `#321B0E` | 6.80 대 1 |
| `btn_yellow_down` | (52, 36, 418, 101) | `#321B0E` | 5.95 대 1 |
| `btn_green_up` | (52, 36, 418, 101) | `#FFF9E6` | 5.51 대 1 |
| `btn_green_down` | (52, 36, 418, 101) | `#FFF9E6` | 5.80 대 1 |
| `btn_red_up` | (52, 36, 418, 101) | `#FFF9E6` | 5.48 대 1 |
| `btn_red_down` | (52, 36, 418, 101) | `#FFF9E6` | 6.45 대 1 |
| `sign_green` | (65, 43, 402, 113) | `#FFF9E6` | 9.39 대 1 |
| `sign_red` | (65, 43, 402, 113) | `#FFF9E6` | 6.41 대 1 |
| `block_yellow` | (35, 32, 126, 124) | `#321B0E` | 7.81 대 1 |
| `block_plain` | (35, 32, 126, 124) | `#321B0E` | 8.25 대 1 |
| `block_green` | (35, 32, 126, 124) | `#FFF9E6` | 5.81 대 1 |
| `block_red` | (35, 32, 126, 124) | `#FFF9E6` | 5.68 대 1 |
| `paper` | 전체 | `#4A3222` | 8.15 대 1 |
| `arrow_up` | (107, 52, 230, 105) | `#321B0E` | 7.08 대 1 |
| `desk` | 전체 | `#321B0E` | 4.65 대 1 |
| `felt_green` | 전체 | `#FFF9E6` | 4.55 대 1 |
| `felt_gray` | 전체 | `#FFF9E6` | 4.66 대 1 |

### 선택자별 크기

| 선택자 | 가로 화면 px | 세로 화면 px |
| --- | ---: | ---: |
| `.btn` | 26 | 21 |
| `.btn.sm` | 20 | 17 |
| `.btn.big` | 34 | 26 |
| `.btn.green` | 26 | 21 |
| `.btn.red` | 26 | 21 |
| `.back` | 21 | 16 |
| `.textbtn` | 19 | 17 |
| `.sign` | 25 | 20 |
| `.sign b` | 30 | 23 |
| `.sign small` | 18 | 16 |
| `.gplate .sign` | 21 | 17 |
| `.banner .sign` | 32 | 24 |
| `.banner .sign small` | 19 | 16 |
| `.score dt` | 18 | 16 |
| `.score dd` | 30 | 23 |
| `.slip` | 20 | 17 |
| `.node` | 34 | 23 |
| `.node.next` | 37 | 25 |
| `.floatnum` | 40 | 30 |
| `.bonk` | 35 | 26 |
| `.ticket h2` | 32 | 25 |
| `.trows dt` | 19 | 17 |
| `.trows dd` | 25 | 21 |
| `.tmsg` | 21 | 18 |
| `.qhead h2` | 30 | 24 |
| `.qno` | 22 | 18 |
| `.qcard` | 20 | 17 |
| `.qcard h3` | 24 | 20 |
| `.qq` | 25 | 20 |
| `.qopt` | 22 | 18 |
| `.qopt .num` | 21 | 17 |
| `.qfb` | 20 | 17 |
| `.qfb .t` | 22 | 19 |
| `.paper h1` | 35 | 26 |
| `.field span` | 18 | 16 |
| `.field input` | 21 | 18 |
| `.pinput` | 21 | 18 |
| `.tick` | 19 | 17 |
| `.stub` | 18 | 16 |
| `.who` | 21 | 18 |
| `.pinsign b` | 24 | 20 |
| `.lanerow` | 19 | 17 |
| `.nick` | 21 | 18 |
| `.facts` | 18 | 16 |
| `.facts small` | 16 | 16 |

## 원화 생성 프롬프트

P2, P3, P4, P6, P7, P8은 P1 원화를 참조했다. 아래는 이미지 도구에 전달한 영어 원문이다. 최종 픽셀 크기와 투명 처리 방법은 위의 제작 기록 및 마지막 표를 따른다.

### P1 · 가로 첫 화면

```text
Create a finished 16:9 wide LANDSCAPE full-bleed main menu illustration for an original Korean children's wooden puzzle game. A single art-directed tactile miniature diorama on a child's honey-maple desk in warm morning light. Premium, iconic and lovingly crafted like the cover of an award-winning boutique wooden board game. Cinematic macro product photography of physical hand-painted basswood toys. Emphasize appealing, clear graphic silhouettes, soft rolled bevels on wood, fine grain under satin opaque gouache paint, natural oiled birch ply edges, tiny handmade imperfections, dense warm grey sage felt, ivory thread. Really charming yet restrained, with delicious color and readable at thumbnail size. Use a slightly elevated three-quarter camera, mostly frontal, no hard perspective. Light from upper left, soft short shadows down and right.

Precise composition for the interface, use the entire width. Top center from 5 to 32 percent of height is the HUGE beautiful one-line wordmark made of individually thick carved and painted chunky Korean wood letters like fitted puzzle pieces, slightly lively bouncy baseline, face camera directly, soft ivory beveled keyline, natural plywood thickness with dark warm brown contact shading. It must read EXACTLY “밀어라! 러시아워” (no quotation marks). Check spelling: 밀 어 라 !  러 시 아 워. First three syllables in vermilion, exclamation in marigold, last four syllables in deep peacock teal, highly legible, broad rounded bold geometric Korean display lettering, properly shaped counters, substantial, over two thirds the image width. A couple of little golden wooden action dashes at the sides of the lettering. No banner behind letters. This title is the only writing anywhere.

Midground spanning the full width, between 30% and 69% image height: THE SCENE. An inviting tightly jammed miniature wooden sliding-car parking puzzle, on a charcoal-sage gray felt play mat with precise ivory running stitches in a square grid, a light beech rail with a gap to the right for an exit. Hero right in the center, a prominent chunky bright lacquer tomato RED little wooden toy coupe pointing RIGHT with TWO narrow parallel warm ivory racing stripes lengthwise over hood and roof, solid dark petrol-painted inset windows, small round butter headlights and a short ivory bumper, four thick charcoal black wooden disk wheels with blond wood hubcaps. The body is a soft rounded rectangle about twice as long as it is wide, with short blunt nose. Nestled close are several other simple colorful wooden cars and blocky cargo trucks (golden yellow, rich leaf green, sky blue, orange, dark teal) oriented across one another at right angles, tightly packed like a playful puzzle, no stripes on any other car. Staging and light must distinguish the red car. To the right at about x=79%, standing right beside the exit at the same height as the cars or a little taller, a memorable friendly original mascot: an orange wood TRAFFIC CONE with a rounded tip, one creamy painted traffic band high on the cone, a cute joyful face below it with two black oval eyes, tiny pink cheeks and a delighted open smile, short flexible dark brown arms with little warm ivory wooden mitten hands gesturing invitingly toward the red car, tiny brown shoes, orange rounded square base. Fully visible, facing viewer, strong silhouette. A few toy trees at edges, a tiny red and white boom gate. Crisp details on wordmark, central red car and mascot. Background is the same pale maple tabletop with a few softly blurred classroom craft props at the extreme edges, no room or horizon.

VITAL NEGATIVE SPACE: the cars, mascot and board END by 69% of image height. The entire bottom 30 percent in the center must be completely EMPTY pale warm maple tabletop with very gentle continuous horizontal grain where the developer will later overlay buttons. Generous clear uninterrupted light wood foreground from x=17% to x=83%, y=70% to bottom edge. At the extreme lower corners only, charming cropped details of a couple colored pencil tips on left, and one unlettered yellow scallop-edged paper parking ticket with a star-shaped punch on right. No visible UI, no buttons, no words beyond the specified Korean title, no numbers, no letters on props, no logos, no brands, no watermarks. No eyes on vehicles. No glass, neon, plastic or digital gradients. Original designs only. Landscape widescreen 16:9.
```

### P2 · 세로 첫 화면

```text
Recompose the same exact main menu cover as the supplied artwork of a handcrafted wooden Korean car game into a TALL VERTICAL 9:16 smartphone wallpaper. Same game, exact same products, same carved typography, same orange smiling traffic-cone mascot, lighting, materials, original art direction, wide continuous light honey maple desk. No haze. Keep all important subjects inside the middle 84 percent of width. Hard requirements on layout:
In the upper 35% make the same delightful oversized extruded wooden Korean title in TWO centered lines with visible thick cream maple bevels. Line 1 in vermilion with honey-yellow exclamation reads exactly “밀어라!” Line 2 in deep teal reads exactly “러시아워”. Four legible correctly spelled syllables 러 시 아 워. These are the only words in this illustration. Make both lines bold and perfectly legible. Little yellow wooden excitement strokes near first line. Enough air over title. Do not clip the edges.
Directly underneath, in the middle third between 36% and 72% height, feature the same irresistibly tactile toy wooden puzzle parking lot on dark warm gray felt with stitched ivory grid and blond rails. In the center a big tomato red wooden car with a double cream racing stripe, its front pointing RIGHT, blocked by a perpendicular vehicle, beautiful vibrant wooden toy cars, yellow and teal wooden delivery trucks. Keep the exact friendly orange cone character with smile, cream band, tiny dark shoes, mitten hands gesturing at the red car clearly visible at middle right, standing beside the exit. A small red and white barrier and two small trees. Same satin wood grain, warm soft light from upper left with short lower-right shadows. Everything feels physical and handcrafted. No geometric distortions.
Leave the entire bottom 27% completely empty clean maple tabletop for buttons to be added later. Just restrained horizontal woodgrain. Only the tips of colored pencils and corner of a blank paper star-punched ticket MAY peek in from extreme bottom left and right corners. No other props in that area. No button, signs, overlay, writing, symbols, brands, numbers or logos elsewhere. Finished portrait 9:16 artwork.
```

### P3 · 승용차 14색 시트

```text
Make a production game sprite sheet for the tactile wooden parking game in the reference: ONLY 14 isolated horizontal wooden toy car pieces, on TRANSPARENT background. The reference is ONLY for toy styling, NOT for scene, text or angle. PORTRAIT canvas 1:2 vertical ratio, evenly arranged in TWO columns and SEVEN rows. 14 total equally sized car sprites. Consistency is key! Exact 90 DEGREE TOP DOWN orthographic plan view, straight down onto the ROOF, no tilt whatsoever, NO side view, NO visible vertical sides, no perspective. All cars identical rounded oblong geometry, perfectly horizontal with front HEADLIGHTS AT THE RIGHT edge. Precise left to right orientation. Same scale, same model, repeated like colored game tokens. Clear space all around and between every car, crisp smooth alpha cutouts.

Match reference's red toy car's quality and delightful simplicity. Each a solid little hand-carved chunky wooden passenger car from DIRECTLY ABOVE. Broad low rounded rectangular body exactly TWICE AS LONG AS WIDE, softly filleted corners, gentle satin bevels and tangible fine directional wood grain visible through opaque hand-painted colored wood, like premium miniature European wooden toys. A raised slightly left-of-center painted roof panel in same color as body, narrow rounded dark charcoal teal flat painted wood windows around roof, wider dark windshield on RIGHT of cabin. Long simple colored hood extending to the right. At far RIGHT tip a pair of tiny buttery yellow round wooden peg headlights and short cream wood bumper. Pair of tiny dark red taillights at LEFT tip. Four little thick black-brown wooden wheels just poking a little above upper edge and below lower edge towards each end. Visible from overhead as rounded black rectangles, NOT wheel faces. Warm light upper left, gentle bevel highlights and shading lower right. No cast shadows on background. Plain bodies in beautiful vivid educational colors. No reflection, no metal, no glass panes, no plastic. No numbers, NO text, no faces, no symbols, no decoration, no scenery, no human, no other objects, no borders.

Order is IMPORTANT, EXACTLY 2 cars per row. Both facing RIGHT. The 13 ordinary cars have solid unpatterned paint. Only the very last car has stripes.
Row 1: sunflower YELLOW | vivid royal BLUE
Row 2: vibrant grass GREEN | grape PURPLE
Row 3: blossom PINK | saturated blue-green TEAL
Row 4: tangerine ORANGE | neutral medium GRAY
Row 5: bright apple LIME yellow-green | deep berry MAGENTA (red plum)
Row 6: dark NAVY BLUE | chestnut BROWN
Row 7: light SKY BLUE | hero vermilion RED with two distinct cream stripes going horizontally from left to right along the whole car over the hood, roof and trunk, interrupted at the dark windows. 
Each silhouette fills most of its cell but never touches another. True straight overhead view of 14 identical wooden car game tokens, horizontal, right-facing, no labels. Two columns x seven rows, portrait canvas.
```

### P4 · 꼬깔이 표정과 동작

```text
Create a clean 3 columns by 2 rows sprite sheet with SIX isolated figures for the same handcrafted wooden parking game. Transparent cutouts with full empty margins and consistent scale. Landscape 3:2. Each figure centered inside its own square. No cast shadows or surface beneath them, do show the natural shading on the models. The ONLY subject is the original lovable wooden traffic cone mascot in this reference, in six expressive poses. Match the reference faithfully, exact same single cream white painted band above the face, soft rounded tip, deep orange wood grain, flared rounded bottom lip, tiny chocolate brown wood boots on short legs, brown bendable arms, ivory rounded mitten hands, oval black eyes and rosy cheeks. NO pedestal, feet stand directly on transparent background. Pose mostly front facing, same size head body and feet all six, same foot placement, lighting from top left, warm lively personality, premium tactile game art. Absolutely no punctuation, text, letters, motion lines, thought bubbles, confetti, scenery, props, background, logos. No parts cut off, clear empty gutters.
Row one left: friendly idle, both hands resting down on either side, small closed smile, wide dark eyes. Row one middle: thinking, one hand on chin, looking a little upward with inquisitive brows, one hand on hip. Row one right: cheerful greeting, waving one hand high at us, open happy smile.
Row two left: celebrating, both arms lifted in a big V, eyes squeezed into smiling crescents, mouth open laughing, feet still planted. Row two middle: surprised oops, two hands cupping cheeks, eyes wide, mouth a little O. Row two right: welcoming smile pointing to our left like reference.
Arrange in a regular 3x2 atlas with ample space between each, all figures fully visible, same construction and scale.
```

### P5 · 펠트 두 종류와 종이 및 나뭇결

```text
A square material scan atlas, composed of EXACTLY FOUR EQUAL SQUARES, a perfectly regular 2x2 grid of different seamless high-quality tactile surface textures for a handmade miniature wooden game. The four samples touch each other along a sharp straight horizontal and vertical edge at image center, no seams or borders or dividers, each fills every pixel of its quadrant. Each texture is a clean flat orthographic albedo scan seen straight on, spatially uniform diffuse lighting with no shadows, no highlights, no vignetting. HIGH DETAIL yet subtle natural tone-on-tone contrast. Top left quadrant is mossy forest green densely matted real craft wool felt cloth, subtle short fibrils and richly detailed fuzz, medium-dark warm sage green. Top right is warm graphite grey slightly olive wool felt in matching scale and exactly same texture. Bottom left is ivory warm creamy uncoated paper with just a few extremely subtle beige paper fibers, low contrast fine tooth, pristine flat unmarked. Bottom right is satin fine grained natural golden beech hardwood with closely spaced fine horizontal wavy pores, very subtle grain, no knots. Clean beautiful macro materials suitable for edge-to-edge tiling. Nothing else whatsoever, no creases, no stitches, no objects, no text, no watermark, no labels.
```

### P6 · 나무와 집, 화살표, 별, 숫자 블록

```text
Generate a clean 3 columns x 2 rows landscape 3:2 game asset sprite sheet for this same miniature handmade wooden game. 6 widely spaced cutouts on transparent background. Each item centered, uncut and separated, no board, no text, no characters, no scenery, no logos, no watermarks, no symbols on the wood, fully transparent surroundings. Well-defined matte satin hand-painted basswood, fine wood grain, warming highlights from upper left, deliciously rounded beveled corners. Match the reference. Orthographic frontal views of loose toys with modest top surfaces and a little thickness visible at bottom. Each cell is a square. All six separate pieces:
Row one LEFT a single toy tree with a short wood trunk and sculpted rounded lobed green canopy with fine deep green soft flocking just like the tree in the reference. MIDDLE a single little wooden toy cottage, ivory painted wood walls, warm terracotta peaked red roof, little ochre chimney, teal wooden door and two small inset midnight windowpanes with cream painted window frames. A tiny wood base. RIGHT a handcrafted light golden raw maple back arrow chunky panel, exactly pointing LEFT with simple broad arrowhead and LONG FAT EMPTY rectangular tail to its right, wide landscape shape, completely blank for typesetting.
Row two LEFT a single beautiful dimensional 5-point star in warm saturated sunny golden yellow painted wood, softened tips and bevels with a little thickness, upright facing directly at viewer. MIDDLE the exact same five-point star but unpainted pale unfinished natural blond maple. RIGHT a near-square softly beveled wooden toy block game button in pale raw wood. Viewed straight-on from far above with a shallow front edge visible along the bottom, large dominant perfectly flat empty square top surface for adding a number later, a pleasing lower bevel of visibly layered birch. No ornament. All objects are attractive premium tactile physical game pieces, no cast shadows outside objects.
```

### P7 · 버튼, 표지판, 차단봉

```text
Make a SQUARE texture atlas of polished handcrafted controls for a physical wooden toy game. Use the reference's fine horizontal wood grain and soft upper left warm light and premium real miniature craftsmanship ONLY. On a completely transparent background, FIVE separate long narrow horizontal objects in ONE VERTICAL COLUMN. Each on its own row with full empty gap. All fully within canvas with ample margin on all sides. Perfectly centered front-on, NO yaw or perspective. Only gentle thickness visible along the bottom. The long dimension of each piece should be almost four times the height. No markings, text, logos, icons, scratches, holes, stamps, bolts, knots or artwork on any pieces. Every piece needs to have a broad absolutely blank light-catching flat face for overlaid type, large gently rounded corners. 
Row 1: a long plump tactile smoothly rounded rectangular raw pale maple plank button, satin clear finish, very subtle warm grain. Rounded beveled rim, thick front edge showing pale wood layers. No trim.
Row 2: the identical long horizontal rectangular button, painted sunny marigold yellow across the whole surface and bevels, faint grain visible under opaque paint. 
Row 3: the identical long horizontal rectangular button, painted deep emerald green across the whole surface and bevels with fine subtle horizontal woodgrain.
Row 4: a vintage rounded rectangular enamel road sign, deep woodland green enameled metal with a single thin clean ivory inset line following its rounded edges, the center absolutely blank, shallow relief and a rolled edge. No stand or supports. No holes. 
Row 5: a much slimmer long red and cream diagonally striped wooden parking barrier arm, laid horizontally, straight, rounded at ends, single circular wooden hinge on far LEFT with one little brass axis in its center. NO stand or pedestal or base. 
Just those five blank separated elements. No background, no UI preview, no scene.
```

### P8 · 책상 바탕

```text
For the game in the reference, create a single isolated DESKTOP TEXTURE. Landscape 16:10. A warm midtone honey chestnut wood tabletop texture, viewed perfectly straight from above at 90 degrees, filling the entire image edge to edge. Emphasize extraordinarily peaceful, fine, horizontal natural flowing wood pores and long grain of hand-oiled cherry hardwood, satin matte. Continuous single surface with no seams, no joined boards, no plank lines, no cracks or knots. Aim for a toasty muted caramel brown tone noticeably darker than the reference’s pale beech frame. Minimal contrast and even lighting with an almost imperceptible soft glow from upper left. The calm unobtrusive background for bright wooden toys and light maple buttons. A pure blank desktop, no props, no writing, no elements of reference other than the wood texture, no shadows or glare.
```

## 전체 파일 규격

각 경로는 `img/`를 기준으로 한다. 치수 단위는 픽셀이다.

### A · 첫 화면 2개

| 파일명 | 가로 | 세로 | 배경 | 원화와 제작 방식 |
| --- | ---: | ---: | --- | --- |
| `hero_land.webp` | 1920 | 1080 | 불투명 | P1 |
| `hero_port.webp` | 1080 | 1920 | 불투명 | P2 |

### B · 자동차 106개

| 파일명 | 가로 | 세로 | 배경 | 원화와 제작 방식 |
| --- | ---: | ---: | --- | --- |
| `car_0_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_0_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_0_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_0_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_0_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_0_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_0_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_0_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_1_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_1_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_1_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_1_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_1_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_1_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_1_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_1_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_2_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_2_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_2_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_2_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_2_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_2_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_2_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_2_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_3_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_3_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_3_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_3_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_3_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_3_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_3_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_3_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_4_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_4_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_4_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_4_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_4_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_4_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_4_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_4_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_5_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_5_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_5_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_5_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_5_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_5_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_5_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_5_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_6_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_6_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_6_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_6_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_6_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_6_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_6_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_6_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_7_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_7_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_7_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_7_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_7_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_7_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_7_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_7_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_8_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_8_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_8_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_8_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_8_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_8_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_8_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_8_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_9_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_9_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_9_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_9_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_9_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_9_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_9_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_9_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_10_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_10_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_10_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_10_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_10_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_10_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_10_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_10_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_11_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_11_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_11_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_11_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_11_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_11_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_11_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_11_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_12_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_12_h3_top.webp` | 531 | 211 | 투명 | P3 · P5 · M1 |
| `car_12_v2_top.webp` | 211 | 371 | 투명 | P3 · R1 |
| `car_12_v3_top.webp` | 211 | 531 | 투명 | P3 · P5 · M1 |
| `car_12_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |
| `car_12_h3_tilt.webp` | 531 | 222 | 투명 | P3 · P5 · M1 |
| `car_12_v2_tilt.webp` | 211 | 348 | 투명 | P3 · P5 · M1 |
| `car_12_v3_tilt.webp` | 211 | 474 | 투명 | P3 · P5 · M1 |
| `car_red_h2_top.webp` | 371 | 211 | 투명 | P3 |
| `car_red_h2_tilt.webp` | 371 | 222 | 투명 | P3 · P5 · M1 |

### C · 놀이판과 차단봉 3개

| 파일명 | 가로 | 세로 | 배경 | 원화와 제작 방식 |
| --- | ---: | ---: | --- | --- |
| `board_top.webp` | 1185 | 1050 | 투명 | P5 · P7 · M2 |
| `board_tilt.webp` | 1185 | 859 | 투명 | P5 · P7 · M2 |
| `boom.webp` | 256 | 64 | 투명 | P7 |

### D · 꼬깔이 5개

| 파일명 | 가로 | 세로 | 배경 | 원화와 제작 방식 |
| --- | ---: | ---: | --- | --- |
| `cone_idle.webp` | 263 | 261 | 투명 | P4 |
| `cone_think.webp` | 263 | 261 | 투명 | P4 |
| `cone_wave.webp` | 263 | 261 | 투명 | P4 |
| `cone_yay.webp` | 263 | 261 | 투명 | P4 |
| `cone_oops.webp` | 263 | 261 | 투명 | P4 |

### E · 화면 부품 17개

| 파일명 | 가로 | 세로 | 배경 | 원화와 제작 방식 |
| --- | ---: | ---: | --- | --- |
| `btn_plain_up.webp` | 476 | 153 | 투명 | P7 |
| `btn_plain_down.webp` | 476 | 153 | 투명 | P7 |
| `btn_yellow_up.webp` | 476 | 153 | 투명 | P7 |
| `btn_yellow_down.webp` | 476 | 153 | 투명 | P7 |
| `btn_green_up.webp` | 476 | 153 | 투명 | P7 |
| `btn_green_down.webp` | 476 | 153 | 투명 | P7 |
| `btn_red_up.webp` | 476 | 153 | 투명 | P7 |
| `btn_red_down.webp` | 476 | 153 | 투명 | P7 |
| `sign_green.webp` | 476 | 156 | 투명 | P7 |
| `sign_red.webp` | 476 | 156 | 투명 | P7 |
| `arrow_up.webp` | 266 | 159 | 투명 | P6 |
| `block_plain.webp` | 174 | 195 | 투명 | P6 |
| `block_yellow.webp` | 174 | 195 | 투명 | P6 |
| `block_green.webp` | 174 | 195 | 투명 | P6 |
| `block_red.webp` | 174 | 195 | 투명 | P6 |
| `star_on.webp` | 189 | 189 | 투명 | P6 |
| `star_off.webp` | 189 | 189 | 투명 | P6 |

### F · 소품과 배경 6개

| 파일명 | 가로 | 세로 | 배경 | 원화와 제작 방식 |
| --- | ---: | ---: | --- | --- |
| `tree.webp` | 201 | 247 | 투명 | P6 |
| `house.webp` | 234 | 221 | 투명 | P6 |
| `desk.webp` | 1760 | 1100 | 불투명 | P8 |
| `felt_green.webp` | 512 | 512 | 불투명 | P5 |
| `felt_gray.webp` | 512 | 512 | 불투명 | P5 |
| `paper.webp` | 512 | 512 | 불투명 | P5 |
