// 深海蠱毒 ABYSS ｜ TikTok LIVE のギフト → 生き物の召喚（window.Abyss.summon）へ渡す係。ゲームの描画・戦闘には手を入れない。
// 虫版（蠱毒 KODOKU）・生き物版と同じ仕組みだが、設定の保存場所は深海専用（abyss…）。ほかの版の設定・キー・フォロー記録とは混ざらない。
// 受信の変換・重複除去・連投の差分は core.js。つなぎ先は TikFinity（このPC）か、スマホ用のつなぎ先。
// キーはコードにもアドレスにも書かない。端末の保存場所（abyss_cloud）にだけ置く。
;(function(){
const G=window.Abyss;if(!G||G.version!==1||!document.getElementById('water'))return
const $=id=>document.getElementById(id),KEY='abyss.live.v1',CKEY='abyss_cloud'
const defaults={mode:'live',perGift:true,maxWaiting:1000,menu:null,follow:''}   // follow：フォローで出す生き物（''で出さない）
const read=()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
const write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));return true}catch{return false}}
let settings=read(),CLOUD={};try{CLOUD=JSON.parse(localStorage.getItem(CKEY)||'{}')||{}}catch{}
const Q=new URLSearchParams(location.search),asked=Q.get('mode'),TRIAL=['new','intros','show','skills','reel','guide','rank','rig','fx','arts','traits','entry','practice'].some(k=>Q.has(k))||Q.has('legend')&&!asked   // 試用専用の画面ではギフトをつながない
const MODES=['demo','mock','live'],mode=TRIAL?'demo':MODES.includes(asked)?asked:MODES.includes(settings.mode)?settings.mode:'live'
const copy=x=>JSON.parse(JSON.stringify(x))
const cloudOn=()=>!!(CLOUD.on&&CLOUD.user&&CLOUD.key),srcName=()=>cloudOn()?'スマホ用のつなぎ先':'TikFinity'
const PACK='pack',SPECIES=G.roster.map(r=>r.species),LABEL=Object.fromEntries(G.roster.map(r=>[r.species,r.label]))
const short=sp=>Array.from(LABEL[sp]).slice(0,5).join('')
const rx=new ChamCore.Receiver()
let fileMenu={tiers:[]},menu={tiers:[]},link='off',why='',lastGift=0
// つなぎ先が返した理由をそのまま見せる用（キーらしい文字は消してから）。原因の切り分けに使う
let said=''
const hush=t=>{let v=String(t==null?'':t);if(CLOUD.key)v=v.split(CLOUD.key).join('＊＊＊');return v.replace(/tk_[A-Za-z0-9]{6,}/g,'＊＊＊').replace(/[\u0000-\u001f]/g,' ').slice(0,140)}
const waiting=[],LOG=[]          // waiting：届いた順の待機列（1口＝1件）。ゲームが受け付けたら外す
let looseSeq=0,summoned=0,blocked='',fileRev=0
// フォロー済みの記録（この端末に保存）。フォローし直しでは出さない。利用者IDと @ID の両方で覚える
const FKEY='abyss_followed';let FOLLOWED=[];try{const v=JSON.parse(localStorage.getItem(FKEY)||'[]');if(Array.isArray(v))FOLLOWED=v.filter(x=>typeof x==='string').slice(-6000)}catch{}
const FSET=new Set(FOLLOWED)
function firstFollow(ev){
  const ids=[String(ev.userId),ev.handle?'@'+ev.handle:''].filter(Boolean)
  if(ids.some(x=>FSET.has(x)))return false
  for(const x of ids){FSET.add(x);FOLLOWED.push(x)}
  if(FOLLOWED.length>6000)for(const x of FOLLOWED.splice(0,FOLLOWED.length-6000))if(!FOLLOWED.includes(x))FSET.delete(x)
  if(mode==='live')try{localStorage.setItem(FKEY,JSON.stringify(FOLLOWED))}catch{}
  return true
}

