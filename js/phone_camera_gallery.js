(function () {
  'use strict';

  function injectCamGalleryStyles() {
    if (document.getElementById('vl-cam-gallery-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-cam-gallery-styles';
    style.textContent = `
      .vl-cam-wrap {
        position: relative;
        width: 100%;
        height: 100%;
        background: #020408;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
      }

      .vl-cam-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 1;
      }

      .vl-cam-flash {
        position: absolute;
        inset: 0;
        background: #ffffff;
        opacity: 0;
        pointer-events: none;
        z-index: 15;
        transition: opacity 0.22s ease;
      }

      .vl-cam-top {
        position: relative;
        z-index: 8;
        padding: 8px 10px;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0) 100%);
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 9.5px;
        font-weight: 800;
      }

      .vl-cam-rec-pill {
        display: none;
        align-items: center;
        gap: 5px;
        background: rgba(220, 38, 38, 0.88);
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 9.5px;
        font-weight: 800;
      }

      .vl-cam-rec-pill.active {
        display: inline-flex;
      }

      .vl-cam-rec-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #ffffff;
        animation: vlCamBlink 0.9s infinite alternate;
      }

      @keyframes vlCamBlink {
        from { opacity: 1; }
        to { opacity: 0.25; }
      }

      .vl-cam-tripod-tag {
        display: none;
        align-items: center;
        gap: 4px;
        background: rgba(14, 165, 233, 0.85);
        padding: 2px 7px;
        border-radius: 999px;
        font-size: 8.5px;
      }

      .vl-cam-tripod-tag.active {
        display: inline-flex;
      }

      .vl-cam-bottom {
        position: relative;
        z-index: 8;
        padding: 8px 8px 10px;
        background: linear-gradient(0deg, rgba(0, 0, 0, 0.86) 0%, rgba(0, 0, 0, 0.35) 75%, rgba(0, 0, 0, 0) 100%);
        display: flex;
        flex-direction: column;
        gap: 7px;
      }

      /* Полоска фильтров */
      .vl-cam-filters {
        display: flex;
        gap: 4px;
        overflow-x: auto;
        padding-bottom: 2px;
      }

      .vl-cam-filters::-webkit-scrollbar {
        display: none;
      }

      .vl-cam-flt-btn {
        padding: 3px 7px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(15, 23, 42, 0.65);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 8.5px;
        font-weight: 700;
        white-space: nowrap;
        cursor: pointer;
      }

      .vl-cam-flt-btn.active {
        background: #f59e0b;
        border-color: #fef08a;
        color: #0f172a;
        font-weight: 800;
      }

      /* Переключатель режима Фото / Видео */
      .vl-cam-modes {
        display: flex;
        justify-content: center;
        gap: 14px;
        font-family: 'Montserrat', sans-serif;
        font-size: 9.5px;
        font-weight: 800;
        letter-spacing: 0.4px;
      }

      .vl-cam-mode-tab {
        color: rgba(255, 255, 255, 0.6);
        cursor: pointer;
        text-transform: uppercase;
      }

      .vl-cam-mode-tab.active {
        color: #facc15;
      }

      /* Нижний ряд: Галерея | Кнопка Спуска | Смена оборота (Штатив) */
      .vl-cam-controls {
        display: flex;
        align-items: center;
        justify-content: space-around;
        padding: 0 6px;
      }

      .vl-cam-side-btn {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: rgba(30, 41, 59, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.24);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.12s ease, background 0.15s ease;
      }

      .vl-cam-side-btn:hover {
        background: rgba(56, 189, 248, 0.35);
        transform: scale(1.06);
      }

      .vl-cam-shutter {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: 3px solid #ffffff;
        background: transparent;
        padding: 3px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.1s ease;
      }

      .vl-cam-shutter:active {
        transform: scale(0.92);
      }

      .vl-cam-shutter-inner {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: #ffffff;
        transition: all 0.16s ease;
      }

      .vl-cam-shutter.video-mode .vl-cam-shutter-inner {
        background: #ef4444;
      }

      .vl-cam-shutter.recording .vl-cam-shutter-inner {
        width: 54%;
        height: 54%;
        border-radius: 6px;
        background: #ef4444;
      }

      /* Сетка Галереи */
      .vl-gal-tabs {
        display: flex;
        gap: 5px;
        margin-bottom: 8px;
      }

      .vl-gal-tab {
        flex: 1;
        padding: 5px 0;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(30, 41, 59, 0.7);
        color: #cbd5e1;
        font-family: 'Montserrat', sans-serif;
        font-size: 9.5px;
        font-weight: 800;
        cursor: pointer;
      }

      .vl-gal-tab.active {
        background: #0284c7;
        border-color: #7dd3fc;
        color: #ffffff;
      }

      .vl-gal-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 4px;
      }

      .vl-gal-thumb {
        position: relative;
        aspect-ratio: 3 / 4;
        border-radius: 8px;
        overflow: hidden;
        background: #0f172a;
        border: 1px solid rgba(255, 255, 255, 0.12);
        cursor: pointer;
      }

      .vl-gal-thumb img,
      .vl-gal-thumb video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .vl-gal-badge {
        position: absolute;
        bottom: 3px;
        right: 3px;
        background: rgba(0, 0, 0, 0.75);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 7.5px;
        font-weight: 800;
        padding: 1px 4px;
        border-radius: 4px;
      }

      .vl-gal-fav-star {
        position: absolute;
        top: 3px;
        left: 3px;
        color: #facc15;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.9));
      }
    `;
    document.head.appendChild(style);
  }
  const VLPhoneCamera = {
    isActive: false,
    mode: 'photo', // 'photo' | 'video'
    tripodMode: false, // false = селфи по пояс на фоне мира; true = штатив на земле в мире
    tripodPos: { x: 0, y: 0 },
    filterId: 'none',
    rafId: null,

    isRecording: false,
    mediaRecorder: null,
    recordedChunks: [],
    recordSeconds: 0,
    recordTimer: null,

    filters: [
      { id: 'none', name: 'Обычный', css: 'none' },
      { id: 'sunset', name: 'Закат', css: 'sepia(0.32) saturate(1.55) hue-rotate(-14deg) brightness(1.04)' },
      { id: 'violet', name: 'Фиолетовый', css: 'saturate(1.45) hue-rotate(255deg) contrast(1.08)' },
      { id: 'bw', name: 'Ч/Б', css: 'grayscale(1) contrast(1.18)' },
      { id: 'vivid', name: 'Яркий', css: 'saturate(1.65) contrast(1.12) brightness(1.06)' },
      { id: 'vintage', name: 'Винтаж', css: 'sepia(0.48) contrast(0.95) brightness(0.96)' },
    ],

    init() {
      injectCamGalleryStyles();
      this.bindEvents();
    },

    getFilterCss() {
      const f = this.filters.find((item) => item.id === this.filterId);
      return f ? f.css : 'none';
    },

    // Отрисовка штатива со смартфоном прямо на земле в игровом мире при обратной съёмке
    renderTripodInWorld(frame) {
      if (!this.isActive || !this.tripodMode || !frame || !frame.ctx) return;
      const { ctx, width, camX, camY, anchorScreenY } = frame;
      const sx = Math.round(width / 2 + (this.tripodPos.x - camX));
      const sy = Math.round(anchorScreenY + (this.tripodPos.y - camY));

      ctx.save();
      // Тень штатива на асфальте
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.ellipse(sx, sy + 2, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Три металлические ножки штатива
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 22);
      ctx.lineTo(sx - 11, sy + 2);
      ctx.moveTo(sx, sy - 22);
      ctx.lineTo(sx + 11, sy + 2);
      ctx.moveTo(sx, sy - 22);
      ctx.lineTo(sx, sy + 3);
      ctx.stroke();

      // Центральная штанга
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 22);
      ctx.lineTo(sx, sy - 38);
      ctx.stroke();

      // Закреплённый смартфон на штативе
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(sx - 6, sy - 49, 12, 13, 2.5);
      ctx.fill();
      ctx.stroke();

      // Светящийся объектив / индикатор записи
      ctx.fillStyle = this.isRecording ? '#ef4444' : '#38bdf8';
      ctx.beginPath();
      ctx.arc(sx, sy - 43, 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Подпись над штативом
      ctx.font = '700 9px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.fillText(this.isRecording ? 'REC • ШТАТИВ' : 'КАМЕРА НА ШТАТИВЕ', sx, sy - 54);
      ctx.restore();
    },

    // Плавный рендер каждого кадра видоискателя (60 FPS)
    renderViewfinderFrame(canvas) {
      if (!canvas) return;
      const w = 360;
      const h = 640;
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.filter = this.getFilterCss();

      const gameCanvas = window.VLCore?.gameCanvas;
      const p = window.VLCore?.player;

      if (this.tripodMode && gameCanvas && p) {
        // РЕЖИМ ШТАТИВА (ОБРАТНАЯ СЪЁМКА):
        // Камера закреплена на штативе (this.tripodPos), а игрок может свободно ходить, подходить ближе/дальше или танцевать
        const gw = gameCanvas.width;
        const gh = gameCanvas.height;
        const camX = window.VLWorld ? VLWorld.camX : p.x;
        const camY = window.VLWorld ? VLWorld.camY : p.y;
        const anchorY = Math.round(gh * 0.56);

        const tripodScreenX = gw / 2 + (this.tripodPos.x - camX);
        const tripodScreenY = anchorY + (this.tripodPos.y - camY);

        // Захватываем живой кадр игрового мира вокруг позиции штатива в высоком качестве
        const cropW = Math.min(gw, Math.round(gh * 0.62));
        const cropH = Math.min(gh, Math.round(cropW * (h / w)));
        const sx = Math.max(0, Math.min(gw - cropW, tripodScreenX - cropW * 0.5));
        const sy = Math.max(0, Math.min(gh - cropH, tripodScreenY - cropH * 0.62));

        ctx.drawImage(gameCanvas, sx, sy, cropW, cropH, 0, 0, w, h);
      } else if (gameCanvas && p) {
        // ОБЫЧНЫЙ РЕЖИМ (СЕЛФИ ПО ПОЯС НА ФОНЕ МИРА):
        // 1. Задний план — живой город, люди, асфальт и небо позади игрока
        const gw = gameCanvas.width;
        const gh = gameCanvas.height;
        const cropW = Math.min(gw, Math.round(gh * 0.52));
        const cropH = Math.min(gh, Math.round(cropW * (h / w)));
        const sx = Math.max(0, Math.min(gw - cropW, gw * 0.5 - cropW * 0.5 + 35));
        const sy = Math.max(0, Math.min(gh - cropH, gh * 0.52 - cropH * 0.58));

        ctx.drawImage(gameCanvas, sx, sy, cropW, cropH, 0, 0, w, h);

        // 2. Крупный план самого персонажа ПО ПОЯС (в актуальной одежде и с анимацией)
        if (window.VLCharacterRenderer && window.VLOutfits) {
          const app = VLOutfits.resolvePlayerAppearance(p);
          const walkPhase = window.VLCharacters ? VLCharacters.walkPhase : 0;
          const move = window.VLInput ? VLInput.getMoveVector() : { active: false };

          const selfieEntity = {
            dir: 'down',
            z: 0,
            crouchAmount: (p.crouchAmount || 0) * 0.4,
            walkPhase,
            isMoving: move.active,
            isSprint: Boolean(window.VLInput && VLInput.sprint && move.active),
            name: '',
            appearance: app,
          };

          // Масштабируем персонажа так, чтобы он был ровно по пояс в нижней части кадра
          ctx.save();
          ctx.translate(w * 0.5, h * 1.18);
          ctx.scale(5.4, 5.4);
          // Вызываем отрисовку без плашки ника (name пустой -> скрываем плашку ниже)
          VLCharacterRenderer.drawFrontOrBack(
            ctx,
            'down',
            app,
            move.active ? Math.sin(walkPhase) * 0.45 : 0,
            move.active ? Math.abs(Math.cos(walkPhase)) * 1.1 : 0,
            (p.crouchAmount || 0) * 5,
            false
          );
          ctx.restore();
        }
      } else {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
      }

      ctx.restore();
    },

    startLivePreview() {
      this.stopLivePreview();
      const loop = () => {
        if (!this.isActive) return;
        const canvas = document.getElementById('vl-cam-canvas');
        if (!canvas) {
          this.cleanup();
          return;
        }
        this.renderViewfinderFrame(canvas);
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    },

    stopLivePreview() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    },

    cleanup() {
      if (this.isRecording) {
        this.stopVideoRecording();
      }
      this.isActive = false;
      this.tripodMode = false;
      this.stopLivePreview();
    },
    openCameraApp() {
      if (!window.VLPhoneApps) return;
      const body = VLPhoneApps.openAppView('Камера', `
        <div class="vl-cam-wrap">
          <canvas class="vl-cam-canvas" id="vl-cam-canvas"></canvas>
          <div class="vl-cam-flash" id="vl-cam-flash"></div>

          <div class="vl-cam-top">
            <span id="vl-cam-mode-lbl">СЕЛФИ</span>
            <div class="vl-cam-rec-pill" id="vl-cam-rec-pill">
              <span class="vl-cam-rec-dot"></span>
              <span id="vl-cam-rec-time">00:00</span>
            </div>
            <div class="vl-cam-tripod-tag" id="vl-cam-tripod-tag">ШТАТИВ</div>
          </div>

          <div class="vl-cam-bottom">
            <div class="vl-cam-filters" id="vl-cam-filters">
              ${this.filters.map((f) => `
                <button type="button" class="vl-cam-flt-btn ${this.filterId === f.id ? 'active' : ''}" data-flt="${f.id}">${f.name}</button>
              `).join('')}
            </div>

            <div class="vl-cam-modes">
              <span class="vl-cam-mode-tab ${this.mode === 'photo' ? 'active' : ''}" data-cmode="photo">Фото</span>
              <span class="vl-cam-mode-tab ${this.mode === 'video' ? 'active' : ''}" data-cmode="video">Видео</span>
            </div>

            <div class="vl-cam-controls">
              <button type="button" class="vl-cam-side-btn" id="vl-cam-to-gal" title="Открыть Галерею">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.4" fill="currentColor"/><path d="M5.5 17L10.5 12.5L14 15.5L16.5 13.5L19 17"/>
                </svg>
              </button>

              <button type="button" class="vl-cam-shutter ${this.mode === 'video' ? 'video-mode' : ''}" id="vl-cam-shutter" title="Снять">
                <div class="vl-cam-shutter-inner"></div>
              </button>

              <button type="button" class="vl-cam-side-btn" id="vl-cam-flip" title="Смена оборота (Штатив)">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `);

      if (!body) return;
      // Убираем внутренние отступы app-body, чтобы видоискатель занимал весь экран приложения
      body.style.padding = '0';
      body.style.overflow = 'hidden';

      this.isActive = true;
      this.updateTripodIndicators();
      this.startLivePreview();

      // Выбор фильтра в реальном времени
      body.querySelectorAll('.vl-cam-flt-btn').forEach((btn) => {
        btn.onclick = () => {
          this.filterId = btn.dataset.flt;
          body.querySelectorAll('.vl-cam-flt-btn').forEach((b) => b.classList.toggle('active', b.dataset.flt === this.filterId));
        };
      });

      // Переключение Фото / Видео
      body.querySelectorAll('.vl-cam-mode-tab').forEach((tab) => {
        tab.onclick = () => {
          if (this.isRecording) return;
          this.mode = tab.dataset.cmode;
          body.querySelectorAll('.vl-cam-mode-tab').forEach((t) => t.classList.toggle('active', t.dataset.cmode === this.mode));
          const sh = document.getElementById('vl-cam-shutter');
          if (sh) sh.classList.toggle('video-mode', this.mode === 'video');
        };
      });

      // Кнопка «Смена оборота» -> Ставит телефон на штатив в мире или забирает обратно в руки
      document.getElementById('vl-cam-flip').onclick = () => {
        if (this.isRecording) return;
        this.tripodMode = !this.tripodMode;
        if (this.tripodMode && window.VLCore?.player) {
          this.tripodPos = {
            x: Math.round(VLCore.player.x || 0),
            y: Math.round((VLCore.player.y || 0) + 18),
          };
          if (window.VLChat) {
            VLChat.addMessage('[Камера] Смартфон установлен на штатив. Можете отойти и позировать перед объективом.', '#38BDF8');
          }
        } else if (window.VLChat) {
          VLChat.addMessage('[Камера] Вы забрали смартфон со штатива.', '#94A3B8');
        }
        this.updateTripodIndicators();
      };

      // Переход в Галерею
      document.getElementById('vl-cam-to-gal').onclick = () => {
        this.cleanup();
        VLPhoneGallery.openGalleryApp();
      };

      // Спуск затвора (Фото или плавное Видео)
      document.getElementById('vl-cam-shutter').onclick = () => {
        if (this.mode === 'photo') {
          this.capturePhoto();
        } else if (this.isRecording) {
          this.stopVideoRecording();
        } else {
          this.startVideoRecording();
        }
      };
    },

    updateTripodIndicators() {
      const lbl = document.getElementById('vl-cam-mode-lbl');
      const tag = document.getElementById('vl-cam-tripod-tag');
      if (lbl) lbl.textContent = this.tripodMode ? 'ОБРАТНАЯ' : 'СЕЛФИ';
      if (tag) tag.classList.toggle('active', this.tripodMode);
    },

    capturePhoto() {
      const canvas = document.getElementById('vl-cam-canvas');
      if (!canvas) return;

      // Эффект вспышки
      const flash = document.getElementById('vl-cam-flash');
      if (flash) {
        flash.style.opacity = '0.9';
        setTimeout(() => { flash.style.opacity = '0'; }, 120);
      }

      const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
      VLPhoneGallery.addMedia({
        id: 'media_' + Date.now(),
        type: 'photo',
        src: dataUrl,
        favorite: false,
        date: window.VLTime ? VLTime.getState().timeStr : 'Сегодня',
        location: window.VLCore?.player?.locationName || 'Владивосток',
      });
    },

    startVideoRecording() {
      const canvas = document.getElementById('vl-cam-canvas');
      if (!canvas || typeof canvas.captureStream !== 'function') return;

      try {
        // Плавный видеопоток 30 FPS в высоком качестве
        const stream = canvas.captureStream(30);
        const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ? 'video/webm;codecs=vp9'
          : 'video/webm';

        this.recordedChunks = [];
        this.mediaRecorder = new MediaRecorder(stream, {
          mimeType: mime,
          videoBitsPerSecond: 3500000,
        });

        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            this.recordedChunks.push(e.data);
          }
        };

        this.mediaRecorder.onstop = () => {
          if (!this.recordedChunks.length) return;
          const blob = new Blob(this.recordedChunks, { type: mime });
          const videoUrl = URL.createObjectURL(blob);
          const mins = String(Math.floor(this.recordSeconds / 60)).padStart(2, '0');
          const secs = String(this.recordSeconds % 60).padStart(2, '0');

          VLPhoneGallery.addMedia({
            id: 'vid_' + Date.now(),
            type: 'video',
            src: videoUrl,
            duration: `${mins}:${secs}`,
            favorite: false,
            date: window.VLTime ? VLTime.getState().timeStr : 'Сегодня',
            location: window.VLCore?.player?.locationName || 'Владивосток',
          });
        };

        this.mediaRecorder.start(200);
        this.isRecording = true;
        this.recordSeconds = 0;

        document.getElementById('vl-cam-shutter')?.classList.add('recording');
        document.getElementById('vl-cam-rec-pill')?.classList.add('active');
        document.getElementById('vl-cam-rec-time').textContent = '00:00';

        this.recordTimer = setInterval(() => {
          this.recordSeconds += 1;
          const m = String(Math.floor(this.recordSeconds / 60)).padStart(2, '0');
          const s = String(this.recordSeconds % 60).padStart(2, '0');
          const tEl = document.getElementById('vl-cam-rec-time');
          if (tEl) tEl.textContent = `${m}:${s}`;
        }, 1000);
      } catch (err) {
        this.isRecording = false;
      }
    },

    stopVideoRecording() {
      this.isRecording = false;
      clearInterval(this.recordTimer);
      this.recordTimer = null;

      document.getElementById('vl-cam-shutter')?.classList.remove('recording');
      document.getElementById('vl-cam-rec-pill')?.classList.remove('active');

      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        try {
          this.mediaRecorder.stop();
        } catch (e) {}
      }
    },
    bindEvents() {
      if (window.VLBus) {
        VLBus.on('phone:open_camera', () => this.openCameraApp());
        VLBus.on('phone:open_gallery', () => VLPhoneGallery.openGalleryApp());
        VLBus.on('world:rendered', (frame) => this.renderTripodInWorld(frame));
      }

      // При нажатии кнопки «Домой» или закрытии телефона убираем штатив и останавливаем видоискатель
      document.getElementById('vl-phone-home-btn')?.addEventListener('click', () => this.cleanup());
      document.getElementById('vl-phone-btn-power')?.addEventListener('click', () => this.cleanup());
    },
  };

  const VLPhoneGallery = {
    items: [],
    tab: 'all', // 'all' | 'favorites'
    viewingId: null,

    addMedia(item) {
      this.items.unshift(item);
      if (window.VLBus) VLBus.emit('gallery:updated', this.items);
    },

    getItems() {
      return this.items;
    },

    openGalleryApp() {
      if (!window.VLPhoneApps) return;

      // Полноэкранный просмотр выбранного фото или плавного видео
      if (this.viewingId) {
        const item = this.items.find((m) => m.id === this.viewingId);
        if (!item) {
          this.viewingId = null;
          return this.openGalleryApp();
        }

        const body = VLPhoneApps.openAppView(item.type === 'video' ? 'Видеозапись' : 'Фотография', `
          <div style="display:flex; flex-direction:column; height:100%; justify-content:space-between;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <button type="button" id="vl-gal-back" class="vl-app-btn" style="width:auto; padding:4px 9px; background:#334155;">← Назад</button>
              <span style="font-size:9px; color:#94a3b8;">${item.location} • ${item.date}</span>
            </div>

            <div style="flex:1; background:#020408; border-radius:12px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
              ${item.type === 'video'
                ? `<video src="${item.src}" controls autoplay loop playsinline style="width:100%; height:100%; object-fit:contain;"></video>`
                : `<img src="${item.src}" style="width:100%; height:100%; object-fit:contain;" />`
              }
            </div>

            <div style="display:flex; gap:6px; margin-top:8px;">
              <button type="button" id="vl-gal-fav" class="vl-app-btn" style="background:${item.favorite ? '#eab308' : '#1e293b'}; color:${item.favorite ? '#0f172a' : '#ffffff'};">
                ${item.favorite ? '★ В избранном' : '☆ В избранное'}
              </button>
              <button type="button" id="vl-gal-del" class="vl-app-btn" style="background:#dc2626;">Удалить</button>
            </div>
          </div>
        `);
        if (!body) return;

        document.getElementById('vl-gal-back').onclick = () => {
          this.viewingId = null;
          this.openGalleryApp();
        };

        document.getElementById('vl-gal-fav').onclick = () => {
          item.favorite = !item.favorite;
          this.openGalleryApp();
        };

        document.getElementById('vl-gal-del').onclick = () => {
          if (item.type === 'video' && item.src.startsWith('blob:')) {
            URL.revokeObjectURL(item.src);
          }
          this.items = this.items.filter((m) => m.id !== item.id);
          this.viewingId = null;
          this.openGalleryApp();
        };
        return;
      }

      // Сетка Галереи с вкладками «Все» и папка «Избранное»
      const list = this.tab === 'favorites'
        ? this.items.filter((m) => m.favorite)
        : this.items;

      const body = VLPhoneApps.openAppView('Галерея', `
        <div class="vl-gal-tabs">
          <button type="button" class="vl-gal-tab ${this.tab === 'all' ? 'active' : ''}" data-gtab="all">Все (${this.items.length})</button>
          <button type="button" class="vl-gal-tab ${this.tab === 'favorites' ? 'active' : ''}" data-gtab="favorites">Избранное (${this.items.filter((m) => m.favorite).length})</button>
        </div>

        ${list.length ? `
          <div class="vl-gal-grid">
            ${list.map((m) => `
              <div class="vl-gal-thumb" data-mid="${m.id}">
                ${m.type === 'video'
                  ? `<video src="${m.src}" muted preload="metadata"></video><span class="vl-gal-badge">${m.duration || 'ВИДЕО'}</span>`
                  : `<img src="${m.src}" />`
                }
                ${m.favorite ? `<span class="vl-gal-fav-star">★</span>` : ''}
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="vl-app-card" style="text-align:center; padding:24px 10px; color:#94a3b8;">
            ${this.tab === 'favorites' ? 'В папке «Избранное» пока пусто.' : 'Сделайте фото или запишите видео на Камеру!'}
          </div>
        `}
      `);
      if (!body) return;

      body.querySelectorAll('.vl-gal-tab').forEach((t) => {
        t.onclick = () => {
          this.tab = t.dataset.gtab;
          this.openGalleryApp();
        };
      });

      body.querySelectorAll('.vl-gal-thumb').forEach((card) => {
        card.onclick = () => {
          this.viewingId = card.dataset.mid;
          this.openGalleryApp();
        };
      });
    },
  };

  window.VLPhoneCamera = VLPhoneCamera;
  window.VLPhoneGallery = VLPhoneGallery;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLPhoneCamera.init());
  } else {
    VLPhoneCamera.init();
  }
})();
