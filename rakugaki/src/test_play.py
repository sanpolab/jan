import asyncio,cv2,numpy as np
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); er=[]
        pg=await b.new_page(viewport={'width':540,'height':960},device_scale_factor=1); pg.on('pageerror',lambda e:er.append(str(e)[:300]))
        await pg.goto('http://localhost:8792/rakugaki/?demo=1'); await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tbb').style.display='none'; document.getElementById('cfb').style.display='none'; window.__manual=true;")
        async def shot(n): await pg.evaluate("__p.draw()"); await pg.screenshot(path='/tmp/rk_%s.jpg'%n,type='jpeg',quality=88)
        # 量の正しさ：書き終わった直後の合計（道具を止めて計る）
        for pts in [1000,10000,100000,1000000]:
            r=await pg.evaluate("(p)=>{ __p.reset(); __p.S().robo.stun=999; __p.add(p,'てすと'); let t=0; while(__p.S().queue.length && t<60){ __p.step(.5); t+=.5; } return [Math.round(__p.total()),Math.round(__p.S().back),t]; }",pts); print('量',pts,r)
        for pts in [1000,3000,50000,200000]:
            r=await pg.evaluate("(p)=>{ __p.reset(); __p.S().robo.stun=999; __p.add(p,'とまと','t'); let t=0; while((__p.S().queue.length||__p.S().fly.length) && t<60){ __p.step(.1); t+=.1; } return [Math.round(__p.total()),Math.round(__p.S().back),Math.round(t*10)/10]; }",pts); print('トマトの量',pts,r)
        for pts,k in [(30000,'t'),(30000,'g')]:
            r=await pg.evaluate("([p,k])=>{ let o=[]; for(let n=0;n<3;n++){ __p.reset(); __p.S().robo.stun=999; if(k==='t') __p.add(p,'とまと','t'); else for(let i=0;i<30;i++) __p.add(1000,'なまえ'); let t=0; while((__p.S().queue.length||__p.S().fly.length) && t<60){ __p.step(.1); t+=.1; } __p.S().robo.stun=0; __p.S().left=99999; t=0; while(!__p.S().over && t<3000){ __p.step(.5); t+=.5; } o.push(t); } return o; }",[pts,k]); print('スポンジで3万を消す秒',k,r)
        # 消す時間：道具ごと・落書きの段階ごと
        for lv in [0,1,2]:
            out=[]
            for pts,nm in [(90000,'ふつう9万'),(100000,'凝った10万'),(1000000,'超大作100万')]:
                r=await pg.evaluate("([p,lv])=>{ __p.reset(); __p.S().robo.stun=999; __p.add(p,'てすと'); let t=0; while(__p.S().queue.length && t<60){ __p.step(.5); t+=.5; } __p.S().robo.stun=0; if(lv>0) __p.S().tl[lv]=99999; __p.S().left=99999; t=0; while(!__p.S().over && t<3000){ __p.step(1); t+=1; } return t; }",[pts,lv]); out.append((nm,r))
            print('道具',lv,out)
        for lv in [0,1,2]:
            await pg.evaluate("(lv)=>{ __p.reset(); __p.add(100000,'キング'); __p.add(8000,'たろう','t'); __p.add(10000,'はなこ'); __p.step(5); if(lv) __p.tool(lv); __p.step(2.2); __p.CAM.x=Math.max(800,Math.min(2800,__p.S().robo.x)); __p.CAM.yaw=0; }",lv); await shot('k%d'%lv)
        await pg.evaluate("__p.tool(1); __p.step(.45)"); await shot('k3')
        print(er[:4]); cv2.imwrite('/tmp/raku_look.jpg',np.hstack([cv2.imread('/tmp/rk_%s.jpg'%i) for i in ['k0','k1','k2','k3']]),[cv2.IMWRITE_JPEG_QUALITY,86]); await b.close()
asyncio.run(main())
