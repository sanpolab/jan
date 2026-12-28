// Cham Café ｜ 受信（core.js）とゲーム画面をつなぐ係。設定画面・テスト用ボタンもここ。
// つなぎ先は2つ：①TikFinity（このPCで動かしている時。ws://localhost:21213）②スマホ用のつなぎ先（ユーザー名とキーを、この端末にだけ保存して使う）。
// キーはコードにもアドレスにも書かない。端末の保存場所（cafe_cloud）にだけ置き、画面にも記録にも書き出しにも出さない。
;(function(){
const KEY='chamcafe.live.v1'
const defaults={mode:'live',repeat:'stack',shelf:18,sample:/\/pinocafe\//.test(location.pathname),followCup:true,likeBoost:true,joinKeyword:'',joinTier:0,maxPages:12,menu:null}
const CKEY='cafe_cloud'
const readCloud=()=>{try{return JSON.parse(localStorage.getItem(CKEY)||'{}')||{}}catch{return {}}}
let CLOUD=readCloud()
const cloudOn=()=>!!(CLOUD.on&&CLOUD.user&&CLOUD.key),srcName=()=>cloudOn()?'スマホ用のつなぎ先':'TikFinity'
const read=()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
const write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));return true}catch{return false}}
let settings=read()
// 12-27：同じ人がまた投げたら、後ろにもう1杯ふえる形を標準にする（1回だけ直して、あとは設定で変えられる）
if(!settings.mg1){settings.repeat='stack';settings.mg1=1;write(settings)}
// 12-27：棚は3段・18個にもどす（4個だけの案は取りやめ。1回だけ直して、あとは設定で変えられる）
if(!settings.mg5){settings.shelf=18;settings.mg5=1;write(settings)}
// 12-27：仕上げをランダムにする（保存ずみの表にも1回だけ入れる。あとは設定で段ごとに変えられる）
if(!settings.mg2){if(settings.menu&&settings.menu.tiers)settings.menu.tiers.forEach(t=>{if((t.toppings||[]).length)t.random=true});settings.mg2=1;write(settings)}
const asked=new URLSearchParams(location.search).get('mode')
const mode=['demo','mock','live'].includes(asked)?asked:['demo','mock','live'].includes(settings.mode)?settings.mode:'live'
const copy=x=>JSON.parse(JSON.stringify(x))
const rx=new ChamCore.Receiver()
let idleFor=0,sampleSeq=0,lastSample=''
let book=null,fileMenu={sides:[],tiers:[]},link='off',why='',chain=Promise.resolve()

// ---------- 名前と画像 ----------
const ICONS=['🐼','🐶','🐨','🦊','🐯','🐸','🦁','🐵','🐹','🐧','🐰','🐻','🐮','🐷','🐱','🐺','🐣']
const hash=s=>{let h=7;for(const ch of String(s))h=Math.imul(h,31)+ch.codePointAt(0)>>>0;return h}
const shortName=s=>{const a=Array.from(String(s||'').replace(/\s+/g,' ').trim());return (a.length>12?a.slice(0,11).join('')+'…':a.join(''))||'ゲスト'}
// 視聴者のアイコンをラテアート用に読みこむ。TikTokの画像サーバーは外からの読み出しを許しているので（2026-12-27 に本物で確認）、
// 許可つき（crossOrigin）で読む。届いたアドレスを順に全部ためし、だめなら時間をおいてもう一巡する。一度読めた人の画像は覚えておく。
const FACES=new Map(),PICLOG=[]
async function onePic(url,ms){
  const u=new URL(url);if(u.protocol!=='https:')throw 0
  const img=new Image();img.crossOrigin='anonymous';img.referrerPolicy='no-referrer';img.decoding='async';img.src=u.href
  await Promise.race([img.decode(),new Promise((_,no)=>setTimeout(no,ms))])
  if(!img.naturalWidth)throw 0
  const probe=document.createElement('canvas');probe.width=probe.height=1
  const g=probe.getContext('2d');g.drawImage(img,0,0,1,1);g.getImageData(0,0,1,1)   // ラテアートは色を読み出して描くので、読み出せるかをここで確かめる
  return img
}
async function avatar(userId,urls){
  if(FACES.has(userId))return FACES.get(userId)
  urls=(urls||[]).filter(Boolean)
  for(const ms of [7000,12000]){
    for(const url of urls){
      try{const img=await onePic(url,ms);FACES.set(userId,img);if(FACES.size>300)FACES.delete(FACES.keys().next().value);return img}catch{}
    }
    if(urls.length)await new Promise(ok=>setTimeout(ok,600))
  }
  return null
}

