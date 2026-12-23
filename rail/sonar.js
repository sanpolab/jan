// Boat-local bearings. The long-range outer band compresses distances
// beyond 12 m so submerged contacts remain readable at close range.
function riverSonar(T,cam,foes,hud){
 const screen=document.createElement('canvas'),dial=document.createElement('canvas')
 screen.id='sounder';screen.setAttribute('role','img')
 screen.setAttribute('aria-label','敵探知ソナー　上が前方、赤は攻撃直前')
 for(const c of [screen,dial])c.width=c.height=288
 hud.prepend(screen)
 const g=dial.getContext('2d'),c=screen.getContext('2d'),tau=2*Math.PI
 const circle=(ctx,x,y,r,fill,line,width=1)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,tau)
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke()}
 }
 const metal=g.createLinearGradient(0,0,170,288)
 ;['#161b19','#aaa18a','#413e32','#141816','#706551','#272622'].forEach((col,i)=>metal.addColorStop(i/5,col))
 circle(g,144,144,141,'#101310','#080c0c',4)
 circle(g,144,144,137,metal,'#726551',2)
 circle(g,144,144,121,'#030c09','#b4a986',3)
 const glass=g.createRadialGradient(125,100,5,144,144,119)
 glass.addColorStop(0,'#133e2e');glass.addColorStop(.78,'#08281e');glass.addColorStop(1,'#010f0b')
 circle(g,144,144,116,glass,'#457760',2)
 for(let i=0;i<60;i++){
  g.save();g.translate(144,144);g.rotate(i*tau/60)
  if(i%10===5){
   circle(g,0,-129,6,'#827b65','#11120f',2)
   g.fillStyle='#20211c';g.fillRect(-5,-130,10,2)
  }
  g.fillStyle=i%5?'#70b88e77':'#b2e2b3'
  g.fillRect(-1.3,-114,2.6,i%5?4:9);g.restore()
 }
 g.save();g.beginPath();g.arc(144,144,112,0,tau);g.clip()
 for(const r of [42,84,126,168])circle(g,144,211,r,null,'#6cdf9770',1.5)
 for(let j=-3;j<=3;j++){
  const a=j*Math.PI/6
  g.beginPath();g.moveTo(144,211);g.lineTo(144+220*Math.sin(a),211-220*Math.cos(a))
  g.strokeStyle='#88efaa4f';g.lineWidth=1.5;g.stroke()
 }
 g.fillStyle='#00120844';for(let y=0;y<288;y+=5)g.fillRect(0,y,288,1)
 g.restore()
 const shine=c.createLinearGradient(88,25,143,205)
 shine.addColorStop(0,'#eafff638');shine.addColorStop(.4,'#c8f6f508');shine.addColorStop(1,'#00000000')
 const point=new T.Vector3()
 let last=-1
 function echo(f,obj,t){
  obj.getWorldPosition(point)
  const x=point.x-cam.position.x,z=cam.position.z-point.z
  const d=Math.hypot(x,z),az=Math.atan2(x,z)
  if(d>65)return
  const dx=Math.sin(az),dy=-Math.cos(az)
  const rim=Math.sqrt(102*102-67*67*dx*dx)-67*dy
  const range=Math.min(rim,19+150*d/(d+9))
  const X=144+range*dx,Y=211+range*dy
  const urgent=!!(f.warning||f.open||f.charging||f.attack>=0&&f.attack<.68)
  const submerged=point.y< -1.52
  const col=urgent?'#ff5037':f.elite||f.boss?'#ffbf56':'#78ff9b'
  const r=f.fish?3.5:f.elite||f.boss?9:6.4
  c.globalAlpha=urgent?.73+.27*Math.cos(t*21):1
  c.shadowColor=col;c.shadowBlur=10
  circle(c,X,Y,r,submerged?null:col,col,2.8)
  c.shadowBlur=0
  if(urgent||f.elite||f.boss)circle(c,X,Y,r+5+2*Math.sin(9*t),null,col,2)
  c.globalAlpha=1
 }
 let px,py,lastPose=-1
 return (t,anchor)=>{
  if(anchor){
   const w=innerWidth,h=innerHeight
   const size=Math.min(w*.197,h*.135,122)
   const x=Math.max(.04*w,Math.min(w*.49-size,(anchor.x+1)*w*.5-size-4))
   const y=Math.max(.43*h,Math.min(.838*h-58-size,(1-anchor.y)*h*.5-size*.62))
   const ease=lastPose<0||t<lastPose?1:1-Math.exp(-Math.max(0,t-lastPose)*14)
   lastPose=t
   px=px===undefined?x:px+(x-px)*ease
   py=py===undefined?y:py+(y-py)*ease
   screen.style.width=size+'px'
   screen.style.transform='translate3d('+px+'px,'+py+'px,0) perspective(380px) rotateX(12deg) rotateZ('+(-.55*cam.rotation.z)+'rad)'
  }
  if(t>=last&&t-last<1/30)return
  last=t
  c.clearRect(0,0,288,288);c.drawImage(dial,0,0)
  c.save();c.beginPath();c.arc(144,144,114,0,tau);c.clip()
  const a=t*2.65
  for(let j=0;j<14;j++){
   c.beginPath();c.moveTo(144,211);c.arc(144,211,210,a-(j+1)*.041,a-j*.041);c.closePath()
   c.fillStyle='rgba(64,255,144,'+(.23*(1-j/14))+')';c.fill()
  }
  c.beginPath();c.moveTo(144,211);c.lineTo(144+210*Math.cos(a),211+210*Math.sin(a))
  c.strokeStyle='#8fffadbb';c.lineWidth=2;c.stroke()
  for(const f of foes){
   if(f.hp<=0)continue
   if(f.fish){for(const fish of f.fish)if(fish.visible)echo(f,fish,t)}
   else echo(f,f.a,t)
  }
  c.beginPath();c.moveTo(144,196);c.lineTo(133,221);c.lineTo(144,216);c.lineTo(155,221);c.closePath()
  c.fillStyle='#fff2b1';c.fill();c.strokeStyle='#001808';c.stroke()
  c.fillStyle=shine;c.fillRect(0,0,288,288);c.restore()
 }
}
