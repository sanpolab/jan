// The course uses metres. Camera and reflected camera share a curved world-space route.
function channel(T,u){
 const world=new T.Scene(),eye=new T.PerspectiveCamera(75,1,.075,150),reflection=eye.clone()
 world.fog=new T.FogExp2(0xb7c9c6,.027)
 const sky=new T.Color(0xd9e3e7),dusk=new T.Color(0x17293f)
 world.background=new T.Color()
 const ambient=new T.HemisphereLight(0xeaffff,0x61664b,1.22),key=new T.DirectionalLight(0xffebc4,1.24)
 key.position.set(-6,11,-5);world.add(ambient,key)
 const loader=new T.TextureLoader(),pending=[]
 function load(url){
  let tex
  pending.push(new Promise((ok,bad)=>{tex=loader.load(url,ok,undefined,bad)}))
  tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=2;return tex
 }
 const atlas=load('jungle.png'),stone=load('wall.png'),oxide=load('oxide.png')
 const rock=new T.MeshLambertMaterial({map:stone,color:0x98a480,flatShading:true})
 const iron=new T.MeshLambertMaterial({map:oxide,color:0x98715a})
 const leaves=new T.MeshBasicMaterial({map:atlas,alphaTest:.44,side:T.DoubleSide})
 const bank=new T.MeshLambertMaterial({map:stone,color:0x5e7040,side:T.DoubleSide})
 const box=new T.BoxGeometry(),boulder=new T.IcosahedronGeometry(1,1),pole=new T.CylinderGeometry(.65,1,1,8)
 // Folded palm fronds with individual drooping leaflets, batched per reach.
 const bark=new T.MeshLambertMaterial({map:stone,color:0x77543b})
 const leafSkin=new T.MeshLambertMaterial({color:0x688445,side:T.DoubleSide,vertexColors:true})
 const frond=new T.BufferGeometry(),verts=[],colors=[]
 function blade(a,b,c,l){
  verts.push(...a,...b,...c)
  for(const q of [l,l*.82,l*1.14])colors.push(q,q,q*.83)
 }
 for(let i=0;i<14;i++){
  const t=i/14,stem=x=>[x,.46*x-.82*x*x,0],a=stem(t),b=stem(t+.076)
  for(let side of [-1,1]){
   const w=(.052+.138*Math.sin(t*3.2))*(.9+.11*Math.sin(i*42))
   const tip=[t+.13,a[1]-w*(1.13+.28*Math.cos(i*14)),side*w],rib=[t+.075,a[1]-.034,side*w*.53]
   blade(a,b,rib,.52+t*.45);blade(a,rib,tip,.58+t*.46);blade(b,rib,tip,.38+t*.49)
  }
 }
 frond.setAttribute('position',new T.Float32BufferAttribute(verts,3));frond.setAttribute('color',new T.Float32BufferAttribute(colors,3));frond.computeVertexNormals()
 const plants=Array.from({length:4},(_,k)=>{
  const g=new T.PlaneGeometry(1,1,10,8),{uv,position:p}=g.attributes
  for(let i=0;i<p.count;i++){
   const x=uv.getX(i),y=uv.getY(i)
   p.setZ(i,.29*Math.sin(x*3.14)*Math.sin(y*2.6)+.04*Math.sin(x*15+y*7))
   uv.setXY(i,.5*(k%2)+.009+.482*x,(k<2?.5:0)+.009+.482*y)
  }
  return g
 })
 const axis=d=>15*Math.sin(d*.034)+7*Math.sin(.061*d+.9)+1.4*Math.sin(d*.115)
 const width=d=>10.6+2.25*Math.sin(.071*d)+1.55*Math.cos(.038*d)+3.4*Math.max(0,Math.sin(.023*d-.8))**2
 const zone=d=>Math.floor((d+480)/60)%8
 let seed=102
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pieces=[],dummy=new T.Object3D()
 // Repeat after a long stretch, not at each bend. Keep a bounded set of draws.
 const relics=load('relics.png')
 const relief=new T.MeshBasicMaterial({map:relics,alphaTest:.48,side:T.DoubleSide})
 const props=Array.from({length:4},(_,k)=>{
  const g=new T.PlaneGeometry(1,1,30,24),{position:p,uv}=g.attributes
  for(let j=0;j<p.count;j++){
   const a=uv.getX(j),b=uv.getY(j)
   const mass=Math.sin(Math.PI*a)*Math.sin(Math.PI*b)
   p.setZ(j,k===1?.22*Math.sin(Math.PI*a)*(.9-.62*b):k===2?.12*mass:k===3?.11*Math.sin(a*18)*b:.19*mass)
   uv.setXY(j,.5*(k%2)+.003+a*.494,(k<2?.5:0)+.005+b*.49)
  }
  g.computeVertexNormals();return g
 })
 const bone=new T.MeshStandardMaterial({color:0xf2dcb6,map:load('hide.png'),bumpMap:stone,bumpScale:.12,roughness:.88,emissive:0x281f15})
 const cave=new T.MeshStandardMaterial({map:stone,bumpMap:stone,bumpScale:.25,roughness:.49,color:0x455a71,side:T.DoubleSide})
 const blue=new T.MeshBasicMaterial({color:0x78fff7}),indigo=new T.MeshBasicMaterial({color:0x578fff})
 const pearl=new T.IcosahedronGeometry(1,0),amber=new T.MeshBasicMaterial({color:0xff9437})
 const rib=Array.from({length:3},(_,j)=>{
  const path=new T.CatmullRomCurve3([new T.Vector3(0,-.1,0),new T.Vector3(-.09,.26,.06),new T.Vector3(.03,.63,.05),new T.Vector3(.36,.91,.03),new T.Vector3(.95,1.03,-.08)])
  const g=new T.TubeGeometry(path,24,.05,9,false),p=g.attributes.position
  for(let v=0;v<p.count;v++){
   const f=Math.floor(v/10)/24,c=path.getPointAt(f)
   const r=(1.16-.75*f+.33*Math.exp(-(((f-.16)/.08)**2)))*(.93+.075*Math.sin(13*v))
   p.setXYZ(v,c.x+(p.getX(v)-c.x)*r,c.y+(p.getY(v)-c.y)*r,c.z+(p.getZ(v)-c.z)*r*1.52)
  }
  if(j)g.setDrawRange(0,(j===1?14:19)*9*6)
  g.computeVertexNormals();return g
 })
 const lamps=[0,1,2].map(()=>{const l=new T.PointLight(0x28caff,0,16,1.4);world.add(l);return l})
 const crag=new T.IcosahedronGeometry(1,3)
 const cliff=crag.attributes.position
 for(let i=0;i<cliff.count;i++){
  const x=cliff.getX(i),y=cliff.getY(i),z=cliff.getZ(i)
  const k=1+.086*Math.sin(7*x+z)*Math.cos(5*y)+.059*Math.cos(z*17+y*3)+.028*Math.sin(41*y+x*11+z*21)
  cliff.setXYZ(i,x*k,y*k,z*k)
 }
 crag.computeVertexNormals()
 const haloCanvas=document.createElement('canvas');haloCanvas.width=haloCanvas.height=64
 const pen=haloCanvas.getContext('2d'),glow=pen.createRadialGradient(32,32,0,32,32,32)
 glow.addColorStop(0,'#91ffff');glow.addColorStop(.09,'#20cfff75');glow.addColorStop(.42,'#009aff26');glow.addColorStop(1,'#006eff00')
 pen.fillStyle=glow;pen.fillRect(0,0,64,64)
 const flare=new T.MeshBasicMaterial({map:new T.CanvasTexture(haloCanvas),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:.54,side:T.DoubleSide})
 const fleck=new T.PlaneGeometry()
 const wire=new T.MeshLambertMaterial({color:0x31211a})
 const drip=new T.ConeGeometry(1,1,8,4)
 const strake=new T.MeshLambertMaterial({map:oxide,color:0x985137,side:T.DoubleSide})
 function build(id){
  const reach=u.reach.value
  const group=new T.Group(),bins=new Map(),start=id*20,z=zone(start)
  const gorge=z===1||z===5,ruin=z===2||z===6
  seed=(id+600)*7381
  function add(g,m,x,y,d,w,h,depth,ry=0,rz=0,tint=1){
   const k=g.id+'_'+m.id
   if(!bins.has(k))bins.set(k,{g,m,items:[]})
   dummy.position.set(x,y,-d);dummy.scale.set(w,h,depth);dummy.rotation.set(0,ry,rz);dummy.updateMatrix()
   bins.get(k).items.push([dummy.matrix.clone(),tint])
  }
  for(const s of [-1,1]){
   if(reach===8){
    for(let j=0;j<16;j++){
     const d=start+j*1.25,x=axis(d)+s*(width(d)+rand()*2),h=5+rand()*9
     add(crag,cave,x+s*2,3,d,3.2,h,3.3,rand()*3,s*.22)
     add(drip,rock,x-s*1.6,1,d,1+rand(),h*.7,1.3,rand(),s*.34)
     if(j%5===0)add(crag,cave,x-s*2,.14,d,1.5,1.3,1.5,rand(),rand())
    }
    continue
   }
   if(reach===4){
    for(let j=0;j<5;j++){
     const d=start+j*4+rand(),edge=width(d)-.55,x=axis(d)+s*edge
     const h=8+3.1*Math.sin(d*.12)+rand()*1.7
     add(rib[rand()<.66?0:1+(j%2)],bone,x,0,d,-s*edge,h,8,rand()*.32-.16,s*(rand()-.5)*.23,.75+rand()*.68)
     for(let k=0;k<3;k++)add(boulder,bone,x+.34*s,.53,d+k*1.33,.93,.69,.85,rand(),rand(),.5+rand()*.53)
     for(let k=0;k<5;k++)add(pole,bank,x-s*rand()*.9,h*.4,d+rand(),.024,rand()*h*.52,.021,.3,.09)
    }
    if(id%3!==1&&s===(id%2?1:-1)){
     const d=start+12,x=axis(d)+s*(width(d)-.4)
     add(props[0],relief,x,2.65+rand()*1.15,d,-s*(7+rand()*2),7+rand(),8,-s*.62,s*(rand()-.22)*.62,.8)
    }
    for(let j=0;j<7;j++){
     const d=start+j*3
     add(crag,rock,axis(d)+s*(width(d)+5),4,d,4.8,10+rand()*13,5,rand(),.17*s)
    }
   }else if(reach===5){
    const lead=s===(id%2?1:-1),d=start+(lead?13:4),x=axis(d)+s*(width(d)+1.55)
    const height=lead?13.6:10.4
    add(props[lead?1:2],relief,x,lead?4.35:2.75,d,(lead?s:-s)*(lead?13.1:16.3),height,12,-s*(lead?.68:1.04),s*(rand()-.55)*.4,lead?.83:.67)
    for(let k=0;k<3;k++){
     const D=start+1.4+k*6.8,X=axis(D)+s*(width(D)-.38),h=2+rand()*4
     add(pole,iron,X,.55,D,.21,h,.19,.12,s*.21)
     add(box,iron,X,1.42,D,.32,.11,.33)
     if(k===1)add(pearl,amber,X-s*.23,1.57,D,.078,.11,.078)
    }
    if(lead){
     const D=start+3.2,X=axis(D)+s*width(D)
     add(pole,iron,X,4,D,.18,12,.22,.2,s*.32)
     add(box,strake,X-s*1.38,8,D,4.6,.17,.22,.27,s*.32)
     for(let j=0;j<4;j++)add(pole,wire,X-s*(1.1+j*.51),6.15,D,.016,3.7+rand(),.015,0,s*(.25-j*.087))
    }
   }else if(reach===6){
    for(let j=0;j<8;j++){
     const d=start+2.5*j,edge=width(d),x=axis(d)+s*edge
     const H=10+2*Math.sin(d*.156)
     add(crag,cave,x+s*2,3,d,3.1+rand(),7+rand()*4,3.4,rand()*4,(rand()-.5)*.66)
     add(crag,cave,axis(d)+s*edge*.48,H+3,d,edge*.68+2.4,4.2,4.4,rand()*.45)
     if(j%3===0)add(props[3],relief,axis(d)+s*edge*.56,H-.82,d,9,7+rand()*3,6,-s*.4,.11*s,.96)
     for(let k=0;k<8;k++){
      const X=x-s*(1.27+rand()*2.36),y=H-rand()*2
      add(drip,cave,X,y,d+rand()*2,.16+rand()*.6,2+rand()*5,.49,.13,Math.PI+.19*rand())
      add(drip,cave,x-s*1.73,0,d+rand()*2,.4,rand()*4,.39,.3,rand()*.26)
     }
     for(let k=0;k<30;k++){
      const v=rand(),X=x-s*(1.72+rand()*1.19),Y=k<15?.32+v*v*1.36:H-2.7+v*1.7
      const r=.016+rand()**3*.067
      if(k%6===0)add(fleck,flare,X-s*.07,Y,d-.14,2,2,1,-s*.77)
      add(pearl,k%4?blue:indigo,X,Y,d+rand()*2.4,r,r*(1+rand()*1.9),r,0,0,.43+rand()*1.9)
     }
    }
   }
   const coords=[],uv=[],indices=[]
   for(let i=0;i<=20;i++){
    const d=start+i,X=axis(d)+s*width(d)
    for(let j=0;j<5;j++){
     coords.push(X+s*[-.65,.4,3,10,25][j],[-.8,.43,1.4,6,19][j]+.34*Math.sin(d*.69+j),-d)
     uv.push(d*.19,j*.77)
     const k=i*5+j
     if(j&&i)indices.push(k-6,k-1,k,k-6,k,k-5)
    }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
   group.add(new T.Mesh(g,bank))
   if(reach===6)continue
   for(let j=0;j<(reach>=4?11:28);j++){
    const d=start+20*rand(),edge=axis(d)+s*width(d)
    const r=.28+rand()*1.18
    add(boulder,rock,edge+s*(rand()*2-.65),.08,d,r,r*(.4+rand()),r*1.4,rand()*3,rand()*.45,.4+rand()*.59)
    const size=2+rand()*4
    add(plants[2],leaves,edge+s*3.8,size*.36,d,size,size*.9,size,rand()*1.45-s*.6,rand()*.3-.15,.53+rand()*.52)
    if(j<12&&reach!==6){
     const h=7+rand()*15,offset=4+h*.19+rand()*9,kind=j%4===1?3:rand()<.53?0:1
     const x=edge+s*offset
     add(plants[kind],leaves,x,h*.48+offset*.15,d,h*.85,h,h*.7,rand()*1.3-.6,0,.48+rand()*.54)
     add(plants[kind],leaves,x,h*.48+offset*.15,d,h*.83,h,h*.7,1.5+rand()*.46,0,.58+rand()*.34)
    }
    if(reach<4&&gorge&&j<9)add(boulder,rock,edge+s*4,3,d,4.3,6+rand()*10,3.8,rand()*.27,.12*s,.63+rand()*.3)
    if(reach<4&&ruin&&j%6===0){
     const h=4+rand()*6
     add(box,rock,edge+s*.8,h*.42,d,2,h,2,.12,rand()*.23-.1)
     add(box,iron,edge+s*.8,h*.84,d,2.5,.47,2.6)
    }
   }
   for(let n=0;n<(reach>=4?1:4)&&reach!==6;n++){
    const d=start+(n+rand())*5,x=axis(d)+s*(width(d)+.85),h=3+rand()*8
    const lean=.08+rand()*.23,r=.26+rand()*.43
    add(pole,bark,x-s*h*lean*.5,h*.47,d,r,h*1.08,r,0,s*lean,.6+rand()*.55)
    for(let k=0;k<5;k++)add(pole,bark,x+Math.cos(k*2.51)*.61,.46,d+Math.sin(k*2.51)*.61,r*.65,2.32,r*.55,-k*2.51,.65)
    for(let k=0;k<11;k++){
     const L=1.85+rand()*2.3
     add(frond,leafSkin,x-s*h*lean,h*.98,d,L,L,L,k*2.4+rand()*.32,.83-k*.108,.43+rand()*.76)
    }
    for(let k=0;k<7;k++)add(frond,leafSkin,x,.49,d,1.8,1.8,2,k*2.4,.1+rand(),.42+rand()*.61)
   }
   if(reach<4&&(z===3||z===7))for(let j=0;j<7;j++){
    const d=start+j*2.8,x=axis(d)+s*(width(d)-1)
    add(pole,iron,x,3.3,d,.26,9,.34,.12,s*.19)
    add(plants[j%2],leaves,x+s*3,7.2,d,10+rand()*5,15,11,rand()*.8-.4,s*(.1+rand()*.24),.67)
    for(let v=0;v<4;v++)add(pole,bank,x-s*rand()*2,6,d+rand(),.026,5+rand()*6,.026,0,rand()*.1)
   }
  }
  if(id%4===1&&reach<4){
   const d=start+11,x=axis(d),span=width(d)+1.3,pier=span*.71
   for(let s of [-1,1]){
    for(let i=0;i<2;i++)add(box,iron,x+s*(pier-.42+i*.84),3.1,d,.18,9,.51)
    for(let i=0;i<9;i++)add(box,iron,x+s*pier,-.4+i*.94,d,.115,1.26,.17,0,i%2?.73:-.73)
    add(box,iron,x+(pier-1.3)*s,6.1,d,.29,3.2,.43,0,-s*.74)
    add(plants[2],leaves,x+s*(pier-.37),8.9,d-.35,5,4,4)
   }
   for(const y of [7,8.6])add(box,iron,x,y,d,span*2,.27,2.2)
   for(let i=-Math.floor(span/1.38);i<=Math.floor(span/1.38);i++)add(box,iron,x+i*1.38,7.8,d-.68,.21,2.22,.18,0,i%2?.73:-.73)
  }
  for(const {g,m,items} of bins.values()){
   const batch=new T.InstancedMesh(g,m,items.length)
   items.forEach(([matrix,tint],i)=>{batch.setMatrixAt(i,matrix);batch.setColorAt(i,new T.Color().setScalar(tint))})
   group.add(batch)
  }
  group.userData.reach=reach;world.add(group);return group
 }
 const target=new T.WebGLRenderTarget(256,384),sea=new T.PlaneGeometry(124,160,95,140)
 const water=new T.Mesh(sea,new T.ShaderMaterial({uniforms:{...u,mirrorMap:{value:target.texture},distanceM:{value:0}},
 vertexShader:`uniform float elapsed;varying vec3 wp;varying vec4 sc;
 void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;
 wp.y+=.027*sin(2.*wp.z+wp.x+elapsed*2.)+.019*cos(wp.x*4.-wp.z*3.+elapsed);
 sc=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position=sc;}`,
 fragmentShader:`uniform sampler2D mirrorMap; uniform float elapsed,night,distanceM,steer;varying vec4 sc;varying vec3 wp;
 float hash(vec2 p){return fract(sin(dot(mod(p,721.),vec2(31.71,57.31)))*43758.545);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 uv=sc.xy/sc.w*.5+.5;
 float t=elapsed,d=length(wp-cameraPosition);
 vec2 q=wp.xz*vec2(1.8,6.);
 float a=noise(q+vec2(t*.55,t*1.5)),b=noise(3.6*q-t*2.1),c=noise(q*.33+vec2(0,t));
 float rip=(a-.5)*.075+(b-.5)*.032+(c-.5)*.079;
 vec2 r=vec2(uv.x,1.-uv.y)+vec2(rip*.45,rip)*min(1.,9./d);
 vec3 reflected=texture2D(mirrorMap,clamp(r,.003,.997)).rgb;
 vec3 col=mix(vec3(.012,.054,.047)*(1.-.84*night),reflected,.53+.36*smoothstep(2.,23.,d));
 col+=vec3(.8,.97,1.)*pow(max(0.,a*.62+b*.38),15.)*(1.-night*.8);
 float edge=abs(uv.x-.5+steer*.06);
 float wake=1.-smoothstep(.008,.104,abs(edge-(.22+(.365-uv.y)*1.85)+.105*(a-.5)));
 col=mix(col,vec3(.72,.86,.86)*(1.-.56*night),wake*(1.-smoothstep(.29,.414,uv.y))*smoothstep(.28,.75,b+.25*c));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}))
 water.rotation.x=-Math.PI/2;world.add(water)
 const sprayCount=540,geo=new T.BufferGeometry(),pos=new T.Float32BufferAttribute(new Float32Array(sprayCount*3),3),life=new T.Float32BufferAttribute(new Float32Array(sprayCount),1)
 geo.setAttribute('position',pos);geo.setAttribute('life',life)
 const splash=new T.Points(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,
 vertexShader:`attribute float life; varying float alpha;void main(){alpha=life;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=1.+life*6.;}`,
 fragmentShader:`varying float alpha; uniform float night;void main(){vec2 p=gl_PointCoord-.5;float a=1.-smoothstep(.08,.5,length(p));gl_FragColor=vec4(vec3(.88,.96,1.)*(1.-night*.46),a*alpha*.83);}`}))
 splash.frustumCulled=false;world.add(splash)
 const drops=Array.from({length:sprayCount},()=>[rand(),rand(),rand(),rand()])
 const tiles=new Map()
 function draw(renderer,distance,cam,steer,blocked){
  const i=Math.floor(distance/20),t=u.elapsed.value,dark=u.night.value

  for(const [k,g] of tiles)if(k<i-1||k>i+5||g.userData.reach!==u.reach.value&&(k>=i+2||distance===0||u.reach.value===8)){
   world.remove(g);g.children.forEach(o=>o.isInstancedMesh?o.dispose():o.geometry.dispose());tiles.delete(k)
  }
  for(let k=i-1;k<=i+5;k++)if(!tiles.has(k))tiles.set(k,build(k))
  const stage=tiles.get(i).userData.reach
  world.background.copy(sky).lerp(dusk,dark);world.fog.color.copy(world.background).multiplyScalar(.87)
  leaves.color.setRGB(.84,.894,.85).lerp(new T.Color(.066,.139,.24),dark)
  ambient.intensity=1.38-dark*1.06;key.intensity=1.41-dark*1.22
  if(stage===4){world.background.setHex(0xc0b297);world.fog.color.setHex(0x877e6c);key.intensity=1.55}
  if(stage===5){world.background.setHex(0xe4b494);world.fog.color.setHex(0x89675a);key.intensity=1.25}
  if(stage===6){world.background.setHex(0x04132b);world.fog.color.setHex(0x093652);ambient.intensity=.72}
  if(stage===8){world.background.setHex(0x692f25);world.fog.color.setHex(0x54251d);ambient.intensity=.68;key.intensity=.54}
  world.fog.density=stage===6?.032:.022
  lamps.forEach((l,j)=>{
   const d=distance+5+10*j
   l.color.setHex(stage===8?0xff591b:j===1?0x666aff:0x24edff)
   l.position.set(axis(d)+(j===1?-1:1)*width(d)*.53,1.7,-d)
   l.intensity=stage===8?97+17*Math.sin(6*t+j):stage===6?52:0
  })
  eye.aspect=cam.aspect;eye.fov=cam.aspect<1?74:61;eye.updateProjectionMatrix()
  eye.position.set(axis(distance)+cam.position.x,1.48+cam.position.y*.83+.035*Math.sin(4*t),-distance)
  eye.lookAt(axis(distance+13),1.14+u.heave.value*.42,-distance-13);eye.rotateZ(cam.rotation.z*.88)
  reflection.copy(eye);reflection.position.y=-eye.position.y
  reflection.lookAt(axis(distance+13),-1.14-u.heave.value*.42,-distance-13);reflection.rotateZ(-cam.rotation.z*.76)
  water.position.set(0,0,-distance-38)
  water.visible=splash.visible=false
  renderer.setRenderTarget(target);renderer.render(world,reflection);renderer.setRenderTarget(null)
  water.visible=true;splash.visible=!blocked
  splash.position.copy(eye.position);splash.quaternion.copy(eye.quaternion)
  drops.forEach(([r,h,k,v],n)=>{
   const side=n%2?1:-1,age=(t*(2.3+k*.85)+r)%1,boost=1+.29*Math.abs(steer)+.54*u.burst.value
   const x=.58+.19*k+age*(.42+.48*v),y=-.89+age*(.98+h*h*1.62+.24*Math.sin(9*t+side))*boost-3.6*age*age
   pos.setXYZ(n,side*x,y,-3.35+age*2.85+k*.34)
   life.setX(n,(1-age)*(.39+.61*v))
  })
  pos.needsUpdate=life.needsUpdate=true
  renderer.render(world,eye)
 }
 return {draw,ready:Promise.all(pending)}
}
