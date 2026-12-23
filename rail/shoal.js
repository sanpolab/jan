// Scale is expressed in the same 512-unit coordinate system as the combat rigs.
// Meshy FBX exports have independent local axes and no armature.
const riverScans={
 hornet:[1,0,0],lamprey:[1.63,1.1,.32],crab:[1,0,0],ray:[1.18,0,.24],
 squid:[.98,0,0],angler:[1.34,Math.PI/2,.21],hydra:[1.4,-.14,.14],
 shellback:[1.39,0,.18],veil:[.99,0,0]
}
async function readScan(T,key){
 const dir='mobs/'+key
 async function texture(s){
  const i=new Image();i.src=dir+s+'.webp';await i.decode()
  const m=new T.Texture(i);m.flipY=false;m.anisotropy=2
  if(!s)m.colorSpace=T.SRGBColorSpace
  m.needsUpdate=true;return m
 }
 const [buf,map,normalMap,roughnessMap]=await Promise.all([fetch(dir+'.glb').then(r=>r.arrayBuffer()),texture(''),texture('-n'),texture('-r')])
 const len=new DataView(buf).getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)))
 const prim=doc.meshes[0].primitives[0]
 function read(id){
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView],Type={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[a.componentType]
  return new Type(buf,28+len+(v.byteOffset||0),v.byteLength/Type.BYTES_PER_ELEMENT)
 }
 const base=new T.BufferGeometry()
 for(const [name,attr,size] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2]])
  base.setAttribute(name,new T.BufferAttribute(read(prim.attributes[attr]),size))
 const [size,yaw,offset]=riverScans[key]
 base.rotateY(yaw)
 const p=base.attributes.position.array,idx=read(prim.indices)
 // Partition actual faces so that damage and the lock follow deformation.
 const parts=[[],[],[],[]]
 function zone(x,y,z){
  switch(key){
   case 'hornet':return z>.365&&Math.abs(x)<.115
   case 'lamprey':return z>.37
   case 'crab':return Math.abs(x)<.13&&z>.115&&y>-.085
   case 'ray':return z>.32&&Math.abs(x)<.108
   case 'squid':return y>.04&&y<.245&&Math.abs(x)<.105&&z>.05
   case 'angler':return z>.174&&y>-.18
   case 'hydra':return y>.097&&z>.015?neck(x)+1:0
   case 'shellback':return z>.292&&Math.abs(x)<.108
   case 'veil':return y>.25&&Math.abs(x)<.165&&z>.05
  }
 }
 function neck(x){return x<-.105?0:x>.125?2:1}
 for(let j=0;j<idx.length;j+=3){
  const a=idx[j],b=idx[j+1],c=idx[j+2]
  const mid=k=>(p[a*3+k]+p[b*3+k]+p[c*3+k])/3
  parts[+zone(mid(0),mid(1),mid(2))].push(a,b,c)
 }
 const smooth=(lo,hi,x)=>T.MathUtils.smoothstep(x,lo,hi),{sin,cos,abs}=Math
 // Bind once in rest space. Each child inherits the full rotation around
 // its parent's pivot. Soft weights bridge joints without stretching tips.
 const links=[],weights=Array.from({length:p.length/3},()=>[[0,1]])
 function joint(parent,x,y,z,mask,angles){
  const id=links.push({parent,x,y,z,angles,pivot:new T.Vector3(x,y,z)})
  for(let i=0;i<weights.length;i++){
   const X=p[i*3],Y=p[i*3+1],Z=p[i*3+2],w=mask(X,Y,Z)
   if(!(w>0))continue
   const list=weights[i],src=list.find(pair=>pair[0]===parent)
   if(!src)continue
   const n=w*src[1];src[1]-=n;list.push([id,n])
  }
  return id
 }
 const S=smooth
 function tail(start,n,step,amp,speed){
  let parent=0
  for(let j=0;j<n;j++){
   const z=start-j*step
   parent=joint(parent,0,0,z,(x,y,v)=>1-S(z-step*.65,z+step*.65,v),
    ({t,l,curl})=>[.072*cos(speed*t-j*.83),amp*(sin(speed*t-j*.89)*(1-.44*l)+curl*.48),.033*sin(t*4-j)])
  }
 }
 // Local bends integrate to the tangent at each station. A travelling
 // wave reaches the tail after the jaws have already changed direction.
 if(key==='lamprey'){
  const center=[-.045,-.091,-.127,-.149,-.154,-.149,-.143,-.137,-.127,-.115,-.101,-.082,-.054,-.006,.04]
  function tangent(i,{u,dir=1}){
   if(i<0)return [0,0]
   const d=(i+1)/15,phase=u*7.6-8.9*d
   const rise=S(-1.86,-1.16,u),launch=S(-.49,.015,u),fall=S(.045,.42,u)
   const lift=.86+.24*rise-.21*launch+.71*fall+.23*S(-.93,-.51,u)*(1-launch)
   const wave=.21*sin(phase+.7)+.29*sin(d*5.1-1.1)*rise
   return [-(lift+wave)*S(0,.32,d),
    dir*(.52*sin(phase)+.34*sin(5*d+1)*rise*(1-launch))*S(0,.23,d)]
  }
  let parent=0
  center.forEach((x,i)=>{
   const z=.398-i*.065
   parent=joint(parent,x,0,z,(X,Y,Z)=>1-S(z-.05,z+.05,Z),state=>{
    const [a,b]=tangent(i,state),[c,d]=tangent(i-1,state)
    return [a-c,b-d,0]
   })
  })
 }

 if(key==='angler'){
  tail(.015,5,.095,.195,9)
  joint(0,0,-.071,.246,(x,y,z)=>S(.23,.36,z)*(1-S(-.075,-.018,y)),
   ({t,l,curl})=>[.23*curl-.35*l-.09+.055*sin(t*4),0,0])
  joint(0,0,.096,.25,(x,y,z)=>S(.092,.154,y)*S(.2,.32,z),({t,l})=>[.16*sin(6*t)+.22*l,0,.18*cos(7*t)])
 }
 if(key==='hydra'){
  tail(-.19,4,.092,.166,4)
  for(let k=0;k<3;k++){
   const side=k-1
   let parent=0
   for(let j=0;j<3;j++){
    const y=[-.094,.005,.102][j],x=side*(.112+.044*j)
    parent=joint(parent,x,y,[.102,.169,.249][j],
     (X,Y,Z)=>S(y-.057,y+.057,Y)*S(-.06,.038,Z)*(k===0?1-S(-.174,-.048,X):k===2?S(.044,.175,X):S(-.174,-.048,X)*(1-S(.044,.175,X))),
     ({t,bite,u})=>{
      const at=[-.86,0,-.43][k],phase=u-at-j*.046
      const load=Math.exp(-((phase+.28)**2)/.029),strike=j===0?bite[k]:Math.exp(-((phase+.054)**2)/.027)
      const sway=sin(t*3.6+k*2-j*.68)
      return [(.48*strike-.25*load)*(j===2?-.86:1)+.066*sway,
       -.21*side*strike+.102*cos(t*3+k-j*.55),.082*sway+side*.106*load]
     })
   }
  }
 }
 for(const s of [-1,1]){
  if(key==='ray'){
   let parent=0
   for(let j=0;j<4;j++){
    const a=.061+.083*j
    parent=joint(parent,s*a,.018,.166,(x)=>S(a-.044,a+.044,s*x),
     ({t,l})=>[.065*cos(6*t-j*.7),.08*s*l,s*(.392*sin(t*6.9-j*.82)-.13*l)])
   }
  }
  if(key==='crab'){
   const arm=joint(0,s*.132,-.012,.066,(x,y,z)=>S(.105,.203,s*x)*S(-.14,.045,y)*S(-.215,.007,z),
    ({t,left,right,u})=>{
     const jab=s<0?left:right,load=Math.exp(-((u+(s<0?.81:.29))**2)/.03)
     return [-.24*load+.245*jab,s*(.35*load-.72*jab),s*(.2*load+.07*sin(6*t+s))]
    })
   joint(arm,s*.343,.071,.17,(x,y)=>S(.035,.195,y),({t,left,right})=>[.42*(s<0?left:right),0,s*(.43*(s<0?left:right)-.12*cos(6*t))])
  }
  if(key==='shellback'||key==='crab'){
   const crab=key==='crab'
   for(const d of [-1,1]){
    const a=crab?.186:.104,z=d*(crab?.142:.133)
    const thigh=joint(0,s*a,-.039,z,(x,y,Z)=>S(a-.033,a+.058,s*x)*(1-S(-.089,-.003,y))*S(-.01,.058,Z*d),
     ({t,l})=>{
      const phase=t*(crab?13:7)+s*d*1.571
      return [.22*sin(phase),s*(.44*cos(phase)-.22*l),s*.37*Math.max(0,sin(phase))]
     })
    joint(thigh,s*a*1.62,crab?-.13:-.081,z,(x,y)=>1-S(crab?-.18:-.116,crab?-.084:-.057,y),
     ({t})=>[.32*cos(t*(crab?13:7)+s*d*1.57-.76),0,-s*.21])
   }
  }
 }
 if(key==='ray')tail(.012,5,.104,.194,6)
 if(key==='shellback'){
  const neck=joint(0,0,.003,.192,(x,y,z)=>S(.181,.311,z)*(1-S(.082,.14,abs(x))),
   ({t,l,curl})=>[.32*curl-.28*l+.068*sin(t*4),.194*sin(t*3)*(1-l),0])
  joint(neck,0,-.039,.363,(x,y,z)=>S(.34,.418,z)*(1-S(-.056,-.018,y)),({l,curl})=>[.24*curl-.34*l,0,0])
 }
 if(key==='squid'||key==='veil'){
  const squid=key==='squid'
  for(const s of [-1,1]){
   let parent=0
   for(let j=0;j<5;j++){
    const y=(squid?.008:.199)-j*(squid?.098:.131)
    parent=joint(parent,s*(squid?.14:.098),y,0,(x,Y)=>S(-.024,.024,s*x)*(1-S(y-.06,y+.06,Y)),
     ({t,l,curl,u})=>{
      const wave=t*(squid?6:4.8)-j*.97+s*1.3,reach=Math.exp(-((u+.132-j*.045)**2)/.063)
      return [.157*sin(wave)-(squid?.438*reach-.135*curl:.106*l),.087*cos(wave),.173*cos(wave+.9)-s*.076*reach]
     })
   }
  }
 }
 const starts=new Uint32Array(weights.length+1),ids=[],mix=[]
 weights.forEach((list,i)=>{
  starts[i]=ids.length
  for(const [id,w] of list)if(w>0){ids.push(id);mix.push(w)}
 })
 starts[weights.length]=ids.length
 const bones=Uint16Array.from(ids),influence=Float32Array.from(mix)
 // Weld UV seams for the solver only. Enforce rest lengths on moving
 // boundaries; the original split normals and texture coordinates survive.
 const weld=new Map(),source=new Uint32Array(p.length/3),edges=[],lengths=[],seen=new Set()
 if(['crab','hydra','shellback','veil'].includes(key)){
  for(let i=0;i<p.length;i+=3){
   const tag=p[i]+','+p[i+1]+','+p[i+2]
   if(!weld.has(tag))weld.set(tag,i)
   source[i/3]=weld.get(tag)
  }
  for(let j=0;j<idx.length;j++){
   const a=source[idx[j]],b=source[idx[j%3===2?j-2:j+1]]
   const tag=Math.min(a,b)*p.length+Math.max(a,b)
   if(a===b||seen.has(tag))continue
   seen.add(tag)
   if(starts[a/3+1]-starts[a/3]===1&&starts[b/3+1]-starts[b/3]===1&&bones[starts[a/3]]===bones[starts[b/3]])continue
   edges.push(a,b);lengths.push(Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2]))
  }
 }
 function constrain(v){
  if(!edges.length)return
  for(let pass=0;pass<(key==="crab"?7:5);pass++){
   for(let j=0;j<lengths.length;j++){
    const a=edges[2*j],b=edges[2*j+1],dx=v[a]-v[b],dy=v[a+1]-v[b+1],dz=v[a+2]-v[b+2]
    const d2=dx*dx+dy*dy+dz*dz,r=lengths[j]
    if(d2<1e-12||d2<1.18*r*r&&d2>.8*r*r)continue
    const w=.46*(1-r/Math.sqrt(d2))
    v[a]-=dx*w;v[a+1]-=dy*w;v[a+2]-=dz*w
    v[b]+=dx*w;v[b+1]+=dy*w;v[b+2]+=dz*w
   }
  }
  for(let i=0;i<v.length;i+=3){
   const j=source[i/3]
   if(i!==j){v[i]=v[j];v[i+1]=v[j+1];v[i+2]=v[j+2]}
  }
 }
 return root=>{
  const rig=new T.Group();root.add(rig);rig.scale.setScalar(512*size);rig.position.z=-offset*512*size
  if(key==='lamprey')rig.position.set(.032*512*size,0,-.46*512*size)
  const mat=new T.MeshStandardMaterial({map,roughnessMap,metalnessMap:roughnessMap,normalMap,roughness:.89,metalness:.68,side:T.DoubleSide})
  mat.normalScale.set(.8,.8)
  const pos=base.attributes.position.clone().setUsage(T.DynamicDrawUsage)
  const normal=base.attributes.normal.clone().setUsage(T.DynamicDrawUsage)
  const meshes=[]
  parts.forEach((ids,i)=>{
   if(!ids.length)return
   const g=new T.BufferGeometry()
   g.setAttribute('position',pos);g.setAttribute('normal',normal);g.setAttribute('uv',base.attributes.uv);g.setIndex(ids)
   const mesh=new T.Mesh(g,mat);mesh.userData={solid:true,weak:i>0,scan:key}
   mesh.frustumCulled=false;rig.add(mesh);meshes.push(mesh)
  })
  const matrices=Array.from({length:links.length+1},()=>new T.Matrix4())
  const pivot=new T.Vector3(),angle=new T.Euler()
  const local=links.map(()=>new T.Quaternion()),target=new T.Quaternion()
  let lastTime,flinch=0
  function pose(input){
   const state={l:0,u:-2,curl:0,...input}
   const {hit,t,l}=state
   mat.color.setHex(hit>0?0xff8269:0xffffff)
   if(key==='hornet'){
   for(let i=0;i<p.length;i+=3){
    const X=p[i],Y=p[i+1],Z=p[i+2],a=abs(X),s=Math.sign(X)
    let x=X,y=Y,z=Z
      const wing=smooth(.063,.134,a)*smooth(-.035,.057,Y)*smooth(-.06,.1,Z)
      const angle=wing*(.81*sin(t*69-2*a)-.19+.24*l)
      x=s*(.064+(a-.064)*cos(angle)-(Y-.055)*sin(angle))
      y=.055+(a-.064)*sin(angle)+(Y-.055)*cos(angle)
      y+=smooth(0,.48,-Z)*(.058*sin(t*8+Z*4)-.21*l)
      z+=smooth(.08,.2,-Y)*(.035*sin(t*15+s)+.086*l)
    pos.setXYZ(i/3,x,y,z)
   }
   }else{
   const elapsed=t-lastTime
   lastTime=t
   const dt=elapsed>=0&&elapsed<.18?elapsed:1
   const strike=Math.max(l,state.left||0,state.right||0,...(state.bite||[]))
   const blend=1-Math.exp(-dt*(24+28*strike))
   flinch+=(Math.max(0,hit||0)-flinch)*(1-Math.exp(-dt*38))
   matrices[0].makeRotationX(-1.28*flinch+.021*sin(t*3.6))
   for(let i=0;i<links.length;i++){
    const {parent,x,y,z,angles}=links[i],m=matrices[i+1]
    target.setFromEuler(angle.set(...angles(state)))
    m.makeRotationFromQuaternion(local[i].slerp(target,blend))
    m.setPosition(pivot.set(-x,-y,-z).applyMatrix4(m).add(links[i].pivot))
    m.premultiply(matrices[parent])
   }
   const ns=base.attributes.normal.array
   for(let i=0;i<p.length;i+=3){
    const X=p[i],Y=p[i+1],Z=p[i+2],A=ns[i],B=ns[i+1],C=ns[i+2]
    let x=0,y=0,z=0,a=0,b=0,c=0
    for(let j=starts[i/3];j<starts[i/3+1];j++){
     const e=matrices[bones[j]].elements,w=influence[j]
     x+=w*(e[0]*X+e[4]*Y+e[8]*Z+e[12])
     y+=w*(e[1]*X+e[5]*Y+e[9]*Z+e[13])
     z+=w*(e[2]*X+e[6]*Y+e[10]*Z+e[14])
     a+=w*(e[0]*A+e[4]*B+e[8]*C)
     b+=w*(e[1]*A+e[5]*B+e[9]*C)
     c+=w*(e[2]*A+e[6]*B+e[10]*C)
    }
    if(key==='veil'){
     const pulse=sin(t*5+Y*5)
     x*=1+.103*pulse;z*=1+.103*pulse;y+=.034*pulse
    }
    normal.setXYZ(i/3,a,b,c)
    pos.setXYZ(i/3,x,y,z)
   }
   constrain(pos.array)
   normal.needsUpdate=true
   }
   pos.needsUpdate=true
   for(const m of meshes){
    const g=m.geometry
    if(!g.boundingSphere)g.boundingSphere=new T.Sphere()
    const c=g.boundingSphere.center.set(0,0,0),ids=g.index.array
    if(m.userData.weak){
     for(let i=0;i<ids.length;i+=3){const j=ids[i]*3;c.x+=pos.array[j];c.y+=pos.array[j+1];c.z+=pos.array[j+2]}
     c.multiplyScalar(3/ids.length)
    }
    g.boundingSphere.radius=2
   }
  }
  return {pose,free(){for(const m of meshes)m.geometry.dispose();mat.dispose()}}
 }
}

