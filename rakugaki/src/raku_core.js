/* 落書きバスターズ（仮の名前）：おそうじロボが壁の落書きを消していく。ギフトを投げた人の名前が壁にスプレーで書かれる。
   時間内に落書きが0になれば配信者の勝ち、残れば落書きの勝ち。数字は「いま壁に残っている落書きの量＋まだ書かれていない待ちの分」。 */
const cv=document.getElementById('cv'), g=cv.getContext('2d'), W=1080, H=1920; cv.width=W; cv.height=H;
const QS=k=>(new RegExp('[?&]'+k+'=([^&]*)').exec(location.search)||[])[1];
const SK=false, UMI=true;
const rand=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), TAU=Math.PI*2;
const FONT="MPR,'Hiragino Maru Gothic ProN','Noto Sans JP','Noto Sans CJK JP',sans-serif", FONTG="DELA,MPR,'Hiragino Kaku Gothic ProN','Noto Sans JP','Noto Sans CJK JP',sans-serif";
/* 壁（落書きが書かれる所）と、その量を数えるための細かいます目 */
const WX=0, WY=0, WW=3600, WH=1400, CS=8, GW=WW/CS, GH=Math.ceil(WH/CS);   /* 壁は横に長い（画面の約2倍）。カメラが横へ動いて見せる */
const PT=20;   /* 硬さ1のます1つ＝落書き20。凝った落書きは硬さ3、超大作は硬さ6（消すのに3倍・6倍かかり、数字も3倍・6倍ぶんある） */
const CFG={min:Number(QS('min'))||10, coin:1000, flw:5000, cmt:300, full:.9, weak:20};
const LV=[null,{hp:1,name:''},{hp:3,name:'凝った落書き',min:100000},{hp:6,name:'超大作',min:1000000}];
const TOOLS=[{k:'sponge',name:'スポンジ',R:46,spd:230,pw:4,vis:250,ax:.5,ay:.56,off:[0,0]},{k:'brush',name:'デッキブラシ',R:72,spd:270,pw:7,sec:30,vis:560,ax:.35,ay:.9,off:[0,0]},{k:'jet',name:'高圧洗浄機',R:92,spd:310,pw:12,sec:30,vis:430,ax:.07,ay:.84,off:[170,-170]}];   /* vis＝絵の大きさ（見た目だけ。消える広さはR）、ax・ay＝絵の中で壁に当たる所、off＝そこを壁の当たり所からどれだけ離すか */
const paint=document.createElement('canvas'); paint.width=WW; paint.height=WH; const pg=paint.getContext('2d');
const low=document.createElement('canvas'); low.width=GW; low.height=GH; const lg=low.getContext('2d');
const msk=document.createElement('canvas'); msk.width=GW; msk.height=GH; const mg=msk.getContext('2d',{willReadFrequently:true});
const HP=new Float32Array(GW*GH); let CELLS=0, SUM=0;
function measure(){ let n=0, sm=0; for(let i=0;i<HP.length;i++){ const v=HP[i]; if(v>0){ n++; sm+=v; } } CELLS=n; SUM=sm; lg.clearRect(0,0,GW,GH); lg.drawImage(paint,0,0,GW,GH); return n; }   /* 数え直し＋小さな地図の絵を作り直す */
const COLS=['#ff3b6b','#ffd23c','#3ddcff','#7dff5a','#ff8a1e','#c77dff','#ffffff','#ff5ad1','#39f0c0'];
const S={t:0,left:CFG.min*60,queue:[],back:0,robo:{x:WW/2,y:WH/2,a:0,tx:WW/2,ty:WH/2,weak:0,stun:0,wob:0,scr:0},tl:[0,0,0],fly:[],pops:[],parts:[],log:[],over:null,shake:0,rate:0,lastN:0,tick:0,cans:[],best:{},total:0,done:0,started:false,flash:0};
let T=0;
const total=()=>SUM*PT+S.back;
/* ---- 落書きを足す ---- */
function addPaint(pts,by,kind){ pts=Math.max(0,Math.round(pts)); if(!pts || S.over) return; S.started=true; S.back+=pts; const lv=kind==='t'?1:pts>=LV[3].min?3:pts>=LV[2].min?2:1;
  if(kind==='t'){ const n=clamp(Math.round(pts/1000),1,40), base=Math.floor(pts/n); for(let i=0;i<n;i++) S.queue.push({by:String(by||'だれか').slice(0,14),pts:i<n-1?base:pts-base*(n-1),lv:1,kind:'t',col:'#e02a22'}); }   /* トマト：1000につき1個（多い時は40個までにまとめて、1個を大きくする） */
  else S.queue.push({by:String(by||'だれか').slice(0,14),pts,lv,kind:kind||'g',col:COLS[(Math.random()*COLS.length)|0]}); if(lv>1) S.log.unshift({s:'★'+LV[lv].name+'！ 消すのに'+LV[lv].hp+'倍かかる',t:6}); S.total+=pts; S.best[by]=(S.best[by]||0)+pts;
  S.pops.push({s:'+'+pts.toLocaleString(),by,t:2.2,x:rand(260,820),y:rand(560,1300),big:pts>=100000}); if(pts>=100000){ se('boom',1); S.shake=Math.max(S.shake,pts>=1000000?1:.5); S.flash=.5; }
  S.log.unshift({s:by+'　+'+pts.toLocaleString(),t:6}); if(S.log.length>5) S.log.length=5; }