// ---------- 受信 → 本人の一杯 ----------
const canEdit=o=>cur===o&&!idle&&t<duration
// フォローで1杯出した人の記録（この端末に残す。フォローし直しても2杯目は出さない）
const FKEY='cafe_followed';let FOLLOWED;try{FOLLOWED=new Set(JSON.parse(localStorage.getItem(FKEY)||'[]'))}catch{FOLLOWED=new Set()}
function followCup(ev){
  // 同じ人かどうかは「ユーザーの番号」と「@のID」の両方で見る（どちらかが前と同じなら、フォローし直しとみなして何もしない）
  const keys=[ev.userId,ev.handle?'@'+ev.handle:''].filter(Boolean)
  if(!settings.followCup||keys.some(k=>FOLLOWED.has(k)))return
  const tier=book.menu.tiers.slice().sort((a,b)=>a.coins-b.coins)[0]
  const r=book.treat(ev,tier);if(r.action!=='new')return
  keys.forEach(k=>FOLLOWED.add(k));if(FOLLOWED.size>40000)FOLLOWED.delete(FOLLOWED.values().next().value)
  try{localStorage.setItem(FKEY,JSON.stringify([...FOLLOWED]))}catch{}
  book.note({...ev,giftId:'-',giftName:'フォロー',unitCoins:0,count:1},'注文','フォローのお礼（'+tier.name+'相当）');r.orders.forEach(enqueue);drawLog()
}
const SAID=new Map()      // その人のいちばん新しいコメント（メッセージカード用。この配信の間だけ覚える）
const cardText=s=>Array.from(String(s||'').replace(/\s+/g,' ').trim()).slice(0,26).join('')
function enqueue(order){
  (order.toppings||[]).forEach(ensureTop)
  order.name=shortName(order.name);if(order.deluxe)order.message=SAID.get(order.userId)||''
  order.icon=ICONS[hash(order.userId)%ICONS.length]
  const urls=order.avatarUrls&&order.avatarUrls.length?order.avatarUrls:order.avatarUrl?[order.avatarUrl]:[]
  const pic=avatar(order.userId,urls).then(img=>{
    if(img){order.img=img;try{show()}catch{}}     // 列に並んだ後で読めた時も、順番が来る前なら間に合う
    PICLOG.unshift({name:order.name,ok:!!img,had:urls.length});if(PICLOG.length>20)PICLOG.length=20
    try{drawPics()}catch{}
    return img})
  // 画像が読めるまで少し待ってから列に入れる（最大8秒。ほかの人の順番は変えない）
  // 豪華な一杯（100コインのハートポーズ）は優先：待ちの先頭に入れる（先に待っている豪華な一杯の後ろ。いま作っている一杯は止めない）
  if(order.deluxe){
    const w=book.waiting,i=w.indexOf(order);if(i>=0){w.splice(i,1);let k=0;while(k<w.length&&w[k].deluxe)k++;w.splice(k,0,order)}
    Promise.race([pic,new Promise(ok=>setTimeout(ok,8000))]).then(()=>{let k=0;while(k<queue.length&&queue[k].deluxe)k++;queue.splice(k,0,order);show()})
    return
  }
  chain=chain.then(()=>Promise.race([pic,new Promise(ok=>setTimeout(ok,8000))])).then(()=>{queue.push(order);show()})
}
function applyCurrent(o){        // 制作中の本人の一杯だけを書き換える
  if(cur!==o)return
  o.toppings.forEach(ensureTop);changeLevel(o.quality);active=new Set(o.toppings);badges()
  if(o.sideIndex!==sideIndex)beginDish(o.sideIndex,phase)
}
function handle(raw){
  if(mode==='demo'||!book)return
  const ev=rx.accept(raw);if(!ev)return
  if(ev.type==='gift'){
    const r=book.gift(ev)
    if(r.action==='new')r.orders.forEach(enqueue)
    else if(r.order&&!r.order.img&&ev.avatarUrls&&ev.avatarUrls.length)avatar(r.order.userId,ev.avatarUrls).then(img=>{if(img&&cur!==r.order){r.order.img=img;show()}})
    if(r.action==='upgrade-current')applyCurrent(r.order)
    else if(r.action==='upgrade-waiting')show()
    drawLog()
  }else if(ev.type==='follow'){followCup(ev)
  }else if(ev.type==='like'){
    if(settings.likeBoost&&cur&&cur.live&&cur.userId===ev.userId&&!idle&&t<duration)boost=3
  }else if(ev.type==='chat'){
    const said=cardText(ev.comment);if(said){SAID.delete(ev.userId);SAID.set(ev.userId,said);if(SAID.size>800)SAID.delete(SAID.keys().next().value)
      for(const o of book.waiting)if(o.userId===ev.userId&&o.deluxe&&!o.message)o.message=said}
    const word=String(settings.joinKeyword||'').trim()
    if(word&&ev.comment.includes(word)){const r=book.join(ev,Number(settings.joinTier)||0);if(r.action==='new')r.orders.forEach(enqueue)}
  }
}

