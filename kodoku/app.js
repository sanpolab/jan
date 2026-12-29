(()=>{var{sin:Fn,cos:fl,min:I0,max:uo,hypot:Bx,PI:ai}=Math,Qs=n=>I0(1,uo(0,n)),ho=n=>Qs(n)**2*(3-2*Qs(n)),on=[["\u565B\u307F\u3064\u304D",1.55,.19,.08,.26,.085],["\u5C3E\u3070\u3055\u307F",2.22,.37,.13,.38,.21],["\u938C\u3067\u5F15\u304D\u8FBC\u307F",2.34,.35,.12,.38,.21],["\u3059\u304F\u3044\u6295\u3052",1.55,.48,.18,.48,0],["\u5927\u3042\u3054\u631F\u307F",1.72,.46,.16,.55,.32],["\u6BD2\u91DD\u7A81\u304D",2.13,.54,.18,.53,0],["\u7259\u3067\u6025\u8972",1.57,.44,.17,.39,.17],["\u984E\u80A2\u3067\u565B\u307F\u3064\u304D",1.3,.29,.13,.45,.11],["\u631F\u3093\u3067\u6BD2\u91DD",2.11,.62,.22,.54,.13],["\u89D2\u3067\u631F\u307F\u6295\u3052",2.36,.56,.21,.53,.12],["\u6BD2\u306E\u8DF3\u8E8D",1.32,.4,.216,.32,0],["\u6BD2\u984E\u306E\u565B\u307F\u7DE0\u3081",1.63,.47,.158,.55,.38],["\u6BD2\u7259\u306E\u4E00\u9583",2.36,.52,.136,.48,.105],["\u84BC\u89D2\u6295\u3052",2.36,.56,.21,.53,.12]];on.push(["\u5927\u30A2\u30B4\u631F\u307F\u6295\u3052",...on[9].slice(1)]);var zx=[["\u6A2A\u565B\u307F","\u9023\u7D9A\u565B\u307F"],["\u5C3E\u306E\u632F\u308A\u6255\u3044","\u4E8C\u6BB5\u3070\u3055\u307F"],["\u7247\u938C\u6255\u3044","\u4EA4\u4E92\u938C"],["\u3072\u306D\u308A\u6295\u3052","\u4E8C\u6BB5\u7A81\u304D\u4E0A\u3052"],["\u6A2A\u632F\u308A\u631F\u307F","\u9023\u7D9A\u631F\u307F"],["\u65CB\u56DE\u523A\u3057","\u9023\u7D9A\u523A\u3057"],["\u6A2A\u8599\u304E\u306E\u7259","\u9023\u7D9A\u565B\u307F","\u5A01\u5687\u304B\u3089\u306E\u6025\u8972"],["\u6A2A\u8599\u304E\u306E\u7259","\u4E8C\u6BB5\u565B\u307F","\u938C\u9996\u843D\u3068\u3057"],["\u6A2A\u8599\u304E\u306E\u6BD2\u91DD","\u4E8C\u9023\u523A\u3057","\u982D\u4E0A\u304B\u3089\u306E\u4E00\u523A\u3057"],["\u89D2\u306E\u6A2A\u6255\u3044","\u4E8C\u6BB5\u3059\u304F\u3044","\u80CC\u8CA0\u3044\u6295\u3052"],["\u3072\u306D\u308A\u8DF3\u3073","\u4E8C\u6BB5\u8DF3\u3073"],["\u6A2A\u632F\u308A\u565B\u307F","\u565B\u307F\u76F4\u3057"],["\u6A2A\u8599\u304E\u306E\u6BD2\u7259","\u4E8C\u9023\u7259","\u938C\u9996\u304B\u3089\u306E\u6025\u8972"],["\u84BC\u89D2\u65CB\u56DE","\u84BC\u89D2\u4E8C\u9023","\u84BC\u5929\u6295\u3052"],["\u6A2A\u632F\u308A\u6295\u3052","\u4E8C\u6BB5\u631F\u307F","\u304B\u3061\u4E0A\u3052\u6295\u3052"]],er=zx.map((n,e)=>[on[e][0],...n]),Vx=["\u984E\u5148\u5F3E\u304D","\u5185\u6B6F\u639B\u3051","\u3059\u304F\u3044\u8FD4\u3057","\u6A2A\u631F\u307F","\u984E\u7DE0\u3081","\u4E09\u53C9\u7A81\u304D","\u89D2\u62BC\u3057","\u4E0A\u4E0B\u631F\u307F","\u9577\u89D2\u3059\u304F\u3044","\u4F53\u5F53\u305F\u308A"],Sf=n=>Vx[n.lot]||er[n.i][n.style||0],Hn=n=>er[n].length===4;function P0(n){let e=n.sequence||0,t=er[n.i].length,i=n.lock,s=i?fl(n.a)*(i.y-n.y)-Fn(n.a)*(i.x-n.x):0,r=((n.id||0)*7+n.i*11)%t;n.style=t===4?[3,1,2,0][(e+r)%4]:[2,0,1][(e+r)%3],n.side=Math.abs(s)>n.r*.16?Math.sign(s):(e+(n.id||0))%2?1:-1,n.sequence=e+1,n.load=n.release=n.beat=0,n.recoilTarget=null,n.echoed=!1}function bf(n){if(n.lock)return;let e=1-Qs(n.atk||0);n.load=e<1?1:0,n.release=e,n.beat=(n.style===2?1:n.style===3?.53:0)*ho((e-.083)/.29)*(1-ho((e-.373)/.31))}function L0(n){let e=n.i,t=n.wind||0,i=n.atk||0,s=n.side||1,r=n.beat||0,o=n.release||0,a=n.style===1,l=n.style===3,c=n.style===2,u=t*(l?1.36:1),f=Math.sin(ai*o)*i,p=(e===7||e===12?0:e===5||e===6?.17:e===11?.052:.102)*(-u+(c?.32:.42)*i+1.04*r-(c?1.48:.47)*f),x=a?s*(e===12||e===7?0:e===5?.55:.115)*(-t+1.5*f):0,M=e===6?(l?.33:.118)*Fn(ai*Qs(i))*(n.lock?1:.12):e===10?a?.36*(n.leap||0):c?.56*r:0:e===5?.31*u-.14*r:0;return[p,x,M]}var hl=n=>n===9||n===13||n===14;function wf(n,e){let[,,t,i]=on[n.i];n.load=Qs(e/t),n.release=n.beat=0;let s=Qs((e-t+i)/i);n.i===10&&(n.leap=4*s*(1-s)),n.atk=s*s*(2-s),n.wind=ho(e/(t-i))*(1-n.atk)}function Lc(n,e){let[,,t,,i,s]=on[n.i],r=e-t;n.lock=r<0,n.grip=n.lock?0:uo(0,s-r),n.lock?wf(n,e):(n.wind=n.leap=0,n.atk=Qs(1-r/i),bf(n))}function N0(n){return n.i===5?ho(n.lock?(n.wind+n.atk)*1.32:n.atk*1.52):0}function Bi(n,e,t,i=0){n.vx=fl(e)*t,n.vy=Fn(e)*t,i&&(n.up=uo(1,n.up),n.fall=i)}function C0(n){let e=n.held;e?.heldBy===n&&(e.heldBy=null),n.held=null,n.grip=0}function D0(n,e,t){let i=n.held;if(!i)return;if(n.hp<=0||i.hp<=0||n.up>0||i.up>0||i.heldBy!==n){C0(n),i.twist=i.toss=i.bank=i.sway=0;return}let[,,,,,s]=on[n.i],r=Qs(1-(n.grip-=e)/s),o=n.i===4?n.r*.27*Fn(4*ai*r)*Fn(ai*r):n.i===11?n.r*.18*Fn(3*ai*r)*Fn(ai*r):0,a=[.11,.15,.46,0,.16,0,.27,.11,.09,.18,0,.25,.22,.18,.18][n.i]*n.r*ho(r),l=uo((i.r+n.r)*.84,n.catchDistance-a),c=n.a,u=1-Math.exp(-36*e);i.x+=(n.x+fl(c)*l-Fn(c)*o-i.x)*u,i.y+=(n.y+Fn(c)*l+fl(c)*o-i.y)*u,i.toss=hl(n.i)?ho(r)*.54*n.r:n.i===4?Fn(ai*r)*.24*n.r:0,i.twist=n.i===14?.19*Fn(ai*r)*(n.id%2?1:-1):n.i===4?.18*Fn(4*ai*r):n.i===11?.23*Fn(3*ai*r)*Fn(ai*r):0;let f=n.style===1,h=n.style===3,p=n.side||1,x=Fn(ai*r);if(i.swingAxis=n.a,i.sway=n.r*p*(f?hl(n.i)?.51*ho(r):.26*x:n.style===2?.106*Fn(4*ai*r)*x:0),i.bank=p*x*(f?.39:h?.22:.09),i.twist+=p*x*(f?.38:h?-.23:0),h&&(i.toss+=x*n.r*(hl(n.i)?.16:.084)),i.vx=i.vy=0,r>=1){let M=i.toss;C0(n),i.toss=i.twist=i.bank=0,hl(n.i)?(i.up=M,Bi(i,c,t?184:317,t?154:206)):n.i===12?(Bi(i,c,103),Bi(n,c,-134)):Bi(i,c,[31,115,-45,0,134,0,55,95,t?96:139,0,0,48,103][n.i])}}function U0(n,e,t,i){let s=n.i,r=on[s][5];if(s===10){Bi(n,t,-91),e.heldBy||Bi(e,t,37);return}if(s===5){Bi(n,t,-188),Bi(e,t,84);return}if(s===3){Bi(e,t+.64*(n.id%2?1:-1),223,153),e.rollDir=n.id%2?1:-1;return}if(s===7&&Bi(n,t,76),r&&e.hp>0&&!e.heldBy&&!n.heldBy&&!e.held&&!n.held&&!e.up){n.grip=r,n.held=e,e.heldBy=n,n.catchDistance=Bx(e.x-n.x,e.y-n.y),e.vx=e.vy=0;return}hl(s)?Bi(e,t,i?186:323,i?167:226):e.heldBy||Bi(e,t,[57,97,-83,0,113,84,48,105,i?96:141,0,37,48,103][s])}function F0(n){return n===7?.84:n===10?.94:n===11?.25:n===12?.83:0}function O0(n,e,t){let i=on[n.i][3],s=Qs(1-n.wait/i),r=n.r*(n.i===12?13:n.i===10?8:4)*Fn(ai*s);return I0(uo(0,e+2)/uo(.047,n.wait*.8),r)*uo(0,fl(t))}function k0(n,e,t){if(n.i<10||n.i>12||e.hp<=0)return;let i=e.toxins??=new Map,s=n.i===10?2:3,r=n.i===12?3:2;i.set(n,{next:t+.33,count:s,damage:r})}function B0(n,e,t){let i=n.toxins;if(i){for(let[s,r]of i){if(s.hp<=0){i.delete(s);continue}if(!(e<r.next)&&(r.next+=.33,--r.count===0&&i.delete(s),n.hp-=r.damage,t(s,n,r.damage,Math.atan2(n.y-s.y,n.x-s.x),!0),n.hp<=0||i!==n.toxins))break}i.size||(n.toxins=null)}}var Gx={199:[240,24,66,20.7],300:[450,37,58,28.4],500:[480,38,53,29],699:[640,48,53,29],899:[830,58,52,29],1e3:[950,64,51,29]},Ut=Object.freeze([["rainbow","\u30CB\u30B8\u30A4\u30ED\u30AF\u30EF\u30AC\u30BF","\u30CB\u30B8\u30A4\u30ED",199,"#87eeda","Phalacrognathus muelleri"],["miyama","\u30DF\u30E4\u30DE\u30AF\u30EF\u30AC\u30BF","\u30DF\u30E4\u30DE",199,"#8cefd2","Lucanus maculifemoratus"],["ogon","\u30AA\u30A6\u30B4\u30F3\u30AA\u30CB\u30AF\u30EF\u30AC\u30BF","\u30AA\u30A6\u30B4\u30F3\u30AA\u30CB",300,"#86c9fc","Allotopus"],["mandibularis","\u30DE\u30F3\u30C7\u30A3\u30D6\u30E9\u30EA\u30B9\u30D5\u30BF\u30DE\u30BF\u30AF\u30EF\u30AC\u30BF","\u30DE\u30F3\u30C7\u30A3\u30D6\u30E9\u30EA\u30B9",500,"#eeb3ff","Hexarthrius mandibularis"],["tarandus","\u30BF\u30E9\u30F3\u30C9\u30A5\u30B9","\u30BF\u30E9\u30F3\u30C9\u30A5\u30B9",1e3,"#ffcb49","Mesotopus tarandus"],["caucasus","\u30B3\u30FC\u30AB\u30B5\u30B9\u30AA\u30AA\u30AB\u30D6\u30C8","\u30B3\u30FC\u30AB\u30B5\u30B9",699,"#ff965d","Chalcosoma chiron"],["fivehorn","\u30B4\u30DB\u30F3\u30C5\u30CE\u30AB\u30D6\u30C8","\u30B4\u30DB\u30F3\u30C5\u30CE",500,"#eeb3ff","Eupatorus gracilicornis"],["grant","\u30B0\u30E9\u30F3\u30C8\u30B7\u30ED\u30AB\u30D6\u30C8","\u30B0\u30E9\u30F3\u30C8\u30B7\u30ED",199,"#84edd5","Dynastes grantii"],["neptune","\u30CD\u30D7\u30C1\u30E5\u30FC\u30F3\u30AA\u30AA\u30AB\u30D6\u30C8","\u30CD\u30D7\u30C1\u30E5\u30FC\u30F3",899,"#ffe174","Dynastes neptunus"],["elephant","\u30BE\u30A6\u30AB\u30D6\u30C8","\u30BE\u30A6\u30AB\u30D6\u30C8",500,"#eeb3ff","Megasoma elephas"]].map(([n,e,t,i,s,r],o)=>Object.freeze({lot:o,id:n,name:e,short:t,power:i,accent:s,latin:r,icon:"lot/"+o+".webp",actor:o<5?14:9,duration:i>=699?5:3,rate:i===199?20:5.7,stats:Object.freeze([e,i,...o===7?[240,24,66,22]:o>=5&&i===500?[470,37,54,29]:Gx[i],parseInt(s.slice(1),16)])})));function As(n=10){if(!globalThis.crypto?.getRandomValues)return Math.floor(Math.random()*n);let e=new Uint32Array(1),t=Math.floor(4294967296/n)*n;do globalThis.crypto.getRandomValues(e);while(e[0]>=t);return e[0]%n}function Nc(){let n=Ut.filter(o=>o.power===199).map(o=>o.lot),e=Ut.filter(o=>o.power!==199).map(o=>o.lot),t=As(100)<60?n[As(n.length)]:e[As(e.length)],i=Ut.map(o=>o.lot).filter(o=>o!==t),s=Array.from({length:4},()=>i.splice(As(i.length),1)[0]),r=As(5);return s.splice(r,0,t),{cards:Object.freeze(s),slot:r,lot:t}}var{cos:Xo,sin:as,PI:qo,min:Ef,max:Rf,abs:Hx}=Math,Dr=n=>Rf(0,Ef(1,n)),Es=n=>(n=Dr(n),n*n*(3-2*n)),Tf=(n,e,t)=>n+(e-n)*t,Wx=[["\u984E\u5148\u3059\u304F\u3044","\u53CD\u3063\u305F\u984E\u5148\u3092\u5DEE\u3057\u8FBC\u307F\u3001\u7247\u5074\u304B\u3089\u3059\u304F\u3063\u3066\u659C\u3081\u306B\u5F3E\u304F\u3002",1.18,.39,.79,1.97,.89,.8],["\u5185\u6B6F\u306E\u5F15\u304D\u5012\u3057","\u5927\u984E\u306E\u5185\u6B6F\u3092\u639B\u3051\u3001\u5F8C\u308D\u811A\u3067\u8E0F\u3093\u5F35\u308A\u306A\u304C\u3089\u5F15\u304D\u5012\u3059\u3002",1.38,.54,.82,1.88,.76,.63],["\u9EC4\u91D1\u306E\u984E\u8FD4\u3057","\u4E0A\u5411\u304D\u306E\u984E\u3092\u652F\u70B9\u306B\u3057\u3066\u3001\u76F8\u624B\u3092\u7E26\u306B\u3072\u3063\u304F\u308A\u8FD4\u3059\u3002",1.29,.4,.84,1.92,.88,.6],["\u9577\u984E\u306E\u632F\u308A\u6255\u3044","\u9577\u3044\u5927\u984E\u306E\u5965\u3067\u631F\u307F\u3001\u4E2D\u811A\u3092\u8EF8\u306B\u5927\u304D\u304F\u6A2A\u3078\u632F\u308A\u6255\u3046\u3002",1.49,.56,.85,1.88,.8,.25],["\u9ED2\u984E\u306E\u53E9\u304D\u843D\u3068\u3057","\u592A\u3044\u5927\u984E\u3067\u7DE0\u3081\u3001\u7D30\u304B\u304F\u63FA\u3055\u3076\u3063\u3066\u304B\u3089\u5730\u9762\u306B\u53E9\u304D\u3064\u3051\u308B\u3002",1.43,.6,.78,1.76,.68,.75],["\u4E09\u53C9\u7A81\u304D\u4E0A\u3052","\u80F8\u306E\u4E8C\u672C\u89D2\u3067\u6A2A\u9003\u3052\u3092\u5C01\u3058\u3001\u4E2D\u592E\u306E\u89D2\u3067\u9AD8\u304F\u7A81\u304D\u4E0A\u3052\u308B\u3002",1.44,.41,.89,1.9,.76,.27],["\u4E94\u89D2\u62BC\u3057\u5D29\u3057","\u80F8\u306E\u56DB\u672C\u89D2\u3067\u9032\u8DEF\u3092\u585E\u304E\u3001\u4E0B\u304B\u3089\u982D\u89D2\u3092\u5DEE\u3057\u8FBC\u3093\u3067\u62BC\u3057\u5D29\u3059\u3002",1.39,.57,.81,1.74,.78,.29],["\u767D\u89D2\u306E\u3072\u306D\u308A\u843D\u3068\u3057","\u4E0A\u4E0B\u306E\u89D2\u3067\u631F\u307F\u3001\u6301\u3061\u4E0A\u3052\u305F\u307E\u307E\u4F53\u3092\u3072\u306D\u3063\u3066\u6A2A\u306B\u843D\u3068\u3059\u3002",1.33,.49,.79,1.75,.71,.25],["\u9577\u89D2\u306E\u80CC\u9762\u6295\u3052","\u9577\u3044\u80F8\u89D2\u306E\u4E0B\u306B\u62B1\u3048\u8FBC\u307F\u3001\u982D\u3092\u632F\u308A\u4E0A\u3052\u3066\u80CC\u5F8C\u3078\u653E\u308A\u6295\u3052\u308B\u3002",1.55,.43,.91,2.12,.78,.36],["\u5DE8\u89D2\u306E\u304B\u3061\u4E0A\u3052","\u592A\u3044\u982D\u89D2\u3092\u4F4E\u304F\u5165\u308C\u3001\u5F8C\u308D\u811A\u3067\u5730\u9762\u3092\u8E74\u3063\u3066\u4F53\u3054\u3068\u62BC\u3057\u4E0A\u3052\u308B\u3002",1.46,.51,.8,1.75,.84,.23]],tr=Wx.map(([n,e,t,i,s,r,o,a],l)=>({name:n,caption:e,duration:t,hit:i,release:s,gx:r,gy:o,pivot:a,reach:r+.3,wind:on[Ut[l].actor][2]}));function Af(n,e,t,i,s=!0,r=0){let o=tr[n],a=o.hit,l=o.release,c=(K,V)=>Es((e-K)/(V-K)),u=(K,V,ne,we)=>c(K,V)*(1-c(ne,we)),f=u(-1,-.36,-.36,0),h=u(-.39,-.02,a-.014,a+.116),p=u(-.82,-.085,.062,.265),x=u(-.62,-.08,a+.06,.99),M=u(-.34,0,.11,.43),g=0,m=0,T=0,v=0,S=0,b=0,y=0,d=0,_=0,w=0,A=0,R=0,P=0,C=0,L=0,U=0,k=0,F=0,B=0,O=u(a,a+.105,l,1),X=u(.01,a*.64,a,a+.14),q=as(64*e)*u(.105,.27,a-.09,a),ae=[.195,.155,.212,.151,.114,.157,.202,.14,.158,.232][n],ce=Dr((i-.46)/.98),W=[.182,.147,.155,.098,.139][n]||0,he=u(a-.027,a+.103,l-.005,.988);switch(n){case 0:{let K=u(.23,.419,.428,.718);b=-.145*f+.205*K,R=-.128*u(-.37,-.14,.035,.18),d=-.2*p+.22*K,v=.262*K,S=.173*K,y=-.14*p+.21*K,w=.16*K,g=-.29*K,A=.17*K,C=.23*K,k=.28*K,U=-.43*K;break}case 1:{let K=u(.04,.505,.655,.95),V=u(.46,.727,.79,.981);m=-.48*K,T=-.215*V,g=.36*V,A=-.144*K+.065*q,v=.18*K-.16*V,S=.075*K-.12*V,y=.2*V,d=.204*V,b=-.1*V,C=.094*K,L=-.178*K,k=.272*K-.251*V,U=.86*V,F=.28*V;break}case 2:{let K=u(.079,.431,.47,.782),V=u(-.82,-.32,-.19,.151);v=.35*K,S=.229*K-.046*V,A=.078*K,w=.257*K,C=.349*K,d=.052*K,y=-.07*K,k=.97*K,L=.108*K;break}case 3:{let K=u(-.72,-.32,-.28,.094),V=c(.193,.666),ne=u(.044,.284,.558,.834);g=-.245*K+1.286*V,m=-.095*ne,T=.146*V,v=.205*ne,w=.116*ne,S=.121*ne,C=.26*ne,_=.14*u(.032,.235,.323,.51)-.13*u(.345,.528,.625,.857),b=-.156*u(.3,.49,.552,.75),d=.135*ne,y=-.166*ne+.212*O,F=.38*V,U=.256*ne;break}case 4:{let K=u(.04,.261,.507,.7),V=u(.51,.686,.764,.965);A=-.086*K+.182*V,w=.27*K,v=.329*K-.15*V,S=.088*K-.08*V,b=.059*q,y=.043*q,d=.067*q,C=.34*K,L=.129*V,U=.128*q,k=.216*K-.46*V,B=.105*q;break}case 5:{let K=u(.138,.449,.49,.82);m=.35*u(.045,.38,.55,.92),A=.105*K,v=.504*K,S=.149*K,w=.355*K,C=.49*K,y=.07*K,k=.674*K;break}case 6:{let K=u(.051,.22,.525,.79),V=c(.067,.564),ne=u(.357,.601,.657,.928);m=.711*V,T=.185*ne,g=.347*ne,v=.105*K+.125*ne,S=.136*K,b=-.136*ne,y=.142*ne,d=.151*ne,w=.087*ne,C=.091*ne,L=.121*K,A=.11*ne,F=.268*ne,U=.553*ne;break}case 7:{let K=u(.091,.4,.497,.79),V=u(.29,.562,.629,.933);P=h,v=.249*K,S=-.067*h,w=.174*K,d=.224*V,y=.283*V,g=-.468*V,b=.145*V,C=.238*K,k=.35*K,U=1.03*V,F=-.308*V;break}case 8:{let K=u(.166,.472,.528,.805);P=h,S=-.065*h+.126*K,v=.55*K,w=.393*K,C=.523*K,A=-.17*K,L=-.148*K,k=.845*K,y=.071*K,g=.145*K+1.95*c(.568,1),m=-.271*c(.651,.993);break}case 9:{let K=u(-.78,-.311,-.09,.336),V=c(.03,.503),ne=u(.201,.542,.635,.951);m=.92*V,g=-.12*K+.169*ne,A=.14*ne-.141*K,v=.266*ne,S=.17*ne-.056*K,w=.168*ne,C=.224*ne,L=.156*ne,y=-.144*K+.118*ne,k=.311*ne,U=.177*ne;break}}let oe=s?1:.58;if(!s){let K=r===2?u(.23,.42,.47,.74):0;_+=(r===1?.177*f-.211*X:0)-.236*g,S+=.069*K,A+=.11*K+.117*m,r===3&&(v+=.091*X)}let xe=(ae-.065*ce)*p,ve=-.057-(n===3?.22:.298)*f+(W*(1-.58*ce)+.057)*h-.212*he,Se={x:oe*A-.151*f+.132*M-.053*O,y:oe*w+.054*f+.054*p,z:t*(.023*f+.018*X),roll:oe*t*y,yaw:oe*t*_,nod:oe*v-.59*xe,neck:oe*S-.41*xe,steer:oe*t*b,cant:oe*t*d,jaw:n<5?ve:0,bias:t*R,brace:x,lift:oe*C,reach:oe*L+.093*M,clamp:P*(1-.36*ce)};return{ax:m,az:t*T,up:0,lean:0,tilt:0,turn:t*g,pose:Se,bank:t*U,pitch:k,spin:t*F,drop:B}}function V0(n){if(n.lot==null||!n.lock&&!(n.atk>0)&&!(n.special&&n.act!=null))return null;let e=n.lock?Dr(n.load||0)-1:n.special&&n.act!=null?n.act:Dr(1-n.atk);return Af(n.lot,e,n.side||1,n.lock?.r/n.r||n.held?.r/n.r||n.ratio||.7,!!n.special,n.style).pose}function z0(n,e,t){let i=n.pose,s=e.gx-e.pivot,r=e.gy-.57,o=e.pivot+s*Xo(i.neck)-r*as(i.neck),a=.57+s*as(i.neck)+r*Xo(i.neck),l=o*Xo(i.nod)-a*as(i.nod)+i.x+.04+.193*t,c=i.z-s*as(i.steer)-o*as(i.yaw)-.52*as(i.roll);return n.x=n.ax+Xo(n.turn)*l-as(n.turn)*c,n.z=n.az+as(n.turn)*l+Xo(n.turn)*c,n.h=Rf(0,o*as(i.nod)+a*Xo(i.nod)+i.y-.65*t+n.drop),n.spin+=n.turn-i.yaw,n}var Xx=[[.74,-1.11,.47,-1.14,.36,-.5],[.18,.56,.048,1.14,-.19,.41],[1.06,.12,.66,.11,2*qo,.06],[-1.13,1.12,.52,.52,.31,1.14],[.183,0,.024,.284,-.43,.12],[1.51,.36,1.26,.67,2*qo,.39],[.92,.83,.117,1.38,.07,.38],[.09,-.86,.21,1.88,.25,-.63],[-3.98,.23,1.45,-.37,2*qo,.072],[1.43,.27,.3,.51,.28,.32]];function Dc(n,e,t=1,i=.7,s=tr[n].reach){let r=tr[n],o=Ef(e,r.hit),a=Es(e/.156),l=z0(Af(n,e,t,i),r,i);if(e<=r.hit)return l.x=Tf(s,l.x,a),l.z*=a,l.h*=a,l;let c=z0(Af(n,o,t,i),r,i),u=Dr((e-r.hit)/(r.release-r.hit)),f=Dr((e-r.release)/(1-r.release)),[h,p,x,M,g,m]=Xx[n],T=Dr((i-.71)/1.19),v=1-.165*T,S=u*(1-u)*4,b=4*f*(1-f)**2,y=n===4?u*u:u,d=v*(y+.083*Es(f));return l.x=c.x+h*d,l.z=c.z+t*p*d,l.h=c.h*(1-y*y)+x*v*S+.158*b,l.bank=(c.bank*(1-u)+t*M*u)*(1-Es(f))-.105*t*b,l.pitch=g>=qo?Tf(c.pitch,g,Es(u))-.093*b:Tf(c.pitch,g,Es(u))*(1-Es(f))+.125*b,l.spin=c.spin+t*m*Es(u),l}function G0(n,e,t){let i=n.lot,s=tr[i],r=Rf(-1,Ef(1,t<0?t/s.wind:t/s.duration)),o=e.r/n.r,a=n.side||1,l=Dc(i,r,a,o),c=1-Es((r+1)/.68),u=1-Es(Hx(r-s.release)/.076);return Object.assign(n,{x:l.ax-.18*c,y:l.az,up:0,a:l.turn,bank:0,pitch:0,wind:r<0?as((r+1)*qo):0,atk:0,hit:0,act:r<0?void 0:r,lock:r<0?e:null,load:Dr(r+1),grip:0,special:!0,style:3,ratio:o,speed:0,step:t*3.5+4,prizePose:l.pose}),Object.assign(e,{x:l.x+.12*c,y:l.z,up:l.h,a:qo+l.spin,bank:l.bank,pitch:l.pitch,hit:u*.168,speed:0,wind:0,atk:0,load:0,grip:0,step:t*3.5+4}),l}var{sin:fo,cos:H0,PI:ir,min:qx,max:Yx,abs:Eb}=Math,dl=n=>Yx(0,qx(1,n)),nr=n=>(n=dl(n),n*n*(3-2*n)),W0=(n,e,t)=>n+t*(e-n),Zx=[["\u5F15\u304D\u305A\u308A\u8FBC\u307F",.66,.44,.82,1.25,"\u811A\u3092\u304F\u308F\u3048\u305F\u307E\u307E\u5F8C\u308D\u3078\u4E0B\u304C\u308A\u3001\u5DE3\u306E\u65B9\u3078\u5F15\u304F\u3002"],["\u5C3E\u3070\u3055\u307F\u8FD4\u3057",.92,.48,.78,1.88,"\u5C3E\u306E\u30CF\u30B5\u30DF\u3092\u9589\u3058\u3001\u4F53\u3092\u3072\u306D\u3063\u3066\u5F8C\u65B9\u3078\u6255\u3046\u3002"],["\u938C\u306E\u62B1\u3048\u8FBC\u307F",.98,.49,.81,1.92,"\u4E21\u938C\u3092\u305F\u305F\u3093\u3067\u5F15\u304D\u5BC4\u305B\u3001\u53E3\u5143\u306B\u62BC\u3055\u3048\u8FBC\u3080\u3002"],["\u89D2\u306E\u8DF3\u306D\u4E0A\u3052",1.12,.44,.91,1.58,"\u89D2\u3092\u5DEE\u3057\u8FBC\u307F\u3001\u76F8\u624B\u3092\u659C\u3081\u524D\u3078\u8DF3\u306D\u98DB\u3070\u3059\u3002"],["\u5927\u984E\u306E\u7DE0\u3081\u4E0A\u3052",1.01,.56,.82,1.51,"\u5927\u984E\u3067\u80F8\u3092\u631F\u307F\u3001\u6301\u3061\u4E0A\u3052\u3066\u304B\u3089\u5730\u9762\u306B\u843D\u3068\u3059\u3002"],["\u98DB\u3073\u523A\u3057\u96E2\u8131",.97,.42,.74,1.78,"\u6025\u964D\u4E0B\u3057\u3066\u91DD\u3092\u7A81\u304D\u7ACB\u3066\u3001\u5F27\u3092\u63CF\u3044\u3066\u98DB\u3073\u53BB\u308B\u3002"],["\u7CF8\u306E\u62D8\u675F",1.48,.52,.85,1.35,"\u524D\u811A\u3067\u62BC\u3055\u3048\u3001\u7CF8\u3092\u304B\u3051\u3066\u565B\u307F\u3064\u304D\u3001\u5F8C\u308D\u3078\u8DF3\u3076\u3002"],["\u767E\u8DB3\u7D61\u307F",1.55,.54,.83,1,"\u9577\u3044\u80F4\u3067\u9003\u3052\u9053\u3092\u585E\u304E\u3001\u984E\u80A2\u3067\u565B\u307F\u3064\u304F\u3002"],["\u92CF\u6B62\u3081\u306E\u6BD2\u91DD",1.39,.56,.84,1.65,"\u4E21\u30CF\u30B5\u30DF\u3067\u52D5\u304D\u3092\u6B62\u3081\u3001\u982D\u4E0A\u304B\u3089\u5C3E\u91DD\u3092\u632F\u308A\u4E0B\u308D\u3059\u3002"],["\u80CC\u9762\u6295\u3052",1.42,.55,.932,2.12,"\u89D2\u3067\u631F\u307F\u4E0A\u3052\u3001\u982D\u3092\u8D8A\u3048\u3066\u80CC\u4E2D\u5074\u307E\u3067\u6295\u3052\u98DB\u3070\u3059\u3002"],["\u6BD2\u306E\u4F53\u5F53\u305F\u308A",.84,.44,.82,1.18,"\u8E0F\u307F\u5207\u3063\u3066\u4F53\u3054\u3068\u3076\u3064\u304B\u308A\u3001\u53CD\u52D5\u3067\u8DF3\u306D\u8FD4\u308B\u3002"],["\u565B\u307F\u3064\u304D\u56DE\u8EE2",1.21,.55,.86,1.45,"\u565B\u3093\u3060\u307E\u307E\u4F53\u3092\u3072\u306D\u308A\u3001\u7372\u7269\u3092\u6A2A\u5012\u3057\u306B\u3059\u308B\u3002"],["\u5DFB\u304D\u7DE0\u3081",1.96,.59,.86,2.08,"\u7259\u3067\u6349\u3048\u3001\u76F8\u624B\u306E\u5468\u308A\u306B\u80F4\u3092\u5DFB\u304D\u3064\u3051\u3066\u52D5\u304D\u3092\u5C01\u3058\u308B\u3002"],["\u84BC\u89D2\u6253\u3061\u4E0A\u3052",1.42,.43,.92,2.11,"\u4E0B\u306E\u89D2\u3092\u7A81\u304D\u4E0A\u3052\u3001\u76F8\u624B\u3092\u7A7A\u4E2D\u3067\u7E26\u306B\u4E00\u56DE\u8EE2\u3055\u305B\u308B\u3002"],["\u5927\u984E\u65CB\u56DE\u6295\u3052",1.42,.57,.93,2.01,"\u5927\u984E\u3067\u631F\u3093\u3067\u8E0F\u3093\u5F35\u308A\u3001\u6A2A\u306B\u632F\u308A\u56DE\u3057\u3066\u653E\u308A\u6295\u3052\u308B\u3002"]],zi=Zx.map(([n,e,t,i,s,r],o)=>({name:n,duration:e,hit:t,release:i,reach:s,caption:r,wind:on[o][2]}));function Uc(n,e,t=1,i=.7,s=zi[n].reach){let{hit:r,release:o,reach:a}=zi[n],l=(U,k)=>nr((e-U)/(k-U)),c=(U,k,F)=>l(U,k)*(1-l(k,F)),u=fo(e*ir*7)*c(.02,.24,o),f=(U,k)=>{let F=dl((e-U)/(k-U));return 4*F*(1-F)},h=dl((e-r)/(o-r)),p=f(r,o),x=l(n===9?.232:n===13?.268:.02,r),M=f(o,1),g=c(r-.13,r,r+.21),m=l(0,.185),T=l(.74,1),v=W0(s,a,m),S=0,b=0,y=0,d=0,_=0,w=0,A=0,R=0,P=0,C=0,L=0;switch(n){case 0:w=-.88*l(.07,.73)+.11*T,v+=w+.06*u+.27*T,S=.21*u,y=.23*u;break;case 1:P=1.09*c(.11,.53,1),v=v*H0(P)-1.06*l(.48,.95),S=a*fo(P)+.76*l(.54,.93),y=P-.66*T,b=.38*p;break;case 2:v-=.96*l(.02,.35)-.55*T,b=.61*c(.06,.37,.9),_=-.79*c(.02,.42,.82),S=.079*u;break;case 3:b=.53*x*(1-h)+1.82*p+.17*M,v+=1.94*h,S=.67*h,_=2*ir*nr(h)-.33*p,y=.55*nr(h);break;case 4:b=.77*c(.09,.52,.82)+.117*f(.82,.95),y=.49*u,d=.48*c(0,.64,.87),S=.28*u,v+=.69*T;break;case 5:R=.73-.55*c(.03,.43,.75)+.45*c(.38,.72,1),w=.23*g-.87*T,A=.53*c(.43,.83,1),v+=.41*g,S=.36*l(.41,.86),d=.65*g;break;case 6:w=.18*c(.05,.36,.89)-.78*l(.765,.975),v-=.23*c(.06,.44,.95),R=.46*f(.765,.98),d=.42*c(.04,.48,.95)+.16*u,S=.09*u,_=.22*g;break;case 7:S=.087*u,_=.26*g,y=-.47*c(.15,.53,.97),d=.36*u,v+=.33*T;break;case 8:v-=.19*c(.08,.4,.84)-.49*T,d=.3*u,b=.25*c(.08,.4,.74),_=.46*g,S=.09*u;break;case 9:v-=1.09*x+4.12*h,b=1.8*x*(1-h)+1.58*p+.24*M,S=.28*h,_=-1.04*x-(2*ir-1.04)*nr(h),d=.42*p,y=.32*h;break;case 10:w=.31*g-1.16*l(.43,.9),R=.86*f(.42,.91),d=.68*g,v+=.72*l(.39,.93),S=-.19*g;break;case 11:{let U=c(.08,.57,.93);C=1.27*U,P=.42*U,S=.87*U+.28*T,v+=.2*g,d=-1.46*U,_=-.17*g,y=.39*U;break}case 12:{let U=l(.015,.39)*(1-l(.805,1));v=W0(v,.78+.022*fo(33*e),U),v+=.34*T,S=.068*u,y=1.18*c(.1,.48,.96)+.18*u,b=.09*U+.05*g,d=-.23*U+.1*u,_=.22*g;break}case 13:v-=.56*x-1.65*h,b=1.65*x*(1-h)+2.78*p+.33*M,S=-.35*h,_=-.65*x-(2*ir-.65)*nr(h),d=-.48*p,y=.49*h;break;case 14:{P=2.085*l(.22,.58)*(1-l(.665,1));let U=2.085*l(.22,.58);v=v*H0(U)-1.82*h,S=a*fo(U)+.97*h,b=.65*l(.015,.29)*(1-h)+1.07*p+.18*M,y=U+3.3*nr(h),d=-.61*x-(2*ir-.61)*nr(h),_=.17*p;break}}return{ax:w,az:A*t,up:R,turn:P*t,lean:C*t,tilt:L,x:v,z:S*t,h:b,spin:y*t,bank:d*t,pitch:_}}function Cf(n,e){let t=n.i;n.style=Hn(t)?3:2,n.special=!0,n.act=e<0?void 0:dl(e/zi[t].duration),Lc(n,Math.max(0,zi[t].wind+e))}function X0(n,e,t){let i=n.i,{reach:s,wind:r,hit:o,duration:a}=zi[i],l=dl(t/a),c=n.side||1,u=Uc(i,l,c,e.r/n.r),f=1-nr((t+r)/r);Cf(n,t),Object.assign(n,{x:u.ax,y:u.az,up:u.up,a:u.turn,bank:u.lean,pitch:u.tilt,hit:0,ratio:e.r/n.r,speed:0}),i===5&&(n.up=t<0?.73+.61*f:u.up,n.a+=ir*(1-f)),i===1&&(n.a+=ir),n.x-=f*.22,i===10&&t<0&&(n.up+=.77*n.leap),i===6&&t<0&&(n.up+=.35*fo(n.atk*ir)),i===7&&(n.chain=Array.from({length:25},(p,x)=>[n.x-5.45*x/24,n.y+.24*fo(x*.43)]));let h=1-nr(Math.abs(l-o)/.086);Object.assign(e,{x:u.x+.13*f,y:u.z,up:u.h,a:ir+u.spin,bank:u.bank,pitch:u.pitch,hit:h*.18,wind:0,atk:0,grip:0,speed:0,load:0,release:1,step:t*3.5+4}),e.i===7&&(e.chain=Array.from({length:25},(p,x)=>[e.x+5.45*e.r*x/24,e.y+.18*fo(x*.43)]))}function q0(n){let e=document.createElement("canvas"),t=e.getContext("2d"),i=540,s=1280,r=124;e.width=i,e.height=s,t.drawImage(n,144,175,i,s,0,0,i,s),t.globalCompositeOperation="destination-out";let o=t.createLinearGradient(0,0,r,0);return o.addColorStop(0,"#000"),o.addColorStop(1,"#0000"),t.fillStyle=o,t.fillRect(0,0,r,s),t.globalCompositeOperation="destination-over",t.drawImage(n,144+i,175,r,s,0,0,r,s),function(a,l,c,u,f=1){a.save(),a.translate(l,c),a.scale(f,f);let h=u/f%i;for(let p=-1;p<=2;p++)a.drawImage(e,(p-1)*i-h,-s/2,i+.45,s);a.restore()}}var If=["01a2b7f8-420d-7724-853d-264785f5b06c","01a2b7f8-7774-771a-b49a-0cced40a0118","01a2b7f8-8f97-71ba-89ee-44f06a58fc89","01a2b7f8-28cd-77e2-a7a7-8aeb179441db","01a2b7f7-f867-7091-bd7e-3d8e14a7d82d","01a2b7f8-5967-764a-ac23-7bef523a9c01","01a2b7f8-104a-72a3-b733-9876eb075359","01a2b7e4-270b-7084-b222-2ba96a430c4b","01a2b7e4-0cb3-758e-9ae6-00364e297564","01a2b7e4-415f-71bb-9de8-55b12945bdb6"],li=["ant","earwig","mantis","kabuto","stag","hornet","tarantula","scolopendra","scorpio","hercules"];If.push("01a2bb89-80a2-75cd-922b-fef68ec319ec","01a2bb89-e2eb-72f0-889a-58a9bb4c0fd3","01a2bb89-3cfe-72e3-b873-b9eb4deeba08",If[9],If[4]);li.push("frog","gila","viper","ricky","giraffa");var Y0=n=>n>=10?5:n>=7?4:n>=5?3:n>=2?2:1,Fc=n=>n>=99?"Lv.100":"Lv."+(n+1),Z0=n=>n===10?.3:n===2||n===5||n===7?.15:0;function Pf(n=!1){let e="kodoku:streaks:v1",t=new Map,i=new Map,s=0,r=0,o=!0;try{let h=n?[]:JSON.parse(sessionStorage.getItem(e)||"[]");for(let p of h)typeof p?.name!="string"||!Number.isInteger(p.i)||p.i<0||p.i>=li.length||!Number.isInteger(p.kills)||p.kills<1||p.key!=null&&typeof p.key!="string"||(p.pic!=null&&(typeof p.pic!="string"||!/^https:\/\//.test(p.pic))&&delete p.pic,t.set(p.key||p.name,{...p,stamp:++s}))}catch{o=!1}let a=(h,p)=>p.kills-h.kills||h.stamp-p.stamp;function l(h){return Array.from((h?t:i).values()).sort(a)}let c=()=>{try{sessionStorage.setItem(e,JSON.stringify(l(!0))),o=!0}catch{o=!1}};function u(h){let p=h.manual?t:i,x=h.name,M=h.manual&&h.key||x;h.kills<1||(p.get(M)?.kills||0)>=h.kills||(p.set(M,{name:x,...h.manual&&h.key?{key:h.key}:{},...h.manual&&h.pic?{pic:h.pic}:{},i:h.i,lot:h.lot,skin:h.skin,kills:h.kills,stamp:++s}),r++,h.manual&&!n&&c())}function f(){t.clear(),i.clear(),r++,n||c()}return{record:u,list:l,clear:f,get version(){return r},get live(){return t.size>0},get saved(){return o}}}var Vm=0,yd=1,Gm=2;var Co=1,Hm=2,Ta=3,qi=0,Bn=1,Dn=2,Io=0,Aa=1,vd=2,Md=3,Sd=4,Wm=5;var Po=100,Xm=101,qm=102,Ym=103,Zm=104,Km=200,Jm=201,jm=202,$m=203,bd=204,wd=205,Qm=206,e1=207,t1=208,n1=209,i1=210,s1=211,r1=212,o1=213,a1=214,mu=0,gu=1,xu=2,la=3,_u=4,yu=5,vu=6,Mu=7,Td=0,l1=1,c1=2,Os=0,Ad=1,Ed=2,Rd=3,Cd=4,Id=5,Pd=6,Ld=7,ad="attached",u1="detached",Nd=300,vr=301,Wr=302,Zl=303,Kl=304,zr=1e3,Gi=1001,ca=1002,Kt=1003,Ea=1004;var Jl=1005;var In=1006,qu=1007;var ks=1008;var di=1009,Dd=1010,Ud=1011,Ra=1012,Yu=1013,ds=1014,ti=1015,ps=1016,Zu=1017,Ku=1018,Lo=1020,Fd=35902,Od=35899,kd=1021,Bd=1022,Yi=1023,Ps=1026,Bs=1027,Ju=1028,ju=1029,Xr=1030,$u=1031;var Qu=1033,jl=33776,$l=33777,Ql=33778,ec=33779,eh=35840,th=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37488,lh=37489,tc=37490,ch=37491,uh=37808,hh=37809,fh=37810,dh=37811,ph=37812,mh=37813,gh=37814,xh=37815,_h=37816,yh=37817,vh=37818,Mh=37819,Sh=37820,bh=37821,wh=36492,Th=36494,Ah=36495,Eh=36283,Rh=36284,nc=36285,Ch=36286;var yo=2300,vo=2301,du=2302,ld=2303,cd=2400,ud=2401,hd=2402,h1=2500;var zd=0,ic=1,Ca=2,f1=3200;var Ih=0,d1=1,Mr="",_n="srgb",jn="srgb-linear",Rl="linear",kt="srgb";var pu=7680;var p1=519,m1=512,g1=513,x1=514,Vd=515,_1=516,y1=517,Gd=518,Hd=519,Wd=35044;var Xd="300 es",Hi=2e3,ua=2001;function Kx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Jx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jx.Float16Array=Float16Array);function jx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function v1(){let n=ha("canvas");return n.style.display="block",n}var K0={},fa=null;function Cl(...n){let e="THREE."+n.shift();fa?fa("log",e,...n):console.log(e,...n)}function M1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=M1(n);let e="THREE."+n.shift();if(fa)fa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=M1(n);let e="THREE."+n.shift();if(fa)fa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wi(...n){let e=n.join(" ");e in K0||(K0[e]=!0,rt(...n))}function S1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var b1={[mu]:mu,[xu]:vu,[_u]:_u,[la]:yu,[gu]:gu,[vu]:xu,[Mu]:Mu,[yu]:la},Ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],J0=1234567,wl=Math.PI/180,Mo=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function qd(n,e){return(n%e+e)%e}function $x(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Qx(n,e,t){return n!==e?(t-n)/(e-n):0}function Tl(n,e,t){return(1-t)*n+t*e}function e_(n,e,t,i){return Tl(n,e,1-Math.exp(-t*i))}function t_(n,e=1){return e-Math.abs(qd(n,e*2)-e)}function n_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function i_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function s_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function r_(n,e){return n+Math.random()*(e-n)}function o_(n){return n*(.5-Math.random())}function a_(n){n!==void 0&&(J0=n);let e=J0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function l_(n){return n*wl}function c_(n){return n*Mo}function u_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function h_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function sc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function f_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),h=o((e-i)/2),p=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*u,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ph(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Zd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Lh={DEG2RAD:wl,RAD2DEG:Mo,generateUUID:zs,clamp:vt,euclideanModulo:qd,mapLinear:$x,inverseLerp:Qx,lerp:Tl,damp:e_,pingpong:t_,smoothstep:n_,smootherstep:i_,randInt:s_,randFloat:r_,randFloatSpread:o_,seededRandom:a_,degToRad:l_,radToDeg:c_,isPowerOfTwo:u_,ceilPowerOfTwo:h_,floorPowerOfTwo:sc,setQuaternionFromProperEuler:f_,normalize:Zd,denormalize:Yd},st=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],p=r[o+1],x=r[o+2],M=r[o+3];if(f!==M||l!==h||c!==p||u!==x){let g=l*h+c*p+u*x+f*M;g<0&&(h=-h,p=-p,x=-x,M=-M,g=-g);let m=1-a;if(g<.9995){let T=Math.acos(g),v=Math.sin(T);m=Math.sin(m*T)/v,a=Math.sin(a*T)/v,l=l*m+h*a,c=c*m+p*a,u=u*m+x*a,f=f*m+M*a}else{l=l*m+h*a,c=c*m+p*a,u=u*m+x*a,f=f*m+M*a;let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*f+l*p-c*h,e[t+1]=l*x+u*h+c*f-a*p,e[t+2]=c*x+u*p+a*h-l*f,e[t+3]=u*x-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(j0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(j0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lf.copy(this).projectOnVector(e),this.sub(Lf)}reflect(e){return this.sub(Lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lf=new $,j0=new an,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],x=i[8],M=s[0],g=s[3],m=s[6],T=s[1],v=s[4],S=s[7],b=s[2],y=s[5],d=s[8];return r[0]=o*M+a*T+l*b,r[3]=o*g+a*v+l*y,r[6]=o*m+a*S+l*d,r[1]=c*M+u*T+f*b,r[4]=c*g+u*v+f*y,r[7]=c*m+u*S+f*d,r[2]=h*M+p*T+x*b,r[5]=h*g+p*v+x*y,r[8]=h*m+p*S+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,x=t*f+i*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=f*M,e[1]=(s*c-u*i)*M,e[2]=(a*i-s*o)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nf.makeScale(e,t)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nf.makeRotation(-e)),this}translate(e,t){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nf=new dt,$0=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q0=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d_(){let n={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?Rl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jn]:{primaries:e,whitePoint:i,transfer:Rl,toXYZ:$0,fromXYZ:Q0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:$0,fromXYZ:Q0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var St=d_();function ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yo,Su=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yo===void 0&&(Yo=ha("canvas")),Yo.width=e.width,Yo.height=e.height;let s=Yo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ur(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ur(t[i]/255)*255):t[i]=ur(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p_=0,da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Df(s[o].image)):r.push(Df(s[o]))}else r=Df(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Df(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Su.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var m_=0,Uf=new $,bn=class n extends Ls{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=In,o=ks,a=Yi,l=di,c=n.DEFAULT_ANISOTROPY,u=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=zs(),this.name="",this.source=new da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uf).x}get height(){return this.source.getSize(Uf).y}get depth(){return this.source.getSize(Uf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Nd;bn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(p+1)/2,b=(m+1)/2,y=(u+h)/4,d=(f+M)/4,_=(x+g)/4;return v>S&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=y/i,r=d/i):S>b?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=_/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=d/r,s=_/r),this.set(i,s,r,t),this}let T=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(g-x)/T,this.y=(f-M)/T,this.z=(h-u)/T,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bu=class extends Ls{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new da(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends bu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Il=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wu=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,f,h,p,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,h,p,x,M,g)}set(e,t,i,s,r,o,a,l,c,u,f,h,p,x,M,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Zo.setFromMatrixColumn(e,0).length(),r=1/Zo.setFromMatrixColumn(e,1).length(),o=1/Zo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*f,x=a*u,M=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=h-M*c,t[9]=-a*l,t[2]=M-h*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,x=c*u,M=c*f;t[0]=h+M*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,x=c*u,M=c*f;t[0]=h-M*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=M-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,x=a*u,M=a*f;t[0]=l*u,t[4]=x*c-p,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=M-h*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+x,t[10]=h-M*f}else if(e.order==="XZY"){let h=o*l,p=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g_,e,x_)}lookAt(e,t,i){let s=this.elements;return Si.subVectors(e,t),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Ur.crossVectors(i,Si),Ur.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Ur.crossVectors(i,Si)),Ur.normalize(),Oc.crossVectors(Si,Ur),s[0]=Ur.x,s[4]=Oc.x,s[8]=Si.x,s[1]=Ur.y,s[5]=Oc.y,s[9]=Si.y,s[2]=Ur.z,s[6]=Oc.z,s[10]=Si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],x=i[2],M=i[6],g=i[10],m=i[14],T=i[3],v=i[7],S=i[11],b=i[15],y=s[0],d=s[4],_=s[8],w=s[12],A=s[1],R=s[5],P=s[9],C=s[13],L=s[2],U=s[6],k=s[10],F=s[14],B=s[3],O=s[7],X=s[11],q=s[15];return r[0]=o*y+a*A+l*L+c*B,r[4]=o*d+a*R+l*U+c*O,r[8]=o*_+a*P+l*k+c*X,r[12]=o*w+a*C+l*F+c*q,r[1]=u*y+f*A+h*L+p*B,r[5]=u*d+f*R+h*U+p*O,r[9]=u*_+f*P+h*k+p*X,r[13]=u*w+f*C+h*F+p*q,r[2]=x*y+M*A+g*L+m*B,r[6]=x*d+M*R+g*U+m*O,r[10]=x*_+M*P+g*k+m*X,r[14]=x*w+M*C+g*F+m*q,r[3]=T*y+v*A+S*L+b*B,r[7]=T*d+v*R+S*U+b*O,r[11]=T*_+v*P+S*k+b*X,r[15]=T*w+v*C+S*F+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],M=e[7],g=e[11],m=e[15],T=l*p-c*h,v=a*p-c*f,S=a*h-l*f,b=o*p-c*u,y=o*h-l*u,d=o*f-a*u;return t*(M*T-g*v+m*S)-i*(x*T-g*b+m*y)+s*(x*v-M*b+m*d)-r*(x*S-M*y+g*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],M=e[13],g=e[14],m=e[15],T=t*a-i*o,v=t*l-s*o,S=t*c-r*o,b=i*l-s*a,y=i*c-r*a,d=s*c-r*l,_=u*M-f*x,w=u*g-h*x,A=u*m-p*x,R=f*g-h*M,P=f*m-p*M,C=h*m-p*g,L=T*C-v*P+S*R+b*A-y*w+d*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(a*C-l*P+c*R)*U,e[1]=(s*P-i*C-r*R)*U,e[2]=(M*d-g*y+m*b)*U,e[3]=(h*y-f*d-p*b)*U,e[4]=(l*A-o*C-c*w)*U,e[5]=(t*C-s*A+r*w)*U,e[6]=(g*S-x*d-m*v)*U,e[7]=(u*d-h*S+p*v)*U,e[8]=(o*P-a*A+c*_)*U,e[9]=(i*A-t*P-r*_)*U,e[10]=(x*y-M*S+m*T)*U,e[11]=(f*S-u*y-p*T)*U,e[12]=(a*w-o*R-l*_)*U,e[13]=(t*R-i*w+s*_)*U,e[14]=(M*v-x*b-g*T)*U,e[15]=(u*b-f*v+h*T)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,x=r*f,M=o*u,g=o*f,m=a*f,T=l*c,v=l*u,S=l*f,b=i.x,y=i.y,d=i.z;return s[0]=(1-(M+m))*b,s[1]=(p+S)*b,s[2]=(x-v)*b,s[3]=0,s[4]=(p-S)*y,s[5]=(1-(h+m))*y,s[6]=(g+T)*y,s[7]=0,s[8]=(x+v)*d,s[9]=(g-T)*d,s[10]=(1-(h+M))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Zo.set(s[0],s[1],s[2]).length(),a=Zo.set(s[4],s[5],s[6]).length(),l=Zo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ls.copy(this);let c=1/o,u=1/a,f=1/l;return ls.elements[0]*=c,ls.elements[1]*=c,ls.elements[2]*=c,ls.elements[4]*=u,ls.elements[5]*=u,ls.elements[6]*=u,ls.elements[8]*=f,ls.elements[9]*=f,ls.elements[10]*=f,t.setFromRotationMatrix(ls),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Hi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===Hi)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===ua)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Hi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===Hi)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===ua)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zo=new $,ls=new ct,g_=new $(0,0,0),x_=new $(1,1,1),Ur=new $,Oc=new $,Si=new $,em=new ct,tm=new an,ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(em,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tm.setFromEuler(this),this.setFromQuaternion(tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},__=0,nm=new $,Ko=new an,sr=new ct,kc=new $,pl=new $,y_=new $,v_=new an,im=new $(1,0,0),sm=new $(0,1,0),rm=new $(0,0,1),om={type:"added"},M_={type:"removed"},Jo={type:"childadded",child:null},Ff={type:"childremoved",child:null},Of=!0,kf=!0,fn=class n extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new ci,i=new an,s=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new dt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Of,this.matrixWorldAutoUpdate=kf,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.multiply(Ko),this}rotateOnWorldAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.premultiply(Ko),this}rotateX(e){return this.rotateOnAxis(im,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return nm.copy(e).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(im,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kc.copy(e):kc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(pl,kc,this.up):sr.lookAt(kc,pl,this.up),this.quaternion.setFromRotationMatrix(sr),s&&(sr.extractRotation(s.matrixWorld),Ko.setFromRotationMatrix(sr),this.quaternion.premultiply(Ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(om),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M_),Ff.child=e,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(om),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,y_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,v_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Of}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Of=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kf=e}};fn.DEFAULT_UP=new $(0,1,0);var Cn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},S_={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,i),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},w1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},po={h:0,s:0,l:0};function Bf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=qd(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Bf(o,r,e+1/3),this.g=Bf(o,r,e),this.b=Bf(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function i(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let i=w1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return St.workingToColorSpace(Xn.copy(this),e),Math.round(vt(Xn.r*255,0,255))*65536+Math.round(vt(Xn.g*255,0,255))*256+Math.round(vt(Xn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=_n){St.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(po),cs.s===0&&(cs.h=po.h),po.s===0&&(po.h=cs.h);let i=Tl(cs.h,po.h,t),s=Tl(cs.s,po.s,t),r=Tl(cs.l,po.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ot;ot.NAMES=w1;var hr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=new $,rr=new $,zf=new $,or=new $,jo=new $,$o=new $,am=new $,Vf=new $,Gf=new $,Hf=new $,Wf=new Dt,Xf=new Dt,qf=new Dt,Ll=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),us.subVectors(e,t),s.cross(us);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){us.subVectors(s,t),rr.subVectors(i,t),zf.subVectors(e,t);let o=us.dot(us),a=us.dot(rr),l=us.dot(zf),c=rr.dot(rr),u=rr.dot(zf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,or.x),l.addScaledVector(o,or.y),l.addScaledVector(a,or.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Wf.setScalar(0),Xf.setScalar(0),qf.setScalar(0),Wf.fromBufferAttribute(e,t),Xf.fromBufferAttribute(e,i),qf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wf,r.x),o.addScaledVector(Xf,r.y),o.addScaledVector(qf,r.z),o}static isFrontFacing(e,t,i,s){return us.subVectors(i,t),rr.subVectors(e,t),us.cross(rr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return us.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),us.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;jo.subVectors(s,i),$o.subVectors(r,i),Vf.subVectors(e,i);let l=jo.dot(Vf),c=$o.dot(Vf);if(l<=0&&c<=0)return t.copy(i);Gf.subVectors(e,s);let u=jo.dot(Gf),f=$o.dot(Gf);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(jo,o);Hf.subVectors(e,r);let p=jo.dot(Hf),x=$o.dot(Hf);if(x>=0&&p<=x)return t.copy(r);let M=p*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector($o,a);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return am.subVectors(r,s),a=(f-u)/(f-u+(p-x)),t.copy(s).addScaledVector(am,a);let m=1/(g+M+h);return o=M*m,a=h*m,t.copy(i).addScaledVector(jo,o).addScaledVector($o,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hs):hs.fromBufferAttribute(r,o),hs.applyMatrix4(e.matrixWorld),this.expandByPoint(hs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bc.copy(i.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hs),hs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ml),zc.subVectors(this.max,ml),Qo.subVectors(e.a,ml),ea.subVectors(e.b,ml),ta.subVectors(e.c,ml),!Yf(b_,Qo,ea,ta,zc)))return!1;Fr.subVectors(ea,Qo),Or.subVectors(ta,ea),mo.subVectors(Qo,ta);let t=[0,-Fr.z,Fr.y,0,-Or.z,Or.y,0,-mo.z,mo.y,Fr.z,0,-Fr.x,Or.z,0,-Or.x,mo.z,0,-mo.x,-Fr.y,Fr.x,0,-Or.y,Or.x,0,-mo.y,mo.x,0];return Yf(t,Qo,ea,ta,zc)?(Vc.crossVectors(Fr,Or),t=[Vc.x,Vc.y,Vc.z],Yf(t,Qo,ea,ta,zc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new $,new $,new $,new $,new $,new $,new $,new $],hs=new $,Bc=new Ti,Qo=new $,ea=new $,ta=new $,Fr=new $,Or=new $,mo=new $,ml=new $,zc=new $,Vc=new $,go=new $,b_=[1,0,0,0,1,0,0,0,1];function Yf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){go.fromArray(n,r);let a=s.x*Math.abs(go.x)+s.y*Math.abs(go.y)+s.z*Math.abs(go.z),l=e.dot(go),c=t.dot(go),u=i.dot(go);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Sn=new $,Gc=new st,w_=0,Zt=class extends Ls{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gc.fromBufferAttribute(this,t),Gc.applyMatrix3(e),this.setXY(t,Gc.x,Gc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.array)}};var qn=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},T_=new Ti,gl=new $,Zf=new $,ui=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);let t=gl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Zf)),this.expandByPoint(gl.copy(e.center).sub(Zf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A_=0,Vi=new ct,Kf=new fn,na=new $,bi=new Ti,xl=new Ti,Rs=new $,Hc=new $,Wc=new $,yn=class n extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kx(e)?ma:qn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return Kf.lookAt(e),Kf.updateMatrix(),this.applyMatrix4(Kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hc.addVectors(this.boundingBox.min,bi.min),Wc.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Hc),this.boundingBox.expandByPoint(Wc)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xl.setFromBufferAttribute(a),this.morphTargetsRelative?(Hc.addVectors(bi.min,xl.min),Wc.addVectors(bi.max,xl.max),bi.expandByPoint(Hc),bi.expandByPoint(Wc)):(bi.expandByPoint(xl.min),bi.expandByPoint(xl.max))}bi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Rs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rs));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rs.fromBufferAttribute(a,c),l&&(na.fromBufferAttribute(e,c),Rs.add(na)),s=Math.max(s,i.distanceToSquared(Rs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)a[w]=new $,l[w]=new $;let u=new $,f=new $,h=new $,p=new st,x=new st,M=new st,g=new $,m=new $;function T(w,A,R){c[w]=c[A]=c[R]=1,u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,R),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,A),M.fromBufferAttribute(r,R),f.sub(u),h.sub(u),x.sub(p),M.sub(p);let P=1/(x.x*M.y-M.x*x.y);isFinite(P)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(P),m.copy(h).multiplyScalar(x.x).addScaledVector(f,-M.x).multiplyScalar(P),a[w].add(g),a[A].add(g),a[R].add(g),l[w].add(m),l[A].add(m),l[R].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let w=0,A=v.length;w<A;++w){let R=v[w],P=R.start,C=R.count;for(let L=P,U=Math.min(e.count,P+C);L<U;L+=3)T(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new $,b=new $,y=new $,d=new $;function _(w){y.fromBufferAttribute(s,w),d.copy(y);let A=a[w];S.copy(A),S.sub(y.multiplyScalar(y.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(d.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(d,S).normalize()),b.crossVectors(d,A);let P=b.dot(l[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,P)}for(let w=0,A=i.count;w<A;++w)c[w]&&_(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,u=new $,f=new $;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rs.fromBufferAttribute(e,t),Rs.normalize(),e.setXYZ(t,Rs.x,Rs.y,Rs.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let m=0;m<u;m++)h[x++]=c[p++]}return new Zt(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wd,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function lm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Jn=new $,xa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.data.array)}},Jf=new $,E_=new $,R_=new dt,fs=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Jf.subVectors(i,t).cross(E_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Jf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||R_.getNormalMatrix(e),s=this.coplanarPoint(Jf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C_=0,$n=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Aa,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=wd,this.blendEquation=Po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pu,this.stencilZFail=pu,this.stencilZPass=pu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var lr=new $,jf=new $,Xc=new $,qc=new $,So=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jf.copy(e).add(t).multiplyScalar(.5),Xc.copy(t).sub(e).normalize(),qc.copy(this.origin).sub(jf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xc),a=qc.dot(this.direction),l=-qc.dot(Xc),c=qc.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*l-a,h=o*a-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let M=1/u;f*=M,h*=M,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jf).addScaledVector(Xc,h),p}intersectSphere(e,t){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);let i=lr.dot(this.direction),s=lr.dot(lr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,x=t.x-o.x,M=t.y-o.y,g=t.z-o.z,m=i.x-o.x,T=i.y-o.y,v=i.z-o.z,S=Math.abs(l),b=Math.abs(c),y=Math.abs(u),d,_,w,A,R,P,C,L,U,k,F,B;if(S>=b&&S>=y?(w=l,P=f,U=x,B=m,l>=0?(d=c,_=u,A=h,R=p,C=M,L=g,k=T,F=v):(d=u,_=c,A=p,R=h,C=g,L=M,k=v,F=T)):b>=y?(w=c,P=h,U=M,B=T,c>=0?(d=u,_=l,A=p,R=f,C=g,L=x,k=v,F=m):(d=l,_=u,A=f,R=p,C=x,L=g,k=m,F=v)):(w=u,P=p,U=g,B=v,u>=0?(d=l,_=c,A=f,R=h,C=x,L=M,k=m,F=T):(d=c,_=l,A=h,R=f,C=M,L=x,k=T,F=m)),w===0)return null;let O=d/w,X=_/w,q=1/w,ae=A-O*P,ce=R-X*P,W=C-O*U,he=L-X*U,oe=k-O*B,xe=F-X*B,ve=oe*he-xe*W,Se=ae*xe-ce*oe,K=W*ce-he*ae;if(s){if(ve<0||Se<0||K<0)return null}else if((ve<0||Se<0||K<0)&&(ve>0||Se>0||K>0))return null;let V=ve+Se+K;if(V===0)return null;let ne=q*(ve*P+Se*U+K*B);return(V>0?ne<0:ne>0)?null:this.at(ne/V,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ns=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cm=new ct,xo=new So,Yc=new ui,um=new $,Zc=new $,Kc=new $,Jc=new $,hm=new $,fm=new $,dm=new $,jc=new st,$c=new st,Qc=new st,$f=new Dt,eu=new Dt,pm=new $,tu=new $,ln=class extends fn{constructor(e=new yn,t=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){eu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&($f.fromBufferAttribute(o[c],t),a?eu.addScaledVector($f,f):eu.addScaledVector($f.sub(i),f))}i.add(eu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(r),xo.copy(e.ray).recast(e.near),!(Yc.containsPoint(xo.origin)===!1&&(xo.intersectSphere(Yc,um)===null||xo.origin.distanceToSquared(um)>(e.far-e.near)**2))&&(cm.copy(r).invert(),xo.copy(e.ray).applyMatrix4(cm),!(i.boundingBox!==null&&xo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){let g=h[x],m=o[g.materialIndex],T=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let S=T,b=v;S<b;S+=3){let y=a.getX(S),d=a.getX(S+1),_=a.getX(S+2);s=nu(this,m,e,i,c,u,f,y,d,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=x,m=M;g<m;g+=3){let T=a.getX(g),v=a.getX(g+1),S=a.getX(g+2);s=nu(this,o,e,i,c,u,f,T,v,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){let g=h[x],m=o[g.materialIndex],T=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=T,b=v;S<b;S+=3){let y=S,d=S+1,_=S+2;s=nu(this,m,e,i,c,u,f,y,d,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=x,m=M;g<m;g+=3){let T=g,v=g+1,S=g+2;s=nu(this,o,e,i,c,u,f,T,v,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function I_(n,e,t,i,s,r,o,a){let l;if(e.side===Bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===qi,a),l===null)return null;tu.copy(a),tu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(tu);return c<t.near||c>t.far?null:{distance:c,point:tu.clone(),object:n}}function nu(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Zc),n.getVertexAttribute("position",l,Kc),n.getVertexAttribute("position",c,Jc);let u=I_(n,e,t,i,Zc,Kc,Jc,pm);if(u){let f=new $;Ll.getBarycoord(pm,Zc,Kc,Jc,f),s&&(n.getVertexAttribute("uv",a,jc),n.getVertexAttribute("uv",l,$c),n.getVertexAttribute("uv",c,Qc),u.uv=new st().addScaledVector(jc,f.x).addScaledVector($c,f.y).addScaledVector(Qc,f.z)),r&&(n.getVertexAttribute("uv1",a,jc),n.getVertexAttribute("uv1",l,$c),n.getVertexAttribute("uv1",c,Qc),u.uv1=new st().addScaledVector(jc,f.x).addScaledVector($c,f.y).addScaledVector(Qc,f.z)),o&&(n.getVertexAttribute("normal",a,hm),n.getVertexAttribute("normal",l,fm),n.getVertexAttribute("normal",c,dm),u.normal=new $().addScaledVector(hm,f.x).addScaledVector(fm,f.y).addScaledVector(dm,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new $,materialIndex:0};Ll.getNormal(Zc,Kc,Jc,h.normal),u.face=h,u.barycoord=f}return u}var _l=new Dt,mm=new Dt,gm=new Dt,xm=new Dt,yl=new Dt,iu=new $,Qf=new ui,_m=new ct,ed=new So,kn=class extends ln{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ad,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,iu),this.boundingBox.expandByPoint(iu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,iu),this.boundingSphere.expandByPoint(iu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qf.copy(this.boundingSphere),Qf.applyMatrix4(s),e.ray.intersectsSphere(Qf)!==!1&&(_m.copy(s).invert(),ed.copy(e.ray).applyMatrix4(_m),!(this.boundingBox!==null&&ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ed)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(yl.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,yl),i.x=yl.x,i.y=yl.y,i.z=yl.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ad?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===u1?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;mm.fromBufferAttribute(s.attributes.skinIndex,e),gm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(_l.copy(t),t.set(0,0,0,0)):(_l.set(t.x,t.y,t.z,1),t.set(0,0,0)),_l.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=gm.getComponent(r);if(o!==0){let a=mm.getComponent(r);xm.copy(_l).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(xm,o)}}return t.isVector4&&(t.w=_l.w),t.applyMatrix4(this.bindMatrixInverse)}},hi=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},_a=class extends bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Kt,u=Kt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ym=new ct,P_=new ct,Ai=class n{constructor(e=[],t=[]){this.uuid=zs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ct;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:P_;ym.multiplyMatrices(a,t[r]),ym.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new _a(t,e,e,Yi,ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(rt("Skeleton: No bone found with UUID:",r),o=new hi),this.bones.push(o),this.boneInverses.push(new ct().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},fr=class extends Zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new ct,vm=new ct,su=[],Mm=new Ti,L_=new ct,vl=new ln,Ml=new ui,Nl=class extends ln{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,L_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ia),Mm.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(Mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ia),Ml.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(Ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(vl.geometry=this.geometry,vl.material=this.material,vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(i),e.ray.intersectsSphere(Ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),vm.multiplyMatrices(i,ia),vl.matrixWorld=vm,vl.raycast(e,su);for(let o=0,a=su.length;o<a;o++){let l=su[o];l.instanceId=r,l.object=this,t.push(l)}su.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(s*this.count),s,this.count,Ju,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_o=new ui,N_=new st(.5,.5),ru=new $,Vr=class{constructor(e=new fs,t=new fs,i=new fs,s=new fs,r=new fs,o=new fs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],M=r[9],g=r[10],m=r[11],T=r[12],v=r[13],S=r[14],b=r[15];if(s[0].setComponents(c-o,p-u,m-x,b-T).normalize(),s[1].setComponents(c+o,p+u,m+x,b+T).normalize(),s[2].setComponents(c+a,p+f,m+M,b+v).normalize(),s[3].setComponents(c-a,p-f,m-M,b-v).normalize(),i)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,p-h,m-g,b-S).normalize();else if(s[4].setComponents(c-l,p-h,m-g,b-S).normalize(),t===Hi)s[5].setComponents(c+l,p+h,m+g,b+S).normalize();else if(t===ua)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_o.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_o.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_o)}intersectsSprite(e){_o.center.set(0,0,0);let t=N_.distanceTo(e.center);return _o.radius=.7071067811865476+t,_o.applyMatrix4(e.matrixWorld),this.intersectsSphere(_o)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ru.x=s.normal.x>0?e.max.x:e.min.x,ru.y=s.normal.y>0?e.max.y:e.min.y,ru.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sm=new ct,Tu=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vr),i[s].setFromProjectionMatrix(Sm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ya=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Au=new $,Eu=new $,bm=new ct,Sl=new So,ou=new ui,td=new $,wm=new $,bo=class extends fn{constructor(e=new yn,t=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Au.fromBufferAttribute(t,s-1),Eu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Au.distanceTo(Eu);e.setAttribute("lineDistance",new Nt(i,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ou.copy(i.boundingSphere),ou.applyMatrix4(s),ou.radius+=r,e.ray.intersectsSphere(ou)===!1)return;bm.copy(s).invert(),Sl.copy(e.ray).applyMatrix4(bm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=p,g=x-1;M<g;M+=c){let m=u.getX(M),T=u.getX(M+1),v=au(this,e,Sl,l,m,T,M);v&&t.push(v)}if(this.isLineLoop){let M=u.getX(x-1),g=u.getX(p),m=au(this,e,Sl,l,M,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=p,g=x-1;M<g;M+=c){let m=au(this,e,Sl,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=au(this,e,Sl,l,x-1,p,x-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function au(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Au.fromBufferAttribute(a,s),Eu.fromBufferAttribute(a,r),t.distanceSqToSegment(Au,Eu,td,wm)>i)return;td.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(td);if(!(c<e.near||c>e.far))return{distance:c,point:wm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Tm=new $,Am=new $,Dl=class extends bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Tm.fromBufferAttribute(t,s),Am.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tm.distanceTo(Am);e.setAttribute("lineDistance",new Nt(i,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ul=class extends bo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},va=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Em=new ct,fd=new So,lu=new ui,cu=new $,Fl=class extends fn{constructor(e=new yn,t=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lu.copy(i.boundingSphere),lu.applyMatrix4(s),lu.radius+=r,e.ray.intersectsSphere(lu)===!1)return;Em.copy(s).invert(),fd.copy(e.ray).applyMatrix4(Em);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=h,M=p;x<M;x++){let g=c.getX(x);cu.fromBufferAttribute(f,g),Rm(cu,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,M=p;x<M;x++)cu.fromBufferAttribute(f,x),Rm(cu,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rm(n,e,t,i,s,r,o){let a=fd.distanceSqToPoint(n);if(a<t){let l=new $;fd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ol=class extends bn{constructor(e=[],t=vr,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var dr=class extends bn{constructor(e,t,i=ds,s,r,o,a=Kt,l=Kt,c,u=Ps,f=1){if(u!==Ps&&u!==Bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kl=class extends dr{constructor(e,t=ds,i=vr,s,r,o=Kt,a=Kt,l,c=Ps){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bl=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ma=class n extends yn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(f,2));function x(M,g,m,T,v,S,b,y,d,_,w){let A=S/d,R=b/_,P=S/2,C=b/2,L=y/2,U=d+1,k=_+1,F=0,B=0,O=new $;for(let X=0;X<k;X++){let q=X*R-C;for(let ae=0;ae<U;ae++){let ce=ae*A-P;O[M]=ce*T,O[g]=q*v,O[m]=L,c.push(O.x,O.y,O.z),O[M]=0,O[g]=0,O[m]=y>0?1:-1,u.push(O.x,O.y,O.z),f.push(ae/d),f.push(1-X/_),F+=1}}for(let X=0;X<_;X++)for(let q=0;q<d;q++){let ae=h+q+U*X,ce=h+q+U*(X+1),W=h+(q+1)+U*(X+1),he=h+(q+1)+U*X;l.push(ae,ce,he),l.push(ce,W,he),B+=6}a.addGroup(p,B,w),p+=B,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,p=(o-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new st:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new ct;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(vt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zl=class extends Xi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new st){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ru=class extends zl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,s(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Cm=new $,Im=new $,nd=new Kd,id=new Kd,sd=new Kd,Gr=class extends Xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new $){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Im.subVectors(s[0],s[1]).add(s[0]),c=Im);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Cm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),nd.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,x,M,g),id.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,x,M,g),sd.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,x,M,g)}else this.curveType==="catmullrom"&&(nd.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),id.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),sd.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(nd.calc(l),id.calc(l),sd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function D_(n,e){let t=1-n;return t*t*e}function U_(n,e){return 2*(1-n)*n*e}function F_(n,e){return n*n*e}function Al(n,e,t,i){return D_(n,e)+U_(n,t)+F_(n,i)}function O_(n,e){let t=1-n;return t*t*t*e}function k_(n,e){let t=1-n;return 3*t*t*n*e}function B_(n,e){return 3*(1-n)*n*n*e}function z_(n,e){return n*n*n*e}function El(n,e,t,i,s){return O_(n,e)+k_(n,t)+B_(n,i)+z_(n,s)}var Cu=class extends Xi{constructor(e=new st,t=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new st){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(e,s.x,r.x,o.x,a.x),El(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Iu=class extends Xi{constructor(e=new $,t=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new $){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(e,s.x,r.x,o.x,a.x),El(e,s.y,r.y,o.y,a.y),El(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pu=class extends Xi{constructor(e=new st,t=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new st){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new st){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lu=class extends Xi{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nu=class extends Xi{constructor(e=new st,t=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new st){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Al(e,s.x,r.x,o.x),Al(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Xi{constructor(e=new $,t=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new $){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Al(e,s.x,r.x,o.x),Al(e,s.y,r.y,o.y),Al(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Du=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new st){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Pm(a,l.x,c.x,u.x,f.x),Pm(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new st().fromArray(s))}return this}},V_=Object.freeze({__proto__:null,ArcCurve:Ru,CatmullRomCurve3:Gr,CubicBezierCurve:Cu,CubicBezierCurve3:Iu,EllipseCurve:zl,LineCurve:Pu,LineCurve3:Lu,QuadraticBezierCurve:Nu,QuadraticBezierCurve3:Vl,SplineCurve:Du});var pr=class n extends yn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,p=[],x=[],M=[],g=[];for(let m=0;m<u;m++){let T=m*h-o;for(let v=0;v<c;v++){let S=v*f-r;x.push(S,-T,0),M.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<a;T++){let v=T+c*m,S=T+c*(m+1),b=T+1+c*(m+1),y=T+1+c*m;p.push(v,S,y),p.push(S,b,y)}this.setIndex(p),this.setAttribute("position",new Nt(x,3)),this.setAttribute("normal",new Nt(M,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var wo=class n extends yn{constructor(e=new Vl(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new $,l=new $,c=new st,u=new $,f=[],h=[],p=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(p,2));function M(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),T(),m()}function g(v){u=e.getPointAt(v/t,u);let S=o.normals[v],b=o.binormals[v];for(let y=0;y<=s;y++){let d=y/s*Math.PI*2,_=Math.sin(d),w=-Math.cos(d);l.x=w*S.x+_*b.x,l.y=w*S.y+_*b.y,l.z=w*S.z+_*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let S=1;S<=s;S++){let b=(s+1)*(v-1)+(S-1),y=(s+1)*v+(S-1),d=(s+1)*v+S,_=(s+1)*(v-1)+S;x.push(b,y,_),x.push(y,d,_)}}function T(){for(let v=0;v<=t;v++)for(let S=0;S<=s;S++)c.x=v/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new V_[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var To=class extends $n{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ot(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function No(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Lm(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Lm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Yn(n){let e={};for(let t=0;t<n.length;t++){let i=No(n[t]);for(let s in i)e[s]=i[s]}return e}function Lm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function G_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var T1={clone:No,merge:Yn},H_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ds=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H_,this.fragmentShader=W_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=G_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uu=class extends Ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qn=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends Qn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fu=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ou=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function X_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Nm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function q_(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ku=class extends Us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ud:r=e,a=2*t-i;break;case hd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ud:o=e,l=2*i-t;break;case hd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),M=x*x,g=M*x,m=-h*g+2*h*M-h*x,T=(1+h)*g+(-1.5-2*h)*M+(-.5+h)*x+1,v=(-1-p)*g+(1.5+p)*M+.5*x,S=p*g-p*M;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+T*o[c+b]+v*o[l+b]+S*o[f+b];return r}},Bu=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},zu=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vu=class extends Us{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(i-t)/(s-t),M=1-x;for(let g=0;g!==a;++g)r[g]=o[c+g]*M+o[l+g]*x;return r}let h=a*2,p=e-1;for(let x=0;x!==a;++x){let M=o[c+x],g=o[l+x],m=p*h+x*2,T=f[m],v=f[m+1],S=e*h+x*2,b=u[S],y=u[S+1],d=Z_(i,t,T,b,s);r[x]=A1(d,M,v,y,g)}return r}};function A1(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Y_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Z_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=A1(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Y_(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),bl(e.settings)&&(i.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case du:t=this.InterpolantFactoryMethodSmooth;break;case ld:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return du;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;bl(this.settings)&&(Dm(this.settings.inTangents,e),Dm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;bl(this.settings)&&(Um(this.settings.inTangents,e),Um(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&jx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===du,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let x=0;x!==i;++x){let M=t[f+x];if(M!==t[h+x]||M!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Um(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=vo;var mr=class extends fi{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=yo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Gl.prototype.ValueTypeName="color";var gr=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};gr.prototype.ValueTypeName="number";var Gu=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},xr=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends fi{constructor(e,t,i){super(e,t,i)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=yo;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Hr.prototype.ValueTypeName="vector";var Hl=class{constructor(e="",t=-1,i=[],s=h1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=zs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(J_(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(fi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=X_(l);l=Nm(l,1,u),c=Nm(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new gr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function K_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gr;case"vector":case"vector2":case"vector3":case"vector4":return Hr;case"color":return Gl;case"quaternion":return xr;case"bool":case"boolean":return mr;case"string":return _r}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function J_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=K_(n.type);if(n.times===void 0){let i=[],s=[];q_(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),bl(n.settings)&&(t.settings={inTangents:Br(n.settings.inTangents,Float32Array),outTangents:Br(n.settings.outTangents,Float32Array)}),t}var Is={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Fm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Fm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Fm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},E1=new Hu,Fs=class{constructor(e){this.manager=e!==void 0?e:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr={},dd=class extends Error{constructor(e,t){super(e),this.response=t}},Sa=class extends Fs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Is.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cr[e]!==void 0){cr[e].push({onLoad:t,onProgress:i,onError:s});return}cr[e]=[],cr[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=cr[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,x=p!==0,M=0,g=new ReadableStream({start(m){T();function T(){f.read().then(({done:v,value:S})=>{if(v)m.close();else{M+=S.byteLength;let b=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:p});for(let y=0,d=u.length;y<d;y++){let _=u[y];_.onProgress&&_.onProgress(b)}m.enqueue(S),T()}},v=>{m.error(v)})}}});return new Response(g)}else throw new dd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{Is.add(`file:${e}`,c);let u=cr[e];delete cr[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=cr[e];if(u===void 0)throw this.manager.itemError(e),c;delete cr[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sa=new WeakMap,Wu=class extends Fs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Is.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=sa.get(o);f===void 0&&(f=[],sa.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=ha("img");function l(){u(),t&&t(this);let f=sa.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}sa.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Is.remove(`image:${e}`);let h=sa.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}sa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Is.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Wl=class extends Fs{constructor(e){super(e)}load(e,t,i,s){let r=new bn,o=new Wu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ao=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eo=class extends Ao{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rd=new ct,Om=new $,km=new $,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Om.setFromMatrixPosition(e.matrixWorld),t.position.copy(Om),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ua||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uu=new $,hu=new an,Cs=new $,Xl=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uu,hu,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,Cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(uu,hu,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,Cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},kr=new $,Bm=new st,zm=new st,On=class extends Xl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Bm,zm),t.subVectors(zm,Bm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pd=class extends ba{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Mo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ql=class extends Ao{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},md=class extends ba{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends Ao{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ei=class extends Xl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gd=class extends ba{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var od=new WeakMap,Yl=class extends Fs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Is.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{od.has(o)===!0?(s&&s(od.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Is.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),od.set(l,c),Is.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Is.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=-90,oa=1,wa=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(ra,oa,e,t);s.layers=this.layers,this.add(s);let r=new On(ra,oa,e,t);r.layers=this.layers,this.add(r);let o=new On(ra,oa,e,t);o.layers=this.layers,this.add(o);let a=new On(ra,oa,e,t);a.layers=this.layers,this.add(a);let l=new On(ra,oa,e,t);l.layers=this.layers,this.add(l);let c=new On(ra,oa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Xu=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jd="\\[\\]\\.:\\/",j_=new RegExp("["+jd+"]","g"),$d="[^"+jd+"]",$_="[^"+jd.replace("\\.","")+"]",Q_=/((?:WC+[\/:])*)/.source.replace("WC",$d),ey=/(WCOD+)?/.source.replace("WCOD",$_),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$d),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$d),iy=new RegExp("^"+Q_+ey+ty+ny+"$"),sy=["material","materials","bones","map"],fu=["__proto__","constructor","prototype"],xd=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fu.includes(i)||fu.includes(t.objectIndex)||fu.includes(s)||fu.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=xd;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nb=new Float32Array(1);var _d=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Qd(n,e,t,i){let s=ry(i);switch(t){case kd:return n*e;case Ju:return n*e/s.components*s.byteLength;case ju:return n*e/s.components*s.byteLength;case Xr:return n*e*2/s.components*s.byteLength;case $u:return n*e*2/s.components*s.byteLength;case Bd:return n*e*3/s.components*s.byteLength;case Yi:return n*e*4/s.components*s.byteLength;case Qu:return n*e*4/s.components*s.byteLength;case jl:case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ql:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(n,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(n,8)*Math.max(e,8)/2;case sh:case rh:case ah:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:case tc:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wh:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Eh:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nc:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ry(n){switch(n){case di:case Dd:return{byteLength:1,components:1};case Ra:case Ud:case ps:return{byteLength:2,components:1};case Zu:case Ku:return{byteLength:2,components:4};case ds:case Yu:case ti:return{byteLength:4,components:1};case Fd:case Od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function K1(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ay(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let x=1;x<h.length;x++){let M=h[p],g=h[x];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++p,h[p]=g)}h.length=p+1;for(let x=0,M=h.length;x<M;x++){let g=h[x];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,py=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,my=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_y=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,My=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ly=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,By=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ky=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$y=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qy=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,e2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,r2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,o2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,a2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,u2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,x2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,w2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,O2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,X2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,q2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Y2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,j2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Av=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ov=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mt={alphahash_fragment:ly,alphahash_pars_fragment:cy,alphamap_fragment:uy,alphamap_pars_fragment:hy,alphatest_fragment:fy,alphatest_pars_fragment:dy,aomap_fragment:py,aomap_pars_fragment:my,batching_pars_vertex:gy,batching_vertex:xy,begin_vertex:_y,beginnormal_vertex:yy,bsdfs:vy,iridescence_fragment:My,bumpmap_pars_fragment:Sy,clipping_planes_fragment:by,clipping_planes_pars_fragment:wy,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ay,color_fragment:Ey,color_pars_fragment:Ry,color_pars_vertex:Cy,color_vertex:Iy,common:Py,defaultnormal_vertex:Ly,displacementmap_pars_vertex:Ny,displacementmap_vertex:Dy,emissivemap_fragment:Uy,emissivemap_pars_fragment:Fy,colorspace_fragment:Oy,colorspace_pars_fragment:ky,envmap_fragment:By,envmap_common_pars_fragment:zy,envmap_pars_fragment:Vy,envmap_pars_vertex:Gy,envmap_physical_pars_fragment:Qy,envmap_vertex:Hy,fog_vertex:Wy,fog_pars_vertex:Xy,fog_fragment:qy,fog_pars_fragment:Yy,gradientmap_pars_fragment:Zy,lightmap_pars_fragment:Ky,lights_lambert_fragment:Jy,lights_lambert_pars_fragment:jy,lights_pars_begin:$y,lights_toon_fragment:e2,lights_toon_pars_fragment:t2,lights_phong_fragment:n2,lights_phong_pars_fragment:i2,lights_physical_fragment:s2,lights_physical_pars_fragment:r2,lights_fragment_begin:o2,lights_fragment_maps:a2,lights_fragment_end:l2,lightprobes_pars_fragment:c2,logdepthbuf_fragment:u2,logdepthbuf_pars_fragment:h2,logdepthbuf_pars_vertex:f2,logdepthbuf_vertex:d2,map_fragment:p2,map_pars_fragment:m2,map_particle_fragment:g2,map_particle_pars_fragment:x2,metalnessmap_fragment:_2,metalnessmap_pars_fragment:y2,morphinstance_vertex:v2,morphcolor_vertex:M2,morphnormal_vertex:S2,morphtarget_pars_vertex:b2,morphtarget_vertex:w2,normal_fragment_begin:T2,normal_fragment_maps:A2,normal_pars_fragment:E2,normal_pars_vertex:R2,normal_vertex:C2,normalmap_pars_fragment:I2,clearcoat_normal_fragment_begin:P2,clearcoat_normal_fragment_maps:L2,clearcoat_pars_fragment:N2,iridescence_pars_fragment:D2,opaque_fragment:U2,packing:F2,premultiplied_alpha_fragment:O2,project_vertex:k2,dithering_fragment:B2,dithering_pars_fragment:z2,roughnessmap_fragment:V2,roughnessmap_pars_fragment:G2,shadowmap_pars_fragment:H2,shadowmap_pars_vertex:W2,shadowmap_vertex:X2,shadowmask_pars_fragment:q2,skinbase_vertex:Y2,skinning_pars_vertex:Z2,skinning_vertex:K2,skinnormal_vertex:J2,specularmap_fragment:j2,specularmap_pars_fragment:$2,tonemapping_fragment:Q2,tonemapping_pars_fragment:ev,transmission_fragment:tv,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:ov,background_vert:av,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:uv,cube_vert:hv,cube_frag:fv,depth_vert:dv,depth_frag:pv,distance_vert:mv,distance_frag:gv,equirect_vert:xv,equirect_frag:_v,linedashed_vert:yv,linedashed_frag:vv,meshbasic_vert:Mv,meshbasic_frag:Sv,meshlambert_vert:bv,meshlambert_frag:wv,meshmatcap_vert:Tv,meshmatcap_frag:Av,meshnormal_vert:Ev,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Iv,meshphysical_vert:Pv,meshphysical_frag:Lv,meshtoon_vert:Nv,meshtoon_frag:Dv,points_vert:Uv,points_frag:Fv,shadow_vert:Ov,shadow_frag:kv,sprite_vert:Bv,sprite_frag:zv},ac=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ol(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ma(5,5,5),r=new Ds({name:"CubemapFromEquirect",uniforms:No(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Io});r.uniforms.tEquirect.value=t;let o=new ln(s,r),a=t.minFilter;return t.minFilter===ks&&(t.minFilter=In),new wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Uh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wa(1,10,null),this._boxMesh=new ln(new Ma(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===vr||e.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=C1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fh(n,e,t){return new ac(n,{minFilter:ks,generateMipmaps:e,type:ps,colorSpace:jn,depthBuffer:t})}function Pa(n,e,t){return new Ds({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Bn,blending:Io,depthTest:!1,depthWrite:!1})}function R1(n){return Pa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function C1(n){return Pa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vv=256,I1=256,Gv=512,np=class{constructor(e){this._cubeMapGenerator=new Uh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sc(6/r),16),Vv),a=Math.min(2*o,I1),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Fh(o,!1,!1),i.texture.minFilter=In);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hv());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vr||e.mapping===Wr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sc(s),I1),Gv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Hv(){return Pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var qe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Gs={basic:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Yn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Yn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Yn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ot(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Yn([qe.points,qe.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Yn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Yn([qe.common,qe.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Yn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Yn([qe.sprite,qe.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Yn([qe.common,qe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Yn([qe.lights,qe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Gs.physical={uniforms:Yn([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Nh={r:0,b:0,g:0},Wv=new ct,J1=new dt;J1.set(-1,0,0,0,1,0,0,0,1);function Xv(n,e,t,i,s,r){let o=new ot(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,x=null;function M(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let d=y.mapping;(d===vr||d===Wr||d===Zl||d===Kl)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(b):y=e.get(y)}return y}function g(b){let y=b.background,d=p.get(b);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(b,d));let _=b.backgroundBlurriness;if(d.texture!==y||d.version!==y.pmremVersion||d.blurriness!==_){let w=y.image;if(!(w&&(y.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;x===null&&(x=new np(n)),d.renderTarget=x.fromTexture(y,_,d.renderTarget),d.texture!==y&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),y.addEventListener("dispose",d.onTextureDispose),d.texture=y),d.version=y.pmremVersion,d.blurriness=_}return d.renderTarget.texture}function m(b){let y=!1,d=M(b);d===null?v(o,a):d&&d.isColor&&(v(d,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(b,y){let d=M(y);d&&d.isCubeTexture?(c===void 0&&(c=new ln(new Ma(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:No(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(y.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(J1),c.material.toneMapped=St.getTransfer(d.colorSpace)!==kt,(u!==d||f!==d.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=d,f=d.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ln(new pr(2,2),new Ds({name:"BackgroundMaterial",uniforms:No(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=St.getTransfer(d.colorSpace)!==kt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||f!==d.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=d,f=d.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function v(b,y){b.getRGB(Nh,Jd(n)),t.buffers.color.setClear(Nh.r,Nh.g,Nh.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,v(o,a)},render:m,addToRenderList:T,dispose:S}}function qv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(R,P,C,L,U){let k=!1,F=f(R,L,C,P);r!==F&&(r=F,c(r.object)),k=p(R,L,C,U),k&&x(R,L,C,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,S(R,P,C,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function f(R,P,C,L){let U=L.wireframe===!0,k=i[P.id];k===void 0&&(k={},i[P.id]=k);let F=R.isInstancedMesh===!0?R.id:0,B=k[F];B===void 0&&(B={},k[F]=B);let O=B[C.id];O===void 0&&(O={},B[C.id]=O);let X=O[U];return X===void 0&&(X=h(l()),O[U]=X),X}function h(R){let P=[],C=[],L=[];for(let U=0;U<t;U++)P[U]=0,C[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:L,object:R,attributes:{},index:null}}function p(R,P,C,L){let U=r.attributes,k=P.attributes,F=0,B=C.getAttributes();for(let O in B)if(B[O].location>=0){let q=U[O],ae=k[O];if(ae===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),q===void 0||q.attribute!==ae||ae&&q.data!==ae.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function x(R,P,C,L){let U={},k=P.attributes,F=0,B=C.getAttributes();for(let O in B)if(B[O].location>=0){let q=k[O];q===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));let ae={};ae.attribute=q,q&&q.data&&(ae.data=q.data),U[O]=ae,F++}r.attributes=U,r.attributesNum=F,r.index=L}function M(){let R=r.newAttributes;for(let P=0,C=R.length;P<C;P++)R[P]=0}function g(R){m(R,0)}function m(R,P){let C=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;C[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),U[R]!==P&&(n.vertexAttribDivisor(R,P),U[R]=P)}function T(){let R=r.newAttributes,P=r.enabledAttributes;for(let C=0,L=P.length;C<L;C++)P[C]!==R[C]&&(n.disableVertexAttribArray(C),P[C]=0)}function v(R,P,C,L,U,k,F){F===!0?n.vertexAttribIPointer(R,P,C,U,k):n.vertexAttribPointer(R,P,C,L,U,k)}function S(R,P,C,L){M();let U=L.attributes,k=C.getAttributes(),F=P.defaultAttributeValues;for(let B in k){let O=k[B];if(O.location>=0){let X=U[B];if(X===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let q=X.normalized,ae=X.itemSize,ce=e.get(X);if(ce===void 0)continue;let W=ce.buffer,he=ce.type,oe=ce.bytesPerElement,xe=he===n.INT||he===n.UNSIGNED_INT||X.gpuType===Yu;if(X.isInterleavedBufferAttribute){let ve=X.data,Se=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,K=X.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let V=0;V<O.locationSize;V++)m(O.location+V,ve.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let V=0;V<O.locationSize;V++)g(O.location+V);n.bindBuffer(n.ARRAY_BUFFER,W);for(let V=0;V<O.locationSize;V++)v(O.location+V,ae/O.locationSize,he,q,Se*oe,(K+ae/O.locationSize*V)*oe,xe)}else{if(X.isInstancedBufferAttribute){for(let ve=0;ve<O.locationSize;ve++)m(O.location+ve,X.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ve=0;ve<O.locationSize;ve++)g(O.location+ve);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ve=0;ve<O.locationSize;ve++)v(O.location+ve,ae/O.locationSize,he,q,ae*oe,ae/O.locationSize*ve*oe,xe)}}else if(F!==void 0){let q=F[B];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(O.location,q);break;case 3:n.vertexAttrib3fv(O.location,q);break;case 4:n.vertexAttrib4fv(O.location,q);break;default:n.vertexAttrib1fv(O.location,q)}}}}T()}function b(){w();for(let R in i){let P=i[R];for(let C in P){let L=P[C];for(let U in L){let k=L[U];for(let F in k)u(k[F].object),delete k[F];delete L[U]}}delete i[R]}}function y(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let C in P){let L=P[C];for(let U in L){let k=L[U];for(let F in k)u(k[F].object),delete k[F];delete L[U]}}delete i[R.id]}function d(R){for(let P in i){let C=i[P];for(let L in C){let U=C[L];if(U[R.id]===void 0)continue;let k=U[R.id];for(let F in k)u(k[F].object),delete k[F];delete U[R.id]}}}function _(R){for(let P in i){let C=i[P],L=R.isInstancedMesh===!0?R.id:0,U=C[L];if(U!==void 0){for(let k in U){let F=U[k];for(let B in F)u(F[B].object),delete F[B];delete U[k]}delete C[L],Object.keys(C).length===0&&delete i[P]}}}function w(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:g,disableUnusedAttributes:T}}function Yv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Zv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Yi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let _=d===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==di&&d!==ti&&!_&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:S,maxSamples:b,samples:y}}function Kv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new fs,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let T=r?0:i,v=T*4,S=m.clippingState||null;l.value=S,S=u(x,h,v,p);for(let b=0;b!==v;++b)S[b]=t[b];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,x){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,x!==!0||g===null){let m=p+M*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,S=p;v!==M;++v,S+=4)o.copy(f[v]).applyMatrix4(T,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}var P1=256,Jv=3,jv=20,j1=256,$1=16,$v=3,Qv=new $,e3=new ot,Oh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Qv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(e3));let g=new wa(i,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=x,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(P1,sc(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===Wr?this._setSize(e.image.length===0?P1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Fh(e,!1,!1),i=Math.log2(e)-Jv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t3(),this._integrationMaterial=n3());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$1);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-$v)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(j1*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function t3(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${j1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n3(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i3(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function s3(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Zl||p===Kl)if(e.has(h)){let x=e.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new ac(x.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,x=p===Zl||p===Kl,M=p===vr||p===Wr;if(x||M){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Oh(n)),g=x?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let T=h.image;return x&&T&&T.height>0||M&&T&&l(T)?(i===null&&(i=new Oh(n)),g=x?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,p){return p===Zl?h.mapping=vr:p===Kl&&(h.mapping=Wr),h}function l(h){let p=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&p++;return p===x}function c(h){let p=h.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function r3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wi("WebGLRenderer: "+i+" extension not supported."),s}}}function o3(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(e.remove(M),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(x){let M=x.attributes;for(let g in M)e.update(M[g],n.ARRAY_BUFFER)}function f(x){let M=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let T=M!==null?M.count:g.count-1,v=g.count>=65535?ma:qn,S=new v(Math.ceil(T/3)*6,1),b=S.array;if(M!==null){let d=M.array;m=M.version;for(let _=0,w=0;_<T;_+=3){let A=d[_+0],R=d[_+1],P=d[_+2];b[w++]=A,b[w++]=R,b[w++]=R,b[w++]=P,b[w++]=P,b[w++]=A}}else{m=g.version;for(let d=0,_=0;d<T;d+=3){let w=d+0,A=d+1,R=d+2;b[_++]=w,b[_++]=A,b[_++]=A,b[_++]=R,b[_++]=R,b[_++]=w}}S.version=m;let y=r.get(x);y&&e.remove(y),r.set(x,S)}function h(x){let M=r.get(x);if(M){let g=x.index;g!==null&&M.version<g.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function a3(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*o),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,f*o,p),t.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,p);let M=0;for(let g=0;g<p;g++)M+=h[g];t.update(M,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function l3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function c3(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let w=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),M===!0&&(v=3);let S=a.attributes.position.count*v,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*b*4*f),d=new Il(y,S,b,f);d.type=ti,d.needsUpdate=!0;let _=v*4;for(let A=0;A<f;A++){let R=g[A],P=m[A],C=T[A],L=S*b*4*A;for(let U=0;U<R.count;U++){let k=U*_;p===!0&&(s.fromBufferAttribute(R,U),y[L+k+0]=s.x,y[L+k+1]=s.y,y[L+k+2]=s.z,y[L+k+3]=0),x===!0&&(s.fromBufferAttribute(P,U),y[L+k+4]=s.x,y[L+k+5]=s.y,y[L+k+6]=s.z,y[L+k+7]=0),M===!0&&(s.fromBufferAttribute(C,U),y[L+k+8]=s.x,y[L+k+9]=s.y,y[L+k+10]=s.z,y[L+k+11]=C.itemSize===4?s.w:1)}}h={count:f,texture:d,size:new st(S,b)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function u3(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var h3={[Ad]:"LINEAR_TONE_MAPPING",[Ed]:"REINHARD_TONE_MAPPING",[Rd]:"CINEON_TONE_MAPPING",[Cd]:"ACES_FILMIC_TONE_MAPPING",[Pd]:"AGX_TONE_MAPPING",[Ld]:"NEUTRAL_TONE_MAPPING",[Id]:"CUSTOM_TONE_MAPPING"};function f3(n,e,t,i,s,r){let o=new wi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new yn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new Uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ln(u,f),p=new Ei(-1,1,1,-1,0,1),x=null,M=null,g=!1,m,T=null,v=[],S=!1,b=performance.now();this.setSize=function(y,d){o.setSize(y,d),a!==null&&a.setSize(y,d),l!==null&&l.setSize(y,d);for(let _=0;_<v.length;_++){let w=v[_];w.setSize&&w.setSize(y,d)}},this.setEffects=function(y){v=y,S=v.length>0&&v[0].isRenderPass===!0;let d=o.width,_=o.height;v.length>0&&a===null&&(a=new wi(d,_,{type:ps,depthBuffer:!1,stencilBuffer:!1}),l=new wi(d,_,{type:ps,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(A=>A.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new dr(d,_),r===!0&&(c.format=Bs,c.type=Lo)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let A=0;A<v.length;A++){let R=v[A];R.setSize&&R.setSize(d,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,d){if(g||y.toneMapping===Os&&v.length===0)return!1;if(T=d,d!==null){let _=d.width,w=d.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return S===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Os,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,g=!0;let d=performance.now(),_=(d-b)/1e3;b=d;let w=o,A=a;for(let R=0;R<v.length;R++){let P=v[R];P.enabled!==!1&&(P.render(y,A,w,_),P.needsSwap!==!1&&(w=A,A=A===a?l:a))}if(x!==y.outputColorSpace||M!==y.toneMapping){x=y.outputColorSpace,M=y.toneMapping,f.defines={},St.getTransfer(x)===kt&&(f.defines.SRGB_TRANSFER="");let R=h3[M];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(T),y.render(h,p),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Q1=new bn,eg=new dr(1,1),tg=new kl(1),ng=new Il,ig=new wu,sg=new Ol,L1=[],N1=[],D1=new Float32Array(16),U1=new Float32Array(9),F1=new Float32Array(4);function La(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=L1[s];if(r===void 0&&(r=new Float32Array(s),L1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bh(n,e){let t=N1[e];t===void 0&&(t=new Int32Array(e),N1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function m3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function g3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function x3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;F1.set(i),n.uniformMatrix2fv(this.addr,!1,F1),Ln(t,i)}}function _3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;U1.set(i),n.uniformMatrix3fv(this.addr,!1,U1),Ln(t,i)}}function y3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;D1.set(i),n.uniformMatrix4fv(this.addr,!1,D1),Ln(t,i)}}function v3(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function S3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function b3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function w3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function A3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function E3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function zh(n){return n.version===0&&(n.compareFunction=Hd,n.needsUpdate=!0),n}function R3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zh(eg):r=Q1,t.setTexture2D(e||r,s)}function C3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ig,s)}function I3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zh(tg):r=sg,t.setTextureCube(e||r,s)}function P3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ng,s)}function L3(n){switch(n){case 5126:return d3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return x3;case 35675:return _3;case 35676:return y3;case 5124:case 35670:return v3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return b3;case 5125:return w3;case 36294:return T3;case 36295:return A3;case 36296:return E3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return I3;case 36289:case 36303:case 36311:case 36292:return P3}}function N3(n,e){n.uniform1fv(this.addr,e)}function D3(n,e){let t=La(e,this.size,2);n.uniform2fv(this.addr,t)}function U3(n,e){let t=La(e,this.size,3);n.uniform3fv(this.addr,t)}function F3(n,e){let t=La(e,this.size,4);n.uniform4fv(this.addr,t)}function O3(n,e){let t=La(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k3(n,e){let t=La(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B3(n,e){let t=La(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z3(n,e){n.uniform1iv(this.addr,e)}function V3(n,e){n.uniform2iv(this.addr,e)}function G3(n,e){n.uniform3iv(this.addr,e)}function H3(n,e){n.uniform4iv(this.addr,e)}function W3(n,e){n.uniform1uiv(this.addr,e)}function X3(n,e){n.uniform2uiv(this.addr,e)}function q3(n,e){n.uniform3uiv(this.addr,e)}function Y3(n,e){n.uniform4uiv(this.addr,e)}function Z3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=zh(eg):o=Q1;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function K3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ig,r[o])}function J3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=zh(tg):o=sg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function j3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ng,r[o])}function $3(n){switch(n){case 5126:return N3;case 35664:return D3;case 35665:return U3;case 35666:return F3;case 35674:return O3;case 35675:return k3;case 35676:return B3;case 5124:case 35670:return z3;case 35667:case 35671:return V3;case 35668:case 35672:return G3;case 35669:case 35673:return H3;case 5125:return W3;case 36294:return X3;case 36295:return q3;case 36296:return Y3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return K3;case 35680:case 36300:case 36308:case 36293:return J3;case 36289:case 36303:case 36311:case 36292:return j3}}var ip=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L3(t.type)}},sp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$3(t.type)}},rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ep=/(\w+)(\])?(\[|\.)?/g;function O1(n,e){n.seq.push(e),n.map[e.id]=e}function Q3(n,e,t){let i=n.name,s=i.length;for(ep.lastIndex=0;;){let r=ep.exec(i),o=ep.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){O1(t,c===void 0?new ip(a,n,e):new sp(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new rp(a),O1(t,f)),t=f}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Q3(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function k1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var eM=37297,tM=0;function nM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var B1=new dt;function iM(n){St._getMatrix(B1,St.workingColorSpace,n);let e=`mat3( ${B1.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Rl:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function z1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nM(n.getShaderSource(e),a)}else return r}function sM(n,e){let t=iM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rM={[Ad]:"Linear",[Ed]:"Reinhard",[Rd]:"Cineon",[Cd]:"ACESFilmic",[Pd]:"AgX",[Ld]:"Neutral",[Id]:"Custom"};function oM(n,e){let t=rM[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dh=new $;function aM(){St.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),e=Dh.y.toFixed(4),t=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function cM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function uM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oc(n){return n!==""}function V1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function G1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function op(n){return n.replace(hM,fM)}function fM(n,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return op(t)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H1(n){return n.replace(dM,pM)}function pM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function W1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var mM={[Co]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function gM(n){return mM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xM={[Wr]:"ENVMAP_MODE_REFRACTION"};function _M(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yM={[Td]:"ENVMAP_BLENDING_MULTIPLY",[l1]:"ENVMAP_BLENDING_MIX",[c1]:"ENVMAP_BLENDING_ADD"};function vM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yM[n.combine]||"ENVMAP_BLENDING_NONE"}function MM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_M(t),f=vM(t),h=lM(t),p=cM(r),x=s.createProgram(),M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oc).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oc).join(`
`),g.length>0&&(g+=`
`)):(M=[W1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),g=[W1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Os?"#define TONE_MAPPING":"",t.toneMapping!==Os?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Os?oM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,sM("linearToOutputTexel",t.outputColorSpace),aM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),o=op(o),o=V1(o,t),o=G1(o,t),a=op(a),a=V1(a,t),a=G1(a,t),o=H1(o),a=H1(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=m+M+o,v=m+g+a,S=k1(s,s.VERTEX_SHADER,T),b=k1(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(b)||"",L=R.trim(),U=P.trim(),k=C.trim(),F=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,b);else{let O=z1(s,S,"vertex"),X=z1(s,b,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+O+`
`+X)}else L!==""?rt("WebGLProgram: Program Info Log:",L):(U===""||k==="")&&(B=!1);B&&(A.diagnostics={runnable:F,programLog:L,vertexShader:{log:U,prefix:M},fragmentShader:{log:k,prefix:g}})}s.deleteShader(S),s.deleteShader(b),d=new Ia(s,x),_=uM(s,x)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,eM)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var SM=0,ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lp(e),t.set(e,i)),i}},lp=class{constructor(e){this.id=SM++,this.code=e,this.usedTimes=0}};function bM(n){return n===Xr||n===tc||n===nc}function wM(n,e,t,i,s,r){let o=new Pl,a=new ap,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,_,w,A,R,P){let C=A.fog,L=R.geometry,U=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?A.environment:null,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=e.get(d.envMap||U,k),B=h[d.type],O=i.precision;d.precision!==null&&(O=i.getMaxPrecision(d.precision),O!==d.precision&&rt("WebGLProgram.getParameters:",d.precision,"not supported, using",O,"instead."));let X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=X!==void 0?X.length:0,ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let ce,W,he,oe;if(B){let Ae=Gs[B];ce=Ae.vertexShader,W=Ae.fragmentShader}else{ce=d.vertexShader,W=d.fragmentShader;let Ae=a.getVertexShaderStage(d),De=a.getFragmentShaderStage(d);a.update(d,Ae,De),he=Ae.id,oe=De.id}let xe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Se=R.isInstancedMesh===!0,K=R.isBatchedMesh===!0,V=!!d.map,ne=!!d.matcap,we=!!F,Me=we&&F.isPMREMTexture===!0,re=!!d.aoMap,ge=!!d.lightMap,Ce=!!d.bumpMap&&d.wireframe===!1,ke=!!d.normalMap,We=!!d.displacementMap,at=!!d.emissiveMap,Ue=!!d.metalnessMap,Be=!!d.roughnessMap,Ye=d.anisotropy>0,H=d.clearcoat>0,$e=d.diffuseRoughness>0,Ve=d.dispersion>0,Oe=d.retroreflectivity>0,ue=d.iridescence>0,ze=d.sheen>0,Pe=d.transmission>0,Ie=Ye&&!!d.anisotropyMap,N=H&&!!d.clearcoatMap,E=H&&!!d.clearcoatNormalMap,Z=H&&!!d.clearcoatRoughnessMap,ye=$e&&!!d.diffuseRoughnessMap,te=ue&&!!d.iridescenceMap,be=ue&&!!d.iridescenceThicknessMap,z=ze&&!!d.sheenColorMap,Y=ze&&!!d.sheenRoughnessMap,G=!!d.specularMap,ie=!!d.specularColorMap,me=!!d.specularIntensityMap,D=Pe&&!!d.transmissionMap,J=Pe&&!!d.thicknessMap,de=!!d.gradientMap,ee=!!d.alphaMap,se=d.alphaTest>0,Ee=!!d.alphaHash,Te=!!d.extensions,le=Os;d.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(le=n.toneMapping);let Le=Me?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Re={shaderID:B,shaderType:d.type,shaderName:d.name,vertexShader:ce,fragmentShader:W,defines:d.defines,customVertexShaderID:he,customFragmentShaderID:oe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:O,batching:K,batchingColor:K&&R._colorsTexture!==null,instancing:Se,instancingColor:Se&&R.instanceColor!==null,instancingMorph:Se&&R.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:V,matcap:ne,envMap:we,envMapMode:we&&F.mapping,envMapPMREM:Me,envMapMaxLod:Me?Le.length-1:null,envMapSize:Me?Le[0].width:null,aoMap:re,lightMap:ge,bumpMap:Ce,normalMap:ke,displacementMap:We,emissiveMap:at,normalMapObjectSpace:ke&&d.normalMapType===d1,normalMapTangentSpace:ke&&d.normalMapType===Ih,packedNormalMap:ke&&d.normalMapType===Ih&&bM(d.normalMap.format),metalnessMap:Ue,roughnessMap:Be,anisotropy:Ye,anisotropyMap:Ie,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:$e,diffuseRoughnessMap:ye,dispersion:Ve,retroreflection:Oe,iridescence:ue,iridescenceMap:te,iridescenceThicknessMap:be,sheen:ze,sheenColorMap:z,sheenRoughnessMap:Y,specularMap:G,specularColorMap:ie,specularIntensityMap:me,transmission:Pe,transmissionMap:D,thicknessMap:J,gradientMap:de,opaque:d.transparent===!1&&d.blending===Aa&&d.alphaToCoverage===!1,alphaMap:ee,alphaTest:se,alphaHash:Ee,combine:d.combine,mapUv:V&&p(d.map.channel),aoMapUv:re&&p(d.aoMap.channel),lightMapUv:ge&&p(d.lightMap.channel),bumpMapUv:Ce&&p(d.bumpMap.channel),normalMapUv:ke&&p(d.normalMap.channel),displacementMapUv:We&&p(d.displacementMap.channel),emissiveMapUv:at&&p(d.emissiveMap.channel),metalnessMapUv:Ue&&p(d.metalnessMap.channel),roughnessMapUv:Be&&p(d.roughnessMap.channel),anisotropyMapUv:Ie&&p(d.anisotropyMap.channel),clearcoatMapUv:N&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:z&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(d.sheenRoughnessMap.channel),specularMapUv:G&&p(d.specularMap.channel),specularColorMapUv:ie&&p(d.specularColorMap.channel),specularIntensityMapUv:me&&p(d.specularIntensityMap.channel),transmissionMapUv:D&&p(d.transmissionMap.channel),thicknessMapUv:J&&p(d.thicknessMap.channel),alphaMapUv:ee&&p(d.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ke||Ye),vertexNormals:!!L.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(V||ee),fog:!!C,useFog:d.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||L.attributes.normal===void 0&&ke===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ae,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:V&&d.map.isVideoTexture===!0&&St.getTransfer(d.map.colorSpace)===kt,decodeVideoTextureEmissive:at&&d.emissiveMap.isVideoTexture===!0&&St.getTransfer(d.emissiveMap.colorSpace)===kt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Dn,flipSided:d.side===Bn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Te&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&d.extensions.multiDraw===!0||K)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function M(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let w in d.defines)_.push(w),_.push(d.defines[w]);return d.isRawShaderMaterial===!1&&(g(_,d),m(_,d)),_.push(d.customProgramCacheKey),_.join()}function g(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function m(d,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function T(d){let _=h[d.type],w;if(_){let A=Gs[_];w=T1.clone(A.uniforms)}else w=d.uniforms;return w}function v(d,_){let w=u.get(_);return w!==void 0?++w.usedTimes:(w=new MM(n,_,d,s),c.push(w),u.set(_,w)),w}function S(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function b(d){a.remove(d)}function y(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:T,acquireProgram:v,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:y}}function TM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function AM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function X1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function q1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,x,M,g,m){let T=n[e];return T===void 0?(T={id:h.id,object:h,geometry:p,material:x,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:g,group:m},n[e]=T):(T.id=h.id,T.object=h,T.geometry=p,T.material=x,T.materialVariant=o(h),T.groupOrder=M,T.renderOrder=h.renderOrder,T.z=g,T.group=m),e++,T}function l(h,p,x,M,g,m,T){T.reversedDepth===!0&&(g=-g);let v=a(h,p,x,M,g,m);x.transmission>0?i.push(v):x.transparent===!0?s.push(v):t.push(v)}function c(h,p,x,M,g,m){let T=a(h,p,x,M,g,m);x.transmission>0?i.unshift(T):x.transparent===!0?s.unshift(T):t.unshift(T)}function u(h,p){t.length>1&&t.sort(h||AM),i.length>1&&i.sort(p||X1),s.length>1&&s.sort(p||X1)}function f(){for(let h=e,p=n.length;h<p;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function EM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new q1,n.set(i,[o])):s>=r.length?(o=new q1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function RM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new ot};break;case"SpotLight":t={position:new $,direction:new $,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function CM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var IM=0;function PM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function LM(n){let e=new RM,t=CM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new ct,o=new ct;function a(c){let u=0,f=0,h=0,p=0,x=0,M=0,g=0,m=0,T=0,v=0,S=0,b=0,y=0,d=0,_=0,w=0;c.sort(PM);for(let R=0,P=c.length;R<P;R++){let C=c[R],L=C.color,U=C.intensity,k=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Xr?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=L.r*U,f+=L.g*U,h+=L.b*U;else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,X=t.get(C);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[x]=X,i.sunShadowMap[x]=F;let q=O.getViewportCount();for(let ae=0;ae<q;ae++)i.sunShadowMatrix[M+ae]=O.getMatrix(ae),i.sunShadowCascade[M+ae]=O._cascadeData[ae];M+=q,x++}i.sun[p]=B,p++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,X=t.get(C);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=B,g++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(L).multiplyScalar(U),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[T]=B;let O=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,O.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[T]=O.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,i.spotShadow[T]=X,i.spotShadowMap[T]=F,d++}T++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(L).multiplyScalar(U),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=B,v++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let O=C.shadow,X=t.get(C);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=B,m++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(U),B.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[S]=B,S++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let A=i.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==T||A.rectAreaLength!==v||A.hemiLength!==S||A.numSunShadows!==x||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==d||A.numSpotMaps!==_)&&(i.sun.length=p,i.directional.length=g,i.spot.length=T,i.rectArea.length=v,i.point.length=m,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=T,A.rectAreaLength=v,A.hemiLength=S,A.numSunShadows=x,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=d,A.numSpotMaps=_,i.version=IM++)}function l(c,u){let f=0,h=0,p=0,x=0,M=0,g=0,m=u.matrixWorldInverse;for(let T=0,v=c.length;T<v;T++){let S=c[T];if(S.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(S.isSpotLight){let b=i.spot[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let b=i.rectArea[M];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),M++}else if(S.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Y1(n){let e=new LM(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function NM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Y1(n),e.set(s,[a])):r>=o.length?(a=new Y1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,FM=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],OM=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Z1=new ct,rc=new $,tp=new $;function kM(n,e,t){let i=new Vr,s=new st,r=new st,o=new Dt,a=new Fu,l=new Ou,c={},u=t.maxTextureSize,f={[qi]:Bn,[Bn]:qi,[Dn]:Dn},h=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:DM,fragmentShader:UM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new yn;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ln(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let m=this.type;this.render=function(y,d,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Hm&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Co);let w=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Io),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&d.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=y.length;L<U;L++){let k=y[L],F=k.shadow;if(F===void 0){rt("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let B=F.getFrameExtents();s.multiply(B),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,F.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=O,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ta){if(k.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new wi(s.x,s.y,{format:Xr,type:ps,minFilter:In,magFilter:In,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new dr(s.x,s.y,ti),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Ps,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Kt,F.map.depthTexture.magFilter=Kt}else k.isPointLight?(F.map=new ac(s.x),F.map.depthTexture=new kl(s.x,ds)):(F.map=new wi(s.x,s.y),F.map.depthTexture=new dr(s.x,s.y,ds)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Ps,this.type===Co?(F.map.depthTexture.compareFunction=O?Gd:Vd,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Kt,F.map.depthTexture.magFilter=Kt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let X=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,_);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let ae=0;ae<X;ae++){let ce=F.getCamera(ae);if(k.isPointLight){let W=F.camera,he=F.matrix,oe=k.distance||W.far;oe!==W.far&&(W.far=oe,W.updateProjectionMatrix()),rc.setFromMatrixPosition(k.matrixWorld),W.position.copy(rc),tp.copy(W.position),tp.add(FM[ae]),W.up.copy(OM[ae]),W.lookAt(tp),W.updateMatrixWorld(),he.makeTranslation(-rc.x,-rc.y,-rc.z),Z1.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Z1,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(F.map),n.clear());let W=F.getViewport(ae);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(o)}i=F.getFrustum(ae),S(d,_,ce,k,q,this.type)}F.isPointLightShadow!==!0&&this.type===Ta&&T(F,_),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,A,R)};function T(y,d){let _=e.update(M);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new wi(s.x,s.y,{format:Xr,type:ps}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(d,null,_,h,M,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(d,null,_,p,M,null)}function v(y,d,_,w){let A=null,R=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)A=R;else if(A=_.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let P=A.uuid,C=d.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let U=L[C];U===void 0&&(U=A.clone(),L[C]=U,d.addEventListener("dispose",b)),A=U}if(A.visible=d.visible,A.wireframe=d.wireframe,w===Ta?A.side=d.shadowSide!==null?d.shadowSide:d.side:A.side=d.shadowSide!==null?d.shadowSide:f[d.side],A.alphaMap=d.alphaMap,A.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,A.map=d.map,A.clipShadows=d.clipShadows,A.clippingPlanes=d.clippingPlanes,A.clipIntersection=d.clipIntersection,A.displacementMap=d.displacementMap,A.displacementScale=d.displacementScale,A.displacementBias=d.displacementBias,A.wireframeLinewidth=d.wireframeLinewidth,A.linewidth=d.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=n.properties.get(A);P.light=_}return A}function S(y,d,_,w,A,R){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===Ta)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let L=e.update(y),U=y.material;if(Array.isArray(U)){let k=L.groups;for(let F=0,B=k.length;F<B;F++){let O=k[F],X=U[O.materialIndex];if(X&&X.visible){let q=v(y,X,w,R);y.onBeforeShadow(n,y,d,_,L,q,O),n.renderBufferDirect(_,null,L,q,y,O),y.onAfterShadow(n,y,d,_,L,q,O)}}}else if(U.visible){let k=v(y,U,w,R);y.onBeforeShadow(n,y,d,_,L,k,null),n.renderBufferDirect(_,null,L,k,y,null),y.onAfterShadow(n,y,d,_,L,k,null)}}let C=y.children;for(let L=0,U=C.length;L<U;L++)S(C[L],d,_,w,A,R)}function b(y){y.target.removeEventListener("dispose",b);for(let _ in c){let w=c[_],A=y.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function BM(n,e){function t(){let D=!1,J=new Dt,de=null,ee=new Dt(0,0,0,0);return{setMask:function(se){de!==se&&!D&&(n.colorMask(se,se,se,se),de=se)},setLocked:function(se){D=se},setClear:function(se,Ee,Te,le,Le){Le===!0&&(se*=le,Ee*=le,Te*=le),J.set(se,Ee,Te,le),ee.equals(J)===!1&&(n.clearColor(se,Ee,Te,le),ee.copy(J))},reset:function(){D=!1,de=null,ee.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,de=null,ee=null,se=null;return{setReversed:function(Ee){if(J!==Ee){let Te=e.get("EXT_clip_control");Ee?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),J=Ee;let le=se;se=null,this.setClear(le)}},getReversed:function(){return J},setTest:function(Ee){Ee?ve(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(Ee){de!==Ee&&!D&&(n.depthMask(Ee),de=Ee)},setFunc:function(Ee){if(J&&(Ee=b1[Ee]),ee!==Ee){switch(Ee){case mu:n.depthFunc(n.NEVER);break;case gu:n.depthFunc(n.ALWAYS);break;case xu:n.depthFunc(n.LESS);break;case la:n.depthFunc(n.LEQUAL);break;case _u:n.depthFunc(n.EQUAL);break;case yu:n.depthFunc(n.GEQUAL);break;case vu:n.depthFunc(n.GREATER);break;case Mu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=Ee}},setLocked:function(Ee){D=Ee},setClear:function(Ee){se!==Ee&&(se=Ee,J&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){D=!1,de=null,ee=null,se=null,J=!1}}}function s(){let D=!1,J=null,de=null,ee=null,se=null,Ee=null,Te=null,le=null,Le=null;return{setTest:function(Re){D||(Re?ve(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(Re){J!==Re&&!D&&(n.stencilMask(Re),J=Re)},setFunc:function(Re,Ae,De){(de!==Re||ee!==Ae||se!==De)&&(n.stencilFunc(Re,Ae,De),de=Re,ee=Ae,se=De)},setOp:function(Re,Ae,De){(Ee!==Re||Te!==Ae||le!==De)&&(n.stencilOp(Re,Ae,De),Ee=Re,Te=Ae,le=De)},setLocked:function(Re){D=Re},setClear:function(Re){Le!==Re&&(n.clearStencil(Re),Le=Re)},reset:function(){D=!1,J=null,de=null,ee=null,se=null,Ee=null,Te=null,le=null,Le=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],M=null,g=!1,m=null,T=null,v=null,S=null,b=null,y=null,d=null,_=new ot(0,0,0),w=0,A=!1,R=null,P=null,C=null,L=null,U=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=B>=2);let X=null,q={},ae=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),W=new Dt().fromArray(ae),he=new Dt().fromArray(ce);function oe(D,J,de,ee){let se=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(D,Ee),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<de;Te++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(J+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return Ee}let xe={};xe[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(la),ke(!1),We(yd),ve(n.CULL_FACE),ge(Io);function ve(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Se(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function K(D,J){return D===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===J&&h[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),h[n.DRAW_FRAMEBUFFER]=J,h[n.READ_FRAMEBUFFER]=J,!0):h[D]===J?!1:(n.bindFramebuffer(D,J),h[D]=J,!0)}function V(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),h[D]||null}function ne(D,J){let de=x,ee=!1;if(D){de=p.get(J),de===void 0&&(de=[],p.set(J,de));let se=D.textures;if(de.length!==se.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Te=se.length;Ee<Te;Ee++)de[Ee]=n.COLOR_ATTACHMENT0+Ee;de.length=se.length,ee=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,ee=!0);ee&&n.drawBuffers(de)}function we(D){return M!==D?(n.useProgram(D),M=D,!0):!1}let Me={[Po]:n.FUNC_ADD,[Xm]:n.FUNC_SUBTRACT,[qm]:n.FUNC_REVERSE_SUBTRACT};Me[Ym]=n.MIN,Me[Zm]=n.MAX;let re={[Km]:n.ZERO,[Jm]:n.ONE,[jm]:n.SRC_COLOR,[bd]:n.SRC_ALPHA,[i1]:n.SRC_ALPHA_SATURATE,[t1]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[$m]:n.ONE_MINUS_SRC_COLOR,[wd]:n.ONE_MINUS_SRC_ALPHA,[n1]:n.ONE_MINUS_DST_COLOR,[e1]:n.ONE_MINUS_DST_ALPHA,[s1]:n.CONSTANT_COLOR,[r1]:n.ONE_MINUS_CONSTANT_COLOR,[o1]:n.CONSTANT_ALPHA,[a1]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(D,J,de,ee,se,Ee,Te,le,Le,Re){if(D===Io){g===!0&&(Se(n.BLEND),g=!1);return}if(g===!1&&(ve(n.BLEND),g=!0),D!==Wm){if(D!==m||Re!==A){if((T!==Po||b!==Po)&&(n.blendEquation(n.FUNC_ADD),T=Po,b=Po),Re)switch(D){case Aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vd:n.blendFunc(n.ONE,n.ONE);break;case Md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Md:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sd:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",D);break}v=null,S=null,y=null,d=null,_.set(0,0,0),w=0,m=D,A=Re}return}se=se||J,Ee=Ee||de,Te=Te||ee,(J!==T||se!==b)&&(n.blendEquationSeparate(Me[J],Me[se]),T=J,b=se),(de!==v||ee!==S||Ee!==y||Te!==d)&&(n.blendFuncSeparate(re[de],re[ee],re[Ee],re[Te]),v=de,S=ee,y=Ee,d=Te),(le.equals(_)===!1||Le!==w)&&(n.blendColor(le.r,le.g,le.b,Le),_.copy(le),w=Le),m=D,A=!1}function Ce(D,J){D.side===Dn?Se(n.CULL_FACE):ve(n.CULL_FACE);let de=D.side===Bn;J&&(de=!de),ke(de),D.blending===Aa&&D.transparent===!1?ge(Io):ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ee=D.stencilWrite;a.setTest(ee),ee&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(D){R!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),R=D)}function We(D){D!==Vm?(ve(n.CULL_FACE),D!==P&&(D===yd?n.cullFace(n.BACK):D===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),P=D}function at(D){D!==C&&(F&&n.lineWidth(D),C=D)}function Ue(D,J,de){D?(ve(n.POLYGON_OFFSET_FILL),(L!==J||U!==de)&&(L=J,U=de,o.getReversed()&&(J=-J,de=-de),n.polygonOffset(J,de))):Se(n.POLYGON_OFFSET_FILL)}function Be(D){D?ve(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Ye(D){D===void 0&&(D=n.TEXTURE0+k-1),X!==D&&(n.activeTexture(D),X=D)}function H(D,J,de){de===void 0&&(X===null?de=n.TEXTURE0+k-1:de=X);let ee=q[de];ee===void 0&&(ee={type:void 0,texture:void 0},q[de]=ee),(ee.type!==D||ee.texture!==J)&&(X!==de&&(n.activeTexture(de),X=de),n.bindTexture(D,J||xe[D]),ee.type=D,ee.texture=J)}function $e(){let D=q[X];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ve(){try{n.compressedTexImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function Oe(){try{n.compressedTexImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function ue(){try{n.texSubImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function ze(){try{n.texSubImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function N(){try{n.texStorage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function E(){try{n.texStorage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function Z(){try{n.texImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function ye(){try{n.texImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function te(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function be(D,J){f[D]!==J&&(n.pixelStorei(D,J),f[D]=J)}function z(D){W.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function Y(D){he.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function G(D,J){let de=c.get(J);de===void 0&&(de=new WeakMap,c.set(J,de));let ee=de.get(D);ee===void 0&&(ee=n.getUniformBlockIndex(J,D.name),n.uniformBlockBinding(J,ee,ee),de.set(D,ee))}function ie(D,J,de){let se=c.get(J).get(D);l[se]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,se,de),l[se]=de)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,q={},h={},l={},p=new WeakMap,x=[],M=null,g=!1,m=null,T=null,v=null,S=null,b=null,y=null,d=null,_=new ot(0,0,0),w=0,A=!1,R=null,P=null,C=null,L=null,U=null,W.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Se,bindFramebuffer:K,getBoundFramebuffer:V,drawBuffers:ne,useProgram:we,setBlending:ge,setMaterial:Ce,setFlipSided:ke,setCullFace:We,setLineWidth:at,setPolygonOffset:Ue,setScissorTest:Be,activeTexture:Ye,bindTexture:H,unbindTexture:$e,compressedTexImage2D:Ve,compressedTexImage3D:Oe,texImage2D:Z,texImage3D:ye,pixelStorei:be,getParameter:te,updateUBOMapping:G,uniformBlockBinding:ie,texStorage2D:N,texStorage3D:E,texSubImage2D:ue,texSubImage3D:ze,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ie,scissor:z,viewport:Y,reset:me}}function zM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,f=new Set,h,p=new WeakMap,x=new Set,M=new FinalizationRegistry(N=>x.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return g?new OffscreenCanvas(N,E):ha("canvas")}function T(N,E,Z){let ye=1,te=Ie(N);if((te.width>Z||te.height>Z)&&(ye=Z/Math.max(te.width,te.height)),ye<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let be=Math.floor(ye*te.width),z=Math.floor(ye*te.height);h===void 0&&(h=m(be,z));let Y=E?m(be,z):h;return Y.width=be,Y.height=z,Y.getContext("2d").drawImage(N,0,0,be,z),rt("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+be+"x"+z+")."),Y}else return"data"in N&&rt("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),N;return N}function v(N){return N.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){n.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,E,Z,ye,te,be=!1){if(N!==null){if(n[N]!==void 0)return n[N];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let z;ye&&(z=e.get("EXT_texture_norm16"),z||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===n.RED&&(Z===n.FLOAT&&(Y=n.R32F),Z===n.HALF_FLOAT&&(Y=n.R16F),Z===n.UNSIGNED_BYTE&&(Y=n.R8),Z===n.UNSIGNED_SHORT&&z&&(Y=z.R16_EXT),Z===n.SHORT&&z&&(Y=z.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Y=n.R8UI),Z===n.UNSIGNED_SHORT&&(Y=n.R16UI),Z===n.UNSIGNED_INT&&(Y=n.R32UI),Z===n.BYTE&&(Y=n.R8I),Z===n.SHORT&&(Y=n.R16I),Z===n.INT&&(Y=n.R32I)),E===n.RG&&(Z===n.FLOAT&&(Y=n.RG32F),Z===n.HALF_FLOAT&&(Y=n.RG16F),Z===n.UNSIGNED_BYTE&&(Y=n.RG8),Z===n.UNSIGNED_SHORT&&z&&(Y=z.RG16_EXT),Z===n.SHORT&&z&&(Y=z.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),Z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),Z===n.UNSIGNED_INT&&(Y=n.RG32UI),Z===n.BYTE&&(Y=n.RG8I),Z===n.SHORT&&(Y=n.RG16I),Z===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),Z===n.UNSIGNED_INT&&(Y=n.RGB32UI),Z===n.BYTE&&(Y=n.RGB8I),Z===n.SHORT&&(Y=n.RGB16I),Z===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),Z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),Z===n.BYTE&&(Y=n.RGBA8I),Z===n.SHORT&&(Y=n.RGBA16I),Z===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(Z===n.UNSIGNED_SHORT&&z&&(Y=z.RGB16_EXT),Z===n.SHORT&&z&&(Y=z.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let G=be?Rl:St.getTransfer(te);Z===n.FLOAT&&(Y=n.RGBA32F),Z===n.HALF_FLOAT&&(Y=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(Y=G===kt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&z&&(Y=z.RGBA16_EXT),Z===n.SHORT&&z&&(Y=z.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function d(N,E){let Z;return N?E===null||E===ds||E===Lo?Z=n.DEPTH24_STENCIL8:E===ti?Z=n.DEPTH32F_STENCIL8:E===Ra&&(Z=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===Lo?Z=n.DEPTH_COMPONENT24:E===ti?Z=n.DEPTH_COMPONENT32F:E===Ra&&(Z=n.DEPTH_COMPONENT16),Z}function _(N,E){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==Kt&&N.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function w(N){let E=new WeakRef(N);i.get(N).__ref=E,x.add(E),M.register(N,E,E)}function A(N){let E=i.get(N).__ref;E!==void 0&&(x.delete(E),M.unregister(E))}function R(N){C(N.target)}function P(N){L(N.target)}function C(N){N.removeEventListener("dispose",R),A(N),k(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function L(N){N.removeEventListener("dispose",P),A(N),B(N)}function U(){for(let N of x){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):C(E))}x.clear(),f.clear()}function k(N){let E=i.get(N);if(E.__webglInit===void 0)return;let Z=N.source,ye=p.get(Z);if(ye){let te=ye[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(N),Object.keys(ye).length===0&&p.delete(Z)}i.remove(N)}function F(N){let E=i.get(N);n.deleteTexture(E.__webglTexture);let Z=N.source,ye=p.get(Z);delete ye[E.__cacheKey],o.memory.textures--}function B(N){let E=i.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&C(Z),N.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let be=0;be<E.__webglFramebuffer[te].length;be++)n.deleteFramebuffer(E.__webglFramebuffer[te][be]);else n.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)n.deleteFramebuffer(E.__webglFramebuffer[te]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ye=N.textures;for(let te=0,be=ye.length;te<be;te++){let z=i.get(ye[te]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),o.memory.textures--),i.remove(ye[te])}i.remove(N)}let O=0;function X(){O=0}function q(){return O}function ae(N){O=N}function ce(){let N=O;return N>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,N}function W(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function he(N,E){let Z=i.get(N);if(N.isVideoTexture&&ze(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let ye=N.image;if(ye===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Z,N,E);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+E)}function oe(N,E){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ge(Z,N,E);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+E)}function xe(N,E){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ge(Z,N,E);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+E)}function ve(N,E){let Z=i.get(N);if(N.version>0&&Z.__version!==N.version){Ce(Z,N,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+E)}let Se={[zr]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[ca]:n.MIRRORED_REPEAT},K={[Kt]:n.NEAREST,[Ea]:n.NEAREST_MIPMAP_NEAREST,[Jl]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[qu]:n.LINEAR_MIPMAP_NEAREST,[ks]:n.LINEAR_MIPMAP_LINEAR},V={[m1]:n.NEVER,[Hd]:n.ALWAYS,[g1]:n.LESS,[Vd]:n.LEQUAL,[x1]:n.EQUAL,[Gd]:n.GEQUAL,[_1]:n.GREATER,[y1]:n.NOTEQUAL};function ne(N,E){let Z=E.magFilter,ye=E.minFilter;if(E.type===ti&&E.format!==Ps&&E.format!==Bs&&e.has("OES_texture_float_linear")===!1&&((Z!==Kt||ye!==Kt&&ye!==Ea)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Kt,ye=ye!==Kt&&ye!==In&&E.mipmaps.length>0?Ea:Kt),n.texParameteri(N,n.TEXTURE_WRAP_S,Se[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Se[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Se[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,K[Z]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,K[ye]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,V[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kt||E.minFilter!==Jl&&E.minFilter!==ks||E.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function we(N,E){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",R),w(E));let ye=E.source,te=p.get(ye);te===void 0&&(te={},p.set(ye,te));let be=W(E);if(be!==N.__cacheKey){te[be]===void 0&&(te[be]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),te[be].usedTimes++;let z=te[N.__cacheKey];z!==void 0&&(te[N.__cacheKey].usedTimes--,z.usedTimes===0&&F(E)),N.__cacheKey=be,N.__webglTexture=te[be].texture}return Z}function Me(N,E,Z){return Math.floor(Math.floor(N/Z)/E)}function re(N,E,Z,ye){let be=N.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Z,ye,E.data);else{be.sort((me,D)=>me.start-D.start);let z=0;for(let me=1;me<be.length;me++){let D=be[z],J=be[me],de=D.start+D.count,ee=Me(J.start,E.width,4),se=Me(D.start,E.width,4);J.start<=de+1&&ee===se&&Me(J.start+J.count-1,E.width,4)===ee?D.count=Math.max(D.count,J.start+J.count-D.start):(++z,be[z]=J)}be.length=z+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),G=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let me=0,D=be.length;me<D;me++){let J=be[me],de=Math.floor(J.start/4),ee=Math.ceil(J.count/4),se=de%E.width,Ee=Math.floor(de/E.width),Te=ee,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,se,Ee,Te,le,Z,ye,E.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,G),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function ge(N,E,Z){let ye=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ye=n.TEXTURE_3D);let te=we(N,E),be=E.source;t.bindTexture(ye,N.__webglTexture,n.TEXTURE0+Z);let z=i.get(be);if(be.version!==z.__version||te===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let le=St.getPrimaries(St.workingColorSpace),Le=E.colorSpace===Mr?null:St.getPrimaries(E.colorSpace),Re=E.colorSpace===Mr||le===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let G=T(E.image,!1,s.maxTextureSize);G=Pe(E,G);let ie=r.convert(E.format,E.colorSpace),me=r.convert(E.type),D=y(E.internalFormat,ie,me,E.normalized,E.colorSpace,E.isVideoTexture);ne(ye,E);let J,de=E.mipmaps,ee=E.isVideoTexture!==!0,se=z.__version===void 0||te===!0,Ee=be.dataReady,Te=_(E,G);if(E.isDepthTexture)D=d(E.format===Bs,E.type),se&&(ee?t.texStorage2D(n.TEXTURE_2D,1,D,G.width,G.height):t.texImage2D(n.TEXTURE_2D,0,D,G.width,G.height,0,ie,me,null));else if(E.isDataTexture)if(de.length>0){ee&&se&&t.texStorage2D(n.TEXTURE_2D,Te,D,de[0].width,de[0].height);for(let le=0,Le=de.length;le<Le;le++)J=de[le],ee?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,ie,me,J.data):t.texImage2D(n.TEXTURE_2D,le,D,J.width,J.height,0,ie,me,J.data);E.generateMipmaps=!1}else ee?(se&&t.texStorage2D(n.TEXTURE_2D,Te,D,G.width,G.height),Ee&&re(E,G,ie,me)):t.texImage2D(n.TEXTURE_2D,0,D,G.width,G.height,0,ie,me,G.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ee&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,D,de[0].width,de[0].height,G.depth);for(let le=0,Le=de.length;le<Le;le++)if(J=de[le],E.format!==Yi)if(ie!==null)if(ee){if(Ee)if(E.layerUpdates.size>0){let Re=Qd(J.width,J.height,E.format,E.type);for(let Ae of E.layerUpdates){let De=J.data.subarray(Ae*Re/J.data.BYTES_PER_ELEMENT,(Ae+1)*Re/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ae,J.width,J.height,1,ie,De)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,G.depth,ie,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,D,J.width,J.height,G.depth,0,J.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,G.depth,ie,me,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,D,J.width,J.height,G.depth,0,ie,me,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ee&&se&&t.texStorage2D(n.TEXTURE_2D,Te,D,de[0].width,de[0].height);for(let le=0,Le=de.length;le<Le;le++)J=de[le],E.format!==Yi?ie!==null?ee?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,ie,J.data):t.compressedTexImage2D(n.TEXTURE_2D,le,D,J.width,J.height,0,J.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,ie,me,J.data):t.texImage2D(n.TEXTURE_2D,le,D,J.width,J.height,0,ie,me,J.data)}else if(E.isDataArrayTexture)if(ee){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,D,G.width,G.height,G.depth),Ee)if(E.layerUpdates.size>0){let le=Qd(G.width,G.height,E.format,E.type);for(let Le of E.layerUpdates){let Re=G.data.subarray(Le*le/G.data.BYTES_PER_ELEMENT,(Le+1)*le/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,G.width,G.height,1,ie,me,Re)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,ie,me,G.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,G.width,G.height,G.depth,0,ie,me,G.data);else if(E.isData3DTexture)ee?(se&&t.texStorage3D(n.TEXTURE_3D,Te,D,G.width,G.height,G.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,ie,me,G.data)):t.texImage3D(n.TEXTURE_3D,0,D,G.width,G.height,G.depth,0,ie,me,G.data);else if(E.isFramebufferTexture){if(se)if(ee)t.texStorage2D(n.TEXTURE_2D,Te,D,G.width,G.height);else{let le=G.width,Le=G.height;for(let Re=0;Re<Te;Re++)t.texImage2D(n.TEXTURE_2D,Re,D,le,Le,0,ie,me,null),le>>=1,Le>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==le){le.appendChild(G),f.add(E),le.onpaint=De=>{let lt=De.changedElements;for(let Qe of f)lt.includes(Qe.image)&&(Qe.needsUpdate=!0)},le.requestPaint();return}let Le;try{Le=le.getElementImageDefaultSize(G)}catch(De){if(De.name!=="InvalidStateError")throw De;le.requestPaint();return}let Re=Math.ceil(Le.width),Ae=Math.ceil(Le.height);if(Re===0||Ae===0)return;(se||N.__width!==Re||N.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Re,N.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,G,{width:Re,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ee&&se){let le=Ie(de[0]);t.texStorage2D(n.TEXTURE_2D,Te,D,le.width,le.height)}for(let le=0,Le=de.length;le<Le;le++)J=de[le],ee?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ie,me,J):t.texImage2D(n.TEXTURE_2D,le,D,ie,me,J);E.generateMipmaps=!1}else if(ee){if(se){let le=Ie(G);t.texStorage2D(n.TEXTURE_2D,Te,D,le.width,le.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,me,G)}else t.texImage2D(n.TEXTURE_2D,0,D,ie,me,G);v(E)&&E.mipmapsAutoUpdate===!0&&S(ye),z.__version=be.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ce(N,E,Z){if(E.image.length!==6)return;let ye=we(N,E),te=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Z);let be=i.get(te);if(te.version!==be.__version||ye===!0){t.activeTexture(n.TEXTURE0+Z);let z=St.getPrimaries(St.workingColorSpace),Y=E.colorSpace===Mr?null:St.getPrimaries(E.colorSpace),G=E.colorSpace===Mr||z===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let ie=E.isCompressedTexture||E.image[0].isCompressedTexture,me=E.image[0]&&E.image[0].isDataTexture,D=[];for(let Ae=0;Ae<6;Ae++)!ie&&!me?D[Ae]=T(E.image[Ae],!0,s.maxCubemapSize):D[Ae]=me?E.image[Ae].image:E.image[Ae],D[Ae]=Pe(E,D[Ae]);let J=D[0],de=r.convert(E.format,E.colorSpace),ee=r.convert(E.type),se=y(E.internalFormat,de,ee,E.normalized,E.colorSpace),Ee=E.isVideoTexture!==!0,Te=be.__version===void 0||ye===!0,le=te.dataReady,Le=_(E,J);ne(n.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(se=d(E.format===Bs,E.type),Te)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,se,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,se,J.width,J.height,0,de,ee,null)}else if(ie){Ee&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,se,J.width,J.height);for(let Ae=0;Ae<6;Ae++){Re=D[Ae].mipmaps;for(let De=0;De<Re.length;De++){let lt=Re[De];E.format!==Yi?de!==null?Ee?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,0,0,lt.width,lt.height,de,lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,se,lt.width,lt.height,0,lt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,0,0,lt.width,lt.height,de,ee,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,se,lt.width,lt.height,0,de,ee,lt.data)}}}else{if(Re=E.mipmaps,Ee&&Te){Re.length>0&&Le++;let Ae=Ie(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(me){Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,D[Ae].width,D[Ae].height,de,ee,D[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,se,D[Ae].width,D[Ae].height,0,de,ee,D[Ae].data);for(let De=0;De<Re.length;De++){let Qe=Re[De].image[Ae].image;Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,0,0,Qe.width,Qe.height,de,ee,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,se,Qe.width,Qe.height,0,de,ee,Qe.data)}}else{Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,de,ee,D[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,se,de,ee,D[Ae]);for(let De=0;De<Re.length;De++){let lt=Re[De];Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,0,0,de,ee,lt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,se,de,ee,lt.image[Ae])}}}v(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),be.__version=te.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ke(N,E,Z,ye,te,be){let z=r.convert(Z.format,Z.colorSpace),Y=r.convert(Z.type),G=y(Z.internalFormat,z,Y,Z.normalized,Z.colorSpace),ie=i.get(E),me=i.get(Z);if(me.__renderTarget=E,!ie.__hasExternalTextures){let D=Math.max(1,E.width>>be),J=Math.max(1,E.height>>be);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,be,G,D,J,E.depth,0,z,Y,null):t.texImage2D(te,be,G,D,J,0,z,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ue(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,te,me.__webglTexture,0,Oe(E)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,te,me.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(N,E,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let ye=E.depthTexture,te=ye&&ye.isDepthTexture?ye.type:null,be=d(E.stencilBuffer,te),z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(E),be,E.width,E.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(E),be,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,be,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,N)}else{let ye=E.textures;for(let te=0;te<ye.length;te++){let be=ye[te],z=r.convert(be.format,be.colorSpace),Y=r.convert(be.type),G=y(be.internalFormat,z,Y,be.normalized,be.colorSpace);ue(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(E),G,E.width,E.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(E),G,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,G,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(N,E,Z){let ye=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(E.depthTexture);te.__renderTarget=E;let be=ye?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||be.width!==E.width||be.height!==E.height)&&(be.width=E.width,be.height=E.height,E.depthTexture.needsUpdate=!0),ye?ve(E.depthTexture,0):he(E.depthTexture,0);let z=te.__webglTexture,Y=Oe(E),G=ye?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,ie=E.depthTexture.format===Bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ps)ue(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,G,z,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ie,G,z,0);else if(E.depthTexture.format===Bs)ue(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,G,z,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ie,G,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(N){let E=i.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ye=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ye){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ye.removeEventListener("dispose",te)};ye.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ye}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let ye=0;ye<6;ye++)at(E.__webglFramebuffer[ye],N,ye);else N.texture.mipmaps.length>0?at(E.__webglFramebuffer[0],N,0):at(E.__webglFramebuffer,N,0);else if(Z){E.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ye]),E.__webglDepthbuffer[ye]===void 0)E.__webglDepthbuffer[ye]=n.createRenderbuffer(),We(E.__webglDepthbuffer[ye],N,!1);else{let te=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,be)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),We(E.__webglDepthbuffer,N,!1);else{let te=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(N,E,Z){let ye=i.get(N);E!==void 0&&ke(ye.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ue(N)}function Ye(N){let E=N.texture,Z=i.get(N),ye=i.get(E);N.addEventListener("dispose",P),w(N);let te=N.textures,be=N.isWebGLCubeRenderTarget===!0,z=te.length>1;if(z||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=E.version,o.memory.textures++),be){Z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){Z.__webglFramebuffer[Y]=[];for(let G=0;G<E.mipmaps.length;G++)Z.__webglFramebuffer[Y][G]=n.createFramebuffer()}else Z.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)Z.__webglFramebuffer[Y]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(z)for(let Y=0,G=te.length;Y<G;Y++){let ie=i.get(te[Y]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ue(N)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Y=0;Y<te.length;Y++){let G=te[Y];Z.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Y]);let ie=r.convert(G.format,G.colorSpace),me=r.convert(G.type),D=y(G.internalFormat,ie,me,G.normalized,G.colorSpace,N.isXRRenderTarget===!0),J=Oe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,D,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),We(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let G=0;G<E.mipmaps.length;G++)ke(Z.__webglFramebuffer[Y][G],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,G);else ke(Z.__webglFramebuffer[Y],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);v(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(z){for(let Y=0,G=te.length;Y<G;Y++){let ie=te[Y],me=i.get(ie),D=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(D=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,me.__webglTexture),ne(D,ie),ke(Z.__webglFramebuffer,N,ie,n.COLOR_ATTACHMENT0+Y,D,0),v(ie)&&S(D)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ye.__webglTexture),ne(Y,E),E.mipmaps.length>0)for(let G=0;G<E.mipmaps.length;G++)ke(Z.__webglFramebuffer[G],N,E,n.COLOR_ATTACHMENT0,Y,G);else ke(Z.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,Y,0);v(E)?S(Y):E.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ue(N)}function H(N){let E=N.textures;for(let Z=0,ye=E.length;Z<ye;Z++){let te=E[Z];if(v(te)&&te.mipmapsAutoUpdate===!0){let be=b(N),z=i.get(te).__webglTexture;t.bindTexture(be,z),S(be),t.unbindTexture()}}}let $e=[];function Ve(N){if(N.samples>0){if(ue(N)===!1){let E=N.textures,Z=N.width,ye=N.height,te=n.COLOR_BUFFER_BIT,be=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=i.get(N),Y=E.length>1;if(Y)for(let ie=0;ie<E.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let ie=0;ie<E.length;ie++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);let me=i.get(E[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,Z,ye,0,0,Z,ye,te,n.NEAREST),l===!0&&($e.length=0,$e.push(n.COLOR_ATTACHMENT0+ie),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&$e.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ie=0;ie<E.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);let me=i.get(E[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Oe(N){return Math.min(s.maxSamples,N.samples)}function ue(N){let E=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ze(N){let E=o.render.frame;u.get(N)!==E&&(u.set(N,E),N.update())}function Pe(N,E){let Z=N.colorSpace,ye=N.format,te=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==jn&&Z!==Mr&&(St.getTransfer(Z)===kt?(ye!==Yi||te!==di)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",Z)),E}function Ie(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=X,this.getTextureUnits=q,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=oe,this.setTexture3D=xe,this.setTextureCube=ve,this.rebindTextures=Be,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ue,this.dispose=U}function VM(n,e){function t(i,s=Mr){let r,o=St.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===Zu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dd)return n.BYTE;if(i===Ud)return n.SHORT;if(i===Ra)return n.UNSIGNED_SHORT;if(i===Yu)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===kd)return n.ALPHA;if(i===Bd)return n.RGB;if(i===Yi)return n.RGBA;if(i===Ps)return n.DEPTH_COMPONENT;if(i===Bs)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===ju)return n.RED_INTEGER;if(i===Xr)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===Qu)return n.RGBA_INTEGER;if(i===jl||i===$l||i===Ql||i===ec)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===oh||i===ah||i===lh||i===tc||i===ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return r.COMPRESSED_R11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tc)return r.COMPRESSED_RG11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===hh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===Sh||i===bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Th||i===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wh)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===Rh||i===nc||i===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ds({vertexShader:GM,fragmentShader:HM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},up=class extends Ls{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,M=typeof XRWebGLBinding<"u",g=new cp,m={},T=t.getContextAttributes(),v=null,S=null,b=[],y=[],d=new st,_=null,w=null,A=new On;A.viewport=new Dt;let R=new On;R.viewport=new Dt;let P=[A,R],C=new Xu,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=b[W];return he===void 0&&(he=new pa,b[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=b[W];return he===void 0&&(he=new pa,b[W]=he),he.getGripSpace()},this.getHand=function(W){let he=b[W];return he===void 0&&(he=new pa,b[W]=he),he.getHandSpace()};function k(W){let he=y.indexOf(W.inputSource);if(he===-1)return;let oe=b[he];oe!==void 0&&(oe.update(W.inputSource,W.frame,c||o),oe.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let W=0;W<b.length;W++){let he=y[W];he!==null&&(y[W]=null,b[W].disconnect(he))}L=null,U=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(v),p=null,h=null,f=null,s=null,S=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(d.width,d.height,!1),w!==null){let W=w.camera;W.fov=w.fov,W.zoom=w.zoom,W.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),T.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,xe=null,ve=null;T.depth&&(ve=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=T.stencil?Bs:Ps,xe=T.stencil?Lo:ds);let Se={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new wi(h.textureWidth,h.textureHeight,{format:Yi,type:di,depthTexture:new dr(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let oe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wi(p.framebufferWidth,p.framebufferHeight,{format:Yi,type:di,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(W){for(let he=0;he<W.removed.length;he++){let oe=W.removed[he],xe=y.indexOf(oe);xe>=0&&(y[xe]=null,b[xe].disconnect(oe))}for(let he=0;he<W.added.length;he++){let oe=W.added[he],xe=y.indexOf(oe);if(xe===-1){for(let Se=0;Se<b.length;Se++)if(Se>=y.length){y.push(oe),xe=Se;break}else if(y[Se]===null){y[Se]=oe,xe=Se;break}if(xe===-1)break}let ve=b[xe];ve&&ve.connect(oe)}}function O(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let he=W.near,oe=W.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),C.near=R.near=A.near=he,C.far=R.far=A.far=oe,(L!==C.near||U!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,U=C.far),C.layers.mask=W.layers.mask|6,A.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let xe=W.parent,ve=C.cameras;O(C,xe);for(let Se=0;Se<ve.length;Se++)O(ve[Se],xe);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&W.isPerspectiveCamera&&(w={camera:W,fov:W.fov,zoom:W.zoom}),X(W,C,xe)};function X(W,he,oe){oe===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(oe.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Mo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(W){return m[W]};let q=null;function ae(W,he){if(u=he.getViewerPose(c||o),x=he,u!==null){let oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let xe=!1;oe.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let V=0;V<oe.length;V++){let ne=oe[V],we=null;if(p!==null)we=p.getViewport(ne);else{let re=f.getViewSubImage(h,ne);we=re.viewport,V===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let Me=P[V];Me===void 0&&(Me=new On,Me.layers.enable(V),Me.viewport=new Dt,P[V]=Me),Me.matrix.fromArray(ne.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ne.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(we.x,we.y,we.width,we.height),V===0&&(C.matrix.copy(Me.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(Me)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();let V=f.getDepthInformation(oe[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(ve&&ve.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let V=0;V<oe.length;V++){let ne=oe[V].camera;if(ne){let we=m[ne];we||(we=new Bl,m[ne]=we);let Me=f.getCameraImage(ne);we.sourceTexture=Me}}}}for(let oe=0;oe<b.length;oe++){let xe=y[oe],ve=b[oe];xe!==null&&ve!==void 0&&ve.update(xe,he,c||o)}q&&q(W,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),x=null}let ce=new K1;ce.setAnimationLoop(ae),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},WM=new ct,rg=new dt;rg.set(-1,0,0,0,1,0,0,0,1);function XM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Jd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,T,v,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,T,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),v=T.envMap,S=T.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(WM.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,T){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qM(n,e,t,i){let s={},r={};function o(T,v){let S=v.program;i.uniformBlockBinding(T,S,s[T.id])}function a(T,v){let S=s[T.id];S===void 0&&(x(T),S=l(T),s[T.id]=S,T.addEventListener("dispose",g));let b=v.program;i.updateUBOMapping(T,b);let y=e.render.frame;r[T.id]!==y&&(c(T),r[T.id]=y)}function l(T){let v=n.createBuffer(),S=T.__size,b=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(T){let v=s[T.id],S=T.uniforms,b=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let y=0,d=S.length;y<d;y++){let _=S[y];if(Array.isArray(_))for(let w=0,A=_.length;w<A;w++)u(_[w],y,w,b);else u(_,y,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,v,S,b){if(h(T,v,S,b)===!0){let y=T.__offset,d=T.value;if(Array.isArray(d)){let _=0;for(let w=0;w<d.length;w++){let A=d[w],R=M(A,!0);f(A,T.__data,_),_+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,T.__data)}}function f(T,v,S){typeof T=="number"||typeof T=="boolean"?v[S]=T:T.isMatrix3?(v[S]=T.elements[0],v[S+1]=T.elements[1],v[S+2]=T.elements[2],v[S+3]=0,v[S+4]=T.elements[3],v[S+5]=T.elements[4],v[S+6]=T.elements[5],v[S+7]=0,v[S+8]=T.elements[6],v[S+9]=T.elements[7],v[S+10]=T.elements[8],v[S+11]=0):ArrayBuffer.isView(T)?v.set(T.subarray(0,v.length-S),S):T.toArray(v,S)}function h(T,v,S,b){let y=T.value,d=v+"_"+S;if(Array.isArray(y)){b[d]===void 0&&(b[d]=[]);let _=b[d],w=!1;for(let A=0;A<y.length;A++)p(y[A],_,A)===!0&&(w=!0);return w}return p(y,b,d)}function p(T,v,S){if(v[S]===void 0)return typeof T=="number"||typeof T=="boolean"?v[S]=T:ArrayBuffer.isView(T)?v[S]=T.slice():v[S]=T.clone(),!0;{let b=v[S];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return v[S]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(b.equals(T)===!1)return b.copy(T),!0}}return!1}function x(T){let v=T.uniforms,S=0,b=16;for(let d=0,_=v.length;d<_;d++){let w=Array.isArray(v[d])?v[d]:[v[d]];for(let A=0,R=w.length;A<R;A++){let P=w[A],C=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(v[d])||Array.isArray(P.value),U=S;for(let F=0,B=C.length;F<B;F++){let O=C[F],X=M(O,L),q=S%b,ae=q%X.boundary,ce=q+ae;S+=ae,ce!==0&&b-ce<X.storage&&(S+=b-ce),F===0&&(U=S),S+=X.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((S-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let y=S%b;return y>0&&(S+=b-y),T.__size=S,T.__cache={},this}function M(T,v){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=16,S.storage=48):T.isMatrix4?(S.boundary=16,S.storage=64):T.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(S.boundary=16,S.storage=T.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",T),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(T){let v=T.target;v.removeEventListener("dispose",g),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let T in s)n.deleteBuffer(s[T]);s={},r={}}return{bind:o,update:a,dispose:m}}var YM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vs=null;function ZM(){return Vs===null&&(Vs=new _a(YM,16,16,Xr,ps),Vs.name="DFG_LUT",Vs.minFilter=In,Vs.magFilter=In,Vs.wrapS=Gi,Vs.wrapT=Gi,Vs.generateMipmaps=!1,Vs.needsUpdate=!0),Vs}var kh=class{constructor(e={}){let{canvas:t=v1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=di}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let M=p,g=new Set([Qu,$u,ju]),m=new Set([di,ds,Ra,Lo,Zu,Ku]),T=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,d=[],_=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,P=null,C=null,L=null,U=null;this._outputColorSpace=_n;let k=0,F=0,B=null,O=-1,X=null,q=new Dt,ae=new Dt,ce=null,W=new ot(0),he=0,oe=t.width,xe=t.height,ve=1,Se=null,K=null,V=new Dt(0,0,oe,xe),ne=new Dt(0,0,oe,xe),we=!1,Me=new Vr,re=new Tu,ge=!1,Ce=!1,ke=new ct,We=new $,at=new Dt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Ye(){return B===null?ve:1}let H=i;function $e(I,j){return t.getContext(I,j)}let Ve,Oe,ue,ze,Pe,Ie,N,E,Z,ye,te,be,z,Y,G,ie,me,D,J,de,ee,se,Ee;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let j="webgl2";if(H=$e(j,I),H===null)throw $e(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(I){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ft("WebGLRenderer: "+I.message),I}function Te(){Ve=new r3(H),Ve.init(),ee=new VM(H,Ve),Oe=new Zv(H,Ve,e,ee),ue=new BM(H,Ve),Oe.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),C=H.createFramebuffer(),L=H.createFramebuffer(),U=H.createFramebuffer(),ze=new l3(H),Pe=new TM,Ie=new zM(H,Ve,ue,Pe,Oe,ee,ze),N=new s3(A),E=new ay(H),se=new qv(H,E),Z=new o3(H,E,ze,se),ye=new u3(H,Z,E,se,ze),D=new c3(H,Oe,Ie),G=new Kv(Pe),te=new wM(A,N,Ve,Oe,se,G),be=new XM(A,Pe),z=new EM,Y=new NM(Ve),me=new Xv(A,N,ue,ye,x,l),ie=new kM(A,ye,Oe),Ee=new qM(H,ze,Oe,ue),J=new Yv(H,Ve,ze),de=new a3(H,Ve,ze),ze.programs=te.programs,A.capabilities=Oe,A.extensions=Ve,A.properties=Pe,A.renderLists=z,A.shadowMap=ie,A.state=ue,A.info=ze}M!==di&&(w=new f3(M,t.width,t.height,a,s,r));let le=new up(A,H);this.xr=le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=Ve.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ve.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(I){I===void 0||I===ve||(ve=I,this.setSize(oe,xe,!1))},this.getSize=function(I){return I.set(oe,xe)},this.setSize=function(I,j,_e=!0){if(le.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=I,xe=j,t.width=Math.floor(I*ve),t.height=Math.floor(j*ve),_e===!0&&(t.style.width=I+"px",t.style.height=j+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(oe*ve,xe*ve).floor()},this.setDrawingBufferSize=function(I,j,_e){oe=I,xe=j,ve=_e,t.width=Math.floor(I*_e),t.height=Math.floor(j*_e),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(M===di){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(q)},this.getViewport=function(I){return I.copy(V)},this.setViewport=function(I,j,_e,fe){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,j,_e,fe),ue.viewport(q.copy(V).multiplyScalar(Ye()).round())},this.getScissor=function(I){return I.copy(ne)},this.setScissor=function(I,j,_e,fe){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,j,_e,fe),ue.scissor(ae.copy(ne).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(I){ue.setScissorTest(we=I)},this.setOpaqueSort=function(I){Se=I},this.setTransparentSort=function(I){K=I},this.getClearColor=function(I){return I.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,_e=!0){let fe=0;if(I){let pe=!1;if(B!==null){let Ge=B.texture.format;pe=g.has(Ge)}if(pe){let Ge=B.texture.type,Ke=m.has(Ge),He=me.getClearColor(),Xe=me.getClearAlpha(),it=He.r,ut=He.g,At=He.b;Ke?(T[0]=it,T[1]=ut,T[2]=At,T[3]=Xe,H.clearBufferuiv(H.COLOR,0,T)):(v[0]=it,v[1]=ut,v[2]=At,v[3]=Xe,H.clearBufferiv(H.COLOR,0,v))}else fe|=H.COLOR_BUFFER_BIT}j&&(fe|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(fe|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&H.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),w!==null&&w.dispose(),me.dispose(),z.dispose(),Y.dispose(),Ie.dispose(),Pe.dispose(),N.dispose(),ye.dispose(),Z.dispose(),se.dispose(),Ee.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",Xt),le.removeEventListener("sessionend",Lt),nt.stop()};function Le(I){I.preventDefault(),Cl("WebGLRenderer: Context Lost."),R=!0}function Re(){Cl("WebGLRenderer: Context Restored."),R=!1;let I=ze.autoReset,j=ie.enabled,_e=ie.autoUpdate,fe=ie.needsUpdate,pe=ie.type;Te(),ze.autoReset=I,ie.enabled=j,ie.autoUpdate=_e,ie.needsUpdate=fe,ie.type=pe}function Ae(I){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function De(I){let j=I.target;j.removeEventListener("dispose",De),lt(j)}function lt(I){Qe(I),Pe.remove(I)}function Qe(I){let j=Pe.get(I).programs;j!==void 0&&(j.forEach(function(_e){te.releaseProgram(_e)}),(I.isShaderMaterial||I.isNodeMaterial)&&te.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,_e,fe,pe,Ge){j===null&&(j=Ue);let Ke=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,He=Pr(I,j,_e,fe,pe);ue.setMaterial(fe,Ke);let Xe=_e.index,it=1;if(fe.wireframe===!0){if(Xe=Z.getWireframeAttribute(_e),Xe===void 0)return;it=2}let ut=_e.drawRange,At=_e.attributes.position,tt=ut.start*it,xt=(ut.start+ut.count)*it;Ge!==null&&(tt=Math.max(tt,Ge.start*it),xt=Math.min(xt,(Ge.start+Ge.count)*it)),Xe!==null?(tt=Math.max(tt,0),xt=Math.min(xt,Xe.count)):At!=null&&(tt=Math.max(tt,0),xt=Math.min(xt,At.count));let Vt=xt-tt;if(Vt<0||Vt===1/0)return;se.setup(pe,fe,He,_e,Xe);let Gt,Ot=J;if(Xe!==null&&(Gt=E.get(Xe),Ot=de,Ot.setIndex(Gt)),pe.isMesh)fe.wireframe===!0?(ue.setLineWidth(fe.wireframeLinewidth*Ye()),Ot.setMode(H.LINES)):Ot.setMode(H.TRIANGLES);else if(pe.isLine){let An=fe.linewidth;An===void 0&&(An=1),ue.setLineWidth(An*Ye()),pe.isLineSegments?Ot.setMode(H.LINES):pe.isLineLoop?Ot.setMode(H.LINE_LOOP):Ot.setMode(H.LINE_STRIP)}else pe.isPoints?Ot.setMode(H.POINTS):pe.isSprite&&Ot.setMode(H.TRIANGLES);if(pe.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Ot.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let An=pe._multiDrawStarts,Je=pe._multiDrawCounts,En=pe._multiDrawCount,It=Xe?E.get(Xe).bytesPerElement:1,ws=Pe.get(fe).currentProgram.getUniforms();for(let Mn=0;Mn<En;Mn++)ws.setValue(H,"_gl_DrawID",Mn),Ot.render(An[Mn]/It,Je[Mn])}else if(pe.isInstancedMesh)Ot.renderInstances(tt,Vt,pe.count);else if(_e.isInstancedBufferGeometry){let An=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Je=Math.min(_e.instanceCount,An);Ot.renderInstances(tt,Vt,Je)}else Ot.render(tt,Vt)};function jt(I,j,_e,fe){P!==null&&I.isNodeMaterial&&P.setObject(fe,I),ge===!0&&G.setState(I,_e,!1),I.transparent===!0&&I.side===Dn&&I.forceSinglePass===!1?(I.side=Bn,I.needsUpdate=!0,is(I,j,fe),I.side=qi,I.needsUpdate=!0,is(I,j,fe),I.side=Dn):is(I,j,fe)}this.compile=function(I,j,_e=null){_e===null&&(_e=I),P!==null&&P.renderStart(I,j,_e),y=Y.get(_e),y.init(j),_.push(y),_e.traverseVisible(function(pe){pe.isLight&&pe.layers.test(j.layers)&&(y.pushLight(pe),pe.castShadow&&y.pushShadow(pe))}),I!==_e&&I.traverseVisible(function(pe){pe.isLight&&pe.layers.test(j.layers)&&(y.pushLight(pe),pe.castShadow&&y.pushShadow(pe))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),Ce=this.localClippingEnabled,ge=G.init(this.clippingPlanes,Ce),ge===!0&&G.setGlobalState(this.clippingPlanes,j),P!==null&&ie.render(y.state.shadowsArray,_e,j);let fe=new Set;return I.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Ge=pe.material;if(Ge)if(Array.isArray(Ge))for(let Ke=0;Ke<Ge.length;Ke++){let He=Ge[Ke];jt(He,_e,j,pe),fe.add(He)}else jt(Ge,_e,j,pe),fe.add(Ge)}),y=_.pop(),P!==null&&P.renderEnd(),fe},this.compileAsync=function(I,j,_e=null){let fe=this.compile(I,j,_e);return new Promise(pe=>{function Ge(){if(fe.forEach(function(Ke){let Xe=Pe.get(Ke).currentProgram;(Xe===void 0||Xe.isReady())&&fe.delete(Ke)}),fe.size===0){pe(I);return}setTimeout(Ge,10)}Ve.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let $t=null;function Tn(I){$t&&$t(I)}function Xt(){nt.stop()}function Lt(){nt.start()}let nt=new K1;nt.setAnimationLoop(Tn),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(I){$t=I,le.setAnimationLoop(I),I===null?nt.stop():nt.start()},le.addEventListener("sessionstart",Xt),le.addEventListener("sessionend",Lt),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(I,j);let _e=le.enabled===!0&&le.isPresenting===!0,fe=w!==null&&(B===null||_e)&&w.begin(A,B);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(j),j=le.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,j,B),y=Y.get(I,_.length),y.init(j),y.state.textureUnits=Ie.getTextureUnits(),_.push(y),ke.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?re.setFromArrayCamera(j):Me.setFromProjectionMatrix(ke,Hi,j.reversedDepth),Ce=this.localClippingEnabled,ge=G.init(this.clippingPlanes,Ce),b=z.get(I,d.length),b.init(),d.push(b),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ke=A.xr.getDepthSensingMesh();Ke!==null&&Rt(Ke,j,-1/0,A.sortObjects)}Rt(I,j,0,A.sortObjects),b.finish(),P!==null&&P.updateLights(y.state.lightsArray),A.sortObjects===!0&&b.sort(Se,K),Be=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Be&&me.addToRenderList(b,I),this.info.autoReset===!0&&this.info.reset(),ge===!0&&G.beginShadows();let pe=y.state.shadowsArray;if(ie.render(pe,I,j),ge===!0&&G.endShadows(),(fe&&w.hasRenderPass())===!1){let Ke=b.opaque,He=b.transmissive;if(y.setupLights(),j.isArrayCamera){let Xe=j.cameras;if(He.length>0)for(let it=0,ut=Xe.length;it<ut;it++){let At=Xe[it];qt(Ke,He,I,At)}Be&&me.render(I);for(let it=0,ut=Xe.length;it<ut;it++){let At=Xe[it];yt(b,I,At,At.viewport)}}else He.length>0&&qt(Ke,He,I,j),Be&&me.render(I),yt(b,I,j)}B!==null&&F===0&&(Ie.updateMultisampleRenderTarget(B),Ie.updateRenderTargetMipmap(B)),fe&&w.end(A),I.isScene===!0&&I.onAfterRender(A,I,j),se.resetDefaultState(),O=-1,X=null,_.pop(),_.length>0?(y=_[_.length-1],Ie.setTextureUnits(y.state.textureUnits),ge===!0&&G.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,d.pop(),d.length>0?b=d[d.length-1]:b=null,P!==null&&P.renderEnd()};function Rt(I,j,_e,fe){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)_e=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)y.pushLight(I),I.castShadow&&y.pushShadow(I);else if(I.isSprite){let Ke=j.isArrayCamera?re:Me;if(!I.frustumCulled||I.intersectsFrustum(Ke)){fe&&at.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ke);let He=ye.update(I),Xe=I.material;Xe.visible&&b.push(I,He,Xe,_e,at.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let Ke=j.isArrayCamera?re:Me;if(!I.frustumCulled||I.intersectsFrustum(Ke)){let He=ye.update(I),Xe=I.material;if(fe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),at.copy(I.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),at.copy(He.boundingSphere.center)),at.applyMatrix4(I.matrixWorld).applyMatrix4(ke)),Array.isArray(Xe)){let it=He.groups;for(let ut=0,At=it.length;ut<At;ut++){let tt=it[ut],xt=Xe[tt.materialIndex];xt&&xt.visible&&b.push(I,He,xt,_e,at.z,tt,j)}}else Xe.visible&&b.push(I,He,Xe,_e,at.z,null,j)}}}let Ge=I.children;for(let Ke=0,He=Ge.length;Ke<He;Ke++)Rt(Ge[Ke],j,_e,fe)}function yt(I,j,_e,fe){let{opaque:pe,transmissive:Ge,transparent:Ke}=I;y.setupLightsView(_e),ge===!0&&G.setGlobalState(A.clippingPlanes,_e),fe&&ue.viewport(q.copy(fe)),pe.length>0&&Ct(pe,j,_e),Ge.length>0&&Ct(Ge,j,_e),Ke.length>0&&Ct(Ke,j,_e),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function qt(I,j,_e,fe){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[fe.id]===void 0){let tt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[fe.id]=new wi(1,1,{generateMipmaps:!0,type:tt?ps:di,minFilter:ks,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ge=y.state.transmissionRenderTarget[fe.id],Ke=fe.viewport||q;Ge.setSize(Ke.z*A.transmissionResolutionScale,Ke.w*A.transmissionResolutionScale);let He=A.getRenderTarget(),Xe=A.getActiveCubeFace(),it=A.getActiveMipmapLevel();A.setRenderTarget(Ge),A.getClearColor(W),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),Be&&me.render(_e);let ut=A.toneMapping;A.toneMapping=Os;let At=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),y.setupLightsView(fe),ge===!0&&G.setGlobalState(A.clippingPlanes,fe),Ct(I,_e,fe),Ie.updateMultisampleRenderTarget(Ge),Ie.updateRenderTargetMipmap(Ge),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let xt=0,Vt=j.length;xt<Vt;xt++){let Gt=j[xt],{object:Ot,geometry:An,material:Je,group:En}=Gt;if(Je.side===Dn&&Ot.layers.test(fe.layers)){let It=Je.side;Je.side=Bn,Je.needsUpdate=!0,Gn(Ot,_e,fe,An,Je,En),Je.side=It,Je.needsUpdate=!0,tt=!0}}tt===!0&&(Ie.updateMultisampleRenderTarget(Ge),Ie.updateRenderTargetMipmap(Ge))}A.setRenderTarget(He,Xe,it),A.setClearColor(W,he),At!==void 0&&(fe.viewport=At),A.toneMapping=ut}function Ct(I,j,_e){let fe=j.isScene===!0?j.overrideMaterial:null;for(let pe=0,Ge=I.length;pe<Ge;pe++){let Ke=I[pe],{object:He,geometry:Xe,group:it}=Ke,ut=Ke.material;ut.allowOverride===!0&&fe!==null&&(ut=fe),He.layers.test(_e.layers)&&Gn(He,j,_e,Xe,ut,it)}}function Gn(I,j,_e,fe,pe,Ge){P!==null&&pe.isNodeMaterial&&P.setObject(I,pe),I.onBeforeRender(A,j,_e,fe,pe,Ge),I.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),pe.onBeforeRender(A,j,_e,fe,I,Ge),pe.transparent===!0&&pe.side===Dn&&pe.forceSinglePass===!1?(pe.side=Bn,pe.needsUpdate=!0,A.renderBufferDirect(_e,j,fe,pe,I,Ge),pe.side=qi,pe.needsUpdate=!0,A.renderBufferDirect(_e,j,fe,pe,I,Ge),pe.side=Dn):A.renderBufferDirect(_e,j,fe,pe,I,Ge),I.onAfterRender(A,j,_e,fe,pe,Ge)}function Mi(I){let j=0;for(let _e of I)_e.texture!==null&&j++;return j}function is(I,j,_e){j.isScene!==!0&&(j=Ue);let fe=Pe.get(I),pe=y.state.lights,Ge=y.state.shadowsArray,Ke=pe.state.version,He=te.getParameters(I,pe.state,Ge,j,_e,y.state.lightProbeGridArray),Xe=te.getProgramCacheKey(He),it=fe.programs;fe.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,fe.fog=j.fog;let ut=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;fe.envMap=N.get(I.envMap||fe.environment,ut),fe.envMapRotation=fe.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,it===void 0&&(I.addEventListener("dispose",De),it=new Map,fe.programs=it,fe.programVariants=new Map);let At=it.get(Xe);if(At!==void 0){if(fe.currentProgram===At&&fe.lightsStateVersion===Ke)return Oi(I,He),At}else He.uniforms=te.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,_e,He),I.onBeforeCompile(He,A),At=te.acquireProgram(He,Xe),it.set(Xe,At),fe.uniforms=He.uniforms;let tt=fe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=G.uniform),Oi(I,He),fe.needsLights=Nr(I),fe.lightsStateVersion=Ke,fe.needsLights&&(tt.ambientLightColor.value=pe.state.ambient,tt.sunLights.value=pe.state.sun,tt.sunLightShadows.value=pe.state.sunShadow,tt.directionalLights.value=pe.state.directional,tt.directionalLightShadows.value=pe.state.directionalShadow,tt.spotLights.value=pe.state.spot,tt.spotLightShadows.value=pe.state.spotShadow,tt.rectAreaLights.value=pe.state.rectArea,tt.ltc_1.value=pe.state.rectAreaLTC1,tt.ltc_2.value=pe.state.rectAreaLTC2,tt.pointLights.value=pe.state.point,tt.pointLightShadows.value=pe.state.pointShadow,tt.hemisphereLights.value=pe.state.hemi,tt.sunShadowMatrix.value=pe.state.sunShadowMatrix,tt.sunShadowCascade.value=pe.state.sunShadowCascade,tt.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,tt.spotLightMatrix.value=pe.state.spotLightMatrix,tt.spotLightMap.value=pe.state.spotLightMap,tt.pointShadowMatrix.value=pe.state.pointShadowMatrix),fe.numLightProbeGrids=Mi(y.state.lightProbeGridArray),fe.currentProgram=At,fe.uniformsList=null,At}function Fi(I,j,_e,fe,pe){let Ge=Pe.get(I),Ke=Ge.currentProgram.id+","+fe+","+pe,He=Ge.programVariants.get(Ke);return He===void 0?(He=is(I,j,_e),Ge.programVariants.set(Ke,He)):(Ge.currentProgram=He,Ge.uniformsList=null,Ge.outputColorSpace=fe,Ge.toneMapping=pe),He}function ss(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Ia.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Oi(I,j){let _e=Pe.get(I);_e.outputColorSpace=j.outputColorSpace,_e.batching=j.batching,_e.batchingColor=j.batchingColor,_e.instancing=j.instancing,_e.instancingColor=j.instancingColor,_e.instancingMorph=j.instancingMorph,_e.skinning=j.skinning,_e.morphTargets=j.morphTargets,_e.morphNormals=j.morphNormals,_e.morphColors=j.morphColors,_e.morphTargetsCount=j.morphTargetsCount,_e.numClippingPlanes=j.numClippingPlanes,_e.numIntersection=j.numClipIntersection,_e.vertexAlphas=j.vertexAlphas,_e.vertexTangents=j.vertexTangents,_e.toneMapping=j.toneMapping}function Pr(I,j,_e,fe,pe){j.isScene!==!0&&(j=Ue),Ie.resetTextureUnits();let Ge=j.fog,Ke=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?j.environment:null,He=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:St.workingColorSpace,Xe=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,it=N.get(fe.envMap||Ke,Xe),ut=fe.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,At=!!_e.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),tt=!!_e.morphAttributes.position,xt=!!_e.morphAttributes.normal,Vt=!!_e.morphAttributes.color,Gt=Os;fe.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Gt=A.toneMapping);let Ot=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,An=Ot!==void 0?Ot.length:0,Je=Pe.get(fe),En=y.state.lights;if(ge===!0&&(Ce===!0||I!==X)){let Qt=I===X&&fe.id===O;G.setState(fe,I,Qt)}let It=!1,ws=!1;fe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==En.state.version||pe.isBatchedMesh&&Je.batching===!1||!pe.isBatchedMesh&&Je.batching===!0||pe.isBatchedMesh&&Je.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&Je.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&Je.instancing===!1||!pe.isInstancedMesh&&Je.instancing===!0||pe.isSkinnedMesh&&Je.skinning===!1||!pe.isSkinnedMesh&&Je.skinning===!0||pe.isInstancedMesh&&Je.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Je.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Je.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Je.instancingMorph===!1&&pe.morphTexture!==null||Je.envMap!==it||fe.fog===!0&&Je.fog!==Ge||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==G.numPlanes||Je.numIntersection!==G.numIntersection)||Je.vertexAlphas!==ut||Je.vertexTangents!==At||Je.morphTargets!==tt||Je.morphNormals!==xt||Je.morphColors!==Vt||Je.morphTargetsCount!==An||Je.numLightProbeGrids!==Mi(y.state.lightProbeGridArray)?It=!0:(Je.outputColorSpace!==He||Je.toneMapping!==Gt)&&(ws=!0):(It=!0,Je.__version=fe.version);let Mn=Je.currentProgram;(It===!0||ws===!0)&&(Mn=ws===!0?Fi(fe,j,pe,He,Gt):is(fe,j,pe),P&&fe.isNodeMaterial&&P.onUpdateProgram(fe,Mn,Je));let Wo=!1,ki=!1,rs=!1,Et=Mn.getUniforms(),xn=Je.uniforms;if(ue.useProgram(Mn.program)&&(Wo=!0,ki=!0,rs=!0),fe.id!==O&&(O=fe.id,ki=!0),Wo||X!==I){ue.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Et.setValue(H,"projectionMatrix",I.projectionMatrix),Et.setValue(H,"viewMatrix",I.matrixWorldInverse);let Rn=Et.map.cameraPosition;Rn!==void 0&&Rn.setValue(H,We.setFromMatrixPosition(I.matrixWorld)),Oe.logarithmicDepthBuffer&&Et.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Et.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,ki=!0,rs=!0)}if(Je.needsLights&&(En.state.sunShadowMap.length>0&&Et.setValue(H,"sunShadowMap",En.state.sunShadowMap,Ie),En.state.directionalShadowMap.length>0&&Et.setValue(H,"directionalShadowMap",En.state.directionalShadowMap,Ie),En.state.spotShadowMap.length>0&&Et.setValue(H,"spotShadowMap",En.state.spotShadowMap,Ie),En.state.pointShadowMap.length>0&&Et.setValue(H,"pointShadowMap",En.state.pointShadowMap,Ie)),pe.isSkinnedMesh){Et.setOptional(H,pe,"bindMatrix"),Et.setOptional(H,pe,"bindMatrixInverse");let Qt=pe.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Et.setValue(H,"boneTexture",Qt.boneTexture,Ie))}pe.isBatchedMesh&&(Et.setOptional(H,pe,"batchingTexture"),Et.setValue(H,"batchingTexture",pe._matricesTexture,Ie),Et.setOptional(H,pe,"batchingIdTexture"),Et.setValue(H,"batchingIdTexture",pe._indirectTexture,Ie),Et.setOptional(H,pe,"batchingColorTexture"),pe._colorsTexture!==null&&Et.setValue(H,"batchingColorTexture",pe._colorsTexture,Ie));let os=_e.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&D.update(pe,_e,Mn),(ki||Je.receiveShadow!==pe.receiveShadow)&&(Je.receiveShadow=pe.receiveShadow,Et.setValue(H,"receiveShadow",pe.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&j.environment!==null&&(xn.envMapIntensity.value=j.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=ZM()),ki){if(Et.setValue(H,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&Lr(xn,rs),Ge&&fe.fog===!0&&be.refreshFogUniforms(xn,Ge),be.refreshMaterialUniforms(xn,fe,ve,xe,y.state.transmissionRenderTarget[I.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Qt=S,Rn=0;for(let Ts of y.state.lightProbeGridArray)Ts.texture!==null&&(Qt.textures[Rn]=Ts.texture,Qt.min[Rn]=Ts.boundingBox.min,Qt.max[Rn]=Ts.boundingBox.max,Qt.resolution[Rn]=Ts.resolution,Qt.intensity[Rn]=Ts.intensity,Rn++);for(let Ts in Qt)Qt[Ts].length=Rn;xn.probesSH.value=Qt.textures,xn.probesMin.value=Qt.min,xn.probesMax.value=Qt.max,xn.probesResolution.value=Qt.resolution,xn.probesIntensity.value=Qt.intensity}Ia.upload(H,ss(Je),xn,Ie)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Ia.upload(H,ss(Je),xn,Ie),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Et.setValue(H,"center",pe.center),Et.setValue(H,"modelViewMatrix",pe.modelViewMatrix),Et.setValue(H,"normalMatrix",pe.normalMatrix),Et.setValue(H,"modelMatrix",pe.matrixWorld),fe.uniformsGroups!==void 0){let Qt=fe.uniformsGroups;for(let Rn=0,Ts=Qt.length;Rn<Ts;Rn++){let R0=Qt[Rn];Ee.update(R0,Mn),Ee.bind(R0,Mn)}}return Mn}function Lr(I,j){I.ambientLightColor.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Nr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(I,j,_e){let fe=Pe.get(I);fe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Pe.get(I.texture).__webglTexture=j,Pe.get(I.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:_e,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let _e=Pe.get(I);_e.__webglFramebuffer=j,_e.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,_e=0){B=I,k=j,F=_e;let fe=null,pe=!1,Ge=!1;if(I){let He=Pe.get(I);if(He.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(H.FRAMEBUFFER,He.__webglFramebuffer),q.copy(I.viewport),ae.copy(I.scissor),ce=I.scissorTest,ue.viewport(q),ue.scissor(ae),ue.setScissorTest(ce),O=-1;return}else if(He.__webglFramebuffer===void 0)Ie.setupRenderTarget(I);else if(He.__hasExternalTextures)Ie.rebindTextures(I,Pe.get(I.texture).__webglTexture,Pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ut=I.depthTexture;if(He.__boundDepthTexture!==ut){if(ut!==null&&Pe.has(ut)&&(I.width!==ut.image.width||I.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(I)}}let Xe=I.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);let it=Pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(it[j])?fe=it[j][_e]:fe=it[j],pe=!0):I.samples>0&&Ie.useMultisampledRTT(I)===!1?fe=Pe.get(I).__webglMultisampledFramebuffer:Array.isArray(it)?fe=it[_e]:fe=it,q.copy(I.viewport),ae.copy(I.scissor),ce=I.scissorTest}else q.copy(V).multiplyScalar(ve).round(),ae.copy(ne).multiplyScalar(ve).round(),ce=we;if(_e!==0&&(fe=C),ue.bindFramebuffer(H.FRAMEBUFFER,fe)&&ue.drawBuffers(I,fe),ue.viewport(q),ue.scissor(ae),ue.setScissorTest(ce),pe){let He=Pe.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+j,He.__webglTexture,_e)}else if(Ge){let He=j;for(let Xe=0;Xe<I.textures.length;Xe++){let it=Pe.get(I.textures[Xe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Xe,it.__webglTexture,_e,He)}}else if(I!==null&&_e!==0){let He=Pe.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,He.__webglTexture,_e)}O=-1};function bs(I){let j=Pe.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=Oe.textureFormatReadable(I.format),j.__typeReadable=Oe.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,_e,fe,pe,Ge,Ke,He=0){if(!(I&&I.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ke!==void 0&&(Xe=Xe[Ke]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let it=ue.getBoundFramebuffer(H.READ_FRAMEBUFFER);ue.bindFramebuffer(H.READ_FRAMEBUFFER,Xe);try{let ut=I.textures[He],At=ut.format,tt=ut.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+He);let xt=bs(ut);if(xt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-fe&&_e>=0&&_e<=I.height-pe&&H.readPixels(j,_e,fe,pe,ee.convert(At),ee.convert(tt),Ge)}finally{ue.bindFramebuffer(H.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(I,j,_e,fe,pe,Ge,Ke,He=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ke!==void 0&&(Xe=Xe[Ke]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(j>=0&&j<=I.width-fe&&_e>=0&&_e<=I.height-pe){let it=ue.getBoundFramebuffer(H.READ_FRAMEBUFFER);ue.bindFramebuffer(H.READ_FRAMEBUFFER,Xe);let ut=I.textures[He],At=ut.format,tt=ut.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+He);let xt=bs(ut);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Vt),H.bufferData(H.PIXEL_PACK_BUFFER,Ge.byteLength,H.STREAM_READ),H.readPixels(j,_e,fe,pe,ee.convert(At),ee.convert(tt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(H.READ_FRAMEBUFFER,it);let Gt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await S1(H,Gt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Vt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ge),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Vt),H.deleteSync(Gt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,_e=0){let fe=Math.pow(2,-_e),pe=Math.floor(I.image.width*fe),Ge=Math.floor(I.image.height*fe),Ke=j!==null?j.x:0,He=j!==null?j.y:0;Ie.setTexture2D(I,0),ue.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,_e,0,0,Ke,He,pe,Ge),ue.unbindTexture()},this.copyTextureToTexture=function(I,j,_e=null,fe=null,pe=0,Ge=0){let Ke,He,Xe,it,ut,At,tt,xt,Vt,Gt=I.isCompressedTexture?I.mipmaps[Ge]:I.image;if(_e!==null)Ke=_e.max.x-_e.min.x,He=_e.max.y-_e.min.y,Xe=_e.isBox3?_e.max.z-_e.min.z:1,it=_e.min.x,ut=_e.min.y,At=_e.isBox3?_e.min.z:0;else{let Et=Math.pow(2,-pe);Ke=Math.floor(I.width*Et),He=Math.floor(I.height*Et),I.isDataArrayTexture?Xe=Gt.depth:I.isData3DTexture?Xe=Math.floor(Gt.depth*Et):Xe=1,it=0,ut=0,At=0}fe!==null?(tt=fe.x,xt=fe.y,Vt=fe.z):(tt=0,xt=0,Vt=0);let Ot=ee.convert(j.format),An=ee.convert(j.type),Je;j.isData3DTexture?(Ie.setTexture3D(j,0),Je=H.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Ie.setTexture2DArray(j,0),Je=H.TEXTURE_2D_ARRAY):(Ie.setTexture2D(j,0),Je=H.TEXTURE_2D),ue.activeTexture(H.TEXTURE0),ue.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),ue.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),ue.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment);let En=ue.getParameter(H.UNPACK_ROW_LENGTH),It=ue.getParameter(H.UNPACK_IMAGE_HEIGHT),ws=ue.getParameter(H.UNPACK_SKIP_PIXELS),Mn=ue.getParameter(H.UNPACK_SKIP_ROWS),Wo=ue.getParameter(H.UNPACK_SKIP_IMAGES);ue.pixelStorei(H.UNPACK_ROW_LENGTH,Gt.width),ue.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Gt.height),ue.pixelStorei(H.UNPACK_SKIP_PIXELS,it),ue.pixelStorei(H.UNPACK_SKIP_ROWS,ut),ue.pixelStorei(H.UNPACK_SKIP_IMAGES,At);let ki=I.isDataArrayTexture||I.isData3DTexture,rs=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Et=Pe.get(I),xn=Pe.get(j),os=Pe.get(Et.__renderTarget),Qt=Pe.get(xn.__renderTarget);ue.bindFramebuffer(H.READ_FRAMEBUFFER,os.__webglFramebuffer),ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Rn=0;Rn<Xe;Rn++)ki&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pe.get(I).__webglTexture,pe,At+Rn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pe.get(j).__webglTexture,Ge,Vt+Rn)),H.blitFramebuffer(it,ut,it+Ke,ut+He,tt,xt,tt+Ke,xt+He,H.DEPTH_BUFFER_BIT,H.NEAREST);ue.bindFramebuffer(H.READ_FRAMEBUFFER,null),ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(pe!==0||I.isRenderTargetTexture||Pe.has(I)){let Et=Pe.get(I),xn=Pe.get(j);ue.bindFramebuffer(H.READ_FRAMEBUFFER,L),ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let os=0;os<Xe;os++)ki?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.__webglTexture,pe,At+os):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,pe),rs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xn.__webglTexture,Ge,Vt+os):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xn.__webglTexture,Ge),pe!==0?H.blitFramebuffer(it,ut,it+Ke,ut+He,tt,xt,tt+Ke,xt+He,H.COLOR_BUFFER_BIT,H.NEAREST):rs?H.copyTexSubImage3D(Je,Ge,tt,xt,Vt+os,it,ut,Ke,He):H.copyTexSubImage2D(Je,Ge,tt,xt,it,ut,Ke,He);ue.bindFramebuffer(H.READ_FRAMEBUFFER,null),ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else rs?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Je,Ge,tt,xt,Vt,Ke,He,Xe,Ot,An,Gt.data):j.isCompressedArrayTexture?H.compressedTexSubImage3D(Je,Ge,tt,xt,Vt,Gt.width,Gt.height,Xe,Ot,Gt.data):H.texSubImage3D(Je,Ge,tt,xt,Vt,Ke,He,Xe,Ot,An,Gt):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ge,tt,xt,Ke,He,Ot,An,Gt.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ge,tt,xt,Gt.width,Gt.height,Ot,Gt.data):H.texSubImage2D(H.TEXTURE_2D,Ge,tt,xt,Ke,He,Ot,An,Gt);ue.pixelStorei(H.UNPACK_ROW_LENGTH,En),ue.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It),ue.pixelStorei(H.UNPACK_SKIP_PIXELS,ws),ue.pixelStorei(H.UNPACK_SKIP_ROWS,Mn),ue.pixelStorei(H.UNPACK_SKIP_IMAGES,Wo),Ge===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&H.generateMipmap(Je),ue.unbindTexture()},this.initRenderTarget=function(I){Pe.get(I).__webglFramebuffer===void 0&&Ie.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ie.setTextureCube(I,0):I.isData3DTexture?Ie.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ie.setTexture2DArray(I,0):Ie.setTexture2D(I,0),ue.unbindTexture()},this.resetState=function(){k=0,F=0,B=null,ue.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var dn=Object.freeze([["red","\u7D05\u84EE","#f45c3f"],["jade","\u7FE1\u7FE0","#5ad46e"],["ivory","\u767D\u91D1","#fff2ce"],["onyx","\u9ED2\u91D1","#eca43f"],["azure","\u84BC\u6C37","#5cd6ff"]].map(([n,e,t])=>Object.freeze({id:n,name:e,hex:t,portrait:"skins/"+n+"-head.webp"})));function Gh(n){if(n&&typeof n=="object"&&(n=n.id),typeof n=="string"){let e=n.trim().toLowerCase();return Math.max(0,dn.findIndex((t,i)=>e===t.id||e===t.name||e===String(i)))}return Number.isInteger(n)&&dn[n]?n:0}function og(n){let e=Gh(n);return e?"intro/viper-"+dn[e].id:"intro/viper"}var fp=[],Vh=[];async function KM(n){let e=new Image;return e.src=n,await e.decode(),e}function ag(n=KM){return Promise.all(dn.map(async(e,t)=>{if(!(!t||fp[t]))return Vh[t]||(Vh[t]=Promise.resolve().then(()=>n("skins/"+e.id+".webp")).then(i=>{let s=new bn(i);s.name="Viper / "+e.id,s.flipY=!1,s.colorSpace=_n,s.anisotropy=8,s.needsUpdate=!0,fp[t]=s}).finally(()=>{Vh[t]=null})),Vh[t]}))}var hp=new WeakMap;function lg(n,e){let t=Gh(e);return n.root.traverse(i=>{if(!i.isMesh||!i.material?.map)return;let s=i.material;hp.has(s)||hp.set(s,s.map),s.map=fp[t]||hp.get(s),s.roughness=[.52,.51,.54,.37,.46][t],s.userData.viperSkin=dn[t].id}),n}function cg(n){let e=document.createElement("img");return e.className="who",e.alt="",e.referrerPolicy="no-referrer",e.decoding="async",e.onerror=()=>e.remove(),e.src=n,e}function pi(n,e,t){let i=document.createElement(n);return e!=null&&(i.textContent=e),t&&(i.className=t),i}function ug(n,e,t,i){let s=n("records"),r=i,o=-1,a=!1,l=!1,c=null,u=n("banner");function f(){if(o===e.version)return;o=e.version;let M=e.list(e.live);n("source").textContent=r?"\u5171\u95D8\u4F53\u9A13":e.live?"\u53EC\u559A\u8005":"\u81EA\u52D5\u6226";let g=[];for(let m=0;m<3;m++){let T=M[m],v=pi("span",null,T?"top":"top empty"),S=pi("span"),b=pi("b");b.append(pi("span",T?T.name:"\u8A18\u9332\u5F85\u3061")),T&&b.append(pi("strong",T.kills+"\u52DD")),S.append(b,pi("small",T?t(T):"\u2015")),v.append(pi("i",m+1,"place"),...T?.pic?[cg(T.pic)]:[],S),g.push(v)}n("podium").replaceChildren(...g)}function h(M){l=M,n("clearText").textContent=M?"\u5168\u9806\u4F4D\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F":"\u5BFE\u6226\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u3066\u3082\u8A18\u9332\u306F\u6B8B\u308A\u307E\u3059\u3002",n("clearBest").textContent=M?"\u6D88\u53BB\u3059\u308B":"\u8A18\u9332\u3092\u6D88\u3059",n("cancelErase").hidden=!M}function p(M){a=M,n("liveList").setAttribute("aria-pressed",M),n("autoList").setAttribute("aria-pressed",!M);let g=e.list(M).map((m,T)=>{let v=pi("li"),S=pi("img");return S.alt="",S.src=Ut[m.lot]?.icon||dn[m.skin]?.portrait||m.i+".webp",v.append(pi("i",T+1),...m.pic?[cg(m.pic)]:[],S,pi("b",m.name),pi("span",t(m)),pi("strong",m.kills+"\u52DD")),v});g.length||g.push(pi("li",M?"\u540D\u524D\u3092\u5165\u308C\u3066\u53EC\u559A\u3057\u3001\u6700\u521D\u306E1\u52DD\u3092\u76EE\u6307\u305D\u3046\u3002":"\u307E\u3060\u52DD\u5229\u3057\u305F\u87F2\u306F\u3044\u307E\u305B\u3093\u3002")),n("rows").replaceChildren(...g),n("rows").scrollTop=0,n("persist").textContent=(r?"\u7DF4\u7FD2\u4E2D\u306E\u8A18\u9332\u306F\u672C\u756A\u306B\u6B8B\u308A\u307E\u305B\u3093\u3002":e.saved?"\u540C\u3058\u30BF\u30D6\u3067\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u3082\u53EC\u559A\u8005\u306E\u8A18\u9332\u306F\u6B8B\u308A\u307E\u3059\u3002":"\u8A18\u9332\u306F\u3053\u306E\u753B\u9762\u3092\u9589\u3058\u308B\u307E\u3067\u6709\u52B9\u3067\u3059\u3002")+" \u540D\u524D\u3054\u3068\u306E\u6700\u9AD8\u9023\u52DD\u3092\u96C6\u8A08\u3002\u540C\u70B9\u306F\u5148\u7740\u9806\u3067\u3059\u3002",h(!1)}if(n("rankOpen").onclick=()=>{p(e.live),s.showModal()},n("shut").onclick=()=>s.close(),n("liveList").onclick=()=>p(!0),n("autoList").onclick=()=>p(!1),n("clearBest").onclick=()=>{if(!l){h(!0);return}e.clear(),p(a),f()},n("cancelErase").onclick=()=>h(!1),r){let M=s.querySelector(".test");M.href="./",M.target="_self",M.textContent="\u901A\u5E38\u6226\u306B\u623B\u308B",s.querySelector(".clearline").hidden=!0}f();function x({boss:M,raidEnd:g,time:m,announcement:T,raidScores:v,raidResult:S}){f();let b=!!T;if(u.hidden=!b,b){c!==T&&(c=T,u.firstElementChild.textContent=T.title,u.lastElementChild.textContent=T.sub,u.dataset.tone=T.tint,u.lastElementChild.style.fontSize=T.sub.length>27?"2.58cqw":"3.05cqw",u.firstElementChild.style.fontSize=T.title.length>13?"4.6cqw":"5.55cqw");let y=Math.min(1,(m-c.born)*8,(c.until-m)*4);u.style.opacity=y,u.style.transform="scale("+(1+.052*(1-y))+")"}if(n("king").hidden=!!M,n("raidHUD").hidden=!M,M){let y=Math.max(0,Math.ceil(M.hp)),d=Math.min(45,Math.ceil(g-m)),_="\u8831\u6BD2\u306E\u4E3B\u3000"+M.name+"\u30FB"+t(M),w=n("timer"),A=n("bossFill");n("bossName").textContent!==_&&(n("bossName").textContent=_),A.dataset.hp!==""+y&&(n("hpText").textContent=y+" / "+M.max,A.style.transform="scaleX("+Math.max(0,y/M.max)+")",A.dataset.hp=y),w.classList.toggle("urgent",d<=10);let R="0:"+String(d).padStart(2,"0");w.textContent!==R&&(w.textContent=R);let P=null;for(let L of v)(!P||L[1]>P[1])&&(P=L);let C=P?"\u5171\u95D8\u4E2D\u3000\u6700\u591A\u30C0\u30E1\u30FC\u30B8\u3000"+P[0]+"\u3000"+Math.round(P[1]):"\u5171\u95D8\u958B\u59CB\u3000\u87F2\u3092\u53EC\u559A\u3057\u3066\u4E3B\u3092\u5012\u305D\u3046";n("feed").textContent!==C&&(n("feed").textContent=C)}else S?.until>m&&n("feed").textContent!==S.detail&&(n("feed").textContent=S.detail)}return{paint:x,open:()=>s.open}}var{abs:hg,hypot:JM,min:dp,max:fg,sqrt:jM,exp:$M,sin:QM}=Math;function ni(n){return n<=0?0:n>=1?1:n*n*(3-2*n)}function Do(n){return $M(-n*n)}var lc=(n,e)=>new Nt(n,e);function dg(n,e){let{position:t,normal:i,uv:s,color:r,kodokuShell:o}=n.attributes,a=e.map.image,l=document.createElement("canvas");l.width=a.width,l.height=a.height;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(a,0,0);let u=c.getImageData(0,0,l.width,l.height).data,f=new Float32Array(t.count*3),h=new Float32Array(t.count);for(let p=0;p<t.count;p++){let x=t.getX(p),M=t.getY(p),g=t.getZ(p),m=hg(g+.035*x),T=ni((M-.47)/.37),v=ni((.26-x)/.25),S=ni((x+.02)/.36)*ni((1.24-x)/.46),b=g+.035*x,y=hg(b),d=.151*Do((x+.6)/.815)*Do((y-.25)/.39)*v,_=.129*Do((x-.59)/.424)*Do(m/.55)*S,w=Do(b/.058)*v,A=T*(d+_-.043*w),R=ni((x-1.19)/.64)*ni((M-.39)/.24)*ni((.24-m)/.1),P=ni((M-.979)/.201)*Do((m-.455)/.237)*S,C=i.getX(p),L=i.getY(p),U=i.getZ(p);t.setXYZ(p,x+.142*P,M+A+.19*R+.112*P,g+.11*P*Math.sign(g));let k=T*(-2*(x+.6)/.664*d-2*(x-.59)/.18*_-.22*Do((x-.11)/.12)*v),F=T*(-2*(y-.25)/.152*d*Math.sign(b)-2*g/.3025*_+25.57*b*w),B=C-L*k,O=U-L*F,X=JM(B,L,O)||1;i.setXYZ(p,B/X,L/X,O/X);let q=4*(dp(a.width-1,s.getX(p)*a.width|0)+a.width*dp(a.height-1,s.getY(p)*a.height|0)),ae=u[q],ce=u[q+2],W=ni((ae-ce-30)/58)*ni((M-.38)/.32)*ni((1.35-x)/.23),he=ni(2.5-((x-1.117)/.144)**2-((M-.657)/.102)**2-((m-.364)/.128)**2),oe=fg(R,P,ni((x-1.09)/.31)*ni((M-.42)/.21)),ve=(1-fg(.85*he,.7*oe,.39*(1-W)))*(.87+.25*W)*(1-.71*T*w);f[p*3]=ve*(r?r.getX(p):1),f[p*3+1]=ve*(1+.089*W)*(r?r.getY(p):1),f[p*3+2]=ve*(1+.08*W)*(r?r.getZ(p):1),h[p]=W*(1-he)*(1-oe)*(1-w)*ni((L+.52)/.61),o.setXY(p,.042*W+(1-W)*(.25+.23*oe+.09*he),.54+.6*oe+.12*he)}return t.needsUpdate=!0,i.needsUpdate=!0,e.vertexColors=!0,n.setAttribute("color",lc(f,3)),n.computeBoundingBox(),n.computeBoundingSphere(),l.width=0,{velvet:h}}function eS(n,e){let t=4590,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,{position:s,normal:r,skinIndex:o,skinWeight:a,color:l}=n.attributes,c=n.index.array,u=[],f=[],h=()=>new $,p=h(),x=h(),M=h(),g=h(),m=h(),T=h(),v=h(),S=h(),b=h(),y=h(),d=h(),_=0;for(let O=0;O<c.length;O+=3){let X=c[O],q=c[O+1],ae=c[O+2],ce=(e[X]+e[q]+e[ae])/3;ce<.27||(p.fromBufferAttribute(s,X),x.fromBufferAttribute(s,q),M.fromBufferAttribute(s,ae),_+=x.sub(p).cross(M.sub(p)).length()*ce*ce,u.push(_),f.push(O))}let w=[],A=[],R=[],P=[],C=[];if(!u.length)return null;let L=8200,U=new Float32Array(32),k=new Float32Array(4),F=new Uint16Array(4);for(let O=0;O<L;O++){let X=0,q=u.length-1,ae=i()*_;for(;X<q;){let Ue=X+q>>1;ae<u[Ue]?q=Ue:X=Ue+1}let ce=c[f[X]],W=c[f[X]+1],he=c[f[X]+2],oe=jM(i()),xe=i(),ve=1-oe,Se=oe*(1-xe),K=oe*xe,V=ve>Se&&ve>K?ce:Se>K?W:he,ne=(Ue,Be)=>Ue.copy(p.fromBufferAttribute(Be,ce)).multiplyScalar(ve).addScaledVector(x.fromBufferAttribute(Be,W),Se).addScaledVector(M.fromBufferAttribute(Be,he),K);ne(b,s),ne(g,r).normalize();let{x:we,y:Me,z:re}=b;y.set(-1,-.33,.37*re+.064*QM(22*we)+.46*(i()-.5)),y.addScaledVector(g,-y.dot(g)).normalize(),d.crossVectors(y,g).normalize();let ge=.015+i()**2*.031,Ce=.007+.48*ge,ke=.0019+.0035*i();T.copy(b).addScaledVector(g,-.002).addScaledVector(d,ke),v.copy(b).addScaledVector(g,-.002).addScaledVector(d,-ke),S.copy(b).addScaledVector(g,Ce).addScaledVector(y,ge),m.copy(g).addScaledVector(y,-.17).addScaledVector(d,.28*(i()-.5)).normalize();let We=(.19+.56*i())*dp(1,l.getX(V)+.13);U.fill(0);for(let Ue=0;Ue<4;Ue++)U[o.array[4*ce+Ue]]+=ve*a.array[4*ce+Ue],U[o.array[4*W+Ue]]+=Se*a.array[4*W+Ue],U[o.array[4*he+Ue]]+=K*a.array[4*he+Ue];let at=0;for(let Ue=0;Ue<4;Ue++){let Be=0;for(let Ye=1;Ye<U.length;Ye++)U[Ye]>U[Be]&&(Be=Ye);F[Ue]=Be,k[Ue]=U[Be],at+=k[Ue],U[Be]=0}for(let Ue of[T,v,S]){w.push(Ue.x,Ue.y,Ue.z),A.push(m.x,m.y,m.z);let Be=We*(Ue===S?1.24:.38);R.push(Be,Be*.478,Be*.105);for(let Ye=0;Ye<4;Ye++)P.push(F[Ye]),C.push(k[Ye]/at)}}let B=new yn;return B.setAttribute("position",lc(w,3)),B.setAttribute("normal",lc(A,3)),B.setAttribute("color",lc(R,3)),B.setAttribute("skinIndex",new qn(P,4)),B.setAttribute("skinWeight",lc(C,4)),B}function Hh(n,e,t){if(!t)return null;let i=e.geometry??=eS(n.geometry,e.velvet);if(!i)return null;let s=new Qn({roughness:1,metalness:0,vertexColors:!0,side:Dn}),r=new kn(i,s);return r.bind(n.skeleton,n.bindMatrix),r.frustumCulled=!1,n.add(r),s}var Na=n=>n<=0?0:n>=1?1:n*n*(3-2*n),cc=[.215,.378,.592,.838,1.116,1.394,1.672,1.946,2.165,2.384,2.667,2.95,3.263,3.543,3.826,4.116,4.395,4.718,4.992,5.274,5.49,5.68];function pg(n){let e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=-e.getX(s),o=e.getY(s),a=e.getZ(s),l=Math.abs(a),c=Na((r-.189)/.063)*Na((5.745-r)/.095)*Na((.311-l)/.078)*Na((o-.09)/.18);if(!c)continue;let u=0;for(;u<cc.length-2&&cc[u+1]<r;)u++;let f=(r-cc[u])/(cc[u+1]-cc[u]),h=6.2831853*(f-.021),p=.5-.5*Math.cos(h),x=c*Na((o-.235)/.137);e.setY(s,o+x*(.017*p-.005));let M=t.getX(s)*(1-.49*x)+.205*Math.sin(h)*x,g=t.getY(s),m=t.getZ(s)*(1-.36*x)+a*1.78*x,T=Math.hypot(M,g,m)||1;t.setXYZ(s,M/T,g/T,m/T),i[2*s]=c,i[2*s+1]=.28+.72*Na(p*2.2)}n.setAttribute("kodokuShell",new Nt(i,2))}function qr(n,e=!1){let t={value:0};return n.userData.shellSweep=t,n.customProgramCacheKey=()=>e?"kodoku-cuticle-v16":"kodoku-scolopendra-lacquer-v1",n.onBeforeCompile=i=>{if(i.uniforms.kodokuSweep=t,i.vertexShader=`attribute vec2 kodokuShell; varying vec2 vShell;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vShell=kodokuShell;`),i.fragmentShader=`varying vec2 vShell; uniform float kodokuSweep;
`+i.fragmentShader,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 n = normalize(normal);
     float nx=n.x-.31*n.y+.34+.36*kodokuSweep;
     float ny=n.y+.31*n.x-.26;
     float ns=n.x+.27*n.y-.57+.38*kodokuSweep;
     float keystrip=1./(1.+11.*nx*nx+167.*ny*ny);
     float kicker=1./(1.+228.*ns*ns+8.*(n.y-.06)*(n.y-.06));
     float grazing=pow(1.-clamp(n.z,0.,1.),3.);
     vec3 envColor=vec3(1.,.93,.79)*(.25*keystrip+.47*keystrip*keystrip)
                  +vec3(.63,.82,1.)*(.17*kicker+.37*kicker*kicker+.16*grazing);
     outgoingLight=totalDiffuse*(1.-.22*vShell.x)+totalSpecular*.87+totalEmissiveRadiance+envColor*vShell.y*vShell.x;
     #include <opaque_fragment>
   `);return}i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
   if(vShell.x>0.001) {
    vec3 nShell=normalize(normal);
    float capA=abs(nShell.y+nShell.x*.24-.315-kodokuSweep);
    float capB=abs(nShell.x-nShell.y*.24+.31+kodokuSweep*.74);
    float capC=abs(nShell.x+nShell.y*.27-.655+kodokuSweep*.49);
    float capD=abs(nShell.y-.12*nShell.x+.52+kodokuSweep*.5);
    float gleamA=1./(1.+capA*capA*252.);
    float gleamB=1./(1.+capB*capB*377.);
    float gleamC=1./(1.+capC*capC*640.);
    float gleamD=1./(1.+capD*capD*393.);
    float edgeShell=1.-clamp(nShell.z,0.,1.);
    float fresnelShell=edgeShell*edgeShell*edgeShell;
    float sheenShell=(gleamA*gleamA*(.94-.79*abs(nShell.x))+gleamB*gleamB*(.68-.53*abs(nShell.y)))*smoothstep(.08,.55,nShell.z);
    float coolShell=(.43*gleamC*gleamC+.22*gleamD*gleamD+.076*fresnelShell);
    vec3 coating=(.76*sheenShell*sheenShell+.06*sheenShell)*vec3(.91,.973,1.)+(.64*coolShell*coolShell+.09*coolShell)*vec3(.53,.75,1.);
    vec3 polished=totalDiffuse*vec3(.105,.115,.122)+min(totalSpecular*.8,vec3(.64))+coating*vShell.y*vShell.y+totalEmissiveRadiance;
    outgoingLight=mix(outgoingLight,polished,vShell.x);
   }
   #include <opaque_fragment>
  `)},t}var{abs:Wh,cos:pp,sin:Uo,exp:tS,PI:Da,min:nS,max:Xh,sign:iS}=Math,tn=(...n)=>new $(...n),Zn=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Fo=n=>tS(-n*n),sS=[[[.42,.47,.23],[.735,.615,.77],[1.36,.037,1.07]],[[.015,.413,.226],[-.08,.551,.828],[-.455,.037,1.355]],[[-.42,.394,.249],[-.918,.537,.754],[-1.66,.037,.985]]];function rS(n,e,t){let i=Wh(t),s=iS(t),r=Zn((n-1.09)/.18)*Zn((i-.13)/.14),o=Zn((i-.36)/.26)*Zn((n-.47)/.16)*Zn((1.255-n)/.116),a=Zn((.23-n)/.21)*Zn((e-.49)/.185),l=Fo((n-.448)/.21)*Zn((e-.59)/.28),c=Zn((n-.49)/.22)*Zn((1.31-n)/.25),u=(e-.6)*(1-.37*c)+.56,f=.54*o*Xh(0,i-.37),h=a*Fo(t/.042),p=u+a*(.119*Fo((i-.21)/.35)*Fo((n+.583)/.72)-.039*Fo(t/.042))+.057*l+c*.009+o*(.181+.181*(i-.68))-.033*c*Fo(t/.119)+r*(.84*(e-.816)+.07*Fo((n-1.72)/.45)+.16*Zn((n-2.13)/.34)-.07);return[n-.176*o+.09*c*(1-o),p,t-s*(f+.126*r*Zn((n-1.29)/.87)),a,h,o,r,c]}function mg(n,e){let{geo:t,mat:i,pivots:s,ext:r,head:o,body:a}=n;for(let _ of r)s[_.arm].set(1.14,.746,.336*_.s),s[_.antenna].set(1.108,.79,.365*_.s);s[o].set(.573,.626,0);for(let{s:_,j:w,hip:A,knee:R,foot:P}of n.legs)[s[A],s[R],P].forEach((C,L)=>{C.fromArray(sS[w][L]),C.z*=_});let{position:l,normal:c,color:u,skinIndex:f,skinWeight:h,kodokuShell:p}=t.attributes,x=t.index.array,M=new Uint8Array(l.count);for(let _=0;_<l.count;_++){let w=l.getX(_),A=Wh(l.getZ(_)),R=l.getY(_);if(M[_]||!(w>1.06&&w<1.24&&A>1.03&&R>1.08||w>-.63&&w<-.39&&A>1.17&&R<.11))continue;let P=new Set([_]);for(let C of P){M[C]=1;for(let L of e[C])P.add(L)}}let g=new Float32Array(l.count*3),m=new Float32Array(l.count);for(let _=0;_<l.count;_++){let w=l.getX(_),A=l.getY(_),R=l.getZ(_),P=Wh(R);(w<-.32&&P>.41&&A<.651&&P>.509-.25*Xh(0,-w-.68)||w>.18&&w<1.04&&P>.315&&A<(w<.54?.694:.512)&&A<.278+.772*P)&&(M[_]=1);let[C,L,U,k,F,B,O,X]=rS(w,A,R),q=Zn((w-1.091)/.15)*Zn((P-.123)/.118),ae=r[R<0?0:1].arm;f.setXYZW(_,ae,o,a,0),h.setXYZW(_,q,(1-q)*X,(1-q)*(1-X),0),l.setXYZ(_,C,L,U);let ce=k*(1-F),W=(.39+.084*ce-.073*B)*(1-.73*F)*(u?.getX(_)??1),he=1-.18*O;g[3*_]=W*he,g[3*_+1]=W*(1.1+1.22*O+.075*ce),g[3*_+2]=W*(1.45+1.53*O+.42*ce),m[_]=Zn((A-.6)/.24)*(1-F)*Zn((1.156-w)/.34)*(.64+.33*k)*(1-.22*B),p.setXY(_,.224+.274*O+.099*B-.065*ce-.14*F,1.14-.26*ce)}let T=[];for(let _=0;_<x.length;_+=3){let w=x[_],A=x[_+1],R=x[_+2];!M[w]&&!M[A]&&!M[R]&&T.push(w,A,R)}t.setIndex(T),t.setAttribute("color",new Zt(g,3));let v=Array.from({length:l.count},()=>tn()),S=new Map,b=tn(),y=tn(),d=tn();for(let _=0;_<l.count;_++){let w=l.getX(_)+","+l.getY(_)+","+l.getZ(_);S.has(w)?v[_]=S.get(w):S.set(w,v[_])}for(let _=0;_<T.length;_+=3){let w=T[_],A=T[_+1],R=T[_+2];d.fromBufferAttribute(l,w),b.fromBufferAttribute(l,A).sub(d).cross(y.fromBufferAttribute(l,R).sub(d)).normalize(),v[w].add(b),v[A].add(b),v[R].add(b)}for(let _ of S.values())_.normalize();for(let _=0;_<l.count;_++){b.copy(v[_]).multiplyScalar(e[_].length*1.12);for(let w of e[_])v[_].dot(v[w])>.22&&b.add(v[w]);b.normalize(),c.setXYZ(_,b.x,b.y,b.z)}return t.computeBoundingBox(),t.computeBoundingSphere(),i.side=qi,i.vertexColors=!0,i.roughness=.384,i.metalness=.059,{claws:oS(n),velvet:m}}function oS({ext:n,head:e,pivots:t,legs:i,body:s}){let r=[],o=[],a=[],l=[],c=[],u=[];function M(v,S,b,y=.34,d=9,_=1){let w=r.length/3,A=tn(),R=tn(),P=tn(),C=tn(0,1,0),L=new ot;for(let U=0;U<S.length;U++){let k=S[Xh(0,U-1)],F=S[nS(U+1,S.length-1)];A.subVectors(R.fromArray(F),P.fromArray(k)).normalize(),Wh(A.dot(C))>.97&&C.set(1,0,0),P.crossVectors(C,A).normalize(),C.crossVectors(A,P).normalize();let B=S[U],O=B[3];L.setHex(B[4]??b);for(let X=0;X<d;X++){let q=2*Da*X/d;R.fromArray(B).addScaledVector(P,O*pp(q)).addScaledVector(C,O*_*Uo(q)),r.push(R.x,R.y,R.z);let ae=.74+.23*Uo(q)+.043*pp(3*q);if(a.push(L.r*ae,L.g*ae,L.b*ae),l.push(y,1.065),c.push(v,0,0,0),u.push(1,0,0,0),U){let ce=w+(U-1)*d+X,W=w+(U-1)*d+(X+1)%d;o.push(ce,W,ce+d,W,W+d,ce+d)}}}}function g(v,S,b,y,d=.49){let _=[];for(let w=0;w<=10;w++){let A=Da*w/10;_.push([S.x-b.x*pp(A),S.y,S.z,Xh(1e-4,b.z*Uo(A))])}M(v,_,y,d,14,b.y/b.z)}g(s,tn(-.44,.525,0),tn(.505,.174,.482),2628111,.065),g(s,tn(.273,.563,0),tn(.372,.198,.394),2168082,.167);let m=(v,S,b)=>[v.x,v.y,v.z,S,b];for(let{s:v,j:S,hip:b,knee:y,foot:d}of i){let _=t[b],w=t[y],A=(B,O,X,q=0)=>B.clone().lerp(O,X).add(tn(0,q,0));M(b,[[0,.046],[.115,.077],[.24,.087],[.48,.089,10115870],[.64,.082,12615462],[.77,.069],[.906,.046],[1,.035]].map(([B,O,X])=>m(A(_,w,B,.044*Uo(Da*B)),O,X)),3284243,.365,10,.88),g(s,_,tn(.142,.115,.135),2168082,.21),g(b,w,tn(.059,.066,.06),2168082);let P=A(w,d,.68,-.102),C=(B,O=0)=>A(w,P,B,.022*Uo(B*Da)+O),L=S===0?1.19:1;M(y,[[0,.035],[.085,.032],[.22,.036],[.63,.052],[.867,.062],[.938,.057],[1,.026]].map(([B,O])=>m(C(B),O*L)),3284243,.373,10,.816);for(let B of[.337,.565,.73,.885]){let O=S===0?-1:1;M(y,[m(C(B),.029),m(C(B+.06).add(tn(.048*O,.029,.052*v)),.018),m(C(B+.112).add(tn(.084*O,.049,.078*v)),4e-4)],2168082,.42,6)}let U=B=>A(P,d,B,-.011*Uo(B*Da)),k=[0,.232,.399,.562,.712,1];for(let B=0;B<5;B++){let O=k[B],X=k[B+1]-O;M(y,[m(U(O-.016),.016),m(U(O+X*.45),.021),m(U(O+X*.85),.029),m(U(O+X),.018)],B%2?3284243:2168082,.41,7)}let F=tn(d.x-P.x,0,d.z-P.z).normalize();for(let B of[-1,1]){let O=tn(-F.z,0,F.x),X=(q,ae,ce)=>d.clone().addScaledVector(F,q).addScaledVector(O,ce*B).add(tn(0,ae,0));M(y,[m(d,.02),m(X(.029,.013,.028),.019),m(X(.057,.006,.036),.015),m(X(.075,-.013,.038),.011),m(X(.073,-.036,.031),5e-4)],1183245,.47,6)}}for(let{s:v,antenna:S}of n){let b=(A,R,P)=>tn(A,R,P*v),y=t[S],d=b(1.22,.91,.977),_=b(1.533,1.068,.984);g(e,b(.95,.837,.368),tn(.081,.064,.067),788744,1.14),g(e,b(.809,.799,.388),tn(.16,.056,.099),2890768,.14),M(e,[m(b(1.093,.675,.049),.033),m(b(1.241,.648,.074),.021),m(b(1.315,.705,.116),.017),m(b(1.357,.715,.12),.003)],4794387,.37,7),M(S,[m(y,.029),m(b(1.154,.868,.511),.017),m(b(1.17,.918,.77),.013),m(d,.018)],2168082,.36);let w=A=>d.clone().lerp(_,A).add(tn(0,-.047*Uo(A*Da),0));for(let A=0;A<8;A++){let R=A/8;if(M(S,[m(w(R),.01),m(w(R+.057),.017),m(w(R+.122),.012)],2168082,.38,7),A>=4){let P=w(R+.055),C=(A-3)*.014;M(S,[m(P,.018),m(P.clone().add(b(-.021,.041,.011)),.022),m(P.clone().add(b(-.014,.056+C,.023)),.016),m(P.clone().add(b(.002,.064+C,.025)),.003)],4794387,.26,7)}}}let T=new yn;for(let[v,S,b]of[["position",r,3],["color",a,3],["kodokuShell",l,2],["skinWeight",u,4]])T.setAttribute(v,new Nt(S,b));return T.setAttribute("skinIndex",new qn(c,4)),T.setIndex(o),T.computeVertexNormals(),T}function gg(n,e,t){let i=new Qn({roughness:.28,metalness:.084,vertexColors:!0});i.userData.prizeIndex=1,qr(i,!0);let s=new kn(e.claws,i);s.bind(n.skeleton,n.bindMatrix),s.frustumCulled=!1,n.add(s);let r=t&&!e.geometry,o=Hh(n,e,t);if(r&&o){let a=e.geometry.attributes.color;for(let l=0;l<a.count;l++)a.setXYZ(l,.78*a.getX(l),.56*a.getY(l),.43*a.getZ(l))}return{dispose(){o?.dispose(),i.dispose()}}}var aS=new Float64Array(1),HT=new Int32Array(aS.buffer);function mp(n,e){if(e===zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ca||e===ic){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ca)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function xg(n){let e=new Map,t=new Map,i=n.clone();return _g(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function _g(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)_g(n.children[i],e.children[i],t)}var Ws=class extends Fs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new qh(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new qh(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=yr.extractUrlBase(e);o=yr.resolveURL(c,this.path)}else o=yr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Sa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===bg){try{o[bt.KHR_BINARY_GLTF]=new Op(e)}catch(f){s&&s(f);return}r=JSON.parse(o[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Wp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case bt.KHR_MATERIALS_UNLIT:o[f]=new vp;break;case bt.KHR_DRACO_MESH_COMPRESSION:o[f]=new kp(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:o[f]=new Bp;break;case bt.KHR_MESH_QUANTIZATION:o[f]=new zp;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function lS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function cn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yp=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ot(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],jn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ri(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ro(u),c.distance=f;break;case"spot":c=new ql(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},vp=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ns}extendParams(e,t,i){let s=[];e.color=new ot(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,_n))}return Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new st(r,r)}return Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],jn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,_n)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Rp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(r[0],r[1],r[2],jn),Promise.all(s)}},Cp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(r[0],r[1],r[2],jn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,_n)),Promise.all(s)}},Pp=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Lp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return cn(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Np=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Dp=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Up=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},qh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(p),u,f,h,s.mode,s.filter),p})})}else return null}},Fp=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Zi.TRIANGLES&&c.mode!==Zi.TRIANGLE_STRIP&&c.mode!==Zi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,p=[];for(let x of f){let M=new ct,g=new $,m=new an,T=new $(1,1,1),v=new Nl(x.geometry,x.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&T.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,M.compose(g,m,T));let S=null;for(let b in l)if(b==="_COLOR_0"){let y=l[b];v.instanceColor=new fr(y.array,y.itemSize,y.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(S===null){let d=v.geometry;S=new yn,S.name=d.name;for(let _ in d.attributes)S.setAttribute(_,d.attributes[_]);for(let _ in d.morphAttributes)S.morphAttributes[_]=d.morphAttributes[_];d.index!==null&&S.setIndex(d.index),S.morphTargetsRelative=d.morphTargetsRelative;for(let _ of d.groups)S.addGroup(_.start,_.count,_.materialIndex);d.boundingBox!==null&&(S.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(S.boundingSphere=d.boundingSphere.clone()),S.drawRange.start=d.drawRange.start,S.drawRange.count=d.drawRange.count,S.userData=Object.assign({},d.userData),v.geometry=S}let y=l[b];S.setAttribute(b,new fr(y.array,y.itemSize,y.normalized))}fn.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},bg="glTF",uc=12,yg={JSON:1313821514,BIN:5130562},Op=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-uc,r=new DataView(e,uc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===yg.JSON){let c=new Uint8Array(e,uc+o,a);this.content=i.decode(c)}else if(l===yg.BIN){let c=uc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Gp[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Gp[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],p=Ua[h.componentType];c[f]=p.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(p){for(let x in p.attributes){let M=p.attributes[x],g=l[x];g!==void 0&&(M.normalized=g)}f(p)},a,c,jn,h)})})}},Bp=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zp=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Yh=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(i-t)/u,h=f*f,p=h*f,x=e*c,M=x-c,g=-2*p+3*h,m=p-h,T=1-g,v=m-h+f;for(let S=0;S!==a;S++){let b=o[M+S+a],y=o[M+S+l]*u,d=o[x+S+a],_=o[x+S]*u;r[S]=T*b+v*y+g*d+m*_}return r}},cS=new an,Vp=class extends Yh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return cS.fromArray(r).normalize().toArray(r),r}},Zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vg={9728:Kt,9729:In,9984:Ea,9985:qu,9986:Jl,9987:ks},Mg={33071:Gi,33648:ca,10497:zr},gp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uS={CUBICSPLINE:void 0,LINEAR:vo,STEP:yo},xp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qi})),n.DefaultMaterial}function Oo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Hs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fS(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(i){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function dS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pS(n){let e,t=n.extensions&&n.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_p(t.attributes):e=n.indices+":"+_p(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+_p(n.targets[i]);return e}function _p(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Hp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gS=new ct,Wp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new Wl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Yl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Oo(r,a,s),Hs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(yr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=gp[s.type],a=Ua[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Zt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=gp[s.type],c=Ua[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,M,g;if(p&&p!==f){let m=Math.floor(h/p),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(T);v||(M=new c(a,m*p,s.count*p/u),v=new ga(M,p/u),t.cache.add(T,v)),g=new xa(v,l,h%p/u,x)}else a===null?M=new c(s.count*l):M=new c(a,h,s.count*l),g=new Zt(M,l,x);if(s.sparse!==void 0){let m=gp.SCALAR,T=Ua[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,b=new T(o[1],v,s.sparse.count*m),y=new c(o[2],S,s.sparse.count*l);a!==null&&(g=new Zt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let d=0,_=b.length;d<_;d++){let w=b[d];if(g.setX(w,y[d*l]),l>=2&&g.setY(w,y[d*l+1]),l>=3&&g.setZ(w,y[d*l+2]),l>=4&&g.setW(w,y[d*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=vg[h.magFilter]||In,u.minFilter=vg[h.minFilter]||ks,u.wrapS=Mg[h.wrapS]||zr,u.wrapT=Mg[h.wrapT]||zr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Kt&&u.minFilter!==In,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(p,x){t.parse(h,p,x)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let p=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(p,x){let M=p;t.isImageBitmapLoader===!0&&(M=function(g){let m=new bn(g);m.needsUpdate=!0,p(m)}),t.load(yr.resolveURL(h,r.path),M,void 0,x)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Hs(h,o),h.userData.mimeType=o.mimeType||mS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new va,$n.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ya,$n.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Qn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[bt.KHR_MATERIALS_UNLIT]){let f=s[bt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new ot(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],jn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,_n)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Dn);let u=r.alphaMode||xp.OPAQUE;if(u===xp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===xp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ns&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new st(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Ns&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ns){let f=r.emissiveFactor;a.emissive=new ot().setRGB(f[0],f[1],f[2],jn)}return r.emissiveTexture!==void 0&&o!==Ns&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,_n)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Hs(f,r),t.associations.set(f,{materials:e}),r.extensions&&Oo(s,f,r),f})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Sg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=pS(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Sg(new yn,c,t),c.mode===Zi.TRIANGLE_STRIP?h=h.then(p=>mp(p,ic)):c.mode===Zi.TRIANGLE_FAN&&(h=h.then(p=>mp(p,Ca))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?hS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let p=0,x=u.length;p<x;p++){let M=u[p],g=o[p],m,T=c[p];if(g.mode===Zi.TRIANGLES||g.mode===Zi.TRIANGLE_STRIP||g.mode===Zi.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,S=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");v&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&S?new kn(M,T):new ln(M,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Zi.LINES)m=new Dl(M,T);else if(g.mode===Zi.LINE_STRIP)m=new bo(M,T);else if(g.mode===Zi.LINE_LOOP)m=new Ul(M,T);else if(g.mode===Zi.POINTS)m=new Fl(M,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&dS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Hs(m,r),g.extensions&&Oo(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let p=0,x=f.length;p<x;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Oo(s,f[0],r),f[0];let h=new Cn;r.extensions&&Oo(s,h,r),t.associations.set(h,{meshes:e});for(let p=0,x=f.length;p<x;p++)h.add(f[p]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new On(Lh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ei(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Hs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new ct;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ai(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let p=s.channels[f],x=s.samplers[p.sampler],M=p.target,g=M.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,T=s.parameters!==void 0?s.parameters[x.output]:x.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",T)),c.push(x),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],p=f[1],x=f[2],M=f[3],g=f[4],m=[];for(let v=0,S=h.length;v<S;v++){let b=h[v],y=p[v],d=x[v],_=M[v],w=g[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let A=i._createAnimationTracks(b,y,d,_,w);if(A)for(let R=0;R<A.length;R++)m.push(A[R])}let T=new Hl(r,void 0,m);return Hs(T,s),T})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,gS)});for(let p=0,x=f.length;p<x;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,x=f[0];u.pivot=new $().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new hi:c.length>1?u=new Cn:c.length===1?u=c[0]:u=new fn,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Hs(u,r),r.extensions&&Oo(i,u,r),r.matrix!==void 0){let f=new ct;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Cn;i.name&&(r.name=s.createUniqueName(i.name)),Hs(r,i),i.extensions&&Oo(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(xg(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,p]of s.associations)(h instanceof $n||h instanceof bn)&&f.set(h,p);return u.traverse(h=>{let p=s.associations.get(h);p!=null&&f.set(h,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Yr[r.path]===Yr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Yr[r.path]){case Yr.weights:u=gr;break;case Yr.rotation:u=xr;break;case Yr.translation:case Yr.scale:u=Hr;break;default:i.itemSize===1?u=gr:u=Hr;break}let f=s.interpolation!==void 0?uS[s.interpolation]:vo,h=this._getArrayFromAccessor(i);for(let p=0,x=l.length;p<x;p++){let M=new u(l[p]+"."+Yr[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Hp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof xr?Vp:Yh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xS(n,e,t){let i=e.attributes,s=new Ti;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new $(l[0],l[1],l[2]),new $(c[0],c[1],c[2])),a.normalized){let u=Hp(Ua[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new $,l=new $;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],p=h.min,x=h.max;if(p!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),h.normalized){let M=Hp(Ua[h.componentType]);l.multiplyScalar(M)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new ui;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Sg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Gp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return St.workingColorSpace!==jn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Hs(n,e),xS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fS(n,e.targets,t):n})}var{sin:Wt,cos:Zh,max:Zr,min:Jh,abs:qp,hypot:Yp,PI:Xs}=Math,Ki=(n=0,e=0,t=0)=>new $(n,e,t),Fa=n=>Jh(1,Zr(0,n)),wt=n=>Fa(n)**2*(3-2*Fa(n)),Ag=[],_S=new Ws;async function Eg(n){let e=[2,5,0,3,4,6,1,14];async function t(){for(;e.length;){let i=e.shift(),s=await _S.loadAsync(li[i]+".glb");Ag[i]=yS(s.scene.children[0],i),n()}}await Promise.all([t(),t(),t()])}var wg=[[[.33,.45,.123,1.22,.075,1.04],[.07,.46,.111,.53,.08,1.3],[-.19,.46,.11,-1.06,.062,1.29]],[[.68,.31,.15,1.12,.035,.86],[.32,.31,.15,.165,.04,.98],[.01,.35,.16,-.68,.052,.79]],[[.11,.58,.1,.92,.04,1.31],[-.15,.5,.1,-1.43,.04,1.25]],[[.41,.44,.37,1.37,.03,1.24],[-.02,.47,.37,.49,.045,1.44],[-.89,.44,.39,-1.7,.17,1.47]],[[.21,.46,.37,.91,.033,1.14],[-.19,.4,.36,-.76,.026,1.15],[-.75,.42,.31,-1.76,.07,.92]],[[.59,.52,.23,1.26,.08,1.06],[.23,.51,.22,.46,.07,1.32],[-.05,.48,.18,-.58,.05,1.24]],[[.51,.58,.3,2.03,.038,.98],[.31,.59,.36,1.18,.29,1.83],[.03,.6,.365,-1.1,.31,1.78],[-.19,.59,.39,-2.04,.033,.96]]];function yS(n,e){let t=e===14,i=t?4:e,s=n.geometry,r=n.material,o=s.attributes.position,a=[],l=[],c=[];r.roughness=[.31,.32,.41,.24,.23,.33,.77][i],r.metalness=i===6?.02:.11,r.map.anisotropy=4,t&&(r.roughness=.29,r.metalness=.12);let u=(...b)=>a.push(Ki(...b))-1,f=u(),h=u(i===5?-.21:0,.52,0),p=u(-1.06,.55,0),x=u(t?.3:i===2?1.01:.49,.5,0);for(let b of[-1,1]){for(let[d,[_,w,A,R,P,C]]of wg[i].entries()){let L=u(_,w,A*b),U=u((R+_)*.5,w+(i===6?.36:.124),(C+A)*.5*b);c.push({s:b,j:d,hip:L,knee:U,foot:Ki(R,P,C*b)})}let y=t?[.762,.504,.273]:[[1.09,.46,.09],[-1.34,.32,.165],[1.14,1.06,.06],[.63,.45,.14],[.782,.486,.26],[.09,.64,.242],[.68,.55,.15]][i];l.push({s:b,arm:u(y[0],y[1],y[2]*b),grip:u(i===2?1.731:.77,i===2?.73:.55,b*(i===2?.24:.162)),antenna:t?u(.728,.47,b*.406):i===2?u(1.49,1.39,-.21+.058*b):u(1.03,.56,.122*b)})}let M=new Uint16Array(o.count*4),g=new Float32Array(o.count*4);for(let b=0;b<o.count;b++){let y=o.getX(b),d=o.getY(b),_=o.getZ(b),w=qp(_),A=_>0?1:0,R=l[A],P=b*4,C=(X,q=1,ae=f)=>{M[P]=X,g[P]=q,M[P+1]=ae,g[P+1]=1-q};C(f);let L=-1,U=0;if(t){if(b<2535)continue;if(b<6135){C(x);continue}if(b<7069){C(R.antenna);continue}if(b>=13202){C(R.arm);continue}L=b<9129?0:b<11139?1:2,U=wt((w-.17)/.21)}else if(i===0){if(y>.91&&d>.19&&(d>.68||w>.296)){C(R.antenna,wt((y-.91)/.21),x);continue}if(y>.6&&w<.29){C(x,wt((y-.6)/.2));continue}if(y<-.45&&w<.38){C(h,wt((-y-.45)/.29));continue}L=y<-.03?2:y<.18+.405*w?1:0,U=wt((w-.153)/.132)}else if(i===1){if(y<-1.26){C(R.arm,wt((-y-1.26)/.22),h);continue}if(y<-.22&&w<.328){C(h,wt((-y-.22)/.51));continue}if(y>1.24){C(R.antenna,wt((y-1.24)/.16));continue}L=y<.03?2:y<.52+.061*w?1:0,U=wt((w-.2)/.17)}else if(i===2){if(d>1.394){C(x);continue}if(y>.99&&d<1.122){let X=wt((1.106-d)/.23);y>1.64||y>1.52&&d<.51?C(R.grip,wt((y-1.64)/.169),R.arm):C(R.arm,X,x);continue}if(y>.313&&w<.245){C(x,wt((y-.313)/.77));continue}L=y<0?1:0,U=wt((w-.118)/.16)}else if(i===3){if(y>.53&&w<.44){C(x,wt((y-.53)/.27));continue}L=y<-.378?2:y<.236+.274*w?1:0,U=wt((w-.416)/.24)*wt((.84-d)/.22)}else if(i===4){if(y>.695&&w<.663){C(R.arm,wt((y-.691)/.22));continue}if(y>.686&&w<.925){C(R.antenna);continue}L=y<-.67?2:y<0?1:0,U=wt((w-.37)/.193)}else if(i===5){if(y<.2&&w>.22-y*.2&&d>.52-.18*y*.31||_>0&&y>.12&&y<1.51&&w>.29+y*.38&&d>.41){C(R.arm,wt((w-.19)/.18));continue}if(y<-.28&&w<.508){y<-.97?C(p,wt((-y-.97)/.34),h):C(h,wt((-y-.28)/.217));continue}if(y>1.1&&d>.63){C(R.antenna,wt((y-1.08)/.39));continue}L=y<.04?2:y<.57?1:0,U=wt((w-.23)/.22)}else{if(y>.61&&w<.429){C(R.arm,wt((y-.61)/.32));continue}if(y<-.41&&w<.532){C(h,wt((-y-.41)/.43));continue}L=y>.199+w*.88?0:y>.147?1:y>.064-w*.906?2:3,U=wt((w-.36)/.24)}let k=c[L+A*wg[i].length],F=a[k.hip],B=a[k.knee],O=wt((Yp(w-qp(F.z),y-F.x)/Yp(B.z-F.z,B.x-F.x)-.64)/.77);M[P]=k.hip,M[P+1]=k.knee,g[P]=U*(1-O),g[P+1]=U*O,g[P+2]=1-U}let m=new Map,T=Array.from({length:o.count},()=>new Set),v=s.index.array;for(let b=0;b<o.count;b++){let y=[o.getX(b),o.getY(b),o.getZ(b)].join(",");m.has(y)?T[b]=T[m.get(y)]:m.set(y,b)}for(let b=0;b<v.length;b+=3)for(let y=0;y<3;y++){let d=v[b+y],_=v[b+(y+1)%3];T[d].add(_),T[_].add(d)}let S=new Float32Array(a.length);for(let b=0;b<3;b++){let y=g.slice(),d=M.slice();for(let _=0;_<o.count;_++){if(!T[_].size)continue;S.fill(0);for(let A of T[_])for(let R=A*4;R<A*4+4;R++)S[d[R]]+=y[R];for(let A=_*4;A<_*4+4;A++)S[d[A]]+=y[A]*T[_].size*.68;let w=0;for(let A=_*4;A<_*4+4;A++){let R=0;for(let P=1;P<S.length;P++)S[P]>S[R]&&(R=P);M[A]=R,g[A]=S[R],w+=g[A],S[R]=0}for(let A=_*4;A<_*4+4;A++)g[A]/=w}}return s.setAttribute("skinIndex",new qn(M,4)),s.setAttribute("skinWeight",new Nt(g,4)),{geo:s,mat:r,pivots:a,legs:c,body:f,abd:h,head:x,tip:p,ext:l}}var Tg=n=>Jh(.105,Zr(-.067,.131-.15*n)),Xp=new Map;function Kh(n,e,t,i,s){let r=e*10+t;if(!Xp.has(r)){let a=new Gr(i.map(u=>Ki(...u))),l=new wo(a,12,s,8,!1),c=l.attributes.position;for(let u=0;u<c.count;u++){let f=Math.floor(u/9)/12,h=a.getPointAt(f),p=Ki().fromBufferAttribute(c,u);p.lerp(h,f*f),c.setXYZ(u,...p.toArray())}l.computeVertexNormals(),Xp.set(r,new ln(l,new Qn({roughness:.25,color:e===5?7287313:3281928})))}let o=Xp.get(r).clone();return n.add(o),o}function Oa(n,e=Ag[n]){let t=n===14,i=t?4:n,{geo:s,mat:r,pivots:o,legs:a,body:l,head:c,abd:u,tip:f,ext:h}=e,p=new Cn,x=new kn(s,r),M=o.map(L=>{let U=new hi;return U.position.copy(L),x.add(U),U});x.frustumCulled=!1,p.add(x),x.updateMatrixWorld(!0);let g=new Ai(M);x.bind(g);let m=.145,T=-1/0,v=a.map(()=>({start:-1,first:!0}));i===5&&Kh(M[f],5,0,[[-.56,.045,0],[-.78,.021,0],[-1.08,-.099,0]],.041);for(let{s:L,arm:U,antenna:k}of h)i===2&&Kh(M[k],2,L,[[0,0,0],[.13,.19,.05*L],[.35,.34,.14*L],[.68,.45,.29*L]],.014),i===0&&Kh(M[U],0,L,[[0,.02,0],[.18,-.036,L*.073],[.31,-.063,-L*.068]],.067),i===6&&Kh(M[U],6,L,[[.146,.017,0],[.319,-.108,L*.023],[.25,-.388,-L*.083]],.083);let S=(L,U=l)=>{let k=M[L],F=M[U];return k.position.subVectors(o[L],o[U]).applyQuaternion(F.quaternion).add(F.position),k.rotation.copy(F.rotation),k},b=a.map(({hip:L,knee:U,foot:k})=>{let F=Ki().subVectors(o[U],o[L]),B=Ki().subVectors(k,o[U]),O=F.length(),X=B.length(),q=Ki().addVectors(F,B).normalize(),ae=F.clone().addScaledVector(q,-F.dot(q)).normalize();return{a:O,b:X,pole:ae,A:F.normalize(),B:B.normalize()}}),y=Ki(),d=Ki(),_=Ki(),w=Ki(),A=Ki(),R=new an;function P(L,U,k,F,B,O,X){let q=b[L];y.copy(F),y.x+=B,y.y+=O,y.z+=X,y.sub(U.position);let ae=Zr(qp(q.a-q.b)+.001,Jh(q.a+q.b-3e-4,y.length()));y.normalize(),d.copy(q.pole).applyQuaternion(U.quaternion),d.addScaledVector(y,-y.dot(d)).normalize();let ce=(ae*ae+q.a*q.a-q.b*q.b)/(2*ae);_.copy(y).multiplyScalar(ce).addScaledVector(d,Math.sqrt(Zr(0,q.a*q.a-ce*ce))),A.copy(q.A).applyQuaternion(U.quaternion),R.setFromUnitVectors(A,w.copy(_).normalize()),U.quaternion.premultiply(R),k.position.copy(U.position).add(_),A.copy(q.B).applyQuaternion(U.quaternion),w.copy(y).multiplyScalar(ae).sub(_).normalize(),k.quaternion.copy(U.quaternion).premultiply(R.setFromUnitVectors(A,w))}function C(L,U){let k=L.a,F=L.step,B=Fa(L.speed/40),O=L.wind||0,X=L.atk||0,q=M[l],ae=(L.hit||0)*4,ce=e.prize!=null&&L.prizePose!==void 0,W=ce?L.prizePose:null;W&&(T=U);let he=ce?wt((U-T)/.144):1,oe=!!L.special,xe=oe&&!L.lock&&L.act!=null,ve=xe?Fa(L.act):0,Se=(ee,se)=>wt((ve-ee)/(se-ee)),K=(ee,se,Ee,Te)=>xe?Se(ee,se)*(1-Se(Ee,Te)):0,V=L.style||0,ne=V===1,we=V===2&&!oe,Me=V===3,re=L.side||(L.id%2===0?-1:1),ge=oe?0:L.beat||0,Ce=!L.lock&&we?Wt(Xs*wt((1-X)/.372)):0,ke=L.lock?0:Wt(Xs*wt((1-X)/.61)),We=ne?re*(O-.22*X-.74*ke):0,at=xe?1-Se(i===5?.53:i===3?.42:t?.57:.728,i===5?.817:i===3?.71:t?.85:.92):0,Ue=xe?at:X*(2-X),Be=Ue*(1-.49*Ce)+.18*ge,Ye=K(.01,.23,.65,.92),H=Wt(Xs*ve*11)*K(.065,.18,.63,.81),$e=K(.21,.56,.615,.876),Ve=K(.051,.251,.305,.474),Oe=K(.216,.44,.482,.835),ue=K(.381,.583,.68,.915),ze=K(.031,.143,.626,.764),Pe=K(.685,.813,.872,1),Ie=Zr(Ue,ge)*(1-.71*Ce),N=L.lock?Wt(Xs*X):0,E=[.29,-.24,.16,.16,.16,-.37,.53][i]*Be-O*.119,Z=.019*B*Zh(F*2)+.012*Wt(U*5),ye=.022*Wt(F)*B,te=[-.13,.055,-.127,.46,.093,.25,-.235][i]*Be,be=.034*Wt(F)*B+ae*.12,z=.02*B*Wt(F);!t&&i!==6&&(z+=.29*We,ye-=.11*We,be+=.14*We,we&&(E+=(i===1||i===5?-1:1)*(.17*ge-.11*Ce),te+=.095*(Ce-ge))),xe&&(i===0&&(E-=.374*Ye+.06*H,te+=.26*Ye,be+=.108*H,ye+=.08*H),i===1&&(te-=.128*$e,Z+=.21*$e,be-=re*.18*$e,ye-=re*.21*$e),i===2&&(E-=.28*Ye,te+=.222*Ye,be+=re*.124*H,Z+=.071*Ye),i===4&&!t&&(z+=re*.22*H,be+=.23*$e,te+=.165*$e),i===5&&(be+=.52*re*ue,te+=.17*ue,Z+=.175*ue,ye+=.224*re*ue)),i===3&&(te-=.235*O-.109*ge,be+=re*(ne?.47:.18)*Be,Z+=.312*Be+.094*O+.115*ge),oe&&i===3&&(te-=.46*Be,Z-=.312*Be,be-=.18*re*Be,te+=.688*Oe-.117*Ve,Z+=.472*Oe+.049*Ve,be+=.17*re*Oe,E-=.114*Oe);let Y=i===6?(Me?.72:ne?.19:we?.32:.48)*O:0;i===6&&(E+=.151*ge-.115*Ce-.122*Y,Z+=Y*.76+N*(Me?.39:.26)+.14*Ce+.084*Be,te+=Y+.24*Ce-.062*ge,be+=.181*We+re*.156*(ge-Ce),z+=.39*We+re*.212*(ge-Ce),ye-=.266*We,xe&&(E-=.092*ze+.195*Pe,Z+=.058*ze+.186*Pe,be+=.077*H,te+=.059*ze+.254*Pe,z-=re*.092*H,ye+=.054*H)),i===5&&(E-=.107*O,Z+=.36*O+.38*Be+.2*Ce,te+=.068*Zh(13*U));let G=t&&!L.lock?Fa((1-X)*.53):0,ie=oe&&t?K(.027,.215,.583,.859):t&&!L.lock?wt(G/.13)*(1-wt((G-.165)/.31)):0;t?(E=.173*Be-(Me?.21:.11)*O-.066*ie+.112*ge,Z+=(Me?.209:.082)*ie-.041*O+.068*ge+.065*Ce,be+=re*(ne?.31:.09)*ie+.12*We,te=-(Me?.102:.072)*O-.026*Be+(Me?.315:ne?.102:.194)*ie+.121*ge,z+=re*(ne?-.194:-.047)*ie+.253*We,ye-=.104*We,xe&&(be+=re*(-.179*Ve+.218*ue),z+=re*(.239*Ve-.153*ue),te-=.196*ie+.113*ue,ye+=re*(.096*Ve-.118*ue))):i===4&&(Z+=.13*Ie,be+=.146*Ie*Wt(U*26),z+=.14*Ie*Wt(U*29)),W?(q.position.set(W.x,W.y,W.z),q.rotation.set(W.roll,W.yaw,W.nod)):(q.position.set(E,Z*he-.08*ae,ye),q.rotation.set(be,z,te));let me=S(u),D=S(c);if(W){let ee=e.prize===7?.29:e.prize===8?.25:0;D.rotateX(W.cant).rotateY(W.steer).rotateZ(W.neck+ee*W.clamp)}else t&&(D.rotation.z+=-.069*O+.151*ie+.022*he*Wt(2.8*U)*(1-Be-O),D.rotation.y-=re*(ne?.136:.059)*ie-.099*We,D.rotation.z+=.091*ge-.037*Ce,xe&&(D.rotation.y+=re*(.096*Ve-.155*ue),D.rotation.z-=.079*ie));i===1&&(me.rotation.z-=.49*O+.18*Be,me.rotation.y+=.19*Wt(U*4)*(1-Be)-.26*We,me.rotation.z-=.15*ge+.312*$e,me.rotation.y+=re*(.41*Ve-.33*ue)),i===5?(me.rotation.z+=.22*O+.17*Be-.19*Ce,me.rotation.y-=.35*We,S(f,u).rotation.z+=.26*Be+.15*ge+.263*ue-.137*Ve):S(f,u),!W&&i===3&&(D.rotation.z+=(oe?.133*Oe-.094*Ve:.12*X)-.14*O+.11*ge-.14*Ce),i===6&&(me.rotation.z-=.34*Y+.113*Be,me.rotation.y-=.28*We+.213*H,me.rotation.z+=.135*ze-.147*Pe),i===2&&(D.rotation.z+=.18*O-.068*Be),i===0&&(D.rotation.z+=O*.114-.077*Be,me.rotation.y+=.118*Wt(F)-.26*We,D.rotation.y+=.16*We);for(let{s:ee,arm:se,grip:Ee,antenna:Te}of h){if(ce){let Re=S(se,c),Ae=S(Te,c),De=W?.brace||0;if(t){let lt=W?Zr(-.45,Jh(.24,W.jaw+ee*W.bias)):-.057+.015*he*Wt(3.7*U);Re.rotateY(ee*lt)}S(Ee,se),Ae.rotateY(ee*(.086*Wt(U*6+ee)-.13*De)),Ae.rotateX(-ee*(.06+.36*De)),Ae.rotateZ(.047*Wt(U*7-ee));continue}let le=S(se,t?c:i===1?u:i===0||i===2?c:l),Le=S(Te,c);if(Le.rotation.y+=ee*(.145*Wt(U*8+ee)+.099*O),Le.rotation.z+=.13*Wt(U*6+ee),i===0&&(le.rotation.y+=ee*(.37*Ie-.56*O+.077*Ye+.046*H)),i===1&&(le.rotation.y+=ee*(.34*O-.39*Ie-.202*$e)),i===2){let Re=ee===re,Ae=(L.lock||xe?Be:X*X)*(ne&&!Re?.32:we&&!Re?.22:1)+ge*(Re?.08:.83);ne&&(le.rotation.y+=Re?.34*We:-.11*We),le.rotation.z+=.44*Ae-.38*O,le.rotation.y+=ee*(.145*Ie-.31*O);let De=S(Ee,se);if(De.rotation.z+=L.lock?1.04*Wt(Xs*Be)-.75*Be**4:-.75*Be,xe){let lt=Re?K(.047,.267,.646,.873):K(.283,.475,.711,.93),Qe=Re?0:K(.028,.146,.245,.365);le.rotation.z-=.68*lt-.232*Qe,le.rotation.y+=ee*(.142*lt-.246*Qe);let jt=De.rotation.z;S(Ee,se),De.rotation.z=jt-.544*lt+1.068*Qe}}if(t){let Re=-.057+.015*Wt(3.7*U);L.lock&&(m=L.lock.r?Tg(L.lock.r/L.r):.145),L.held&&(m=Tg(L.held.r/L.r));let Ae=m,De=L.lock?-.35+(Ae+.35)*wt((X-.19)/.81):Re+(Ae-Re)*(1-wt((G-.105)/.176))-.12*ie*wt((G-.12)/.065),lt=xe?Re+(Ae-Re)*(1-Se(.523,.608))-.335*K(.521,.62,.692,.927):L.lock?Re+(De-Re)*wt((O+X)*1.3):De,Qe=Me?.175:ne&&ee===re?.15:0;le.rotateY(ee*(lt-Qe*O-.318*Ce+.201*ge)),le.rotateZ(.024*ie),Le.rotateX(-ee*.44*O)}else i===4&&(le.rotation.y+=ee*(.42*Ie-.44*O+.118*$e),le.rotation.z+=.085*Ie+.047*H);i===5&&(le.rotation.x+=ee*(.07+.405*Wt(94*U)),le.rotation.y+=ee*.18*Wt(94*U+.6)),i===6&&(le.rotation.y+=ee*(.198*Ie-.47*O-.34*Ce)+We*.125,le.rotation.z+=.246*O-.187*Ie+.24*Ce-.087*ge+.125*H+.251*Pe)}let J=Zh(k),de=Wt(k);a.forEach(({s:ee,j:se,hip:Ee,knee:Te,foot:le},Le)=>{let Re=S(Ee),Ae=M[Te],De=v[Le],lt=L.x+L.r*(J*le.x-de*le.z),Qe=L.y+L.r*(de*le.x+J*le.z),jt=Yp(De.x-lt,De.z-Qe)/L.r;(De.first||jt>1.07)&&(De.x=lt,De.z=Qe,De.first=!1,De.start=-1),De.start<0&&(jt>.083&&Wt(F+Xs*se+ee*Xs*.5)>.03||jt>.42)&&(De.start=U,De.ox=De.x,De.oz=De.z,De.tx=lt+J*L.r*B*.184*(i===1?-1:1),De.tz=Qe+de*L.r*B*.184*(i===1?-1:1));let $t=De.start<0?1:Fa((U-De.start)/.118);De.start>=0&&(De.x=De.ox+(De.tx-De.ox)*wt($t),De.z=De.oz+(De.tz-De.oz)*wt($t),$t>=1&&(De.start=-1));let Tn=(De.x-L.x)/L.r,Xt=(De.z-L.y)/L.r,Lt=.159*Wt($t*Xs)+(L.up?.205:0),nt=Tn*J+Xt*de-le.x,Rt=Xt*J-Tn*de-le.z;if(W){let yt=W.brace,qt=ee*W.roll;se===0?(Lt+=Zr(0,W.lift*(1-qt*.8)),nt+=W.reach,Rt+=ee*.048*yt-.14*W.steer):se===1?(Rt+=ee*.074*yt,nt-=.039*yt):(Rt+=ee*.055*yt,nt-=.096*yt),P(Le,Re,Ae,le,nt,Lt,Rt);return}if(t&&(se===0?(Lt+=(Me?.66:.176)*ie+.135*N+.096*ge,nt+=.14*Be-.123*O,Rt+=ee*.12*O-.12*We):se===2&&(nt-=.106*O,Rt+=ee*.092*O)),i===6&&se<2){let yt=ee===re,qt=ne?yt?1.32:.43:Me?1.64:we?yt?1.04:.78:1,Ct=we?(yt?.16:.71)*Ce:0;Lt+=O*(se?.64:1.18)*qt+.316*N+Ct,nt+=.51*Be-(se?.24:.53)*O*qt-.19*Ct,Rt+=ee*((se?.07:.21)*O-.29*Be)+We*(yt?-.54:-.25),Me&&(Rt+=ee*(se?.231:-.11)*O,nt-=.26*O),we&&(nt+=.286*(yt?Ue-ge:ge-Ue),Rt+=re*.198*(ge-Ce))}if(i===6&&se>=2){let yt=(se===3?.51:.39)*Ue+.252*ge-.112*Ce;nt+=yt,Rt+=ee*(.061*O-.093*Ue),Lt+=N*(se===3?.183:.248)+.056*ke}if(xe&&t){let yt=ee===re,qt=yt?K(.174,.347,.479,.671):K(.321,.476,.598,.811);Rt+=re*(se===2?-.5:se===0?.42:.14)*qt,nt-=ee*re*.248*qt,Lt+=(se===0?.233:.145)*qt}if(xe&&i===6){let yt=ee===re;if(se<2){let qt=K(yt?.004:.045,yt?.132:.19,.684,.852);Lt+=(se===0?.324:.16)*qt+.44*Pe,Rt-=ee*(se===0?.39:.883)*qt,nt-=(se===0?.588:.25)*qt+.36*Pe}else{let qt=2*Xs*(ve*4.55+(yt?0:.5)),Ct=.5+.5*Wt(qt);Lt+=ze*(se===3?.56:.223)*Ct,nt+=ze*(se===3?.42:.214)*Zh(qt),Rt-=ee*ze*(se===3?.438:.385)*Ct,Lt+=.112*Pe}}if(xe&&i===3&&se===0&&(Lt+=.78*Oe,nt-=.284*Oe),xe&&i===0&&(nt-=.213*Ye,Lt+=.137*Zr(0,Wt(Xs*ve*9+3*se+ee*1.5))*Ye),i===6||t||ce){P(Le,Re,Ae,le,nt,Lt,Rt);return}if(i===5){Re.rotation.x+=ee*.06*Wt(U*14+Le),S(Te,Ee);return}Re.rotation.y+=-ee*nt*.56,Re.rotation.x-=ee*Lt*.29,Ae.rotation.set(-ee*Lt*.26,-ee*nt*.31,0),Ae.position.subVectors(o[Te],le).applyQuaternion(Ae.quaternion).add(le),Ae.position.x+=nt,Ae.position.z+=Rt,Ae.position.y+=Lt})}return{root:p,pose:C,dispose(){g.dispose()}}}var Rg=n=>Math.min(1,Math.max(0,n)),nn=n=>Rg(n)**2*(3-2*Rg(n)),ko=[],Cg=[[1.23,.53,1.08,1.02,-.41,1.26,-1.55,1.02,.42],[1.06,.49,.87,1.14,-.55,1.25,-1.66,.85,.41],[1.03,.5,1.11,1.14,-.41,1.25,-1.46,.98,.45],[.68,.44,.79,1.09,-.59,1.3,-1.37,1.06,.35],[1.18,.54,.81,1.22,-.65,1.37,-1.59,1.11,.46],[.6,.54,1.04,1.23,-.31,1.31,-1.41,.66,.5],[.62,.54,1.25,1.12,-.19,1.43,-1.4,.87,.51],[.58,.48,1.11,1.11,-.18,1.24,-1.51,.7,.44],[.69,.39,1.4,.98,.08,1.22,-1.29,.64,.36],[.56,.58,1.13,1.16,-.34,1.42,-1.6,.67,.59]];function vS(n,{geo:e,head:t,body:i,ext:s,legs:r,pivots:o},a){if(n===1)return e;let l=new yn,c=e.attributes.position,u=e.attributes.skinIndex.clone(),f=e.attributes.skinWeight.clone();l.index=e.index,l.attributes={...e.attributes,skinIndex:u,skinWeight:f};let[h,,,,,,,,p]=Cg[n],x=[.43,0,.08,-.07,-.04,.6,.37,.48,.45,.3][n],M=[-.69,0,-.72,-.62,-.82,-.2,-.3,-.31,-.08,-.32][n],g=new Int8Array(c.count).fill(-1);for(let v=0;v<c.count;v++)c.getY(v)<.66&&Math.abs(c.getZ(v))>p+.08&&(g[v]=-2);for(let v=0;v<c.count;v++){if(g[v]!==-2)continue;let S=[v];g[v]=-1;let b=0;for(let d of S){b+=c.getX(d);for(let _ of a[d])g[_]===-2&&(g[_]=-1,S.push(_))}b/=S.length;let y=b>x?0:b>M?1:2;for(let d of S)g[d]=y}let m=new Uint8Array(c.count),T=[];if(n<5||n===6){let v=[1.16,0,.94,.68,1.02,0,.96][n];for(let S=0;S<c.count;S++)c.getX(S)>(n===6?2.1:1.8)&&T.push(S);for(;T.length;){let S=T.pop();if(!(m[S]||c.getX(S)<v||c.getY(S)<.38)){m[S]=1;for(let b of a[S])m[b]||T.push(b)}}}for(let v=0;v<c.count;v++){let S=c.getX(v),b=c.getY(v),y=c.getZ(v),d=Math.abs(y),_=y>0?1:0;if(S<.42&&g[v]===-1)continue;if(n<5&&m[v]){let k=nn((S-h+.08)/.2);u.setXYZW(v,s[_].arm,t,0,0),f.setXYZW(v,k,1-k,0,0);continue}let w=r[3*_+Math.max(0,g[v])],A=o[w.hip],R=o[w.knee],P=nn((d-p-.04)/.16)*nn((.66-b)/.13)*nn((.66-b+Math.max(0,d-p-.15))/.31),C=nn((Math.hypot(d-Math.abs(A.z),S-A.x)/Math.hypot(R.z-A.z,R.x-A.x)-.56)/.91),L=0,U=i;n<5?(L=nn((S-h+.5)/.31),S>h-.32&&b>.49&&d>.46&&(U=s[_].antenna,L=1-nn((d-.46)/.18)*nn((S-h+.32)/.18)*nn((b-.49)/.14))):n===5?L=nn((S-.57)/.35)*(1-nn((d-.17)/.29)):n===6?L=m[v]?1:nn((S-.54)/.44)*(1-nn((b-.61)/.19)):n===7||n===8?L=nn((S-h+.43)/.33)*(1-nn((b-.7)/.165)):L=nn((S-.82)/.39)*(1-nn((d-.35)/.2)),u.setXYZW(v,w.hip,w.knee,t,U),f.setXYZW(v,P*(1-C),P*C,(1-P)*L,(1-P)*(1-L))}return Ig(a,o.length,u.array,f.array),l}function Ig(n,e,t,i){let s=new Float32Array(e);for(let r=0;r<2;r++){let o=t.slice(),a=i.slice();for(let l=0;l<n.length;l++){s.fill(0);for(let u of n[l])for(let f=u*4;f<u*4+4;f++)s[o[f]]+=a[f];for(let u=l*4;u<l*4+4;u++)s[o[u]]+=a[u]*(n[l].length+1);let c=0;for(let u=l*4;u<l*4+4;u++){let f=0;for(let h=1;h<s.length;h++)s[h]>s[f]&&(f=h);t[u]=f,i[u]=s[f],c+=s[f],s[f]=0}for(let u=l*4;u<l*4+4;u++)i[u]/=c}}}function MS(n,e){let t=e.geometry,i=e.material,s=t.attributes.position,r=n<5,[o,a,l,c,u,f,h,p,x]=Cg[n],M=[],g=[],m=[],T=(...k)=>new $(...k),v=(...k)=>M.push(T(...k))-1,S=v(),b=v(-.41,.5,0),y=v(-1.14,.42,0),d=v(o-(r?.43:.33),.57,0),_=r?[.53,.38,.32,.26,.3][n]:.47;for(let k of[-1,1]){for(let[F,[B,O,X]]of[[_,l,c],[-.19,u,f],[-.63,h,p]].entries()){let q=v(B,.4,k*x*.71),ae=v(B*.59+O*.41,.51,k*(x*.54+X*.47));g.push({s:k,j:F,hip:q,knee:ae,foot:T(O,.04,X*k)})}m.push({s:k,arm:v(o,.57,k*.315),grip:v(o+.36,.52,k*.32),antenna:v(o-.133,.49,k*.41)})}let w=new Uint16Array(4*s.count),A=new Float32Array(4*s.count),R=new Float32Array(2*s.count),P=[.42,.22,.36,.45,.62,.48,.39,.38,.54,.11][n];for(let k=0;k<s.count;k++){let F=s.getX(k),B=s.getY(k),O=s.getZ(k),X=Math.abs(O),q=O>0?1:0,ae=q*3,ce=F>o-.08&&(r?X<.8+(F-o)*.51:X<.5+(F-o)*.38||B>.68),W=x+.1+.07*nn((-F+.22)/.21),he=ce?0:nn((X-W+.09)/.235)*nn((.74-B)/.29),oe=P*(.48+.52*nn((B-.26)/.37))*(1-.76*he);R[k*2]=oe,R[k*2+1]=n===4?1.31:n===9?.66:1.13;let xe=k*4,ve=F>.108+(X-.61)*.226?0:F<-.37-(X-.5)*.7?2:1,Se=g[ae+ve],K=M[Se.hip],V=M[Se.knee],ne=Math.hypot(X-Math.abs(K.z),F-K.x)/Math.hypot(V.z-K.z,V.x-K.x),we=nn((ne-.56)/.91);w[xe]=Se.hip,w[xe+1]=Se.knee,A[xe]=he*(1-we),A[xe+1]=he*we;let Me=nn((F-(o-(r?.5:.56)))/.31),re=r?nn((F-o+.094)/.218):0;re>0?(w[xe+2]=m[q].arm,A[xe+2]=(1-he)*re,w[xe+3]=d,A[xe+3]=(1-he)*(1-re)):(w[xe+2]=d,A[xe+2]=(1-he)*Me,w[xe+3]=S,A[xe+3]=(1-he)*(1-Me))}let C=[],L=new Map,U=t.index.array;for(let k=0;k<s.count;k++){let F=[s.getX(k),s.getY(k),s.getZ(k)].join(",");L.has(F)||L.set(F,[]),C.push(L.get(F))}for(let k=0;k<U.length;k+=3)for(let F=0;F<3;F++)C[U[k+F]].push(U[k+(F+1)%3],U[k+(F+2)%3]);Ig(C,M.length,w,A),t.setAttribute("kodokuShell",new Zt(R,2)),t.setAttribute("skinIndex",new Zt(w,4)),t.setAttribute("skinWeight",new Zt(A,4)),i.roughness=n===9?.69:n===4?.19:.29,i.metalness=n===9?.025:.13,i.map.anisotropy=4,i.color.multiplyScalar([.91,1.29,1.08,1.65,1.28,1.46,1.15,1.12,1.36,1.17][n]),ko[n]={geo:t,mat:i,pivots:M,legs:g,body:S,abd:b,head:d,tip:y,ext:m},n===1&&(ko[n].details=mg(ko[n],C)),n===9&&(ko[n].details=dg(t,i)),ko[n].attackGeo=vS(n,ko[n],C)}async function Pg(n){let e=new Ws,t=0;await Promise.all([0,1,2].map(async()=>{for(;t<10;){let i=t++,s=await e.loadAsync("lot/"+i+".glb?v=17");MS(i,s.scene.children[0]),n()}}))}function ka(n,e=!1){let t=ko[n],i=t.mat.clone();qr(i,!0),i.userData.prizeIndex=n;let s=Oa(n<5?14:3,{...t,mat:i,prize:n}),r=n===1?gg(s.root.children[0],t.details,e):n===9?Hh(s.root.children[0],t.details,e):null,o=s.pose,a=s.dispose;return s.pose=(l,c)=>{s.root.children[0].geometry=l.prizePose===void 0?t.geo:t.attackGeo,o(l,c),i.userData.shellSweep.value=.099*Math.sin(c*2.12+n)+.093*(l.atk||0)},s.dispose=()=>{r?.dispose(),i.dispose(),a()},s}var hc=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+n+'"/></svg>',SS=hc("M5 5l14 14M5 19L19 5"),bS=hc("M6 9l6 6 6-6"),wS=hc("M4 12l5 5L20 6"),TS=hc("M6 4v16l13-8z"),AS=hc("M3 5h2q3 0 7 7t7 7h2m-4-4 4 4-4 4M3 19h2q2 0 4.1-3.1M15 7q2.1-2 4-2h2m-4-4 4 4-4 4"),jh=n=>'<img src="'+n+'" alt="" draggable="false">',ES=()=>'<span class="lotPair" aria-hidden="true">'+jh("lot/pack.webp")+"</span>";function Lg({draw:n,watch:e,moves:t,notice:i=()=>{}}){let s=document.querySelector("main"),r=document.getElementById("deck"),o=r.children[12],a=o.querySelector("img").getAttribute("src"),l=o.getAttribute("aria-label")||"\u6BD2\u86C7\u3092\u53EC\u559A",c=document.createElement("div");c.id="offerBar",c.innerHTML='<button id="lotDraw" type="button" aria-label="199\u30B3\u30A4\u30F3 \u30AB\u30D6\u30C8\u30FB\u30AF\u30EF\u30AC\u30BF\u306E\u30AB\u30FC\u30C9\u30D1\u30C3\u30AF\u3092\u958B\u5C01" title="\u7121\u6599\u3067\u30AB\u30FC\u30C9\u30D1\u30C3\u30AF\u3092\u958B\u5C01">'+ES()+'<span class="lotValue">199</span><span>\u30AB\u30D6\u30C8\u30FB\u30AF\u30EF\u30AC\u30BF\u30AC\u30C1\u30E3</span></button><button type="button" id="lotList" aria-haspopup="dialog">\u6392\u51FA\u4E00\u89A7</button><button type="button" id="skinChoice" aria-haspopup="dialog"></button>',r.before(c);let u=document.createElement("dialog");u.id="offerBook",u.setAttribute("aria-labelledby","offerTitle"),s.append(u);let f=c.querySelector("#skinChoice"),h;function p(){let T=dn[h],v=o.querySelector("img");v.src=T?T.portrait:a,o.setAttribute("aria-label",l+"\uFF08"+(T?T.name:"\u30E9\u30F3\u30C0\u30E0")+"\uFF09"),o.title="\u6BD2\u86C7\u3000"+(T?T.name:"\u30E9\u30F3\u30C0\u30E0"),o.classList.toggle("morphed",!!T),o.style.setProperty("--snake-tint",T?.hex||"#db5141"),f.style.setProperty("--snake-tint",T?.hex||"#edcb86"),f.innerHTML=jh((T||dn[0]).portrait)+"<span>"+(T?T.name:"\u86C7\u306E\u67C4")+"</span>"+bS,f.setAttribute("aria-label","\u6BD2\u86C7\u306E\u67C4\u3092\u9078\u3076\u3000\u73FE\u5728\u306F"+(T?T.name:"\u30E9\u30F3\u30C0\u30E0"))}p();function x(){u.open&&u.close()}u.onclick=T=>{T.target===u&&x()};function M(T,v,S,b){return s.classList.contains("summoning")||document.querySelector("dialog[open]")?!1:(u.dataset.mode=T,u.innerHTML='<div class="offerSheet"><div class="offerHeading"><h2 id="offerTitle">'+v+'</h2><button type="button" aria-label="\u9589\u3058\u308B" class="offerClose" autofocus>'+SS+'</button></div><p class="offerCaption">'+S+"</p>"+b+"</div>",u.querySelector(".offerClose").onclick=x,u.showModal(),u.scrollTop=0,!0)}function g(){let T=[void 0,...dn].map((v,S)=>{let b=S-1,y=v?h===b:h===void 0;return'<button type="button" aria-pressed="'+y+'" style="--tone:'+(v?.hex||"#dbb979")+'">'+(v?jh(v.portrait):'<span class="chooseRandom">'+AS+"</span>")+"<b>"+(v?v.name:"\u30E9\u30F3\u30C0\u30E0")+"</b>"+(y?"<i>"+wS+"</i>":"")+"</button>"}).join("");return M("colors","\u6BD2\u86C7\u306E\u67C4\u3092\u9078\u3076","\u51685\u67C4\u3068\u3082\u5F37\u3055\u306F\u540C\u3058\u3067\u3059\u3002",'<div class="morphGrid">'+T+'</div><p class="offerHelp">\u67C4\u3092\u9078\u3093\u3060\u3089\u3001\u4E0B\u306E\u300C\u6BD2\u86C7\u300D\u3092\u62BC\u3057\u3066\u53EC\u559A\u3067\u304D\u307E\u3059\u3002</p>')?(u.querySelectorAll(".morphGrid button").forEach((v,S)=>{v.onclick=()=>{h=S?S-1:void 0,p(),x(),i("\u6BD2\u86C7\u3000"+(dn[h]?.name||"\u30E9\u30F3\u30C0\u30E0"))}}),!0):!1}function m(){let T=Ut.map(v=>'<li style="--tone:'+v.accent+'"><span class="prizePortrait">'+jh(v.icon+"?v=17")+'</span><div class="prizeName"><b>'+v.name+"</b><span>\u5F37\u3055 <b>"+v.power.toLocaleString("ja-JP")+'</b> \u30B3\u30A4\u30F3\u76F8\u5F53</span></div><span class="prizeRate">'+v.rate+'%</span><button class="lotTechnique" type="button" aria-label="'+v.name+'\u306E\u56FA\u6709\u6280\u3092\u898B\u308B">\u56FA\u6709\u6280</button><button class="lotEntry" type="button" aria-label="'+v.name+'\u306E\u767B\u5834\u3092\u898B\u308B">'+TS+"\u767B\u5834</button></li>").join("");return M("list","\u30AB\u30D6\u30C8\u30FB\u30AF\u30EF\u30AC\u30BF\u30AC\u30C1\u30E3",'<b>1\u56DE 199\u30B3\u30A4\u30F3</b>\u3000\u516810\u7A2E\u30FB\u540410%<button type="button" id="lotMoves">\u56FA\u6709\u6280\u3092\u9023\u7D9A\u518D\u751F</button>','<ul class="prizeRows">'+T+'</ul><div class="offerFoot"><span>\u7570\u306A\u308B5\u679A\u304B\u3089\u81EA\u52D5\u30671\u679A\u5F53\u9078\u3002<br>\u3053\u3053\u3067\u306E\u958B\u5C01\u306F\u7121\u6599\u3067\u3059\u3002</span><button type="button" id="lotTry">1\u30D1\u30C3\u30AF\u958B\u5C01</button></div>')?(u.querySelector("#lotMoves").onclick=()=>{x(),t(-1)},u.querySelectorAll(".lotTechnique").forEach((v,S)=>v.onclick=()=>{x(),t(S)}),u.querySelectorAll(".lotEntry").forEach((v,S)=>v.onclick=()=>{x(),e(S)}),u.querySelector("#lotTry").onclick=()=>{x(),n()},!0):!1}return f.onclick=g,c.querySelector("#lotList").onclick=m,c.querySelector("#lotDraw").onclick=()=>n(),{skin:()=>h,open:()=>u.open,list:m,colors:g}}var{max:un,min:qs,sqrt:Kr,abs:$h,ceil:Ng,floor:Dg}=Math,Ug=new WeakMap;function Ba(n,e){if(!n)return null;if(!n.isInterleavedBufferAttribute&&!n.normalized&&n.itemSize===e)return n.array;let t=Ug.get(n),i=n.isInterleavedBufferAttribute?n.data.version:n.version;if(!t||i!==t.version){let s=new Float32Array(n.count*e);for(let r=0;r<n.count;r++)s[e*r]=n.getX(r),s[e*r+1]=n.getY(r),e>2&&(s[e*r+2]=n.getZ(r)),e>3&&(s[e*r+3]=n.getW(r));t={a:s,version:i},Ug.set(n,t)}return t.a}var Zp=new WeakMap;function RS(n){let e=n?.source?.data;if(!e||!e.width||!e.height)return null;let t=Zp.get(e);if(t)return t;let i=[],s=e;try{let r=e.width,o=e.height;if(e.data){s=document.createElement("canvas"),s.width=r,s.height=o;let l=s.getContext("2d"),c=l.createImageData(r,o);c.data.set(e.data),l.putImageData(c,0,0)}let a=typeof window>"u"?4096:Math.max(r,o)>2048?2048:1536;for(;r>a||o>a;)r=un(1,r>>1),o=un(1,o>>1);for(;;){let l=document.createElement("canvas");l.width=r,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});if(c.imageSmoothingQuality="high",c.drawImage(s,0,0,r,o),i.push({w:r,h:o,bytes:c.getImageData(0,0,r,o).data}),s!==e&&(s.width=0),s=l,un(r,o)<=32){l.width=0;break}r=un(1,r>>1),o=un(1,o>>1)}}catch{return Zp.set(e,null),null}return Zp.set(e,i),i}function za(n,e,t=!1){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d"),r=s.createImageData(n,e),o=r.data,a=new Float32Array(n*e),l=new ct().set(n/2,0,0,n/2-.5,0,-e/2,0,e/2-.5,0,0,1,0,0,0,0,1),c=new ct,u=new ct,f=new ct,h=new ct,p=new dt,x=new ct,M=new ct,g=new Float32Array(32*256),m=new Float32Array(7*16384),T=new Float32Array(3*24576);function v(y,d){f.multiplyMatrices(c,y),h.multiplyMatrices(u,f),p.getNormalMatrix(f);let _=h.elements,w=p.elements;g[d]=_[0],g[d+1]=_[4],g[d+2]=_[8],g[d+3]=_[12],g[d+4]=_[1],g[d+5]=_[5],g[d+6]=_[9],g[d+7]=_[13],g[d+8]=_[2],g[d+9]=_[6],g[d+10]=_[10],g[d+11]=_[14],g[d+12]=w[0],g[d+13]=w[3],g[d+14]=w[6],g[d+16]=w[1],g[d+17]=w[4],g[d+18]=w[7],g[d+20]=w[2],g[d+21]=w[5],g[d+22]=w[8]}function S(y,d,_){let w=Ba(_.position,3),A=Ba(_.normal,3),R=d.vertexColors&&_.color?Ba(_.color,3):null,P=_.position.count,C=y.isSkinnedMesh&&_.skinIndex&&_.skinWeight,L=C?Ba(_.skinWeight,4):null,U=C?Ba(_.skinIndex,4):null,k=_.kodokuShell;if(k&&T.length<P*3&&(T=new Float32Array(P*3)),m.length<P*7&&(m=new Float32Array((P+1024)*7)),C){let Se=y.skeleton;g.length<Se.bones.length*32&&(g=new Float32Array(32*(Se.bones.length+50))),x.multiplyMatrices(y.matrixWorld,y.bindMatrixInverse);for(let K=0;K<Se.bones.length;K++)M.multiplyMatrices(x,Se.bones[K].matrixWorld).multiply(Se.boneInverses[K]).multiply(y.bindMatrix),v(M,K*32)}else v(y.matrixWorld,0);let F=g,B=d.color,O=d.emissive,X=d.emissiveIntensity??1,q=B?.r??1,ae=B?.g??1,ce=B?.b??1,W=Kr((O?.r||0)*X)*227,he=Kr((O?.g||0)*X)*227,oe=Kr((O?.b||0)*X)*227,xe=d.userData.prizeIndex!=null,ve=1.02-.72*(d.roughness??.45);for(let Se=0;Se<P;Se++){let K=Se*3,V=Se*7,ne=w[K],we=w[K+1],Me=w[K+2],re=A[K],ge=A[K+1],Ce=A[K+2],ke=0,We=0,at=0,Ue=0,Be=0,Ye=0;for(let Ie=Se<<2,N=Ie+4;Ie<N;Ie++){let E=L?L[Ie]:1;if(E<=0)continue;let Z=U?U[Ie]<<5:0;if(ke+=E*(F[Z]*ne+F[Z+1]*we+F[Z+2]*Me+F[Z+3]),We+=E*(F[Z+4]*ne+F[Z+5]*we+F[Z+6]*Me+F[Z+7]),at+=E*(F[Z+8]*ne+F[Z+9]*we+F[Z+10]*Me+F[Z+11]),Ue+=E*(F[Z+12]*re+F[Z+13]*ge+F[Z+14]*Ce),Be+=E*(F[Z+16]*re+F[Z+17]*ge+F[Z+18]*Ce),Ye+=E*(F[Z+20]*re+F[Z+21]*ge+F[Z+22]*Ce),E>=.99999)break}let H=1/Kr(Ue*Ue+Be*Be+Ye*Ye+1e-15);Ue*=H,Be*=H,Ye*=H,k&&(T[K]=Ue,T[K+1]=Be,T[K+2]=Ye);let $e=un(0,-.54*Ue+.658*Be+.525*Ye),Ve=un(0,.92*Ue+.29*Be-.26*Ye),Oe=un(0,-.309*Ue+.377*Be+.873*Ye);Oe*=Oe,Oe*=Oe,Oe*=Oe,Oe*=Oe;let ue=Ve*Ve,ze=ve*(Oe*(.21+.86*Oe*Oe)+ue*(.08+.46*ue*ue)),Pe=xe?.255+1.14*$e+.246*un(0,Be)+.24*Ve+.075*un(0,-Be):.37+1.06*$e+.18*un(0,Be)+.15*Ve;m[V]=ke,m[V+1]=We,m[V+2]=at,m[V+3]=Kr(q*(R?R[K]:1)*Pe),m[V+4]=Kr(ae*(R?R[K+1]:1)*Pe)*.98,m[V+5]=Kr(ce*(R?R[K+2]:1)*Pe)*.955,m[V+6]=ze*217}return[W,he,oe]}function b(y){if(!y.isMesh||y.isInstancedMesh||y.userData.skipCPU)return;let d=y.geometry,_=Array.isArray(y.material)?y.material[0]:y.material;if(!_||!_.visible||!d.attributes.position||_.opacity<=0)return;d.attributes.normal||d.computeVertexNormals();let w=d.attributes,A=Ba(w.uv,2),R=d.index?.array,P=_.userData.prizeIndex,C=!t&&A&&_.map?RS(_.map):null,L=!!_.map?.flipY,U=C?C[0].w*C[0].h:1,[k,F,B]=S(y,_,w),O=R?R.length:w.position.count,X=qs(O,d.drawRange.start+d.drawRange.count),q=y.matrixWorld.determinant()<0,ae=_.side===Dn?0:q!==(_.side===Bn)?-1:1,ce=w.kodokuShell?.array,W=_.userData.shellSweep?.value||0,he=_.transparent?_.opacity:1;for(let oe=d.drawRange.start;oe+2<X;oe+=3){let xe=R?R[oe]:oe,ve=R?R[oe+1]:oe+1,Se=R?R[oe+2]:oe+2,K=xe*7,V=ve*7,ne=Se*7,we=m[K],Me=m[K+1],re=m[V],ge=m[V+1],Ce=m[ne],ke=m[ne+1],We=re-we,at=ge-Me,Ue=Ce-we,Be=ke-Me,Ye=We*Be-at*Ue;if(ae&&Ye*ae>0||$h(Ye)<1e-7)continue;let H=un(0,Ng(qs(we,re,Ce))),$e=qs(n-1,Dg(un(we,re,Ce)));if($e<H)continue;let Ve=un(0,Ng(qs(Me,ge,ke))),Oe=qs(e-1,Dg(un(Me,ge,ke)));if(Oe<Ve)continue;let ue=1/Ye,ze=Be*ue,Pe=-at*ue,Ie=-Ue*ue,N=We*ue,E=(H-we)*ze+(Ve-Me)*Ie,Z=(H-we)*Pe+(Ve-Me)*N,ye=null,te=0,be=0,z=0,Y=0,G=0,ie=0,me=0,D=0;if(C){z=A[xe*2],Y=A[xe*2+1],G=A[ve*2]-z,ie=A[ve*2+1]-Y,me=A[Se*2]-z,D=A[Se*2+1]-Y;let J=$h((G*D-ie*me)*ue)*U,de=0;for(;J>=3.5&&de<C.length-1;)J*=.25,de++;ye=C[de].bytes,te=C[de].w,be=C[de].h}for(let J=Ve;J<=Oe;J++,E+=Ie,Z+=N)for(let de=H,ee=E,se=Z,Ee=n*J+H;de<=$e;de++,ee+=ze,se+=Pe,Ee++){if(ee<-1e-5||se<-1e-5||ee+se>1.00001)continue;let Te=1-ee-se,le=m[K+2]*Te+m[V+2]*ee+m[ne+2]*se;if(le>=a[Ee]||le<-1||le>1)continue;if(t){a[Ee]=le,o[(Ee<<2)+3]=255;continue}let Le=255,Re=255,Ae=255,De=0;if(ye){let Xt=z+ee*G+se*me,Lt=Y+ee*ie+se*D,nt=qs(te-1,un(0,Xt*te|0))+qs(be-1,un(0,(L?1-Lt:Lt)*be|0))*te<<2;if(ye[nt+3]<64)continue;if(Le=ye[nt],Re=ye[nt+1],Ae=ye[nt+2],P!=null&&nt>=te*4+4&&nt<ye.length-te*4-4){let Rt=(ye[nt+5]+ye[nt-3]+ye[nt+1+te*4]+ye[nt+1-te*4])*.25;De=un(-.074,qs(.074,(Re-Rt)*.0029));let yt=1+De*.76;Le*=yt,Re*=yt,Ae*=yt}}a[Ee]=le;let lt=Te*m[K+6]+ee*m[V+6]+se*m[ne+6],Qe=Ee<<2;if(ce){let Xt=Te*ce[xe*2]+ee*ce[ve*2]+se*ce[Se*2];if(Xt>.001){let Lt=Te*ce[xe*2+1]+ee*ce[ve*2+1]+se*ce[Se*2+1],nt=T,Rt=xe*3,yt=ve*3,qt=Se*3,Ct=Te*nt[Rt]+ee*nt[yt]+se*nt[qt],Gn=Te*nt[Rt+1]+ee*nt[yt+1]+se*nt[qt+1],Mi=Te*nt[Rt+2]+ee*nt[yt+2]+se*nt[qt+2],is=1/Kr(Ct*Ct+Gn*Gn+Mi*Mi+1e-10);if(Ct*=is,Gn*=is,Mi*=is,P!=null){let Xe=P===2||P===6,it=P===9&&Xt<.17,ut=un(0,1-Mi),At=ut*ut*(.55+.45*ut),tt=qs(1,.36+.85*(Te*m[K+3]+ee*m[V+3]+se*m[ne+3])),xt=Ct+De*.34,Vt=Gn+De*.22,Gt=xt-Vt*.31+.34+.36*W,Ot=Vt+xt*.31-.26,An=xt+Vt*.27-.57+W*.38,Je=Vt-.06,En=1/(1+11*Gt*Gt+167*Ot*Ot),It=1/(1+228*An*An+8*Je*Je),ws=un(0,Vt*.85+Mi*.5+.14),Mn=ws*ws*Xt*23,Wo=(.53*En+.72*En*En+It*.48+It*It*.32)*Xt*Lt,ki=tt*(lt*(it?.24:.44)+Wo*203),rs=tt*(At*(it?75:63)+un(0,.68*xt+.6*Vt-.41*Mi)**3*78),Et=1-.265*Xt,xn=P===0?ut*.25:0;o[Qe]=k+ki*1.054+Mn*.89+rs*(it?1.13:.81)+Le*Et*(1-xn)*(Te*m[K+3]+ee*m[V+3]+se*m[ne+3]),o[Qe+1]=F+ki*(Xe?.94:.995)+Mn+rs*(it?.79:.95)+Re*Et*(Te*m[K+4]+ee*m[V+4]+se*m[ne+4]),o[Qe+2]=B+ki*(Xe?.73:.936)+Mn*1.15+rs*(it?.44:1.17)+Ae*Et*(1+xn)*(Te*m[K+5]+ee*m[V+5]+se*m[ne+5]),o[Qe+3]=255;continue}let Fi=Gn+Ct*.24-.315-W,ss=Ct-Gn*.24+.31+W*.74,Oi=Ct+Gn*.27-.655+W*.49,Pr=Gn-.12*Ct+.52+W*.5,Lr=1/(1+252*Fi*Fi),Nr=1/(1+377*ss*ss),bs=1/(1+640*Oi*Oi),I=1/(1+393*Pr*Pr),j=1-un(0,Mi),_e=(Lr*Lr*(.94-.79*$h(Ct))+Nr*Nr*(.68-.53*$h(Gn)))*qs(1,un(0,(Mi-.08)/.47)),fe=.43*bs*bs+.22*I*I+.076*j*j*j,pe=Lt*Xt*(242*_e+13*(Lr+Nr)),Ge=Lt*Xt*fe*243,Ke=1-.704*Xt,He=lt*(1-.61*Xt);o[Qe]=k+He+.94*pe+.71*Ge+Ke*Le*(Te*m[K+3]+ee*m[V+3]+se*m[ne+3]),o[Qe+1]=F+He+.99*pe+.87*Ge+Ke*Re*(Te*m[K+4]+ee*m[V+4]+se*m[ne+4]),o[Qe+2]=B+He+pe+Ge+Ke*Ae*(Te*m[K+5]+ee*m[V+5]+se*m[ne+5]),o[Qe+3]=255;continue}}let jt=(1-he)*o[Qe+3]/255,$t=he/(he+jt),Tn=1-$t;o[Qe]=$t*(k+lt+Le*(Te*m[K+3]+ee*m[V+3]+se*m[ne+3]))+Tn*o[Qe],o[Qe+1]=$t*(F+lt*.99+Re*(Te*m[K+4]+ee*m[V+4]+se*m[ne+4]))+Tn*o[Qe+1],o[Qe+2]=$t*(B+lt*1.03+Ae*(Te*m[K+5]+ee*m[V+5]+se*m[ne+5]))+Tn*o[Qe+2],o[Qe+3]=255*(he+jt)}}}return function(d,_){return d.updateMatrixWorld(),_.updateMatrixWorld(),c.copy(_.matrixWorldInverse),u.multiplyMatrices(l,_.projectionMatrix),o.fill(0),a.fill(2),d.traverseVisible(b),s.putImageData(r,0,0),i}}var fc=5.6,{PI:Sr,cos:Ga,sin:gs,abs:CS,min:Jp,max:jp,exp:IS}=Math,kg=n=>Jp(1,jp(0,n)),$p=(n,e,t)=>n+(e-n)*t;function ii(n,e,t){let i=kg((n-e)/(t-e));return i*i*(3-2*i)}function Va(n,e,t){return IS(-(((n-e)/t)**2))}var PS='"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif',Kp='"Hiragino Sans","Yu Gothic","Noto Sans CJK JP",sans-serif';function Bo(n,e,t,i,s,r,o,a=PS){n.save(),n.font="bold "+s+"px "+a,n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",n.shadowColor="#050306ee",n.shadowOffsetY=1.25,n.shadowBlur=2,n.fillText(e,t,i,o),n.restore()}function Ha(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function xs(n,e,t,i,s,r,o){if(o<.002)return;n.save(),n.translate(e,t),n.scale(i,s),n.globalAlpha*=kg(o);let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(.4,r+"66"),a.addColorStop(1,r+"00"),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function Jr(n,e,t,i,s){n.save(),n.globalCompositeOperation="lighter",xs(n,e,t,i,i*.023,"#fff9be",s),xs(n,e,t,i*.03,i*.31,"#fffcd2",s*.8),xs(n,e,t,i*.47,i*.19,"#ffb540",s*.73),n.restore()}function Wa(n,e,t,i,s,r){let o=n.createLinearGradient(e,t,i,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function Qp(n){return Wa(n,0,-100,48,103,["#91531c","#ffdc7d","#fffbd1","#b16b27","#ffdd96","#724720","#ffedaa","#c28838"])}var Bg=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},LS=[["\u30CB\u30B8\u30A4\u30ED","\u30AF\u30EF\u30AC\u30BF"],["\u30DF\u30E4\u30DE","\u30AF\u30EF\u30AC\u30BF"],["\u30AA\u30A6\u30B4\u30F3\u30AA\u30CB","\u30AF\u30EF\u30AC\u30BF"],["\u30DE\u30F3\u30C7\u30A3\u30D6\u30E9\u30EA\u30B9","\u30D5\u30BF\u30DE\u30BF\u30AF\u30EF\u30AC\u30BF"],["\u30BF\u30E9\u30F3\u30C9\u30A5\u30B9"],["\u30B3\u30FC\u30AB\u30B5\u30B9","\u30AA\u30AA\u30AB\u30D6\u30C8"],["\u30B4\u30DB\u30F3\u30C5\u30CE","\u30AB\u30D6\u30C8"],["\u30B0\u30E9\u30F3\u30C8","\u30B7\u30ED\u30AB\u30D6\u30C8"],["\u30CD\u30D7\u30C1\u30E5\u30FC\u30F3","\u30AA\u30AA\u30AB\u30D6\u30C8"],["\u30BE\u30A6\u30AB\u30D6\u30C8"]];function zg(n,e){Ha(n,-64,-101,128,202,7),n.lineWidth=3.2,n.strokeStyle=Qp(n),n.stroke(),Ha(n,-60.7,-97.7,121.4,195.4,5),n.lineWidth=.87,n.strokeStyle=e,n.stroke();for(let t of[1,-1])for(let i of[1,-1])n.save(),n.scale(t,i),n.translate(-61,-98),n.fillStyle=Qp(n),n.beginPath(),n.moveTo(0,25),n.lineTo(0,0),n.lineTo(25,0),n.quadraticCurveTo(10,3,9,9),n.quadraticCurveTo(3,10,0,25),n.fill(),n.translate(6,6),n.rotate(.7854),n.fillStyle=e,n.fillRect(-2,-2,4,4),n.restore()}function NS(n,e){let t=Bg(396,618),i=t.getContext("2d");i.translate(198,309),i.scale(3,3);let s=n.accent;Ha(i,-66,-103,132,206,9),i.clip(),i.fillStyle="#060b0d",i.fillRect(-66,-103,132,206),xs(i,-5,-31,107,135,s,.91),xs(i,25,-22,82,98,"#ffdb86",.32),i.save(),i.translate(0,-26);for(let a=0;a<64;a++)i.rotate(Sr/32),i.globalAlpha=.04+.105*(Ga(a*21)+1)*.5,i.fillStyle=s,i.beginPath(),i.moveTo(0,0),i.lineTo(115,-1),i.lineTo(115,1.5+a%7),i.fill();i.globalAlpha=.37,i.lineWidth=.43,i.strokeStyle=s;for(let a=0;a<6;a++)i.beginPath(),i.arc(0,0,48+a*2.2,0,Sr*2),i.stroke();i.restore();for(let a=0;a<44;a++){let l=57*gs(13.5*a),c=65*Ga(a*1.27)-27;i.fillStyle=(a%2?"#fff5b9":s)+"bf",i.beginPath(),i.arc(l,c,.35+a%5*.14,0,Sr*2),i.fill(),a%5===0&&Jr(i,l,c,8+a%8,.65)}i.fillStyle=Wa(i,0,6,0,94,["#100a0900","#070905dd","#0b0b0b","#15100a"]),i.fillRect(-66,6,132,96);let r=(n.lot<5?1:-1)*(.28+.05*(n.lot%3));i.save(),i.translate(0,-26),i.rotate(r),i.shadowBlur=13,i.shadowOffsetY=9,i.shadowOffsetX=2,i.shadowColor="#02070bee",i.drawImage(e,-65,-65,130,130),i.shadowOffsetX=-1.4,i.shadowOffsetY=-1.2,i.shadowBlur=3,i.shadowColor="#ffe7a869",i.drawImage(e,-65,-65,130,130),i.restore();let o=LS[n.lot];return o.length===2?o.forEach((a,l)=>Bo(i,a,0,39+l*15,14,"#fffae3",110,Kp)):Bo(i,o[0],0,46,16,"#fff7d9",109,Kp),i.fillStyle=Wa(i,-58,66,58,66,[s+"00",s,s+"00"]),i.fillRect(-58,65,116,.55),Bo(i,String(n.power),-6,80,24,s,68,"Georgia,serif"),Bo(i,"\u7D1A",n.power===1e3?31:25,82,11,s,16,Kp),zg(i,s),n.power>=699&&Jr(i,38,-98,38,1),t}function DS(){let n=Bg(396,618),e=n.getContext("2d");e.translate(198,309),e.scale(3,3),Ha(e,-66,-103,132,206,9),e.clip(),e.fillStyle="#061712",e.fillRect(-66,-103,132,206),xs(e,0,0,108,136,"#23675b",.63),e.lineWidth=.5,e.strokeStyle="#d8ab6150";for(let t=-200;t<=200;t+=10)for(let i of[1,-1])e.beginPath(),e.moveTo(t,-99),e.lineTo(t+116*i,99),e.stroke();e.strokeStyle=Qp(e);for(let t=0;t<32;t++)e.rotate(Sr/16),e.beginPath(),e.ellipse(0,-26,9,30,0,0,2*Sr),e.stroke();return e.fillStyle="#0c2119",e.beginPath(),e.arc(0,0,39,0,2*Sr),e.fill(),e.lineWidth=2,e.stroke(),Bo(e,"\u8831\u6BD2",0,0,26,"#ffe296",66),Bo(e,"K O D O K U",0,73,10,"#ffd790",108,"Georgia,serif"),zg(e,"#fec876"),n}function Vg(n,e){return{pack:n,reverse:DS(),faces:Ut.map((t,i)=>NS(t,e[i]))}}function e0(n,e,t,i,s){if(i<=0||i>=1||s<=0)return;n.save(),n.globalAlpha*=s,n.globalCompositeOperation="lighter",n.rotate(.34);let r=$p(-e,e,i);n.fillStyle=Wa(n,r-e*.28,0,r+e*.28,0,["#bcdcff00","#9fe4fa21","#fff6c59c","#fcbe7852","#da9aff00"]),n.fillRect(r-e*.28,-t,e*.56,t*2),n.restore()}function US(n,e,t){let i=-140+280*e;n.beginPath(),n.moveTo(-140,t?-230:230);for(let s=0;s<=70;s++){let r=-140+4*s;n.lineTo(r,-190+1.8*gs(s*7.8)+1.4*Ga(s*1.5)+(r>i&&t?-1:0))}n.lineTo(140,t?-230:230),n.closePath()}function FS(n,e,t){let i=ii(t,0,.27),s=ii(t,.51,.84),r=ii(t,.75,1.15),o=ii(t,.93,1.52),a=1+.025*Va(t,.26,.084)+.049*s;n.save(),n.translate(225,314+24*(1-i)+78*o),n.rotate(-.24*(1-i)+.038*gs(5*t)+.19*o);let l=(.71+.29*i)*a*.45;n.scale(l,l),n.globalAlpha=(1-o)*ii(t,0,.16),n.save(),n.shadowColor="#040402",n.shadowBlur=22,n.shadowOffsetY=8,n.fillStyle="#040402",n.fillRect(-135,-217,270,431),n.restore();for(let c of[!1,!0])n.save(),c&&(n.translate(180*r,-61*r-8*s),n.rotate(r*.63),n.globalAlpha*=1-r),US(n,s,c),n.clip(),n.drawImage(e,-140,-225,280,450),e0(n,280,450,t/.63,.81),s>0&&!c&&xs(n,0,-189,169,64,"#fff5bd",s),n.restore();s>0&&Jr(n,s*268-134,-190,221,1-r),n.restore()}var Fg=[2.88,2.97,3.06,3.15,3.24,3.33,3.42,3.52,3.63,3.75,3.89,4.05,4.24,4.47,4.76],OS=[1,3,0,4,2,3,1,0,2,4,1,2,0,3,4],kS=[[54,335],[139,324],[225,320],[311,324],[396,335]];function Og(n,e,t,i,s,r,o="#fff1cb"){n.save(),n.translate(t,i),n.fillStyle=Wa(n,-s/2,0,s/2,0,["#11090300","#120d08dc","#0d0a07f5","#120d08dc","#11090300"]),n.fillRect(-s/2,-14,s,28),n.fillStyle=Wa(n,-s/2,0,s/2,0,["#ffd18d00","#f7c376","#ffd18d00"]),n.fillRect(-s/2,14,s,.8),Bo(n,e,0,0,r,o,s*.82),n.restore()}function Gg(n,e,t,i,s){let{cards:r,slot:o}=i,a=Fg.reduce((m,T)=>m+(t>=T),-1),l=t>=4.76,c=a<0?-1:(OS[a]+o+1)%5,u=ii(t,4.76,5.15),f=ii(t,5.26,5.6);n.save();let h=ii(t,.81,1.49),p=1-ii(t,5.28,5.58);n.globalAlpha=p,xs(n,225,326,123+143*h,130,"#291c0f",.54);for(let m=0;m<41;m++){let T=225+(96+115*h)*gs(m*22.5)+10*gs(t+m),v=446-(m*89.3+t*(13+m%25))%234;n.globalAlpha=.52*p*(.7+.3*gs(t*4+m))*ii(v,211,259),n.fillStyle=m%3?"#ffca66":"#fff2ba",n.beginPath(),n.arc(T,v,.44+m%4*.24,0,Sr*2),n.fill()}n.globalAlpha=p;let x=l?"\u5F53 \u9078 \u78BA \u5B9A":t<1.2?"\u7532 \u866B \u30D1 \u30C3 \u30AF":t<2.85?"\u5019 \u88DC \u516C \u958B":"\u62BD \u9078 \u4E2D";Og(n,x,225,183,202,18);let M=l?Ut[r[o]].name:t<1.18?s+" \u306E\u30D1\u30C3\u30AF":t<2.86?"5\u679A\u304B\u3089\u30E9\u30F3\u30C0\u30E0\u30671\u679A\u304C\u53C2\u6226":"\u5149\u304C\u6B62\u307E\u3063\u305F\u30AB\u30FC\u30C9\u304C\u53C2\u6226";Og(n,M,225,454,jp(237,Jp(429,M.length*21+33)),17,l?"#ffde82":"#fff2d6");let g=[0,1,2,3,4];if(c>=0&&g.push(...g.splice(c,1)),t>=.865)for(let m of g){let T=ii(t,.865+m*.125,1.174+m*.125);if(!T)continue;let v=c===m,S=r[m],b=Ut[S],y=b.accent;if(!v&&u>=.999||p<.001)continue;let d=ii(t,1.76+m*.12,2.08+m*.12),_=d*Sr,[w,A]=kS[m],R=v?u:0,P=1-T,C=$p(w+(225-w)*P,225,R),L=$p(A+(310-A)*P-67*gs(Sr*P)-(v?9:0),321,R),U=v?1:0,F=.595+.021*Va(t,1.17+.125*m,.074)+.068*U+.416*R+(v&&l?.058*Va(t,4.851,.1):0);n.save(),n.globalAlpha=ii(T,0,.23)*p*(v?1:(1-u)*(a<0?1:.79)),n.translate(C,L),n.rotate(P*(m-2)*.29+R*(1-R)*.21+(m-2)*.035*(1-R)),n.scale(F,F),v&&(xs(n,0,0,145,185,"#ffb126",.94),Ha(n,-68,-105,136,210,9),n.strokeStyle="#fff8a8",n.lineWidth=3.2,n.shadowBlur=20,n.shadowColor="#ff9810",n.stroke(),n.stroke()),n.scale(jp(.025,CS(Ga(_))),1+.063*gs(_)),n.transform(1,.22*gs(_),0,1,0,0),n.shadowColor=v?"#ffb736":"#020505db",n.shadowOffsetY=v?0:5,n.shadowBlur=v?14:9,n.drawImage(d>.5?e.faces[S]:e.reverse,-66,-103,132,206),n.shadowColor="transparent",n.save(),Ha(n,-66,-103,132,206,9),n.clip(),e0(n,132,206,(t-1.92-.12*m)/.55,.83),v&&e0(n,132,206,l?(t-4.76)/.56:(t-Fg[a])/.16,.77),l&&v&&xs(n,-64,-83,140,154,y,.11),n.restore(),v&&(Jr(n,-58,-99,76,1),Jr(n,60,98,55,.97)),n.restore()}if(t<1.53&&FS(n,e.pack,t),t>.47&&t<1.33){let m=ii(t,.51,1.31);for(let T=0;T<44;T++)n.save(),n.globalAlpha=(1-m)*Jp(1,m*16),n.translate(223+(23+101*m)*Ga(T*3.47),226+42*m*gs(3.47*T)+77*m*m),n.rotate(T+m*8),n.fillStyle=T%2?"#ffdb76":"#fffcce",n.fillRect(-1,0,2,3+T%7),n.restore();Jr(n,225,226,139,Va(t,.85,.092))}if(l){Jr(n,225,319,174,Va(t,4.788,.056)*.88);for(let m=0;m<48;m++){let T=ii(t,4.77,5.61),v=54+90*T+m%11*3;n.save(),n.translate(225+v*Ga(m*5.28),321+v*.82*gs(m*5.28)),n.rotate(m*5.28+3*T),n.fillStyle=m%3?"#f2ae48":"#fff2b3",n.fillRect(-1,-2,2+m%4,7),n.restore()}}f&&(n.globalAlpha=1,Jr(n,225,319,264,Va(t,5.48,.085)),xs(n,225,320,139,138,"#fff7ca",f)),n.restore()}var{sin:Ys,cos:jr,exp:BS,PI:Xg,min:qg,max:zS,abs:mA}=Math,Yg=n=>zS(0,qg(n,1)),sn=(n,e,t)=>(n=Yg((n-e)/(t-e)),n*n*(3-2*n)),$r=(n,e,t)=>BS(-(((n-e)/t)**2)),VS='"Hiragino Sans","Yu Gothic","Noto Sans CJK JP",sans-serif',Qh='"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';function dc(n,e,t,i,s,r,o=425,a=VS){n.save(),n.font="bold "+s+"px "+a,n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0,0,0,.96)",n.shadowBlur=6,n.shadowOffsetY=2,n.fillStyle=r,n.fillText(e,t,i,o),n.restore()}function br(n,e,t,i,s,r,o){if(o<=.003)return;n.save(),n.translate(e,t),n.scale(i,s),n.globalAlpha*=Yg(o);let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(.4,r+"88"),a.addColorStop(1,r+"00"),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function GS(n,e,t,i){n.save(),n.globalCompositeOperation="lighter";for(let s=0;s<(i?46:32);s++){let r=s*4.675,o=225+Ys(s*712)*219+16*jr(r+e),a=465-(s*218.27+e*(11+s%39))%268,l=(1+Ys(e*4+r)*.62)*(.5+s%5*.23);n.globalAlpha=(.34+Ys(r)*.27)*sn(a,197,235),n.fillStyle=s%2?t:"#ffe5ac",n.beginPath(),n.arc(o,a,l,0,Xg*2),n.fill(),s%4===0&&br(n,o,a,8*l,8*l,t,.32)}n.restore()}function Zg(n,e,t,i,s){n.save(),n.globalCompositeOperation="lighter",br(n,e,t,86,9,s,.88*i),br(n,e,t,42,45,s,.42*i),br(n,e,t,180,1.75,"#fff4b8",i),br(n,e,t,7,38,"#fff3b5",i*.64),n.restore()}function Hg(n,e,t){n.save(),n.fillStyle=t;for(let i of[-1,1]){n.save(),n.translate(225,e),n.scale(i,1);let s=n.createLinearGradient(8,0,183,0);s.addColorStop(0,t),s.addColorStop(1,t+"00"),n.fillStyle=s,n.fillRect(8,0,175,1),n.restore()}n.translate(225,e),n.rotate(Xg*.25),n.fillRect(-3,-3,6,6),n.restore()}function HS(n,e,t,i,s){let r=sn(t,.58,.89),o=e.accent,a=n.createLinearGradient(0,399,0,443);a.addColorStop(0,"#fffef4"),a.addColorStop(.54,"#fff5dd"),a.addColorStop(1,o);let l=e.power===1e3?"\u5927\u5F53\u305F\u308A":e.power>=699?"\u7279\u8CDE":"\u5F53\u9078",c=s?"\u767B\u5834\u30D7\u30EC\u30D3\u30E5\u30FC":i+" \u304C\u53EC\u559A";function u(h,p,x){let M=n.createLinearGradient(225-p/2,0,225+p/2,0);for(let[g,m]of[[0,"00"],[.22,"de"],[.5,"f6"],[.78,"de"],[1,"00"]])M.addColorStop(g,"#0d0b09"+m);n.fillStyle=M,n.fillRect(225-p/2,h-x/2,p,x)}n.save(),n.globalAlpha=sn(t,.06,.33),u(186,Math.min(389,96+c.length*19),30),dc(n,c,225,186,18,"#fff1cb",330,Qh),n.restore(),n.save(),n.globalAlpha=r,n.translate(0,16*(1-r)),u(437,448,71),Hg(n,401,o),Hg(n,472,o),dc(n,e.name,225,422,Math.min(29,350/e.name.length),a,355,Qh),n.save(),n.globalAlpha*=sn(t,.83,1.09);let f=1+.19*$r(t,1.05,.11);n.translate(225,454),n.scale(f,f),dc(n,s?"\u5F37\u3055":l,-80,0,15,"#fff9df",64,Qh),dc(n,e.power.toLocaleString("ja-JP"),-3,-1,29,o,80,"Georgia,serif"),dc(n,"\u30B3\u30A4\u30F3\u7D1A",74,0,15,"#fff1d8",68,Qh),n.restore(),n.restore(),Zg(n,52+356*sn(t,.65,1.26),401,.66*r*(1-sn(t,1.02,1.28)),o)}var t0,Wg;function Kg({lot:n,name:e,preview:t=!1,plate:i,pack:s,res:r=736}){let o=Ut[n],a=o.duration,l=n>=5,c=a===5,u=o.accent,f=new hr,h=new Ei(-1,1,1,-1,.01,90),p=ka(n,!0);f.add(p.root);let x=p.root.children[0];(!t0||r!==Wg)&&(t0=za(r,r),Wg=r);let M=h.clone(),g=za(218,218,!0),m=new ct().set(1,.32,0,0,0,.001,0,.018,0,.48,1,0,0,0,0,1),T=new ct,v=t?0:fc,S={i:o.actor,id:9,a:0,step:0,r:1,wind:0,atk:0,hit:0,x:0,y:0,age:1,up:0,speed:0},b=n===4?1.095:1;function y(d,_){if(_<v){Gg(d,i,_,s,e);return}let w=_-v,A=sn(w,0,.29),R=$r(w,.312,.072),P=c?sn(w,2.14,2.79)*(1-sn(w,3.83,4.47)):0,C=c?3.62:1.85,L=c?$r(w,C,.12):0,U=$r(w,1.86,.14)+L,k=(R*4+U*2.2)*(1-sn(w,a-.5,a)),F=63*(1-A)-R*7;d.save(),d.globalAlpha=1-sn(w,a-.19,a),br(d,225,316,215,141,"#0a0906",.65),br(d,214,302,167,120,u,.19),GS(d,w,u,c);let B=n<5?1:-1,O=$r(w,1.58,.188)+(c?$r(w,3.29,.2):0),X=$r(w,1.86,.218)+L,q=.81*(1-sn(w,.05,1.16)),ae=.34+q+.32*sn(w,.75,2.19)+P*.43-.39*sn(w,a-.8,a),ce=(n===9?.39:l?.48:.64)+.165*sn(w,.24,1.41)-.155*X-.14*P,W=(n===9?4.38:4.64)+.44*q-.16*sn(w,.25,1.45)-.23*P+.23*X,he=366,oe=he/W;Object.assign(h,{left:-W/2,right:W/2,top:W/2,bottom:-W/2});let xe=(n===9?.345:l?.515:.54)+.085*P,ve=(n===9?.66:.57)+.28*X+.055*P;h.position.set(xe+9*Ys(ae)*jr(ce),ve+9*Ys(ce),9*jr(ae)*jr(ce)),h.lookAt(xe,ve,0),h.updateProjectionMatrix(),S.x=.28*sn(w,.16,.72)+.42*sn(w,.6,1.27)+.21*sn(w,1.74,1.9),S.y=.042*Ys(6*w),S.step=(n===9?9.5:13)*w,S.speed=36*(1-sn(w,.78,1.37))+X*24,S.wind=O*.98,S.lock=O>.055&&X<.43?{r:.32}:null,S.atk=qg(1,X*b),S.style=w>2.35?1:3,S.side=B,S.up=F>23?1:0,p.pose(S,w),x.material.userData.shellSweep.value=.17*Ys(2.1*w+n),p.root.rotation.y=-.074*Ys(w*3.5)-.105*U,p.root.rotation.z=.16*(1-A)-.085*R+.066*U;let Se=t0(f,h);h.updateMatrixWorld(),M.copy(h),T.multiplyMatrices(h.matrixWorldInverse,m).multiply(h.matrixWorld),M.projectionMatrix.multiply(T);let K=g(f,M),ne=225-18*(1-sn(w,.2,1.03))+k*jr(53*w),we=299+2*jr(w*1.73)+k*Ys(91*w),Me=.67+.33*sn(w,.015,.336)-.025*R,re=ne-he*Me/2,ge=we-he*Me/2-F,Ce=we+ve*jr(ce)*oe;if(d.save(),d.globalAlpha*=.5*A,br(d,ne,Ce-6,155,49,"#090603",.89),d.drawImage(K,re,we-he*Me/2,he*Me,he*Me),d.restore(),w<1){let ke=sn(w,.285,1);d.save(),d.globalAlpha=(1-ke)*A;for(let We=0;We<50;We++){let at=We*3.2,Ue=64+ke*(63+We*1.96),Be=225+jr(at)*Ue,Ye=Ce+Ys(at)*Ue*.22-56*ke*(1-ke)*(We%6);d.fillStyle=We%3===0?u:"#946436",d.fillRect(Be,Ye,We%3+1,2+We%5)}d.restore()}d.drawImage(Se,re,ge,he*Me,he*Me),c&&Zg(d,308,278,$r(w,3.58,.16)*.61,u),w<.34&&br(d,225,320,139,138,"#fff7ca",1-sn(w,0,.31)),HS(d,o,w,e,t),d.restore()}return{draw:y,duration:v+a,dispose:()=>p.dispose()}}var Jg;async function jg(){let n=async i=>{let s=new Image;return s.src="lot/"+i+".webp?v=17",await s.decode(),s},[e,...t]=await Promise.all(["pack",...Ut.map(i=>i.lot)].map(n));Jg=Vg(e,t)}function $g({host:n,meta:e,name:t,sound:i,blocked:s,done:r}){let{lot:o,preview:a=!1}=e,l=Ut[o],c=document.createElement("div");c.className="lotMovie";let u=document.createElement("canvas");u.width=900,u.height=704;let f=u.getContext("2d",{alpha:!0}),h=Kg({lot:o,name:t,preview:a,plate:Jg,pack:e,res:624}),p=document.createElement("button");p.className="lotSkip",p.textContent="\u30B9\u30AD\u30C3\u30D7",p.setAttribute("aria-label","\u6F14\u51FA\u3092\u30B9\u30AD\u30C3\u30D7");let x=document.createElement("div");x.className="lotProgress";let M=document.createElement("div");M.className="lotStatus",M.setAttribute("role","status"),c.append(u,p,x,M),n.append(c);let g=0,m,T="",v=!1,S=!1;function b(){v||(v=!0,i(null),h.dispose(),c.remove())}function y(){v||(b(),r())}function d(){if(v)return;let _=performance.now(),w=m===void 0?0:(_-m)/1e3;if(m=_,s()||document.hidden){S||(i(null),S=!0);return}if(S||(g+=w),g>=h.duration){y();return}let A=!a&&g<fc,R=A?"spin":l.duration===5?"legend":"reveal";(R!==T||S)&&(i(R,a||A?g:g-fc),T=R,M.textContent=a?"\u6F14\u51FA\u30D7\u30EC\u30D3\u30E5\u30FC":A?"\u30AB\u30FC\u30C9\u958B\u5C01\u4E2D":l.name+"\u3000\u53C2\u6226\u6E96\u5099"),S=!1,f.setTransform(2,0,0,2,0,-320),f.clearRect(0,160,450,352),h.draw(f,g),x.style.transform="scaleX("+g/h.duration+")"}return p.onclick=y,d(),{tick:d,dispose:b,finish:y,preview:a}}var Qg=[[[-1.03,1.05,.4277,.5829,6.0057],[-1.0316,1.0456,.4279,.5805,5.9973],[-1.0331,1.0411,.4283,.5774,5.9866],[-1.0337,1.0367,.4291,.5737,5.9734],[-1.0331,1.0324,.4302,.5692,5.9575],[-1.0315,1.028,.4317,.5642,5.9387],[-1.029,1.0237,.4339,.5585,5.9172],[-1.0255,1.0195,.4368,.5524,5.8928],[-1.0212,1.0153,.4407,.546,5.8658],[-1.0161,1.0112,.4457,.5396,5.8364],[-1.0102,1.0072,.4521,.5335,5.8047],[-1.0037,1.0033,.4602,.5277,5.7709],[-.9966,.9995,.4699,.5226,5.735],[-.9889,.9957,.4813,.5181,5.6971],[-.9808,.9921,.4944,.514,5.6576],[-.9722,.9887,.5088,.5103,5.617],[-.9633,.9853,.5244,.5066,5.5761],[-.9541,.9821,.5408,.5025,5.5356],[-.9447,.9791,.5575,.4977,5.4966],[-.9351,.9761,.5739,.4916,5.4599],[-.9254,.9734,.5897,.4839,5.4265],[-.9156,.9708,.6043,.4748,5.3972],[-.9059,.9684,.6173,.4641,5.3728],[-.8962,.9661,.6282,.4521,5.3541],[-.8867,.9641,.6366,.4387,5.3413],[-.8774,.9622,.6422,.4243,5.3347],[-.8683,.9605,.645,.4091,5.3344],[-.8596,.959,.6453,.3936,5.3407],[-.8513,.9577,.6435,.3775,5.3532],[-.8434,.9565,.6405,.3601,5.3716],[-.836,.9556,.6369,.3409,5.3952],[-.8292,.9549,.6332,.3192,5.4234],[-.823,.9544,.6302,.2946,5.4557],[-.8176,.9541,.6284,.2671,5.4915],[-.8129,.954,.6284,.2369,5.5298],[-.809,.9541,.6305,.2043,5.5698],[-.806,.9544,.6352,.1695,5.6108],[-.804,.9549,.6423,.133,5.6526],[-.8029,.9556,.6518,.0955,5.6951],[-.803,.9565,.6634,.0578,5.7384],[-.8041,.9577,.6769,.021,5.7825],[-.8057,.959,.6921,-.0138,5.8275],[-.8073,.9605,.7088,-.0456,5.8734],[-.8089,.9622,.7268,-.0734,5.9204],[-.8105,.9641,.7462,-.0964,5.9688],[-.8121,.9661,.7671,-.1144,6.0186],[-.8137,.9684,.7898,-.1274,6.0702],[-.8153,.9708,.8145,-.1359,6.1236],[-.8169,.9734,.8415,-.1407,6.1789],[-.8185,.9761,.8709,-.1425,6.2356],[-.8201,.9791,.9022,-.142,6.2934],[-.8217,.9821,.9351,-.1393,6.3516],[-.8234,.9853,.9691,-.1348,6.4095],[-.825,.9887,1.0035,-.1288,6.4663],[-.8266,.9921,1.0377,-.1218,6.5212],[-.8282,.9957,1.071,-.1146,6.5738],[-.8298,.9995,1.1027,-.1079,6.6232],[-.8314,1.0033,1.132,-.1019,6.6688],[-.833,1.0072,1.1586,-.0969,6.7098],[-.8346,1.0112,1.1822,-.0928,6.7456],[-.8362,1.0153,1.2027,-.0894,6.7763],[-.8378,1.0195,1.2202,-.0864,6.8017],[-.8394,1.0237,1.2349,-.0839,6.8222],[-.841,1.028,1.2469,-.0815,6.8381],[-.8426,1.0324,1.2566,-.0794,6.8498],[-.8442,1.0367,1.2643,-.0775,6.8581],[-.8458,1.0411,1.2703,-.076,6.8636],[-.8474,1.0456,1.2749,-.0748,6.8669],[-.849,1.05,1.2783,-.0739,6.8688]],[[-.909,.92,.4098,.3456,5.5029],[-.909,.9156,.4103,.342,5.502],[-.9083,.9111,.4109,.3373,5.5024],[-.907,.9067,.4115,.3316,5.5048],[-.905,.9024,.412,.3249,5.5094],[-.9025,.898,.4125,.3171,5.516],[-.8994,.8937,.4131,.3085,5.5245],[-.8958,.8895,.4138,.2994,5.5347],[-.8916,.8853,.415,.29,5.5461],[-.8871,.8812,.4169,.281,5.5584],[-.8821,.8772,.4198,.2725,5.5711],[-.8767,.8733,.424,.2649,5.5839],[-.8709,.8695,.4296,.2582,5.5965],[-.8648,.8657,.4365,.2524,5.6088],[-.8585,.8621,.4448,.2473,5.6206],[-.8518,.8587,.4543,.2426,5.6321],[-.8449,.8553,.4645,.2379,5.6436],[-.8379,.8521,.4751,.233,5.6557],[-.8306,.8491,.4855,.2272,5.6685],[-.8233,.8461,.495,.2203,5.6822],[-.8158,.8434,.503,.2121,5.6966],[-.8083,.8408,.5087,.2024,5.7119],[-.8007,.8384,.5116,.1914,5.728],[-.7931,.8361,.5114,.179,5.7446],[-.7856,.8341,.5078,.165,5.7611],[-.7781,.8322,.501,.1496,5.7768],[-.7707,.8305,.4909,.133,5.7908],[-.7635,.829,.4775,.1155,5.8024],[-.7564,.8277,.461,.0974,5.8105],[-.7495,.8265,.4418,.0786,5.8145],[-.7428,.8256,.42,.0591,5.814],[-.7364,.8249,.3959,.0389,5.8089],[-.7303,.8244,.3695,.0182,5.7993],[-.7245,.8241,.3412,-.0029,5.7856],[-.7191,.824,.3113,-.0245,5.7683],[-.7141,.8241,.2803,-.0465,5.7484],[-.7095,.8244,.2486,-.0691,5.7264],[-.7053,.8249,.2167,-.0926,5.7033],[-.7016,.8256,.1849,-.1172,5.6794],[-.6985,.8265,.1537,-.1431,5.655],[-.6959,.8277,.1237,-.1705,5.63],[-.6939,.829,.0955,-.1994,5.6041],[-.6925,.8305,.0696,-.2295,5.5766],[-.6917,.8322,.0463,-.2605,5.5467],[-.6917,.8341,.0259,-.2916,5.5137],[-.6923,.8361,.0085,-.3218,5.4773],[-.6937,.8384,-.0061,-.3498,5.438],[-.6953,.8408,-.0181,-.3742,5.3965],[-.6969,.8434,-.0276,-.3936,5.3542],[-.6985,.8461,-.0353,-.4066,5.3122],[-.7001,.8491,-.0413,-.4118,5.2717],[-.7018,.8521,-.0461,-.4083,5.2334],[-.7034,.8553,-.0494,-.3957,5.1976],[-.705,.8587,-.051,-.3746,5.1644],[-.7066,.8621,-.0502,-.3461,5.1339],[-.7082,.8657,-.0464,-.3117,5.1062],[-.7098,.8695,-.0392,-.273,5.0815],[-.7114,.8733,-.0282,-.2315,5.0603],[-.713,.8772,-.0135,-.1888,5.043],[-.7146,.8812,.0046,-.1461,5.0536],[-.7162,.8853,.0256,-.1044,5.0261],[-.7178,.8895,.0487,-.0644,5.0139],[-.7194,.8937,.0729,-.0268,5.0108],[-.721,.898,.0972,.008,5.0102],[-.7226,.9024,.1203,.0398,5.0117],[-.7242,.9067,.1414,.0684,5.0148],[-.7258,.9111,.1598,.094,5.0195],[-.7274,.9156,.1747,.1169,5.0256],[-.729,.92,.1859,.1371,5.0329]],[[.52,.88,.7487,-.4055,6.1156],[.5193,.8756,.7484,-.4057,6.1121],[.5195,.8711,.7479,-.4061,6.1073],[.5208,.8667,.7471,-.4067,6.1012],[.5229,.8624,.746,-.4074,6.0937],[.5259,.858,.7444,-.4084,6.0845],[.5297,.8537,.7423,-.4098,6.0733],[.5343,.8495,.7396,-.4118,6.06],[.5396,.8453,.7365,-.4146,6.0442],[.5455,.8412,.7333,-.4185,6.0259],[.5519,.8372,.7302,-.4238,6.005],[.559,.8333,.7273,-.4305,5.9815],[.5665,.8295,.725,-.4391,5.9557],[.5744,.8257,.7234,-.4496,5.9277],[.5827,.8221,.7225,-.462,5.8978],[.5912,.8187,.7224,-.4763,5.8666],[.6001,.8153,.7229,-.4923,5.8348],[.6091,.8121,.724,-.5098,5.8033],[.6183,.8091,.7253,-.5287,5.7728],[.6276,.8061,.7267,-.5485,5.7444],[.6369,.8034,.728,-.5692,5.7188],[.6462,.8008,.7288,-.5903,5.6965],[.6554,.7984,.7288,-.6116,5.6777],[.6645,.7961,.7278,-.6323,5.6621],[.6734,.7941,.7252,-.6521,5.6491],[.6821,.7922,.7208,-.6704,5.638],[.6905,.7905,.7141,-.6873,5.6277],[.6985,.789,.7048,-.7029,5.6176],[.7061,.7877,.6926,-.7175,5.6068],[.7133,.7865,.6774,-.7313,5.5951],[.7199,.7856,.6591,-.7448,5.5828],[.726,.7849,.6378,-.7584,5.5709],[.7314,.7844,.6133,-.7728,5.5611],[.7362,.7841,.5861,-.7887,5.5557],[.7402,.784,.5562,-.8067,5.5569],[.7434,.7841,.524,-.8274,5.5663],[.7458,.7844,.4907,-.8511,5.5846],[.7473,.7849,.4576,-.8778,5.6113],[.7478,.7856,.4266,-.9069,5.6453],[.7473,.7865,.3997,-.9369,5.6844],[.7459,.7877,.3785,-.9657,5.7261],[.7443,.789,.3635,-.9909,5.7677],[.7427,.7905,.3548,-1.0103,5.807],[.7411,.7922,.3515,-1.0228,5.8418],[.7395,.7941,.3521,-1.0279,5.9319],[.7379,.7961,.3554,-1.026,6.2669],[.7363,.7984,.3606,-1.0182,6.2203],[.7347,.8008,.367,-1.0055,5.9439],[.7331,.8034,.375,-.9888,5.8971],[.7315,.8061,.3845,-.9691,5.8823],[.7299,.8091,.396,-.9469,5.8617],[.7283,.8121,.4097,-.9228,5.8384],[.7266,.8153,.4258,-.8978,5.8155],[.725,.8187,.445,-.8725,5.7961],[.7234,.8221,.4678,-.8475,5.7827],[.7218,.8257,.4944,-.8232,5.7775],[.7202,.8295,.5252,-.7996,5.7816],[.7186,.8333,.5603,-.7765,5.7952],[.717,.8372,.599,-.7533,5.8175],[.7154,.8412,.64,-.7299,5.8464],[.7138,.8453,.6816,-.706,5.8795],[.7122,.8495,.7216,-.6821,5.9141],[.7106,.8537,.7581,-.6591,5.9485],[.709,.858,.7898,-.6385,5.9812],[.7074,.8624,.8163,-.6209,6.0112],[.7058,.8667,.8378,-.6066,6.0383],[.7042,.8711,.855,-.5953,6.0627],[.7026,.8756,.8686,-.5865,6.0843],[.701,.88,.8795,-.5795,6.1031]],[[-.3766,1.1,.8772,.2137,5.9333],[-.3758,1.0956,.8776,.2103,5.9328],[-.3743,1.0911,.8782,.2054,5.9305],[-.3724,1.0867,.8789,.1988,5.9253],[-.3699,1.0824,.8797,.1902,5.9166],[-.3669,1.078,.8807,.1796,5.9037],[-.3634,1.0737,.882,.1669,5.8859],[-.3594,1.0695,.8835,.1525,5.863],[-.3551,1.0653,.8856,.1368,5.8349],[-.3503,1.0612,.8882,.1204,5.802],[-.3452,1.0572,.8914,.1038,5.7648],[-.3398,1.0533,.8953,.0876,5.724],[-.334,1.0495,.8999,.0723,5.6807],[-.328,1.0457,.9051,.0582,5.6363],[-.3218,1.0421,.9108,.0451,5.592],[-.3153,1.0387,.9168,.0326,5.5494],[-.3086,1.0353,.9229,.0201,5.5098],[-.3018,1.0321,.9288,.0067,5.4747],[-.2948,1.0291,.9339,-.0083,5.4451],[-.2877,1.0261,.9379,-.0257,5.4218],[-.2806,1.0234,.94,-.0458,5.4052],[-.2734,1.0208,.9398,-.0688,5.3956],[-.2662,1.0184,.9371,-.0944,5.3924],[-.259,1.0161,.9315,-.1222,5.3946],[-.2519,1.0141,.923,-.1512,5.4006],[-.2448,1.0122,.9114,-.1806,5.4091],[-.2379,1.0105,.8965,-.209,5.4185],[-.231,1.009,.8785,-.2351,5.4275],[-.2243,1.0077,.8577,-.2572,5.4342],[-.2178,1.0065,.8337,-.2739,5.4364],[-.2115,1.0056,.8064,-.2837,5.4318],[-.2055,1.0049,.7754,-.2853,5.4182],[-.1997,1.0044,.7402,-.2781,5.3944],[-.1943,1.0041,.6999,-.2622,5.3599],[-.1891,1.004,.6544,-.2383,5.3151],[-.1844,1.0041,.6032,-.207,5.2613],[-.18,1.0044,.5462,-.1694,5.2002],[-.176,1.0049,.4838,-.1266,5.2686],[-.1725,1.0056,.4166,-.0801,5.0657],[-.1694,1.0065,.3456,-.0313,5.0173],[-.1669,1.0077,.2724,.019,4.9319],[-.1649,1.009,.1983,.0694,4.8727],[-.1634,1.0105,.125,.1195,4.8224],[-.1625,1.0122,.0544,.1687,4.7838],[-.1623,1.0141,-.012,.217,4.7591],[-.1627,1.0161,-.0728,.2644,4.7502],[-.1638,1.0184,-.1272,.3114,4.7582],[-.1653,1.0208,-.1752,.3585,4.7835],[-.1669,1.0234,-.2172,.4066,4.8266],[-.1685,1.0261,-.2539,.4563,4.8872],[-.1701,1.0291,-.2864,.508,4.9642],[-.1718,1.0321,-.3154,.5617,5.0551],[-.1734,1.0353,-.342,.6171,5.1567],[-.175,1.0387,-.3672,.6732,5.2651],[-.1766,1.0421,-.3919,.7291,5.3767],[-.1782,1.0457,-.4166,.7836,5.4882],[-.1798,1.0495,-.442,.8357,5.5967],[-.1814,1.0533,-.4684,.8841,5.6996],[-.183,1.0572,-.4957,.9277,5.7948],[-.1846,1.0612,-.5237,.9657,5.8801],[-.1862,1.0653,-.552,.9981,6.0607],[-.1878,1.0695,-.5803,1.0248,6.1592],[-.1894,1.0737,-.6081,1.0457,6.0618],[-.191,1.078,-.6346,1.0614,6.0957],[-.1926,1.0824,-.6592,1.0725,6.1173],[-.1942,1.0867,-.6815,1.0794,6.1283],[-.1958,1.0911,-.7014,1.0833,6.1305],[-.1974,1.0956,-.7189,1.0848,6.1258],[-.199,1.1,-.734,1.0848,6.1164]],[[.6368,.87,.5401,-.3522,6.0001],[.637,.8656,.5397,-.3523,5.9962],[.6378,.8611,.5391,-.3523,5.9912],[.6392,.8567,.5382,-.3522,5.9851],[.6411,.8524,.537,-.3522,5.9777],[.6435,.848,.5354,-.3523,5.9687],[.6464,.8437,.5333,-.3526,5.958],[.6497,.8395,.5309,-.3534,5.9452],[.6534,.8353,.5282,-.355,5.9302],[.6576,.8312,.5254,-.3577,5.913],[.6621,.8272,.5228,-.3616,5.8936],[.667,.8233,.5206,-.3672,5.8722],[.6722,.8195,.5188,-.3746,5.8492],[.6777,.8157,.5176,-.3839,5.8249],[.6834,.8121,.5169,-.3952,5.7998],[.6894,.8087,.5166,-.4084,5.7746],[.6956,.8053,.5166,-.4235,5.75],[.702,.8021,.5166,-.4405,5.7263],[.7085,.7991,.5163,-.4592,5.7044],[.7152,.7961,.5152,-.4798,5.6844],[.722,.7934,.5131,-.5018,5.6666],[.7289,.7908,.5094,-.5247,5.6506],[.7358,.7884,.5039,-.548,5.636],[.7427,.7861,.4959,-.571,5.6223],[.7497,.7841,.4852,-.593,5.609],[.7566,.7822,.4715,-.6136,5.5953],[.7635,.7805,.455,-.632,5.5808],[.7703,.779,.436,-.6476,5.5648],[.777,.7777,.415,-.66,5.5467],[.7836,.7765,.3926,-.669,5.5259],[.79,.7756,.3695,-.6747,5.5024],[.7962,.7749,.3463,-.677,5.4762],[.8022,.7744,.3237,-.6764,5.448],[.808,.7741,.3024,-.6731,5.4186],[.8135,.774,.2829,-.6678,5.389],[.8187,.7741,.2657,-.6612,5.3599],[.8236,.7744,.251,-.6543,5.3322],[.8281,.7749,.2389,-.6475,5.3064],[.8323,.7756,.2296,-.6412,5.2828],[.8361,.7765,.2228,-.6354,5.2619],[.8395,.7777,.2184,-.6302,5.2438],[.8424,.779,.2164,-.6258,5.2285],[.8448,.7805,.2167,-.6223,5.2158],[.8468,.7822,.2191,-.6201,5.2056],[.8482,.7841,.2235,-.6193,5.197],[.849,.7861,.2298,-.6199,5.1891],[.8493,.7884,.2376,-.6216,5.1812],[.849,.7908,.2466,-.6241,5.1727],[.848,.7934,.2564,-.6267,5.1638],[.8465,.7961,.2664,-.6288,5.1545],[.8449,.7991,.2763,-.6298,5.1458],[.8433,.8021,.2859,-.629,5.1384],[.8416,.8053,.295,-.626,5.1334],[.84,.8087,.3038,-.6206,5.1317],[.8384,.8121,.3122,-.6126,5.1341],[.8368,.8157,.3204,-.6022,5.1412],[.8352,.8195,.3286,-.5898,5.1534],[.8336,.8233,.337,-.5756,5.1708],[.832,.8272,.3459,-.56,5.193],[.8304,.8312,.3554,-.5436,5.2193],[.8288,.8353,.3656,-.5271,5.2488],[.8272,.8395,.3764,-.5115,5.2804],[.8256,.8437,.3878,-.4971,5.3132],[.824,.848,.3993,-.4843,5.3461],[.8224,.8524,.4105,-.473,5.3782],[.8208,.8567,.4207,-.4632,5.4085],[.8192,.8611,.4296,-.4546,5.4361],[.8176,.8656,.4369,-.447,5.4601],[.816,.87,.4425,-.4401,5.48]],[[-.957,.68,.7757,.3929,4.4332],[-.9558,.6756,.7768,.3875,4.4413],[-.9538,.6711,.7782,.3809,4.4509],[-.9509,.6667,.78,.3729,4.4621],[-.9474,.6624,.7822,.3637,4.4745],[-.9431,.658,.7851,.3534,4.4879],[-.9382,.6537,.7886,.3424,4.502],[-.9328,.6495,.7931,.331,4.5162],[-.9267,.6453,.7988,.3199,4.5303],[-.9202,.6412,.8056,.3094,4.5439],[-.9132,.6372,.8137,.3,4.5567],[-.9059,.6333,.8231,.2917,4.5683],[-.8981,.6295,.8338,.2844,4.5787],[-.8901,.6257,.8455,.278,4.5878],[-.8818,.6221,.8581,.2722,4.5955],[-.8733,.6187,.8714,.2666,4.602],[-.8646,.6153,.8853,.2609,4.6075],[-.8559,.6121,.8994,.2543,4.6121],[-.847,.6091,.9136,.2465,4.6162],[-.8382,.6061,.9277,.2373,4.6202],[-.8294,.6034,.9415,.2266,4.6245],[-.8207,.6008,.955,.2141,4.6293],[-.8121,.5984,.9681,.1993,4.635],[-.8036,.5961,.9807,.1817,4.6416],[-.7954,.5941,.9929,.1606,4.6489],[-.7875,.5922,1.0044,.1353,4.6568],[-.7799,.5905,1.0151,.1054,4.6647],[-.7727,.589,1.0248,.0703,4.6717],[-.7659,.5877,1.0332,.0295,4.6771],[-.7595,.5865,1.0397,-.0172,4.68],[-.7537,.5856,1.0438,-.0701,4.6797],[-.7485,.5849,1.045,-.129,4.6758],[-.7438,.5844,1.0431,-.1932,4.6681],[-.7398,.5841,1.0379,-.2615,4.657],[-.7366,.584,1.0291,-.3324,4.6426],[-.734,.5841,1.0168,-.4044,4.6255],[-.7323,.5844,1.0013,-.4752,4.6071],[-.7315,.5849,.9834,-.5424,4.589],[-.7315,.5856,.9647,-.6024,4.5726],[-.7325,.5865,.9465,-.6518,4.5586],[-.7341,.5877,.9304,-.6877,4.5471],[-.7357,.589,.9173,-.7089,4.5382],[-.7373,.5905,.9073,-.7153,4.5319],[-.7389,.5922,.8999,-.7082,4.5283],[-.7405,.5941,.8946,-.6893,4.5276],[-.7421,.5961,.891,-.6606,4.53],[-.7437,.5984,.8889,-.6237,4.536],[-.7453,.6008,.8882,-.58,4.5461],[-.7469,.6034,.8889,-.5311,4.6469],[-.7485,.6061,.891,-.4788,4.6082],[-.7501,.6091,.8946,-.4249,4.6037],[-.7517,.6121,.8997,-.3705,4.6312],[-.7534,.6153,.9062,-.316,4.6626],[-.755,.6187,.9142,-.261,4.6978],[-.7566,.6221,.9239,-.2051,4.7366],[-.7582,.6257,.9352,-.148,4.7783],[-.7598,.6295,.9484,-.0891,4.8224],[-.7614,.6333,.9636,-.0278,4.868],[-.763,.6372,.9806,.0362,4.9139],[-.7646,.6412,.9986,.1029,4.9589],[-.7662,.6453,1.0166,.1708,5.0018],[-.7678,.6495,1.0333,.2378,5.0415],[-.7694,.6537,1.0476,.3019,5.0767],[-.771,.658,1.0587,.3615,5.1056],[-.7726,.6624,1.0669,.4159,5.1274],[-.7742,.6667,1.0728,.4646,5.1422],[-.7758,.6711,1.077,.508,5.1508],[-.7774,.6756,1.0801,.5461,5.1545],[-.779,.68,1.0824,.5786,5.1544]],[[.6911,.83,.6983,-.6232,5.4471],[.6911,.8256,.6981,-.6246,5.443],[.6918,.8211,.6976,-.6268,5.4378],[.693,.8167,.6969,-.6296,5.4312],[.6948,.8124,.696,-.6332,5.4228],[.6972,.808,.6947,-.6375,5.4124],[.7001,.8037,.6932,-.6425,5.3995],[.7035,.7995,.6916,-.6479,5.3838],[.7074,.7953,.6901,-.6537,5.3651],[.7117,.7912,.6889,-.6596,5.3434],[.7164,.7872,.6882,-.6656,5.3186],[.7215,.7833,.6881,-.6716,5.291],[.7269,.7795,.6888,-.6779,5.2607],[.7326,.7757,.6902,-.6843,5.2281],[.7387,.7721,.6923,-.6912,5.1939],[.745,.7687,.6949,-.6987,5.1586],[.7515,.7653,.6977,-.7075,5.1229],[.7582,.7621,.7006,-.7178,5.0873],[.7651,.7591,.7031,-.7302,5.0525],[.7721,.7561,.7052,-.745,5.0187],[.7792,.7534,.7065,-.7623,4.9862],[.7864,.7508,.7069,-.782,4.9553],[.7937,.7484,.7065,-.8036,4.9257],[.801,.7461,.7054,-.8265,4.8974],[.8083,.7441,.7037,-.85,4.8703],[.8155,.7422,.7018,-.8735,4.8445],[.8227,.7405,.7001,-.8963,4.8198],[.8297,.739,.6989,-.9179,4.796],[.8367,.7377,.6985,-.9381,4.7729],[.8434,.7365,.6992,-.9567,4.7503],[.85,.7356,.7009,-.9735,4.7281],[.8564,.7349,.7038,-.9884,4.7064],[.8625,.7344,.7079,-1.0017,4.6862],[.8684,.7341,.7137,-1.0131,4.6687],[.8739,.734,.7217,-1.0229,4.655],[.8791,.7341,.733,-1.0311,4.6457],[.884,.7344,.7482,-1.0374,4.6414],[.8884,.7349,.7676,-1.0415,4.6424],[.8924,.7356,.7913,-1.043,4.6492],[.896,.7365,.8191,-1.0415,4.6622],[.8991,.7377,.8506,-1.037,4.6816],[.9017,.739,.8852,-1.0295,4.7075],[.9037,.7405,.9223,-1.0193,4.74],[.9052,.7422,.9615,-1.007,4.7793],[.906,.7441,1.0021,-.9932,4.8542],[.9062,.7461,1.0437,-.9787,4.8796],[.9058,.7484,1.0859,-.964,4.9413],[.9047,.7508,1.1285,-.9495,5.011],[.9031,.7534,1.1713,-.9359,5.0888],[.9015,.7561,1.2143,-.9236,5.1743],[.8999,.7591,1.2576,-.9132,5.2664],[.8982,.7621,1.3011,-.9051,5.3638],[.8966,.7653,1.345,-.9001,5.4647],[.895,.7687,1.3892,-.8982,5.5671],[.8934,.7721,1.4334,-.8998,5.6691],[.8918,.7757,1.477,-.9048,5.769],[.8902,.7795,1.5193,-.9131,5.865],[.8886,.7833,1.5591,-.9241,5.9561],[.887,.7872,1.5954,-.9377,6.0405],[.8854,.7912,1.6279,-.9534,6.1164],[.8838,.7953,1.6562,-.9706,6.1828],[.8822,.7995,1.6802,-.9887,6.2394],[.8806,.8037,1.7004,-1.007,6.2863],[.879,.808,1.717,-1.0244,6.3243],[.8774,.8124,1.7305,-1.0402,6.3542],[.8758,.8167,1.7414,-1.0538,6.3771],[.8742,.8211,1.7501,-1.0647,6.3944],[.8726,.8256,1.757,-1.0729,6.4072],[.871,.83,1.7626,-1.0786,6.417]],[[-.8896,.82,.551,.4679,5.0323],[-.8901,.8156,.5514,.464,5.0372],[-.8897,.8111,.552,.4591,5.0431],[-.8885,.8067,.553,.4532,5.05],[-.8866,.8024,.5543,.4463,5.0577],[-.884,.798,.5561,.4384,5.0658],[-.8808,.7937,.5587,.4297,5.0739],[-.877,.7895,.5622,.4203,5.0816],[-.8726,.7853,.5668,.4108,5.0885],[-.8677,.7812,.5729,.4015,5.0943],[-.8623,.7772,.5806,.3929,5.0988],[-.8565,.7733,.5899,.3854,5.1017],[-.8502,.7695,.6009,.379,5.1031],[-.8436,.7657,.6134,.3737,5.103],[-.8366,.7621,.6271,.3694,5.1019],[-.8294,.7587,.6417,.366,5.1001],[-.8219,.7553,.6569,.3632,5.0982],[-.8142,.7521,.6721,.3607,5.0967],[-.8063,.7491,.687,.3581,5.0964],[-.7983,.7461,.701,.3552,5.0976],[-.7902,.7434,.7137,.3516,5.1006],[-.782,.7408,.7246,.3472,5.1057],[-.7739,.7384,.7334,.342,5.113],[-.7657,.7361,.7397,.336,5.1226],[-.7576,.7341,.7434,.329,5.1341],[-.7497,.7322,.7445,.321,5.1473],[-.7418,.7305,.7429,.3117,5.1616],[-.7342,.729,.7387,.3009,5.1764],[-.7268,.7277,.732,.2879,5.1912],[-.7196,.7265,.7231,.2715,5.2054],[-.7127,.7256,.7123,.2504,5.2189],[-.7062,.7249,.7,.2234,5.2315],[-.7001,.7244,.6867,.1901,5.2429],[-.6944,.7241,.673,.1503,5.2531],[-.6891,.724,.6594,.1044,5.262],[-.6844,.7241,.6466,.0531,5.2697],[-.6802,.7244,.6352,-.0025,5.2764],[-.6765,.7249,.6256,-.0606,5.2827],[-.6735,.7256,.6182,-.1191,5.2891],[-.6712,.7265,.6132,-.176,5.2962],[-.6695,.7277,.611,-.229,5.3042],[-.6686,.729,.6114,-.2762,5.3134],[-.6684,.7305,.6143,-.3166,5.3242],[-.6691,.7322,.6195,-.3495,5.3363],[-.6705,.7341,.6269,-.375,5.3499],[-.6721,.7361,.636,-.3934,5.3647],[-.6737,.7384,.6467,-.4059,5.3807],[-.6753,.7408,.6586,-.4137,5.3976],[-.6769,.7434,.6715,-.4181,5.415],[-.6785,.7461,.6857,-.4202,5.4327],[-.6801,.7491,.7008,-.4208,5.4507],[-.6818,.7521,.717,-.4201,5.4691],[-.6834,.7553,.7339,-.4176,5.4886],[-.685,.7587,.7515,-.4125,5.5096],[-.6866,.7621,.7699,-.4042,5.533],[-.6882,.7657,.7895,-.3921,5.5593],[-.6898,.7695,.8101,-.3757,5.5887],[-.6914,.7733,.8319,-.3551,5.6215],[-.693,.7772,.8549,-.3308,5.6579],[-.6946,.7812,.8788,-.3036,5.6978],[-.6962,.7853,.9036,-.2748,5.7409],[-.6978,.7895,.9287,-.2456,5.7867],[-.6994,.7937,.9536,-.2176,5.8344],[-.701,.798,.9777,-.1921,5.8827],[-.7026,.8024,1.0006,-.17,5.9306],[-.7042,.8067,1.0219,-.1519,5.9767],[-.7058,.8111,1.041,-.138,6.02],[-.7074,.8156,1.0579,-.1284,6.0594],[-.709,.82,1.0722,-.1226,6.0943]],[[-.7933,.68,.9514,.4792,5.1231],[-.7912,.6756,.9528,.473,5.1302],[-.7885,.6711,.9545,.4655,5.1388],[-.785,.6667,.9565,.4565,5.1487],[-.781,.6624,.9589,.4463,5.1597],[-.7763,.658,.9618,.4351,5.1713],[-.7711,.6537,.9655,.4234,5.1831],[-.7654,.6495,.9701,.4115,5.1948],[-.7592,.6453,.9759,.4,5.2059],[-.7527,.6412,.983,.3892,5.2162],[-.7457,.6372,.9915,.3793,5.2254],[-.7385,.6333,1.0014,.3702,5.2333],[-.7309,.6295,1.0125,.3619,5.2401],[-.7231,.6257,1.0247,.3542,5.2458],[-.7151,.6221,1.0376,.3468,5.2508],[-.7069,.6187,1.0509,.3394,5.2552],[-.6986,.6153,1.0641,.3316,5.2593],[-.6902,.6121,1.0768,.3231,5.2634],[-.6818,.6091,1.0884,.3132,5.268],[-.6734,.6061,1.0984,.3019,5.2734],[-.6651,.6034,1.1064,.2888,5.2799],[-.6568,.6008,1.1124,.2737,5.2877],[-.6487,.5984,1.116,.2559,5.2966],[-.6408,.5961,1.1173,.2346,5.3063],[-.6331,.5941,1.1162,.2089,5.3165],[-.6256,.5922,1.1128,.178,5.3262],[-.6185,.5905,1.1073,.1412,5.3338],[-.6117,.589,1.0994,.0982,5.3375],[-.6053,.5877,1.0889,.0483,5.3356],[-.5993,.5865,1.0751,-.0088,5.3271],[-.5938,.5856,1.0578,-.0732,5.311],[-.5888,.5849,1.0364,-.1445,5.2865],[-.5844,.5844,1.0105,-.2221,5.2532],[-.5806,.5841,.9791,-.3049,5.2108],[-.5774,.584,.9413,-.3915,5.1592],[-.5749,.5841,.8963,-.4802,5.0992],[-.5731,.5844,.8436,-.5686,5.0324],[-.5721,.5849,.7834,-.6548,4.9608],[-.572,.5856,.7164,-.7367,4.887],[-.5726,.5865,.644,-.8123,4.8155],[-.5741,.5877,.5674,-.8804,4.7516],[-.5757,.589,.4877,-.9414,4.7003],[-.5773,.5905,.4058,-.9962,4.6675],[-.5789,.5922,.3231,-1.0459,4.6584],[-.5805,.5941,.2408,-1.0918,4.6765],[-.5821,.5961,.1601,-1.1353,4.7217],[-.5837,.5984,.0826,-1.1773,4.7905],[-.5853,.6008,.0089,-1.2175,4.8781],[-.5869,.6034,-.0608,-1.2546,4.9779],[-.5885,.6061,-.1272,-1.2867,5.0823],[-.5901,.6091,-.1908,-1.3118,5.1839],[-.5917,.6121,-.2522,-1.328,5.8298],[-.5934,.6153,-.3123,-1.3333,5.3572],[-.595,.6187,-.3728,-1.3262,6.0037],[-.5966,.6221,-.4349,-1.3053,6.4875],[-.5982,.6257,-.4991,-1.2704,6.564],[-.5998,.6295,-.5657,-1.222,6.1965],[-.6014,.6333,-.6342,-1.1619,5.5013],[-.603,.6372,-.7036,-1.0932,5.4776],[-.6046,.6412,-.773,-1.0196,5.4416],[-.6062,.6453,-.8414,-.9454,5.398],[-.6078,.6495,-.908,-.8749,5.3512],[-.6094,.6537,-.9713,-.812,5.3058],[-.611,.658,-1.0296,-.7587,5.3385],[-.6126,.6624,-1.0815,-.7162,5.2667],[-.6142,.6667,-1.126,-.6847,5.2154],[-.6158,.6711,-1.1627,-.6636,5.2053],[-.6174,.6756,-1.1915,-.6509,5.2042],[-.619,.68,-1.2135,-.6444,5.209]],[[-.8271,.8,.6074,.2725,5.1742],[-.8262,.7956,.6068,.2682,5.1841],[-.8247,.7911,.6057,.2624,5.1963],[-.8226,.7867,.6043,.2551,5.2105],[-.8199,.7824,.6026,.2464,5.2262],[-.8166,.778,.6008,.2363,5.2426],[-.8127,.7737,.599,.2249,5.2587],[-.8084,.7695,.5975,.2126,5.2735],[-.8036,.7653,.5966,.1999,5.2861],[-.7984,.7612,.5967,.1873,5.2958],[-.7928,.7572,.5981,.175,5.302],[-.7868,.7533,.6011,.1633,5.3042],[-.7805,.7495,.6056,.1525,5.3024],[-.7739,.7457,.6119,.1426,5.2966],[-.767,.7421,.6198,.1337,5.2872],[-.76,.7387,.6292,.1256,5.2746],[-.7527,.7353,.6399,.1183,5.2597],[-.7453,.7321,.6517,.1114,5.2431],[-.7377,.7291,.6646,.1047,5.2257],[-.7301,.7261,.6784,.0978,5.2083],[-.7224,.7234,.6932,.0905,5.1918],[-.7147,.7208,.7093,.0827,5.1767],[-.707,.7184,.7267,.0743,5.1636],[-.6993,.7161,.7457,.0653,5.1527],[-.6918,.7141,.7666,.056,5.1438],[-.6843,.7122,.7897,.0466,5.1367],[-.677,.7105,.8152,.0377,5.1308],[-.6699,.709,.8431,.0296,5.1254],[-.663,.7077,.8733,.0226,5.1198],[-.6564,.7065,.9059,.017,5.1135],[-.65,.7056,.9403,.0129,5.1059],[-.644,.7049,.9762,.0105,5.0968],[-.6383,.7044,1.013,.0096,5.086],[-.633,.7041,1.0501,.0099,5.0733],[-.6282,.704,1.0868,.0111,5.0585],[-.6238,.7041,1.1225,.0129,5.0419],[-.6199,.7044,1.1565,.0151,5.0239],[-.6165,.7049,1.1882,.0175,5.0049],[-.6137,.7056,1.2173,.0202,4.9857],[-.6115,.7065,1.2436,.0232,4.9669],[-.6099,.7077,1.2671,.0267,4.9499],[-.609,.709,1.2875,.0312,4.9362],[-.6088,.7105,1.3053,.0367,4.9271],[-.6093,.7122,1.3212,.0437,4.9237],[-.6105,.7141,1.3359,.0529,4.9266],[-.6121,.7161,1.3502,.0651,4.9365],[-.6137,.7184,1.3643,.0813,4.9538],[-.6153,.7208,1.3787,.1024,4.9792],[-.6169,.7234,1.3936,.1294,5.0127],[-.6185,.7261,1.4095,.1632,5.054],[-.6201,.7291,1.4264,.2041,5.1025],[-.6218,.7321,1.4445,.2517,5.157],[-.6234,.7353,1.4634,.3049,5.2163],[-.625,.7387,1.4829,.3624,5.2786],[-.6266,.7421,1.5024,.4226,5.3421],[-.6282,.7457,1.5214,.4838,5.4049],[-.6298,.7495,1.5396,.5446,5.4654],[-.6314,.7533,1.5565,.6033,5.522],[-.633,.7572,1.5717,.6585,5.5734],[-.6346,.7612,1.5852,.7092,5.6189],[-.6362,.7653,1.5968,.7545,5.6581],[-.6378,.7695,1.6065,.7939,5.6907],[-.6394,.7737,1.6143,.8272,5.7167],[-.641,.778,1.6206,.8547,5.7366],[-.6426,.7824,1.6255,.8772,5.751],[-.6442,.7867,1.6289,.8956,5.7606],[-.6458,.7911,1.6309,.9109,5.7662],[-.6474,.7956,1.6316,.9239,5.7683],[-.649,.8,1.6316,.9352,5.7674]]];var{sin:pc,cos:mc,PI:XS,min:ef,max:ex}=Math,qS=n=>String(n).padStart(2,"0"),tx=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+n+'"/></svg>';function nx({floor:n,render:e,gl:t,sound:i}){let s=document.createElement("dialog");s.id="moveBook",s.setAttribute("aria-labelledby","moveTitle"),s.innerHTML=`<canvas width="900" height="1600" aria-label="\u56FA\u6709\u653B\u6483\u306E\u7ACB\u4F53\u30D7\u30EC\u30D3\u30E5\u30FC"></canvas>
 <div class="moveHead"><div class="moveTop"><b>\u8831\u6BD2\u3000\uFF0F\u3000\u56FA\u6709\u6280\u56F3\u9451</b>
 <button id="mvSound">\u97F3\u3092\u51FA\u3059</button>
 <button id="mvClose" autofocus aria-label="\u9589\u3058\u3066\u5BFE\u6226\u306B\u623B\u308B">${tx("M6 6l12 12M6 18L18 6")}</button></div>
 <div class="moveSpecies"><span id="mvIndex"></span><span id="mvSpecies"></span></div>
 <h2 id="moveTitle"></h2></div>
 <div class="moveBottom">
 <p id="mvCaption"></p>
 <div class="mvTrack"><i></i></div>
 <div class="moveControls">
 <button id="mvRepeat">${tx("M3 4v6h6M4 9a9 9 0 1 1 0 7")}\u3082\u3046\u4E00\u5EA6</button>
 <button id="mvSpeed">0.5\u500D\u901F</button><button id="mvPlay">\u4E00\u6642\u505C\u6B62</button>
 <button id="mvAll">\u9023\u7D9A\u518D\u751F</button></div>
 <div class="movePick">${Ut.map(q=>'<button style="--stone:'+q.accent+'" title="'+q.name+'" aria-label="'+q.name+'\u306E\u56FA\u6709\u6280"><img src="'+q.icon+'?v=17" alt=""><span>'+(q.lot===3?"\u30DE\u30F3\u30C7\u30A3\u30D6":q.short)+"</span></button>").join("")}</div></div>`,document.querySelector("main").append(s);let r=q=>s.querySelector("#"+q),o=[...s.querySelectorAll(".movePick button")],a=s.querySelector("canvas").getContext("2d"),l=s.querySelector(".mvTrack i");a.setTransform(2,0,0,2,0,0);let c=a.createRadialGradient(225,335,28,225,335,390);for(let[q,ae]of[[0,"#190c0005"],[.43,"#120c0625"],[.61,"#10080685"],[.93,"#060805de"],[1,"#060805fa"]])c.addColorStop(q,ae);let u=a.createRadialGradient(0,0,.05,0,0,1);u.addColorStop(0,"#060302d9"),u.addColorStop(1,"#04030200");let f=new hr,h=new Ei(-1,1,1,-1,.01,90),p=new $,x=new Ri(16772042,2.24),M=new Ri(13035775,2.46),g=new Ri(16767902,.84);if(x.position.set(-4,13,-5),M.position.set(4,4,-6),g.position.set(2,3,7),f.add(x,M,g,new Eo(16775663,11638910,1.25)),t){x.castShadow=!0,x.shadow.mapSize.set(1024,1024),x.shadow.normalBias=.009,x.shadow.bias=-22e-5,Object.assign(x.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:32}),x.shadow.camera.updateProjectionMatrix();let q=new ln(new pr(32,32),new To({opacity:.56}));q.rotation.x=-XS/2,q.receiveShadow=!0,q.position.y=-.007,f.add(q)}let m=0,T,v,S,b,y,d=0,_=0,w=0,A=!0,R=.78,P=!1,C;function L(){b&&(f.remove(b.root,y.root),b.dispose(),y.dispose(),b=y=null)}function U(){let q=document.getElementById("audioBtn");r("mvSound").textContent=q.textContent,r("mvSound").setAttribute("aria-pressed",q.getAttribute("aria-pressed")||"false"),r("mvSpeed").textContent=R+"\u500D\u901F",r("mvAll").setAttribute("aria-pressed",String(A)),r("mvPlay").textContent=P?"\u518D\u751F":"\u4E00\u6642\u505C\u6B62"}function k(q){if(!b||m!==q){L(),m=q;let ae=Ut[m];T=tr[m],v={lot:m,i:ae.actor,id:1,side:1,r:1,age:1},S={i:3,id:2,r:.64,age:1},b=ka(m,!0),y=Oa(3);for(let ce of[b,y])ce.root.traverse(W=>{W.isMesh&&(W.castShadow=!0,W.receiveShadow=!0)}),f.add(ce.root);r("mvIndex").textContent=qS(m+1)+" / 10",r("mvSpecies").textContent=ae.name,r("moveTitle").textContent=T.name,r("mvCaption").textContent=T.caption,s.style.setProperty("--stone",ae.accent),o.forEach((ce,W)=>ce.setAttribute("aria-pressed",String(W===q)))}d=-T.wind,P=!1,_=performance.now(),C=null,U(),B()}function F(q,ae,ce){ae.root.position.set(q.x,q.up||0,q.y),ae.root.scale.setScalar(q.r),ae.root.rotation.set(q.bank||0,-q.a,q.pitch||0,"YXZ"),ae.pose(q,ce)}function B(){let q=ef(1,ex(0,(d+T.wind)/(T.duration+T.wind))),ae=Qg[m],ce=q*(ae.length-1),W=Math.floor(ce),he=ae[ef(W+1,ae.length-1)],[oe,xe,ve,Se,K]=ae[W].map((ge,Ce)=>ge+(ce-W)*(he[Ce]-ge));G0(v,S,ef(d,T.duration)),F(v,b,1+q*2.27),F(S,y,1+q*2.27);let V=450/K,ne=d-T.duration*T.release,we=ne<0?0:Math.exp(-ne*15),Me=ve-(225+we*3*pc(ne*118))/V,re=Se-(316+we*4*mc(ne*110))/V;Object.assign(h,{left:Me,right:Me+K,top:-re,bottom:-re-800/V}),h.position.set(-pc(oe)*mc(xe)*16,16*pc(xe),16*mc(oe)*mc(xe)),h.lookAt(0,0,0),h.updateProjectionMatrix(),h.updateMatrixWorld(),a.fillStyle="#160e08",a.fillRect(0,0,450,800),a.save(),a.translate(-Me*V,-re*V),a.scale(V,V*pc(xe)),a.rotate(-oe),a.drawImage(n,-6.8,-14.2,15.9,28.24);for(let ge of[v,S])a.save(),a.translate(ge.x,ge.y),a.rotate(ge.a),a.scale(ge.r*1.7,ge.r*.8),a.fillStyle=u,a.globalAlpha=1/(1+3*ge.up),a.fillRect(-1,-1,2,2),a.restore();if(a.restore(),a.fillStyle=c,a.fillRect(0,0,450,800),a.drawImage(e(f,h),0,0,450,800),ne>=0&&ne<.34){C??=[S.x,S.y];let ge=ne/.34;a.save(),a.globalAlpha=.92*(1-ge)**2;for(let Ce=0;Ce<35;Ce++){let ke=Ce*2.39,We=.36+Ce*41%17*.095,at=We*(.46+ge);p.set(C[0]+at*mc(ke),.12+4*ge*(1-ge)*We*.36,C[1]+at*pc(ke)).project(h),a.fillStyle=Ce%4===0?"#e0b274":Ce%2===0?"#402413":"#b98046";let Ue=1.12+Ce*7%4*.7;a.fillRect((1+p.x)*225,(1-p.y)*400,Ue,Ue*.86)}a.restore()}l.style.transform="scaleX("+q+")"}function O(q){if(!s.open)return;let ae=ex(0,ef(.095,(q-_)/1e3));if(_=q,!P&&!document.hidden){let ce=d;if(d+=ae*R,d>=T.duration+.3)k(A?(m+1)%Ut.length:m);else{for(let[W,he]of[0,T.hit*T.duration,T.release*T.duration].entries())ce<he&&d>=he&&i(v.i,W,m);B()}}w=requestAnimationFrame(O)}function X(q=-1){s.open||document.querySelector("dialog[open]")||(A=q<0,R=.75,s.showModal(),k(A?0:q),w=requestAnimationFrame(O))}return o.forEach((q,ae)=>q.onclick=()=>{A=!1,k(ae)}),r("mvClose").onclick=()=>s.close(),r("mvPlay").onclick=()=>{P=!P,U()},r("mvRepeat").onclick=()=>{A=!1,k(m)},r("mvSpeed").onclick=()=>{R=R===.75?.5:R===.5?.25:R===.25?1:.75,U()},r("mvAll").onclick=()=>{A=!A,P=!1,U()},r("mvSound").onclick=async()=>{await document.getElementById("audioBtn").onclick(),U()},s.onclose=()=>{cancelAnimationFrame(w),L()},{show:X,open:()=>s.open}}var{cos:wr,sin:Tt,sqrt:tf,atan2:Tr,abs:RA,min:xc,max:Ji,PI:Qr}=Math,eo=n=>xc(1,Ji(0,n)),_t=n=>(n=eo(n),n*n*(3-2*n)),i0=(...n)=>new $(...n),Nn=136,YS=6.8,Ci=YS/Nn;function ix(n){let e=_t((n-.12)/2.34),t=(1-.31*_t((n-3.56)/1.92))*(1-.992*_t((n-4.98)/1.9)),i=1-_t(n/.37),s=.024*Math.exp(-((n-.63)**2)/.16);return[(.152+.115*e-.026*i+s)*t,(.178+.135*e-.041*i+.4*s)*t]}var gc=Math.round(3.5/Ci),Ii=(n,e,t)=>n+(e-n)*t;function ZS(){let n=Array.from({length:Nn+1},()=>i0()),e=n.map(()=>new an),t=new ci,i=new Float64Array(Nn),s=i.slice(),r=i.slice(),o=i.slice();function a(l,c,u,f,h,p,x,M={},g=null){let m=M.side||1,T=M.style===1,v=M.style===3,S=M.style===2,b=M.release||0,y=M.beat||0,d=S?_t(b/.15)*(1-_t((b-.15)/.18)):0,_=T?m*(f-.36*Tt(Qr*b)):0,w=v?f:0,A=Tt(Qr*b)*h;h=eo(h*(1-.54*d)+y*.275),f=eo(f+.57*d);let R=1-Ji(f,h),P=c+.11*Tt(.73*l),C=u*(1-Ji(f,h)),L=.852+.047*Tt(2.35*l)*R+.042*C*Tt(2*P-.8)+.278*f-.318*h+.074*p+.354*w-(T?.29*f:0)+.092*y-.465*C,U=.138-.39*f+1.411*h-.16*p-.167*w+.072*Tt(c*.69)*R+.043*C*Tt(2*P),k=.063*Tt(c*1.25)+C*.1*Tt(P-.65)+.088*f-.122*x-.38*_+.104*y*m-.084*w,F=.006+.029*Tt(l*2.7)+.084*f-.1*h+.12*p+.126*w+.114*y-.14*A,B=Ii(.224*Tt(c+.32),-.325*wr(P-.36),C)*(1-h)+.046*f-.034-.355*_+.055*y*m,O=Ii(.232*Tt(c-.33),.276*Tt(P),C)*(1-h)+.048*f+.445*_+.079*y*m;n[0].set(U,L,O),e[0].setFromEuler(t.set(k,B,F,"YZX"));let X=0,q=1.91+.53*f-.29*h+.34*w;for(let re=0;re<=Nn;re++){let ge=re*Ci,Ce=ix(ge)[0]*.887+.005,ke=_t((ge-.045)/q),We=(1-_t((ge-4.9)/1.9))*.026*C*(.5+.5*Tt(2*(P-2.2*ge)-1.2))**2;n[re].y=(L-F*ge*(1-ke))*(1-ke)+(Ce+We)*ke,re&&(i[re-1]=n[re].y-n[re-1].y,s[re-1]=tf(Ji(1e-5,Ci*Ci-i[re-1]**2)),re<=gc&&(X+=s[re-1]))}let ae=-1.72+.125*R*Tt(c-2.9),ce=.02+.216*R*Tt(c-2.8),W=U-ae,he=ce-O,oe=tf(W*W+he*he),xe=0;for(let re=0;re<gc;re++){let ge=(xe+.5*s[re])/X;r[re]=Tt(ge*2*Qr)*(.94-.125*wr(c*.81))+.19*Tt(ge*Qr*3)*Tt(.84*c)+.22*Tt(ge*Qr*2.52-c)*Tt(Qr*ge)*R+.057*Tt(ge*4*Qr)+.105*_*Tt(ge*Qr*2.9),xe+=s[re]}let ve=0,Se=2.7,K=0,V=0;for(let re=0;re<13;re++){let ge=(ve+Se)/2;K=V=0;for(let Ce=0;Ce<gc;Ce++){let ke=ge*r[Ce];K+=s[Ce]*wr(ke),V+=s[Ce]*Tt(ke)}K*K+V*V>oe*oe?ve=ge:Se=ge}let ne=Tr(he,W)-Tr(V,K),we=(ve+Se)*.5;for(let re=0;re<Nn;re++){let ge=Ci*(re+.5),Ce=ge-gc*Ci,ke=re<gc?ne+we*r[re]:ne*(1-_t(Ce/.72))-3.73*_t(Ce/2.97)+.38*Tt(c*.81-Ce*2.36-2.7)*_t(Ce/.82)+_t((Ce-2.19)/1.12)*(.53*Tt(c*1.65-3.01*Ce)+.41*f),We=_t((ge-4.84)/1.96),at=_t(ge/1.16),Ue=P-2.19*ge-.18*Tt(1.35*ge-.37*l)-.41*We,Be=-(.62+.48*at-.2*We)*wr(Ue)+(.074+.118*We)*Tt(2*Ue-.46),Ye=u*(1-.35*(1-u)*_t(ge/4.3))*(1-(1-_t((ge-1.5)/2.35))*Ji(h,f)),H=g?g[re]*_t(ge/1.06):0,$e=Ii(ke,Be,Ye)+H;o[re]=Ii(B,$e,_t(ge/.56))}let Me=o[Nn-1];for(let re=Nn-2;re>=0;re--)Me=o[re]=Ii(Me,o[re],.33);Me=B;for(let re=0;re<Nn;re++){let ge=Me=Ii(Me,o[re],.33);n[re+1].x=n[re].x-s[re]*wr(ge),n[re+1].z=n[re].z+s[re]*Tt(ge)}for(let re=1;re<=Nn;re++){let ge=n[re-1],Ce=n[xc(Nn,re+1)],ke=ge.x-Ce.x,We=Ce.z-ge.z;e[re].setFromEuler(t.set(k*(1-_t(re*Ci/1.3))+(.028+.05*u)*Tt(P-2.19*re*Ci),Tr(We,ke),Tr(ge.y-Ce.y,tf(ke*ke+We*We)),"YZX"))}}return a(0,0,0,0,0,0,0),{p:n,q:e,pose:a}}function KS(n,e,t,i){let s=i.act,r=_t(s/.176)*(1-_t((s-.81)/.19));if(!r)return;let o=i.side||1,a=eo(((i.ratio||.72)-.65)/.63),l=_t((s-.13)/.35)*(1-_t((s-.747)/.19)),c=Math.exp(-(((s-.59)/.066)**2)),u=.91+.29*a-.096*l-.05*c,f=_t((s-.027)/.485)*(1-_t((s-.679)/.287)),h=1.23+(5.53-.62*a)*f,p=.47+.53*l+.12*a-.24*c,x=new ci,M=new an,g=(S,b)=>b+Tr(Tt(S-b),wr(S-b)),m=0,T=0,v=0;for(let S=0;S<=Nn;S++){let b=S*Ci,y=n[S],d=ix(b)[0]*.887+.005,_=T,w=m;m=y.x,T=y.z;let A=d+p*(1-_t(b/5.07))+.047*c*(1-_t(b/1.33));if(y.y=Ii(y.y,A,r),!S)y.x=Ii(m,.78+u*Tt(h),r),y.z=Ii(T,o*u*wr(h),r);else{let R=n[S-1];v=g(Tr(T-_,w-m),v);let P=h-(b-.5*Ci)/u,C=Ji(0,-P*u),L=Ji(0,P)+.032*Tt(6.3*t-2.7*b),U=.61*Tt(4.4*t-1.94*C)*_t(C/1.2)-2.47*_t(C/4.2),k=r*(1-(1-r)*.35*_t(b/4.2)),F=Ii(v,o*L+U,k),B=tf(Ji(1e-9,Ci*Ci-(y.y-R.y)**2));y.x=R.x-B*wr(F),y.z=R.z+B*Tt(F)}}for(let S=0;S<=Nn;S++){let b=n[Ji(0,S-1)],y=n[xc(Nn,S+1)],d=b.x-y.x,_=y.z-b.z,w=Tr(_,d),A=Tr(b.y-y.y,Math.hypot(d,_)),R=(1-_t(S*Ci/.87))*l;if(x.setFromQuaternion(e[S],"YZX"),e[S].setFromEuler(x.set(Ii(x.x,o*.11*R,r),w,A,"YZX")),R>0){let P=w+o*(1.435+.112*c);M.setFromEuler(x.set(-.115*o,P,-.34-.466*c,"YZX")),e[S].slerp(M,r*R*.89)}}}var n0=new WeakMap;function JS(n){let e=n.geometry;if(n0.has(e))return n0.get(e);let t=e.getAttribute("_ring"),i=t.count,s=new Float32Array(i*4),r=new Uint16Array(i*4);for(let a=0;a<i;a++){let l=t.getX(a),c=Math.floor(l);if(l<0){r[4*a]=0,r[4*a+1]=Nn+1,s[4*a]=1+l,s[4*a+1]=-l;continue}r[4*a]=c,s[4*a]=1-(l-c),r[4*a+1]=xc(Nn+3,c+1),s[4*a+1]=l-c}e.setAttribute("skinWeight",new Zt(s,4)),e.setAttribute("skinIndex",new Zt(r,4));let o={geo:e};return n0.set(e,o),o}function sx(n){let{geo:e}=JS(n),t=new Cn,i=n.material.clone(),s=new kn(e,i);i.roughness=.52,i.metalness=.008,i.map.anisotropy=8,i.customProgramCacheKey=()=>"pit-viper-v17",i.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 facet = normalize(normal);
   float edgeV = pow(1.0-clamp(facet.z,0.0,1.0),3.);
   float varnish = smoothstep(0.014,0.32,diffuseColor.r);
   float lid = abs(facet.y-.23*facet.x-.42);
   float glint = (1.0-smoothstep(.004,.115,lid))*pow(1.0-abs(clamp(facet.x,-1.,1.)),1.75);
   float flank = max(0.,dot(facet,normalize(vec3(.72,.42,.52))));
   outgoingLight = outgoingLight * vec3(.954,.96,.974)
     + (.21+.79*varnish)*(.045*glint+.064*edgeV+.059*pow(flank,58.))*vec3(.7,.86,1.);
   #include <opaque_fragment>
  `)},i.userData.reptile=12,t.add(s),s.frustumCulled=!1;let{p:r,q:o,pose:a}=ZS(),l=[];function c(A,R,P){let C=new hi;return C.name=A,C.position.copy(R),C.quaternion.copy(P),s.add(C),l.push(C),C}r.forEach((A,R)=>c(R?"Spine."+R:"Skull",A,o[R]));let u=l[0],f=i0(0,0,1),h=new an,p=n.userData.hinges||[[.22,-.065,0],[.683,-.055,0],[.5,-.065,0]],x=["Mandible","Fang","Tongue"].map((A,R)=>{let P=i0(...p[R]),C=c(A,P.clone().applyQuaternion(o[0]).add(r[0]),o[0]);return{point:P,bone:C}}),M=n.userData.bindAngles||[0,0,0];for(let A=0;A<3;A++)x[A].bone.rotateZ(M[A]);let g=x[2].bone;g.scale.x=n.userData.bindTongue||1,s.updateMatrixWorld(!0);let m=new Ai(l);s.bind(m);let T=new Float64Array(Nn),v=new Float64Array(18),S=-1,b=0,y=0,d=null;function _(A,R,P){let C=A.a||0;d===null&&(d=C,v.fill(C)),d+=Tr(Tt(C-d),wr(C-d)),v[0]=d;for(let L=1;L<v.length;L++)v[L]=Ii(v[L],v[L-1],1-Math.exp(-R*(16+10*y)));for(let L=0;L<Nn;L++){let U=L*(v.length-1)/Nn,k=U|0,F=d-Ii(v[k],v[k+1],U-k);T[L]=(1-.82*P)*1.45*Math.tanh(F/1.45)}}function w(A,R){let P=S<0?0:xc(.1,Ji(0,R-S));S=R;let C=_t(A.atk||0),L=_t(A.wind||0),U=eo((A.grip||0)/.105),k=eo((A.hit||0)*4.7),F=eo((A.speed||0)/72)*(1-Ji(L,C))*(A.up?0:1);y+=(F-y)*(1-Math.exp(-P*(F>y?3.38:3.05))),b+=P*(2.16+y*4.98),_(A,P,Ji(L,C)),a(R,b,y,L,C,k,U,A,T),A.special&&A.act!=null&&KS(r,o,R,A);for(let oe=0;oe<=Nn;oe++)l[oe].position.copy(r[oe]),l[oe].quaternion.copy(o[oe]);let B=A.release||0,O=A.style===2?_t(B/.13)*(1-_t((B-.19)/.18)):0,X=A.special&&A.act!=null?.78*_t((A.act-.39)/.13)*(1-_t((A.act-.52)/.082)):0,q=eo(X+L*1.19+C*(A.lock?.85:.59)*(1-_t(B/.3))+.69*O+.1*U),ae=(R*1.25+.64+(A.id||0)*.119)%3.04,ce=_t(ae/.14)*(1-_t((ae-.43)/.16))*(1-_t(q*7)),W=-.012-.805*q-.018*ce-.008*Tt(3*R),he=-1.421+1.421*_t(q*1.76);for(let oe=0;oe<3;oe++){let{point:xe,bone:ve}=x[oe];ve.position.copy(xe).applyQuaternion(u.quaternion).add(u.position),ve.quaternion.copy(u.quaternion).multiply(h.setFromAxisAngle(f,oe===0?W:oe===1?he:-.074+ce*.091*Tt(55*R)))}g.scale.x=.08+ce*(.85+.118*Tt(38*R))}return{root:t,pose:w,dispose(){m.dispose(),i.dispose()}}}var{sin:en,cos:zo,abs:to,floor:jS,min:s0,max:io,hypot:$S,PI:Zs,sqrt:QS}=Math,ji=n=>s0(1,io(0,n)),no=n=>ji(n)**2*(3-2*ji(n)),rn=(n,e,t)=>no((n-e)/(t-e)),pn=(...n)=>new $(...n),rx=new WeakMap,eb=[[[[.44,.91,.36],[.277,.593,.68],[.67,.1,.62]],[[-.693,.524,.278],[-.32,.436,.839],[-.98,.237,.646]]],[[[.397,.325,.36],[.193,.237,.745],[.26,.118,1.041]],[[-.86,.29,.31],[-.989,.321,.59],[-1.113,.112,.915]]],[[[.47,.32,.115],[.449,.21,.394],[.76,.115,.56]],[[-.838,.288,.151],[-.98,.286,.437],[-.943,.116,.737]]]];function tb(n,e){let t=n.clone(),i=t.attributes.position,s=new Uint16Array(4*i.count),r=new Float32Array(s.length),o=[],a=[],l=[],c=(d,_,w=-1)=>o.push({name:d,pivot:_,parent:w})-1,u=c("Pelvis",e?pn(-.46,.68,0):pn(-.54,.38,0)),f=c("Thorax",e?pn(-.03,.79,0):pn(-.08,.39,0),u),h=c("Cervical",e?pn(.36,.91,0):pn(.51,.42,0),f),p=c("Skull",e?pn(.52,1.01,0):pn(.82,.44,0),h),x=c("Mandible",e?pn(.66,1,0):pn(1.219,.414,.018),p),M=e?c("Abdomen",pn(-.41,.02,0)):-1,g=e?-1:c("Lingual",pn(1.396,.404,-.051),p),m=c("Throat",e?pn(.5,.94,0):pn(.8,.34,0),p);if(!e)for(let d=0;d<13;d++)l.push(c("Caudal."+d,pn(-.73-d*.13,.31-.012*d,0),d?l[d-1]:u));for(let d=0;d<2;d++)for(let _ of[-1,1]){let w=(d?"Hind":"Fore")+(_===1?".L":".R"),[A,R,P]=eb[e?0:_>0?1:2][d].map(([B,O,X])=>pn(B,O,X*_)),C=c(w+".upper",A),L=c(w+".lower",R,C),U=c(w+".digits",P,L),k=R.clone().sub(A),F=P.clone().sub(R);a.push({A,B:R,C:P,u:k.clone().normalize(),v:F.clone().normalize(),l:k.length(),h:F.length(),rear:d,arm:C,fore:L,foot:U,side:_,base:d?u:f})}let T=[],v=new Map;for(let d=0;d<i.count;d++){let _=[i.getX(d),i.getY(d),i.getZ(d)].join("/");v.has(_)||v.set(_,new Set),T[d]=v.get(_)}let S=t.index?.array;if(S)for(let d=0;d<S.length;d+=3)for(let _=0;_<3;_++){let w=S[d+_],A=S[d+(_+1)%3];T[w].add(A),T[A].add(w)}let b=new Int8Array(i.count).fill(-1);if(e){for(let d=0;d<i.count;d++)if(b[d]<0){let _=[d];b[d]=0;let w=0,A=0,R=0;for(let C=0;C<_.length;C++){let L=_[C];w=io(w,i.getY(L)),A=io(A,to(i.getZ(L))),R+=i.getZ(L);for(let U of T[L])b[U]<0&&(b[U]=0,_.push(U))}let P=A<.71?0:(w<.8?3:1)+(R>0?1:0);for(let C of _)b[C]=P}}for(let d=0;d<i.count;d++){let C=function(Se,K){if(!(K<=0)){for(let[V,ne]of P)P.set(V,ne*(1-K));P.set(Se,(P.get(Se)||0)+K)}},_=i.getX(d),w=i.getY(d),A=i.getZ(d),R=to(A),P=new Map([[u,1]]);C(f,rn(_,-.47,.16)),C(h,rn(_,e?.12:.31,e?.49:.71)),C(p,rn(_,e?.37:.58,e?.61:.94));let L=e?1.233+.47*(_-.75):.395+.119*(_-1);if(C(m,rn(L-w,.01,.17)*rn(_,.21,.55)*rn(_,.95,.54)*rn(R,.37,.07)),C(x,rn(_,e?.64:.94,e?.95:1.23)*rn(L-w,-.045,.045)),!e&&_<-.58){let Se=s0(11.999,io(0,(-_-.73)/.13)),K=jS(Se);C(l[K],rn(_,-.58,-.83)),C(l[K+1],Se-K)}let U=e?b[d]>2:_<-.54,k=a[e?io(0,b[d]-1):(U?2:0)+(A>.14?1:0)],{A:F,B,C:O,arm:X,fore:q,foot:ae,side:ce}=k,W=to(A-.144),he=U?rn(_,-.66,-.91):rn(_,1.06,.74)*rn(_,-.07,.159),oe=e?+(b[d]>0):he*rn(W,U?.194:.25,U?.377:.453)*rn(w,.51,.308);if(oe>0){let Se=e?U?rn(R+.07*_,.435,.814):.5+(B.y-w)*2.94:rn(W,to(B.z-.14)-.18,to(B.z-.14)+.17),K=e?U?rn(w,.226,.113)*rn(R,.31,.53):rn(w,.258,.127):rn(W,to(O.z-.14)-.14,to(O.z-.14)+.109),V=ji(1-no(Se)),ne=1-V;for(let[we,Me]of P)P.set(we,Me*(1-oe));P.set(X,oe*(1-K)*V),P.set(q,oe*(1-K)*ne),P.set(ae,oe*K)}e&&b[d]===0&&C(M,rn(w,.31,.048));let xe=[...P].sort((Se,K)=>K[1]-Se[1]).slice(0,4),ve=xe.reduce((Se,K)=>Se+K[1],0);xe.forEach(([Se,K],V)=>{s[d*4+V]=Se,r[d*4+V]=K/ve})}let y=new Float32Array(o.length);for(let d=0;d<4;d++){let _=r.slice(),w=s.slice();for(let A=0;A<i.count;A++){if(!T[A].size)continue;y.fill(0);for(let P of T[A])for(let C=4*P;C<4*P+4;C++)y[w[C]]+=_[C];for(let P=4*A;P<4*A+4;P++)y[w[P]]+=_[P]*T[A].size*.75;let R=0;for(let P=4*A;P<4*A+4;P++){let C=0;for(let L=1;L<y.length;L++)y[L]>y[C]&&(C=L);s[P]=C,R+=r[P]=y[C],y[C]=0}for(let P=4*A;P<4*A+4;P++)r[P]/=R}}if(!e){let{skinCount:d=1/0,tongueStart:_=1/0}=n.userData;for(let w=0;w<i.count;w++){let A=i.getX(w),R=i.getY(w),P=i.getZ(w),C=.936*(A-1.34)-.352*(P+.024);if(w<d&&(C<-.18||A<1.04||R<.179))continue;let L=.003+.106*(1-rn(C,-.1,.104)),U=rn(.414-R,-L,L),k=w*4,F=w>=d;s[k]=w>=_?g:p,r[k]=F?1:1-U,s[k+1]=x,r[k+1]=F?0:U,r[k+2]=r[k+3]=0}}return t.setAttribute("skinIndex",new qn(s,4)),t.setAttribute("skinWeight",new Nt(r,4)),{geo:t,nodes:o,limbs:a,belly:M,body:u,ribs:f,neck:h,head:p,jaw:x,throat:m,tail:l,tongue:g}}function ox(n,e){let t=e===10,i=rx.get(n.geometry);i||(!t&&n.userData.skinCount&&Object.assign(n.geometry.userData,n.userData),i=tb(n.geometry,t),rx.set(n.geometry,i));let{geo:s,nodes:r,limbs:o,belly:a,body:l,ribs:c,neck:u,head:f,jaw:h,throat:p,tail:x,tongue:M}=i,g=new Cn,m=n.material.clone(),T=new kn(s,m);m.roughness=t?.215:.71,m.metalness=.025,m.map&&(m.map.anisotropy=4);let v=r.map(B=>{let O=new hi;return O.name=B.name,O.position.copy(B.pivot),B.parent>=0&&O.position.sub(r[B.parent].pivot),O});r.forEach((B,O)=>(B.parent<0?T:v[B.parent]).add(v[O])),T.frustumCulled=!1,g.add(T),T.updateMatrixWorld(!0);let S=new Ai(v);T.bind(S);let b=pn(),y=pn(),d=pn(),_=pn(),w=pn(),A=pn(),R=new an,P=new an,C=new an;function L(B,O,X,q,ae,ce){let{A:W,B:he,C:oe,u:xe,v:ve,l:Se,h:K,base:V,arm:ne,fore:we,foot:Me}=B;b.copy(W).sub(r[V].pivot),V===c&&b.applyQuaternion(v[c].quaternion).add(v[c].position),b.applyQuaternion(v[l].quaternion).add(v[l].position),y.set(oe.x+O,oe.y+X,oe.z+q),d.copy(y).sub(b);let re=s0(Se+K-.003,io(.007+to(Se-K),d.length()));d.normalize();let ge=(Se*Se-K*K+re*re)/(2*re);_.copy(he).sub(W),_.addScaledVector(d,-_.dot(d)).normalize(),w.copy(d).multiplyScalar(ge).addScaledVector(_,QS(io(1e-6,Se*Se-ge*ge))),v[ne].position.copy(b),v[ne].quaternion.setFromUnitVectors(xe,A.copy(w).normalize()),R.setFromUnitVectors(ve,A.copy(d).multiplyScalar(re).sub(w).normalize()),v[we].quaternion.copy(P.copy(v[ne].quaternion).invert()).multiply(R),C.setFromEuler(U.set(ce,ae,0)),v[Me].quaternion.copy(R.invert()).multiply(C)}let U=new ci,k=o.map(()=>({init:!1,swing:!1}));function F(B,O){let X=(B.step||0)*(t?.58:.82),q=O*4.4+(B.id||0)*1.62,ae=B.leap||0,ce=B.wind||0,W=B.atk||0,he=B.grip||0,oe=ji((B.hit||0)*5),xe=B.style===1?B.side||1:0,ve=B.style===2,Se=B.beat||0,K=B.release||0,V=xe*(-ce+.78*en(2.3*Zs*K)*en(Zs*K)),ne=ve?no(K/.12)*(1-no((K-.14)/.22)):0,we=he>0?ji(1-he/.38):0,Me=en(3*Zs*we)*en(Zs*we),re=ji((B.speed||0)/(t?52:42))*(1-io(ji(ce+W),ae))*(B.up>0?0:1),ge=en(X)*re,Ce=en(q)*.017,ke=X/(2*Zs)%1,We=en(Zs*ji(ke/.71))**2*re,at=ce*(1-ae),Ue=v[l],Be=r[l].pivot;if(t){let Ye=at+.79*W-.55*Se;v[a].position.y=.023+.19*We+.03*Se,Ue.position.set(Be.x-.086*at+.076*W,Be.y+.016+Ce+.19*We-.105*Ye+.035*oe,0),Ue.rotation.set(.028*ge+.494*xe*ae,.022*en(q*.56)+.53*V,.11*We+.13*ae-.076*Ye-.09*oe+.21*Se-.12*ne),v[c].rotation.set(0,0,Ce-.064*Ye+.055*ae),v[u].rotation.set(.023*zo(q),.047*en(q*.53),.043*zo(q*.72)+.08*at-.17*ae),v[f].rotation.set(-.12*ae*xe,.13*V,.04*W+.037*en(q*.48)-.17*Se),v[u].rotation.y-=.24*V,v[h].rotation.z=-.019-.054*ce,v[p].scale.set(1,1+.22*en(q*1.13)+.16*ce,1+.13*en(q*1.13))}else{let Ye=en(Zs*we),H=en(Zs*ji(((O+.63)%3.62-.46)/.5))**2*(1-ji(W+ce+Ye)),$e=v[M];$e.position.copy(r[M].pivot).sub(r[f].pivot),$e.scale.set(1+1.67*H,1,1+1.1*H),$e.rotation.set(0,.116*H,-.086*H+.024*H*en(O*39)),Ue.position.set(Be.x-.078*ce+.058*W,Be.y+.01+Ce*.4+.017*re*en(2*X)-.062*ce-.03*W,.036*ge),Ue.rotation.set(.057*ge,.073*ge,.011*re*zo(X*2)+.031*ce-.032*oe),v[c].rotation.set(-.063*ge,-.135*ge,Ce*.48+.055*ce-.025*W),v[u].rotation.set(.104*Me,-.188*Me-.044*ge,.108*ce+.068*Ye),v[f].rotation.set(.023*zo(q*.52),.053*en(q*.47)+.047*ge,.018*en(q)+.028*ce-.038*W),v[h].rotation.z=.102-.484*ce-.086*H+.018*Ye,Ue.rotation.y+=.137*V,Ue.position.z+=.063*V,Ue.position.x+=.138*Se-.073*ne,v[c].rotation.y+=.169*V,v[u].rotation.y+=.285*V-.29*xe*Me,v[u].rotation.z+=.185*ne-.094*Se,v[f].rotation.y+=.173*V,v[f].rotation.x+=.286*xe*Me,v[f].rotation.z+=.059*ne,v[h].rotation.z-=.478*ne,v[p].scale.y=1+.078*en(q)+.1*Ye;for(let Ve=0;Ve<x.length;Ve++){let Oe=Ve/x.length;v[x[Ve]].rotation.y=(.054+.07*Oe)*en(X-.54*Ve)*re+.04*en(q*.66-.37*Ve)+.034*en(4*Oe)*ce-.123*V*zo(Zs*Oe)+.081*Se*en(5*Oe),v[x[Ve]].rotation.z=-.001*(1+zo(X-.4*Ve))-.004*ce}}if(B.special&&B.act!=null){let Ye=B.act,H=B.side||1,$e=(ue,ze,Pe)=>no((Ye-ue)/(ze-ue))*(1-no((Ye-ze)/(Pe-ze))),Ve=$e(.17,.53,.79),Oe=$e(.06,.46,.91);if(t){let ue=$e(.42,.62,.88);Ue.rotation.x+=H*.29*ue,Ue.rotation.z+=.22*ue-.13*Ve,v[p].scale.y+=.42*Ve,v[p].scale.z+=.26*Ve,v[u].rotation.z-=.26*Ve,Ue.position.x+=.19*Ve-.22*ue}else{Ue.rotation.x+=H*.48*Oe,Ue.rotation.y-=H*.28*Ve,v[c].rotation.set(.29*H*Ve,.18*H*Oe,.09*Ve),v[u].rotation.set(-H*.38*Ve,-H*.3*Oe,-.108*Oe),v[f].rotation.z+=.12*$e(.71,.84,.95),v[h].rotation.z=.087-.39*$e(.68,.84,.98);for(let ue=0;ue<x.length;ue++){let ze=ue/x.length*.18;v[x[ue]].rotation.y+=H*.14*$e(.03+ze,.45+ze,.81+ze),v[x[ue]].rotation.z+=.022*Ve}}}for(let[Ye,H]of o.entries()){let{side:$e,rear:Ve}=H;if(t){let Oe=.92*ae+.39*We+.74*Se+.133*xe*$e*ae,ue=W*(1-ae);L(H,Ve?-.68*Oe+.11*at:.21*Oe+.135*ue,Ve?-.054*ae+.079*We:.076*Oe,$e*(.053*ue+.045*at+(Ve?.03:-.092)*Oe),$e*(Ve?-.526:-.15)*Oe,$e*.009*Oe)}else{let Oe=(ke+(Ve===($e>0?1:0)?.5:0))%1,ue=ji((Oe-.58)/.42),ze=en(Zs*ue)*re,Pe=(Oe<.58?.5-Oe/.58:no(ue)-.5)*re,Ie=k[Ye],N=B.a||0,E=B.r||1,Z=zo(N),ye=en(N),te=H.C.x+(Ve?-.03:.066)*ce+(Ve?0:.106*Se),be=H.C.z+$e*.038*ce+(Ve?.045:-.17)*V,z=(B.x||0)+E*(Z*te-ye*be),Y=(B.y||0)+E*(ye*te+Z*be);if((!Ie.init||B.up>0||$S(Ie.x-z,Ie.z-Y)>E*.64)&&(Ie.init=!0,Ie.x=z,Ie.z=Y,Ie.swing=!1),Oe>=.58&&re>.015){Ie.swing||(Ie.sx=Ie.x,Ie.sz=Ie.z),Ie.swing=!0;let D=no(ue),J=.304*re;Ie.x=Ie.sx*(1-D)+D*(z+J*E*Z),Ie.z=Ie.sz*(1-D)+D*(Y+J*E*ye)}else Ie.swing=!1;let G=(Ie.x-z)/E,ie=(Ie.z-Y)/E,me=1-ji(3*ce+W+(B.up||0));L(H,te-H.C.x+(G*Z+ie*ye)*me,.139*ze,be-H.C.z+$e*.044*ze+(ie*Z-G*ye)*me,$e*.147*Pe,.16*$e*ze)}}}return{root:g,pose:F,dispose(){S.dispose(),m.dispose()}}}var ax=[];async function lx(n){let e=new Ws;await Promise.all([10,11,12].map(async t=>{let i=(await e.loadAsync(li[t]+".glb?v=17")).scene;ax[t]=i.children[0],n()}))}var cx=n=>nb(ax[n],n);function nb(n,e){return e===12?sx(n):ox(n,e)}var Qi=(n=0,e=0,t=0)=>new $(n,e,t),{sin:Ft,cos:so,PI:$i,abs:hx,min:_c,max:Kn,atan2:Xa,hypot:ux}=Math,mi=(n,e,t)=>n*(1-t)+e*t,si=n=>Kn(0,_c(n,1)),ht=n=>si(n)**2*(3-2*si(n)),fx=[],ib=new Ws;async function dx(n){let e=0;await Promise.all(["scolopendra","scorpio","hercules","ricky"].map(async(t,i)=>{let s=await ib.loadAsync(t+".glb"),r=i===3?13:i+7;fx[r-7]=sb(s.scene.children[0],r),n(++e)}))}function sb(n,e){let t=n.geometry,i=t.attributes.position,s=new Uint16Array(i.count*4),r=new Float32Array(i.count*4),o=[],a=[],l=[],c=[],u=[],f=[],h=(...S)=>o.push(Qi(...S))-1,p=h(),x=e===8,M=e===7,g=.0407*7.15,m=S=>S<.05?0:S>5.83?21:1+Kn(0,_c(19,Math.round((S-.123)/.294))),T;if(M){pg(t);for(let S=0;S<23;S++){let b=.025-S*g;u.push({mid:h(b,0,0),l:h(b,.28,-.274),r:h(b,.28,.274)})}for(let S of[-1,1])f.push(h(.15,.26,.16*S))}else{for(let S of[-1,1])(x?[[.67,.88,.34,.68,.57,1.31],[.35,.89,.34,.16,.42,1.75],[.04,.9,.31,-.18,.38,1.49],[-.37,.86,.32,-.99,.36,1.47]]:[[.75,.34,.18,1.95,.015,.71],[.393,.32,.23,.57,.015,1.46],[-.76,.32,.19,-1.42,.015,.62]]).forEach(([y,d,_,w,A,R],P)=>a.push({s:S,j:P,b:h(y,d,_*S),end:h((y+w)*.5,x?.94:.23,(_+R)*.5*S),foot:Qi(w,A,R*S)})),x&&l.push({s:S,arm:h(.82,1.1,.28*S),palm:h(.81,1.23,1.29*S),thumb:h(1.62,1.07,1.14*S)});if(x)for(let S of[[-1.04,.8,.02],[-1.57,.88,.05],[-1.95,1.24,.02],[-1.99,1.73,-.04],[-1.68,2.04,-.12],[-1.24,2.16,-.23],[-.91,2.03,-.34],[-.89,1.58,-.38]])c.push(h(...S));else T=h(.92,.58,0)}for(let S=0;S<i.count;S++){let P=function(B,O=1,X=p){s[R]=B,r[R]=O,s[R+1]=X,r[R+1]=1-O},b=i.getX(S),y=i.getY(S),d=i.getZ(S),_=hx(d),w=d<0?-1:1,A=d<0?0:1,R=S*4;if(P(p),M){if(b>.145){P(f[A],ht((b-.145)/.19),u[0].mid);continue}let B=si((.025-b)/g/22)*22,O=_c(21,Math.floor(B)),X=B-O,q=ht((_-.207)/.166),ae=u[m(-b)];s[R]=u[O].mid,s[R+1]=u[O+1].mid,r[R]=(1-X)*(1-q),r[R+1]=X*(1-q),s[R+2]=w===1?ae.r:ae.l,r[R+2]=q;continue}if(x){if(b<-.98&&_<.395||y>1.47&&b<-.35){let B=99;for(let O=0;O<c.length-1;O++){let X=o[c[O]],q=o[c[O+1]],ae=q.x-X.x,ce=q.y-X.y,W=q.z-X.z,he=si(((b-X.x)*ae+(y-X.y)*ce+(d-X.z)*W)/(ae*ae+ce*ce+W*W)),oe=(b-X.x-ae*he)**2+(y-X.y-ce*he)**2+(d-X.z-W*he)**2;oe<B&&(B=oe,P(c[O+1],ht(he),c[O]))}continue}if(b>1.13&&_>.2||_>.72&&b>.47&&y>.71||b>.75&&_>.41&&y>.9){let B=l[A];b>1.61&&y>1.17?P(B.thumb,ht((b-1.56)/.24),B.palm):_>.92||b>1.13?P(B.palm,ht(Kn((_-.92)/.39,(b-1.13)/.35)),B.arm):P(B.arm,ht((_-.4)/.24));continue}}else if(b>.92&&_<.185&&y>.36){let B=.74+.32*(b-1)+(e===13?.112*ht((b-1.45)/.65):0);if(y<B&&b<(e===13?2.39:2.32)){P(T,ht((b-.92)/.22));continue}}if(_<(x?.273:.15))continue;let C;x?C=b<-.13-.29*(_-.4)?3:b<.2-.14*_?2:b<.427+.22*(_-.4)?1:0:C=b<0?2:b>.67+.13*_?0:1;let L=a[(x?4:3)*A+C],U=o[L.b],k=x?ht((_-.28)/.19):ht((_-.266)/.19)*ht((.402-y)/.16),F=ht(x?(_-.74)/.38:(_-.42)/.23);P(L.b,k*(1-F)),s[R+2]=L.end,r[R+2]=k*F,r[R+1]=1-k}if(!M){let S=new Map,b=Array.from({length:i.count},()=>new Set),y=t.index.array;for(let _=0;_<i.count;_++){let w=[i.getX(_),i.getY(_),i.getZ(_)].join(",");S.has(w)?b[_]=b[S.get(w)]:S.set(w,_)}for(let _=0;_<y.length;_+=3)for(let w=0;w<3;w++){let A=y[_+w],R=y[_+(w+1)%3];b[A].add(R),b[R].add(A)}let d=new Float32Array(o.length);for(let _=0;_<5;_++){let w=r.slice(),A=s.slice();for(let R=0;R<i.count;R++){if(!b[R].size)continue;d.fill(0);for(let C of b[R])for(let L=C*4;L<C*4+4;L++)d[A[L]]+=w[L];for(let C=R*4;C<R*4+4;C++)d[A[C]]+=w[C]*b[R].size*.65;let P=0;for(let C=R*4;C<R*4+4;C++){let L=0;for(let U=1;U<d.length;U++)d[U]>d[L]&&(L=U);s[C]=L,r[C]=d[L],P+=r[C],d[L]=0}for(let C=R*4;C<R*4+4;C++)r[C]/=P}}}t.setAttribute("skinIndex",new qn(s,4)),t.setAttribute("skinWeight",new Nt(r,4));let v=n.material;return v.map.anisotropy=4,v.roughness=e===13?.25:x?.275:.32,v.metalness=e===13?.14:x?.085:.075,{i:e,geo:t,mat:v,pivots:o,body:p,legs:a,claws:l,tail:c,segments:u,sensors:f,lower:T}}var r0;function rb(){if(r0)return r0;let n=new Gr([Qi(-.05,.03,-.05),Qi(.053,.035,.009),Qi(.172,.043,.061),Qi(.281,.051,.05),Qi(.36,.072,-.026),Qi(.395,.093,-.146)]),e=new wo(n,28,1,10,!1),t=e.attributes.position,i=[],s=new ot(7676678),r=new ot(16022290),o=new ot(3478538),a=new ot,l=Qi();for(let c=0;c<=28;c++){let u=c/28;n.getPointAt(u,l);let f=(.066+.018*Ft($i*u*2)-.018*Math.exp(-((u-.445)**2)/.001))*Math.pow(Kn(0,1-u**2),.67);a.copy(s).lerp(r,ht(u*2)).lerp(o,ht((u-.58)/.42));for(let h=0;h<=10;h++){let p=c*11+h;t.setXYZ(p,mi(l.x,t.getX(p),f),mi(l.y,t.getY(p),f),mi(l.z,t.getZ(p),f)),i.push(a.r,a.g,a.b)}}return e.setAttribute("color",new Nt(i,3)),e.computeVertexNormals(),r0=e,e}function px(n,e=fx[n-7]){let{geo:t,mat:i,pivots:s,legs:r,claws:o,tail:a,segments:l,sensors:c,lower:u}=e,f=new Cn,h=new kn(t,i.clone()),p=n===7?qr(h.material):null;n===8&&(h.material.customProgramCacheKey=()=>"kodoku-scorpio-vermillion",h.material.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
    float shellEdge=pow(1.0-clamp(normal.z,0.0,1.0),3.0);
    float keyBand=1.0-smoothstep(.0,.13,abs(normal.y+.37*normal.x-.47));
    outgoingLight+=vec3(.21,.043,.009)*shellEdge+vec3(.067,.038,.025)*keyBand*keyBand;
    #include <opaque_fragment>
   `)}),n===13&&(h.material.customProgramCacheKey=()=>"kodoku-ricky-blue",h.material.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
    float rickyWing=smoothstep(.06,.35,diffuseColor.b-diffuseColor.r);
    float rickyAngle=1.0-clamp(normal.z,0.0,1.0);
    float rickyLight=1.0-smoothstep(.0,.13,abs(normal.y+.34*normal.x-.42));
    vec3 rickyShift=mix(vec3(.006,.088,.19),vec3(.092,.024,.16),rickyAngle);
    outgoingLight+=rickyWing*rickyShift*(.55+1.32*rickyAngle);
    outgoingLight+=vec3(.042,.073,.11)*rickyLight*rickyLight;
    outgoingLight+=vec3(.013,.05,.11)*rickyAngle*rickyAngle*rickyAngle;
    #include <opaque_fragment>
   `)});let x=s.map(_=>{let w=new hi;return w.position.copy(_),h.add(w),w});h.frustumCulled=!1,f.add(h),h.updateMatrixWorld(!0);let M=new Ai(x);h.bind(M);let g=[],m=n===7?new Qn({vertexColors:!0,metalness:.08,roughness:.28,side:Dn}):null;if(m)for(let _ of[-1,1]){let w=new ln(rb(),m);w.position.set(.004,.206,_*.154),w.scale.z=_,w.castShadow=w.receiveShadow=!0,x[l[0].mid].add(w),g.push(w)}let T=r.map(()=>({x:0,z:0,start:-1,first:!0})),v=Qi(),S=Qi(),b=n===8,y=l.map(()=>Qi());function d(_,w){let{step:A,a:R,r:P,x:C,y:L}=_,U=_.wind||0,k=_.atk||0,F=si((_.speed||0)/50),B=(_.hit||0)*5,O=so(R),X=Ft(R),q=x[0],ae=_.style||0,ce=_.side||1,W=ae===1?ce:0,he=ae===2,oe=ae===3,xe=!!_.special,ve=xe&&!_.lock&&_.act!=null,Se=ve?si(_.act):0,K=(ue,ze)=>ht((Se-ue)/(ze-ue)),V=(ue,ze,Pe,Ie)=>ve?K(ue,ze)*(1-K(Pe,Ie)):0,ne=_.lock?ht(U+k)*(1-ht(k)):0,we=_.lock||k<=0?1:si(_.release??1-k),Me=(ue,ze)=>_.lock||!k?0:ht((we-ue)/(ze-ue)),re=(ue,ze,Pe)=>Me(ue,ze)*(1-Me(ze,Pe)),ge=_.beat||0,Ce=he?re(.025,.175,.38)*(1-.76*ge):0,ke=he?ge:0,We=W*ne,at=W*re(0,.29,.89);if(n===7){p.value=.088*Ft(w*1.67)+.026*Ft(w*.82+1.7);let ue=_.chain,ze=V(-.2,0,.745,.98),Pe=V(.005,.34,.64,.996),Ie=V(.069,.482,.616,.992),N=V(.01,.162,.893,.998),E=V(.39,.54,.67,.795)*(.53+.47*Ft((Se-.42)*$i*12)),Z=1.125-.069*E,ye=ve?ze:_.lock?ht((k-.045)/.875):Kn(ke,ht(k/.92)*(1-.8*Ce)),te=ne+(xe?0:he?.68*Ce:oe?.42*ge:0),be=xe?V(0,.065,.093,.31):ht(k/.16)*Me(0,.091),z=w*3.6+A*.224+(_.id||0)*.77,Y=-.94*We+.7*at+(he?ce*(.34*ne-.48*Ce+.12*ke):0),G=ce*(oe?.68*ne:he?.14*Ce:.16*ne),ie=(oe?1.45:W?.45:he?.64:.89)*te,me=(oe?.54:.25)*te,D=6.86*we,J=Te=>{let le=(.115+.104*F+.04*te)*(.38+.62*ht(Te/1.37)),Le=be*(oe?.36:.212)*Ft(Te*2.81-10*we)*Math.exp(-((Te-D)**2)/1.15),Re=1-ht(Te/3.09);return le*Ft(z-Te*1.75)*(1-.68*ye)+Le+Re*(Y*so(Te*1.37+.18)+G*Ft(Te*1.56))},de=(Te,le)=>{let Le=si(le/5.45)*24,Re=_c(23,Le|0),Ae=Le-Re,De=ue[Re],lt=ue[Re+1],Qe=Xa(De[1]-lt[1],De[0]-lt[0])-R;Qe=Xa(Ft(Qe),so(Qe));let jt=J(le),$t=(Qe-Xa(J(le+.083)-J(le-.083),.166))*(1-.82*ye*(1-ht(le/1.62))),Tn=(mi(De[0],lt[0],Ae)-C)/P,Xt=(mi(De[1],lt[1],Ae)-L)/P,Lt=1-ht(le/(oe?2.63:2.14)),nt=1-ht(le/3.43),Rt=Math.exp(-((le-D)**2)/.65)*be,yt=Lt*(ie+ye*.119+B*.26)+Rt*(oe?.26:.133)+me*Ft($i*si(le/2.88)),qt=nt*(ye*.91-te*(oe?.65:W?.38:.31)),Ct=x[l[Te].mid];if(Ct.position.set(qt+Tn*O+Xt*X-Kn(0,le-5.45)-jt*Ft(Qe),yt,Xt*O-Tn*X+jt*so(Qe)),Te){let Fi=y[Te-1],ss=s[l[Te-1].mid].x-s[l[Te].mid].x,Oi=v.subVectors(Ct.position,Fi).length();if(Oi>1e-6){let Pr=_c(1.17*ss,Kn(.82*ss,Oi));Ct.position.copy(Fi).addScaledVector(v,Pr/Oi)}}y[Te].copy(Ct.position);let Gn=$t;if(N>0){let Fi=Kn(0,le+.025),ss=si(Fi/.71),Oi=ce*($i*.5*Pe+(Fi-.28)/Z*Ie),Pr=Xa(Ft(Qe),so(Qe));if(Gn=mi($t,Pr*(1-Pe)-Oi,N),Gn*=1-.823*(1-ss)*N,!Te)Ct.position.x=mi(Ct.position.x,.27+.075*E,N),Ct.position.z=mi(Ct.position.z,-.121*ce,N);else{let Lr=x[l[Te-1].mid].position,Nr=s[l[Te-1].mid].x-s[l[Te].mid].x,bs=v.subVectors(y[Te-1],y[Te]),j=Xa(bs.z,bs.x)*(1-N*Pe)-N*(Oi-ce*.5*Nr*Ie/Z),_e=mi(ux(bs.x,bs.z),Nr,N);Ct.position.x=Lr.x-_e*so(j),Ct.position.z=Lr.z-_e*Ft(j)}Ct.position.y=mi(Ct.position.y,.063+.25*(1-ss)+.046*Ft(16*Se-3*Fi)+.11*E*ht(1-Fi/1.55),N)}let Mi=(.32*We-.37*at+(he?.21*ce*Ce:0))*Lt,is=Lt*(.29*ie-.105*ye)+Ft($i*si(le/2.6))*.39*ie;return Ct.rotation.set(Mi+.216*ce*N,-Gn,is-.19*N*(1-ht(le/.71)),"YXZ"),Ct};l.forEach(({mid:Te,l:le,r:Le},Re)=>{let Ae=-s[Te].x,De=de(Re,Ae),lt=ht(1-Ae/1.55);for(let Qe of[-1,1]){let jt=x[Qe>0?Le:le],$t=A*1.25-Re*.94+Qe*$i/2;if(jt.position.set(0,.28,Qe*.274).applyQuaternion(De.quaternion).add(De.position),jt.rotation.copy(De.rotation),jt.rotation.y+=Qe*(.22*Ft($t)*F+.055*Ft(w*6+Re)+lt*(te*.38-ye*.28)),jt.rotation.x-=Qe*(Kn(0,so($t))*.425*F+.24*te*lt),N){let Tn=Ft(39*Se-Re*.886+Qe*2),Xt=Qe===-ce;jt.rotation.y+=Qe*N*(.29*Tn+(Xt?.41:0)),jt.rotation.x-=Qe*N*(Xt?.63:.186*Kn(0,Tn))}}});let ee=x[l[0].mid];c.forEach((Te,le)=>{let Le=x[Te],Re=le?1:-1;Le.position.subVectors(s[Te],s[l[0].mid]).applyQuaternion(ee.quaternion).add(ee.position),Le.rotation.copy(ee.rotation),Le.rotation.y+=.22*Ft(w*11+le*1.5)+Re*(-.61*te+.12*ye),Le.rotation.z-=.3*te});let se=_.lock?ht((U+k)*1.63)*(1-ht((k-.36)/.61)):Ce,Ee=ve?ze:_.lock?ht((k-.33)/.62):Kn(ke,ht(k/.52)*(1-Ce));g.forEach((Te,le)=>{let Le=le?1:-1;Te.rotation.y=-Le*(.24+.72*se-.218*Ee+.045*Ft(w*8+Le)*(1-Ee)),Te.rotation.z=.04-.18*se+.074*Ee});return}let Ue=re(.012,.264,.893),Be=re(.33,.63,.96),Ye=W*(-.28*ne+.32*Ue),H=he?ce*(.12*ne-.14*Ce+.1*ke):0,$e=.028*F*Ft(A)+.12*B,Ve=.029*F*so(A*2)+.012*Ft(5*w),Oe=ue=>{let ze=x[ue];return ze.position.copy(s[ue]).applyQuaternion(q.quaternion).add(q.position),ze.rotation.copy(q.rotation),ze};if(b){let ue=ve?1-K(.782,.91):0,ze=V(.408,.56,.609,.81),Pe=ve?ue:_.lock?ht((U+k-.29)/.51)*(.34+.66*ht(k/.46)):ht(k/.44),Ie=ve?.78*V(.77,.89,.9,.998):_.lock?Ft($i*si((U+k)/.92)):0,N=xe?ze:_.lock?ht((k-.24)/.71):Kn(ke,ht((k-.19)/.69)*(1-.86*Ce)),E=xe?_.lock?ht(U+k):V(-1,0,.438,.558)+.71*V(.62,.79,.804,.99):ne+(he?.64*Ce:oe?.64*ge:.27*Ue),Z=-We+.73*at,ye=ce*(he?.27*ne-.52*Ce+.12*ke:0),te=oe?ne:0;q.rotation.set($e-.13*Z+.13*ye,-.48*Ye-.13*H,-.091+.074*E-.067*N+.161*te,"YXZ"),q.position.set(.24*N-.16*E-.102*te,-.31+Ve+.124*te,.15*Z);let be=V(.04,.31,.63,.847),z=V(.14,.3,.67,.82)*(.48+.52*Ft($i*(Se-.12)*13));q.position.x+=.108*be,q.rotation.z+=.057*be,o.forEach(({arm:G,palm:ie,thumb:me,s:D})=>{let J=Oe(G),de=he?D*ce===1?Ce:ke:0,ee=.81*ne+.79*de,se=.27*Ie+.21*te+.19*de-.21*Z*D;J.rotation.y+=D*(Pe*.178+.106*be+.072*z-se+.059*Ft(4*w+D)*(1-Pe)),J.rotation.z+=Ie*.2-Pe*.12+.118*be+.062*D*ce*z+.36*te+.22*de+.19*Z*D,J.rotation.x+=D*.136*ee;let Ee=x[ie];Ee.position.subVectors(s[ie],s[G]).applyQuaternion(J.quaternion).add(J.position),Ee.rotation.copy(J.rotation),Ee.rotation.y+=D*(Pe*.105-Ie*.184-.13*de);let Te=x[me];Te.position.subVectors(s[me],s[ie]).applyQuaternion(Ee.quaternion).add(Ee.position),Te.rotation.copy(Ee.rotation),Te.rotation.y-=D*(Pe*.171+.22*z-.29*Ie-.18*de+.064*Ft(w*7)*(1-Pe))});let Y=.24*Ft(w*2.4+(_.id||0))*(1-N)+Z*.59+ye+.39*ce*V(.05,.345,.36,.54);Oe(a[0]);for(let G=0;G<a.length-1;G++){let ie=a[G],me=x[ie],D=x[a[G+1]];v.subVectors(s[a[G+1]],s[ie]);let J=Xa(v.y,v.x),de=_.lock?ht((k-.12-.046*G)/(.65-.031*G)):ht((k-.155-.018*G)/.63),ee=xe?V(.377+.017*G,.512+.008*G,.595+.009*G,.742+.009*G):he?Kn(de*(1-.79*Ce),ke):de,se=J-[.48,.43,.21,.08,.04,-.04,0][G],Ee=oe?[1.77,1.47,1.11,.75,.53,-.02,-1.12][G]:se+[-.57,-.41,-.18,.19,.57,.68,.56][G],Te=mi(mi(se,Ee,si(E)),[.81,.48,.226,.042,-.24,-.82,-1.31][G],ee),le=(1-G*.103)*Y;me.rotation.set(-le,-.105*N-le*.69,Te-J,"YXZ"),D.position.copy(v).multiplyScalar(1+.143*N).applyQuaternion(me.quaternion).add(me.position),D.rotation.copy(me.rotation)}}else{let ue=n===13,ze=ue?.43:.55,Pe=V(ue?.268:.232,ze,ze+.048,ue?.774:.917),Ie=V(0,.151,ue?.255:.245,ze-.044),N=ve?1-K(ze-.036,ze+.048):0,E=ve?N:_.lock?ht((k-.045)/.54):Kn(ke,ht(k/.42)*(1-.95*Ce)),Z=_.lock?ht(U+k)*(1-ht((k-.12)/.72)):Ce,te=(_.lock?ht((k-.4)/.6):ht(k/.73)*(1-.83*Ce))*(oe?.17:W?.15:he?.29:.19)*(1-ke)+Ue*(oe?.436:W?.18:he?.045:.28)*(1-Ce)+ke*.5,be=xe?(ue?.655:.947)*Pe+.059*Ie:te*(ue?1.094:1),z=oe?.197:.125,Y=W*(.23*ne-.39*Ue)+H+(ue?ce*(.06*ne-.085*Ue):0),G=Ye+H*.83+(ue?ce*(-.12*ne+.14*Ue):0),ie=oe&&_.lock?Ft($i*si((_.load||0)/.55))**2:0,me=oe?ne*(1-.74*ie):0;q.rotation.set($e+Y,-G+.025*F*Ft(A),be-z*Z+.287*ie-.064*Be,"YXZ"),q.position.set(.23*E-.135*Z-.162*me-.094*Ue,Ve+.622*be+.075*ie+.119*Z+.093*hx(Y)+.052*Be,.41*G),ve&&(q.rotation.set($e+ce*(ue?.072:.185)*Pe,-ce*(ue?.049:.128)*Pe,be-.127*Ie-.047*V(.813,.929,.93,1),"YXZ"),q.position.set(.23*N+.122*Ie-(ue?.025:.157)*Pe,Ve+(ue?.79:.69)*Ft(be)+.037*Ie,ce*(ue?.049:.09)*Pe)),Oe(u).rotation.z+=.173*E-.166*Z*(1-E)-.075*me-.18*V(ze-.009,ze+.048,ze+.111,.936)}r.forEach(({s:ue,j:ze,b:Pe,end:Ie,foot:N},E)=>{let Z=Oe(Pe),ye=x[Ie],te=T[E],be=C+P*(O*N.x-X*N.z),z=L+P*(X*N.x+O*N.z),Y=ux(te.x-be,te.z-z)/P;(te.first||Y>1.38)&&(te.x=be,te.z=z,te.first=!1,te.start=-1),te.start<0&&(Y>.105&&Ft(A+$i*ze+ue*$i*.5)>.03||Y>.53)&&(te.start=w,te.ox=te.x,te.oz=te.z,te.tx=be+O*P*F*.23,te.tz=z+X*P*F*.23);let G=te.start<0?1:si((w-te.start)/.11);te.start>=0&&(te.x=mi(te.ox,te.tx,ht(G)),te.z=mi(te.oz,te.tz,ht(G)),G>=1&&(te.start=-1));let ie=(te.x-C)/P,me=(te.z-L)/P,D=.19*Ft(G*$i)+(_.up?.22:0),J=!b&&ze===0?Kn(0,q.rotation.z-.19):0;D+=J*(.39+.21*(1+W*ue)),ve&&!b&&ze===0&&(D+=J*1.16),ve&&!b&&ze===1&&(D+=Kn(0,q.rotation.z-.45)*.32),S.set(ie*O+me*X-N.x-.51*J,D-N.y,me*O-ie*X-N.z+.15*ue*J),Z.rotation.z*=.66,Z.rotation.y=-ue*S.x*.39,Z.rotation.x+=-ue*D*.32,ye.rotation.set(-ue*D*.26,-ue*S.x*.25,0),ye.position.subVectors(s[Ie],N).applyQuaternion(ye.quaternion).add(N).add(S)})}return{root:f,pose:d,dispose(){M.dispose(),h.material.dispose(),m?.dispose()}}}var sf="kodoku:sound:v2",_s=Object.freeze({combat:80,env:6,wings:5,events:80});function nf(n,e=!1){let t={..._s};for(let i of Object.keys(t)){let s=n?.[i];Number.isFinite(s)&&(t[i]=Math.min(e&&(i==="env"||i==="wings")?_s[i]:100,Math.max(0,Math.round(s))))}return t}function o0(){try{let n=localStorage.getItem(sf);return n?nf(JSON.parse(n)):nf(JSON.parse(localStorage.getItem("kodoku:sound:v1")),!0)}catch{return{..._s}}}var yc={soil:"combat",pinch:"combat",knock:"combat",earth:"combat",grove:"env",wings:"wings"},vc={soil:6,pinch:4,knock:3,earth:4},a0=["grove",...Object.entries(vc).flatMap(([n,e])=>Array.from({length:e},(t,i)=>n+i))],l0=[1.15,.92,1.06,.88,.78,.81,.94,1.11,.74,.7];var c0={molt:[.68,1,.53,1],fall:[.35,.91,.7,2],arrival:[.62,1,1.6,5],pulse:[.41,.91,.31,3],victory:[.52,1,1.7,6],defense:[.49,.75,1.4,6]},rf=new Map;function mx(n){return rf.has(n)||rf.set(n,fetch("audio/"+n+".wav").then(e=>{if(!e.ok)throw Error("audio "+n+" "+e.status);return e.arrayBuffer()}).catch(()=>null)),rf.get(n)}function gx(){for(let n of Object.keys(c0))n!=="defense"&&mx(n)}function xx(n,e,t,i){let s=new Map,r=new Set,o=new Map,a=0,l=0,c=0,u=!1;function f(x){return s.has(x)||s.set(x,mx(x).then(M=>{if(!M)throw Error(x);return n.decodeAudioData(M.slice(0))}).catch(()=>null)),s.get(x)}for(let x of rf.keys())f(x);function h(){c++,a=l=0,o.clear();for(let x of r)try{x.stop()}catch{}r.clear(),t.gain.cancelScheduledValues(n.currentTime),t.gain.setTargetAtTime(.78,n.currentTime,.014)}async function p(x,M=!1){if(!Object.hasOwn(c0,x))return!1;let[g,m,T,v]=c0[x],S=n.currentTime;if(M&&h(),!M&&(S-(o.get(x)??-10)<T||l>S&&v<a))return!1;o.set(x,S),(v>=a||S>=l)&&(a=v,l=S+T*.63);let b=c,y=await f(x==="defense"?"arrival":x);if(b!==c||!M&&n.currentTime-S>1.2)return!1;if(!y)return u||(console.warn("Event audio unavailable, using built-in cue."),u=!0),i(),!1;let d=n.currentTime;for(let A of r)if(!(A.priority>v&&!M)){A.mix.gain.setTargetAtTime(0,d,.03);try{A.stop(d+.18)}catch{}}let _=n.createBufferSource(),w=n.createGain();return _.buffer=y,_.playbackRate.value=m,w.gain.value=g,_.mix=w,_.priority=v,_.connect(w),w.connect(e),r.add(_),_.onended=()=>{r.delete(_),_.disconnect(),w.disconnect()},t.gain.cancelScheduledValues(d),t.gain.setTargetAtTime(v>=5?.26:.49,d,.012),t.gain.setTargetAtTime(.78,d+Math.min(1.15,T*.71),.19),_.start(d),!0}return{play:p,clear:h}}var h0={hiss:[.48,.69,.26],coil:[.48,.79,.24],land:[.8,.104,.18],claw:[.82,.09,.24],crack:[.78,.12,.23],skitter:[.82,.27,.34],scuttle:[.86,.66,.32],wings:[.82,1.35,.035]},u0=new Map;function _x(n){return u0.has(n)||u0.set(n,fetch((a0.includes(n)?"sfx19/":"sfx14/")+n+".wav?v=19",{priority:"low"}).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)),u0.get(n)}var yx=[...Object.keys(h0),...a0];if(typeof window<"u")for(let n of yx)_x(n);function vx(n){let t=2*Math.PI,i=(z,Y)=>z+(Y-z)*Math.random(),s=()=>Math.random()*2-1,r=!1,o=!1,a={..._s},l=new Map,c=(z=1)=>{let Y=n.createGain();return Y.gain.value=z,Y},u=c(.78),f=c(0),h=c(0),p=c(0),x=n.createDynamicsCompressor();x.threshold.value=-14,x.ratio.value=5,x.knee.value=10,x.attack.value=.002,x.release.value=.145;let M=c(1),g=c(0),m=c(1),T=c(0);T.connect(x);let v=!1,S=null;u.connect(M),M.connect(x),m.connect(x),x.connect(f),h.connect(g),p.connect(g),g.connect(x),f.connect(n.destination);let b=n.createBiquadFilter();b.type="bandpass",b.frequency.value=1450,b.Q.value=.43,u.connect(b);for(let[z,Y,G]of[[.027,-.51,.095],[.046,.54,.069],[.093,.17,.042]]){let ie=n.createDelay(.12),me=c(G);if(ie.delayTime.value=z,b.connect(ie),ie.connect(me),n.createStereoPanner){let D=n.createStereoPanner();D.pan.value=Y,me.connect(D),D.connect(M)}else me.connect(M)}function y(z,Y,G=!1){let ie=Math.ceil(z*24e3),me=G?Math.floor(.25*24e3):0,D=n.createBuffer(G?2:1,ie,24e3);for(let J=0;J<D.numberOfChannels;J++){let ee=function(Le,Re,Ae,De,lt,Qe=9e-4,jt=4.9){let $t=0,Tn=Math.round(Le*24e3),Xt=Math.min(Math.ceil(24e3*Re),de.length-Tn),Lt=De-Ae;for(let nt=0;nt<Xt;nt++){let Rt=nt/(24e3*Re),yt=1-Rt;$t+=t/24e3*(Ae+Lt*Rt*(2-Rt)),de[Tn+nt]+=lt*Math.sin($t)*Math.min(1,nt/(24e3*Qe))*Math.exp(-jt*Rt)*Math.min(1,yt*14)}},se=function(Le,Re,Ae,De,lt,Qe=7e-4,jt=4){let $t=Math.round(Le*24e3),Tn=Math.min(Math.ceil(Re*24e3),de.length-$t),Xt=1-Math.exp(-t*Ae/24e3),Lt=1-Math.exp(-t*De/24e3),nt=0,Rt=0;for(let yt=0;yt<Tn;yt++){let qt=yt/(24e3*Re);nt+=Lt*(s()-nt),Rt+=Xt*(nt-Rt),de[$t+yt]+=lt*(nt-Rt)*Math.min(1,yt/(24e3*Qe))*Math.exp(-jt*qt)*Math.min(1,(1-qt)*10)}},Ee=function(Le,Re,Ae){se(Le,.016,920,7900,Ae*.91),ee(Le,.025,Re,Re*.77,Ae*.48,32e-5),ee(Le+7e-4,.019,Re*2.14,Re*1.89,Ae*.26,48e-5),se(Le+.004,.048,360,2400,Ae*.5)},Te=function(Le,Re,Ae,De){for(let lt=0;lt<Ae;lt++){let Qe=(lt+Math.random())/Ae;se(Le+Re*Qe*Qe,i(.006,.028),i(430,1200),i(2750,8200),De*i(.5,1)*(1-Qe*.78))}},de=new Float32Array(ie+me);Y({a:de,ping:ee,grit:se,crack:Ee,scatter:Te},J);let le=D.getChannelData(J);for(let Le=0;Le<ie;Le++){let Re=de[Le];if(Le<me){let Ae=Le/me;Re=Re*Ae+de[ie+Le]*(1-Ae)}le[Le]=G?Re:Math.tanh(Re*1.25)*.87}}return D}let d=[.21,.36,.51,.79,.74,.44,.69,.86,.94,1,.27,.73,.92,1.03,1],_=[3100,2200,1720,1020,1210,2380,980,1480,1390,860,2690,1060,1830,814,1080];function w(z,Y){let G=d[z],ie=_[z]*i(.93,1.07);return y(.61,({ping:me,grit:D,crack:J,scatter:de})=>{if(D(0,.063,310,2100,.41*G,.015,2.4),J(.016,ie,.3+.28*G),me(.016+.001,.09+G*.17,235-G*93,104-G*49,.16+.48*G,.0019),me(.016+.003,.055+G*.057,ie*.41,ie*.16,.18+G*.12),D(.016+.002,.14+G*.14,65,650,.39+G*.65,.003),de(.016+.005,.09+G*.2,5+Math.round(13*G),.09+.08*G),z===0)J(.031,2840,.19);else if(z===14)J(.028,1980,.48),J(.049,1200,.39),D(.053,.098,630,4410,.43,.006),me(.12,.15,167,59,.37,.008),D(.298,.189,90,530,.7,.002),de(.302,.154,12,.105);else if(z===1||z===4)J(.044,ie*1.43,.43),D(.056,.12,890,5200,.3,.006),J(.109,ie*.82,.17);else if(z===2)D(.002,.099,1160,6400,.46,.019,2.9),J(.068,ie*1.29,.38);else if(z===5)D(.024,.045,1150,4400,.16,.005);else if(z===6)D(.011,.27,270,1700,.92,.015),de(.024,.135,15,.172);else if(z===7){for(let se=0;se<8;se++)J(.034+se*(.013+.002*se),ie*i(.67,1.54),.34*Math.pow(.78,se));D(.065,.25,740,3600,.35,.018)}else if(z===8)J(.031,830,.42),me(.015,.105,3890,2580,.16,.001),D(.022,.143,1880,7600,.31),J(.08,2070,.21);else if(z===10){me(.014,.071,620,216,.23,.002),me(.043,.102,319,128,.18,.006);for(let se=0;se<5;se++)D(.031+se*.014,.043,680,3460,.17-se*.016,.003)}else if(z===11){J(.036,830,.27);for(let se of[.083,.18,.268])D(se,.127,185,2220,.63,.019,3.6),de(se,.053,5,.108);J(.366,1120,.17)}else if(z===12)J(.023,2570,.4),D(.022,.105,780,5380,.53,.004),D(.061,.51,2490,8160,.27,.052,2.82),D(.119,.318,801,3770,.27,.045),de(.106,.21,10,.11);else if(z===3||z===9||z===13){let se=z===9||z===13?.289:.218;me(.016,.28,109,46,.45*G,.005),J(.041,705,.35),D(.051,.15,130,1640,.61,.024),me(se,.26,121,51,.42*G,.004),D(se,.19,50,1420,.72,.005),de(se,.22,13,.145),J(se+.008,1130,.26)}Y&&J(.014+i(.013,.031),ie*.75,.19)})}let A=()=>y(.57,({grit:z,crack:Y,ping:G,scatter:ie})=>{G(.014,.415,126,42,.58,.008),z(.008,.31,160,1630,1,.014),Y(.019,985,.39),Y(.057,1530,.32),Y(.091,734,.25),ie(.067,.36,32,.18)}),R=z=>y(.42,({ping:Y,grit:G,crack:ie,scatter:me})=>{let D=d[z];G(.002,.25,250,2900,.43,.055,2.85),me(.008,.31,18,.19),ie(.056,_[z],.26),Y(.059,.26,179,58,.23+D*.23,.004),G(.061,.22,90,950,.84,.004),z===10&&(Y(.01,.086,730,324,.27,.004),Y(.1,.061,507,247,.12,.003)),z===11&&me(.024,.296,27,.145),z===12&&G(.002,.397,2080,9140,.38,.052,2)}),P=()=>y(.92,({ping:z,grit:Y,crack:G,scatter:ie})=>{Y(.001,.51,440,4330,.32,.111,3.1),ie(.007,.22,18,.14),G(.119,1360,.31),z(.119,.49,103,54,.52,.005);for(let[me,D]of[[825,.13],[1737,.077],[2690,.035],[4015,.024]])z(.119,.76,me,me*.995,D,.002)});function C(z){let Y=y(z?6.89:7.73,({a:G,grit:ie})=>{let me=0,D=0,J=0,de=0;for(let ee=0;ee<G.length;ee++){let se=s();me+=.031*(se-me),D+=.183*(se-D),J+=.65*(se-J),de+=55e-6*(s()-de),G[ee]=z?(D-me)*.048+(J-D)*.012:((D-me)*.012+me*.04)*(1+Math.min(.4,Math.max(-.4,de*65)))}if(z)for(let ee=0;ee<360;ee++)ie(i(0,7.02),i(.023,.072),i(240,920),i(1800,4350),i(.009,.035))},!0);for(let G=0;G<Y.numberOfChannels;G++){let ie=Y.getChannelData(G),me=0;for(let J of ie)me+=J*J;let D=.024/Math.sqrt(me/ie.length);for(let J=0;J<ie.length;J++)ie[J]*=D}return Y}let L=(z,Y)=>{let G=n.createBufferSource();G.buffer=Y,G.loop=!0,G.connect(z),G.start()},U=!1,k=0,F=-1,B=-1,O=-1,X=-1,q=new Map,ae=new Map,ce=new Map;for(let z of yx)ce.set(z,_x(z).then(Y=>Y&&n.decodeAudioData(Y.slice(0))).then(Y=>(Y&&l.set("cue:"+z,Y),Y)).catch(()=>null));let W=ce.get("grove").then(z=>{z=z||C(!1),l.set("cue:grove",z),L(h,z),h.gain.setTargetAtTime(o?.3:1,n.currentTime,.36)}),he=Promise.all([...ce.values(),W]);function oe(){q.clear();let z=n.currentTime;for(let[Y,G]of ae){G.gain.setTargetAtTime(0,z,.006);try{Y.stop(z+.035)}catch{}}ae.clear()}let xe=(z,Y,G,ie=.32,me=1,D=u,J)=>{if(r||v||k>=14||G<=0)return!1;let de=l.get(z);if(!de){if(!Y)return!1;de=Y(),l.set(z,de)}let ee=n.createBufferSource(),se=c(G);ee.buffer=de,ee.playbackRate.value=me*i(.93,1.07),ee.connect(se);let Ee;return ie&&n.createStereoPanner?(Ee=n.createStereoPanner(),Ee.pan.value=Number.isFinite(J)?Math.max(-.52,Math.min(.52,J)):i(-ie,ie),se.connect(Ee),Ee.connect(D)):se.connect(D),k++,ae.set(ee,se),ee.onended=()=>{k--,ae.delete(ee),ee.disconnect(),se.disconnect(),Ee?.disconnect()},ee.start(),!0},ve=new Map;function Se(z){let Y=vc[z];if(!Y)return z;let G=Math.floor(Math.random()*Y);ve.get(z)===G&&(G=(G+1+Math.floor(Math.random()*(Y-1)))%Y);for(let ie=0;ie<Y;ie++,G=(G+1)%Y)if(l.has("cue:"+z+G))return ve.set(z,G),z+G;return z+G}function K(z,Y,G=1,ie){let me=Se(z);return xe("cue:"+me,null,Y/(1+.085*k),.15,G,u,ie)}function V(z,Y=1,G={}){if(r||v||k>=14||!Number.isFinite(Y)||Y<=0||!Object.hasOwn(h0,z))return!1;let[ie,me,D]=h0[z],J=n.currentTime;if(J-(q.get(z)??-10)<me)return!1;let{lot:de,i:ee,cue:se,pan:Ee}=G,Te=Math.min(1.35,Y);if(z==="wings"){if(!a.wings)return!1;let Re=xe("cue:wings",null,ie*Te,D,.95,T,0);return Re&&q.set(z,J),Re}let le=l0[de]??(ee===0?1.23:ee===3?.99:ee===9||ee===13?.86:1),Le=!1;return z==="land"?(Le=K("earth",.85*Te,le,Ee),Le&&[4,5,8,9].includes(de)&&K("soil",.22*Te,.81*le,Ee)):z==="claw"?(Le=K("pinch",.89*Te,le,Ee),Le&&se===0&&K("soil",.25*Te,.96*le,Ee)):z==="crack"?Le=K("knock",.79*Te,le,Ee):(z==="skitter"||z==="scuttle")&&(Le=K("soil",(z==="skitter"?.61:.74)*Te,le,Ee),Le&&de>=5&&K("knock",.29*Te,le*1.15,Ee)),Le||(Le=xe("cue:"+z,null,ie*Te*.73/(1+.065*k),D,1,u,Ee)),Le&&q.set(z,J),Le}let ne=(z,Y,G)=>z.gain.setTargetAtTime(Y,n.currentTime,G);function we(z){!!z!==o&&(o=!!z,o&&!U&&(L(p,C(!0)),U=!0),ne(h,o?.32:1,.36),ne(p,o?.96:0,.36))}let Me=xx(n,m,u,Pe);function re(z,Y=!1){return r||v&&!Y?Promise.resolve(!1):Me.play(z,Y)}let ge=null,Ce=0;function ke(){if(Ce++,Me.clear(),!ge)return;let{src:z,g:Y}=ge;ge=null,ne(Y,0,.007);try{z.stop(n.currentTime+.05)}catch{}}let We=z=>z==="wings"?.78*a.wings/100:z==="grove"?a.env/100:(z==="soil"?.54:.76)*a.combat/80*.78;async function at(z){if(ke(),r||!Object.hasOwn(yc,z))return!1;let Y=Ce;if(z==="grove"?await W:vc[z]?await Promise.all(Array.from({length:vc[z]},(de,ee)=>ce.get(z+ee))):await ce.get(z),Y!==Ce||r)return!1;let G=l.get("cue:"+Se(z));if(!G||We(z)===0)return!1;let ie=n.createBufferSource(),me=c(1),D=c(We(z)),J=n.currentTime;return ge={src:ie,g:me,id:z,volume:D},ie.buffer=G,ie.connect(me),me.connect(D),D.connect(x),ie.onended=()=>{ge?.src===ie&&(ge=null),ie.disconnect(),me.disconnect(),D.disconnect()},z==="grove"?(me.gain.value=0,me.gain.setTargetAtTime(1,J,.075),me.gain.setTargetAtTime(0,J+4.45,.084),ie.start(J,9.2,5)):ie.start(),!0}function Ue(){ne(M,v?0:a.combat/80,.022),ne(g,v?0:a.env/100,.054),ne(T,v?0:a.wings/100,.014),ne(m,a.events/80,.035),ge&&ne(ge.volume,We(ge.id),.018)}function Be(z){v!==z&&(v=z,z&&(ke(),oe()),Ue())}function Ye(z){a=nf({...a,...z}),Ue()}Ue();function H(z){z!==S&&(S=z,z>0&&z<=10&&!r&&!v&&xe("clock",()=>y(.16,({ping:Y,grit:G})=>{Y(.001,.12,211,82,.45,.002),Y(.003,.055,950,800,.18),G(.002,.021,640,3800,.21)}),z<=3?.46:.28,0,z<=3?1.14:1))}function $e(){ke(),oe(),S=null}function Ve(z){r=!!z,r&&$e(),ne(f,r?0:.88,.012)}let Oe=-1;function ue(z,Y,G=0){if(r||v||n.currentTime-Oe<.062)return;Oe=n.currentTime;let ie=d[z],me=z===12||z===11||z===6,D=z===9||z===13||z===14||z===3;Y&&K("soil",D?.26:.18,D?.92:1.07)||!Y&&K(D?"knock":"pinch",.24+.12*ie,D?.98:1.16)||(Y?xe("pre"+z,()=>y(.23,({grit:J,scatter:de})=>{J(0,.21,me?390:90,me?5500:2100,.64,.082,1.93),J(.042,.128,150,D?980:2300,.76,.07,2.21),D&&de(.017,.106,6,.145)}),.21+.24*ie,.22,G===3?.81:G===1?1.17:1):xe("snap"+z,()=>y(.225,({grit:J,crack:de,ping:ee,scatter:se})=>{de(.004,_[z]*1.15,.56),ee(.008,.136,D?172:240,72,.48*ie,.003),J(.002,.136,260,me?5360:2500,.52,.002),se(.027,.087,5,.091)}),.26+.32*ie))}function ze(z,Y,G={}){if(r||v)return;let ie=n.currentTime,me=d[z];if(ie-F>(z===0?.077:.032)||me>.72&&ie-B>.072||Y){let D=Math.random()<.5?0:1,J=[1,4,6,7,8,11,12,14].includes(z)?"pinch":[3,9,13].includes(z)?"knock":z===10?"earth":"soil",de=G.near===!1?.65:1,ee=G.paired||K(J,(.27+.34*me)*de,l0[G.lot]??1.33-.39*me,G.pan);xe("h"+z+D,()=>w(z,D),(.31+.37*me)*(ee?G.paired?.125:.27:1)*de*i(.86,1.03)/(1+.084*k),.23,1,u,G.pan),F=ie,me>.72&&(B=ie)}Y&&xe("kill",A,.3,.15)}function Pe(){r||n.currentTime-X<.56||(X=n.currentTime,xe("king",P,.53,0))}function Ie(z,Y){if(!r){if(n.currentTime-O>.06){O=n.currentTime;let G=K("soil",.31,.92);xe("s"+z,()=>R(z),G?.24:.52)}Y&&Pe()}}let N=-1;function E(z,Y){let G=n.currentTime;v||r||z===5||!a.combat||k>=5||G-N<.57||G-F<.16||K("soil",z===0?.046:z===7||z===12?.116:.095,z===12?.75:1.13-.18*d[z],Y)&&(N=G)}let Z=new Map,ye=0,te=null;async function be(z,Y=0){let G=++ye;if(te){try{te.stop()}catch{}te.disconnect(),te=null}if(!z||r||v)return;let ie=n.currentTime;Z.has(z)||Z.set(z,fetch("lot/"+z+".wav").then(J=>J.arrayBuffer()).then(J=>n.decodeAudioData(J)).catch(()=>null));let me=await Z.get(z);if(G!==ye||r||v)return;if(!me){Pe();return}let D=Y+n.currentTime-ie;D>=me.duration||(te=n.createBufferSource(),te.buffer=me,te.connect(m),te.start(0,D))}return{stepOnSoil:E,hit:ze,snap:ue,special:V,spawn:Ie,crown:Pe,update:we,mute:Ve,event:re,setMix:Ye,clock:H,pause:Be,reset:$e,lottery:be,listen:at,stopPreview:ke,ready:he}}var gi=n=>document.getElementById(n);function Mx({onCreate:n,isBoss:e,isPaused:t}){let i=gi("audioBtn"),s=gi("mixer"),r=null,o=null,a=!0,l=0,c=0,u=!0,f=o0(),h=f.wings||_s.wings;s&&gx();let p=d=>{s&&(gi("soundHint").textContent=d)};function x(){for(let d of[i,gi("enableMixer")])d&&(d.textContent=a?"\u97F3\u3092\u51FA\u3059":"\u97F3 ON",d.title=a?"\u97F3\u3092\u51FA\u3059":"\u6D88\u97F3\u3059\u308B",d.setAttribute("aria-pressed",String(!a)))}let M=()=>o?.pause(!!(document.hidden||t()||s?.open));document.addEventListener("visibilitychange",()=>{document.hidden&&(c++,o?.stopPreview()),M()});async function g(){let d=++l;try{let _=window.AudioContext||window.webkitAudioContext;if(!_)throw Error("Web Audio unavailable");(!r||r.state==="closed")&&(r=new _,o=null,r.onstatechange=()=>{!a&&r.state==="interrupted"&&(i.textContent="\u97F3\u3092\u518D\u958B")});let w=r.resume();return o||(o=vx(r),o.mute(!0),o.setMix(f),n(o)),await w,d!==l?!1:(a=!1,M(),o.mute(!1),x(),!0)}catch{return a=!0,x(),i.textContent="\u97F3\u3092\u518D\u8A66\u884C",p("\u518D\u751F\u3067\u304D\u307E\u305B\u3093\u3002\u30D6\u30E9\u30A6\u30B6\u306E\u97F3\u58F0\u8A2D\u5B9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"),!1}}async function m(){if(!a&&r?.state==="running"){c++,l++,u=!1,a=!0,o.mute(!0),x(),p("\u3059\u3079\u3066\u306E\u97F3\u3092\u6D88\u3057\u307E\u3057\u305F\u3002");return}u=!0,await g()&&p("\u8A66\u8074\u3057\u305F\u3044\u97F3\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002")}if(i.onclick=m,x(),window.addEventListener("storage",d=>{d.key===sf&&(f=o0(),s&&S(),o?.setMix(f))}),!s)return{open:()=>!1};let T=!1,v=async()=>{if(!(!u||T||!a&&r?.state==="running")){T=!0;try{await g()}finally{T=!1}}};v();for(let d of["pointerdown","keydown","touchend"])addEventListener(d,()=>{u&&r&&r.state==="suspended"&&r.resume().catch(()=>{}),v()},!0);function S(){for(let d of Object.keys(_s)){let _=gi("mix-"+d);_.value=f[d],_.nextElementSibling.value=f[d]+"%",_.setAttribute("aria-valuetext",f[d]?f[d]+"%":"\u6D88\u97F3")}gi("muteWings").setAttribute("aria-pressed",String(!f.wings)),gi("muteWings").textContent=f.wings?"\u7FBD\u97F3\u3092\u6D88\u3059":"\u7FBD\u97F3\u3092\u623B\u3059"}function b(d){f={...d},f.wings&&(h=f.wings),S(),o?.setMix(f);try{localStorage.setItem(sf,JSON.stringify(f))}catch{}}function y(){s.open||document.querySelector("dialog[open]")||(p("\u30DC\u30BF\u30F3\u3092\u62BC\u3059\u3068\u8A2D\u5B9A\u4E2D\u306E\u97F3\u91CF\u3067\u8A66\u8074\u3067\u304D\u307E\u3059\u3002"),s.showModal(),M())}gi("enableMixer").onclick=m,gi("soundSettings").onclick=y,gi("shutMix").onclick=()=>s.close(),s.onclose=()=>{c++,o?.reset(),M()},gi("muteWings").onclick=()=>{b({...f,wings:f.wings?0:h}),p(f.wings?"\u7FBD\u97F3\u3092"+f.wings+"%\u306B\u623B\u3057\u307E\u3057\u305F\u3002":"\u7FBD\u97F3\u3092\u6D88\u3057\u307E\u3057\u305F\u3002\u307B\u304B\u306E\u97F3\u91CF\u306F\u305D\u306E\u307E\u307E\u3067\u3059\u3002")},gi("quietMix").onclick=()=>{b({...f,env:_s.env,wings:f.wings?_s.wings:0}),p("\u74B0\u5883\u97F3\u30926%\u3001\u7FBD\u97F3\u3092"+f.wings+"%\u306B\u3057\u307E\u3057\u305F\u3002")};for(let d of Object.keys(_s)){let _=gi("mix-"+d);_.oninput=()=>{b({...f,[d]:Number(_.value)}),p(_.getAttribute("aria-label")+"\u3000"+(f[d]?f[d]+"%":"\u6D88\u97F3"))}}S();for(let d of s.querySelectorAll("[data-cue]"))d.onclick=async()=>{let _=++c,w=d.dataset.cue,A=Object.hasOwn(yc,w),R=A?yc[w]:"events";if(o?.stopPreview(),!f[R]){p(gi("mix-"+R).getAttribute("aria-label")+"\u306F0%\u3067\u3059\u3002\u8A66\u8074\u3059\u308B\u306B\u306F\u97F3\u91CF\u3092\u4E0A\u3052\u3066\u304F\u3060\u3055\u3044\u3002");return}if((a||r?.state!=="running")&&!await g()||_!==c||!s.open||document.hidden)return;p("\u6E96\u5099\u4E2D\u3000"+d.textContent);let P=A?await o.listen(w):await o.event(w,!0);_===c&&s.open&&p(P?"\u8A66\u8074\u3000"+d.textContent+"\u3000"+f[R]+"%":"\u97F3\u6E90\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002")};return{open:()=>s.open,show:y}}function Sx({kinds:n,files:e,getState:t,spawn:i}){let s=new Set,r=Object.freeze(n.map(([a,l],c)=>Object.freeze({species:e[c],label:a,coins:l,slots:c===0?5:1})).concat(Object.freeze({species:"gacha199",label:"\u30AB\u30D6\u30C8\u30FB\u30AF\u30EF\u30AC\u30BF\u30AC\u30C1\u30E3",coins:199,slots:1})));function o(a={}){let l=v=>({ok:!1,reason:v});if(!a||typeof a!="object")return l("invalid");let{species:c,name:u,eventId:f,userId:h}=a;if(h!=null&&(typeof h!="string"||!h.trim()||h.length>80))return l("userId");if(typeof u!="string"||!u.trim())return l("name");if(typeof f!="string"||!f.trim()||f.length>160)return l("eventId");let p=f.trim();if(s.has(p))return l("duplicate");let x=c==="gacha199",M=x?15:e.indexOf(c);if(a.skin!=null&&(M!==12||!dn.some(v=>v.id===a.skin)))return l("skin");if(M<0)return l("species");let g=t();if(!g.ready)return l("loading");if(g.trial)return l("trial");if(g.triad)return l("triad");if(g.paused)return l("paused");if(g.alive+(g.reserved||0)+r[M].slots>g.capacity)return l("full");let m=Array.from(u.trim().replace(/[\u0000-\u001f\u007f]/g,"")).slice(0,9).join("");if(!m.trim())return l("name");let T={};return typeof a.avatar=="string"&&/^https:\/\/[^\s"'<>]{4,600}$/.test(a.avatar)&&(T.pic=a.avatar),h!=null&&(T.key=h.trim()),x&&Object.assign(T,Nc()),M===12&&(T.skin=a.skin==null?As(5):dn.findIndex(v=>v.id===a.skin)),i(M,m,T)===!1?l("full"):(s.add(p),s.size>4096&&s.delete(s.values().next().value),{ok:!0,eventId:p,species:c,name:m,slots:r[M].slots,...x?{prize:Ut[T.lot].id,power:Ut[T.lot].power}:M===12?{skin:dn[T.skin].id}:{}})}window.Kodoku=Object.freeze({version:1,prizes:Ut,skins:dn,roster:r,state:t,summon:o})}var f0={duration:3e3,hit:2100},Mc={duration:5e3,hit:3700},bx=Object.freeze({gila:f0,tarantula:f0,scolopendra:f0,scorpio:Mc,hercules:Mc,viper:Mc,ricky:Mc,giraffa:Mc});function wx({kinds:n,files:e,strike:t,sound:i,blocked:s=()=>!1}){let r=document.querySelector("main"),o=null,a=g=>g===15||!!bx[e[g]];function l(){o?.dispose(),o=null}function c(){o?.tick()}document.addEventListener("visibilitychange",c),window.addEventListener("pageshow",c);let u=new Map;function f(g){let m=document.createElement("video");return m.preload="auto",m.muted=m.defaultMuted=m.playsInline=!0,m.disablePictureInPicture=m.disableRemotePlayback=!0,m.setAttribute("aria-hidden","true"),m.src=g,m}function h(g){u.has(g)||(u.set(g,null),fetch(g+".mp4?v=17",{priority:"low"}).then(m=>{if(!m.ok)throw Error();return m.blob()}).then(m=>{if(u.has(g)){let T=URL.createObjectURL(m);u.set(g,{url:T,video:f(T)})}}).catch(()=>u.delete(g)))}window.addEventListener("pagehide",g=>{if(!g.persisted){l();for(let m of u.values())m&&URL.revokeObjectURL(m.url);u.clear()}});function p(){e.forEach((g,m)=>{if(!a(m))return;let T=new Image;T.fetchPriority="low",T.src="intro/"+g+".webp?v=17",navigator.connection?.saveData||h("intro/"+g)})}function x(g){l(),a(g)&&M(g,null,()=>{})}function M(g,m,T,v={}){if(g===15){o=$g({host:r,meta:v,name:m,sound:i,blocked:s,done:()=>{o=null,T()}});return}let[S,b]=n[g],y=g===12?og(v.skin):"intro/"+e[g],{duration:d,hit:_}=bx[e[g]],w=document.createElement("div");w.className=d===5e3?"summon-reel long":"summon-reel",w.innerHTML=`<div class="reel-still"></div>
      <div class="reel-grade"></div>
      <div class="reel-price"></div>
      <div class="reel-title"><div></div><b></b></div>`;let A=u.get(y),R=A?.video||f(y+".mp4?v=17");w.querySelector(".reel-still").after(R),w.querySelector(".reel-price").textContent=b.toLocaleString("ja-JP")+" \u30B3\u30A4\u30F3",w.querySelector(".reel-title div").textContent=m===null?"\u53EC\u559A":m+" \u304C\u53EC\u559A",w.querySelector(".reel-title b").textContent=g===12?S+"\u3000"+dn[Gh(v.skin)].name:S,w.classList.toggle("long-title",S.length>10),w.querySelector(".reel-still").style.backgroundImage='url("'+y+'.webp?v=17")',w.style.setProperty("--duration",d+"ms"),r.append(w);let P=!1,C=!1,L=!1,U=!1,k=!1,F=0,B=0,O=performance.now(),X=[],q=0,ae={dispose:W,tick:K};o=ae;function ce(){q++,R.onplaying=R.onerror=R.onended=null,R.pause(),A&&!R.error?R.readyState&&(R.currentTime=0):(A&&(URL.revokeObjectURL(A.url),u.delete(y)),R.removeAttribute("src"),R.load())}function W(){o===ae&&(o=null,P||ce(),w.remove())}function he(){X=w.getAnimations?.({subtree:!0})||[];for(let V of X)V.pause(),V.currentTime=F}function oe(){C||o!==ae||(C=!0,O=performance.now(),B=0,w.classList.add("playing"),he())}function xe(){P||o!==ae||(P=!0,ce(),w.classList.add("still"),C?he():oe())}function ve(){let V=++q;try{R.play()?.catch(()=>{V===q&&!L&&xe()})}catch{xe()}}function Se(){o===ae&&(W(),T())}function K(){if(o!==ae)return;let V=performance.now(),ne=Math.max(0,V-O);if(O=V,document.hidden||s()){L||(L=!0,q++,P||R.pause());return}if(!(L&&(L=!1,!P&&!k&&ve(),!k))){if(P)F+=ne;else{let we=R.currentTime*1e3||0;if(we>F?(oe(),F=we,B=0):B+=ne,!k&&B>=(m===null?1750:950)){xe();return}}if(!(!C&&!k)){if(!U&&F>=_&&(U=!0,t(g)),k||F>=d){Se();return}for(let we of X)we.currentTime=F}}}R.onplaying=oe,R.onerror=xe,R.onended=()=>{k=!0,K()},document.hidden||s()?L=!0:ve()}return{eligible:a,play:M,preview:x,clear:l,warm:p,update:c,active:()=>!!o,showingPreview:()=>!!o?.preview}}function Tx({intros:n,enter:e,changed:t=()=>{}}){let i=[],s=null,r=0,o=0,a=()=>({introActive:!!s,pending:i.length+ +!!s,reserved:r});function l(){if(!s)for(;i.length;){let h=i[0];if(n.eligible(h.i)){if(o>1e-8)return;s=i.shift(),n.play(h.i,h.name,()=>{s===h&&(s=null,r-=h.slots,o=.8,e(h.i,h.name,h.meta),t(a()))},h.meta);return}i.shift(),r-=h.slots,e(h.i,h.name,h.meta)}}function c(h,p,x={}){let M=h===0?5:1;r+=M,i.push({i:h,name:p,slots:M,meta:{...x}}),l(),t(a())}function u(h){if(!s&&(o=Math.max(0,o-h),i.length)){let p=i.length;l(),i.length!==p&&t(a())}}function f(){s=null,i.length=0,o=r=0,n.clear(),t(a())}return{submit:c,advance:u,reset:f,status:a}}var Za,qa,Fe=n=>document.getElementById(n),Q=Fe("arena").getContext("2d"),{sin:je,cos:mt,PI:Ht,hypot:xi,random:Rr}=Math,gt=(n,e,t)=>Math.min(t,Math.max(e,n)),Li=(n,e)=>n+(e-n)*Rr(),Ax=(...n)=>new $(...n),Un=[["\u30A2\u30EA \xD75",1,21,5,70,10,13521446],["\u30CF\u30B5\u30DF\u30E0\u30B7",5,65,12,69,17,11948340],["\u30AB\u30DE\u30AD\u30EA",10,72,16,83,21,8439361],["\u30AB\u30D6\u30C8\u30E0\u30B7",20,144,16,54,24,9984057],["\u30AF\u30EF\u30AC\u30BF",30,119,22,61,24,4412009],["\u30B9\u30BA\u30E1\u30D0\u30C1",50,80,17,115,22,16361751],["\u30BF\u30E9\u30F3\u30C1\u30E5\u30E9",100,155,18,71,25,12019001],["\u30AA\u30AA\u30E0\u30AB\u30C7",299,340,31,79,24,14567960],["\u30B5\u30BD\u30EA",500,480,38,58,26,15350300],["\u30D8\u30E9\u30AF\u30EC\u30B9",1e3,950,64,51,29,15383102],["\u6BD2\u30AC\u30A8\u30EB",15,66,10,68,17,2330101],["\u6BD2\u30C8\u30AB\u30B2",99,128,17,57,24,15369761],["\u6BD2\u86C7",2150,1150,72,74,29,14953492],["\u30EA\u30C3\u30AD\u30FC\u30D6\u30EB\u30FC",1200,1100,70,51,29,5683967]];Un.push(["\u30AE\u30E9\u30D5\u30A1\u30CE\u30B3\u30AE\u30EA\u30AF\u30EF\u30AC\u30BF",999,...Un[9].slice(2,6),13933140]);function el(n){let e=5.45*n.r,t=n.a;n.chain||(n.chain=Array.from({length:25},(r,o)=>[n.x-mt(t)*o*e/24,n.y-je(t)*o*e/24]));let i=n.chain;i[0]=[n.x,n.y];let s=t;for(let r=1;r<25;r++){let[o,a]=i[r-1],l=i[r],c=Math.atan2(a-l[1],o-l[0]);s+=gt(Math.atan2(je(c-s),mt(c-s)),-.24,.24),l[0]=o-mt(s)*e/24,l[1]=a-je(s)*e/24}}var pt=[],Ka=[],Ne=0,w0=0,p0=3,Bt,_i=!0,js=!1,Di=0,T0,al=0,m0=["\u7D05\u84EE","\u3072\u306A\u305F","\u73B2","\u304F\u308D","\u86CD","\u3042\u305A\u304D","\u307E\u308B","\u767D\u591C","\u5C0F\u6885","\u30CF\u30EB","\u6708\u5F71","\u30AB\u30A4"];async function Px(n){let e=0,t=()=>n(++e);await Promise.all([dx(t),Eg(t),lx(t),...Fe("picks")?[]:[ag(),Pg(t),jg()]])}var lf=60,hn=wx({kinds:Un,files:li,sound:(n,e)=>Pt?.lottery(n,e),strike:n=>Pt?.hit(n,!1),blocked:()=>Qa()}),cf=!1,ro=Tx({intros:hn,enter:ob,changed({introActive:n,pending:e}){let t=Fe("entranceStatus");t&&(t.hidden=!n,t.textContent=n?"\u6226\u95D8\u4E00\u6642\u505C\u6B62"+(e>1?"\u3000\uFF5C\u3000\u6B21\u306E\u53EC\u559A "+(e-1)+"\u4EF6":""):"",t.parentElement.classList.toggle("summoning",n))}});function of(n,e,t={}){return pt.length+ro.status().reserved+(n?1:5)>lf?(ts("\u5BB9\u5668\u304C\u3044\u3063\u3071\u3044\u3067\u3059"),hn.active()&&(Fe("entranceStatus").textContent="\u6226\u95D8\u4E00\u6642\u505C\u6B62\u3000\uFF5C\u3000\u6E80\u54E1"),!1):(ro.submit(n,e,t),!0)}function ob(n,e,t={}){let i=ff(n===15?Ut[t.lot].actor:n,e,!0,!1,t);if(i&&hn.eligible(n)){if(cf=!0,Jt!==1){let s=n===7?-1.26:n===12?-1.02:n===9||n===13?.47:n===14?.36:0;Ni=i.x+s*i.r*mt(i.a),vi=i.y+s*i.r*je(i.a),zt=Jt===2?2.5:1.89,Ir=gt(.71+cl,.31,1.51),Pc=0}al=0,Fe("feed").textContent=(i.rare?"\u9EC4\u91D1\u5909\u7570\u3000":"")+e+"\u3000"+oi(i)+" \u53C2\u6226\uFF01",oo(0)}}var mn=!1,gn=325,Cr=535,af=351,tl=1,Vn=!1,Sc=!0,uf=!1,Pt,Ze=null,ri=null,wn=0,Jt=3,Ss=0,Ja=0,Ui=0,ja=0,ll=0,cl=0,zt=1,Ni=225,vi=323,Ir=1.43,Ks=0,Pc=0,Vo=[],Ac=[],Ec=!1,ns=new hr,zn=new Ei(-225,225,400,-400,.5,2200),ao=new Image,Ho=document.createElement("canvas"),vn=null,nl;try{let n=Ho.getContext("webgl2",{alpha:!0,antialias:!0});n&&(vn=new kh({canvas:Ho,context:n,alpha:!0,antialias:!0}))}catch{}vn||(nl=za(648,1152));ns.add(new Eo(16775400,11638910,1.21));var yi=new Ri(16770228,2.3),Lx=new Ri(12838655,2.5),Nx=new Ri(16763267,.77),Rc=new Ro(16758884,0,104);yi.position.set(-105,781,120);yi.target.position.set(225,0,325);Lx.position.set(190,110,-230);Nx.position.set(40,70,100);ns.add(yi,yi.target,Lx,Nx,Rc);if(vn){vn.setSize(900,1600,!1),vn.shadowMap.enabled=!0,vn.shadowMap.type=Co,yi.castShadow=!0,yi.shadow.mapSize.set(1024,1024),yi.shadow.normalBias=.35,yi.shadow.bias=-33e-5,Object.assign(yi.shadow.camera,{left:-340,right:340,top:350,bottom:-350,near:50,far:1530}),yi.shadow.camera.updateProjectionMatrix();let n=new ln(new pr(1700,1700),new To({opacity:.53}));n.rotation.x=-Ht/2,n.position.set(225,-.4,325),n.receiveShadow=!0,ns.add(n),Ho.addEventListener("webglcontextlost",e=>{e.preventDefault(),vn=null,nl=za(648,1152),n.visible=!1})}var oi=n=>Ut[n.lot]?.short||(n.i===12&&dn[n.skin]?"\u6BD2\u86C7\u30FB"+dn[n.skin].name:n.i===14?"\u30AE\u30E9\u30D5\u30A1":Un[n.i][0].replace(" \xD75","")),lo=n=>Math.atan2(je(n),mt(n));function ts(n){Fe("tip").textContent=n,al=Ne+1.23}function co(n,e,t,i,s=1){for(let r=0;r<t;r++){let o=Li(0,Ht*2),a=Li(17,111);Ka.push({x:n,y:e,z:s,dx:a*mt(o),dy:a*je(o),dz:Li(20,139),size:Li(.6,2.4),life:Li(.18,.64),color:r%3?i:r%2?"#8b5a36":"#463223"})}}function g0(n){let e=n.lot!=null?ka(n.lot):n.i<7||n.i===14?Oa(n.i):n.i>=10&&n.i<=12?cx(n.i):px(n.i);n.i===12&&lg(e,n.skin),n.rig=e,ns.add(e.root),n.mats=[],e.root.traverse(t=>{if(t.isMesh){if(n.lot==null&&(n.i<7||n.i===14)&&(t.material=t.material.clone()),n.i===14&&n.lot==null){let i=t.geometry,s=i.attributes.position;if(!i.attributes.kodokuShell){let r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let a=o>=13202;r[2*o]=a?.48:s.getY(o)>.34?.36:.27,r[2*o+1]=a?1.23:1.06}i.setAttribute("kodokuShell",new Nt(r,2))}qr(t.material)}n.mats.push(t.material),t.castShadow=!0,t.receiveShadow=!0,n.rare&&n.i!==12&&t.material.color.setRGB(2.25,1.48,.47)}})}function hf(n){ns.remove(n.rig.root),n.rig.dispose(),n.lot==null&&(n.i<7||n.i===14)&&n.mats.forEach(e=>e.dispose())}function ff(n,e,t=!1,i=!1,s={}){if(pt.length+ro.status().reserved+(n?1:5)>lf){t&&ts("\u5BB9\u5668\u304C\u3044\u3063\u3071\u3044\u3067\u3059");return}let r=++w0,o=r*2.4,a=!i&&t&&s.lot==null&&Rr()<.055,l=Ut[s.lot]?.stats||Un[n],c=l[2]*(a?1.5:1),u=225+112*mt(o),f=gn+128*je(o);i&&([u,f]=[[308,214],[117,194],[85,416],[326,385],[226,497],[165,319]][r-1],f=138+(f-138)*tl,u=225+(u-225)*.72,f=gn+(f-gn)*.5,o=Math.atan2(f-gn,u-225));let h;for(let p=0;p<(n?1:5);p++){let x=o+Ht;i&&n===9&&(x=.25),mn&&i&&(c=[237,222,207][n-7],[u,f]=[[229,195],[352,415],[95,395]][r-1],f=138+(f-138)*tl,u+=Li(-17,17),f+=Li(-15,15),x=Math.atan2(gn+8-f,225-u));let M={id:r,i:n,name:e,key:s.key,pic:s.pic,manual:t,lot:s.lot,stats:l,skin:n===12?s.skin??As(5):void 0,x:u+(n?0:23*mt(p*1.26)),y:f+(n?0:23*je(p*1.26)),a:x,r:l[5],step:0,hit:0,atk:0,cd:i?.98:.36,hp:c,max:c,kills:0,rare:a,vx:0,vy:0,age:0,up:0,wind:0};if(n===7&&(el(M),i)){let g=M.a;for(let m=1;m<=24;m++)g+=.153,M.chain[m]=[M.chain[m-1][0]-5.45*M.r*mt(g)/24,M.chain[m-1][1]-5.45*M.r*je(g)/24]}g0(M),pt.push(M),h=M}return t&&Vn&&(Vn=!1,Fe("duel").textContent="\u4E09\u3064\u5DF4",Fe("reset").textContent="\u30EA\u30BB\u30C3\u30C8"),t&&mn&&(mn=!1,Fe("duel").textContent="\u4E09\u3064\u5DF4",_i=Sc,gf()),i||(co(u,f,15,t?"#6ee9de":"#f2c772"),Pt?.spawn(n,a)),(t||a)&&(ts((a?"\u9EC4\u91D1\u5909\u7570\u3000":"")+e+"\u3000"+l[0]),Jt!==1&&(Ze=h,ri=null,wn=Ne+2.3,Ss=wn+.55)),h}function gf(){Fe("autoBtn").textContent=_i?"\u81EA\u52D5 ON":"\u81EA\u52D5 OFF",Fe("autoBtn").setAttribute("aria-pressed",_i)}var et=null,ul=0,Js=0,il=new Map,ys=null,sl=0,Pi=!1,Ms=null,Cc=[],df=Pf(),xf;function _f(n,e,t="gold",i=1.48,s=1){Ms&&Ms.until>Ne&&Ms.priority>s||(Ms={title:n,sub:e,tint:t,born:Ne,until:Ne+i,priority:s})}function Dx(){for(let n of pt)n.duet&&_0(n.duet),n.special=!1,n.act=void 0,n.lock=n.held=n.heldBy=null,n.wind=n.atk=n.grip=n.snaredUntil=n.toss=n.twist=n.sway=n.bank=n.beat=n.load=n.release=0,n.toxins=null,n.leap=0,n.cd=Math.max(.45,n.cd)}function A0(n){if(et||mn||n.hp<=0||n.crowned)return;Dx(),et=n,n.crowned=!0,n.beforeRaid=n.max,n.raidStart=Ne;let e=pt.filter(i=>i!==n&&i.hp>0),t=e.reduce((i,s)=>i+(s.stats||Un[s.i])[3],0);n.hp=n.max=Math.round(670+n.max*1.15+Math.min(1150,t*5.6)),n.up=n.fall=n.vx=n.vy=0,il.clear(),ys=null,Js=Ne+1.35,ul=Js+45,sl=Js+4.1,Bt=Ze=n,ri=null,Ss=Ne+3,wn=Ne+2.4;for(let i of e){let s=Math.atan2(i.y-n.y,i.x-n.x);i.vx=mt(s)*76,i.vy=je(s)*76}_f("\u8831\u6BD2\u306E\u4E3B\u3001\u964D\u81E8",n.name+"\u300020\u9023\u52DD\u3000\u5168\u54E1\u3067\u8A0E\u4F10\u305B\u3088","red",2.18,5),Fe("feed").textContent="\u5171\u95D8\u958B\u59CB\u3000\u53EC\u559A\u3057\u305F\u87F2\u306F\u5168\u54E1\u5473\u65B9",rl="",al=0,Ui=6,Rc.intensity=6e3,co(n.x,n.y,42,"#ff8e4c",n.r*.68),Pt?.event("arrival")}function Ux(n){let e=et;if(!e)return;let[t,i]=[...il].sort((o,a)=>a[1]-o[1])[0]||[],s=n?"\u8A0E\u4F10\u6210\u529F":"\u8831\u6BD2\u306E\u4E3B\u3001\u9632\u885B\u6210\u529F",r=n?"\u3068\u3069\u3081\u3000"+n.name+"\u3000\uFF0F\u3000\u6700\u591A\u30C0\u30E1\u30FC\u30B8\u3000"+(t??n.name):e.name+" \u304C45\u79D2\u9593\u5B88\u308A\u629C\u3044\u305F";if(ys={result:s,detail:r,until:Ne+4,mvp:t,damage:i,slayer:n?.name},et=null,ul=0,sl=0,Dx(),!n){let o=e.hp/e.max;e.max=e.beforeRaid,e.hp=Math.min(e.max,Math.max(1,Math.ceil(e.max*o)))}Js=Ne+2.2,wn=Ne+2.7,Ss=wn+1,Ze=n||e,ri=null,al=0,Ui=7,Fe("feed").textContent=r,rl="",_f(s,r,n?"gold":"red",2.65,6),co(e.x,e.y,62,"#ffc768",e.r*.72),Pt?.event(n?"victory":"defense")}function ab(){let n=et;if(!(!n||Ne<sl)){sl=Ne+(n.hp/n.max<.34?3.8:5.35),n.shock=Ne;for(let e of pt){if(e===n||e.hp<=0)continue;let t=e.x-n.x,i=e.y-n.y,s=xi(t,i)||1;if(s>3.55*n.r)continue;let r=170+120*(1-s/(3.55*n.r));e.vx=t*r/s,e.vy=i*r/s,e.up=Math.max(e.up,1),e.fall=92}Ui=4.2,co(n.x,n.y,25,"#f38d45"),Pt?.event("pulse")}}function lb(n,e){n.shed=Ne;for(let t=0;t<32;t++){let i=t%2===0?1:-1,s=t/32,r=n.a+i*Ht*.5,o=(.5-s)*2.2*n.r,a=n.r*(.16+.24*je(s*Ht))*i,l=n.x+mt(n.a)*o-je(n.a)*a,c=n.y+je(n.a)*o+mt(n.a)*a;n.i===7&&n.chain&&([l,c]=n.chain[Math.min(24,Math.floor(s*24))]),Cc.push({x:l,y:c,h:n.r*.72,a:r+.45*je(t*5),speed:35+53*je(37*t)**2,d:2+n.r*(.09+.12*mt(t*9)**2),born:Ne+.105*s,j:t})}n.healthGain=e,_f(n.name+"\u3000"+Fc(n.kills),n.kills+"\u9023\u52DD\u3000\u8131\u76AE\u3067 HP +"+e,"jade",1.23,2),Pt?.event("molt")}function cb(n,e){let t=e===et,i=n===et,s=e===Bt&&e.kills>0&&!et;if(n.kills++,!i){n.kills<=7&&(n.max+=(n.stats||Un[n.i])[2]*.08);let r=Z0(n.kills),o=n.hp;n.hp=Math.min(n.max,n.hp+(r?n.max*r:Math.min(e.max*.14,n.max*.1))),r&&lb(n,Math.round(n.hp-o))}df.record(n),t?Ux(n):s&&(_f("\u738B\u8005\u9665\u843D",n.name+" \u304C "+e.name+" \u306E"+e.kills+"\u9023\u52DD\u3092\u6B62\u3081\u305F","red",1.58,3),Pt?.event("fall")),Pi&&!et&&!mn&&n.kills>=20&&!n.crowned&&(t?n.inherits=!0:A0(n))}function yf(n=!1,e=!1){if(Vn&&!e&&(_i=Sc),e&&!Vn&&(Sc=_i),Vn=e,e&&(_i=!1),Fe("reset").textContent=e?"\u901A\u5E38\u6226":"\u30EA\u30BB\u30C3\u30C8",ro.reset(),cf=!1,Pt?.reset(),et=Ms=ys=null,Cc=[],il.clear(),ul=sl=Js=0,n&&!mn&&(Sc=_i),mn&&!n&&(_i=Sc),n&&(_i=!1),mn=n,uf=!1,b0=-1,rl="",Fe("duel").textContent=mn||e?"\u518D\u6226":"\u4E09\u3064\u5DF4",gf(),Fe("duel").title=e?"\u30AE\u30E9\u30D5\u30A1\u5BFE\u30D8\u30E9\u30AF\u30EC\u30B9\u3092\u3082\u3046\u4E00\u5EA6":"\u30AA\u30AA\u30E0\u30AB\u30C7\u3001\u30B5\u30BD\u30EA\u3001\u30D8\u30E9\u30AF\u30EC\u30B9\u3067\u65B0\u3057\u3044\u5BFE\u6226\u3092\u59CB\u3081\u307E\u3059",[...pt,...Vo].forEach(hf),pt=[],Vo=[],Ka=[],Ac=[],Bt=Ze=ri=null,w0=Ne=Di=al=wn=Ss=Ja=Ui=ja=ll=cl=Ks=Pc=0,p0=4,zt=1,Ni=225,vi=gn,Ir=Jt===3?1.43:1.12,e){let t=Rr()<.5?[9,14]:[14,9],i=Li(-.47,.47),s=Li(75,93);for(let r of t){let o=ff(r,r===14?"\u30AE\u30E9\u30D5\u30A1":"\u30D8\u30E9\u30AF\u30EC\u30B9",!1,!0),a=r===14?1:-1;o.x=225-a*s*mt(i),o.y=gn-a*s*je(i),o.a=i+(r===14?0:Ht)}Fe("feed").textContent="\u30AE\u30E9\u30D5\u30A1\u3000\u5BFE\u3000\u30D8\u30E9\u30AF\u30EC\u30B9\u3000\u3000HP 260 \uFF0F \u653B\u6483 29",zt=1.41,Ir=.92;return}(mn?[7,8,9].sort(()=>Rr()-.5):new URLSearchParams(location.search).get("venom")==="1"&&!Pi?[13,10,11,8,12,9]:Pi?[7,0,2,8,5,9]:[3,0,2,4,5,1]).forEach((t,i)=>ff(t,m0[i],!1,!0)),Fe("feed").textContent=mn?"\u4E09\u3064\u5DF4\u3000\u6700\u5F8C\u306E\u4E00\u5339\u304C\u52DD\u8005":"\u87F2\u3092\u30BF\u30C3\u30D7\u3067\u8FFD\u8DE1\u3000\uFF0F\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u8996\u70B9\u56DE\u8EE2"}function x0(n,e,t,i,s=!1){let r=e.hp<=0,o=Hn(n.i)&&!s||r,a=e.r*(e.i===7?.28:.72),l=e.x-mt(i)*a,c=e.y-je(i)*a;o&&Ne>Ss&&(Jt===0||Jt===3)&&!et&&E0(n,e);let u=Jt===1||Ne>wn||n===Ze||e===Ze||n===ri||e===ri;if(u&&o&&(Ui=Math.max(Ui,r?5.6:n.style===3?4.6:n.style===2?2.4:3.4),(n===Ze||e===Ze||r)&&(!et||e===et&&r)&&(Ja=Math.max(Ja,r?.066:n.style===3?.061:.033),ja=Math.max(ja,r?.32:n.style===3?.24:.132)),Rc.position.set(l,21,c),Rc.intensity=4100),s||(k0(n,e,Ne),e.kickDir=i,e.kick=n.style===3?1:n.style===1?.8:.51,e.kickSide=n.side||1,n.recoilTarget=e),s?(l=e.x,c=e.y,co(l,c,4,"#9ae861",e.r*.55)):co(l,c,o?21:6,o?"#f2bf72":"#cf995f",e.r*.51),Ac.push({x:l,y:c,h:e.r*.84,v:Math.round(t),age:0,kill:r,strong:o,angle:i,toxin:s}),(!s||r)&&Pt?.hit(n.i,r,{lot:n.lot,paired:!!n.duet&&!s,near:u,pan:Math.max(-.36,Math.min(.36,((e.sx??e.x)-225)/530))}),et&&e===et){let f=n.name+(n.manual?"":"\u3014\u81EA\u52D5\u3015");il.set(f,(il.get(f)||0)+Math.min(t,Math.max(0,t+e.hp)))}if(r){let f=et;cb(n,e),e.death=Ne,e.spin=Rr()<.5?-1:1,Vo.push(e),!f&&!et&&(Fe("feed").textContent=n.name+" \u304C "+e.name+" \u3092\u6355\u98DF\u3000\u3000"+Math.round(t)+" \u30C0\u30E1\u30FC\u30B8")}}function E0(n,e){Ze=n,ri=e,wn=Ne+1.62,Ss=wn+2.9;let t=Math.atan2(e.y-n.y,e.x-n.x);Pc=gt(.5*lo(2*(t-ll)),-.78,.78),Hn(n.i)&&(wn=Ne+1.28+(n.style===3?.39:.21)),Ss=wn+(Hn(n.i)?1.82:2.75)}function Ex(n,e){return n&&e&&n.hp>0&&e.hp>0&&n!==et&&e!==et&&!n.duet&&!e.duet&&!n.held&&!e.held&&!n.heldBy&&!e.heldBy&&!n.up&&!e.up&&Ne>=Js&&Ne>=(e.grace||0)}function _0(n){let{a:e,b:t}=n;for(let i of[e,t])i.duet===n&&(i.duet=null,i.special=!1,i.act=void 0,i.bank=i.pitch=i.leap=i.toss=i.sway=i.wind=i.atk=i.beat=i.grip=i.twist=i.up=i.fall=0,i.vx=i.vy=0,i.lock=null,i.load=0,i.release=1);t.grace=Ne+.92,e.cd=Math.max(.28,e.cd),t.cd=Math.min(.34,Math.max(.07,t.cd)),n.q>=1&&e.lot!=null&&t.hp>0&&(e.lot===4&&(t.cd=Math.max(.54,t.cd)),e.lot===5&&(t.cd=Math.max(.38,t.cd)))}function Go(n,e,t,i){if(t!=null){let r=e===0?t<5?"claw":t===9?"scuttle":"skitter":e===1?t===4||t===1?"claw":"crack":"land";Pt?.special(r,e===0?.82:e===2&&[4,5,8,9].includes(t)?1:.89,{lot:t,i:n,cue:e,pan:i});return}let s=e===0?["skitter","claw","claw","skitter","claw","wings","scuttle","scuttle","claw","claw","skitter","claw","coil","claw","claw"][n]:e===1?["skitter","claw","claw","crack","crack","crack","skitter","crack","crack","crack","land","crack","hiss","crack","crack"][n]:"land";Pt?.special(s,e===1?.89:e===2?1:.86,{i:n,cue:e,pan:i})}function ub(n,e,t){let i=n.i,s=tr[n.lot]||zi[i],r=Math.atan2(e.y-n.y,e.x-n.x),o={a:n,b:e,baseX:n.x,baseY:n.y,angle:r,begin:Ne,delta:lo(e.a-r),dist:xi(e.x-n.x,e.y-n.y)/n.r,dmg:t,q:-.01};n.duet=e.duet=o,e.special=!1,e.act=void 0,e.atk=e.wind=e.load=e.beat=e.grip=e.leap=e.up=e.twist=e.toss=e.sway=0,n.ratio=e.r/n.r,n.act=0,n.special=!0,n.skillUntil=Ne+s.duration+(Hn(i)?3.1:4.8),n.echoed=!0,e.echoed=!0;for(let a of[n,e])a.lock=null,a.speed=a.vx=a.vy=a.hit=0,a.recoilTarget=null;Go(i,0,n.lot,Math.max(-.38,Math.min(.38,((e.sx??e.x)-225)/555))),Jt===0&&!et&&(Ne>wn||n===Ze||n.manual||!Ze?.duet&&Hn(i))&&(E0(n,e),wn=Ne+s.duration+.34,Ss=wn+.6),(Jt===1||n===Ze||n.manual)&&(Fe("feed").textContent=oi(n)+"\u3000"+s.name+"\u3000\u5BFE\u3000"+oi(e))}function hb(n){let{a:e,b:t,baseX:i,baseY:s,angle:r,dmg:o,dist:a,delta:l,begin:c}=n,u=e.i,f=tr[e.lot]||zi[u];if(e.hp<=0||t.hp<=0){_0(n);return}let h=Ne-c,p=gt(h/f.duration,0,1),x=n.q,M=e.lot==null?Uc(u,p,e.side,t.r/e.r,a):Dc(e.lot,p,e.side,t.r/e.r,a);n.q=p,Cf(e,h),e.lock=null,e.lot!=null&&(e.act=p);let g=mt(r),m=je(r),T=e.r,v=(y,d,_,w,A,R)=>{y.x=gt(i+T*(g*d-m*_),38,412),y.y=gt(s+T*(m*d+g*_),131,544),y.up=T*w,y.bank=A,y.pitch=R,y.speed=0,y.vx=y.vy=0};if(e.a=r+M.turn,t.a=r+l+M.spin,e.lot!=null){let y=gt((p-f.release)/(1-f.release),0,1);if(y>0){let d=n.end??=Dc(e.lot,1,e.side,t.r/e.r,a),_=Math.atan2(d.z-d.az,d.x-d.ax),w=y*y*(3-2*y);e.a+=w*lo(_-d.turn)*.43,t.a+=w*lo(_+Ht-l-d.spin)*.3}}else if(u===9||u===14||u===13){let y=gt((p-.63)/.37,0,1),d=y*y*(3-2*y),_=Uc(u,1,e.side),A=Math.atan2(_.z,_.x)-e.side*1.57;e.a+=d*A,t.a+=d*lo(A-_.spin)}v(e,M.ax,M.az,M.up,M.lean,M.tilt),v(t,M.x,M.z,M.h,M.bank,M.pitch),u===7&&el(e),t.i===7&&el(t);let S=u===3||u===9||u===13||u===14;x<f.hit&&p>=f.hit&&(Go(u,1,e.lot,Math.max(-.38,Math.min(.38,((t.sx??t.x)-225)/555))),S&&(t.hit=.08,Pt?.snap(u,!0,3))),x<f.release&&p>=f.release&&[1,3,4,6,9,13,14].includes(u)&&(Go(u,2,e.lot,Math.max(-.38,Math.min(.38,((t.sx??t.x)-225)/555))),co(t.x,t.y,13,"#ae8257",2),(Ze===e||Ze===t)&&(Ui=Math.max(Ui,4.4)));let b=S?f.release:f.hit;x<b&&p>=b&&(t.hit=.2,t.hp-=o,x0(e,t,o,Math.atan2(t.y-e.y,t.x-e.x)),t.hp>0&&(e===Ze||Jt===1)&&(Fe("feed").textContent=oi(e)+"\u3000"+f.name+"\u3000\u2212"+Math.round(o))),(p>=1||e.hp<=0||t.hp<=0)&&_0(n)}function wc(n){if(Ne+=n,Ms&&Ne>=Ms.until&&(Ms=null),Di=Math.max(0,Di-n),Cc=Cc.filter(t=>Ne-t.born<1.06),et&&Ne>=ul&&Ux(null),!et&&Ne>Js){let t=pt.find(i=>i.inherits&&i.hp>0&&!i.crowned);t&&(t.inherits=!1,A0(t))}if(et&&ab(),Ne>=Js)for(let t of pt)t.hp>0&&t.toxins&&B0(t,Ne,x0);Ne>p0&&_i&&(pt.length<18&&ff(Rr()<.24?0:[1,2,3,4,5,10,11][Math.floor(Rr()*7)],m0[w0%m0.length]),p0=Ne+(pt.length<6?1.42:2.98));for(let t of pt){if(t.hp<=0)continue;if(t.duet){t.age+=n,t.cd-=n,t.hit=Math.max(0,t.hit-n),t.step+=n*(t.duet.b===t?6:1);continue}if(!t.held&&t.grip&&(t.grip=Math.max(0,t.grip-n)),t.age+=n,t.cd-=n,t.hit=Math.max(0,t.hit-n),t.atk=Math.max(0,t.atk-n/on[t.i][4]),t.heldBy||(t.sway=(t.sway||0)*Math.exp(-n*11)),bf(t),!t.lock&&t.style===2&&!t.echoed&&t.release>=.32&&t.release<.65){t.echoed=!0;let v=t.recoilTarget;v?.hp>0&&t.up<=0&&!t.heldBy&&xi(v.x-t.x,v.y-t.y)<t.r*(on[t.i][1]+.53)+v.r&&(v.hit=Math.max(v.hit,.093),Pt?.snap(t.i,!1),(t===Ze||v===Ze)&&(Ui=Math.max(Ui,1.6)))}!t.atk&&!t.lock&&(t.recoilTarget=null);let i=(t.stats||Un[t.i])[5]*(1+.068*Math.min(7,t.kills)+.038*(Y0(t.kills)-1))*(t.rare?1.13:1),s=t===et?gt(i*1.46,34,t.i===7?44:63):i;t.r+=(s-t.r)*n*4;let r=1e6,o;for(let v of pt){if(v===t||v.hp<=0)continue;let S=v.x-t.x,b=v.y-t.y,y=xi(S,b)||.1,d=(t.r+v.r)*.93;if(y<d&&t.up<6&&v.up<6){let _=(d-y)*n*6;t.x-=S/y*_,t.y-=b/y*_}(et?t===et||v===et:t.id!==v.id)&&y<r&&(o=v,r=y)}(t.lock?.hp>0||t.held?.hp>0)&&(o=t.held||t.lock,r=xi(o.x-t.x,o.y-t.y));let a=t.heldBy?.hp>0,l=t.held||a||t.up>0||t.snaredUntil>Ne||Ne<Js,c=t.stats||Un[t.i],u=o?Math.atan2(o.y-t.y,o.x-t.x):Math.atan2(gn-t.y,225-t.x)+1.1,f=lo(u-t.a),h=l?0:t===et?5.1:t.i===7?3.8:t.i>=8?3.4:6;t.a+=gt(f,-n*h,n*h);let p=o?t.r*on[t.i][1]+o.r*(o.i===7?.31:.64):0,x=o?gt((r-p+6)/15,0,1):.38,M=c[4]*(t===et?1.15:1)*(mn&&t.i===7?1.32:1)*(t.lock?.06:1)*x*(Di&&t.i===5?.45:1)*Math.max(0,mt(f));Ne<.73&&(M*=Ne);let g=o&&!t.lock&&r<p+15&&t.cd>.18&&t.atk<.55?je(t.id*5+Ne*2.4)*c[4]*.42:0;if(t.i===7&&t.lock){let v=gt((1-t.wait/t.pre-.18)/.76,0,1);M=Math.min(Math.max(0,(r-p+2)*23),t.r*(.45+5.65*je(Ht*v)))*Math.max(0,mt(f))}t.i===5&&t.lock&&(g=38*je(Ht*t.wait/t.pre)),t.lock&&t.i>=10&&t.i<=12&&(M=O0(t,r-p,f)),l&&(M=g=0);let m=t.step;t.speed=xi(M,g),t.step+=n*(t.speed/Math.max(10,t.r)*6+.17+Math.min(2,Math.abs(f))*3),Pt&&!l&&!t.lock&&t.speed>19&&t.i!==5&&t.atk<.1&&(t===Ze||t===et||t===Bt)&&Math.floor(m/(2*Ht))!==Math.floor(t.step/(2*Ht))&&Pt.stepOnSoil(t.i,gt(((t.sx??t.x)-225)/550,-.4,.4));let T=t.up;if(t.up=Math.max(0,t.up+n*(t.fall||0)),t.fall=t.up>0?t.fall-740*n:0,T&&!t.up&&(t.rollDir=0,co(t.x,t.y,11,"#bb8656"),t.hit=.1),t.up>0&&(M=g=0),t.x+=(mt(t.a)*M-je(t.a)*g+t.vx)*n,t.y+=(je(t.a)*M+mt(t.a)*g+t.vy)*n,t.vx*=Math.exp(-5.6*n),t.vy*=Math.exp(-5.6*n),!a&&!t.up&&t!==et){let v=225-t.x,S=gn-t.y,b=xi(v,S*.8),y=Math.min(150,58+pt.length*3.4);if(b>y){let w=Math.min(60,(b-y)*.7)*n/b;t.x+=v*w,t.y+=S*w}let d=t.x<90?90-t.x:t.x>360?360-t.x:0,_=t.y<183?183-t.y:t.y>Cr-45?Cr-45-t.y:0;d&&(t.x+=Math.sign(d)*Math.min(110,Math.abs(d)*3.2)*n),_&&(t.y+=Math.sign(_)*Math.min(110,Math.abs(_)*3.2)*n)}if(t.x=gt(t.x,45,405),t.y=gt(t.y,138,Cr),t.i===7&&el(t),l){t.lock&&(t.lock=null,t.cd=.18,t.wind=t.atk=t.leap=0,t.special=!1,t.act=void 0);continue}if(!t.lock&&o&&r<p+(F0(t.i)*t.r||3)&&Math.abs(f)<.41&&t.cd<=0&&!t.up){if(t.lock=o,P0(t),t.pre=on[t.i][2],t.wait=t.pre,t.clamped=!1,t.swung=!1,t.special=Ex(t,o)&&Ne>=(t.skillUntil||0)&&(Hn(t.i)||t.manual||t.sequence%3===1),t.act=void 0,t.special&&(t.style=Hn(t.i)?3:2,t.i===12&&Pt?.special("hiss",.8),t.i===5&&Pt?.special("wings",.76)),mn&&t.i===9&&!o.lock&&Rr()<(o.i===7?.65:.32)){let v=Rr()<.5?-1:1;o.vx=-v*je(u)*253,o.vy=v*mt(u)*253,o.cd=Math.min(o.cd,.18)}(Jt===0||Jt===3)&&Ne>Ss&&t.i>0&&!et&&(Hn(t.i)||t.manual||!pt.some(v=>v.hp>0&&Hn(v.i))||Ne>Ss+.84)&&E0(t,o)}if(t.lock){if(t.wait-=n,wf(t,t.pre-t.wait),!t.swung&&t.wait<on[t.i][3]*1.1&&(t.swung=!0,Hn(t.i)&&(t===Ze||t===et||t===Bt||t.manual)&&Pt?.snap(t.i,!0,t.style)),!t.clamped&&(t.i===8&&t.wait<.255||t.i===6&&t.wait<.067)&&t.lock!==et&&t.lock.hp>0&&r<p+4&&!t.lock.up&&Math.abs(f)<.43&&(t.clamped=!0,t.lock.snaredUntil=Ne+t.wait+.035,t.lock.vx*=.18,t.lock.vy*=.18),t.wait>0)continue;if(o=t.lock,t.lock=null,t.wind=0,u=Math.atan2(o.y-t.y,o.x-t.x),o.hp<=0||t.up||xi(o.x-t.x,o.y-t.y)>p+9||fb(u-t.a)>.57||o.up>t.r*1.18){t.cd=.14,t.atk=.32,t.special=!1;continue}t.cd=Li(.81,1.17)*(mn?[.54,.8,1.36][t.i-7]:t.i===5?.71:t.i===10?1.13:t.i===11?1.17:t.i===12?.95:1),t.atk=1,o.hit=.2;let v=c[3]*Li(.85,1.19)*(t.rare?1.25:1)*(1+.05*Math.min(t.kills,7));if(mn&&(v*=[1.64,1.45,.81][t.i-7]),t===et&&(v=Math.max(27,v*1.22),t.cd*=.68),t.special&&Ex(t,o)&&!(o.lock===t&&o.wait<.052)){ub(t,o,v);continue}t.special=!1,o.hp-=v,o.duet||(o!==et?U0(t,o,u,mn):(on[t.i][5]&&(t.grip=on[t.i][5]),t.i===5&&(t.vx=-mt(u)*165,t.vy=-je(u)*165),t.i===7&&(t.vx=mt(u)*32,t.vy=je(u)*32))),!et&&(t===Ze||Jt===1&&Ne>b0+.82)&&o.hp>0&&(Fe("feed").textContent=oi(t)+"\u3000"+Sf(t)+"\u3000\u2212"+Math.round(v),b0=Ne),x0(t,o,v,u)}}for(let t of pt)t.duet?.a===t&&hb(t.duet);for(let t of pt){let i=t.held;i&&(D0(t,n,mn),i.x=gt(i.x,45,405),i.y=gt(i.y,138,Cr),i.i===7&&el(i))}pt=pt.filter(t=>t.hp>0);for(let t of Vo)t.x+=t.vx*n,t.y+=t.vy*n,t.vx*=.93,t.vy*=.93,t.up=Math.max(0,t.up+n*(t.fall||0)),t.fall=(t.fall||0)-n*740,t.hit=Math.max(0,t.hit-n),Ne-t.death>.53&&hf(t);Vo=Vo.filter(t=>Ne-t.death<=.53);let e=et||pt.reduce((t,i)=>!t||i.kills>t.kills||i.kills===t.kills&&i.max>t.max?i:t,null);e!==Bt&&e?.kills&&Ne>Js&&!Ms&&(ts("\u738B\u8005\u4EA4\u4EE3\u3000"+e.name),Pt?.crown()),Bt=e,(mn||Vn)&&!uf&&pt.length===1&&(uf=!0,Ze=Bt,ri=null,wn=Ne+3,Fe("feed").textContent="\u6C7A\u7740\u3000"+oi(Bt)+" \u304C\u751F\u304D\u6B8B\u3063\u305F",ts("\u52DD\u8005\u3000"+(Vn?"":Bt.name+"\u3000")+oi(Bt)),Pt?.event("victory"));for(let t of Ka)t.life-=n,t.x+=t.dx*n,t.y+=t.dy*n,t.z+=t.dz*n,t.dz-=520*n,t.z<0&&(t.z=0,t.dz*=-.32,t.dx*=.76,t.dy*=.76);Ka=Ka.filter(t=>t.life>0),Ac=Ac.filter(t=>(t.age+=n)<.61)}var fb=n=>Math.abs(lo(n)),pf=1,mf=0,Ic=1,$a=0,Tc=225,es=331;function y0(n){(Jt===2||wn>Ne)&&(!Ze||Ze.hp<=0)&&(Ze=Bt,ri=null);let e=Ze&&(!et||Jt===2||Ze.manual&&Ne<wn)&&(Jt===2||Jt===0&&Ne<wn),t=e&&(ri?.hp>0?ri:Ze.lock?.hp>0?Ze.lock:null),i=e&&Jt===2,s=e&&!t?Ze.i===7?-1.26:Ze.i===12?-1.02:Ze.i===9||Ze.i===13?.47:Ze.i===14?.36:0:0,r=e?Ze.x+(t?(t.x-Ze.x)*.44:s*Ze.r*mt(Ze.a)):225,o=e?Ze.y+(t?(t.y-Ze.y)*.44:s*Ze.r*je(Ze.a)):gn,a=Jt===3,l=(mn||Vn||!!et)&&(Jt===0||a)&&!e&&pt.length,c=a&&!l&&Ne<wn&&Ze?.hp>0&&pt.length<=24,u=c&&(ri?.hp>0?ri:Ze.lock?.hp>0?Ze.lock:null),f=c?Ze.x+(u?(u.x-Ze.x)*.5:0):225,h=c?Ze.y+(u?(u.y-Ze.y)*.5:0):gn,p=l&&et?225+(et.x-225)*.52:l?pt.reduce((d,_)=>d+_.x,0)/pt.length:c?225+(f-225)*.62:r,x=l&&et?gn+(et.y-gn)*.52:l?pt.reduce((d,_)=>d+_.y,0)/pt.length:c?gn+(h-gn)*.62:o,M=l?Math.max(...pt.map(d=>xi(d.x-p,d.y-x))):250,g=e&&Ze.duet,T=e&&Hn(Ze.i)&&(Ze.lock||Ze.atk||g)?Math.min(1,(Ze.wind||0)+Ze.atk):0,v=1-Math.exp(-n*(e?6.9:3.4)),S=1-Math.exp(-n*(e?5.71:2.86));Ni+=(p-Ni)*v,vi+=(x-vi)*v;let b=xi(p-Ni,x-vi),y=g?gt((g.a.lot!=null?[59,70,60,60,70,54,57,64,52,55][g.a.lot]:g.a.i===12?81:g.a.i===13?58:63)/Math.max(Ze.r,t?.r||0),1.12,2.87):c?1.34:l&&a?gt(215/(M+70),.94,1.3):l&&et?gt(232/(M+50),.94,1.34):e?gt((i?Ze.i===8?75:Ze.i===7||Ze.i===12?72:86:60+8*T)/Math.max(Ze.r,t?.r||0),1.5,i?3.5:2.52):l?gt(205/(M+61),1.05,1.83):1;zt+=(Math.min(y,1+147/(b+1))-zt)*S,Ir+=(gt((a&&!e?1.43:e?g?g.a.lot!=null?[.72,.81,.49,.93,.6,.49,.78,.67,.46,.58][g.a.lot]:[7,12].includes(g.a.i)?.94:.558:i?.553:.673-.108*T:l?.958:1.134)+cl,.31,1.51)-Ir)*S,Ks+=lo(ll+(e?Jt===0?Pc+.112*(Ze.side||1)*T:0:.031*je(Ne*.54))-Ks)*S,pf=mt(Ks),mf=je(Ks),Ic=je(Ir),$a=mt(Ir),Ui*=Math.exp(-n*14),Rc.intensity*=Math.exp(-n*23),Tc=225+Li(-1,1)*Ui,es=af+gt(zt-1,0,2)*16+Li(-1,1)*Ui,Object.assign(zn,{left:-Tc/zt,right:(450-Tc)/zt,top:es/zt,bottom:(es-800)/zt}),zn.position.set(Ni-940*mf*$a,940*Ic,vi+940*pf*$a),zn.lookAt(Ni,0,vi),zn.updateProjectionMatrix(),zn.updateMatrixWorld()}function $s(n,e,t=0){let i=n-Ni,s=e-vi;return[Tc+(i*pf+s*mf)*zt,es+((s*pf-i*mf)*Ic-t*$a)*zt]}function d0(n,e,t,i,s,r){Q.save(),Q.translate(n,e),Q.rotate(s),Q.scale(t,i);let o=Q.createRadialGradient(0,0,.05,0,0,1);o.addColorStop(0,"rgba(6,3,2,"+r+")"),o.addColorStop(.58,"rgba(6,3,2,"+r*.61+")"),o.addColorStop(1,"#07030000"),Q.fillStyle=o,Q.fillRect(-1,-1,2,2),Q.restore()}function Rx(n){let{a:e,r:t,i,rig:s}=n,r=n.death!=null?(Ne-n.death)/.53:0,o=n.duet||n.demo,a=o&&i===5?1:N0(n),[l,c,u]=o||n.lot!=null?[0,0,0]:L0(n),f=(n.kick||0)*je(Ht*gt(n.hit*5,0,1)),h=.123*f*t,p=n.kickDir||0,x=n.swingAxis||0,M=n.x+t*(l*mt(e)-c*je(e))+h*mt(p)-je(x)*(n.sway||0),g=n.y+t*(l*je(e)+c*mt(e))+h*je(p)+mt(x)*(n.sway||0),m=o?n.up+(i===5&&!n.demo&&n.duet?.b===n?.14*t:0):t*u+(i===10?.85*t*(n.leap||0):0)+n.up+(n.toss||0)+(i===5?t*(.93+.1*je(Ne*15)-.22*n.atk+.22*je(a*Ht)):0),T=n.demo?e:e+(i===1?Ht:Ht*a)+(n.twist||0);s.root.position.set(M,m+r*t*.47,g),s.root.rotation.set((n.bank||0)+f*.19*(n.kickSide||1)+(r*n.spin*2.74||0)+(n.rollDir||0)*Math.min(1,n.up/17)*.93,-T,(o?n.pitch||0:n.up/64*je(Ne*21))-.093*n.hit*5+.092*f*mt(p-e),"YXZ");let v=gt(Ne-(n.shed??-5),0,1),S=(1-v)**2,b=n===et&&i!==7?.019+.012*je(4*Ne)**2:0;s.root.scale.setScalar(t*(1+.14*je(v*Ht*2)*S)*Math.max(.001,1-gt((r-.53)*2.13,0,1)**2)),n.lot!=null&&!n.demo&&(n.prizePose=n.death!=null||n.heldBy||n.duet?.b===n?null:V0(n)),n.preposed||s.pose(i===1||i===5?{...n,a:T}:n,Ne),n.preposed=!1;let y=Math.max(0,n.hit*5-.52)*(n===et?.14:1);for(let w of n.mats)w.emissive.setRGB((n.rare&&i!==7?.19:0)+y+b+.25*S,.061*Number(n.rare&&i!==7)+y*.27+.41*S+b*.12,y*.045+.23*S);let[d,_]=$s(M,g,m);if(n.sx=d,n.sy=_,s.root.visible=d>-t*zt*6&&d<450+t*zt*6&&_>-200&&_<800,!!s.root.visible){if(i===7)for(let w=0;w<25;w+=2)d0(n.chain[w][0]+1,n.chain[w][1]+2,t*.69,t*.38,w<24?Math.atan2(n.chain[w][1]-n.chain[w+1][1],n.chain[w][0]-n.chain[w+1][0]):e,.74);else if(i===12){let w=s.root.children[0].skeleton.bones,A=w.length-4,R=Math.max(1,Math.round(A/36));for(let P=0;P<=A;P+=R){let{x:C,y:L,z:U}=w[P].position,k=w[Math.min(P+1,A)].position,F=P/A,B=T+Math.atan2(k.z-U,k.x-C);d0(M+(C*mt(T)-U*je(T))*t,g+(C*je(T)+U*mt(T))*t,t*(.41-.29*F**3),t*(.33-.27*F**3),B,(1-r)*.62/(1+L*.72+Math.abs(m/t)))}}else d0(M+4,g+4,t*(i===8?2:1.66),t*(i===6||i===8?1.23:.89),T,(1-r)*.91/(1+m*.056));if((n.manual||n===Bt)&&!r&&n!==et){Q.save(),Q.translate(M,g),Q.rotate(e),Q.strokeStyle=n===Bt?"#ffce70bf":"#64ffddc2",Q.lineWidth=1.45/zt;for(let w=0;w<4;w++)Q.beginPath(),Q.arc(0,0,t*(i===8?1.83:1.5),w*Ht/2+.43,w*Ht/2+1.11),Q.stroke();Q.restore()}}}var vf=Q.createRadialGradient(0,0,0,0,0,1);vf.addColorStop(0,"#ffdb8836");vf.addColorStop(.45,"#ffd77c16");vf.addColorStop(1,"#ffda8500");function db(){if(!Di){Q.save(),Q.globalCompositeOperation="soft-light";for(let n=0;n<24;n++)Q.save(),Q.translate(215+220*mt(54*n)+8*mt(.41*Ne+n),gn-22+220*tl*je(8.63*n)+5*je(.9*Ne+n)),Q.rotate(-1.1),Q.scale(70+46*mt(6.4*n),22+16*je(4.8*n)),Q.fillStyle=vf,Q.fillRect(-1,-1,2,2),Q.restore();Q.restore()}}var bc;function Fx(n,e,t){bc=Q.createRadialGradient(225,n,e,225,n,t),bc.addColorStop(0,"#04080600"),bc.addColorStop(.69,"#04080610"),bc.addColorStop(1,"#010706a0")}Fx(330,94,318);var Ya,Cx,Ar=0,v0=0;function pb(){Ya=document.createElement("canvas"),Ya.width=1080,Ya.height=1792;let n=Ya.getContext("2d");n.drawImage(ao,70,60,940,1672);let e=n.createLinearGradient(65,0,1015,0),t=n.createLinearGradient(0,58,0,1734);for(let i of[e,t])i.addColorStop(0,"#10170f00"),i.addColorStop(.048,"#10170f"),i.addColorStop(.952,"#10170f"),i.addColorStop(1,"#10170f00"),n.globalCompositeOperation="destination-in",n.fillStyle=i,n.fillRect(0,0,1080,1792)}function mb(){if(!et)return;let n=et,e=n.r*1.78,t=gt(1-(sl-Ne)/1.08,0,1);Q.save(),Q.translate(n.x,n.y);let i=Q.createRadialGradient(0,0,e*.31,0,0,e*1.85);i.addColorStop(0,"#570b0188"),i.addColorStop(.44,"#e82f153d"),i.addColorStop(1,"#b5290300"),Q.fillStyle=i,Q.fillRect(-2*e,-2*e,4*e,4*e),Q.rotate(Ne*.21),Q.globalCompositeOperation="lighter",Q.strokeStyle="#f56d3396",Q.fillStyle="#ffa546",Q.lineWidth=1/zt;for(let r=0;r<8;r++)Q.rotate(Ht*.25),Q.beginPath(),Q.arc(0,0,e,.047,Ht*.25-.047),Q.arc(0,0,e*1.045,Ht*.25-.085,.085,!0),Q.stroke(),Q.beginPath(),Q.moveTo(.945*e,0),Q.lineTo(e,.028*e),Q.lineTo(e*1.09,0),Q.lineTo(e,-.028*e),Q.closePath(),Q.fill();t>0&&(Q.globalAlpha=.17+.52*t,Q.strokeStyle="#ff7131",Q.lineWidth=1.9,Q.beginPath(),Q.arc(0,0,n.r*3.55,0,2*Ht),Q.stroke(),Q.beginPath(),Q.arc(0,0,n.r*(3.55-t*1.67),0,2*Ht),Q.stroke());let s=Ne-(n.shock??-50);s<.68&&(Q.globalAlpha=(1-s/.68)**2,Q.lineWidth=7*(1-s/.68),Q.strokeStyle="#ffc280",Q.beginPath(),Q.arc(0,0,n.r*(1.4+3.4*Math.sqrt(s/.68)),0,2*Ht),Q.stroke()),Q.restore()}function gb(){for(let t of Cc){let i=Ne-t.born;if(i<0||i>=1.04)continue;let s=t.speed*(.09+i-.22*i*i),r=Math.max(.6,t.h+i*(73+42*mt(t.j)**2)-i*i*204),[o,a]=$s(t.x+s*mt(t.a),t.y+s*je(t.a),r),l=t.d*zt,c=t.a-Ks+i*(t.j%2?6:-5);Q.save(),Q.translate(o,a),Q.rotate(c),Q.globalAlpha=gt((1.02-i)*2.15,0,.94),Q.scale(1,.16+.77*Math.abs(je(t.j*8+9*i))),Q.fillStyle=t.j%2?"#a2804b":"#f2ddaa",Q.strokeStyle="#fff3bf",Q.lineWidth=.62,Q.beginPath(),Q.moveTo(-l,-l*.4),Q.quadraticCurveTo(.18*l,-.69*l,l,l*.32),Q.lineTo(.13*l,l*.56),Q.lineTo(-l,0),Q.closePath(),Q.fill(),Q.stroke(),Q.restore()}for(let t of pt){let i=(Ne-(t.shed??-10))/1.39;if(i<0||i>1||!t.healthGain)continue;let[s,r]=$s(t.x,t.y,t.r*(2+i)+8);Q.save(),Q.globalAlpha=gt((1-i)*3,0,1),Q.font="bold 15px system-ui",Q.textAlign="center",Q.fillStyle="#a0ffcf",Q.strokeStyle="#101509",Q.lineWidth=3;let o="+"+t.healthGain+" HP";Q.strokeText(o,s,r),Q.fillText(o,s,r),Q.restore()}if(!et)return;let[n,e]=$s(et.x,et.y,et.r*.38);Q.save(),Q.globalCompositeOperation="lighter";for(let t=0;t<29;t++){let i=(Ne*(.43+.18*je(t*8))+t*.421)%1,s=12.47*t+Ne*.45,r=et.r*zt*(1.36+.73*je(t*61)**2);Q.fillStyle=t%2?"#ff5623":"#ffbc54",Q.globalAlpha=je(Ht*i)*.83,Q.fillRect(n+mt(s)*r,e+je(s)*r*Ic-56*i,1.42,1.6+2*i)}Q.restore()}function M0(){Q.fillStyle="#15150f",Q.fillRect(0,0,450,800),Q.save(),Q.translate(Tc,es),Q.scale(zt,zt*Ic),Q.rotate(-Ks),Q.translate(-Ni,-vi),Ya||pb(),Q.drawImage(ao,205,450,520,825,-850,-1260,2150,3300),Q.fillStyle="#070d0ac7",Q.fillRect(-850,-1260,2150,3300),Q.drawImage(Ya,-75,gn-498*tl,600,996*tl),Ar>.001&&(Cx??=q0(ao),Q.save(),Q.globalAlpha=Math.min(1,1.6*Ar),Cx(Q,Ni,vi,v0,1.8),Q.restore()),db(),mb();for(let n of pt)Rx(n);for(let n of Vo)Rx(n);Q.restore()}function Ox(n,e,t){if(t<.12||t>.96)return;let i=gt((.96-t)/.21,0,1),s=e.r;Q.save(),Q.globalCompositeOperation="screen",Q.lineCap="round";for(let r=0;r<24;r++){let o=gt((t-.125-r*.016)*9,0,1);if(!o)continue;let a=r*2.39996+.33,l=s*(1+.56*je(r*7)**2),c=e.x+l*mt(a),u=e.y+l*je(a),f=$s(c,u,e.up+1),h=$s(e.x-.96*l*mt(a+.45),e.y-.96*l*je(a+.45),e.up+1),p=$s(e.x+.41*s*mt(r*1.2),e.y+.39*s*je(.97*r),e.up+1.34*s);Q.strokeStyle="rgba(232,244,252,"+.32*i*o+")",Q.lineWidth=.38+.48*je(r*4)**2,Q.beginPath(),Q.moveTo(...f),Q.quadraticCurveTo(p[0],p[1],h[0]*o+(1-o)*p[0],h[1]*o+(1-o)*p[1]),Q.stroke()}Q.restore()}function S0(){for(let n of pt)n.i===6&&n.duet?.a===n&&Ox(n,n.duet.b,n.act);for(let n of Ka){let[e,t]=$s(n.x,n.y,n.z);Q.globalAlpha=gt(n.life*4,0,1),Q.fillStyle=n.color;let i=n.size*zt**.64;Q.beginPath(),Q.moveTo(e-i,t),Q.lineTo(e+i*.8,t-i),Q.lineTo(e+i*.4,t+i),Q.fill()}Q.globalAlpha=1;for(let n of Ac){let[e,t]=$s(n.x,n.y,n.h),i=n.age;if(n.toxin){Q.save(),Q.translate(e-13,t-8-47*i),Q.globalAlpha=gt(1.96-i*3.3,0,1),Q.textAlign="center",Q.font="700 12px system-ui",Q.lineWidth=3;let s="\u6BD2 \u2212"+n.v;Q.strokeStyle="#0d1d12",Q.strokeText(s,0,0),Q.fillStyle="#b9f681",Q.fillText(s,0,0),Q.restore();continue}if(i<.132){Q.save(),Q.globalCompositeOperation="lighter",Q.translate(e,t),Q.scale(zt**.65,zt**.65);let s=Q.createRadialGradient(0,0,0,0,0,n.strong?31:16);s.addColorStop(0,"#ffe2a6"),s.addColorStop(.21,"#ffa65285"),s.addColorStop(1,"#ff7b1500"),Q.globalAlpha=(1-i/.132)**2,Q.fillStyle=s,Q.fillRect(-34,-34,68,68),Q.rotate(n.angle-Ks);for(let r=0;r<(n.strong?13:4);r++){Q.rotate(2.4);let o=(.18+i*8)*(13+17*je(r*88)**2);Q.fillStyle="#fff0b4",Q.beginPath(),Q.moveTo(o*.38,-1.17),Q.lineTo(o+7,0),Q.lineTo(o*.47,1.14),Q.fill()}Q.restore()}n.strong&&(Q.save(),Q.translate(e+16,t-13-55*i),Q.globalAlpha=gt(2.48-i*4.4,0,1),Q.textAlign="center",Q.font="italic 900 "+(n.kill?26:20)+"px Georgia",Q.lineWidth=3,Q.strokeStyle="#261009e0",Q.strokeText(n.v,0,0),Q.fillStyle=n.kill?"#ff9961":"#ffe1aa",Q.fillText(n.v,0,0),Q.restore())}if(Di){Q.fillStyle="#2849684f",Q.fillRect(0,0,450,800),Q.strokeStyle="#bce6ff87",Q.lineWidth=.8,Q.beginPath();for(let n=0;n<155;n++){let e=(n*163+Ne*810)%800,t=(n*61+800-e*.16)%490-20;Q.moveTo(t,e),Q.lineTo(t-4,e+15+n%13)}Q.stroke()}else for(let n=0;n<32;n++){let e=225+210*mt(n*64+Ne*.033),t=340+271*je(n*7-Ne*.067);Q.fillStyle="rgba(255,227,144,"+(.18+.16*je(n+Ne*2))+")",Q.beginPath(),Q.arc(e,t,.6+.77*mt(n)**2,0,2*Ht),Q.fill()}Q.fillStyle=bc,Q.fillRect(0,0,450,800)}function xb(){let n=new Set,e=[],t=pt.length>12,i=pt.length>30?.7:pt.length>18?.8:1,s=(o,a,l,c)=>e.some(([u,f,h,p])=>Math.abs(u-o)<(h+l)*.5+1&&Math.abs(a-f)<10*(c+p)),r=o=>o===et?10:o===Ze?8:o===Bt?6:o.manual?3:Hn(o.i)?1:0;for(let o of[...pt].sort((a,l)=>r(l)-r(a))){let a=o.sx,l=o.sy;if(a<0||a>450||l<87||l>Cr+76||!o.rig.root.visible||zt>1.56&&o!==Ze&&o!==ri&&(a<22||l<129||l>Cr+42||a>428))continue;let c=!n.has(o.id);n.add(o.id);let u=o===et||o===Ze||o===Bt;c&&t&&!o.manual&&!u&&(c=!1);let f=(o===et?"\u4E3B ":o.rare?"\u2605 ":"")+o.name+(o.kills?"  "+Fc(o.kills):""),h=o===et?"#ffae86":o===Bt?"#ffd374":o.manual?"#66ebca":"#fff5dc",p=u?1:o.i===0?Math.min(i,.76):i;Q.font="bold "+(11.8*p).toFixed(1)+"px system-ui",Q.textAlign="center";let x=c?gt(Q.measureText(f).width+12*p,39*p,115*p):17,M=zt*o.r*(o.i===8?1.94:o.i===7?.85:1.43);if(l=gt(l-M,et?173:158,Cr+12),a=gt(a,x/2+3,447-x/2),c){let g=l;for(let m=0;m<3&&s(a,l,x,p);m++)l+=(l>203?-21:22)*p;s(a,l,x,p)&&!u?(c=!1,x=17,l=g,a=gt(o.sx,x/2+3,447-x/2)):e.push([a,l,x,p])}Q.fillStyle="#060908cd",Q.beginPath(),Q.roundRect(a-x/2,l-(c?16*p:1),x,c?16*p+4:5,3),Q.fill(),c&&(Q.fillStyle=h,Q.fillText(f,a,l-4*p,x-5)),Q.fillStyle="#713924",Q.fillRect(a-x/2+2,l,x-4,2.5),Q.fillStyle=o.hp<o.max*.26?"#ff7751":o===Bt?"#ffce72":o.manual?"#54efdd":"#afd284",Q.fillRect(a-x/2+2,l,(x-4)*o.hp/o.max,2.5)}}var Er=document.createElement("canvas").getContext("2d");Er.canvas.width=324;Er.canvas.height=576;var b0=-1,rl="";function oo(n){y0(n),Q.setTransform(2,0,0,2,0,0),M0(),vn&&vn.render(ns,zn);let e=vn?Ho:nl(ns,zn);vn||(Er.clearRect(0,0,324,576),Er.drawImage(e,0,0,324,576),Er.globalCompositeOperation="source-in",Er.fillStyle="#090502",Er.fillRect(0,0,324,576),Er.globalCompositeOperation="source-over",Q.save(),Q.globalAlpha=.48,Q.drawImage(Er.canvas,3*zt,6*zt,450,800),Q.restore()),Q.drawImage(e,0,0,450,800),S0(),xb(),gb(),xf?.paint({boss:et,time:Ne,raidEnd:ul,announcement:Ms,raidScores:il,raidResult:ys});let t=(Vn?pt.map(i=>Math.ceil(i.hp)).join("-"):"")+"/"+pt.length+"/"+Bt?.id+"/"+Bt?.kills+"/"+Math.ceil(Di);if(t!==rl){rl=t,Fe("total").textContent="\u751F\u5B58 "+pt.length+" \u5339";let i=Fe("king");if(i.replaceChildren(),Bt){let s=document.createElement("b"),r=document.createElement("small");if(s.textContent=Bt.name,r.textContent=Fc(Bt.kills)+"\u3000"+Bt.kills+"\u52DD",Vn&&!uf){let o=a=>Math.max(0,Math.ceil(pt.find(l=>l.i===a)?.hp||0));i.textContent="\u30AE\u30E9\u30D5\u30A1\u3000"+o(14)+" HP\u3000\u3000\u5BFE\u3000\u3000\u30D8\u30E9\u30AF\u30EC\u30B9\u3000"+o(9)+" HP"}else Vn?i.append("\u52DD \u8005",s,r):Bt.name===oi(Bt)?i.append(Bt.kills?"\u738B \u8005":"\u512A \u52E2",s,r):i.append(Bt.kills?"\u738B \u8005":"\u512A \u52E2",s,"\u30FB"+oi(Bt),r)}else i.textContent="\u53EC\u559A\u5F85\u3061";Fe("storm").textContent=Di?"\u8C6A\u96E8 "+Math.ceil(Di):"\u8C6A\u96E8"}Fe("tip").style.opacity=!Ms&&Ne<al?1:0}function ol(n,e){Jt=n,Ze=e||Bt,ri=null,Pc=wn=0,Ss=Ne+1,Fe("camera").textContent=["\u6F14\u51FA","\u5168\u666F","\u8FFD\u8DE1","\u4FEF\u77B0"][Jt],n===1&&(ll=cl=0),n===2&&Ze&&ts(oi(Ze)+"\u3000"+Ze.name)}var vs;Fe("arena").onpointerdown=n=>{Ec&&(vs={x:n.clientX,y:n.clientY,a:ll,b:cl},n.target.setPointerCapture(n.pointerId))};Fe("arena").onpointermove=n=>{vs&&(ll=vs.a-(n.clientX-vs.x)/Fe("arena").clientWidth*4.7,cl=gt(vs.b+(n.clientY-vs.y)/Fe("arena").clientWidth*1.45,-.8,.84))};Fe("arena").onpointercancel=()=>vs=null;Fe("arena").onpointerup=n=>{if(vs){if(xi(n.clientX-vs.x,n.clientY-vs.y)<7){let e=n.target.getBoundingClientRect(),t=(n.clientX-e.x)*450/e.width,i=(n.clientY-e.y)*800/e.height,s=1/0,r;for(let o of pt){let a=xi(t-o.sx,i-o.sy)/o.r;if(o.chain)for(let l of o.chain){let[c,u]=$s(...l);a=Math.min(a,xi(t-c,i-u)/o.r)}a<s&&(s=a,r=o)}s<2.4*zt&&!(Jt===2&&Ze===r)?ol(2,r):ol(Jt===2?Mf:1)}vs=null}};Un.forEach(([n,e],t)=>{let i=document.createElement("button");i.disabled=!0,i.setAttribute("aria-label",n+"\u3092\u53EC\u559A "+e+"\u30B3\u30A4\u30F3"),i.innerHTML='<img alt="" src="'+t+'.webp?v=14"><span>'+e+"</span>"+(t===14?"\u30AE\u30E9\u30D5\u30A1":n),i.onclick=()=>{Qa()||hn.showingPreview()||(of(t,Fe("owner").value.trim()||"\u3042\u306A\u305F",t===12?{skin:Za?.skin()??As(5)}:{}),hn.active()||oo(0))},Fe("deck").append(i)});var Mf=3;Fe("camera").onclick=()=>ol((Jt+3)%4);var Qa=()=>js||!!xf?.open()||!!T0?.open()||!!Za?.open()||!!qa?.open()||document.hidden;function kx(){T0=Mx({onCreate:n=>Pt=n,isBoss:()=>!!et,isPaused:()=>document.hidden||!qa?.open()&&(js||!!xf?.open()||!!Za?.open())})}Fe("duel").onclick=()=>{Ec&&(js=!1,Fe("pause").textContent="\u505C\u6B62",yf(!Vn,Vn),ol(Mf),wc(.001),oo(.016))};Fe("autoBtn").onclick=()=>{Vn&&(Vn=!1,Fe("duel").textContent="\u4E09\u3064\u5DF4",Fe("reset").textContent="\u30EA\u30BB\u30C3\u30C8"),mn&&(mn=!1,Fe("duel").textContent="\u4E09\u3064\u5DF4"),_i=!_i,gf()};Fe("storm").onclick=()=>{Di=Di?0:9,ts(Di?"\u8C6A\u96E8\u3000\u98DB\u884C\u901F\u5EA6\u4F4E\u4E0B":"\u96E8\u304C\u6B62\u3093\u3060")};Fe("pause").onclick=()=>{js=!js,Fe("pause").textContent=js?"\u518D\u958B":"\u505C\u6B62",hn.update()};Fe("reset").onclick=()=>{Ec&&(rl="",yf(),ol(Mf),wc(.001),oo(.016))};function Ix(){js=!1,Fe("pause").textContent="\u505C\u6B62",_i=!0,yf(!1),ol(Mf);let n=pt.find(e=>e.i===7);n.kills=20,n.max+=Un[7][2]*.56,n.hp=n.max,n.x=260,n.y=269,n.r=32,n.chain=null,el(n);for(let e=1;e<=24;e++){let t=n.a+e*.177;n.chain[e]=[n.chain[e-1][0]-5.45*n.r*mt(t)/24,n.chain[e-1][1]-5.45*n.r*je(t)/24]}df.record(n),A0(n),Fe("duel").textContent="\u518D\u6311\u6226",Fe("duel").title="\u5171\u95D8\u4F53\u9A13\u3092\u3084\u308A\u76F4\u3059",Fe("reset").textContent="\u901A\u5E38\u6226",Fe("reset").title="\u901A\u5E38\u306E\u8831\u6BD2\u306B\u623B\u308B"}function _b(){Cr=702,gn=420,af=478,tl=(Cr-138)/397,vi=gn,es=af,Fx(af,150,470),yi.position.set(-105,781,120+gn-325),yi.target.position.set(225,0,gn),vn&&(Object.assign(yi.shadow.camera,{top:430,bottom:-430}),yi.shadow.camera.updateProjectionMatrix(),ns.traverse(n=>{n.material?.isShadowMaterial&&(n.position.z=gn)}))}async function yb(){_b(),Pi=new URLSearchParams(location.search).get("raid")==="1";let n=new URLSearchParams(location.search).get("intros");if((Pi||["1","2"].includes(n))&&(df=Pf(!0)),xf=ug(Fe,df,oi,Pi),kx(),Sx({kinds:Un,files:li,spawn:of,getState:()=>({ready:Ec,paused:Qa()||hn.showingPreview(),trial:Pi,triad:mn,showmatch:Vn,raid:!!et,alive:pt.length,capacity:lf,guests:pt.reduce((o,a)=>o+(a.manual?1:0),0),battleTime:Ne,...ro.status()})}),ao.src="floor.webp",await Promise.all([Px(o=>Fe("load").textContent="\u7ACB\u4F53\u30E2\u30C7\u30EB\u3092\u6E96\u5099\u4E2D\u3000"+o+" / 25"),ao.decode()]),Pi?(Ix(),Fe("duel").onclick=()=>{Ix(),wc(.001),oo(.016)},Fe("reset").onclick=()=>location.assign("./")):yf(!1,new URLSearchParams(location.search).get("giraffa")==="1"),wc(.001),oo(.016),Ec=!0,hn.warm(),!Pi&&["1","2"].includes(n)){_i=!1,gf();let o=[["gila","\u7425\u73C0"],["viper","\u7DCB\u8272"],["giraffa","\u9ED2\u66DC"],["ricky","\u7460\u7483"]];for(let[a,l]of n==="2"?o.slice(0,2).reverse():o)of(li.indexOf(a),l)}Fe("load").textContent="";for(let o of Fe("deck").children)o.disabled=!1;function e(){if(Qa()||hn.showingPreview()){ts("\u5BFE\u6226\u3092\u518D\u958B\u3057\u3066\u304F\u3060\u3055\u3044");return}if(Pi){ts("\u901A\u5E38\u306E\u5BFE\u6226\u3067\u5F15\u3051\u307E\u3059");return}if(pt.length+ro.status().reserved>=lf){ts("\u5BB9\u5668\u304C\u3044\u3063\u3071\u3044\u3067\u3059");return}of(15,Fe("owner").value.trim()||"\u3042\u306A\u305F",Nc())}function t(o){if(hn.active()||ro.status().pending||js){ts("\u5BFE\u6226\u3092\u518D\u958B\u3057\u3066\u53EC\u559A\u3092\u304A\u5F85\u3061\u304F\u3060\u3055\u3044");return}hn.play(15,null,()=>{},{preview:!0,lot:o})}qa=nx({floor:ao,gl:!!vn,sound:Go,render:(o,a)=>vn?(vn.render(o,a),Ho):nl(o,a)}),Za=Lg({draw:e,watch:t,notice:ts,moves:qa.show});let i=new URLSearchParams(location.search);if(!Pi&&!n&&!Vn){if(i.get("sound")==="1")T0.show();else if(i.has("moves"))qa.show(Ut.findIndex(o=>o.id===i.get("moves")));else if(i.get("gacha")==="1")e();else if(i.get("gacha")==="list")Za.list();else if(i.has("snakes"))Za.colors();else if(i.has("preview")){let o=Ut.findIndex(a=>a.id===i.get("preview"));o>=0&&t(o)}}let s=performance.now();function r(o){let a=Math.max(0,(o-s)/1e3),l=Math.min(a,.11);s=o,hn.update();let c=Qa();if(Pt&&(Pt.pause(document.hidden||c&&!qa?.open()),Pt.update(!!Di)),cf){cf=!1,requestAnimationFrame(r);return}if(!c&&!hn.active()){let u=Math.max(0,l-Ja)*(ja>0?.43:1);for(Ja=Math.max(0,Ja-l),ja=Math.max(0,ja-l);u>0;){let f=Math.min(u,.016);if(wc(f),u-=f,Pi&&ys&&!ys.shown&&Ne>=ys.until-2.2){ys.shown=!0,js=!0,Fe("pause").textContent="\u518D\u958B";break}}js?Pi&&ys?.shown&&!ys.painted&&(oo(0),ys.painted=!0):(Pt?.clock(et?Math.ceil(ul-Ne):null),oo(l),ro.advance(a))}requestAnimationFrame(r)}requestAnimationFrame(r)}async function vb(){kx();let n=!0,e=[[86,0,.4,.72],[73,.01,.29,.89],[64,.08,.73,.61],[80,.24,.58,.53],[81,.22,.47,.75],[69,0,.57,.77],[70,0,.54,.77],[46,-2.52,.32,.99],[68,0,.97,.61],[68,.57,.78,.49],[98,0,.85,.61],[87,-.39,.4,.63],[89,-.77,.55,.62],[68,.57,.78,.49],[83,.38,.52,.86]],t=["Formicidae","Dermaptera","Mantodea","Trypoxylus dichotomus","Dorcus","Vespa","Theraphosidae","Scolopendra","Heterometrus","Dynastes hercules","Dendrobates tinctorius","Heloderma suspectum","Viperidae","Dynastes hercules lichyi","Prosopocoilus giraffa"],i=["\u5927\u3042\u3054\u3092\u958B\u3044\u3066\u7D20\u65E9\u304F\u565B\u307F\u3064\u304F\u3002\u5BFE\u6226\u3067\u306F5\u5339\u3067\u8972\u3044\u304B\u304B\u308B\u3002","\u8179\u3092\u53CD\u3089\u3057\u3001\u5C3E\u306E\u30CF\u30B5\u30DF\u3067\u76F8\u624B\u3092\u631F\u3093\u3067\u62BC\u3055\u3048\u308B\u3002","\u938C\u3092\u4E00\u6C17\u306B\u4F38\u3070\u3057\u3001\u6298\u308A\u7573\u3093\u3067\u7372\u7269\u3092\u80F8\u5143\u3078\u5F15\u304D\u5BC4\u305B\u308B\u3002","\u4F4E\u304F\u6F5C\u308A\u8FBC\u307F\u3001\u4E8C\u80A1\u306E\u89D2\u3067\u3059\u304F\u3063\u3066\u4F53\u3092\u3072\u306D\u308A\u3001\u6A2A\u3078\u6295\u3052\u308B\u3002","\u5927\u3042\u3054\u3067\u5DE6\u53F3\u304B\u3089\u631F\u307F\u3001\u6301\u3061\u4E0A\u3052\u3066\u63FA\u3055\u3076\u308B\u3002","\u7A7A\u4E2D\u3067\u8EAB\u3092\u8FD4\u3057\u3066\u8179\u3092\u66F2\u3052\u3001\u6BD2\u91DD\u3092\u7A81\u304D\u523A\u3057\u3066\u96E2\u308C\u308B\u3002","\u524D\u811A\u3092\u9AD8\u304F\u63B2\u3052\u3001\u76F8\u624B\u306B\u8986\u3044\u304B\u3076\u3055\u3063\u3066\u7259\u3092\u6253\u3061\u4E0B\u308D\u3059\u3002","\u5168\u8EAB\u3092\uFF33\u5B57\u306B\u3046\u306D\u3089\u305B\u3001\u982D\u306E\u4E0B\u306E\u984E\u80A2\u3067\u565B\u307F\u3064\u304F\u3002","\u4E21\u65B9\u306E\u30CF\u30B5\u30DF\u3067\u76F8\u624B\u3092\u62BC\u3055\u3048\u3001\u982D\u4E0A\u304B\u3089\u5C3E\u91DD\u3092\u632F\u308A\u4E0B\u308D\u3059\u3002","\u4E0A\u4E0B\u306E\u89D2\u3067\u631F\u307F\u8FBC\u307F\u3001\u80F8\u3092\u8D77\u3053\u3057\u3066\u524D\u65B9\u306B\u653E\u308A\u6295\u3052\u308B\u3002","\u8DB3\u3092\u305F\u305F\u3093\u3067\u8DF3\u3073\u3001\u89E6\u308C\u305F\u76F8\u624B\u306B\u6BD2\u3092\u6B8B\u3057\u3066\u96E2\u8131\u3059\u308B\u3002","\u4F4E\u304F\u69CB\u3048\u3066\u565B\u307F\u3064\u304D\u3001\u7372\u7269\u3092\u5DE6\u53F3\u306B\u632F\u3063\u3066\u6BD2\u3092\u4E0E\u3048\u308B\u3002","\u9996\u3092\u5F15\u3044\u3066\u72D9\u3044\u3092\u5B9A\u3081\u3001\u6BD2\u7259\u3092\u6253\u3061\u8FBC\u3093\u3067\u7D20\u65E9\u304F\u96E2\u308C\u308B\u3002","\u9752\u3044\u4E0A\u7FC5\u3092\u6301\u3064\u30D8\u30E9\u30AF\u30EC\u30B9\u3002\u9577\u3044\u89D2\u3067\u631F\u3093\u3067\u6295\u3052\u98DB\u3070\u3059\u3002","\u30CE\u30B3\u30AE\u30EA\u72B6\u306E\u5927\u30A2\u30B4\u3092\u958B\u304D\u3001\u76F8\u624B\u3092\u4E21\u5074\u304B\u3089\u631F\u3093\u3067\u4E00\u6C17\u306B\u653E\u308A\u6295\u3052\u308B\u3002"],s=null,r=!0,o=-5,a=-.34,l=.54,c,u=[],f=Fe("arena"),h=Fe("macro"),p=new URLSearchParams(location.search).get("close")==="1",x=0;function M(V){p=V,h.textContent=V?"\u5168\u8EAB\u306B\u623B\u3059":"\u9854\u3092\u62E1\u5927",h.setAttribute("aria-pressed",String(V)),a=V?s.i===12?-.72:-.55:-.34,l=V?.216:e[s.i][3],V&&ve(!1)}h.onclick=()=>M(!p);let g=Fe("slither"),m=!1;function T(){he(!1),d=!1,oe(0,!1),m=!0,g.textContent="\u5F85\u6A5F",g.setAttribute("aria-pressed","true"),M(!1),a=-.49,l=1.01,ve(!1),Fe("task").textContent="\u86C7\u884C\u3000\uFF0F\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u8996\u70B9\u3092\u8ABF\u6574",Fe("msg").textContent="\u982D\u304B\u3089\u5C3E\u5148\u307E\u3067\u3001\u5DE6\u53F3\u306E\u3046\u306D\u308A\u304C\u4F1D\u308F\u308B\u3002";for(let V of v.children)V.setAttribute("aria-pressed","false")}g.onclick=()=>{hn.clear(),m?oe(0,!1):T()};let v=Fe("forms"),S=new URLSearchParams(location.search),b=[12,6,7,8,9,14,13],y=!1,d=!1,_=!1,w=!1,A=!1,R,P=Fe("signature"),C=[12,9,6,7,8,14,13,2,5,11,4,3,10,1,0],L=[0,0,5,0,1,2,2,3,10,6,0,10,4,8,11],U=[.81,.85,.63,.7,.69,.74,.54,.65,.73,.63,.85,.71,.66,.56,.57],k=[.88,.85,.49,.49,.59,.54,.81,.94,.63,.46,.73,.63,.83,.39,.59],F=null,B=!1,O=-2,X=0,q=0;function ae(){m=!1,g.textContent="\u86C7\u884C",g.setAttribute("aria-pressed","false"),F&&(hf(F),F=null),s&&(Object.assign(s,{demo:!1,special:!1,act:void 0,x:225,y:325,a:0,up:0,hit:0,bank:0,pitch:0,leap:0}),Fe("msg").textContent=i[s.i]),P.setAttribute("aria-pressed","false"),Fe("sigAction").textContent="\u76F8\u624B\u3068\u518D\u751F",h.disabled=!1,h.hidden=s?.i!==11&&s?.i!==12}function ce(V){hn.clear();let ne=s,we=ne.i,Me=L[we];ae(),y=!1,d=!1,B=V,he(V),_=!1,M(!1),x=0,ve(!1),h.disabled=!0,h.hidden=!0,Ar=0,F={i:Me,id:200+Me,r:U[we],x:225,y:325,a:Ht,step:0,hit:0,up:0,speed:0,atk:0,wind:0,age:1,demo:!0},g0(F);for(let re of v.children)re.setAttribute("aria-pressed","false");P.setAttribute("aria-pressed","true"),Fe("sigAction").textContent="\u3082\u3046\u4E00\u5EA6",Fe("msg").textContent=zi[we].caption,Fe("task").textContent=oi(ne)+"\u3000\u5BFE\u3000"+oi(F)+"\u3000\uFF0F\u3000"+zi[we].name,a=X=we===12?-.37:we===14?.285:-.225,l=q=k[we],O=-2,o=Ne,ne.side=1,ne.demo=!0}function W(){let V=s,ne=F,we=V.i,Me=ne.i,re=zi[we],ge=U[we],Ce=(Ne-o)*.79-re.wind-.095;if(B&&y&&Ce>re.duration+.282){let N=C[(C.indexOf(we)+1)%C.length];xe(N,!0),ce(!0);return}let ke=gt(Ce/re.duration,0,1),We=re.hit,at=re.release;O<-.16&&Ce>=-.16&&(Pt?.snap(we,!0,3),we===12&&Pt?.special("hiss",.87),we===5&&Pt?.special("wings",.9)),O<0&&Ce>=0&&Go(we,0),O<We*re.duration&&ke>=We&&(Go(we,1),Pt?.hit(we,!1)),O<at*re.duration&&ke>=at&&[1,3,4,6,9,13,14].includes(we)&&Go(we,2),O=Ce,V.r=1,ne.r=ge,V.step=Ne*3,X0(V,ne,Math.min(Ce,re.duration));let Ue=Math.exp(-Math.abs(ke-We)*41)+([3,9,13,14].includes(we)?.81*Math.exp(-Math.abs(ke-at)*54):0),Be=we===12?gt(Math.min((ke-.1)/.29,(.98-ke)/.23),0,1):0,Ye=we===13?1.17*Math.max(0,ne.up-.43):0,H=ne.x-V.x,$e=ne.y-V.y,Ve=we===7?-1.28:we===12?-.24:.06,Oe=(we===7?49:we===14?57:we===12?61+Be*27:Math.min(79,379/(3.58+xi(H,$e)+Ye)))*(1+.029*Ue),ue=we===7?Ve:we===12?Ve+.91*Be:.5*(V.x+ne.x),ze=(V.y+ne.y)*.5,Pe=(we===8?.89:we===7?.51:.59)+ne.up*.455+(we===12?.15*Be:0),Ie=.021*Oe*Ue;Ir=gt(l+(we===12?.24*Be:.042*je(ke*Ht)),.15,1.53),Ks=a+.126*je(ke*Ht*2),zt=1,Ni=225+ue*Oe+Ie*je(Ne*97),vi=325+ze*Oe+Ie*mt(Ne*113);for(let N of[V,ne])if(N.x=225+Oe*N.x,N.y=325+Oe*N.y,N.r*=Oe,N.up*=Oe,N.i===7)for(let E of N.chain)E[0]=225+Oe*E[0],E[1]=325+Oe*E[1];y0(0),es=330+Pe*Oe*$a,zn.top=es,zn.bottom=es-800,zn.updateProjectionMatrix(),Q.setTransform(2,0,0,2,0,0),pt=[V,ne],M0(),vn&&vn.render(ns,zn),Q.drawImage(vn?Ho:nl(ns,zn),0,0,450,800),S0(),we===6&&Ox(V,ne,ke)}P.onclick=()=>ce(!1);function he(V){y=V,Fe("hit").setAttribute("aria-pressed",String(y)),Fe("hit").textContent=y?"\u518D\u751F\u505C\u6B62":"\u9023\u7D9A\u518D\u751F"}function oe(V,ne=!0){ae(),B=!1;let we=s,Me=we.i;we.style=V,we.side=Me===12||Me===6?-1:1,[...v.children].forEach((ge,Ce)=>ge.setAttribute("aria-pressed",Ce===V)),R=v.children[V],R.style.setProperty("--progress",ne?0:1),Fe("task").replaceChildren();let re=document.createElement("span");re.textContent="HP "+Un[Me][2]+"\u3000\u653B\u6483 "+Un[Me][3],Fe("task").append(re,V+1+" / "+er[Me].length+"\u3000"+Sf(we)),w=A=n=!ne,o=ne?Ne:-5,_=ne}function xe(V,ne=!1){ae(),P.disabled=!1,Fe("sigName").textContent=zi[V].name,ne||(d=!1,he(!1)),_=!1,hn.clear(),Fe("preview").hidden=!hn.eligible(V),s&&hf(s);let we={i:V,id:V,r:e[V][0],x:225,y:325,a:0,hit:0,step:0,up:0,speed:0,atk:0,wind:0,rare:!1,age:1};s=we,g0(we),n=!0,o=-5,Ar=v0=0,g.hidden=V!==12,h.hidden=V!==11&&V!==12,M(!h.hidden&&p),x=Number(p),Fe("title").textContent=V===13?"\u30D8\u30E9\u30AF\u30EC\u30B9 \u30EA\u30C3\u30AD\u30FC\u30D6\u30EB\u30FC":V===14?Un[V][0]:oi(we),Fe("info").classList.toggle("wide-title",V===14),Fe("fight").href=V===14?"./?giraffa=1":"./",Fe("fight").textContent=V===14?"\u30D8\u30E9\u30AF\u30EC\u30B9\u3068\u5BFE\u6226":"\u8831\u6BD2\u3067\u5BFE\u6226",Fe("latin").textContent=t[V],Fe("msg").textContent=i[V],v.replaceChildren(),er[V].forEach((Me,re)=>{let ge=document.createElement("button");ge.textContent=Me,Me.length>7&&(ge.className="long"),ge.onclick=()=>{hn.clear(),d=!1,he(!1),oe(re)},v.appendChild(ge)}),oe(0,!1),Fe("save").href=li[V]+".glb?v=17",Fe("save").download=li[V]+".glb",u.forEach((Me,re)=>Me.setAttribute("aria-pressed",re===V))}for(let V=0;V<Un.length;V++){let ne=document.createElement("button");ne.innerHTML='<img src="'+V+'.webp?v=14" alt="">'+oi({i:V}),ne.setAttribute("aria-label",Un[V][0]),ne.disabled=!0,ne.onclick=()=>xe(V),u.push(ne),Fe("picks").append(ne)}ao.src="floor.webp",await Promise.all([Px(V=>Fe("load").textContent="\u7ACB\u4F53\u30E2\u30C7\u30EB\u3092\u6E96\u5099\u4E2D\u3000"+V+" / "+Un.length),ao.decode()]),xe(Math.max(0,li.indexOf(new URLSearchParams(location.search).get("species")||"viper"))),Fe("load").textContent="",hn.warm(),S.get("show")==="slither"&&s.i===12?T():S.get("show")==="wrap"&&s.i===12?ce(!1):S.get("show")==="finish"?ce(!0):(S.get("show")==="1"||S.get("show")==="all")&&(d=S.get("show")==="all",he(!0),ve(!1),oe(Hn(s.i)?3:0)),Fe("preview").onclick=()=>{he(!1),d=!1,oe(s.style,!1),n=!0,Pt?.spawn(s.i,!1),hn.preview(s.i)};for(let V of[...u,Fe("hit"),Fe("turn")])V.disabled=!1;Fe("hit").onclick=()=>{if(F){y?(he(!1),B=!1,oe(0,!1)):ce(!0);return}hn.clear(),d=!1,he(!y),y?(ve(!1),oe(s.style)):oe(s.style,!1)};function ve(V){r=V,Fe("turn").textContent=V?"\u56DE\u8EE2\u505C\u6B62":"\u81EA\u52D5\u56DE\u8EE2"}Fe("turn").onclick=()=>ve(!r),f.onpointerdown=V=>{ve(!1),c={x:V.clientX,y:V.clientY,a,b:l},f.setPointerCapture(V.pointerId)},f.onpointermove=V=>{c&&(a=c.a-(V.clientX-c.x)*5.3/f.clientWidth,l=gt(c.b+2*(V.clientY-c.y)/f.clientWidth,.12,1.55))},f.onpointerup=f.onpointercancel=()=>c=null;let Se=performance.now();function K(V){if(hn.update(),hn.active()||Qa()){Se=V,requestAnimationFrame(K);return}let ne=Math.min(.085,(V-Se)/1e3);if(Ne+=ne,Se=V,F){r&&(a+=ne*.31),W(),requestAnimationFrame(K);return}r&&(a+=ne*.31);let we=.57;if(y&&(Ne-o)*we>on[s.i][2]+on[s.i][4]+.32){let ze=(s.style+1)%er[s.i].length;if(d&&ze===er[s.i].length-1){let Pe=b[(b.indexOf(s.i)+1)%b.length];xe(Pe,!0),oe(er[Pe].length-1)}else oe(ze)}let Me=s,re=Me.i,ge=(Ne-o)*we,[,,Ce,ke,We]=on[re];Lc(Me,ge),_&&(R.style.setProperty("--progress",Math.min(1,ge/(Ce+We))),!w&&ge>=Ce-ke*.76&&(Pt?.snap(re,!0,Me.style),w=!0),!n&&ge>=Ce&&(Pt?.hit(re,!1),n=!0),!A&&Me.style===2&&ge>=Ce+We*.324&&(Pt?.snap(re,!1),A=!0),ge>=Ce+We&&(_=!1)),Ar+=((m?1:0)-Ar)*(1-Math.exp(-ne*(m?4.55:3.28))),Me.step=Ne*4,Me.speed=re===7?39:re===11?20:m?74:0;let[at,Ue,Be]=e[re];x+=(Number(p)-x)*(1-Math.exp(-ne*9.5));let Ye=re===12?Me.atk*Me.atk*(3-2*Me.atk):0,H=re===12&&Me.style===2?Math.max(0,1-Math.abs((Me.release||0)-.15)/.19)*.39:0,$e=_?Math.exp(-Math.abs(ge-Ce)*15):0;Me.r=(at-24*Ar-17*Ye)*(1-x)+(re===12?330:295)*x,Me.r*=1+$e*(Me.style===3?.047:.021),v0+=ne*2.54*Ar*Me.r;let Ve=Ue-1.51*Ar+.68*(Ye-H),Oe=Be+(re===6?.44:re===7?.35:re===8?.34:re===12?.22:.1)*Me.wind,ue=0;if(x>.001){Me.rig.pose(Me,Ne),Me.preposed=!0;let ze=Me.rig.root.children[0],Pe=ze.skeleton.bones.find(N=>N.name==="Skull"),Ie=re===12?Ax(.318,-.046,0):Ax(.45,-.024,.055);for(let N=Pe;N&&N!==ze;N=N.parent)N.updateMatrix(),Ie.applyMatrix4(N.matrix);Ve+=(Ie.x-Ve)*x,Oe+=(Ie.y-Oe)*x,ue=Ie.z*x}Ni=225+Ve*Me.r,vi=325+ue*Me.r,zt=1,Ir=l-(1-x)*.094*Me.wind,Ks=a+(y?.2*je(Ne*.96):0),$e>.01&&(Ni+=.012*Me.r*$e*je(175*Ne),vi+=.026*Me.r*$e*mt(187*Ne)),re===7&&(Me.chain=Array.from({length:25},(ze,Pe)=>[225-Pe/24*5.45*Me.r,325+17*je(.36*Pe-Ne*1.56)])),y0(0),es=311+(Oe*Me.r+(re===5?.93*Me.r:0))*$a,zn.top=es,zn.bottom=es-800,zn.updateProjectionMatrix(),Q.setTransform(2,0,0,2,0,0),pt=[Me],M0(),vn&&vn.render(ns,zn),Q.drawImage(vn?Ho:nl(ns,zn),0,0,450,800),S0(),requestAnimationFrame(K)}requestAnimationFrame(K)}(Fe("picks")?vb():yb()).catch(n=>{console.error(n),Fe("load").innerHTML='<button onclick="location.reload()">\u518D\u8AAD\u307F\u8FBC\u307F</button>'});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