// Keep authored transforms separate from displayed poses so additive
// animation tracks never integrate the previous frame's smoothing error.
function dampRig(root,actor,method,seconds,fish=false){
 const nodes=[]
 root.traverse(o=>{
  if(o.isBone||(fish&&o.isGroup&&o!==root)){
   nodes.push({o,q:o.quaternion.clone(),p:o.position.clone(),rawQ:o.quaternion.clone(),rawP:o.position.clone()})
  }
 })
 if(!nodes.length)return
 const animate=actor[method]
 let prev,shown=false
 actor[method]=function(...args){
  const t=args[method==='swim'?1:0],dt=t-prev
  prev=t
  for(const n of nodes){n.o.quaternion.copy(n.rawQ);n.o.position.copy(n.rawP)}
  animate.apply(this,args)
  const cut=!!(actor.contact||actor.open||actor.cut>.35)
  const alpha=!shown||!root.visible||!(dt>=0&&dt<.16)?1:1-Math.exp(-dt/(seconds*(cut?.45:1)))
  for(const n of nodes){
   n.rawQ.copy(n.o.quaternion);n.rawP.copy(n.o.position)
   n.o.quaternion.copy(n.q.slerp(n.rawQ,alpha))
   n.o.position.copy(n.p.lerp(n.rawP,alpha))
  }
  shown=root.visible
  root.updateMatrixWorld(true)
 }
}
