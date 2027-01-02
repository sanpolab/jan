/**
 * 海賊手配書 - 完全統合版 (game.js ?v=18)
 * - 歴代大海賊王・本日の大海賊王の手動上書き巻き戻り防止（obsState逆流マージ廃止・server.pyリビジョン権威化）
 * - mock_ テストユーザー（麦わらのタロウ等）の大海賊王自動混入ブロック＆残存localStorage自動クレンジング
 * - 3大海賊王 同サイズ(186×236)横並び＆下部説明廃止・段階別豪華オーラ（歴代 ＞ 本日 ＞ 現ROUND）
 * - 七武海7枠の1列横並び化(140×174)・上部余白拡大(168px)＆左上ラウンドタイマー移設
 * - 数字フォント拡大＆高視認性ライニング数字・10,000ベリー以上の名前＆金額レインボー化
 * - 全ギフト1コイン=1B(ハートミー30B)・100いいね=1B・掲載者ベリー補填・./sounds/*.wav 専用SE統合
 */
(function () {
  "use strict";

  const CFG = window.GAME_CONFIG;
  if (!CFG) {
    console.error("[海賊手配書] config.js が読み込まれていません。");
    return;
  }

  const FX = window.PirateFX || null;
  if (FX && typeof FX.attachGameBridge === "function") {
    FX.attachGameBridge();
  }

  const BOOT_CACHE_BUSTER = Date.now();
  const NUM_FONT_FAMILY = '"Arial Black", "Segoe UI", "Helvetica Neue", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", Arial, sans-serif';

  const DEFAULT_TEMPLATE = {
    photoBox: { x: 0.086, y: 0.215, w: 0.844, h: 0.417 },
    nameArea: { centerX: 0.495, centerY: 0.761, maxWidthRatio: 0.82, fontHeightRatio: 0.104 },
    bountyArea: { centerX: 0.556, centerY: 0.865, maxWidthRatio: 0.74, fontHeightRatio: 0.132, numberSuffix: "" },
    showRankNumberBadge: false
  };

  function getPosterTemplate() {
    return Object.assign({}, DEFAULT_TEMPLATE, CFG.posterTemplate || {});
  }

  function getLuxuryThreshold() {
    const lx = CFG.luxury || {};
    const v = Number(lx.bountyThreshold);
    return Number.isFinite(v) ? v : 1000;
  }

  function getRainbowThreshold() {
    const lx = CFG.luxury || {};
    const v = Number(lx.rainbowBountyThreshold);
    return Number.isFinite(v) ? v : 10000;
  }

  function getRoundDurationMs() {
    const sec = Number(CFG.round && CFG.round.durationSec);
    return Math.max(10, Number.isFinite(sec) && sec > 0 ? sec : 3600) * 1000;
  }

  function clamp01(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return 0;
    return n < 0 ? 0 : (n > 1 ? 1 : n);
  }

  // =========================================================================
  // 1. モード判定・ユーティリティ・モック判定・DOM安全参照
  // =========================================================================
  function detectObsMode() {
    const pathname = window.location.pathname || "";
    if (/\/obs(\.html)?$/i.test(pathname)) return true;
    const params = new URLSearchParams(window.location.search || "");
    return params.get("obs") === "1" || params.get("debug") === "0";
  }

  const IS_OBS_MODE = detectObsMode();
  if (IS_OBS_MODE) {
    document.body.classList.add("obs-mode");
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function onEl(id, eventName, handler) {
    const el = byId(id);
    if (el && !el.hidden) {
      el.addEventListener(eventName, handler);
    }
  }

  function sleepMs(ms) {
    const wait = Math.max(0, Math.round(Number(ms) || 0));
    if (wait <= 0) return Promise.resolve();
    return new Promise((resolve) => setTimeout(resolve, wait));
  }

  function todayDateKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatBountyNumber(num) {
    return Math.max(0, Math.floor(Number(num) || 0)).toLocaleString("ja-JP");
  }

  function formatTimerMmSs(ms) {
    const totalSec = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    const mm = Math.floor(totalSec / 60);
    const ss = totalSec % 60;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  function normalizeGiftText(str) {
    return String(str || "").normalize("NFKC").trim().toLowerCase();
  }

  function seededIndex(seed, count) {
    if (count <= 1) return 0;
    let x = (Number(seed) >>> 0) || 123456789;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) % count;
  }

  /**
   * テスト用モックユーザー（mock_user_01＝麦わらのタロウ等）かどうかを判定
   * ※手動設定フォームから登録されたレコード（manual:...）は常に有効扱い
   */
  function isMockUserOrRecord(rec) {
    if (!rec || typeof rec !== "object") return false;
    const userKey = String(rec.userKey || "").trim().toLowerCase();
    if (userKey.startsWith("manual:")) return false;
    const userId = String(rec.userId || "").trim().toLowerCase();
    const uniqueId = String(rec.uniqueId || "").trim().toLowerCase();
    return (
      userKey.startsWith("uid:mock_") ||
      userKey.startsWith("unq:mock_") ||
      userId.startsWith("mock_") ||
      uniqueId.startsWith("mock_")
    );
  }

  function sanitizeKingRecord(rec, rejectMock = false) {
    if (!rec || typeof rec !== "object") return null;
    if (rejectMock && isMockUserOrRecord(rec)) return null;
    const bounty = Math.floor(Number(rec.bounty) || 0);
    if (bounty <= 0) return null;
    const nickname = String(rec.nickname || "名無しの海賊").trim() || "名無しの海賊";
    return {
      userKey: String(rec.userKey || `manual:${nickname}`),
      userId: String(rec.userId || ""),
      uniqueId: String(rec.uniqueId || ""),
      nickname,
      avatarUrl: String(rec.avatarUrl || ""),
      avatarSeed: Math.max(1, Math.floor(Number(rec.avatarSeed) || 1)),
      bounty,
      roundNumber: Math.max(1, Math.floor(Number(rec.roundNumber) || 1)),
      achievedDate: String(rec.achievedDate || todayDateKey()),
      updatedAtMs: Number(rec.updatedAtMs) || Date.now()
    };
  }

  function pickHigherKing(recA, recB, rejectMock = false) {
    const a = sanitizeKingRecord(recA, rejectMock);
    const b = sanitizeKingRecord(recB, rejectMock);
    if (!a) return b;
    if (!b) return a;
    if (b.bounty > a.bounty) return b;
    if (b.bounty === a.bounty && b.userKey === a.userKey) {
      return Object.assign({}, a, {
        nickname: b.nickname || a.nickname,
        avatarUrl: b.avatarUrl || a.avatarUrl
      });
    }
    return a;
  }

  // =========================================================================
  // 2. 5段（七武海1列7枠対応）・全24スロット座標テーブル生成
  // =========================================================================
  const RANKS_LIST = Array.isArray(CFG.ranks) ? CFG.ranks : [];
  const RANK_MAP = new Map();
  RANKS_LIST.forEach((r) => {
    if (r && r.id) RANK_MAP.set(r.id, r);
  });

  function getFallbackRookieRank() {
    return (
      RANK_MAP.get("rookie") ||
      RANKS_LIST.find((r) => r && r.id === "rookie") ||
      RANKS_LIST[RANKS_LIST.length - 1] || {
        id: "rookie",
        name: "ルーキー",
        tierOrder: 1,
        avatarColor: false,
        ornamentLevel: 1,
        accentColor: "#e2caa3",
        borderColor: "#8a6840",
        paperTint: "#e4d0a9"
      }
    );
  }

  function getPirateKingRank() {
    return RANK_MAP.get("pirate_king") || RANKS_LIST[0] || getFallbackRookieRank();
  }

  function buildSlotRects() {
    const slots = [];
    const stageW = (CFG.stage && CFG.stage.width) || 1080;
    const rows = (CFG.layout && CFG.layout.rows) || [];
    const fallbackRank = getFallbackRookieRank();

    rows.forEach((row) => {
      const totalW = row.cols * row.posterWidth + (row.cols - 1) * row.gapX;
      const startX = typeof row.left === "number"
        ? row.left
        : Math.round((stageW - totalW) / 2);
      const rankDef = RANK_MAP.get(row.rankId) || fallbackRank;
      for (let c = 0; c < row.cols; c++) {
        slots.push({
          slotIndex: slots.length,
          rowIndex: row.rowIndex,
          colIndex: c,
          rankId: rankDef.id,
          rankName: rankDef.name,
          tierOrder: rankDef.tierOrder,
          x: startX + c * (row.posterWidth + row.gapX),
          y: row.top,
          width: row.posterWidth,
          height: row.posterHeight
        });
      }
    });
    return slots;
  }

  const SLOT_RECTS = buildSlotRects();

  function getRankBySlotIndex(slotIndex) {
    const fallbackRank = getFallbackRookieRank();
    const slot = SLOT_RECTS[slotIndex];
    if (slot && RANK_MAP.has(slot.rankId)) {
      return RANK_MAP.get(slot.rankId);
    }
    let cursor = 0;
    for (let i = 0; i < RANKS_LIST.length; i++) {
      const r = RANKS_LIST[i];
      const cnt = Number(r && r.count) || 0;
      if (slotIndex < cursor + cnt) return r;
      cursor += cnt;
    }
    return fallbackRank;
  }

  // =========================================================================
  // 3. localStorage ＆ サーバーJSON永続レコード管理キー
  // =========================================================================
  const STORAGE_PREFIX = (CFG.tikfinity && CFG.tikfinity.storagePrefix) || "pirate_wanted_v1_";
  const STORAGE_KEYS = {
    syncMode: STORAGE_PREFIX + "sync_mode",
    boardState: STORAGE_PREFIX + "board_state",
    followedUsers: STORAGE_PREFIX + "followed_users",
    settings: STORAGE_PREFIX + "settings",
    lastDate: STORAGE_PREFIX + "last_date",
    greatKing: STORAGE_PREFIX + "great_pirate_king",
    greatKingBackup: STORAGE_PREFIX + "great_pirate_king_backup",
    dailyKingActive: STORAGE_PREFIX + "daily_pirate_king_active",
    dailyKingRestorable: STORAGE_PREFIX + "daily_pirate_king_restorable",
    recordsMeta: STORAGE_PREFIX + "records_meta",
    roundState: STORAGE_PREFIX + "round_state"
  };

  function safeReadJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (_e) {
      return fallback;
    }
  }

  function safeWriteJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_e) {}
  }

  function buildConfigAudioSignature() {
    const aud = CFG.audio || {};
    const stg = CFG.stage || {};
    return [
      Boolean(aud.enableBgVideoAudio),
      Number(aud.bgVideoVolume ?? 0.35),
      Number(stg.bgLoopCrossfadeSec ?? 1.4),
      Number(stg.bgLoopTrimEndSec ?? 0.0)
    ].join(":");
  }

  // =========================================================================
  // 4. WAV専用サウンドエンジン（内蔵合成SE完全廃止・./sounds/*.wav 排他再生）
  // =========================================================================
  class SoundEngine {
    constructor() {
      const aud = CFG.audio || {};
      this.ctx = null;
      this.unlocked = false;
      this.muted = Boolean(aud.mutedByDefault);
      this.masterVolume = Number(aud.masterVolume ?? 0.8);
      this.seVolume = Number(aud.seVolume ?? 0.85);
      this.bgmAudio = null;

      this.wavMap = {
        paste: "./sounds/paste.wav",
        rewrite: "./sounds/rewrite.wav",
        tear: "./sounds/tear.wav",
        slide: "./sounds/slide.wav",
        rankUp: "./sounds/rank_up.wav",
        rankDown: "./sounds/rank_down.wav"
      };

      this.wavStatus = new Map();
      this.preloadedAudios = new Map();
      this.decodedBuffers = new Map();
      this.optionalJingles = { rankUp: null, rankDown: null };
      this._preloadStarted = false;
      this._lastPlayAt = new Map();
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      this.unlocked = this.ctx.state === "running";
      return this.ctx;
    }

    preloadAllWavs() {
      if (this._preloadStarted) return;
      this._preloadStarted = true;

      const ver = 18;

      Object.entries(this.wavMap).forEach(([key, rawUrl]) => {
        const url = window.location.protocol === "file:" ? rawUrl : `${rawUrl}?v=${ver}`;
        this.wavStatus.set(key, "loading");

        const audio = new Audio();
        audio.preload = "auto";
        audio.addEventListener("canplaythrough", () => {
          this.preloadedAudios.set(key, audio);
          this.wavStatus.set(key, "ready");
        }, { once: true });
        audio.addEventListener("error", () => {
          this.preloadedAudios.delete(key);
          if (!this.decodedBuffers.has(key)) {
            this.wavStatus.set(key, "missing");
          }
        }, { once: true });
        audio.src = url;
        audio.load();

        if (window.location.protocol !== "file:" && typeof fetch === "function") {
          fetch(url, { cache: "no-store" })
            .then((r) => {
              if (!r.ok) throw new Error(`HTTP ${r.status}`);
              return r.arrayBuffer();
            })
            .then((buf) => {
              const ctx = this.ensureContext();
              if (!ctx || typeof ctx.decodeAudioData !== "function") {
                this.wavStatus.set(key, "ready");
                return null;
              }
              return ctx.decodeAudioData(buf.slice(0));
            })
            .then((decoded) => {
              if (decoded) {
                this.decodedBuffers.set(key, decoded);
                this.wavStatus.set(key, "ready");
              }
            })
            .catch(() => {
              if (!this.preloadedAudios.has(key)) {
                this.wavStatus.set(key, "missing");
              }
            });
        }
      });
    }

    unlock() {
      this.preloadAllWavs();
      const ctx = this.ensureContext();
      if (ctx) this.unlocked = true;
      this.tryStartOptionalBgm();
      return this.unlocked;
    }

    async probeOptionalJingles() {
      if (window.location.protocol === "file:") return;
      const aud = (CFG.assets && CFG.assets.audio) || {};
      await Promise.all([
        this._probeAudioFile("rankUp", aud.jingleRankUp),
        this._probeAudioFile("rankDown", aud.jingleRankDown)
      ]);
    }

    async _probeAudioFile(key, url) {
      if (!url) return;
      try {
        const res = await fetch(url, { method: "HEAD", cache: "no-store" });
        if (res.ok || res.status === 206) {
          this.optionalJingles[key] = url;
        }
      } catch (_e) {
        this.optionalJingles[key] = null;
      }
    }

    tryStartOptionalBgm() {
      const aud = CFG.audio || {};
      if (!aud.enableOptionalBgmFile || this.bgmAudio || !(CFG.assets && CFG.assets.audio && CFG.assets.audio.bgmMain)) {
        return;
      }
      try {
        const audio = new Audio(CFG.assets.audio.bgmMain);
        audio.loop = true;
        this.bgmAudio = audio;
        this.syncOptionalBgmVolume();
        audio.play().catch(() => {});
      } catch (_e) {
        this.bgmAudio = null;
      }
    }

    syncOptionalBgmVolume() {
      if (!this.bgmAudio) return;
      const localOk = typeof shouldPlayLocalEffects === "function" ? shouldPlayLocalEffects() : true;
      this.bgmAudio.volume = (this.muted || !localOk)
        ? 0
        : clamp01(this.masterVolume * ((CFG.audio && CFG.audio.bgmVolume) ?? 0.3));
    }

    effectiveGain(forceLocal = false) {
      if (this.muted) return 0;
      if (!forceLocal) {
        const localOk = typeof shouldPlayLocalEffects === "function" ? shouldPlayLocalEffects() : true;
        if (!localOk) return 0;
      }
      return clamp01(this.masterVolume * this.seVolume);
    }

    playSe(type, forceLocal = false) {
      const vol = this.effectiveGain(Boolean(forceLocal));
      if (vol <= 0.001) return;

      const now = performance.now();
      const prev = this._lastPlayAt.get(type) || 0;
      if (now - prev < 45) return;
      this._lastPlayAt.set(type, now);

      if ((type === "rankUp" || type === "rankDown") && this.optionalJingles[type]) {
        try {
          const jingle = new Audio(this.optionalJingles[type]);
          jingle.volume = vol;
          jingle.play().catch(() => {});
          return;
        } catch (_e) {
          return;
        }
      }

      const buf = this.decodedBuffers.get(type);
      const ctx = this.ctx;
      if (buf && ctx && ctx.state === "running") {
        try {
          const src = ctx.createBufferSource();
          const gain = ctx.createGain();
          src.buffer = buf;
          gain.gain.value = vol;
          src.connect(gain).connect(ctx.destination);
          src.start(0);
          return;
        } catch (_e) {
          return;
        }
      }

      const baseAudio = this.preloadedAudios.get(type);
      if (baseAudio && baseAudio.readyState >= 2) {
        try {
          const clone = baseAudio.cloneNode(true);
          clone.volume = vol;
          clone.play().catch(() => {});
          return;
        } catch (_e) {
          return;
        }
      }

      const status = this.wavStatus.get(type) || "not_loaded";
      console.warn(`[SoundEngine] WAV未再生 (${type}): status=${status}, path=${this.wavMap[type]}`);
    }
  }

  const sound = new SoundEngine();

  // =========================================================================
  // 5. アセットローダー＆背景動画2系統クロスフェード（映像＋音量）
  // =========================================================================
  const loadedImages = {
    bgPirateShip: null,
    posterPaperBase: null,
    defaultAvatar: null,
    framePirateKing: null,
    frameYonko: null,
    frameShichibukai: null,
    frameRookie: null,
    framePirateKingProcessed: null,
    frameYonkoProcessed: null,
    frameShichibukaiProcessed: null,
    frameRookieProcessed: null
  };

  const loadedImageFiles = {
    bgPirateShip: null,
    posterPaperBase: null,
    defaultAvatar: null,
    framePirateKing: null,
    frameYonko: null,
    frameShichibukai: null,
    frameRookie: null
  };

  const FRAME_KEY_MAP = {
    framePirateKing: "framePirateKingProcessed",
    frameYonko: "frameYonkoProcessed",
    frameShichibukai: "frameShichibukaiProcessed",
    frameRookie: "frameRookieProcessed"
  };

  const avatarCache = new Map();

  function buildImageFallbackCandidates(src) {
    if (!src) return [];
    const base = src.replace(/\.(png|jpe?g|webp|jfif)$/i, "");
    return Array.from(new Set([
      src,
      `${base}.png`,
      `${base}.jpg`,
      `${base}.jpeg`,
      `${base}.webp`,
      `${base}.jfif`,
      `${base}.png.jpg`,
      `${base}.png.jpeg`,
      `${base}.png.webp`,
      `${base}.jpg.png`
    ]));
  }

  function withCacheBuster(url) {
    if (!url || window.location.protocol === "file:") return url;
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}cb=${BOOT_CACHE_BUSTER}`;
  }

  class BgVideoCrossfadeLooper {
    constructor() {
      this.stackEl = null;
      this.vidA = null;
      this.vidB = null;
      this.active = null;
      this.standby = null;

      this.ready = false;
      this.failed = false;

      this.crossfadeSec = Number((CFG.stage && CFG.stage.bgLoopCrossfadeSec) ?? 1.4);
      this.trimEndSec = Number((CFG.stage && CFG.stage.bgLoopTrimEndSec) ?? 0.0);

      this.audioEnabled = Boolean(CFG.audio && CFG.audio.enableBgVideoAudio);
      this.baseVolume = Number((CFG.audio && CFG.audio.bgVideoVolume) ?? 0.35);
      this.audioBlockedByPolicy = false;

      this.isCrossfading = false;
      this.fadeWaitStartMs = 0;
      this.fadeStartMs = 0;
      this.activeFadeDurMs = 1400;
      this.lastFadeT = 0;
    }

    effectiveMaxVolume() {
      if (!this.audioEnabled || sound.muted || !shouldPlayLocalEffects()) return 0;
      return clamp01(sound.masterVolume * this.baseVolume);
    }

    shouldOutputAudio() {
      return this.effectiveMaxVolume() > 0.0005;
    }

    getAudioDiagnosticLabel() {
      if (!this.audioEnabled) return "音OFF";
      if (!shouldPlayLocalEffects()) return "remote消音";
      if (sound.muted || this.effectiveMaxVolume() <= 0.0005) return "ミュート中";
      if (this.audioBlockedByPolicy) return "要アンロック";
      return `音ON(${Math.round(this.baseVolume * 100)}%)`;
    }

    _safePlay(videoEl, desiredVol) {
      if (!videoEl) return;
      const wantAudio = this.shouldOutputAudio() && !this.audioBlockedByPolicy;
      if (wantAudio) {
        const v = clamp01(desiredVol);
        videoEl.volume = v;
        videoEl.muted = v <= 0.0005;
      } else {
        videoEl.volume = 0;
        videoEl.muted = true;
      }

      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (!videoEl.muted) this.audioBlockedByPolicy = true;
          videoEl.muted = true;
          videoEl.volume = 0;
          if (this.standby && this.standby !== videoEl) {
            this.standby.muted = true;
            this.standby.volume = 0;
          }
          videoEl.play().catch(() => {});
          updateImageAssetDiagnosticUI();
        });
      }
    }

    applyAudioMix(fadeT) {
      if (!this.active) return;
      const maxVol = this.effectiveMaxVolume();
      if (maxVol <= 0.0005 || this.audioBlockedByPolicy) {
        this.active.volume = 0;
        this.active.muted = true;
        if (this.standby) {
          this.standby.volume = 0;
          this.standby.muted = true;
        }
        return;
      }

      if (this.isCrossfading && this.standby) {
        const clampedT = clamp01(fadeT);
        const angle = clampedT * Math.PI * 0.5;
        const outVol = clamp01(Math.cos(angle) * maxVol);
        const inVol = clamp01(Math.sin(angle) * maxVol);

        const wasActiveMuted = this.active.muted;
        this.active.volume = outVol;
        this.active.muted = outVol <= 0.0005;
        if (wasActiveMuted && !this.active.muted && this.active.paused) {
          this._safePlay(this.active, outVol);
        }

        const wasStandbyMuted = this.standby.muted;
        this.standby.volume = inVol;
        this.standby.muted = inVol <= 0.0005;
        if (wasStandbyMuted && !this.standby.muted && this.standby.paused) {
          this._safePlay(this.standby, inVol);
        }
      } else {
        const wasActiveMuted = this.active.muted;
        this.active.volume = maxVol;
        this.active.muted = false;
        if (wasActiveMuted && this.active.paused) {
          this._safePlay(this.active, maxVol);
        }
        if (this.standby) {
          this.standby.volume = 0;
          this.standby.muted = true;
        }
      }
    }

    unlockAudio() {
      this.audioBlockedByPolicy = false;
      this.applyAudioMix(this.isCrossfading ? this.lastFadeT : 0);
      this.ensurePlaying();
      updateImageAssetDiagnosticUI();
    }

    init(rawSrc) {
      this.stackEl = byId("bg-video-stack");
      this.vidA = byId("bg-video");
      this.vidB = byId("bg-video-sub");
      if (!this.vidA || !rawSrc) return;

      const stageW = `${CFG.stage.width}px`;
      const stageH = `${CFG.stage.height}px`;

      [this.vidA, this.vidB].forEach((v) => {
        if (!v) return;
        v.muted = true;
        v.volume = 0;
        v.playsInline = true;
        v.loop = false;
        v.preload = "auto";
        v.style.position = "absolute";
        v.style.top = "0";
        v.style.left = "0";
        v.style.width = stageW;
        v.style.height = stageH;
        v.style.objectFit = "cover";
        v.style.pointerEvents = "none";
      });

      this.active = this.vidA;
      this.standby = this.vidB || null;

      this.active.style.zIndex = "1";
      this.active.style.opacity = "1";
      if (this.standby) {
        this.standby.style.zIndex = "2";
        this.standby.style.opacity = "0";
      }
      if (this.stackEl) this.stackEl.hidden = true;

      const finalSrc = withCacheBuster(rawSrc);

      this.vidA.addEventListener("canplay", () => {
        if (this.failed || this.ready) return;
        this.ready = true;
        if (this.stackEl) this.stackEl.hidden = false;
        this.vidA.hidden = false;
        if (this.vidB) this.vidB.hidden = false;
        this._safePlay(this.active, this.effectiveMaxVolume());
        updateImageAssetDiagnosticUI();
      });

      this.vidA.addEventListener("error", () => {
        this.failed = true;
        this.ready = false;
        if (this.stackEl) this.stackEl.hidden = true;
        this.vidA.hidden = true;
        if (this.vidB) this.vidB.hidden = true;
        updateImageAssetDiagnosticUI();
      });

      if (this.vidB) {
        this.vidB.addEventListener("loadeddata", () => {
          if (this.standby === this.vidB && !this.isCrossfading) {
            this.vidB.pause();
            this.vidB.volume = 0;
            this.vidB.muted = true;
            try { this.vidB.currentTime = 0; } catch (_e) {}
          }
        }, { once: true });

        this.vidB.addEventListener("error", () => {
          this.standby = null;
        });
      }

      this.vidA.src = finalSrc;
      this.vidA.load();
      if (this.vidB) {
        this.vidB.src = finalSrc;
        this.vidB.load();
      }
    }

    setParams(crossfadeSec, trimEndSec) {
      if (typeof crossfadeSec === "number" && !Number.isNaN(crossfadeSec)) {
        this.crossfadeSec = Math.max(0, Math.min(2.5, crossfadeSec));
      }
      if (typeof trimEndSec === "number" && !Number.isNaN(trimEndSec)) {
        this.trimEndSec = Math.max(0, Math.min(3.0, trimEndSec));
      }
      updateImageAssetDiagnosticUI();
    }

    setAudioConfig(enabled, baseVol) {
      if (typeof enabled === "boolean") this.audioEnabled = enabled;
      if (typeof baseVol === "number" && !Number.isNaN(baseVol)) this.baseVolume = clamp01(baseVol);
      this.applyAudioMix(this.isCrossfading ? this.lastFadeT : 0);
      updateImageAssetDiagnosticUI();
    }

    isShowingVideo() {
      return Boolean(this.ready && !this.failed && this.active && this.active.readyState >= 2);
    }

    ensurePlaying() {
      if (!this.ready || this.failed || !this.active) return;
      if (this.active.paused && !this.active.ended) {
        this._safePlay(this.active, this.effectiveMaxVolume());
      }
      if (this.isCrossfading && this.standby && this.standby.paused && !this.standby.ended) {
        const inVol = Math.sin(clamp01(this.lastFadeT) * Math.PI * 0.5) * this.effectiveMaxVolume();
        this._safePlay(this.standby, inVol);
      }
    }

    tick(nowPerfMs) {
      if (!this.ready || this.failed || !this.active) return;

      const rawDur = this.active.duration;
      if (!Number.isFinite(rawDur) || rawDur <= 0.8) {
        this.applyAudioMix(0);
        if (this.active.ended) {
          try { this.active.currentTime = 0; } catch (_e) {}
          this._safePlay(this.active, this.effectiveMaxVolume());
        }
        return;
      }

      const maxAllowedTrim = Math.max(0, rawDur - 1.2);
      const safeTrim = Math.min(Math.max(0, this.trimEndSec), maxAllowedTrim);
      const effectiveEnd = rawDur - safeTrim;

      if (!this.standby || this.crossfadeSec <= 0.04) {
        if (this.isCrossfading && this.standby) {
          this.standby.pause();
          this.standby.style.opacity = "0";
          this.standby.volume = 0;
          this.standby.muted = true;
          this.isCrossfading = false;
          this.lastFadeT = 0;
        }
        this.applyAudioMix(0);
        if (this.active.currentTime >= effectiveEnd - 0.03 || this.active.ended) {
          try { this.active.currentTime = 0; } catch (_e) {}
          this._safePlay(this.active, this.effectiveMaxVolume());
        }
        return;
      }

      const effFadeSec = Math.max(0.15, Math.min(this.crossfadeSec, effectiveEnd * 0.44));
      const triggerTime = effectiveEnd - effFadeSec;

      if (!this.isCrossfading) {
        this.applyAudioMix(0);
        if (this.active.currentTime >= triggerTime || this.active.ended) {
          this.isCrossfading = true;
          this.activeFadeDurMs = Math.round(effFadeSec * 1000);
          this.fadeWaitStartMs = nowPerfMs;
          this.fadeStartMs = 0;
          this.lastFadeT = 0;

          this.active.style.zIndex = "1";
          this.active.style.opacity = "1";
          this.standby.style.zIndex = "2";
          this.standby.style.opacity = "0";

          if (this.standby.currentTime > 0.08) {
            try { this.standby.currentTime = 0; } catch (_e) {}
          }
          this._safePlay(this.standby, 0);
        }
        return;
      }

      if (this.fadeStartMs === 0) {
        const standbyAdvancing = this.standby.readyState >= 2 && !this.standby.seeking && !this.standby.paused;
        if (standbyAdvancing || (nowPerfMs - this.fadeWaitStartMs) > 140) {
          this.fadeStartMs = nowPerfMs;
        } else {
          return;
        }
      }

      const rawT = (nowPerfMs - this.fadeStartMs) / Math.max(120, this.activeFadeDurMs);
      const t = clamp01(rawT);
      this.lastFadeT = t;

      const smoothAlpha = t * t * (3 - 2 * t);
      this.standby.style.opacity = smoothAlpha.toFixed(3);
      this.applyAudioMix(t);

      if (t >= 1) {
        const prevActive = this.active;
        const nextActive = this.standby;

        nextActive.style.opacity = "1";
        nextActive.style.zIndex = "1";

        prevActive.volume = 0;
        prevActive.muted = true;
        prevActive.pause();
        prevActive.style.opacity = "0";
        prevActive.style.zIndex = "2";
        try { prevActive.currentTime = 0; } catch (_e) {}

        this.active = nextActive;
        this.standby = prevActive;
        this.isCrossfading = false;
        this.fadeStartMs = 0;
        this.lastFadeT = 0;
        this.applyAudioMix(0);
      }
    }
  }

  const bgLooper = new BgVideoCrossfadeLooper();

  function prepareBlackKeyedFrameCanvas(img) {
    if (FX && FX.posterArt && typeof FX.posterArt.prepareBlackKeyedAsset === "function") {
      return FX.posterArt.prepareBlackKeyedAsset(img, false);
    }
    return { source: img, isAlphaKeyed: false };
  }

  function getCustomProcessedFrameForRank(rank) {
    if (!rank || !rank.id) return null;
    if (rank.id === "pirate_king" && loadedImages.framePirateKingProcessed) return loadedImages.framePirateKingProcessed;
    if (rank.id === "yonko" && loadedImages.frameYonkoProcessed) return loadedImages.frameYonkoProcessed;
    if (rank.id === "shichibukai" && loadedImages.frameShichibukaiProcessed) return loadedImages.frameShichibukaiProcessed;
    if (rank.id === "rookie" && loadedImages.frameRookieProcessed) return loadedImages.frameRookieProcessed;
    if (FX && typeof FX.getProcessedFrameForRank === "function") {
      return FX.getProcessedFrameForRank(rank.id);
    }
    return null;
  }

  function updateImageAssetDiagnosticUI() {
    if (IS_OBS_MODE) return;
    const el = byId("image-asset-status");
    if (!el) return;

    const fmt = (label, key) => {
      const fname = loadedImageFiles[key];
      return fname ? `${label}[OK: ${fname}]` : `${label}[未検出]`;
    };

    const bgVidLabel = bgLooper.ready
      ? `背景MP4[OK: CF${bgLooper.crossfadeSec.toFixed(2)}s / ${bgLooper.getAudioDiagnosticLabel()}]`
      : "背景MP4[未配置→静止画]";

    const extraFrames = [];
    if (loadedImageFiles.frameYonko) extraFrames.push("四皇画");
    if (loadedImageFiles.frameShichibukai) extraFrames.push("七武海画");
    if (loadedImageFiles.frameRookie) extraFrames.push("ルーキー画");
    const extraFrameLabel = extraFrames.length > 0
      ? `他称号枠[画像:${extraFrames.join("+")}]`
      : "他称号枠[内蔵豪華レリーフON]";

    el.textContent = [
      "素材読込:",
      bgVidLabel,
      fmt("背景画", "bgPirateShip"),
      fmt("手配書台紙", "posterPaperBase"),
      fmt("初期アイコン", "defaultAvatar"),
      fmt("海賊王枠", "framePirateKing"),
      extraFrameLabel
    ].join(" ");
  }

  function preloadOptionalImage(key, src) {
    const candidates = buildImageFallbackCandidates(src);
    const processedKey = FRAME_KEY_MAP[key] || null;
    if (candidates.length === 0) return;

    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        loadedImages[key] = null;
        loadedImageFiles[key] = null;
        if (processedKey) loadedImages[processedKey] = null;
        updateImageAssetDiagnosticUI();
        return;
      }
      const rawCandidate = candidates[idx++];
      const img = new Image();
      img.referrerPolicy = "no-referrer";
      img.onload = () => {
        loadedImages[key] = img;
        loadedImageFiles[key] = rawCandidate.split("/").pop();
        if (processedKey) {
          loadedImages[processedKey] = prepareBlackKeyedFrameCanvas(img);
        }
        updateImageAssetDiagnosticUI();
        reportStateIfObs(true);
      };
      img.onerror = tryNext;
      img.src = withCacheBuster(rawCandidate);
    };
    tryNext();
  }

  function setupOptionalBackgroundVideo() {
    const src = CFG.assets && CFG.assets.videos && CFG.assets.videos.bgPirateShip;
    if (!src) return;
    bgLooper.init(src);
  }

  function getOrLoadAvatarImage(url) {
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl) return null;
    const cached = avatarCache.get(cleanUrl);
    if (cached) return cached.status === "ok" ? cached.img : null;

    const record = { status: "loading", img: null };
    avatarCache.set(cleanUrl, record);

    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.crossOrigin = "anonymous";
    img.onload = () => {
      record.status = "ok";
      record.img = img;
    };
    img.onerror = () => {
      record.status = "error";
      record.img = null;
    };
    img.src = cleanUrl;
    return null;
  }

  // =========================================================================
  // 6. ゲーム状態・ラウンドタイマー・歴代大海賊王＆本日の大海賊王レコード管理
  // =========================================================================
  const defaultLuma = (CFG.effects && CFG.effects.videoLumaKey) || {};

  const appState = {
    syncMode: safeReadJson(STORAGE_KEYS.syncMode, CFG.sync.defaultMode) || "remote",
    serverOnline: false,
    serverBootId: null,
    lastEventId: 0,
    isPolling: false,
    obsOnline: false,
    obsLastSeenMs: 0,

    wsConnected: false,
    wsStatusText: "待機中",

    blockRefollow: Boolean(CFG.tikfinity.blockRefollow),
    giftTriggerMode: CFG.tikfinity.giftTriggerMode || "every_count",
    forcedEvictSlot: "random",

    enableBgVideoAudio: Boolean(CFG.audio && CFG.audio.enableBgVideoAudio),
    bgVideoVolume: Number((CFG.audio && CFG.audio.bgVideoVolume) ?? 0.35),
    bgCrossfadeSec: Number((CFG.stage && CFG.stage.bgLoopCrossfadeSec) ?? 1.4),
    bgTrimEndSec: Number((CFG.stage && CFG.stage.bgLoopTrimEndSec) ?? 0.0),

    lumaThreshold: typeof defaultLuma.threshold === "number" ? defaultLuma.threshold : 0.11,
    lumaSoftness: typeof defaultLuma.softness === "number" ? defaultLuma.softness : 0.16,

    roundNumber: 1,
    roundRemainingMs: getRoundDurationMs(),
    roundPaused: false,
    roundEndingInProgress: false,

    // サーバー権威（data/pirate_records.json）管理レコード
    recordsRevision: 0,
    recordsBootId: null,
    greatPirateKing: null,            // 左：歴代大海賊王（永続保持・モック自動混入除外）
    greatPirateKingBackup: null,      // 歴代大海賊王 バックアップ
    dailyGreatKing: null,             // 右：本日の大海賊王（ラウンド跨ぎ保持・再起動時画面リセット）
    dailyGreatKingRestorable: null,   // 本日の大海賊王 復元待機データ（手動完全リセットまで保持）

    posters: [],
    bountyOrderSeq: 1,
    followedUsers: new Set(),
    logs: [],

    slotHighlights: new Map(),
    rewriteWipes: new Map(),
    hiddenBeforeFly: new Map()
  };

  let lastRoundTickPerfMs = performance.now();
  let lastRoundPersistPerfMs = 0;
  let lastAllTimeBurstBounty = 0;
  let lastDailyBurstBounty = 0;
  let lastCompensateListSig = "";

  const controlGuardUntil = new Map();
  function markControlEdited(key) {
    controlGuardUntil.set(key, performance.now() + (CFG.sync.controlEditGuardMs || 600));
  }
  function isControlGuarded(key) {
    return (controlGuardUntil.get(key) || 0) > performance.now();
  }

  const seenMsgIds = new Set();
  function checkAndRecordMsgId(dedupeKey) {
    if (!dedupeKey) return false;
    if (seenMsgIds.has(dedupeKey)) return true;
    seenMsgIds.add(dedupeKey);
    const limit = CFG.tikfinity.msgIdCacheLimit || 500;
    while (seenMsgIds.size > limit) {
      const oldest = seenMsgIds.values().next().value;
      seenMsgIds.delete(oldest);
    }
    return false;
  }

  const comboTracker = new Map();
  function cleanupComboTracker() {
    const now = Date.now();
    const ttl = CFG.tikfinity.comboTrackerTtlMs || 180000;
    for (const [k, v] of comboTracker.entries()) {
      if (now - v.updatedAt > ttl) comboTracker.delete(k);
    }
    const maxEntries = CFG.tikfinity.comboTrackerMaxEntries || 300;
    while (comboTracker.size > maxEntries) {
      const oldestKey = comboTracker.keys().next().value;
      comboTracker.delete(oldestKey);
    }
  }

  function addLog(text, level = "info") {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    appState.logs.unshift({
      time: `${hh}:${mm}:${ss}`,
      text: String(text),
      level
    });
    if (appState.logs.length > 60) appState.logs.length = 60;
    renderAdminLogs();
  }

  function saveKingRecordsToLocal() {
    safeWriteJson(STORAGE_KEYS.greatKing, appState.greatPirateKing);
    safeWriteJson(STORAGE_KEYS.greatKingBackup, appState.greatPirateKingBackup);
    safeWriteJson(STORAGE_KEYS.dailyKingActive, appState.dailyGreatKing);
    safeWriteJson(STORAGE_KEYS.dailyKingRestorable, appState.dailyGreatKingRestorable);
    safeWriteJson(STORAGE_KEYS.recordsMeta, {
      revision: appState.recordsRevision,
      bootId: appState.recordsBootId
    });
  }

  function saveRoundState() {
    safeWriteJson(STORAGE_KEYS.roundState, {
      roundNumber: appState.roundNumber,
      roundRemainingMs: Math.max(0, Math.round(appState.roundRemainingMs)),
      roundPaused: Boolean(appState.roundPaused),
      savedAtEpochMs: Date.now()
    });
  }

  /**
   * サーバー（data/pirate_records.json）から返却された確定スナップショットを反映
   * 古いスナップショットによる巻き戻りを防ぎ、モック混入記録も除外します。
   */
  function applyServerRecordsSnapshot(recSnap, forceAccept = false) {
    if (!recSnap || typeof recSnap !== "object") return;
    const rev = Number(recSnap.revision || 0);
    const boot = recSnap.bootId || null;

    if (!forceAccept && boot && appState.recordsBootId && boot === appState.recordsBootId) {
      if (rev < appState.recordsRevision) return;
      if (rev === appState.recordsRevision) return;
    }

    appState.recordsRevision = rev;
    if (boot) appState.recordsBootId = boot;

    appState.greatPirateKing = sanitizeKingRecord(recSnap.allTimeGreatKing, true);
    appState.greatPirateKingBackup = sanitizeKingRecord(recSnap.allTimeGreatKingBackup, true);
    appState.dailyGreatKing = sanitizeKingRecord(recSnap.dailyGreatKingActive, true);
    appState.dailyGreatKingRestorable = sanitizeKingRecord(recSnap.dailyGreatKingRestorable, true);

    lastAllTimeBurstBounty = appState.greatPirateKing ? appState.greatPirateKing.bounty : 0;
    lastDailyBurstBounty = appState.dailyGreatKing ? appState.dailyGreatKing.bounty : 0;

    saveKingRecordsToLocal();
    updateRoundStatusUI();
  }

  async function syncAutoRecordsToServer(allTimeCandidate, dailyCandidate, clientRevision) {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "auto_update",
          clientRevision: Number(clientRevision || appState.recordsRevision || 0),
          allTimeCandidate: allTimeCandidate || null,
          dailyCandidate: dailyCandidate || null
        }),
        cache: "no-store"
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.records) {
          // サーバー側のリビジョン判定結果を強制同期（古いclientRevisionで拒否された場合も即座にサーバー確定値へ整合）
          applyServerRecordsSnapshot(data.records, true);
        }
      }
    } catch (_e) {}
  }

  async function requestRecordsMutation(action, extraPayload = {}) {
    const body = Object.assign({ action }, extraPayload);

    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("/api/records", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          cache: "no-store"
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.records) {
            appState.serverOnline = true;
            applyServerRecordsSnapshot(data.records, true);
            await dispatchControlAction({
              type: "records_updated",
              records: data.records
            });
            return true;
          }
        }
      } catch (_e) {}
    }

    // サーバー未接続時のローカルフォールバック操作
    appState.recordsRevision += 1;
    if (action === "set_all_time") {
      const rec = sanitizeKingRecord(extraPayload.record, false);
      if (rec) {
        appState.greatPirateKing = rec;
        appState.greatPirateKingBackup = rec;
      }
    } else if (action === "restore_all_time") {
      if (appState.greatPirateKingBackup) {
        appState.greatPirateKing = Object.assign({}, appState.greatPirateKingBackup);
      }
    } else if (action === "reset_all_time") {
      appState.greatPirateKing = null;
      if (extraPayload.purgeBackup) appState.greatPirateKingBackup = null;
    } else if (action === "set_daily") {
      const rec = sanitizeKingRecord(extraPayload.record, false);
      if (rec) {
        appState.dailyGreatKing = rec;
        appState.dailyGreatKingRestorable = rec;
      }
    } else if (action === "restore_daily") {
      if (appState.dailyGreatKingRestorable) {
        appState.dailyGreatKing = Object.assign({}, appState.dailyGreatKingRestorable);
      }
    } else if (action === "clear_daily_active") {
      if (appState.dailyGreatKing) {
        appState.dailyGreatKingRestorable = pickHigherKing(appState.dailyGreatKingRestorable, appState.dailyGreatKing, true);
      }
      appState.dailyGreatKing = null;
    } else if (action === "purge_daily") {
      appState.dailyGreatKing = null;
      appState.dailyGreatKingRestorable = null;
    }

    lastAllTimeBurstBounty = appState.greatPirateKing ? appState.greatPirateKing.bounty : 0;
    lastDailyBurstBounty = appState.dailyGreatKing ? appState.dailyGreatKing.bounty : 0;
    saveKingRecordsToLocal();
    updateRoundStatusUI();
    return true;
  }

  /**
   * 歴代大海賊王（左）＆ 本日の大海賊王（右）の自動更新チェック
   * ※テスト用モック（mock_user_01＝麦わらのタロウ等）は自動更新対象から除外し、実リスナー記録を保護します
   */
  function checkAndUpdateSpecialKings(candidatePoster, playFx, forceCheckBurst = false) {
    if (!candidatePoster || !(Number(candidatePoster.bounty) > 0)) {
      return { updatedAllTime: false, updatedDaily: false };
    }

    if (isMockUserOrRecord(candidatePoster)) {
      return { updatedAllTime: false, updatedDaily: false };
    }

    const baseRev = appState.recordsRevision;
    const candBounty = Math.floor(Number(candidatePoster.bounty) || 0);
    const baseRecord = {
      userKey: candidatePoster.userKey,
      userId: candidatePoster.userId || "",
      uniqueId: candidatePoster.uniqueId || "",
      nickname: candidatePoster.nickname || "名無しの海賊",
      avatarUrl: candidatePoster.avatarUrl || "",
      avatarSeed: Number(candidatePoster.avatarSeed) || 1,
      bounty: candBounty,
      roundNumber: appState.roundNumber,
      achievedDate: todayDateKey(),
      updatedAtMs: Date.now()
    };

    let updatedAllTime = false;
    let updatedDaily = false;
    let syncNeeded = false;

    // 1. 歴代大海賊王の判定
    if (!CFG.greatPirateKing || CFG.greatPirateKing.enabled !== false) {
      const curAll = appState.greatPirateKing;
      if (!curAll || candBounty > Number(curAll.bounty || 0)) {
        const holderChanged = !curAll || curAll.userKey !== baseRecord.userKey;
        const nextAll = Object.assign({}, baseRecord, {
          avatarUrl: baseRecord.avatarUrl || (curAll && curAll.userKey === baseRecord.userKey ? curAll.avatarUrl : "")
        });
        appState.greatPirateKing = nextAll;
        appState.greatPirateKingBackup = pickHigherKing(appState.greatPirateKingBackup, nextAll, true);
        updatedAllTime = true;
        syncNeeded = true;

        if (holderChanged) {
          addLog(
            `[歴代大海賊王更新] 「${nextAll.nickname}」が ${formatBountyNumber(candBounty)}B で歴代最高額を更新！`,
            "rankup"
          );
        }

        if (
          playFx &&
          FX &&
          FX.motion &&
          typeof FX.motion.spawnGreatKingRecordBurst === "function" &&
          (holderChanged || forceCheckBurst || candBounty - lastAllTimeBurstBounty >= 100)
        ) {
          lastAllTimeBurstBounty = candBounty;
          FX.motion.spawnGreatKingRecordBurst(CFG.greatPirateKing.posterRect, "ALL-TIME KING!", true);
        }
      } else if (curAll && curAll.userKey === baseRecord.userKey) {
        if ((baseRecord.avatarUrl && curAll.avatarUrl !== baseRecord.avatarUrl) || curAll.nickname !== baseRecord.nickname) {
          curAll.avatarUrl = baseRecord.avatarUrl || curAll.avatarUrl;
          curAll.nickname = baseRecord.nickname || curAll.nickname;
          syncNeeded = true;
        }
      }
    }

    // 2. 本日の大海賊王の判定
    if (!CFG.dailyPirateKing || CFG.dailyPirateKing.enabled !== false) {
      const curDaily = appState.dailyGreatKing;
      if (!curDaily || candBounty > Number(curDaily.bounty || 0)) {
        const holderChanged = !curDaily || curDaily.userKey !== baseRecord.userKey;
        const nextDaily = Object.assign({}, baseRecord, {
          avatarUrl: baseRecord.avatarUrl || (curDaily && curDaily.userKey === baseRecord.userKey ? curDaily.avatarUrl : "")
        });
        appState.dailyGreatKing = nextDaily;
        appState.dailyGreatKingRestorable = pickHigherKing(appState.dailyGreatKingRestorable, nextDaily, true);
        updatedDaily = true;
        syncNeeded = true;

        if (holderChanged) {
          addLog(
            `[本日の大海賊王更新] 「${nextDaily.nickname}」が ${formatBountyNumber(candBounty)}B で本日最高額を更新！`,
            "rankup"
          );
        }

        if (
          playFx &&
          FX &&
          FX.motion &&
          typeof FX.motion.spawnGreatKingRecordBurst === "function" &&
          (holderChanged || forceCheckBurst || candBounty - lastDailyBurstBounty >= 100)
        ) {
          lastDailyBurstBounty = candBounty;
          FX.motion.spawnGreatKingRecordBurst(CFG.dailyPirateKing.posterRect, "TODAY'S KING!", false);
        }
      } else if (curDaily && curDaily.userKey === baseRecord.userKey) {
        if ((baseRecord.avatarUrl && curDaily.avatarUrl !== baseRecord.avatarUrl) || curDaily.nickname !== baseRecord.nickname) {
          curDaily.avatarUrl = baseRecord.avatarUrl || curDaily.avatarUrl;
          curDaily.nickname = baseRecord.nickname || curDaily.nickname;
          syncNeeded = true;
        }
      }
    }

    if (syncNeeded) {
      saveKingRecordsToLocal();
      updateRoundStatusUI();
      syncAutoRecordsToServer(
        updatedAllTime ? appState.greatPirateKing : null,
        updatedDaily ? appState.dailyGreatKing : null,
        baseRev
      );
    }

    return { updatedAllTime, updatedDaily };
  }

  /**
   * 盤面上の実リスナー（非モック）の最高額を評価して大海賊王2種を更新
   */
  function evaluateTopPosterForSpecialKings(playFx) {
    if (appState.posters.length === 0) return { updatedAllTime: false, updatedDaily: false };
    const topRealPoster = appState.posters.find((p) => p && !isMockUserOrRecord(p));
    if (!topRealPoster) return { updatedAllTime: false, updatedDaily: false };
    return checkAndUpdateSpecialKings(topRealPoster, playFx, false);
  }

  function loadPersistentState() {
    const currentCfgAudioSig = buildConfigAudioSignature();
    const savedSettings = safeReadJson(STORAGE_KEYS.settings, null);
    if (savedSettings && typeof savedSettings === "object") {
      if (typeof savedSettings.blockRefollow === "boolean") appState.blockRefollow = savedSettings.blockRefollow;
      if (typeof savedSettings.giftTriggerMode === "string") appState.giftTriggerMode = savedSettings.giftTriggerMode;
      if (typeof savedSettings.muted === "boolean") sound.muted = savedSettings.muted;
      if (typeof savedSettings.masterVolume === "number") sound.masterVolume = savedSettings.masterVolume;
      if (typeof savedSettings.seVolume === "number") sound.seVolume = savedSettings.seVolume;

      if (savedSettings.configAudioSig === currentCfgAudioSig) {
        if (typeof savedSettings.enableBgVideoAudio === "boolean") appState.enableBgVideoAudio = savedSettings.enableBgVideoAudio;
        if (typeof savedSettings.bgVideoVolume === "number") appState.bgVideoVolume = savedSettings.bgVideoVolume;
        if (typeof savedSettings.bgCrossfadeSec === "number") appState.bgCrossfadeSec = savedSettings.bgCrossfadeSec;
        if (typeof savedSettings.bgTrimEndSec === "number") appState.bgTrimEndSec = savedSettings.bgTrimEndSec;
      }
      if (typeof savedSettings.lumaThreshold === "number") appState.lumaThreshold = savedSettings.lumaThreshold;
      if (typeof savedSettings.lumaSoftness === "number") appState.lumaSoftness = savedSettings.lumaSoftness;
    }

    bgLooper.setParams(appState.bgCrossfadeSec, appState.bgTrimEndSec);
    bgLooper.setAudioConfig(appState.enableBgVideoAudio, appState.bgVideoVolume);

    if (FX && typeof FX.setLumaParams === "function") {
      FX.setLumaParams(appState.lumaThreshold, appState.lumaSoftness);
    }

    // ローカルに残存していた mock_ テスト記録（麦わらのタロウ等）は rejectMock=true で起動時に自動除去
    const meta = safeReadJson(STORAGE_KEYS.recordsMeta, null);
    if (meta && typeof meta === "object") {
      appState.recordsRevision = Number(meta.revision || 0);
      appState.recordsBootId = meta.bootId || null;
    }
    appState.greatPirateKing = sanitizeKingRecord(safeReadJson(STORAGE_KEYS.greatKing, null), true);
    appState.greatPirateKingBackup = pickHigherKing(
      sanitizeKingRecord(safeReadJson(STORAGE_KEYS.greatKingBackup, null), true),
      appState.greatPirateKing,
      true
    );
    appState.dailyGreatKing = sanitizeKingRecord(safeReadJson(STORAGE_KEYS.dailyKingActive, null), true);
    appState.dailyGreatKingRestorable = pickHigherKing(
      sanitizeKingRecord(safeReadJson(STORAGE_KEYS.dailyKingRestorable, null), true),
      appState.dailyGreatKing,
      true
    );

    const today = todayDateKey();
    const lastDate = safeReadJson(STORAGE_KEYS.lastDate, today);
    const isNewDay = lastDate !== today;

    if (isNewDay && CFG.dailyPirateKing && CFG.dailyPirateKing.resetAtMidnight) {
      appState.dailyGreatKing = null;
    }

    const savedFollows = safeReadJson(STORAGE_KEYS.followedUsers, []);
    if (Array.isArray(savedFollows) && !(isNewDay && CFG.tikfinity.resetRefollowAtNewDay)) {
      savedFollows.forEach((k) => appState.followedUsers.add(String(k)));
    }

    const savedBoard = safeReadJson(STORAGE_KEYS.boardState, null);
    if (savedBoard && Array.isArray(savedBoard.posters) && !(isNewDay && CFG.tikfinity.resetBoardAtNewDay)) {
      appState.posters = savedBoard.posters.slice(0, CFG.rules.maxPosters);
      appState.bountyOrderSeq = Number(savedBoard.bountyOrderSeq || appState.posters.length + 1);
      recalculateRanksWithoutCutin();
    }

    const fullDurMs = getRoundDurationMs();
    const savedRound = safeReadJson(STORAGE_KEYS.roundState, null);
    if (savedRound && typeof savedRound === "object") {
      appState.roundNumber = Math.max(1, Math.floor(Number(savedRound.roundNumber) || 1));
      appState.roundPaused = Boolean(savedRound.roundPaused);
      let rem = Number(savedRound.roundRemainingMs);
      if (!Number.isFinite(rem)) rem = fullDurMs;

      const awayMs = Date.now() - Number(savedRound.savedAtEpochMs || Date.now());
      if (!appState.roundPaused && awayMs > 0 && awayMs < 600000) {
        rem = Math.max(0, rem - awayMs);
      } else if (awayMs >= 600000 && appState.posters.length === 0) {
        rem = fullDurMs;
      }
      if (rem <= 0 && appState.posters.length === 0) {
        rem = fullDurMs;
      }
      appState.roundRemainingMs = Math.max(0, Math.min(fullDurMs, rem));
    } else {
      appState.roundNumber = 1;
      appState.roundRemainingMs = fullDurMs;
      appState.roundPaused = false;
    }

    lastRoundTickPerfMs = performance.now();
    safeWriteJson(STORAGE_KEYS.lastDate, today);
    savePersistentState();
  }

  function savePersistentState() {
    safeWriteJson(STORAGE_KEYS.boardState, {
      posters: appState.posters,
      bountyOrderSeq: appState.bountyOrderSeq
    });
    safeWriteJson(STORAGE_KEYS.followedUsers, Array.from(appState.followedUsers));
    safeWriteJson(STORAGE_KEYS.settings, {
      configAudioSig: buildConfigAudioSignature(),
      blockRefollow: appState.blockRefollow,
      giftTriggerMode: appState.giftTriggerMode,
      muted: sound.muted,
      masterVolume: sound.masterVolume,
      seVolume: sound.seVolume,
      enableBgVideoAudio: appState.enableBgVideoAudio,
      bgVideoVolume: appState.bgVideoVolume,
      bgCrossfadeSec: appState.bgCrossfadeSec,
      bgTrimEndSec: appState.bgTrimEndSec,
      lumaThreshold: appState.lumaThreshold,
      lumaSoftness: appState.lumaSoftness
    });
    saveKingRecordsToLocal();
    saveRoundState();
  }

  // =========================================================================
  // 7. ユーザー識別キー・アバター抽出・全ギフト（1コイン=1B／ハートミー30B）解決
  // =========================================================================
  function extractUserProfile(raw) {
    const src = (raw && typeof raw === "object") ? raw : {};
    const nested = (src.user && typeof src.user === "object") ? src.user : {};

    const userId = String(src.userId ?? nested.userId ?? "").trim();
    const uniqueId = String(src.uniqueId ?? nested.uniqueId ?? "").trim();
    const nickname = String(src.nickname ?? nested.nickname ?? uniqueId ?? "名無しの海賊").trim() || "名無しの海賊";

    let userKey = "";
    if (userId) {
      userKey = "uid:" + userId;
    } else if (uniqueId) {
      userKey = "unq:" + uniqueId.toLowerCase();
    } else {
      userKey = "nick:" + nickname;
    }

    let avatarUrl = "";
    if (src.profilePictureUrl) {
      avatarUrl = String(src.profilePictureUrl);
    } else if (src.profilePicture) {
      avatarUrl = String(src.profilePicture);
    } else if (
      src.userDetails &&
      Array.isArray(src.userDetails.profilePictureUrls) &&
      src.userDetails.profilePictureUrls[0]
    ) {
      avatarUrl = String(src.userDetails.profilePictureUrls[0]);
    } else if (nested.profilePictureUrl) {
      avatarUrl = String(nested.profilePictureUrl);
    }

    const avatarSeed = Number(src.avatarSeed) || hashStringToSeed(userKey);

    return {
      userKey,
      userId,
      uniqueId,
      nickname,
      avatarUrl,
      avatarSeed
    };
  }

  function hashStringToSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 30) + 1;
  }

  function findExactGiftInList(list, idStr, normalizedCandidates) {
    if (!Array.isArray(list)) return null;
    if (idStr !== null) {
      for (const def of list) {
        if (Array.isArray(def.giftIds) && def.giftIds.some((gid) => String(gid).trim() === idStr)) {
          return def;
        }
      }
    }
    if (normalizedCandidates.length > 0) {
      for (const def of list) {
        if (!Array.isArray(def.giftNames)) continue;
        for (const registeredName of def.giftNames) {
          const target = normalizeGiftText(registeredName);
          if (target && normalizedCandidates.includes(target)) {
            return def;
          }
        }
      }
    }
    return null;
  }

  function resolveGiftRewardInfo(giftData) {
    if (!giftData || typeof giftData !== "object") return null;

    const rawId = giftData.giftId ?? giftData.id ?? null;
    const idStr = (rawId !== null && rawId !== undefined && String(rawId).trim() !== "")
      ? String(rawId).trim()
      : null;

    const rawNames = [
      giftData.giftName,
      giftData.name,
      giftData.extendedGiftInfo && giftData.extendedGiftInfo.name,
      giftData.gift && giftData.gift.name
    ].filter((s) => typeof s === "string" && s.trim() !== "");

    const normalizedCandidates = rawNames.map(normalizeGiftText).filter(Boolean);

    const specialDef = findExactGiftInList(CFG.specialGifts, idStr, normalizedCandidates);
    if (specialDef) {
      return {
        key: specialDef.key || "heart_me",
        label: specialDef.label || rawNames[0] || "ハートミー",
        unitBounty: Math.max(1, Math.floor(Number(specialDef.bounty) || 30))
      };
    }

    const knownDef = findExactGiftInList(CFG.gifts, idStr, normalizedCandidates);
    if (knownDef && knownDef.isSpecialFixed) {
      return {
        key: knownDef.key || "heart_me",
        label: knownDef.label || rawNames[0] || "ハートミー",
        unitBounty: Math.max(1, Math.floor(Number(knownDef.bounty) || 30))
      };
    }

    if (CFG.rules && CFG.rules.allGiftsByCoinEnabled === false) {
      if (!knownDef) return null;
      return {
        key: knownDef.key,
        label: knownDef.label,
        unitBounty: Math.max(1, Math.floor(Number(knownDef.bounty) || 1))
      };
    }

    const coinCandidates = [
      giftData.diamondCount,
      giftData.coins,
      giftData.coinCount,
      giftData.cost,
      giftData.extendedGiftInfo && giftData.extendedGiftInfo.diamond_count,
      giftData.extendedGiftInfo && giftData.extendedGiftInfo.diamondCount,
      giftData.gift && giftData.gift.diamond_count,
      giftData.gift && giftData.gift.diamondCount
    ];

    let unitCoins = 0;
    for (const cVal of coinCandidates) {
      const n = Number(cVal);
      if (Number.isFinite(n) && n > 0) {
        unitCoins = n;
        break;
      }
    }

    if (unitCoins <= 0 && knownDef) {
      unitCoins = Number(knownDef.coins ?? knownDef.bounty ?? 0);
    }
    if (unitCoins <= 0) {
      unitCoins = Number((CFG.rules && CFG.rules.fallbackUnknownCoinBounty) || 1);
    }

    const rate = Number((CFG.rules && CFG.rules.bountyPerCoin) || 1);
    const unitBounty = Math.max(1, Math.round(unitCoins * rate));
    const displayLabel = rawNames[0]
      ? String(rawNames[0]).trim()
      : ((knownDef && knownDef.label) || (idStr ? `ギフト#${idStr}` : "ギフト"));
    const comboKeyId = idStr ? `gid_${idStr}` : `gname_${normalizeGiftText(displayLabel) || "unknown"}`;

    return {
      key: (knownDef && knownDef.key) || comboKeyId,
      label: displayLabel,
      unitBounty
    };
  }

  // =========================================================================
  // 8. 盤面フルモーション・ラウンド終了処理・FIFOイベントキュー
  // =========================================================================
  const actionQueue = [];
  let isProcessingQueue = false;
  let queueCancelEpoch = 0;
  let boardResetEpoch = 0;
  let fallbackCutinTimerId = null;

  function computeMotionSpeedScale() {
    const qLen = actionQueue.length;
    const threshold = CFG.effects.fastForwardQueueThreshold || 8;
    if (qLen >= threshold * 2) return 0.28;
    if (qLen >= threshold) return 0.45;
    return 1.0;
  }

  function captureCurrentRectMap() {
    const map = new Map();
    const nowPerf = performance.now();
    appState.posters.forEach((p, idx) => {
      const baseSlot = SLOT_RECTS[idx];
      if (!baseSlot) return;
      const rect = (FX && FX.motion)
        ? FX.motion.getVisualSlotRect(p.userKey, baseSlot, nowPerf)
        : baseSlot;
      map.set(p.userKey, Object.assign({}, rect));
    });
    return map;
  }

  function didAnySlotIndexChange(prevIndexByUser) {
    for (let i = 0; i < appState.posters.length; i++) {
      const p = appState.posters[i];
      const oldIdx = prevIndexByUser.get(p.userKey);
      if (oldIdx !== undefined && oldIdx !== i) return true;
    }
    return false;
  }

  function enqueueGameAction(task) {
    const maxQ = CFG.effects.maxEventQueueSize || 150;
    if (actionQueue.length >= maxQ) {
      const dropIdx = actionQueue.findIndex((t) => t && t.kind !== "round_end");
      if (dropIdx >= 0) actionQueue.splice(dropIdx, 1);
      else actionQueue.shift();
    }
    actionQueue.push(task);
    updateAdminBadges();
    if (!isProcessingQueue) {
      processActionQueue();
    }
  }

  async function processActionQueue() {
    if (isProcessingQueue) return;
    isProcessingQueue = true;
    try {
      while (actionQueue.length > 0) {
        const task = actionQueue.shift();
        updateAdminBadges();
        try {
          await executeSingleGameTask(task);
        } catch (err) {
          console.error("[海賊手配書] キュー処理エラー:", err);
          if (task && task.kind === "round_end") {
            appState.roundEndingInProgress = false;
          }
          addLog(`処理エラーをスキップしました: ${err.message || err}`, "warn");
        }
      }
    } finally {
      isProcessingQueue = false;
      updateAdminBadges();
    }
  }

  function recalculateRanksWithoutCutin() {
    appState.posters.sort((a, b) => {
      if (b.bounty !== a.bounty) return b.bounty - a.bounty;
      return (a.reachedAtOrder || 0) - (b.reachedAtOrder || 0);
    });
    appState.posters.forEach((p, idx) => {
      const rank = getRankBySlotIndex(idx);
      p.slotIndex = idx;
      p.currentRankId = rank.id;
    });
  }

  function shouldPlayLocalEffects() {
    if (IS_OBS_MODE) return true;
    return appState.syncMode !== "remote";
  }

  function tickRoundTimer(nowPerfMs) {
    if (!CFG.round || CFG.round.enabled === false) return;
    const dt = Math.max(0, Math.min(1500, nowPerfMs - lastRoundTickPerfMs));
    lastRoundTickPerfMs = nowPerfMs;

    const isAuthoritative = IS_OBS_MODE || appState.syncMode !== "remote";

    if (!isAuthoritative) {
      if (appState.obsOnline && !appState.roundPaused && appState.roundRemainingMs > 0) {
        appState.roundRemainingMs = Math.max(0, appState.roundRemainingMs - dt);
        updateRoundStatusUI();
      }
      return;
    }

    if (appState.roundPaused || appState.roundEndingInProgress) return;

    if (appState.roundRemainingMs > 0) {
      appState.roundRemainingMs = Math.max(0, appState.roundRemainingMs - dt);
      if (nowPerfMs - lastRoundPersistPerfMs > 5000) {
        lastRoundPersistPerfMs = nowPerfMs;
        saveRoundState();
      }
      updateRoundStatusUI();
    }

    if (appState.roundRemainingMs <= 0 && !appState.roundEndingInProgress) {
      triggerRoundFinishSequence("1時間経過");
    }
  }

  function triggerRoundFinishSequence(reasonText) {
    if (appState.roundEndingInProgress) return;
    appState.roundRemainingMs = 0;
    appState.roundEndingInProgress = true;
    saveRoundState();
    updateRoundStatusUI();
    reportStateIfObs(true);
    enqueueGameAction({
      kind: "round_end",
      reason: reasonText || "ラウンド終了"
    });
  }

  async function executeRoundEndTask() {
    const playFx = shouldPlayLocalEffects();
    const finishedRoundNo = appState.roundNumber;

    recalculateRanksWithoutCutin();
    const winner = appState.posters.length > 0 ? Object.assign({}, appState.posters[0]) : null;
    const topRealPoster = appState.posters.find((p) => p && !isMockUserOrRecord(p)) || null;
    let isNewGreatKing = false;
    let isNewDailyKing = false;

    if (topRealPoster) {
      const res = checkAndUpdateSpecialKings(topRealPoster, playFx, true);
      isNewGreatKing = res.updatedAllTime;
      isNewDailyKing = res.updatedDaily;
    }

    if (winner) {
      const mockNote = isMockUserOrRecord(winner) ? "（※テスト用モックのため大海賊王記録は保護）" : "";
      addLog(
        `[ROUND ${finishedRoundNo} 終了] 当ラウンドの海賊王は「${winner.nickname}」(${formatBountyNumber(winner.bounty)}B)！${mockNote}`,
        "rankup"
      );
    } else {
      addLog(`[ROUND ${finishedRoundNo} 終了] 手配書掲載者なしでラウンドが終了しました`, "warn");
    }

    savePersistentState();
    updateAdminSummary();
    reportStateIfObs(true);

    if (playFx) {
      const dur = winner
        ? ((CFG.round && CFG.round.resultCutinDurationMs) || 4600)
        : ((CFG.round && CFG.round.emptyRoundCutinDurationMs) || 2200);
      await playRoundEndResultCutin({
        roundNumber: finishedRoundNo,
        winner,
        isNewGreatKing,
        isNewDailyKing,
        durationMs: dur
      });
    }

    // ラウンド終了リザルト後に現ROUND盤面をリセットし、歴代大海賊王＆本日の大海賊王を保持したまま次ラウンド開始
    boardResetEpoch++;
    appState.posters = [];
    appState.bountyOrderSeq = 1;
    if (CFG.round && CFG.round.keepFollowHistoryAcrossRounds === false) {
      appState.followedUsers.clear();
    }
    appState.slotHighlights.clear();
    appState.rewriteWipes.clear();
    appState.hiddenBeforeFly.clear();
    comboTracker.clear();
    if (FX && FX.motion) {
      FX.motion.clearAll();
    }

    appState.roundNumber = finishedRoundNo + 1;
    appState.roundRemainingMs = getRoundDurationMs();
    appState.roundPaused = false;
    appState.roundEndingInProgress = false;
    lastRoundTickPerfMs = performance.now();

    savePersistentState();
    updateAdminSummary();
    reportStateIfObs(true);
    addLog(`[新ラウンド開始] ROUND ${appState.roundNumber} がスタートしました！（残り 60:00）`, "rankup");
  }

  async function executeSingleGameTask(task) {
    if (!task || typeof task !== "object") return;

    if (task.kind === "round_end") {
      await executeRoundEndTask();
      return;
    }

    if (task.kind === "preview_cutin") {
      if (shouldPlayLocalEffects()) {
        if (task.direction === "round_result") {
          const topPoster = appState.posters[0] || {
            nickname: task.nickname || "麦わらのタロウ",
            bounty: task.bounty || 12500,
            avatarSeed: task.avatarSeed || 1,
            avatarUrl: ""
          };
          await playRoundEndResultCutin({
            roundNumber: appState.roundNumber,
            winner: topPoster,
            isNewGreatKing: false,
            isNewDailyKing: false,
            durationMs: (CFG.round && CFG.round.resultCutinDurationMs) || 4600
          });
          return;
        }

        const isDown = task.direction === "down";
        const fromRank = isDown ? RANK_MAP.get("yonko") : getFallbackRookieRank();
        const toRank = isDown ? RANK_MAP.get("shichibukai") : getPirateKingRank();
        await playRankChangeCutin({
          direction: isDown ? "down" : "up",
          fromRank,
          toRank,
          poster: {
            nickname: task.nickname || "麦わらのタロウ",
            bounty: task.bounty || 1500,
            avatarSeed: task.avatarSeed || 1,
            avatarUrl: ""
          },
          durationMs: isDown
            ? (CFG.effects.rankDownCutinDurationMs || 2800)
            : (CFG.effects.rankUpCutinDurationMs || 3400)
        });
      }
      return;
    }

    if (task.kind === "compensate") {
      const targetPoster = appState.posters.find((p) => p.userKey === task.userKey);
      if (!targetPoster) {
        addLog("[ベリー補填スキップ] 対象リスナーが現在盤面に掲載されていません", "warn");
        return;
      }
      const addAmount = Math.max(1, Math.floor(Number(task.addBounty) || 1));
      const userProf = {
        userKey: targetPoster.userKey,
        userId: targetPoster.userId,
        uniqueId: targetPoster.uniqueId,
        nickname: targetPoster.nickname,
        avatarUrl: targetPoster.avatarUrl,
        avatarSeed: targetPoster.avatarSeed
      };
      await applyBountyAction(userProf, targetPoster, addAmount, "管理補填", task.seed);
      return;
    }

    const user = extractUserProfile(task.user);
    const existingIdx = appState.posters.findIndex((p) => p.userKey === user.userKey);
    const existingPoster = existingIdx >= 0 ? appState.posters[existingIdx] : null;

    if (task.kind === "follow") {
      if (appState.blockRefollow && appState.followedUsers.has(user.userKey)) {
        addLog(`[リフォロー遮断] ${user.nickname} の再フォローを無視しました`, "warn");
        return;
      }
      appState.followedUsers.add(user.userKey);
      const addAmount = Number(CFG.rules.followBounty) || 10;
      await applyBountyAction(user, existingPoster, addAmount, "フォロー", task.seed);
      return;
    }

    if (task.kind === "like") {
      const likeCount = Math.max(1, Math.floor(Number(task.likeCount) || 1));
      if (!existingPoster) return;

      existingPoster.totalLikes = (existingPoster.totalLikes || 0) + likeCount;
      existingPoster.likeBuffer = (existingPoster.likeBuffer || 0) + likeCount;
      const perUnit = Math.max(1, Number(CFG.rules.likesPerBounty) || 100);
      const steps = Math.floor(existingPoster.likeBuffer / perUnit);
      if (steps <= 0) {
        savePersistentState();
        reportStateIfObs(true);
        return;
      }
      existingPoster.likeBuffer = existingPoster.likeBuffer % perUnit;
      const gainedBounty = steps * (Number(CFG.rules.likeBountyAmount) || 1);
      await applyBountyAction(user, existingPoster, gainedBounty, `${steps * perUnit}いいね達成`, task.seed);
      return;
    }

    if (task.kind === "gift") {
      const count = Math.max(1, Math.floor(Number(task.count) || 1));
      const unitBounty = Math.max(1, Math.floor(Number(task.unitBounty) || 1));
      const totalAdd = unitBounty * count;
      const label = count > 1 ? `${task.giftLabel}×${count}` : task.giftLabel;
      await applyBountyAction(user, existingPoster, totalAdd, label, task.seed);
    }
  }

  async function applyBountyAction(user, existingPoster, addBounty, reasonLabel, rngSeed) {
    const myCancelEpoch = queueCancelEpoch;
    const myResetEpoch = boardResetEpoch;
    const playFx = shouldPlayLocalEffects();
    const speedScale = computeMotionSpeedScale();

    const prevRankByUser = new Map();
    const prevIndexByUser = new Map();
    appState.posters.forEach((p, idx) => {
      prevRankByUser.set(p.userKey, getRankBySlotIndex(idx));
      prevIndexByUser.set(p.userKey, idx);
    });

    const now = Date.now();
    const luxThreshold = getLuxuryThreshold();
    const rainbowThreshold = getRainbowThreshold();

    if (existingPoster) {
      const currentSlotIdx = appState.posters.findIndex((p) => p.userKey === existingPoster.userKey);
      const currentSlot = SLOT_RECTS[currentSlotIdx] || SLOT_RECTS[0];
      const oldBounty = existingPoster.bounty;

      existingPoster.bounty += addBounty;
      existingPoster.reachedAtOrder = ++appState.bountyOrderSeq;
      existingPoster.updatedAtMs = now;
      existingPoster.nickname = user.nickname || existingPoster.nickname;
      if (user.avatarUrl) existingPoster.avatarUrl = user.avatarUrl;

      const crossedRainbow = oldBounty < rainbowThreshold && existingPoster.bounty >= rainbowThreshold;
      const crossedLuxury = !crossedRainbow && oldBounty < luxThreshold && existingPoster.bounty >= luxThreshold;
      const rewriteDur = Math.round((CFG.effects.bountyRewriteDurationMs || 680) * speedScale);
      const reorderDur = Math.round((CFG.effects.reorderDurationMs || 640) * speedScale);

      if (playFx) {
        sound.playSe("rewrite");
        appState.rewriteWipes.set(existingPoster.userKey, {
          startMs: performance.now(),
          durationMs: rewriteDur
        });
        if (FX && FX.motion) {
          FX.motion.spawnBountyRewrite(
            existingPoster.userKey,
            currentSlot,
            addBounty,
            oldBounty,
            existingPoster.bounty,
            rewriteDur
          );
        }
      }

      if (crossedRainbow) {
        addLog(
          `[虹色手配書覚醒] ${existingPoster.nickname} +${formatBountyNumber(addBounty)}B (${reasonLabel}) → 計 ${formatBountyNumber(existingPoster.bounty)}B！名前＆金額がレインボー化！`,
          "rankup"
        );
      } else if (crossedLuxury) {
        addLog(
          `[黄金手配書覚醒] ${existingPoster.nickname} +${formatBountyNumber(addBounty)}B (${reasonLabel}) → 計 ${formatBountyNumber(existingPoster.bounty)}B！`,
          "rankup"
        );
      } else {
        addLog(`[懸賞金加算] ${existingPoster.nickname} +${formatBountyNumber(addBounty)}B (${reasonLabel}) → 計 ${formatBountyNumber(existingPoster.bounty)}B`);
      }

      const willMove = (currentSlotIdx > 0 && existingPoster.bounty > appState.posters[currentSlotIdx - 1].bounty);
      if (playFx && willMove && myCancelEpoch === queueCancelEpoch) {
        await sleepMs(Math.round(rewriteDur * 0.56));
      }
      if (myResetEpoch !== boardResetEpoch) return;

      const prevRectMap = captureCurrentRectMap();
      recalculateRanksWithoutCutin();
      evaluateTopPosterForSpecialKings(playFx);
      const moved = didAnySlotIndexChange(prevIndexByUser);

      const targetAfter = appState.posters.find((p) => p.userKey === user.userKey);
      if (targetAfter) {
        appState.slotHighlights.set(targetAfter.slotIndex, {
          type: (crossedRainbow || crossedLuxury) ? "paste" : "rewrite",
          untilMs: performance.now() + ((crossedRainbow || crossedLuxury) ? 1300 : 900)
        });
      }

      savePersistentState();
      updateAdminSummary();
      reportStateIfObs(true);

      if (playFx && moved) {
        if (FX && FX.motion) {
          FX.motion.startReorderTransitions(prevRectMap, appState.posters, SLOT_RECTS, reorderDur);
        }
        sound.playSe("slide");
        if (myCancelEpoch === queueCancelEpoch) {
          await sleepMs(Math.round(reorderDur * 0.88));
        }
      }
    } else if (appState.posters.length >= CFG.rules.maxPosters) {
      const rookieIndices = [];
      for (let i = 0; i < appState.posters.length; i++) {
        if (getRankBySlotIndex(i).id === CFG.rules.evictionTargetRankId) {
          rookieIndices.push(i);
        }
      }

      let evictIndex = appState.posters.length - 1;
      const forced = appState.forcedEvictSlot;
      if (forced !== "random" && rookieIndices.includes(Number(forced))) {
        evictIndex = Number(forced);
      } else if (rookieIndices.length > 0) {
        const pick = (rngSeed !== undefined && rngSeed !== null)
          ? seededIndex(rngSeed, rookieIndices.length)
          : Math.floor(Math.random() * rookieIndices.length);
        evictIndex = rookieIndices[pick];
      }

      const vacatedSlot = SLOT_RECTS[evictIndex] || SLOT_RECTS[SLOT_RECTS.length - 1];
      const vacatedRank = getRankBySlotIndex(evictIndex);
      const tearDur = Math.round((CFG.effects.tearOffDurationMs || 740) * speedScale);
      const flyDur = Math.round((CFG.effects.flyInDurationMs || 820) * speedScale);
      const reorderDur = Math.round((CFG.effects.reorderDurationMs || 640) * speedScale);

      const newPoster = {
        userKey: user.userKey,
        userId: user.userId,
        uniqueId: user.uniqueId,
        nickname: user.nickname,
        avatarUrl: user.avatarUrl,
        avatarSeed: user.avatarSeed,
        bounty: addBounty,
        likeBuffer: 0,
        totalLikes: 0,
        reachedAtOrder: ++appState.bountyOrderSeq,
        createdAtMs: now,
        updatedAtMs: now,
        currentRankId: vacatedRank.id,
        slotIndex: evictIndex
      };

      const evicted = appState.posters.splice(evictIndex, 1, newPoster)[0];
      if (evicted) {
        prevRankByUser.delete(evicted.userKey);
        prevIndexByUser.delete(evicted.userKey);
        addLog(`[手配書破棄] 満席のためルーキー「${evicted.nickname}」(${evictIndex + 1}位) の手配書が剥がされました`, "warn");
      }
      addLog(`[新規手配書] ${newPoster.nickname} が ${formatBountyNumber(addBounty)}B (${reasonLabel}) で空席へ貼り出されました！`);

      try {
        if (playFx) {
          const tearLeadMs = Math.round(tearDur * 0.52);
          appState.hiddenBeforeFly.set(newPoster.userKey, performance.now() + tearLeadMs + 30);

          if (evicted && FX && FX.motion) {
            FX.motion.spawnTearOff(evicted, vacatedSlot, vacatedRank, tearDur);
          }
          sound.playSe("tear");
          reportStateIfObs(true);

          if (myCancelEpoch === queueCancelEpoch) await sleepMs(tearLeadMs);
          if (myResetEpoch !== boardResetEpoch) return;

          appState.hiddenBeforeFly.delete(newPoster.userKey);
          if (FX && FX.motion) {
            FX.motion.spawnWindFlyIn(newPoster, vacatedSlot, vacatedRank, flyDur);
          }
          sound.playSe("paste");

          if (myCancelEpoch === queueCancelEpoch) {
            await sleepMs(flyDur + Math.round(110 * speedScale));
          }
        }
      } finally {
        appState.hiddenBeforeFly.delete(newPoster.userKey);
      }

      if (myResetEpoch !== boardResetEpoch) return;

      prevIndexByUser.set(newPoster.userKey, evictIndex);
      const prevRectMap = captureCurrentRectMap();
      recalculateRanksWithoutCutin();
      evaluateTopPosterForSpecialKings(playFx);
      const moved = didAnySlotIndexChange(prevIndexByUser);

      const targetAfter = appState.posters.find((p) => p.userKey === newPoster.userKey);
      if (targetAfter) {
        appState.slotHighlights.set(targetAfter.slotIndex, {
          type: "paste",
          untilMs: performance.now() + 950
        });
      }

      savePersistentState();
      updateAdminSummary();
      reportStateIfObs(true);

      if (playFx && moved) {
        if (FX && FX.motion) {
          FX.motion.startReorderTransitions(prevRectMap, appState.posters, SLOT_RECTS, reorderDur);
        }
        sound.playSe("slide");
        if (myCancelEpoch === queueCancelEpoch) {
          await sleepMs(Math.round(reorderDur * 0.88));
        }
      }
    } else {
      const flyDur = Math.round((CFG.effects.flyInDurationMs || 820) * speedScale);
      const reorderDur = Math.round((CFG.effects.reorderDurationMs || 640) * speedScale);

      const newPoster = {
        userKey: user.userKey,
        userId: user.userId,
        uniqueId: user.uniqueId,
        nickname: user.nickname,
        avatarUrl: user.avatarUrl,
        avatarSeed: user.avatarSeed,
        bounty: addBounty,
        likeBuffer: 0,
        totalLikes: 0,
        reachedAtOrder: ++appState.bountyOrderSeq,
        createdAtMs: now,
        updatedAtMs: now,
        currentRankId: "rookie",
        slotIndex: appState.posters.length
      };

      const prevRectMap = captureCurrentRectMap();
      appState.posters.push(newPoster);
      recalculateRanksWithoutCutin();
      evaluateTopPosterForSpecialKings(playFx);

      const landedIdx = appState.posters.findIndex((p) => p.userKey === newPoster.userKey);
      const landedSlot = SLOT_RECTS[landedIdx] || SLOT_RECTS[0];
      const landedRank = getRankBySlotIndex(landedIdx);
      const shiftedExisting = didAnySlotIndexChange(prevIndexByUser);

      appState.slotHighlights.set(landedIdx, {
        type: "paste",
        untilMs: performance.now() + flyDur + 700
      });

      addLog(`[新規手配書] ${newPoster.nickname} が ${formatBountyNumber(addBounty)}B (${reasonLabel}) で貼り出されました！`);
      savePersistentState();
      updateAdminSummary();
      reportStateIfObs(true);

      if (playFx) {
        if (shiftedExisting && FX && FX.motion) {
          FX.motion.startReorderTransitions(prevRectMap, appState.posters, SLOT_RECTS, reorderDur);
        }
        if (FX && FX.motion) {
          FX.motion.spawnWindFlyIn(newPoster, landedSlot, landedRank, flyDur);
        }
        sound.playSe("paste");

        if (myCancelEpoch === queueCancelEpoch) {
          await sleepMs(flyDur + Math.round(90 * speedScale));
        }
      }
    }

    if (myResetEpoch !== boardResetEpoch || myCancelEpoch !== queueCancelEpoch) return;

    const rankUps = [];
    const rankDowns = [];
    const rookieRank = getFallbackRookieRank();
    const rulesCfg = CFG.rules || {};
    const initialHighRankEnabled = rulesCfg.initialHighRankCutinEnabled !== false;
    const initialMinTier = Number(rulesCfg.initialHighRankMinTierOrder ?? 2);

    appState.posters.forEach((p, newSlotIdx) => {
      const prevRank = prevRankByUser.get(p.userKey);
      const newRank = getRankBySlotIndex(newSlotIdx);

      if (!prevRank) {
        if (initialHighRankEnabled && newRank && Number(newRank.tierOrder) >= initialMinTier) {
          rankUps.push({ poster: p, fromRank: rookieRank, toRank: newRank });
        }
        return;
      }

      if (Number(newRank.tierOrder) > Number(prevRank.tierOrder)) {
        rankUps.push({ poster: p, fromRank: prevRank, toRank: newRank });
      } else if (Number(newRank.tierOrder) < Number(prevRank.tierOrder)) {
        rankDowns.push({ poster: p, fromRank: prevRank, toRank: newRank });
      }
    });

    if (CFG.rules.rankUpCutinEnabled) {
      for (const up of rankUps) {
        if (myCancelEpoch !== queueCancelEpoch) break;
        addLog(`[称号アップ] ${up.poster.nickname}: ${up.fromRank.name} → ${up.toRank.name} (${formatBountyNumber(up.poster.bounty)}B)`, "rankup");
        if (playFx) {
          await playRankChangeCutin({
            direction: "up",
            fromRank: up.fromRank,
            toRank: up.toRank,
            poster: up.poster,
            durationMs: Math.round((CFG.effects.rankUpCutinDurationMs || 3400) * speedScale)
          });
        }
      }
    }

    if (CFG.rules.rankDownCutinEnabled && rankDowns.length > 0) {
      const downsToNotify = CFG.rules.rankDownNotifyMode === "highest_displaced_only"
        ? [rankDowns[0]]
        : rankDowns;
      for (const down of downsToNotify) {
        if (myCancelEpoch !== queueCancelEpoch) break;
        addLog(`[称号ダウン] ${down.poster.nickname}: ${down.fromRank.name} → ${down.toRank.name}`, "rankdown");
        if (playFx) {
          await playRankChangeCutin({
            direction: "down",
            fromRank: down.fromRank,
            toRank: down.toRank,
            poster: down.poster,
            durationMs: Math.round((CFG.effects.rankDownCutinDurationMs || 2800) * speedScale)
          });
        }
      }
    }
  }

  function playRankChangeCutin(opts) {
    const isDown = opts.direction === "down";
    sound.playSe(isDown ? "rankDown" : "rankUp");

    const p = opts.poster || {};
    const resolvedAvatarImg = getOrLoadAvatarImage(p.avatarUrl) || loadedImages.defaultAvatar || null;

    if (FX && typeof FX.playRichCutin === "function") {
      return FX.playRichCutin({
        direction: isDown ? "down" : "up",
        fromRank: opts.fromRank,
        toRank: opts.toRank,
        poster: {
          nickname: p.nickname || "名無しの海賊",
          bounty: Number(p.bounty) || 0,
          avatarSeed: Number(p.avatarSeed) || 1,
          avatarImg: resolvedAvatarImg,
          templateImg: loadedImages.posterPaperBase || null,
          kingFrameProcessed: loadedImages.framePirateKingProcessed || null
        },
        nickname: p.nickname || "名無しの海賊",
        bounty: Number(p.bounty) || 0,
        avatarSeed: Number(p.avatarSeed) || 1,
        durationMs: opts.durationMs
      });
    }

    return sleepMs(Math.max(700, Number(opts.durationMs) || 2400));
  }

  function playRoundEndResultCutin(opts) {
    sound.playSe("rankUp");

    const roundNo = Math.max(1, Math.floor(Number(opts.roundNumber) || 1));
    const winner = opts.winner || null;
    const waitMs = Math.max(1200, Number(opts.durationMs) || 4600);

    if (FX && typeof FX.playRoundResultCutin === "function") {
      const resolvedAvatarImg = winner
        ? (getOrLoadAvatarImage(winner.avatarUrl) || loadedImages.defaultAvatar || null)
        : null;

      return FX.playRoundResultCutin({
        roundNumber: roundNo,
        hasWinner: Boolean(winner),
        isNewGreatKing: Boolean(opts.isNewGreatKing),
        isNewDailyKing: Boolean(opts.isNewDailyKing),
        poster: winner ? {
          nickname: winner.nickname || "名無しの海賊",
          bounty: Number(winner.bounty) || 0,
          avatarSeed: Number(winner.avatarSeed) || 1,
          avatarImg: resolvedAvatarImg,
          templateImg: loadedImages.posterPaperBase || null,
          kingFrameProcessed: loadedImages.framePirateKingProcessed || null
        } : null,
        nickname: winner ? winner.nickname : "該当者なし",
        bounty: winner ? Number(winner.bounty) || 0 : 0,
        avatarSeed: winner ? Number(winner.avatarSeed) || 1 : 1,
        durationMs: waitMs
      });
    }

    return new Promise((resolve) => {
      const overlay = byId("cutin-overlay");
      const badge = byId("cutin-badge");
      const route = byId("cutin-rank-route");
      const nameEl = byId("cutin-user-name");
      const bountyEl = byId("cutin-bounty-text");
      if (!overlay) {
        resolve();
        return;
      }
      if (fallbackCutinTimerId) clearTimeout(fallbackCutinTimerId);
      if (badge) badge.textContent = `ROUND ${roundNo} RESULT!`;
      if (route) route.textContent = `第${roundNo}ROUND 海賊王！`;
      if (nameEl) nameEl.textContent = winner ? winner.nickname : "当ラウンド該当者なし";
      if (bountyEl) bountyEl.textContent = winner ? `B ${formatBountyNumber(winner.bounty)}` : `NEXT → ROUND ${roundNo + 1}`;
      overlay.hidden = false;
      fallbackCutinTimerId = setTimeout(() => {
        overlay.hidden = true;
        fallbackCutinTimerId = null;
        resolve();
      }, waitMs);
    });
  }

  // =========================================================================
  // 9. TikFinity WebSocket 受信クライアント
  // =========================================================================
  let wsInstance = null;
  let wsReconnectTimer = null;
  let wsReconnectDelay = CFG.tikfinity.reconnectIntervalMs || 3000;

  function isAuthoritativePage() {
    if (IS_OBS_MODE) return true;
    return appState.syncMode !== "remote";
  }

  function shouldConnectTikFinityWs() {
    if (window.PIRATE_CLOUD && window.PIRATE_CLOUD.source() !== "tikfinity") return false;
    return isAuthoritativePage();
  }

  function disconnectTikFinityWs(reasonText) {
    if (wsReconnectTimer) {
      clearTimeout(wsReconnectTimer);
      wsReconnectTimer = null;
    }
    if (wsInstance) {
      try {
        wsInstance.onclose = null;
        wsInstance.onerror = null;
        wsInstance.onmessage = null;
        wsInstance.close();
      } catch (_e) {}
      wsInstance = null;
    }
    appState.wsConnected = false;
    appState.wsStatusText = reasonText || "停止中";
    updateAdminBadges();
  }

  function connectTikFinityWs(isManual = false) {
    if (!shouldConnectTikFinityWs()) {
      disconnectTikFinityWs("remote待機");
      return;
    }

    disconnectTikFinityWs("接続試行中...");

    const wsUrl = CFG.tikfinity.wsUrl || "ws://localhost:21213/";
    let socket;
    try {
      socket = new WebSocket(wsUrl);
    } catch (_err) {
      appState.wsConnected = false;
      appState.wsStatusText = "URLエラー";
      updateAdminBadges();
      scheduleWsReconnect();
      return;
    }

    wsInstance = socket;

    socket.onopen = () => {
      wsReconnectDelay = CFG.tikfinity.reconnectIntervalMs || 3000;
      appState.wsConnected = true;
      appState.wsStatusText = "接続中 (OK)";
      updateAdminBadges();
      reportStateIfObs(true);
      if (isManual) addLog(`TikFinity WebSocket に接続しました (${wsUrl})`);
    };

    socket.onmessage = (ev) => {
      try {
        const packet = JSON.parse(ev.data);
        handleIncomingTikFinityPacket(packet);
      } catch (_e) {}
    };

    socket.onerror = () => {
      appState.wsConnected = false;
    };

    socket.onclose = () => {
      wsInstance = null;
      appState.wsConnected = false;
      appState.wsStatusText = shouldConnectTikFinityWs() ? "再接続待機" : "remote待機";
      updateAdminBadges();
      reportStateIfObs(false);
      if (shouldConnectTikFinityWs() && CFG.tikfinity.autoReconnect) {
        scheduleWsReconnect();
      }
    };
  }

  function scheduleWsReconnect() {
    if (wsReconnectTimer || !shouldConnectTikFinityWs()) return;
    wsReconnectTimer = setTimeout(() => {
      wsReconnectTimer = null;
      connectTikFinityWs(false);
    }, wsReconnectDelay);
    const maxDelay = CFG.tikfinity.maxReconnectIntervalMs || 15000;
    wsReconnectDelay = Math.min(maxDelay, Math.round(wsReconnectDelay * 1.4));
  }

  function handleIncomingTikFinityPacket(packet) {
    if (!packet || typeof packet !== "object") return;
    const eventName = String(packet.event || packet.type || "").trim().toLowerCase();
    const data = (packet.data && typeof packet.data === "object") ? packet.data : packet;

    if (eventName === "follow") {
      const msgKey = data.msgId ? `follow:${data.msgId}` : "";
      if (checkAndRecordMsgId(msgKey)) return;
      enqueueGameAction({ kind: "follow", user: data, seed: data._seed });
      return;
    }

    if (eventName === "like") {
      const msgKey = data.msgId ? `like:${data.msgId}` : "";
      if (checkAndRecordMsgId(msgKey)) return;
      const likeCount = Math.max(1, Number(data.likeCount || data.count || 1));
      enqueueGameAction({ kind: "like", user: data, likeCount, seed: data._seed });
      return;
    }

    if (eventName === "gift") {
      cleanupComboTracker();

      const giftType = Number(data.giftType ?? 0);
      const repeatCount = Math.max(1, Math.floor(Number(data.repeatCount ?? data.comboCount ?? 1)));
      const repeatEnd = Boolean(data.repeatEnd || data.isRepeatEnd);
      const groupId = String(data.groupId || "").trim();

      if (data.msgId) {
        const msgKey = (giftType === 1 && groupId)
          ? `gift:${data.msgId}:${repeatCount}:${repeatEnd ? 1 : 0}`
          : `gift:${data.msgId}`;
        if (checkAndRecordMsgId(msgKey)) return;
      }

      const giftInfo = resolveGiftRewardInfo(data);
      if (!giftInfo) return;

      const user = extractUserProfile(data);
      let triggerCount = 0;

      if (giftType === 1 && groupId) {
        const comboKey = `${user.userKey}::${giftInfo.key}::${groupId}`;
        const prev = comboTracker.get(comboKey) || { lastCount: 0, finalized: false, updatedAt: Date.now() };
        const mode = appState.giftTriggerMode || "every_count";

        if (mode === "every_count") {
          const base = repeatCount >= prev.lastCount ? prev.lastCount : 0;
          triggerCount = repeatCount - base;
          prev.lastCount = repeatCount;
        } else if (mode === "on_repeat_end") {
          if (repeatEnd && !prev.finalized) {
            triggerCount = 1;
            prev.finalized = true;
          }
        } else if (mode === "on_repeat_end_count") {
          if (repeatEnd && !prev.finalized) {
            triggerCount = repeatCount;
            prev.finalized = true;
          }
        } else if (mode === "every_event") {
          triggerCount = 1;
        }

        prev.updatedAt = Date.now();
        comboTracker.set(comboKey, prev);
      } else {
        triggerCount = repeatCount;
      }

      if (triggerCount <= 0) return;

      enqueueGameAction({
        kind: "gift",
        user: data,
        giftKey: giftInfo.key,
        giftLabel: giftInfo.label,
        unitBounty: giftInfo.unitBounty,
        count: triggerCount,
        seed: data._seed
      });
    }
  }

  // =========================================================================
  // 10. 管理画面 ⇄ 本番画面(/obs) ＆ server.py 永続レコード同期クライアント
  // =========================================================================
  let lastStateReportMs = 0;

  function buildObsSnapshot() {
    const luma = (FX && typeof FX.getLumaParams === "function")
      ? FX.getLumaParams()
      : { threshold: appState.lumaThreshold, softness: appState.lumaSoftness };

    return {
      posters: appState.posters,
      bountyOrderSeq: appState.bountyOrderSeq,
      recordsRevision: appState.recordsRevision,
      allTimeGreatKing: appState.greatPirateKing,
      dailyGreatKing: appState.dailyGreatKing,
      roundNumber: appState.roundNumber,
      roundRemainingMs: Math.max(0, Math.round(appState.roundRemainingMs)),
      roundPaused: appState.roundPaused,
      followedCount: appState.followedUsers.size,
      queueLength: actionQueue.length,
      wsConnected: appState.wsConnected,
      wsStatusText: appState.wsStatusText,
      blockRefollow: appState.blockRefollow,
      giftTriggerMode: appState.giftTriggerMode,
      forcedEvictSlot: appState.forcedEvictSlot,
      muted: sound.muted,
      masterVolume: sound.masterVolume,
      seVolume: sound.seVolume,
      enableBgVideoAudio: appState.enableBgVideoAudio,
      bgVideoVolume: appState.bgVideoVolume,
      bgCrossfadeSec: appState.bgCrossfadeSec,
      bgTrimEndSec: appState.bgTrimEndSec,
      lumaThreshold: luma.threshold,
      lumaSoftness: luma.softness,
      logs: appState.logs.slice(0, 35),
      updatedAtMs: Date.now()
    };
  }

  async function reportStateIfObs(forceImmediate = false) {
    if (!IS_OBS_MODE) return;
    const now = performance.now();
    const minGap = forceImmediate ? 100 : (CFG.sync.stateReportIntervalMs || 1500);
    if (now - lastStateReportMs < minGap) return;
    lastStateReportMs = now;

    try {
      const res = await fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildObsSnapshot()),
        cache: "no-store"
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.records) {
          const rec = data.records;
          if (rec.bootId !== appState.recordsBootId || Number(rec.revision || 0) !== appState.recordsRevision) {
            applyServerRecordsSnapshot(rec, true);
          }
        }
      }
    } catch (_e) {}
  }

  /**
   * 本番(/obs)から管理画面への盤面ミラー適用
   * ※ 歴代大海賊王・本日の大海賊王は server.py の records スナップショットのみを権威ソースとし、
   *   obsState からの最高額マージを行わないことで手動修正後の巻き戻りを防ぎます。
   */
  function applyObsSnapshotToAdmin(snap) {
    if (!snap || typeof snap !== "object" || IS_OBS_MODE) return;
    if (appState.syncMode !== "remote") return;

    if (Array.isArray(snap.posters)) {
      const prevRectMap = captureCurrentRectMap();
      const prevOrderSig = appState.posters.map((p) => p.userKey).join("|");
      const nextOrderSig = snap.posters.map((p) => p.userKey).join("|");
      appState.posters = snap.posters;
      if (prevOrderSig && prevOrderSig !== nextOrderSig && FX && FX.motion) {
        FX.motion.startReorderTransitions(prevRectMap, appState.posters, SLOT_RECTS, 420);
      }
    }
    if (typeof snap.bountyOrderSeq === "number") {
      appState.bountyOrderSeq = snap.bountyOrderSeq;
    }

    if (!isControlGuarded("roundTimer")) {
      if (typeof snap.roundNumber === "number") appState.roundNumber = snap.roundNumber;
      if (typeof snap.roundRemainingMs === "number") appState.roundRemainingMs = snap.roundRemainingMs;
      if (typeof snap.roundPaused === "boolean") appState.roundPaused = snap.roundPaused;
    }
    if (Array.isArray(snap.logs)) {
      appState.logs = snap.logs;
      renderAdminLogs();
    }
    appState.wsConnected = Boolean(snap.wsConnected);
    appState.wsStatusText = snap.wsStatusText || (snap.wsConnected ? "本番WS接続中" : "本番WS待機");

    if (!isControlGuarded("blockRefollow") && typeof snap.blockRefollow === "boolean") {
      appState.blockRefollow = snap.blockRefollow;
      const chk = byId("chk-block-refollow");
      if (chk) chk.checked = snap.blockRefollow;
    }
    if (!isControlGuarded("giftTriggerMode") && typeof snap.giftTriggerMode === "string") {
      appState.giftTriggerMode = snap.giftTriggerMode;
      const sel = byId("select-gift-trigger-mode");
      if (sel) sel.value = snap.giftTriggerMode;
    }
    if (!isControlGuarded("forcedEvictSlot") && typeof snap.forcedEvictSlot === "string") {
      appState.forcedEvictSlot = snap.forcedEvictSlot;
      const sel = byId("select-forced-evict-slot");
      if (sel) sel.value = snap.forcedEvictSlot;
    }
    if (!isControlGuarded("masterVolume") && typeof snap.masterVolume === "number") {
      sound.masterVolume = snap.masterVolume;
      syncVolumeSlidersUI();
    }
    if (!isControlGuarded("seVolume") && typeof snap.seVolume === "number") {
      sound.seVolume = snap.seVolume;
      syncVolumeSlidersUI();
    }
    if (!isControlGuarded("muted") && typeof snap.muted === "boolean") {
      sound.muted = snap.muted;
      syncMuteButtonUI();
    }
    if (!isControlGuarded("bgAudio")) {
      let bgAudChanged = false;
      if (typeof snap.enableBgVideoAudio === "boolean") {
        appState.enableBgVideoAudio = snap.enableBgVideoAudio;
        bgAudChanged = true;
      }
      if (typeof snap.bgVideoVolume === "number") {
        appState.bgVideoVolume = snap.bgVideoVolume;
        bgAudChanged = true;
      }
      if (bgAudChanged) {
        bgLooper.setAudioConfig(appState.enableBgVideoAudio, appState.bgVideoVolume);
        syncBgAudioControlsUI();
      }
    }
    if (
      !isControlGuarded("bgLoop") &&
      typeof snap.bgCrossfadeSec === "number" &&
      typeof snap.bgTrimEndSec === "number"
    ) {
      appState.bgCrossfadeSec = snap.bgCrossfadeSec;
      appState.bgTrimEndSec = snap.bgTrimEndSec;
      bgLooper.setParams(snap.bgCrossfadeSec, snap.bgTrimEndSec);
      syncBgLoopSlidersUI();
    }
    if (
      !isControlGuarded("lumaKey") &&
      typeof snap.lumaThreshold === "number" &&
      typeof snap.lumaSoftness === "number"
    ) {
      appState.lumaThreshold = snap.lumaThreshold;
      appState.lumaSoftness = snap.lumaSoftness;
      if (FX && typeof FX.setLumaParams === "function") {
        FX.setLumaParams(snap.lumaThreshold, snap.lumaSoftness);
      }
    }

    updateAdminSummary(snap.followedCount, snap.queueLength);
  }

  async function initSyncHandshake() {
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const health = await res.json();
      appState.serverOnline = Boolean(health.ok);
      appState.serverBootId = health.bootId || null;
      appState.lastEventId = Number(health.latestId || 0);
      appState.obsOnline = Boolean(health.obsOnline);

      if (health.obsState) {
        applyObsSnapshotToAdmin(health.obsState);
      }
      // サーバーの data/pirate_records.json を常に最終確定値として適用（ローカルの古いデータ再注入を行わない）
      if (health.records) {
        applyServerRecordsSnapshot(health.records, true);
      }
    } catch (_e) {
      appState.serverOnline = false;
    }
    updateAdminBadges();
    updateAdminSummary();
  }

  async function pollSyncEvents() {
    if (appState.isPolling) return;
    appState.isPolling = true;
    try {
      const res = await fetch(`/api/events?since=${appState.lastEventId}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();

      appState.serverOnline = Boolean(payload.ok);

      if (payload.bootId && appState.serverBootId && payload.bootId !== appState.serverBootId) {
        appState.serverBootId = payload.bootId;
        appState.lastEventId = Number(payload.latestId || 0);
        if (payload.records) {
          applyServerRecordsSnapshot(payload.records, true);
        }
        return;
      }
      if (payload.bootId && !appState.serverBootId) {
        appState.serverBootId = payload.bootId;
      }

      appState.obsOnline = Boolean(payload.obsOnline);
      appState.obsLastSeenMs = Number(payload.obsLastSeenMs || 0);

      if (IS_OBS_MODE && Array.isArray(payload.events)) {
        for (const ev of payload.events) {
          if (ev.id > appState.lastEventId) {
            appState.lastEventId = ev.id;
            executeCommand(ev.command);
          }
        }
      } else {
        appState.lastEventId = Number(payload.latestId ?? appState.lastEventId);
        if (payload.obsState) {
          applyObsSnapshotToAdmin(payload.obsState);
        }
      }

      // obsState 反映後にサーバー確定の records リビジョンを検証・適用（減額・リセットも含めて正確に一致させる）
      if (payload.records) {
        if (
          payload.records.bootId !== appState.recordsBootId ||
          Number(payload.records.revision || 0) !== appState.recordsRevision
        ) {
          applyServerRecordsSnapshot(payload.records, true);
        }
      }
    } catch (_e) {
      appState.serverOnline = false;
      appState.obsOnline = false;
    } finally {
      appState.isPolling = false;
      updateAdminBadges();
    }
  }

  async function dispatchControlAction(command) {
    if (!command || typeof command !== "object") return;

    const enriched = Object.assign(
      { seed: (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0 },
      command
    );

    if (IS_OBS_MODE || appState.syncMode === "off") {
      executeCommand(enriched);
      return;
    }

    if (appState.syncMode === "mirror") {
      executeCommand(enriched);
    }

    try {
      const res = await fetch("/api/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enriched),
        cache: "no-store"
      });
      if (!res.ok) addLog(`コマンド送信失敗 (HTTP ${res.status})`, "warn");
    } catch (_e) {
      addLog("本番画面へ操作を送れませんでした", "warn");
    }
  }

  function executeCommand(cmd) {
    if (!cmd || typeof cmd !== "object") return;

    switch (cmd.type) {
      case "records_updated":
        if (cmd.records) {
          applyServerRecordsSnapshot(cmd.records, true);
          reportStateIfObs(true);
        }
        break;

      case "sim_packet":
        if (cmd.packet && cmd.packet.data) {
          cmd.packet.data._seed = cmd.seed;
        }
        if (cmd.packet && cmd.packet.event === "follow") {
          enqueueGameAction({ kind: "follow", user: cmd.packet.data, seed: cmd.seed });
        } else if (cmd.packet && cmd.packet.event === "like") {
          enqueueGameAction({
            kind: "like",
            user: cmd.packet.data,
            likeCount: cmd.packet.data.likeCount || 1,
            seed: cmd.seed
          });
        } else {
          handleIncomingTikFinityPacket(cmd.packet);
        }
        break;

      case "compensate_bounty":
        if (cmd.userKey && Number(cmd.addBounty) > 0) {
          enqueueGameAction({
            kind: "compensate",
            userKey: String(cmd.userKey),
            addBounty: Math.max(1, Math.floor(Number(cmd.addBounty))),
            seed: cmd.seed
          });
        }
        break;

      case "round_control":
        if (cmd.action === "toggle_pause") {
          appState.roundPaused = !appState.roundPaused;
          lastRoundTickPerfMs = performance.now();
          saveRoundState();
          addLog(appState.roundPaused ? "[タイマー] ラウンドタイマーを一時停止しました" : "[タイマー] ラウンドタイマーを再開しました");
        } else if (cmd.action === "finish_now") {
          triggerRoundFinishSequence("手動ラウンド終了");
        } else if (cmd.action === "set_remaining") {
          const sec = Math.max(1, Math.floor(Number(cmd.remainingSec) || 10));
          appState.roundRemainingMs = sec * 1000;
          appState.roundPaused = false;
          appState.roundEndingInProgress = false;
          lastRoundTickPerfMs = performance.now();
          saveRoundState();
          addLog(`[タイマー] 残り時間を ${formatTimerMmSs(appState.roundRemainingMs)} に設定しました`);
        } else if (cmd.action === "reset_timer") {
          appState.roundRemainingMs = getRoundDurationMs();
          appState.roundEndingInProgress = false;
          lastRoundTickPerfMs = performance.now();
          saveRoundState();
          addLog("[タイマー] ラウンド残り時間を 60:00 にリセットしました");
        }
        updateRoundStatusUI();
        reportStateIfObs(true);
        break;

      case "fill_24": {
        const mocks = CFG.mockUsers.slice(0, CFG.rules.maxPosters);
        const newlyAdded = [];
        mocks.forEach((m, idx) => {
          const presetBounty = idx === 0 ? 12500
            : idx === 1 ? 1800
            : idx < 5 ? 880 - idx * 90
            : idx < 12 ? 340 - idx * 18
            : 85 - idx * 2;
          const existing = appState.posters.find((p) => p.userKey === "uid:" + m.userId);
          if (!existing && appState.posters.length < CFG.rules.maxPosters) {
            const created = {
              userKey: "uid:" + m.userId,
              userId: m.userId,
              uniqueId: m.uniqueId,
              nickname: m.nickname,
              avatarUrl: "",
              avatarSeed: m.avatarSeed,
              bounty: Math.max(10, presetBounty),
              likeBuffer: 0,
              totalLikes: 0,
              reachedAtOrder: ++appState.bountyOrderSeq,
              createdAtMs: Date.now(),
              updatedAtMs: Date.now(),
              currentRankId: "rookie",
              slotIndex: appState.posters.length
            };
            appState.posters.push(created);
            newlyAdded.push(created);
          }
        });
        recalculateRanksWithoutCutin();
        evaluateTopPosterForSpecialKings(shouldPlayLocalEffects());
        if (shouldPlayLocalEffects()) {
          sound.playSe("paste");
          if (FX && FX.motion) {
            newlyAdded.forEach((p) => {
              const slot = SLOT_RECTS[p.slotIndex];
              const rank = getRankBySlotIndex(p.slotIndex);
              if (slot) FX.motion.spawnWindFlyIn(p, slot, rank, 460 + (p.slotIndex % 6) * 55);
            });
          }
        }
        savePersistentState();
        addLog("[一括テスト] モック24名で現ROUND盤面を満席化（歴代・本日の大海賊王記録は保護）");
        updateAdminSummary();
        reportStateIfObs(true);
        break;
      }

      case "unlock_audio":
        sound.unlock();
        bgLooper.unlockAudio();
        break;

      case "update_setting":
        if (typeof cmd.blockRefollow === "boolean") appState.blockRefollow = cmd.blockRefollow;
        if (typeof cmd.giftTriggerMode === "string") appState.giftTriggerMode = cmd.giftTriggerMode;
        if (typeof cmd.forcedEvictSlot === "string") appState.forcedEvictSlot = cmd.forcedEvictSlot;
        if (typeof cmd.muted === "boolean") sound.muted = cmd.muted;
        if (typeof cmd.masterVolume === "number") sound.masterVolume = cmd.masterVolume;
        if (typeof cmd.seVolume === "number") sound.seVolume = cmd.seVolume;
        if (typeof cmd.enableBgVideoAudio === "boolean") appState.enableBgVideoAudio = cmd.enableBgVideoAudio;
        if (typeof cmd.bgVideoVolume === "number") appState.bgVideoVolume = cmd.bgVideoVolume;
        if (typeof cmd.bgCrossfadeSec === "number") appState.bgCrossfadeSec = cmd.bgCrossfadeSec;
        if (typeof cmd.bgTrimEndSec === "number") appState.bgTrimEndSec = cmd.bgTrimEndSec;

        sound.syncOptionalBgmVolume();
        bgLooper.setParams(appState.bgCrossfadeSec, appState.bgTrimEndSec);
        bgLooper.setAudioConfig(appState.enableBgVideoAudio, appState.bgVideoVolume);
        syncBgLoopSlidersUI();
        syncBgAudioControlsUI();

        if (typeof cmd.lumaThreshold === "number") appState.lumaThreshold = cmd.lumaThreshold;
        if (typeof cmd.lumaSoftness === "number") appState.lumaSoftness = cmd.lumaSoftness;
        if (
          FX &&
          typeof FX.setLumaParams === "function" &&
          (typeof cmd.lumaThreshold === "number" || typeof cmd.lumaSoftness === "number")
        ) {
          FX.setLumaParams(appState.lumaThreshold, appState.lumaSoftness);
        }
        savePersistentState();
        syncMuteButtonUI();
        syncVolumeSlidersUI();
        reportStateIfObs(true);
        break;

      case "preview_cutin":
        enqueueGameAction({
          kind: "preview_cutin",
          direction: cmd.direction || "up",
          nickname: cmd.nickname || "麦わらのタロウ",
          bounty: cmd.bounty || 1500,
          avatarSeed: cmd.avatarSeed || 1
        });
        break;

      case "preview_se":
        if (shouldPlayLocalEffects() && cmd.seType) {
          sound.playSe(cmd.seType);
        }
        break;

      case "ws_reconnect":
        connectTikFinityWs(true);
        break;

      case "reload_obs":
        if (IS_OBS_MODE) window.location.reload();
        break;

      case "clear_queue":
        queueCancelEpoch++;
        actionQueue.length = 0;
        appState.hiddenBeforeFly.clear();
        if (appState.roundEndingInProgress) {
          appState.roundEndingInProgress = false;
          if (appState.roundRemainingMs <= 0) appState.roundRemainingMs = getRoundDurationMs();
        }
        if (FX && typeof FX.clearAllActiveEffects === "function") {
          FX.clearAllActiveEffects();
        }
        addLog("[操作] 待機中および再生中の演出キューを消去しました", "warn");
        updateAdminBadges();
        updateRoundStatusUI();
        reportStateIfObs(true);
        break;

      case "reset_refollow":
        appState.followedUsers.clear();
        savePersistentState();
        addLog("[操作] フォロー済み履歴をリセットしました", "warn");
        updateAdminSummary();
        reportStateIfObs(true);
        break;

      case "reset_all":
        boardResetEpoch++;
        queueCancelEpoch++;
        actionQueue.length = 0;
        appState.posters = [];
        appState.bountyOrderSeq = 1;
        appState.followedUsers.clear();
        appState.slotHighlights.clear();
        appState.rewriteWipes.clear();
        appState.hiddenBeforeFly.clear();
        appState.roundEndingInProgress = false;
        if (appState.roundRemainingMs <= 0) {
          appState.roundRemainingMs = getRoundDurationMs();
        }
        comboTracker.clear();
        seenMsgIds.clear();
        if (FX && typeof FX.clearAllActiveEffects === "function") {
          FX.clearAllActiveEffects();
        }
        savePersistentState();
        addLog("[盤面リセット] 現ROUNDの手配書とフォロー履歴をリセットしました（歴代大海賊王・本日の大海賊王は保持）", "warn");
        updateAdminSummary();
        reportStateIfObs(true);
        break;

      default:
        break;
    }
  }

  // =========================================================================
  // 11. 2D Canvas ステージ・左上タイマー・3大海賊王・七武海1列盤面描画
  // =========================================================================
  const canvas = byId("board-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  function resizeStage() {
    const viewport = byId("stage-viewport");
    const holder = byId("stage-scale-holder");
    const container = byId("stage-container");
    if (!viewport || !holder || !container) return;

    const availW = viewport.clientWidth;
    const availH = viewport.clientHeight;
    const baseW = CFG.stage.width;
    const baseH = CFG.stage.height;

    const scale = Math.max(0.1, Math.min(availW / baseW, availH / baseH));
    holder.style.width = `${Math.floor(baseW * scale)}px`;
    holder.style.height = `${Math.floor(baseH * scale)}px`;
    container.style.transform = `scale(${scale})`;
  }

  function drawFallbackBerryMark(c, cx, cy, size, color) {
    c.save();
    c.fillStyle = color;
    c.strokeStyle = color;
    c.font = `900 ${Math.round(size)}px Georgia, "Times New Roman", serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("B", cx, cy);
    c.lineWidth = Math.max(1.4, size * 0.10);
    c.beginPath();
    c.moveTo(cx, cy - size * 0.62);
    c.lineTo(cx, cy + size * 0.62);
    c.stroke();
    c.restore();
  }

  function drawImageCover(c, img, dx, dy, dw, dh) {
    const iw = img.naturalWidth || img.width || dw;
    const ih = img.naturalHeight || img.height || dh;
    if (iw <= 0 || ih <= 0) {
      c.drawImage(img, dx, dy, dw, dh);
      return;
    }
    const targetRatio = dw / dh;
    const srcRatio = iw / ih;
    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;
    if (srcRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) * 0.5;
    } else {
      sh = iw / targetRatio;
      sy = (ih - sh) * 0.36;
    }
    c.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function drawFallbackPirateAvatar(c, x, y, w, h, seed, isColor) {
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();

    const hue = (seed * 47) % 360;
    const grad = c.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, isColor ? `hsl(${hue}, 42%, 30%)` : "#595959");
    grad.addColorStop(1, isColor ? `hsl(${hue}, 48%, 16%)` : "#2b2b2b");
    c.fillStyle = grad;
    c.fillRect(x, y, w, h);

    const cx = x + w / 2;
    const cy = y + h * 0.55;
    const headR = Math.min(w, h) * 0.28;

    c.fillStyle = isColor ? `hsl(${(hue + 180) % 360}, 45%, 28%)` : "#3a3a3a";
    c.beginPath();
    c.ellipse(cx, y + h * 1.04, w * 0.38, h * 0.34, 0, Math.PI, 0, false);
    c.fill();

    c.fillStyle = isColor ? "#f0c9a0" : "#bdbdbd";
    c.beginPath();
    c.arc(cx, cy, headR, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = isColor ? "#d9a636" : "#8c8c8c";
    c.beginPath();
    c.ellipse(cx, cy - headR * 0.68, headR * 1.55, headR * 0.32, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(cx, cy - headR * 0.68, headR * 0.98, Math.PI, 0, false);
    c.fill();
    c.fillStyle = isColor ? "#b82921" : "#454545";
    c.fillRect(cx - headR * 0.95, cy - headR * 0.82, headR * 1.9, headR * 0.2);

    c.restore();
  }

  function drawStageBackground(c, timeSec) {
    const W = CFG.stage.width;
    const H = CFG.stage.height;

    if (bgLooper.isShowingVideo()) {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "rgba(18, 12, 7, 0.22)";
      c.fillRect(0, 0, W, H);
      return;
    }

    if (loadedImages.bgPirateShip) {
      c.drawImage(loadedImages.bgPirateShip, 0, 0, W, H);
      c.fillStyle = "rgba(18, 12, 7, 0.20)";
      c.fillRect(0, 0, W, H);
      return;
    }

    const skyGrad = c.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, "#0e2238");
    skyGrad.addColorStop(0.38, "#183d5c");
    skyGrad.addColorStop(0.66, "#10324d");
    skyGrad.addColorStop(1, "#15100c");
    c.fillStyle = skyGrad;
    c.fillRect(0, 0, W, H);

    for (let layer = 0; layer < 4; layer++) {
      const baseY = 690 + layer * 185;
      c.fillStyle = `rgba(22, 68, 98, ${0.22 + layer * 0.06})`;
      c.beginPath();
      c.moveTo(0, H);
      for (let x = 0; x <= W; x += 40) {
        const wave = Math.sin(x * 0.012 + timeSec * (1.1 + layer * 0.25) + layer) * (10 + layer * 4);
        c.lineTo(x, baseY + wave);
      }
      c.lineTo(W, H);
      c.closePath();
      c.fill();
    }
  }

  function drawDiamondMark(c, cx, cy, r, color) {
    c.save();
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(cx, cy - r);
    c.lineTo(cx + r, cy);
    c.lineTo(cx, cy + r);
    c.lineTo(cx - r, cy);
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawMiniCrown(c, cx, cy, size, color) {
    c.save();
    c.fillStyle = color;
    c.strokeStyle = "#2b1603";
    c.lineWidth = 1.5;
    const w = size;
    const h = size * 0.72;
    c.beginPath();
    c.moveTo(cx - w, cy + h * 0.6);
    c.lineTo(cx - w * 1.1, cy - h * 0.5);
    c.lineTo(cx - w * 0.42, cy + h * 0.1);
    c.lineTo(cx, cy - h * 0.8);
    c.lineTo(cx + w * 0.42, cy + h * 0.1);
    c.lineTo(cx + w * 1.1, cy - h * 0.5);
    c.lineTo(cx + w, cy + h * 0.6);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }

  function drawRankBanners(c) {
    if (!CFG.stage.showRankRibbons) return;
    const stageW = CFG.stage.width;

    CFG.layout.rankRibbons.forEach((rb) => {
      const rank = RANK_MAP.get(rb.rankId);
      if (!rank) return;

      const isKing = rb.style === "crown_bar";
      const barW = rb.width || (isKing ? 316 : stageW - 64);
      const barH = rb.height || (isKing ? 44 : 42);
      const barX = typeof rb.x === "number" ? rb.x : Math.round((stageW - barW) / 2);
      const barY = rb.y;
      const midX = barX + barW * 0.5;
      const midY = barY + barH * 0.5;
      const fontSize = rb.fontSize || (isKing ? 24 : 28);

      c.save();

      c.fillStyle = "rgba(8, 4, 1, 0.55)";
      c.fillRect(barX + 3, barY + 4, barW, barH);

      const bgGrad = c.createLinearGradient(barX, barY, barX, barY + barH);
      bgGrad.addColorStop(0, rank.bannerBgTop || "rgba(42, 26, 14, 0.94)");
      bgGrad.addColorStop(1, rank.bannerBgBottom || "rgba(20, 12, 6, 0.96)");
      c.fillStyle = bgGrad;
      c.fillRect(barX, barY, barW, barH);

      c.strokeStyle = rank.accentColor;
      c.lineWidth = isKing ? 3.2 : 2.7;
      c.strokeRect(barX, barY, barW, barH);

      c.strokeStyle = "rgba(255, 240, 200, 0.28)";
      c.lineWidth = 1.0;
      c.strokeRect(barX + 4, barY + 4, barW - 8, barH - 8);

      if (barW <= 380) {
        drawMiniCrown(c, barX + 21, midY + 1, 10.5, "#ffd859");
        drawMiniCrown(c, barX + barW - 21, midY + 1, 10.5, "#ffd859");
      } else {
        const sidePad = 46;
        const lineLen = 240;
        c.strokeStyle = rank.accentColor;
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(barX + sidePad, midY);
        c.lineTo(barX + sidePad + lineLen, midY);
        c.moveTo(barX + barW - sidePad, midY);
        c.lineTo(barX + barW - sidePad - lineLen, midY);
        c.stroke();

        drawDiamondMark(c, barX + sidePad + lineLen + 12, midY, 6, rank.accentColor);
        drawDiamondMark(c, barX + barW - sidePad - lineLen - 12, midY, 6, rank.accentColor);
      }

      const maxTextW = barW <= 380 ? (barW - 68) : (barW - 120);
      c.font = `900 ${fontSize}px "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo", serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.strokeStyle = "#120902";
      c.lineWidth = isKing ? 5.8 : 5.0;
      c.lineJoin = "round";
      c.strokeText(rank.name, midX, midY + 1, maxTextW);

      if (isKing) {
        const tg = c.createLinearGradient(0, barY + 6, 0, barY + barH - 6);
        tg.addColorStop(0, "#fffbe0");
        tg.addColorStop(0.5, "#ffe066");
        tg.addColorStop(1, "#e69c18");
        c.fillStyle = tg;
      } else {
        c.fillStyle = "#fff3d6";
      }
      c.fillText(rank.name, midX, midY + 1, maxTextW);

      c.restore();
    });
  }

  function drawSpecialPirateKingPedestal(c, cfgBlock, recordPoster, effectTier, nowPerfMs) {
    if (!cfgBlock || cfgBlock.enabled === false) return;

    const isAllTime = effectTier === "all_time_king";
    const hRect = cfgBlock.headerRect || { x: 36, y: 168, width: 316, height: 44, fontSize: 25 };
    const pRect = cfgBlock.posterRect || { x: 101, y: 218, width: 186, height: 236 };
    const fontSize = hRect.fontSize || (isAllTime ? 26 : 25);
    const titleText = cfgBlock.titleLabel || (isAllTime ? "歴代大海賊王" : "本日の大海賊王");

    c.save();
    c.fillStyle = "rgba(8, 4, 1, 0.58)";
    c.fillRect(hRect.x + 3, hRect.y + 4, hRect.width, hRect.height);

    const hGrad = c.createLinearGradient(hRect.x, hRect.y, hRect.x, hRect.y + hRect.height);
    if (isAllTime) {
      hGrad.addColorStop(0, "#5e360a");
      hGrad.addColorStop(0.5, "#2b1605");
      hGrad.addColorStop(1, "#140902");
    } else {
      hGrad.addColorStop(0, "#5c240c");
      hGrad.addColorStop(0.5, "#2e1105");
      hGrad.addColorStop(1, "#160702");
    }
    c.fillStyle = hGrad;
    c.fillRect(hRect.x, hRect.y, hRect.width, hRect.height);

    if (isAllTime) {
      const hue = Math.floor((nowPerfMs * 0.05) % 360);
      c.strokeStyle = `hsla(${hue}, 92%, 74%, 0.92)`;
      c.lineWidth = 3.5;
      c.strokeRect(hRect.x, hRect.y, hRect.width, hRect.height);
      c.strokeStyle = "#ffe880";
      c.lineWidth = 1.4;
      c.strokeRect(hRect.x + 3.5, hRect.y + 3.5, hRect.width - 7, hRect.height - 7);
    } else {
      c.strokeStyle = "#ffda66";
      c.lineWidth = 3.2;
      c.strokeRect(hRect.x, hRect.y, hRect.width, hRect.height);
      c.strokeStyle = "rgba(255, 242, 195, 0.34)";
      c.lineWidth = 1.1;
      c.strokeRect(hRect.x + 3.5, hRect.y + 3.5, hRect.width - 7, hRect.height - 7);
    }

    const hMidX = hRect.x + hRect.width * 0.5;
    const hMidY = hRect.y + hRect.height * 0.5;
    drawMiniCrown(c, hRect.x + 22, hMidY + 1, 11, isAllTime ? "#fff3a8" : "#ffe066");
    drawMiniCrown(c, hRect.x + hRect.width - 22, hMidY + 1, 11, isAllTime ? "#fff3a8" : "#ffe066");

    c.font = `900 ${fontSize}px "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo", serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.strokeStyle = "#120701";
    c.lineWidth = 5.6;
    c.lineJoin = "round";
    c.strokeText(titleText, hMidX, hMidY + 1, hRect.width - 68);

    const tg = c.createLinearGradient(0, hRect.y + 5, 0, hRect.y + hRect.height - 5);
    if (isAllTime) {
      tg.addColorStop(0, "#ffffff");
      tg.addColorStop(0.45, "#fff099");
      tg.addColorStop(1, "#f0a818");
    } else {
      tg.addColorStop(0, "#fffdf0");
      tg.addColorStop(0.48, "#ffe26b");
      tg.addColorStop(1, "#e68a15");
    }
    c.fillStyle = tg;
    c.fillText(titleText, hMidX, hMidY + 1, hRect.width - 68);
    c.restore();

    if (recordPoster && Number(recordPoster.bounty) > 0) {
      const kingRank = getPirateKingRank();
      const virtualSlot = {
        slotIndex: -1,
        rowIndex: 0,
        colIndex: 0,
        rankId: "pirate_king",
        rankName: titleText,
        tierOrder: isAllTime ? 6 : 5,
        x: pRect.x,
        y: pRect.y,
        width: pRect.width,
        height: pRect.height
      };
      drawWantedPoster(c, virtualSlot, recordPoster, kingRank, nowPerfMs, true, false, effectTier);
    } else {
      c.save();
      c.fillStyle = "rgba(20, 13, 7, 0.48)";
      c.fillRect(pRect.x, pRect.y, pRect.width, pRect.height);

      c.setLineDash([7, 6]);
      c.strokeStyle = isAllTime ? "rgba(255, 230, 135, 0.50)" : "rgba(255, 205, 105, 0.44)";
      c.lineWidth = 2.0;
      c.strokeRect(pRect.x + 2, pRect.y + 2, pRect.width - 4, pRect.height - 4);
      c.setLineDash([]);

      drawMiniCrown(c, pRect.x + pRect.width * 0.5, pRect.y + pRect.height * 0.40, 18, "rgba(255, 222, 125, 0.42)");

      c.font = '900 18px "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif';
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "rgba(255, 224, 145, 0.58)";
      c.fillText(cfgBlock.emptyNameLabel || "未達成", pRect.x + pRect.width * 0.5, pRect.y + pRect.height * 0.60);
      c.restore();
    }
  }

  function drawRoundTimerArea(c, nowPerfMs) {
    const rCfg = CFG.round;
    if (!rCfg || rCfg.enabled === false) return;

    const rect = rCfg.timerPanelRect || { x: 36, y: 28, width: 284, height: 118 };
    const fullMs = getRoundDurationMs();
    const remMs = Math.max(0, Math.min(fullMs, appState.roundRemainingMs));
    const remSec = Math.ceil(remMs / 1000);
    const warnSec = Number(rCfg.warningThresholdSec) || 60;
    const isWarn = !appState.roundPaused && remSec <= warnSec;
    const pulse = 0.5 + 0.5 * Math.sin(nowPerfMs * 0.012);

    c.save();

    c.fillStyle = "rgba(8, 4, 1, 0.58)";
    c.fillRect(rect.x + 3, rect.y + 4, rect.width, rect.height);

    const bgGrad = c.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.height);
    if (isWarn) {
      bgGrad.addColorStop(0, "#5c140e");
      bgGrad.addColorStop(1, "#240604");
    } else {
      bgGrad.addColorStop(0, "#3d2410");
      bgGrad.addColorStop(1, "#180d05");
    }
    c.fillStyle = bgGrad;
    c.fillRect(rect.x, rect.y, rect.width, rect.height);

    c.strokeStyle = isWarn
      ? `rgba(255, ${Math.round(110 + pulse * 100)}, 75, 0.96)`
      : "#eab646";
    c.lineWidth = isWarn ? 3.4 : 2.8;
    c.strokeRect(rect.x, rect.y, rect.width, rect.height);

    c.strokeStyle = "rgba(255, 240, 200, 0.26)";
    c.lineWidth = 1.0;
    c.strokeRect(rect.x + 4, rect.y + 4, rect.width - 8, rect.height - 8);

    const midX = rect.x + rect.width * 0.5;

    const headLabel = appState.roundPaused
      ? `ROUND ${appState.roundNumber} [一時停止]`
      : `ROUND ${appState.roundNumber} 残り時間`;
    c.font = '900 17px "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.strokeStyle = "#120701";
    c.lineWidth = 4.4;
    c.lineJoin = "round";
    c.strokeText(headLabel, midX, rect.y + 23);
    c.fillStyle = appState.roundPaused ? "#ffd175" : "#ffe699";
    c.fillText(headLabel, midX, rect.y + 23);

    const timeStr = formatTimerMmSs(remMs);
    c.font = `900 46px ${NUM_FONT_FAMILY}`;
    c.strokeStyle = "#0d0401";
    c.lineWidth = 6.8;
    c.strokeText(timeStr, midX, rect.y + 64);

    const numGrad = c.createLinearGradient(0, rect.y + 40, 0, rect.y + 88);
    if (isWarn) {
      numGrad.addColorStop(0, "#ffffff");
      numGrad.addColorStop(0.45, "#ffb399");
      numGrad.addColorStop(1, "#ff4d2e");
    } else {
      numGrad.addColorStop(0, "#ffffff");
      numGrad.addColorStop(0.5, "#ffe680");
      numGrad.addColorStop(1, "#e09a1e");
    }
    c.fillStyle = numGrad;
    c.fillText(timeStr, midX, rect.y + 64);

    const barX = rect.x + 18;
    const barY = rect.y + rect.height - 20;
    const barW = rect.width - 36;
    const barH = 9;
    const ratio = clamp01(remMs / fullMs);

    c.fillStyle = "#0d0703";
    c.fillRect(barX, barY, barW, barH);

    if (ratio > 0) {
      const fillGrad = c.createLinearGradient(barX, barY, barX + barW, barY);
      if (isWarn) {
        fillGrad.addColorStop(0, "#ff4229");
        fillGrad.addColorStop(1, "#ffc266");
      } else {
        fillGrad.addColorStop(0, "#d98a16");
        fillGrad.addColorStop(0.6, "#ffd454");
        fillGrad.addColorStop(1, "#fff5b8");
      }
      c.fillStyle = fillGrad;
      c.fillRect(barX + 1, barY + 1, Math.max(2, (barW - 2) * ratio), barH - 2);
    }

    c.strokeStyle = "rgba(255, 224, 140, 0.55)";
    c.lineWidth = 1.1;
    c.strokeRect(barX, barY, barW, barH);

    c.restore();
  }

  function drawEmptyPosterSlot(c, slot) {
    c.save();
    c.fillStyle = "rgba(20, 14, 9, 0.38)";
    c.fillRect(slot.x, slot.y, slot.width, slot.height);

    c.setLineDash([6, 6]);
    c.strokeStyle = "rgba(196, 162, 114, 0.36)";
    c.lineWidth = 1.6;
    c.strokeRect(slot.x + 2, slot.y + 2, slot.width - 4, slot.height - 4);
    c.setLineDash([]);

    c.fillStyle = "rgba(226, 198, 155, 0.42)";
    c.font = `900 ${Math.max(13, Math.round(slot.width * 0.12))}px ${NUM_FONT_FAMILY}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(`#${slot.slotIndex + 1}`, slot.x + slot.width / 2, slot.y + slot.height * 0.43);
    c.font = `800 ${Math.max(10, Math.round(slot.width * 0.082))}px sans-serif`;
    c.fillText(slot.rankName, slot.x + slot.width / 2, slot.y + slot.height * 0.58, slot.width - 10);
    c.restore();
  }

  function drawWantedPoster(c, slot, poster, rank, nowPerfMs, isOverlayCard = false, isSliding = false, specialTier = null) {
    const { x, y, width: w, height: h } = slot;
    const tpl = getPosterTemplate();
    const hasTemplateImg = Boolean(loadedImages.posterPaperBase);
    const art = (FX && FX.posterArt) ? FX.posterArt : null;
    const customFrame = getCustomProcessedFrameForRank(rank);

    const actualBounty = Number(poster.bounty) || 0;
    const animatedBounty = (!isOverlayCard && FX && FX.motion)
      ? FX.motion.getAnimatedBounty(poster.userKey, actualBounty, nowPerfMs)
      : actualBounty;

    let rewriteProgress = -1;
    if (!isOverlayCard) {
      const rw = appState.rewriteWipes.get(poster.userKey);
      if (rw) {
        const t = (nowPerfMs - rw.startMs) / rw.durationMs;
        if (t >= 1) appState.rewriteWipes.delete(poster.userKey);
        else if (t >= 0) rewriteProgress = t;
      }
    }

    c.save();

    if (isSliding) {
      c.fillStyle = "rgba(8, 5, 2, 0.54)";
      c.fillRect(x + 6, y + 8, w, h);
    } else {
      c.fillStyle = "rgba(9, 5, 2, 0.38)";
      c.fillRect(x + 3, y + 4, w, h);
    }

    if (hasTemplateImg) {
      c.drawImage(loadedImages.posterPaperBase, x, y, w, h);
    } else {
      const pGrad = c.createLinearGradient(x, y, x + w, y + h);
      pGrad.addColorStop(0, rank.paperTint || "#dec69c");
      pGrad.addColorStop(0.55, "#cfb282");
      pGrad.addColorStop(1, "#b89662");
      c.fillStyle = pGrad;
      c.fillRect(x, y, w, h);

      c.fillStyle = "#2b1a0e";
      c.font = `900 ${Math.max(13, Math.round(h * 0.115))}px Georgia, "Times New Roman", serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("WANTED", x + w * 0.5, y + h * 0.125, w * 0.86);

      c.font = `800 ${Math.max(8, Math.round(h * 0.048))}px Georgia, serif`;
      c.fillText("DEAD OR ALIVE", x + w * 0.5, y + h * 0.676, w * 0.82);

      drawFallbackBerryMark(c, x + w * 0.132, y + h * tpl.bountyArea.centerY, Math.max(11, h * 0.072), "#2b1a0e");

      c.font = `900 ${Math.max(7, Math.round(h * 0.044))}px Georgia, serif`;
      c.textAlign = "right";
      c.fillText("MARINE", x + w * 0.93, y + h * 0.935);
    }

    if (art && typeof art.drawLuxuryPosterSurface === "function") {
      art.drawLuxuryPosterSurface(c, x, y, w, h, rank, actualBounty, nowPerfMs, poster.avatarSeed || 1, specialTier);
    }

    const photoX = Math.floor(x + w * tpl.photoBox.x);
    const photoY = Math.floor(y + h * tpl.photoBox.y);
    const photoW = Math.ceil(w * tpl.photoBox.w);
    const photoH = Math.ceil(h * tpl.photoBox.h);

    const avatarImg = getOrLoadAvatarImage(poster.avatarUrl) || loadedImages.defaultAvatar;
    c.save();
    c.beginPath();
    c.rect(photoX, photoY, photoW, photoH);
    c.clip();
    if (!rank.avatarColor) {
      c.filter = "grayscale(100%) contrast(1.08)";
    }
    let drawnExternal = false;
    if (avatarImg) {
      try {
        drawImageCover(c, avatarImg, photoX, photoY, photoW, photoH);
        drawnExternal = true;
      } catch (_e) {
        drawnExternal = false;
      }
    }
    if (!drawnExternal) {
      drawFallbackPirateAvatar(c, photoX, photoY, photoW, photoH, poster.avatarSeed || 1, Boolean(rank.avatarColor));
    }
    c.restore();

    if (art && typeof art.drawLuxuryPhotoBezel === "function") {
      art.drawLuxuryPhotoBezel(c, photoX, photoY, photoW, photoH, rank, actualBounty, specialTier);
    } else {
      c.strokeStyle = "#1f130a";
      c.lineWidth = 1.4;
      c.strokeRect(photoX, photoY, photoW, photoH);
    }

    if (art && typeof art.drawPosterNameAndBounty === "function") {
      art.drawPosterNameAndBounty(
        c,
        x,
        y,
        w,
        h,
        poster.nickname || "名無しの海賊",
        animatedBounty,
        actualBounty,
        rewriteProgress,
        nowPerfMs
      );
    }

    if (art && typeof art.drawOrnateRankFrame === "function") {
      art.drawOrnateRankFrame(c, x, y, w, h, rank, actualBounty, customFrame, nowPerfMs, specialTier);
    } else {
      c.strokeStyle = rank.borderColor || "#7a5f40";
      c.lineWidth = 2.4;
      c.strokeRect(x + 1, y + 1, w - 2, h - 2);
    }

    if (!isOverlayCard && slot.slotIndex >= 0) {
      const hl = appState.slotHighlights.get(slot.slotIndex);
      if (hl && hl.untilMs > nowPerfMs) {
        const alpha = Math.max(0, Math.min(1, (hl.untilMs - nowPerfMs) / 900)) * 0.55;
        c.strokeStyle = hl.type === "paste"
          ? `rgba(255, 232, 130, ${alpha + 0.3})`
          : `rgba(120, 245, 170, ${alpha + 0.3})`;
        c.lineWidth = 5;
        c.strokeRect(x + 2, y + 2, w - 4, h - 4);
      } else if (hl) {
        appState.slotHighlights.delete(slot.slotIndex);
      }
    }

    c.restore();
  }

  const drawOverlayPosterBridge = (c, localSlot, posterSnap, rank, nowPerfMs) => {
    drawWantedPoster(c, localSlot, posterSnap, rank, nowPerfMs, true, false, null);
  };

  function renderFrame(nowPerfMs) {
    bgLooper.tick(nowPerfMs);
    tickRoundTimer(nowPerfMs);

    if (ctx) {
      const timeSec = nowPerfMs * 0.001;
      const shake = (FX && FX.motion) ? FX.motion.getShakeOffset(nowPerfMs) : { x: 0, y: 0 };

      ctx.save();
      if (shake.x !== 0 || shake.y !== 0) {
        ctx.translate(shake.x, shake.y);
      }

      drawStageBackground(ctx, timeSec);
      drawRoundTimerArea(ctx, nowPerfMs);
      drawRankBanners(ctx);

      const slidingQueue = [];
      const stationaryQueue = [];

      for (let i = 0; i < SLOT_RECTS.length; i++) {
        const slot = SLOT_RECTS[i];
        const poster = appState.posters[i];
        if (!poster) {
          drawEmptyPosterSlot(ctx, slot);
          continue;
        }

        const hideUntil = appState.hiddenBeforeFly.get(poster.userKey) || 0;
        const isWaitingTear = hideUntil > nowPerfMs;
        const isMidFlight = Boolean(FX && FX.motion && FX.motion.isPosterMidFlight(poster.userKey, nowPerfMs));

        if (isWaitingTear || isMidFlight) {
          drawEmptyPosterSlot(ctx, slot);
          continue;
        }

        const rank = getRankBySlotIndex(i);
        const isSliding = Boolean(FX && FX.motion && FX.motion.reorderMap && FX.motion.reorderMap.has(poster.userKey));

        if (isSliding) {
          drawEmptyPosterSlot(ctx, slot);
          const visualSlot = FX.motion.getVisualSlotRect(poster.userKey, slot, nowPerfMs);
          slidingQueue.push({ visualSlot, poster, rank });
        } else {
          stationaryQueue.push({ slot, poster, rank });
        }
      }

      const specialKingsCtx = {
        allTime: (CFG.greatPirateKing && CFG.greatPirateKing.enabled !== false && appState.greatPirateKing)
          ? { poster: appState.greatPirateKing, rect: CFG.greatPirateKing.posterRect }
          : null,
        daily: (CFG.dailyPirateKing && CFG.dailyPirateKing.enabled !== false && appState.dailyGreatKing)
          ? { poster: appState.dailyGreatKing, rect: CFG.dailyPirateKing.posterRect }
          : null
      };

      if (FX && FX.motion) {
        FX.motion.renderBoardUnderlay(ctx, appState.posters, SLOT_RECTS, nowPerfMs, specialKingsCtx);
      }

      // 左：歴代大海賊王 ／ 右：本日の大海賊王（中央の現ROUNDの海賊王と同サイズ・段階別エフェクト）
      drawSpecialPirateKingPedestal(ctx, CFG.greatPirateKing, appState.greatPirateKing, "all_time_king", nowPerfMs);
      drawSpecialPirateKingPedestal(ctx, CFG.dailyPirateKing, appState.dailyGreatKing, "daily_king", nowPerfMs);

      for (let i = 0; i < stationaryQueue.length; i++) {
        const item = stationaryQueue[i];
        drawWantedPoster(ctx, item.slot, item.poster, item.rank, nowPerfMs, false, false, null);
      }
      for (let i = 0; i < slidingQueue.length; i++) {
        const item = slidingQueue[i];
        drawWantedPoster(ctx, item.visualSlot, item.poster, item.rank, nowPerfMs, false, true, null);
      }

      if (FX && FX.motion) {
        FX.motion.renderBoardOverlay(ctx, nowPerfMs, drawOverlayPosterBridge);
      }

      ctx.restore();
    }
    window.requestAnimationFrame(renderFrame);
  }

  // =========================================================================
  // 12. 管理パネルUI構築・大海賊王2種の復元＆手動設定・ベリー補填
  // =========================================================================
  function setBadge(id, text, styleClass) {
    const el = byId(id);
    if (!el) return;
    el.textContent = text;
    el.className = `status-badge ${styleClass}`;
  }

  function updateAdminBadges() {
    if (IS_OBS_MODE) return;

    setBadge(
      "badge-sync-server",
      appState.serverOnline ? "接続中 (OK)" : "未接続",
      appState.serverOnline ? "badge-ok" : "badge-off"
    );

    setBadge(
      "badge-obs-status",
      appState.obsOnline ? "接続中 (OK)" : "未検出",
      appState.obsOnline ? "badge-ok" : "badge-off"
    );

    if (appState.syncMode === "remote") {
      setBadge(
        "badge-ws-status",
        appState.obsOnline
          ? (appState.wsConnected ? "本番WS接続中" : "本番WS待機")
          : "remote待機",
        appState.wsConnected ? "badge-ok" : "badge-neutral"
      );
    } else {
      setBadge(
        "badge-ws-status",
        appState.wsStatusText,
        appState.wsConnected ? "badge-ok" : "badge-warn"
      );
    }

    setBadge("badge-queue-count", `${actionQueue.length} 件`, "badge-neutral");

    const warnBox = byId("sync-warning-box");
    if (!warnBox) return;

    const warnings = [];
    if (window.location.protocol === "file:") {
      warnings.push("file:/// 直開きが検出されました。透過処理やJSON保存APIが動作しないため、start.bat 経由で開いてください。");
    }
    if (!appState.serverOnline) {
      warnings.push("この端末の保存場所が使えません。ブラウザの設定（サイトのデータ保存）を確認してください。");
    } else if (appState.syncMode === "remote" && !appState.obsOnline) {
      warnings.push("現在 remote モードですが、本番画面が開かれていません。同じブラウザで「本番画面を開く」を押すか、1画面で使う時は off にしてください。");
    } else if (appState.syncMode === "mirror") {
      warnings.push("mirror モードでは管理画面と本番画面の両方で処理を実行します。実配信の TikFinity 受信時は remote モードを推奨します。");
    }

    if (warnings.length > 0) {
      warnBox.textContent = warnings.join(" / ");
      warnBox.hidden = false;
    } else {
      warnBox.hidden = true;
    }
  }

  function updateRoundStatusUI() {
    if (IS_OBS_MODE) return;

    const bar = byId("round-status-bar");
    if (bar) {
      const pauseTag = appState.roundPaused ? " [一時停止中]" : "";
      bar.textContent = `ROUND ${appState.roundNumber} | 残り時間: ${formatTimerMmSs(appState.roundRemainingMs)}${pauseTag}`;
    }

    const pauseBtn = byId("btn-round-toggle-pause");
    if (pauseBtn) {
      pauseBtn.textContent = appState.roundPaused ? "タイマー再開" : "タイマー一時停止";
    }

    const recBox = byId("kings-records-status");
    if (recBox) {
      const allK = appState.greatPirateKing;
      const allBak = appState.greatPirateKingBackup;
      const dayK = appState.dailyGreatKing;
      const dayRes = appState.dailyGreatKingRestorable;

      const allLine = allK
        ? `歴代大海賊王: ${allK.nickname} (${formatBountyNumber(allK.bounty)}B)`
        : (allBak
          ? `歴代大海賊王: 未達成（復元可能バックアップ: ${allBak.nickname} / ${formatBountyNumber(allBak.bounty)}B）`
          : "歴代大海賊王: 未達成");

      const resHint = dayRes
        ? `${dayRes.nickname} / ${formatBountyNumber(dayRes.bounty)}B`
        : "なし";
      const dayLine = dayK
        ? `本日の大海賊王: ${dayK.nickname} (${formatBountyNumber(dayK.bounty)}B) [復元保持: ${resHint}]`
        : `本日の大海賊王: 未達成（復元待機データ: ${resHint}）`;

      recBox.innerHTML = "";
      const d1 = document.createElement("div");
      d1.textContent = allLine;
      const d2 = document.createElement("div");
      d2.textContent = dayLine;
      recBox.appendChild(d1);
      recBox.appendChild(d2);
    }
  }

  function updateCompensateUserSelectUI() {
    if (IS_OBS_MODE) return;
    const sel = byId("select-compensate-user");
    if (!sel) return;

    const nextSig = appState.posters
      .map((p, idx) => `${idx}:${p.userKey}:${p.nickname}:${p.bounty}`)
      .join("|");

    if (nextSig === lastCompensateListSig) return;
    if (document.activeElement === sel && appState.posters.length > 0 && lastCompensateListSig !== "") {
      return;
    }
    lastCompensateListSig = nextSig;

    const prevSelected = sel.value;
    sel.innerHTML = "";

    if (appState.posters.length === 0) {
      const emptyOpt = document.createElement("option");
      emptyOpt.value = "";
      emptyOpt.textContent = "（現在掲載中のリスナーはいません）";
      sel.appendChild(emptyOpt);
      return;
    }

    let restored = false;
    appState.posters.forEach((p, idx) => {
      const rank = getRankBySlotIndex(idx);
      const opt = document.createElement("option");
      opt.value = p.userKey;
      opt.textContent = `${String(idx + 1).padStart(2, "0")}位 [${rank.name}] ${p.nickname} (${formatBountyNumber(p.bounty)}B)`;
      if (p.userKey === prevSelected) {
        opt.selected = true;
        restored = true;
      }
      sel.appendChild(opt);
    });

    if (!restored && sel.options.length > 0) {
      sel.options[0].selected = true;
    }
  }

  function updateAdminSummary(overrideFollowCount, overrideQueueLen) {
    if (IS_OBS_MODE) return;
    const countsEl = byId("summary-counts");
    const followCount = typeof overrideFollowCount === "number"
      ? overrideFollowCount
      : appState.followedUsers.size;
    if (countsEl) {
      countsEl.textContent = `掲載: ${appState.posters.length} / ${CFG.rules.maxPosters}枚 | フォロー記録: ${followCount}人`;
    }
    if (typeof overrideQueueLen === "number") {
      setBadge("badge-queue-count", `${overrideQueueLen} 件`, "badge-neutral");
    }

    const bar = byId("rank-summary-bar");
    if (bar) {
      const king = appState.posters[0] ? appState.posters[0].nickname : "-";
      const yonkoCnt = Math.max(0, Math.min(4, appState.posters.length - 1));
      const shichiCnt = Math.max(0, Math.min(7, appState.posters.length - 5));
      const rookieCnt = Math.max(0, Math.min(12, appState.posters.length - 12));
      bar.textContent = `現ROUND海賊王: ${king} | 四皇: ${yonkoCnt}/4 | 七武海: ${shichiCnt}/7 | ルーキー: ${rookieCnt}/12`;
    }

    updateRoundStatusUI();
    updateCompensateUserSelectUI();
  }

  function renderAdminLogs() {
    if (IS_OBS_MODE) return;
    const listEl = byId("event-log-list");
    if (!listEl) return;
    listEl.innerHTML = "";
    appState.logs.forEach((entry) => {
      const li = document.createElement("li");
      if (entry.level === "warn") li.className = "log-warn";
      else if (entry.level === "rankup") li.className = "log-rankup";
      else if (entry.level === "rankdown") li.className = "log-rankdown";
      li.textContent = `[${entry.time}] ${entry.text}`;
      listEl.appendChild(li);
    });
  }

  function syncMuteButtonUI() {
    const btn = byId("btn-toggle-mute");
    if (btn) btn.textContent = sound.muted ? "ミュート: ON" : "ミュート: OFF";
  }

  function syncVolumeSlidersUI() {
    const mSlider = byId("slider-master-vol");
    const mVal = byId("val-master-vol");
    const sSlider = byId("slider-se-vol");
    const sVal = byId("val-se-vol");
    const mPct = Math.round(sound.masterVolume * 100);
    const sPct = Math.round(sound.seVolume * 100);
    if (mSlider) mSlider.value = String(mPct);
    if (mVal) mVal.textContent = `${mPct}%`;
    if (sSlider) sSlider.value = String(sPct);
    if (sVal) sVal.textContent = `${sPct}%`;
  }

  function syncBgAudioControlsUI() {
    const chk = byId("chk-bg-video-audio");
    const slider = byId("slider-bg-vol");
    const valEl = byId("val-bg-vol");
    const pct = Math.round(appState.bgVideoVolume * 100);
    if (chk) chk.checked = Boolean(appState.enableBgVideoAudio);
    if (slider) slider.value = String(pct);
    if (valEl) valEl.textContent = `${pct}%`;
  }

  function syncBgLoopSlidersUI() {
    const cfSlider = byId("slider-bg-crossfade");
    const cfVal = byId("val-bg-crossfade");
    const trSlider = byId("slider-bg-trim");
    const trVal = byId("val-bg-trim");
    if (cfSlider) cfSlider.value = String(Math.round(appState.bgCrossfadeSec * 100));
    if (cfVal) cfVal.textContent = `${appState.bgCrossfadeSec.toFixed(2)}s`;
    if (trSlider) trSlider.value = String(Math.round(appState.bgTrimEndSec * 100));
    if (trVal) trVal.textContent = `${appState.bgTrimEndSec.toFixed(2)}s`;
  }

  function resolveSelectedMockUser(preferUnlisted = false) {
    const sel = byId("select-mock-user");
    const val = sel ? sel.value : "mock_user_01";
    const postedKeys = new Set(appState.posters.map((p) => p.userKey));

    if (preferUnlisted || val === "__unlisted__") {
      const unlisted = CFG.mockUsers.filter((u) => !postedKeys.has("uid:" + u.userId));
      if (unlisted.length > 0) {
        return unlisted[Math.floor(Math.random() * unlisted.length)];
      }
      const dynamicNum = Math.floor(100 + Math.random() * 900);
      return {
        userId: `mock_extra_${dynamicNum}`,
        uniqueId: `mock_extra_pirate_${dynamicNum}`,
        nickname: `新世界ルーキー${dynamicNum}号`,
        avatarSeed: (dynamicNum % 30) + 1
      };
    }

    if (val === "__posted__") {
      if (appState.posters.length > 0) {
        const p = appState.posters[Math.floor(Math.random() * appState.posters.length)];
        return {
          userId: p.userId || p.userKey.replace(/^uid:/, ""),
          uniqueId: p.uniqueId,
          nickname: p.nickname,
          avatarSeed: p.avatarSeed
        };
      }
    }

    return CFG.mockUsers.find((u) => u.userId === val) || CFG.mockUsers[0];
  }

  function runEvictionRngSimulation(trials) {
    const box = byId("sim-result-box");
    if (!box) return;
    const counts = new Array(12).fill(0);
    for (let i = 0; i < trials; i++) {
      const seed = ((Date.now() + i * 2654435761) ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0;
      const idx = seededIndex(seed, 12);
      counts[idx]++;
    }
    const ideal = (100 / 12).toFixed(2);
    const lines = [`[ルーキー12枠 (13位〜24位) ランダム剥がし抽選 ${trials}回検証 | 理論値 ${ideal}%]`];
    counts.forEach((cnt, i) => {
      const pct = ((cnt / trials) * 100).toFixed(1);
      lines.push(`  ${String(i + 13).padStart(2, " ")}位枠: ${String(cnt).padStart(4, " ")}回 (${pct}%)`);
    });
    box.textContent = lines.join("\n");
    box.hidden = false;
    addLog(`[確率検証] ルーキー12枠剥がし抽選 ${trials}回テスト完了`);
  }

  function submitCompensation(addAmount) {
    sound.unlock();
    bgLooper.unlockAudio();
    const sel = byId("select-compensate-user");
    const targetKey = sel ? String(sel.value || "").trim() : "";
    if (!targetKey) {
      addLog("[ベリー補填] 現在掲載中のリスナーがいないため補填できません", "warn");
      return;
    }
    const amount = Math.max(1, Math.floor(Number(addAmount) || 0));
    if (amount <= 0) return;

    dispatchControlAction({
      type: "compensate_bounty",
      userKey: targetKey,
      addBounty: amount
    });
  }

  function initAdminPanel() {
    if (IS_OBS_MODE) return;

    const mockSel = byId("select-mock-user");
    if (mockSel) {
      const optUnlisted = document.createElement("option");
      optUnlisted.value = "__unlisted__";
      optUnlisted.textContent = "★ 未掲載モックからランダム選出";
      mockSel.appendChild(optUnlisted);

      const optPosted = document.createElement("option");
      optPosted.value = "__posted__";
      optPosted.textContent = "★ 掲載中リスナーからランダム選出";
      mockSel.appendChild(optPosted);

      CFG.mockUsers.forEach((u, idx) => {
        const opt = document.createElement("option");
        opt.value = u.userId;
        opt.textContent = `${String(idx + 1).padStart(2, "0")}. ${u.nickname} (${u.userId})`;
        if (idx === 0) opt.selected = true;
        mockSel.appendChild(opt);
      });
    }

    const syncSel = byId("select-sync-mode");
    if (syncSel) {
      syncSel.value = appState.syncMode;
      syncSel.addEventListener("change", () => {
        appState.syncMode = syncSel.value;
        safeWriteJson(STORAGE_KEYS.syncMode, appState.syncMode);
        if (appState.syncMode === "remote") {
          disconnectTikFinityWs("remote待機");
        } else {
          connectTikFinityWs(false);
        }
        if (appState.syncMode === "off") {
          loadPersistentState();
        }
        lastRoundTickPerfMs = performance.now();
        sound.syncOptionalBgmVolume();
        bgLooper.unlockAudio();
        updateAdminBadges();
        updateAdminSummary();
        updateImageAssetDiagnosticUI();
        addLog(`操作モードを「${appState.syncMode}」に切り替えました`);
      });
    }

    const chkRefollow = byId("chk-block-refollow");
    if (chkRefollow) chkRefollow.checked = appState.blockRefollow;
    const selCombo = byId("select-gift-trigger-mode");
    if (selCombo) selCombo.value = appState.giftTriggerMode;
    syncMuteButtonUI();
    syncVolumeSlidersUI();
    syncBgAudioControlsUI();
    syncBgLoopSlidersUI();

    // ラウンドタイマー操作
    onEl("btn-round-toggle-pause", "click", () => {
      markControlEdited("roundTimer");
      dispatchControlAction({ type: "round_control", action: "toggle_pause" });
    });

    onEl("btn-round-finish-now", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      markControlEdited("roundTimer");
      dispatchControlAction({ type: "round_control", action: "finish_now" });
    });

    onEl("btn-round-test-10s", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      markControlEdited("roundTimer");
      dispatchControlAction({ type: "round_control", action: "set_remaining", remainingSec: 10 });
    });

    onEl("btn-round-reset-timer", "click", () => {
      markControlEdited("roundTimer");
      dispatchControlAction({ type: "round_control", action: "reset_timer" });
    });

    // 歴代大海賊王 ＆ 本日の大海賊王 ワンクリック復元・リセット・手動設定操作
    onEl("btn-restore-daily-king", "click", async () => {
      if (!appState.dailyGreatKingRestorable) {
        addLog("[復元] 本日の大海賊王の復元待機データがありません", "warn");
        return;
      }
      await requestRecordsMutation("restore_daily");
      addLog(`[復元完了] 本日の大海賊王「${appState.dailyGreatKing ? appState.dailyGreatKing.nickname : ""}」を復元しました`, "rankup");
    });

    onEl("btn-clear-daily-king", "click", async () => {
      if (window.confirm("本日の大海賊王の画面表示のみをクリアします（復元待機データは保持されます）。よろしいですか？")) {
        await requestRecordsMutation("clear_daily_active");
        addLog("[操作] 本日の大海賊王の画面表示をクリアしました（復元データは保持中）", "warn");
      }
    });

    onEl("btn-purge-daily-king", "click", async () => {
      if (window.confirm("本日の大海賊王（復元待機データを含む）を完全にリセットして未達成に戻しますか？")) {
        await requestRecordsMutation("purge_daily");
        addLog("[完全リセット] 本日の大海賊王および復元待機データを消去しました", "warn");
      }
    });

    onEl("btn-restore-alltime-king", "click", async () => {
      if (!appState.greatPirateKingBackup) {
        addLog("[復元] 歴代大海賊王のバックアップデータがありません", "warn");
        return;
      }
      await requestRecordsMutation("restore_all_time");
      addLog(`[復元完了] 歴代大海賊王「${appState.greatPirateKing ? appState.greatPirateKing.nickname : ""}」をバックアップから復元しました`, "rankup");
    });

    onEl("btn-reset-great-king", "click", async () => {
      if (window.confirm("歴代大海賊王の表示をリセットして未達成に戻しますか？（誤操作時はバックアップ復元ボタンで戻せます）")) {
        await requestRecordsMutation("reset_all_time", { purgeBackup: false });
        addLog("[リセット] 歴代大海賊王を未達成にリセットしました", "warn");
      }
    });

    onEl("btn-manual-king-save", "click", async () => {
      const targetSel = byId("select-manual-king-target");
      const nameInp = byId("input-manual-king-name");
      const bountyInp = byId("input-manual-king-bounty");

      const target = targetSel ? targetSel.value : "all_time";
      const nickname = (nameInp && nameInp.value.trim()) ? nameInp.value.trim() : "";
      const bounty = Math.floor(Number(bountyInp ? bountyInp.value : 0) || 0);

      if (!nickname || bounty <= 0) {
        addLog("[手動設定] リスナー名と 1 以上のベリー数を入力してください", "warn");
        if (nameInp && !nickname) nameInp.focus();
        return;
      }

      // 盤面に同名の実リスナー（非モック）がいる場合のみアイコン等を引き継ぎ、モック名と一致しても manual: として独立保存
      const matchedRealPoster = appState.posters.find(
        (p) => p && !isMockUserOrRecord(p) && p.nickname === nickname
      );
      const record = {
        userKey: matchedRealPoster ? matchedRealPoster.userKey : `manual:${nickname}`,
        userId: matchedRealPoster ? matchedRealPoster.userId : "",
        uniqueId: matchedRealPoster ? matchedRealPoster.uniqueId : "",
        nickname,
        avatarUrl: matchedRealPoster ? matchedRealPoster.avatarUrl : "",
        avatarSeed: matchedRealPoster ? matchedRealPoster.avatarSeed : hashStringToSeed(nickname),
        bounty,
        roundNumber: appState.roundNumber,
        achievedDate: todayDateKey(),
        updatedAtMs: Date.now()
      };

      const act = target === "daily" ? "set_daily" : "set_all_time";
      await requestRecordsMutation(act, { record });
      addLog(
        `[手動設定保存] ${target === "daily" ? "本日の大海賊王" : "歴代大海賊王"}を「${nickname} (${formatBountyNumber(bounty)}B)」に確定上書きしました`,
        "rankup"
      );
    });

    // 掲載中リスナー ベリー補填操作
    onEl("btn-compensate-apply", "click", () => {
      const inp = byId("input-compensate-bounty");
      const val = inp ? Number(inp.value) : 30;
      if (!Number.isFinite(val) || val < 1) {
        addLog("[ベリー補填] 加算ベリーには 1 以上の数値を入力してください", "warn");
        return;
      }
      submitCompensation(val);
    });

    document.querySelectorAll("[data-compensate-quick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const amt = Number(btn.getAttribute("data-compensate-quick") || 10);
        submitCompensation(amt);
      });
    });

    onEl("btn-unlock-audio", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      if (shouldPlayLocalEffects()) sound.playSe("rewrite");
      dispatchControlAction({ type: "unlock_audio" });
      addLog("音声アンロックを実行しました（本番画面へも解除通知を送信）");
    });

    onEl("btn-toggle-mute", "click", () => {
      markControlEdited("muted");
      sound.muted = !sound.muted;
      sound.syncOptionalBgmVolume();
      bgLooper.applyAudioMix(bgLooper.isCrossfading ? bgLooper.lastFadeT : 0);
      syncMuteButtonUI();
      updateImageAssetDiagnosticUI();
      dispatchControlAction({ type: "update_setting", muted: sound.muted });
    });

    onEl("chk-bg-video-audio", "change", (ev) => {
      markControlEdited("bgAudio");
      appState.enableBgVideoAudio = Boolean(ev.target.checked);
      bgLooper.unlockAudio();
      bgLooper.setAudioConfig(appState.enableBgVideoAudio, appState.bgVideoVolume);
      syncBgAudioControlsUI();
      dispatchControlAction({
        type: "update_setting",
        enableBgVideoAudio: appState.enableBgVideoAudio,
        bgVideoVolume: appState.bgVideoVolume
      });
    });

    onEl("slider-master-vol", "input", (ev) => {
      markControlEdited("masterVolume");
      sound.masterVolume = Number(ev.target.value) / 100;
      sound.syncOptionalBgmVolume();
      bgLooper.applyAudioMix(bgLooper.isCrossfading ? bgLooper.lastFadeT : 0);
      syncVolumeSlidersUI();
      dispatchControlAction({ type: "update_setting", masterVolume: sound.masterVolume });
    });

    onEl("slider-se-vol", "input", (ev) => {
      markControlEdited("seVolume");
      sound.seVolume = Number(ev.target.value) / 100;
      syncVolumeSlidersUI();
      dispatchControlAction({ type: "update_setting", seVolume: sound.seVolume });
    });

    onEl("slider-bg-vol", "input", (ev) => {
      markControlEdited("bgAudio");
      appState.bgVideoVolume = Number(ev.target.value) / 100;
      bgLooper.setAudioConfig(appState.enableBgVideoAudio, appState.bgVideoVolume);
      syncBgAudioControlsUI();
      dispatchControlAction({
        type: "update_setting",
        enableBgVideoAudio: appState.enableBgVideoAudio,
        bgVideoVolume: appState.bgVideoVolume
      });
    });

    onEl("slider-bg-crossfade", "input", (ev) => {
      markControlEdited("bgLoop");
      appState.bgCrossfadeSec = Number(ev.target.value) / 100;
      bgLooper.setParams(appState.bgCrossfadeSec, appState.bgTrimEndSec);
      syncBgLoopSlidersUI();
      dispatchControlAction({
        type: "update_setting",
        bgCrossfadeSec: appState.bgCrossfadeSec,
        bgTrimEndSec: appState.bgTrimEndSec
      });
    });

    onEl("slider-bg-trim", "input", (ev) => {
      markControlEdited("bgLoop");
      appState.bgTrimEndSec = Number(ev.target.value) / 100;
      bgLooper.setParams(appState.bgCrossfadeSec, appState.bgTrimEndSec);
      syncBgLoopSlidersUI();
      dispatchControlAction({
        type: "update_setting",
        bgCrossfadeSec: appState.bgCrossfadeSec,
        bgTrimEndSec: appState.bgTrimEndSec
      });
    });

    onEl("slider-luma-threshold", "input", (ev) => {
      markControlEdited("lumaKey");
      appState.lumaThreshold = Number(ev.target.value) / 100;
      dispatchControlAction({
        type: "update_setting",
        lumaThreshold: appState.lumaThreshold,
        lumaSoftness: appState.lumaSoftness
      });
    });

    onEl("slider-luma-softness", "input", (ev) => {
      markControlEdited("lumaKey");
      appState.lumaSoftness = Number(ev.target.value) / 100;
      dispatchControlAction({
        type: "update_setting",
        lumaThreshold: appState.lumaThreshold,
        lumaSoftness: appState.lumaSoftness
      });
    });

    onEl("btn-ws-reconnect", "click", () => {
      dispatchControlAction({ type: "ws_reconnect" });
    });

    onEl("btn-reload-obs", "click", () => {
      dispatchControlAction({ type: "reload_obs" });
      addLog("本番画面 (/obs) へ再読込コマンドを送信しました");
    });

    onEl("btn-clear-queue", "click", () => {
      dispatchControlAction({ type: "clear_queue" });
    });

    onEl("btn-reset-refollow", "click", () => {
      if (window.confirm("フォロー済み履歴（リフォロー防止記録）のみをリセットしますか？")) {
        dispatchControlAction({ type: "reset_refollow" });
      }
    });

    onEl("btn-reset-all", "click", () => {
      if (window.confirm("現ROUNDの全手配書データとフォロー履歴をリセットします（歴代大海賊王・本日の大海賊王は保持されます）。よろしいですか？")) {
        dispatchControlAction({ type: "reset_all" });
      }
    });

    onEl("chk-block-refollow", "change", (ev) => {
      markControlEdited("blockRefollow");
      appState.blockRefollow = Boolean(ev.target.checked);
      dispatchControlAction({ type: "update_setting", blockRefollow: appState.blockRefollow });
    });

    onEl("select-gift-trigger-mode", "change", (ev) => {
      markControlEdited("giftTriggerMode");
      appState.giftTriggerMode = ev.target.value;
      dispatchControlAction({ type: "update_setting", giftTriggerMode: appState.giftTriggerMode });
    });

    onEl("select-forced-evict-slot", "change", (ev) => {
      markControlEdited("forcedEvictSlot");
      appState.forcedEvictSlot = ev.target.value;
      dispatchControlAction({ type: "update_setting", forcedEvictSlot: appState.forcedEvictSlot });
    });

    document.querySelectorAll("[data-sim-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.unlock();
        bgLooper.unlockAudio();
        const act = btn.getAttribute("data-sim-action");
        const mockUser = resolveSelectedMockUser(false);
        if (act === "follow") {
          dispatchControlAction({
            type: "sim_packet",
            packet: {
              event: "follow",
              data: Object.assign({ msgId: `mock_msg_${Date.now()}_${Math.random()}` }, mockUser)
            }
          });
        } else if (act === "like") {
          const count = Number(btn.getAttribute("data-like-count") || 100);
          dispatchControlAction({
            type: "sim_packet",
            packet: {
              event: "like",
              data: Object.assign({
                msgId: `mock_msg_${Date.now()}_${Math.random()}`,
                likeCount: count
              }, mockUser)
            }
          });
        }
      });
    });

    document.querySelectorAll("[data-sim-gift]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.unlock();
        bgLooper.unlockAudio();
        const giftName = btn.getAttribute("data-sim-gift");
        const diamondCount = Math.max(1, Number(btn.getAttribute("data-sim-coins") || 1));
        const mockUser = resolveSelectedMockUser(false);
        dispatchControlAction({
          type: "sim_packet",
          packet: {
            event: "gift",
            data: Object.assign({
              msgId: `mock_gift_${Date.now()}_${Math.random()}`,
              giftName,
              diamondCount,
              giftType: 0,
              repeatCount: 1,
              repeatEnd: true
            }, mockUser)
          }
        });
      });
    });

    onEl("btn-sim-custom-gift", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      const nameInp = byId("input-sim-custom-gift-name");
      const coinInp = byId("input-sim-custom-gift-coins");
      const giftName = (nameInp && nameInp.value.trim()) ? nameInp.value.trim() : "未知の限定ギフト";
      const diamondCount = Math.max(1, Math.floor(Number(coinInp ? coinInp.value : 77) || 1));
      const mockUser = resolveSelectedMockUser(false);

      dispatchControlAction({
        type: "sim_packet",
        packet: {
          event: "gift",
          data: Object.assign({
            msgId: `mock_custom_gift_${Date.now()}_${Math.random()}`,
            giftName,
            diamondCount,
            giftType: 0,
            repeatCount: 1,
            repeatEnd: true
          }, mockUser)
        }
      });
    });

    onEl("btn-test-combo5", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      const mockUser = resolveSelectedMockUser(false);
      const groupId = `mock_grp_${Date.now()}`;
      for (let step = 1; step <= 5; step++) {
        const isEnd = step === 5;
        setTimeout(() => {
          dispatchControlAction({
            type: "sim_packet",
            packet: {
              event: "gift",
              data: Object.assign({
                msgId: `mock_combo_${groupId}_${step}`,
                groupId,
                giftName: "バラ",
                diamondCount: 1,
                giftType: 1,
                repeatCount: step,
                repeatEnd: isEnd
              }, mockUser)
            }
          });
        }, (step - 1) * 90);
      }
    });

    onEl("btn-test-misfire", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      const mockUser = resolveSelectedMockUser(false);
      dispatchControlAction({
        type: "sim_packet",
        packet: {
          event: "gift",
          data: Object.assign({
            msgId: `mock_similar_${Date.now()}`,
            giftName: "スーパーハートミー",
            diamondCount: 1,
            giftType: 0,
            repeatCount: 1,
            repeatEnd: true
          }, mockUser)
        }
      });
    });

    onEl("btn-fill-24", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      dispatchControlAction({ type: "fill_24" });
    });

    onEl("btn-test-newcomer-evict", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      const unlistedUser = resolveSelectedMockUser(true);
      dispatchControlAction({
        type: "sim_packet",
        packet: {
          event: "gift",
          data: Object.assign({
            msgId: `mock_evict_${Date.now()}_${Math.random()}`,
            giftName: "ハートミー",
            diamondCount: 1,
            giftType: 0,
            repeatCount: 1,
            repeatEnd: true
          }, unlistedUser)
        }
      });
    });

    onEl("btn-sim-evict-100", "click", () => runEvictionRngSimulation(100));
    onEl("btn-sim-evict-1000", "click", () => runEvictionRngSimulation(1000));

    onEl("btn-preview-rankup", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      const u = resolveSelectedMockUser(false);
      dispatchControlAction({
        type: "preview_cutin",
        direction: "up",
        nickname: u.nickname,
        bounty: 1500,
        avatarSeed: u.avatarSeed || 1
      });
    });

    onEl("btn-preview-rankdown", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      const u = resolveSelectedMockUser(false);
      dispatchControlAction({
        type: "preview_cutin",
        direction: "down",
        nickname: u.nickname,
        bounty: 180,
        avatarSeed: u.avatarSeed || 1
      });
    });

    onEl("btn-preview-round-result", "click", () => {
      sound.unlock();
      bgLooper.unlockAudio();
      const u = resolveSelectedMockUser(false);
      dispatchControlAction({
        type: "preview_cutin",
        direction: "round_result",
        nickname: u.nickname,
        bounty: 12500,
        avatarSeed: u.avatarSeed || 1
      });
    });

    document.querySelectorAll("[data-preview-se]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.unlock();
        bgLooper.unlockAudio();
        const seType = btn.getAttribute("data-preview-se");
        if (appState.syncMode === "remote" && !appState.obsOnline) {
          sound.playSe(seType, true);
        } else {
          dispatchControlAction({ type: "preview_se", seType });
        }
      });
    });

    updateAdminBadges();
    updateAdminSummary();
    updateImageAssetDiagnosticUI();
    renderAdminLogs();
  }

  // =========================================================================
  // 13. 起動シーケンス
  // =========================================================================
  function bootstrap() {
    const autoUnlockHandler = () => {
      sound.unlock();
      bgLooper.unlockAudio();
    };
    window.addEventListener("pointerdown", autoUnlockHandler, { passive: true });
    window.addEventListener("keydown", autoUnlockHandler, { passive: true });

    sound.preloadAllWavs();

    const imgs = (CFG.assets && CFG.assets.images) || {};
    preloadOptionalImage("bgPirateShip", imgs.bgPirateShip);
    preloadOptionalImage("posterPaperBase", imgs.posterPaperBase);
    preloadOptionalImage("defaultAvatar", imgs.defaultAvatar);
    preloadOptionalImage("framePirateKing", imgs.framePirateKing);
    preloadOptionalImage("frameYonko", imgs.frameYonko);
    preloadOptionalImage("frameShichibukai", imgs.frameShichibukai);
    preloadOptionalImage("frameRookie", imgs.frameRookie);

    loadPersistentState();
    setupOptionalBackgroundVideo();
    sound.probeOptionalJingles();

    resizeStage();
    window.addEventListener("resize", resizeStage);

    initAdminPanel();

    initSyncHandshake().finally(() => {
      setInterval(pollSyncEvents, CFG.sync.pollIntervalMs || 220);
      if (IS_OBS_MODE) {
        reportStateIfObs(true);
        setInterval(() => reportStateIfObs(false), CFG.sync.stateReportIntervalMs || 1500);
      }
    });

    connectTikFinityWs(false);
    if (window.PIRATE_CLOUD) {
      window.PIRATE_CLOUD.attach({
        isObs: IS_OBS_MODE,
        ingest: handleIncomingTikFinityPacket,
        isAuthoritative: isAuthoritativePage,
        reconnectTikFinity: () => connectTikFinityWs(true),
        setStatus: (connected, text) => {
          appState.wsConnected = Boolean(connected);
          appState.wsStatusText = String(text || "");
          updateAdminBadges();
        },
        log: (text, level) => addLog(text, level || "info")
      });
    }
    window.requestAnimationFrame(renderFrame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();