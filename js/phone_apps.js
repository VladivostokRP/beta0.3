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
  const VLPhoneApps = {
    brightness: 100,
    wallpaperId: 'sunset_embankment',
    volHudTimer: null,
    desktopOrder: ['browser', 'player', 'settings', 'racing', 'yougram', 'notes', 'gis2', 'taxi', 'gallery'],

    appMeta: {
      phone: { label: 'Телефон', bg: 'linear-gradient(135deg, #22c55e, #15803d)', icon: 'phone' },
      sms: { label: 'СМС', bg: 'linear-gradient(135deg, #38bdf8, #0284c7)', icon: 'sms' },
      bank: { label: 'Банк', bg: 'linear-gradient(135deg, #f59e0b, #b45309)', icon: 'bank' },
      camera: { label: 'Камера', bg: 'linear-gradient(135deg, #475569, #1e293b)', icon: 'camera' },
      browser: { label: 'Браузер', bg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', icon: 'browser' },
      player: { label: 'Плеер', bg: 'linear-gradient(135deg, #ec4899, #be185d)', icon: 'player' },
      settings: { label: 'Настройки', bg: 'linear-gradient(135deg, #64748b, #334155)', icon: 'settings' },
      racing: { label: 'Гонки', bg: 'linear-gradient(135deg, #ef4444, #991b1b)', icon: 'racing' },
      yougram: { label: 'Yougram', bg: 'linear-gradient(135deg, #d946ef, #7e22ce)', icon: 'yougram' },
      notes: { label: 'Заметки', bg: 'linear-gradient(135deg, #eab308, #a16207)', icon: 'notes' },
      gis2: { label: '2ГИС', bg: 'linear-gradient(135deg, #10b981, #047857)', icon: 'gis2' },
      taxi: { label: 'ДВ Такси', bg: 'linear-gradient(135deg, #facc15, #ca8a04)', icon: 'taxi' },
      gallery: { label: 'Галерея', bg: 'linear-gradient(135deg, #06b6d4, #0e7490)', icon: 'gallery' },
    },

    smsThreads: [
      { id: 'bank_info', sender: 'ПримСоцБанк', messages: [{ from: 'them', text: 'Добро пожаловать во Владивосток! Счёт активен.' }] },
      { id: 'gov_info', sender: 'Госуслуги ПК', messages: [{ from: 'them', text: 'Оформление прав и лицензий доступно в МФЦ и автошколе.' }] },
    ],
    activeSmsId: 'bank_info',

    notesFolders: [
      { id: 'personal', name: 'Личное', notes: [{ id: 'n1', title: 'Планы в городе', text: 'Осмотреться на набережной, зайти в банк.' }] },
      { id: 'work', name: 'Коды', notes: [{ id: 'n2', title: 'Экстренные службы', text: 'МВД: 102 | Скорая: 103 | МЧС: 112' }] },
    ],
    activeFolderId: 'personal',
    editingNoteId: null,

    customMapPoints: [
      { id: 'pt_home', name: 'Набережная (Старт)', x: 0, y: 0 },
    ],

    playlist: [
      { title: 'Трек 1 (sounds/track1.mp3)', file: 'sounds/track1.mp3' },
      { title: 'Трек 2 (sounds/track2.mp3)', file: 'sounds/track2.mp3' },
      { title: 'Трек 3 (sounds/track3.mp3)', file: 'sounds/track3.mp3' },
    ],
    trackIdx: 0,
    playerAudio: null,
    raceInterval: null,

    init() {
      const screen = document.getElementById('vl-phone-screen');
      if (!screen) {
        setTimeout(() => this.init(), 50);
        return;
      }

      injectPhoneAppsStyles();
      this.enhanceHardwareUI(screen);
      this.renderDesktopIcons();
      this.bindHardwareButtons();
      this.bindHomeCleanup();
    },

    enhanceHardwareUI(screen) {
      if (!document.getElementById('vl-phone-brightness-veil')) {
        const brightVeil = document.createElement('div');
        brightVeil.className = 'vl-phone-brightness-veil';
        brightVeil.id = 'vl-phone-brightness-veil';
        screen.appendChild(brightVeil);
      }

      if (!document.getElementById('vl-phone-vol-hud')) {
        const volHud = document.createElement('div');
        volHud.className = 'vl-phone-vol-hud';
        volHud.id = 'vl-phone-vol-hud';
        volHud.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2">
            <path d="M11 5L6 9H2V15H6L11 19V5Z"/><path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5"/>
          </svg>
          <div class="vl-phone-vol-track">
            <div class="vl-phone-vol-fill" id="vl-phone-vol-fill"></div>
          </div>
        `;
        screen.appendChild(volHud);
      }

      const indicators = screen.querySelector('.vl-phone-indicators');
      if (indicators && !document.getElementById('vl-phone-dnd-badge')) {
        const dndSpan = document.createElement('span');
        dndSpan.className = 'vl-phone-dnd-badge';
        dndSpan.id = 'vl-phone-dnd-badge';
        dndSpan.innerHTML = `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`;
        indicators.prepend(dndSpan);
      }

      const desktop = document.getElementById('vl-phone-desktop');
      if (desktop && !document.getElementById('vl-phone-bottom-dock')) {
        const dock = document.createElement('div');
        dock.className = 'vl-phone-bottom-dock';
        dock.id = 'vl-phone-bottom-dock';
        desktop.appendChild(dock);
      }
    },

    bindHardwareButtons() {
      const btnUp = document.querySelector('.vl-phone-btn-vol1');
      const btnDown = document.querySelector('.vl-phone-btn-vol2');

      const changeVol = (delta) => {
        VLPhoneAudio.setVolume(VLPhoneAudio.volume + delta);
        this.showVolumeHud();
        const slider = document.getElementById('vl-set-vol-range');
        if (slider) slider.value = String(VLPhoneAudio.volume);
      };

      if (btnUp) {
        btnUp.onclick = (e) => {
          e.stopPropagation();
          changeVol(10);
        };
      }
      if (btnDown) {
        btnDown.onclick = (e) => {
          e.stopPropagation();
          changeVol(-10);
        };
      }
    },

    showVolumeHud() {
      const hud = document.getElementById('vl-phone-vol-hud');
      const fill = document.getElementById('vl-phone-vol-fill');
      if (!hud || !fill) return;

      fill.style.height = `${VLPhoneAudio.volume}%`;
      hud.classList.add('visible');

      clearTimeout(this.volHudTimer);
      this.volHudTimer = setTimeout(() => {
        hud.classList.remove('visible');
      }, 1500);
    },

    setBrightness(val) {
      this.brightness = Math.max(20, Math.min(100, Math.round(val)));
      const veil = document.getElementById('vl-phone-brightness-veil');
      if (veil) {
        veil.style.opacity = (((100 - this.brightness) / 100) * 0.85).toFixed(2);
      }
    },

    bindHomeCleanup() {
      const stopAllMedia = () => {
        VLPhoneAudio.stop();
        if (this.raceInterval) {
          clearInterval(this.raceInterval);
          this.raceInterval = null;
        }
      };
      document.getElementById('vl-phone-home-btn')?.addEventListener('click', stopAllMedia);
      document.getElementById('vl-phone-btn-power')?.addEventListener('click', stopAllMedia);
    },

    createAppIconElement(appId) {
      const meta = this.appMeta[appId];
      if (!meta) return null;
      const el = document.createElement('div');
      el.className = 'vl-app-item';
      el.innerHTML = `
        <div class="vl-app-icon-box" style="background: ${meta.bg};">
          ${APP_ICONS[meta.icon] || APP_ICONS.browser}
        </div>
        <span class="vl-app-label">${meta.label}</span>
      `;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openApp(appId);
      });
      return el;
    },

    renderDesktopIcons() {
      const grid = document.getElementById('vl-phone-apps-grid');
      const dock = document.getElementById('vl-phone-bottom-dock');
      if (!grid || !dock) return;

      grid.innerHTML = '';
      dock.innerHTML = '';

      this.desktopOrder.forEach((appId) => {
        const node = this.createAppIconElement(appId);
        if (node) grid.appendChild(node);
      });

      ['phone', 'sms', 'bank', 'camera'].forEach((dockId) => {
        const node = this.createAppIconElement(dockId);
        if (node) dock.appendChild(node);
      });
    },

    openAppView(title, bodyHtml) {
      const view = document.getElementById('vl-phone-app-view');
      if (!view) return null;
      if (window.VLPhone) VLPhone.activeApp = title;
      view.innerHTML = `
        <div class="vl-app-header">
          <span>${title}</span>
          <span style="font-size:9px; color:#94a3b8;">VL-OS</span>
        </div>
        <div class="vl-app-body" id="vl-app-body">${bodyHtml}</div>
      `;
      view.classList.add('open');
      return document.getElementById('vl-app-body');
    },
    openApp(appId) {
      if (appId === 'camera') {
        if (window.VLPhoneCamera && typeof VLPhoneCamera.openCameraApp === 'function') {
          return VLPhoneCamera.openCameraApp();
        }
        return this.openAppView('Камера', '<div class="vl-app-card">Модуль камеры не подключён.</div>');
      }

      if (appId === 'gallery') {
        if (window.VLPhoneGallery && typeof VLPhoneGallery.openGalleryApp === 'function') {
          return VLPhoneGallery.openGalleryApp();
        }
        return this.openAppView('Галерея', '<div class="vl-app-card">Модуль галереи не подключён.</div>');
      }

      if (appId === 'yougram') {
        if (window.VLYougram && typeof VLYougram.openApp === 'function') {
          return VLYougram.openApp();
        }
        if (window.VLBus) VLBus.emit('phone:open_yougram');
        return this.openAppView('Yougram', '<div class="vl-app-card" style="text-align:center; padding:18px 10px;">Соцсеть Yougram готовится к запуску.</div>');
      }

      if (appId === 'phone') return this.renderPhoneDialerApp();
      if (appId === 'sms') return this.renderSmsApp();
      if (appId === 'bank') return this.renderBankApp();
      if (appId === 'player') return this.renderPlayerApp();
      if (appId === 'browser') return this.renderBrowserApp();
      if (appId === 'settings') return this.renderSettingsApp();
      if (appId === 'notes') return this.renderNotesApp();
      if (appId === 'gis2') return this.render2GisApp();
      if (appId === 'taxi') return this.renderTaxiApp();
      if (appId === 'racing') return this.renderRacingApp();
    },

    renderPhoneDialerApp() {
      const body = this.openAppView('Телефон', `
        <div class="vl-app-card" style="text-align:center;">
          <input id="vl-dial-num" class="vl-app-input" style="text-align:center; font-size:14px; font-weight:800;" placeholder="Введите номер" />
          <div id="vl-call-status" style="margin-top:5px; font-size:10px; color:#38bdf8; min-height:14px;"></div>
        </div>
        <div class="vl-dial-grid" id="vl-dial-pad"></div>
        <div style="display:flex; gap:6px; margin-top:8px;">
          <button id="vl-call-start" class="vl-app-btn" style="background:#16a34a;">Позвонить</button>
          <button id="vl-call-stop" class="vl-app-btn" style="background:#dc2626;">Сброс</button>
        </div>
        <div class="vl-app-card" style="margin-top:8px;">
          <div style="font-weight:700; margin-bottom:5px; color:#93c5fd;">Экстренные службы</div>
          <div style="display:flex; gap:5px;">
            <button class="vl-app-btn vl-quick-call" data-num="102" style="background:#1e3a8a;">102 МВД</button>
            <button class="vl-app-btn vl-quick-call" data-num="103" style="background:#991b1b;">103 СМП</button>
            <button class="vl-app-btn vl-quick-call" data-num="112" style="background:#b45309;">112 МЧС</button>
          </div>
        </div>
      `);
      if (!body) return;

      const pad = document.getElementById('vl-dial-pad');
      const numInp = document.getElementById('vl-dial-num');
      const status = document.getElementById('vl-call-status');

      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '⌫'].forEach((k) => {
        const b = document.createElement('button');
        b.className = 'vl-dial-key';
        b.textContent = k;
        b.onclick = () => {
          if (k === '⌫') numInp.value = numInp.value.slice(0, -1);
          else numInp.value += k;
        };
        pad.appendChild(b);
      });

      const startCall = (targetNum) => {
        const n = (targetNum || numInp.value || '').trim();
        if (!n) return;
        numInp.value = n;
        status.textContent = `Вызов ${n}... Идут гудки`;
        VLPhoneAudio.playGudki();
      };

      document.getElementById('vl-call-start').onclick = () => startCall();
      document.getElementById('vl-call-stop').onclick = () => {
        VLPhoneAudio.stop();
        status.textContent = 'Вызов завершён';
      };
      body.querySelectorAll('.vl-quick-call').forEach((btn) => {
        btn.onclick = () => startCall(btn.dataset.num);
      });
    },

    renderSmsApp() {
      const thread = this.smsThreads.find((t) => t.id === this.activeSmsId) || this.smsThreads[0];
      const msgsHtml = thread.messages
        .map((m) => `
          <div style="margin-bottom:6px; text-align:${m.from === 'me' ? 'right' : 'left'};">
            <span style="display:inline-block; max-width:85%; padding:6px 9px; border-radius:10px; background:${m.from === 'me' ? '#2563eb' : 'rgba(51,65,85,0.9)'}; color:#fff; font-size:10px;">
              ${m.text}
            </span>
          </div>
        `)
        .join('');

      const body = this.openAppView(`СМС • ${thread.sender}`, `
        <div style="display:flex; gap:4px; margin-bottom:7px; overflow-x:auto;">
          ${this.smsThreads.map((t) => `
            <button class="vl-app-btn vl-sms-tab" data-id="${t.id}" style="padding:5px 8px; background:${t.id === thread.id ? '#0284c7' : '#1e293b'};">${t.sender}</button>
          `).join('')}
        </div>
        <div class="vl-app-card" style="min-height:185px; max-height:215px; overflow-y:auto;">${msgsHtml}</div>
        <div style="display:flex; gap:5px;">
          <input id="vl-sms-input" class="vl-app-input" placeholder="Текст СМС..." />
          <button id="vl-sms-send" class="vl-app-btn" style="width:64px;">Отпр.</button>
        </div>
      `);
      if (!body) return;

      body.querySelectorAll('.vl-sms-tab').forEach((b) => {
        b.onclick = () => {
          this.activeSmsId = b.dataset.id;
          this.renderSmsApp();
        };
      });

      document.getElementById('vl-sms-send').onclick = () => {
        const inp = document.getElementById('vl-sms-input');
        const txt = (inp.value || '').trim();
        if (!txt) return;
        thread.messages.push({ from: 'me', text: txt });
        VLPhoneAudio.playSms();
        this.renderSmsApp();
      };
    },

    renderBankApp() {
      const p = window.VLCore?.player;
      const bankBal = Number.isFinite(p?.bank) ? p.bank : 5000;
      const cashBal = Number.isFinite(p?.cash) ? p.cash : 1500;

      const body = this.openAppView('ПримСоцБанк', `
        <div class="vl-app-card" style="background:linear-gradient(135deg, #1e3a8a, #0f172a); border-color:rgba(96,165,250,0.4);">
          <div style="font-size:9px; color:#93c5fd; text-transform:uppercase;">Карта МИР • Владивосток</div>
          <div style="font-size:18px; font-weight:900; color:#ffffff; margin:4px 0;">${bankBal.toLocaleString('ru-RU')} ₽</div>
          <div style="font-size:9.5px; color:#cbd5e1;">Наличные с собой: ${cashBal.toLocaleString('ru-RU')} ₽</div>
        </div>
        <div class="vl-app-card">
          <div style="font-weight:700; margin-bottom:6px;">Перевод по ID игрока</div>
          <input id="vl-bank-to" class="vl-app-input" placeholder="ID получателя (например 2)" style="margin-bottom:5px;" />
          <input id="vl-bank-sum" type="number" class="vl-app-input" placeholder="Сумма ₽" style="margin-bottom:6px;" />
          <button id="vl-bank-send" class="vl-app-btn">Перевести</button>
          <div id="vl-bank-msg" style="margin-top:5px; font-size:9.5px; color:#4ade80;"></div>
        </div>
      `);
      if (!body) return;

      document.getElementById('vl-bank-send').onclick = () => {
        const to = (document.getElementById('vl-bank-to').value || '').trim();
        const sum = Math.floor(Number(document.getElementById('vl-bank-sum').value) || 0);
        const msg = document.getElementById('vl-bank-msg');
        if (!to || sum <= 0 || sum > bankBal) {
          msg.style.color = '#f87171';
          msg.textContent = 'Проверьте ID получателя и достаточность средств.';
          return;
        }
        if (p) p.bank -= sum;
        VLPhoneAudio.playSms();
        this.smsThreads[0].messages.push({ from: 'them', text: `Списание: -${sum} ₽. Перевод ID ${to}.` });
        this.renderBankApp();
      };
    },

    renderPlayerApp() {
      const tr = this.playlist[this.trackIdx] || this.playlist[0];
      const body = this.openAppView('Аудиоплеер', `
        <div class="vl-app-card" style="text-align:center;">
          <div style="font-size:10px; color:#f472b6; font-weight:700;">ПАПКА SOUNDS/</div>
          <div id="vl-pl-title" style="font-size:11.5px; font-weight:800; color:#fff; margin:6px 0;">${tr.title}</div>
          <input id="vl-pl-seek" type="range" min="0" max="100" value="0" style="width:100%; accent-color:#ec4899; margin:8px 0;" />
          <div style="display:flex; justify-content:space-between; font-size:9px; color:#94a3b8; margin-bottom:8px;">
            <span id="vl-pl-cur">0:00</span>
            <span id="vl-pl-dur">0:00</span>
          </div>
          <div style="display:flex; gap:6px;">
            <button id="vl-pl-prev" class="vl-app-btn" style="background:#334155;">◀◀</button>
            <button id="vl-pl-toggle" class="vl-app-btn" style="background:#db2777;">▶ / ❚❚</button>
            <button id="vl-pl-next" class="vl-app-btn" style="background:#334155;">▶▶</button>
          </div>
        </div>
        <div class="vl-app-card">
          <div style="font-weight:700; margin-bottom:5px;">Добавить трек из sounds/</div>
          <div style="display:flex; gap:5px;">
            <input id="vl-pl-custom" class="vl-app-input" placeholder="Имя файла без .mp3" />
            <button id="vl-pl-add" class="vl-app-btn" style="width:52px;">+</button>
          </div>
        </div>
      `);
      if (!body) return;

      const seek = document.getElementById('vl-pl-seek');
      const curLbl = document.getElementById('vl-pl-cur');
      const durLbl = document.getElementById('vl-pl-dur');
      const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

      const loadAndPlay = (idx) => {
        this.trackIdx = (idx + this.playlist.length) % this.playlist.length;
        const item = this.playlist[this.trackIdx];
        document.getElementById('vl-pl-title').textContent = item.title;

        if (this.playerAudio) this.playerAudio.pause();
        this.playerAudio = new Audio(item.file);
        this.playerAudio.volume = VLPhoneAudio.volume / 100;
        this.playerAudio.ontimeupdate = () => {
          if (!this.playerAudio || !this.playerAudio.duration) return;
          seek.value = String(Math.floor((this.playerAudio.currentTime / this.playerAudio.duration) * 100));
          curLbl.textContent = fmt(this.playerAudio.currentTime);
          durLbl.textContent = fmt(this.playerAudio.duration);
        };
        this.playerAudio.play().catch(() => {});
      };

      document.getElementById('vl-pl-toggle').onclick = () => {
        if (!this.playerAudio) return loadAndPlay(this.trackIdx);
        if (this.playerAudio.paused) this.playerAudio.play().catch(() => {});
        else this.playerAudio.pause();
      };
      document.getElementById('vl-pl-prev').onclick = () => loadAndPlay(this.trackIdx - 1);
      document.getElementById('vl-pl-next').onclick = () => loadAndPlay(this.trackIdx + 1);

      seek.oninput = () => {
        if (this.playerAudio && this.playerAudio.duration) {
          this.playerAudio.currentTime = (Number(seek.value) / 100) * this.playerAudio.duration;
        }
      };

      document.getElementById('vl-pl-add').onclick = () => {
        const name = (document.getElementById('vl-pl-custom').value || '').trim();
        if (!name) return;
        this.playlist.push({ title: `${name}.mp3`, file: `sounds/${name}.mp3` });
        loadAndPlay(this.playlist.length - 1);
      };
    },

    renderBrowserApp() {
      const sites = window.VLWebSites || [
        { url: 'vl-gov.ru', title: 'Портал Правительства Приморского края', desc: 'Электронная запись, штрафы, вакансии госструктур.' },
        { url: 'drom-vl.ru', title: 'Авторынок Владивостока', desc: 'Каталог праворульных и отечественных авто с пробегом.' },
        { url: 'vl-news.ru', title: 'Новости Владивостока VL.RU', desc: 'Погода в бухте Золотой Рог, пробки на Золотом мосту.' },
      ];
      window.VLWebSites = sites;

      this.openAppView('Браузер VL-Web', `
        <div class="vl-app-card" style="padding:6px;">
          <input class="vl-app-input" value="https://vl-portal.ru" readonly />
        </div>
        ${sites.map((s) => `
          <div class="vl-app-card">
            <div style="font-size:9px; color:#38bdf8;">${s.url}</div>
            <div style="font-weight:800; color:#fff; margin:2px 0;">${s.title}</div>
            <div style="font-size:10px; color:#cbd5e1;">${s.desc}</div>
          </div>
        `).join('')}
      `);
    },
    renderSettingsApp() {
      const ringOptions = [1, 2, 3, 4, 5, 6]
        .map((n) => `<option value="ringtone${n}" ${VLPhoneAudio.ringtone === 'ringtone' + n ? 'selected' : ''}>Рингтон ${n} (ringtone${n}.mp3)</option>`)
        .join('');
      const smsOptions = [1, 2, 3, 4, 5, 6]
        .map((n) => `<option value="sms${n}" ${VLPhoneAudio.smsTone === 'sms' + n ? 'selected' : ''}>Звук СМС ${n} (sms${n}.mp3)</option>`)
        .join('');

      const body = this.openAppView('Настройки', `
        <div class="vl-app-card">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <span style="font-weight:700;">Не беспокоить</span>
            <input id="vl-set-dnd" type="checkbox" ${VLPhoneAudio.dnd ? 'checked' : ''} style="width:16px; height:16px; accent-color:#a855f7; cursor:pointer;" />
          </div>
        </div>

        <div class="vl-app-card">
          <div style="font-weight:700; margin-bottom:4px;">Яркость дисплея: <span id="vl-set-br-val">${this.brightness}%</span></div>
          <input id="vl-set-br-range" type="range" min="20" max="100" value="${this.brightness}" style="width:100%; accent-color:#38bdf8;" />
          <div style="font-weight:700; margin:6px 0 4px;">Громкость звука: <span id="vl-set-vol-val">${VLPhoneAudio.volume}%</span></div>
          <input id="vl-set-vol-range" type="range" min="0" max="100" value="${VLPhoneAudio.volume}" style="width:100%; accent-color:#38bdf8;" />
        </div>

        <div class="vl-app-card">
          <div style="font-weight:700; margin-bottom:4px;">Мелодия звонка (sounds/)</div>
          <div style="display:flex; gap:4px; margin-bottom:6px;">
            <select id="vl-set-ring" class="vl-app-select">${ringOptions}</select>
            <button id="vl-test-ring" class="vl-app-btn" style="width:44px;">▶</button>
          </div>
          <div style="font-weight:700; margin-bottom:4px;">Звук СМС (sounds/)</div>
          <div style="display:flex; gap:4px;">
            <select id="vl-set-sms" class="vl-app-select">${smsOptions}</select>
            <button id="vl-test-sms" class="vl-app-btn" style="width:44px;">▶</button>
          </div>
        </div>

        <div class="vl-app-card">
          <div style="font-weight:700; margin-bottom:4px;">Обои рабочего стола</div>
          <div class="vl-wall-grid" id="vl-wall-grid"></div>
        </div>

        <div class="vl-app-card">
          <div style="font-weight:700; margin-bottom:5px;">Порядок приложений на экране</div>
          <div id="vl-order-list"></div>
        </div>
      `);
      if (!body) return;

      document.getElementById('vl-set-dnd').onchange = (e) => {
        VLPhoneAudio.dnd = e.target.checked;
        if (VLPhoneAudio.dnd) VLPhoneAudio.stop();
        document.getElementById('vl-phone-dnd-badge')?.classList.toggle('active', VLPhoneAudio.dnd);
      };

      document.getElementById('vl-set-br-range').oninput = (e) => {
        this.setBrightness(Number(e.target.value));
        document.getElementById('vl-set-br-val').textContent = `${this.brightness}%`;
      };
      document.getElementById('vl-set-vol-range').oninput = (e) => {
        VLPhoneAudio.setVolume(Number(e.target.value));
        document.getElementById('vl-set-vol-val').textContent = `${VLPhoneAudio.volume}%`;
        this.showVolumeHud();
      };

      document.getElementById('vl-set-ring').onchange = (e) => {
        VLPhoneAudio.ringtone = e.target.value;
      };
      document.getElementById('vl-test-ring').onclick = () => {
        VLPhoneAudio.playRingtone();
        setTimeout(() => VLPhoneAudio.stop(), 3000);
      };
      document.getElementById('vl-set-sms').onchange = (e) => {
        VLPhoneAudio.smsTone = e.target.value;
      };
      document.getElementById('vl-test-sms').onclick = () => VLPhoneAudio.playSms();

      const wallGrid = document.getElementById('vl-wall-grid');
      VLWallpapers.list.forEach((wItem) => {
        const box = document.createElement('div');
        box.className = `vl-wall-thumb ${this.wallpaperId === wItem.id ? 'active' : ''}`;
        box.title = wItem.name;
        const miniCanvas = document.createElement('canvas');
        miniCanvas.style.width = '100%';
        miniCanvas.style.height = '100%';
        VLWallpapers.drawToCanvas(miniCanvas, wItem.id);
        box.appendChild(miniCanvas);

        box.onclick = () => {
          this.wallpaperId = wItem.id;
          VLWallpapers.drawToCanvas(document.getElementById('vl-phone-wallpaper'), wItem.id);
          this.renderSettingsApp();
        };
        wallGrid.appendChild(box);
      });

      const orderList = document.getElementById('vl-order-list');
      this.desktopOrder.forEach((appId, idx) => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex; align-items:center; justify-content:space-between; padding:3px 0; border-bottom:1px solid rgba(255,255,255,0.06);';
        row.innerHTML = `
          <span>${this.appMeta[appId]?.label || appId}</span>
          <div style="display:flex; gap:4px;">
            <button class="vl-app-btn vl-mv-up" style="width:24px; padding:2px 0; background:#334155;">↑</button>
            <button class="vl-app-btn vl-mv-dn" style="width:24px; padding:2px 0; background:#334155;">↓</button>
          </div>
        `;
        row.querySelector('.vl-mv-up').onclick = () => {
          if (idx === 0) return;
          [this.desktopOrder[idx - 1], this.desktopOrder[idx]] = [this.desktopOrder[idx], this.desktopOrder[idx - 1]];
          this.renderDesktopIcons();
          this.renderSettingsApp();
        };
        row.querySelector('.vl-mv-dn').onclick = () => {
          if (idx >= this.desktopOrder.length - 1) return;
          [this.desktopOrder[idx + 1], this.desktopOrder[idx]] = [this.desktopOrder[idx], this.desktopOrder[idx + 1]];
          this.renderDesktopIcons();
          this.renderSettingsApp();
        };
        orderList.appendChild(row);
      });
    },

    renderNotesApp() {
      const folder = this.notesFolders.find((f) => f.id === this.activeFolderId) || this.notesFolders[0];
      const editingNote = folder.notes.find((n) => n.id === this.editingNoteId);

      if (editingNote) {
        const body = this.openAppView(`Заметка • ${folder.name}`, `
          <input id="vl-note-title" class="vl-app-input" value="${editingNote.title}" style="margin-bottom:6px; font-weight:700;" />
          <textarea id="vl-note-text" class="vl-app-textarea" rows="8" style="margin-bottom:6px;">${editingNote.text}</textarea>
          <div style="display:flex; gap:5px;">
            <button id="vl-note-save" class="vl-app-btn" style="background:#16a34a;">Сохранить</button>
            <button id="vl-note-del" class="vl-app-btn" style="background:#dc2626;">Удалить</button>
          </div>
        `);
        if (!body) return;
        document.getElementById('vl-note-save').onclick = () => {
          editingNote.title = document.getElementById('vl-note-title').value.trim() || 'Без названия';
          editingNote.text = document.getElementById('vl-note-text').value;
          this.editingNoteId = null;
          this.renderNotesApp();
        };
        document.getElementById('vl-note-del').onclick = () => {
          folder.notes = folder.notes.filter((n) => n.id !== editingNote.id);
          this.editingNoteId = null;
          this.renderNotesApp();
        };
        return;
      }

      const body = this.openAppView('Заметки', `
        <div style="display:flex; gap:4px; margin-bottom:6px; overflow-x:auto;">
          ${this.notesFolders.map((f) => `
            <button class="vl-app-btn vl-fld-btn" data-id="${f.id}" style="padding:4px 7px; background:${f.id === folder.id ? '#ca8a04' : '#1e293b'};">${f.name}</button>
          `).join('')}
          <button id="vl-fld-add" class="vl-app-btn" style="width:32px; padding:4px 0; background:#334155;">+</button>
        </div>
        ${folder.notes.map((n) => `
          <div class="vl-app-card vl-note-card" data-id="${n.id}" style="cursor:pointer;">
            <div style="font-weight:800; color:#facc15;">${n.title}</div>
            <div style="font-size:10px; color:#cbd5e1; margin-top:2px;">${n.text.slice(0, 60)}</div>
          </div>
        `).join('')}
        <button id="vl-note-new" class="vl-app-btn" style="margin-top:4px;">+ Новая заметка</button>
      `);
      if (!body) return;

      body.querySelectorAll('.vl-fld-btn').forEach((b) => {
        b.onclick = () => {
          this.activeFolderId = b.dataset.id;
          this.renderNotesApp();
        };
      });
      document.getElementById('vl-fld-add').onclick = () => {
        const id = 'fld_' + Date.now();
        this.notesFolders.push({ id, name: `Папка ${this.notesFolders.length + 1}`, notes: [] });
        this.activeFolderId = id;
        this.renderNotesApp();
      };
      body.querySelectorAll('.vl-note-card').forEach((c) => {
        c.onclick = () => {
          this.editingNoteId = c.dataset.id;
          this.renderNotesApp();
        };
      });
      document.getElementById('vl-note-new').onclick = () => {
        const nid = 'n_' + Date.now();
        folder.notes.push({ id: nid, title: 'Новая заметка', text: '' });
        this.editingNoteId = nid;
        this.renderNotesApp();
      };
    },

    getAllMapLocations() {
      const worldPts = (window.VLHud && Array.isArray(VLHud.mapPoints)) ? VLHud.mapPoints : [];
      return [...worldPts, ...this.customMapPoints];
    },

    render2GisApp() {
      const allPts = this.getAllMapLocations();
      const body = this.openAppView('2ГИС Владивосток', `
        <div class="vl-app-card" style="padding:6px;">
          <canvas id="vl-2gis-canvas" width="210" height="115" style="width:100%; height:115px; border-radius:8px; display:block;"></canvas>
        </div>
        <div class="vl-app-card">
          <div style="font-weight:700; margin-bottom:4px; color:#34d399;">Добавить точку (X Y Имя)</div>
          <div style="display:flex; gap:4px; margin-bottom:5px;">
            <input id="vl-gis-raw" class="vl-app-input" placeholder="Например: 200 242 Дом" />
            <button id="vl-gis-add" class="vl-app-btn" style="width:42px; background:#059669;">+</button>
          </div>
          <div style="max-height:115px; overflow-y:auto;">
            ${allPts.map((pt) => {
              const isCustom = this.customMapPoints.some((c) => c.id === pt.id);
              return `
                <div style="display:flex; align-items:center; justify-content:space-between; padding:4px 0; border-bottom:1px solid rgba(255,255,255,0.07);">
                  <div>
                    <div style="font-weight:700; font-size:10px;">${pt.name}</div>
                    <div style="font-size:8.5px; color:#94a3b8;">X: ${Math.round(pt.x)} | Y: ${Math.round(pt.y)}</div>
                  </div>
                  <div style="display:flex; gap:3px;">
                    <button class="vl-app-btn vl-gis-go" data-x="${pt.x}" data-y="${pt.y}" data-name="${pt.name}" style="width:42px; padding:3px 0; background:#0284c7;">GPS</button>
                    ${isCustom ? `<button class="vl-app-btn vl-gis-del" data-id="${pt.id}" style="width:24px; padding:3px 0; background:#dc2626;">✕</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `);
      if (!body) return;

      const mc = document.getElementById('vl-2gis-canvas');
      if (mc) {
        const g = mc.getContext('2d');
        g.fillStyle = '#1e293b';
        g.fillRect(0, 0, 210, 115);
        g.fillStyle = '#0f3b69';
        g.beginPath();
        g.moveTo(0, 78);
        g.quadraticCurveTo(105, 68, 210, 86);
        g.lineTo(210, 115);
        g.lineTo(0, 115);
        g.closePath();
        g.fill();
        g.strokeStyle = '#475569';
        g.lineWidth = 2;
        g.strokeRect(14, 14, 52, 24);
        g.strokeRect(78, 12, 60, 26);
        g.strokeRect(148, 16, 48, 22);
        g.strokeStyle = '#f59e0b';
        g.lineWidth = 2.2;
        g.beginPath();
        g.moveTo(0, 56);
        g.lineTo(210, 52);
        g.moveTo(118, 10);
        g.lineTo(118, 96);
        g.stroke();
      }

      document.getElementById('vl-gis-add').onclick = () => {
        const raw = (document.getElementById('vl-gis-raw').value || '').trim();
        const match = raw.match(/^(-?\d+)\s+(-?\d+)\s+(.+)$/);
        if (!match) return;
        this.customMapPoints.push({
          id: 'cust_' + Date.now(),
          name: match[3].trim(),
          x: Number(match[1]),
          y: Number(match[2]),
        });
        this.render2GisApp();
      };

      body.querySelectorAll('.vl-gis-go').forEach((b) => {
        b.onclick = () => {
          const x = Number(b.dataset.x);
          const y = Number(b.dataset.y);
          if (window.VLHud && typeof VLHud.registerMapPoint === 'function') {
            VLHud.registerMapPoint({ id: 'gps_target', name: b.dataset.name, x, y, color: '#22C55E' });
          }
          if (window.VLChat) {
            VLChat.addMessage(`[2ГИС] Маршрут проложен: ${b.dataset.name} (X: ${x}, Y: ${y}).`, '#34D399');
          }
        };
      });

      body.querySelectorAll('.vl-gis-del').forEach((b) => {
        b.onclick = () => {
          this.customMapPoints = this.customMapPoints.filter((p) => p.id !== b.dataset.id);
          this.render2GisApp();
        };
      });
    },

    renderTaxiApp() {
      const locs = this.getAllMapLocations();
      const body = this.openAppView('ДВ Такси', `
        <div class="vl-app-card">
          <div style="font-weight:700; color:#facc15; margin-bottom:5px;">Куда поедем?</div>
          <select id="vl-taxi-dest" class="vl-app-select" style="margin-bottom:8px;">
            ${locs.map((l) => `<option value="${l.x},${l.y}">${l.name} (X:${Math.round(l.x)} Y:${Math.round(l.y)})</option>`).join('')}
          </select>
          <div style="font-size:10px; color:#cbd5e1; margin-bottom:8px;">Тариф: Эконом Приморье • Подача 1 мин</div>
          <button id="vl-taxi-order" class="vl-app-btn" style="background:#eab308; color:#0f172a;">Вызвать ДВ Такси (150 ₽)</button>
          <div id="vl-taxi-status" style="margin-top:6px; font-size:10px; color:#4ade80;"></div>
        </div>
      `);
      if (!body) return;

      document.getElementById('vl-taxi-order').onclick = () => {
        const sel = document.getElementById('vl-taxi-dest');
        const label = sel.options[sel.selectedIndex]?.text || 'Точка назначения';
        document.getElementById('vl-taxi-status').textContent = `Заказ принят! Водитель направляется к вам -> ${label}`;
        if (window.VLChat) {
          VLChat.addMessage(`[ДВ Такси] Вы вызвали такси до: ${label}.`, '#FACC15');
        }
      };
    },

    renderRacingApp() {
      const body = this.openAppView('Ночной Владивосток', `
        <div class="vl-app-card" style="padding:6px; text-align:center;">
          <canvas id="vl-race-canvas" width="196" height="230" style="background:#0f172a; border-radius:10px; display:block; margin:0 auto;"></canvas>
          <div style="display:flex; gap:6px; margin-top:6px;">
            <button id="vl-race-left" class="vl-app-btn" style="background:#334155;">◀ Влево</button>
            <button id="vl-race-right" class="vl-app-btn" style="background:#334155;">Вправо ▶</button>
          </div>
          <div id="vl-race-info" style="font-size:9.5px; color:#38bdf8; margin-top:5px;">Игра расслабляет и повышает бодрость</div>
        </div>
      `);
      if (!body) return;

      const rc = document.getElementById('vl-race-canvas');
      if (!rc) return;
      const g = rc.getContext('2d');
      let lane = 1;
      let obsY = -30;
      let obsLane = 0;
      let score = 0;

      document.getElementById('vl-race-left').onclick = () => { lane = Math.max(0, lane - 1); };
      document.getElementById('vl-race-right').onclick = () => { lane = Math.min(2, lane + 1); };

      if (this.raceInterval) clearInterval(this.raceInterval);
      this.raceInterval = setInterval(() => {
        if (!document.getElementById('vl-race-canvas')) {
          clearInterval(this.raceInterval);
          this.raceInterval = null;
          return;
        }

        obsY += 7;
        if (obsY > 240) {
          obsY = -30;
          obsLane = Math.floor(Math.random() * 3);
          score += 10;
          if (window.VLCore?.player && typeof VLCore.player.energy === 'number') {
            VLCore.player.energy = Math.min(100, VLCore.player.energy + 1);
          }
          const info = document.getElementById('vl-race-info');
          if (info) info.textContent = `Счёт: ${score} • Бодрость: ${Math.round(window.VLCore?.player?.energy || 100)}%`;
        }

        if (obsY > 165 && obsY < 215 && obsLane === lane) {
          score = 0;
          obsY = -30;
        }

        g.fillStyle = '#1e293b';
        g.fillRect(0, 0, 196, 230);
        g.strokeStyle = 'rgba(255,255,255,0.25)';
        g.setLineDash([10, 10]);
        g.beginPath();
        g.moveTo(65, 0);
        g.lineTo(65, 230);
        g.moveTo(131, 0);
        g.lineTo(131, 230);
        g.stroke();
        g.setLineDash([]);

        g.fillStyle = '#f59e0b';
        g.fillRect(obsLane * 65 + 18, obsY, 28, 42);

        g.fillStyle = '#38bdf8';
        g.fillRect(lane * 65 + 18, 178, 28, 42);
      }, 45);
    },
  };

  window.VLWallpapers = VLWallpapers;
  window.VLPhoneAudio = VLPhoneAudio;
  window.VLPhoneApps = VLPhoneApps;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLPhoneApps.init());
  } else {
    VLPhoneApps.init();
  }
})();