// ---------- 受信元（今までのゲームと同じ2つ） ----------
function setLink(v){link=v;try{show()}catch{};drawState()}
const T={ws:null,tries:0,wait:3000,timer:0}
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
      const mm=/retry after (\d+)\s*s/i.exec(String(ev.reason||''));if(mm)T.wait=Math.min(600,(+mm[1])+3)*1000;else if(/not currently live|not live/.test(r))T.wait=40000}
    setLink('off');again()
  }
}
// ---------- 自動更新：新しい版が出ていたら、だれも待っていない時に読みこみ直す ----------
let RELOAD=false
setInterval(()=>{if(typeof VER!=='string')return;fetch('ver.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{t=t.trim();if(/^\d{4}-\d{6}$/.test(t)&&t!==VER)RELOAD=true}).catch(()=>{})},45000)
setInterval(()=>{if(RELOAD&&idle&&!queue.length&&!(book&&book.waiting.length)&&!document.querySelector('dialog[open]'))location.reload()},1000)

// ---------- ゲーム側から呼ばれる窓口 ----------
const linkText=()=>({on:'● つながっています',wait:'○ つないでいます…',off:'○ つないでいます…'+(cloudOn()?why:'（TikFinityを起動してください）')})[link]
window.ChamLive={
  mode,
  get shelf(){return mode==='demo'?18:Number(settings.shelf)===4?4:18},   // 棚に置く完成したラテの数（デモは18人ぶん）
  get maxPages(){return Math.max(1,Number(settings.maxPages)||12)},
  get replaceOld(){return settings.repeat!=='stack'},   // 「後ろにふえる」設定の時は、同じ人の前の一杯も棚に残す
  label(){return mode==='demo'?'DEMO':mode==='mock'?'TEST':link==='on'?'LIVE ●':'LIVE 未接続'},
  waitText(){return mode==='mock'?'テスト用ギフトを待っています':'ギフトをお待ちしています'},
  started(p){idleFor=0;if(book)book.start(p&&p.live&&!p.sample?p:null)},
  served(p){if(book&&p&&p.live&&!p.sample)book.finish(p)},
  // 注文がない時間が続いたら、見本の一杯を返す（カップ・ラテアート・トッピング・小皿はランダム。棚には置かない。注文が来たらそちらを優先）
  idle(dt){
    if(mode==='demo'||!settings.sample||!book||book.waiting.length)return null
    idleFor+=dt;if(idleFor<3.5)return null
    idleFor=0
    const tiers=book.menu.tiers.filter(t=>!t.deluxe),t=tiers[Math.floor(Math.random()*tiers.length)],sides=book.menu.sides||[]
    if(!t)return null
    const tops=t.random?ChamCore.rollToppings(t.toppings,Math.random,t.kinds||2):[...t.toppings];tops.forEach(ensureTop)
    let icon;do{icon=ICONS[Math.floor(Math.random()*ICONS.length)]}while(icon===lastSample&&ICONS.length>1);lastSample=icon
    return {live:true,sample:true,deluxe:false,userId:'sample:'+(++sampleSeq),name:'見本',icon,quality:t.quality,toppings:tops,sideIndex:t.side&&sides.length?Math.floor(Math.random()*sides.length):-1}
  },
  get random(){return mode!=='demo'},   // デモ以外はカップの種類を毎回ランダムにする
  guest(p){if(mode!=='demo')Object.assign(p,{live:true,deluxe:false,userId:'guest:'+Date.now(),quality:1,toppings:names.slice(0,11),sideIndex:-1});return p},
  inject(ev){if(mode==='mock')handle(ev)},
  get pics(){return PICLOG.slice()},
  get waiting(){return book?book.waiting.length:0}
}
ChamLive.ready=fetch('gift-menu.json?v=1228-212643').then(r=>r.json()).catch(()=>({sides:desserts.slice(),tiers:[]})).then(menu=>{
  fileMenu=ChamCore.cleanMenu(menu)
  // 12-27：保存ずみの表に100コインの豪華な段がなければ、1回だけ足す
  if(!settings.mg3){if(settings.menu&&settings.menu.tiers&&!settings.menu.tiers.some(t=>t.deluxe)){const d=fileMenu.tiers.find(t=>t.deluxe);if(d)settings.menu.tiers.push(copy(d))}settings.mg3=1;write(settings)}
  // 12-27：追加トッピング・立体ラテアートを保存ずみの表にも1回だけ入れる（同じコイン数の段の中身を新しい表に合わせる）
  if(!settings.mg4){if(settings.menu&&settings.menu.tiers)for(const t of settings.menu.tiers){const d=fileMenu.tiers.find(x=>x.coins===t.coins);if(d&&d.random){t.toppings=d.toppings.slice();t.kinds=d.kinds;t.random=true}}settings.mg4=1;write(settings)}
  // 12-28：ハートミー（1コイン）＝アイコンのラテアートに小皿（フード）つき を、保存ずみの表にも1回だけ足す
  if(!settings.mg6){if(settings.menu&&settings.menu.tiers&&!settings.menu.tiers.some(t=>ChamCore.sameGift?ChamCore.sameGift(t,'ハートミー'):t.name==='ハートミー')){const d=fileMenu.tiers.find(t=>t.name==='ハートミー');if(d){const i=settings.menu.tiers.findIndex(t=>t.coins>1);const at=i<0?settings.menu.tiers.length:i;settings.menu.tiers.splice(at,0,copy(d));if(Number(settings.joinTier)>=at)settings.joinTier=Number(settings.joinTier)+1}}settings.mg6=1;write(settings)}
  // 保存ずみの表の小皿が古い（品数が少ない）時は、新しい一覧に入れかえる
  if(settings.menu&&(settings.menu.sides||[]).length<fileMenu.sides.length){settings.menu.sides=fileMenu.sides.slice();write(settings)}
  book=new ChamCore.OrderBook({menu:settings.menu||fileMenu,mock:mode==='mock',repeat:settings.repeat,maxWaiting:1000,maxTotal:1000,canEdit})
  buildTest();connect()
})

// ---------- 画面の部品 ----------
const h=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k.startsWith('on'))e[k]=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v)}e.append(...kids.flat().filter(x=>x!=null));return e}
document.head.append(h('style',{},`
#liveGear,#liveHide{position:absolute;left:3cqw;top:39cqw;flex:none;padding:1.4cqw 2.4cqw;font-size:3cqw;opacity:.8}
#liveHide{top:46.5cqw}
#liveTest{display:flex;gap:1cqw;width:100%;margin-top:1.4cqw}
main.nobtn footer,main.nobtn #sound,main.nobtn #bgButton{visibility:hidden}
#bgBtns{display:block;width:100%;margin-top:12px;padding:11px 4px;font-size:13px;border-radius:12px}
main.nobtn #liveGear,main.nobtn #liveHide,main.nobtn #liveTest,main.nobtn #flipRack{display:none}
#liveTest{flex-wrap:wrap}#liveTest button{flex:1 0 17%;font-size:2.2cqw;padding:1.5cqw 0;white-space:nowrap;background:#20302bdf;border-color:#9fd8c088}
#liveSet{width:min(96vw,430px);max-height:94dvh;overflow:auto;padding:16px;text-align:left}
#liveSet h2{text-align:center}#liveSet h3{margin:16px 0 6px;font-size:13px;color:#ffd9a6}
#liveSet p{margin:4px 0;line-height:1.5}
#liveSet .row{display:flex;gap:6px;align-items:center;margin:6px 0;flex-wrap:wrap}
#liveSet .row>span{font-size:12px;flex:none}
#liveSet button{flex:1;border-radius:12px;padding:9px 4px;font-size:12px}
#liveSet button[aria-pressed=true]{background:#ffdfb3;color:#40200c}
#liveSet input,#liveSet select,#liveSet textarea{background:#1c100b;color:#fff3dd;border:1px solid #8a6a50;border-radius:8px;padding:7px 6px;font:13px system-ui;min-width:0}
#liveSet input[type=checkbox]{width:18px;height:18px;flex:none}
#liveSet textarea{width:100%;height:84px;font:11px ui-monospace,monospace}
#liveSet .tier{border:1px solid #6f5441;border-radius:14px;padding:8px;margin:8px 0;background:#33211a}
#liveSet .chips{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px;max-height:150px;overflow:auto}
#liveSet .chips button{padding:6px 0;font-size:11px;border-radius:9px}
#liveSet .log{font-size:11px;border-top:1px solid #5a4334;padding:5px 0;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#liveSet .log select{font-size:11px;padding:4px}
#liveSet .held{color:#ffb98a}#liveSet .ok{color:#bfe8c6}
#liveSet .foot{display:flex;gap:8px;position:sticky;bottom:-16px;background:#291811;padding:10px 0 2px;margin-top:12px}
#liveSet .foot .go{background:#96502d}
#liveSet .x{flex:none;width:34px}
`))
const section=document.querySelector('main section')
const gear=h('button',{id:'liveGear',textContent:'⚙ 連携',onclick:()=>openSettings()})
section.append(gear)
section.append(h('button',{id:'liveHide',textContent:'✕ ボタンを隠す',title:'ボタンを全部隠す。もどす時はスペースキー→「ボタンを出す」（H キーでも。スマホは画面を2回タップ）',onclick:()=>hideButtons(true)}))
const testBar=h('div',{id:'liveTest',hidden:true});section.append(testBar)
const dialog=h('dialog',{id:'liveSet'});document.body.append(dialog)
dialog.onclose=()=>{last=performance.now()}

