(function () {
  'use strict';

  function injectChimesStyles() {
    const old = document.getElementById('vl-gov-chimes-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-chimes-styles';
    style.textContent = `
      .vl-chimes-overlay {
        position: fixed;
        inset: 0;
        z-index: 95;
        display: none;
        background: #030712;
        pointer-events: auto;
        overflow: hidden;
        opacity: 0;
        transition: opacity 0.35s ease;
      }
      .vl-chimes-overlay.open { display: block; }
      .vl-chimes-overlay.visible { opacity: 1; }
      .vl-chimes-canvas { width: 100%; height: 100%; display: block; }

      .vl-chimes-close-btn {
        position: absolute;
        top: 18px;
        right: 22px;
        z-index: 98;
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(250, 204, 21, 0.35);
        color: #f8fafc;
        padding: 8px 16px;
        border-radius: 6px;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        backdrop-filter: blur(5px);
      }
      .vl-chimes-close-btn:hover { background: rgba(185, 28, 28, 0.88); }

      .vl-chimes-strike-badge {
        position: absolute;
        bottom: 26px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 98;
        background: rgba(9, 13, 24, 0.86);
        border: 1.5px solid rgba(250, 204, 21, 0.5);
        color: #fef08a;
        padding: 10px 26px;
        border-radius: 999px;
        font-family: 'Times New Roman', serif;
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 1.1px;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.9);
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }

  const VLGovChimesAndSky = {
    chimesOpen: false,
    chimesRaf: null,
    chimesAudio: null,
    chimesStartTs: 0,
    starsCache: null,

    init() {
      injectChimesStyles();
      this.createChimesDOM();
      this.hookWorldAtmosphereLightsAndSnow();
      this.bindEvents();
    },

    createChimesDOM() {
      if (document.getElementById('vl-chimes-overlay')) return;
      const ov = document.createElement('div');
      ov.className = 'vl-chimes-overlay';
      ov.id = 'vl-chimes-overlay';
      ov.innerHTML =
        '<canvas class="vl-chimes-canvas" id="vl-chimes-canvas"></canvas>' +
        '<div class="vl-chimes-strike-badge" id="vl-chimes-badge">СПАССКАЯ БАШНЯ • МОСКОВСКИЙ КРЕМЛЬ</div>' +
        '<button type="button" class="vl-chimes-close-btn" id="vl-chimes-close">Закрыть [ESC]</button>';
      document.body.appendChild(ov);
      document.getElementById('vl-chimes-close').onclick = () => this.stopGlobalChimes();
    },

    // Синхронизировано 1-в-1 с аудиофайлом sounds/kuranti.mp3 (43 сек):
    // 00:00-00:02 пауза -> 12 ударов с шагом 3.35 сек (02s, 5.35s, 8.7s ... 38.85s) -> автозакрытие на 43.0s
    startGlobalChimes() {
      if (window.VLGovFaction?.isOpen) VLGovFaction.close();
      if (window.VLChat?.isOpen) VLChat.close();
      if (window.VLRadial?.isOpen) VLRadial.close();
      if (window.VLGovUniformsAndEpaulettes?.closeGovBadge) VLGovUniformsAndEpaulettes.closeGovBadge();
      document.getElementById('vl-ep-inspect-overlay')?.classList.remove('open');

      const p = window.VLCharacters?.player || window.VLCore?.player;
      const pName = p?._realShortName || p?._realName || p?.shortName || p?.name || 'Денис Вишневский';
      if (window.VLChat) {
        VLChat.addMessage('[Государственное вещание] ' + pName + ' запустил бой Кремлёвских курантов по всей области!', '#FACC15');
      }

      const ov = document.getElementById('vl-chimes-overlay');
      const canvas = document.getElementById('vl-chimes-canvas');
      if (!ov || !canvas) return;

      ov.classList.add('open');
      requestAnimationFrame(() => ov.classList.add('visible'));

      this.chimesOpen = true;
      this.chimesStartTs = performance.now();

      if (this.chimesAudio) {
        this.chimesAudio.pause();
        this.chimesAudio.currentTime = 0;
      }
      this.chimesAudio = new Audio('sounds/kuranti.mp3');
      this.chimesAudio.volume = 0.95;
      this.chimesAudio.onended = () => {
        if (this.chimesOpen) this.stopGlobalChimes();
      };
      this.chimesAudio.play().catch(() => {});

      const firstStrikeSec = 2.0;
      const strikeInterval = 3.35;
      const totalStrikes = 12;
      const totalTrackSec = 43.2;

      const renderFrame = (now) => {
        if (!this.chimesOpen) return;
        const W = (canvas.width = window.innerWidth);
        const H = (canvas.height = window.innerHeight);
        const ctx = canvas.getContext('2d');

        // Берём точное текущее время аудиодорожки (если играет) или таймер
        const audioTime = (this.chimesAudio && !this.chimesAudio.paused && this.chimesAudio.currentTime > 0)
          ? this.chimesAudio.currentTime
          : (now - this.chimesStartTs) / 1000;

        if (audioTime >= totalTrackSec) {
          this.stopGlobalChimes();
          return;
        }

        const activeSec = Math.max(0, audioTime - firstStrikeSec);
        const strikeIndex = audioTime < firstStrikeSec
          ? 0
          : Math.min(totalStrikes, Math.floor(activeSec / strikeInterval) + 1);

        const timeSinceStrike = strikeIndex > 0
          ? activeSec - (strikeIndex - 1) * strikeInterval
          : 99;
        const bellPulse = strikeIndex > 0 ? Math.exp(-timeSinceStrike * 1.45) : 0;

        const badge = document.getElementById('vl-chimes-badge');
        if (badge) {
          if (strikeIndex === 0) {
            badge.textContent = 'СПАССКАЯ БАШНЯ • МОСКОВСКИЙ КРЕМЛЬ • 23:59:58';
          } else {
            badge.textContent = 'БОЙ КРЕМЛЁВСКИХ КУРАНТОВ • УДАР ' + strikeIndex + ' ИЗ ' + totalStrikes;
          }
        }

        this.drawHighDetailKremlinClockwork(ctx, W, H, audioTime, activeSec, bellPulse);
        this.chimesRaf = requestAnimationFrame(renderFrame);
      };

      this.chimesRaf = requestAnimationFrame(renderFrame);
    },

    stopGlobalChimes() {
      this.chimesOpen = false;
      if (this.chimesRaf) {
        cancelAnimationFrame(this.chimesRaf);
        this.chimesRaf = null;
      }
      if (this.chimesAudio) {
        this.chimesAudio.pause();
        this.chimesAudio.currentTime = 0;
      }
      const ov = document.getElementById('vl-chimes-overlay');
      if (ov) {
        ov.classList.remove('visible');
        setTimeout(() => ov.classList.remove('open'), 320);
      }
    },

    drawHighDetailKremlinClockwork(ctx, W, H, elapsed, activeSec, bellPulse) {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#020614');
      sky.addColorStop(0.5, '#07122b');
      sky.addColorStop(1, '#0d1e42');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 65; i++) {
        const sx = ((i * 197) % 1000) / 1000 * W;
        const sy = ((i * 353) % 1000) / 1000 * H * 0.78;
        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 1.4 + i));
        ctx.fillStyle = 'rgba(226, 232, 240, ' + twinkle.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3 === 0 ? 1.5 : 0.9), 0, Math.PI * 2);
        ctx.fill();
      }

      const cx = W * 0.50;
      const cy = H * 0.50;
      const dialR = Math.min(W, H) * 0.25;
      const towerW = dialR * 2.52;
      const towerLeft = cx - towerW * 0.5;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 45;
      const wallGrad = ctx.createLinearGradient(towerLeft, 0, towerLeft + towerW, 0);
      wallGrad.addColorStop(0, '#360d09');
      wallGrad.addColorStop(0.14, '#6b1d15');
      wallGrad.addColorStop(0.35, '#8c281e');
      wallGrad.addColorStop(0.5, '#992d22');
      wallGrad.addColorStop(0.65, '#8c281e');
      wallGrad.addColorStop(0.86, '#631912');
      wallGrad.addColorStop(1, '#2e0a07');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(towerLeft, 0, towerW, H);
      ctx.restore();

      const brickH = 11;
      const brickW = 26;
      for (let row = 0, by = 0; by < H; row++, by += brickH) {
        ctx.fillStyle = 'rgba(18, 4, 3, 0.34)';
        ctx.fillRect(towerLeft, by, towerW, 1.2);
        const offset = (row % 2) * (brickW * 0.5);
        for (let bx = towerLeft + offset; bx < towerLeft + towerW; bx += brickW) {
          ctx.fillRect(bx, by, 1.1, brickH);
          if ((row + Math.floor(bx)) % 5 === 0) {
            ctx.fillStyle = 'rgba(255, 190, 160, 0.045)';
            ctx.fillRect(bx + 2, by + 2, brickW - 4, brickH - 4);
            ctx.fillStyle = 'rgba(18, 4, 3, 0.34)';
          }
        }
      }

      const pillarW = 24;
      [-towerW * 0.5 - 6, towerW * 0.5 - pillarW + 6].forEach((pxOff) => {
        const px = cx + pxOff;
        const pGrad = ctx.createLinearGradient(px, 0, px + pillarW, 0);
        pGrad.addColorStop(0, '#94a3b8');
        pGrad.addColorStop(0.4, '#f1f5f9');
        pGrad.addColorStop(1, '#64748b');
        ctx.fillStyle = pGrad;
        ctx.fillRect(px, cy - dialR * 1.35, pillarW, dialR * 2.8);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
        ctx.fillRect(px + 6, cy - dialR * 1.3, 2, dialR * 2.7);
        ctx.fillRect(px + 12, cy - dialR * 1.3, 2, dialR * 2.7);
        ctx.fillRect(px + 18, cy - dialR * 1.3, 2, dialR * 2.7);

        const spireBaseY = cy - dialR * 1.35;
        ctx.fillStyle = '#0f3d2e';
        ctx.beginPath();
        ctx.moveTo(px - 4, spireBaseY);
        ctx.lineTo(px + pillarW * 0.5, spireBaseY - dialR * 0.48);
        ctx.lineTo(px + pillarW + 4, spireBaseY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(px + pillarW * 0.5, spireBaseY - dialR * 0.51, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });

      [cy - dialR * 1.32, cy + dialR * 1.24].forEach((ky) => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(towerLeft - 14, ky + 6, towerW + 28, 18);

        const kGrad = ctx.createLinearGradient(0, ky, 0, ky + 18);
        kGrad.addColorStop(0, '#f8fafc');
        kGrad.addColorStop(0.5, '#e2e8f0');
        kGrad.addColorStop(1, '#94a3b8');
        ctx.fillStyle = kGrad;
        ctx.fillRect(towerLeft - 14, ky, towerW + 28, 18);

        ctx.fillStyle = '#475569';
        for (let dx = towerLeft - 8; dx < towerLeft + towerW + 8; dx += 14) {
          ctx.fillRect(dx, ky + 13, 7, 5);
        }
      });

      const kokCount = 7;
      const kokSpan = towerW * 0.92;
      const kokStep = kokSpan / kokCount;
      for (let k = 0; k < kokCount; k++) {
        const kx = cx - kokSpan * 0.5 + kokStep * (k + 0.5);
        const ky = cy - dialR * 1.32;
        ctx.fillStyle = '#f1f5f9';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(kx, ky, kokStep * 0.46, Math.PI, 0);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(kx, ky - kokStep * 0.22, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // 4. Резной золотой корпус циферблата Кремлёвских курантов с глубокой тенью и фасками
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 12;

      const outerRim = ctx.createRadialGradient(cx, cy, dialR * 0.92, cx, cy, dialR * 1.16);
      outerRim.addColorStop(0, '#78350f');
      outerRim.addColorStop(0.28, '#fef08a');
      outerRim.addColorStop(0.55, '#eab308');
      outerRim.addColorStop(0.82, '#fef9c3');
      outerRim.addColorStop(1, '#713f12');
      ctx.fillStyle = outerRim;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR * 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      for (let b = 0; b < 24; b++) {
        const ba = (b / 24) * Math.PI * 2;
        const bx = cx + Math.cos(ba) * dialR * 1.075;
        const by = cy + Math.sin(ba) * dialR * 1.075;
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(bx, by, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      const glowAlpha = 0.08 + bellPulse * 0.24;
      const dialGrad = ctx.createRadialGradient(cx - dialR * 0.22, cy - dialR * 0.22, dialR * 0.05, cx, cy, dialR);
      dialGrad.addColorStop(0, '#27231d');
      dialGrad.addColorStop(0.65, '#11100e');
      dialGrad.addColorStop(1, '#050506');
      ctx.fillStyle = dialGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(250, 204, 21, ' + glowAlpha.toFixed(2) + ')';
      ctx.lineWidth = 8 + bellPulse * 11;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR * 0.96, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR * 0.93, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR * 0.86, 0, Math.PI * 2);
      ctx.stroke();

      for (let m = 0; m < 60; m++) {
        const ang = (m / 60) * Math.PI * 2 - Math.PI / 2;
        const isHour = m % 5 === 0;
        const r1 = dialR * (isHour ? 0.86 : 0.89);
        const r2 = dialR * 0.93;
        ctx.strokeStyle = isHour ? '#fef08a' : 'rgba(250, 204, 21, 0.65)';
        ctx.lineWidth = isHour ? 3.4 : 1.4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
        ctx.stroke();
      }

      const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      ctx.font = 'bold ' + Math.round(dialR * 0.165) + 'px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      numerals.forEach((num, idx) => {
        const ang = (idx / 12) * Math.PI * 2 - Math.PI / 2;
        const nr = dialR * 0.72;
        const nx = cx + Math.cos(ang) * nr;
        const ny = cy + Math.sin(ang) * nr;

        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(ang + Math.PI / 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillText(num, 2, 2.5);
        ctx.fillStyle = '#fde047';
        ctx.fillText(num, 0, 0);
        ctx.restore();
      });

      ctx.strokeStyle = 'rgba(250, 204, 21, 0.25)';
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 12; r++) {
        const ra = (r / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ra) * 16, cy + Math.sin(ra) * 16);
        ctx.lineTo(cx + Math.cos(ra) * dialR * 0.52, cy + Math.sin(ra) * dialR * 0.52);
        ctx.stroke();
      }

      // 5. Объёмные 3D-стрелки (плавный ход в такт 12 ударам kuranti.mp3 от XII)
      const secAngle = (activeSec / 60) * Math.PI * 2 - Math.PI / 2;
      const minAngle = (activeSec / 3600) * Math.PI * 2 - Math.PI / 2;
      const hourAngle = (activeSec / 43200) * Math.PI * 2 - Math.PI / 2;

      const draw3DHand = (angle, length, halfW, lightCol, darkCol) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.68)';
        ctx.beginPath();
        ctx.moveTo(-length * 0.16 + 4, -halfW + 5);
        ctx.lineTo(length + 10 + 4, 5);
        ctx.lineTo(-length * 0.16 + 4, halfW + 5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = lightCol;
        ctx.beginPath();
        ctx.moveTo(-length * 0.16, -halfW);
        ctx.lineTo(length + 10, 0);
        ctx.lineTo(-length * 0.16, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = darkCol;
        ctx.beginPath();
        ctx.moveTo(-length * 0.16, 0);
        ctx.lineTo(length + 10, 0);
        ctx.lineTo(-length * 0.16, halfW);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      };

      draw3DHand(hourAngle, dialR * 0.54, 7.5, '#fef08a', '#b45309');
      draw3DHand(minAngle, dialR * 0.78, 5.2, '#fef9c3', '#ca8a04');
      draw3DHand(secAngle, dialR * 0.85, 2.2, '#fde047', '#eab308');

      const hubGrad = ctx.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, 13);
      hubGrad.addColorStop(0, '#fef9c3');
      hubGrad.addColorStop(0.55, '#eab308');
      hubGrad.addColorStop(1, '#713f12');
      ctx.fillStyle = hubGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    },

    // =========================================================================
    // РАССВЕТ, ЗАКАТ, ГЛУБОКАЯ НОЧЬ, ЛУНА НА НЕБЕ И ЯРКИЕ ФОНАРИ / СВЕТОФОРЫ
    // =========================================================================
    getTimeOfDay() {
      const st = window.VLTime?.getState ? VLTime.getState() : null;
      if (!st) return 12;
      return (Number(st.hours) || 0) + (Number(st.minutes) || 0) / 60;
    },

    getNightFactor() {
      const t = this.getTimeOfDay();
      if (t >= 21.0 || t < 5.0) return 1;
      if (t >= 19.0 && t < 21.0) return (t - 19.0) / 2.0;
      if (t >= 5.0 && t < 7.0) return 1 - (t - 5.0) / 2.0;
      return 0;
    },

    // Рассвет (05:00 - 07:30) и Закат (18:30 - 21:00)
    getTwilightState() {
      const t = this.getTimeOfDay();
      if (t >= 5.0 && t <= 7.5) {
        const p = 1 - Math.abs(t - 6.25) / 1.25;
        return { kind: 'sunrise', strength: Math.max(0, p) };
      }
      if (t >= 18.5 && t <= 21.0) {
        const p = 1 - Math.abs(t - 19.75) / 1.25;
        return { kind: 'sunset', strength: Math.max(0, p) };
      }
      return { kind: 'none', strength: 0 };
    },

    isSnowWeatherActive() {
      const w = String(
        window.VLWeather?.current ||
        window.VLWeather?.type ||
        window.VLCore?.weather ||
        document.querySelector('.vl-hud-weather')?.textContent ||
        ''
      ).toLowerCase();
      return w.includes('снег') || w.includes('snow') || w.includes('метель');
    },

    hookWorldAtmosphereLightsAndSnow() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._atmoBound) return;
        this._atmoBound = true;

        if (!this.starsCache) {
          this.starsCache = Array.from({ length: 120 }, (_, idx) => ({
            rx: ((idx * 271 + 43) % 1000) / 1000,
            ry: ((idx * 419 + 97) % 1000) / 1000,
            r: idx % 4 === 0 ? 1.6 : 0.95,
            phase: idx * 0.7,
          }));
        }

        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY, anchorScreenY }) => {
          if (!ctx) return;

          const p = window.VLCharacters?.player || window.VLCore?.player;
          const cx = Number.isFinite(camX) ? camX : (p?.x || 0);
          const cy = Number.isFinite(camY) ? camY : (p?.y || 0);
          const aY = Number.isFinite(anchorScreenY) ? anchorScreenY : Math.round(height * 0.56);

          const night = this.getNightFactor();
          const twilight = this.getTwilightState();

          // 1. Зимний снежный покров на дорогах и обочинах при погоде «Снег»
          if (this.isSnowWeatherActive()) {
            ctx.save();
            ctx.fillStyle = 'rgba(226, 238, 255, 0.22)';
            ctx.fillRect(0, height * 0.34, width, height * 0.66);

            const tile = 140;
            const startWX = Math.floor((cx - width * 0.6) / tile) * tile;
            const endWX = cx + width * 0.6;
            const startWY = Math.floor((cy - height * 0.5) / tile) * tile;
            const endWY = cy + height * 0.6;

            for (let wy = startWY; wy <= endWY; wy += tile) {
              for (let wx = startWX; wx <= endWX; wx += tile) {
                const hash = Math.abs(Math.sin(wx * 12.9898 + wy * 78.233));
                const sx = Math.round(wx - cx + width * 0.5);
                const sy = Math.round(wy - cy + aY);
                if (sy < height * 0.36) continue;

                const driftW = 46 + hash * 54;
                const driftH = 10 + ((hash * 17) % 10);
                const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, driftW * 0.55);
                g.addColorStop(0, 'rgba(248, 252, 255, 0.48)');
                g.addColorStop(0.65, 'rgba(219, 234, 254, 0.24)');
                g.addColorStop(1, 'rgba(219, 234, 254, 0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.ellipse(sx, sy, driftW * 0.55, driftH * 0.55, 0, 0, Math.PI * 2);
                ctx.fill();
              }
            }
            ctx.restore();
          }

          // 2. Рассеянный Рассвет и Закат по небу и горизонту
          if (twilight.strength > 0.02) {
            const s = twilight.strength;
            ctx.save();
            const twGrad = ctx.createLinearGradient(0, 0, 0, height * 0.68);
            if (twilight.kind === 'sunrise') {
              twGrad.addColorStop(0, 'rgba(30, 58, 138, ' + (0.28 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.45, 'rgba(244, 114, 182, ' + (0.26 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.85, 'rgba(251, 191, 36, ' + (0.34 * s).toFixed(2) + ')');
              twGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
            } else {
              twGrad.addColorStop(0, 'rgba(15, 23, 42, ' + (0.34 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.42, 'rgba(190, 24, 93, ' + (0.28 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.82, 'rgba(234, 88, 12, ' + (0.38 * s).toFixed(2) + ')');
              twGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
            }
            ctx.fillStyle = twGrad;
            ctx.fillRect(0, 0, width, height * 0.68);

            // Мягкое рассеянное солнце на горизонте на рассвете/закате
            const sunX = twilight.kind === 'sunrise' ? width * 0.24 : width * 0.78;
            const sunY = height * 0.22;
            const sunHalo = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 170);
            sunHalo.addColorStop(0, 'rgba(254, 240, 138, ' + (0.65 * s).toFixed(2) + ')');
            sunHalo.addColorStop(0.35, 'rgba(251, 146, 60, ' + (0.32 * s).toFixed(2) + ')');
            sunHalo.addColorStop(1, 'rgba(251, 146, 60, 0)');
            ctx.fillStyle = sunHalo;
            ctx.beginPath();
            ctx.arc(sunX, sunY, 170, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // 3. Глубокая ночная темнота + неподвижная Луна и звёзды строго в верхней полосе неба (ТОЛЬКО ночью!)
          if (night > 0.04) {
            ctx.save();
            // Глубокий ночной мрак по всему экрану
            ctx.fillStyle = 'rgba(2, 5, 16, ' + (0.68 * night).toFixed(2) + ')';
            ctx.fillRect(0, 0, width, height);

            // Верхняя небесная зона (звёзды и Луна закреплены на небе и не ездят по асфальту)
            const skyBandH = Math.min(185, height * 0.24);
            const skyNightGrad = ctx.createLinearGradient(0, 0, 0, skyBandH);
            skyNightGrad.addColorStop(0, 'rgba(2, 6, 23, ' + (0.94 * night).toFixed(2) + ')');
            skyNightGrad.addColorStop(0.75, 'rgba(7, 15, 38, ' + (0.72 * night).toFixed(2) + ')');
            skyNightGrad.addColorStop(1, 'rgba(7, 15, 38, 0)');
            ctx.fillStyle = skyNightGrad;
            ctx.fillRect(0, 0, width, skyBandH);

            // Звёзды строго в верхней небесной полосе
            this.starsCache.forEach((st) => {
              const twinkle = (0.35 + 0.65 * Math.abs(Math.sin(performance.now() * 0.0018 + st.phase))) * night;
              ctx.fillStyle = 'rgba(241, 245, 249, ' + twinkle.toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(st.rx * width, st.ry * (skyBandH * 0.72), st.r, 0, Math.PI * 2);
              ctx.fill();
            });

            // Луна с кратерами и мягким лунным ореолом в верхней небесной полосе
            const moonX = width * 0.76;
            const moonY = Math.min(82, skyBandH * 0.42);
            const moonR = 20;

            const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, moonR * 3.2);
            halo.addColorStop(0, 'rgba(226, 232, 240, ' + (0.38 * night).toFixed(2) + ')');
            halo.addColorStop(0.5, 'rgba(148, 163, 184, ' + (0.14 * night).toFixed(2) + ')');
            halo.addColorStop(1, 'rgba(148, 163, 184, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR * 3.2, 0, Math.PI * 2);
            ctx.fill();

            const moonGrad = ctx.createRadialGradient(moonX - 5, moonY - 5, 2, moonX, moonY, moonR);
            moonGrad.addColorStop(0, 'rgba(248, 250, 252, ' + night.toFixed(2) + ')');
            moonGrad.addColorStop(0.75, 'rgba(226, 232, 240, ' + night.toFixed(2) + ')');
            moonGrad.addColorStop(1, 'rgba(148, 163, 184, ' + night.toFixed(2) + ')');
            ctx.fillStyle = moonGrad;
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(100, 116, 139, ' + (0.35 * night).toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(moonX - 6, moonY - 3, 4.5, 0, Math.PI * 2);
            ctx.arc(moonX + 5, moonY + 4, 3.6, 0, Math.PI * 2);
            ctx.arc(moonX + 2, moonY - 7, 2.5, 0, Math.PI * 2);
            ctx.fill();

            // 4. ЯРКОЕ СВЕЧЕНИЕ ФОНАРЕЙ, СВЕТОФОРОВ И ФАР НОЧЬЮ (lighter поверх темноты!)
            ctx.globalCompositeOperation = 'lighter';

            // Яркие конусы и лампы уличных фонарей вдоль улиц (шаг 420px в мировых координатах)
            const lampStep = 420;
            const firstLampX = Math.floor((cx - width * 0.7) / lampStep) * lampStep;
            const lastLampX = cx + width * 0.7;
            const lampRowsY = [-140, 240];

            lampRowsY.forEach((rowWorldY) => {
              const screenLampBaseY = Math.round(rowWorldY - cy + aY);
              if (screenLampBaseY < -140 || screenLampBaseY > height + 140) return;

              for (let lx = firstLampX; lx <= lastLampX; lx += lampStep) {
                const sx = Math.round(lx - cx + width * 0.5);
                const bulbY = screenLampBaseY - 76;

                // Яркий тёплый ореол лампы фонаря
                const bulbGlow = ctx.createRadialGradient(sx, bulbY, 2, sx, bulbY, 44);
                bulbGlow.addColorStop(0, 'rgba(255, 250, 210, ' + (0.95 * night).toFixed(2) + ')');
                bulbGlow.addColorStop(0.35, 'rgba(253, 224, 71, ' + (0.55 * night).toFixed(2) + ')');
                bulbGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
                ctx.fillStyle = bulbGlow;
                ctx.beginPath();
                ctx.arc(sx, bulbY, 44, 0, Math.PI * 2);
                ctx.fill();

                // Световой конус фонаря на асфальте
                const coneGrad = ctx.createRadialGradient(sx, screenLampBaseY + 12, 8, sx, screenLampBaseY + 12, 115);
                coneGrad.addColorStop(0, 'rgba(254, 240, 138, ' + (0.34 * night).toFixed(2) + ')');
                coneGrad.addColorStop(0.6, 'rgba(250, 204, 21, ' + (0.14 * night).toFixed(2) + ')');
                coneGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
                ctx.fillStyle = coneGrad;
                ctx.beginPath();
                ctx.ellipse(sx, screenLampBaseY + 12, 115, 46, 0, 0, Math.PI * 2);
                ctx.fill();
              }
            });

            // Яркое свечение сигналов светофоров из VLWorld / VLTownProps
            const propsList = window.VLWorld?.props || window.VLWorld?.trafficLights || [];
            if (Array.isArray(propsList)) {
              propsList.forEach((pr) => {
                if (!pr || (pr.type !== 'traffic_light' && !String(pr.id || '').includes('tl'))) return;
                const sx = Math.round((pr.x || 0) - cx + width * 0.5);
                const sy = Math.round((pr.y || 0) - cy + aY) - 52;
                if (sx < -80 || sx > width + 80 || sy < -80 || sy > height + 80) return;

                const state = String(pr.lightState || pr.state || 'green');
                const lightCol = state.includes('red')
                  ? '239, 68, 68'
                  : (state.includes('yellow') ? '250, 204, 21' : '34, 197, 94');

                const tlGlow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 34);
                tlGlow.addColorStop(0, 'rgba(' + lightCol + ', ' + (0.95 * night).toFixed(2) + ')');
                tlGlow.addColorStop(0.45, 'rgba(' + lightCol + ', ' + (0.48 * night).toFixed(2) + ')');
                tlGlow.addColorStop(1, 'rgba(' + lightCol + ', 0)');
                ctx.fillStyle = tlGlow;
                ctx.beginPath();
                ctx.arc(sx, sy, 34, 0, Math.PI * 2);
                ctx.fill();
              });
            }

            // Яркие лучи фар всех автомобилей ночью
            const cars = window.VLTraffic?.vehicles || window.VLCars?.vehicles || [];
            if (Array.isArray(cars)) {
              cars.forEach((car) => {
                if (!car) return;
                const sx = Math.round((car.x || 0) - cx + width * 0.5);
                const sy = Math.round((car.y || 0) - cy + aY) - 10;
                if (sx < -220 || sx > width + 220 || sy < -150 || sy > height + 150) return;

                const dir = (car.vx || 0) >= 0 ? 1 : -1;
                const noseX = sx + dir * 34;

                const beam = ctx.createRadialGradient(noseX, sy, 4, noseX + dir * 75, sy, 125);
                beam.addColorStop(0, 'rgba(255, 252, 230, ' + (0.78 * night).toFixed(2) + ')');
                beam.addColorStop(0.45, 'rgba(254, 249, 195, ' + (0.32 * night).toFixed(2) + ')');
                beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
                ctx.fillStyle = beam;
                ctx.beginPath();
                ctx.moveTo(noseX, sy - 6);
                ctx.lineTo(noseX + dir * 150, sy - 34);
                ctx.lineTo(noseX + dir * 150, sy + 34);
                ctx.lineTo(noseX, sy + 6);
                ctx.closePath();
                ctx.fill();

                // Красные задние габариты
                const tailX = sx - dir * 34;
                const tailGlow = ctx.createRadialGradient(tailX, sy, 1, tailX, sy, 22);
                tailGlow.addColorStop(0, 'rgba(239, 68, 68, ' + (0.85 * night).toFixed(2) + ')');
                tailGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
                ctx.fillStyle = tailGlow;
                ctx.beginPath();
                ctx.arc(tailX, sy, 22, 0, Math.PI * 2);
                ctx.fill();
              });
            }

            ctx.restore();
          }
        });
      };
      bind();
    },

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && this.chimesOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.stopGlobalChimes();
        }
      }, true);
    },
  };

  window.VLGovChimesAndSky = VLGovChimesAndSky;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovChimesAndSky.init());
  } else {
    VLGovChimesAndSky.init();
  }
})();
