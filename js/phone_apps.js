(function () {
  'use strict';

  function injectPhoneAppsStyles() {
    if (document.getElementById('vl-phone-apps-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-phone-apps-styles';
    style.textContent = `
      .vl-phone-brightness-veil {
        position: absolute;
        inset: 0;
        background: #000000;
        opacity: 0;
        pointer-events: none;
        z-index: 17;
        transition: opacity 0.12s ease;
      }

      .vl-phone-vol-hud {
        position: absolute;
        left: 10px;
        top: 84px;
        width: 28px;
        height: 132px;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.68);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 8px 0;
        z-index: 19;
        opacity: 0;
        transform: translateX(-18px);
        pointer-events: none;
        transition: opacity 0.22s ease, transform 0.22s ease;
      }

      .vl-phone-vol-hud.visible {
        opacity: 1;
        transform: translateX(0);
      }

      .vl-phone-vol-track {
        width: 6px;
        height: 86px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.18);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
      }

      .vl-phone-vol-fill {
        width: 100%;
        height: 80%;
        background: linear-gradient(180deg, #38bdf8, #3b82f6);
        border-radius: 999px;
        transition: height 0.12s ease;
      }

      .vl-phone-btn-vol1,
      .vl-phone-btn-vol2 {
        cursor: pointer;
        pointer-events: auto;
      }

      .vl-phone-dnd-badge {
        display: none;
        align-items: center;
        color: #c084fc;
      }

      .vl-phone-dnd-badge.active {
        display: inline-flex;
      }

      .vl-phone-apps-grid {
        display: grid !important;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px 6px;
        margin-top: 10px;
      }

      .vl-app-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        cursor: pointer;
        transition: transform 0.14s ease;
      }

      .vl-app-item:hover {
        transform: scale(1.06);
      }

      .vl-app-item:active {
        transform: scale(0.94);
      }

      .vl-app-icon-box {
        width: 44px;
        height: 44px;
        border-radius: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 5px 12px rgba(0, 0, 0, 0.42), inset 0 1px 1px rgba(255, 255, 255, 0.35);
        color: #ffffff;
      }

      .vl-app-label {
        font-family: 'Montserrat', sans-serif;
        font-size: 8.5px;
        font-weight: 700;
        color: #ffffff;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
        text-align: center;
        line-height: 1.1;
        max-width: 54px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .vl-phone-bottom-dock {
        margin-top: auto;
        padding: 7px 8px;
        border-radius: 20px;
        background: rgba(18, 22, 32, 0.52);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.22);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }

      .vl-app-header {
        padding: 8px 12px;
        background: rgba(15, 23, 42, 0.94);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #f8fafc;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
      }

      .vl-app-body {
        flex: 1;
        overflow-y: auto;
        padding: 10px;
        color: #e2e8f0;
        font-family: 'Roboto', sans-serif;
        font-size: 11px;
      }

      .vl-app-body::-webkit-scrollbar {
        width: 3px;
      }

      .vl-app-body::-webkit-scrollbar-thumb {
        background: rgba(148, 163, 184, 0.4);
        border-radius: 3px;
      }

      .vl-app-card {
        background: rgba(30, 41, 59, 0.76);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 9px 10px;
        margin-bottom: 8px;
      }

      .vl-app-btn {
        width: 100%;
        padding: 7px 10px;
        border-radius: 9px;
        border: none;
        background: linear-gradient(135deg, #2563eb, #1d4ed8);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 10px;
        font-weight: 800;
        cursor: pointer;
      }

      .vl-app-input,
      .vl-app-select,
      .vl-app-textarea {
        width: 100%;
        background: rgba(15, 23, 42, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.35);
        border-radius: 8px;
        padding: 6px 8px;
        color: #f8fafc;
        font-family: 'Roboto', sans-serif;
        font-size: 10.5px;
        outline: none;
        box-sizing: border-box;
      }

      .vl-dial-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        margin-top: 8px;
      }

      .vl-dial-key {
        padding: 8px 0;
        border-radius: 10px;
        background: rgba(30, 41, 59, 0.88);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
      }

      .vl-wall-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 5px;
        margin-top: 6px;
      }

      .vl-wall-thumb {
        height: 44px;
        border-radius: 8px;
        border: 2px solid transparent;
        cursor: pointer;
        overflow: hidden;
      }

      .vl-wall-thumb.active {
        border-color: #38bdf8;
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.6);
      }
    `;
    document.head.appendChild(style);
  }

  const APP_ICONS = {
    phone: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M6.5 4H10L11.5 8.5L9.2 10.2C10.4 12.5 11.5 13.6 13.8 14.8L15.5 12.5L20 14V17.5C20 18.9 18.9 20 17.5 20C10.6 20 4 13.4 4 6.5C4 5.1 5.1 4 6.5 4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    sms: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 6.5C4 5.1 5.1 4 6.5 4H17.5C18.9 4 20 5.1 20 6.5V14.5C20 15.9 18.9 17 17.5 17H9L5 20.5V17H6.5C5.1 17 4 15.9 4 14.5V6.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8 9.5H16M8 12.5H13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    bank: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 9.5L12 4L21 9.5H3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 10V17M10 10V17M14 10V17M18 10V17M4 19.5H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    camera: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 8.5H7L8.8 6H15.2L17 8.5H20V18.5H4V8.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="13.5" r="3.2" stroke="currentColor" stroke-width="1.8"/></svg>`,
    browser: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke="currentColor" stroke-width="1.5"/><path d="M3.8 12H20.2" stroke="currentColor" stroke-width="1.5"/></svg>`,
    player: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><path d="M10 8.5L16 12L10 15.5V8.5Z" fill="currentColor"/></svg>`,
    settings: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5V6M12 18V20.5M3.5 12H6M18 12H20.5M6 6L7.8 7.8M16.2 16.2L18 18M18 6L16.2 7.8M7.8 16.2L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    racing: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 15L6.5 8.5H17.5L20 15V18.5H4V15Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="16.5" r="1.4" fill="currentColor"/><circle cx="16.5" cy="16.5" r="1.4" fill="currentColor"/><path d="M9 11.5H15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    yougram: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="3.6" stroke="currentColor" stroke-width="1.8"/><circle cx="16.8" cy="7.2" r="1.1" fill="currentColor"/></svg>`,
    notes: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M6 4H18V20H6V4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8.5H15M9 12H15M9 15.5H12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    gis2: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 20.5C12 20.5 18 14.8 18 10C18 6.7 15.3 4 12 4C8.7 4 6 6.7 6 10C6 14.8 12 20.5 12 20.5Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.3" stroke="currentColor" stroke-width="1.7"/></svg>`,
    taxi: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="9" width="17" height="8" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M9 6H15V9H9V6Z" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 13H9.5M11 13H13M14.5 13H16.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    gallery: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="16" height="14" rx="2.5" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.5" fill="currentColor"/><path d="M5.5 17L10.5 12.5L14 15.5L16.5 13.5L19 17" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  };

  const VLWallpapers = {
    list: [
      { id: 'sunset_embankment', name: 'Закат на набережной' },
      { id: 'plane_wing', name: 'Крыло над облаками' },
      { id: 'crescent_moon', name: 'Полумесяц и звёзды' },
      { id: 'sea_arch', name: 'Арка у моря' },
      { id: 'purple_smoke', name: 'Дымчатая абстракция' },
    ],

    drawToCanvas(canvas, id) {
      if (!canvas) return;
      const w = 260;
      const h = 520;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');

      if (id === 'plane_wing') {
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.56);
        sky.addColorStop(0.0, '#2c657d');
        sky.addColorStop(0.35, '#899ca8');
        sky.addColorStop(0.68, '#f4a272');
        sky.addColorStop(1.0, '#ffd485');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h * 0.58);

        const cloudBase = ctx.createLinearGradient(0, h * 0.48, 0, h);
        cloudBase.addColorStop(0, '#c89b8e');
        cloudBase.addColorStop(0.45, '#667082');
        cloudBase.addColorStop(1, '#262e3d');
        ctx.fillStyle = cloudBase;
        ctx.fillRect(0, h * 0.48, w, h * 0.52);

        const wingGrad = ctx.createLinearGradient(120, 200, w, h);
        wingGrad.addColorStop(0, '#d8dee6');
        wingGrad.addColorStop(0.5, '#7e8d9c');
        wingGrad.addColorStop(1, '#2c3540');
        ctx.fillStyle = wingGrad;
        ctx.beginPath();
        ctx.moveTo(148, 252);
        ctx.lineTo(w + 10, 315);
        ctx.lineTo(w + 10, h + 10);
        ctx.lineTo(222, h + 10);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#c85a48';
        ctx.beginPath();
        ctx.moveTo(148, 252);
        ctx.lineTo(116, 188);
        ctx.lineTo(130, 188);
        ctx.lineTo(174, 258);
        ctx.closePath();
        ctx.fill();
        return;
      }

      if (id === 'crescent_moon') {
        const space = ctx.createLinearGradient(0, 0, w, h);
        space.addColorStop(0, '#04070d');
        space.addColorStop(0.6, '#0b1424');
        space.addColorStop(1, '#12223b');
        ctx.fillStyle = space;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 65; i++) {
          ctx.fillStyle = 'rgba(235, 244, 255, 0.7)';
          ctx.beginPath();
          ctx.arc((i * 97 + 19) % w, (i * 131 + 23) % h, 1, 0, Math.PI * 2);
          ctx.fill();
        }

        const mx = -28;
        const my = h * 0.48;
        const mr = 195;
        const moonGrad = ctx.createRadialGradient(mx - 20, my, mr * 0.72, mx, my, mr);
        moonGrad.addColorStop(0, '#070b12');
        moonGrad.addColorStop(0.84, '#1a2433');
        moonGrad.addColorStop(0.96, '#8b99ab');
        moonGrad.addColorStop(1, '#dce6f2');
        ctx.fillStyle = moonGrad;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      if (id === 'sea_arch') {
        ctx.fillStyle = '#d8eaf5';
        ctx.fillRect(0, 0, w, h * 0.38);
        ctx.fillStyle = '#3b7391';
        ctx.fillRect(0, h * 0.38, w, h * 0.44);
        ctx.fillStyle = '#e6c39c';
        ctx.fillRect(0, h * 0.76, w, h * 0.24);
        ctx.fillStyle = '#9c5a36';
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.moveTo(30, h * 0.78);
        ctx.lineTo(30, 150);
        ctx.arc(w * 0.5, 150, w * 0.5 - 30, Math.PI, 0, false);
        ctx.lineTo(w - 22, h * 0.78);
        ctx.closePath();
        ctx.fill('evenodd');
        return;
      }

      if (id === 'purple_smoke') {
        ctx.fillStyle = '#040306';
        ctx.fillRect(0, 0, w, h);
        for (let layer = 0; layer < 12; layer++) {
          const t = layer / 12;
          const yCenter = 60 + t * (h - 110);
          ctx.strokeStyle = 'rgba(218, 196, 224, 0.18)';
          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.moveTo(w * 0.5 - 60, yCenter);
          ctx.quadraticCurveTo(w * 0.5 + 80, yCenter + 20, w * 0.5 - 40, yCenter + 50);
          ctx.stroke();
        }
        return;
      }

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.54);
      skyGrad.addColorStop(0.0, '#7c6f82');
      skyGrad.addColorStop(0.24, '#c48379');
      skyGrad.addColorStop(0.48, '#f08a4b');
      skyGrad.addColorStop(0.78, '#f8a541');
      skyGrad.addColorStop(1.0, '#ffd269');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h * 0.55);

      const horY = Math.round(h * 0.53);
      ctx.fillStyle = '#4a3631';
      ctx.fillRect(0, horY - 46, Math.round(w * 0.67), 46);
      ctx.fillStyle = '#2d2122';
      ctx.fillRect(0, horY - 3, w, 8);

      const waterTop = horY + 5;
      const waterGrad = ctx.createLinearGradient(0, waterTop, 0, h);
      waterGrad.addColorStop(0.0, '#b86c52');
      waterGrad.addColorStop(0.5, '#7a4640');
      waterGrad.addColorStop(1.0, '#24181e');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, waterTop, w, h - waterTop);

      ctx.fillStyle = '#181114';
      ctx.beginPath();
      ctx.moveTo(w, h * 0.56);
      ctx.lineTo(w * 0.44, h);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#f59e56';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(w + 5, h * 0.56);
      ctx.lineTo(w * 0.46, h + 5);
      ctx.stroke();
    },
  };

  const VLPhoneAudio = {
    ringtone: 'ringtone1',
    smsTone: 'sms1',
    dnd: false,
    volume: 80,
    activeAudio: null,

    playFile(filename, loop) {
      this.stop();
      if (this.dnd) return null;
      try {
        const audio = new Audio(`sounds/${filename}.mp3`);
        audio.volume = Math.max(0, Math.min(1, this.volume / 100));
        audio.loop = Boolean(loop);
        audio.play().catch(() => {});
        this.activeAudio = audio;
        return audio;
      } catch (e) {
        return null;
      }
    },

    playGudki() { return this.playFile('gudki', true); },
    playRingtone() { return this.playFile(this.ringtone, true); },
    playSms() { return this.playFile(this.smsTone, false); },

    stop() {
      if (this.activeAudio) {
        try {
          this.activeAudio.pause();
          this.activeAudio.currentTime = 0;
        } catch (e) {}
        this.activeAudio = null;
      }
    },

    setVolume(val) {
      this.volume = Math.max(0, Math.min(100, Math.round(val)));
      if (this.activeAudio) this.activeAudio.volume = this.volume / 100;
      if (window.VLPhoneApps && VLPhoneApps.playerAudio) {
        VLPhoneApps.playerAudio.volume = this.volume / 100;
      }
    },
  };
