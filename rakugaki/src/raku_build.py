# 落書きバスターズ（仮）を組み立てる。ギフトのつなぎこみは ぱちんこ台のもの（pachi_gift.js）を元に、効果のところだけ入れかえる
import re
core=open('/home/claude/work/tools/raku_core.js').read(); gift=open('/home/claude/work/tools/pachi_gift.js').read(); sh=open('/home/claude/work/tools/pachi_shell.html').read()
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
i=gift.index("const GT=["); j=gift.index("const gNorm=")
GT="""const GT=[   /* [しるし, ギフトの名前, コイン, 別名, 効果, 数] */
  ['rose','バラ',1,['rose','ローズ'],'tomato',1000],
  ['ice','アイスバー',10,['icelolly','iceloll','popsicle','icepop'],'paint',10000],
  ['kinoko','歌うキノコ',99,['singingmushroom','singingmushrooms'],'paint',100000],
  ['ginga','銀河',1000,['galaxy','ギャラクシー'],'paint',1000000],
  ['leon','子猫のレオン',4888,['leonthekitten','kittenleon','leonkitten','レオン'],'paint',5000000],
  ['perfume','香水',20,['perfume'],'tool',1],
  ['donut','ドーナツ',30,['doughnut','donut'],'tool',2],
  ['confetti','コンフェッティ',100,['confetti','紙吹雪'],'tool',2,90],
  ['gun','マネーガン',500,['moneygun'],'tool',2,300],
  ['whale','クジラのダイビング',null,['whalediving','divingwhale','クジラダイビング'],'weak',CFG.weak]];
"""
gift=gift[:i]+GT+gift[j:]
gift=rep(gift,"if(!SK){\nconst GT=","{\nconst GT=")
gift=rep(gift,"localStorage.getItem('pachi_gid')","localStorage.getItem('raku_gid')"); gift=rep(gift,"localStorage.setItem('pachi_gid'","localStorage.setItem('raku_gid'")
gift=gift.replace("'pachi_cloud'","'raku_cloud'"); gift=rep(gift,"for(const src of ['kurun_cloud',","for(const src of ['pachi_cloud','kurun_cloud',")
gift=rep(gift,"const FREE=UMI || QS('free')==='1'","const FREE=true")
gift=rep(gift,"addBalls(1,name); TF.nc++;","addPaint(CFG.cmt,name,'c'); TF.nc++;")
gift=rep(gift,"addBalls(1,name); S.log.unshift({s:name+'　フォローありがとう！',t:5}); if(S.log.length>4) S.log.length=4; gLog(name+'：フォロー → 玉'+(S.x2T>0?2:1));","addPaint(CFG.flw,name,'f'); gLog(name+'：フォロー → 落書き+'+CFG.flw);")
i=gift.index("function gGift("); j=gift.index("window.__g=")
GG="""function gGift(gf,name,n){ const g=gFind(gf), c=gf.coins!=null?'（'+gf.coins+'コイン）':'', x=(n>1?' ×'+n:'')+c;
  if(g){ if(gf.id!=null && GID[g[0]]==null){ GID[g[0]]=gf.id; try{ localStorage.setItem('raku_gid',JSON.stringify(GID)); }catch(e){} }
    if(g[4]==='tomato'){ addPaint(g[5]*n,name,'t'); gLog(name+'：'+gf.name+x+' → トマト'+n+'個（落書き+'+(g[5]*n).toLocaleString()+'）'); }
    else if(g[4]==='paint'){ addPaint(g[5]*n,name); gLog(name+'：'+gf.name+x+' → 落書き+'+(g[5]*n).toLocaleString()); }
    else if(g[4]==='tool'){ const tl=TOOLS[g[5]], sec=(g[6]||tl.sec)*n; giveTool(g[5],sec,name); gLog(name+'：'+gf.name+x+' → '+tl.name+' '+sec+'秒'); }
    else if(g[4]==='weak'){ S.robo.weak=Math.min(3600,S.robo.weak+g[5]*n); se('small',1); S.log.unshift({s:name+'　そうじのじゃま！',t:6}); gLog(name+'：'+gf.name+x+' → じゃま（力が弱くなる） '+(g[5]*n)+'秒'); }
    if(S.log.length>5) S.log.length=5; return; }
  /* 表にないギフト：1コイン＝落書き1000（どのギフトも必ず何か起きるように） */
  if(gf.coins>0){ const p=Math.min(50000000,gf.coins*n*CFG.coin); addPaint(p,name,gf.coins<10?'t':'g'); gLog(name+'：'+gf.name+x+' → '+(gf.coins<10?'トマト'+(gf.coins*n)+'個・':'')+'落書き+'+p.toLocaleString()+'（表にないので 1コイン'+CFG.coin+'）'); }
  else gLog('★分からなかったギフト：'+gf.name+'（コイン数が届かなかった）　送った人 '+name); }
"""
gift=gift[:i]+GG+gift[j:]
i=gift.index("setTimeout(()=>{ const tb=document.getElementById('gTbl')"); j=gift.index("\n",i)
gift=gift[:i]+"""setTimeout(()=>{ const tb=document.getElementById('gTbl'); if(tb) tb.innerHTML=GT.map(g=>'<div><b>'+g[1]+'</b>'+(g[2]!=null?'（'+g[2]+'）':'')+' → '+(g[4]==='tomato'?'トマトを投げる（落書き+'+g[5].toLocaleString()+'）':g[4]==='paint'?'落書き+'+g[5].toLocaleString()+(g[5]>=1000000?'（超大作：消すのに6倍）':g[5]>=100000?'（凝った落書き：消すのに3倍）':''):g[4]==='tool'?'お助け：'+TOOLS[g[5]].name+' '+(g[6]||TOOLS[g[5]].sec)+'秒':'じゃま：そうじの力が弱くなる '+g[5]+'秒')+'</div>').join('')+'<div>そのほかのギフト → 1コインで落書き+'+CFG.coin.toLocaleString()+'（9コインまでのギフトはトマト）</div><div><b>フォロー</b> → 落書き+'+CFG.flw.toLocaleString()+'（同じ人は1回だけ）</div><div><b>コメント</b> → 落書き+'+CFG.cmt+'（同じ人は30秒に1回）</div>';"""+gift[j:]
assert 'addBalls' not in gift and 'x2T' not in gift and 'kakuT' not in gift, [k for k in ['addBalls','x2T','kakuT'] if k in gift]
sh=rep(sh,"@font-face{font-family:JS;src:url(./font/js.woff2) format('woff2');font-weight:100 900}","@font-face{font-family:DELA;src:url(./font/dela.woff2) format('woff2');font-weight:100 900}")
i=sh.index('<div id="tb">'); j=sh.index('__SW__</div>')+len('__SW__</div>')
TB="""<div id="tb"><small>試作 __VERL__<br>下のボタンは試し用</small><button onclick="__p.add(1000,'たろう','t')">トマト1個</button><button onclick="__p.add(20000,'みゆ','t')">トマト×20</button><button onclick="__p.add(1000,'たろう')">落書き+1,000</button><button onclick="__p.add(10000,'はなこ🌸')">+10,000</button><button onclick="__p.add(100000,'キング')">+100,000</button><button onclick="__p.add(1000000,'BIGBOSS')">+1,000,000</button><button onclick="__p.tool(1)">デッキブラシ</button><button onclick="__p.tool(2)">高圧洗浄機</button><button onclick="__p.weak()">じゃま</button><button onclick="__p.time(15)">のこり15秒にする</button><button onclick="__p.reset()">最初から</button></div>"""
sh=sh[:i]+TB+sh[j:]
sh=sh.replace('__TTL__','落書きバスターズ（試作）').replace('__CORE__',core+'\n'+gift)
open('/home/claude/work/rakugaki/index.html','w').write(sh); print('built',len(sh))
