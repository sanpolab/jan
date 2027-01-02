/**
 * 海賊手配書 - サーバーなし版のつなぎ役 (cloud.js)
 * 1) もとの server.py がやっていた「/api/...」の仕事を、この端末の保存場所（localStorage）で代わりにやる
 * 2) TikTool（キー方式）でギフトを受け取り、TikFinity と同じ形に直してゲームへ渡す
 * 3) つなぎ先の設定の窓（スペースキー／画面をダブルクリックで開く）
 * キーはこの端末の保存場所にだけ置く。ファイル・アドレス・ログには出さない。
 */
(function () {
  "use strict";

  // ===========================================================================
  // 1. server.py の代わり（同じブラウザの中なら、管理画面と本番画面もつながる）
  // ===========================================================================
  const P = "tehai_srv_";
  const OBS_TIMEOUT_MS = 4500;
  const MAX_EVENTS = 200;

  const rd = (k, def) => {
    try {
      const raw = localStorage.getItem(P + k);
      return raw == null ? def : JSON.parse(raw);
    } catch (_e) { return def; }
  };
  const wr = (k, v) => {
    try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch (_e) { return false; }
  };
  const today = () => {
    const n = new Date();
    return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
  };
  const clone = (v) => (v == null ? null : JSON.parse(JSON.stringify(v)));

  function isMock(rec) {
    if (!rec || typeof rec !== "object") return false;
    const key = String(rec.userKey || "").trim().toLowerCase();
    const uid = String(rec.userId || "").trim().toLowerCase();
    const unq = String(rec.uniqueId || "").trim().toLowerCase();
    if (key.startsWith("manual:")) return false;
    return key.startsWith("uid:mock_") || key.startsWith("unq:mock_") || uid.startsWith("mock_") || unq.startsWith("mock_");
  }

  function sanitize(rec, rejectMock) {
    if (!rec || typeof rec !== "object") return null;
    if (rejectMock && isMock(rec)) return null;
    let bounty = Math.trunc(Number(rec.bounty) || 0);
    if (!(bounty > 0)) return null;
    const nickname = String(rec.nickname || "名無しの海賊").trim() || "名無しの海賊";
    return {
      userKey: String(rec.userKey || "manual:" + nickname).trim(),
      userId: String(rec.userId || "").trim(),
      uniqueId: String(rec.uniqueId || "").trim(),
      nickname: nickname,
      avatarUrl: String(rec.avatarUrl || "").trim(),
      avatarSeed: Math.max(1, Math.trunc(Number(rec.avatarSeed) || 1)),
      bounty: bounty,
      roundNumber: Math.max(1, Math.trunc(Number(rec.roundNumber) || 1)),
      achievedDate: String(rec.achievedDate || today()),
      updatedAtMs: Math.trunc(Number(rec.updatedAtMs) || Date.now())
    };
  }

  function pickHigher(ra, rb) {
    const a = sanitize(ra, false), b = sanitize(rb, false);
    if (!a) return b;
    if (!b) return a;
    if (b.bounty > a.bounty) return b;
    if (b.bounty === a.bounty && b.userKey === a.userKey) {
      const m = Object.assign({}, a);
      if (b.avatarUrl) m.avatarUrl = b.avatarUrl;
      if (b.nickname) m.nickname = b.nickname;
      return m;
    }
    return a;
  }

  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // 記録（歴代・本日の大海賊王）。もとの「サーバーを起動し直したら本日の表示をリセット」は、
  // サーバーがないので「日付が変わったら本日の表示をリセット（復元用のデータは残す）」に置きかえる。
  function loadRecords() {
    let r = rd("records", null);
    let changed = false;
    if (!r || typeof r !== "object") {
      r = { revision: 1, bootId: Math.random().toString(16).slice(2, 14), day: today(),
        allTimeGreatKing: null, allTimeGreatKingBackup: null, dailyGreatKingActive: null, dailyGreatKingRestorable: null };
      changed = true;
    }
    if (r.day !== today()) {
      r.dailyGreatKingRestorable = pickHigher(r.dailyGreatKingRestorable, r.dailyGreatKingActive);
      r.dailyGreatKingActive = null;
      r.day = today();
      r.revision = (Number(r.revision) || 1) + 1;
      changed = true;
    }
    if (changed) wr("records", r);
    return r;
  }

  function recordsSnapshot(r) {
    return {
      revision: r.revision,
      bootId: r.bootId,
      allTimeGreatKing: clone(r.allTimeGreatKing),
      allTimeGreatKingBackup: clone(r.allTimeGreatKingBackup),
      dailyGreatKingActive: clone(r.dailyGreatKingActive),
      dailyGreatKingRestorable: clone(r.dailyGreatKingRestorable)
    };
  }

  function mutateRecords(body) {
    const r = loadRecords();
    const action = String((body && body.action) || "auto_update").trim();
    let bump = false;

    if (action === "auto_update") {
      let stale = false;
      if (body.clientRevision != null && Number.isFinite(Number(body.clientRevision))) {
        stale = Math.trunc(Number(body.clientRevision)) < r.revision;
      }
      if (!stale) {
        const ca = sanitize(body.allTimeCandidate, true);
        if (ca) {
          const m = pickHigher(r.allTimeGreatKing, ca);
          if (!same(m, r.allTimeGreatKing)) {
            r.allTimeGreatKing = m;
            r.allTimeGreatKingBackup = pickHigher(r.allTimeGreatKingBackup, m);
            bump = true;
          }
        }
        const cd = sanitize(body.dailyCandidate, true);
        if (cd) {
          const m = pickHigher(r.dailyGreatKingActive, cd);
          if (!same(m, r.dailyGreatKingActive)) { r.dailyGreatKingActive = m; bump = true; }
          const m2 = pickHigher(r.dailyGreatKingRestorable, cd);
          if (!same(m2, r.dailyGreatKingRestorable)) { r.dailyGreatKingRestorable = m2; bump = true; }
        }
      }
    } else if (action === "set_all_time") {
      const rec = sanitize(body.record, false);
      if (rec) { r.allTimeGreatKing = rec; r.allTimeGreatKingBackup = rec; bump = true; }
    } else if (action === "restore_all_time") {
      if (r.allTimeGreatKingBackup) { r.allTimeGreatKing = clone(r.allTimeGreatKingBackup); bump = true; }
    } else if (action === "reset_all_time") {
      r.allTimeGreatKing = null;
      if (body.purgeBackup) r.allTimeGreatKingBackup = null;
      bump = true;
    } else if (action === "set_daily") {
      const rec = sanitize(body.record, false);
      if (rec) { r.dailyGreatKingActive = rec; r.dailyGreatKingRestorable = rec; bump = true; }
    } else if (action === "restore_daily") {
      if (r.dailyGreatKingRestorable) { r.dailyGreatKingActive = clone(r.dailyGreatKingRestorable); bump = true; }
    } else if (action === "clear_daily_active") {
      if (r.dailyGreatKingActive) r.dailyGreatKingRestorable = pickHigher(r.dailyGreatKingRestorable, r.dailyGreatKingActive);
      r.dailyGreatKingActive = null;
      bump = true;
    } else if (action === "purge_daily") {
      r.dailyGreatKingActive = null;
      r.dailyGreatKingRestorable = null;
      bump = true;
    }

    if (bump) {
      r.revision = (Number(r.revision) || 1) + 1;
      wr("records", r);
    }
    return recordsSnapshot(r);
  }

  function obsInfo(r) {
    const seen = Number(rd("obsSeen", 0)) || 0;
    const state = rd("obsState", null);
    if (state && typeof state === "object") {
      state.allTimeGreatKing = clone(r.allTimeGreatKing);
      state.greatPirateKing = clone(r.allTimeGreatKing);
      state.dailyGreatKing = clone(r.dailyGreatKingActive);
      state.recordsRevision = r.revision;
    }
    return { obsOnline: seen > 0 && Date.now() - seen <= OBS_TIMEOUT_MS, obsLastSeenMs: seen, obsState: state };
  }

  function handleApi(route, method, query, body) {
    const r = loadRecords();
    const ev = rd("events", { latestId: 0, list: [] });

    if (route === "/api/command" && method === "POST") {
      ev.latestId = (Number(ev.latestId) || 0) + 1;
      ev.list.push({ id: ev.latestId, command: body, ts: Date.now() });
      if (ev.list.length > MAX_EVENTS) ev.list = ev.list.slice(-MAX_EVENTS);
      wr("events", ev);
      return { ok: true, id: ev.latestId, bootId: r.bootId };
    }
    if (route === "/api/state" && method === "POST") {
      wr("obsState", body);
      wr("obsSeen", Date.now());
      return { ok: true, bootId: r.bootId, records: recordsSnapshot(r) };
    }
    if (route === "/api/records") {
      if (method === "POST") return { ok: true, bootId: r.bootId, records: mutateRecords(body || {}) };
      return { ok: true, bootId: r.bootId, records: recordsSnapshot(r) };
    }
    if (route === "/api/health") {
      return Object.assign({ ok: true, bootId: r.bootId, latestId: Number(ev.latestId) || 0, records: recordsSnapshot(r) }, obsInfo(r));
    }
    if (route === "/api/events") {
      const since = Math.trunc(Number(query.get("since")) || 0);
      return Object.assign({
        ok: true, bootId: r.bootId, latestId: Number(ev.latestId) || 0, records: recordsSnapshot(r),
        events: ev.list.filter((e) => e.id > since)
      }, obsInfo(r));
    }
    return null;
  }

  const realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (input, init) {
    try {
      const raw = typeof input === "string" ? input : (input && input.url) || "";
      const m = /(?:^|\/\/[^/]+)(\/api\/(?:health|records|events|state|command))(\?.*)?$/.exec(raw);
      if (m) {
        const method = String((init && init.method) || "GET").toUpperCase();
        let body = {};
        if (init && typeof init.body === "string") {
          try { const p = JSON.parse(init.body); if (p && typeof p === "object") body = p; } catch (_e) {}
        }
        const out = handleApi(m[1], method, new URLSearchParams((m[2] || "").slice(1)), body);
        const status = out ? 200 : 404;
        return Promise.resolve(new Response(JSON.stringify(out || { ok: false }), {
          status, headers: { "Content-Type": "application/json; charset=utf-8" }
        }));
      }
    } catch (_e) {}
    return realFetch(input, init);
  };

  // ===========================================================================
  // 2. つなぎ先：TikTool（キー方式）か TikFinity（このPC）。一度に片方だけ
  // ===========================================================================
  const IS_OBS = /[?&](obs=1|debug=0)(&|$)/.test(location.search) || /\/obs(\.html)?$/i.test(location.pathname);
  const LINK_KEY = IS_OBS ? "tehaiLink_obs" : "tehaiLink_page";
  const ls = (k, def) => { try { const v = localStorage.getItem(k); return v == null ? def : v; } catch (_e) { return def; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (_e) {} };
  const cloudLoad = (k) => {
    try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v && v.user && v.key ? { user: String(v.user), key: String(v.key) } : null; }
    catch (_e) { return null; }
  };

  let src = ls("tehaiSrc", "tiktool") === "tikfinity" ? "tikfinity" : "tiktool";
  // ほかのゲームで入れたユーザー名とキーがこの端末にあれば、そのまま引きつぐ
  let cloud = cloudLoad("tehaiCloud") ||
    ["btCloud", "kodoku_cloud", "mikuji.cloud.v13", "shore_cloud_kame", "abyss_cloud", "caldera_cloud", "cafe_cloud", "portrait_cloud", "shore_cloud"]
      .map(cloudLoad).find(Boolean) || { user: "", key: "" };
  let bridge = null;
  let ws = null;
  let why = "";
  let retryAt = 0;
  let lastEventAt = 0;
  const stat = { add: 0, dup: 0, bad: 0 };

  const hush = (t) => {
    let v = String(t == null ? "" : t);
    if (cloud.key) v = v.split(cloud.key).join("＊＊＊");
    return v.replace(/tk_[A-Za-z0-9]{6,}/g, "＊＊＊").slice(0, 90);
  };

  // 連投の二重カウント防止：同じ連投は「これまでの最大の個数」を覚え、増えた分だけ数える
  const seen = new Set();
  const streaks = new Map();
  const norm = (x) => {
    let t = String(x == null ? "" : x);
    try { t = t.normalize("NFKC"); } catch (_e) {}
    return t.toLowerCase().replace(/[\s\u3000_\-・.!！'’]/g, "");
  };
  function seenOnce(key) {
    if (seen.has(key)) return false;
    seen.add(key);
    if (seen.size > 5000) seen.delete(seen.values().next().value);
    return true;
  }
  function freshCount(id, d, giftKey, now) {
    let n = Math.floor(Number(d.repeatCount ?? d.repeat_count ?? d.comboCount ?? 1));
    if (!Number.isSafeInteger(n) || n < 1) n = 1;
    const type = d.giftType ?? (d.giftDetails && d.giftDetails.giftType) ?? (d.extendedGiftInfo && d.extendedGiftInfo.type);
    const streak = Number(type) === 1 || (type == null && "repeatEnd" in d);
    if (!streak) return n;
    const group = d.groupId ?? d.group_id;
    const loose = group == null;
    const key = id + "|" + giftKey + "|" + (loose ? "" : group);
    let st = streaks.get(key);
    const end = !!d.repeatEnd;
    if (st && loose) {
      if (st.end) { if (end && n === st.c && now - st.t < 1500) return 0; st = null; }
      else if (now - st.t > 12000) st = null;
      else if (n < st.c && now - st.t > 8000) st = null;
    }
    const before = st ? st.c : 0;
    const fresh = Math.max(0, n - before);
    streaks.delete(key);
    streaks.set(key, { c: Math.max(before, n), t: now, end: end || (st ? st.end && !loose : false) });
    if (streaks.size > 3000) streaks.delete(streaks.keys().next().value);
    for (const [k, v] of streaks) { if (now - v.t > 600000) streaks.delete(k); else break; }
    return fresh;
  }

  let serial = 0;
  // TikTool の通知を、ゲームが読める TikFinity の形に直して渡す
  function receive(m) {
    if (!bridge || !m || typeof m !== "object") return;
    let event = m.event;
    const d = m.data;
    if (!d || typeof d !== "object" || typeof event !== "string") return;
    const u = d.user && typeof d.user === "object" ? d.user : d;
    const userId = String(u.userId || "");
    const uniqueId = String(u.uniqueId || "");
    if (!userId && !uniqueId) return;
    const id = userId || uniqueId;
    const pic = u.profilePictureUrl ||
      (u.profilePicture && u.profilePicture.urls && u.profilePicture.urls[0]) ||
      (u.profilePicture && u.profilePicture.url && u.profilePicture.url[0]) ||
      u.avatarUrl || (typeof u.avatar === "string" ? u.avatar : "") ||
      (typeof u.profilePicture === "string" ? u.profilePicture : "");
    const base = {
      userId, uniqueId,
      nickname: String(u.nickname || uniqueId || id).slice(0, 30),
      profilePictureUrl: typeof pic === "string" ? pic : ""
    };
    const mid = d.msgId ?? d.messageId ?? d.msg_id;
    if (event === "social" && /follow/i.test(String(d.displayType || d.label || ""))) event = "follow";

    if (event === "follow" || event === "like") {
      if (mid != null && !seenOnce(event + ":" + mid)) { stat.dup++; return; }
      const data = Object.assign({ msgId: "tt" + (++serial) }, base);
      if (event === "like") {
        const n = Math.floor(Number(d.likeCount || 1));
        if (!Number.isFinite(n) || n < 1) return;
        data.likeCount = Math.min(n, 5000);
      }
      lastEventAt = Date.now(); stat.add++;
      bridge.ingest({ event, data });
      return;
    }

    if (event === "gift") {
      const gd = d.giftDetails || {};
      const ex = d.extendedGiftInfo || {};
      const gname = String(d.giftName ?? gd.giftName ?? ex.name ?? "");
      const gid = d.giftId ?? gd.id;
      if (!gname && gid == null) { stat.bad++; return; }
      const coins = d.diamondCount ?? gd.diamondCount ?? ex.diamond_count;
      if (mid != null && !seenOnce("gift:" + mid + "#" + (d.repeatCount ?? 1) + (d.repeatEnd ? "e" : ""))) { stat.dup++; return; }
      const n = freshCount(id, d, gid != null ? String(gid) : norm(gname), Date.now());
      if (n <= 0) { stat.dup++; return; }
      lastEventAt = Date.now(); stat.add++;
      // 連投の数えなおしはここで済ませたので、ゲームには「増えた分の個数」だけを1回の通知として渡す
      bridge.ingest({
        event: "gift",
        data: Object.assign({
          msgId: "tt" + (++serial),
          giftId: gid, giftName: gname, diamondCount: coins,
          giftType: 0, repeatCount: n, repeatEnd: true
        }, base)
      });
    }
  }

  function wanted() {
    return !!bridge && src === "tiktool" && bridge.isAuthoritative() && ls(LINK_KEY, "0") === "1";
  }

  function statusText() {
    if (src !== "tiktool") return null;
    if (ws && ws.readyState === 1) return "TikTool 接続中 (OK)";
    if (ws) return "TikTool 接続試行中...";
    if (!bridge || !bridge.isAuthoritative()) return "remote待機";
    if (ls(LINK_KEY, "0") !== "1") return "TikTool 未接続";
    return "TikTool 再接続待機" + why;
  }

  function start() {
    if (ws || !wanted()) return;
    if (!(cloud.user && cloud.key)) { why = "（ユーザー名とキーを入れてください）"; return; }
    const url = "wss://api.tik.tools?uniqueId=" + encodeURIComponent(String(cloud.user).replace(/^@/, "")) +
      "&apiKey=" + encodeURIComponent(cloud.key);
    let s;
    try { s = ws = new WebSocket(url); } catch (_e) { ws = null; retryAt = Date.now() + 15000; return; }
    s.onopen = () => { why = ""; if (bridge) bridge.log("TikTool に接続しました"); paint(); };
    s.onmessage = (e) => {
      let m;
      try { m = JSON.parse(e.data); } catch (_e) { stat.bad++; return; }
      try {
        if (m && (m.event === "error" || m.error)) {
          const x = m.data || m;
          why = "（" + hush((x.code != null ? x.code + " " : "") + (x.message || x.error || "")) + "）";
        }
        receive(m);
      } catch (_e) { stat.bad++; }
    };
    s.onclose = (e) => {
      if (ws !== s) return;
      ws = null;
      const r = String(e.reason || "").toLowerCase();
      why = /not currently live|not live|offline/.test(r) ? "（いまは配信していないようです）"
        : /expired|trial/.test(r) ? "（キーの期限が切れています）"
        : /limit|too many|concurrent/.test(r) ? "（同時につなげる数の上限です）"
        : /key|auth|forbidden|invalid/.test(r) ? "（キーがちがうようです）"
        : e.reason ? "（" + hush(e.reason) + "）" : why;
      const m = /retry after (\d+)\s*s/i.exec(String(e.reason || "") + " " + why);
      retryAt = Date.now() + (m ? Math.min(900, +m[1] + 3) * 1000 : /配信していない/.test(why) ? 60000 : 15000);
      paint();
    };
  }

  function stop() {
    const s = ws;
    ws = null;
    if (s) { try { s.onclose = null; s.close(); } catch (_e) {} }
  }

  // 1秒ごとに「つなぐべきか」を見て、合わせる（操作モードを切りかえた時もここで追いつく）
  function tick() {
    if (!bridge) return;
    if (ws && !wanted()) stop();
    if (!ws && wanted() && Date.now() >= retryAt) start();
    const t = statusText();
    if (t != null) bridge.setStatus(!!(ws && ws.readyState === 1), t);
    paint();
  }

  // ===========================================================================
  // 3. つなぎ先の設定の窓（配信の画面には出ない。スペースキー／ダブルクリックで開く）
  // ===========================================================================
  let dlg = null;
  function buildDialog() {
    dlg = document.createElement("dialog");
    dlg.id = "cloud-dialog";
    dlg.innerHTML =
      '<form method="dialog" class="cloud-box">' +
      '<h2>つなぎ先の設定</h2>' +
      '<label>つなぎ先<select id="cloud-src"><option value="tiktool">TikTool（キー方式）</option><option value="tikfinity">TikFinity（このPC）</option></select></label>' +
      '<div id="cloud-tt">' +
      '<label>TikTokのID（@なし）<input id="cloud-user" autocomplete="off" spellcheck="false"></label>' +
      '<label>TikToolのキー<input id="cloud-key" type="password" autocomplete="off" spellcheck="false"></label>' +
      '</div>' +
      '<p id="cloud-state" class="cloud-state"></p>' +
      '<div class="cloud-row"><button type="button" id="cloud-go">接続する</button><button type="submit">とじる</button></div>' +
      '<p class="cloud-note">キーはこの端末の中にだけ保存されます。<br>この窓は スペースキー か 画面のダブルクリック で開けます。</p>' +
      '</form>';
    document.body.appendChild(dlg);
    const q = (id) => dlg.querySelector("#" + id);
    q("cloud-src").value = src;
    q("cloud-user").value = cloud.user;
    q("cloud-key").value = cloud.key;
    const save = () => {
      src = q("cloud-src").value === "tikfinity" ? "tikfinity" : "tiktool";
      lsSet("tehaiSrc", src);
      cloud = { user: q("cloud-user").value.trim().replace(/^@/, ""), key: q("cloud-key").value.replace(/\s+/g, "") };
      lsSet("tehaiCloud", JSON.stringify(cloud));
      stop(); why = ""; retryAt = 0;
      if (bridge) bridge.reconnectTikFinity();
      paint();
    };
    q("cloud-src").onchange = q("cloud-user").onchange = q("cloud-key").onchange = save;
    q("cloud-go").onclick = () => {
      save();
      if (src === "tiktool") {
        lsSet(LINK_KEY, ws || ls(LINK_KEY, "0") === "1" ? "0" : "1");
        if (ls(LINK_KEY, "0") !== "1") stop();
        retryAt = 0;
        tick();
      }
    };
    for (const n of ["keydown", "keyup", "dblclick", "pointerdown"]) dlg.addEventListener(n, (e) => e.stopPropagation());
  }

  function paint() {
    if (!dlg || !dlg.open) return;
    const q = (id) => dlg.querySelector("#" + id);
    q("cloud-tt").hidden = src !== "tiktool";
    q("cloud-go").hidden = src !== "tiktool";
    const on = ls(LINK_KEY, "0") === "1";
    q("cloud-go").textContent = ws || on ? "切断する" : "接続する";
    let t;
    if (src === "tikfinity") t = "TikFinity（このPCのアプリ）から受け取ります。TikFinityを起動しておいてください。";
    else if (ws && ws.readyState === 1) t = "● つながっています（TikTool）";
    else if (ws) t = "○ つないでいます…";
    else if (on && bridge && !bridge.isAuthoritative()) t = "この画面は remote モードなので、本番画面のほうでつなぎます。";
    else if (on) t = "✕ つながっていません。つなぎ直し中" + why;
    else t = "未接続";
    q("cloud-state").textContent = t + (src === "tiktool" ? "\n受信 " + stat.add + "件 ／ 重複で除外 " + stat.dup + "件" : "");
  }

  function openDialog() {
    if (!dlg) buildDialog();
    if (!dlg.open) dlg.showModal();
    paint();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const typing = (e) => /^(input|textarea|select|button|a)$/i.test((e.target && e.target.tagName) || "");
    window.addEventListener("keydown", (e) => {
      if (e.code === "Space" && !typing(e) && !(dlg && dlg.open)) { e.preventDefault(); openDialog(); }
    });
    const stage = document.getElementById("stage-viewport");
    if (stage) stage.addEventListener("dblclick", openDialog);
    const btn = document.getElementById("btn-open-cloud");
    if (btn) btn.addEventListener("click", openDialog);
  });

  // ===========================================================================
  // 4. 自動更新：新しい版が公開されたら、ギフトが落ちついている時に読みこみ直す
  // ===========================================================================
  const VER_NOW = typeof VER === "string" ? VER : "";
  let pendingVer = "";
  if (/^https?:/.test(location.protocol) && VER_NOW && realFetch) {
    setInterval(() => {
      realFetch("ver.txt?" + Date.now(), { cache: "no-store" })
        .then((r) => (r.ok ? r.text() : ""))
        .then((t) => {
          t = t.trim();
          let done = "";
          try { done = sessionStorage.getItem("tehaiUpd") || ""; } catch (_e) {}
          if (/^\d{4}-\d{6}$/.test(t) && t !== VER_NOW && done !== t) pendingVer = t;
        })
        .catch(() => {});
    }, 45000);
    setInterval(() => {
      if (pendingVer && Date.now() - lastEventAt > 20000 && !(dlg && dlg.open)) {
        try { sessionStorage.setItem("tehaiUpd", pendingVer); } catch (_e) {}
        location.reload();
      }
    }, 1000);
  }

  window.PIRATE_CLOUD = {
    source: () => src,
    attach: (b) => { bridge = b; tick(); setInterval(tick, 1000); },
    open: openDialog
  };
})();
