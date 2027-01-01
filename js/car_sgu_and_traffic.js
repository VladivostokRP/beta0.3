(function () {
  'use strict';

  function injectSguAndTrafficStyles() {
    const old = document.getElementById('vl-sgu-traffic-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-sgu-traffic-styles';
    style.textContent = `
      /* ПУЛЬТ «ЭЛИНА - СГУ-200» (1-В-1 ПО ФОТО) */
      .vl-elina-panel {
        position: fixed;
        left: 244px;
        bottom: 22px;
        z-index: 32;
        display: none;
        flex-direction: column;
        gap: 8px;
        width: 194px;
        background: linear-gradient(180deg, #1b2230 0%, #10141d 100%);
        border: 2px solid #475569;
        border-radius: 16px;
        padding: 12px 11px 12px 16px;
        box-shadow:
          0 20px 50px rgba(0, 0, 0, 0.94),
          inset 0 1px 0 rgba(255, 255, 255, 0.16),
          inset 0 -3px 8px rgba(0, 0, 0, 0.9);
        font-family: 'Montserrat', sans-serif;
        color: #f8fafc;
        pointer-events: auto;
        user-select: none;
      }
      .vl-elina-panel.open { display: flex; }

      .vl-elina-side-led {
        position: absolute;
        left: 5px;
        top: 56px;
        width: 4px;
        height: 92px;
        border-radius: 999px;
        background: #ef4444;
        box-shadow: 0 0 10px rgba(239, 68, 68, 0.85);
        transition: background 0.15s ease, box-shadow 0.15s ease;
      }
      .vl-elina-side-led.active {
        background: #38bdf8;
        box-shadow: 0 0 14px #38bdf8;
      }

      .vl-elina-display {
        background: linear-gradient(180deg, #070d18 0%, #0b1628 100%);
        border: 1.5px solid #334155;
        border-radius: 7px;
        padding: 5px 8px;
        text-align: center;
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 0.6px;
        color: #38bdf8;
        text-shadow: 0 0 8px rgba(56, 189, 248, 0.7);
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.95);
      }

      .vl-elina-grid-2x2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 7px;
      }

      .vl-elina-sq-btn {
        height: 54px;
        border-radius: 9px;
        border: 1.5px solid #cbd5e1;
        background: linear-gradient(180deg, #ffffff 0%, #dbe4f0 100%);
        box-shadow: 0 4px 0 #090d16, 0 6px 12px rgba(0, 0, 0, 0.75);
        color: #0f172a;
        font-family: 'Montserrat', sans-serif;
        font-size: 9.5px;
        font-weight: 900;
        line-height: 1.2;
        text-transform: uppercase;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 4px;
        transition: transform 0.06s ease, box-shadow 0.06s ease;
      }
      .vl-elina-sq-btn:active {
        transform: translateY(3px);
        box-shadow: 0 1px 0 #090d16;
      }

      .vl-elina-sq-btn.red-btn {
        border-color: #fca5a5;
        background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%);
        color: #ffffff;
        box-shadow: 0 4px 0 #450a0a, 0 6px 14px rgba(185, 28, 28, 0.55);
      }
      .vl-elina-sq-btn.red-btn.active {
        background: linear-gradient(180deg, #f87171 0%, #dc2626 100%);
        box-shadow: 0 3px 0 #450a0a, 0 0 18px rgba(239, 68, 68, 0.95);
      }

      .vl-elina-wide-btn {
        width: 100%;
        min-height: 44px;
        border-radius: 9px;
        border: 1.5px solid #475569;
        background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
        box-shadow: 0 4px 0 #05080f;
        color: #38bdf8;
        font-family: 'Montserrat', sans-serif;
        font-size: 9.5px;
        font-weight: 900;
        line-height: 1.25;
        text-transform: uppercase;
        cursor: pointer;
        padding: 6px 8px;
        text-align: center;
      }
      .vl-elina-wide-btn:active {
        transform: translateY(3px);
        box-shadow: 0 1px 0 #05080f;
      }
      .vl-elina-wide-btn.active {
        border-color: #38bdf8;
        background: linear-gradient(180deg, #0284c7 0%, #1e3a8a 100%);
        color: #ffffff;
        box-shadow: 0 3px 0 #05080f, 0 0 16px rgba(56, 189, 248, 0.8);
      }

      .vl-elina-1035-btn {
        width: 100%;
        min-height: 50px;
        border-radius: 9px;
        border: 1.5px solid #60a5fa;
        background: linear-gradient(180deg, #2563eb 0%, #1d4ed8 100%);
        box-shadow: 0 4px 0 #0f172a, 0 6px 16px rgba(37, 99, 235, 0.55);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 9.5px;
        font-weight: 900;
        line-height: 1.25;
        text-transform: uppercase;
        cursor: pointer;
        padding: 6px 8px;
        text-align: center;
      }
      .vl-elina-1035-btn:active {
        transform: translateY(3px);
        box-shadow: 0 1px 0 #0f172a;
      }

      .vl-1035-overlay {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.78);
        backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 64;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-1035-overlay.open { display: flex; }
      .vl-1035-card {
        width: min(410px, 92vw);
        background: #131824;
        border: 1.5px solid rgba(59, 130, 246, 0.55);
        border-radius: 12px;
        padding: 16px 18px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92);
        display: flex;
        flex-direction: column;
        gap: 10px;
        color: #f8fafc;
      }
      .vl-1035-inp {
        background: #090d16;
        border: 1px solid rgba(96, 165, 250, 0.5);
        border-radius: 7px;
        padding: 9px 12px;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 13px;
        font-weight: 800;
        text-transform: uppercase;
        outline: none;
        user-select: text !important;
      }
    `;
    document.head.appendChild(style);
  }

  const PLATE_CHARS = ['А', 'В', 'Е', 'К', 'М', 'Н', 'О', 'Р', 'С', 'Т', 'У', 'Х'];
  const usedTrafficPlates = new Set();

  function makeUniqueTrafficPlate() {
    let full = '';
    let numStr = '';
    let reg = '125';
    do {
      const l1 = PLATE_CHARS[Math.floor(Math.random() * PLATE_CHARS.length)];
      const l2 = PLATE_CHARS[Math.floor(Math.random() * PLATE_CHARS.length)];
      const l3 = PLATE_CHARS[Math.floor(Math.random() * PLATE_CHARS.length)];
      const digits = String(1 + Math.floor(Math.random() * 998)).padStart(3, '0');
      reg = Math.random() < 0.5 ? '125' : '25';
      numStr = l1 + ' ' + digits + ' ' + l2 + l3;
      full = numStr + ' | ' + reg;
    } while (usedTrafficPlates.has(full));
    usedTrafficPlates.add(full);
    return { number: numStr, region: reg, fullText: full };
  }

  function normPlate(str) {
    return String(str || '')
      .toUpperCase()
      .replace(/[|\s-]+/g, '')
      .replace(/A/g, 'А').replace(/B/g, 'В').replace(/E/g, 'Е').replace(/K/g, 'К')
      .replace(/M/g, 'М').replace(/H/g, 'Н').replace(/O/g, 'О').replace(/P/g, 'Р')
      .replace(/C/g, 'С').replace(/T/g, 'Т').replace(/Y/g, 'У').replace(/X/g, 'Х');
  }

  const VLSguAndTraffic = {
    sguOpen: false,
    currentSguAudio: null,
    activeAudioMode: 'none',

    init() {
      injectSguAndTrafficStyles();
      this.preloadAllSguAudio();
      this.createDOM();
      this.bindControlsAndChat();
      this.hookKremlinTrafficAndPlates();
      this.registerCommands();
    },

    hasSguInstalled(veh) {
      if (!veh) return false;
      if (veh.hasSgu === true) return true;
      return ['government', 'mvd', 'dps', 'smp', 'police', 'medic'].includes(String(veh.category || '').toLowerCase());
    },

    isAmbulance(veh) {
      if (!veh) return false;
      const cat = String(veh.category || '').toLowerCase();
      const id = String(veh.modelId || '').toLowerCase();
      return cat === 'smp' || cat === 'medic' || id.includes('smp') || id.includes('ambul') || id.includes('medic');
    },

    createDOM() {
      if (!document.getElementById('vl-elina-panel')) {
        const panel = document.createElement('div');
        panel.className = 'vl-elina-panel';
        panel.id = 'vl-elina-panel';
        panel.innerHTML =
          '<div class="vl-elina-side-led" id="vl-elina-led"></div>' +
          '<div class="vl-elina-display">ЭЛИНА - СГУ-200</div>' +
          '<div class="vl-elina-grid-2x2">' +
            '<button type="button" class="vl-elina-sq-btn" id="vl-sgu-kryak1">КРЯК<br/>СГУ 1</button>' +
            '<button type="button" class="vl-elina-sq-btn red-btn" id="vl-sgu-siren">СИРЕНА<br/>W-Y</button>' +
            '<button type="button" class="vl-elina-sq-btn" id="vl-sgu-kryak2">ГОРН<br/>СГУ 2</button>' +
            '<button type="button" class="vl-elina-sq-btn red-btn" id="vl-sgu-beacon">ЛЮСТРА<br/>МАЯКИ</button>' +
          '</div>' +
          '<button type="button" class="vl-elina-wide-btn" id="vl-sgu-strobe">СТРОБОСКОПЫ:<br/>ВЫКЛ</button>' +
          '<button type="button" class="vl-elina-1035-btn" id="vl-sgu-1035">📢 10-35<br/>ОСТАНОВКА ПО<br/>НОМЕРУ</button>';
        document.body.appendChild(panel);
      }

      if (!document.getElementById('vl-1035-overlay')) {
        const ov = document.createElement('div');
        ov.className = 'vl-1035-overlay';
        ov.id = 'vl-1035-overlay';
        ov.innerHTML =
          '<div class="vl-1035-card">' +
            '<div style="font-size:14px; font-weight:900; color:#60a5fa;">ТРЕБОВАНИЕ ОБ ОСТАНОВКЕ (10-35)</div>' +
            '<div style="font-size:11px; color:#cbd5e1;">Введите государственный номер автомобиля из трафика, которому необходимо прижаться к обочине:</div>' +
            '<input type="text" class="vl-1035-inp" id="vl-1035-input" placeholder="Например: А 123 МР 125" />' +
            '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:2px;">' +
              '<button type="button" id="vl-1035-send" style="height:36px; border:none; border-radius:7px; background:#2563eb; color:#fff; font-family:Montserrat,sans-serif; font-size:11.5px; font-weight:800; cursor:pointer;">Передать в СГУ</button>' +
              '<button type="button" id="vl-1035-cancel" style="height:36px; border:1px solid rgba(255,255,255,0.2); border-radius:7px; background:#1e293b; color:#e2e8f0; font-family:Montserrat,sans-serif; font-size:11.5px; font-weight:800; cursor:pointer;">Отмена</button>' +
            '</div>' +
          '</div>';
        document.body.appendChild(ov);

        ov.addEventListener('mousedown', (e) => {
          if (e.target === ov) this.close1035Modal();
        });
        document.getElementById('vl-1035-cancel').onclick = () => this.close1035Modal();
        document.getElementById('vl-1035-send').onclick = () => this.submit1035Order();
        document.getElementById('vl-1035-input').addEventListener('keydown', (e) => {
          if (e.code === 'Enter') this.submit1035Order();
          if (e.code === 'Escape') this.close1035Modal();
        });
      }
    },

    syncVehicleSignalFlags(veh) {
      if (!veh) return;
      const anySignal = Boolean(veh.beaconOn || veh.strobeOn || this.activeAudioMode !== 'none' || (veh.kryakPulseTimer || 0) > 0);
      veh.sirenOn = anySignal;
    },

    updatePanelUI() {
      const panel = document.getElementById('vl-elina-panel');
      const veh = window.VLVehicleManager?.currentVehicle;
      if (!panel) return;

      if (!veh || !this.hasSguInstalled(veh) || !this.sguOpen) {
        panel.classList.remove('open');
        return;
      }
      panel.classList.add('open');

      const sirenBtn = document.getElementById('vl-sgu-siren');
      const beaconBtn = document.getElementById('vl-sgu-beacon');
      const strobeBtn = document.getElementById('vl-sgu-strobe');
      const sideLed = document.getElementById('vl-elina-led');

      if (sirenBtn) sirenBtn.classList.toggle('active', this.activeAudioMode === 'siren');
      if (beaconBtn) beaconBtn.classList.toggle('active', Boolean(veh.beaconOn));
      if (strobeBtn) {
        strobeBtn.classList.toggle('active', Boolean(veh.strobeOn));
        strobeBtn.innerHTML = 'СТРОБОСКОПЫ:<br/>' + (veh.strobeOn ? 'ВКЛ' : 'ВЫКЛ');
      }
      if (sideLed) {
        const anyOn = this.activeAudioMode !== 'none' || veh.beaconOn || veh.strobeOn;
        sideLed.classList.toggle('active', Boolean(anyOn));
      }
    },
    // Предзагрузка всех звуков СГУ + гудка horn.mp3 для 0 мс задержки и мгновенного прерывания
    preloadAllSguAudio() {
      if (this._audioCache) return;
      this._audioCache = {};
      [
        'sounds/horn.mp3',
        'sounds/sgu1.mp3',
        'sounds/sgu2.mp3',
        'sounds/sgu3.mp3',
        'sounds/sgu4.mp3',
        'sounds/sgu5.mp3',
      ].forEach((src) => {
        const a = new Audio();
        a.preload = 'auto';
        a.src = src;
        a.load();
        this._audioCache[src] = a;
      });
      if (window.VLCarDriving && this._audioCache['sounds/horn.mp3']) {
        window.VLCarDriving.hornAudio = this._audioCache['sounds/horn.mp3'];
      }
    },

    stopAllSguAudio() {
      if (this.currentSguAudio) {
        this.currentSguAudio.pause();
        this.currentSguAudio.currentTime = 0;
        this.currentSguAudio = null;
      }
      this.activeAudioMode = 'none';
    },

    playInstantSgu(file, loop) {
      this.preloadAllSguAudio();
      this.stopAllSguAudio();

      const audio = this._audioCache[file] || new Audio(file);
      audio.loop = Boolean(loop);
      audio.volume = 0.92;
      audio.currentTime = 0;
      audio.onended = () => {
        if (!audio.loop && this.currentSguAudio === audio) {
          this.currentSguAudio = null;
          this.activeAudioMode = 'none';
          const veh = window.VLVehicleManager?.currentVehicle;
          if (veh) this.syncVehicleSignalFlags(veh);
          this.updatePanelUI();
        }
      };
      this.currentSguAudio = audio;
      this.activeAudioMode = loop ? 'siren' : 'oneshot';
      audio.play().catch(() => {});
    },

    bindControlsAndChat() {
      this.preloadAllSguAudio();

      document.getElementById('vl-sgu-kryak1').onclick = () => {
        const veh = window.VLVehicleManager?.currentVehicle;
        if (!veh) return;
        veh.kryakPulseTimer = 1.6;
        this.playInstantSgu('sounds/sgu1.mp3', false);
        this.syncVehicleSignalFlags(veh);
        this.updatePanelUI();
      };

      document.getElementById('vl-sgu-kryak2').onclick = () => {
        const veh = window.VLVehicleManager?.currentVehicle;
        if (!veh) return;
        veh.kryakPulseTimer = 1.6;
        this.playInstantSgu('sounds/sgu2.mp3', false);
        this.syncVehicleSignalFlags(veh);
        this.updatePanelUI();
      };

      document.getElementById('vl-sgu-siren').onclick = () => {
        const veh = window.VLVehicleManager?.currentVehicle;
        if (!veh) return;
        if (this.activeAudioMode === 'siren') {
          this.stopAllSguAudio();
        } else {
          const track = this.isAmbulance(veh) ? 'sounds/sgu5.mp3' : 'sounds/sgu3.mp3';
          this.playInstantSgu(track, true);
        }
        this.syncVehicleSignalFlags(veh);
        this.updatePanelUI();
      };

      document.getElementById('vl-sgu-beacon').onclick = () => {
        const veh = window.VLVehicleManager?.currentVehicle;
        if (!veh) return;
        veh.beaconOn = !veh.beaconOn;
        this.syncVehicleSignalFlags(veh);
        this.updatePanelUI();
      };

      document.getElementById('vl-sgu-strobe').onclick = () => {
        const veh = window.VLVehicleManager?.currentVehicle;
        if (!veh) return;
        veh.strobeOn = !veh.strobeOn;
        this.syncVehicleSignalFlags(veh);
        this.updatePanelUI();
      };

      document.getElementById('vl-sgu-1035').onclick = () => {
        const veh = window.VLVehicleManager?.currentVehicle;
        if (!veh) return;
        this.open1035Modal();
      };

      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        const k = (e.key || '').toLowerCase();
        if ((e.code === 'KeyJ' || k === 'о') && !e.repeat) {
          const veh = window.VLVehicleManager?.currentVehicle;
          if (!veh || !this.hasSguInstalled(veh)) return;
          e.preventDefault();
          e.stopImmediatePropagation();
          this.sguOpen = !this.sguOpen;
          this.updatePanelUI();
        }
      }, true);

      const hookChatRelease = () => {
        if (!window.VLChat || typeof VLChat.addMessage !== 'function') {
          setTimeout(hookChatRelease, 80);
          return;
        }
        if (VLChat.addMessage._sguReleaseHooked) return;
        const origAdd = VLChat.addMessage.bind(VLChat);
        VLChat.addMessage = function (text, color) {
          origAdd(text, color);
          const low = String(text || '').toLowerCase().replace(/ё/g, 'е');
          if (low.includes('продолжайте движение') && low.includes('всего доброго')) {
            VLSguAndTraffic.releaseAllPulledOverCars();
          }
        };
        VLChat.addMessage._sguReleaseHooked = true;
      };
      hookChatRelease();
    },

    open1035Modal() {
      const ov = document.getElementById('vl-1035-overlay');
      const inp = document.getElementById('vl-1035-input');
      if (!ov || !inp) return;
      inp.value = '';
      ov.classList.add('open');
      setTimeout(() => inp.focus(), 30);
    },

    close1035Modal() {
      document.getElementById('vl-1035-overlay')?.classList.remove('open');
    },

    // Универсальный сканер ВСЕХ текущих и будущих модулей трафика во всех районах!
    getAllTrafficSystems() {
      const systems = [];
      if (window.VLKremlinTraffic && Array.isArray(VLKremlinTraffic.cars)) {
        systems.push(VLKremlinTraffic);
      }
      const keys = Object.keys(window);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        if (!k.startsWith('VL') || k === 'VLVehicleManager' || k === 'VLKremlinTraffic') continue;
        const obj = window[k];
        if (obj && typeof obj === 'object' && Array.isArray(obj.cars) && obj.cars.length > 0 && 'x' in obj.cars[0] && 'y' in obj.cars[0]) {
          systems.push(obj);
        }
      }
      return systems;
    },

    getAllTrafficCars() {
      const result = [];
      const systems = this.getAllTrafficSystems();
      for (let s = 0; s < systems.length; s++) {
        const cars = systems[s].cars;
        for (let i = 0; i < cars.length; i++) {
          if (cars[i]) {
            cars[i]._trafficSys = systems[s];
            result.push(cars[i]);
          }
        }
      }
      return result;
    },

    submit1035Order() {
      const inp = document.getElementById('vl-1035-input');
      const rawQuery = (inp?.value || '').trim();
      const query = normPlate(rawQuery);
      this.close1035Modal();
      if (!query) return;

      const veh = window.VLVehicleManager?.currentVehicle;
      const traffic = this.getAllTrafficCars();
      const target = traffic.find((c) => {
        if (!c.plate) c.plate = makeUniqueTrafficPlate();
        const full = normPlate(c.plate.fullText);
        const num = normPlate(c.plate.number);
        return full === query || num === query || full.includes(query);
      });

      if (!target) {
        if (window.VLChat) {
          VLChat.addMessage('[СГУ ЭЛИНА-200] Автомобиль трафика с госномером «' + rawQuery + '» не найден рядом.', '#EF4444');
        }
        return;
      }

      // Звук sgu4.mp3 срабатывает ПОСЛЕ подтверждения номера, когда нарушитель начинает прижиматься!
      if (veh) {
        veh.kryakPulseTimer = 2.4;
        this.playInstantSgu('sounds/sgu4.mp3', false);
        this.syncVehicleSignalFlags(veh);
        this.updatePanelUI();
      }

      target.pulledOver = true;
      const layout = target._trafficSys?.layoutRef;
      const topSidewalk = Number.isFinite(layout?.topSidewalkY2) ? layout.topSidewalkY2 : -150;
      const botSidewalk = Number.isFinite(layout?.botSidewalkY1) ? layout.botSidewalkY1 : 230;
      // Прижимаемся к ближайшей обочине (верхней или нижней)
      target.pullOverTargetY = Math.abs((target.y || 0) - topSidewalk) < Math.abs((target.y || 0) - botSidewalk)
        ? (topSidewalk + 18)
        : (botSidewalk - 18);

      if (window.VLChat) {
        VLChat.addMessage('[СГУ ЭЛИНА-200] Водитель автомобиля [' + target.plate.fullText + '], прижмитесь к обочине и остановитесь!', '#60A5FA');
      }
    },

    releaseAllPulledOverCars() {
      const traffic = this.getAllTrafficCars();
      let released = 0;
      traffic.forEach((c) => {
        if (c.pulledOver) {
          c.pulledOver = false;
          c.pullOverTargetY = null;
          c.curSpeed = c.baseSpeed || 150;
          released++;
        }
      });
      if (released > 0 && window.VLChat) {
        VLChat.addMessage('[Трафик] Остановленный транспорт (' + released + ' ТС) выключил аварийку и продолжил движение по маршруту.', '#4ADE80');
      }
    },

    hookKremlinTrafficAndPlates() {
      // Синхронизируем поиск трафика с car_driving.js для реальных столкновений
      if (window.VLCarDriving) {
        VLCarDriving.discoverTrafficCars = () => this.getAllTrafficCars();
      }

      const hookTrafficRenderers = () => {
        const systems = this.getAllTrafficSystems();
        systems.forEach((sys) => {
          if (typeof sys.render === 'function' && !sys.render._platesHooked) {
            const origRender = sys.render.bind(sys);
            sys.render = function (ctx, toScreenX, toScreenY, viewW, layout) {
              origRender(ctx, toScreenX, toScreenY, viewW, layout);
              const blink = Math.floor(performance.now() / 360) % 2 === 0;
              (this.cars || []).forEach((car) => {
                if (!car) return;
                if (!car.plate) car.plate = makeUniqueTrafficPlate();
                const sx = toScreenX(car.x);
                const sy = toScreenY(car.y);
                if (sx < -160 || sx > viewW + 160) return;

                const topY = sy - 50;
                const plateStr = car.plate.fullText;

                ctx.save();
                ctx.font = '900 8.5px Montserrat, sans-serif';
                const pw = ctx.measureText(plateStr).width + 12;

                ctx.fillStyle = '#f8fafc';
                ctx.strokeStyle = '#090d16';
                ctx.lineWidth = 1.1;
                ctx.beginPath();
                ctx.roundRect(sx - pw * 0.5, topY - 12, pw, 13, 3);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#090d16';
                ctx.textAlign = 'center';
                ctx.fillText(plateStr, sx, topY - 2.5);

                // Если остановлен по 10-35 — мигает аварийка
                if (car.pulledOver && blink) {
                  ctx.globalCompositeOperation = 'lighter';
                  [-55, 55].forEach((ox) => {
                    const g = ctx.createRadialGradient(sx + ox, sy - 14, 1, sx + ox, sy - 14, 16);
                    g.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
                    g.addColorStop(1, 'rgba(245, 158, 11, 0)');
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(sx + ox, sy - 14, 16, 0, Math.PI * 2);
                    ctx.fill();
                  });
                }
                ctx.restore();
              });
            };
            sys.render._platesHooked = true;
          }
        });
      };

      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._trafficBound) return;
        this._trafficBound = true;

        VLBus.on('render:frame', ({ dt }) => {
          hookTrafficRenderers();
          const step = Math.min(0.05, dt || 0.016);
          const vm = window.VLVehicleManager;
          const myVeh = vm?.currentVehicle;

          if (!myVeh || !this.hasSguInstalled(myVeh)) {
            if (this.sguOpen) {
              this.sguOpen = false;
              this.updatePanelUI();
            }
          } else {
            if ((myVeh.kryakPulseTimer || 0) > 0) {
              myVeh.kryakPulseTimer = Math.max(0, myVeh.kryakPulseTimer - step);
              if (myVeh.kryakPulseTimer === 0) this.syncVehicleSignalFlags(myVeh);
            }
            this.updatePanelUI();
          }

          const emergencyActive = Boolean(
            myVeh &&
            this.hasSguInstalled(myVeh) &&
            (myVeh.beaconOn || myVeh.strobeOn || this.activeAudioMode !== 'none' || (myVeh.kryakPulseTimer || 0) > 0)
          );

          const systems = this.getAllTrafficSystems();
          systems.forEach((sys) => {
            const cars = sys.cars || [];
            const layout = sys.layoutRef;
            const roadTop = Number.isFinite(layout?.topSidewalkY2) ? layout.topSidewalkY2 : -150;
            const roadBot = Number.isFinite(layout?.botSidewalkY1) ? layout.botSidewalkY1 : 230;
            const laneH = (roadBot - roadTop) / 8;

            cars.forEach((car) => {
              if (!car) return;
              if (!car.plate) car.plate = makeUniqueTrafficPlate();

              // 1. Машина прижалась к обочине по 10-35
              if (car.pulledOver) {
                const targetY = Number.isFinite(car.pullOverTargetY) ? car.pullOverTargetY : (roadBot - 18);
                const dy = targetY - car.y;
                if (Math.abs(dy) > 1.5) {
                  car.y += Math.sign(dy) * Math.min(Math.abs(dy), 85 * step);
                  car.curSpeed = Math.max(25, (car.curSpeed || 0) * 0.92);
                } else {
                  car.curSpeed = 0;
                }
                return;
              }

              // 2. Перестроение с полосы при включённых спецсигналах (на всех локациях)
              if (emergencyActive && myVeh) {
                const dx = car.x - myVeh.x;
                const dy = car.y - myVeh.y;
                if (Math.abs(dx) < 560 && Math.abs(dy) < laneH * 0.9) {
                  const isRight = car.dir === 'right';
                  const minLane = isRight ? 4 : 0;
                  const maxLane = isRight ? 7 : 3;
                  const candidates = [car.lane - 1, car.lane + 1, car.lane - 2, car.lane + 2]
                    .filter((l) => l >= minLane && l <= maxLane);

                  for (let c = 0; c < candidates.length; c++) {
                    const candLane = candidates[c];
                    const candY = roadTop + (candLane + 0.5) * laneH;
                    if (Math.abs(candY - myVeh.y) < laneH * 1.1) continue;
                    const busy = cars.some(
                      (o) => o !== car && Math.abs(o.y - candY) < laneH * 0.75 && Math.abs(o.x - car.x) < 185
                    );
                    if (!busy) {
                      car.targetLane = candLane;
                      break;
                    }
                  }
                }
              }
            });
          });
        });
      };
      bind();
    },

    registerCommands() {
      const reg = () => {
        if (!window.VLCommands || typeof VLCommands.register !== 'function') {
          setTimeout(reg, 80);
          return;
        }
        VLCommands.register('/cartsgu', '', 'Установить пульт ЭЛИНА - СГУ-200 на текущий автомобиль', (args, chat) => {
          const veh = window.VLVehicleManager?.currentVehicle;
          if (!veh) return chat.addMessage('[Система] Вы должны находиться за рулём автомобиля.', '#EF4444');
          veh.hasSgu = true;
          this.sguOpen = true;
          this.updatePanelUI();
          chat.addMessage('[Тюнинг] Пульт «ЭЛИНА - СГУ-200» установлен. Открыть/закрыть пульт — клавиша [О].', '#38BDF8');
        });
      };
      reg();
    },
  };

  window.VLSguAndTraffic = VLSguAndTraffic;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLSguAndTraffic.init());
  } else {
    VLSguAndTraffic.init();
  }
})();
