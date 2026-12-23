// Route distances in metres. One bay is 12 m.
function buildRoute(T,parent,wall,paint,glow){
 const detail=detailing(T,paint,wall,glow);buildRoute.ready=detail.loading;const forest=new T.TextureLoader().load('gorge.png');forest.colorSpace=T.SRGBColorSpace
 const gorge=new T.MeshBasicMaterial({map:forest,side:T.DoubleSide,fog:false,color:0xaeaca8})
 const horizon=gorge.clone();horizon.fog=true;const sky=new T.Mesh(new T.PlaneGeometry(175,58),horizon)
 parent.add(sky)
 const names=['導水トンネル','廃駅・深見台','貯水大橋','換気立坑','貨物ヤード','地下聖堂']
 const colors=[0x34434a,0x54534b,0x7490a8,0x42392c,0x514344,0x492b26]
 const rust=paint(512,(g,n)=>{
 g.fillStyle='#8e8172';g.fillRect(0,0,n,n)
 for(let i=0;i<38000;i++){
 g.fillStyle=['#52240533','#1c111844','#fff4de22'][i%3];g.fillRect(Math.random()*n,Math.random()*n,Math.random()**6*30+1,1+Math.random()*3)
 }
 for(let i=0;i<200;i++){g.fillStyle='#6e32142a';g.beginPath();g.arc(Math.random()*n,Math.random()*n,Math.random()*14,0,6.29);g.fill()}
 })
 const net=paint(256,g=>{
 g.lineWidth=4;g.strokeStyle='#a2957c';g.shadowColor='black';g.shadowBlur=3
 for(let k=-256;k<=512;k+=32)for(let sign of [-1,1]){
 g.beginPath();g.moveTo(k,0);g.lineTo(k+sign*256,256);g.stroke()
 }
 })
 net.wrapS=net.wrapT=T.RepeatWrapping;net.repeat.set(12,1.35)
 const metal=(color,map=rust,metalness=.42)=>new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.044,metalness,color,roughness:.63})
 const oxide=metal(0xb65130,wall,.25);const iron=metal(0xa99e95),steel=metal(0xe7e5df),stone=metal(0xd8d6cd,wall,.04),tie=metal(0x67402d),yellow=metal(0xffaf43)
 const corrosion=new T.TextureLoader().load('oxide.png')
 corrosion.colorSpace=T.SRGBColorSpace;corrosion.wrapS=corrosion.wrapT=T.RepeatWrapping;corrosion.anisotropy=4
 const girder=metal(0xffffff,corrosion,.21);girder.bumpScale=.012
 girder.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
   vec3 span=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec2 metres=vec2(mix(span.x,span.z,abs(normal.x)),mix(span.y,span.z,abs(normal.y)));
   vMapUv=uv*max(metres,vec2(.25))*.76+instanceMatrix[3].xz*.247;
   vBumpMapUv=vMapUv;`)
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 grain=texture2D(map,vMapUv*3.75).rgb;
   float rust=smoothstep(.02,.23,diffuseColor.r-diffuseColor.b+grain.r*.19);
   diffuseColor.rgb=mix(vec3(.073,.095,.105)*(grain.r+.43),diffuseColor.rgb*vec3(1.42,1.18,1.),rust);`)
 }
 const wire=new T.MeshStandardMaterial({map:net,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.84})
 const light=new T.MeshBasicMaterial({color:0xffe3ad}),cold=new T.MeshBasicMaterial({color:0xc3e7ec}),red=new T.MeshBasicMaterial({color:0xff4514})
 const cube=new T.BoxGeometry(),pipe=new T.CylinderGeometry(1,1,1,10),plane=new T.PlaneGeometry()
 const up=new T.Vector3(0,1,0),chunks=[]
 const label=names.map((n,i)=>new T.MeshBasicMaterial({map:paint(512,g=>{
 g.fillStyle='#182325';g.fillRect(0,0,512,512);g.fillStyle='#ddbe84';g.fillRect(0,420,512,20);g.fillStyle='#e7e1cc';g.font='bold 176px sans-serif';g.fillText('0'+(i+1),12,216);g.font='bold 58px sans-serif';g.fillText(n,18,360)
 })}))
 for(let i=0;i<30;i++){
 const j=Math.floor(i/5),row=i%5,group=new T.Group(),parts=new Map()
 chunks.push(group);parent.add(group)
 function add(geo,m,x,y,z,w,h,d,rot=0){
 const o=new T.Object3D();o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=rot
 const key=(simple?"far":"all")+geo.id+'_'+m.id;if(!parts.has(key))parts.set(key,{geo,m,list:[],simple});parts.get(key).list.push(o);return o
 }
 const box=(...args)=>add(cube,...args)
 function rod(m,r,x,y,z,X,Y,Z){
 const v=new T.Vector3(X-x,Y-y,Z-z),o=add(pipe,m,(x+X)/2,(y+Y)/2,(z+Z)/2,r,v.length(),r)
 o.quaternion.setFromUnitVectors(up,v.normalize())
 }
 const width=[5.4,11,22,8,15,12][j],H=[5.6,7.8,23,16,10,15][j]
 let simple=false;detail.apply(group,i,add,box,rod,stone)
 // Cross ties, web, flange, polished running surface, spring clips
 simple=true
 for(let k=0;k<16;k++){
 const z=k*.75-5.7;box(tie,0,-1.43,z,2.85,.22,.27,(k%3-1)*.006)
 for(let s of [-1,1]){
 box(iron,.89*s,-1.31,z,.39,.03,.22)
 for(let x of [.75,1.03])box(steel,x*s,-1.27,z,.058,.077,.085)
 }}
 simple=false
 for(let s of [-1,1]){
 simple=true;const x=.89*s
 box(iron,x,-1.27,0,.195,.05,12);box(iron,x,-1.18,0,.061,.155,12)
 box(steel,x,-1.08,0,.107,.065,12);box(iron,1.22*s,-1.61,0,.32,.36,12)
 simple=false;if(j===0)continue; if(j!==2){
 box(stone,width*s,H/2-1,0,.48,H+3,12)
 box(stone,s*width/2,H,0,width,.48,12)
 for(let k=0;k<4;k++){
 const z=k*3-5.8
 box(iron,s*width*.5,H-.49,z,width,.54,.16)
 box(steel,s*width*.5,H-.76,z,width,.06,.36)
 box(stone,s*(width-.53),H/2-1,z,.65,H+2,.48)
 box(iron,s*(width-1.34),H-1.42,z,.19,2.95,.25,s*.76)
 }
 for(let k=0;k<3;k++){
 const a=s*(1.55+k*.43),y=H-1.14
 rod(k===1?yellow:iron,.135,a,y,-6,a,y,6)
 for(let z of [-4,2])rod(steel,.18,a,y,z,a,y,z+.08)
 }
 for(let k=0;k<8;k++)rod(iron,.03,3*s,H-1.05-.62*Math.sin(k*Math.PI/8),k*1.5-6,3*s,H-1.05-.62*Math.sin((k+1)*Math.PI/8),k*1.5-4.5)
 }
 if(j===0||j===2||j===3){
 const p=j===2?2.46:3.43
 box(iron,s*(p+.57),-1.25,0,1.22,.16,12)
 add(plane,wire,s*p,-.57,0,12,1.14,1).rotation.y=Math.PI/2
 for(let k=0;k<6;k++){
 const z=k*2-6;rod(j===2?girder:iron,.043,p*s,-1.16,z,p*s,.13,z)
 box(steel,p*s,-1.13,z,.18,.12,.18)
 rod(j===2?girder:yellow,.057,p*s,.085,z,p*s,.085,z+2)
 }
 rod(iron,.036,p*s,-1.07,-6,p*s,-1.07,6)
 }
 if(j===0){
 for(let k=0;k<4;k++)rod(k===2?yellow:iron,.15,4.88*s,k*.39,-6,4.88*s,k*.39,6)
 }
 if(j===1){
 box(stone,6.5*s,-1.04,0,8.6,1.32,12);box(yellow,2.57*s,-.34,0,.35,.06,12)
 for(let z of [-4,2]){
 box(stone,4.55*s,3.6,z,.66,8,.63);box(yellow,4.55*s,1.24,z,.71,.26,.69)
 box(tie,5.54*s,.21,z,1.9,.12,.62);box(tie,5.54*s,.55,z-.3,1.9,.65,.08)
 for(let a of [5,6])box(iron,s*a,-.08,z,.12,.62,.46)
 }
 if(s===1){box(steel,8.5,1.5,0,3,4.1,11.84);for(let z=-5;z<6;z+=2){
 box(iron,6.96,2,z,.14,1.28,1.57);box(row===2?light:cold,6.88,2.4,z,.04,.1,1.38)
 }box(yellow,6.94,.85,0,.17,.23,11.8)}
 }
 if(j===2){
 for(const z of [-5.97,.03]){
 const x=3.69*s
 for(const dx of [-.24,.24])box(girder,x+dx,3.26,z,.064,9.75,.67)
 for(const y of [-.78,3.2,7.72]){
 box(girder,x,y,z+.36,.81,1.02,.048)
 for(const dx of [-.31,.31])for(let n=0;n<5;n++)rod(steel,.048,x+dx,y-.39+.19*n,z+.36,x+dx,y-.39+.19*n,z+.43)
 }
 if(s===1)rod(girder,.105,-3.66,7.77,z,3.66,7.77,z+6)
 if(s===1)rod(girder,.105,3.66,7.77,z,-3.66,7.77,z+6)
 }

 for(let z of [-6,0]){
 for(const y of [7.73,8.27])box(girder,1.85*s,y,z,3.9,.061,.64)
 box(girder,3.66*s,3.15,z,.38,10,.45);box(girder,1.85*s,8,z,3.9,.5,.42)
 rod(girder,.18,3.67*s,-1.4,z,3.67*s,8,z+6)
 rod(girder,.075,3.67*s,8,z,3.67*s,-1.4,z+6)
 }
 if(row===2){
 const bank=new T.Mesh(new T.PlaneGeometry(152,54),gorge);bank.position.set(18*s,1,-15);bank.rotation.y=-s*Math.PI*.5;parent.add(bank);bank.userData.bank=true
 }
 box(iron,s*1.75,-1.56,0,3.5,.16,12)
 }
 if(j===3){
 for(let k=0;k<3;k++){
 const x=(5.1+k*1.03)*s
 rod(k===1?yellow:iron,.47,x,-2,-2,x,16,-2)
 for(let y=0;y<16;y+=3)rod(steel,.55,x,y,-2,x,y+.16,-2)
 }
 box(iron,0,5.4,-3,16,.37,1.7);box(yellow,0,6.46,-2.2,16,.06,.08)
 for(let k=0;k<7;k++)box(iron,k*s,5.98,-2.2,.05,.98,.06)
 }
 if(j===4){
 box(stone,9*s,-1.2,0,12,.9,12)
 for(let k=0;k<3;k++){
 const x=(4.6+k*3.15)*s
 for(let q=0;q<1+(k+i+(s+1)/2)%3;q++){
 const y=.59+q*2.65,m=(k+q+i)%2?yellow:iron
 box(m,x,y,0,2.86,2.58,10.4)
 for(let n=0;n<22;n++)box(m,x-1.46*s,y,n*.45-4.9,.09,2.42,.155)
 for(let n of [-1,-.3,.3,1])rod(steel,.048,x+n,y-1.2,5.29,x+n,y+1.2,5.29)
 }}
 }
 if(j===5){
 for(let z of [-6,0]){
 rod(stone,1.04,5*s,-2,z,5*s,10,z)
 for(let y of [0,1,9,10])rod(iron,1.22,5*s,y,z,5*s,y+.26,z)
 for(let k=0;k<9;k++){
 let a=k*Math.PI/18,b=a+Math.PI/18
 rod(stone,.78,5*s*Math.cos(a),9+5*Math.sin(a),z,5*s*Math.cos(b),9+5*Math.sin(b),z)
 }
 box(red,5*s,2,z+1.05,.15,2.5,.14)
 }
 }
 const ly=j===2?3.4:Math.min(H-1.5,5.8)
 const lx=j===2?3.6:2
 if(j!==2)rod(iron,.035,s*lx,H,0,s*lx,ly,0)
 box(iron,s*lx,ly,0,1.46,.18,.52);box(j===5?red:j%2?light:cold,s*lx,ly-.112,0,1.34,.064,.42)
 if(s===-1&&row===0)box(label[j],-2.94,2.64,1,1.54,1.45,.065)
 }
 for(const {geo,m,list,simple:farOnly} of parts.values()){
 const mesh=new T.InstancedMesh(geo,m,list.length)
 list.forEach((o,k)=>{o.updateMatrix();mesh.setMatrixAt(k,o.matrix)})
 ;(farOnly?group.userData.lod.far:group).add(mesh)
 }
 }
 return distance=>{
 const d=distance%360,j=Math.floor(d/60)
 chunks.forEach((g,i)=>{const z=(d-i*12-6+432)%360-72;g.visible=z>=-71&&z<=8;g.position.z=z;const lod=g.userData.lod;lod.close.visible=z>-20;lod.far.visible=!lod.close.visible})
 for(const child of parent.children)if(child.userData.bank){child.visible=d>92&&d<191;child.position.z=-15+(d-150)*.16}
 sky.position.set(0,3,-78);sky.visible=d>78&&d<184
 return {name:names[j],fog:colors[j],zone:j}
 }
}