function freeSpot(w,h){ let best=null, bs=1e9; for(let k=0;k<14;k++){ const x=rand(w/2+10,WW-w/2-10), y=rand(h/2+10,WH-h/2-10); let s=0; const x0=Math.floor((x-w/2)/CS), x1=Math.floor((x+w/2)/CS), y0=Math.floor((y-h/2)/CS), y1=Math.floor((y+h/2)/CS); for(let yy=y0;yy<=y1;yy+=2) for(let xx=x0;xx<=x1;xx+=2) s+=HP[yy*GW+xx]>0?1:0; if(s<bs){ bs=s; best=[x,y]; } } return best; }
const SCW=1000, SCH=1100, scr=document.createElement('canvas'); scr.width=SCW; scr.height=SCH; const sg=scr.getContext('2d'), slo=document.createElement('canvas'); slo.width=SCW/CS; slo.height=Math.ceil(SCH/CS); const slg=slo.getContext('2d',{willReadFrequently:true});
function tag(name,size,col,rn,lv){ sg.clearRect(0,0,SCW,SCH); sg.save(); sg.translate(SCW/2,SCH*.42); sg.font='900 '+size+'px '+FONTG; sg.textAlign='center'; sg.textBaseline='middle'; sg.lineJoin='round'; const tw=sg.measureText(name).width;
  sg.globalAlpha=.5; sg.fillStyle=col; const nb=Math.min(22,5+size/16); for(let i=0;i<nb;i++){ sg.beginPath(); sg.arc((rn[i*3]-.5)*tw,(rn[i*3+1]-.5)*size,(.08+rn[i*3+2]*.2)*size,0,TAU); sg.fill(); }   /* スプレーのにじみ */
  sg.globalAlpha=1;
  if(lv>=2){ const d=Math.max(4,size*.09); sg.fillStyle=lv===3?'#3a1a00':'#101428'; sg.strokeStyle=sg.fillStyle; sg.lineWidth=Math.max(4,size*.16); for(let q=5;q>=1;q--){ sg.strokeText(name,d*q*.5,d*q*.5); } }   /* 凝った落書き：立体の影をつける */
  sg.lineWidth=Math.max(4,size*.16); sg.strokeStyle=lv===3?'#7a4a00':'#111'; sg.strokeText(name,0,0); sg.lineWidth=Math.max(2,size*.07); sg.strokeStyle=lv===3?'#ffe27a':'#fff'; sg.strokeText(name,0,0);
  if(lv===3){ const gr=sg.createLinearGradient(-tw/2,0,tw/2,0); ['#ff3b6b','#ff8a1e','#ffd23c','#7dff5a','#3ddcff','#c77dff'].forEach((c,i)=>gr.addColorStop(i/5,c)); sg.fillStyle=gr; }
  else if(lv===2){ const gr=sg.createLinearGradient(0,-size*.5,0,size*.5); gr.addColorStop(0,'#ffffff'); gr.addColorStop(.45,col); gr.addColorStop(1,'#20264a'); sg.fillStyle=gr; } else sg.fillStyle=col;
  sg.fillText(name,0,0);
  if(lv>=2){ sg.fillStyle='rgba(255,255,255,.85)'; for(let i=0;i<(lv===3?9:5);i++){ const x=(rn[40+i]-.5)*tw*1.05, y=(rn[50+i]-.5)*size*1.2, r=size*(.03+rn[60+i]*.05); sg.beginPath(); for(let q=0;q<8;q++){ const a=q*TAU/8, rr2=q%2?r*.35:r; sg.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2); } sg.closePath(); sg.fill(); } }   /* きらめき */
  if(lv===3){ const cw=Math.min(tw*.3,size*.9), cy=-size*.62; sg.fillStyle='#ffd23c'; sg.strokeStyle='#7a4a00'; sg.lineWidth=Math.max(3,size*.03); sg.beginPath(); sg.moveTo(-cw/2,cy); sg.lineTo(-cw/2,cy-cw*.42); sg.lineTo(-cw/4,cy-cw*.18); sg.lineTo(0,cy-cw*.55); sg.lineTo(cw/4,cy-cw*.18); sg.lineTo(cw/2,cy-cw*.42); sg.lineTo(cw/2,cy); sg.closePath(); sg.fill(); sg.stroke(); }   /* 超大作：王冠 */
  sg.fillStyle=lv===3?'#ffd23c':col; for(let i=0;i<4;i++){ const dx=(rn[70+i]-.5)*tw, dl=(.3+rn[80+i]*.8)*size, dw=Math.max(3,size*.05); sg.fillRect(dx,size*.3,dw,dl); sg.beginPath(); sg.arc(dx+dw/2,size*.3+dl,dw*.9,0,TAU); sg.fill(); }   /* たれた しずく */
  sg.restore(); slg.clearRect(0,0,slo.width,slo.height); slg.drawImage(scr,0,0,slo.width,slo.height); const d=slg.getImageData(0,0,slo.width,slo.height).data; let n=0; for(let k=3;k<d.length;k+=4) if(d[k]>70) n++; return [n,tw]; }
function put(x,y,rot,hp,pts){   /* 下書き（scr）を壁に写して、その所のます目に硬さを入れる。入った量を返す。書きすぎる時は硬さをうすめて、数字がギフトの量とぴったり合うようにする */
  pg.save(); pg.translate(x,y); pg.rotate(rot); pg.drawImage(scr,-SCW/2,-SCH*.42); pg.restore();
  mg.clearRect(0,0,GW,GH); mg.save(); mg.scale(1/CS,1/CS); mg.translate(x,y); mg.rotate(rot); mg.drawImage(scr,-SCW/2,-SCH*.42); mg.restore();
  const bx0=clamp(Math.floor((x-SCW*.6)/CS),0,GW-1), bx1=clamp(Math.ceil((x+SCW*.6)/CS),1,GW), by0=clamp(Math.floor((y-SCH*.7)/CS),0,GH-1), by1=clamp(Math.ceil((y+SCH*.7)/CS),1,GH), d=mg.getImageData(bx0,by0,bx1-bx0,by1-by0).data; let k=3, pot=0; const idx=[];
  for(let yy=by0;yy<by1;yy++) for(let xx=bx0;xx<bx1;xx++,k+=4){ if(d[k]>70){ const i=yy*GW+xx; if(hp>HP[i]){ idx.push(i); pot+=hp-HP[i]; } } }
  const f=Math.min(1,pts/Math.max(1,pot*PT)); for(const i of idx){ const o=HP[i]; if(o<=0) CELLS++; HP[i]=o+(hp-o)*f; } SUM+=pot*f; S.lowT=0; return pot*f*PT; }
