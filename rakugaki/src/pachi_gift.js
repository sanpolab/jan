
/* ===== ギフトのつなぎこみ =====
   つなぎ先は2つ：パソコンの TikFinity（ws://localhost:21213）か、スマホ用のつなぎ先（tik.tools）。
   APIキーは この端末の中（localStorage）にだけ置く。アドレスや書き出しには入れない。 */
if(!SK){
const GT=[   /* [しるし, ギフトの名前, コイン, 英語などの別名（英数字だけにした形）, 効果, 数] */
  ['rose','バラ',1,['rose','ローズ'],'ball',1],
  ['ice','アイスバー',10,['icelolly','iceloll','popsicle','icepop'],'ball',10],
  ['kinoko','歌うキノコ',99,['singingmushroom','singingmushrooms'],'ball',100],
  ['ginga','銀河',1000,['galaxy','ギャラクシー'],'ball',1000],
  ['leon','子猫のレオン',4888,['leonthekitten','kittenleon','leonkitten','レオン'],'ball',5000],
  ['gun','マネーガン',null,['moneygun'],'x2',CFG.x2Sec],
  ['whale','クジラのダイビング',null,['whalediving','divingwhale','クジラダイビング'],'kaku',CFG.kakuSec]];
const gNorm=t=>String(t||'').trim().toLowerCase().replace(/\s+/g,'').replace(/[〜～]/g,'~'), gEn=t=>String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'');
let GID={}; try{ GID=JSON.parse(localStorage.getItem('pachi_gid')||'{}')||{}; }catch(e){ GID={}; }   /* 一度合ったギフトのIDを覚えておく（次からIDでも合う） */
let CLOUD={on:false,user:'',key:''}; try{ Object.assign(CLOUD,JSON.parse(localStorage.getItem('pachi_cloud')||'{}')); }catch(e){}
if(!CLOUD.key){ for(const src of ['kurun_cloud','jewe'+'l_cloud','rocket_cloud','tsumi_cloud','bike_cloud','trap_cloud','gmerge_cloud','neko_cloud']){ try{ const t=JSON.parse(localStorage.getItem(src)||'{}'); if(t && t.key && t.user){ CLOUD={on:!!t.on,user:String(t.user),key:String(t.key)}; localStorage.setItem('pachi_cloud',JSON.stringify(CLOUD)); break; } }catch(e){} } }   /* ほかのゲームに入れたキーとユーザー名を引きつぐ */
const cloudOn=()=>!!(CLOUD.on && CLOUD.user && CLOUD.key), srcName=()=>cloudOn()?'スマホ用のつなぎ先':'TikFinity';
const FREE=UMI || QS('free')==='1', CMT={}, FLW={}; let CMTN=0;
const TF={nc:0,tries:0,urls:['ws://localhost:21213/','ws://127.0.0.1:21213/'],ws:null,ok:false,wait:3000,timer:null,streak:{},log:[],n:0,ng:0,why:'',offline:false};
function gLog(t){ const d=new Date(), hh=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); TF.log.unshift(hh+' '+t); if(TF.log.length>30) TF.log.length=30; const el=document.getElementById('gLog'); if(el) el.textContent=TF.log.join('\n'); }
function gUI(){ const st=document.getElementById('gSt'), bb=document.getElementById('cfb'); if(bb) bb.style.borderColor=TF.ok?'#3ddc5a':'#a9812f'; if(st){ st.textContent=srcName()+(TF.ok?'：つながっています':(cloudOn()&&TF.offline?'：配信が始まるのを待っています':'：つながっていません'))+(TF.why?'\n'+TF.why:'')+'\n届いた知らせ '+TF.n+' 件（うちギフト '+TF.ng+' 件'+(FREE?'、コメントの玉 '+TF.nc+' 個':'')+'）'; st.style.color=TF.ok?'#7dffa0':'#ffb0b0'; }
  const cu=document.getElementById('gUser'), ck=document.getElementById('gKey'), cb=document.getElementById('gOn'); if(cb){ if(document.activeElement!==cu) cu.value=CLOUD.user; if(document.activeElement!==ck) ck.value=CLOUD.key; cb.textContent=CLOUD.on?'やめる（TikFinityに戻す）':'つなぐ'; } }
