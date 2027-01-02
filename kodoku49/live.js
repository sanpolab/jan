// 蠱毒 KODOKU ｜ TikTok LIVE のギフト → 蟲の召喚（window.Kodoku.summon）へ渡す係。ゲームの描画・戦闘には手を入れない。
// 受信の変換・重複除去・連投の差分は core.js。つなぎ先は TikFinity（このPC）か、スマホ用のつなぎ先。
// キーはコードにもアドレスにも書かない。端末の保存場所（kodoku_cloud）にだけ置く。
;(function(){
const G=window.Kodoku;if(!G||!document.getElementById('deck'))return
const $=id=>document.getElementById(id),KEY='kodoku.live.v1',CKEY='kodoku_cloud'
const defaults={mode:'live',perGift:true,maxWaiting:5000,menu:null,follow:'kabuto'}   // follow：フォローで出す蟲（''で出さない）
const read=()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
const write=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));return true}catch{return false}}
let settings=read();settings.maxWaiting=5000   // 待ちの上限。前に保存した1000が残っていても5000にする
let CLOUD={};try{CLOUD=JSON.parse(localStorage.getItem(CKEY)||'{}')||{}}catch{}
const Q=new URLSearchParams(location.search),asked=Q.get('mode'),TRIAL=Q.get('raid')==='1'||['practice','films','move'].some(k=>Q.has(k))||Q.has('legend')&&!asked   // 試技・映像確認・試しの三つ巴には本番をつながない
const MODES=['demo','mock','live'],mode=TRIAL?'demo':MODES.includes(asked)?asked:MODES.includes(settings.mode)?settings.mode:'live'
const copy=x=>JSON.parse(JSON.stringify(x))
const cloudOn=()=>!!(CLOUD.on&&CLOUD.user&&CLOUD.key),srcName=()=>cloudOn()?'スマホ用のつなぎ先':'TikFinity'
const SPECIES=G.roster.map(r=>r.species),LABEL=Object.fromEntries(G.roster.map(r=>[r.species,r.label]))
const rx=new ChamCore.Receiver()
let fileMenu={tiers:[]},menu={tiers:[]},link='off',why='',lastGift=0
// つなぎ先が返した理由をそのまま見せる用（キーらしい文字は消してから）。原因の切り分けに使う
let said=''
const hush=t=>{let v=String(t==null?'':t);if(CLOUD.key)v=v.split(CLOUD.key).join('＊＊＊');return v.replace(/tk_[A-Za-z0-9]{6,}/g,'＊＊＊').replace(/[\u0000-\u001f]/g,' ').slice(0,140)}
const waiting=[],LOG=[]          // waiting：届いた順の待機列（1口＝1件）。ゲームが受け付けたら外す
let looseSeq=0,summoned=0,blocked='',fileRev=0
// フォロー済みの記録（この端末に保存）。フォローし直しでは出さない。利用者IDと @ID の両方で覚える
const FKEY='kodoku_followed';let FOLLOWED=[];try{const v=JSON.parse(localStorage.getItem(FKEY)||'[]');if(Array.isArray(v))FOLLOWED=v.filter(x=>typeof x==='string').slice(-6000)}catch{}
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
// テスト：テスト用ID。本番：ギフトの名前（または登録したID）。どちらも単価が合う段がちょうど1つの時だけ。合計金額で上の蟲に上げたりしない
function findTier(ev){
  if(ev.giftId==null||ev.giftId==='')return {reason:'情報不足'}
  const same=menu.tiers.filter(t=>mode==='mock'?t.mockId!=null&&t.mockId===String(ev.giftId):(t.liveId!=null&&t.liveId===String(ev.giftId))||ChamCore.sameGift(t,ev.giftName))
  if(!same.length){
    // 名前がどの段にも合わない時：『値段だけで判定』の段のうち、単価がぴったり合う段がちょうど1つならその蟲を出す
    const price=mode==='mock'?[]:menu.tiers.filter(t=>t.byPrice&&ev.unitCoins===t.coins)
    return price.length===1?{tier:price[0]}:{reason:'未登録'}
  }
  const hit=same.filter(t=>ev.unitCoins===t.coins)
  if(!hit.length&&mode!=='mock'){
    // 名前（または登録したID）がぴったり同じ段が1つだけなら、届いた単価が表と違っていても召喚する（値段の変更や表の書きまちがいで無反応にしない）。
    // 「Rose Hand」と「Rose」のような一部だけ同じ名前は、単価が合わない限り出さない
    const k=ChamCore.norm(ev.giftName),exact=same.filter(t=>(t.liveId!=null&&t.liveId===String(ev.giftId))||(k&&[t.name,...t.names].some(n=>ChamCore.norm(n)===k)))
    if(exact.length===1)return {tier:exact[0],offPrice:true}
  }
  if(!hit.length){
    // 名前は一部だけ似ているが単価が合わない時も、『値段でも受ける』段のうち単価がぴったりの段がちょうど1つならその蟲を出す
    const price=mode==='mock'?[]:menu.tiers.filter(t=>t.byPrice&&ev.unitCoins===t.coins)
    return price.length===1?{tier:price[0]}:{reason:'単価違い'}
  }
  if(hit.length>1)return {reason:'表が重複'}
  return {tier:hit[0]}
}
// 殿堂入り決勝の回復ギフト（gift-menu.json の heal）。名前がぴったり同じで、単価も合う時だけ
let HEAL=[]
const TAP={per:100,n:0,seq:0,id:Date.now().toString(36)}   // タップの数え（gift-menu.json の taps で回数を変えられる。0 で出さない）
const hallPhase=()=>{try{return window.KodokuHall?window.KodokuHall.state().phase:'normal'}catch{return 'normal'}}
// 三つ巴の応援ギフト：回復3種（1コイン）と、席ごとの奥義3種（99コイン）。設定画面で足した名前・番号（settings.arena）も合わせて見る
let ULT=[]
const extraNames=i=>(Array.isArray(settings.arena)&&Array.isArray(settings.arena[i])?settings.arena[i]:[]).map(String)
function arenaHit(t,slot,ev){
  if(!t||ev.unitCoins!==t.coins)return false
  if(mode==='mock')return String(ev.giftId)===t.mockId
  const k=ChamCore.norm(ev.giftName||''),more=extraNames(slot)
  return (t.ids||[]).concat(more).some(x=>/^\d+$/.test(x)&&x===String(ev.giftId))||!!k&&[t.gift,...(t.names||[]),...more].some(n=>ChamCore.norm(n)===k)
}
const healGift=ev=>{const i=HEAL.findIndex((t,i)=>arenaHit(t,i,ev));return i<0?'':HEAL[i].gift}
const ultSeat=ev=>ULT.findIndex((t,i)=>t&&arenaHit(t,3+i,ev))+1
const showUlts=()=>{try{window.KodokuHall.setUltimates(ULT.map(t=>t&&{gift:t.gift,icon:t.icon||''}))}catch{}}
// 奥義の受付がいっぱいの時だけ、同じ試合・同じ番号のまま少し後でもう一度わたす
const BUSY=[]
setInterval(()=>{const q=BUSY.splice(0);for(const d of q){const st=window.KodokuHall?.state();if(!st||st.phase!=='fight'||st.matchId!==d.matchId)continue;const r=window.KodokuHall.ultimate(d);if(!r.ok&&r.reason==='busy')BUSY.push(d)}},1500)
function note(ev,result,detail){LOG.unshift({name:ev.displayName||'',giftId:ev.giftId,giftName:ev.giftName||'',unitCoins:ev.unitCoins,count:ev.count||1,result,detail});if(LOG.length>40)LOG.length=40;drawLog()}

