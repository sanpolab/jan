(()=>{
if(!document.createElement("canvas").getContext("webgl2")&&!document.createElement("canvas").getContext("webgl")){document.getElementById("go").textContent="WebGL対応ブラウザで開いてください";return}
const T=THREE,$=id=>document.getElementById(id),scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.04,105),renderer=new T.WebGLRenderer({antialias:true})
const canvas=renderer.domElement
document.body.prepend(canvas)
scene.background=new T.Color(0x164256);scene.fog=new T.FogExp2(0x174256,.044)
scene.add(cam,new T.HemisphereLight(0xc2eeff,0x48556b,1.12))
const sun=new T.DirectionalLight(0xffdfbb,1.06);sun.position.set(4,7,4);scene.add(sun)
let quality=1,frameCost=.017,pressure=0
function resize(){cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?84:66;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.08,900/Math.max(innerWidth,innerHeight))*quality);renderer.setSize(innerWidth,innerHeight)}
onresize=resize;resize()
const cube=new T.BoxGeometry(),orb=new T.IcosahedronGeometry(1,1),mats={}
function part(parent,x,y,z,w,h,d,c,geo=cube){
 const m=mats[c]??=c[0]=='!'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,metalness:.32,roughness:.55})
 const a=new T.Mesh(geo,m);a.position.set(x,y,z);a.scale.set(w,h,d);parent.add(a);return a
}
const dark='#142635',steel='#466075',cyan='!#cde3df',orange='!#b65325',white='#b5c7cf'
const tunnel=new T.Group();scene.add(tunnel)
const concrete=new T.TextureLoader().load("wall.png");concrete.colorSpace=T.SRGBColorSpace;concrete.anisotropy=4;

function surface(n,paint){
 const el=document.createElement('canvas');el.width=el.height=n;paint(el.getContext('2d'),n)
 const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;return tex
}

const halo=surface(128,g=>{
 const h=g.createRadialGradient(64,64,0,64,64,64)
 ;['#ffffffff','#ffffff55','#ffffff18','#ffffff00'].forEach((c,i)=>h.addColorStop([0,.12,.45,1][i],c))
 g.fillStyle=h;g.fillRect(0,0,128,128)
})
function glow(parent,x,y,z,color,w,h,alpha){
 const a=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity:alpha,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 a.position.set(x,y,z);a.scale.set(w,h,1);a.raycast=()=>{};parent.add(a);return a
}
const lamps=[]
const route=buildRoute(T,tunnel,concrete,surface,glow),rig=actorRig(T,surface)
let place=route(0),impact=0
for(let i=0;i<3;i++){
 const l=new T.PointLight(0x84eaff,60,13,1.7);scene.add(l);lamps.push(l)
}
const liquid=new T.WebGLRenderTarget(640,360),mirror=new T.PerspectiveCamera()
const water=new T.Mesh(new T.PlaneGeometry(86,100),new T.ShaderMaterial({
 uniforms:{reflection:{value:liquid.texture},phase:{value:0},offset:{value:0}},
 vertexShader:`varying vec4 clip;varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position=clip;}`,
 fragmentShader:`uniform sampler2D reflection;uniform float phase,offset;varying vec4 clip;varying vec3 wp;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 uv=clip.xy/clip.w*.5+.5;uv.y=1.-uv.y;
 vec2 p=(wp.xz-vec2(0.,offset))*vec2(2.,11.);
 float a=noise(p+phase*.8)-.5,b=noise(p*2.64-phase)-.5;
 float ripple=(a+b*.45)*smoothstep(0.,.22,uv.y-.5);
 vec3 refl=texture2D(reflection,clamp(uv+vec2(b*.018,ripple*.106),.002,.998)).rgb;
 vec3 col=mix(vec3(.006,.027,.038),refl,.64)+vec3(.24,.64,.76)*pow(max(0.,ripple+.41),8.)*.25;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`
}))
water.rotation.x=-Math.PI/2;water.position.set(0,-1.55,-46);scene.add(water)
const dustGeo=new T.BufferGeometry(),dust=new Float32Array(2700)
for(let i=0;i<dust.length;i+=3){dust[i]=Math.random()*10-5;dust[i+1]=Math.random()*7-1.6;dust[i+2]=-Math.random()*50}
dustGeo.setAttribute('position',new T.BufferAttribute(dust,3))
const motes=new T.Points(dustGeo,new T.PointsMaterial({map:halo,size:.115,transparent:true,opacity:.74,blending:T.AdditiveBlending,depthWrite:false}));scene.add(motes)
const river=new URLSearchParams(location.search).get('view')==='river'?riverRun(T,scene,cam,glow,sound,message):null
const marine=river?depths(T,scene,glow):null
const reaches=['','霧の支流','水没架線','夜光の瀬','白骨峡','沈船の墓場','燐光洞','水門の主','灰燼の淵']
const schools=[[],['hornet','lamprey','hornet','ray','hornet','lamprey','ray','hornet'],['crab','hornet','ray','crab','lamprey','hornet','crab','shellback'],['squid','angler','hornet','squid','ray','lamprey','hornet','angler'],['fang','ray','lamprey','fang','hornet','ray','stag'],['shellback','angler','crab','shellback','lamprey','crab','diver'],['veil','squid','hydra','veil','angler','squid','oracle'],['saw'],['dragon']]
let boat={day:0,step:0},drill=''
const training={hornet:1,lamprey:4,ray:4,fang:4,stag:4,crab:5,angler:5,shellback:5,diver:5,squid:6,hydra:6,veil:6,oracle:6,saw:7,dragon:8}
if(marine){
 const pick=document.createElement('select')
 pick.id='training';pick.setAttribute('aria-label','出撃モード')
 pick.add(new Option('本編　／　通常出撃',''))
 for(const [key,stage] of Object.entries(training)){
  const name=key==='saw'?'千面の鋸（橋から登場）':key==='hornet'?'裂空鎌蟲':marine.kinds[key][0]
  pick.add(new Option((key==='dragon'?'最終ボス　／　':stage>=4&&['stag','diver','oracle','saw'].includes(key)?'エリアボス　／　':'単体練習　／　')+name,key))
 }
 const requested=new URLSearchParams(location.search).get('practice')
 if(Object.hasOwn(training,requested))pick.value=requested
 $('go').before(pick)
}
if(river){tunnel.visible=false;water.visible=false}
function draw(){
 if(river){
  scene.background=null;scene.fog.color.setHex(0x9faeaa).lerp(new T.Color(0x182937),boat.day);scene.fog.density=.032+.13*Math.min(1,fogT)
  const heat=foes.find(f=>f.key==='dragon')?.heat||0
  sun.intensity=1.56-boat.day*.95
  sun.color.setHex(round===8?0xffb479:0xffdfbb)
  lamps.forEach((l,i)=>{l.position.set(i%2?3:-3,3,-4-i*6);l.intensity=round===8?19+heat*63:17;l.color.setHex(round===8?(i%2?0xff5623:0xffb875):boat.day>.6?0x7599cc:0xffe7be)})
  river.draw(renderer);renderer.autoClear=false;renderer.clearDepth();renderer.render(scene,cam);if(mode==="play")sonar(time,mount(renderer,cam.aspect,time,mouse,recoil,loading,cam.rotation.z,boat.day));renderer.autoClear=true;return
 }
 const zone=round||1
 scene.fog.color.lerp(new T.Color(place.fog),.054);scene.fog.density=place.zone===2?.029:.041;scene.background.copy(scene.fog.color)
 lamps.forEach((l,i)=>{
 const near=place.zone===0
 const k=Math.floor((travel-2.95)/6)+i,side=k%2===0?1:-1
 l.position.set(near?side*3.18:side*2,near?2.06:3.7,travel-k*6-3.1)
 l.color.setHex(near?0xffbc79:place.zone===2?0xc8d8e8:i===1?0xff6723:zone===1?0xafd3d4:zone===2?0xffcd91:0xff6025)
 l.intensity=(near?32:place.zone===2?19:59)+3*Math.sin(clock*8+i)
 })
 for(let i=2;i<dust.length;i+=3)if((dust[i]+=Math.min(.6,travel-(motes.userData.last||0)))>1)dust[i]-=50
 motes.userData.last=travel;dustGeo.attributes.position.needsUpdate=true
 const u=water.material.uniforms;u.phase.value=clock;u.offset.value=travel
 mirror.projectionMatrix.copy(cam.projectionMatrix);mirror.position.copy(cam.position);mirror.position.y=-3.1-cam.position.y
 water.visible=false;const show=gun.visible;gun.visible=false
 renderer.setRenderTarget(liquid);renderer.render(scene,mirror);renderer.setRenderTarget(null)
 water.visible=true;gun.visible=show;renderer.render(scene,cam)
}


