(function () {
  'use strict';

  function injectCarDrivingStyles() {
    const old = document.getElementById('vl-car-driving-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-car-driving-styles';
    style.textContent = `
      /* АНАЛОГОВЫЙ ПРИБОРНЫЙ ЩИТОК СПРАВА СНИЗУ (КАК НА ФОТО) */
      .vl-dash-cluster {
        position: fixed;
        right: 18px;
        bottom: 16px;
        z-index: 28;
        display: none;
        align-items: flex-end;
        gap: 10px;
        pointer-events: none;
        user-select: none;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-dash-cluster.visible { display: flex; }

      .vl-dash-left-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }

      .vl-dash-telltales {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 4px 10px;
        background: rgba(10, 14, 22, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 999px;
      }

      .vl-tt-item {
        font-size: 9.5px;
        font-weight: 900;
        letter-spacing: 0.4px;
        color: #475569;
        transition: color 0.14s ease, text-shadow 0.14s ease;
      }
      .vl-tt-item.green { color: #22c55e; text-shadow: 0 0 8px rgba(34, 197, 94, 0.75); }
      .vl-tt-item.red { color: #ef4444; text-shadow: 0 0 8px rgba(239, 68, 68, 0.8); }
      .vl-tt-item.yellow { color: #facc15; text-shadow: 0 0 8px rgba(250, 204, 21, 0.8); }
      .vl-tt-item.blue { color: #38bdf8; text-shadow: 0 0 8px rgba(56, 189, 248, 0.85); }

      .vl-mini-gauges {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .vl-gauge-circle {
        position: relative;
        width: 76px;
        height: 76px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 45%, #1e2430 0%, #0b0e14 82%, #05070a 100%);
        border: 2.5px solid #475569;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.88), inset 0 0 12px rgba(0, 0, 0, 0.9);
      }

      .vl-speedo-circle {
        position: relative;
        width: 146px;
        height: 146px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 45%, #1d2432 0%, #0b0e14 80%, #05070a 100%);
        border: 3.5px solid #64748b;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.92), inset 0 0 18px rgba(0, 0, 0, 0.95);
      }

      /* БОРТОВОЙ КОМПЬЮТЕР АВТОМОБИЛЯ (КЛАВИША Ш — КАК НА ФОТО) */
      .vl-carmenu-overlay {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.72);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 60;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-carmenu-overlay.open { display: flex; }

      .vl-carmenu-window {
        width: min(690px, 95vw);
        background: #1a2230;
        border: 2px solid #94a3b8;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 26px 70px rgba(0, 0, 0, 0.94);
        display: flex;
        flex-direction: column;
      }

      .vl-cm-topbar {
        background: linear-gradient(180deg, #dce6f2 0%, #c5d4e6 100%);
        padding: 10px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid #94a3b8;
      }
      .vl-cm-topbar-title {
        font-size: 13px;
        font-weight: 900;
        color: #0f172a;
        letter-spacing: 0.4px;
        text-transform: uppercase;
      }
      .vl-cm-esc-btn {
        background: #1e242e;
        border: 1px solid #475569;
        color: #f87171;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 900;
        padding: 5px 11px;
        border-radius: 6px;
        cursor: pointer;
      }
      .vl-cm-esc-btn:hover { background: #dc2626; color: #fff; }

      .vl-cm-body {
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        background: radial-gradient(circle at 50% 0%, #202a3b 0%, #121722 100%);
        color: #f8fafc;
      }

      /* Блок MP3-плеера */
      .vl-mp3-panel {
        background: #0d121c;
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 10px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .vl-mp3-track-bar {
        width: 100%;
        height: 5px;
        background: #273142;
        border-radius: 999px;
        position: relative;
      }
      .vl-mp3-track-fill {
        height: 100%;
        width: 12%;
        background: #38bdf8;
        border-radius: 999px;
      }
      .vl-mp3-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }
      .vl-mp3-step {
        width: 38px;
        height: 34px;
        border-radius: 7px;
        background: #283244;
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #e2e8f0;
        font-size: 12px;
        font-weight: 900;
        cursor: pointer;
      }
      .vl-mp3-play {
        padding: 0 22px;
        height: 34px;
        border-radius: 7px;
        background: linear-gradient(180deg, #0ea5e9 0%, #0284c7 100%);
        border: 1px solid #7dd3fc;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 12px;
        font-weight: 900;
        cursor: pointer;
      }

      /* Дефлекторы и аварийка посередине */
      .vl-vents-row {
        display: grid;
        grid-template-columns: 1fr 44px 1fr;
        align-items: center;
        gap: 10px;
      }
      .vl-vent-grille {
        height: 22px;
        border-radius: 6px;
        background: repeating-linear-gradient(180deg, #0b0f17 0px, #0b0f17 3px, #2b3545 3px, #2b3545 5px);
        border: 1px solid rgba(255, 255, 255, 0.12);
      }
      .vl-hazard-btn {
        height: 28px;
        border-radius: 6px;
        background: #2b1418;
        border: 1.5px solid #ef4444;
        color: #ef4444;
        font-size: 13px;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .vl-hazard-btn.active {
        background: #dc2626;
        color: #ffffff;
        box-shadow: 0 0 12px rgba(239, 68, 68, 0.8);
      }

      /* Блок Климат-контроля с 2 неоновыми крутилками */
      .vl-climate-panel {
        background: #0d121c;
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 10px;
        padding: 12px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .vl-neon-dial {
        width: 76px;
        height: 76px;
        border-radius: 50%;
        background: conic-gradient(from 210deg, #06b6d4 0deg, #3b82f6 90deg, #f59e0b 190deg, #ef4444 270deg, #1e293b 270deg);
        padding: 5px;
        cursor: ns-resize;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.85);
        flex-shrink: 0;
      }
      .vl-neon-dial-inner {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #1e293b, #090d16);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }

      /* Сетка кнопок управления внизу */
      .vl-cm-btns-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      @media (max-width: 620px) {
        .vl-cm-btns-grid { grid-template-columns: repeat(2, 1fr); }
      }
      .vl-cm-tile-btn {
        background: #1b2434;
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 8px;
        padding: 10px 8px;
        color: #f1f5f9;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        text-align: center;
        transition: all 0.12s ease;
      }
      .vl-cm-tile-btn:hover { background: #263349; border-color: #60a5fa; }
      .vl-cm-tile-btn.on {
        background: rgba(37, 99, 235, 0.35);
        border-color: #38bdf8;
        color: #ffffff;
      }
      .vl-cm-tile-btn.warn {
        background: rgba(220, 38, 38, 0.32);
        border-color: #f87171;
        color: #fecaca;
      }

      /* Бардачок */
      .vl-glovebox-overlay {
        position: fixed;
        inset: 0;
        background: rgba(4, 7, 15, 0.85);
        backdrop-filter: blur(7px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 66;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-glovebox-overlay.open { display: flex; }
      .vl-gb-wrap {
        width: min(860px, 95vw);
        background: #111624;
        border: 1.5px solid rgba(74, 168, 255, 0.45);
        border-radius: 14px;
        padding: 16px 18px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        color: #f8fafc;
      }
      .vl-gb-cols {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }
      .vl-gb-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
        min-height: 220px;
        max-height: 280px;
        overflow-y: auto;
        background: rgba(8, 12, 20, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 10px;
        padding: 8px;
      }
      .vl-gb-slot {
        aspect-ratio: 1 / 1;
        background: rgba(24, 32, 50, 0.88);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;
        padding: 4px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        cursor: pointer;
        font-size: 9.5px;
        font-weight: 700;
        color: #e2e8f0;
        position: relative;
      }
      .vl-gb-slot:hover {
        border-color: #38bdf8;
        background: rgba(37, 99, 235, 0.25);
      }
    `;
    document.head.appendChild(style);
  }

  function playDialClickSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(980, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.024);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.024);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.028);
    } catch (e) {}
  }

  // Плавные, сбалансированные настройки разгона и торможения
  const MODEL_HANDLING = {
    aurus_senat: { maxSpeed: 540, accel: 175, brake: 310, laneSpeed: 145, fuelRate: 0.012 },
    maybach_s680: { maxSpeed: 580, accel: 205, brake: 340, laneSpeed: 160, fuelRate: 0.011 },
    bmw_8gc: { maxSpeed: 620, accel: 235, brake: 365, laneSpeed: 175, fuelRate: 0.012 },
    escalade_v: { maxSpeed: 550, accel: 185, brake: 315, laneSpeed: 150, fuelRate: 0.014 },
    lc300: { maxSpeed: 515, accel: 165, brake: 295, laneSpeed: 145, fuelRate: 0.013 },
    mercedes_g63: { maxSpeed: 560, accel: 195, brake: 325, laneSpeed: 155, fuelRate: 0.014 },
    bmw_x5: { maxSpeed: 575, accel: 205, brake: 335, laneSpeed: 165, fuelRate: 0.011 },
    default: { maxSpeed: 530, accel: 180, brake: 310, laneSpeed: 150, fuelRate: 0.011 },
  };

  const CAR_AUDIO_TRACKS = [
    { file: 'sounds/track1.mp3', title: 'Трек 1 • Владивосток Ночь' },
    { file: 'sounds/track2.mp3', title: 'Трек 2 • Приморский Проспект' },
    { file: 'sounds/track3.mp3', title: 'Трек 3 • Золотой Мост' },
    { file: 'sounds/kuranti.mp3', title: 'Трек 4 • Бой Курантов' },
  ];

  const VLCarDriving = {
    keys: {},
    hazardOn: false,
    carMenuOpen: false,
    gloveboxOpen: false,
    hornAudio: null,
    mp3Audio: null,
    mp3TrackIdx: 0,
    mp3Playing: false,
    exhaustParticles: [],
    driftParticles: [],
    exhaustTimer: 0,
    collisionCooldown: 0,
    noEngineWarnCooldown: 0,

    init() {
      injectCarDrivingStyles();
      this.preloadHorn();
      this.createDOM();
      this.bindInputs();
      this.hookPhysicsParticlesAndCollisions();
      this.registerCommands();
    },

    preloadHorn() {
      const a = new Audio();
      a.preload = 'auto';
      a.src = 'sounds/horn.mp3';
      a.load();
      this.hornAudio = a;
    },

    createDOM() {
      if (!document.getElementById('vl-dash-cluster')) {
        const cluster = document.createElement('div');
        cluster.className = 'vl-dash-cluster';
        cluster.id = 'vl-dash-cluster';
        cluster.innerHTML =
          '<div class="vl-dash-left-col">' +
            '<div class="vl-dash-telltales">' +
              '<span class="vl-tt-item green" id="vl-tt-door">ДВР</span>' +
              '<span class="vl-tt-item" id="vl-tt-eng">ДВГ</span>' +
              '<span class="vl-tt-item" id="vl-tt-light">ФАР</span>' +
              '<span class="vl-tt-item" id="vl-tt-check">CHECK</span>' +
              '<span class="vl-tt-item" id="vl-tt-nitro" style="display:none;">НИТРО</span>' +
            '</div>' +
            '<div class="vl-mini-gauges">' +
              '<canvas class="vl-gauge-circle" id="vl-cv-fuel" width="152" height="152"></canvas>' +
              '<canvas class="vl-gauge-circle" id="vl-cv-hp" width="152" height="152"></canvas>' +
            '</div>' +
          '</div>' +
          '<canvas class="vl-speedo-circle" id="vl-cv-speed" width="292" height="292"></canvas>';
        document.body.appendChild(cluster);
      }

      if (!document.getElementById('vl-carmenu-overlay')) {
        const cm = document.createElement('div');
        cm.className = 'vl-carmenu-overlay';
        cm.id = 'vl-carmenu-overlay';
        cm.innerHTML = '<div class="vl-carmenu-window" id="vl-carmenu-window"></div>';
        document.body.appendChild(cm);
        cm.addEventListener('mousedown', (e) => {
          if (e.target === cm) this.closeCarMenu();
        });
      }

      if (!document.getElementById('vl-glovebox-overlay')) {
        const gb = document.createElement('div');
        gb.className = 'vl-glovebox-overlay';
        gb.id = 'vl-glovebox-overlay';
        gb.innerHTML = '<div class="vl-gb-wrap" id="vl-gb-wrap"></div>';
        document.body.appendChild(gb);
        gb.addEventListener('mousedown', (e) => {
          if (e.target === gb) this.closeGlovebox();
        });
      }
    },

    ensureCarProps(veh) {
      if (!veh) return;
      if (!Number.isFinite(veh.fuel)) veh.fuel = 100;
      if (!Number.isFinite(veh.health)) veh.health = 1000;
      if (!Number.isFinite(veh.odometer)) veh.odometer = 0;
      if (!Number.isFinite(veh.lightMode)) veh.lightMode = veh.engineOn ? 1 : 0;
      if (typeof veh.handbrakeLocked !== 'boolean') veh.handbrakeLocked = false;
      if (typeof veh.windowOpen !== 'boolean') veh.windowOpen = false;
      if (typeof veh.acOn !== 'boolean') veh.acOn = false;
      if (!Number.isFinite(veh.acTemp)) veh.acTemp = 21;
      if (!Number.isFinite(veh.fanSpeed)) veh.fanSpeed = 2;
      if (!Number.isFinite(veh.cabinTemp)) veh.cabinTemp = 20.0;
      if (!Array.isArray(veh.glovebox)) veh.glovebox = [];
      if (!Array.isArray(veh.scratches)) veh.scratches = [];
      if (typeof veh.hasNitro !== 'boolean') veh.hasNitro = false;
      if (!Number.isFinite(veh.nitroCharge)) veh.nitroCharge = 100;
      if (typeof veh.hasHydraulics !== 'boolean') veh.hasHydraulics = false;
      if (typeof veh.hasAirSuspension !== 'boolean') veh.hasAirSuspension = false;
      if (!Number.isFinite(veh.suspensionOffset)) veh.suspensionOffset = 0;
      if (typeof veh.hasSubwoofer !== 'boolean') veh.hasSubwoofer = false;
      if (typeof veh.subwooferOn !== 'boolean') veh.subwooferOn = false;
      if (typeof veh.hasNeon !== 'boolean') veh.hasNeon = false;
      if (typeof veh.neonOn !== 'boolean') veh.neonOn = false;
      if (!veh.neonColor) veh.neonColor = '#38bdf8';
    },

    bindInputs() {
      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        this.keys[e.code] = true;

        if (e.code === 'Escape') {
          if (this.gloveboxOpen) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeGlovebox();
            return;
          }
          if (this.carMenuOpen) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeCarMenu();
            return;
          }
        }

        const vm = window.VLVehicleManager;
        if (!vm || !vm.currentVehicle) return;
        const veh = vm.currentVehicle;
        this.ensureCarProps(veh);

        const k = (e.key || '').toLowerCase();

        // Клавиша Ш (KeyI) — открыть/закрыть бортовой компьютер
        if (e.code === 'KeyI' || k === 'ш') {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (this.carMenuOpen) this.closeCarMenu();
          else this.openCarMenu();
          return;
        }

        if (vm.currentSeatIndex !== 0) return;

        // Клавиша Р (KeyH) — мгновенный гудок sounds/horn.mp3 без задержки
        if ((e.code === 'KeyH' || k === 'р') && !e.repeat) {
          e.preventDefault();
          if (!this.hornAudio) this.preloadHorn();
          this.hornAudio.pause();
          this.hornAudio.currentTime = 0;
          this.hornAudio.volume = 0.9;
          this.hornAudio.play().catch(() => {});
        }

        // Клавиша X (KeyX) — аварийка
        if ((e.code === 'KeyX' || k === 'ч') && !e.repeat) {
          e.preventDefault();
          this.hazardOn = !this.hazardOn;
          if (window.VLChat) {
            VLChat.addMessage('* Вы ' + (this.hazardOn ? 'включили' : 'выключили') + ' аварийную сигнализацию.', '#FBBF24');
          }
        }
      }, true);

      window.addEventListener('keyup', (e) => {
        this.keys[e.code] = false;
      }, true);

      window.addEventListener('blur', () => {
        this.keys = {};
      });
    },

    // Ц / Ы — Верх / Вниз по полосам; Ф / В — Влево / Вправо по дороге!
    getDrivingAxes() {
      let moveX = 0;
      let moveY = 0;

      if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveX -= 1;  // Ф — влево
      if (this.keys['KeyD'] || this.keys['ArrowRight']) moveX += 1; // В — вправо
      if (this.keys['KeyW'] || this.keys['ArrowUp']) moveY -= 1;    // Ц — вверх
      if (this.keys['KeyS'] || this.keys['ArrowDown']) moveY += 1;  // Ы — вниз

      if (window.VLInput?.joyVec) {
        const jx = Number(VLInput.joyVec.x) || 0;
        const jy = Number(VLInput.joyVec.y) || 0;
        if (Math.abs(jx) > 0.15) moveX = jx;
        if (Math.abs(jy) > 0.15) moveY = jy;
      }

      const spaceBrake = Boolean(this.keys['Space']);
      const nitroActive = Boolean(this.keys['ShiftLeft'] || this.keys['ShiftRight']);
      return { moveX, moveY, spaceBrake, nitroActive };
    },
    // Универсальный поиск всех машин трафика и препятствий на любой локации
    discoverTrafficCars() {
      const found = new Set();
      const myUid = window.VLVehicleManager?.currentVehicle?.uid;
      const spawnedUids = new Set((window.VLVehicleManager?.spawnedVehicles || []).map((v) => v.uid));

      const collect = (arr) => {
        if (!Array.isArray(arr)) return;
        for (let i = 0; i < arr.length; i++) {
          const item = arr[i];
          if (!item || typeof item !== 'object') continue;
          if (item.uid && (item.uid === myUid || spawnedUids.has(item.uid))) continue;
          const t = String(item.type || item.kind || '').toLowerCase();
          if (
            item.isTraffic ||
            t.includes('traffic') ||
            t === 'car' ||
            t === 'vehicle' ||
            (Number.isFinite(item.vx) && Math.abs(item.vx) > 5 && Number.isFinite(item.x) && Number.isFinite(item.y))
          ) {
            found.add(item);
          }
        }
      };

      collect(window.VLTraffic?.vehicles);
      collect(window.VLTraffic?.cars);
      collect(window.VLTownTraffic?.vehicles);
      collect(window.VLTownTraffic?.cars);
      collect(window.VLCars?.vehicles);
      collect(window.VLCars?.list);
      collect(window.VLDepthWorld?.objects);
      collect(window.VLCore?._activeScene?.vehicles);
      collect(window.VLCore?._activeScene?.traffic);

      return Array.from(found);
    },

    checkCollisionAndDamage(veh, nextX, nextY, impactSpeed) {
      const minX = Number.isFinite(window.VLWorld?.minX) ? VLWorld.minX + 60 : -5900;
      const maxX = Number.isFinite(window.VLWorld?.maxX) ? VLWorld.maxX - 60 : 5900;
      const halfW = (veh.width || 145) * 0.44;
      const halfH = 19;

      let hit = false;

      // 1. Границы карты и бордюры зданий (сверху тротуар со зданиями от -210 и выше)
      if (nextX - halfW < minX || nextX + halfW > maxX || nextY - halfH < -208 || nextY + halfH > 238) {
        hit = true;
      }

      // 2. Столкновение со статичными объектами/зданиями из VLDepthWorld
      if (!hit && Array.isArray(window.VLDepthWorld?.objects)) {
        const objs = VLDepthWorld.objects;
        for (let i = 0; i < objs.length; i++) {
          const o = objs[i];
          if (!o || o.id === veh.uid || !o.solid) continue;
          const t = String(o.type || '').toLowerCase();
          if (t === 'car' || t.includes('traffic')) continue;
          const c = o.collider || { offsetX: 0, offsetY: 0, halfW: (o.width || 40) * 0.4, halfH: (o.height || 30) * 0.3 };
          const ox = (o.x || 0) + (c.offsetX || 0);
          const oy = (o.y || 0) + (c.offsetY || 0);
          if (Math.abs(ox - nextX) < halfW + (c.halfW || 20) && Math.abs(oy - nextY) < halfH + (c.halfH || 15)) {
            hit = true;
            break;
          }
        }
      }

      // 3. Столкновение с припаркованными машинами VLVehicleManager
      if (!hit && Array.isArray(window.VLVehicleManager?.spawnedVehicles)) {
        const others = VLVehicleManager.spawnedVehicles;
        for (let i = 0; i < others.length; i++) {
          const o = others[i];
          if (!o || o.uid === veh.uid) continue;
          const oHalfW = (o.width || 145) * 0.44;
          if (Math.abs(o.x - nextX) < halfW + oHalfW && Math.abs(o.y - nextY) < 26) {
            hit = true;
            break;
          }
        }
      }

      // 4. Столкновение с машинами трафика
      if (!hit) {
        const traffic = this.discoverTrafficCars();
        for (let i = 0; i < traffic.length; i++) {
          const tc = traffic[i];
          const tcHalfW = (tc.width || 135) * 0.43;
          if (Math.abs((tc.x || 0) - nextX) < halfW + tcHalfW && Math.abs((tc.y || 0) - nextY) < 25) {
            hit = true;
            break;
          }
        }
      }

      if (hit && impactSpeed > 75 && this.collisionCooldown <= 0) {
        this.collisionCooldown = 0.55;
        const dmg = Math.min(280, Math.round((impactSpeed - 65) * 0.42));
        if (dmg > 0) {
          veh.health = Math.max(0, (Number(veh.health) || 1000) - dmg);
          // Добавляем видимую металлическую царапину на кузов авто
          if (!Array.isArray(veh.scratches)) veh.scratches = [];
          if (veh.scratches.length < 18) {
            veh.scratches.push({
              x: (Math.random() - 0.5) * ((veh.width || 140) * 0.72),
              y: -8 - Math.random() * 14,
              len: 8 + Math.random() * 14,
              ang: (Math.random() - 0.5) * 0.45,
            });
          }
          if (veh.health <= 100 && veh.engineOn) {
            veh.engineOn = false;
            if (window.VLChat) {
              VLChat.addMessage('[Транспорт] Автомобиль критически повреждён (≤10%)! Двигатель заглох, требуется ремонт.', '#EF4444');
            }
          }
        }
      }

      return !hit;
    },

    hookPhysicsParticlesAndCollisions() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 50);
          return;
        }
        if (this._physicsBound) return;
        this._physicsBound = true;

        VLBus.on('render:frame', ({ dt }) => {
          const step = Math.min(0.05, dt || 0.016);
          if (this.noEngineWarnCooldown > 0) this.noEngineWarnCooldown = Math.max(0, this.noEngineWarnCooldown - step);
          if (this.collisionCooldown > 0) this.collisionCooldown = Math.max(0, this.collisionCooldown - step);

          // Обновляем частицы дыма выхлопа и дыма/искр ручного тормоза
          for (let i = this.exhaustParticles.length - 1; i >= 0; i--) {
            const pt = this.exhaustParticles[i];
            pt.x += pt.vx * step;
            pt.y += pt.vy * step;
            pt.r += step * 5.5;
            pt.alpha -= step * 0.65;
            if (pt.alpha <= 0) this.exhaustParticles.splice(i, 1);
          }
          for (let i = this.driftParticles.length - 1; i >= 0; i--) {
            const pt = this.driftParticles[i];
            pt.x += pt.vx * step;
            pt.y += pt.vy * step;
            if (pt.kind === 'spark') pt.vy += 190 * step;
            else pt.r += step * 8;
            pt.alpha -= step * (pt.kind === 'spark' ? 2.4 : 1.1);
            if (pt.alpha <= 0) this.driftParticles.splice(i, 1);
          }

          const vm = window.VLVehicleManager;
          const p = window.VLCore?.player;
          if (!vm) return;

          // Дым из выхлопной трубы у всех заведённых машин на карте
          this.exhaustTimer += step;
          if (this.exhaustTimer >= 0.11) {
            this.exhaustTimer = 0;
            vm.spawnedVehicles.forEach((v) => {
              if (!v || !v.engineOn) return;
              const dirSign = v.dir === 'left' ? -1 : 1;
              const tailX = v.x - dirSign * ((v.width || 145) * 0.48);
              this.exhaustParticles.push({
                x: tailX,
                y: v.y - 3,
                vx: -dirSign * (18 + Math.random() * 14),
                vy: -8 - Math.random() * 8,
                r: 2.5 + Math.random() * 1.5,
                alpha: 0.42,
              });
            });
          }

          const veh = vm.currentVehicle;
          const cluster = document.getElementById('vl-dash-cluster');

          if (!veh || !p) {
            cluster?.classList.remove('visible');
            return;
          }

          this.ensureCarProps(veh);
          cluster?.classList.add('visible');

          // Влияние открытого окна и климата на температуру салона и тела
          const season = window.VLTime?.getState ? VLTime.getState().season : 'winter';
          const outsideTemp = season === 'summer' ? 28.5 : (season === 'winter' ? -13.5 : 14.5);
          veh.outsideTemp = outsideTemp;
          let targetCabin = veh.acOn ? veh.acTemp : 20.0;
          if (veh.windowOpen) targetCabin = outsideTemp;
          veh.cabinTemp += (targetCabin - veh.cabinTemp) * Math.min(1, step * 0.65);

          if (Number.isFinite(p.bodyTemp)) {
            if (veh.windowOpen && season === 'winter') {
              p.bodyTemp = Math.max(34.2, p.bodyTemp - step * 0.08);
            } else if (veh.windowOpen && season === 'summer') {
              p.bodyTemp = Math.max(36.4, p.bodyTemp - step * 0.03);
            } else {
              p.bodyTemp += (36.6 - p.bodyTemp) * Math.min(1, step * 0.15);
            }
          }

          if (!Number.isFinite(veh.vx)) veh.vx = 0;
          if (!Number.isFinite(veh.vy)) veh.vy = 0;

          const spec = MODEL_HANDLING[veh.modelId] || MODEL_HANDLING.default;
          const isDriver = vm.currentSeatIndex === 0;
          const { moveX, moveY, spaceBrake, nitroActive } = isDriver
            ? this.getDrivingAxes()
            : { moveX: 0, moveY: 0, spaceBrake: false, nitroActive: false };

          const hpPct = ((Number(veh.health) || 1000) / 1000) * 100;
          const wantsDrive = moveX !== 0 || moveY !== 0;

          if (isDriver && wantsDrive && hpPct <= 10) {
            veh.engineOn = false;
            if (this.noEngineWarnCooldown <= 0) {
              this.noEngineWarnCooldown = 2.5;
              if (window.VLChat) VLChat.addMessage('[Транспорт] Автомобиль неисправен (≤10%) и не может ехать!', '#EF4444');
            }
          } else if (isDriver && wantsDrive && !veh.engineOn) {
            if (this.noEngineWarnCooldown <= 0) {
              this.noEngineWarnCooldown = 2.5;
              if (window.VLChat) VLChat.addMessage('[Транспорт] Двигатель заглушен! Нажмите [E] или откройте меню [Ш].', '#FBBF24');
            }
          }

          // Нитро на Shift
          let usingNitro = false;
          if (isDriver && veh.engineOn && veh.hasNitro && nitroActive && veh.nitroCharge > 1 && moveX !== 0 && !veh.handbrakeLocked) {
            usingNitro = true;
            veh.nitroCharge = Math.max(0, veh.nitroCharge - step * 26);
          } else if (veh.hasNitro) {
            veh.nitroCharge = Math.min(100, veh.nitroCharge + step * 7);
          }
          veh.usingNitro = usingNitro;

          const maxSpd = usingNitro ? spec.maxSpeed * 1.35 : spec.maxSpeed;
          const acc = usingNitro ? spec.accel * 1.55 : spec.accel;
          const isBrakingNow = spaceBrake || veh.handbrakeLocked;

          if (isDriver && veh.engineOn && veh.fuel > 0 && hpPct > 10 && !veh.handbrakeLocked) {
            if (spaceBrake) {
              veh.braking = true;
              veh.vx *= Math.pow(0.04, step);
              veh.vy *= Math.pow(0.04, step);
              // Частицы дыма и оранжевых искр при торможении на пробел
              if (Math.abs(veh.vx) > 65) {
                const dirSign = veh.dir === 'left' ? -1 : 1;
                const rearWheelX = veh.x - dirSign * 44;
                this.driftParticles.push({
                  kind: 'smoke',
                  x: rearWheelX + (Math.random() - 0.5) * 8,
                  y: veh.y + 8,
                  vx: -dirSign * (20 + Math.random() * 20),
                  vy: -12 - Math.random() * 14,
                  r: 4 + Math.random() * 3,
                  alpha: 0.58,
                });
                if (Math.random() < 0.7) {
                  this.driftParticles.push({
                    kind: 'spark',
                    x: rearWheelX,
                    y: veh.y + 10,
                    vx: -dirSign * (70 + Math.random() * 85),
                    vy: -45 - Math.random() * 55,
                    r: 1.8,
                    alpha: 1.0,
                  });
                }
              }
            } else {
              // Ф / В — плавный разгон влево / вправо и торможение при смене направления
              if (moveX < 0) {
                if (veh.vx > 35) {
                  veh.braking = true;
                  veh.vx -= spec.brake * step;
                } else {
                  veh.braking = false;
                  veh.dir = 'left';
                  veh.vx = Math.max(-maxSpd, veh.vx - acc * step);
                }
              } else if (moveX > 0) {
                if (veh.vx < -35) {
                  veh.braking = true;
                  veh.vx += spec.brake * step;
                } else {
                  veh.braking = false;
                  veh.dir = 'right';
                  veh.vx = Math.min(maxSpd, veh.vx + acc * step);
                }
              } else {
                veh.braking = false;
                veh.vx *= Math.pow(0.32, step);
                if (Math.abs(veh.vx) < 2) veh.vx = 0;
              }

              // Ц / Ы — плавное перестроение вверх / вниз по полосам дороги
              if (moveY !== 0 && Math.abs(veh.vx) > 12) {
                const targetVy = moveY * spec.laneSpeed;
                veh.vy += (targetVy - veh.vy) * Math.min(1, step * 5.5);
              } else {
                veh.vy *= Math.pow(0.06, step);
                if (Math.abs(veh.vy) < 1) veh.vy = 0;
              }
            }

            const speedNorm = Math.abs(veh.vx) / spec.maxSpeed;
            veh.fuel = Math.max(0, veh.fuel - (0.002 + speedNorm * spec.fuelRate) * step);
            if (veh.fuel <= 0) veh.engineOn = false;
          } else {
            veh.braking = isBrakingNow;
            veh.vx *= Math.pow(isBrakingNow ? 0.03 : 0.14, step);
            veh.vy *= Math.pow(0.05, step);
            if (Math.abs(veh.vx) < 2) veh.vx = 0;
            if (Math.abs(veh.vy) < 1) veh.vy = 0;
          }

          // Применение движения с жёсткой проверкой коллизий по осям X и Y
          const totalSpd = Math.hypot(veh.vx, veh.vy);
          const nextX = veh.x + veh.vx * step;
          if (this.checkCollisionAndDamage(veh, nextX, veh.y, totalSpd)) {
            veh.x = nextX;
          } else {
            veh.vx = -veh.vx * 0.18;
          }

          const nextY = veh.y + veh.vy * step;
          if (this.checkCollisionAndDamage(veh, veh.x, nextY, totalSpd)) {
            veh.y = nextY;
          } else {
            veh.vy = 0;
          }

          veh.odometer += (Math.abs(veh.vx) * step) / 180;

          const depthObj = window.VLDepthWorld?.getObjectById?.(veh.uid);
          if (depthObj) {
            depthObj.x = veh.x;
            depthObj.y = veh.y;
          }
          p.x = veh.x;
          p.y = veh.y;

          this.renderAnalogGauges(veh, spec);
        });

        // Отрисовка частиц выхлопа, дыма/искр ручника, царапин на кузовах и света фар
        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY, anchorScreenY }) => {
          if (!ctx) return;
          const vm = window.VLVehicleManager;
          const p = window.VLCore?.player;
          if (!vm) return;

          const cx = Number.isFinite(camX) ? camX : (p?.x || 0);
          const cy = Number.isFinite(camY) ? camY : (p?.y || 0);
          const aY = Number.isFinite(anchorScreenY) ? anchorScreenY : Math.round(height * 0.56);
          const st = window.VLTime?.getState ? VLTime.getState() : null;
          const isNight = Boolean(st?.isNight);
          const blink = Math.floor(performance.now() / 360) % 2 === 0;

          // 1. Частицы выхлопного дыма и дыма от шин
          ctx.save();
          this.exhaustParticles.forEach((pt) => {
            const sx = Math.round(width * 0.5 + (pt.x - cx));
            const sy = Math.round(aY + (pt.y - cy));
            ctx.fillStyle = 'rgba(203, 213, 225, ' + Math.max(0, pt.alpha).toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(sx, sy, pt.r, 0, Math.PI * 2);
            ctx.fill();
          });

          this.driftParticles.forEach((pt) => {
            const sx = Math.round(width * 0.5 + (pt.x - cx));
            const sy = Math.round(aY + (pt.y - cy));
            if (pt.kind === 'spark') {
              ctx.fillStyle = 'rgba(251, 191, 36, ' + Math.max(0, pt.alpha).toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(sx, sy, pt.r, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillStyle = 'rgba(226, 232, 240, ' + Math.max(0, pt.alpha).toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(sx, sy, pt.r, 0, Math.PI * 2);
              ctx.fill();
            }
          });
          ctx.restore();

          // 2. Царапины на кузове и светотехника всех машин
          vm.spawnedVehicles.forEach((veh) => {
            this.ensureCarProps(veh);
            const sx = Math.round(width * 0.5 + (veh.x - cx));
            const sy = Math.round(aY + (veh.y - cy));
            if (sx < -320 || sx > width + 320) return;

            // Видимые металлические царапины от столкновений
            if (Array.isArray(veh.scratches) && veh.scratches.length > 0) {
              ctx.save();
              ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
              ctx.lineWidth = 1.1;
              veh.scratches.forEach((sc) => {
                const x1 = sx + sc.x;
                const y1 = sy + sc.y;
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x1 + Math.cos(sc.ang) * sc.len, y1 + Math.sin(sc.ang) * sc.len);
                ctx.stroke();
              });
              ctx.restore();
            }

            const halfW = (veh.width || 150) * 0.48;
            const dirSign = veh.dir === 'left' ? -1 : 1;
            const noseX = sx + dirSign * halfW;
            const tailX = sx - dirSign * halfW;

            ctx.save();
            ctx.globalCompositeOperation = 'lighter';

            if (veh.hasNeon && veh.neonOn) {
              const neonGrad = ctx.createRadialGradient(sx, sy + 10, 8, sx, sy + 10, halfW * 1.15);
              neonGrad.addColorStop(0, veh.neonColor || '#38bdf8');
              neonGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
              ctx.globalAlpha = isNight ? 0.55 : 0.25;
              ctx.fillStyle = neonGrad;
              ctx.beginPath();
              ctx.ellipse(sx, sy + 10, halfW * 1.1, 14, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.globalAlpha = 1;
            }

            if (veh.usingNitro) {
              const flameLen = 28 + Math.random() * 14;
              const nGrad = ctx.createLinearGradient(tailX, sy - 4, tailX - dirSign * flameLen, sy - 4);
              nGrad.addColorStop(0, 'rgba(219, 234, 254, 0.95)');
              nGrad.addColorStop(0.5, 'rgba(59, 130, 246, 0.75)');
              nGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');
              ctx.fillStyle = nGrad;
              ctx.beginPath();
              ctx.moveTo(tailX, sy - 6);
              ctx.lineTo(tailX - dirSign * flameLen, sy - 4);
              ctx.lineTo(tailX, sy - 2);
              ctx.closePath();
              ctx.fill();
            }

            const lMode = Number(veh.lightMode) || 0;
            if (lMode > 0) {
              const isHighBeam = lMode === 2;
              const beamLen = isHighBeam ? (isNight ? 310 : 175) : (isNight ? 195 : 110);
              const beamSpread = isHighBeam ? 48 : 30;
              const alphaCore = isHighBeam ? (isNight ? 0.78 : 0.36) : (isNight ? 0.50 : 0.24);

              const beam = ctx.createLinearGradient(noseX, sy - 12, noseX + dirSign * beamLen, sy - 8);
              beam.addColorStop(0, isHighBeam ? 'rgba(224, 242, 254, ' + alphaCore + ')' : 'rgba(254, 249, 195, ' + alphaCore + ')');
              beam.addColorStop(0.65, isHighBeam ? 'rgba(186, 230, 253, ' + (alphaCore * 0.42) + ')' : 'rgba(254, 249, 195, ' + (alphaCore * 0.38) + ')');
              beam.addColorStop(1, 'rgba(255, 255, 255, 0)');

              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(noseX, sy - 16);
              ctx.lineTo(noseX + dirSign * beamLen, sy - beamSpread);
              ctx.lineTo(noseX + dirSign * beamLen, sy + beamSpread * 0.45);
              ctx.lineTo(noseX, sy - 8);
              ctx.closePath();
              ctx.fill();

              const tailR = veh.braking ? 27 : (isNight ? 21 : 14);
              const tailAlpha = veh.braking ? 0.94 : (isNight ? 0.65 : 0.38);
              const tailGlow = ctx.createRadialGradient(tailX, sy - 14, 1, tailX, sy - 14, tailR);
              tailGlow.addColorStop(0, 'rgba(255, 65, 65, ' + tailAlpha + ')');
              tailGlow.addColorStop(0.5, 'rgba(220, 38, 38, ' + (tailAlpha * 0.45) + ')');
              tailGlow.addColorStop(1, 'rgba(220, 38, 38, 0)');
              ctx.fillStyle = tailGlow;
              ctx.beginPath();
              ctx.arc(tailX, sy - 14, tailR, 0, Math.PI * 2);
              ctx.fill();
            }

            if (veh === vm.currentVehicle && this.hazardOn && blink) {
              [noseX, tailX].forEach((bx) => {
                const hg = ctx.createRadialGradient(bx, sy - 13, 1, bx, sy - 13, 18);
                hg.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
                hg.addColorStop(0.5, 'rgba(245, 158, 11, 0.5)');
                hg.addColorStop(1, 'rgba(245, 158, 11, 0)');
                ctx.fillStyle = hg;
                ctx.beginPath();
                ctx.arc(bx, sy - 13, 18, 0, Math.PI * 2);
                ctx.fill();
              });
            }

            ctx.restore();
          });
        });
      };
      bind();
    },

    // =========================================================================
    // ОТРИСОВКА АНАЛОГОВЫХ СТРЕЛОЧНЫХ ПРИБОРОВ (КАК НА ФОТО 2)
    // =========================================================================
    renderAnalogGauges(veh, spec) {
      const doorEl = document.getElementById('vl-tt-door');
      const engEl = document.getElementById('vl-tt-eng');
      const lightEl = document.getElementById('vl-tt-light');
      const checkEl = document.getElementById('vl-tt-check');
      const nitroEl = document.getElementById('vl-tt-nitro');

      if (doorEl) doorEl.className = 'vl-tt-item ' + (veh.locked ? 'red' : 'green');
      if (engEl) engEl.className = 'vl-tt-item ' + (veh.engineOn ? 'red' : '');

      const lm = Number(veh.lightMode) || 0;
      if (lightEl) lightEl.className = 'vl-tt-item ' + (lm === 2 ? 'blue' : (lm === 1 ? 'yellow' : ''));

      const hpPct = Math.max(0, Math.min(100, Math.round(((Number(veh.health) || 1000) / 1000) * 100)));
      if (checkEl) checkEl.className = 'vl-tt-item ' + (hpPct < 25 ? 'yellow' : '');

      if (nitroEl) {
        nitroEl.style.display = veh.hasNitro ? 'inline' : 'none';
        nitroEl.className = 'vl-tt-item ' + (veh.hasNitro ? 'blue' : '');
      }

      // 1. Большой стрелочный спидометр 0..260 KM/H
      const spCv = document.getElementById('vl-cv-speed');
      if (spCv) {
        const ctx = spCv.getContext('2d');
        const W = spCv.width;
        const H = spCv.height;
        const cx = W * 0.5;
        const cy = H * 0.5;
        const R = 128;

        ctx.clearRect(0, 0, W, H);

        const startA = Math.PI * 0.78;
        const endA = Math.PI * 2.22;
        const spanA = endA - startA;

        // Голубая и красная дуга шкалы
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.beginPath();
        ctx.arc(cx, cy, R - 8, startA, startA + spanA * 0.78);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(239, 68, 68, 0.75)';
        ctx.beginPath();
        ctx.arc(cx, cy, R - 8, startA + spanA * 0.78, endA);
        ctx.stroke();

        // Деления и цифры скорости (0..260)
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let v = 0; v <= 260; v += 10) {
          const frac = v / 260;
          const a = startA + frac * spanA;
          const isMajor = v % 20 === 0;
          const r1 = R - (isMajor ? 22 : 15);
          const r2 = R - 8;

          ctx.strokeStyle = v >= 210 ? '#ef4444' : '#e2e8f0';
          ctx.lineWidth = isMajor ? 2.6 : 1.4;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
          ctx.stroke();

          if (isMajor) {
            const nr = R - 38;
            ctx.font = '800 14px Montserrat, sans-serif';
            ctx.fillStyle = v >= 220 ? '#f87171' : '#f8fafc';
            ctx.fillText(String(v), cx + Math.cos(a) * nr, cy + Math.sin(a) * nr);
          }
        }

        const speedPx = Math.abs(veh.vx || 0);
        const kmh = Math.min(260, Math.round((speedPx / spec.maxSpeed) * 260));

        // Цифровое окно скорости и пробега по центру спидометра
        ctx.font = '900 44px Montserrat, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(String(kmh), cx, cy + 16);

        ctx.font = '800 12px Montserrat, sans-serif';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('KM/H', cx, cy + 44);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.beginPath();
        ctx.roundRect(cx - 38, cy + 56, 76, 18, 4);
        ctx.fill();
        ctx.font = '800 11px Montserrat, sans-serif';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(String(Math.floor(veh.odometer || 0)).padStart(6, '0'), cx, cy + 65);

        // Красная стрелка спидометра
        const needleA = startA + (kmh / 260) * spanA;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(needleA);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(-14, -3.5);
        ctx.lineTo(R - 18, 0);
        ctx.lineTo(-14, 3.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // 2. Мини-датчик ТОПЛИВО (E — F, зелёная полоска/дуга)
      const fuelPct = Math.max(0, Math.min(100, Math.round(Number.isFinite(veh.fuel) ? veh.fuel : 100)));
      this.drawMiniDial('vl-cv-fuel', 'ТОПЛИВО', 'E', 'F', fuelPct / 100, '#22c55e', fuelPct + '%');

      // 3. Мини-датчик ДВИГАТЕЛЬ / ИСПРАВНОСТЬ (0% — 100%, белая дуга)
      this.drawMiniDial('vl-cv-hp', 'ДВИГАТЕЛЬ', '0%', '100%', hpPct / 100, '#f8fafc', hpPct + '%');
    },

    drawMiniDial(canvasId, title, leftLbl, rightLbl, frac, accentColor, valText) {
      const cv = document.getElementById(canvasId);
      if (!cv) return;
      const ctx = cv.getContext('2d');
      const W = cv.width;
      const H = cv.height;
      const cx = W * 0.5;
      const cy = H * 0.56;
      const R = 56;

      ctx.clearRect(0, 0, W, H);

      const startA = Math.PI * 1.15;
      const endA = Math.PI * 1.85;
      const spanA = endA - startA;

      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
      ctx.beginPath();
      ctx.arc(cx, cy, R, startA, endA);
      ctx.stroke();

      ctx.strokeStyle = accentColor;
      ctx.beginPath();
      ctx.arc(cx, cy, R, startA, startA + spanA * Math.max(0, Math.min(1, frac)));
      ctx.stroke();

      ctx.font = '900 13px Montserrat, sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(title, cx, 32);

      ctx.font = '800 12px Montserrat, sans-serif';
      ctx.fillStyle = '#ef4444';
      ctx.fillText(leftLbl, 26, cy + 16);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(rightLbl, W - 28, cy + 16);

      // Стрелка мини-датчика
      const a = startA + spanA * Math.max(0, Math.min(1, frac));
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-6, -2.5);
      ctx.lineTo(R - 6, 0);
      ctx.lineTo(-6, 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    },

    // =========================================================================
    // БОРТОВОЙ КОМПЬЮТЕР АВТОМОБИЛЯ (КЛАВИША Ш — 1-В-1 ПО ФОТО 1)
    // =========================================================================
    openCarMenu() {
      const veh = window.VLVehicleManager?.currentVehicle;
      if (!veh) return;
      this.ensureCarProps(veh);
      this.carMenuOpen = true;
      document.getElementById('vl-carmenu-overlay')?.classList.add('open');
      this.renderCarMenu();
    },

    closeCarMenu() {
      this.carMenuOpen = false;
      document.getElementById('vl-carmenu-overlay')?.classList.remove('open');
    },

    renderCarMenu() {
      const win = document.getElementById('vl-carmenu-window');
      const veh = window.VLVehicleManager?.currentVehicle;
      if (!win || !veh) return;

      const curTrack = CAR_AUDIO_TRACKS[this.mp3TrackIdx] || CAR_AUDIO_TRACKS[0];
      const lMode = Number(veh.lightMode) || 0;
      const lightLabel = lMode === 2 ? 'Дальний' : (lMode === 1 ? 'Ближний' : 'Выкл');

      win.innerHTML =
        '<div class="vl-cm-topbar">' +
          '<span class="vl-cm-topbar-title">БОРТОВОЙ КОМПЬЮТЕР • ' + veh.name.toUpperCase() + '</span>' +
          '<button type="button" class="vl-cm-esc-btn" id="vl-cm-close">✕ [ESC]</button>' +
        '</div>' +

        '<div class="vl-cm-body">' +
          // 1. Блок MP3-плеера и температуры Улица / Салон
          '<div class="vl-mp3-panel">' +
            '<div style="display:flex; justify-content:space-between; align-items:center;">' +
              '<span style="font-size:12px; font-weight:800; color:#38bdf8;">♫ ' + curTrack.title + '</span>' +
              '<span style="font-size:11px; color:#cbd5e1;">Улица: <strong>' + (veh.outsideTemp ?? 14.5).toFixed(1) + '°C</strong> • Салон: <strong style="color:#38bdf8;">' + (veh.cabinTemp ?? 20).toFixed(1) + '°C</strong></span>' +
            '</div>' +
            '<div class="vl-mp3-track-bar"><div class="vl-mp3-track-fill" style="width:' + (this.mp3Playing ? '58%' : '10%') + ';"></div></div>' +
            '<div class="vl-mp3-controls">' +
              '<button type="button" class="vl-mp3-step" id="vl-mp3-prev">⏮</button>' +
              '<button type="button" class="vl-mp3-play" id="vl-mp3-play">' + (this.mp3Playing ? '⏸ Пауза MP3' : '▶ Играть MP3') + '</button>' +
              '<button type="button" class="vl-mp3-step" id="vl-mp3-next">⏭</button>' +
            '</div>' +
          '</div>' +

          // 2. Воздушные дефлекторы и кнопка аварийки посередине
          '<div class="vl-vents-row">' +
            '<div class="vl-vent-grille"></div>' +
            '<button type="button" class="vl-hazard-btn ' + (this.hazardOn ? 'active' : '') + '" id="vl-cm-hazard" title="Аварийная сигнализация [X]">⚠</button>' +
            '<div class="vl-vent-grille"></div>' +
          '</div>' +

          // 3. Климат-контроль с 2 неоновыми крутилками (колёсико мыши с щелчком)
          '<div class="vl-climate-panel">' +
            '<div class="vl-neon-dial" id="vl-dial-temp" title="Крутите колёсико мыши или ЛКМ">' +
              '<div class="vl-neon-dial-inner">' +
                '<span style="font-size:14px; font-weight:900; color:#38bdf8;">' + veh.acTemp + '°C</span>' +
                '<span style="font-size:8px; font-weight:800; color:#94a3b8;">КЛИМАТ</span>' +
              '</div>' +
            '</div>' +
            '<div style="text-align:center;">' +
              '<div style="font-size:12px; font-weight:900; color:#ffffff; letter-spacing:0.5px;">КЛИМАТ-КОНТРОЛЬ</div>' +
              '<div style="font-size:10px; color:#94a3b8; margin-top:2px;">Колёсико мыши или ЛКМ</div>' +
              '<div style="font-size:10.5px; font-weight:800; color:#38bdf8; margin-top:3px;">Обдув: ' + veh.fanSpeed + ' ск. • Окна: ' + (veh.windowOpen ? 'Открыты' : 'Закрыты') + ' • A/C: ' + (veh.acOn ? 'Вкл' : 'Выкл') + '</div>' +
            '</div>' +
            '<div class="vl-neon-dial" id="vl-dial-fan" title="Крутите колёсико мыши или ЛКМ">' +
              '<div class="vl-neon-dial-inner">' +
                '<span style="font-size:13px; font-weight:900; color:#facc15;">' + veh.fanSpeed + ' СК.</span>' +
                '<span style="font-size:8px; font-weight:800; color:#94a3b8;">ОБДУВ</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          // 4. Сетка кнопок управления внизу (включая Ручник, Бардачок, Окна, Двери, Свет, Двигатель и Тюнинг)
          '<div class="vl-cm-btns-grid">' +
            '<button type="button" class="vl-cm-tile-btn ' + (veh.locked ? 'warn' : 'on') + '" id="vl-cm-lock">' + (veh.locked ? '🔒 Двери закр.' : '🔓 Двери откр.') + '</button>' +
            '<button type="button" class="vl-cm-tile-btn ' + (veh.windowOpen ? 'on' : '') + '" id="vl-cm-win">🪟 Окна (' + (veh.windowOpen ? 'Откр' : 'Закр') + ')</button>' +
            '<button type="button" class="vl-cm-tile-btn ' + (veh.handbrakeLocked ? 'warn' : '') + '" id="vl-cm-handbrake">🅿 Ручник (' + (veh.handbrakeLocked ? 'ВКЛ' : 'ВЫКЛ') + ')</button>' +
            '<button type="button" class="vl-cm-tile-btn" id="vl-cm-glovebox">📦 Бардачок (' + veh.glovebox.length + ')</button>' +
            '<button type="button" class="vl-cm-tile-btn ' + (lMode > 0 ? 'on' : '') + '" id="vl-cm-lights">💡 Свет (' + lightLabel + ')</button>' +
            '<button type="button" class="vl-cm-tile-btn ' + (veh.engineOn ? 'on' : '') + '" id="vl-cm-engine">🔑 Двигатель (' + (veh.engineOn ? 'Вкл' : 'Выкл') + ')</button>' +
            '<button type="button" class="vl-cm-tile-btn ' + (veh.acOn ? 'on' : '') + '" id="vl-cm-ac">❄ Кондиц. (' + (veh.acOn ? 'Вкл' : 'Выкл') + ')</button>' +
            '<button type="button" class="vl-cm-tile-btn ' + (veh.neonOn ? 'on' : '') + '" id="vl-cm-neon">✨ Неон (' + (veh.hasNeon ? (veh.neonOn ? 'Вкл' : 'Выкл') : 'Нет') + ')</button>' +
            (veh.hasAirSuspension
              ? '<button type="button" class="vl-cm-tile-btn" id="vl-cm-air-dn">⬇ Пневма вниз</button>' +
                '<button type="button" class="vl-cm-tile-btn" id="vl-cm-air-up">⬆ Пневма вверх</button>'
              : '') +
            (veh.hasHydraulics
              ? '<button type="button" class="vl-cm-tile-btn" id="vl-cm-hydro">⏫ Гидравлика</button>'
              : '') +
            (veh.hasSubwoofer
              ? '<button type="button" class="vl-cm-tile-btn ' + (veh.subwooferOn ? 'on' : '') + '" id="vl-cm-sub">🔊 Сабвуфер (' + (veh.subwooferOn ? 'Вкл' : 'Выкл') + ')</button>'
              : '') +
          '</div>' +
        '</div>';

      document.getElementById('vl-cm-close').onclick = () => this.closeCarMenu();

      document.getElementById('vl-cm-lock').onclick = () => {
        veh.locked = !veh.locked;
        if (veh.locked) window.VLVehicleAudio?.playLock?.();
        else window.VLVehicleAudio?.playUnlock?.();
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-win').onclick = () => {
        veh.windowOpen = !veh.windowOpen;
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-handbrake').onclick = () => {
        veh.handbrakeLocked = !veh.handbrakeLocked;
        if (window.VLChat) {
          VLChat.addMessage('* Вы ' + (veh.handbrakeLocked ? 'поставили автомобиль на ручной тормоз' : 'сняли автомобиль с ручного тормоза') + '.', '#93C5FD');
        }
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-glovebox').onclick = () => {
        this.closeCarMenu();
        this.openGlovebox();
      };

      document.getElementById('vl-cm-lights').onclick = () => {
        veh.lightMode = ((Number(veh.lightMode) || 0) + 1) % 3;
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-engine').onclick = () => {
        veh.engineOn = !veh.engineOn;
        if (veh.engineOn) {
          if (veh.lightMode === 0) veh.lightMode = 1;
          window.VLVehicleAudio?.playEngineStart?.();
        } else {
          window.VLVehicleAudio?.playEngineStop?.();
        }
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-ac').onclick = () => {
        veh.acOn = !veh.acOn;
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-hazard').onclick = () => {
        this.hazardOn = !this.hazardOn;
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-neon').onclick = () => {
        if (!veh.hasNeon) {
          if (window.VLChat) VLChat.addMessage('[Система] Неоновая подсветка не установлена на этот автомобиль.', '#EF4444');
          return;
        }
        veh.neonOn = !veh.neonOn;
        this.renderCarMenu();
      };

      // Крутилки климата (колёсико мыши или клик ЛКМ с характерным щелчком)
      const dialTemp = document.getElementById('vl-dial-temp');
      const stepTemp = (d) => {
        veh.acTemp = Math.max(16, Math.min(28, (veh.acTemp || 21) + d));
        veh.acOn = true;
        playDialClickSound();
        this.renderCarMenu();
      };
      dialTemp.onclick = () => stepTemp(1);
      dialTemp.onwheel = (e) => { e.preventDefault(); stepTemp(e.deltaY < 0 ? 1 : -1); };

      const dialFan = document.getElementById('vl-dial-fan');
      const stepFan = (d) => {
        veh.fanSpeed = Math.max(1, Math.min(5, (veh.fanSpeed || 2) + d));
        veh.acOn = true;
        playDialClickSound();
        this.renderCarMenu();
      };
      dialFan.onclick = () => stepFan(1);
      dialFan.onwheel = (e) => { e.preventDefault(); stepFan(e.deltaY < 0 ? 1 : -1); };

      // MP3-плеер
      const playCurrentTrack = () => {
        const tr = CAR_AUDIO_TRACKS[this.mp3TrackIdx];
        if (!tr) return;
        if (this.mp3Audio) this.mp3Audio.pause();
        this.mp3Audio = new Audio(tr.file);
        this.mp3Audio.volume = veh.subwooferOn ? 0.95 : 0.65;
        this.mp3Audio.onended = () => {
          this.mp3TrackIdx = (this.mp3TrackIdx + 1) % CAR_AUDIO_TRACKS.length;
          playCurrentTrack();
        };
        this.mp3Audio.play().then(() => {
          this.mp3Playing = true;
          if (this.carMenuOpen) this.renderCarMenu();
        }).catch(() => {
          this.mp3Playing = false;
          if (this.carMenuOpen) this.renderCarMenu();
        });
      };

      document.getElementById('vl-mp3-play').onclick = () => {
        if (this.mp3Playing && this.mp3Audio) {
          this.mp3Audio.pause();
          this.mp3Playing = false;
          this.renderCarMenu();
        } else {
          playCurrentTrack();
        }
      };
      document.getElementById('vl-mp3-prev').onclick = () => {
        this.mp3TrackIdx = (this.mp3TrackIdx - 1 + CAR_AUDIO_TRACKS.length) % CAR_AUDIO_TRACKS.length;
        playCurrentTrack();
      };
      document.getElementById('vl-mp3-next').onclick = () => {
        this.mp3TrackIdx = (this.mp3TrackIdx + 1) % CAR_AUDIO_TRACKS.length;
        playCurrentTrack();
      };

      const airDn = document.getElementById('vl-cm-air-dn');
      const airUp = document.getElementById('vl-cm-air-up');
      if (airDn) airDn.onclick = () => { veh.suspensionOffset = Math.max(-4, (veh.suspensionOffset || 0) - 1); this.renderCarMenu(); };
      if (airUp) airUp.onclick = () => { veh.suspensionOffset = Math.min(4, (veh.suspensionOffset || 0) + 1); this.renderCarMenu(); };

      const hydroBtn = document.getElementById('vl-cm-hydro');
      if (hydroBtn) {
        hydroBtn.onclick = () => {
          veh.y -= 10;
          setTimeout(() => { veh.y += 10; }, 160);
        };
      }
      const subBtn = document.getElementById('vl-cm-sub');
      if (subBtn) subBtn.onclick = () => { veh.subwooferOn = !veh.subwooferOn; this.renderCarMenu(); };
    },

    openGlovebox() {
      const veh = window.VLVehicleManager?.currentVehicle;
      if (!veh) return;
      this.ensureCarProps(veh);
      this.gloveboxOpen = true;
      document.getElementById('vl-glovebox-overlay')?.classList.add('open');
      this.renderGlovebox();
    },

    closeGlovebox() {
      this.gloveboxOpen = false;
      document.getElementById('vl-glovebox-overlay')?.classList.remove('open');
    },

    renderGlovebox() {
      const wrap = document.getElementById('vl-gb-wrap');
      const veh = window.VLVehicleManager?.currentVehicle;
      const p = window.VLCore?.player;
      if (!wrap || !veh || !p) return;

      const inv = Array.isArray(p.inventory) ? p.inventory : [];
      const gb = Array.isArray(veh.glovebox) ? veh.glovebox : [];

      const renderSlots = (items, side) => {
        const totalSlots = Math.max(15, items.length + 5);
        let html = '';
        for (let i = 0; i < totalSlots; i++) {
          const it = items[i];
          if (it) {
            const cnt = Number(it.count) > 1 ? '<span style="position:absolute; right:5px; bottom:3px; font-size:9px; color:#38bdf8;">x' + it.count + '</span>' : '';
            html +=
              '<div class="vl-gb-slot" data-gb-side="' + side + '" data-gb-idx="' + i + '" title="Нажмите, чтобы переложить">' +
                '<span>' + (it.name || 'Предмет') + '</span>' + cnt +
              '</div>';
          } else {
            html += '<div class="vl-gb-slot" style="opacity:0.28; cursor:default;"></div>';
          }
        }
        return html;
      };

      wrap.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<div style="font-size:15px; font-weight:900; color:#fff;">БАРДАЧОК АВТОМОБИЛЯ • ' + veh.name.toUpperCase() + '</div>' +
          '<button type="button" class="vl-cm-tile-btn" id="vl-gb-close" style="padding:6px 14px;">Закрыть [ESC]</button>' +
        '</div>' +
        '<div style="font-size:10.5px; color:#94a3b8;">Нажмите на предмет, чтобы переложить его между инвентарём и бардачком.</div>' +
        '<div class="vl-gb-cols">' +
          '<div>' +
            '<div style="font-size:11px; font-weight:800; color:#38bdf8; margin-bottom:6px;">ВАШ ИНВЕНТАРЬ (' + inv.length + ')</div>' +
            '<div class="vl-gb-grid">' + renderSlots(inv, 'inv') + '</div>' +
          '</div>' +
          '<div>' +
            '<div style="font-size:11px; font-weight:800; color:#facc15; margin-bottom:6px;">БАРДАЧОК (' + gb.length + '/15)</div>' +
            '<div class="vl-gb-grid">' + renderSlots(gb, 'gb') + '</div>' +
          '</div>' +
        '</div>';

      document.getElementById('vl-gb-close').onclick = () => this.closeGlovebox();

      wrap.querySelectorAll('[data-gb-idx]').forEach((slot) => {
        slot.onclick = () => {
          const side = slot.dataset.gbSide;
          const idx = Number(slot.dataset.gbIdx);
          if (side === 'inv' && inv[idx]) {
            if (gb.length >= 15) return;
            const [moved] = inv.splice(idx, 1);
            gb.push(moved);
          } else if (side === 'gb' && gb[idx]) {
            const [moved] = gb.splice(idx, 1);
            inv.push(moved);
          }
          this.renderGlovebox();
        };
      });
    },

    registerCommands() {
      const reg = () => {
        if (!window.VLCommands || typeof VLCommands.register !== 'function') {
          setTimeout(reg, 80);
          return;
        }
        VLCommands.register('/fuel', '', 'Заправить текущий автомобиль до 100%', (args, chat) => {
          const veh = window.VLVehicleManager?.currentVehicle;
          if (!veh) return chat.addMessage('[Система] Вы должны находиться за рулём автомобиля.', '#EF4444');
          veh.fuel = 100;
          chat.addMessage('[Транспорт] Бак автомобиля заправлен на 100%.', '#4ADE80');
        });
        VLCommands.register('/fixcar', '', 'Полностью починить текущий автомобиль', (args, chat) => {
          const veh = window.VLVehicleManager?.currentVehicle;
          if (!veh) return chat.addMessage('[Система] Вы должны находиться за рулём автомобиля.', '#EF4444');
          veh.health = 1000;
          veh.scratches = [];
          chat.addMessage('[Транспорт] Автомобиль полностью отремонтирован (100%).', '#4ADE80');
        });
        VLCommands.register('/cartune', '[nitro|hydro|air|sub|neon|all]', 'Установить тюнинг на текущий автомобиль', (args, chat) => {
          const veh = window.VLVehicleManager?.currentVehicle;
          if (!veh) return chat.addMessage('[Система] Вы должны находиться за рулём автомобиля.', '#EF4444');
          this.ensureCarProps(veh);
          const m = (args[0] || 'all').toLowerCase();
          if (m === 'all' || m === 'nitro') { veh.hasNitro = true; veh.nitroCharge = 100; }
          if (m === 'all' || m === 'hydro') veh.hasHydraulics = true;
          if (m === 'all' || m === 'air') veh.hasAirSuspension = true;
          if (m === 'all' || m === 'sub') { veh.hasSubwoofer = true; veh.subwooferOn = true; }
          if (m === 'all' || m === 'neon') { veh.hasNeon = true; veh.neonOn = true; }
          chat.addMessage('[Тюнинг] Оборудование установлено на «' + veh.name + '». Откройте меню [Ш] или нажмите [Shift] для нитро.', '#38BDF8');
        });
      };
      reg();
    },
  };

  window.VLCarDriving = VLCarDriving;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLCarDriving.init());
  } else {
    VLCarDriving.init();
  }
})();