// ---------- ギフト表 ----------
function cleanMenu(raw){
  const tiers=(Array.isArray(raw&&raw.tiers)?raw.tiers:[]).map(t=>({
    name:String(t.name??'').slice(0,24),coins:Number(t.coins),
    names:[...new Set((Array.isArray(t.names)?t.names:[]).map(x=>String(x).trim().slice(0,24)).filter(Boolean))].slice(0,12),
    mockId:t.mockId==null||t.mockId===''?null:String(t.mockId),liveId:t.liveId==null||t.liveId===''?null:String(t.liveId),
    species:SPECIES.includes(t.species)?t.species:SPECIES[0],byPrice:!!t.byPrice
  })).filter(t=>t.name&&Number.isFinite(t.coins)&&t.coins>0)
  return {tiers}
}
// テスト：テスト用ID。本番：ギフトの名前（または登録したID）。どちらも単価が合う段がちょうど1つの時だけ。合計金額で上の生き物に上げたりしない
function findTier(ev){
  if(ev.giftId==null||ev.giftId==='')return {reason:'情報不足'}
  const same=menu.tiers.filter(t=>mode==='mock'?t.mockId!=null&&t.mockId===String(ev.giftId):(t.liveId!=null&&t.liveId===String(ev.giftId))||ChamCore.sameGift(t,ev.giftName))
  if(!same.length){
    // 名前がどの段にも合わない時：『値段だけで判定』の段のうち、単価がぴったり合う段がちょうど1つならその生き物を出す
    const price=mode==='mock'?[]:menu.tiers.filter(t=>t.byPrice&&ev.unitCoins===t.coins)
    return price.length===1?{tier:price[0]}:{reason:'未登録'}
  }
  let hit=same.filter(t=>ev.unitCoins===t.coins)
  // 「マネーガン」と「…（マネーガン以外）」のように一部だけ重なる段があっても、名前がぴったり同じ段を優先する
  if(hit.length>1){const k=ChamCore.norm(ev.giftName),just=hit.filter(t=>k&&[t.name,...t.names].some(n=>ChamCore.norm(n)===k));if(just.length===1)hit=just}
  if(!hit.length&&mode!=='mock'){
    // 名前（または登録したID）がぴったり同じ段が1つだけなら、届いた単価が表と違っていても召喚する（値段の変更や表の書きまちがいで無反応にしない）。
    // 「Rose Hand」と「Rose」のような一部だけ同じ名前は、単価が合わない限り出さない
    const k=ChamCore.norm(ev.giftName),exact=same.filter(t=>(t.liveId!=null&&t.liveId===String(ev.giftId))||(k&&[t.name,...t.names].some(n=>ChamCore.norm(n)===k)))
    if(exact.length===1)return {tier:exact[0],offPrice:true}
  }
  if(!hit.length){
    // 名前は一部だけ似ているが単価が合わない時も、『値段でも受ける』段のうち単価がぴったりの段がちょうど1つならその生き物を出す
    const price=mode==='mock'?[]:menu.tiers.filter(t=>t.byPrice&&ev.unitCoins===t.coins)
    return price.length===1?{tier:price[0]}:{reason:'単価違い'}
  }
  if(hit.length>1)return {reason:'表が重複'}
  return {tier:hit[0]}
}
// 殿堂入り決勝の回復ギフト（gift-menu.json の heal）。名前がぴったり同じで、単価も合う時だけ
let HEAL=[]
const hallPhase=()=>{try{return window.AbyssHall?window.AbyssHall.state().phase:'normal'}catch{return 'normal'}}
// 三つ巴の応援ギフト：回復3種（1コイン）と、席ごとの奥義3種（99コイン）。設定画面で足した名前・番号（settings.arena）も合わせて見る
let ULT=[]
const extraNames=i=>(Array.isArray(settings.arena)&&Array.isArray(settings.arena[i])?settings.arena[i]:[]).map(String)
function arenaHit(t,slot,ev){
  if(!t||ev.unitCoins!==t.coins)return false
  if(mode==='mock')return String(ev.giftId)===t.mockId
  const k=ChamCore.norm(ev.giftName||''),more=extraNames(slot)
  return (t.ids||[]).concat(more).some(x=>/^\d+$/.test(x)&&x===String(ev.giftId))||!!k&&[t.gift,...(t.names||[]),...more].some(n=>ChamCore.norm(n)===k)
}
const healSeat=ev=>HEAL.findIndex((t,i)=>arenaHit(t,i,ev))+1
const ultSeat=ev=>ULT.findIndex((t,i)=>t&&arenaHit(t,3+i,ev))+1
// 分かっているギフト番号をゲームへ登録する（席の下に出る名前もここから）。番号が分からない枠は空のまま（推測しない）。名前での判定は上の arenaHit
let arenaMissing=[]
function setupArena(){
  const rows=[]
  for(let i=0;i<3;i++)for(const [list,slot,unitCoins] of [[HEAL,i,1],[ULT,3+i,99]]){
    const t=list[i];if(!t)continue
    rows.push({seat:i+1,unitCoins,giftId:extraNames(slot).concat(t.ids||[]).find(x=>/^\d+$/.test(x))||null,label:t.gift})
  }
  const r=window.AbyssHall&&window.AbyssHall.configureGifts?window.AbyssHall.configureGifts(rows):{ok:false,missing:[]}
  arenaMissing=r.ok?r.missing:rows.map(x=>({seat:x.seat,unitCoins:x.unitCoins}))
  return r
}
// 奥義の受付がいっぱいの時だけ、同じ試合・同じ番号のまま少し後でもう一度わたす
const BUSY=[]
setInterval(()=>{const q=BUSY.splice(0);for(const d of q){const st=window.AbyssHall?.state();if(!st||st.phase!=='fight'||st.matchId!==d.matchId)continue;const r=window.AbyssHall.receive(d);if(!r.ok&&r.reason==='busy')BUSY.push(d)}},1500)
function note(ev,result,detail){LOG.unshift({name:ev.displayName||'',giftId:ev.giftId,giftName:ev.giftName||'',unitCoins:ev.unitCoins,count:ev.count||1,result,detail});if(LOG.length>40)LOG.length=40;drawLog()}

