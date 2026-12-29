// Cham Café ｜ 受信と注文管理（画面には触らない部品）
// ブラウザでは window.ChamCore、Node では require / import で同じものを使う。
;(function(root){
'use strict'

// もとの11種 ＋ 追加トッピング24種 ＋ 立体ラテアート18種（名前は extras/catalog.json と同じ。立体ラテアートは頭に「泡の」を付ける）
const TOPPINGS_OLD=['ココア','シナモン','チョコソース','キャラメル','ホイップ','マシュマロ','いちご','名前チョコ','金箔','花びら','泡の猫']
const TOPPINGS_NEW=['木いちご','ブルーベリー','金箔ハート','ミント','ウエハース','オレンジ','ジンジャーマン','抹茶クリーム','チェリー','ミニドーナツ','白チョコの羽','星クッキー','マンゴー','いちじく','バニラアイス','花の和菓子','ピスタチオチョコ','焦がしバナナ','ハートパイ','ワッフル','マロングラッセ','キャンディケイン','キウイ','紫芋モンブラン']
const FOAM_NEW=['泡の子犬','泡のパンダ','泡のうさぎ','泡のくま','泡のラッコ','泡のペンギン','泡のトラ','泡のコアラ','泡のアザラシ','泡のレッサーパンダ','泡のカピバラ','泡のゾウ','泡のハリネズミ','泡のカエル','泡のおやすみ月','泡のひよこ','泡のおばけ','泡の雪だるま']
const ALL_TOPPINGS=[...TOPPINGS_OLD,...TOPPINGS_NEW,...FOAM_NEW]
// 立体ラテアート（泡で作った動物など）。1杯に1つだけ
const FOAM=['泡の猫',...FOAM_NEW]
// その段でえらんだ物の中から、立体ラテアートを1つ（あれば必ず）＋ほかのトッピングを kinds 種類以上、毎回ちがう組み合わせでえらぶ
function rollToppings(list,rand=Math.random,kinds=2){
  const foam=list.filter(n=>FOAM.includes(n)),rest=list.filter(n=>!FOAM.includes(n)),out=[]
  if(foam.length)out.push(foam[Math.floor(rand()*foam.length)%foam.length])
  const least=Math.min(rest.length,Math.max(1,kinds)),want=Math.min(rest.length,least+Math.floor(rand()*3)),bag=rest.slice()
  for(let i=0;i<want;i++)out.push(bag.splice(Math.floor(rand()*bag.length)%bag.length,1)[0])
  return ALL_TOPPINGS.filter(n=>out.includes(n))
}

// ---------- 対応表 ----------
function cleanMenu(raw){
  const sides=Array.isArray(raw?.sides)?raw.sides.map(String):[]
  const tiers=(Array.isArray(raw?.tiers)?raw.tiers:[]).map(t=>({
    name:String(t.name??'').slice(0,24),
    coins:Number(t.coins),
    mockId:t.mockId==null||t.mockId===''?null:String(t.mockId),
    liveId:t.liveId==null||t.liveId===''?null:String(t.liveId),
    quality:Math.max(0,Math.min(2,Math.round(Number(t.quality)||0))),
    toppings:ALL_TOPPINGS.filter(n=>(t.toppings||[]).includes(n)),
    names:[...new Set((Array.isArray(t.names)?t.names:[]).map(x=>String(x).trim().slice(0,24)).filter(Boolean))].slice(0,12),
    random:!!t.random,
    kinds:Math.max(0,Math.min(40,Math.round(Number(t.kinds)||0))),
    deluxe:!!t.deluxe,
    side:!!t.side
  })).filter(t=>t.name&&Number.isFinite(t.coins)&&t.coins>0)
  return {sides,tiers}
}

// 半角カナ・全角英字・空白・記号のちがいは同じ名前として扱う（今までのゲームと同じ見分け方）
const norm=x=>{let t=String(x||'');try{t=t.normalize('NFKC')}catch{}return t.toLowerCase().replace(/[\s　_\-・.!！'’]/g,'')}
function sameGift(tier,giftName){
  const k=norm(giftName);if(!k)return false
  return [tier.name,...(tier.names||[])].map(norm).filter(Boolean).some(a=>a===k||(a.length>=4&&(k.includes(a)||(k.length>=4&&a.includes(k)))))
}
// テスト：テスト用ID。本番：ギフトの名前（または登録した本番ID）。どちらも単価が合う段がちょうど1つの時だけ返す
function findTier(menu,event,mock){
  const {userId,eventId,giftId,unitCoins}=event
  if(!userId||!eventId||giftId==null||giftId==='')return {tier:null,reason:'情報不足'}
  const sameId=menu.tiers.filter(t=>mock?t.mockId!=null&&String(t.mockId)===String(giftId):(t.liveId!=null&&String(t.liveId)===String(giftId))||sameGift(t,event.giftName))
  if(!sameId.length)return {tier:null,reason:'未登録'}
  const hits=sameId.filter(t=>unitCoins===t.coins)
  if(!hits.length)return {tier:null,reason:'単価違い'}
  if(hits.length>1)return {tier:null,reason:'表が重複'}
  return {tier:hits[0],reason:''}
}
function makeOrder(menu,event,{mock=false,sideSlot=0}={}){
  const {tier:t}=findTier(menu,event,mock)
  if(!t)return null
  const sides=menu.sides
  return {userId:event.userId,eventId:event.eventId,menu:t.name,coins:t.coins,quality:t.quality,
    toppings:[...t.toppings],sideIndex:t.side&&sides.length?sideSlot%sides.length:-1}
}

// ---------- 受信元の形式 → 共通の形式 ----------
// TikFinity（ws://localhost:21213）と、同じ {event,data} 形式の中継に対応。
let localSeq=0
function fromTikEvent(msg){
  if(!msg||typeof msg!=='object'||!msg.data)return null
  const d=msg.data,u=d.user&&typeof d.user==='object'?d.user:d,gd=d.giftDetails||d.extendedGiftInfo||d.gift||{}
  const pick=(...a)=>a.find(x=>x!=null&&x!=='')
  // アイコン画像のアドレス：連携ソフトによって入っている場所が違うので、ありそうな所を全部ひろう（1つ目がだめでも次を試せるように）
  const list=x=>Array.isArray(x)?x:x&&typeof x==='object'?[x.url,...(x.urls||[]),...(x.urlList||[]),...(x.url_list||[])]:[x]
  const pics=[...new Set([d.profilePictureUrl,u.profilePictureUrl,d.avatarUrl,u.avatarUrl,d.userDetails&&d.userDetails.profilePictureUrls,u.userDetails&&u.userDetails.profilePictureUrls,u.profilePicture,d.profilePicture,u.profilePictureUrls,d.profilePictureUrls,u.avatarThumb,u.avatarMedium,u.avatarLarger,u.avatar_thumb,u.avatar_medium].flatMap(list).filter(x=>typeof x==='string'&&/^https:\/\//.test(x)))].slice(0,6)
  const pic=pics[0]||''
  const mid=pick(d.msgId,d.messageId)
  const userId=u.userId!=null&&u.userId!==''?String(u.userId):u.uniqueId?'@'+u.uniqueId:''
  if(!userId)return null
  const base={userId,handle:u.uniqueId?String(u.uniqueId).replace(/^@/,'').toLowerCase():'',displayName:String(u.nickname||u.uniqueId||'ゲスト'),
    avatarUrl:pic,avatarUrls:pics,eventId:mid!=null?String(mid):null}
  if(msg.event==='gift'){
    const id=pick(d.giftId,gd.id,gd.giftId),gtype=pick(d.giftType,gd.giftType)
    if(id==null)return null
    const giftId=String(id),count=Math.max(1,Math.floor(Number(d.repeatCount)||1))
    const streak=gtype===1||(gtype==null&&'repeatEnd' in d)
    const ev={...base,type:'gift',giftId,giftName:String(pick(d.giftName,gd.giftName,gd.name)||''),unitCoins:Number(pick(d.diamondCount,gd.diamondCount,gd.diamond_count)),count}
    if(streak){ev.streakId=userId+':'+giftId+':'+(d.groupId??'');ev.streakEnd=!!d.repeatEnd;ev.loose=d.groupId==null||d.groupId===''}
    if(!ev.eventId){ev.eventId='local:'+(++localSeq);ev.noId=true}
    return ev
  }
  if(msg.event==='follow'||(msg.event==='social'&&[d.action,d.displayType,d.label,d.type,d.socialType].some(x=>typeof x==='string'&&/follow/i.test(x))))return {...base,type:'follow',eventId:base.eventId||'local:'+(++localSeq)}
  if(msg.event==='like')return {...base,type:'like',eventId:base.eventId||'local:'+(++localSeq),count:Math.max(1,Number(d.likeCount)||1)}
  if(msg.event==='chat')return {...base,type:'chat',eventId:base.eventId||'local:'+(++localSeq),comment:String(d.comment||'')}
  return null
}

// ---------- 重複除去と連投の差分 ----------
class Receiver{
  constructor(limit=6000){this.limit=limit;this.seen=new Set();this.streaks=new Map()}
  // 新しい分だけを count に入れて返す。重複・増えていない連投は null。
  accept(ev,now=Date.now()){
    if(!ev||!ev.userId||!ev.eventId)return null
    if(!ev.noId){
      const key=ev.streakId!=null?ev.eventId+'#'+ev.count:ev.eventId
      if(this.seen.has(key))return null
      this.remember(this.seen,key)
    }
    if(ev.streakId==null)return ev
    let st=this.streaks.get(ev.streakId)
    if(st&&ev.loose){      // 連投の区切り番号が届かない受信元：終わった後・間が空いた後は新しい連投として数える
      if(st.end){if(ev.streakEnd&&ev.count===st.c&&now-st.t<1500)return null;st=null}
      else if(ev.count<st.c&&now-st.t>8000)st=null
    }
    const before=st?st.c:0
    const fresh=Math.max(0,ev.count-before)
    this.streaks.delete(ev.streakId)                       // 入れ直して「新しい順」を保つ
    this.streaks.set(ev.streakId,{c:Math.max(before,ev.count),t:now,end:!!ev.streakEnd})
    if(this.streaks.size>this.limit)this.streaks.delete(this.streaks.keys().next().value)
    return fresh>0?{...ev,count:fresh,total:ev.count}:null
  }
  remember(set,key){set.add(key);if(set.size>this.limit)set.delete(set.values().next().value)}
}

// ---------- 注文帳：贈った本人の一杯だけを作る・上げる ----------
// canEdit(order) は「いま制作中の一杯をまだ書き換えてよいか」を画面側が答える。
class OrderBook{
  constructor({menu,mock=false,repeat='upgrade',maxWaiting=3,maxTotal=1000,canEdit=()=>false}={}){
    this.menu=cleanMenu(menu);this.mock=mock;this.repeat=repeat;this.maxWaiting=maxWaiting;this.maxTotal=maxTotal;this.canEdit=canEdit
    this.waiting=[];this.current=null;this.sideSlot=0;this.log=[];this.rand=Math.random
  }
  setMenu(menu){this.menu=cleanMenu(menu)}
  rank(tier){return tier.coins*1000+this.menu.tiers.indexOf(tier)}
  note(ev,result,detail=''){
    this.log.unshift({at:Date.now(),userId:ev.userId,name:ev.displayName||'',giftId:ev.giftId,giftName:ev.giftName||'',unitCoins:ev.unitCoins,count:ev.count||1,result,detail})
    if(this.log.length>40)this.log.length=40
  }
  fill(order,tier){
    order.menu=tier.name;order.coins=tier.coins;order.rank=this.rank(tier);order.quality=tier.quality
    order.toppings=tier.random?rollToppings(tier.toppings,this.rand,tier.kinds||2):[...tier.toppings]
    order.deluxe=!!tier.deluxe      // 豪華な一杯：大きいカップ＋メッセージカード。金箔は必ずのせる
    if(order.deluxe&&tier.toppings.includes('金箔')&&!order.toppings.includes('金箔'))order.toppings=ALL_TOPPINGS.filter(n=>n==='金箔'||order.toppings.includes(n))
    const sides=this.menu.sides
    if(tier.side&&sides.length){if(!(order.sideIndex>=0))order.sideIndex=this.sideSlot++%sides.length}
    else order.sideIndex=-1
    return order
  }
  create(ev,tier){
    const order=this.fill({live:true,userId:ev.userId,eventId:ev.eventId,name:ev.displayName||'ゲスト',avatarUrl:ev.avatarUrl||'',avatarUrls:ev.avatarUrls||(ev.avatarUrl?[ev.avatarUrl]:[]),sideIndex:-1},tier)
    this.waiting.push(order);return order
  }
  // 戻り値 {action,order}。action: new / upgrade-current / upgrade-waiting / ignored / held
  gift(ev){
    const {tier,reason}=findTier(this.menu,ev,this.mock)
    if(!tier){this.note(ev,'保留',reason);return {action:'held',reason}}
    const mine=this.waiting.filter(o=>o.userId===ev.userId)
    if(this.repeat==='stack'){
      const made=[]
      for(let i=0;i<Math.max(1,ev.count||1)&&mine.length+made.length<this.maxWaiting&&this.waiting.length<this.maxTotal;i++)made.push(this.create(ev,tier))
      if(!made.length){this.note(ev,'見送り','待ちが上限');return {action:'ignored',reason:'待ちが上限'}}
      this.note(ev,'注文',tier.name+' ×'+made.length);return {action:'new',order:made[0],orders:made}
    }
    const live=this.current&&this.current.userId===ev.userId&&this.canEdit(this.current)?this.current:null
    const target=live||mine[0]
    if(!target&&this.waiting.length>=this.maxTotal){this.note(ev,'見送り','待ちが上限');return {action:'ignored',reason:'待ちが上限'}}
    if(!target){const order=this.create(ev,tier);this.note(ev,'注文',tier.name);return {action:'new',order,orders:[order]}}
    if(this.rank(tier)<=target.rank){this.note(ev,'見送り','同じか下のメニュー');return {action:'ignored',reason:'同じか下のメニュー'}}
    this.fill(target,tier);target.name=ev.displayName||target.name
    this.note(ev,'格上げ',tier.name)
    return {action:live?'upgrade-current':'upgrade-waiting',order:target}
  }
  // フォローのお礼など、ギフトなしで1杯だけ出す（だれに何回出すかは呼ぶ側で管理する）
  treat(ev,tier){
    if(!tier||!ev.userId||this.waiting.length>=this.maxTotal)return {action:'ignored'}
    const order=this.create(ev,tier);return {action:'new',order,orders:[order]}
  }
  // 参加キーワードなど、ギフトなしの登録（すでに注文がある人は増やさない）
  join(ev,tierIndex){
    const tier=this.menu.tiers[tierIndex]
    if(!tier||!ev.userId)return {action:'held'}
    if(this.waiting.some(o=>o.userId===ev.userId)||(this.current&&this.current.userId===ev.userId))return {action:'ignored'}
    const order=this.create(ev,tier);return {action:'new',order,orders:[order]}
  }
  start(order){const i=this.waiting.indexOf(order);if(i>=0)this.waiting.splice(i,1);this.current=order||null}
  finish(order){if(this.current===order)this.current=null}
}

const api={ALL_TOPPINGS,TOPPINGS_OLD,TOPPINGS_NEW,FOAM,rollToppings,norm,sameGift,cleanMenu,findTier,makeOrder,fromTikEvent,Receiver,OrderBook}
root.ChamCore=api
if(typeof module==='object'&&module.exports)module.exports=api
})(typeof globalThis!=='undefined'?globalThis:this)
