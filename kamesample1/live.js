// ウミガメ救出作戦 ｜ TikTok LIVE のギフト → ゲームの window.onGift(name, count) へ渡す係。
// ゲーム本体（Shore-v5-fx.html）には手を入れずに枠の中で動かし、このファイルは外側のページから関数を直接呼ぶだけ。
// ゲームの描画・音・操作・画面の部品には手を入れない。ボタンの代わり押しもしない。
// つなぎ先は TikFinity（このPC）か、スマホ用のつなぎ先。キーはファイルにもアドレスにも書かず、端末の保存場所にだけ置く。
;(function(){
'use strict'
const VER='1231-203743'   // 公開した版の番号（ver.txt と同じ値）
const C=window.ShoreCore,frame=document.getElementById('game');if(!C||!frame)return
const game=()=>{try{return frame.contentWindow}catch(e){return null}}
const KEY='shore.live.kamesample1',CKEY='shore_cloud_kamesample1',Q=new URLSearchParams(location.search)
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v&&typeof v==='object'?v:d}catch(e){return d}}
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
let table=C.cleanTable(load(KEY,{}).table),CLOUD=load(CKEY,{})
const cloudOn=()=>!!(CLOUD.on&&CLOUD.user&&CLOUD.key),srcName=()=>cloudOn()?'スマホ用のつなぎ先':'TikFinity'
const rx=new C.Receiver(),LOG=[],stats={received:0,applied:0,duplicate:0,held:0,units:{rose:0,perfume:0,donut:0}}
const PHONE=(()=>{try{return matchMedia('(pointer:coarse)').matches}catch(e){return false}})()
let link='off',why='',said='',dialog=null

// ---------- ゲームへ渡す（ゲームの準備ができるまでは、届いた順のまま待たせる） ----------
const pending=[],t0=performance.now()
const gameReady=()=>{const G=game();try{return !!G&&typeof G.onGift==='function'&&(performance.now()-t0>20000||(typeof G.ready==='function'&&!!G.ready()))}catch(e){return false}}
function flush(){
  if(!pending.length||!gameReady())return
  const G=game()
  while(pending.length){const p=pending.shift();try{G.onGift(p.name,p.delta)}catch(e){}}
}
setInterval(flush,200)
function applyGift(name,delta){
  if(!['rose','perfume','donut'].includes(name))return
  if(!Number.isSafeInteger(delta)||delta<1)return
  pending.push({name,delta});stats.applied++;stats.units[name]+=delta;flush()
}
function note(ev,result,detail){
  LOG.unshift({at:Date.now(),name:ev.displayName||'',giftId:ev.giftId,giftName:ev.giftName||'',unitCoins:ev.unitCoins,count:ev.count||1,total:ev.total||ev.count||1,result,detail:detail||''})
  if(LOG.length>40)LOG.length=40;drawLog()
}
// 届いた通知1件を処理する（本番もテストも同じ道を通る）
function handleMessage(msg){
  let ev;try{ev=C.fromTikEvent(msg)}catch(e){return}
  if(!ev)return
  stats.received++
  const fresh=rx.accept(ev)
  if(!fresh){stats.duplicate++;return}
  const {slot,how,reason}=C.findSlot(table,fresh)
  if(!slot){stats.held++;return note(fresh,'保留',reason)}
  applyGift(slot.key,fresh.count)
  popGift(fresh.displayName,slot.key,fresh.count)
  note(fresh,'反映',slot.label+' ×'+fresh.count+(fresh.total>fresh.count?'（連投の合計 '+fresh.total+'）':'')+(how==='単価'?'　※コイン数で判定':''))
}

