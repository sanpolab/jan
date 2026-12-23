// TikTok LIVE のギフトを、TikFinity（配信ソフト）から受け取ってゲームに渡す部分。
// ゲーム本体（game.js）は変えていない。鍵やパスワードは使わない（TikFinity が同じパソコンで出している窓口につなぐだけ）。
window.receiveGift = (eventId, effect, name) => window.DeepRail.apply({id:eventId,type:effect,name})

;(function(){
  /* ---- ギフトの割り当て（ここを書きかえれば変えられる） ----
     効き目の名前は game.js の effects を見る（zako・fog・jam・mob5・strong・rage・lastboss／heal・ammo・rapid・rocket・support・slow・onepunch） */
  const MAP=[
    /* 妨害 */
    ['zako',     1, ['ハートミー','ハトミ','heartme','heartme!']],
    ['zako',    10, ['うどん脳','udonbrain']],
    ['fog',     10, ['アイスバー','icecreambar','icebar','popsicle','アイスキャンディー','アイスキャンディ']],
    ['jam',     20, ['G.O.A.T.バスカー','GOATバスカー','goatbusker','g.o.a.t.busker']],
    ['mob5',    30, ['ドーナッツ','ドーナツ','doughnut','donut']],
    ['strong',  99, ['帽子と口ひげ','hatandmustache','hat&mustache','hatmustache','mustachehat']],
    ['rage',   100, ['ハートポーズ','heartpose','heartgesture']],
    ['lastboss',199,['ローズハンド','rosehand','handrose']],
    /* お助け */
    ['heal',     1, ['バラ','rose','ローズ']],
    ['ammo',     1, ['TikTok','tiktok','ティックトック']],
    ['rapid',   10, ['ローザ','rosa']],
    ['rocket',  20, ['香水','perfume']],
    ['support', 50, ['天才','genius','youreagenius']],
    ['slow',    99, ['折り鶴','折鶴','おりづる','papercrane','papercranes']],
    ['onepunch',199,['ハート','hearts']],
  ];
  const HOLD_MS=20000;   /* ゲームが止まっている時・敵がいっぱいの時に、ギフトを取っておく長さ */
  const HOLD_MAX=80;     /* 取っておく数の上限（あふれたら古いものから捨てる） */
  const PER_GIFT_MAX=30; /* 1回のギフト（連続ぶん）で数える上限 */
  const STEP_MS=160;
  const LIKES_PER_ZAKO=100; /* タップ（いいね）何回でザコ1体か */     /* 1つずつ渡す間隔 */

  const Q=new URLSearchParams(location.search);
  const nrm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s\u3000・.．。!！?？'’"“”\-ー_]/g,'');
  const TABLE=new Map(); for(const [fx,,names] of MAP) for(const n of names) TABLE.set(nrm(n),fx);
  function effectOf(name,coins){
    const k=nrm(name); if(!k) return null;
    if(TABLE.has(k)) return TABLE.get(k);
    for(const [fx,c,names] of MAP){ if(coins==null || Number(coins)!==c) continue; for(const n of names){ const a=nrm(n); if(a.length>=3 && (k.includes(a)||a.includes(k))) return fx; } }   /* 名前が少し違う時：コイン数が同じ時だけ、同じギフトとみなす */
    return null;
  }

  const RUN=Date.now().toString(36)+Math.random().toString(36).slice(2,6);   /* この画面を開いた回ごとの印（前の配信のぶんと混ざらないように） */
  let seq=0;
  const hold=[];        /* {id,fx,until} */
  const LOG=[];         /* 届いたギフトの記録（新しい順・30件）。名前ちがいを調べる時に見る */
  const streak={}; const followed=new Set(); let likes=0;
  const st={ok:false,tries:0,wait:3000,got:0,sent:0,dropped:0};
  const SPAWN={enemy:1,heavy:1,eye:1};

  function push(fx,n,live,name){
    for(let i=0;i<n;i++){ hold.push({id:`${live||'live'}:${RUN}:${++seq}`,fx,name,until:Date.now()+HOLD_MS}); }
    while(hold.length>HOLD_MAX){ hold.shift(); st.dropped++; }
  }
  setInterval(()=>{
    const now=Date.now();
    while(hold.length && hold[0].until<now){ hold.shift(); st.dropped++; }   /* 期限切れは捨てる */
    if(!hold.length || !window.DeepRail) return;
    const s=window.DeepRail.state();
    if(s.mode!=='play') return;                                               /* 止まっている間は取っておく */
    const i=hold.findIndex(h=>!(SPAWN[h.fx] && s.enemies>=8));                /* 敵がいっぱいの間、敵を呼ぶギフトは待たせる。ほかは先に通す */
    if(i<0) return;
    const h=hold.splice(i,1)[0];
    if(window.receiveGift(h.id,h.fx,h.name)) st.sent++; else st.dropped++;           /* ことわられたものは送り直さない */
  },STEP_MS);

  function onGift(d){
    const u=d.user||{}, gd=d.giftDetails||d.extendedGiftInfo||d.gift||{};
    const gname=d.giftName||gd.giftName||gd.name||'';
    const coins=d.diamondCount!=null?d.diamondCount:(gd.diamondCount!=null?gd.diamondCount:gd.diamond_count);
    const gid=d.giftId!=null?d.giftId:(gd.id!=null?gd.id:gd.giftId);
    const gtype=d.giftType!=null?d.giftType:gd.giftType;
    const who=d.uniqueId||u.uniqueId||d.nickname||u.nickname||'?';
    const rc=Math.max(1,parseInt(d.repeatCount,10)||1), end=!!d.repeatEnd;
    let n=rc;
    if(gtype===1){   /* 連続で投げられるギフト：途中の知らせが何度も来るので、増えた分だけ数える */
      const k=who+'|'+gid, now=Date.now(), p=streak[k];
      const dup=!!(p && p.end && end && rc===p.c && now-p.t<800);
      const last=(p && !p.end && now-p.t<7000)?p.c:0;
      n=dup?0:(rc>last?rc-last:(rc<last?rc:((!end && p && now-p.t>1500)?rc:0)));
      streak[k]={c:rc,t:now,end};
    }
    if(n<=0) return;
    const fx=effectOf(gname,coins);
    st.got+=n;
    LOG.unshift({t:new Date().toLocaleTimeString(),name:gname,coins,n,fx:fx||'（割り当てなし）'}); if(LOG.length>30) LOG.pop();
    if(fx) push(fx,Math.min(n,PER_GIFT_MAX),d.roomId||d.tikfinityUserId||'live',d.nickname||u.nickname||who);
  }
  function onEvent(m){
    if(!m||typeof m!=='object') return;
    const ev=String(m.event||m.type||'').toLowerCase();
    const d=m.data||m, u=d.user||{}, name=d.nickname||u.nickname||d.uniqueId||u.uniqueId||'', key=d.uniqueId||u.uniqueId||name;
    if(ev==='gift') onGift(d);
    else if(ev==='follow'){ if(key&&!followed.has(key)){ followed.add(key); push('zako',1,d.roomId||'live',name); LOG.unshift({t:new Date().toLocaleTimeString(),name:'（フォロー）'+name,n:1,fx:'zako'}); if(LOG.length>30) LOG.pop(); } }   /* フォローは1人1回だけ数える */
    else if(ev==='like'){ likes+=Math.max(1,parseInt(d.likeCount,10)||1); let k=0; while(likes>=LIKES_PER_ZAKO&&k<5){ likes-=LIKES_PER_ZAKO; k++; } if(k) push('zako',k,d.roomId||'live',name); }   /* タップは合計で数えて、たまったら最後に押した人の名前で出す */
  }

  const URLS=['ws://localhost:21213/','ws://127.0.0.1:21213/'];
  function connect(){
    let ws; st.tries++;
    try{ ws=new WebSocket(URLS[st.tries%2]); }catch(e){ setTimeout(connect,st.wait); return; }
    ws.onopen=()=>{ st.ok=true; st.wait=3000; };
    ws.onclose=()=>{ st.ok=false; st.wait=Math.min(20000,st.wait*1.5); setTimeout(connect,st.wait); };   /* 切れたら、間をあけながらつなぎ直す */
    ws.onerror=()=>{};
    ws.onmessage=e=>{ try{ onEvent(JSON.parse(e.data)); }catch(_){} };
  }
  if(Q.get('notf')!=='1') connect();

  /* 確かめる時用。simulate('バラ',3) で、作りもののギフトを流せる */
  window.GiftBridge=Object.freeze({
    simulate:(name,n=1,coins,who='テスト')=>onEvent({event:'gift',data:{giftName:name,diamondCount:coins,repeatCount:n,repeatEnd:true,giftType:2,uniqueId:'test',nickname:who}}),
    event:onEvent,
    status:()=>({connected:st.ok,waiting:hold.length,received:st.got,applied:st.sent,dropped:st.dropped}),
    log:()=>LOG.slice(),
    map:()=>MAP.map(([fx,c,n])=>({fx,coins:c,gift:n[0]})),
  });
})();
