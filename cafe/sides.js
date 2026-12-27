const desserts=['クッキー','マカロン','クロワッサン','ショートケーキ','プリン','ティラミス','たまごサンド','ピザトースト','ハンバーガー','ホットドッグ','オムライス','パンケーキ','いちごタルト','抹茶ミルクレープ','シュークリーム','ワッフル']   // 6番目以降は1枚絵（どの角度でも同じ絵）
const sideDialog=document.querySelector('#dessertMenu'),sidePlate=document.querySelector('#dessertPlate'),sideButton=document.querySelector('#dessertButton')
let mode=-2,sideIndex=-1,sideDelay=0,plateSound=false,sideFrom=0
const angles=Array.from({length:desserts.length},(_,i)=>[0,1,2].map(j=>{
 const img=new Image();img.src='pastry/'+i+j+'.png';return img
}))
function positionDish(el,i,angle=1){
 el.style.backgroundImage='url("'+angles[i][angle].src+'")'
 el.style.backgroundSize='contain';el.style.backgroundPosition='center'
}
function beginDish(order,from=0){
 sideFrom=from
 sideIndex=order!==undefined?order:mode===-2?(n-1)%desserts.length:mode
 plateSound=false;sideDelay=sideIndex<0?0:1.42
 sidePlate.hidden=sideIndex<0
 sidePlate.dataset.img=""
 sideButton.textContent=sideIndex<0?'小皿なし':'小皿 '+(sideIndex+1)
 sideButton.title=sideIndex<0?'サイドなし':desserts[sideIndex]
}
function plateMotion(z,flight,arrival){
 if(sideIndex<0)return 0
 const pan=(1-z)*(1-flight)*arrival*(sideFrom?ease((phase-sideFrom)/.44):1)
 const arrive=ease((phase-sideFrom-.07)/.51),[x,y]=point(slot)
 const dx=205*(1-arrive)+(x+22-309)*flight
 const dy=-14*(1-arrive)+(y+17-452)*flight-31*Math.sin(flight*Math.PI)
 const angle=z>.25?2:flight>.64?1:0
 if(sidePlate.dataset.img!==sideIndex+':'+angle){
  positionDish(sidePlate,sideIndex,angle);sidePlate.dataset.img=sideIndex+':'+angle
 }
 sidePlate.style.transform='translate('+dx+'px,'+dy+'px) scale('+(1-flight*.79)+') rotate('+(8*(1-arrive)-5*Math.sin(flight*Math.PI))+'deg)'
 sidePlate.style.opacity=String(1-ease(z*2))
 if(!plateSound&&phase-sideFrom>.53){tap(1.21);plateSound=true}
 return pan
}
sideButton.onclick=()=>sideDialog.showModal()
sideDialog.onclose=()=>last=performance.now()
function chooseDish(i){
 mode=i
 for(const el of sideDialog.querySelectorAll('[data-side]'))el.setAttribute('aria-pressed',Number(el.dataset.side)===mode)
 if(hold>0)hold=extraTime+.79
 beginDish();plateSound=true;sideDialog.close()
}
for(const i of [...desserts.keys(),-2,-1]){
 let b=document.createElement('button')
 b.dataset.side=i;b.setAttribute('aria-pressed',mode===i)
 if(i>=0){let image=document.createElement('span');image.className='dessert';positionDish(image,i);b.append(image)}
 b.append(i===-2?'一杯ごとに変更':i===-1?'なし':desserts[i])
 b.onclick=()=>chooseDish(i)
 sideDialog.querySelector('.options').append(b)
}