// ---------- つなぐ・切れたら自動でつなぎ直す（ゲームは読み込み直さない・リセットしない） ----------
const T={ws:null,tries:0,wait:3000,timer:0}
// つなぎ先が返した理由を見せる用（キーらしい文字は消してから）
const hush=t=>{let v=String(t==null?'':t);if(CLOUD.key)v=v.split(CLOUD.key).join('＊＊＊');return v.replace(/tk_[A-Za-z0-9]{6,}/g,'＊＊＊').replace(/[\u0000-\u001f]/g,' ').slice(0,140)}
function setLink(v){link=v;drawBadge();drawState()}
function connect(){
  clearTimeout(T.timer);try{if(T.ws){T.ws.onclose=null;T.ws.close()}}catch(e){}
  if(Q.get('live')==='0'){T.ws=null;return setLink('off')}
  T.tries++
  const url=cloudOn()?'wss://api.tik.tools?uniqueId='+encodeURIComponent(String(CLOUD.user).replace(/^@/,''))+'&apiKey='+encodeURIComponent(CLOUD.key):['ws://localhost:21213/','ws://127.0.0.1:21213/'][T.tries%2]
  const again=()=>{T.timer=setTimeout(connect,T.wait);T.wait=Math.min(20000,T.wait*1.5)}
  let ws;if(link!=='on')setLink('wait')
  try{ws=new WebSocket(url)}catch(e){T.ws=null;setLink('off');return again()}
  T.ws=ws
  ws.onopen=()=>{T.tries=0;T.wait=3000;why='';said='';setLink('on')}
  ws.onmessage=m=>{let msg;try{msg=JSON.parse(m.data)}catch(e){return}
    if(cloudOn()&&msg&&(msg.event==='error'||msg.error||msg.type==='error')){const d=msg.data||msg;said=hush((d.code!=null?d.code+' ':'')+(d.message||d.error||d.reason||''));drawState()}
    handleMessage(msg)}
  ws.onerror=()=>{}
  ws.onclose=ev=>{
    if(T.ws!==ws)return
    if(cloudOn()&&ev){const r=(String(ev.reason||'')+' '+said).toLowerCase(),c=ev.code
      if(ev.reason||(c&&c!==1000&&c!==1005&&c!==1006))said=hush('番号'+c+(ev.reason?' '+ev.reason:''))+(said&&!ev.reason?' ／ '+said:'')
      else if(c===1006&&!said)said='番号1006（つなぐ前に切られました。キー・ユーザー名・電波のどれかです）'
      why=/not currently live|not live|offline/.test(r)?'（いまは配信していないようです）':/expired|evaluation|trial/.test(r)?'（キーの期限が切れています）':/limit|too many|concurrent|quota|rate/.test(r)||c===4429?'（同時につなげる数の上限です）':/key|unauthor|forbidden|auth|invalid/.test(r)||c===4401||c===4403?'（キーがちがうようです）':/not found|no such|user|unique/.test(r)?'（ユーザー名がちがうようです）':''
      if(/not currently live|not live/.test(r))T.wait=Math.max(T.wait,20000)}
    setLink('off');again()
  }
}
// 電波が戻った時・画面に戻った時は、待ち時間を飛ばしてすぐつなぎ直す
const hurry=()=>{if(link!=='on'&&Q.get('live')!=='0'){T.wait=3000;connect()}}
window.addEventListener('online',hurry)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)hurry()})

