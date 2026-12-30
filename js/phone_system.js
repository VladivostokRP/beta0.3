(function () {
  'use strict';

  function injectPhoneStyles() {
    if (document.getElementById('vl-phone-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-phone-styles';
    style.textContent = `
      .vl-phone-backdrop {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 36;
        perspective: 1400px;
        overflow: hidden;
      }

      .vl-phone-backdrop.active {
        pointer-events: auto;
      }

      /* Компактный 3D-контейнер смартфона в правом нижнем углу */
      .vl-phone-wrap {
        position: absolute;
        right: 28px;
        bottom: 22px;
        width: 252px;
        height: 512px;
        max-height: calc(100vh - 88px);
        transform-style: preserve-3d;
        transform: translate3d(360px, 35px, -110px) rotateY(-34deg) rotateZ(5deg);
        opacity: 0;
        transition:
          transform 0.54s cubic-bezier(0.18, 0.92, 0.24, 1),
          opacity 0.34s ease;
        user-select: none;
        -webkit-user-select: none;
      }

      .vl-phone-wrap.visible {
        transform: translate3d(0, 0, 0) rotateY(-4deg) rotateZ(0deg);
        opacity: 1;
      }

      /* Титановый корпус смартфона */
      .vl-phone-chassis {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 38px;
        padding: 9px;
        background: linear-gradient(145deg, #4b5563 0%, #1f242d 28%, #0f131a 68%, #374151 100%);
        box-shadow:
          -14px 20px 42px rgba(0, 0, 0, 0.85),
          0 0 0 1.5px rgba(255, 255, 255, 0.22),
          inset 0 0 5px rgba(255, 255, 255, 0.25);
        display: flex;
        flex-direction: column;
      }

      /* Боковые металлические кнопки */
      .vl-phone-btn-vol1,
      .vl-phone-btn-vol2,
      .vl-phone-btn-power {
        position: absolute;
        width: 3px;
        background: linear-gradient(180deg, #64748b, #1e293b);
        border-radius: 2px;
      }

      .vl-phone-btn-vol1 {
        left: -3px;
        top: 98px;
        height: 30px;
      }

      .vl-phone-btn-vol2 {
        left: -3px;
        top: 138px;
        height: 30px;
      }

      .vl-phone-btn-power {
        right: -3.5px;
        top: 118px;
        height: 46px;
        cursor: pointer;
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.45);
      }

      /* Стеклянный OLED-дисплей */
      .vl-phone-screen {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 30px;
        overflow: hidden;
        background: #04070d;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      /* Слой выключенного чёрного экрана */
      .vl-phone-sleep-veil {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, #080d17 0%, #020408 100%);
        opacity: 1;
        pointer-events: none;
        z-index: 20;
        transition: opacity 0.4s ease;
      }

      .vl-phone-screen.awake .vl-phone-sleep-veil {
        opacity: 0;
      }

      .vl-phone-glass-glare {
        position: absolute;
        inset: 0;
        background: linear-gradient(125deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 36%, rgba(255, 255, 255, 0) 60%);
        pointer-events: none;
        z-index: 18;
      }

      .vl-phone-wallpaper {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 1;
      }

      /* Верхний статус-бар со строго центрированным островком камеры */
      .vl-phone-topbar {
        position: relative;
        z-index: 10;
        height: 28px;
        padding: 7px 14px 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 9.5px;
        font-weight: 700;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
      }

      .vl-phone-island {
        position: absolute;
        left: 50%;
        top: 7px;
        transform: translateX(-50%);
        width: 66px;
        height: 17px;
        background: #05070b;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.09);
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 6px;
        box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.08);
      }

      .vl-phone-lens {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #38bdf8, #0f172a 70%);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }

      .vl-phone-indicators {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .vl-phone-bat-text {
        font-size: 8.5px;
        font-weight: 800;
      }

      /* Рабочий стол */
      .vl-phone-desktop {
        position: relative;
        z-index: 8;
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 12px 13px 6px;
      }

      /* Живой виджет времени и даты */
      .vl-phone-clock-widget {
        margin-top: 6px;
        padding: 12px 10px 10px;
        border-radius: 18px;
        background: rgba(18, 12, 16, 0.34);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 232, 205, 0.28);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.32);
        text-align: center;
        color: #fffaf5;
      }

      .vl-phone-big-time {
        font-family: 'Montserrat', sans-serif;
        font-size: 34px;
        font-weight: 800;
        letter-spacing: -0.8px;
        line-height: 1;
        text-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
      }

      .vl-phone-date-line {
        font-family: 'Montserrat', sans-serif;
        font-size: 9.8px;
        font-weight: 700;
        color: #ffedd5;
        margin-top: 5px;
        text-transform: capitalize;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
      }

      .vl-phone-weather-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-top: 7px;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.16);
        font-family: 'Roboto', sans-serif;
        font-size: 9px;
        color: #fef3c7;
      }

      /* Сетка будущих приложений */
      .vl-phone-apps-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px 6px;
        margin-top: 12px;
      }

      /* Контейнер открытого приложения (поверх рабочего стола) */
      .vl-phone-app-view {
        position: absolute;
        inset: 28px 0 30px 0;
        z-index: 11;
        display: none;
        flex-direction: column;
        background: rgba(11, 18, 32, 0.96);
        animation: vlAppFadeIn 0.18s ease;
      }

      .vl-phone-app-view.open {
        display: flex;
      }

      @keyframes vlAppFadeIn {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }

      /* Нижняя панель с кнопкой «Домой» (возвращает на главный экран) */
      .vl-phone-home-area {
        position: relative;
        z-index: 12;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-bottom: 3px;
      }

      .vl-phone-home-btn {
        width: 96px;
        height: 16px;
        border-radius: 999px;
        background: rgba(15, 18, 26, 0.52);
        border: 1px solid rgba(255, 255, 255, 0.28);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease;
      }

      .vl-phone-home-btn:hover {
        background: rgba(255, 255, 255, 0.24);
        border-color: #ffffff;
        transform: scale(1.04);
      }

      .vl-phone-home-btn:active {
        transform: scale(0.92);
      }

      .vl-phone-home-bar {
        width: 48px;
        height: 3.5px;
        border-radius: 999px;
        background: #ffffff;
        box-shadow: 0 0 6px rgba(255, 255, 255, 0.65);
      }
    `;
    document.head.appendChild(style);
  }
  function renderSunsetWallpaper(canvas) {
    if (!canvas) return;
    const w = 260;
    const h = 520;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.54);
    skyGrad.addColorStop(0.0, '#7c6f82');
    skyGrad.addColorStop(0.24, '#c48379');
    skyGrad.addColorStop(0.48, '#f08a4b');
    skyGrad.addColorStop(0.78, '#f8a541');
    skyGrad.addColorStop(1.0, '#ffd269');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h * 0.55);

    const sunGlow = ctx.createRadialGradient(w * 0.72, h * 0.41, 4, w * 0.72, h * 0.41, 80);
    sunGlow.addColorStop(0, 'rgba(255, 252, 232, 0.92)');
    sunGlow.addColorStop(0.35, 'rgba(255, 215, 130, 0.45)');
    sunGlow.addColorStop(1, 'rgba(255, 215, 130, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, w, h * 0.55);

    const drawCloudBand = (cx, cy, rx, ry, color) => {
      const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
      cg.addColorStop(0, color);
      cg.addColorStop(1, 'rgba(180, 110, 95, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, -0.06, 0, Math.PI * 2);
      ctx.fill();
    };

    drawCloudBand(w * 0.25, h * 0.14, 110, 28, 'rgba(138, 108, 128, 0.48)');
    drawCloudBand(w * 0.78, h * 0.22, 120, 24, 'rgba(232, 118, 72, 0.45)');
    drawCloudBand(w * 0.45, h * 0.31, 130, 18, 'rgba(255, 168, 92, 0.42)');

    const birds = [
      { x: 46, y: 98, s: 0.9, rot: -0.25 },
      { x: 112, y: 106, s: 0.82, rot: 0.2 },
      { x: 142, y: 110, s: 0.74, rot: 0.35 },
      { x: 166, y: 136, s: 0.7, rot: -0.3 },
      { x: 218, y: 118, s: 0.68, rot: -0.2 },
      { x: 38, y: 176, s: 0.65, rot: -0.15 },
      { x: 156, y: 166, s: 0.54, rot: 0.05 },
    ];

    birds.forEach((b) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.scale(b.s, b.s);
      ctx.fillStyle = '#241819';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-8, -9, -15, -3);
      ctx.quadraticCurveTo(-7, -3, 0, 3);
      ctx.quadraticCurveTo(7, -3, 15, -3);
      ctx.quadraticCurveTo(8, -9, 0, 0);
      ctx.fill();
      ctx.restore();
    });

    const horY = Math.round(h * 0.53);

    ctx.fillStyle = '#a86b4c';
    ctx.fillRect(w * 0.62, horY - 12, w * 0.38, 12);
    ctx.beginPath();
    ctx.moveTo(w * 0.84, horY - 12);
    ctx.lineTo(w * 0.845, horY - 38);
    ctx.lineTo(w * 0.85, horY - 12);
    ctx.fill();

    const bldgW = Math.round(w * 0.67);
    const bldgTop = horY - 46;
    const bldgGrad = ctx.createLinearGradient(0, bldgTop, bldgW, horY);
    bldgGrad.addColorStop(0, '#3a2c2b');
    bldgGrad.addColorStop(0.65, '#59423a');
    bldgGrad.addColorStop(1, '#7a5849');
    ctx.fillStyle = bldgGrad;
    ctx.fillRect(0, bldgTop, bldgW, 46);

    ctx.fillStyle = '#261c1c';
    ctx.fillRect(0, bldgTop - 2.5, bldgW, 3.5);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 20; col++) {
        const wx = 5 + col * 8.2;
        const wy = bldgTop + 6 + row * 9;
        ctx.fillStyle = (row + col) % 5 === 0 ? 'rgba(255, 204, 128, 0.38)' : 'rgba(20, 14, 15, 0.58)';
        ctx.fillRect(wx, wy, 3.8, 5.4);
      }
    }

    ctx.fillStyle = '#2d2122';
    ctx.fillRect(0, horY - 3, w, 8);

    const waterTop = horY + 5;
    const waterGrad = ctx.createLinearGradient(0, waterTop, 0, h);
    waterGrad.addColorStop(0.0, '#b86c52');
    waterGrad.addColorStop(0.28, '#965648');
    waterGrad.addColorStop(0.62, '#5c3838');
    waterGrad.addColorStop(1.0, '#24181e');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, waterTop, w, h - waterTop);

    for (let y = waterTop + 3; y < h; y += 3) {
      const prog = (y - waterTop) / (h - waterTop);
      const waveW = 15 + prog * 56;
      const offset = Math.sin(y * 0.45) * 22 + Math.cos(y * 0.19) * 18;
      const cx = w * (0.48 - prog * 0.14) + offset;

      ctx.fillStyle = prog < 0.45
        ? `rgba(255, 196, 132, ${(0.34 - prog * 0.35).toFixed(2)})`
        : `rgba(235, 148, 102, ${(0.22 - prog * 0.14).toFixed(2)})`;
      ctx.fillRect(cx - waveW * 0.5, y, waveW, 1.3);

      ctx.fillStyle = 'rgba(22, 13, 18, 0.32)';
      ctx.fillRect(cx - waveW * 0.75, y + 1.4, waveW * 0.6, 1.1);
    }

    const drawVintageLamp = (lx, ly, scale) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.scale(scale, scale);

      ctx.fillStyle = '#140e10';
      ctx.fillRect(-3, 0, 6, 185);

      ctx.beginPath();
      ctx.moveTo(-10, -24);
      ctx.lineTo(10, -24);
      ctx.lineTo(7, 0);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-13, -24);
      ctx.lineTo(0, -38);
      ctx.lineTo(13, -24);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 198, 118, 0.72)';
      ctx.fillRect(-5.5, -21, 11, 18);

      ctx.restore();
    };

    drawVintageLamp(228, 216, 0.36);
    drawVintageLamp(235, 192, 0.52);
    drawVintageLamp(244, 106, 0.94);

    ctx.fillStyle = '#181114';
    ctx.beginPath();
    ctx.moveTo(w, h * 0.56);
    ctx.lineTo(w * 0.44, h);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    const railGrad = ctx.createLinearGradient(w, h * 0.56, w * 0.44, h);
    railGrad.addColorStop(0.0, '#7c3f2c');
    railGrad.addColorStop(0.35, '#f59e56');
    railGrad.addColorStop(0.65, '#d97736');
    railGrad.addColorStop(1.0, '#2a1a1d');

    ctx.strokeStyle = railGrad;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(w + 5, h * 0.56);
    ctx.lineTo(w * 0.46, h + 5);
    ctx.stroke();
  }
  const VLPhone = {
    isOpen: false,
    isAwake: false,
    battery: 94,
    batteryDrainAccum: 0,
    apps: [],
    activeApp: null,
    clockTimer: null,

    init() {
      injectPhoneStyles();
      this.createDOM();
      renderSunsetWallpaper(document.getElementById('vl-phone-wallpaper'));
      this.startLiveClock();
      this.bindEvents();
    },

    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const backdrop = document.createElement('div');
      backdrop.className = 'vl-phone-backdrop';
      backdrop.id = 'vl-phone-backdrop';
      backdrop.innerHTML = `
        <div class="vl-phone-wrap" id="vl-phone-wrap">
          <div class="vl-phone-chassis">
            <div class="vl-phone-btn-vol1"></div>
            <div class="vl-phone-btn-vol2"></div>
            <div class="vl-phone-btn-power" id="vl-phone-btn-power" title="Выключить и убрать телефон"></div>

            <div class="vl-phone-screen" id="vl-phone-screen">
              <canvas class="vl-phone-wallpaper" id="vl-phone-wallpaper"></canvas>
              <div class="vl-phone-glass-glare"></div>
              <div class="vl-phone-sleep-veil" id="vl-phone-sleep-veil"></div>

              <!-- Верхний статус-бар с островком камеры строго по центру -->
              <div class="vl-phone-topbar">
                <span id="vl-phone-mini-time">11:00</span>
                <div class="vl-phone-island">
                  <div class="vl-phone-lens"></div>
                </div>
                <div class="vl-phone-indicators">
                  <svg width="13" height="9" viewBox="0 0 14 10" fill="none">
                    <rect x="0.5" y="7" width="2.2" height="3" rx="0.6" fill="#FFFFFF"/>
                    <rect x="4" y="5" width="2.2" height="5" rx="0.6" fill="#FFFFFF"/>
                    <rect x="7.5" y="2.8" width="2.2" height="7.2" rx="0.6" fill="#FFFFFF"/>
                    <rect x="11" y="0.5" width="2.2" height="9.5" rx="0.6" fill="#FFFFFF"/>
                  </svg>
                  <svg width="12" height="9" viewBox="0 0 14 10" fill="none">
                    <path d="M1 3.5C4.5 0.5 9.5 0.5 13 3.5" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>
                    <path d="M3.5 6C5.6 4.2 8.4 4.2 10.5 6" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>
                    <circle cx="7" cy="8.5" r="1.2" fill="#FFFFFF"/>
                  </svg>
                  <span class="vl-phone-bat-text" id="vl-phone-bat-text">94%</span>
                  <svg width="18" height="9" viewBox="0 0 22 11" fill="none">
                    <rect x="0.8" y="1" width="18" height="9" rx="2.2" stroke="rgba(255,255,255,0.85)" stroke-width="1.2"/>
                    <rect id="vl-phone-bat-fill" x="2.4" y="2.6" width="14.2" height="5.8" rx="1" fill="#4ADE80"/>
                    <path d="M20 3.8V7.2" stroke="rgba(255,255,255,0.85)" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>

              <!-- Главный экран (рабочий стол) -->
              <div class="vl-phone-desktop" id="vl-phone-desktop">
                <div class="vl-phone-clock-widget">
                  <div class="vl-phone-big-time" id="vl-phone-big-time">11:00</div>
                  <div class="vl-phone-date-line" id="vl-phone-date-line">Пятница, 01 января 2027</div>
                  <div class="vl-phone-weather-pill">
                    <span id="vl-phone-weather-info">Владивосток • Ясно, -12°C</span>
                  </div>
                </div>

                <div class="vl-phone-apps-grid" id="vl-phone-apps-grid"></div>
              </div>

              <!-- Контейнер для будущих открытых приложений -->
              <div class="vl-phone-app-view" id="vl-phone-app-view"></div>

              <!-- Кнопка «Домой» (возвращает на главный экран) -->
              <div class="vl-phone-home-area">
                <button type="button" class="vl-phone-home-btn" id="vl-phone-home-btn" title="Домой (на главный экран)">
                  <div class="vl-phone-home-bar"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      modalLayer.appendChild(backdrop);

      backdrop.addEventListener('mousedown', (e) => {
        if (e.target === backdrop) {
          this.close();
        }
      });

      document.getElementById('vl-phone-btn-power')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.close();
      });

      document.getElementById('vl-phone-home-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.goHome();
      });
    },

    registerApp(appConfig) {
      if (!appConfig || !appConfig.id) return;
      this.apps = this.apps.filter((a) => a.id !== appConfig.id);
      this.apps.push(appConfig);
    },

    // Кнопка «Домой» возвращает из любого приложения на главный экран (не выключая телефон)
    goHome() {
      this.activeApp = null;
      const appView = document.getElementById('vl-phone-app-view');
      if (appView) {
        appView.classList.remove('open');
        appView.innerHTML = '';
      }
    },

    open() {
      if (this.isOpen) return;
      if (window.VLChat && VLChat.isOpen) return;
      if (window.VLBinder && VLBinder.isOpen) return;

      this.isOpen = true;
      this.updateLiveDisplay();

      const backdrop = document.getElementById('vl-phone-backdrop');
      const wrap = document.getElementById('vl-phone-wrap');
      const screen = document.getElementById('vl-phone-screen');

      backdrop?.classList.add('active');
      screen?.classList.remove('awake');

      requestAnimationFrame(() => {
        wrap?.classList.add('visible');
      });

      setTimeout(() => {
        if (!this.isOpen) return;
        this.isAwake = true;
        screen?.classList.add('awake');
      }, 220);
    },

    close() {
      if (!this.isOpen) return;
      this.isOpen = false;
      this.isAwake = false;

      const backdrop = document.getElementById('vl-phone-backdrop');
      const wrap = document.getElementById('vl-phone-wrap');
      const screen = document.getElementById('vl-phone-screen');

      screen?.classList.remove('awake');

      setTimeout(() => {
        wrap?.classList.remove('visible');
      }, 140);

      setTimeout(() => {
        if (!this.isOpen) {
          backdrop?.classList.remove('active');
        }
      }, 620);
    },

    toggle() {
      if (this.isOpen) this.close();
      else this.open();
    },

    updateLiveDisplay() {
      if (!window.VLTime) return;
      const st = VLTime.getState();
      const d = new Date(VLTime.timestampMs);

      const daysOfWeek = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
      const monthsGen = [
        'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
      ];

      const dayName = daysOfWeek[d.getDay()];
      const dayNum = String(d.getDate()).padStart(2, '0');
      const monthName = monthsGen[d.getMonth()];
      const yearNum = d.getFullYear();

      const miniTime = document.getElementById('vl-phone-mini-time');
      const bigTime = document.getElementById('vl-phone-big-time');
      const dateLine = document.getElementById('vl-phone-date-line');
      const weatherInfo = document.getElementById('vl-phone-weather-info');

      if (miniTime) miniTime.textContent = st.timeStr;
      if (bigTime) bigTime.textContent = st.timeStr;
      if (dateLine) dateLine.textContent = `${dayName}, ${dayNum} ${monthName} ${yearNum}`;

      const weatherNames = {
        clear: 'Ясно',
        cloudy: 'Облачно',
        rain: 'Дождь',
        snow: 'Снег',
        fog: 'Туман',
      };
      const wKey = VLTime.weather || st.weather || 'clear';
      const wLabel = weatherNames[wKey] || 'Ясно';
      const rawTemp = Number.isFinite(VLTime.temperature)
        ? Math.round(VLTime.temperature)
        : (Number.isFinite(st.temp) ? Math.round(st.temp) : -12);
      const tempStr = rawTemp > 0 ? `+${rawTemp}°C` : `${rawTemp}°C`;

      if (weatherInfo) {
        weatherInfo.textContent = `Владивосток • ${wLabel}, ${tempStr}`;
      }

      const batPct = Math.max(1, Math.min(100, Math.round(this.battery)));
      const batText = document.getElementById('vl-phone-bat-text');
      const batFill = document.getElementById('vl-phone-bat-fill');
      if (batText) batText.textContent = `${batPct}%`;
      if (batFill) {
        batFill.setAttribute('width', (14.8 * (batPct / 100)).toFixed(1));
        batFill.setAttribute('fill', batPct > 25 ? '#4ADE80' : '#F87171');
      }
    },

    startLiveClock() {
      this.clockTimer = setInterval(() => {
        if (this.isOpen) {
          this.batteryDrainAccum += 0.25;
          if (this.batteryDrainAccum >= 45) {
            this.batteryDrainAccum = 0;
            this.battery = Math.max(5, this.battery - 1);
          }
        }
        this.updateLiveDisplay();
      }, 250);
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('ui:open_phone', () => this.open());
      }

      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        if (e.code === 'KeyP') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.toggle();
        } else if (e.code === 'Escape' && this.isOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
        }
      }, true);
    },
  };

  window.VLPhone = VLPhone;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLPhone.init());
  } else {
    VLPhone.init();
  }
})();
