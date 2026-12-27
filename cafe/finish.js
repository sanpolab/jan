const names=['ココア','シナモン','チョコソース','キャラメル','ホイップ','マシュマロ','いちご','名前チョコ','金箔','花びら','泡の猫']
// 追加素材（1枚絵）。トッピング24種はふちに1個ずつ、立体ラテアート18種は泡の猫と同じ場所に1つだけ置く
const extraTop=(window.ChamAssets||[]).filter(a=>a.type==='toppings'),extraFoam=(window.ChamAssets||[]).filter(a=>a.type==='foam')
const baseCount=names.length
names.push(...extraTop.map(a=>a.name),...extraFoam.map(a=>'泡の'+a.name))
const extraOf=new Map([...extraTop.map(a=>[a.name,a]),...extraFoam.map(a=>['泡の'+a.name,a])])
function ensureTop(name){const a=extraOf.get(name);if(!a||assets[a.id+0])return;const image=new Image();image.onload=()=>signature='';image.src=a.src;assets[a.id+0]=assets[a.id+1]=assets[a.id+2]=image}
let active=new Set(names),assets={},signature='',extraTime=0
const surfaceFx=document.querySelector('#treats'),g=surfaceFx.getContext('2d')
for(let name of ['whip','berry','rose','mallow','flower','cat','plaque'])for(let j=0;j<3;j++){
let image=new Image();image.onload=()=>signature='';image.src='food/'+name+j+'.png';assets[name+j]=image}
function badges(){
document.querySelectorAll('#list button').forEach((btn,i)=>btn.setAttribute('aria-pressed',active.has(names[i])))
gold.textContent='仕上げ '+active.size;signature=''
}
names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>{if(active.has(name))active.delete(name);else active.add(name);badges()};list.append(b)})
gold.onclick=()=>{pick.showModal();badges()}
allOn.onclick=()=>{active=new Set(names.slice(0,baseCount));badges()}
allOff.onclick=()=>{active.clear();badges()}
done.onclick=()=>{pick.close();if(hold>0)hold=.001;last=performance.now()}
pick.onclose=()=>last=performance.now()
badges()
function toppings(tilt,clock){
let p=clip(clock/.95)
surfaceFx.hidden=p<=0||!active.size
if(surfaceFx.hidden)return
let id=[tilt,p,n,Array.from(active)].join(':');if(id===signature)return;signature=id
g.setTransform(2,0,0,2,400,420);g.clearRect(-200,-210,400,420)
let seed=937*n+7,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let has=i=>active.has(names[i]),C=Math.cos,S=Math.sin,pi=Math.PI
g.save();g.scale(1,tilt)
for(let i=0;i<2;i++)if(has(i)){
for(let k=0;k<880;k++){
let a=rand()*pi*2,r=85+48*Math.sqrt(rand()),size=.23+rand()**2*1.26,life=clip(p*4-k/430)
g.fillStyle=i?'#bc5c18ae':'#431905c9'
g.beginPath();g.arc(C(a)*r,S(a)*r-(1-life)*39,size*life,0,7);g.fill()}}
for(let i=2;i<=3;i++)if(has(i)){
let path=new Path2D()
for(let k=0;k<=280*clip((p-.08)*2.2);k++){
let u=k/280,a=(i===2?1:-1)*u*2.98+.04,r=114+10*S(u*45)+3*S(u*87)
path.lineTo(C(a)*r,S(a)*r)}
g.lineCap='round';g.lineJoin='round'
for(let [dy,w,col] of [[2,5,'#4a180450'],[0,4.6,i===2?'#421909':'#aa4909'],[-.6,2.5,i===2?'#692e12':'#e58b28'],[-1.2,.87,'#fff0b8ad']]){
g.save();g.translate(0,dy);g.lineWidth=w;g.strokeStyle=col;g.stroke(path);g.restore()}
}
g.restore()
function item(key,x,y,w,rot,start,pipe=false){
let life=ease((p-start)/.27)
if(life<=0)return
let j=tilt<.71?0:tilt<.82?1:2,img=assets[key+j]
if(!img.naturalWidth)return
let ground=y*tilt,height=(1-life)*(pipe?0:48)
g.save();g.translate(x,ground);g.scale(1,tilt)
let shade=g.createRadialGradient(2,2,0,2,2,w*.41)
shade.addColorStop(0,'#431600bd');shade.addColorStop(1,'#42140000');g.globalAlpha=life;g.fillStyle=shade;g.fillRect(-w,-w,w*2,w*2);g.restore()
g.save();g.translate(x,ground-height-w*.12*Math.sqrt(1-tilt*tilt));g.rotate(rot+(1-life)*.18)
g.globalAlpha=life;let scale=pipe?life:1+.09*S(life*pi);g.scale(scale,scale)
g.shadowColor='#35150166';g.shadowOffsetY=4;g.shadowBlur=5
let tall=w*img.naturalHeight/img.naturalWidth;g.drawImage(img,-w/2,-tall/2,w,tall);g.shadowColor='transparent'
if(key==='plaque'){
g.scale(1,.71+tilt*.29)
let ink=g.createLinearGradient(0,-10,0,10)
ink.addColorStop(0,'#fff4c9');ink.addColorStop(.48,'#ffe599');ink.addColorStop(1,'#c98739')
g.font='bold 16px system-ui';g.textAlign='center';g.textBaseline='middle'
g.fillStyle='#321209';g.fillText(cur.name,.6,1,w*.55)
g.fillStyle=ink;g.fillText(cur.name,0,-1,w*.55)
}
g.restore()}
if(has(4))for(let i=0;i<7;i++){let a=2.86+.15*i;item('whip',120*C(a),120*S(a),49-i%2*7,i*.4,.23+i*.037,true)}
if(has(5))for(let i=0;i<4;i++){let a=-.99+i*.238;item(i%2?'rose':'mallow',116*C(a),116*S(a),51+i%2*5,i*.7,.34+i*.062)}
if(has(6))item('berry',-102,-87,87,.73,.45)
if(has(7))item('plaque',-3,114,130,-.074,.53)
if(has(9))for(let [x,y,w,r] of [[-87,82,62,.4],[93,80,53,-.1],[118,52,34,.8]])item('flower',x,y,w,r,.55)
if(has(10))item('cat',-6,-113,153,.025,.61,true)
// 立体ラテアート（追加分）：泡の猫がなければ、えらばれた最初の1つを同じ場所に
let foamOn=has(10)
if(!foamOn)for(let a of extraFoam)if(active.has('泡の'+a.name)){ensureTop('泡の'+a.name);item(a.id,-4,-108,150,.02,.61,true);foamOn=true;break}
// 追加トッピング：ふちの空いている場所に、えらばれた順に1個ずつ（もとの素材がある場所はよける）
let spots=[[-140,!has(6)],[-52,!has(5)],[-24,!has(5)],[2,1],[24,!has(9)],[46,!has(9)],[66,!has(7)],[114,!has(7)],[137,!has(9)],[160,!has(4)],[184,!has(4)],[208,!has(4)],[-116,!has(6)&&!foamOn],[-64,!has(5)&&!foamOn]].filter(x=>x[1]).map(x=>x[0]*pi/180),k=0
for(let a of extraTop)if(active.has(a.name)&&k<spots.length){ensureTop(a.name);let ang=spots[k],r=113;item(a.id,r*C(ang),r*S(ang),50,(k%3-1)*.22,.36+k*.03);k++}
if(has(8)){
for(let i=0;i<49;i++){
let a=rand()*6.28,r=80+rand()*53,w=1+rand()*4,l=ease((p-.4-rand()*.32)/.25)
if(!l||(foamOn&&S(a)<0&&Math.abs(C(a))<.59)||(has(7)&&S(a)>0&&Math.abs(C(a))<.63))continue
g.save();g.translate(C(a)*r,S(a)*r*tilt-60*(1-l));g.rotate(a*7+l);g.scale(w*l,w*l);g.fillStyle=['#efad15','#ffdd49','#ffef8b'][i%3]
g.beginPath();g.moveTo(-1,0);g.lineTo(.1,-.6);g.lineTo(.9,-.3);g.lineTo(.5,.7);g.lineTo(-.5,.43);g.fill();g.fillStyle='#fff7b8';g.fillRect(-.4,-.12,.8,.22);g.restore()}}
}