// ---------- 画面の部品（ゲームの画面には何も足さない。設定はアドレスに ?set=1 を付けた時だけ、外側のページに出す） ----------
const h=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k.startsWith('on'))e[k]=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v)}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e}
document.head.append(h('style',{},`
#slset{width:min(94vw,430px);max-height:92dvh;overflow:auto;padding:16px;text-align:left;background:#0c2a31;color:#eafffb;border:1px solid #7fd6c8;border-radius:14px;font:500 13px system-ui,sans-serif}
#slset::backdrop{background:#000a}
#slset h2{margin:0 0 8px;text-align:center;font:bold 18px system-ui,sans-serif;color:#bcffeb}
#slset h3{margin:16px 0 6px;font:bold 13px system-ui,sans-serif;color:#9fe9dc}
#slset p{margin:4px 0;line-height:1.55}
#slset .row{display:flex;gap:6px;align-items:center;margin:6px 0;flex-wrap:wrap}
#slset .row>span{font-size:12px;flex:none}
#slset button{flex:1;cursor:pointer;border-radius:10px;padding:9px 6px;font:bold 12px system-ui,sans-serif;background:#17454d;color:#fff;border:1px solid #ffffff44}
#slset button:active{transform:scale(.96)}
#slset input,#slset select{display:block;min-width:0;background:#061d22;color:#f2fffc;border:1px solid #5aa79c;border-radius:8px;padding:7px 6px;font:13px system-ui,sans-serif;box-sizing:border-box}
#slset input[type=checkbox]{width:18px;height:18px;flex:none;padding:0}
#slset .slot{border:1px solid #3f7f78;border-radius:12px;padding:8px;margin:8px 0;background:#103840}
#slset .slot b{display:inline;font:bold 14px system-ui,sans-serif}
#slset .log{font-size:11px;border-top:1px solid #2f5f5c;padding:5px 0;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#slset .held{color:#ffc79a}#slset .ok{color:#bff2c9}
#slset .foot{display:flex;gap:8px;position:sticky;bottom:-16px;background:#0c2a31;padding:10px 0 2px;margin-top:12px}
#slset .foot .go{background:#1f8a7a}
`))
dialog=h('dialog',{id:'slset'});document.body.append(dialog)
dialog.addEventListener('close',()=>{try{frame.focus()}catch(e){}})
function drawBadge(){}
// 配信ソフトに直接読ませる時用（?clean=1）：ゲームにもともとある「操作を隠す」の画面で始める。ゲームの中身は書き換えない
function whenLoaded(){
  try{frame.focus()}catch(e){}
  if(Q.get('clean')==='1')try{frame.contentDocument.querySelector('main').classList.add('clean')}catch(e){}
}
frame.addEventListener('load',whenLoaded);try{if(frame.contentDocument&&frame.contentDocument.readyState==='complete')whenLoaded()}catch(e){}

// ---------- ギフトの通知（投げた人の名前と増減数を、ゲーム画面の右はしにポンと出す。ゲームの外側に重ねるだけ） ----------
const UNIT={rose:100,perfume:-1000,donut:3000}
const pops=h('div',{id:'slpop'});document.body.append(pops)
document.head.append(h('style',{},`
#slpop{position:fixed;z-index:5;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;gap:calc(var(--u,4px)*1.3);overflow:hidden}
#slpop div{display:flex;align-items:center;gap:calc(var(--u,4px)*1.6);max-width:100%;box-sizing:border-box;background:#fffffff2;color:#24343a;border-radius:99px 0 0 99px;padding:calc(var(--u,4px)*.9) calc(var(--u,4px)*2.2) calc(var(--u,4px)*.9) calc(var(--u,4px)*.9);font:800 calc(var(--u,4px)*3.5)/1.15 "Hiragino Maru Gothic ProN","Hiragino Sans","Yu Gothic",system-ui,sans-serif;box-shadow:0 calc(var(--u,4px)*.5) calc(var(--u,4px)*1.6) #0006;animation:slin .34s cubic-bezier(.2,1.5,.4,1) both,slout .4s ease-in 2.7s both}
#slpop b{flex:none;border-radius:99px;padding:calc(var(--u,4px)*.7) calc(var(--u,4px)*2);color:#fff;font-weight:900;font-size:1.08em;letter-spacing:.02em}
#slpop .add b{background:#ff4b5c}#slpop .cut b{background:#18c49a}
#slpop span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@keyframes slin{from{transform:translateX(110%) scale(.7)}to{transform:none}}
@keyframes slout{to{transform:translateX(110%);opacity:0}}
`))
// ゲームの画面（縦長の枠）の位置に合わせる
function placePops(){try{const m=frame.contentDocument.querySelector('main').getBoundingClientRect(),f=frame.getBoundingClientRect();if(!m.width)return
  pops.style.cssText='left:'+(f.left+m.left+m.width*.34)+'px;width:'+(m.width*.66)+'px;top:'+(f.top+m.top+m.height*.44)+'px;max-height:'+(m.height*.26)+'px;--u:'+(m.width/100)+'px'}catch(e){}}
