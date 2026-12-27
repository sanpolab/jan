// 閉館後の肖像 ｜ TikTok LIVE のギフト → 贈った人のアイコンを、届いた順に描く係。
// 受信の変換・重複除去・連投の差分は core.js（Cham Café と同じ部品）。つなぎ先は TikFinity（このPC）か、スマホ用のつなぎ先。
// キーはコードにもアドレスにも書かない。端末の保存場所（portrait_cloud）にだけ置く。
;(function(){
const $=id=>document.getElementById(id),KEY='portrait.live.v1',CKEY='portrait_cloud'
const STYLES=['鉛筆デッサン','水彩画','油絵','ステンドグラス','渦巻く厚塗り','呪われた肖像画','黄金の肖像画']
const EVENTS=['異変なし','呪いの視線','血の肖像画','幽霊画','生きた肖像画','禁断の名画']
const FRAMES=['古木と銀鋲','白百合','金葉の彫刻','蒼玉の聖堂','黄金の向日葵','黒茨と薔薇','翠玉の王冠','貝殻の宮殿']
const defaults={mode:'live',perGift:true,maxWaiting:1000,menu:null}
const read=()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
const write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));return true}catch{return false}}
let settings=read(),CLOUD={};try{CLOUD=JSON.parse(localStorage.getItem(CKEY)||'{}')||{}}catch{}
const asked=new URLSearchParams(location.search).get('mode')
const MODES=['demo','mock','live'],mode=MODES.includes(asked)?asked:MODES.includes(settings.mode)?settings.mode:'live'
const copy=x=>JSON.parse(JSON.stringify(x)),clampInt=(v,a,b)=>Math.max(a,Math.min(b,Math.round(Number(v)||0)))
const cloudOn=()=>!!(CLOUD.on&&CLOUD.user&&CLOUD.key),srcName=()=>cloudOn()?'スマホ用のつなぎ先':'TikFinity'
const rx=new ChamCore.Receiver()
let fileMenu={tiers:[]},menu={tiers:[]},link='off',why=''
const waiting=[],LOG=[],PICLOG=[]         // waiting：届いた順の注文（軽い情報だけ。絵の下ごしらえは順番が来る直前にする）
let feeding=false,seq=0,current=null

// ---------- ギフト表 ----------
function cleanMenu(raw){
  const tiers=(Array.isArray(raw&&raw.tiers)?raw.tiers:[]).map(t=>({
    name:String(t.name??'').slice(0,24),coins:Number(t.coins),
    names:[...new Set((Array.isArray(t.names)?t.names:[]).map(x=>String(x).trim().slice(0,24)).filter(Boolean))].slice(0,12),
    mockId:t.mockId==null||t.mockId===''?null:String(t.mockId),liveId:t.liveId==null||t.liveId===''?null:String(t.liveId),
    style:clampInt(t.style,0,6),rim:clampInt(t.rim,-1,7),effect:clampInt(t.effect,0,5)
  })).filter(t=>t.name&&Number.isFinite(t.coins)&&t.coins>0)
  return {tiers}
}
// テスト：テスト用ID。本番：ギフトの名前（または登録したID）。どちらも単価が合う段がちょうど1つの時だけ。合計金額で上の段に上げたりしない
function findTier(ev){
  if(ev.giftId==null||ev.giftId==='')return {reason:'情報不足'}
  const same=menu.tiers.filter(t=>mode==='mock'?t.mockId!=null&&t.mockId===String(ev.giftId):(t.liveId!=null&&t.liveId===String(ev.giftId))||ChamCore.sameGift(t,ev.giftName))
  if(!same.length)return {reason:'未登録'}
  const hit=same.filter(t=>ev.unitCoins===t.coins)
  if(!hit.length)return {reason:'単価違い'}
  if(hit.length>1)return {reason:'表が重複'}
  return {tier:hit[0]}
}
function note(ev,result,detail){LOG.unshift({name:ev.displayName||'',giftId:ev.giftId,giftName:ev.giftName||'',unitCoins:ev.unitCoins,count:ev.count||1,result,detail});if(LOG.length>40)LOG.length=40;drawLog()}

