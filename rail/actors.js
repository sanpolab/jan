function actorRig(T,paint){
 let hornetParts
 function sculpt(tex){
 const detail=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0x766b60,bumpMap:tex,bumpScale:.008,roughness:.74,metalness:0,side:T.DoubleSide})
 const lens=detail.clone();lens.roughness=.42;lens.emissive.setHex(0xb56752)
 const film=detail.clone();film.transparent=true;film.opacity=.82;film.alphaTest=.18;film.depthWrite=false
 const ellipse=(cx,cy,rx,ry)=>{
 const g=new T.SphereGeometry(1,32,20),{position:p,uv}=g.attributes
 for(let k=0;k<p.count;k++)uv.setXY(k,(cx+rx*p.getX(k))/1536,1-(cy-ry*p.getY(k))/1024)
 return g
 }
 const lensGeo=ellipse(884,177,37,70)
 const wings=[0,1].map(j=>{
 const g=new T.PlaneGeometry(1,1,44,14),{position:p,uv}=g.attributes
 for(let i=0;i<p.count;i++){
 const u=uv.getX(i),v=uv.getY(i),t=Math.sin(u*Math.PI)**.62
 const x=1024+u*(j?467:492)
 const y=j?248+u*68-(v-.5)*123*t:211-157*u-(v-.5)*134*t
 uv.setXY(i,x/1536,1-y/1024)
 p.setXYZ(i,u*(j?1.24:1.45),j?-.26*u+(v-.5)*t*.29:.47*u+(v-.5)*t*.36,.15*t-.2*u*u+.05*v)
 }
 g.computeVertexNormals();return g
 })
 function tapered(points,radii,patch){
 const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
 const g=new T.TubeGeometry(curve,24,1,10,false),p=g.attributes.position
 for(let i=0;i<p.count;i++){
 const t=Math.floor(i/11)/24,c=curve.getPointAt(t),k=t*(radii.length-1),r=T.MathUtils.lerp(radii[Math.floor(k)],radii[Math.ceil(k)],k%1)
 p.setXYZ(i,c.x+(p.getX(i)-c.x)*r,c.y+(p.getY(i)-c.y)*r,c.z+(p.getZ(i)-c.z)*r)
 const [x,y,dx,dy,w]=patch
 g.attributes.uv.setXY(i,(x+dx*t+w*Math.cos(i%11*.62832))/1536,1-(y+dy*t)/1024)
 }
 g.computeVertexNormals();return g
 }
 const spur=tapered([[0,0,0],[.065,-.041,.01],[.104,-.091,.02]],[.018,.011,.001],[844,302,0,47,8])
 // Periodic pigment field. Coarse lichen islands, bark fibres, wax and cuticle pits.
 const n=512,bytes=new Uint8Array(n*n*4)
 let seed=4913
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function field(w,h){
  const a=Float32Array.from({length:w*h},rand)
  const at=(x,y)=>a[(x%w)+w*(y%h)]
  return (u,v)=>{
   const x=Math.floor(u*w),y=Math.floor(v*h),p=u*w-x,q=v*h-y
   return (1-q)*((1-p)*at(x,y)+p*at(x+1,y))+q*((1-p)*at(x,y+1)+p*at(x+1,y+1))
  }
 }
 const patches=field(6,8),grain=field(73,17),moss=field(23,32),pits=field(183,219)
 const relief=new Float32Array(n*n),normalBytes=new Uint8Array(bytes.length)
 const bark=field(31,6),fleck=field(94,101),wash=field(12,16)
 function dent(x,y){
  const u=x*36,v=y*26,a=Math.floor(u),b=Math.floor(v)
  const r=Math.hypot(u-a-.22-.56*fleck(a/36,b/26),v-b-.24-.52*moss(a/36,b/26))
  return Math.exp(-r*r*52)*(.25+wash(a/36,b/26))
 }
 for(let i=0;i<n*n;i++){
  const x=i%n/n,y=Math.floor(i/n)/n,a=patches(x,y),b=moss(x,y),c=grain(x+.028*b,y),d=pits(x,y)
  const p=dent(x,y),s=bark(x+.012*a,y),speck=fleck(x,y),dust=rand()
  const fold=Math.pow(.5+.5*Math.cos((y+.021*s+.034*a)*119),12)
  const scrape=Math.pow(.5+.5*Math.cos(878*x+7*s+3*a),9)*c
  const l=.43*a+.27*b+.14*s+.09*c+.07*d
  const hue=l>.64?[164,157,97]:l>.51?[91,99,48]:l>.38?[52,50,29]:[33,23,16]
  const light=(.42+.52*c+.29*speck+.34*dust+.32*scrape)*(1-.73*p)*(1-.33*fold)
  for(let k=0;k<3;k++)bytes[i*4+k]=Math.min(255,hue[k]*light+(speck>.79?48:0))
  bytes[i*4+3]=255
  relief[i]=.28*s+.11*c+.13*speck+.06*d+.024*dust-.22*p-.07*fold+.055*scrape
 }
 for(let i=0;i<n*n;i++){
  const x=i%n,y=i-x
  const dx=(relief[y+(x+n-1)%n]-relief[y+(x+1)%n])*4
  const dy=(relief[(i+n*n-n)%(n*n)]-relief[(i+n)%(n*n)])*4
  const scale=127/Math.hypot(dx,dy,1)
  normalBytes.set([128+scale*dx,128+scale*dy,128+scale,255],i*4)
 }
 function tile(data,color){
  const tex=new T.DataTexture(data,n,n)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  if(color)tex.colorSpace=T.SRGBColorSpace
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.anisotropy=4;tex.needsUpdate=true
  return tex
 }
 const cuticle=tile(bytes,true),pores=tile(normalBytes,false)
 detail.map=detail.emissiveMap=cuticle
 detail.bumpMap=null;detail.normalMap=pores;detail.normalScale.set(1.12,1.12)
 detail.roughness=.84;detail.metalness=0;detail.emissive.setHex(0x6c6755)
 detail.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   vec3 bark=texture2D(map,vMapUv,-.75).rgb;
   vec3 mottling=texture2D(map,vMapUv*vec2(.49,.29)+.32).rgb;
   diffuseColor.rgb*=bark*(.64+2.45*mottling.g);
  `).replace('#include <roughnessmap_fragment>',`
    float roughnessFactor=clamp(.52+1.43*bark.g+.58*mottling.r,.52,.96);
  `).replace('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;',`
    vec3 outgoingLight=totalDiffuse+totalEmissiveRadiance+totalSpecular*(.12+.52*bark.g);
  `)
 }
 const feeler=tapered([[0,0,0],[.09,.24,-.04],[.27,.54,-.11],[.55,.78,-.16],[.88,.81,-.21],[1.07,.62,-.24]],[.028,.018,.012,.009,.006,.001],[844,302,0,47,8])
 const palp=tapered([[0,0,0],[.06,-.24,.16],[.16,-.46,.21],[.11,-.69,.25],[.02,-.9,.33]],[.035,.024,.012,.008,.001],[844,302,0,47,8])
 lens.emissiveMap=null;lens.emissive.setHex(0xb3480c);lens.color.setHex(0x995712)
 lens.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   vec2 h=vMapUv*vec2(538.,359.);
   h.x+=.5*mod(floor(h.y),2.);
   float facet=1.-smoothstep(.24,.54,length(fract(h)-.5));
   totalEmissiveRadiance*=.38+facet*1.52;
  `)
 }
 for(const wing of wings){
  const coords=[]
  for(let i=0;i<wing.attributes.position.count;i++)coords.push((i%45)/44,Math.floor(i/45)/14)
  wing.setAttribute('spanUV',new T.Float32BufferAttribute(coords,2))
 }
 film.alphaTest=0;film.emissiveMap=null;film.opacity=.91
 film.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 spanUV;varying vec2 veil;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nveil=spanUV;')
  shader.fragmentShader='varying vec2 veil;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   float x=veil.x,y=veil.y;
   float tilt=abs(dot(normal,normalize(vViewPosition)));
   float fringe=1.-smoothstep(.008,.055,min(y,1.-y));
   float ribs=1.-smoothstep(.006,.026,abs(y-.46-.19*sin(3.9*x)));
   float veins=pow(abs(cos(22.*x+4.*sin(y*3.+x*2.))),48.)*smoothstep(.1,.95,x);
   float shine=.5+.5*sin(x*5.6+tilt*6.+y*1.8);
   vec3 iridescence=mix(vec3(.058,.035,.013),vec3(.24,.188,.071),shine);
   float cells=diffuseColor.r;
   float spot=sin(37.*x+sin(16.*y)*2.)*cos(24.*y+sin(26.*x));
   float lace=smoothstep(.56,.85,spot);
   diffuseColor.rgb*=vec3(.35,.32,.115);
   iridescence*=1.-.76*lace;
   if(spot>.85&&min(y,1.-y)<.17)discard;
   diffuseColor.a=clamp(.28+.55*cells+.44*fringe+.3*ribs+.23*veins,0.,.94);
   totalEmissiveRadiance=iridescence*(.55+cells+.8*fringe+.52*veins)+vec3(.24,.18,.064)*(.56*ribs+.36*fringe);
  `)
 }
 // Ridged exoskeleton, each section runs across the local tangent.
 function carapace(rows,thin=1){
  const pos=[],uv=[],ix=[],N=24
  const keys=rows
  rows=Array.from({length:(keys.length-1)*4+1},(_,i)=>{
   const j=Math.floor(i/4),u=i/4-j,get=k=>keys[Math.min(keys.length-1,Math.max(0,k))]
   return keys[j].map((v,k)=>{
    const a=get(j-1)[k],b=get(j+1)[k],c=get(j+2)[k]
    return v+.5*u*(b-a+u*(2*a-5*v+4*b-c+u*(3*v-a-3*b+c)))
   })
  })
  rows.forEach(([x,y,z,w,d],j)=>{
   const a=rows[Math.max(0,j-1)],b=rows[Math.min(j+1,rows.length-1)]
   const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
   for(let k=0;k<=N;k++){
    const t=k/N*Math.PI*2,l=w*thin*Math.sin(t)*(1+.044*Math.sin(7*t+j*.9)+.036*Math.cos(3*t-j))
    pos.push(x-l*Math.sin(angle),y+l*Math.cos(angle),z+d*thin*Math.cos(t)*(1+.051*Math.cos(t*8)))
    uv.push(k/N,j/(rows.length-1))
    const n=pos.length/3-1
    if(k&&j)ix.push(n-N-2,n-N-1,n,n-N-2,n,n-1)
   }
  })
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix);g.computeVertexNormals();return g
 }
 const shield=carapace([[0,.56,-.19,.003,.002],[0,.36,-.09,.31,.13],[0,.16,.02,.435,.23],[0,-.06,.05,.36,.26],[0,-.28,.12,.19,.19],[0,-.5,.24,.005,.004]])
 const hook=carapace([[0,0,0,.018,.01],[.19,.18,.04,.119,.12],[.43,.28,.1,.145,.114],[.68,.29,.18,.118,.085],[.91,.22,.29,.08,.059],[1.11,.08,.39,.047,.034],[1.25,-.17,.47,.001,.001]],.39)
 const cutter=carapace([[0,0,0,.04,.04],[.07,-.22,.07,.144,.126],[.06,-.45,.2,.169,.112],[-.043,-.69,.33,.123,.088],[-.19,-.885,.46,.086,.047],[-.42,-1.04,.57,.042,.022],[-.72,-1.15,.63,.001,.001]],.47)
 const fan=carapace([[0,0,0,.003,.002],[.28,.28,.01,.204,.116],[.61,.45,-.04,.208,.115],[.94,.65,-.19,.124,.065],[1.28,1.02,-.38,.001,.002]],.42)
 const bone=new T.MeshStandardMaterial({map:cuticle,color:0xc9b590,emissiveMap:cuticle,emissive:0x796946,roughness:.74,normalMap:pores,normalScale:new T.Vector2(.94,1.4),side:T.DoubleSide})
 const core=new T.MeshStandardMaterial({color:0x4d3522,roughness:.73,normalMap:pores})
 const segments=Array.from({length:8},(_,i)=>{
  const geo=shield.clone(),uv=geo.attributes.uv
  for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*.73+i*.317,uv.getY(k)*.59+i*.223)
  return geo
 })
 // Scatter short tapered guard hairs on the actual cuticle triangles.
 const hairMat=new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.8,depthWrite:false})
 function hairs(geo,count,len){
  const p=geo.attributes.position,norm=geo.attributes.normal,pts=[],cols=[]
  for(let i=0;i<count;i++){
   const k=Math.floor(rand()*geo.index.count/3)*3
   const v=new T.Vector3(),dir=new T.Vector3(),a=rand(),b=rand()*(1-a)
   for(let j=0;j<3;j++){
    const q=geo.index.getX(k+j),weight=[a,b,1-a-b][j]
    v.addScaledVector(new T.Vector3().fromBufferAttribute(p,q),weight)
    dir.addScaledVector(new T.Vector3().fromBufferAttribute(norm,q),weight)
   }
   const h=len*(.32+rand()**2),c=.08+rand()*.32
   pts.push(...v.toArray())
   v.addScaledVector(dir.normalize(),-h);v.y-=h*.62
   pts.push(...v.toArray());cols.push(.014,.01,.005,c,c*.77,c*.42)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));return g
 }
 const velvet=hairs(shield,840,.051),barbs=hairs(cutter,320,.032),fuzz=hairs(hook,230,.036)
 return {velvet,barbs,fuzz,hairMat,segments,feeler,palp,core,bone,shield,hook,cutter,fan,lensGeo,detail,lens,film,wings,spur}
 }
 const mount=(p,x,y,z)=>{const o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
 function mesh(p,geo,m,x,y,z,w,h,d,weak=false){
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.userData.weak=weak;p.add(o);return o
 }
 return f=>{
 const {a,body,key,eyes}=f,steps=[]
 if(key!=='hornet')return rigMonster(T,f)
 const root=mount(a,0,0,0)
 if(key==='hornet'){
 a.remove(body)
 const M=hornetParts??=sculpt(f.skin.tex)
 const tuft=(p,g)=>{const line=new T.LineSegments(g,M.hairMat);line.raycast=()=>{};p.add(line)}
 const head=mount(root,0,.21,.37),bodyPlate=mount(root,0,.09,-.15)
 tuft(mesh(bodyPlate,M.shield,M.detail,0,0,0,.84,1.74,1.09),M.velvet)
 tuft(mesh(head,M.shield,M.detail,0,.035,.018,.67,.84,.95),M.velvet)
 mesh(head,M.shield,M.bone,0,.078,.198,.17,.96,.32)
 const jewel=mesh(head,M.shield,M.core,0,.156,.327,.082,.21,.075)
 let parent=mount(bodyPlate,0,-.34,-.06)
 for(let i=0;i<8;i++){
  const joint=mount(parent,0,i?-.207:0,0),r=.56-.057*i
  mesh(joint,M.segments[i],M.detail,0,0,0,r,.53,r*1.2)
  mesh(joint,M.shield,M.core,0,-.085,-.028,r*.91,.49,r*.94)
  for(const s of [-1,1])mesh(joint,M.fan,M.detail,s*.26*r,.03,.08,s*r*.41,-.42*r,.4)
  steps.push((t,l)=>{joint.rotation.z=.127*Math.sin(t*3.3-i*.51)+.028;joint.rotation.x=-.095+.09*Math.cos(t*3-i*.41)-.15*l})
  parent=joint
 }
 for(const s of [-1,1]){
  mesh(parent,M.cutter,M.bone,0,-.04,0,-s*.36,.36,.4)
  const temple=mount(head,.135*s,.23,.03)
  const sensory=mount(head,s*.09,.15,.13)
  mesh(sensory,M.feeler,M.detail,0,0,0,s,1,1)
  const whisker=mount(head,s*.1,-.18,.24)
  mesh(whisker,M.palp,M.bone,0,0,0,s,.86,1)
  steps.push(t=>{
   sensory.rotation.z=s*(.13*Math.sin(t*3+s)+.056*Math.sin(t*8))
   whisker.rotation.z=s*(.23+.14*Math.sin(t*2.7+s))
  })
  mesh(temple,M.hook,M.detail,0,0,0,s*.39,.92,.54).rotation.z=s*.57
  mesh(temple,M.hook,M.bone,0,.02,.017,s*.38,.96,.59).rotation.z=s*.57
  for(let i=0;i<3;i++){
   const x=s*(.133+i*.044),y=.025+i*.052,z=.248-i*.035
   mesh(head,M.lensGeo,M.lens,x,y,z,.076-i*.017,.041-i*.007,.044,true).rotation.z=s*.56
  }
  const glow=eyes[s===1?1:0];head.add(glow);glow.material.color.setHex(0xc88b23);glow.position.set(.164*s,.051,.31)
  const jaw=mount(head,s*.105,-.094,.153)
  mesh(jaw,M.cutter,M.bone,0,0,0,.35*s,.39,.48)
  mesh(jaw,M.cutter,M.detail,.06*s,.062,-.072,.39*s,.47,.54)
  const elytra=mount(bodyPlate,.22*s,.21,-.15)
  for(let j=0;j<3;j++){
   const x=.76-j*.135
   mesh(elytra,M.fan,M.detail,0,-j*.09,-j*.065,s*x,1.06-j*.26,1.2).rotation.z=s*(.19-j*.18)
   mesh(elytra,M.fan,j?M.core:M.bone,0,-j*.09-.026,-j*.065-.028,s*x,1.04-j*.26,1.05).rotation.z=s*(.19-j*.18)
  }
  const wings=mount(bodyPlate,s*.25,.08,-.32)
  for(let j=0;j<2;j++)mesh(wings,M.wings[j],M.film,0,0,-j*.1,s*1.31,1.28,1.2)
  const shoulder=mount(bodyPlate,s*.265,.055,.09)
  tuft(mesh(shoulder,M.hook,M.detail,0,0,0,s*.79,.93,.81),M.fuzz)
  mesh(shoulder,M.shield,M.detail,s*.31,.21,0,.34*s,.62,.43).rotation.z=-s*1.08
  const elbow=mount(shoulder,s*.96,-.085,.34)
  mesh(elbow,M.lensGeo,M.detail,0,0,0,.058,.087,.064)
  mesh(elbow,M.spur,M.bone,0,.035,0,s*.69,-1.21,.72)
  tuft(mesh(elbow,M.cutter,M.detail,0,0,0,s*.99,1.29,.93),M.barbs)
  mesh(elbow,M.cutter,M.bone,-s*.028,-.041,.008,s*1.02,1.29,.92)
  mesh(elbow,M.cutter,M.core,-s*.022,-.05,.026,s*.94,1.19,.93)
  for(let j=0;j<5;j++){
   mesh(elbow,M.spur,M.bone,s*(-.023-.018*j*j),-.37-.17*j,.17+.083*j,-s*1.65,1.45,1)
  }
  for(let j=0;j<2;j++){
   const hip=mount(bodyPlate,s*.18,-.12-j*.15,-.18)
   mesh(hip,M.lensGeo,M.detail,.81*s,-.065,.32,.038,.05,.045)
   tuft(mesh(hip,M.hook,M.detail,0,0,0,s*.67,.55,.71),M.fuzz)
   mesh(hip,M.cutter,M.detail,.81*s,-.065,.32,.42*s,1.06,.68)
   hip.rotation.z=-s*(.29+j*.24)
   steps.push(t=>hip.rotation.x=.29*Math.sin(t*4+j))
  }
  steps.push((t,l)=>{
   const flutter=t*34
   wings.rotation.z=s*(-.11+.33*Math.sin(flutter));wings.rotation.y=s*.52*Math.cos(flutter)
   elytra.rotation.z=s*(.09*Math.sin(t*4.6)+l*.39)
   jaw.rotation.z=s*(.08*Math.sin(t*7)+.28*l)
   shoulder.rotation.z=s*(.34+.12*Math.sin(t*3.6)-.51*l)
   shoulder.rotation.y=-s*(.14+.47*l)
   elbow.rotation.z=s*(-.16+.14*Math.cos(t*3.6)-.43*l)
   elbow.rotation.x=-.23-.37*l
  })
 }
 steps.push((t,l)=>{
  head.rotation.z=.21*Math.tanh(5*Math.sin(t*1.7))
  head.rotation.x=.12*Math.cos(t*4)-.15*l
  root.rotation.y=.26*Math.cos(t*2)*(1-l)
  root.rotation.x=.085*Math.cos(t*3)-.1*l
  jewel.scale.y=.22+.038*Math.sin(t*5)
 })
 }
 return (t,l)=>{for(const step of steps)step(t,l);root.updateMatrixWorld(true)}
 }
}

// Articulated monsters. Joint landmarks are specified in the source atlas' pixel space.
// Convert once to right-handed coordinates; each chain inherits its parent's rotation.
function rigMonster(T,f){
 const {key,a,body,eyes,skin}=f
 const [W,H]={arm:[735,1095],eye:[660,912],root:[512,512],saw:[1254,1254]}[key]
 a.remove(body)
 const base=new T.Group();a.add(base);base.scale.set(f.w/W,f.h/H,f.w/W)
 base.position.set(-f.w/2,f.h/2,0);base.anchor=[0,0,0]
 const geo=[],materials=[]
 const tex=skin.tex
 const finish=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0x989597,bumpMap:tex,bumpScale:.012,alphaTest:.33,roughness:.72,side:T.DoubleSide})
 materials.push(finish)
 function anchor(p,x,y,z=0,o=new T.Group()){
  const [u,v,w]=p.anchor
  p.add(o);o.position.set(x-u,v-y,z-w);o.anchor=[x,y,z];return o
 }
 function mesh(p,g,m=finish,weak=false){
  const o=new T.Mesh(g,m);p.add(o);geo.push(g)
  o.userData.weak=weak;o.userData.atlas=m===finish
  return o
 }
 // A series of elliptical cross sections. UVs follow the visible contour.
 function loft(p,rows,weak=false){
  const verts=[],faces=[],uv=[],N=40,[ox,oy,oz]=p.anchor
  for(let j=0;j<rows.length;j++){
   const [y,left,right,mid=0,depth=(right-left)*.31]=rows[j]
   for(let i=0;i<=N;i++){
    const theta=2*Math.PI*(i/N-.5),x=left+(right-left)*(.5+.5*Math.sin(theta))
    verts.push(x-ox,oy-y,mid+Math.cos(theta)*depth-oz);uv.push(x/W,1-y/H)
    const n=j*(N+1)+i
    if(j&&i)faces.push(n-N-2,n-1,n,n-N-2,n,n-N-1)
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);g.computeVertexNormals()
  return mesh(p,g,finish,weak)
 }
 function dome(p,x,y,z,rx,ry,rz,weak=false,ux=x,uy=y,r=1){
  const g=new T.SphereGeometry(1,32,22),v=g.attributes.position,u=g.attributes.uv
  for(let i=0;i<v.count;i++)u.setXY(i,(ux+rx*v.getX(i)*r)/W,1-(uy-ry*v.getY(i)*r)/H)
  const m=mesh(p,g,finish,weak);anchor(p,x,y,z,m);m.scale.set(rx,ry,rz);return m
 }
 function target(p,x,y,z){
  const [u,v,w]=p.anchor;p.add(eyes[0]);eyes[0].position.set(x-u,v-y,z-w)
 }
 const moves=[]
 if(key==='eye'){
  const crown=anchor(base,340,305)
  loft(crown,[[12,309,383,0,6],[64,194,505],[132,60,604],[241,4,657],[322,0,658],[440,56,625],[566,125,549,0,62],[610,267,415,0,21]])
  const globe=anchor(crown,343,305,111);globe.position.z+=56
  dome(globe,343,305,107,139,57,49,true,352,308,.92)
  const irisBall=dome(globe,343,305,155,61,59,12,true,344,302,.95)
  target(globe,343,305,176)
  const lids=[-1,1].map(s=>dome(globe,344,305+s*60,166,137,14,14,true,345,s===1?392:244,.82))
  const masks=[[348,107,87,93],[112,236,84,95],[563,248,84,93],[154,463,72,90],[519,464,73,87]].map(([x,y,w,h])=>dome(crown,x,y,95,w,h,72))
  const cloth=anchor(crown,333,533)
  loft(cloth,[[595,259,414,0],[620,228,445],[670,170,511],[740,112,546],[839,196,475],[906,293,366,0,2]])
  moves.push((t,l)=>{
   const blink=Math.max(0,Math.cos(t*2.44))**42
   irisBall.position.x=43*Math.tanh(2.8*Math.sin(t*2.2))*(1-l);irisBall.position.y=9*Math.sin(3*t)
   eyes[0].position.x=irisBall.position.x;eyes[0].position.y=irisBall.position.y
   irisBall.scale.x=57+9*l;globe.scale.y=1-.92*blink
   lids.forEach((o,i)=>o.position.y=(i?1:-1)*(62-40*blink))
   masks.forEach((o,i)=>{o.rotation.y=.24*Math.sin(t*1.9+i*1.4);o.rotation.z=.135*Math.sin(t*2.2+i);o.position.z=95+22*l+11*Math.cos(t*2+i)})
   cloth.rotation.z=.18*Math.sin(t*2.7);cloth.rotation.x=.24*Math.sin(t*2)
   crown.rotation.y=.24*Math.sin(t*1.7);crown.rotation.x=.11*Math.cos(t*2.3)-.22*l
  })
 }
 if(key==='root'){
  const trunk=anchor(base,256,242)
  loft(trunk,[[156,221,293,0,10],[186,158,356],[229,139,373],[270,168,352],[324,239,282,0,10]])
  const face=anchor(trunk,254,231,66)
  dome(face,254,231,65,55,64,20,false)
  dome(face,254,231,83,22,27,10,true);target(face,254,231,98)
  for(let i=0;i<18;i++){
   const a=i*Math.PI/9,x=254+42*Math.cos(a),y=232+49*Math.sin(a)
   const tooth=anchor(face,x,y,83)
   const fang=dome(tooth,x,y,84,6.3,17,7,false,259,189,.79)
   fang.rotation.z=Math.PI/2-a
   moves.push((t,l)=>{const r=1+.055*Math.sin(t*6+i*.68)+.29*l;tooth.position.x=(x-254)*r;tooth.position.y=(231-y)*r;tooth.position.z=6+15*l;tooth.rotation.x=.37*Math.cos(a+t*3)})
  }
  for(let s of [-1,1]){
   const mirror=rows=>rows.map(([y,x,X,z,d])=>[y,...(s<0?[x,X]:[512-X,512-x]),z,d])
   const back=anchor(trunk,256+s*50,274,-35)
   loft(back,mirror([[260,178,226,-41],[302,190,222,-41],[342,170,198,-42],[378,166,196,-29],[400,158,203,-24]]))
   const leg=anchor(trunk,256+s*80,218,9)
   loft(leg,mirror([[182,144,207,1],[211,129,208,5],[260,94,197,16],[310,89,148,29],[322,93,148,36]]))
   const paw=anchor(leg,256+s*137,307,31)
   loft(paw,mirror([[285,97,149,24],[313,90,148,35],[349,80,144,47],[395,53,151,68],[429,50,155,74]]))
   moves.push((t,l)=>{const d=s*Math.sin(t*5.3)*(1-l);leg.rotation.x=-.28*d-.46*l;leg.rotation.z=s*(.095*d+.18*l);paw.rotation.x=-.19*Math.max(0,d)+.28*l;back.rotation.x=.48*d})
  }
  moves.push((t,l)=>{trunk.rotation.z=.065*Math.cos(5.3*t);trunk.position.y=-242+7*Math.sin(10.6*t)+20*l;face.rotation.z=.21*Math.sin(t*2);face.rotation.x=.17*Math.sin(t*3)-.16*l})
 }
 f.free=()=>{geo.forEach(g=>g.dispose());materials.forEach(m=>m.dispose())}
 return (t,l,w=0)=>{for(const step of moves)step(t,l,w);finish.color.setHex(f.hit>0?0xff9071:0xe6e1db);base.updateMatrixWorld(true)}
}