// ---------- 待機列 → ゲーム ----------
// 1口ごとに、届け直されても変わらない番号を付ける（連投は「連投の番号＋何個目」）。ゲーム側でも同じ番号は2度出ない。
function handle(raw){
  if(mode==='demo')return
  const ev=rx.accept(raw);if(!ev)return
  const name=Array.from(String(ev.displayName||'').replace(/[\u0000-\u001f\u007f]/g,'').replace(/\s+/g,' ').trim()).slice(0,9).join('').trim()||'ゲスト'
  const pic=(Array.isArray(ev.avatarUrls)?ev.avatarUrls:[]).find(u=>typeof u==='string'&&/^https:\/\/[^\s"'<>]{4,600}$/.test(u))||''   // 贈った人のアイコン（ダイバーの顔に使う）
  if(ev.type==='follow'){
    const sp=SPECIES.includes(settings.follow)?settings.follow:''
    const row={displayName:ev.displayName,giftId:'',giftName:'フォロー',unitCoins:0,count:1}
    if(!sp)return
    if(!firstFollow(ev))return note(row,'見送り','フォロー済み（2回目以降は出ません）')
    if(waiting.length>=settings.maxWaiting)return note(row,'見送り','待ちが上限')
    lineUp({eventId:('f:'+ev.userId).slice(0,160),species:sp,name,coins:0,avatar:pic})
    lastGift=Date.now();note(row,'召喚',LABEL[sp]);pump();state();return
  }
  // タップ（いいね）：届いた増分だけをゲームへ渡す。100回で割る・余り・待ちはゲームの中（taps.js）で数える
  if(ev.type==='like'){
    if(!G.tap)return
    const r=G.tap({count:Math.max(1,Math.floor(ev.count)||1),eventId:('like-'+ev.eventId).slice(0,160)})
    if(r.ok&&r.earned){lastGift=Date.now();note({displayName:'みんなのタップ',giftId:'',giftName:'タップ100',unitCoins:0,count:r.earned},'召喚','イワシ 1匹'+(r.earned>1?' ×'+r.earned:''))}
    return
  }
  if(ev.type!=='gift')return
  // 殿堂入り決勝の戦闘中だけ：指定の1コインは回復、席ごとの99コインは奥義へ。満タン・脱落でも、ほかの生き物・召喚・次の試合には回さない
  const fighting=hallPhase()==='fight',cure=fighting?healSeat(ev):0,art=fighting&&!cure?ultSeat(ev):0,seat=cure||art
  if(seat){
    const n=Math.max(1,ev.count||1),from=(ev.total||n)-n,H=window.AbyssHall
    const tail=ev.streakId!=null&&!ev.loose&&!ev.noId?'s:'+ev.streakId+'#'+from+'-'+(from+n):ev.noId||ev.loose?'l:'+(++looseSeq)+':'+Date.now().toString(36):'e:'+ev.eventId
    const d={matchId:H.state().matchId,seat,unitCoins:cure?1:99,count:n,giftId:String(ev.giftId??''),userId:String(ev.userId??'').slice(0,80),eventId:((cure?'h':'u')+tail).slice(0,200)}
    const r=H.receive(d);lastGift=Date.now()
    if(!r.ok&&r.reason==='busy')BUSY.push(d)
    note(ev,r.ok?(cure?'回復':'奥義'):r.reason==='busy'?'奥義待ち':'見送り',
      r.ok?(cure?r.name+' ＋'+r.healed+(r.healed<n?'（満タン）':''):'第'+seat+'席 '+r.name+'「'+r.move+'」'+(n>1?' ×'+n:'')):r.reason==='duplicate'?'同じ通知':r.reason==='eliminated'?'第'+seat+'席は脱落':r.reason==='busy'?'順番待ち':'受付できず（'+r.reason+'）')
    return state()
  }
  const {tier,reason,offPrice}=findTier(ev)
  if(!tier)return note(ev,'保留',reason)
  const fresh=Math.max(1,ev.count||1),units=settings.perGift?fresh:1,first=(ev.total||fresh)-fresh
  let made=0
  for(let n=1;n<=units&&waiting.length<settings.maxWaiting;n++){
    const id=ev.streakId!=null&&!ev.loose&&!ev.noId?'s:'+ev.streakId+'#'+(first+n):ev.noId||ev.loose?'l:'+(++looseSeq)+':'+Date.now().toString(36):'e:'+ev.eventId+'#'+n
    lineUp({eventId:id.slice(0,160),species:tier.species,name,coins:tier.coins,avatar:pic});made++
  }
  lastGift=Date.now()
  note(ev,made?'召喚':'見送り',made?LABEL[tier.species]+(made>1?' ×'+made:'')+(offPrice?'（単価は表'+tier.coins+'）':''):'待ちが上限');pump();state()
}
function lineUp(w){let i=waiting.length;while(i>0&&waiting[i-1].coins<w.coins)i--;waiting.splice(i,0,w)}
const WHY={loading:'準備中',paused:'停止中',full:'満員',triad:'三つ巴中'}
let lastPump=0
function pump(){
  const now=performance.now()
  if(!waiting.length){if(blocked){blocked='';state()}return}
  if(now-lastPump<320)return
  // パックは1個につき1回 species:'pack' で呼ぶだけ（当たりはゲームが決める。限定の生き物を外から直接出さない）
  const w=waiting[0];let r
  try{r=G.summon({species:w.species,name:w.name,eventId:w.eventId,...(w.species==='diver'&&w.avatar?{avatarUrl:w.avatar}:{})})}catch{r={ok:false,reason:'invalid'}}
  if(!r||typeof r!=='object')r={ok:false,reason:'invalid'}
  if(r.ok){waiting.shift();summoned++;lastPump=now;blocked=''}
  else if(r.reason==='duplicate')waiting.shift()
  else if(WHY[r.reason]){if(blocked!==WHY[r.reason])blocked=WHY[r.reason]}
  else{waiting.shift();LOG.unshift({name:w.name,giftId:'',giftName:'',unitCoins:0,count:1,result:'見送り',detail:'受付不可（'+r.reason+'）'})}
  state()
}
setInterval(pump,120)
// メモ：CPU（自動参戦）と最初からいる魚は、app.js の中でマグロまで（50コイン以下の6種）にしてある。それより上はギフトでだけ出る

// ---------- 受信元（今までのゲームと同じ2つ） ----------
const T={ws:null,tries:0,wait:3000,timer:0,heard:0,opens:0}   // heard：最後に何かを受け取った時刻　opens：つながった回数
const WD=Math.max(15,+Q.get('wd')||180)*1000   // 見はりの間（ふつうは3分。wd=秒 は点検用）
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
  ws.onopen=()=>{T.tries=0;T.wait=3000;why='';said='';T.heard=Date.now();T.opens++;setLink('on')}
  ws.onmessage=m=>{T.heard=Date.now();let msg;try{msg=JSON.parse(m.data)}catch{return}
    if(cloudOn()&&msg&&(msg.event==='error'||msg.error||msg.type==='error')){const d=msg.data||msg;said=hush((d.code!=null?d.code+' ':'')+(d.message||d.error||d.reason||JSON.stringify(d)));drawState()}
    try{const ev=ChamCore.fromTikEvent(msg);if(ev)handle(ev)}catch{}}
  ws.onerror=()=>{}
  ws.onclose=ev=>{
    if(T.ws!==ws)return
    if(cloudOn()&&ev){const r=(String(ev.reason||'')+' '+said).toLowerCase(),c=ev.code
      if(ev.reason||(c&&c!==1000&&c!==1005&&c!==1006))said=hush('番号'+c+(ev.reason?' '+ev.reason:''))+(said&&!ev.reason?' ／ '+said:'')
      else if(c===1006&&!said)said='番号1006（つなぐ前に切られました。キー・ユーザー名・電波のどれかです）'
      why=/not currently live|not live|offline/.test(r)?'（いまは配信していないようです）':/expired|evaluation|trial/.test(r)?'（キーの期限が切れています）':/limit|too many|concurrent|quota|rate/.test(r)||c===4429?'（同時につなげる数の上限です）':/key|unauthor|forbidden|auth|invalid/.test(r)||c===4401||c===4403?'（キーがちがうようです）':/not found|no such|user|unique/.test(r)?'（ユーザー名がちがうようです）':''
      if(/not currently live|not live/.test(r))T.wait=40000
      // 相手が「あと◯秒待って」と言ってきた時は、その時間だけ待つ（早くつなぎ直すと、待ち時間がのびるおそれがある）
      const ra=/retry after (\d+)\s*s/.exec(r);if(ra){T.wait=Math.min(900,+ra[1]+4)*1000;why+='（'+Math.ceil(T.wait/1000)+'秒後にもう一度つなぎます）';T.hold=true}}
    setLink('off');if(T.hold){T.hold=false;T.timer=setTimeout(connect,T.wait);T.wait=40000}else again()
  }
}

// 見はり：「接続中」のまま3分何も届かない時（回線の切りかえ・PCのスリープなどで、切れたことに気づけない時）は、自分でつなぎ直す。
// 同じ通知がもう一度来ても重複は受信側で落とすので、つなぎ直しで二重に出ることはない。
setInterval(()=>{if(mode==='live'&&link==='on'&&T.heard&&Date.now()-T.heard>WD){T.heard=Date.now();connect()}},5000)
addEventListener('online',()=>{if(mode==='live')connect()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='live'&&link!=='on')connect()})