window.addEventListener('resize',placePops);frame.addEventListener('load',placePops);setInterval(placePops,1500)
// 「ピロリン」は効果音ラボの音。ゲームの音が入っている時（音有）だけ鳴らす
const chimes=[0,1,2,3].map(()=>{const a=new Audio();a.volume=.75;return a});let chimeI=0,chimeT=0
// 音のファイルは、ページの読み込みを待たせないよう少し後から取りに行く
setTimeout(()=>{fetch('snd/notify.mp3').then(r=>r.ok?r.blob():Promise.reject()).then(b=>{const u=URL.createObjectURL(b);chimes.forEach(a=>{a.src=u})}).catch(()=>{chimes.forEach(a=>{a.preload='none';a.src='snd/notify.mp3'})})},1200)
function chime(){try{const b=frame.contentDocument.getElementById('sound');if(!b||b.textContent!=='音有')return
  const now=performance.now();if(now-chimeT<90)return;chimeT=now;const a=chimes[chimeI++%chimes.length];if(!a.src)return;a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function popGift(name,key,count){
  const amt=(UNIT[key]||0)*count;if(!amt)return
  placePops()
  const who=Array.from(String(name||'')).slice(0,10).join('')
  const el=h('div',{class:amt>0?'add':'cut'},h('b',{textContent:(amt>0?'+':'−')+Math.abs(amt).toLocaleString()}),h('span',{textContent:who}))
  pops.append(el);while(pops.children.length>4)pops.firstChild.remove()
  setTimeout(()=>el.remove(),3150)
  if(amt>0)chime()
}

// ---------- 設定画面 ----------
let draft=null,msg=''
const copy=x=>JSON.parse(JSON.stringify(x))
const keyNote=k=>k?'いま入っているキー：'+k.length+'文字 ／ 最後の4文字「'+k.slice(-4)+'」':'キーはまだ入っていません。'
const linkText=()=>PHONE&&!cloudOn()?'○ まだつないでいません（下の3つを入れて「保存」を押してください）':Q.get('live')==='0'?'○ つないでいません（アドレスに live=0 が付いています）':({on:'● つながっています',wait:'○ つないでいます…',off:'○ つなぎ直しています…'+(cloudOn()?why:'（TikFinityを起動してください）')})[link]
function openSettings(){draft={table:copy(table),cloud:{on:!!CLOUD.on,user:CLOUD.user||'',key:CLOUD.key||''}};msg='';paint();if(!dialog.open)dialog.showModal()}
function drawState(){const e=dialog&&dialog.querySelector('.state');if(e)e.textContent=(PHONE&&!cloudOn()?'':srcName()+'　')+linkText()+(cloudOn()&&link!=='on'&&said?'　｜　相手の返事：'+said:'')}
function drawLog(){
  const box=dialog&&dialog.querySelector('.logs');if(!box||!draft)return
  const sum=dialog.querySelector('.sum');if(sum)sum.textContent='反映した合計：バラ '+stats.units.rose+'個 ／ 香水 '+stats.units.perfume+'個 ／ ドーナツ '+stats.units.donut+'個　（二重で届いて外した通知 '+stats.duplicate+'件）'
  if(!LOG.length){box.replaceChildren(h('p',{textContent:'まだ届いていません。'}));return}
  box.replaceChildren(...LOG.slice(0,12).map(x=>{
    const row=h('div',{class:'log'},h('span',{class:x.result==='反映'?'ok':'held',textContent:x.result+(x.detail?'：'+x.detail:'')}),
      h('span',{textContent:Array.from(x.name).slice(0,10).join('')+' ／ '+(x.giftName||'名前なし')+' ／ '+(Number.isFinite(x.unitCoins)?x.unitCoins:'?')+'コイン'}))
    if(x.result==='保留'&&(x.giftId||x.giftName)){
      const pick=h('select',{},h('option',{value:'',textContent:'このギフトを使うなら…'}),...draft.table.map((t,i)=>h('option',{value:i,textContent:t.label+'（'+t.effect+'）として受ける'})))
      pick.onchange=()=>{const t=draft.table[pick.value];if(!t)return
        if(x.giftId&&!t.ids.includes(String(x.giftId)))t.ids.push(String(x.giftId))
        if(x.giftName&&!t.names.includes(x.giftName))t.names.push(x.giftName)
        msg='「'+(x.giftName||'番号 '+x.giftId)+'」を「'+t.label+'」に入れました。「保存」で反映します。';paint()}
      row.append(pick)}
    return row}))
}
// テスト：TikFinityから届くのと同じ形の通知を作って、本番と同じ道に流す（実ギフトは使わない）
let testSeq=0
function testFire(key,counts,{dup=false}={}){
  const t=table.find(x=>x.key===key),run=++testSeq,user='TEST-'+run,group='tg'+Date.now()+'-'+run
  counts.forEach((c,i)=>setTimeout(()=>{
    const m={event:'gift',data:{uniqueId:'test'+run,userId:user,nickname:'テスト'+run,giftId:'test-'+key,giftName:t.names[0],diamondCount:t.coins,giftType:1,repeatCount:Math.abs(c),repeatEnd:c<0||i===counts.length-1,groupId:group,msgId:'tm'+run+'-'+i}}
    handleMessage(m);if(dup)handleMessage(copy(m))
  },i*260))
}
function paint(){
  const slots=draft.table.map(t=>h('div',{class:'slot'},
    h('div',{class:'row'},h('b',{textContent:t.label+'　'+t.effect}),h('span',{textContent:'1個 '+t.coins+'コイン'})),
    h('div',{class:'row'},h('span',{textContent:'届く名前'}),h('input',{value:t.names.join('、'),style:'flex:1',title:'TikTokから届くギフトの名前（、で区切る）',oninput:e=>t.names=e.target.value.split(/[、,，]/).map(x=>x.trim()).filter(Boolean)})),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!t.byPrice,onchange:e=>t.byPrice=e.target.checked}),h('span',{textContent:'名前が合わなくても、'+t.coins+'コインのギフトなら受ける'})),
    t.ids.length?h('div',{class:'row'},h('span',{textContent:'登録した番号：'+t.ids.join('、')}),h('button',{style:'flex:none',textContent:'番号を消す',onclick:()=>{t.ids=[];paint()}})):null))
  const tb=(text,fn,title)=>h('button',{textContent:text,title:title||'',onclick:fn})
  dialog.replaceChildren(...[
    h('h2',{textContent:'ギフト連携の設定'}),
    h('p',{textContent:'この画面は、スマホで画面を2本指で1秒長押しするか、アドレスの最後に ?set=1 を付けると出ます。ふだんの画面・配信の画面には出ません。'}),
    h('p',{class:'state'}),
    msg?h('p',{class:'held',textContent:msg}):null,
    h('h3',{textContent:'スマホだけで配信する時（PCのTikFinityを使う時は空のまま）'}),
    h('p',{textContent:'下の3つ（チェック・ユーザー名・キー）を入れて「保存」を押すと、自動でつながります。'}),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.cloud.on,onchange:e=>draft.cloud.on=e.target.checked}),h('span',{textContent:'スマホ用のつなぎ先を使う'})),
    h('div',{class:'row'},h('span',{textContent:'ユーザー名'}),h('input',{value:draft.cloud.user,style:'flex:1',placeholder:'配信するTikTokのID（@なし）',autocapitalize:'off',autocomplete:'off',oninput:e=>draft.cloud.user=e.target.value.trim()})),
    h('div',{class:'row'},h('span',{textContent:'キー'}),h('input',{type:'password',value:draft.cloud.key,style:'flex:1',placeholder:'この端末にだけ保存されます',autocomplete:'off',oninput:e=>{draft.cloud.key=e.target.value.replace(/\s+/g,'');const n=dialog.querySelector('.keynote');if(n)n.textContent=keyNote(draft.cloud.key)}})),
    h('p',{class:'keynote',textContent:keyNote(draft.cloud.key)}),
    h('h3',{textContent:'反応するギフト（バラ・香水・ドーナツ）'}),
    ...slots,
    h('div',{class:'row'},tb('最初の表に戻す',()=>{draft.table=C.cleanTable([]);msg='最初の表に戻しました。「保存」で反映します。';paint()})),
    h('h3',{textContent:'届いたギフト（新しい順）'}),h('p',{class:'sum'}),h('div',{class:'logs'}),
    h('h3',{textContent:'テスト（実ギフトは使いません。本番と同じ道を通します）'}),
    h('div',{class:'row'},tb('バラ ×1',()=>testFire('rose',[1])),tb('香水 ×1',()=>testFire('perfume',[1])),tb('ドーナツ ×1',()=>testFire('donut',[1]))),
    h('div',{class:'row'},tb('バラ連投 1→2→5→5',()=>testFire('rose',[1,2,5,-5]),'合計で＋500になるのが正解'),tb('同じ通知が2回届く',()=>testFire('rose',[1],{dup:true}),'＋100が1回だけ出るのが正解')),
    h('div',{class:'foot'},h('button',{textContent:'閉じる',onclick:()=>dialog.close()}),h('button',{class:'go',textContent:'保存',onclick:save}))
  ].flat().filter(Boolean))
  drawState();drawLog()
}
function save(){
  const t=C.cleanTable(draft.table),all=t.flatMap(x=>x.names.map(C.norm))
  if(new Set(all).size!==all.length){msg='同じ名前が2つのギフトに入っています。どちらかを消してください。';return paint()}
  table=t
  const ok=store(KEY,{table:t})
  const c={on:!!draft.cloud.on,user:String(draft.cloud.user||'').replace(/^@/,'').slice(0,40),key:String(draft.cloud.key||'').replace(/\s+/g,'').slice(0,200)}
  const moved=c.on!==!!CLOUD.on||c.user!==(CLOUD.user||'')||c.key!==(CLOUD.key||'')
  if(moved){CLOUD=c;store(CKEY,c);T.tries=0;T.wait=3000;why='';said='';connect()}
  if(!ok){msg='この端末に保存できませんでした（今だけ有効です）。';return paint()}
  dialog.close()
}