// ---------- 待機列 → ゲーム ----------
// 1口ごとに、届け直されても変わらない番号を付ける（連投は「連投の番号＋何個目」）。ゲーム側でも同じ番号は2度出ない。
// 大当たり：バラ1個ごと・タップ100回ごとに 0.01%（1万回に1回）で、アリの代わりにパラポネラが1匹出る
const LUCKY={rate:.0001,species:'paraponera'}
const lucky=sp=>sp==='ant'&&SPECIES.includes(LUCKY.species)&&Math.random()<LUCKY.rate
const luckyNote=(ev,giftName)=>note({displayName:ev.displayName,giftId:ev.giftId||'',giftName,unitCoins:ev.unitCoins||0,count:1},'召喚','★大当たり★ パラポネラ（0.01%）')
function handle(raw){
  if(mode==='demo')return
  const ev=rx.accept(raw);if(!ev)return
  const name=Array.from(String(ev.displayName||'').replace(/[\u0000-\u001f\u007f]/g,'').replace(/\s+/g,' ').trim()).slice(0,9).join('').trim()||'ゲスト'
  const pic=(Array.isArray(ev.avatarUrls)?ev.avatarUrls:[]).find(u=>typeof u==='string'&&/^https:\/\/[^\s"'<>]{4,600}$/.test(u))||''   // 贈った人のアイコン
  if(ev.type==='follow'||ev.type==='gift')met(name,ev.userId,pic)
  if(ev.type==='follow'){
    const sp=SPECIES.includes(settings.follow)?settings.follow:''
    const row={displayName:ev.displayName,giftId:'',giftName:'フォロー',unitCoins:0,count:1}
    if(!sp)return
    if(!firstFollow(ev))return note(row,'見送り','フォロー済み（2回目以降は出ません）')
    if(waiting.length>=settings.maxWaiting)return note(row,'見送り','待ちが上限')
    lineUp({eventId:('f:'+ev.userId).slice(0,160),species:sp,name,userId:String(ev.userId).slice(0,80),coins:0,...(pic?{avatar:pic}:{})})
    lastGift=Date.now();note(row,'召喚',LABEL[sp]);pump();state();return
  }
  // タップ（いいね）：みんなの合計で数え、100回ごとにアリを1匹。名前は、ちょうど100回目を押した人
  if(ev.type==='like'){
    if(!TAP.per)return
    TAP.n+=Math.min(5000,Math.max(1,Math.floor(ev.count)||1));let made=0,wins=0
    while(TAP.n>=TAP.per){
      TAP.n-=TAP.per
      if(waiting.filter(w=>w.tap).length>=30)continue      // たまり過ぎると、ギフトの蟲の場所がなくなるため
      const win=lucky('ant')
      if(win){lineUp({eventId:'tap:'+TAP.id+':'+(++TAP.seq),species:LUCKY.species,name,userId:String(ev.userId).slice(0,80),coins:149,...(pic?{avatar:pic}:{})});wins++;continue}
      lineUp({eventId:'tap:'+TAP.id+':'+(++TAP.seq),species:'ant',single:true,tap:true,name,userId:String(ev.userId).slice(0,80),coins:0,...(pic?{avatar:pic}:{})});made++
    }
    for(let k=0;k<wins;k++)luckyNote(ev,'タップ'+TAP.per)
    if(wins&&!made){lastGift=Date.now();pump();state()}
    if(made){lastGift=Date.now();note({displayName:ev.displayName,giftId:'',giftName:'タップ'+TAP.per,unitCoins:0,count:made},'召喚','アリ 1匹'+(made>1?' ×'+made:''));pump();state()}
    return
  }
  if(ev.type!=='gift')return
  // 殿堂入り決勝の戦闘中だけ：指定の1コインギフトは召喚ではなく回復へ。満タン・脱落でも、ほかの蟲や次の試合には回さない
  // 99コインの奥義も同じ：席に割り当てたギフトだけを、その席の奥義にする。脱落した席のぶんも、ほかの席・召喚・次の試合には回さない
  const fighting=hallPhase()==='fight',cure=fighting&&healGift(ev),seat=fighting&&!cure?ultSeat(ev):0
  if(cure||seat){
    const n=Math.max(1,ev.count||1),from=(ev.total||n)-n,H=window.KodokuHall,matchId=H.state().matchId
    const tail=ev.streakId!=null&&!ev.loose&&!ev.noId?'s:'+ev.streakId+'#'+from+'-'+(from+n):ev.noId||ev.loose?'l:'+(++looseSeq)+':'+Date.now().toString(36):'e:'+ev.eventId
    lastGift=Date.now()
    if(cure){
      const r=H.heal({matchId,gift:cure,coins:1,count:n,eventId:('h'+tail).slice(0,160)})
      note(ev,r.ok?'回復':'見送り',r.ok?r.name+' ＋'+r.healed+(r.healed<n?'（満タン）':''):r.reason==='duplicate'?'同じ通知':r.reason==='eliminated'?'回復の相手は脱落':'受付できず（'+r.reason+'）')
    }else{
      const d={matchId,seat,coins:99,count:n,eventId:('u'+tail).slice(0,160)},r=H.ultimate(d)
      if(!r.ok&&r.reason==='busy')BUSY.push(d)
      note(ev,r.ok?'奥義':r.reason==='busy'?'奥義待ち':'見送り',r.ok?'第'+seat+'席 '+r.name+'「'+r.move+'」'+(n>1?' ×'+n:''):r.reason==='duplicate'?'同じ通知':r.reason==='eliminated'?'第'+seat+'席は脱落':r.reason==='busy'?'順番待ち':'受付できず（'+r.reason+'）')
    }
    return state()
  }
  const {tier,reason,offPrice}=findTier(ev)
  if(!tier)return note(ev,'保留',reason)
  const fresh=Math.max(1,ev.count||1),units=settings.perGift?fresh:1,first=(ev.total||fresh)-fresh
  let made=0,wins=0
  for(let n=1;n<=units&&waiting.length<settings.maxWaiting;n++){
    const id=ev.streakId!=null&&!ev.loose&&!ev.noId?'s:'+ev.streakId+'#'+(first+n):ev.noId||ev.loose?'l:'+(++looseSeq)+':'+Date.now().toString(36):'e:'+ev.eventId+'#'+n
    const win=tier.coins===1&&lucky(tier.species)
    lineUp({eventId:id.slice(0,160),species:win?LUCKY.species:tier.species,name,userId:String(ev.userId).slice(0,80),coins:win?149:tier.coins,...(pic?{avatar:pic}:{})});if(win)wins++;else made++
  }
  lastGift=Date.now()
  for(let k=0;k<wins;k++)luckyNote(ev,ev.giftName||'')
  if(made||!wins)note(ev,made?'召喚':'見送り',made?LABEL[tier.species]+(made>1?' ×'+made:'')+(offPrice?'（単価は表'+tier.coins+'）':''):'待ちが上限');pump();state()
}
// 補填：ギフトが反応しなかった時に、配信者が手で出す。最近ギフト・フォローが届いた人は名前とアイコンを覚えておき、押すだけで入る
const PEOPLE=[]
function met(name,userId,avatar){
  const i=PEOPLE.findIndex(p=>p.userId===String(userId));if(i>=0)PEOPLE.splice(i,1)
  PEOPLE.unshift({name,userId:String(userId).slice(0,80),avatar});if(PEOPLE.length>8)PEOPLE.length=8
}
let giveSeq=0
function give(species,raw,count){
  const name=Array.from(String(raw||'').replace(/[\u0000-\u001f\u007f]/g,'').replace(/\s+/g,' ').trim()).slice(0,9).join('').trim()||'ゲスト'
  const who=PEOPLE.find(p=>p.name===name),t=menu.tiers.filter(t=>t.species===species).sort((a,b)=>a.coins-b.coins)[0]
  const n=Math.max(1,Math.min(20,Math.floor(count)||1,settings.maxWaiting-waiting.length))
  if(waiting.length>=settings.maxWaiting)return '待ちが上限です'
  for(let k=0;k<n;k++)waiting.unshift({eventId:'fix:'+Date.now().toString(36)+':'+(++giveSeq),species,name,userId:who?who.userId:'FIX-'+name,coins:t?t.coins:0,...(who&&who.avatar?{avatar:who.avatar}:{})})
  lastGift=Date.now()
  note({displayName:name,giftId:'',giftName:'補填',unitCoins:t?t.coins:0,count:n},'召喚',LABEL[species]+(n>1?' ×'+n:''));pump();state()
  return name+' に '+LABEL[species]+(n>1?' を'+n+'回':'')+(waiting.length?'（順番に出ます）':'')
}
function lineUp(w){let i=waiting.length;while(i>0&&waiting[i-1].coins<w.coins)i--;waiting.splice(i,0,w)}
const WHY={loading:'準備中',paused:'停止中',full:'満員',triad:'三つ巴中',trial:'体験中'}
let lastPump=0
let skinBag=[],lastSkin=''
function pump(){
  const now=performance.now()
  if(!waiting.length){if(blocked){blocked='';state()}return}
  if(now-lastPump<320)return
  // 毒蛇の柄：5柄を1つの袋に入れてまぜ、全部出るまで同じ柄を出さない（同じ色ばかり続かないように）。袋が空になったらまぜ直す
  const w=waiting[0];if(w.species==='viper'&&!w.skin){if(!skinBag.length){skinBag=G.skins.map(x=>x.id);for(let i=skinBag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[skinBag[i],skinBag[j]]=[skinBag[j],skinBag[i]]};if(skinBag.length>1&&skinBag[skinBag.length-1]===lastSkin)skinBag.unshift(skinBag.pop())};w.skin=lastSkin=skinBag.pop()}
  const r=G.summon(w)
  if(r.ok){waiting.shift();summoned++;lastPump=now;blocked=''}
  else if(r.reason==='duplicate')waiting.shift()
  else if(WHY[r.reason]){if(blocked!==WHY[r.reason])blocked=WHY[r.reason]}
  else{waiting.shift();LOG.unshift({name:w.name,giftId:'',giftName:'',unitCoins:0,count:1,result:'見送り',detail:'受付不可（'+r.reason+'）'})}
  state()
}
setInterval(pump,120)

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
      const ra=/retry after (\d+)\s*s/.exec(r);if(ra){T.wait=Math.min(900,+ra[1]+4)*1000;T.until=Date.now()+T.wait;why+='（'+Math.ceil(T.wait/1000)+'秒後にもう一度つなぎます）';T.hold=true}}
    setLink('off');if(T.hold){T.hold=false;T.timer=setTimeout(connect,T.wait);T.wait=40000}else again()
  }
}