// ---------- 外から見える窓口（テスト・点検用） ----------
window.KLive=window.ALive={mode,inject(ev){if(mode==='mock')handle(ev)},get waiting(){return waiting.length},get line(){return waiting.map(w=>w.species)},get summoned(){return summoned},get link(){return link},get opens(){return T.opens},get log(){return LOG.slice()},get arenaMissing(){return arenaMissing.slice()}}
KLive.ready=fetch('gift-menu.json').then(r=>r.json()).catch(()=>({tiers:[]})).then(m=>{
  HEAL=Array.isArray(m&&m.heal)?m.heal:[]
  ULT=[0,1,2].map(i=>Array.isArray(m&&m.ultimate)&&m.ultimate[i]&&m.ultimate[i].gift?m.ultimate[i]:null);setupArena()
  fileMenu=cleanMenu(m);const rev=Number(m&&m.rev)||0
  if(settings.menu&&(Number(settings.menuRev)||0)!==rev){
    // ギフト表が新しくなった時：設定画面で登録したギフトIDと別名、自分で足した段は引きつぎ、残りは新しい表にする
    const old=cleanMenu(settings.menu).tiers,next=copy(fileMenu)
    for(const o of old){
      const t=next.tiers.find(t=>t.species===o.species&&t.coins===o.coins)
      if(t){if(o.liveId&&!t.liveId)t.liveId=o.liveId;t.names=[...new Set([...t.names,...o.names])].slice(0,12)}
      else if(/^test-new-/.test(o.mockId||'')&&!next.tiers.some(t=>t.coins===o.coins&&ChamCore.norm(t.name)===ChamCore.norm(o.name)))next.tiers.push(o)
    }
    settings={...settings,menu:next,menuRev:rev};write(settings)}
  fileRev=rev;menu=cleanMenu(settings.menu||fileMenu);if(!menu.tiers.length)menu=fileMenu
  buildTest();prices();connect();state()
})

