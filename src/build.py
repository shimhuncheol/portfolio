# 작품 목록은 상위 폴더 works.json에서 관리합니다(페이지가 열릴 때 읽어 옴, 다시 만들 필요 없음).
# 디자인·표지 그림을 고쳤을 때만 이 폴더에서 `python3 build.py`를 실행해 index.html을 다시 만듭니다.
css=open('motif.css').read(); js=open('motifs.js').read(); lg=open('logic.js').read()
h=open('template.html').read().replace('/*MOTIF*/',css).replace('/*JS*/',js).replace('/*LOGIC*/',lg)
open('../index.html','w').write(h); print('index.html', len(h))
