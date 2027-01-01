(function () {
  'use strict';

  function injectCarDrivingStyles() {
    const old = document.getElementById('vl-car-driving-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-car-driving-styles';
    style.textContent = `
      /* СПИДОМЕТР СПРАВА СНИЗУ */
      .vl-speedo-hud {
        position: fixed;
        right: 22px;
        bottom: 22px;
        z-index: 28;
        display: none;
        flex-direction: column;
        gap: 9px;
        width: 286px;
        background: linear-gradient(155deg, rgba(13, 18, 30, 0.95) 0%, rgba(7, 10, 18, 0.98) 100%);
        border: 1.5px solid rgba(148, 163, 184, 0.25);
        border-radius: 16px;
        padding: 13px 16px;
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font-family: 'Montserrat', sans-serif;
        color: #f8fafc;
        pointer-events: none;
        user-select: none;
      }
      .vl-speedo-hud.visible { display: flex; }

      .vl-speedo-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
      }
      .vl-speedo-val {
        font-size: 38px;
        font-weight: 900;
        line-height: 1;
        letter-spacing: -1.5px;
        color: #ffffff;
        text-shadow: 0 0 20px rgba(255, 255, 255, 0.25);
      }
      .vl-speedo-unit {
        font-size: 11px;
        font-weight: 800;
        color: #94a3b8;
        margin-left: 5px;
      }
      .vl-speedo-gear {
        padding: 4px 10px;
        border-radius: 7px;
        background: rgba(30, 41, 59, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.3);
        font-size: 13px;
        font-weight: 900;
        color: #f8fafc;
      }

      /* Ряд иконок приборной панели */
      .vl-speedo-icons {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 10px;
        background: rgba(9, 13, 22, 0.9);
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.06);
      }
      .vl-dash-ico {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #475569;
        transition: color 0.15s ease, filter 0.15s ease;
      }
      .vl-dash-ico.green { color: #22c55e; filter: drop-shadow(0 0 6px rgba(34, 197, 94, 0.65)); }
      .vl-dash-ico.red { color: #ef4444; filter: drop-shadow(0 0 6px rgba(239, 68, 68, 0.7)); }
      .vl-dash-ico.yellow { color: #facc15; filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.7)); }
      .vl-dash-ico.blue { color: #3b82f6; filter: drop-shadow(0 0 7px rgba(59, 130, 246, 0.8)); }

      /* Полоски топлива, исправности и нитро */
      .vl-bars-stack {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .vl-bar-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .vl-bar-lbl {
        width: 58px;
        font-size: 9px;
        font-weight: 800;
        color: #94a3b8;
        text-transform: uppercase;
      }
      .vl-bar-track {
        flex: 1;
        height: 6px;
        border-radius: 999px;
        background: rgba(30, 41, 59, 0.95);
        overflow: hidden;
      }
      .vl-bar-fill-fuel {
        height: 100%;
        width: 100%;
        background: #22c55e;
        border-radius: 999px;
        transition: width 0.15s linear;
      }
      .vl-bar-fill-hp {
        height: 100%;
        width: 100%;
        background: #f8fafc;
        border-radius: 999px;
        transition: width 0.15s linear;
      }
      .vl-bar-fill-nitro {
        height: 100%;
        width: 100%;
        background: #3b82f6;
        border-radius: 999px;
        transition: width 0.1s linear;
      }

      /* БОРТОВОЕ МЕНЮ АВТО (КЛАВИША Ш) */
      .vl-carmenu-overlay {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.78);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 60;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
        color: #f8fafc;
      }
      .vl-carmenu-overlay.open { display: flex; }

      .vl-carmenu-box {
        width: min(740px, 95vw);
        max-height: 88vh;
        background: linear-gradient(160deg, #131927 0%, #0b0f19 100%);
        border: 1.5px solid rgba(56, 189, 248, 0.38);
        border-radius: 16px;
        padding: 18px 20px;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.95);
        display: flex;
        flex-direction: column;
        gap: 14px;
        overflow-y: auto;
      }

      .vl-cm-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }
      @media (max-width: 680px) {
        .vl-cm-grid { grid-template-columns: 1fr; }
      }

      .vl-cm-card {
        background: rgba(20, 27, 43, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .vl-cm-card-title {
        font-size: 11px;
        font-weight: 900;
        color: #38bdf8;
        text-transform: uppercase;
        letter-spacing: 0.6px;
      }

      .vl-cm-btn-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 7px;
      }

      .vl-cm-btn {
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(30, 41, 59, 0.92);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        transition: all 0.12s ease;
      }
      .vl-cm-btn:hover { background: rgba(51, 65, 85, 0.95); }
      .vl-cm-btn.active {
        background: #2563eb;
        border-color: #93c5fd;
        color: #ffffff;
      }

      /* Климат-контроль и крутилка */
      .vl-climate-dial {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: rgba(11, 16, 26, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.3);
        border-radius: 10px;
        padding: 8px 12px;
        cursor: ns-resize;
      }
      .vl-dial-knob {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 30%, #475569, #0f172a);
        border: 2px solid #38bdf8;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        font-weight: 900;
        color: #fff;
        transition: transform 0.1s ease;
      }

      /* Бардачок и инвентарь (сетка 5 колонок) */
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
      osc.frequency.setValueAtTime(950, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.025);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.03);
    } catch (e) {}
  }

  const MODEL_HANDLING = {
    aurus_senat: { maxSpeed: 640, accel: 330, brake: 620, reverseMax: 185, lateralSpeed: 185, fuelRate: 0.014 },
    maybach_s680: { maxSpeed: 690, accel: 390, brake: 660, reverseMax: 200, lateralSpeed: 205, fuelRate: 0.013 },
    bmw_8gc: { maxSpeed: 730, accel: 440, brake: 700, reverseMax: 210, lateralSpeed: 225, fuelRate: 0.014 },
    escalade_v: { maxSpeed: 650, accel: 360, brake: 610, reverseMax: 190, lateralSpeed: 190, fuelRate: 0.016 },
    lc300: { maxSpeed: 610, accel: 320, brake: 590, reverseMax: 185, lateralSpeed: 185, fuelRate: 0.015 },
    mercedes_g63: { maxSpeed: 660, accel: 380, brake: 630, reverseMax: 195, lateralSpeed: 195, fuelRate: 0.016 },
    bmw_x5: { maxSpeed: 680, accel: 400, brake: 650, reverseMax: 200, lateralSpeed: 210, fuelRate: 0.013 },
    default: { maxSpeed: 620, accel: 350, brake: 600, reverseMax: 185, lateralSpeed: 195, fuelRate: 0.012 },
  };

  const CAR_AUDIO_TRACKS = [
    { file: 'sounds/track1.mp3', title: 'Радио Владивосток FM — Трек 1' },
    { file: 'sounds/track2.mp3', title: 'Приморская волна — Трек 2' },
    { file: 'sounds/track3.mp3', title: 'Ночной проспект — Трек 3' },
    { file: 'sounds/kuranti.mp3', title: 'Бой Кремлёвских курантов' },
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
    noEngineWarnCooldown: 0,

    init() {
      injectCarDrivingStyles();
      this.createDOM();
      this.bindInputs();
      this.hookPhysicsAndLights();
      this.registerCommands();
    },

    createDOM() {
      if (!document.getElementById('vl-speedo-hud')) {
        const hud = document.createElement('div');
        hud.className = 'vl-speedo-hud';
        hud.id = 'vl-speedo-hud';
        hud.innerHTML =
          '<div class="vl-speedo-top">' +
            '<div><span class="vl-speedo-val" id="vl-sp-kmh">0</span><span class="vl-speedo-unit">КМ/Ч</span></div>' +
            '<div class="vl-speedo-gear" id="vl-sp-gear">P</div>' +
          '</div>' +
          '<div class="vl-speedo-icons">' +
            '<span class="vl-dash-ico green" id="vl-ico-door" title="Двери">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h9l5 5v13H5V3z"/><path d="M14 3v5h5"/><circle cx="9" cy="14" r="1.2" fill="currentColor"/></svg>' +
            '</span>' +
            '<span class="vl-dash-ico" id="vl-ico-engine" title="Двигатель">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 10V8h10v2l3 2v5h-3v2H7v-2H4v-5l3-2z"/><path d="M10 5h4M12 5v3"/></svg>' +
            '</span>' +
            '<span class="vl-dash-ico" id="vl-ico-lights" title="Фары">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 6c3.5 0 6 2.7 6 6s-2.5 6-6 6h-2V6h2z"/><path d="M3 8h5M3 12h5M3 16h5"/></svg>' +
            '</span>' +
            '<span class="vl-dash-ico" id="vl-ico-check" title="CHECK ENGINE">' +
              '<span style="font-size:9px; font-weight:900; letter-spacing:0.3px;">CHECK</span>' +
            '</span>' +
            '<span class="vl-dash-ico" id="vl-ico-nitro" title="Нитро">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 3h2v2H9zM13 3h2v2h-2zM12 9l-2 4h4l-2 4"/></svg>' +
            '</span>' +
          '</div>' +
          '<div class="vl-bars-stack">' +
            '<div class="vl-bar-row">' +
              '<span class="vl-bar-lbl">Бензин</span>' +
              '<div class="vl-bar-track"><div class="vl-bar-fill-fuel" id="vl-bar-fuel"></div></div>' +
            '</div>' +
            '<div class="vl-bar-row">' +
              '<span class="vl-bar-lbl">Состояние</span>' +
              '<div class="vl-bar-track"><div class="vl-bar-fill-hp" id="vl-bar-hp"></div></div>' +
            '</div>' +
            '<div class="vl-bar-row" id="vl-nitro-bar-row" style="display:none;">' +
              '<span class="vl-bar-lbl" style="color:#60a5fa;">Нитро</span>' +
              '<div class="vl-bar-track"><div class="vl-bar-fill-nitro" id="vl-bar-nitro"></div></div>' +
            '</div>' +
          '</div>';
        document.body.appendChild(hud);
      }

      if (!document.getElementById('vl-carmenu-overlay')) {
        const cm = document.createElement('div');
        cm.className = 'vl-carmenu-overlay';
        cm.id = 'vl-carmenu-overlay';
        cm.innerHTML = '<div class="vl-carmenu-box" id="vl-carmenu-box"></div>';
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
      if (!Number.isFinite(veh.lightMode)) veh.lightMode = veh.engineOn ? 1 : 0;
      if (typeof veh.windowOpen !== 'boolean') veh.windowOpen = false;
      if (typeof veh.acOn !== 'boolean') veh.acOn = false;
      if (!Number.isFinite(veh.acTemp)) veh.acTemp = 21;
      if (!Number.isFinite(veh.cabinTemp)) veh.cabinTemp = 20;
      if (!Array.isArray(veh.glovebox)) veh.glovebox = [];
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

        // Клавиша Ш (KeyI) — открыть/закрыть бортовое меню автомобиля
        if (e.code === 'KeyI' || k === 'ш') {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (this.carMenuOpen) this.closeCarMenu();
          else this.openCarMenu();
          return;
        }

        if (vm.currentSeatIndex !== 0) return;

        // Клавиша Р (KeyH) — гудок sounds/horn.mp3
        if ((e.code === 'KeyH' || k === 'р') && !e.repeat) {
          e.preventDefault();
          if (!this.hornAudio) this.hornAudio = new Audio('sounds/horn.mp3');
          this.hornAudio.currentTime = 0;
          this.hornAudio.volume = 0.85;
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
    getDrivingAxes() {
      let forward = 0;
      let turn = 0;
      let lane = 0;

      if (this.keys['KeyW'] || this.keys['ArrowUp']) forward += 1;
      if (this.keys['KeyS'] || this.keys['ArrowDown']) forward -= 1;
      if (this.keys['KeyA'] || this.keys['ArrowLeft']) turn -= 1;
      if (this.keys['KeyD'] || this.keys['ArrowRight']) turn += 1;

      if (window.VLInput?.joyVec) {
        const jx = Number(VLInput.joyVec.x) || 0;
        const jy = Number(VLInput.joyVec.y) || 0;
        if (Math.abs(jx) > 0.15) {
          forward = jy < -0.2 ? 1 : (jy > 0.25 ? -1 : 1);
          turn = jx < 0 ? -1 : 1;
        }
        if (Math.abs(jy) > 0.25) lane = jy;
      }

      if (forward !== 0 && turn !== 0) {
        lane = turn * 0.72;
      }

      const handbrake = Boolean(this.keys['Space']);
      const nitroActive = Boolean(this.keys['ShiftLeft'] || this.keys['ShiftRight']);
      return { forward, turn, lane, handbrake, nitroActive };
    },

    canCarMoveTo(veh, nextX, nextY) {
      const minX = Number.isFinite(window.VLWorld?.minX) ? VLWorld.minX + 60 : -5900;
      const maxX = Number.isFinite(window.VLWorld?.maxX) ? VLWorld.maxX - 60 : 5900;
      if (nextX < minX || nextX > maxX) return false;
      if (nextY < -205 || nextY > 235) return false;

      const others = window.VLVehicleManager?.spawnedVehicles || [];
      for (let i = 0; i < others.length; i++) {
        const o = others[i];
        if (!o || o.uid === veh.uid) continue;
        if (Math.abs(o.x - nextX) < ((veh.width || 140) + (o.width || 140)) * 0.44 && Math.abs(o.y - nextY) < 26) {
          return false;
        }
      }
      return true;
    },

    hookPhysicsAndLights() {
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

          const vm = window.VLVehicleManager;
          const p = window.VLCore?.player;
          if (!vm) return;

          const veh = vm.currentVehicle;
          const speedo = document.getElementById('vl-speedo-hud');

          if (!veh || !p) {
            speedo?.classList.remove('visible');
            return;
          }

          this.ensureCarProps(veh);
          speedo?.classList.add('visible');

          const season = window.VLTime?.getState ? VLTime.getState().season : 'winter';
          const outsideTemp = season === 'summer' ? 29 : (season === 'winter' ? -14 : 10);
          let targetCabin = veh.acOn ? veh.acTemp : 20;
          if (veh.windowOpen) {
            targetCabin = outsideTemp;
          }
          veh.cabinTemp += (targetCabin - veh.cabinTemp) * Math.min(1, step * 0.6);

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
          const { forward, turn, lane, handbrake, nitroActive } = isDriver
            ? this.getDrivingAxes()
            : { forward: 0, turn: 0, lane: 0, handbrake: false, nitroActive: false };

          const wantsMove = forward !== 0 || turn !== 0;

          if (isDriver && wantsMove && !veh.engineOn) {
            if (this.noEngineWarnCooldown <= 0) {
              this.noEngineWarnCooldown = 2.6;
              if (window.VLChat) VLChat.addMessage('[Транспорт] Двигатель заглушен! Нажмите [E] или откройте меню [Ш].', '#FBBF24');
            }
          }

          let usingNitro = false;
          if (isDriver && veh.engineOn && veh.hasNitro && nitroActive && veh.nitroCharge > 1 && forward > 0) {
            usingNitro = true;
            veh.nitroCharge = Math.max(0, veh.nitroCharge - step * 28);
          } else if (veh.hasNitro) {
            veh.nitroCharge = Math.min(100, veh.nitroCharge + step * 7);
          }
          veh.usingNitro = usingNitro;

          const curMaxSpeed = usingNitro ? spec.maxSpeed * 1.38 : spec.maxSpeed;
          const curAccel = usingNitro ? spec.accel * 1.65 : spec.accel;

          if (isDriver && veh.engineOn && veh.fuel > 0) {
            if (handbrake) {
              veh.braking = true;
              veh.vx *= Math.pow(0.015, step);
            } else if (forward > 0) {
              if (turn < 0 && veh.dir !== 'left') {
                if (Math.abs(veh.vx) < 90) veh.dir = 'left';
                else { veh.braking = true; veh.vx -= spec.brake * step; }
              } else if (turn > 0 && veh.dir !== 'right') {
                if (Math.abs(veh.vx) < 90) veh.dir = 'right';
                else { veh.braking = true; veh.vx += spec.brake * step; }
              } else {
                veh.braking = false;
                const dirSign = veh.dir === 'left' ? -1 : 1;
                veh.vx += dirSign * curAccel * step;
                if (Math.abs(veh.vx) > curMaxSpeed) veh.vx = dirSign * curMaxSpeed;
              }
            } else if (forward < 0) {
              const dirSign = veh.dir === 'left' ? -1 : 1;
              if (veh.vx * dirSign > 18) {
                veh.braking = true;
                veh.vx -= dirSign * spec.brake * step;
              } else {
                veh.braking = false;
                veh.vx -= dirSign * (spec.accel * 0.65) * step;
                if (Math.abs(veh.vx) > spec.reverseMax) veh.vx = -dirSign * spec.reverseMax;
              }
            } else if (turn !== 0) {
              const targetSign = turn < 0 ? -1 : 1;
              if (veh.vx * targetSign < -55) {
                veh.braking = true;
                veh.vx += targetSign * spec.brake * step;
              } else {
                veh.braking = false;
                veh.dir = turn < 0 ? 'left' : 'right';
                veh.vx += targetSign * spec.accel * 0.9 * step;
                if (Math.abs(veh.vx) > curMaxSpeed * 0.88) veh.vx = targetSign * curMaxSpeed * 0.88;
              }
            } else {
              veh.braking = false;
              veh.vx *= Math.pow(0.28, step);
              if (Math.abs(veh.vx) < 2) veh.vx = 0;
            }

            if (lane !== 0 && Math.abs(veh.vx) > 15) {
              veh.vy = lane * spec.lateralSpeed;
            } else {
              veh.vy *= Math.pow(0.05, step);
              if (Math.abs(veh.vy) < 1) veh.vy = 0;
            }

            const speedNorm = Math.abs(veh.vx) / spec.maxSpeed;
            veh.fuel = Math.max(0, veh.fuel - (0.002 + speedNorm * spec.fuelRate) * step);
            if (veh.fuel <= 0) veh.engineOn = false;
          } else {
            veh.braking = handbrake;
            veh.vx *= Math.pow(0.08, step);
            veh.vy = 0;
            if (Math.abs(veh.vx) < 2) veh.vx = 0;
          }

          const nextX = veh.x + veh.vx * step;
          const nextY = veh.y + veh.vy * step;
          if (this.canCarMoveTo(veh, nextX, veh.y)) veh.x = nextX;
          else veh.vx = 0;

          if (this.canCarMoveTo(veh, veh.x, nextY)) veh.y = nextY;
          else veh.vy = 0;

          const depthObj = window.VLDepthWorld?.getObjectById?.(veh.uid);
          if (depthObj) {
            depthObj.x = veh.x;
            depthObj.y = veh.y;
          }
          p.x = veh.x;
          p.y = veh.y;

          this.updateSpeedometerUI(veh, spec);
        });

        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY, anchorScreenY }) => {
          if (!ctx) return;
          const vm = window.VLVehicleManager;
          const p = window.VLCore?.player;
          if (!vm || !Array.isArray(vm.spawnedVehicles)) return;

          const cx = Number.isFinite(camX) ? camX : (p?.x || 0);
          const cy = Number.isFinite(camY) ? camY : (p?.y || 0);
          const aY = Number.isFinite(anchorScreenY) ? anchorScreenY : Math.round(height * 0.56);
          const st = window.VLTime?.getState ? VLTime.getState() : null;
          const isNight = Boolean(st?.isNight);
          const blink = Math.floor(performance.now() / 360) % 2 === 0;

          vm.spawnedVehicles.forEach((veh) => {
            this.ensureCarProps(veh);
            const sx = Math.round(width * 0.5 + (veh.x - cx));
            const sy = Math.round(aY + (veh.y - cy));
            if (sx < -320 || sx > width + 320) return;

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
              const beamLen = isHighBeam ? (isNight ? 290 : 165) : (isNight ? 185 : 105);
              const beamSpread = isHighBeam ? 44 : 28;
              const alphaCore = isHighBeam ? (isNight ? 0.75 : 0.34) : (isNight ? 0.48 : 0.22);

              const beam = ctx.createLinearGradient(noseX, sy - 12, noseX + dirSign * beamLen, sy - 8);
              beam.addColorStop(0, isHighBeam ? 'rgba(224, 242, 254, ' + alphaCore + ')' : 'rgba(254, 249, 195, ' + alphaCore + ')');
              beam.addColorStop(0.65, isHighBeam ? 'rgba(186, 230, 253, ' + (alphaCore * 0.4) + ')' : 'rgba(254, 249, 195, ' + (alphaCore * 0.35) + ')');
              beam.addColorStop(1, 'rgba(255, 255, 255, 0)');

              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(noseX, sy - 16);
              ctx.lineTo(noseX + dirSign * beamLen, sy - beamSpread);
              ctx.lineTo(noseX + dirSign * beamLen, sy + beamSpread * 0.45);
              ctx.lineTo(noseX, sy - 8);
              ctx.closePath();
              ctx.fill();

              const tailR = veh.braking ? 26 : (isNight ? 20 : 13);
              const tailAlpha = veh.braking ? 0.92 : (isNight ? 0.62 : 0.36);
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

    updateSpeedometerUI(veh, spec) {
      const kmhEl = document.getElementById('vl-sp-kmh');
      const gearEl = document.getElementById('vl-sp-gear');
      const doorIco = document.getElementById('vl-ico-door');
      const engIco = document.getElementById('vl-ico-engine');
      const lightIco = document.getElementById('vl-ico-lights');
      const checkIco = document.getElementById('vl-ico-check');
      const nitroIco = document.getElementById('vl-ico-nitro');

      const fuelBar = document.getElementById('vl-bar-fuel');
      const hpBar = document.getElementById('vl-bar-hp');
      const nitroRow = document.getElementById('vl-nitro-bar-row');
      const nitroBar = document.getElementById('vl-bar-nitro');

      const speedPx = Math.abs(veh.vx || 0);
      const kmh = Math.round((speedPx / spec.maxSpeed) * 260);
      if (kmhEl) kmhEl.textContent = String(kmh);

      if (gearEl) {
        const dirSign = veh.dir === 'left' ? -1 : 1;
        if (!veh.engineOn || speedPx < 4) gearEl.textContent = 'P';
        else if ((veh.vx || 0) * dirSign < -8) gearEl.textContent = 'R';
        else gearEl.textContent = 'D' + Math.min(6, Math.max(1, Math.ceil((kmh / 260) * 6)));
      }

      if (doorIco) doorIco.className = 'vl-dash-ico ' + (veh.locked ? 'red' : 'green');
      if (engIco) engIco.className = 'vl-dash-ico ' + (veh.engineOn ? 'red' : '');

      if (lightIco) {
        const lm = Number(veh.lightMode) || 0;
        lightIco.className = 'vl-dash-ico ' + (lm === 2 ? 'blue' : (lm === 1 ? 'yellow' : ''));
      }

      const hpPct = Math.max(0, Math.min(100, Math.round(((Number(veh.health) || 1000) / 1000) * 100)));
      if (hpBar) hpBar.style.width = hpPct + '%';
      if (checkIco) checkIco.className = 'vl-dash-ico ' + (hpPct < 25 ? 'yellow' : '');

      const fuelPct = Math.max(0, Math.min(100, Math.round(Number.isFinite(veh.fuel) ? veh.fuel : 100)));
      if (fuelBar) fuelBar.style.width = fuelPct + '%';

      if (nitroIco) {
        nitroIco.style.display = veh.hasNitro ? 'flex' : 'none';
        nitroIco.className = 'vl-dash-ico ' + (veh.hasNitro ? 'blue' : '');
      }
      if (nitroRow && nitroBar) {
        nitroRow.style.display = veh.hasNitro ? 'flex' : 'none';
        nitroBar.style.width = Math.round(veh.nitroCharge || 0) + '%';
      }
    },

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
      const box = document.getElementById('vl-carmenu-box');
      const veh = window.VLVehicleManager?.currentVehicle;
      if (!box || !veh) return;

      const curTrack = CAR_AUDIO_TRACKS[this.mp3TrackIdx] || CAR_AUDIO_TRACKS[0];
      const lMode = Number(veh.lightMode) || 0;

      let tuningHtml = '';
      if (veh.hasHydraulics) {
        tuningHtml +=
          '<div style="display:flex; justify-content:space-between; align-items:center;">' +
            '<span style="font-size:11px; font-weight:700;">Гидравлика:</span>' +
            '<button type="button" class="vl-cm-btn" id="vl-cm-hydro">Прыжок кузова</button>' +
          '</div>';
      }
      if (veh.hasAirSuspension) {
        tuningHtml +=
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">' +
            '<span style="font-size:11px; font-weight:700;">Пневма (' + veh.suspensionOffset + '):</span>' +
            '<div style="display:flex; gap:4px;">' +
              '<button type="button" class="vl-cm-btn" id="vl-cm-air-dn">Ниже</button>' +
              '<button type="button" class="vl-cm-btn" id="vl-cm-air-up">Выше</button>' +
            '</div>' +
          '</div>';
      }
      if (veh.hasSubwoofer) {
        tuningHtml +=
          '<div style="display:flex; justify-content:space-between; align-items:center;">' +
            '<span style="font-size:11px; font-weight:700;">Сабвуфер:</span>' +
            '<button type="button" class="vl-cm-btn ' + (veh.subwooferOn ? 'active' : '') + '" id="vl-cm-sub">' + (veh.subwooferOn ? 'ВКЛ (Басс)' : 'ВЫКЛ') + '</button>' +
          '</div>';
      }
      if (veh.hasNeon) {
        tuningHtml +=
          '<div style="display:flex; justify-content:space-between; align-items:center;">' +
            '<span style="font-size:11px; font-weight:700;">Неоновая подсветка:</span>' +
            '<button type="button" class="vl-cm-btn ' + (veh.neonOn ? 'active' : '') + '" id="vl-cm-neon">' + (veh.neonOn ? 'ВКЛ' : 'ВЫКЛ') + '</button>' +
          '</div>';
      }
      if (!tuningHtml) {
        tuningHtml = '<div style="font-size:10.5px; color:#64748b;">Доп. модули (гидравлика, пневма, сабвуфер, неон, нитро) не установлены.</div>';
      }

      box.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:10px;">' +
          '<div>' +
            '<div style="font-size:15px; font-weight:900; color:#fff;">БОРТОВОЙ КОМПЬЮТЕР • ' + veh.name.toUpperCase() + '</div>' +
            '<div style="font-size:10.5px; color:#94a3b8;">Госномер: ' + (veh.plate?.fullText || 'Без номера') + ' • Температура в салоне: ' + Math.round(veh.cabinTemp) + '°C</div>' +
          '</div>' +
          '<button type="button" class="vl-cm-btn" id="vl-cm-close">Закрыть [Ш / ESC]</button>' +
        '</div>' +

        '<div class="vl-cm-grid">' +
          '<div style="display:flex; flex-direction:column; gap:12px;">' +
            '<div class="vl-cm-card">' +
              '<div class="vl-cm-card-title">Основные системы автомобиля</div>' +
              '<div class="vl-cm-btn-row">' +
                '<button type="button" class="vl-cm-btn ' + (veh.engineOn ? 'active' : '') + '" id="vl-cm-engine">Зажигание: ' + (veh.engineOn ? 'ВКЛ' : 'ВЫКЛ') + '</button>' +
                '<button type="button" class="vl-cm-btn ' + (veh.locked ? 'active' : '') + '" id="vl-cm-lock">Замок: ' + (veh.locked ? 'ЗАКР' : 'ОТКР') + '</button>' +
                '<button type="button" class="vl-cm-btn ' + (veh.windowOpen ? 'active' : '') + '" id="vl-cm-win">Окна: ' + (veh.windowOpen ? 'ОТКРЫТЫ' : 'ЗАКРЫТЫ') + '</button>' +
                '<button type="button" class="vl-cm-btn" id="vl-cm-glovebox">Открыть бардачок</button>' +
              '</div>' +
              '<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; margin-top:2px;">' +
                '<button type="button" class="vl-cm-btn ' + (lMode === 0 ? 'active' : '') + '" data-lmode="0">Фары: ВЫКЛ</button>' +
                '<button type="button" class="vl-cm-btn ' + (lMode === 1 ? 'active' : '') + '" data-lmode="1">Ближний</button>' +
                '<button type="button" class="vl-cm-btn ' + (lMode === 2 ? 'active' : '') + '" data-lmode="2">Дальний</button>' +
              '</div>' +
            '</div>' +

            '<div class="vl-cm-card">' +
              '<div class="vl-cm-card-title">Климат-контроль и кондиционер</div>' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span style="font-size:11px; font-weight:700;">Кондиционер (A/C):</span>' +
                '<button type="button" class="vl-cm-btn ' + (veh.acOn ? 'active' : '') + '" id="vl-cm-ac">' + (veh.acOn ? 'ВКЛЮЧЁН' : 'ВЫКЛЮЧЕН') + '</button>' +
              '</div>' +
              '<div class="vl-climate-dial" id="vl-climate-wheel" title="Покрутите колёсиком мыши или нажмите +/-">' +
                '<div>' +
                  '<div style="font-size:11px; font-weight:800; color:#f8fafc;">Регулятор температуры</div>' +
                  '<div style="font-size:9.5px; color:#94a3b8;">Крутите колёсико мыши для настройки</div>' +
                '</div>' +
                '<div style="display:flex; align-items:center; gap:8px;">' +
                  '<button type="button" class="vl-cm-btn" id="vl-ac-minus" style="padding:4px 9px;">−</button>' +
                  '<div class="vl-dial-knob" style="transform:rotate(' + ((veh.acTemp - 21) * 18) + 'deg);">' + veh.acTemp + '°</div>' +
                  '<button type="button" class="vl-cm-btn" id="vl-ac-plus" style="padding:4px 9px;">+</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex; flex-direction:column; gap:12px;">' +
            '<div class="vl-cm-card">' +
              '<div class="vl-cm-card-title">Аудиосистема (MP3-плеер)</div>' +
              '<div style="background:rgba(9,13,22,0.92); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px; text-align:center;">' +
                '<div style="font-size:11.5px; font-weight:800; color:#e2e8f0;">' + curTrack.title + '</div>' +
                '<div style="font-size:9.5px; color:#38bdf8; margin-top:3px;">' + (this.mp3Playing ? '▶ Воспроизведение...' : '⏸ На паузе') + '</div>' +
              '</div>' +
              '<div style="display:grid; grid-template-columns:1fr 1.4fr 1fr; gap:6px;">' +
                '<button type="button" class="vl-cm-btn" id="vl-mp3-prev">⏮ Пред.</button>' +
                '<button type="button" class="vl-cm-btn ' + (this.mp3Playing ? 'active' : '') + '" id="vl-mp3-play">' + (this.mp3Playing ? '⏸ Пауза' : '▶ Играть') + '</button>' +
                '<button type="button" class="vl-cm-btn" id="vl-mp3-next">След. ⏭</button>' +
              '</div>' +
            '</div>' +

            '<div class="vl-cm-card">' +
              '<div class="vl-cm-card-title">Дополнительное оборудование</div>' +
              tuningHtml +
            '</div>' +
          '</div>' +
        '</div>';

      document.getElementById('vl-cm-close').onclick = () => this.closeCarMenu();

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

      document.getElementById('vl-cm-lock').onclick = () => {
        veh.locked = !veh.locked;
        if (veh.locked) window.VLVehicleAudio?.playLock?.();
        else window.VLVehicleAudio?.playUnlock?.();
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-win').onclick = () => {
        veh.windowOpen = !veh.windowOpen;
        if (window.VLChat) VLChat.addMessage('* Вы ' + (veh.windowOpen ? 'опустили' : 'подняли') + ' боковые стёкла автомобиля.', '#93C5FD');
        this.renderCarMenu();
      };

      document.getElementById('vl-cm-glovebox').onclick = () => {
        this.closeCarMenu();
        this.openGlovebox();
      };

      box.querySelectorAll('[data-lmode]').forEach((b) => {
        b.onclick = () => {
          veh.lightMode = Number(b.dataset.lmode);
          this.renderCarMenu();
        };
      });

      document.getElementById('vl-cm-ac').onclick = () => {
        veh.acOn = !veh.acOn;
        this.renderCarMenu();
      };

      const changeAcTemp = (delta) => {
        veh.acTemp = Math.max(16, Math.min(28, (veh.acTemp || 21) + delta));
        playDialClickSound();
        this.renderCarMenu();
      };
      document.getElementById('vl-ac-minus').onclick = () => changeAcTemp(-1);
      document.getElementById('vl-ac-plus').onclick = () => changeAcTemp(1);
      document.getElementById('vl-climate-wheel').onwheel = (e) => {
        e.preventDefault();
        changeAcTemp(e.deltaY < 0 ? 1 : -1);
      };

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

      const hydroBtn = document.getElementById('vl-cm-hydro');
      if (hydroBtn) {
        hydroBtn.onclick = () => {
          veh.y -= 10;
          setTimeout(() => { veh.y += 10; }, 160);
        };
      }
      const airUp = document.getElementById('vl-cm-air-up');
      const airDn = document.getElementById('vl-cm-air-dn');
      if (airUp) airUp.onclick = () => { veh.suspensionOffset = Math.min(4, (veh.suspensionOffset || 0) + 1); this.renderCarMenu(); };
      if (airDn) airDn.onclick = () => { veh.suspensionOffset = Math.max(-4, (veh.suspensionOffset || 0) - 1); this.renderCarMenu(); };
      const subBtn = document.getElementById('vl-cm-sub');
      if (subBtn) subBtn.onclick = () => { veh.subwooferOn = !veh.subwooferOn; this.renderCarMenu(); };
      const neonBtn = document.getElementById('vl-cm-neon');
      if (neonBtn) neonBtn.onclick = () => { veh.neonOn = !veh.neonOn; this.renderCarMenu(); };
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
          '<button type="button" class="vl-cm-btn" id="vl-gb-close">Закрыть [ESC]</button>' +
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
