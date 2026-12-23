const bestiary={
 hornet:['hornet.png','裂空鎌蟲',5,3.55,2.37,[[.416,.30,.066],[.584,.30,.066]],'複眼','密林の枝に擬態する。触角で獲物を探り、左右の鎌で挟み込む。琥珀色の複眼が弱点。'],
 eye:['eye.png','五面の眼',14,1.95,2.7,[[.52,.33,.105]],'中央の瞳','人形の面の間からこちらを見つめる。',[390,310,660,912]],
 arm:['arm.webp','這い寄る巨人',22,3.2,4.66,[[.51,.113,.09]],'肩の間の小さな顔','水面すれすれを進み、進路をふさぐ。',[66,300,735,1095]],
 root:['root.png','根喰らい',38,6.9,6.9,[[.5,.45,.11]],'花の中心の顔','貨物区画の奥で待ち構える四足の怪異。'],
 saw:['saw.webp','千面の鋸',135,5.85,5.85,[[.535,.15,.075]],'中央上部の大きな仮面','最深部で二枚の丸鋸を構える。']
}
const skins={},clip=document.createElement('video')
clip.muted=clip.loop=clip.playsInline=true;clip.src='root.mp4'
function composite(key,im){
 const out=skins[key],g=out.g,rect=bestiary[key][8]||[0,0,im.videoWidth||im.naturalWidth,im.videoHeight||im.naturalHeight]
 const w=out.canvas.width,h=out.canvas.height
 g.clearRect(0,0,w,h);g.drawImage(im,...rect,0,0,w,h)
 const pixels=g.getImageData(0,0,w,h),p=pixels.data
 if(key!=='hornet'){
  for(let i=0;i<p.length;i+=4){
   const rb=Math.max(p[i],p[i+2]),diff=p[i+1]-rb
   if(diff>10){p[i+3]*=Math.max(0,1-(diff-10)/76);p[i+1]=rb+6}
  }
  g.putImageData(pixels,0,0)
 }
 out.alpha=p;out.updated=true
}
const loaded=Promise.all(Object.entries(bestiary).map(async ([key,[url]])=>{
 const im=new Image();im.src=url;await im.decode()
 const canvas=document.createElement('canvas'),rect=bestiary[key][8]
 canvas.width=rect?rect[2]:im.naturalWidth;canvas.height=rect?rect[3]:im.naturalHeight
 skins[key]={canvas,g:canvas.getContext('2d',{willReadFrequently:true})};composite(key,im)
}))
let lastVideo=-1
function animateRoot(){
 if(clip.readyState>=2&&Math.abs(clip.currentTime-lastVideo)>.05){lastVideo=clip.currentTime;composite('root',clip)}
}
