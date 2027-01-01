(function () {
  'use strict';

  function injectGovFleetStyles() {
    const old = document.getElementById('vl-gov-fleet-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'vl-gov-fleet-styles';
    style.textContent = `
      .vl-gpark-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 8, 16, 0.78);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 56;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-gpark-overlay.open { display: flex; }

      .vl-gpark-box {
        width: min(510px, 94vw);
        background: #18191c;
        border: 1.5px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;
        padding: 18px 20px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .vl-gpark-title {
        font-size: 18px;
        font-weight: 900;
        color: #e69138;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .vl-gpark-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 320px;
        overflow-y: auto;
      }

      .vl-gpark-row {
        background: #101114;
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 5px;
        padding: 11px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        cursor: pointer;
        font-size: 12.5px;
        font-weight: 700;
        color: #f8fafc;
        transition: background 0.12s ease;
      }
      .vl-gpark-row.active {
        background: #e69138;
        color: #111317;
      }
      .vl-gpark-row .vl-gpark-meta {
        color: #e69138;
        font-weight: 800;
        font-size: 11px;
      }
      .vl-gpark-row.active .vl-gpark-meta {
        color: #111317;
      }

      .vl-gpark-btns {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 8px;
        margin-top: 4px;
      }
      .vl-gpark-btn {
        height: 40px;
        border: none;
        border-radius: 5px;
        font-family: 'Montserrat', sans-serif;
        font-size: 12px;
        font-weight: 900;
        color: #ffffff;
        cursor: pointer;
        text-transform: uppercase;
      }
      .vl-gpark-btn.spawn { background: linear-gradient(180deg, #34c759 0%, #248a3d 100%); }
      .vl-gpark-btn.respawn { background: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%); }
      .vl-gpark-btn.exit { background: #3a3d42; color: #e2e8f0; }

      .vl-plate-swap-overlay {
        position: fixed;
        inset: 0;
        background: rgba(4, 8, 16, 0.8);
        backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 68;
        pointer-events: auto;
        font-family: 'Montserrat', sans-serif;
      }
      .vl-plate-swap-overlay.open { display: flex; }

      .vl-plate-swap-card {
        width: min(440px, 92vw);
        background: rgba(12, 19, 34, 0.98);
        border: 1.5px solid rgba(74, 168, 255, 0.55);
        border-radius: 14px;
        padding: 16px 18px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.92);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    `;
    document.head.appendChild(style);
  }

  function generateGovAmrPlate() {
    const d = String(1 + Math.floor(Math.random() * 998)).padStart(3, '0');
    const num = 'А ' + d + ' МР';
    return {
      type: 'white',
      number: num,
      region: '125',
      fullText: num + ' | 125',
      bg: '#f8fafc',
      fg: '#090d16',
    };
  }

  function createBodyPaintGradient(ctx, topY, bottomY, baseHex) {
    const grad = ctx.createLinearGradient(0, topY, 0, bottomY);
    grad.addColorStop(0, baseHex);
    grad.addColorStop(0.28, baseHex);
    grad.addColorStop(0.46, 'rgba(255,255,255,0.18)');
    grad.addColorStop(0.52, baseHex);
    grad.addColorStop(0.88, baseHex);
    grad.addColorStop(1, '#04060b');
    return grad;
  }

  // Многослойное фотореалистичное колесо (шина, вентилируемый тормозной диск, суппорт, многоспицевый диск, колпачок)
  function drawGovAlloyWheel(ctx, wx, wy, radius, caliperColor, styleType) {
    ctx.save();
    ctx.translate(wx, wy);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
    ctx.beginPath();
    ctx.arc(0, 0, radius + 1.2, 0, Math.PI * 2);
    ctx.fill();

    const tireGrad = ctx.createRadialGradient(0, 0, radius - 4, 0, 0, radius);
    tireGrad.addColorStop(0, '#1e293b');
    tireGrad.addColorStop(0.65, '#0f172a');
    tireGrad.addColorStop(1, '#060911');
    ctx.fillStyle = tireGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 1.6, 0, Math.PI * 2);
    ctx.stroke();

    const rimR = radius - 3.2;
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(0, 0, rimR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = styleType === 'black_sport' ? '#475569' : '#e2e8f0';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, rimR, 0, Math.PI * 2);
    ctx.stroke();

    const discR = rimR - 1.4;
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(0, 0, discR, 0, Math.PI * 2);
    ctx.fill();

    if (caliperColor) {
      ctx.fillStyle = caliperColor;
      ctx.beginPath();
      ctx.roundRect(1.8, -5.0, 4.6, 6.8, 1.6);
      ctx.fill();
    }

    if (styleType === 'aurus_dish') {
      // Фирменный сплошной полированный диск Aurus Senat с радиальными окнами по краю
      const dishGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, rimR);
      dishGrad.addColorStop(0, '#f8fafc');
      dishGrad.addColorStop(0.55, '#cbd5e1');
      dishGrad.addColorStop(1, '#64748b');
      ctx.fillStyle = dishGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rimR - 0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI * 2) / 16;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (rimR - 2.3), Math.sin(a) * (rimR - 2.3), 0.95, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (styleType === 'maybach_multi') {
      // Многоспицевый диск Mercedes-Maybach
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 0.85;
      for (let i = 0; i < 18; i++) {
        const a = (i * Math.PI * 2) / 18;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 2.5, Math.sin(a) * 2.5);
        ctx.lineTo(Math.cos(a) * (rimR - 0.4), Math.sin(a) * (rimR - 0.4));
        ctx.stroke();
      }
    } else {
      const spokeCol = styleType === 'black_sport' ? '#94a3b8' : '#f1f5f9';
      ctx.strokeStyle = spokeCol;
      ctx.lineWidth = 1.05;
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI * 2) / 10;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 2.3, Math.sin(a) * 2.3);
        ctx.lineTo(Math.cos(a + (i % 2 === 0 ? 0.08 : -0.08)) * (rimR - 0.4), Math.sin(a + (i % 2 === 0 ? 0.08 : -0.08)) * (rimR - 0.4));
        ctx.stroke();
      }
    }

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, 0, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(0, 0, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Синий проблесковый маячок справа на крыше + синие стробоскобы в решётке радиатора (яркие ночью и при включении!)
  function drawGovBeaconAndStrobes(ctx, veh, beaconX, beaconY, grilleX, grilleY, noseX) {
    const t = performance.now() * 0.001;
    const isActive = veh.sirenOn !== false && (veh.engineOn || veh.sirenOn === true);

    // 1. Синий проблесковый маячок справа на крыше (с креплением и прозрачным синим плафоном)
    ctx.save();
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.roundRect(beaconX - 4.2, beaconY - 1.5, 8.4, 2.2, 1);
    ctx.fill();

    const domeGrad = ctx.createLinearGradient(beaconX, beaconY - 7.5, beaconX, beaconY - 1);
    domeGrad.addColorStop(0, isActive ? '#60a5fa' : '#1d4ed8');
    domeGrad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = domeGrad;
    ctx.strokeStyle = 'rgba(191, 219, 254, 0.65)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.roundRect(beaconX - 3.6, beaconY - 7.2, 7.2, 6.0, [3.2, 3.2, 0.8, 0.8]);
    ctx.fill();
    ctx.stroke();

    if (isActive) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 11.5);
      const st = window.VLTime?.getState ? VLTime.getState() : null;
      const isNight = Boolean(st?.isNight);
      const glowR = isNight ? 46 : 26;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const beaconGlow = ctx.createRadialGradient(beaconX, beaconY - 4.5, 1, beaconX, beaconY - 4.5, glowR);
      beaconGlow.addColorStop(0, 'rgba(191, 219, 254, ' + (0.98 * pulse).toFixed(2) + ')');
      beaconGlow.addColorStop(0.32, 'rgba(37, 99, 235, ' + (0.72 * pulse).toFixed(2) + ')');
      beaconGlow.addColorStop(0.7, 'rgba(29, 78, 216, ' + (0.28 * pulse).toFixed(2) + ')');
      beaconGlow.addColorStop(1, 'rgba(29, 78, 216, 0)');
      ctx.fillStyle = beaconGlow;
      ctx.beginPath();
      ctx.arc(beaconX, beaconY - 4.5, glowR, 0, Math.PI * 2);
      ctx.fill();

      // 2. Двойные синие стробоскобы в решётке радиатора (переменная вспышка + синий луч вперёд)
      const strobePhase = Math.floor(t * 14) % 4;
      const strobeOn = strobePhase === 0 || strobePhase === 2;
      if (strobeOn) {
        const sGlow = ctx.createRadialGradient(grilleX, grilleY, 1, grilleX, grilleY, isNight ? 28 : 16);
        sGlow.addColorStop(0, 'rgba(224, 242, 254, 1)');
        sGlow.addColorStop(0.45, 'rgba(59, 130, 246, 0.85)');
        sGlow.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = sGlow;
        ctx.beginPath();
        ctx.arc(grilleX, grilleY, isNight ? 28 : 16, 0, Math.PI * 2);
        ctx.fill();

        // Яркий синий луч стробоскопа вперёд по дороге
        const beamLen = isNight ? 165 : 85;
        const beam = ctx.createLinearGradient(noseX, grilleY, noseX + beamLen, grilleY);
        beam.addColorStop(0, isNight ? 'rgba(59, 130, 246, 0.72)' : 'rgba(59, 130, 246, 0.35)');
        beam.addColorStop(0.55, isNight ? 'rgba(37, 99, 235, 0.28)' : 'rgba(37, 99, 235, 0.10)');
        beam.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(noseX, grilleY - 4);
        ctx.lineTo(noseX + beamLen, grilleY - 24);
        ctx.lineTo(noseX + beamLen, grilleY + 18);
        ctx.lineTo(noseX, grilleY + 4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  const GOV_FLEET_SPECS = [
    { id: 'aurus_senat', name: 'Aurus Senat Limousine', count: 1, minRank: 10 },
    { id: 'maybach_s680', name: 'Mercedes-Maybach S680', count: 3, minRank: 8 },
    { id: 'escalade_v', name: 'Cadillac Escalade V', count: 2, minRank: 6 },
    { id: 'lc300', name: 'Toyota Land Cruiser 300', count: 2, minRank: 4 },
    { id: 'bmw_8gc', name: 'BMW 8 Series Gran Coupe', count: 2, minRank: 2 },
  ];

  const VLGovFleet = {
    parkOpen: false,
    selectedParkModelId: 'aurus_senat',
    parkMarker: { x: -4061, y: -155 },

    init() {
      injectGovFleetStyles();
      this.registerAll5Models();
      this.createParkAndPlateModals();
      this.hookGovFactionAndGarage();
      this.hookWorldMarkerAndCommands();
      this.bindEvents();
    },

    getPlayer() {
      return window.VLCore?.player || window.VLCharacters?.player || null;
    },

    registerAll5Models() {
      const reg = () => {
        if (!window.VLVehicleManager || typeof VLVehicleManager.registerCarModel !== 'function') {
          setTimeout(reg, 60);
          return;
        }

        // 1. AURUS SENAT LIMOUSINE (удлинённый представительский лимузин)
        VLVehicleManager.registerCarModel({
          id: 'aurus_senat',
          name: 'Aurus Senat Limousine',
          category: 'government',
          plateType: 'white',
          govPrice: 48000000,
          defaultColor: '#0c0e14',
          width: 194,
          height: 56,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Охрана (переднее)', 'Пассажир VIP (лев.)', 'Пассажир VIP (прав.)'],
          windowCabin: { offsetX: -12, offsetY: -26, width: 102, height: 14 },
          renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#0c0e14';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 13, 18, 0, 13, 98);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.68)');
            shadowGrad.addColorStop(0.72, 'rgba(0, 0, 0, 0.34)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 13, 98, 12.5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Длинный бронированный кузов Aurus Senat Limousine со вставкой по центру
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(-92, -3);
            ctx.lineTo(-93, -15);
            ctx.quadraticCurveTo(-89, -21, -78, -22.5);
            ctx.lineTo(-56, -37.5);
            ctx.quadraticCurveTo(-52, -39.5, -46, -39.5);
            ctx.lineTo(18, -39.5);
            ctx.quadraticCurveTo(23, -39.5, 27, -37);
            ctx.lineTo(46, -22.5);
            ctx.lineTo(88, -20.5);
            ctx.quadraticCurveTo(94, -19.5, 95.5, -13);
            ctx.lineTo(96.5, -3.5);
            ctx.quadraticCurveTo(96.5, -2, 92, -2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -39, -2, bodyColor);
            ctx.fillRect(-96, -41, 194, 41);
            ctx.restore();

            // Салон и пассажиры
            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.moveTo(-69, -22.5);
            ctx.lineTo(-51, -36.5);
            ctx.lineTo(20, -36.5);
            ctx.lineTo(39, -22.5);
            ctx.closePath();
            ctx.fill();

            ctx.save();
            if (isLeft) ctx.scale(-1, 1);
            drawOccupantsFn(ctx, 0, 0, veh);
            ctx.restore();

            // Остекление с хромированной окантовкой и широкой центральной бронированной вставкой B-pillar
            const glassGrad = ctx.createLinearGradient(-66, -36, 36, -22);
            glassGrad.addColorStop(0, 'rgba(148, 197, 235, 0.22)');
            glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
            glassGrad.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
            ctx.fillStyle = glassGrad;
            ctx.strokeStyle = '#f1f5f9';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-69, -22.5);
            ctx.lineTo(-51, -36.5);
            ctx.lineTo(20, -36.5);
            ctx.lineTo(39, -22.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Центральная вставка лимузина Aurus с гербовым шильдиком
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.roundRect(-24, -37.2, 16, 15.2, 1.5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(-16, -29.5, 2.1, 0, Math.PI * 2);
            ctx.fill();

            // Хромированный поясной молдинг и нижний хром-молдинг порога во всю длину
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-88, -19.5);
            ctx.lineTo(86, -18.5);
            ctx.moveTo(-48, -3.2);
            ctx.lineTo(48, -3.2);
            ctx.stroke();

            // Дверные ручки
            ctx.fillStyle = '#f1f5f9';
            ctx.beginPath();
            ctx.roundRect(-38, -16, 7.5, 2.2, 1);
            ctx.roundRect(4, -16, 7.5, 2.2, 1);
            ctx.fill();

            // Зеркало заднего вида с хромированной накладкой
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.roundRect(28, -25.5, 10, 5.5, 2.5);
            ctx.fill();

            // Массивная вертикальная хромированная решётка радиатора Aurus Senat
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(86, -18.5, 9.5, 12.5, 2);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 0.85;
            for (let gx = 88; gx <= 93.5; gx += 1.8) {
              ctx.beginPath();
              ctx.moveTo(gx, -18);
              ctx.lineTo(gx, -6.5);
              ctx.stroke();
            }

            // Прямоугольная светодиодная фара Aurus с LED-окантовкой
            ctx.fillStyle = veh.engineOn ? '#fef9c3' : '#cbd5e1';
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(72, -18.2, 13.5, 5.2, 1.5);
            ctx.fill();
            ctx.stroke();

            // Хромированная окантовка нижнего воздухозаборника бампера
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.roundRect(74, -6.8, 20, 4.2, 1.5);
            ctx.fill();
            ctx.stroke();

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(96, -14, 210, -8);
              beam.addColorStop(0, 'rgba(254, 249, 195, 0.48)');
              beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(96, -17);
              ctx.lineTo(210, -23);
              ctx.lineTo(210, 7);
              ctx.lineTo(96, -7);
              ctx.closePath();
              ctx.fill();
            }

            // Задний светодиодный фонарь Aurus
            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-92.5, -18.5, 11, 5.2, 1.5);
            ctx.fill();

            // Колёсные арки и фирменные сплошные диски Aurus
            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.arc(-66, 2.5, 16.5, Math.PI, 0);
            ctx.arc(66, 2.5, 16.5, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -66, 2.5, 13.8, '#1e293b', 'aurus_dish');
            drawGovAlloyWheel(ctx, 66, 2.5, 13.8, '#1e293b', 'aurus_dish');

            // Синий проблесковый маячок справа на крыше + синие стробоскобы в решётке
            drawGovBeaconAndStrobes(ctx, veh, 10, -39.5, 92, -13, 96);

            ctx.restore();
          },
        });

        // 2. MERCEDES-MAYBACH S680
        VLVehicleManager.registerCarModel({
          id: 'maybach_s680',
          name: 'Mercedes-Maybach S680',
          category: 'government',
          plateType: 'white',
          govPrice: 34500000,
          defaultColor: '#090b10',
          width: 168,
          height: 55,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Передний пассажир', 'Задний левый VIP', 'Задний правый VIP'],
          windowCabin: { offsetX: -12, offsetY: -26, width: 84, height: 14 },
          renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#090b10';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 13, 16, 0, 13, 84);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
            shadowGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.32)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 13, 84, 12, 0, 0, Math.PI * 2);
            ctx.fill();

            // Плавный представительский силуэт Mercedes-Maybach S-Class
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(-78, -3);
            ctx.lineTo(-79, -14);
            ctx.quadraticCurveTo(-76, -20.5, -66, -22.5);
            ctx.lineTo(-47, -37);
            ctx.quadraticCurveTo(-42, -39, -35, -39);
            ctx.lineTo(14, -39);
            ctx.quadraticCurveTo(20, -39, 25, -36);
            ctx.lineTo(43, -22);
            ctx.lineTo(75, -19.5);
            ctx.quadraticCurveTo(81, -18, 82.5, -12);
            ctx.lineTo(83.5, -3.5);
            ctx.quadraticCurveTo(83.5, -2, 79, -2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -39, -2, bodyColor);
            ctx.fillRect(-82, -40, 168, 40);
            ctx.restore();

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.moveTo(-60, -22);
            ctx.lineTo(-43, -36);
            ctx.lineTo(17, -36);
            ctx.lineTo(35, -22);
            ctx.closePath();
            ctx.fill();

            ctx.save();
            if (isLeft) ctx.scale(-1, 1);
            drawOccupantsFn(ctx, 0, 0, veh);
            ctx.restore();

            // Остекление с фирменной хромированной стойкой C Maybach
            const glassGrad = ctx.createLinearGradient(-58, -36, 33, -22);
            glassGrad.addColorStop(0, 'rgba(148, 197, 235, 0.22)');
            glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
            glassGrad.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
            ctx.fillStyle = glassGrad;
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-60, -22);
            ctx.lineTo(-43, -36);
            ctx.lineTo(17, -36);
            ctx.lineTo(35, -22);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Широкая хромированная центральная стойка B-pillar и логотип Maybach на задней стойке
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(-13, -36.5, 5.5, 15);
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.arc(-53, -28.5, 2.2, 0, Math.PI * 2);
            ctx.fill();

            // Хромированный молдинг порога и поясной линии
            ctx.strokeStyle = '#f1f5f9';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-36, -3.2);
            ctx.lineTo(36, -3.2);
            ctx.stroke();

            // Выдвижные ручки дверей Maybach
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.roundRect(-28, -16, 6.5, 1.8, 0.9);
            ctx.roundRect(1, -16, 6.5, 1.8, 0.9);
            ctx.fill();

            // Решётка радиатора Maybach с частыми вертикальными планками и трёхлучевая звезда на капоте
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(74, -17.5, 8.5, 10.5, 2.5);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 0.75;
            for (let gx = 75.8; gx <= 81; gx += 1.4) {
              ctx.beginPath();
              ctx.moveTo(gx, -17);
              ctx.lineTo(gx, -7.5);
              ctx.stroke();
            }

            // Прицел-звезда Mercedes на капоте
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(77, -19.5);
            ctx.lineTo(77, -23.2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(77, -24.5, 1.6, 0, Math.PI * 2);
            ctx.stroke();

            // Хищная фара Digital Light + хромированная сетка в бампере Maybach
            ctx.fillStyle = veh.engineOn ? '#e0f2fe' : '#cbd5e1';
            ctx.beginPath();
            ctx.moveTo(58, -17.5);
            ctx.lineTo(73, -16.8);
            ctx.lineTo(72, -13.5);
            ctx.lineTo(57, -14.8);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath();
            ctx.roundRect(62, -6.5, 18, 4.0, 1.5);
            ctx.fill();

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(83, -13, 192, -8);
              beam.addColorStop(0, 'rgba(224, 242, 254, 0.46)');
              beam.addColorStop(1, 'rgba(224, 242, 254, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(83, -16);
              ctx.lineTo(192, -21);
              ctx.lineTo(192, 6);
              ctx.lineTo(83, -7);
              ctx.closePath();
              ctx.fill();
            }

            // Задний треугольный фонарь S-Class
            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-78.5, -18.5, 12, 4.5, 1.5);
            ctx.fill();

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.arc(-52, 2.5, 15.8, Math.PI, 0);
            ctx.arc(52, 2.5, 15.8, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -52, 2.5, 13.2, '#334155', 'maybach_multi');
            drawGovAlloyWheel(ctx, 52, 2.5, 13.2, '#334155', 'maybach_multi');

            drawGovBeaconAndStrobes(ctx, veh, 8, -39, 79, -12.5, 83);

            ctx.restore();
          },
        });
        // 3. CADILLAC ESCALADE V (полноразмерный внедорожник с вертикальными ДХО и 22" чёрными дисками)
        VLVehicleManager.registerCarModel({
          id: 'escalade_v',
          name: 'Cadillac Escalade V',
          category: 'government',
          plateType: 'white',
          govPrice: 24500000,
          defaultColor: '#090b10',
          width: 174,
          height: 64,
          seatRows: [2, 2, 2],
          seatNames: ['Водитель', 'Передний пассажир', '2-й ряд (лев.)', '2-й ряд (прав.)', '3-й ряд (лев.)', '3-й ряд (прав.)'],
          windowCabin: { offsetX: -18, offsetY: -31, width: 92, height: 17 },
          renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#090b10';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 13, 18, 0, 13, 88);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.68)');
            shadowGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.34)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 13, 88, 12.5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Монументальный длинный кузов Cadillac Escalade V
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(-81, -3);
            ctx.lineTo(-82, -23);
            ctx.lineTo(-77, -43.5);
            ctx.quadraticCurveTo(-75, -45.5, -71, -45.5);
            ctx.lineTo(24, -45.5);
            ctx.quadraticCurveTo(28, -45.5, 31, -42.5);
            ctx.lineTo(43, -23.5);
            ctx.lineTo(80, -22);
            ctx.quadraticCurveTo(85, -21, 86, -14);
            ctx.lineTo(86.5, -3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -45, -3, bodyColor);
            ctx.fillRect(-85, -47, 174, 46);
            ctx.restore();

            // Чёрные рейлинги на крыше и спойлер
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-70, -46.8);
            ctx.lineTo(20, -46.8);
            ctx.stroke();

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.roundRect(-74, -42, 108, 18.5, 2.5);
            ctx.fill();

            ctx.save();
            if (isLeft) ctx.scale(-1, 1);
            drawOccupantsFn(ctx, 0, 0, veh);
            ctx.restore();

            const glassGrad = ctx.createLinearGradient(-72, -42, 32, -23);
            glassGrad.addColorStop(0, 'rgba(148, 197, 235, 0.2)');
            glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
            glassGrad.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
            ctx.fillStyle = glassGrad;
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(-74, -42, 108, 18.5, 2.5);
            ctx.fill();
            ctx.stroke();

            // Стойки кузова Escalade (B, C, D)
            ctx.fillStyle = '#07090e';
            ctx.fillRect(-44, -42.5, 4.5, 19.5);
            ctx.fillRect(-10, -42.5, 5.2, 19.5);

            // Выдвижная подножка порога и дверные ручки
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(-42, -2.5, 84, 3.2);

            ctx.fillStyle = '#475569';
            ctx.beginPath();
            ctx.roundRect(-34, -17.5, 7, 2.2, 1);
            ctx.roundRect(-2, -17.5, 7, 2.2, 1);
            ctx.fill();

            // Фирменная вертикальная светодиодная полоса ДХО Cadillac + горизонтальная фара + чёрная сетчатая решётка V-Series
            ctx.fillStyle = '#07090e';
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(75, -20.5, 10.5, 13.5, 2);
            ctx.fill();
            ctx.stroke();

            // Герб Cadillac на решётке
            ctx.fillStyle = '#eab308';
            ctx.fillRect(79.5, -15.5, 3.2, 3.5);
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(80.2, -14.8, 1.8, 2.0);

            // Горизонтальная узкая LED-фара и длинный вертикальный клык ДХО
            ctx.fillStyle = veh.engineOn ? '#f8fafc' : '#94a3b8';
            ctx.fillRect(62, -20.2, 12.5, 2.8);
            ctx.fillRect(71.5, -17.5, 2.4, 12.5);

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(86, -15, 196, -9);
              beam.addColorStop(0, 'rgba(248, 250, 252, 0.46)');
              beam.addColorStop(1, 'rgba(248, 250, 252, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(86, -19);
              ctx.lineTo(196, -24);
              ctx.lineTo(196, 8);
              ctx.lineTo(86, -7);
              ctx.closePath();
              ctx.fill();
            }

            // Длинный вертикальный задний фонарь Cadillac от крыши до бампера
            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.fillRect(-81.8, -42, 3.2, 28);

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.arc(-55, 2.5, 17, Math.PI, 0);
            ctx.arc(55, 2.5, 17, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -55, 2.5, 14.2, '#dc2626', 'black_sport');
            drawGovAlloyWheel(ctx, 55, 2.5, 14.2, '#dc2626', 'black_sport');

            drawGovBeaconAndStrobes(ctx, veh, 14, -45.5, 81, -14, 86);

            ctx.restore();
          },
        });

        // 4. TOYOTA LAND CRUISER 300 (массивный внедорожник с широкой хромированной решёткой)
        VLVehicleManager.registerCarModel({
          id: 'lc300',
          name: 'Toyota Land Cruiser 300',
          category: 'government',
          plateType: 'white',
          govPrice: 16800000,
          defaultColor: '#0b0e14',
          width: 162,
          height: 62,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
          windowCabin: { offsetX: -16, offsetY: -30, width: 82, height: 16 },
          renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#0b0e14';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 13, 16, 0, 13, 82);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
            shadowGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.32)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 13, 82, 12.5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Мускулистый силуэт Land Cruiser 300
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(-74, -3);
            ctx.lineTo(-75, -21);
            ctx.lineTo(-66, -42);
            ctx.quadraticCurveTo(-63, -44, -58, -44);
            ctx.lineTo(18, -44);
            ctx.quadraticCurveTo(22, -44, 26, -41);
            ctx.lineTo(40, -23);
            ctx.lineTo(75, -21.5);
            ctx.quadraticCurveTo(79.5, -20.5, 80.5, -13);
            ctx.lineTo(81, -3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -44, -3, bodyColor);
            ctx.fillRect(-78, -45, 162, 44);
            ctx.restore();

            // Серебристые рейлинги на крыше LC300
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-60, -45.5);
            ctx.lineTo(16, -45.5);
            ctx.stroke();

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.moveTo(-65, -22.5);
            ctx.lineTo(-57, -40.5);
            ctx.lineTo(20, -40.5);
            ctx.lineTo(34, -22.5);
            ctx.closePath();
            ctx.fill();

            ctx.save();
            if (isLeft) ctx.scale(-1, 1);
            drawOccupantsFn(ctx, 0, 0, veh);
            ctx.restore();

            const glassGrad = ctx.createLinearGradient(-63, -40, 32, -22);
            glassGrad.addColorStop(0, 'rgba(148, 197, 235, 0.2)');
            glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
            glassGrad.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
            ctx.fillStyle = glassGrad;
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-65, -22.5);
            ctx.lineTo(-57, -40.5);
            ctx.lineTo(20, -40.5);
            ctx.lineTo(34, -22.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#090d16';
            ctx.fillRect(-35, -41, 4, 19);
            ctx.fillRect(-6, -41, 4.8, 19);

            // Подножка порога и дверные ручки
            ctx.fillStyle = '#334155';
            ctx.fillRect(-36, -2.5, 72, 3.5);
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.roundRect(-29, -17, 6.8, 2.1, 1);
            ctx.roundRect(1, -17, 6.8, 2.1, 1);
            ctx.fill();

            // Широкая решётка радиатора LC300 с 4 горизонтальными хромированными брусьями и эмблемой Toyota
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(68, -19.5, 11.5, 13, 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#e2e8f0';
            for (let gy = -17.5; gy <= -8.5; gy += 2.8) {
              ctx.fillRect(69, gy, 9.5, 1.5);
            }

            // Двухэтажная светодиодная фара LC300 с L-образным ДХО
            ctx.fillStyle = veh.engineOn ? '#fef9c3' : '#cbd5e1';
            ctx.fillRect(54, -19.5, 13.5, 4.2);

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(81, -15, 188, -9);
              beam.addColorStop(0, 'rgba(254, 249, 195, 0.45)');
              beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(81, -18);
              ctx.lineTo(188, -23);
              ctx.lineTo(188, 7);
              ctx.lineTo(81, -7);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-74.5, -20.5, 11, 5.2, 1.5);
            ctx.fill();

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.arc(-49, 2.5, 16.5, Math.PI, 0);
            ctx.arc(49, 2.5, 16.5, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -49, 2.5, 13.8, '#475569', 'maybach_multi');
            drawGovAlloyWheel(ctx, 49, 2.5, 13.8, '#475569', 'maybach_multi');

            drawGovBeaconAndStrobes(ctx, veh, 10, -44, 75, -13, 81);

            ctx.restore();
          },
        });

        // 5. BMW 8 SERIES GRAN COUPE (G16) (низкий спортивный 4-дверный фастбэк)
        VLVehicleManager.registerCarModel({
          id: 'bmw_8gc',
          name: 'BMW 8 Series Gran Coupe',
          category: 'government',
          plateType: 'white',
          govPrice: 15900000,
          defaultColor: '#090b10',
          width: 164,
          height: 50,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
          windowCabin: { offsetX: -12, offsetY: -24, width: 78, height: 13 },
          renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#090b10';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 13, 16, 0, 13, 82);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
            shadowGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.32)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 13, 82, 11.5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Стремительный низкий силуэт BMW 8 Series Gran Coupe
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(-76, -3);
            ctx.lineTo(-77, -14);
            ctx.quadraticCurveTo(-72, -19.5, -62, -21);
            ctx.lineTo(-42, -34.5);
            ctx.quadraticCurveTo(-36, -36.5, -28, -36.5);
            ctx.lineTo(12, -36.5);
            ctx.quadraticCurveTo(18, -36.5, 24, -33.5);
            ctx.lineTo(42, -20.5);
            ctx.lineTo(75, -17.5);
            ctx.quadraticCurveTo(80.5, -16, 81.5, -10);
            ctx.lineTo(82, -3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -36, -3, bodyColor);
            ctx.fillRect(-80, -38, 164, 37);
            ctx.restore();

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.moveTo(-56, -20.5);
            ctx.lineTo(-37, -33.8);
            ctx.lineTo(15, -33.8);
            ctx.lineTo(34, -20.5);
            ctx.closePath();
            ctx.fill();

            ctx.save();
            if (isLeft) ctx.scale(-1, 1);
            drawOccupantsFn(ctx, 0, 0, veh);
            ctx.restore();

            const glassGrad = ctx.createLinearGradient(-54, -33, 32, -20);
            glassGrad.addColorStop(0, 'rgba(148, 197, 235, 0.2)');
            glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
            glassGrad.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
            ctx.fillStyle = glassGrad;
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-56, -20.5);
            ctx.lineTo(-37, -33.8);
            ctx.lineTo(15, -33.8);
            ctx.lineTo(34, -20.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#07090e';
            ctx.fillRect(-11, -34.2, 4.2, 14);

            // Воздуховод Air Breather за передней аркой и дверные ручки
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(31, -14.5, 4.5, 8);
            ctx.fillStyle = '#475569';
            ctx.beginPath();
            ctx.roundRect(-26, -15, 6.2, 1.8, 0.9);
            ctx.roundRect(1, -15, 6.2, 1.8, 0.9);
            ctx.fill();

            // Чёрные глянцевые "ноздри" M-Performance + хищные фары Laserlight
            ctx.fillStyle = '#05070b';
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.roundRect(72, -15.2, 8.5, 7.8, 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = veh.engineOn ? '#e0f2fe' : '#94a3b8';
            ctx.beginPath();
            ctx.moveTo(55, -16.2);
            ctx.lineTo(71, -14.8);
            ctx.lineTo(70, -12.2);
            ctx.lineTo(54, -13.8);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(61, -14.8, 4, 1.2);

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(82, -12, 190, -7);
              beam.addColorStop(0, 'rgba(224, 242, 254, 0.45)');
              beam.addColorStop(1, 'rgba(224, 242, 254, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(82, -14);
              ctx.lineTo(190, -19);
              ctx.lineTo(190, 5);
              ctx.lineTo(82, -6);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-76.5, -17.5, 13, 3.8, 1.4);
            ctx.fill();

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.arc(-50, 2.5, 15.2, Math.PI, 0);
            ctx.arc(50, 2.5, 15.2, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -50, 2.5, 12.8, '#2563eb', 'black_sport');
            drawGovAlloyWheel(ctx, 50, 2.5, 12.8, '#2563eb', 'black_sport');

            drawGovBeaconAndStrobes(ctx, veh, 8, -36.5, 77, -11.5, 82);

            ctx.restore();
          },
        });
      };
      reg();
    },

    // =========================================================================
    // МЕТКА АВТОПАРКА ПРАВИТЕЛЬСТВА И ОКНО СПАВНА С СЕРИЕЙ АМР | 125
    // =========================================================================
    createParkAndPlateModals() {
      const modalLayer = document.getElementById('modal-layer');
      if (!modalLayer) return;

      const parkOv = document.createElement('div');
      parkOv.className = 'vl-gpark-overlay';
      parkOv.id = 'vl-gpark-overlay';
      parkOv.innerHTML = '<div class="vl-gpark-box" id="vl-gpark-box"></div>';
      modalLayer.appendChild(parkOv);
      parkOv.addEventListener('mousedown', (e) => {
        if (e.target === parkOv) this.closeGovParkModal();
      });

      const plateOv = document.createElement('div');
      plateOv.className = 'vl-plate-swap-overlay';
      plateOv.id = 'vl-plate-swap-overlay';
      plateOv.innerHTML = '<div class="vl-plate-swap-card" id="vl-plate-swap-card"></div>';
      document.body.appendChild(plateOv);
      plateOv.addEventListener('mousedown', (e) => {
        if (e.target === plateOv) plateOv.classList.remove('open');
      });
    },

    getActiveCountByModel(modelId) {
      if (!window.VLVehicleManager || !Array.isArray(VLVehicleManager.spawnedVehicles)) return 0;
      return VLVehicleManager.spawnedVehicles.filter((v) => v.category === 'government' && v.modelId === modelId).length;
    },

    openGovParkModal() {
      const p = this.getPlayer();
      if (!p || p.factionId !== 'gov') {
        if (window.VLChat) VLChat.addMessage('[Система] Доступно только сотрудникам Правительства.', '#EF4444');
        return;
      }
      if (window.VLChat?.isOpen) VLChat.close();
      this.parkOpen = true;
      document.getElementById('vl-gpark-overlay')?.classList.add('open');
      this.renderGovParkModal();
    },

    closeGovParkModal() {
      this.parkOpen = false;
      document.getElementById('vl-gpark-overlay')?.classList.remove('open');
    },

    renderGovParkModal() {
      const box = document.getElementById('vl-gpark-box');
      if (!box) return;

      const p = this.getPlayer();
      const myRank = Math.max(1, Number(p?.factionRank) || 1);
      const fleetList = (window.VLGovFaction?.fleetRegistry?.length)
        ? window.VLGovFaction.fleetRegistry
        : GOV_FLEET_SPECS;

      const rowsHtml = fleetList.map((item, idx) => {
        const spec = GOV_FLEET_SPECS.find((s) => s.id === item.id) || item;
        const maxCount = Number(spec.count) || 1;
        const activeCount = this.getActiveCountByModel(item.id);
        const freeCount = Math.max(0, maxCount - activeCount);
        const minR = Number(item.minRank) || 1;
        const isSel = this.selectedParkModelId === item.id;

        return (
          '<div class="vl-gpark-row ' + (isSel ? 'active' : '') + '" data-gpark-pick="' + item.id + '">' +
            '<span>' + (idx + 1) + '. ' + item.name + ' <span style="opacity:0.75; font-size:11px;">[' + freeCount + '/' + maxCount + ' шт.]</span></span>' +
            '<span class="vl-gpark-meta">С ' + minR + ' ранга</span>' +
          '</div>'
        );
      }).join('');

      box.innerHTML =
        '<div class="vl-gpark-title">АВТОПАРК ПРАВИТЕЛЬСТВА</div>' +
        '<div class="vl-gpark-list">' + rowsHtml + '</div>' +
        '<div class="vl-gpark-btns">' +
          '<button type="button" class="vl-gpark-btn spawn" id="vl-gpark-spawn">СПАВНИТЬ</button>' +
          '<button type="button" class="vl-gpark-btn respawn" id="vl-gpark-respawn">РЕСПАВНИТЬ</button>' +
          '<button type="button" class="vl-gpark-btn exit" id="vl-gpark-exit">ВЫЙТИ</button>' +
        '</div>';

      box.querySelectorAll('[data-gpark-pick]').forEach((row) => {
        row.onclick = () => {
          this.selectedParkModelId = row.dataset.gparkPick;
          this.renderGovParkModal();
        };
      });

      document.getElementById('vl-gpark-exit').onclick = () => this.closeGovParkModal();

      document.getElementById('vl-gpark-respawn').onclick = () => {
        if (window.VLGovFaction && !VLGovFaction.hasGovPerm(p, 'respawn_cars')) {
          if (window.VLChat) VLChat.addMessage('[Система] Не доступно', '#EF4444');
          return;
        }
        window.VLGovFaction?.respawnAllGovVehicles?.();
        this.renderGovParkModal();
      };

      document.getElementById('vl-gpark-spawn').onclick = () => {
        const chosenItem = fleetList.find((x) => x.id === this.selectedParkModelId) || fleetList[0];
        if (!chosenItem) return;
        const spec = GOV_FLEET_SPECS.find((s) => s.id === chosenItem.id) || chosenItem;
        const minR = Number(chosenItem.minRank) || 1;
        if (myRank < minR) {
          if (window.VLChat) VLChat.addMessage('[Система] Этот автомобиль доступен с ' + minR + ' ранга.', '#EF4444');
          return;
        }
        const maxCount = Number(spec.count) || 1;
        const activeCount = this.getActiveCountByModel(chosenItem.id);
        if (activeCount >= maxCount) {
          if (window.VLChat) VLChat.addMessage('[Автопарк] Все автомобили этой модели (' + maxCount + ' шт.) уже заспавнены на карте.', '#F59E0B');
          return;
        }

        const amrPlate = generateGovAmrPlate();
        const uid = 'gov_' + chosenItem.id + '_' + Date.now();
        const spawnX = (p.x || this.parkMarker.x) + 85;
        const spawnY = Math.min(210, (p.y || this.parkMarker.y) + 55);

        const spawned = VLVehicleManager.spawnVehicleInWorld(
          {
            uid,
            modelId: chosenItem.id,
            plateType: 'white',
            plate: amrPlate,
            locked: false,
            engineOn: false,
          },
          spawnX,
          spawnY
        );

        if (spawned) {
          spawned.category = 'government';
          spawned.sirenOn = true;
          if (window.VLChat) {
            VLChat.addMessage('[Правительство] Выдан служебный автомобиль «' + spawned.name + '» [Госномер: ' + amrPlate.fullText + ']. Вкл/выкл маячок и стробы — [J].', '#38BDF8');
          }
        }
        this.closeGovParkModal();
      };
    },

    // =========================================================================
    // РЕГИСТРАЦИЯ В МЕНЮ ЛИДЕРА + КНОПКА «СМЕНИТЬ НОМЕРА» В «МОЙ ГАРАЖ»
    // =========================================================================
    hookGovFactionAndGarage() {
      const attach = () => {
        if (!window.VLGovFaction || !window.VLVehicleManager) {
          setTimeout(attach, 60);
          return;
        }

        GOV_FLEET_SPECS.forEach((car) => {
          VLGovFaction.registerFleetCar({ id: car.id, name: car.name, minRank: car.minRank });
        });

        // Добавляем кнопку «Сменить номера» в окно «Мой гараж»
        if (!VLVehicleManager.renderGarageContent._plateSwapHooked) {
          const origRenderGarage = VLVehicleManager.renderGarageContent.bind(VLVehicleManager);
          VLVehicleManager.renderGarageContent = function (modal) {
            origRenderGarage(modal);
            const p = VLGovFleet.getPlayer();
            const ownerId = p && Number.isFinite(p.id) ? Number(p.id) : 1;
            const myCars = this.getOwnerGarage(ownerId);

            modal.querySelectorAll('.vl-garage-item').forEach((cardEl, idx) => {
              const car = myCars[idx];
              const ctrlGrid = cardEl.querySelector('.vl-garage-controls');
              if (!car || !ctrlGrid || ctrlGrid.querySelector('[data-g-plate]')) return;

              ctrlGrid.style.gridTemplateColumns = 'repeat(5, 1fr)';
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'vl-veh-btn amber';
              btn.dataset.gPlate = car.uid;
              btn.textContent = 'Сменить номера';
              btn.onclick = () => VLGovFleet.openPlateSwapFromInventory(car);
              ctrlGrid.appendChild(btn);
            });
          };
          VLVehicleManager.renderGarageContent._plateSwapHooked = true;
        }
      };
      attach();
    },

    openPlateSwapFromInventory(car) {
      const p = this.getPlayer();
      const overlay = document.getElementById('vl-plate-swap-overlay');
      const card = document.getElementById('vl-plate-swap-card');
      if (!p || !overlay || !card) return;

      const inv = Array.isArray(p.inventory) ? p.inventory : [];
      const plateItems = inv.filter((it) => {
        if (!it) return false;
        const low = String(it.name || '').toLowerCase();
        return it.category === 'plate' || Boolean(it.plateData) || low.includes('номер') || low.includes('грз');
      });

      const listHtml = plateItems.length
        ? plateItems.map((it, idx) => {
            const pText = it.plateData?.fullText || it.name;
            return (
              '<div style="background:rgba(20,30,48,0.92); border:1px solid rgba(74,168,255,0.32); border-radius:9px; padding:10px 12px; display:flex; align-items:center; justify-content:space-between; gap:10px;">' +
                '<div>' +
                  '<div style="font-size:12.5px; font-weight:900; color:#fff;">' + pText + '</div>' +
                  '<div style="font-size:10px; color:#94a3b8;">В инвентаре</div>' +
                '</div>' +
                '<button type="button" class="vl-veh-btn green" style="width:auto; padding:6px 14px;" data-use-plate="' + idx + '">Использовать</button>' +
              '</div>'
            );
          }).join('')
        : '<div style="text-align:center; padding:18px; color:#94a3b8; font-size:11.5px;">В вашем инвентаре нет номерных знаков.<br/><span style="font-size:10px; color:#64748b;">(Для теста можно выдать номер командой /giveplate А777МР 125)</span></div>';

      card.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<div style="font-size:14px; font-weight:900; color:#fff;">Смена номеров: ' + car.name + '</div>' +
          '<button type="button" class="vl-veh-close" id="vl-pswap-close">Закрыть</button>' +
        '</div>' +
        '<div style="font-size:11px; color:#cbd5e1;">Текущий номер авто: <strong>' + (car.plate?.fullText || 'Без номера') + '</strong> (перенесётся в инвентарь)</div>' +
        '<div style="display:flex; flex-direction:column; gap:7px; max-height:260px; overflow-y:auto;">' + listHtml + '</div>';

      overlay.classList.add('open');
      document.getElementById('vl-pswap-close').onclick = () => overlay.classList.remove('open');

      card.querySelectorAll('[data-use-plate]').forEach((btn) => {
        btn.onclick = () => {
          const chosenItem = plateItems[Number(btn.dataset.usePlate)];
          if (!chosenItem) return;

          const newPlate = chosenItem.plateData || {
            type: 'white',
            number: String(chosenItem.name || 'А 001 АА').replace(/номер/gi, '').trim(),
            region: '125',
            fullText: String(chosenItem.name || 'А 001 АА | 125').replace(/номер/gi, '').trim(),
            bg: '#f8fafc',
            fg: '#090d16',
          };

          // Убираем выбранный номер из инвентаря
          const invIdx = p.inventory.indexOf(chosenItem);
          if (invIdx !== -1) p.inventory.splice(invIdx, 1);

          // Старый номер авто переносим в инвентарь
          if (car.plate && car.plate.fullText) {
            p.inventory.push({
              uid: 'plt_' + Date.now() + '_' + Math.floor(Math.random() * 999),
              id: 501,
              name: 'Номерной знак [' + car.plate.fullText + ']',
              category: 'plate',
              stackable: false,
              count: 1,
              plateData: JSON.parse(JSON.stringify(car.plate)),
            });
          }

          // Устанавливаем новый номер на авто в гараже и на карте
          car.plate = JSON.parse(JSON.stringify(newPlate));
          const spawned = VLVehicleManager.spawnedVehicles.find((sv) => sv.uid === car.uid);
          if (spawned) spawned.plate = JSON.parse(JSON.stringify(newPlate));

          if (window.VLChat) {
            VLChat.addMessage('[Гараж] На автомобиль «' + car.name + '» установлен госномер [' + newPlate.fullText + ']. Старый номер убран в инвентарь.', '#4ADE80');
          }
          overlay.classList.remove('open');
          VLVehicleManager.renderModal();
        };
      });
    },

    // =========================================================================
    // МЕТКА АВТОПАРКА НА КАРТЕ + КЛАВИША J (СТРОБЫ/МАЯЧОК) + КОМАНДЫ
    // =========================================================================
    hookWorldMarkerAndCommands() {
      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._markerBound) return;
        this._markerBound = true;

        VLBus.on('world:rendered', ({ ctx, width, height, camX, camY, anchorScreenY }) => {
          if (!ctx) return;
          const p = this.getPlayer();
          if (!p || p.factionId !== 'gov') return;

          const cx = Number.isFinite(camX) ? camX : (p.x || 0);
          const cy = Number.isFinite(camY) ? camY : (p.y || 0);
          const aY = Number.isFinite(anchorScreenY) ? anchorScreenY : Math.round(height * 0.56);

          const sx = Math.round(width * 0.5 + (this.parkMarker.x - cx));
          const sy = Math.round(aY + (this.parkMarker.y - cy));
          if (sx < -120 || sx > width + 120 || sy < -120 || sy > height + 120) return;

          const pulse = 0.72 + 0.28 * Math.sin(performance.now() * 0.005);
          ctx.save();
          ctx.strokeStyle = 'rgba(59, 130, 246, ' + pulse.toFixed(2) + ')';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.ellipse(sx, sy, 28, 12, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
          ctx.beginPath();
          ctx.ellipse(sx, sy, 25, 10.5, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '800 10.5px Montserrat, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
          ctx.fillText('Автопарк Правительства [E]', sx + 1, sy - 17);
          ctx.fillStyle = '#93c5fd';
          ctx.fillText('Автопарк Правительства [E]', sx, sy - 18);
          ctx.restore();
        });

        VLBus.on('input:interact', () => {
          const p = this.getPlayer();
          if (!p || p.factionId !== 'gov' || VLVehicleManager.currentVehicle) return;
          const dist = Math.hypot((p.x || 0) - this.parkMarker.x, (p.y || 0) - this.parkMarker.y);
          if (dist <= 55) {
            this.openGovParkModal();
          }
        });
      };
      bind();

      const regCmds = () => {
        if (!window.VLCommands || typeof VLCommands.register !== 'function') {
          setTimeout(regCmds, 80);
          return;
        }
        VLCommands.register('/govpark', '', 'Открыть меню автопарка Правительства', () => {
          this.openGovParkModal();
        });
        VLCommands.register('/giveplate', '[номер] [регион]', 'Выдать номерной знак в инвентарь', (args, chat) => {
          const p = this.getPlayer();
          if (!p) return;
          if (!Array.isArray(p.inventory)) p.inventory = [];
          const num = (args[0] || 'А 777 МР').toUpperCase();
          const reg = (args[1] || '125').toUpperCase();
          const fullText = num + ' | ' + reg;
          p.inventory.push({
            uid: 'plt_' + Date.now(),
            id: 501,
            name: 'Номерной знак [' + fullText + ']',
            category: 'plate',
            stackable: false,
            count: 1,
            plateData: { type: 'white', number: num, region: reg, fullText, bg: '#f8fafc', fg: '#090d16' },
          });
          chat.addMessage('[Система] Номерной знак [' + fullText + '] добавлен в ваш инвентарь.', '#4ADE80');
        });
      };
      regCmds();
    },

    bindEvents() {
      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping) return;

        if (e.code === 'Escape') {
          if (document.getElementById('vl-plate-swap-overlay')?.classList.contains('open')) {
            e.preventDefault();
            e.stopImmediatePropagation();
            document.getElementById('vl-plate-swap-overlay').classList.remove('open');
            return;
          }
          if (this.parkOpen) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.closeGovParkModal();
            return;
          }
        }

        // Клавиша J — вкл/выкл проблесковый маячок и синие стробоскобы на авто Правительства
        if (e.code === 'KeyJ' && window.VLVehicleManager?.currentVehicle) {
          const v = VLVehicleManager.currentVehicle;
          if (v.category === 'government') {
            e.preventDefault();
            v.sirenOn = v.sirenOn === false ? true : false;
            if (window.VLChat) {
              VLChat.addMessage('* Вы ' + (v.sirenOn ? 'включили' : 'выключили') + ' проблесковый маячок и стробоскобы на ' + v.name + '.', '#38BDF8');
            }
          }
        }
      }, true);
    },
  };

  window.VLGovFleet = VLGovFleet;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLGovFleet.init());
  } else {
    VLGovFleet.init();
  }
})();