// ---------- アイコン画像 ----------
const ICONS=['🐼','🐶','🐨','🦊','🐯','🐸','🦁','🐵','🐹','🐧','🐰','🐻','🐮','🐷','🐱','🐺','🐣']
const hash=s=>{let h=7;for(const ch of String(s))h=Math.imul(h,31)+ch.codePointAt(0)>>>0;return h}
const FACES=new Map()
async function onePic(url,ms){
  const u=new URL(url,location.href)
  if(u.protocol!=='https:'&&!(mode==='mock'&&u.origin===location.origin))throw 0     // 本番は https の画像だけ。テストの時だけ、このゲームに入っている見本の絵も使える
  const im=new Image();im.crossOrigin='anonymous';im.referrerPolicy='no-referrer';im.decoding='async';im.src=u.href
  await Promise.race([im.decode(),new Promise((_,no)=>setTimeout(no,ms))])
  if(!im.naturalWidth)throw 0
  const probe=document.createElement('canvas');probe.width=probe.height=1
  const g=probe.getContext('2d');g.drawImage(im,0,0,1,1);g.getImageData(0,0,1,1)        // 絵にするには色を読み出すので、読み出せるかをここで確かめる
  return im
}
async function avatar(userId,urls){
  if(FACES.has(userId))return FACES.get(userId)
  urls=(urls||[]).filter(Boolean)
  for(const ms of [7000,10000]){
    for(const url of urls){try{const im=await onePic(url,ms);FACES.set(userId,im);if(FACES.size>300)FACES.delete(FACES.keys().next().value);return im}catch{}}
    if(!urls.length)break
    await new Promise(ok=>setTimeout(ok,500))
  }
  return null
}
// アイコンが届かない・読めない時の代わりの絵（動物の絵文字）。制作は止めない
function standIn(userId){
  const a=document.createElement('canvas');a.width=a.height=420;const g=a.getContext('2d')
  const grd=g.createRadialGradient(210,190,30,210,210,300);grd.addColorStop(0,'#f3e3c4');grd.addColorStop(1,'#b99a72');g.fillStyle=grd;g.fillRect(0,0,420,420)
  g.font='250px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ICONS[hash(userId)%ICONS.length],210,228)
  return a
}

// ---------- 届いた順に、1枚ずつ下ごしらえして制作の列（q）へ ----------
async function feed(){
  if(feeding)return;feeding=true
  try{
    while(waiting.length&&q.length<1){
      const w=waiting[0]
      const pic=await avatar(w.userId,w.urls)
      PICLOG.unshift({name:w.name,ok:!!pic,had:w.urls.length});if(PICLOG.length>20)PICLOG.length=20
      let made
      try{made=order(pic||standIn(w.userId),w.name,w.tier.coins,0,{style:w.tier.style,rim:w.tier.rim,effect:w.tier.effect})}
      catch{made=order(standIn(w.userId),w.name,w.tier.coins,0,{style:w.tier.style,rim:w.tier.rim,effect:w.tier.effect})}
      made.uid=w.uid;made.live=true
      waiting.shift();q.push(made);state()
    }
  }finally{feeding=false}
}
function enqueue(ev,tier,units){
  let made=0
  for(let i=0;i<units&&waiting.length+q.length<settings.maxWaiting;i++){
    waiting.push({uid:'o'+(++seq),userId:ev.userId,name:String(ev.displayName||'Guest').replace(/\s+/g,' ').trim().slice(0,40)||'Guest',urls:ev.avatarUrls&&ev.avatarUrls.length?ev.avatarUrls:ev.avatarUrl?[ev.avatarUrl]:[],tier});made++
  }
  feed();state();return made
}
function handle(raw){
  if(mode==='demo')return
  const ev=rx.accept(raw);if(!ev||ev.type!=='gift')return
  const {tier,reason}=findTier(ev)
  if(!tier)return note(ev,'保留',reason)
  const made=enqueue(ev,tier,settings.perGift?Math.max(1,ev.count||1):1)
  note(ev,made?'注文':'見送り',made?tier.name+(made>1?' ×'+made:''):'待ちが上限')
}

