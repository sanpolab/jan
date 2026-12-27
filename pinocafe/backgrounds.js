const backgroundPicker=document.getElementById('bgPicker')
;(()=>{
 const options=[{file:'cafe.jpg',name:'クラシック'},...[{"file":"01-sakura.jpg","name":"桜の喫茶店"},{"file":"02-neon.jpg","name":"雨夜のネオン"},{"file":"03-seaside.jpg","name":"海辺のテラス"},{"file":"04-lodge.jpg","name":"山小屋の灯り"},{"file":"05-patisserie.jpg","name":"薔薇のパティスリー"},{"file":"06-garden.jpg","name":"緑の温室"}]
]
 const key='chamcafe.background.v1',grid=document.getElementById('bgGrid'),openButton=document.getElementById('bgButton'),roomEl=document.getElementById('room')
 let current=0,request=0
 const url=i=>i?'backgrounds/'+options[i].file:'cafe.jpg'
 const buttons=options.map(({name,file},i)=>{
   const btn=document.createElement('button'),img=document.createElement('img'),label=document.createElement('span')
   img.src='backgrounds/thumb/'+file;img.alt='';label.textContent=name
   btn.append(img,label);grid.append(btn);btn.addEventListener('click',()=>select(i))
   return btn
 })
 function mark(){
   buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===current))
   openButton.title='背景を選ぶ（Space）｜'+options[current].name
 }
 async function select(i,restore=false){
   const id=++request,photo=new Image()
   photo.src=url(i)
   try{await photo.decode()}catch{
     if(id===request)document.getElementById('bgHelp').textContent='画像を読み込めませんでした。もう一度選んでください。'
     return
   }
   if(id!==request)return
   current=i;roomEl.style.backgroundImage='url("'+url(i)+'")';mark()
   try{localStorage.setItem(key,options[i].file)}catch{}
   if(!restore)backgroundPicker.close()
 }
 function open(){
   if(document.querySelector('dialog[open]'))return
   document.getElementById('bgHelp').textContent='タップで選択　／　矢印で移動・Enterで決定'
   backgroundPicker.showModal();buttons[current].focus();syncAudio()
 }
 openButton.onclick=open
 document.getElementById('bgClose').onclick=()=>backgroundPicker.close()
 backgroundPicker.onclose=()=>{request++;last=performance.now();syncAudio()}
 document.addEventListener('keydown',e=>{
   if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select,[contenteditable]'))return
   if(!backgroundPicker.open){
     if(e.code==='Space'&&!document.querySelector('dialog[open]')){e.preventDefault();if(!e.repeat)open()}
     return
   }
   const cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length
   const shift={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols}[e.key]
   if(shift){e.preventDefault();const i=buttons.indexOf(document.activeElement);buttons[(Math.max(i,0)+shift+buttons.length)%buttons.length].focus()}
   if(e.code==='Space'&&e.repeat)e.preventDefault()
 })
 mark()
 try{const i=options.findIndex(o=>o.file===localStorage.getItem(key));if(i>0)select(i,true)}catch{}
})()
