/**
 * 海賊手配書 - 設定の単一ソース (config.js ?v=17)
 * - 3大海賊王（左:歴代大海賊王 / 中央:現ROUNDの海賊王 / 右:本日の大海賊王）同サイズ(186×236)＆下部説明廃止
 * - 七武海7枠の1列横並び化(140×174：ルーキー128×154より大型＆豪華維持)
 * - ルーキー微上げ＋上部余白拡大(168px)＆空いた左上にラウンドタイマー移設
 * - 数字フォント拡大(fontHeightRatio: 0.132)＆10,000以上で名前・金額レインボー化
 */
(function (global) {
  "use strict";

  const GAME_CONFIG = {
    meta: {
      gameId: "pirate_wanted_board",
      title: "海賊手配書",
      subtitle: "PIRATE BOUNTY BOARD",
      version: "1.6.0",
      assetVersion: 17
    },

    // 1. ステージ解像度・拡大した上部余白・下部コメント安全領域・背景ループ設定（縦型 9:16 固定）
    stage: {
      width: 1080,
      height: 1920,
      currencyName: "ベリー",
      headerTitle: "",
      headerSubTitle: "",
      showTopHeader: false,
      showRankRibbons: true,
      topSafeMarginPx: 168,           // 七武海1列化で開けた上部余白（Y=0〜168、左上にタイマー配置）
      commentSafeBottomPx: 588,       // ルーキー微上げ後の下部コメント開放領域（Y=1332〜1920 を完全開放）
      bgLoopCrossfadeSec: 1.40,
      bgLoopTrimEndSec: 0.00
    },

    // 1-B. 手配書ベース画像テンプレート座標（数字の視認性向上＆フォント拡大調整済み）
    // ※ WANTED / DEAD OR ALIVE / 左下ベリー記号 / MARINE は画像側の文字を活かし上から重ねません
    posterTemplate: {
      photoBox: {
        x: 0.086,
        y: 0.215,
        w: 0.844,
        h: 0.417
      },
      nameArea: {
        centerX: 0.495,
        centerY: 0.761,
        maxWidthRatio: 0.82,
        fontHeightRatio: 0.104
      },
      bountyArea: {
        centerX: 0.556,
        centerY: 0.865,
        maxWidthRatio: 0.74,
        fontHeightRatio: 0.132,       // 数字フォントを大きく拡大（極太ライニング数字と併用）
        numberSuffix: ""
      },
      showRankNumberBadge: false
    },

    // 1-C. 豪華フレーム・箔加工・多重オーラ・1,000B金文字・10,000Bレインボー文字設定
    luxury: {
      bountyThreshold: 1000,            // 金×極太黒ぶち豪華モチーフ発動金額（1,000以上）
      rainbowBountyThreshold: 10000,    // 名前＆手配金額レインボー化発動金額（10,000以上。※10,001超にする場合は 10001）
      enableOrnateFramesAllRanks: true,
      enablePosterFoilSheen: true,
      enableRichAuras: true,
      enableLuxuryTextPlaque: true
    },

    // 1-D. ラウンドタイマー＆リザルト設定（空いた上部余白の左上へ移設）
    round: {
      enabled: true,
      durationSec: 3600,                // 1時間（3600秒）
      warningThresholdSec: 60,          // 残り60秒以下で赤金カウントダウン強調
      resultCutinDurationMs: 4600,      // ラウンド終了時の当ラウンド海賊王リザルト表示時間
      emptyRoundCutinDurationMs: 2200,
      keepFollowHistoryAcrossRounds: true,
      timerPanelRect: {
        x: 36,
        y: 28,
        width: 284,
        height: 118
      }
    },

    // 1-E. 左：歴代大海賊王（再起動・日付変更でも永続保持＆復元可能・下部説明なし・最高峰エフェクト）
    greatPirateKing: {
      enabled: true,
      titleLabel: "歴代大海賊王",
      emptyNameLabel: "未達成",
      showSubLabel: false,              // 下部の説明バッジを完全廃止
      effectTier: "all_time_king",      // 最高峰エフェクト（現ROUND海賊王・本日の大海賊王より更に豪華）
      headerRect: {
        x: 36,
        y: 168,
        width: 316,
        height: 44,
        fontSize: 26
      },
      posterRect: {
        x: 101,
        y: 218,
        width: 186,                     // 現ROUNDの海賊王・本日の大海賊王と完全同サイズ
        height: 236
      }
    },

    // 1-F. 右：本日の大海賊王（ラウンドを跨いで保持・再起動で画面リセット・手動リセットまで復元可能）
    dailyPirateKing: {
      enabled: true,
      titleLabel: "本日の大海賊王",
      emptyNameLabel: "未達成",
      showSubLabel: false,              // 下部の説明バッジなし
      effectTier: "daily_king",         // 現ROUNDの海賊王より豪華、歴代大海賊王より少し控えめ
      resetOnServerRestart: true,       // 再起動時に画面表示をリセット（復元データは手動消去まで保持）
      resetAtMidnight: false,
      headerRect: {
        x: 728,
        y: 168,
        width: 316,
        height: 44,
        fontSize: 25
      },
      posterRect: {
        x: 793,
        y: 218,
        width: 186,                     // 現ROUNDの海賊王・歴代大海賊王と完全同サイズ
        height: 236
      }
    },

    // 2. 管理画面 ⇄ 本番画面(/obs) リアルタイム同期設定
    sync: {
      defaultMode: "off",
      pollIntervalMs: 220,
      stateReportIntervalMs: 1500,
      obsTimeoutMs: 4500,
      controlEditGuardMs: 600
    },

    // 3. TikFinity WebSocket 受信・リフォロー対策・重複防止設定
    tikfinity: {
      wsUrl: "ws://localhost:21213/",
      autoReconnect: true,
      reconnectIntervalMs: 3000,
      maxReconnectIntervalMs: 15000,

      msgIdCacheLimit: 500,

      giftTriggerMode: "every_count",
      comboTrackerTtlMs: 180000,
      comboTrackerMaxEntries: 300,

      blockRefollow: true,
      resetRefollowAtNewDay: false,
      resetBoardAtNewDay: false,

      logUnmatchedGifts: false,
      storagePrefix: "tehai_v1_"
    },

    // 4. ゲーム固有ルール設定
    rules: {
      maxPosters: 24,
      followBounty: 10,

      // 全ギフト対応（1コインあたり1ベリー / ハートミーのみ specialGifts で30ベリー特例）
      allGiftsByCoinEnabled: true,
      bountyPerCoin: 1,
      fallbackUnknownCoinBounty: 1,

      // いいね懸賞金（現在手配書が貼られているリスナーのみ100いいねごとに1ベリー加算）
      likesPerBounty: 100,
      likeBountyAmount: 1,
      likesCanCreatePoster: false,

      tieBreaker: "first_reached",

      // 24枚満席時の未掲載リスナー新規貼り付けルール
      evictionTargetRankId: "rookie",
      keepFollowHistoryOnEvict: true,

      // 称号変化カットインルール
      rankUpNotifyHighestOnly: true,
      rankUpCutinEnabled: true,
      initialHighRankCutinEnabled: true,
      initialHighRankMinTierOrder: 2,
      rankDownCutinEnabled: true,
      rankDownNotifyMode: "all_sequential"
    },

    // 5. 称号定義（上位順：合計 1 + 4 + 7 + 12 = 24枚）
    ranks: [
      {
        id: "pirate_king",
        name: "現ROUNDの海賊王",
        subLabel: "ROUND PIRATE KING",
        tierOrder: 4,
        startIndex: 0,
        count: 1,
        avatarColor: true,
        frameStyle: "king_gold",
        paperTint: "#f9e9c6",
        accentColor: "#ffd454",
        borderColor: "#d99b1e",
        bannerBgTop: "#4a2c0b",
        bannerBgBottom: "#241404",
        glowColor: "rgba(255, 198, 56, 0.78)",
        ornamentLevel: 4
      },
      {
        id: "yonko",
        name: "四皇",
        subLabel: "FOUR EMPERORS",
        tierOrder: 3,
        startIndex: 1,
        count: 4,
        avatarColor: true,
        frameStyle: "emperor_crimson",
        paperTint: "#f4e1ba",
        accentColor: "#ff8c5a",
        borderColor: "#b83b2e",
        bannerBgTop: "#451814",
        bannerBgBottom: "#210a08",
        glowColor: "rgba(255, 102, 51, 0.58)",
        ornamentLevel: 3
      },
      {
        id: "shichibukai",
        name: "七武海",
        subLabel: "SEVEN WARLORDS",
        tierOrder: 2,
        startIndex: 5,
        count: 7,
        avatarColor: true,
        frameStyle: "warlord_silver",
        paperTint: "#efdbb4",
        accentColor: "#8adaff",
        borderColor: "#4b749c",
        bannerBgTop: "#172d42",
        bannerBgBottom: "#0b1724",
        glowColor: "rgba(110, 195, 255, 0.45)",
        ornamentLevel: 2
      },
      {
        id: "rookie",
        name: "ルーキー",
        subLabel: "ROOKIES",
        tierOrder: 1,
        startIndex: 12,
        count: 12,
        avatarColor: false,
        frameStyle: "rookie_brass",
        paperTint: "#e4d0a9",
        accentColor: "#e2caa3",
        borderColor: "#8a6840",
        bannerBgTop: "#332619",
        bannerBgBottom: "#1a130c",
        glowColor: "rgba(0, 0, 0, 0)",
        ornamentLevel: 1
      }
    ],

    // 6. 盤面5段（全24枠）レイアウト座標
    // 上部168px余白＋中央「現ROUNDの海賊王(186×236)」＋四皇4枠(160×200)＋七武海1列7枠(140×174)＋ルーキー2段12枠(128×154)
    layout: {
      headerRect: { x: 40, y: 168, width: 1000, height: 0 },
      rankRibbons: [
        { rankId: "pirate_king", style: "crown_bar", x: 382, y: 168, height: 44, width: 316, fontSize: 24 },
        { rankId: "yonko", style: "bar", y: 470, height: 42, width: 1016, fontSize: 28 },
        { rankId: "shichibukai", style: "bar", y: 732, height: 42, width: 1040, fontSize: 28 },
        { rankId: "rookie", style: "bar", y: 968, height: 42, width: 1016, fontSize: 28 }
      ],
      rows: [
        { rowIndex: 0, rankId: "pirate_king", cols: 1, top: 218, posterWidth: 186, posterHeight: 236, gapX: 0 },
        { rowIndex: 1, rankId: "yonko", cols: 4, top: 518, posterWidth: 160, posterHeight: 200, gapX: 30 },
        { rowIndex: 2, rankId: "shichibukai", cols: 7, top: 780, posterWidth: 140, posterHeight: 174, gapX: 10 },
        { rowIndex: 3, rankId: "rookie", cols: 6, top: 1016, posterWidth: 128, posterHeight: 154, gapX: 18 },
        { rowIndex: 4, rankId: "rookie", cols: 6, top: 1178, posterWidth: 128, posterHeight: 154, gapX: 18 }
      ]
    },

    // 7. 特例固定ベリーギフト（完全一致のみ適用。ここ以外の全ギフトは 1コイン＝1ベリー で自動加算）
    specialGifts: [
      {
        key: "heart_me",
        label: "ハートミー",
        bounty: 30,
        giftIds: [],
        giftNames: ["ハートミー", "heart me", "heartme", "team heart"]
      }
    ],

    // 後方互換・コイン数既知ギフト参照テーブル
    gifts: [
      {
        key: "heart_me",
        label: "ハートミー",
        bounty: 30,
        coins: 1,
        isSpecialFixed: true,
        giftIds: [],
        giftNames: ["ハートミー", "heart me", "heartme", "team heart"]
      },
      {
        key: "rose",
        label: "バラ",
        bounty: 1,
        coins: 1,
        giftIds: [],
        giftNames: ["バラ", "ばら", "rose"]
      },
      {
        key: "finger_heart",
        label: "フィンガーハート",
        bounty: 5,
        coins: 5,
        giftIds: [],
        giftNames: ["フィンガーハート", "finger heart"]
      },
      {
        key: "rosa",
        label: "ローザ",
        bounty: 10,
        coins: 10,
        giftIds: [],
        giftNames: ["ローザ", "rosa"]
      },
      {
        key: "doughnut",
        label: "ドーナツ",
        bounty: 30,
        coins: 30,
        giftIds: [],
        giftNames: ["ドーナツ", "ドーナッツ", "doughnut", "donut"]
      },
      {
        key: "cracker",
        label: "クラッカー",
        bounty: 100,
        coins: 100,
        giftIds: [],
        giftNames: ["クラッカー", "party popper", "cracker", "confetti"]
      },
      {
        key: "corgi",
        label: "コーギー",
        bounty: 299,
        coins: 299,
        giftIds: [],
        giftNames: ["コーギー", "corgi"]
      },
      {
        key: "money_gun",
        label: "マネーガン",
        bounty: 500,
        coins: 500,
        giftIds: [],
        giftNames: ["マネーガン", "money gun", "moneygun"]
      },
      {
        key: "galaxy",
        label: "銀河",
        bounty: 1000,
        coins: 1000,
        giftIds: [],
        giftNames: ["銀河", "ギャラクシー", "galaxy"]
      },
      {
        key: "falcon",
        label: "ファルコン",
        bounty: 10999,
        coins: 10999,
        giftIds: [],
        giftNames: ["ファルコン", "falcon"]
      }
    ],

    // 8. 演出・モーション・WebGL Lumaキー透過設定
    effects: {
      flyInDurationMs: 820,
      tearOffDurationMs: 740,
      bountyRewriteDurationMs: 680,
      reorderDurationMs: 640,
      rankUpCutinDurationMs: 3400,
      rankDownCutinDurationMs: 2800,

      hitStopMs: 85,
      screenShakePx: 10,
      maxParticles: 380,

      maxEventQueueSize: 150,
      fastForwardQueueThreshold: 8,

      videoLumaKey: {
        enabled: true,
        threshold: 0.11,
        softness: 0.16,
        fallbackBlendMode: "screen"
      }
    },

    // 9. アセット参照パス
    assets: {
      images: {
        bgPirateShip: "./images/bg_pirate_ship.png",
        posterPaperBase: "./images/poster_paper_base.png",
        defaultAvatar: "./images/default_pirate_avatar.png",
        framePirateKing: "./images/frame_pirate_king.png",
        frameYonko: "./images/frame_yonko.png",
        frameShichibukai: "./images/frame_shichibukai.png",
        frameRookie: "./images/frame_rookie.png",
        emblemRankUp: "./images/emblem_rank_up.png",
        emblemRankDown: "./images/emblem_rank_down.png"
      },
      videos: {
        bgPirateShip: "./videos/bg_pirate_ship.mp4",
        cutinRankUp: "./videos/cutin_rank_up.mp4",
        cutinRankDown: "./videos/cutin_rank_down.mp4"
      },
      audio: {
        bgmMain: "./audio/bgm_pirate_voyage.mp3",
        jingleRankUp: "./audio/jingle_rank_up.mp3",
        jingleRankDown: "./audio/jingle_rank_down.mp3"
      }
    },

    // 10. 音声・./sounds/*.wav 効果音・背景ループ動画音声設定
    audio: {
      mutedByDefault: false,
      masterVolume: 0.80,
      seVolume: 0.85,
      enableBgVideoAudio: true,
      bgVideoVolume: 0.35,
      bgmVolume: 0.30,
      enableOptionalBgmFile: false
    },

    // 11. テストパネル用モックリスナー（全30名・全員 mock_ 接頭辞必須）
    mockUsers: [
      { userId: "mock_user_01", uniqueId: "mock_straw_taro", nickname: "麦わらのタロウ", avatarSeed: 1 },
      { userId: "mock_user_02", uniqueId: "mock_redhair_ken", nickname: "赤髪のケン", avatarSeed: 2 },
      { userId: "mock_user_03", uniqueId: "mock_sword_zoroa", nickname: "三刀流のゾロア", avatarSeed: 3 },
      { userId: "mock_user_04", uniqueId: "mock_navigator_nami", nickname: "航海士ナミコ", avatarSeed: 4 },
      { userId: "mock_user_05", uniqueId: "mock_sniper_uso", nickname: "狙撃王ウソ吉", avatarSeed: 5 },
      { userId: "mock_user_06", uniqueId: "mock_cook_san", nickname: "黒足のサン太", avatarSeed: 6 },
      { userId: "mock_user_07", uniqueId: "mock_doc_chop", nickname: "船医チョパ丸", avatarSeed: 7 },
      { userId: "mock_user_08", uniqueId: "mock_arch_robi", nickname: "考古学者ロビナ", avatarSeed: 8 },
      { userId: "mock_user_09", uniqueId: "mock_cyborg_fran", nickname: "鉄人フラン吉", avatarSeed: 9 },
      { userId: "mock_user_10", uniqueId: "mock_soul_broo", nickname: "鼻唄のブル蔵", avatarSeed: 10 },
      { userId: "mock_user_11", uniqueId: "mock_helmsman_jin", nickname: "操舵手ジン平", avatarSeed: 11 },
      { userId: "mock_user_12", uniqueId: "mock_flame_ace", nickname: "火拳のエースケ", avatarSeed: 12 },
      { userId: "mock_user_13", uniqueId: "mock_surgeon_law", nickname: "死の外科医ロウ", avatarSeed: 13 },
      { userId: "mock_user_14", uniqueId: "mock_magnet_kid", nickname: "磁気のキッド丸", avatarSeed: 14 },
      { userId: "mock_user_15", uniqueId: "mock_empress_hana", nickname: "海賊女帝ハンナ", avatarSeed: 15 },
      { userId: "mock_user_16", uniqueId: "mock_hawk_miha", nickname: "鷹の目のミホ", avatarSeed: 16 },
      { userId: "mock_user_17", uniqueId: "mock_sand_croco", nickname: "砂漠王クロコ", avatarSeed: 17 },
      { userId: "mock_user_18", uniqueId: "mock_clown_bug", nickname: "千両道化のバグ", avatarSeed: 18 },
      { userId: "mock_user_19", uniqueId: "mock_smoke_moku", nickname: "白猟のモク太", avatarSeed: 19 },
      { userId: "mock_user_20", uniqueId: "mock_phoenix_maru", nickname: "不死鳥マルコメ", avatarSeed: 20 },
      { userId: "mock_user_21", uniqueId: "mock_thunder_ene", nickname: "雷神エネルン", avatarSeed: 21 },
      { userId: "mock_user_22", uniqueId: "mock_flamingo_dofa", nickname: "天夜叉ドフラ", avatarSeed: 22 },
      { userId: "mock_user_23", uniqueId: "mock_mochi_kata", nickname: "シャーロット・カタ", avatarSeed: 23 },
      { userId: "mock_user_24", uniqueId: "mock_oni_yamato", nickname: "鬼姫ヤマトコ", avatarSeed: 24 },
      { userId: "mock_user_25", uniqueId: "mock_rookie_koby", nickname: "新兵コビ太", avatarSeed: 25 },
      { userId: "mock_user_26", uniqueId: "mock_rookie_helm", nickname: "見習いヘルメ", avatarSeed: 26 },
      { userId: "mock_user_27", uniqueId: "mock_rookie_barto", nickname: "人食いのバルト", avatarSeed: 27 },
      { userId: "mock_user_28", uniqueId: "mock_rookie_caven", nickname: "白馬のキャベン", avatarSeed: 28 },
      { userId: "mock_user_29", uniqueId: "mock_rookie_bon", nickname: "大喰らいボニ子", avatarSeed: 29 },
      { userId: "mock_user_30", uniqueId: "mock_rookie_urou", nickname: "怪僧ウルージョ", avatarSeed: 30 }
    ]
  };

  global.GAME_CONFIG = GAME_CONFIG;
})(typeof window !== "undefined" ? window : globalThis);