// ---------- 受信元（今までのゲームと同じ2つ） ----------
const T={ws:null,tries:0,wait:3000,timer:0}
function setLink(v){link=v;state();drawState()}
function connect(){
  if(mode!=='live')return
  clearTimeout(T.timer);try{if(T.ws){T.ws.onclose=null;T.ws.close()}}catch{}
  T.tries++
  const url=cloudOn()?'wss://api.tik.tools?uniqueId='+encodeURIComponent(String(CLOUD.user).replace(/^@/,''))+'&apiKey='+encodeURIComponent(CLOUD.key):['ws://localhost:21213/','ws://127.0.0.1:21213/'][T.tries%2]
  const again=()=>{T.wait=Math.min(20000,T.wait*1.5);T.timer=setTimeout(connect,T.wait)}
  let ws;if(link!=='on')setLink('wait')
  try{ws=new WebSocket(url)}catch{setLink('off');return again()}
  T.ws=ws
  ws.onopen=()=>{T.tries=0;T.wait=3000;why='';setLink('on')}
  ws.onmessage=m=>{let msg;try{msg=JSON.parse(m.data)}catch{return}try{const ev=ChamCore.fromTikEvent(msg);if(ev)handle(ev)}catch{}}
  ws.onerror=()=>{}
  ws.onclose=ev=>{
    if(T.ws!==ws)return
    if(cloudOn()&&ev){const r=String(ev.reason||'').toLowerCase(),c=ev.code
      why=/not currently live|not live|offline/.test(r)?'（いまは配信していないようです）':/expired|evaluation|trial/.test(r)?'（キーの期限が切れています）':/limit|too many|concurrent|quota|rate/.test(r)||c===4429?'（同時につなげる数の上限です）':/key|unauthor|forbidden|auth|invalid/.test(r)||c===4401||c===4403?'（キーがちがうようです）':/not found|no such|user|unique/.test(r)?'（ユーザー名がちがうようです）':''
      if(/not currently live|not live/.test(r))T.wait=40000}
    setLink('off');again()
  }
}

// ---------- ゲーム側から呼ばれる窓口 ----------
window.PLive={
  mode,
  get hold(){return mode!=='demo'},          // 本番・テストでは、注文がない時に見本の猫を描かない（棚の作品を押し出さないため）
  idleRim:2,
  started(job){current=job&&job.live?job:null;state();feed()},
  done(job){if(current===job)current=null;state();feed()},
  inject(ev){if(mode==='mock')handle(ev)},
  get waiting(){return waiting.length+(typeof q==='undefined'?0:q.length)},
  get pics(){return PICLOG.slice()}
}
PLive.ready=fetch('gift-menu.json').then(r=>r.json()).catch(()=>({tiers:[]})).then(m=>{
  fileMenu=cleanMenu(m);menu=cleanMenu(settings.menu||fileMenu);if(!menu.tiers.length)menu=fileMenu
  buildTest();connect();state()
})

