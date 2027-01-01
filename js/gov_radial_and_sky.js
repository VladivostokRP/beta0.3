(function () {
  'use strict';

  function injectRadialAndSkyStyles() {
    const old = document.getElementById('vl-gov-radial-sky-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-radial-sky-styles';
    style.textContent = `
      .vl-gov-tablet .vl-gov-sidebar {
        gap: 6px !important;
      }
      .vl-gov-tablet .vl-gov-side-card {
        padding: 8px 10px !important;
        gap: 3px !important;
      }
      .vl-gov-tablet .vl-gov-side-card .vl-gov-btn {
        padding: 6px 8px !important;
        font-size: 10.5px !important;
        margin-top: 2px !important;
      }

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

  const VLGovRadialAndSky = {
    chimesOpen: false,
    chimesRaf: null,
    chimesAudio: null,
    chimesStartTs: 0,
    starsCache: null,

    init() {
      injectRadialAndSkyStyles();
      this.createChimesDOM();
      this.hookRadialWheel();
      this.hookGovTabletChimes();
      this.hookRealisticSkyAndLights();
      this.bindEvents();
    },

    getPlayer() {
      return window.VLCore?.player || window.VLCharacters?.player || null;
    },

    getEntityName(ent) {
      if (!ent) return 'Неизвестный';
      return ent._realShortName || ent._realName || ent.shortName || ent.name || 'Денис Вишневский';
    },

    // =========================================================================
    // 1. 3 НОВЫЕ КНОПКИ В VLRadial.getInteractionMenu (ТОЧНО ПО КОДУ radial_menu.js!)
    // =========================================================================
    hookRadialWheel() {
      const setup = () => {
        if (!window.VLRadial || typeof VLRadial.getInteractionMenu !== 'function') {
          setTimeout(setup, 50);
          return;
        }
        if (VLRadial.getInteractionMenu._gov3ButtonsHooked) return;

        const origGetInteractionMenu = VLRadial.getInteractionMenu.bind(VLRadial);
        VLRadial.getInteractionMenu = function (target) {
          const menu = origGetInteractionMenu(target);
          if (menu && Array.isArray(menu.items) && target) {
            const p = VLGovRadialAndSky.getPlayer();
            const pName = VLGovRadialAndSky.getEntityName(p);
            const tName = VLGovRadialAndSky.getEntityName(target);

            if (!menu.items.some((it) => it && it.id === 'person_inspect_epaulettes')) {
              menu.items.push({
                id: 'person_inspect_epaulettes',
                label: 'Посмотреть погоны',
                color: '#EAB308',
                icon: 'epaulettes',
                action: () => {
                  window.VLGovEpaulettes?.openInspectEpaulettesModal?.(target);
                  this.clearTargetHighlight();
                },
              });
            }

            if (!menu.items.some((it) => it && it.id === 'person_inspect_badge')) {
              menu.items.push({
                id: 'person_inspect_badge',
                label: 'Посмотреть удостоверение',
                color: '#3B82F6',
                icon: 'badge_id',
                action: () => {
                  window.VLGovEpaulettes?.openGovBadge?.(target);
                  this.clearTargetHighlight();
                },
              });
            }

            if (p && p.factionId === 'gov' && !menu.items.some((it) => it && it.id === 'person_show_docs_anim')) {
              menu.items.push({
                id: 'person_show_docs_anim',
                label: 'Показать документы',
                color: '#4F46E5',
                icon: 'badge_id',
                action: () => {
                  if (window.VLChat) {
                    VLChat.addMessage('* ' + pName + ' достал из кармана и показал служебное удостоверение ' + tName + '.', '#E09EFF');
                  }
                  this.clearTargetHighlight();
                },
              });
            }
          }
          return menu;
        };

        VLRadial.getInteractionMenu._gov3ButtonsHooked = true;
      };
      setup();
    },

    // =========================================================================
    // 2. ОБНОВЛЁННЫЙ ПЛАНШЕТ ПРАВИТЕЛЬСТВА + КРЕМЛЁВСКИЕ КУРАНТЫ
    // =========================================================================
    hookGovTabletChimes() {
      const attach = () => {
        if (!window.VLGovFaction) {
          setTimeout(attach, 60);
          return;
        }

        if (!VLGovFaction.factionRightsDef.some((r) => r.key === 'chimes')) {
          VLGovFaction.factionRightsDef.push({
            key: 'chimes',
            label: 'Куранты (бой Кремлёвских курантов)',
            desc: 'Запуск полноэкранного боя Кремлёвских курантов для всего мира',
          });
          const maxR = VLGovFaction.getMaxRank();
          if (VLGovFaction.rankPermissions[maxR]) {
            VLGovFaction.rankPermissions[maxR].chimes = true;
          }
        }

        if (!VLGovFaction.renderMainTablet._chimesBtnHook) {
          const origRenderMain = VLGovFaction.renderMainTablet.bind(VLGovFaction);
          VLGovFaction.renderMainTablet = function (tablet) {
            origRenderMain(tablet);
            const sidebar = tablet.querySelector('.vl-gov-sidebar');
            const leaderBtn = document.getElementById('vl-gov-leader-btn');
            if (sidebar && !document.getElementById('vl-gov-chimes-card')) {
              const card = document.createElement('div');
              card.className = 'vl-gov-side-card blue';
              card.id = 'vl-gov-chimes-card';
              card.style.background = 'linear-gradient(180deg, #7f1d1d 0%, #450a0a 100%)';
              card.style.borderColor = 'rgba(250, 204, 21, 0.45)';
              card.innerHTML =
                '<div style="font-size:13px; font-weight:900; line-height:1.1; color:#fef08a;">КУРАНТЫ КРЕМЛЯ</div>' +
                '<div style="font-size:9px; color:#fecaca;">Бой курантов на весь мир</div>' +
                '<button type="button" class="vl-gov-btn slate" id="vl-gov-chimes-btn" style="border-color:rgba(250,204,21,0.4);">Куранты</button>';
              if (leaderBtn) sidebar.insertBefore(card, leaderBtn);
              else sidebar.appendChild(card);

              document.getElementById('vl-gov-chimes-btn').onclick = () => {
                const p = this.getPlayer();
                if (!this.hasGovPerm(p, 'chimes')) return this.denySystem();
                VLGovRadialAndSky.startGlobalChimes();
              };
            }
          };
          VLGovFaction.renderMainTablet._chimesBtnHook = true;
        }
      };
      attach();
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
    // Синхронизировано с sounds/kuranti.mp3 (43 сек):
    // 00:00-00:02 пауза -> 12 ударов с шагом 3.35 сек (02s, 5.35s, 8.7s ... 38.85s) -> автозакрытие на 43.0s
    // Секундная стрелка делает чёткий механический шаг («тик») ровно в такт каждому из 12 ударов!
    startGlobalChimes() {
      if (window.VLGovFaction?.isOpen) VLGovFaction.close();
      if (window.VLChat?.isOpen) VLChat.close();
      if (window.VLRadial?.isOpen) VLRadial.close();
      if (window.VLGovEpaulettes?.closeGovBadge) VLGovEpaulettes.closeGovBadge();
      document.getElementById('vl-ep-inspect-overlay')?.classList.remove('open');

      const p = this.getPlayer();
      const pName = this.getEntityName(p);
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

        let steppedTicks = 0;
        if (strikeIndex > 0) {
          const tickAnim = Math.min(1, timeSinceStrike / 0.14);
          const easedTick = 1 - Math.pow(1 - tickAnim, 3);
          steppedTicks = (strikeIndex - 1) + easedTick;
        }

        const badge = document.getElementById('vl-chimes-badge');
        if (badge) {
          if (strikeIndex === 0) {
            badge.textContent = 'СПАССКАЯ БАШНЯ • МОСКОВСКИЙ КРЕМЛЬ • 23:59:58';
          } else {
            badge.textContent = 'БОЙ КРЕМЛЁВСКИХ КУРАНТОВ • УДАР ' + strikeIndex + ' ИЗ ' + totalStrikes;
          }
        }

        this.drawHighDetailKremlinClockwork(ctx, W, H, audioTime, steppedTicks, bellPulse);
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

    drawHighDetailKremlinClockwork(ctx, W, H, elapsed, steppedTicks, bellPulse) {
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

      const secAngle = (steppedTicks / 60) * Math.PI * 2 - Math.PI / 2;
      const minAngle = (steppedTicks / 3600) * Math.PI * 2 - Math.PI / 2;
      const hourAngle = (steppedTicks / 43200) * Math.PI * 2 - Math.PI / 2;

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
    // 3. ЗВЁЗДНАЯ НОЧЬ, ЗАКАТ, РАССВЕТ И ЯРКИЕ ФОНАРИ / ФАРЫ / СВЕТОФОРЫ
    // =========================================================================
    getTimeOfDay() {
      const st = window.VLTime?.getState ? VLTime.getState() : null;
      if (st && Number.isFinite(Number(st.hour))) {
        return Number(st.hour) + (Number(st.minute) || 0) / 60;
      }
      const hudText = document.querySelector('.vl-hud-time')?.textContent || '';
      const m = hudText.match(/(\d{1,2}):(\d{2})/);
      if (m) return Number(m[1]) + Number(m[2]) / 60;
      return 12;
    },

    getNightFactor() {
      const t = this.getTimeOfDay();
      if (t >= 21.0 || t < 4.5) return 1;
      if (t >= 19.0 && t < 21.0) return (t - 19.0) / 2.0;
      if (t >= 4.5 && t < 6.5) return 1 - (t - 4.5) / 2.0;
      return 0;
    },

    getTwilightState() {
      const t = this.getTimeOfDay();
      if (t >= 4.8 && t <= 7.5) {
        const p = 1 - Math.abs(t - 6.15) / 1.35;
        return { kind: 'sunrise', strength: Math.max(0, p) };
      }
      if (t >= 18.0 && t <= 20.8) {
        const p = 1 - Math.abs(t - 19.4) / 1.4;
        return { kind: 'sunset', strength: Math.max(0, p) };
      }
      return { kind: 'none', strength: 0 };
    },

    hookRealisticSkyAndLights() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._skyBound) return;
        this._skyBound = true;

        if (!this.starsCache) {
          this.starsCache = Array.from({ length: 130 }, (_, idx) => ({
            rx: ((idx * 271 + 43) % 1000) / 1000,
            ry: ((idx * 419 + 97) % 1000) / 1000,
            r: idx % 4 === 0 ? 1.6 : 0.95,
            phase: idx * 0.7,
          }));
        }

        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY, anchorScreenY }) => {
          if (!ctx) return;

          const p = this.getPlayer();
          const cx = Number.isFinite(camX) ? camX : (p?.x || 0);
          const cy = Number.isFinite(camY) ? camY : (p?.y || 0);
          const aY = Number.isFinite(anchorScreenY) ? anchorScreenY : Math.round(height * 0.56);

          const night = this.getNightFactor();
          const twilight = this.getTwilightState();

          // Линия горизонта / верхушек зданий в мировых координатах (выше Y = -350 начинается небо)
          const horizonScreenY = Math.max(0, Math.min(height * 0.45, Math.round(-350 - cy + aY)));

          // 1. Рассвет и Закат: мягкое рассеянное зарево в небесной зоне
          if (twilight.strength > 0.02 && horizonScreenY > 10) {
            const s = twilight.strength;
            ctx.save();
            const twGrad = ctx.createLinearGradient(0, 0, 0, horizonScreenY + 80);
            if (twilight.kind === 'sunrise') {
              twGrad.addColorStop(0, 'rgba(30, 58, 138, ' + (0.48 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.45, 'rgba(244, 114, 182, ' + (0.42 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.82, 'rgba(251, 191, 36, ' + (0.46 * s).toFixed(2) + ')');
              twGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
            } else {
              twGrad.addColorStop(0, 'rgba(15, 23, 42, ' + (0.55 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.42, 'rgba(225, 29, 72, ' + (0.44 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.80, 'rgba(234, 88, 12, ' + (0.52 * s).toFixed(2) + ')');
              twGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
            }
            ctx.fillStyle = twGrad;
            ctx.fillRect(0, 0, width, horizonScreenY + 80);
            ctx.restore();
          }

          // 2. Глубокая звёздная ночь + яркие фонари, светофоры и фары (ТОЛЬКО ночью!)
          if (night > 0.05) {
            ctx.save();

            // Закрываем дневное голубое небо глубоким ночным небом строго до линии горизонта/крыш (horizonScreenY)
            if (horizonScreenY > 4) {
              const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonScreenY + 28);
              skyGrad.addColorStop(0, 'rgba(2, 6, 20, ' + (0.98 * night).toFixed(2) + ')');
              skyGrad.addColorStop(0.75, 'rgba(6, 13, 34, ' + (0.92 * night).toFixed(2) + ')');
              skyGrad.addColorStop(1, 'rgba(6, 13, 34, 0)');
              ctx.fillStyle = skyGrad;
              ctx.fillRect(0, 0, width, horizonScreenY + 28);

              // Звёзды строго внутри небесной зоны выше крыш (не лезут на дорогу!)
              const parallaxX = ((Number(camX) || 0) * 0.04) % width;
              this.starsCache.forEach((st) => {
                const sx = (st.rx * width - parallaxX + width) % width;
                const sy = st.ry * (horizonScreenY - 12);
                if (sy < 4 || sy > horizonScreenY - 8) return;
                const twinkle = (0.35 + 0.65 * Math.abs(Math.sin(performance.now() * 0.0018 + st.phase))) * night;
                ctx.fillStyle = 'rgba(241, 245, 249, ' + twinkle.toFixed(2) + ')';
                ctx.beginPath();
                ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
                ctx.fill();
              });

              // Луна с кратерами строго в небесной зоне
              if (horizonScreenY > 48) {
                const moonX = ((width * 0.78 - parallaxX * 0.6) + width) % width;
                const moonY = Math.min(horizonScreenY - 26, 54);
                const moonR = 17;

                const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, moonR * 3.0);
                halo.addColorStop(0, 'rgba(226, 232, 240, ' + (0.36 * night).toFixed(2) + ')');
                halo.addColorStop(1, 'rgba(148, 163, 184, 0)');
                ctx.fillStyle = halo;
                ctx.beginPath();
                ctx.arc(moonX, moonY, moonR * 3.0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = 'rgba(241, 245, 249, ' + night.toFixed(2) + ')';
                ctx.beginPath();
                ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = 'rgba(100, 116, 139, ' + (0.38 * night).toFixed(2) + ')';
                ctx.beginPath();
                ctx.arc(moonX - 5, moonY - 3, 4.0, 0, Math.PI * 2);
                ctx.arc(moonX + 4, moonY + 3, 3.2, 0, Math.PI * 2);
                ctx.arc(moonX + 2, moonY - 6, 2.2, 0, Math.PI * 2);
                ctx.fill();
              }
            }

            // Глубокая ночная темнота по всему миру
            ctx.fillStyle = 'rgba(2, 5, 16, ' + (0.42 * night).toFixed(2) + ')';
            ctx.fillRect(0, 0, width, height);

            // Яркое свечение уличных фонарей, светофоров и фар (через lighter поверх темноты!)
            ctx.globalCompositeOperation = 'lighter';

            // 1) Уличные фонари из реальных объектов мира (VLWorld.props / VLTownProps)
            const propsList = window.VLWorld?.props || window.VLTownProps?.items || [];
            if (Array.isArray(propsList)) {
              propsList.forEach((pr) => {
                if (!pr) return;
                const kind = String(pr.type || pr.kind || pr.id || '').toLowerCase();
                if (kind.includes('lamp') || kind.includes('light_pole') || kind.includes('lantern') || kind.includes('фонар')) {
                  const sx = Math.round((pr.x || 0) - cx + width * 0.5);
                  const baseY = Math.round((pr.y || 0) - cy + aY);
                  const bulbY = baseY - 68;
                  if (sx < -140 || sx > width + 140 || baseY < -140 || baseY > height + 140) return;

                  // Мягко рассеивающийся световой ореол лампы
                  const bulbGlow = ctx.createRadialGradient(sx, bulbY, 2, sx, bulbY, 48);
                  bulbGlow.addColorStop(0, 'rgba(255, 250, 215, ' + (0.95 * night).toFixed(2) + ')');
                  bulbGlow.addColorStop(0.32, 'rgba(253, 224, 71, ' + (0.52 * night).toFixed(2) + ')');
                  bulbGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
                  ctx.fillStyle = bulbGlow;
                  ctx.beginPath();
                  ctx.arc(sx, bulbY, 48, 0, Math.PI * 2);
                  ctx.fill();

                  // Рассеянное пятно света на земле под фонарём
                  const groundLight = ctx.createRadialGradient(sx, baseY + 6, 4, sx, baseY + 6, 95);
                  groundLight.addColorStop(0, 'rgba(254, 240, 138, ' + (0.28 * night).toFixed(2) + ')');
                  groundLight.addColorStop(1, 'rgba(254, 240, 138, 0)');
                  ctx.fillStyle = groundLight;
                  ctx.beginPath();
                  ctx.ellipse(sx, baseY + 6, 95, 36, 0, 0, Math.PI * 2);
                  ctx.fill();
                } else if (kind.includes('traffic') || kind.includes('светофор') || kind.includes('tl')) {
                  const sx = Math.round((pr.x || 0) - cx + width * 0.5);
                  const sy = Math.round((pr.y || 0) - cy + aY) - 52;
                  if (sx < -80 || sx > width + 80 || sy < -80 || sy > height + 80) return;

                  const st = String(pr.lightState || pr.state || 'green').toLowerCase();
                  const rgb = st.includes('red') ? '239, 68, 68' : (st.includes('yellow') ? '250, 204, 21' : '34, 197, 94');

                  const tlGlow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 32);
                  tlGlow.addColorStop(0, 'rgba(' + rgb + ', ' + (0.95 * night).toFixed(2) + ')');
                  tlGlow.addColorStop(0.45, 'rgba(' + rgb + ', ' + (0.45 * night).toFixed(2) + ')');
                  tlGlow.addColorStop(1, 'rgba(' + rgb + ', 0)');
                  ctx.fillStyle = tlGlow;
                  ctx.beginPath();
                  ctx.arc(sx, sy, 32, 0, Math.PI * 2);
                  ctx.fill();
                }
              });
            }

            // 2) Яркие лучи фар и красные габариты машин ночью
            const cars = window.VLTraffic?.vehicles || window.VLCars?.vehicles || [];
            if (Array.isArray(cars)) {
              cars.forEach((car) => {
                if (!car) return;
                const sx = Math.round((car.x || 0) - cx + width * 0.5);
                const sy = Math.round((car.y || 0) - cy + aY) - 10;
                if (sx < -220 || sx > width + 220 || sy < -150 || sy > height + 150) return;

                const dir = (car.vx || 0) >= 0 ? 1 : -1;
                const noseX = sx + dir * 34;

                const beam = ctx.createRadialGradient(noseX, sy, 4, noseX + dir * 75, sy, 130);
                beam.addColorStop(0, 'rgba(255, 252, 230, ' + (0.82 * night).toFixed(2) + ')');
                beam.addColorStop(0.45, 'rgba(254, 249, 195, ' + (0.34 * night).toFixed(2) + ')');
                beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
                ctx.fillStyle = beam;
                ctx.beginPath();
                ctx.moveTo(noseX, sy - 6);
                ctx.lineTo(noseX + dir * 155, sy - 34);
                ctx.lineTo(noseX + dir * 155, sy + 34);
                ctx.lineTo(noseX, sy + 6);
                ctx.closePath();
                ctx.fill();

                const tailX = sx - dir * 34;
                const tailGlow = ctx.createRadialGradient(tailX, sy, 1, tailX, sy, 22);
                tailGlow.addColorStop(0, 'rgba(239, 68, 68, ' + (0.88 * night).toFixed(2) + ')');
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

  window.VLGovRadialAndSky = VLGovRadialAndSky;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovRadialAndSky.init());
  } else {
    VLGovRadialAndSky.init();
  }
})();
