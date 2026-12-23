function detailing(T,paint,wall,glow){
 const wood=paint(512,g=>{
  g.fillStyle='#98785e';g.fillRect(0,0,512,512)
  for(let i=0;i<5500;i++){
   let x=Math.random()*512,y=Math.random()*512
   g.strokeStyle=['#24180e92','#c4ab8977','#4b362288'][i%3];g.lineWidth=Math.random()*1.7
   g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+40,y-2,x+80,y+1,x+Math.random()*270,y);g.stroke()
  }
  for(let i=0;i<145;i++){
   let x=Math.random()*512,y=Math.random()*512
   g.lineWidth=1+Math.random()*6;g.strokeStyle=i%3?"#1a1009ad":"#e9c29988"
   g.beginPath();g.moveTo(x,y);for(let k=1;k<8;k++)g.lineTo(x+18*k,y+Math.random()*3);g.stroke()
  }
 })
 wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.offset.x=.50;wood.repeat.set(.32,.43);wood.anisotropy=8
 const oxide=new T.TextureLoader().load('oxide.png');oxide.wrapS=oxide.wrapT=T.RepeatWrapping;oxide.repeat.set(1.33333,1.33333);oxide.colorSpace=T.SRGBColorSpace;oxide.anisotropy=4
 const steel=new T.MeshStandardMaterial({color:0xb8b6af,roughness:.28,metalness:.55,bumpMap:oxide,bumpScale:.002})
 const iron=new T.MeshStandardMaterial({map:oxide,bumpMap:oxide,bumpScale:.022,roughness:.8,metalness:.14})
 const timber=new T.MeshStandardMaterial({map:wood,bumpMap:wood,bumpScale:.007,roughness:.74})
 const bulb=new T.MeshBasicMaterial({color:0xffe0a2})
 const mats=[timber,iron,steel,bulb]
 // A narrow polished running band above exposed, oxidized rail shoulders.
 const worn=steel.clone()
 worn.onBeforeCompile=shader=>{
  shader.uniforms.scaleRust={value:oxide}
  shader.vertexShader='varying vec3 localPoint; varying vec3 localN;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n localPoint=position;localPoint.z+=instanceMatrix[3].z;localN=normal;')
  shader.fragmentShader='varying vec3 localPoint; varying vec3 localN;uniform sampler2D scaleRust;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 patina=texture2D(scaleRust,vec2(localPoint.z,localPoint.x+localPoint.y)*1.3333).rgb;
  float polished=smoothstep(.68,.96,localN.y)*smoothstep(-1.12,-1.08,localPoint.y);
  float edges=smoothstep(.014,.042,abs(abs(localPoint.x)-.89)+.013*patina.r);
  diffuseColor.rgb=mix(patina*vec3(1.52,1.19,1.08),diffuseColor.rgb,polished*(1.-edges*.94)*(.76+.24*patina.r));`)
 }
 const trackMats=[timber,iron,worn,bulb]
 timber.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 tiePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n tiePoint=position; vMapUv.y+=instanceMatrix[3].z*.319;')
 shader.fragmentShader='varying vec3 tiePoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float d=length(vec2(abs(tiePoint.x)-.89,tiePoint.z*1.55));
 float dirt=1.-smoothstep(.11,.32,d+.026*sin(tiePoint.x*84.)*.5+.02*cos(72.*tiePoint.z));
 diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.49,.55,.59),vec3(.061,.014,.003),dirt*.85);`)
 }
 async function models(name){
  const response=await fetch(name+'.bin');if(!response.ok)throw Error(name)
  const bytes=await response.arrayBuffer(),v=new DataView(bytes),groups=[]
  for(let i=0;i<bytes.byteLength;){
   const m=v.getUint32(i,true),n=v.getUint32(i+4,true);i+=8
   const array=new T.InterleavedBuffer(new Float32Array(bytes,i,n*8),8);i+=n*32
   const geo=new T.BufferGeometry()
   for(const [attr,k,offset] of [['position',3,0],['normal',3,3],['uv',2,6]])geo.setAttribute(attr,new T.InterleavedBufferAttribute(array,k,offset))
   groups.push([geo,(name==='permanent-way'?trackMats:mats)[m]])
  }
  return groups
 }
 const track=models('permanent-way'),fixture=models('bulkhead')
 const loading=Promise.all([track,fixture])
 const arch=new T.BufferGeometry(),pos=[],norm=[],uv=[],color=[],idx=[]
 const count=80,rows=40
 for(let k=0;k<=rows;k++)for(let a=0;a<=count;a++){
  const theta=a/count*Math.PI,r=4.32+.014*Math.sin(a*.7+k*.3)
  const x=r*Math.cos(theta),y=.36+r*Math.sin(theta),z=k*12/rows-6
  pos.push(x,y,z);norm.push(-Math.cos(theta),-Math.sin(theta),0)
  uv.push(k/rows*2,1-a/count*3)
  const fall=.48+.38*Math.sin(theta),seam=k%10===0?.43:1
  color.push(...[1,.98,.92].map(n=>n*fall*seam))
  const u=k*(count+1)+a
  if(k&&a)idx.push(u-count-2,u-1,u,u-count-2,u,u-count-1)
 }
 for(const [name,ar,n] of [['position',pos,3],['normal',norm,3],['uv',uv,2],['color',color,3]])arch.setAttribute(name,new T.Float32BufferAttribute(ar,n))
 arch.setIndex(idx);wall.wrapS=wall.wrapT=T.RepeatWrapping
 const lining=new T.MeshStandardMaterial({map:wall,vertexColors:true,roughnessMap:wall,bumpMap:wall,bumpScale:.085,roughness:1,side:T.DoubleSide})
  const rock=new T.IcosahedronGeometry(.066,0),stone=new T.MeshStandardMaterial({color:0x484543,roughness:.85,flatShading:true})
 const duct=new T.MeshStandardMaterial({color:0x615d57,map:oxide,bumpMap:oxide,bumpScale:.014,roughness:.67})
 const chips=new T.TextureLoader().load('gravel.png');chips.wrapS=chips.wrapT=T.RepeatWrapping;chips.repeat.set(3,9);chips.colorSpace=T.SRGBColorSpace;chips.anisotropy=4
 const base=new T.PlaneGeometry(4.15,12),ballast=new T.MeshStandardMaterial({map:chips,bumpMap:chips,bumpScale:.011,roughness:1,emissive:0x484848,emissiveMap:chips})
 const rib=new T.TorusGeometry(4.31,.054,6,64,Math.PI)
 return {loading,apply(group,i,add,box,rod,concrete){
  const close=new T.Group(),far=new T.Group();group.add(close,far)
  group.userData.lod={close,far}
  track.then(parts=>{for(const [geo,m] of parts){
   const o=new T.InstancedMesh(geo,m,16)
   for(let n=0;n<16;n++)o.setMatrixAt(n,new T.Matrix4().makeTranslation(0,0,n*.75-5.7))
   close.add(o)
  }})
  const bed=new T.Mesh(base,ballast);bed.rotation.x=-Math.PI/2;bed.position.y=-1.407;group.add(bed)
  if(i<5){
  group.add(new T.Mesh(arch,lining))
  for(let k=0;k<4;k++)add(rib,duct,0,.36,-6+k*3,1,1,1)
  for(let s of [-1,1]){
   box(concrete,s*4.45,-.7,0,.29,2.14,12)
   box(concrete,s*3.67,-1.28,0,1.28,.41,12)
   for(let j=0;j<(s===1?6:3);j++){
    const y=.49+j*.113,x=s*(4.04-.013*j)
    rod(duct,.042,x,y,-6,x,y,6)
   }
   for(let k=0;k<5;k++){
    const z=k*2.4-5.7
    box(iron,s*4.19,.75,z,.12,1.13,.065)
    for(let y of [.39,.82])box(steel,s*4.04,y,z,.43,.038,.059)
   }
   const z=2.9*s, x=3.72*s
   fixture.then(parts=>{for(const [geo,m] of parts){
    const lamp=new T.Mesh(geo,m);lamp.position.set(x,2.43,z);lamp.rotation.z=s*.51;lamp.scale.x=s;group.add(lamp)
   }})
   glow(group,x-s*.35,2.23,z,0xffad56,3.65,2.66,.79)
   const wire=new T.CatmullRomCurve3([0,1,2,3,4,5,6].map(n=>new T.Vector3(s*3.95,.28-.34*Math.sin(n*Math.PI/6),2*n-6)))
   group.add(new T.Mesh(new T.TubeGeometry(wire,18,.031,6),duct))
  }
  }
  const rubble=new T.InstancedMesh(rock,stone,930),obj=new T.Object3D()
  for(let k=0;k<930;k++){
   const x=Math.random()*5-2.5
   obj.position.set(x,-1.458+Math.random()*.078-.09*Math.max(0,Math.abs(x)-1.3),Math.random()*12-6)
   obj.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3)
   obj.scale.set(Math.random()+.68,.43+Math.random()*.52,1.24);obj.updateMatrix()
   rubble.setMatrixAt(k,obj.matrix);rubble.setColorAt(k,new T.Color().setScalar(.22+Math.random()*.84))
  }
  close.add(rubble)
 }}
}
