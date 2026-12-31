(function () {
  'use strict';

  function registerForeignCarsPack() {
    if (!window.VLVehicleManager || typeof VLVehicleManager.registerCarModel !== 'function') {
      setTimeout(registerForeignCarsPack, 60);
      return;
    }

    // Вспомогательная функция создания объёмного металлического градиента кузова с бликами
    function createBodyPaintGradient(ctx, topY, bottomY, baseHex) {
      const grad = ctx.createLinearGradient(0, topY, 0, bottomY);
      grad.addColorStop(0, baseHex);
      grad.addColorStop(0.28, baseHex);
      grad.addColorStop(0.46, 'rgba(255,255,255,0.16)');
      grad.addColorStop(0.52, baseHex);
      grad.addColorStop(0.88, baseHex);
      grad.addColorStop(1, '#05080f');
      return grad;
    }

    // Детализированное многослойное колесо: протектор, резина, вентилируемый тормозной диск, суппорт, двойные спицы, ступица
    function drawAlloyWheel(ctx, wx, wy, radius, caliperColor, styleType) {
      ctx.save();
      ctx.translate(wx, wy);

      // Внешняя тень в колёсной арке
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 0, radius + 1.2, 0, Math.PI * 2);
      ctx.fill();

      // Низкопрофильная шина
      const tireGrad = ctx.createRadialGradient(0, 0, radius - 4, 0, 0, radius);
      tireGrad.addColorStop(0, '#1e293b');
      tireGrad.addColorStop(0.65, '#0f172a');
      tireGrad.addColorStop(1, '#060911');
      ctx.fillStyle = tireGrad;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      // Тонкий блик боковины шины
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.arc(0, 0, radius - 1.6, 0, Math.PI * 2);
      ctx.stroke();

      // Обод литого диска
      const rimR = radius - 3.3;
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.arc(0, 0, rimR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = styleType === 'amg' ? '#94a3b8' : '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, rimR, 0, Math.PI * 2);
      ctx.stroke();

      // Вентилируемый тормозной диск с перфорацией
      const discR = rimR - 1.4;
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(0, 0, discR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(0, 0, discR * 0.72, 0, Math.PI * 2);
      ctx.stroke();

      // Спортивный тормозной суппорт (красный AMG или синий M-Sport)
      if (caliperColor) {
        ctx.fillStyle = caliperColor;
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.roundRect(1.8, -5.2, 4.8, 7.2, 1.8);
        ctx.fill();
        ctx.stroke();
      }

      // Многоспицевый рисунок диска (Y-образные сдвоенные спицы AMG или лучевые BMW)
      if (styleType === 'amg') {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.05;
        for (let i = 0; i < 7; i++) {
          const a = (i * Math.PI * 2) / 7;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a - 0.14) * 2.5, Math.sin(a - 0.14) * 2.5);
          ctx.lineTo(Math.cos(a - 0.24) * (rimR - 0.5), Math.sin(a - 0.24) * (rimR - 0.5));
          ctx.moveTo(Math.cos(a + 0.14) * 2.5, Math.sin(a + 0.14) * 2.5);
          ctx.lineTo(Math.cos(a + 0.24) * (rimR - 0.5), Math.sin(a + 0.24) * (rimR - 0.5));
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 1.0;
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI * 2) / 10;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 2.2, Math.sin(a) * 2.2);
          ctx.lineTo(Math.cos(a + (i % 2 === 0 ? 0.08 : -0.08)) * (rimR - 0.4), Math.sin(a + (i % 2 === 0 ? 0.08 : -0.08)) * (rimR - 0.4));
          ctx.stroke();
        }
      }

      // Центральная ступица, болты крепления и колпачок
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = styleType === 'bmw' ? '#38bdf8' : '#f8fafc';
      ctx.beginPath();
      ctx.arc(0, 0, 1.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // 1. MERCEDES-BENZ G63 AMG (W463) — 1-в-1 по фото 1 со всеми деталями
    VLVehicleManager.registerCarModel({
      id: 'mercedes_g63',
      name: 'Mercedes-Benz G63 AMG',
      category: 'civilian',
      plateType: 'white',
      govPrice: 18900000,
      defaultColor: '#0b0f17',
      width: 146,
      height: 64,
      seatRows: [2, 2],
      seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
      windowCabin: { offsetX: -14, offsetY: -32, width: 76, height: 17 },
      renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
        const isLeft = veh.dir === 'left';
        const bodyColor = veh.color || '#0b0f17';

        ctx.save();
        ctx.translate(sx, sy);
        if (isLeft) ctx.scale(-1, 1);

        // Многослойная мягкая контактная тень на асфальте
        const shadowGrad = ctx.createRadialGradient(0, 13, 12, 0, 13, 74);
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
        shadowGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.32)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(0, 13, 74, 12.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Верхняя надстройка кабины G-Class с лёгким наклоном лобового стекла
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-63, -22);
        ctx.lineTo(-61, -44.5);
        ctx.quadraticCurveTo(-60, -46.5, -57, -46.5);
        ctx.lineTo(25, -46.5);
        ctx.quadraticCurveTo(28, -46.5, 29.5, -44);
        ctx.lineTo(35, -22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Фирменный внешний водосточный желоб по периметру крыши с хромированным молдингом
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-63, -44.5);
        ctx.lineTo(29, -44.5);
        ctx.stroke();

        // Запасное колесо в фирменном кофре с хромированным ободом на пятой двери
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-70, -37, 8, 26, [4, 1, 1, 4]);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = bodyColor;
        ctx.fillRect(-68.5, -34, 4, 20);

        // Тёмная подложка салона и подголовники кресел
        ctx.fillStyle = '#0c1220';
        ctx.beginPath();
        ctx.roundRect(-56, -42.5, 84, 19, 3);
        ctx.fill();

        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(-24, -37, 5, 8, 2);
        ctx.roundRect(2, -37, 5, 8, 2);
        ctx.fill();

        // Отрисовка живого персонажа внутри прозрачного окна
        ctx.save();
        if (isLeft) ctx.scale(-1, 1);
        drawOccupantsFn(ctx, 0, 0, veh);
        ctx.restore();

        // Стеклянный слой с диагональными бликами неба и уплотнительными резинками окон
        const glassGrad = ctx.createLinearGradient(-55, -42, 25, -23);
        glassGrad.addColorStop(0, 'rgba(148, 197, 235, 0.22)');
        glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
        glassGrad.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
        ctx.fillStyle = glassGrad;
        ctx.fillRect(-56, -42.5, 84, 19);

        // Ветровики (дефлекторы) над боковыми окнами как на фото 1
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(-30, -43, 52, 2.5);

        // Вертикальные стойки дверей (B, C, D)
        ctx.fillStyle = bodyColor;
        ctx.fillRect(-33, -43.5, 4.5, 21.5);
        ctx.fillRect(-6, -43.5, 5, 21.5);
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(-33, -43.5, 4.5, 21.5);
        ctx.strokeRect(-6, -43.5, 5, 21.5);

        // Основной силовой кузов, рельефный капот и передний бампер AMG
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-64, -22.5);
        ctx.lineTo(35, -22.5);
        ctx.quadraticCurveTo(54, -21.5, 67, -19.5);
        ctx.lineTo(71, -11);
        ctx.lineTo(72, -3);
        ctx.lineTo(-66, -3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Глянцевый блик штамповки вдоль борта и капота
        ctx.fillStyle = createBodyPaintGradient(ctx, -22, -3, bodyColor);
        ctx.fillRect(-62, -21.5, 128, 18);

        // Хромированный поясной молдинг G63 AMG от заднего фонаря до переднего крыла
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-63, -18.5);
        ctx.lineTo(66, -18.5);
        ctx.stroke();

        ctx.strokeStyle = '#090d16';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-63, -17.3);
        ctx.lineTo(66, -17.3);
        ctx.stroke();

        // Внешние петли дверей (по 2 на каждую дверь), зазоры дверей и хромированные ручки
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-31, -22); ctx.lineTo(-31, -4);
        ctx.moveTo(-4, -22); ctx.lineTo(-4, -4);
        ctx.moveTo(23, -22); ctx.lineTo(23, -4);
        ctx.stroke();

        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(-30.5, -16.5, 2.8, 2);
        ctx.fillRect(-30.5, -9.5, 2.8, 2);
        ctx.fillRect(-3.5, -16.5, 2.8, 2);
        ctx.fillRect(-3.5, -9.5, 2.8, 2);

        // Дверные ручки с кнопкой
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(-25, -15.8, 6.5, 2.2, 1);
        ctx.roundRect(2, -15.8, 6.5, 2.2, 1);
        ctx.fill();

        // Жабра-шильдик "V8 BITURBO" на переднем крыле
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.roundRect(32, -16.5, 11, 3.2, 1);
        ctx.fill();
        ctx.stroke();

        // Фирменный передний поворотник-"рожок" сверху на крыле
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.roundRect(47, -24.8, 6.5, 3.4, 1.4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(48.5, -23.8, 3.5, 1.4);

        // Массивное зеркало заднего вида G-Class с LED-повторителем поворота
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.roundRect(18, -27, 10, 7, 2.8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(20, -24, 6, 1.5);

        // Силовая металлическая подножка (порог) с двойным хромом и сдвоенными боковыми выхлопными трубами AMG
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(-34, -2.5, 68, 4.4, 1.5);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-33, -1, 66, 1.5);

        // Сдвоенный боковой выхлоп AMG перед задним колесом
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.roundRect(-33, -1.8, 5, 3.6, 1.5);
        ctx.roundRect(-27.5, -1.8, 5, 3.6, 1.5);
        ctx.fill();
        ctx.stroke();

        // Передняя решётка радиатора AMG, трёхлучевая звезда Mercedes, круглая фара и светодиодная полоса ДХО
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(59, -19.5, 10.5, 11.5, 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(60, -15.5); ctx.lineTo(68.5, -15.5);
        ctx.moveTo(60, -12); ctx.lineTo(68.5, -12);
        ctx.stroke();

        // Трёхлучевая звезда Mercedes в кольце
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(65, -13.8, 3.6, 0, Math.PI * 2);
        ctx.moveTo(65, -17.3); ctx.lineTo(65, -13.8); ctx.lineTo(62.4, -11.7);
        ctx.moveTo(65, -13.8); ctx.lineTo(67.6, -11.7);
        ctx.stroke();

        // Круглая биксеноновая фара + светодиодная полоска ДХО под ней
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(50, -19, 8.5, 8.5, 2);
        ctx.fill();

        ctx.fillStyle = veh.engineOn ? '#fef9c3' : '#cbd5e1';
        ctx.beginPath();
        ctx.arc(54.2, -14.8, 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = veh.engineOn ? '#ffffff' : '#94a3b8';
        ctx.fillRect(50, -9.8, 8.5, 2);

        // Крупные сетчатые воздухозаборники бампера AMG
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(53, -6.8, 17, 5.2, 1.5);
        ctx.fill();
        ctx.stroke();

        // Свет фар строго вперёд по дороге
        if (veh.engineOn) {
          const beam = ctx.createLinearGradient(70, -12, 174, -8);
          beam.addColorStop(0, 'rgba(254, 249, 195, 0.44)');
          beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(70, -16);
          ctx.lineTo(174, -22);
          ctx.lineTo(174, 7);
          ctx.lineTo(70, -7);
          ctx.closePath();
          ctx.fill();
        }

        // Задний светодиодный фонарь G63
        ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
        ctx.beginPath();
        ctx.roundRect(-66, -15.5, 3.8, 7.5, 1);
        ctx.fill();

        // Объёмные расширители колёсных арок AMG и диски 22" с красными суппортами
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-45, 2.5, 17, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(45, 2.5, 17, Math.PI, 0);
        ctx.fill();
        ctx.stroke();

        drawAlloyWheel(ctx, -45, 2.5, 14, '#dc2626', 'amg');
        drawAlloyWheel(ctx, 45, 2.5, 14, '#dc2626', 'amg');

        ctx.restore();
      },
    });
        // 2. BMW X5 (G05 LCI) — точный мускулистый силуэт BMW X5 1-в-1
    VLVehicleManager.registerCarModel({
      id: 'bmw_x5',
      name: 'BMW X5 (G05)',
      category: 'civilian',
      plateType: 'white',
      govPrice: 12400000,
      defaultColor: '#0e131c',
      width: 154,
      height: 58,
      seatRows: [2, 2],
      seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
      windowCabin: { offsetX: -14, offsetY: -27, width: 72, height: 15 },
      renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
        const isLeft = veh.dir === 'left';
        const bodyColor = veh.color || '#0e131c';

        ctx.save();
        ctx.translate(sx, sy);
        if (isLeft) ctx.scale(-1, 1);

        // Мягкая контактная тень на асфальте
        const shadowGrad = ctx.createRadialGradient(0, 13, 14, 0, 13, 76);
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
        shadowGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.3)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(0, 13, 76, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Оригинальный клиновидный силуэт BMW X5 (G05):
        // ровная длинная крыша, наклонная задняя стойка, длинный горизонтальный капот и строгий вертикальный передок
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-70, -3);
        ctx.lineTo(-71, -15);
        ctx.quadraticCurveTo(-69, -22, -64, -25);
        ctx.lineTo(-53, -38.5);
        ctx.quadraticCurveTo(-51, -40.5, -47, -40.5);
        ctx.lineTo(6, -40.5);
        ctx.quadraticCurveTo(10, -40.5, 13, -38);
        ctx.lineTo(31, -23.5);
        ctx.lineTo(66, -21.5);
        ctx.quadraticCurveTo(72, -20.5, 73.5, -15);
        ctx.lineTo(74.5, -4);
        ctx.quadraticCurveTo(74.5, -2, 71, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Металлический блик лака на борту
        ctx.save();
        ctx.clip();
        ctx.fillStyle = createBodyPaintGradient(ctx, -40, -2, bodyColor);
        ctx.fillRect(-75, -42, 152, 42);
        ctx.restore();

        // Задний спойлер крыши и антенна "акулий плавник"
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.moveTo(-51, -40.5);
        ctx.lineTo(-58, -40.5);
        ctx.lineTo(-56, -37.5);
        ctx.lineTo(-51, -37.5);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-40, -40.5);
        ctx.lineTo(-35, -45);
        ctx.lineTo(-32, -40.5);
        ctx.closePath();
        ctx.fill();

        // Интегрированный серебристый рейлинг вдоль крыши
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-46, -41.5);
        ctx.lineTo(6, -41.5);
        ctx.stroke();

        // Тёмная подложка салона с контурами сидений
        ctx.fillStyle = '#0c1220';
        ctx.beginPath();
        ctx.moveTo(-56, -23);
        ctx.lineTo(-47, -37);
        ctx.lineTo(8, -37);
        ctx.lineTo(25, -23);
        ctx.closePath();
        ctx.fill();

        // Подголовники переднего и заднего ряда
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.roundRect(-24, -33.5, 4.5, 6, 1.5);
        ctx.roundRect(1, -33.5, 4.5, 6, 1.5);
        ctx.fill();

        // Живой персонаж внутри прозрачного окна
        ctx.save();
        if (isLeft) ctx.scale(-1, 1);
        drawOccupantsFn(ctx, 0, 0, veh);
        ctx.restore();

        // Остекление BMW X5 с хромированной окантовкой и фирменным изгибом Хофмайстера
        const bmwGlass = ctx.createLinearGradient(-54, -37, 24, -23);
        bmwGlass.addColorStop(0, 'rgba(148, 197, 235, 0.2)');
        bmwGlass.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
        bmwGlass.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
        ctx.fillStyle = bmwGlass;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-56, -23);
        ctx.lineTo(-47, -37);
        ctx.lineTo(8, -37);
        ctx.lineTo(25, -23);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Глянцевые стойки дверей (Shadow Line) и линии дверных проёмов
        ctx.fillStyle = '#090d16';
        ctx.fillRect(-11.5, -37.5, 4.5, 15);
        ctx.fillRect(-37, -37.5, 3.5, 15);

        ctx.strokeStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-10, -23); ctx.lineTo(-10, -3.5);
        ctx.moveTo(19, -23); ctx.lineTo(19, -3.5);
        ctx.stroke();

        // Чёткое ребро жёсткости (плечевая линия BMW) и нижний хромированный молдинг порога
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-64, -18.5);
        ctx.lineTo(54, -17.5);
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-29, -3.5);
        ctx.lineTo(29, -3.5);
        ctx.stroke();

        // Фирменная вертикальная хромированная "жабра" (Air Breather) за передним колесом
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(27.5, -16);
        ctx.lineTo(31, -16);
        ctx.lineTo(29.5, -6);
        ctx.lineTo(26, -6);
        ctx.closePath();
        ctx.fill();

        // Дверные ручки
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(-27, -16.2, 6.5, 2, 1);
        ctx.roundRect(-1, -16.2, 6.5, 2, 1);
        ctx.fill();

        // Боковое зеркало BMW на ножке
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(16, -26, 9.5, 5.5, 2.5);
        ctx.fill();
        ctx.stroke();

        // Плоская сине-белая эмблема BMW на кромке капота (без торчащего круга)
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(65, -20.5, 3, 1.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.ellipse(65, -20.5, 2, 0.9, 0, 0, Math.PI);
        ctx.fill();

        // Строгие вертикальные "ноздри" решётки радиатора BMW вровень с передком
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(65.5, -17.5, 8.5, 9.5, 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(68.2, -17); ctx.lineTo(68.2, -8.5);
        ctx.moveTo(71, -17); ctx.lineTo(71, -8.5);
        ctx.stroke();

        // Узкая хищная фара BMW G05 со стреловидными ДХО и синим лазерным акцентом
        ctx.fillStyle = veh.engineOn ? '#e0f2fe' : '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(47, -18.2);
        ctx.lineTo(64.5, -17);
        ctx.lineTo(64, -14);
        ctx.lineTo(46, -15.5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(54, -16.8, 4, 1.4);

        // Спортивный воздухозаборник переднего бампера M-Sport
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(57, -6.8, 16, 4.2, 1.5);
        ctx.fill();
        ctx.stroke();

        // Свет фар строго вперёд по дороге
        if (veh.engineOn) {
          const beam = ctx.createLinearGradient(74, -14, 176, -9);
          beam.addColorStop(0, 'rgba(224, 242, 254, 0.45)');
          beam.addColorStop(1, 'rgba(224, 242, 254, 0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(74, -16);
          ctx.lineTo(176, -21);
          ctx.lineTo(176, 6);
          ctx.lineTo(74, -8);
          ctx.closePath();
          ctx.fill();
        }

        // Трёхмерный задний светодиодный фонарь BMW X5 + патрубок выхлопа
        ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
        ctx.beginPath();
        ctx.roundRect(-71, -20.5, 13, 4.5, 1.5);
        ctx.fill();

        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(-70, -4.5, 6.5, 2.8, 1);
        ctx.fill();

        // Колёсные арки и фирменные многоспицевые диски BMW
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-46, 2.5, 16.5, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(46, 2.5, 16.5, Math.PI, 0);
        ctx.fill();
        ctx.stroke();

        drawAlloyWheel(ctx, -46, 2.5, 13.8, '#2563eb', 'bmw');
        drawAlloyWheel(ctx, 46, 2.5, 13.8, '#2563eb', 'bmw');

        ctx.restore();
      },
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', registerForeignCarsPack);
  } else {
    registerForeignCarsPack();
  }
})();

