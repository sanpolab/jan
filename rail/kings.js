// Bind the old paintings to rest-space coordinates. The texture moves with each
// joint, even when the actor turns away. Only opaque interior pigments are used.
function riverPigment(T,root,id,atlas){
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert(),q=new T.Vector3(),materials=new Set()
 root.traverse(m=>{
  if(!m.isMesh||!m.material.map||m.userData.noPaint||m.material.userData.interior)return
  const g=m.geometry,v=g.attributes.position,st=[],mat=m.material
  const matrix=inv.clone().multiply(m.matrixWorld)
  for(let j=0;j<v.count;j++){
   q.fromBufferAttribute(v,j).applyMatrix4(matrix)
   st.push((id%3+.5+q.x/512)/3,(id%6<3?.75:.25)+q.y/1024)
  }
  g.setAttribute('paintUV',new T.Float32BufferAttribute(st,2))
  if(materials.has(mat))return
  materials.add(mat)
  const prev=mat.onBeforeCompile
  mat.customProgramCacheKey=()=>mat.userData.bone?"bone63":id===9||id===10?'weathered-62':'river-relief-3'
  mat.onBeforeCompile=shader=>{
   prev(shader)
   shader.uniforms.artist={value:atlas}
   shader.vertexShader='attribute vec2 paintUV; varying vec2 brush; varying float front;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbrush=paintUV;front=abs(normal.z);')
   shader.fragmentShader='uniform sampler2D artist; varying vec2 brush; varying float front;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec4 src=texture2D(artist,brush);
    float dense=smoothstep(.75,.99,src.a)*(1.-smoothstep(.45,.72,min(src.r,min(src.g,src.b))));
    vec3 under=diffuseColor.rgb;
    diffuseColor.rgb=mix(under,src.rgb*(1.25+under*2.)+under*.18,dense*(.42+.44*front));`)
   if(mat.userData.bone)shader.fragmentShader=shader.fragmentShader.replace("vec3 under=diffuseColor.rgb;","diffuseColor.rgb=diffuse*mix(vec3(.25),vec3(.62),smoothstep(.015,.58,diffuseColor.g)); vec3 under=diffuseColor.rgb;")
   if(id===9||id===10)shader.fragmentShader=shader.fragmentShader.replace('dense*(.42+.44*front)','dense*(.02+.04*front)')
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    float key=dot(normal,normalize(vec3(-.63,.76,.28)));
    outgoingLight*=.73+.49*smoothstep(-.35,.95,key);
    outgoingLight+=edge*vec3(.072,.115,.147)*smoothstep(-.4,.6,key);
    #include <opaque_fragment>`)
  }
 })
}
function riverKing(T,root,hide,id){
 const {group:B,scute:Q,surface:mat,ell:E,sweep:H,grid,spur:P,random:R,skin:S,plate:A,horn:K,tooth:F,black:D,iris:I,gum:G,mouth:M,tongue:L,bake,free}=anatomy(T,hide)
 const {PI,sin,cos,abs,max,pow}=Math,tau=PI*2,both=[-1,1],moves=[],trunk=B(root)
 const metal=mat(0xbf7944,.72,true,0x421f0b),rust=mat(0x7e4535,.92,true,0x361712),moss=mat(0x625838,.86,true,0x211d12)
 metal.metalness=.46;rust.metalness=.31
 // Blend into a boat-space aim, preserving the length of each link.
 const goal=new T.Vector3(),turn=new T.Quaternion()
 function aim(b,axis,x,y,z,blend){
  if(blend<=.001)return
  b.parent.worldToLocal(goal.set(x,y,z))
  goal.sub(b.position).normalize()
  turn.setFromUnitVectors(axis,goal)
  b.quaternion.slerp(turn,blend)
 }
 function loop(b,m,x,y,z,w,h,r,rot=0,weak=false){
  grid(b,m,22,7,(u,v)=>{
   const a=u*tau,d=r*cos(v*tau),X=(w+d)*cos(a),Z=r*sin(v*tau)
   return [x+X*cos(rot)+Z*sin(rot),y+(h+d)*sin(a),z-X*sin(rot)+Z*cos(rot),.8+.2*sin(a),u*2,v]
  },weak)
 }
 function strands(b,x,y,z,len,shade,num=5){
  const node=B(b,x,y,z)
  for(let i=0;i<num;i++){
   const dx=R()*14-7,h=len*(.43+R()*.62),k=3+R()*4
   H(node,shade,[[dx,0,0,k],[dx-6,-h*.36,3,k*.65],[dx+4,-h*.77,8,k*.43],[dx,-h,2,.1]],6,9,.22)
  }
  moves.push(({t,l,wind})=>node.rotation.set(.13*sin(t*3+x)-.32*l+.25*wind,0,.12*sin(t*4+x*.11)+.18*wind))
 }
 // Rows describe the axis, two offsets and asymmetric half-widths.
 function carve(b,m,rows,power=.72,alongZ=false,ridge=0){
  const signed=v=>Math.sign(v)*pow(abs(v),power)
  grid(b,m,44,4*(rows.length-1),(u,v)=>{
   const k=v*(rows.length-1),i=Math.min(rows.length-2,Math.floor(k))
   const [axis,x,y,w,h]=rows[i].map((q,j)=>q+(rows[i+1][j]-q)*(k-i))
   const a=u*tau,noise=.027*cos(15*a+v*16)+.017*sin(9*a-v*18)
   const t=signed(sin(a)),f=signed(cos(a)),r=1+noise+ridge*max(0,1-abs(t)*6)*max(0,f)
   const X=x+t*w*r,Y=y+f*h*r
   return [...(alongZ?[X,Y,axis]:[X,axis,Y]),.89+.09*f+noise*2,2*u,2*v]
  })
 }
 if(id===9){
  S.color.setHex(0x171a1d);A.color.setHex(0xe4dfcd);K.color.setHex(0xe2dbc7)
  S.roughness=1;A.roughness=.64;K.roughness=.84
  S.emissive.setHex(0x040505);A.emissive.setHex(0x23211f);K.emissive.setHex(0x302e28)
  A.color.setHex(0xc9c7ba);K.color.setHex(0xd8d0c2);A.userData.bone=K.userData.bone=true
  const fur=mat(0x18191e,.98,true,0x030305),ice=mat(0xcaf6ff,.2,false,0x66ceff)
  G.color.setHex(0x2c3d49);G.emissive.setHex(0x0f2839)
  // Tapered clumps, with an independent crest and guard hairs.
  for(let side of both){
   for(let j=0;j<9;j++){
    const z=-35-j*21,h=100-j*7,w=side*(38-2*j)
    Q(trunk,A,[[0,h,z+22],[w*1.65,h-13,z+6],[w*2,h-56,z-4],[w,h-22,z-37],[0,h-6,z-44]],20,9)
   }
  }
  const mane=B(trunk,0,0,-22)
  for(let j=0;j<180;j++){
   const t=R(),z=-178*t,y=81-51*t+R()*26,x=(R()-.5)*73,l=60+R()*90
   H(mane,fur,[[x,y-32,z,7],[x*1.22,y+12,z-25,6],[x*1.39,y+23,z-l*.46,4],[x*1.7,y-40*R(),z-l,.1]],5,7,.15)
  }
  const tail=B(trunk,0,-13,-237)
  H(tail,fur,[[0,0,0,22],[52,16,-89,24],[104,6,-144,18],[164,30,-164,10],[213,81,-128,.2]],16,22)
  for(let i=0;i<36;i++)H(tail,fur,[[42,12,-73,9],[84+R()*32,-18+R()*54,-144+R()*26,12],[146+R()*55,39*R(),-172+R()*30,.2]],6,9)
  moves.push(({t,wind,drive})=>{mane.rotation.x=.045*sin(3*t)+.17*drive;tail.rotation.y=-.34+.24*sin(2*t)-.51*wind+.44*drive})
  const neck=B(trunk,0,21,-35),skull=B(neck,0,2,153),jaw=B(skull,0,-31,9)
  neck.scale.set(1,1.09,1.04)
  skull.scale.set(.65,.79,1.08)
  carve(trunk,S,[[-286,0,-33,8,10],[-188,0,-20,94,56],[-112,0,-7,125,66],[-62,0,-14,123,81],[7,0,-31,83,60],[37,0,-21,7,4]],.73,true,.21)
  H(neck,S,[[0,-18,-68,59],[0,34,0,53],[0,25,58,41],[0,4,111,32],[0,2,153,34]],30,26,.08)
  for(const side of both){
   for(let j=0;j<6;j++){
    const x=side*(43-j*2),z=12+j*21,y=61-6*j
    Q(neck,A,[[0,y+10,z],[x,y-7,z+21],[x*1.18,y-49,z-22],[x*.55,y+5,z-42]],12,8)
   }
   for(let j=0;j<78;j++){
    const z=R()*136,y=65-z*.28+R()*17,x=side*(4+R()*37)
    H(neck,fur,[[x,y-26,z,6],[x*1.24,y+9,z-21,5],[x*1.6,y+10,z-54,3],[x*1.8,y-R()*68,z-102,.1]],5,6)
   }
  }
  // Long bony snout with a recessed V palate and a separate jaw hinge.
  carve(skull,S,[[-71,0,30,6,7],[-33,0,22,67,62],[7,0,22,79,58],[39,0,18,74,48],[69,0,9,53,42],[96,0,-1,45,33],[121,0,-8,49,27],[143,0,-13,43,21],[152,0,-18,29,14],[155,0,-18,1,1]],.64,true,.23)
  for(let i=0;i<9;i++){
   const z=26+i*12,y=68-i*6.7
   H(skull,K,[[-32,y-13,z-5,1],[-14,y-3,z,5],[0,y+5,z+6,6],[14,y-3,z,5],[32,y-13,z-5,1]],12,18,.137)
  }
  for(let side of both){
   H(skull,S,[[side*42,16,37,16],[side*83,17,25,19],[side*63,-35,63,12],[side*44,-77,73,2]],15,20,.11)
   for(let i=0;i<7;i++){
    P(skull,A,side*57,37-i*9,31,side*(33+5*sin(i)),16-i*4,-33,12)
    H(skull,S,[[side*34,11-i*3,109+i*4,5],[side*43,1-i*4,119+i*3,5],[side*37,-14-i*3,137+i,.6]],10,10,.1)
   }
   H(skull,K,[[side*10,2,143,3],[side*19,9,144,6],[side*30,5,144,5],[side*34,-13,146,1]],10,14,.13)
  }
  E(skull,M,0,-69,34,61,75,21,0,.07,24,true)
  E(skull,ice,0,-64,67,42,47,10,0,.08,22,true)
  const palate=mat(0x52788d,.43,false,0x295f86)
  L.userData.interior=G.userData.interior=true
  L.color.setHex(0x71adc4);L.emissive.setHex(0x468db3)
  grid(jaw,palate,24,24,(u,v)=>{
   const a=tau*u,w=53-12*v-34*v*v
   return [w*sin(a),-7-9*v+15*cos(a),v*166,.73+.13*sin(a*9),u,v]
  },true)
  E(jaw,L,0,5,76,27,13,76,0,.09,24,true)
  for(let j=-3;j<=3;j++)H(jaw,L,[[j*6,6,29,4],[j*6,17,73,3],[j*4,9,114,2],[j*2,2,141,.1]],7,12,.18)
  for(let j=-2;j<=2;j++)H(jaw,K,[[j*6,-9,140,7],[j*4,-10,157,6],[j*3,-3,173-abs(j)*5,1]],9,11,.12)
  for(let j=0;j<7;j++)H(skull,palate,[[-38,-26,52+j*12,6],[0,-22,57+j*12,10],[38,-26,52+j*12,6]],9,12,.13)
  for(let s of both)H(skull,G,[[s*56,-28,49,12],[s*46,-61,67,10],[s*38,-103,75,4],[s*25,-125,66,.1]],12,14)
  // Saliva bridges both jaws. Recompute the lower anchor in skull space.
  const moisture=mat(0xb99982,.16,false,0x1c110c)
  moisture.transparent=true;moisture.opacity=.62;moisture.depthWrite=false
  const cords=[]
  for(let side of both)for(let j=0;j<4;j++){
   const pin=B(skull,side*(47-3*j),-37,84+14*j)
   H(pin,moisture,[[0,0,0,1.5],[side*2,-36,1,.72],[side*3,-76,2,.44],[0,-100,0,1.4]],7,10,.032)
   cords.push([pin,new T.Vector3(side*(34-4*j),0,82+14*j)])
  }
  const glisten=new T.Vector3(),down=new T.Vector3(0,-1,0)
  const updateSaliva=()=>{
   for(let [pin,anchor] of cords){
    glisten.copy(anchor).applyQuaternion(jaw.quaternion).add(jaw.position).sub(pin.position)
    pin.scale.y=glisten.length()/100
    pin.quaternion.setFromUnitVectors(down,glisten.normalize())
   }
  }
  for(let s of both){
   H(skull,G,[[s*50,-38,73,9],[s*44,-65,78,7],[s*36,-92,97,5],[s*22,-121,107,2]],11,12,.13)
   for(let j=0;j<9;j++){
    const dx=s*(35+j*2)
    H(skull,A,[[dx,20-j*4,84,1],[dx+s*9,16-j*4,74,3],[dx+s*24,23-j*4,50,1]],9,10,.11)
   }
   for(let j=0;j<3;j++)H(skull,S,[[s*9,1-j*3,147,1],[s*21,5-j*3,152,2.7],[s*34,-6-j*3,147,1]],9,10,.13)
   const lid=B(skull,s*54,44,79)
   H(lid,A,[[-s*13,-6,1,2],[0,0,3,5],[s*14,7,-2,2]],12,14,.08)
   moves.push(({t,l,wind})=>lid.position.y=44-6*pow(max(0,cos(t*2.3)),32)-2.7*wind+2*l)
  }
  const hideEye=ice
  for(let s of both){
   E(skull,D,s*53,37,70,14,7,10,s*.48,.08,18,true)
   E(skull,hideEye,s*54,38,80,9,5,4,s*.2,0,18,true)
   E(skull,D,s*54,38,83,1,3,1)
   H(skull,K,[[s*26,29,85,6],[s*47,43,80,7],[s*74,60,50,4]])
  }
  for(let s of both){
   H(skull,A,[[s*63,6,-9,19],[s*32,37,35,12],[s*29,18,93,9],[s*22,8,137,2]])
   H(skull,S,[[s*36,26,84,6],[s*58,30,75,7],[s*77,42,48,2]],12,14,.11)


   E(skull,D,s*22,-4,149,7,5,3,s*.5,.08,16)
   H(skull,K,[[s*12,37,61,5],[s*43,54,35,14],[s*68,74,10,8],[s*52,116,4,.3]],15,18,.12)
   const broken=s===1
   Q(skull,A,[[s*2,81,-2],[s*51,69,9],[s*61,54,63],[s*18,40,99],[s*3,36,88]],10,8)
   H(skull,K,broken?[[s*49,53,2,24],[s*106,89,-22,19],[s*173,134,-37,15],[s*186,155,-42,14],[s*187,156,-42,.2]]:
    [[s*49,53,2,24],[s*107,92,-24,19],[s*183,119,-42,15],[s*263,167,-59,11],[s*291,232,-60,6],[s*275,284,-43,.3]],18,36,.072)
   for(let i=0;i<(broken?1:4);i++){
    const x=99+i*49,h=broken?192+i*18:[199,301,266,246][i],y=85+i*23
    H(skull,K,[[s*x,y,-19-i*11,13],[s*(x+7),y+42,-23-i*10,9],[s*(x-9),h-26,-30,5],[s*(x-41),h,0,.1]],12,19,.07)
    if(i===1)H(skull,K,[[s*(x+4),y+34,-30,7],[s*(x+36),y+62,-37,4],[s*(x+44),y+95,-54,.1]],9,12)
   }
   if(broken)for(let j=0;j<4;j++)P(skull,K,183+j*3,149,-40+j*2,3+j*2,19-j*3,-4,4)
   H(skull,G,[[s*57,-19,4,13],[s*53,-30,81,11],[s*42,-36,130,10],[0,-37,148,9]],13,20,.08)
   H(jaw,S,[[s*57,0,0,16],[s*41,-8,59,13],[s*19,-11,135,10],[0,-9,159,12]],17,21,.085)
   H(jaw,G,[[s*53,5,0,7],[s*34,4,85,7],[s*20,1,136,8],[0,4,161,8]])
   for(let j=0;j<12;j++){
    let x=s*(49-max(0,j-7)*8),z=38+j*10,len=j===9?56:j===6?33:10+R()*13,w=j===9?11:5
    H(skull,F,[[x,-30,z,w],[x,-43,z+3,w*.74],[x-s*2,-39-len*.65,z+4,w*.44],[x-s*2,-40-len,z,.09]],11,10,.036)
    P(jaw,F,s*(45-j*2.85),0,z,s*(-3),12+R()*12,1,4)
   }
   for(let j=0;j<6;j++){
    const x=s*(4+j*7),z=148-10*(j/5)**2
    E(skull,G,x,-34+R()*3,z,6,8,6,0,.16,12)
    P(skull,F,x,-35,z,-s*1.9,-10-9*R(),2,3.8)
   }
   strands(skull,s*75,15,-9,164,G,9)
   strands(skull,s*89,6,-29,124,moss)
   const hip=B(trunk,s*33,-12,-191),hock=B(hip,s*22,-93,31)
   H(hip,S,[[0,14,0,28],[s*9,-27,21,35],[s*22,-90,31,19]],15,14)
   H(hock,A,[[0,0,0,20],[s*6,-62,-58,12],[s*11,-118,-43,10],[s*12,-148,-26,8]],12,14)
   for(let n of both)H(hock,K,[[s*12,-140,-31,10],[s*12+n*7,-159,-18,9],[s*12+n*10,-166,6,.3]],10,9)
   for(let j=0;j<6;j++){
    const z=-67-18*j,w=90-8*j
    H(trunk,A,[[s*w,37,z,7],[s*(w+54),-8,z+2,9],[s*(w+36),-53,z-4,6],[s*21,-91+j*6,z-11,3]],10,14,.07)
   }
   moves.push(({t,wind,drive})=>{
    hip.rotation.x=.26*s+.1*s*sin(t*3)+.6*wind-.87*drive
    hock.rotation.x=-.83*wind+.49*drive
   })
   const fore=B(trunk,s*64,7,-77),wrist=B(fore,s*56,-87,70)
   for(let j=0;j<3;j++){
    let x=s*(6+j*22),y=32-j*21
    Q(fore,A,[[x-s*27,y+11,22],[x+s*9,y+66-j*7,-29],[x+s*48,y+84-j*14,-65],[x+s*42,y-8,2],[x+s*6,y-31,51]],24,17)
   }
   Q(wrist,K,[[-32,-5,21],[0,29,11],[34,-5,16],[19,-48,72],[0,-75,91],[-17,-51,75]],24,18)
   Q(skull,A,[[s*28,48,83],[s*87,94,18],[s*71,42,64],[s*43,27,73]],13,9)
   H(fore,S,[[0,0,0,57],[s*58,-21,-13,33],[s*56,-87,70,25]],22,20,.084)
   E(fore,S,0,16,-22,59,80,53)
   for(let j=0;j<3;j++){
    const y=60-26*j
    Q(fore,A,[[s*7,y+15,32],[s*55,y+22,14],[s*84,y-23,24],[s*62,y-48,42],[s*21,y-17,55]],21,14)
   }
   H(wrist,S,[[0,0,0,34],[0,-47,61,23],[0,-74,102,41]],18,17,.1)
   fore.scale.set(.78,1.05,.87)
   for(let j=-2;j<=2;j++){
    H(wrist,S,[[j*11,-66,86,14],[j*18,-83,121,10],[j*22,-101,138,6]])
    H(wrist,K,[[j*22,-98,136,11],[j*23,-102,163,8],[j*23,-126,178,4],[j*22,-143,174,.1]],10,12)
   }
   moves.push(({t,wind,drive,dir,blow})=>{
    const plant=blow(-.06+s*dir*.04,.42,.21,.65)
    fore.rotation.set(-s*.17+.72*wind-.94*drive,s*.19*wind,s*(.34+.23*wind-.19*plant))
    wrist.rotation.x=-.58*wind+.64*plant-.24*blow(.26,.23,.07,.51)
   })
  }
  moves.push(({wind,l,t,u,blow,dir,drive})=>{
   const lift=blow(.065,.236,.12,.565),chomp=blow(.08,.16,.12,.49)
   trunk.rotation.y=dir*(.13*wind-.17*lift)
   trunk.rotation.x=.09*wind+.12*drive-.23*lift
   neck.rotation.set(.26*wind+.49*drive-.53*lift+.039*sin(3*t),dir*.34*(wind-lift),dir*.21*lift)
   skull.rotation.set(-.18*wind+.51*lift+.04*cos(t*3),-dir*.24*wind,dir*.14*wind)
   jaw.rotation.x=.43+.09*wind+.84*drive-.87*chomp+.03*sin(4*t)
  })
  moves.push(updateSaliva)
 }else if(id===10){
  const cloth=mat(0x51443e,1,true,0x060404),visor=mat(0xff6e0c,.39,false,0xff4502),core=mat(0xffbe38,.32,false,0xff8809)
  S.color.setHex(0x493b33);A.color.setHex(0x27282b);metal.color.setHex(0x464444);metal.metalness=.63;metal.roughness=.72
  rust.color.setHex(0x805034);S.emissive.setHex(0x090605);A.emissive.setHex(0x090909);metal.emissive.setHex(0x101010)
  const helmet=B(trunk,0,173,74)
  H(trunk,S,[[0,109,-9,51],[0,151,17,45],[0,176,65,32]],18,15)
  for(const side of both){
   for(let j=0;j<3;j++){
    const x=side*(21+j*22)
    H(trunk,visor,[[x*.48,18,91,3],[x*.84,53,96,3],[x,76,103,.3]],7,11)
   }
  }
  // Individual torn strips pivot under the shoulder seam.
  const cloak=B(trunk,0,117,-41)
  for(let j=0;j<23;j++){
   const w=j/11-1,l=258+R()*130,fold=R()*14
   grid(cloak,cloth,7,18,(u,v)=>{
    const x=w+(u-.5)*.12,h=v*(l-34*Math.abs(u-.43)-13*sin(13*u+j)*v**6)
    return [x*(123+v*112),-h+27*(1-x*x),-24-97*v-104*v*v+19*x*x+fold*cos(x*37+v*4),.48+.31*cos(x*37+v*4),u*.38,2*v]
   })
  }
  moves.push(({t,punch,l,wind})=>{cloak.rotation.set(.02+.052*sin(t*3)+.16*(punch+l),.09*sin(t*2)+.25*wind,0)})
  carve(trunk,S,[[-129,0,-27,22,12],[-91,0,-27,94,65],[-48,0,-22,86,71],[-24,0,-16,89,75],[47,0,-7,127,94],[111,0,-14,147,92],[142,0,-25,117,65],[159,0,-23,58,12]],.63)
  for(let i=0;i<6;i++){
   const y=-65+i*21
   H(trunk,A,[[-96,y+6,19,7],[-70,y,47,10],[0,y-9,61+i*4,6],[65,y,52,9],[98,y+13,15,4]],13,21,.15)
  }
  carve(trunk,metal,[[53,0,74,31,9],[63,0,67,64,30],[99,0,57,92,47],[122,0,49,97,39],[141,0,31,69,25]],.61)
  // Forged hexagonal cage. Only the fire behind the grille is vulnerable.
  const vessel=B(helmet)
  for(let j=0;j<8;j++){
   const a=j*PI/4,x=39*sin(a),z=39*cos(a)
   H(helmet,metal,[[x*.82,-54,z*.82,5],[x,-27,z,4],[x,35,z,4],[x*.72,55,z*.72,5]],8,10)
   H(vessel,j%3?visor:core,[[x*.32,-41,z*.34,12],[x*.52,-10,z*.5,13],[x*.41,16,z*.4,7],[x*.59,36+11*sin(j),z*.52,.3]],8,12,.15,true)
  }
  E(vessel,core,0,-12,0,20,31,20,0,.15,18,true)
  for(const [y,r] of [[-51,37],[-41,39],[8,40],[42,42],[50,39]]){
   H(helmet,y===8?rust:metal,Array.from({length:9},(_,i)=>[r*sin(i*PI/4),y,r*cos(i*PI/4),y===8?2.4:5]),8,24)
  }
  H(helmet,A,[[0,46,0,51],[0,54,0,43],[0,70,0,19],[0,73,0,11]],8,6)
  H(helmet,metal,[[0,-58,0,21],[0,-52,0,40],[0,-46,0,37]],8,5)
  loop(helmet,rust,0,84,0,12,15,3)
  moves.push(({t})=>{vessel.scale.y=.92+.1*sin(t*13)+.06*cos(t*21);vessel.rotation.y=t*.85;core.emissiveIntensity=1.9+.44*sin(t*17)})
  function links(b,n,curve){
   for(let i=0;i<n;i++){
    let [x,y,z]=curve(i)
    loop(b,rust,x,y,z,9,15,3.6,i%2?1:.15)
   }
  }
  for(let s of both){
   const heavy=s===-1
   const drag=B(trunk,s*68,87,-43)
   links(drag,25,j=>[s*(21*sin(j*.21)+j*2),-Math.min(320,j*18),-j*7-Math.max(0,j-17)*12])
   moves.push(({t,wind})=>drag.rotation.y=.15*sin(3*t+s)+.36*wind)
   let arm=B(trunk,s*70,92,-8),elbow=B(arm,s*69,-99,4),fist=B(elbow,s*12,-91,31)
   arm.scale.set(heavy?.77:.43,1.38,heavy?.89:.57)
   if(heavy){
    fist.scale.set(1.64,1.14,1.36)
    elbow.scale.set(1.31,1.06,1.14)
    for(let j=0;j<3;j++){
     const y=-47-22*j
     Q(elbow,metal,[[-54,y+34,32],[-22,y+25,73],[42,y+27,69],[58,y-10,16],[17,y-24,73],[-41,y-11,63]],37,12)
     for(let i=0;i<4;i++)E(elbow,rust,i*22-34,y+14,79,4,4,5)
    }
   }
   carve(arm,S,[[-74,s*41,-8,39,42],[-26,s*29,-12,64,68],[21,s*17,-11,63,73],[52,s*7,-12,43,59],[67,-s*11,-21,24,22],[69,-s*14,-21,1,2]],.76)
   for(let j=0;j<4;j++){
    H(arm,A,[[s*(36+j*8),28-8*j,-58,8],[s*(47+8*j),31-j*10,0,11],[s*(42+j*9),14-j*10,48,6]],9,16,.16)
    E(arm,metal,s*(38+j*7),11-j*10,49,6,6,8)
   }
   Q(arm,metal,[[-s*15,51,42],[s*8,79,8],[s*67,68,-28],[s*96,33,-14],[s*88,5,40],[s*46,-16,76],[s*2,2,67]],72,17)
   Q(arm,A,[[s*34,-10,69],[s*98,23,32],[s*105,-34,16],[s*76,-76,12],[s*42,-65,49]],45,11)
   for(let j=0;j<5;j++)E(arm,K,s*(10+16*j),12+5*j,76-j*6,4,4,5)
   if(heavy)Q(elbow,metal,[[-s*23,-19,31],[s*42,-4,25],[s*67,-26,12],[s*58,-78,45],[s*33,-89,74],[-s*22,-74,64]],35,14)
   H(arm,S,[[0,0,0,51],[s*42,-39,-8,58],[s*69,-99,4,41]],22,23,.09)
   if(heavy){
   H(elbow,A,[[0,0,0,44],[s*15,-36,18,51],[s*12,-91,31,37]],22,21,.087)
   for(let i=0;i<4;i++)E(elbow,metal,s*11,-67-i*7,29,43,7,45)
   carve(fist,S,[[-67,0,2,23,24],[-58,0,4,43,38],[-12,0,3,48,42],[11,0,0,37,35]],.49)
   for(let i=-1.5;i<2;i++){
    carve(fist,A,[[-68,i*21,25,9,12],[-58,i*22,32,11,19],[-25,i*21,30,11,21],[-15,i*20,24,8,14]],.54)
    for(let j=0;j<3;j++)H(fist,rust,[[i*21-9,-47+j*4,49,1],[i*21,-45+j*4,52,1.5],[i*21+9,-48+j*4,48,1]],6,5)
    E(fist,S,i*21,-55,39,10,12,13,0,.09,16)
   }
   E(fist,S,-s*33,-15,24,17,37,18,s*.7,.09,16)
   }else{
    H(elbow,S,[[0,0,0,30],[s*12,-29,18,25],[s*12,-90,31,12]],14,16)
    H(fist,S,[[0,6,0,13],[0,-22,12,23],[0,-41,18,17]])
    for(let j=-2;j<=2;j++)H(fist,S,[[j*8,-28,15,6],[j*12,-57,24,4],[j*14,-77,41,3],[j*11,-89,56,.1]],8,11)
   }
   links(arm,10,j=>[s*(7+j*8),39-j*12,47+14*sin(j*.36)])
   links(elbow,7,j=>[s*(j*14-28),-j*8,50+11*sin(.5*j)])
   const chain=B(fist,s*24,-39,0);links(chain,8,j=>[6*sin(j*.41),-16*j,4*j])
   const leg=B(trunk,s*33,-77,-31)
   leg.scale.set(.48,1.29,.68)
   H(leg,S,[[0,0,0,56],[s*22,-66,61,50],[s*29,-139,13,33]],20,18,.1)
   E(leg,A,s*29,-147,53,52,30,72)
   for(let i=-2;i<=2;i++)P(leg,K,s*29+i*18,-148,98,i*2,-12,48,12)
   const foreAxis=elbow.position.clone().normalize(),wristAxis=fist.position.clone().normalize()
   moves.push(({u,t,punch,l,dir,load,blow})=>{
    const first=!heavy,k=first?punch:l,prep=load(first?-1.52:0,first?1.56:1.17,.52),lag=blow(first?-1.35:.19,.27,.07,.59)
    arm.rotation.set((heavy?.55:-.18)+.58*prep-1.69*k,s*(.26*prep-.52*k),s*((heavy?.32:.09)+.61*prep-.26*k))
    elbow.rotation.x=(heavy?-1.13:-.21)-.71*prep+.47*k;fist.rotation.set(.22+.14*k,0,s*.38*lag)
    aim(arm,foreAxis,s*.54,-.51,-1.89,.89*k)
    aim(elbow,wristAxis,0,-.91,-1.05,k)
    chain.rotation.x=.55+.45*prep+1.55*k-1.7*lag+.11*sin(t*3)
    chain.rotation.z=-s*(.68*prep-.76*lag)
    leg.rotation.z=s*.12;leg.rotation.x=-.29+s*.24+s*.46*sin(7*u)*max(0,Math.min(1,(-u-3)*2))
   })
  }
  for(let j=0;j<2;j++)links(trunk,18,i=>[-105+12*i,-28-17*j+8*i-33*sin(i*.18),106-32*pow((i-8)/8,2)])
  links(trunk,17,i=>[16+59*sin(i*.175),-46-95*sin(i*.197),74+12*sin(i*.35)])
  for(let j=-2;j<=2;j++)strands(trunk,29*j,6,74,135+R()*60,moss,7)
  loop(trunk,metal,-32,85,102,15,15,4)
  moves.unshift(({t,wind,punch,l,dir})=>{trunk.rotation.x=.29+.08*l;trunk.rotation.y=-.21+.3*wind-.31*(punch-l);helmet.rotation.y=-.89*trunk.rotation.y;helmet.rotation.x=-.27+.05*sin(t*2)-.16*wind;visor.emissiveIntensity=1.52+.21*sin(t*7)+.18*sin(31*t)+3.3*abs(wind)})
 }else{
  S.color.setHex(0x894c9e);A.color.setHex(0x62529b)
  const fin=mat(0xa359bb,.67,true,0x39225b),gill=mat(0xf889ef,.57,true,0xa63282),aqua=mat(0x4ebec7,.25,false,0x149499)
  const eye=B(trunk,0,113,11)
  carve(trunk,A,[[-103,0,-32,9,22],[-59,0,-38,43,49],[18,0,-32,72,57],[71,0,-31,118,69],[102,0,-32,97,50],[148,0,-19,18,18]],.84)
  eye.scale.set(.85,1.14,1)
  carve(eye,S,[[-107,0,6,4,7],[-53,0,0,39,44],[-19,0,-2,71,60],[5,0,-7,82,59],[37,0,-4,56,46],[77,0,-1,9,9]],.67)
  E(eye,D,0,0,56,36,29,16,0,.04,24,true)
  E(eye,aqua,0,0,65,25,28,17,0,.023,28,true)
  E(eye,D,0,0,81,3.5,25,2,0,0,18,true)
  const vein=mat(0x731d58,.46,false,0x340724)
  const tear=mat(0xbaffff,.11,false,0xabeefe)
  E(eye,tear,-9,10,82,2.8,3.5,1.7)
  E(eye,tear,-13,6,82,1,1.4,1)
  for(let s of both){
   const lid=B(eye,0,s*32,64)
   H(lid,S,[[-42,-s*31,0,1],[-20,-s*7,9,7],[0,0,11,6],[20,-s*7,9,7],[42,-s*31,0,1]],13,24,.07)
   for(let j=0;j<12;j++){
    let x=(j-5.5)*5
    H(lid,vein,[[x,s*(4-abs(x)*.34),13,1.4],[x*1.36,s*12,6,.8],[x*1.77,s*21,1,.1]],6,9)
   }
   moves.push(({t,l})=>{lid.rotation.x=s*(.2+.52*l);lid.position.y=s*(32-9*l-12*pow(max(0,sin(t*2)),31))})
   for(let i=0;i<7;i++){
    H(eye,A,[[s*(7+i*6),-34,56,6],[s*(8+i*6),-54,72,4],[s*(1+i*7),-88+4*i,59,.1]],11,13,.1)
   }
  }
  const glint=mat(0xcaffff,.19,false,0x44b9bb)
  for(let j=0;j<68;j++){
   let a=(j+.8*R())*tau/68,r=.59+R()*.39
   H(eye,j%3?glint:A,[[6*cos(a),11*sin(a),81,.45],[14*cos(a),18*sin(a),78,.82],[r*22*cos(a),r*27*sin(a),72,.25]],5,4)
  }
  for(let j=0;j<28;j++){
   let a=j*tau/28
   P(eye,aqua,6*cos(a),12*sin(a),80,13*cos(a),11*sin(a),-6,1.2)
  }
  for(let s of both){
   for(let j=0;j<3;j++)H(eye,A,[[s*62,6,39,5],[s*31,s*(22+j*7),62,7],[0,s*(32+j*7),63,6],[-s*33,s*(21+j*7),59,6],[-s*59,4,41,2]],11,19,.09)
   for(let j=0;j<6;j++){
    const h=134-j*14
    H(eye,S,[[s*14,35-j*5,0,12],[s*(16+j*13),h*.6,-14,7],[s*(7+21*j),h,7,.2]],10,11,.09)
    let x=119+R()*23,y=53-j*22
    H(eye,gill,[[s*35,-20,57,6],[s*80,y*.69-18,62,4],[s*x,y,48,.1]],9,11)
    for(let k=0;k<6;k++)P(eye,gill,s*(72+7*k),y*(.56+k*.07)-19+3*k,61,s*11,13*(k%2?1:-1),1,2)
   }
   for(let j=0;j<2;j++){
    let wing=B(trunk,s*48,60-j*45,-38)
    function sheet(u,v){
     const w=sin(PI*u*.94)**.77,crest=(j?64:110)*w+u*(j?-112:98)+37-j*21
     return [s*((j?184:207)*u-46*v*u-29*u*u*abs(sin(v*PI*6))),crest-v*(181-34*j)*(w+.56*u)+4*sin(32*u)*v+4*sin(PI*v*6),-60*u+11*sin(32*v+3*u)*w,.75+.22*sin(v*35+u*4),u*2,v]
    }
    grid(wing,fin,36,26,sheet)
    for(let i=0;i<7;i++)H(wing,A,Array.from({length:12},(_,n)=>[...sheet(n/11,i/6).slice(0,3),6-4.9*n/11]),8,20)
    for(let i=0;i<7;i++){
     let [x,y,z]=sheet(1,i/6)
     H(wing,A,[[x-s*9,y+6,z,3],[x,y,z,2.5],[x+s*(24+16*sin(i*2)),y+28-13*i,z+6,.1]],8,9,.13)
    }
    for(let i=0;i<21;i++){let [x,y,z]=sheet(.12+R()*.78,R());E(wing,aqua,x,y,z+6,1.7,2.3,2,0,0,7)}
    moves.push(({t,u,l,brace})=>wing.rotation.set(.12*sin(t*2+j)+.24*brace,s*(.13*sin(2*t-j)+1.04*brace-.73*l),s*(.1*sin(t*2-j)+.47*brace-.32*l)))
   }
   // Two long barbed feelers sweep in from opposite sides before the central strike.
   let whipRoot=B(trunk,s*57,67,31)
   for(let n=0;n<9;n++){
    const seg=whipRoot,axis=new T.Vector3(0,-1,0),r=16-n*.91
    H(seg,S,[[0,4,0,r],[0,-22,0,r+1],[0,-48,0,r-1]],13,10,.12)
    for(let j of both){
     P(seg,fin,j*(r-2),-19,2,j*17,18,6,5)
     H(seg,aqua,[[j*r*.67,1,r*.7,1.5],[j*r*.86,-26,r*.61,2.1],[j*r*.67,-45,r*.72,.5]],6,5)
    }
    if(n===8)for(let j of both)H(seg,K,[[j*5,-32,0,9],[j*18,-58,7,6],[j*5,-84,11,.15]])
    moves.push(({t,u,dir,brace,drive})=>{
     const t0=s===dir?-2.02:-1.33,dt=u-t0
     const ramp=(a,b)=>{let v=Math.max(0,Math.min(1,(dt-a)/(b-a)));return v*v*(3-2*v)}
     const wind=ramp(-.84,-.47)*(1-ramp(-.31,-.12))
     const cast=ramp(-.38+.014*n,-.12+.013*n)*(1-ramp(.09,.51))
     seg.rotation.set(-.12*sin(4*t+.68*n)-.08,0,s*((n===0?.75+1.18*wind+.99*brace-.59*drive:-.12-.32*brace)+.16*cos(t*3-.68*n)))
     aim(seg,axis,s*(.32-1.5*dt),-.71,-.88,.99*cast)
    })
    whipRoot=B(seg,0,-45,0)
   }
   for(let i=0;i<7;i++){
    let b=B(trunk,s*(9+i*10),73-i*7,38-i*4),length=58-3*i
    for(let j=0;j<6;j++){
     let link=b,axis=new T.Vector3(0,-1,0),w=(14-i*.95)*(1-j*.15)
     H(link,i%2?S:A,[[0,5,0,w],[0,-length*.49,3,w*.97],[0,-length-3,0,j===5?.16:w*.85]],10,7,.09)
     if(j<5)for(let v=0;v<3;v++)E(link,v?gill:aqua,s*w*.3,-v*length*.32,w*.92,2.1,2.7,2,0,0,7)
     moves.push(({t,u,dir,blow,load,brace})=>{
      const at=(s===dir?-2.02:-1.33),whip=i>=3?blow(at+j*.014,.31,.07,.52):blow(.01*j,.32,.19,.77)
      const draw=i>=3?load(at,.74,.42):brace
      const angle=(j===0?.13*i:0)+.17*sin(3.1*t+i-j*1.17)
      link.rotation.set(-.19*cos(t*3+i-j*.87)*(1-whip)+(j===0?.57*draw-1.48*whip:0),0,s*(angle*(1-.94*whip)+(j===0?.97*draw:-.23*draw)))
      aim(link,axis,s*(.11+.135*i),-.95+(i%3)*.23,-.7,whip*.96)
     })
     b=B(link,0,-length,0)
    }
   }
  }
  moves.push(({t,l,pulse})=>{eye.rotation.y=.21*sin(t*2);eye.rotation.x=.12*cos(t*3);aqua.emissiveIntensity=.69+l*1.6+1.1*pulse(-2.02,.44,.31)+1.1*pulse(-1.33,.45,.28)})
 }
 bake()
 // Waist and rib cage are reshaped in bone space. Preserve reach, visor,
 // antler span and the round cross sections of the linked chains.
 function fit(b,width,depth){
  for(const mesh of b.children){
   if(!mesh.isMesh)continue
   const g=mesh.geometry,p=g.attributes.position
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    p.setXYZ(i,x*width(y,z),y,z*depth)
   }
   g.computeVertexNormals();g.computeBoundingSphere()
  }
 }
 if(id===9){
  fit(trunk,(y,z)=>.37+.22*Math.exp(-(((z+82)/59)**2)),1)
 }else if(id===10){
  fit(trunk,y=>.59-.25*Math.exp(-(((y+12)/72)**2)),.69)
 }else{
  fit(trunk,y=>.55+.22*Math.exp(-(((y-73)/43)**2)),.76)
 }
 return {free,pose(q){for(const fn of moves)fn(q)}}
}