const gun=new T.Group();cam.add(gun)
const muzzleLight=new T.PointLight(0xffb365,0,6);gun.add(muzzleLight);muzzleLight.position.set(.2,-.25,-1)
const rifle=$('rifle'),blast=$('blast')
$('go').disabled=true;$('go').textContent='読み込み中'
Promise.all([loaded,buildRoute.ready,Hulks.ready,marine?.ready,river?.ready]).then(()=>{$('go').disabled=false;$('go').textContent='出撃する　▶'}).catch(()=>{$('go').textContent='再読み込みしてください'})
const foes=[],bits=[],mouse=new T.Vector2(),ray=new T.Raycaster()
let mode='title',hp,score,round,time,next,remaining,bullets,loading,rapid,shield,cool,recoil,hurt,note,down=false,audio,clock=0,travel=0
const mix=soundscape(),nav=lookout(T,cam,foes,river,()=>mode==='play')
const mount=river?riverMount(T,halo):null
const sonar=river?riverSonar(T,cam,foes,$("hud")):null
function sound(freq,duration=.09,end=45){
 if(!audio||mix.cue(freq))return
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.type='triangle';o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(end,t+duration)
 g.gain.value=.14;g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g).connect(audio.destination);o.start();o.stop(t+duration)
}
const planes=new T.PlaneGeometry(1,1)
function spawn(kind='hornet'){
 const key=({normal:'hornet',enemy:'hornet',heavy:'arm',boss:'saw'})[kind]||kind
 if(marine?.kinds[key]){
  const f=marine.spawn(key,[-1,1,0][remaining%3])
  foes.push(f);if(!schools[round]?.slice(0,-remaining).includes(key))message(f.name+'　／　'+({shellback:'顔を狙え',veil:'光る傘を撃て',diver:'ランタンの火を狙え',dragon:'喉の炎を狙え',ray:'旋回中に撃て',squid:'触腕をかわせ',stag:'角を突き上げる瞬間に回避',fang:'群れを狙え',oracle:'瞳を狙え'}[key]||'目か口を狙え'))
  return
 }
 if(key==='hornet'&&marine?.models.hornet){
  const a=new T.Group(),rig=marine.models.hornet(a);a.children[0].scale.setScalar(4.1);a.children[0].position.z=-1.13
  scene.add(a);a.position.z=-28
  const f={key,a,eyes:[],hp:5,max:5,w:3.55,h:2.37,attack:5.5,seed:Math.random()*6,hit:0,free:rig.free}
  f.move=(t,l)=>rig.pose({t,l,hit:f.hit});f.move(0,0);foes.push(f);return
 }
 const [,name,max,w,h,weak]=bestiary[key],skin=skins[key]
 if(!skin.tex){
  skin.tex=new T.CanvasTexture(skin.canvas);skin.tex.colorSpace=T.SRGBColorSpace
  if(key==='root'){skin.tex.generateMipmaps=false;skin.tex.minFilter=T.LinearFilter}
 }
 const boss=key==='saw',ground=['arm','saw','root'].includes(key)
 const a=new T.Group(),body=new T.Mesh(planes,new T.MeshBasicMaterial({map:skin.tex,transparent:true,alphaTest:.22,side:T.DoubleSide,forceSinglePass:true}))
 a.add(body);body.scale.set(w,h,1);scene.add(a)
 const eyes=weak.map(([x,y,r])=>glow(a,(x-.5)*w,(.5-y)*h,.035,0xff3710,r*w*3,r*w*3,.4))
 a.position.set(0,0,-28)

 if(ground)message(name+'　／　'+bestiary[key][6]+'を狙え')
 foes.push({key,weak,skin,w,h,a,body,eyes,ground,boss,max:boss?max*5:max,hp:boss?max*5:max,seed:Math.random()*6.28,attack:boss?4:5.5,hit:0})
 const f=foes.at(-1);f.step=0;f.move=(boss||key==="arm")?Hulks.build(f):rig(f);if(boss||key==="arm")dampRig(a,f,"move",.036);f.move(0,0)
}
function disposeFoe(f){
 f.plate?.dispose();f.body?.material.dispose();for(const e of f.eyes)e.material.dispose()
 f.free?.();if(f.motor){f.motor.source.stop();f.motor.gain.disconnect()}
}
function trace(){
 for(const hit of ray.intersectObjects(foes.map(f=>f.a),true)){
  let group=hit.object
  while(group.parent&&group.parent!==scene)group=group.parent
  const f=foes.find(f=>f.a===group)
  if(!f||!f.a.visible||river&&f.boss&&f.entry===0&&f.a.position.z< -51||river&&hit.point.y< -1.52)continue
  if(f.water&&!hit.object.userData.solid)continue
  if(f.fish&&!f.fish[hit.object.userData.shoal]?.visible)continue
  if(hit.object===f.body||hit.object.userData.atlas){
   const x=hit.uv.x,y=1-hit.uv.y,{width,height}=f.skin.canvas
   if(!(f.skin.alpha[4*(Math.floor(y*height)*width+Math.floor(x*width))+3]>54))continue
   if(hit.object===f.body||f.boss||f.key==="arm")hit.object.userData.weak=f.weak.some(([u,v,r])=>Math.hypot(x-u,(y-v)*f.h/f.w)<r)
  }
  hit.foe=f;return hit
 }

}