// ---------- ボタンを全部隠す（配信に映さない時用）。画面の「ボタンを隠す」1つで隠れる。
// スペースキーは背景選択（backgrounds.js）が使う。ボタンをもどす時は、スペース→背景選択の中の「ボタンを出す」、または H キー、スマホは画面を2回タップ ----------
const stageMain=document.querySelector('main')
stageMain.classList.toggle('few',ChamLive.shelf<=6)
const bgBtns=h('button',{id:'bgBtns',onclick:()=>{hideButtons(!stageMain.classList.contains('nobtn'));backgroundPicker.close()}})
backgroundPicker.append(bgBtns)
const nameBtns=()=>{bgBtns.textContent=stageMain.classList.contains('nobtn')?'ボタンを出す':'ボタンを全部隠す'}
function hideButtons(on){if(on&&document.activeElement&&document.activeElement.blur)document.activeElement.blur();stageMain.classList.toggle('nobtn',on);nameBtns();try{localStorage.setItem('cafe_hide',on?'1':'0')}catch{}}
{const q=new URLSearchParams(location.search).get('btn');let on=false;try{on=localStorage.getItem('cafe_hide')==='1'}catch{};if(q==='0')on=true;if(q==='1')on=false;stageMain.classList.toggle('nobtn',on);nameBtns()}
let lastTap=0
document.addEventListener('pointerdown',e=>{if(!stageMain.classList.contains('nobtn')||document.querySelector('dialog[open]'))return;const now=performance.now();if(now-lastTap<400){hideButtons(false);lastTap=0}else lastTap=now})
document.addEventListener('keydown',e=>{if((e.key==='h'||e.key==='H')&&!dialog.open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))hideButtons(!stageMain.classList.contains('nobtn'))})

