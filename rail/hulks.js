const Hulks=(()=>{
 const T=THREE, ready=Promise.resolve(),oxide=new T.TextureLoader().load('oxide.png')
 oxide.colorSpace=T.SRGBColorSpace;oxide.wrapS=oxide.wrapT=T.RepeatWrapping
 const ringShape=new T.Shape()
 for(let i=0;i<32;i++){
  for(const [u,r] of [[0,.88],[.36,.885],[.76,1],[.97,.993]]){
   const theta=(i+u)*Math.PI/16;ringShape[i===0&&u===0?'moveTo':'lineTo'](Math.cos(theta)*r,Math.sin(theta)*r)
  }
 }
 ringShape.closePath()
 for(let i=0;i<5;i++){
 const h=new T.Path(),a=i*2*Math.PI/5
 h.absarc(.566*Math.cos(a),.566*Math.sin(a),i===0?.126:.092,0,2*Math.PI,true);ringShape.holes.push(h)
 }
 const blade=new T.ExtrudeGeometry(ringShape,{depth:.055,bevelSize:.007,bevelThickness:.006,bevelSegments:1,curveSegments:8})
 const box=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,24),hex=new T.CylinderGeometry(1,1,1,6)
 const metal=new T.MeshStandardMaterial({color:0x999796,roughness:.31,metalness:.48})
 const carbon=new T.MeshStandardMaterial({color:0x271915,roughness:.52,metalness:.42})
 const rust=new T.MeshStandardMaterial({map:oxide,bumpMap:oxide,bumpScale:.026,color:0xd39f83,metalness:.23,roughness:.71})
 const rim=new T.MeshStandardMaterial({color:0xd8cbbb,roughness:.25,metalness:.54,bumpMap:oxide,bumpScale:.009,side:T.DoubleSide})
 const stripe=new T.MeshStandardMaterial({color:0xeea232,roughness:.42,emissive:0x6d3100})
 const dark=new T.MeshStandardMaterial({color:0x130e0e,roughness:.91})

 const toothFace=new T.MeshStandardMaterial({color:0xd6c2b3,metalness:.27,bumpMap:oxide,bumpScale:.009,roughness:.52})
 toothFace.onBeforeCompile=s=>{
  s.uniforms.wear={value:oxide}
  s.fragmentShader='uniform sampler2D wear;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 dirt=texture2D(wear,vBumpMapUv*.59+.13).rgb;
   float wearAmt=smoothstep(.039,.18,dirt.r-dirt.b);
   diffuseColor.rgb=mix(diffuseColor.rgb,dirt*.78,wearAmt*.89);`).replace('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;',`
   vec3 lighting=totalDiffuse+totalSpecular;
   vec3 outgoingLight=lighting/(1.+lighting*.86)+totalEmissiveRadiance;`)
 }
 function at(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
 function group(p,x,y,z){return at(p,new T.Group(),x,y,z)}
 function part(p,g,m,x,y,z,w=1,h=1,d=1){
  const o=at(p,new T.Mesh(g,m),x,y,z);o.scale.set(w,h,d);return o
 }
 function cyl(p,m,x,y,z,r,h,geo=round){const a=part(p,geo,m,x,y,z,r,h,r);a.rotation.x=Math.PI*.5;return a}
 function build(f){
 const b=f.boss,W=b?1254:735,H=b?1254:1095,local=[],blades=[]
 const warning={value:0}
 const tex=f.skin.tex,mat=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xcccccc,color:0x888888,alphaTest:.38,roughness:.78,side:T.DoubleSide})
 if(b){tex.anisotropy=4;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true
  mat.bumpMap=tex;mat.bumpScale=.0018;mat.roughness=.84;mat.color.setHex(0xd4cfcc)
  mat.onBeforeCompile=shader=>{
   shader.uniforms.warning=warning
   shader.fragmentShader="uniform float warning;\n"+shader.fragmentShader.replace('#include <map_fragment>',`
    vec4 detail=texture2D(map,vMapUv,-.65);
    diffuseColor*=detail;
    vec2 p=(vec2(vMapUv.x,1.-vMapUv.y)*1254.-vec2(673.,179.));
    float sockets=length((abs(p.xy-vec2(0.,4.))-vec2(35.,0.))/vec2(20.,14.));
    diffuseColor.rgb*=.99-.84*(1.-smoothstep(.61,1.19,sockets));
   `).replace('#include <emissivemap_fragment>',`
    totalEmissiveRadiance*=detail.rgb*(.34+.66*smoothstep(.6,1.22,sockets));
   `).replace('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;',`
    // Preserve dark fibres even when a tunnel light passes very close to the shoulder.
    float porcelain=smoothstep(.025,.36,detail.r);
    vec3 shaded=totalDiffuse+totalSpecular*(.008+.17*porcelain);
    vec3 ceiling=.055+detail.rgb*1.65;
    vec3 outgoingLight=ceiling*(1.-exp(-shaded/ceiling))+totalEmissiveRadiance;
    float iris=length((abs(p-vec2(0.,4.))-vec2(35.,0.))/vec2(3.7,5.));
    outgoingLight+=vec3(1.,.115,.018)*warning*(1.48*exp(-iris*iris)+.16*exp(-sockets*sockets*2.));
   `)
  }}
 f.a.remove(f.body)
 const root=group(f.a,-f.w/2,f.h/2,0)
 root.scale.set(f.w/W,f.h/H,f.h/H);root.u=root.v=0
 function joint(p,u,v){
  const o=at(p,new T.Bone(),u-p.u,p.v-v,0);o.u=u;o.v=v;return o
 }
 // Closed cross sections share the original front projection. Relief peaks follow the masks.
 function volume(p,rows,peaks=[]){
  const g=new T.BufferGeometry(),pos=[],uv=[],idx=[],N=peaks.length>3?384:72
  let j=0
  for(let k=1;k<rows.length;k++){
   const a=rows[k-1],c=rows[k],m=Math.ceil((c[0]-a[0])/(N>72&&c[0]<460?4:12))
   for(let n=k===1?0:1;n<=m;n++,j++){
    const [y,l,r,z,d]=a.map((v,i)=>v+(c[i]-v)*n/m)
    for(let i=0;i<=N;i++){
     const theta=(i/N-.25)*2*Math.PI,x=(l+r+(r-l)*Math.sin(theta))/2
     let depth=d
     for(const [cx,cy,radius,h] of peaks)depth+=h*Math.exp(-(((x-cx)*1.35)**2+(y-cy)**2)/radius**2)
     if(N>72&&y<450){
      // Sculpt eye sockets, brows, nose bridge, lips and cheekbones in atlas coordinates.
      for(const [cx,cy,size] of peaks){
       const X=(x-cx)/size,Y=(y-cy)/size
       if(Math.abs(X)>.84||Math.abs(Y)>1.08)continue
       const ridge=(a,b,w,h)=>Math.exp(-(((Math.abs(X)-a)/w)**2+((Y-b)/h)**2))
       depth+=size*(.18*ridge(0,.21,.107,.32)+.14*ridge(0,.43,.13,.094)
         -.19*ridge(.34,.08,.16,.12)+.09*ridge(.34,-.08,.22,.084)
         +.087*ridge(.39,.32,.16,.18)+.079*ridge(0,.7,.22,.066)-.05*ridge(0,.75,.18,.04))
      }
     }
     if(N>72&&y<440){
      for(const [mx,my,r] of peaks){
       const dist=Math.hypot((x-mx)*1.58,(y-my)*.95)/r
       if(dist<1.5)depth+=r*(.11*Math.exp(-dist*dist*1.6)-.087*Math.exp(-((dist-1.02)**2)/.022))
      }
     }
     pos.push(x-p.u,p.v-y,z+depth*Math.cos(theta));uv.push(x/W,1-y/H)
     const q=j*(N+1)+i
     if(i&&j)idx.push(q-N-2,q-1,q,q-N-2,q,q-N-1)
    }
   }
  }
  g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
  local.push(g)
  if(b&&p===torso){
   // Soft attachment around each mask keeps its perimeter embedded in the hair.
   const bones=[joint(torso,torso.u,torso.v)],indices=[],weights=[]
   for(const [x,y,r] of peaks){
    const head=joint(torso,x,y)
    head.position.z=(r>90?164:107)
    heads.push({head,rest:head.position.clone(),r});bones.push(head)
   }
   for(let n=0;n<pos.length;n+=3){
    const x=pos[n]+p.u,y=p.v-pos[n+1]
    let best=0,index=0
    if(y<465&&pos[n+2]>18)peaks.forEach(([cx,cy,r],k)=>{
     const d=Math.hypot(1.46*(x-cx),.94*(y-cy))/r
     const w=1-T.MathUtils.smoothstep(d,.58,1.33)
     if(w>best){best=w;index=k+1}
    })
    weights.push(1-best,best,0,0);indices.push(0,index,0,0)
   }
   g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
   g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
   const mesh=new T.SkinnedMesh(g,mat);torso.add(mesh);f.a.updateMatrixWorld(true)
   const rig=new T.Skeleton(bones);mesh.bind(rig);local.push(rig)
   mesh.userData.atlas=true;mesh.boundingSphere=new T.Sphere(new T.Vector3(),1150)
   return
  }
  if(b&&legs.includes(p)){
   const pelvis=joint(root,p.u,p.v),shin=joint(p,p.u,827),foot=joint(shin,p.u,1082),weights=[],indices=[]
   const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
   for(let n=0;n<pos.length;n+=3){
    const y=p.v-pos[n+1],k=smooth((y-775)/104),a=smooth((y-1035)/94),hip=smooth((y-535)/146)
    indices.push(0,1,2,3);weights.push(hip-k,k-a,a,1-hip)
   }
   g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
   g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
   const mesh=new T.SkinnedMesh(g,mat);root.add(mesh);mesh.position.copy(p.position)
   f.a.updateMatrixWorld(true)
   const skeleton=new T.Skeleton([p,shin,foot,pelvis]);mesh.bind(skeleton);local.push(skeleton)
   mesh.userData.atlas=true;mesh.boundingSphere=new T.Sphere(new T.Vector3(0,-260,0),800)
   const shade=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{strength:{value:.8}},
    vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 q;uniform float strength;void main(){gl_FragColor=vec4(.008,.004,.006,strength*(1.-smoothstep(.12,1.,length(q))));}'
   })
   const pad=new T.PlaneGeometry(2.1,1.82)
   local.push(shade,pad)
   const shadow=part(f.a,pad,shade,0,0,0);shadow.rotation.x=-Math.PI/2;shadow.raycast=()=>{}
   p.pose=(i,load)=>{
    const {lift,forward}=f.plant?.[i]||{lift:0,forward:0}
    shadow.visible=f.entry===undefined;shadow.position.set((i?.95:-.95)-f.a.position.x,-1.336-f.a.position.y,forward*f.h/1254+.14)
    shade.uniforms.strength.value=.87-.66*lift
    const down=513-load-114*lift
    shin.position.x=foot.position.x=-f.a.position.x*627/f.h
    const reach=Math.min(512.98,Math.hypot(down,forward))
    const bend=Math.acos(T.MathUtils.clamp((reach*reach-258**2-255**2)/(2*258*255),-1,1))
    const pitch=Math.atan2(forward,down)+Math.atan2(255*Math.sin(bend),258+255*Math.cos(bend))
    p.rotation.x=-pitch;shin.rotation.x=bend;foot.rotation.x=pitch-bend-.14*lift
   }
   return
  }
  const mesh=part(p,g,mat,0,0,0);mesh.userData.atlas=true
 }
 const torso=joint(root,b?658:367,b?554:362),arms=[],legs=[],heads=[]
 if(b){
  volume(torso,[[0,240,1020,0,20],[110,165,1090,0,104],[244,135,1120,0,135],[280,323,1090,0,130],[370,420,887,0,129],[458,488,831,0,98],[543,542,785,0,76],[646,574,752,0,41],[985,570,743,-64,20],[1200,515,733,-76,4]],[[674,175,105,94],[527,150,65,71],[762,325,64,73],[626,377,61,70],[841,136,66,44],[423,129,50,31],[446,211,53,44],[909,231,69,54],[538,55,53,33],[730,56,62,34],[807,260,44,35],[966,326,46,27]])
 }else volume(torso,[[0,175,568,0,38],[64,90,627,0,85],[146,115,613,0,100],[224,221,510,0,92],[319,221,509,0,72],[400,248,488,0,53],[481,318,418,0,16]],[[377,98,53,62],[288,209,75,24],[446,209,75,24]])
 for(let s of [-1,1]){
  const right=s>0
  const leg=joint(root,b?658+s*89:366+s*77,b?569:379);legs.push(leg)
  const arm=joint(torso,b?650+s*267:365+s*204,b?280:124)
  const fore=joint(arm,b?right?948:354:right?639:94,b?right?513:463:401)
  arms.push([arm,fore])
  if(!b){
   const mirror=rows=>rows.map(([y,l,r,z,d])=>right?[y,731-r,731-l,z,d]:[y,l,r,z,d])
   volume(leg,mirror([[300,232,337,-20,16],[365,194,363,-19,54],[495,181,366,-25,73],[680,151,366,-18,65],[824,145,364,-20,62],[943,130,393,0,84],[1023,154,406,0,15]]))
   volume(arm,mirror([[52,110,215,4,6],[120,39,254,14,62],[203,33,241,27,74],[339,0,197,48,76],[449,0,159,67,42]]))
   volume(fore,mirror([[341,7,161,63,41],[426,0,171,69,77],[647,0,176,88,77],[798,0,176,104,69],[908,0,201,123,86],[1056,0,300,132,51],[1095,0,314,128,9]]))
  }else{
   volume(leg,right?[[484,682,780,-20,12],[604,663,832,0,74],[738,733,875,0,68],[821,745,862,8,64],[882,744,873,-5,58],[956,743,870,0,58],[1097,702,925,0,72],[1198,690,1040,24,88],[1254,684,1040,27,5]]:[[472,539,621,-20,11],[598,475,663,0,78],[737,459,611,0,76],[825,457,588,8,64],[905,425,569,-4,66],[974,402,565,0,65],[1070,364,575,0,66],[1189,246,586,23,88],[1254,242,560,26,5]])
   if(right){
    volume(arm,[[239,852,1077,-15,20],[363,816,1102,0,52],[481,833,1070,0,36],[568,901,1074,0,17]])
    volume(fore,[[491,873,1070,0,27],[636,901,1055,20,28],[853,915,1054,32,12]])
   }else{
    volume(arm,[[236,183,379,40,12],[308,170,446,43,78],[476,150,470,59,91],[530,157,472,60,30]])
    volume(fore,[[409,170,375,49,48],[494,162,356,60,68],[636,164,308,62,56],[756,172,268,65,41],[832,188,244,58,20]])
    const brace=group(fore,17,-207,99);brace.rotation.z=-.27
    part(brace,box,rust,0,0,0,78,332,52)
    for(const x of [-39,39])part(brace,round,rust,x,0,28,14,407,14)
    for(let i=0;i<2;i++){
     const axle=group(fore,(i?338:424)-fore.u,fore.v-(i?833:543),i?186:177)
     axle.rotation.y=-.68;axle.rotation.x=.39;axle.rotation.z=-.43
     const r=i?211:131
   cyl(axle,carbon,0,0,-64,47,136)
   const rotor=group(axle,0,0,.052);rotor.scale.setScalar(r);blades.push(rotor)
   part(rotor,blade,toothFace,0,0,0)
   for(const rad of [.286,.766,.87]){
    const ring=new T.TorusGeometry(rad,.009,5,64);local.push(ring);part(rotor,ring,rim,0,0,.067)
   }
   cyl(rotor,rust,0,0,.085,.266,.12);cyl(rotor,metal,0,0,.17,.139,.08,hex)
   for(let k=0;k<6;k++)cyl(rotor,metal,.203*Math.cos(k*1.047),.203*Math.sin(k*1.047),.157,.029,.052,hex)
    }
   }
  }
 }
 // Hot filings peel off the lower rim during the crossing stroke.
 let filings=()=>{}
 if(b){
  const sensorGeo=new T.SphereGeometry(1,14,10)
  const sensorMat=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide})
  const sensor=part(heads[0].head,sensorGeo,sensorMat,0,-7,63,51,77,33)
  sensor.userData.weak=true
  const count=152,lines=new T.BufferGeometry()
  const xyz=new T.Float32BufferAttribute(new Float32Array(count*6),3).setUsage(T.DynamicDrawUsage)
  const rgb=new T.Float32BufferAttribute(new Float32Array(count*6),3).setUsage(T.DynamicDrawUsage)
  lines.setAttribute('position',xyz);lines.setAttribute('color',rgb)
  const color=new T.LineBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
  const flecks=new T.LineSegments(lines,color)
  f.a.add(flecks);flecks.raycast=()=>{};flecks.frustumCulled=false
  local.push(sensorGeo,sensorMat,lines,color)
  const trail=Array.from({length:count},()=>({origin:new T.Vector3(),born:-10}))
  const v=new T.Vector3()
  let previous=-1
  filings=()=>{
   const dt=(f.age||0)%7.8-4.61
   flecks.visible=!f.cancelled&&dt>=0&&dt<1.06
   if(!flecks.visible){previous=-1;return}
   for(let k=0;k<count;k++){
    const time=.64*k/count,particle=trail[k],small=k%4===0
    if(previous<time&&dt>=time){
     const theta=3.32+1.41*((k*71)%101)/101
     const radius=small?128:207
     const axle=blades[small?0:1].parent
     axle.localToWorld(particle.origin.set(radius*Math.cos(theta),radius*Math.sin(theta),27))
     particle.born=time
    }
    const age=dt-particle.born,life=.18+.22*(k%17)/16
    const heat=Math.max(0,1-age/life)
    if(!heat||age<0){xyz.setXYZ(2*k,0,0,0);xyz.setXYZ(2*k+1,0,0,0);continue}
    for(let j=0;j<2;j++){
     const q=Math.max(0,age-j*(.012+.023*(k%7)/6))
     v.set(-(1.7+(k*31%47)*.152)*q,Math.sin(k*13)*4.9*q-10*q*q,(.5+Math.cos(k*5)*2)*q)
     v.add(particle.origin).sub(f.a.position)
     xyz.setXYZ(2*k+j,v.x,v.y,v.z)
     rgb.setXYZ(2*k+j,heat*(j?.9:2.3),heat**2*(j?.18:1.05),heat**4*.36)
    }
   }
   previous=dt;xyz.needsUpdate=rgb.needsUpdate=true
  }
 }
 // Root-anchored locks, with delayed motion increasing down each strand.
 let sway=()=>{}
 if(b){
  const g=new T.BufferGeometry(),points=[],colors=[],indices=[],locks=[]
  const roots=[[308,184,111,416],[1020,202,98,433],[492,279,156,486],[843,273,151,502],[368,110,118,228],[479,143,175,244],[570,95,176,245],[777,170,147,207],[600,123,144,251],[749,137,155,281],[555,233,131,361],[465,254,92,274],[851,232,111,366],[927,278,67,277],[392,161,71,213],[970,183,41,220],[693,362,131,404],[579,367,102,361],[797,361,103,321]]
  for(const [x,y,z,len] of roots)for(let i=0;i<17;i++){
   const a=points.length/3,s=Math.sign(x-666),c=.009+Math.random()**4*.069
   locks.push([a,x+Math.random()*32-16,y+Math.random()*34,z+Math.random()*26,len*(.67+.57*Math.random()),s,Math.random()*6,1.4+Math.random()*4.6])
   for(let j=0;j<=16;j++){
    for(let k=0;k<2;k++){points.push(0,0,0);colors.push(c,c*.78,c*.73)}
    const q=a+j*2
    if(j)indices.push(q-2,q-1,q,q,q-1,q+1)
   }
  }
  const pos=new T.Float32BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices)
  const silk=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  const hair=part(torso,g,silk,0,0,0);hair.raycast=()=>{};hair.frustumCulled=false;local.push(g,silk)
  // Clumps follow the shoulders with increasing delay toward their tips.
  const chains=roots.map((_,i)=>({theta:new Float32Array(6),speed:new Float32Array(6),k:55+17*Math.sin(i*4)}))
  let prior=0,drive=0
  sway=(t,dt,force)=>{
   if(!dt)return
   const n=Math.ceil(dt/.012),h=dt/n
   const swing=T.MathUtils.clamp((force-prior)/dt,-6,6)
   prior=force
   drive+=(swing-drive)*(1-Math.exp(-dt*12))
   chains.forEach(({theta,speed,k},i)=>{
    for(let sub=0;sub<n;sub++)for(let m=0;m<6;m++){
     const target=(m?theta[m-1]*.82:0)+.035*Math.sin(t*3+i*4-m*.7)-drive*(.044+.015*m)
     speed[m]+=h*((target-theta[m])*k-speed[m]*(8.3-.48*m))
     theta[m]=T.MathUtils.clamp(theta[m]+speed[m]*h,-1.22,1.22)
    }
   })
   let index=0
   for(const [a,x,y,z,len,s,phase,w] of locks){
    const {theta}=chains[Math.floor(index++/17)]
    let px=x-torso.u,py=torso.v-y,pz=z
    for(let j=0;j<=16;j++){
     const u=j/16,m=u*4.99,l=Math.floor(m)
     const tilt=theta[l]+(theta[l+1]-theta[l])*(m-l)+s*.12*Math.cos(3*u)+.155*Math.sin(8*u+phase+t*.95)+u*.15*Math.sin(2.6*t+phase*.34-u*4)
     if(j){
      px+=Math.sin(tilt)*len/16
      py-=Math.cos(tilt)*len/16
      pz+=(.19*Math.sin(t*2.1+phase-u*4)+.15*Math.abs(tilt))*len/16
     }
     const width=w*(1-u*u)
     pos.setXYZ(a+j*2,px,py,pz);pos.setXYZ(a+j*2+1,px+width*Math.cos(tilt),py+width*Math.sin(tilt),pz)
    }
   }
   pos.needsUpdate=true
  }
 }
 const eye=f.eyes[0]
 const anchor=b?heads[0].head:torso
 anchor.add(eye);eye.position.set((b?674:377)-torso.u,torso.v-(b?175:107),b?258:176)
 if(b)eye.position.set(0,0,111)
 eye.scale.multiplyScalar(.52)
 f.free=()=>{local.forEach(g=>g.dispose());mat.dispose()}
 let angle=0,last=0
 return (t,hit,wind=0)=>{
  const step=f.step||0,breath=Math.sin(t*1.45)
  const recoil=f.stun||0
  const cut=f.cut||0,coil=f.coil||0
  warning.value=f.open?.82+.18*Math.sin(t*22):.05*wind

  sway(t,Math.min(.08,Math.max(0,t-last)),-.7*coil+(f.power||0)*((f.sweep||0)*1.55-.55)-recoil*1.7+step*.52)
  angle+=Math.min(.085,Math.max(0,t-last))*(1-.88*recoil)*(5.4+wind*23+hit*28+cut*12);last=t
  blades.forEach((r,i)=>r.rotation.z=(i?1:-1.23)*angle)
  mat.emissive.setHex(f.hit>0?0xff6755:b?0x858184:0xcccccc)
  torso.rotation.set(.017*breath+.16*hit-.064*wind,.055*step+.12*wind-.12*hit,.014*breath+.034*step+.047*wind)
  torso.rotation.x-=recoil*.22;torso.rotation.z-=recoil*.18
  if(b){
   const pulse=Math.sin(2.25*t)
   const power=f.power||0,arc=f.sweep||0
   torso.rotation.y=.14*step+power*(-.23+.78*arc)-.35*coil
   torso.rotation.x=.42*(f.brace||0)+.19*(f.tuck||0)+.04*pulse+.11*power-.22*coil+.155*cut-.22*recoil
   torso.rotation.z=.05*step+power*(.075-.15*arc)-.18*recoil
   torso.position.z=power*41-88*coil+70*cut-32*recoil
   torso.rotation.z+=.047*step-.045*hit
   torso.scale.set(1+.028*pulse,1+.018*pulse,1+.046*pulse)
   heads.forEach(({head,rest,r},i)=>{
    const phase=t*(i?1.72+i*.053:1.64)+i*2.39
    const turn=Math.tanh(Math.sin(phase)*2.1),tilt=Math.sin(phase*.67)
    const thrust=i?Math.sin(phase*1.31):Math.cos(phase)*.55+hit*1.12-recoil*.76
    head.position.copy(rest)
    const focus=i?0:wind*.9
    head.position.z+=r*(.28*thrust+.22*focus)
    head.position.y+=r*.115*tilt
    head.rotation.set(.19*Math.sin(phase+.7)-.19*hit+.17*recoil,
     (i?.34:.22)*turn-.12*step,.20*tilt+(i?.07:-.18)*wind)
    if(!i){
     head.rotation.y+=.25*wind+.31*coil-.32*cut
     head.rotation.z*=1-focus
     head.rotation.x-=.15*wind
    }
   })
  }
  arms.forEach(([a,e],i)=>{
   const s=i?1:-1,active=b?!i:i
   if(b)legs[i].pose(i,f.load||38)
   else {legs[i].rotation.x=-s*.27*step
   legs[i].position.y=-(b?569:379)+54*Math.max(0,s*step)}
   a.rotation.x=.59*(f.brace||0)-.78*(f.tuck||0)+.15*s*step+.022*breath
   a.rotation.z=.016*s*breath
   e.rotation.x=-.04*s*step
   e.rotation.z=0
   if(b&&active){
    const power=f.power||0,q=f.sweep||0
    // Rotate around the vertical shoulder axis while keeping the cutting edge level.
    a.position.x=a.u-torso.u+power*105*q*q; a.rotation.order="YXZ"
    a.rotation.y=power*(-.39+1.06*q-.52*q**4)+.49*coil
    a.rotation.x-=power*(.54-.09*q-.11*Math.sin(q*Math.PI))-.22*recoil
    a.rotation.z+=power*(.06+.49*q*q)-.47*recoil
    a.rotation.x-=.89*coil
    e.rotation.x-=.48*coil+.15*power-.21*recoil
    e.rotation.z+=.12*power
    blades.forEach(({parent:axle},j)=>{
     axle.rotation.y=-.68+power*(1.19-1.49*q)
     axle.rotation.x=.39+.47*power+.94*coil
     axle.rotation.z=-.43+.18*power
    })
   }else if(active){
    a.rotation.x-=.42*wind+.64*hit
    a.rotation.z+=s*(.17*wind-.11*hit)
    e.rotation.x-=.27*wind+.09*hit
    e.rotation.z-=s*.20*hit
    a.rotation.z-=recoil*.48;e.rotation.x+=recoil*.31
   }else a.rotation.z+=s*.11*hit
  })
  f.a.updateMatrixWorld(true);filings()
 }
 }
 return {ready,build}
})()
