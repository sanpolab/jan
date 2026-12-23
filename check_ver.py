#!/usr/bin/env python3
"""公開する前に必ず走らせる点検。各フォルダの ver.txt と、ページの中の版の番号（VER / OV）が同じかを見る。
ずれていると、自動更新が何度も読みこみ直してタイトルに戻り、ギフトが効かなくなる（2026-12-23 に mstarelev で起きた）。"""
import os,re,glob,sys
bad=[]
for d in sorted(os.listdir('.')):
    v=os.path.join(d,'ver.txt')
    if not os.path.isfile(v): continue
    t=open(v).read().strip()
    if not re.fullmatch(r'\d{4}-\d{6}',t): bad.append((v,'形がおかしい',t)); continue
    for f in glob.glob(d+'/*.html'):
        s=open(f,encoding='utf8',errors='ignore').read()
        for k,x in re.findall(r"\b(VER|OV)\s*=\s*'(\d{4}-\d{6})'",s):
            if x!=t: bad.append((f,k+'='+x,'ver.txt='+t))
for b in bad: print('ずれ:',*b)
print('OK' if not bad else 'NG：直してから公開すること'); sys.exit(1 if bad else 0)
