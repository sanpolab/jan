import asyncio,json
from playwright.async_api import async_playwright
G=[('バラ','Rose',1,1000,'paint'),('アイスバー','Ice Lolly',10,10000,'paint'),('歌うキノコ','Singing Mushroom',99,100000,'paint'),('銀河','Galaxy',1000,1000000,'paint'),('子猫のレオン','Leon the Kitten',4888,5000000,'paint'),('香水','Perfume',20,1,'tool'),('ドーナツ','Doughnut',30,2,'tool'),('コンフェッティ','Confetti',100,3,'tool'),('マネーガン','Money Gun',500,4,'tool'),('クジラのダイビング','Whale Diving',2150,20,'weak')]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); bad=[]
        for dev in ['new','used']:
          for lang in [0,1]:
            ctx=await b.new_context(); pg=await ctx.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200]))
            if dev=='used': await pg.add_init_script("try{localStorage.setItem('raku_gid',JSON.stringify({rose:99999,ginga:1}));localStorage.setItem('pachi_cloud',JSON.stringify({on:false,user:'dummyuser',key:'DUMMY'}));}catch(e){}")
            await pg.goto('http://localhost:8792/rakugaki/?demo=1'); await pg.wait_for_timeout(800); await pg.evaluate("window.__manual=true")
            for i,(jp,en,coin,val,kind) in enumerate(G):
                nm=[jp,en][lang]
                # 単発
                r=await pg.evaluate("""([nm,id,coin])=>{ __p.reset(); const S=__p.S(); __g.event({event:'gift',data:{giftId:id,giftName:nm,diamondCount:coin,giftType:0,repeatCount:1,repeatEnd:true,nickname:'A',uniqueId:'a'}}); return [S.total,S.tl[1],S.tl[2],S.tl[3],S.tl[4],S.robo.weak]; }""",[nm,5000+i,coin])
                exp=[val,0,0,0,0,0] if kind=='paint' else ([0]+[30 if k==val else 0 for k in (1,2,3,4)]+[0] if kind=='tool' else [0,0,0,0,0,val])
                if r!=exp: bad.append((dev,lang,nm,'single',r,exp))
                # 連続ギフト 1→2→3→3(end)：合計3回ぶん
                r=await pg.evaluate("""([nm,id,coin])=>{ __p.reset(); const S=__p.S(); for(const [c,e] of [[1,false],[2,false],[3,false],[3,true]]) __g.event({event:'gift',data:{giftId:id,giftName:nm,diamondCount:coin,giftType:1,repeatCount:c,repeatEnd:e,nickname:'B',uniqueId:'b'+id}}); return [S.total,S.tl[1],S.tl[2],S.tl[3],S.tl[4],S.robo.weak]; }""",[nm,5000+i,coin])
                exp3=[x*3 for x in exp]
                if r!=exp3: bad.append((dev,lang,nm,'streak',r,exp3))
            r=await pg.evaluate("""()=>{ __p.reset(); const S=__p.S(); __g.event({event:'gift',data:{giftId:777,giftName:'なぞのギフト',diamondCount:30,giftType:0,repeatCount:2,repeatEnd:true,nickname:'C',uniqueId:'c'}}); const a=S.total; __g.event({event:'follow',data:{nickname:'F',uniqueId:'f'}}); __g.event({event:'follow',data:{nickname:'F',uniqueId:'f'}}); const f=S.total-a; for(let i=0;i<3;i++) __g.event({event:'chat',data:{nickname:'K',uniqueId:'k',comment:'x'}}); __g.event({event:'like',data:{nickname:'L',uniqueId:'l',likeCount:50}}); return [a,f,S.total-a-f]; }""")
            if r!=[60000,5000,300]: bad.append((dev,lang,'other',r))
            print(dev,['jp','en'][lang],'だめ',[x for x in bad if x[0]==dev and x[1]==lang],'err',er[:2]); await ctx.close()
        await b.close()
asyncio.run(main())