// ---------- 自動更新 ----------
let RELOAD=false
setInterval(()=>{if(typeof VER!=='string')return;fetch('ver.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{t=t.trim();if(/^\d{4}-\d{6}$/.test(t)&&t!==VER)RELOAD=true}).catch(()=>{})},45000)
setInterval(()=>{if(RELOAD&&!job&&!q.length&&!waiting.length&&!dialog.open)location.reload()},1000)

// ---------- 画面の部品 ----------
const h=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k.startsWith('on'))e[k]=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v)}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e}
document.head.append(h('style',{},`
main.liveOn nav,main.liveOn #rim,main.liveOn #nickname,main.liveOn footer label,main.liveOn #add,main.liveOn #quick,main.liveOn #points{display:none}
#pstate{position:absolute;right:2.5%;top:1.2%;font:bold clamp(10px,1.5dvh,14px) serif;letter-spacing:1px;color:#ffe6b8;text-shadow:0 1px 4px #000,0 0 2px #000;pointer-events:none}
main.nobtn footer,main.nobtn #ptools{visibility:hidden}
#ptools{position:absolute;left:2%;top:6.6%;display:flex;gap:4px}
main.liveOn #ptools{top:1%}
#ptools button{padding:5px 8px;font-size:clamp(10px,1.45dvh,13px);opacity:.85}
#ptest{position:absolute;left:0;right:0;bottom:9.6%;display:flex;flex-wrap:wrap;justify-content:center;gap:4px;padding:0 2%}
#ptest button{font-size:clamp(10px,1.45dvh,13px);padding:5px 7px;background:#16251fe6;border-color:#8fcbb488}
main.nobtn #ptest{display:none}
#pset{width:min(96vw,440px);max-height:94dvh;overflow:auto;padding:16px;text-align:left;background:#1b100c;color:#ffeac8;border:1px solid #b98f58;border-radius:14px;font:13px system-ui,sans-serif}
#pset::backdrop{background:#000a}
#pset h2{margin:0 0 8px;text-align:center;font:bold 18px serif}#pset h3{margin:16px 0 6px;font-size:13px;color:#ffd9a6}
#pset p{margin:4px 0;line-height:1.5}
#pset .row{display:flex;gap:6px;align-items:center;margin:6px 0;flex-wrap:wrap}#pset .row>span{font-size:12px;flex:none}
#pset button{flex:1;border-radius:10px;padding:9px 4px;font:12px system-ui,sans-serif}
#pset button[aria-pressed=true]{background:#ffdfb3;color:#40200c}
#pset input,#pset select,#pset textarea{display:block;background:#120a07;color:#fff3dd;border:1px solid #8a6a50;border-radius:8px;padding:7px 6px;font:13px system-ui,sans-serif;min-width:0}
#pset input[type=checkbox]{width:18px;height:18px;flex:none;padding:0}
#pset textarea{width:100%;height:80px;font:11px ui-monospace,monospace}
#pset .tier{border:1px solid #6f5441;border-radius:12px;padding:8px;margin:8px 0;background:#2a1a13}
#pset .log{font-size:11px;border-top:1px solid #5a4334;padding:5px 0;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#pset .held{color:#ffb98a}#pset .ok{color:#bfe8c6}
#pset .foot{display:flex;gap:8px;position:sticky;bottom:-16px;background:#1b100c;padding:10px 0 2px;margin-top:12px}#pset .foot .go{background:#864530}
#pset .x{flex:none;width:34px}
`))
const main=document.querySelector('main'),footer=document.querySelector('footer')
main.classList.toggle('liveOn',mode!=='demo')
const badge=h('div',{id:'pstate'});main.append(badge)
const testBar=h('div',{id:'ptest',hidden:true});main.append(testBar)
const dialog=h('dialog',{id:'pset'});document.body.append(dialog)
main.append(h('div',{id:'ptools'},h('button',{id:'pgear',textContent:'⚙ 連携',onclick:()=>openSettings()}),h('button',{id:'phide',textContent:'✕ ボタンを隠す',title:'ボタンを全部隠す。もどす時は H キー（スマホは画面を2回タップ）',onclick:()=>hideButtons(true)})))
function state(){badge.textContent=(mode==='demo'?'DEMO':mode==='mock'?'TEST':link==='on'?'LIVE ●':'LIVE 未接続')+(mode==='demo'?'':'　'+PLive.waiting+'人待ち')}
function hideButtons(on){if(on&&document.activeElement&&document.activeElement.blur)document.activeElement.blur();main.classList.toggle('nobtn',on);try{localStorage.setItem('portrait_hide',on?'1':'0')}catch{}}
{const v=new URLSearchParams(location.search).get('btn');let on=false;try{on=localStorage.getItem('portrait_hide')==='1'}catch{};if(v==='0')on=true;if(v==='1')on=false;main.classList.toggle('nobtn',on)}
let lastTap=0
document.addEventListener('pointerdown',()=>{if(!main.classList.contains('nobtn')||dialog.open)return;const now=performance.now();if(now-lastTap<400){hideButtons(false);lastTap=0}else lastTap=now})
document.addEventListener('keydown',e=>{if((e.key==='h'||e.key==='H')&&!dialog.open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))hideButtons(!main.classList.contains('nobtn'))})

