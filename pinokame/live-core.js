// ウミガメ救出作戦 ｜ ギフトの受け取り係（画面には触らない部品）
// 届いた通知を共通の形に直す → 二重カウントを外す → バラ・香水・ドーナツのどれかを決める。
;(function(root){
'use strict'

// 半角カナ・全角英字・空白・記号のちがいは同じ名前として扱う
const norm=x=>{let t=String(x==null?'':x);try{t=t.normalize('NFKC')}catch(e){}return t.toLowerCase().replace(/[\s\u3000_\-・.!！'’]/g,'')}

// ギフト表の最初の形。ギフトの番号（ID）は決め打ちしない。名前で見分け、届いた番号は設定画面から後で登録できる。
const DEFAULT_TABLE=[
  {key:'rose',label:'バラ',effect:'＋100',coins:1,names:['Rose','バラ','ローズ','薔薇'],ids:[],byPrice:true},
  {key:'perfume',label:'香水',effect:'−1,000',coins:20,names:['Perfume','香水','パフューム'],ids:[],byPrice:true},
  {key:'donut',label:'ドーナツ',effect:'＋3,000',coins:30,names:['Doughnut','Donut','ドーナツ','ドーナッツ'],ids:[],byPrice:true}
]
function cleanTable(raw){
  const list=Array.isArray(raw)?raw:[]
  return DEFAULT_TABLE.map(d=>{
    const t=list.find(x=>x&&x.key===d.key)||{}
    const names=[...new Set((Array.isArray(t.names)?t.names:d.names).map(x=>String(x).trim().slice(0,40)).filter(Boolean))].slice(0,16)
    const ids=[...new Set((Array.isArray(t.ids)?t.ids:[]).map(x=>String(x).trim().slice(0,40)).filter(Boolean))].slice(0,16)
    const coins=Number(t.coins)
    return {key:d.key,label:d.label,effect:d.effect,coins:Number.isFinite(coins)&&coins>0?Math.floor(coins):d.coins,names:names.length?names:[...d.names],ids,byPrice:t.byPrice==null?true:!!t.byPrice}
  })
}
// どのギフトかを決める。①登録した番号 ②名前がぴったり ③名前が届かない・合わない時は1個のコイン数（「コイン数でも受ける」が入っているギフトだけ。蠱毒と同じ考え方）。どれにも合わなければ保留
function findSlot(table,ev){
  const id=ev.giftId==null?'':String(ev.giftId),k=norm(ev.giftName)
  const byId=id?table.filter(t=>t.ids.includes(id)):[]
  if(byId.length===1)return {slot:byId[0],how:'番号'}
  const byName=k?table.filter(t=>t.names.some(n=>norm(n)===k)):[]
  if(byName.length===1)return {slot:byName[0],how:'名前'}
  if(byName.length>1)return {slot:null,reason:'表の名前が重複'}
  if(!k){
    const byCoin=table.filter(t=>Number(ev.unitCoins)===t.coins)
    if(byCoin.length===1)return {slot:byCoin[0],how:'単価'}
    return {slot:null,reason:'名前が届いていない'}
  }
  const byCoin=table.filter(t=>t.byPrice&&Number(ev.unitCoins)===t.coins)
  if(byCoin.length===1)return {slot:byCoin[0],how:'単価'}
  return {slot:null,reason:'対象外のギフト'}
}

// ---------- 受信元の形式 → 共通の形式 ----------
// TikFinity（ws://localhost:21213）と、同じ {event,data} 形式のつなぎ先に対応。ギフト以外は使わない。
let localSeq=0
function fromTikEvent(msg){
  if(!msg||typeof msg!=='object'||msg.event!=='gift'||!msg.data||typeof msg.data!=='object')return null
  const d=msg.data,u=d.user&&typeof d.user==='object'?d.user:d,gd=d.giftDetails||d.extendedGiftInfo||d.gift||{}
  const pick=(...a)=>a.find(x=>x!=null&&x!=='')
  const userId=u.userId!=null&&u.userId!==''?String(u.userId):u.uniqueId?'@'+u.uniqueId:''
  if(!userId)return null
  const id=pick(d.giftId,gd.id,gd.giftId),gtype=pick(d.giftType,gd.giftType,gd.type)
  const giftName=String(pick(d.giftName,gd.giftName,gd.name)||'')
  if(id==null&&!giftName)return null
  const giftId=id==null?'':String(id)
  const n=Number(pick(d.repeatCount,d.repeat_count,d.comboCount,1)),count=Number.isSafeInteger(Math.floor(n))&&n>=1?Math.floor(n):1
  const mid=pick(d.msgId,d.messageId,d.msg_id)
  const ev={type:'gift',userId,displayName:String(u.nickname||u.uniqueId||'ゲスト'),giftId,giftName,
    unitCoins:Number(pick(d.diamondCount,gd.diamondCount,gd.diamond_count)),count,eventId:mid!=null?String(mid):null}
  // 連投できるギフト：個数は「ここまでの合計」で何度も届く
  const streak=Number(gtype)===1||(gtype==null&&'repeatEnd' in d)
  if(streak){
    const group=pick(d.groupId,d.group_id)
    ev.streakId=userId+':'+(giftId||norm(giftName))+':'+(group==null?'':group)
    ev.streakEnd=!!d.repeatEnd
    ev.loose=group==null            // 連投の区切り番号が届かない受信元
  }
  if(!ev.eventId){ev.eventId='local:'+(++localSeq);ev.noId=true}
  return ev
}

// ---------- 二重カウントの防止 ----------
// ・同じ通知（同じ番号）は1回だけ。つなぎ直した後に同じ通知がもう一度届いても増えない。
// ・連投は「送った人・ギフト・連投のまとまり」ごとに、前回までの最大の個数を覚えて、増えた分だけ返す。
// ・覚えた内容は期限つき（古いものから捨てる）。別の人・別の連投には影響しない。
class Receiver{
  constructor({limit=20000,seenMs=30*60000,streakMs=10*60000}={}){
    this.limit=limit;this.seenMs=seenMs;this.streakMs=streakMs
    this.seen=new Map();this.streaks=new Map();this.swept=0
  }
  // 新しく増えた個数だけを count に入れて返す（total はその連投の合計）。重複・増えていない時は null
  accept(ev,now=Date.now()){
    if(!ev||!ev.userId||!ev.eventId)return null
    if(now-this.swept>60000)this.sweep(now)
    if(!ev.noId){
      const key=ev.streakId!=null?ev.eventId+'#'+ev.count:ev.eventId
      if(this.seen.has(key))return null
      this.seen.set(key,now)
      if(this.seen.size>this.limit)this.seen.delete(this.seen.keys().next().value)
    }
    if(ev.streakId==null)return {...ev,total:ev.count}
    let st=this.streaks.get(ev.streakId)
    if(st&&ev.loose){
      // 区切り番号がない受信元：終わった後・しばらく間が空いた後は、新しい連投として数える
      if(st.end){if(ev.streakEnd&&ev.count===st.c&&now-st.t<1500)return null;st=null}
      else if(now-st.t>12000)st=null
      else if(ev.count<st.c&&now-st.t>8000)st=null
    }
    const before=st?st.c:0,fresh=Math.max(0,ev.count-before)
    this.streaks.delete(ev.streakId)                       // 入れ直して「新しい順」を保つ
    this.streaks.set(ev.streakId,{c:Math.max(before,ev.count),t:now,end:!!ev.streakEnd||(st?st.end&&!ev.loose:false)})
    if(this.streaks.size>this.limit)this.streaks.delete(this.streaks.keys().next().value)
    return fresh>0?{...ev,count:fresh,total:ev.count}:null
  }
  sweep(now){
    this.swept=now
    for(const [k,t] of this.seen){if(now-t>this.seenMs)this.seen.delete(k);else break}
    for(const [k,s] of this.streaks){if(now-s.t>this.streakMs)this.streaks.delete(k);else break}
  }
}

const api={norm,DEFAULT_TABLE,cleanTable,findSlot,fromTikEvent,Receiver}
root.ShoreCore=api
if(typeof module==='object'&&module.exports)module.exports=api
})(typeof globalThis!=='undefined'?globalThis:this)