// ---------- 自動更新（待ちも予約も演出もなく、10分ギフトが来ていない時だけ。出ている生き物をなるべく消さない） ----------
let RELOAD=false
setInterval(()=>{if(typeof VER!=='string'||!/^https?:/.test(location.protocol))return;fetch('ver.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{t=t.trim();if(/^\d{4}-\d{6}$/.test(t)&&t!==VER)RELOAD=true}).catch(()=>{})},45000)
setInterval(()=>{const st=G.state();if(RELOAD&&hallPhase()==='normal'&&!G.state().taps?.pending&&!waiting.length&&!st.pending&&!st.reserved&&!st.movie&&Date.now()-lastGift>600000&&!dialog.open)location.reload()},1000)

// ---------- 画面の部品 ----------
const h=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k.startsWith('on'))e[k]=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v)}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e}
document.head.append(h('style',{},`
#kstate{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 3px);z-index:9;text-align:center;font:700 10px system-ui;letter-spacing:.05em;color:#ffe6b8;text-shadow:0 1px 4px #000,0 0 2px #000;pointer-events:none;white-space:nowrap;opacity:.8}
#kstate i{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:5px;background:#8a8a80;vertical-align:1px}
#kstate[data-on="1"] i{background:#ace58d;box-shadow:0 0 9px #b6fc83}
#ktools{display:flex;gap:6px;justify-content:flex-end;margin:6px 0}
#ktools button{padding:7px 10px;font-size:12px;border:1px solid #e4ba7766;border-radius:9px;background:#1d1a12}
#ktest{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}
#ktest button{flex:1 0 22%;font-size:11px;padding:7px 3px;background:#16251fe6;border:1px solid #8fcbb488;border-radius:8px;white-space:nowrap}
main.liveView .actions{opacity:0;pointer-events:none}
#seats24 article>small:first-child{font-size:2.6cqw;letter-spacing:-.02em}
main.liveView :is(#ktools,#ktest){display:none}
#kset{width:min(96vw,440px);max-height:94dvh;overflow:auto;padding:16px;text-align:left;background:#10140f;color:#fff0d8;border:1px solid #b99a5e;border-radius:14px;font:13px system-ui,sans-serif;user-select:text;-webkit-user-select:text}
#kset::backdrop{background:#000a}
#kset h2{margin:0 0 8px;text-align:center;font:bold 18px serif;color:#ffdf9f}#kset h3{margin:16px 0 6px;font-size:13px;color:#ffd9a6}
#kset p{margin:4px 0;line-height:1.5}
#kset .row{display:flex;gap:6px;align-items:center;margin:6px 0;flex-wrap:wrap}#kset .row>span{font-size:12px;flex:none}
#kset button{flex:1;border-radius:10px;padding:9px 4px;font:12px system-ui,sans-serif;border:1px solid #7c7558;background:#1d1a12}
#kset button[aria-pressed=true]{background:#ffdfb3;color:#40200c}
#kset input,#kset select,#kset textarea{display:block;width:auto;background:#0b0e0b;color:#fff3dd;border:1px solid #7c7558;border-radius:8px;padding:7px 6px;font:13px system-ui,sans-serif;min-width:0}
#kset input[type=checkbox]{width:18px;height:18px;flex:none;padding:0}
#kset textarea{width:100%;height:80px;font:11px ui-monospace,monospace}
#kset .tier{border:1px solid #5d5a44;border-radius:12px;padding:8px;margin:8px 0;background:#1a2019}
#kset .log{font-size:11px;border-top:1px solid #4a4a3a;padding:5px 0;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#kset .held{color:#ffb98a}#kset .ok{color:#bfe8c6}
#kset .foot{display:flex;gap:8px;position:sticky;bottom:-16px;background:#10140f;padding:10px 0 2px;margin-top:12px}#kset .foot .go{background:#6d4a24}
#kset .x{flex:none;width:34px}
`))
const main=document.querySelector('main'),footer=$('console'),arena=main
const badge=h('div',{id:'kstate'});arena.append(badge)
const testBar=h('div',{id:'ktest',hidden:true});footer.prepend(testBar)
const dialog=h('dialog',{id:'kset'});document.body.append(dialog)
footer.prepend(h('div',{id:'ktools'},h('button',{id:'kgear',textContent:'⚙ ギフト連携',onclick:()=>openSettings()}),h('button',{id:'khide',textContent:'✕ 隠す（配信表示）',title:'ボタンを全部隠す。出す時はスペースキー（スマホは画面を2回タップ）',onclick:()=>hideButtons(true)})))
// ---------- カメラ：演出（技の時に寄る・追いかける）／全景（寄らずに海ぜんたいを映す。虫の版の「全景」と同じ）。選んだ方を覚える。?wide=1 で最初から全景、?wide=0 で演出 ----------
{const KEY='abyss:wide',q=Q.get('wide');let w=false
 try{w=localStorage.getItem(KEY)==='1'}catch{}
 if(q==='1'||q==='0')w=q==='1'
 const b=h('button',{id:'kcam',title:'カメラの切りかえ。全景＝寄らずに海ぜんたいを映す'})
 const set=v=>{w=v;window.ABYSS_WIDE=v;b.textContent='🎥 '+(v?'全景':'演出');b.setAttribute('aria-pressed',String(v));try{localStorage.setItem(KEY,v?'1':'0')}catch{}}
 b.onclick=()=>set(!w);set(w);$('ktools').prepend(b)}