// ---------- 外から見える窓口（点検用。キーは出さない） ----------
window.ShoreLive={ver:VER,inject:handleMessage,open:()=>openSettings(),reconnect:connect,get link(){return link},get source(){return srcName()},get log(){return LOG.slice()},get stats(){return copy(stats)},get waiting(){return pending.length}}
connect()
// スマホ（指でさわる端末）で、まだスマホ用のつなぎ先を入れていない時は、開いた時に設定画面を出す（PC・配信ソフトでは出さない）
if(Q.get('set')==='1'||(PHONE&&!cloudOn()&&Q.get('live')!=='0'&&Q.get('clean')!=='1'&&Q.get('set')!=='0'))openSettings()
// ② スマホではアドレスを打ちにくいので、画面を2本指で1秒長押しすると設定画面が出る（ゲームの部品は足さない・ゲームの操作には使われていない動き）
let holdT=0
const holdOn=e=>{clearTimeout(holdT);if(e.touches&&e.touches.length===2&&!dialog.open)holdT=setTimeout(()=>openSettings(),1000)},holdOff=()=>clearTimeout(holdT)
function watchHold(doc){if(!doc||doc.__slHold)return;doc.__slHold=1;doc.addEventListener('touchstart',holdOn,{passive:true});for(const n of ['touchend','touchcancel'])doc.addEventListener(n,holdOff,{passive:true})}
watchHold(document);frame.addEventListener('load',()=>{try{watchHold(frame.contentDocument)}catch(e){}});try{if(frame.contentDocument&&frame.contentDocument.readyState==='complete'&&frame.contentDocument.querySelector('main'))watchHold(frame.contentDocument)}catch(e){}
// ③ 配信中にスマホの画面が勝手に消えないようにする（対応している端末だけ）
let wake=null
const keepAwake=()=>{try{if(navigator.wakeLock&&!document.hidden&&!wake)navigator.wakeLock.request('screen').then(w=>{wake=w;w.addEventListener('release',()=>{wake=null})}).catch(()=>{})}catch(e){}}
keepAwake();document.addEventListener('visibilitychange',keepAwake);for(const n of ['pointerdown','touchstart'])document.addEventListener(n,keepAwake,{passive:true})
})()