// The planted pose is the default. A foot only lifts while its owner advances.
function ease(a,b,t){
 const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x)
}
function counter(f){
 if(!f.boss||!f.open)return false
 f.open=false;f.cancelled=true;f.interrupted=f.age
 impact=.135;sound(710,.15,105);message('攻撃阻止　／　仮面を狙え')
 return true
}
function melee(f,dt){
 const b=f.boss,cycle=b?7.8:7.2,contact=b?4.92:4.47
 const prev=f.age||0;f.age=prev+dt
 const t=f.age%cycle,u=t-contact,first=f.age<cycle
 if(b){
  if(prev%cycle>t)f.cancelled=false
  f.open=!f.cancelled&&u>=-.62&&u<0
  const elapsed=f.age-(f.interrupted??-9)
  f.stun=ease(0,.14,elapsed)*(1-ease(.48,1.44,elapsed))
  if(f.open&&!f.warned){nav.say('撃て！',3);message('横薙ぎを撃ち止めろ');f.warned=true}
  if(!f.open)f.warned=false
 }
 const far=(b?12.7:10.6)+Math.max(0,.72-cam.aspect)*3
 const close=(b?5.67:4.8)+Math.max(0,.78-cam.aspect)*3.8
 const step1=ease(-3.9,-2.93,u),step2=ease(-2.74,-1.86,u)
 const approach=(step1+step2)*.5,step=Math.sin(Math.PI*step1)-Math.sin(Math.PI*step2)
 const motion=f.cancelled?1-ease(0,.14,f.age-f.interrupted):1
 const raise=motion*ease(-1.91,-.57,u)*(1-(b?ease(-.32,-.015,u):ease(-.41,.02,u)))
 if(b){
  f.coil=motion*ease(-2.47,-.96,u)*(1-ease(-.265,-.012,u))
  f.power=motion*ease(-2.52,-.93,u)*(1-ease(.61,1.83,u))
  f.sweep=ease(-.265,.245,u)
  f.cut=motion*ease(-.31,-.01,u)*(1-ease(.04,.42,u))
  f.follow=motion*ease(.045,.42,u)*(1-ease(.52,1.62,u))
 }
 const slam=motion*ease(-.45,.02,u)**2*(1-ease(.45,1.72,u))
 const reach=ease(-.74,.01,u)*(1-ease(.73,2.38,u))
 const distance=far+(first?6*(1-ease(0,1.65,t)):0)-(far-close)*(.48*approach*(1-ease(.89,2.48,u))+.52*reach)
 const p=f.a.position
 p.set(step*.27+(b?.27:-.24)*reach,f.h*.5-1.415+.13*Math.abs(step)-.37*slam,-distance-(f.stun||0)*1.15)
 f.a.rotation.z=-step*.041+(b?-.058:.042)*slam
 if(b){
 // Each entry moves only one foot. The pelvis follows their midpoint.
 const stride=1.53,unit=1254/f.h,feet=[0,0],lift=[0,0]
 let weight=0,settle=0
 const beats=[[.26,1.20,0,1],[1.39,2.35,1,2],[2.57,3.52,0,3],[3.89,4.90,1,4],
              [5.50,6.02,1,2],[6.08,6.61,0,1],[6.67,7.18,1,0],[7.24,7.73,0,0]]
 for(const [start,end,i,target] of beats){
  const q=ease(start,end,t)
  feet[i]+=(target-feet[i])*q
  const height=Math.sin(Math.PI*q)
  lift[i]+=height*(start>5?.56:1)
  weight+=(i? -1:1)*height
  settle+=Math.exp(-(((t-end)/.108)**2))
  if(prev%cycle<end&&t>=end){
   impact=Math.max(impact,start>5?.035:.072)
   sound(start>5?54:68,.24,24)
  }
 }
 const mid=(feet[0]+feet[1])/2
 f.gait=weight
 f.load=38+18*settle-12*Math.abs(weight)+13*raise+23*f.coil+76*slam+30*f.stun
 f.plant=feet.map((z,i)=>({forward:(z-mid)*stride*unit,lift:lift[i]}))
 p.set(.225*weight,f.h*.5-1.37-f.load/unit,-close-(3.5-mid)*stride)
 f.a.rotation.z=0

 }
 if(b&&audio&&!mix.ready&&mode==='play'){
  if(!f.motor){
   const source=audio.createOscillator(),filter=audio.createBiquadFilter(),gain=audio.createGain()
   source.type='sawtooth';filter.type='lowpass';filter.frequency.value=630
   source.connect(filter).connect(gain).connect(audio.destination);gain.gain.value=0;source.start()
   f.motor={source,filter,gain}
  }
  const m=f.motor,now=audio.currentTime
  m.source.frequency.setTargetAtTime(42-23*f.stun+95*raise+135*slam+Math.sin(t*19)*2,now,.07)
  m.filter.frequency.setTargetAtTime(400+1550*raise+2600*slam,now,.09)
  m.gain.gain.setTargetAtTime(.016+.024*reach+.045*raise+.04*slam,now,.055)
 }
 f.step=b?f.gait:step
 if(river){f.strike=slam;f.raise=raise}else f.move(f.age,slam,raise)
 f.attack=(contact-t+cycle)%cycle
 f.hit=Math.max(0,f.hit-dt)
 for(const e of f.eyes)e.material.opacity=.17+.66*raise+.28*slam
 if(!f.cancelled&&(prev%cycle)<contact&&t>=contact){
  if(b){sound(1080,.13,114);sound(58,.82,19)}
  impact=b?.355:.25
  sound(b?93:71,.74,21);sound(161,.24,32)
  if(mode==='play'&&!shield){hp=Math.max(0,hp-(b?18:12));hurt=.38}
 }
 for(const cue of [-2.96,-1.9,-.55]){
  if((!b||cue> -1)&&prev%cycle<contact+cue&&u>=cue){
   if(cue< -1){impact=Math.max(impact,.058);sound(73,.28,26)}
   else sound(b?90:51,.52,b?330:96)
  }
 }
}
const spray=[]
let wetCanvas,wet,painted=false
function splatter(point,green=false,small=false){
 const q=point.clone().project(cam)
 const x=(1+q.x)*.5,y=(1-q.y)*.5,near=Math.min(1,7/Math.max(1,-point.z))
 const seed=Math.random()*6.28
 for(let i=0;i<(small?6:21);i++){
  const a=seed+i*2.4+Math.random()*.53,r=(.065+.54*Math.random())*(.44+.56*near)
  spray.push({green,t:0,x,y,a,r:r*(small?.36:1),size:(small?.39:1)*(.005+Math.random()**3*.066)*(.65+.35*near),irregular:Array.from({length:23},()=>Math.random()),length:.52+Math.random()*.48,life:.43+.49*Math.random(),bend:Math.random()-.5,stick:i%4===0&&near>.32})
 }
 if(spray.length>65)spray.splice(0,spray.length-65)
 if(small)return
 if(mix.ready)mix.play('squish',.32);else if(audio){
  for(let k=0;k<7;k++){
   const o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime+k*.018
   o.frequency.value=150+Math.random()*330;o.frequency.exponentialRampToValueAtTime(46,now+.084)
   g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.074,now+.005);g.gain.exponentialRampToValueAtTime(.001,now+.09)
   o.connect(g).connect(audio.destination);o.start(now);o.stop(now+.1)
  }
 }
}
function drawSpray(dt){
 if(!spray.length&&!painted)return
 if(!wetCanvas){
  wetCanvas=document.createElement('canvas');wetCanvas.id='wet'
  document.body.append(wetCanvas);wet=wetCanvas.getContext('2d')
 }
 const W=innerWidth,H=innerHeight,S=Math.min(W,H)
 if(wetCanvas.width!==W||wetCanvas.height!==H){wetCanvas.width=W;wetCanvas.height=H}
 wet.clearRect(0,0,W,H);painted=!!spray.length
 for(let i=spray.length-1;i>=0;i--){
  const d=spray[i];d.t+=dt
  const t=d.t/d.life,life=d.stick?2.35:1
  if(t>life){spray.splice(i,1);continue}
  const k=1-(1-Math.min(1,t*2.3))**3
  const drift=d.stick?Math.min(.23,t)**2*.65+Math.max(0,t-.35)**2*.032:t*t*.67
  const x=d.x*W,y=d.y*H+S*drift
  const radius=d.size*S*(.41+.59*k),len=d.r*S*k
  wet.save();wet.translate(x,y);wet.rotate(d.a)
  wet.globalAlpha=(1-ease(d.stick?.78:.29,life,t))*.92
  const tail=len*(1-d.length*(1-ease(.14,.58,t)))
  const b=radius*d.bend*4
  const ink=wet.createLinearGradient(0,-radius,0,radius)
  ink.addColorStop(0,(d.green?'#193507':'#420307'));ink.addColorStop(.24,(d.green?'#739b18':'#ed3d31'));ink.addColorStop(.48,(d.green?'#507a14':'#ae0d12'));ink.addColorStop(.86,(d.green?'#375806':'#850709'));ink.addColorStop(1,(d.green?'#142705':'#330203'))
  wet.fillStyle=ink;wet.beginPath();wet.moveTo(tail,0)
  wet.bezierCurveTo(tail+radius,b,len-.6*radius,-radius,len,-radius)
  wet.bezierCurveTo(len+1.6*radius,-radius,len+1.1*radius,radius,len,radius)
  wet.bezierCurveTo(len-radius,radius,(len+tail)*.5,b+.16*radius,tail,0);wet.fill()
  const noise=d.irregular
  wet.fillStyle=(d.green?'#416612eb':'#9c090dec');wet.beginPath()
  for(let n=0;n<23;n++){
   const a=n*6.283/23,r=radius*(.47+.74*noise[n])
   wet.lineTo(len+Math.cos(a)*r,Math.sin(a)*r)
  }
  wet.closePath();wet.fill()
  for(let n=0;n<10;n++){
   const size=radius*(.028+.31*noise[n]**3)
   const bx=len+(noise[n+1]-.58)*radius*6,by=(noise[n+11]-.5)*radius*5
   wet.fillStyle=n%3?(d.green?'#466414d9':'#880610de'):(d.green?'#769921cc':'#d52622dd');wet.beginPath();wet.ellipse(bx,by,size*1.7,size,.16,0,6.284);wet.fill()
  }
  wet.fillStyle=(d.green?'#dfff9f8c':'#ffb3a58c');wet.beginPath();wet.ellipse(len+.22*radius,-.55*radius,radius*.27,radius*.074,.22,0,6.284);wet.fill()
  wet.restore()
 }
}

function burst(pos,n){
 for(let i=0;i<n;i++){
 let a=part(scene,...pos.toArray(),.06,.06,.17,i%2?orange:cyan)
 bits.push({a,v:new T.Vector3(Math.random()-.5,Math.random()-.4,Math.random()-.5).multiplyScalar(10),life:.45})
 }}
