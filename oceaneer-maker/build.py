#!/usr/bin/env python3
"""src/ 조각을 이어 붙여 index.html, minigames.html 을 만든다.  사용: python3 build.py"""
import pathlib
H=pathlib.Path(__file__).parent
GAME="a_game fx mgmap b c art artmap f_nohome live lms g pm mgpm".split()
MINI="a_mini fx mgmap b c d pm mgpm mini_tail".split()
HEAD='<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<style>html{color-scheme:dark}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n</head>\n<body>\n'
for parts,out in ((GAME,"index.html"),(MINI,"minigames.html")):
    body="".join((H/"src"/f"{p}.html").read_text(encoding="utf-8").rstrip("\n")+"\n" for p in parts)
    (H/out).write_text(HEAD+body+"\n</body>\n</html>\n",encoding="utf-8"); print(out,len(body))
