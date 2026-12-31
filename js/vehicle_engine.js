(function () {
  'use strict';

  function injectVehicleStyles() {
    if (document.getElementById('vl-veh-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-veh-styles';
    style.textContent = `
      .vl-veh-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(10, 16, 28, 0.86) 0%, rgba(5, 9, 18, 0.95) 100%);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 45;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: 'Montserrat', sans-serif;
        color: #f1f5f9;
      }

      .vl-veh-overlay.open {
        display: flex;
      }

      .vl-veh-modal {
        width: min(860px, 94vw);
        max-height: 86vh;
        background: rgba(12, 19, 34, 0.96);
        border: 1.5px solid rgba(74, 168, 255, 0.45);
        border-radius: 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.88);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .vl-veh-head {
        padding: 14px 18px;
        background: linear-gradient(90deg, rgba(16, 36, 66, 0.95) 0%, rgba(22, 51, 94, 0.95) 100%);
        border-bottom: 1px solid rgba(74, 168, 255, 0.35);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .vl-veh-title {
        font-size: 15px;
        font-weight: 900;
        color: #ffffff;
      }

      .vl-veh-close {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(74, 168, 255, 0.45);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        padding: 6px 12px;
        border-radius: 999px;
        cursor: pointer;
      }

      .vl-veh-close:hover {
        background: #2563eb;
        color: #ffffff;
      }

      .vl-veh-toolbar {
        padding: 10px 18px;
        background: rgba(9, 15, 28, 0.85);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      .vl-veh-input {
        background: rgba(15, 23, 42, 0.95);
        border: 1px solid rgba(74, 168, 255, 0.45);
        border-radius: 8px;
        padding: 7px 11px;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11.5px;
        font-weight: 700;
        outline: none;
        user-select: text !important;
        -webkit-user-select: text !important;
      }

      .vl-veh-list {
        flex: 1;
        overflow-y: auto;
        padding: 14px 18px;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 10px;
      }

      .vl-veh-card {
        background: rgba(20, 29, 46, 0.92);
        border: 1px solid rgba(74, 168, 255, 0.28);
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
      }

      .vl-veh-btn {
        width: 100%;
        padding: 8px 10px;
        border-radius: 8px;
        border: none;
        background: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
      }

      .vl-veh-btn:hover { filter: brightness(1.1); }
      .vl-veh-btn.green { background: linear-gradient(180deg, #22c55e 0%, #15803d 100%); }
      .vl-veh-btn.amber { background: linear-gradient(180deg, #f59e0b 0%, #b45309 100%); }
      .vl-veh-btn.red { background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%); }
      .vl-veh-btn.slate {
        background: rgba(30, 41, 59, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.3);
        color: #e2e8f0;
      }

      .vl-plate-badge {
        display: inline-flex;
        align-items: center;
        border-radius: 4px;
        overflow: hidden;
        font-family: 'Montserrat', sans-serif;
        font-weight: 900;
        font-size: 10.5px;
        letter-spacing: 0.4px;
        border: 1.5px solid #0f172a;
      }

      .vl-plate-main { padding: 2px 7px; }
      .vl-plate-reg {
        padding: 2px 5px;
        border-left: 1px solid rgba(0, 0, 0, 0.35);
        font-size: 9px;
      }

      .vl-spawn-banner {
        position: absolute;
        bottom: 26px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(12, 19, 34, 0.94);
        border: 1.5px solid rgba(239, 68, 68, 0.75);
        border-radius: 999px;
        padding: 8px 18px;
        display: none;
        align-items: center;
        gap: 12px;
        z-index: 26;
        pointer-events: auto;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.78);
      }

      .vl-spawn-banner.visible { display: flex; }

      .vl-garage-item {
        background: rgba(18, 26, 42, 0.94);
        border: 1.5px solid rgba(74, 168, 255, 0.28);
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .vl-garage-controls {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }

      .vl-seat-modal {
        position: fixed;
        inset: 0;
        background: rgba(4, 8, 16, 0.68);
        backdrop-filter: blur(4px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 52;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }

      .vl-seat-modal.open { display: flex; }

      .vl-seat-card {
        width: min(370px, 92vw);
        background: rgba(12, 19, 34, 0.97);
        border: 1.5px solid rgba(74, 168, 255, 0.6);
        border-radius: 15px;
        padding: 16px;
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.9);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .vl-seat-cabin {
        background: rgba(18, 28, 48, 0.9);
        border: 1.5px solid rgba(148, 163, 184, 0.25);
        border-radius: 14px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 55vh;
        overflow-y: auto;
      }

      .vl-seat-row {
        display: grid;
        gap: 8px;
      }

      .vl-seat-btn {
        background: rgba(24, 38, 64, 0.95);
        border: 1.5px solid rgba(74, 168, 255, 0.4);
        border-radius: 9px;
        padding: 9px 8px;
        color: #f8fafc;
        font-family: 'Montserrat', sans-serif;
        font-size: 10.5px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
      }

      .vl-seat-btn:hover:not(:disabled) {
        background: #2563eb;
        border-color: #93c5fd;
      }

      .vl-seat-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
        border-color: rgba(148, 163, 184, 0.2);
      }

      .vl-car-hud-hint {
        position: absolute;
        bottom: 68px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(12, 19, 34, 0.92);
        border: 1.5px solid rgba(74, 168, 255, 0.65);
        border-radius: 999px;
        padding: 7px 16px;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        color: #eaf5ff;
        display: none;
        align-items: center;
        gap: 10px;
        z-index: 23;
        pointer-events: none;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.72);
      }

      .vl-car-hud-hint.visible { display: flex; }

      .vl-sell-modal {
        position: fixed;
        inset: 0;
        background: rgba(4, 8, 16, 0.78);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 65;
      }

      .vl-sell-modal.open { display: flex; }

      .vl-sell-card {
        width: 340px;
        background: rgba(12, 19, 34, 0.98);
        border: 1.5px solid rgba(74, 168, 255, 0.6);
        border-radius: 14px;
        padding: 16px;
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.9);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    `;
    document.head.appendChild(style);
  }

  const VLVehicleAudio = {
    play(soundName) {
      try {
        const audio = new Audio('sounds/' + soundName + '.mp3');
        audio.volume = 0.75;
        audio.play().catch(() => {});
      } catch (e) {}
    },
    playUnlock() { this.play('auto1'); },
    playLock() { this.play('auto2'); },
    playEngineStart() { this.play('auto3'); },
    playEngineStop() { this.play('auto4'); },
  };

  const CAR_COLOR_MAP = {
    'черный': '#0b0f17',
    'чёрный': '#0b0f17',
    'белый': '#f1f5f9',
    'красный': '#dc2626',
    'бордовый': '#7f1d1d',
    'синий': '#1d4ed8',
    'голубой': '#0284c7',
    'темно-синий': '#172554',
    'серый': '#475569',
    'серебристый': '#94a3b8',
    'зеленый': '#15803d',
    'зелёный': '#15803d',
    'хаки': '#365314',
    'желтый': '#eab308',
    'жёлтый': '#eab308',
    'оранжевый': '#ea580c',
    'фиолетовый': '#7e22ce',
    'розовый': '#db2777',
    'золотой': '#ca8a04',
    'коричневый': '#5c2d16',
  };

  function resolveCarColor(rawInput) {
    const clean = String(rawInput || '').trim().toLowerCase();
    if (!clean) return null;
    if (/^#[0-9a-f]{3,6}$/i.test(clean)) return clean;
    if (CAR_COLOR_MAP[clean]) return CAR_COLOR_MAP[clean];
    const partial = Object.entries(CAR_COLOR_MAP).find(([k]) => k.startsWith(clean.slice(0, 4)));
    return partial ? partial[1] : null;
  }

  const PLATE_LETTERS = ['А', 'В', 'Е', 'К', 'М', 'Н', 'О', 'Р', 'С', 'Т', 'У', 'Х'];
  function randLetter() { return PLATE_LETTERS[Math.floor(Math.random() * PLATE_LETTERS.length)]; }
  function randDigits(len) {
    let out = '';
    for (let i = 0; i < len; i++) out += Math.floor(Math.random() * 10);
    return out;
  }

  function generateLicensePlate(plateType) {
    const region = Math.random() < 0.65 ? '25' : '125';
    if (plateType === 'red') {
      const code = String(1 + Math.floor(Math.random() * 899)).padStart(3, '0');
      const d = randDigits(3);
      return { type: 'red', number: code + ' D ' + d, region: region, fullText: code + ' D ' + d + ' | ' + region, bg: '#dc2626', fg: '#ffffff' };
    }
    if (plateType === 'yellow') {
      const num = randLetter() + randLetter() + ' ' + randDigits(3);
      return { type: 'yellow', number: num, region: region, fullText: num + ' | ' + region, bg: '#facc15', fg: '#090d16' };
    }
    if (plateType === 'blue') {
      const num = randLetter() + ' ' + randDigits(4);
      return { type: 'blue', number: num, region: region, fullText: num + ' | ' + region, bg: '#1d4ed8', fg: '#ffffff' };
    }
    if (plateType === 'black') {
      const num = randDigits(4) + ' ' + randLetter() + randLetter();
      return { type: 'black', number: num, region: region, fullText: num + ' | ' + region, bg: '#090d16', fg: '#f8fafc' };
    }
    const num = randLetter() + ' ' + randDigits(3) + ' ' + randLetter() + randLetter();
    return { type: 'white', number: num, region: region, fullText: num + ' | ' + region, bg: '#f8fafc', fg: '#090d16' };
  }

  function normalizePlateStr(str) {
    return String(str || '')
      .toUpperCase()
      .replace(/[|\s-]+/g, '')
      .replace(/A/g, 'А').replace(/B/g, 'В').replace(/E/g, 'Е').replace(/K/g, 'К')
      .replace(/M/g, 'М').replace(/H/g, 'Н').replace(/O/g, 'О').replace(/P/g, 'Р')
      .replace(/C/g, 'С').replace(/T/g, 'Т').replace(/Y/g, 'У').replace(/X/g, 'Х');
  }
  const VLVehicleManager = {
    models: {},
    spawnedVehicles: [],
    garages: { 1: [] },

    pendingSpawnModel: null,
    modalMode: null,
    searchQuery: '',

    currentVehicle: null,
    currentSeatIndex: -1,
    seatMenuVehicle: null,

    init() {
      injectVehicleStyles();
      this.createDOM();
      this.registerCommands();
      this.patchPlayerVisibilityInCar();
      this.bindEvents();
    },

    registerCarModel(spec) {
      if (!spec || !spec.id) return;
      this.models[spec.id] = {
        id: spec.id,
        name: spec.name,
        category: spec.category || 'civilian',
        plateType: spec.plateType || 'white',
        govPrice: Number(spec.govPrice) || 1000000,
        defaultColor: spec.defaultColor || '#0b0f17',
        width: Number(spec.width) || 132,
        height: Number(spec.height) || 58,
        seatRows: Array.isArray(spec.seatRows) ? spec.seatRows : [2, 2],
        seatNames: Array.isArray(spec.seatNames) ? spec.seatNames : ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
        windowCabin: spec.windowCabin || { offsetX: -4, offsetY: -26, width: 54, height: 18 },
        renderCar: typeof spec.renderCar === 'function' ? spec.renderCar : null,
      };
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      const hudLayer = document.getElementById('hud-layer');
      if (!modalLayer || !hudLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-veh-overlay';
      overlay.id = 'vl-veh-overlay';
      overlay.innerHTML = '<div class="vl-veh-modal" id="vl-veh-modal"></div>';
      modalLayer.appendChild(overlay);

      const spawnBanner = document.createElement('div');
      spawnBanner.className = 'vl-spawn-banner';
      spawnBanner.id = 'vl-spawn-banner';
      spawnBanner.innerHTML =
        '<span style="font-size:11.5px; font-weight:800; color:#fca5a5;" id="vl-spawn-banner-txt">[Система] Выберите место для спавна автомобиля ЛКМ</span>' +
        '<button type="button" id="vl-spawn-cancel" style="background:rgba(239,68,68,0.35); border:1px solid rgba(239,68,68,0.7); color:#fff; font-family:Montserrat,sans-serif; font-size:10px; font-weight:800; padding:4px 10px; border-radius:999px; cursor:pointer;">Отмена</button>';
      hudLayer.appendChild(spawnBanner);

      const seatModal = document.createElement('div');
      seatModal.className = 'vl-seat-modal';
      seatModal.id = 'vl-seat-modal';
      seatModal.innerHTML = '<div class="vl-seat-card" id="vl-seat-card"></div>';
      document.body.appendChild(seatModal);

      const carHint = document.createElement('div');
      carHint.className = 'vl-car-hud-hint';
      carHint.id = 'vl-car-hud-hint';
      hudLayer.appendChild(carHint);

      const sellModal = document.createElement('div');
      sellModal.className = 'vl-sell-modal';
      sellModal.id = 'vl-sell-modal';
      sellModal.innerHTML = '<div class="vl-sell-card" id="vl-sell-card"></div>';
      document.body.appendChild(sellModal);

      overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) this.closeModal();
      });

      seatModal.addEventListener('mousedown', (e) => {
        if (e.target === seatModal) this.closeSeatMenu();
      });

      document.getElementById('vl-spawn-cancel').onclick = () => this.cancelSpawnPlacement();
    },

    // Полностью скрываем пешего игрока и его уличный никнейм/стату, пока он сидит внутри автомобиля
    patchPlayerVisibilityInCar() {
      const tryPatch = () => {
        let patched = false;

        if (window.VLCharacters && typeof VLCharacters.drawPlayer === 'function') {
          if (!VLCharacters.drawPlayer._carSeatHooked) {
            const origDrawPlayer = VLCharacters.drawPlayer.bind(VLCharacters);
            const wrappedDrawPlayer = function (ctx, sx, sy) {
              if (VLVehicleManager.currentVehicle) return;
              return origDrawPlayer(ctx, sx, sy);
            };
            wrappedDrawPlayer._carSeatHooked = true;
            VLCharacters.drawPlayer = wrappedDrawPlayer;
          }
          patched = true;
        }

        if (window.VLCharacterRenderer && typeof VLCharacterRenderer.drawEntity === 'function') {
          if (!VLCharacterRenderer.drawEntity._carSeatHooked) {
            const origDraw = VLCharacterRenderer.drawEntity.bind(VLCharacterRenderer);
            const wrappedDraw = function (ctx, entity, sx, sy) {
              if (entity === window.VLCore?.player && VLVehicleManager.currentVehicle) return;
              return origDraw(ctx, entity, sx, sy);
            };
            wrappedDraw._carSeatHooked = true;
            VLCharacterRenderer.drawEntity = wrappedDraw;
          }
          patched = true;
        }

        if (!patched) setTimeout(tryPatch, 60);
      };
      tryPatch();
    },

    getOwnerGarage(ownerId) {
      const key = Number(ownerId) || 1;
      if (!Array.isArray(this.garages[key])) this.garages[key] = [];
      return this.garages[key];
    },

    // Отрисовка сидящего персонажа строго внутри рамки прозрачного окна автомобиля
    drawOccupantsInsideWindow(ctx, sx, sy, veh) {
      const model = this.models[veh.modelId];
      if (!model || !Array.isArray(veh.occupants)) return;

      const cab = model.windowCabin || { offsetX: -4, offsetY: -31, width: 68, height: 16 };
      const isLeft = veh.dir === 'left';

      veh.occupants.forEach((occ, seatIdx) => {
        if (!occ) return;
        const row = Math.floor(seatIdx / 2);
        const frontOffset = row === 0 ? 11 : -13;
        const charScreenX = sx + (isLeft ? -frontOffset : frontOffset) + (cab.offsetX || 0);
        const charScreenY = sy + (cab.offsetY || -31) + 27;

        const clipLeft = sx - (cab.width || 68) * 0.5 + (isLeft ? -(cab.offsetX || 0) : (cab.offsetX || 0));
        const clipTop = sy + (cab.offsetY || -31) - (cab.height || 16) * 0.5;

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(clipLeft, clipTop, cab.width || 68, cab.height || 16, 4);
        ctx.clip();

        if (window.VLCharacterRenderer && window.VLOutfits) {
          const app = occ === window.VLCore?.player
            ? VLOutfits.resolvePlayerAppearance(occ)
            : (occ.appearance || VLOutfits.presets.start);

          ctx.save();
          ctx.translate(charScreenX, charScreenY);
          ctx.scale(0.68, 0.68);
          VLCharacterRenderer.drawSideProfile(ctx, isLeft ? 'left' : 'right', app, 0, 0, 0, false);
          ctx.restore();
        }

        ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
        ctx.fillRect(clipLeft, clipTop, cab.width || 68, cab.height || 16);
        ctx.restore();
      });
    },

    drawVehicleOverheadPlate(ctx, sx, sy, veh) {
      const topY = sy - (veh.height || 58) * 0.88;

      ctx.save();
      ctx.font = '800 9.5px Montserrat, sans-serif';
      const titleText = veh.name + ' ' + (veh.locked ? '🔒' : '🔓');
      const titleW = ctx.measureText(titleText).width + 14;

      ctx.fillStyle = 'rgba(10, 17, 30, 0.86)';
      ctx.beginPath();
      ctx.roundRect(sx - titleW / 2, topY - 24, titleW, 14, 4);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(titleText, sx, topY - 14);

      const plateStr = veh.plate?.fullText || 'А 001 АА | 25';
      ctx.font = '900 8.5px Montserrat, sans-serif';
      const plateW = ctx.measureText(plateStr).width + 12;

      ctx.fillStyle = veh.plate?.bg || '#f8fafc';
      ctx.strokeStyle = '#090d16';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(sx - plateW / 2, topY - 8, plateW, 13, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = veh.plate?.fg || '#090d16';
      ctx.fillText(plateStr, sx, topY + 1.5);
      ctx.restore();
    },

    spawnVehicleInWorld(vehData, worldX, worldY) {
      const model = this.models[vehData.modelId] || Object.values(this.models)[0];
      if (!model) return null;

      const uid = vehData.uid || ('veh_' + Date.now() + '_' + Math.floor(Math.random() * 9999));
      const x = Math.round(Number(worldX) || 0);
      const y = Math.round(Number(worldY) || 110);

      this.despawnVehicleByUid(uid);

      const totalSeats = model.seatRows.reduce((acc, n) => acc + n, 0);
      const vehicle = {
        uid: uid,
        modelId: model.id,
        name: model.name,
        category: model.category,
        plateType: vehData.plateType || model.plateType,
        plate: vehData.plate || generateLicensePlate('white'),
        govPrice: model.govPrice,
        color: vehData.color || model.defaultColor,
        width: model.width,
        height: model.height,
        seatRows: [...model.seatRows],
        seatNames: [...model.seatNames],
        occupants: new Array(totalSeats).fill(null),
        ownerId: vehData.ownerId || null,
        x: x,
        y: y,
        spawnX: x,
        spawnY: y,
        wheelSpin: 0,
        steerAngle: 0,
        braking: false,
        dir: vehData.dir || 'right',
        locked: Boolean(vehData.locked),
        engineOn: Boolean(vehData.engineOn),
        health: 1000,
      };

      this.spawnedVehicles.push(vehicle);

      if (window.VLDepthWorld && typeof VLDepthWorld.registerObject === 'function') {
        VLDepthWorld.registerObject({
          id: uid,
          type: 'car',
          x: vehicle.x,
          y: vehicle.y,
          width: vehicle.width,
          height: vehicle.height,
          solid: true,
          collider: {
            offsetX: 0,
            offsetY: 2,
            halfW: vehicle.width * 0.44,
            halfH: vehicle.height * 0.28,
          },
          interactable: true,
          interactLabel: vehicle.name + ' [' + vehicle.plate.fullText + ']',
          render: (ctx, sx, sy) => {
            if (typeof model.renderCar === 'function') {
              model.renderCar(ctx, sx, sy, vehicle, (c, x0, y0, v) => this.drawOccupantsInsideWindow(c, x0, y0, v));
            }
            this.drawVehicleOverheadPlate(ctx, sx, sy, vehicle);
          },
        });
      }

      return vehicle;
    },

    despawnVehicleByUid(uid) {
      if (this.currentVehicle && this.currentVehicle.uid === uid) {
        this.exitCurrentVehicle();
      }
      const idx = this.spawnedVehicles.findIndex((v) => v.uid === uid);
      if (idx !== -1) this.spawnedVehicles.splice(idx, 1);
      if (window.VLDepthWorld) VLDepthWorld.unregisterObject(uid);
    },

    openSeatMenu(veh) {
      if (!veh) return;
      if (veh.locked) {
        if (window.VLChat) VLChat.addMessage('[Транспорт] Двери автомобиля закрыты! Откройте их через «Мой гараж» или клавишу L.', '#EF4444');
        return;
      }

      this.seatMenuVehicle = veh;
      const modal = document.getElementById('vl-seat-modal');
      const card = document.getElementById('vl-seat-card');
      if (!modal || !card) return;

      let flatSeatIdx = 0;
      const rowsHtml = veh.seatRows.map((colsInRow, rowIdx) => {
        const rowTitle = rowIdx === 0 ? 'Передний ряд' : 'Ряд ' + (rowIdx + 1);
        let seatsBtnsHtml = '';

        for (let c = 0; c < colsInRow; c++) {
          const sIdx = flatSeatIdx++;
          const label = veh.seatNames[sIdx] || (sIdx === 0 ? 'Водитель' : 'Место ' + (sIdx + 1));
          const occupiedBy = veh.occupants[sIdx];
          const isDriver = sIdx === 0;

          seatsBtnsHtml +=
            '<button type="button" class="vl-seat-btn" data-seat-pick="' + sIdx + '" ' + (occupiedBy ? 'disabled' : '') + '>' +
              '<span style="font-size:13px;">' + (isDriver ? '🛞' : '💺') + '</span>' +
              '<span>' + label + '</span>' +
              '<span style="font-size:8.5px; color:' + (occupiedBy ? '#fca5a5' : '#4ade80') + ';">' +
                (occupiedBy ? 'Занято' : 'Свободно') +
              '</span>' +
            '</button>';
        }

        return (
          '<div>' +
            '<div style="font-size:9.5px; font-weight:800; color:#93c5fd; margin-bottom:4px; text-transform:uppercase;">' + rowTitle + '</div>' +
            '<div class="vl-seat-row" style="grid-template-columns: repeat(' + colsInRow + ', 1fr);">' +
              seatsBtnsHtml +
            '</div>' +
          '</div>'
        );
      }).join('');

      card.innerHTML =
        '<div style="display:flex; align-items:center; justify-content:space-between;">' +
          '<div style="font-size:13.5px; font-weight:900; color:#fff;">Посадка: ' + veh.name + '</div>' +
          '<span style="font-size:10px; font-weight:800; color:#7dd3fc;">' + (veh.plate?.fullText || '') + '</span>' +
        '</div>' +
        '<div class="vl-seat-cabin">' + rowsHtml + '</div>' +
        '<button type="button" id="vl-seat-close" class="vl-veh-btn slate">Отмена (ESC)</button>';

      modal.classList.add('open');
      document.getElementById('vl-seat-close').onclick = () => this.closeSeatMenu();

      card.querySelectorAll('[data-seat-pick]').forEach((btn) => {
        btn.onclick = () => {
          const seatIdx = Number(btn.dataset.seatPick);
          this.closeSeatMenu();
          this.enterVehicleSeat(veh, seatIdx);
        };
      });
    },

    closeSeatMenu() {
      this.seatMenuVehicle = null;
      document.getElementById('vl-seat-modal')?.classList.remove('open');
    },

    enterVehicleSeat(veh, seatIdx) {
      const p = window.VLCore?.player;
      if (!p || !veh || veh.occupants[seatIdx]) return;

      veh.occupants[seatIdx] = p;
      this.currentVehicle = veh;
      this.currentSeatIndex = seatIdx;
      p.x = veh.x;
      p.y = veh.y;

      const seatName = veh.seatNames[seatIdx] || (seatIdx === 0 ? 'водительское место' : 'место №' + (seatIdx + 1));
      if (window.VLChat) {
        VLChat.addMessage('* Вы сели в ' + veh.name + ' (' + seatName + '). Выйти — клавиша А / F.', '#38BDF8');
      }
    },

    exitCurrentVehicle() {
      const p = window.VLCore?.player;
      const veh = this.currentVehicle;
      if (!p || !veh) return;

      if (this.currentSeatIndex >= 0 && veh.occupants[this.currentSeatIndex] === p) {
        veh.occupants[this.currentSeatIndex] = null;
      }

      p.x = veh.x;
      p.y = Math.max((window.VLWorld?.minY ?? -330) + 12, veh.y - 34);

      this.currentVehicle = null;
      this.currentSeatIndex = -1;

      if (window.VLChat) {
        VLChat.addMessage('* Вы вышли из автомобиля ' + veh.name + '.', '#94A3B8');
      }
    },

    updateStationarySeatLock() {
      const p = window.VLCore?.player;
      if (this.currentVehicle && p) {
        p.x = this.currentVehicle.x;
        p.y = this.currentVehicle.y;
      }
      this.updateCarHudHint();
    },

    updateCarHudHint() {
      const hint = document.getElementById('vl-car-hud-hint');
      const p = window.VLCore?.player;
      if (!hint || !p) return;

      if (this.currentVehicle) {
        const v = this.currentVehicle;
        const engTxt = v.engineOn ? 'Двигатель: ВКЛ [E]' : 'Двигатель: ВЫКЛ [E]';
        const lockTxt = v.locked ? 'Замки: ЗАКР [L]' : 'Замки: ОТКР [L]';
        hint.innerHTML = '<span>' + v.name + '</span> • <span>' + engTxt + '</span> • <span>' + lockTxt + '</span> • <span>Выйти [А / F]</span>';
        hint.classList.add('visible');
        return;
      }

      const near = this.findNearestVehicle(p.x, p.y, 82);
      if (near) {
        hint.innerHTML = '<span>' + near.name + ' [' + (near.plate?.fullText || '') + ']</span> • <span>Нажмите <strong>[А]</strong> или <strong>[F]</strong>, чтобы сесть</span>';
        hint.classList.add('visible');
      } else {
        hint.classList.remove('visible');
      }
    },

    findNearestVehicle(wx, wy, maxDist) {
      let best = null;
      let bestD = maxDist || 85;
      for (let i = 0; i < this.spawnedVehicles.length; i++) {
        const v = this.spawnedVehicles[i];
        const d = Math.hypot(v.x - wx, v.y - wy);
        if (d <= bestD) {
          bestD = d;
          best = v;
        }
      }
      return best;
    },
    beginSpawnPlacement(model) {
      this.pendingSpawnModel = model;
      this.closeModal();

      const banner = document.getElementById('vl-spawn-banner');
      const txt = document.getElementById('vl-spawn-banner-txt');
      if (txt) txt.textContent = '[Система] Выберите место для спавна автомобиля "' + model.name + '" ЛКМ';
      if (banner) banner.classList.add('visible');

      if (window.VLChat) {
        VLChat.addMessage('[Система] Выберите место для спавна автомобиля "' + model.name + '" ЛКМ', '#38BDF8');
      }
    },

    cancelSpawnPlacement() {
      this.pendingSpawnModel = null;
      document.getElementById('vl-spawn-banner')?.classList.remove('visible');
    },

    giveCarToOwner(model, ownerId) {
      const targetId = Number(ownerId) || 1;
      const plate = generateLicensePlate(model.plateType || 'white');
      const carRecord = {
        uid: 'car_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
        modelId: model.id,
        name: model.name,
        category: model.category,
        plateType: model.plateType,
        plate: plate,
        govPrice: model.govPrice,
        color: model.defaultColor,
        ownerId: targetId,
        locked: true,
        engineOn: false,
      };
      this.getOwnerGarage(targetId).push(carRecord);
      return carRecord;
    },

    deleteCarByPlate(rawPlateQuery) {
      const targetNorm = normalizePlateStr(rawPlateQuery);
      if (!targetNorm) return null;
      const idx = this.spawnedVehicles.findIndex((v) => {
        const fullNorm = normalizePlateStr(v.plate?.fullText);
        const numNorm = normalizePlateStr(v.plate?.number);
        return fullNorm === targetNorm || numNorm === targetNorm || fullNorm.includes(targetNorm);
      });
      if (idx === -1) return null;
      const removed = this.spawnedVehicles[idx];
      this.despawnVehicleByUid(removed.uid);
      return removed;
    },

    respawnAllVehicles() {
      const count = this.spawnedVehicles.length;
      this.spawnedVehicles.forEach((veh) => {
        veh.x = veh.spawnX;
        veh.y = veh.spawnY;
        veh.engineOn = false;
        veh.health = 1000;
        if (window.VLDepthWorld) {
          const obj = VLDepthWorld.getObjectById(veh.uid);
          if (obj) { obj.x = veh.spawnX; obj.y = veh.spawnY; }
        }
      });
      return count;
    },

    openCatalogModal(mode) {
      if (window.VLChat && VLChat.isOpen) VLChat.close();
      this.modalMode = mode;
      this.searchQuery = '';
      document.getElementById('vl-veh-overlay')?.classList.add('open');
      this.renderModal();
    },

    openGarageModal() {
      if (window.VLChat && VLChat.isOpen) VLChat.close();
      this.modalMode = 'garage';
      document.getElementById('vl-veh-overlay')?.classList.add('open');
      this.renderModal();
    },

    closeModal() {
      this.modalMode = null;
      document.getElementById('vl-sell-modal')?.classList.remove('open');
      document.getElementById('vl-veh-overlay')?.classList.remove('open');
    },

    renderPlateHtml(plate) {
      if (!plate) return '';
      return (
        '<span class="vl-plate-badge" style="background:' + plate.bg + '; color:' + plate.fg + ';">' +
          '<span class="vl-plate-main">' + plate.number + '</span>' +
          '<span class="vl-plate-reg">' + plate.region + '</span>' +
        '</span>'
      );
    },

    renderModal() {
      const modal = document.getElementById('vl-veh-modal');
      if (!modal) return;

      if (this.modalMode === 'garage') {
        this.renderGarageContent(modal);
        return;
      }

      const isGive = this.modalMode === 'givecar';
      const title = isGive ? 'Выдача автомобиля в гараж (/givecar)' : 'Спавн транспорта (/car)';
      const allModels = Object.values(this.models).filter((m) =>
        !this.searchQuery || m.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      );

      const cardsHtml = allModels.map((car) => {
        const samplePlate = generateLicensePlate(isGive ? car.plateType : 'red');
        return (
          '<div class="vl-veh-card">' +
            '<div>' +
              '<div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:6px;">' +
                '<span style="font-size:13px; font-weight:900; color:#fff;">' + car.name + '</span>' +
                '<span style="font-size:10px; font-weight:800; color:#93c5fd;">Мест: ' + car.seatNames.length + '</span>' +
              '</div>' +
              '<div style="display:flex; align-items:center; justify-content:space-between;">' +
                this.renderPlateHtml(samplePlate) +
                '<span style="font-size:11px; font-weight:800; color:#4ade80;">' + car.govPrice.toLocaleString('ru-RU') + ' ₽</span>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="vl-veh-btn ' + (isGive ? 'green' : '') + '" data-car-action="' + car.id + '">' +
              (isGive ? 'Выдать в гараж' : 'Заспавнить') +
            '</button>' +
          '</div>'
        );
      }).join('');

      const toolbarLeft = isGive
        ? '<div style="display:flex; align-items:center; gap:6px; background:rgba(37,99,235,0.18); border:1px solid rgba(56,189,248,0.45); padding:4px 10px; border-radius:8px;">' +
            '<span style="font-size:10.5px; font-weight:800; color:#93c5fd;">ID получателя:</span>' +
            '<input type="number" id="vl-givecar-id" class="vl-veh-input" value="1" min="1" style="width:74px; padding:4px 7px;" />' +
          '</div>'
        : '<span style="font-size:10.5px; font-weight:800; color:#fca5a5;">Номера: красные (спец/админ)</span>';

      modal.innerHTML =
        '<div class="vl-veh-head">' +
          '<div class="vl-veh-title">' + title + ' (' + allModels.length + ')</div>' +
          '<button type="button" class="vl-veh-close" id="vl-veh-close-btn">Закрыть (ESC)</button>' +
        '</div>' +
        '<div class="vl-veh-toolbar">' +
          toolbarLeft +
          '<input type="text" id="vl-veh-search" class="vl-veh-input" value="' + this.searchQuery + '" placeholder="Поиск по марке..." style="flex:1; min-width:160px;" />' +
        '</div>' +
        '<div class="vl-veh-list">' + cardsHtml + '</div>';

      document.getElementById('vl-veh-close-btn').onclick = () => this.closeModal();

      const searchInp = document.getElementById('vl-veh-search');
      if (searchInp) {
        searchInp.oninput = (e) => {
          this.searchQuery = e.target.value;
          this.renderModal();
          const newInp = document.getElementById('vl-veh-search');
          if (newInp) {
            newInp.focus();
            newInp.setSelectionRange(this.searchQuery.length, this.searchQuery.length);
          }
        };
      }

      modal.querySelectorAll('[data-car-action]').forEach((btn) => {
        btn.onclick = () => {
          const model = this.models[btn.dataset.carAction];
          if (!model) return;
          if (isGive) {
            const targetId = Math.max(1, Number(document.getElementById('vl-givecar-id')?.value) || 1);
            const given = this.giveCarToOwner(model, targetId);
            if (window.VLChat) {
              VLChat.addMessage('[Система] Автомобиль "' + given.name + '" [' + given.plate.fullText + '] выдан в гараж персонажа ID ' + targetId + '.', '#34D399');
            }
          } else {
            this.beginSpawnPlacement(model);
          }
        };
      });
    },

    renderGarageContent(modal) {
      const p = window.VLCore?.player;
      const ownerId = p && Number.isFinite(p.id) ? Number(p.id) : 1;
      const myCars = this.getOwnerGarage(ownerId);

      const listHtml = myCars.length === 0
        ? '<div style="text-align:center; padding:34px 16px; color:#94a3b8; font-size:12.5px;">В вашем гараже пока нет личного транспорта.<br/><span style="font-size:11px; color:#64748b;">Выдайте авто через /givecar или приобретите в автосалоне.</span></div>'
        : myCars.map((car) => {
            const spawned = this.spawnedVehicles.find((sv) => sv.uid === car.uid);
            const activeCar = spawned || car;
            const stateSellPrice = Math.round(car.govPrice * 0.75);

            return (
              '<div class="vl-garage-item">' +
                '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">' +
                  '<div style="display:flex; align-items:center; gap:10px;">' +
                    '<span style="width:16px; height:16px; border-radius:50%; background:' + activeCar.color + '; border:1.5px solid rgba(255,255,255,0.4);"></span>' +
                    '<div>' +
                      '<div style="font-size:13.5px; font-weight:900; color:#fff;">' + car.name + '</div>' +
                      '<div style="font-size:10px; color:#94a3b8; margin-top:2px;">' +
                        'Гос. стоимость: <strong style="color:#4ade80;">' + car.govPrice.toLocaleString('ru-RU') + ' ₽</strong> • ' +
                        'Статус: <strong style="color:' + (spawned ? '#38bdf8' : '#cbd5e1') + ';">' + (spawned ? 'На карте' : 'В гараже') + '</strong> • ' +
                        'Двери: <strong>' + (activeCar.locked ? 'Закрыты' : 'Открыты') + '</strong> • ' +
                        'Двигатель: <strong>' + (activeCar.engineOn ? 'Заведён' : 'Заглушен') + '</strong>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                  this.renderPlateHtml(car.plate) +
                '</div>' +
                '<div class="vl-garage-controls">' +
                  '<button type="button" class="vl-veh-btn ' + (spawned ? 'slate' : '') + '" data-g-spawn="' + car.uid + '">' +
                    (spawned ? 'Убрать в гараж' : 'Выгнать на карту') +
                  '</button>' +
                  '<button type="button" class="vl-veh-btn ' + (activeCar.locked ? 'amber' : 'green') + '" data-g-lock="' + car.uid + '">' +
                    (activeCar.locked ? 'Открыть машину' : 'Закрыть машину') +
                  '</button>' +
                  '<button type="button" class="vl-veh-btn ' + (activeCar.engineOn ? 'red' : 'green') + '" data-g-engine="' + car.uid + '">' +
                    (activeCar.engineOn ? 'Заглушить двигатель' : 'Завести двигатель') +
                  '</button>' +
                  '<button type="button" class="vl-veh-btn slate" data-g-sell="' + car.uid + '" title="Гос. цена выкупа: ' + stateSellPrice.toLocaleString('ru-RU') + ' ₽">Продать</button>' +
                '</div>' +
              '</div>'
            );
          }).join('');

      modal.innerHTML =
        '<div class="vl-veh-head">' +
          '<div class="vl-veh-title">Мой гараж (' + myCars.length + ' ТС)</div>' +
          '<button type="button" class="vl-veh-close" id="vl-veh-close-btn">Закрыть (ESC)</button>' +
        '</div>' +
        '<div class="vl-veh-list" style="grid-template-columns: 1fr;">' + listHtml + '</div>';

      document.getElementById('vl-veh-close-btn').onclick = () => this.closeModal();

      modal.querySelectorAll('[data-g-spawn]').forEach((btn) => {
        btn.onclick = () => {
          const uid = btn.dataset.gSpawn;
          const car = myCars.find((c) => c.uid === uid);
          if (!car) return;
          const existing = this.spawnedVehicles.find((sv) => sv.uid === uid);
          if (existing) {
            car.locked = existing.locked;
            car.color = existing.color;
            car.engineOn = false;
            this.despawnVehicleByUid(uid);
            if (window.VLChat) VLChat.addMessage('[Гараж] ' + car.name + ' [' + car.plate.fullText + '] убран в гараж.', '#94A3B8');
          } else {
            const pl = window.VLCore?.player || { x: 0, y: 0 };
            this.spawnVehicleInWorld(car, (pl.x || 0) + 75, Math.min(220, (pl.y || 0) + 60));
            if (window.VLChat) VLChat.addMessage('[Гараж] ' + car.name + ' [' + car.plate.fullText + '] доставлен рядом с вами.', '#38BDF8');
          }
          this.renderModal();
        };
      });

      modal.querySelectorAll('[data-g-lock]').forEach((btn) => {
        btn.onclick = () => {
          const uid = btn.dataset.gLock;
          const car = myCars.find((c) => c.uid === uid);
          if (!car) return;
          const spawned = this.spawnedVehicles.find((sv) => sv.uid === uid);
          const targetObj = spawned || car;
          targetObj.locked = !targetObj.locked;
          car.locked = targetObj.locked;

          if (targetObj.locked) {
            VLVehicleAudio.playLock();
            if (window.VLChat) VLChat.addMessage('* Денис Вишневский закрыл двери автомобиля ' + car.name + ' [' + car.plate.fullText + '].', '#E09EFF');
          } else {
            VLVehicleAudio.playUnlock();
            if (window.VLChat) VLChat.addMessage('* Денис Вишневский открыл двери автомобиля ' + car.name + ' [' + car.plate.fullText + '].', '#E09EFF');
          }
          this.renderModal();
        };
      });

      modal.querySelectorAll('[data-g-engine]').forEach((btn) => {
        btn.onclick = () => {
          const uid = btn.dataset.gEngine;
          const car = myCars.find((c) => c.uid === uid);
          if (!car) return;
          const spawned = this.spawnedVehicles.find((sv) => sv.uid === uid);
          const targetObj = spawned || car;
          targetObj.engineOn = !targetObj.engineOn;
          car.engineOn = targetObj.engineOn;

          if (targetObj.engineOn) {
            VLVehicleAudio.playEngineStart();
            if (window.VLChat) VLChat.addMessage('* Денис Вишневский завёл двигатель автомобиля ' + car.name + '.', '#58D68D');
          } else {
            VLVehicleAudio.playEngineStop();
            if (window.VLChat) VLChat.addMessage('* Денис Вишневский заглушил двигатель автомобиля ' + car.name + '.', '#94A3B8');
          }
          this.renderModal();
        };
      });

      modal.querySelectorAll('[data-g-sell]').forEach((btn) => {
        btn.onclick = () => {
          const car = myCars.find((c) => c.uid === btn.dataset.gSell);
          if (car) this.openSellDialog(car);
        };
      });
    },

    openSellDialog(car) {
      const sellModal = document.getElementById('vl-sell-modal');
      const card = document.getElementById('vl-sell-card');
      if (!sellModal || !card) return;

      const statePrice = Math.round(car.govPrice * 0.75);

      card.innerHTML =
        '<div style="font-size:14px; font-weight:900; color:#fff;">Продажа: ' + car.name + '</div>' +
        '<div>' + this.renderPlateHtml(car.plate) + '</div>' +
        '<div style="background:rgba(20,30,48,0.9); border:1px solid rgba(74,168,255,0.28); border-radius:10px; padding:10px;">' +
          '<div style="font-size:11px; font-weight:800; color:#93c5fd; margin-bottom:6px;">Вариант 1: Продать государству</div>' +
          '<button type="button" id="vl-sell-gov-btn" class="vl-veh-btn green">Продать государству за ' + statePrice.toLocaleString('ru-RU') + ' ₽</button>' +
        '</div>' +
        '<div style="background:rgba(20,30,48,0.9); border:1px solid rgba(74,168,255,0.28); border-radius:10px; padding:10px; display:flex; flex-direction:column; gap:6px;">' +
          '<div style="font-size:11px; font-weight:800; color:#93c5fd;">Вариант 2: Продать НПС (по ID, шанс 50/50)</div>' +
          '<div style="display:flex; gap:6px;">' +
            '<input type="number" id="vl-sell-npc-id" class="vl-veh-input" placeholder="ID НПС (напр. 100)" style="width:45%;" />' +
            '<input type="number" id="vl-sell-npc-price" class="vl-veh-input" value="' + car.govPrice + '" placeholder="Ваша цена ₽" style="width:55%;" />' +
          '</div>' +
          '<button type="button" id="vl-sell-npc-btn" class="vl-veh-btn">Предложить покупку НПС</button>' +
        '</div>' +
        '<button type="button" id="vl-sell-cancel" class="vl-veh-btn slate">Отмена</button>';

      sellModal.classList.add('open');
      document.getElementById('vl-sell-cancel').onclick = () => sellModal.classList.remove('open');

      document.getElementById('vl-sell-gov-btn').onclick = () => {
        const p = window.VLCore?.player;
        const ownerId = p && Number.isFinite(p.id) ? Number(p.id) : 1;
        this.garages[ownerId] = this.getOwnerGarage(ownerId).filter((c) => c.uid !== car.uid);
        this.despawnVehicleByUid(car.uid);

        if (p) p.cash = (p.cash || 0) + statePrice;
        sellModal.classList.remove('open');
        if (window.VLChat) VLChat.addMessage('[Гараж] Вы продали "' + car.name + '" государству за ' + statePrice.toLocaleString('ru-RU') + ' ₽.', '#4ADE80');
        this.renderModal();
      };

      document.getElementById('vl-sell-npc-btn').onclick = () => {
        const targetId = Number(document.getElementById('vl-sell-npc-id')?.value);
        const askPrice = Math.max(1000, Math.floor(Number(document.getElementById('vl-sell-npc-price')?.value) || car.govPrice));

        if (!targetId) {
          if (window.VLChat) VLChat.addMessage('[Система] Укажите корректный ID НПС.', '#EF4444');
          return;
        }

        const npc = (window.VLCharacters?.npcs || []).find((n) => Number(n.id) === targetId);
        if (!npc) {
          if (window.VLChat) VLChat.addMessage('[Система] НПС с ID ' + targetId + ' не найден на карте.', '#EF4444');
          return;
        }

        sellModal.classList.remove('open');
        const speaker = npc.isMasked ? 'Гражданин [' + npc.id + ']' : npc.name + ' [' + npc.id + ']';

        if (Math.random() < 0.5) {
          const p = window.VLCore?.player;
          const ownerId = p && Number.isFinite(p.id) ? Number(p.id) : 1;
          this.garages[ownerId] = this.getOwnerGarage(ownerId).filter((c) => c.uid !== car.uid);
          this.despawnVehicleByUid(car.uid);

          car.ownerId = npc.id;
          this.getOwnerGarage(npc.id).push(car);
          if (p) p.cash = (p.cash || 0) + askPrice;

          if (window.VLChat) {
            VLChat.addMessage(speaker + ' говорит: Отличная тачка, беру за ' + askPrice.toLocaleString('ru-RU') + ' ₽!', '#F8FAFC');
            VLChat.addMessage('[Гараж] Вы продали "' + car.name + '" [' + car.plate.fullText + '] гражданину ' + npc.name + ' за ' + askPrice.toLocaleString('ru-RU') + ' ₽.', '#4ADE80');
          }
          this.renderModal();
        } else if (window.VLChat) {
          VLChat.addMessage(speaker + ' говорит: Спасибо, но сейчас такая машина за ' + askPrice.toLocaleString('ru-RU') + ' ₽ мне не нужна.', '#F8FAFC');
        }
      };
    },

    registerCommands() {
      if (!window.VLCommands || typeof VLCommands.register !== 'function') {
        setTimeout(() => this.registerCommands(), 80);
        return;
      }

      VLCommands.register('/car', '', 'Открыть меню спавна автомобилей (красные номера)', () => {
        this.openCatalogModal('car');
      });

      VLCommands.register('/givecar', '', 'Открыть меню выдачи автомобиля в гараж по ID', () => {
        this.openCatalogModal('givecar');
      });

      VLCommands.register('/carcolor', '[цвет]', 'Перекрасить автомобиль (красный, черный, белый, синий и др.)', (args, chat) => {
        if (!args.length) {
          return chat.addMessage('[Система] Использование: /carcolor [цвет] (например: красный, черный, белый, синий, серый)', '#FBBF24');
        }
        const hex = resolveCarColor(args.join(' '));
        if (!hex) {
          return chat.addMessage('[Система] Неизвестный цвет "' + args.join(' ') + '". Попробуйте: красный, черный, белый, синий, зеленый, желтый, серый.', '#EF4444');
        }

        const p = window.VLCore?.player;
        const targetVeh = this.currentVehicle || (p ? this.findNearestVehicle(p.x, p.y, 110) : null);
        if (!targetVeh) {
          return chat.addMessage('[Система] Вы должны находиться в автомобиле или рядом с ним.', '#EF4444');
        }

        targetVeh.color = hex;
        const garageCar = this.getOwnerGarage(1).find((c) => c.uid === targetVeh.uid);
        if (garageCar) garageCar.color = hex;

        chat.addMessage('[Система] Цвет автомобиля "' + targetVeh.name + '" успешно изменён на ' + args.join(' ') + '.', '#34D399');
      });

      VLCommands.register('/delcar', '[номер авто]', 'Удалить автомобиль с карты по госномеру', (args, chat) => {
        if (!args.length) return chat.addMessage('[Система] Использование: /delcar [номер авто]', '#FBBF24');
        const query = args.join(' ');
        const removed = this.deleteCarByPlate(query);
        if (removed) chat.addMessage('[Система] Автомобиль "' + removed.name + '" [' + removed.plate.fullText + '] удалён с карты.', '#F87171');
        else chat.addMessage('[Система] Автомобиль с номером "' + query + '" не найден.', '#EF4444');
      });

      VLCommands.register('/respcar', '', 'Зареспавнить весь транспорт на сервере', (args, chat) => {
        const total = this.respawnAllVehicles();
        chat.addMessage('[Система] Весь транспорт на сервере зареспавнен (машин: ' + total + ').', '#38BDF8');
      });
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('ui:open_garage', () => this.openGarageModal());
        VLBus.on('render:frame', () => this.updateStationarySeatLock());

        VLBus.on('world:click', ({ worldX, worldY }) => {
          if (!this.pendingSpawnModel) return;
          const model = this.pendingSpawnModel;
          this.cancelSpawnPlacement();

          const redPlate = generateLicensePlate('red');
          const spawned = this.spawnVehicleInWorld(
            {
              modelId: model.id,
              name: model.name,
              category: model.category,
              plateType: 'red',
              plate: redPlate,
              govPrice: model.govPrice,
              color: model.defaultColor,
              locked: false,
              engineOn: false,
            },
            worldX,
            worldY
          );

          if (spawned && window.VLChat) {
            VLChat.addMessage('[Система] Автомобиль "' + spawned.name + '" заспавнен (Номер: ' + spawned.plate.fullText + ').', '#4ADE80');
          }
        });
      }

      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        if (e.code === 'Escape') {
          if (this.seatMenuVehicle) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeSeatMenu();
          } else if (this.modalMode) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeModal();
          } else if (this.pendingSpawnModel) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.cancelSpawnPlacement();
          }
          return;
        }

        if (e.code === 'KeyF') {
          if (this.seatMenuVehicle) {
            e.preventDefault();
            this.closeSeatMenu();
            return;
          }
          if (this.currentVehicle) {
            e.preventDefault();
            this.exitCurrentVehicle();
            return;
          }
          const p = window.VLCore?.player;
          if (p) {
            const nearVeh = this.findNearestVehicle(p.x, p.y, 82);
            if (nearVeh) {
              e.preventDefault();
              this.openSeatMenu(nearVeh);
            }
          }
          return;
        }

        if (this.currentVehicle && e.code === 'KeyE' && this.currentSeatIndex === 0) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const v = this.currentVehicle;
          v.engineOn = !v.engineOn;
          if (v.engineOn) {
            VLVehicleAudio.playEngineStart();
            if (window.VLChat) VLChat.addMessage('* Вы завели двигатель автомобиля ' + v.name + '.', '#58D68D');
          } else {
            VLVehicleAudio.playEngineStop();
            if (window.VLChat) VLChat.addMessage('* Вы заглушили двигатель автомобиля ' + v.name + '.', '#94A3B8');
          }
        } else if (this.currentVehicle && e.code === 'KeyL') {
          e.preventDefault();
          const v = this.currentVehicle;
          v.locked = !v.locked;
          if (v.locked) {
            VLVehicleAudio.playLock();
            if (window.VLChat) VLChat.addMessage('* Вы закрыли двери автомобиля ' + v.name + '.', '#E09EFF');
          } else {
            VLVehicleAudio.playUnlock();
            if (window.VLChat) VLChat.addMessage('* Вы открыли двери автомобиля ' + v.name + '.', '#E09EFF');
          }
        }
      }, true);
    },
  };

  window.VLVehicleAudio = VLVehicleAudio;
  window.VLVehicleManager = VLVehicleManager;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLVehicleManager.init());
  } else {
    VLVehicleManager.init();
  }
})();