function reload(){if(!loading&&bullets<32){loading=jamT>0?3.4:1.15;sound(180,.22,550)}}
function fire(){
 if(loading||cool>0)return
 cool=rapid?.045:.107;recoil=.085;sound(340)
 if(!rapid&&!--bullets)reload()
 ray.setFromCamera(mouse,cam)
 if(shootProps())return   /* 岩・火球・流木に当たったら、そこで弾は止まる */
 let hit=trace()
 const reward=river?.specialHit(ray,hit?.distance??Infinity)
 if(reward){if(reward===5){score+=800;impact=.084}else rapid=5;return}
 if(!hit&&river?.hit(ray)){hp=Math.min(HPMAX,hp+15);score+=750;return}
 if(!hit)return
 let f=hit.foe
 if(f.fish){f.fish[hit.object.userData.shoal].visible=false;splatter(hit.point)}
 if(f.guard&&!hit.object.userData.weak){mix.play('metal',.32,mouse.x,.76);burst(hit.point,3);return}
 if(f.charging&&hit.object.userData.weak){
  f.discharge=f.cancel=true;message('放電阻止');mix.play('shell',.44,0,1.31)
 }
 if(f.key==='dragon'&&f.open&&hit.object.userData.weak){
  f.hits=(f.hits||0)+1
  if(f.hits>=3){
   f.cancel=true;f.open=false;f.interrupted=-f.attack;impact=.18
   mix.play('metal',.53,0,.68);message('ブレス阻止　＋1200');score+=1200
  }
 }
 if(counter(f))nav.say('今だ、顔を撃て！',3)
 if(f.elite&&f.hp>f.max/2&&f.hp-(hit.object.userData.weak?3:1)<=f.max/2)nav.say('怒ったぞ、気をつけて！')
 if(f.water){
  if(f.elite&&f.key!=='dragon'&&f.exposed&&f.evaded&&!f.broken){
   f.balance=(f.balance||0)+(hit.object.userData.weak?2:1)
   if(f.balance>=2){
    nav.say('今だ、畳みかけろ！',3);f.broken=true;f.breakTime=.93
    mix.play('shell',.56,mouse.x,.61);mix.play('boom',.44,0,.78)
    message('体勢崩し　＋500');score+=500;impact=.09
   }
  }
  f.impactSide=Math.sign(hit.point.x-f.a.position.x)
  f.impulse=Math.min(1,(f.impulse||0)+(hit.object.userData.weak?.66:.18))
  if(!f.fish&&f.exposed&&hit.object.userData.weak)f.hp-=3
 }
 if(f.water)mix.play('squish',.19,mouse.x,1.15+Math.random()*.26)
 const armored=f.elite&&!hit.object.userData.weak&&!f.exposed&&!(f.breakTime>0)   /* 主の装甲：体に当てても通らない。弱点か、反撃のすきの間だけ通る */
 if(armored&&!f.armorTold){f.armorTold=true;message('装甲　弱点か反撃の時だけ通る')}
 f.hp-=hit.object.userData.weak?3:armored?0:1;f.hit=.075;if(!f.boss&&!f.water)f.a.position.z-=.12
 if(f.hp>0&&!f.fish)splatter(hit.point,f.key==='hornet',true);$('aim').style.borderColor='#ff652b'
 if(f.hp<=0){
 if(f.water)mix.play('splash',.36,mouse.x,1.17);splatter(hit.point,f.key==='hornet');disposeFoe(f);scene.remove(f.a);foes.splice(foes.indexOf(f),1)
 score+=(f.boss||f.elite?5000:f.max*20)*(river?.kill()||1);sound(126,.35,24)
 }
}
function message(t){$('msg').textContent=t;note=2}
function wave(){
 round++
 if(river){
  remaining=drill?1:schools[round].length;next=.6
  message('0'+round+'　'+reaches[round]);return
 }
 remaining=[0,6,9,1][round];next=.55
 message(['','01　進入区画','02　貨物区画','警告　千面の鋸 接近'][round])
}
/* ---- WIN の数（配信用）。クリアで＋1、20回やられるごとに−1。ブラウザに覚えさせておく ---- */
const DEAD_PER_WIN=20
const stats={win:0,dead:0};try{Object.assign(stats,JSON.parse(localStorage.getItem('rail_stats')||'{}'))}catch(e){}
stats.win|=0;stats.dead|=0
const winEl=document.createElement('span');winEl.id='win';$('pts').after(winEl)
function saveStats(){try{localStorage.setItem('rail_stats',JSON.stringify(stats))}catch(e){}winEl.textContent='WIN '+stats.win;winEl.style.color=stats.win<0?'#ff8a7a':'#ffd98a'}
saveStats()
let lastResult=''
function screen(state){
 if(mode==='play'&&state==='win'){stats.win++;lastResult='WIN ＋1';saveStats()}
 if(mode==='play'&&state==='lose'){stats.dead++;if(stats.dead>=DEAD_PER_WIN){stats.dead=0;stats.win--;lastResult='大破 '+DEAD_PER_WIN+'回　WIN −1'}else lastResult='大破 '+stats.dead+' / '+DEAD_PER_WIN+' 回';saveStats()}
 mode=state;down=false;nav.stop();$('panel').hidden=true
 const play=mode==='play';mix.enable(play);for(const f of foes)if(f.motor&&!play){f.motor.gain.gain.cancelScheduledValues(audio.currentTime);f.motor.gain.gain.value=0}
 $('hud').hidden=$('aim').hidden=!play;gun.visible=play;rifle.hidden=!play||!!river;$('menu').hidden=play
 canvas.style.cursor=play?'none':'auto'
 if(!play){
 if(marine)$('training').onchange=()=>{$('go').textContent=mode==='pause'&&drill===$('training').value?'再開　▶':'出撃する　▶'}
 $('heading').textContent={pause:'一時停止',win:'突破成功',lose:'機体大破'}[mode]
 $('info').textContent='SCORE　'+score+'　 /　区画 '+round+(mode==='pause'?'':'　 /　'+lastResult)+'　 /　WIN '+stats.win
 $('go').textContent=mode==='pause'?'再開　▶':'再出撃　▶'
 }
}
$('go').onclick=()=>{
 if(window.AudioContext){audio??=new AudioContext();audio.resume();mix.init(audio,river)}
 if(mode!=='pause'||(marine&&drill!==$('training').value)){
 river?.reset()
 for(let f of foes)disposeFoe(f)
 for(let {a} of [...foes,...bits])scene.remove(a)
 spray.length=0;impact=0;travel=0;motes.userData.last=0;foes.length=bits.length=0;clearShots();hp=HPMAX;bullets=32
 score=round=time=loading=shield=rapid=cool=recoil=hurt=0
 const trial=Number(new URLSearchParams(location.search).get('stage'))
 drill=marine?$('training').value:''
 if(drill)round=training[drill]-1
 else if(river&&[4,5,6,7,8].includes(trial))round=trial-1
 wave();point({clientX:innerWidth/2,clientY:innerHeight/2})
 }
 screen('play');nav.say('赤い印を狙って！')
}
$('pause').onclick=()=>screen('pause')
$('ammo').onclick=reload
$('test').onclick=()=>$('panel').hidden=!$('panel').hidden
function point(e){
 mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)
 $('aim').style.left=e.clientX+'px';$('aim').style.top=e.clientY+'px'
}
let firingPointer=null
canvas.onpointermove=e=>{if(!down||e.pointerId===firingPointer)point(e)}
canvas.onpointerdown=e=>{
 if(mode==='preview'&&view==='saw'){
  point(e);ray.setFromCamera(mouse,cam)
  const hit=trace()
  if(hit){hit.foe.hit=.075;counter(hit.foe)}
  return
 }
 if(mode==='play'&&!down&&e.button===0){firingPointer=e.pointerId;canvas.setPointerCapture(e.pointerId);point(e);down=true;fire()}}
onpointerup=onpointercancel=e=>{
 if(e.pointerId===firingPointer){down=false;firingPointer=null}
}
onblur=()=>{if(mode==='play')screen('pause')}
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='KeyP'&&mode==='pause')$('go').click()
 else if(mode==='play'){
 river?.key(e.code)
 if(e.code==='KeyR')reload()
 if(e.code==='KeyG')$('test').click()
 if(e.code==='KeyP'||e.code==='Escape')screen('pause')
 }}
