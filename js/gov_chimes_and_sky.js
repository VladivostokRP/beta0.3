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
      .vl-chimes-overlay.open {
        display: block;
      }
      .vl-chimes-overlay.visible {
        opacity: 1;
      }
      .vl-chimes-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }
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
      .vl-chimes-close-btn:hover {
        background: rgba(185, 28, 28, 0.88);
      }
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
    chimesAudioStarted: false,
    starsCache: null,

    init() {
      injectChimesStyles();
      this.createChimesDOM();
      this.hookWorldAtmosphereAndSnow();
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
      this.chimesAudioStarted = false;

      if (this.chimesAudio) {
        this.chimesAudio.pause();
        this.chimesAudio.currentTime = 0;
      }
      this.chimesAudio = new Audio('sounds/kuranti.mp3');
      this.chimesAudio.volume = 0.95;

      // Пауза 2.0 сек на позиции XII, затем ровно 13 секундных ударов (1..13) и автозакрытие
      const pauseSec = 2.0;
      const totalStrikes = 13;

      const renderFrame = (now) => {
        if (!this.chimesOpen) return;
        const W = (canvas.width = window.innerWidth);
        const H = (canvas.height = window.innerHeight);
        const ctx = canvas.getContext('2d');
        const elapsed = (now - this.chimesStartTs) / 1000;

        if (elapsed >= pauseSec && !this.chimesAudioStarted) {
          this.chimesAudioStarted = true;
          this.chimesAudio.play().catch(() => {});
        }

        const activeSec = Math.max(0, elapsed - pauseSec);
        const currentStrike = elapsed < pauseSec ? 0 : Math.min(totalStrikes, Math.floor(activeSec) + 1);

        // Автоматическое закрытие сразу после завершения 13-го удара (13-я секунда + 0.8 сек затухания)
        if (elapsed >= pauseSec + totalStrikes + 0.8) {
          this.stopGlobalChimes();
          return;
        }

        const badge = document.getElementById('vl-chimes-badge');
        if (badge) {
          if (currentStrike === 0) {
            badge.textContent = 'СПАССКАЯ БАШНЯ • МОСКОВСКИЙ КРЕМЛЬ';
          } else {
            badge.textContent = 'БОЙ КРЕМЛЁВСКИХ КУРАНТОВ • УДАР ' + currentStrike + ' ИЗ 13';
          }
        }

        // Импульс вибрации колокола при каждом из 13 ударов
        const strikeFrac = activeSec - Math.floor(activeSec);
        const bellPulse = currentStrike > 0 ? Math.exp(-strikeFrac * 4.5) : 0;

        this.drawHighDetailKremlinClockwork(ctx, W, H, elapsed, activeSec, bellPulse);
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

    // Детализированная Спасская башня Кремля (120+ элементов, тени, объёмная кладка, барельефы, золотые стрелки, БЕЗ снегопада)
    drawHighDetailKremlinClockwork(ctx, W, H, elapsed, activeSec, bellPulse) {
      // 1. Ночное глубокое небо с атмосферным градиентом и звёздами
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#020614');
      sky.addColorStop(0.5, '#07122b');
      sky.addColorStop(1, '#0d1e42');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Звёзды на фоне неба по краям от башни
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

      // 2. Тень от башни и объёмная кирпичная кладка Спасской башни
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

      // Детализированная кирпичная кладка с перевязкой швов (десятки рядов)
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

      // 3. Боковые пилястры, белокаменные карнизы, кокошники и башенки с золотыми шпилями
      const pillarW = 24;
      [-towerW * 0.5 - 6, towerW * 0.5 - pillarW + 6].forEach((pxOff) => {
        const px = cx + pxOff;
        const pGrad = ctx.createLinearGradient(px, 0, px + pillarW, 0);
        pGrad.addColorStop(0, '#94a3b8');
        pGrad.addColorStop(0.4, '#f1f5f9');
        pGrad.addColorStop(1, '#64748b');
        ctx.fillStyle = pGrad;
        ctx.fillRect(px, cy - dialR * 1.35, pillarW, dialR * 2.8);

        // Вертикальные каннелюры на пилястрах
        ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
        ctx.fillRect(px + 6, cy - dialR * 1.3, 2, dialR * 2.7);
        ctx.fillRect(px + 12, cy - dialR * 1.3, 2, dialR * 2.7);
        ctx.fillRect(px + 18, cy - dialR * 1.3, 2, dialR * 2.7);

        // Шатровые башенки с золотыми шпилями и звёздами
        const spireBaseY = cy - dialR * 1.35;
        ctx.fillStyle = '#0f3d2e';
        ctx.beginPath();
        ctx.moveTo(px - 4, spireBaseY);
        ctx.lineTo(px + pillarW * 0.5, spireBaseY - dialR * 0.48);
        ctx.lineTo(px + pillarW + 4, spireBaseY);
        ctx.closePath();
        ctx.fill();

        // Золотые рёбра шатра
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Золотой шар и шпиль
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(px + pillarW * 0.5, spireBaseY - dialR * 0.51, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Верхний и нижний белокаменные резные карнизы с тенью
      [cy - dialR * 1.32, cy + dialR * 1.24].forEach((ky) => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(towerLeft - 14, ky + 6, towerW + 28, 18);

        const kGrad = ctx.createLinearGradient(0, ky, 0, ky + 18);
        kGrad.addColorStop(0, '#f8fafc');
        kGrad.addColorStop(0.5, '#e2e8f0');
        kGrad.addColorStop(1, '#94a3b8');
        ctx.fillStyle = kGrad;
        ctx.fillRect(towerLeft - 14, ky, towerW + 28, 18);

        // Зубчики (сухарики) вдоль карниза
        ctx.fillStyle = '#475569';
        for (let dx = towerLeft - 8; dx < towerLeft + towerW + 8; dx += 14) {
          ctx.fillRect(dx, ky + 13, 7, 5);
        }
      });

      // Ряд белокаменных кокошников над циферблатом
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

      // Декоративные заклёпки и звенья на золотом ободе (24 элемента)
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

      // Глубокий чёрно-графитовый циферблат с лёгкой подсветкой при каждом ударе колокола
      const glowAlpha = 0.08 + bellPulse * 0.22;
      const dialGrad = ctx.createRadialGradient(cx - dialR * 0.22, cy - dialR * 0.22, dialR * 0.05, cx, cy, dialR);
      dialGrad.addColorStop(0, '#27231d');
      dialGrad.addColorStop(0.65, '#11100e');
      dialGrad.addColorStop(1, '#050506');
      ctx.fillStyle = dialGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
      ctx.fill();

      // Золотое свечение по краю циферблата в такт ударам колокола
      ctx.strokeStyle = 'rgba(250, 204, 21, ' + glowAlpha.toFixed(2) + ')';
      ctx.lineWidth = 8 + bellPulse * 10;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR * 0.96, 0, Math.PI * 2);
      ctx.stroke();

      // Внутренний золотой обод минутной шкалы и 60 делений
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

      // Объёмные золотые римские цифры I–XII с тенью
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

      // Центральный золотой медальон с лучами
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.25)';
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 12; r++) {
        const ra = (r / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ra) * 16, cy + Math.sin(ra) * 16);
        ctx.lineTo(cx + Math.cos(ra) * dialR * 0.52, cy + Math.sin(ra) * dialR * 0.52);
        ctx.stroke();
      }

      // 5. Объёмные 3D-стрелки курантов (стартуют от XII, затем идут ровно 13 секундных ударов)
      const wholeSec = Math.floor(activeSec);
      const subSec = activeSec - wholeSec;
      const tickStep = Math.min(1, subSec * 7.5);
      const smoothSec = wholeSec + (1 - Math.pow(1 - tickStep, 3));

      const secAngle = (smoothSec / 60) * Math.PI * 2 - Math.PI / 2;
      const minAngle = (activeSec / 3600) * Math.PI * 2 - Math.PI / 2;
      const hourAngle = (activeSec / 43200) * Math.PI * 2 - Math.PI / 2;

      const draw3DHand = (angle, length, halfW, lightCol, darkCol) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);

        // Тень стрелки на циферблате
        ctx.fillStyle = 'rgba(0, 0, 0, 0.68)';
        ctx.beginPath();
        ctx.moveTo(-length * 0.16 + 4, -halfW + 5);
        ctx.lineTo(length + 10 + 4, 5);
        ctx.lineTo(-length * 0.16 + 4, halfW + 5);
        ctx.closePath();
        ctx.fill();

        // Верхняя грань стрелки
        ctx.fillStyle = lightCol;
        ctx.beginPath();
        ctx.moveTo(-length * 0.16, -halfW);
        ctx.lineTo(length + 10, 0);
        ctx.lineTo(-length * 0.16, 0);
        ctx.closePath();
        ctx.fill();

        // Нижняя грань стрелки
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

      // Центральная золотая розетка с объёмным бликом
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
    // НОЧНОЕ ЗВЁЗДНОЕ НЕБО С ЛУНОЙ И ЗИМНИЙ СНЕЖНЫЙ ПОКРОВ НА ДОРОГАХ/ТРОТУАРАХ
    // =========================================================================
    getNightFactor() {
      const st = window.VLTime?.getState ? VLTime.getState() : null;
      if (!st) return 0;
      const h = Number(st.hours) || 0;
      const m = Number(st.minutes) || 0;
      const t = h + m / 60;
      if (t >= 21 || t < 5) return 1;
      if (t >= 19 && t < 21) return (t - 19) / 2;
      if (t >= 5 && t < 7) return 1 - (t - 5) / 2;
      return 0;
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

    hookWorldAtmosphereAndSnow() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._atmoBound) return;
        this._atmoBound = true;

        if (!this.starsCache) {
          this.starsCache = Array.from({ length: 110 }, (_, idx) => ({
            rx: ((idx * 271 + 43) % 1000) / 1000,
            ry: ((idx * 419 + 97) % 1000) / 1000,
            r: idx % 4 === 0 ? 1.7 : 1.0,
            phase: idx * 0.7,
          }));
        }

        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY, anchorScreenY }) => {
          if (!ctx) return;

          // 1. Ночное небо: звёзды и реалистичная Луна с кратерами вместо солнца
          const night = this.getNightFactor();
          if (night > 0.05) {
            ctx.save();
            // Звёзды в верхней части экрана
            const skyLimit = height * 0.36;
            this.starsCache.forEach((st) => {
              const twinkle = (0.35 + 0.65 * Math.abs(Math.sin(performance.now() * 0.0018 + st.phase))) * night;
              ctx.fillStyle = 'rgba(241, 245, 249, ' + twinkle.toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(st.rx * width, st.ry * skyLimit, st.r, 0, Math.PI * 2);
              ctx.fill();
            });

            // Луна с мягким свечением и кратерами в верхней части неба
            const moonX = width * 0.76;
            const moonY = height * 0.13;
            const moonR = 24;

            const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.6, moonX, moonY, moonR * 3.4);
            halo.addColorStop(0, 'rgba(226, 232, 240, ' + (0.34 * night).toFixed(2) + ')');
            halo.addColorStop(0.5, 'rgba(148, 163, 184, ' + (0.12 * night).toFixed(2) + ')');
            halo.addColorStop(1, 'rgba(148, 163, 184, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR * 3.4, 0, Math.PI * 2);
            ctx.fill();

            const moonGrad = ctx.createRadialGradient(moonX - 6, moonY - 6, 3, moonX, moonY, moonR);
            moonGrad.addColorStop(0, 'rgba(248, 250, 252, ' + night.toFixed(2) + ')');
            moonGrad.addColorStop(0.75, 'rgba(226, 232, 240, ' + night.toFixed(2) + ')');
            moonGrad.addColorStop(1, 'rgba(148, 163, 184, ' + night.toFixed(2) + ')');
            ctx.fillStyle = moonGrad;
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
            ctx.fill();

            // Лунные моря и кратеры
            ctx.fillStyle = 'rgba(100, 116, 139, ' + (0.32 * night).toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(moonX - 7, moonY - 4, 5.5, 0, Math.PI * 2);
            ctx.arc(moonX + 6, moonY + 5, 4.2, 0, Math.PI * 2);
            ctx.arc(moonX + 3, moonY - 8, 3.0, 0, Math.PI * 2);
            ctx.arc(moonX - 4, moonY + 8, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // 2. Плотный зимний снежный покров на дорогах, тротуарах и обочинах при погоде «Снег»
          if (this.isSnowWeatherActive()) {
            const p = window.VLCharacters?.player || window.VLCore?.player;
            const cx = Number.isFinite(camX) ? camX : (p?.x || 0);
            const cy = Number.isFinite(camY) ? camY : (p?.y || 0);
            const aY = Number.isFinite(anchorScreenY) ? anchorScreenY : Math.round(height * 0.56);

            ctx.save();
            // Лёгкий морозный снежный слой на земле/асфальте
            ctx.fillStyle = 'rgba(226, 238, 255, 0.24)';
            ctx.fillRect(0, height * 0.34, width, height * 0.66);

            // Сугробы и снежные заносы вдоль бордюров и обочин (привязаны к мировым координатам)
            const tile = 140;
            const startWorldX = Math.floor((cx - width * 0.6) / tile) * tile;
            const endWorldX = cx + width * 0.6;
            const startWorldY = Math.floor((cy - height * 0.5) / tile) * tile;
            const endWorldY = cy + height * 0.6;

            for (let wy = startWorldY; wy <= endWorldY; wy += tile) {
              for (let wx = startWorldX; wx <= endWorldX; wx += tile) {
                const hash = Math.abs(Math.sin(wx * 12.9898 + wy * 78.233));
                const sx = Math.round(wx - cx + width * 0.5);
                const sy = Math.round(wy - cy + aY);
                if (sy < height * 0.36) continue;

                const driftW = 46 + (hash * 54);
                const driftH = 10 + ((hash * 17) % 10);
                const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, driftW * 0.55);
                g.addColorStop(0, 'rgba(248, 252, 255, 0.52)');
                g.addColorStop(0.65, 'rgba(219, 234, 254, 0.28)');
                g.addColorStop(1, 'rgba(219, 234, 254, 0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.ellipse(sx, sy, driftW * 0.55, driftH * 0.55, 0, 0, Math.PI * 2);
                ctx.fill();
              }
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