// 見はり：「接続中」のまま何も届かなくなった時（回線の一瞬の切れ・PCのスリープなどで、切れたことに気づけない時）は、自分でつなぎ直す。
// 同じ通知がもう一度来ても重複は受信側で落とすので、つなぎ直しで二重に出ることはない。配信が静かなだけの時もあるので、間は長め（3分）。
setInterval(()=>{if(mode==='live'&&link==='on'&&T.heard&&Date.now()-T.heard>WD){T.heard=Date.now();connect()}},5000)
// 画面にもどった時・回線がもどった時は、すぐつなぎ直す
addEventListener('online',()=>{if(mode==='live')connect()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='live'&&link!=='on')connect()})

// ---------- 外から見える窓口（テスト・点検用） ----------
window.KLive={mode,inject(ev){if(mode==='mock')handle(ev)},get waiting(){return waiting.length},get line(){return waiting.map(w=>w.species)},get summoned(){return summoned},get link(){return link},get opens(){return T.opens},get log(){return LOG.slice()}}
KLive.ready=fetch('gift-menu.json').then(r=>r.json()).catch(()=>({tiers:[]})).then(m=>{
  HEAL=Array.isArray(m&&m.heal)?m.heal:[]
  ULT=[0,1,2].map(i=>Array.isArray(m&&m.ultimate)&&m.ultimate[i]&&m.ultimate[i].gift?m.ultimate[i]:null);showUlts()
  if(Number.isInteger(m&&m.taps)&&m.taps>=0)TAP.per=m.taps
  fileMenu=cleanMenu(m);const rev=Number(m&&m.rev)||0
  if(settings.menu&&(Number(settings.menuRev)||0)!==rev){settings={...settings,menu:null,menuRev:rev};write(settings)}
  fileRev=rev;menu=cleanMenu(settings.menu||fileMenu);if(!menu.tiers.length)menu=fileMenu
  buildTest();prices();connect();state()
})

