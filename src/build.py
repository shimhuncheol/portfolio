# 작품을 고치거나 추가할 때: data.js를 수정한 뒤 이 폴더에서 `python3 build.py` 실행 → 상위 폴더 index.html이 새로 만들어집니다.
css=open('motif.css').read(); js=open('data.js').read()+'\n'+open('motifs.js').read(); lg=open('logic.js').read()
h=open('template.html').read().replace('/*MOTIF*/',css).replace('/*JS*/',js).replace('/*LOGIC*/',lg)
open('../index.html','w').write(h); print('index.html', len(h))
