// Subtitle-only tactical cues.
function lookout(T,cam,foes,river,playing){
 const $=id=>document.getElementById(id)
 const hud=$('hud'),caption=document.createElement('div')
 caption.id='comms';caption.hidden=true;hud.append(caption)
 const marks=[]
 let priority=0,busy=0,until=0,last='',lastAt=-10
 function stop(){busy=until=0;priority=0;last='';caption.hidden=true;marks.forEach(m=>m.hidden=true)}
 function say(line,rank=1){
  const now=performance.now()/1000
  if(!playing()||(last===line&&now-lastAt<2.4)||(now<busy&&priority>=rank))return
  busy=now+Math.min(1.75,.28+line.length*.105);until=now+1.55;last=line;lastAt=now;priority=rank
  caption.textContent='◈  ナギ　'+line;caption.hidden=false

 }
 const pos=new T.Vector3(),sample=new T.Vector3(),tmp=new T.Vector3()
 function targets(f){
  if(!f.a.visible||river&&f.boss&&f.a.position.z< -51)return false
  if(!f.locks){
   f.locks=[]
   f.a.traverse(o=>{
    if(o.isMesh&&o.userData.weak&&o!==f.body)f.locks.push(o)
   })
  }
  f.a.updateMatrixWorld(true)
  let best=-Infinity
  for(const o of f.locks){
   if(!o.visible||!o.geometry)continue
   const g=o.geometry
   if(o.isSkinnedMesh){
    const idx=g.index,step=Math.max(1,Math.floor(idx.count/48))
    sample.set(0,0,0);let n=0
    for(let i=0;i<idx.count;i+=step){o.getVertexPosition(idx.getX(i),tmp);sample.add(tmp);n++}
    if(!n)continue
    sample.divideScalar(n)
   }else{
    if(!g.boundingSphere)g.computeBoundingSphere()
    sample.copy(g.boundingSphere.center)
   }
   sample.applyMatrix4(o.matrixWorld)
   if(sample.z>best&&(!river||sample.y> -1.47)){pos.copy(sample);best=sample.z}
  }
  if(best===-Infinity){
   if(f.fish){const fish=f.fish.find(o=>o.visible);if(!fish)return false;fish.getWorldPosition(pos)}
   else if(!f.weak?.length)return false
   else {const [x,y]=f.weak[0];pos.set((x-.5)*f.w,(.5-y)*f.h,0).applyMatrix4(f.a.matrixWorld)}
  }
  if(pos.z>-.25||river&&pos.y< -1.47)return false
  pos.project(cam)
  return Math.abs(pos.x)<.96&&Math.abs(pos.y)<.96&&pos.z<1
 }
 function update(){
  if(performance.now()/1000>until)caption.hidden=true
  cam.updateMatrixWorld();let i=0
  for(const f of foes){
   if(!targets(f))continue
   let m=marks[i++]
   if(!m){m=document.createElement('i');m.className='lockMark';hud.append(m);marks.push(m)}
   m.hidden=false;m.style.left=(50+50*pos.x)+'vw';m.style.top=(50-50*pos.y)+'vh'
   m.classList.toggle('urgent',!!(f.open||f.exposed||f.charging))
  }
  while(i<marks.length)marks[i++].hidden=true
 }
 return {stop,say,update}
}
