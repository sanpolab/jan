#!/bin/bash
# 落書きバスターズ（試作）を GitHub Pages（sanpolab/jan の rakugaki/）へ反映する
set -e
python3 /home/claude/work/tools/raku_build.py
cd /home/claude/work/rakugaki; mkdir -p /home/claude/jan/rakugaki
python3 - <<P
import datetime
s=open('/home/claude/work/rakugaki/index.html',encoding='utf-8').read()
now=datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(hours=9); ver=now.strftime('%m%d-%H%M%S'); s=s.replace('__VERL__',now.strftime('%m/%d %H:%M')).replace('__VER__',ver); open('/home/claude/jan/rakugaki/ver.txt','w').write(ver)
open('/home/claude/jan/rakugaki/index.html','w',encoding='utf-8').write(s)
P
for d in img font snd; do [ -d $d ] && cp -ru $d /home/claude/jan/rakugaki/; done
cd /home/claude/jan; git add rakugaki
if git diff --cached --quiet; then echo "no change"; exit 0; fi
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "$1

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HLDAdxR8EuB7ryd8AUY3Hp"
git -c push.negotiate=true push origin main 2>&1 | tail -1
