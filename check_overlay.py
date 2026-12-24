#!/usr/bin/env python3
"""オーバーレイを公開する前の点検。部品を1つずつ本番と同じ形で開き、作りもののギフト・いいね・コメント・フォロー・入室を流して、
エラーが出ないか・部品が消えていないかを見る。設定ページも開いて、全部のカードにアドレスが出ているかを見る。
使い方：  python3 check_overlay.py          （全部）
          python3 check_overlay.py kou nin   （その部品だけ）
本物のTikTokにはつながない。合言葉のやりとり（ntfy）は中身のない返事に差しかえる。"""
import asyncio, os, re, sys, json, threading, http.server, socketserver, functools, urllib.parse

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(ROOT, 'overlay', 'index.html'), encoding='utf8').read()

def catalog():
    i = SRC.find('const C=[[')
    j = SRC.find('for(const [id,ttl,q,sz,desc] of C)', i)
    return re.findall(r"\['([a-z0-9]+)','([^']*)','(\?w=[^']*)','([^']*)'", SRC[i:j])   # ['id','名前','?w=…','大きさ',…]

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a, **k): pass
    h = functools.partial(Q, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv.server_address[1]

EV = """()=>{ const g=(n,c,k,u,t)=>tfEvent({event:'gift',data:{giftName:n,diamondCount:c,repeatCount:k,repeatEnd:true,giftType:t||0,nickname:u,uniqueId:'chk_'+u,giftId:c,msgId:String(Math.random())}});
  g('バラ',1,1,'あ'); g('Rose',1,5,'い',1); g('ハートミー',1,10,'う'); g('コーギー',299,1,'え'); g('銀河',1000,2,'お'); g('レオン',4999,1,'か'); g('名前のないギフト',30000,1,'き');
  tfEvent({event:'like',data:{likeCount:150,nickname:'あ',uniqueId:'chk_あ'}}); tfEvent({event:'like',data:{likeCount:900,nickname:'い',uniqueId:'chk_い'}});
  tfEvent({event:'chat',data:{comment:'こんにちは 1 😀 <b>x</b>',nickname:'う',uniqueId:'chk_う'}}); tfEvent({event:'chat',data:{comment:'2',nickname:'え',uniqueId:'chk_え'}});
  tfEvent({event:'follow',data:{nickname:'お',uniqueId:'chk_お'}}); tfEvent({event:'member',data:{nickname:'か',uniqueId:'chk_か'}}); }"""

async def one(cx, port, wid, q, bad, sem, extra=''):
    async with sem:
        pg = await cx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.on('console', lambda m: errs.append('console: ' + m.text[:200]) if m.type == 'error' and 'Failed to load resource' not in m.text and 'net::' not in m.text else None)
        tag = wid + (extra and '（見本）')
        try:
            await pg.goto(f'http://127.0.0.1:{port}/overlay/{q}&status=0{extra}', wait_until='load')
            await pg.wait_for_timeout(1500)
            if not extra:
                for _ in range(3):
                    await pg.evaluate(EV); await pg.wait_for_timeout(1800)
            else:
                await pg.wait_for_timeout(3500)
            st = await pg.evaluate("()=>{ const w=document.querySelector('.wg'); if(!w) return {none:1}; const r=w.getBoundingClientRect(); return {w:r.width,h:r.height,kids:w.querySelectorAll('*').length,lock:!!document.querySelector('.lock,.licx')}; }")
            if st.get('none'): bad.append((tag, '部品が画面に無い'))
            elif st['w'] < 20 or st['h'] < 20: bad.append((tag, f"大きさが0に近い {st['w']:.0f}×{st['h']:.0f}"))
            elif st['kids'] < 1: bad.append((tag, '中身が空'))
            if '?' not in pg.url or 'w=' + wid.split('+')[0] not in pg.url: bad.append((tag, 'アドレスが変わった（読みこみ直し？） ' + pg.url[-60:]))
        except Exception as e:
            bad.append((tag, '開けない：' + str(e)[:160]))
        for e in errs[:3]: bad.append((tag, 'エラー：' + e))
        await pg.close()

async def setup(cx, port, C, bad):
    pg = await cx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    await pg.goto(f'http://127.0.0.1:{port}/overlay/', wait_until='load'); await pg.wait_for_timeout(5000)
    st = await pg.evaluate("()=>{ const r={}; for(const c of document.querySelectorAll('.card')){ const id=c.id.replace(/^c_/,''), u=document.getElementById('u_'+id); r[id]=u?u.textContent:null; } const ids=[...document.querySelectorAll('[id]')].map(e=>e.id), d=ids.filter((x,i)=>ids.indexOf(x)!==i); return {r,dup:[...new Set(d)]}; }")
    for wid, *_ in C:
        u = st['r'].get(wid)
        if u is None: bad.append(('設定ページ', f'{wid} のカードかアドレスが無い'))
        elif 'w=' not in u: bad.append(('設定ページ', f'{wid} のアドレスがおかしい：{u[-50:]}'))
        elif re.search(r'(key|apikey|room|rc)=', u): bad.append(('設定ページ', f'{wid} のアドレスにキーか合言葉らしきものが入っている'))
    if st['dup']: bad.append(('設定ページ', '同じ名前(id)が2つある：' + ','.join(st['dup'][:8])))
    for e in errs[:5]: bad.append(('設定ページ', 'エラー：' + e))
    await pg.close()

async def main():
    from playwright.async_api import async_playwright
    C = catalog(); want = sys.argv[1:]
    if len(C) < 30: print('NG：部品の一覧が読めない'); sys.exit(1)
    port = serve(); bad = []; sem = asyncio.Semaphore(6)
    async with async_playwright() as p:
        b = await p.chromium.launch(); cx = await b.new_context(viewport={'width': 900, 'height': 900})
        for h in ['ntfy.sh', 'ntfy.adminforge.de', 'ntfy.envs.net']:
            await cx.route('https://' + h + '/**', lambda r: asyncio.ensure_future(r.fulfill(status=200, body='')))
        await cx.route(re.compile(r'^wss?://'), lambda r: asyncio.ensure_future(r.abort()))
        L = [c for c in C if not want or c[0] in want]
        await asyncio.gather(*[one(cx, port, c[0], c[2], bad, sem) for c in L], *[one(cx, port, c[0], c[2], bad, sem, '&demo=1') for c in L])
        if not want: await setup(cx, port, C, bad)
        await b.close()
    for t, m in bad: print('NG', t, '：', m)
    print(f'部品 {len(L)} 個を点検 →', 'OK' if not bad else f'NG {len(bad)} 件：直してから公開すること'); sys.exit(1 if bad else 0)

asyncio.run(main())