function piranhaShoal(T,root,hide){
 const {group:B,scute:Q,skin:S,plate:A,black:D,iris:I,tooth:F,ell:E,spur:P,grid,bake,free}=anatomy(T,hide)
 const {sin,cos,PI}=Math,fish=[],template=B(root),tail=B(template,0,0,-86),jaw=B(template,0,-12,34)
 S.emissive.setHex(0xc9a895);F.emissive.setHex(0x9a7853)
 Q(template,S,[[-51,23,21],[0,104,-28],[51,23,21],[49,-33,26],[0,-76,49],[-49,-33,26]],104,69)
 for(let side of [-1,1])Q(template,A,[[side*21,38,65],[side*67,105,-47],[side*55,22,29],[side*14,7,75]],19,10)
 E(template,D,0,-10,84,43,50,23,0,.08,15)
 for(let side of [-1,1]){
  grid(template,A,12,6,(u,v)=>[side*(38+u*78),-29+79*v*sin(PI*u)-31*u,8-47*u+3*cos(29*v),.81+.18*cos(29*v),u,v])
  for(let j=0;j<4;j++)P(template,F,side*(8+j*9),23-j*4,99,-3*side,-21-13*(j%2),6,4)
  for(let j=0;j<5;j++)P(template,A,side*28,38-j*11,70,side*32,23-j*3,-23,8)
 }
 E(jaw,A,0,-34,34,44,19,49,0,.06,14)
 for(let s of [-1,1]){
  for(let row=0;row<3;row++)for(let j=0;j<5;j++){
   const y=24-15*row,z=38-j*17,x=s*(47-row*3-j*2)
   Q(template,A,[[x,y,z+10],[x+s*6,y+10,z],[x+s*9,y+2,z-17],[x,y-10,z]],5,4)
  }
  E(template,D,s*39,36,59,14,12,11)
  E(template,I,s*39,36,66,9,8,9)
  for(let row=0;row<3;row++)for(let j=0;j<5;j++){
   const y=24-15*row,z=38-j*17,x=s*(47-row*3-j*2)
   Q(template,A,[[x,y,z+10],[x+s*6,y+10,z],[x+s*9,y+2,z-17],[x,y-10,z]],5,4)
  }
  E(template,D,s*39,36,74,3,6,3)
  for(let i=0;i<4;i++)Q(template,A,[[s*28,20-i*9,68],[s*53,38-i*11,49],[s*78,36-i*14,-12],[s*54,9-i*10,43]],8,8)
  for(let j=0;j<7;j++){
   P(template,F,s*(j*6+1),34-j*2,89,-2,-19-7*cos(j*4),8,5)
   P(jaw,F,s*j*6,-23,56,0,17,4,5)
   P(template,A,s*41,-19,j*12-65,s*56,-42+j*6,-55,7)
  }
  P(tail,S,0,0,0,0,s*66,-82,28)
 }
 for(let i=0;i<8;i++)P(template,A,0,54,43-i*16,0,49,-24,11)
 bake()
 for(let i=0;i<14;i++){
  const f=i?template.clone():template
  if(i)root.add(f)
  f.scale.setScalar(.29+.08*sin(i*47))
  f.traverse(m=>{if(m.isMesh){m.userData.shoal=i;m.userData.weak=false}})
  fish.push(f)
 }
 return {free,fish,pose({u,t,dir}){
  fish.forEach((f,i)=>{
   const k=i%3,v=u+.17*(2-k)+.066*sin(i*42),side=i%2?1:-1
   let phase=Math.min(1,Math.max(0,1+v/1.14))
   f.position.set(side*((1-phase)*239+38+(i%7)*23+32*sin(t*4+i)),(105+81*cos(13*i))*sin(PI*phase)+53*sin(7*v+i)+6-460*Math.max(0,v-.04),90*sin(17*i)+v*126)
   f.rotation.set(.64*(phase-.45)+.32*sin(i+4*t),-side*.63*(1-phase)+.27*sin(i+t*14),.27*cos(4*t+i))
   f.children[0].rotation.y=.81*sin(22*t+i)
   f.children[1].rotation.x=.29+.28*sin(t*15+i)
  })
 }}
}