// ---------- テスト用ボタン（実ギフトは使わない） ----------
let testSeq=0,lastTester=null,samePerson=false
const TEST_NAMES=['むぎ','そら','もも','あお','りん','はる','ゆず','こはる','なぎ','つむぎ']
function buildTest(){
  testBar.hidden=mode!=='mock';if(mode!=='mock')return
  const who=h('button',{textContent:samePerson?'同じ人':'新しい人',onclick:()=>{samePerson=!samePerson;buildTest()}})
  const gifts=menu.tiers.filter(t=>t.mockId).map(t=>h('button',{textContent:t.coins+' '+Array.from(t.name).slice(0,3).join(''),title:t.name+'（テスト）',onclick:()=>{
    if(!samePerson||!lastTester){testSeq++;lastTester={userId:'TEST-USER-'+testSeq,displayName:TEST_NAMES[(testSeq-1)%TEST_NAMES.length]}}
    handle({type:'gift',eventId:'test-'+Date.now()+'-'+Math.random(),...lastTester,avatarUrls:testSeq%3===1?['cat.jpg']:[],giftId:t.mockId,giftName:t.name,unitCoins:t.coins,count:1})}}))
  const demo=h('button',{textContent:'▶見本',title:'見本の4件を流す（同じものが2回届く分は1枚だけ。3枚できれば正常）',onclick:async()=>{
    const text=await fetch('mock.jsonl').then(r=>r.text()).catch(()=>'')
    text.trim().split('\n').filter(Boolean).forEach((line,i)=>setTimeout(()=>{try{const m=JSON.parse(line);handle({type:'gift',eventId:String(m.eventId),userId:String(m.userId),displayName:m.name,avatarUrls:m.avatar?[m.avatar]:[],giftId:String(m.giftId),giftName:'',unitCoins:Number(m.unitCoins),count:Number(m.count)||1})}catch{}},i*200))}})
  testBar.replaceChildren(who,...gifts,demo)
}

