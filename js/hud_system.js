(function () {
  'use strict';

  const VLInputGuard = {
    isTyping() {
      const el = document.activeElement;
      if (!el) return false;
      const tag = el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return !el.disabled && !el.readOnly;
      }
      return Boolean(el.isContentEditable);
    },

    resetMovementState() {
      if (window.VLInput) {
        VLInput.keys = {};
        VLInput.sprint = false;
      }
    },

    init() {
      document.addEventListener('focusin', () => {
        if (this.isTyping()) {
          this.resetMovementState();
        }
      }, true);

      window.addEventListener('keydown', (e) => {
        if (!this.isTyping()) return;
        if (e.code === 'Escape') return;
        e.stopImmediatePropagation();
      }, true);

      window.addEventListener('keyup', (e) => {
        if (!this.isTyping()) return;
        e.stopImmediatePropagation();
      }, true);

      window.addEventListener('keypress', (e) => {
        if (!this.isTyping()) return;
        e.stopImmediatePropagation();
      }, true);
    },
  };

  window.VLInputGuard = VLInputGuard;
  VLInputGuard.init();

  function injectHudStyles() {
    if (document.getElementById('vl-hud-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-hud-styles';
    style.textContent = `
      .vl-hud-top-right {
        position: absolute;
        top: 14px;
        right: 18px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
        pointer-events: none;
        z-index: 12;
      }

      /* Скошенная белая полоска телеметрии в одну линию над логотипом как на фото */
      .vl-telemetry-bar {
        display: flex;
        align-items: center;
        gap: 4px;
        pointer-events: auto;
      }

      .vl-skew-pill {
        position: relative;
        background: linear-gradient(180deg, #ffffff 0%, #ebf3fc 100%);
        color: #0b192c;
        font-family: 'Montserrat', sans-serif;
        font-size: 10.5px;
        font-weight: 800;
        line-height: 1;
        padding: 5px 10px;
        transform: skewX(-18deg);
        border-radius: 2px;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
        border-bottom: 2px solid #3595ff;
        white-space: nowrap;
      }

      .vl-skew-pill > span {
        display: inline-block;
        transform: skewX(18deg);
      }

      .vl-skew-pill.mode-btn {
        cursor: pointer;
        background: linear-gradient(180deg, #3da6ff 0%, #1565d8 100%);
        color: #ffffff;
        border-bottom: 2px solid #ffffff;
        transition: filter 0.15s ease, transform 0.1s ease;
      }

      .vl-skew-pill.mode-btn:hover {
        filter: brightness(1.12);
      }

      .vl-skew-pill.mode-btn:active {
        transform: skewX(-18deg) scale(0.96);
      }

      .vl-brand-wrap {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        filter: drop-shadow(0 3px 8px rgba(4, 14, 32, 0.85));
      }

      .vl-stats-row {
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        gap: 10px;
      }

      .vl-stat-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 42px;
      }

      .vl-stat-ring-box {
        position: relative;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba(8, 16, 30, 0.78);
        box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.72), 0 3px 8px rgba(0, 0, 0, 0.52);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: box-shadow 0.3s ease;
      }

      .vl-stat-ring-box.wanted-active {
        box-shadow: 0 0 14px rgba(255, 25, 60, 0.95), 0 0 28px rgba(255, 15, 50, 0.78), inset 0 0 10px rgba(255, 45, 75, 0.65);
        animation: vlWantedPulse 1.05s ease-in-out infinite alternate;
      }

      @keyframes vlWantedPulse {
        from {
          transform: scale(1);
          box-shadow: 0 0 12px rgba(255, 25, 60, 0.9), 0 0 22px rgba(255, 15, 50, 0.65);
        }
        to {
          transform: scale(1.07);
          box-shadow: 0 0 18px rgba(255, 40, 75, 1), 0 0 34px rgba(255, 20, 60, 0.92);
        }
      }

      .vl-stat-val {
        margin-top: 4px;
        font-family: 'Montserrat', sans-serif;
        font-size: 12px;
        font-weight: 800;
        color: #f2f8ff;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.98);
        letter-spacing: 0.3px;
        line-height: 1;
      }

      /* Баланс строго как на фото 1: иконка кошелька слева + цифры справа */
      .vl-cash-box {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding: 2px 4px;
        filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.92));
      }

      .vl-cash-digits {
        font-family: 'Montserrat', sans-serif;
        font-size: 18px;
        font-weight: 800;
        color: #ffffff;
        letter-spacing: 0.9px;
        text-shadow: 0 2px 5px rgba(0, 10, 26, 0.98);
      }

      /* Миникарта снизу слева под ПК-экран */
      .vl-minimap-wrap {
        position: absolute;
        left: 18px;
        bottom: 18px;
        width: 168px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        pointer-events: auto;
        cursor: pointer;
        z-index: 14;
      }

      .vl-minimap-frame {
        position: relative;
        width: 168px;
        height: 168px;
        border-radius: 12px;
        overflow: hidden;
        border: 2px solid rgba(68, 165, 255, 0.72);
        background: #0d1a2d;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.75), inset 0 0 14px rgba(25, 115, 230, 0.28);
        transition: transform 0.15s ease, border-color 0.2s ease;
      }

      .vl-minimap-wrap:hover .vl-minimap-frame {
        border-color: #85caff;
        transform: scale(1.02);
      }

      .vl-minimap-loc {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 9px;
        background: rgba(9, 19, 36, 0.88);
        border: 1px solid rgba(68, 165, 255, 0.38);
        border-radius: 7px;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 700;
        color: #d8ecff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
      }

      /* Большая карта Владивостока по ЛКМ */
      .vl-bigmap-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 11, 22, 0.84);
        backdrop-filter: blur(6px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 28px;
        pointer-events: auto;
        z-index: 40;
      }

      .vl-bigmap-overlay.open {
        display: flex;
      }

      .vl-bigmap-card {
        width: min(860px, 92vw);
        height: min(620px, 88vh);
        background: #0d1726;
        border: 1.5px solid rgba(72, 168, 255, 0.48);
        border-radius: 16px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 22px 55px rgba(0, 0, 0, 0.88);
      }

      .vl-bigmap-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 18px;
        background: linear-gradient(90deg, #10233f 0%, #153159 100%);
        border-bottom: 1px solid rgba(72, 168, 255, 0.32);
      }

      .vl-bigmap-title {
        font-family: 'Montserrat', sans-serif;
        font-size: 14px;
        font-weight: 800;
        letter-spacing: 0.7px;
        color: #eaf5ff;
        text-transform: uppercase;
      }

      .vl-bigmap-btns {
        display: flex;
        gap: 8px;
      }

      .vl-bigmap-btn {
        background: rgba(45, 136, 255, 0.25);
        border: 1px solid rgba(77, 168, 255, 0.58);
        color: #e6f3ff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11.5px;
        font-weight: 700;
        padding: 6px 14px;
        border-radius: 7px;
        cursor: pointer;
      }

      .vl-bigmap-btn.danger {
        background: rgba(235, 59, 90, 0.25);
        border-color: rgba(235, 59, 90, 0.62);
      }

      .vl-bigmap-canvas-wrap {
        position: relative;
        flex: 1;
        width: 100%;
        cursor: crosshair;
      }

      #vl-bigmap-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }

      .vl-bigmap-footer {
        padding: 10px 18px;
        background: #0a121f;
        border-top: 1px solid rgba(72, 168, 255, 0.24);
        font-size: 12px;
        color: #9ec5eb;
        display: flex;
        justify-content: space-between;
      }
    `;
    document.head.appendChild(style);
  }
  const R_CIRCLE = 16.5;
  const CIRCUMFERENCE = 2 * Math.PI * R_CIRCLE;

  function buildBrandLogoSVG() {
    return `
      <svg width="248" height="50" viewBox="0 0 248 50" fill="none" xmlns="http://w3.org">
        <defs>
          <linearGradient id="vlTitleGrad" x1="0" y1="0" x2="248" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="55%" stop-color="#C8E8FF"/>
            <stop offset="100%" stop-color="#4AA6FF"/>
          </linearGradient>
          <linearGradient id="vlLineGrad" x1="48" y1="30" x2="247" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#2D8CFF" stop-opacity="0.1"/>
            <stop offset="45%" stop-color="#58B4FF"/>
            <stop offset="100%" stop-color="#1E78E8"/>
          </linearGradient>
        </defs>
        <text x="247" y="24" text-anchor="end" font-family="Montserrat, sans-serif" font-weight="900" font-size="22" letter-spacing="1.2" fill="url(#vlTitleGrad)" stroke="#061326" stroke-width="3.6" paint-order="stroke">ВЛАДИВОСТОК</text>
        <path d="M52 29.5H247" stroke="url(#vlLineGrad)" stroke-width="1.8" stroke-linecap="round"/>
        <text x="180" y="44" text-anchor="end" font-family="Montserrat, sans-serif" font-weight="800" font-size="11.5" letter-spacing="1.2" fill="#A6D8FF" stroke="#061224" stroke-width="2.6" paint-order="stroke">ОНЛАЙН</text>
        <circle cx="188" cy="40" r="3" fill="#3BA8FF" stroke="#061224" stroke-width="1.2"/>
        <text x="247" y="44" text-anchor="end" font-family="Montserrat, sans-serif" font-weight="800" font-size="11.5" letter-spacing="0.9" fill="#52B6FF" stroke="#061224" stroke-width="2.6" paint-order="stroke">БЕТА 0.3</text>
      </svg>
    `;
  }

  function buildWalletSVG() {
    return `
      <svg width="22" height="19" viewBox="0 0 18 16" fill="none" xmlns="http://w3.org">
        <rect x="1.2" y="2.4" width="14.6" height="11.4" rx="2.5" fill="#163E73" stroke="#64BCFF" stroke-width="1.4"/>
        <path d="M2.4 2.4L12.9 1C13.7 0.9 14.4 1.5 14.4 2.4H2.4Z" fill="#3D9BFF"/>
        <rect x="11.4" y="6.2" width="5.4" height="3.8" rx="1.2" fill="#0B1F3B" stroke="#85CCFF" stroke-width="1.2"/>
        <circle cx="13.5" cy="8.1" r="1" fill="#A8E4FF"/>
      </svg>
    `;
  }

  function buildRingSVG(id, strokeColor, innerIconSvg) {
    return `
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://w3.org">
        <circle cx="20" cy="20" r="${R_CIRCLE}" stroke="rgba(160, 195, 235, 0.18)" stroke-width="3.2"/>
        <circle id="vl-ring-${id}" cx="20" cy="20" r="${R_CIRCLE}" stroke="${strokeColor}" stroke-width="3.4"
          stroke-linecap="round"
          stroke-dasharray="${CIRCUMFERENCE.toFixed(2)}"
          stroke-dashoffset="0"
          transform="rotate(-90 20 20)"/>
        <g transform="translate(6, 6)">${innerIconSvg}</g>
      </svg>
    `;
  }

  const ICONS_SVG = {
    hp: `<path d="M14 19.8C14 19.8 8.6 16.3 8.6 12.4C8.6 10.7 10 9.5 11.6 9.5C12.6 9.5 13.5 10.1 14 10.9C14.5 10.1 15.4 9.5 16.4 9.5C18 9.5 19.4 10.7 19.4 12.4C19.4 16.3 14 19.8 14 19.8Z" stroke="#FF4B63" stroke-width="1.6" stroke-linejoin="round"/>`,
    hunger: `<path d="M11 8.8V13.2M12.8 8.8V13.2M11.9 8.8V19.2M16.8 8.8C15.7 8.8 15.1 9.9 15.1 11.4V13.5H16.8V19.2" stroke="#FFA726" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    energy: `<path d="M14.9 8.6L10.2 14.6H13.8L13.1 19.4L17.8 13.3H14.2L14.9 8.6Z" stroke="#38B6FF" stroke-width="1.5" stroke-linejoin="round"/>`,
    temp: `<path d="M14 15.5V9.8M12.4 14.4V10.1C12.4 9.2 13.1 8.5 14 8.5C14.9 8.5 15.6 9.2 15.6 10.1V14.4C16.4 15 16.9 15.9 16.9 16.9C16.9 18.5 15.6 19.8 14 19.8C12.4 19.8 11.1 18.5 11.1 16.9C11.1 15.9 11.6 15 12.4 14.4Z" stroke="#64DFDF" stroke-width="1.45" stroke-linecap="round"/>`,
    wanted: `<circle cx="11.3" cy="15.6" r="2.4" stroke="#FF2E4C" stroke-width="1.5"/><circle cx="16.7" cy="15.6" r="2.4" stroke="#FF2E4C" stroke-width="1.5"/><path d="M12.7 13.5L14 11.1L15.3 13.5M13.5 15.3H14.5" stroke="#FF2E4C" stroke-width="1.45" stroke-linecap="round"/>`,
  };
  const VLHud = {
    gpsTarget: null,
    bigMapOpen: false,
    controlMode: 'pc',
    landmarks: [
      { name: 'Ж/Д Вокзал Владивосток', x: 0, y: 0, color: '#4DA8FF' },
      { name: 'Центральная площадь', x: 340, y: -180, color: '#58D68D' },
      { name: 'Набережная Цесаревича', x: 520, y: 210, color: '#48C9B0' },
      { name: 'УМВД / ГИБДД (Алеутская)', x: -260, y: -320, color: '#5DADE2' },
      { name: 'Краевая Больница №1', x: -480, y: 260, color: '#EC7063' },
      { name: 'Автосалон «Приморье»', x: 650, y: -420, color: '#F5B041' },
    ],

    init() {
      injectHudStyles();
      const hudLayer = document.getElementById('hud-layer');
      const modalLayer = document.getElementById('modal-layer');
      if (!hudLayer || !modalLayer) return;

      this.controlMode = ('ontouchstart' in window && window.innerWidth <= 900) ? 'phone' : 'pc';

      const p = VLCore.player;
      if (typeof p.energy !== 'number') p.energy = 94;
      if (typeof p.bodyTemp !== 'number') p.bodyTemp = 36.6;
      if (typeof p.wanted !== 'number') p.wanted = 0;
      if (typeof p.inInterior !== 'boolean') p.inInterior = false;

      const topRight = document.createElement('div');
      topRight.className = 'vl-hud-top-right';
      topRight.innerHTML = `
        <div class="vl-telemetry-bar">
          <button type="button" class="vl-skew-pill mode-btn" id="vl-mode-toggle" title="Переключить управление ПК / Телефон">
            <span id="vl-mode-label">${this.controlMode === 'phone' ? 'ТЕЛЕФОН' : 'ПК'}</span>
          </button>
          <div class="vl-skew-pill"><span id="vl-tel-datetime">11:00 • 01.01.2027</span></div>
          <div class="vl-skew-pill"><span id="vl-tel-weather">Ясно -11°C</span></div>
          <div class="vl-skew-pill"><span id="vl-tel-coords">X: 0  Y: 0</span></div>
        </div>

        <div class="vl-brand-wrap">${buildBrandLogoSVG()}</div>

        <div class="vl-stats-row">
          <div class="vl-stat-item" title="Здоровье">
            <div class="vl-stat-ring-box">${buildRingSVG('hp', '#FF4B63', ICONS_SVG.hp)}</div>
            <div class="vl-stat-val" id="vl-val-hp">100</div>
          </div>
          <div class="vl-stat-item" title="Сытость">
            <div class="vl-stat-ring-box">${buildRingSVG('hunger', '#FFA726', ICONS_SVG.hunger)}</div>
            <div class="vl-stat-val" id="vl-val-hunger">85</div>
          </div>
          <div class="vl-stat-item" title="Бодрость">
            <div class="vl-stat-ring-box">${buildRingSVG('energy', '#38B6FF', ICONS_SVG.energy)}</div>
            <div class="vl-stat-val" id="vl-val-energy">94</div>
          </div>
          <div class="vl-stat-item" title="Температура тела">
            <div class="vl-stat-ring-box">${buildRingSVG('temp', '#64DFDF', ICONS_SVG.temp)}</div>
            <div class="vl-stat-val" id="vl-val-temp">36.6</div>
          </div>
          <div class="vl-stat-item" title="Уровень розыска">
            <div class="vl-stat-ring-box" id="vl-box-wanted">${buildRingSVG('wanted', '#FF2E4C', ICONS_SVG.wanted)}</div>
            <div class="vl-stat-val" id="vl-val-wanted">0</div>
          </div>
        </div>

        <div class="vl-cash-box" title="Наличные средства">
          ${buildWalletSVG()}
          <span class="vl-cash-digits" id="vl-val-cash">15 000</span>
        </div>
      `;
      hudLayer.appendChild(topRight);

      document.getElementById('vl-mode-toggle').addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleControlMode();
      });

      const miniWrap = document.createElement('div');
      miniWrap.className = 'vl-minimap-wrap';
      miniWrap.innerHTML = `
        <div class="vl-minimap-frame">
          <canvas id="vl-minimap-canvas" width="168" height="168"></canvas>
        </div>
        <div class="vl-minimap-loc">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1C3.8 1 2 2.7 2 4.9C2 7.8 6 11 6 11C6 11 10 7.8 10 4.9C10 2.7 8.2 1 6 1ZM6 6.3C5.2 6.3 4.6 5.7 4.6 4.9C4.6 4.1 5.2 3.5 6 3.5C6.8 3.5 7.4 4.1 7.4 4.9C7.4 5.7 6.8 6.3 6 6.3Z" fill="#4DA8FF"/>
          </svg>
          <span id="vl-minimap-loc-text">Привокзальная площадь</span>
        </div>
      `;
      miniWrap.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleBigMap(true);
      });
      hudLayer.appendChild(miniWrap);

      const bigMapOverlay = document.createElement('div');
      bigMapOverlay.className = 'vl-bigmap-overlay';
      bigMapOverlay.id = 'vl-bigmap-overlay';
      bigMapOverlay.innerHTML = `
        <div class="vl-bigmap-card">
          <div class="vl-bigmap-header">
            <div class="vl-bigmap-title">Карта г. Владивосток • GPS Навигация</div>
            <div class="vl-bigmap-btns">
              <button type="button" class="vl-bigmap-btn danger" id="vl-gps-clear">Сбросить метку</button>
              <button type="button" class="vl-bigmap-btn" id="vl-bigmap-close">Закрыть (ESC)</button>
            </div>
          </div>
          <div class="vl-bigmap-canvas-wrap">
            <canvas id="vl-bigmap-canvas" width="840" height="520"></canvas>
          </div>
          <div class="vl-bigmap-footer">
            <span id="vl-gps-status">Нажмите ЛКМ в любое место карты, чтобы проложить GPS-путь</span>
            <span id="vl-gps-dist">—</span>
          </div>
        </div>
      `;
      modalLayer.appendChild(bigMapOverlay);

      document.getElementById('vl-bigmap-close').addEventListener('click', () => this.toggleBigMap(false));
      document.getElementById('vl-gps-clear').addEventListener('click', () => {
        this.gpsTarget = null;
        document.getElementById('vl-gps-status').textContent = 'GPS-метка снята';
        document.getElementById('vl-gps-dist').textContent = '—';
        this.renderBigMap();
      });

      const bigCanvas = document.getElementById('vl-bigmap-canvas');
      bigCanvas.addEventListener('click', (e) => {
        const rect = bigCanvas.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * bigCanvas.width;
        const cy = ((e.clientY - rect.top) / rect.height) * bigCanvas.height;
        const worldX = ((cx - bigCanvas.width / 2) / (bigCanvas.width / 2)) * 1200;
        const worldY = ((cy - bigCanvas.height / 2) / (bigCanvas.height / 2)) * 800;
        this.gpsTarget = { x: Math.round(worldX), y: Math.round(worldY) };
        document.getElementById('vl-gps-status').textContent = `Маршрут проложен: X ${this.gpsTarget.x}, Y ${this.gpsTarget.y}`;
        this.renderBigMap();
      });

      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && this.bigMapOpen) {
          this.toggleBigMap(false);
        }
      });

      this.applyControlMode();
      VLBus.on('render:frame', ({ dt }) => this.tickAndDraw(dt));
    },
    toggleControlMode() {
      this.controlMode = this.controlMode === 'phone' ? 'pc' : 'phone';
      this.applyControlMode();
    },

    applyControlMode() {
      const label = document.getElementById('vl-mode-label');
      if (label) {
        label.textContent = this.controlMode === 'phone' ? 'ТЕЛЕФОН' : 'ПК';
      }
      document.body.dataset.controlMode = this.controlMode;
      VLBus.emit('controls:mode', this.controlMode);
    },

    toggleBigMap(state) {
      this.bigMapOpen = typeof state === 'boolean' ? state : !this.bigMapOpen;
      const overlay = document.getElementById('vl-bigmap-overlay');
      if (overlay) {
        overlay.classList.toggle('open', this.bigMapOpen);
      }
      if (this.bigMapOpen) {
        this.renderBigMap();
      }
    },

    setRingProgress(id, pct) {
      const ring = document.getElementById(`vl-ring-${id}`);
      if (!ring) return;
      const clamped = Math.max(0, Math.min(1, pct));
      const offset = CIRCUMFERENCE * (1 - clamped);
      ring.style.strokeDashoffset = offset.toFixed(2);
    },

    updatePhysiology(dt) {
      const p = VLCore.player;
      const move = VLInput.getMoveVector();

      const drainMult = move.active ? (VLInput.sprint ? 2.4 : 1.4) : 0.7;
      p.hunger = Math.max(0, p.hunger - dt * 0.045 * drainMult);
      p.energy = Math.max(0, p.energy - dt * 0.038 * drainMult);

      const envTemp = p.inInterior ? 21 : VLTime.temperature;
      let warmth = 0;
      if (p.equipped?.head && p.equipped.head.wear < 85) warmth += 3.5;
      if (p.equipped?.top && p.equipped.top.wear < 85) warmth += 7.5;
      if (p.equipped?.legs && p.equipped.legs.wear < 85) warmth += 5.0;
      if (p.equipped?.feet && p.equipped.feet.wear < 85) warmth += 4.5;

      const comfortTemp = envTemp + warmth;
      let targetBodyTemp = 36.6;
      if (comfortTemp < 5) {
        targetBodyTemp = Math.max(34.2, 36.6 - (5 - comfortTemp) * 0.06);
      } else if (comfortTemp > 32) {
        targetBodyTemp = Math.min(38.4, 36.6 + (comfortTemp - 32) * 0.05);
      }
      p.bodyTemp += (targetBodyTemp - p.bodyTemp) * Math.min(1, dt * 0.15);
    },

    tickAndDraw(dt) {
      this.updatePhysiology(dt);
      const p = VLCore.player;
      const tState = VLTime.getState();

      const dtEl = document.getElementById('vl-tel-datetime');
      const wEl = document.getElementById('vl-tel-weather');
      const cEl = document.getElementById('vl-tel-coords');
      if (dtEl) dtEl.textContent = `${tState.timeStr} • ${tState.dateStr}`;
      if (wEl) {
        const sign = tState.temperature > 0 ? '+' : '';
        wEl.textContent = `${tState.weatherName} ${sign}${tState.temperature}°C`;
      }
      if (cEl) cEl.textContent = `X: ${Math.round(p.x)}  Y: ${Math.round(p.y)}`;

      const hpVal = Math.round(p.health);
      const hungerVal = Math.round(p.hunger);
      const energyVal = Math.round(p.energy);
      const tempVal = p.bodyTemp.toFixed(1);
      const wantedVal = Math.max(0, Math.min(10, Math.round(p.wanted)));

      document.getElementById('vl-val-hp').textContent = hpVal;
      document.getElementById('vl-val-hunger').textContent = hungerVal;
      document.getElementById('vl-val-energy').textContent = energyVal;
      document.getElementById('vl-val-temp').textContent = tempVal;
      document.getElementById('vl-val-wanted').textContent = wantedVal;

      this.setRingProgress('hp', hpVal / 100);
      this.setRingProgress('hunger', hungerVal / 100);
      this.setRingProgress('energy', energyVal / 100);
      this.setRingProgress('temp', Math.max(0, Math.min(1, (p.bodyTemp - 34) / 5)));
      this.setRingProgress('wanted', wantedVal / 10);

      const wantedBox = document.getElementById('vl-box-wanted');
      const wantedRing = document.getElementById('vl-ring-wanted');
      if (wantedBox && wantedRing) {
        if (wantedVal >= 1) {
          wantedBox.classList.add('wanted-active');
          wantedRing.setAttribute('stroke', '#FF1E42');
        } else {
          wantedBox.classList.remove('wanted-active');
          wantedRing.setAttribute('stroke', '#5A6B82');
        }
      }

      const cashStr = Math.floor(p.cash).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      document.getElementById('vl-val-cash').textContent = cashStr;
      document.getElementById('vl-minimap-loc-text').textContent = p.locationName || 'Владивосток';

      this.renderMiniMap();
      if (this.bigMapOpen) {
        const distEl = document.getElementById('vl-gps-dist');
        if (this.gpsTarget && distEl) {
          const dist = Math.round(Math.hypot(this.gpsTarget.x - p.x, this.gpsTarget.y - p.y));
          distEl.textContent = `Расстояние: ${dist} м`;
        }
      }
    },

    drawMapGeometry(ctx, w, h, centerX, centerY, scale) {
      ctx.fillStyle = '#0B1E38';
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(w / 2 - centerX * scale, h / 2 - centerY * scale);

      ctx.fillStyle = '#152842';
      ctx.beginPath();
      ctx.moveTo(-1400 * scale, -1100 * scale);
      ctx.lineTo(1400 * scale, -1100 * scale);
      ctx.lineTo(1400 * scale, 220 * scale);
      ctx.lineTo(380 * scale, 340 * scale);
      ctx.lineTo(-180 * scale, 150 * scale);
      ctx.lineTo(-1400 * scale, 520 * scale);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#2B6CB0';
      ctx.lineWidth = Math.max(1.5, 3.5 * scale);
      ctx.stroke();

      ctx.strokeStyle = '#335C8A';
      ctx.lineWidth = Math.max(3, 12 * scale);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-1100 * scale, 0);
      ctx.lineTo(1150 * scale, -240 * scale);
      ctx.moveTo(-260 * scale, -850 * scale);
      ctx.lineTo(-220 * scale, 240 * scale);
      ctx.moveTo(340 * scale, -880 * scale);
      ctx.lineTo(340 * scale, 210 * scale);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(130, 195, 255, 0.35)';
      ctx.lineWidth = Math.max(0.8, 1.8 * scale);
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      this.landmarks.forEach((lm) => {
        ctx.fillStyle = lm.color;
        ctx.beginPath();
        ctx.arc(lm.x * scale, lm.y * scale, Math.max(3, 5.5 * scale), 0, Math.PI * 2);
        ctx.fill();
        if (scale > 0.2) {
          ctx.font = '700 11px Montserrat, sans-serif';
          ctx.fillStyle = '#D6EBFF';
          ctx.fillText(lm.name, lm.x * scale + 9, lm.y * scale + 4);
        }
      });

      const p = VLCore.player;
      if (this.gpsTarget) {
        ctx.strokeStyle = '#38B6FF';
        ctx.lineWidth = Math.max(2.5, 4 * scale);
        ctx.beginPath();
        ctx.moveTo(p.x * scale, p.y * scale);
        ctx.lineTo(this.gpsTarget.x * scale, this.gpsTarget.y * scale);
        ctx.stroke();

        ctx.fillStyle = '#FF3B5C';
        ctx.beginPath();
        ctx.arc(this.gpsTarget.x * scale, this.gpsTarget.y * scale, Math.max(4.5, 7.5 * scale), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(p.x * scale, p.y * scale);
      const angleMap = { up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 };
      ctx.rotate(angleMap[p.dir] || 0);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#0A192F';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(5.2, 6);
      ctx.lineTo(0, 3);
      ctx.lineTo(-5.2, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    },

    renderMiniMap() {
      const canvas = document.getElementById('vl-minimap-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const p = VLCore.player;
      this.drawMapGeometry(ctx, canvas.width, canvas.height, p.x, p.y, 0.16);
    },

    renderBigMap() {
      const canvas = document.getElementById('vl-bigmap-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      this.drawMapGeometry(ctx, canvas.width, canvas.height, 0, -140, 0.32);
    },
  };

  window.VLHud = VLHud;
  VLBus.on('core:ready', () => VLHud.init());
})();