function state(){
  const on=mode==='live'&&link==='on'
  badge.dataset.on=on||mode==='mock'?1:0
  const t=(mode==='demo'?'DEMO':mode==='mock'?'TEST':on?'LIVE 接続中':'LIVE 未接続')+(mode==='demo'?'':'　待ち '+waiting.length+(blocked&&waiting.length?'（'+blocked+'）':''))
  if(badge.lastChild?.nodeValue!==t)badge.replaceChildren(h('i'),t)
}
// 配信表示（ゲームにもともとある「配信表示に切り替え」）を使う。最初から配信表示。スペースキー／2回タップで操作パネルを出し入れ（btn=1 で最初から出す）
const isLive=()=>main.classList.contains('liveView')
function hideButtons(on){if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();if(isLive()!==on)$('expand').click();main.classList.remove('kshow')}
if(!TRIAL&&Q.get('btn')!=='1'&&Q.get('live')!=='0'&&!isLive())$('expand').click()
let lastTap=0
document.addEventListener('pointerdown',()=>{if(!isLive()||dialog.open)return;const now=performance.now();if(now-lastTap<400){hideButtons(false);lastTap=0}else lastTap=now})
// ゲームではスペースキーが「設定を開く」だが、ほかの版と同じ「操作パネルの出し入れ」にそろえる（設定は歯車のボタンから）
document.addEventListener('keydown',e=>{if((e.code==='Space'||e.key==='h'||e.key==='H')&&!e.repeat&&!document.querySelector('dialog[open]')&&!main.classList.contains('demo')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();e.stopImmediatePropagation();hideButtons(!isLive())}},true)
document.addEventListener('keyup',e=>{if(e.code==='Space'&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))e.preventDefault()})
// 音：最初から出す。自動再生が許されている所（OBSなど）では読みこみ直後に、そうでなければ最初に画面をさわった時にオンにする
{const btn=$('audio'),off=()=>/オン/.test(btn.getAttribute('aria-label')||'');let wanted=true
 btn.addEventListener('click',e=>{if(e.isTrusted)wanted=false})
 const on=()=>{if(wanted&&off())btn.click()}
 try{const AC=window.AudioContext||window.webkitAudioContext,ac=new AC();setTimeout(()=>{if(ac.state==='running')on();ac.close().catch(()=>{})},600)}catch{}
 for(const t of ['pointerdown','keydown','touchend'])document.addEventListener(t,()=>setTimeout(on,0),{once:true})}
function prices(){}

// ---------- うっすら「AI学習禁止」の透かし。ゲームの上に1枚かぶせて、配信の映像に残す（?mka=0 で消せる。数字で濃さ） ----------
{const v=parseFloat(Q.get('mka')),alpha=isFinite(v)?Math.max(0,Math.min(.5,v)):.055
 if(alpha>0){const cv=h('canvas',{id:'wm',width:800,height:1420}),x=cv.getContext('2d')
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:30;pointer-events:none;opacity:'+alpha
  x.translate(400,710);x.rotate(-.28);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle'
  for(let r=-12;r<=12;r++){const o=(r%2)*210;x.font='bold '+(r%2?'25px':'31px')+" system-ui,'Hiragino Sans','Noto Sans JP',sans-serif";for(let q=-2;q<=2;q++)x.fillText(r%2?'無断複製・AI学習禁止':'AI学習禁止　NO AI TRAINING',q*560+o,r*112)}
  arena.append(cv)}}

// ---------- テスト用ボタン（実ギフトは使わない。ギフトと同じ道を通す） ----------
let testSeq=0
const TEST_NAMES=['むぎ','そら','もも','あお','りん','はる','ゆず','こはる','なぎ','つむぎ']
function buildTest(){
  testBar.hidden=mode==='live'
  if(mode==='demo'){
    testBar.replaceChildren()
    return
  }
  if(mode!=='mock')return
  const fire=(t,count=1)=>{testSeq++;handle({type:'gift',eventId:'test-'+Date.now()+'-'+testSeq,userId:'TEST-USER-'+(testSeq%7),displayName:TEST_NAMES[testSeq%7],giftId:t.mockId,giftName:t.name,unitCoins:t.coins,count})}
  const gifts=menu.tiers.filter(t=>t.mockId).map(t=>h('button',{textContent:t.coins+' '+short(t.species),title:t.name+'（テスト）',onclick:()=>fire(t)}))
  const combo=h('button',{textContent:'連投×12',title:'いちばん安いギフトを12連投（満員と待機列のテスト）',onclick:()=>{const t=menu.tiers.filter(t=>t.mockId)[0];if(t)fire(t,12)}})
  const demo=h('button',{textContent:'▶見本',title:'見本の5件を流す（同じものが2回届く分は1回だけ。単価ちがいは保留）',onclick:async()=>{
    const text=await fetch('mock.jsonl').then(r=>r.text()).catch(()=>'')
    text.trim().split('\n').filter(Boolean).forEach((line,i)=>setTimeout(()=>{try{const m=JSON.parse(line);handle({type:'gift',eventId:String(m.eventId),userId:String(m.userId),displayName:m.name,giftId:String(m.giftId),giftName:'',unitCoins:Number(m.unitCoins),count:Number(m.count)||1})}catch{}},i*200))}})
  const fol=h('button',{textContent:'フォロー',title:'新しい人のフォロー（テスト）。「同じ人」はフォローし直しなので出ないのが正常',onclick:()=>{testSeq++;handle({type:'follow',eventId:'tf-'+Date.now()+'-'+testSeq,userId:'TEST-FOLLOW-'+testSeq,handle:'tf'+testSeq,displayName:TEST_NAMES[testSeq%7]})}})
  const tapBtn=h('button',{textContent:'タップ100',title:'タップ（いいね）100回（テスト）。イワシが1匹出る',onclick:()=>{testSeq++;handle({type:'like',eventId:'tl-'+Date.now()+'-'+testSeq,userId:'TEST-TAP',displayName:'たっぷ',count:100})}})
  const refol=h('button',{textContent:'同じ人がフォロー',onclick:()=>handle({type:'follow',eventId:'tf-'+Date.now()+'-r',userId:'TEST-FOLLOW-SAME',handle:'tfsame',displayName:'おなじ人'})})
  const arena=[...HEAL,...ULT].filter(Boolean).map(t=>h('button',{textContent:(t.coins===99?'奥義 ':'回復 ')+Array.from(t.gift).slice(0,5).join(''),title:t.gift+'（三つ巴の戦闘中だけ効くテスト）',onclick:()=>fire({...t,name:t.gift})}))
  testBar.replaceChildren(...gifts,...arena,combo,tapBtn,fol,refol,demo)
}

