(function () {
  'use strict';

  const SAVE_KEY = 'vl_beta03_save_v1';

  const VLBus = {
    _events: {},
    on(event, fn) {
      if (!this._events[event]) this._events[event] = [];
      this._events[event].push(fn);
    },
    off(event, fn) {
      if (!this._events[event]) return;
      this._events[event] = this._events[event].filter((cb) => cb !== fn);
    },
    emit(event, payload) {
      if (!this._events[event]) return;
      this._events[event].forEach((fn) => {
        try {
          fn(payload);
        } catch (err) {
          console.error('[VLBus error]', event, err);
        }
      });
    },
  };

  const MONTHS_RU = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];

  const DAYS_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  const SEASONS_META = {
    winter: { id: 'winter', name: 'Зима', snowCover: 1.0, foliage: 0.0 },
    spring: { id: 'spring', name: 'Весна', snowCover: 0.0, foliage: 0.55 },
    summer: { id: 'summer', name: 'Лето', snowCover: 0.0, foliage: 1.0 },
    autumn: { id: 'autumn', name: 'Осень', snowCover: 0.0, foliage: 0.35 },
  };

  const WEATHER_META = {
    clear: { id: 'clear', name: 'Ясно' },
    cloudy: { id: 'cloudy', name: 'Облачно' },
    snow: { id: 'snow', name: 'Снег' },
    rain: { id: 'rain', name: 'Дождь' },
    fog: { id: 'fog', name: 'Туман' },
  };

  const VLTime = {
    timestampMs: new Date(2027, 0, 1, 11, 0, 0).getTime(),
    timeScale: 30,
    weather: 'clear',
    temperature: -11,
    nextWeatherCheckMs: 0,

    init(savedTime) {
      if (savedTime && typeof savedTime.timestampMs === 'number') {
        this.timestampMs = savedTime.timestampMs;
        this.weather = savedTime.weather || 'clear';
        this.temperature = typeof savedTime.temperature === 'number' ? savedTime.temperature : -11;
      }
      this.nextWeatherCheckMs = this.timestampMs + 3 * 3600 * 1000;
      this.updateEnvironment();
    },

    tick(realDeltaSec) {
      const prevDate = new Date(this.timestampMs);
      const prevHour = prevDate.getHours();
      const prevDay = prevDate.getDate();

      this.timestampMs += realDeltaSec * 1000 * this.timeScale;
      const now = new Date(this.timestampMs);

      if (this.timestampMs >= this.nextWeatherCheckMs) {
        this.rollWeather(now);
        this.nextWeatherCheckMs = this.timestampMs + (3 + Math.floor(Math.random() * 4)) * 3600 * 1000;
      }

      this.updateEnvironment();

      if (now.getHours() !== prevHour) {
        VLBus.emit('time:hour', this.getState());
      }
      if (now.getDate() !== prevDay) {
        VLBus.emit('time:day', this.getState());
      }
    },

    getSeason(monthIndex) {
      if (monthIndex === 11 || monthIndex <= 1) return SEASONS_META.winter;
      if (monthIndex >= 2 && monthIndex <= 4) return SEASONS_META.spring;
      if (monthIndex >= 5 && monthIndex <= 7) return SEASONS_META.summer;
      return SEASONS_META.autumn;
    },

    rollWeather(dateObj) {
      const season = this.getSeason(dateObj.getMonth()).id;
      const r = Math.random();
      if (season === 'winter') {
        this.weather = r < 0.55 ? 'clear' : r < 0.82 ? 'cloudy' : 'snow';
      } else if (season === 'spring') {
        this.weather = r < 0.45 ? 'clear' : r < 0.72 ? 'cloudy' : r < 0.88 ? 'fog' : 'rain';
      } else if (season === 'summer') {
        this.weather = r < 0.48 ? 'clear' : r < 0.72 ? 'cloudy' : r < 0.87 ? 'fog' : 'rain';
      } else {
        this.weather = r < 0.50 ? 'clear' : r < 0.78 ? 'cloudy' : 'rain';
      }
      this.recalcTemperature(dateObj, season);
      VLBus.emit('weather:change', this.getState());
    },

    recalcTemperature(dateObj, seasonId) {
      const hour = dateObj.getHours();
      const dayShift = Math.sin(((hour - 6) / 24) * Math.PI * 2) * 3.5;
      const baseBySeason = { winter: -12, spring: 8, summer: 21, autumn: 9 };
      const weatherOffset = this.weather === 'clear' ? 1.5 : this.weather === 'snow' || this.weather === 'rain' ? -2.0 : 0;
      this.temperature = Math.round(baseBySeason[seasonId] + dayShift + weatherOffset);
    },

    updateEnvironment() {
      const d = new Date(this.timestampMs);
      const season = this.getSeason(d.getMonth());
      const hourFloat = d.getHours() + d.getMinutes() / 60;

      let daylight = 1.0;
      if (hourFloat < 5.5 || hourFloat >= 21.5) {
        daylight = 0.14;
      } else if (hourFloat < 8.0) {
        daylight = 0.14 + ((hourFloat - 5.5) / 2.5) * 0.86;
      } else if (hourFloat >= 18.0) {
        daylight = 1.0 - ((hourFloat - 18.0) / 3.5) * 0.86;
      }

      if (this.weather === 'cloudy' || this.weather === 'fog') daylight *= 0.84;
      if (this.weather === 'rain' || this.weather === 'snow') daylight *= 0.76;

      let skyTint = 'rgba(255, 255, 255, 0)';
      if (hourFloat >= 5.5 && hourFloat < 8.0) {
        skyTint = 'rgba(255, 198, 156, 0.16)';
      } else if (hourFloat >= 18.0 && hourFloat < 21.0) {
        skyTint = 'rgba(255, 152, 118, 0.22)';
      } else if (daylight < 0.35) {
        skyTint = 'rgba(24, 38, 68, 0.58)';
      }

      window.GAME_TIME = {
        hours: d.getHours(),
        minutes: d.getMinutes(),
        daylight,
        isNight: daylight < 0.42,
      };
      window.SEASON = season.id;
      window.GLOBAL_SKY_TINT = skyTint;

      const tintEl = document.getElementById('sky-tint-layer');
      if (tintEl) {
        tintEl.style.backgroundColor = skyTint;
      }
    },

    getState() {
      const d = new Date(this.timestampMs);
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const mo = String(d.getMonth() + 1).padStart(2, '0');
      const yyyy = d.getFullYear();
      const season = this.getSeason(d.getMonth());

      return {
        timestampMs: this.timestampMs,
        timeStr: `${hh}:${mm}`,
        dateStr: `${dd}.${mo}.${yyyy}`,
        dateHuman: `${d.getDate()} ${MONTHS_RU[d.getMonth()]} ${yyyy}`,
        dayOfWeek: DAYS_RU[d.getDay()],
        season: season.id,
        seasonName: season.name,
        weather: this.weather,
        weatherName: WEATHER_META[this.weather]?.name || 'Ясно',
        temperature: this.temperature,
        daylight: window.GAME_TIME ? window.GAME_TIME.daylight : 1,
        isNight: window.GAME_TIME ? window.GAME_TIME.isNight : false,
      };
    },
  };
  const VLFactory = {
    createItem(opts) {
      return {
        uid: 'itm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        id: Number(opts.id) || 0,
        name: opts.name || 'Предмет',
        category: opts.category || 'misc',
        slot: opts.slot || null,
        wear: typeof opts.wear === 'number' ? opts.wear : null,
        shelfLifeSec: typeof opts.shelfLifeSec === 'number' ? opts.shelfLifeSec : null,
        foodState: opts.foodState || null,
        meta: opts.meta || {},
      };
    },

    createDoc(opts) {
      return {
        uid: 'doc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        docType: opts.docType || 'passport',
        title: opts.title || 'Документ',
        series: opts.series || '05 27',
        number: opts.number || String(100000 + Math.floor(Math.random() * 899999)),
        ownerName: opts.ownerName || 'Неизвестно',
        birthDate: opts.birthDate || '01.01.2000',
        gender: opts.gender || 'Муж.',
        issueDate: opts.issueDate || '01.01.2027',
        issuedBy: opts.issuedBy || 'УМВД России по Приморскому краю',
        registration: opts.registration || 'г. Владивосток, ул. Алеутская (без прописки)',
        signature: opts.signature || 'Вишневский',
        extra: opts.extra || {},
      };
    },
  };

  function createDefaultPlayer() {
    const hat = VLFactory.createItem({ id: 1, name: 'Серая классическая шапка', category: 'clothes', slot: 'head', wear: 0 });
    const top = VLFactory.createItem({ id: 2, name: 'Серая классическая толстовка', category: 'clothes', slot: 'top', wear: 0 });
    const pants = VLFactory.createItem({ id: 3, name: 'Чёрные штаны Adidas (3 полоски)', category: 'clothes', slot: 'legs', wear: 0 });
    const shoes = VLFactory.createItem({ id: 4, name: 'Оранжевые зимние ботинки', category: 'clothes', slot: 'feet', wear: 0 });

    const passport = VLFactory.createDoc({
      docType: 'passport',
      title: 'Паспорт гражданина РФ',
      series: '05 26',
      number: '482910',
      ownerName: 'Вишневский Денис Григорьевич',
      birthDate: '31.05.2006',
      gender: 'Муж.',
      issueDate: '15.06.2026',
      issuedBy: 'Отделом УФМС России по Приморскому краю в г. Владивостоке',
      registration: 'г. Владивосток (постоянная регистрация отсутствует)',
      signature: 'Д. Вишневский',
    });

    return {
      fullName: 'Вишневский Денис Григорьевич',
      shortName: 'Денис Вишневский',
      birthDate: '31.05.2006',
      cash: 15000,
      bank: 0,
      health: 100,
      hunger: 85,
      energy: 94,
      bodyTemp: 36.6,
      stamina: 100,
      wanted: 0,
      inInterior: false,
      locationId: 'railway_square',
      locationName: 'Привокзальная площадь',
      x: 0,
      y: 0,
      dir: 'down',
      speed: 125,
      equipped: {
        head: hat,
        top: top,
        legs: pants,
        feet: shoes,
      },
      inventory: [hat, top, pants, shoes],
      documents: [passport],
    };
  }
  const VLInput = {
    keys: {},
    joyVec: { x: 0, y: 0 },
    sprint: false,

    init() {
      window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        this.keys[e.code] = true;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.sprint = true;
        if (e.code === 'KeyE' || e.code === 'Enter') VLBus.emit('input:interact');
      });

      window.addEventListener('keyup', (e) => {
        this.keys[e.code] = false;
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.sprint = false;
      });

      window.addEventListener('blur', () => {
        this.keys = {};
        this.joyVec = { x: 0, y: 0 };
        this.sprint = false;
      });
    },

    setJoystick(x, y) {
      this.joyVec.x = Math.max(-1, Math.min(1, x));
      this.joyVec.y = Math.max(-1, Math.min(1, y));
    },

    getMoveVector() {
      let vx = this.joyVec.x;
      let vy = this.joyVec.y;

      if (this.keys['KeyW'] || this.keys['ArrowUp']) vy -= 1;
      if (this.keys['KeyS'] || this.keys['ArrowDown']) vy += 1;
      if (this.keys['KeyA'] || this.keys['ArrowLeft']) vx -= 1;
      if (this.keys['KeyD'] || this.keys['ArrowRight']) vx += 1;

      const len = Math.hypot(vx, vy);
      if (len > 1) {
        vx /= len;
        vy /= len;
      }
      return { x: vx, y: vy, active: len > 0.05 };
    },
  };

  const VLCore = {
    player: null,
    worldCanvas: null,
    worldCtx: null,
    weatherCanvas: null,
    weatherCtx: null,
    _lastFrameMs: 0,
    _saveTimerSec: 0,
    _activeScene: null,

    init() {
      this.worldCanvas = document.getElementById('world-canvas');
      this.worldCtx = this.worldCanvas.getContext('2d');
      this.weatherCanvas = document.getElementById('weather-canvas');
      this.weatherCtx = this.weatherCanvas.getContext('2d');

      this.resizeCanvases();
      window.addEventListener('resize', () => this.resizeCanvases());

      const saved = this.load();
      VLTime.init(saved?.time || null);
      this.player = saved?.player || createDefaultPlayer();
      VLInput.init();

      VLBus.emit('core:ready', this);

      setTimeout(() => {
        const boot = document.getElementById('boot-screen');
        if (boot) boot.classList.add('hidden');
      }, 650);

      this._lastFrameMs = performance.now();
      requestAnimationFrame((t) => this.loop(t));
    },

    resizeCanvases() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (this.worldCanvas) {
        this.worldCanvas.width = w;
        this.worldCanvas.height = h;
      }
      if (this.weatherCanvas) {
        this.weatherCanvas.width = w;
        this.weatherCanvas.height = h;
      }
      VLBus.emit('viewport:resize', { width: w, height: h });
    },

    registerScene(sceneObj) {
      this._activeScene = sceneObj;
      if (sceneObj && typeof sceneObj.onEnter === 'function') {
        sceneObj.onEnter(this);
      }
    },

    save() {
      try {
        const payload = {
          version: 'beta0.3',
          time: {
            timestampMs: VLTime.timestampMs,
            weather: VLTime.weather,
            temperature: VLTime.temperature,
          },
          player: this.player,
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      } catch (e) {
        console.warn('[VLCore] Save skipped:', e);
      }
    },

    load() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    resetSave() {
      localStorage.removeItem(SAVE_KEY);
      location.reload();
    },

    loop(nowMs) {
      const dt = Math.min(0.1, (nowMs - this._lastFrameMs) / 1000);
      this._lastFrameMs = nowMs;

      VLTime.tick(dt);
      this.updatePlayer(dt);

      this._saveTimerSec += dt;
      if (this._saveTimerSec >= 10) {
        this._saveTimerSec = 0;
        this.save();
      }

      this.render(dt);
      requestAnimationFrame((t) => this.loop(t));
    },

    updatePlayer(dt) {
      const move = VLInput.getMoveVector();
      if (!move.active) return;

      const isRunning = VLInput.sprint && this.player.stamina > 5;
      const mult = isRunning ? 1.55 : 1.0;

      if (isRunning) {
        this.player.stamina = Math.max(0, this.player.stamina - dt * 14);
      } else {
        this.player.stamina = Math.min(100, this.player.stamina + dt * 9);
      }

      const nextX = this.player.x + move.x * this.player.speed * mult * dt;
      const nextY = this.player.y + move.y * this.player.speed * mult * dt;

      if (Math.abs(move.x) > Math.abs(move.y)) {
        this.player.dir = move.x > 0 ? 'right' : 'left';
      } else {
        this.player.dir = move.y > 0 ? 'down' : 'up';
      }

      if (this._activeScene && typeof this._activeScene.canMoveTo === 'function') {
        if (this._activeScene.canMoveTo(nextX, this.player.y)) this.player.x = nextX;
        if (this._activeScene.canMoveTo(this.player.x, nextY)) this.player.y = nextY;
      } else {
        this.player.x = nextX;
        this.player.y = nextY;
      }
    },

    render(dt) {
      const w = this.worldCanvas.width;
      const h = this.worldCanvas.height;
      this.worldCtx.clearRect(0, 0, w, h);

      if (this._activeScene && typeof this._activeScene.render === 'function') {
        this._activeScene.render(this.worldCtx, w, h, dt, this);
      } else {
        const grad = this.worldCtx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#4f93e6');
        grad.addColorStop(1, '#d7e6f7');
        this.worldCtx.fillStyle = grad;
        this.worldCtx.fillRect(0, 0, w, h);
      }

      VLBus.emit('render:frame', {
        worldCtx: this.worldCtx,
        weatherCtx: this.weatherCtx,
        width: w,
        height: h,
        dt,
      });
    },
  };

  window.VLBus = VLBus;
  window.VLTime = VLTime;
  window.VLFactory = VLFactory;
  window.VLInput = VLInput;
  window.VLCore = VLCore;

  window.addEventListener('DOMContentLoaded', () => VLCore.init());
})();
