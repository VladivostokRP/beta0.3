(function () {
  'use strict';

  function injectRadialAndSkyStyles() {
    const old = document.getElementById('vl-gov-radial-sky-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-radial-sky-styles';
    style.textContent = `
      /* Компактная левая колонка планшета Правительства, чтобы нижние кнопки не съезжали */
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

      /* Полноэкранный оверлей Кремлёвских курантов */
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
      this.hookCleanSkyAndLighting();
      this.bindEvents();
    },

    getPlayer() {
      return window.VLCharacters?.player || window.VLCore?.player || null;
    },

    getEntityName(ent) {
      if (!ent) return 'Неизвестный';
      return ent._realShortName || ent._realName || ent.shortName || ent.name || 'Денис Вишневский';
    },

    findPersonBySubtitle(subtitle) {
      if (!subtitle) return null;
      const clean = String(subtitle).trim().toUpperCase();
      const npcs = window.VLCharacters?.npcs || [];
      return npcs.find((n) => {
        if (!n) return false;
        const nm = this.getEntityName(n).toUpperCase();
        return nm === clean || nm.includes(clean) || clean.includes(nm);
      }) || null;
    },

    // =========================================================================
    // 1. 3 НОВЫЕ КНОПКИ В ГЛАВНОМ РАДИАЛЬНОМ МЕНЮ «ВЗАИМОДЕЙСТВИЕ»
    // =========================================================================
    hookRadialWheel() {
      const injectItems = (menu, explicitTarget) => {
        if (!menu || !Array.isArray(menu.items)) return;
        if (menu.items.some((it) => it && it.id === 'person_inspect_epaulettes')) return;

        const target = explicitTarget || menu.target || this.findPersonBySubtitle(menu.subtitle);
        if (!target) return;

        const p = this.getPlayer();
        const pName = this.getEntityName(p);
        const tName = this.getEntityName(target);

        menu.items.push({
          id: 'person_inspect_epaulettes',
          label: 'Посмотреть погоны',
          color: '#EAB308',
          icon: 'epaulettes',
          action: () => {
            window.VLGovEpaulettes?.openInspectEpaulettesModal?.(target);
            window.VLRadial?.clearTargetHighlight?.();
          },
        });

        menu.items.push({
          id: 'person_inspect_badge',
          label: 'Посмотреть удостоверение',
          color: '#3B82F6',
          icon: 'badge_id',
          action: () => {
            window.VLGovEpaulettes?.openGovBadge?.(target);
            window.VLRadial?.clearTargetHighlight?.();
          },
        });

        if (p && p.factionId === 'gov') {
          menu.items.push({
            id: 'person_show_docs_anim',
            label: 'Показать документы',
            color: '#4F46E5',
            icon: 'badge_id',
            action: () => {
              if (window.VLChat) {
                VLChat.addMessage('* ' + pName + ' достал из кармана и показал служебное удостоверение ' + tName + '.', '#E09EFF');
              }
              window.VLRadial?.clearTargetHighlight?.();
            },
          });
        }
      };

      const setup = () => {
        if (!window.VLRadial) {
          setTimeout(setup, 50);
          return;
        }

        // Перехватываем самый нижний метод VLRadial.open(menuObj) — срабатывает при любом открытии колеса!
        if (typeof VLRadial.open === 'function' && !VLRadial.open._govWheelHooked) {
          const origOpen = VLRadial.open.bind(VLRadial);
          VLRadial.open = function (menuObj, ...rest) {
            if (menuObj && String(menuObj.title || '').toLowerCase().includes('взаимодействие')) {
              injectItems(menuObj, menuObj.target || null);
            }
            return origOpen(menuObj, ...rest);
          };
          VLRadial.open._govWheelHooked = true;
        }

        if (typeof VLRadial.getPersonInteractMenu === 'function' && !VLRadial.getPersonInteractMenu._govWheelHooked) {
          const origPerson = VLRadial.getPersonInteractMenu.bind(VLRadial);
          VLRadial.getPersonInteractMenu = function (target) {
            const menu = origPerson(target);
            injectItems(menu, target);
            return menu;
          };
          VLRadial.getPersonInteractMenu._govWheelHooked = true;
        }
      };
      setup();
    },

    // =========================================================================
    // 2. ОБНОВЛЁННЫЙ ПЛАНШЕТ ПРАВИТЕЛЬСТВА + КРЕМЛЁВСКИЕ КУРАНТЫ (ШАГОВАЯ СЕКУНДНАЯ СТРЕЛКА)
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

        // Шаговый ход секундной стрелки ровно в такт 12 ударов (резкий «тик» за 0.14 сек при каждом ударе)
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

      // Секундная стрелка шагает по делениям строго в такт 12 ударов (steppedTicks)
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
    // 3. ЧИСТОЕ НЕБО И ОСВЕЩЕНИЕ ПО РЕАЛЬНОМУ ВРЕМЕНИ (st.hour / st.minute)
    // =========================================================================
    getTimeOfDay() {
      const st = window.VLTime?.getState ? VLTime.getState() : null;
      if (st && Number.isFinite(Number(st.hour))) {
        return Number(st.hour) + (Number(st.minute) || 0) / 60;
      }
      // Резерв: читаем прямо из HUD-плашки времени, если VLTime ещё не инициализирован
      const hudText = document.querySelector('.vl-hud-time')?.textContent || '';
      const m = hudText.match(/(\d{1,2}):(\d{2})/);
      if (m) return Number(m[1]) + Number(m[2]) / 60;
      return 12;
    },

    getNightFactor() {
      const t = this.getTimeOfDay();
      if (t >= 21.5 || t < 4.5) return 1;
      if (t >= 19.5 && t < 21.5) return (t - 19.5) / 2.0;
      if (t >= 4.5 && t < 6.5) return 1 - (t - 4.5) / 2.0;
      return 0;
    },

    getTwilightState() {
      const t = this.getTimeOfDay();
      if (t >= 5.0 && t <= 7.5) {
        const p = 1 - Math.abs(t - 6.25) / 1.25;
        return { kind: 'sunrise', strength: Math.max(0, p) };
      }
      if (t >= 18.0 && t <= 20.5) {
        const p = 1 - Math.abs(t - 19.25) / 1.25;
        return { kind: 'sunset', strength: Math.max(0, p) };
      }
      return { kind: 'none', strength: 0 };
    },

    hookCleanSkyAndLighting() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._skyBound) return;
        this._skyBound = true;

        if (!this.starsCache) {
          this.starsCache = Array.from({ length: 95 }, (_, idx) => ({
            rx: ((idx * 271 + 43) % 1000) / 1000,
            ry: ((idx * 419 + 97) % 1000) / 1000,
            r: idx % 4 === 0 ? 1.5 : 0.9,
            phase: idx * 0.7,
          }));
        }

        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY }) => {
          if (!ctx) return;

          const night = this.getNightFactor();
          const twilight = this.getTwilightState();

          // Мягкий рассеянный рассвет / закат по небу
          if (twilight.strength > 0.02) {
            const s = twilight.strength;
            ctx.save();
            const twGrad = ctx.createLinearGradient(0, 0, 0, height * 0.55);
            if (twilight.kind === 'sunrise') {
              twGrad.addColorStop(0, 'rgba(30, 58, 138, ' + (0.22 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.5, 'rgba(244, 114, 182, ' + (0.20 * s).toFixed(2) + ')');
              twGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
            } else {
              twGrad.addColorStop(0, 'rgba(15, 23, 42, ' + (0.26 * s).toFixed(2) + ')');
              twGrad.addColorStop(0.5, 'rgba(225, 29, 72, ' + (0.22 * s).toFixed(2) + ')');
              twGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
            }
            ctx.fillStyle = twGrad;
            ctx.fillRect(0, 0, width, height * 0.55);
            ctx.restore();
          }

          // Только ночью (21:00–05:00): звёзды и Луна с кратерами в верхней полосе неба (исчезают днём!)
          if (night > 0.05) {
            ctx.save();
            const skyH = Math.min(130, height * 0.16);
            const parallaxX = ((Number(camX) || 0) * 0.02) % width;
            const parallaxY = Math.max(-25, Math.min(25, -(Number(camY) || 0) * 0.015));

            this.starsCache.forEach((st) => {
              const sx = (st.rx * width - parallaxX + width) % width;
              const sy = st.ry * (skyH * 0.65) + parallaxY;
              if (sy < 2 || sy > skyH) return;
              const twinkle = (0.35 + 0.65 * Math.abs(Math.sin(performance.now() * 0.0018 + st.phase))) * night;
              ctx.fillStyle = 'rgba(241, 245, 249, ' + twinkle.toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
              ctx.fill();
            });

            const moonX = ((width * 0.78 - parallaxX * 0.5) + width) % width;
            const moonY = Math.max(32, Math.min(72, skyH * 0.44 + parallaxY));
            const moonR = 17;

            const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, moonR * 3.0);
            halo.addColorStop(0, 'rgba(226, 232, 240, ' + (0.34 * night).toFixed(2) + ')');
            halo.addColorStop(1, 'rgba(148, 163, 184, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR * 3.0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(241, 245, 249, ' + night.toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(100, 116, 139, ' + (0.36 * night).toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(moonX - 5, moonY - 3, 4.0, 0, Math.PI * 2);
            ctx.arc(moonX + 4, moonY + 3, 3.2, 0, Math.PI * 2);
            ctx.arc(moonX + 2, moonY - 6, 2.2, 0, Math.PI * 2);
            ctx.fill();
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
