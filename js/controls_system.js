(function () {
  'use strict';

  function injectControlsStyles() {
    if (document.getElementById('vl-controls-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-controls-styles';
    style.textContent = `
      .vl-mobile-ui {
        position: absolute;
        inset: 0;
        pointer-events: none;
        display: none;
        z-index: 16;
      }

      body[data-control-mode="phone"] .vl-mobile-ui {
        display: block;
      }

      /* Виртуальный 360-джойстик справа от миникарты */
      .vl-joy-zone {
        position: absolute;
        left: 204px;
        bottom: 18px;
        width: 124px;
        height: 124px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(16, 36, 68, 0.32) 0%, rgba(10, 22, 44, 0.65) 100%);
        border: 1.5px solid rgba(74, 168, 255, 0.45);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55), inset 0 0 14px rgba(56, 152, 255, 0.2);
        pointer-events: auto;
        touch-action: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .vl-joy-ring-inner {
        width: 74px;
        height: 74px;
        border-radius: 50%;
        border: 1px dashed rgba(124, 196, 255, 0.32);
        pointer-events: none;
      }

      .vl-joy-knob {
        position: absolute;
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: linear-gradient(180deg, #47acff 0%, #1665d8 100%);
        border: 2px solid #bce2ff;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.65), 0 0 12px rgba(71, 172, 255, 0.55);
        transform: translate(0px, 0px);
        pointer-events: none;
        transition: transform 0.06s linear;
      }

      .vl-joy-knob.dragging {
        transition: none;
      }

      /* Кластер сенсорных кнопок справа снизу */
      .vl-touch-cluster {
        position: absolute;
        right: 20px;
        bottom: 18px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
        pointer-events: auto;
      }

      .vl-touch-row {
        display: flex;
        align-items: flex-end;
        gap: 10px;
      }

      .vl-touch-btn {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(180deg, rgba(16, 36, 68, 0.85) 0%, rgba(9, 20, 40, 0.94) 100%);
        border: 1.5px solid rgba(74, 168, 255, 0.55);
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.65), inset 0 0 10px rgba(56, 152, 255, 0.22);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        cursor: pointer;
        touch-action: none;
        transition: transform 0.1s ease, border-color 0.15s ease, box-shadow 0.15s ease;
      }

      .vl-touch-btn.primary {
        width: 60px;
        height: 60px;
        border-color: #66bcff;
        background: linear-gradient(180deg, rgba(32, 92, 178, 0.88) 0%, rgba(14, 42, 88, 0.95) 100%);
      }

      .vl-touch-btn.toggled,
      .vl-touch-btn.active,
      .vl-touch-btn:active {
        transform: scale(0.93);
        border-color: #ffffff;
        background: linear-gradient(180deg, #3ba4ff 0%, #1668d8 100%);
        box-shadow: 0 0 16px rgba(72, 176, 255, 0.88);
      }

      .vl-touch-lbl {
        font-family: 'Montserrat', sans-serif;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 0.3px;
        color: #eaf5ff;
        text-transform: uppercase;
      }
    `;
    document.head.appendChild(style);
  }
  const VLControls = {
    joyActive: false,
    joyPointerId: null,
    maxRadius: 42,
    gravity: 680,
    jumpImpulse: 255,

    init() {
      injectControlsStyles();
      const layer = document.getElementById('controls-layer');
      if (!layer) return;

      this.ensurePlayerPhysicsFields();
      this.buildMobileUI(layer);
      this.bindJoystick();
      this.bindTouchButtons();
      this.bindKeyboardAndMouse();

      if (window.VLBus) {
        VLBus.on('render:frame', ({ dt }) => this.updateMovementPhysics(dt));
      }
    },

    ensurePlayerPhysicsFields() {
      if (!window.VLCore || !VLCore.player) return;
      const p = VLCore.player;
      if (typeof p.z !== 'number') p.z = 0;
      if (typeof p.vz !== 'number') p.vz = 0;
      if (typeof p.isJumping !== 'boolean') p.isJumping = false;
      if (typeof p.crouching !== 'boolean') p.crouching = false;
      if (typeof p.crouchAmount !== 'number') p.crouchAmount = 0;
      if (typeof p.baseSpeed !== 'number') p.baseSpeed = p.speed || 125;
    },

    buildMobileUI(layer) {
      const mobileUi = document.createElement('div');
      mobileUi.className = 'vl-mobile-ui';
      mobileUi.id = 'vl-mobile-ui';
      mobileUi.innerHTML = `
        <div class="vl-joy-zone" id="vl-joy-zone">
          <div class="vl-joy-ring-inner"></div>
          <div class="vl-joy-knob" id="vl-joy-knob"></div>
        </div>

        <div class="vl-touch-cluster">
          <div class="vl-touch-row">
            <button type="button" class="vl-touch-btn" id="vl-btn-binder" title="Биндер (И)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 4H19V20H5V4Z" stroke="#85C8FF" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M9 8H15M9 12H15M9 16H13" stroke="#BCE2FF" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span class="vl-touch-lbl">Биндер</span>
            </button>

            <button type="button" class="vl-touch-btn" id="vl-btn-chat" title="Чат (Е)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 5.5C4 4.67 4.67 4 5.5 4H18.5C19.33 4 20 4.67 20 5.5V15.5C20 16.33 19.33 17 18.5 17H8L4 20.5V5.5Z" stroke="#85C8FF" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M8 9.5H16M8 13H13" stroke="#BCE2FF" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span class="vl-touch-lbl">Чат</span>
            </button>

            <button type="button" class="vl-touch-btn" id="vl-btn-radial" title="Радиальное меню (К)">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.5" stroke="#85C8FF" stroke-width="1.8"/>
                <circle cx="12" cy="12" r="3" stroke="#FFFFFF" stroke-width="1.8"/>
                <path d="M12 3.5V9M12 15V20.5M3.5 12H9M15 12H20.5" stroke="#64BCFF" stroke-width="1.5"/>
              </svg>
              <span class="vl-touch-lbl">Меню</span>
            </button>
          </div>

          <div class="vl-touch-row">
            <button type="button" class="vl-touch-btn" id="vl-btn-crouch" title="Присесть (С)">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="7.5" r="2.3" stroke="#85C8FF" stroke-width="1.8"/>
                <path d="M8.5 14L12 11.5L15.5 14M9.5 19.5L12 15.5L14.5 19.5" stroke="#BCE2FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="vl-touch-lbl">Присед</span>
            </button>

            <button type="button" class="vl-touch-btn" id="vl-btn-sprint" title="Ускорение (Shift)">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path d="M13.5 3.5L6.5 13H12L10.5 20.5L17.5 11H12L13.5 3.5Z" stroke="#64BCFF" stroke-width="1.8" stroke-linejoin="round"/>
              </svg>
              <span class="vl-touch-lbl">Бег</span>
            </button>

            <button type="button" class="vl-touch-btn primary" id="vl-btn-jump" title="Прыжок (Пробел)">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 4V16M12 4L7.5 8.5M12 4L16.5 8.5" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6 20H18" stroke="#85C8FF" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span class="vl-touch-lbl">Прыжок</span>
            </button>
          </div>
        </div>
      `;
      layer.appendChild(mobileUi);
    },

    triggerJump() {
      if (!window.VLCore || !VLCore.player) return;
      const p = VLCore.player;

      // Если персонаж сидел на корточках — сначала встаём
      if (p.crouching) {
        this.setCrouch(false);
        return;
      }

      if (!p.isJumping && p.z <= 0.5) {
        p.isJumping = true;
        p.vz = this.jumpImpulse;
        if (typeof p.energy === 'number') {
          p.energy = Math.max(0, p.energy - 0.35);
        }
        if (window.VLBus) VLBus.emit('player:jump', p);
      }
    },

    setCrouch(state) {
      if (!window.VLCore || !VLCore.player) return;
      const p = VLCore.player;
      if (p.isJumping) return;

      p.crouching = typeof state === 'boolean' ? state : !p.crouching;
      if (p.crouching && window.VLInput) {
        VLInput.sprint = false;
        document.getElementById('vl-btn-sprint')?.classList.remove('active');
      }

      const crouchBtn = document.getElementById('vl-btn-crouch');
      if (crouchBtn) {
        crouchBtn.classList.toggle('toggled', p.crouching);
      }

      if (window.VLBus) VLBus.emit('player:crouch', p.crouching);
    },

    updateMovementPhysics(dt) {
      if (!window.VLCore || !VLCore.player) return;
      const p = VLCore.player;

      // Плавная анимация приседа (0 = стоит в полный рост, 1 = сидит на корточках)
      const targetCrouch = p.crouching ? 1 : 0;
      p.crouchAmount += (targetCrouch - p.crouchAmount) * Math.min(1, dt * 12);

      // Если игрок нажал ускорение (Shift) — автоматически поднимаем с корточек
      if (window.VLInput && VLInput.sprint && p.crouching) {
        this.setCrouch(false);
      }

      // Регулируем скорость в зависимости от приседа
      p.speed = p.crouching ? Math.round(p.baseSpeed * 0.52) : p.baseSpeed;

      // Физика прыжка по вертикальной оси Z
      if (p.isJumping || p.z > 0) {
        p.z += p.vz * dt;
        p.vz -= this.gravity * dt;

        if (p.z <= 0) {
          p.z = 0;
          p.vz = 0;
          p.isJumping = false;
          if (window.VLBus) VLBus.emit('player:land', p);
        }
      }
    },

    bindJoystick() {
      const zone = document.getElementById('vl-joy-zone');
      const knob = document.getElementById('vl-joy-knob');
      if (!zone || !knob) return;

      const updateStick = (clientX, clientY) => {
        const rect = zone.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);

        if (dist > this.maxRadius) {
          dx = (dx / dist) * this.maxRadius;
          dy = (dy / dist) * this.maxRadius;
        }

        knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        if (window.VLInput) {
          VLInput.setJoystick(dx / this.maxRadius, dy / this.maxRadius);
        }
      };

      const resetStick = () => {
        this.joyActive = false;
        this.joyPointerId = null;
        knob.classList.remove('dragging');
        knob.style.transform = 'translate(0px, 0px)';
        if (window.VLInput) {
          VLInput.setJoystick(0, 0);
        }
      };

      zone.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.joyActive = true;
        this.joyPointerId = e.pointerId;
        zone.setPointerCapture(e.pointerId);
        knob.classList.add('dragging');
        updateStick(e.clientX, e.clientY);
      });

      zone.addEventListener('pointermove', (e) => {
        if (!this.joyActive || e.pointerId !== this.joyPointerId) return;
        updateStick(e.clientX, e.clientY);
      });

      zone.addEventListener('pointerup', (e) => {
        if (e.pointerId === this.joyPointerId) resetStick();
      });

      zone.addEventListener('pointercancel', (e) => {
        if (e.pointerId === this.joyPointerId) resetStick();
      });
    },

    bindTouchButtons() {
      const jumpBtn = document.getElementById('vl-btn-jump');
      const crouchBtn = document.getElementById('vl-btn-crouch');
      const sprintBtn = document.getElementById('vl-btn-sprint');
      const radialBtn = document.getElementById('vl-btn-radial');
      const chatBtn = document.getElementById('vl-btn-chat');
      const binderBtn = document.getElementById('vl-btn-binder');

      if (jumpBtn) {
        jumpBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.triggerJump();
        });
      }

      if (crouchBtn) {
        crouchBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.setCrouch();
        });
      }

      if (sprintBtn) {
        const setSprint = (state) => {
          sprintBtn.classList.toggle('active', state);
          if (window.VLInput) VLInput.sprint = state;
        };
        sprintBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          setSprint(true);
        });
        sprintBtn.addEventListener('pointerup', () => setSprint(false));
        sprintBtn.addEventListener('pointerleave', () => setSprint(false));
        sprintBtn.addEventListener('pointercancel', () => setSprint(false));
      }

      if (radialBtn) {
        radialBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.VLBus) VLBus.emit('radial:toggle');
        });
      }

      if (chatBtn) {
        chatBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.VLChat) VLChat.open();
        });
      }

      if (binderBtn) {
        binderBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.VLBinder) VLBinder.open();
        });
      }
    },

    bindKeyboardAndMouse() {
      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        // Пробел — прыжок
        if (e.code === 'Space') {
          e.preventDefault();
          this.triggerJump();
        }

        // Клавиша С (KeyC) — присесть / встать
        if (e.code === 'KeyC' && !e.repeat) {
          e.preventDefault();
          this.setCrouch();
        }

        // Клавиша К (KeyR) — радиальное меню (обработается отдельным файлом radial_menu.js)
        if (e.code === 'KeyR' && !e.repeat) {
          e.preventDefault();
          if (window.VLBus) VLBus.emit('radial:toggle');
        }
      });

      // ЛКМ по игровому миру — выбор объектов / взаимодействие
      const worldCanvas = document.getElementById('world-canvas');
      if (worldCanvas) {
        worldCanvas.style.pointerEvents = 'auto';
        worldCanvas.addEventListener('mousedown', (e) => {
          if (e.button !== 0) return;
          const p = window.VLCore?.player;
          const camX = p ? p.x : 0;
          const camY = p ? p.y : 0;
          const worldX = Math.round(camX + (e.clientX - worldCanvas.width / 2));
          const worldY = Math.round(camY + (e.clientY - worldCanvas.height / 2));

          if (window.VLBus) {
            VLBus.emit('world:click', {
              clientX: e.clientX,
              clientY: e.clientY,
              worldX,
              worldY,
            });
          }
        });
      }
    },
  };

  window.VLControls = VLControls;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLControls.init());
  } else {
    VLControls.init();
  }
})();
