(()=>{
const catalog=window.ChamAssets,types={cups:'カップ',toppings:'トッピング',foam:'立体ラテ',side:'小皿',bg:'背景'}
const cache=new Map(),find=id=>catalog.find(a=>a.id===id)
async function get(id,angle=0){
 const a=find(id);if(!a)throw Error('Unknown Cham asset '+id)
 const url=a.angles?.[angle]||a.src
 if(!cache.has(url)){const image=new Image();image.src=url;cache.set(url,image.decode().then(()=>image).catch(err=>{cache.delete(url);throw err}))}
 return cache.get(url)
}
function mount(target,onSelect){
 const nav=document.createElement('nav'),grid=document.createElement('div')
 grid.className='samples';target.replaceChildren(nav,grid)
 function choose(type){
 for(let el of nav.children)el.setAttribute('aria-pressed',String(el.dataset.type===type))
 grid.replaceChildren()
 for(const a of catalog.filter(entry=>entry.type===type)){
 const button=document.createElement('button'),pic=new Image()
 pic.src=a.src;pic.alt='';button.append(pic,a.name);button.title=a.id
 button.onclick=()=>onSelect(a)
 grid.append(button)
 }}
 for(const [type,name] of Object.entries(types)){
 const b=document.createElement('button');b.dataset.type=type;b.textContent=name;b.onclick=()=>choose(type);nav.append(b)
 }
 choose('cups')
}
async function drawCup(ctx,id,x,y,width,art){
 const entry=find(id);if(!entry?.surface)throw Error('Select a cup')
 const img=await get(id),height=width*img.height/img.width
 ctx.drawImage(img,x,y,width,height)
 if(art){
 const [cx,cy,rx,ry]=entry.surface
 ctx.save();ctx.translate(x+cx*width,y+cy*height);ctx.scale(rx*width,ry*height)
 ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.clip();ctx.drawImage(art,-1,-1,2,2);ctx.restore()
 }
}
window.ChamPicker={mount,find,get,drawCup}
})()
