// Combat timings and spawn dimensions for jointed river creatures.
// Posed triangles are shared by the depth buffer, lighting and bullet raycaster.
function depths(T,scene,glow){
 const kinds={
 lamprey:['環牙ウナギ',8,0,3.35,[[257,272,76]],3.3],
 crab:['鉄錆ガニ',16,1,4.4,[[212,180,33],[295,180,33]],4.7],
 ray:['骨帆エイ',9,2,5.5,[[257,125,59]],3.8],
 squid:['吊灯イカ',10,3,3.82,[[266,186,46]],4.1],
 angler:['墓灯アンコウ',14,4,3.99,[[265,131,37],[124,173,37],[386,173,37]],4.55],
 hydra:['三首沼竜',26,5,4.75,[[82,196,63],[256,129,62],[435,214,62]],5.1],
 fang:['骨針ピラニアの群れ',14,6,3,[[290,238,88]],3.1],
 shellback:['錆甲ガメ',13,7,4.5,[[260,207,56]],4.2],
 veil:['電傘クラゲ',9,8,3.7,[[256,115,85]],3.95],
 stag:['角骸王',46,9,6.8,[[260,323,64]],5.65],
 diver:['鎖の潜水巨兵',54,10,7,[[256,88,54]],6.1],
 oracle:['燐眼の深淵竜',51,11,7.2,[[260,144,49]],5.8],
 dragon:['灰燼竜',112,12,10.2,[[264,236,49],[208,117,23],[310,117,23]],7.2]
 }
 const portrait=new Image();portrait.src='dragon.png'
 const wyrm=new Image();wyrm.src='scales.webp'
 const art=['abyss.png','brood.png'].map(src=>{const im=new Image();im.src=src;return im})
 let tex,face,paint
 const models={}
 const scans=Promise.all(Object.keys(riverScans).map(async key=>{try{models[key]=await readScan(T,key)}catch(e){console.warn('scan fallback',key,e)}}))
 const kingReady=Promise.all(['stag','diver','oracle','dragon'].map(async key=>{
  try{models[key]=await loadBossRig(T,key)}catch(e){console.warn('Using fallback '+key,e)}
 }))
 const ready=Promise.all([wyrm.decode(),portrait.decode(),...art.map(im=>im.decode()),kingReady,scans]).then(()=>{
  paint=art.map(im=>new T.Texture(im))
  tex=new T.Texture(wyrm);face=new T.Texture(portrait)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  for(const m of [tex,face,...paint]){m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;m.needsUpdate=true}
 })
 const {sin,cos,abs,hypot,sqrt,max,min}=Math
 function smooth(a,b,x){const u=min(1,max(0,(x-a)/(b-a)));return u*u*(3-2*u)}
 function spawn(key,lane){
  const [name,hp,id,width,targets,period]=kinds[key]
  const a=new T.Group()
  a.scale.setScalar(width/512);scene.add(a)
  const f={a,key,water:true,name,hp:id>=9?hp*5:hp,max:id>=9?hp*5:hp,attack:period,hit:0,seed:Math.random()*6,eyes:[],elite:id>=9}
  const imported=models[key]
  const dragon=id===12?(imported?imported(a):buildAshDragon(T,a,tex,face)):null
  const creature=dragon?null:imported?imported(a):id>=9?riverKing(T,a,tex,id):id===6?piranhaShoal(T,a,tex):buildRiverBody(T,a,tex,id)
  if(!imported&&(id===9||id===10||id===12))riverCavities(T,a,id)
  if(id===6){f.fish=creature.fish;riverPigment(T,f.fish[0],id,paint[1])}
  else if(!dragon&&!imported)riverPigment(T,a,id,paint[id<6?0:1])
  // Curved bodies, concave throats and independent chains for appendages.
  const surface=new T.Mesh(new T.PlaneGeometry(width*1.44,width*.89),new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},weight:{value:0},fire:{value:0}},
   vertexShader:'varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 st;uniform float t,weight,fire;
   void main(){
    float r=length(st),a=atan(st.y,st.x);
    float n=.035*sin(17.*a+t*3.)+.019*sin(53.*a-7.*t)+.013*sin(st.y*110.+t*6.);
    float foam=smoothstep(.52,1.,sin(49.*(r+n)-t*6.))*smoothstep(.31,.49,r)*(1.-smoothstep(.49,.87,r));
    float shade=(1.-smoothstep(.16,.76,r))*.72;
    vec3 col=mix(vec3(.012,.034,.041),vec3(.59,.78,.81),foam);
    col+=vec3(1.,.22,.026)*fire*(.55+.45*sin(96.*st.y+n*25.));
    gl_FragColor=vec4(col,weight*(shade+.47*foam));
   }`}))
  surface.rotation.x=-Math.PI/2;surface.visible=false;surface.raycast=()=>{};scene.add(surface)
  const electric=id===8?glow(a,0,84,150,0x51dfff,340,340,0):null
  if(electric)f.eyes.push(electric)
  const ember=id===12?glow(dragon.head,0,-19,117,0xff6020,93,93,0):null
  // A world-space stream. Each puff leaves the jaw and travels to the bow.
  let plume
  if(ember){
   const geo=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry(2,2)
   geo.setIndex(quad.index);geo.setAttribute('position',quad.attributes.position)
   const seeds=[]
   for(let i=0;i<84;i++)seeds.push(i/84,(i*1.61803)%1,(i*13.37)%1,i>=42?1:0)
   geo.setAttribute('seed',new T.InstancedBufferAttribute(new Float32Array(seeds),4))
   geo.instanceCount=84
   plume=new T.Mesh(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{source:{value:new T.Vector3()},clock:{value:0},power:{value:0},front:{value:0}},
    vertexShader:`attribute vec4 seed;uniform vec3 source;uniform float clock,power,front;
    varying vec2 st;varying vec4 fuel;
    void main(){
     float d=fract(seed.x*2.+clock*1.58),a=seed.y*6.283+d*4.8;
     float r=d*(.24+seed.z)*(.88+seed.w*2.4);
     vec3 target=vec3(.22*sin(clock*7.),-.82,-2.65);
     vec3 p=mix(source,target,d)+vec3(cos(a)*r,sin(a)*r+.35*sin(d*3.14),0.);
     vec4 v=modelViewMatrix*vec4(p,1.);
     float size=(.69+1.49*d)*(.75+.48*seed.z)*(.6+.4*power);
     v.xy+=position.xy*mix(vec2(size),vec2(.035,.22)*size,seed.w);
     gl_Position=projectionMatrix*v;
     st=position.xy;fuel=vec4(d,seed.y,seed.w,power*(1.-smoothstep(front,front+.13,d)));
    }`,
    fragmentShader:`varying vec2 st;varying vec4 fuel;uniform float clock;
    float h(vec2 p){vec3 b=fract(p.xyx*.1031);b+=dot(b,b.yzx+33.33);return fract((b.x+b.y)*b.z);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){
     float r=length(st);if(r>1.||fuel.w<.01)discard;
     if(fuel.z>.5){gl_FragColor=vec4(1.,.72,.21,(1.-r)*fuel.w);return;}
     vec2 p=st*3.+vec2(fuel.y*41.,clock*3.);
     float n=.55*noise(p)+.29*noise(p*2.27)+.16*noise(p*5.6);
     float k=clamp(1.-r+(n-.54)*1.3,0.,1.);
     vec3 col=mix(vec3(.21,.035,.016),vec3(1.,.20,.012),smoothstep(.06,.42,k));
     col=mix(col,vec3(1.,.87,.25),smoothstep(.39,.78,k));
     col=mix(col,vec3(1.,1.,.87),smoothstep(.73,1.,k));
     gl_FragColor=vec4(col,smoothstep(.02,.65,k)*(.97-r*.26)*fuel.w*(1.-smoothstep(.82,1.,fuel.x)));
    }`
   }))
   plume.frustumCulled=false;plume.visible=false;plume.renderOrder=4;plume.raycast=()=>{};scene.add(plume)
  }
  const jet=[]
  if(ember){
   ember.material.depthTest=false
   for(let j=0;j<54;j++){
    const spark=glow(dragon.head,0,0,0,j%4?0xff4b0c:0xffe3a3,1,1,0)
    spark.material.depthTest=false;jet.push(spark)
   }
  }
  const lure=id===4?glow(a,0,125,196,0x8dedff,98,98,.6):null
  if(lure)f.eyes.push(lure)
  // A burst stays at the breach or landing site as the animal leaves it.
  const count=3200,cloud=new T.BufferGeometry(),salt=new Float32Array(count*4)
  for(let i=0;i<salt.length;i++)salt[i]=Math.random()
  cloud.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(count*3),3))
  cloud.setAttribute('seed',new T.Float32BufferAttribute(salt,4))
  const water=new T.Group();scene.add(water)
  const mist=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{age:{value:0},force:{value:1},size:{value:width*.24}},
   vertexShader:`attribute vec4 seed;uniform float age,force,size;varying float opacity;
    void main(){
     float angle=seed.x*6.2831853;
     vec2 dir=vec2(cos(angle),sin(angle));
     float d=max(0.,age-.145*seed.w);
     float plume=pow(abs(dir.x),1.6)*(.79+.21*cos(angle*13.));
     float rad=size*(.71+.45*seed.z)+d*(1.35+seed.y*4.6);
     float h=d*(3.+plume*(6.+7.*seed.z))*force-13.*d*d;
     if(seed.y<.23){h=.13*seed.w-.02;rad=size+.18*seed.z+age*4.3;}
     if(age<0.){
      float wake=clamp(1.+age*1.45,0.,1.);
      rad=(.24+seed.z)*size*wake+.22*fract(seed.y+age*2.);
      h=.34*wake*seed.w*(1.-seed.z)+.03;
     }
     vec4 mv=modelViewMatrix*vec4(rad*dir.x,h,rad*dir.y,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp((14.+seed.w*54.)/max(1.,-mv.z),1.,13.);
     opacity=(.38+.54*seed.z)*(1.-smoothstep(.47,1.14,age));
     if(age<0.)opacity*=.29*smoothstep(-.72,0.,age);
     else if(d==0.||h<0.)opacity=0.;
    }`,
   fragmentShader:`varying float opacity;void main(){
    vec2 v=gl_PointCoord-.5;float f=1.-smoothstep(.035,.5,length(v));
    gl_FragColor=vec4(mix(vec3(.44,.71,.75),vec3(.96,1.,1.),f),f*opacity);
   }`})
  const drops=new T.Points(cloud,mist);drops.frustumCulled=false;water.add(drops)
  const film=new T.PlaneGeometry(1,1,88,9),fp=film.attributes.position
  const froth=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:mist.uniforms,
   vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 v;uniform float age;
    void main(){
     float a=v.x*6.283185;
     float rip=.5+.24*sin(43.*a+12.*v.y)+.16*sin(81.*a-16.*v.y+age*10.)+.1*sin(183.*a);
     float rim=smoothstep(.03,.38,abs(cos(a)));
     float density=clamp(.84+rim*.26-v.y*.9+.68*(rip-.5),0.,1.);
     gl_FragColor=vec4(mix(vec3(.14,.39,.42),vec3(.88,.97,1.),rip+.24*v.y),density*(.16+.63*rim)*(1.-smoothstep(.24,.7,age)));
    }`})
  const sheet=new T.Mesh(film,froth);sheet.frustumCulled=false;water.add(sheet)
  // Two ballistic fans follow a horn strike. Metal fragments require contact.
  let shock
  if(id>=9&&id<=12){
   const g=new T.BufferGeometry(),n=id===9?380:218,vertices=new Float32Array(6*n)
   g.setAttribute('position',new T.BufferAttribute(vertices,3).setUsage(T.DynamicDrawUsage))
   shock=new T.LineSegments(g,new T.LineBasicMaterial({color:id===11?0x72eaff:id===9?0xbcefff:0xff9a32,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
   shock.frustumCulled=false;shock.visible=false;shock.raycast=()=>{};scene.add(shock)
   let elapsed=2,side=0
   f.strikeFX=(hand,landed)=>{if(id===9||landed||id===11||id===12&&f.flame){side=hand;elapsed=0}}
   f.updateFX=dt=>{
    elapsed+=dt;shock.visible=elapsed<.61
    if(!shock.visible)return
    shock.material.opacity=.87*(1-smooth(.08,.6,elapsed))
    for(let i=0;i<n;i++){
     const j=4*i,t=Math.max(0,elapsed-.07*salt[j]),sign=i%2?1:-1
     for(let h=0;h<2;h++){
      const v=Math.max(0,t-h*(id===9?.013:.033)),a=(i*2.4),k=6*i+3*h
      vertices[k]=id===9?sign*(.42+v*(2+6*salt[j+1])):side*.58+v*Math.cos(a)*(3+7*salt[j+1])
      vertices[k+1]=(id===9?-1.42:-.87)+v*(id===9?4+salt[j+2]*9:3+Math.sin(a)*8)-15*v*v
      vertices[k+2]=(id===9?-3.9:-2.7)+v*(salt[j+3]*6-2)
     }
    }
    g.attributes.position.needsUpdate=true
   }
  }
  // Attach the small wakes to individual paws at the river plane.
  const paws=[]
  if(imported&&id===9)a.traverse(b=>{
   if(!b.isBone||!b.name.endsWith('Paw'))return
   const ripple=new T.Mesh(new T.PlaneGeometry(2.1,2.1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{phase:{value:0}},
    vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;uniform float phase;
    void main(){
     float d=length(v),w=d+.033*sin(v.x*19.+phase)+.021*sin(v.y*27.-phase);
     float foam=pow(max(0.,cos(20.*w-phase)),4.)*(1.-smoothstep(.27,.97,d));
     gl_FragColor=vec4(mix(vec3(.03,.055,.046),vec3(.77,.83,.72),foam),.46*(1.-smoothstep(.35,1.,d)));
    }`}))
   ripple.rotation.x=-Math.PI/2;ripple.visible=false;scene.add(ripple);paws.push([b,ripple])
  })
  f.free=()=>{for(const [,m] of paws){scene.remove(m);m.geometry.dispose();m.material.dispose()}if(shock){scene.remove(shock);shock.geometry.dispose();shock.material.dispose()}if(plume){scene.remove(plume);plume.material.dispose();plume.geometry.dispose()}dragon?.free();creature?.free();scene.remove(surface);surface.geometry.dispose();surface.material.dispose();for(const o of jet)o.material.dispose();ember?.material.dispose();scene.remove(water);film.dispose();froth.dispose();cloud.dispose();mist.dispose()}
  function splash(age,x,z,force){
   water.visible=age>-.72&&age<1.14
   if(!water.visible)return
   water.position.set(x,-1.49,z)
   mist.uniforms.age.value=age;mist.uniforms.force.value=force
   sheet.visible=age>0&&age<.7
   if(!sheet.visible)return
   for(let i=0;i<fp.count;i++){
    const angle=film.attributes.uv.getX(i)*Math.PI*2,v=film.attributes.uv.getY(i)
    const r=width*.20+age*(1.6+2.2*v)+.09*cos(11*angle+v*3)
    const top=max(.03,age*(3+abs(cos(angle))**2*(8+2*sin(17*angle)+1.8*cos(33*angle)))*force-12.6*age*age)
    fp.setXYZ(i,cos(angle)*r,top*v,sin(angle)*r)
   }
   fp.needsUpdate=true
  }
  // Seconds before contact. Negative attack times continue into recovery.
  const duration=[1.42,1.77,1.61,1.69,.68,1.94,1.18,2.1,1.9,3.62,3.95,3.8,5.2][id]
  const landing=[.19,.46,.45,.36,.31,.53,.24,.49,.44,.59,.63,.55,.61][id]
  const startZ=[-9.5,-7.5,-11,-8.8,-7.4,-8.1,-8,-9,-8,-12,-11,-12,-16][id]
  const orig=lane||Math.sign(sin(f.seed))||1
  let bankLag=0,pitchLag=0,last=-20,cycle=0,previous=period
  a.position.y=-8
  f.swim=(dt,time)=>{
   f.updateFX?.(dt)
   const t=time+f.seed,q=f.attack
   if(q>previous){cycle++;f.stopped=f.cancel;f.cancel=false;f.hits=0;f.discharge=false}
   const priorAttack=previous;previous=q
   const span=f.period||period,u=cycle&&q>span-1.04?span-q:-q,age=u+duration
   const recovery=cycle>0&&q>span-1.04
   const action=cycle-(recovery?1:0)
   const dir=id===10?1:orig*(action%2?-1:1)
   const S=(lo,hi)=>smooth(lo,hi,u)
   const pulse=(at,up,down)=>{
    const k=at===0||at===-.91||at===-.62||at===-1.24||at===-.86||at===-.43
    if(!k)return S(at-up,at)*(1-S(at,at+down))
    // Acceleration into the blow, a short follow-through, then unwind.
    const hit=S(at-up,at)
    return hit*hit*(1-S(at+.054,at+down*1.38))
   }
   // The torso leads the weapon. Maintain the load until the last fraction
   // of a second, catch the mass on contact, then drag it back out.
   const heavy=id>=9&&id<=11
   const load=(at,lead,hold=.55)=>S(at-lead,at-hold)*(1-S(at-.3,at-.055))
   const blow=(at,run=.31,stay=.13,end=.65)=>S(at-run,at-.016)**1.85*(1-S(at+stay,at+end))
   const drive=blow(0,.4,.18,.88),brace=load(0,id===9?1.91:id===10?1.17:1.04,.52)
   const breath=sin(t*3.9),p0=a.position
   const cross=duration+landing
   f.breach=last<0&&age>=0
   f.land=last<cross&&age>=cross
   // A single timeline drives pose, warning, contact, recovery and counters.
   const canceled=recovery?f.stopped:f.cancel
   if(id===12){f.biting=action%3===0;f.flame=action%3===1}
   const strikes=id===6?[-.34,-.17,0].map((at,k)=>[at,Math.ceil(f.fish.filter((o,i)=>o.visible&&i%3===k).length*.6),0]):id===1?[[-.52,3,0],[0,4,0]]:
    id===5?[[-.86,5,0],[-.43,5,0],[0,5,0]]:
    id===10?[[-1.52,6,-dir],[0,10,dir]]:
    id===11?[[-2.02,4,-dir],[-1.33,4,dir],[0,10,-dir]]:
    id===12?[[0,f.flame?28:f.biting?25:20,f.flame?0:-dir]]:
    [[0,id===9?16:7,0]]
   f.contact=null;f.warning=null
   const windup=id===12?1.25:id>=9?.91:.58
   if(!canceled&&!recovery){
    for(const [at,damage,safe] of strikes){
     if(damage&&last<duration+at&&age>=duration+at)f.contact={damage,safe}
     if(!f.warning&&at>u&&at-u<=windup)f.warning={left:at-u,safe,windup}
    }
   }
   f.exposed=recovery&&u<.69&&id>=9
   f.wind=id===10?load(-1.52,1.56)-brace:heavy?brace:0
   last=age
   const rise=smooth(-.21,id>=9?.77:.26,age),exit=S(landing-.14,landing+.37)
   let x=0,y=0,z=startZ,pitch=0,yaw=0,roll=0,l=pulse(0,.41,.37),curl=pulse(-.48,.54,.37)
   let origin=0,returnX=0,returnZ=-4.3
   const left=pulse(-.52,.22,.26),right=pulse(0,.24,.3)
   const bite=[pulse(-.86,.22,.21),pulse(0,.28,.32),pulse(-.43,.22,.22)]
   const punch=blow(-1.52,.37,.1,.66),charge=S(-.65,.04)
   if(!heavy&&id<9)l=blow(0,.32,.09,.48)
   if(heavy)l=blow(0,.29,.15,.79)
   f.guard=id===7&&u<-.46
   f.charging=id===8&&u>-.93&&u<-.08&&!f.discharge
   if(electric)electric.material.opacity=f.discharge?0:S(-.96,-.06)*(1-S(.02,.33))*(.69+.25*sin(51*t))
   const descent=id===12&&cycle===0
   const entry=-5.38
   const air=descent?1-S(entry-.24,entry+.3):0
   if(id===12){
    f.diving=descent
    f.breach=descent&&u>=entry&&priorAttack> -entry
    f.land=false
    f.open=f.flame&&u>=-2.28&&u<-.38&&!f.cancel
    const heat=f.flame&&!canceled?S(-2.4,-.45)*(1-S(.02,.52)):0
    const blast=f.flame&&!canceled?S(-.54,-.32)*(1-S(.27,.82)):0;f.blast=blast
    f.heat=heat
    const stagger=f.cancel?pulse(f.interrupted+.22,.22,.77):0
    const surge=canceled?0:S(-.56,.035)**2
    const coil=S(-1.72,-.62)*(1-S(-.42,-.015))
    const follow=S(-.22,.15)*(1-S(.21,.94))
    x=dir*(1.7*(1-S(-4.97,-2.5))+.86*curl-.68*surge)
    y=1.83+.17*sin(t*2.4)+.97*S(-4.91,-3.16)+.66*heat-1.25*stagger-.54*surge
    z+=3.6*S(-4.99,-2.72)+(f.flame?1.25:2.4)*surge-1.2*stagger
    roll=.13*dir*sin(2.5*age)+.23*stagger;yaw=dir*(f.flame?-.14*curl:.18*coil-.18*follow);pitch=-.15*heat+.15*surge+.25*stagger
    if(!f.flame){
     x+=dir*(-.74*coil+.48*follow);y+=.22*coil-.46*follow
     z-=.66*coil;roll+=dir*(.07*coil-.09*follow)
    }
    const lifted=f.flame?0:S(-1.52,-.48)*(1-S(.11,.76))
    const load=S(-1.84,-.65)*(1-S(-.46,-.12)),drive=S(-.45,-.03)*(1-S(.17,.88))
    const snap=S(-.12,.045)*(1-S(.25,.61)),release=S(.08,.32)*(1-S(.32,.81))
    if(f.biting){
     x=dir*(1.7*(1-S(-4.97,-2.5))-.5*load+.18*drive-.74*release)
     y=1.9+.11*sin(t*2.4)+.47*load-.12*drive+.6*release
     z=startZ+3.1*S(-4.99,-2.72)-.42*load+2.52*drive
     yaw=dir*(.08*load-.12*release);roll=dir*(.11*load-.04*drive);pitch=-.12*load+.035*drive
    }else {
     z-=1.45
     const draw=heat*(1-S(-.81,-.4))
     y-=.55*draw
     z-=.84*draw+.62*blast
     roll*=1-.8*heat
    }
    dragon.pose(t,dir,f.flame,heat,f.biting?load:coil,f.biting?drive:follow,stagger,f.biting?.28*load:lifted,S(-.26,.13),f.kick||0,pulse(-4,.96,1.35),f.biting,snap,release,u,smooth,air)
    origin=dir*1.7;returnZ=-9
    const chargeGlow=heat*(1-blast)
    ember.material.opacity=heat*(.64+.16*sin(t*32))
    ember.scale.setScalar(68+104*heat+48*blast)
    for(let j=0;j<jet.length;j++){
     const d=(t*1.96+j*.618)%1,angle=j*2.4+d*1.6
     const radius=d*(20+82*d)*(j%4?.94:.53)
     const o=jet[j],size=(j%4?94:57)*(1+d*1.3)
     o.position.set(radius*cos(angle)+dir*d*17,-21+radius*sin(angle)-d*84,120+d*204)
     o.scale.set(size,size*(.72+.18*sin(j+t*24)),1)
     if(j%3===0){
      const r=(1-d)*(125+60*sin(j*8))
      o.position.set(r*cos(angle),-20+r*sin(angle),128+(1-d)*98)
      o.scale.setScalar(7+11*d)
      o.material.opacity=chargeGlow*sin(d*3.14159)*.97
     }else o.material.opacity=blast*(1-d)*.15
    }
   }else if(id===6){
    origin=dir*.45;x=origin*(1-S(-1.17,.04));y=.54+.95*pulse(-.39,.76,.69)
    z+=5.4*S(-1.18,.06);roll=0;pitch=0
    returnZ=-3.27
   }else if(id===7){
    origin=-dir*1.6;x=origin*(1-S(-1.94,-.64));y=.81+.045*breath+.63*l
    const tuck=pulse(-.83,.52,.51)
    z+=2.45*S(-2,-1)+2*l;roll=.043*sin(age*5);pitch=.64*tuck-.29*l
    y-=.42*tuck;yaw=dir*.74*tuck
   }else if(id===8){
    x=1.48*dir*sin(age*3)*(1-charge);y=2.1+.74*sin(age*2.1)+.55*l
    z+=2.4*S(-1.9,-.71)+.32*l;roll=.27*cos(age*3)
    if(f.discharge)y-=1.8*S(-.64,.24)
   }else if(id===9){
    origin=dir*1.9
    const launch=S(-.49,-.025)**1.96,through=launch*(1-S(.24,.97))
    const heave=blow(.075,.26,.12,.56)
    x=dir*(1.9*(1-S(-3.55,-1.83))-.72*brace+.29*heave)
    y=1.89+.15*S(-3.43,-2.3)-.79*brace-.64*through+.36*heave+.035*breath
    y-=.095*cos(13*u)*(1-S(-2.24,-1.55))
    z+=.13*sin(13*u)*(1-S(-2.24,-1.55))
    z+=4.01*S(-3.58,-2.04)-1.95*brace+(imported?2.22:3.37)*through
    yaw=dir*(.39*brace-.09*heave);pitch=.26*brace+.16*drive-(imported?.18:.41)*heave
    roll=dir*(-.13*brace+.23*heave);returnZ=-5.44
   }else if(id===10){
    const step=S(-3.9,-3.44)+S(-3.36,-3.04)
    const hit=punch+drive,twist=punch-drive,loadSide=f.wind
    x=dir*(.57*sin(step*Math.PI)+.94*loadSide-.58*twist)
    y=1.46+1.1*S(-3.95,-3.08)-.38*abs(loadSide)-.48*hit-.18*cos(step*6.283)
    z+=1.94*step-.66*abs(loadSide)+.95*punch+1.24*drive
    yaw=dir*(.53*loadSide-.12*twist);roll=dir*(-.16*loadSide+.19*twist)
    pitch=-.19*abs(loadSide)+.24*hit;returnZ=-7
   }else if(id===11){
    const lash=blow(-2.02,.38,.08,.46)-blow(-1.33,.38,.08,.46)
    const fold=load(-2.02,1.47)
    x=dir*(1.45*(1-S(-3.78,-2.29))+.67*lash-.36*brace)
    y=2.61+.17*sin(age*2)+1.06*brace-.35*abs(lash)-.96*drive
    z+=4.25*S(-3.8,-2.46)+.64*abs(lash)-.86*brace+1.34*drive-.82*fold
    roll=dir*(.36*lash-.16*brace);pitch=-.24*brace+.17*drive;yaw=dir*(.31*lash-.21*brace)
    returnZ=-7
   }else if(id===0){
    // The root follows the mouth. The spine bends back down into the water.
    const rise=S(-1.57,-.84),coil=S(-.95,-.48),dart=S(-.47,.035)**1.55,down=S(.045,.43)
    origin=-1.25*dir
    x=dir*(-1.25+1.86*rise+.44*coil+.22*sin(7*age))*(1-dart)
    y=-.35+2.49*rise-.92*coil+.67*dart-2.62*down
    z+=2.54*rise-.38*coil+4.64*dart-1.2*down
    yaw=dir*(.28*cos(6*age)-.31*coil)*(1-dart)
    pitch=-.48*(1-rise)+.22*coil-.17*dart+.52*down
    roll=dir*.19*sin(age*6.3)*(1-dart)
    returnZ=-3.06
   }else if(id===1){
    // Sideways scuttle followed by a one-two pincer snap.
    origin=dir*2.35
    x=dir*(2.35-3.37*S(-1.62,-.95)+1.04*S(-.87,-.51)+1.04*pulse(-.28,.21,.26))
    y=1.04+.095*abs(sin(16*u))+.36*(left+right)
    z+=2.07*S(-1.67,-.8)+.94*left+1.32*right
    roll=dir*(.21*left-.24*right)+.054*sin(17*u);yaw=dir*(left-right)*.31
    l=left+right;returnZ=-5
   }else if(id===2){
    // Wide bank, low pass across the bow and exit past the opposite gunwale.
    origin=dir*3.4
    const dive=S(-.81,.08)
    x=dir*(3.4-1.65*S(-1.57,-1.05)+.78*pulse(-.71,.35,.38)-1.85*dive-4.46*S(-.08,.54))
    y=1.44+2.46*pulse(-.91,.81,.9)+.93*S(.02,.42)
    z+=3.7*S(-1.57,-.81)+2.86*dive-1.4*S(.16,.63)
    roll=dir*(.88*pulse(-1.19,.58,.51)-1.04*pulse(-.49,.44,.5)+.61*S(0,.37))
    yaw=-dir*(.29+.31*dive);pitch=.29*sin(age*4.3)
    returnX=-dir*3.67;returnZ=-5.2
   }else if(id===3){
    // Mantle jets out vertically, hangs and recoils as the arms shoot forward.
    origin=dir*.72;x=origin*cos(3.12*age)*(1-S(-.59,0))
    y=1.78+1.42*pulse(-1.26,.5,.5)+.21*breath+.36*curl-.44*l
    z+=2.87*S(-1.51,-.67)+.89*l-1.36*S(.04,.49)
    roll=.24*sin(age*5.2);pitch=.41*curl-.26*l;returnZ=-6.2
   }else if(id===4){
    // Only the lure clears the water before the vertical ambush.
    origin=dir*.55;x=origin*(1-S(-.7,-.15))
    const spring=S(-.78,-.29)
    y=-.73+3.67*spring-1.79*S(-.3,.16)
    z+=.55*S(-1.85,-.76)+3.11*S(-.63,.07)
    pitch=-.62*pulse(-.5,.28,.31)+.23*S(-.21,.17);roll=.12*sin(5*age)
    l=pulse(-.12,.55,.23);returnZ=-3.82
   }else{
    // The trunk stays planted while the left, right and central heads strike.
    x=.47*(bite[0]-bite[2]);y=1.46+.05*breath+.39*bite[1]
    z+=1.19*S(-1.94,-1.37)+1.27*bite[1]
    yaw=.23*(bite[0]-bite[2]);pitch=-.14*curl+.21*bite[1]
    returnZ=-6.9
   }
   const up=id===12?smooth(-.1,1.24,age):id===4?S(-1.96,-1.71):rise
   p0.set(x,-1.52+y-(1-up)*5.86-(heavy?0:exit*5.46),z)
   if(id===0)p0.y=-1.52+y-3*(1-S(-2.06,-1.56))-3*S(.41,.72)
   if(id===9){
    // Wade from the channel bend rather than erupting vertically.
    p0.y=-1.52+y;if(!cycle)p0.z-=12*(1-S(-5.65,-3.12))
    f.land=false;f.breach=false
   }
   if(id===12){
    p0.y=-1.52+y
    if(descent){
     // Accelerate into the channel, carry momentum underwater, then surface.
     const d=min(1,max(0,(u-entry+1.9)/1.9)),rise=S(entry+.54,-2.86)
     const sink=S(entry-.055,entry+.35),drop=1-d*d
     p0.x+=dir*(2.25*drop-1.27*(1-rise))
     p0.z-=8*drop+1.3*(1-rise)
     p0.y+=23*drop+4.12*(1-rise)-11.35*sink*(1-rise)
     pitch+=.66*air-.17*pulse(-3.45,.83,.63)
     roll+=dir*.14*air
     yaw+=dir*(-.17*air+.16*pulse(-3.73,.69,.91))
    }else{
     p0.z+=3.6*(1-S(-4.99,-2.72))
     p0.x-=dir*1.7*(1-S(-4.97,-2.5))
    }
   }
   if((heavy||id===12)&&cycle>0){
    // Stay in the water between swings. Pull back and shift weight.
    const settle=recovery?smooth(heavy?.34:.03,1.02,u):1-smooth(-span+1,-duration+.24,u)
    const idle=id===12?2.16:id===10?1.42:id===11?2.07:1.56
    p0.lerp(new T.Vector3(.36*sin(t*1.8),idle-1.52+.11*breath,id===12?-12.4:startZ+1.5),settle)
    pitch*=1-settle;roll*=1-settle;yaw*=1-settle
    f.land=false
   }
   // Two quick diagonal backsteps. The strike stays planted through contact.
   const retreat=id===9&&recovery&&!f.broken
   const backA=S(.18,.55),backB=S(.55,.96)
   const hops=sin(Math.PI*backA)+.83*sin(Math.PI*backB)
   if(retreat&&u>.18){
    const weight=S(.18,.29)
    const goal=-5.77-2.55*backA-2.18*backB
    p0.z+=(goal-p0.z)*weight
    p0.y+=.31*hops-.14*pulse(.55,.1,.12)
    p0.x+=dir*.19*(sin(Math.PI*backA)-sin(Math.PI*backB))
    pitch+=.12*hops;roll+=dir*.1*(backA-backB)
   }
   f.stepBack=retreat&&((u>=.53&&u-dt<.53)||(u>=.94&&u-dt<.94))
   f.impulse=(f.impulse||0)*Math.exp(-dt*10)
   f.kick=(f.kick||0)+(f.impulse-(f.kick||0))*(1-Math.exp(-dt*36))
   p0.z-=f.kick*(heavy?.105:.39)
   yaw+=(f.impactSide||0)*f.kick*.13
   pitch-=f.kick*(heavy?.055:.19)
   if(heavy&&f.breakTime>0){
    const v=.93-f.breakTime,shock=smooth(0,.14,v)*(1-smooth(.36,.93,v))
    const slump=smooth(.11,.4,v)*(1-smooth(.56,.93,v))
    p0.z-=shock*(id===9?1.96:1.27)
    p0.y+=.34*shock-slump*(id===11?1.52:.85)
    pitch+=slump*.56-shock*.46
    roll+=dir*shock*(id===10?.48:-.27)
    yaw+=shock*(f.impactSide||1)*.35
   }
   a.visible=descent||p0.y> -5
   const blend=1-Math.exp(-dt*(id===5?9:16))
   bankLag+=(roll-bankLag)*blend;pitchLag+=(pitch-pitchLag)*blend
   if(!a.visible||f.heading===undefined)f.heading=yaw
   f.heading+=(yaw-f.heading)*(1-Math.exp(-dt*26))
   a.rotation.set(pitchLag,f.heading,bankLag)
   if(f.biting){
    const grip=S(-.31,-.045)*(1-S(.23,.75))
    if(grip>0){
     const tip=dragon.head.localToWorld(new T.Vector3(0,0,153))
     p0.x+=grip*(dir*.14-tip.x);p0.z+=grip*(-2.19-tip.z);p0.y+=grip*(-.58+.56*(1-S(-.13,.025))-tip.y)
    }
   }
   if(plume){
    plume.visible=f.blast>.001
    if(plume.visible){
     const v=plume.material.uniforms
     dragon.head.localToWorld(v.source.value.set(0,-22,149))
     v.clock.value=time;v.power.value=f.blast;v.front.value=S(-.5,-.015)
    }
   }
   if(retreat&&u>.52)splash(u-(u>.93?.93:.52),p0.x,p0.z+1.18,.48)
   else if(id===12&&descent&&u< -1.92){
    const elapsed=u-entry
    if(elapsed<0)water.visible=false
    else if(elapsed<1.24)splash(elapsed,dir*.43,startZ+1.5,1.92)
    else splash(elapsed-1.24,p0.x,p0.z+2.2,.76)
   }
   else if(id===12&&!recovery)water.visible=false
   else if(id===9&&u<=-.11)water.visible=false
   else if(heavy&&u>-.11)splash(u+.07,x,z+1.36,id===9?1.29:id===10?1.42:1.23)
   else if(id===10&&u>-1.59)splash(u+1.55,x,z+.9,.82)
   else if(id===11&&u>-2.09)splash(u+(u<-1.4?2.06:1.36),x+dir*(u<-1.4?1:-1),z+2.1,1.02)
   else if(id>=10&&recovery)splash(u,x,z+1.1,id===12?1.31:.77)
   else if(u>=landing)splash(u-landing,returnX,returnZ,id===1?.63:.88)
   else if(id===0)splash(age,origin,startZ+.38,1.03)
   else splash(age,origin,startZ,id===4?1.47:id===1?.86:1.16)
   surface.visible=(!descent||u>=entry)&&a.visible&&p0.y>-1.52-width*.4&&p0.y<-1.52+width*.55
   if(surface.visible){
    surface.position.set(p0.x,-1.51,p0.z+width*.11)
    const uniforms=surface.material.uniforms
    uniforms.t.value=t;uniforms.weight.value=smooth(-.4,.08,(p0.y+1.52)/width)*(1-smooth(.28,.55,(p0.y+1.52)/width))
    uniforms.fire.value=(f.heat||0)+1.8*(f.blast||0)
   }
   for(const [,m] of paws)m.visible=false
   if(!a.visible||dragon)return
   if(lure)lure.material.opacity=.65+.27*sin(14*t)+curl*.35
   creature.pose({t,u,dir,retreat,backA,backB,hops,brace,drive,blow,load,l,curl,pulse,bite,punch,left,right,charge,wind:f.wind,hit:f.hit,guard:f.guard})
   if(id===0&&imported&&a.visible){
    // Follow the actual crossing, including the sideways sweep of the tail.
    const segment=a.children[0],verts=segment.children[0].geometry.attributes.position
    segment.updateWorldMatrix(true,false)
    const q=new T.Vector3()
    let sx=0,sz=0,n=0
    for(let i=0;i<verts.count;i+=5){
     q.fromBufferAttribute(verts,i).applyMatrix4(segment.matrixWorld)
     if(abs(q.y+1.52)<.13){sx+=q.x;sz+=q.z;n++}
    }
    if(n){
     surface.visible=true;surface.position.set(sx/n,-1.51,sz/n)
     surface.material.uniforms.weight.value=.86
     surface.material.uniforms.t.value=t
    }else surface.visible=false
   }
   for(const [bone,m] of paws){
    bone.getWorldPosition(m.position)
    m.visible=m.position.y<-.82
    m.position.y=-1.485
    m.material.uniforms.phase.value=time*10+bone.id
   }
  }
  dampRig(a,f,"swim",id===6?.024:.045,id===6)
  return f
 }
 return {spawn,kinds,ready,models}
}
// Local cavity shading, evaluated once in bind pose. Store vertex colour on
// the actual mesh so the occlusion moves with the scales, jaw and armour.
function riverCavities(T,root,id){
 const cells=new Uint8Array(128**3),point=new T.Vector3(),parts=[]
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert()
 const address=(x,y,z)=>(64+Math.floor(x/9))+128*(64+Math.floor(y/9))+16384*(64+Math.floor(z/9))
 root.traverse(o=>{
  if(!o.isMesh||!o.material.map||o.material.transparent)return
  const {position:p,color:c}=o.geometry.attributes
  if(!c)return
  const tr=inv.clone().multiply(o.matrixWorld),indices=new Int32Array(p.count)
  for(let i=0;i<p.count;i++){
   point.fromBufferAttribute(p,i).applyMatrix4(tr)
   const a=address(point.x,point.y,point.z)
   cells[a]=1;indices[i]=a
  }
  parts.push([indices,c])
 })
 const offsets=[1,128,16384,129,127,16383,16385,16256,16512,16513,16511,16255,16257]
 const values=new Float32Array(cells.length)
 for(const [indices,c] of parts)for(let i=0;i<indices.length;i++){
  const a=indices[i]
  let v=values[a]
  if(!v){
   let hits=0
   for(const d of offsets)hits+=cells[a+d]+cells[a-d]+.55*(cells[a+3*d]+cells[a-3*d])
   v=values[a]=Math.min(1.16,Math.max(.27,1.41-hits*.036))
  }
  c.setXYZ(i,c.getX(i)*v,c.getY(i)*v,c.getZ(i)*v)
 }
}
// Reader for the packed, single-primitive GLBs shipped with this build.
async function loadBossRig(T,key){
 const res=await fetch((key==='stag'?'king':key)+'.glb')
 if(!res.ok)throw Error(key+' '+res.status)
 const buf=await res.arrayBuffer(),header=new DataView(buf),len=header.getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)))
 function view(i,Type){
  const x=doc.bufferViews[i]
  return new Type(buf,28+len+x.byteOffset,x.byteLength/Type.BYTES_PER_ELEMENT)
 }
 function data(i){
  const a=doc.accessors[i]
  return view(a.bufferView,({5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array})[a.componentType])
 }
 const [map,roughnessMap,normalMap]=await Promise.all(doc.images.map(async(im,i)=>{
  const url=URL.createObjectURL(new Blob([view(im.bufferView,Uint8Array)],{type:im.mimeType}))
  try{
   const img=new Image();img.src=url;await img.decode()
   const tex=new T.Texture(img);tex.flipY=false;tex.anisotropy=4
   if(!i)tex.colorSpace=T.SRGBColorSpace
   tex.needsUpdate=true;return tex
  }finally{URL.revokeObjectURL(url)}
 }))
 const prim=doc.meshes[0].primitives[0],attrs=prim.attributes,base=new T.BufferGeometry()
 for(const [key,name,n] of [['POSITION','position',3],['NORMAL','normal',3],['TEXCOORD_0','uv',2],['JOINTS_0','skinIndex',4],['WEIGHTS_0','skinWeight',4]])base.setAttribute(name,new T.BufferAttribute(data(attrs[key]),n))
 const index=data(prim.indices),part=[[],[]],v=base.attributes.position
 if(key==='dragon'){
  // The bent tail passes under the starboard wing in the source scan.
  const {skinIndex:joint,skinWeight:weight}=base.attributes
  const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
  for(let i=0;i<v.count;i++){
   const x=v.getX(i),y=v.getY(i),z=v.getZ(i)
   // Only the underside of the mandible follows the hinge. Preserve the
   // upper teeth, nose bridge, eye sockets and the horn bases as skull.
   if(z>.665&&Math.abs(x-.114)<.114){
    const jaw=ease(.68,.758,z)*(1-ease(-.084,-.041,y+.13*(z-.78)))
    for(let h=0;h<4;h++){
     const j=i*4+h
     if(joint.array[j]!==24)continue
     let dest=-1
     for(let l=0;l<4;l++)if(joint.array[i*4+l]===23)dest=i*4+l
     if(dest<0)for(let l=0;l<4;l++)if(weight.array[i*4+l]===0&&l!==h){dest=i*4+l;break}
     if(dest>=0){
      joint.array[dest]=23
      weight.array[dest]+=weight.array[j]*(1-jaw)
      weight.array[j]*=jaw
     }else if(jaw<.5)joint.array[j]=23
    }
   }
   if(z<-.32&&y<-.082&&x>0){
    const t=Math.min(6,Math.max(0,(-z-.19)/.09)),j=Math.floor(t)
    joint.setXYZW(i,2+j,Math.min(8,3+j),0,0)
    weight.setXYZW(i,1-(t-j),t-j,0,0)
    continue
   }
   const side=x>.07?18:12,d=side===18?x-.17:-x-.02
   let span=0
   for(let h=0;h<4;h++){
    const bone=joint.array[4*i+h]
    if(bone===side||bone===side+1)span+=weight.array[4*i+h]
   }
   if(span<.001)continue
   const flex=ease(.16,.77,d),ids=[],weights=[]
   for(let h=0;h<4;h++){
    const bone=joint.array[4*i+h],w=weight.array[4*i+h]
    if(w>0&&bone!==side&&bone!==side+1){ids.push(bone);weights.push(w)}
   }
   if(ids.length>2)continue
   joint.setXYZW(i,side,side+1,ids[0]||0,ids[1]||0)
   weight.setXYZW(i,span*(1-flex),span*flex,weights[0]||0,weights[1]||0)
  }
 }
 for(let i=0;i<index.length;i+=3){
  const j=index[i],x=v.getX(j),y=v.getY(j),z=v.getZ(j)
  const weak=key==='diver'?Math.hypot(x-.068,y-.713)<.147&&z>.066:
    key==='oracle'?Math.hypot(x,y-.41)<.135&&z>.018:
    key==='dragon'?z>.645&&Math.abs(x-.103)<.12&&y>-.116&&y<.138:
    z>.666&&y<.145&&Math.abs(x)<.154
  part[+weak].push(j,index[i+1],index[i+2])
 }
 const geometry=part.map(indices=>{
  const g=new T.BufferGeometry()
  for(const k in base.attributes)g.setAttribute(k,base.attributes[k])
  g.setIndex(indices);return g
 })
 return root=>{
  const rig=new T.Group(),bones=doc.skins[0].joints.map(i=>{
   const b=new T.Bone();b.name=doc.nodes[i].name;b.position.fromArray(doc.nodes[i].translation);return b
  })
  bones.forEach((b,i)=>doc.nodes[i].children?.forEach(j=>b.add(bones[j])))
  rig.add(bones[0]);rig.updateMatrixWorld(true)
  const skeleton=new T.Skeleton(bones)
  const mat=new T.MeshStandardMaterial({map,normalMap,roughnessMap,metalnessMap:roughnessMap,metalness:1,roughness:.91,side:T.DoubleSide})
  mat.normalScale.set(.65,.65)
  // Retain cyan highlights in the scan even under the canyon backlight.
  mat.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    float ice=smoothstep(.035,.24,min(diffuseColor.g,diffuseColor.b)-diffuseColor.r);
    totalEmissiveRadiance+=ice*vec3(.09,.71,1.0)+.15*diffuseColor.rgb;`)
  }
  mat.customProgramCacheKey=()=>key
  if(key==='dragon'||key==='diver')mat.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    vec3 c=diffuseColor.rgb;
    float ember=smoothstep(.29,.84,c.r)*smoothstep(.025,.34,c.g)*(1.-smoothstep(.07,.38,c.b));
    totalEmissiveRadiance+=vec3(1.54,.38,.045)*ember+.16*c;`)
  }
  // Rest-space facial landmarks travel with the skinned head, including the weak-point mesh.
  const jawOpen={value:0}
  const faceState={value:new T.Vector4()}
  const dragonFace=key==='dragon'
  function expression(t,focus,flinch){
   const phase=((t%10.73)+10.73)%10.73
   const blink=(at,d)=>{const q=(phase-at)/d;return q<0||q>1?0:q<.31?q/.31:q<.48?1:(1-q)/.52}
   const close=Math.max(blink(.58,.24),blink(3.43,.21),blink(3.78,.19),blink(7.91,.28))
   const breath=Math.sin(3.13*t)+.29*Math.sin(6.26*t-.73)
   faceState.value.set(Math.min(1,Math.max(close,.44*focus,flinch)),breath,focus,Math.sin(2*t)*.7+.3*Math.sin(5.3*t))
   return breath
  }
  if(dragonFace||key==='stag'){
   const paint=mat.onBeforeCompile
   const centers=dragonFace?'p.x<.116?vec3(.070,.0226,.7693):vec3(.1685,.0244,.7648)':'p.x<.024?vec3(-.021,.012,.865):vec3(.068,.014,.847)'
   const local=`uniform vec4 facial;uniform float jawGap;
   varying vec3 socketCoord;
   vec3 eyeFrame(vec3 p){
    vec3 c=${centers};
    vec3 q=p-c;
    float side=sign(c.x-${dragonFace?'.116':'.024'});
    q.y-=side*q.x*${dragonFace?'.67':'.44'};
    return q/vec3(${dragonFace?'.013,.008,.019':'.015,.010,.021'});
   }
   `
   mat.onBeforeCompile=shader=>{
    paint(shader)
    shader.uniforms.facial=faceState;shader.uniforms.jawGap=jawOpen
    shader.vertexShader=local+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     socketCoord=position;
     vec3 eyeLocal=eyeFrame(position);
     float brow=1.-smoothstep(.4,2.8,length(eyeLocal-vec3(0.,.94,0.)));
     transformed.y-=brow*(.004*facial.x+.0028*facial.z);
     vec3 muzzle=position-vec3(${dragonFace?'.115,-.004,.832':'.032,-.033,.924'});
     float snout=1.-smoothstep(.014,.067,length(muzzle));
     transformed.x+=snout*muzzle.x*(.068*facial.y+.09*facial.z);
     transformed.y+=snout*(.0026*facial.y+.004*facial.z);`)
    shader.fragmentShader=local+shader.fragmentShader
    const hook='vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;'
    shader.fragmentShader=shader.fragmentShader.replace(hook,hook+`
     vec3 mouth=(socketCoord-vec3(${dragonFace?'.114,-.058,.781':'.024,-.097,.864'}))/vec3(${dragonFace?'.087,.068,.111':'.068,.078,.126'});
     float inside=${dragonFace?'.35':'1.0'}*(1.-smoothstep(.74,1.17,length(mouth)))*(1.-smoothstep(.03,.68,jawGap));
     outgoingLight=mix(outgoingLight,vec3(.014,.009,.008)+.045*diffuseColor.rgb,inside);
     vec3 e=eyeFrame(socketCoord);
     float radius=length(e);
     if(radius<1.38){
      float edge=1.-smoothstep(.96,1.38,radius);
      float rim=max(0.,1.-e.x*e.x);
      float top= .86*rim-facial.x*(.94*rim+.14);
      float base=-.53*rim+facial.x*(.44*rim+.12);
      float opening=smoothstep(-.09,.07,min(top-e.y,e.y-base))*(1.-smoothstep(.88,1.,facial.x));
      vec3 lid=diffuseColor.rgb*.095+vec3(.012,.010,.009);
      lid*=.44+.56*smoothstep(.02,.19,abs(e.y-top));
      float iris=1.-smoothstep(.18,.67,length(vec2(e.x-.11*facial.w,e.y*1.18)));
      vec3 shine=vec3(${dragonFace?'1.75,.34,.018':'.22,1.29,1.72'})*iris*(.83+.5*facial.z);
      outgoingLight=mix(outgoingLight,mix(lid,outgoingLight+shine,opening),edge);
     }`)
   }
  }
  const meshes=geometry.map((g,i)=>{
   const m=new T.SkinnedMesh(g,mat)
   m.bind(skeleton,new T.Matrix4());m.userData.solid=true;m.userData.weak=!!i
   m.boundingSphere=new T.Sphere(new T.Vector3(),1.9);m.frustumCulled=false
   rig.add(m);return m
  })
  rig.scale.setScalar(378);rig.position.set(0,0,-85);root.add(rig)
  if(key!=='stag'){
   const b=Object.fromEntries(bones.map(o=>[o.name,o])),{sin,cos}=Math
   const release=()=>{skeleton.dispose();mat.dispose()}
   rig.scale.setScalar({diver:299,oracle:279,dragon:438}[key])
   rig.position.set(0,key==='diver'?-30:key==='oracle'?4:5,key==='dragon'?-82:0)
   if(key==='diver')return {free:release,pose({t,dir,u,load,blow,drive,punch,hit}){
    // Weight shifts through the pelvis before the jab and the heavy cross.
    const prep=load(0,1.13,.49),jab=load(-1.52,1.45,.57),cross=drive
    const carry=blow(.11,.29,.1,.68),jabLag=blow(-1.43,.28,.03,.53)
    b.body.rotation.y=.18*jab-.18*prep+.16*cross-.14*punch
    b.spine.rotation.set(.06+.04*sin(t*2.4)-.19*prep+.18*cross,.26*jab-.36*prep+.12*cross-.35*punch,.17*prep-.14*cross+.09*punch)
    b.lamp.rotation.set(-.12+.12*prep-.17*carry+.042*sin(3.3*t),-.65*b.spine.rotation.y,-.14*prep+.16*carry)
    b.hammerRoot.rotation.set(.19+.83*prep-1.62*cross,-.38*cross,-.18-.65*prep-.13*cross)
    b.hammerElbow.rotation.set(-.42-1.28*prep+.46*cross+.24*carry,.2*prep+.28*cross,.04+.15*carry)
    b.hammerWrist.rotation.x=.29*prep-.26*cross+.17*carry
    b.chain.rotation.x=.2*sin(3*t)+.93*cross-1.43*carry
    b.hookRoot.rotation.set(.39*jab-1.27*punch,.39*punch,.18+.43*jab-.23*punch)
    b.hookElbow.rotation.x=-.91*jab+.12*punch-.08
    b.hookWrist.rotation.x=-.35*punch+.45*jabLag
    for(const tag of ['hook','hammer']){
     const s=tag==='hook'?1:-1
     b[tag+'MantleRoot'].rotation.x=.14*sin(2.6*t+s)+.4*carry+.26*jabLag
     b[tag+'Leg'].rotation.x=s*(.19*prep-.24*cross+.17*punch)
     b[tag+'Knee'].rotation.x=-.23*(jab+prep)
    }
    // Lead with the hips, then free the elbow, then let the wrist roll over.
    const hip=blow(-.18,.39,.1,.56),elbow=blow(-.065,.24,.09,.43)
    const slam=blow(.075,.22,.07,.49),settle=blow(.35,.26,.06,.58)
    const wind=load(0,1.43,.65),step=load(0,1.03,.46)
    b.body.rotation.y+=.16*hip-.19*wind
    b.spine.rotation.x+=.28*slam-.18*wind-.13*settle
    b.spine.rotation.y+=.23*elbow-.21*hip
    b.lamp.rotation.z+=.21*elbow-.28*slam+.13*settle
    b.hammerRoot.rotation.x-=.76*wind+.42*elbow-.33*slam
    b.hammerRoot.rotation.z-=.44*wind-.26*elbow
    b.hammerElbow.rotation.x+=.62*wind-.56*elbow+.49*slam
    b.hammerWrist.rotation.z=.49*wind-.72*slam+.21*settle
    b.hookRoot.rotation.x+=.72*elbow-.48*wind-.42*jab
    b.hookElbow.rotation.x+=.62*blow(-1.46,.19,.04,.46)-.49*step
    b.hookWrist.rotation.z=.44*jab-.56*jabLag
    b.hammerLeg.rotation.x-=.42*step
    b.hammerKnee.rotation.x+=.7*step-.28*slam
    b.hookKnee.rotation.x+=.46*slam
    b.chain.rotation.z=.45*elbow-.92*settle+.15*sin(t*5)
    // Roll the heavy shoulder into guard before the feint.
    const guard=blow(-3.28,.52,.14,.39)
    b.hammerRoot.rotation.x-=.68*guard
    b.hammerElbow.rotation.x-=.81*guard
    b.lamp.rotation.z+=.21*guard
    b.hookRoot.rotation.z+=.28*guard
    mat.emissive.setHex(hit>0?0x260800:0)
   }}
   if(key==='oracle')return {free:release,pose({t,u,blow,load,brace,drive,dir,hit}){
    b.iris.rotation.set(.08*sin(t*2.8)-.13*brace,.23*sin(t*1.91)*(1-drive),0)
    for(const tag of ['L','R']){
     const s=tag==='L'?-1:1,at=s===dir?-2.02:-1.33
     const lash=blow(at,.41,.045,.54),coil=load(at,.79,.33)
     for(let j=0;j<2;j++){
      const fin=b[tag+j+'Root'],q=sin(t*3.4-j*.92+s*.28)
      fin.rotation.set(.11*q,s*(.19*q-.43*brace+.44*drive+.18*lash),s*(.09*q+.12*brace))
      b[tag+j+'Tip'].rotation.y=s*(.26*sin(t*3.4-j*.92-1)+.37*brace-.33*drive)
     }
     for(let j=0;j<7;j++){
      const link=b[tag+(j?'lash'+j:'lashRoot')]
      const whip=blow(at+(j-4)*.024,.37,.08,.48),thrust=blow((j-5)*.025,.39,.13,.68)
      const reach=whip+thrust
      // A travelling bend unrolls from the base and rebounds at the hook.
      const bend=a=>blow(a-.34+j*.048,.27,.03,.32)-.84*blow(a-.13+j*.052,.2,.02,.37)
      const wave=bend(at)+bend(0)
      link.rotation.x=(j===0?-.57:j===1?-.27:-.014)*reach+(.11+.026*j)*sin(t*3.1-j*.66+s)*(.62-.49*reach)+(j<3?.16:-.37)*(brace+coil)
      link.rotation.z=s*((j===0?.41:.06)*(coil+brace)-(j===0?.16:.023)*reach+.069*cos(t*3.2-j*.74+s))
      link.rotation.y=s*(j===0?.18*reach:.047*sin(j+t))
      link.rotation.z+=s*.22*wave
      link.rotation.z+=s*.22*blow(-3.44+j*.065,.42,.05,.47)
      link.rotation.x+=.23*wave-.12*(j>3?1:-1)*(coil+brace)
      link.rotation.y+=s*.14*wave
     }
     const beat=blow(at-.11,.34,.12,.51)+blow(-.11,.35,.15,.62)
     for(let j=0;j<2;j++){
      b[tag+j+'Root'].rotation.z+=s*(j?-.39:.54)*(beat-.82*brace)
      b[tag+j+'Tip'].rotation.x+=s*.52*(beat-lash-drive)
     }
     for(let j=0;j<3;j++)b[tag+'fringe'+j].rotation.x=.23*sin(3*t-j*.9+s)-drive*(j===0?1.12:.28)
    }
    mat.emissive.setHex(hit>0?0x2b0924:0)
   }}
   // A local muzzle frame lets the existing bite constraint and breath VFX
   // share the same moving socket in the scan.
   const head=new T.Group();b.skull.add(head);head.scale.setScalar(.00147)
   head.position.set(.01,-.07,-.055)
   // Recessed oral tissue behind the teeth, attached to the skull.
   const palate=new T.Mesh(new T.SphereGeometry(1,20,12),new T.MeshStandardMaterial({color:0x380e10,roughness:.86}))
   palate.raycast=()=>{}
   b.skull.add(palate)
   return {free(){palate.geometry.dispose();palate.material.dispose();release()},head,pose(t,dir,flame,heat,coil,follow,stagger,lift,sweep,hit,emerge,bite,snap,recoil,u,smooth,air){
    const breathing=expression(t,Math.max(coil,heat,snap),Math.min(1,hit*1.7))
    const load=bite?coil:0,drive=bite?follow:0,cut=flame||bite?0:follow
    const inhale=heat*(1-smooth(-.79,-.42,u))
    const expel=heat*smooth(-.73,-.35,u)
    const sway=sin(t*1.71),pull=load+.64*inhale
    b.body.rotation.set(.025*sway,dir*(.14*load-.19*cut),dir*.071*pull)
    b.chest.rotation.set(-.12*pull+.13*drive+.32*stagger+.035*sin(t*2.4),dir*(.21*load-.3*cut),-.17*dir*lift)
    b.neck.rotation.set(-.57*pull+.22*drive-.21*emerge+.09*sway,dir*.39*load+.09*sin(t*1.6),0)
    b.nape.rotation.set(.46*pull-.22*drive+.11*stagger,-dir*.39*load-.075*sin(t*1.6-.4),dir*.13*pull)
    b.skull.rotation.set(.09-.18*load+.14*drive+.17*snap-.19*heat-.09*sway+.12*hit,-dir*.31*load+.08*sin(t*1.5),.06*dir*recoil)
    const gape=bite?Math.max(load,drive)*(1-snap):heat
    for(const tag of ['L','R']){
     const s=tag==='L'?-1:1,side=s===dir?lift:0
     b[tag+'wingRoot'].rotation.set(-.13*pull-.32*side+.26*cut,-s*(.15*pull-.44*side*sweep),s*(.12*pull+.18*emerge+.27*side+.063*sin(t*2+s)))
     b[tag+'finger'].rotation.z=0
     b[tag+'finger'].rotation.y=s*(.24*sin(t*2.1-.64+s*.22)+.28*pull-.42*drive)
     b[tag+'claw'].rotation.x=.22*pull-.3*drive
     b[tag+'leg'].rotation.x=.29*pull-.31*drive+.074*s*sway
     b[tag+'heel'].rotation.x=-.41*pull+.24*drive
     b[tag+'foot'].rotation.x=.16*pull
    }
    const pulse=(at,len,fall)=>smooth(at-len,at,u)*(1-smooth(at,at+fall,u))
    const thrust=bite?1:flame?.52:.8
    const push=pulse(-.21,.32,.38)*thrust,whip=pulse(-.085,.26,.29)*thrust
    const catchJaw=pulse(.065,.17,.26)*thrust,back=pulse(.34,.29,.51)*thrust
    b.chest.rotation.x+=.21*push-.16*back
    b.neck.rotation.x+=.38*push-.21*pull-.15*back
    b.nape.rotation.x+=.24*pull-.38*push+.3*whip
    b.skull.rotation.x+=-.32*whip+.24*catchJaw-.12*back
    b.skull.rotation.z+=dir*(.24*pull-.27*catchJaw+.19*back)

    for(const tag of ['L','R']){
     const s=tag==='L'?-1:1,delay=s===dir?.08:0
     const stroke=pulse(-.11+delay,.38,.46),fold=pulse(.18+delay,.33,.57)
     b[tag+'wingRoot'].rotation.z+=s*(.38*pull-.51*stroke+.18*fold)
     b[tag+'wingRoot'].rotation.x+=.28*stroke-.17*pull
     b[tag+'finger'].rotation.z+=s*(.34*stroke-.47*fold)
     b[tag+'claw'].rotation.x+=.46*fold-.35*stroke
     b[tag+'heel'].rotation.x+=.46*push-.29*back
     b[tag+'foot'].rotation.x-=.27*whip
    }
    // Brace against the riverbed, expand the chest, then open the throat.
    b.chest.rotation.x+=-.14*inhale+.16*expel
    b.nape.rotation.x+=.19*inhale-.12*expel
    b.skull.rotation.x+=.21*inhale+.08*expel
    const open=Math.min(1,Math.max(gape,.32*cut,.34*stagger)+.18*expel)
    jawOpen.value=open
    palate.position.set(.011,-.119-.006*open,.156-.033*open)
    palate.scale.set(.016,.021+.005*open,.046-.017*open)
    palate.rotation.x=.25
    palate.material.emissive.setRGB(.21*heat,.019*heat,0)
    const angle=-.39+.595*open+.009*breathing
    b.jaw.rotation.x=angle
    b.jaw.position.z=.074+.048*(1-cos(angle))+.053*sin(angle)
    b.jaw.position.y=-.072-.053*(1-cos(angle))+.048*sin(angle)+.012*(1-open)
    const survey=pulse(-2.72,.48,.53)*(1-air)
    b.nape.rotation.y+=dir*.23*survey
    b.skull.rotation.y-=dir*.32*pulse(-2.51,.45,.45)*(1-air)
    b.skull.rotation.x+=.095*(1-open)-.11*survey
    b.skull.rotation.y+=.11*sin(t*1.04)*(1-open)
    for(const side of ['L','R']){
     const sign=side==='L'?-1:1
     b[side+'leg'].rotation.x+=.23*inhale
     b[side+'heel'].rotation.x-=.37*inhale
     b[side+'wingRoot'].rotation.z+=sign*(.23*inhale-.14*expel)
     b[side+'finger'].rotation.y+=sign*.19*expel
    }
    // Fixed swept wings on entry, spreading once to brake against the water.
    for(const tag of ['L','R']){
     const s=tag==='L'?-1:1,root=b[tag+'wingRoot'],tip=b[tag+'finger']
     root.rotation.x+=air*.14
     root.rotation.y+=s*air*.58
     root.rotation.z+=s*air*.32
     tip.rotation.z-=s*air*.15
     tip.rotation.y+=s*air*.24
     b[tag+'claw'].rotation.x+=air*.31
     b[tag+'leg'].rotation.x+=air*.48
     b[tag+'heel'].rotation.x-=air*.66
     b[tag+'foot'].rotation.x+=air*.37
     if(!bite&&!flame&&s===dir){
      root.rotation.y+=s*(.43*coil-.83*pulse(.04,.38,.73))
      tip.rotation.z-=s*.67*pulse(.13,.31,.62)
     }
    }
    b.neck.rotation.x+=air*.09
    b.skull.rotation.x-=air*.19
    for(let i=0;i<7;i++)b['tail'+i].rotation.x=air*(.052*sin(t*2-i*.49)-.035)
    for(let i=0;i<7;i++)b['tail'+i].rotation.y=.16*sin(t*2.6-i*.6)-.1*dir*pull+.14*dir*cut+.22*dir*pulse(-.26+i*.093,.36,.49)
    mat.emissive.setRGB(.045*heat+.11*hit,.008*heat,0)
   }}
  }
  const [body,chest,neck,head,jaw,tail,brush]=bones
  return {free(){skeleton.dispose();mat.dispose()},pose({t,u,dir,wind,drive,blow,hit,retreat,backA,backB,hops}){
   const lift=blow(.065,.236,.12,.565),snap=blow(.08,.16,.12,.49)
   const gait=Math.max(0,Math.min(1,(-u-1.65)*1.7)),breath=Math.sin(t*2.3)
   body.rotation.y=dir*(.085*wind-.13*lift)
   chest.rotation.x=.12*wind-.07*drive+.022*breath
   neck.rotation.set(.21*wind-.19*lift-.025+.037*breath,dir*(.18*wind-.12*lift),dir*.15*lift)
   head.rotation.set(-.15*wind+.14*drive-.19*lift+.025*Math.sin(t*4),-.1*dir*wind,dir*.09*wind)
   const sniff=expression(t,Math.max(wind,drive),Math.max(0,hit*12))
   const toss=blow(-2.43,.46,.04,.43)
   neck.rotation.x-=.28*toss
   head.rotation.y+=dir*(.32*toss-.21*blow(-2.17,.27,.03,.37))
   head.rotation.z+=.042*sniff+.18*dir*toss
   const gape=Math.min(1,Math.max(.8*wind,drive*(1-snap),.4*Math.max(0,hit*12)))
   jawOpen.value=gape
   jaw.rotation.x=-.45+.66*gape+.014*sniff
   jaw.position.z=.129-.021*(1-gape)
   jaw.position.y=-.144+.006*(1-gape)
   tail.rotation.y=.2*Math.sin(t*2.2)-dir*.29*wind;brush.rotation.y=.26*Math.sin(t*2.2-.7)
   tail.rotation.x=.21*drive-.18*wind
   if(retreat){
    chest.rotation.x-=.16*hops
    head.rotation.x+=.09*hops
    tail.rotation.x-=.39*hops
    brush.rotation.y+=.46*dir*(backA-backB)
   }
   for(let leg=0;leg<4;leg++){
    const k=7+leg*3,s=leg<2?-1:1,front=leg%2===0
    const step=s*(front?1:-1)*Math.sin(6.5*u)*gait
    bones[k].rotation.x=step*.24+(front?.23:-.31)*wind+(front?-.51:.46)*drive
    bones[k+1].rotation.x=(front?1:-1)*(.26*Math.max(0,step)-.18*wind+.24*lift)
    bones[k+2].rotation.x=-step*.17+.32*drive-.29*lift
    if(retreat){
     const pair=s*(front?1:-1)*dir
     const first=pair>0?backA:backB
     const bend=Math.sin(first*Math.PI)
     const swing=pair*(backA-backB)
     bones[k].rotation.x+=.48*swing+(front?.29:-.32)*bend
     bones[k+1].rotation.x+=(front?-.79:.86)*bend
     bones[k+2].rotation.x+=.43*(front?1:-1)*bend-.28*swing
    }
   }
   mat.emissive.setHex(hit>0?0x220905:0)
  }}
 }
}