// ---------- 設定画面 ----------
let draft=null,msg=''
const linkText=()=>({on:'● つながっています',wait:'○ つないでいます…',off:'○ つないでいます…'+(cloudOn()?why:'（TikFinityを起動してください）')})[link]
function openSettings(){draft=copy(settings);draft.mode=mode;draft.menu=copy(menu);draft.cloud={on:!!CLOUD.on,user:CLOUD.user||'',key:CLOUD.key||''};msg='';paint();if(!dialog.open)dialog.showModal()}
function drawState(){const e=dialog.querySelector('.state');if(e)e.textContent=mode==='live'?srcName()+'　'+linkText():mode==='mock'?'テスト中：実ギフトは使いません。下のボタンで試せます。':'デモ：今までどおり、えらんだ写真を描きます（ギフトはつながりません）。'}
function drawLog(){
  const box=dialog.querySelector('.logs');if(!box||!draft)return
  const pics=dialog.querySelector('.pics');if(pics)pics.textContent=PICLOG.length?'アイコン：'+PICLOG.slice(0,6).map(x=>(x.ok?'○':x.had?'×読めず':'×届かず')+Array.from(x.name).slice(0,6).join('')).join('　'):'アイコン：まだ誰も来ていません'
  if(!LOG.length){box.replaceChildren(h('p',{textContent:'まだ届いていません。'}));return}
  box.replaceChildren(...LOG.slice(0,12).map(x=>{
    const row=h('div',{class:'log'},h('span',{class:x.result==='注文'?'ok':'held',textContent:x.result+(x.detail?'：'+x.detail:'')}),
      h('span',{textContent:Array.from(x.name).slice(0,10).join('')+' ／ '+(x.giftName||'名前なし')+' ／ '+x.unitCoins+'コイン ×'+x.count}))
    if(mode==='live'&&x.result==='保留'){
      const pick=h('select',{},h('option',{value:'',textContent:'このギフトを入れる段…'}),...draft.menu.tiers.map((t,i)=>h('option',{value:i,textContent:t.name+'（'+t.coins+'）'})))
      pick.onchange=()=>{const t=draft.menu.tiers[pick.value];if(!t)return;t.liveId=String(x.giftId);if(x.giftName&&!t.names.includes(x.giftName))t.names.push(x.giftName)
        msg='「'+t.name+'」に「'+(x.giftName||'ID '+x.giftId)+'」を入れました。'+(Number(x.unitCoins)!==t.coins?'単価が違います（表 '+t.coins+' ／ 届いた '+x.unitCoins+'）。単価は自動では直しません。':'')+'「保存」で反映します。';paint()}
      row.append(pick)}
    return row}))
}
function paint(){
  const m=draft.menu,opt=(list,val,first)=>[...(first?[h('option',{value:-1,textContent:first,selected:val===-1})]:[]),...list.map((n,i)=>h('option',{value:i,textContent:n,selected:val===i}))]
  const modeBtn=(v,text)=>h('button',{textContent:text,'aria-pressed':String(draft.mode===v),onclick:()=>{draft.mode=v;paint()}})
  const tiers=m.tiers.map((t,i)=>h('div',{class:'tier'},
    h('div',{class:'row'},h('input',{value:t.name,style:'flex:2',placeholder:'ギフト名',oninput:e=>t.name=e.target.value}),
      h('input',{value:t.coins,type:'number',min:1,style:'width:64px',title:'1個のコイン数',oninput:e=>t.coins=Number(e.target.value)}),h('span',{textContent:'コイン'}),
      h('button',{class:'x',textContent:'✕',title:'この段を消す',onclick:()=>{m.tiers.splice(i,1);paint()}})),
    h('div',{class:'row'},h('span',{textContent:'別名'}),h('input',{value:t.names.join('、'),style:'flex:1',placeholder:'届く名前（、で区切る）',oninput:e=>t.names=e.target.value.split(/[、,，]/).map(x=>x.trim()).filter(Boolean)})),
    h('div',{class:'row'},h('span',{textContent:'画風'}),h('select',{style:'flex:1',onchange:e=>t.style=Number(e.target.value)},opt(STYLES,t.style)),
      h('span',{textContent:'額縁'}),h('select',{style:'flex:1',onchange:e=>t.rim=Number(e.target.value)},opt(FRAMES,t.rim,'画風に合わせる'))),
    h('div',{class:'row'},h('span',{textContent:'異変'}),h('select',{style:'flex:1',onchange:e=>t.effect=Number(e.target.value)},opt(EVENTS,t.effect)))))
  const out=h('textarea',{placeholder:'「書き出し」で今の表がここに出ます。別のPCへ移す時はこの文字を写して「読み込み」。'})
  dialog.replaceChildren(...[
    h('h2',{textContent:'ギフト連携の設定'}),
    h('div',{class:'row'},modeBtn('demo','デモ'),modeBtn('mock','テスト'),modeBtn('live','本番（LIVE）')),
    h('p',{class:'state'}),
    msg?h('p',{class:'held',textContent:msg}):null,
    h('h3',{textContent:'ギフト表（ギフトの名前と単価の両方が合った時だけ、贈った人のアイコンを描く）'}),
    ...tiers,
    h('div',{class:'row'},h('button',{textContent:'＋ 段を追加',onclick:()=>{m.tiers.push({name:'新しいギフト',coins:1,names:[],mockId:'test-new-'+Date.now(),liveId:null,style:0,rim:-1,effect:0});paint()}}),
      h('button',{textContent:'最初の表に戻す',onclick:()=>{draft.menu=copy(fileMenu);msg='最初の表に戻しました。「保存」で反映します。';paint()}})),
    h('h3',{textContent:'ルール'}),
    h('div',{class:'row'},h('span',{textContent:'連投・同じ人がまた投げた時'}),h('select',{style:'flex:1',onchange:e=>draft.perGift=e.target.value==='1'},
      h('option',{value:'1',textContent:'1個ごとに1枚（後ろに並ぶ）',selected:!!draft.perGift}),h('option',{value:'0',textContent:'連投は何個でも1枚',selected:!draft.perGift}))),
    h('h3',{textContent:'スマホだけで配信する時（PCのTikFinityを使う時は空のまま）'}),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.cloud.on,onchange:e=>draft.cloud.on=e.target.checked}),h('span',{textContent:'スマホ用のつなぎ先を使う'})),
    h('div',{class:'row'},h('span',{textContent:'ユーザー名'}),h('input',{value:draft.cloud.user,style:'flex:1',placeholder:'配信するTikTokのID（@なし）',autocapitalize:'off',oninput:e=>draft.cloud.user=e.target.value.trim()})),
    h('div',{class:'row'},h('span',{textContent:'キー'}),h('input',{type:'password',value:draft.cloud.key,style:'flex:1',placeholder:'この端末にだけ保存されます',autocomplete:'off',oninput:e=>draft.cloud.key=e.target.value.trim()})),
    h('h3',{textContent:'届いたギフト（新しい順）'}),h('p',{class:'pics'}),h('div',{class:'logs'}),
    h('h3',{textContent:'表の持ち運び'}),out,
    h('div',{class:'row'},h('button',{textContent:'書き出し',onclick:()=>{out.value=JSON.stringify(cleanMenu(m),null,1);out.select()}}),
      h('button',{textContent:'読み込み',onclick:()=>{try{const v=cleanMenu(JSON.parse(out.value));if(!v.tiers.length)throw 0;draft.menu=v;msg='読み込みました。「保存」で反映します。'}catch{msg='読み込めませんでした。書き出した文字をそのまま貼ってください。'}paint()}})),
    h('div',{class:'foot'},h('button',{textContent:'閉じる',onclick:()=>dialog.close()}),h('button',{class:'go',textContent:'保存',onclick:save}))
  ].flat().filter(Boolean))
  drawState();drawLog()
}
function save(){
  const m=cleanMenu(draft.menu)
  if(!m.tiers.length){msg='ギフトが1つもありません。';return paint()}
  const keys=m.tiers.map(t=>ChamCore.norm(t.name)+':'+t.coins)
  if(new Set(keys).size!==keys.length){msg='同じ名前・同じ単価の段が2つあります。どちらかを直してください。';return paint()}
  settings={...settings,mode:draft.mode,perGift:!!draft.perGift,menu:m};write(settings);menu=m
  const c={on:!!draft.cloud.on,user:String(draft.cloud.user||'').replace(/^@/,'').slice(0,40),key:String(draft.cloud.key||'').slice(0,200)}
  const moved=c.on!==!!CLOUD.on||c.user!==(CLOUD.user||'')||c.key!==(CLOUD.key||'')
  if(moved){CLOUD=c;try{localStorage.setItem(CKEY,JSON.stringify(c))}catch{}}
  if(draft.mode!==mode){const u=new URL(location.href);u.searchParams.delete('mode');location.href=u.href;return}
  if(moved){T.tries=0;T.wait=3000;why='';connect()}
  buildTest();dialog.close()
}
state()
})()
