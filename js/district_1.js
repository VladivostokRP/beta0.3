(function () {
  'use strict';

  function injectKremlinStyles() {
    if (document.getElementById('vl-kremlin-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-kremlin-styles';
    style.textContent = `
      .vl-krem-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(10, 16, 28, 0.88) 0%, rgba(5, 9, 18, 0.96) 100%);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 48;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: 'Montserrat', sans-serif;
        color: #f1f5f9;
      }
      .vl-krem-overlay.open { display: flex; }
      .vl-krem-modal {
        width: min(760px, 94vw);
        max-height: 84vh;
        background: rgba(12, 19, 34, 0.97);
        border: 1.5px solid rgba(239, 68, 68, 0.55);
        border-radius: 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .vl-krem-head {
        padding: 14px 18px;
        background: linear-gradient(90deg, rgba(69, 10, 10, 0.92) 0%, rgba(15, 23, 42, 0.96) 100%);
        border-bottom: 1px solid rgba(239, 68, 68, 0.4);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .vl-krem-title { font-size: 15px; font-weight: 900; color: #ffffff; }
      .vl-krem-close {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        padding: 6px 12px;
        border-radius: 999px;
        cursor: pointer;
      }
      .vl-krem-close:hover { background: #dc2626; color: #ffffff; }
      .vl-krem-body { padding: 16px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
      .vl-krem-fleet-item {
        background: rgba(20, 29, 46, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.24);
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .vl-krem-btn {
        padding: 8px 13px;
        border-radius: 8px;
        border: none;
        background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
      }
      .vl-krem-btn:hover { filter: brightness(1.1); }
      .vl-krem-btn.blue { background: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%); }
      .vl-krem-hint {
        position: absolute;
        bottom: 72px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(12, 19, 34, 0.94);
        border: 1.5px solid rgba(250, 204, 21, 0.7);
        border-radius: 999px;
        padding: 7px 18px;
        font-family: 'Montserrat', sans-serif;
        font-size: 11.5px;
        font-weight: 800;
        color: #fef9c3;
        display: none;
        align-items: center;
        gap: 8px;
        z-index: 25;
        pointer-events: none;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.78);
      }
      .vl-krem-hint.visible { display: flex; }
    `;
    document.head.appendChild(style);
  }

  const VLKremlinGov = {
    xStart: -4510,
    xEnd: -1392,
    towerX: -3220,
    palaceX: -2520,

    layout: {
      wallBaseY: -222,
      topSidewalkY1: -148,
      topSidewalkY2: -115,
      botSidewalkY1: 225,
      botSidewalkY2: 295,
      crosswalks: [-3380, -2520, -1820],
    },

    door1Pos: { x: -2520 - 95, y: -206 },
    fleetMarkerPos: { x: -2520 + 95, y: -188 },

    door1OpenRatio: 0,
    inInterior: false,
    savedStreetPos: { x: -2615, y: -165 },
    fleetModalOpen: false,

    govFleet: [
      {
        uid: 'gov_fleet_1',
        modelId: 'mercedes_g63',
        name: 'Mercedes-Benz G63 AMG (ФСО / Правительство)',
        color: '#0b0f17',
        plateText: 'А 001 МР | 25',
      },
      {
        uid: 'gov_fleet_2',
        modelId: 'bmw_x5',
        name: 'BMW X5 (Кортеж Правительства)',
        color: '#0e131c',
        plateText: 'Е 007 КХ | 125',
      },
    ],

    init() {
      injectKremlinStyles();
      this.createDOM();
      this.registerDistrictMeta();
      this.hookRenderPipeline();
      this.hookMinimap();
      this.bindEvents();
    },

    getPlayer() {
      return window.VLCharacters?.player || window.VLCore?.player || null;
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      const hudLayer = document.getElementById('hud-layer');
      if (!modalLayer || !hudLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-krem-overlay';
      overlay.id = 'vl-krem-fleet-overlay';
      overlay.innerHTML = '<div class="vl-krem-modal" id="vl-krem-fleet-modal"></div>';
      modalLayer.appendChild(overlay);

      const hint = document.createElement('div');
      hint.className = 'vl-krem-hint';
      hint.id = 'vl-krem-hint';
      hudLayer.appendChild(hint);

      overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) this.closeFleetModal();
      });
    },

    registerDistrictMeta() {
      const reg = () => {
        if (window.VLDistricts && typeof VLDistricts.addDistrict === 'function') {
          VLDistricts.addDistrict({
            id: 'district_1',
            name: 'Кремль (Правительство)',
            xStart: this.xStart,
            xEnd: this.xEnd,
          });
        } else {
          setTimeout(reg, 60);
        }
      };
      reg();
    },

    hookRenderPipeline() {
      const tryHookWorld = () => {
        if (!window.VLWorld || typeof VLWorld.render !== 'function') {
          setTimeout(tryHookWorld, 50);
          return;
        }
        if (VLWorld.render._kremlinWorldHooked) return;

        const prevWorldRender = VLWorld.render.bind(VLWorld);
        const wrappedWorld = function (ctx, ...args) {
          prevWorldRender(ctx, ...args);
          if (ctx) {
            const dpr = window.devicePixelRatio || 1;
            const viewW = ctx.canvas ? ctx.canvas.width / dpr : window.innerWidth;
            const viewH = ctx.canvas ? ctx.canvas.height / dpr : window.innerHeight;
            VLKremlinGov.drawGroundAndBuildings(ctx, viewW, viewH);
          }
        };
        wrappedWorld._kremlinWorldHooked = true;
        VLWorld.render = wrappedWorld;
      };

      const tryHookDepth = () => {
        if (!window.VLDepthWorld || typeof VLDepthWorld.render !== 'function') {
          setTimeout(tryHookDepth, 50);
          return;
        }
        if (VLDepthWorld.render._kremlinEntitiesHooked) return;

        const prevDepthRender = VLDepthWorld.render.bind(VLDepthWorld);
        const wrappedDepth = function (ctx, ...args) {
          const res = prevDepthRender(ctx, ...args);
          if (ctx) {
            const dpr = window.devicePixelRatio || 1;
            const viewW = ctx.canvas ? ctx.canvas.width / dpr : window.innerWidth;
            const viewH = ctx.canvas ? ctx.canvas.height / dpr : window.innerHeight;
            VLKremlinGov.drawTrafficAndWalkers(ctx, viewW, viewH);
          }
          return res;
        };
        wrappedDepth._kremlinEntitiesHooked = true;
        VLDepthWorld.render = wrappedDepth;
      };

      tryHookWorld();
      tryHookDepth();
    },

    hookMinimap() {
      const drawMiniOverlay = () => {
        const p = this.getPlayer();
        const minimapCanvas = document.querySelector('#minimap-canvas, canvas[id*="minimap"], .minimap canvas');
        if (p && p.x >= this.xStart && p.x <= this.xEnd) {
          document.querySelectorAll('div, span').forEach((el) => {
            if (el.children.length === 0 && el.textContent && el.textContent.trim() === 'Набережная проспекта') {
              el.textContent = 'Кремль (Правительство)';
            }
          });

          if (minimapCanvas) {
            const mctx = minimapCanvas.getContext('2d');
            if (mctx) {
              const mw = minimapCanvas.width;
              const mh = minimapCanvas.height;
              const scale = 0.14;
              const cx = mw * 0.5;
              const cy = mh * 0.5;

              mctx.save();
              mctx.fillStyle = '#0c1526';
              mctx.fillRect(0, 0, mw, mh);

              const toMX = (wx) => cx + (wx - p.x) * scale;
              const toMY = (wy) => cy + (wy - p.y) * scale;

              mctx.fillStyle = '#334155';
              mctx.fillRect(toMX(this.xStart), toMY(this.layout.wallBaseY), (this.xEnd - this.xStart) * scale, (this.layout.topSidewalkY2 - this.layout.wallBaseY) * scale);

              mctx.fillStyle = '#1e293b';
              mctx.fillRect(toMX(this.xStart), toMY(this.layout.topSidewalkY2), (this.xEnd - this.xStart) * scale, (this.layout.botSidewalkY1 - this.layout.topSidewalkY2) * scale);

              const midRoadY = toMY((this.layout.topSidewalkY2 + this.layout.botSidewalkY1) * 0.5);
              mctx.strokeStyle = '#facc15';
              mctx.lineWidth = 1;
              mctx.beginPath();
              mctx.moveTo(0, midRoadY);
              mctx.lineTo(mw, midRoadY);
              mctx.stroke();

              mctx.fillStyle = '#dc2626';
              mctx.fillRect(toMX(this.xStart), toMY(this.layout.wallBaseY - 12), (this.xEnd - this.xStart) * scale, 5);
              mctx.fillRect(toMX(this.towerX) - 7, toMY(this.layout.wallBaseY - 18), 14, 14);

              mctx.fillStyle = '#eab308';
              mctx.fillRect(toMX(this.palaceX - 220), toMY(this.layout.wallBaseY - 22), 440 * scale, 18);

              if (window.VLKremlinTraffic?.cars) {
                mctx.fillStyle = '#38bdf8';
                VLKremlinTraffic.cars.forEach((c) => {
                  mctx.fillRect(toMX(c.x) - 2, toMY(c.y) - 1.5, 4, 3);
                });
              }

              mctx.fillStyle = '#ffffff';
              mctx.beginPath();
              mctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
              mctx.fill();
              mctx.restore();
            }
          }
        }
        requestAnimationFrame(drawMiniOverlay);
      };
      requestAnimationFrame(drawMiniOverlay);
    },

    worldToScreenY(wy, viewH) {
      const minY = -330;
      const maxY = 260;
      const horizonScreenY = Math.round(viewH * 0.28);
      const ratio = (wy - minY) / (maxY - minY);
      return Math.round(horizonScreenY + ratio * (viewH - horizonScreenY));
    },

    drawGroundAndBuildings(ctx, viewW, viewH) {
      const p = this.getPlayer();
      const camX = window.VLCore?.camera?.x ?? (p ? p.x : 0);

      if (camX + viewW < this.xStart || camX - viewW > this.xEnd) return;

      if (p && !this.inInterior && p.x >= this.xStart && p.x <= this.xEnd) {
        if (p.y < this.layout.wallBaseY + 6) p.y = this.layout.wallBaseY + 6;
      }

      if (this.inInterior) {
        this.renderGovernmentInterior(ctx, camX, viewW, viewH);
        return;
      }

      const toScreenX = (wx) => Math.round(wx - camX + viewW * 0.5);
      const toScreenY = (wy) => this.worldToScreenY(wy, viewH);

      if (window.VLKremlinArch) {
        VLKremlinArch.drawAvenueAndSquare(ctx, toScreenX, toScreenY, this.xStart, this.xEnd, this.layout, viewH);

        const baseSY = toScreenY(this.layout.wallBaseY);

        VLKremlinArch.drawWallSegment(ctx, toScreenX(this.xStart + 10), toScreenX(this.towerX - 52), baseSY, 106);
        VLKremlinArch.drawWallSegment(ctx, toScreenX(this.towerX + 52), toScreenX(this.palaceX - 226), baseSY, 106);
        VLKremlinArch.drawWallSegment(ctx, toScreenX(this.palaceX + 226), toScreenX(this.xEnd - 10), baseSY, 106);

        VLKremlinArch.drawSpasskayaTower(ctx, toScreenX(this.towerX), baseSY);

        [-3560, -3470, -3385, -3115, -3030, -2945, -2860, -2260, -2175, -1880].forEach((ex, idx) => {
          VLKremlinArch.drawBlueSpruce(ctx, toScreenX(ex), baseSY + 4, idx % 2 === 0 ? 1.0 : 0.88);
        });

        [-3650, -3450, -3050, -2850, -2300, -2050, -1750].forEach((lx) => {
          VLKremlinArch.drawKremlinLantern(ctx, toScreenX(lx), toScreenY(-150));
          VLKremlinArch.drawFlowerUrn(ctx, toScreenX(lx + 42), toScreenY(-149));
          VLKremlinArch.drawBench(ctx, toScreenX(lx + 110), toScreenY(242));
        });

        const px = p ? p.x : 0;
        const py = p ? p.y : 0;
        const distDoor1 = Math.hypot(px - this.door1Pos.x, py - this.door1Pos.y);
        this.door1OpenRatio += ((distDoor1 < 85 ? 1 : 0) - this.door1OpenRatio) * 0.16;

        VLKremlinArch.drawGovernmentPalace(ctx, toScreenX(this.palaceX), baseSY, this.door1OpenRatio);
      }

      const mx = toScreenX(this.fleetMarkerPos.x);
      const my = toScreenY(this.fleetMarkerPos.y);
      const pulse = 0.78 + Math.sin(Date.now() * 0.006) * 0.22;

      ctx.save();
      const mGlow = ctx.createRadialGradient(mx, my, 2, mx, my, 24);
      mGlow.addColorStop(0, 'rgba(239, 68, 68, ' + (0.75 * pulse) + ')');
      mGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = mGlow;
      ctx.beginPath();
      ctx.arc(mx, my, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#fecaca';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(mx, my, 15, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 8.5px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('АВТОПАРК', mx, my - 12);
      ctx.restore();
    },

    drawTrafficAndWalkers(ctx, viewW, viewH) {
      if (this.inInterior) return;
      const p = this.getPlayer();
      const camX = window.VLCore?.camera?.x ?? (p ? p.x : 0);

      if (camX + viewW < this.xStart || camX - viewW > this.xEnd) return;

      const toScreenX = (wx) => Math.round(wx - camX + viewW * 0.5);
      const toScreenY = (wy) => this.worldToScreenY(wy, viewH);

      if (window.VLKremlinTraffic) {
        VLKremlinTraffic.init(this.xStart, this.xEnd, this.layout);
        VLKremlinTraffic.update(this.xStart, this.xEnd, this.layout);
        VLKremlinTraffic.render(ctx, toScreenX, toScreenY, viewW, this.layout);
      }
    },

    renderGovernmentInterior(ctx, camX, viewW, viewH) {
      const p = this.getPlayer();
      if (p) {
        p.x = Math.max(-4360, Math.min(-4040, p.x));
        p.y = Math.max(-240, Math.min(180, p.y));
      }

      const cx = Math.round(-4200 - camX + viewW * 0.5);
      const cy = Math.round(viewH * 0.5);

      ctx.save();
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(cx - 210, cy - 230, 420, 430);

      ctx.fillStyle = '#991b1b';
      ctx.fillRect(cx - 48, cy - 190, 96, 390);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(cx - 46, cy - 188, 92, 386);

      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(cx - 210, cy - 290, 420, 68);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(cx - 210, cy - 226, 420, 6);

      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(cx, cy - 256, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.font = '900 11px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ПРАВИТЕЛЬСТВО ПРИМОРСКОГО КРАЯ', cx, cy - 232);

      ctx.fillStyle = '#5c2d16';
      ctx.beginPath();
      ctx.roundRect(cx - 110, cy - 175, 220, 36, 8);
      ctx.fill();

      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.roundRect(cx - 44, cy + 172, 88, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 10px Montserrat, sans-serif';
      ctx.fillText('ВЫХОД НА УЛИЦУ [У]', cx, cy + 188);

      ctx.restore();
    },

    enterGovernmentInterior() {
      const p = this.getPlayer();
      if (!p) return;
      this.savedStreetPos = { x: p.x, y: p.y };
      this.inInterior = true;
      p.x = -4200;
      p.y = 135;
      if (window.VLChat) VLChat.addMessage('* Вы вошли в здание Правительства РФ. Выход на улицу — клавиша [У].', '#FACC15');
    },

    exitGovernmentInterior() {
      const p = this.getPlayer();
      if (!p) return;
      this.inInterior = false;
      p.x = this.savedStreetPos.x || this.door1Pos.x;
      p.y = (this.savedStreetPos.y || this.door1Pos.y) + 18;
      if (window.VLChat) VLChat.addMessage('* Вы вышли из здания Правительства на Кремлёвскую площадь.', '#94A3B8');
    },

    openFleetModal() {
      if (window.VLChat && VLChat.isOpen) VLChat.close();
      this.fleetModalOpen = true;
      document.getElementById('vl-krem-fleet-overlay')?.classList.add('open');
      this.renderFleetModal();
    },

    closeFleetModal() {
      this.fleetModalOpen = false;
      document.getElementById('vl-krem-fleet-overlay')?.classList.remove('open');
    },

    renderFleetModal() {
      const modal = document.getElementById('vl-krem-fleet-modal');
      if (!modal) return;

      const listHtml = this.govFleet.map((car) => {
        const spawned = window.VLVehicleManager?.spawnedVehicles?.find((v) => v.uid === car.uid);
        return (
          '<div class="vl-krem-fleet-item">' +
            '<div>' +
              '<div style="font-size:13.5px; font-weight:900; color:#fff;">' + car.name + '</div>' +
              '<div style="font-size:10.5px; color:#94a3b8; margin-top:3px;">' +
                'Госномер: <strong style="color:#f8fafc;">' + car.plateText + '</strong> • ' +
                'Статус: <strong style="color:' + (spawned ? '#4ade80' : '#cbd5e1') + ';">' + (spawned ? 'На парковке у Кремля' : 'В гараже Правительства') + '</strong>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex; gap:8px;">' +
              '<button type="button" class="vl-krem-btn" data-gov-spawn="' + car.uid + '">Заспавнить</button>' +
              '<button type="button" class="vl-krem-btn blue" data-gov-respawn="' + car.uid + '">Респавн</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      modal.innerHTML =
        '<div class="vl-krem-head">' +
          '<div class="vl-krem-title">🏛️ Автопарк Правительства</div>' +
          '<button type="button" class="vl-krem-close" id="vl-krem-close-btn">Закрыть (ESC)</button>' +
        '</div>' +
        '<div class="vl-krem-body">' +
          '<div style="display:flex; align-items:center; justify-content:space-between; background:rgba(15,23,42,0.85); border:1px solid rgba(239,68,68,0.35); border-radius:10px; padding:10px 14px;">' +
            '<span style="font-size:11.5px; font-weight:800; color:#fca5a5;">Управление всем служебным транспортом фракции:</span>' +
            '<button type="button" class="vl-krem-btn blue" id="vl-gov-respawn-all">Респавн всего автопарка</button>' +
          '</div>' +
          listHtml +
        '</div>';

      document.getElementById('vl-krem-close-btn').onclick = () => this.closeFleetModal();

      modal.querySelectorAll('[data-gov-spawn]').forEach((btn) => {
        btn.onclick = () => {
          const item = this.govFleet.find((c) => c.uid === btn.dataset.govSpawn);
          if (!item || !window.VLVehicleManager) return;

          const idx = this.govFleet.indexOf(item);
          const spawnX = this.palaceX + 120 + idx * 175;
          const spawnY = -165;

          const parts = item.plateText.split('|').map((s) => s.trim());
          VLVehicleManager.spawnVehicleInWorld(
            {
              uid: item.uid,
              modelId: item.modelId,
              name: item.name,
              category: 'government',
              plateType: 'white',
              plate: { type: 'white', number: parts[0], region: parts[1] || '25', fullText: item.plateText, bg: '#f8fafc', fg: '#090d16' },
              color: item.color,
              locked: false,
              engineOn: false,
            },
            spawnX,
            spawnY
          );

          if (window.VLChat) VLChat.addMessage('[Правительство] Автомобиль "' + item.name + '" [' + item.plateText + '] подан на площадь.', '#38BDF8');
          this.renderFleetModal();
        };
      });

      modal.querySelectorAll('[data-gov-respawn]').forEach((btn) => {
        btn.onclick = () => {
          const item = this.govFleet.find((c) => c.uid === btn.dataset.govRespawn);
          if (!item || !window.VLVehicleManager) return;
          VLVehicleManager.despawnVehicleByUid(item.uid);
          if (window.VLChat) VLChat.addMessage('[Правительство] Автомобиль "' + item.name + '" [' + item.plateText + '] возвращён в гараж.', '#94A3B8');
          this.renderFleetModal();
        };
      });

      document.getElementById('vl-gov-respawn-all').onclick = () => {
        if (!window.VLVehicleManager) return;
        this.govFleet.forEach((item) => VLVehicleManager.despawnVehicleByUid(item.uid));
        if (window.VLChat) VLChat.addMessage('[Правительство] Весь автопарк Правительства зареспавнен.', '#38BDF8');
        this.renderFleetModal();
      };
    },

    updateProximityHints() {
      const hint = document.getElementById('vl-krem-hint');
      const p = this.getPlayer();
      if (!hint || !p) return;

      if (this.inInterior) {
        if (p.y > 120) {
          hint.innerHTML = '<span>Выход из здания Правительства</span> • <span>Нажмите <strong>[У]</strong> или <strong>[E]</strong></span>';
          hint.classList.add('visible');
        } else {
          hint.classList.remove('visible');
        }
        return;
      }

      const d1 = Math.hypot((p.x || 0) - this.door1Pos.x, (p.y || 0) - this.door1Pos.y);
      if (d1 < 56) {
        hint.innerHTML = '<span>Главный вход в Правительство РФ</span> • <span>Нажмите <strong>[У]</strong> или <strong>[E]</strong></span>';
        hint.classList.add('visible');
        return;
      }

      const d2 = Math.hypot((p.x || 0) - this.fleetMarkerPos.x, (p.y || 0) - this.fleetMarkerPos.y);
      if (d2 < 34) {
        hint.innerHTML = '<span>Служебный автопарк Правительства</span> • <span>Нажмите <strong>[У]</strong> или <strong>[E]</strong></span>';
        hint.classList.add('visible');
        return;
      }

      hint.classList.remove('visible');
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('render:frame', () => this.updateProximityHints());
      }

      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        if (e.code === 'Escape' && this.fleetModalOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.closeFleetModal();
          return;
        }

        if (e.code === 'KeyH' && window.VLVehicleManager?.currentVehicle && window.VLKremlinTraffic) {
          VLKremlinTraffic.triggerHornReaction();
          return;
        }

        if (e.code === 'KeyE') {
          if (window.VLVehicleManager?.currentVehicle) return;
          const p = this.getPlayer();
          if (!p) return;

          if (this.inInterior) {
            if (p.y > 110) {
              e.preventDefault();
              e.stopImmediatePropagation();
              this.exitGovernmentInterior();
            }
            return;
          }

          const d1 = Math.hypot((p.x || 0) - this.door1Pos.x, (p.y || 0) - this.door1Pos.y);
          if (d1 < 58) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.enterGovernmentInterior();
            return;
          }

          const d2 = Math.hypot((p.x || 0) - this.fleetMarkerPos.x, (p.y || 0) - this.fleetMarkerPos.y);
          if (d2 < 38) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.openFleetModal();
          }
        }
      }, true);
    },
  };

  window.VLKremlinGov = VLKremlinGov;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLKremlinGov.init());
  } else {
    VLKremlinGov.init();
  }
})();