const HPMAX=300   /* 船の体力の上限（元は100） */
let fogT=0,jamT=0,rageT=0,slowT=0,supT=0,supCool=0;const summonQ=[],tracers=[]   /* ギフトの効き目の残り時間・呼び出し待ちの敵・援護射撃の光の線 */
/* ---- 主（ボス）のギミック：岩・火球・仲間を呼ぶ ／ ステージの流木 ／ ロケット弾 ---- */
const texL=new T.TextureLoader(),fxTex=n=>{const t=texL.load('fx_'+n+'.webp');t.colorSpace=T.SRGBColorSpace;return t}
const FX={rock:fxTex('rock'),fire:fxTex('fire'),log:fxTex('log'),rocket:fxTex('rocket'),chips:[0,1,2,3,4,5].map(i=>fxTex('chip'+i))}
const FXFAST=new URLSearchParams(location.search).get('fxfast')==='1'   /* 確かめる時用：流木と岩をすぐ出す */
const boatTex=fxTex('boat');boatTex.repeat.set(1/6,1/4);const tracerTex=fxTex('tracer'),beamTex=fxTex('beam');beamTex.repeat.set(1/6,1/5)
let gunboat=null,beam=null,cannon=null   /* 援護の砲艇・砲撃の光・一撃必殺の大砲 */
const cannonEl=document.createElement('img');cannonEl.src='fx_cannon.webp';cannonEl.style.cssText='position:fixed;left:50%;bottom:0;width:min(86vw,150vh);transform:translate(-50%,110%);pointer-events:none;z-index:1;filter:brightness(.82)';document.body.append(cannonEl)
const boomTex=fxTex('boom');boomTex.repeat.set(1/6,1/5);let boom=null   /* 爆発の動画（30コマを1枚にならべた絵） */
/* 立体の丸太：でこぼこの円柱＋樹皮の絵＋年輪の切り口＋折れた枝。横向きで、転がりながら流れてくる */
const barkTex=fxTex('bark');barkTex.wrapS=barkTex.wrapT=T.RepeatWrapping;barkTex.repeat.set(2,1)
const logMats=[new T.MeshStandardMaterial({map:barkTex,roughness:.96,metalness:0}),new T.MeshStandardMaterial({map:fxTex('ring'),roughness:.9,metalness:0})];logMats.push(logMats[1])
function logGeometry(len){
 const g=new T.CylinderGeometry(.56,.64,len,22,10),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),k=1+.09*Math.sin(a*3+y*1.7)+.05*Math.sin(a*7-y*3.1)+.04*Math.sin(y*5.3+a)
  p.setXYZ(i,x*k,y,z*k)
 }
 g.computeVertexNormals();g.rotateZ(Math.PI/2);return g
}
const logGeo=logGeometry(5.2),halfGeo=logGeometry(2.4),stubGeo=new T.CylinderGeometry(.07,.16,.7,7)
function buildLog(geo,stubs){
 const holder=new T.Group(),body=new T.Mesh(geo,logMats);holder.add(body)
 for(let i=0;i<stubs;i++){const st=new T.Mesh(stubGeo,logMats[0]),a=i*2.3+1;st.position.set((i-(stubs-1)/2)*1.5,Math.cos(a)*.78,Math.sin(a)*.78);st.rotation.x=a+.35;body.add(st)}
 holder.userData.body=body;return holder
}
const hunks=[]   /* 割れた丸太の半分 */
function breakLog(l){
 for(const side of [-1,1]){
  const m=buildLog(halfGeo,1);m.position.copy(l.m.position);m.position.x+=side*1.75*Math.cos(l.m.rotation.y);m.rotation.y=l.m.rotation.y;m.scale.setScalar(1.4);scene.add(m)
  hunks.push({m,v:new T.Vector3(side*(2.6+Math.random()*1.5),3.4+Math.random()*1.6,2.2),spin:new T.Vector3(3+Math.random()*3,side*2.2,side*(2+Math.random()*2)),life:1.6})
 }
 burst(l.m.position,12,.9);scene.remove(l.m);logs.splice(logs.indexOf(l),1)
}
const shots=[],logs=[],chips=[];let logWait=FXFAST?1.5:9,missile=null
function sprite(map,add){return new T.Sprite(new T.SpriteMaterial({map,transparent:true,fog:false,depthTest:false,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending}))}
function drop(list,o){scene.remove(o.m);o.m.material.dispose();const i=list.indexOf(o);if(i>=0)list.splice(i,1)}
function clearShots(){for(const g of tags){scene.remove(g.m)}tags.length=0;fogT=jamT=rageT=slowT=supT=0;summonQ.length=0;for(const t of tracers)scene.remove(t.ln);tracers.length=0;if(gunboat){scene.remove(gunboat.m);gunboat=null}if(beam){scene.remove(beam.m);beam=null}cannon=null;cannonEl.style.transform='translate(-50%,110%)';for(const l of [shots,chips])while(l.length)drop(l,l[0]);for(const l of logs)scene.remove(l.m);logs.length=0;for(const h of hunks)scene.remove(h.m);hunks.length=0;if(missile){scene.remove(missile.m);missile.m.material.dispose();missile=null}if(boom){scene.remove(boom.m);boom.m.material.dispose();boom=null}logWait=FXFAST?1.5:9}
function burst(at,n,size){   /* 木片・岩のかけらが飛び散る */
 for(let i=0;i<n;i++){
  const m=sprite(FX.chips[(Math.random()*6)|0]);m.position.copy(at);m.scale.setScalar(size*(.5+Math.random()*.7));m.renderOrder=997;scene.add(m)
  chips.push({m,v:new T.Vector3((Math.random()-.5)*7,2+Math.random()*4.5,1+Math.random()*4),spin:(Math.random()-.5)*9,life:.9+Math.random()*.5})
 }
}
function popShot(s,byGun){
 if(byGun){score+=150;if(s.rock)burst(s.m.position,5,.5);else splatter(s.m.position.clone(),false,true);mix.play('shell',.3,s.m.position.x/3,s.rock?.7:1.1)}
 drop(shots,s)
}
function volley(f){   /* 主が飛ばしてくる。角骸王は岩（2発当てて割る）、ほかは火球（1発）。撃ち落とさないと船に当たる */
 const rock=f.key==='stag',n=f.hp<=f.max/2?3:2
 for(let i=0;i<n;i++){
  const m=sprite(rock?FX.rock:FX.fire,!rock);m.renderOrder=998
  const from=f.a.position.clone();from.y+=1.2;from.x+=(i-(n-1)/2)*1.6
  const to=new T.Vector3((i-(n-1)/2)*.9,cam.position.y-.3,cam.position.z-4.2)
  m.position.copy(from);m.scale.setScalar(.2);scene.add(m)
  shots.push({m,rock,hp:rock?2:1,from,to,t:-i*.45,life:rock?3.4:3.1,r:.5,arc:(rock?2.2:1.1)+Math.random()*.9,spin:(Math.random()-.5)*(rock?5:1.2)})
 }
 message(rock?'岩石　撃ち落とせ':'火球　撃ち落とせ');nav.say('撃ち落とせ！',2);mix.play(rock?'boom':'ray',.4,0,.7)
}
function shootProps(){   /* 撃った弾が、岩・火球・流木に当たったか。当たったら true */
 for(const s of shots)if(s.t>=0&&ray.ray.distanceToPoint(s.m.position)<s.r*1.8){if(--s.hp<=0)popShot(s,true);else{s.flash=.1;burst(s.m.position,2,.3);mix.play('shell',.22,0,.8)}return true}
 for(const l of logs){   /* 丸太は横に長いので、軸の上の7か所で当たりを見る */
  const c=Math.cos(l.m.rotation.y),sn=Math.sin(l.m.rotation.y),q=new T.Vector3();let near=null
  for(let i=-3;i<=3;i++){q.set(l.m.position.x+c*i*1.1,l.m.position.y+.2,l.m.position.z-sn*i*1.1);if(ray.ray.distanceToPoint(q)<1.15){near=q.clone();break}}
  if(!near)continue
  l.jolt=.12;burst(near,2,.4);mix.play('shell',.2,near.x/3,.6)
  if(--l.hp<=0){score+=400;impact=.14;mix.play('boom',.45,near.x/3,1.05);message('流木 破壊　＋400');breakLog(l)}
  return true
 }
 return false
}
function slay(f){splatter(f.a.position.clone(),f.key==='hornet');disposeFoe(f);scene.remove(f.a);foes.splice(foes.indexOf(f),1);score+=(f.boss||f.elite?5000:f.max*20)}
function rocketBlast(all){   /* ロケット弾が着いた時：ザコを全部たおす。主は体力の1割だけけずる。飛んでいる岩・火球・流木も消す */
 for(const f of [...foes]){
  if((f.boss||f.elite)&&!all){f.hp=Math.max(1,f.hp-Math.ceil(f.max*.1));f.hit=.075;continue}
  slay(f)
 }
 while(shots.length)popShot(shots[0],false)
 for(const l of [...logs])breakLog(l)
 impact=.3;mix.play('boom',.7,0,.7);$('fx').animate([{background:'#fff3d0',opacity:1},{background:'#ff7a2a',opacity:.6,offset:.3},{opacity:1}],{duration:380})
 if(boom){scene.remove(boom.m);boom.m.material.dispose()}
 const m=sprite(boomTex,true);m.renderOrder=1000;m.position.set(0,.6,-13);m.scale.setScalar(22);scene.add(m);boom={m,t:0}
}
function launchRocket(){
 if(missile){rocketBlast();scene.remove(missile.m);missile.m.material.dispose()}
 const m=sprite(FX.rocket);m.renderOrder=999;scene.add(m)
 missile={m,t:0,from:new T.Vector3(1.5,cam.position.y-.9,cam.position.z-1.6),to:new T.Vector3(0,.5,-15)}
 mix.play('slash',.5,.3,.8)
}
/* 敵の頭の上に、呼んだ人の名前を出す */
const tags=[]
function nameTag(f,name){
 const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d')
 x.font='900 54px "Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round'
 x.lineWidth=16;x.strokeStyle='#000';x.strokeText(name,256,50,490);x.fillStyle='#fff';x.fillText(name,256,50,490)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 const m=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,fog:false,depthTest:false,depthWrite:false}));m.renderOrder=995;m.raycast=()=>{};scene.add(m);tags.push({m,f,t})
}
/* 強敵化の間、敵の弱点（目や口）を赤く光らせる */
function rageEyes(){
 const on=rageT>0,k=on?.55+.2*Math.sin(time*14):0
 for(const f of foes){
  if(on&&!f.rageGlow){
   f.rageGlow=[]
   f.a.traverse(o=>{if(o.isMesh&&o.userData.weak===true&&o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const r=(o.geometry.boundingSphere?.radius||1)*1.5;f.rageGlow.push(glow(o,0,0,0,0xff1a08,r,r,0))}})
  }
  if(f.rageGlow)for(const g of f.rageGlow)g.material.opacity=k
 }
}
function bossGimmicks(dt){
 rageEyes()
 for(let i=tags.length-1;i>=0;i--){
  const g=tags[i]
  if(!foes.includes(g.f)){scene.remove(g.m);g.t.dispose();g.m.material.dispose();tags.splice(i,1);continue}
  const p=g.f.a.position,d=Math.max(3,cam.position.distanceTo(p)),w=Math.min(5,.52*d)   /* 遠くても読めるよう、離れるほど大きく描く */
  g.m.position.set(p.x,p.y+(g.f.elite?3.3:1.25)+.03*d,p.z);g.m.scale.set(w,w*96/512,1);g.m.visible=g.f.a.visible
 }
 /* ギフトで呼ばれた敵：場所が空いたら1体ずつ出す。主は、ほかの主がいなくなるまで待たせる */
 if(summonQ.length&&foes.length<7){
  const lord=k=>['stag','diver','oracle','dragon'].includes(k),busy=foes.some(f=>f.elite||f.boss)
  const i=summonQ.findIndex(q=>!(lord(q.k)&&busy))
  if(i>=0&&(summonQ.wait=(summonQ.wait||0)-dt)<=0){const q=summonQ.splice(i,1)[0];spawn(q.k);if(q.name)nameTag(foes.at(-1),q.name);summonQ.wait=.5}
 }
 /* 援護射撃：味方の砲艇が左から並んできて、0.2秒ごとに敵のどれかを撃つ */
 if(supT>0&&!gunboat){const m=sprite(boatTex);m.material.depthTest=true;m.renderOrder=0;scene.add(m);gunboat={m,x:-11,f:0}}
 if(gunboat){
  const want=supT>0?-3.7:-12;gunboat.x+=(want-gunboat.x)*Math.min(1,dt*2.2);gunboat.f+=dt*12
  const i=(gunboat.f|0)%24;gunboat.m.material.map.offset.set((i%6)/6,1-(1+((i/6)|0))/4)
  gunboat.m.position.set(gunboat.x,-.62+Math.sin(time*2.6)*.07,-7.4);gunboat.m.scale.set(4.6,4.6*216/384,1);gunboat.m.material.rotation=Math.sin(time*1.9)*.025
  if(supT<=0&&gunboat.x<-10.5){scene.remove(gunboat.m);gunboat.m.material.dispose();gunboat=null}
 }
 if(supT>0&&gunboat&&gunboat.x>-5&&(supCool-=dt)<=0&&foes.length){
  supCool=.2
  const f=foes[(Math.random()*foes.length)|0],to=f.a.position.clone();to.y+=.3
  const from=gunboat.m.position.clone();from.x+=1.75;from.y+=.95
  const a2=from.clone().project(cam),b2=to.clone().project(cam),mid=from.clone().lerp(to,.5)
  const len=Math.hypot((b2.x-a2.x)*cam.aspect,b2.y-a2.y)*cam.position.distanceTo(mid)*Math.tan(cam.fov*Math.PI/360)
  const ln=sprite(tracerTex,true);ln.renderOrder=996;ln.position.copy(mid);ln.scale.set(Math.max(.6,len),.22,1);ln.material.rotation=Math.atan2(b2.y-a2.y,(b2.x-a2.x)*cam.aspect);scene.add(ln);tracers.push({ln,life:.1})
  f.hp-=f.elite||f.boss?1:2;f.hit=.075;splatter(to,f.key==='hornet',true);sound(300,.05)
  if(f.hp<=0)slay(f)
 }
 for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];if((t.life-=dt)<=0){scene.remove(t.ln);t.ln.material.dispose();tracers.splice(i,1)}}
 /* 一撃必殺：大砲がせり上がる→撃つ（主もふくめて全滅）→下がる */
 if(cannon){
  cannon.t+=dt;const t=cannon.t,up=Math.min(1,t/.35),kick=t>.5?Math.max(0,1-(t-.5)/.25):0,down=t>1.9?Math.min(1,(t-1.9)/.4):0
  cannonEl.style.transform=`translate(-50%,${(1-up)*110+kick*14+down*110}%)`
  if(t>=.5&&!cannon.fired){
   cannon.fired=true;rocketBlast(true);impact=.42;mix.play('boom',.9,0,.5)
   if(beam){scene.remove(beam.m);beam.m.material.dispose()}
   const m=sprite(beamTex,true);m.renderOrder=1001;m.position.set(0,cam.position.y+.25,cam.position.z-5);const h=2*5*Math.tan(cam.fov*Math.PI/360)*1.12;m.scale.set(h*4/3*Math.max(1,cam.aspect/1.333),h,1);scene.add(m);beam={m,t:0}
  }
  if(t>=2.3){cannonEl.style.transform='translate(-50%,110%)';cannon=null}
 }
 if(beam){
  beam.t+=dt*13;const i=Math.min(29,beam.t|0);beamTex.offset.set((i%6)/6,1-(1+((i/6)|0))/5)
  if(beam.t>=30){scene.remove(beam.m);beam.m.material.dispose();beam=null}
 }
 for(const f of foes){
  if(!f.elite||!f.water)continue
  /* 体力が半分・4分の1になったら、ザコを呼ぶ */
  for(const [k,line] of [['called2',.5],['called4',.25]]){
   if(!f[k]&&f.hp<=f.max*line){
    f[k]=true
    const pool=['lamprey','ray','crab','squid'];let c=0
    for(let i=0;i<2&&foes.length<7;i++){spawn(pool[(round+i+(k==='called4'?2:0))%pool.length]);c++}
    if(c){message(f.name+'　が 仲間を呼んだ');impact=.14;mix.play('boom',.4,0,.8)}
   }
  }
  /* 岩・火球：ふだん9秒ごと、体力半分から6.5秒ごと */
  f.volley=(f.volley??(FXFAST?2:5))-dt
  if(f.volley<=0&&f.a.visible&&!(f.breakTime>0)&&shots.length<6){volley(f);f.volley=f.hp<=f.max/2?6.5:9}
 }
 for(let i=shots.length-1;i>=0;i--){
  const s=shots[i];s.t+=dt
  if(s.t<0)continue
  const k=Math.min(1,s.t/s.life)
  s.m.position.lerpVectors(s.from,s.to,k);s.m.position.y+=Math.sin(k*Math.PI)*s.arc
  s.r=.2+.3*k;s.m.scale.setScalar(s.r*(s.rock?2.5:3.1)*(1+(s.rock?0:.1*Math.sin(time*26+i))))
  s.m.material.rotation+=s.spin*dt;s.flash=Math.max(0,(s.flash||0)-dt);s.m.material.color.setHex(s.flash?0xffb08a:0xffffff)
  if(k>=1){
   if(!shield){hp=Math.max(0,hp-(s.rock?22:18));hurt=.34;impact=s.rock?.22:.16;mix.play('boom',.5,0,s.rock?.7:.9)}
   if(s.rock)burst(s.m.position,6,.5)
   popShot(s,false)
  }
 }
 if(!foes.some(f=>f.elite)&&shots.length)while(shots.length)popShot(shots[0],false)
 /* 流木：主がいない間、ときどき正面から流れてくる。8発で壊れる。壊せずにぶつかると20ダメージ（左右によければ当たらない） */
 if(!foes.some(f=>f.elite||f.boss)&&mode==='play'&&(logWait-=dt)<=0&&logs.length<2){
  logWait=13+Math.random()*9
  const m=buildLog(logGeo,3),x=FXFAST?.4:(Math.random()-.5)*2.4;m.position.set(x,-1.12,-48);m.rotation.y=(Math.random()-.5)*.5;m.scale.setScalar(1.4);scene.add(m)
  logs.push({m,hp:8,x,roll:1.1+Math.random()*.8,yaw:(Math.random()-.5)*.25});message('流木　撃って壊せ');nav.say('流木だ、撃て！',2)
 }
 for(let i=logs.length-1;i>=0;i--){
  const l=logs[i],p=l.m.position
  l.jolt=Math.max(0,(l.jolt||0)-dt)
  p.z+=dt*8.2;p.y=-1.12+Math.sin(time*2.2+i)*.1+l.jolt*.9;l.m.rotation.y+=l.yaw*dt;l.m.rotation.z=Math.sin(time*1.4+i)*.05
  l.m.userData.body.rotation.x+=l.roll*dt   /* 転がる */
  if(p.z>cam.position.z-2.9){
   if(boat.evade){message('流木 回避');scene.remove(l.m);logs.splice(i,1)}
   else{if(!shield){hp=Math.max(0,hp-20);hurt=.4;impact=.26;message('流木に衝突')}mix.play('boom',.55,l.x/3,.75);river.spray?.(.8);breakLog(l)}
  }
 }
 for(let i=hunks.length-1;i>=0;i--){
  const h=hunks[i];h.m.position.addScaledVector(h.v,dt);h.v.y-=dt*9.5;h.m.rotation.x+=h.spin.x*dt;h.m.rotation.y+=h.spin.y*dt;h.m.rotation.z+=h.spin.z*dt
  if((h.life-=dt)<=0||h.m.position.y<-3){scene.remove(h.m);hunks.splice(i,1)}
 }
 for(let i=chips.length-1;i>=0;i--){
  const c=chips[i];c.m.position.addScaledVector(c.v,dt);c.v.y-=dt*9;c.m.material.rotation+=c.spin*dt;c.m.material.opacity=Math.min(1,c.life*3)
  if((c.life-=dt)<=0)drop(chips,c)
 }
 if(boom){   /* 爆発の動画を1コマずつ進める（1秒に13コマ） */
  boom.t+=dt*13;const i=Math.min(29,boom.t|0);boomTex.offset.set((i%6)/6,1-(1+((i/6)|0))/5)
  if(boom.t>=30){scene.remove(boom.m);boom.m.material.dispose();boom=null}
 }
 /* ロケット弾：手前から奥へ飛んで、着いたら爆発 */
 if(missile){
  missile.t+=dt/.42;const k=Math.min(1,missile.t)
  missile.m.position.lerpVectors(missile.from,missile.to,k*k);const w=2.4*(1-.82*k);missile.m.scale.set(w,w/3,1);missile.m.material.rotation=2.35
  if(k>=1){scene.remove(missile.m);missile.m.material.dispose();missile=null;rocketBlast()}
 }
}
const effects={heal:'回復 +15',shield:'バリア 8秒',rapid:'無限連射 8秒',enemy:'敵追加',heavy:'長腕の巨人',eye:'五面の眼',rocket:'ロケットランチャー　雑魚一掃',zako:'ザコ出現',fog:'霧 5秒',mob5:'敵5体 出現',strong:'強敵 出現',jam:'弾づまり 10秒',lastboss:'灰燼竜 出現',rage:'強敵化 30秒',ammo:'弾 補充',slow:'スロー 15秒',support:'援護射撃 20秒',onepunch:'一撃必殺　全滅'}
let seen=new Set()
function apply({type,id,name}={}){
 if(mode!=='play'||!Object.hasOwn(effects,type)||!id||typeof id!=='string'||seen.has(id))return false
 if(type==='enemy'||type==='heavy'||type==='eye'){
 if(foes.length>=8)return false
 spawn(type)
 }
 if(type==='rocket'){if(river)launchRocket();else rocketBlast()}   /* ロケットランチャー */
 const call=k=>{if(summonQ.length<24)summonQ.push({k,name:typeof name==='string'?name.slice(0,14):''})},pick=a=>a[(Math.random()*a.length)|0]
 if(type==='zako')call(pick(['lamprey','ray','veil','squid']))
 if(type==='mob5')for(let i=0;i<5;i++)call(pick(['crab','shellback','angler','fang','squid']))
 if(type==='strong')call(pick(['hydra','hydra','hydra','stag','diver','oracle']))   /* 強い敵〜主からランダム（半分は三首沼竜） */
 if(type==='lastboss')call('dragon')
 if(type==='fog')fogT+=5
 if(type==='jam'){jamT+=10;bullets=0;loading=3.4}
 if(type==='rage')rageT+=30
 if(type==='ammo'){bullets=32;loading=0}
 if(type==='slow')slowT+=15
 if(type==='support')supT+=20
 if(type==='onepunch'){summonQ.length=0;if(river){if(!cannon)cannon={t:0,fired:false}}else rocketBlast(true)}
 if(type==='heal')hp=Math.min(HPMAX,hp+15)
 if(type==='shield')shield=Math.min(30,shield+8)
 if(type==='rapid'){rapid=Math.min(30,rapid+8);loading=0;bullets=32}
 seen.add(id);if(seen.size>2000)seen.delete(seen.values().next().value)
 message(effects[type]);sound(400,.2,900);return true
}
window.DeepRail=Object.freeze({apply,state:()=>({mode,hp,score,round,bullets,shield,rapid,enemies:foes.length})})
for(const [label,d] of [['WIN ＋1',1],['WIN −1',-1]]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{stats.win+=d;saveStats();message(label)};$('panel').append(b)}
{const b=document.createElement('button');b.textContent='大破の数を0に';b.onclick=()=>{stats.dead=0;saveStats();message('大破の数を 0 に もどした')};$('panel').append(b)}
for(let [type,label] of Object.entries(effects)){
 let b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(!apply({type,id:'test-'+performance.now()}))message('出現上限')};$('panel').append(b)
}
function tick(dt){
 const real=dt
 mix.tick(boat,foes.find(f=>f.boss),round)
 if(river){
  boat=river.tick(dt,round,foes.some(f=>f.boss||f.key==='arm'),foes.some(f=>f.boss),!!drill);dt=boat.step
  if(boat.damage&&!shield){hp=Math.max(0,hp-boat.damage);hurt=.43;impact=.23}
  score+=boat.bonus
 }
 time+=dt;cool=Math.max(0,cool-real);rapid=Math.max(0,rapid-dt);shield=Math.max(0,shield-dt)
 hurt=Math.max(0,hurt-dt);recoil=Math.max(0,recoil-dt)
 fogT=Math.max(0,fogT-dt);jamT=Math.max(0,jamT-dt);rageT=Math.max(0,rageT-dt);supT=Math.max(0,supT-dt)
 if(slowT>0){slowT=Math.max(0,slowT-dt);dt*=.45}   /* スロー中は、ここから下（敵・火球・流木）の時間がゆっくり進む */
 if((note-=dt)<=0)$('msg').textContent=''
 if(loading&&(loading=Math.max(0,loading-real))===0)bullets=32
 if(river&&remaining&&(next-=dt)<=0&&foes.length<4&&!(remaining===1&&round>=4&&foes.length)){
  spawn(drill||schools[round].at(-remaining))
  remaining--;next=round===1?2.65:2.35
 }
 if(!river&&remaining&&(next-=dt)<=0&&!foes.some(f=>f.key==='arm')&&(round!==3||travel>301)&&foes.length<4&&!(round===2&&remaining===1&&foes.length)){
 spawn(round===3?'saw':'hornet');remaining--;next=round===1?2.65:2.05
 }
 let danger=null
 for(let f of foes){
 if(f.water){
  const opened=f.open
  if(f.breakTime>0)f.breakTime=Math.max(0,f.breakTime-dt)
  else f.attack-=dt
  f.swim(dt,time)
  if(f.fish&&f.attack<.48&&f.attack+dt>=.48)mix.play('fang',.36,0,1.42)
  if(f.stepBack)mix.play('wake',.32,f.a.position.x/3,1.23)
  if(f.key==='stag'&&f.attack<1.89&&f.attack+dt>=1.89)mix.play('stag',.53,0,.71)
  if(f.key==='diver'&&[2.8,1.09].some(a=>f.attack<a&&f.attack+dt>=a))mix.play('chain',.55,f.wind,.72)
  if(f.key==='oracle'&&[2.59,1.7,.51].some(a=>f.attack<a&&f.attack+dt>=a))mix.play('ray',.44,Math.sin(f.attack*5),.64+f.attack*.29)
  if(f.elite&&f.key!=='dragon'&&f.attack<.29&&f.attack+dt>=.29)mix.play('slash',.53,0,.53)
  if(f.key==='veil'&&f.attack<.94&&f.attack+dt>=.94)mix.play('ray',.39,f.a.position.x/3,1.31)
  if(f.key==='dragon'){
   if(f.diving&&f.attack<6.08&&f.attack+dt>=6.08)mix.play('slash',.76,f.a.position.x/6,.48)
   if(f.breach){impact=.32;mix.play('splash',.75,0,.64);message('灰燼竜　水面に注意')}
   if(!f.biting&&!f.flame&&f.attack<1.39&&f.attack+dt>=1.39)message('翼の薙ぎ払い　左右に回避')
   if(f.biting&&f.attack<1.57&&f.attack+dt>=1.57){nav.say('噛みつくぞ！',2);message('噛みつき　首を伸ばしたら回避');mix.play('dragon',.57,0,.68)}
   if(f.open&&!opened){nav.say('ブレスだ、喉を撃て！',3);message('ブレス溜め　喉か目を3発撃って阻止');mix.play('dragon',.54,0,.48)}
   if(f.attack<.54&&f.attack+dt>=.54&&!f.cancel){
    if(f.flame)message('ブレス　左右に回避')
    mix.play(f.flame?'inferno':'slash',.77,f.a.position.x/3,f.flame?1:.62)
   }
  }
  const side=f.a.position.x/2.6
  if(f.breach||f.land){
   mix.play('splash',f.land?.32:.62,side,f.land?1.3:.94)
   if(f.elite&&f.breach){river.spray(.84);mix.play('boom',.48,side,.74)}
   if(f.land)river.spray(.78)
   else {impact=Math.max(.064,impact);mix.play('boom',.22,side,.98)}
  }
  if(!f.sounded||f.breach){
   mix.play(f.key,f.sounded?.42:.28,side,f.sounded?1.09:.83)
   if(f.sounded)mix.play('wake',.26,side)
   f.sounded=true
  }
  if(f.warning&&!f.radioWarned){
    f.radioWarned=true
    nav.say(f.warning.safe===-1?'左へ！':f.warning.safe===1?'右へ！':'危ない！',2)
   }
   if(!f.warning)f.radioWarned=false
   if(f.warning&&(!danger||f.warning.left<danger.left))danger=f.warning
  if(f.contact&&f.a.visible){
   const {damage,safe}=f.contact
   if(f.biting){mix.play("bite",.82,side,.67);mix.play("boom",.42,side,.83);river.spray(.62);impact=.12}
   const dodged=boat.evade&&(!safe||boat.bank===safe)
   f.strikeFX?.(-safe,!dodged&&!shield)
   const perfect=dodged&&boat.dodgeAge<=.2
   if(f.elite&&f.attack<=0){f.evaded=dodged;f.broken=false;f.balance=0}
   if(dodged){
    if(perfect){
     score+=250;river.rewardDodge();mix.play('shell',.29,side,.82)
     message('見切り　＋250')
    }
    mix.play('wake',.36,-side,1.12)
   }else if(!shield){
    if(f.elite&&f.key!=='dragon'){
     const final=f.attack<=0,pan=safe?-safe:Math.sign(side)||1
     mix.play('hull-'+f.key,final?.84:.52,pan*.25,final?.88:1.14)
     river.slam(final?1:.61,pan)
    }
    hp=Math.max(0,hp-damage)
    hurt=f.elite?.36:.22;impact=f.elite?.2:.095
    mix.play(f.key==='diver'||f.key==='crab'?'metal':'bite',.46,side,.81)
    if(f.elite){mix.play('boom',.5,side,.73);river.spray(.87)}
   }
  }
  f.hit=Math.max(0,f.hit-dt)
  if(f.attack<=0){
   f.period=marine.kinds[f.key][5]-(f.elite&&f.hp<=f.max/2?.79:0)-(f.elite&&f.hp<=f.max/4?.5:0)
   f.attack=f.period*(rageT>0?(f.key==='dragon'?.8:.55):1)
  }
  continue
 }
 if(f.boss||f.key==='arm'){
  melee(f,river&&f.boss&&!f.landed?0:dt)
  if(river){
   const landed=f.splashed
   river.immerse(f,dt)
   if(f.splashed&&!landed)impact=.29
   f.anim=(f.anim||0)+dt
   f.move(f.anim,f.strike,f.raise)
  }
  continue
 }
 let p=f.a.position,b=f.boss,t=time+f.seed
 const bee=f.key==='hornet',tree=f.key==='root'
 const strike=Math.pow(Math.max(0,1-Math.abs(f.attack-.07)/.76),2);const lunge=f.recoilPhase=Math.max(strike,(f.recoilPhase||0)-dt*2.95);f.move(t,lunge,Math.min(1,Math.max(0,(1.19-f.attack)/.97)))
 if(river&&bee)f.a.scale.setScalar(.52+.33*lunge)
 const stop=b?-10:tree?-8.5:f.ground?-8.5:bee?-5.5:-7
 const z=stop-Math.max(0,.68-cam.aspect)*5+lunge*(bee?1.86:b?1.1:1.52)
 p.z+=Math.max(-dt*9,Math.min(z-p.z,dt*(bee?13:9)))
 p.x=f.ground?Math.sin(t*.85)*.44:Math.sin(t*(bee?1.7:.88))*Math.min(2.55,cam.aspect*2.55)*(1-lunge)
 p.y=f.ground?f.h*.5-1.62-(tree?1:0)+Math.sin(t*5)*.04:.54+Math.sin(t*(bee?2.5:1.1))*(bee?.91:.58)

 if(bee){
  const bank=Math.sin(t*3.4+f.seed)
  p.x+=.54*bank*(1-lunge);p.y+=.22*Math.cos(5.6*t)*(1-lunge)
  f.a.rotation.z=-.24*bank*(1-lunge);f.a.rotation.y=.21*Math.cos(3.4*t)*(1-lunge)
  if(f.attack<.7&&f.attack+dt>=.7)nav.say('危ない！')
 }
 if(river&&f.ground)river.immerse(f,dt)
 f.a.rotation.z=f.ground?(tree?0:Math.sin(t*5)*.037):Math.cos(t*(bee?1.7:1))*(bee?.18:.07)
 f.hit=Math.max(0,f.hit-dt);f.attack-=dt
 if(f.body)f.body.material.color.setHex(f.hit>0?0xff8a62:0xd5dedf)
 for(const eye of f.eyes)eye.material.opacity=f.attack<1?.95+.27*Math.sin(time*22):.3

 if(f.attack<=0){
 f.attack=(b?2.65:3.65)*(rageT>0?.55:1);impact=f.ground?.175:.074;if(f.ground)sound(82,.5,25)
 if(!shield&&!boat.evade){hp=Math.max(0,hp-(b?14:8));hurt=.32;sound(95,.3,25)}
 }
 }
 if(river)bossGimmicks(dt)
 if(river){
  const cue=$('threat')
  const exposed=foes.some(f=>f.exposed&&f.a.visible)
  cue.hidden=!danger&&!exposed
  if(!danger&&exposed){
   cue.firstChild.textContent=foes.some(f=>f.breakTime>0)?'体勢崩し！':foes.some(f=>f.exposed&&f.evaded&&!f.broken)?'反撃　弱点1発 / 通常2発':'反撃　弱点ダメージ ×2'
   cue.lastChild.style.transform='scaleX(0)'
   cue.classList.remove('now')
  }
  $('port').classList.toggle('safe',danger?.safe===-1)
  $('star').classList.toggle('safe',danger?.safe===1)
  if(danger){
   const dir=danger.safe
   cue.firstChild.textContent=dir<0?'◀ 左へ':dir>0?'右へ ▶':'◀ 回避 ▶'
   cue.lastChild.style.transform='scaleX('+Math.min(1,danger.left/danger.windup)+')'
   cue.classList.toggle('now',danger.left<=.42)
  }
  const vulnerable=foes.some(f=>f.exposed)
  $('aim').classList.toggle('counter',vulnerable)
 }
 nav.update()

 if(!hp)return screen('lose')
 if(!cool)$('aim').style.borderColor='white'
 if(down)fire()
 if(!remaining&&!foes.length){if(drill||round===(river?8:3))return screen('win');wave()}
 for(let i=bits.length-1;i>=0;i--){
 let k=bits[i];k.a.position.addScaledVector(k.v,dt);k.v.y-=dt*7
 if((k.life-=dt)<0){scene.remove(k.a);bits.splice(i,1)}
 }
 rifle.style.transform='translate('+mouse.x*4+'%, '+((loading?55:0)+recoil*38-mouse.y*5+Math.sin(time*4))+ '%) rotate('+(-recoil*28)+'deg)'
 blast.style.opacity=recoil>.052?1:0;muzzleLight.intensity=recoil*78
 $('fx').style.boxShadow=hurt?'inset 0 0 100px #ff351ad9':shield?'inset 0 0 65px #00ecff88':'none'
 const boss=foes.find(f=>f.boss||f.elite)
 $('track').style.width=(boss?boss.hp/boss.max:hp/HPMAX)*100+'%'
 $('track').style.background=boss?'#ff5828':'#69ffff'
 $('stage').textContent=boss?(boss.elite?(boss.hp<=boss.max/2?'激昂 ':'')+boss.name+' ':'BOSS ')+Math.ceil(boss.hp/boss.max*100)+'%':river?reaches[round]:place.name
 $('pts').textContent=String(score).padStart(7,'0')
 $('life').textContent=(river?'艇体 ':'HP ')+hp+(shield?' ◇'+Math.ceil(shield):'')
 $('ammo').textContent=rapid?'∞ '+Math.ceil(rapid):loading?'装填中':'▰ '+bullets+' / 32'
}
gun.visible=false
let last=performance.now()
let practice
const view=new URLSearchParams(globalThis.location?.search||'').get('view')
if(view==='splash'||view==='bridge'||Object.hasOwn(bestiary,view)){
 const back=document.createElement('a')
 back.href='./';back.textContent='‹　ゲームに戻る'
 back.style.cssText='position:fixed;bottom:4%;left:4%;background:#081218b0;color:#ffe1b4;padding:12px 16px;border:1px solid #f4e0b655;text-decoration:none;border-radius:3px'
 Promise.all([loaded,buildRoute.ready,Hulks.ready,marine?.ready,river?.ready]).then(()=>{
  mode='preview';$('menu').hidden=true;document.body.append(back)
  if(view==='saw'){
   window.addEventListener('pointerdown',e=>{if(e.target!==canvas&&e.target!==back)canvas.onpointerdown(e)})
   practice=document.createElement('div')
   practice.style.cssText='position:fixed;top:6%;left:50%;transform:translateX(-50%);white-space:nowrap;font:bold 14px sans-serif;letter-spacing:.08em;background:#090c10bd;padding:9px 15px;pointer-events:none'
   document.body.append(practice)
  }
  if(view!=='bridge')spawn(view==='splash'?'hornet':view)
  clock=0
 })
}
function frame(now){
 let dt=Math.min(.08,(now-last)/1000);last=now
 // Ignore isolated stalls. Leave the DOM sight and HUD at native resolution.
 if(river&&mode==='play'&&dt>0&&dt<.08){
  frameCost+=(dt-frameCost)*(1-Math.exp(-dt*2))
  const slow=frameCost>.034,fast=frameCost<.019
  pressure=slow?Math.max(0,pressure)+dt:fast?Math.min(0,pressure)-dt:0
  if((pressure>1.45&&quality>.8)||(pressure< -5&&quality<1)){
   quality=Math.round(10*(quality+(slow?-.1:.1)))/10
   pressure=0;resize()
  }
 }
 if(mode==='preview'){
  clock+=dt;impact=Math.max(0,impact-dt*.88)
  travel=({bridge:122,saw:302,arm:62,root:242}[view]||1)+((view==='saw'||view==='arm')?12:(clock*3.7)%48)
  place=route(travel)
  cam.position.y=-.16+Math.sin(clock*3)*.022
  cam.position.y+=impact*Math.sin(clock*83)
  cam.position.x=impact*Math.cos(clock*107)
  if(foes.length&&(foes[0].boss||foes[0].key==='arm'))melee(foes[0],dt)
  else if(foes.length){
   const f=foes[0],approach=.5-.5*Math.cos(clock*1.95)
   f.a.position.set(.69*Math.sin(clock*1.8),.12+.23*Math.sin(clock*3.8),-6.1+approach*2.67-Math.max(0,1-cam.aspect)*4)
   f.a.rotation.z=.17*Math.cos(clock*1.8)
   if(view==='splash'){
    const t=clock%4.5
    f.a.position.set(.38*Math.sin(t*2),.19+.11*Math.sin(t*4),-9+5.9*ease(0,1.85,t));f.move(clock,approach**6)
    if(t>1.85&&f.a.visible)splatter(f.a.position,true)
    f.a.visible=t<=1.85
   }else if(view!=='hornet'){
   const phase=clock%4.25,hit=Math.exp(-((phase-3.06)**2)/.115)
   const stop={saw:9.8,root:8.3,arm:7.9,eye:4.4}[view]+Math.max(0,.82-cam.aspect)*f.w*1.55
   f.a.position.set(Math.sin(clock*1.42)*.28,f.ground?f.h*.5-1.57-(view==='root'?1.1:0)+.035*Math.sin(clock*6):.21*Math.sin(clock*2.6),-stop-.72*Math.cos(clock*2.35)+hit*.72)
   f.a.rotation.z=0
   f.move(clock,hit,Math.min(1,Math.max(0,(phase-1.82)/1.02)))
   if(f.ground&&phase>3.05&&phase<3.34)cam.position.y+=Math.sin(phase*77)*.095*(3.34-phase)/.29
  }else f.move(clock,approach**6)
  }
 }
 if(practice&&foes[0]){
  const f=foes[0]
  practice.textContent=f.open?'今だ！ ボスをタップ':f.stun>0?'攻撃阻止':'薙ぎ払う直前にタップ'
  practice.style.color=f.open?'#ff9055':f.stun>0?'#7affda':'#e4d9c3'
 }
 if(mode==='play'||mode==='title'){
 clock+=dt;if(!river){const braking=foes.some(f=>f.key==='arm'||f.boss);travel+=dt*(braking?0:1)*(mode==='title'?2:Math.min(round===3?14:9.5,Math.max(0,[0,132,294,335][round]-travel)))}
 if(!river)place=route(travel);impact=Math.max(0,impact-dt*.7)
 cam.position.y=-.16+Math.sin(clock*3)*.035+impact*Math.sin(clock*83)
 cam.position.x=Math.sin(clock*.7)*.18+impact*Math.cos(clock*107)
 if(mode==='play')tick(dt)
 else if(river)boat=river.tick(dt,1,true)
 }
 draw();drawSpray(mode==='pause'?0:dt);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
})()