function gConnect(){ clearTimeout(TF.timer); try{ if(TF.ws){ TF.ws.onclose=null; TF.ws.close(); } }catch(e){}
  TF.tries++; const url=cloudOn()?'wss://api.tik.tools?uniqueId='+encodeURIComponent(CLOUD.user.replace(/^@/,''))+'&apiKey='+encodeURIComponent(CLOUD.key):TF.urls[TF.tries%2]; let ws; try{ ws=new WebSocket(url); }catch(e){ TF.ok=false; gUI(); TF.wait=Math.min(20000,TF.wait*1.5); TF.timer=setTimeout(gConnect,TF.wait); return; }
  TF.ws=ws; ws.onopen=()=>{ TF.ok=true; TF.tries=0; TF.why=''; TF.wait=3000; gUI(); gLog(srcName()+'につながった'); };
  ws.onclose=ev=>{ if(TF.ws!==ws) return; const was=TF.ok; TF.ok=false; if(cloudOn() && ev){ const c=ev.code, r=String(ev.reason||''), q=r.toLowerCase(); TF.why=/not currently live|not live|offline/.test(q)?'いまは配信していないようです。配信を始めてから「つなぎ直す」を押してください':/expired|evaluation|trial/.test(q)?'APIキーの期限が切れています':/limit|too many|concurrent|quota|rate/.test(q)||c===1013||c===4429?'同時につなげる数か回数の上限に当たっています':/key|unauthor|forbidden|auth|invalid/.test(q)||c===4401||c===4403?'APIキーがちがうようです':/not found|no such|user|unique/.test(q)?'ユーザー名がちがうようです（@のあとの英数字）':c===1006&&!r?'つなぎ先に届いていません':''; if(/not currently live|not live|offline/.test(q)) TF.offline=true; const mm=/retry after (\d+)\s*s/i.exec(r); if(mm) TF.wait=Math.min(600,(+mm[1])+3)*1000/1.5; }
    if(was) gLog(srcName()+'との接続が切れた'); TF.wait=Math.min(cloudOn()&&TF.offline?60000:20000,TF.wait*1.5); TF.timer=setTimeout(gConnect,TF.wait); gUI(); };
  ws.onerror=()=>{}; ws.onmessage=e=>{ let m=null; TF.n++; try{ m=JSON.parse(e.data); }catch(_){ return; } const kk=String(m.event||m.type||'').toLowerCase(); if(kk==='streamend') TF.offline=true; else if(kk && kk!=='roominfo') TF.offline=false; try{ gEvent(m); }catch(err){ gLog('読み取りエラー：'+err.message); } if(kk==='gift' || TF.n%20===1) gUI(); }; }
function gEvent(m){ const ev=String(m.event||m.type||'').toLowerCase(), d=m.data||m||{}, u=d.user||{}, name=d.nickname||u.nickname||d.uniqueId||u.uniqueId||'だれか';
  /* 無料の反応（海の台だけ。雷神は ?free=1 を付けた時だけ）：コメント＝玉1（同じ人は30秒に1回）、フォロー＝玉1（同じ人は1回だけ） */
  if(FREE && (ev==='chat' || ev==='follow')){ const uid=String(d.uniqueId||u.uniqueId||d.userId||u.userId||name), now=Date.now();
    if(ev==='chat'){ if(CMT[uid] && now-CMT[uid]<30000) return; CMT[uid]=now; if(++CMTN>4000){ for(const k in CMT) if(now-CMT[k]>30000) delete CMT[k]; CMTN=Object.keys(CMT).length; } addBalls(1,name); TF.nc++; }
    else { if(FLW[uid]) return; FLW[uid]=1; addBalls(1,name); S.log.unshift({s:name+'　フォローありがとう！',t:5}); if(S.log.length>4) S.log.length=4; gLog(name+'：フォロー → 玉'+(S.x2T>0?2:1)); }
    return; }
  if(ev!=='gift') return; TF.ng++;
  const gd=d.giftDetails||d.extendedGiftInfo||d.gift||{}, id=d.giftId!=null?d.giftId:(gd.id!=null?gd.id:gd.giftId), gname=d.giftName||gd.giftName||gd.name||('ID'+id), coins=d.diamondCount!=null?d.diamondCount:(gd.diamondCount!=null?gd.diamondCount:gd.diamond_count), gtype=d.giftType!=null?d.giftType:gd.giftType, rc=Math.max(1,parseInt(d.repeatCount,10)||1), end=!!d.repeatEnd;
  let n=rc; if(gtype===1){ const k=(d.uniqueId||u.uniqueId||name)+'|'+id, now=Date.now(), st=TF.streak[k], dup=!!(st && st.end && end && rc===st.c && now-st.t<800), last=(st && !st.end && now-st.t<7000)?st.c:0; n=dup?0:(rc>last?rc-last:(rc<last?rc:((!end && st && now-st.t>1500)?rc:0))); TF.streak[k]={c:rc,t:now,end}; }   /* 連続ギフト：前の続きなら増えた分だけ数える（クルーンと同じ数え方） */
  if(n<=0) return; gGift({id,name:gname,coins:coins!=null?Number(coins):null},name,Math.min(n,5000)); }