// ---------- うっすら「AI学習禁止」の透かし。ゲームの上に1枚かぶせて、配信の映像に残す（?mka=0 で消せる。数字で濃さ） ----------
{const v=parseFloat(new URLSearchParams(location.search).get('mka')),alpha=isFinite(v)?Math.max(0,Math.min(.5,v)):.055
 if(alpha>0){const c=h('canvas',{id:'wm',width:800,height:1420}),x=c.getContext('2d')
  c.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:30;pointer-events:none;opacity:'+alpha
  x.translate(400,710);x.rotate(-.28);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle'
  for(let r=-12;r<=12;r++){const o=(r%2)*210;x.font='bold '+(r%2?'25px':'31px')+" system-ui,'Hiragino Sans','Noto Sans JP',sans-serif";for(let q=-2;q<=2;q++)x.fillText(r%2?'無断複製・AI学習禁止':'AI学習禁止　NO AI TRAINING',q*560+o,r*112)}
  stageMain.append(c)}}

// ---------- テスト用ボタン（実ギフトは使わない） ----------
let testSeq=0,lastTester=null,samePerson=false
const TEST_NAMES=['むぎ','そら','もも','あお','りん','はる','ゆず','こはる','なぎ','つむぎ']
function buildTest(){
  testBar.hidden=mode!=='mock';if(mode!=='mock'||!book)return
  const who=h('button',{textContent:samePerson?'同じ人':'新しい人',title:'投げる人を切り替え',onclick:()=>{samePerson=!samePerson;buildTest()}})
  const gifts=book.menu.tiers.filter(t=>t.mockId).map(t=>h('button',{textContent:t.coins+Array.from(t.name).slice(0,2).join(''),title:t.name+'（テスト）',onclick:()=>{
    if(!samePerson||!lastTester){testSeq++;lastTester={userId:'TEST-USER-'+testSeq,displayName:TEST_NAMES[(testSeq-1)%TEST_NAMES.length]}}
    handle({type:'gift',eventId:'test-'+Date.now()+'-'+Math.random(),...lastTester,giftId:t.mockId,giftName:t.name,unitCoins:t.coins,count:1})}}))
  const follow=h('button',{textContent:'フォロー',title:'フォローされた時のテスト（同じ人は1回だけ）',onclick:()=>{if(!samePerson||!lastTester){testSeq++;lastTester={userId:'TEST-USER-'+testSeq,displayName:TEST_NAMES[(testSeq-1)%TEST_NAMES.length]}}handle({type:'follow',eventId:'fol-'+Date.now()+'-'+Math.random(),...lastTester})}})
  const heart=h('button',{textContent:'♥本人',title:'いま作っている人からのいいね',onclick:()=>{if(cur&&cur.userId)handle({type:'like',eventId:'like-'+Date.now(),userId:cur.userId,count:1})}})
  const demo=h('button',{textContent:'▶見本',title:'見本の8件を流す（5杯できれば正常）',onclick:async()=>{
    const text=await fetch('mock-events.jsonl').then(r=>r.text()).catch(()=>'')
    text.trim().split('\n').filter(Boolean).forEach((line,i)=>setTimeout(()=>{try{handle(JSON.parse(line))}catch{}},i*250))}})
  testBar.replaceChildren(who,...gifts,follow,heart,demo)
}

