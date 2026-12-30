(function () {
  'use strict';

  function injectPhoneAppsStyles() {
    if (document.getElementById('vl-phone-apps-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-phone-apps-styles';
    style.textContent = `
      /* Слой реальной яркости OLED-дисплея */
      .vl-phone-brightness-veil {
        position: absolute;
        inset: 0;
        background: #000000;
        opacity: 0;
        pointer-events: none;
        z-index: 17;
        transition: opacity 0.12s ease;
      }

      /* Полупрозрачный ползунок громкости у левого края дисплея (от 2 кнопок слева) */
      .vl-phone-vol-hud {
        position: absolute;
        left: 10px;
        top: 84px;
        width: 28px;
        height: 132px;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.62);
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
        transition: background 0.15s ease;
      }

      .vl-phone-btn-vol1:hover,
      .vl-phone-btn-vol2:hover {
        background: linear-gradient(180deg, #94a3b8, #475569);
      }

      /* Значок режима «Не беспокоить» в статус-баре */
      .vl-phone-dnd-badge {
        display: none;
        align-items: center;
        color: #c084fc;
      }

      .vl-phone-dnd-badge.active {
        display: inline-flex;
      }

      /* Сетка иконок приложений на рабочем столе */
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

      /* Нижняя стеклянная док-панель (4 приложения) */
      .vl-phone-bottom-dock {
        margin-top: auto;
        padding: 7px 8px;
        border-radius: 20px;
        background: rgba(18, 22, 32, 0.48);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.22);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }

      /* Общие стили открытого окна приложения */
      .vl-app-header {
        padding: 8px 12px;
        background: rgba(15, 23, 42, 0.92);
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
        background: rgba(30, 41, 59, 0.72);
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
        transition: opacity 0.15s ease;
      }

      .vl-app-btn:hover {
        opacity: 0.9;
      }

      .vl-app-input,
      .vl-app-select,
      .vl-app-textarea {
        width: 100%;
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.35);
        border-radius: 8px;
        padding: 6px 8px;
        color: #f8fafc;
        font-family: 'Roboto', sans-serif;
        font-size: 10.5px;
        outline: none;
        box-sizing: border-box;
      }

      .vl-app-input:focus,
      .vl-app-textarea:focus {
        border-color: #38bdf8;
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
        background: rgba(30, 41, 59, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
      }

      .vl-dial-key:hover {
        background: rgba(56, 189, 248, 0.25);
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

  // Кастомные векторные SVG-иконки приложений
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
  // Генератор всех 5 обоев по твоим фотографиям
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
        // Фото 1: Крыло самолёта на закате над облаками
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.56);
        sky.addColorStop(0.0, '#2c657d');
        sky.addColorStop(0.35, '#899ca8');
        sky.addColorStop(0.68, '#f4a272');
        sky.addColorStop(1.0, '#ffd485');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h * 0.58);

        // Облачное море снизу
        const cloudBase = ctx.createLinearGradient(0, h * 0.48, 0, h);
        cloudBase.addColorStop(0, '#c89b8e');
        cloudBase.addColorStop(0.45, '#667082');
        cloudBase.addColorStop(1, '#262e3d');
        ctx.fillStyle = cloudBase;
        ctx.fillRect(0, h * 0.48, w, h * 0.52);

        for (let i = 0; i < 26; i++) {
          const cx = (i * 53) % (w + 40) - 20;
          const cy = h * 0.5 + ((i * 29) % 240);
          const r = 34 + (i % 4) * 14;
          const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
          cg.addColorStop(0, cy < h * 0.65 ? 'rgba(255, 224, 198, 0.55)' : 'rgba(185, 198, 218, 0.36)');
          cg.addColorStop(1, 'rgba(120, 130, 150, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Обтекатели двигателей под крылом
        ctx.fillStyle = '#3c4856';
        ctx.beginPath();
        ctx.moveTo(106, 265);
        ctx.lineTo(175, 255);
        ctx.lineTo(175, 276);
        ctx.lineTo(106, 274);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(92, 355);
        ctx.lineTo(185, 342);
        ctx.lineTo(185, 376);
        ctx.lineTo(92, 368);
        ctx.closePath();
        ctx.fill();

        // Крыло самолёта и винглет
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

        // Оранжево-красный винглет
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
        // Фото 2: Тёмный полумесяц в звёздном космосе
        const space = ctx.createLinearGradient(0, 0, w, h);
        space.addColorStop(0, '#04070d');
        space.addColorStop(0.6, '#0b1424');
        space.addColorStop(1, '#12223b');
        ctx.fillStyle = space;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 65; i++) {
          const sx = (i * 97 + 19) % w;
          const sy = (i * 131 + 23) % h;
          const sr = (i % 3 === 0) ? 1.2 : 0.7;
          ctx.fillStyle = `rgba(235, 244, 255, ${0.35 + (i % 5) * 0.14})`;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }

        const mx = -28;
        const my = h * 0.48;
        const mr = 195;

        const halo = ctx.createRadialGradient(mx, my, mr * 0.85, mx, my, mr * 1.18);
        halo.addColorStop(0, 'rgba(180, 205, 235, 0.35)');
        halo.addColorStop(1, 'rgba(180, 205, 235, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(mx, my, mr * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Освещённый край луны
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
        // Фото 3: Вид на лазурное море сквозь терракотовую арку с ветвями
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.38);
        sky.addColorStop(0, '#c8dff0');
        sky.addColorStop(1, '#f4efe6');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h * 0.38);

        const sea = ctx.createLinearGradient(0, h * 0.38, 0, h * 0.8);
        sea.addColorStop(0, '#5a8ea8');
        sea.addColorStop(0.45, '#3b7391');
        sea.addColorStop(1, '#265470');
        ctx.fillStyle = sea;
        ctx.fillRect(0, h * 0.38, w, h * 0.44);

        // Солнечные блики на воде
        for (let i = 0; i < 90; i++) {
          const bx = 32 + ((i * 37) % 160);
          const by = h * 0.4 + ((i * 19) % 190);
          ctx.fillStyle = 'rgba(255, 252, 240, 0.38)';
          ctx.fillRect(bx, by, 6 + (i % 8), 1.4);
        }

        // Солнечная терраса снизу
        ctx.fillStyle = '#e6c39c';
        ctx.fillRect(0, h * 0.76, w, h * 0.24);

        // Оранжевый парапет справа
        ctx.fillStyle = '#d98a4e';
        ctx.beginPath();
        ctx.moveTo(w * 0.68, h * 0.71);
        ctx.lineTo(w, h * 0.74);
        ctx.lineTo(w, h * 0.88);
        ctx.lineTo(w * 0.7, h * 0.84);
        ctx.closePath();
        ctx.fill();

        // Обрамление терракотовой арки
        ctx.fillStyle = '#9c5a36';
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.moveTo(30, h * 0.78);
        ctx.lineTo(30, 150);
        ctx.arc(w * 0.5, 150, w * 0.5 - 30, Math.PI, 0, false);
        ctx.lineTo(w - 22, h * 0.78);
        ctx.closePath();
        ctx.fill('evenodd');

        // Ветви и листья в верхней части арки
        ctx.fillStyle = '#2d2618';
        for (let i = 0; i < 45; i++) {
          const lx = 24 + ((i * 29) % 210);
          const ly = 24 + ((i * 17) % 140);
          ctx.beginPath();
          ctx.ellipse(lx, ly, 7, 3, (i % 5) * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        return;
      }

      if (id === 'purple_smoke') {
        // Фото 4: Шёлковая сиренево-дымчатая абстракция на глубоком чёрном фоне
        ctx.fillStyle = '#040306';
        ctx.fillRect(0, 0, w, h);

        for (let layer = 0; layer < 14; layer++) {
          const t = layer / 14;
          const yCenter = 60 + t * (h - 110);
          const amp = 55 + Math.sin(t * Math.PI) * 52;
          const grad = ctx.createLinearGradient(w * 0.5 - amp, yCenter, w * 0.5 + amp, yCenter + 24);
          grad.addColorStop(0, 'rgba(130, 108, 138, 0.04)');
          grad.addColorStop(0.5, `rgba(218, 196, 224, ${(0.22 - t * 0.08).toFixed(2)})`);
          grad.addColorStop(1, 'rgba(95, 78, 102, 0.04)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 18 - layer * 0.6;
          ctx.beginPath();
          ctx.moveTo(w * 0.5 + Math.sin(t * 7) * amp, yCenter - 26);
          ctx.bezierCurveTo(
            w * 0.5 - amp * 1.2, yCenter,
            w * 0.5 + amp * 1.2, yCenter + 28,
            w * 0.5 - Math.cos(t * 6) * (amp * 0.6), yCenter + 54
          );
          ctx.stroke();
        }
        return;
      }

      // По умолчанию: Фото 0 (Закатная набережная с птицами и фонарями)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.54);
      skyGrad.addColorStop(0.0, '#7c6f82');
      skyGrad.addColorStop(0.24, '#c48379');
      skyGrad.addColorStop(0.48, '#f08a4b');
      skyGrad.addColorStop(0.78, '#f8a541');
      skyGrad.addColorStop(1.0, '#ffd269');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h * 0.55);

      const birds = [
        { x: 46, y: 98, s: 0.9, rot: -0.25 },
        { x: 112, y: 106, s: 0.82, rot: 0.2 },
        { x: 142, y: 110, s: 0.74, rot: 0.35 },
        { x: 166, y: 136, s: 0.7, rot: -0.3 },
        { x: 218, y: 118, s: 0.68, rot: -0.2 },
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

      for (let y = waterTop + 3; y < h; y += 3) {
        const prog = (y - waterTop) / (h - waterTop);
        const waveW = 15 + prog * 56;
        const cx = w * (0.48 - prog * 0.14) + Math.sin(y * 0.45) * 20;
        ctx.fillStyle = `rgba(255, 196, 132, ${(0.3 - prog * 0.2).toFixed(2)})`;
        ctx.fillRect(cx - waveW * 0.5, y, waveW, 1.3);
      }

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

  // Аудио-контроллер телефона (sounds/ringtone1..6.mp3, sounds/sms1..6.mp3, sounds/gudki.mp3)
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

    playGudki() {
      return this.playFile('gudki', true);
    },

    playRingtone() {
      return this.playFile(this.ringtone, true);
    },

    playSms() {
      return this.playFile(this.smsTone, false);
    },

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
      if (this.activeAudio) {
        this.activeAudio.volume = this.volume / 100;
      }
      if (window.VLPhoneApps && VLPhoneApps.playerAudio) {
        VLPhoneApps.playerAudio.volume = this.volume / 100;
      }
    },
  };
  const VLPhoneApps = {
    brightness: 100,
    wallpaperId: 'sunset_embankment',
    volHudTimer: null,

    // Порядок иконок на рабочем столе (можно переставлять в Настройках)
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

    // Состояние данных приложений
    smsThreads: [
      {
        id: 'bank_info',
        sender: 'ПримСоцБанк',
        messages: [
          { from: 'them', text: 'Добро пожаловать во Владивосток! На ваш счёт зачислены стартовые средства.' },
        ],
      },
      {
        id: 'gov_info',
        sender: 'Госуслуги ПК',
        messages: [
          { from: 'them', text: 'Напоминание: вы можете оформить права и лицензии в автошколе или МФЦ.' },
        ],
      },
    ],
    activeSmsId: 'bank_info',

    notesFolders: [
      {
        id: 'personal',
        name: 'Личное',
        notes: [
          { id: 'n1', title: 'Планы в городе', text: 'Осмотреться на набережной, зайти в банк, устроиться на работу.' },
        ],
      },
      {
        id: 'work',
        name: 'Работа и коды',
        notes: [
          { id: 'n2', title: 'Экстренные номера', text: 'Полиция: 102 | Скорая: 103 | МЧС: 112' },
        ],
      },
    ],
    activeFolderId: 'personal',
    editingNoteId: null,

    // Особые точки 2ГИС пользователя + автоподключение локаций из VLHud
    customMapPoints: [
      { id: 'pt_home', name: 'Набережная (Старт)', x: 0, y: 0 },
    ],

    // Плеер (треки из папки sounds/)
    playlist: [
      { title: 'Трек 1 (sounds/track1.mp3)', file: 'sounds/track1.mp3' },
      { title: 'Трек 2 (sounds/track2.mp3)', file: 'sounds/track2.mp3' },
      { title: 'Трек 3 (sounds/track3.mp3)', file: 'sounds/track3.mp3' },
    ],
    trackIdx: 0,
    playerAudio: null,

    // Мини-игра «Гонки»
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
      // 1. Слой реальной яркости
      const brightVeil = document.createElement('div');
      brightVeil.className = 'vl-phone-brightness-veil';
      brightVeil.id = 'vl-phone-brightness-veil';
      screen.appendChild(brightVeil);

      // 2. Полупрозрачный ползунок громкости слева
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

      // 3. Значок «Не беспокоить» в статус-баре
      const indicators = screen.querySelector('.vl-phone-indicators');
      if (indicators) {
        const dndSpan = document.createElement('span');
        dndSpan.className = 'vl-phone-dnd-badge';
        dndSpan.id = 'vl-phone-dnd-badge';
        dndSpan.title = 'Режим Не беспокоить';
        dndSpan.innerHTML = `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`;
        indicators.prepend(dndSpan);
      }

      // 4. Нижняя док-панель (Телефон, СМС, Банк, Камера)
      const desktop = document.getElementById('vl-phone-desktop');
      if (desktop) {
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

      btnUp?.addEventListener('click', (e) => {
        e.stopPropagation();
        changeVol(10);
      });

      btnDown?.addEventListener('click', (e) => {
        e.stopPropagation();
        changeVol(-10);
      });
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
        // При 100% яркости затемнение 0, при 20% яркости — мягкое затемнение 0.68
        const darkOpacity = ((100 - this.brightness) / 100) * 0.85;
        veil.style.opacity = darkOpacity.toFixed(2);
      }
    },

    bindHomeCleanup() {
      document.getElementById('vl-phone-home-btn')?.addEventListener('click', () => {
        VLPhoneAudio.stop();
        if (this.raceInterval) {
          clearInterval(this.raceInterval);
          this.raceInterval = null;
        }
      });
      document.getElementById('vl-phone-btn-power')?.addEventListener('click', () => {
        VLPhoneAudio.stop();
        if (this.raceInterval) {
          clearInterval(this.raceInterval);
          this.raceInterval = null;
        }
      });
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
    // 8. ЗАМЕТКИ (папки, создание, редактирование и удаление)
    renderNotesApp(body) {
      if (!this.activeFolderId && this.notesData.folders.length) {
        this.activeFolderId = this.notesData.folders[0].id;
      }
      const folder = this.notesData.folders.find((f) => f.id === this.activeFolderId) || this.notesData.folders[0];
      const items = this.notesData.items.filter((n) => n.folderId === folder.id);

      if (this.editingNoteId) {
        const note = this.notesData.items.find((n) => n.id === this.editingNoteId);
        if (!note) {
          this.editingNoteId = null;
          return this.renderNotesApp(body);
        }
        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <button type="button" id="vl-note-back" class="vl-app-btn" style="width:auto;padding:5px 10px;">← К списку</button>
            <button type="button" id="vl-note-del" class="vl-app-btn danger" style="width:auto;padding:5px 10px;">Удалить</button>
          </div>
          <input id="vl-note-title" class="vl-app-inp" value="${note.title}" placeholder="Заголовок" style="margin-bottom:6px;font-weight:700;" />
          <textarea id="vl-note-text" class="vl-app-inp" style="height:245px;resize:none;line-height:1.4;" placeholder="Текст заметки...">${note.text}</textarea>
          <button type="button" id="vl-note-save" class="vl-app-btn" style="margin-top:8px;">Сохранить</button>
        `;
        body.querySelector('#vl-note-back').onclick = () => {
          this.editingNoteId = null;
          this.renderNotesApp(body);
        };
        body.querySelector('#vl-note-del').onclick = () => {
          this.notesData.items = this.notesData.items.filter((n) => n.id !== note.id);
          this.saveState();
          this.editingNoteId = null;
          this.renderNotesApp(body);
        };
        body.querySelector('#vl-note-save').onclick = () => {
          note.title = body.querySelector('#vl-note-title').value.trim() || 'Без названия';
          note.text = body.querySelector('#vl-note-text').value;
          note.updated = new Date().toLocaleDateString('ru-RU');
          this.saveState();
          this.editingNoteId = null;
          this.renderNotesApp(body);
        };
        return;
      }

      body.innerHTML = `
        <div style="display:flex;gap:4px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px;">
          ${this.notesData.folders.map((f) => `
            <button type="button" data-fid="${f.id}" style="padding:4px 9px;border-radius:999px;border:1px solid ${f.id === folder.id ? '#fbbf24' : 'rgba(255,255,255,0.16)'};background:${f.id === folder.id ? 'rgba(245,158,11,0.28)' : 'rgba(255,255,255,0.06)'};color:#fff;font-family:'Montserrat',sans-serif;font-size:9px;font-weight:800;white-space:nowrap;cursor:pointer;">${f.name}</button>
          `).join('')}
          <button type="button" id="vl-folder-add" style="padding:4px 8px;border-radius:999px;border:1px dashed rgba(255,255,255,0.3);background:transparent;color:#93c5fd;font-size:9px;font-weight:800;cursor:pointer;">+ Папка</button>
        </div>
        <button type="button" id="vl-note-new" class="vl-app-btn" style="margin-bottom:8px;">+ Новая заметка в «${folder.name}»</button>
        <div>
          ${items.length ? items.map((n) => `
            <div class="vl-app-card" data-nid="${n.id}" style="cursor:pointer;">
              <div style="font-family:'Montserrat',sans-serif;font-size:11px;font-weight:800;color:#fff;">${n.title}</div>
              <div style="font-size:9.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${n.text || 'Пустая заметка'}</div>
            </div>
          `).join('') : '<div style="text-align:center;color:#64748b;font-size:10px;padding:18px;">В этой папке пока нет заметок</div>'}
        </div>
      `;

      body.querySelectorAll('[data-fid]').forEach((btn) => {
        btn.onclick = () => {
          this.activeFolderId = btn.dataset.fid;
          this.renderNotesApp(body);
        };
      });

      body.querySelector('#vl-folder-add').onclick = () => {
        const fId = 'f_' + Date.now();
        this.notesData.folders.push({ id: fId, name: `Папка ${this.notesData.folders.length + 1}` });
        this.activeFolderId = fId;
        this.saveState();
        this.renderNotesApp(body);
      };

      body.querySelector('#vl-note-new').onclick = () => {
        const nId = 'n_' + Date.now();
        this.notesData.items.unshift({
          id: nId,
          folderId: folder.id,
          title: 'Новая запись',
          text: '',
          updated: new Date().toLocaleDateString('ru-RU'),
        });
        this.editingNoteId = nId;
        this.saveState();
        this.renderNotesApp(body);
      };

      body.querySelectorAll('[data-nid]').forEach((card) => {
        card.onclick = () => {
          this.editingNoteId = card.dataset.nid;
          this.renderNotesApp(body);
        };
      });
    },

    // 9. 2ГИС (карта Владивостока, автоподхват локаций + создание/удаление точек по координатам)
    getAllMapLocations() {
      const basePoints = [
        { id: 'embankment', name: 'Набережная проспекта', x: 0, y: 0, system: true },
        { id: 'station', name: 'Ж/Д Вокзал Владивосток', x: -420, y: -60, system: true },
        { id: 'mvd_hq', name: 'Управление МВД', x: 580, y: -120, system: true },
        { id: 'hospital', name: 'Городская больница (СМП)', x: 960, y: -80, system: true },
        { id: 'auto_shop', name: 'Автосалон Приморья', x: -860, y: 40, system: true },
      ];

      if (window.VLHud && Array.isArray(VLHud.mapPoints)) {
        VLHud.mapPoints.forEach((pt) => {
          if (!basePoints.some((b) => b.name === pt.name)) {
            basePoints.push({ id: pt.id || pt.name, name: pt.name, x: Math.round(pt.x || 0), y: Math.round(pt.y || 0), system: true });
          }
        });
      }

      const custom = this.customWaypoints.map((w) => ({ ...w, system: false }));
      return [...basePoints, ...custom];
    },

    drawStaticCityMap(canvas) {
      if (!canvas) return;
      canvas.width = 230;
      canvas.height = 128;
      const g = canvas.getContext('2d');

      g.fillStyle = '#0f2338';
      g.fillRect(0, 0, 230, 128);

      // Бухта Золотой Рог (море)
      g.fillStyle = '#153b61';
      g.beginPath();
      g.moveTo(0, 82);
      g.quadraticCurveTo(115, 68, 230, 92);
      g.lineTo(230, 128);
      g.lineTo(0, 128);
      g.closePath();
      g.fill();

      // Кварталы и зелёные сопки
      g.fillStyle = '#1b332d';
      g.fillRect(14, 12, 54, 28);
      g.fillRect(148, 10, 68, 32);

      // Магистрали города
      g.strokeStyle = '#3b5878';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(0, 68);
      g.lineTo(230, 74);
      g.moveTo(75, 0);
      g.lineTo(84, 72);
      g.moveTo(155, 0);
      g.lineTo(148, 72);
      g.stroke();

      // Золотой мост через бухту
      g.strokeStyle = '#f59e0b';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(122, 62);
      g.lineTo(132, 124);
      g.stroke();

      // Метка игрока
      const px = window.VLCore?.player?.x || 0;
      const mx = Math.max(12, Math.min(218, 115 + px * 0.06));
      g.fillStyle = '#38bdf8';
      g.beginPath();
      g.arc(mx, 68, 4.5, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 1.4;
      g.stroke();
    },

    render2GisApp(body) {
      const locations = this.getAllMapLocations();
      body.innerHTML = `
        <div class="vl-app-card" style="padding:6px;">
          <canvas id="vl-2gis-canvas" style="width:100%;height:122px;border-radius:10px;display:block;"></canvas>
        </div>
        <div class="vl-app-card">
          <div style="font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:800;color:#86efac;margin-bottom:5px;">ДОБАВИТЬ ОСОБУЮ ТОЧКУ</div>
          <div style="display:flex;gap:4px;margin-bottom:5px;">
            <input id="vl-2gis-x" class="vl-app-inp" placeholder="X (200)" style="width:32%;" />
            <input id="vl-2gis-y" class="vl-app-inp" placeholder="Y (242)" style="width:32%;" />
            <input id="vl-2gis-name" class="vl-app-inp" placeholder="Имя (Дом)" style="width:36%;" />
          </div>
          <button type="button" id="vl-2gis-add" class="vl-app-btn">Сохранить точку</button>
        </div>
        <div style="font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:800;color:#94a3b8;margin:6px 0 4px;">ЛОКАЦИИ И МЕТКИ</div>
        ${locations.map((loc) => `
          <div class="vl-app-card" style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:10.5px;font-weight:700;color:#fff;">${loc.name}</div>
              <div style="font-size:9px;color:#93c5fd;">X: ${loc.x} • Y: ${loc.y}</div>
            </div>
            <div style="display:flex;gap:4px;">
              <button type="button" data-gps="${loc.id}" style="padding:4px 7px;border-radius:6px;border:none;background:#10b981;color:#fff;font-size:9px;font-weight:800;cursor:pointer;">GPS</button>
              ${!loc.system ? `<button type="button" data-delwp="${loc.id}" style="padding:4px 7px;border-radius:6px;border:none;background:#ef4444;color:#fff;font-size:9px;font-weight:800;cursor:pointer;">✕</button>` : ''}
            </div>
          </div>
        `).join('')}
      `;

      this.drawStaticCityMap(body.querySelector('#vl-2gis-canvas'));

      body.querySelector('#vl-2gis-add').onclick = () => {
        const x = Number(body.querySelector('#vl-2gis-x').value.trim());
        const y = Number(body.querySelector('#vl-2gis-y').value.trim());
        const name = body.querySelector('#vl-2gis-name').value.trim();
        if (!Number.isFinite(x) || !Number.isFinite(y) || !name) return;

        const wp = { id: 'wp_' + Date.now(), name, x: Math.round(x), y: Math.round(y) };
        this.customWaypoints.push(wp);
        this.saveState();
        this.render2GisApp(body);
      };

      body.querySelectorAll('[data-gps]').forEach((btn) => {
        btn.onclick = () => {
          const target = locations.find((l) => String(l.id) === btn.dataset.gps);
          if (!target) return;
          if (window.VLHud && typeof VLHud.registerMapPoint === 'function') {
            VLHud.registerMapPoint({ id: 'gps_active', name: target.name, x: target.x, y: target.y, color: '#22C55E' });
          }
          if (window.VLChat) {
            VLChat.addMessage(`[2ГИС] Маршрут построен до: ${target.name} (X: ${target.x}, Y: ${target.y}).`, '#34D399');
          }
        };
      });

      body.querySelectorAll('[data-delwp]').forEach((btn) => {
        btn.onclick = () => {
          this.customWaypoints = this.customWaypoints.filter((w) => w.id !== btn.dataset.delwp);
          this.saveState();
          this.render2GisApp(body);
        };
      });
    },

    // 10. ДВ ТАКСИ (автоподключение всех локаций города)
    renderTaxiApp(body) {
      const locations = this.getAllMapLocations();
      const px = window.VLCore?.player?.x || 0;
      const py = window.VLCore?.player?.y || 0;

      body.innerHTML = `
        <div class="vl-app-card" style="background:linear-gradient(135deg,rgba(245,158,11,0.28),rgba(217,119,6,0.16));border-color:rgba(251,191,36,0.4);">
          <div style="font-family:'Montserrat',sans-serif;font-size:11px;font-weight:900;color:#fde047;">ДВ ТАКСИ • ВЛАДИВОСТОК</div>
          <div style="font-size:9.5px;color:#fef3c7;margin-top:2px;">Подача автомобиля за 1 минуту</div>
        </div>
        <div style="font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:800;color:#94a3b8;margin:4px 0 6px;">КУДА ПОЕДЕМ?</div>
        ${locations.map((loc) => {
          const dist = Math.round(Math.hypot(loc.x - px, loc.y - py));
          const price = Math.max(150, Math.round(150 + dist * 0.45));
          return `
            <div class="vl-app-card" style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-size:10.5px;font-weight:700;color:#fff;">${loc.name}</div>
                <div style="font-size:9px;color:#fcd34d;">Тариф Эконом • ${price.toLocaleString('ru-RU')} ₽</div>
              </div>
              <button type="button" data-taxi="${loc.id}" data-price="${price}" class="vl-app-btn" style="width:auto;padding:5px 9px;background:#f59e0b;color:#111827;">Вызвать</button>
            </div>
          `;
        }).join('')}
      `;

      body.querySelectorAll('[data-taxi]').forEach((btn) => {
        btn.onclick = () => {
          const target = locations.find((l) => String(l.id) === btn.dataset.taxi);
          const price = Number(btn.dataset.price) || 150;
          const p = window.VLCore?.player;
          if (!target || !p) return;

          if ((p.cash || 0) < price) {
            if (window.VLChat) VLChat.addMessage('[ДВ Такси] Недостаточно наличных для оплаты поездки.', '#EF4444');
            return;
          }

          p.cash -= price;
          p.x = target.x;
          p.y = target.y;
          p.locationName = target.name;
          const locText = document.getElementById('vl-minimap-loc-text');
          if (locText) locText.textContent = target.name;

          if (window.VLChat) {
            VLChat.addMessage(`[ДВ Такси] Вы прибыли в пункт «${target.name}». Списано ${price.toLocaleString('ru-RU')} ₽.`, '#FBBF24');
          }
          if (window.VLPhone) VLPhone.close();
        };
      });
    },

    // 11. ПРОСТЫЕ ГОНКИ (постепенно повышают бодрость/энергию игрока)
    renderRacingApp(body) {
      body.innerHTML = `
        <div style="text-align:center;">
          <canvas id="vl-race-canvas" width="218" height="295" style="border-radius:14px;border:1px solid rgba(255,255,255,0.2);background:#0f172a;display:block;margin:0 auto;"></canvas>
          <div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;">
            <button type="button" id="vl-race-left" class="vl-app-btn" style="padding:10px;font-size:13px;">◀ Влево</button>
            <button type="button" id="vl-race-right" class="vl-app-btn" style="padding:10px;font-size:13px;">Вправо ▶</button>
          </div>
          <div id="vl-race-stat" style="font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:700;color:#86efac;margin-top:6px;">Бодрость повышается во время заезда</div>
        </div>
      `;

      const canvas = body.querySelector('#vl-race-canvas');
      const ctx = canvas.getContext('2d');
      let lane = 1; // 0, 1, 2
      let obstacles = [];
      let spawnT = 0;
      let roadShift = 0;
      let score = 0;
      let energyGain = 0;
      let gameOver = false;

      body.querySelector('#vl-race-left').onclick = () => {
        if (gameOver) return;
        lane = Math.max(0, lane - 1);
      };
      body.querySelector('#vl-race-right').onclick = () => {
        if (gameOver) return;
        lane = Math.min(2, lane + 1);
      };

      const laneX = [42, 109, 176];

      this.raceLoop = setInterval(() => {
        if (!document.getElementById('vl-race-canvas')) {
          this.stopRacing();
          return;
        }
        if (gameOver) return;

        roadShift = (roadShift + 7) % 36;
        spawnT += 1;
        if (spawnT >= 26) {
          spawnT = 0;
          obstacles.push({ lane: Math.floor(Math.random() * 3), y: -35, color: Math.random() < 0.5 ? '#ef4444' : '#f59e0b' });
        }

        // Постепенное повышение бодрости игрока
        score += 1;
        if (score % 18 === 0 && window.VLCore?.player) {
          const p = VLCore.player;
          if (typeof p.energy === 'number' && p.energy < 100) {
            p.energy = Math.min(100, p.energy + 1);
            energyGain += 1;
          } else if (typeof p.stamina === 'number' && p.stamina < 100) {
            p.stamina = Math.min(100, p.stamina + 1);
            energyGain += 1;
          }
          const statEl = document.getElementById('vl-race-stat');
          if (statEl) statEl.textContent = `Счёт: ${score} • Бодрость: +${energyGain}%`;
        }

        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 218, 295);

        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 2;
        ctx.setLineDash([18, 18]);
        ctx.lineDashOffset = -roadShift;
        [75, 143].forEach((lx) => {
          ctx.beginPath();
          ctx.moveTo(lx, 0);
          ctx.lineTo(lx, 295);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        // Автомобиль игрока
        const px = laneX[lane];
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.roundRect(px - 15, 232, 30, 48, 7);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(px - 11, 242, 22, 12);

        // Встречные машины
        obstacles.forEach((ob) => {
          ob.y += 5.4;
          const ox = laneX[ob.lane];
          ctx.fillStyle = ob.color;
          ctx.beginPath();
          ctx.roundRect(ox - 15, ob.y, 30, 46, 7);
          ctx.fill();

          if (ob.lane === lane && ob.y + 42 > 234 && ob.y < 276) {
            gameOver = true;
            ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
            ctx.fillRect(0, 0, 218, 295);
            ctx.fillStyle = '#ffffff';
            ctx.font = '800 14px Montserrat, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('АВАРИЯ!', 109, 138);
            ctx.font = '600 10px Roboto, sans-serif';
            ctx.fillText(`Бодрость восстановлена: +${energyGain}%`, 109, 158);
          }
        });

        obstacles = obstacles.filter((ob) => ob.y < 320);
      }, 45);
    },
    // Отрисовка 4 иконок в нижней док-панели и сетки приложений на рабочем столе
    renderHomeIcons() {
      const grid = document.getElementById('vl-phone-apps-grid');
      const desktop = document.getElementById('vl-phone-desktop');
      if (!grid || !desktop) return;

      grid.innerHTML = this.appOrder.map((id) => {
        const meta = APP_CATALOG[id];
        if (!meta) return '';
        return `
          <div class="vl-app-icon-wrap" data-launch="${id}">
            <div class="vl-app-tile" style="background:${meta.bg};">
              ${APP_ICONS[meta.icon] || APP_ICONS.browser}
            </div>
            <div class="vl-app-lbl">${meta.label}</div>
          </div>
        `;
      }).join('');

      let dock = document.getElementById('vl-phone-dock-bar');
      if (!dock) {
        dock = document.createElement('div');
        dock.className = 'vl-phone-dock-bar';
        dock.id = 'vl-phone-dock-bar';
        desktop.appendChild(dock);
      }

      const dockIds = ['dialer', 'sms', 'bank', 'camera'];
      dock.innerHTML = dockIds.map((id) => {
        const meta = APP_CATALOG[id];
        return `
          <div class="vl-app-icon-wrap" data-launch="${id}">
            <div class="vl-app-tile" style="background:${meta.bg};width:40px;height:40px;">
              ${APP_ICONS[meta.icon]}
            </div>
            <div class="vl-app-lbl">${meta.label}</div>
          </div>
        `;
      }).join('');

      desktop.querySelectorAll('[data-launch]').forEach((el) => {
        el.onclick = (e) => {
          e.stopPropagation();
          this.launchApp(el.dataset.launch);
        };
      });
    },

    bindEvents() {
      // Оживляем 2 боковые кнопки громкости слева на корпусе телефона
      const btnVolUp = document.querySelector('.vl-phone-btn-vol1');
      const btnVolDown = document.querySelector('.vl-phone-btn-vol2');
      if (btnVolUp) {
        btnVolUp.style.cursor = 'pointer';
        btnVolUp.title = 'Увеличить громкость';
        btnVolUp.onclick = (e) => {
          e.stopPropagation();
          this.adjustVolume(10);
        };
      }
      if (btnVolDown) {
        btnVolDown.style.cursor = 'pointer';
        btnVolDown.title = 'Уменьшить громкость';
        btnVolDown.onclick = (e) => {
          e.stopPropagation();
          this.adjustVolume(-10);
        };
      }

      // Перехватываем кнопку «Домой», чтобы корректно останавливать гонки при выходе на главный экран
      document.getElementById('vl-phone-home-btn')?.addEventListener('click', () => {
        this.stopRacing();
      });

      // Подписка на входящие СМС и звонки через шину событий
      if (window.VLBus) {
        VLBus.on('phone:incoming_sms', ({ from, text }) => {
          this.smsThreads.unshift({ id: 'sms_' + Date.now(), from: from || 'Неизвестный', text: text || '', time: 'Сейчас' });
          this.saveState();
          this.playSmsSound();
        });

        VLBus.on('phone:incoming_call', ({ caller }) => {
          this.playRingtoneSound();
          if (window.VLChat) VLChat.addMessage(`[Телефон] Входящий звонок от: ${caller || 'Неизвестный номер'}`, '#38BDF8');
        });
      }
    },
  };

  window.VLPhoneApps = VLPhoneApps;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLPhoneApps.init());
  } else {
    VLPhoneApps.init();
  }
})();
