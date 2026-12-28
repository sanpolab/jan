(()=>{var{sin:vn,cos:_a,min:sp,max:Er,hypot:Rg,PI:qn}=Math,ws=i=>sp(1,Er(0,i)),Rr=i=>ws(i)**2*(3-2*ws(i)),sn=[["\u565B\u307F\u3064\u304D",1.55,.19,.08,.26,.085],["\u5C3E\u3070\u3055\u307F",2.22,.37,.13,.38,.21],["\u938C\u3067\u5F15\u304D\u8FBC\u307F",2.34,.35,.12,.38,.21],["\u3059\u304F\u3044\u6295\u3052",1.55,.48,.18,.48,0],["\u5927\u3042\u3054\u631F\u307F",1.72,.46,.16,.55,.32],["\u6BD2\u91DD\u7A81\u304D",2.13,.54,.18,.53,0],["\u7259\u3067\u6025\u8972",1.57,.44,.17,.39,.17],["\u984E\u80A2\u3067\u565B\u307F\u3064\u304D",1.3,.29,.13,.45,.11],["\u631F\u3093\u3067\u6BD2\u91DD",2.11,.62,.22,.54,.13],["\u89D2\u3067\u631F\u307F\u6295\u3052",2.36,.56,.21,.53,.12],["\u6BD2\u306E\u8DF3\u8E8D",1.32,.4,.216,.32,0],["\u6BD2\u984E\u306E\u565B\u307F\u7DE0\u3081",1.63,.47,.158,.55,.38],["\u6BD2\u7259\u306E\u4E00\u9583",2.36,.52,.136,.48,.105],["\u84BC\u89D2\u6295\u3052",2.36,.56,.21,.53,.12]];sn.push(["\u5927\u30A2\u30B4\u631F\u307F\u6295\u3052",...sn[9].slice(1)]);var Cg=[["\u6A2A\u565B\u307F","\u9023\u7D9A\u565B\u307F"],["\u5C3E\u306E\u632F\u308A\u6255\u3044","\u4E8C\u6BB5\u3070\u3055\u307F"],["\u7247\u938C\u6255\u3044","\u4EA4\u4E92\u938C"],["\u3072\u306D\u308A\u6295\u3052","\u4E8C\u6BB5\u7A81\u304D\u4E0A\u3052"],["\u6A2A\u632F\u308A\u631F\u307F","\u9023\u7D9A\u631F\u307F"],["\u65CB\u56DE\u523A\u3057","\u9023\u7D9A\u523A\u3057"],["\u6A2A\u8599\u304E\u306E\u7259","\u9023\u7D9A\u565B\u307F","\u5A01\u5687\u304B\u3089\u306E\u6025\u8972"],["\u6A2A\u8599\u304E\u306E\u7259","\u4E8C\u6BB5\u565B\u307F","\u938C\u9996\u843D\u3068\u3057"],["\u6A2A\u8599\u304E\u306E\u6BD2\u91DD","\u4E8C\u9023\u523A\u3057","\u982D\u4E0A\u304B\u3089\u306E\u4E00\u523A\u3057"],["\u89D2\u306E\u6A2A\u6255\u3044","\u4E8C\u6BB5\u3059\u304F\u3044","\u80CC\u8CA0\u3044\u6295\u3052"],["\u3072\u306D\u308A\u8DF3\u3073","\u4E8C\u6BB5\u8DF3\u3073"],["\u6A2A\u632F\u308A\u565B\u307F","\u565B\u307F\u76F4\u3057"],["\u6A2A\u8599\u304E\u306E\u6BD2\u7259","\u4E8C\u9023\u7259","\u938C\u9996\u304B\u3089\u306E\u6025\u8972"],["\u84BC\u89D2\u65CB\u56DE","\u84BC\u89D2\u4E8C\u9023","\u84BC\u5929\u6295\u3052"],["\u6A2A\u632F\u308A\u6295\u3052","\u4E8C\u6BB5\u631F\u307F","\u304B\u3061\u4E0A\u3052\u6295\u3052"]],Ts=Cg.map((i,e)=>[sn[e][0],...i]),fh=i=>Ts[i.i][i.style||0],Rn=i=>Ts[i].length===4;function rp(i){let e=i.sequence||0,t=Ts[i.i].length,n=i.lock,s=n?_a(i.a)*(n.y-i.y)-vn(i.a)*(n.x-i.x):0,r=((i.id||0)*7+i.i*11)%t;i.style=t===4?[3,1,2,0][(e+r)%4]:[2,0,1][(e+r)%3],i.side=Math.abs(s)>i.r*.16?Math.sign(s):(e+(i.id||0))%2?1:-1,i.sequence=e+1,i.load=i.release=i.beat=0,i.recoilTarget=null,i.echoed=!1}function dh(i){if(i.lock)return;let e=1-ws(i.atk||0);i.load=e<1?1:0,i.release=e,i.beat=(i.style===2?1:i.style===3?.53:0)*Rr((e-.083)/.29)*(1-Rr((e-.373)/.31))}function op(i){let e=i.i,t=i.wind||0,n=i.atk||0,s=i.side||1,r=i.beat||0,o=i.release||0,a=i.style===1,l=i.style===3,c=i.style===2,u=t*(l?1.36:1),f=Math.sin(qn*o)*n,p=(e===7||e===12?0:e===5||e===6?.17:e===11?.052:.102)*(-u+(c?.32:.42)*n+1.04*r-(c?1.48:.47)*f),g=a?s*(e===12||e===7?0:e===5?.55:.115)*(-t+1.5*f):0,_=e===6?(l?.33:.118)*vn(qn*ws(n))*(i.lock?1:.12):e===10?a?.36*(i.leap||0):c?.56*r:0:e===5?.31*u-.14*r:0;return[p,g,_]}var xa=i=>i===9||i===13||i===14;function ph(i,e){let[,,t,n]=sn[i.i];i.load=ws(e/t),i.release=i.beat=0;let s=ws((e-t+n)/n);i.i===10&&(i.leap=4*s*(1-s)),i.atk=s*s*(2-s),i.wind=Rr(e/(t-n))*(1-i.atk)}function Fl(i,e){let[,,t,,n,s]=sn[i.i],r=e-t;i.lock=r<0,i.grip=i.lock?0:Er(0,s-r),i.lock?ph(i,e):(i.wind=i.leap=0,i.atk=ws(1-r/n),dh(i))}function ap(i){return i.i===5?Rr(i.lock?(i.wind+i.atk)*1.32:i.atk*1.52):0}function yi(i,e,t,n=0){i.vx=_a(e)*t,i.vy=vn(e)*t,n&&(i.up=Er(1,i.up),i.fall=n)}function ip(i){let e=i.held;e?.heldBy===i&&(e.heldBy=null),i.held=null,i.grip=0}function lp(i,e,t){let n=i.held;if(!n)return;if(i.hp<=0||n.hp<=0||i.up>0||n.up>0||n.heldBy!==i){ip(i),n.twist=n.toss=n.bank=n.sway=0;return}let[,,,,,s]=sn[i.i],r=ws(1-(i.grip-=e)/s),o=i.i===4?i.r*.27*vn(4*qn*r)*vn(qn*r):i.i===11?i.r*.18*vn(3*qn*r)*vn(qn*r):0,a=[.11,.15,.46,0,.16,0,.27,.11,.09,.18,0,.25,.22,.18,.18][i.i]*i.r*Rr(r),l=Er((n.r+i.r)*.84,i.catchDistance-a),c=i.a,u=1-Math.exp(-36*e);n.x+=(i.x+_a(c)*l-vn(c)*o-n.x)*u,n.y+=(i.y+vn(c)*l+_a(c)*o-n.y)*u,n.toss=xa(i.i)?Rr(r)*.54*i.r:i.i===4?vn(qn*r)*.24*i.r:0,n.twist=i.i===14?.19*vn(qn*r)*(i.id%2?1:-1):i.i===4?.18*vn(4*qn*r):i.i===11?.23*vn(3*qn*r)*vn(qn*r):0;let f=i.style===1,h=i.style===3,p=i.side||1,g=vn(qn*r);if(n.swingAxis=i.a,n.sway=i.r*p*(f?xa(i.i)?.51*Rr(r):.26*g:i.style===2?.106*vn(4*qn*r)*g:0),n.bank=p*g*(f?.39:h?.22:.09),n.twist+=p*g*(f?.38:h?-.23:0),h&&(n.toss+=g*i.r*(xa(i.i)?.16:.084)),n.vx=n.vy=0,r>=1){let _=n.toss;ip(i),n.toss=n.twist=n.bank=0,xa(i.i)?(n.up=_,yi(n,c,t?184:317,t?154:206)):i.i===12?(yi(n,c,103),yi(i,c,-134)):yi(n,c,[31,115,-45,0,134,0,55,95,t?96:139,0,0,48,103][i.i])}}function cp(i,e,t,n){let s=i.i,r=sn[s][5];if(s===10){yi(i,t,-91),e.heldBy||yi(e,t,37);return}if(s===5){yi(i,t,-188),yi(e,t,84);return}if(s===3){yi(e,t+.64*(i.id%2?1:-1),223,153),e.rollDir=i.id%2?1:-1;return}if(s===7&&yi(i,t,76),r&&e.hp>0&&!e.heldBy&&!i.heldBy&&!e.held&&!i.held&&!e.up){i.grip=r,i.held=e,e.heldBy=i,i.catchDistance=Rg(e.x-i.x,e.y-i.y),e.vx=e.vy=0;return}xa(s)?yi(e,t,n?186:323,n?167:226):e.heldBy||yi(e,t,[57,97,-83,0,113,84,48,105,n?96:141,0,37,48,103][s])}function up(i){return i===7?.84:i===10?.94:i===11?.25:i===12?.83:0}function hp(i,e,t){let n=sn[i.i][3],s=ws(1-i.wait/n),r=i.r*(i.i===12?13:i.i===10?8:4)*vn(qn*s);return sp(Er(0,e+2)/Er(.047,i.wait*.8),r)*Er(0,_a(t))}function fp(i,e,t){if(i.i<10||i.i>12||e.hp<=0)return;let n=e.toxins??=new Map,s=i.i===10?2:3,r=i.i===12?3:2;n.set(i,{next:t+.33,count:s,damage:r})}function dp(i,e,t){let n=i.toxins;if(n){for(let[s,r]of n){if(s.hp<=0){n.delete(s);continue}if(!(e<r.next)&&(r.next+=.33,--r.count===0&&n.delete(s),i.hp-=r.damage,t(s,i,r.damage,Math.atan2(i.y-s.y,i.x-s.x),!0),i.hp<=0||n!==i.toxins))break}n.size||(i.toxins=null)}}var{sin:Cr,cos:pp,PI:Es,min:Ig,max:Pg,abs:SS}=Math,ya=i=>Pg(0,Ig(1,i)),As=i=>(i=ya(i),i*i*(3-2*i)),mp=(i,e,t)=>i+t*(e-i),Lg=[["\u5F15\u304D\u305A\u308A\u8FBC\u307F",.66,.44,.82,1.25,"\u811A\u3092\u304F\u308F\u3048\u305F\u307E\u307E\u5F8C\u308D\u3078\u4E0B\u304C\u308A\u3001\u5DE3\u306E\u65B9\u3078\u5F15\u304F\u3002"],["\u5C3E\u3070\u3055\u307F\u8FD4\u3057",.92,.48,.78,1.88,"\u5C3E\u306E\u30CF\u30B5\u30DF\u3092\u9589\u3058\u3001\u4F53\u3092\u3072\u306D\u3063\u3066\u5F8C\u65B9\u3078\u6255\u3046\u3002"],["\u938C\u306E\u62B1\u3048\u8FBC\u307F",.98,.49,.81,1.92,"\u4E21\u938C\u3092\u305F\u305F\u3093\u3067\u5F15\u304D\u5BC4\u305B\u3001\u53E3\u5143\u306B\u62BC\u3055\u3048\u8FBC\u3080\u3002"],["\u89D2\u306E\u8DF3\u306D\u4E0A\u3052",1.12,.44,.91,1.58,"\u89D2\u3092\u5DEE\u3057\u8FBC\u307F\u3001\u76F8\u624B\u3092\u659C\u3081\u524D\u3078\u8DF3\u306D\u98DB\u3070\u3059\u3002"],["\u5927\u984E\u306E\u7DE0\u3081\u4E0A\u3052",1.01,.56,.82,1.51,"\u5927\u984E\u3067\u80F8\u3092\u631F\u307F\u3001\u6301\u3061\u4E0A\u3052\u3066\u304B\u3089\u5730\u9762\u306B\u843D\u3068\u3059\u3002"],["\u98DB\u3073\u523A\u3057\u96E2\u8131",.97,.42,.74,1.78,"\u6025\u964D\u4E0B\u3057\u3066\u91DD\u3092\u7A81\u304D\u7ACB\u3066\u3001\u5F27\u3092\u63CF\u3044\u3066\u98DB\u3073\u53BB\u308B\u3002"],["\u7CF8\u306E\u62D8\u675F",1.48,.52,.85,1.35,"\u524D\u811A\u3067\u62BC\u3055\u3048\u3001\u7CF8\u3092\u304B\u3051\u3066\u565B\u307F\u3064\u304D\u3001\u5F8C\u308D\u3078\u8DF3\u3076\u3002"],["\u767E\u8DB3\u7D61\u307F",1.55,.54,.83,1,"\u9577\u3044\u80F4\u3067\u9003\u3052\u9053\u3092\u585E\u304E\u3001\u984E\u80A2\u3067\u565B\u307F\u3064\u304F\u3002"],["\u92CF\u6B62\u3081\u306E\u6BD2\u91DD",1.39,.56,.84,1.65,"\u4E21\u30CF\u30B5\u30DF\u3067\u52D5\u304D\u3092\u6B62\u3081\u3001\u982D\u4E0A\u304B\u3089\u5C3E\u91DD\u3092\u632F\u308A\u4E0B\u308D\u3059\u3002"],["\u80CC\u9762\u6295\u3052",1.42,.55,.932,2.12,"\u89D2\u3067\u631F\u307F\u4E0A\u3052\u3001\u982D\u3092\u8D8A\u3048\u3066\u80CC\u4E2D\u5074\u307E\u3067\u6295\u3052\u98DB\u3070\u3059\u3002"],["\u6BD2\u306E\u4F53\u5F53\u305F\u308A",.84,.44,.82,1.18,"\u8E0F\u307F\u5207\u3063\u3066\u4F53\u3054\u3068\u3076\u3064\u304B\u308A\u3001\u53CD\u52D5\u3067\u8DF3\u306D\u8FD4\u308B\u3002"],["\u565B\u307F\u3064\u304D\u56DE\u8EE2",1.21,.55,.86,1.45,"\u565B\u3093\u3060\u307E\u307E\u4F53\u3092\u3072\u306D\u308A\u3001\u7372\u7269\u3092\u6A2A\u5012\u3057\u306B\u3059\u308B\u3002"],["\u5DFB\u304D\u7DE0\u3081",1.96,.59,.86,2.08,"\u7259\u3067\u6349\u3048\u3001\u76F8\u624B\u306E\u5468\u308A\u306B\u80F4\u3092\u5DFB\u304D\u3064\u3051\u3066\u52D5\u304D\u3092\u5C01\u3058\u308B\u3002"],["\u84BC\u89D2\u6253\u3061\u4E0A\u3052",1.42,.43,.92,2.11,"\u4E0B\u306E\u89D2\u3092\u7A81\u304D\u4E0A\u3052\u3001\u76F8\u624B\u3092\u7A7A\u4E2D\u3067\u7E26\u306B\u4E00\u56DE\u8EE2\u3055\u305B\u308B\u3002"],["\u5927\u984E\u65CB\u56DE\u6295\u3052",1.42,.57,.93,2.01,"\u5927\u984E\u3067\u631F\u3093\u3067\u8E0F\u3093\u5F35\u308A\u3001\u6A2A\u306B\u632F\u308A\u56DE\u3057\u3066\u653E\u308A\u6295\u3052\u308B\u3002"]],vi=Lg.map(([i,e,t,n,s,r],o)=>({name:i,duration:e,hit:t,release:n,reach:s,caption:r,wind:sn[o][2]}));function Ol(i,e,t=1,n=.7,s=vi[i].reach){let{hit:r,release:o,reach:a}=vi[i],l=(F,O)=>As((e-F)/(O-F)),c=(F,O,H)=>l(F,O)*(1-l(O,H)),u=Cr(e*Es*7)*c(.02,.24,o),f=(F,O)=>{let H=ya((e-F)/(O-F));return 4*H*(1-H)},h=ya((e-r)/(o-r)),p=f(r,o),g=l(i===9?.232:i===13?.268:.02,r),_=f(o,1),m=c(r-.13,r,r+.21),x=l(0,.185),M=l(.74,1),T=mp(s,a,x),b=0,S=0,y=0,d=0,v=0,A=0,I=0,L=0,U=0,C=0,D=0;switch(i){case 0:A=-.88*l(.07,.73)+.11*M,T+=A+.06*u+.27*M,b=.21*u,y=.23*u;break;case 1:U=1.09*c(.11,.53,1),T=T*pp(U)-1.06*l(.48,.95),b=a*Cr(U)+.76*l(.54,.93),y=U-.66*M,S=.38*p;break;case 2:T-=.96*l(.02,.35)-.55*M,S=.61*c(.06,.37,.9),v=-.79*c(.02,.42,.82),b=.079*u;break;case 3:S=.53*g*(1-h)+1.82*p+.17*_,T+=1.94*h,b=.67*h,v=2*Es*As(h)-.33*p,y=.55*As(h);break;case 4:S=.77*c(.09,.52,.82)+.117*f(.82,.95),y=.49*u,d=.48*c(0,.64,.87),b=.28*u,T+=.69*M;break;case 5:L=.73-.55*c(.03,.43,.75)+.45*c(.38,.72,1),A=.23*m-.87*M,I=.53*c(.43,.83,1),T+=.41*m,b=.36*l(.41,.86),d=.65*m;break;case 6:A=.18*c(.05,.36,.89)-.78*l(.765,.975),T-=.23*c(.06,.44,.95),L=.46*f(.765,.98),d=.42*c(.04,.48,.95)+.16*u,b=.09*u,v=.22*m;break;case 7:b=.087*u,v=.26*m,y=-.47*c(.15,.53,.97),d=.36*u,T+=.33*M;break;case 8:T-=.19*c(.08,.4,.84)-.49*M,d=.3*u,S=.25*c(.08,.4,.74),v=.46*m,b=.09*u;break;case 9:T-=1.09*g+4.12*h,S=1.8*g*(1-h)+1.58*p+.24*_,b=.28*h,v=-1.04*g-(2*Es-1.04)*As(h),d=.42*p,y=.32*h;break;case 10:A=.31*m-1.16*l(.43,.9),L=.86*f(.42,.91),d=.68*m,T+=.72*l(.39,.93),b=-.19*m;break;case 11:{let F=c(.08,.57,.93);C=1.27*F,U=.42*F,b=.87*F+.28*M,T+=.2*m,d=-1.46*F,v=-.17*m,y=.39*F;break}case 12:{let F=l(.015,.39)*(1-l(.805,1));T=mp(T,.78+.022*Cr(33*e),F),T+=.34*M,b=.068*u,y=1.18*c(.1,.48,.96)+.18*u,S=.09*F+.05*m,d=-.23*F+.1*u,v=.22*m;break}case 13:T-=.56*g-1.65*h,S=1.65*g*(1-h)+2.78*p+.33*_,b=-.35*h,v=-.65*g-(2*Es-.65)*As(h),d=-.48*p,y=.49*h;break;case 14:{U=2.085*l(.22,.58)*(1-l(.665,1));let F=2.085*l(.22,.58);T=T*pp(F)-1.82*h,b=a*Cr(F)+.97*h,S=.65*l(.015,.29)*(1-h)+1.07*p+.18*_,y=F+3.3*As(h),d=-.61*g-(2*Es-.61)*As(h),v=.17*p;break}}return{ax:A,az:I*t,up:L,turn:U*t,lean:C*t,tilt:D,x:T,z:b*t,h:S,spin:y*t,bank:d*t,pitch:v}}function mh(i,e){let t=i.i;i.style=Rn(t)?3:2,i.special=!0,i.act=e<0?void 0:ya(e/vi[t].duration),Fl(i,Math.max(0,vi[t].wind+e))}function gp(i,e,t){let n=i.i,{reach:s,wind:r,hit:o,duration:a}=vi[n],l=ya(t/a),c=i.side||1,u=Ol(n,l,c,e.r/i.r),f=1-As((t+r)/r);mh(i,t),Object.assign(i,{x:u.ax,y:u.az,up:u.up,a:u.turn,bank:u.lean,pitch:u.tilt,hit:0,ratio:e.r/i.r,speed:0}),n===5&&(i.up=t<0?.73+.61*f:u.up,i.a+=Es*(1-f)),n===1&&(i.a+=Es),i.x-=f*.22,n===10&&t<0&&(i.up+=.77*i.leap),n===6&&t<0&&(i.up+=.35*Cr(i.atk*Es)),n===7&&(i.chain=Array.from({length:25},(p,g)=>[i.x-5.45*g/24,i.y+.24*Cr(g*.43)]));let h=1-As(Math.abs(l-o)/.086);Object.assign(e,{x:u.x+.13*f,y:u.z,up:u.h,a:Es+u.spin,bank:u.bank,pitch:u.pitch,hit:h*.18,wind:0,atk:0,grip:0,speed:0,load:0,release:1,step:t*3.5+4}),e.i===7&&(e.chain=Array.from({length:25},(p,g)=>[e.x+5.45*e.r*g/24,e.y+.18*Cr(g*.43)]))}var gh=["01a2b7f8-420d-7724-853d-264785f5b06c","01a2b7f8-7774-771a-b49a-0cced40a0118","01a2b7f8-8f97-71ba-89ee-44f06a58fc89","01a2b7f8-28cd-77e2-a7a7-8aeb179441db","01a2b7f7-f867-7091-bd7e-3d8e14a7d82d","01a2b7f8-5967-764a-ac23-7bef523a9c01","01a2b7f8-104a-72a3-b733-9876eb075359","01a2b7e4-270b-7084-b222-2ba96a430c4b","01a2b7e4-0cb3-758e-9ae6-00364e297564","01a2b7e4-415f-71bb-9de8-55b12945bdb6"],Yn=["ant","earwig","mantis","kabuto","stag","hornet","tarantula","scolopendra","scorpio","hercules"];gh.push("01a2bb89-80a2-75cd-922b-fef68ec319ec","01a2bb89-e2eb-72f0-889a-58a9bb4c0fd3","01a2bb89-3cfe-72e3-b873-b9eb4deeba08",gh[9],gh[4]);Yn.push("frog","gila","viper","ricky","giraffa");var xp=i=>i>=10?5:i>=7?4:i>=5?3:i>=2?2:1,Bl=i=>i>=99?"Lv.100":"Lv."+(i+1),_p=i=>i===10?.3:i===2||i===5||i===7?.15:0;function xh(i=!1){let e="kodoku:streaks:v1",t=new Map,n=new Map,s=0,r=0,o=!0;try{let h=i?[]:JSON.parse(sessionStorage.getItem(e)||"[]");for(let p of h)typeof p?.name!="string"||!Number.isInteger(p.i)||p.i<0||p.i>=Yn.length||!Number.isInteger(p.kills)||p.kills<1||p.key!=null&&typeof p.key!="string"||t.set(p.key||p.name,{...p,stamp:++s})}catch{o=!1}let a=(h,p)=>p.kills-h.kills||h.stamp-p.stamp;function l(h){return Array.from((h?t:n).values()).sort(a)}let c=()=>{try{sessionStorage.setItem(e,JSON.stringify(l(!0))),o=!0}catch{o=!1}};function u(h){let p=h.manual?t:n,g=h.name,_=h.manual&&h.key||g;h.kills<1||(p.get(_)?.kills||0)>=h.kills||(p.set(_,h.manual&&h.key?{name:g,key:h.key,i:h.i,kills:h.kills,stamp:++s}:{name:g,i:h.i,kills:h.kills,stamp:++s}),r++,h.manual&&!i&&c())}function f(){t.clear(),n.clear(),r++,i||c()}return{record:u,list:l,clear:f,get version(){return r},get live(){return t.size>0},get saved(){return o}}}function Zn(i,e,t){let n=document.createElement(i);return e!=null&&(n.textContent=e),t&&(n.className=t),n}function yp(i,e,t,n){let s=i("records"),r=n,o=-1,a=!1,l=!1,c=null,u=i("banner");function f(){if(o===e.version)return;o=e.version;let _=e.list(e.live);i("source").textContent=r?"\u5171\u95D8\u4F53\u9A13":e.live?"\u53EC\u559A\u8005":"\u81EA\u52D5\u6226";let m=[];for(let x=0;x<3;x++){let M=_[x],T=Zn("span",null,M?"top":"top empty"),b=Zn("span"),S=Zn("b");S.append(Zn("span",M?M.name:"\u8A18\u9332\u5F85\u3061")),M&&S.append(Zn("strong",M.kills+"\u52DD")),b.append(S,Zn("small",M?t(M):"\u2015")),T.append(Zn("i",x+1,"place"),b),m.push(T)}i("podium").replaceChildren(...m)}function h(_){l=_,i("clearText").textContent=_?"\u5168\u9806\u4F4D\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F":"\u5BFE\u6226\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u3066\u3082\u8A18\u9332\u306F\u6B8B\u308A\u307E\u3059\u3002",i("clearBest").textContent=_?"\u6D88\u53BB\u3059\u308B":"\u8A18\u9332\u3092\u6D88\u3059",i("cancelErase").hidden=!_}function p(_){a=_,i("liveList").setAttribute("aria-pressed",_),i("autoList").setAttribute("aria-pressed",!_);let m=e.list(_).map((x,M)=>{let T=Zn("li"),b=Zn("img");return b.alt="",b.src=x.i+".webp",T.append(Zn("i",M+1),b,Zn("b",x.name),Zn("span",t(x)),Zn("strong",x.kills+"\u52DD")),T});m.length||m.push(Zn("li",_?"\u540D\u524D\u3092\u5165\u308C\u3066\u53EC\u559A\u3057\u3001\u6700\u521D\u306E1\u52DD\u3092\u76EE\u6307\u305D\u3046\u3002":"\u307E\u3060\u52DD\u5229\u3057\u305F\u87F2\u306F\u3044\u307E\u305B\u3093\u3002")),i("rows").replaceChildren(...m),i("rows").scrollTop=0,i("persist").textContent=(r?"\u7DF4\u7FD2\u4E2D\u306E\u8A18\u9332\u306F\u672C\u756A\u306B\u6B8B\u308A\u307E\u305B\u3093\u3002":e.saved?"\u540C\u3058\u30BF\u30D6\u3067\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u3082\u53EC\u559A\u8005\u306E\u8A18\u9332\u306F\u6B8B\u308A\u307E\u3059\u3002":"\u8A18\u9332\u306F\u3053\u306E\u753B\u9762\u3092\u9589\u3058\u308B\u307E\u3067\u6709\u52B9\u3067\u3059\u3002")+" \u540D\u524D\u3054\u3068\u306E\u6700\u9AD8\u9023\u52DD\u3092\u96C6\u8A08\u3002\u540C\u70B9\u306F\u5148\u7740\u9806\u3067\u3059\u3002",h(!1)}if(i("rankOpen").onclick=()=>{p(e.live),s.showModal()},i("shut").onclick=()=>s.close(),i("liveList").onclick=()=>p(!0),i("autoList").onclick=()=>p(!1),i("clearBest").onclick=()=>{if(!l){h(!0);return}e.clear(),p(a),f()},i("cancelErase").onclick=()=>h(!1),r){let _=s.querySelector(".test");_.href="./",_.target="_self",_.textContent="\u901A\u5E38\u6226\u306B\u623B\u308B",s.querySelector(".clearline").hidden=!0}f();function g({boss:_,raidEnd:m,time:x,announcement:M,raidScores:T,raidResult:b}){f();let S=!!M;if(u.hidden=!S,S){c!==M&&(c=M,u.firstElementChild.textContent=M.title,u.lastElementChild.textContent=M.sub,u.dataset.tone=M.tint,u.lastElementChild.style.fontSize=M.sub.length>27?"2.58cqw":"3.05cqw",u.firstElementChild.style.fontSize=M.title.length>13?"4.6cqw":"5.55cqw");let y=Math.min(1,(x-c.born)*8,(c.until-x)*4);u.style.opacity=y,u.style.transform="scale("+(1+.052*(1-y))+")"}if(i("king").hidden=!!_,i("raidHUD").hidden=!_,_){let y=Math.max(0,Math.ceil(_.hp)),d=Math.min(45,Math.ceil(m-x)),v="\u8831\u6BD2\u306E\u4E3B\u3000"+_.name+"\u30FB"+t(_),A=i("timer"),I=i("bossFill");i("bossName").textContent!==v&&(i("bossName").textContent=v),I.dataset.hp!==""+y&&(i("hpText").textContent=y+" / "+_.max,I.style.transform="scaleX("+Math.max(0,y/_.max)+")",I.dataset.hp=y),A.classList.toggle("urgent",d<=10);let L="0:"+String(d).padStart(2,"0");A.textContent!==L&&(A.textContent=L);let U=null;for(let D of T)(!U||D[1]>U[1])&&(U=D);let C=U?"\u5171\u95D8\u4E2D\u3000\u6700\u591A\u30C0\u30E1\u30FC\u30B8\u3000"+U[0]+"\u3000"+Math.round(U[1]):"\u5171\u95D8\u958B\u59CB\u3000\u87F2\u3092\u53EC\u559A\u3057\u3066\u4E3B\u3092\u5012\u305D\u3046";i("feed").textContent!==C&&(i("feed").textContent=C)}else b?.until>x&&i("feed").textContent!==b.detail&&(i("feed").textContent=b.detail)}return{paint:g,open:()=>s.open}}var fm=0,of=1,dm=2;var Wr=1,pm=2,Uo=3,ls=0,Sn=1,Pn=2,Xr=0,Fo=1,af=2,lf=3,cf=4,mm=5;var qr=100,gm=101,xm=102,_m=103,ym=104,vm=200,Mm=201,Sm=202,bm=203,uf=204,hf=205,wm=206,Tm=207,Am=208,Em=209,Rm=210,Cm=211,Im=212,Pm=213,Lm=214,xc=0,_c=1,yc=2,_o=3,vc=4,Mc=5,Sc=6,bc=7,ff=0,Nm=1,Dm=2,cs=0,df=1,pf=2,mf=3,gf=4,xf=5,_f=6,yf=7,Yh="attached",Um="detached",vf=300,Ws=301,ur=302,il=303,sl=304,or=1e3,Si=1001,yo=1002,Gt=1003,Oo=1004;var rl=1005;var dn=1006,Zc=1007;var us=1008;var Qn=1009,Mf=1010,Sf=1011,Bo=1012,Kc=1013,Hi=1014,Gn=1015,Wi=1016,Jc=1017,$c=1018,Yr=1020,bf=35902,wf=35899,Tf=1021,Af=1022,Ei=1023,ns=1026,hs=1027,jc=1028,Qc=1029,hr=1030,eu=1031;var tu=1033,ol=33776,al=33777,ll=33778,cl=33779,nu=35840,iu=35841,su=35842,ru=35843,ou=36196,au=37492,lu=37496,cu=37488,uu=37489,ul=37490,hu=37491,fu=37808,du=37809,pu=37810,mu=37811,gu=37812,xu=37813,_u=37814,yu=37815,vu=37816,Mu=37817,Su=37818,bu=37819,wu=37820,Tu=37821,Au=36492,Eu=36494,Ru=36495,Cu=36283,Iu=36284,hl=36285,Pu=36286;var Ur=2300,Fr=2301,mc=2302,Zh=2303,Kh=2400,Jh=2401,$h=2402,Fm=2500;var Ef=0,fl=1,ko=2,Om=3200;var Lu=0,Bm=1,Xs="",hn="srgb",On="srgb-linear",Da="linear",Pt="srgb";var gc=7680;var km=519,zm=512,Gm=513,Vm=514,Rf=515,Hm=516,Wm=517,Cf=518,If=519,Pf=35044;var Lf="300 es",bi=2e3,vo=2001;function Ng(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Dg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dg.Float16Array=Float16Array);function Ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xm(){let i=Mo("canvas");return i.style.display="block",i}var vp={},So=null;function Ua(...i){let e="THREE."+i.shift();So?So("log",e,...i):console.log(e,...i)}function qm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=qm(i);let e="THREE."+i.shift();if(So)So("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=qm(i);let e="THREE."+i.shift();if(So)So("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wi(...i){let e=i.join(" ");e in vp||(vp[e]=!0,tt(...i))}function Ym(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zm={[xc]:xc,[yc]:Sc,[vc]:vc,[_o]:Mc,[_c]:_c,[Sc]:yc,[bc]:bc,[Mc]:_o},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mp=1234567,Ia=Math.PI/180,Or=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Nf(i,e){return(i%e+e)%e}function Fg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Og(i,e,t){return i!==e?(t-i)/(e-i):0}function Pa(i,e,t){return(1-t)*i+t*e}function Bg(i,e,t,n){return Pa(i,e,1-Math.exp(-t*n))}function kg(i,e=1){return e-Math.abs(Nf(i,e*2)-e)}function zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hg(i,e){return i+Math.random()*(e-i)}function Wg(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(Mp=i);let e=Mp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qg(i){return i*Ia}function Yg(i){return i*Or}function Zg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Du={DEG2RAD:Ia,RAD2DEG:Or,generateUUID:fs,clamp:pt,euclideanModulo:Nf,mapLinear:Fg,inverseLerp:Og,lerp:Pa,damp:Bg,pingpong:kg,smoothstep:zg,smootherstep:Gg,randInt:Vg,randFloat:Hg,randFloatSpread:Wg,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Zg,ceilPowerOfTwo:Kg,floorPowerOfTwo:dl,setQuaternionFromProperEuler:Jg,normalize:Uf,denormalize:Df},Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+f*_;m<0&&(h=-h,p=-p,g=-g,_=-_,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);x=Math.sin(x*M)/T,a=Math.sin(a*M)/T,l=l*x+h*a,c=c*x+p*a,u=u*x+g*a,f=f*x+_*a}else{l=l*x+h*a,c=c*x+p*a,u=u*x+g*a,f=f*x+_*a;let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*p-c*h,e[t+1]=l*g+u*h+c*f-a*p,e[t+2]=c*g+u*p+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new q,Sp=new Zt,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],_=s[0],m=s[3],x=s[6],M=s[1],T=s[4],b=s[7],S=s[2],y=s[5],d=s[8];return r[0]=o*_+a*M+l*S,r[3]=o*m+a*T+l*y,r[6]=o*x+a*b+l*d,r[1]=c*_+u*M+f*S,r[4]=c*m+u*T+f*y,r[7]=c*x+u*b+f*d,r[2]=h*_+p*M+g*S,r[5]=h*m+p*T+g*y,r[8]=h*x+p*b+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=t*f+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yh=new ut,bp=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:bp,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:bp,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var xt=$g();function Ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var no,wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{no===void 0&&(no=Mo("canvas")),no.width=e.width,no.height=e.height;let s=no.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=no}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ds(t[n]/255)*255):t[n]=Ds(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jg=0,bo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Qg=0,Mh=new q,_n=class i extends is{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=dn,o=us,a=Ei,l=Qn,c=i.DEFAULT_ANISOTROPY,u=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=fs(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=vf;_n.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(p+1)/2,S=(x+1)/2,y=(u+h)/4,d=(f+_)/4,v=(g+m)/4;return T>b&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=d/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=d/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Tc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fa=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,f,h,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,p,g,_,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,p,g,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=p,x[7]=g,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/io.setFromMatrixColumn(e,0).length(),r=1/io.setFromMatrixColumn(e,1).length(),o=1/io.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,g=c*u,_=c*f;t[0]=h+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,g=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ex,e,tx)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),tr.crossVectors(n,oi),tr.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),tr.crossVectors(n,oi)),tr.normalize(),kl.crossVectors(oi,tr),s[0]=tr.x,s[4]=kl.x,s[8]=oi.x,s[1]=tr.y,s[5]=kl.y,s[9]=oi.y,s[2]=tr.z,s[6]=kl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],_=n[6],m=n[10],x=n[14],M=n[3],T=n[7],b=n[11],S=n[15],y=s[0],d=s[4],v=s[8],A=s[12],I=s[1],L=s[5],U=s[9],C=s[13],D=s[2],F=s[6],O=s[10],H=s[14],B=s[3],G=s[7],Z=s[11],ce=s[15];return r[0]=o*y+a*I+l*D+c*B,r[4]=o*d+a*L+l*F+c*G,r[8]=o*v+a*U+l*O+c*Z,r[12]=o*A+a*C+l*H+c*ce,r[1]=u*y+f*I+h*D+p*B,r[5]=u*d+f*L+h*F+p*G,r[9]=u*v+f*U+h*O+p*Z,r[13]=u*A+f*C+h*H+p*ce,r[2]=g*y+_*I+m*D+x*B,r[6]=g*d+_*L+m*F+x*G,r[10]=g*v+_*U+m*O+x*Z,r[14]=g*A+_*C+m*H+x*ce,r[3]=M*y+T*I+b*D+S*B,r[7]=M*d+T*L+b*F+S*G,r[11]=M*v+T*U+b*O+S*Z,r[15]=M*A+T*C+b*H+S*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],_=e[7],m=e[11],x=e[15],M=l*p-c*h,T=a*p-c*f,b=a*h-l*f,S=o*p-c*u,y=o*h-l*u,d=o*f-a*u;return t*(_*M-m*T+x*b)-n*(g*M-m*S+x*y)+s*(g*T-_*S+x*d)-r*(g*b-_*y+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],_=e[13],m=e[14],x=e[15],M=t*a-n*o,T=t*l-s*o,b=t*c-r*o,S=n*l-s*a,y=n*c-r*a,d=s*c-r*l,v=u*_-f*g,A=u*m-h*g,I=u*x-p*g,L=f*m-h*_,U=f*x-p*_,C=h*x-p*m,D=M*C-T*U+b*L+S*I-y*A+d*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(a*C-l*U+c*L)*F,e[1]=(s*U-n*C-r*L)*F,e[2]=(_*d-m*y+x*S)*F,e[3]=(h*y-f*d-p*S)*F,e[4]=(l*I-o*C-c*A)*F,e[5]=(t*C-s*I+r*A)*F,e[6]=(m*b-g*d-x*T)*F,e[7]=(u*d-h*b+p*T)*F,e[8]=(o*U-a*I+c*v)*F,e[9]=(n*I-t*U-r*v)*F,e[10]=(g*y-_*b+x*M)*F,e[11]=(f*b-u*y-p*M)*F,e[12]=(a*A-o*L-l*v)*F,e[13]=(t*L-n*A+s*v)*F,e[14]=(_*T-g*S-m*M)*F,e[15]=(u*S-f*T+h*M)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,g=r*f,_=o*u,m=o*f,x=a*f,M=l*c,T=l*u,b=l*f,S=n.x,y=n.y,d=n.z;return s[0]=(1-(_+x))*S,s[1]=(p+b)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(p-b)*y,s[5]=(1-(h+x))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(g+T)*d,s[9]=(m-M)*d,s[10]=(1-(h+_))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=io.set(s[0],s[1],s[2]).length(),a=io.set(s[4],s[5],s[6]).length(),l=io.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Oi.copy(this);let c=1/o,u=1/a,f=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=f,Oi.elements[9]*=f,Oi.elements[10]*=f,t.setFromRotationMatrix(Oi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=bi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===bi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===bi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},io=new q,Oi=new ot,ex=new q(0,0,0),tx=new q(1,1,1),tr=new q,kl=new q,oi=new q,Tp=new ot,Ap=new Zt,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nx=0,Ep=new q,so=new Zt,Rs=new ot,zl=new q,va=new q,ix=new q,sx=new Zt,Rp=new q(1,0,0),Cp=new q(0,1,0),Ip=new q(0,0,1),Pp={type:"added"},rx={type:"removed"},ro={type:"childadded",child:null},Sh={type:"childremoved",child:null},bh=!0,wh=!0,Qt=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Kn,n=new Zt,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new ut}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Rp,e)}rotateY(e){return this.rotateOnAxis(Cp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Ep.copy(e).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rp,e)}translateY(e){return this.translateOnAxis(Cp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zl.copy(e):zl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(va,zl,this.up):Rs.lookAt(zl,va,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),so.setFromRotationMatrix(Rs),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),ro.child=e,this.dispatchEvent(ro),ro.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rx),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,sx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh=e}};Qt.DEFAULT_UP=new q(0,1,0);var fn=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ox={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Nf(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return xt.workingToColorSpace(In.copy(this),e),Math.round(pt(In.r*255,0,255))*65536+Math.round(pt(In.g*255,0,255))*256+Math.round(pt(In.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=hn){xt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Ir),Bi.s===0&&(Bi.h=Ir.h),Ir.s===0&&(Ir.h=Bi.h);let n=Pa(Bi.h,Ir.h,t),s=Pa(Bi.s,Ir.s,t),r=Pa(Bi.l,Ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new it;it.NAMES=Km;var Ba=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new q,Cs=new q,Ah=new q,Is=new q,oo=new q,ao=new q,Lp=new q,Eh=new q,Rh=new q,Ch=new q,Ih=new Et,Ph=new Et,Lh=new Et,ka=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ki.subVectors(e,t),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ki.subVectors(s,t),Cs.subVectors(n,t),Ah.subVectors(e,t);let o=ki.dot(ki),a=ki.dot(Cs),l=ki.dot(Ah),c=Cs.dot(Cs),u=Cs.dot(Ah),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Is.x),l.addScaledVector(o,Is.y),l.addScaledVector(a,Is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ih.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ih.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,n),Lh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ih,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(e,t,n,s){return ki.subVectors(n,t),Cs.subVectors(e,t),ki.cross(Cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),ki.cross(Cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;oo.subVectors(s,n),ao.subVectors(r,n),Eh.subVectors(e,n);let l=oo.dot(Eh),c=ao.dot(Eh);if(l<=0&&c<=0)return t.copy(n);Rh.subVectors(e,s);let u=oo.dot(Rh),f=ao.dot(Rh);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(oo,o);Ch.subVectors(e,r);let p=oo.dot(Ch),g=ao.dot(Ch);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ao,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Lp.subVectors(r,s),a=(f-u)/(f-u+(p-g)),t.copy(s).addScaledVector(Lp,a);let x=1/(m+_+h);return o=_*x,a=h*x,t.copy(n).addScaledVector(oo,o).addScaledVector(ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gl.copy(n.boundingBox)),Gl.applyMatrix4(e.matrixWorld),this.union(Gl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ma),Vl.subVectors(this.max,Ma),lo.subVectors(e.a,Ma),co.subVectors(e.b,Ma),uo.subVectors(e.c,Ma),!Nh(ax,lo,co,uo,Vl)))return!1;nr.subVectors(co,lo),ir.subVectors(uo,co),Pr.subVectors(lo,uo);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Pr.z,Pr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Pr.z,0,-Pr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Pr.y,Pr.x,0];return Nh(t,lo,co,uo,Vl)?(Hl.crossVectors(nr,ir),t=[Hl.x,Hl.y,Hl.z],Nh(t,lo,co,uo,Vl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new q,new q,new q,new q,new q,new q,new q,new q],zi=new q,Gl=new ci,lo=new q,co=new q,uo=new q,nr=new q,ir=new q,Pr=new q,Ma=new q,Vl=new q,Hl=new q,Lr=new q,ax=[1,0,0,0,1,0,0,0,1];function Nh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Lr.fromArray(i,r);let a=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),u=n.dot(Lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var an=new q,Wl=new Qe,lx=0,ln=class extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uf(e,this.array)}};var Ti=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},cx=new ci,Sa=new q,Dh=new q,Jn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Dh)),this.expandByPoint(Sa.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ux=0,Mi=new ot,Uh=new Qt,ho=new q,ai=new ci,ba=new ci,Qi=new q,Xl=new q,ql=new q,Bn=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ng(e)?To:Ti)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Xl.addVectors(this.boundingBox.min,ai.min),ql.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Xl),this.boundingBox.expandByPoint(ql)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ba.setFromBufferAttribute(a),this.morphTargetsRelative?(Xl.addVectors(ai.min,ba.min),ql.addVectors(ai.max,ba.max),ai.expandByPoint(Xl),ai.expandByPoint(ql)):(ai.expandByPoint(ba.min),ai.expandByPoint(ba.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qi.fromBufferAttribute(a,c),l&&(ho.fromBufferAttribute(e,c),Qi.add(ho)),s=Math.max(s,n.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new q,l[A]=new q;let u=new q,f=new q,h=new q,p=new Qe,g=new Qe,_=new Qe,m=new q,x=new q;function M(A,I,L){c[A]=c[I]=c[L]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,L),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,L),f.sub(u),h.sub(u),g.sub(p),_.sub(p);let U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(U),x.copy(h).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(U),a[A].add(m),a[I].add(m),a[L].add(m),l[A].add(x),l[I].add(x),l[L].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let A=0,I=T.length;A<I;++A){let L=T[A],U=L.start,C=L.count;for(let D=U,F=Math.min(e.count,U+C);D<F;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new q,S=new q,y=new q,d=new q;function v(A){y.fromBufferAttribute(s,A),d.copy(y);let I=a[A];b.copy(I),b.sub(y.multiplyScalar(y.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(d.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(d,b).normalize()),S.crossVectors(d,I);let U=S.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,U)}for(let A=0,I=n.count;A<I;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,u=new q,f=new q;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qi.fromBufferAttribute(e,t),Qi.normalize(),e.setXYZ(t,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let x=0;x<u;x++)h[g++]=c[p++]}return new ln(h,u,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pf,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Np(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Np(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Np(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new q,Eo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uf(e,this.data.array)}},Fh=new q,hx=new q,fx=new ut,Gi=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fh.subVectors(n,t).cross(hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fx.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dx=0,kn=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Fo,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uf,this.blendDst=hf,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ls=new q,Oh=new q,Yl=new q,Zl=new q,Br=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ls.copy(this.origin).addScaledVector(this.direction,t),Ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oh.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),Zl.copy(this.origin).sub(Oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=Zl.dot(this.direction),l=-Zl.dot(Yl),c=Zl.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let _=1/u;f*=_,h*=_,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oh).addScaledVector(Yl,h),p}intersectSphere(e,t){if(e.radius<0)return null;Ls.subVectors(e.center,this.origin);let n=Ls.dot(this.direction),s=Ls.dot(Ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ls)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,M=n.y-o.y,T=n.z-o.z,b=Math.abs(l),S=Math.abs(c),y=Math.abs(u),d,v,A,I,L,U,C,D,F,O,H,B;if(b>=S&&b>=y?(A=l,U=f,F=g,B=x,l>=0?(d=c,v=u,I=h,L=p,C=_,D=m,O=M,H=T):(d=u,v=c,I=p,L=h,C=m,D=_,O=T,H=M)):S>=y?(A=c,U=h,F=_,B=M,c>=0?(d=u,v=l,I=p,L=f,C=m,D=g,O=T,H=x):(d=l,v=u,I=f,L=p,C=g,D=m,O=x,H=T)):(A=u,U=p,F=m,B=T,u>=0?(d=l,v=c,I=f,L=h,C=g,D=_,O=x,H=M):(d=c,v=l,I=h,L=f,C=_,D=g,O=M,H=x)),A===0)return null;let G=d/A,Z=v/A,ce=1/A,he=I-G*U,ye=L-Z*U,Y=C-G*F,ge=D-Z*F,de=O-G*B,Ee=H-Z*B,z=de*ge-Ee*Y,re=he*Ee-ye*de,Q=Y*ye-ge*he;if(s){if(z<0||re<0||Q<0)return null}else if((z<0||re<0||Q<0)&&(z>0||re>0||Q>0))return null;let W=z+re+Q;if(W===0)return null;let oe=ce*(z*U+re*F+Q*B);return(W>0?oe<0:oe>0)?null:this.at(oe/W,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dp=new ot,Nr=new Br,Kl=new Jn,Up=new q,Jl=new q,$l=new q,jl=new q,Fp=new q,Op=new q,Bp=new q,Ql=new Qe,ec=new Qe,tc=new Qe,Bh=new Et,nc=new Et,kp=new q,ic=new q,rn=class extends Qt{constructor(e=new Bn,t=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Bh.fromBufferAttribute(o[c],t),a?nc.addScaledVector(Bh,f):nc.addScaledVector(Bh.sub(n),f))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(r),Nr.copy(e.ray).recast(e.near),!(Kl.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Kl,Up)===null||Nr.origin.distanceToSquared(Up)>(e.far-e.near)**2))&&(Dp.copy(r).invert(),Nr.copy(e.ray).applyMatrix4(Dp),!(n.boundingBox!==null&&Nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],x=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,S=T;b<S;b+=3){let y=a.getX(b),d=a.getX(b+1),v=a.getX(b+2);s=sc(this,x,e,n,c,u,f,y,d,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,x=_;m<x;m+=3){let M=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);s=sc(this,o,e,n,c,u,f,M,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],x=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,S=T;b<S;b+=3){let y=b,d=b+1,v=b+2;s=sc(this,x,e,n,c,u,f,y,d,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,x=_;m<x;m+=3){let M=m,T=m+1,b=m+2;s=sc(this,o,e,n,c,u,f,M,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function px(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;ic.copy(a),ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ic);return c<t.near||c>t.far?null:{distance:c,point:ic.clone(),object:i}}function sc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Jl),i.getVertexAttribute("position",l,$l),i.getVertexAttribute("position",c,jl);let u=px(i,e,t,n,Jl,$l,jl,kp);if(u){let f=new q;ka.getBarycoord(kp,Jl,$l,jl,f),s&&(i.getVertexAttribute("uv",a,Ql),i.getVertexAttribute("uv",l,ec),i.getVertexAttribute("uv",c,tc),u.uv=new Qe().addScaledVector(Ql,f.x).addScaledVector(ec,f.y).addScaledVector(tc,f.z)),r&&(i.getVertexAttribute("uv1",a,Ql),i.getVertexAttribute("uv1",l,ec),i.getVertexAttribute("uv1",c,tc),u.uv1=new Qe().addScaledVector(Ql,f.x).addScaledVector(ec,f.y).addScaledVector(tc,f.z)),o&&(i.getVertexAttribute("normal",a,Fp),i.getVertexAttribute("normal",l,Op),i.getVertexAttribute("normal",c,Bp),u.normal=new q().addScaledVector(Fp,f.x).addScaledVector(Op,f.y).addScaledVector(Bp,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new q,materialIndex:0};ka.getNormal(Jl,$l,jl,h.normal),u.face=h,u.barycoord=f}return u}var wa=new Et,zp=new Et,Gp=new Et,Vp=new Et,Ta=new Et,rc=new q,kh=new Jn,Hp=new ot,zh=new Br,ui=class extends rn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingBox.expandByPoint(rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingSphere.expandByPoint(rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kh.copy(this.boundingSphere),kh.applyMatrix4(s),e.ray.intersectsSphere(kh)!==!1&&(Hp.copy(s).invert(),zh.copy(e.ray).applyMatrix4(Hp),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ta.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ta),n.x=Ta.x,n.y=Ta.y,n.z=Ta.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Um?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;zp.fromBufferAttribute(s.attributes.skinIndex,e),Gp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(wa.copy(t),t.set(0,0,0,0)):(wa.set(t.x,t.y,t.z,1),t.set(0,0,0)),wa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Gp.getComponent(r);if(o!==0){let a=zp.getComponent(r);Vp.copy(wa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Vp,o)}}return t.isVector4&&(t.w=wa.w),t.applyMatrix4(this.bindMatrixInverse)}},$n=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ro=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Gt,u=Gt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wp=new ot,mx=new ot,hi=class i{constructor(e=[],t=[]){this.uuid=fs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:mx;Wp.multiplyMatrices(a,t[r]),Wp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ro(t,e,e,Ei,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(tt("Skeleton: No bone found with UUID:",r),o=new $n),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Us=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fo=new ot,Xp=new ot,oc=[],qp=new ci,gx=new ot,Aa=new rn,Ea=new Jn,za=class extends rn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),qp.copy(e.boundingBox).applyMatrix4(fo),this.boundingBox.union(qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),Ea.copy(e.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),e.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),Xp.multiplyMatrices(n,fo),Aa.matrixWorld=Xp,Aa.raycast(e,oc);for(let o=0,a=oc.length;o<a;o++){let l=oc[o];l.instanceId=r,l.object=this,t.push(l)}oc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(s*this.count),s,this.count,jc,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new Jn,xx=new Qe(.5,.5),ac=new q,ar=class{constructor(e=new Gi,t=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],_=r[9],m=r[10],x=r[11],M=r[12],T=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,p-u,x-g,S-M).normalize(),s[1].setComponents(c+o,p+u,x+g,S+M).normalize(),s[2].setComponents(c+a,p+f,x+_,S+T).normalize(),s[3].setComponents(c-a,p-f,x-_,S-T).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,p-h,x-m,S-b).normalize();else if(s[4].setComponents(c-l,p-h,x-m,S-b).normalize(),t===bi)s[5].setComponents(c+l,p+h,x+m,S+b).normalize();else if(t===vo)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=xx.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ac.x=s.normal.x>0?e.max.x:e.min.x,ac.y=s.normal.y>0?e.max.y:e.min.y,ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yp=new ot,Ec=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ar),n[s].setFromProjectionMatrix(Yp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ar),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Co=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rc=new q,Cc=new q,Zp=new ot,Ra=new Br,lc=new Jn,Gh=new q,Kp=new q,kr=class extends Qt{constructor(e=new Bn,t=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Rc.fromBufferAttribute(t,s-1),Cc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new Dt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;Zp.copy(s).invert(),Ra.copy(e.ray).applyMatrix4(Zp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let x=u.getX(_),M=u.getX(_+1),T=cc(this,e,Ra,l,x,M,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(p),x=cc(this,e,Ra,l,_,m,g-1);x&&t.push(x)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let x=cc(this,e,Ra,l,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=cc(this,e,Ra,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Rc.fromBufferAttribute(a,s),Cc.fromBufferAttribute(a,r),t.distanceSqToSegment(Rc,Cc,Gh,Kp)>n)return;Gh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gh);if(!(c<e.near||c>e.far))return{distance:c,point:Kp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jp=new q,$p=new q,Ga=class extends kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jp.fromBufferAttribute(t,s),$p.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jp.distanceTo($p);e.setAttribute("lineDistance",new Dt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Io=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jp=new ot,jh=new Br,uc=new Jn,hc=new q,Ha=class extends Qt{constructor(e=new Bn,t=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;jp.copy(s).invert(),jh.copy(e.ray).applyMatrix4(jp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,_=p;g<_;g++){let m=c.getX(g);hc.fromBufferAttribute(f,m),Qp(hc,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,_=p;g<_;g++)hc.fromBufferAttribute(f,g),Qp(hc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qp(i,e,t,n,s,r,o){let a=jh.distanceSqToPoint(i);if(a<t){let l=new q;jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wa=class extends _n{constructor(e=[],t=Ws,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Fs=class extends _n{constructor(e,t,n=Hi,s,r,o,a=Gt,l=Gt,c,u=ns,f=1){if(u!==ns&&u!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xa=class extends Fs{constructor(e,t=Hi,n=Ws,s,r,o=Gt,a=Gt,l,c=ns){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qa=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Po=class i extends Bn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2));function g(_,m,x,M,T,b,S,y,d,v,A){let I=b/d,L=S/v,U=b/2,C=S/2,D=y/2,F=d+1,O=v+1,H=0,B=0,G=new q;for(let Z=0;Z<O;Z++){let ce=Z*L-C;for(let he=0;he<F;he++){let ye=he*I-U;G[_]=ye*M,G[m]=ce*T,G[x]=D,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[x]=y>0?1:-1,u.push(G.x,G.y,G.z),f.push(he/d),f.push(1-Z/v),H+=1}}for(let Z=0;Z<v;Z++)for(let ce=0;ce<d;ce++){let he=h+ce+F*Z,ye=h+ce+F*(Z+1),Y=h+(ce+1)+F*(Z+1),ge=h+(ce+1)+F*Z;l.push(he,ye,ge),l.push(ye,Y,ge),B+=6}a.addGroup(p,B,A),p+=B,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(o-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Qe:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],a=new q,l=new ot;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(pt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends Ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Qe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ic=class extends Ya{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ff(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,s(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var em=new q,tm=new q,Vh=new Ff,Hh=new Ff,Wh=new Ff,lr=class extends Ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(tm.subVectors(s[0],s[1]).add(s[0]),c=tm);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(em.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=em),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Vh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,_,m),Hh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,_,m),Wh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Hh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Wh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Vh.calc(l),Hh.calc(l),Wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nm(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function _x(i,e){let t=1-i;return t*t*e}function yx(i,e){return 2*(1-i)*i*e}function vx(i,e){return i*i*e}function La(i,e,t,n){return _x(i,e)+yx(i,t)+vx(i,n)}function Mx(i,e){let t=1-i;return t*t*t*e}function Sx(i,e){let t=1-i;return 3*t*t*i*e}function bx(i,e){return 3*(1-i)*i*i*e}function wx(i,e){return i*i*i*e}function Na(i,e,t,n,s){return Mx(i,e)+Sx(i,t)+bx(i,n)+wx(i,s)}var Pc=class extends Ai{constructor(e=new Qe,t=new Qe,n=new Qe,s=new Qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Qe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Na(e,s.x,r.x,o.x,a.x),Na(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends Ai{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Na(e,s.x,r.x,o.x,a.x),Na(e,s.y,r.y,o.y,a.y),Na(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends Ai{constructor(e=new Qe,t=new Qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Qe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dc=class extends Ai{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends Ai{constructor(e=new Qe,t=new Qe,n=new Qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Qe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(La(e,s.x,r.x,o.x),La(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Ai{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(La(e,s.x,r.x,o.x),La(e,s.y,r.y,o.y),La(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Qe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(nm(a,l.x,c.x,u.x,f.x),nm(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Qe().fromArray(s))}return this}},Tx=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:lr,CubicBezierCurve:Pc,CubicBezierCurve3:Lc,EllipseCurve:Ya,LineCurve:Nc,LineCurve3:Dc,QuadraticBezierCurve:Uc,QuadraticBezierCurve3:Za,SplineCurve:Fc});var zr=class i extends Bn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,p=[],g=[],_=[],m=[];for(let x=0;x<u;x++){let M=x*h-o;for(let T=0;T<c;T++){let b=T*f-r;g.push(b,-M,0),_.push(0,0,1),m.push(T/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let T=M+c*x,b=M+c*(x+1),S=M+1+c*(x+1),y=M+1+c*x;p.push(T,b,y),p.push(b,S,y)}this.setIndex(p),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gr=class i extends Bn{constructor(e=new Za(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new Qe,u=new q,f=[],h=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(p,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),M(),x()}function m(T){u=e.getPointAt(T/t,u);let b=o.normals[T],S=o.binormals[T];for(let y=0;y<=s;y++){let d=y/s*Math.PI*2,v=Math.sin(d),A=-Math.cos(d);l.x=A*b.x+v*S.x,l.y=A*b.y+v*S.y,l.z=A*b.z+v*S.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let T=1;T<=t;T++)for(let b=1;b<=s;b++){let S=(s+1)*(T-1)+(b-1),y=(s+1)*T+(b-1),d=(s+1)*T+b,v=(s+1)*(T-1)+b;g.push(S,y,v),g.push(y,d,v)}}function M(){for(let T=0;T<=t;T++)for(let b=0;b<=s;b++)c.x=T/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Tx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ka=class extends kn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new it(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(im(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(im(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Zr(i[t]);for(let s in n)e[s]=n[s]}return e}function im(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ax(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Of(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Jm={clone:Zr,merge:Ln},Ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rs=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ex,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=Ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oc=class extends rs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends Vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bc=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Cx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Ix(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zc=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,a=2*t-n;break;case $h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=e,l=2*n-t;break;case $h:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,x=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,T=(-1-p)*m+(1.5+p)*_+.5*g,b=p*m-p*_;for(let S=0;S!==a;++S)r[S]=x*o[u+S]+M*o[c+S]+T*o[l+S]+b*o[f+S];return r}},Gc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Vc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hc=class extends os{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let h=a*2,p=e-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],x=p*h+g*2,M=f[x],T=f[x+1],b=e*h+g*2,S=u[b],y=u[b+1],d=Lx(n,t,M,S,s);r[g]=$m(d,_,T,y,m)}return r}};function $m(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Px(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Lx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$m(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Px(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ca(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case mc:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ca(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ca(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ug(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[h+g]||_!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Fr;var Os=class extends jn{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ur;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var Bs=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Bs.prototype.ValueTypeName="number";var Wc=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ks=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends jn{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ur;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};cr.prototype.ValueTypeName="vector";var $a=class{constructor(e="",t=-1,n=[],s=Fm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Dx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Cx(l);l=sm(l,1,u),c=sm(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Bs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Nx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bs;case"vector":case"vector2":case"vector3":case"vector4":return cr;case"color":return Ja;case"quaternion":return ks;case"bool":case"boolean":return Os;case"string":return zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Dx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Nx(i.type);if(i.times===void 0){let n=[],s=[];Ix(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ca(i.settings)&&(t.settings={inTangents:rr(i.settings.inTangents,Float32Array),outTangents:rr(i.settings.outTangents,Float32Array)}),t}var ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(am(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!am(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function am(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jm=new Xc,as=class{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns={},Qh=class extends Error{constructor(e,t){super(e),this.response=t}},Lo=class extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ts.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ns[e]!==void 0){Ns[e].push({onLoad:t,onProgress:n,onError:s});return}Ns[e]=[],Ns[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ns[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,_=0,m=new ReadableStream({start(x){M();function M(){f.read().then(({done:T,value:b})=>{if(T)x.close();else{_+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let y=0,d=u.length;y<d;y++){let v=u[y];v.onProgress&&v.onProgress(S)}x.enqueue(b),M()}},T=>{x.error(T)})}}});return new Response(m)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{ts.add(`file:${e}`,c);let u=Ns[e];delete Ns[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ns[e];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var po=new WeakMap,qc=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=po.get(o);f===void 0&&(f=[],po.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Mo("img");function l(){u(),t&&t(this);let f=po.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}po.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),ts.remove(`image:${e}`);let h=po.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(f)}po.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ja=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new _n,o=new qc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vr=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qa=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xh=new ot,lm=new q,cm=new q,No=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(lm),cm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=new q,dc=new Zt,es=new q,el=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,dc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,es.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fc,dc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,es.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sr=new q,um=new Qe,hm=new Qe,Mn=class extends el{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,um,hm),t.subVectors(hm,um)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ef=class extends No{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},tl=class extends Vr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tf=class extends No{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Hr=class extends Vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gs=class extends el{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nf=class extends No{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new nf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qh=new WeakMap,nl=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{qh.has(o)===!0?(s&&s(qh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ts.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),qh.set(l,c),ts.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mo=-90,go=1,Do=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(mo,go,e,t);s.layers=this.layers,this.add(s);let r=new Mn(mo,go,e,t);r.layers=this.layers,this.add(r);let o=new Mn(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new Mn(mo,go,e,t);a.layers=this.layers,this.add(a);let l=new Mn(mo,go,e,t);l.layers=this.layers,this.add(l);let c=new Mn(mo,go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bf="\\[\\]\\.:\\/",Ux=new RegExp("["+Bf+"]","g"),kf="[^"+Bf+"]",Fx="[^"+Bf.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",kf),Bx=/(WCOD+)?/.source.replace("WCOD",Fx),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),Gx=new RegExp("^"+Ox+Bx+kx+zx+"$"),Vx=["material","materials","bones","map"],pc=["__proto__","constructor","prototype"],sf=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(e){let t=Gx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pc.includes(n)||pc.includes(t.objectIndex)||pc.includes(s)||pc.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=sf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);var rf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zf(i,e,t,n){let s=Hx(n);switch(t){case Tf:return i*e;case jc:return i*e/s.components*s.byteLength;case Qc:return i*e/s.components*s.byteLength;case hr:return i*e*2/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case Af:return i*e*3/s.components*s.byteLength;case Ei:return i*e*4/s.components*s.byteLength;case tu:return i*e*4/s.components*s.byteLength;case ol:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:case ru:return Math.max(i,16)*Math.max(e,8)/4;case nu:case su:return Math.max(i,8)*Math.max(e,8)/2;case ou:case au:case cu:case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lu:case ul:case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Au:case Eu:case Ru:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cu:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hl:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hx(i){switch(i){case Qn:case Mf:return{byteLength:1,components:1};case Bo:case Sf:case Wi:return{byteLength:2,components:1};case Jc:case $c:return{byteLength:2,components:4};case Hi:case Kc:case Gn:return{byteLength:4,components:1};case bf:case wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function v0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xx(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let g=1;g<h.length;g++){let _=h[p],m=h[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,h[p]=m)}h.length=p+1;for(let g=0,_=h.length;g<_;g++){let m=h[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e_=`#ifdef USE_BATCHING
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
#endif`,t_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r_=`#ifdef USE_IRIDESCENCE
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
#endif`,o_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m_=`#define PI 3.141592653589793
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
} // validated`,g_=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",S_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O_=`#ifdef USE_ANISOTROPY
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,H_=`uniform sampler2D dfgLUT;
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
}`,W_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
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
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,l1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform float backgroundBlurriness;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`uniform float scale;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,hy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,dy=`#define PHONG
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
}`,py=`#define PHONG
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
}`,my=`#define STANDARD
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
}`,gy=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,_y=`#define TOON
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
}`,yy=`uniform float size;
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
}`,vy=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,by=`uniform float rotation;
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
}`,wy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:qx,alphahash_pars_fragment:Yx,alphamap_fragment:Zx,alphamap_pars_fragment:Kx,alphatest_fragment:Jx,alphatest_pars_fragment:$x,aomap_fragment:jx,aomap_pars_fragment:Qx,batching_pars_vertex:e_,batching_vertex:t_,begin_vertex:n_,beginnormal_vertex:i_,bsdfs:s_,iridescence_fragment:r_,bumpmap_pars_fragment:o_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:l_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:u_,color_fragment:h_,color_pars_fragment:f_,color_pars_vertex:d_,color_vertex:p_,common:m_,defaultnormal_vertex:g_,displacementmap_pars_vertex:x_,displacementmap_vertex:__,emissivemap_fragment:y_,emissivemap_pars_fragment:v_,colorspace_fragment:M_,colorspace_pars_fragment:S_,envmap_fragment:b_,envmap_common_pars_fragment:w_,envmap_pars_fragment:T_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:O_,envmap_vertex:E_,fog_vertex:R_,fog_pars_vertex:C_,fog_fragment:I_,fog_pars_fragment:P_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:N_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:F_,lights_toon_fragment:B_,lights_toon_pars_fragment:k_,lights_phong_fragment:z_,lights_phong_pars_fragment:G_,lights_physical_fragment:V_,lights_physical_pars_fragment:H_,lights_fragment_begin:W_,lights_fragment_maps:X_,lights_fragment_end:q_,lightprobes_pars_fragment:Y_,logdepthbuf_fragment:Z_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:$_,map_fragment:j_,map_pars_fragment:Q_,map_particle_fragment:e1,map_particle_pars_fragment:t1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:a1,morphtarget_vertex:l1,normal_fragment_begin:c1,normal_fragment_maps:u1,normal_pars_fragment:h1,normal_pars_vertex:f1,normal_vertex:d1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:_1,opaque_fragment:y1,packing:v1,premultiplied_alpha_fragment:M1,project_vertex:S1,dithering_fragment:b1,dithering_pars_fragment:w1,roughnessmap_fragment:T1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:R1,shadowmap_vertex:C1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:L1,skinning_vertex:N1,skinnormal_vertex:D1,specularmap_fragment:U1,specularmap_pars_fragment:F1,tonemapping_fragment:O1,tonemapping_pars_fragment:B1,transmission_fragment:k1,transmission_pars_fragment:z1,uv_pars_fragment:G1,uv_pars_vertex:V1,uv_vertex:H1,worldpos_vertex:W1,background_vert:X1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:K1,cube_frag:J1,depth_vert:$1,depth_frag:j1,distance_vert:Q1,distance_frag:ey,equirect_vert:ty,equirect_frag:ny,linedashed_vert:iy,linedashed_frag:sy,meshbasic_vert:ry,meshbasic_frag:oy,meshlambert_vert:ay,meshlambert_frag:ly,meshmatcap_vert:cy,meshmatcap_frag:uy,meshnormal_vert:hy,meshnormal_frag:fy,meshphong_vert:dy,meshphong_frag:py,meshphysical_vert:my,meshphysical_frag:gy,meshtoon_vert:xy,meshtoon_frag:_y,points_vert:yy,points_frag:vy,shadow_vert:My,shadow_frag:Sy,sprite_vert:by,sprite_frag:wy},gl=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Po(5,5,5),r=new rs({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Xr});r.uniforms.tEquirect.value=t;let o=new rn(s,r),a=t.minFilter;return t.minFilter===us&&(t.minFilter=dn),new Do(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Do(1,10,null),this._boxMesh=new rn(new Po(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ws||e.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bu(i,e,t){return new gl(i,{minFilter:us,generateMipmaps:e,type:Wi,colorSpace:On,depthBuffer:t})}function Go(i,e,t){return new rs({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Sn,blending:Xr,depthTest:!1,depthWrite:!1})}function Qm(i){return Go(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function e0(i){return Go(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ty=256,t0=256,Ay=512,Hf=class{constructor(e){this._cubeMapGenerator=new Ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dl(6/r),16),Ty),a=Math.min(2*o,t0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bu(o,!1,!1),n.texture.minFilter=dn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ey());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ws||e.mapping===ur?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dl(s),t0),Ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ey(){return Go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ps={basic:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Ln([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Ln([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new it(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Ln([He.points,He.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Ln([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Ln([He.common,He.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Ln([He.sprite,He.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Ln([He.common,He.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Ln([He.lights,He.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};ps.physical={uniforms:Ln([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Uu={r:0,b:0,g:0},Ry=new ot,M0=new ut;M0.set(-1,0,0,0,1,0,0,0,1);function Cy(i,e,t,n,s,r){let o=new it(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,g=null;function _(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let d=y.mapping;(d===Ws||d===ur||d===il||d===sl)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(S):y=e.get(y)}return y}function m(S){let y=S.background,d=p.get(S);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(S,d));let v=S.backgroundBlurriness;if(d.texture!==y||d.version!==y.pmremVersion||d.blurriness!==v){let A=y.image;if(!(A&&(y.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new Hf(i)),d.renderTarget=g.fromTexture(y,v,d.renderTarget),d.texture!==y&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),y.addEventListener("dispose",d.onTextureDispose),d.texture=y),d.version=y.pmremVersion,d.blurriness=v}return d.renderTarget.texture}function x(S){let y=!1,d=_(S);d===null?T(o,a):d&&d.isColor&&(T(d,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,y){let d=_(y);d&&d.isCubeTexture?(c===void 0&&(c=new rn(new Po(1,1,1),new rs({name:"BackgroundCubeMaterial",uniforms:Zr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(y.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(M0),c.material.toneMapped=xt.getTransfer(d.colorSpace)!==Pt,(u!==d||f!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new rn(new zr(2,2),new rs({name:"BackgroundMaterial",uniforms:Zr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(d.colorSpace)!==Pt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||f!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,y){S.getRGB(Uu,Of(i)),t.buffers.color.setClear(Uu.r,Uu.g,Uu.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),a=y,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,T(o,a)},render:x,addToRenderList:M,dispose:b}}function Iy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,U,C,D,F){let O=!1,H=f(L,D,C,U);r!==H&&(r=H,c(r.object)),O=p(L,D,C,F),O&&g(L,D,C,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(L,U,C,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,U,C,D){let F=D.wireframe===!0,O=n[U.id];O===void 0&&(O={},n[U.id]=O);let H=L.isInstancedMesh===!0?L.id:0,B=O[H];B===void 0&&(B={},O[H]=B);let G=B[C.id];G===void 0&&(G={},B[C.id]=G);let Z=G[F];return Z===void 0&&(Z=h(l()),G[F]=Z),Z}function h(L){let U=[],C=[],D=[];for(let F=0;F<t;F++)U[F]=0,C[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:D,object:L,attributes:{},index:null}}function p(L,U,C,D){let F=r.attributes,O=U.attributes,H=0,B=C.getAttributes();for(let G in B)if(B[G].location>=0){let ce=F[G],he=O[G];if(he===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(L,U,C,D){let F={},O=U.attributes,H=0,B=C.getAttributes();for(let G in B)if(B[G].location>=0){let ce=O[G];ce===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),F[G]=he,H++}r.attributes=F,r.attributesNum=H,r.index=D}function _(){let L=r.newAttributes;for(let U=0,C=L.length;U<C;U++)L[U]=0}function m(L){x(L,0)}function x(L,U){let C=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;C[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),F[L]!==U&&(i.vertexAttribDivisor(L,U),F[L]=U)}function M(){let L=r.newAttributes,U=r.enabledAttributes;for(let C=0,D=U.length;C<D;C++)U[C]!==L[C]&&(i.disableVertexAttribArray(C),U[C]=0)}function T(L,U,C,D,F,O,H){H===!0?i.vertexAttribIPointer(L,U,C,F,O):i.vertexAttribPointer(L,U,C,D,F,O)}function b(L,U,C,D){_();let F=D.attributes,O=C.getAttributes(),H=U.defaultAttributeValues;for(let B in O){let G=O[B];if(G.location>=0){let Z=F[B];if(Z===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let ce=Z.normalized,he=Z.itemSize,ye=e.get(Z);if(ye===void 0)continue;let Y=ye.buffer,ge=ye.type,de=ye.bytesPerElement,Ee=ge===i.INT||ge===i.UNSIGNED_INT||Z.gpuType===Kc;if(Z.isInterleavedBufferAttribute){let z=Z.data,re=z.isInterleavedBuffer===!0?z.stride:z.itemSize,Q=Z.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)x(G.location+W,z.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let W=0;W<G.locationSize;W++)m(G.location+W);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let W=0;W<G.locationSize;W++)T(G.location+W,he/G.locationSize,ge,ce,re*de,(Q+he/G.locationSize*W)*de,Ee)}else{if(Z.isInstancedBufferAttribute){for(let z=0;z<G.locationSize;z++)x(G.location+z,Z.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let z=0;z<G.locationSize;z++)m(G.location+z);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let z=0;z<G.locationSize;z++)T(G.location+z,he/G.locationSize,ge,ce,he*de,he/G.locationSize*z*de,Ee)}}else if(H!==void 0){let ce=H[B];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(G.location,ce);break;case 3:i.vertexAttrib3fv(G.location,ce);break;case 4:i.vertexAttrib4fv(G.location,ce);break;default:i.vertexAttrib1fv(G.location,ce)}}}}M()}function S(){A();for(let L in n){let U=n[L];for(let C in U){let D=U[C];for(let F in D){let O=D[F];for(let H in O)u(O[H].object),delete O[H];delete D[F]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let C in U){let D=U[C];for(let F in D){let O=D[F];for(let H in O)u(O[H].object),delete O[H];delete D[F]}}delete n[L.id]}function d(L){for(let U in n){let C=n[U];for(let D in C){let F=C[D];if(F[L.id]===void 0)continue;let O=F[L.id];for(let H in O)u(O[H].object),delete O[H];delete F[L.id]}}}function v(L){for(let U in n){let C=n[U],D=L.isInstancedMesh===!0?L.id:0,F=C[D];if(F!==void 0){for(let O in F){let H=F[O];for(let B in H)u(H[B].object),delete H[B];delete F[O]}delete C[D],Object.keys(C).length===0&&delete n[U]}}}function A(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Py(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ly(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Ei&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let v=d===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Qn&&d!==Gn&&!v&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:b,maxSamples:S,samples:y}}function Ny(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Gi,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,T=M*4,b=x.clippingState||null;l.value=b,b=u(g,h,T,p);for(let S=0;S!==T;++S)b[S]=t[S];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let x=p+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,b=p;T!==_;++T,b+=4)o.copy(f[T]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var n0=256,Dy=3,Uy=20,S0=256,b0=16,Fy=3,Oy=new q,By=new it,ku=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Oy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(By));let m=new Do(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(n0,dl(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===ur?this._setSize(e.image.length===0?n0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bu(e,!1,!1),n=Math.log2(e)-Dy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ky(),this._integrationMaterial=zy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/b0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(S0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ky(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function zy(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function Gy(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uy}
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
	`)}function Vy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===il||p===sl)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new gl(g.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===il||p===sl,_=p===Ws||p===ur;if(g||_){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new ku(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new ku(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===il?h.mapping=Ws:p===sl&&(h.mapping=ur),h}function l(h){let p=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Hy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wi("WebGLRenderer: "+n+" extension not supported."),s}}}function Wy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,T=m.count>=65535?To:Ti,b=new T(Math.ceil(M/3)*6,1),S=b.array;if(_!==null){let d=_.array;x=_.version;for(let v=0,A=0;v<M;v+=3){let I=d[v+0],L=d[v+1],U=d[v+2];S[A++]=I,S[A++]=L,S[A++]=L,S[A++]=U,S[A++]=U,S[A++]=I}}else{x=m.version;for(let d=0,v=0;d<M;d+=3){let A=d+0,I=d+1,L=d+2;S[v++]=A,S[v++]=I,S[v++]=I,S[v++]=L,S[v++]=L,S[v++]=A}}b.version=x;let y=r.get(g);y&&e.remove(y),r.set(g,b)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Xy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yy(i,e,t){let n=new WeakMap,s=new Et;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let b=a.attributes.position.count*T,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*S*4*f),d=new Fa(y,b,S,f);d.type=Gn,d.needsUpdate=!0;let v=T*4;for(let I=0;I<f;I++){let L=m[I],U=x[I],C=M[I],D=b*S*4*I;for(let F=0;F<L.count;F++){let O=F*v;p===!0&&(s.fromBufferAttribute(L,F),y[D+O+0]=s.x,y[D+O+1]=s.y,y[D+O+2]=s.z,y[D+O+3]=0),g===!0&&(s.fromBufferAttribute(U,F),y[D+O+4]=s.x,y[D+O+5]=s.y,y[D+O+6]=s.z,y[D+O+7]=0),_===!0&&(s.fromBufferAttribute(C,F),y[D+O+8]=s.x,y[D+O+9]=s.y,y[D+O+10]=s.z,y[D+O+11]=C.itemSize===4?s.w:1)}}h={count:f,texture:d,size:new Qe(b,S)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Zy(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ky={[df]:"LINEAR_TONE_MAPPING",[pf]:"REINHARD_TONE_MAPPING",[mf]:"CINEON_TONE_MAPPING",[gf]:"ACES_FILMIC_TONE_MAPPING",[_f]:"AGX_TONE_MAPPING",[yf]:"NEUTRAL_TONE_MAPPING",[xf]:"CUSTOM_TONE_MAPPING"};function Jy(i,e,t,n,s,r){let o=new li(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Bn;u.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let f=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new rn(u,f),p=new Gs(-1,1,1,-1,0,1),g=null,_=null,m=!1,x,M=null,T=[],b=!1,S=performance.now();this.setSize=function(y,d){o.setSize(y,d),a!==null&&a.setSize(y,d),l!==null&&l.setSize(y,d);for(let v=0;v<T.length;v++){let A=T[v];A.setSize&&A.setSize(y,d)}},this.setEffects=function(y){T=y,b=T.length>0&&T[0].isRenderPass===!0;let d=o.width,v=o.height;T.length>0&&a===null&&(a=new li(d,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new li(d,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&T.some(I=>I.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Fs(d,v),r===!0&&(c.format=hs,c.type=Yr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let I=0;I<T.length;I++){let L=T[I];L.setSize&&L.setSize(d,v),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,d){if(m||y.toneMapping===cs&&T.length===0)return!1;if(M=d,d!==null){let v=d.width,A=d.height;(o.width!==v||o.height!==A)&&this.setSize(v,A)}return b===!1&&y.setRenderTarget(o),x=y.toneMapping,y.toneMapping=cs,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=x,m=!0;let d=performance.now(),v=(d-S)/1e3;S=d;let A=o,I=a;for(let L=0;L<T.length;L++){let U=T[L];U.enabled!==!1&&(U.render(y,I,A,v),U.needsSwap!==!1&&(A=I,I=I===a?l:a))}if(g!==y.outputColorSpace||_!==y.toneMapping){g=y.outputColorSpace,_=y.toneMapping,f.defines={},xt.getTransfer(g)===Pt&&(f.defines.SRGB_TRANSFER="");let L=Ky[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,y.setRenderTarget(M),y.render(h,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var w0=new _n,T0=new Fs(1,1),A0=new Xa(1),E0=new Fa,R0=new Ac,C0=new Wa,i0=[],s0=[],r0=new Float32Array(16),o0=new Float32Array(9),a0=new Float32Array(4);function Vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=i0[s];if(r===void 0&&(r=new Float32Array(s),i0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gu(i,e){let t=s0[e];t===void 0&&(t=new Int32Array(e),s0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;a0.set(n),i.uniformMatrix2fv(this.addr,!1,a0),mn(t,n)}}function nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;o0.set(n),i.uniformMatrix3fv(this.addr,!1,o0),mn(t,n)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),mn(t,n)}}function sv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function Vu(i){return i.version===0&&(i.compareFunction=If,i.needsUpdate=!0),i}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vu(T0):r=w0,t.setTexture2D(e||r,s)}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||R0,s)}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vu(A0):r=C0,t.setTextureCube(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||E0,s)}function gv(i){switch(i){case 5126:return $y;case 35664:return jy;case 35665:return Qy;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(i,e){i.uniform1fv(this.addr,e)}function _v(i,e){let t=Vo(e,this.size,2);i.uniform2fv(this.addr,t)}function yv(i,e){let t=Vo(e,this.size,3);i.uniform3fv(this.addr,t)}function vv(i,e){let t=Vo(e,this.size,4);i.uniform4fv(this.addr,t)}function Mv(i,e){let t=Vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sv(i,e){let t=Vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bv(i,e){let t=Vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wv(i,e){i.uniform1iv(this.addr,e)}function Tv(i,e){i.uniform2iv(this.addr,e)}function Av(i,e){i.uniform3iv(this.addr,e)}function Ev(i,e){i.uniform4iv(this.addr,e)}function Rv(i,e){i.uniform1uiv(this.addr,e)}function Cv(i,e){i.uniform2uiv(this.addr,e)}function Iv(i,e){i.uniform3uiv(this.addr,e)}function Pv(i,e){i.uniform4uiv(this.addr,e)}function Lv(i,e,t){let n=this.cache,s=e.length,r=Gu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Vu(T0):o=w0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Nv(i,e,t){let n=this.cache,s=e.length,r=Gu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||R0,r[o])}function Dv(i,e,t){let n=this.cache,s=e.length,r=Gu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Vu(A0):o=C0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Uv(i,e,t){let n=this.cache,s=e.length,r=Gu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||E0,r[o])}function Fv(i){switch(i){case 5126:return xv;case 35664:return _v;case 35665:return yv;case 35666:return vv;case 35674:return Mv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Rv;case 36294:return Cv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Uv}}var Wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},Xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}},qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gf=/(\w+)(\])?(\[|\.)?/g;function l0(i,e){i.seq.push(e),i.map[e.id]=e}function Ov(i,e,t){let n=i.name,s=n.length;for(Gf.lastIndex=0;;){let r=Gf.exec(n),o=Gf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){l0(t,c===void 0?new Wf(a,i,e):new Xf(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new qf(a),l0(t,f)),t=f}}}var zo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ov(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function c0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bv=37297,kv=0;function zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var u0=new ut;function Gv(i){xt._getMatrix(u0,xt.workingColorSpace,i);let e=`mat3( ${u0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Da:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function h0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(e),a)}else return r}function Vv(i,e){let t=Gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hv={[df]:"Linear",[pf]:"Reinhard",[mf]:"Cineon",[gf]:"ACESFilmic",[_f]:"AgX",[yf]:"Neutral",[xf]:"Custom"};function Wv(i,e){let t=Hv[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fu=new q;function Xv(){xt.getLuminanceCoefficients(Fu);let i=Fu.x.toFixed(4),e=Fu.y.toFixed(4),t=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function Yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ml(i){return i!==""}function f0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function d0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yf(i){return i.replace(Kv,Jv)}function Jv(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yf(t)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p0(i){return i.replace($v,jv)}function jv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function m0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qv={[Wr]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function eM(i){return Qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[ur]:"ENVMAP_MODE_REFRACTION"};function nM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iM={[ff]:"ENVMAP_BLENDING_MULTIPLY",[Nm]:"ENVMAP_BLENDING_MIX",[Dm]:"ENVMAP_BLENDING_ADD"};function sM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iM[i.combine]||"ENVMAP_BLENDING_NONE"}function rM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=eM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nM(t),f=sM(t),h=qv(t),p=Yv(r),g=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ml).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ml).join(`
`),m.length>0&&(m+=`
`)):(_=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),m=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?mt.tonemapping_pars_fragment:"",t.toneMapping!==cs?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Vv("linearToOutputTexel",t.outputColorSpace),Xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ml).join(`
`)),o=Yf(o),o=f0(o,t),o=d0(o,t),a=Yf(a),a=f0(a,t),a=d0(a,t),o=p0(o),a=p0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+_+o,T=x+m+a,b=c0(s,s.VERTEX_SHADER,M),S=c0(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(S)||"",D=L.trim(),F=U.trim(),O=C.trim(),H=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,S);else{let G=h0(s,b,"vertex"),Z=h0(s,S,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+G+`
`+Z)}else D!==""?tt("WebGLProgram: Program Info Log:",D):(F===""||O==="")&&(B=!1);B&&(I.diagnostics={runnable:H,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:O,prefix:m}})}s.deleteShader(b),s.deleteShader(S),d=new zo(s,g),v=Zv(s,g)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Bv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var oM=0,Zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kf(e),t.set(e,n)),n}},Kf=class{constructor(e){this.id=oM++,this.code=e,this.usedTimes=0}};function aM(i){return i===hr||i===ul||i===hl}function lM(i,e,t,n,s,r){let o=new Oa,a=new Zf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,v,A,I,L,U){let C=I.fog,D=L.geometry,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,H=e.get(d.envMap||F,O),B=h[d.type],G=n.precision;d.precision!==null&&(G=n.getMaxPrecision(d.precision),G!==d.precision&&tt("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ce=Z!==void 0?Z.length:0,he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let ye,Y,ge,de;if(B){let Le=ps[B];ye=Le.vertexShader,Y=Le.fragmentShader}else{ye=d.vertexShader,Y=d.fragmentShader;let Le=a.getVertexShaderStage(d),nt=a.getFragmentShaderStage(d);a.update(d,Le,nt),ge=Le.id,de=nt.id}let Ee=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),re=L.isInstancedMesh===!0,Q=L.isBatchedMesh===!0,W=!!d.map,oe=!!d.matcap,De=!!H,Be=De&&H.isPMREMTexture===!0,ke=!!d.aoMap,$e=!!d.lightMap,et=!!d.bumpMap&&d.wireframe===!1,ze=!!d.normalMap,rt=!!d.displacementMap,ee=!!d.emissiveMap,Se=!!d.metalnessMap,Ie=!!d.roughnessMap,Fe=d.anisotropy>0,N=d.clearcoat>0,be=d.diffuseRoughness>0,_e=d.dispersion>0,Ce=d.retroreflectivity>0,J=d.iridescence>0,fe=d.sheen>0,Re=d.transmission>0,Te=Fe&&!!d.anisotropyMap,R=N&&!!d.clearcoatMap,w=N&&!!d.clearcoatNormalMap,k=N&&!!d.clearcoatRoughnessMap,ue=be&&!!d.diffuseRoughnessMap,$=J&&!!d.iridescenceMap,xe=J&&!!d.iridescenceThicknessMap,ve=fe&&!!d.sheenColorMap,se=fe&&!!d.sheenRoughnessMap,j=!!d.specularMap,Me=!!d.specularColorMap,me=!!d.specularIntensityMap,P=Re&&!!d.transmissionMap,K=Re&&!!d.thicknessMap,le=!!d.gradientMap,pe=!!d.alphaMap,Ae=d.alphaTest>0,we=!!d.alphaHash,Pe=!!d.extensions,te=cs;d.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(te=i.toneMapping);let Xe=Be?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Oe={shaderID:B,shaderType:d.type,shaderName:d.name,vertexShader:ye,fragmentShader:Y,defines:d.defines,customVertexShaderID:ge,customFragmentShaderID:de,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:Q,batchingColor:Q&&L._colorsTexture!==null,instancing:re,instancingColor:re&&L.instanceColor!==null,instancingMorph:re&&L.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:W,matcap:oe,envMap:De,envMapMode:De&&H.mapping,envMapPMREM:Be,envMapMaxLod:Be?Xe.length-1:null,envMapSize:Be?Xe[0].width:null,aoMap:ke,lightMap:$e,bumpMap:et,normalMap:ze,displacementMap:rt,emissiveMap:ee,normalMapObjectSpace:ze&&d.normalMapType===Bm,normalMapTangentSpace:ze&&d.normalMapType===Lu,packedNormalMap:ze&&d.normalMapType===Lu&&aM(d.normalMap.format),metalnessMap:Se,roughnessMap:Ie,anisotropy:Fe,anisotropyMap:Te,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:be,diffuseRoughnessMap:ue,dispersion:_e,retroreflection:Ce,iridescence:J,iridescenceMap:$,iridescenceThicknessMap:xe,sheen:fe,sheenColorMap:ve,sheenRoughnessMap:se,specularMap:j,specularColorMap:Me,specularIntensityMap:me,transmission:Re,transmissionMap:P,thicknessMap:K,gradientMap:le,opaque:d.transparent===!1&&d.blending===Fo&&d.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ae,alphaHash:we,combine:d.combine,mapUv:W&&p(d.map.channel),aoMapUv:ke&&p(d.aoMap.channel),lightMapUv:$e&&p(d.lightMap.channel),bumpMapUv:et&&p(d.bumpMap.channel),normalMapUv:ze&&p(d.normalMap.channel),displacementMapUv:rt&&p(d.displacementMap.channel),emissiveMapUv:ee&&p(d.emissiveMap.channel),metalnessMapUv:Se&&p(d.metalnessMap.channel),roughnessMapUv:Ie&&p(d.roughnessMap.channel),anisotropyMapUv:Te&&p(d.anisotropyMap.channel),clearcoatMapUv:R&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(d.sheenRoughnessMap.channel),specularMapUv:j&&p(d.specularMap.channel),specularColorMapUv:Me&&p(d.specularColorMap.channel),specularIntensityMapUv:me&&p(d.specularIntensityMap.channel),transmissionMapUv:P&&p(d.transmissionMap.channel),thicknessMapUv:K&&p(d.thicknessMap.channel),alphaMapUv:pe&&p(d.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ze||Fe),vertexNormals:!!D.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(W||pe),fog:!!C,useFog:d.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||D.attributes.normal===void 0&&ze===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:z,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:he,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:W&&d.map.isVideoTexture===!0&&xt.getTransfer(d.map.colorSpace)===Pt,decodeVideoTextureEmissive:ee&&d.emissiveMap.isVideoTexture===!0&&xt.getTransfer(d.emissiveMap.colorSpace)===Pt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Pn,flipSided:d.side===Sn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Pe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&d.extensions.multiDraw===!0||Q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function _(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let A in d.defines)v.push(A),v.push(d.defines[A]);return d.isRawShaderMaterial===!1&&(m(v,d),x(v,d)),v.push(d.customProgramCacheKey),v.join()}function m(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function x(d,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function M(d){let v=h[d.type],A;if(v){let I=ps[v];A=Jm.clone(I.uniforms)}else A=d.uniforms;return A}function T(d,v){let A=u.get(v);return A!==void 0?++A.usedTimes:(A=new rM(i,v,d,s),c.push(A),u.set(v,A)),A}function b(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function S(d){a.remove(d)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:y}}function cM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function x0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,_,m,x){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:x},i[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=g,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=x),e++,M}function l(h,p,g,_,m,x,M){M.reversedDepth===!0&&(m=-m);let T=a(h,p,g,_,m,x);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(h,p,g,_,m,x){let M=a(h,p,g,_,m,x);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,p){t.length>1&&t.sort(h||uM),n.length>1&&n.sort(p||g0),s.length>1&&s.sort(p||g0)}function f(){for(let h=e,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function hM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new x0,i.set(n,[o])):s>=r.length?(o=new x0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new it};break;case"SpotLight":t={position:new q,direction:new q,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function dM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pM=0;function mM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gM(i){let e=new fM,t=dM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new ot,o=new ot;function a(c){let u=0,f=0,h=0,p=0,g=0,_=0,m=0,x=0,M=0,T=0,b=0,S=0,y=0,d=0,v=0,A=0;c.sort(mM);for(let L=0,U=c.length;L<U;L++){let C=c[L],D=C.color,F=C.intensity,O=C.distance,H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===hr?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=D.r*F,f+=D.g*F,h+=D.b*F;else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=H;let ce=G.getViewportCount();for(let he=0;he<ce;he++)n.sunShadowMatrix[_+he]=G.getMatrix(he),n.sunShadowCascade[_+he]=G._cascadeData[he];_+=ce,g++}n.sun[p]=B,p++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=B,m++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(D).multiplyScalar(F),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[M]=B;let G=C.shadow;if(C.map&&(n.spotLightMap[v]=C.map,v++,G.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[M]=G.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=H,d++}M++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(D).multiplyScalar(F),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=B,T++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[x]=Z,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=C.shadow.matrix,y++}n.point[x]=B,x++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(F),B.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[b]=B,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==b||I.numSunShadows!==g||I.numDirectionalShadows!==S||I.numPointShadows!==y||I.numSpotShadows!==d||I.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=x,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,I.sunLength=p,I.directionalLength=m,I.pointLength=x,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=b,I.numSunShadows=g,I.numDirectionalShadows=S,I.numPointShadows=y,I.numSpotShadows=d,I.numSpotMaps=v,n.version=pM++)}function l(c,u){let f=0,h=0,p=0,g=0,_=0,m=0,x=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let b=c[M];if(b.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(x),f++}else if(b.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),h++}else if(b.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),g++}else if(b.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function _0(i){let e=new gM(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _0(i),e.set(s,[a])):r>=o.length?(a=new _0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var _M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
}`,vM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],MM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],y0=new ot,pl=new q,Vf=new q;function SM(i,e,t){let n=new ar,s=new Qe,r=new Qe,o=new Et,a=new Bc,l=new kc,c={},u=t.maxTextureSize,f={[ls]:Sn,[Sn]:ls,[Pn]:Pn},h=new rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:_M,fragmentShader:yM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Bn;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rn(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let x=this.type;this.render=function(y,d,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===pm&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let A=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Xr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let C=x!==this.type;C&&d.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=y.length;D<F;D++){let O=y[D],H=O.shadow;if(H===void 0){tt("WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let B=H.getFrameExtents();s.multiply(B),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||C===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Uo){if(O.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new li(s.x,s.y,{format:hr,type:Wi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),H.map.texture.name=O.name+".shadowMap",H.map.depthTexture=new Fs(s.x,s.y,Gn),H.map.depthTexture.name=O.name+".shadowMapDepth",H.map.depthTexture.format=ns,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt}else O.isPointLight?(H.map=new gl(s.x),H.map.depthTexture=new Xa(s.x,Hi)):(H.map=new li(s.x,s.y),H.map.depthTexture=new Fs(s.x,s.y,Hi)),H.map.depthTexture.name=O.name+".shadowMap",H.map.depthTexture.format=ns,this.type===Wr?(H.map.depthTexture.compareFunction=G?Cf:Rf,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();O.isPointLight!==!0&&H.updateMatrices(O,v);let ce=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let he=0;he<Z;he++){let ye=H.getCamera(he);if(O.isPointLight){let Y=H.camera,ge=H.matrix,de=O.distance||Y.far;de!==Y.far&&(Y.far=de,Y.updateProjectionMatrix()),pl.setFromMatrixPosition(O.matrixWorld),Y.position.copy(pl),Vf.copy(Y.position),Vf.add(vM[he]),Y.up.copy(MM[he]),Y.lookAt(Vf),Y.updateMatrixWorld(),ge.makeTranslation(-pl.x,-pl.y,-pl.z),y0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(y0,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,he),i.clear();else{he===0&&(i.setRenderTarget(H.map),i.clear());let Y=H.getViewport(he);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}n=H.getFrustum(he),b(d,v,ye,O,ce,this.type)}H.isPointLightShadow!==!0&&this.type===Uo&&M(H,v),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(A,I,L)};function M(y,d){let v=e.update(_);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new li(s.x,s.y,{format:hr,type:Wi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(d,null,v,h,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(d,null,v,p,_,null)}function T(y,d,v,A){let I=null,L=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)I=L;else if(I=v.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let U=I.uuid,C=d.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let F=D[C];F===void 0&&(F=I.clone(),D[C]=F,d.addEventListener("dispose",S)),I=F}if(I.visible=d.visible,I.wireframe=d.wireframe,A===Uo?I.side=d.shadowSide!==null?d.shadowSide:d.side:I.side=d.shadowSide!==null?d.shadowSide:f[d.side],I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=v}return I}function b(y,d,v,A,I,L){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Uo)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let D=e.update(y),F=y.material;if(Array.isArray(F)){let O=D.groups;for(let H=0,B=O.length;H<B;H++){let G=O[H],Z=F[G.materialIndex];if(Z&&Z.visible){let ce=T(y,Z,A,L);y.onBeforeShadow(i,y,d,v,D,ce,G),i.renderBufferDirect(v,null,D,ce,y,G),y.onAfterShadow(i,y,d,v,D,ce,G)}}}else if(F.visible){let O=T(y,F,A,L);y.onBeforeShadow(i,y,d,v,D,O,null),i.renderBufferDirect(v,null,D,O,y,null),y.onAfterShadow(i,y,d,v,D,O,null)}}let C=y.children;for(let D=0,F=C.length;D<F;D++)b(C[D],d,v,A,I,L)}function S(y){y.target.removeEventListener("dispose",S);for(let v in c){let A=c[v],I=y.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function bM(i,e){function t(){let P=!1,K=new Et,le=null,pe=new Et(0,0,0,0);return{setMask:function(Ae){le!==Ae&&!P&&(i.colorMask(Ae,Ae,Ae,Ae),le=Ae)},setLocked:function(Ae){P=Ae},setClear:function(Ae,we,Pe,te,Xe){Xe===!0&&(Ae*=te,we*=te,Pe*=te),K.set(Ae,we,Pe,te),pe.equals(K)===!1&&(i.clearColor(Ae,we,Pe,te),pe.copy(K))},reset:function(){P=!1,le=null,pe.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,le=null,pe=null,Ae=null;return{setReversed:function(we){if(K!==we){let Pe=e.get("EXT_clip_control");we?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),K=we;let te=Ae;Ae=null,this.setClear(te)}},getReversed:function(){return K},setTest:function(we){we?z(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(we){le!==we&&!P&&(i.depthMask(we),le=we)},setFunc:function(we){if(K&&(we=Zm[we]),pe!==we){switch(we){case xc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case _o:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=we}},setLocked:function(we){P=we},setClear:function(we){Ae!==we&&(Ae=we,K&&(we=1-we),i.clearDepth(we))},reset:function(){P=!1,le=null,pe=null,Ae=null,K=!1}}}function s(){let P=!1,K=null,le=null,pe=null,Ae=null,we=null,Pe=null,te=null,Xe=null;return{setTest:function(Oe){P||(Oe?z(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Oe){K!==Oe&&!P&&(i.stencilMask(Oe),K=Oe)},setFunc:function(Oe,Le,nt){(le!==Oe||pe!==Le||Ae!==nt)&&(i.stencilFunc(Oe,Le,nt),le=Oe,pe=Le,Ae=nt)},setOp:function(Oe,Le,nt){(we!==Oe||Pe!==Le||te!==nt)&&(i.stencilOp(Oe,Le,nt),we=Oe,Pe=Le,te=nt)},setLocked:function(Oe){P=Oe},setClear:function(Oe){Xe!==Oe&&(i.clearStencil(Oe),Xe=Oe)},reset:function(){P=!1,K=null,le=null,pe=null,Ae=null,we=null,Pe=null,te=null,Xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],_=null,m=!1,x=null,M=null,T=null,b=null,S=null,y=null,d=null,v=new it(0,0,0),A=0,I=!1,L=null,U=null,C=null,D=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,B=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=B>=2);let Z=null,ce={},he=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Y=new Et().fromArray(he),ge=new Et().fromArray(ye);function de(P,K,le,pe){let Ae=new Uint8Array(4),we=i.createTexture();i.bindTexture(P,we),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<le;Pe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(K+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return we}let Ee={};Ee[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(_o),ze(!1),rt(of),z(i.CULL_FACE),$e(Xr);function z(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function re(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Q(P,K){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[P]===K?!1:(i.bindFramebuffer(P,K),h[P]=K,!0)}function W(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function oe(P,K){let le=g,pe=!1;if(P){le=p.get(K),le===void 0&&(le=[],p.set(K,le));let Ae=P.textures;if(le.length!==Ae.length||le[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Pe=Ae.length;we<Pe;we++)le[we]=i.COLOR_ATTACHMENT0+we;le.length=Ae.length,pe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,pe=!0);pe&&i.drawBuffers(le)}function De(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let Be={[qr]:i.FUNC_ADD,[gm]:i.FUNC_SUBTRACT,[xm]:i.FUNC_REVERSE_SUBTRACT};Be[_m]=i.MIN,Be[ym]=i.MAX;let ke={[vm]:i.ZERO,[Mm]:i.ONE,[Sm]:i.SRC_COLOR,[uf]:i.SRC_ALPHA,[Rm]:i.SRC_ALPHA_SATURATE,[Am]:i.DST_COLOR,[wm]:i.DST_ALPHA,[bm]:i.ONE_MINUS_SRC_COLOR,[hf]:i.ONE_MINUS_SRC_ALPHA,[Em]:i.ONE_MINUS_DST_COLOR,[Tm]:i.ONE_MINUS_DST_ALPHA,[Cm]:i.CONSTANT_COLOR,[Im]:i.ONE_MINUS_CONSTANT_COLOR,[Pm]:i.CONSTANT_ALPHA,[Lm]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(P,K,le,pe,Ae,we,Pe,te,Xe,Oe){if(P===Xr){m===!0&&(re(i.BLEND),m=!1);return}if(m===!1&&(z(i.BLEND),m=!0),P!==mm){if(P!==x||Oe!==I){if((M!==qr||S!==qr)&&(i.blendEquation(i.FUNC_ADD),M=qr,S=qr),Oe)switch(P){case Fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case af:i.blendFunc(i.ONE,i.ONE);break;case lf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",P);break}else switch(P){case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case af:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lf:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cf:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",P);break}T=null,b=null,y=null,d=null,v.set(0,0,0),A=0,x=P,I=Oe}return}Ae=Ae||K,we=we||le,Pe=Pe||pe,(K!==M||Ae!==S)&&(i.blendEquationSeparate(Be[K],Be[Ae]),M=K,S=Ae),(le!==T||pe!==b||we!==y||Pe!==d)&&(i.blendFuncSeparate(ke[le],ke[pe],ke[we],ke[Pe]),T=le,b=pe,y=we,d=Pe),(te.equals(v)===!1||Xe!==A)&&(i.blendColor(te.r,te.g,te.b,Xe),v.copy(te),A=Xe),x=P,I=!1}function et(P,K){P.side===Pn?re(i.CULL_FACE):z(i.CULL_FACE);let le=P.side===Sn;K&&(le=!le),ze(le),P.blending===Fo&&P.transparent===!1?$e(Xr):$e(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let pe=P.stencilWrite;a.setTest(pe),pe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Se(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function rt(P){P!==fm?(z(i.CULL_FACE),P!==U&&(P===of?i.cullFace(i.BACK):P===dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),U=P}function ee(P){P!==C&&(H&&i.lineWidth(P),C=P)}function Se(P,K,le){P?(z(i.POLYGON_OFFSET_FILL),(D!==K||F!==le)&&(D=K,F=le,o.getReversed()&&(K=-K,le=-le),i.polygonOffset(K,le))):re(i.POLYGON_OFFSET_FILL)}function Ie(P){P?z(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Fe(P){P===void 0&&(P=i.TEXTURE0+O-1),Z!==P&&(i.activeTexture(P),Z=P)}function N(P,K,le){le===void 0&&(Z===null?le=i.TEXTURE0+O-1:le=Z);let pe=ce[le];pe===void 0&&(pe={type:void 0,texture:void 0},ce[le]=pe),(pe.type!==P||pe.texture!==K)&&(Z!==le&&(i.activeTexture(le),Z=le),i.bindTexture(P,K||Ee[P]),pe.type=P,pe.texture=K)}function be(){let P=ce[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function J(){try{i.texSubImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function fe(){try{i.texSubImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function ue(){try{i.texImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function $(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function xe(P,K){f[P]!==K&&(i.pixelStorei(P,K),f[P]=K)}function ve(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function se(P){ge.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function j(P,K){let le=c.get(K);le===void 0&&(le=new WeakMap,c.set(K,le));let pe=le.get(P);pe===void 0&&(pe=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,pe,pe),le.set(P,pe))}function Me(P,K,le){let Ae=c.get(K).get(P);l[Ae]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,le),l[Ae]=le)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,ce={},h={},l={},p=new WeakMap,g=[],_=null,m=!1,x=null,M=null,T=null,b=null,S=null,y=null,d=null,v=new it(0,0,0),A=0,I=!1,L=null,U=null,C=null,D=null,F=null,Y.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:re,bindFramebuffer:Q,getBoundFramebuffer:W,drawBuffers:oe,useProgram:De,setBlending:$e,setMaterial:et,setFlipSided:ze,setCullFace:rt,setLineWidth:ee,setPolygonOffset:Se,setScissorTest:Ie,activeTexture:Fe,bindTexture:N,unbindTexture:be,compressedTexImage2D:_e,compressedTexImage3D:Ce,texImage2D:k,texImage3D:ue,pixelStorei:xe,getParameter:$,updateUBOMapping:j,uniformBlockBinding:Me,texStorage2D:R,texStorage3D:w,texSubImage2D:J,texSubImage3D:fe,compressedTexSubImage2D:Re,compressedTexSubImage3D:Te,scissor:ve,viewport:se,reset:me}}function wM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,f=new Set,h,p=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return m?new OffscreenCanvas(R,w):Mo("canvas")}function M(R,w,k){let ue=1,$=Te(R);if(($.width>k||$.height>k)&&(ue=k/Math.max($.width,$.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xe=Math.floor(ue*$.width),ve=Math.floor(ue*$.height);h===void 0&&(h=x(xe,ve));let se=w?x(xe,ve):h;return se.width=xe,se.height=ve,se.getContext("2d").drawImage(R,0,0,xe,ve),tt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+xe+"x"+ve+")."),se}else return"data"in R&&tt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function T(R){return R.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,w,k,ue,$,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;ue&&(ve=e.get("EXT_texture_norm16"),ve||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===i.RED&&(k===i.FLOAT&&(se=i.R32F),k===i.HALF_FLOAT&&(se=i.R16F),k===i.UNSIGNED_BYTE&&(se=i.R8),k===i.UNSIGNED_SHORT&&ve&&(se=ve.R16_EXT),k===i.SHORT&&ve&&(se=ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.R8UI),k===i.UNSIGNED_SHORT&&(se=i.R16UI),k===i.UNSIGNED_INT&&(se=i.R32UI),k===i.BYTE&&(se=i.R8I),k===i.SHORT&&(se=i.R16I),k===i.INT&&(se=i.R32I)),w===i.RG&&(k===i.FLOAT&&(se=i.RG32F),k===i.HALF_FLOAT&&(se=i.RG16F),k===i.UNSIGNED_BYTE&&(se=i.RG8),k===i.UNSIGNED_SHORT&&ve&&(se=ve.RG16_EXT),k===i.SHORT&&ve&&(se=ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.RG8UI),k===i.UNSIGNED_SHORT&&(se=i.RG16UI),k===i.UNSIGNED_INT&&(se=i.RG32UI),k===i.BYTE&&(se=i.RG8I),k===i.SHORT&&(se=i.RG16I),k===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.RGB8UI),k===i.UNSIGNED_SHORT&&(se=i.RGB16UI),k===i.UNSIGNED_INT&&(se=i.RGB32UI),k===i.BYTE&&(se=i.RGB8I),k===i.SHORT&&(se=i.RGB16I),k===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),k===i.UNSIGNED_INT&&(se=i.RGBA32UI),k===i.BYTE&&(se=i.RGBA8I),k===i.SHORT&&(se=i.RGBA16I),k===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_SHORT&&ve&&(se=ve.RGB16_EXT),k===i.SHORT&&ve&&(se=ve.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){let j=xe?Da:xt.getTransfer($);k===i.FLOAT&&(se=i.RGBA32F),k===i.HALF_FLOAT&&(se=i.RGBA16F),k===i.UNSIGNED_BYTE&&(se=j===Pt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ve&&(se=ve.RGBA16_EXT),k===i.SHORT&&ve&&(se=ve.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function d(R,w){let k;return R?w===null||w===Hi||w===Yr?k=i.DEPTH24_STENCIL8:w===Gn?k=i.DEPTH32F_STENCIL8:w===Bo&&(k=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hi||w===Yr?k=i.DEPTH_COMPONENT24:w===Gn?k=i.DEPTH_COMPONENT32F:w===Bo&&(k=i.DEPTH_COMPONENT16),k}function v(R,w){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gt&&R.minFilter!==dn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),_.register(R,w,w)}function I(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function L(R){C(R.target)}function U(R){D(R.target)}function C(R){R.removeEventListener("dispose",L),I(R),O(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function D(R){R.removeEventListener("dispose",U),I(R),B(R)}function F(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):C(w))}g.clear(),f.clear()}function O(R){let w=n.get(R);if(w.__webglInit===void 0)return;let k=R.source,ue=p.get(k);if(ue){let $=ue[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&H(R),Object.keys(ue).length===0&&p.delete(k)}n.remove(R)}function H(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let k=R.source,ue=p.get(k);delete ue[w.__cacheKey],o.memory.textures--}function B(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&C(k),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let xe=0;xe<w.__webglFramebuffer[$].length;xe++)i.deleteFramebuffer(w.__webglFramebuffer[$][xe]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=R.textures;for(let $=0,xe=ue.length;$<xe;$++){let ve=n.get(ue[$]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(ue[$])}n.remove(R)}let G=0;function Z(){G=0}function ce(){return G}function he(R){G=R}function ye(){let R=G;return R>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function Y(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ge(R,w){let k=n.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ue=R.image;if(ue===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function de(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$e(k,R,w);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function Ee(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$e(k,R,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function z(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){et(k,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let re={[or]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},Q={[Gt]:i.NEAREST,[Oo]:i.NEAREST_MIPMAP_NEAREST,[rl]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Zc]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},W={[zm]:i.NEVER,[If]:i.ALWAYS,[Gm]:i.LESS,[Rf]:i.LEQUAL,[Vm]:i.EQUAL,[Cf]:i.GEQUAL,[Hm]:i.GREATER,[Wm]:i.NOTEQUAL};function oe(R,w){let k=w.magFilter,ue=w.minFilter;if(w.type===Gn&&w.format!==ns&&w.format!==hs&&e.has("OES_texture_float_linear")===!1&&((k!==Gt||ue!==Gt&&ue!==Oo)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Gt,ue=ue!==Gt&&ue!==dn&&w.mipmaps.length>0?Oo:Gt),i.texParameteri(R,i.TEXTURE_WRAP_S,re[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,re[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,re[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Q[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Q[ue]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,W[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==rl&&w.minFilter!==us||w.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function De(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),A(w));let ue=w.source,$=p.get(ue);$===void 0&&($={},p.set(ue,$));let xe=Y(w);if(xe!==R.__cacheKey){$[xe]===void 0&&($[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[xe].usedTimes++;let ve=$[R.__cacheKey];ve!==void 0&&($[R.__cacheKey].usedTimes--,ve.usedTimes===0&&H(w)),R.__cacheKey=xe,R.__webglTexture=$[xe].texture}return k}function Be(R,w,k){return Math.floor(Math.floor(R/k)/w)}function ke(R,w,k,ue){let xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,ue,w.data);else{xe.sort((me,P)=>me.start-P.start);let ve=0;for(let me=1;me<xe.length;me++){let P=xe[ve],K=xe[me],le=P.start+P.count,pe=Be(K.start,w.width,4),Ae=Be(P.start,w.width,4);K.start<=le+1&&pe===Ae&&Be(K.start+K.count-1,w.width,4)===pe?P.count=Math.max(P.count,K.start+K.count-P.start):(++ve,xe[ve]=K)}xe.length=ve+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let me=0,P=xe.length;me<P;me++){let K=xe[me],le=Math.floor(K.start/4),pe=Math.ceil(K.count/4),Ae=le%w.width,we=Math.floor(le/w.width),Pe=pe,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Ae,we,Pe,te,k,ue,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function $e(R,w,k){let ue=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=i.TEXTURE_3D);let $=De(R,w),xe=w.source;t.bindTexture(ue,R.__webglTexture,i.TEXTURE0+k);let ve=n.get(xe);if(xe.version!==ve.__version||$===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let te=xt.getPrimaries(xt.workingColorSpace),Xe=w.colorSpace===Xs?null:xt.getPrimaries(w.colorSpace),Oe=w.colorSpace===Xs||te===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=M(w.image,!1,s.maxTextureSize);j=Re(w,j);let Me=r.convert(w.format,w.colorSpace),me=r.convert(w.type),P=y(w.internalFormat,Me,me,w.normalized,w.colorSpace,w.isVideoTexture);oe(ue,w);let K,le=w.mipmaps,pe=w.isVideoTexture!==!0,Ae=ve.__version===void 0||$===!0,we=xe.dataReady,Pe=v(w,j);if(w.isDepthTexture)P=d(w.format===hs,w.type),Ae&&(pe?t.texStorage2D(i.TEXTURE_2D,1,P,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,Me,me,null));else if(w.isDataTexture)if(le.length>0){pe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Pe,P,le[0].width,le[0].height);for(let te=0,Xe=le.length;te<Xe;te++)K=le[te],pe?we&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,Me,me,K.data):t.texImage2D(i.TEXTURE_2D,te,P,K.width,K.height,0,Me,me,K.data);w.generateMipmaps=!1}else pe?(Ae&&t.texStorage2D(i.TEXTURE_2D,Pe,P,j.width,j.height),we&&ke(w,j,Me,me)):t.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,Me,me,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pe&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,le[0].width,le[0].height,j.depth);for(let te=0,Xe=le.length;te<Xe;te++)if(K=le[te],w.format!==Ei)if(Me!==null)if(pe){if(we)if(w.layerUpdates.size>0){let Oe=zf(K.width,K.height,w.format,w.type);for(let Le of w.layerUpdates){let nt=K.data.subarray(Le*Oe/K.data.BYTES_PER_ELEMENT,(Le+1)*Oe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Le,K.width,K.height,1,Me,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,K.width,K.height,j.depth,Me,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,P,K.width,K.height,j.depth,0,K.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,K.width,K.height,j.depth,Me,me,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,P,K.width,K.height,j.depth,0,Me,me,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Pe,P,le[0].width,le[0].height);for(let te=0,Xe=le.length;te<Xe;te++)K=le[te],w.format!==Ei?Me!==null?pe?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,Me,K.data):t.compressedTexImage2D(i.TEXTURE_2D,te,P,K.width,K.height,0,K.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?we&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,Me,me,K.data):t.texImage2D(i.TEXTURE_2D,te,P,K.width,K.height,0,Me,me,K.data)}else if(w.isDataArrayTexture)if(pe){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,j.width,j.height,j.depth),we)if(w.layerUpdates.size>0){let te=zf(j.width,j.height,w.format,w.type);for(let Xe of w.layerUpdates){let Oe=j.data.subarray(Xe*te/j.data.BYTES_PER_ELEMENT,(Xe+1)*te/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,j.width,j.height,1,Me,me,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Me,me,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,Me,me,j.data);else if(w.isData3DTexture)pe?(Ae&&t.texStorage3D(i.TEXTURE_3D,Pe,P,j.width,j.height,j.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Me,me,j.data)):t.texImage3D(i.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,Me,me,j.data);else if(w.isFramebufferTexture){if(Ae)if(pe)t.texStorage2D(i.TEXTURE_2D,Pe,P,j.width,j.height);else{let te=j.width,Xe=j.height;for(let Oe=0;Oe<Pe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,P,te,Xe,0,Me,me,null),te>>=1,Xe>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==te){te.appendChild(j),f.add(w),te.onpaint=nt=>{let St=nt.changedElements;for(let Mt of f)St.includes(Mt.image)&&(Mt.needsUpdate=!0)},te.requestPaint();return}let Xe;try{Xe=te.getElementImageDefaultSize(j)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;te.requestPaint();return}let Oe=Math.ceil(Xe.width),Le=Math.ceil(Xe.height);if(Oe===0||Le===0)return;(Ae||R.__width!==Oe||R.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Oe,R.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Oe,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&Ae){let te=Te(le[0]);t.texStorage2D(i.TEXTURE_2D,Pe,P,te.width,te.height)}for(let te=0,Xe=le.length;te<Xe;te++)K=le[te],pe?we&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Me,me,K):t.texImage2D(i.TEXTURE_2D,te,P,Me,me,K);w.generateMipmaps=!1}else if(pe){if(Ae){let te=Te(j);t.texStorage2D(i.TEXTURE_2D,Pe,P,te.width,te.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,me,j)}else t.texImage2D(i.TEXTURE_2D,0,P,Me,me,j);T(w)&&w.mipmapsAutoUpdate===!0&&b(ue),ve.__version=xe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function et(R,w,k){if(w.image.length!==6)return;let ue=De(R,w),$=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let xe=n.get($);if($.version!==xe.__version||ue===!0){t.activeTexture(i.TEXTURE0+k);let ve=xt.getPrimaries(xt.workingColorSpace),se=w.colorSpace===Xs?null:xt.getPrimaries(w.colorSpace),j=w.colorSpace===Xs||ve===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,me=w.image[0]&&w.image[0].isDataTexture,P=[];for(let Le=0;Le<6;Le++)!Me&&!me?P[Le]=M(w.image[Le],!0,s.maxCubemapSize):P[Le]=me?w.image[Le].image:w.image[Le],P[Le]=Re(w,P[Le]);let K=P[0],le=r.convert(w.format,w.colorSpace),pe=r.convert(w.type),Ae=y(w.internalFormat,le,pe,w.normalized,w.colorSpace),we=w.isVideoTexture!==!0,Pe=xe.__version===void 0||ue===!0,te=$.dataReady,Xe=v(w,K);oe(i.TEXTURE_CUBE_MAP,w);let Oe;if(w.isDepthTexture){if(Ae=d(w.format===hs,w.type),Pe)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,K.width,K.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,K.width,K.height,0,le,pe,null)}else if(Me){we&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Ae,K.width,K.height);for(let Le=0;Le<6;Le++){Oe=P[Le].mipmaps;for(let nt=0;nt<Oe.length;nt++){let St=Oe[nt];w.format!==Ei?le!==null?we?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,0,0,St.width,St.height,le,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,Ae,St.width,St.height,0,St.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,0,0,St.width,St.height,le,pe,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt,Ae,St.width,St.height,0,le,pe,St.data)}}}else{if(Oe=w.mipmaps,we&&Pe){Oe.length>0&&Xe++;let Le=Te(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Ae,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(me){we?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,P[Le].width,P[Le].height,le,pe,P[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,P[Le].width,P[Le].height,0,le,pe,P[Le].data);for(let nt=0;nt<Oe.length;nt++){let Mt=Oe[nt].image[Le].image;we?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,0,0,Mt.width,Mt.height,le,pe,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,Ae,Mt.width,Mt.height,0,le,pe,Mt.data)}}else{we?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,le,pe,P[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,le,pe,P[Le]);for(let nt=0;nt<Oe.length;nt++){let St=Oe[nt];we?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,0,0,le,pe,St.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,nt+1,Ae,le,pe,St.image[Le])}}}T(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xe.__version=$.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ze(R,w,k,ue,$,xe){let ve=r.convert(k.format,k.colorSpace),se=r.convert(k.type),j=y(k.internalFormat,ve,se,k.normalized,k.colorSpace),Me=n.get(w),me=n.get(k);if(me.__renderTarget=w,!Me.__hasExternalTextures){let P=Math.max(1,w.width>>xe),K=Math.max(1,w.height>>xe);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,xe,j,P,K,w.depth,0,ve,se,null):t.texImage2D($,xe,j,P,K,0,ve,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),J(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,$,me.__webglTexture,0,Ce(w)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,$,me.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let ue=w.depthTexture,$=ue&&ue.isDepthTexture?ue.type:null,xe=d(w.stencilBuffer,$),ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(w),xe,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(w),xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let ue=w.textures;for(let $=0;$<ue.length;$++){let xe=ue[$],ve=r.convert(xe.format,xe.colorSpace),se=r.convert(xe.type),j=y(xe.internalFormat,ve,se,xe.normalized,xe.colorSpace);J(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(w),j,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(R,w,k){let ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(w.depthTexture);$.__renderTarget=w;let xe=ue?w.depthTexture.image[0]:w.depthTexture.image;(!$.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),ue?z(w.depthTexture,0):ge(w.depthTexture,0);let ve=$.__webglTexture,se=Ce(w),j=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Me=w.depthTexture.format===hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ns)J(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,j,ve,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Me,j,ve,0);else if(w.depthTexture.format===hs)J(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,j,ve,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Me,j,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(R){let w=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ue=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",$)};ue.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=ue}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let ue=0;ue<6;ue++)ee(w.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?ee(w.__webglFramebuffer[0],R,0):ee(w.__webglFramebuffer,R,0);else if(k){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=i.createRenderbuffer(),rt(w.__webglDepthbuffer[ue],R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),rt(w.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(R,w,k){let ue=n.get(R);w!==void 0&&ze(ue.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Se(R)}function Fe(R){let w=R.texture,k=n.get(R),ue=n.get(w);R.addEventListener("dispose",U),A(R);let $=R.textures,xe=R.isWebGLCubeRenderTarget===!0,ve=$.length>1;if(ve||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=w.version,o.memory.textures++),xe){k.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){k.__webglFramebuffer[se]=[];for(let j=0;j<w.mipmaps.length;j++)k.__webglFramebuffer[se][j]=i.createFramebuffer()}else k.__webglFramebuffer[se]=i.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)k.__webglFramebuffer[se]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let se=0,j=$.length;se<j;se++){let Me=n.get($[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&J(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let se=0;se<$.length;se++){let j=$[se];k.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[se]);let Me=r.convert(j.format,j.colorSpace),me=r.convert(j.type),P=y(j.internalFormat,Me,me,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),K=Ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,k.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),oe(i.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ze(k.__webglFramebuffer[se][j],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,j);else ze(k.__webglFramebuffer[se],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);T(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let se=0,j=$.length;se<j;se++){let Me=$[se],me=n.get(Me),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,me.__webglTexture),oe(P,Me),ze(k.__webglFramebuffer,R,Me,i.COLOR_ATTACHMENT0+se,P,0),T(Me)&&b(P)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ue.__webglTexture),oe(se,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ze(k.__webglFramebuffer[j],R,w,i.COLOR_ATTACHMENT0,se,j);else ze(k.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,se,0);T(w)?b(se):w.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Se(R)}function N(R){let w=R.textures;for(let k=0,ue=w.length;k<ue;k++){let $=w[k];if(T($)&&$.mipmapsAutoUpdate===!0){let xe=S(R),ve=n.get($).__webglTexture;t.bindTexture(xe,ve),b(xe),t.unbindTexture()}}}let be=[];function _e(R){if(R.samples>0){if(J(R)===!1){let w=R.textures,k=R.width,ue=R.height,$=i.COLOR_BUFFER_BIT,xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),se=w.length>1;if(se)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);let me=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,k,ue,0,0,k,ue,$,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&be.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);let me=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ce(R){return Math.min(s.maxSamples,R.samples)}function J(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(R){let w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Re(R,w){let k=R.colorSpace,ue=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==On&&k!==Xs&&(xt.getTransfer(k)===Pt?(ue!==Ei||$!==Qn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",k)),w}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=Z,this.getTextureUnits=ce,this.setTextureUnits=he,this.setTexture2D=ge,this.setTexture2DArray=de,this.setTexture3D=Ee,this.setTextureCube=z,this.rebindTextures=Ie,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=J,this.dispose=F}function TM(i,e){function t(n,s=Xs){let r,o=xt.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mf)return i.BYTE;if(n===Sf)return i.SHORT;if(n===Bo)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===Tf)return i.ALPHA;if(n===Af)return i.RGB;if(n===Ei)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===hr)return i.RG;if(n===eu)return i.RG_INTEGER;if(n===tu)return i.RGBA_INTEGER;if(n===ol||n===al||n===ll||n===cl)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nu||n===iu||n===su||n===ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ou||n===au||n===lu||n===cu||n===uu||n===ul||n===hu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ou||n===au)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cu)return r.COMPRESSED_R11_EAC;if(n===uu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ul)return r.COMPRESSED_RG11_EAC;if(n===hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fu||n===du||n===pu||n===mu||n===gu||n===xu||n===_u||n===yu||n===vu||n===Mu||n===Su||n===bu||n===wu||n===Tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===du)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_u)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Su)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tu)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Au||n===Eu||n===Ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Au)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cu||n===Iu||n===hl||n===Pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var AM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rs({vertexShader:AM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends is{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new Jf,x={},M=t.getContextAttributes(),T=null,b=null,S=[],y=[],d=new Qe,v=null,A=null,I=new Mn;I.viewport=new Et;let L=new Mn;L.viewport=new Et;let U=[I,L],C=new Yc,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ge=S[Y];return ge===void 0&&(ge=new wo,S[Y]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Y){let ge=S[Y];return ge===void 0&&(ge=new wo,S[Y]=ge),ge.getGripSpace()},this.getHand=function(Y){let ge=S[Y];return ge===void 0&&(ge=new wo,S[Y]=ge),ge.getHandSpace()};function O(Y){let ge=y.indexOf(Y.inputSource);if(ge===-1)return;let de=S[ge];de!==void 0&&(de.update(Y.inputSource,Y.frame,c||o),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<S.length;Y++){let ge=y[Y];ge!==null&&(y[Y]=null,S[Y].disconnect(ge))}D=null,F=null,m.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(T),p=null,h=null,f=null,s=null,b=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(d.width,d.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",B),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ee=null,z=null;M.depth&&(z=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?hs:ns,Ee=M.stencil?Yr:Hi);let re={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new li(h.textureWidth,h.textureHeight,{format:Ei,type:Qn,depthTexture:new Fs(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new li(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Y){for(let ge=0;ge<Y.removed.length;ge++){let de=Y.removed[ge],Ee=y.indexOf(de);Ee>=0&&(y[Ee]=null,S[Ee].disconnect(de))}for(let ge=0;ge<Y.added.length;ge++){let de=Y.added[ge],Ee=y.indexOf(de);if(Ee===-1){for(let re=0;re<S.length;re++)if(re>=y.length){y.push(de),Ee=re;break}else if(y[re]===null){y[re]=de,Ee=re;break}if(Ee===-1)break}let z=S[Ee];z&&z.connect(de)}}function G(Y,ge){ge===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ge.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ge=Y.near,de=Y.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(de=m.depthFar)),C.near=L.near=I.near=ge,C.far=L.far=I.far=de,(D!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,F=C.far),C.layers.mask=Y.layers.mask|6,I.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let Ee=Y.parent,z=C.cameras;G(C,Ee);for(let re=0;re<z.length;re++)G(z[re],Ee);C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrixInverse.copy(I.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,C,Ee)};function Z(Y,ge,de){de===null?Y.matrix.copy(ge.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ge.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ge.projectionMatrix),Y.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Y){return x[Y]};let ce=null;function he(Y,ge){if(u=ge.getViewerPose(c||o),g=ge,u!==null){let de=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ee=!1;de.length!==C.cameras.length&&(C.cameras.length=0,Ee=!0);for(let W=0;W<de.length;W++){let oe=de[W],De=null;if(p!==null)De=p.getViewport(oe);else{let ke=f.getViewSubImage(h,oe);De=ke.viewport,W===0&&(e.setRenderTargetTextures(b,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(b))}let Be=U[W];Be===void 0&&(Be=new Mn,Be.layers.enable(W),Be.viewport=new Et,U[W]=Be),Be.matrix.fromArray(oe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(oe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(De.x,De.y,De.width,De.height),W===0&&(C.matrix.copy(Be.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ee===!0&&C.cameras.push(Be)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let W=f.getDepthInformation(de[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(z&&z.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let W=0;W<de.length;W++){let oe=de[W].camera;if(oe){let De=x[oe];De||(De=new qa,x[oe]=De);let Be=f.getCameraImage(oe);De.sourceTexture=Be}}}}for(let de=0;de<S.length;de++){let Ee=y[de],z=S[de];Ee!==null&&z!==void 0&&z.update(Ee,ge,c||o)}ce&&ce(Y,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let ye=new v0;ye.setAnimationLoop(he),this.setAnimationLoop=function(Y){ce=Y},this.dispose=function(){}}},RM=new ot,I0=new ut;I0.set(-1,0,0,0,1,0,0,0,1);function CM(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Of(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,T,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&p(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Sn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Sn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=e.get(x),T=M.envMap,b=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(RM.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(I0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=T*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let M=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function IM(i,e,t,n){let s={},r={};function o(M,T){let b=T.program;n.uniformBlockBinding(M,b,s[M.id])}function a(M,T){let b=s[M.id];b===void 0&&(g(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(M,S);let y=e.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let T=i.createBuffer(),b=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],b=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,d=b.length;y<d;y++){let v=b[y];if(Array.isArray(v))for(let A=0,I=v.length;A<I;A++)u(v[A],y,A,S);else u(v,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,b,S){if(h(M,T,b,S)===!0){let y=M.__offset,d=M.value;if(Array.isArray(d)){let v=0;for(let A=0;A<d.length;A++){let I=d[A],L=_(I,!0);f(I,M.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function f(M,T,b){typeof M=="number"||typeof M=="boolean"?T[b]=M:M.isMatrix3?(T[b]=M.elements[0],T[b+1]=M.elements[1],T[b+2]=M.elements[2],T[b+3]=0,T[b+4]=M.elements[3],T[b+5]=M.elements[4],T[b+6]=M.elements[5],T[b+7]=0,T[b+8]=M.elements[6],T[b+9]=M.elements[7],T[b+10]=M.elements[8],T[b+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-b),b):M.toArray(T,b)}function h(M,T,b,S){let y=M.value,d=T+"_"+b;if(Array.isArray(y)){S[d]===void 0&&(S[d]=[]);let v=S[d],A=!1;for(let I=0;I<y.length;I++)p(y[I],v,I)===!0&&(A=!0);return A}return p(y,S,d)}function p(M,T,b){if(T[b]===void 0)return typeof M=="number"||typeof M=="boolean"?T[b]=M:ArrayBuffer.isView(M)?T[b]=M.slice():T[b]=M.clone(),!0;{let S=T[b];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function g(M){let T=M.uniforms,b=0,S=16;for(let d=0,v=T.length;d<v;d++){let A=Array.isArray(T[d])?T[d]:[T[d]];for(let I=0,L=A.length;I<L;I++){let U=A[I],C=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(T[d])||Array.isArray(U.value),F=b;for(let H=0,B=C.length;H<B;H++){let G=C[H],Z=_(G,D),ce=b%S,he=ce%Z.boundary,ye=ce+he;b+=he,ye!==0&&S-ye<Z.storage&&(b+=S-ye),H===0&&(F=b),b+=Z.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((b-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let y=b%S;return y>0&&(b+=S-y),M.__size=b,M.__cache={},this}function _(M,T){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var PM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function LM(){return ds===null&&(ds=new Ro(PM,16,16,hr,Wi),ds.name="DFG_LUT",ds.minFilter=dn,ds.magFilter=dn,ds.wrapS=Si,ds.wrapT=Si,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var zu=class{constructor(e={}){let{canvas:t=Xm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=p,m=new Set([tu,eu,Qc]),x=new Set([Qn,Hi,Bo,Yr,Jc,$c]),M=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,d=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,U=null,C=null,D=null,F=null;this._outputColorSpace=hn;let O=0,H=0,B=null,G=-1,Z=null,ce=new Et,he=new Et,ye=null,Y=new it(0),ge=0,de=t.width,Ee=t.height,z=1,re=null,Q=null,W=new Et(0,0,de,Ee),oe=new Et(0,0,de,Ee),De=!1,Be=new ar,ke=new Ec,$e=!1,et=!1,ze=new ot,rt=new q,ee=new Et,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Fe(){return B===null?z:1}let N=n;function be(E,V){return t.getContext(E,V)}let _e,Ce,J,fe,Re,Te,R,w,k,ue,$,xe,ve,se,j,Me,me,P,K,le,pe,Ae,we;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),N===null){let V="webgl2";if(N=be(V,E),N===null)throw be(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(E){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),lt("WebGLRenderer: "+E.message),E}function Pe(){_e=new Hy(N),_e.init(),pe=new TM(N,_e),Ce=new Ly(N,_e,e,pe),J=new bM(N,_e),Ce.reversedDepthBuffer&&h&&J.buffers.depth.setReversed(!0),C=N.createFramebuffer(),D=N.createFramebuffer(),F=N.createFramebuffer(),fe=new qy(N),Re=new cM,Te=new wM(N,_e,J,Re,Ce,pe,fe),R=new Vy(I),w=new Xx(N),Ae=new Iy(N,w),k=new Wy(N,w,fe,Ae),ue=new Zy(N,k,w,Ae,fe),P=new Yy(N,Ce,Te),j=new Ny(Re),$=new lM(I,R,_e,Ce,Ae,j),xe=new CM(I,Re),ve=new hM,se=new xM(_e),me=new Cy(I,R,J,ue,g,l),Me=new SM(I,ue,Ce),we=new IM(N,fe,Ce,J),K=new Py(N,_e,fe),le=new Xy(N,_e,fe),fe.programs=$.programs,I.capabilities=Ce,I.extensions=_e,I.properties=Re,I.renderLists=ve,I.shadowMap=Me,I.state=J,I.info=fe}_!==Qn&&(A=new Jy(_,t.width,t.height,a,s,r));let te=new $f(I,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E===void 0||E===z||(z=E,this.setSize(de,Ee,!1))},this.getSize=function(E){return E.set(de,Ee)},this.setSize=function(E,V,ae=!0){if(te.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,Ee=V,t.width=Math.floor(E*z),t.height=Math.floor(V*z),ae===!0&&(t.style.width=E+"px",t.style.height=V+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(de*z,Ee*z).floor()},this.setDrawingBufferSize=function(E,V,ae){de=E,Ee=V,z=ae,t.width=Math.floor(E*ae),t.height=Math.floor(V*ae),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(_===Qn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ce)},this.getViewport=function(E){return E.copy(W)},this.setViewport=function(E,V,ae,ne){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,V,ae,ne),J.viewport(ce.copy(W).multiplyScalar(Fe()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,V,ae,ne){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,V,ae,ne),J.scissor(he.copy(oe).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(E){J.setScissorTest(De=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,ae=!0){let ne=0;if(E){let ie=!1;if(B!==null){let Ge=B.texture.format;ie=m.has(Ge)}if(ie){let Ge=B.texture.type,Ze=x.has(Ge),Ve=me.getClearColor(),We=me.getClearAlpha(),st=Ve.r,ct=Ve.g,bt=Ve.b;Ze?(M[0]=st,M[1]=ct,M[2]=bt,M[3]=We,N.clearBufferuiv(N.COLOR,0,M)):(T[0]=st,T[1]=ct,T[2]=bt,T[3]=We,N.clearBufferiv(N.COLOR,0,T))}else ne|=N.COLOR_BUFFER_BIT}V&&(ne|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&N.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),A!==null&&A.dispose(),me.dispose(),ve.dispose(),se.dispose(),Te.dispose(),Re.dispose(),R.dispose(),ue.dispose(),k.dispose(),Ae.dispose(),we.dispose(),$.dispose(),te.dispose(),te.removeEventListener("sessionstart",kt),te.removeEventListener("sessionend",Yt),on.stop()};function Xe(E){E.preventDefault(),Ua("WebGLRenderer: Context Lost."),L=!0}function Oe(){Ua("WebGLRenderer: Context Restored."),L=!1;let E=fe.autoReset,V=Me.enabled,ae=Me.autoUpdate,ne=Me.needsUpdate,ie=Me.type;Pe(),fe.autoReset=E,Me.enabled=V,Me.autoUpdate=ae,Me.needsUpdate=ne,Me.type=ie}function Le(E){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){let V=E.target;V.removeEventListener("dispose",nt),St(V)}function St(E){Mt(E),Re.remove(E)}function Mt(E){let V=Re.get(E).programs;V!==void 0&&(V.forEach(function(ae){$.releaseProgram(ae)}),(E.isShaderMaterial||E.isNodeMaterial)&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,ae,ne,ie,Ge){V===null&&(V=Se);let Ze=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ve=js(E,V,ae,ne,ie);J.setMaterial(ne,Ze);let We=ae.index,st=1;if(ne.wireframe===!0){if(We=k.getWireframeAttribute(ae),We===void 0)return;st=2}let ct=ae.drawRange,bt=ae.attributes.position,je=ct.start*st,yt=(ct.start+ct.count)*st;Ge!==null&&(je=Math.max(je,Ge.start*st),yt=Math.min(yt,(Ge.start+Ge.count)*st)),We!==null?(je=Math.max(je,0),yt=Math.min(yt,We.count)):bt!=null&&(je=Math.max(je,0),yt=Math.min(yt,bt.count));let jt=yt-je;if(jt<0||jt===1/0)return;Ae.setup(ie,ne,Ve,ae,We);let zt,Ot=K;if(We!==null&&(zt=w.get(We),Ot=le,Ot.setIndex(zt)),ie.isMesh)ne.wireframe===!0?(J.setLineWidth(ne.wireframeLinewidth*Fe()),Ot.setMode(N.LINES)):Ot.setMode(N.TRIANGLES);else if(ie.isLine){let An=ne.linewidth;An===void 0&&(An=1),J.setLineWidth(An*Fe()),ie.isLineSegments?Ot.setMode(N.LINES):ie.isLineLoop?Ot.setMode(N.LINE_LOOP):Ot.setMode(N.LINE_STRIP)}else ie.isPoints?Ot.setMode(N.POINTS):ie.isSprite&&Ot.setMode(N.TRIANGLES);if(ie.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let An=ie._multiDrawStarts,Ke=ie._multiDrawCounts,Un=ie._multiDrawCount,It=We?w.get(We).bytesPerElement:1,Tr=Re.get(ne).currentProgram.getUniforms();for(let En=0;En<Un;En++)Tr.setValue(N,"_gl_DrawID",En),Ot.render(An[En]/It,Ke[En])}else if(ie.isInstancedMesh)Ot.renderInstances(je,jt,ie.count);else if(ae.isInstancedBufferGeometry){let An=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ke=Math.min(ae.instanceCount,An);Ot.renderInstances(je,jt,Ke)}else Ot.render(je,jt)};function wt(E,V,ae,ne){U!==null&&E.isNodeMaterial&&U.setObject(ne,E),$e===!0&&j.setState(E,ae,!1),E.transparent===!0&&E.side===Pn&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,$i(E,V,ne),E.side=ls,E.needsUpdate=!0,$i(E,V,ne),E.side=Pn):$i(E,V,ne)}this.compile=function(E,V,ae=null){ae===null&&(ae=E),U!==null&&U.renderStart(E,V,ae),y=se.get(ae),y.init(V),v.push(y),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),E!==ae&&E.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),et=this.localClippingEnabled,$e=j.init(this.clippingPlanes,et),$e===!0&&j.setGlobalState(this.clippingPlanes,V),U!==null&&Me.render(y.state.shadowsArray,ae,V);let ne=new Set;return E.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ge=ie.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let Ve=Ge[Ze];wt(Ve,ae,V,ie),ne.add(Ve)}else wt(Ge,ae,V,ie),ne.add(Ge)}),y=v.pop(),U!==null&&U.renderEnd(),ne},this.compileAsync=function(E,V,ae=null){let ne=this.compile(E,V,ae);return new Promise(ie=>{function Ge(){if(ne.forEach(function(Ze){let We=Re.get(Ze).currentProgram;(We===void 0||We.isReady())&&ne.delete(Ze)}),ne.size===0){ie(E);return}setTimeout(Ge,10)}_e.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Ct=null;function Tt(E){Ct&&Ct(E)}function kt(){on.stop()}function Yt(){on.start()}let on=new v0;on.setAnimationLoop(Tt),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(E){Ct=E,te.setAnimationLoop(E),E===null?on.stop():on.start()},te.addEventListener("sessionstart",kt),te.addEventListener("sessionend",Yt),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(E,V);let ae=te.enabled===!0&&te.isPresenting===!0,ne=A!==null&&(B===null||ae)&&A.begin(I,B);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(V),V=te.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,V,B),y=se.get(E,v.length),y.init(V),y.state.textureUnits=Te.getTextureUnits(),v.push(y),ze.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ke.setFromArrayCamera(V):Be.setFromProjectionMatrix(ze,bi,V.reversedDepth),et=this.localClippingEnabled,$e=j.init(this.clippingPlanes,et),S=ve.get(E,d.length),S.init(),d.push(S),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ze=I.xr.getDepthSensingMesh();Ze!==null&&Xn(Ze,V,-1/0,I.sortObjects)}Xn(E,V,0,I.sortObjects),S.finish(),U!==null&&U.updateLights(y.state.lightsArray),I.sortObjects===!0&&S.sort(re,Q),Ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ie&&me.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),$e===!0&&j.beginShadows();let ie=y.state.shadowsArray;if(Me.render(ie,E,V),$e===!0&&j.endShadows(),(ne&&A.hasRenderPass())===!1){let Ze=S.opaque,Ve=S.transmissive;if(y.setupLights(),V.isArrayCamera){let We=V.cameras;if(Ve.length>0)for(let st=0,ct=We.length;st<ct;st++){let bt=We[st];Ji(Ze,Ve,E,bt)}Ie&&me.render(E);for(let st=0,ct=We.length;st<ct;st++){let bt=We[st];si(S,E,bt,bt.viewport)}}else Ve.length>0&&Ji(Ze,Ve,E,V),Ie&&me.render(E),si(S,E,V)}B!==null&&H===0&&(Te.updateMultisampleRenderTarget(B),Te.updateRenderTargetMipmap(B)),ne&&A.end(I),E.isScene===!0&&E.onAfterRender(I,E,V),Ae.resetDefaultState(),G=-1,Z=null,v.pop(),v.length>0?(y=v[v.length-1],Te.setTextureUnits(y.state.textureUnits),$e===!0&&j.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,d.pop(),d.length>0?S=d[d.length-1]:S=null,U!==null&&U.renderEnd()};function Xn(E,V,ae,ne){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Ze=V.isArrayCamera?ke:Be;if(!E.frustumCulled||E.intersectsFrustum(Ze)){ne&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ze);let Ve=ue.update(E),We=E.material;We.visible&&S.push(E,Ve,We,ae,ee.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Ze=V.isArrayCamera?ke:Be;if(!E.frustumCulled||E.intersectsFrustum(Ze)){let Ve=ue.update(E),We=E.material;if(ne&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ee.copy(Ve.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(ze)),Array.isArray(We)){let st=Ve.groups;for(let ct=0,bt=st.length;ct<bt;ct++){let je=st[ct],yt=We[je.materialIndex];yt&&yt.visible&&S.push(E,Ve,yt,ae,ee.z,je,V)}}else We.visible&&S.push(E,Ve,We,ae,ee.z,null,V)}}}let Ge=E.children;for(let Ze=0,Ve=Ge.length;Ze<Ve;Ze++)Xn(Ge[Ze],V,ae,ne)}function si(E,V,ae,ne){let{opaque:ie,transmissive:Ge,transparent:Ze}=E;y.setupLightsView(ae),$e===!0&&j.setGlobalState(I.clippingPlanes,ae),ne&&J.viewport(ce.copy(ne)),ie.length>0&&Jt(ie,V,ae),Ge.length>0&&Jt(Ge,V,ae),Ze.length>0&&Jt(Ze,V,ae),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ji(E,V,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ne.id]===void 0){let je=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ne.id]=new li(1,1,{generateMipmaps:!0,type:je?Wi:Qn,minFilter:us,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ge=y.state.transmissionRenderTarget[ne.id],Ze=ne.viewport||ce;Ge.setSize(Ze.z*I.transmissionResolutionScale,Ze.w*I.transmissionResolutionScale);let Ve=I.getRenderTarget(),We=I.getActiveCubeFace(),st=I.getActiveMipmapLevel();I.setRenderTarget(Ge),I.getClearColor(Y),ge=I.getClearAlpha(),ge<1&&I.setClearColor(16777215,.5),I.clear(),Ie&&me.render(ae);let ct=I.toneMapping;I.toneMapping=cs;let bt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),$e===!0&&j.setGlobalState(I.clippingPlanes,ne),Jt(E,ae,ne),Te.updateMultisampleRenderTarget(Ge),Te.updateRenderTargetMipmap(Ge),_e.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let yt=0,jt=V.length;yt<jt;yt++){let zt=V[yt],{object:Ot,geometry:An,material:Ke,group:Un}=zt;if(Ke.side===Pn&&Ot.layers.test(ne.layers)){let It=Ke.side;Ke.side=Sn,Ke.needsUpdate=!0,Ss(Ot,ae,ne,An,Ke,Un),Ke.side=It,Ke.needsUpdate=!0,je=!0}}je===!0&&(Te.updateMultisampleRenderTarget(Ge),Te.updateRenderTargetMipmap(Ge))}I.setRenderTarget(Ve,We,st),I.setClearColor(Y,ge),bt!==void 0&&(ne.viewport=bt),I.toneMapping=ct}function Jt(E,V,ae){let ne=V.isScene===!0?V.overrideMaterial:null;for(let ie=0,Ge=E.length;ie<Ge;ie++){let Ze=E[ie],{object:Ve,geometry:We,group:st}=Ze,ct=Ze.material;ct.allowOverride===!0&&ne!==null&&(ct=ne),Ve.layers.test(ae.layers)&&Ss(Ve,V,ae,We,ct,st)}}function Ss(E,V,ae,ne,ie,Ge){U!==null&&ie.isNodeMaterial&&U.setObject(E,ie),E.onBeforeRender(I,V,ae,ne,ie,Ge),E.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ie.onBeforeRender(I,V,ae,ne,E,Ge),ie.transparent===!0&&ie.side===Pn&&ie.forceSinglePass===!1?(ie.side=Sn,ie.needsUpdate=!0,I.renderBufferDirect(ae,V,ne,ie,E,Ge),ie.side=ls,ie.needsUpdate=!0,I.renderBufferDirect(ae,V,ne,ie,E,Ge),ie.side=Pn):I.renderBufferDirect(ae,V,ne,ie,E,Ge),E.onAfterRender(I,V,ae,ne,ie,Ge)}function br(E){let V=0;for(let ae of E)ae.texture!==null&&V++;return V}function $i(E,V,ae){V.isScene!==!0&&(V=Se);let ne=Re.get(E),ie=y.state.lights,Ge=y.state.shadowsArray,Ze=ie.state.version,Ve=$.getParameters(E,ie.state,Ge,V,ae,y.state.lightProbeGridArray),We=$.getProgramCacheKey(Ve),st=ne.programs;ne.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,ne.fog=V.fog;let ct=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ne.envMap=R.get(E.envMap||ne.environment,ct),ne.envMapRotation=ne.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,st===void 0&&(E.addEventListener("dispose",nt),st=new Map,ne.programs=st,ne.programVariants=new Map);let bt=st.get(We);if(bt!==void 0){if(ne.currentProgram===bt&&ne.lightsStateVersion===Ze)return ri(E,Ve),bt}else Ve.uniforms=$.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,ae,Ve),E.onBeforeCompile(Ve,I),bt=$.acquireProgram(Ve,We),st.set(We,bt),ne.uniforms=Ve.uniforms;let je=ne.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(je.clippingPlanes=j.uniform),ri(E,Ve),ne.needsLights=Qs(E),ne.lightsStateVersion=Ze,ne.needsLights&&(je.ambientLightColor.value=ie.state.ambient,je.sunLights.value=ie.state.sun,je.sunLightShadows.value=ie.state.sunShadow,je.directionalLights.value=ie.state.directional,je.directionalLightShadows.value=ie.state.directionalShadow,je.spotLights.value=ie.state.spot,je.spotLightShadows.value=ie.state.spotShadow,je.rectAreaLights.value=ie.state.rectArea,je.ltc_1.value=ie.state.rectAreaLTC1,je.ltc_2.value=ie.state.rectAreaLTC2,je.pointLights.value=ie.state.point,je.pointLightShadows.value=ie.state.pointShadow,je.hemisphereLights.value=ie.state.hemi,je.sunShadowMatrix.value=ie.state.sunShadowMatrix,je.sunShadowCascade.value=ie.state.sunShadowCascade,je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,je.spotLightMatrix.value=ie.state.spotLightMatrix,je.spotLightMap.value=ie.state.spotLightMap,je.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=br(y.state.lightProbeGridArray),ne.currentProgram=bt,ne.uniformsList=null,bt}function xi(E,V,ae,ne,ie){let Ge=Re.get(E),Ze=Ge.currentProgram.id+","+ne+","+ie,Ve=Ge.programVariants.get(Ze);return Ve===void 0?(Ve=$i(E,V,ae),Ge.programVariants.set(Ze,Ve)):(Ge.currentProgram=Ve,Ge.uniformsList=null,Ge.outputColorSpace=ne,Ge.toneMapping=ie),Ve}function _i(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=zo.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function ri(E,V){let ae=Re.get(E);ae.outputColorSpace=V.outputColorSpace,ae.batching=V.batching,ae.batchingColor=V.batchingColor,ae.instancing=V.instancing,ae.instancingColor=V.instancingColor,ae.instancingMorph=V.instancingMorph,ae.skinning=V.skinning,ae.morphTargets=V.morphTargets,ae.morphNormals=V.morphNormals,ae.morphColors=V.morphColors,ae.morphTargetsCount=V.morphTargetsCount,ae.numClippingPlanes=V.numClippingPlanes,ae.numIntersection=V.numClipIntersection,ae.vertexAlphas=V.vertexAlphas,ae.vertexTangents=V.vertexTangents,ae.toneMapping=V.toneMapping}function js(E,V,ae,ne,ie){V.isScene!==!0&&(V=Se),Te.resetTextureUnits();let Ge=V.fog,Ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?V.environment:null,Ve=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:xt.workingColorSpace,We=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,st=R.get(ne.envMap||Ze,We),ct=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,bt=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!ae.morphAttributes.position,yt=!!ae.morphAttributes.normal,jt=!!ae.morphAttributes.color,zt=cs;ne.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(zt=I.toneMapping);let Ot=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,An=Ot!==void 0?Ot.length:0,Ke=Re.get(ne),Un=y.state.lights;if($e===!0&&(et===!0||E!==Z)){let Wt=E===Z&&ne.id===G;j.setState(ne,E,Wt)}let It=!1,Tr=!1;ne.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Un.state.version||ie.isBatchedMesh&&Ke.batching===!1||!ie.isBatchedMesh&&Ke.batching===!0||ie.isBatchedMesh&&Ke.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ke.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ke.instancing===!1||!ie.isInstancedMesh&&Ke.instancing===!0||ie.isSkinnedMesh&&Ke.skinning===!1||!ie.isSkinnedMesh&&Ke.skinning===!0||ie.isInstancedMesh&&Ke.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ke.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ke.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ke.instancingMorph===!1&&ie.morphTexture!==null||Ke.envMap!==st||ne.fog===!0&&Ke.fog!==Ge||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==j.numPlanes||Ke.numIntersection!==j.numIntersection)||Ke.vertexAlphas!==ct||Ke.vertexTangents!==bt||Ke.morphTargets!==je||Ke.morphNormals!==yt||Ke.morphColors!==jt||Ke.morphTargetsCount!==An||Ke.numLightProbeGrids!==br(y.state.lightProbeGridArray)?It=!0:(Ke.outputColorSpace!==Ve||Ke.toneMapping!==zt)&&(Tr=!0):(It=!0,Ke.__version=ne.version);let En=Ke.currentProgram;(It===!0||Tr===!0)&&(En=Tr===!0?xi(ne,V,ie,Ve,zt):$i(ne,V,ie),U&&ne.isNodeMaterial&&U.onUpdateProgram(ne,En,Ke));let Ul=!1,er=!1,Ar=!1,At=En.getUniforms(),xn=Ke.uniforms;if(J.useProgram(En.program)&&(Ul=!0,er=!0,Ar=!0),ne.id!==G&&(G=ne.id,er=!0),Ul||Z!==E){J.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),At.setValue(N,"projectionMatrix",E.projectionMatrix),At.setValue(N,"viewMatrix",E.matrixWorldInverse);let un=At.map.cameraPosition;un!==void 0&&un.setValue(N,rt.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&At.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&At.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,er=!0,Ar=!0)}if(Ke.needsLights&&(Un.state.sunShadowMap.length>0&&At.setValue(N,"sunShadowMap",Un.state.sunShadowMap,Te),Un.state.directionalShadowMap.length>0&&At.setValue(N,"directionalShadowMap",Un.state.directionalShadowMap,Te),Un.state.spotShadowMap.length>0&&At.setValue(N,"spotShadowMap",Un.state.spotShadowMap,Te),Un.state.pointShadowMap.length>0&&At.setValue(N,"pointShadowMap",Un.state.pointShadowMap,Te)),ie.isSkinnedMesh){At.setOptional(N,ie,"bindMatrix"),At.setOptional(N,ie,"bindMatrixInverse");let Wt=ie.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),At.setValue(N,"boneTexture",Wt.boneTexture,Te))}ie.isBatchedMesh&&(At.setOptional(N,ie,"batchingTexture"),At.setValue(N,"batchingTexture",ie._matricesTexture,Te),At.setOptional(N,ie,"batchingIdTexture"),At.setValue(N,"batchingIdTexture",ie._indirectTexture,Te),At.setOptional(N,ie,"batchingColorTexture"),ie._colorsTexture!==null&&At.setValue(N,"batchingColorTexture",ie._colorsTexture,Te));let Fi=ae.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&P.update(ie,ae,En),(er||Ke.receiveShadow!==ie.receiveShadow)&&(Ke.receiveShadow=ie.receiveShadow,At.setValue(N,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&V.environment!==null&&(xn.envMapIntensity.value=V.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=LM()),er){if(At.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ke.needsLights&&wr(xn,Ar),Ge&&ne.fog===!0&&xe.refreshFogUniforms(xn,Ge),xe.refreshMaterialUniforms(xn,ne,z,Ee,y.state.transmissionRenderTarget[E.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Wt=b,un=0;for(let ji of y.state.lightProbeGridArray)ji.texture!==null&&(Wt.textures[un]=ji.texture,Wt.min[un]=ji.boundingBox.min,Wt.max[un]=ji.boundingBox.max,Wt.resolution[un]=ji.resolution,Wt.intensity[un]=ji.intensity,un++);for(let ji in Wt)Wt[ji].length=un;xn.probesSH.value=Wt.textures,xn.probesMin.value=Wt.min,xn.probesMax.value=Wt.max,xn.probesResolution.value=Wt.resolution,xn.probesIntensity.value=Wt.intensity}zo.upload(N,_i(Ke),xn,Te)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(zo.upload(N,_i(Ke),xn,Te),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&At.setValue(N,"center",ie.center),At.setValue(N,"modelViewMatrix",ie.modelViewMatrix),At.setValue(N,"normalMatrix",ie.normalMatrix),At.setValue(N,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Wt=ne.uniformsGroups;for(let un=0,ji=Wt.length;un<ji;un++){let np=Wt[un];we.update(np,En),we.bind(np,En)}}return En}function wr(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Qs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,V,ae){let ne=Re.get(E);ne.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=V,Re.get(E.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let ae=Re.get(E);ae.__webglFramebuffer=V,ae.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,ae=0){B=E,O=V,H=ae;let ne=null,ie=!1,Ge=!1;if(E){let Ve=Re.get(E);if(Ve.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(N.FRAMEBUFFER,Ve.__webglFramebuffer),ce.copy(E.viewport),he.copy(E.scissor),ye=E.scissorTest,J.viewport(ce),J.scissor(he),J.setScissorTest(ye),G=-1;return}else if(Ve.__webglFramebuffer===void 0)Te.setupRenderTarget(E);else if(Ve.__hasExternalTextures)Te.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ct=E.depthTexture;if(Ve.__boundDepthTexture!==ct){if(ct!==null&&Re.has(ct)&&(E.width!==ct.image.width||E.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(E)}}let We=E.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ge=!0);let st=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(st[V])?ne=st[V][ae]:ne=st[V],ie=!0):E.samples>0&&Te.useMultisampledRTT(E)===!1?ne=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(st)?ne=st[ae]:ne=st,ce.copy(E.viewport),he.copy(E.scissor),ye=E.scissorTest}else ce.copy(W).multiplyScalar(z).round(),he.copy(oe).multiplyScalar(z).round(),ye=De;if(ae!==0&&(ne=C),J.bindFramebuffer(N.FRAMEBUFFER,ne)&&J.drawBuffers(E,ne),J.viewport(ce),J.scissor(he),J.setScissorTest(ye),ie){let Ve=Re.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ve.__webglTexture,ae)}else if(Ge){let Ve=V;for(let We=0;We<E.textures.length;We++){let st=Re.get(E.textures[We]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+We,st.__webglTexture,ae,Ve)}}else if(E!==null&&ae!==0){let Ve=Re.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ve.__webglTexture,ae)}G=-1};function bs(E){let V=Re.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=Ce.textureFormatReadable(E.format),V.__typeReadable=Ce.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,ae,ne,ie,Ge,Ze,Ve=0){if(!(E&&E.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We){let st=J.getBoundFramebuffer(N.READ_FRAMEBUFFER);J.bindFramebuffer(N.READ_FRAMEBUFFER,We);try{let ct=E.textures[Ve],bt=ct.format,je=ct.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve);let yt=bs(ct);if(yt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-ne&&ae>=0&&ae<=E.height-ie&&N.readPixels(V,ae,ne,ie,pe.convert(bt),pe.convert(je),Ge)}finally{J.bindFramebuffer(N.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(E,V,ae,ne,ie,Ge,Ze,Ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We)if(V>=0&&V<=E.width-ne&&ae>=0&&ae<=E.height-ie){let st=J.getBoundFramebuffer(N.READ_FRAMEBUFFER);J.bindFramebuffer(N.READ_FRAMEBUFFER,We);let ct=E.textures[Ve],bt=ct.format,je=ct.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve);let yt=bs(ct);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,jt),N.bufferData(N.PIXEL_PACK_BUFFER,Ge.byteLength,N.STREAM_READ),N.readPixels(V,ae,ne,ie,pe.convert(bt),pe.convert(je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(N.READ_FRAMEBUFFER,st);let zt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ym(N,zt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,jt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(jt),N.deleteSync(zt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,ae=0){let ne=Math.pow(2,-ae),ie=Math.floor(E.image.width*ne),Ge=Math.floor(E.image.height*ne),Ze=V!==null?V.x:0,Ve=V!==null?V.y:0;Te.setTexture2D(E,0),J.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,ae,0,0,Ze,Ve,ie,Ge),J.unbindTexture()},this.copyTextureToTexture=function(E,V,ae=null,ne=null,ie=0,Ge=0){let Ze,Ve,We,st,ct,bt,je,yt,jt,zt=E.isCompressedTexture?E.mipmaps[Ge]:E.image;if(ae!==null)Ze=ae.max.x-ae.min.x,Ve=ae.max.y-ae.min.y,We=ae.isBox3?ae.max.z-ae.min.z:1,st=ae.min.x,ct=ae.min.y,bt=ae.isBox3?ae.min.z:0;else{let At=Math.pow(2,-ie);Ze=Math.floor(E.width*At),Ve=Math.floor(E.height*At),E.isDataArrayTexture?We=zt.depth:E.isData3DTexture?We=Math.floor(zt.depth*At):We=1,st=0,ct=0,bt=0}ne!==null?(je=ne.x,yt=ne.y,jt=ne.z):(je=0,yt=0,jt=0);let Ot=pe.convert(V.format),An=pe.convert(V.type),Ke;V.isData3DTexture?(Te.setTexture3D(V,0),Ke=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Te.setTexture2DArray(V,0),Ke=N.TEXTURE_2D_ARRAY):(Te.setTexture2D(V,0),Ke=N.TEXTURE_2D),J.activeTexture(N.TEXTURE0),J.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),J.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),J.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let Un=J.getParameter(N.UNPACK_ROW_LENGTH),It=J.getParameter(N.UNPACK_IMAGE_HEIGHT),Tr=J.getParameter(N.UNPACK_SKIP_PIXELS),En=J.getParameter(N.UNPACK_SKIP_ROWS),Ul=J.getParameter(N.UNPACK_SKIP_IMAGES);J.pixelStorei(N.UNPACK_ROW_LENGTH,zt.width),J.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zt.height),J.pixelStorei(N.UNPACK_SKIP_PIXELS,st),J.pixelStorei(N.UNPACK_SKIP_ROWS,ct),J.pixelStorei(N.UNPACK_SKIP_IMAGES,bt);let er=E.isDataArrayTexture||E.isData3DTexture,Ar=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let At=Re.get(E),xn=Re.get(V),Fi=Re.get(At.__renderTarget),Wt=Re.get(xn.__renderTarget);J.bindFramebuffer(N.READ_FRAMEBUFFER,Fi.__webglFramebuffer),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let un=0;un<We;un++)er&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,ie,bt+un),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(V).__webglTexture,Ge,jt+un)),N.blitFramebuffer(st,ct,st+Ze,ct+Ve,je,yt,je+Ze,yt+Ve,N.DEPTH_BUFFER_BIT,N.NEAREST);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ie!==0||E.isRenderTargetTexture||Re.has(E)){let At=Re.get(E),xn=Re.get(V);J.bindFramebuffer(N.READ_FRAMEBUFFER,D),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let Fi=0;Fi<We;Fi++)er?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,ie,bt+Fi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,ie),Ar?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xn.__webglTexture,Ge,jt+Fi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xn.__webglTexture,Ge),ie!==0?N.blitFramebuffer(st,ct,st+Ze,ct+Ve,je,yt,je+Ze,yt+Ve,N.COLOR_BUFFER_BIT,N.NEAREST):Ar?N.copyTexSubImage3D(Ke,Ge,je,yt,jt+Fi,st,ct,Ze,Ve):N.copyTexSubImage2D(Ke,Ge,je,yt,st,ct,Ze,Ve);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ar?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Ke,Ge,je,yt,jt,Ze,Ve,We,Ot,An,zt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Ke,Ge,je,yt,jt,zt.width,zt.height,We,Ot,zt.data):N.texSubImage3D(Ke,Ge,je,yt,jt,Ze,Ve,We,Ot,An,zt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ge,je,yt,Ze,Ve,Ot,An,zt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ge,je,yt,zt.width,zt.height,Ot,zt.data):N.texSubImage2D(N.TEXTURE_2D,Ge,je,yt,Ze,Ve,Ot,An,zt);J.pixelStorei(N.UNPACK_ROW_LENGTH,Un),J.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It),J.pixelStorei(N.UNPACK_SKIP_PIXELS,Tr),J.pixelStorei(N.UNPACK_SKIP_ROWS,En),J.pixelStorei(N.UNPACK_SKIP_IMAGES,Ul),Ge===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&N.generateMipmap(Ke),J.unbindTexture()},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&Te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Te.setTextureCube(E,0):E.isData3DTexture?Te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Te.setTexture2DArray(E,0):Te.setTexture2D(E,0),J.unbindTexture()},this.resetState=function(){O=0,H=0,B=null,J.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Wo=i=>i<=0?0:i>=1?1:i*i*(3-2*i),xl=[.215,.378,.592,.838,1.116,1.394,1.672,1.946,2.165,2.384,2.667,2.95,3.263,3.543,3.826,4.116,4.395,4.718,4.992,5.274,5.49,5.68];function P0(i){let e=i.attributes.position,t=i.attributes.normal,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=-e.getX(s),o=e.getY(s),a=e.getZ(s),l=Math.abs(a),c=Wo((r-.189)/.063)*Wo((5.745-r)/.095)*Wo((.311-l)/.078)*Wo((o-.09)/.18);if(!c)continue;let u=0;for(;u<xl.length-2&&xl[u+1]<r;)u++;let f=(r-xl[u])/(xl[u+1]-xl[u]),h=6.2831853*(f-.021),p=.5-.5*Math.cos(h),g=c*Wo((o-.235)/.137);e.setY(s,o+g*(.017*p-.005));let _=t.getX(s)*(1-.49*g)+.205*Math.sin(h)*g,m=t.getY(s),x=t.getZ(s)*(1-.36*g)+a*1.78*g,M=Math.hypot(_,m,x)||1;t.setXYZ(s,_/M,m/M,x/M),n[2*s]=c,n[2*s+1]=.28+.72*Wo(p*2.2)}i.setAttribute("kodokuShell",new Dt(n,2))}function Hu(i){let e={value:0};return i.userData.shellSweep=e,i.customProgramCacheKey=()=>"kodoku-scolopendra-lacquer-v1",i.onBeforeCompile=t=>{t.uniforms.kodokuSweep=e,t.vertexShader=`attribute vec2 kodokuShell; varying vec2 vShell;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vShell=kodokuShell;`),t.fragmentShader=`varying vec2 vShell; uniform float kodokuSweep;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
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
  `)},e}var NM=new Float64Array(1),CT=new Int32Array(NM.buffer);function jf(i,e){if(e===Ef)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ko||e===fl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ko)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function L0(i){let e=new Map,t=new Map,n=i.clone();return N0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function N0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)N0(i.children[n],e.children[n],t)}var dr=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Wu(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wu(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new yd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Hs.extractUrlBase(e);o=Hs.resolveURL(c,this.path)}else o=Hs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Lo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===B0){try{o[_t.KHR_BINARY_GLTF]=new vd(e)}catch(f){s&&s(f);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ed(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case _t.KHR_MATERIALS_UNLIT:o[f]=new id;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[f]=new Md(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[f]=new Sd;break;case _t.KHR_MESH_QUANTIZATION:o[f]=new bd;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function DM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function $t(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nd=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new it(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],On);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hr(u),c.distance=f;break;case"spot":c=new tl(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ms(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},id=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return ss}extendParams(e,t,n){let s=[];e.color=new it(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,hn))}return Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(r,r)}return Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ld=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},cd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new it(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,hn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},hd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new it().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new it().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,hn)),Promise.all(s)}},pd=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},xd=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},_d=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Wu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(p),u,f,h,s.mode,s.filter),p})})}else return null}},yd=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ri.TRIANGLES&&c.mode!==Ri.TRIANGLE_STRIP&&c.mode!==Ri.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,p=[];for(let g of f){let _=new ot,m=new q,x=new Zt,M=new q(1,1,1),T=new za(g.geometry,g.material,h);for(let S=0;S<h;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,S),l.SCALE&&M.fromBufferAttribute(l.SCALE,S),T.setMatrixAt(S,_.compose(m,x,M));let b=null;for(let S in l)if(S==="_COLOR_0"){let y=l[S];T.instanceColor=new Us(y.array,y.itemSize,y.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(b===null){let d=T.geometry;b=new Bn,b.name=d.name;for(let v in d.attributes)b.setAttribute(v,d.attributes[v]);for(let v in d.morphAttributes)b.morphAttributes[v]=d.morphAttributes[v];d.index!==null&&b.setIndex(d.index),b.morphTargetsRelative=d.morphTargetsRelative;for(let v of d.groups)b.addGroup(v.start,v.count,v.materialIndex);d.boundingBox!==null&&(b.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(b.boundingSphere=d.boundingSphere.clone()),b.drawRange.start=d.drawRange.start,b.drawRange.count=d.drawRange.count,b.userData=Object.assign({},d.userData),T.geometry=b}let y=l[S];b.setAttribute(S,new Us(y.array,y.itemSize,y.normalized))}Qt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),p.push(T)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},B0="glTF",_l=12,D0={JSON:1313821514,BIN:5130562},vd=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_l),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==B0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_l,r=new DataView(e,_l),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===D0.JSON){let c=new Uint8Array(e,_l+o,a);this.content=n.decode(c)}else if(l===D0.BIN){let c=_l+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Md=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Td[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Td[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],p=Xo[h.componentType];c[f]=p.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let _=p.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}f(p)},a,c,On,h)})})}},Sd=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bd=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},Xu=class extends os{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,p=h*f,g=e*c,_=g-c,m=-2*p+3*h,x=p-h,M=1-m,T=x-h+f;for(let b=0;b!==a;b++){let S=o[_+b+a],y=o[_+b+l]*u,d=o[g+b+a],v=o[g+b]*u;r[b]=M*S+T*y+m*d+x*v}return r}},UM=new Zt,wd=class extends Xu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return UM.fromArray(r).normalize().toArray(r),r}},Ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},U0={9728:Gt,9729:dn,9984:Oo,9985:Zc,9986:rl,9987:us},F0={33071:Si,33648:yo,10497:or},Qf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Td={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},FM={CUBICSPLINE:void 0,LINEAR:Fr,STEP:Ur},ed={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function OM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ls})),i.DefaultMaterial}function Kr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ms(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function BM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function kM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zM(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+td(t.attributes):e=i.indices+":"+td(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+td(i.targets[n]);return e}function td(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ad(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function GM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var VM=new ot,Ed=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new DM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ja(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new nl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Kr(r,a,s),ms(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Hs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Qf[s.type],a=Xo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ln(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Qf[s.type],c=Xo[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(p&&p!==f){let x=Math.floor(h/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,T=t.cache.get(M);T||(_=new c(a,x*p,s.count*p/u),T=new Ao(_,p/u),t.cache.add(M,T)),m=new Eo(T,l,h%p/u,g)}else a===null?_=new c(s.count*l):_=new c(a,h,s.count*l),m=new ln(_,l,g);if(s.sparse!==void 0){let x=Qf.SCALAR,M=Xo[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,S=new M(o[1],T,s.sparse.count*x),y=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new ln(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let d=0,v=S.length;d<v;d++){let A=S[d];if(m.setX(A,y[d*l]),l>=2&&m.setY(A,y[d*l+1]),l>=3&&m.setZ(A,y[d*l+2]),l>=4&&m.setW(A,y[d*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=U0[h.magFilter]||dn,u.minFilter=U0[h.minFilter]||us,u.wrapS=F0[h.wrapS]||or,u.wrapT=F0[h.wrapT]||or,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==dn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(p,g){t.parse(h,p,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let p=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(p,g){let _=p;t.isImageBitmapLoader===!0&&(_=function(m){let x=new _n(m);x.needsUpdate=!0,p(x)}),t.load(Hs.resolveURL(h,r.path),_,void 0,g)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),ms(h,o),h.userData.mimeType=o.mimeType||GM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Io,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Co,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Vi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let f=s[_t.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new it(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],On),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,hn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Pn);let u=r.alphaMode||ed.OPAQUE;if(u===ed.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ed.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ss&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==ss&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ss){let f=r.emissiveFactor;a.emissive=new it().setRGB(f[0],f[1],f[2],On)}return r.emissiveTexture!==void 0&&o!==ss&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,hn)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),ms(f,r),t.associations.set(f,{materials:e}),r.extensions&&Kr(s,f,r),f})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return O0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=zM(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=O0(new Bn,c,t),c.mode===Ri.TRIANGLE_STRIP?h=h.then(p=>jf(p,fl)):c.mode===Ri.TRIANGLE_FAN&&(h=h.then(p=>jf(p,ko))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?OM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let p=0,g=u.length;p<g;p++){let _=u[p],m=o[p],x,M=c[p];if(m.mode===Ri.TRIANGLES||m.mode===Ri.TRIANGLE_STRIP||m.mode===Ri.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=T&&b?new ui(_,M):new rn(_,M),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===Ri.LINES)x=new Ga(_,M);else if(m.mode===Ri.LINE_STRIP)x=new kr(_,M);else if(m.mode===Ri.LINE_LOOP)x=new Va(_,M);else if(m.mode===Ri.POINTS)x=new Ha(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&kM(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),ms(x,r),m.extensions&&Kr(s,x,m),t.assignFinalMaterial(x),f.push(x)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Kr(s,f[0],r),f[0];let h=new fn;r.extensions&&Kr(s,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(Du.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ms(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new ot;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new hi(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let p=s.channels[f],g=s.samplers[p.sampler],_=p.target,m=_.node,x=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],p=f[1],g=f[2],_=f[3],m=f[4],x=[];for(let T=0,b=h.length;T<b;T++){let S=h[T],y=p[T],d=g[T],v=_[T],A=m[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let I=n._createAnimationTracks(S,y,d,v,A);if(I)for(let L=0;L<I.length;L++)x.push(I[L])}let M=new $a(r,void 0,x);return ms(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,VM)});for(let p=0,g=f.length;p<g;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){let p=u.userData.pivot,g=f[0];u.pivot=new q().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new $n:c.length>1?u=new fn:c.length===1?u=c[0]:u=new Qt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),ms(u,r),r.extensions&&Kr(n,u,r),r.matrix!==void 0){let f=new ot;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new fn;n.name&&(r.name=s.createUniqueName(n.name)),ms(r,n),n.extensions&&Kr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(L0(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,p]of s.associations)(h instanceof kn||h instanceof _n)&&f.set(h,p);return u.traverse(h=>{let p=s.associations.get(h);p!=null&&f.set(h,p)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}fr[r.path]===fr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(fr[r.path]){case fr.weights:u=Bs;break;case fr.rotation:u=ks;break;case fr.translation:case fr.scale:u=cr;break;default:n.itemSize===1?u=Bs:u=cr;break}let f=s.interpolation!==void 0?FM[s.interpolation]:Fr,h=this._getArrayFromAccessor(n);for(let p=0,g=l.length;p<g;p++){let _=new u(l[p]+"."+fr[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ad(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ks?wd:Xu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HM(i,e,t){let n=e.attributes,s=new ci;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new q(l[0],l[1],l[2]),new q(c[0],c[1],c[2])),a.normalized){let u=Ad(Xo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new q,l=new q;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let _=Ad(Xo[h.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function O0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Td[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return xt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),ms(i,e),HM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?BM(i,e.targets,t):i})}var{sin:Xt,cos:qu,max:qo,min:Pd,abs:Cd,hypot:Id,PI:gs}=Math,Ci=(i=0,e=0,t=0)=>new q(i,e,t),Yo=i=>Pd(1,qo(0,i)),vt=i=>Yo(i)**2*(3-2*Yo(i)),G0=[],WM=new dr;async function V0(i){let e=[2,5,0,3,4,6,1,14];async function t(){for(;e.length;){let n=e.shift(),s=await WM.loadAsync(Yn[n]+".glb");G0[n]=XM(s.scene.children[0],n),i()}}await Promise.all([t(),t(),t()])}var k0=[[[.33,.45,.123,1.22,.075,1.04],[.07,.46,.111,.53,.08,1.3],[-.19,.46,.11,-1.06,.062,1.29]],[[.68,.31,.15,1.12,.035,.86],[.32,.31,.15,.165,.04,.98],[.01,.35,.16,-.68,.052,.79]],[[.11,.58,.1,.92,.04,1.31],[-.15,.5,.1,-1.43,.04,1.25]],[[.41,.44,.37,1.37,.03,1.24],[-.02,.47,.37,.49,.045,1.44],[-.89,.44,.39,-1.7,.17,1.47]],[[.21,.46,.37,.91,.033,1.14],[-.19,.4,.36,-.76,.026,1.15],[-.75,.42,.31,-1.76,.07,.92]],[[.59,.52,.23,1.26,.08,1.06],[.23,.51,.22,.46,.07,1.32],[-.05,.48,.18,-.58,.05,1.24]],[[.51,.58,.3,2.03,.038,.98],[.31,.59,.36,1.18,.29,1.83],[.03,.6,.365,-1.1,.31,1.78],[-.19,.59,.39,-2.04,.033,.96]]];function XM(i,e){let t=e===14,n=t?4:e,s=i.geometry,r=i.material,o=s.attributes.position,a=[],l=[],c=[];r.roughness=[.31,.32,.41,.24,.23,.33,.77][n],r.metalness=n===6?.02:.11,r.map.anisotropy=4,t&&(r.roughness=.29,r.metalness=.12);let u=(...S)=>a.push(Ci(...S))-1,f=u(),h=u(n===5?-.21:0,.52,0),p=u(-1.06,.55,0),g=u(t?.3:n===2?1.01:.49,.5,0);for(let S of[-1,1]){for(let[d,[v,A,I,L,U,C]]of k0[n].entries()){let D=u(v,A,I*S),F=u((L+v)*.5,A+(n===6?.36:.124),(C+I)*.5*S);c.push({s:S,j:d,hip:D,knee:F,foot:Ci(L,U,C*S)})}let y=t?[.762,.504,.273]:[[1.09,.46,.09],[-1.34,.32,.165],[1.14,1.06,.06],[.63,.45,.14],[.782,.486,.26],[.09,.64,.242],[.68,.55,.15]][n];l.push({s:S,arm:u(y[0],y[1],y[2]*S),grip:u(n===2?1.731:.77,n===2?.73:.55,S*(n===2?.24:.162)),antenna:t?u(.728,.47,S*.406):n===2?u(1.49,1.39,-.21+.058*S):u(1.03,.56,.122*S)})}let _=new Uint16Array(o.count*4),m=new Float32Array(o.count*4);for(let S=0;S<o.count;S++){let y=o.getX(S),d=o.getY(S),v=o.getZ(S),A=Cd(v),I=v>0?1:0,L=l[I],U=S*4,C=(Z,ce=1,he=f)=>{_[U]=Z,m[U]=ce,_[U+1]=he,m[U+1]=1-ce};C(f);let D=-1,F=0;if(t){if(S<2535)continue;if(S<6135){C(g);continue}if(S<7069){C(L.antenna);continue}if(S>=13202){C(L.arm);continue}D=S<9129?0:S<11139?1:2,F=vt((A-.17)/.21)}else if(n===0){if(y>.91&&d>.19&&(d>.68||A>.296)){C(L.antenna,vt((y-.91)/.21),g);continue}if(y>.6&&A<.29){C(g,vt((y-.6)/.2));continue}if(y<-.45&&A<.38){C(h,vt((-y-.45)/.29));continue}D=y<-.03?2:y<.18+.405*A?1:0,F=vt((A-.153)/.132)}else if(n===1){if(y<-1.26){C(L.arm,vt((-y-1.26)/.22),h);continue}if(y<-.22&&A<.328){C(h,vt((-y-.22)/.51));continue}if(y>1.24){C(L.antenna,vt((y-1.24)/.16));continue}D=y<.03?2:y<.52+.061*A?1:0,F=vt((A-.2)/.17)}else if(n===2){if(d>1.394){C(g);continue}if(y>.99&&d<1.122){let Z=vt((1.106-d)/.23);y>1.64||y>1.52&&d<.51?C(L.grip,vt((y-1.64)/.169),L.arm):C(L.arm,Z,g);continue}if(y>.313&&A<.245){C(g,vt((y-.313)/.77));continue}D=y<0?1:0,F=vt((A-.118)/.16)}else if(n===3){if(y>.53&&A<.44){C(g,vt((y-.53)/.27));continue}D=y<-.378?2:y<.236+.274*A?1:0,F=vt((A-.416)/.24)*vt((.84-d)/.22)}else if(n===4){if(y>.695&&A<.663){C(L.arm,vt((y-.691)/.22));continue}if(y>.686&&A<.925){C(L.antenna);continue}D=y<-.67?2:y<0?1:0,F=vt((A-.37)/.193)}else if(n===5){if(y<.2&&A>.22-y*.2&&d>.52-.18*y*.31||v>0&&y>.12&&y<1.51&&A>.29+y*.38&&d>.41){C(L.arm,vt((A-.19)/.18));continue}if(y<-.28&&A<.508){y<-.97?C(p,vt((-y-.97)/.34),h):C(h,vt((-y-.28)/.217));continue}if(y>1.1&&d>.63){C(L.antenna,vt((y-1.08)/.39));continue}D=y<.04?2:y<.57?1:0,F=vt((A-.23)/.22)}else{if(y>.61&&A<.429){C(L.arm,vt((y-.61)/.32));continue}if(y<-.41&&A<.532){C(h,vt((-y-.41)/.43));continue}D=y>.199+A*.88?0:y>.147?1:y>.064-A*.906?2:3,F=vt((A-.36)/.24)}let O=c[D+I*k0[n].length],H=a[O.hip],B=a[O.knee],G=vt((Id(A-Cd(H.z),y-H.x)/Id(B.z-H.z,B.x-H.x)-.64)/.77);_[U]=O.hip,_[U+1]=O.knee,m[U]=F*(1-G),m[U+1]=F*G,m[U+2]=1-F}let x=new Map,M=Array.from({length:o.count},()=>new Set),T=s.index.array;for(let S=0;S<o.count;S++){let y=[o.getX(S),o.getY(S),o.getZ(S)].join(",");x.has(y)?M[S]=M[x.get(y)]:x.set(y,S)}for(let S=0;S<T.length;S+=3)for(let y=0;y<3;y++){let d=T[S+y],v=T[S+(y+1)%3];M[d].add(v),M[v].add(d)}let b=new Float32Array(a.length);for(let S=0;S<3;S++){let y=m.slice(),d=_.slice();for(let v=0;v<o.count;v++){if(!M[v].size)continue;b.fill(0);for(let I of M[v])for(let L=I*4;L<I*4+4;L++)b[d[L]]+=y[L];for(let I=v*4;I<v*4+4;I++)b[d[I]]+=y[I]*M[v].size*.68;let A=0;for(let I=v*4;I<v*4+4;I++){let L=0;for(let U=1;U<b.length;U++)b[U]>b[L]&&(L=U);_[I]=L,m[I]=b[L],A+=m[I],b[L]=0}for(let I=v*4;I<v*4+4;I++)m[I]/=A}}return s.setAttribute("skinIndex",new Ti(_,4)),s.setAttribute("skinWeight",new Dt(m,4)),{geo:s,mat:r,pivots:a,legs:c,body:f,abd:h,head:g,tip:p,ext:l}}var z0=i=>Pd(.105,qo(-.067,.131-.15*i)),Rd=new Map;function Yu(i,e,t,n,s){let r=e*10+t;if(!Rd.has(r)){let a=new lr(n.map(u=>Ci(...u))),l=new Gr(a,12,s,8,!1),c=l.attributes.position;for(let u=0;u<c.count;u++){let f=Math.floor(u/9)/12,h=a.getPointAt(f),p=Ci().fromBufferAttribute(c,u);p.lerp(h,f*f),c.setXYZ(u,...p.toArray())}l.computeVertexNormals(),Rd.set(r,new rn(l,new Vi({roughness:.25,color:e===5?7287313:3281928})))}let o=Rd.get(r).clone();return i.add(o),o}function H0(i,e=G0[i]){let t=i===14,n=t?4:i,{geo:s,mat:r,pivots:o,legs:a,body:l,head:c,abd:u,tip:f,ext:h}=e,p=new fn,g=new ui(s,r),_=o.map(C=>{let D=new $n;return D.position.copy(C),g.add(D),D});g.frustumCulled=!1,p.add(g),g.updateMatrixWorld(!0);let m=new hi(_);g.bind(m);let x=.145,M=a.map(()=>({start:-1,first:!0}));n===5&&Yu(_[f],5,0,[[-.56,.045,0],[-.78,.021,0],[-1.08,-.099,0]],.041);for(let{s:C,arm:D,antenna:F}of h)n===2&&Yu(_[F],2,C,[[0,0,0],[.13,.19,.05*C],[.35,.34,.14*C],[.68,.45,.29*C]],.014),n===0&&Yu(_[D],0,C,[[0,.02,0],[.18,-.036,C*.073],[.31,-.063,-C*.068]],.067),n===6&&Yu(_[D],6,C,[[.146,.017,0],[.319,-.108,C*.023],[.25,-.388,-C*.083]],.083);let T=(C,D=l)=>{let F=_[C],O=_[D];return F.position.subVectors(o[C],o[D]).applyQuaternion(O.quaternion).add(O.position),F.rotation.copy(O.rotation),F},b=a.map(({hip:C,knee:D,foot:F})=>{let O=Ci().subVectors(o[D],o[C]),H=Ci().subVectors(F,o[D]),B=O.length(),G=H.length(),Z=Ci().addVectors(O,H).normalize(),ce=O.clone().addScaledVector(Z,-O.dot(Z)).normalize();return{a:B,b:G,pole:ce,A:O.normalize(),B:H.normalize()}}),S=Ci(),y=Ci(),d=Ci(),v=Ci(),A=Ci(),I=new Zt;function L(C,D,F,O,H,B,G){let Z=b[C];S.copy(O),S.x+=H,S.y+=B,S.z+=G,S.sub(D.position);let ce=qo(Cd(Z.a-Z.b)+.001,Pd(Z.a+Z.b-3e-4,S.length()));S.normalize(),y.copy(Z.pole).applyQuaternion(D.quaternion),y.addScaledVector(S,-S.dot(y)).normalize();let he=(ce*ce+Z.a*Z.a-Z.b*Z.b)/(2*ce);d.copy(S).multiplyScalar(he).addScaledVector(y,Math.sqrt(qo(0,Z.a*Z.a-he*he))),A.copy(Z.A).applyQuaternion(D.quaternion),I.setFromUnitVectors(A,v.copy(d).normalize()),D.quaternion.premultiply(I),F.position.copy(D.position).add(d),A.copy(Z.B).applyQuaternion(D.quaternion),v.copy(S).multiplyScalar(ce).sub(d).normalize(),F.quaternion.copy(D.quaternion).premultiply(I.setFromUnitVectors(A,v))}function U(C,D){let F=C.a,O=C.step,H=Yo(C.speed/40),B=C.wind||0,G=C.atk||0,Z=_[l],ce=(C.hit||0)*4,he=!!C.special,ye=he&&!C.lock&&C.act!=null,Y=ye?Yo(C.act):0,ge=(me,P)=>vt((Y-me)/(P-me)),de=(me,P,K,le)=>ye?ge(me,P)*(1-ge(K,le)):0,Ee=C.style||0,z=Ee===1,re=Ee===2&&!he,Q=Ee===3,W=C.side||(C.id%2===0?-1:1),oe=he?0:C.beat||0,De=!C.lock&&re?Xt(gs*vt((1-G)/.372)):0,Be=C.lock?0:Xt(gs*vt((1-G)/.61)),ke=z?W*(B-.22*G-.74*Be):0,$e=ye?1-ge(n===5?.53:n===3?.42:t?.57:.728,n===5?.817:n===3?.71:t?.85:.92):0,et=ye?$e:G*(2-G),ze=et*(1-.49*De)+.18*oe,rt=de(.01,.23,.65,.92),ee=Xt(gs*Y*11)*de(.065,.18,.63,.81),Se=de(.21,.56,.615,.876),Ie=de(.051,.251,.305,.474),Fe=de(.216,.44,.482,.835),N=de(.381,.583,.68,.915),be=de(.031,.143,.626,.764),_e=de(.685,.813,.872,1),Ce=qo(et,oe)*(1-.71*De),J=C.lock?Xt(gs*G):0,fe=[.29,-.24,.16,.16,.16,-.37,.53][n]*ze-B*.119,Re=.019*H*qu(O*2)+.012*Xt(D*5),Te=.022*Xt(O)*H,R=[-.13,.055,-.127,.46,.093,.25,-.235][n]*ze,w=.034*Xt(O)*H+ce*.12,k=.02*H*Xt(O);!t&&n!==6&&(k+=.29*ke,Te-=.11*ke,w+=.14*ke,re&&(fe+=(n===1||n===5?-1:1)*(.17*oe-.11*De),R+=.095*(De-oe))),ye&&(n===0&&(fe-=.374*rt+.06*ee,R+=.26*rt,w+=.108*ee,Te+=.08*ee),n===1&&(R-=.128*Se,Re+=.21*Se,w-=W*.18*Se,Te-=W*.21*Se),n===2&&(fe-=.28*rt,R+=.222*rt,w+=W*.124*ee,Re+=.071*rt),n===4&&!t&&(k+=W*.22*ee,w+=.23*Se,R+=.165*Se),n===5&&(w+=.52*W*N,R+=.17*N,Re+=.175*N,Te+=.224*W*N)),n===3&&(R-=.235*B-.109*oe,w+=W*(z?.47:.18)*ze,Re+=.312*ze+.094*B+.115*oe),he&&n===3&&(R-=.46*ze,Re-=.312*ze,w-=.18*W*ze,R+=.688*Fe-.117*Ie,Re+=.472*Fe+.049*Ie,w+=.17*W*Fe,fe-=.114*Fe);let ue=n===6?(Q?.72:z?.19:re?.32:.48)*B:0;n===6&&(fe+=.151*oe-.115*De-.122*ue,Re+=ue*.76+J*(Q?.39:.26)+.14*De+.084*ze,R+=ue+.24*De-.062*oe,w+=.181*ke+W*.156*(oe-De),k+=.39*ke+W*.212*(oe-De),Te-=.266*ke,ye&&(fe-=.092*be+.195*_e,Re+=.058*be+.186*_e,w+=.077*ee,R+=.059*be+.254*_e,k-=W*.092*ee,Te+=.054*ee)),n===5&&(fe-=.107*B,Re+=.36*B+.38*ze+.2*De,R+=.068*qu(13*D));let $=t&&!C.lock?Yo((1-G)*.53):0,xe=he&&t?de(.027,.215,.583,.859):t&&!C.lock?vt($/.13)*(1-vt(($-.165)/.31)):0;t?(fe=.173*ze-(Q?.21:.11)*B-.066*xe+.112*oe,Re+=(Q?.209:.082)*xe-.041*B+.068*oe+.065*De,w+=W*(z?.31:.09)*xe+.12*ke,R=-(Q?.102:.072)*B-.026*ze+(Q?.315:z?.102:.194)*xe+.121*oe,k+=W*(z?-.194:-.047)*xe+.253*ke,Te-=.104*ke,ye&&(w+=W*(-.179*Ie+.218*N),k+=W*(.239*Ie-.153*N),R-=.196*xe+.113*N,Te+=W*(.096*Ie-.118*N))):n===4&&(Re+=.13*Ce,w+=.146*Ce*Xt(D*26),k+=.14*Ce*Xt(D*29)),Z.position.set(fe,Re-.08*ce,Te),Z.rotation.set(w,k,R);let ve=T(u),se=T(c);t&&(se.rotation.z+=-.069*B+.151*xe+.022*Xt(2.8*D)*(1-ze-B),se.rotation.y-=W*(z?.136:.059)*xe-.099*ke,se.rotation.z+=.091*oe-.037*De,ye&&(se.rotation.y+=W*(.096*Ie-.155*N),se.rotation.z-=.079*xe)),n===1&&(ve.rotation.z-=.49*B+.18*ze,ve.rotation.y+=.19*Xt(D*4)*(1-ze)-.26*ke,ve.rotation.z-=.15*oe+.312*Se,ve.rotation.y+=W*(.41*Ie-.33*N)),n===5?(ve.rotation.z+=.22*B+.17*ze-.19*De,ve.rotation.y-=.35*ke,T(f,u).rotation.z+=.26*ze+.15*oe+.263*N-.137*Ie):T(f,u),n===3&&(se.rotation.z+=(he?.133*Fe-.094*Ie:.12*G)-.14*B+.11*oe-.14*De),n===6&&(ve.rotation.z-=.34*ue+.113*ze,ve.rotation.y-=.28*ke+.213*ee,ve.rotation.z+=.135*be-.147*_e),n===2&&(se.rotation.z+=.18*B-.068*ze),n===0&&(se.rotation.z+=B*.114-.077*ze,ve.rotation.y+=.118*Xt(O)-.26*ke,se.rotation.y+=.16*ke);for(let{s:me,arm:P,grip:K,antenna:le}of h){let pe=T(P,t?c:n===1?u:n===0||n===2?c:l),Ae=T(le,c);if(Ae.rotation.y+=me*(.145*Xt(D*8+me)+.099*B),Ae.rotation.z+=.13*Xt(D*6+me),n===0&&(pe.rotation.y+=me*(.37*Ce-.56*B+.077*rt+.046*ee)),n===1&&(pe.rotation.y+=me*(.34*B-.39*Ce-.202*Se)),n===2){let we=me===W,Pe=(C.lock||ye?ze:G*G)*(z&&!we?.32:re&&!we?.22:1)+oe*(we?.08:.83);z&&(pe.rotation.y+=we?.34*ke:-.11*ke),pe.rotation.z+=.44*Pe-.38*B,pe.rotation.y+=me*(.145*Ce-.31*B);let te=T(K,P);if(te.rotation.z+=C.lock?1.04*Xt(gs*ze)-.75*ze**4:-.75*ze,ye){let Xe=we?de(.047,.267,.646,.873):de(.283,.475,.711,.93),Oe=we?0:de(.028,.146,.245,.365);pe.rotation.z-=.68*Xe-.232*Oe,pe.rotation.y+=me*(.142*Xe-.246*Oe);let Le=te.rotation.z;T(K,P),te.rotation.z=Le-.544*Xe+1.068*Oe}}if(t){let we=-.057+.015*Xt(3.7*D);C.lock&&(x=C.lock.r?z0(C.lock.r/C.r):.145),C.held&&(x=z0(C.held.r/C.r));let Pe=x,te=C.lock?-.35+(Pe+.35)*vt((G-.19)/.81):we+(Pe-we)*(1-vt(($-.105)/.176))-.12*xe*vt(($-.12)/.065),Xe=ye?we+(Pe-we)*(1-ge(.523,.608))-.335*de(.521,.62,.692,.927):C.lock?we+(te-we)*vt((B+G)*1.3):te,Oe=Q?.175:z&&me===W?.15:0;pe.rotateY(me*(Xe-Oe*B-.318*De+.201*oe)),pe.rotateZ(.024*xe),Ae.rotateX(-me*.44*B)}else n===4&&(pe.rotation.y+=me*(.42*Ce-.44*B+.118*Se),pe.rotation.z+=.085*Ce+.047*ee);n===5&&(pe.rotation.x+=me*(.07+.405*Xt(94*D)),pe.rotation.y+=me*.18*Xt(94*D+.6)),n===6&&(pe.rotation.y+=me*(.198*Ce-.47*B-.34*De)+ke*.125,pe.rotation.z+=.246*B-.187*Ce+.24*De-.087*oe+.125*ee+.251*_e)}let j=qu(F),Me=Xt(F);a.forEach(({s:me,j:P,hip:K,knee:le,foot:pe},Ae)=>{let we=T(K),Pe=_[le],te=M[Ae],Xe=C.x+C.r*(j*pe.x-Me*pe.z),Oe=C.y+C.r*(Me*pe.x+j*pe.z),Le=Id(te.x-Xe,te.z-Oe)/C.r;(te.first||Le>1.07)&&(te.x=Xe,te.z=Oe,te.first=!1,te.start=-1),te.start<0&&(Le>.083&&Xt(O+gs*P+me*gs*.5)>.03||Le>.42)&&(te.start=D,te.ox=te.x,te.oz=te.z,te.tx=Xe+j*C.r*H*.184*(n===1?-1:1),te.tz=Oe+Me*C.r*H*.184*(n===1?-1:1));let nt=te.start<0?1:Yo((D-te.start)/.118);te.start>=0&&(te.x=te.ox+(te.tx-te.ox)*vt(nt),te.z=te.oz+(te.tz-te.oz)*vt(nt),nt>=1&&(te.start=-1));let St=(te.x-C.x)/C.r,Mt=(te.z-C.y)/C.r,wt=.159*Xt(nt*gs)+(C.up?.205:0),Ct=St*j+Mt*Me-pe.x,Tt=Mt*j-St*Me-pe.z;if(t&&(P===0?(wt+=(Q?.66:.176)*xe+.135*J+.096*oe,Ct+=.14*ze-.123*B,Tt+=me*.12*B-.12*ke):P===2&&(Ct-=.106*B,Tt+=me*.092*B)),n===6&&P<2){let kt=me===W,Yt=z?kt?1.32:.43:Q?1.64:re?kt?1.04:.78:1,on=re?(kt?.16:.71)*De:0;wt+=B*(P?.64:1.18)*Yt+.316*J+on,Ct+=.51*ze-(P?.24:.53)*B*Yt-.19*on,Tt+=me*((P?.07:.21)*B-.29*ze)+ke*(kt?-.54:-.25),Q&&(Tt+=me*(P?.231:-.11)*B,Ct-=.26*B),re&&(Ct+=.286*(kt?et-oe:oe-et),Tt+=W*.198*(oe-De))}if(n===6&&P>=2){let kt=(P===3?.51:.39)*et+.252*oe-.112*De;Ct+=kt,Tt+=me*(.061*B-.093*et),wt+=J*(P===3?.183:.248)+.056*Be}if(ye&&t){let kt=me===W,Yt=kt?de(.174,.347,.479,.671):de(.321,.476,.598,.811);Tt+=W*(P===2?-.5:P===0?.42:.14)*Yt,Ct-=me*W*.248*Yt,wt+=(P===0?.233:.145)*Yt}if(ye&&n===6){let kt=me===W;if(P<2){let Yt=de(kt?.004:.045,kt?.132:.19,.684,.852);wt+=(P===0?.324:.16)*Yt+.44*_e,Tt-=me*(P===0?.39:.883)*Yt,Ct-=(P===0?.588:.25)*Yt+.36*_e}else{let Yt=2*gs*(Y*4.55+(kt?0:.5)),on=.5+.5*Xt(Yt);wt+=be*(P===3?.56:.223)*on,Ct+=be*(P===3?.42:.214)*qu(Yt),Tt-=me*be*(P===3?.438:.385)*on,wt+=.112*_e}}if(ye&&n===3&&P===0&&(wt+=.78*Fe,Ct-=.284*Fe),ye&&n===0&&(Ct-=.213*rt,wt+=.137*qo(0,Xt(gs*Y*9+3*P+me*1.5))*rt),n===6||t){L(Ae,we,Pe,pe,Ct,wt,Tt);return}if(n===5){we.rotation.x+=me*.06*Xt(D*14+Ae),T(le,K);return}we.rotation.y+=-me*Ct*.56,we.rotation.x-=me*wt*.29,Pe.rotation.set(-me*wt*.26,-me*Ct*.31,0),Pe.position.subVectors(o[le],pe).applyQuaternion(Pe.quaternion).add(pe),Pe.position.x+=Ct,Pe.position.z+=Tt,Pe.position.y+=wt})}return{root:p,pose:U,dispose(){m.dispose()}}}var{cos:Zu,sin:Ut,sqrt:Ld,atan2:jr,abs:kT,min:Zo,max:xs,PI:Jr}=Math,pr=i=>Zo(1,xs(0,i)),gt=i=>(i=pr(i),i*i*(3-2*i)),vl=(...i)=>new q(...i),fi=68,$r=.1,zT=$r*fi;function W0(i){let e=gt((i-.12)/2.34),t=(1-.31*gt((i-3.56)/1.92))*(1-.992*gt((i-4.98)/1.9)),n=1-gt(i/.37),s=.024*Math.exp(-((i-.63)**2)/.16);return[(.152+.115*e-.026*n+s)*t,(.178+.135*e-.041*n+.4*s)*t]}var yl=35;function qM(){let i=Array.from({length:fi+1},()=>vl()),e=i.map(()=>new Zt),t=new Kn,n=new Float64Array(fi),s=n.slice(),r=n.slice();function o(a,l,c,u,f,h,p,g={}){let _=g.side||1,m=g.style===1,x=g.style===3,M=g.style===2,T=g.release||0,b=g.beat||0,S=M?gt(T/.15)*(1-gt((T-.15)/.18)):0,y=m?_*(u-.36*Ut(Jr*T)):0,d=x?u:0,v=Ut(Jr*T)*f;f=pr(f*(1-.54*S)+b*.275),u=pr(u+.57*S);let A=1-xs(u,f),I=.852+.035*Ut(2.35*a)*A+.278*u-.318*f+.074*h+.354*d-(m?.29*u:0)+.092*b-.22*c,L=.138-.39*u+1.411*f-.16*h-.167*d+.061*Ut(l*.69)*A,U=.038*Ut(l*1.25)+.088*u-.122*p-.38*y+.104*b*_-.084*d,C=.006+.029*Ut(a*2.7)+.084*u-.1*f+.12*h+.126*d+.114*b-.14*v,D=.156*Ut(l+.32)*(1-f)+.046*u-.034-.355*y+.055*b*_,F=.131*Ut(l-.33)*(1-f)+.048*u+.445*y+.079*b*_;i[0].set(L,I,F),e[0].setFromEuler(t.set(U,D,C,"YZX"));let O=0,H=1.91+.53*u-.29*f+.34*d;for(let Q=0;Q<=fi;Q++){let W=Q*$r,oe=W0(W)[0]*.887+.005,De=gt((W-.045)/H);i[Q].y=(I-C*W*(1-De))*(1-De)+oe*De,Q&&(n[Q-1]=i[Q].y-i[Q-1].y,s[Q-1]=Ld(xs(1e-5,$r*$r-n[Q-1]**2)),Q<=yl&&(O+=s[Q-1]))}let B=-1.72+.072*c*Ut(l-2.9),G=.02+.134*c*Ut(l-1.7),Z=L-B,ce=G-F,he=Ld(Z*Z+ce*ce),ye=0;for(let Q=0;Q<yl;Q++){let W=(ye+.5*s[Q])/O;r[Q]=Ut(W*2*Jr)*(.94-.125*Zu(l*.81))+.23*Ut(W*Jr*3.1)*Ut(.84*l)+.076*Ut(W*4*Jr)+.105*y*Ut(W*Jr*2.9),ye+=s[Q]}let Y=0,ge=2.7,de=0,Ee=0;for(let Q=0;Q<10;Q++){let W=(Y+ge)/2;de=Ee=0;for(let oe=0;oe<yl;oe++){let De=W*r[oe];de+=s[oe]*Zu(De),Ee+=s[oe]*Ut(De)}de*de+Ee*Ee>he*he?Y=W:ge=W}let z=jr(ce,Z)-jr(Ee,de),re=(Y+ge)*.5;for(let Q=0;Q<fi;Q++){let W=$r*(Q+.5),oe=W-yl*$r,De=Q<yl?z+re*r[Q]:z*(1-gt(oe/.66))-3.932*gt(oe/2.83)+.16*Ut(l*.67-oe*2.1)*gt(oe/.59)+gt((oe-2.38)/.9)*(.35*Ut(l*2.83-2.2*oe)+.51*u),Be=1.14*Ut(2.26*W-l)+.14*Ut(4.82*W-1.4*l),ke=c*gt(W/1.25),$e=De*(1-ke)+Be*ke,et=$e+(D-$e)*(1-gt(W/.33));i[Q+1].x=i[Q].x-s[Q]*Zu(et),i[Q+1].z=i[Q].z+s[Q]*Ut(et)}for(let Q=1;Q<=fi;Q++){let W=i[Q-1],oe=i[Zo(fi,Q+1)],De=W.x-oe.x,Be=oe.z-W.z;e[Q].setFromEuler(t.set(U*(1-gt(Q/13))+.015*Ut(l-.14*Q),jr(Be,De),jr(W.y-oe.y,Ld(De*De+Be*Be)),"YZX"))}}return o(0,0,0,0,0,0,0),{p:i,q:e,pose:o}}function YM(i,e,t,n){let s=n.act,r=gt(s/.165)*(1-gt((s-.78)/.22));if(!r)return;let o=n.side||1,a=gt((s-.15)/.32)*(1-gt((s-.76)/.18)),l=Math.exp(-(((s-.59)/.062)**2)),c=.86+.28*pr(((n.ratio||.72)-.65)/.63)-.105*a-.045*l,u=5.98+5.65*gt((s-.045)/.43)*(1-gt((s-.75)/.25)),f=1.5*Jr,h=c*(u-f),p=vl(),g=vl(),_=new Kn,m=new Zt;for(let x=0;x<=fi;x++){let M=x*$r,T=u-M/c,b=xs(f,T),S=xs(0,M-h),y=W0(M)[0]*.886+.006,d=.44+.54*a+.14*gt((n.ratio||.72)-.5)-.17*l,v=y+d*(1-gt(M/4.99))+.087*l*(1-gt(M/1.33)),A=.04*Ut(t*6.3-M*2.72),I=c+.044*Ut(1.81*M-1.2*t)-.173*(1-gt(M/.93))*a;p.set(.78+I*Zu(b)-S+.32*S*gt(S/3),v,-o*(I*Ut(b)+A-.82*gt(S/3)*Ut(S*1.34)));let L=r*(1-.4*gt(M/4.2)*(1-r));if(i[x].lerp(p,L),x){g.subVectors(i[x],i[x-1]),g.lengthSq()<1e-6&&g.set(-1,0,0);let U=g.length();g.multiplyScalar(xs(.088,Zo(.114,U))/U),i[x].copy(i[x-1]).add(g),i[x].y=xs(y,i[x].y)}}for(let x=0;x<=fi;x++){let M=i[xs(0,x-1)],T=i[Zo(fi,x+1)],b=M.x-T.x,S=T.z-M.z,y=jr(S,b),d=jr(M.y-T.y,Math.hypot(b,S)),v=(1-gt(x/7))*a;if(m.setFromEuler(_.set(o*.12*v,y,d,"YZX")),v){let A=jr(i[x].z,.78-i[x].x);m.slerp(new Zt().setFromEuler(_.set(-.15*o,A,-.29-.44*l,"YZX")),v*.88)}e[x].slerp(m,gt(r*2.3))}}var Nd=new WeakMap;function ZM(i){let e=i.geometry;if(Nd.has(e))return Nd.get(e);let t=e.getAttribute("_ring"),n=t.count,s=new Float32Array(n*4),r=new Uint16Array(n*4);for(let a=0;a<n;a++){let l=t.getX(a),c=Math.floor(l);if(l<0){r[4*a]=0,r[4*a+1]=fi+1,s[4*a]=1+l,s[4*a+1]=-l;continue}r[4*a]=c,s[4*a]=1-(l-c),r[4*a+1]=Zo(fi+3,c+1),s[4*a+1]=l-c}e.setAttribute("skinWeight",new ln(s,4)),e.setAttribute("skinIndex",new ln(r,4));let o={geo:e};return Nd.set(e,o),o}function X0(i){let{geo:e}=ZM(i),t=new fn,n=i.material.clone(),s=new ui(e,n);n.roughness=.52,n.metalness=.008,n.map.anisotropy=8,n.customProgramCacheKey=()=>"red-pit-viper-v14",n.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 facet = normalize(normal);
   float edgeV = pow(1.0-clamp(facet.z,0.0,1.0),3.);
   float varnish = smoothstep(0.014,0.32,diffuseColor.r);
   float lid = abs(facet.y-.23*facet.x-.42);
   float glint = (1.0-smoothstep(.004,.115,lid))*pow(1.0-abs(clamp(facet.x,-1.,1.)),1.75);
   float flank = max(0.,dot(facet,normalize(vec3(.72,.42,.52))));
   outgoingLight = outgoingLight * vec3(.954,.96,.974)
     + (.21+.79*varnish)*(.045*glint+.064*edgeV+.059*pow(flank,58.))*vec3(.7,.86,1.);
   #include <opaque_fragment>
  `)},n.userData.reptile=12,t.add(s),s.frustumCulled=!1;let{p:r,q:o,pose:a}=qM(),l=[];function c(y,d,v){let A=new $n;return A.name=y,A.position.copy(d),A.quaternion.copy(v),s.add(A),l.push(A),A}r.forEach((y,d)=>c(d?"Spine."+d:"Skull",y,o[d]));let u=l[0],f=vl(0,0,1),h=new Zt,p=i.userData.hinges||[[.22,-.065,0],[.683,-.055,0],[.5,-.065,0]],g=["Mandible","Fang","Tongue"].map((y,d)=>{let v=vl(...p[d]),A=c(y,v.clone().applyQuaternion(o[0]).add(r[0]),o[0]);return{point:v,bone:A}}),_=i.userData.bindAngles||[0,0,0];for(let y=0;y<3;y++)g[y].bone.rotateZ(_[y]);let m=g[2].bone;m.scale.x=i.userData.bindTongue||1,s.updateMatrixWorld(!0);let x=new hi(l);s.bind(x);let M=-1,T=0,b=.02;function S(y,d){let v=M<0?0:Zo(.1,xs(0,d-M));M=d;let A=gt(y.atk||0),I=gt(y.wind||0),L=pr((y.grip||0)/.105),U=pr((y.hit||0)*4.7),C=pr((y.speed||0)/67)*(1-xs(I,A))*(y.up?0:1);b+=(C-b)*(1-Math.exp(-v*(C>b?4.5:9))),T+=v*(1.52+b*3.52),a(d,T,b,I,A,U,L,y),y.special&&y.act!=null&&YM(r,o,d,y);for(let he=0;he<=fi;he++)l[he].position.copy(r[he]),l[he].quaternion.copy(o[he]);let D=y.release||0,F=y.style===2?gt(D/.13)*(1-gt((D-.19)/.18)):0,O=y.special&&y.act!=null?.78*gt((y.act-.39)/.13)*(1-gt((y.act-.52)/.082)):0,H=pr(O+I*1.19+A*(y.lock?.85:.59)*(1-gt(D/.3))+.69*F+.1*L),B=(d*1.25+.64+(y.id||0)*.119)%3.04,G=gt(B/.14)*(1-gt((B-.43)/.16))*(1-gt(H*7)),Z=-.012-.805*H-.018*G-.008*Ut(3*d),ce=-1.421+1.421*gt(H*1.76);for(let he=0;he<3;he++){let{point:ye,bone:Y}=g[he];Y.position.copy(ye).applyQuaternion(u.quaternion).add(u.position),Y.quaternion.copy(u.quaternion).multiply(h.setFromAxisAngle(f,he===0?Z:he===1?ce:-.074+G*.091*Ut(55*d)))}m.scale.x=.08+G*(.85+.118*Ut(38*d))}return{root:t,pose:S,dispose(){x.dispose(),n.dispose()}}}var{sin:qt,cos:Qr,abs:mr,floor:KM,min:Dd,max:xr,hypot:JM,PI:_s,sqrt:$M}=Math,Ii=i=>Dd(1,xr(0,i)),gr=i=>Ii(i)**2*(3-2*Ii(i)),Kt=(i,e,t)=>gr((i-e)/(t-e)),en=(...i)=>new q(...i),q0=new WeakMap,jM=[[[[.44,.91,.36],[.277,.593,.68],[.67,.1,.62]],[[-.693,.524,.278],[-.32,.436,.839],[-.98,.237,.646]]],[[[.397,.325,.36],[.193,.237,.745],[.26,.118,1.041]],[[-.86,.29,.31],[-.989,.321,.59],[-1.113,.112,.915]]],[[[.47,.32,.115],[.449,.21,.394],[.76,.115,.56]],[[-.838,.288,.151],[-.98,.286,.437],[-.943,.116,.737]]]];function QM(i,e){let t=i.clone(),n=t.attributes.position,s=new Uint16Array(4*n.count),r=new Float32Array(s.length),o=[],a=[],l=[],c=(d,v,A=-1)=>o.push({name:d,pivot:v,parent:A})-1,u=c("Pelvis",e?en(-.46,.68,0):en(-.54,.38,0)),f=c("Thorax",e?en(-.03,.79,0):en(-.08,.39,0),u),h=c("Cervical",e?en(.36,.91,0):en(.51,.42,0),f),p=c("Skull",e?en(.52,1.01,0):en(.82,.44,0),h),g=c("Mandible",e?en(.66,1,0):en(1.219,.414,.018),p),_=e?c("Abdomen",en(-.41,.02,0)):-1,m=e?-1:c("Lingual",en(1.396,.404,-.051),p),x=c("Throat",e?en(.5,.94,0):en(.8,.34,0),p);if(!e)for(let d=0;d<13;d++)l.push(c("Caudal."+d,en(-.73-d*.13,.31-.012*d,0),d?l[d-1]:u));for(let d=0;d<2;d++)for(let v of[-1,1]){let A=(d?"Hind":"Fore")+(v===1?".L":".R"),[I,L,U]=jM[e?0:v>0?1:2][d].map(([B,G,Z])=>en(B,G,Z*v)),C=c(A+".upper",I),D=c(A+".lower",L,C),F=c(A+".digits",U,D),O=L.clone().sub(I),H=U.clone().sub(L);a.push({A:I,B:L,C:U,u:O.clone().normalize(),v:H.clone().normalize(),l:O.length(),h:H.length(),rear:d,arm:C,fore:D,foot:F,side:v,base:d?u:f})}let M=[],T=new Map;for(let d=0;d<n.count;d++){let v=[n.getX(d),n.getY(d),n.getZ(d)].join("/");T.has(v)||T.set(v,new Set),M[d]=T.get(v)}let b=t.index?.array;if(b)for(let d=0;d<b.length;d+=3)for(let v=0;v<3;v++){let A=b[d+v],I=b[d+(v+1)%3];M[A].add(I),M[I].add(A)}let S=new Int8Array(n.count).fill(-1);if(e){for(let d=0;d<n.count;d++)if(S[d]<0){let v=[d];S[d]=0;let A=0,I=0,L=0;for(let C=0;C<v.length;C++){let D=v[C];A=xr(A,n.getY(D)),I=xr(I,mr(n.getZ(D))),L+=n.getZ(D);for(let F of M[D])S[F]<0&&(S[F]=0,v.push(F))}let U=I<.71?0:(A<.8?3:1)+(L>0?1:0);for(let C of v)S[C]=U}}for(let d=0;d<n.count;d++){let C=function(re,Q){if(!(Q<=0)){for(let[W,oe]of U)U.set(W,oe*(1-Q));U.set(re,(U.get(re)||0)+Q)}},v=n.getX(d),A=n.getY(d),I=n.getZ(d),L=mr(I),U=new Map([[u,1]]);C(f,Kt(v,-.47,.16)),C(h,Kt(v,e?.12:.31,e?.49:.71)),C(p,Kt(v,e?.37:.58,e?.61:.94));let D=e?1.233+.47*(v-.75):.395+.119*(v-1);if(C(x,Kt(D-A,.01,.17)*Kt(v,.21,.55)*Kt(v,.95,.54)*Kt(L,.37,.07)),C(g,Kt(v,e?.64:.94,e?.95:1.23)*Kt(D-A,-.045,.045)),!e&&v<-.58){let re=Dd(11.999,xr(0,(-v-.73)/.13)),Q=KM(re);C(l[Q],Kt(v,-.58,-.83)),C(l[Q+1],re-Q)}let F=e?S[d]>2:v<-.54,O=a[e?xr(0,S[d]-1):(F?2:0)+(I>.14?1:0)],{A:H,B,C:G,arm:Z,fore:ce,foot:he,side:ye}=O,Y=mr(I-.144),ge=F?Kt(v,-.66,-.91):Kt(v,1.06,.74)*Kt(v,-.07,.159),de=e?+(S[d]>0):ge*Kt(Y,F?.194:.25,F?.377:.453)*Kt(A,.51,.308);if(de>0){let re=e?F?Kt(L+.07*v,.435,.814):.5+(B.y-A)*2.94:Kt(Y,mr(B.z-.14)-.18,mr(B.z-.14)+.17),Q=e?F?Kt(A,.226,.113)*Kt(L,.31,.53):Kt(A,.258,.127):Kt(Y,mr(G.z-.14)-.14,mr(G.z-.14)+.109),W=Ii(1-gr(re)),oe=1-W;for(let[De,Be]of U)U.set(De,Be*(1-de));U.set(Z,de*(1-Q)*W),U.set(ce,de*(1-Q)*oe),U.set(he,de*Q)}e&&S[d]===0&&C(_,Kt(A,.31,.048));let Ee=[...U].sort((re,Q)=>Q[1]-re[1]).slice(0,4),z=Ee.reduce((re,Q)=>re+Q[1],0);Ee.forEach(([re,Q],W)=>{s[d*4+W]=re,r[d*4+W]=Q/z})}let y=new Float32Array(o.length);for(let d=0;d<4;d++){let v=r.slice(),A=s.slice();for(let I=0;I<n.count;I++){if(!M[I].size)continue;y.fill(0);for(let U of M[I])for(let C=4*U;C<4*U+4;C++)y[A[C]]+=v[C];for(let U=4*I;U<4*I+4;U++)y[A[U]]+=v[U]*M[I].size*.75;let L=0;for(let U=4*I;U<4*I+4;U++){let C=0;for(let D=1;D<y.length;D++)y[D]>y[C]&&(C=D);s[U]=C,L+=r[U]=y[C],y[C]=0}for(let U=4*I;U<4*I+4;U++)r[U]/=L}}if(!e){let{skinCount:d=1/0,tongueStart:v=1/0}=i.userData;for(let A=0;A<n.count;A++){let I=n.getX(A),L=n.getY(A),U=n.getZ(A),C=.936*(I-1.34)-.352*(U+.024);if(A<d&&(C<-.18||I<1.04||L<.179))continue;let D=.003+.106*(1-Kt(C,-.1,.104)),F=Kt(.414-L,-D,D),O=A*4,H=A>=d;s[O]=A>=v?m:p,r[O]=H?1:1-F,s[O+1]=g,r[O+1]=H?0:F,r[O+2]=r[O+3]=0}}return t.setAttribute("skinIndex",new Ti(s,4)),t.setAttribute("skinWeight",new Dt(r,4)),{geo:t,nodes:o,limbs:a,belly:_,body:u,ribs:f,neck:h,head:p,jaw:g,throat:x,tail:l,tongue:m}}function Y0(i,e){let t=e===10,n=q0.get(i.geometry);n||(!t&&i.userData.skinCount&&Object.assign(i.geometry.userData,i.userData),n=QM(i.geometry,t),q0.set(i.geometry,n));let{geo:s,nodes:r,limbs:o,belly:a,body:l,ribs:c,neck:u,head:f,jaw:h,throat:p,tail:g,tongue:_}=n,m=new fn,x=i.material.clone(),M=new ui(s,x);x.roughness=t?.215:.71,x.metalness=.025,x.map&&(x.map.anisotropy=4);let T=r.map(B=>{let G=new $n;return G.name=B.name,G.position.copy(B.pivot),B.parent>=0&&G.position.sub(r[B.parent].pivot),G});r.forEach((B,G)=>(B.parent<0?M:T[B.parent]).add(T[G])),M.frustumCulled=!1,m.add(M),M.updateMatrixWorld(!0);let b=new hi(T);M.bind(b);let S=en(),y=en(),d=en(),v=en(),A=en(),I=en(),L=new Zt,U=new Zt,C=new Zt;function D(B,G,Z,ce,he,ye){let{A:Y,B:ge,C:de,u:Ee,v:z,l:re,h:Q,base:W,arm:oe,fore:De,foot:Be}=B;S.copy(Y).sub(r[W].pivot),W===c&&S.applyQuaternion(T[c].quaternion).add(T[c].position),S.applyQuaternion(T[l].quaternion).add(T[l].position),y.set(de.x+G,de.y+Z,de.z+ce),d.copy(y).sub(S);let ke=Dd(re+Q-.003,xr(.007+mr(re-Q),d.length()));d.normalize();let $e=(re*re-Q*Q+ke*ke)/(2*ke);v.copy(ge).sub(Y),v.addScaledVector(d,-v.dot(d)).normalize(),A.copy(d).multiplyScalar($e).addScaledVector(v,$M(xr(1e-6,re*re-$e*$e))),T[oe].position.copy(S),T[oe].quaternion.setFromUnitVectors(Ee,I.copy(A).normalize()),L.setFromUnitVectors(z,I.copy(d).multiplyScalar(ke).sub(A).normalize()),T[De].quaternion.copy(U.copy(T[oe].quaternion).invert()).multiply(L),C.setFromEuler(F.set(ye,he,0)),T[Be].quaternion.copy(L.invert()).multiply(C)}let F=new Kn,O=o.map(()=>({init:!1,swing:!1}));function H(B,G){let Z=(B.step||0)*(t?.58:.82),ce=G*4.4+(B.id||0)*1.62,he=B.leap||0,ye=B.wind||0,Y=B.atk||0,ge=B.grip||0,de=Ii((B.hit||0)*5),Ee=B.style===1?B.side||1:0,z=B.style===2,re=B.beat||0,Q=B.release||0,W=Ee*(-ye+.78*qt(2.3*_s*Q)*qt(_s*Q)),oe=z?gr(Q/.12)*(1-gr((Q-.14)/.22)):0,De=ge>0?Ii(1-ge/.38):0,Be=qt(3*_s*De)*qt(_s*De),ke=Ii((B.speed||0)/(t?52:42))*(1-xr(Ii(ye+Y),he))*(B.up>0?0:1),$e=qt(Z)*ke,et=qt(ce)*.017,ze=Z/(2*_s)%1,rt=qt(_s*Ii(ze/.71))**2*ke,ee=ye*(1-he),Se=T[l],Ie=r[l].pivot;if(t){let Fe=ee+.79*Y-.55*re;T[a].position.y=.023+.19*rt+.03*re,Se.position.set(Ie.x-.086*ee+.076*Y,Ie.y+.016+et+.19*rt-.105*Fe+.035*de,0),Se.rotation.set(.028*$e+.494*Ee*he,.022*qt(ce*.56)+.53*W,.11*rt+.13*he-.076*Fe-.09*de+.21*re-.12*oe),T[c].rotation.set(0,0,et-.064*Fe+.055*he),T[u].rotation.set(.023*Qr(ce),.047*qt(ce*.53),.043*Qr(ce*.72)+.08*ee-.17*he),T[f].rotation.set(-.12*he*Ee,.13*W,.04*Y+.037*qt(ce*.48)-.17*re),T[u].rotation.y-=.24*W,T[h].rotation.z=-.019-.054*ye,T[p].scale.set(1,1+.22*qt(ce*1.13)+.16*ye,1+.13*qt(ce*1.13))}else{let Fe=qt(_s*De),N=qt(_s*Ii(((G+.63)%3.62-.46)/.5))**2*(1-Ii(Y+ye+Fe)),be=T[_];be.position.copy(r[_].pivot).sub(r[f].pivot),be.scale.set(1+1.67*N,1,1+1.1*N),be.rotation.set(0,.116*N,-.086*N+.024*N*qt(G*39)),Se.position.set(Ie.x-.078*ye+.058*Y,Ie.y+.01+et*.4+.017*ke*qt(2*Z)-.062*ye-.03*Y,.036*$e),Se.rotation.set(.057*$e,.073*$e,.011*ke*Qr(Z*2)+.031*ye-.032*de),T[c].rotation.set(-.063*$e,-.135*$e,et*.48+.055*ye-.025*Y),T[u].rotation.set(.104*Be,-.188*Be-.044*$e,.108*ye+.068*Fe),T[f].rotation.set(.023*Qr(ce*.52),.053*qt(ce*.47)+.047*$e,.018*qt(ce)+.028*ye-.038*Y),T[h].rotation.z=.102-.484*ye-.086*N+.018*Fe,Se.rotation.y+=.137*W,Se.position.z+=.063*W,Se.position.x+=.138*re-.073*oe,T[c].rotation.y+=.169*W,T[u].rotation.y+=.285*W-.29*Ee*Be,T[u].rotation.z+=.185*oe-.094*re,T[f].rotation.y+=.173*W,T[f].rotation.x+=.286*Ee*Be,T[f].rotation.z+=.059*oe,T[h].rotation.z-=.478*oe,T[p].scale.y=1+.078*qt(ce)+.1*Fe;for(let _e=0;_e<g.length;_e++){let Ce=_e/g.length;T[g[_e]].rotation.y=(.054+.07*Ce)*qt(Z-.54*_e)*ke+.04*qt(ce*.66-.37*_e)+.034*qt(4*Ce)*ye-.123*W*Qr(_s*Ce)+.081*re*qt(5*Ce),T[g[_e]].rotation.z=-.001*(1+Qr(Z-.4*_e))-.004*ye}}if(B.special&&B.act!=null){let Fe=B.act,N=B.side||1,be=(J,fe,Re)=>gr((Fe-J)/(fe-J))*(1-gr((Fe-fe)/(Re-fe))),_e=be(.17,.53,.79),Ce=be(.06,.46,.91);if(t){let J=be(.42,.62,.88);Se.rotation.x+=N*.29*J,Se.rotation.z+=.22*J-.13*_e,T[p].scale.y+=.42*_e,T[p].scale.z+=.26*_e,T[u].rotation.z-=.26*_e,Se.position.x+=.19*_e-.22*J}else{Se.rotation.x+=N*.48*Ce,Se.rotation.y-=N*.28*_e,T[c].rotation.set(.29*N*_e,.18*N*Ce,.09*_e),T[u].rotation.set(-N*.38*_e,-N*.3*Ce,-.108*Ce),T[f].rotation.z+=.12*be(.71,.84,.95),T[h].rotation.z=.087-.39*be(.68,.84,.98);for(let J=0;J<g.length;J++){let fe=J/g.length*.18;T[g[J]].rotation.y+=N*.14*be(.03+fe,.45+fe,.81+fe),T[g[J]].rotation.z+=.022*_e}}}for(let[Fe,N]of o.entries()){let{side:be,rear:_e}=N;if(t){let Ce=.92*he+.39*rt+.74*re+.133*Ee*be*he,J=Y*(1-he);D(N,_e?-.68*Ce+.11*ee:.21*Ce+.135*J,_e?-.054*he+.079*rt:.076*Ce,be*(.053*J+.045*ee+(_e?.03:-.092)*Ce),be*(_e?-.526:-.15)*Ce,be*.009*Ce)}else{let Ce=(ze+(_e===(be>0?1:0)?.5:0))%1,J=Ii((Ce-.58)/.42),fe=qt(_s*J)*ke,Re=(Ce<.58?.5-Ce/.58:gr(J)-.5)*ke,Te=O[Fe],R=B.a||0,w=B.r||1,k=Qr(R),ue=qt(R),$=N.C.x+(_e?-.03:.066)*ye+(_e?0:.106*re),xe=N.C.z+be*.038*ye+(_e?.045:-.17)*W,ve=(B.x||0)+w*(k*$-ue*xe),se=(B.y||0)+w*(ue*$+k*xe);if((!Te.init||B.up>0||JM(Te.x-ve,Te.z-se)>w*.64)&&(Te.init=!0,Te.x=ve,Te.z=se,Te.swing=!1),Ce>=.58&&ke>.015){Te.swing||(Te.sx=Te.x,Te.sz=Te.z),Te.swing=!0;let P=gr(J),K=.304*ke;Te.x=Te.sx*(1-P)+P*(ve+K*w*k),Te.z=Te.sz*(1-P)+P*(se+K*w*ue)}else Te.swing=!1;let j=(Te.x-ve)/w,Me=(Te.z-se)/w,me=1-Ii(3*ye+Y+(B.up||0));D(N,$-N.C.x+(j*k+Me*ue)*me,.139*fe,xe-N.C.z+be*.044*fe+(Me*k-j*ue)*me,be*.147*Re,.16*be*fe)}}}return{root:m,pose:H,dispose(){b.dispose(),x.dispose()}}}var Z0=[];async function K0(i){let e=new dr;await Promise.all([10,11,12].map(async t=>{let n=(await e.loadAsync(Yn[t]+".glb?v=14")).scene;Z0[t]=n.children[0],i()}))}var J0=i=>eS(Z0[i],i);function eS(i,e){return e===12?X0(i):Y0(i,e)}var Li=(i=0,e=0,t=0)=>new q(i,e,t),{sin:Rt,cos:_r,PI:Pi,abs:j0,min:Ml,max:Nn,atan2:Ko,hypot:$0}=Math,ei=(i,e,t)=>i*(1-t)+e*t,Vn=i=>Nn(0,Ml(i,1)),at=i=>Vn(i)**2*(3-2*Vn(i)),Q0=[],tS=new dr;async function eg(i){let e=0;await Promise.all(["scolopendra","scorpio","hercules","ricky"].map(async(t,n)=>{let s=await tS.loadAsync(t+".glb"),r=n===3?13:n+7;Q0[r-7]=nS(s.scene.children[0],r),i(++e)}))}function nS(i,e){let t=i.geometry,n=t.attributes.position,s=new Uint16Array(n.count*4),r=new Float32Array(n.count*4),o=[],a=[],l=[],c=[],u=[],f=[],h=(...b)=>o.push(Li(...b))-1,p=h(),g=e===8,_=e===7,m=.0407*7.15,x=b=>b<.05?0:b>5.83?21:1+Nn(0,Ml(19,Math.round((b-.123)/.294))),M;if(_){P0(t);for(let b=0;b<23;b++){let S=.025-b*m;u.push({mid:h(S,0,0),l:h(S,.28,-.274),r:h(S,.28,.274)})}for(let b of[-1,1])f.push(h(.15,.26,.16*b))}else{for(let b of[-1,1])(g?[[.67,.88,.34,.68,.57,1.31],[.35,.89,.34,.16,.42,1.75],[.04,.9,.31,-.18,.38,1.49],[-.37,.86,.32,-.99,.36,1.47]]:[[.75,.34,.18,1.95,.015,.71],[.393,.32,.23,.57,.015,1.46],[-.76,.32,.19,-1.42,.015,.62]]).forEach(([y,d,v,A,I,L],U)=>a.push({s:b,j:U,b:h(y,d,v*b),end:h((y+A)*.5,g?.94:.23,(v+L)*.5*b),foot:Li(A,I,L*b)})),g&&l.push({s:b,arm:h(.82,1.1,.28*b),palm:h(.81,1.23,1.29*b),thumb:h(1.62,1.07,1.14*b)});if(g)for(let b of[[-1.04,.8,.02],[-1.57,.88,.05],[-1.95,1.24,.02],[-1.99,1.73,-.04],[-1.68,2.04,-.12],[-1.24,2.16,-.23],[-.91,2.03,-.34],[-.89,1.58,-.38]])c.push(h(...b));else M=h(.92,.58,0)}for(let b=0;b<n.count;b++){let U=function(B,G=1,Z=p){s[L]=B,r[L]=G,s[L+1]=Z,r[L+1]=1-G},S=n.getX(b),y=n.getY(b),d=n.getZ(b),v=j0(d),A=d<0?-1:1,I=d<0?0:1,L=b*4;if(U(p),_){if(S>.145){U(f[I],at((S-.145)/.19),u[0].mid);continue}let B=Vn((.025-S)/m/22)*22,G=Ml(21,Math.floor(B)),Z=B-G,ce=at((v-.207)/.166),he=u[x(-S)];s[L]=u[G].mid,s[L+1]=u[G+1].mid,r[L]=(1-Z)*(1-ce),r[L+1]=Z*(1-ce),s[L+2]=A===1?he.r:he.l,r[L+2]=ce;continue}if(g){if(S<-.98&&v<.395||y>1.47&&S<-.35){let B=99;for(let G=0;G<c.length-1;G++){let Z=o[c[G]],ce=o[c[G+1]],he=ce.x-Z.x,ye=ce.y-Z.y,Y=ce.z-Z.z,ge=Vn(((S-Z.x)*he+(y-Z.y)*ye+(d-Z.z)*Y)/(he*he+ye*ye+Y*Y)),de=(S-Z.x-he*ge)**2+(y-Z.y-ye*ge)**2+(d-Z.z-Y*ge)**2;de<B&&(B=de,U(c[G+1],at(ge),c[G]))}continue}if(S>1.13&&v>.2||v>.72&&S>.47&&y>.71||S>.75&&v>.41&&y>.9){let B=l[I];S>1.61&&y>1.17?U(B.thumb,at((S-1.56)/.24),B.palm):v>.92||S>1.13?U(B.palm,at(Nn((v-.92)/.39,(S-1.13)/.35)),B.arm):U(B.arm,at((v-.4)/.24));continue}}else if(S>.92&&v<.185&&y>.36){let B=.74+.32*(S-1)+(e===13?.112*at((S-1.45)/.65):0);if(y<B&&S<(e===13?2.39:2.32)){U(M,at((S-.92)/.22));continue}}if(v<(g?.273:.15))continue;let C;g?C=S<-.13-.29*(v-.4)?3:S<.2-.14*v?2:S<.427+.22*(v-.4)?1:0:C=S<0?2:S>.67+.13*v?0:1;let D=a[(g?4:3)*I+C],F=o[D.b],O=g?at((v-.28)/.19):at((v-.266)/.19)*at((.402-y)/.16),H=at(g?(v-.74)/.38:(v-.42)/.23);U(D.b,O*(1-H)),s[L+2]=D.end,r[L+2]=O*H,r[L+1]=1-O}if(!_){let b=new Map,S=Array.from({length:n.count},()=>new Set),y=t.index.array;for(let v=0;v<n.count;v++){let A=[n.getX(v),n.getY(v),n.getZ(v)].join(",");b.has(A)?S[v]=S[b.get(A)]:b.set(A,v)}for(let v=0;v<y.length;v+=3)for(let A=0;A<3;A++){let I=y[v+A],L=y[v+(A+1)%3];S[I].add(L),S[L].add(I)}let d=new Float32Array(o.length);for(let v=0;v<5;v++){let A=r.slice(),I=s.slice();for(let L=0;L<n.count;L++){if(!S[L].size)continue;d.fill(0);for(let C of S[L])for(let D=C*4;D<C*4+4;D++)d[I[D]]+=A[D];for(let C=L*4;C<L*4+4;C++)d[I[C]]+=A[C]*S[L].size*.65;let U=0;for(let C=L*4;C<L*4+4;C++){let D=0;for(let F=1;F<d.length;F++)d[F]>d[D]&&(D=F);s[C]=D,r[C]=d[D],U+=r[C],d[D]=0}for(let C=L*4;C<L*4+4;C++)r[C]/=U}}}t.setAttribute("skinIndex",new Ti(s,4)),t.setAttribute("skinWeight",new Dt(r,4));let T=i.material;return T.map.anisotropy=4,T.roughness=e===13?.25:g?.275:.32,T.metalness=e===13?.14:g?.085:.075,{i:e,geo:t,mat:T,pivots:o,body:p,legs:a,claws:l,tail:c,segments:u,sensors:f,lower:M}}var Ud;function iS(){if(Ud)return Ud;let i=new lr([Li(-.05,.03,-.05),Li(.053,.035,.009),Li(.172,.043,.061),Li(.281,.051,.05),Li(.36,.072,-.026),Li(.395,.093,-.146)]),e=new Gr(i,28,1,10,!1),t=e.attributes.position,n=[],s=new it(7676678),r=new it(16022290),o=new it(3478538),a=new it,l=Li();for(let c=0;c<=28;c++){let u=c/28;i.getPointAt(u,l);let f=(.066+.018*Rt(Pi*u*2)-.018*Math.exp(-((u-.445)**2)/.001))*Math.pow(Nn(0,1-u**2),.67);a.copy(s).lerp(r,at(u*2)).lerp(o,at((u-.58)/.42));for(let h=0;h<=10;h++){let p=c*11+h;t.setXYZ(p,ei(l.x,t.getX(p),f),ei(l.y,t.getY(p),f),ei(l.z,t.getZ(p),f)),n.push(a.r,a.g,a.b)}}return e.setAttribute("color",new Dt(n,3)),e.computeVertexNormals(),Ud=e,e}function tg(i,e=Q0[i-7]){let{geo:t,mat:n,pivots:s,legs:r,claws:o,tail:a,segments:l,sensors:c,lower:u}=e,f=new fn,h=new ui(t,n.clone()),p=i===7?Hu(h.material):null;i===8&&(h.material.customProgramCacheKey=()=>"kodoku-scorpio-vermillion",h.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
    float shellEdge=pow(1.0-clamp(normal.z,0.0,1.0),3.0);
    float keyBand=1.0-smoothstep(.0,.13,abs(normal.y+.37*normal.x-.47));
    outgoingLight+=vec3(.21,.043,.009)*shellEdge+vec3(.067,.038,.025)*keyBand*keyBand;
    #include <opaque_fragment>
   `)}),i===13&&(h.material.customProgramCacheKey=()=>"kodoku-ricky-blue",h.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
    float rickyWing=smoothstep(.06,.35,diffuseColor.b-diffuseColor.r);
    float rickyAngle=1.0-clamp(normal.z,0.0,1.0);
    float rickyLight=1.0-smoothstep(.0,.13,abs(normal.y+.34*normal.x-.42));
    vec3 rickyShift=mix(vec3(.006,.088,.19),vec3(.092,.024,.16),rickyAngle);
    outgoingLight+=rickyWing*rickyShift*(.55+1.32*rickyAngle);
    outgoingLight+=vec3(.042,.073,.11)*rickyLight*rickyLight;
    outgoingLight+=vec3(.013,.05,.11)*rickyAngle*rickyAngle*rickyAngle;
    #include <opaque_fragment>
   `)});let g=s.map(v=>{let A=new $n;return A.position.copy(v),h.add(A),A});h.frustumCulled=!1,f.add(h),h.updateMatrixWorld(!0);let _=new hi(g);h.bind(_);let m=[],x=i===7?new Vi({vertexColors:!0,metalness:.08,roughness:.28,side:Pn}):null;if(x)for(let v of[-1,1]){let A=new rn(iS(),x);A.position.set(.004,.206,v*.154),A.scale.z=v,A.castShadow=A.receiveShadow=!0,g[l[0].mid].add(A),m.push(A)}let M=r.map(()=>({x:0,z:0,start:-1,first:!0})),T=Li(),b=Li(),S=i===8,y=l.map(()=>Li());function d(v,A){let{step:I,a:L,r:U,x:C,y:D}=v,F=v.wind||0,O=v.atk||0,H=Vn((v.speed||0)/50),B=(v.hit||0)*5,G=_r(L),Z=Rt(L),ce=g[0],he=v.style||0,ye=v.side||1,Y=he===1?ye:0,ge=he===2,de=he===3,Ee=!!v.special,z=Ee&&!v.lock&&v.act!=null,re=z?Vn(v.act):0,Q=(J,fe)=>at((re-J)/(fe-J)),W=(J,fe,Re,Te)=>z?Q(J,fe)*(1-Q(Re,Te)):0,oe=v.lock?at(F+O)*(1-at(O)):0,De=v.lock||O<=0?1:Vn(v.release??1-O),Be=(J,fe)=>v.lock||!O?0:at((De-J)/(fe-J)),ke=(J,fe,Re)=>Be(J,fe)*(1-Be(fe,Re)),$e=v.beat||0,et=ge?ke(.025,.175,.38)*(1-.76*$e):0,ze=ge?$e:0,rt=Y*oe,ee=Y*ke(0,.29,.89);if(i===7){p.value=.088*Rt(A*1.67)+.026*Rt(A*.82+1.7);let J=v.chain,fe=W(-.2,0,.745,.98),Re=W(.005,.34,.64,.996),Te=W(.069,.482,.616,.992),R=W(.01,.162,.893,.998),w=W(.39,.54,.67,.795)*(.53+.47*Rt((re-.42)*Pi*12)),k=1.125-.069*w,ue=z?fe:v.lock?at((O-.045)/.875):Nn(ze,at(O/.92)*(1-.8*et)),$=oe+(Ee?0:ge?.68*et:de?.42*$e:0),xe=Ee?W(0,.065,.093,.31):at(O/.16)*Be(0,.091),ve=A*3.6+I*.224+(v.id||0)*.77,se=-.94*rt+.7*ee+(ge?ye*(.34*oe-.48*et+.12*ze):0),j=ye*(de?.68*oe:ge?.14*et:.16*oe),Me=(de?1.45:Y?.45:ge?.64:.89)*$,me=(de?.54:.25)*$,P=6.86*De,K=Pe=>{let te=(.115+.104*H+.04*$)*(.38+.62*at(Pe/1.37)),Xe=xe*(de?.36:.212)*Rt(Pe*2.81-10*De)*Math.exp(-((Pe-P)**2)/1.15),Oe=1-at(Pe/3.09);return te*Rt(ve-Pe*1.75)*(1-.68*ue)+Xe+Oe*(se*_r(Pe*1.37+.18)+j*Rt(Pe*1.56))},le=(Pe,te)=>{let Xe=Vn(te/5.45)*24,Oe=Ml(23,Xe|0),Le=Xe-Oe,nt=J[Oe],St=J[Oe+1],Mt=Ko(nt[1]-St[1],nt[0]-St[0])-L;Mt=Ko(Rt(Mt),_r(Mt));let wt=K(te),Ct=(Mt-Ko(K(te+.083)-K(te-.083),.166))*(1-.82*ue*(1-at(te/1.62))),Tt=(ei(nt[0],St[0],Le)-C)/U,kt=(ei(nt[1],St[1],Le)-D)/U,Yt=1-at(te/(de?2.63:2.14)),on=1-at(te/3.43),Xn=Math.exp(-((te-P)**2)/.65)*xe,si=Yt*(Me+ue*.119+B*.26)+Xn*(de?.26:.133)+me*Rt(Pi*Vn(te/2.88)),Ji=on*(ue*.91-$*(de?.65:Y?.38:.31)),Jt=g[l[Pe].mid];if(Jt.position.set(Ji+Tt*G+kt*Z-Nn(0,te-5.45)-wt*Rt(Mt),si,kt*G-Tt*Z+wt*_r(Mt)),Pe){let xi=y[Pe-1],_i=s[l[Pe-1].mid].x-s[l[Pe].mid].x,ri=T.subVectors(Jt.position,xi).length();if(ri>1e-6){let js=Ml(1.17*_i,Nn(.82*_i,ri));Jt.position.copy(xi).addScaledVector(T,js/ri)}}y[Pe].copy(Jt.position);let Ss=Ct;if(R>0){let xi=Nn(0,te+.025),_i=Vn(xi/.71),ri=ye*(Pi*.5*Re+(xi-.28)/k*Te),js=Ko(Rt(Mt),_r(Mt));if(Ss=ei(Ct,js*(1-Re)-ri,R),Ss*=1-.823*(1-_i)*R,!Pe)Jt.position.x=ei(Jt.position.x,.27+.075*w,R),Jt.position.z=ei(Jt.position.z,-.121*ye,R);else{let wr=g[l[Pe-1].mid].position,Qs=s[l[Pe-1].mid].x-s[l[Pe].mid].x,bs=T.subVectors(y[Pe-1],y[Pe]),V=Ko(bs.z,bs.x)*(1-R*Re)-R*(ri-ye*.5*Qs*Te/k),ae=ei($0(bs.x,bs.z),Qs,R);Jt.position.x=wr.x-ae*_r(V),Jt.position.z=wr.z-ae*Rt(V)}Jt.position.y=ei(Jt.position.y,.063+.25*(1-_i)+.046*Rt(16*re-3*xi)+.11*w*at(1-xi/1.55),R)}let br=(.32*rt-.37*ee+(ge?.21*ye*et:0))*Yt,$i=Yt*(.29*Me-.105*ue)+Rt(Pi*Vn(te/2.6))*.39*Me;return Jt.rotation.set(br+.216*ye*R,-Ss,$i-.19*R*(1-at(te/.71)),"YXZ"),Jt};l.forEach(({mid:Pe,l:te,r:Xe},Oe)=>{let Le=-s[Pe].x,nt=le(Oe,Le),St=at(1-Le/1.55);for(let Mt of[-1,1]){let wt=g[Mt>0?Xe:te],Ct=I*1.25-Oe*.94+Mt*Pi/2;if(wt.position.set(0,.28,Mt*.274).applyQuaternion(nt.quaternion).add(nt.position),wt.rotation.copy(nt.rotation),wt.rotation.y+=Mt*(.22*Rt(Ct)*H+.055*Rt(A*6+Oe)+St*($*.38-ue*.28)),wt.rotation.x-=Mt*(Nn(0,_r(Ct))*.425*H+.24*$*St),R){let Tt=Rt(39*re-Oe*.886+Mt*2),kt=Mt===-ye;wt.rotation.y+=Mt*R*(.29*Tt+(kt?.41:0)),wt.rotation.x-=Mt*R*(kt?.63:.186*Nn(0,Tt))}}});let pe=g[l[0].mid];c.forEach((Pe,te)=>{let Xe=g[Pe],Oe=te?1:-1;Xe.position.subVectors(s[Pe],s[l[0].mid]).applyQuaternion(pe.quaternion).add(pe.position),Xe.rotation.copy(pe.rotation),Xe.rotation.y+=.22*Rt(A*11+te*1.5)+Oe*(-.61*$+.12*ue),Xe.rotation.z-=.3*$});let Ae=v.lock?at((F+O)*1.63)*(1-at((O-.36)/.61)):et,we=z?fe:v.lock?at((O-.33)/.62):Nn(ze,at(O/.52)*(1-et));m.forEach((Pe,te)=>{let Xe=te?1:-1;Pe.rotation.y=-Xe*(.24+.72*Ae-.218*we+.045*Rt(A*8+Xe)*(1-we)),Pe.rotation.z=.04-.18*Ae+.074*we});return}let Se=ke(.012,.264,.893),Ie=ke(.33,.63,.96),Fe=Y*(-.28*oe+.32*Se),N=ge?ye*(.12*oe-.14*et+.1*ze):0,be=.028*H*Rt(I)+.12*B,_e=.029*H*_r(I*2)+.012*Rt(5*A),Ce=J=>{let fe=g[J];return fe.position.copy(s[J]).applyQuaternion(ce.quaternion).add(ce.position),fe.rotation.copy(ce.rotation),fe};if(S){let J=z?1-Q(.782,.91):0,fe=W(.408,.56,.609,.81),Re=z?J:v.lock?at((F+O-.29)/.51)*(.34+.66*at(O/.46)):at(O/.44),Te=z?.78*W(.77,.89,.9,.998):v.lock?Rt(Pi*Vn((F+O)/.92)):0,R=Ee?fe:v.lock?at((O-.24)/.71):Nn(ze,at((O-.19)/.69)*(1-.86*et)),w=Ee?v.lock?at(F+O):W(-1,0,.438,.558)+.71*W(.62,.79,.804,.99):oe+(ge?.64*et:de?.64*$e:.27*Se),k=-rt+.73*ee,ue=ye*(ge?.27*oe-.52*et+.12*ze:0),$=de?oe:0;ce.rotation.set(be-.13*k+.13*ue,-.48*Fe-.13*N,-.091+.074*w-.067*R+.161*$,"YXZ"),ce.position.set(.24*R-.16*w-.102*$,-.31+_e+.124*$,.15*k);let xe=W(.04,.31,.63,.847),ve=W(.14,.3,.67,.82)*(.48+.52*Rt(Pi*(re-.12)*13));ce.position.x+=.108*xe,ce.rotation.z+=.057*xe,o.forEach(({arm:j,palm:Me,thumb:me,s:P})=>{let K=Ce(j),le=ge?P*ye===1?et:ze:0,pe=.81*oe+.79*le,Ae=.27*Te+.21*$+.19*le-.21*k*P;K.rotation.y+=P*(Re*.178+.106*xe+.072*ve-Ae+.059*Rt(4*A+P)*(1-Re)),K.rotation.z+=Te*.2-Re*.12+.118*xe+.062*P*ye*ve+.36*$+.22*le+.19*k*P,K.rotation.x+=P*.136*pe;let we=g[Me];we.position.subVectors(s[Me],s[j]).applyQuaternion(K.quaternion).add(K.position),we.rotation.copy(K.rotation),we.rotation.y+=P*(Re*.105-Te*.184-.13*le);let Pe=g[me];Pe.position.subVectors(s[me],s[Me]).applyQuaternion(we.quaternion).add(we.position),Pe.rotation.copy(we.rotation),Pe.rotation.y-=P*(Re*.171+.22*ve-.29*Te-.18*le+.064*Rt(A*7)*(1-Re))});let se=.24*Rt(A*2.4+(v.id||0))*(1-R)+k*.59+ue+.39*ye*W(.05,.345,.36,.54);Ce(a[0]);for(let j=0;j<a.length-1;j++){let Me=a[j],me=g[Me],P=g[a[j+1]];T.subVectors(s[a[j+1]],s[Me]);let K=Ko(T.y,T.x),le=v.lock?at((O-.12-.046*j)/(.65-.031*j)):at((O-.155-.018*j)/.63),pe=Ee?W(.377+.017*j,.512+.008*j,.595+.009*j,.742+.009*j):ge?Nn(le*(1-.79*et),ze):le,Ae=K-[.48,.43,.21,.08,.04,-.04,0][j],we=de?[1.77,1.47,1.11,.75,.53,-.02,-1.12][j]:Ae+[-.57,-.41,-.18,.19,.57,.68,.56][j],Pe=ei(ei(Ae,we,Vn(w)),[.81,.48,.226,.042,-.24,-.82,-1.31][j],pe),te=(1-j*.103)*se;me.rotation.set(-te,-.105*R-te*.69,Pe-K,"YXZ"),P.position.copy(T).multiplyScalar(1+.143*R).applyQuaternion(me.quaternion).add(me.position),P.rotation.copy(me.rotation)}}else{let J=i===13,fe=J?.43:.55,Re=W(J?.268:.232,fe,fe+.048,J?.774:.917),Te=W(0,.151,J?.255:.245,fe-.044),R=z?1-Q(fe-.036,fe+.048):0,w=z?R:v.lock?at((O-.045)/.54):Nn(ze,at(O/.42)*(1-.95*et)),k=v.lock?at(F+O)*(1-at((O-.12)/.72)):et,$=(v.lock?at((O-.4)/.6):at(O/.73)*(1-.83*et))*(de?.17:Y?.15:ge?.29:.19)*(1-ze)+Se*(de?.436:Y?.18:ge?.045:.28)*(1-et)+ze*.5,xe=Ee?(J?.655:.947)*Re+.059*Te:$*(J?1.094:1),ve=de?.197:.125,se=Y*(.23*oe-.39*Se)+N+(J?ye*(.06*oe-.085*Se):0),j=Fe+N*.83+(J?ye*(-.12*oe+.14*Se):0),Me=de&&v.lock?Rt(Pi*Vn((v.load||0)/.55))**2:0,me=de?oe*(1-.74*Me):0;ce.rotation.set(be+se,-j+.025*H*Rt(I),xe-ve*k+.287*Me-.064*Ie,"YXZ"),ce.position.set(.23*w-.135*k-.162*me-.094*Se,_e+.622*xe+.075*Me+.119*k+.093*j0(se)+.052*Ie,.41*j),z&&(ce.rotation.set(be+ye*(J?.072:.185)*Re,-ye*(J?.049:.128)*Re,xe-.127*Te-.047*W(.813,.929,.93,1),"YXZ"),ce.position.set(.23*R+.122*Te-(J?.025:.157)*Re,_e+(J?.79:.69)*Rt(xe)+.037*Te,ye*(J?.049:.09)*Re)),Ce(u).rotation.z+=.173*w-.166*k*(1-w)-.075*me-.18*W(fe-.009,fe+.048,fe+.111,.936)}r.forEach(({s:J,j:fe,b:Re,end:Te,foot:R},w)=>{let k=Ce(Re),ue=g[Te],$=M[w],xe=C+U*(G*R.x-Z*R.z),ve=D+U*(Z*R.x+G*R.z),se=$0($.x-xe,$.z-ve)/U;($.first||se>1.38)&&($.x=xe,$.z=ve,$.first=!1,$.start=-1),$.start<0&&(se>.105&&Rt(I+Pi*fe+J*Pi*.5)>.03||se>.53)&&($.start=A,$.ox=$.x,$.oz=$.z,$.tx=xe+G*U*H*.23,$.tz=ve+Z*U*H*.23);let j=$.start<0?1:Vn((A-$.start)/.11);$.start>=0&&($.x=ei($.ox,$.tx,at(j)),$.z=ei($.oz,$.tz,at(j)),j>=1&&($.start=-1));let Me=($.x-C)/U,me=($.z-D)/U,P=.19*Rt(j*Pi)+(v.up?.22:0),K=!S&&fe===0?Nn(0,ce.rotation.z-.19):0;P+=K*(.39+.21*(1+Y*J)),z&&!S&&fe===0&&(P+=K*1.16),z&&!S&&fe===1&&(P+=Nn(0,ce.rotation.z-.45)*.32),b.set(Me*G+me*Z-R.x-.51*K,P-R.y,me*G-Me*Z-R.z+.15*J*K),k.rotation.z*=.66,k.rotation.y=-J*b.x*.39,k.rotation.x+=-J*P*.32,ue.rotation.set(-J*P*.26,-J*b.x*.25,0),ue.position.subVectors(s[Te],R).applyQuaternion(ue.quaternion).add(R).add(b)})}return{root:f,pose:d,dispose(){_.dispose(),h.material.dispose(),x?.dispose()}}}var{max:bn,min:yr,sqrt:vr,abs:Ku,ceil:ng,floor:ig}=Math,sg=new WeakMap;function Jo(i,e){if(!i)return null;if(!i.isInterleavedBufferAttribute&&!i.normalized&&i.itemSize===e)return i.array;let t=sg.get(i),n=i.isInterleavedBufferAttribute?i.data.version:i.version;if(!t||n!==t.version){let s=new Float32Array(i.count*e);for(let r=0;r<i.count;r++)s[e*r]=i.getX(r),s[e*r+1]=i.getY(r),e>2&&(s[e*r+2]=i.getZ(r)),e>3&&(s[e*r+3]=i.getW(r));t={a:s,version:n},sg.set(i,t)}return t.a}var Fd=new WeakMap;function sS(i){let e=i?.source?.data;if(!e||!e.width||!e.height)return null;let t=Fd.get(e);if(t)return t;let n=[],s=e;try{let r=e.width,o=e.height;if(e.data){s=document.createElement("canvas"),s.width=r,s.height=o;let l=s.getContext("2d"),c=l.createImageData(r,o);c.data.set(e.data),l.putImageData(c,0,0)}let a=typeof window>"u"?4096:Math.max(r,o)>2048?2048:1536;for(;r>a||o>a;)r=bn(1,r>>1),o=bn(1,o>>1);for(;;){let l=document.createElement("canvas");l.width=r,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});if(c.imageSmoothingQuality="high",c.drawImage(s,0,0,r,o),n.push({w:r,h:o,bytes:c.getImageData(0,0,r,o).data}),s!==e&&(s.width=0),s=l,bn(r,o)<=32){l.width=0;break}r=bn(1,r>>1),o=bn(1,o>>1)}}catch{return Fd.set(e,null),null}return Fd.set(e,n),n}function Od(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d"),s=n.createImageData(i,e),r=s.data,o=new Float32Array(i*e),a=new ot().set(i/2,0,0,i/2-.5,0,-e/2,0,e/2-.5,0,0,1,0,0,0,0,1),l=new ot,c=new ot,u=new ot,f=new ot,h=new ut,p=new ot,g=new ot,_=new Float32Array(32*256),m=new Float32Array(7*16384),x=new Float32Array(3*24576);function M(S,y){u.multiplyMatrices(l,S),f.multiplyMatrices(c,u),h.getNormalMatrix(u);let d=f.elements,v=h.elements;_[y]=d[0],_[y+1]=d[4],_[y+2]=d[8],_[y+3]=d[12],_[y+4]=d[1],_[y+5]=d[5],_[y+6]=d[9],_[y+7]=d[13],_[y+8]=d[2],_[y+9]=d[6],_[y+10]=d[10],_[y+11]=d[14],_[y+12]=v[0],_[y+13]=v[3],_[y+14]=v[6],_[y+16]=v[1],_[y+17]=v[4],_[y+18]=v[7],_[y+20]=v[2],_[y+21]=v[5],_[y+22]=v[8]}function T(S,y,d){let v=Jo(d.position,3),A=Jo(d.normal,3),I=y.vertexColors&&d.color?Jo(d.color,3):null,L=d.position.count,U=S.isSkinnedMesh&&d.skinIndex&&d.skinWeight,C=U?Jo(d.skinWeight,4):null,D=U?Jo(d.skinIndex,4):null,F=d.kodokuShell;if(F&&x.length<L*3&&(x=new Float32Array(L*3)),m.length<L*7&&(m=new Float32Array((L+1024)*7)),U){let Ee=S.skeleton;_.length<Ee.bones.length*32&&(_=new Float32Array(32*(Ee.bones.length+50))),p.multiplyMatrices(S.matrixWorld,S.bindMatrixInverse);for(let z=0;z<Ee.bones.length;z++)g.multiplyMatrices(p,Ee.bones[z].matrixWorld).multiply(Ee.boneInverses[z]).multiply(S.bindMatrix),M(g,z*32)}else M(S.matrixWorld,0);let O=_,H=y.color,B=y.emissive,G=y.emissiveIntensity??1,Z=H?.r??1,ce=H?.g??1,he=H?.b??1,ye=vr((B?.r||0)*G)*227,Y=vr((B?.g||0)*G)*227,ge=vr((B?.b||0)*G)*227,de=1.02-.72*(y.roughness??.45);for(let Ee=0;Ee<L;Ee++){let z=Ee*3,re=Ee*7,Q=v[z],W=v[z+1],oe=v[z+2],De=A[z],Be=A[z+1],ke=A[z+2],$e=0,et=0,ze=0,rt=0,ee=0,Se=0;for(let fe=Ee<<2,Re=fe+4;fe<Re;fe++){let Te=C?C[fe]:1;if(Te<=0)continue;let R=D?D[fe]<<5:0;if($e+=Te*(O[R]*Q+O[R+1]*W+O[R+2]*oe+O[R+3]),et+=Te*(O[R+4]*Q+O[R+5]*W+O[R+6]*oe+O[R+7]),ze+=Te*(O[R+8]*Q+O[R+9]*W+O[R+10]*oe+O[R+11]),rt+=Te*(O[R+12]*De+O[R+13]*Be+O[R+14]*ke),ee+=Te*(O[R+16]*De+O[R+17]*Be+O[R+18]*ke),Se+=Te*(O[R+20]*De+O[R+21]*Be+O[R+22]*ke),Te>=.99999)break}let Ie=1/vr(rt*rt+ee*ee+Se*Se+1e-15);rt*=Ie,ee*=Ie,Se*=Ie,F&&(x[z]=rt,x[z+1]=ee,x[z+2]=Se);let Fe=bn(0,-.54*rt+.658*ee+.525*Se),N=bn(0,.92*rt+.29*ee-.26*Se),be=bn(0,-.309*rt+.377*ee+.873*Se);be*=be,be*=be,be*=be,be*=be;let _e=N*N,Ce=de*(be*(.21+.86*be*be)+_e*(.08+.46*_e*_e)),J=.37+1.06*Fe+.18*bn(0,ee)+.15*N;m[re]=$e,m[re+1]=et,m[re+2]=ze,m[re+3]=vr(Z*(I?I[z]:1)*J),m[re+4]=vr(ce*(I?I[z+1]:1)*J)*.98,m[re+5]=vr(he*(I?I[z+2]:1)*J)*.955,m[re+6]=Ce*217}return[ye,Y,ge]}function b(S){if(!S.isMesh||S.isInstancedMesh||S.userData.skipCPU)return;let y=S.geometry,d=Array.isArray(S.material)?S.material[0]:S.material;if(!d||!d.visible||!y.attributes.position||d.opacity<=0)return;y.attributes.normal||y.computeVertexNormals();let v=y.attributes,A=Jo(v.uv,2),I=y.index?.array,L=A&&d.map?sS(d.map):null,U=!!d.map?.flipY,C=L?L[0].w*L[0].h:1,[D,F,O]=T(S,d,v),H=I?I.length:v.position.count,B=yr(H,y.drawRange.start+y.drawRange.count),G=S.matrixWorld.determinant()<0,Z=d.side===Pn?0:G!==(d.side===Sn)?-1:1,ce=v.kodokuShell?.array,he=d.userData.shellSweep?.value||0,ye=d.transparent?d.opacity:1;for(let Y=y.drawRange.start;Y+2<B;Y+=3){let ge=I?I[Y]:Y,de=I?I[Y+1]:Y+1,Ee=I?I[Y+2]:Y+2,z=ge*7,re=de*7,Q=Ee*7,W=m[z],oe=m[z+1],De=m[re],Be=m[re+1],ke=m[Q],$e=m[Q+1],et=De-W,ze=Be-oe,rt=ke-W,ee=$e-oe,Se=et*ee-ze*rt;if(Z&&Se*Z>0||Ku(Se)<1e-7)continue;let Ie=bn(0,ng(yr(W,De,ke))),Fe=yr(i-1,ig(bn(W,De,ke)));if(Fe<Ie)continue;let N=bn(0,ng(yr(oe,Be,$e))),be=yr(e-1,ig(bn(oe,Be,$e)));if(be<N)continue;let _e=1/Se,Ce=ee*_e,J=-ze*_e,fe=-rt*_e,Re=et*_e,Te=(Ie-W)*Ce+(N-oe)*fe,R=(Ie-W)*J+(N-oe)*Re,w=null,k=0,ue=0,$=0,xe=0,ve=0,se=0,j=0,Me=0;if(L){$=A[ge*2],xe=A[ge*2+1],ve=A[de*2]-$,se=A[de*2+1]-xe,j=A[Ee*2]-$,Me=A[Ee*2+1]-xe;let me=Ku((ve*Me-se*j)*_e)*C,P=0;for(;me>=3.5&&P<L.length-1;)me*=.25,P++;w=L[P].bytes,k=L[P].w,ue=L[P].h}for(let me=N;me<=be;me++,Te+=fe,R+=Re)for(let P=Ie,K=Te,le=R,pe=i*me+Ie;P<=Fe;P++,K+=Ce,le+=J,pe++){if(K<-1e-5||le<-1e-5||K+le>1.00001)continue;let Ae=1-K-le,we=m[z+2]*Ae+m[re+2]*K+m[Q+2]*le;if(we>=o[pe]||we<-1||we>1)continue;let Pe=255,te=255,Xe=255;if(w){let wt=$+K*ve+le*j,Ct=xe+K*se+le*Me,Tt=yr(k-1,bn(0,wt*k|0))+yr(ue-1,bn(0,(U?1-Ct:Ct)*ue|0))*k<<2;if(w[Tt+3]<64)continue;Pe=w[Tt],te=w[Tt+1],Xe=w[Tt+2]}o[pe]=we;let Oe=Ae*m[z+6]+K*m[re+6]+le*m[Q+6],Le=pe<<2;if(ce){let wt=Ae*ce[ge*2]+K*ce[de*2]+le*ce[Ee*2];if(wt>.001){let Ct=Ae*ce[ge*2+1]+K*ce[de*2+1]+le*ce[Ee*2+1],Tt=x,kt=ge*3,Yt=de*3,on=Ee*3,Xn=Ae*Tt[kt]+K*Tt[Yt]+le*Tt[on],si=Ae*Tt[kt+1]+K*Tt[Yt+1]+le*Tt[on+1],Ji=Ae*Tt[kt+2]+K*Tt[Yt+2]+le*Tt[on+2],Jt=1/vr(Xn*Xn+si*si+Ji*Ji+1e-10);Xn*=Jt,si*=Jt,Ji*=Jt;let Ss=si+Xn*.24-.315-he,br=Xn-si*.24+.31+he*.74,$i=Xn+si*.27-.655+he*.49,xi=si-.12*Xn+.52+he*.5,_i=1/(1+252*Ss*Ss),ri=1/(1+377*br*br),js=1/(1+640*$i*$i),wr=1/(1+393*xi*xi),Qs=1-bn(0,Ji),bs=(_i*_i*(.94-.79*Ku(Xn))+ri*ri*(.68-.53*Ku(si)))*yr(1,bn(0,(Ji-.08)/.47)),E=.43*js*js+.22*wr*wr+.076*Qs*Qs*Qs,V=Ct*wt*(242*bs+13*(_i+ri)),ae=Ct*wt*E*243,ne=1-.704*wt,ie=Oe*(1-.61*wt);r[Le]=D+ie+.94*V+.71*ae+ne*Pe*(Ae*m[z+3]+K*m[re+3]+le*m[Q+3]),r[Le+1]=F+ie+.99*V+.87*ae+ne*te*(Ae*m[z+4]+K*m[re+4]+le*m[Q+4]),r[Le+2]=O+ie+V+ae+ne*Xe*(Ae*m[z+5]+K*m[re+5]+le*m[Q+5]),r[Le+3]=255;continue}}let nt=(1-ye)*r[Le+3]/255,St=ye/(ye+nt),Mt=1-St;r[Le]=St*(D+Oe+Pe*(Ae*m[z+3]+K*m[re+3]+le*m[Q+3]))+Mt*r[Le],r[Le+1]=St*(F+Oe*.99+te*(Ae*m[z+4]+K*m[re+4]+le*m[Q+4]))+Mt*r[Le+1],r[Le+2]=St*(O+Oe*1.03+Xe*(Ae*m[z+5]+K*m[re+5]+le*m[Q+5]))+Mt*r[Le+2],r[Le+3]=255*(ye+nt)}}}return function(y,d){return y.updateMatrixWorld(),d.updateMatrixWorld(),l.copy(d.matrixWorldInverse),c.multiplyMatrices(a,d.projectionMatrix),r.fill(0),o.fill(2),y.traverseVisible(b),n.putImageData(s,0,0),t}}var Bd={molt:[.68,1,.53,1],fall:[.35,.91,.7,2],arrival:[.62,1,1.6,5],pulse:[.41,.91,.31,3],victory:[.52,1,1.7,6],defense:[.49,.75,1.4,6]},Ju=new Map;function rg(i){return Ju.has(i)||Ju.set(i,fetch("audio/"+i+".wav").then(e=>{if(!e.ok)throw Error("audio "+i+" "+e.status);return e.arrayBuffer()}).catch(()=>null)),Ju.get(i)}function og(){for(let i of Object.keys(Bd))i!=="defense"&&rg(i)}function ag(i,e,t,n){let s=new Map,r=new Set,o=new Map,a=0,l=0,c=0,u=!1;function f(g){return s.has(g)||s.set(g,rg(g).then(_=>{if(!_)throw Error(g);return i.decodeAudioData(_.slice(0))}).catch(()=>null)),s.get(g)}for(let g of Ju.keys())f(g);function h(){c++,a=l=0,o.clear();for(let g of r)try{g.stop()}catch{}r.clear(),t.gain.cancelScheduledValues(i.currentTime),t.gain.setTargetAtTime(.78,i.currentTime,.014)}async function p(g,_=!1){if(!Object.hasOwn(Bd,g))return!1;let[m,x,M,T]=Bd[g],b=i.currentTime;if(_&&h(),!_&&(b-(o.get(g)??-10)<M||l>b&&T<a))return!1;o.set(g,b),(T>=a||b>=l)&&(a=T,l=b+M*.63);let S=c,y=await f(g==="defense"?"arrival":g);if(S!==c||!_&&i.currentTime-b>1.2)return!1;if(!y)return u||(console.warn("Event audio unavailable, using built-in cue."),u=!0),n(),!1;let d=i.currentTime;for(let I of r)if(!(I.priority>T&&!_)){I.mix.gain.setTargetAtTime(0,d,.03);try{I.stop(d+.18)}catch{}}let v=i.createBufferSource(),A=i.createGain();return v.buffer=y,v.playbackRate.value=x,A.gain.value=m,v.mix=A,v.priority=T,v.connect(A),A.connect(e),r.add(v),v.onended=()=>{r.delete(v),v.disconnect(),A.disconnect()},t.gain.cancelScheduledValues(d),t.gain.setTargetAtTime(T>=5?.26:.49,d,.012),t.gain.setTargetAtTime(.78,d+Math.min(1.15,M*.71),.19),v.start(d),!0}return{play:p,clear:h}}var $u={hiss:[.48,.69,.26],coil:[.48,.79,.24],land:[.8,.104,.18],claw:[.82,.09,.24],crack:[.78,.12,.23],skitter:[.82,.27,.34],scuttle:[.86,.66,.32],wings:[.23,.5,.46]},kd=new Map;function lg(i){return kd.has(i)||kd.set(i,fetch("sfx14/"+i+".wav",{priority:"low"}).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)),kd.get(i)}if(typeof window<"u")for(let i of Object.keys($u))lg(i);function cg(i){let t=2*Math.PI,n=(ee,Se)=>ee+(Se-ee)*Math.random(),s=()=>Math.random()*2-1,r=!1,o=!1,a=new Map,l=(ee=1)=>{let Se=i.createGain();return Se.gain.value=ee,Se},c=l(.78),u=l(.88),f=l(1),h=l(0),p=i.createDynamicsCompressor();p.threshold.value=-14,p.ratio.value=5,p.knee.value=10,p.attack.value=.002,p.release.value=.145;let g=l(1),_=l(1),m=l(1),x=!1,M=null;c.connect(g),g.connect(p),m.connect(p),p.connect(u),f.connect(_),h.connect(_),_.connect(p),u.connect(i.destination);let T=i.createBiquadFilter();T.type="bandpass",T.frequency.value=1450,T.Q.value=.43,c.connect(T);for(let[ee,Se,Ie]of[[.027,-.51,.095],[.046,.54,.069],[.093,.17,.042]]){let Fe=i.createDelay(.12),N=l(Ie);if(Fe.delayTime.value=ee,T.connect(Fe),Fe.connect(N),i.createStereoPanner){let be=i.createStereoPanner();be.pan.value=Se,N.connect(be),be.connect(g)}else N.connect(g)}function b(ee,Se,Ie=!1){let Fe=Math.ceil(ee*24e3),N=Ie?Math.floor(.25*24e3):0,be=i.createBuffer(Ie?2:1,Fe,24e3);for(let _e=0;_e<be.numberOfChannels;_e++){let J=function(w,k,ue,$,xe,ve=9e-4,se=4.9){let j=0,Me=Math.round(w*24e3),me=Math.min(Math.ceil(24e3*k),Ce.length-Me),P=$-ue;for(let K=0;K<me;K++){let le=K/(24e3*k),pe=1-le;j+=t/24e3*(ue+P*le*(2-le)),Ce[Me+K]+=xe*Math.sin(j)*Math.min(1,K/(24e3*ve))*Math.exp(-se*le)*Math.min(1,pe*14)}},fe=function(w,k,ue,$,xe,ve=7e-4,se=4){let j=Math.round(w*24e3),Me=Math.min(Math.ceil(k*24e3),Ce.length-j),me=1-Math.exp(-t*ue/24e3),P=1-Math.exp(-t*$/24e3),K=0,le=0;for(let pe=0;pe<Me;pe++){let Ae=pe/(24e3*k);K+=P*(s()-K),le+=me*(K-le),Ce[j+pe]+=xe*(K-le)*Math.min(1,pe/(24e3*ve))*Math.exp(-se*Ae)*Math.min(1,(1-Ae)*10)}},Re=function(w,k,ue){fe(w,.016,920,7900,ue*.91),J(w,.025,k,k*.77,ue*.48,32e-5),J(w+7e-4,.019,k*2.14,k*1.89,ue*.26,48e-5),fe(w+.004,.048,360,2400,ue*.5)},Te=function(w,k,ue,$){for(let xe=0;xe<ue;xe++){let ve=(xe+Math.random())/ue;fe(w+k*ve*ve,n(.006,.028),n(430,1200),n(2750,8200),$*n(.5,1)*(1-ve*.78))}},Ce=new Float32Array(Fe+N);Se({a:Ce,ping:J,grit:fe,crack:Re,scatter:Te},_e);let R=be.getChannelData(_e);for(let w=0;w<Fe;w++){let k=Ce[w];if(w<N){let ue=w/N;k=k*ue+Ce[Fe+w]*(1-ue)}R[w]=Ie?k:Math.tanh(k*1.25)*.87}}return be}let S=[.21,.36,.51,.79,.74,.44,.69,.86,.94,1,.27,.73,.92,1.03,1],y=[3100,2200,1720,1020,1210,2380,980,1480,1390,860,2690,1060,1830,814,1080];function d(ee,Se){let Ie=S[ee],Fe=y[ee]*n(.93,1.07);return b(.61,({ping:N,grit:be,crack:_e,scatter:Ce})=>{if(be(0,.063,310,2100,.41*Ie,.015,2.4),_e(.016,Fe,.3+.28*Ie),N(.016+.001,.09+Ie*.17,235-Ie*93,104-Ie*49,.16+.48*Ie,.0019),N(.016+.003,.055+Ie*.057,Fe*.41,Fe*.16,.18+Ie*.12),be(.016+.002,.14+Ie*.14,65,650,.39+Ie*.65,.003),Ce(.016+.005,.09+Ie*.2,5+Math.round(13*Ie),.09+.08*Ie),ee===0)_e(.031,2840,.19);else if(ee===14)_e(.028,1980,.48),_e(.049,1200,.39),be(.053,.098,630,4410,.43,.006),N(.12,.15,167,59,.37,.008),be(.298,.189,90,530,.7,.002),Ce(.302,.154,12,.105);else if(ee===1||ee===4)_e(.044,Fe*1.43,.43),be(.056,.12,890,5200,.3,.006),_e(.109,Fe*.82,.17);else if(ee===2)be(.002,.099,1160,6400,.46,.019,2.9),_e(.068,Fe*1.29,.38);else if(ee===5){for(let fe=1;fe<5;fe++)N(.006,.24,fe*235,fe*142,.085/Math.sqrt(fe),.021,2.6);be(.063,.15,2200,6300,.23,.028)}else if(ee===6)be(.011,.27,270,1700,.92,.015),Ce(.024,.135,15,.172);else if(ee===7){for(let fe=0;fe<8;fe++)_e(.034+fe*(.013+.002*fe),Fe*n(.67,1.54),.34*Math.pow(.78,fe));be(.065,.25,740,3600,.35,.018)}else if(ee===8)_e(.031,830,.42),N(.015,.105,3890,2580,.16,.001),be(.022,.143,1880,7600,.31),_e(.08,2070,.21);else if(ee===10){N(.014,.071,620,216,.23,.002),N(.043,.102,319,128,.18,.006);for(let fe=0;fe<5;fe++)be(.031+fe*.014,.043,680,3460,.17-fe*.016,.003)}else if(ee===11){_e(.036,830,.27);for(let fe of[.083,.18,.268])be(fe,.127,185,2220,.63,.019,3.6),Ce(fe,.053,5,.108);_e(.366,1120,.17)}else if(ee===12)_e(.023,2570,.4),be(.022,.105,780,5380,.53,.004),be(.061,.51,2490,8160,.27,.052,2.82),be(.119,.318,801,3770,.27,.045),Ce(.106,.21,10,.11);else if(ee===3||ee===9||ee===13){let fe=ee===9||ee===13?.289:.218;N(.016,.28,109,46,.45*Ie,.005),_e(.041,705,.35),be(.051,.15,130,1640,.61,.024),N(fe,.26,121,51,.42*Ie,.004),be(fe,.19,50,1420,.72,.005),Ce(fe,.22,13,.145),_e(fe+.008,1130,.26)}Se&&_e(.014+n(.013,.031),Fe*.75,.19)})}let v=()=>b(.57,({grit:ee,crack:Se,ping:Ie,scatter:Fe})=>{Ie(.014,.415,126,42,.58,.008),ee(.008,.31,160,1630,1,.014),Se(.019,985,.39),Se(.057,1530,.32),Se(.091,734,.25),Fe(.067,.36,32,.18)}),A=ee=>b(.42,({ping:Se,grit:Ie,crack:Fe,scatter:N})=>{let be=S[ee];if(Ie(.002,.25,250,2900,.43,.055,2.85),N(.008,.31,18,.19),Fe(.056,y[ee],.26),Se(.059,.26,179,58,.23+be*.23,.004),Ie(.061,.22,90,950,.84,.004),ee===10&&(Se(.01,.086,730,324,.27,.004),Se(.1,.061,507,247,.12,.003)),ee===11&&N(.024,.296,27,.145),ee===12&&Ie(.002,.397,2080,9140,.38,.052,2),ee===5)for(let _e=1;_e<4;_e++)Se(.011,.33,144*_e,222*_e,.06,.055,2.5)}),I=()=>b(.92,({ping:ee,grit:Se,crack:Ie,scatter:Fe})=>{Se(.001,.51,440,4330,.32,.111,3.1),Fe(.007,.22,18,.14),Ie(.119,1360,.31),ee(.119,.49,103,54,.52,.005);for(let[N,be]of[[825,.13],[1737,.077],[2690,.035],[4015,.024]])ee(.119,.76,N,N*.995,be,.002)});function L(ee){return b(ee?4.68:6.76,({a:Se,ping:Ie,grit:Fe})=>{let N=0,be=0,_e=0,Ce=0;for(let J=0;J<Se.length;J++){let fe=s();N+=.034*(fe-N),be+=.235*(fe-be),_e+=.83*(fe-_e),Ce+=55e-6*(s()-Ce),Se[J]=ee?(be-N)*.049+(_e-be)*.022:((be-N)*.014+N*.042)*(1+Math.min(.48,Math.max(-.48,Ce*79)))}if(ee)for(let J=0;J<205;J++){let fe=n(0,4.77),Re=n(660,3200);Fe(fe,.037,n(240,1e3),n(2e3,7e3),n(.018,.063)),J%6===0&&Ie(fe+.001,.039,Re,Re*1.41,.017)}else{for(let J=0;J<4;J++){let fe=n(.12,6.1),Re=n(3200,4400);for(let Te=0;Te<5;Te++)Ie(fe+Te*.034,.028,Re,Re*.981,.0041,.006,1.45)}for(let J=0;J<12;J++)Fe(n(0,6.1),.53,470,2600,.012,.15,2.8)}},!0)}let U=(ee,Se)=>{let Ie=i.createBufferSource();Ie.buffer=L(Se),Ie.loop=!0,Ie.connect(ee),Ie.start()};U(f,!1);let C=!1,D=0,F=-1,O=-1,H=-1,B=-1,G=new Map,Z=new Map;for(let ee of Object.keys($u))lg(ee).then(Se=>Se&&i.decodeAudioData(Se.slice(0))).then(Se=>{Se&&a.set("cue:"+ee,Se)}).catch(()=>{});function ce(){G.clear();let ee=i.currentTime;for(let[Se,Ie]of Z){Ie.gain.setTargetAtTime(0,ee,.006);try{Se.stop(ee+.035)}catch{}}Z.clear()}let he=(ee,Se,Ie,Fe=.32,N=1)=>{if(r||x||D>=14)return;let be=a.get(ee);be||(be=Se(),a.set(ee,be));let _e=i.createBufferSource(),Ce=l(Ie);_e.buffer=be,_e.playbackRate.value=N*n(.93,1.07),_e.connect(Ce);let J;Fe&&i.createStereoPanner?(J=i.createStereoPanner(),J.pan.value=n(-Fe,Fe),Ce.connect(J),J.connect(c)):Ce.connect(c),D++,Se||Z.set(_e,Ce),_e.onended=()=>{D--,Z.delete(_e),_e.disconnect(),Ce.disconnect(),J?.disconnect()},_e.start()};function ye(ee,Se=1){if(r||x||D>=14||!Number.isFinite(Se)||Se<=0||!Object.hasOwn($u,ee)||!a.has("cue:"+ee))return!1;let[Ie,Fe,N]=$u[ee],be=i.currentTime;return be-(G.get(ee)??-10)<Fe?!1:(G.set(ee,be),he("cue:"+ee,null,Ie*Math.min(1.6,Se)/(1+.055*D),N),!0)}let Y=(ee,Se,Ie)=>ee.gain.setTargetAtTime(Se,i.currentTime,Ie);function ge(ee){!!ee!==o&&(o=!!ee,o&&!C&&(U(h,!0),C=!0),Y(f,o?.32:1,.36),Y(h,o?1:0,.24))}let de=ag(i,m,c,ze);function Ee(ee,Se=!1){return r||x&&!Se?Promise.resolve(!1):de.play(ee,Se)}function z(ee){Y(g,ee.combat/80,.035),Y(_,ee.env/70,.035),Y(m,ee.events/80,.035)}function re(ee){x!==ee&&(x=ee,ee&&(de.clear(),ce()),_.gain.cancelScheduledValues(i.currentTime),Y(g,x?0:Q.combat/80,.022),Y(_,x?0:Q.env/70,.022))}let Q={combat:80,env:70,events:80};function W(ee){Q=ee,z(x?{...ee,combat:0,env:0}:ee)}function oe(ee){ee!==M&&(M=ee,ee>0&&ee<=10&&!r&&!x&&he("clock",()=>b(.16,({ping:Se,grit:Ie})=>{Se(.001,.12,211,82,.45,.002),Se(.003,.055,950,800,.18),Ie(.002,.021,640,3800,.21)}),ee<=3?.46:.28,0,ee<=3?1.14:1))}function De(){de.clear(),ce(),M=null}function Be(ee){r=!!ee,r&&De(),Y(u,r?0:.88,.012)}let ke=-1;function $e(ee,Se,Ie=0){if(r||x||i.currentTime-ke<.062)return;ke=i.currentTime;let Fe=S[ee],N=ee===12||ee===11||ee===6,be=ee===9||ee===13||ee===14||ee===3;Se?he("pre"+ee,()=>b(.23,({grit:_e,scatter:Ce})=>{_e(0,.21,N?390:90,N?5500:2100,.64,.082,1.93),_e(.042,.128,150,be?980:2300,.76,.07,2.21),be&&Ce(.017,.106,6,.145)}),.21+.24*Fe,.22,Ie===3?.81:Ie===1?1.17:1):he("snap"+ee,()=>b(.225,({grit:_e,crack:Ce,ping:J,scatter:fe})=>{Ce(.004,y[ee]*1.15,.56),J(.008,.136,be?172:240,72,.48*Fe,.003),_e(.002,.136,260,N?5360:2500,.52,.002),fe(.027,.087,5,.091)}),.26+.32*Fe)}function et(ee,Se){if(r)return;let Ie=i.currentTime,Fe=S[ee];if(Ie-F>(ee===0?.077:.032)||Fe>.72&&Ie-O>.072||Se){let N=Math.random()<.5?0:1;he("h"+ee+N,()=>d(ee,N),(.31+.37*Fe)*n(.86,1.03)/(1+.084*D)),F=Ie,Fe>.72&&(O=Ie)}Se&&he("kill",v,.49,.15)}function ze(){r||i.currentTime-B<.56||(B=i.currentTime,he("king",I,.53,0))}function rt(ee,Se){r||(i.currentTime-H>.06&&(H=i.currentTime,he("s"+ee,()=>A(ee),.52)),Se&&ze())}return{hit:et,snap:$e,special:ye,spawn:rt,crown:ze,update:ge,mute:Be,event:Ee,setMix:W,clock:oe,pause:re,reset:De}}var qs=i=>document.getElementById(i);function ug({onCreate:i,isBoss:e,isPaused:t}){let n=qs("audioBtn"),s=qs("mixer"),r=null,o=null,a=!0,l=0,c=!0,u={combat:80,env:70,events:80};if(s){og();try{let x=JSON.parse(localStorage.getItem("kodoku:sound:v1"));for(let M of Object.keys(u))Number.isFinite(x?.[M])&&(u[M]=Math.max(0,Math.min(100,x[M])))}catch{}}function f(){for(let x of[n,qs("enableMixer")])x&&(x.textContent=a?"\u97F3\u3092\u51FA\u3059":"\u97F3 ON",x.title=a?"\u97F3\u3092\u51FA\u3059":"\u6D88\u97F3\u3059\u308B",x.setAttribute("aria-pressed",String(!a)))}async function h(){let x=++l;try{let M=window.AudioContext||window.webkitAudioContext;if(!M)throw Error("Web Audio unavailable");(!r||r.state==="closed")&&(r=new M,o=null,r.onstatechange=()=>{!a&&r.state==="interrupted"&&(n.textContent="\u97F3\u3092\u518D\u958B")});let T=r.resume();return o||(o=cg(r),o.mute(!0),o.setMix(u),i(o)),await T,x!==l?!1:(a=!1,o.mute(!1),o.pause(t()||!!s?.open),f(),!0)}catch{return a=!0,f(),n.textContent="\u97F3\u3092\u518D\u8A66\u884C",s&&(qs("soundHint").textContent="\u518D\u751F\u3067\u304D\u307E\u305B\u3093\u3002\u30D6\u30E9\u30A6\u30B6\u306E\u97F3\u58F0\u8A2D\u5B9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"),!1}}async function p(){if(!a&&r?.state==="running"){l++,c=!1,a=!0,o.mute(!0),f();return}c=!0,await h()&&(s?.open||t()?o.event("molt",!0):e()?o.event("arrival"):o.crown())}if(n.onclick=p,f(),!s)return{open:()=>!1};let g=!1,_=async()=>{if(!(!c||g||!a&&r?.state==="running")){g=!0;try{await h()}finally{g=!1}}};_();for(let x of["pointerdown","keydown","touchend"])addEventListener(x,()=>{c&&r&&r.state==="suspended"&&r.resume().catch(()=>{}),_()},!0);qs("enableMixer").onclick=p,qs("soundSettings").onclick=()=>{s.showModal(),o?.pause(!0)},qs("shutMix").onclick=()=>s.close(),s.onclose=()=>{o?.reset(),o?.pause(t())};for(let x of Object.keys(u)){let M=qs("mix-"+x);M.value=u[x],M.nextElementSibling.value=u[x]+"%",M.oninput=()=>{u={...u,[x]:Number(M.value)},M.nextElementSibling.value=M.value+"%",o?.setMix(u);try{localStorage.setItem("kodoku:sound:v1",JSON.stringify(u))}catch{}}}let m=0;for(let x of s.querySelectorAll("[data-cue]"))x.onclick=async()=>{let M=++m;if((a||r?.state!=="running")&&!await h()||M!==m||!s.open)return;let T=await o.event(x.dataset.cue,!0);M===m&&s.open&&(qs("soundHint").textContent=T?"\u8A66\u8074\u3000"+x.textContent:"\u97F3\u6E90\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002")};return{open:()=>s.open}}function hg({kinds:i,files:e,getState:t,spawn:n}){let s=new Set,r=Object.freeze(i.map(([a,l],c)=>Object.freeze({species:e[c],label:a,coins:l,slots:c===0?5:1})));function o(a={}){let l=x=>({ok:!1,reason:x});if(!a||typeof a!="object")return l("invalid");let{species:c,name:u,eventId:f,userId:h}=a;if(h!=null&&(typeof h!="string"||!h.trim()||h.length>80))return l("userId");if(typeof u!="string"||!u.trim())return l("name");if(typeof f!="string"||!f.trim()||f.length>160)return l("eventId");let p=f.trim();if(s.has(p))return l("duplicate");let g=e.indexOf(c);if(g<0)return l("species");let _=t();if(!_.ready)return l("loading");if(_.trial)return l("trial");if(_.triad)return l("triad");if(_.paused)return l("paused");if(_.alive+(_.reserved||0)+r[g].slots>_.capacity)return l("full");let m=Array.from(u.trim().replace(/[\u0000-\u001f\u007f]/g,"")).slice(0,9).join("");return m.trim()?(h==null?n(g,m,!0):n(g,m,!0,!1,h.trim()),s.add(p),s.size>4096&&s.delete(s.values().next().value),{ok:!0,eventId:p,species:c,name:m,slots:r[g].slots}):l("name")}window.Kodoku=Object.freeze({version:1,roster:r,state:t,summon:o})}var zd={duration:3e3,hit:2100},Sl={duration:5e3,hit:3700},fg=Object.freeze({gila:zd,tarantula:zd,scolopendra:zd,scorpio:Sl,hercules:Sl,viper:Sl,ricky:Sl,giraffa:Sl});function dg({kinds:i,files:e,strike:t,blocked:n=()=>!1}){let s=document.querySelector("main"),r=null,o=_=>!!fg[e[_]];function a(){r?.dispose()}function l(){r?.tick()}document.addEventListener("visibilitychange",l),window.addEventListener("pageshow",l);let c=new Map;function u(_){let m=document.createElement("video");return m.preload="auto",m.muted=m.defaultMuted=m.playsInline=!0,m.disablePictureInPicture=m.disableRemotePlayback=!0,m.setAttribute("aria-hidden","true"),m.src=_,m}function f(_){c.has(_)||(c.set(_,null),fetch(_+".mp4?v=14",{priority:"low"}).then(m=>{if(!m.ok)throw Error();return m.blob()}).then(m=>{if(c.has(_)){let x=URL.createObjectURL(m);c.set(_,{url:x,video:u(x)})}}).catch(()=>c.delete(_)))}window.addEventListener("pagehide",_=>{if(!_.persisted){a();for(let m of c.values())m&&URL.revokeObjectURL(m.url);c.clear()}});function h(){e.forEach((_,m)=>{if(!o(m))return;let x=new Image;x.fetchPriority="low",x.src="intro/"+_+".webp?v=14",navigator.connection?.saveData||f("intro/"+_)})}function p(_){a(),o(_)&&g(_,null,()=>{})}function g(_,m,x){let[M,T]=i[_],b="intro/"+e[_],{duration:S,hit:y}=fg[e[_]],d=document.createElement("div");d.className=S===5e3?"summon-reel long":"summon-reel",d.innerHTML=`<div class="reel-still"></div>
      <div class="reel-grade"></div>
      <div class="reel-price"></div>
      <div class="reel-title"><div></div><b></b></div>`;let v=c.get(b),A=v?.video||u(b+".mp4?v=14");d.querySelector(".reel-still").after(A),d.querySelector(".reel-price").textContent=T.toLocaleString("ja-JP")+" \u30B3\u30A4\u30F3",d.querySelector(".reel-title div").textContent=m===null?"\u53EC\u559A":m+" \u304C\u53EC\u559A",d.querySelector(".reel-title b").textContent=M,d.classList.toggle("long-title",M.length>10),d.querySelector(".reel-still").style.backgroundImage='url("'+b+'.webp?v=14")',d.style.setProperty("--duration",S+"ms"),s.append(d);let I=!1,L=!1,U=!1,C=!1,D=!1,F=0,O=0,H=performance.now(),B=[],G=0,Z={dispose:he,tick:z};r=Z;function ce(){G++,A.onplaying=A.onerror=A.onended=null,A.pause(),v&&!A.error?A.readyState&&(A.currentTime=0):(v&&(URL.revokeObjectURL(v.url),c.delete(b)),A.removeAttribute("src"),A.load())}function he(){r===Z&&(r=null,I||ce(),d.remove())}function ye(){B=d.getAnimations?.({subtree:!0})||[];for(let re of B)re.pause(),re.currentTime=F}function Y(){L||r!==Z||(L=!0,H=performance.now(),O=0,d.classList.add("playing"),ye())}function ge(){I||r!==Z||(I=!0,ce(),d.classList.add("still"),L?ye():Y())}function de(){let re=++G;try{A.play()?.catch(()=>{re===G&&!U&&ge()})}catch{ge()}}function Ee(){r===Z&&(he(),x())}function z(){if(r!==Z)return;let re=performance.now(),Q=Math.max(0,re-H);if(H=re,document.hidden||n()){U||(U=!0,G++,I||A.pause());return}if(!(U&&(U=!1,!I&&!D&&de(),!D))){if(I)F+=Q;else{let W=A.currentTime*1e3||0;if(W>F?(Y(),F=W,O=0):O+=Q,!D&&O>=(m===null?1750:950)){ge();return}}if(!(!L&&!D)){if(!C&&F>=y&&(C=!0,t(_)),D||F>=S){Ee();return}for(let W of B)W.currentTime=F}}}A.onplaying=Y,A.onerror=ge,A.onended=()=>{D=!0,z()},document.hidden||n()?U=!0:de()}return{eligible:o,play:g,preview:p,clear:a,warm:h,update:l,active:()=>!!r}}function pg({intros:i,enter:e,changed:t=()=>{}}){let n=[],s=null,r=0,o=0,a=()=>({introActive:!!s,pending:n.length+ +!!s,reserved:r});function l(){if(!s)for(;n.length;){let h=n[0];if(i.eligible(h.i)){if(o>1e-8)return;s=n.shift(),i.play(h.i,h.name,()=>{s===h&&(s=null,r-=h.slots,o=.8,e(h.i,h.name,h.key),t(a()))});return}n.shift(),r-=h.slots,e(h.i,h.name,h.key)}}function c(h,p,g=null){let _=h===0?5:1;r+=_,n.push({i:h,name:p,key:g,slots:_}),l(),t(a())}function u(h){if(!s&&(o=Math.max(0,o-h),n.length)){let p=n.length;l(),n.length!==p&&t(a())}}function f(){s=null,n.length=0,o=r=0,i.clear(),t(a())}return{submit:c,advance:u,reset:f,status:a}}var Ue=i=>document.getElementById(i),X=Ue("arena").getContext("2d"),{sin:Ye,cos:ht,PI:Ht,hypot:ti,random:Zs}=Math,dt=(i,e,t)=>Math.min(t,Math.max(e,i)),di=(i,e)=>i+(e-i)*Zs(),mg=(...i)=>new q(...i),gn=[["\u30A2\u30EA \xD75",1,21,5,70,10,13521446],["\u30CF\u30B5\u30DF\u30E0\u30B7",5,65,12,69,17,11948340],["\u30AB\u30DE\u30AD\u30EA",10,72,16,83,21,8439361],["\u30AB\u30D6\u30C8\u30E0\u30B7",20,144,16,54,24,9984057],["\u30AF\u30EF\u30AC\u30BF",30,119,22,61,24,4412009],["\u30B9\u30BA\u30E1\u30D0\u30C1",50,80,17,115,22,16361751],["\u30BF\u30E9\u30F3\u30C1\u30E5\u30E9",100,155,18,71,25,12019001],["\u30AA\u30AA\u30E0\u30AB\u30C7",299,340,31,79,24,14567960],["\u30B5\u30BD\u30EA",500,480,38,58,26,15350300],["\u30D8\u30E9\u30AF\u30EC\u30B9",1e3,950,64,51,29,15383102],["\u6BD2\u30AC\u30A8\u30EB",15,66,10,68,17,2330101],["\u6BD2\u30C8\u30AB\u30B2",99,128,17,57,24,15369761],["\u6BD2\u86C7",2150,2300,100,74,29,14953492],["\u30EA\u30C3\u30AD\u30FC\u30D6\u30EB\u30FC",1200,1100,70,51,29,5683967]];gn.push(["\u30AE\u30E9\u30D5\u30A1\u30CE\u30B3\u30AE\u30EA\u30AF\u30EF\u30AC\u30BF",999,...gn[9].slice(2,6),13933140]);function ia(i){let e=5.45*i.r,t=i.a;i.chain||(i.chain=Array.from({length:25},(r,o)=>[i.x-ht(t)*o*e/24,i.y-Ye(t)*o*e/24]));let n=i.chain;n[0]=[i.x,i.y];let s=t;for(let r=1;r<25;r++){let[o,a]=n[r-1],l=n[r],c=Math.atan2(a-l[1],o-l[0]);s+=dt(Math.atan2(Ye(c-s),ht(c-s)),-.24,.24),l[0]=o-ht(s)*e/24,l[1]=a-Ye(s)*e/24}}var ft=[],jo=[],Ne=0,jd=0,Vd=3,Ft,ni=!0,$s=!1,mi=0,yg,fa=0,Hd=["\u7D05\u84EE","\u3072\u306A\u305F","\u73B2","\u304F\u308D","\u86CD","\u3042\u305A\u304D","\u307E\u308B","\u767D\u591C","\u5C0F\u6885","\u30CF\u30EB","\u6708\u5F71","\u30AB\u30A4"];async function vg(i){let e=0,t=()=>i(++e);await Promise.all([eg(t),V0(t),K0(t)])}var Qd=60,Tn=dg({kinds:gn,files:Yn,strike:i=>Lt?.hit(i,!1),blocked:()=>Nl()}),Qu=!1,sa=pg({intros:Tn,enter:rS,changed({introActive:i,pending:e}){let t=Ue("entranceStatus");t&&(t.hidden=!i,t.textContent=i?"\u6226\u95D8\u4E00\u6642\u505C\u6B62"+(e>1?"\u3000\uFF5C\u3000\u6B21\u306E\u53EC\u559A "+(e-1)+"\u4EF6":""):"",t.parentElement.classList.toggle("summoning",i))}});function Wd(i,e,t,n,s=null){if(ft.length+sa.status().reserved+(i?1:5)>Qd){to("\u5BB9\u5668\u304C\u3044\u3063\u3071\u3044\u3067\u3059"),Tn.active()&&(Ue("entranceStatus").textContent="\u6226\u95D8\u4E00\u6642\u505C\u6B62\u3000\uFF5C\u3000\u6E80\u54E1");return}sa.submit(i,e,s)}function rS(i,e,t=null){let n=nh(i,e,!0,!1,t);if(n&&Tn.eligible(i)){if(Qu=!0,Vt!==1){let s=i===7?-1.26:i===12?-1.02:i===9||i===13?.47:i===14?.36:0;Di=n.x+s*n.r*ht(n.a),pi=n.y+s*n.r*Ye(n.a),Nt=Vt===2?2.5:1.89,Js=dt(.71+pa,.31,1.51),Dl=0}fa=0,Ue("feed").textContent=(n.rare?"\u9EC4\u91D1\u5909\u7570\u3000":"")+e+"\u3000"+Wn(n)+" \u53C2\u6226\uFF01",Mr(0)}}var tn=!1,nn=325,Ks=535,ju=351,ra=1,Dn=!1,bl=!0,eh=!1,Lt,qe=null,Hn=null,cn=0,Vt=3,Ki=0,Qo=0,gi=0,ea=0,da=0,pa=0,Nt=1,Di=225,pi=323,Js=1.43,ys=0,Dl=0,eo=[],El=[],Rl=!1,Ui=new Ba,wn=new Gs(-225,225,400,-400,.5,2200),oa=new Image,aa=document.createElement("canvas"),yn=null,Cl;try{let i=aa.getContext("webgl2",{alpha:!0,antialias:!0});i&&(yn=new zu({canvas:aa,context:i,alpha:!0,antialias:!0}))}catch{}yn||(Cl=Od(648,1152));Ui.add(new Qa(16775400,11638910,1.21));var ii=new Vs(16770228,2.3),Mg=new Vs(12838655,2.5),Sg=new Vs(16763267,.77),Il=new Hr(16758884,0,104);ii.position.set(-105,781,120);ii.target.position.set(225,0,325);Mg.position.set(190,110,-230);Sg.position.set(40,70,100);Ui.add(ii,ii.target,Mg,Sg,Il);if(yn){yn.setSize(900,1600,!1),yn.shadowMap.enabled=!0,yn.shadowMap.type=Wr,ii.castShadow=!0,ii.shadow.mapSize.set(1024,1024),ii.shadow.normalBias=.35,ii.shadow.bias=-33e-5,Object.assign(ii.shadow.camera,{left:-340,right:340,top:350,bottom:-350,near:50,far:1530}),ii.shadow.camera.updateProjectionMatrix();let i=new rn(new zr(1700,1700),new Ka({opacity:.53}));i.rotation.x=-Ht/2,i.position.set(225,-.4,325),i.receiveShadow=!0,Ui.add(i),aa.addEventListener("webglcontextlost",e=>{e.preventDefault(),yn=null,Cl=Od(648,1152),i.visible=!1})}var Wn=i=>i.i===14?"\u30AE\u30E9\u30D5\u30A1":gn[i.i][0].replace(" \xD75",""),ma=i=>Math.atan2(Ye(i),ht(i));function to(i){Ue("tip").textContent=i,fa=Ne+1.23}function Sr(i,e,t,n,s=1){for(let r=0;r<t;r++){let o=di(0,Ht*2),a=di(17,111);jo.push({x:i,y:e,z:s,dx:a*ht(o),dy:a*Ye(o),dz:di(20,139),size:di(.6,2.4),life:di(.18,.64),color:r%3?n:r%2?"#8b5a36":"#463223"})}}function Xd(i){let e=i.i<7||i.i===14?H0(i.i):i.i>=10&&i.i<=12?J0(i.i):tg(i.i);i.rig=e,Ui.add(e.root),i.mats=[],e.root.traverse(t=>{if(t.isMesh){if((i.i<7||i.i===14)&&(t.material=t.material.clone()),i.i===14){let n=t.geometry,s=n.attributes.position;if(!n.attributes.kodokuShell){let r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let a=o>=13202;r[2*o]=a?.48:s.getY(o)>.34?.36:.27,r[2*o+1]=a?1.23:1.06}n.setAttribute("kodokuShell",new Dt(r,2))}Hu(t.material)}i.mats.push(t.material),t.castShadow=!0,t.receiveShadow=!0,i.rare&&t.material.color.setRGB(2.25,1.48,.47)}})}function th(i){Ui.remove(i.rig.root),i.rig.dispose(),(i.i<7||i.i===14)&&i.mats.forEach(e=>e.dispose())}function nh(i,e,t=!1,n=!1,s=null){if(ft.length+sa.status().reserved+(i?1:5)>Qd){t&&to("\u5BB9\u5668\u304C\u3044\u3063\u3071\u3044\u3067\u3059");return}let r=++jd,o=r*2.4,a=!n&&t&&Zs()<.055,l=gn[i],c=l[2]*(a?1.5:1),u=225+112*ht(o),f=nn+128*Ye(o);n&&([u,f]=[[308,214],[117,194],[85,416],[326,385],[226,497],[165,319]][r-1],f=138+(f-138)*ra,u=225+(u-225)*.72,f=nn+(f-nn)*.5,o=Math.atan2(f-nn,u-225));let h;for(let p=0;p<(i?1:5);p++){let g=o+Ht;n&&i===9&&(g=.25),tn&&n&&(c=[237,222,207][i-7],[u,f]=[[229,195],[352,415],[95,395]][r-1],f=138+(f-138)*ra,u+=di(-17,17),f+=di(-15,15),g=Math.atan2(nn+8-f,225-u));let _={id:r,i,name:e,key:s,manual:t,x:u+(i?0:23*ht(p*1.26)),y:f+(i?0:23*Ye(p*1.26)),a:g,r:l[5],step:0,hit:0,atk:0,cd:n?.98:.36,hp:c,max:c,kills:0,rare:a,vx:0,vy:0,age:0,up:0,wind:0};if(i===7&&(ia(_),n)){let m=_.a;for(let x=1;x<=24;x++)m+=.153,_.chain[x]=[_.chain[x-1][0]-5.45*_.r*ht(m)/24,_.chain[x-1][1]-5.45*_.r*Ye(m)/24]}Xd(_),ft.push(_),h=_}return t&&Dn&&(Dn=!1,Ue("duel").textContent="\u4E09\u3064\u5DF4",Ue("reset").textContent="\u30EA\u30BB\u30C3\u30C8"),t&&tn&&(tn=!1,Ue("duel").textContent="\u4E09\u3064\u5DF4",ni=bl,oh()),n||(Sr(u,f,15,t?"#6ee9de":"#f2c772"),Lt?.spawn(i,a)),(t||a)&&(to((a?"\u9EC4\u91D1\u5909\u7570\u3000":"")+e+"\u3000"+l[0]),Vt!==1&&(qe=h,Hn=null,cn=Ne+2.3,Ki=cn+.55)),h}function oh(){Ue("autoBtn").textContent=ni?"\u81EA\u52D5 ON":"\u81EA\u52D5 OFF",Ue("autoBtn").setAttribute("aria-pressed",ni)}var Je=null,ga=0,vs=0,la=new Map,qi=null,ca=0,Xi=!1,Zi=null,Pl=[],ih=xh(),ah;function lh(i,e,t="gold",n=1.48,s=1){Zi&&Zi.until>Ne&&Zi.priority>s||(Zi={title:i,sub:e,tint:t,born:Ne,until:Ne+n,priority:s})}function bg(){for(let i of ft)i.duet&&Yd(i.duet),i.special=!1,i.act=void 0,i.lock=i.held=i.heldBy=null,i.wind=i.atk=i.grip=i.snaredUntil=i.toss=i.twist=i.sway=i.bank=i.beat=i.load=i.release=0,i.toxins=null,i.leap=0,i.cd=Math.max(.45,i.cd)}function ep(i){if(Je||tn||i.hp<=0||i.crowned)return;bg(),Je=i,i.crowned=!0,i.beforeRaid=i.max,i.raidStart=Ne;let e=ft.filter(n=>n!==i&&n.hp>0),t=e.reduce((n,s)=>n+gn[s.i][3],0);i.hp=i.max=Math.round(670+i.max*1.15+Math.min(1150,t*5.6)),i.up=i.fall=i.vx=i.vy=0,la.clear(),qi=null,vs=Ne+1.35,ga=vs+45,ca=vs+4.1,Ft=qe=i,Hn=null,Ki=Ne+3,cn=Ne+2.4;for(let n of e){let s=Math.atan2(n.y-i.y,n.x-i.x);n.vx=ht(s)*76,n.vy=Ye(s)*76}lh("\u8831\u6BD2\u306E\u4E3B\u3001\u964D\u81E8",i.name+"\u300020\u9023\u52DD\u3000\u5168\u54E1\u3067\u8A0E\u4F10\u305B\u3088","red",2.18,5),Ue("feed").textContent="\u5171\u95D8\u958B\u59CB\u3000\u53EC\u559A\u3057\u305F\u87F2\u306F\u5168\u54E1\u5473\u65B9",ua="",fa=0,gi=6,Il.intensity=6e3,Sr(i.x,i.y,42,"#ff8e4c",i.r*.68),Lt?.event("arrival")}function wg(i){let e=Je;if(!e)return;let[t,n]=[...la].sort((o,a)=>a[1]-o[1])[0]||[],s=i?"\u8A0E\u4F10\u6210\u529F":"\u8831\u6BD2\u306E\u4E3B\u3001\u9632\u885B\u6210\u529F",r=i?"\u3068\u3069\u3081\u3000"+i.name+"\u3000\uFF0F\u3000\u6700\u591A\u30C0\u30E1\u30FC\u30B8\u3000"+(t??i.name):e.name+" \u304C45\u79D2\u9593\u5B88\u308A\u629C\u3044\u305F";if(qi={result:s,detail:r,until:Ne+4,mvp:t,damage:n,slayer:i?.name},Je=null,ga=0,ca=0,bg(),!i){let o=e.hp/e.max;e.max=e.beforeRaid,e.hp=Math.min(e.max,Math.max(1,Math.ceil(e.max*o)))}vs=Ne+2.2,cn=Ne+2.7,Ki=cn+1,qe=i||e,Hn=null,fa=0,gi=7,Ue("feed").textContent=r,ua="",lh(s,r,i?"gold":"red",2.65,6),Sr(e.x,e.y,62,"#ffc768",e.r*.72),Lt?.event(i?"victory":"defense")}function oS(){let i=Je;if(!(!i||Ne<ca)){ca=Ne+(i.hp/i.max<.34?3.8:5.35),i.shock=Ne;for(let e of ft){if(e===i||e.hp<=0)continue;let t=e.x-i.x,n=e.y-i.y,s=ti(t,n)||1;if(s>3.55*i.r)continue;let r=170+120*(1-s/(3.55*i.r));e.vx=t*r/s,e.vy=n*r/s,e.up=Math.max(e.up,1),e.fall=92}gi=4.2,Sr(i.x,i.y,25,"#f38d45"),Lt?.event("pulse")}}function aS(i,e){i.shed=Ne;for(let t=0;t<32;t++){let n=t%2===0?1:-1,s=t/32,r=i.a+n*Ht*.5,o=(.5-s)*2.2*i.r,a=i.r*(.16+.24*Ye(s*Ht))*n,l=i.x+ht(i.a)*o-Ye(i.a)*a,c=i.y+Ye(i.a)*o+ht(i.a)*a;i.i===7&&i.chain&&([l,c]=i.chain[Math.min(24,Math.floor(s*24))]),Pl.push({x:l,y:c,h:i.r*.72,a:r+.45*Ye(t*5),speed:35+53*Ye(37*t)**2,d:2+i.r*(.09+.12*ht(t*9)**2),born:Ne+.105*s,j:t})}i.healthGain=e,lh(i.name+"\u3000"+Bl(i.kills),i.kills+"\u9023\u52DD\u3000\u8131\u76AE\u3067 HP +"+e,"jade",1.23,2),Lt?.event("molt")}function lS(i,e){let t=e===Je,n=i===Je,s=e===Ft&&e.kills>0&&!Je;if(i.kills++,!n){i.kills<=7&&(i.max+=gn[i.i][2]*.08);let r=_p(i.kills),o=i.hp;i.hp=Math.min(i.max,i.hp+(r?i.max*r:Math.min(e.max*.14,i.max*.1))),r&&aS(i,Math.round(i.hp-o))}ih.record(i),t?wg(i):s&&(lh("\u738B\u8005\u9665\u843D",i.name+" \u304C "+e.name+" \u306E"+e.kills+"\u9023\u52DD\u3092\u6B62\u3081\u305F","red",1.58,3),Lt?.event("fall")),Xi&&!Je&&!tn&&i.kills>=20&&!i.crowned&&(t?i.inherits=!0:ep(i))}function ch(i=!1,e=!1){if(Dn&&!e&&(ni=bl),e&&!Dn&&(bl=ni),Dn=e,e&&(ni=!1),Ue("reset").textContent=e?"\u901A\u5E38\u6226":"\u30EA\u30BB\u30C3\u30C8",sa.reset(),Qu=!1,Lt?.reset(),Je=Zi=qi=null,Pl=[],la.clear(),ga=ca=vs=0,i&&!tn&&(bl=ni),tn&&!i&&(ni=bl),i&&(ni=!1),tn=i,eh=!1,$d=-1,ua="",Ue("duel").textContent=tn||e?"\u518D\u6226":"\u4E09\u3064\u5DF4",oh(),Ue("duel").title=e?"\u30AE\u30E9\u30D5\u30A1\u5BFE\u30D8\u30E9\u30AF\u30EC\u30B9\u3092\u3082\u3046\u4E00\u5EA6":"\u30AA\u30AA\u30E0\u30AB\u30C7\u3001\u30B5\u30BD\u30EA\u3001\u30D8\u30E9\u30AF\u30EC\u30B9\u3067\u65B0\u3057\u3044\u5BFE\u6226\u3092\u59CB\u3081\u307E\u3059",[...ft,...eo].forEach(th),ft=[],eo=[],jo=[],El=[],Ft=qe=Hn=null,jd=Ne=mi=fa=cn=Ki=Qo=gi=ea=da=pa=ys=Dl=0,Vd=4,Nt=1,Di=225,pi=nn,Js=Vt===3?1.43:1.12,e){let t=Zs()<.5?[9,14]:[14,9],n=di(-.47,.47),s=di(75,93);for(let r of t){let o=nh(r,r===14?"\u30AE\u30E9\u30D5\u30A1":"\u30D8\u30E9\u30AF\u30EC\u30B9",!1,!0),a=r===14?1:-1;o.x=225-a*s*ht(n),o.y=nn-a*s*Ye(n),o.a=n+(r===14?0:Ht)}Ue("feed").textContent="\u30AE\u30E9\u30D5\u30A1\u3000\u5BFE\u3000\u30D8\u30E9\u30AF\u30EC\u30B9\u3000\u3000HP 260 \uFF0F \u653B\u6483 29",Nt=1.41,Js=.92;return}(tn?[7,8,9].sort(()=>Zs()-.5):new URLSearchParams(location.search).get("venom")==="1"&&!Xi?[13,10,11,8,12,9]:Xi?[7,0,2,8,5,9]:[3,0,2,4,5,1]).forEach((t,n)=>nh(t,Hd[n],!1,!0)),Ue("feed").textContent=tn?"\u4E09\u3064\u5DF4\u3000\u6700\u5F8C\u306E\u4E00\u5339\u304C\u52DD\u8005":"\u87F2\u3092\u30BF\u30C3\u30D7\u3067\u8FFD\u8DE1\u3000\uFF0F\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u8996\u70B9\u56DE\u8EE2"}function qd(i,e,t,n,s=!1){let r=e.hp<=0,o=Rn(i.i)&&!s||r,a=e.r*(e.i===7?.28:.72),l=e.x-ht(n)*a,c=e.y-Ye(n)*a;if(o&&Ne>Ki&&(Vt===0||Vt===3)&&!Je&&tp(i,e),(Vt===1||Ne>cn||i===qe||e===qe||i===Hn||e===Hn)&&o&&(gi=Math.max(gi,r?5.6:i.style===3?4.6:i.style===2?2.4:3.4),(i===qe||e===qe||r)&&(!Je||e===Je&&r)&&(Qo=Math.max(Qo,r?.066:i.style===3?.061:.033),ea=Math.max(ea,r?.32:i.style===3?.24:.132)),Il.position.set(l,21,c),Il.intensity=4100),s||(fp(i,e,Ne),e.kickDir=n,e.kick=i.style===3?1:i.style===1?.8:.51,e.kickSide=i.side||1,i.recoilTarget=e),s?(l=e.x,c=e.y,Sr(l,c,4,"#9ae861",e.r*.55)):Sr(l,c,o?21:6,o?"#f2bf72":"#cf995f",e.r*.51),El.push({x:l,y:c,h:e.r*.84,v:Math.round(t),age:0,kill:r,strong:o,angle:n,toxin:s}),(!s||r)&&Lt?.hit(i.i,r),Je&&e===Je){let f=i.name+(i.manual?"":"\u3014\u81EA\u52D5\u3015");la.set(f,(la.get(f)||0)+Math.min(t,Math.max(0,t+e.hp)))}if(r){let f=Je;lS(i,e),e.death=Ne,e.spin=Zs()<.5?-1:1,eo.push(e),!f&&!Je&&(Ue("feed").textContent=i.name+" \u304C "+e.name+" \u3092\u6355\u98DF\u3000\u3000"+Math.round(t)+" \u30C0\u30E1\u30FC\u30B8")}}function tp(i,e){qe=i,Hn=e,cn=Ne+1.62,Ki=cn+2.9;let t=Math.atan2(e.y-i.y,e.x-i.x);Dl=dt(.5*ma(2*(t-da)),-.78,.78),Rn(i.i)&&(cn=Ne+1.28+(i.style===3?.39:.21)),Ki=cn+(Rn(i.i)?1.82:2.75)}function gg(i,e){return i&&e&&i.hp>0&&e.hp>0&&i!==Je&&e!==Je&&!i.duet&&!e.duet&&!i.held&&!e.held&&!i.heldBy&&!e.heldBy&&!i.up&&!e.up&&Ne>=vs&&Ne>=(e.grace||0)}function Yd(i){let{a:e,b:t}=i;for(let n of[e,t])n.duet===i&&(n.duet=null,n.special=!1,n.act=void 0,n.bank=n.pitch=n.leap=n.toss=n.sway=n.wind=n.atk=n.beat=n.grip=n.twist=n.up=n.fall=0,n.vx=n.vy=0,n.lock=null,n.load=0,n.release=1);t.grace=Ne+.92,e.cd=Math.max(.28,e.cd),t.cd=Math.min(.34,Math.max(.07,t.cd))}function ta(i,e){let t=e===0?["skitter","claw","claw","skitter","claw","wings","scuttle","scuttle","claw","claw","skitter","claw","coil","claw","claw"][i]:e===1?["skitter","claw","claw","crack","crack","crack","skitter","crack","crack","crack","land","crack","hiss","crack","crack"][i]:"land";Lt?.special(t,e===1?.89:e===2?1:.86)}function cS(i,e,t){let n=i.i,s=vi[n],r=Math.atan2(e.y-i.y,e.x-i.x),o={a:i,b:e,baseX:i.x,baseY:i.y,angle:r,begin:Ne,delta:ma(e.a-r),dist:ti(e.x-i.x,e.y-i.y)/i.r,dmg:t,q:-.01};i.duet=e.duet=o,e.special=!1,e.act=void 0,e.atk=e.wind=e.load=e.beat=e.grip=e.leap=e.up=e.twist=e.toss=e.sway=0,i.ratio=e.r/i.r,i.act=0,i.special=!0,i.skillUntil=Ne+s.duration+(Rn(n)?3.1:4.8),i.echoed=!0,e.echoed=!0;for(let a of[i,e])a.lock=null,a.speed=a.vx=a.vy=a.hit=0,a.recoilTarget=null;ta(n,0),Vt===0&&!Je&&(Ne>cn||i===qe||i.manual||!qe?.duet&&Rn(n))&&(tp(i,e),cn=Ne+s.duration+.34,Ki=cn+.6),(Vt===1||i===qe||i.manual)&&(Ue("feed").textContent=Wn(i)+"\u3000"+s.name+"\u3000\u5BFE\u3000"+Wn(e))}function uS(i){let{a:e,b:t,baseX:n,baseY:s,angle:r,dmg:o,dist:a,delta:l,begin:c}=i,u=e.i,f=vi[u];if(e.hp<=0||t.hp<=0){Yd(i);return}let h=Ne-c,p=dt(h/f.duration,0,1),g=i.q,_=Ol(u,p,e.side,t.r/e.r,a);i.q=p,mh(e,h),e.lock=null;let m=ht(r),x=Ye(r),M=e.r,T=(y,d,v,A,I,L)=>{y.x=dt(n+M*(m*d-x*v),38,412),y.y=dt(s+M*(x*d+m*v),131,544),y.up=M*A,y.bank=I,y.pitch=L,y.speed=0,y.vx=y.vy=0};if(e.a=r+_.turn,t.a=r+l+_.spin,u===9||u===14||u===13){let y=dt((p-.63)/.37,0,1),d=y*y*(3-2*y),v=Ol(u,1,e.side),I=Math.atan2(v.z,v.x)-e.side*1.57;e.a+=d*I,t.a+=d*ma(I-v.spin)}T(e,_.ax,_.az,_.up,_.lean,_.tilt),T(t,_.x,_.z,_.h,_.bank,_.pitch),u===7&&ia(e),t.i===7&&ia(t);let b=u===3||u===9||u===13||u===14;g<f.hit&&p>=f.hit&&(ta(u,1),b&&(t.hit=.08,Lt?.snap(u,!0,3))),g<f.release&&p>=f.release&&[1,3,4,6,9,13,14].includes(u)&&(ta(u,2),Sr(t.x,t.y,13,"#ae8257",2),(qe===e||qe===t)&&(gi=Math.max(gi,4.4)));let S=b?f.release:f.hit;g<S&&p>=S&&(t.hit=.2,t.hp-=o,qd(e,t,o,Math.atan2(t.y-e.y,t.x-e.x)),t.hp>0&&(e===qe||Vt===1)&&(Ue("feed").textContent=Wn(e)+"\u3000"+f.name+"\u3000\u2212"+Math.round(o))),(p>=1||e.hp<=0||t.hp<=0)&&Yd(i)}function Tl(i){if(Ne+=i,Zi&&Ne>=Zi.until&&(Zi=null),mi=Math.max(0,mi-i),Pl=Pl.filter(t=>Ne-t.born<1.06),Je&&Ne>=ga&&wg(null),!Je&&Ne>vs){let t=ft.find(n=>n.inherits&&n.hp>0&&!n.crowned);t&&(t.inherits=!1,ep(t))}if(Je&&oS(),Ne>=vs)for(let t of ft)t.hp>0&&t.toxins&&dp(t,Ne,qd);Ne>Vd&&ni&&(ft.length<18&&nh(Zs()<.24?0:[1,2,3,4,5,10,11][Math.floor(Zs()*7)],Hd[jd%Hd.length]),Vd=Ne+(ft.length<6?1.42:2.98));for(let t of ft){if(t.hp<=0)continue;if(t.duet){t.age+=i,t.cd-=i,t.hit=Math.max(0,t.hit-i),t.step+=i*(t.duet.b===t?6:1);continue}if(!t.held&&t.grip&&(t.grip=Math.max(0,t.grip-i)),t.age+=i,t.cd-=i,t.hit=Math.max(0,t.hit-i),t.atk=Math.max(0,t.atk-i/sn[t.i][4]),t.heldBy||(t.sway=(t.sway||0)*Math.exp(-i*11)),dh(t),!t.lock&&t.style===2&&!t.echoed&&t.release>=.32&&t.release<.65){t.echoed=!0;let M=t.recoilTarget;M?.hp>0&&t.up<=0&&!t.heldBy&&ti(M.x-t.x,M.y-t.y)<t.r*(sn[t.i][1]+.53)+M.r&&(M.hit=Math.max(M.hit,.093),Lt?.snap(t.i,!1),(t===qe||M===qe)&&(gi=Math.max(gi,1.6)))}!t.atk&&!t.lock&&(t.recoilTarget=null);let n=gn[t.i][5]*(1+.068*Math.min(7,t.kills)+.038*(xp(t.kills)-1))*(t.rare?1.13:1),s=t===Je?dt(n*1.46,34,t.i===7?44:63):n;t.r+=(s-t.r)*i*4;let r=1e6,o;for(let M of ft){if(M===t||M.hp<=0)continue;let T=M.x-t.x,b=M.y-t.y,S=ti(T,b)||.1,y=(t.r+M.r)*.93;if(S<y&&t.up<6&&M.up<6){let d=(y-S)*i*6;t.x-=T/S*d,t.y-=b/S*d}(Je?t===Je||M===Je:t.id!==M.id)&&S<r&&(o=M,r=S)}(t.lock?.hp>0||t.held?.hp>0)&&(o=t.held||t.lock,r=ti(o.x-t.x,o.y-t.y));let a=t.heldBy?.hp>0,l=t.held||a||t.up>0||t.snaredUntil>Ne||Ne<vs,c=gn[t.i],u=o?Math.atan2(o.y-t.y,o.x-t.x):Math.atan2(nn-t.y,225-t.x)+1.1,f=ma(u-t.a),h=l?0:t===Je?5.1:t.i===7?3.8:t.i>=8?3.4:6;t.a+=dt(f,-i*h,i*h);let p=o?t.r*sn[t.i][1]+o.r*(o.i===7?.31:.64):0,g=o?dt((r-p+6)/15,0,1):.38,_=c[4]*(t===Je?1.15:1)*(tn&&t.i===7?1.32:1)*(t.lock?.06:1)*g*(mi&&t.i===5?.45:1)*Math.max(0,ht(f));Ne<.73&&(_*=Ne);let m=o&&!t.lock&&r<p+15&&t.cd>.18&&t.atk<.55?Ye(t.id*5+Ne*2.4)*c[4]*.42:0;if(t.i===7&&t.lock){let M=dt((1-t.wait/t.pre-.18)/.76,0,1);_=Math.min(Math.max(0,(r-p+2)*23),t.r*(.45+5.65*Ye(Ht*M)))*Math.max(0,ht(f))}t.i===5&&t.lock&&(m=38*Ye(Ht*t.wait/t.pre)),t.lock&&t.i>=10&&t.i<=12&&(_=hp(t,r-p,f)),l&&(_=m=0),t.speed=ti(_,m),t.step+=i*(t.speed/Math.max(10,t.r)*6+.17+Math.min(2,Math.abs(f))*3);let x=t.up;if(t.up=Math.max(0,t.up+i*(t.fall||0)),t.fall=t.up>0?t.fall-740*i:0,x&&!t.up&&(t.rollDir=0,Sr(t.x,t.y,11,"#bb8656"),t.hit=.1),t.up>0&&(_=m=0),t.x+=(ht(t.a)*_-Ye(t.a)*m+t.vx)*i,t.y+=(Ye(t.a)*_+ht(t.a)*m+t.vy)*i,t.vx*=Math.exp(-5.6*i),t.vy*=Math.exp(-5.6*i),!a&&!t.up&&t!==Je){let M=225-t.x,T=nn-t.y,b=ti(M,T*.8),S=Math.min(150,58+ft.length*3.4);if(b>S){let v=Math.min(60,(b-S)*.7)*i/b;t.x+=M*v,t.y+=T*v}let y=t.x<90?90-t.x:t.x>360?360-t.x:0,d=t.y<183?183-t.y:t.y>Ks-45?Ks-45-t.y:0;y&&(t.x+=Math.sign(y)*Math.min(110,Math.abs(y)*3.2)*i),d&&(t.y+=Math.sign(d)*Math.min(110,Math.abs(d)*3.2)*i)}if(t.x=dt(t.x,45,405),t.y=dt(t.y,138,Ks),t.i===7&&ia(t),l){t.lock&&(t.lock=null,t.cd=.18,t.wind=t.atk=t.leap=0,t.special=!1,t.act=void 0);continue}if(!t.lock&&o&&r<p+(up(t.i)*t.r||3)&&Math.abs(f)<.41&&t.cd<=0&&!t.up){if(t.lock=o,rp(t),t.pre=sn[t.i][2],t.wait=t.pre,t.clamped=!1,t.swung=!1,t.special=gg(t,o)&&Ne>=(t.skillUntil||0)&&(Rn(t.i)||t.manual||t.sequence%3===1),t.act=void 0,t.special&&(t.style=Rn(t.i)?3:2,t.i===12&&Lt?.special("hiss",.8),t.i===5&&Lt?.special("wings",.76)),tn&&t.i===9&&!o.lock&&Zs()<(o.i===7?.65:.32)){let M=Zs()<.5?-1:1;o.vx=-M*Ye(u)*253,o.vy=M*ht(u)*253,o.cd=Math.min(o.cd,.18)}(Vt===0||Vt===3)&&Ne>Ki&&t.i>0&&!Je&&(Rn(t.i)||t.manual||!ft.some(M=>M.hp>0&&Rn(M.i))||Ne>Ki+.84)&&tp(t,o)}if(t.lock){if(t.wait-=i,ph(t,t.pre-t.wait),!t.swung&&t.wait<sn[t.i][3]*1.1&&(t.swung=!0,Rn(t.i)&&(t===qe||t===Je||t===Ft||t.manual)&&Lt?.snap(t.i,!0,t.style)),!t.clamped&&(t.i===8&&t.wait<.255||t.i===6&&t.wait<.067)&&t.lock!==Je&&t.lock.hp>0&&r<p+4&&!t.lock.up&&Math.abs(f)<.43&&(t.clamped=!0,t.lock.snaredUntil=Ne+t.wait+.035,t.lock.vx*=.18,t.lock.vy*=.18),t.wait>0)continue;if(o=t.lock,t.lock=null,t.wind=0,u=Math.atan2(o.y-t.y,o.x-t.x),o.hp<=0||t.up||ti(o.x-t.x,o.y-t.y)>p+9||hS(u-t.a)>.57||o.up>t.r*1.18){t.cd=.14,t.atk=.32,t.special=!1;continue}t.cd=di(.81,1.17)*(tn?[.54,.8,1.36][t.i-7]:t.i===5?.71:t.i===10?1.13:t.i===11?1.17:t.i===12?.95:1),t.atk=1,o.hit=.2;let M=c[3]*di(.85,1.19)*(t.rare?1.25:1)*(1+.05*Math.min(t.kills,7));if(tn&&(M*=[1.64,1.45,.81][t.i-7]),t===Je&&(M=Math.max(27,M*1.22),t.cd*=.68),t.special&&gg(t,o)&&!(o.lock===t&&o.wait<.052)){cS(t,o,M);continue}t.special=!1,o.hp-=M,o.duet||(o!==Je?cp(t,o,u,tn):(sn[t.i][5]&&(t.grip=sn[t.i][5]),t.i===5&&(t.vx=-ht(u)*165,t.vy=-Ye(u)*165),t.i===7&&(t.vx=ht(u)*32,t.vy=Ye(u)*32))),!Je&&(t===qe||Vt===1&&Ne>$d+.82)&&o.hp>0&&(Ue("feed").textContent=Wn(t)+"\u3000"+fh(t)+"\u3000\u2212"+Math.round(M),$d=Ne),qd(t,o,M,u)}}for(let t of ft)t.duet?.a===t&&uS(t.duet);for(let t of ft){let n=t.held;n&&(lp(t,i,tn),n.x=dt(n.x,45,405),n.y=dt(n.y,138,Ks),n.i===7&&ia(n))}ft=ft.filter(t=>t.hp>0);for(let t of eo)t.x+=t.vx*i,t.y+=t.vy*i,t.vx*=.93,t.vy*=.93,t.up=Math.max(0,t.up+i*(t.fall||0)),t.fall=(t.fall||0)-i*740,t.hit=Math.max(0,t.hit-i),Ne-t.death>.53&&th(t);eo=eo.filter(t=>Ne-t.death<=.53);let e=Je||ft.reduce((t,n)=>!t||n.kills>t.kills||n.kills===t.kills&&n.max>t.max?n:t,null);e!==Ft&&e?.kills&&Ne>vs&&!Zi&&(to("\u738B\u8005\u4EA4\u4EE3\u3000"+e.name),Lt?.crown()),Ft=e,(tn||Dn)&&!eh&&ft.length===1&&(eh=!0,qe=Ft,Hn=null,cn=Ne+3,Ue("feed").textContent="\u6C7A\u7740\u3000"+Wn(Ft)+" \u304C\u751F\u304D\u6B8B\u3063\u305F",to("\u52DD\u8005\u3000"+(Dn?"":Ft.name+"\u3000")+Wn(Ft)),Lt?.event("victory"));for(let t of jo)t.life-=i,t.x+=t.dx*i,t.y+=t.dy*i,t.z+=t.dz*i,t.dz-=520*i,t.z<0&&(t.z=0,t.dz*=-.32,t.dx*=.76,t.dy*=.76);jo=jo.filter(t=>t.life>0),El=El.filter(t=>(t.age+=i)<.61)}var hS=i=>Math.abs(ma(i)),sh=1,rh=0,Ll=1,na=0,Al=225,Ni=331;function Zd(i){(Vt===2||cn>Ne)&&(!qe||qe.hp<=0)&&(qe=Ft,Hn=null);let e=qe&&(!Je||Vt===2||qe.manual&&Ne<cn)&&(Vt===2||Vt===0&&Ne<cn),t=e&&(Hn?.hp>0?Hn:qe.lock?.hp>0?qe.lock:null),n=e&&Vt===2,s=e&&!t?qe.i===7?-1.26:qe.i===12?-1.02:qe.i===9||qe.i===13?.47:qe.i===14?.36:0:0,r=e?qe.x+(t?(t.x-qe.x)*.44:s*qe.r*ht(qe.a)):225,o=e?qe.y+(t?(t.y-qe.y)*.44:s*qe.r*Ye(qe.a)):nn,a=Vt===3,l=(tn||Dn||!!Je)&&(Vt===0||a)&&!e&&ft.length,c=a&&!l&&Ne<cn&&qe?.hp>0&&ft.length<=24,u=c&&(Hn?.hp>0?Hn:qe.lock?.hp>0?qe.lock:null),f=c?qe.x+(u?(u.x-qe.x)*.5:0):225,h=c?qe.y+(u?(u.y-qe.y)*.5:0):nn,p=l&&Je?225+(Je.x-225)*.52:l?ft.reduce((d,v)=>d+v.x,0)/ft.length:c?225+(f-225)*.62:r,g=l&&Je?nn+(Je.y-nn)*.52:l?ft.reduce((d,v)=>d+v.y,0)/ft.length:c?nn+(h-nn)*.62:o,_=l?Math.max(...ft.map(d=>ti(d.x-p,d.y-g))):250,m=e&&qe.duet,M=e&&Rn(qe.i)&&(qe.lock||qe.atk||m)?Math.min(1,(qe.wind||0)+qe.atk):0,T=1-Math.exp(-i*(e?6.9:3.4)),b=1-Math.exp(-i*(e?5.71:2.86));Di+=(p-Di)*T,pi+=(g-pi)*T;let S=ti(p-Di,g-pi),y=m?dt((m.a.i===12?81:m.a.i===13?58:63)/Math.max(qe.r,t?.r||0),1.12,2.87):c?1.34:l&&a?dt(215/(_+70),.94,1.3):l&&Je?dt(232/(_+50),.94,1.34):e?dt((n?qe.i===8?75:qe.i===7||qe.i===12?72:86:60+8*M)/Math.max(qe.r,t?.r||0),1.5,n?3.5:2.52):l?dt(205/(_+61),1.05,1.83):1;Nt+=(Math.min(y,1+147/(S+1))-Nt)*b,Js+=(dt((a&&!e?1.43:e?m?[7,12].includes(m.a.i)?.94:.558:n?.553:.673-.108*M:l?.958:1.134)+pa,.31,1.51)-Js)*b,ys+=ma(da+(e?Vt===0?Dl+.112*(qe.side||1)*M:0:.031*Ye(Ne*.54))-ys)*b,sh=ht(ys),rh=Ye(ys),Ll=Ye(Js),na=ht(Js),gi*=Math.exp(-i*14),Il.intensity*=Math.exp(-i*23),Al=225+di(-1,1)*gi,Ni=ju+dt(Nt-1,0,2)*16+di(-1,1)*gi,Object.assign(wn,{left:-Al/Nt,right:(450-Al)/Nt,top:Ni/Nt,bottom:(Ni-800)/Nt}),wn.position.set(Di-940*rh*na,940*Ll,pi+940*sh*na),wn.lookAt(Di,0,pi),wn.updateProjectionMatrix(),wn.updateMatrixWorld()}function Ms(i,e,t=0){let n=i-Di,s=e-pi;return[Al+(n*sh+s*rh)*Nt,Ni+((s*sh-n*rh)*Ll-t*na)*Nt]}function Gd(i,e,t,n,s,r){X.save(),X.translate(i,e),X.rotate(s),X.scale(t,n);let o=X.createRadialGradient(0,0,.05,0,0,1);o.addColorStop(0,"rgba(6,3,2,"+r+")"),o.addColorStop(.58,"rgba(6,3,2,"+r*.61+")"),o.addColorStop(1,"#07030000"),X.fillStyle=o,X.fillRect(-1,-1,2,2),X.restore()}function xg(i){let{a:e,r:t,i:n,rig:s}=i,r=i.death!=null?(Ne-i.death)/.53:0,o=i.duet||i.demo,a=o&&n===5?1:ap(i),[l,c,u]=o?[0,0,0]:op(i),f=(i.kick||0)*Ye(Ht*dt(i.hit*5,0,1)),h=.123*f*t,p=i.kickDir||0,g=i.swingAxis||0,_=i.x+t*(l*ht(e)-c*Ye(e))+h*ht(p)-Ye(g)*(i.sway||0),m=i.y+t*(l*Ye(e)+c*ht(e))+h*Ye(p)+ht(g)*(i.sway||0),x=o?i.up+(n===5&&!i.demo&&i.duet?.b===i?.14*t:0):t*u+(n===10?.85*t*(i.leap||0):0)+i.up+(i.toss||0)+(n===5?t*(.93+.1*Ye(Ne*15)-.22*i.atk+.22*Ye(a*Ht)):0),M=i.demo?e:e+(n===1?Ht:Ht*a)+(i.twist||0);s.root.position.set(_,x+r*t*.47,m),s.root.rotation.set((i.bank||0)+f*.19*(i.kickSide||1)+(r*i.spin*2.74||0)+(i.rollDir||0)*Math.min(1,i.up/17)*.93,-M,(o?i.pitch||0:i.up/64*Ye(Ne*21))-.093*i.hit*5+.092*f*ht(p-e),"YXZ");let T=dt(Ne-(i.shed??-5),0,1),b=(1-T)**2,S=i===Je&&n!==7?.019+.012*Ye(4*Ne)**2:0;s.root.scale.setScalar(t*(1+.14*Ye(T*Ht*2)*b)*Math.max(.001,1-dt((r-.53)*2.13,0,1)**2)),i.preposed||s.pose(n===1||n===5?{...i,a:M}:i,Ne),i.preposed=!1;let y=Math.max(0,i.hit*5-.52)*(i===Je?.14:1);for(let A of i.mats)A.emissive.setRGB((i.rare&&n!==7?.19:0)+y+S+.25*b,.061*Number(i.rare&&n!==7)+y*.27+.41*b+S*.12,y*.045+.23*b);let[d,v]=Ms(_,m,x);if(i.sx=d,i.sy=v,s.root.visible=d>-t*Nt*6&&d<450+t*Nt*6&&v>-200&&v<800,!!s.root.visible){if(n===7)for(let A=0;A<25;A+=2)Gd(i.chain[A][0]+1,i.chain[A][1]+2,t*.69,t*.38,A<24?Math.atan2(i.chain[A][1]-i.chain[A+1][1],i.chain[A][0]-i.chain[A+1][0]):e,.74);else if(n===12){let A=s.root.children[0].skeleton.bones;for(let I=0;I<69;I+=2){let{x:L,y:U,z:C}=A[I].position;Gd(_+(L*ht(M)-C*Ye(M))*t,m+(L*Ye(M)+C*ht(M))*t,t*(.41-.28*(I/69)**3),t*(.29-.22*(I/69)**3),M,(1-r)*.65/(1+U*.72))}}else Gd(_+4,m+4,t*(n===8?2:1.66),t*(n===6||n===8?1.23:.89),M,(1-r)*.91/(1+x*.056));if((i.manual||i===Ft)&&!r&&i!==Je){X.save(),X.translate(_,m),X.rotate(e),X.strokeStyle=i===Ft?"#ffce70bf":"#64ffddc2",X.lineWidth=1.45/Nt;for(let A=0;A<4;A++)X.beginPath(),X.arc(0,0,t*(n===8?1.83:1.5),A*Ht/2+.43,A*Ht/2+1.11),X.stroke();X.restore()}}}var uh=X.createRadialGradient(0,0,0,0,0,1);uh.addColorStop(0,"#ffdb8836");uh.addColorStop(.45,"#ffd77c16");uh.addColorStop(1,"#ffda8500");function fS(){if(!mi){X.save(),X.globalCompositeOperation="soft-light";for(let i=0;i<24;i++)X.save(),X.translate(215+220*ht(54*i)+8*ht(.41*Ne+i),nn-22+220*ra*Ye(8.63*i)+5*Ye(.9*Ne+i)),X.rotate(-1.1),X.scale(70+46*ht(6.4*i),22+16*Ye(4.8*i)),X.fillStyle=uh,X.fillRect(-1,-1,2,2),X.restore();X.restore()}}var wl;function Tg(i,e,t){wl=X.createRadialGradient(225,i,e,225,i,t),wl.addColorStop(0,"#04080600"),wl.addColorStop(.69,"#04080610"),wl.addColorStop(1,"#010706a0")}Tg(330,94,318);var $o;function dS(){$o=document.createElement("canvas"),$o.width=1080,$o.height=1792;let i=$o.getContext("2d");i.drawImage(oa,70,60,940,1672);let e=i.createLinearGradient(65,0,1015,0),t=i.createLinearGradient(0,58,0,1734);for(let n of[e,t])n.addColorStop(0,"#10170f00"),n.addColorStop(.048,"#10170f"),n.addColorStop(.952,"#10170f"),n.addColorStop(1,"#10170f00"),i.globalCompositeOperation="destination-in",i.fillStyle=n,i.fillRect(0,0,1080,1792)}function pS(){if(!Je)return;let i=Je,e=i.r*1.78,t=dt(1-(ca-Ne)/1.08,0,1);X.save(),X.translate(i.x,i.y);let n=X.createRadialGradient(0,0,e*.31,0,0,e*1.85);n.addColorStop(0,"#570b0188"),n.addColorStop(.44,"#e82f153d"),n.addColorStop(1,"#b5290300"),X.fillStyle=n,X.fillRect(-2*e,-2*e,4*e,4*e),X.rotate(Ne*.21),X.globalCompositeOperation="lighter",X.strokeStyle="#f56d3396",X.fillStyle="#ffa546",X.lineWidth=1/Nt;for(let r=0;r<8;r++)X.rotate(Ht*.25),X.beginPath(),X.arc(0,0,e,.047,Ht*.25-.047),X.arc(0,0,e*1.045,Ht*.25-.085,.085,!0),X.stroke(),X.beginPath(),X.moveTo(.945*e,0),X.lineTo(e,.028*e),X.lineTo(e*1.09,0),X.lineTo(e,-.028*e),X.closePath(),X.fill();t>0&&(X.globalAlpha=.17+.52*t,X.strokeStyle="#ff7131",X.lineWidth=1.9,X.beginPath(),X.arc(0,0,i.r*3.55,0,2*Ht),X.stroke(),X.beginPath(),X.arc(0,0,i.r*(3.55-t*1.67),0,2*Ht),X.stroke());let s=Ne-(i.shock??-50);s<.68&&(X.globalAlpha=(1-s/.68)**2,X.lineWidth=7*(1-s/.68),X.strokeStyle="#ffc280",X.beginPath(),X.arc(0,0,i.r*(1.4+3.4*Math.sqrt(s/.68)),0,2*Ht),X.stroke()),X.restore()}function mS(){for(let t of Pl){let n=Ne-t.born;if(n<0||n>=1.04)continue;let s=t.speed*(.09+n-.22*n*n),r=Math.max(.6,t.h+n*(73+42*ht(t.j)**2)-n*n*204),[o,a]=Ms(t.x+s*ht(t.a),t.y+s*Ye(t.a),r),l=t.d*Nt,c=t.a-ys+n*(t.j%2?6:-5);X.save(),X.translate(o,a),X.rotate(c),X.globalAlpha=dt((1.02-n)*2.15,0,.94),X.scale(1,.16+.77*Math.abs(Ye(t.j*8+9*n))),X.fillStyle=t.j%2?"#a2804b":"#f2ddaa",X.strokeStyle="#fff3bf",X.lineWidth=.62,X.beginPath(),X.moveTo(-l,-l*.4),X.quadraticCurveTo(.18*l,-.69*l,l,l*.32),X.lineTo(.13*l,l*.56),X.lineTo(-l,0),X.closePath(),X.fill(),X.stroke(),X.restore()}for(let t of ft){let n=(Ne-(t.shed??-10))/1.39;if(n<0||n>1||!t.healthGain)continue;let[s,r]=Ms(t.x,t.y,t.r*(2+n)+8);X.save(),X.globalAlpha=dt((1-n)*3,0,1),X.font="bold 15px system-ui",X.textAlign="center",X.fillStyle="#a0ffcf",X.strokeStyle="#101509",X.lineWidth=3;let o="+"+t.healthGain+" HP";X.strokeText(o,s,r),X.fillText(o,s,r),X.restore()}if(!Je)return;let[i,e]=Ms(Je.x,Je.y,Je.r*.38);X.save(),X.globalCompositeOperation="lighter";for(let t=0;t<29;t++){let n=(Ne*(.43+.18*Ye(t*8))+t*.421)%1,s=12.47*t+Ne*.45,r=Je.r*Nt*(1.36+.73*Ye(t*61)**2);X.fillStyle=t%2?"#ff5623":"#ffbc54",X.globalAlpha=Ye(Ht*n)*.83,X.fillRect(i+ht(s)*r,e+Ye(s)*r*Ll-56*n,1.42,1.6+2*n)}X.restore()}function Kd(){X.fillStyle="#15150f",X.fillRect(0,0,450,800),X.save(),X.translate(Al,Ni),X.scale(Nt,Nt*Ll),X.rotate(-ys),X.translate(-Di,-pi),$o||dS(),X.drawImage(oa,205,450,520,825,-850,-1260,2150,3300),X.fillStyle="#070d0ac7",X.fillRect(-850,-1260,2150,3300),X.drawImage($o,-75,nn-498*ra,600,996*ra),fS(),pS();for(let i of ft)xg(i);for(let i of eo)xg(i);X.restore()}function Ag(i,e,t){if(t<.12||t>.96)return;let n=dt((.96-t)/.21,0,1),s=e.r;X.save(),X.globalCompositeOperation="screen",X.lineCap="round";for(let r=0;r<24;r++){let o=dt((t-.125-r*.016)*9,0,1);if(!o)continue;let a=r*2.39996+.33,l=s*(1+.56*Ye(r*7)**2),c=e.x+l*ht(a),u=e.y+l*Ye(a),f=Ms(c,u,e.up+1),h=Ms(e.x-.96*l*ht(a+.45),e.y-.96*l*Ye(a+.45),e.up+1),p=Ms(e.x+.41*s*ht(r*1.2),e.y+.39*s*Ye(.97*r),e.up+1.34*s);X.strokeStyle="rgba(232,244,252,"+.32*n*o+")",X.lineWidth=.38+.48*Ye(r*4)**2,X.beginPath(),X.moveTo(...f),X.quadraticCurveTo(p[0],p[1],h[0]*o+(1-o)*p[0],h[1]*o+(1-o)*p[1]),X.stroke()}X.restore()}function Jd(){for(let i of ft)i.i===6&&i.duet?.a===i&&Ag(i,i.duet.b,i.act);for(let i of jo){let[e,t]=Ms(i.x,i.y,i.z);X.globalAlpha=dt(i.life*4,0,1),X.fillStyle=i.color;let n=i.size*Nt**.64;X.beginPath(),X.moveTo(e-n,t),X.lineTo(e+n*.8,t-n),X.lineTo(e+n*.4,t+n),X.fill()}X.globalAlpha=1;for(let i of El){let[e,t]=Ms(i.x,i.y,i.h),n=i.age;if(i.toxin){X.save(),X.translate(e-13,t-8-47*n),X.globalAlpha=dt(1.96-n*3.3,0,1),X.textAlign="center",X.font="700 12px system-ui",X.lineWidth=3;let s="\u6BD2 \u2212"+i.v;X.strokeStyle="#0d1d12",X.strokeText(s,0,0),X.fillStyle="#b9f681",X.fillText(s,0,0),X.restore();continue}if(n<.132){X.save(),X.globalCompositeOperation="lighter",X.translate(e,t),X.scale(Nt**.65,Nt**.65);let s=X.createRadialGradient(0,0,0,0,0,i.strong?31:16);s.addColorStop(0,"#ffe2a6"),s.addColorStop(.21,"#ffa65285"),s.addColorStop(1,"#ff7b1500"),X.globalAlpha=(1-n/.132)**2,X.fillStyle=s,X.fillRect(-34,-34,68,68),X.rotate(i.angle-ys);for(let r=0;r<(i.strong?13:4);r++){X.rotate(2.4);let o=(.18+n*8)*(13+17*Ye(r*88)**2);X.fillStyle="#fff0b4",X.beginPath(),X.moveTo(o*.38,-1.17),X.lineTo(o+7,0),X.lineTo(o*.47,1.14),X.fill()}X.restore()}i.strong&&(X.save(),X.translate(e+16,t-13-55*n),X.globalAlpha=dt(2.48-n*4.4,0,1),X.textAlign="center",X.font="italic 900 "+(i.kill?26:20)+"px Georgia",X.lineWidth=3,X.strokeStyle="#261009e0",X.strokeText(i.v,0,0),X.fillStyle=i.kill?"#ff9961":"#ffe1aa",X.fillText(i.v,0,0),X.restore())}if(mi){X.fillStyle="#2849684f",X.fillRect(0,0,450,800),X.strokeStyle="#bce6ff87",X.lineWidth=.8,X.beginPath();for(let i=0;i<155;i++){let e=(i*163+Ne*810)%800,t=(i*61+800-e*.16)%490-20;X.moveTo(t,e),X.lineTo(t-4,e+15+i%13)}X.stroke()}else for(let i=0;i<32;i++){let e=225+210*ht(i*64+Ne*.033),t=340+271*Ye(i*7-Ne*.067);X.fillStyle="rgba(255,227,144,"+(.18+.16*Ye(i+Ne*2))+")",X.beginPath(),X.arc(e,t,.6+.77*ht(i)**2,0,2*Ht),X.fill()}X.fillStyle=wl,X.fillRect(0,0,450,800)}function gS(){let i=new Set,e=[],t=ft.length>12,n=ft.length>30?.7:ft.length>18?.8:1,s=(o,a,l,c)=>e.some(([u,f,h,p])=>Math.abs(u-o)<(h+l)*.5+1&&Math.abs(a-f)<10*(c+p)),r=o=>o===Je?10:o===qe?8:o===Ft?6:o.manual?3:Rn(o.i)?1:0;for(let o of[...ft].sort((a,l)=>r(l)-r(a))){let a=o.sx,l=o.sy;if(a<0||a>450||l<87||l>Ks+76||!o.rig.root.visible||Nt>1.56&&o!==qe&&o!==Hn&&(a<22||l<129||l>Ks+42||a>428))continue;let c=!i.has(o.id);i.add(o.id);let u=o===Je||o===qe||o===Ft;c&&t&&!o.manual&&!u&&(c=!1);let f=(o===Je?"\u4E3B ":o.rare?"\u2605 ":"")+o.name+(o.kills?"  "+Bl(o.kills):""),h=o===Je?"#ffae86":o===Ft?"#ffd374":o.manual?"#66ebca":"#fff5dc",p=u?1:o.i===0?Math.min(n,.76):n;X.font="bold "+(11.8*p).toFixed(1)+"px system-ui",X.textAlign="center";let g=c?dt(X.measureText(f).width+12*p,39*p,115*p):17,_=Nt*o.r*(o.i===8?1.94:o.i===7?.85:1.43);if(l=dt(l-_,Je?173:158,Ks+12),a=dt(a,g/2+3,447-g/2),c){let m=l;for(let x=0;x<3&&s(a,l,g,p);x++)l+=(l>203?-21:22)*p;s(a,l,g,p)&&!u?(c=!1,g=17,l=m,a=dt(o.sx,g/2+3,447-g/2)):e.push([a,l,g,p])}X.fillStyle="#060908cd",X.beginPath(),X.roundRect(a-g/2,l-(c?16*p:1),g,c?16*p+4:5,3),X.fill(),c&&(X.fillStyle=h,X.fillText(f,a,l-4*p,g-5)),X.fillStyle="#713924",X.fillRect(a-g/2+2,l,g-4,2.5),X.fillStyle=o.hp<o.max*.26?"#ff7751":o===Ft?"#ffce72":o.manual?"#54efdd":"#afd284",X.fillRect(a-g/2+2,l,(g-4)*o.hp/o.max,2.5)}}var Ys=document.createElement("canvas").getContext("2d");Ys.canvas.width=324;Ys.canvas.height=576;var $d=-1,ua="";function Mr(i){Zd(i),X.setTransform(2,0,0,2,0,0),Kd(),yn&&yn.render(Ui,wn);let e=yn?aa:Cl(Ui,wn);yn||(Ys.clearRect(0,0,324,576),Ys.drawImage(e,0,0,324,576),Ys.globalCompositeOperation="source-in",Ys.fillStyle="#090502",Ys.fillRect(0,0,324,576),Ys.globalCompositeOperation="source-over",X.save(),X.globalAlpha=.48,X.drawImage(Ys.canvas,3*Nt,6*Nt,450,800),X.restore()),X.drawImage(e,0,0,450,800),Jd(),gS(),mS(),ah?.paint({boss:Je,time:Ne,raidEnd:ga,announcement:Zi,raidScores:la,raidResult:qi});let t=(Dn?ft.map(n=>Math.ceil(n.hp)).join("-"):"")+"/"+ft.length+"/"+Ft?.id+"/"+Ft?.kills+"/"+Math.ceil(mi);if(t!==ua){ua=t,Ue("total").textContent="\u751F\u5B58 "+ft.length+" \u5339";let n=Ue("king");if(n.replaceChildren(),Ft){let s=document.createElement("b"),r=document.createElement("small");if(s.textContent=Ft.name,r.textContent=Bl(Ft.kills)+"\u3000"+Ft.kills+"\u52DD",Dn&&!eh){let o=a=>Math.max(0,Math.ceil(ft.find(l=>l.i===a)?.hp||0));n.textContent="\u30AE\u30E9\u30D5\u30A1\u3000"+o(14)+" HP\u3000\u3000\u5BFE\u3000\u3000\u30D8\u30E9\u30AF\u30EC\u30B9\u3000"+o(9)+" HP"}else Dn?n.append("\u52DD \u8005",s,r):Ft.name===Wn(Ft)?n.append(Ft.kills?"\u738B \u8005":"\u512A \u52E2",s,r):n.append(Ft.kills?"\u738B \u8005":"\u512A \u52E2",s,"\u30FB"+Wn(Ft),r)}else n.textContent="\u53EC\u559A\u5F85\u3061";Ue("storm").textContent=mi?"\u8C6A\u96E8 "+Math.ceil(mi):"\u8C6A\u96E8"}Ue("tip").style.opacity=!Zi&&Ne<fa?1:0}function ha(i,e){Vt=i,qe=e||Ft,Hn=null,Dl=cn=0,Ki=Ne+1,Ue("camera").textContent=["\u6F14\u51FA","\u5168\u666F","\u8FFD\u8DE1","\u4FEF\u77B0"][Vt],i===1&&(da=pa=0),i===2&&qe&&to(Wn(qe)+"\u3000"+qe.name)}var Yi;Ue("arena").onpointerdown=i=>{Rl&&(Yi={x:i.clientX,y:i.clientY,a:da,b:pa},i.target.setPointerCapture(i.pointerId))};Ue("arena").onpointermove=i=>{Yi&&(da=Yi.a-(i.clientX-Yi.x)/Ue("arena").clientWidth*4.7,pa=dt(Yi.b+(i.clientY-Yi.y)/Ue("arena").clientWidth*1.45,-.8,.84))};Ue("arena").onpointercancel=()=>Yi=null;Ue("arena").onpointerup=i=>{if(Yi){if(ti(i.clientX-Yi.x,i.clientY-Yi.y)<7){let e=i.target.getBoundingClientRect(),t=(i.clientX-e.x)*450/e.width,n=(i.clientY-e.y)*800/e.height,s=1/0,r;for(let o of ft){let a=ti(t-o.sx,n-o.sy)/o.r;if(o.chain)for(let l of o.chain){let[c,u]=Ms(...l);a=Math.min(a,ti(t-c,n-u)/o.r)}a<s&&(s=a,r=o)}s<2.4*Nt&&!(Vt===2&&qe===r)?ha(2,r):ha(Vt===2?hh:1)}Yi=null}};gn.forEach(([i,e],t)=>{let n=document.createElement("button");n.disabled=!0,n.setAttribute("aria-label",i+"\u3092\u53EC\u559A "+e+"\u30B3\u30A4\u30F3"),n.innerHTML='<img alt="" src="'+t+'.webp?v=14"><span>'+e+"</span>"+(t===14?"\u30AE\u30E9\u30D5\u30A1":i),n.onclick=()=>{Nl()||(Wd(t,Ue("owner").value.trim()||"\u3042\u306A\u305F"),Tn.active()||Mr(0))},Ue("deck").append(n)});var hh=3;Ue("camera").onclick=()=>ha((Vt+3)%4);var Nl=()=>$s||!!ah?.open()||!!yg?.open()||document.hidden;function Eg(){yg=ug({onCreate:i=>Lt=i,isBoss:()=>!!Je,isPaused:()=>$s||!!ah?.open()})}Ue("duel").onclick=()=>{Rl&&($s=!1,Ue("pause").textContent="\u505C\u6B62",ch(!Dn,Dn),ha(hh),Tl(.001),Mr(.016))};Ue("autoBtn").onclick=()=>{Dn&&(Dn=!1,Ue("duel").textContent="\u4E09\u3064\u5DF4",Ue("reset").textContent="\u30EA\u30BB\u30C3\u30C8"),tn&&(tn=!1,Ue("duel").textContent="\u4E09\u3064\u5DF4"),ni=!ni,oh()};Ue("storm").onclick=()=>{mi=mi?0:9,to(mi?"\u8C6A\u96E8\u3000\u98DB\u884C\u901F\u5EA6\u4F4E\u4E0B":"\u96E8\u304C\u6B62\u3093\u3060")};Ue("pause").onclick=()=>{$s=!$s,Ue("pause").textContent=$s?"\u518D\u958B":"\u505C\u6B62",Tn.update()};Ue("reset").onclick=()=>{Rl&&(ua="",ch(),ha(hh),Tl(.001),Mr(.016))};function _g(){$s=!1,Ue("pause").textContent="\u505C\u6B62",ni=!0,ch(!1),ha(hh);let i=ft.find(e=>e.i===7);i.kills=20,i.max+=gn[7][2]*.56,i.hp=i.max,i.x=260,i.y=269,i.r=32,i.chain=null,ia(i);for(let e=1;e<=24;e++){let t=i.a+e*.177;i.chain[e]=[i.chain[e-1][0]-5.45*i.r*ht(t)/24,i.chain[e-1][1]-5.45*i.r*Ye(t)/24]}ih.record(i),ep(i),Ue("duel").textContent="\u518D\u6311\u6226",Ue("duel").title="\u5171\u95D8\u4F53\u9A13\u3092\u3084\u308A\u76F4\u3059",Ue("reset").textContent="\u901A\u5E38\u6226",Ue("reset").title="\u901A\u5E38\u306E\u8831\u6BD2\u306B\u623B\u308B"}function xS(){Ks=702,nn=420,ju=478,ra=(Ks-138)/397,pi=nn,Ni=ju,Tg(ju,150,470),ii.position.set(-105,781,120+nn-325),ii.target.position.set(225,0,nn),yn&&(Object.assign(ii.shadow.camera,{top:430,bottom:-430}),ii.shadow.camera.updateProjectionMatrix(),Ui.traverse(i=>{i.material?.isShadowMaterial&&(i.position.z=nn)}))}async function _S(){xS(),Xi=new URLSearchParams(location.search).get("raid")==="1";let i=new URLSearchParams(location.search).get("intros");if((Xi||["1","2"].includes(i))&&(ih=xh(!0)),ah=yp(Ue,ih,Wn,Xi),Eg(),hg({kinds:gn,files:Yn,spawn:Wd,getState:()=>({ready:Rl,paused:Nl(),trial:Xi,triad:tn,showmatch:Dn,raid:!!Je,alive:ft.length,capacity:Qd,guests:ft.reduce((n,s)=>n+(s.manual?1:0),0),battleTime:Ne,...sa.status()})}),oa.src="floor.webp",await Promise.all([vg(n=>Ue("load").textContent="\u7ACB\u4F53\u30E2\u30C7\u30EB\u3092\u6E96\u5099\u4E2D\u3000"+n+" / "+gn.length),oa.decode()]),Xi?(_g(),Ue("duel").onclick=()=>{_g(),Tl(.001),Mr(.016)},Ue("reset").onclick=()=>location.assign("./")):ch(!1,new URLSearchParams(location.search).get("giraffa")==="1"),Tl(.001),Mr(.016),Rl=!0,Tn.warm(),!Xi&&["1","2"].includes(i)){ni=!1,oh();let n=[["gila","\u7425\u73C0"],["viper","\u7DCB\u8272"],["giraffa","\u9ED2\u66DC"],["ricky","\u7460\u7483"]];for(let[s,r]of i==="2"?n.slice(0,2).reverse():n)Wd(Yn.indexOf(s),r)}Ue("load").textContent="";for(let n of Ue("deck").children)n.disabled=!1;let e=performance.now();function t(n){let s=Math.max(0,(n-e)/1e3),r=Math.min(s,.11);e=n,Tn.update();let o=Nl();if(Lt&&(Lt.pause(o),Lt.update(!!mi)),Qu){Qu=!1,requestAnimationFrame(t);return}if(!o&&!Tn.active()){let a=Math.max(0,r-Qo)*(ea>0?.43:1);for(Qo=Math.max(0,Qo-r),ea=Math.max(0,ea-r);a>0;){let l=Math.min(a,.016);if(Tl(l),a-=l,Xi&&qi&&!qi.shown&&Ne>=qi.until-2.2){qi.shown=!0,$s=!0,Ue("pause").textContent="\u518D\u958B";break}}$s?Xi&&qi?.shown&&!qi.painted&&(Mr(0),qi.painted=!0):(Lt?.clock(Je?Math.ceil(ga-Ne):null),Mr(r),sa.advance(s))}requestAnimationFrame(t)}requestAnimationFrame(t)}async function yS(){Eg();let i=!0,e=[[86,0,.4,.72],[73,.01,.29,.89],[64,.08,.73,.61],[80,.24,.58,.53],[81,.22,.47,.75],[69,0,.57,.77],[70,0,.54,.77],[46,-2.52,.32,.99],[68,0,.97,.61],[68,.57,.78,.49],[98,0,.85,.61],[87,-.39,.4,.63],[89,-.77,.55,.62],[68,.57,.78,.49],[83,.38,.52,.86]],t=["Formicidae","Dermaptera","Mantodea","Trypoxylus dichotomus","Dorcus","Vespa","Theraphosidae","Scolopendra","Heterometrus","Dynastes hercules","Dendrobates tinctorius","Heloderma suspectum","Viperidae","Dynastes hercules lichyi","Prosopocoilus giraffa"],n=["\u5927\u3042\u3054\u3092\u958B\u3044\u3066\u7D20\u65E9\u304F\u565B\u307F\u3064\u304F\u3002\u5BFE\u6226\u3067\u306F5\u5339\u3067\u8972\u3044\u304B\u304B\u308B\u3002","\u8179\u3092\u53CD\u3089\u3057\u3001\u5C3E\u306E\u30CF\u30B5\u30DF\u3067\u76F8\u624B\u3092\u631F\u3093\u3067\u62BC\u3055\u3048\u308B\u3002","\u938C\u3092\u4E00\u6C17\u306B\u4F38\u3070\u3057\u3001\u6298\u308A\u7573\u3093\u3067\u7372\u7269\u3092\u80F8\u5143\u3078\u5F15\u304D\u5BC4\u305B\u308B\u3002","\u4F4E\u304F\u6F5C\u308A\u8FBC\u307F\u3001\u4E8C\u80A1\u306E\u89D2\u3067\u3059\u304F\u3063\u3066\u4F53\u3092\u3072\u306D\u308A\u3001\u6A2A\u3078\u6295\u3052\u308B\u3002","\u5927\u3042\u3054\u3067\u5DE6\u53F3\u304B\u3089\u631F\u307F\u3001\u6301\u3061\u4E0A\u3052\u3066\u63FA\u3055\u3076\u308B\u3002","\u7A7A\u4E2D\u3067\u8EAB\u3092\u8FD4\u3057\u3066\u8179\u3092\u66F2\u3052\u3001\u6BD2\u91DD\u3092\u7A81\u304D\u523A\u3057\u3066\u96E2\u308C\u308B\u3002","\u524D\u811A\u3092\u9AD8\u304F\u63B2\u3052\u3001\u76F8\u624B\u306B\u8986\u3044\u304B\u3076\u3055\u3063\u3066\u7259\u3092\u6253\u3061\u4E0B\u308D\u3059\u3002","\u5168\u8EAB\u3092\uFF33\u5B57\u306B\u3046\u306D\u3089\u305B\u3001\u982D\u306E\u4E0B\u306E\u984E\u80A2\u3067\u565B\u307F\u3064\u304F\u3002","\u4E21\u65B9\u306E\u30CF\u30B5\u30DF\u3067\u76F8\u624B\u3092\u62BC\u3055\u3048\u3001\u982D\u4E0A\u304B\u3089\u5C3E\u91DD\u3092\u632F\u308A\u4E0B\u308D\u3059\u3002","\u4E0A\u4E0B\u306E\u89D2\u3067\u631F\u307F\u8FBC\u307F\u3001\u80F8\u3092\u8D77\u3053\u3057\u3066\u524D\u65B9\u306B\u653E\u308A\u6295\u3052\u308B\u3002","\u8DB3\u3092\u305F\u305F\u3093\u3067\u8DF3\u3073\u3001\u89E6\u308C\u305F\u76F8\u624B\u306B\u6BD2\u3092\u6B8B\u3057\u3066\u96E2\u8131\u3059\u308B\u3002","\u4F4E\u304F\u69CB\u3048\u3066\u565B\u307F\u3064\u304D\u3001\u7372\u7269\u3092\u5DE6\u53F3\u306B\u632F\u3063\u3066\u6BD2\u3092\u4E0E\u3048\u308B\u3002","\u9996\u3092\u5F15\u3044\u3066\u72D9\u3044\u3092\u5B9A\u3081\u3001\u6BD2\u7259\u3092\u6253\u3061\u8FBC\u3093\u3067\u7D20\u65E9\u304F\u96E2\u308C\u308B\u3002","\u9752\u3044\u4E0A\u7FC5\u3092\u6301\u3064\u30D8\u30E9\u30AF\u30EC\u30B9\u3002\u9577\u3044\u89D2\u3067\u631F\u3093\u3067\u6295\u3052\u98DB\u3070\u3059\u3002","\u30CE\u30B3\u30AE\u30EA\u72B6\u306E\u5927\u30A2\u30B4\u3092\u958B\u304D\u3001\u76F8\u624B\u3092\u4E21\u5074\u304B\u3089\u631F\u3093\u3067\u4E00\u6C17\u306B\u653E\u308A\u6295\u3052\u308B\u3002"],s=null,r=!0,o=-5,a=-.34,l=.54,c,u=[],f=Ue("arena"),h=Ue("macro"),p=new URLSearchParams(location.search).get("close")==="1",g=0;function _(z){p=z,h.textContent=z?"\u5168\u8EAB\u306B\u623B\u3059":"\u9854\u3092\u62E1\u5927",h.setAttribute("aria-pressed",String(z)),a=z?s.i===12?-.72:-.55:-.34,l=z?.216:e[s.i][3],z&&ge(!1)}h.onclick=()=>_(!p);let m=Ue("forms"),x=new URLSearchParams(location.search),M=[12,6,7,8,9,14,13],T=!1,b=!1,S=!1,y=!1,d=!1,v,A=Ue("signature"),I=[12,9,6,7,8,14,13,2,5,11,4,3,10,1,0],L=[0,0,5,0,1,2,2,3,10,6,0,10,4,8,11],U=[.81,.85,.63,.7,.69,.74,.54,.65,.73,.63,.85,.71,.66,.56,.57],C=[.88,.85,.49,.49,.59,.54,.81,.94,.63,.46,.73,.63,.83,.39,.59],D=null,F=!1,O=-2,H=0,B=0;function G(){D&&(th(D),D=null),s&&(Object.assign(s,{demo:!1,special:!1,act:void 0,x:225,y:325,a:0,up:0,hit:0,bank:0,pitch:0,leap:0}),Ue("msg").textContent=n[s.i]),A.setAttribute("aria-pressed","false"),Ue("sigAction").textContent="\u76F8\u624B\u3068\u518D\u751F",h.disabled=!1,h.hidden=s?.i!==11&&s?.i!==12}function Z(z){Tn.clear();let re=s,Q=re.i,W=L[Q];G(),T=!1,b=!1,F=z,he(z),S=!1,_(!1),g=0,ge(!1),h.disabled=!0,h.hidden=!0,D={i:W,id:200+W,r:U[Q],x:225,y:325,a:Ht,step:0,hit:0,up:0,speed:0,atk:0,wind:0,age:1,demo:!0},Xd(D);for(let oe of m.children)oe.setAttribute("aria-pressed","false");A.setAttribute("aria-pressed","true"),Ue("sigAction").textContent="\u3082\u3046\u4E00\u5EA6",Ue("msg").textContent=vi[Q].caption,Ue("task").textContent=Wn(re)+"\u3000\u5BFE\u3000"+Wn(D)+"\u3000\uFF0F\u3000"+vi[Q].name,a=H=Q===12?-.37:Q===14?.285:-.225,l=B=C[Q],O=-2,o=Ne,re.side=1,re.demo=!0}function ce(){let z=s,re=D,Q=z.i,W=re.i,oe=vi[Q],De=U[Q],Be=(Ne-o)*.79-oe.wind-.095;if(F&&T&&Be>oe.duration+.282){let fe=I[(I.indexOf(Q)+1)%I.length];Y(fe,!0),Z(!0);return}let ke=dt(Be/oe.duration,0,1),$e=oe.hit,et=oe.release;O<-.16&&Be>=-.16&&(Lt?.snap(Q,!0,3),Q===12&&Lt?.special("hiss",.87),Q===5&&Lt?.special("wings",.9)),O<0&&Be>=0&&ta(Q,0),O<$e*oe.duration&&ke>=$e&&(ta(Q,1),Lt?.hit(Q,!1)),O<et*oe.duration&&ke>=et&&[1,3,4,6,9,13,14].includes(Q)&&ta(Q,2),O=Be,z.r=1,re.r=De,z.step=Ne*3,gp(z,re,Math.min(Be,oe.duration));let ze=Math.exp(-Math.abs(ke-$e)*41)+([3,9,13,14].includes(Q)?.81*Math.exp(-Math.abs(ke-et)*54):0),rt=Q===12?dt(Math.min((ke-.1)/.29,(.98-ke)/.23),0,1):0,ee=Q===13?1.17*Math.max(0,re.up-.43):0,Se=re.x-z.x,Ie=re.y-z.y,Fe=Q===7?-1.28:Q===12?-.24:.06,N=(Q===7?49:Q===14?57:Q===12?61+rt*27:Math.min(79,379/(3.58+ti(Se,Ie)+ee)))*(1+.029*ze),be=Q===7?Fe:Q===12?Fe+.91*rt:.5*(z.x+re.x),_e=(z.y+re.y)*.5,Ce=(Q===8?.89:Q===7?.51:.59)+re.up*.455+(Q===12?.15*rt:0),J=.021*N*ze;Js=dt(l+(Q===12?.24*rt:.042*Ye(ke*Ht)),.15,1.53),ys=a+.126*Ye(ke*Ht*2),Nt=1,Di=225+be*N+J*Ye(Ne*97),pi=325+_e*N+J*ht(Ne*113);for(let fe of[z,re])if(fe.x=225+N*fe.x,fe.y=325+N*fe.y,fe.r*=N,fe.up*=N,fe.i===7)for(let Re of fe.chain)Re[0]=225+N*Re[0],Re[1]=325+N*Re[1];Zd(0),Ni=330+Ce*N*na,wn.top=Ni,wn.bottom=Ni-800,wn.updateProjectionMatrix(),X.setTransform(2,0,0,2,0,0),ft=[z,re],Kd(),yn&&yn.render(Ui,wn),X.drawImage(yn?aa:Cl(Ui,wn),0,0,450,800),Jd(),Q===6&&Ag(z,re,ke)}A.onclick=()=>Z(!1);function he(z){T=z,Ue("hit").setAttribute("aria-pressed",String(T)),Ue("hit").textContent=T?"\u518D\u751F\u505C\u6B62":"\u9023\u7D9A\u518D\u751F"}function ye(z,re=!0){G(),F=!1;let Q=s,W=Q.i;Q.style=z,Q.side=W===12||W===6?-1:1,[...m.children].forEach((De,Be)=>De.setAttribute("aria-pressed",Be===z)),v=m.children[z],v.style.setProperty("--progress",re?0:1),Ue("task").replaceChildren();let oe=document.createElement("span");oe.textContent="HP "+gn[W][2]+"\u3000\u653B\u6483 "+gn[W][3],Ue("task").append(oe,z+1+" / "+Ts[W].length+"\u3000"+fh(Q)),y=d=i=!re,o=re?Ne:-5,S=re}function Y(z,re=!1){G(),A.disabled=!1,Ue("sigName").textContent=vi[z].name,re||(b=!1,he(!1)),S=!1,Tn.clear(),Ue("preview").hidden=!Tn.eligible(z),s&&th(s);let Q={i:z,id:z,r:e[z][0],x:225,y:325,a:0,hit:0,step:0,up:0,speed:0,atk:0,wind:0,rare:!1,age:1};s=Q,Xd(Q),i=!0,o=-5,h.hidden=z!==11&&z!==12,_(!h.hidden&&p),g=Number(p),Ue("title").textContent=z===13?"\u30D8\u30E9\u30AF\u30EC\u30B9 \u30EA\u30C3\u30AD\u30FC\u30D6\u30EB\u30FC":z===14?gn[z][0]:Wn(Q),Ue("info").classList.toggle("wide-title",z===14),Ue("fight").href=z===14?"./?giraffa=1":"./",Ue("fight").textContent=z===14?"\u30D8\u30E9\u30AF\u30EC\u30B9\u3068\u5BFE\u6226":"\u8831\u6BD2\u3067\u5BFE\u6226",Ue("latin").textContent=t[z],Ue("msg").textContent=n[z],m.replaceChildren(),Ts[z].forEach((W,oe)=>{let De=document.createElement("button");De.textContent=W,W.length>7&&(De.className="long"),De.onclick=()=>{Tn.clear(),b=!1,he(!1),ye(oe)},m.appendChild(De)}),ye(0,!1),Ue("save").href=Yn[z]+".glb?v=14",Ue("save").download=Yn[z]+".glb",u.forEach((W,oe)=>W.setAttribute("aria-pressed",oe===z))}for(let z=0;z<gn.length;z++){let re=document.createElement("button");re.innerHTML='<img src="'+z+'.webp?v=14" alt="">'+Wn({i:z}),re.setAttribute("aria-label",gn[z][0]),re.disabled=!0,re.onclick=()=>Y(z),u.push(re),Ue("picks").append(re)}oa.src="floor.webp",await Promise.all([vg(z=>Ue("load").textContent="\u7ACB\u4F53\u30E2\u30C7\u30EB\u3092\u6E96\u5099\u4E2D\u3000"+z+" / "+gn.length),oa.decode()]),Y(Math.max(0,Yn.indexOf(new URLSearchParams(location.search).get("species")||"viper"))),Ue("load").textContent="",Tn.warm(),x.get("show")==="finish"?Z(!0):(x.get("show")==="1"||x.get("show")==="all")&&(b=x.get("show")==="all",he(!0),ge(!1),ye(Rn(s.i)?3:0)),Ue("preview").onclick=()=>{he(!1),b=!1,ye(s.style,!1),i=!0,Lt?.spawn(s.i,!1),Tn.preview(s.i)};for(let z of[...u,Ue("hit"),Ue("turn")])z.disabled=!1;Ue("hit").onclick=()=>{if(D){T?(he(!1),F=!1,ye(0,!1)):Z(!0);return}Tn.clear(),b=!1,he(!T),T?(ge(!1),ye(s.style)):ye(s.style,!1)};function ge(z){r=z,Ue("turn").textContent=z?"\u56DE\u8EE2\u505C\u6B62":"\u81EA\u52D5\u56DE\u8EE2"}Ue("turn").onclick=()=>ge(!r),f.onpointerdown=z=>{ge(!1),c={x:z.clientX,y:z.clientY,a,b:l},f.setPointerCapture(z.pointerId)},f.onpointermove=z=>{c&&(a=c.a-(z.clientX-c.x)*5.3/f.clientWidth,l=dt(c.b+2*(z.clientY-c.y)/f.clientWidth,.12,1.55))},f.onpointerup=f.onpointercancel=()=>c=null;let de=performance.now();function Ee(z){if(Tn.update(),Tn.active()||Nl()){de=z,requestAnimationFrame(Ee);return}let re=Math.min(.085,(z-de)/1e3);if(Ne+=re,de=z,D){r&&(a+=re*.31),ce(),requestAnimationFrame(Ee);return}r&&(a+=re*.31);let Q=.57;if(T&&(Ne-o)*Q>sn[s.i][2]+sn[s.i][4]+.32){let _e=(s.style+1)%Ts[s.i].length;if(b&&_e===Ts[s.i].length-1){let Ce=M[(M.indexOf(s.i)+1)%M.length];Y(Ce,!0),ye(Ts[Ce].length-1)}else ye(_e)}let W=s,oe=W.i,De=(Ne-o)*Q,[,,Be,ke,$e]=sn[oe];Fl(W,De),S&&(v.style.setProperty("--progress",Math.min(1,De/(Be+$e))),!y&&De>=Be-ke*.76&&(Lt?.snap(oe,!0,W.style),y=!0),!i&&De>=Be&&(Lt?.hit(oe,!1),i=!0),!d&&W.style===2&&De>=Be+$e*.324&&(Lt?.snap(oe,!1),d=!0),De>=Be+$e&&(S=!1)),W.step=Ne*4,W.speed=oe===7?39:oe===11?20:0;let[et,ze,rt]=e[oe];g+=(Number(p)-g)*(1-Math.exp(-re*9.5));let ee=oe===12?W.atk*W.atk*(3-2*W.atk):0,Se=oe===12&&W.style===2?Math.max(0,1-Math.abs((W.release||0)-.15)/.19)*.39:0,Ie=S?Math.exp(-Math.abs(De-Be)*15):0;W.r=(et-17*ee)*(1-g)+(oe===12?330:295)*g,W.r*=1+Ie*(W.style===3?.047:.021);let Fe=ze+.68*(ee-Se),N=rt+(oe===6?.44:oe===7?.35:oe===8?.34:oe===12?.22:.1)*W.wind,be=0;if(g>.001){W.rig.pose(W,Ne),W.preposed=!0;let _e=W.rig.root.children[0],Ce=_e.skeleton.bones.find(fe=>fe.name==="Skull"),J=oe===12?mg(.318,-.046,0):mg(.45,-.024,.055);for(let fe=Ce;fe&&fe!==_e;fe=fe.parent)fe.updateMatrix(),J.applyMatrix4(fe.matrix);Fe+=(J.x-Fe)*g,N+=(J.y-N)*g,be=J.z*g}Di=225+Fe*W.r,pi=325+be*W.r,Nt=1,Js=l-(1-g)*.094*W.wind,ys=a+(T?.2*Ye(Ne*.96):0),Ie>.01&&(Di+=.012*W.r*Ie*Ye(175*Ne),pi+=.026*W.r*Ie*ht(187*Ne)),oe===7&&(W.chain=Array.from({length:25},(_e,Ce)=>[225-Ce/24*5.45*W.r,325+17*Ye(.36*Ce-Ne*1.56)])),Zd(0),Ni=311+(N*W.r+(oe===5?.93*W.r:0))*na,wn.top=Ni,wn.bottom=Ni-800,wn.updateProjectionMatrix(),X.setTransform(2,0,0,2,0,0),ft=[W],Kd(),yn&&yn.render(Ui,wn),X.drawImage(yn?aa:Cl(Ui,wn),0,0,450,800),Jd(),requestAnimationFrame(Ee)}requestAnimationFrame(Ee)}(Ue("picks")?yS():_S()).catch(i=>{console.error(i),Ue("load").innerHTML='<button onclick="location.reload()">\u518D\u8AAD\u307F\u8FBC\u307F</button>'});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
