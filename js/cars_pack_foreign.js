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
    // 2. BMW X5 (G05 LCI) — обтекаемый кроссовер с плавными кривыми Безье и полной детализацией по фото 2
    VLVehicleManager.registerCarModel({
      id: 'bmw_x5',
      name: 'BMW X5 (G05)',
      category: 'civilian',
      plateType: 'white',
      govPrice: 12400000,
      defaultColor: '#0e131c',
      width: 152,
      height: 56,
      seatRows: [2, 2],
      seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
      windowCabin: { offsetX: -12, offsetY: -26, width: 68, height: 15 },
      renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
        const isLeft = veh.dir === 'left';
        const bodyColor = veh.color || '#0e131c';

        ctx.save();
        ctx.translate(sx, sy);
        if (isLeft) ctx.scale(-1, 1);

        // Многослойная мягкая контактная тень
        const shadowGrad = ctx.createRadialGradient(0, 13, 14, 0, 13, 76);
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.6)');
        shadowGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.3)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(0, 13, 76, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Сглаженный, аэродинамичный кузов BMW X5 (плавная крыша, покатый капот и скруглённые бамперы)
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-69, -3);
        ctx.bezierCurveTo(-73, -9, -71, -16, -67, -21);
        ctx.bezierCurveTo(-63, -29, -56, -35, -49, -38);
        ctx.bezierCurveTo(-34, -41.5, -8, -41.5, 11, -37.5);
        ctx.bezierCurveTo(23, -34, 30, -25.5, 39, -22.5);
        ctx.bezierCurveTo(55, -21.5, 67, -18, 73, -10.5);
        ctx.bezierCurveTo(75.5, -6.5, 75, -3.5, 72.5, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Металлический блик штамповки борта
        ctx.save();
        ctx.clip();
        ctx.fillStyle = createBodyPaintGradient(ctx, -40, -2, bodyColor);
        ctx.fillRect(-75, -42, 152, 42);
        ctx.restore();

        // Задний спойлер M-Sport и антенна "акулий плавник"
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.moveTo(-55, -37.5);
        ctx.quadraticCurveTo(-64, -38, -67, -35);
        ctx.lineTo(-53, -34.5);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-36, -39.5);
        ctx.quadraticCurveTo(-31, -44.5, -27.5, -39.5);
        ctx.closePath();
        ctx.fill();

        // Интегрированный серебристый рейлинг на крыше
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.45;
        ctx.beginPath();
        ctx.moveTo(-45, -39.8);
        ctx.bezierCurveTo(-28, -41.8, -8, -41.5, 9, -38.8);
        ctx.stroke();

        // Внутренняя подложка салона с контурами сидений
        ctx.fillStyle = '#0c1220';
        ctx.beginPath();
        ctx.moveTo(-54, -22);
        ctx.bezierCurveTo(-50, -31, -45, -34.5, -39, -35.5);
        ctx.bezierCurveTo(-22, -37.5, -3, -37.5, 9, -34);
        ctx.bezierCurveTo(19, -29.5, 25, -25, 29, -22);
        ctx.closePath();
        ctx.fill();

        // Подголовники кожаных сидений
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.roundRect(-24, -33, 4.5, 6, 2);
        ctx.roundRect(1, -33, 4.5, 6, 2);
        ctx.fill();

        // Живой персонаж внутри прозрачного окна
        ctx.save();
        if (isLeft) ctx.scale(-1, 1);
        drawOccupantsFn(ctx, 0, 0, veh);
        ctx.restore();

        // Округлый контур боковых окон BMW с хромированной окантовкой и изгибом Хофмайстера
        const bmwGlass = ctx.createLinearGradient(-52, -36, 26, -22);
        bmwGlass.addColorStop(0, 'rgba(148, 197, 235, 0.2)');
        bmwGlass.addColorStop(0.5, 'rgba(255, 255, 255, 0.13)');
        bmwGlass.addColorStop(1, 'rgba(148, 197, 235, 0.08)');
        ctx.fillStyle = bmwGlass;
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-54, -22);
        ctx.bezierCurveTo(-50, -31, -45, -34.5, -39, -35.5);
        ctx.bezierCurveTo(-22, -37.5, -3, -37.5, 9, -34);
        ctx.bezierCurveTo(19, -29.5, 25, -25, 29, -22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Глянцевые стойки дверей (Shadow Line) и зазоры дверей
        ctx.fillStyle = '#090d16';
        ctx.fillRect(-10.5, -36.5, 4.5, 14.5);
        ctx.fillRect(-35.5, -35.5, 3.5, 13.5);

        ctx.strokeStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(-9, -22); ctx.quadraticCurveTo(-11, -12, -9, -3.5);
        ctx.moveTo(19, -22); ctx.quadraticCurveTo(21, -12, 18, -3.5);
        ctx.stroke();

        // Фирменная плечевая линия BMW вдоль дверных ручек и нижний хромированный молдинг порога
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-62, -17.5);
        ctx.bezierCurveTo(-25, -17.8, 18, -17, 48, -15.5);
        ctx.stroke();

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-30, -3.5);
        ctx.lineTo(29, -3.5);
        ctx.stroke();

        // Фирменная хромированная боковая "жабра" (Air Breather) на переднем крыле
        ctx.fillStyle = '#f1f5f9';
        ctx.beginPath();
        ctx.moveTo(27.5, -15.5);
        ctx.lineTo(31.5, -15.5);
        ctx.lineTo(29.5, -5.8);
        ctx.lineTo(25.5, -5.8);
        ctx.closePath();
        ctx.fill();

        // Рельефные дверные ручки
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(-27, -15.6, 6.8, 2, 1);
        ctx.roundRect(-1, -15.6, 6.8, 2, 1);
        ctx.fill();

        // Аэродинамическое зеркало BMW на ножке с повторителем поворота
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(16, -22);
        ctx.lineTo(18, -25.5);
        ctx.quadraticCurveTo(23, -26.5, 26, -24.5);
        ctx.quadraticCurveTo(26.5, -21, 22, -20.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Сине-белая эмблема BMW на носу капота
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(62.5, -16.5, 3.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.moveTo(62.5, -16.5);
        ctx.arc(62.5, -16.5, 2.4, 0, Math.PI * 0.5);
        ctx.moveTo(62.5, -16.5);
        ctx.arc(62.5, -16.5, 2.4, Math.PI, Math.PI * 1.5);
        ctx.fill();

        // Объёмные скруглённые "ноздри" решётки радиатора BMW с хромированной рамкой и вертикальными планками
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(63.5, -13.5);
        ctx.bezierCurveTo(68, -14, 72.5, -12.5, 73.5, -9);
        ctx.bezierCurveTo(73.5, -6, 69, -5.2, 64.5, -5.5);
        ctx.bezierCurveTo(62.5, -8.5, 62.5, -11.5, 63.5, -13.5);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(66.5, -13.2); ctx.lineTo(67, -5.8);
        ctx.moveTo(69.5, -12.8); ctx.lineTo(70, -6);
        ctx.stroke();

        // Узкие раскосые фары BMW LCI со стреловидными ДХО и синим лазерным акцентом
        ctx.fillStyle = veh.engineOn ? '#e0f2fe' : '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(46, -15.8);
        ctx.quadraticCurveTo(55, -14.8, 62.5, -13);
        ctx.lineTo(61.5, -10.4);
        ctx.quadraticCurveTo(53, -11.6, 45, -13.2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(53.5, -13.6, 4, 1.5);

        // Серебристая окантовка бокового воздухозаборника бампера X5
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(57, -3.5);
        ctx.quadraticCurveTo(66, -3.5, 72.5, -4.5);
        ctx.stroke();

        // Свет фар строго вперёд по дороге
        if (veh.engineOn) {
          const beam = ctx.createLinearGradient(73, -11, 176, -7);
          beam.addColorStop(0, 'rgba(224, 242, 254, 0.45)');
          beam.addColorStop(1, 'rgba(224, 242, 254, 0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(73, -13);
          ctx.lineTo(176, -19);
          ctx.lineTo(176, 6);
          ctx.lineTo(73, -6);
          ctx.closePath();
          ctx.fill();
        }

        // Трёхмерный задний фонарь BMW X5 + диффузор и патрубок выхлопа
        ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
        ctx.beginPath();
        ctx.moveTo(-70, -18.5);
        ctx.quadraticCurveTo(-63, -19.8, -56, -18);
        ctx.lineTo(-57.5, -14.5);
        ctx.quadraticCurveTo(-64, -15, -70.5, -15.5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(-69, -4.5, 6.5, 2.8, 1);
        ctx.fill();

        // Округлые расширители колёсных арок и диски BMW 21"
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
