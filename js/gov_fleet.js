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
    grad.addColorStop(0.24, baseHex);
    grad.addColorStop(0.45, 'rgba(255,255,255,0.22)');
    grad.addColorStop(0.50, baseHex);
    grad.addColorStop(0.84, baseHex);
    grad.addColorStop(1, '#03050a');
    return grad;
  }

  // Фотореалистичные колёса с крупным ободом, тормозным диском, суппортом и детализированными спицами
  function drawGovAlloyWheel(ctx, wx, wy, radius, caliperColor, styleType) {
    ctx.save();
    ctx.translate(wx, wy);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.beginPath();
    ctx.arc(0, 0, radius + 1.3, 0, Math.PI * 2);
    ctx.fill();

    const tireGrad = ctx.createRadialGradient(0, 0, radius - 4.2, 0, 0, radius);
    tireGrad.addColorStop(0, '#1e293b');
    tireGrad.addColorStop(0.65, '#0f172a');
    tireGrad.addColorStop(1, '#05080f');
    ctx.fillStyle = tireGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 1.6, 0, Math.PI * 2);
    ctx.stroke();

    const rimR = radius - 3.3;
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(0, 0, rimR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = styleType === 'black_sport' ? '#64748b' : '#f1f5f9';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, rimR, 0, Math.PI * 2);
    ctx.stroke();

    const discR = rimR - 1.5;
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(0, 0, discR, 0, Math.PI * 2);
    ctx.fill();

    if (caliperColor) {
      ctx.fillStyle = caliperColor;
      ctx.beginPath();
      ctx.roundRect(2.0, -5.5, 5.0, 7.5, 1.8);
      ctx.fill();
    }

    if (styleType === 'aurus_dish') {
      const dishGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, rimR);
      dishGrad.addColorStop(0, '#ffffff');
      dishGrad.addColorStop(0.55, '#cbd5e1');
      dishGrad.addColorStop(1, '#64748b');
      ctx.fillStyle = dishGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rimR - 0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#090d16';
      for (let i = 0; i < 18; i++) {
        const a = (i * Math.PI * 2) / 18;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (rimR - 2.3), Math.sin(a) * (rimR - 2.3), 0.95, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (styleType === 'maybach_multi') {
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 20; i++) {
        const a = (i * Math.PI * 2) / 20;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 2.5, Math.sin(a) * 2.5);
        ctx.lineTo(Math.cos(a) * (rimR - 0.4), Math.sin(a) * (rimR - 0.4));
        ctx.stroke();
      }
    } else {
      const spokeCol = styleType === 'black_sport' ? '#94a3b8' : '#f8fafc';
      ctx.strokeStyle = spokeCol;
      ctx.lineWidth = 1.15;
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI * 2) / 10;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 2.4, Math.sin(a) * 2.4);
        ctx.lineTo(Math.cos(a + (i % 2 === 0 ? 0.09 : -0.09)) * (rimR - 0.4), Math.sin(a + (i % 2 === 0 ? 0.09 : -0.09)) * (rimR - 0.4));
        ctx.stroke();
      }
    }

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, 0, 3.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(0, 0, 1.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Синий проблесковый маячок справа на крыше + синие стробоскобы в решётке радиатора
  function drawGovBeaconAndStrobes(ctx, veh, beaconX, beaconY, grilleX, grilleY, noseX) {
    const t = performance.now() * 0.001;
    const isActive = veh.sirenOn !== false && (veh.engineOn || veh.sirenOn === true);

    ctx.save();
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.roundRect(beaconX - 4.4, beaconY - 1.5, 8.8, 2.2, 1);
    ctx.fill();

    const domeGrad = ctx.createLinearGradient(beaconX, beaconY - 7.8, beaconX, beaconY - 1);
    domeGrad.addColorStop(0, isActive ? '#60a5fa' : '#1d4ed8');
    domeGrad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = domeGrad;
    ctx.strokeStyle = 'rgba(191, 219, 254, 0.75)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.roundRect(beaconX - 3.8, beaconY - 7.5, 7.6, 6.2, [3.4, 3.4, 0.8, 0.8]);
    ctx.fill();
    ctx.stroke();

    if (isActive) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 11.5);
      const st = window.VLTime?.getState ? VLTime.getState() : null;
      const isNight = Boolean(st?.isNight);
      const glowR = isNight ? 52 : 28;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const beaconGlow = ctx.createRadialGradient(beaconX, beaconY - 4.5, 1, beaconX, beaconY - 4.5, glowR);
      beaconGlow.addColorStop(0, 'rgba(219, 234, 254, ' + (0.98 * pulse).toFixed(2) + ')');
      beaconGlow.addColorStop(0.32, 'rgba(37, 99, 235, ' + (0.76 * pulse).toFixed(2) + ')');
      beaconGlow.addColorStop(0.72, 'rgba(29, 78, 216, ' + (0.30 * pulse).toFixed(2) + ')');
      beaconGlow.addColorStop(1, 'rgba(29, 78, 216, 0)');
      ctx.fillStyle = beaconGlow;
      ctx.beginPath();
      ctx.arc(beaconX, beaconY - 4.5, glowR, 0, Math.PI * 2);
      ctx.fill();

      const strobePhase = Math.floor(t * 14) % 4;
      const strobeOn = strobePhase === 0 || strobePhase === 2;
      if (strobeOn) {
        const sGlow = ctx.createRadialGradient(grilleX, grilleY, 1, grilleX, grilleY, isNight ? 32 : 18);
        sGlow.addColorStop(0, 'rgba(224, 242, 254, 1)');
        sGlow.addColorStop(0.45, 'rgba(59, 130, 246, 0.88)');
        sGlow.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = sGlow;
        ctx.beginPath();
        ctx.arc(grilleX, grilleY, isNight ? 32 : 18, 0, Math.PI * 2);
        ctx.fill();

        const beamLen = isNight ? 185 : 95;
        const beam = ctx.createLinearGradient(noseX, grilleY, noseX + beamLen, grilleY);
        beam.addColorStop(0, isNight ? 'rgba(59, 130, 246, 0.78)' : 'rgba(59, 130, 246, 0.38)');
        beam.addColorStop(0.55, isNight ? 'rgba(37, 99, 235, 0.32)' : 'rgba(37, 99, 235, 0.12)');
        beam.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(noseX, grilleY - 4);
        ctx.lineTo(noseX + beamLen, grilleY - 26);
        ctx.lineTo(noseX + beamLen, grilleY + 20);
        ctx.lineTo(noseX, grilleY + 4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // Глухая чёрная VIP-тонировка с глянцевым бликом неба (персонажа внутри не видно!)
  function fillVipTintGlass(ctx, x1, y1, x2, y2) {
    const tint = ctx.createLinearGradient(x1, y1, x2, y2);
    tint.addColorStop(0, '#04060c');
    tint.addColorStop(0.42, '#0a0f1d');
    tint.addColorStop(0.52, '#18243d');
    tint.addColorStop(0.62, '#060912');
    tint.addColorStop(1, '#03050a');
    ctx.fillStyle = tint;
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
    // Координаты родной красной метки АВТОПАРК перед входом в Правительство РФ
    parkMarker: { x: -3952, y: -222 },

    init() {
      injectGovFleetStyles();
      this.registerAll5Models();
      this.createParkAndPlateModals();
      this.hookHidePlayerAndBotsInCar();
      this.hookGovFactionAndGarage();
      this.hookWorldMarkerAndCommands();
      this.bindEvents();
    },

    getPlayer() {
      return window.VLCore?.player || window.VLCharacters?.player || null;
    },

    // 100% скрытие игрока и ботов (вместе с их никнеймом и HP), когда они сидят в любой машине
    hookHidePlayerAndBotsInCar() {
      const patch = () => {
        if (!window.VLCharacterRenderer || typeof VLCharacterRenderer.drawEntity !== 'function') {
          setTimeout(patch, 40);
          return;
        }
        if (VLCharacterRenderer.drawEntity._fleetHideHooked) return;

        const origDraw = VLCharacterRenderer.drawEntity.bind(VLCharacterRenderer);
        VLCharacterRenderer.drawEntity = function (ctx, entity, sx, sy) {
          const p = VLGovFleet.getPlayer();
          if (entity && (entity === p || entity.isPlayer) && window.VLVehicleManager?.currentVehicle) {
            return;
          }
          if (entity && Array.isArray(window.VLVehicleManager?.spawnedVehicles)) {
            const insideAny = VLVehicleManager.spawnedVehicles.some(
              (v) => Array.isArray(v.occupants) && v.occupants.includes(entity)
            );
            if (insideAny) return;
          }
          return origDraw(ctx, entity, sx, sy);
        };
        VLCharacterRenderer.drawEntity._fleetHideHooked = true;
      };
      patch();
    },

    registerAll5Models() {
      const reg = () => {
        if (!window.VLVehicleManager || typeof VLVehicleManager.registerCarModel !== 'function') {
          setTimeout(reg, 60);
          return;
        }

        // 1. AURUS SENAT LIMOUSINE (фотореалистичный бронированный лимузин)
        VLVehicleManager.registerCarModel({
          id: 'aurus_senat',
          name: 'Aurus Senat Limousine',
          category: 'government',
          plateType: 'white',
          govPrice: 48000000,
          defaultColor: '#0b0d13',
          width: 204,
          height: 58,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Охрана (переднее)', 'Пассажир VIP (лев.)', 'Пассажир VIP (прав.)'],
          windowCabin: { offsetX: -12, offsetY: -26, width: 102, height: 14 },
          renderCar(ctx, sx, sy, veh) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#0b0d13';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 14, 20, 0, 14, 102);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
            shadowGrad.addColorStop(0.75, 'rgba(0, 0, 0, 0.35)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 14, 102, 13, 0, 0, Math.PI * 2);
            ctx.fill();

            // Плавный представительский кузов Aurus Senat Limousine с длинным капотом и удлинённой базой
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.30)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-96, -3);
            ctx.bezierCurveTo(-98, -14, -95, -21, -82, -23);
            ctx.lineTo(-59, -38.5);
            ctx.bezierCurveTo(-55, -41, -48, -41, -40, -41);
            ctx.lineTo(18, -41);
            ctx.bezierCurveTo(25, -41, 31, -39, 36, -35);
            ctx.lineTo(50, -23.5);
            ctx.lineTo(92, -21.5);
            ctx.bezierCurveTo(98, -20.5, 100, -14, 100.5, -3.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -41, -3, bodyColor);
            ctx.fillRect(-100, -43, 204, 43);
            ctx.restore();

            // Глухая чёрная VIP-тонировка окон с хромированной окантовкой
            fillVipTintGlass(ctx, -72, -38, 42, -23);
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-73, -23);
            ctx.lineTo(-54, -37.8);
            ctx.lineTo(21, -37.8);
            ctx.lineTo(42, -23);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Бронированная центральная вставка лимузина с гербом РФ и стойки дверей
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = '#f1f5f9';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(-25, -38.5, 17, 16, 1.5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(-16.5, -30.5, 2.3, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#07090e';
            ctx.fillRect(4, -38.2, 4.5, 15.5);

            // Двойной хромированный молдинг по борту и порогу
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-91, -19.5);
            ctx.lineTo(90, -18.5);
            ctx.moveTo(-54, -3.2);
            ctx.lineTo(54, -3.2);
            ctx.stroke();

            // Хромированные ручки дверей и зеркало с повторителем
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.roundRect(-41, -16.5, 7.5, 2.2, 1);
            ctx.roundRect(6, -16.5, 7.5, 2.2, 1);
            ctx.fill();

            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.roundRect(31, -26.5, 10.5, 5.8, 2.6);
            ctx.fill();

            // Монументальная вертикальная хромированная решётка радиатора Aurus Senat
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(90, -19.5, 9.8, 13.5, 2);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 0.9;
            for (let gx = 92; gx <= 97.8; gx += 1.8) {
              ctx.beginPath();
              ctx.moveTo(gx, -19);
              ctx.lineTo(gx, -6.5);
              ctx.stroke();
            }

            // Матричная LED-фара Aurus с ходовым огнём
            ctx.fillStyle = veh.engineOn ? '#fef9c3' : '#cbd5e1';
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(75, -19, 14.5, 5.4, 1.5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.roundRect(77, -7, 21, 4.4, 1.5);
            ctx.fill();
            ctx.stroke();

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(100, -14, 215, -8);
              beam.addColorStop(0, 'rgba(254, 249, 195, 0.48)');
              beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(100, -18);
              ctx.lineTo(215, -24);
              ctx.lineTo(215, 7);
              ctx.lineTo(100, -7);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-96, -19, 12, 5.5, 1.5);
            ctx.fill();

            // Крупные 20" полированные диски Aurus Senat
            ctx.fillStyle = '#07090e';
            ctx.beginPath();
            ctx.arc(-69, 2.5, 17.5, Math.PI, 0);
            ctx.arc(69, 2.5, 17.5, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -69, 2.5, 14.8, '#1e293b', 'aurus_dish');
            drawGovAlloyWheel(ctx, 69, 2.5, 14.8, '#1e293b', 'aurus_dish');

            drawGovBeaconAndStrobes(ctx, veh, 10, -41, 96, -13.5, 100);

            ctx.restore();
          },
        });

        // 2. MERCEDES-MAYBACH S680 (обтекаемый представительский седан с хромом и глухой тонировкой)
        VLVehicleManager.registerCarModel({
          id: 'maybach_s680',
          name: 'Mercedes-Maybach S680',
          category: 'government',
          plateType: 'white',
          govPrice: 34500000,
          defaultColor: '#090b10',
          width: 174,
          height: 56,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Передний пассажир', 'Задний левый VIP', 'Задний правый VIP'],
          windowCabin: { offsetX: -12, offsetY: -26, width: 84, height: 14 },
          renderCar(ctx, sx, sy, veh) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#090b10';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 14, 18, 0, 14, 88);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.70)');
            shadowGrad.addColorStop(0.72, 'rgba(0, 0, 0, 0.34)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 14, 88, 12.5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Плавный арочный силуэт Mercedes-Maybach S680 (кривые Безье)
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-81, -3);
            ctx.bezierCurveTo(-83, -13, -79, -20, -68, -22.5);
            ctx.bezierCurveTo(-58, -32, -50, -39, -36, -39.5);
            ctx.lineTo(12, -39.5);
            ctx.bezierCurveTo(22, -39.5, 32, -32, 44, -22.5);
            ctx.bezierCurveTo(64, -21, 79, -19.5, 84, -14);
            ctx.lineTo(86, -3.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -39.5, -3, bodyColor);
            ctx.fillRect(-85, -41, 174, 41);
            ctx.restore();

            // Арочное остекление Maybach с глухой тонировкой и хромированной рамкой
            fillVipTintGlass(ctx, -62, -37, 38, -22);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-62, -22.5);
            ctx.bezierCurveTo(-53, -32, -45, -36.8, -34, -36.8);
            ctx.lineTo(13, -36.8);
            ctx.bezierCurveTo(22, -36.8, 30, -31, 38, -22.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Фирменная хромированная средняя стойка Maybach и эмблема на задней стойке
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(-13, -37.2, 6.2, 15.2);
            ctx.beginPath();
            ctx.arc(-54, -28.5, 2.3, 0, Math.PI * 2);
            ctx.fill();

            // Хромированный молдинг порога и дверные ручки
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-38, -3.2);
            ctx.lineTo(38, -3.2);
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.roundRect(-29, -16.5, 6.8, 1.9, 0.9);
            ctx.roundRect(2, -16.5, 6.8, 1.9, 0.9);
            ctx.fill();

            // Решётка радиатора Maybach + звезда на капоте + хромированная сетка в бампере
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(76, -18.2, 8.8, 11.2, 2.5);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 0.8;
            for (let gx = 77.8; gx <= 83.2; gx += 1.4) {
              ctx.beginPath();
              ctx.moveTo(gx, -17.6);
              ctx.lineTo(gx, -7.5);
              ctx.stroke();
            }

            // Прицел Mercedes на капоте
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(79, -20);
            ctx.lineTo(79, -24);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(79, -25.4, 1.7, 0, Math.PI * 2);
            ctx.stroke();

            // Фара Digital Light и хромированная накладка бампера Maybach
            ctx.fillStyle = veh.engineOn ? '#e0f2fe' : '#cbd5e1';
            ctx.beginPath();
            ctx.moveTo(59, -18.2);
            ctx.lineTo(75, -17.4);
            ctx.lineTo(74, -14);
            ctx.lineTo(58, -15.2);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.roundRect(63, -6.8, 20, 4.2, 1.5);
            ctx.fill();

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(86, -13, 196, -8);
              beam.addColorStop(0, 'rgba(224, 242, 254, 0.46)');
              beam.addColorStop(1, 'rgba(224, 242, 254, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(86, -16);
              ctx.lineTo(196, -21);
              ctx.lineTo(196, 6);
              ctx.lineTo(86, -7);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-81.5, -18.8, 13, 4.6, 1.5);
            ctx.fill();

            ctx.fillStyle = '#07090e';
            ctx.beginPath();
            ctx.arc(-54, 2.5, 16.8, Math.PI, 0);
            ctx.arc(54, 2.5, 16.8, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -54, 2.5, 14.2, '#334155', 'maybach_multi');
            drawGovAlloyWheel(ctx, 54, 2.5, 14.2, '#334155', 'maybach_multi');

            drawGovBeaconAndStrobes(ctx, veh, 8, -39.5, 81, -13, 86);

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
          width: 178,
          height: 66,
          seatRows: [2, 2, 2],
          seatNames: ['Водитель', 'Передний пассажир', '2-й ряд (лев.)', '2-й ряд (прав.)', '3-й ряд (лев.)', '3-й ряд (прав.)'],
          windowCabin: { offsetX: -18, offsetY: -31, width: 92, height: 17 },
          renderCar(ctx, sx, sy, veh) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#090b10';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 14, 18, 0, 14, 90);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
            shadowGrad.addColorStop(0.72, 'rgba(0, 0, 0, 0.35)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 14, 90, 13, 0, 0, Math.PI * 2);
            ctx.fill();

            // Монументальный длинный кузов Cadillac Escalade V с чёткой плечевой линией и спойлером крыши
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-83, -3);
            ctx.lineTo(-84, -23.5);
            ctx.lineTo(-79, -44.5);
            ctx.quadraticCurveTo(-77, -46.5, -72, -46.5);
            ctx.lineTo(24, -46.5);
            ctx.bezierCurveTo(29, -46.5, 33, -44, 36, -40);
            ctx.lineTo(45, -24);
            ctx.lineTo(82, -22.5);
            ctx.bezierCurveTo(87, -21.5, 88.5, -15, 89, -3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -46.5, -3, bodyColor);
            ctx.fillRect(-87, -48, 178, 47);
            ctx.restore();

            // Чёрные рейлинги V-Series на крыше
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-72, -47.8);
            ctx.lineTo(20, -47.8);
            ctx.stroke();

            // Глухая чёрная VIP-тонировка окон Escalade
            fillVipTintGlass(ctx, -74, -43, 35, -23);
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(-75, -43, 111, 19, 2.5);
            ctx.fill();
            ctx.stroke();

            // Глянцевые стойки кузова Escalade (B, C, D)
            ctx.fillStyle = '#06080d';
            ctx.fillRect(-45, -43.5, 4.8, 20);
            ctx.fillRect(-10, -43.5, 5.5, 20);

            // Подножка порога и дверные ручки
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(-43, -2.5, 86, 3.4);

            ctx.fillStyle = '#64748b';
            ctx.beginPath();
            ctx.roundRect(-35, -18, 7.2, 2.3, 1);
            ctx.roundRect(-2, -18, 7.2, 2.3, 1);
            ctx.fill();

            // Ячеистая решётка V-Series + цветной герб Cadillac + вертикальные светодиодные клыки ДХО
            ctx.fillStyle = '#06080d';
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(77, -21, 11, 14, 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#eab308';
            ctx.fillRect(81.5, -16, 3.4, 3.8);
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(82.2, -15.2, 2.0, 2.2);

            ctx.fillStyle = veh.engineOn ? '#ffffff' : '#cbd5e1';
            ctx.fillRect(63, -20.8, 13.5, 3.0);
            ctx.fillRect(73.2, -18, 2.6, 13.2);

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(89, -15, 200, -9);
              beam.addColorStop(0, 'rgba(248, 250, 252, 0.48)');
              beam.addColorStop(1, 'rgba(248, 250, 252, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(89, -19);
              ctx.lineTo(200, -25);
              ctx.lineTo(200, 8);
              ctx.lineTo(89, -7);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.fillRect(-83.8, -43, 3.4, 29);

            // Крупные 22" чёрные диски Escalade V
            ctx.fillStyle = '#07090e';
            ctx.beginPath();
            ctx.arc(-56, 2.5, 18.2, Math.PI, 0);
            ctx.arc(56, 2.5, 18.2, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -56, 2.5, 15.2, '#dc2626', 'black_sport');
            drawGovAlloyWheel(ctx, 56, 2.5, 15.2, '#dc2626', 'black_sport');

            drawGovBeaconAndStrobes(ctx, veh, 14, -46.5, 83, -14.5, 89);

            ctx.restore();
          },
        });

        // 4. TOYOTA LAND CRUISER 300 (рельефный внедорожник с широкими хромированными ламелями и крупными дисками)
        VLVehicleManager.registerCarModel({
          id: 'lc300',
          name: 'Toyota Land Cruiser 300',
          category: 'government',
          plateType: 'white',
          govPrice: 16800000,
          defaultColor: '#0b0e14',
          width: 168,
          height: 64,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
          windowCabin: { offsetX: -16, offsetY: -30, width: 82, height: 16 },
          renderCar(ctx, sx, sy, veh) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#0b0e14';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 14, 18, 0, 14, 85);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.70)');
            shadowGrad.addColorStop(0.72, 'rgba(0, 0, 0, 0.34)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 14, 85, 13, 0, 0, Math.PI * 2);
            ctx.fill();

            // Плавный мускулистый кузов Toyota Land Cruiser 300 с выштамповкой на капоте и квадратными арками
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-76, -3);
            ctx.lineTo(-77, -21.5);
            ctx.bezierCurveTo(-74, -30, -69, -39, -63, -43.5);
            ctx.quadraticCurveTo(-60, -45, -54, -45);
            ctx.lineTo(18, -45);
            ctx.bezierCurveTo(23, -45, 27, -42, 31, -37);
            ctx.lineTo(42, -23.5);
            ctx.lineTo(77, -21.8);
            ctx.bezierCurveTo(82, -20.8, 83, -14, 83.5, -3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -45, -3, bodyColor);
            ctx.fillRect(-80, -46, 168, 45);
            ctx.restore();

            // Серебристые рейлинги на крыше LC300
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-61, -46.5);
            ctx.lineTo(16, -46.5);
            ctx.stroke();

            // Глухая чёрная тонировка с хромированной окантовкой окна LC300
            fillVipTintGlass(ctx, -66, -41, 35, -23);
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-67, -23);
            ctx.lineTo(-58, -41.5);
            ctx.lineTo(20, -41.5);
            ctx.lineTo(35, -23);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#07090e';
            ctx.fillRect(-36, -42, 4.2, 19.5);
            ctx.fillRect(-6, -42, 5.0, 19.5);

            // Подножка порога и дверные ручки
            ctx.fillStyle = '#334155';
            ctx.fillRect(-38, -2.5, 76, 3.6);
            ctx.fillStyle = '#f1f5f9';
            ctx.beginPath();
            ctx.roundRect(-30, -17.5, 7.0, 2.2, 1);
            ctx.roundRect(1, -17.5, 7.0, 2.2, 1);
            ctx.fill();

            // Широкая хромированная решётка радиатора LC300 с 4 массивными горизонтальными ламелями
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#f1f5f9';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.roundRect(69, -20.2, 12.5, 13.8, 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            for (let gy = -18.2; gy <= -8.5; gy += 2.9) {
              ctx.fillRect(70, gy, 10.5, 1.6);
            }

            // Трёхлинзовая LED-фара LC300
            ctx.fillStyle = veh.engineOn ? '#fef9c3' : '#cbd5e1';
            ctx.fillRect(54, -20.2, 14.5, 4.4);

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(83, -15, 194, -9);
              beam.addColorStop(0, 'rgba(254, 249, 195, 0.46)');
              beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(83, -18);
              ctx.lineTo(194, -24);
              ctx.lineTo(194, 7);
              ctx.lineTo(83, -7);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-76.8, -21, 12, 5.4, 1.5);
            ctx.fill();

            // Крупные 20" многоспицевые диски LC300
            ctx.fillStyle = '#07090e';
            ctx.beginPath();
            ctx.arc(-50, 2.5, 17.8, Math.PI, 0);
            ctx.arc(50, 2.5, 17.8, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -50, 2.5, 15.0, '#475569', 'maybach_multi');
            drawGovAlloyWheel(ctx, 50, 2.5, 15.0, '#475569', 'maybach_multi');

            drawGovBeaconAndStrobes(ctx, veh, 10, -45, 76, -13.5, 83);

            ctx.restore();
          },
        });

        // 5. BMW 8 SERIES GRAN COUPE (G16) (обтекаемое спортивное 4-дверное купе с плавной крышей)
        VLVehicleManager.registerCarModel({
          id: 'bmw_8gc',
          name: 'BMW 8 Series Gran Coupe',
          category: 'government',
          plateType: 'white',
          govPrice: 15900000,
          defaultColor: '#090b10',
          width: 170,
          height: 52,
          seatRows: [2, 2],
          seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
          windowCabin: { offsetX: -12, offsetY: -24, width: 78, height: 13 },
          renderCar(ctx, sx, sy, veh) {
            const isLeft = veh.dir === 'left';
            const bodyColor = veh.color || '#090b10';

            ctx.save();
            ctx.translate(sx, sy);
            if (isLeft) ctx.scale(-1, 1);

            const shadowGrad = ctx.createRadialGradient(0, 14, 18, 0, 14, 86);
            shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.70)');
            shadowGrad.addColorStop(0.72, 'rgba(0, 0, 0, 0.34)');
            shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = shadowGrad;
            ctx.beginPath();
            ctx.ellipse(0, 14, 86, 12, 0, 0, Math.PI * 2);
            ctx.fill();

            // Плавный купеобразный силуэт BMW 8 Series Gran Coupe (кривые Безье)
            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-78, -3);
            ctx.bezierCurveTo(-80, -12, -76, -18, -64, -20.5);
            ctx.bezierCurveTo(-50, -30, -38, -36.5, -22, -37);
            ctx.lineTo(10, -37);
            ctx.bezierCurveTo(22, -37, 33, -30, 46, -20.5);
            ctx.bezierCurveTo(66, -19, 80, -16.5, 84, -10);
            ctx.lineTo(85, -3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = createBodyPaintGradient(ctx, -37, -3, bodyColor);
            ctx.fillRect(-82, -39, 170, 38);
            ctx.restore();

            // Остекление с изгибом Хофмайстера и глухой чёрной тонировкой
            fillVipTintGlass(ctx, -58, -34, 38, -20);
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-58, -20.5);
            ctx.bezierCurveTo(-45, -30, -35, -34.2, -20, -34.2);
            ctx.lineTo(12, -34.2);
            ctx.bezierCurveTo(22, -34.2, 31, -29, 39, -20.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#06080d';
            ctx.fillRect(-10, -34.5, 4.4, 14.5);

            // Воздуховод Air Breather и дверные ручки
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(32, -15, 4.8, 8.5);
            ctx.fillStyle = '#64748b';
            ctx.beginPath();
            ctx.roundRect(-27, -15.5, 6.5, 1.9, 0.9);
            ctx.roundRect(1, -15.5, 6.5, 1.9, 0.9);
            ctx.fill();

            // Чёрные глянцевые "ноздри" M-Performance + хищные фары Laserlight
            ctx.fillStyle = '#05070b';
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(74, -15.8, 9.2, 8.2, 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = veh.engineOn ? '#e0f2fe' : '#cbd5e1';
            ctx.beginPath();
            ctx.moveTo(56, -16.8);
            ctx.lineTo(73, -15.2);
            ctx.lineTo(72, -12.5);
            ctx.lineTo(55, -14.2);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(62, -15.2, 4.2, 1.3);

            if (veh.engineOn) {
              const beam = ctx.createLinearGradient(85, -12, 196, -7);
              beam.addColorStop(0, 'rgba(224, 242, 254, 0.46)');
              beam.addColorStop(1, 'rgba(224, 242, 254, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(85, -14);
              ctx.lineTo(196, -19);
              ctx.lineTo(196, 5);
              ctx.lineTo(85, -6);
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
            ctx.beginPath();
            ctx.roundRect(-78.5, -18, 14, 4.0, 1.4);
            ctx.fill();

            // Крупные 20" чёрные спортивные диски BMW M-Sport
            ctx.fillStyle = '#07090e';
            ctx.beginPath();
            ctx.arc(-52, 2.5, 16.5, Math.PI, 0);
            ctx.arc(52, 2.5, 16.5, Math.PI, 0);
            ctx.fill();

            drawGovAlloyWheel(ctx, -52, 2.5, 13.8, '#2563eb', 'black_sport');
            drawGovAlloyWheel(ctx, 52, 2.5, 13.8, '#2563eb', 'black_sport');

            drawGovBeaconAndStrobes(ctx, veh, 8, -37, 79, -12, 85);

            ctx.restore();
          },
        });
      };
      reg();
    },

    // =========================================================================
    // ПРИВЯЗКА К РОДНОЙ МЕТКЕ «АВТОПАРК» У ПРАВИТЕЛЬСТВА + ОКНО СПАВНА АМР | 125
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
        const spawnX = (p.x || this.parkMarker.x) + 40;
        const spawnY = Math.min(200, (p.y || this.parkMarker.y) + 120);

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

    hookGovFactionAndGarage() {
      const attach = () => {
        if (!window.VLGovFaction || !window.VLVehicleManager) {
          setTimeout(attach, 60);
          return;
        }

        GOV_FLEET_SPECS.forEach((car) => {
          VLGovFaction.registerFleetCar({ id: car.id, name: car.name, minRank: car.minRank });
        });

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

          const invIdx = p.inventory.indexOf(chosenItem);
          if (invIdx !== -1) p.inventory.splice(invIdx, 1);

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

    hookWorldMarkerAndCommands() {
      const isNearNativeGovParkMarker = (px, py) => {
        // Проверяем все зарегистрированные метки/объекты в мире с текстом «АВТОПАРК» рядом с Правительством
        const objs = window.VLDepthWorld?.objects || window.VLWorld?.markers || [];
        if (Array.isArray(objs)) {
          for (let i = 0; i < objs.length; i++) {
            const o = objs[i];
            if (!o) continue;
            const lbl = String(o.label || o.interactLabel || o.title || o.id || '').toUpperCase();
            if (lbl.includes('АВТОПАРК') && Math.hypot((o.x || 0) - px, (o.y || 0) - py) <= 90) {
              return true;
            }
          }
        }
        // Зона перед входом в Правительство РФ на Кремлёвской набережной (X: -4120 .. -3850, Y: -290 .. -150)
        return px >= -4120 && px <= -3850 && py >= -290 && py <= -150;
      };

      const bind = () => {
        if (!window.VLBus) {
          setTimeout(bind, 60);
          return;
        }
        if (this._markerBound) return;
        this._markerBound = true;

        VLBus.on('input:interact', () => {
          const p = this.getPlayer();
          if (!p || p.factionId !== 'gov' || VLVehicleManager.currentVehicle) return;
          if (isNearNativeGovParkMarker(p.x || 0, p.y || 0)) {
            this.openGovParkModal();
          }
        });
      };
      bind();

      // Дополнительно перехватываем клавишу E (и русскую У) прямо на красной метке АВТОПАРК
      window.addEventListener('keydown', (e) => {
        const el = document.activeElement;
        const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
        if (isTyping || this.parkOpen || window.VLVehicleManager?.currentVehicle) return;

        const k = (e.key || '').toLowerCase();
        if (e.code === 'KeyE' || k === 'у') {
          const p = this.getPlayer();
          if (p && p.factionId === 'gov' && isNearNativeGovParkMarker(p.x || 0, p.y || 0)) {
            e.preventDefault();
            e.stopImmediatePropagation();
            this.openGovParkModal();
          }
        }
      }, true);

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
