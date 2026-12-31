(function () {
  'use strict';

  function injectKremlinStyles() {
    if (document.getElementById('vl-kremlin-styles')) return;
    const style = document.createElement('style');
    style.id = 'vl-kremlin-styles';
    style.textContent = `
      .vl-krem-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(10, 16, 28, 0.88) 0%, rgba(5, 9, 18, 0.96) 100%);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 48;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: 'Montserrat', sans-serif;
        color: #f1f5f9;
      }

      .vl-krem-overlay.open {
        display: flex;
      }

      .vl-krem-modal {
        width: min(760px, 94vw);
        max-height: 84vh;
        background: rgba(12, 19, 34, 0.97);
        border: 1.5px solid rgba(239, 68, 68, 0.55);
        border-radius: 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.9);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .vl-krem-head {
        padding: 14px 18px;
        background: linear-gradient(90deg, rgba(69, 10, 10, 0.92) 0%, rgba(15, 23, 42, 0.96) 100%);
        border-bottom: 1px solid rgba(239, 68, 68, 0.4);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .vl-krem-title {
        font-size: 15px;
        font-weight: 900;
        color: #ffffff;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .vl-krem-close {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #e2e8f0;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        padding: 6px 12px;
        border-radius: 999px;
        cursor: pointer;
      }

      .vl-krem-close:hover {
        background: #dc2626;
        color: #ffffff;
      }

      .vl-krem-body {
        padding: 16px 18px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .vl-krem-fleet-item {
        background: rgba(20, 29, 46, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.24);
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .vl-krem-btn {
        padding: 8px 13px;
        border-radius: 8px;
        border: none;
        background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%);
        color: #ffffff;
        font-family: 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
      }

      .vl-krem-btn:hover { filter: brightness(1.1); }
      .vl-krem-btn.blue { background: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%); }

      .vl-krem-hint {
        position: absolute;
        bottom: 72px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(12, 19, 34, 0.94);
        border: 1.5px solid rgba(250, 204, 21, 0.7);
        border-radius: 999px;
        padding: 7px 18px;
        font-family: 'Montserrat', sans-serif;
        font-size: 11.5px;
        font-weight: 800;
        color: #fef9c3;
        display: none;
        align-items: center;
        gap: 8px;
        z-index: 25;
        pointer-events: none;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.78);
      }

      .vl-krem-hint.visible { display: flex; }
    `;
    document.head.appendChild(style);
  }

  // Современный Г-образный светофор со светящейся LED-полосой по всей опоре, таймером и знаками (как на фото)
  function drawModernGantryTrafficLight(ctx, baseX, baseY, phase, secondsLeft, facingDir) {
    const dir = facingDir === 'left' ? -1 : 1;
    const poleH = 128;
    const armW = 74;
    const topY = baseY - poleH;
    const tipX = baseX - dir * armW;

    const ledColor = phase === 'red' ? '#ef4444' : (phase === 'yellow' ? '#facc15' : '#22c55e');
    const ledGlow = phase === 'red'
      ? 'rgba(239, 68, 68, 0.75)'
      : (phase === 'yellow' ? 'rgba(250, 204, 21, 0.75)' : 'rgba(34, 197, 94, 0.75)');

    ctx.save();

    // Тень опоры
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(baseX, baseY + 2, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Металлическая Г-образная опора с укосиной
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(baseX, topY);
    ctx.lineTo(tipX, topY);
    ctx.stroke();

    // Укосина в углу консоли
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(baseX, topY + 22);
    ctx.lineTo(baseX - dir * 22, topY);
    ctx.stroke();

    // Светящаяся LED-лента вдоль вертикальной стойки и горизонтальной стрелы (как на фото!)
    ctx.save();
    ctx.shadowColor = ledColor;
    ctx.shadowBlur = 12;
    ctx.strokeStyle = ledColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY - 12);
    ctx.lineTo(baseX, topY);
    ctx.lineTo(tipX, topY);
    ctx.stroke();
    ctx.restore();

    // Верхний светофор на конце консоли с цифровым таймером секунд
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(tipX - 8, topY - 22, 16, 40, 4);
    ctx.fill();
    ctx.stroke();

    // Секция сигнала на консоли
    ctx.fillStyle = ledColor;
    ctx.shadowColor = ledGlow;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(tipX, topY - 12, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Цифровое табло обратного отсчёта секунд под сигналом
    ctx.fillStyle = '#090d16';
    ctx.fillRect(tipX - 6.5, topY - 4, 13, 10);
    ctx.fillStyle = ledColor;
    ctx.font = '900 7.5px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(Math.max(1, Math.ceil(secondsLeft))).padStart(2, '0'), tipX, topY + 3.5);

    // Знак "Главная дорога" (жёлтый ромб в белой рамке) на стойке
    const signY = baseY - 72;
    ctx.save();
    ctx.translate(baseX, signY);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    ctx.fillRect(-8, -8, 16, 16);
    ctx.strokeRect(-8, -8, 16, 16);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-5.5, -5.5, 11, 11);
    ctx.restore();

    // Дублирующий нижний светофор с таймером и табличка «СТОП»
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(baseX - 7, baseY - 56, 14, 28, 3.5);
    ctx.fill();

    ctx.fillStyle = ledColor;
    ctx.beginPath();
    ctx.arc(baseX, baseY - 48, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    ctx.fillRect(baseX - 13, baseY - 25, 26, 10);
    ctx.strokeRect(baseX - 13, baseY - 25, 26, 10);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 6.8px Montserrat, sans-serif';
    ctx.fillText('СТОП', baseX, baseY - 17.5);

    ctx.restore();
  }

  // Пушистая кремлёвская голубая ель
  function drawBlueSpruce(ctx, x, baseY, scale) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3f2312';
    ctx.fillRect(-3.5, -14, 7, 15);

    const tiers = [
      { y: -12, w: 26, h: 24, c1: '#1e4d45', c2: '#2d6a60' },
      { y: -28, w: 22, h: 22, c1: '#235c52', c2: '#388074' },
      { y: -43, w: 17, h: 20, c1: '#2b6e63', c2: '#469688' },
      { y: -57, w: 12, h: 18, c1: '#358275', c2: '#55ab9c' },
      { y: -70, w: 7, h: 16, c1: '#429688', c2: '#68c2b2' },
    ];

    tiers.forEach((t) => {
      ctx.fillStyle = t.c1;
      ctx.beginPath();
      ctx.moveTo(-t.w, t.y);
      ctx.quadraticCurveTo(-t.w * 0.4, t.y + 3, 0, t.y - t.h);
      ctx.quadraticCurveTo(t.w * 0.4, t.y + 3, t.w, t.y);
      ctx.quadraticCurveTo(0, t.y + 5, -t.w, t.y);
      ctx.fill();

      ctx.fillStyle = t.c2;
      ctx.beginPath();
      ctx.moveTo(-t.w * 0.85, t.y - 1);
      ctx.lineTo(0, t.y - t.h);
      ctx.lineTo(2, t.y + 1);
      ctx.closePath();
      ctx.fill();
    });

    ctx.restore();
  }

  // Высокая Кремлёвская стена с зубцами-"ласточкиными хвостами"
  function drawKremlinWallSegment(ctx, startX, endX, baseY, wallHeight) {
    const w = endX - startX;
    if (w <= 0) return;
    const topY = baseY - wallHeight;

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.fillRect(startX, baseY - 2, w, 12);

    const wallGrad = ctx.createLinearGradient(0, topY, 0, baseY);
    wallGrad.addColorStop(0, '#9e3226');
    wallGrad.addColorStop(0.5, '#8a281d');
    wallGrad.addColorStop(1, '#681c14');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(startX, topY, w, wallHeight);

    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(startX, baseY - 12, w, 12);
    ctx.fillStyle = '#a8a29e';
    ctx.fillRect(startX, baseY - 14, w, 2.5);

    ctx.fillStyle = '#e7e5e4';
    ctx.fillRect(startX, topY, w, 4);
    ctx.fillStyle = '#57160f';
    ctx.fillRect(startX, topY + 4, w, 3);

    ctx.strokeStyle = 'rgba(45, 10, 6, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let y = topY + 12; y < baseY - 15; y += 10) {
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
    }
    ctx.stroke();

    const merlonStep = 24;
    const merlonW = 15;
    const merlonH = 18;
    for (let mx = startX + 4; mx + merlonW < endX - 2; mx += merlonStep) {
      ctx.fillStyle = '#992d22';
      ctx.beginPath();
      ctx.moveTo(mx, topY);
      ctx.lineTo(mx, topY - merlonH);
      ctx.lineTo(mx + 4.5, topY - merlonH);
      ctx.lineTo(mx + merlonW / 2, topY - merlonH + 4.5);
      ctx.lineTo(mx + merlonW - 4.5, topY - merlonH);
      ctx.lineTo(mx + merlonW, topY - merlonH);
      ctx.lineTo(mx + merlonW, topY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(231, 229, 228, 0.45)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.fillStyle = '#290a07';
      ctx.fillRect(mx + merlonW / 2 - 1.2, topY - 11, 2.4, 8);
    }

    ctx.restore();
  }
  // Монументальная Спасская башня с курантами и рубиновой звездой
  function drawSpasskayaTower(ctx, cx, baseY) {
    ctx.save();
    ctx.translate(cx, baseY);

    const baseW = 116;
    const baseH = 128;
    const towerGrad = ctx.createLinearGradient(-baseW / 2, -baseH, baseW / 2, 0);
    towerGrad.addColorStop(0, '#a63629');
    towerGrad.addColorStop(0.75, '#8c281d');
    towerGrad.addColorStop(1, '#631911');
    ctx.fillStyle = towerGrad;
    ctx.fillRect(-baseW / 2, -baseH, baseW, baseH);

    ctx.fillStyle = '#e7e5e4';
    ctx.fillRect(-baseW / 2 - 4, -26, 22, 26);
    ctx.fillRect(baseW / 2 - 18, -26, 22, 26);
    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(-baseW / 2, -132, baseW, 6);

    ctx.fillStyle = '#f5f5f4';
    ctx.beginPath();
    ctx.roundRect(-24, -64, 48, 64, [24, 24, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.roundRect(-18, -56, 36, 56, [18, 18, 0, 0]);
    ctx.fill();

    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -56); ctx.lineTo(0, 0);
    ctx.moveTo(-18, -36); ctx.lineTo(18, -36);
    ctx.moveTo(-18, -18); ctx.lineTo(18, -18);
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-10, -86, 20, 16, [10, 10, 0, 0]);
    ctx.fill();
    ctx.stroke();

    for (let zx = -baseW / 2 + 4; zx < baseW / 2 - 8; zx += 16) {
      ctx.fillStyle = '#9e3226';
      ctx.fillRect(zx, -146, 10, 14);
      ctx.fillStyle = '#290a07';
      ctx.fillRect(zx + 4, -142, 2, 7);
    }

    const tier2W = 92;
    const tier2Top = -218;
    ctx.fillStyle = '#962c21';
    ctx.fillRect(-tier2W / 2, tier2Top, tier2W, 74);

    for (let wx = -32; wx <= 24; wx += 18) {
      ctx.fillStyle = '#1c0705';
      ctx.beginPath();
      ctx.roundRect(wx, -172, 8, 15, [4, 4, 0, 0]);
      ctx.fill();
      ctx.strokeStyle = '#f5f5f4';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(-tier2W / 2 - 4, tier2Top - 4, tier2W + 8, 12);

    [-46, -22, 22, 46].forEach((ox) => {
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(ox - 4, tier2Top - 24, 8, 22);
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(ox - 5, tier2Top - 24);
      ctx.lineTo(ox, tier2Top - 40);
      ctx.lineTo(ox + 5, tier2Top - 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(ox, tier2Top - 42, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    const clockCenterY = -246;
    ctx.fillStyle = '#8c281d';
    ctx.fillRect(-36, -278, 72, 58);

    ctx.strokeStyle = '#f5f5f4';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, clockCenterY, 27, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    ctx.fillStyle = '#090d16';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, clockCenterY, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.2;
    for (let h = 0; h < 12; h++) {
      const ang = (h * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 16, clockCenterY + Math.sin(ang) * 16);
      ctx.lineTo(Math.cos(ang) * 19.5, clockCenterY + Math.sin(ang) * 19.5);
      ctx.stroke();
    }

    const now = new Date();
    const minAng = ((now.getMinutes() + now.getSeconds() / 60) / 60) * Math.PI * 2 - Math.PI / 2;
    const hrAng = (((now.getHours() % 12) + now.getMinutes() / 60) / 12) * Math.PI * 2 - Math.PI / 2;

    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, clockCenterY);
    ctx.lineTo(Math.cos(hrAng) * 11, clockCenterY + Math.sin(hrAng) * 11);
    ctx.stroke();

    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, clockCenterY);
    ctx.lineTo(Math.cos(minAng) * 16, clockCenterY + Math.sin(minAng) * 16);
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, clockCenterY, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#992d22';
    ctx.fillRect(-26, -314, 52, 36);
    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(-28, -281, 56, 4);
    ctx.fillRect(-28, -316, 56, 4);

    [-14, 0, 14].forEach((bx) => {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(bx - 4.5, -308, 9, 22, [4.5, 4.5, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(bx, -296, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    const spireGrad = ctx.createLinearGradient(-24, -316, 24, -396);
    spireGrad.addColorStop(0, '#16a34a');
    spireGrad.addColorStop(0.5, '#15803d');
    spireGrad.addColorStop(1, '#065f46');
    ctx.fillStyle = spireGrad;
    ctx.beginPath();
    ctx.moveTo(-25, -316);
    ctx.lineTo(0, -398);
    ctx.lineTo(25, -316);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-12, -316); ctx.lineTo(0, -398);
    ctx.moveTo(0, -316); ctx.lineTo(0, -398);
    ctx.moveTo(12, -316); ctx.lineTo(0, -398);
    ctx.stroke();

    const starY = -410;
    const glow = ctx.createRadialGradient(0, starY, 2, 0, starY, 22);
    glow.addColorStop(0, 'rgba(239, 68, 68, 0.85)');
    glow.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, starY, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 11 : 4.6;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = starY + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // Правое здание: Административный дворец Правительства РФ с 2 дверями
  function drawGovernmentPalace(ctx, cx, baseY, door1OpenRatio) {
    ctx.save();
    ctx.translate(cx, baseY);

    const w = 440;
    const h = 198;
    const topY = -h;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.fillRect(-w / 2 - 4, -2, w + 8, 14);

    const facadeGrad = ctx.createLinearGradient(0, topY, 0, 0);
    facadeGrad.addColorStop(0, '#eab308');
    facadeGrad.addColorStop(0.45, '#ca8a04');
    facadeGrad.addColorStop(1, '#a16207');
    ctx.fillStyle = facadeGrad;
    ctx.fillRect(-w / 2, topY, w, h);

    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(-w / 2, -66, w, 66);
    ctx.fillStyle = '#78716c';
    ctx.fillRect(-w / 2, -12, w, 12);

    ctx.fillStyle = '#fafaf9';
    ctx.fillRect(-w / 2 - 4, topY, w + 8, 8);
    ctx.fillRect(-w / 2 - 2, -132, w + 4, 5);
    ctx.fillRect(-w / 2 - 2, -68, w + 4, 5);

    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.moveTo(-w / 2 - 6, topY);
    ctx.lineTo(-w / 2 + 24, topY - 22);
    ctx.lineTo(w / 2 - 24, topY - 22);
    ctx.lineTo(w / 2 + 6, topY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(-46, topY - 46, 92, 24);
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(0, topY - 46, 46, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const poleTopY = topY - 122;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, topY - 92);
    ctx.lineTo(0, poleTopY);
    ctx.stroke();

    const wave = Math.sin(Date.now() * 0.004) * 2.5;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1, poleTopY + 2, 28, 5.5);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(1, poleTopY + 7.5 + wave * 0.2, 28, 5.5);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(1, poleTopY + 13 + wave * 0.4, 28, 5.5);

    for (let x = -w / 2 + 22; x <= w / 2 - 22; x += 36) {
      ctx.fillStyle = '#fafaf9';
      ctx.fillRect(x - 3, topY + 8, 6, 122);

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 8, topY + 20, 16, 28);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x + 8, topY + 20, 16, 28);

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 8, -116, 16, 34);
      ctx.strokeRect(x + 8, -116, 16, 34);
      ctx.fillStyle = '#fafaf9';
      ctx.beginPath();
      ctx.moveTo(x + 6, -118);
      ctx.lineTo(x + 16, -125);
      ctx.lineTo(x + 26, -118);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#fafaf9';
    ctx.beginPath();
    ctx.moveTo(-155, -68);
    ctx.lineTo(0, -96);
    ctx.lineTo(155, -68);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(0, -78, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // ДВЕРЬ №1 (вход в интерьер)
    const d1x = -95;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(d1x - 54, -84, 108, 15, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.font = '800 8px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ПРАВИТЕЛЬСТВО РФ', d1x, -74);

    ctx.fillStyle = '#090d16';
    ctx.fillRect(d1x - 20, -56, 40, 56);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(d1x - 18, -54, 36, 54);

    const leafW = 18 * (1 - door1OpenRatio * 0.85);
    ctx.fillStyle = '#5c2d16';
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.2;
    ctx.fillRect(d1x - 18, -54, leafW, 54);
    ctx.strokeRect(d1x - 18, -54, leafW, 54);

    ctx.fillRect(d1x + 18 - leafW, -54, leafW, 54);
    ctx.strokeRect(d1x + 18 - leafW, -54, leafW, 54);

    // ДВЕРЬ №2 (служебный выход к красным маркерам автопарка)
    const d2x = 95;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(d2x - 54, -84, 108, 15, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fca5a5';
    ctx.font = '800 8px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('СЛУЖЕБНЫЙ ВЫХОД', d2x, -74);

    ctx.fillStyle = '#451a03';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.4;
    ctx.fillRect(d2x - 18, -54, 36, 54);
    ctx.strokeRect(d2x - 18, -54, 36, 54);
    ctx.beginPath();
    ctx.moveTo(d2x, -54);
    ctx.lineTo(d2x, 0);
    ctx.stroke();

    [-132, -58, 58, 132].forEach((colX) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(colX - 5, -64, 10, 64);
      ctx.fillStyle = '#d6d3d1';
      ctx.fillRect(colX - 7, -66, 14, 4);
      ctx.fillRect(colX - 7, -4, 14, 4);
    });

    ctx.restore();
  }

  // Парадная асфальто-гранитная Кремлёвская площадь + верхний и нижний тротуары + 8-полосная магистраль (4+4) с разметкой
  function drawKremlinAvenueAndSquare(ctx, toScreenX, toScreenY, xStart, xEnd, layout) {
    const sx1 = toScreenX(xStart);
    const sx2 = toScreenX(xEnd);
    const w = sx2 - sx1;
    if (w <= 0) return;

    const wallSY = toScreenY(layout.wallBaseY);
    const topWalkTopSY = toScreenY(layout.topSidewalkY1);
    const topWalkBotSY = toScreenY(layout.topSidewalkY2);
    const roadTopSY = topWalkBotSY;
    const roadBotSY = toScreenY(layout.botSidewalkY1);
    const botWalkBotSY = toScreenY(layout.botSidewalkY2);

    ctx.save();

    // 1. Парадная площадь перед Кремлём (от стены до верхнего тротуара)
    const sqGrad = ctx.createLinearGradient(0, wallSY, 0, topWalkTopSY);
    sqGrad.addColorStop(0, '#334155');
    sqGrad.addColorStop(1, '#263142');
    ctx.fillStyle = sqGrad;
    ctx.fillRect(sx1, wallSY, w, topWalkTopSY - wallSY);

    // Плиточная сетка парадной площади
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let wy = layout.wallBaseY + 28; wy < layout.topSidewalkY1; wy += 28) {
      const sy = toScreenY(wy);
      ctx.moveTo(sx1, sy);
      ctx.lineTo(sx2, sy);
    }
    ctx.stroke();

    // 2. Верхняя и нижняя пешеходные дорожки с гранитными бордюрами
    ctx.fillStyle = '#64748b';
    ctx.fillRect(sx1, topWalkTopSY, w, topWalkBotSY - topWalkTopSY);
    ctx.fillRect(sx1, roadBotSY, w, botWalkBotSY - roadBotSY);

    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(sx1, topWalkBotSY - 4, w, 4);
    ctx.fillRect(sx1, roadBotSY, w, 4);

    // 3. Широкая 8-полосная главная дорога (4 полосы влево + 4 полосы вправо)
    ctx.fillStyle = '#181e29';
    ctx.fillRect(sx1, roadTopSY, w, roadBotSY - roadTopSY);

    const roadH = roadBotSY - roadTopSY;
    const laneH = roadH / 8;

    // Пунктирная разметка 4 верхних полос (движение влево) и 4 нижних полос (движение вправо)
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.52)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([22, 18]);
    ctx.beginPath();
    for (let lane = 1; lane <= 7; lane++) {
      if (lane === 4) continue; // по центру — двойная сплошная
      const ly = Math.round(roadTopSY + lane * laneH);
      ctx.moveTo(sx1, ly);
      ctx.lineTo(sx2, ly);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Двойная сплошная разделительная линия по центру (между 4-й и 5-й полосами)
    const centerSY = Math.round(roadTopSY + 4 * laneH);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(sx1, centerSY - 2.5);
    ctx.lineTo(sx2, centerSY - 2.5);
    ctx.moveTo(sx1, centerSY + 2.5);
    ctx.lineTo(sx2, centerSY + 2.5);
    ctx.stroke();

    // 4. Регулируемые пешеходные переходы ("зебры") и белые стоп-линии
    layout.crosswalks.forEach((cwX) => {
      const cwLeft = toScreenX(cwX - 42);
      const cwW = 84;

      // Зебра через все 8 полос
      ctx.fillStyle = 'rgba(248, 250, 252, 0.82)';
      for (let sy = roadTopSY + 6; sy < roadBotSY - 8; sy += 16) {
        ctx.fillRect(cwLeft, sy, cwW, 8);
      }

      // Белые стоп-линии перед зеброй (для встречных 4 полос справа и попутных 4 полос слева)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(toScreenX(cwX + 66), roadTopSY + 2, 5, roadH * 0.5 - 4);
      ctx.fillRect(toScreenX(cwX - 71), centerSY + 3, 5, roadH * 0.5 - 5);
    });

    ctx.restore();
  }
  const VLKremlinGov = {
    xStart: -4510,
    xEnd: -1392,
    towerX: -3280,
    palaceX: -2420,

    layout: {
      wallBaseY: -222,
      topSidewalkY1: -118,
      topSidewalkY2: -84,
      botSidewalkY1: 188,
      botSidewalkY2: 226,
      crosswalks: [-3380, -2420],
    },

    door1Pos: { x: -2420 - 95, y: -214 },
    fleetMarkerPos: { x: -2420 + 95, y: -192 },

    door1OpenRatio: 0,
    inInterior: false,
    savedStreetPos: { x: -2515, y: -160 },
    fleetModalOpen: false,

    lightPhase: 'green',
    lightTimer: 16,

    trafficCars: [],
    ambientWalkers: [],
    lastFrameTime: 0,

    govFleet: [
      {
        uid: 'gov_fleet_1',
        modelId: 'mercedes_g63',
        name: 'Mercedes-Benz G63 AMG (ФСО / Правительство)',
        color: '#0b0f17',
        plateText: 'А 001 МР | 25',
      },
      {
        uid: 'gov_fleet_2',
        modelId: 'bmw_x5',
        name: 'BMW X5 (Кортеж Правительства)',
        color: '#0e131c',
        plateText: 'Е 007 КХ | 125',
      },
    ],

    init() {
      injectKremlinStyles();
      this.createDOM();
      this.initTrafficAndWalkers();
      this.registerDistrictAndObjects();
      this.bindEvents();
    },

    initTrafficAndWalkers() {
      const roadTop = this.layout.topSidewalkY2;
      const roadBot = this.layout.botSidewalkY1;
      const laneH = (roadBot - roadTop) / 8;

      const palette = ['#0f172a', '#f1f5f9', '#475569', '#1d4ed8', '#dc2626', '#94a3b8', '#15803d', '#0b0f17'];
      const models = ['mercedes_g63', 'bmw_x5'];

      this.trafficCars = [];
      for (let i = 0; i < 14; i++) {
        const lane = i % 8;
        const dir = lane < 4 ? 'left' : 'right';
        const laneY = roadTop + (lane + 0.5) * laneH;
        const startX = this.xStart + 220 + ((i * 235) % (this.xEnd - this.xStart - 400));

        this.trafficCars.push({
          id: 'trf_' + i,
          modelId: models[i % models.length],
          color: palette[i % palette.length],
          lane: lane,
          targetLane: lane,
          dir: dir,
          x: startX,
          y: laneY,
          baseSpeed: 135 + (i % 5) * 28,
          curSpeed: 140,
          emoji: '',
          emojiTimer: 0,
        });
      }

      const outfits = [
        { skin: '#f1c29b', hair: '#1e293b', top: '#1e3a8a', legs: '#0f172a', shoes: '#090d16', hat: null },
        { skin: '#f5d0b5', hair: '#78350f', top: '#991b1b', legs: '#1e293b', shoes: '#111827', hat: '#1e293b' },
        { skin: '#e6b89c', hair: '#090d16', top: '#334155', legs: '#111827', shoes: '#090d16', hat: null },
        { skin: '#f1c29b', hair: '#ca8a04', top: '#065f46', legs: '#1f2937', shoes: '#0f172a', hat: '#475569' },
        { skin: '#e0ac8b', hair: '#292524', top: '#4338ca', legs: '#090d16', shoes: '#090d16', hat: null },
        { skin: '#f5d0b5', hair: '#57534e', top: '#b45309', legs: '#1e293b', shoes: '#111827', hat: '#0f172a' },
      ];

      this.ambientWalkers = outfits.map((app, idx) => {
        const onSquare = idx < 3;
        const yPos = onSquare ? (-178 + idx * 22) : (idx % 2 === 0 ? -100 : 206);
        return {
          x: -4100 + idx * 420,
          y: yPos,
          dir: idx % 2 === 0 ? 'right' : 'left',
          speed: 34 + (idx % 3) * 8,
          walkPhase: idx * 1.4,
          appearance: app,
          minX: this.xStart + 90,
          maxX: this.xEnd - 90,
        };
      });
    },

    updateTrafficAndEnvironment(dt) {
      const step = Math.min(0.08, dt || 0.016);

      this.lightTimer -= step;
      if (this.lightTimer <= 0) {
        if (this.lightPhase === 'green') {
          this.lightPhase = 'yellow';
          this.lightTimer = 3;
        } else if (this.lightPhase === 'yellow') {
          this.lightPhase = 'red';
          this.lightTimer = 14;
        } else {
          this.lightPhase = 'green';
          this.lightTimer = 16;
        }
      }

      this.ambientWalkers.forEach((w) => {
        w.walkPhase += step * 6.5;
        if (w.dir === 'right') {
          w.x += w.speed * step;
          if (w.x >= w.maxX) w.dir = 'left';
        } else {
          w.x -= w.speed * step;
          if (w.x <= w.minX) w.dir = 'right';
        }
      });

      const roadTop = this.layout.topSidewalkY2;
      const roadBot = this.layout.botSidewalkY1;
      const laneH = (roadBot - roadTop) / 8;
      const p = window.VLCore?.player;

      this.trafficCars.forEach((car) => {
        if (car.emojiTimer > 0) {
          car.emojiTimer -= step;
          if (car.emojiTimer <= 0) car.emoji = '';
        }

        const isRight = car.dir === 'right';
        const sign = isRight ? 1 : -1;
        let desiredSpeed = car.baseSpeed;

        if (this.lightPhase === 'red' || this.lightPhase === 'yellow') {
          for (let i = 0; i < this.layout.crosswalks.length; i++) {
            const cwX = this.layout.crosswalks[i];
            const stopLineX = isRight ? (cwX - 74) : (cwX + 74);
            const distToStop = (stopLineX - car.x) * sign;
            if (distToStop > -10 && distToStop < 165) {
              desiredSpeed = Math.min(desiredSpeed, Math.max(0, (distToStop - 34) * 1.4));
            }
          }
        }

        if (p && p.y > roadTop - 10 && p.y < roadBot + 10) {
          const distToPlayer = (p.x - car.x) * sign;
          if (distToPlayer > 0 && distToPlayer < 170) {
            desiredSpeed = Math.min(desiredSpeed, Math.max(0, (distToPlayer - 55) * 1.3));
          }
        }

        const minLane = isRight ? 4 : 0;
        const maxLane = isRight ? 7 : 3;

        for (let j = 0; j < this.trafficCars.length; j++) {
          const other = this.trafficCars[j];
          if (other === car || other.dir !== car.dir) continue;
          if (Math.abs(other.y - car.y) < laneH * 0.72) {
            const gap = (other.x - car.x) * sign;
            if (gap > 0 && gap < 185) {
              if (car.targetLane === car.lane && desiredSpeed > 60) {
                const candidates = [car.lane - 1, car.lane + 1].filter((l) => l >= minLane && l <= maxLane);
                for (let c = 0; c < candidates.length; c++) {
                  const candLane = candidates[c];
                  const candY = roadTop + (candLane + 0.5) * laneH;
                  const laneBusy = this.trafficCars.some(
                    (o) => o !== car && o.dir === car.dir && Math.abs(o.y - candY) < laneH * 0.7 && Math.abs(o.x - car.x) < 175
                  );
                  if (!laneBusy) {
                    car.targetLane = candLane;
                    break;
                  }
                }
              }
              desiredSpeed = Math.min(desiredSpeed, Math.max(0, (gap - 135) * 1.8));
            }
          }
        }

        const targetY = roadTop + (car.targetLane + 0.5) * laneH;
        const dy = targetY - car.y;
        if (Math.abs(dy) > 0.6) {
          car.y += Math.sign(dy) * Math.min(Math.abs(dy), 48 * step);
        } else {
          car.y = targetY;
          car.lane = car.targetLane;
        }

        car.curSpeed += (desiredSpeed - car.curSpeed) * Math.min(1, step * 5);
        car.x += sign * car.curSpeed * step;

        if (isRight && car.x > this.xEnd - 20) {
          car.x = this.xStart + 25;
          car.curSpeed = car.baseSpeed;
        } else if (!isRight && car.x < this.xStart + 20) {
          car.x = this.xEnd - 25;
          car.curSpeed = car.baseSpeed;
        }
      });
    },

    triggerHornReaction() {
      const p = window.VLCore?.player;
      if (!p) return;
      const reactions = ['😠', '❓', '💢', '😤'];
      let reacted = 0;

      this.trafficCars.forEach((car) => {
        if (Math.hypot(car.x - p.x, car.y - p.y) < 320) {
          car.emoji = reactions[Math.floor(Math.random() * reactions.length)];
          car.emojiTimer = 2.6;
          reacted++;
        }
      });

      if (window.VLChat && reacted > 0) {
        VLChat.addMessage('* Вы подали звуковой сигнал — водители в потоке обернулись.', '#FBBF24');
      }
    },
    createDOM() {
      const modalLayer = document.getElementById('modal-layer');
      const hudLayer = document.getElementById('hud-layer');
      if (!modalLayer || !hudLayer) return;

      const overlay = document.createElement('div');
      overlay.className = 'vl-krem-overlay';
      overlay.id = 'vl-krem-fleet-overlay';
      overlay.innerHTML = '<div class="vl-krem-modal" id="vl-krem-fleet-modal"></div>';
      modalLayer.appendChild(overlay);

      const hint = document.createElement('div');
      hint.className = 'vl-krem-hint';
      hint.id = 'vl-krem-hint';
      hudLayer.appendChild(hint);

      overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) this.closeFleetModal();
      });
    },

    registerDistrictAndObjects() {
      if (!window.VLDistricts || typeof VLDistricts.addDistrict !== 'function') {
        setTimeout(() => this.registerDistrictAndObjects(), 60);
        return;
      }

      VLDistricts.addDistrict({
        id: 'district_1',
        name: 'Кремль (Правительство)',
        xStart: this.xStart,
        xEnd: this.xEnd,
        render: (ctx, camX, viewW, viewH) => {
          const now = performance.now();
          const dt = this.lastFrameTime ? (now - this.lastFrameTime) / 1000 : 0.016;
          this.lastFrameTime = now;
          this.updateTrafficAndEnvironment(dt);

          if (this.inInterior) {
            this.renderGovernmentInterior(ctx, camX, viewW, viewH);
            return;
          }

          const camY = window.VLCore?.camera?.y || 0;
          const toScreenX = (wx) => Math.round(wx - camX + viewW * 0.5);
          const toScreenY = (wy) => Math.round(wy - camY + viewH * 0.5);

          drawKremlinAvenueAndSquare(ctx, toScreenX, toScreenY, this.xStart, this.xEnd, this.layout);

          const baseSY = toScreenY(this.layout.wallBaseY);

          drawKremlinWallSegment(ctx, toScreenX(this.xStart + 10), toScreenX(this.towerX - 58), baseSY, 118);
          drawKremlinWallSegment(ctx, toScreenX(this.towerX + 58), toScreenX(this.palaceX - 222), baseSY, 118);
          drawKremlinWallSegment(ctx, toScreenX(this.palaceX + 222), toScreenX(this.xEnd - 10), baseSY, 118);

          drawSpasskayaTower(ctx, toScreenX(this.towerX), baseSY);

          [-3560, -3470, -3385, -3175, -3090, -3005, -2810, -2725].forEach((ex, idx) => {
            drawBlueSpruce(ctx, toScreenX(ex), baseSY + 4, idx % 2 === 0 ? 1.05 : 0.92);
          });

          const p = window.VLCore?.player || { x: 0, y: 0 };
          const distDoor1 = Math.hypot((p.x || 0) - this.door1Pos.x, (p.y || 0) - this.door1Pos.y);
          this.door1OpenRatio += ((distDoor1 < 85 ? 1 : 0) - this.door1OpenRatio) * 0.16;

          drawGovernmentPalace(ctx, toScreenX(this.palaceX), baseSY, this.door1OpenRatio);

          const mx = toScreenX(this.fleetMarkerPos.x);
          const my = toScreenY(this.fleetMarkerPos.y);
          const pulse = 0.78 + Math.sin(Date.now() * 0.006) * 0.22;

          ctx.save();
          const mGlow = ctx.createRadialGradient(mx, my, 2, mx, my, 24);
          mGlow.addColorStop(0, 'rgba(239, 68, 68, ' + (0.75 * pulse) + ')');
          mGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = mGlow;
          ctx.beginPath();
          ctx.arc(mx, my, 24, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#dc2626';
          ctx.strokeStyle = '#fecaca';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(mx, my, 15, 7.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = '800 8.5px Montserrat, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('АВТОПАРК', mx, my - 12);
          ctx.restore();

          this.layout.crosswalks.forEach((cwX) => {
            drawModernGantryTrafficLight(ctx, toScreenX(cwX + 68), toScreenY(this.layout.topSidewalkY2 - 4), this.lightPhase, this.lightTimer, 'right');
            drawModernGantryTrafficLight(ctx, toScreenX(cwX - 68), toScreenY(this.layout.botSidewalkY1 + 18), this.lightPhase, this.lightTimer, 'left');
          });

          if (window.VLCharacterRenderer) {
            this.ambientWalkers.forEach((w) => {
              const sx = toScreenX(w.x);
              const sy = toScreenY(w.y);
              if (sx < -60 || sx > viewW + 60) return;
              VLCharacterRenderer.drawSideProfile(ctx, w.dir, w.appearance, sx, sy, w.walkPhase, true);
            });
          }

          const sortedTraffic = [...this.trafficCars].sort((a, b) => a.y - b.y);
          sortedTraffic.forEach((car) => {
            const sx = toScreenX(car.x);
            const sy = toScreenY(car.y);
            if (sx < -160 || sx > viewW + 160) return;

            const model = window.VLVehicleManager?.models?.[car.modelId];
            if (model && typeof model.renderCar === 'function') {
              const proxyVeh = {
                dir: car.dir,
                color: car.color,
                engineOn: true,
                occupants: [],
              };
              model.renderCar(ctx, sx, sy, proxyVeh, () => {});
            }

            if (car.emoji) {
              ctx.save();
              ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
              ctx.strokeStyle = '#facc15';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.arc(sx, sy - 58, 13, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              ctx.font = '14px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(car.emoji, sx, sy - 53);
              ctx.restore();
            }
          });
        },
      });

      if (window.VLDepthWorld && typeof VLDepthWorld.registerObject === 'function') {
        VLDepthWorld.registerObject({
          id: 'kremlin_wall_collider',
          type: 'building_wall',
          x: -2950,
          y: -255,
          width: 3100,
          height: 60,
          solid: true,
          collider: { offsetX: 0, offsetY: 0, halfW: 1550, halfH: 32 },
          render: () => {},
        });
      }
    },

    renderGovernmentInterior(ctx, camX, viewW, viewH) {
      const p = window.VLCore?.player;
      if (p) {
        p.x = Math.max(-4360, Math.min(-4040, p.x));
        p.y = Math.max(-240, Math.min(180, p.y));
      }

      const cx = Math.round(-4200 - camX + viewW * 0.5);
      const cy = Math.round(viewH * 0.5);

      ctx.save();
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(cx - 210, cy - 230, 420, 430);

      ctx.fillStyle = '#991b1b';
      ctx.fillRect(cx - 48, cy - 190, 96, 390);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(cx - 46, cy - 188, 92, 386);

      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(cx - 210, cy - 290, 420, 68);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(cx - 210, cy - 226, 420, 6);

      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(cx, cy - 256, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.font = '900 11px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ПРАВИТЕЛЬСТВО ПРИМОРСКОГО КРАЯ', cx, cy - 232);

      ctx.fillStyle = '#5c2d16';
      ctx.beginPath();
      ctx.roundRect(cx - 110, cy - 175, 220, 36, 8);
      ctx.fill();

      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.roundRect(cx - 44, cy + 172, 88, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 10px Montserrat, sans-serif';
      ctx.fillText('ВЫХОД НА УЛИЦУ [У]', cx, cy + 188);

      ctx.restore();
    },

    enterGovernmentInterior() {
      const p = window.VLCore?.player;
      if (!p) return;
      this.savedStreetPos = { x: p.x, y: p.y };
      this.inInterior = true;
      p.x = -4200;
      p.y = 135;
      if (window.VLChat) {
        VLChat.addMessage('* Вы вошли в здание Правительства РФ. Подойдите к выходу и нажмите [У], чтобы выйти.', '#FACC15');
      }
    },

    exitGovernmentInterior() {
      const p = window.VLCore?.player;
      if (!p) return;
      this.inInterior = false;
      p.x = this.savedStreetPos.x || this.door1Pos.x;
      p.y = (this.savedStreetPos.y || this.door1Pos.y) + 18;
      if (window.VLChat) {
        VLChat.addMessage('* Вы вышли из здания Правительства на Кремлёвскую площадь.', '#94A3B8');
      }
    },

    openFleetModal() {
      if (window.VLChat && VLChat.isOpen) VLChat.close();
      this.fleetModalOpen = true;
      document.getElementById('vl-krem-fleet-overlay')?.classList.add('open');
      this.renderFleetModal();
    },

    closeFleetModal() {
      this.fleetModalOpen = false;
      document.getElementById('vl-krem-fleet-overlay')?.classList.remove('open');
    },

    renderFleetModal() {
      const modal = document.getElementById('vl-krem-fleet-modal');
      if (!modal) return;

      const listHtml = this.govFleet.map((car) => {
        const spawned = window.VLVehicleManager?.spawnedVehicles?.find((v) => v.uid === car.uid);
        return (
          '<div class="vl-krem-fleet-item">' +
            '<div>' +
              '<div style="font-size:13.5px; font-weight:900; color:#fff;">' + car.name + '</div>' +
              '<div style="font-size:10.5px; color:#94a3b8; margin-top:3px;">' +
                'Госномер: <strong style="color:#f8fafc;">' + car.plateText + '</strong> • ' +
                'Статус: <strong style="color:' + (spawned ? '#4ade80' : '#cbd5e1') + ';">' + (spawned ? 'На парковке у Кремля' : 'В гараже Правительства') + '</strong>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex; gap:8px;">' +
              '<button type="button" class="vl-krem-btn" data-gov-spawn="' + car.uid + '">Заспавнить</button>' +
              '<button type="button" class="vl-krem-btn blue" data-gov-respawn="' + car.uid + '">Респавн</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      modal.innerHTML =
        '<div class="vl-krem-head">' +
          '<div class="vl-krem-title">🏛️ Автопарк Правительства</div>' +
          '<button type="button" class="vl-krem-close" id="vl-krem-close-btn">Закрыть (ESC)</button>' +
        '</div>' +
        '<div class="vl-krem-body">' +
          '<div style="display:flex; align-items:center; justify-content:space-between; background:rgba(15,23,42,0.85); border:1px solid rgba(239,68,68,0.35); border-radius:10px; padding:10px 14px;">' +
            '<span style="font-size:11.5px; font-weight:800; color:#fca5a5;">Управление всем служебным транспортом фракции:</span>' +
            '<button type="button" class="vl-krem-btn blue" id="vl-gov-respawn-all">Респавн всего автопарка</button>' +
          '</div>' +
          listHtml +
        '</div>';

      document.getElementById('vl-krem-close-btn').onclick = () => this.closeFleetModal();

      modal.querySelectorAll('[data-gov-spawn]').forEach((btn) => {
        btn.onclick = () => {
          const item = this.govFleet.find((c) => c.uid === btn.dataset.govSpawn);
          if (!item || !window.VLVehicleManager) return;

          const idx = this.govFleet.indexOf(item);
          const spawnX = this.palaceX + 120 + idx * 175;
          const spawnY = -155;

          const parts = item.plateText.split('|').map((s) => s.trim());
          VLVehicleManager.spawnVehicleInWorld(
            {
              uid: item.uid,
              modelId: item.modelId,
              name: item.name,
              category: 'government',
              plateType: 'white',
              plate: { type: 'white', number: parts[0], region: parts[1] || '25', fullText: item.plateText, bg: '#f8fafc', fg: '#090d16' },
              color: item.color,
              locked: false,
              engineOn: false,
            },
            spawnX,
            spawnY
          );

          if (window.VLChat) {
            VLChat.addMessage('[Правительство] Служебный автомобиль "' + item.name + '" [' + item.plateText + '] подан на площадь у входа.', '#38BDF8');
          }
          this.renderFleetModal();
        };
      });

      modal.querySelectorAll('[data-gov-respawn]').forEach((btn) => {
        btn.onclick = () => {
          const item = this.govFleet.find((c) => c.uid === btn.dataset.govRespawn);
          if (!item || !window.VLVehicleManager) return;
          VLVehicleManager.despawnVehicleByUid(item.uid);
          if (window.VLChat) {
            VLChat.addMessage('[Правительство] Автомобиль "' + item.name + '" [' + item.plateText + '] возвращён в гараж Правительства.', '#94A3B8');
          }
          this.renderFleetModal();
        };
      });

      document.getElementById('vl-gov-respawn-all').onclick = () => {
        if (!window.VLVehicleManager) return;
        this.govFleet.forEach((item) => VLVehicleManager.despawnVehicleByUid(item.uid));
        if (window.VLChat) {
          VLChat.addMessage('[Правительство] Весь служебный автопарк Правительства зареспавнен в гараж.', '#38BDF8');
        }
        this.renderFleetModal();
      };
    },

    updateProximityHints() {
      const hint = document.getElementById('vl-krem-hint');
      const p = window.VLCore?.player;
      if (!hint || !p) return;

      if (this.inInterior) {
        if (p.y > 120) {
          hint.innerHTML = '<span>Выход из здания Правительства</span> • <span>Нажмите <strong>[У]</strong> или <strong>[E]</strong></span>';
          hint.classList.add('visible');
        } else {
          hint.classList.remove('visible');
        }
        return;
      }

      const d1 = Math.hypot((p.x || 0) - this.door1Pos.x, (p.y || 0) - this.door1Pos.y);
      if (d1 < 56) {
        hint.innerHTML = '<span>Главный вход в Правительство РФ</span> • <span>Нажмите <strong>[У]</strong> или <strong>[E]</strong>, чтобы войти</span>';
        hint.classList.add('visible');
        return;
      }

      const d2 = Math.hypot((p.x || 0) - this.fleetMarkerPos.x, (p.y || 0) - this.fleetMarkerPos.y);
      if (d2 < 34) {
        hint.innerHTML = '<span>Служебный автопарк Правительства</span> • <span>Нажмите <strong>[У]</strong> или <strong>[E]</strong></span>';
        hint.classList.add('visible');
        return;
      }

      hint.classList.remove('visible');
    },

    bindEvents() {
      if (window.VLBus) {
        VLBus.on('render:frame', () => this.updateProximityHints());
      }

      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        if (e.code === 'Escape' && this.fleetModalOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.closeFleetModal();
          return;
        }

        if (e.code === 'KeyH' && window.VLVehicleManager?.currentVehicle) {
          this.triggerHornReaction();
          return;
        }

        if (e.code === 'KeyE') {
          if (window.VLVehicleManager?.currentVehicle) return;
          const p = window.VLCore?.player;
          if (!p) return;

          if (this.inInterior) {
            if (p.y > 110) {
              e.preventDefault();
              e.stopImmediatePropagation();
              this.exitGovernmentInterior();
            }
            return;
          }

          const d1 = Math.hypot((p.x || 0) - this.door1Pos.x, (p.y || 0) - this.door1Pos.y);
          if (d1 < 58) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.enterGovernmentInterior();
            return;
          }

          const d2 = Math.hypot((p.x || 0) - this.fleetMarkerPos.x, (p.y || 0) - this.fleetMarkerPos.y);
          if (d2 < 38) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.openFleetModal();
          }
        }
      }, true);
    },
  };

  window.VLKremlinGov = VLKremlinGov;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLKremlinGov.init());
  } else {
    VLKremlinGov.init();
  }
})();
