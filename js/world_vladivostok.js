(function () {
  'use strict';

  const VLWorld = {
    bgMode: 'city', // 'city' | 'bridge' | 'hills'
    camX: 0,
    camY: 0,
    minY: -250,
    sidewalkEndY: 90,
    roadEndY: 330,
    fenceY: 342,

    // Динамические уровни состояния поверхности (0.0 .. 1.0)
    surface: {
      snow: 0.72,      // Старт 01.01.2027 — зима, лежит слой снега и сугробы
      wetness: 0.0,    // Влажность плитки и асфальта + лужи
      roadSlush: 0.45, // Зимняя слякоть и грязь на проезжей части
      leaves: 0.0,     // Опавшая осенняя листва
    },

    clouds: [],
    stars: [],
    skyscrapers: [],
    particles: [],
    puddles: [],
    autumnLeaves: [],
    lightning: { alpha: 0, bolt: [], nextTimer: 4 },

    init() {
      this.generateStaticDecor();
      this.registerCommands();
      this.bindSeasonSync();

      if (window.VLCore) {
        VLCore.player.locationId = 'vladivostok_embankment';
        VLCore.player.locationName = 'Набережная проспекта (Владивосток)';
        VLCore.registerScene(this);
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

    bindSeasonSync() {
      // Автоматическая адаптация погоды при смене сезона или погоды по календарю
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
          this.surface.snow = 0.08;
          this.surface.roadSlush = 0.15;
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

      // Если зимой включили дождь через /weather — переводим в снег, и наоборот
      if (seasonId === 'winter' && weather === 'rain') {
        VLTime.weather = 'snow';
        VLTime.recalcTemperature(d, seasonId);
      } else if (seasonId !== 'winter' && weather === 'snow') {
        VLTime.weather = 'rain';
        VLTime.recalcTemperature(d, seasonId);
      }

      const activeWeather = VLTime.weather;

      // Накопление / таяние снега, луж и листвы в реальном времени
      if (activeWeather === 'snow') {
        this.surface.snow = Math.min(1.0, this.surface.snow + dt * 0.035);
        this.surface.roadSlush = Math.min(0.95, this.surface.roadSlush + dt * 0.03);
        this.surface.wetness = Math.max(0, this.surface.wetness - dt * 0.02);
      } else if (activeWeather === 'rain') {
        this.surface.wetness = Math.min(1.0, this.surface.wetness + dt * 0.06);
        this.surface.snow = Math.max(0, this.surface.snow - dt * 0.05);
      } else {
        // Высыхание луж и медленное подтаивание в зависимости от сезона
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

    generateStaticDecor() {
      this.stars = [];
      for (let i = 0; i < 110; i++) {
        this.stars.push({
          rx: Math.random(),
          ry: Math.random() * 0.85,
          size: 0.7 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
        });
      }

      this.clouds = [];
      for (let i = 0; i < 11; i++) {
        this.clouds.push({
          x: i * 240 - 400,
          y: 25 + (i % 4) * 32,
          w: 150 + (i % 3) * 65,
          h: 34 + (i % 2) * 14,
          speed: 7 + (i % 4) * 3.5,
        });
      }

      this.skyscrapers = [];
      for (let i = 0; i < 28; i++) {
        const isTower = i % 3 === 0;
        const w = isTower ? 38 + (i % 3) * 10 : 54 + (i % 4) * 12;
        const h = isTower ? 92 + (i % 5) * 18 : 42 + (i % 4) * 12;
        this.skyscrapers.push({
          x: i * 86,
          w,
          h,
          isTower,
          spire: isTower && i % 6 === 0,
          seed: i * 17 + 5,
        });
      }

      this.particles = [];
      for (let i = 0; i < 150; i++) {
        this.particles.push({
          x: Math.random() * 1920,
          y: Math.random() * 1080,
          speedY: 90 + Math.random() * 180,
          speedX: -25 + Math.random() * 15,
          size: 1.5 + Math.random() * 2.2,
          sway: Math.random() * Math.PI * 2,
        });
      }

      // Шаблон луж (повторяется каждые 900 px по X)
      this.puddles = [
        { ox: 110, wy: -120, rx: 52, ry: 16 },
        { ox: 340, wy: -35, rx: 68, ry: 20 },
        { ox: 620, wy: -165, rx: 46, ry: 14 },
        { ox: 790, wy: 25, rx: 58, ry: 17 },
        { ox: 210, wy: 145, rx: 74, ry: 18 },
        { ox: 540, wy: 245, rx: 82, ry: 20 },
        { ox: 830, wy: 180, rx: 60, ry: 15 },
      ];

      // Шаблон опавших осенних листьев (повторяется каждые 600 px по X)
      const leafColors = ['#d97724', '#c94a28', '#e3a832', '#9e3820', '#b8651e'];
      this.autumnLeaves = [];
      for (let i = 0; i < 42; i++) {
        this.autumnLeaves.push({
          ox: (i * 47 + (i % 5) * 19) % 600,
          wy: -235 + ((i * 31) % 315),
          rot: (i * 1.1) % (Math.PI * 2),
          size: 3.5 + (i % 3) * 1.4,
          color: leafColors[i % leafColors.length],
          windFactor: (i % 4 === 0) ? 1 : 0,
        });
      }
    },

    canMoveTo(x, y) {
      if (y < this.minY) return false;
      if (y > this.fenceY - 12) return false;
      return true;
    },
    getSkyPalette(hours, minutes, weather) {
      const t = hours + minutes / 60;
      let top = '#2b6cb8';
      let mid = '#67a8e8';
      let hor = '#cbe3fa';

      if (t < 5.5 || t >= 21.5) {
        top = '#060c1a';
        mid = '#0d1b33';
        hor = '#182c4d';
      } else if (t < 8.0) {
        top = '#1b3864';
        mid = '#6a7ba8';
        hor = '#f2a679';
      } else if (t >= 18.0 && t < 21.5) {
        top = '#172b52';
        mid = '#6d5c8c';
        hor = '#e88966';
      }

      if (weather === 'cloudy' || weather === 'fog') {
        top = this.blendHex(top, '#3a4654', 0.55);
        mid = this.blendHex(mid, '#5b6878', 0.55);
        hor = this.blendHex(hor, '#8592a1', 0.55);
      } else if (weather === 'rain' || weather === 'snow') {
        top = this.blendHex(top, '#232c38', 0.68);
        mid = this.blendHex(mid, '#3c4756', 0.68);
        hor = this.blendHex(hor, '#5c6878', 0.68);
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
      grad.addColorStop(0.58, pal.mid);
      grad.addColorStop(1, pal.hor);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, horizonY + 2);

      // Звёзды ночью
      if (tState.daylight < 0.45 && weather !== 'rain' && weather !== 'snow') {
        const starAlpha = Math.max(0, (0.45 - tState.daylight) * 2.1);
        const nowSec = performance.now() / 1000;
        this.stars.forEach((st) => {
          const twinkle = 0.65 + 0.35 * Math.sin(nowSec * 2.4 + st.phase);
          ctx.fillStyle = `rgba(230, 244, 255, ${(starAlpha * twinkle).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(st.rx * w, st.ry * horizonY, st.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Солнце или Луна
      if (hourFloat >= 6.0 && hourFloat <= 19.5) {
        const sunProg = (hourFloat - 6.0) / 13.5;
        const sunX = w * (0.18 + sunProg * 0.64);
        const sunY = horizonY * (0.82 - Math.sin(sunProg * Math.PI) * 0.56);
        const sunAlpha = weather === 'clear' ? 1.0 : weather === 'cloudy' ? 0.38 : 0.14;

        const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 95);
        glow.addColorStop(0, `rgba(255, 250, 224, ${(0.95 * sunAlpha).toFixed(2)})`);
        glow.addColorStop(0.35, `rgba(255, 224, 155, ${(0.35 * sunAlpha).toFixed(2)})`);
        glow.addColorStop(1, 'rgba(255, 224, 155, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 95, 0, Math.PI * 2);
        ctx.fill();

        if (sunAlpha > 0.25) {
          ctx.fillStyle = `rgba(255, 253, 238, ${sunAlpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sunX, sunY, 17, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const moonX = w * 0.48;
        const moonY = horizonY * 0.36;
        const moonAlpha = weather === 'clear' ? 0.95 : 0.28;

        const mGlow = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 68);
        mGlow.addColorStop(0, `rgba(205, 228, 255, ${(0.5 * moonAlpha).toFixed(2)})`);
        mGlow.addColorStop(1, 'rgba(205, 228, 255, 0)');
        ctx.fillStyle = mGlow;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 68, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(235, 244, 255, ${moonAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 15, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(175, 195, 220, ${(0.45 * moonAlpha).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(moonX - 4, moonY - 3, 3.2, 0, Math.PI * 2);
        ctx.arc(moonX + 5, moonY + 2, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Облака и грозовые тучи
      const span = w + 500;
      this.clouds.forEach((cl) => {
        cl.x += cl.speed * dt;
        const screenX = (((cl.x - this.camX * 0.08) % span) + span) % span - 250;
        const isStorm = weather === 'rain' || weather === 'snow' || weather === 'cloudy';
        const cColor = isStorm
          ? (tState.isNight ? 'rgba(28, 36, 48, 0.74)' : 'rgba(72, 84, 100, 0.66)')
          : (tState.isNight ? 'rgba(42, 62, 92, 0.32)' : 'rgba(255, 255, 255, 0.54)');

        ctx.fillStyle = cColor;
        ctx.beginPath();
        ctx.ellipse(screenX, cl.y, cl.w * 0.5, cl.h * 0.45, 0, 0, Math.PI * 2);
        ctx.ellipse(screenX - cl.w * 0.24, cl.y + 4, cl.w * 0.34, cl.h * 0.36, 0, 0, Math.PI * 2);
        ctx.ellipse(screenX + cl.w * 0.26, cl.y + 5, cl.w * 0.36, cl.h * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // Молнии во время дождя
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
    renderHorizonPanorama(ctx, w, horizonY) {
      const tState = window.VLTime ? VLTime.getState() : { isNight: false, season: 'winter' };
      const isNight = tState.isNight;
      const season = tState.season;

      // Цвет сопок зависит от сезона (зима — сине-белые, весна — свежая зелень, лето — сочная зелень, осень — золотисто-рыжие)
      let ridgeColor = '#3d5e7a';
      if (isNight) {
        ridgeColor = season === 'autumn' ? '#1c1824' : '#101d30';
      } else if (season === 'winter') {
        ridgeColor = '#748da8';
      } else if (season === 'spring') {
        ridgeColor = '#4a7a5c';
      } else if (season === 'summer') {
        ridgeColor = '#2e6644';
      } else if (season === 'autumn') {
        ridgeColor = '#8c5630';
      }

      ctx.fillStyle = ridgeColor;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      for (let sx = 0; sx <= w + 60; sx += 40) {
        const wx = sx + this.camX * 0.14;
        const ridge = Math.sin(wx * 0.0032) * 34 + Math.cos(wx * 0.0075) * 16 + 46;
        ctx.lineTo(sx, horizonY - ridge);
      }
      ctx.lineTo(w, horizonY);
      ctx.closePath();
      ctx.fill();

      if (this.surface.snow > 0.25) {
        ctx.strokeStyle = isNight
          ? `rgba(180, 210, 240, ${(0.4 * this.surface.snow).toFixed(2)})`
          : `rgba(248, 252, 255, ${(0.85 * this.surface.snow).toFixed(2)})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      if (this.bgMode === 'city') {
        const startIdx = Math.floor((this.camX * 0.28 - 120) / 86);
        const endIdx = Math.ceil((this.camX * 0.28 + w + 120) / 86);

        for (let i = startIdx; i <= endIdx; i++) {
          const b = this.skyscrapers[((i % 28) + 28) % 28];
          const bx = i * 86 - this.camX * 0.28;
          const by = horizonY - b.h;

          const bGrad = ctx.createLinearGradient(bx, by, bx + b.w, horizonY);
          if (isNight) {
            bGrad.addColorStop(0, b.isTower ? '#14243b' : '#101c2e');
            bGrad.addColorStop(1, '#09111e');
          } else {
            bGrad.addColorStop(0, b.isTower ? '#49688a' : '#586d85');
            bGrad.addColorStop(1, '#31455c');
          }
          ctx.fillStyle = bGrad;
          ctx.fillRect(bx, by, b.w, b.h);

          // Снежные шапки на крышах домов зимой
          if (this.surface.snow > 0.3) {
            ctx.fillStyle = isNight ? 'rgba(180, 205, 232, 0.55)' : 'rgba(248, 252, 255, 0.88)';
            ctx.fillRect(bx - 1, by - 2, b.w + 2, 3.5);
          }

          ctx.fillStyle = isNight ? 'rgba(65, 130, 210, 0.14)' : 'rgba(215, 236, 255, 0.22)';
          ctx.fillRect(bx, by, 5, b.h);

          if (b.spire) {
            ctx.strokeStyle = isNight ? '#58a8ff' : '#89a8c7';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(bx + b.w / 2, by);
            ctx.lineTo(bx + b.w / 2, by - 18);
            ctx.stroke();

            if (isNight) {
              ctx.fillStyle = '#ff3855';
              ctx.beginPath();
              ctx.arc(bx + b.w / 2, by - 19, 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const cols = Math.floor((b.w - 10) / 8);
          const rows = Math.floor((b.h - 10) / 10);
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const hash = (b.seed + r * 13 + c * 7) % 11;
              if (isNight) {
                if (hash > 4) continue;
                ctx.fillStyle = hash % 2 === 0 ? 'rgba(255, 224, 145, 0.78)' : 'rgba(130, 205, 255, 0.72)';
              } else {
                ctx.fillStyle = hash % 3 === 0 ? 'rgba(195, 230, 255, 0.42)' : 'rgba(30, 48, 70, 0.45)';
              }
              ctx.fillRect(bx + 6 + c * 8, by + 6 + r * 10, 4.5, 5.5);
            }
          }
        }
      } else if (this.bgMode === 'bridge') {
        const bayH = 26;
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
          const deckY = horizonY - 34;
          const topY = horizonY - 128;

          ctx.strokeStyle = isNight ? '#4682c4' : '#dce8f5';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(base, horizonY - 16);
          ctx.quadraticCurveTo((p1x + p2x) / 2, deckY - 12, base + bridgePeriod, horizonY - 16);
          ctx.stroke();

          [p1x, p2x].forEach((px) => {
            ctx.strokeStyle = isNight ? '#8cc4ff' : '#eef5fc';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(px - 16, horizonY - 2);
            ctx.lineTo(px, topY);
            ctx.lineTo(px + 16, horizonY - 2);
            ctx.moveTo(px - 9, deckY);
            ctx.lineTo(px + 9, deckY);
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
        const tx = (((420 - this.camX * 0.22) % (w + 400)) + (w + 400)) % (w + 400) - 200;
        ctx.strokeStyle = isNight ? '#6bb5ff' : '#4a6582';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(tx - 12, horizonY - 45);
        ctx.lineTo(tx, horizonY - 135);
        ctx.lineTo(tx + 12, horizonY - 45);
        ctx.stroke();
        if (isNight) {
          ctx.fillStyle = '#ff2e4c';
          ctx.beginPath();
          ctx.arc(tx, horizonY - 137, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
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

          // Зеркальное отражение неба/огней в луже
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

          // Блик по краю лужи
          ctx.strokeStyle = isNight ? `rgba(130, 195, 255, ${(0.35 * wet).toFixed(2)})` : `rgba(255, 255, 255, ${(0.55 * wet).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(sx, sy, rx - 1, ry - 1, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Круги на воде от падающих капель во время дождя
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

      const p = window.VLCore?.player;
      this.camX = p ? p.x : 0;
      this.camY = p ? p.y : 0;

      const anchorScreenY = Math.round(h * 0.64);
      const toScreenY = (worldY) => anchorScreenY + (worldY - this.camY);

      const sidewalkTopScreen = Math.max(horizonY, toScreenY(this.minY));
      const sidewalkBotScreen = toScreenY(this.sidewalkEndY);
      const roadBotScreen = toScreenY(this.roadEndY);
      const fenceBotScreen = toScreenY(this.fenceY);

      // 1. ТРОТУАР С ПЛИТКОЙ
      if (sidewalkBotScreen > horizonY) {
        const swTop = Math.max(horizonY, sidewalkTopScreen);
        const swH = sidewalkBotScreen - swTop;

        // Базовый цвет плитки (темнеет при намокании от дождя)
        const baseLight = isNight ? 42 : 124;
        const wetDarken = Math.round(wet * (isNight ? 14 : 36));
        const c1 = Math.max(15, baseLight - wetDarken);
        const c2 = Math.max(20, c1 + (isNight ? 12 : 22));

        const tileBaseGrad = ctx.createLinearGradient(0, horizonY, 0, sidewalkBotScreen);
        tileBaseGrad.addColorStop(0, `rgb(${c1}, ${c1 + 6}, ${c1 + 14})`);
        tileBaseGrad.addColorStop(1, `rgb(${c2}, ${c2 + 7}, ${c2 + 16})`);
        ctx.fillStyle = tileBaseGrad;
        ctx.fillRect(0, swTop, w, swH);

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, swTop, w, swH);
        ctx.clip();

        const tileW = 36;
        const tileH = 18;
        const worldStartY = Math.floor((this.camY + (swTop - anchorScreenY)) / tileH) * tileH;
        const worldEndY = this.sidewalkEndY;

        ctx.strokeStyle = isNight ? 'rgba(10, 15, 24, 0.62)' : 'rgba(38, 46, 58, 0.38)';
        ctx.lineWidth = 1;

        for (let wy = worldStartY; wy < worldEndY; wy += tileH) {
          const sy = toScreenY(wy);
          const rowIdx = Math.round(wy / tileH);
          const rowShift = (rowIdx % 2) * (tileW * 0.5);

          ctx.beginPath();
          ctx.moveTo(0, sy);
          ctx.lineTo(w, sy);
          ctx.stroke();

          const startTileX = Math.floor((this.camX - w / 2 - tileW) / tileW) * tileW;
          const endTileX = this.camX + w / 2 + tileW;
          for (let wx = startTileX; wx <= endTileX; wx += tileW) {
            const sx = w / 2 + (wx + rowShift - this.camX);
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx, sy + tileH);
            ctx.stroke();

            // Тонкий слой снега на плитке зимой (остаётся расчищенная полоса по центру тротуара)
            if (snow > 0.15) {
              const distFromWalkCenter = Math.abs(wy - (-80));
              const hash = Math.abs((wx * 7 + rowIdx * 19) % 10);
              const snowChance = distFromWalkCenter > 75 ? 8 : 3;
              if (hash < snowChance * snow) {
                ctx.fillStyle = isNight
                  ? `rgba(182, 208, 236, ${(0.34 * snow).toFixed(2)})`
                  : `rgba(246, 250, 255, ${(0.72 * snow).toFixed(2)})`;
                ctx.fillRect(sx + 1, sy + 1, tileW - 2, tileH - 2);
              }
            }
          }
        }

        // Осенние опавшие листья на тротуаре
        if (leaves > 0.1) {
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
        }

        ctx.restore();

        // Верхний бордюр и сугробы у верхней границы тротуара
        if (sidewalkTopScreen > horizonY + 1) {
          ctx.fillStyle = isNight ? '#1d2836' : '#556270';
          ctx.fillRect(0, sidewalkTopScreen - 8, w, 8);
          if (snow > 0.25) {
            this.drawSnowDriftsRow(ctx, w, sidewalkTopScreen - 2, snow, isNight, 140);
          }
        }

        // Гранитный бордюр между тротуаром и дорогой + сугробы вдоль бордюра зимой
        ctx.fillStyle = isNight ? '#465669' : '#b8c3cf';
        ctx.fillRect(0, sidewalkBotScreen - 6, w, 8);
        ctx.fillStyle = isNight ? '#222c38' : '#737f8c';
        ctx.fillRect(0, sidewalkBotScreen + 2, w, 4);

        if (snow > 0.25) {
          this.drawSnowDriftsRow(ctx, w, sidewalkBotScreen - 5, snow, isNight, 125);
        }
      }

      // 2. ШИРОКАЯ 4-ПОЛОСНАЯ ДОРОГА
      if (roadBotScreen > horizonY && sidewalkBotScreen < h) {
        const rdTop = Math.max(horizonY, sidewalkBotScreen + 6);
        const rdH = Math.min(h, roadBotScreen) - rdTop;

        if (rdH > 0) {
          // Мокрый асфальт становится глубже и контрастнее
          ctx.fillStyle = isNight
            ? (wet > 0.3 ? '#0e131a' : '#161b22')
            : (wet > 0.3 ? '#20262e' : '#2f353d');
          ctx.fillRect(0, rdTop, w, rdH);

          ctx.save();
          ctx.beginPath();
          ctx.rect(0, rdTop, w, rdH);
          ctx.clip();

          const roadTotalH = this.roadEndY - (this.sidewalkEndY + 6);
          const laneH = roadTotalH / 4;
          const y0 = sidewalkBotScreen + 6;

          // Зимняя дорожная грязь и слякоть на полосах движения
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

          // Краевые сплошные линии
          ctx.fillStyle = isNight ? 'rgba(210, 222, 235, 0.65)' : 'rgba(245, 248, 252, 0.85)';
          ctx.fillRect(0, y0 + 5, w, 2.5);
          ctx.fillRect(0, roadBotScreen - 7, w, 2.5);

          // Двойная сплошная разделительная полоса
          const centerLineY = y0 + laneH * 2;
          ctx.fillStyle = isNight ? 'rgba(235, 240, 245, 0.78)' : '#ffffff';
          ctx.fillRect(0, centerLineY - 3, w, 2.5);
          ctx.fillRect(0, centerLineY + 2, w, 2.5);

          // Прерывистая разметка попутных полос
          const dashPeriod = 90;
          const dashShift = (((this.camX - w / 2) % dashPeriod) + dashPeriod) % dashPeriod;
          ctx.fillStyle = isNight ? 'rgba(200, 215, 230, 0.55)' : 'rgba(245, 248, 252, 0.78)';
          for (let dx = -dashShift - 50; dx < w + 60; dx += dashPeriod) {
            ctx.fillRect(dx, y0 + laneH - 1.2, 42, 2.4);
            ctx.fillRect(dx, y0 + laneH * 3 - 1.2, 42, 2.4);
          }

          // Пешеходный переход («Зебра») каждые 1400 px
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

      // 3. ЛУЖИ С РЕАЛЬНЫМИ ОТРАЖЕНИЯМИ НА ТРОТУАРЕ И ДОРОГЕ
      this.renderPuddlesAndReflections(ctx, w, horizonY, toScreenY, isNight, isRaining);

      // 4. НАБЕРЕЖНАЯ ОГРАДА И МОРЕ СНИЗУ
      this.renderSeaAndFence(ctx, w, h, horizonY, roadBotScreen, fenceBotScreen, isNight, snow);

      // 5. УЛИЧНЫЕ ФОНАРИ (с бликами в мокрую погоду)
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