function gFind(gf){ const nn=gNorm(gf.name), en=gEn(gf.name); for(const g of GT){ if(gf.id!=null && GID[g[0]]!=null && String(GID[g[0]])===String(gf.id)) return g; } for(const g of GT){ if(gNorm(g[1])===nn || g[3].some(a=>gNorm(a)===nn || (en.length>=3 && gEn(a)===en))) return g; } return null; }
function gGift(gf,name,n){ const g=gFind(gf), c=gf.coins!=null?'（'+gf.coins+'コイン）':'';
  if(g){ if(gf.id!=null && GID[g[0]]==null){ GID[g[0]]=gf.id; try{ localStorage.setItem('pachi_gid',JSON.stringify(GID)); }catch(e){} }
    if(g[4]==='ball'){ addBalls(g[5]*n,name); gLog(name+'：'+gf.name+(n>1?' ×'+n:'')+c+' → 玉'+(g[5]*n*(S.x2T>0?2:1))+(S.x2T>0?'（2倍中）':'')); }
    else if(g[4]==='x2'){ S.x2T=Math.min(36000,S.x2T+g[5]*n); strobe(.4,'white'); se('don',1); S.log.unshift({s:name+'　玉数2倍タイム！',t:6}); gLog(name+'：'+gf.name+(n>1?' ×'+n:'')+c+' → 玉数2倍 '+(g[5]*n)+'秒'); }
    else if(g[4]==='kaku'){ S.kakuT=Math.min(36000,S.kakuT+g[5]*n); strobe(.4,'red'); se('don',1); se('ele2',.8); S.log.unshift({s:name+'　確変！',t:6}); gLog(name+'：'+gf.name+(n>1?' ×'+n:'')+c+' → 確変 '+(g[5]*n)+'秒'); }
    if(S.log.length>4) S.log.length=4; return; }
  /* 表にないギフト：1コイン＝1玉で入れる（どのギフトも必ず何か起きるように） */
  if(gf.coins>0){ addBalls(Math.min(100000,gf.coins*n),name); gLog(name+'：'+gf.name+(n>1?' ×'+n:'')+c+' → 玉'+(Math.min(100000,gf.coins*n)*(S.x2T>0?2:1))+'（表にないので 1コイン1玉'+(S.x2T>0?'・2倍中':'')+'）'); }
  else gLog('★分からなかったギフト：'+gf.name+'（コイン数が届かなかった）　送った人 '+name); }
window.__g={GT,TF,event:gEvent,gift:gGift,find:gFind,cloud:()=>({on:CLOUD.on,user:!!CLOUD.user,key:!!CLOUD.key})};
setTimeout(()=>{ const tb=document.getElementById('gTbl'); if(tb) tb.innerHTML=GT.map(g=>'<div><b>'+g[1]+'</b>'+(g[2]!=null?'（'+g[2]+'）':'')+' → '+(g[4]==='ball'?'玉'+g[5]:g[4]==='x2'?'玉数2倍 '+g[5]+'秒':'確変 '+g[5]+'秒')+'</div>').join('')+'<div>そのほかのギフト → 1コインで玉1</div>'+(FREE?'<div><b>コメント</b> → 玉1（同じ人は30秒に1回）</div><div><b>フォロー</b> → 玉1（同じ人は1回だけ）</div>':'');
  const cu=document.getElementById('gUser'), ck=document.getElementById('gKey'), cb=document.getElementById('gOn'), rb=document.getElementById('gRe'); if(!cb) return;
  cb.addEventListener('click',()=>{ if(CLOUD.on){ CLOUD.on=false; } else { CLOUD.user=cu.value.trim().replace(/^@/,''); CLOUD.key=ck.value.trim(); if(!CLOUD.user || !CLOUD.key){ TF.why='ユーザー名とAPIキーを両方入れてください'; gUI(); return; } CLOUD.on=true; } TF.why=''; TF.offline=false; try{ localStorage.setItem('pachi_cloud',JSON.stringify(CLOUD)); }catch(e){} TF.wait=3000; gConnect(); gUI(); });
  rb.addEventListener('click',()=>{ TF.wait=3000; TF.why=''; gConnect(); gUI(); }); gUI(); if(QS('demo')!=='1') gConnect(); },0);
}
