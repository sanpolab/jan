// All cue offsets are in seconds; only one compressed bank is decoded per session.
function soundscape(){
 const layers=fetch('weight.mp3').then(r=>r.arrayBuffer()).catch(()=>null)
 const roar=fetch('dragon.mp3').then(r=>r.arrayBuffer()).catch(()=>null)
 const hull=fetch('hull.mp3').then(r=>r.arrayBuffer()).catch(()=>null)
 let voiceBank,weight,hullBank
 const voices=['fang','shellback','veil','stag','diver','oracle']
 function layer(index,level,rate,pan,source=weight){
  if(!source)return
  const src=ctx.createBufferSource(),vol=ctx.createGain()
  src.buffer=source;src.playbackRate.value=rate;vol.gain.value=level
  src.connect(vol)
  if(ctx.createStereoPanner){
   const pos=ctx.createStereoPanner();pos.pan.value=Math.max(-1,Math.min(1,pan))
   vol.connect(pos);pos.connect(bus);pos.connect(wet)
  }else vol.connect(bus)
  src.start(ctx.currentTime,index*3,2.98)
 }
 const bytes=fetch('river-audio.mp3').then(r=>r.arrayBuffer()).catch(()=>null)
 let ctx,buffer,bus,wet,active=false,loops=[],shot=0
 function play(key,level=.25,pan=0,rate=1,loop=false){
  if(key==='dragon'||key==='inferno'){
   if(key==='inferno')layer(1,level*.73,.54,pan)
   if(voiceBank)layer(key==='dragon'?0:1,level*1.36,rate,pan,voiceBank)
   key=key==='dragon'?'hydra':'wake';rate*=.72;level*=.68
  }
  if(key.startsWith('hull-')){
   const index=['stag','diver','oracle'].indexOf(key.slice(5))
   if(index>=0&&hullBank)layer(index,level,rate,pan,hullBank)
   return
  }
  const voice=voices.indexOf(key)
  if(voice>=0){
   layer(voice+2,level*(voice>=3?1.25:.8),rate,pan)
   key=['bite','metal','ray','hydra','chain','squid'][voice];level*=.77;rate*=.78
  }
  if(key.startsWith('shot')){
   layer(0,level*.83,rate*.84,pan)
   if(key==='shot0')layer(0,level*.38,.57,pan*.3)
  }
  if(key==='bite'||key==='boom')layer(1,level*.64,.57,pan)
  if(key==='metal')layer(0,level*.27,.67,pan,hullBank)
  if(key==='splash'||key==='boom'||key==='bite')layer(1,level*.63,key==='boom'?.68:rate,pan)
  if(!buffer||!cues[key])return
  const [start,duration]=cues[key],src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=buffer;src.playbackRate.value=rate;gain.gain.value=level
  src.connect(gain)
  if(ctx.createStereoPanner){
   const position=ctx.createStereoPanner();position.pan.value=Math.max(-1,Math.min(1,pan))
   gain.connect(position);position.connect(bus);position.connect(wet)
  }else{gain.connect(bus);gain.connect(wet)}
  if(loop){src.loop=true;src.loopStart=start;src.loopEnd=start+duration;src.start(ctx.currentTime,start)}
  else src.start(ctx.currentTime,start,duration)
  return {src,gain:gain.gain}
 }
 async function init(audio,river){
  if(ctx)return
  ctx=audio
  hull.then(data=>data&&ctx.decodeAudioData(data)).then(b=>hullBank=b).catch(()=>{})
  roar.then(data=>data&&ctx.decodeAudioData(data)).then(b=>voiceBank=b).catch(()=>{})
  layers.then(data=>data&&ctx.decodeAudioData(data)).then(b=>weight=b).catch(()=>{})
  bus=ctx.createGain();bus.gain.value=0
  const limit=ctx.createDynamicsCompressor()
  limit.threshold.value=-14;limit.ratio.value=5;limit.attack.value=.004;limit.release.value=.19
  const lows=ctx.createBiquadFilter(),presence=ctx.createBiquadFilter()
  lows.type='lowshelf';lows.frequency.value=153;lows.gain.value=4.8
  presence.type='peaking';presence.frequency.value=275;presence.Q.value=.82;presence.gain.value=2.2
  bus.connect(lows);lows.connect(presence);presence.connect(limit);limit.connect(ctx.destination)
  const delay=ctx.createDelay(),tone=ctx.createBiquadFilter(),feedback=ctx.createGain()
  wet=ctx.createGain();wet.gain.value=.16;delay.delayTime.value=river?.157:.108
  feedback.gain.value=.32;tone.frequency.value=2650
  wet.connect(delay);delay.connect(tone);tone.connect(bus);tone.connect(feedback);feedback.connect(delay)
  try{
   const data=await bytes
   if(!data)return
   buffer=await ctx.decodeAudioData(data)
   loops=[play(river?'diesel':'track',.21,0,1,true),play('air',.12,0,.88,true),play('chain',0,0,1,true)]
   if(river)loops.push(play('tide',.14,-.72,.97,true),play('tide',.14,.72,1.12,true))
   enable(active)
  }catch(err){console.warn('Audio bank unavailable',err)}
 }
 function enable(on){
  active=on
  if(bus)bus.gain.setTargetAtTime(on?.88:0,ctx.currentTime,.035)
 }
 function tick(boat,boss,round){
  if(!loops.length)return
  const now=ctx.currentTime,speed=boat.speed??1
  loops[0].gain.setTargetAtTime(.064+speed*.135,now,.21)
  loops[0].src.playbackRate.setTargetAtTime(.65+speed*.42,now,.32)
  loops[2].gain.setTargetAtTime(boss?boss.entry>2&&boss.entry<4.85?.018:.108+.21*(boss.power||0):0,now,.07)
  loops[2].src.playbackRate.setTargetAtTime(boss?.74+1.1*(boss.power||0)+.53*(boss.cut||0):.72,now,.114)
  wet.gain.setTargetAtTime(round===6?.34:.14,now,.49)
  for(let i=3;i<loops.length;i++)loops[i].gain.setTargetAtTime(.05+.094*speed+.085*(boat.spray||0),now,.058)
 }
 function cue(freq){
  if(!buffer)return false
  if(freq===340){play('shot'+shot++%3,.63,0,.84+Math.random()*.09);return true}
  const k=({180:'load',710:'metal',54:'boom',68:'boom',1080:'slash',58:'boom',93:'metal',71:'boom',161:'shell',73:'wake',90:'saw',126:'squish',400:'shell',125:'bite',82:'boom',95:'bite',130:'metal',410:'shell',112:'splash',64:'boom',46:'saw',136:'wake',450:'ray',600:'shell'})[freq]
  if(k)play(k,k==='splash'?.71:k==='slash'?.66:k==='shell'?.17:.37,0,.93+.13*Math.random())
  return !!k
 }
 return {init,enable,tick,play,cue,get ready(){return !!buffer}}
}
