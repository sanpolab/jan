// Every limb is built in joint-local space. Motion travels outward from the root.
function buildRiverBody(T,root,hide,id){
 const {group:B,scute:Q,surface,ell:E,grid,spur:P,sweep:H,random:R,skin:S,plate:A,horn:K,tooth:F,black:D,iris:I,gum:G,mouth:M,bake,free}=anatomy(T,hide)
 const {sin,cos,PI,abs,max}=Math,tau=2*PI,sides=[-1,1],moves=[],body=B(root)
 F.emissive.setHex(0x654632)
 const tint=[0xb8a39c,0xc27859,0x87bfcd,0xefafa1,0xa4a16b,0x879dac,0xd1ac90,0x99a09b,0x728bff,0x9c9185,0x957957,0xaf76d5][id]
 S.color.setHex(tint);A.color.setHex(tint).multiplyScalar(.65);S.emissive.setHex(tint).multiplyScalar(.24)
 const cyan=surface(0x69afba,.34,false,0x11688a),light=[2,3,4,8,11].includes(id)?cyan:I
 const wax=surface(0x9b5863,.34,true,0x481323), pearl=surface(0xbfe2e2,.2,false,0x87bacc)
 wax.userData.interior=true
 const bone=surface(0xc5b390,.82,true,0x736047)
 function eye(p,x,y,z,r){
  const pale=id===3||id===1
  E(p,D,x,y,z,r*1.43,r*.98,r,0,.06,20,true)
  for(let s of sides){
   H(p,A,[[x-r*1.4,y,z+r*.45,r*.1],[x-r*.54,y+s*.78*r,z+r*.78,r*.23],[x+r*.41,y+s*.73*r,z+r*.88,r*.2],[x+r*1.4,y,z+r*.53,r*.06]],10,14,.08)
  }
  // Raised orbital ridges, broken iris filaments and a pinpoint reflection.
  for(let i=0;i<13;i++){
   const a=tau*i/13,u=cos(a),v=sin(a)
   H(p,i%3?light:bone,[[x+.41*r*u,y+.34*r*v,z+1.07*r,.032*r],[x+.64*r*u,y+.49*r*v,z+.87*r,.009*r]],5,3,.03,true)
  }
  E(p,pearl,x-r*.2,y+.21*r,z+1.22*r,r*.1,r*.09,r*.05,0,0,9,true)
  E(p,pale?bone:light,x,y,z+.64*r,r*.71,r*.57,r*.55,0,0,16,true)
  E(p,D,x,y,z+1.15*r,(id===3?.54:.17)*r,(id===3?.16:.48)*r,.13*r,0,0,12,true)
 }
 function fan(p,s,w,h,z,mat=A){
  function membrane(u,v){
   const rim=sin(PI*u)**.61,vein=cos(PI*16*u),fold=sin(PI*v)
   const tip=id===2?.8*u**3-.08*u:.58*u
   return [s*w*u,h*(tip+rim*(.28-v*(.91+.055*vein+.09*cos(19*u)))-.32*(1-u)*v),z-38*rim+fold*(8*vein-31),.81+.16*vein,u*2,v]
  }
  grid(p,mat,56,18,membrane)
  H(p,K,Array.from({length:15},(_,i)=>[...membrane(i/14,0).slice(0,3),9-i*.61]),10,26)
  for(let j=0;j<8;j++){
   const u=j/8
   H(p,id===2?bone:S,Array.from({length:8},(_,i)=>[...membrane(u+.07*i/7,i/7).slice(0,3),5-i*.67]),8,12,.09)
   if(id===2){
    for(let n=1;n<5;n++){
     const [x,y,Z]=membrane(u+.07*n/6,n/6)
     H(p,bone,[[x,y,Z,2.3],[x+s*9,y-4,Z+5,1.4],[x+s*23,y-17,Z+1,.1]],6,6)
    }
   }
   if(id===2){const [x,y,Z]=membrane(u+.07,1);P(p,K,x,y,Z,8*s,-9-32*R(),-7,3)}
  }
 }
 function tendril(p,x,y,z,r,len,phase,c,mat=S){
  let b=B(p,x,y,z)
  for(let j=0;j<5;j++){
   let a=b,d=len/5,w=r*(1-j*.18)
   H(a,mat,[[0,3,0,w],[0,-d*.52,1,w*.88],[0,-d-2,0,j===4?.1:w*.86]],7,5,.09)
   if(id===3&&r>6&&j<4)for(let i=0;i<4;i++){
    const x=(i%2?-.48:.48)*w,y=-i*d*.25
    E(a,bone,x,y,.78*w,.41*w,.43*w,.31*w,0,.1,8)
    E(a,D,x,y,1.04*w,.23*w,.25*w,.08*w,0,.08,7)
   }
   moves.push(({t,l,pulse})=>{
    const flick=id===3?pulse(j*.036-.11,.45,.39):l
    a.rotation.set((j?0:-.24)+.21*cos(t*3+phase-j*.83)-(j<2?(id===3?.86:.58):.11)*flick,0,(j?.03:c)+.26*sin(t*3.6+phase-j*.76))
   })
   b=B(a,0,-d,0)
  }
 }
 function maw(p,r,aspect=1){
  function powProfile(a,sign){
   const v=Math.max(0,sin(a))
   if(id===5)return sign>0?v**.62:v**2.1
   if(id===4)return sign>0?v**1.35:v**.55
   if(id===2)return 1-abs(cos(a))
   return v
  }
  const upper=B(p),lower=B(p,0,-r*.22,-r*.52)
  grid(upper,M,48,16,(u,v)=>{
   let a=u*tau,m=r*(.39+.63*v+.036*sin(26*a)+.033*cos(31*v))
   return [m*cos(a),m*sin(a)*aspect,r*(.02+v*(.31+.44*abs(sin(a)))),.3+.66*v,u*3,v]
  },true)
  E(upper,D,0,-r*.095,.15*r,r*.82,r*.89*aspect,.09*r,0,.055,28,true)
  if(id===4||id===5){
   // Palatal arches recede towards the dark gullet.
   for(let j=0;j<5;j++){
    const radius=r*(.42+j*.093)
    H(upper,j===4?G:M,Array.from({length:19},(_,i)=>{
     const a=PI*i/18
     return [radius*cos(a),radius*aspect*sin(a),r*(.18+.075*j+.09*sin(a)),r*.034]
    }),7,22,.12,true)
   }
   const tongue=B(lower,0,-r*aspect*.64,r*.32)
   for(let s of sides)H(tongue,wax,[[0,0,0,r*.15],[0,3,r*.31,r*.088],[s*r*.07,8,r*.52,r*.055],[s*r*.18,0,r*.79,.1]],10,14,.08,true)
   moves.push(({t,l})=>tongue.rotation.set(-.21+.16*sin(6*t)-.34*l,.19*cos(5*t),0))
  }
  if(id===5){
   for(let j=0;j<6;j++){
    const h=14+j*4
    H(upper,M,[[-h,-6,14,3],[-h*.65,h*.92,15,3],[0,h*1.43,17,4],[h*.65,h*.92,15,3],[h,-6,14,3]],8,15,.12,true)
   }
  }
  for(let sign of sides){
   let b=sign>0?upper:lower
   const rim=[]
   const count=id===4?46:id===6?26:20
   for(let j=0;j<=count;j++){
    let a=PI*j/count,x=r*cos(a),y=r*powProfile(a,sign)*aspect,z=r*(.34+.46*sin(a)),q=.18+R()*.32
    rim.push([x,sign*y,z,r*(.11+.04*R())])
    if(id!==7&&(j%2||j===8||j===14))P(b,F,x,sign*y,z,-x*.13,-sign*r*(j===5||j===17?.65:q)*(id===4?1.48:id===2?.72:1),-r*.09,r*(id===4?.025:id===5?.082:.058))
   }
   if(id===4||id===5){
    for(let i=1;i<count;i++){
     const [x,y,z,w]=rim[i],len=r*(.17+R()*.47)
     E(b,wax,x,y,z,w*.73,w,w*.74,0,.13,11)
     const dx=x*(.86+R()*.14)
     H(b,F,[[x,y,z-w*.28,r*.024],[dx,y-sign*len*.4,z+3,r*.014],[dx*.9,y-sign*len,z-5,.1]],7,7,.07)
    }
   }
   H(b,G,rim,10,33,.13)
   H(b,S,rim.map(([x,y,z,w])=>[x*1.02,y*1.06,z-r*.21,w*1.82]),12,30,.09)
  }
  if(id===7){
   H(p,K,[[-55,4,12,10],[-26,12,43,14],[0,1,62,15],[26,12,43,14],[55,4,12,10]],12,18)
   P(p,K,0,4,61,0,-32,-6,14)
   for(let s of sides)for(let i=0;i<4;i++){
    const x=s*(19+i*9)
    Q(p,A,[[x,12,46],[x+s*7,45-i*4,32],[x+s*25,53-i*6,6],[x+s*9,16,31]],8,7)
   }
  }
  lower.position.z=0
  E(lower,G,0,-r*aspect*.77,r*.37,r*.54,r*.14,r*.36,0,.08,20,true)
  moves.push(({t,l,curl})=>lower.rotation.x=.17+.027*sin(t*3)+.49*curl-.29*l)
  for(let s of sides){
   E(p,S,s*r*.62,r*aspect*.91,0,r*.53,r*.44,r*.56,s*.26,.08,20)
   eye(p,s*r*.76,r*aspect*.99,r*.54,r*.17)
   H(p,A,[[s*r*.43,r*aspect, r*.52,r*.06],[s*r*.72,r*aspect*1.16,r*.49,r*.1],[s*r*1.32,r*aspect*1.12,0,.1]],12,9)
   for(let j=0;j<7;j++){
    let a=j/7*PI*.88+.12
    P(p,S,s*r*cos(a),r*aspect*sin(a),r*(.16+.46*sin(a)),s*r*.29,r*.27,-r*.35,r*.1)
   }
   P(p,A,s*r*.43,r*aspect*.96,r*.23,s*r*.83,r*.54,-r*.52,r*.23)
  }
  return lower
 }
 if(id===0){
  let b=body
  for(let i=0;i<7;i++){
   let a=b,r=150-i*17
   H(a,S,[[0,0,0,r],[0,0,-48,r+3],[0,0,-86,r-13]],26,9,.07)
   for(let s of sides)P(a,K,s*r,0,-18,s*22,17,-54,9)
   if(i)moves.push(({t})=>a.rotation.set(.19*cos(t*5-i),.34*sin(t*6-i*.75),0))
   b=B(a,0,0,-79)
  }
  // Paired hooked cutting plates outside the oral disc.
  for(let side of sides)for(let i=0;i<3;i++){
   const y=78-i*71,x=side*(143+18*sin(i*1.6))
   H(body,K,[[x,y,17,18],[x*1.21,y+27,61,12],[x*1.17,y+19,103,6],[x*.94,y-7,147,.3]],10,16,.11)
  }
  // The ring of teeth remains circular inside a split shell.
  for(let j=0;j<13;j++){
   const a=tau*j/13,h=abs(sin(a)),r=179+39*h+8*cos(5*a)
   Q(body,A,[[134*cos(a-.3),134*sin(a-.3),28],[176*cos(a-.16),176*sin(a-.16),44],[r*cos(a+.09),r*sin(a+.09),-51],[170*cos(a+.19),170*sin(a+.19),35],[131*cos(a+.29),131*sin(a+.29),32]],27,28)
  }
  for(let j=0;j<77;j++){
   let a=tau*j/77,r=155+R()*5
   E(body,j%3?S:wax,r*cos(a),r*sin(a),62,6+R()*7,6+R()*7,11,0,.16,11)
  }
  E(body,D,0,0,3,144,144,26,0,.04,32,true)
  for(let i=0;i<4;i++){
   let rim=B(body,0,0,35+i*15),r=59+28*i
   grid(rim,i===3?S:i===1?M:wax,68,10,(u,v)=>{let a=tau*u,w=r+19*cos(tau*v)+5*sin(a*21)+3*cos(a*13);return [cos(a)*w,sin(a)*w,18*sin(tau*v),.83+.15*cos(a*21),4*u,v]},true)
   for(let j=0;j<17+i*2;j++){
    let a=tau*j/(17+i*2)+i*.27,d=15+R()*15
    H(rim,F,[[r*cos(a),r*sin(a),9,7],[(r-6)*cos(a),(r-6)*sin(a),25,4],[(r-d)*cos(a+.05),(r-d)*sin(a+.05),12+R()*17,.2]],8,7,.055)
   }
   if(i===3)for(let j=0;j<11;j++){
    const a=tau*j/11
    H(rim,K,[[r*cos(a),r*sin(a),2,8],[(r+11)*cos(a),(r+11)*sin(a),37,5],[(r-22)*cos(a),(r-22)*sin(a),64,.2]],9,11,.11)
   }
   moves.push(({t,l})=>{rim.rotation.z=(i%2?1:-1)*.077*sin(t*6+i);rim.position.z=35+i*15+(32-i*6)*l+6*sin(5*t-i)})
  }
  for(let s of sides)for(let j=0;j<3;j++)tendril(body,s*137,j*52-65,20,5,105,j,s*.9)
 }else if(id===1){
  Q(body,S,[[-154,-5,18],[-104,61,45],[-39,97,43],[39,97,43],[104,61,45],[154,-5,18],[77,-44,67],[0,-55,77],[-77,-44,67]],128,105)
  for(let s of sides){
   for(let j=0;j<4;j++){
    const x=34+j*27,y=73-j*16
    Q(body,A,[[s*(x-34),y-16,90],[s*x,y+13,67],[s*(x+47),y+36,2],[s*(x+26),y-27,78],[s*x,y-54,122]],16,17)
   }
  }
  for(let j=0;j<12;j++){
   const x=(j-5.5)*17
   H(body,A,[[x,-1,113,8],[x*.89,27,122,7],[x*.72,66,77,4],[x*.4,92,27,.3]],9,11,.16)
  }
  for(let s of sides)H(body,K,[[s*9,1,140,10],[s*29,-22,148,11],[s*13,-36,159,.1]])
  for(let i=0;i<40;i++){
   let x=R()*2-1,y=R()*.84
   if(x*x+y*y<1)P(body,A,x*142,y*82,105*Math.sqrt(1-x*x-y*y),x*28,29,18,8+R()*11)
  }
  for(let s of sides){
   for(let j=0;j<3;j++){
    const stalk=B(body,s*(28+j*13),13-j*8,126)
    H(stalk,K,[[0,0,0,4],[s*38,15,28,2.4],[s*92,47-16*j,32,1.4],[s*(135+j*29),87-j*48,46,.18]],7,17)
    moves.push(({t,left,right})=>stalk.rotation.z=s*(.08*sin(6*t+j)-.31*(s<0?left:right)))
   }
   const palp=B(body,s*26,-4,142)
   H(palp,K,[[0,0,0,11],[s*11,-18,17,9],[s*6,-39,27,6],[-s*14,-53,39,.1]])
   for(let i=0;i<4;i++)P(palp,bone,s*8,-15-6*i,17+i*3,-s*12,-5,4,3)
   moves.push(({t,left,right})=>palp.rotation.z=s*(.18*sin(t*8)+.65*(left+right)))
   eye(body,s*42,33,133,13)
   P(body,A,s*17,54,115,s*81,12,-20,11)
   for(let j=0;j<4;j++){
    let hip=B(body,s*109,-9,52-38*j),knee=B(hip,s*(41+j*19),-14+j*12,47-j*39)
    H(hip,A,[[0,0,0,21],[s*44,9,0,16],[...knee.position.toArray(),11]],9,8)
    Q(knee,S,[[-s*9,3,0],[s*9,9,0],[s*(15+j*4),-53,13],[s*(j*21-45),-166+14*j,61],[-s*6,-69,15]],15,10)
    moves.push(({t})=>{hip.rotation.z=s*.21*sin(t*12+j*3);knee.rotation.x=.43*cos(t*12+j*3)})
   }
   const arm=B(body,s*115,0,23),claw=B(arm,s*71,69,50),jaw=B(claw)
   H(arm,S,[[0,0,0,26],[s*83,5,0,18],[s*71,69,50,26]])
   Q(claw,S,[[-29,-11,17],[-37,35,12],[-19,54,25],[0,28,34],[32,43,16],[42,17,14],[7,-23,10]],37,20)
   for(let k of sides)for(let i=0;i<6;i++){
    P(k<0?claw:jaw,K,k*(16+i),27+i*11,13+i*4,-k*14,5,0,5)
    P(k<0?claw:jaw,A,k*(36-i),17+i*11,7+i*4,k*18,12,-2,7)
   }
   for(let k of sides)H(k<0?claw:jaw,S,[[k*19,0,0,25],[k*32,56,26,17],[k*9,126,54,.1]])
   moves.push(({left,right})=>{let q=s<0?left:right;arm.rotation.x=1.19*q;claw.rotation.z=s*(.39-.5*q);jaw.rotation.z=-.42+.82*q})
   for(let j=0;j<4;j++)tendril(body,s*(8+13*j),-12,135,5,80+R()*43,j,s*.37)
  }
 }else if([2,4,7].includes(id)){
  let r=({2:52,4:133,7:53})[id],head=B(body,0,id===7?-27:13,id===7?207:118)
  if(id===2){
   Q(body,A,[[-76,16,33],[-29,69,28],[0,103,9],[29,69,28],[76,16,33],[0,-164,7]],99,111)
   H(body,K,[[0,-83,-13,19],[0,-151,13,11],[0,-256,26,.1]])
  }else if(id===7){
   Q(body,S,[[-135,36,52],[0,114,23],[135,36,52],[81,-43,34],[0,-63,30],[-81,-43,34]],146,85)
  }else{
   Q(body,A,[[-152,-29,42],[-105,108,39],[0,155,-11],[105,108,39],[152,-29,42],[66,-106,10],[-66,-106,10]],125,74)
  }
  const jaw=maw(head,r,id===2?.51:id===7?.33:.95)
  moves.push(({t,curl,l,wind,guard})=>{head.rotation.x=.034*sin(3*t)-.35*curl+.24*l+.56*wind;head.position.z=(id===7?207:118)+46*l-(guard?42:0)})
  if(id===2){
   for(let s of sides){
    const horn=B(head,s*37,4,4)
    H(horn,A,[[0,0,0,16],[s*37,9,18,14],[s*62,48,42,9],[s*59,83,67,.2]],12,18,.1)
    for(let i=0;i<6;i++)P(horn,bone,s*(20+i*7),6+i*6,11+i*5,-s*9,14,9,3)
    moves.push(({t,l})=>horn.rotation.x=.18*sin(3*t)-.58*l)
   }
   for(let s of sides)for(let j=0;j<5;j++)tendril(body,s*(21+6*j),-22,78,4,73+R()*107,j,s*.22)
  }
  if(id===4){
   for(let j=0;j<26;j++){
    let a=tau*j/26,x=139*cos(a),y=132*sin(a)
    H(head,S,[[x*.74,y*.74,-102,24],[x,y,18,20],[x*.94,y,54,10]],11,9,.17)
    if(j%2===0)tendril(head,x,y,11,4,75+R()*67,j,cos(a)*.5,A)
   }
   for(let s of sides){
    for(let j=0;j<5;j++){
     let y=83-37*j,x=114+18*sin(.91*j)
     Q(head,A,[[s*(x-24),y+15,39],[s*(x+14),y+43,17],[s*(201+31*sin(j*2.4+s*.3)),y+91-37*j,-66],[s*(x+34),y-31,21],[s*(x-23),y-26,53]],22,28)
    }
   }
   H(body,A,[[0,114,0,12],[0,260,83,7],[10,228,204,5],[10,118,208,3]])
   const bulb=B(body,10,143,208)
   E(bulb,cyan,0,-25,0,17,24,17,0,.04,16,true)
   for(let j=0;j<7;j++){
    let a=tau*j/7
    H(bulb,K,[[0,0,0,4],[20*cos(a),-14,20*sin(a),3],[16*cos(a),-39,16*sin(a),1],[8*cos(a),-57,8*sin(a),.2]],7,11)
   }
   moves.push(({t,l})=>bulb.rotation.set(.19*sin(t*5)-.84*l,0,.35*sin(t*4)))
   for(let s of sides)for(let j=0;j<17;j++){
    let a=j/17*PI
    P(head,A,s*148*sin(a),135*cos(a),21,s*(24+R()*38),52*cos(a),-54,16)
   }
   for(let j=0;j<18;j++)tendril(jaw,110*cos(j),-94,67,5,36+R()*65,j,.28*cos(j))
  }
  for(let s of sides){
   if(id===2){
    let fin=B(body,s*32,0,20)
    fan(fin,s,225,177,0,S)
    moves.push(({t,l})=>fin.rotation.z=s*(.32*sin(t*4)+.48*l))
    H(body,A,[[0,0,-118,22],[s*29,-89,-237,9],[s*12,-229,-281,.2]])
    for(let j=0;j<7;j++)P(body,K,s*22,r,40-j*21,s*12,45+51*R(),-53,10)
   }
   if(id===7){
    const arm=B(body,s*112,4,31),paw=B(arm,s*48,-104,73)
    H(arm,A,[[0,0,0,38],[s*64,-31,28,30],[s*48,-104,73,23]])
    Q(arm,S,[[s*21,6,16],[s*91,-11,25],[s*67,-97,70],[s*27,-114,84],[s*25,-46,52]],28,31)
    Q(paw,A,[[-35,8,19],[0,29,13],[35,8,19],[45,-4,74],[0,-18,88],[-45,-4,74]],24,21)
    H(paw,K,[[-40,1,29,6],[0,30,43,8],[40,1,29,6]])
    for(let j=-2;j<3;j++){
     H(paw,S,[[j*13,8,28,14],[j*19,0,71,12],[j*21,-7,87,9]],10,11,.1)
     H(paw,bone,[[j*21,-7,86,10],[j*22,-13,106,8],[j*23,-39,130,.1]],11,13,.075)
    }
    moves.push(({t,l,guard})=>{arm.rotation.x=s*.22*sin(t*4)+.67*l;arm.rotation.z=s*(guard?-.9:.24);paw.rotation.x=-.33*l})
   }
   if(id===7){
    if(s===1){
     for(let n=0;n<10;n++){
      let a=tau*n/10
      const at=(d,r,y)=>[r*cos(a+d),y,r*sin(a+d)]
      Q(body,A,[at(-.32,71,133),at(-.32,171,62),at(0,219,22),at(.32,171,62),at(.32,71,133)],25,28)
     }
     Q(body,S,[[-192,44,108],[-62,116,122],[0,157,95],[62,116,122],[192,44,108],[118,27,144],[0,62,163],[-118,27,144]],66,38)
    }
    for(let i=0;i<5;i++){
     const x=32+i*29,y=135-i*16
     Q(body,A,[[s*(x-29),y,134],[s*x,y+12,140],[s*(x+33),y-17,130],[s*(x+22),y-54,175],[s*x,y-28,165]],19,14)
    }
    for(let n=0;n<6;n++)H(head,A,[[s*38,13-n*4,4,6],[s*51,24-n*5,17,5],[s*65,29-n*5,8,.1]],8,8)
    for(let j=0;j<4;j++){let x=s*j*37,y=174-j*30;Q(body,K,[[x,y,-66],[x+s*53,y-33,-37],[x+s*37,y-43,130],[x,y-23,152]],32,14)}
    for(let j=0;j<6;j++)P(body,K,s*(34+j*23),132-j*15,21,s*35,61,-53,16)
   }
  }
 }else if(id===5){
  E(body,S,0,-132,-35,134,77,109)
  for(let s of [-1,0,1]){
   let lower=B(body,s*69,-125,0),upper=B(lower,0,121,0),head=B(upper,0,105,6)
   for(let b of [lower,upper]){
    H(b,S,[[0,-17,0,33],[0,59,0,26],[0,123,2,24]],20,15)
    for(let j=0;j<6;j++){
     Q(b,K,[[-24,19*j+9,14],[0,19*j+2,33],[24,19*j+9,14],[0,19*j-12,28]],10,11)
     for(let k of sides)P(b,A,k*31,20*j,0,k*22,31,-16,9)
    }
   }
   for(let k of sides){
    H(head,K,[[k*34,47,4,14],[k*53,72,-8,10],[k*(78-s*k*14),86,-38,5],[k*73,124-28*abs(s),-79,.2]],9,14,.12)
    for(let i=0;i<4;i++)P(head,A,k*39,33-i*13,16,k*(43-i*4),30-i*13,-31,8)
   }
   Q(head,A,[[-64,49,-5],[-14,111,-20],[14,111,-20],[64,49,-5],[0,-42,21]],46,59)
   H(head,A,[[0,28,-5,40],[0,38,24,34],[0,56,45,23]],18,16,.11)
   let muzzle=B(head,0,0,75),jaw=maw(muzzle,35,1.63)
   for(let d of sides)H(head,S,[[d*39,19,-8,16],[d*47,7,43,14],[d*42,-4,83,8]],12,16,.11)
   for(let j=0;j<5;j++)H(jaw,wax,[[(j-2)*7,-28,14,4],[(j-2)*4,-48,34,3],[(j-2)*3,-52,38,.5]],7,9,.11)
   for(let j=0;j<6;j++)H(head,A,[[-29,54-j*4,32+j*7,1],[0,84-j*5,32+j*7,12-j],[29,54-j*4,32+j*7,1]],10,12,.13)
   for(let side of sides){
    tendril(head,side*38,-13,43,3,99,side+s,.28*side)
    H(head,K,[[side*27,54,8,13],[side*36,89,-5,8],[side*47,144,-41,.1]],10,10)
    for(let j=0;j<5;j++)P(head,A,side*39,24-j*13,18,side*(26-j*2),22-j*8,-32,9)
   }
   moves.push(({t,bite})=>{
    let k=bite[s+1];lower.rotation.z=-s*.79+.08*sin(3*t+s);lower.rotation.x=.26+k*.62
    upper.rotation.set(.23+.52*k,-.29*s,.47*s+.08*cos(t*3+s))
    head.rotation.set(-.46-.98*k,-.16*s,.24*s);jaw.rotation.x=.36+.15*sin(t*4+s*3)-.63*k
   })
  }
 }else{
  const jelly=id===8,crown=B(body,0,65,0)
  if(jelly){
   S.transparent=true;S.opacity=.68
   grid(crown,S,60,24,(u,v)=>{
    let a=u*tau,r=163*(v<.68?v*1.47:1-.41*(v-.68))*(1+.096*cos(10*a))
    return [r*cos(a),156-187*v+21*cos(10*a)*v,r*sin(a),.79+.19*sin(17*a),u*4,v]
   },true)
   const core=surface(0x3039ac,.24,false,0x464bff)
   E(crown,core,0,17,0,73,54,73,0,.09,28,true)
   for(let j=0;j<10;j++){
    const a=tau*(j+.5)/10
    for(let i=1;i<6;i++){
     const r=26*i
     E(crown,cyan,r*cos(a),157-29*i,r*sin(a),2+i*.47,4,2+i*.47,0,.09,8)
    }
   }
   for(let j=0;j<10;j++){
    const a=tau*j/10,frill=B(crown,128*cos(a),-9,128*sin(a))
    frill.rotation.y=PI/2-a
    grid(frill,cyan,6,13,(u,v)=>[(u-.5)*22*(1-v),-v*(56+20*cos(j*3)),11*sin(10*v)+4*cos(8*u),.6+.33*cos(8*u),u,v])
    moves.push(({t,charge})=>frill.rotation.x=.35*sin(t*4+j)-.56*charge)
   }
   const minBell=i=>Math.min(i*.184,1-.05*(i-5))
   for(let j=0;j<20;j++){
    const a=tau*j/20
    H(crown,j%3?A:cyan,Array.from({length:9},(_,i)=>[161*minBell(i)*cos(a),156-23*i,161*minBell(i)*sin(a),2.7]),7,12,.12)
    P(crown,A,141*cos(a),47,141*sin(a),73*cos(a),54,73*sin(a),9)
    tendril(crown,133*cos(a),-12,133*sin(a),2,148+R()*127,j,cos(a)*.24,j%4?S:cyan)
   }
   moves.push(({t,charge,l})=>{core.emissiveIntensity=.66+.25*cos(t*11)+charge*2;cyan.emissiveIntensity=1+2*l})
  }else{
   Q(crown,S,[[-61,-46,44],[-84,19,26],[-41,108,-19],[0,185,-33],[41,108,-19],[84,19,26],[61,-46,44],[0,-72,89]],119,96)
   for(let s of sides){
    const fin=B(crown,s*51,47,0)
    for(let i=0;i<6;i++)H(fin,K,[[0,0,0,6],[s*(36+i*4),32-i*8,12,4],[s*(60+i*6),81-i*21,-22,.2]],8,10)
    moves.push(({t,l})=>fin.rotation.z=s*(.12*sin(5*t)+.56*l))
   }
   for(let s of sides)Q(crown,A,[[0,173,-12],[s*131,42,-27],[s*99,8,10],[s*75,61,30],[0,122,34]],15,16)
   for(let j=0;j<12;j++){
    let a=j*PI/6
    H(crown,A,[[49*cos(a),46*sin(a),94,8],[89*cos(a),83*sin(a),52,11],[122*cos(a),105*sin(a),14,.1]],9,9,.1)
   }
   eye(crown,0,0,92,38)
   for(let i=0;i<6;i++){
    const w=51+i*5
    H(crown,S,[[-w,3+i*2,57,5],[0,28+i*6,110-i*3,7],[w,3+i*2,57,5]],10,18,.07)
   }
   const lid=B(crown,0,27,130)
   H(lid,A,[[-39,-20,-15,3],[0,0,0,7],[39,-20,-15,3]],10,16)
   moves.push(({t,l})=>lid.position.y=27-23*max(0,cos(4*t))**18-9*l)
   for(let s of sides)H(crown,S,[[s*54,4,94,6],[s*23,22,105,9],[0,27,109,9],[-s*35,16,97,6]])
  }
  for(let s of sides){
   if(!jelly){
    let ear=B(crown,s*56,49,-25)
    fan(ear,s,101,135,0,S)
    moves.push(({t,l})=>ear.rotation.z=s*(.22+.26*sin(t*5)+.55*l))
   }
   for(let j=0;j<7;j++){
    let x=s*(j*15+6)
    tendril(crown,x,-32,37*cos(j),jelly?6:12,185+R()*117,j+(s+1)*.5,s*(j*.14),jelly&&j%3===1?cyan:S)
    if(jelly){
     for(let n=0;n<4;n++)P(crown,cyan,s*x,66-j*3,106-n*14,s*7,23,7,3)
    }
   }
  }
  moves.push(({t,l})=>crown.rotation.x=.23*sin(4*t)+.48*l)
 }
 bake()
 const base=S.emissive.clone()
 return {free,pose(q){
  body.rotation.x=-.14*q.hit-.022*sin(q.t*2)
  S.emissive.copy(base)
  if(q.hit>0)S.emissive.addScalar(.23)
  for(let motion of moves)motion(q)
 }}
}
