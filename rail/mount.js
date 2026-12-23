// Dedicated foreground projection keeps the gun aligned with the boat on tall displays.
function riverMount(T,halo){
 const world=new T.Scene(),view=new T.PerspectiveCamera(54,1,.02,10),base=new T.Group(),feed=new T.Group()
 world.add(base);base.add(feed)
 const key=new T.DirectionalLight(0xffe1bd,2.3);key.position.set(-2,4,-1)
 world.add(key,new T.HemisphereLight(0xc6ddff,0x92735a,1.8))
 const flash=new T.PointLight(0xffac4b,0,1.8);base.add(flash);flash.position.set(0,.12,-.85)
 // Shared finish maps. The scratches interrupt the oxide layer and wet spots
 // break up the reflected sky without adding per-frame texture uploads.
 let seed=175
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function finish(){
  const n=512,c=document.createElement('canvas');c.width=c.height=n
  const g=c.getContext('2d'),pixels=g.createImageData(n,n)
  for(let i=0;i<n*n;i++){
   const x=i%n,y=i>>9,v=197+random()*48+9*Math.sin(x*.11+Math.sin(y*.045))+6*Math.cos((x+y)*.032)
   pixels.data.set([v,v,v,255],4*i)
  }
  g.putImageData(pixels,0,0)
  for(let i=0;i<1150;i++){
   const x=random()*n,y=random()*n,d=random()**4*104+2
   g.strokeStyle=i%3?'#322b2370':'#ffffffbe';g.lineWidth=.33+random()*.95
   g.beginPath();g.moveTo(x,y);g.lineTo(x+(random()-.5)*d*.48,y+d);g.stroke()
  }
  for(let i=0;i<340;i++){
   const x=random()*n,y=random()*n,r=.7+random()**4*4
   g.fillStyle='#181b1bb0';g.beginPath();g.ellipse(x,y,r,r*1.26,0,0,6.284);g.fill()
   g.fillStyle='#fff';g.beginPath();g.arc(x-r*.31,y-r*.52,r*.42,0,6.284);g.fill()
  }
  const tex=new T.CanvasTexture(c)
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
  return tex
 }
 const wear=finish()
 // A softly reflected sky, canyon walls and river stripe in the weapon pass.
 const sky=new Uint8Array(256*128*4)
 for(let j=0;j<128;j++)for(let i=0;i<256;i++){
  const u=i/256,v=j/128,h=.49+.053*Math.sin(u*24)+.024*Math.sin(u*67)
  const light=Math.max(0,Math.min(1,(v-h)*8))
  const glint=Math.exp(-((v-.36)**2)*290)*(.5+.3*Math.sin(i*.65))
  const bank=Math.exp(-((u-.28)**2)*155-((v-.63)**2)*27)
  const n=(j*256+i)*4
  sky.set([26+133*light+89*bank+124*glint,31+149*light+63*bank+139*glint,37+172*light+41*bank+164*glint,255].map(x=>Math.min(255,x)),n)
 }
 const env=new T.DataTexture(sky,256,128)
 env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;env.needsUpdate=true
 world.environment=env
 // Separate etched finish from the oil film so highlights break across scratches.
 const oil=document.createElement('canvas');oil.width=oil.height=512
 const ctx=oil.getContext('2d')
 ctx.fillStyle='#dcdcdc';ctx.fillRect(0,0,512,512)
 for(let i=0;i<240;i++){
  const x=random()*512,y=random()*512,r=1+random()**3*23
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r)
  gradient.addColorStop(0,'rgba(48,48,48,.54)');gradient.addColorStop(1,'rgba(130,130,130,0)')
  ctx.fillStyle=gradient;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 const oilMap=new T.CanvasTexture(oil)
 const mat=(color,metalness,roughness)=>new T.MeshStandardMaterial({color,metalness,roughness,map:wear,bumpMap:wear,bumpScale:.00029,roughnessMap:oilMap,vertexColors:true,envMapIntensity:.83})
 const green=mat(0x41454a,.79,.52),edge=mat(0x747577,.85,.39),iron=mat(0x393b40,.81,.44),black=mat(0x191b1c,.44,.64),bolt=mat(0xa7a49c,.89,.34),gold=mat(0xc08b48,.82,.39)
 // The full-resolution steel scan supplies albedo and relief. Keep the brass,
 // rubber and bright fasteners on their separate finishes.
 const scan=new Image()
 scan.onload=()=>{
  const tex=new T.Texture(scan)
  tex.colorSpace=T.SRGBColorSpace
  tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
  tex.anisotropy=8;tex.needsUpdate=true
  for(const [m,tint,relief] of [[green,0xd3dde8,.00062],[iron,0xaab4be,.00043],[edge,0xffffff,.00027]]){
   m.map=tex;m.bumpMap=tex;m.bumpScale=relief
   m.color.setHex(tint);m.needsUpdate=true
  }
 }
 scan.src='steel.png'
 const box=new T.BoxGeometry(1,1,1,6,6,6),tube=new T.CylinderGeometry(1,1,1,24),ring=new T.TorusGeometry(.035,.005,8,28)
 const v=new T.Vector3(),inner=new T.Vector3(),normal=new T.Vector3()
 for(const geo of [box,tube,ring]){
  const {position,normal:normals}=geo.attributes,colors=[]
  for(let i=0;i<position.count;i++){
   v.fromBufferAttribute(position,i)
   let light=1
   if(geo===box){
    for(const k of ['x','y','z'])if(Math.abs(v[k])>.32&&Math.abs(v[k])<.48)v[k]=Math.sign(v[k])*.466
    inner.copy(v).clampScalar(-.466,.466)
    normal.subVectors(v,inner).normalize()
    v.copy(inner).addScaledVector(normal,.034)
    normals.setXYZ(i,normal.x,normal.y,normal.z);position.setXYZ(i,v.x,v.y,v.z)
    if(Math.max(Math.abs(normal.x),Math.abs(normal.y),Math.abs(normal.z))<.99)light=1.65+random()*.85
   }
   colors.push(light,light,light)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 }
 const rimLight=new T.DirectionalLight(0xb7d6ff,2.1)
 rimLight.position.set(1,.45,.42);world.add(rimLight)
 function put(m,x,y,z,w,h,d,g=box,parent=base){
  // Size the grain in object space on the broad faces of the housing.
  if(g===box&&d>.19&&(m===green||m===iron||m===edge)){
   g=box.clone()
   const uv=g.attributes.uv
   for(let j=0;j<uv.count;j++){
    const side=Math.floor(j/49)
    const u=side<2?d:w,v=side===2||side===3?d:h
    uv.setXY(j,uv.getX(j)*u/.24+.47+x*4,uv.getY(j)*v/.24+.19+y*5)
   }
  }
  const o=new T.Mesh(g,m);parent.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);return o
 }
 function barrel(m,z,r,len,y=0,x=0,parent=base){let o=put(m,x,y,z,r,len,r,tube,parent);o.rotation.x=Math.PI/2;return o}
 put(green,0,-.055,.01,.31,.218,.61)
 put(iron,0,.058,.01,.325,.018,.59)
 put(green,0,.08,-.01,.29,.04,.56)
 put(edge,0,.102,-.02,.184,.006,.48)
 put(iron,0,.111,-.02,.142,.014,.372)
 for(let i=0;i<13;i++){
  put(iron,0,.123,.136-i*.027,.119,.012,.018)
  put(edge,0,.129,.143-i*.027,.114,.0015,.002)
 }
 for(const s of [-1,1]){
  put(green,s*.128,.12,.144,.035,.05,.192)
  put(edge,s*.142,.114,-.151,.014,.017,.252)
  for(let i=0;i<5;i++)put(bolt,s*.112,.105,-.243+i*.093,.008,.01,.008,tube)
  put(iron,s*.035,.135,.04,.012,.06,.05)
 }
 put(black,0,.176,.04,.7,.7,.7,ring)
 barrel(iron,-.606,.063,.65,.015)
 for(let i=0;i<11;i++)barrel(i%3?black:iron,-.339-i*.051,.073,.028,.015)
 barrel(black,-.945,.054,.148,.015)
 barrel(bolt,-1.015,.055,.014,.015)
 put(iron,0,.107,-.899,.023,.113,.042)
 put(black,0,.178,-.90,1,1,1,ring);put(bolt,0,.157,-.90,.004,.033,.005)
 for(let i=0;i<10;i++){
  let a=.18*i,x=-.153-.211*Math.sin(a),y=.028-.211*(1-Math.cos(a))
  barrel(bolt,.112,.017,.006,y,x,feed);barrel(black,.116,.007,.003,y,x,feed)
  barrel(gold,.003,.017,.21,y,x,feed);barrel(iron,.004,.019,.057,y,x,feed);barrel(gold,.11,.019,.009,y,x,feed)
 }
 // Recessed fasteners, raised wear strips and a latch on the receiver.
 for(const s of [-1,1]){
  put(edge,.089*s,.107,-.006,.006,.006,.448)
  put(iron,.106*s,.121,.219,.05,.019,.062)
  put(bolt,.106*s,.132,.218,.014,.006,.014,tube)
  put(black,.106*s,.135,.218,.021,.0016,.003).rotation.y=s*.66
  barrel(black,.317,.024,.02,.023,.114*s)
  barrel(bolt,.329,.015,.007,.023,.114*s)
 }
 put(black,0,.116,.212,.095,.016,.043)
 put(edge,0,.13,.216,.083,.014,.026)
 // Milled sight cheeks, knurled windage dial, dovetail and feed tray hinge.
 for(const s of [-1,1]){
  put(iron,s*.048,.146,.055,.012,.077,.079).rotation.x=-.13
  put(edge,s*.048,.184,.051,.012,.005,.078).rotation.x=-.13
  put(black,s*.048,.149,.095,.007,.041,.003)
  for(let i=0;i<7;i++){
   put(black,s*.128,.145,.07+i*.024,.026,.002,.009)
   put(edge,s*.079,.114,-.205+i*.035,.005,.004,.019)
  }
  put(black,s*.103,.089,.252,.055,.018,.067)
  put(iron,s*.103,.103,.251,.038,.013,.049)
  barrel(edge,.279,.011,.008,.101,s*.103)
  barrel(black,.285,.005,.005,.101,s*.103)
 }
 const axle=(m,x,y,z,r,w)=>{const o=put(m,x,y,z,r,w,r,tube);o.rotation.z=Math.PI/2}
 axle(iron,.065,.162,.056,.026,.026)
 axle(black,.081,.162,.056,.022,.008)
 axle(bolt,.087,.162,.056,.012,.005)
 for(let i=0;i<22;i++){
  const q=i*Math.PI/11
  put(i%5?black:edge,.067,.162+.026*Math.cos(q),.056+.026*Math.sin(q),.019,.003,.003).rotation.x=q
 }
 for(let i=-3;i<=3;i++)axle(i%2?iron:edge,i*.024,.105,.197,.012,.022)
 put(black,0,.089,.28,.144,.025,.029)
 put(iron,0,.098,.282,.115,.014,.032)
 for(let i=-5;i<=5;i++)put(black,i*.009,.104,.288,.004,.004,.022)
 // Reciprocating charging handle stays separate from the receiver batch.
 const slide=new T.Group();base.add(slide)
 put(black,.163,.03,.045,.009,.048,.253)
 put(edge,.17,.03,.081,.018,.031,.117,box,slide)
 put(iron,.19,.033,.109,.059,.023,.024,box,slide)
 barrel(black,.113,.018,.069,.033,.218,slide)
 for(let i=0;i<6;i++)barrel(iron,.088+i*.01,.019,.003,.033,.218,slide)
 // Batch repeated details independently so the ammo belt can still recoil.
 for(const parent of [base,feed,slide]){
  const sets=new Map()
  for(const obj of parent.children){
   if(!obj.isMesh)continue
   const id=obj.geometry.id+'-'+obj.material.id
   if(!sets.has(id))sets.set(id,[])
   sets.get(id).push(obj)
  }
  for(const list of sets.values()){
   if(list.length<2)continue
   const batch=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
   list.forEach((obj,i)=>{obj.updateMatrix();batch.setMatrixAt(i,obj.matrix);parent.remove(obj)})
   parent.add(batch)
  }
 }
 const flame=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,blending:T.AdditiveBlending,color:0xffb951,depthWrite:false}))
 base.add(flame);flame.position.set(0,.02,-1.08)
 const sonarBracket=new T.Vector3()
 let previous=0,prior=0,travel=0,velocity=0,drift=0,tilt=0
 return (renderer,aspect,t,aim,recoil,load,roll,night=0)=>{
  view.aspect=aspect;view.updateProjectionMatrix()
  key.intensity=2.45-night*1.46
  rimLight.intensity=1.72+Math.sin(t*2)*.23+night*.23
  const dt=Math.min(.08,Math.max(0,t-previous));previous=t
  if(recoil>prior+.001){velocity+=52;drift+=.022*(random()-.5)}
  prior=recoil
  // Closed form damped response keeps the return stroke stable at low FPS.
  const damp=Math.exp(-28*dt),sn=Math.sin(43*dt),cs=Math.cos(43*dt)
  const last=travel
  travel=damp*(last*cs+(velocity+28*last)*sn/43)
  velocity=damp*(velocity*cs-(28*velocity+2633*last)*sn/43)
  drift*=Math.exp(-14*dt)
  tilt+=(Math.min(1,load*3)-tilt)*(1-Math.exp(-14*dt))
  const phase=1-Math.min(1,recoil/.085),kick=Math.min(1.15,travel)
  base.position.set(.066+.055*aim.x+.004*Math.sin(t*1.93),-.468+.027*aim.y+.005*Math.sin(3.2*t)-.35*tilt,-1.02+.076*kick)
  base.rotation.set(.081+.072*kick+.064*aim.y-.17*tilt,-.14*aim.x+.065+drift,-roll*.46-.029*kick+.24*tilt)
  slide.position.z=.098*Math.sin(Math.PI*phase)**2
  feed.position.x=.014*kick;feed.rotation.z=.017*Math.sin(t*6)+kick*.089+.02*Math.sin(phase*Math.PI*2)
  const spark=Math.max(0,1-phase*2.8)
  flash.intensity=spark*3.1;flame.visible=spark>.02;flame.scale.set(.36*spark,.49*spark,1);flame.material.rotation=t*31
  renderer.clearDepth();renderer.render(world,view)
  return sonarBracket.set(-.164,.116,-.175).applyMatrix4(base.matrixWorld).project(view)
 }
}
