(function () {
  'use strict';

  // ЖЁСТКИЙ ПЕРЕХВАТ КЛАВИАТУРЫ (capture: true):
  // 1) Снимаем открытие чата с русской "У" (KeyE)
  // 2) Назначаем открытие чата строго на русскую "Е" (KeyT)
  window.addEventListener('keydown', (e) => {
    const el = document.activeElement;
    const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
    if (isTyping) return;

    const k = (e.key || '').toLowerCase();

    // Блокируем русскую "У" (физическая KeyE), чтобы она не открывала чат в chat_and_map.js
    if (e.code === 'KeyE' || k === 'у') {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    // Открываем чат строго по русской "Е" (физическая KeyT)
    if (e.code === 'KeyT' || k === 'е') {
      if (window.VLChat && !VLChat.isOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        VLChat.open();
      }
    }
  }, true);

  const VLWorld = {
    bgMode: 'city', // 'city' | 'bridge' | 'hills'
    camX: 0,
    camY: 0,
    minY: -580,
    sidewalkEndY: 95,
    roadEndY: 335,
    fenceY: 348,

    surface: {
      snow: 0.72,
      wetness: 0.0,
      roadSlush: 0.45,
      leaves: 0.0,
    },

    tilePatternDay: null,
    tilePatternNight: null,
    ridgeFarPoints: [],
    ridgeMidPoints: [],
    ridgeNearPoints: [],
    clouds: [],
    stars: [],
    buildingsBack: [],
    buildingsFront: [],
    particles: [],
    puddles: [],
    autumnLeaves: [],
    lightning: { alpha: 0, bolt: [], nextTimer: 4 },

    sanitizePlayerCoords() {
      if (!window.VLCore || !VLCore.player) return;
      const p = VLCore.player;
      if (!Number.isFinite(p.x)) p.x = 0;
      if (!Number.isFinite(p.y)) p.y = 0;
      if (!Number.isFinite(p.z)) p.z = 0;
      if (!Number.isFinite(p.speed) || p.speed <= 0) p.speed = 125;
      if (!Number.isFinite(p.baseSpeed) || p.baseSpeed <= 0) p.baseSpeed = 125;
    },

    buildSmoothCobblePattern(isNight) {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');

      // Базовый цвет гранитной брусчатки без шума
      g.fillStyle = isNight ? '#212b38' : '#7d8896';
      g.fillRect(0, 0, 256, 256);

      const cols = 4;
      const rows = 8;
      const w = 256 / cols; // 64
      const h = 256 / rows; // 32

      for (let r = 0; r < rows; r++) {
        const shift = (r % 2) * (w * 0.5);
        for (let col = -1; col <= cols; col++) {
          const x = col * w + shift;
          const y = r * h;

          // Лёгкая естественная вариация оттенка гранитного камня
          const tone = ((r * 7 + col * 13 + 5) % 5) - 2;
          const baseR = (isNight ? 36 : 128) + tone * 2;
          const baseG = (isNight ? 46 : 139) + tone * 2;
          const baseB = (isNight ? 59 : 153) + tone * 2;

          const stoneGrad = g.createLinearGradient(x, y + 1, x, y + h - 1);
          stoneGrad.addColorStop(0, `rgb(${baseR + 7}, ${baseG + 7}, ${baseB + 8})`);
          stoneGrad.addColorStop(0.5, `rgb(${baseR}, ${baseG}, ${baseB})`);
          stoneGrad.addColorStop(1, `rgb(${baseR - 8}, ${baseG - 8}, ${baseB - 7})`);

          g.fillStyle = stoneGrad;
          g.fillRect(x + 1.5, y + 1.5, w - 3, h - 3);

          // Мягкая верхняя фаска плитки
          g.fillStyle = isNight ? 'rgba(140, 175, 215, 0.08)' : 'rgba(255, 255, 255, 0.22)';
          g.fillRect(x + 2, y + 1.5, w - 4, 1.2);
        }
      }

      return g.createPattern(c, 'repeat');
    },

    attachToCore() {
      if (!window.VLCore) return;
      if (!VLCore.player) {
        setTimeout(() => this.attachToCore(), 30);
        return;
      }
      this.sanitizePlayerCoords();
      VLCore.player.locationId = 'vladivostok_embankment';
      VLCore.player.locationName = 'Набережная проспекта';
      VLCore.registerScene(this);

      const locText = document.getElementById('vl-minimap-loc-text');
      if (locText) {
        locText.textContent = VLCore.player.locationName;
      }

      if (window.VLHud && typeof VLHud.registerMapPoint === 'function') {
        VLHud.registerMapPoint({
          id: 'embankment_start',
          name: 'Набережная проспекта',
          x: 0,
          y: 0,
          color: '#4DA8FF',
        });
      }
    },

    init() {
      this.tilePatternDay = this.buildSmoothCobblePattern(false);
      this.tilePatternNight = this.buildSmoothCobblePattern(true);
      this.generateStaticDecor();
      this.registerCommands();
      this.bindSeasonSync();

      if (window.VLBus) {
        VLBus.on('core:ready', () => this.attachToCore());
      }
      this.attachToCore();
    },

    bindSeasonSync() {
      const normalizeWeatherForSeason = () => {
        if (!window.VLTime) return;
        const d = new Date(VLTime.timestampMs);
        const seasonId = VLTime.getSeason(d.getMonth()).id;
        if (seasonId === 'winter' && VLTime.weather === 'rain') {
          VLTime.weather = 'snow';
          VLTime.recalcTemperature(d, seasonId);
          VLTime.updateEnvironment();
        } else if (seasonId !== 'winter' && VLTime.weather === 'snow') {
          VLTime.weather = 'rain';
          VLTime.recalcTemperature(d, seasonId);
          VLTime.updateEnvironment();
        }
      };

      if (window.VLBus) {
        VLBus.on('weather:change', normalizeWeatherForSeason);
        VLBus.on('time:day', normalizeWeatherForSeason);
      }
    },
    registerCommands() {
      if (!window.VLCommands) return;

      VLCommands.register('/bg', '[city|bridge|hills]', 'Сменить панораму горизонта (город / мост / сопки)', (args, chat) => {
        const raw = (args[0] || '').toLowerCase();
        const map = {
          city: 'city', 'город': 'city',
          bridge: 'bridge', 'мост': 'bridge',
          hills: 'hills', 'сопки': 'hills',
        };
        const chosen = map[raw];
        if (!chosen) {
          return chat.addMessage('Доступные панорамы: /bg city (город), /bg bridge (Золотой мост), /bg hills (сопки)', '#7CC4FF');
        }
        this.bgMode = chosen;
        const names = { city: 'Город и небоскрёбы', bridge: 'Море и Золотой мост', hills: 'Приморские сопки' };
        chat.addMessage(`Панорама горизонта изменена: ${names[chosen]}`, '#58D68D');
      });

      VLCommands.register('/season', '[зима|весна|лето|осень]', 'Сменить время года и состояние природы', (args, chat) => {
        const raw = (args[0] || '').toLowerCase();
        const map = {
          'зима': { id: 'winter', month: 0, name: 'Зима' },
          'winter': { id: 'winter', month: 0, name: 'Зима' },
          'весна': { id: 'spring', month: 3, name: 'Весна' },
          'spring': { id: 'spring', month: 3, name: 'Весна' },
          'лето': { id: 'summer', month: 6, name: 'Лето' },
          'summer': { id: 'summer', month: 6, name: 'Лето' },
          'осень': { id: 'autumn', month: 9, name: 'Осень' },
          'autumn': { id: 'autumn', month: 9, name: 'Осень' },
        };
        const target = map[raw];
        if (!target) {
          return chat.addMessage('Использование: /season [зима | весна | лето | осень]', '#7CC4FF');
        }

        const d = new Date(VLTime.timestampMs);
        d.setMonth(target.month);
        VLTime.timestampMs = d.getTime();

        if (target.id === 'winter') {
          if (VLTime.weather === 'rain') VLTime.weather = 'snow';
          this.surface.snow = 0.85;
          this.surface.roadSlush = 0.55;
          this.surface.wetness = 0.0;
          this.surface.leaves = 0.0;
        } else if (target.id === 'spring') {
          if (VLTime.weather === 'snow') VLTime.weather = 'clear';
          this.surface.snow = 0.06;
          this.surface.roadSlush = 0.12;
          this.surface.wetness = 0.35;
          this.surface.leaves = 0.0;
        } else if (target.id === 'summer') {
          if (VLTime.weather === 'snow') VLTime.weather = 'clear';
          this.surface.snow = 0.0;
          this.surface.roadSlush = 0.0;
          this.surface.wetness = VLTime.weather === 'rain' ? 0.85 : 0.0;
          this.surface.leaves = 0.0;
        } else if (target.id === 'autumn') {
          if (VLTime.weather === 'snow') VLTime.weather = 'rain';
          this.surface.snow = 0.0;
          this.surface.roadSlush = 0.0;
          this.surface.wetness = VLTime.weather === 'rain' ? 0.85 : 0.15;
          this.surface.leaves = 0.9;
        }

        VLTime.recalcTemperature(d, target.id);
        VLTime.updateEnvironment();
        chat.addMessage(`Установлен сезон: ${target.name} (${VLTime.getState().dateStr})`, '#58D68D');
      });
    },

    updateSurfacePhysics(dt) {
      if (!window.VLTime) return;
      const d = new Date(VLTime.timestampMs);
      const seasonId = VLTime.getSeason(d.getMonth()).id;
      const weather = VLTime.weather;

      if (seasonId === 'winter' && weather === 'rain') {
        VLTime.weather = 'snow';
        VLTime.recalcTemperature(d, seasonId);
      } else if (seasonId !== 'winter' && weather === 'snow') {
        VLTime.weather = 'rain';
        VLTime.recalcTemperature(d, seasonId);
      }

      const activeWeather = VLTime.weather;

      if (activeWeather === 'snow') {
        this.surface.snow = Math.min(1.0, this.surface.snow + dt * 0.035);
        this.surface.roadSlush = Math.min(0.95, this.surface.roadSlush + dt * 0.03);
        this.surface.wetness = Math.max(0, this.surface.wetness - dt * 0.02);
      } else if (activeWeather === 'rain') {
        this.surface.wetness = Math.min(1.0, this.surface.wetness + dt * 0.06);
        this.surface.snow = Math.max(0, this.surface.snow - dt * 0.05);
      } else {
        this.surface.wetness = Math.max(0, this.surface.wetness - dt * 0.012);
        if (seasonId === 'winter') {
          this.surface.snow = Math.max(0.45, this.surface.snow - dt * 0.002);
          this.surface.roadSlush = Math.max(0.25, this.surface.roadSlush - dt * 0.004);
        } else {
          this.surface.snow = Math.max(0, this.surface.snow - dt * 0.025);
          this.surface.roadSlush = Math.max(0, this.surface.roadSlush - dt * 0.025);
        }
      }

      if (seasonId === 'autumn') {
        this.surface.leaves = Math.min(1.0, this.surface.leaves + dt * 0.015);
      } else {
        this.surface.leaves = Math.max(0, this.surface.leaves - dt * 0.03);
      }
    },

    buildMountainProfile(count, minH, maxH, seed) {
      const pts = [];
      let cur = (minH + maxH) * 0.5;
      for (let i = 0; i < count; i++) {
        const wave = Math.sin(i * 0.55 + seed) * 0.5 + Math.cos(i * 1.25 + seed * 1.7) * 0.35 + Math.sin(i * 2.4 + seed * 0.4) * 0.15;
        cur = minH + ((wave + 1) * 0.5) * (maxH - minH);
        pts.push(Math.round(cur));
      }
      return pts;
    },

    generateStaticDecor() {
      // Рельефные ломаные профили сопок (дальний, средний и ближний план)
      this.ridgeFarPoints = this.buildMountainProfile(48, 42, 118, 1.3);
      this.ridgeMidPoints = this.buildMountainProfile(48, 28, 86, 4.1);
      this.ridgeNearPoints = this.buildMountainProfile(48, 16, 54, 7.8);

      this.stars = [];
      for (let i = 0; i < 120; i++) {
        this.stars.push({
          rx: Math.random(),
          ry: Math.random() * 0.85,
          size: 0.6 + Math.random() * 1.3,
          phase: Math.random() * Math.PI * 2,
        });
      }

      this.clouds = [];
      for (let i = 0; i < 12; i++) {
        this.clouds.push({
          x: i * 260 - 400,
          y: 24 + (i % 4) * 34,
          w: 180 + (i % 3) * 75,
          h: 36 + (i % 2) * 16,
          speed: 6 + (i % 4) * 3,
        });
      }

      this.buildingsBack = [];
      for (let i = 0; i < 36; i++) {
        this.buildingsBack.push({
          w: 44 + (i % 4) * 14,
          h: 48 + (i % 6) * 16,
          seed: i * 11 + 3,
        });
      }

      this.buildingsFront = [];
      for (let i = 0; i < 24; i++) {
        const isTower = i % 3 === 0;
        const w = isTower ? 54 + (i % 3) * 12 : 76 + (i % 4) * 16;
        const h = isTower ? 112 + (i % 4) * 20 : 54 + (i % 3) * 14;
        this.buildingsFront.push({
          w,
          h,
          sideW: Math.round(w * 0.24),
          isTower,
          spire: isTower && i % 6 === 0,
          neonColor: i % 4 === 0 ? '#38a8ff' : (i % 4 === 2 ? '#58e6d9' : null),
          seed: i * 23 + 7,
        });
      }

      this.particles = [];
      for (let i = 0; i < 160; i++) {
        this.particles.push({
          x: Math.random() * 1920,
          y: Math.random() * 1080,
          speedY: 95 + Math.random() * 185,
          speedX: -24 + Math.random() * 14,
          size: 1.4 + Math.random() * 2.1,
          sway: Math.random() * Math.PI * 2,
        });
      }

      this.puddles = [
        { ox: 120, wy: -180, rx: 56, ry: 15 },
        { ox: 360, wy: -45, rx: 72, ry: 18 },
        { ox: 640, wy: -260, rx: 48, ry: 13 },
        { ox: 810, wy: 25, rx: 62, ry: 16 },
        { ox: 220, wy: 150, rx: 78, ry: 17 },
        { ox: 550, wy: 250, rx: 86, ry: 19 },
        { ox: 840, wy: 185, rx: 64, ry: 14 },
      ];

      const leafColors = ['#d97724', '#c94a28', '#e3a832', '#9e3820', '#b8651e'];
      this.autumnLeaves = [];
      for (let i = 0; i < 55; i++) {
        this.autumnLeaves.push({
          ox: (i * 47 + (i % 5) * 19) % 600,
          wy: -520 + ((i * 43) % 600),
          rot: (i * 1.1) % (Math.PI * 2),
          size: 3.4 + (i % 3) * 1.3,
          color: leafColors[i % leafColors.length],
          windFactor: (i % 4 === 0) ? 1 : 0,
        });
      }
    },

    canMoveTo(x, y) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
      if (y < this.minY) return false;
      if (y > this.fenceY - 12) return false;
      return true;
    },
    getSkyPalette(hours, minutes, weather) {
      const t = hours + minutes / 60;
      let top = '#1a5ba8';
      let mid = '#4c95e0';
      let hor = '#b8daf8';

      if (t < 5.5 || t >= 21.5) {
        top = '#050b18';
        mid = '#0b182e';
        hor = '#162b4a';
      } else if (t < 8.0) {
        top = '#18345e';
        mid = '#6276a6';
        hor = '#f0a275';
      } else if (t >= 18.0 && t < 21.5) {
        top = '#15284d';
        mid = '#665685';
        hor = '#e68460';
      }

      if (weather === 'cloudy' || weather === 'fog') {
        top = this.blendHex(top, '#384452', 0.5);
        mid = this.blendHex(mid, '#586675', 0.5);
        hor = this.blendHex(hor, '#82909e', 0.5);
      } else if (weather === 'rain' || weather === 'snow') {
        top = this.blendHex(top, '#202936', 0.65);
        mid = this.blendHex(mid, '#384352', 0.65);
        hor = this.blendHex(hor, '#576473', 0.65);
      }

      return { top, mid, hor };
    },

    blendHex(hexA, hexB, ratio) {
      const a = parseInt(hexA.slice(1), 16);
      const b = parseInt(hexB.slice(1), 16);
      const r = Math.round(((a >> 16) & 255) * (1 - ratio) + ((b >> 16) & 255) * ratio);
      const g = Math.round(((a >> 8) & 255) * (1 - ratio) + ((b >> 8) & 255) * ratio);
      const bl = Math.round((a & 255) * (1 - ratio) + (b & 255) * ratio);
      return `rgb(${r}, ${g}, ${bl})`;
    },

    renderSky(ctx, w, horizonY, dt) {
      const tState = window.VLTime ? VLTime.getState() : { weather: 'clear', daylight: 1, isNight: false };
      const d = window.VLTime ? new Date(VLTime.timestampMs) : new Date(2027, 0, 1, 11, 0);
      const hours = d.getHours();
      const minutes = d.getMinutes();
      const hourFloat = hours + minutes / 60;
      const weather = tState.weather;

      const pal = this.getSkyPalette(hours, minutes, weather);
      const grad = ctx.createLinearGradient(0, 0, 0, horizonY);
      grad.addColorStop(0, pal.top);
      grad.addColorStop(0.62, pal.mid);
      grad.addColorStop(1, pal.hor);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, horizonY + 4);

      if (tState.daylight < 0.45 && weather !== 'rain' && weather !== 'snow') {
        const starAlpha = Math.max(0, (0.45 - tState.daylight) * 2.1);
        const nowSec = performance.now() / 1000;
        this.stars.forEach((st) => {
          const twinkle = 0.6 + 0.4 * Math.sin(nowSec * 2.2 + st.phase);
          ctx.fillStyle = `rgba(225, 242, 255, ${(starAlpha * twinkle).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(st.rx * w, st.ry * horizonY, st.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (hourFloat >= 6.0 && hourFloat <= 19.5) {
        const sunProg = (hourFloat - 6.0) / 13.5;
        const sunX = w * (0.18 + sunProg * 0.64);
        const sunY = horizonY * (0.82 - Math.sin(sunProg * Math.PI) * 0.56);
        const sunAlpha = weather === 'clear' ? 1.0 : weather === 'cloudy' ? 0.35 : 0.12;

        const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 115);
        glow.addColorStop(0, `rgba(255, 252, 230, ${(0.95 * sunAlpha).toFixed(2)})`);
        glow.addColorStop(0.3, `rgba(255, 226, 165, ${(0.38 * sunAlpha).toFixed(2)})`);
        glow.addColorStop(1, 'rgba(255, 226, 165, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 115, 0, Math.PI * 2);
        ctx.fill();

        if (sunAlpha > 0.25) {
          ctx.fillStyle = `rgba(255, 254, 242, ${sunAlpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sunX, sunY, 16, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const moonX = w * 0.48;
        const moonY = horizonY * 0.35;
        const moonAlpha = weather === 'clear' ? 0.95 : 0.26;

        const mGlow = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 85);
        mGlow.addColorStop(0, `rgba(195, 222, 255, ${(0.45 * moonAlpha).toFixed(2)})`);
        mGlow.addColorStop(0.45, `rgba(130, 175, 235, ${(0.16 * moonAlpha).toFixed(2)})`);
        mGlow.addColorStop(1, 'rgba(130, 175, 235, 0)');
        ctx.fillStyle = mGlow;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 85, 0, Math.PI * 2);
        ctx.fill();

        const discGrad = ctx.createRadialGradient(moonX - 4, moonY - 4, 2, moonX, moonY, 15);
        discGrad.addColorStop(0, `rgba(248, 252, 255, ${moonAlpha.toFixed(2)})`);
        discGrad.addColorStop(1, `rgba(198, 216, 238, ${moonAlpha.toFixed(2)})`);
        ctx.fillStyle = discGrad;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 15, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(150, 172, 198, ${(0.38 * moonAlpha).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(moonX - 4, moonY - 3, 3.2, 0, Math.PI * 2);
        ctx.arc(moonX + 5, moonY + 2, 2.3, 0, Math.PI * 2);
        ctx.arc(moonX - 1, moonY + 5, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      const span = w + 560;
      this.clouds.forEach((cl) => {
        cl.x += cl.speed * dt;
        const screenX = (((cl.x - this.camX * 0.08) % span) + span) % span - 280;
        const isStorm = weather === 'rain' || weather === 'snow' || weather === 'cloudy';

        const clGrad = ctx.createLinearGradient(screenX, cl.y - cl.h * 0.5, screenX, cl.y + cl.h * 0.5);
        if (isStorm) {
          clGrad.addColorStop(0, tState.isNight ? 'rgba(54, 68, 86, 0.72)' : 'rgba(135, 148, 165, 0.75)');
          clGrad.addColorStop(1, tState.isNight ? 'rgba(20, 28, 38, 0.82)' : 'rgba(65, 76, 90, 0.78)');
        } else {
          clGrad.addColorStop(0, tState.isNight ? 'rgba(68, 95, 132, 0.34)' : 'rgba(255, 255, 255, 0.74)');
          clGrad.addColorStop(1, tState.isNight ? 'rgba(28, 44, 68, 0.25)' : 'rgba(205, 224, 245, 0.45)');
        }

        ctx.fillStyle = clGrad;
        ctx.beginPath();
        ctx.ellipse(screenX, cl.y, cl.w * 0.5, cl.h * 0.44, 0, 0, Math.PI * 2);
        ctx.ellipse(screenX - cl.w * 0.25, cl.y + 4, cl.w * 0.34, cl.h * 0.36, 0, 0, Math.PI * 2);
        ctx.ellipse(screenX + cl.w * 0.27, cl.y + 5, cl.w * 0.36, cl.h * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      if (weather === 'rain') {
        this.lightning.nextTimer -= dt;
        if (this.lightning.nextTimer <= 0) {
          this.lightning.nextTimer = 3.5 + Math.random() * 6.5;
          this.lightning.alpha = 0.95;
          const bx = w * (0.15 + Math.random() * 0.7);
          const pts = [{ x: bx, y: 12 }];
          let curX = bx;
          let curY = 12;
          while (curY < horizonY - 12) {
            curX += (Math.random() - 0.5) * 34;
            curY += 16 + Math.random() * 18;
            pts.push({ x: curX, y: Math.min(horizonY - 8, curY) });
          }
          this.lightning.bolt = pts;
        }
      }

      if (this.lightning.alpha > 0.01) {
        ctx.fillStyle = `rgba(210, 232, 255, ${(this.lightning.alpha * 0.28).toFixed(2)})`;
        ctx.fillRect(0, 0, w, horizonY);

        ctx.strokeStyle = `rgba(235, 248, 255, ${this.lightning.alpha.toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = '#7cc4ff';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        this.lightning.bolt.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
        ctx.shadowBlur = 0;
        this.lightning.alpha = Math.max(0, this.lightning.alpha - dt * 3.2);
      }
    },
    drawMountainLayer(ctx, w, horizonY, points, stepX, parallax, fillTop, fillBot, ridgeSnowColor) {
      const count = points.length;
      const startIdx = Math.floor((this.camX * parallax - stepX * 2) / stepX);
      const endIdx = Math.ceil((this.camX * parallax + w + stepX * 2) / stepX);

      const grad = ctx.createLinearGradient(0, horizonY - 120, 0, horizonY);
      grad.addColorStop(0, fillTop);
      grad.addColorStop(1, fillBot);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-stepX, horizonY);
      for (let i = startIdx; i <= endIdx; i++) {
        const hVal = points[((i % count) + count) % count];
        const sx = i * stepX - this.camX * parallax;
        ctx.lineTo(sx, horizonY - hVal);
      }
      ctx.lineTo((endIdx + 1) * stepX - this.camX * parallax, horizonY);
      ctx.closePath();
      ctx.fill();

      // Светотеневые грани склонов сопок (объёмный горный рельеф)
      for (let i = startIdx; i < endIdx; i++) {
        const h1 = points[((i % count) + count) % count];
        const h2 = points[(((i + 1) % count) + count) % count];
        const x1 = i * stepX - this.camX * parallax;
        const x2 = (i + 1) * stepX - this.camX * parallax;
        const y1 = horizonY - h1;
        const y2 = horizonY - h2;

        // Если склон спускается вправо — освещённая грань, если поднимается — теневой склон
        ctx.fillStyle = h2 > h1 ? 'rgba(8, 16, 28, 0.16)' : 'rgba(235, 246, 255, 0.12)';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo((x1 + x2) * 0.5, horizonY);
        ctx.closePath();
        ctx.fill();

        if (ridgeSnowColor) {
          ctx.strokeStyle = ridgeSnowColor;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(x1, y1 + 1);
          ctx.lineTo(x2, y2 + 1);
          ctx.stroke();
        }
      }
    },

    renderHorizonPanorama(ctx, w, horizonY) {
      const tState = window.VLTime ? VLTime.getState() : { isNight: false, season: 'winter' };
      const isNight = tState.isNight;
      const season = tState.season;

      // 3-слойные рельефные сопки Владивостока
      const snowCap = this.surface.snow > 0.28
        ? (isNight ? 'rgba(175, 208, 240, 0.32)' : 'rgba(248, 252, 255, 0.85)')
        : null;

      if (isNight) {
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeFarPoints, 78, 0.09, '#162742', '#0d182b', snowCap);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeMidPoints, 64, 0.15, '#111e33', '#09111f', snowCap);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeNearPoints, 52, 0.22, '#0c1626', '#060c17', null);
      } else if (season === 'winter') {
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeFarPoints, 78, 0.09, '#9bb4d1', '#6f89a8', snowCap);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeMidPoints, 64, 0.15, '#7c97b5', '#526c8a', snowCap);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeNearPoints, 52, 0.22, '#5a7491', '#3b516b', snowCap);
      } else if (season === 'autumn') {
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeFarPoints, 78, 0.09, '#a6764e', '#754e2f', null);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeMidPoints, 64, 0.15, '#8f582e', '#5e3619', null);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeNearPoints, 52, 0.22, '#6e3f1d', '#472710', null);
      } else {
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeFarPoints, 78, 0.09, '#5e8878', '#3c5e52', null);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeMidPoints, 64, 0.15, '#427058', '#294a39', null);
        this.drawMountainLayer(ctx, w, horizonY, this.ridgeNearPoints, 52, 0.22, '#2d543f', '#1b3628', null);
      }

      if (this.bgMode === 'city') {
        const backStep = 64;
        const bStart = Math.floor((this.camX * 0.24 - 100) / backStep);
        const bEnd = Math.ceil((this.camX * 0.24 + w + 100) / backStep);
        for (let i = bStart; i <= bEnd; i++) {
          const b = this.buildingsBack[((i % 36) + 36) % 36];
          const bx = i * backStep - this.camX * 0.24;
          const by = horizonY - b.h;
          ctx.fillStyle = isNight ? '#0d1829' : '#566f8a';
          ctx.fillRect(bx, by, b.w, b.h);
        }

        const frontStep = 108;
        const fStart = Math.floor((this.camX * 0.34 - 140) / frontStep);
        const fEnd = Math.ceil((this.camX * 0.34 + w + 140) / frontStep);

        for (let i = fStart; i <= fEnd; i++) {
          const b = this.buildingsFront[((i % 24) + 24) % 24];
          const bx = i * frontStep - this.camX * 0.34;
          const by = horizonY - b.h;
          const frontW = b.w - b.sideW;

          const fGrad = ctx.createLinearGradient(bx, by, bx, horizonY);
          if (isNight) {
            fGrad.addColorStop(0, b.isTower ? '#182b47' : '#132238');
            fGrad.addColorStop(1, '#09111f');
          } else {
            fGrad.addColorStop(0, b.isTower ? '#5b7ea3' : '#698099');
            fGrad.addColorStop(1, '#3b5169');
          }
          ctx.fillStyle = fGrad;
          ctx.fillRect(bx, by, frontW, b.h);

          ctx.fillStyle = isNight ? '#070e1a' : '#2a3b4f';
          ctx.fillRect(bx + frontW, by + 3, b.sideW, b.h - 3);

          ctx.fillStyle = isNight ? '#243c5e' : '#85a2bf';
          ctx.fillRect(bx - 1, by - 2, frontW + 2, 3);
          if (this.surface.snow > 0.3) {
            ctx.fillStyle = isNight ? 'rgba(185, 212, 240, 0.55)' : 'rgba(248, 252, 255, 0.9)';
            ctx.fillRect(bx - 1, by - 4, frontW + 2, 2.5);
          }

          if (b.spire) {
            const sx = bx + frontW * 0.5;
            ctx.strokeStyle = isNight ? '#58a8ff' : '#89a8c7';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(sx, by - 2);
            ctx.lineTo(sx, by - 22);
            ctx.stroke();

            if (isNight) {
              ctx.fillStyle = '#ff3352';
              ctx.beginPath();
              ctx.arc(sx, by - 23, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const cols = Math.floor((frontW - 8) / 7);
          const rows = Math.floor((b.h - 10) / 8);
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const hash = (b.seed + r * 17 + c * 11) % 13;
              if (isNight) {
                if (hash > 4) continue;
                ctx.fillStyle = hash % 2 === 0 ? 'rgba(255, 226, 155, 0.72)' : 'rgba(135, 208, 255, 0.68)';
              } else {
                ctx.fillStyle = hash % 3 === 0 ? 'rgba(205, 236, 255, 0.48)' : 'rgba(26, 42, 62, 0.42)';
              }
              ctx.fillRect(bx + 5 + c * 7, by + 6 + r * 8, 4.5, 5);
            }
          }

          if (isNight && b.neonColor) {
            ctx.fillStyle = b.neonColor;
            ctx.fillRect(bx + 6, horizonY - 14, frontW - 12, 2.5);
          }
        }
      } else if (this.bgMode === 'bridge') {
        const bayH = 30;
        const bayGrad = ctx.createLinearGradient(0, horizonY - bayH, 0, horizonY);
        bayGrad.addColorStop(0, isNight ? '#0a2240' : '#2a69a8');
        bayGrad.addColorStop(1, isNight ? '#061428' : '#1b4b80');
        ctx.fillStyle = bayGrad;
        ctx.fillRect(0, horizonY - bayH, w, bayH);

        const bridgePeriod = 980;
        const shift = ((this.camX * 0.25) % bridgePeriod + bridgePeriod) % bridgePeriod;
        for (let base = -shift; base < w + bridgePeriod; base += bridgePeriod) {
          const p1x = base + 220;
          const p2x = base + 680;
          const deckY = horizonY - 36;
          const topY = horizonY - 134;

          ctx.strokeStyle = isNight ? '#4682c4' : '#dce8f5';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(base, horizonY - 16);
          ctx.quadraticCurveTo((p1x + p2x) / 2, deckY - 12, base + bridgePeriod, horizonY - 16);
          ctx.stroke();

          [p1x, p2x].forEach((px) => {
            ctx.strokeStyle = isNight ? '#8cc4ff' : '#eef5fc';
            ctx.lineWidth = 3.8;
            ctx.beginPath();
            ctx.moveTo(px - 17, horizonY - 2);
            ctx.lineTo(px, topY);
            ctx.lineTo(px + 17, horizonY - 2);
            ctx.moveTo(px - 10, deckY);
            ctx.lineTo(px + 10, deckY);
            ctx.stroke();

            ctx.strokeStyle = isNight ? 'rgba(115, 188, 255, 0.45)' : 'rgba(240, 248, 255, 0.65)';
            ctx.lineWidth = 0.9;
            for (let v = 1; v <= 7; v++) {
              const offset = v * 24;
              ctx.beginPath();
              ctx.moveTo(px, topY + v * 5);
              ctx.lineTo(px - offset, deckY + 2);
              ctx.moveTo(px, topY + v * 5);
              ctx.lineTo(px + offset, deckY + 2);
              ctx.stroke();
            }
          });
        }
      } else {
        // Режим 'hills' — телевышка на Орлиной сопке и маяк на мысе
        const tx = (((460 - this.camX * 0.2) % (w + 500)) + (w + 500)) % (w + 500) - 250;
        ctx.strokeStyle = isNight ? '#7cc4ff' : '#3a526b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(tx - 14, horizonY - 58);
        ctx.lineTo(tx, horizonY - 152);
        ctx.lineTo(tx + 14, horizonY - 58);
        ctx.moveTo(tx - 8, horizonY - 95);
        ctx.lineTo(tx + 8, horizonY - 95);
        ctx.stroke();
        if (isNight) {
          ctx.fillStyle = '#ff2e4c';
          ctx.beginPath();
          ctx.arc(tx, horizonY - 154, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const hazeGrad = ctx.createLinearGradient(0, horizonY - 20, 0, horizonY + 4);
      hazeGrad.addColorStop(0, 'rgba(140, 180, 225, 0)');
      hazeGrad.addColorStop(1, isNight ? 'rgba(16, 28, 48, 0.48)' : 'rgba(205, 226, 246, 0.42)');
      ctx.fillStyle = hazeGrad;
      ctx.fillRect(0, horizonY - 20, w, 24);
    },
    renderPuddlesAndReflections(ctx, w, horizonY, toScreenY, isNight, isRaining) {
      if (this.surface.wetness <= 0.05) return;
      const wet = this.surface.wetness;
      const nowSec = performance.now() / 1000;
      const period = 900;
      const startBlock = Math.floor((this.camX - w / 2 - 200) / period) * period;
      const endBlock = this.camX + w / 2 + 200;

      for (let bx = startBlock; bx <= endBlock; bx += period) {
        this.puddles.forEach((pd, idx) => {
          const sx = w / 2 + (bx + pd.ox - this.camX);
          const sy = toScreenY(pd.wy);
          if (sy + pd.ry < horizonY || sy - pd.ry > ctx.canvas.height) return;

          const rx = pd.rx * (0.55 + wet * 0.45);
          const ry = pd.ry * (0.55 + wet * 0.45);

          ctx.save();
          ctx.beginPath();
          ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
          ctx.clip();

          const reflGrad = ctx.createLinearGradient(sx, sy - ry, sx, sy + ry);
          if (isNight) {
            reflGrad.addColorStop(0, `rgba(22, 46, 82, ${(0.75 * wet).toFixed(2)})`);
            reflGrad.addColorStop(0.5, `rgba(255, 212, 130, ${(0.28 * wet).toFixed(2)})`);
            reflGrad.addColorStop(1, `rgba(12, 26, 48, ${(0.82 * wet).toFixed(2)})`);
          } else {
            reflGrad.addColorStop(0, `rgba(155, 205, 250, ${(0.68 * wet).toFixed(2)})`);
            reflGrad.addColorStop(0.5, `rgba(225, 242, 255, ${(0.55 * wet).toFixed(2)})`);
            reflGrad.addColorStop(1, `rgba(95, 145, 195, ${(0.65 * wet).toFixed(2)})`);
          }
          ctx.fillStyle = reflGrad;
          ctx.fillRect(sx - rx, sy - ry, rx * 2, ry * 2);

          ctx.strokeStyle = isNight ? `rgba(130, 195, 255, ${(0.35 * wet).toFixed(2)})` : `rgba(255, 255, 255, ${(0.55 * wet).toFixed(2)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(sx, sy, rx - 1, ry - 1, 0, 0, Math.PI * 2);
          ctx.stroke();

          if (isRaining) {
            const rPhase = (nowSec * 1.8 + idx * 0.37) % 1;
            ctx.strokeStyle = `rgba(220, 242, 255, ${((1 - rPhase) * 0.55).toFixed(2)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(sx + (idx % 3 - 1) * 12, sy, rPhase * 18, rPhase * 6, 0, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.restore();
        });
      }
    },

    renderGroundAndSea(ctx, w, h, horizonY) {
      const tState = window.VLTime ? VLTime.getState() : { isNight: false, season: 'winter', weather: 'clear' };
      const isNight = tState.isNight;
      const isRaining = tState.weather === 'rain';
      const wet = this.surface.wetness;
      const snow = this.surface.snow;
      const slush = this.surface.roadSlush;
      const leaves = this.surface.leaves;

      this.sanitizePlayerCoords();
      const p = window.VLCore?.player;
      this.camX = p && Number.isFinite(p.x) ? p.x : 0;
      this.camY = p && Number.isFinite(p.y) ? p.y : 0;

      const anchorScreenY = Math.round(h * 0.64);
      const toScreenY = (worldY) => anchorScreenY + (worldY - this.camY);

      const sidewalkTopScreen = Math.max(horizonY, toScreenY(this.minY));
      const sidewalkBotScreen = toScreenY(this.sidewalkEndY);
      const roadBotScreen = toScreenY(this.roadEndY);
      const fenceBotScreen = toScreenY(this.fenceY);

      if (sidewalkBotScreen > horizonY) {
        const swTop = horizonY;
        const swH = sidewalkBotScreen - swTop;

        const pat = isNight ? this.tilePatternNight : this.tilePatternDay;
        if (pat) {
          ctx.save();
          ctx.translate(-(this.camX % 256), -(this.camY % 256));
          ctx.fillStyle = pat;
          ctx.fillRect((this.camX % 256), swTop + (this.camY % 256), w + 512, swH + 512);
          ctx.restore();
        } else {
          ctx.fillStyle = isNight ? '#212b38' : '#7d8896';
          ctx.fillRect(0, swTop, w, swH);
        }

        if (wet > 0.05) {
          ctx.fillStyle = `rgba(10, 18, 30, ${(wet * 0.34).toFixed(2)})`;
          ctx.fillRect(0, swTop, w, swH);
        }

        if (snow > 0.15) {
          const snowTopY = toScreenY(-220);
          const snowBotY = sidewalkBotScreen;
          const snowGrad = ctx.createLinearGradient(0, Math.max(swTop, snowTopY - 80), 0, snowBotY);
          const sCol = isNight ? '176, 206, 238' : '246, 250, 255';
          snowGrad.addColorStop(0, `rgba(${sCol}, ${(0.58 * snow).toFixed(2)})`);
          snowGrad.addColorStop(0.35, `rgba(${sCol}, ${(0.12 * snow).toFixed(2)})`);
          snowGrad.addColorStop(0.72, `rgba(${sCol}, ${(0.12 * snow).toFixed(2)})`);
          snowGrad.addColorStop(1, `rgba(${sCol}, ${(0.62 * snow).toFixed(2)})`);
          ctx.fillStyle = snowGrad;
          ctx.fillRect(0, swTop, w, swH);
        }

        if (leaves > 0.1) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, swTop, w, swH);
          ctx.clip();

          const nowSec = performance.now() / 1000;
          const leafPeriod = 600;
          const lStart = Math.floor((this.camX - w / 2 - 100) / leafPeriod) * leafPeriod;
          const lEnd = this.camX + w / 2 + 100;
          const maxIdx = Math.floor(this.autumnLeaves.length * leaves);

          for (let lx = lStart; lx <= lEnd; lx += leafPeriod) {
            for (let i = 0; i < maxIdx; i++) {
              const lf = this.autumnLeaves[i];
              const windShift = lf.windFactor ? Math.sin(nowSec * 1.4 + i) * 14 : 0;
              const sx = w / 2 + (lx + lf.ox + windShift - this.camX);
              const sy = toScreenY(lf.wy);
              if (sy < swTop || sy > sidewalkBotScreen - 6) continue;

              ctx.save();
              ctx.translate(sx, sy);
              ctx.rotate(lf.rot + (lf.windFactor ? nowSec * 0.6 : 0));
              ctx.fillStyle = isNight ? '#5c3419' : lf.color;
              ctx.beginPath();
              ctx.ellipse(0, 0, lf.size, lf.size * 0.55, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
          ctx.restore();
        }

        const railY = Math.max(horizonY, sidewalkTopScreen);
        ctx.fillStyle = isNight ? '#1f2d40' : '#657587';
        ctx.fillRect(0, railY - 4, w, 6);
        if (snow > 0.25) {
          this.drawSnowDriftsRow(ctx, w, railY + 2, snow * 0.75, isNight, 135);
        }

        ctx.fillStyle = isNight ? '#465669' : '#b8c3cf';
        ctx.fillRect(0, sidewalkBotScreen - 6, w, 8);
        ctx.fillStyle = isNight ? '#222c38' : '#737f8c';
        ctx.fillRect(0, sidewalkBotScreen + 2, w, 4);

        if (snow > 0.25) {
          this.drawSnowDriftsRow(ctx, w, sidewalkBotScreen - 5, snow, isNight, 125);
        }
      }

      if (roadBotScreen > horizonY && sidewalkBotScreen < h) {
        const rdTop = Math.max(horizonY, sidewalkBotScreen + 6);
        const rdH = Math.min(h, roadBotScreen) - rdTop;

        if (rdH > 0) {
          ctx.fillStyle = isNight
            ? (wet > 0.3 ? '#0d1219' : '#151a21')
            : (wet > 0.3 ? '#1e242c' : '#2c323a');
          ctx.fillRect(0, rdTop, w, rdH);

          ctx.save();
          ctx.beginPath();
          ctx.rect(0, rdTop, w, rdH);
          ctx.clip();

          const roadTotalH = this.roadEndY - (this.sidewalkEndY + 6);
          const laneH = roadTotalH / 4;
          const y0 = sidewalkBotScreen + 6;

          if (slush > 0.12) {
            for (let lane = 0; lane < 4; lane++) {
              const ly = y0 + lane * laneH + laneH * 0.2;
              const slushGrad = ctx.createLinearGradient(0, ly, 0, ly + laneH * 0.6);
              slushGrad.addColorStop(0, 'rgba(65, 58, 52, 0)');
              slushGrad.addColorStop(0.5, isNight
                ? `rgba(48, 44, 40, ${(0.55 * slush).toFixed(2)})`
                : `rgba(88, 79, 70, ${(0.48 * slush).toFixed(2)})`);
              slushGrad.addColorStop(1, 'rgba(65, 58, 52, 0)');
              ctx.fillStyle = slushGrad;
              ctx.fillRect(0, ly, w, laneH * 0.6);
            }
          }

          ctx.fillStyle = isNight ? 'rgba(210, 222, 235, 0.65)' : 'rgba(245, 248, 252, 0.85)';
          ctx.fillRect(0, y0 + 5, w, 2.5);
          ctx.fillRect(0, roadBotScreen - 7, w, 2.5);

          const centerLineY = y0 + laneH * 2;
          ctx.fillStyle = isNight ? 'rgba(235, 240, 245, 0.78)' : '#ffffff';
          ctx.fillRect(0, centerLineY - 3, w, 2.5);
          ctx.fillRect(0, centerLineY + 2, w, 2.5);

          const dashPeriod = 90;
          const dashShift = (((this.camX - w / 2) % dashPeriod) + dashPeriod) % dashPeriod;
          ctx.fillStyle = isNight ? 'rgba(200, 215, 230, 0.55)' : 'rgba(245, 248, 252, 0.78)';
          for (let dx = -dashShift - 50; dx < w + 60; dx += dashPeriod) {
            ctx.fillRect(dx, y0 + laneH - 1.2, 42, 2.4);
            ctx.fillRect(dx, y0 + laneH * 3 - 1.2, 42, 2.4);
          }

          const zebraPeriod = 1400;
          const zStart = Math.floor((this.camX - w / 2 - 120) / zebraPeriod) * zebraPeriod;
          const zEnd = this.camX + w / 2 + 120;
          for (let wz = zStart; wz <= zEnd; wz += zebraPeriod) {
            const zx = w / 2 + (wz - this.camX);
            ctx.fillStyle = isNight ? 'rgba(215, 225, 235, 0.45)' : 'rgba(245, 248, 252, 0.68)';
            for (let sy = y0 + 12; sy < roadBotScreen - 14; sy += 18) {
              ctx.fillRect(zx - 32, sy, 64, 9);
            }
          }

          ctx.restore();
        }
      }

      this.renderPuddlesAndReflections(ctx, w, horizonY, toScreenY, isNight, isRaining);
      this.renderSeaAndFence(ctx, w, h, horizonY, roadBotScreen, fenceBotScreen, isNight, snow);
      this.renderStreetLamps(ctx, w, horizonY, sidewalkBotScreen, isNight, wet);
    },

    drawSnowDriftsRow(ctx, w, baseY, snow, isNight, step) {
      const startX = Math.floor((this.camX - w / 2 - step) / step) * step;
      const endX = this.camX + w / 2 + step;
      ctx.fillStyle = isNight
        ? `rgba(185, 212, 240, ${(0.58 * snow).toFixed(2)})`
        : `rgba(248, 252, 255, ${(0.94 * snow).toFixed(2)})`;

      for (let wx = startX; wx <= endX; wx += step) {
        const sx = w / 2 + (wx - this.camX);
        const rx = (42 + (Math.abs(wx) % 28)) * snow;
        const ry = (8 + (Math.abs(wx) % 5)) * snow;
        ctx.beginPath();
        ctx.ellipse(sx, baseY, rx, ry, 0, Math.PI, 0);
        ctx.fill();
      }
    },
    renderSeaAndFence(ctx, w, h, horizonY, roadBotScreen, fenceBotScreen, isNight, snow) {
      if (roadBotScreen >= h) return;

      const seaTop = Math.max(horizonY, fenceBotScreen);
      if (seaTop < h) {
        const seaGrad = ctx.createLinearGradient(0, seaTop, 0, h);
        if (isNight) {
          seaGrad.addColorStop(0, '#07182e');
          seaGrad.addColorStop(0.5, '#0b2545');
          seaGrad.addColorStop(1, '#05101f');
        } else {
          seaGrad.addColorStop(0, '#164e87');
          seaGrad.addColorStop(0.5, '#1f6bb3');
          seaGrad.addColorStop(1, '#0f3b69');
        }
        ctx.fillStyle = seaGrad;
        ctx.fillRect(0, seaTop, w, h - seaTop);

        const pathX = w * 0.48;
        const pathGrad = ctx.createRadialGradient(pathX, seaTop + 30, 8, pathX, seaTop + 70, 160);
        if (isNight) {
          pathGrad.addColorStop(0, 'rgba(180, 218, 255, 0.24)');
          pathGrad.addColorStop(1, 'rgba(180, 218, 255, 0)');
        } else {
          pathGrad.addColorStop(0, 'rgba(255, 248, 210, 0.34)');
          pathGrad.addColorStop(1, 'rgba(255, 248, 210, 0)');
        }
        ctx.fillStyle = pathGrad;
        ctx.fillRect(0, seaTop, w, h - seaTop);

        const nowSec = performance.now() / 1000;
        ctx.strokeStyle = isNight ? 'rgba(130, 195, 255, 0.35)' : 'rgba(235, 248, 255, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) {
          const wy = seaTop + 4 + Math.sin(nowSec * 2.5 + (x + this.camX) * 0.03) * 2;
          if (x === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
        ctx.stroke();

        for (let row = 1; row <= 6; row++) {
          const wy = seaTop + row * 24;
          if (wy > h) break;
          const waveStep = 85 + row * 12;
          const shift = (((this.camX * 0.85 + nowSec * (14 + row * 3)) % waveStep) + waveStep) % waveStep;
          ctx.strokeStyle = isNight ? 'rgba(95, 168, 245, 0.24)' : 'rgba(195, 232, 255, 0.42)';
          ctx.lineWidth = 1.4;
          for (let wx = -shift; wx < w + 60; wx += waveStep) {
            ctx.beginPath();
            ctx.moveTo(wx, wy);
            ctx.quadraticCurveTo(wx + 16, wy - 2.5, wx + 32, wy);
            ctx.stroke();
          }
        }
      }

      if (fenceBotScreen > horizonY) {
        ctx.fillStyle = isNight ? '#3c4a5c' : '#9aa6b2';
        ctx.fillRect(0, roadBotScreen, w, 12);

        if (snow > 0.25) {
          this.drawSnowDriftsRow(ctx, w, roadBotScreen + 2, snow * 0.85, isNight, 115);
        }

        const postPeriod = 110;
        const postShift = (((this.camX - w / 2) % postPeriod) + postPeriod) % postPeriod;

        ctx.fillStyle = isNight ? '#1c2836' : '#2c3947';
        ctx.fillRect(0, roadBotScreen - 18, w, 3.5);
        ctx.fillRect(0, roadBotScreen - 7, w, 2.5);

        for (let px = -postShift - 20; px < w + 40; px += postPeriod) {
          ctx.fillStyle = isNight ? '#4f5f73' : '#aeb9c4';
          ctx.fillRect(px - 6, roadBotScreen - 22, 12, 26);
          ctx.fillStyle = isNight ? '#6d8096' : '#cfd8e0';
          ctx.fillRect(px - 7, roadBotScreen - 24, 14, 3);

          if (snow > 0.3) {
            ctx.fillStyle = isNight ? 'rgba(190, 215, 242, 0.7)' : '#f8fbff';
            ctx.fillRect(px - 7, roadBotScreen - 26, 14, 3);
          }

          ctx.fillStyle = isNight ? '#243345' : '#394859';
          for (let bar = 18; bar < postPeriod - 12; bar += 16) {
            ctx.fillRect(px + bar, roadBotScreen - 17, 2, 17);
          }
        }
      }
    },

    renderStreetLamps(ctx, w, horizonY, sidewalkBotScreen, isNight, wet) {
      if (sidewalkBotScreen <= horizonY + 10 || sidewalkBotScreen > ctx.canvas.height + 40) return;

      const lampPeriod = 340;
      const startX = Math.floor((this.camX - w / 2 - 100) / lampPeriod) * lampPeriod;
      const endX = this.camX + w / 2 + 100;
      const baseY = sidewalkBotScreen - 5;

      for (let wx = startX; wx <= endX; wx += lampPeriod) {
        const sx = w / 2 + (wx - this.camX);

        ctx.fillStyle = isNight ? '#1b2634' : '#3c4856';
        ctx.fillRect(sx - 2.5, baseY - 78, 5, 78);
        ctx.fillRect(sx - 5, baseY - 6, 10, 6);

        ctx.strokeStyle = isNight ? '#253345' : '#4a5868';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(sx, baseY - 76);
        ctx.quadraticCurveTo(sx + 8, baseY - 84, sx + 18, baseY - 80);
        ctx.stroke();

        ctx.fillStyle = isNight ? '#fff2cc' : '#dce6f0';
        ctx.beginPath();
        ctx.ellipse(sx + 18, baseY - 79, 6, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        if (isNight) {
          const cone = ctx.createRadialGradient(sx + 18, baseY - 76, 3, sx + 18, baseY + 10, 95);
          cone.addColorStop(0, 'rgba(255, 224, 150, 0.44)');
          cone.addColorStop(0.55, 'rgba(255, 210, 125, 0.14)');
          cone.addColorStop(1, 'rgba(255, 210, 125, 0)');
          ctx.fillStyle = cone;
          ctx.beginPath();
          ctx.moveTo(sx + 12, baseY - 78);
          ctx.lineTo(sx - 55, baseY + 55);
          ctx.lineTo(sx + 92, baseY + 55);
          ctx.lineTo(sx + 24, baseY - 78);
          ctx.closePath();
          ctx.fill();

          if (wet > 0.25) {
            const wetRefl = ctx.createLinearGradient(sx + 18, baseY + 12, sx + 18, baseY + 135);
            wetRefl.addColorStop(0, `rgba(255, 215, 135, ${(0.32 * wet).toFixed(2)})`);
            wetRefl.addColorStop(1, 'rgba(255, 215, 135, 0)');
            ctx.fillStyle = wetRefl;
            ctx.fillRect(sx + 4, baseY + 12, 28, 125);
          }
        }
      }
    },

    renderWeatherParticles(dt) {
      const wCanvas = VLCore.weatherCanvas;
      const wCtx = VLCore.weatherCtx;
      if (!wCanvas || !wCtx) return;

      const w = wCanvas.width;
      const h = wCanvas.height;
      wCtx.clearRect(0, 0, w, h);

      const weather = window.VLTime ? VLTime.weather : 'clear';
      if (weather === 'clear' || weather === 'cloudy') return;

      if (weather === 'fog') {
        const fogGrad = wCtx.createLinearGradient(0, h * 0.25, 0, h);
        fogGrad.addColorStop(0, 'rgba(185, 205, 225, 0.08)');
        fogGrad.addColorStop(0.5, 'rgba(195, 215, 235, 0.28)');
        fogGrad.addColorStop(1, 'rgba(180, 200, 220, 0.36)');
        wCtx.fillStyle = fogGrad;
        wCtx.fillRect(0, 0, w, h);
        return;
      }

      const isSnow = weather === 'snow';
      wCtx.fillStyle = isSnow ? 'rgba(245, 250, 255, 0.85)' : 'rgba(165, 208, 255, 0.55)';
      wCtx.strokeStyle = 'rgba(175, 215, 255, 0.48)';
      wCtx.lineWidth = 1.2;

      this.particles.forEach((pt) => {
        if (isSnow) {
          pt.sway += dt * 2.2;
          pt.y += pt.speedY * 0.35 * dt;
          pt.x += (pt.speedX * 0.5 + Math.sin(pt.sway) * 18) * dt;
        } else {
          pt.y += pt.speedY * 2.6 * dt;
          pt.x += pt.speedX * 2.2 * dt;
        }

        if (pt.y > h) {
          pt.y = -10;
          pt.x = Math.random() * w;
        }
        if (pt.x < -20) pt.x = w + 10;
        if (pt.x > w + 20) pt.x = -10;

        if (isSnow) {
          wCtx.beginPath();
          wCtx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          wCtx.fill();
        } else {
          wCtx.beginPath();
          wCtx.moveTo(pt.x, pt.y);
          wCtx.lineTo(pt.x - 3, pt.y + 13);
          wCtx.stroke();
        }
      });
    },

    render(ctx, w, h, dt) {
      this.updateSurfacePhysics(dt);
      const horizonY = Math.round(h * 0.34);

      this.renderSky(ctx, w, horizonY, dt);
      this.renderHorizonPanorama(ctx, w, horizonY);
      this.renderGroundAndSea(ctx, w, h, horizonY);
      this.renderWeatherParticles(dt);

      if (window.VLBus) {
        VLBus.emit('world:rendered', {
          ctx,
          width: w,
          height: h,
          horizonY,
          camX: this.camX,
          camY: this.camY,
          anchorScreenY: Math.round(h * 0.64),
          dt,
        });
      }
    },
  };

  window.VLWorld = VLWorld;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLWorld.init());
  } else {
    VLWorld.init();
  }
})();
