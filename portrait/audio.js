// Painter's foley. All cues follow the simulation clock, including slow playback.
let bus,room,brush,white,air,track,prevPhase=-1,previousCue=-1,nextGrain=0,active,tail,pan,bow,masterLevel=.78
const audioButton=document.getElementById('sound')
function mixNode(node,gain,pos=0,at=ac.currentTime,dur=.2,attack=.005){
 const g=ac.createGain(),st=ac.createStereoPanner()
 st.pan.value=pos
 g.gain.setValueAtTime(0,at)
 g.gain.linearRampToValueAtTime(gain,at+attack)
 g.gain.exponentialRampToValueAtTime(.00001,at+dur)
 node.connect(g).connect(st).connect(bus)
}
function resonance(hz,end,dur,amount,pos=0,delay=0){
 const o=ac.createOscillator(),time=ac.currentTime+delay
 o.frequency.setValueAtTime(hz,time);o.frequency.exponentialRampToValueAtTime(end,time+dur)
 mixNode(o,amount,pos,time,dur,Math.min(.009,dur*.04));o.start(time);o.stop(time+dur)
}
function rustle(freq,to,dur,amp,pos=0,delay=0,attack=.01){
 let t=ac.currentTime+delay,b=ac.createBufferSource(),f=ac.createBiquadFilter()
 b.buffer=white;b.loop=true;f.type='bandpass';f.Q.value=.84
 f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(to,t+dur)
 b.connect(f);mixNode(f,amp,pos,t,dur,attack);b.start(t,Math.random());b.stop(t+dur)
}
function grain(offset,duration,gain,rate,pos){
 if(!brush)return
 const a=ac.createBufferSource();a.buffer=brush;a.playbackRate.value=rate
 const g=ac.createGain(),s=ac.createStereoPanner(),t=ac.currentTime
 s.pan.value=pos;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.018)
 g.gain.linearRampToValueAtTime(0,t+duration)
 a.connect(g).connect(s).connect(bus);a.start(t,offset);a.stop(t+duration)
}
function setupSound(){
 ac=new AudioContext()
 bus=ac.createGain();bus.gain.value=0
 let limit=ac.createDynamicsCompressor();limit.threshold.value=-15;limit.ratio.value=6;limit.attack.value=.003;limit.release.value=.18
 bus.connect(limit).connect(ac.destination)
 white=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
 let a=white.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 track=ac.createBufferSource();track.buffer=white;track.loop=true
 pan=ac.createStereoPanner();bow=ac.createBiquadFilter();bow.type='bandpass';bow.Q.value=.76
 air=ac.createGain();air.gain.value=0
 track.connect(bow).connect(air).connect(pan).connect(bus);track.start()
 const read=async name=>ac.decodeAudioData(await (await fetch(name+'.mp3')).arrayBuffer())
 read('brush').then(b=>brush=b).catch(console.warn)
 read('hall').then(b=>{
 room=ac.createBufferSource();room.buffer=b;room.loop=true
 let g=ac.createGain();g.gain.value=.36;room.connect(g).connect(bus);room.start()
 }).catch(console.warn)
}
audioButton.onclick=()=>{
 if(!ac)setupSound()
 ac.resume();muted=!muted;audioButton.textContent=muted?'音 OFF':'音 ON'
 audioButton.setAttribute('aria-pressed',String(!muted))
 bus.gain.setTargetAtTime(muted?0:masterLevel,ac.currentTime,.022)
 if(!muted){previousCue=focus;nextGrain=0;resonance(420,212,.12,.035)}
}
document.addEventListener('visibilitychange',()=>{
 if(!ac)return
 if(document.hidden)ac.suspend()
 else if(!muted)ac.resume()
})
function sonicFrame(o,elapsed,t,fly){
 if(muted||!ac)return
 const time=ac.currentTime
 if(active!==o){active=o;previousCue=-1;prevPhase=-1;nextGrain=0;tail=false}
 const contact=t<.955&&pressure>.25&&!edit,sketch=phase===0||o.style===0
 const pos=Math.min(.66,Math.max(-.66,(px-210)/340))
 pan.pan.setTargetAtTime(pos,time,.04)
 const f=sketch?3220:o.style===1?1450:phase===6?2430:960
 bow.frequency.setTargetAtTime(f*(.8+.33*pressure+.13*dir),time,.023)
 air.gain.setTargetAtTime(contact?(.025+.052*pressure)*(.72+.28*Math.abs(Math.sin(elapsed*29))):0,time,.015)
 if(contact&&time>nextGrain){
 let duration=.13+.1*Math.random()
 grain((sketch?1.94:4.51)+Math.random()*.52,duration,.74*pressure,(sketch?1.18:.84)+.19*Math.random(),pos)
 nextGrain=time+duration*.63
 }
 if(contact&&phase!==prevPhase){
 if(phase>0&&phase<6){resonance(830,582,.095,.021,-.4);rustle(1300,480,.1,.047,-.4)}
 prevPhase=phase
 }
 if(t===1&&!edit){
 let u=elapsed-5,hit=n=>previousCue<n&&u>=n&&u-n<.13
 if(hit(0))rustle(1800,370,.32,.056,.4)
 switch(o.effect){
 case 1:
 if(hit(.15)||hit(1.23)||hit(2.95)){
 let side=u<1?-.52:u<2?.52:0
 grain(6.53,.27,.7,.68,side);resonance(174,119,.39,.039,side);rustle(750,310,.32,.046,side)}
 break
 case 2:
 for(let k=0;k<5;k++)if(hit(.37+k*.86)){let side=k%2?.3:-.3
 resonance(390-k*19,1040,.115,.068,side);resonance(186,103,.19,.042,side,.028);rustle(2500,610,.15,.048,side)}
 break
 case 3:
 if(hit(1)||hit(3.23)){let out=u<3;rustle(out?290:1520,out?1650:195,1.47,.145,out?-.4:.4,0,.49);resonance(out?98:154,out?170:62,1.36,.044)}
 break
 case 4:
 if(hit(.45)||hit(1.52)||hit(3.52)){resonance(114,48,.29,.133);resonance(96,53,.24,.096,0,.19)}
 if(hit(2.58))rustle(3100,900,.16,.043)
 break
 case 5:
 if(hit(.13)||hit(4.45)){rustle(3500,490,.12,.18);resonance(205,81,.22,.115);resonance(1320,610,.081,.034,0,.046)}
 if(hit(.21)){resonance(78,54,2.5,.113);rustle(190,670,1.1,.095)}
 break
 }
 previousCue=u
 }
 if(fly>.75&&!tail){
 tail=true
 let pos=(Math.min(3,shelves[0].length)-1.5)*.32
 grain(7.71,.31,.27,.86,pos);resonance(197,103,.26,.114,pos);resonance(304,188,.12,.061,pos,.055)
 rustle(1400,380,.21,.107,pos)
 if([2,3,6,7].includes(o.rim))resonance(2370,2340,.52,.021,pos,.09)
 }
}