// ---------- 設定画面 ----------
let draft=null,note=''
const tierLabel=t=>t.name+'（'+t.coins+'）'
function openSettings(){
  draft=copy(settings);draft.mode=mode;draft.menu=copy(settings.menu||fileMenu);draft.cloud={on:!!CLOUD.on,user:CLOUD.user||'',key:CLOUD.key||''};note=''
  paint();if(!dialog.open)dialog.showModal()
}
function drawState(){const e=dialog.querySelector('.state');if(e)e.textContent=mode==='live'?srcName()+'　'+linkText():mode==='mock'?'テスト中：実ギフトは使いません。下のボタンで試せます。':'デモ：自動で18人が回ります（ギフトはつながりません）。'}
function drawPics(){
  const box=dialog.querySelector('.pics');if(!box)return
  box.textContent=PICLOG.length?'アイコン：'+PICLOG.slice(0,6).map(x=>(x.ok?'○':x.had?'×読めず':'×届かず')+shortName(x.name)).join('　'):'アイコン：まだ誰も来ていません'
}
function drawLog(){
  const box=dialog.querySelector('.logs');if(!box||!book||!draft)return
  if(!book.log.length){box.replaceChildren(h('p',{textContent:'まだ届いていません。'}));return}
  box.replaceChildren(...book.log.slice(0,12).map(x=>{
    const row=h('div',{class:'log'},
      h('span',{class:x.result==='保留'||x.result==='見送り'?'held':'ok',textContent:x.result+(x.detail?'：'+x.detail:'')}),
      h('span',{textContent:shortName(x.name)+' ／ '+(x.giftName||'名前なし')+' ／ ID '+x.giftId+' ／ '+x.unitCoins+'コイン ×'+x.count}))
    if(mode==='live'&&x.result==='保留'){
      const pick=h('select',{},h('option',{value:'',textContent:'このギフトを入れる段…'}),...draft.menu.tiers.map((t,i)=>h('option',{value:i,textContent:tierLabel(t)})))
      pick.onchange=()=>{const t=draft.menu.tiers[pick.value];if(!t)return
        t.liveId=String(x.giftId);if(x.giftName&&!(t.names||[]).includes(x.giftName))t.names=[...(t.names||[]),x.giftName]
        note='「'+tierLabel(t)+'」に「'+(x.giftName||'ID '+x.giftId)+'」を入れました。'+(Number(x.unitCoins)!==t.coins?'単価が違います（表 '+t.coins+' ／ 届いた '+x.unitCoins+'）。単価は自動では直しません。':'')+'「保存」で反映します。'
        paint()}
      row.append(pick)
    }
    return row}))
}
function paint(){
  const m=draft.menu
  const modeBtn=(v,text)=>h('button',{textContent:text,'aria-pressed':String(draft.mode===v),onclick:()=>{draft.mode=v;paint()}})
  const tiers=m.tiers.map((t,i)=>{
    const chips=ChamCore.ALL_TOPPINGS.map(n=>h('button',{textContent:n,'aria-pressed':String(t.toppings.includes(n)),onclick:()=>{t.toppings=t.toppings.includes(n)?t.toppings.filter(x=>x!==n):[...t.toppings,n];paint()}}))
    return h('div',{class:'tier'},
      h('div',{class:'row'},
        h('input',{value:t.name,style:'flex:2',placeholder:'ギフト名',oninput:e=>t.name=e.target.value}),
        h('input',{value:t.coins,type:'number',min:1,style:'width:64px',title:'1個のコイン数',oninput:e=>t.coins=Number(e.target.value)}),
        h('span',{textContent:'コイン'}),
        h('button',{class:'x',textContent:'✕',title:'この段を消す',onclick:()=>{m.tiers.splice(i,1);paint()}})),
      h('div',{class:'row'},
        h('span',{textContent:'別名'}),
        h('input',{value:(t.names||[]).join('、'),style:'flex:1',placeholder:'届く名前（、で区切る）',title:'TikTokから届くギフト名。英語名などを「、」で区切って足せます',oninput:e=>t.names=e.target.value.split(/[、,，]/).map(x=>x.trim()).filter(Boolean)}),
        h('span',{textContent:'画質'}),
        h('select',{onchange:e=>t.quality=Number(e.target.value)},...['粗め','標準','極細'].map((q,k)=>h('option',{value:k,textContent:q,selected:t.quality===k})))),
      h('div',{class:'row'},
        h('span',{textContent:'仕上げ '+t.toppings.length+'種'}),
        h('button',{textContent:'なし',onclick:()=>{t.toppings=[];paint()}}),
        h('button',{textContent:'全部',onclick:()=>{t.toppings=ChamCore.ALL_TOPPINGS.slice();paint()}}),
        h('input',{type:'checkbox',checked:t.side,onchange:e=>t.side=e.target.checked}),h('span',{textContent:'小皿つき'})),
      h('div',{class:'row'},h('input',{type:'checkbox',checked:!!t.deluxe,onchange:e=>t.deluxe=e.target.checked}),h('span',{textContent:'豪華（大きいカップ＋メッセージカード）'})),
      h('div',{class:'row'},h('input',{type:'checkbox',checked:!!t.random,onchange:e=>t.random=e.target.checked}),h('span',{textContent:'ランダム：立体ラテアート1つ＋トッピング'}),h('input',{type:'number',min:1,max:34,value:t.kinds||2,style:'width:52px',oninput:e=>t.kinds=Number(e.target.value)}),h('span',{textContent:'種類以上'})),
      h('div',{class:'chips'},chips))
  })
  const out=h('textarea',{placeholder:'「書き出し」で今の表がここに出ます。別のPCへ移す時はこの文字を写して「読み込み」。'})
  dialog.replaceChildren(...[
    h('h2',{textContent:'ギフト連携の設定'}),
    h('div',{class:'row'},modeBtn('demo','デモ'),modeBtn('mock','テスト'),modeBtn('live','本番（LIVE）')),
    h('p',{class:'state'}),
    h('div',{class:'row'},h('button',{textContent:'ボタンを全部隠す（もどす時はスペース→「ボタンを出す」／2回タップ）',onclick:()=>{dialog.close();hideButtons(true)}})),
    note?h('p',{class:'held',textContent:note}):null,
    h('h3',{textContent:'ギフト表（ギフトの名前と単価の両方が合った時だけ、投げた本人の一杯に反映）'}),
    ...tiers,
    h('div',{class:'row'},h('button',{textContent:'＋ 段を追加',onclick:()=>{m.tiers.push({name:'新しいギフト',coins:1,mockId:'TEST_NEW_'+Date.now(),liveId:null,names:[],quality:1,toppings:[],random:false,kinds:2,deluxe:false,side:false});paint()}}),
      h('button',{textContent:'最初の表に戻す',onclick:()=>{draft.menu=copy(fileMenu);note='最初の表に戻しました。「保存」で反映します。';paint()}})),
    h('h3',{textContent:'ルール'}),
    h('div',{class:'row'},h('span',{textContent:'同じ人がまた投げた時'}),
      h('select',{style:'flex:1',onchange:e=>draft.repeat=e.target.value},
        h('option',{value:'stack',textContent:'後ろにもう1杯ふえる（1個ごとに1杯・待ちは1000杯まで）',selected:draft.repeat==='stack'}),
        h('option',{value:'upgrade',textContent:'1人1杯（上のギフトなら格上げ・下げない）',selected:draft.repeat==='upgrade'}))),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.sample,onchange:e=>draft.sample=e.target.checked}),h('span',{textContent:'注文がない間は、見本のラテを自動で作る（注文が来たらそちらを優先）'})),
    h('div',{class:'row'},h('span',{textContent:'棚に置く完成したラテ'}),
      h('select',{style:'flex:1',onchange:e=>draft.shelf=Number(e.target.value)},
        h('option',{value:18,textContent:'18個（3段）',selected:Number(draft.shelf)!==4}),
        h('option',{value:4,textContent:'4個（上に1列だけ）',selected:Number(draft.shelf)===4}))),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.followCup,onchange:e=>draft.followCup=e.target.checked}),h('span',{textContent:'フォローで1杯（いちばん安い段と同じ・1人1回だけ）'})),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.likeBoost,onchange:e=>draft.likeBoost=e.target.checked}),h('span',{textContent:'いいねで加速（作っている本人のいいねだけ）'})),
    h('div',{class:'row'},h('span',{textContent:'参加キーワード'}),
      h('input',{value:draft.joinKeyword,style:'flex:1',placeholder:'空なら使わない',oninput:e=>draft.joinKeyword=e.target.value}),
      h('select',{onchange:e=>draft.joinTier=Number(e.target.value)},...m.tiers.map((t,i)=>h('option',{value:i,textContent:t.name+'相当',selected:Number(draft.joinTier)===i})))),
    h('h3',{textContent:'スマホだけで配信する時（PCのTikFinityを使う時は空のまま）'}),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.cloud.on,onchange:e=>draft.cloud.on=e.target.checked}),h('span',{textContent:'スマホ用のつなぎ先を使う'})),
    h('div',{class:'row'},h('span',{textContent:'ユーザー名'}),h('input',{value:draft.cloud.user||'',style:'flex:1',placeholder:'配信するTikTokのID（@なし）',autocapitalize:'off',oninput:e=>draft.cloud.user=e.target.value.trim()})),
    h('div',{class:'row'},h('span',{textContent:'キー'}),h('input',{type:'password',value:draft.cloud.key||'',style:'flex:1',placeholder:'この端末にだけ保存されます',autocomplete:'off',oninput:e=>draft.cloud.key=e.target.value.trim()})),
    h('h3',{textContent:'届いたギフト（新しい順）'}),
    h('p',{class:'pics'}),
    h('div',{class:'logs'}),
    h('h3',{textContent:'表の持ち運び'}),
    out,
    h('div',{class:'row'},h('button',{textContent:'書き出し',onclick:()=>{out.value=JSON.stringify(ChamCore.cleanMenu(m),null,1);out.select()}}),
      h('button',{textContent:'読み込み',onclick:()=>{try{const v=ChamCore.cleanMenu(JSON.parse(out.value));if(!v.tiers.length)throw 0;draft.menu=v;note='読み込みました。「保存」で反映します。'}catch{note='読み込めませんでした。書き出した文字をそのまま貼ってください。'}paint()}})),
    h('div',{class:'foot'},h('button',{textContent:'閉じる',onclick:()=>dialog.close()}),h('button',{class:'go',textContent:'保存',onclick:save}))].flat().filter(Boolean))
  drawState();drawLog();drawPics()
}
function save(){
  const menu=ChamCore.cleanMenu(draft.menu)
  if(!menu.tiers.length){note='ギフトが1つもありません。';return paint()}
  if(!menu.sides.length)menu.sides=fileMenu.sides.slice()
  const ids=menu.tiers.filter(t=>t.liveId).map(t=>t.liveId+':'+t.coins)
  if(new Set(ids).size!==ids.length){note='同じ本番IDと単価の段が2つあります。どちらかを直してください。';return paint()}
  const shelfMoved=(Number(draft.shelf)===4?4:18)!==ChamLive.shelf&&mode!=='demo'
  const next={...settings,sample:!!draft.sample,shelf:Number(draft.shelf)===4?4:18,followCup:!!draft.followCup,repeat:draft.repeat,likeBoost:!!draft.likeBoost,joinKeyword:String(draft.joinKeyword||'').slice(0,20),
    joinTier:Math.min(menu.tiers.length-1,Number(draft.joinTier)||0),menu,mode:draft.mode}
  if(!write(next)){note='このブラウザでは保存できませんでした（ページを閉じると元に戻ります）。'}
  settings=next
  const c={on:!!draft.cloud.on,user:String(draft.cloud.user||'').replace(/^@/,'').slice(0,40),key:String(draft.cloud.key||'').slice(0,200)}
  const moved=c.on!==!!CLOUD.on||c.user!==(CLOUD.user||'')||c.key!==(CLOUD.key||'')
  if(moved){CLOUD=c;try{localStorage.setItem(CKEY,JSON.stringify(c))}catch{}}
  if(draft.mode!==mode||shelfMoved){const u=new URL(location.href);u.searchParams.delete('mode');location.href=u.href;return}
  if(book){book.setMenu(menu);book.repeat=settings.repeat}
  if(moved){T.tries=0;T.wait=3000;why='';connect()}
  buildTest();dialog.close()
}
})()
