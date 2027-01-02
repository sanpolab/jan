/**
 * 海賊手配書 - 豪華フレーム・高視認性大型数字・10000B虹文字・3大海賊王段階オーラ・WebGL透過エンジン (fx-pirate.js ?v=17)
 * - 数字フォントを極太ライニング数字へ刷新＆大幅拡大（1000未満も明色外縁＋濃黒塗りで視認性強化）
 * - 懸賞金10,000以上の名前＆手配金額「アニメーション7色レインボー×極太黒ぶち＋虹彩リボン」描画
 * - 3大海賊王の段階別エフェクト（歴代大海賊王 ＞ 本日の大海賊王 ＞ 現ROUNDの海賊王）
 * - 七武海1列7枠横並び時の個別蒼銀オーラ＆サファイア宝飾立体フレーム最適化
 */
(function (global) {
  "use strict";

  const CFG = global.GAME_CONFIG;
  if (!CFG) {
    console.error("[PirateFX] config.js が先に読み込まれていません。");
    return;
  }

  const BOOT_CACHE_BUSTER = Date.now();
  const STAGE_W = (CFG.stage && CFG.stage.width) || 1080;
  const STAGE_H = (CFG.stage && CFG.stage.height) || 1920;
  const COMMENT_SAFE_BOTTOM = (CFG.stage && CFG.stage.commentSafeBottomPx) || 588;
  const SAFE_BOARD_MAX_Y = STAGE_H - COMMENT_SAFE_BOTTOM;
  const SAFE_AURA_MAX_Y = Math.min(STAGE_H, SAFE_BOARD_MAX_Y + 24);

  const NAME_FONT_FAMILY = '"Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo", sans-serif';
  const BOUNTY_NUM_FONT_FAMILY = '"Arial Black", "Segoe UI", "Helvetica Neue", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", Arial, sans-serif';

  // 極太黒ぶちの内側でも全色が鮮明に抜ける高輝度7色プリズムパレット
  const PRISM_RAINBOW_STOPS = [
    "#ff5268",
    "#ffaa33",
    "#fff552",
    "#4dff91",
    "#4de8ff",
    "#b880ff",
    "#ff5ce0"
  ];

  const RANK_MAP = new Map();
  (CFG.ranks || []).forEach((r) => {
    if (r && r.id) RANK_MAP.set(r.id, r);
  });

  const DEFAULT_TEMPLATE = {
    photoBox: { x: 0.086, y: 0.215, w: 0.844, h: 0.417 },
    nameArea: { centerX: 0.495, centerY: 0.761, maxWidthRatio: 0.82, fontHeightRatio: 0.104 },
    bountyArea: { centerX: 0.556, centerY: 0.865, maxWidthRatio: 0.74, fontHeightRatio: 0.132, numberSuffix: "" }
  };

  function getPosterTemplate() {
    return Object.assign({}, DEFAULT_TEMPLATE, CFG.posterTemplate || {});
  }

  function getLuxuryConfig() {
    const lx = CFG.luxury || {};
    const goldTh = Number.isFinite(Number(lx.bountyThreshold)) ? Number(lx.bountyThreshold) : 1000;
    const rainbowTh = Number.isFinite(Number(lx.rainbowBountyThreshold)) ? Number(lx.rainbowBountyThreshold) : 10000;
    return {
      bountyThreshold: goldTh,
      rainbowBountyThreshold: Math.max(goldTh, rainbowTh),
      enableOrnateFramesAllRanks: lx.enableOrnateFramesAllRanks !== false,
      enablePosterFoilSheen: lx.enablePosterFoilSheen !== false,
      enableRichAuras: lx.enableRichAuras !== false,
      enableLuxuryTextPlaque: lx.enableLuxuryTextPlaque !== false
    };
  }

  function isLuxuryBounty(bounty) {
    const lx = getLuxuryConfig();
    return (Number(bounty) || 0) >= lx.bountyThreshold;
  }

  function isRainbowBounty(bounty) {
    const lx = getLuxuryConfig();
    return (Number(bounty) || 0) >= lx.rainbowBountyThreshold;
  }

  function sampleRainbowColor(offset01) {
    const n = PRISM_RAINBOW_STOPS.length;
    const wrapped = ((offset01 % 1) + 1) % 1;
    const idx = Math.floor(wrapped * n) % n;
    return PRISM_RAINBOW_STOPS[idx];
  }

  function createAnimatedRainbowGradient(c, x0, y0, x1, y1, nowMs) {
    const grad = c.createLinearGradient(x0, y0, x1, y1);
    const phase = ((Number(nowMs) || 0) * 0.00052) % 1;
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      grad.addColorStop(ratio, sampleRainbowColor(ratio + phase));
    }
    return grad;
  }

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
    if (!url || global.location.protocol === "file:") return url;
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}cb=${BOOT_CACHE_BUSTER}`;
  }

  /**
   * 純黒背景（#000000）の装飾フレーム・紋章画像をアルファ透過Canvasへ変換し、外周の黒余白を自動トリミングします。
   */
  function prepareBlackKeyedAsset(img, exportDataUrl) {
    const iw = img.naturalWidth || img.width || 0;
    const ih = img.naturalHeight || img.height || 0;
    if (iw <= 0 || ih <= 0) {
      return { source: img, dataUrl: img.src, isAlphaKeyed: false };
    }

    try {
      const workCanvas = document.createElement("canvas");
      workCanvas.width = iw;
      workCanvas.height = ih;
      const wCtx = workCanvas.getContext("2d", { willReadFrequently: true });
      if (!wCtx) {
        return { source: img, dataUrl: img.src, isAlphaKeyed: false };
      }

      wCtx.drawImage(img, 0, 0, iw, ih);
      const imgData = wCtx.getImageData(0, 0, iw, ih);
      const data = imgData.data;

      let minX = iw;
      let minY = ih;
      let maxX = 0;
      let maxY = 0;
      let foundSolid = false;

      for (let y = 0; y < ih; y++) {
        const rowOffset = y * iw * 4;
        for (let x = 0; x < iw; x++) {
          const idx = rowOffset + x * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          if (a === 0) continue;

          const peak = Math.max(r, g, b);

          if (peak <= 16) {
            data[idx + 3] = 0;
          } else if (peak < 62) {
            const t = (peak - 16) / (62 - 16);
            data[idx + 3] = Math.round(t * a);
            const boost = 1 / Math.max(0.32, t);
            data[idx] = Math.min(255, Math.round(r * boost));
            data[idx] = Math.max(0, data[idx]);
            data[idx + 1] = Math.min(255, Math.round(g * boost));
            data[idx + 2] = Math.min(255, Math.round(b * boost));
          }

          if (peak > 44) {
            foundSolid = true;
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }

      wCtx.putImageData(imgData, 0, 0);

      let outCanvas = workCanvas;
      if (foundSolid && maxX > minX && maxY > minY) {
        const cropW = maxX - minX + 1;
        const cropH = maxY - minY + 1;
        const trimmed = document.createElement("canvas");
        trimmed.width = cropW;
        trimmed.height = cropH;
        const tCtx = trimmed.getContext("2d");
        if (tCtx) {
          tCtx.drawImage(workCanvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);
          outCanvas = trimmed;
        }
      }

      return {
        source: outCanvas,
        dataUrl: exportDataUrl ? outCanvas.toDataURL("image/png") : null,
        isAlphaKeyed: true
      };
    } catch (_err) {
      return { source: img, dataUrl: img.src, isAlphaKeyed: false };
    }
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function easeOutCubic(t) {
    const u = 1 - clamp(t, 0, 1);
    return 1 - u * u * u;
  }

  function easeOutBack(t) {
    const x = clamp(t, 0, 1);
    const c1 = 1.55;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  function easeInQuad(t) {
    const x = clamp(t, 0, 1);
    return x * x;
  }

  function formatBounty(num) {
    return Math.max(0, Math.floor(Number(num) || 0)).toLocaleString("ja-JP");
  }

  function byId(id) {
    return document.getElementById(id);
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

  // =========================================================================
  // 0. 共通豪華手配書アートエンジン (PirateFX.posterArt)
  // =========================================================================
  function drawFourPointStar(c, cx, cy, outerR, innerR, fillColor, strokeColor, lineW) {
    c.save();
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const ang = (i * Math.PI) / 4 - Math.PI / 2;
      const px = cx + Math.cos(ang) * r;
      const py = cy + Math.sin(ang) * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    if (strokeColor && lineW > 0) {
      c.strokeStyle = strokeColor;
      c.lineWidth = lineW;
      c.lineJoin = "round";
      c.stroke();
    }
    c.fillStyle = fillColor;
    c.fill();
    c.restore();
  }

  function drawFacetedGem(c, cx, cy, rx, ry, baseDark, mainColor, highlightColor, rimColor) {
    c.save();
    c.fillStyle = rimColor || "#241103";
    c.beginPath();
    c.moveTo(cx, cy - ry - 1.5);
    c.lineTo(cx + rx + 1.5, cy);
    c.lineTo(cx, cy + ry + 1.5);
    c.lineTo(cx - rx - 1.5, cy);
    c.closePath();
    c.fill();

    const g = c.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
    g.addColorStop(0, highlightColor);
    g.addColorStop(0.45, mainColor);
    g.addColorStop(1, baseDark);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(cx, cy - ry);
    c.lineTo(cx + rx, cy);
    c.lineTo(cx, cy + ry);
    c.lineTo(cx - rx, cy);
    c.closePath();
    c.fill();

    c.fillStyle = "rgba(255, 255, 255, 0.88)";
    c.beginPath();
    c.arc(cx - rx * 0.24, cy - ry * 0.26, Math.max(1.0, rx * 0.26), 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawMiniCrownOrnament(c, cx, cy, size, color, jewelColor) {
    c.save();
    c.fillStyle = color;
    c.strokeStyle = "#2b1603";
    c.lineWidth = Math.max(1.3, size * 0.13);
    c.lineJoin = "round";
    const w = size;
    const h = size * 0.74;
    c.beginPath();
    c.moveTo(cx - w, cy + h * 0.6);
    c.lineTo(cx - w * 1.12, cy - h * 0.48);
    c.lineTo(cx - w * 0.42, cy + h * 0.1);
    c.lineTo(cx, cy - h * 0.84);
    c.lineTo(cx + w * 0.42, cy + h * 0.1);
    c.lineTo(cx + w * 1.12, cy - h * 0.48);
    c.lineTo(cx + w, cy + h * 0.6);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = jewelColor || "#e61c2e";
    c.beginPath();
    c.arc(cx, cy + h * 0.18, Math.max(1.4, size * 0.16), 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  /**
   * 1. 手配書本体の高級箔押し光沢（フォイルシマー）＆ランク/特別王ティア別ビネット
   */
  function drawLuxuryPosterSurface(c, x, y, w, h, rank, bounty, nowMs, seed, specialTier) {
    const lx = getLuxuryConfig();
    if (!lx.enablePosterFoilSheen) return;

    const level = Number(rank && rank.ornamentLevel) || 1;
    const overGold = isLuxuryBounty(bounty);
    const overRainbow = isRainbowBounty(bounty);
    const isAllTime = specialTier === "all_time_king";
    const isDaily = specialTier === "daily_king";

    if (level <= 1 && !overGold && !isAllTime && !isDaily) {
      c.save();
      c.strokeStyle = "rgba(58, 36, 16, 0.24)";
      c.lineWidth = Math.max(2, w * 0.025);
      c.strokeRect(x + 2, y + 2, w - 4, h - 4);
      c.restore();
      return;
    }

    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();

    const edgeW = Math.max(6, Math.round(w * (isAllTime ? 0.09 : 0.075)));
    let edgeColor = "rgba(255, 215, 90, 0.22)";
    if (isAllTime || overRainbow) {
      const hue = Math.floor(((nowMs || 0) * 0.06) % 360);
      edgeColor = `hsla(${hue}, 92%, 72%, 0.22)`;
    } else if (isDaily) {
      edgeColor = "rgba(255, 228, 120, 0.26)";
    } else if (level === 3 && !overGold) {
      edgeColor = "rgba(255, 130, 65, 0.18)";
    } else if (level === 2 && !overGold) {
      edgeColor = "rgba(135, 215, 255, 0.18)";
    }
    c.strokeStyle = edgeColor;
    c.lineWidth = edgeW * 2;
    c.strokeRect(x, y, w, h);

    const periodMs = isAllTime ? 2350 : (isDaily ? 2650 : (level >= 4 ? 3050 : (level === 3 ? 3600 : 4200)));
    const phaseOffset = ((Number(seed) || 1) * 317) % periodMs;
    const cycle = (((nowMs || 0) + phaseOffset) % periodMs) / periodMs;
    const activeSpan = isAllTime ? 0.76 : 0.65;

    if (cycle <= activeSpan) {
      const p = cycle / activeSpan;
      const diagSpan = w + h * 0.85;
      const bandCenter = -h * 0.42 + diagSpan * p;
      const bandHalf = Math.max(22, w * (isAllTime ? 0.30 : 0.26));

      const gx0 = x + bandCenter - bandHalf;
      const gy0 = y - bandHalf * 0.6;
      const gx1 = x + bandCenter + bandHalf;
      const gy1 = y + bandHalf * 0.6;

      const sheenGrad = c.createLinearGradient(gx0, gy0, gx1, gy1);
      if (isAllTime || overRainbow) {
        sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
        sheenGrad.addColorStop(0.36, "rgba(255, 195, 235, 0.10)");
        sheenGrad.addColorStop(0.50, "rgba(255, 252, 220, 0.30)");
        sheenGrad.addColorStop(0.64, "rgba(165, 242, 255, 0.12)");
        sheenGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else {
        let sheenPeak = isDaily ? "rgba(255, 252, 210, 0.28)" : "rgba(255, 248, 196, 0.24)";
        if (level === 2 && !overGold) {
          sheenPeak = "rgba(230, 248, 255, 0.22)";
        } else if (level === 3 && !overGold) {
          sheenPeak = "rgba(255, 232, 185, 0.22)";
        }
        sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
        sheenGrad.addColorStop(0.42, "rgba(255, 250, 220, 0.07)");
        sheenGrad.addColorStop(0.50, sheenPeak);
        sheenGrad.addColorStop(0.58, "rgba(255, 250, 220, 0.07)");
        sheenGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      }

      c.fillStyle = sheenGrad;
      c.fillRect(x, y, w, h);
    }

    if (level >= 3 || overGold || isAllTime || isDaily) {
      const twinkle = 0.45 + 0.55 * Math.sin((nowMs || 0) * 0.0065 + (Number(seed) || 1));
      const dustAlpha = (0.30 + twinkle * 0.45).toFixed(2);
      const corners = [
        [x + w * 0.11, y + h * 0.065],
        [x + w * 0.89, y + h * 0.065],
        [x + w * 0.10, y + h * 0.935],
        [x + w * 0.90, y + h * 0.935]
      ];
      c.fillStyle = isAllTime
        ? `rgba(235, 252, 255, ${dustAlpha})`
        : `rgba(255, 238, 145, ${dustAlpha})`;
      corners.forEach(([dx, dy], idx) => {
        if ((idx + (Number(seed) || 0)) % 2 === 0 || level >= 4 || overGold || isAllTime || isDaily) {
          c.beginPath();
          c.arc(dx, dy, Math.max(1.4, w * 0.012), 0, Math.PI * 2);
          c.fill();
        }
      });
    }

    c.restore();
  }

  /**
   * 2. 写真枠（photoBox）の豪華二重金属ベゼル＆四隅リベット
   */
  function drawLuxuryPhotoBezel(c, px, py, pw, ph, rank, bounty, specialTier) {
    const lx = getLuxuryConfig();
    const level = Number(rank && rank.ornamentLevel) || 1;
    const overGold = isLuxuryBounty(bounty);
    const overRainbow = isRainbowBounty(bounty);
    const isAllTime = specialTier === "all_time_king";
    const isDaily = specialTier === "daily_king";

    c.save();

    c.strokeStyle = "rgba(12, 6, 2, 0.58)";
    c.lineWidth = 1.6;
    c.strokeRect(px + 0.8, py + 0.8, pw - 1.6, ph - 1.6);

    if (!lx.enablePosterFoilSheen) {
      c.strokeStyle = "#1f130a";
      c.lineWidth = 1.4;
      c.strokeRect(px, py, pw, ph);
      c.restore();
      return;
    }

    c.strokeStyle = "#1a0e05";
    c.lineWidth = (level >= 3 || overGold || isAllTime || isDaily) ? 3.3 : 2.5;
    c.strokeRect(px, py, pw, ph);

    let bGrad;
    if (isAllTime || overRainbow) {
      bGrad = createAnimatedRainbowGradient(c, px, py, px + pw, py + ph, performance.now());
    } else {
      bGrad = c.createLinearGradient(px, py, px + pw, py + ph);
      if (isDaily || level >= 4 || overGold) {
        bGrad.addColorStop(0, "#fff6bd");
        bGrad.addColorStop(0.35, "#f2b82c");
        bGrad.addColorStop(0.7, "#9c6308");
        bGrad.addColorStop(1, "#ffe580");
      } else if (level === 3) {
        bGrad.addColorStop(0, "#ffd78a");
        bGrad.addColorStop(0.5, "#cf4b32");
        bGrad.addColorStop(1, "#f5a742");
      } else if (level === 2) {
        bGrad.addColorStop(0, "#f5fbff");
        bGrad.addColorStop(0.5, "#6eb8e8");
        bGrad.addColorStop(1, "#d9f0ff");
      } else {
        bGrad.addColorStop(0, "#cfa76e");
        bGrad.addColorStop(0.5, "#785732");
        bGrad.addColorStop(1, "#b58b52");
      }
    }

    c.strokeStyle = bGrad;
    c.lineWidth = (level >= 3 || overGold || isAllTime || isDaily) ? 1.9 : 1.35;
    c.strokeRect(px, py, pw, ph);

    if (level >= 2 || overGold || isAllTime || isDaily) {
      const r = Math.max(1.7, Math.min(3.1, pw * 0.021));
      const pts = [
        [px + 1, py + 1],
        [px + pw - 1, py + 1],
        [px + 1, py + ph - 1],
        [px + pw - 1, py + ph - 1]
      ];
      pts.forEach(([cx, cy]) => {
        c.fillStyle = "#1a0d04";
        c.beginPath();
        c.arc(cx, cy, r + 0.8, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = isAllTime
          ? "#ffffff"
          : ((level === 2 && !overGold) ? "#e0f4ff" : "#ffe47a");
        c.beginPath();
        c.arc(cx, cy, r, 0, Math.PI * 2);
        c.fill();
      });
    }

    c.restore();
  }

  /**
   * 3. 全称号＆3大海賊王（歴代 ＞ 本日 ＞ 現ROUND）対応の豪華立体レリーフフレーム描画
   */
  function drawSpecialKingFrameAccents(c, x, y, w, h, specialTier, overGold, overRainbow, level, nowMs) {
    const t = Number(nowMs) || 0;
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.0072);
    const pulseAlt = 0.5 + 0.5 * Math.cos(t * 0.0064);

    if (specialTier === "all_time_king") {
      // 歴代大海賊王：外周プリズム金二重飾り＋四隅すべての大型プリズム＆黄金4芒星＋左右ダイヤ宝飾＋頂点インペリアル王冠
      const sr = Math.max(5.8, w * 0.056);
      const sTopL = sr * (0.88 + pulse * 0.34);
      const sTopR = sr * (0.88 + pulseAlt * 0.34);
      const sBotL = sr * (0.80 + pulseAlt * 0.30);
      const sBotR = sr * (0.80 + pulse * 0.30);

      const prismColA = sampleRainbowColor((t * 0.0004) % 1);
      const prismColB = sampleRainbowColor(((t * 0.0004) + 0.5) % 1);

      drawFourPointStar(c, x + 1, y + 1, sTopL, sTopL * 0.36, "#ffffff", "#1d0b02", 1.4);
      drawFourPointStar(c, x + w - 1, y + 1, sTopR, sTopR * 0.36, prismColA, "#1d0b02", 1.4);
      drawFourPointStar(c, x + 1, y + h - 1, sBotL, sBotL * 0.36, prismColB, "#1d0b02", 1.4);
      drawFourPointStar(c, x + w - 1, y + h - 1, sBotR, sBotR * 0.36, "#fff29c", "#1d0b02", 1.4);

      // 左右中央のプリズムダイヤ宝飾
      drawFacetedGem(c, x - 1, y + h * 0.5, 4.8, 6.8, "#1b1038", "#6be8ff", "#ffffff", "#1c0b02");
      drawFacetedGem(c, x + w + 1, y + h * 0.5, 4.8, 6.8, "#380d24", "#ff75d8", "#ffffff", "#1c0b02");

      // 上部センターの大型インペリアルクラウン（ダイヤ宝飾）
      drawMiniCrownOrnament(c, x + w * 0.5, y - 1, Math.max(11.5, w * 0.075), "#fff099", "#4de8ff");
      return;
    }

    if (specialTier === "daily_king") {
      // 本日の大海賊王：四隅のソーラーゴールド星スパーク＋上部ゴールドクラウン（歴代よりは控えめ・現ROUNDより豪華）
      const sr = Math.max(4.8, w * 0.046);
      drawFourPointStar(c, x + 2, y + 2, sr * (0.85 + pulse * 0.30), sr * 0.35, "#fff8c4", "#241102", 1.3);
      drawFourPointStar(c, x + w - 2, y + 2, sr * (0.85 + pulseAlt * 0.30), sr * 0.35, "#ffe066", "#241102", 1.3);
      drawFourPointStar(c, x + 2, y + h - 2, sr * 0.76, sr * 0.28, "#ffd954", "#241102", 1.2);
      drawFourPointStar(c, x + w - 2, y + h - 2, sr * 0.76, sr * 0.28, "#fff4ad", "#241102", 1.2);
      return;
    }

    // 現ROUNDの海賊王 または 1,000B/10,000B超え：上部2隅の星スパーク（10,000B超え時はプリズム色）
    if (level >= 4 || overGold) {
      const sr = Math.max(4.2, w * 0.040) * (0.82 + pulse * 0.30);
      const colL = overRainbow ? sampleRainbowColor((t * 0.0005) % 1) : "#fff7b8";
      const colR = overRainbow ? sampleRainbowColor(((t * 0.0005) + 0.35) % 1) : "#ffe066";
      drawFourPointStar(c, x + 2, y + 2, sr, sr * 0.36, colL, "#241102", 1.2);
      drawFourPointStar(c, x + w - 2, y + 2, sr * 0.88, sr * 0.32, colR, "#241102", 1.2);
    }
  }

  function drawOrnateRankFrame(c, x, y, w, h, rank, bounty, customFrameProcessed, nowMs, specialTier) {
    const lx = getLuxuryConfig();
    const level = Number(rank && rank.ornamentLevel) || 1;
    const overGold = isLuxuryBounty(bounty);
    const overRainbow = isRainbowBounty(bounty);

    if (customFrameProcessed && customFrameProcessed.source) {
      const padX = Math.round(w * 0.055);
      const padTop = Math.round(h * 0.024);
      const padBottom = Math.round(h * 0.022);
      c.save();
      if (!customFrameProcessed.isAlphaKeyed) {
        c.globalCompositeOperation = "screen";
      }
      c.drawImage(
        customFrameProcessed.source,
        x - padX,
        y - padTop,
        w + padX * 2,
        h + padTop + padBottom
      );
      c.restore();

      drawSpecialKingFrameAccents(c, x, y, w, h, specialTier, overGold, overRainbow, level, nowMs);
      return;
    }

    if (!lx.enableOrnateFramesAllRanks && level < 4 && !specialTier) {
      c.save();
      c.strokeStyle = rank.borderColor || "#7a5f40";
      c.lineWidth = level === 3 ? 3.4 : (level === 2 ? 2.6 : 1.5);
      c.strokeRect(x + 1, y + 1, w - 2, h - 2);
      c.restore();
      return;
    }

    c.save();

    let outerDark = "#211307";
    let stops = ["#d4ad6a", "#8c673a", "#5c4020", "#b88f52"];
    let innerTrim = overGold ? "#ffe066" : "rgba(235, 200, 140, 0.55)";
    let cornerFill = "#c99e5a";
    let gemDark = "#4a2c0a";
    let gemMain = "#e09f24";
    let gemLight = "#fff2a8";
    let railW = Math.max(2.6, w * 0.022);

    if (level >= 4 || specialTier === "all_time_king" || specialTier === "daily_king") {
      outerDark = "#261202";
      stops = specialTier === "all_time_king"
        ? ["#ffffff", "#ffe878", "#b87408", "#fff0a6", "#ffffff"]
        : ["#fff7b8", "#f7be2d", "#9e6006", "#ffd954", "#fff4a3"];
      innerTrim = "#fff6bd";
      cornerFill = "#ffd659";
      gemDark = specialTier === "all_time_king" ? "#162d59" : "#5e0611";
      gemMain = specialTier === "all_time_king" ? "#33ccff" : "#e6192e";
      gemLight = specialTier === "all_time_king" ? "#e6fbff" : "#ff9ea8";
      railW = Math.max(4.3, w * 0.032);
    } else if (level === 3) {
      outerDark = "#240805";
      stops = ["#ffe08a", "#d9482b", "#78150c", "#f09835", "#ffd678"];
      innerTrim = "#ffd46b";
      cornerFill = "#f5be49";
      gemDark = "#590707";
      gemMain = "#f2291b";
      gemLight = "#ffb09c";
      railW = Math.max(3.6, w * 0.028);
    } else if (level === 2) {
      // 七武海（1列7枠 140x174）：ルーキーとの格差が際立つ白銀×ロイヤルコバルト二重宝飾枠
      outerDark = "#081728";
      stops = ["#ffffff", "#88ccf7", "#2e5882", "#d4eeff", "#ffffff"];
      innerTrim = overGold ? "#ffe270" : "#c7ebff";
      cornerFill = overGold ? "#f5cb5c" : "#e0f2ff";
      gemDark = "#062b54";
      gemMain = "#00aaff";
      gemLight = "#c4f3ff";
      railW = Math.max(3.4, w * 0.026);
    } else if (overGold) {
      outerDark = "#241304";
      stops = ["#fff0a6", "#d99b26", "#7d510a", "#f2c14e"];
      innerTrim = "#ffe680";
      cornerFill = "#eab849";
      gemDark = "#542804";
      gemMain = "#ff9d1c";
      gemLight = "#fff2b3";
      railW = Math.max(2.9, w * 0.024);
    }

    c.strokeStyle = outerDark;
    c.lineWidth = railW + 2.4;
    c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

    let fGrad;
    if (overRainbow && specialTier === "all_time_king") {
      fGrad = createAnimatedRainbowGradient(c, x, y, x + w, y + h, nowMs);
    } else {
      fGrad = c.createLinearGradient(x, y, x + w, y + h);
      stops.forEach((col, i) => {
        fGrad.addColorStop(i / Math.max(1, stops.length - 1), col);
      });
    }
    c.strokeStyle = fGrad;
    c.lineWidth = railW;
    c.strokeRect(x + 1, y + 1, w - 2, h - 2);

    const inset = Math.max(3.1, railW * 0.95);
    c.strokeStyle = outerDark;
    c.lineWidth = 1.5;
    c.strokeRect(x + inset, y + inset, w - inset * 2, h - inset * 2);

    c.strokeStyle = overRainbow
      ? createAnimatedRainbowGradient(c, x, y + h, x + w, y, nowMs)
      : innerTrim;
    c.lineWidth = overRainbow ? 1.3 : 1.0;
    c.strokeRect(x + inset + 0.6, y + inset + 0.6, w - (inset + 0.6) * 2, h - (inset + 0.6) * 2);

    const armLen = Math.round(w * (level >= 4 ? 0.16 : (level === 3 ? 0.145 : (level === 2 ? 0.135 : 0.11))));
    const armThick = Math.max(3.3, railW * 1.28);
    const corners = [
      { cx: x, cy: y, dx: 1, dy: 1 },
      { cx: x + w, cy: y, dx: -1, dy: 1 },
      { cx: x, cy: y + h, dx: 1, dy: -1 },
      { cx: x + w, cy: y + h, dx: -1, dy: -1 }
    ];

    corners.forEach(({ cx, cy, dx, dy }) => {
      c.save();
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + dx * armLen, cy);
      c.lineTo(cx + dx * (armLen * 0.82), cy + dy * armThick);
      c.lineTo(cx + dx * armThick, cy + dy * armThick);
      c.lineTo(cx + dx * armThick, cy + dy * (armLen * 0.82));
      c.lineTo(cx, cy + dy * armLen);
      c.closePath();

      c.fillStyle = cornerFill;
      c.fill();
      c.strokeStyle = outerDark;
      c.lineWidth = 1.3;
      c.lineJoin = "round";
      c.stroke();

      const gx = cx + dx * (armThick * 0.68);
      const gy = cy + dy * (armThick * 0.68);
      if (level >= 2 || overGold || specialTier) {
        const gemR = Math.max(2.4, w * (level >= 3 ? 0.025 : 0.022));
        drawFacetedGem(c, gx, gy, gemR, gemR, gemDark, gemMain, gemLight, outerDark);
      } else {
        const rv = Math.max(1.4, w * 0.013);
        const rPts = [
          [cx + dx * (armLen * 0.62), cy + dy * (armThick * 0.5)],
          [cx + dx * (armThick * 0.5), cy + dy * (armLen * 0.62)]
        ];
        rPts.forEach(([rx, ry]) => {
          c.fillStyle = outerDark;
          c.beginPath();
          c.arc(rx, ry, rv + 0.6, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = "#f0cb85";
          c.beginPath();
          c.arc(rx, ry, rv, 0, Math.PI * 2);
          c.fill();
        });
      }
      c.restore();
    });

    const midX = x + w * 0.5;
    const midY = y + h * 0.5;

    if (level >= 4 || specialTier) {
      drawMiniCrownOrnament(c, midX, y + 4, Math.max(9.8, w * 0.068), "#ffd859");
      drawFacetedGem(c, midX, y + h - 2, Math.max(3.8, w * 0.03), Math.max(2.8, w * 0.022), gemDark, gemMain, gemLight, outerDark);
    } else if (level === 3) {
      const cr = Math.max(3.5, w * 0.028);
      c.fillStyle = cornerFill;
      c.strokeStyle = outerDark;
      c.lineWidth = 1.2;
      [y + 1.5, y + h - 1.5].forEach((cyPos) => {
        c.beginPath();
        c.moveTo(midX - cr * 2.6, cyPos);
        c.lineTo(midX, cyPos - cr * 1.15);
        c.lineTo(midX + cr * 2.6, cyPos);
        c.lineTo(midX, cyPos + cr * 1.15);
        c.closePath();
        c.fill();
        c.stroke();
        drawFacetedGem(c, midX, cyPos, cr * 0.85, cr * 0.85, gemDark, gemMain, gemLight, outerDark);
      });
      [x + 1.5, x + w - 1.5].forEach((cxPos) => {
        drawFacetedGem(c, cxPos, midY, cr * 0.7, cr * 0.95, gemDark, gemMain, gemLight, outerDark);
      });
    } else if (level === 2) {
      const cr = Math.max(3.0, w * 0.025);
      [y + 1.5, y + h - 1.5].forEach((cyPos) => {
        drawFacetedGem(c, midX, cyPos, cr * 1.3, cr * 0.92, gemDark, gemMain, gemLight, outerDark);
      });
      [x + 1.5, x + w - 1.5].forEach((cxPos) => {
        c.fillStyle = outerDark;
        c.beginPath();
        c.arc(cxPos, midY, cr * 0.78 + 0.8, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#e6f6ff";
        c.beginPath();
        c.arc(cxPos, midY, cr * 0.78, 0, Math.PI * 2);
        c.fill();
      });
    } else {
      const tackR = Math.max(2.6, w * 0.022);
      c.fillStyle = outerDark;
      c.beginPath();
      c.arc(midX, y + 3.5, tackR + 1.0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = overGold ? "#ffe066" : "#d9b06c";
      c.beginPath();
      c.arc(midX, y + 3.5, tackR, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "rgba(255, 255, 255, 0.7)";
      c.beginPath();
      c.arc(midX - tackR * 0.28, y + 3.5 - tackR * 0.28, tackR * 0.32, 0, Math.PI * 2);
      c.fill();
    }

    c.restore();

    drawSpecialKingFrameAccents(c, x, y, w, h, specialTier, overGold, overRainbow, level, nowMs);
  }

  /**
   * 4. 名前＆大型数字の描画
   * - 1,000未満：明色アイボリー外縁＋濃黒インク（極太ライニング数字で小さなカードでも高視認性）
   * - 1,000〜9,999：金色×極太黒ぶち＋黒金リボン＆星モチーフ
   * - 10,000以上：アニメーション7色レインボー×極太黒ぶち＋黒虹リボン＆プリズム星モチーフ
   */
  function drawTaperedLuxuryPlaque(c, centerX, centerY, boxW, boxH, minLeftX, maxRightX, isRainbow, nowMs) {
    let leftX = centerX - boxW * 0.5;
    let rightX = centerX + boxW * 0.5;
    if (typeof minLeftX === "number" && leftX < minLeftX) leftX = minLeftX;
    if (typeof maxRightX === "number" && rightX > maxRightX) rightX = maxRightX;
    const spanW = rightX - leftX;
    if (spanW <= 16) return;

    const topY = centerY - boxH * 0.5;
    const botY = centerY + boxH * 0.5;

    c.save();
    const bgGrad = c.createLinearGradient(leftX, centerY, rightX, centerY);
    if (isRainbow) {
      bgGrad.addColorStop(0, "rgba(14, 8, 22, 0)");
      bgGrad.addColorStop(0.12, "rgba(16, 10, 26, 0.80)");
      bgGrad.addColorStop(0.50, "rgba(12, 7, 20, 0.90)");
      bgGrad.addColorStop(0.88, "rgba(16, 10, 26, 0.80)");
      bgGrad.addColorStop(1, "rgba(14, 8, 22, 0)");
    } else {
      bgGrad.addColorStop(0, "rgba(20, 10, 3, 0)");
      bgGrad.addColorStop(0.13, "rgba(24, 12, 3, 0.76)");
      bgGrad.addColorStop(0.50, "rgba(32, 16, 4, 0.86)");
      bgGrad.addColorStop(0.87, "rgba(24, 12, 3, 0.76)");
      bgGrad.addColorStop(1, "rgba(20, 10, 3, 0)");
    }
    c.fillStyle = bgGrad;
    c.fillRect(leftX, topY, spanW, boxH);

    if (isRainbow) {
      c.strokeStyle = createAnimatedRainbowGradient(c, leftX, centerY, rightX, centerY, nowMs);
      c.lineWidth = Math.max(1.2, boxH * 0.075);
    } else {
      const lineGrad = c.createLinearGradient(leftX, centerY, rightX, centerY);
      lineGrad.addColorStop(0, "rgba(255, 215, 90, 0)");
      lineGrad.addColorStop(0.18, "rgba(255, 222, 105, 0.88)");
      lineGrad.addColorStop(0.50, "rgba(255, 246, 185, 0.98)");
      lineGrad.addColorStop(0.82, "rgba(255, 222, 105, 0.88)");
      lineGrad.addColorStop(1, "rgba(255, 215, 90, 0)");
      c.strokeStyle = lineGrad;
      c.lineWidth = Math.max(1.0, boxH * 0.065);
    }

    c.beginPath();
    c.moveTo(leftX + spanW * 0.06, topY + 0.5);
    c.lineTo(rightX - spanW * 0.06, topY + 0.5);
    c.moveTo(leftX + spanW * 0.06, botY - 0.5);
    c.lineTo(rightX - spanW * 0.06, botY - 0.5);
    c.stroke();

    const starR = Math.max(3.0, Math.min(6.4, boxH * 0.29));
    const starColL = isRainbow ? sampleRainbowColor(((nowMs || 0) * 0.0005) % 1) : "#ffe46b";
    const starColR = isRainbow ? sampleRainbowColor((((nowMs || 0) * 0.0005) + 0.45) % 1) : "#ffe46b";
    drawFourPointStar(c, leftX + starR + 2, centerY, starR, starR * 0.38, starColL, "#100602", 1.3);
    drawFourPointStar(c, rightX - starR - 2, centerY, starR, starR * 0.38, starColR, "#100602", 1.3);
    c.restore();
  }

  function drawCrispGoldBlackMotifText(c, text, centerX, centerY, fontPx, fontFamily, maxW, popScale) {
    const scaleY = popScale || 1;
    c.save();
    c.font = `900 ${fontPx}px ${fontFamily}`;
    const rawW = c.measureText(text).width || 1;
    const fitX = rawW > maxW ? (maxW / rawW) : 1;

    c.translate(centerX, centerY);
    c.scale(fitX * scaleY, scaleY);
    c.font = `900 ${fontPx}px ${fontFamily}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.miterLimit = 2;

    const outerBlackW = Math.max(4.0, fontPx * 0.28);
    const innerBronzeW = Math.max(1.6, outerBlackW * 0.44);
    const dropOffsetY = Math.max(1.3, fontPx * 0.085);

    c.fillStyle = "#090401";
    c.strokeStyle = "#090401";
    c.lineWidth = outerBlackW;
    c.strokeText(text, 0, dropOffsetY);
    c.fillText(text, 0, dropOffsetY);

    c.strokeStyle = "#120702";
    c.lineWidth = outerBlackW;
    c.strokeText(text, 0, 0);

    c.strokeStyle = "#7a4605";
    c.lineWidth = innerBronzeW;
    c.strokeText(text, 0, 0);

    const g = c.createLinearGradient(0, -fontPx * 0.50, 0, fontPx * 0.50);
    g.addColorStop(0.00, "#fffdf0");
    g.addColorStop(0.35, "#ffe254");
    g.addColorStop(0.72, "#e38e0e");
    g.addColorStop(1.00, "#fff3a3");
    c.fillStyle = g;
    c.fillText(text, 0, 0);

    c.restore();
  }

  function drawCrispRainbowBlackMotifText(c, text, centerX, centerY, fontPx, fontFamily, maxW, popScale, nowMs) {
    const scaleY = popScale || 1;
    c.save();
    c.font = `900 ${fontPx}px ${fontFamily}`;
    const rawW = Math.max(24, c.measureText(text).width || 24);
    const fitX = rawW > maxW ? (maxW / rawW) : 1;

    c.translate(centerX, centerY);
    c.scale(fitX * scaleY, scaleY);
    c.font = `900 ${fontPx}px ${fontFamily}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.miterLimit = 2;

    const outerBlackW = Math.max(4.4, fontPx * 0.30);
    const innerRimW = Math.max(1.8, outerBlackW * 0.44);
    const dropOffsetY = Math.max(1.4, fontPx * 0.09);

    // Pass 1: ソリッド立体黒影（LIVE Studioでも滲まないエッジ）
    c.fillStyle = "#060208";
    c.strokeStyle = "#060208";
    c.lineWidth = outerBlackW;
    c.strokeText(text, 0, dropOffsetY);
    c.fillText(text, 0, dropOffsetY);

    // Pass 2: 極太の漆黒アウトライン
    c.strokeStyle = "#0f0512";
    c.lineWidth = outerBlackW;
    c.strokeText(text, 0, 0);

    // Pass 3: 濃色セパレータ内縁（虹色と黒縁の境界を引き締める）
    c.strokeStyle = "#2b1433";
    c.lineWidth = innerRimW;
    c.strokeText(text, 0, 0);

    // Pass 4: 高輝度7色プリズムレインボーグラデーション塗り
    const halfSpan = Math.max(36, rawW * 0.54);
    c.fillStyle = createAnimatedRainbowGradient(
      c,
      -halfSpan,
      -fontPx * 0.28,
      halfSpan,
      fontPx * 0.28,
      nowMs
    );
    c.fillText(text, 0, 0);

    c.restore();
  }

  function drawStandardInkText(c, text, centerX, centerY, fontPx, fontFamily, maxW, popScale, inkColor, isNumeric) {
    const scaleY = popScale || 1;
    c.save();
    c.font = `900 ${fontPx}px ${fontFamily}`;
    const rawW = c.measureText(text).width || 1;
    const fitX = rawW > maxW ? (maxW / rawW) : 1;

    c.translate(centerX, centerY);
    c.scale(fitX * scaleY, scaleY);
    c.font = `900 ${fontPx}px ${fontFamily}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.miterLimit = 2;

    // 羊皮紙の濃淡模様に埋もれないよう、明るいアイボリー外縁をしっかり確保して濃黒文字を際立たせる
    c.strokeStyle = isNumeric ? "rgba(255, 248, 226, 0.94)" : "rgba(248, 234, 204, 0.86)";
    c.lineWidth = Math.max(isNumeric ? 3.2 : 2.5, fontPx * (isNumeric ? 0.21 : 0.16));
    c.strokeText(text, 0, 0);

    c.fillStyle = inkColor || "#160a03";
    c.fillText(text, 0, 0);
    c.restore();
  }

  function drawPosterNameAndBounty(c, x, y, w, h, displayName, animatedBounty, actualBounty, rewriteProgress, nowMs) {
    const tpl = getPosterTemplate();
    const lx = getLuxuryConfig();
    const tNow = typeof nowMs === "number" ? nowMs : performance.now();
    const effectiveBounty = Math.max(Number(actualBounty) || 0, Number(animatedBounty) || 0);
    const useRainbow = effectiveBounty >= lx.rainbowBountyThreshold;
    const useGold = !useRainbow && effectiveBounty >= lx.bountyThreshold;

    // 1. リスナー名（上下リボン同士が干渉しない安全Y座標）
    const nameFontPx = Math.max(14, Math.round(h * tpl.nameArea.fontHeightRatio));
    const nameX = x + w * tpl.nameArea.centerX;
    const nameY = y + h * (tpl.nameArea.centerY - 0.004);
    const nameMaxW = w * tpl.nameArea.maxWidthRatio;
    const safeName = displayName || "名無しの海賊";

    if (useRainbow) {
      if (lx.enableLuxuryTextPlaque) {
        drawTaperedLuxuryPlaque(
          c,
          nameX,
          nameY,
          nameMaxW * 1.04,
          nameFontPx * 0.94,
          x + w * 0.075,
          x + w * 0.925,
          true,
          tNow
        );
      }
      drawCrispRainbowBlackMotifText(c, safeName, nameX, nameY, nameFontPx, NAME_FONT_FAMILY, nameMaxW * 0.89, 1, tNow);
    } else if (useGold) {
      if (lx.enableLuxuryTextPlaque) {
        drawTaperedLuxuryPlaque(
          c,
          nameX,
          nameY,
          nameMaxW * 1.04,
          nameFontPx * 0.94,
          x + w * 0.075,
          x + w * 0.925,
          false,
          tNow
        );
      }
      drawCrispGoldBlackMotifText(c, safeName, nameX, nameY, nameFontPx, NAME_FONT_FAMILY, nameMaxW * 0.89, 1);
    } else {
      drawStandardInkText(c, safeName, nameX, nameY, nameFontPx, NAME_FONT_FAMILY, nameMaxW, 1, "#180b03", false);
    }

    // 2. 手配金額（極太ライニング数字＋拡大表示・左下の B 記号 x≈0.132..0.195 を確実に回避）
    const suffix = typeof tpl.bountyArea.numberSuffix === "string" ? tpl.bountyArea.numberSuffix : "";
    const bountyStr = `${formatBounty(animatedBounty)}${suffix}`;
    const bountyFontPx = Math.max(19, Math.round(h * tpl.bountyArea.fontHeightRatio));

    const safeBountyLeft = x + w * 0.212;
    const safeBountyRight = x + w * 0.928;
    const safeBountySpan = Math.max(24, safeBountyRight - safeBountyLeft);
    const rawCenterX = x + w * tpl.bountyArea.centerX;
    const bountyCenterX = clamp(rawCenterX, safeBountyLeft + safeBountySpan * 0.45, safeBountyRight - safeBountySpan * 0.45);
    const bountyCenterY = y + h * (tpl.bountyArea.centerY + 0.003);
    const maxBountyW = Math.min(w * tpl.bountyArea.maxWidthRatio, safeBountySpan);

    const popScale = (typeof rewriteProgress === "number" && rewriteProgress >= 0)
      ? (1 + Math.sin(rewriteProgress * Math.PI) * 0.14)
      : 1;

    if (useRainbow) {
      if (lx.enableLuxuryTextPlaque) {
        drawTaperedLuxuryPlaque(
          c,
          (safeBountyLeft + safeBountyRight) * 0.5,
          bountyCenterY,
          safeBountySpan,
          bountyFontPx * 0.88,
          safeBountyLeft,
          safeBountyRight,
          true,
          tNow
        );
      }
      drawCrispRainbowBlackMotifText(
        c,
        bountyStr,
        (safeBountyLeft + safeBountyRight) * 0.5,
        bountyCenterY,
        bountyFontPx,
        BOUNTY_NUM_FONT_FAMILY,
        safeBountySpan * 0.84,
        popScale,
        tNow
      );
    } else if (useGold) {
      if (lx.enableLuxuryTextPlaque) {
        drawTaperedLuxuryPlaque(
          c,
          (safeBountyLeft + safeBountyRight) * 0.5,
          bountyCenterY,
          safeBountySpan,
          bountyFontPx * 0.88,
          safeBountyLeft,
          safeBountyRight,
          false,
          tNow
        );
      }
      drawCrispGoldBlackMotifText(
        c,
        bountyStr,
        (safeBountyLeft + safeBountyRight) * 0.5,
        bountyCenterY,
        bountyFontPx,
        BOUNTY_NUM_FONT_FAMILY,
        safeBountySpan * 0.84,
        popScale
      );
    } else {
      const ink = (typeof rewriteProgress === "number" && rewriteProgress >= 0) ? "#591d02" : "#140802";
      drawStandardInkText(
        c,
        bountyStr,
        bountyCenterX,
        bountyCenterY,
        bountyFontPx,
        BOUNTY_NUM_FONT_FAMILY,
        maxBountyW,
        popScale,
        ink,
        true
      );
    }

    // 3. 懸賞金書き換え時の光ワイプエフェクト
    if (typeof rewriteProgress === "number" && rewriteProgress >= 0) {
      const wipeLeft = safeBountyLeft;
      const wipeSpan = safeBountySpan;
      const wipeY = bountyCenterY - bountyFontPx * 0.48;
      const wipeH = bountyFontPx * 0.96;
      const leadX = wipeLeft + wipeSpan * rewriteProgress;
      c.save();
      const wGrad = c.createLinearGradient(leadX - 36, wipeY, leadX + 8, wipeY);
      wGrad.addColorStop(0, "rgba(255, 225, 110, 0)");
      wGrad.addColorStop(0.75, useRainbow ? "rgba(130, 245, 255, 0.62)" : "rgba(255, 225, 110, 0.55)");
      wGrad.addColorStop(1, "rgba(255, 255, 255, 0.94)");
      c.fillStyle = wGrad;
      c.fillRect(wipeLeft, wipeY, Math.max(4, wipeSpan * rewriteProgress), wipeH);

      c.fillStyle = "#fff9d2";
      c.beginPath();
      c.arc(leadX, bountyCenterY, 4, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }

  const posterArt = {
    isLuxuryBounty,
    isRainbowBounty,
    prepareBlackKeyedAsset,
    drawFourPointStar,
    drawMiniCrownOrnament,
    drawLuxuryPosterSurface,
    drawLuxuryPhotoBezel,
    drawOrnateRankFrame,
    drawPosterNameAndBounty
  };

  // =========================================================================
  // 1. WebGL Lumaキー透過シェーダーレンダラー
  // =========================================================================
  class VideoLumaKeyPlayer {
    constructor() {
      const lk = (CFG.effects && CFG.effects.videoLumaKey) || {};
      this.enabled = lk.enabled !== false;
      this.threshold = typeof lk.threshold === "number" ? lk.threshold : 0.11;
      this.softness = typeof lk.softness === "number" ? lk.softness : 0.16;
      this.fallbackBlendMode = lk.fallbackBlendMode || "screen";

      this.glCanvas = null;
      this.videoEl = null;
      this.gl = null;
      this.program = null;
      this.texture = null;
      this.uThresholdLoc = null;
      this.uSoftnessLoc = null;
      this.uUvScaleLoc = null;

      this.webglReady = false;
      this.forceCssFallback = global.location.protocol === "file:";
      this.isPlaying = false;
      this.rafId = 0;

      this.videoAvailability = new Map();
    }

    init() {
      this.glCanvas = byId("cutin-gl-canvas");
      this.videoEl = byId("cutin-video");
      if (!this.glCanvas || !this.videoEl) return;

      this.videoEl.style.mixBlendMode = this.fallbackBlendMode;

      this.glCanvas.addEventListener("webglcontextlost", (ev) => {
        ev.preventDefault();
        this.webglReady = false;
      });
      this.glCanvas.addEventListener("webglcontextrestored", () => {
        this._setupWebGL();
      });

      if (this.enabled && !this.forceCssFallback) {
        this._setupWebGL();
      }
      this.probeConfiguredVideos();
    }

    _setupWebGL() {
      if (!this.glCanvas) return;
      let gl = null;
      try {
        const opts = { alpha: true, premultipliedAlpha: true, antialias: false };
        gl = this.glCanvas.getContext("webgl", opts) || this.glCanvas.getContext("experimental-webgl", opts);
      } catch (_e) {
        gl = null;
      }
      if (!gl) {
        this.webglReady = false;
        return;
      }

      const vsSource = [
        "attribute vec2 aPos;",
        "varying vec2 vUv;",
        "uniform vec2 uUvScale;",
        "void main() {",
        "  gl_Position = vec4(aPos, 0.0, 1.0);",
        "  vec2 rawUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);",
        "  vUv = (rawUv - 0.5) * uUvScale + 0.5;",
        "}"
      ].join("\n");

      const fsSource = [
        "precision mediump float;",
        "varying vec2 vUv;",
        "uniform sampler2D uTex;",
        "uniform float uThreshold;",
        "uniform float uSoftness;",
        "void main() {",
        "  vec4 c = texture2D(uTex, vUv);",
        "  float luma = dot(c.rgb, vec3(0.299, 0.587, 0.114));",
        "  float peak = max(c.r, max(c.g, c.b));",
        "  float keyVal = max(luma, peak * 0.84);",
        "  float alpha = smoothstep(uThreshold, uThreshold + max(0.005, uSoftness), keyVal);",
        "  gl_FragColor = vec4(c.rgb * alpha, alpha);",
        "}"
      ].join("\n");

      const vs = this._compileShader(gl, gl.VERTEX_SHADER, vsSource);
      const fs = this._compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
      if (!vs || !fs) {
        this.webglReady = false;
        return;
      }

      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        this.webglReady = false;
        return;
      }

      const quad = new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1
      ]);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

      const aPos = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      this.gl = gl;
      this.program = prog;
      this.texture = tex;
      this.uThresholdLoc = gl.getUniformLocation(prog, "uThreshold");
      this.uSoftnessLoc = gl.getUniformLocation(prog, "uSoftness");
      this.uUvScaleLoc = gl.getUniformLocation(prog, "uUvScale");
      this.webglReady = true;
    }

    _compileShader(gl, type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    async probeVideoUrl(url) {
      if (!url) return false;
      if (global.location.protocol === "file:") return true;
      try {
        const res = await fetch(url, { method: "HEAD", cache: "no-store" });
        const ok = res.ok || res.status === 206;
        this.videoAvailability.set(url, ok ? "available" : "missing");
        return ok;
      } catch (_e) {
        this.videoAvailability.set(url, "missing");
        return false;
      }
    }

    async probeConfiguredVideos() {
      const vids = (CFG.assets && CFG.assets.videos) || {};
      await Promise.all([
        this.probeVideoUrl(vids.cutinRankUp),
        this.probeVideoUrl(vids.cutinRankDown)
      ]);
      updateFxStatusBanner();
    }

    setParams(threshold, softness) {
      if (typeof threshold === "number" && !Number.isNaN(threshold)) {
        this.threshold = clamp(threshold, 0, 0.5);
      }
      if (typeof softness === "number" && !Number.isNaN(softness)) {
        this.softness = clamp(softness, 0.005, 0.5);
      }
    }

    stop() {
      this.isPlaying = false;
      if (this.rafId) {
        global.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      if (this.videoEl) {
        try { this.videoEl.pause(); } catch (_e) {}
        this.videoEl.hidden = true;
      }
      if (this.glCanvas) {
        if (this.gl && this.webglReady) {
          this.gl.clearColor(0, 0, 0, 0);
          this.gl.clear(this.gl.COLOR_BUFFER_BIT);
        }
        this.glCanvas.hidden = true;
      }
    }

    async tryPlay(videoUrl) {
      this.stop();
      if (!videoUrl || !this.videoEl) return false;

      const known = this.videoAvailability.get(videoUrl);
      if (known === "missing") return false;
      if (!known) {
        const exists = await this.probeVideoUrl(videoUrl);
        updateFxStatusBanner();
        if (!exists) return false;
      }

      const v = this.videoEl;
      v.muted = true;
      v.playsInline = true;
      v.loop = false;

      const playSrc = withCacheBuster(videoUrl);

      const loaded = await new Promise((resolve) => {
        let settled = false;
        const finish = (ok) => {
          if (settled) return;
          settled = true;
          v.removeEventListener("canplay", onReady);
          v.removeEventListener("error", onErr);
          clearTimeout(timer);
          resolve(ok);
        };
        const onReady = () => finish(true);
        const onErr = () => {
          this.videoAvailability.set(videoUrl, "missing");
          updateFxStatusBanner();
          finish(false);
        };
        const timer = setTimeout(() => finish(false), 450);

        v.addEventListener("canplay", onReady, { once: true });
        v.addEventListener("error", onErr, { once: true });

        if (v.getAttribute("data-loaded-key") !== videoUrl) {
          v.setAttribute("data-loaded-key", videoUrl);
          v.src = playSrc;
          v.load();
        } else {
          try { v.currentTime = 0; } catch (_e) {}
          if (v.readyState >= 2) finish(true);
        }
      });

      if (!loaded) {
        this.stop();
        return false;
      }

      try {
        v.currentTime = 0;
        await v.play();
      } catch (_e) {
        this.stop();
        return false;
      }

      this.isPlaying = true;
      const useWebGL = this.enabled && this.webglReady && !this.forceCssFallback && this.glCanvas;

      if (useWebGL) {
        this.glCanvas.hidden = false;
        v.hidden = true;
        const renderLoop = () => {
          if (!this.isPlaying) return;
          const ok = this._drawWebGLFrame();
          if (!ok) {
            this.forceCssFallback = true;
            this.glCanvas.hidden = true;
            v.style.mixBlendMode = this.fallbackBlendMode;
            v.hidden = false;
            updateFxStatusBanner();
            return;
          }
          if (!v.paused && !v.ended) {
            this.rafId = global.requestAnimationFrame(renderLoop);
          }
        };
        this.rafId = global.requestAnimationFrame(renderLoop);
      } else {
        if (this.glCanvas) this.glCanvas.hidden = true;
        v.style.mixBlendMode = this.fallbackBlendMode;
        v.hidden = false;
      }

      return true;
    }

    _drawWebGLFrame() {
      const gl = this.gl;
      const v = this.videoEl;
      if (!gl || !v || v.readyState < 2) return true;

      const vw = v.videoWidth || STAGE_W;
      const vh = v.videoHeight || STAGE_H;
      const targetAspect = STAGE_W / STAGE_H;
      const videoAspect = vw / vh;
      let scaleX = 1.0;
      let scaleY = 1.0;
      if (videoAspect > targetAspect) {
        scaleX = targetAspect / videoAspect;
      } else if (videoAspect < targetAspect) {
        scaleY = videoAspect / targetAspect;
      }

      gl.viewport(0, 0, this.glCanvas.width, this.glCanvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(this.program);
      gl.uniform1f(this.uThresholdLoc, this.threshold);
      gl.uniform1f(this.uSoftnessLoc, this.softness);
      gl.uniform2f(this.uUvScaleLoc, scaleX, scaleY);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
      } catch (_err) {
        return false;
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      return true;
    }
  }

  // =========================================================================
  // 2. 手配書グレード変身＆ラウンド終了海賊王ショーケース描画 (#cutin-poster-canvas)
  // =========================================================================
  class CutinPosterMorphRenderer {
    constructor() {
      this.rafId = 0;
      this.active = false;
      this.posterBaseImg = null;
      this.rankFramesProcessed = {
        pirate_king: null,
        yonko: null,
        shichibukai: null,
        rookie: null
      };
      this.emblemAssets = {
        up: null,
        down: null
      };
    }

    preloadAssets() {
      const imgs = (CFG.assets && CFG.assets.images) || {};
      this._loadWithFallbacks(imgs.posterPaperBase, (img) => {
        this.posterBaseImg = img;
      });
      this._loadWithFallbacks(imgs.framePirateKing, (img) => {
        this.rankFramesProcessed.pirate_king = prepareBlackKeyedAsset(img, false);
        updateFxStatusBanner();
      });
      this._loadWithFallbacks(imgs.frameYonko, (img) => {
        this.rankFramesProcessed.yonko = prepareBlackKeyedAsset(img, false);
      });
      this._loadWithFallbacks(imgs.frameShichibukai, (img) => {
        this.rankFramesProcessed.shichibukai = prepareBlackKeyedAsset(img, false);
      });
      this._loadWithFallbacks(imgs.frameRookie, (img) => {
        this.rankFramesProcessed.rookie = prepareBlackKeyedAsset(img, false);
      });
      this._loadWithFallbacks(imgs.emblemRankUp, (img) => {
        this.emblemAssets.up = prepareBlackKeyedAsset(img, true);
        updateFxStatusBanner();
      });
      this._loadWithFallbacks(imgs.emblemRankDown, (img) => {
        this.emblemAssets.down = prepareBlackKeyedAsset(img, true);
        updateFxStatusBanner();
      });
    }

    getProcessedFrameForRank(rankId) {
      return this.rankFramesProcessed[rankId] || null;
    }

    _loadWithFallbacks(src, onLoaded) {
      const candidates = buildImageFallbackCandidates(src);
      if (candidates.length === 0) return;

      let idx = 0;
      const tryNext = () => {
        if (idx >= candidates.length) return;
        const rawCandidate = candidates[idx++];
        const img = new Image();
        img.referrerPolicy = "no-referrer";
        img.onload = () => {
          if (typeof onLoaded === "function") onLoaded(img, rawCandidate);
        };
        img.onerror = tryNext;
        img.src = withCacheBuster(rawCandidate);
      };
      tryNext();
    }

    applyEmblemOrSvg(direction) {
      const isDown = direction === "down";
      const emblemEl = byId("cutin-emblem-img");
      const svgUp = byId("cutin-svg-up");
      const svgDown = byId("cutin-svg-down");
      const processed = isDown ? this.emblemAssets.down : this.emblemAssets.up;

      if (emblemEl && processed && processed.dataUrl) {
        emblemEl.src = processed.dataUrl;
        emblemEl.style.mixBlendMode = processed.isAlphaKeyed ? "normal" : "screen";
        emblemEl.hidden = false;
        if (svgUp) svgUp.style.display = "none";
        if (svgDown) svgDown.style.display = "none";
      } else {
        if (emblemEl) emblemEl.hidden = true;
        if (svgUp) svgUp.style.display = isDown ? "none" : "block";
        if (svgDown) svgDown.style.display = isDown ? "block" : "none";
      }
    }

    start(opts) {
      this.stop();
      const wrap = byId("cutin-poster-wrap");
      const canvas = byId("cutin-poster-canvas");
      const caption = byId("cutin-transform-caption");
      if (!wrap || !canvas) return;

      if (opts.hidePoster) {
        this.applyEmblemOrSvg("up");
        wrap.hidden = true;
        return;
      }

      const c = canvas.getContext("2d");
      if (!c) return;

      const isRoundResult = opts.mode === "round_result" || opts.direction === "round_result";
      const isDown = !isRoundResult && opts.direction === "down";
      const kingRank = RANK_MAP.get("pirate_king") || CFG.ranks[0];
      const fromRank = isRoundResult
        ? kingRank
        : (opts.fromRank || RANK_MAP.get(isDown ? "yonko" : "rookie") || CFG.ranks[CFG.ranks.length - 1]);
      const toRank = isRoundResult
        ? kingRank
        : (opts.toRank || RANK_MAP.get(isDown ? "rookie" : "pirate_king") || kingRank);

      const durationMs = Math.max(900, Number(opts.durationMs) || (isRoundResult ? 4500 : 2400));
      const poster = opts.poster || {
        nickname: opts.nickname || "麦わらのタロウ",
        bounty: Number(opts.bounty) || 1500,
        avatarSeed: Number(opts.avatarSeed) || 1,
        avatarImg: null,
        templateImg: null,
        kingFrameProcessed: null
      };

      const overRainbow = isRainbowBounty(poster.bounty);

      if (caption) {
        if (opts.captionText) {
          caption.textContent = opts.captionText;
        } else if (isRoundResult) {
          if (opts.isNewGreatKing) {
            caption.textContent = "★ 歴代大海賊王 最高記録更新！ ★";
          } else if (opts.isNewDailyKing) {
            caption.textContent = "★ 本日の大海賊王 記録更新！ ★";
          } else {
            caption.textContent = "当ラウンドの頂点に君臨した海賊王！";
          }
        } else {
          caption.textContent = isDown
            ? `手配書が「${toRank.name}」へグレードダウン...`
            : `手配書が「${toRank.name}」仕様に豪華変身！`;
        }
      }

      this.applyEmblemOrSvg(isDown ? "down" : "up");
      wrap.hidden = false;
      this.active = true;

      const startMs = performance.now();
      const sparkCount = isRoundResult ? 42 : 34;
      const sparks = [];
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + Math.random() * 0.2;
        const rainbowCol = PRISM_RAINBOW_STOPS[i % PRISM_RAINBOW_STOPS.length];
        sparks.push({
          angle,
          speed: (isRoundResult ? 96 : 84) + Math.random() * 130,
          size: 3.2 + Math.random() * 5.0,
          isStar: isRoundResult || overRainbow ? (i % 2 === 0) : (i % 3 === 0),
          color: isDown
            ? (i % 2 === 0 ? "#94a3b8" : "#475569")
            : (overRainbow ? rainbowCol : (i % 2 === 0 ? "#fff4ad" : "#ffa32e"))
        });
      }

      const tick = (now) => {
        if (!this.active) return;
        const elapsed = now - startMs;
        const t = clamp(elapsed / durationMs, 0, 1);
        this._drawMorphFrame(
          c,
          canvas.width,
          canvas.height,
          t,
          isDown,
          isRoundResult,
          fromRank,
          toRank,
          poster,
          sparks,
          now
        );
        if (t < 1) {
          this.rafId = global.requestAnimationFrame(tick);
        }
      };

      this.rafId = global.requestAnimationFrame(tick);
    }

    stop() {
      this.active = false;
      if (this.rafId) {
        global.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      const wrap = byId("cutin-poster-wrap");
      if (wrap) wrap.hidden = true;
    }

    _drawMorphFrame(c, W, H, t, isDown, isRoundResult, fromRank, toRank, poster, sparks, nowMs) {
      c.clearRect(0, 0, W, H);
      const cx = W * 0.5;
      const cy = H * 0.5;

      const switchPoint = isRoundResult ? 0.0 : 0.40;
      const switched = isRoundResult ? true : (t >= switchPoint);
      const activeRank = switched ? toRank : fromRank;
      const over1000 = isLuxuryBounty(poster.bounty);
      const over10000 = isRainbowBounty(poster.bounty);

      let shakeX = 0;
      let shakeY = 0;
      let scale = 1.0;

      if (isRoundResult) {
        const enterT = clamp(t / 0.22, 0, 1);
        const breath = Math.sin(nowMs * 0.005) * 0.022;
        scale = 0.80 + easeOutBack(enterT) * 0.24 + (enterT >= 1 ? breath : 0);
      } else if (!switched) {
        const pre = t / switchPoint;
        const amp = pre * 6;
        shakeX = Math.sin(t * 95) * amp;
        shakeY = Math.cos(t * 82) * amp * 0.6;
        scale = 0.92 + pre * 0.06;
      } else {
        const post = clamp((t - switchPoint) / 0.28, 0, 1);
        scale = isDown
          ? 1.05 - easeOutCubic(post) * 0.10
          : 0.90 + easeOutBack(post) * 0.14;
      }

      if (switched && !isDown) {
        const hue = Math.floor((nowMs * 0.08) % 360);
        const coreCol = over10000
          ? `hsla(${hue}, 95%, 76%, 0.86)`
          : (activeRank.ornamentLevel >= 4 || over1000 || isRoundResult
            ? "rgba(255, 232, 118, 0.88)"
            : (activeRank.ornamentLevel === 3 ? "rgba(255, 130, 65, 0.76)" : "rgba(130, 215, 255, 0.72)"));
        const midCol = over10000
          ? `hsla(${(hue + 140) % 360}, 90%, 62%, 0.36)`
          : (activeRank.glowColor || "rgba(255, 180, 40, 0.36)");

        const glowGrad = c.createRadialGradient(cx, cy, 24, cx, cy, 166);
        glowGrad.addColorStop(0, coreCol);
        glowGrad.addColorStop(0.58, midCol);
        glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        c.fillStyle = glowGrad;
        c.beginPath();
        c.arc(cx, cy, 166, 0, Math.PI * 2);
        c.fill();

        if (activeRank.ornamentLevel >= 3 || over1000 || isRoundResult) {
          c.save();
          c.translate(cx, cy);
          c.rotate(nowMs * (isRoundResult ? 0.0011 : 0.0008));
          const rayCount = isRoundResult || over10000 ? 12 : 10;
          for (let i = 0; i < rayCount; i++) {
            const a = (i * Math.PI * 2) / rayCount;
            c.fillStyle = over10000
              ? `${PRISM_RAINBOW_STOPS[i % PRISM_RAINBOW_STOPS.length]}40`
              : (activeRank.ornamentLevel === 3 && !over1000 && !isRoundResult
                ? "rgba(255, 175, 95, 0.20)"
                : "rgba(255, 240, 140, 0.26)");
            c.beginPath();
            c.moveTo(0, 0);
            c.lineTo(Math.cos(a - 0.11) * 168, Math.sin(a - 0.11) * 168);
            c.lineTo(Math.cos(a + 0.11) * 168, Math.sin(a + 0.11) * 168);
            c.closePath();
            c.fill();
          }
          c.restore();
        }
      }

      const pw = 194;
      const ph = 274;
      c.save();
      c.translate(cx + shakeX, cy + shakeY);
      c.scale(scale, scale);
      const showcaseTier = isRoundResult ? "daily_king" : null;
      this._drawMiniShowcasePoster(c, -pw / 2, -ph / 2, pw, ph, poster, activeRank, nowMs, showcaseTier);

      if (switched && isDown) {
        c.strokeStyle = "rgba(51, 65, 85, 0.85)";
        c.lineWidth = 7;
        c.setLineDash([12, 7]);
        c.beginPath();
        c.moveTo(-pw / 2 + 8, -ph / 2 + 18);
        c.lineTo(pw / 2 - 8, ph / 2 - 18);
        c.moveTo(pw / 2 - 8, -ph / 2 + 18);
        c.lineTo(-pw / 2 + 8, ph / 2 - 18);
        c.stroke();
        c.setLineDash([]);
      }
      c.restore();

      const burstStart = isRoundResult ? 0.04 : 0.34;
      const burstDur = isRoundResult ? 0.62 : 0.54;
      if (t >= burstStart && t <= burstStart + burstDur) {
        const bt = clamp((t - burstStart) / burstDur, 0, 1);
        const ringR = 26 + easeOutCubic(bt) * 136;
        c.save();
        c.strokeStyle = isDown
          ? `rgba(148, 163, 184, ${(1 - bt) * 0.85})`
          : `rgba(255, 236, 132, ${(1 - bt) * 0.96})`;
        c.lineWidth = Math.max(1.5, (1 - bt) * 10);
        c.beginPath();
        c.arc(cx, cy, ringR, 0, Math.PI * 2);
        c.stroke();

        sparks.forEach((sp) => {
          const dist = easeOutCubic(bt) * sp.speed;
          const sx = cx + Math.cos(sp.angle) * dist;
          const sy = cy + Math.sin(sp.angle) * dist;
          c.globalAlpha = 1 - bt;
          const sz = sp.size * (1 - bt * 0.45);
          if (sp.isStar && !isDown) {
            drawFourPointStar(c, sx, sy, sz * 1.45, sz * 0.52, sp.color, "#241102", 1.0);
          } else {
            c.fillStyle = sp.color;
            c.beginPath();
            c.arc(sx, sy, sz, 0, Math.PI * 2);
            c.fill();
          }
        });
        c.restore();
      }

      const flashCenter = isRoundResult ? 0.08 : 0.41;
      if (Math.abs(t - flashCenter) <= 0.08) {
        const flashAlpha = 1 - Math.abs(t - flashCenter) / 0.08;
        if (flashAlpha > 0) {
          c.fillStyle = isDown
            ? `rgba(148, 163, 184, ${clamp(flashAlpha, 0, 1) * 0.65})`
            : `rgba(255, 250, 220, ${clamp(flashAlpha, 0, 1) * 0.85})`;
          c.fillRect(14, 10, W - 28, H - 20);
        }
      }
    }

    _drawMiniShowcasePoster(c, x, y, w, h, poster, rank, nowMs, showcaseTier) {
      const tpl = getPosterTemplate();
      const tplImg = poster.templateImg || this.posterBaseImg;
      const bountyVal = Number(poster.bounty) || 0;
      const tNow = nowMs || performance.now();

      let customFrame = this.rankFramesProcessed[rank.id] || null;
      if (rank.id === "pirate_king" && !customFrame && poster.kingFrameProcessed) {
        customFrame = poster.kingFrameProcessed;
      }

      if (tplImg) {
        c.drawImage(tplImg, x, y, w, h);
      } else {
        const pGrad = c.createLinearGradient(x, y, x + w, y + h);
        pGrad.addColorStop(0, rank.paperTint || "#dec69c");
        pGrad.addColorStop(0.55, "#cfb282");
        pGrad.addColorStop(1, "#b89662");
        c.fillStyle = pGrad;
        c.fillRect(x, y, w, h);

        c.fillStyle = "#2b1a0e";
        c.font = `900 ${Math.round(h * 0.115)}px Georgia, serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("WANTED", x + w * 0.5, y + h * 0.125, w * 0.86);

        c.font = `800 ${Math.round(h * 0.048)}px Georgia, serif`;
        c.fillText("DEAD OR ALIVE", x + w * 0.5, y + h * 0.676, w * 0.82);

        c.font = `900 ${Math.round(h * 0.072)}px Georgia, serif`;
        c.fillText("B", x + w * 0.132, y + h * tpl.bountyArea.centerY);

        c.font = `900 ${Math.round(h * 0.044)}px Georgia, serif`;
        c.textAlign = "right";
        c.fillText("MARINE", x + w * 0.93, y + h * 0.935);
      }

      drawLuxuryPosterSurface(c, x, y, w, h, rank, bountyVal, tNow, poster.avatarSeed || 1, showcaseTier);

      const px = Math.floor(x + w * tpl.photoBox.x);
      const py = Math.floor(y + h * tpl.photoBox.y);
      const pw = Math.ceil(w * tpl.photoBox.w);
      const ph = Math.ceil(h * tpl.photoBox.h);
      const isColor = Boolean(rank.avatarColor);

      c.save();
      c.beginPath();
      c.rect(px, py, pw, ph);
      c.clip();
      if (!isColor) {
        c.filter = "grayscale(100%) contrast(1.08)";
      }
      let drawnImg = false;
      if (poster.avatarImg) {
        try {
          drawImageCover(c, poster.avatarImg, px, py, pw, ph);
          drawnImg = true;
        } catch (_e) {
          drawnImg = false;
        }
      }
      if (!drawnImg) {
        drawMiniPirateSilhouette(c, px, py, pw, ph, poster.avatarSeed || 1, isColor);
      }
      c.restore();

      drawLuxuryPhotoBezel(c, px, py, pw, ph, rank, bountyVal, showcaseTier);

      drawPosterNameAndBounty(
        c,
        x,
        y,
        w,
        h,
        poster.nickname || "名無しの海賊",
        bountyVal,
        bountyVal,
        -1,
        tNow
      );

      drawOrnateRankFrame(c, x, y, w, h, rank, bountyVal, customFrame, tNow, showcaseTier);
    }
  }

  function drawMiniPirateSilhouette(c, x, y, w, h, seed, isColor) {
    const hue = (seed * 47) % 360;
    const grad = c.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, isColor ? `hsl(${hue}, 46%, 34%)` : "#606060");
    grad.addColorStop(1, isColor ? `hsl(${hue}, 50%, 17%)` : "#2c2c2c");
    c.fillStyle = grad;
    c.fillRect(x, y, w, h);

    const cx = x + w / 2;
    const cy = y + h * 0.56;
    const r = Math.min(w, h) * 0.27;

    c.fillStyle = isColor ? "#f2cba3" : "#c2c2c2";
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = isColor ? "#e0ab34" : "#8d8d8d";
    c.beginPath();
    c.ellipse(cx, cy - r * 0.68, r * 1.5, r * 0.32, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(cx, cy - r * 0.68, r * 0.96, Math.PI, 0, false);
    c.fill();

    c.fillStyle = isColor ? "#c2271f" : "#454545";
    c.fillRect(cx - r * 0.94, cy - r * 0.82, r * 1.88, r * 0.22);
  }

  // =========================================================================
  // 3. 盤面2Dモーション・3大海賊王段階オーラ・覇気稲妻・粒子管理
  // =========================================================================
  class BoardMotionManager {
    constructor() {
      this.particles = [];
      this.rings = [];
      this.windStreaks = [];
      this.popups = [];
      this.flyingPosters = [];
      this.tearingPosters = [];
      this.reorderMap = new Map();
      this.bountyTweens = new Map();

      this._activePosterRefs = [];
      this._activeSlotRects = [];
      this._specialKings = { allTime: null, daily: null };

      this.shakeUntilMs = 0;
      this.shakeStartMs = 0;
      this.shakeDurationMs = 0;
      this.shakeAmpPx = 0;
      this.hitStopUntilMs = 0;
      this.lastAmbientSpawnMs = 0;
    }

    clearAll() {
      this.particles.length = 0;
      this.rings.length = 0;
      this.windStreaks.length = 0;
      this.popups.length = 0;
      this.flyingPosters.length = 0;
      this.tearingPosters.length = 0;
      this.reorderMap.clear();
      this.bountyTweens.clear();
      this._activePosterRefs = [];
      this._activeSlotRects = [];
      this._specialKings = { allTime: null, daily: null };
      this.shakeUntilMs = 0;
      this.hitStopUntilMs = 0;
    }

    triggerScreenShake(ampPx, durationMs) {
      const now = performance.now();
      this.shakeStartMs = now;
      this.shakeDurationMs = Math.max(80, durationMs || 260);
      this.shakeUntilMs = now + this.shakeDurationMs;
      this.shakeAmpPx = Math.max(this.shakeAmpPx * 0.5, ampPx || CFG.effects.screenShakePx || 10);
    }

    triggerHitStop(durationMs) {
      const now = performance.now();
      this.hitStopUntilMs = Math.max(this.hitStopUntilMs, now + (durationMs || CFG.effects.hitStopMs || 75));
    }

    getShakeOffset(nowMs) {
      if (nowMs >= this.shakeUntilMs || this.shakeDurationMs <= 0) {
        this.shakeAmpPx = 0;
        return { x: 0, y: 0 };
      }
      const remain = 1 - (nowMs - this.shakeStartMs) / this.shakeDurationMs;
      const mag = this.shakeAmpPx * remain * remain;
      return {
        x: Math.sin(nowMs * 0.095) * mag,
        y: Math.cos(nowMs * 0.125) * mag * 0.75
      };
    }

    spawnImpactRing(x, y, color, maxRadius, durationMs) {
      this.rings.push({
        x,
        y: clamp(y, 24, SAFE_AURA_MAX_Y - 10),
        color: color || "#ffe07d",
        maxRadius: maxRadius || 135,
        startMs: performance.now(),
        durationMs: durationMs || 460
      });
    }

    spawnBurstParticles(x, y, count, palette, speedScale, includeStars) {
      const maxP = (CFG.effects && CFG.effects.maxParticles) || 380;
      const now = performance.now();
      const scale = speedScale || 1;
      for (let i = 0; i < count; i++) {
        if (this.particles.length >= maxP) {
          this.particles.shift();
        }
        const ang = Math.random() * Math.PI * 2;
        const spd = (1.6 + Math.random() * 5.2) * scale;
        let shape = i % 3 === 0 ? "scrap" : "spark";
        if (includeStars && i % 2 === 0) {
          shape = "star";
        }
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.1,
          gravity: 0.08,
          size: 2.8 + Math.random() * 4.8,
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.18,
          shape,
          color: palette[i % palette.length],
          startMs: now,
          lifeMs: 440 + Math.random() * 440
        });
      }
    }

    /**
     * 歴代大海賊王 または 本日の大海賊王 の記録更新スターバースト
     */
    spawnGreatKingRecordBurst(rect, labelText, isAllTime) {
      if (!rect) return;
      const cx = rect.x + rect.width * 0.5;
      const cy = rect.y + rect.height * 0.5;
      const allTimeMode = isAllTime !== false;

      this.spawnImpactRing(
        cx,
        cy,
        allTimeMode ? "#9ef4ff" : "#fff3a1",
        Math.max(125, rect.width * (allTimeMode ? 1.10 : 0.96)),
        allTimeMode ? 700 : 600
      );
      this.spawnBurstParticles(
        cx,
        cy,
        allTimeMode ? 36 : 26,
        allTimeMode
          ? PRISM_RAINBOW_STOPS.concat(["#ffffff", "#ffe875"])
          : ["#fffbe0", "#ffe054", "#ffa726", "#ffffff"],
        allTimeMode ? 1.48 : 1.32,
        true
      );
      this.popups.push({
        x: cx,
        y: rect.y + rect.height * 0.36,
        text: labelText || (allTimeMode ? "ALL-TIME RECORD!" : "TODAY'S RECORD!"),
        isBig: true,
        isRainbow: allTimeMode,
        startMs: performance.now(),
        durationMs: 1200
      });
    }

    spawnWindFlyIn(poster, targetSlot, rank, durationMs) {
      const now = performance.now();
      const dur = Math.max(260, durationMs || CFG.effects.flyInDurationMs || 820);
      const fromLeft = (targetSlot.colIndex % 2 === 0);
      const startX = fromLeft ? -260 : STAGE_W + 260;
      const startY = clamp(targetSlot.y - 200, 50, SAFE_BOARD_MAX_Y - 240);
      const ctrlX = (startX + targetSlot.x) * 0.5 + (fromLeft ? 160 : -160);
      const ctrlY = Math.max(28, Math.min(startY, targetSlot.y) - 130);

      for (let i = 0; i < 4; i++) {
        this.windStreaks.push({
          x0: startX,
          y0: startY + i * 28,
          cx: ctrlX,
          cy: ctrlY + i * 18,
          x1: targetSlot.x + targetSlot.width * 0.5,
          y1: targetSlot.y + targetSlot.height * 0.5,
          startMs: now + i * 45,
          durationMs: dur * 0.78
        });
      }

      this.flyingPosters.push({
        userKey: poster.userKey,
        posterSnap: Object.assign({}, poster),
        targetSlot: Object.assign({}, targetSlot),
        rank,
        startX,
        startY,
        ctrlX,
        ctrlY,
        startAngle: fromLeft ? -0.62 : 0.62,
        startMs: now,
        durationMs: dur,
        landedTriggered: false
      });
    }

    spawnTearOff(poster, sourceSlot, rank, durationMs) {
      const now = performance.now();
      const dur = Math.max(260, durationMs || CFG.effects.tearOffDurationMs || 740);
      const cx = sourceSlot.x + sourceSlot.width * 0.5;
      const cy = sourceSlot.y + sourceSlot.height * 0.5;
      const dir = sourceSlot.colIndex < 3 ? -1 : 1;

      this.spawnBurstParticles(cx, cy, 18, ["#e4cfa8", "#c8a977", "#8f6f46"], 1.15, false);
      this.tearingPosters.push({
        posterSnap: Object.assign({}, poster),
        sourceSlot: Object.assign({}, sourceSlot),
        rank,
        vx: dir * (5.2 + Math.random() * 2.5),
        vy: -4.4,
        gravity: 0.34,
        vRot: dir * 0.048,
        startMs: now,
        durationMs: dur
      });
    }

    spawnBountyRewrite(userKey, slot, addAmount, oldBounty, newBounty, durationMs) {
      const now = performance.now();
      const dur = Math.max(240, durationMs || CFG.effects.bountyRewriteDurationMs || 680);
      const tpl = getPosterTemplate();
      const cx = slot.x + slot.width * tpl.bountyArea.centerX;
      const by = slot.y + slot.height * tpl.bountyArea.centerY;

      const crossedRainbow = !isRainbowBounty(oldBounty) && isRainbowBounty(newBounty);
      const rainbowNow = isRainbowBounty(newBounty);
      const crossedGold = !isLuxuryBounty(oldBounty) && isLuxuryBounty(newBounty);
      const goldNow = isLuxuryBounty(newBounty);

      this.bountyTweens.set(userKey, {
        fromVal: Number(oldBounty) || 0,
        toVal: Number(newBounty) || 0,
        startMs: now,
        durationMs: dur
      });

      this.spawnImpactRing(
        cx,
        by,
        rainbowNow ? "#7df9ff" : (goldNow ? "#fff08a" : "#ffd95e"),
        Math.max(70, slot.width * (crossedRainbow ? 1.0 : (crossedGold ? 0.85 : 0.60))),
        crossedRainbow ? 660 : (crossedGold ? 580 : 440)
      );
      this.spawnBurstParticles(
        cx,
        by,
        crossedRainbow ? 38 : (crossedGold ? 30 : (addAmount >= 150 ? 22 : 12)),
        rainbowNow
          ? PRISM_RAINBOW_STOPS.concat(["#ffffff"])
          : (goldNow ? ["#fff6b3", "#ffd23f", "#ff9914", "#ffffff"] : ["#ffe680", "#ffae34", "#ffffff"]),
        (addAmount >= 500 || crossedGold || crossedRainbow) ? 1.48 : 0.95,
        goldNow || rainbowNow
      );

      this.popups.push({
        x: slot.x + slot.width * 0.5,
        y: slot.y + slot.height * 0.52,
        text: `+${formatBounty(addAmount)} B`,
        isBig: addAmount >= 150 || goldNow,
        isRainbow: rainbowNow || addAmount >= 10000,
        startMs: now,
        durationMs: crossedRainbow ? 1100 : 940
      });

      if (addAmount >= 500 || crossedGold || crossedRainbow) {
        this.triggerScreenShake(crossedRainbow ? 13 : (crossedGold ? 11 : 9), 280);
      }
    }

    getAnimatedBounty(userKey, actualBounty, nowMs) {
      const tw = this.bountyTweens.get(userKey);
      if (!tw) return actualBounty;
      const t = (nowMs - tw.startMs) / tw.durationMs;
      if (t >= 1) {
        this.bountyTweens.delete(userKey);
        return actualBounty;
      }
      return Math.round(tw.fromVal + (tw.toVal - tw.fromVal) * easeOutCubic(t));
    }

    startReorderTransitions(prevRectByUserKey, newPosters, slotRects, durationMs) {
      const now = performance.now();
      const dur = Math.max(220, durationMs || CFG.effects.reorderDurationMs || 640);
      newPosters.forEach((p, newIdx) => {
        const prevRect = prevRectByUserKey.get(p.userKey);
        const nextRect = slotRects[newIdx];
        if (!prevRect || !nextRect) return;
        if (
          Math.abs(prevRect.x - nextRect.x) > 1 ||
          Math.abs(prevRect.y - nextRect.y) > 1 ||
          Math.abs(prevRect.width - nextRect.width) > 1
        ) {
          this.reorderMap.set(p.userKey, {
            fromRect: prevRect,
            toRect: nextRect,
            startMs: now,
            durationMs: dur
          });
        }
      });
    }

    getVisualSlotRect(userKey, targetSlot, nowMs) {
      const tr = this.reorderMap.get(userKey);
      if (!tr) return targetSlot;
      const t = (nowMs - tr.startMs) / tr.durationMs;
      if (t >= 1) {
        this.reorderMap.delete(userKey);
        return targetSlot;
      }
      const e = easeOutCubic(t);
      return {
        slotIndex: targetSlot.slotIndex,
        rowIndex: targetSlot.rowIndex,
        colIndex: targetSlot.colIndex,
        rankId: targetSlot.rankId,
        rankName: targetSlot.rankName,
        tierOrder: targetSlot.tierOrder,
        x: tr.fromRect.x + (tr.toRect.x - tr.fromRect.x) * e,
        y: tr.fromRect.y + (tr.toRect.y - tr.fromRect.y) * e,
        width: tr.fromRect.width + (tr.toRect.width - tr.fromRect.width) * e,
        height: tr.fromRect.height + (tr.toRect.height - tr.fromRect.height) * e
      };
    }

    isPosterMidFlight(userKey, nowMs) {
      return this.flyingPosters.some((f) => f.userKey === userKey && (nowMs - f.startMs) < f.durationMs);
    }

    /**
     * 特別王台座（歴代大海賊王 ＞ 本日の大海賊王）の段階別オーラ描画
     */
    renderSpecialKingUnderlay(c, kingPoster, rect, tier, nowMs) {
      if (!c || !kingPoster || !rect) return;
      const lx = getLuxuryConfig();
      if (!lx.enableRichAuras) return;

      const isAllTime = tier === "all_time_king";
      const cx = rect.x + rect.width * 0.5;
      const cy = rect.y + rect.height * 0.5;
      const pulse = 0.5 + 0.5 * Math.sin(nowMs * (isAllTime ? 0.0052 : 0.0044));

      c.save();
      c.beginPath();
      c.rect(0, 0, STAGE_W, SAFE_AURA_MAX_Y);
      c.clip();

      if (isAllTime) {
        // 【最高峰】歴代大海賊王：プリズム黄金ハロー＋二重逆回転サンバースト（16本＋8本）＋3重脈動オーラ枠＋四隅衛星スター
        const rad = Math.max(rect.width, rect.height) * (0.85 + pulse * 0.07);
        const hue = Math.floor((nowMs * 0.055) % 360);
        const g = c.createRadialGradient(cx, cy, rect.width * 0.16, cx, cy, rad);
        g.addColorStop(0, "rgba(255, 252, 210, 0.78)");
        g.addColorStop(0.42, "rgba(255, 200, 55, 0.44)");
        g.addColorStop(0.74, `hsla(${hue}, 92%, 66%, 0.24)`);
        g.addColorStop(1, "rgba(255, 180, 40, 0)");
        c.fillStyle = g;
        c.beginPath();
        c.arc(cx, cy, rad, 0, Math.PI * 2);
        c.fill();

        // 外側16本サンバースト（時計回り）
        c.save();
        c.translate(cx, cy);
        c.rotate(nowMs * 0.00062);
        const outerRays = 16;
        for (let r = 0; r < outerRays; r++) {
          const ang = (r * Math.PI * 2) / outerRays;
          const rLen = rad * (r % 2 === 0 ? 1.05 : 0.86);
          c.fillStyle = r % 2 === 0
            ? `rgba(255, 244, 155, ${(0.20 + pulse * 0.11).toFixed(2)})`
            : `hsla(${(hue + r * 22) % 360}, 90%, 74%, 0.16)`;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos(ang - 0.07) * rLen, Math.sin(ang - 0.07) * rLen);
          c.lineTo(Math.cos(ang + 0.07) * rLen, Math.sin(ang + 0.07) * rLen);
          c.closePath();
          c.fill();
        }
        c.restore();

        // 内側8本白金スター後光（反時計回り）
        c.save();
        c.translate(cx, cy);
        c.rotate(-nowMs * 0.00095);
        const innerRays = 8;
        c.fillStyle = `rgba(255, 255, 240, ${(0.18 + (1 - pulse) * 0.10).toFixed(2)})`;
        for (let r = 0; r < innerRays; r++) {
          const ang = (r * Math.PI * 2) / innerRays;
          const rLen = rad * 0.76;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos(ang - 0.055) * rLen, Math.sin(ang - 0.055) * rLen);
          c.lineTo(Math.cos(ang + 0.055) * rLen, Math.sin(ang + 0.055) * rLen);
          c.closePath();
          c.fill();
        }
        c.restore();

        // 3重脈動オーラ枠
        c.strokeStyle = createAnimatedRainbowGradient(c, rect.x - 16, rect.y - 14, rect.x + rect.width + 16, rect.y + rect.height + 14, nowMs);
        c.lineWidth = 2.6;
        c.strokeRect(rect.x - 16, rect.y - 14, rect.width + 32, rect.height + 28);

        c.strokeStyle = `rgba(255, 232, 105, ${(0.52 + pulse * 0.36).toFixed(2)})`;
        c.lineWidth = 4.2 + pulse * 2.4;
        c.strokeRect(rect.x - 9, rect.y - 8, rect.width + 18, rect.height + 16);

        c.strokeStyle = "rgba(255, 255, 235, 0.75)";
        c.lineWidth = 1.6;
        c.strokeRect(rect.x - 4, rect.y - 4, rect.width + 8, rect.height + 8);

        // 外周4隅に浮遊する衛星プリズムスター
        const orbitPts = [
          [rect.x - 13, rect.y - 11],
          [rect.x + rect.width + 13, rect.y - 11],
          [rect.x - 13, rect.y + rect.height + 11],
          [rect.x + rect.width + 13, rect.y + rect.height + 11]
        ];
        orbitPts.forEach(([ox, oy], idx) => {
          const wob = Math.sin(nowMs * 0.006 + idx * 1.57) * 2.5;
          const col = PRISM_RAINBOW_STOPS[(idx * 2 + Math.floor(nowMs / 220)) % PRISM_RAINBOW_STOPS.length];
          drawFourPointStar(c, ox, oy + wob, 6.2, 2.2, col, "#1a0a02", 1.1);
        });
      } else {
        // 【第2位】本日の大海賊王：14本ソーラープラチナ後光＋十字フレア光線＋2重ソーラー金オーラ枠
        // （現ROUNDの海賊王より豪華・歴代大海賊王のプリズム二重後光よりは少し控えめ）
        const rad = Math.max(rect.width, rect.height) * (0.79 + pulse * 0.06);
        const g = c.createRadialGradient(cx, cy, rect.width * 0.18, cx, cy, rad);
        g.addColorStop(0, "rgba(255, 246, 175, 0.68)");
        g.addColorStop(0.54, "rgba(255, 182, 42, 0.34)");
        g.addColorStop(0.84, "rgba(240, 95, 28, 0.15)");
        g.addColorStop(1, "rgba(245, 160, 25, 0)");
        c.fillStyle = g;
        c.beginPath();
        c.arc(cx, cy, rad, 0, Math.PI * 2);
        c.fill();

        c.save();
        c.translate(cx, cy);
        c.rotate(-nowMs * 0.00055);
        const rays = 14;
        c.fillStyle = `rgba(255, 242, 150, ${(0.18 + pulse * 0.11).toFixed(2)})`;
        for (let r = 0; r < rays; r++) {
          const ang = (r * Math.PI * 2) / rays;
          const rLen = rad * (r % 2 === 0 ? 1.04 : 0.85);
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos(ang - 0.08) * rLen, Math.sin(ang - 0.08) * rLen);
          c.lineTo(Math.cos(ang + 0.08) * rLen, Math.sin(ang + 0.08) * rLen);
          c.closePath();
          c.fill();
        }
        c.restore();

        // 上下左右のソーラー十字フレア
        const flareW = 7;
        const flareSpanX = rect.width * 0.66 + pulse * 10;
        const flareSpanY = rect.height * 0.62 + pulse * 10;
        c.fillStyle = `rgba(255, 250, 205, ${(0.22 + pulse * 0.14).toFixed(2)})`;
        c.beginPath();
        c.moveTo(cx - flareSpanX, cy);
        c.lineTo(cx, cy - flareW);
        c.lineTo(cx + flareSpanX, cy);
        c.lineTo(cx, cy + flareW);
        c.closePath();
        c.fill();

        c.beginPath();
        c.moveTo(cx, cy - flareSpanY);
        c.lineTo(cx + flareW, cy);
        c.lineTo(cx, cy + flareSpanY);
        c.lineTo(cx - flareW, cy);
        c.closePath();
        c.fill();

        c.strokeStyle = `rgba(255, 236, 120, ${(0.46 + pulse * 0.36).toFixed(2)})`;
        c.lineWidth = 3.8 + pulse * 2.2;
        c.strokeRect(rect.x - 8, rect.y - 7, rect.width + 16, rect.height + 14);

        c.strokeStyle = `rgba(255, 175, 65, ${(0.26 + (1 - pulse) * 0.24).toFixed(2)})`;
        c.lineWidth = 2.2;
        c.strokeRect(rect.x - 14, rect.y - 12, rect.width + 28, rect.height + 24);
      }

      c.restore();
    }

    /**
     * 手配書の背面に描画される3大海賊王＆全24枠多重オーラ
     */
    renderBoardUnderlay(c, posters, slotRects, nowMs, specialKingsContext) {
      if (!c) return;
      this._activePosterRefs = Array.isArray(posters) ? posters : [];
      this._activeSlotRects = slotRects || [];

      let allTimeCtx = null;
      let dailyCtx = null;
      if (specialKingsContext) {
        if (specialKingsContext.allTime || specialKingsContext.daily) {
          allTimeCtx = specialKingsContext.allTime || null;
          dailyCtx = specialKingsContext.daily || null;
        } else if (specialKingsContext.poster && specialKingsContext.rect) {
          allTimeCtx = specialKingsContext;
        }
      }
      this._specialKings = { allTime: allTimeCtx, daily: dailyCtx };

      if (allTimeCtx && allTimeCtx.poster && allTimeCtx.rect) {
        this.renderSpecialKingUnderlay(c, allTimeCtx.poster, allTimeCtx.rect, "all_time_king", nowMs);
      }
      if (dailyCtx && dailyCtx.poster && dailyCtx.rect) {
        this.renderSpecialKingUnderlay(c, dailyCtx.poster, dailyCtx.rect, "daily_king", nowMs);
      }

      const lx = getLuxuryConfig();
      if (!lx.enableRichAuras) return;

      if (Array.isArray(posters) && posters.length > 0) {
        c.save();
        c.beginPath();
        c.rect(0, 0, STAGE_W, SAFE_AURA_MAX_Y);
        c.clip();

        for (let i = 0; i < posters.length; i++) {
          const p = posters[i];
          const baseSlot = slotRects[i];
          if (!p || !baseSlot) continue;
          if (this.isPosterMidFlight(p.userKey, nowMs)) continue;

          const vs = this.getVisualSlotRect(p.userKey, baseSlot, nowMs);
          const rank = RANK_MAP.get(baseSlot.rankId) || CFG.ranks[CFG.ranks.length - 1];
          const level = Number(rank && rank.ornamentLevel) || 1;
          const over1000 = isLuxuryBounty(p.bounty);
          const over10000 = isRainbowBounty(p.bounty);

          if (level <= 1 && !over1000) continue;

          const cx = vs.x + vs.width * 0.5;
          const cy = vs.y + vs.height * 0.5;
          const pulse = 0.5 + 0.5 * Math.sin(nowMs * 0.0045 + i * 0.9);

          if (level >= 4) {
            // 【第3位】現ROUNDの海賊王：12本黄金サンバースト＋2重金紅オーラ枠
            const rad = Math.max(vs.width, vs.height) * (0.73 + pulse * 0.06);
            const g = c.createRadialGradient(cx, cy, vs.width * 0.2, cx, cy, rad);
            g.addColorStop(0, "rgba(255, 230, 112, 0.58)");
            g.addColorStop(0.55, "rgba(255, 162, 35, 0.28)");
            g.addColorStop(0.82, "rgba(220, 55, 20, 0.13)");
            g.addColorStop(1, "rgba(255, 160, 20, 0)");
            c.fillStyle = g;
            c.beginPath();
            c.arc(cx, cy, rad, 0, Math.PI * 2);
            c.fill();

            c.save();
            c.translate(cx, cy);
            c.rotate(nowMs * 0.00052);
            const rays = 12;
            c.fillStyle = `rgba(255, 234, 126, ${(0.15 + pulse * 0.09).toFixed(2)})`;
            for (let r = 0; r < rays; r++) {
              const ang = (r * Math.PI * 2) / rays;
              const rLen = rad * (r % 2 === 0 ? 1.02 : 0.82);
              c.beginPath();
              c.moveTo(0, 0);
              c.lineTo(Math.cos(ang - 0.082) * rLen, Math.sin(ang - 0.082) * rLen);
              c.lineTo(Math.cos(ang + 0.082) * rLen, Math.sin(ang + 0.082) * rLen);
              c.closePath();
              c.fill();
            }
            c.restore();

            c.strokeStyle = over10000
              ? createAnimatedRainbowGradient(c, vs.x - 8, vs.y - 7, vs.x + vs.width + 8, vs.y + vs.height + 7, nowMs)
              : `rgba(255, 224, 92, ${(0.40 + pulse * 0.35).toFixed(2)})`;
            c.lineWidth = 3.4 + pulse * 2.2;
            c.strokeRect(vs.x - 7, vs.y - 6, vs.width + 14, vs.height + 12);

            c.strokeStyle = `rgba(255, 120, 45, ${(0.20 + (1 - pulse) * 0.22).toFixed(2)})`;
            c.lineWidth = 1.9;
            c.strokeRect(vs.x - 12, vs.y - 11, vs.width + 24, vs.height + 22);
          } else if (level === 3) {
            const rad = Math.max(vs.width, vs.height) * (0.68 + pulse * 0.05);
            const g = c.createRadialGradient(cx, cy, vs.width * 0.18, cx, cy, rad);
            g.addColorStop(0, over1000 ? "rgba(255, 215, 95, 0.50)" : "rgba(255, 125, 50, 0.44)");
            g.addColorStop(0.62, "rgba(215, 48, 24, 0.22)");
            g.addColorStop(1, "rgba(180, 25, 15, 0)");
            c.fillStyle = g;
            c.beginPath();
            c.arc(cx, cy, rad, 0, Math.PI * 2);
            c.fill();

            c.fillStyle = over1000
              ? `rgba(255, 200, 75, ${(0.26 + pulse * 0.16).toFixed(2)})`
              : `rgba(255, 98, 38, ${(0.24 + pulse * 0.15).toFixed(2)})`;
            for (let f = 0; f < 5; f++) {
              const fx = vs.x + vs.width * (0.14 + f * 0.18);
              const sway = Math.sin(nowMs * 0.009 + f * 1.7 + i) * 5;
              const fh = 10 + ((f + i) % 2) * 5 + pulse * 6;
              c.beginPath();
              c.moveTo(fx - 9, vs.y + 2);
              c.quadraticCurveTo(fx + sway, vs.y - fh, fx + 9, vs.y + 2);
              c.closePath();
              c.fill();
            }

            c.strokeStyle = over10000
              ? createAnimatedRainbowGradient(c, vs.x - 5, vs.y - 5, vs.x + vs.width + 5, vs.y + vs.height + 5, nowMs)
              : (over1000
                ? `rgba(255, 218, 88, ${(0.38 + pulse * 0.28).toFixed(2)})`
                : `rgba(255, 118, 58, ${(0.32 + pulse * 0.25).toFixed(2)})`);
            c.lineWidth = 2.6 + pulse * 1.5;
            c.strokeRect(vs.x - 5, vs.y - 5, vs.width + 10, vs.height + 10);
          } else if (level === 2) {
            // 七武海（1列7枠横並び gapX=10 でも隣同士が干渉しないシャープな個別蒼銀オーラ）
            const rad = Math.max(vs.width, vs.height) * (0.60 + pulse * 0.04);
            const g = c.createRadialGradient(cx, cy, vs.width * 0.2, cx, cy, rad);
            if (over1000) {
              g.addColorStop(0, "rgba(255, 226, 110, 0.42)");
              g.addColorStop(0.6, "rgba(110, 205, 255, 0.22)");
            } else {
              g.addColorStop(0, "rgba(135, 218, 255, 0.36)");
              g.addColorStop(0.62, "rgba(50, 128, 210, 0.17)");
            }
            g.addColorStop(1, "rgba(30, 90, 160, 0)");
            c.fillStyle = g;
            c.beginPath();
            c.arc(cx, cy, rad, 0, Math.PI * 2);
            c.fill();

            c.strokeStyle = over10000
              ? createAnimatedRainbowGradient(c, vs.x - 3, vs.y - 3, vs.x + vs.width + 3, vs.y + vs.height + 3, nowMs)
              : (over1000
                ? `rgba(255, 222, 98, ${(0.34 + pulse * 0.26).toFixed(2)})`
                : `rgba(145, 224, 255, ${(0.28 + pulse * 0.22).toFixed(2)})`);
            c.lineWidth = 2.0 + pulse * 1.1;
            c.strokeRect(vs.x - 3, vs.y - 3, vs.width + 6, vs.height + 6);
          } else if (over1000) {
            const rad = Math.max(vs.width, vs.height) * 0.60;
            const g = c.createRadialGradient(cx, cy, vs.width * 0.2, cx, cy, rad);
            g.addColorStop(0, "rgba(255, 222, 100, 0.38)");
            g.addColorStop(0.65, "rgba(215, 140, 25, 0.16)");
            g.addColorStop(1, "rgba(215, 140, 25, 0)");
            c.fillStyle = g;
            c.beginPath();
            c.arc(cx, cy, rad, 0, Math.PI * 2);
            c.fill();

            c.strokeStyle = over10000
              ? createAnimatedRainbowGradient(c, vs.x - 3, vs.y - 3, vs.x + vs.width + 3, vs.y + vs.height + 3, nowMs)
              : `rgba(255, 220, 90, ${(0.35 + pulse * 0.25).toFixed(2)})`;
            c.lineWidth = 2.1 + pulse * 1.1;
            c.strokeRect(vs.x - 3, vs.y - 3, vs.width + 6, vs.height + 6);
          }
        }

        c.restore();
      }

      // 常時アンビエント粒子のスポーン
      if (nowMs - this.lastAmbientSpawnMs > 90) {
        this.lastAmbientSpawnMs = nowMs;
        const maxP = (CFG.effects && CFG.effects.maxParticles) || 380;

        // 歴代大海賊王：プリズム＆黄金スター粒子（最も高密度）
        if (allTimeCtx && allTimeCtx.poster && allTimeCtx.rect && this.particles.length < maxP) {
          const gr = allTimeCtx.rect;
          const pCol = Math.random() < 0.5
            ? "#fff3a6"
            : PRISM_RAINBOW_STOPS[Math.floor(Math.random() * PRISM_RAINBOW_STOPS.length)];
          this.particles.push({
            x: gr.x - 6 + Math.random() * (gr.width + 12),
            y: gr.y + gr.height * (0.15 + Math.random() * 0.8),
            vx: (Math.random() - 0.5) * 0.8,
            vy: -1.1 - Math.random() * 1.35,
            gravity: -0.01,
            size: 2.7 + Math.random() * 3.4,
            rotation: 0,
            vRot: 0.05,
            shape: "star",
            color: pCol,
            startMs: nowMs,
            lifeMs: 840
          });
        }

        // 本日の大海賊王：ソーラーゴールド＆白金スター粒子
        if (dailyCtx && dailyCtx.poster && dailyCtx.rect && this.particles.length < maxP && Math.random() < 0.82) {
          const dr = dailyCtx.rect;
          this.particles.push({
            x: dr.x - 4 + Math.random() * (dr.width + 8),
            y: dr.y + dr.height * (0.2 + Math.random() * 0.75),
            vx: (Math.random() - 0.5) * 0.7,
            vy: -1.0 - Math.random() * 1.25,
            gravity: -0.01,
            size: 2.5 + Math.random() * 3.1,
            rotation: 0,
            vRot: 0.04,
            shape: Math.random() < 0.65 ? "star" : "spark",
            color: Math.random() < 0.7 ? "#ffe878" : "#ffffff",
            startMs: nowMs,
            lifeMs: 780
          });
        }

        if (Array.isArray(posters) && posters.length > 0) {
          // 現ROUNDの海賊王
          if (posters[0] && slotRects[0] && this.particles.length < maxP && Math.random() < 0.78) {
            const s0 = this.getVisualSlotRect(posters[0].userKey, slotRects[0], nowMs);
            this.particles.push({
              x: s0.x + Math.random() * s0.width,
              y: s0.y + Math.random() * s0.height,
              vx: (Math.random() - 0.5) * 0.8,
              vy: -1.05 - Math.random() * 1.35,
              gravity: -0.01,
              size: 2.6 + Math.random() * 3.3,
              rotation: 0,
              vRot: 0.05,
              shape: Math.random() < 0.45 ? "star" : "spark",
              color: Math.random() < 0.72 ? "#ffe470" : "#ff5c38",
              startMs: nowMs,
              lifeMs: 780
            });
          }

          // 四皇（1〜4位）
          const yonkoEnd = Math.min(5, posters.length);
          if (yonkoEnd > 1 && this.particles.length < maxP) {
            const pick = 1 + Math.floor(Math.random() * (yonkoEnd - 1));
            const pyPoster = posters[pick];
            const syBase = slotRects[pick];
            if (pyPoster && syBase) {
              const sy = this.getVisualSlotRect(pyPoster.userKey, syBase, nowMs);
              const isOver = isLuxuryBounty(pyPoster.bounty);
              this.particles.push({
                x: sy.x + Math.random() * sy.width,
                y: sy.y + sy.height * (0.3 + Math.random() * 0.7),
                vx: (Math.random() - 0.5) * 0.65,
                vy: -0.95 - Math.random() * 1.2,
                gravity: -0.01,
                size: 2.3 + Math.random() * 2.8,
                rotation: 0,
                vRot: 0,
                shape: isOver && Math.random() < 0.45 ? "star" : "spark",
                color: Math.random() < 0.55 ? "#ff7340" : "#ffd65c",
                startMs: nowMs,
                lifeMs: 640
              });
            }
          }

          // 七武海（5〜11位）
          const shichiEnd = Math.min(12, posters.length);
          if (shichiEnd > 5 && this.particles.length < maxP && Math.random() < 0.75) {
            const pick = 5 + Math.floor(Math.random() * (shichiEnd - 5));
            const psPoster = posters[pick];
            const ssBase = slotRects[pick];
            if (psPoster && ssBase) {
              const ss = this.getVisualSlotRect(psPoster.userKey, ssBase, nowMs);
              const isOver = isLuxuryBounty(psPoster.bounty);
              this.particles.push({
                x: ss.x + Math.random() * ss.width,
                y: ss.y + ss.height * (0.2 + Math.random() * 0.75),
                vx: (Math.random() - 0.5) * 0.45,
                vy: -0.65 - Math.random() * 0.85,
                gravity: -0.005,
                size: 2.0 + Math.random() * 2.5,
                rotation: 0,
                vRot: 0,
                shape: Math.random() < 0.45 ? "star" : "spark",
                color: isOver ? "#ffe270" : (Math.random() < 0.65 ? "#9ee0ff" : "#ffffff"),
                startMs: nowMs,
                lifeMs: 640
              });
            }
          }
        }
      }
    }

    _drawSingleHakiBolt(c, rect, seedBase, outerColor, lineWidth) {
      let h = seedBase >>> 0;
      const nextRand = () => {
        h ^= h << 13;
        h ^= h >>> 17;
        h ^= h << 5;
        return (h >>> 0) / 4294967295;
      };

      const side = Math.floor(nextRand() * 4);
      let sx = rect.x;
      let sy = rect.y;
      let ex = rect.x;
      let ey = rect.y;

      if (side === 0 || side === 1) {
        const xBase = side === 0 ? rect.x - 3 : rect.x + rect.width + 3;
        const yStart = rect.y + nextRand() * (rect.height * 0.55);
        const len = rect.height * (0.34 + nextRand() * 0.30);
        sx = xBase;
        sy = yStart;
        ex = xBase + (side === 0 ? -1 : 1) * (4 + nextRand() * 8);
        ey = Math.min(rect.y + rect.height + 4, yStart + len);
      } else {
        const yBase = side === 2 ? rect.y - 3 : rect.y + rect.height + 3;
        const xStart = rect.x + nextRand() * (rect.width * 0.55);
        const len = rect.width * (0.34 + nextRand() * 0.32);
        sx = xStart;
        sy = yBase;
        ex = Math.min(rect.x + rect.width + 4, xStart + len);
        ey = yBase + (side === 2 ? -1 : 1) * (4 + nextRand() * 7);
      }

      if (ey > SAFE_AURA_MAX_Y - 4 || sy > SAFE_AURA_MAX_Y - 4) return;

      const segs = 4;
      const pts = [[sx, sy]];
      for (let s = 1; s < segs; s++) {
        const t = s / segs;
        const jitterX = (nextRand() - 0.5) * 14;
        const jitterY = (nextRand() - 0.5) * 14;
        pts.push([sx + (ex - sx) * t + jitterX, sy + (ey - sy) * t + jitterY]);
      }
      pts.push([ex, ey]);

      c.save();
      c.strokeStyle = outerColor;
      c.lineWidth = lineWidth;
      c.lineCap = "round";
      c.lineJoin = "bevel";
      c.beginPath();
      pts.forEach(([px, py], idx) => {
        if (idx === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      });
      c.stroke();

      c.strokeStyle = "#fffef5";
      c.lineWidth = 1.35;
      c.stroke();
      c.restore();
    }

    /**
     * 3大海賊王（歴代3本 ＞ 本日2〜3本 ＞ 現ROUND2本）＆四皇外縁の覇気風スパーク稲妻
     */
    _drawHakiLightningOverlay(c, nowMs) {
      const lx = getLuxuryConfig();
      if (!lx.enableRichAuras) return;
      const stepSeed = Math.floor(nowMs / 70);

      // 1. 歴代大海賊王：常時3本の覇気稲妻（黄金・真紅・プリズムシアン/バイオレット）
      const allTime = this._specialKings && this._specialKings.allTime;
      if (allTime && allTime.poster && allTime.rect) {
        const prismCol = PRISM_RAINBOW_STOPS[stepSeed % PRISM_RAINBOW_STOPS.length];
        const bolts = [
          "rgba(255, 208, 48, 0.94)",
          "rgba(242, 42, 52, 0.90)",
          prismCol
        ];
        bolts.forEach((col, bIdx) => {
          const seed = (stepSeed * 2654435761) ^ (701 * 97531) ^ (bIdx * 51427);
          this._drawSingleHakiBolt(c, allTime.rect, seed, col, 3.8);
        });
      }

      // 2. 本日の大海賊王：2〜3本のソーラー黄金＆紅蓮スパーク稲妻
      const daily = this._specialKings && this._specialKings.daily;
      if (daily && daily.poster && daily.rect) {
        const boltCount = stepSeed % 2 === 0 ? 3 : 2;
        const cols = [
          "rgba(255, 212, 56, 0.92)",
          "rgba(255, 132, 32, 0.88)",
          "rgba(238, 52, 38, 0.86)"
        ];
        for (let b = 0; b < boltCount; b++) {
          const seed = (stepSeed * 2246822519) ^ (809 * 65537) ^ (b * 40503);
          this._drawSingleHakiBolt(c, daily.rect, seed, cols[b], 3.5);
        }
      }

      // 3. 現ROUNDの海賊王（常時2本）＆ 四皇（1本）
      const posters = this._activePosterRefs;
      const slots = this._activeSlotRects;
      if (!posters || posters.length === 0) return;

      const maxCheck = Math.min(5, posters.length);
      for (let i = 0; i < maxCheck; i++) {
        const p = posters[i];
        const baseSlot = slots[i];
        if (!p || !baseSlot || this.isPosterMidFlight(p.userKey, nowMs)) continue;

        const isKing = i === 0;
        const over1000 = isLuxuryBounty(p.bounty);
        if (!isKing && !over1000 && ((stepSeed + i) % 4 !== 0)) continue;

        const vs = this.getVisualSlotRect(p.userKey, baseSlot, nowMs);
        const boltCount = isKing ? 2 : 1;

        for (let b = 0; b < boltCount; b++) {
          const seed = (stepSeed * 2654435761) ^ ((i + 1) * 97531) ^ (b * 40503);
          const col = isKing
            ? (b === 0 ? "rgba(255, 195, 45, 0.88)" : "rgba(235, 45, 35, 0.84)")
            : "rgba(255, 120, 40, 0.80)";
          this._drawSingleHakiBolt(c, vs, seed, col, isKing ? 3.3 : 2.5);
        }
      }
    }

    renderBoardOverlay(c, nowMs, drawPosterCallback) {
      if (!c) return;
      const frozen = nowMs < this.hitStopUntilMs;

      this._drawHakiLightningOverlay(c, nowMs);

      for (let i = this.windStreaks.length - 1; i >= 0; i--) {
        const ws = this.windStreaks[i];
        if (nowMs < ws.startMs) continue;
        const t = (nowMs - ws.startMs) / ws.durationMs;
        if (t >= 1) {
          this.windStreaks.splice(i, 1);
          continue;
        }
        c.save();
        c.strokeStyle = `rgba(245, 248, 255, ${(1 - t) * 0.55})`;
        c.lineWidth = Math.max(1.5, (1 - t) * 5);
        c.beginPath();
        c.moveTo(ws.x0, ws.y0);
        c.quadraticCurveTo(ws.cx, ws.cy, ws.x1, ws.y1);
        c.stroke();
        c.restore();
      }

      for (let i = this.tearingPosters.length - 1; i >= 0; i--) {
        const tp = this.tearingPosters[i];
        const t = (nowMs - tp.startMs) / tp.durationMs;
        if (t >= 1) {
          this.tearingPosters.splice(i, 1);
          continue;
        }
        const frames = (nowMs - tp.startMs) / 16.67;
        const curX = tp.sourceSlot.x + tp.vx * frames;
        const curY = tp.sourceSlot.y + tp.vy * frames + 0.5 * tp.gravity * frames * frames;
        const rot = tp.vRot * frames;

        c.save();
        c.globalAlpha = 1 - easeInQuad(t);
        c.translate(curX + tp.sourceSlot.width * 0.5, curY + tp.sourceSlot.height * 0.5);
        c.rotate(rot);
        c.scale(1 - t * 0.22, 1 - t * 0.22);
        if (typeof drawPosterCallback === "function") {
          const localSlot = Object.assign({}, tp.sourceSlot, {
            x: -tp.sourceSlot.width * 0.5,
            y: -tp.sourceSlot.height * 0.5
          });
          drawPosterCallback(c, localSlot, tp.posterSnap, tp.rank, nowMs);
        }
        c.strokeStyle = "rgba(255, 240, 200, 0.85)";
        c.lineWidth = 3.5;
        c.beginPath();
        c.moveTo(-tp.sourceSlot.width * 0.48, -tp.sourceSlot.height * 0.35);
        c.lineTo(tp.sourceSlot.width * 0.48, tp.sourceSlot.height * 0.35);
        c.stroke();
        c.restore();
      }

      for (let i = this.flyingPosters.length - 1; i >= 0; i--) {
        const fp = this.flyingPosters[i];
        const rawT = (nowMs - fp.startMs) / fp.durationMs;
        if (rawT >= 1) {
          if (!fp.landedTriggered) {
            fp.landedTriggered = true;
            const lx = fp.targetSlot.x + fp.targetSlot.width * 0.5;
            const ly = fp.targetSlot.y + fp.targetSlot.height * 0.5;
            const highLanding = isLuxuryBounty(fp.posterSnap && fp.posterSnap.bounty);
            this.spawnImpactRing(lx, ly, "#ffe382", Math.max(95, fp.targetSlot.width * 0.84), 480);
            this.spawnBurstParticles(lx, ly, highLanding ? 28 : 20, ["#fff2b8", "#e8c27a", "#ffd04d"], 1.15, highLanding);
            this.triggerHitStop(70);
            this.triggerScreenShake(9, 250);
          }
          this.flyingPosters.splice(i, 1);
          continue;
        }
        const e = easeOutCubic(rawT);
        const inv = 1 - e;
        const bx = inv * inv * fp.startX + 2 * inv * e * fp.ctrlX + e * e * fp.targetSlot.x;
        const by = inv * inv * fp.startY + 2 * inv * e * fp.ctrlY + e * e * fp.targetSlot.y;
        const angle = fp.startAngle * (1 - e) + Math.sin(rawT * Math.PI * 3) * 0.08 * (1 - e);
        const scale = 1.42 - 0.42 * e;
        const flutterX = (0.82 + 0.18 * Math.cos(rawT * Math.PI * 2.5)) * scale;

        c.save();
        c.translate(bx + fp.targetSlot.width * 0.5, by + fp.targetSlot.height * 0.5);
        c.rotate(angle);
        c.scale(flutterX, scale);
        if (typeof drawPosterCallback === "function") {
          const localSlot = Object.assign({}, fp.targetSlot, {
            x: -fp.targetSlot.width * 0.5,
            y: -fp.targetSlot.height * 0.5
          });
          drawPosterCallback(c, localSlot, fp.posterSnap, fp.rank, nowMs);
        }
        c.restore();
      }

      for (let i = this.rings.length - 1; i >= 0; i--) {
        const rg = this.rings[i];
        const t = (nowMs - rg.startMs) / rg.durationMs;
        if (t >= 1) {
          this.rings.splice(i, 1);
          continue;
        }
        const rad = 14 + easeOutCubic(t) * rg.maxRadius;
        c.save();
        c.strokeStyle = rg.color;
        c.globalAlpha = (1 - t) * 0.88;
        c.lineWidth = Math.max(1.5, (1 - t) * 7);
        c.beginPath();
        c.arc(rg.x, rg.y, rad, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        const t = (nowMs - pt.startMs) / pt.lifeMs;
        if (t >= 1 || pt.y > SAFE_AURA_MAX_Y + 12 || pt.y < 8) {
          this.particles.splice(i, 1);
          continue;
        }
        if (!frozen) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += pt.gravity;
          pt.rotation += pt.vRot;
        }
        c.save();
        c.globalAlpha = 1 - t;
        c.fillStyle = pt.color;
        c.translate(pt.x, pt.y);
        c.rotate(pt.rotation);
        if (pt.shape === "scrap") {
          c.fillRect(-pt.size, -pt.size * 0.6, pt.size * 2, pt.size * 1.2);
        } else if (pt.shape === "star") {
          const sr = pt.size * (1.35 - t * 0.4);
          drawFourPointStar(c, 0, 0, sr, sr * 0.38, pt.color, "#1f0e02", 0.8);
        } else {
          c.beginPath();
          c.arc(0, 0, pt.size * (1 - t * 0.4), 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      }

      for (let i = this.popups.length - 1; i >= 0; i--) {
        const pp = this.popups[i];
        const t = (nowMs - pp.startMs) / pp.durationMs;
        if (t >= 1) {
          this.popups.splice(i, 1);
          continue;
        }
        const py = Math.max(28, pp.y - easeOutCubic(t) * 46);
        const alpha = t < 0.7 ? 1 : (1 - (t - 0.7) / 0.3);
        const fontPx = pp.isBig ? 36 : 28;

        c.save();
        c.globalAlpha = clamp(alpha, 0, 1);
        c.font = `900 ${fontPx}px ${BOUNTY_NUM_FONT_FAMILY}`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.strokeStyle = "#100602";
        c.lineWidth = 7.0;
        c.lineJoin = "round";
        c.strokeText(pp.text, pp.x, py);
        if (pp.isRainbow) {
          c.fillStyle = createAnimatedRainbowGradient(c, pp.x - 110, py - 14, pp.x + 110, py + 14, nowMs);
        } else {
          c.fillStyle = pp.isBig ? "#ffe46b" : "#98f7b8";
        }
        c.fillText(pp.text, pp.x, py);
        c.restore();
      }
    }
  }

  // =========================================================================
  // 4. 統合コントローラ公開・カットイン制御（10,000Bレインボー文字＆リザルト対応）
  // =========================================================================
  const lumaPlayer = new VideoLumaKeyPlayer();
  const morphRenderer = new CutinPosterMorphRenderer();
  const motion = new BoardMotionManager();

  let gameBridgeAttached = false;
  let cutinResolveTimer = null;
  let pendingCutinResolve = null;

  function flushPendingCutin() {
    if (cutinResolveTimer) {
      clearTimeout(cutinResolveTimer);
      cutinResolveTimer = null;
    }
    if (typeof pendingCutinResolve === "function") {
      const fn = pendingCutinResolve;
      pendingCutinResolve = null;
      fn();
    }
  }

  function applyCutinHtmlLuxuryStyle(nameEl, bountyEl, bountyVal, isDown, forceLuxury) {
    const useRainbow = !isDown && isRainbowBounty(bountyVal);
    const useGold = !isDown && !useRainbow && (Boolean(forceLuxury) || isLuxuryBounty(bountyVal));

    [nameEl, bountyEl].forEach((el, idx) => {
      if (!el) return;
      el.classList.toggle("is-rainbow-text", useRainbow);
      if (useRainbow) {
        el.style.color = "";
        el.style.textShadow = "";
      } else if (useGold) {
        el.style.color = idx === 0 ? "#ffe875" : "#fff08a";
        el.style.textShadow = "-3px -3px 0 #120702, 3px -3px 0 #120702, -3px 3px 0 #120702, 3px 3px 0 #120702, 0 5px 0 #090301";
      } else {
        el.style.color = "";
        el.style.textShadow = "";
      }
    });
  }

  function updateFxStatusBanner() {
    const statusEl = byId("fx-asset-status");
    if (!statusEl) return;

    const vids = (CFG.assets && CFG.assets.videos) || {};
    const upVidReady = lumaPlayer.videoAvailability.get(vids.cutinRankUp) === "available";
    const downVidReady = lumaPlayer.videoAvailability.get(vids.cutinRankDown) === "available";

    const shaderInfo = lumaPlayer.forceCssFallback
      ? `CSS ${lumaPlayer.fallbackBlendMode}合成`
      : (lumaPlayer.webglReady ? "WebGL Luma透過OK" : "内蔵コード合成");

    const emblemInfo = `紋章[昇:${morphRenderer.emblemAssets.up ? "画像OK" : "SVG"} / 降:${morphRenderer.emblemAssets.down ? "画像OK" : "SVG"}]`;
    const vidInfo = (upVidReady || downVidReady)
      ? `動画[昇/リザルト:${upVidReady ? "有" : "内蔵"} / 降:${downVidReady ? "有" : "内蔵"}]`
      : "動画未配置(内蔵変身演出)";

    statusEl.textContent = `演出: ${shaderInfo} | ${emblemInfo} | ${vidInfo} | 3大海賊王＆10000B虹文字ON`;
  }

  function bindLumaSliders() {
    const thSlider = byId("slider-luma-threshold");
    const thVal = byId("val-luma-threshold");
    const sfSlider = byId("slider-luma-softness");
    const sfVal = byId("val-luma-softness");

    if (thSlider) {
      thSlider.value = String(Math.round(lumaPlayer.threshold * 100));
      if (thVal) thVal.textContent = lumaPlayer.threshold.toFixed(2);
      thSlider.addEventListener("input", () => {
        const v = Number(thSlider.value) / 100;
        lumaPlayer.setParams(v, lumaPlayer.softness);
        if (thVal) thVal.textContent = lumaPlayer.threshold.toFixed(2);
      });
    }

    if (sfSlider) {
      sfSlider.value = String(Math.round(lumaPlayer.softness * 100));
      if (sfVal) sfVal.textContent = lumaPlayer.softness.toFixed(2);
      sfSlider.addEventListener("input", () => {
        const v = Number(sfSlider.value) / 100;
        lumaPlayer.setParams(lumaPlayer.threshold, v);
        if (sfVal) sfVal.textContent = lumaPlayer.softness.toFixed(2);
      });
    }
  }

  function playRichCutin(opts) {
    flushPendingCutin();

    return new Promise((resolve) => {
      const overlay = byId("cutin-overlay");
      const card = byId("cutin-card");
      const badge = byId("cutin-badge");
      const route = byId("cutin-rank-route");
      const nameEl = byId("cutin-user-name");
      const bountyEl = byId("cutin-bounty-text");

      if (!overlay || !card) {
        resolve();
        return;
      }

      const isRoundResult = opts.mode === "round_result" || opts.direction === "round_result";
      const isDown = !isRoundResult && opts.direction === "down";
      const hasWinner = isRoundResult ? Boolean(opts.hasWinner !== false && opts.poster) : true;

      const kingRank = RANK_MAP.get("pirate_king") || CFG.ranks[0];
      const fromRank = opts.fromRank || (isDown ? RANK_MAP.get("yonko") : RANK_MAP.get("rookie")) || CFG.ranks[CFG.ranks.length - 1];
      const toRank = isRoundResult ? kingRank : (opts.toRank || (isDown ? RANK_MAP.get("rookie") : kingRank));
      const waitMs = Math.max(700, Number(opts.durationMs) || (isRoundResult ? 4500 : (isDown ? 2600 : 3200)));
      const roundNum = Math.max(1, Math.floor(Number(opts.roundNumber) || 1));
      const bountyNum = Number(opts.bounty ?? (opts.poster && opts.poster.bounty)) || 0;
      const over1000 = !isDown && isLuxuryBounty(bountyNum);

      card.classList.toggle("is-rank-down", isDown);
      card.classList.toggle("is-round-result", isRoundResult);

      if (isRoundResult) {
        if (hasWinner) {
          if (badge) badge.textContent = opts.badgeText || `ROUND ${roundNum} RESULT!`;
          if (route) route.textContent = opts.routeText || `第${roundNum}ROUND 海賊王！`;
          if (nameEl) nameEl.textContent = opts.nickname || (opts.poster && opts.poster.nickname) || "名無しの海賊";
          if (bountyEl) {
            bountyEl.textContent = over1000
              ? `✦ B ${formatBounty(bountyNum)} ✦`
              : `B ${formatBounty(bountyNum)}`;
          }
          applyCutinHtmlLuxuryStyle(nameEl, bountyEl, bountyNum, false, over1000);
        } else {
          if (badge) badge.textContent = `ROUND ${roundNum} FINISHED`;
          if (route) route.textContent = `第${roundNum}ROUND 終了`;
          if (nameEl) nameEl.textContent = "当ラウンド 海賊王該当者なし";
          if (bountyEl) bountyEl.textContent = `NEXT → ROUND ${roundNum + 1}`;
          applyCutinHtmlLuxuryStyle(nameEl, bountyEl, 0, false, false);
        }
      } else {
        if (badge) badge.textContent = isDown ? "RANK DOWN" : "RANK UP!";
        if (route) route.textContent = `${fromRank.name} → ${toRank.name}`;
        if (nameEl) nameEl.textContent = opts.nickname || "名無しの海賊";
        if (bountyEl) {
          bountyEl.textContent = over1000
            ? `✦ B ${formatBounty(bountyNum)} ✦`
            : `B ${formatBounty(bountyNum)}`;
        }
        applyCutinHtmlLuxuryStyle(nameEl, bountyEl, bountyNum, isDown, false);
      }

      overlay.hidden = false;

      const vids = (CFG.assets && CFG.assets.videos) || {};
      const videoUrl = isDown ? vids.cutinRankDown : vids.cutinRankUp;
      lumaPlayer.tryPlay(videoUrl);

      morphRenderer.start({
        mode: isRoundResult ? "round_result" : "rank_change",
        direction: isDown ? "down" : "up",
        hidePoster: isRoundResult && !hasWinner,
        isNewGreatKing: Boolean(opts.isNewGreatKing),
        isNewDailyKing: Boolean(opts.isNewDailyKing),
        captionText: opts.captionText || "",
        fromRank,
        toRank,
        poster: opts.poster,
        nickname: opts.nickname,
        bounty: bountyNum,
        avatarSeed: opts.avatarSeed,
        durationMs: waitMs
      });

      motion.triggerScreenShake(isDown ? 7 : (isRoundResult ? 13 : 12), 340);

      pendingCutinResolve = resolve;
      cutinResolveTimer = setTimeout(() => {
        cutinResolveTimer = null;
        pendingCutinResolve = null;
        overlay.hidden = true;
        card.classList.remove("is-round-result");
        lumaPlayer.stop();
        morphRenderer.stop();
        resolve();
      }, waitMs);
    });
  }

  function playRoundResultCutin(opts) {
    return playRichCutin(Object.assign({}, opts, {
      mode: "round_result",
      direction: "round_result"
    }));
  }

  const PirateFX = {
    attachGameBridge() {
      gameBridgeAttached = true;
      return PirateFX;
    },
    setLumaParams(threshold, softness) {
      lumaPlayer.setParams(threshold, softness);
      const thSlider = byId("slider-luma-threshold");
      const thVal = byId("val-luma-threshold");
      const sfSlider = byId("slider-luma-softness");
      const sfVal = byId("val-luma-softness");
      if (thSlider) thSlider.value = String(Math.round(lumaPlayer.threshold * 100));
      if (thVal) thVal.textContent = lumaPlayer.threshold.toFixed(2);
      if (sfSlider) sfSlider.value = String(Math.round(lumaPlayer.softness * 100));
      if (sfVal) sfVal.textContent = lumaPlayer.softness.toFixed(2);
    },
    getLumaParams() {
      return { threshold: lumaPlayer.threshold, softness: lumaPlayer.softness };
    },
    getProcessedFrameForRank(rankId) {
      return morphRenderer.getProcessedFrameForRank(rankId);
    },
    posterArt,
    playRichCutin,
    playRoundResultCutin,
    motion,
    clearAllActiveEffects() {
      motion.clearAll();
      lumaPlayer.stop();
      morphRenderer.stop();
      const overlay = byId("cutin-overlay");
      const card = byId("cutin-card");
      if (overlay) overlay.hidden = true;
      if (card) card.classList.remove("is-round-result", "is-rank-down");
      flushPendingCutin();
    }
  };

  function bootPirateFX() {
    lumaPlayer.init();
    morphRenderer.preloadAssets();
    bindLumaSliders();
    updateFxStatusBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootPirateFX);
  } else {
    bootPirateFX();
  }

  global.PirateFX = PirateFX;
})(typeof window !== "undefined" ? window : globalThis);