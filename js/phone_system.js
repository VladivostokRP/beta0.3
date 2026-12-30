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

      /* 3D-контейнер смартфона справа */
      .vl-phone-wrap {
        position: absolute;
        right: 34px;
        bottom: 26px;
        width: 304px;
        height: 616px;
        max-height: calc(100vh - 44px);
        transform-style: preserve-3d;
        transform: translate3d(420px, 40px, -120px) rotateY(-34deg) rotateZ(5deg);
        opacity: 0;
        transition:
          transform 0.56s cubic-bezier(0.18, 0.92, 0.24, 1),
          opacity 0.36s ease;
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
        border-radius: 46px;
        padding: 11px;
        background: linear-gradient(145deg, #4b5563 0%, #1f242d 28%, #0f131a 68%, #374151 100%);
        box-shadow:
          -18px 26px 52px rgba(0, 0, 0, 0.85),
          0 0 0 1.5px rgba(255, 255, 255, 0.22),
          inset 0 0 6px rgba(255, 255, 255, 0.25);
        display: flex;
        flex-direction: column;
      }

      /* Боковые металлические кнопки */
      .vl-phone-btn-vol1,
      .vl-phone-btn-vol2,
      .vl-phone-btn-power {
        position: absolute;
        width: 3.5px;
        background: linear-gradient(180deg, #64748b, #1e293b);
        border-radius: 2px;
      }

      .vl-phone-btn-vol1 {
        left: -3.5px;
        top: 118px;
        height: 36px;
      }

      .vl-phone-btn-vol2 {
        left: -3.5px;
        top: 166px;
        height: 36px;
      }

      .vl-phone-btn-power {
        right: -4px;
        top: 142px;
        height: 54px;
        cursor: pointer;
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.35);
      }

      /* Стеклянный OLED-дисплей */
      .vl-phone-screen {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 36px;
        overflow: hidden;
        background: #04070d;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      /* Слой выключенного чёрного экрана (анимация включения / блокировки) */
      .vl-phone-sleep-veil {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, #080d17 0%, #020408 100%);
        opacity: 1;
        pointer-events: none;
        z-index: 20;
        transition: opacity 0.42s ease;
      }

      .vl-phone-screen.awake .vl-phone-sleep-veil {
        opacity: 0;
      }

      /* Стеклянный блик по диагонали дисплея */
      .vl-phone-glass-glare {
        position: absolute;
        inset: 0;
        background: linear-gradient(125deg, rgba(255, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0.02) 36%, rgba(255, 255, 255, 0) 60%);
        pointer-events: none;
        z-index: 18;
      }

      /* Canvas закатных обоев с фотографии */
      .vl-phone-wallpaper {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 1;
      }

      /* Верхний статус-бар и Dynamic Island */
      .vl-phone-topbar {
        position: relative;
        z-index: 10;
        padding: 10px 18px 6px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 10.5px;
        font-weight: 700;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.65);
      }

      .vl-phone-island {
        width: 82px;
        height: 20px;
        background: #05070b;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 7px;
        box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.08);
      }

      .vl-phone-lens {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #38bdf8, #0f172a 70%);
        border: 1px solid rgba(255, 255, 255, 0.18);
      }

      .vl-phone-indicators {
        display: flex;
        align-items: center;
        gap: 5px;
      }

      .vl-phone-bat-text {
        font-size: 9.5px;
        font-weight: 800;
      }

      /* Рабочий стол */
      .vl-phone-desktop {
        position: relative;
        z-index: 8;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 14px 16px 8px;
      }

      /* Живой виджет времени и даты */
      .vl-phone-clock-widget {
        margin-top: 8px;
        padding: 14px 14px 12px;
        border-radius: 22px;
        background: rgba(18, 12, 16, 0.34);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 232, 205, 0.28);
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.32);
        text-align: center;
        color: #fffaf5;
      }

      .vl-phone-big-time {
        font-family: 'Montserrat', sans-serif;
        font-size: 42px;
        font-weight: 800;
        letter-spacing: -1px;
        line-height: 1;
        text-shadow: 0 3px 12px rgba(0, 0, 0, 0.48);
      }

      .vl-phone-date-line {
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 700;
        color: #ffedd5;
        margin-top: 6px;
        text-transform: capitalize;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
      }

      .vl-phone-weather-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        padding: 3px 10px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.16);
        font-family: 'Roboto', sans-serif;
        font-size: 10px;
        color: #fef3c7;
      }

      /* Сетка будущих приложений + нижний док */
      .vl-phone-apps-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px 8px;
        margin-top: 14px;
      }

      .vl-phone-dock {
        margin-top: auto;
        height: 62px;
        border-radius: 22px;
        background: rgba(22, 16, 20, 0.42);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 232, 205, 0.22);
        display: flex;
        align-items: center;
        justify-content: space-around;
        padding: 0 10px;
      }

      .vl-phone-dock-hint {
        font-family: 'Montserrat', sans-serif;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.4px;
        color: rgba(255, 245, 235, 0.72);
        text-transform: uppercase;
      }

      /* Нижняя панель с кнопкой «Домой» */
      .vl-phone-home-area {
        position: relative;
        z-index: 12;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-bottom: 4px;
      }

      .vl-phone-home-btn {
        width: 112px;
        height: 18px;
        border-radius: 999px;
        background: rgba(15, 18, 26, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.28);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease;
      }

      .vl-phone-home-btn:hover {
        background: rgba(255, 255, 255, 0.22);
        border-color: #ffffff;
        transform: scale(1.04);
      }

      .vl-phone-home-btn:active {
        transform: scale(0.95);
      }

      .vl-phone-home-bar {
        width: 58px;
        height: 4px;
        border-radius: 999px;
        background: #ffffff;
        box-shadow: 0 0 6px rgba(255, 255, 255, 0.6);
      }
    `;
    document.head.appendChild(style);
  }
  // Отрисовка атмосферной закатной фотографии набережной на HD-canvas смартфона
  function renderSunsetWallpaper(canvas) {
    if (!canvas) return;
    const w = 320;
    const h = 640;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    // 1. Закатное небо (лилово-персиковый верх -> яркий янтарно-золотой горизонт)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.54);
    skyGrad.addColorStop(0.0, '#7c6f82');
    skyGrad.addColorStop(0.24, '#c48379');
    skyGrad.addColorStop(0.48, '#f08a4b');
    skyGrad.addColorStop(0.78, '#f8a541');
    skyGrad.addColorStop(1.0, '#ffd269');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h * 0.55);

    // 2. Мягкие закатные облака и солнечное пятно у горизонта
    const sunGlow = ctx.createRadialGradient(w * 0.72, h * 0.41, 4, w * 0.72, h * 0.41, 95);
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

    drawCloudBand(w * 0.25, h * 0.14, 130, 34, 'rgba(138, 108, 128, 0.48)');
    drawCloudBand(w * 0.78, h * 0.22, 145, 28, 'rgba(232, 118, 72, 0.45)');
    drawCloudBand(w * 0.45, h * 0.31, 160, 22, 'rgba(255, 168, 92, 0.42)');

    // 3. Парящие силуэты чаек в закатном небе (по композиции с фото)
    const birds = [
      { x: 58, y: 122, s: 1.05, rot: -0.25 },
      { x: 138, y: 132, s: 0.95, rot: 0.2 },
      { x: 174, y: 136, s: 0.85, rot: 0.35 },
      { x: 202, y: 168, s: 0.82, rot: -0.3 },
      { x: 270, y: 146, s: 0.78, rot: -0.2 },
      { x: 46, y: 218, s: 0.75, rot: -0.15 },
      { x: 192, y: 205, s: 0.62, rot: 0.05 },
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

    // 4. Дальний шпиль и архитектура противоположного берега набережной
    const horY = Math.round(h * 0.53);

    // Дальний туманный берег со шпилем справа
    ctx.fillStyle = '#a86b4c';
    ctx.fillRect(w * 0.62, horY - 14, w * 0.38, 14);
    ctx.beginPath();
    ctx.moveTo(w * 0.84, horY - 14);
    ctx.lineTo(w * 0.845, horY - 46);
    ctx.lineTo(w * 0.85, horY - 14);
    ctx.fill();

    // Классический фасад набережной слева и по центру
    const bldgX = 0;
    const bldgW = Math.round(w * 0.67);
    const bldgTop = horY - 56;
    const bldgGrad = ctx.createLinearGradient(0, bldgTop, bldgW, horY);
    bldgGrad.addColorStop(0, '#3a2c2b');
    bldgGrad.addColorStop(0.65, '#59423a');
    bldgGrad.addColorStop(1, '#7a5849');
    ctx.fillStyle = bldgGrad;
    ctx.fillRect(bldgX, bldgTop, bldgW, 56);

    // Карниз и ритмичные окна фасада
    ctx.fillStyle = '#261c1c';
    ctx.fillRect(0, bldgTop - 3, bldgW, 4);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 22; col++) {
        const wx = 6 + col * 9.5;
        const wy = bldgTop + 8 + row * 11;
        ctx.fillStyle = (row + col) % 5 === 0 ? 'rgba(255, 204, 128, 0.38)' : 'rgba(20, 14, 15, 0.58)';
        ctx.fillRect(wx, wy, 4.5, 6.5);
      }
    }

    // Гранитная набережная стенка противоположного берега
    ctx.fillStyle = '#2d2122';
    ctx.fillRect(0, horY - 4, w, 10);

    // 5. Водная гладь с реалистичной закатной рябью
    const waterTop = horY + 6;
    const waterGrad = ctx.createLinearGradient(0, waterTop, 0, h);
    waterGrad.addColorStop(0.0, '#b86c52');
    waterGrad.addColorStop(0.28, '#965648');
    waterGrad.addColorStop(0.62, '#5c3838');
    waterGrad.addColorStop(1.0, '#24181e');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, waterTop, w, h - waterTop);

    // Горизонтальная световая дорожка и рябь волн
    for (let y = waterTop + 3; y < h; y += 3) {
      const prog = (y - waterTop) / (h - waterTop);
      const waveW = 18 + prog * 68;
      const offset = Math.sin(y * 0.45) * 28 + Math.cos(y * 0.19) * 22;
      const cx = w * (0.48 - prog * 0.14) + offset;

      ctx.fillStyle = prog < 0.45
        ? `rgba(255, 196, 132, ${(0.34 - prog * 0.35).toFixed(2)})`
        : `rgba(235, 148, 102, ${(0.22 - prog * 0.14).toFixed(2)})`;
      ctx.fillRect(cx - waveW * 0.5, y, waveW, 1.4);

      ctx.fillStyle = 'rgba(22, 13, 18, 0.32)';
      ctx.fillRect(cx - waveW * 0.75, y + 1.5, waveW * 0.6, 1.2);
    }

    // 6. Уходящие в перспективу чугунные фонари и перила с золотыми бликами справа
    const drawVintageLamp = (lx, ly, scale) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.scale(scale, scale);

      // Столб
      ctx.fillStyle = '#140e10';
      ctx.fillRect(-3, 0, 6, 220);

      // Фонарная клетка
      ctx.beginPath();
      ctx.moveTo(-10, -24);
      ctx.lineTo(10, -24);
      ctx.lineTo(7, 0);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();

      // Крышка-купол фонаря
      ctx.beginPath();
      ctx.moveTo(-13, -24);
      ctx.lineTo(0, -38);
      ctx.lineTo(13, -24);
      ctx.closePath();
      ctx.fill();

      // Тёплое закатное стекло внутри фонаря
      ctx.fillStyle = 'rgba(255, 198, 118, 0.72)';
      ctx.fillRect(-5.5, -21, 11, 18);

      ctx.restore();
    };

    drawVintageLamp(280, 265, 0.38);
    drawVintageLamp(288, 235, 0.56);
    drawVintageLamp(300, 128, 1.05);

    // Перила набережной в перспективе с ярким золотым бликом сверху
    ctx.fillStyle = '#181114';
    ctx.beginPath();
    ctx.moveTo(w, h * 0.56);
    ctx.lineTo(w * 0.44, h);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Верхний поручень перил с оранжевым отблеском заката
    const railGrad = ctx.createLinearGradient(w, h * 0.56, w * 0.44, h);
    railGrad.addColorStop(0.0, '#7c3f2c');
    railGrad.addColorStop(0.35, '#f59e56');
    railGrad.addColorStop(0.65, '#d97736');
    railGrad.addColorStop(1.0, '#2a1a1d');

    ctx.strokeStyle = railGrad;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(w + 6, h * 0.56);
    ctx.lineTo(w * 0.46, h + 6);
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
            <div class="vl-phone-btn-power" id="vl-phone-btn-power" title="Блокировка / Закрыть телефон"></div>

            <div class="vl-phone-screen" id="vl-phone-screen">
              <canvas class="vl-phone-wallpaper" id="vl-phone-wallpaper"></canvas>
              <div class="vl-phone-glass-glare"></div>
              <div class="vl-phone-sleep-veil" id="vl-phone-sleep-veil"></div>

              <!-- Верхний статус-бар -->
              <div class="vl-phone-topbar">
                <span id="vl-phone-mini-time">11:00</span>
                <div class="vl-phone-island">
                  <div class="vl-phone-lens"></div>
                </div>
                <div class="vl-phone-indicators">
                  <!-- Иконка сети 5G (4 столбика) -->
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <rect x="0.5" y="7" width="2.2" height="3" rx="0.6" fill="#FFFFFF"/>
                    <rect x="4" y="5" width="2.2" height="5" rx="0.6" fill="#FFFFFF"/>
                    <rect x="7.5" y="2.8" width="2.2" height="7.2" rx="0.6" fill="#FFFFFF"/>
                    <rect x="11" y="0.5" width="2.2" height="9.5" rx="0.6" fill="#FFFFFF"/>
                  </svg>
                  <!-- Иконка Wi-Fi -->
                  <svg width="13" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M1 3.5C4.5 0.5 9.5 0.5 13 3.5" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>
                    <path d="M3.5 6C5.6 4.2 8.4 4.2 10.5 6" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>
                    <circle cx="7" cy="8.5" r="1.2" fill="#FFFFFF"/>
                  </svg>
                  <!-- Заряд батареи -->
                  <span class="vl-phone-bat-text" id="vl-phone-bat-text">94%</span>
                  <svg width="20" height="10" viewBox="0 0 22 11" fill="none">
                    <rect x="0.8" y="1" width="18" height="9" rx="2.2" stroke="rgba(255,255,255,0.85)" stroke-width="1.2"/>
                    <rect id="vl-phone-bat-fill" x="2.4" y="2.6" width="14.2" height="5.8" rx="1" fill="#4ADE80"/>
                    <path d="M20 3.8V7.2" stroke="rgba(255,255,255,0.85)" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>

              <!-- Рабочий стол -->
              <div class="vl-phone-desktop" id="vl-phone-desktop">
                <div class="vl-phone-clock-widget">
                  <div class="vl-phone-big-time" id="vl-phone-big-time">11:00</div>
                  <div class="vl-phone-date-line" id="vl-phone-date-line">Пятница, 01 января 2027</div>
                  <div class="vl-phone-weather-pill">
                    <span id="vl-phone-weather-info">Владивосток • Ясно, -12°C</span>
                  </div>
                </div>

                <div class="vl-phone-apps-grid" id="vl-phone-apps-grid"></div>

                <div class="vl-phone-dock" id="vl-phone-dock">
                  <span class="vl-phone-dock-hint">VL-OS • Рабочий стол</span>
                </div>
              </div>

              <!-- Кнопка «Домой» внизу экрана -->
              <div class="vl-phone-home-area">
                <button type="button" class="vl-phone-home-btn" id="vl-phone-home-btn" title="Кнопка Домой">
                  <div class="vl-phone-home-bar"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      modalLayer.appendChild(backdrop);

      // Клик по пустому пространству слева от телефона — плавно убирает телефон
      backdrop.addEventListener('mousedown', (e) => {
        if (e.target === backdrop) {
          this.close();
        }
      });

      // Боковая кнопка питания
      document.getElementById('vl-phone-btn-power')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.close();
      });

      // Сенсорная кнопка «Домой»
      document.getElementById('vl-phone-home-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pressHome();
      });
    },

    // Задел для будущих приложений
    registerApp(appConfig) {
      if (!appConfig || !appConfig.id) return;
      this.apps = this.apps.filter((a) => a.id !== appConfig.id);
      this.apps.push(appConfig);
    },

    pressHome() {
      if (this.activeApp) {
        this.activeApp = null;
        return;
      }
      // На рабочем столе кнопка «Домой» блокирует экран и плавно убирает телефон вправо
      this.close();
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

      // 1. Запускаем 3D-выезд корпуса справа
      requestAnimationFrame(() => {
        wrap?.classList.add('visible');
      });

      // 2. Через 220 мс в процессе выезда зажигаем OLED-дисплей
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

      // 1. Сначала гасим экран (блокировка дисплея)
      screen?.classList.remove('awake');

      // 2. Через 140 мс запускаем 3D-въезд обратно вправо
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

      const tempStr = st.tempC > 0 ? `+${st.tempC}°C` : `${st.tempC}°C`;
      if (weatherInfo) {
        weatherInfo.textContent = `Владивосток • ${st.weatherLabel}, ${tempStr}`;
      }

      // Индикатор заряда батареи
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
      // Непрерывное обновление времени, даты и расхода заряда без остановок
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
      // Открытие из кругового меню (сектор «Телефон»)
      if (window.VLBus) {
        VLBus.on('ui:open_phone', () => this.open());
      }

      // Быстрая клавиша P на ПК для открытия/закрытия смартфона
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