// ---------- 自動更新（待ちがなく、共闘中でもなく、しばらくギフトが来ていない時だけ） ----------
// 視聴者が出した蟲が1匹でも生きている間は、新しい版へ切り替えない（出ている蟲を消さない）
let RELOAD=false
setInterval(()=>{if(typeof VER!=='string'||!/^https?:/.test(location.protocol))return;fetch('ver.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{t=t.trim();if(/^\d{4}-\d{6}$/.test(t)&&t!==VER)RELOAD=true}).catch(()=>{})},45000)
setInterval(()=>{if(RELOAD&&hallPhase()==='normal'&&!waiting.length&&!G.state().raid&&!G.state().guests&&!G.state().pending&&Date.now()-lastGift>4000&&!dialog.open&&(givePanel.hidden||main.classList.contains('nobtn')))location.reload()},1000)

// ---------- 画面の部品 ----------
const h=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k.startsWith('on'))e[k]=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v)}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e}
document.head.append(h('style',{},`
#kstate{position:absolute;left:0;right:0;top:13.6cqw;text-align:center;font:700 2.3cqw system-ui;letter-spacing:.05em;color:#ffe6b8;text-shadow:0 1px 4px #000,0 0 2px #000;pointer-events:none;white-space:nowrap}
#kstate i{display:inline-block;width:1.3cqw;height:1.3cqw;border-radius:50%;margin-right:1cqw;background:#8a8a80;vertical-align:.1cqw}
#kstate[data-on="1"] i{background:#ace58d;box-shadow:0 0 9px #b6fc83}
#ktools{position:absolute;right:2cqw;bottom:calc(100% - 1cqw);display:flex;gap:1cqw}
#ktools button{padding:.9cqw 1.3cqw;font-size:2.3cqw;opacity:.82}
#ktest{display:flex;flex-wrap:wrap;gap:.8cqw;margin-bottom:1.4cqw}
#ktest button{flex:1 0 15%;font-size:2.3cqw;padding:1cqw .4cqw;background:#16251fe6;border-color:#8fcbb488;white-space:nowrap}
main.nobtn header button:not(#rankOpen),main.nobtn #album,main.nobtn footer>section,main.nobtn #ktools,main.nobtn #ktest,main.nobtn #kgive{display:none}
main.nobtn footer>section,main.nobtn #offerBar{display:none}
main.nobtn footer{background:none;padding-top:0}
#kgive{position:absolute;left:2cqw;right:2cqw;bottom:2cqw;z-index:40;padding:2.4cqw;background:#10140ff2;border:1px solid #b99a5e;border-radius:2.4cqw;font:700 2.9cqw system-ui,sans-serif;color:#fff0d8;text-align:left;max-height:96cqw;overflow:auto}
#kgive[hidden]{display:none}
#kgive .r{display:flex;gap:1.4cqw;align-items:center;margin-bottom:1.6cqw;flex-wrap:wrap}
#kgive input{flex:1;min-width:0;width:auto;background:#0b0e0b;color:#fff3dd;border:1px solid #7c7558;border-radius:1.6cqw;padding:1.8cqw;font:700 3.4cqw system-ui,sans-serif}
#kgive select{background:#0b0e0b;color:#fff3dd;border:1px solid #7c7558;border-radius:1.6cqw;padding:1.8cqw 1cqw;font:700 3.2cqw system-ui,sans-serif}
#kgive button{width:auto;padding:1.7cqw 2cqw;font:700 2.7cqw system-ui,sans-serif;border-radius:1.6cqw;background:#1d251df2;color:#fff0d8;border:1px solid #8a7a50}
#kgive .g{display:grid;grid-template-columns:repeat(4,1fr);gap:1.1cqw}#kgive .g button{padding:1.6cqw .4cqw;line-height:1.25;overflow:hidden}
#kgive .g small{display:block;font-size:2.3cqw;color:#ffd98f}
#kgive .m{min-height:3.6cqw;color:#bfe8c6}
#kset{width:min(96vw,440px);max-height:94dvh;overflow:auto;padding:16px;text-align:left;background:#10140f;color:#fff0d8;border:1px solid #b99a5e;border-radius:14px;font:13px system-ui,sans-serif}
#kset::backdrop{background:#000a}
#kset h2{margin:0 0 8px;text-align:center;font:bold 18px serif;color:#ffdf9f}#kset h3{margin:16px 0 6px;font-size:13px;color:#ffd9a6}
#kset p{margin:4px 0;line-height:1.5}
#kset .row{display:flex;gap:6px;align-items:center;margin:6px 0;flex-wrap:wrap}#kset .row>span{font-size:12px;flex:none}
#kset button{flex:1;border-radius:10px;padding:9px 4px;font:12px system-ui,sans-serif}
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
const main=document.querySelector('main'),footer=document.querySelector('footer')
const badge=h('div',{id:'kstate'});main.append(badge)
const testBar=h('div',{id:'ktest',hidden:true});footer.prepend(testBar)
const dialog=h('dialog',{id:'kset'});document.body.append(dialog)
const givePanel=h('div',{id:'kgive',hidden:true});main.append(givePanel)
function openGive(){
  if(!givePanel.hidden){givePanel.hidden=true;return}
  const who=h('input',{placeholder:'名前（下の人を押すと入ります）',maxLength:20,autocomplete:'off'}),num=h('select',{title:'回数'},[1,2,3,5,10,20].map(n=>h('option',{value:n,textContent:n+'回'}))),msg=h('div',{class:'m'})
  const list=G.roster.map(r=>{const t=menu.tiers.filter(t=>t.species===r.species).sort((a,b)=>a.coins-b.coins)[0];return {...r,cost:t?t.coins:r.coins||0}}).sort((a,b)=>a.cost-b.cost)
  givePanel.replaceChildren(
    h('div',{class:'r'},h('span',{textContent:'補填で虫を出す',style:'flex:1;color:#ffdf9f'}),h('button',{textContent:'✕ 閉じる',onclick:()=>{givePanel.hidden=true}})),
    h('div',{class:'r'},who,num),
    PEOPLE.length?h('div',{class:'r'},PEOPLE.map(p=>h('button',{textContent:p.name,onclick:()=>{who.value=p.name}}))):'',
    h('div',{class:'g'},list.map(r=>h('button',{title:r.label,onclick:e=>{e.currentTarget.blur();msg.textContent='✓ '+give(r.species,who.value,Number(num.value));num.value='1'}},h('span',{textContent:r.label}),h('small',{textContent:r.cost+'コイン'})))),
    msg)
  givePanel.hidden=false
}
footer.append(h('div',{id:'ktools'},h('button',{id:'kgiveBtn',textContent:'🎁 補填',title:'ギフトが反応しなかった人に、虫を手で出す',onclick:()=>openGive()}),h('button',{id:'kwords',title:'「ふんばり！」などの個性の文字を出す・消す（Tキーでも切り替え）',onclick:()=>toggleWords()}),h('button',{id:'kgear',textContent:'⚙ 連携',onclick:()=>openSettings()}),h('button',{id:'khide',textContent:'✕ 隠す',title:'ボタンを全部隠す。出す時はスペースキー（スマホは画面を2回タップ）',onclick:()=>hideButtons(true)})))
function state(){
  const on=mode==='live'&&link==='on'
  badge.dataset.on=on||mode==='mock'?1:0
  const t=(mode==='demo'?'DEMO':mode==='mock'?'TEST':on?'LIVE 接続中':'LIVE 未接続')+(mode==='demo'?'':'　待ち '+waiting.length+(blocked&&waiting.length?'（'+blocked+'）':''))
  if(badge.lastChild?.nodeValue!==t)badge.replaceChildren(h('i'),t)
}
function paintWords(){const b=$('kwords');if(b&&window.KPerk){b.textContent='💬 個性の文字 '+(window.KPerk.on?'ON':'OFF');b.setAttribute('aria-pressed',window.KPerk.on)}}
function toggleWords(){if(!window.KPerk)return;window.KPerk.set(!window.KPerk.on);paintWords()}
paintWords()
document.addEventListener('keydown',e=>{if((e.key==='t'||e.key==='T')&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))toggleWords()})
function hideButtons(on){if(on&&document.activeElement&&document.activeElement.blur)document.activeElement.blur();main.classList.toggle('nobtn',on);try{localStorage.setItem('kodoku_hide',on?'1':'0')}catch{}}
{const v=Q.get('btn');main.classList.toggle('nobtn',v!=='1')}   // 最初からボタンは隠す（アドレスに btn=1 を付けた時だけ最初から出す）
let lastTap=0
document.addEventListener('pointerdown',()=>{if(!main.classList.contains('nobtn')||dialog.open)return;const now=performance.now();if(now-lastTap<400){hideButtons(false);lastTap=0}else lastTap=now})
document.addEventListener('keydown',e=>{if((e.code==='Space'||e.key==='h'||e.key==='H')&&!e.repeat&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();hideButtons(!main.classList.contains('nobtn'))}})
document.addEventListener('keyup',e=>{if(e.code==='Space'&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))e.preventDefault()})
// 下の蟲の表の数字を、いまのギフト表のコイン数に合わせる（配信では値段表として映る）
function prices(){
  if(mode==='demo')return
  ;[...$('deck').children].forEach((btn,i)=>{const t=menu.tiers.filter(t=>t.species===SPECIES[i]).sort((a,b)=>a.coins-b.coins)[0],s=btn.querySelector('span');if(s&&t)s.textContent=t.coins;if(t)btn.title=t.name+'（'+t.coins+'コイン）'})
}

// ---------- うっすら「AI学習禁止」の透かし。ゲームの上に1枚かぶせて、配信の映像に残す（?mka=0 で消せる。数字で濃さ） ----------
{const v=parseFloat(Q.get('mka')),alpha=isFinite(v)?Math.max(0,Math.min(.5,v)):.055
 if(alpha>0){const cv=h('canvas',{id:'wm',width:800,height:1420}),x=cv.getContext('2d')
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:30;pointer-events:none;opacity:'+alpha
  x.translate(400,710);x.rotate(-.28);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle'
  for(let r=-12;r<=12;r++){const o=(r%2)*210;x.font='bold '+(r%2?'25px':'31px')+" system-ui,'Hiragino Sans','Noto Sans JP',sans-serif";for(let q=-2;q<=2;q++)x.fillText(r%2?'無断複製・AI学習禁止':'AI学習禁止　NO AI TRAINING',q*560+o,r*112)}
  main.append(cv)}}

// ---------- テスト用ボタン（実ギフトは使わない。ギフトと同じ道を通す） ----------
let testSeq=0
const TEST_NAMES=['むぎ','そら','もも','あお','りん','はる','ゆず','こはる','なぎ','つむぎ']
function buildTest(){
  testBar.hidden=mode==='live'
  if(mode==='demo'){
    testBar.replaceChildren(...G.roster.map(r=>h('button',{textContent:r.coins+' '+Array.from(r.label.replace(' ×5','')).slice(0,4).join(''),title:r.label,onclick:()=>G.summon({species:r.species,name:$('owner').value.trim()||'あなた',eventId:'manual-'+Date.now()+'-'+(++testSeq)})})))
    return
  }
  if(mode!=='mock')return
  const fire=(t,count=1)=>{testSeq++;handle({type:'gift',eventId:'test-'+Date.now()+'-'+testSeq,userId:'TEST-USER-'+(testSeq%7),displayName:TEST_NAMES[testSeq%7],giftId:t.mockId,giftName:t.name,unitCoins:t.coins,count})}
  const gifts=menu.tiers.filter(t=>t.mockId).map(t=>h('button',{textContent:t.coins+' '+Array.from(LABEL[t.species].replace(' ×5','')).slice(0,4).join(''),title:t.name+'（テスト）',onclick:()=>fire(t)}))
  const combo=h('button',{textContent:'連投×12',title:'いちばん安いギフトを12連投（満員と待機列のテスト）',onclick:()=>{const t=menu.tiers.filter(t=>t.mockId)[0];if(t)fire(t,12)}})
  const demo=h('button',{textContent:'▶見本',title:'見本の5件を流す（同じものが2回届く分は1回だけ。単価ちがいは保留）',onclick:async()=>{
    const text=await fetch('mock.jsonl').then(r=>r.text()).catch(()=>'')
    text.trim().split('\n').filter(Boolean).forEach((line,i)=>setTimeout(()=>{try{const m=JSON.parse(line);handle({type:'gift',eventId:String(m.eventId),userId:String(m.userId),displayName:m.name,giftId:String(m.giftId),giftName:'',unitCoins:Number(m.unitCoins),count:Number(m.count)||1})}catch{}},i*200))}})
  const fol=h('button',{textContent:'フォロー',title:'新しい人のフォロー（テスト）。「同じ人」はフォローし直しなので出ないのが正常',onclick:()=>{testSeq++;handle({type:'follow',eventId:'tf-'+Date.now()+'-'+testSeq,userId:'TEST-FOLLOW-'+testSeq,handle:'tf'+testSeq,displayName:TEST_NAMES[testSeq%7]})}})
  const tapBtn=h('button',{textContent:'タップ100',title:'タップ（いいね）100回（テスト）。アリが1匹出る',onclick:()=>{testSeq++;handle({type:'like',eventId:'tl-'+Date.now()+'-'+testSeq,userId:'TEST-TAP',displayName:'たっぷ',count:100})}})
  const refol=h('button',{textContent:'同じ人がフォロー',onclick:()=>handle({type:'follow',eventId:'tf-'+Date.now()+'-r',userId:'TEST-FOLLOW-SAME',handle:'tfsame',displayName:'おなじ人'})})
  testBar.replaceChildren(...gifts,combo,tapBtn,fol,refol,demo)
}

// ---------- 設定画面 ----------
let draft=null,msg=''
const keyNote=k=>k?'いま入っているキー：'+k.length+'文字 ／ 最後の4文字「'+k.slice(-4)+'」（TikToolsの画面の末尾と同じか見くらべてください）':'キーはまだ入っていません。'
const linkText=()=>({on:'● つながっています',wait:'○ つないでいます…',off:'○ つないでいます…'+(cloudOn()?why:'（TikFinityを起動してください）')})[link]
function openSettings(){draft=copy(settings);draft.mode=mode;draft.menu=copy(menu);draft.arena=[0,1,2,3,4,5].map(extraNames);draft.cloud={on:!!CLOUD.on,user:CLOUD.user||'',key:CLOUD.key||''};msg='';paint();if(!dialog.open)dialog.showModal()}
function drawState(){const e=dialog.querySelector('.state');if(e)e.textContent=TRIAL?'お試しの画面です。ギフトはつなぎません（通常の画面でつながります）。':mode==='live'?srcName()+'　'+linkText()+(link==='on'&&T.heard?'　（最後に受信：'+Math.round((Date.now()-T.heard)/1000)+'秒前）':'')+(cloudOn()&&link!=='on'&&said?'　｜　相手の返事：'+said:''):mode==='mock'?'テスト中：実ギフトは使いません。下のボタンで試せます。':'デモ：ギフトはつなぎません。下のボタンで蟲を出せます。'}
function drawLog(){
  const box=dialog.querySelector('.logs');if(!box||!draft)return
  if(!LOG.length){box.replaceChildren(h('p',{textContent:'まだ届いていません。'}));return}
  box.replaceChildren(...LOG.slice(0,12).map(x=>{
    const row=h('div',{class:'log'},h('span',{class:['召喚','回復','奥義'].includes(x.result)?'ok':'held',textContent:x.result+(x.detail?'：'+x.detail:'')}),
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
    h('div',{class:'row'},h('span',{textContent:'出す蟲'}),h('select',{style:'flex:1',onchange:e=>t.species=e.target.value},SPECIES.map(s=>h('option',{value:s,textContent:LABEL[s],selected:t.species===s})))),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!t.byPrice,onchange:e=>t.byPrice=e.target.checked}),h('span',{textContent:'名前が合わなくても、このコイン数のギフトなら出す'}))))
  const out=h('textarea',{placeholder:'「書き出し」で今の表がここに出ます。別のPCへ移す時はこの文字を写して「読み込み」。'})
  dialog.replaceChildren(...[
    h('h2',{textContent:'ギフト連携の設定'}),
    h('div',{class:'row'},modeBtn('demo','デモ'),modeBtn('mock','テスト'),modeBtn('live','本番（LIVE）')),
    h('p',{class:'state'}),
    msg?h('p',{class:'held',textContent:msg}):null,
    h('h3',{textContent:'ギフト表（ギフトの名前と単価の両方が合った時だけ、その蟲を召喚する）'}),
    ...tiers,
    h('div',{class:'row'},h('button',{textContent:'＋ 段を追加',onclick:()=>{m.tiers.push({name:'新しいギフト',coins:1,names:[],mockId:'test-new-'+Date.now(),liveId:null,species:SPECIES[0]});paint()}}),
      h('button',{textContent:'最初の表に戻す',onclick:()=>{draft.menu=copy(fileMenu);msg='最初の表に戻しました。「保存」で反映します。';paint()}})),
    h('h3',{textContent:'三つ巴の応援ギフト（決勝の戦闘中だけ）'}),
    h('p',{textContent:'1コイン＝HP＋1。どの席がどれかは、決勝のたびにまざります。99コイン＝その席の奥義。届く名前がちがう時は、下の「届いたギフト」の名前か番号を足してください。'}),
    ...[...HEAL.map((t,i)=>[t,i,'回復']),...ULT.map((t,i)=>[t,3+i,'第'+(i+1)+'席の奥義'])].map(([t,i,what])=>h('div',{class:'row'},h('span',{textContent:what+'：'+(t?t.gift+((t.ids||[]).concat(draft.arena[i]).some(x=>/^\d+$/.test(x))?'':'（番号は未設定・名前で判定）'):'未設定')}),h('input',{value:draft.arena[i].join('、'),style:'flex:1',placeholder:'足す名前・番号（、で区切る）',oninput:e=>draft.arena[i]=e.target.value.split(/[、,，]/).map(x=>x.trim()).filter(Boolean).slice(0,8)}))),
    h('h3',{textContent:'ルール'}),
    h('div',{class:'row'},h('span',{textContent:'連投'}),h('select',{style:'flex:1',onchange:e=>draft.perGift=e.target.value==='1'},
      h('option',{value:'1',textContent:'1個ごとに1口召喚（満員なら待機列へ）',selected:!!draft.perGift}),h('option',{value:'0',textContent:'連投は何個でも1口',selected:!draft.perGift}))),
    h('div',{class:'row'},h('span',{textContent:'フォローで出す蟲'}),h('select',{style:'flex:1',onchange:e=>draft.follow=e.target.value},
      h('option',{value:'',textContent:'出さない',selected:!draft.follow}),SPECIES.map(sp=>h('option',{value:sp,textContent:LABEL[sp],selected:draft.follow===sp})))),
    h('p',{textContent:'フォローは1人1回だけ。フォローし直しでは出ません（この端末に記録）。'}),
    h('p',{textContent:'待機列は、コインの多いギフトが先（同じ値段は届いた順）。'}),
    h('p',{textContent:'定員は'+G.state().capacity+'匹（アリは1口で5匹）。満員・停止中は待機列に並び、空いたら届いた順に出ます。'}),
    h('h3',{textContent:'スマホだけで配信する時（PCのTikFinityを使う時は空のまま）'}),
    h('div',{class:'row'},h('input',{type:'checkbox',checked:!!draft.cloud.on,onchange:e=>draft.cloud.on=e.target.checked}),h('span',{textContent:'スマホ用のつなぎ先を使う'})),
    h('div',{class:'row'},h('span',{textContent:'ユーザー名'}),h('input',{value:draft.cloud.user,style:'flex:1',placeholder:'配信するTikTokのID（@なし）',autocapitalize:'off',oninput:e=>draft.cloud.user=e.target.value.trim()})),
    h('div',{class:'row'},h('span',{textContent:'キー'}),h('input',{type:'password',value:draft.cloud.key,style:'flex:1',placeholder:'この端末にだけ保存されます',autocomplete:'off',oninput:e=>{draft.cloud.key=e.target.value.replace(/\s+/g,'');const n=dialog.querySelector('.keynote');if(n)n.textContent=keyNote(draft.cloud.key)}})),
    h('p',{class:'keynote',textContent:keyNote(draft.cloud.key)}),
    h('h3',{textContent:'届いたギフト（新しい順）'}),h('div',{class:'logs'}),
    h('h3',{textContent:'表の持ち運び'}),out,
    h('div',{class:'row'},h('button',{textContent:'書き出し',onclick:()=>{out.value=JSON.stringify(cleanMenu(m),null,1);out.select()}}),
      h('button',{textContent:'読み込み',onclick:()=>{try{const v=cleanMenu(JSON.parse(out.value));if(!v.tiers.length)throw 0;draft.menu=v;msg='読み込みました。「保存」で反映します。'}catch{msg='読み込めませんでした。書き出した文字をそのまま貼ってください。'}paint()}})),
    // 軽量版：画質の段階（キーボードの F4／F1／F2／F3 と同じ。押したらすぐ切りかわり、端末が覚える）
    ...(window.KQuality?[h('div',{class:'row'},h('span',{textContent:'画質'}),...[[4,'最高画質'],[1,'高画質'],[2,'軽量'],[3,'超軽量']].map(([n,t])=>h('button',{textContent:(KQuality.level===n?'● ':'')+t+'（F'+n+'）',onclick:()=>{KQuality.set(n);paint()}})))]:[]),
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
  buildTest();prices();dialog.close()
}
state()
})()