// ---------- 設定画面 ----------
let draft=null,msg=''
const keyNote=k=>k?'いま入っているキー：'+k.length+'文字 ／ 最後の4文字「'+k.slice(-4)+'」（TikToolsの画面の末尾と同じか見くらべてください）':'キーはまだ入っていません。'
const linkText=()=>({on:'● つながっています',wait:'○ つないでいます…',off:'○ つないでいます…'+(cloudOn()?why:'（TikFinityを起動してください）')})[link]
function openSettings(){draft=copy(settings);draft.mode=mode;draft.menu=copy(menu);draft.arena=[0,1,2,3,4,5].map(extraNames);draft.cloud={on:!!CLOUD.on,user:CLOUD.user||'',key:CLOUD.key||''};msg='';paint();if(!dialog.open)dialog.showModal()}
function drawState(){const e=dialog.querySelector('.state');if(e)e.textContent=TRIAL?'試用専用の画面です。ギフトはつなぎません（ふつうのアドレスでつながります）。':mode==='live'?srcName()+'　'+linkText()+(link==='on'&&T.heard?'　（最後に受信：'+Math.round((Date.now()-T.heard)/1000)+'秒前）':'')+(cloudOn()&&link!=='on'&&said?'　｜　相手の返事：'+said:''):mode==='mock'?'テスト中：実ギフトは使いません。下のボタンで試せます。':'デモ：ギフトはつなぎません。下の生き物のボタンで出せます。'}
function drawLog(){
  const box=dialog.querySelector('.logs');if(!box||!draft)return
  if(!LOG.length){box.replaceChildren(h('p',{textContent:'まだ届いていません。'}));return}
  box.replaceChildren(...LOG.slice(0,12).map(x=>{
    const row=h('div',{class:'log'},h('span',{class:x.result==='召喚'||x.result==='回復'||x.result==='奥義'?'ok':'held',textContent:x.result+(x.detail?'：'+x.detail:'')}),
      h('span',{textContent:Array.from(x.name).slice(0,10).join('')+' ／ '+(x.giftName||'名前なし')+' ／ '+x.unitCoins+'コイン ×'+x.count}))
    if(mode==='live'&&x.result==='保留'){
      const pick=h('select',{},h('option',{value:'',textContent:'このギフトを入れる段…'}),...draft.menu.tiers.map((t,i)=>h('option',{value:i,textContent:t.name+'（'+t.coins+'）→'+LABEL[t.species]})))
      pick.onchange=()=>{const t=draft.menu.tiers[pick.value];if(!t)return;t.liveId=String(x.giftId);if(x.giftName&&!t.names.includes(x.giftName))t.names.push(x.giftName)
        msg='「'+t.name+'」に「'+(x.giftName||'ID '+x.giftId)+'」を入れました。'+(Number(x.unitCoins)!==t.coins?'単価が違います（表 '+t.coins+' ／ 届いた '+x.unitCoins+'）。単価は自動では直しません。':'')+'「保存」で反映します。';paint()}
      row.append(pick)}
    return row}))
}
function paint(){
  const m=draft.menu
  const modeBtn=(v,text)=>h('button',{textContent:text,'aria-pressed':String(draft.mode===v),onclick:()=>{draft.mode=v;paint()}})
  const tiers=m.tiers.map((t,i)=>h('div',{class:'tier'},
    h('div',{class:'row'},h('input',{value:t.name,style:'flex:2',placeholder:'ギフト名',oninput:e=>t.name=e.target.value}),
      h('input',{value:t.coins,type:'number',min:1,style:'width:70px',title:'1個のコイン数',oninput:e=>t.coins=Number(e.target.value)}),h('span',{textContent:'コイン'}),
      h('button',{class:'x',textContent:'✕',title:'この段を消す',onclick:()=>{m.tiers.splice(i,1);paint()}})),
    h('div',{class:'row'},h('span',{textContent:'別名'}),h('input',{value:t.names.join('、'),style:'flex:1',placeholder:'届く名前（、で区切る）',oninput:e=>t.names=e.target.value.split(/[、,，]/).map(x=>x.trim()).filter(Boolean)})),
    h('div',{class:'row'},h('span',{textContent:'出す生き物'}),h('select',{style:'flex:1',onchange:e=>t.species=e.target.value},SPECIES.map(s=>h('option',{value:s,textContent:LABEL[s],selected:t.species===s})))),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!t.byPrice,onchange:e=>t.byPrice=e.target.checked}),h('span',{textContent:'名前が合わなくても、このコイン数のギフトなら出す'}))))
  const out=h('textarea',{placeholder:'「書き出し」で今の表がここに出ます。別のPCへ移す時はこの文字を写して「読み込み」。'})
  dialog.replaceChildren(...[
    h('h2',{textContent:'ギフト連携の設定'}),
    h('div',{class:'row'},modeBtn('demo','デモ'),modeBtn('mock','テスト'),modeBtn('live','本番（LIVE）')),
    h('p',{class:'state'}),
    msg?h('p',{class:'held',textContent:msg}):null,
    h('h3',{textContent:'ギフト表（ギフトの名前と単価の両方が合った時だけ、その生き物を召喚する）'}),
    ...tiers,
    h('div',{class:'row'},h('button',{textContent:'＋ 段を追加',onclick:()=>{m.tiers.push({name:'新しいギフト',coins:1,names:[],mockId:'test-new-'+Date.now(),liveId:null,species:SPECIES[0]});paint()}}),
      h('button',{textContent:'最初の表に戻す',onclick:()=>{draft.menu=copy(fileMenu);msg='最初の表に戻しました。「保存」で反映します。';paint()}})),
    h('h3',{textContent:'ルール'}),
    h('div',{class:'row'},h('span',{textContent:'連投'}),h('select',{style:'flex:1',onchange:e=>draft.perGift=e.target.value==='1'},
      h('option',{value:'1',textContent:'1個ごとに1口召喚（満員なら待機列へ）',selected:!!draft.perGift}),h('option',{value:'0',textContent:'連投は何個でも1口',selected:!draft.perGift}))),
    h('div',{class:'row'},h('span',{textContent:'フォローで出す生き物'}),h('select',{style:'flex:1',onchange:e=>draft.follow=e.target.value},
      h('option',{value:'',textContent:'出さない',selected:!draft.follow}),SPECIES.map(sp=>h('option',{value:sp,textContent:LABEL[sp],selected:draft.follow===sp})))),
    h('p',{textContent:'フォローは1人1回だけ。フォローし直しでは出ません（この端末に記録）。'}),
    h('p',{textContent:'待機列は、コインの多いギフトが先（同じ値段は届いた順）。'}),
    h('p',{textContent:'定員は'+G.state().capacity+'枠（イワシは1口で5枠）。満員・停止中は待機列に並び、空いたら順に出ます。パックは1個ごとに1回抽選（当たりはゲームが決めます）。'}),
    h('h3',{textContent:'三つ巴の応援ギフト（戦闘中だけ。回復は1コイン、奥義は99コイン）'}),
    ...[...HEAL.map((t,i)=>[t,i,'第'+(i+1)+'席の回復',i+1,1]),...ULT.map((t,i)=>[t,3+i,'第'+(i+1)+'席の奥義',i+1,99])].map(([t,i,what,seat,unit])=>h('div',{class:'row'},h('span',{textContent:what+'：'+(t?t.gift:'未設定')+(arenaMissing.some(x=>x.seat===seat&&x.unitCoins===unit)?'（番号は未設定・名前で判定）':'')}),h('input',{value:draft.arena[i].join('、'),style:'flex:1',placeholder:'足す名前・番号（、で区切る）',oninput:e=>draft.arena[i]=e.target.value.split(/[、,，]/).map(x=>x.trim()).filter(Boolean).slice(0,8)}))),
    h('h3',{textContent:'スマホだけで配信する時（PCのTikFinityを使う時は空のまま）'}),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.cloud.on,onchange:e=>draft.cloud.on=e.target.checked}),h('span',{textContent:'スマホ用のつなぎ先を使う'})),
    h('div',{class:'row'},h('span',{textContent:'ユーザー名'}),h('input',{value:draft.cloud.user,style:'flex:1',placeholder:'配信するTikTokのID（@なし）',autocapitalize:'off',oninput:e=>draft.cloud.user=e.target.value.trim()})),
    h('div',{class:'row'},h('span',{textContent:'キー'}),h('input',{type:'password',value:draft.cloud.key,style:'flex:1',placeholder:'この端末にだけ保存されます',autocomplete:'off',oninput:e=>{draft.cloud.key=e.target.value.replace(/\s+/g,'');const n=dialog.querySelector('.keynote');if(n)n.textContent=keyNote(draft.cloud.key)}})),
    h('p',{class:'keynote',textContent:keyNote(draft.cloud.key)}),
    h('h3',{textContent:'届いたギフト（新しい順）'}),h('div',{class:'logs'}),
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
  settings={...settings,arena:draft.arena.some(x=>x.length)?draft.arena:undefined,mode:draft.mode,perGift:!!draft.perGift,follow:SPECIES.includes(draft.follow)?draft.follow:'',menu:m,menuRev:fileRev};write(settings);menu=m
  const c={on:!!draft.cloud.on,user:String(draft.cloud.user||'').replace(/^@/,'').slice(0,40),key:String(draft.cloud.key||'').replace(/\s+/g,'').slice(0,200)}
  const moved=c.on!==!!CLOUD.on||c.user!==(CLOUD.user||'')||c.key!==(CLOUD.key||'')
  if(moved){CLOUD=c;try{localStorage.setItem(CKEY,JSON.stringify(c))}catch{}}
  if(draft.mode!==mode&&!TRIAL){const u=new URL(location.href);u.searchParams.delete('mode');location.href=u.href;return}
  if(moved){T.tries=0;T.wait=3000;why='';connect()}
  setupArena();buildTest();prices();dialog.close()
}
state()
})()