/* ---- トマト（1コイン）：手前から飛んできて、壁でベチャッとつぶれる ---- */
function splat(r,name,rn){ sg.clearRect(0,0,SCW,SCH); sg.save(); sg.translate(SCW/2,SCH*.42); sg.lineJoin='round';
  if(ok('splat')){ const w=r*3; sg.rotate((rn[0]-.5)*.5); sg.scale(rn[1]<.5?-1:1,1); sg.drawImage(IMG.splat,-w/2,-w/2,w,w); sg.setTransform(1,0,0,1,SCW/2,SCH*.42); }   /* 向きを少しずつ変えて、同じ絵に見えにくくする（たれは下向きのまま） */
  else { sg.fillStyle='#c41f1a'; for(let i=0;i<11;i++){ const a=rn[i]*TAU, d=r*(1.05+rn[11+i]*.55); sg.beginPath(); sg.arc(Math.cos(a)*d,Math.sin(a)*d*.9,r*(.04+rn[22+i]*.09),0,TAU); sg.fill(); }   /* とびちり */
    for(let i=0;i<3;i++){ const x=(rn[33+i]-.5)*r*1.2, l=r*(.5+rn[36+i]*.8), w=r*(.09+rn[39+i]*.06); sg.fillRect(x-w/2,r*.3,w,l); sg.beginPath(); sg.arc(x,r*.3+l,w*.75,0,TAU); sg.fill(); }   /* たれ */
    for(const [c,gw] of [['#a31612',r*.07],['#e02a22',0]]){ sg.fillStyle=c; sg.beginPath(); sg.ellipse(0,0,r*.8+gw,r*.72+gw,0,0,TAU); sg.fill(); for(let j=0;j<9;j++){ const a=(j+rn[42+j]*.7)/9*TAU, d=r*(.62+rn[51+j]*.22); sg.beginPath(); sg.arc(Math.cos(a)*d,Math.sin(a)*d*.9,r*(.2+rn[70+j]*.2)+gw,0,TAU); sg.fill(); } }   /* つぶれた実（丸をいくつも重ねて ベチャッとした形にする） */
    sg.fillStyle='#ff5b3d'; sg.beginPath(); sg.ellipse(-r*.06,-r*.08,r*.5,r*.42,.3,0,TAU); sg.fill(); sg.fillStyle='#ffe7a0'; for(let i=0;i<7;i++){ const a=rn[60+i]*TAU, d=r*(.12+rn[67+i]*.3); sg.beginPath(); sg.ellipse(-r*.06+Math.cos(a)*d,-r*.08+Math.sin(a)*d,r*.05,r*.03,a,0,TAU); sg.fill(); }   /* 中身とタネ */
    sg.fillStyle='rgba(255,255,255,.55)'; sg.beginPath(); sg.ellipse(-r*.34,-r*.36,r*.14,r*.07,-.6,0,TAU); sg.fill(); }
  const fs=clamp(r*.5,26,84), ny=r*(ok('splat')?1.72:1.42); sg.font='900 '+fs+'px '+FONT; sg.textAlign='center'; sg.textBaseline='middle'; sg.lineWidth=fs*.22; sg.strokeStyle='#111'; sg.strokeText(name,0,ny); sg.fillStyle='#fff'; sg.fillText(name,0,ny); sg.restore(); }
function launch(q){ const r=clamp(64*Math.sqrt(q.pts/1000),64,250), p=freeSpot(r*2.6,r*3.2); S.queue.shift(); S.fly.push({q,x:p[0],y:p[1],r,t:0,d:.55,sx:CAM.x+rand(-420,420),sp:rand(-9,9)}); CAM.look=p[0]; CAM.lt=.6; }
function land(f){ const q=f.q, rn=[]; for(let i=0;i<80;i++) rn.push(Math.random()); splat(f.r,q.by,rn); const got=put(f.x,f.y,rand(-.25,.25),1,q.pts), left=q.pts-got; S.back=Math.max(0,S.back-got);
  if(left>=PT) S.queue.push({by:q.by,pts:left,lv:1,kind:'t',col:q.col}); else S.back=Math.max(0,S.back-left);   /* 重なって入りきらなかった分は、もう1個投げ直す（数字は減らさない） */
  for(let i=0;i<14;i++) S.parts.push({x:f.x+rand(-f.r,f.r)*.6,y:f.y+rand(-f.r,f.r)*.6,vx:rand(-260,260),vy:rand(-320,60),t:rand(.3,.6),r:rand(4,9),col:i%3?'#e02a22':'#ff5b3d'}); se('splat',.6,.07); }
function stamp(q){ if(q.kind==='t'){ launch(q); return; }   /* 待ちの中から1つ、名前をスプレーで書く。大きさは「書きたい量」に合うように はかり直す。書けた分だけ「待ち」から「壁」へ移る */
  const hp=LV[q.lv].hp, want=Math.max(4,Math.min(q.pts,90000*hp)/(PT*hp)), name=q.by, n=Math.max(2,[...name].length), rn=[]; for(let i=0;i<90;i++) rn.push(Math.random());
  let size=clamp(Math.sqrt(want*CS*CS/(.75*n)),14,400), res=null; for(let it=0;it<3;it++){ sg.font='900 '+size+'px '+FONTG; const tw0=sg.measureText(name).width; if(tw0>SCW-140) size*=(SCW-140)/tw0; res=tag(name,size,q.col,rn,q.lv); if(it<2){ const k=Math.sqrt(want/Math.max(1,res[0])); if(Math.abs(k-1)<.04) break; size=clamp(size*k,12,400); } }
  const tw=res[1], p=freeSpot(Math.min(WW-40,tw+20),Math.min(WH-40,size*1.6)), rot=rand(-.2,.2);
  const got=put(p[0],p[1],rot,hp,q.pts), use=got>0?got:Math.min(q.pts,PT*2); q.pts-=use; S.back=Math.max(0,S.back-use);
  S.cans.push({x:p[0],y:p[1],t:.5,col:q.col,w:tw}); CAM.look=p[0]; CAM.lt=q.pts>20000||q.lv>1?1.3:.5; for(let i=0;i<16;i++) S.parts.push({x:p[0]+rand(-tw/2,tw/2),y:p[1]+rand(-size/2,size/2),vx:rand(-160,160),vy:rand(-200,80),t:rand(.3,.7),r:rand(3,8),col:q.col}); se('spray',.5,.1);
  if(q.pts<PT*2){ S.back=Math.max(0,S.back-Math.max(0,q.pts)); S.queue.shift(); } }
/* ---- 掃除道具（ふだんはスポンジ。お助けギフトで強い道具に持ちかえる。いちばん強いものを使う） ---- */
function toolLv(){ for(let i=TOOLS.length-1;i>=1;i--) if(S.tl[i]>0) return i; return 0; }
function tool(){ return TOOLS[toolLv()]; }
function roboR(){ return tool().R; }
function giveTool(lv,sec,by){ S.tl[lv]=Math.min(3600,S.tl[lv]+sec); se('change',1); S.flash=.35; S.show={lv,t:1.3}; S.log.unshift({s:(by?by+'　':'')+TOOLS[lv].name+'！ '+sec+'秒',t:6}); if(S.log.length>5) S.log.length=5; }
function target(){ const r=S.robo, gx=r.x/CS, gy=r.y/CS; let bd=1e9, bx=-1, by=-1; for(let y=1;y<GH;y+=2) for(let x=1;x<GW;x+=2){ if(!(HP[y*GW+x]>0)) continue; const d=(x-gx)*(x-gx)+(y-gy)*(y-gy); if(d<bd){ bd=d; bx=x; by=y; } }
  if(bx<0){ for(let i=0;i<HP.length;i++) if(HP[i]>0){ bx=i%GW; by=(i/GW)|0; break; } } if(bx<0) return false; r.tx=bx*CS+CS/2; r.ty=by*CS+CS/2; return true; }
