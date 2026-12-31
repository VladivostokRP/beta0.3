(function () {
  'use strict';

  function registerForeignCarsPack() {
    if (!window.VLVehicleManager || typeof VLVehicleManager.registerCarModel !== 'function') {
      setTimeout(registerForeignCarsPack, 60);
      return;
    }

    function drawAlloyWheel(ctx, wx, wy, radius, caliperColor, spokeCount) {
      ctx.save();
      ctx.translate(wx, wy);

      // Шина
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      // Протектор и кант диска
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, radius - 3.2, 0, Math.PI * 2);
      ctx.stroke();

      // Тормозной диск и суппорт
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(0, 0, radius - 4.8, 0, Math.PI * 2);
      ctx.fill();

      if (caliperColor) {
        ctx.fillStyle = caliperColor;
        ctx.beginPath();
        ctx.roundRect(1.5, -4.5, 4.5, 6.5, 1.5);
        ctx.fill();
      }

      // Спицы литого диска
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.25;
      const count = spokeCount || 7;
      for (let i = 0; i < count; i++) {
        const ang = (i * Math.PI * 2) / count;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * (radius - 3.6), Math.sin(ang) * (radius - 3.6));
        ctx.stroke();
      }

      // Центральный колпачок с эмблемой
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, 0, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(0, 0, 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // 1. MERCEDES-BENZ G63 AMG (W463) — 1-в-1 по фото 1
    VLVehicleManager.registerCarModel({
      id: 'mercedes_g63',
      name: 'Mercedes-Benz G63 AMG',
      category: 'civilian',
      plateType: 'white',
      govPrice: 18900000,
      defaultColor: '#0b0f17',
      width: 142,
      height: 64,
      seatRows: [2, 2],
      seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
      windowCabin: { offsetX: -6, offsetY: -31, width: 76, height: 19 },
      renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
        const isLeft = veh.dir === 'left';
        const bodyColor = veh.color || '#0b0f17';

        ctx.save();
        ctx.translate(sx, sy);
        if (isLeft) ctx.scale(-1, 1);

        // Тень на асфальте
        ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
        ctx.beginPath();
        ctx.ellipse(0, 12, 70, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Квадратная верхняя часть кузова G-Class (крыша + стойки)
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(-62, -45, 92, 24, [5, 6, 0, 0]);
        ctx.fill();
        ctx.stroke();

        // Водосточный желоб крыши с хромированным кантом
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-63, -44);
        ctx.lineTo(31, -44);
        ctx.stroke();

        // Запасное колесо в кофре на задней двери
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(-68, -36, 7, 25, 3);
        ctx.fill();
        ctx.stroke();

        // Подложка салона перед отрисовкой сидящего персонажа
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.roundRect(-55, -41, 78, 18, 3);
        ctx.fill();

        // Персонаж внутри прозрачных стёкол
        ctx.save();
        if (isLeft) ctx.scale(-1, 1);
        drawOccupantsFn(ctx, 0, 0, veh);
        ctx.restore();

        // Полупрозрачные стёкла с бликами и стойки кузова
        ctx.fillStyle = 'rgba(148, 197, 235, 0.18)';
        ctx.fillRect(-55, -41, 78, 18);

        ctx.fillStyle = bodyColor;
        ctx.fillRect(-31, -42, 4.5, 20);
        ctx.fillRect(-5, -42, 5, 20);

        // Нижний силовой пояс кузова, капот и бампер AMG
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-63, -22);
        ctx.lineTo(32, -22);
        ctx.lineTo(66, -19);
        ctx.lineTo(70, -3);
        ctx.lineTo(-65, -3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Хромированный поясной молдинг вдоль борта
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-62, -18.5);
        ctx.lineTo(64, -18.5);
        ctx.stroke();

        // Внешние дверные петли и ручки дверей
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-29, -17, 2.5, 2);
        ctx.fillRect(-29, -10, 2.5, 2);
        ctx.fillRect(-3, -17, 2.5, 2);
        ctx.fillRect(-3, -10, 2.5, 2);
        ctx.fillRect(-24, -16, 6, 2.2);
        ctx.fillRect(2, -16, 6, 2.2);

        // Шильдик V8 BITURBO на крыле
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(34, -16.5, 9, 2.5);

        // Фирменный поворотник-"рожок" сверху на крыле
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.roundRect(45, -24.5, 6, 3.2, 1.2);
        ctx.fill();
        ctx.stroke();

        // Боковое зеркало заднего вида с повторителем поворота
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(18, -26, 9, 6.5, 2.5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(20, -23.5, 5, 1.4);

        // Металлическая подножка (порог) с двойным хромом и боковым выхлопом AMG
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-34, -2.5, 68, 4.2);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-34, -1, 68, 1.4);
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(-33, -1.5, 9, 3.5, 1.5);
        ctx.fill();

        // Решётка радиатора AMG, трёхлучевая звезда Mercedes, круглая фара и ДХО
        ctx.fillStyle = '#111827';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(58, -19, 10, 11, 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(59, -15);
        ctx.lineTo(67, -15);
        ctx.moveTo(59, -12);
        ctx.lineTo(67, -12);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(64, -13.5, 3.4, 0, Math.PI * 2);
        ctx.moveTo(64, -16.8);
        ctx.lineTo(64, -13.5);
        ctx.lineTo(61.5, -11.5);
        ctx.moveTo(64, -13.5);
        ctx.lineTo(66.5, -11.5);
        ctx.stroke();

        // Круглая биксеноновая фара + полоска LED ДХО
        ctx.fillStyle = veh.engineOn ? '#fef9c3' : '#cbd5e1';
        ctx.beginPath();
        ctx.arc(54, -14.5, 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = veh.engineOn ? '#ffffff' : '#94a3b8';
        ctx.fillRect(50, -9.5, 8, 2);

        // Воздухозаборник переднего бампера AMG
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(53, -6.5, 15, 5, 1.5);
        ctx.fill();
        ctx.stroke();

        if (veh.engineOn) {
          const beam = ctx.createLinearGradient(68, -14, 152, -6);
          beam.addColorStop(0, 'rgba(254, 249, 195, 0.42)');
          beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(68, -16);
          ctx.lineTo(152, -26);
          ctx.lineTo(152, 12);
          ctx.lineTo(68, -8);
          ctx.closePath();
          ctx.fill();
        }

        // Задний фонарь G-Class
        ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
        ctx.fillRect(-65, -15, 3.5, 7);

        // Расширители колёсных арок и диски AMG с красными суппортами
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.arc(-44, 2, 16.5, Math.PI, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(44, 2, 16.5, Math.PI, 0);
        ctx.fill();

        drawAlloyWheel(ctx, -44, 2, 13.5, '#dc2626', 8);
        drawAlloyWheel(ctx, 44, 2, 13.5, '#dc2626', 8);

        ctx.restore();
      },
    });
    // 2. BMW X5 (G05 LCI) — 1-в-1 по фото 2
    VLVehicleManager.registerCarModel({
      id: 'bmw_x5',
      name: 'BMW X5 (G05)',
      category: 'civilian',
      plateType: 'white',
      govPrice: 12400000,
      defaultColor: '#0e131c',
      width: 146,
      height: 58,
      seatRows: [2, 2],
      seatNames: ['Водитель', 'Передний пассажир', 'Задний левый', 'Задний правый'],
      windowCabin: { offsetX: -5, offsetY: -27, width: 74, height: 17 },
      renderCar(ctx, sx, sy, veh, drawOccupantsFn) {
        const isLeft = veh.dir === 'left';
        const bodyColor = veh.color || '#0e131c';

        ctx.save();
        ctx.translate(sx, sy);
        if (isLeft) ctx.scale(-1, 1);

        // Тень на асфальте
        ctx.fillStyle = 'rgba(0, 0, 0, 0.46)';
        ctx.beginPath();
        ctx.ellipse(0, 12, 72, 11.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Динамичный купол крыши BMW X5
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-58, -21);
        ctx.lineTo(-46, -40);
        ctx.lineTo(14, -40);
        ctx.lineTo(34, -22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Серебристый рейлинг и "акулий плавник"
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-43, -41.5);
        ctx.lineTo(11, -41.5);
        ctx.stroke();

        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.moveTo(-38, -40);
        ctx.lineTo(-32, -45);
        ctx.lineTo(-29, -40);
        ctx.closePath();
        ctx.fill();

        // Подложка салона + сидящий персонаж
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.moveTo(-50, -23);
        ctx.lineTo(-42, -37);
        ctx.lineTo(11, -37);
        ctx.lineTo(27, -23);
        ctx.closePath();
        ctx.fill();

        ctx.save();
        if (isLeft) ctx.scale(-1, 1);
        drawOccupantsFn(ctx, 0, 0, veh);
        ctx.restore();

        // Прозрачное остекление с хромированной окантовкой BMW
        ctx.fillStyle = 'rgba(148, 197, 235, 0.17)';
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-50, -23);
        ctx.lineTo(-42, -37);
        ctx.lineTo(11, -37);
        ctx.lineTo(27, -23);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Центральная стойка двери
        ctx.fillStyle = '#090d16';
        ctx.fillRect(-10, -37, 4.5, 15);

        // Нижний кузов X5 с длинным капотом
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-66, -18);
        ctx.lineTo(-60, -23);
        ctx.lineTo(34, -22);
        ctx.quadraticCurveTo(60, -20, 71, -12);
        ctx.lineTo(72, -2);
        ctx.lineTo(-68, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Боковая хромированная "жабра" (Air Breather) и нижний молдинг
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(27, -15);
        ctx.lineTo(31, -15);
        ctx.lineTo(29, -6);
        ctx.lineTo(25, -6);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-30, -3.5);
        ctx.lineTo(28, -3.5);
        ctx.stroke();

        // Дверные ручки
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-26, -15.5, 6.5, 2);
        ctx.fillRect(0, -15.5, 6.5, 2);

        // Зеркало BMW
        ctx.fillStyle = bodyColor;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(16, -25, 9.5, 6, 3);
        ctx.fill();
        ctx.stroke();

        // Сине-белая эмблема BMW на кромке капота
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(62, -17.5, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.moveTo(62, -17.5);
        ctx.arc(62, -17.5, 2.4, 0, Math.PI * 0.5);
        ctx.moveTo(62, -17.5);
        ctx.arc(62, -17.5, 2.4, Math.PI, Math.PI * 1.5);
        ctx.fill();

        // Двойные хромированные "ноздри" решётки радиатора BMW с вертикальными планками
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(62, -14, 9, 9.5, 2.5);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(65, -13.5);
        ctx.lineTo(65, -5);
        ctx.moveTo(68, -13.5);
        ctx.lineTo(68, -5);
        ctx.stroke();

        // Узкие лазерные фары BMW с синим акцентом
        ctx.fillStyle = veh.engineOn ? '#e0f2fe' : '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(49, -15);
        ctx.lineTo(61, -13.5);
        ctx.lineTo(60, -10.5);
        ctx.lineTo(48, -12.5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(53, -13.5, 3.5, 1.5);

        // Серебристая вставка переднего бампера X5
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(56, -4);
        ctx.lineTo(71, -4);
        ctx.stroke();

        if (veh.engineOn) {
          const beam = ctx.createLinearGradient(71, -12, 155, -5);
          beam.addColorStop(0, 'rgba(224, 242, 254, 0.44)');
          beam.addColorStop(1, 'rgba(224, 242, 254, 0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(71, -14);
          ctx.lineTo(155, -24);
          ctx.lineTo(155, 12);
          ctx.lineTo(71, -7);
          ctx.closePath();
          ctx.fill();
        }

        // Задний светодиодный фонарь BMW X5
        ctx.fillStyle = veh.engineOn ? '#ef4444' : '#991b1b';
        ctx.beginPath();
        ctx.roundRect(-67, -18, 9, 4.5, 2);
        ctx.fill();

        // Колёсные арки и многоспицевые диски BMW
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.arc(-45, 2.5, 16, Math.PI, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(45, 2.5, 16, Math.PI, 0);
        ctx.fill();

        drawAlloyWheel(ctx, -45, 2.5, 13.5, '#2563eb', 10);
        drawAlloyWheel(ctx, 45, 2.5, 13.5, '#2563eb', 10);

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
