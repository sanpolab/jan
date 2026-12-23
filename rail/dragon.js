// Coordinates are local to a bone, with the animal facing +Z.
// Static shells on the same bone are batched; the jaw, neck, limbs and wings
// remain independent so the same surfaces drive lighting, picking and motion.
function anatomy(T,hide){
 const {sin,cos,PI,abs,max,min,pow}=Math,V=T.Vector3,tau=PI*2
 let seed=381
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const group=(p,x=0,y=0,z=0)=>{let a=new T.Bone();p.add(a);a.position.set(x,y,z);return a}
 const materials=[]
 function surface(color,roughness,texture=true,emissive=0){
  const m=new T.MeshStandardMaterial({color,roughness,vertexColors:true,side:T.DoubleSide,emissive})
  if(texture)Object.assign(m,{map:hide,bumpMap:hide,bumpScale:.023,roughnessMap:hide,emissiveMap:hide})
  if(texture)m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=clamp(.67*roughness-.42*roughnessFactor,.29,.8);`)
  }
  materials.push(m);return m
 }
 const skin=surface(0xa8b4bd,.96,true,0x514945),plate=surface(0x889398,.81,true,0x444249)
 const horn=surface(0xd4b993,.83,true,0x584435),belly=surface(0x948078,.98,true,0x39302a)
 const wing=surface(0x774338,.94,true,0x401e18),gum=surface(0x8a4844,.5,true,0x190406)
 const tooth=surface(0xc3a17c,.44,false,0x150905),black=surface(0x0b0706,.48,false)
 const iris=surface(0xff8d19,.19,false,0xff8104),fire=surface(0x4f0c03,.76,false,0x691000)
 const mouth=surface(0x351113,.61,true,0x0e0202),tongue=surface(0x943f42,.53,true,0x200402)
 const parts=new Map(),meshes=[]
 function add(parent,mat,weak=false){
  let m=parts.get(parent);if(!m)parts.set(parent,m=new Map())
  const key=mat.id*2+Number(weak)
  if(!m.has(key))m.set(key,{mat,weak,p:[],c:[],uv:[],idx:[]})
  return m.get(key)
 }
 function grid(parent,mat,w,h,fn,weak=false){
  const {p,c,uv,idx}=add(parent,mat,weak),o=p.length/3
  for(let i=0;i<=h;i++)for(let j=0;j<=w;j++){
   const u=j/w,v=i/h,[x,y,z,f=1,U=u,Y=v]=fn(u,v)
   p.push(x,y,z);c.push(f,f,f);uv.push(U,Y)
   if(i<h&&j<w){const k=o+i*(w+1)+j;idx.push(k,k+1,k+w+1,k+1,k+w+2,k+w+1)}
  }
 }
 // Sweep elliptical sections along any curved axis. Parallel transport
 // keeps the seam on the underside even for recurved horn tips.
 function sweep(parent,mat,path,facets=14,steps=12,rough=.035,weak=false,flutes=7){
  const curve=new T.CatmullRomCurve3(path.map(p=>new V(...p.slice(0,3))))
  const frames=curve.computeFrenetFrames(steps,false),length=curve.getLength(),offset=random(),freq=6+random()*6
  const sections=[]
  for(let i=0;i<=steps;i++){
   const v=i/steps,k=v*(path.length-1),n=min(path.length-2,Math.floor(k)),t=k-n
   let r=path[n][3]*(1-t)+path[n+1][3]*t
   sections.push([curve.getPoint(v),frames.normals[i],frames.binormals[i],r])
  }
  grid(parent,mat,facets,steps,(u,v)=>{
   const [pt,N,B,r]=sections[Math.round(v*steps)],a=tau*u
   const ring=sin(v*tau*freq+sin(a*3)),gain=1+rough*(.5*ring+sin(a*flutes+.6*sin(v*6))+.32*cos(11*a+v*32))
   const d=N.clone().multiplyScalar(cos(a)).addScaledVector(B,sin(a))
   const pos=pt.clone().addScaledVector(d,r*gain)
   const shade=(mat===tooth||mat===horn?.44+.61*v:1)*(.92+.1*d.y+rough*ring)
   return [...pos.toArray(),shade,u+offset,v*length/140]
  },weak)
 }
 function ell(parent,mat,x,y,z,w,h,d,rz=0,rough=.038,n=18,weak=false){
  const seed=random()*10
  grid(parent,mat,n,Math.max(8,n>>1),(u,v)=>{
   const a=tau*u,b=(v-.5)*PI,cb=cos(b),f=1+rough*cb*(sin(6*a+seed+3*b)+.57*cos(11*b-2*a)+.34*sin(a*13+b*16))
   const X=w*sin(a)*cb*f,Y=h*sin(b)*f
   return [x+X*cos(rz)-Y*sin(rz),y+X*sin(rz)+Y*cos(rz),z+d*cos(a)*cb*f,.88+.13*sin(b)+.07*cos(a),seed+u*max(.38,4*w/145),v*max(.36,h/55)]
  },weak)
 }
 function spur(parent,mat,x,y,z,dx,dy,dz,r){
  sweep(parent,mat,[[x,y,z,r],[x+dx*.54,y+dy*.58,z+dz*.33,r*.61],[x+dx,y+dy,z+dz,.06]],9,6,.058)
 }
 // Closed armour with a raised central keel. Separate strips retain hard
 // edges between faces. The front bevel rolls over a narrow exposed rim.
 function scute(b,m,outline,depth=8,rise=12){
  const sum=outline.reduce((v,p)=>v.add(new V(...p)),new V()).multiplyScalar(1/outline.length)
  const ridge=sum.clone();ridge.z+=rise
  const rear=sum.clone();rear.z-=depth
  for(let i=0;i<outline.length;i++){
   const a=new V(...outline[i]),c=new V(...outline[(i+1)%outline.length])
   grid(b,m,3,4,(u,v)=>{
    const p=a.clone().lerp(c,u)
    if(v===0)p.copy(rear)
    else if(v===.25)p.z-=depth
    else if(v===.75){p.lerp(sum,.12);p.z+=rise*.34}
    else if(v===1)p.copy(ridge)
    return [p.x,p.y,p.z,.48+v*.61,(p.x+p.z*.36)/110,(p.y+p.z*.27)/110]
   })
  }
 }
 function bake(head,face){
 for(const [parent,map] of parts)for(const {mat,weak,p,c,uv,idx} of map.values()){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
  g.computeVertexNormals();g.computeBoundingSphere()
  let finish=mat
  if(parent===head&&face&&(mat===skin||mat===plate)){
   finish=mat.clone();materials.push(finish)
   finish.onBeforeCompile=shader=>{
    mat.onBeforeCompile(shader)
    shader.uniforms.portrait={value:face}
    shader.vertexShader='varying vec3 skullPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nskullPoint=position;')
    shader.fragmentShader='uniform sampler2D portrait;varying vec3 skullPoint;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec3 q=skullPoint;
    vec2 st=vec2(205.+q.x*.94,147.-q.y*1.01-.035*(150.-q.z));
    vec3 original=texture2D(portrait,vec2(st.x,400.-st.y)/400.).rgb;
    float mask=smoothstep(0.,54.,q.z)*smoothstep(-1.,11.,q.y)*(1.-smoothstep(79.,103.,abs(q.x)));
    diffuseColor.rgb=mix(diffuseColor.rgb,original*(.92+diffuseColor.rgb*2.),.48*mask);`)
   }
  }
  const m=new T.Mesh(g,finish);m.userData.solid=true;m.userData.weak=weak
  m.name=mat===fire?'throat':mat===iris?'eyes':'scale'
  if(parent.userData.axial)m.scale.x=.67
  parent.add(m);meshes.push(m)
 }
 parts.clear()
 }
 function free(){meshes.forEach(m=>m.geometry.dispose());materials.forEach(m=>m.dispose())}
 return {group,surface,scute,ell,grid,spur,sweep,random,skin,plate,horn,belly,wing,gum,tooth,black,iris,fire,mouth,tongue,bake,free}
}
function buildAshDragon(T,root,hide,face){
 const {sin,cos,PI,abs,max,min,pow}=Math,V=T.Vector3,tau=PI*2
 const {group,surface,ell,grid,spur,sweep,random,skin,plate,horn,belly,wing,gum,tooth,black,iris,fire,mouth,tongue,bake,free}=anatomy(T,hide)
 skin.color.setHex(0x262730);plate.color.setHex(0x232836);horn.color.setHex(0x383239)
 belly.color.setHex(0x831c16);wing.color.setHex(0x981d17);wing.emissive.setHex(0x670d07)
 skin.emissive.setHex(0x050507);plate.emissive.setHex(0x060709);horn.emissive.setHex(0x0b0705)
 skin.roughness=.93;horn.roughness=.66;plate.roughness=.57;plate.metalness=.27;plate.bumpScale=.035
 belly.roughness=1;belly.emissive.setHex(0x300803)
 const pelvis=group(root,0,-65,-113),chest=group(pelvis,0,28,139),neck=group(chest,0,18,42),mid=group(neck,0,0,97),nape=group(mid,0,0,92),head=group(nape,0,0,82)
 head.scale.set(.64,.78,1.14)
 for(const b of [pelvis,chest,neck,mid,nape])b.userData.axial=true
 const mandible=group(head,0,0,20)
 sweep(pelvis,skin,[[0,0,-177,33],[0,0,-90,55],[0,1,-28,43],[0,14,46,41],[0,28,116,60]],34,32)
 sweep(chest,skin,[[0,-6,-88,47],[0,-4,-42,61],[0,0,0,71],[0,8,45,62],[0,15,72,49]],40,34)
 for(let j=0;j<9;j++)ell(chest,belly,0,-55+j*10,43+23*sin(j*.34),42,10,13,0,.045,18)
 for(const [i,b] of [neck,mid,nape].entries()){
  let r=35-i*4
  sweep(b,skin,[[0,0,-22,r*.8],[0,0,0,r],[0,0,54,r-4],[0,0,90,r-5],[0,0,102,r*.78]],28,22)
  // Shingled lateral scales follow each cervical joint.
  for(let j=0;j<6;j++)for(let k=0;k<10;k++){
   const a=(k+.5*(j%2))*tau/10
   grid(b,plate,6,6,(u,v)=>{
    const phi=a+(u-.5)*.79*(.96-v*v*.91)
    const radius=r-1-j*.85+v*6+3*sin(PI*u)*sin(v*PI)
    return [radius*cos(phi),radius*sin(phi),j*15+18-v*26,.37+.58*v+.15*sin(u*PI),u*.28,v*.46]
   })
  }
  for(let j=0;j<4;j++){
   ell(b,belly,0,-r+8+j,23*j,20,8,16,0,.06,16)


  }
 }

 // Front-to-back skull rings. Brow, orbital sockets, cheeks and nostrils
 // are modelled independently of the colour texture.
 function skull(parent,mat,rows){
  grid(parent,mat,52,(rows.length-1)*4,(u,v)=>{
   const k=v*(rows.length-1),n=min(rows.length-2,Math.floor(k)),t=k-n
   const [z,w,bottom,top]=rows[n].map((a,i)=>a+(rows[n+1][i]-a)*t)
   const a=u*tau,xx=sin(a),yy=-cos(a),F=1+.022*sin(13*a+v*11)+.018*cos(19*a-v*15)
   const shaped=q=>Math.sign(q)*pow(abs(q),.89)
   return [w*shaped(xx)*F,(bottom+top)*.5+shaped(yy)*(top-bottom)*.5*F,z,.82+.17*yy+.08*sin(v*21+xx*4),u*2.3,v*1.4]
  })
 }
 skull(head,skin,[[-67,1,26,28],[-52,56,-11,68],[-22,79,-20,90],[14,83,-14,91],[41,76,-7,76],[62,65,0,63],[84,51,1,61],[108,47,4,53],[130,46,4,50],[145,40,4,46],[152,26,8,39],[155,.1,22,23]])
 skull(mandible,skin,[[-32,1,-12,-11],[-15,65,-31,0],[11,67,-35,-1],[46,55,-33,0],[89,46,-30,1],[116,39,-26,2],[127,26,-19,-1],[133,1,-9,-8]])
 ell(head,mouth,0,-12,48,58,49,28,0,.08,32,true)
 ell(head,fire,0,-17,81,29,25,9,0,.08,28,true)
 ell(mandible,gum,0,0,65,44,8,60,0,.028,26,true)
 ell(mandible,tongue,0,6,61,25,7,56,0,.12,32,true)
 ell(head,gum,0,6,105,46,10,47,0,.03,24,true)
 for(let s of [-1,1]){
  // zygomatic arch, undercut upper lid and projecting nose
  ell(head,plate,s*60,14,43,24,24,47,s*.31,.063,28)
  ell(head,skin,s*26,26,132,22,23,22,s*.27,.065,30)
  grid(head,skin,30,12,(u,v)=>{
   let a=tau*u,r=6+8*v
   return [s*(23+r*cos(a)+2*sin(a)),30+r*1.19*sin(a),154+6*sin(v*PI)-6*v+sin(a*5),.26+v,1+u*.45,v*.22]
  })
  ell(head,black,s*23,30,154,7.7,10,2,-s*.21,.09,20,true)
  ell(head,black,s*49,51,82,17,12,10,s*.31,.09,24,true)
  ell(head,iris,s*47,50,91,6,5,4,s*.33,0,20,true)
  ell(head,black,s*47,50,94.7,1.6,4.7,1,0,0,14,true)
  sweep(head,plate,[[s*21,61,95,8],[s*40,60,91,9],[s*68,80,57,18],[s*101,104,5,1]],24,23,.093)
  sweep(head,skin,[[s*31,45,93,3],[s*53,41,88,5],[s*73,47,58,7],[s*92,46,22,.2]],14,14,.066)
  for(let j=0;j<4;j++){
   const x=s*(51+j*9),y=40-j*4
   sweep(head,plate,[[x,y,73-j*6,5],[x+s*15,y-6,57-j*7,5],[x+s*21,y-15,40-j*7,.1]],10,7,.12)
  }
  for(let j=0;j<6;j++){
   const x=s*(37+j*3),z=142-j*11
   ell(head,gum,x,3,z,7,6+random()*4,9,s*.3,.14,13)
   ell(mandible,gum,x*.87,0,z-23,6,7,9,s*.3,.13,13)
  }
  sweep(head,horn,[[s*54,55,-4,26],[s*103,76,-49,21],[s*126,97,-111,15],[s*131,136,-164,9],[s*111,177,-206,.1]],24,42,.044,false,9)
  for(let j=0;j<10;j++){
   const v=j/9,x=s*(50-14*v),z=51+86*v
   const len=j===8?48+7*s:j===6?31:7+random()*15
   sweep(head,tooth,[[x,11,z,j===8?10:6],[x,3,z+2,j===8?7.6:4.2],[x+s*1.5,-len*.59,z+5,j===8?4.8:2.6],[x-s*5,-len,z-1,.12]],11,10,.04,false,5)
   sweep(mandible,tooth,[[x*.92,-3,z-21,5],[x*.89,6,z-20,3.5],[x*.85,j===8?32:7+random()*9,z-24,.1]],9,7,.026)
  }
  for(let j=0;j<4;j++){
   const x=s*(5+9*j)
   spur(head,tooth,x,7,148-j,-s*2,-10-random()*12,-2,4.7)
   spur(mandible,tooth,x,-2,121-j,0,11+random()*5,-4,4)
  }
  for(let j=0;j<7;j++){
   const x=s*(46+j*2)
   sweep(head,skin,[[x,5,93-j*9,5],[x+s*6,-14,84-j*8,4],[x+s*7,-29,71-j*7,1]],8,6,.07)
   spur(mandible,plate,s*42,-15,100-j*12,s*13,-22,-18,8)
  }
  for(let i=0;i<12;i++){
   const z=21+i*8
   ell(head,plate,s*(13+sin(i)*3),89-i*3.6,z,14,6,14,s*.22,.075,12)
  }
 }
 for(let j=0;j<7;j++){
  let z=38+j*14,y=81-5.3*j
  sweep(head,plate,[[-32,y-7,z-10,1],[-17,y-1,z,5],[0,y+7,z+5,7],[17,y-1,z,5],[32,y-7,z-10,1]],12,18,.086)
 }
 const moss=surface(0x45442b,.84,true),wet=surface(0x855e43,.18,false)
 const drool=group(mandible,0,-13,117),lichen=group(head,0,81,-39)
 for(let j=0;j<6;j++){
  grid(head,mouth,36,8,(u,v)=>{
   const a=u*tau,r=19+j*3.1+2*sin(3*a+j*.2)+2*cos(v*tau)
   return [r*cos(a),-15+r*.92*sin(a),76+4*j+2*sin(v*tau)+2*cos(5*a+j*.2),.52+v*.6,u,v]
  },true)
 }
 for(let s of [-1,1]){
  for(let j=0;j<9;j++){
   let x=s*(90+random()*50),z=8+random()*11,L=36+random()*90
   sweep(lichen,moss,[[x,6,z,2.6],[x+s*3,-L*.42,z+3,1.9],[x-2,-L*.8,z+5,1.1],[x,-L,z,.14]],6,10,.21)
  }
  for(let j=0;j<4;j++){
   let x=s*(6+random()*27),z=-random()*11,L=9+random()*32
   sweep(drool,wet,[[x,8,z,1.5],[x,-L*.4,z,.54],[x+1,-L,z+1,.39]],6,7,.05)
   ell(drool,wet,x+1,-L,z+1,1,2,1,0,.02,8)
  }
  for(let j=0;j<5;j++){
   let x=s*(2+j*4)
   sweep(mandible,tongue,[[x,7,21,2],[x,12-j,54,2],[x*.82,11-j,86,1.9],[x*.4,8,110,1]],8,14,.19,true)
  }
 }
 const edgeSteel=surface(0x716963,.51,false,0x161418)
 edgeSteel.metalness=.38
 const wings=[],legs=[],tail=[]
 for(const s of [-1,1]){
  // The pectoral insertion leads directly into the wing humerus.
  sweep(chest,skin,[[s*8,-41,24,23],[s*38,-24,15,46],[s*69,5,-8,35],[s*56,23,-42,18]],24,20)
  for(let j=0;j<3;j++)sweep(chest,plate,[[s*4,-58+18*j,31,6],[s*41,-49+j*18,46,13],[s*81,-22+j*17,12,9],[s*92,1+j*16,-29,.2]],14,16)
  const hip=group(pelvis,s*39,0,-89),heel=group(hip,0,-98,58),foot=group(heel,0,-79,-62)
  hip.scale.set(.83,1,.94)
  legs.push({s,hip,heel,foot})
  sweep(hip,skin,[[0,32,-8,12],[s*15,2,0,48],[s*12,-49,39,39],[0,-98,58,24]],22,19,.05)
  ell(heel,plate,0,0,0,25,27,28)
  sweep(heel,skin,[[0,0,0,29],[0,-42,-47,23],[0,-79,-62,13]],18,15)
  ell(foot,skin,0,-8,22,40,25,59)
  for(const paw of [foot])for(let j=0;j<4;j++){
   const X=(j-1.5)*21,z=21+9*sin(j*1.06),len=32+20*sin(j*1.07)
   sweep(paw,skin,[[X*.78,0,z-16,15],[X,1,z,14],[X*1.18,-5,z+21,11]],13,10,.067)
   sweep(paw,horn,[[X*1.12,-4,z+14,12],[X*1.18,-8,z+32,9],[X*1.22,-20,z+len,6],[X*1.13,-44,z+len+6,.1]],15,13,.046)
  }
  const base=group(chest,s*53,9,0),elbow=group(base,s*88,-56,-85),fan=group(elbow,s*44,-133,187)
  wings.push({s,base,elbow,fan})
  sweep(base,skin,[[0,0,0,34],[s*47,-13,-35,37],[s*88,-56,-85,20]],22,17)
  sweep(elbow,plate,[[0,0,0,20],[s*25,-48,46,25],[s*35,-95,118,16],[s*44,-133,187,14]],20,17)
  ell(fan,plate,0,-4,2,24,17,26)
  for(let j=-1;j<=1;j++)sweep(fan,horn,[[j*11,1,8,9],[j*17,-7,31,8],[j*21,-19,45,5],[j*22,-33,42,.1]],10,10)
  grid(elbow,wing,12,12,(u,v)=>{
   const arch=sin(u*PI)*sin(v*PI)
   return [s*(44*u-82*v*(1-u)),-133*u+v*(26+24*u)+arch*8,187*u-111*v, .54+.21*arch,u,v]
  })
  const rays=[[0,0,0],[291,386,-83],[222,324,-208],[131,294,-290],[22,256,-370],[-74,201,-348],[-140,142,-246]]
  for(let j=1;j<rays.length;j++){
   const [x,y,z]=rays[j]
   sweep(fan,plate,Array.from({length:11},(_,k)=>{
    const v=k/10
    return [s*x*v*(1+.32*(1-v)),y*v*(1.12-.12*v),z*v*(.8+.2*v),(j===1?19:10)*(1-v)+.6]
   }),10,16)
   if(j===1)continue
   grid(fan,wing,32,22,(u,v)=>{
    const [X,Y,Z]=rays[j-1].map((a,k)=>a*(1-u)+rays[j][k]*u)
    const fold=sin(PI*u),edge=v-(.17+.014*sin(u*41+j*1.7)+.009*cos(75*u)+.23*pow(max(0,cos(9*u+2*j+s)),16.))*fold*v**4
    return [s*X*edge*(1+.32*(1-edge)),Y*edge*(1.12-.12*edge),Z*edge*(.8+.2*edge)+fold*(4+26*sin(PI*edge)+1.7*sin(23*u+edge*3)),.53+.49*fold+.17*cos(41*u+sin(v*7)),u,2*v]
   })
  }
 }
 let prev=pelvis
 for(let j=0;j<11;j++){
  const part=group(prev,0,j?-1:-12,j?-52:-167),r=31*(1-j/11)
  sweep(part,skin,[[0,0,9,r+3],[0,0,-16,r],[0,0,-59,max(.3,r-2)]],14,7)
  if(j===10){
   sweep(part,plate,[[0,0,0,10],[0,5,-51,19],[0,19,-101,10],[0,53,-146,.2]],8,14)
   for(let s of [-1,1])grid(part,edgeSteel,6,22,(u,v)=>{
    const w=pow(sin(PI*v),.81)*(1.24-.75*v)
    return [s*13*(1-abs(u*2-1))*w,119*v*v+(u-.5)*93*w,-211*v,.45+.47*abs(u*2-1),u,v]
   })
  }
  tail.push(part);prev=part
 }
 bake(head,null)
 const light=new T.PointLight(0xff671d,0,5,1.6);head.add(light);light.position.set(0,-18,88)
 return {head,pose(t,dir,flame,heat,coil,follow,stagger,lift,sweep,hit,emerge,bite=false,snap=0,release=0){
  const wind=flame?0:coil,slash=flame?0:follow
  const inhale=sin(t*2.5),weight=dir*(.45*wind-(bite?.08:.56)*slash)
  pelvis.rotation.set(.06*inhale,.11*sin(t*1.3)+weight*.33,-weight*.12)
  chest.rotation.set(.05*sin(t*2.5-.5)-.14*heat+.13*stagger,weight*.34,.09*dir*wind-.16*dir*slash)
  const load=bite?coil:0,drive=bite?follow:0
  const base=-.97-.82*load+.86*drive+.18*stagger+.08*sin(t*2.7)
  const bend=1.61-.16*load-1.55*drive+.1*sin(t*2.7-.8)
  const tip=-.69+1.26*load+.76*drive-.09*sin(t*2.7-1.5)
  neck.rotation.set(base,.14*sin(t*1.8)+dir*.37*load,-.12*weight)
  mid.rotation.set(bend,-.17*sin(t*1.8-.7)-dir*.39*load,.09*sin(t*2))
  nape.rotation.set(tip,.12*sin(t*1.8-1.4),-.09*sin(t*2-.5))
  head.rotation.set(.29-base-bend-tip+.17*heat+.11*hit-.19*load-.21*drive+.16*snap,-.38*weight-.12*sin(t*1.5)-dir*.12*drive,.19*dir*load+.12*dir*release+.04*sin(t*3))
  mandible.rotation.x=bite?max(.035,.65+.13*inhale+.4*load+.72*drive-1.09*snap+.2*release):.18+.072*inhale+.67*heat+.27*wind+.18*emerge-.18*stagger
  drool.rotation.set(-mandible.rotation.x-.11+.13*sin(t*5),0,.15*sin(t*3))
  lichen.rotation.set(-head.rotation.x+.12*sin(t*3),0,.11*sin(t*2)+.15*weight)
  fire.emissive.setRGB(1.35+.83*heat,.17+.115*heat,.004)
  light.intensity=.28+heat*6
  for(const {s,base,elbow,fan} of wings){
   const cut=s===dir?lift:0,raise=(s===-1?.52:0)*(1-drive)+cut*.43
   base.rotation.set(-.24*raise+.07*drive,s*(.15*raise-.53*cut*sweep),s*(.83*raise-.12*drive))
   elbow.rotation.set(-.26*raise+.1*drive,-s*.23*raise,s*.1*raise)
   fan.rotation.set(.21*raise+.08*heat,s*(.11+.04*inhale-.42*cut*sweep),-s*(.74*raise+.12*drive))
  }
  for(const {s,hip,heel,foot} of legs){
   hip.rotation.z=s*.18;hip.rotation.x=-.11+s*.27+.07*s*sin(t*2)+.21*wind
   heel.rotation.x=-.3*wind+.18*s*cos(t*2)
   foot.rotation.x=.2*sin(t*2+s)
  }
  tail.forEach((b,j)=>{b.rotation.y=(j<5?-.301:-.012)+.064*sin(t*2-j*.45)-.12*weight;b.rotation.x=.061*cos(t*2-j*.48)+.036})
 },free(){free();light.dispose()}}
}