function erase(x,y,R,pw,dt){   /* 道具の当たっている ます目の硬さをけずる。0になった所から絵を消す。けずっている途中は少しずつ うすくなる */
  const x0=Math.max(0,Math.floor((x-R)/CS)), x1=Math.min(GW-1,Math.floor((x+R)/CS)), y0=Math.max(0,Math.floor((y-R)/CS)), y1=Math.min(GH-1,Math.floor((y+R)/CS)); let left=0; pg.save(); pg.globalCompositeOperation='destination-out'; pg.fillStyle='#000';
  for(let cy=y0;cy<=y1;cy++) for(let cx=x0;cx<=x1;cx++){ const i=cy*GW+cx, h=HP[i]; if(!(h>0)) continue; const dx=cx*CS+CS/2-x, dy=cy*CS+CS/2-y, dd=Math.hypot(dx,dy); if(dd>R) continue; const d=Math.min(h,pw*dt*(1-.45*dd/R)); HP[i]=h-d; SUM-=d;
    if(HP[i]<=.001){ SUM-=HP[i]; HP[i]=0; CELLS--; let ax=cx, ay=cy, bx=cx, by=cy; if(cx>0 && !(HP[i-1]>0)) ax--; if(cx<GW-1 && !(HP[i+1]>0)) bx++; if(cy>0 && !(HP[i-GW]>0)) ay--; if(cy<GH-1 && !(HP[i+GW]>0)) by++; pg.clearRect(ax*CS,ay*CS,(bx-ax+1)*CS,(by-ay+1)*CS); }
    else { if(dd<R*.6) left+=HP[i]; pg.globalAlpha=Math.min(1,d/h*.75); pg.fillRect(cx*CS,cy*CS,CS,CS); } }
  pg.restore(); if(SUM<0) SUM=0; return left; }
/* ---- 音（効果音ラボ） ---- */
const SND={}, SNDK=['spray','splat','scrub','jet','win','lose','change','small','boom']; let actx=null;
function sndInit(){ if(actx) return; try{ actx=new (window.AudioContext||window.webkitAudioContext)(); for(const k of SNDK) fetch('./snd/'+k+'.mp3').then(r=>r.arrayBuffer()).then(b=>actx.decodeAudioData(b)).then(b=>{ SND[k]=b; }).catch(()=>{}); }catch(e){} }
for(const ev of ['pointerdown','pointerup','touchend','click','keydown']) addEventListener(ev,()=>{ sndInit(); if(actx && actx.state!=='running'){ try{ actx.resume(); }catch(e){} } },true); try{ sndInit(); }catch(e){}
const SEL={}; function se(k,v,gap){ if(SEL[k]!=null && T-SEL[k]<(gap||.06)) return; SEL[k]=T; if(window.__slog) window.__slog.push([T,k]); if(!actx || !SND[k] || actx.state!=='running') return; try{ const sc=actx.createBufferSource(), gn=actx.createGain(); sc.buffer=SND[k]; gn.gain.value=v||1; sc.connect(gn); gn.connect(actx.destination); sc.start(); }catch(e){} }
function strobe(){ S.flash=.4; }
/* ---- カメラ（引きの画角。壁の前に立って、少し首をふりながら横へ動く） ---- */
const CAM={x:WW/2,yaw:0,D:1670,h:700,f:1050,HZ:985,man:0,look:WW/2,lt:0};
function P(x,yUp,z){ const dx=x-CAM.x, dz=(z||0)+CAM.D, c=Math.cos(CAM.yaw), sn=Math.sin(CAM.yaw), xr=dx*c-dz*sn, zr=Math.max(60,dx*sn+dz*c), k=CAM.f/zr; return [540+xr*k, CAM.HZ-(yUp-CAM.h)*k, k]; }
function camUpd(dt){ CAM.lt=Math.max(0,CAM.lt-dt); CAM.man=Math.max(0,CAM.man-dt); if(CAM.man>0){ CAM.yaw+=(0-CAM.yaw)*dt*3; return; }
  const tx=CAM.lt>0?CAM.look*.65+S.robo.x*.35:S.robo.x, gx=clamp(tx,800,WW-800); CAM.x+=(gx-CAM.x)*Math.min(1,dt*1.1); const ty=clamp((tx-CAM.x)/1300,-.34,.34)+Math.sin(T*.3)*.06; CAM.yaw+=(ty-CAM.yaw)*Math.min(1,dt*2.2); }
{ let px=null; cv.addEventListener('pointerdown',e=>{ px=e.clientX; }); addEventListener('pointerup',()=>{ px=null; }); addEventListener('pointermove',e=>{ if(px==null) return; const k=W/cv.getBoundingClientRect().width; CAM.x=clamp(CAM.x-(e.clientX-px)*k*2.2,800,WW-800); px=e.clientX; CAM.man=4; }); }   /* 指で横になぞると、自分で壁を見て回れる（4秒たつとロボを追う動きに戻る） */
/* ---- 進行 ---- */
function reset(){ pg.clearRect(0,0,WW,WH); HP.fill(0); measure(); S.left=CFG.min*60; S.queue=[]; S.fly=[]; S.show=null; S.back=0; S.over=null; S.pops=[]; S.cans=[]; S.best={}; S.total=0; S.started=false; S.robo.weak=S.robo.stun=0; S.tl=[0,0,0]; S.lastN=0; }
function update(dt){ T+=dt; S.t+=dt; const r=S.robo;
  if(S.show){ S.show.t-=dt; if(S.show.t<=0) S.show=null; }
  camUpd(dt); for(const p of S.pops) p.t-=dt; S.pops=S.pops.filter(p=>p.t>0); for(const c of S.cans) c.t-=dt; S.cans=S.cans.filter(c=>c.t>0); for(const l of S.log) l.t-=dt; S.log=S.log.filter(l=>l.t>0);
  for(const p of S.parts){ p.t-=dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=500*dt; } S.parts=S.parts.filter(p=>p.t>0); S.shake=Math.max(0,S.shake-dt*1.6); S.flash=Math.max(0,S.flash-dt);
  if(!S.over){ for(const f of S.fly){ f.t+=dt; if(f.t>=f.d) land(f); } S.fly=S.fly.filter(f=>f.t<f.d); }
  if(S.over){ S.over.t+=dt; if(S.over.t>(S.over.win?12:15)) reset(); return; }
  S.tick-=dt; if(S.tick<=0 && S.queue.length && CELLS<GW*GH*CFG.full){ stamp(S.queue[0]); S.tick=S.back>300000?.05:.12; }
  r.weak=Math.max(0,r.weak-dt); r.stun=Math.max(0,r.stun-dt); r.wob+=dt; { const cur=toolLv(); if(cur>0) S.tl[cur]=Math.max(0,S.tl[cur]-dt); }   /* 使っている道具の時間だけ へる（強い道具から先に使う） */
  if(r.stun<=0){ const has=target(), tl=tool(), R=tl.R, wk=r.weak>0?.4:1; if(has){ const dx=r.tx-r.x, dy=r.ty-r.y, d=Math.hypot(dx,dy)||1; let left=0; if(d<R*1.6){ left=erase(r.x,r.y,R,tl.pw*wk,dt); if(Math.random()<dt*16) S.parts.push({x:r.x+rand(-R,R),y:r.y+rand(-R,R),vx:rand(-80,80),vy:rand(-160,-40),t:.5,r:rand(4,9),col:'#ffffff'}); se(tl.k==='jet' && SND.jet?'jet':'scrub',.35,.5); }
      r.scr=left>0?Math.min(1,r.scr+dt*6):Math.max(0,r.scr-dt*4); const sp=tl.spd*(left>0?.16:1), st=Math.min(d,sp*dt); r.x+=dx/d*st; r.y+=dy/d*st; r.a=Math.atan2(dy,dx); }   /* 硬い落書きの上では足を止めて ゴシゴシこする */
    else { r.scr=0; r.x+=(WW/2-r.x)*dt*1.2; r.y+=(WH/2-r.y)*dt*1.2; } }
  r.x=clamp(r.x,20,WW-20); r.y=clamp(r.y,20,WH-20);
  S.mt=(S.mt||0)-dt; if(S.mt<=0){ S.mt=.1; S.lowT=(S.lowT||0)-1; if(S.lowT<=0){ S.lowT=3; measure(); } const n=total(); S.rate=S.rate*.8+(S.lastN-n)*10*.2; S.lastN=n; }
  if(S.started){ S.left-=dt; const n=total();
    if(S.back<=0 && CELLS<=0 && !S.queue.length && !S.fly.length){ pg.clearRect(0,0,WW,WH); HP.fill(0); measure(); S.over={win:true,t:0}; S.done++; se('win',1); S.flash=1; for(let i=0;i<160;i++) S.parts.push({x:CAM.x+rand(-800,800),y:rand(100,1300),vx:rand(-300,300),vy:rand(-700,-200),t:rand(1,2.4),r:rand(5,12),col:COLS[i%COLS.length]}); }
    else if(S.left<=0){ S.left=0; S.over={win:false,t:0,n}; se('lose',1); S.shake=1; } } }
