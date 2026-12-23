// River expedition, sharing weapons, enemy rigs and gift events with the railway.
function riverRun(T,scene,cam,glow,sound,notify){
 const $=id=>document.getElementById(id)
 document.body.classList.add('river')
 $('heading').textContent='沈黙の水路'
 document.querySelector('#menu strong').textContent='DEEP RAIL    /    DELTA'
 $('info').textContent='密林の水路を進み、夜の群れを抜けろ'
 document.querySelector('#menu small').innerHTML='長押しで連射　／　光る信号を撃つと修理<br>矢印で回避　／　砂時計で時間を遅くする'
 $('switch').href='./';$('switch').textContent='線路編に戻る'
 $('hud').insertAdjacentHTML('beforeend','<div id="chain"></div><div id="call"></div><div id="wheel"><button id="port">◀ 左</button><button id="focus">⌛ スロー</button><button id="star">右 ▶</button></div><div id="radio"></div>')
 $('hud').insertAdjacentHTML('beforeend','<div id="threat" hidden><span></span><i></i></div>')
 const u={reach:{value:1},burst:{value:0},heave:{value:0},plate:{value:null},night:{value:0},elapsed:{value:0},steer:{value:0},ratio:{value:1},slow:{value:0}}
 const terrain=channel(T,u)
 const ready=Promise.all([terrain.ready,new Promise((ok,fail)=>new T.TextureLoader().load('bow.webp',tex=>{u.plate.value=tex;ok()},undefined,fail))])
 const mat=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:u,
 vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}',
 fragmentShader:`varying vec2 st;uniform sampler2D plate; uniform float heave,elapsed,steer,night,ratio,slow;
 void main(){
 float t=elapsed;
 vec2 p=st-.5;
 p.x*=min(.98,ratio*1.41);
 p.y*=.976;
 p.y+=.068*heave+.007*sin(7.2*t)+p.x*(.008*sin(t*1.7)+steer*.047);
 vec2 v=p+.5;
 v.x=p.x*1.04+.5;
 v.y=(v.y+.046)/clamp(.70*ratio+.19,.52,.81);
 if(v.y>1.)discard;
 vec4 wood=texture2D(plate,clamp(v,.001,.999));
 if(wood.a<.025)discard;
 vec3 c=wood.rgb*mix(vec3(1.08,1.06,1.02),vec3(.69,.81,.92),night);
 c+=vec3(.38,.156,.032)*exp(-38.*distance(v,vec2(.84,.22)))*(.9+.1*sin(t*8.));
 gl_FragColor=vec4(c,wood.a);
 }`})
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),mat);bg.frustumCulled=false;bg.renderOrder=998;mat.transparent=true;scene.add(bg)
 const metal=new T.MeshStandardMaterial({map:new T.TextureLoader().load('oxide.png'),color:0x775841,roughness:.81})
 const shaft=new T.CylinderGeometry(.105,.17,3.5,10)
 const hazard=new T.Group();scene.add(hazard)
 const paint=new T.MeshStandardMaterial({color:0xe4aa32,roughness:.75})
 const black=new T.MeshStandardMaterial({color:0x201a15})
 const plank=new T.BoxGeometry(1,1,1)
 function beam(group,m,x,y,z,w,h,d,r=0){
  const mesh=new T.Mesh(plank,m);mesh.scale.set(w,h,d);mesh.position.set(x,y,z);mesh.rotation.z=r;group.add(mesh)
 }
 for(let i=0;i<2;i++){
  beam(hazard,metal,i*3,-.66,0,.23,2.31,.28,.04)
  glow(hazard,i*3,.6,0,0xff4211,1.34,1.34,1)
 }
 beam(hazard,black,1.5,.02,0,3.65,.44,.21)
 for(let k=0;k<9;k++)beam(hazard,paint,-.05+k*.39,.02,.124,.19,.46,.045,-.42)
 hazard.visible=false
 const signal=new T.Group();scene.add(signal)
 const disc=new T.Mesh(new T.CylinderGeometry(.54,.54,.3,24),metal);disc.rotation.x=Math.PI/2;signal.add(disc)
 const lens=new T.Mesh(new T.SphereGeometry(.35,20,12),new T.MeshBasicMaterial({color:0x73ffe7}));lens.position.z=.15;signal.add(lens)
 glow(signal,0,0,.46,0x24ffe8,3,3,.95)
 const pole=new T.Mesh(shaft,metal);pole.position.y=-2;signal.add(pole)
 const ring=new T.Mesh(new T.TorusGeometry(.74,.024,6,44),lens.material);signal.add(ring)
 const bridge=new T.Group();scene.add(bridge);bridge.visible=false
 for(const side of [-1,1]){
  for(const x of [4.4,5.3])beam(bridge,metal,x*side,.4,-17,.36,5.8,.76)
  for(let i=0;i<5;i++)beam(bridge,metal,4.85*side,-1+i*.9,-16.7,.16,1.39,.24,i%2?.76:-.76)
  beam(bridge,metal,3.7*side,1.9,-17,.33,3,.65,-side*.79)
  glow(bridge,side*4.4,3.6,-16.5,0xff622b,1.5,1.5,1)
 }
 for(let y of [2.45,3.28])beam(bridge,metal,0,y,-17,27,.28,2.2)
 for(let i=-10;i<=10;i++)beam(bridge,metal,i,2.85,-16.1,.14,1.36,.19,i%2?.87:-.87)
 // Depth only, so the channel underneath shows through below the waterline.
 const surface=new T.Mesh(new T.PlaneGeometry(120,120),new T.MeshBasicMaterial({colorWrite:false}))
 surface.rotation.x=-Math.PI/2;surface.position.y=-1.52;surface.renderOrder=-99;scene.add(surface)
 const foam=new T.Group();scene.add(foam);foam.visible=false
 const count=5600,cloud=new T.BufferGeometry(),xyz=new T.Float32BufferAttribute(new Float32Array(count*3),3)
 cloud.setAttribute('position',xyz)
 const froth=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,
 vertexShader:`varying float alpha;void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;alpha=.42+.29*sin(position.x*87.);
  gl_PointSize=clamp((36.+66.*alpha)/(max(1.,-p.z))*(1.-min(.68,position.y*.36)),1.,12.);
 }`,
 fragmentShader:`uniform float night;varying float alpha;void main(){
  vec2 q=gl_PointCoord-.5;
  gl_FragColor=vec4(vec3(.85,.96,1.)*(1.-.28*night),alpha*(1.-smoothstep(.02,.5,length(q))));
 }`})
 const bubbles=new T.Points(cloud,froth)
 bubbles.frustumCulled=false;foam.add(bubbles)
 const lensCanvas=document.createElement('canvas');lensCanvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2'
 document.body.append(lensCanvas)
 const ctx=lensCanvas.getContext('2d'),drops=[]
 let previous=0
 function wet(power){
  for(let i=0;i<46*power;i++){
   const side=Math.random()<.5?-1:1,a=Math.random(),r=.0018+.018*Math.pow(Math.random(),4)
   drops.push({x:.5+side*(.12+.4*a),y:.7-Math.random()*(.26+.45*a)*power,r,life:.3+Math.random()*1.3,t:0})
  }
 }
 function lensTick(dt){
  const w=520,h=Math.round(w/cam.aspect)
  if(lensCanvas.height!==h){lensCanvas.width=w;lensCanvas.height=h}
  ctx.clearRect(0,0,w,h)
  for(let i=drops.length-1;i>=0;i--){
   const d=drops[i];d.t+=dt
   const a=d.t/d.life
   if(a>=1){drops.splice(i,1);continue}
   const r=d.r*w
   ctx.save();ctx.translate(w*d.x,h*(d.y+a*a*d.r*6+.07*Math.exp(-23*d.t)))
   ctx.scale(1,1.1+a*.58);ctx.globalAlpha=Math.min(.92,2-2*a)
   const g=ctx.createRadialGradient(0,r*.28,0,0,0,r)
   g.addColorStop(0,'#d0efff52');g.addColorStop(.56,'#c8eaff15');g.addColorStop(.81,'#071c304d');g.addColorStop(1,'#dbfcff44')
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,6.284);ctx.fill()
   ctx.strokeStyle='#efffffce';ctx.lineWidth=Math.max(.65,r*.14);ctx.beginPath();ctx.arc(0,0,r*.76,3.88,4.91);ctx.stroke();ctx.restore()
  }
 }
 // Fade the entire distant silhouette together, including alpha-tested hair and metal.
 const veil=new T.WebGLRenderTarget(384,512)
 const fade=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{image:{value:veil.texture},amount:{value:0}},
  vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D image;uniform float amount;varying vec2 st;
  void main(){gl_FragColor=texture2D(image,st);gl_FragColor.a*=amount;
  #include <colorspace_fragment>
  }`,transparent:true,depthTest:false,depthWrite:false
 }))
 fade.visible=false;fade.frustumCulled=false;fade.renderOrder=-100;scene.add(fade)
 let distant=null
 function draw(renderer){
  terrain.draw(renderer,distance,cam,u.steer.value,anchored)
  fade.visible=false
  if(!distant)return
  const {boss,amount}=distant
  const stage=layer=>{bridge.traverse(o=>o.layers.set(layer));boss.traverse(o=>o.layers.set(layer))}
  stage(2)
  scene.traverse(o=>{if(o.isLight)o.layers.enable(2)})
  cam.layers.set(2)
  const alpha=renderer.getClearAlpha()
  renderer.setClearAlpha(0);renderer.setRenderTarget(veil);renderer.render(scene,cam)
  renderer.setRenderTarget(null);renderer.setClearAlpha(alpha);cam.layers.set(0)
  fade.material.uniforms.amount.value=amount;fade.visible=true
  fade.onAfterRender=()=>{stage(0);fade.onAfterRender=()=>{}}
 }
 const strands=new T.BufferGeometry(),stream=new T.Float32BufferAttribute(new Float32Array(92*6),3)
 strands.setAttribute('position',stream)
 const runoff=new T.LineSegments(strands,new T.LineBasicMaterial({color:0xc4ecff,transparent:true,opacity:.65,depthWrite:false}))
 runoff.frustumCulled=false;runoff.visible=false;scene.add(runoff)
 function drain(f,t){
  const p=f.a.position
  runoff.visible=true
  runoff.material.opacity=.72*(1-T.MathUtils.smoothstep(t,5.95,8.15))
  for(let i=0;i<92;i++){
   const k=i%31,s=Math.sin(k*13.91),x=s*1.38+.08*Math.sin(timer*3+k)
   const tip=p.y+1.73-.81*Math.abs(s)-.37*Math.sin(k*37)
   const a=((t-3)*(1.35+.3*Math.cos(i*54))+i*.618)%1
   const y=tip-4.9*a*a,z=p.z+.67-.27*s*s
   stream.setXYZ(i*2,x,Math.max(-1.65,y),z)
   stream.setXYZ(i*2+1,x+.014*Math.cos(k),Math.max(-1.65,y-.045-a*.51),z+.015)
  }
  stream.needsUpdate=true
 }
 function immerse(f,dt){
  let splash=0
  if(f.boss){
   bridge.visible=true
   if(target===null){target=distance+70;signal.visible=false;phase=9}
   const gap=target-distance
   bridge.position.z=17-gap
   const visibility=T.MathUtils.smoothstep(70-gap,0,19)
   distant=visibility<1?{boss:f.a,amount:visibility}:null
   bridge.children.forEach(o=>{if(o.isSprite)o.material.opacity=visibility})
   const prev=f.entry||0,t=f.entry=gap<=29?prev+dt:0
   const smooth=(a,b)=>T.MathUtils.smoothstep(t,a,b)
   const brace=smooth(0,.68)*(1-smooth(.74,.96))
   const q=T.MathUtils.clamp((t-.96)/1.04,0,1)
   const tuck=Math.sin(q*Math.PI)
   const sink=1.92+.09*Math.sin(timer*4)
   if(t<2){
    const end=f.a.position.z
    f.brace=brace;f.tuck=tuck
    f.load=38+175*brace+52*tuck-31*smooth(.8,.96)*(1-smooth(.96,1.11))
    f.plant=[{lift:tuck,forward:83*tuck},{lift:.56*tuck,forward:-59*tuck}]
    f.a.position.z=-gap+q*(19+end)
    f.a.position.y+=4.83-(f.load-38)*f.h/1254+6.1*q-(10.93+sink)*q*q
    if(prev<.92&&t>=.92){sound(130,.35,31);sound(410,.17,64)}
   }else{
    f.brace=f.tuck=0
    if(prev<2){
     wet(1.64);sound(112,.8,22);sound(64,1.2,26);u.burst.value=1
     f.splashed=true
    }
    const rise=.51*smooth(3.48,5.24)+.49*smooth(5.45,6.9)
    const plunge=1-Math.pow(1-Math.min(1,(t-2)/.53),2)
    f.a.position.y-=sink+4.52*plunge*(1-rise)
    f.a.position.z+=2.35*smooth(2.55,4.66)*(1-smooth(6.9,9.3))
    f.brace=.48*(1-smooth(4.7,6.82))
    if(prev<3.95&&t>=3.95)sound(46,1.67,82)
    if(t>4.65&&t<8.15)drain(f,t)
    if(t>=6.9)f.landed=true
   }
   if(t<1.92)return
   splash=t<3.52
  }else f.a.position.y-=f.key==='arm'?1.5:.55
  foam.visible=true
  foam.position.set(f.a.position.x,-1.46,f.a.position.z)
  const age=Math.max(0,(f.entry||0)-1.92)
  for(let i=0;i<count;i++){
   const a=i*2.39996,hash=Math.sin(i*137.4)*43758.54,k=hash-Math.floor(hash)
   const b=(k+timer*.84)%1
   let r=.66+1.03*b+.14*Math.sin(7*a+timer*4),y=.075*Math.sin(b*Math.PI)+.04*Math.sin(i*87)
   if(f.boss&&age>1.59&&age<5.4&&i<360){
    const wave=(age*.79+k*.11)%1
    r=.62+wave*2.27+.12*Math.sin(a*17)
    y=.06*Math.sin(a*14)-.08*wave
   }
   if(i>360){
    if(!splash){xyz.setXYZ(i,0,-2,0);continue}
    const flight=Math.max(0,age-.18*k)
    const side=Math.abs(Math.sin(a))
    r=.69+flight*(2.6+4.4*k)
    y=flight*(3.1+(10+3*Math.sin(a*19))*side*(.64+.36*k))-11.8*flight*flight
    if(i%4===0){r=1+age*4+.55*k;y=.15*Math.sin(a*54)-.12*age}
    if(y<-.06||!flight)y=-4
   }
   xyz.setXYZ(i,r*1.18*Math.sin(a),y,r*Math.cos(a))
  }
  xyz.needsUpdate=true
 }
 // Encounter props share the weapon camera and its waterline.
 const props=[4,5,6].map(()=>{const g=new T.Group();scene.add(g);g.visible=false;return g})
 const [ribs,mine,prism]=props
 const ivory=new T.MeshStandardMaterial({map:new T.TextureLoader().load('hide.png'),color:0xd3b881,roughness:.92})
 for(let i=0;i<3;i++){
  const curve=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(-.24,2,0),new T.Vector3(.51,4,0),new T.Vector3(2.6,5.4,0)])
  const geo=new T.TubeGeometry(curve,20,.29,9,false),p=geo.attributes.position
  for(let k=0;k<p.count;k++){
   const v=Math.floor(k/10)/20,c=curve.getPointAt(v)
   const r=(1.25-v*.92)*(1+.06*Math.sin(k*7))
   p.setXYZ(k,c.x+(p.getX(k)-c.x)*r,c.y+(p.getY(k)-c.y)*r,c.z+(p.getZ(k)-c.z)*r)
  }
  geo.computeVertexNormals()
  const rib=new T.Mesh(geo,ivory);rib.position.set(0,0,-i*1.27);ribs.add(rib)
  const root=new T.Mesh(new T.IcosahedronGeometry(.57,2),ivory);root.position.set(0,.24,-i*1.27);ribs.add(root)
 }
 const casing=new T.Mesh(new T.SphereGeometry(.76,24,18),metal);mine.add(casing)
 for(let i=0;i<10;i++){
  const q=i*.62832
  beam(mine,black,.81*Math.sin(q),.81*Math.cos(q),0,.135,.47,.15,-q)
 }
 const band=new T.Mesh(new T.TorusGeometry(.765,.064,8,32),black);band.rotation.x=Math.PI*.5;mine.add(band)
 const fuse=new T.Mesh(new T.SphereGeometry(.175,14,10),new T.MeshBasicMaterial({color:0xff4516}));fuse.position.set(0,.13,.739);mine.add(fuse)
 const flash=glow(mine,0,.12,.91,0xff3108,2,2,1)
 const quartz=new T.MeshStandardMaterial({color:0x45fff0,emissive:0x0c94c9,flatShading:true,roughness:.14})
 for(let i=-2;i<=2;i++){
  const spire=new T.Mesh(new T.OctahedronGeometry(1),quartz)
  spire.position.set(i*.255,-.2*Math.abs(i),0);spire.rotation.z=-i*.29
  spire.scale.set(.32,1.3-.24*Math.abs(i),.32);prism.add(spire)
 }
 glow(prism,0,0,.18,0x42faff,4,4,.72)
 const blast=new T.Group();scene.add(blast)
 const flare=glow(blast,0,0,0,0xff8425,1,1,1)
 const fragments=new T.InstancedMesh(new T.OctahedronGeometry(.066),new T.MeshBasicMaterial({color:0xffc470}),95)
 fragments.frustumCulled=false;blast.add(fragments);blast.visible=false
 const chip=new T.Object3D()
 let region=0,eventTime=0,chosen=0,burstAge=2
 function erupt(pos,blue){
  blast.position.copy(pos);burstAge=0;blast.visible=true
  flare.material.color.setHex(blue?0x37eaff:0xff610d)
  fragments.material.color.setHex(blue?0x96ffff:0xffc667)
  sound(blue?600:64);sound(blue?450:112)
 }
 function specialHit(ray,limit){
  if(!mine.visible&&!prism.visible)return 0
  const object=mine.visible?mine:prism
  const point=object.position
  if(ray.ray.distanceToPoint(point)>.98||point.distanceTo(ray.ray.origin)-.78>limit)return 0
  const reward=mine.visible?5:6
  erupt(point,reward===6);object.visible=false;eventTime=9
  notify(reward===5?'機雷破壊　＋800':'結晶解放　連射 5秒')
  return reward
 }
 function encounter(dt,r,steer){
  let bonus=0,damage=0,tip=''
  for(const o of props)o.visible=false
  if(region!==r){region=r;eventTime=4.12;chosen=0;dir=1;safe=0;phase=9;signal.visible=false;next=timer+6}
  if(r>=4&&r<=6){
   eventTime-=dt
   if(eventTime<2.35){
    const d=3.1+eventTime*6.2
    if(r===4){
     ribs.visible=true;ribs.scale.x=dir
     ribs.position.set(-dir*(2.8+(chosen===dir?2.2:0)*T.MathUtils.smoothstep(1.5-eventTime,0,1.4)),-1.43,-d)
     ribs.children.forEach((o,j)=>{if(j%2===0)o.rotation.z=-1.36*T.MathUtils.smoothstep(1.59-eventTime-.054*j,0,1.25)})
     tip=chosen===dir?'回避中':dir>0?'落骨　右へ ▶':'◀ 左へ　落骨'
    }else if(r===5){
     mine.visible=true;mine.position.set(dir*1.18,-.79+.15*Math.sin(timer*5),-d)
     mine.rotation.z=.14*Math.sin(4*timer);flash.material.opacity=.58+.41*Math.sin(timer*16)
     tip='赤い機雷を撃て'
    }else{
     prism.visible=true;prism.position.set(-dir*1.75,.13+.27*Math.sin(3*timer),-d)
     prism.rotation.y=timer*1.9;tip='青い結晶で連射'
    }
   }
   if(eventTime<=0){
    if(r===4){
     wet(.89);sound(112)
     if(chosen===dir){bonus=500;notify('落骨回避　＋500')}else{damage=12;notify('落骨に衝突')}
    }
    if(r===5){damage=16;erupt(mine.position,false);wet(1);notify('機雷に接触')}
    props[r-4].visible=false;eventTime=9;dir*=-1;chosen=0;tip=''
   }
   $('call').textContent=tip
  }
  if(blast.visible){
   burstAge+=dt
   const t=burstAge
   flare.scale.setScalar(2+11*t);flare.material.opacity=Math.max(0,1.6-4.1*t)
   for(let i=0;i<95;i++){
    const a=i*2.4,v=2+6*Math.sin(i*32)**2
    chip.position.set(Math.cos(a)*v*t,(Math.sin(a)*v+3)*t-9*t*t,Math.sin(i)*4*t)
    chip.scale.set(.58,1.1+v*.21,.56).multiplyScalar(Math.max(0,1-t));chip.rotation.z=a-1.57;chip.updateMatrix();fragments.setMatrixAt(i,chip.matrix)
   }
   fragments.instanceMatrix.needsUpdate=true;blast.visible=t<.92
  }
  return {damage,bonus}
 }
 let shockTime=9,shockPower=0,shockSide=0
 function slam(power,direction){
  shockTime=0;shockSide=direction;shockPower=power
  u.burst.value=Math.max(u.burst.value,power)
 }
 let target=null,anchored=false,timer,slow,charge,bank,cool,combo,ttl,signals,next,phase,dir,safe,distance,day,idx
 function reset(){
  shockTime=9;shockPower=0;region=0;blast.visible=false;props.forEach(o=>o.visible=false)
  target=null;drops.length=0;previous=0;bridge.visible=foam.visible=false;u.burst.value=0;
  timer=slow=bank=cool=combo=ttl=signals=safe=distance=day=idx=0;charge=1;next=6;phase=9;dir=1
  signal.visible=false;u.night.value=0
 }
 reset()
 function turn(s){
  if(cool>.24)return
  bank=s;cool=.76;sound(136,.22,66)
  if(region===4&&eventTime<2.35)chosen=s
  if(phase<1.65)safe=dir===s?1:0
 }
 function focus(){if(charge>=1){slow=3;charge=0;sound(450,.3,100)}}
 $('focus').onclick=focus
 for(const [id,s] of [['port',-1],['star',1]]){
  $(id).onpointerdown=e=>{if(e.button===0){e.preventDefault();turn(s)}}
  $(id).onclick=e=>{if(e.detail===0)turn(s)}
 }
 function key(k){if(k==='Space')focus();if(['KeyA','ArrowLeft'].includes(k))turn(-1);if(['KeyD','ArrowRight'].includes(k))turn(1)}
 function tick(dt,round,blocked,boss,drill=false){
  slow=Math.max(0,slow-dt);charge=Math.min(1,charge+dt/14);cool=Math.max(0,cool-dt)
  const step=slow?dt*.37:dt
  u.reach.value=round
  day+=Math.min(1,step*.7)*(([0,0,.34,1,.47,.68,.96,1][round]??1)-day)
  timer+=step;ttl-=step;if(ttl<=0)combo=0
  runoff.visible=false;distant=null;bridge.visible=foam.visible=false
  if(boss){
   if(target===null){target=distance+70;signal.visible=false;phase=9}
   const gap=target-distance
   const speed=9.65*Math.sqrt(T.MathUtils.clamp((gap-19)/10,0,1))
   distance=Math.min(target-19,distance+step*speed)
  }else{target=null;if(!blocked)distance+=step*(round===8?3.3:9.65)}
  const underway=!blocked||boss&&target-distance>23
  const wave=timer*5.45+.56*Math.sin(timer*2.24),crest=Math.sin(wave)
  shockTime+=step
  const jolt=shockPower*Math.sin(shockTime*11.6)*Math.exp(-shockTime*4.5)
  u.heave.value=-.67*jolt+(underway?1:.31)*(.172*crest+.073*Math.sin(timer*9.3)+.036*Math.sin(timer*14))
  u.burst.value=Math.max(0,u.burst.value-step*3.1)
  if(underway&&previous>-.87&&crest<=-.87){
   u.burst.value=.55+.45*Math.sin(timer*1.34)**2
   if(u.burst.value>.61)wet(u.burst.value)
  }
  previous=crest;lensTick(step)
  const steer=bank*Math.sin(Math.PI*cool/.76)
  u.elapsed.value=timer;u.steer.value=steer;u.ratio.value=cam.aspect;u.night.value=day;u.slow.value=slow?1:0
  cam.rotation.z=-.16*jolt*shockSide+steer*.055+.019*Math.sin(timer*3.36)+.008*Math.sin(timer*8);cam.position.y+=u.heave.value;cam.position.x+=steer*.74
  if(timer>next&&!signal.visible&&!blocked){next=timer+12;signal.visible=true;signal.position.set((idx++%2?1:-1)*2.2,-.2,-20)}
  if(signal.visible){
   signal.position.z+=step*2.6;ring.scale.setScalar(1+.12*Math.sin(6*timer))
   if(signal.position.z> -4.9)signal.visible=false
  }
  anchored=!underway
  const special=encounter(blocked?0:step,drill?8:round,steer)
  if(round===8||drill){
   hazard.visible=signal.visible=false
   $('call').textContent=''
  }else if(round<4||round>6){
  hazard.visible=!blocked&&phase<2.95
  hazard.position.set(-dir*.14,-.49,-3.3-phase*6.8)
  hazard.scale.x=-dir
  if(hazard.visible&&safe)hazard.position.x-=dir*(1.65-phase)*1.75
  let damage=0,bonus=0
  if(!blocked)phase-=step
  if(phase<=0){
   if(safe){notify('回避成功　＋500');bonus=500}else{notify('障害物に接触');damage=12}
   phase=9;dir=-dir;safe=0;hazard.visible=false
  }
  $('call').textContent=phase<1.65?(safe?'回避成功':dir<0?'◀ 左へ回避':'右へ回避 ▶'):''
  special.damage=damage;special.bonus=bonus
  }else hazard.visible=false
  $('focus').textContent=slow?'減速中 '+Math.ceil(slow):charge>=1?'⌛ スロー':Math.ceil((1-charge)*14)+' 秒'
  $('focus').disabled=charge<1
  $('chain').textContent=combo>1?combo+' 連撃  ×'+Math.min(combo,5):''
  $('radio').textContent='信号 '+signals+'　／　航行 '+Math.floor(distance)+' m'
  return {speed:underway?(slow?.4:1):0,spray:u.burst.value,step,damage:special.damage,bank,dodgeAge:.76-cool,evade:cool>.28,day,bonus:special.bonus}
 }
 return {slam,rewardDodge(){cool=0;charge=Math.min(1,charge+.18)},specialHit,props,spray:wet,immerse,draw,ready,reset,key,tick,signal,hit(ray){
  if(!signal.visible)return false
  const c=signal.getWorldPosition(new T.Vector3())
  if(ray.ray.distanceToPoint(c)>.87)return false
  signals++;signal.visible=false;sound(600,.28,1300);notify('信号復旧　艇体 ＋15');return true
 },kill(){ttl=4;return Math.min(++combo,5)}}
}