/* ---- 描く ---- */
function txt(s,x,y,size,col,al,st,f,lw){ g.font='900 '+size+'px '+(f||FONT); g.textAlign=al||'center'; g.textBaseline='middle'; g.lineJoin='round'; if(st){ g.lineWidth=lw||Math.max(4,size*.16); g.strokeStyle=st; g.strokeText(s,x,y); } g.fillStyle=col; g.fillText(s,x,y); }
function rr(x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
const IMG={}; for(const k of ['bg','sponge','brush','jet','can','tomato','splat']){ const i=new Image(); i.src='./img/'+k+'.webp'; IMG[k]=i; } const ok=k=>IMG[k] && IMG[k].complete && IMG[k].naturalWidth>0;
let WALL=null; function wall(){ if(WALL) return WALL; const c=document.createElement('canvas'); c.width=WW/2; c.height=WH/2; const q=c.getContext('2d'); q.fillStyle='#3a3f4c'; q.fillRect(0,0,c.width,c.height);   /* レンガの壁（半分の大きさで作って のばして使う） */
  const bw=60, bh=28; for(let y=0;y<c.height/bh+1;y++) for(let x=-1;x<c.width/bw+1;x++){ const ox=(y%2)*bw/2, v=((x*37+y*91)%23)/23; q.fillStyle='hsl('+(18+v*10)+','+(26+v*14)+'%,'+(44+v*12)+'%)'; q.fillRect(x*bw+ox+2,y*bh+2,bw-4,bh-4); q.fillStyle='rgba(255,255,255,.07)'; q.fillRect(x*bw+ox+2,y*bh+2,bw-4,3); }
  const gr=q.createLinearGradient(0,0,0,c.height); gr.addColorStop(0,'rgba(0,0,0,.28)'); gr.addColorStop(.18,'rgba(0,0,0,0)'); gr.addColorStop(.8,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,.4)'); q.fillStyle=gr; q.fillRect(0,0,c.width,c.height);
  for(let i=0;i<5;i++){ const lx=(i+.5)*c.width/5, lg2=q.createRadialGradient(lx,40,10,lx,260,520); lg2.addColorStop(0,'rgba(255,240,200,.28)'); lg2.addColorStop(1,'rgba(255,240,200,0)'); q.fillStyle=lg2; q.fillRect(lx-520,0,1040,c.height); }   /* 街灯の明かり */
  WALL=c; return c; }
function strips(src,sw,sh){ const ST=30; let x0=Math.max(0,Math.floor((CAM.x-2600)/ST)*ST), x1=Math.min(WW,CAM.x+2600); for(let x=x0;x<x1;x+=ST){ const a=P(x,WH,0), b=P(Math.min(WW,x+ST),0,0); if(b[0]<-40 || a[0]>W+40) continue; g.drawImage(src,x*sw/WW,0,Math.min(ST,WW-x)*sw/WW,sh,a[0],a[1],b[0]-a[0]+.8,b[1]-a[1]); } }   /* 壁を細いたんざくに分けて、奥行きをつけて描く */
function scene(){ const sky=g.createLinearGradient(0,0,0,CAM.HZ); sky.addColorStop(0,'#0a0d24'); sky.addColorStop(1,'#3a2a5a'); g.fillStyle=sky; g.fillRect(0,0,W,H);
  g.fillStyle='#fff6c8'; g.beginPath(); g.arc(860-CAM.yaw*300,380,46,0,TAU); g.fill();
  for(let i=-2;i<30;i++){ const bx=i*150-((CAM.x*.18+CAM.yaw*900)%150)-150, hh=120+((i*i*53+i*17)%9)*26, by=P(0,WH,0)[1]+40; g.fillStyle='#141830'; g.fillRect(bx,by-hh,128,hh+200); g.fillStyle='rgba(255,220,120,.5)'; for(let wy=0;wy<3;wy++) for(let wx=0;wx<3;wx++) if(((i*7+wy*3+wx*5)%4)===0) g.fillRect(bx+18+wx*36,by-hh+18+wy*34,16,18); }   /* 遠くのビル */
  /* 地面：壁のすぐ前が歩道、その手前が道路 */
  const L=P(CAM.x-2600,0,0), R=P(CAM.x+2600,0,0); g.fillStyle='#23252e'; g.beginPath(); g.moveTo(L[0],L[1]); g.lineTo(R[0],R[1]); g.lineTo(W+400,H); g.lineTo(-400,H); g.closePath(); g.fill();
  { const a=P(CAM.x-2600,0,0), b=P(CAM.x+2600,0,0), c=P(CAM.x+2600,0,-300), d=P(CAM.x-2600,0,-300); g.fillStyle='#4a4d5a'; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.lineTo(c[0],c[1]); g.lineTo(d[0],d[1]); g.closePath(); g.fill(); g.strokeStyle='#8a8d9a'; g.lineWidth=5; g.beginPath(); g.moveTo(d[0],d[1]); g.lineTo(c[0],c[1]); g.stroke(); }
  g.strokeStyle='rgba(255,255,255,.12)'; g.lineWidth=2; for(let x=Math.floor((CAM.x-2400)/200)*200;x<CAM.x+2400;x+=200){ const a=P(x,0,0), b=P(x,0,-300); g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke(); }
  g.strokeStyle='rgba(255,220,90,.55)'; g.lineWidth=7; for(let x=Math.floor((CAM.x-2400)/400)*400;x<CAM.x+2400;x+=400){ const a=P(x,0,-820), b=P(x+200,0,-820); g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke(); }   /* 道路の点線 */
  /* 壁の左右の外は となりの建物 */
  for(const [xa,xb] of [[-2600,0],[WW,WW+2600]]){ const a=P(xa,WH+260,0), b=P(xb,WH+260,0), c=P(xb,0,0), d=P(xa,0,0); g.fillStyle='#1c1f2c'; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.lineTo(c[0],c[1]); g.lineTo(d[0],d[1]); g.closePath(); g.fill(); }
  strips(ok('bg')?IMG.bg:wall(),ok('bg')?IMG.bg.naturalWidth:WW/2,ok('bg')?IMG.bg.naturalHeight:WH/2); strips(paint,WW,WH);
  { const a=P(0,WH,0), b=P(WW,WH,0), c=P(WW,WH+36,0), d=P(0,WH+36,0); g.fillStyle='#6a6f80'; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.lineTo(c[0],c[1]); g.lineTo(d[0],d[1]); g.closePath(); g.fill(); }   /* 壁の上のふち */ }
function drawRobo(){ const r=S.robo, lv=toolLv(), tl=TOOLS[lv], R=tl.R, sc0=r.scr, jx=Math.sin(T*38)*14*sc0, jy=Math.cos(T*31)*8*sc0, bob=Math.sin(r.wob*9)*6, w0=P(r.x,WH-r.y,0), p=P(r.x+jx,WH-r.y-bob-jy,-80), k=p[2];
  g.save(); g.globalAlpha=.22; g.fillStyle='#bff'; g.beginPath(); g.arc(w0[0],w0[1],R*w0[2],0,TAU); g.fill(); g.globalAlpha=1; g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=3; g.setLineDash([12,9]); g.lineDashOffset=-T*120; g.beginPath(); g.arc(w0[0],w0[1],R*w0[2],0,TAU); g.stroke(); g.setLineDash([]);
  const sh=P(r.x+40,WH-r.y-50,0); g.fillStyle='rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(sh[0],sh[1],R*.7*sh[2],R*.55*sh[2],0,0,TAU); g.fill();
  g.translate(p[0],p[1]); if(r.stun>0) g.rotate(Math.sin(T*40)*.15);
  if(ok(tl.k)){ const im=IMG[tl.k], V=tl.vis*k, ox=tl.off[0]*k, oy=tl.off[1]*k;
    if(tl.k==='jet'){ g.globalCompositeOperation='lighter'; g.lineCap='round'; for(let i=0;i<18;i++){ const a=rand(0,TAU), d=rand(0,1)*R*k*.85; g.strokeStyle='rgba(170,225,255,'+rand(.25,.6)+')'; g.lineWidth=rand(3,9)*k; g.beginPath(); g.moveTo(ox,oy); g.lineTo(Math.cos(a)*d,Math.sin(a)*d); g.stroke(); } const mg2=g.createRadialGradient(0,0,0,0,0,R*k); mg2.addColorStop(0,'rgba(220,245,255,.55)'); mg2.addColorStop(1,'rgba(220,245,255,0)'); g.fillStyle=mg2; g.beginPath(); g.arc(0,0,R*k,0,TAU); g.fill(); g.globalCompositeOperation='source-over'; }   /* 水しぶき */
    g.translate(ox,oy); g.rotate(Math.sin(T*(tl.k==='jet'?17:28))*(tl.k==='jet'?.03:.1)*(tl.k==='jet'?1:sc0)); g.drawImage(im,-tl.ax*V,-tl.ay*V,V,V*im.naturalHeight/im.naturalWidth); }
  else if(lv===0){ const w=R*2.1*k, h=R*1.4*k; g.rotate(Math.sin(T*30)*.12*sc0); g.fillStyle='#ffd84a'; rr(-w/2,-h/2,w,h,14*k); g.fill(); g.lineWidth=5*k; g.strokeStyle='#7a5a00'; g.stroke(); g.fillStyle='#3ddc7a'; rr(-w/2,-h/2,w,h*.28,10*k); g.fill(); g.stroke(); g.fillStyle='rgba(122,90,0,.45)'; for(let i=0;i<7;i++){ g.beginPath(); g.arc((-.38+((i*37)%9)/11)*w,(-.05+((i*53)%7)/14)*h,(3+(i%3)*2)*k,0,TAU); g.fill(); } }   /* スポンジ */
  else if(lv===1){ const w=R*2.2*k, h=R*.7*k; g.rotate(-.5+Math.sin(T*26)*.1*sc0); g.strokeStyle='#8a5a2a'; g.lineWidth=14*k; g.lineCap='round'; g.beginPath(); g.moveTo(0,0); g.lineTo(R*2.6*k,-R*2.2*k); g.stroke(); g.fillStyle='#2a8ad8'; rr(-w/2,-h/2,w,h,10*k); g.fill(); g.lineWidth=5*k; g.strokeStyle='#123a66'; g.stroke(); g.strokeStyle='#eaf6ff'; g.lineWidth=4*k; for(let i=0;i<12;i++){ const x=-w/2+w*(i+.5)/12; g.beginPath(); g.moveTo(x,h/2); g.lineTo(x+rand(-2,2)*k,h/2+R*.55*k); g.stroke(); } }   /* デッキブラシ */
  else if(lv===2){ g.rotate(-.6); g.fillStyle='#ff8a1e'; rr(R*.5*k,-R*.35*k,R*1.5*k,R*.7*k,12*k); g.fill(); g.lineWidth=5*k; g.strokeStyle='#5a2a00'; g.stroke(); g.fillStyle='#444'; rr(-R*.2*k,-R*.14*k,R*.8*k,R*.28*k,6*k); g.fill(); g.rotate(.6); g.globalCompositeOperation='lighter'; for(let i=0;i<14;i++){ const a=Math.PI+rand(-.5,.5), l=rand(.3,1)*R*k; g.strokeStyle='rgba(150,220,255,.6)'; g.lineWidth=rand(2,6)*k; g.beginPath(); g.moveTo(0,0); g.lineTo(Math.cos(a)*l,Math.sin(a)*l*.6+l*.3); g.stroke(); } g.globalCompositeOperation='source-over'; }   /* 高圧洗浄機 */
  else { const big=lv===4, w=(big?1.15:1.3)*R*k, h=w*.84, kk=w/130; g.fillStyle=big?'#ffe27a':'#f4f7fb'; rr(-w/2,-h/2,w,h,26*kk); g.fill(); g.lineWidth=6*kk; g.strokeStyle='#22324a'; g.stroke(); g.fillStyle='#22324a'; rr(-w*.36,-h*.3,w*.72,h*.44,14*kk); g.fill(); g.fillStyle=r.weak>0?'#ff5a5a':'#5af0ff'; const ey=-h*.08; g.beginPath(); g.arc(-w*.17,ey,9*kk,0,TAU); g.arc(w*.17,ey,9*kk,0,TAU); g.fill(); g.fillStyle='#ffb040'; rr(-w*.5,h*.34,w,h*.22,8*kk); g.fill(); g.strokeStyle='#22324a'; g.lineWidth=5*kk; g.beginPath(); g.moveTo(0,-h/2); g.lineTo(0,-h/2-22*kk); g.stroke(); g.fillStyle='#ff3b6b'; g.beginPath(); g.arc(0,-h/2-26*kk,8*kk,0,TAU); g.fill();
    g.fillStyle='rgba(120,220,255,.5)'; for(const sx of [-1,1]){ g.beginPath(); g.ellipse(sx*w*.62,-h*.62,w*.3,6*kk*(1+.5*Math.sin(T*60)),0,0,TAU); g.fill(); } }   /* おそうじロボ／巨大ロボ */
  g.restore(); }
function draw(){ g.save(); if(S.shake>0) g.translate(rand(-1,1)*14*S.shake,rand(-1,1)*14*S.shake);
  scene();
  for(const c of S.cans){ const a=clamp(c.t/.15,0,1), q=P(c.x,WH-c.y,0); g.globalAlpha=a*.3; g.fillStyle=c.col; g.beginPath(); g.arc(q[0],q[1],Math.min(260,c.w*.5)*(1.2-c.t)*q[2],0,TAU); g.fill(); g.globalAlpha=1; }
  drawRobo();
  for(const f of S.fly){ const u=f.t/f.d, q=P(f.sx+(f.x-f.sx)*u,(WH-f.y)*u+120*(1-u)+Math.sin(u*Math.PI)*420,-1500*(1-u)), R=Math.max(46,f.r*.5)*q[2]; g.save(); g.translate(q[0],q[1]); g.rotate(f.t*f.sp);
    if(ok('tomato')) g.drawImage(IMG.tomato,-R*1.2,-R*1.2,R*2.4,R*2.4); else { const gr=g.createRadialGradient(-R*.3,-R*.35,R*.1,0,0,R); gr.addColorStop(0,'#ff7a5a'); gr.addColorStop(.6,'#e02a22'); gr.addColorStop(1,'#9c1410'); g.fillStyle=gr; g.beginPath(); g.ellipse(0,0,R,R*.9,0,0,TAU); g.fill(); g.lineWidth=Math.max(2,R*.08); g.strokeStyle='#5a0c0a'; g.stroke();
      g.fillStyle='#2f9e44'; g.beginPath(); for(let j=0;j<10;j++){ const a=j/10*TAU, d=R*(j%2?.16:.5); g.lineTo(Math.cos(a)*d,-R*.62+Math.sin(a)*d*.5); } g.closePath(); g.fill(); g.fillStyle='rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(-R*.38,-R*.3,R*.16,R*.09,-.7,0,TAU); g.fill(); }
    g.restore(); }   /* 飛んでいるトマト */
  for(const p of S.parts){ const q=P(p.x,WH-p.y,-30); g.globalAlpha=clamp(p.t*2,0,1); g.fillStyle=p.col; g.beginPath(); g.arc(q[0],q[1],p.r*q[2],0,TAU); g.fill(); } g.globalAlpha=1;
  for(const p of S.pops){ const k=clamp((2.2-p.t)/.15,0,1), a=clamp(p.t/.4,0,1), sz=p.big?110:64; g.globalAlpha=a; txt(p.s,p.x,p.y-(2.2-p.t)*60,sz*(1+.5*(1-k)),'#ffe14a','center','#111',FONTG); txt(p.by,p.x,p.y-(2.2-p.t)*60+sz*.75,sz*.42,'#fff','center','#111'); g.globalAlpha=1; }
  /* 上の表示 */
  const n=Math.max(0,Math.round(total())), m=Math.floor(S.left/60), s=Math.floor(S.left%60);
  g.fillStyle='rgba(8,10,18,.82)'; rr(40,60,1000,240,34); g.fill(); g.lineWidth=6; g.strokeStyle=S.rate>0?'#3ddcff':'#ff3b6b'; g.stroke();
  txt('残りの落書き',300,108,40,'#fff','center','#000'); txt(n.toLocaleString(),300,196,n>=10000000?88:n>=1000000?100:118,'#ffe14a','center','#111',FONTG,14);
  txt('のこり時間',800,108,40,'#fff','center','#000'); txt(m+':'+('0'+s).slice(-2),800,196,112,S.left<60?'#ff5a5a':'#fff','center','#111',FONTG,14);
  if(S.back>0) txt('（まだ書かれていない分 '+Math.round(S.back).toLocaleString()+'）',300,272,26,'#ffb0c8','center','#000');
  if(Math.abs(S.rate)>200){ const up=S.rate<0; txt((up?'+':'−')+Math.abs(Math.round(S.rate)).toLocaleString()+' /秒',800,272,30,up?'#ff8aa8':'#8af0ff','center','#000'); }
  /* 壁ぜんたいの小さな地図（どこに落書きがあるか・いま見ている所・ロボの場所） */
  { const mx=90, my=318, mw=900, mh=mw*WH/WW*.6; g.fillStyle='rgba(8,10,18,.8)'; g.fillRect(mx-6,my-6,mw+12,mh+12); g.fillStyle='#5a4a44'; g.fillRect(mx,my,mw,mh); g.imageSmoothingEnabled=false; g.drawImage(low,mx,my,mw,mh); g.imageSmoothingEnabled=true; const vw=1080*CAM.D/CAM.f/WW*mw, vx=clamp(mx+CAM.x/WW*mw-vw/2,mx,mx+mw-vw); g.strokeStyle='#fff'; g.lineWidth=3; g.strokeRect(vx,my-2,vw,mh+4); g.fillStyle='#5af0ff'; g.beginPath(); g.arc(mx+S.robo.x/WW*mw,my+S.robo.y/WH*mh,7,0,TAU); g.fill(); g.strokeStyle='#000'; g.lineWidth=2; g.stroke(); }
  { const lv=toolLv(), tl=TOOLS[lv], bx=40, by=1430; g.fillStyle='rgba(8,10,18,.8)'; rr(bx,by,520,150,24); g.fill(); g.lineWidth=4; g.strokeStyle=lv>0?'#8af0ff':'#666'; g.stroke(); txt('いまの道具',bx+24,by+34,26,'#aab','left','#000'); txt(tl.name,bx+24,by+92,lv>0?58:50,lv>0?'#8af0ff':'#fff','left','#000',FONTG); if(lv>0) txt('あと'+Math.ceil(S.tl[lv])+'秒',bx+500,by+40,34,'#ffe14a','right','#000');
    let wx=bx+500; for(let i=1;i<TOOLS.length;i++){ if(i!==lv && S.tl[i]>0){ txt(TOOLS[i].name+' '+Math.ceil(S.tl[i])+'秒',wx,by+124,22,'#ccd','right','#000'); wx-=190; } }
    if(S.robo.weak>0) txt('じゃま！ 力がよわい　あと'+Math.ceil(S.robo.weak)+'秒',600,by+50,36,'#ff8aa8','left','#000'); if(S.robo.scr>.5) txt('ゴシゴシ…',600,by+110,40,'#fff','left','#000',FONTG); }
  for(let i=0;i<S.log.length;i++){ g.globalAlpha=clamp(S.log[i].t,0,1); txt(S.log[i].s,60,1870-i*40,30,'#fff','left','#000'); } g.globalAlpha=1;
  if(S.show && ok(TOOLS[S.show.lv].k)){ const o=S.show, u=clamp((1.3-o.t)/.18,0,1), al=clamp(o.t/.25,0,1), V=620*(1.35-.35*u), im=IMG[TOOLS[o.lv].k]; g.save(); g.globalAlpha=al; const gl=g.createRadialGradient(540,860,40,540,860,520); gl.addColorStop(0,'rgba(140,240,255,.55)'); gl.addColorStop(1,'rgba(140,240,255,0)'); g.fillStyle=gl; g.fillRect(0,340,1080,1040); g.drawImage(im,540-V/2,860-V/2,V,V); txt(TOOLS[o.lv].name+'！',540,1230,96,'#8af0ff','center','#111',FONTG,16); g.restore(); }   /* 道具を持ちかえた時、まん中に大きく見せる */
  if(!S.started && !S.over){ txt('ギフトで落書きスタート！',540,900,64,'#fff','center','#111',FONTG); txt('時間内に ぜんぶ消せたら 配信者の勝ち',540,990,38,'#ffe14a','center','#000'); }
  if(S.over){ const o=S.over, k=clamp(o.t/.3,0,1); g.fillStyle='rgba(0,0,0,'+(.6*k)+')'; g.fillRect(0,0,W,H); const sc=1+.6*Math.max(0,1-o.t/.3);
    g.save(); g.translate(540,820); g.scale(sc,sc); if(o.win){ txt('ピカピカ！',0,-90,170,'#8af0ff','center','#111',FONTG,22); txt('配信者の勝ち',0,90,110,'#fff','center','#111',FONTG,16); } else { txt('時間切れ！',0,-90,170,'#ff5a8a','center','#111',FONTG,22); txt('落書きの勝ち',0,90,110,'#ffe14a','center','#111',FONTG,16); } g.restore();
    if(!o.win) txt('残り '+Math.round(o.n).toLocaleString()+'　→　罰ゲーム',540,1090,54,'#fff','center','#000');
    const top=Object.entries(S.best).sort((a,b)=>b[1]-a[1]).slice(0,3); txt('落書きした人',540,1230,40,'#ffd23c','center','#000'); top.forEach((e,i)=>txt((i+1)+'位　'+e[0]+'　'+e[1].toLocaleString(),540,1300+i*64,44,'#fff','center','#000')); }
  if(S.flash>0){ g.fillStyle='rgba(255,255,255,'+(S.flash*.5)+')'; g.fillRect(0,0,W,H); }
  g.restore(); }
let last=0; function loop(ts){ const dt=Math.min(.05,(ts-last)/1000||0); last=ts; if(!window.__manual){ update(dt); draw(); } requestAnimationFrame(loop); }
measure(); requestAnimationFrame(loop);
window.__slog=null; window.__p={CAM,HP,TOOLS,toolLv,tool:(lv,s)=>giveTool(lv,s||TOOLS[lv].sec,''),weak:(s)=>{ S.robo.weak+=s||CFG.weak; se('small',1); },sum:()=>SUM,add:addPaint,S:()=>S,CFG,step:(s)=>{ let t=0; while(t<s){ update(1/60); t+=1/60; } },draw,reset,measure,total,cells:()=>CELLS,time:(s)=>{ S.left=s; },PT};
