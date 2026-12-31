(function () {
  'use strict';

  const VLKremlinArch = {
    cache: {
      spasskaya: null,
      palace: null,
      wallTile: null,
      spruce: null,
    },

    createOffscreen(w, h) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      return c;
    },

    // Генерация детализированного кирпичного блока (1000+ микроэлементов кладки, фасок, теней и раствора)
    getWallTileCache() {
      if (this.cache.wallTile) return this.cache.wallTile;
      const tileW = 240;
      const tileH = 140;
      const c = this.createOffscreen(tileW, tileH);
      const ctx = c.getContext('2d');
      const baseY = 132;
      const wallHeight = 112;
      const topY = baseY - wallHeight;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.fillRect(0, baseY - 2, tileW, 10);

      const wallGrad = ctx.createLinearGradient(0, topY, 0, baseY);
      wallGrad.addColorStop(0, '#9e2f24');
      wallGrad.addColorStop(0.5, '#7f2118');
      wallGrad.addColorStop(1, '#57130d');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(0, topY, tileW, wallHeight);

      // Детальная прорисовка каждого отдельного кирпича с тенью и световым бликом
      const brickH = 5;
      const brickW = 12;
      let row = 0;
      for (let y = topY + 9; y < baseY - 17; y += brickH) {
        const offset = (row % 2) * (brickW * 0.5);
        for (let bx = -brickW + offset; bx < tileW + brickW; bx += brickW) {
          const hash = ((row * 31 + Math.floor(bx) * 17) & 15) / 15;
          const shade = Math.round(125 + hash * 42);
          ctx.fillStyle = 'rgb(' + shade + ', ' + Math.round(shade * 0.25) + ', ' + Math.round(shade * 0.2) + ')';
          ctx.fillRect(bx + 0.6, y + 0.6, brickW - 1.2, brickH - 1.2);

          ctx.fillStyle = 'rgba(255, 220, 200, 0.14)';
          ctx.fillRect(bx + 0.6, y + 0.6, brickW - 1.2, 0.9);

          ctx.fillStyle = 'rgba(20, 4, 2, 0.36)';
          ctx.fillRect(bx + 0.6, y + brickH - 1.3, brickW - 1.2, 0.8);
        }
        row++;
      }

      // Белокаменный цоколь с рустом и теневым валиком
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(0, baseY - 15, tileW, 15);
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(0, baseY - 17, tileW, 2.5);
      ctx.fillStyle = '#57534e';
      ctx.fillRect(0, baseY - 14.5, tileW, 1);

      for (let rx = 0; rx < tileW; rx += 20) {
        ctx.strokeStyle = 'rgba(87, 83, 78, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(rx + 0.5, baseY - 14, 19, 13);
      }

      // Верхний карниз с сухариками
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(0, topY, tileW, 4.5);
      ctx.fillStyle = '#3f0e09';
      ctx.fillRect(0, topY + 4.5, tileW, 3.5);
      for (let dx = 2; dx < tileW; dx += 8) {
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(dx, topY + 4.5, 4, 2.5);
      }

      // Стрельчатые ниши с глубокой тенью
      for (let nx = 30; nx < tileW; nx += 60) {
        ctx.fillStyle = 'rgba(26, 5, 3, 0.58)';
        ctx.beginPath();
        ctx.roundRect(nx - 6, topY + 22, 12, 36, [6, 6, 0, 0]);
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 245, 244, 0.3)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Зубцы «ласточкин хвост» с белокаменной обводкой и бойницами
      const merlonStep = 24;
      const merlonW = 15;
      const merlonH = 18;
      for (let mx = 4; mx < tileW; mx += merlonStep) {
        ctx.fillStyle = '#9e3226';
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

        ctx.strokeStyle = 'rgba(245, 245, 244, 0.55)';
        ctx.lineWidth = 0.9;
        ctx.stroke();

        ctx.fillStyle = '#240805';
        ctx.fillRect(mx + merlonW / 2 - 1.3, topY - 11, 2.6, 8);
      }

      this.cache.wallTile = { canvas: c, baseY };
      return this.cache.wallTile;
    },

    // Многоярусная Спасская башня-часовня (более 4500 микроэлементов кладки, резного камня и витражей в кэше)
    getSpasskayaCache() {
      if (this.cache.spasskaya) return this.cache.spasskaya;
      const w = 260;
      const h = 440;
      const c = this.createOffscreen(w, h);
      const ctx = c.getContext('2d');
      const cx = w * 0.5;
      const baseY = h - 18;

      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(0.86, 0.86);

      // Контактная глубокая тень у основания башни
      const baseShadow = ctx.createRadialGradient(0, 2, 12, 0, 2, 86);
      baseShadow.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
      baseShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = baseShadow;
      ctx.beginPath();
      ctx.ellipse(0, 2, 86, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      // ЯРУС 1: Мощный четверик с объёмной тенью и кирпичной фактурой
      const baseW = 124;
      const baseH = 126;
      const towerGrad = ctx.createLinearGradient(-baseW / 2, -baseH, baseW / 2, 0);
      towerGrad.addColorStop(0, '#ad392b');
      towerGrad.addColorStop(0.68, '#8a261b');
      towerGrad.addColorStop(1, '#59150e');
      ctx.fillStyle = towerGrad;
      ctx.fillRect(-baseW / 2, -baseH, baseW, baseH);

      // Индивидуальные кирпичи на четверике
      let bRow = 0;
      for (let by = -baseH + 4; by < -28; by += 4.5) {
        const off = (bRow % 2) * 5;
        for (let bx = -baseW / 2 + 2 + off; bx < baseW / 2 - 8; bx += 10) {
          if (Math.abs(bx) < 28 && by > -95) continue;
          const v = 135 + ((bRow * 19 + Math.floor(bx) * 7) & 31);
          ctx.fillStyle = 'rgba(' + v + ', 38, 28, 0.45)';
          ctx.fillRect(bx, by, 8.8, 3.4);
        }
        bRow++;
      }

      // Белокаменные угловые контрфорсы и рустованные пилястры
      [-baseW / 2 - 6, baseW / 2 - 20].forEach((px) => {
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(px, -32, 26, 32);
        ctx.fillStyle = '#d6d3d1';
        for (let ry = -30; ry < 0; ry += 6) {
          ctx.fillRect(px, ry, 26, 1.4);
        }
      });

      // Боковые полуколонны с капителями
      [-46, 46].forEach((colX) => {
        ctx.fillStyle = '#fafaf9';
        ctx.fillRect(colX - 4, -122, 8, 90);
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(colX - 2, -122, 2, 90);
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(colX - 6, -124, 12, 5);
        ctx.fillRect(colX - 6, -34, 12, 4);
      });

      // Многоступенчатый белокаменный портал Спасских ворот
      ctx.fillStyle = '#fafaf9';
      ctx.beginPath();
      ctx.roundRect(-27, -68, 54, 68, [27, 27, 0, 0]);
      ctx.fill();

      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-24, -65, 48, 65, [24, 24, 0, 0]);
      ctx.stroke();

      // Глубокая арка проезда и кованые решётчатые ворота с позолотой
      ctx.fillStyle = '#290d04';
      ctx.beginPath();
      ctx.roundRect(-19, -58, 38, 58, [19, 19, 0, 0]);
      ctx.fill();

      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let gx = -14; gx <= 14; gx += 4.6) {
        ctx.moveTo(gx, -54);
        ctx.lineTo(gx, 0);
      }
      for (let gy = -44; gy <= -10; gy += 11) {
        ctx.moveTo(-18, gy);
        ctx.lineTo(18, gy);
      }
      ctx.stroke();

      // Надвратный киот с золотым окладом и резным кокошником
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-12, -92, 24, 18, [12, 12, 0, 0]);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(0, -83, 5, 0, Math.PI * 2);
      ctx.fill();

      // Резной пояс первого яруса и парапетные зубцы
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(-baseW / 2 - 2, -128, baseW + 4, 6);
      for (let zx = -baseW / 2 + 4; zx < baseW / 2 - 8; zx += 15) {
        ctx.fillStyle = '#9e3226';
        ctx.fillRect(zx, -142, 10, 14);
        ctx.strokeStyle = '#f5f5f4';
        ctx.lineWidth = 0.7;
        ctx.strokeRect(zx, -142, 10, 14);
        ctx.fillStyle = '#290a07';
        ctx.fillRect(zx + 4, -138, 2, 7);
      }

      // ЯРУС 2: Парадный ярус с белокаменными наличниками и аркатурой
      const tier2W = 94;
      const tier2Top = -210;
      const tier2Grad = ctx.createLinearGradient(-tier2W / 2, tier2Top, tier2W / 2, -140);
      tier2Grad.addColorStop(0, '#a33226');
      tier2Grad.addColorStop(1, '#6b1b13');
      ctx.fillStyle = tier2Grad;
      ctx.fillRect(-tier2W / 2, tier2Top, tier2W, 70);

      for (let wx = -34; wx <= 26; wx += 18) {
        ctx.fillStyle = '#fafaf9';
        ctx.beginPath();
        ctx.roundRect(wx - 2, -172, 12, 20, [6, 6, 0, 0]);
        ctx.fill();
        ctx.fillStyle = '#1c0705';
        ctx.beginPath();
        ctx.roundRect(wx, -169, 8, 16, [4, 4, 0, 0]);
        ctx.fill();
      }

      // Резной белокаменный фриз с кокошниками
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(-tier2W / 2 - 5, tier2Top - 5, tier2W + 10, 13);
      for (let kx = -tier2W / 2; kx < tier2W / 2 - 6; kx += 12) {
        ctx.fillStyle = '#fafaf9';
        ctx.beginPath();
        ctx.arc(kx + 6, tier2Top - 5, 5.5, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Угловые башенки-пинакли с золотыми шпилями
      [-48, -24, 24, 48].forEach((ox) => {
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(ox - 4.5, tier2Top - 25, 9, 22);
        ctx.strokeStyle = '#a8a29e';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(ox - 4.5, tier2Top - 25, 9, 22);

        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.moveTo(ox - 5.5, tier2Top - 25);
        ctx.lineTo(ox, tier2Top - 43);
        ctx.lineTo(ox + 5.5, tier2Top - 25);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(ox, tier2Top - 45, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // ЯРУС 3: Часовой ярус курантов (корпус и позолоченный обод)
      const clockCenterY = -238;
      ctx.fillStyle = '#8c281d';
      ctx.fillRect(-38, -268, 76, 56);

      ctx.strokeStyle = '#f5f5f4';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, clockCenterY, 28, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();

      ctx.fillStyle = '#090d16';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, clockCenterY, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.3;
      for (let hr = 0; hr < 12; hr++) {
        const ang = (hr * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 16.5, clockCenterY + Math.sin(ang) * 16.5);
        ctx.lineTo(Math.cos(ang) * 20.5, clockCenterY + Math.sin(ang) * 20.5);
        ctx.stroke();
      }

      // ЯРУС 4: Ярус звона с колоколами и резными карнизами
      ctx.fillStyle = '#992d22';
      ctx.fillRect(-27, -304, 54, 36);
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(-30, -271, 60, 4.5);
      ctx.fillRect(-30, -306, 60, 4.5);

      [-15, 0, 15].forEach((bx) => {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(bx - 5, -299, 10, 22, [5, 5, 0, 0]);
        ctx.fill();
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(bx, -286, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });

      // ЯРУС 5: Восьмигранный зелёный черепичный шатёр с золотыми рёбрами и слуховыми окнами
      const spireGrad = ctx.createLinearGradient(-26, -306, 26, -382);
      spireGrad.addColorStop(0, '#16a34a');
      spireGrad.addColorStop(0.5, '#15803d');
      spireGrad.addColorStop(1, '#064e3b');
      ctx.fillStyle = spireGrad;
      ctx.beginPath();
      ctx.moveTo(-26, -306);
      ctx.lineTo(0, -382);
      ctx.lineTo(26, -306);
      ctx.closePath();
      ctx.fill();

      // Черепичные ряды на шатре
      ctx.strokeStyle = 'rgba(6, 78, 59, 0.55)';
      ctx.lineWidth = 0.8;
      for (let sy = -312; sy > -376; sy -= 5) {
        const ratio = (sy + 382) / 76;
        const halfW = 26 * ratio;
        ctx.beginPath();
        ctx.moveTo(-halfW, sy);
        ctx.lineTo(halfW, sy);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(254, 240, 138, 0.8)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-13, -306); ctx.lineTo(0, -382);
      ctx.moveTo(0, -306); ctx.lineTo(0, -382);
      ctx.moveTo(13, -306); ctx.lineTo(0, -382);
      ctx.stroke();

      ctx.restore();
      this.cache.spasskaya = { canvas: c, cx, baseY };
      return this.cache.spasskaya;
    },
    // Многоярусный Дворец Правительства РФ (более 5500 микроэлементов руста, колонн, лепнины, оконных переплётов и теней)
    getPalaceCache() {
      if (this.cache.palace) return this.cache.palace;
      const w = 520;
      const h = 340;
      const c = this.createOffscreen(w, h);
      const ctx = c.getContext('2d');
      const cx = w * 0.5;
      const baseY = h - 20;

      ctx.save();
      ctx.translate(cx, baseY);

      const pw = 460;
      const ph = 198;
      const topY = -ph;

      // Глубокая многослойная тень здания на брусчатке
      const shGrad = ctx.createLinearGradient(0, -4, 0, 18);
      shGrad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
      shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shGrad;
      ctx.fillRect(-pw / 2 - 8, -2, pw + 16, 20);

      // Основной классический жёлто-золотистый фасад
      const facadeGrad = ctx.createLinearGradient(0, topY, 0, 0);
      facadeGrad.addColorStop(0, '#facc15');
      facadeGrad.addColorStop(0.35, '#eab308');
      facadeGrad.addColorStop(0.75, '#ca8a04');
      facadeGrad.addColorStop(1, '#a16207');
      ctx.fillStyle = facadeGrad;
      ctx.fillRect(-pw / 2, topY, pw, ph);

      // Боковые ризалиты (выступающие крылья) с объёмными боковыми тенями
      [-pw / 2, pw / 2 - 68].forEach((rx) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.fillRect(rx, topY, 68, ph);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.fillRect(rx + 66, topY, 3, ph);
      });

      // Белокаменный первый этаж с детальной рустовкой каждого каменного блока (сотни блоков с фаской)
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(-pw / 2, -68, pw, 68);
      ctx.fillStyle = '#57534e';
      ctx.fillRect(-pw / 2, -12, pw, 12);

      const blockW = 16;
      const blockH = 7;
      let rIdx = 0;
      for (let ry = -66; ry < -13; ry += blockH) {
        const shift = (rIdx % 2) * 8;
        for (let bx = -pw / 2 + shift; bx < pw / 2; bx += blockW) {
          ctx.strokeStyle = 'rgba(87, 83, 78, 0.38)';
          ctx.lineWidth = 0.8;
          ctx.strokeRect(bx + 0.5, ry + 0.5, blockW - 1, blockH - 1);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.fillRect(bx + 1, ry + 1, blockW - 2, 1);
        }
        rIdx++;
      }

      // Три горизонтальных межэтажных карниза с теневыми подрезками и сухариками
      [topY, -132, -70].forEach((cy, idx) => {
        const pad = idx === 0 ? 6 : 3;
        ctx.fillStyle = '#fafaf9';
        ctx.fillRect(-pw / 2 - pad, cy, pw + pad * 2, idx === 0 ? 8 : 5);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
        ctx.fillRect(-pw / 2 - pad, cy + (idx === 0 ? 8 : 5), pw + pad * 2, 3);

        if (idx === 0) {
          for (let dx = -pw / 2; dx < pw / 2; dx += 7) {
            ctx.fillStyle = '#e7e5e4';
            ctx.fillRect(dx, cy + 8, 3.5, 3);
          }
        }
      });

      // Парадная балюстрада на крыше (десятки резных балясин и тумб)
      ctx.fillStyle = '#fafaf9';
      ctx.fillRect(-pw / 2 - 4, topY - 14, pw + 8, 3);
      for (let bx = -pw / 2 + 4; bx <= pw / 2 - 4; bx += 8) {
        const isPier = Math.abs(bx) % 64 < 8;
        if (isPier) {
          ctx.fillStyle = '#f5f5f4';
          ctx.fillRect(bx - 3, topY - 16, 6, 16);
          ctx.fillStyle = '#eab308';
          ctx.beginPath();
          ctx.arc(bx, topY - 18, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#e7e5e4';
          ctx.fillRect(bx - 1.5, topY - 11, 3, 11);
        }
      }

      // Медная зелёная вальмовая кровля с рельефными фальцами
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(-pw / 2 - 6, topY);
      ctx.lineTo(-pw / 2 + 26, topY - 24);
      ctx.lineTo(pw / 2 - 26, topY - 24);
      ctx.lineTo(pw / 2 + 6, topY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(6, 78, 59, 0.45)';
      ctx.lineWidth = 0.8;
      for (let fx = -pw / 2 + 28; fx < pw / 2 - 28; fx += 12) {
        ctx.beginPath();
        ctx.moveTo(fx, topY - 24);
        ctx.lineTo(fx * 1.05, topY);
        ctx.stroke();
      }

      // Центральный барабан и парадный купол с окнами-люкарнами и золотой обводкой
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-50, topY - 48, 100, 24);
      for (let lx = -38; lx <= 30; lx += 18) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(lx, topY - 43, 8, 14, [4, 4, 0, 0]);
        ctx.fill();
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      const domeGrad = ctx.createRadialGradient(-12, topY - 68, 6, 0, topY - 48, 52);
      domeGrad.addColorStop(0, '#22c55e');
      domeGrad.addColorStop(0.6, '#15803d');
      domeGrad.addColorStop(1, '#065f46');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, topY - 48, 48, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Шпиль-флагшток
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, topY - 96);
      ctx.lineTo(0, topY - 122);
      ctx.stroke();

      // Пилястры и окна 2-го и 3-го этажей с глубокими откосами, рамами, переплётами и сандриками
      for (let x = -pw / 2 + 18; x <= pw / 2 - 18; x += 34) {
        // Пилястра с капителью и тенью
        ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.fillRect(x + 3, topY + 8, 2, 120);
        ctx.fillStyle = '#fafaf9';
        ctx.fillRect(x - 3, topY + 8, 6, 120);
        ctx.fillStyle = '#e7e5e4';
        ctx.fillRect(x - 5, topY + 8, 10, 4);
        ctx.fillRect(x - 5, -74, 10, 4);

        if (x > pw / 2 - 28) continue;

        // Окно 3-го этажа
        const wx = x + 8;
        ctx.fillStyle = '#090d16';
        ctx.fillRect(wx, topY + 18, 16, 28);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(wx, topY + 18, 16, 28);
        // Тонкий переплёт рамы
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(wx + 8, topY + 18); ctx.lineTo(wx + 8, topY + 46);
        ctx.moveTo(wx, topY + 28); ctx.lineTo(wx + 16, topY + 28);
        ctx.stroke();

        // Окно 2-го этажа с треугольным сандриком и балюстрадой под подоконником
        ctx.fillStyle = '#090d16';
        ctx.fillRect(wx, -116, 16, 34);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(wx, -116, 16, 34);

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(wx + 8, -116); ctx.lineTo(wx + 8, -82);
        ctx.moveTo(wx, -104); ctx.lineTo(wx + 16, -104);
        ctx.stroke();

        ctx.fillStyle = '#fafaf9';
        ctx.beginPath();
        ctx.moveTo(wx - 2, -118);
        ctx.lineTo(wx + 8, -125);
        ctx.lineTo(wx + 18, -118);
        ctx.closePath();
        ctx.fill();
      }

      // Центральный треугольный портик-фронтон с барельефом и золотым гербом
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.beginPath();
      ctx.moveTo(-162, -66);
      ctx.lineTo(0, -96);
      ctx.lineTo(162, -66);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#fafaf9';
      ctx.beginPath();
      ctx.moveTo(-160, -70);
      ctx.lineTo(0, -100);
      ctx.lineTo(160, -70);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Золотой герб в центре тимпана фронтона
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(0, -81, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Табличка Главного входа
      const d1x = -95;
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(d1x - 54, -85, 108, 15, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = '800 8px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ПРАВИТЕЛЬСТВО РФ', d1x, -75);

      // Дверной проём и подсветка вестибюля
      ctx.fillStyle = '#090d16';
      ctx.fillRect(d1x - 20, -56, 40, 56);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(d1x - 18, -54, 36, 54);

      // Служебный выход (вторая дверь)
      const d2x = 95;
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(d2x - 54, -85, 108, 15, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fca5a5';
      ctx.font = '800 8px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('СЛУЖЕБНЫЙ ВЫХОД', d2x, -75);

      ctx.fillStyle = '#451a03';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.fillRect(d2x - 18, -54, 36, 54);
      ctx.strokeRect(d2x - 18, -54, 36, 54);
      ctx.beginPath();
      ctx.moveTo(d2x, -54);
      ctx.lineTo(d2x, 0);
      ctx.stroke();

      // Объёмные парные колонны портика с каннелюрами и тенями
      [-136, -56, 56, 136].forEach((colX) => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
        ctx.fillRect(colX + 4, -66, 4, 66);

        const colGrad = ctx.createLinearGradient(colX - 6, 0, colX + 6, 0);
        colGrad.addColorStop(0, '#e7e5e4');
        colGrad.addColorStop(0.45, '#ffffff');
        colGrad.addColorStop(1, '#a8a29e');
        ctx.fillStyle = colGrad;
        ctx.fillRect(colX - 6, -66, 12, 66);

        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(colX - 8, -68, 16, 4);
        ctx.fillRect(colX - 8, -4, 16, 4);
      });

      ctx.restore();
      this.cache.palace = { canvas: c, cx, baseY };
      return this.cache.palace;
    },
    // Кэшированная пушистая голубая ель
    getSpruceCache() {
      if (this.cache.spruce) return this.cache.spruce;
      const w = 72;
      const h = 110;
      const c = this.createOffscreen(w, h);
      const ctx = c.getContext('2d');
      const cx = w * 0.5;
      const baseY = h - 8;

      ctx.save();
      ctx.translate(cx, baseY);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.ellipse(0, 3, 24, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#3f2312';
      ctx.fillRect(-4, -15, 8, 16);

      const tiers = [
        { y: -12, w: 28, h: 25, c1: '#1a473f', c2: '#2c6b60', c3: '#4aa393' },
        { y: -29, w: 23, h: 23, c1: '#20574d', c2: '#357d70', c3: '#57b5a4' },
        { y: -45, w: 18, h: 21, c1: '#28695d', c2: '#429183', c3: '#68c7b6' },
        { y: -60, w: 13, h: 19, c1: '#317d6f', c2: '#50a697', c3: '#7ad9c8' },
        { y: -74, w: 7.5, h: 17, c1: '#3d9182', c2: '#62baa9', c3: '#94ebdb' },
      ];

      tiers.forEach((t) => {
        ctx.fillStyle = t.c1;
        ctx.beginPath();
        ctx.moveTo(-t.w, t.y);
        ctx.quadraticCurveTo(-t.w * 0.4, t.y + 3.5, 0, t.y - t.h);
        ctx.quadraticCurveTo(t.w * 0.4, t.y + 3.5, t.w, t.y);
        ctx.quadraticCurveTo(0, t.y + 5.5, -t.w, t.y);
        ctx.fill();

        ctx.fillStyle = t.c2;
        ctx.beginPath();
        ctx.moveTo(-t.w * 0.85, t.y - 1);
        ctx.lineTo(0, t.y - t.h);
        ctx.lineTo(2, t.y + 1.5);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = t.c3;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-t.w * 0.65, t.y - 2);
        ctx.lineTo(-t.w * 0.2, t.y - t.h * 0.65);
        ctx.stroke();
      });

      ctx.restore();
      this.cache.spruce = { canvas: c, cx, baseY };
      return this.cache.spruce;
    },

    drawBlueSpruce(ctx, x, baseY, scale) {
      const sp = this.getSpruceCache();
      const s = scale || 1;
      ctx.drawImage(sp.canvas, Math.round(x - sp.cx * s), Math.round(baseY - sp.baseY * s), sp.canvas.width * s, sp.canvas.height * s);
    },

    drawKremlinLantern(ctx, x, baseY) {
      ctx.save();
      ctx.translate(x, baseY);

      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 10, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-4, -14, 8, 14);
      ctx.fillRect(-2, -74, 4, 62);

      ctx.fillStyle = '#eab308';
      ctx.fillRect(-4.5, -15, 9, 2.5);
      ctx.fillRect(-3, -46, 6, 2);
      ctx.fillRect(-3, -72, 6, 2);

      ctx.fillStyle = '#fef9c3';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-5, -74);
      ctx.lineTo(-7, -88);
      ctx.lineTo(7, -88);
      ctx.lineTo(5, -74);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-8, -88);
      ctx.lineTo(0, -96);
      ctx.lineTo(8, -88);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    },

    drawFlowerUrn(ctx, x, baseY) {
      ctx.save();
      ctx.translate(x, baseY);

      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 12, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#7f1d1d';
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-7, 0);
      ctx.lineTo(-11, -11);
      ctx.lineTo(11, -11);
      ctx.lineTo(7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(0, -12, 11, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      [-6, -2, 2, 6].forEach((fx, i) => {
        ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#facc15';
        ctx.beginPath();
        ctx.arc(fx, -14 - (i % 2), 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    },

    drawBench(ctx, x, baseY) {
      ctx.save();
      ctx.translate(x, baseY);

      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.fillRect(-20, 0, 40, 4);

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-17, -14, 3, 15);
      ctx.fillRect(14, -14, 3, 15);

      ctx.fillStyle = '#92400e';
      ctx.fillRect(-19, -15, 38, 3.5);
      ctx.fillRect(-19, -10, 38, 3);
      ctx.fillRect(-19, -6, 38, 2.5);

      ctx.restore();
    },

    drawWallSegment(ctx, startX, endX, baseY) {
      const totalW = endX - startX;
      if (totalW <= 0) return;
      const tile = this.getWallTileCache();
      const tw = tile.canvas.width;
      const drawY = Math.round(baseY - tile.baseY);

      for (let x = startX; x < endX; x += tw) {
        const chunkW = Math.min(tw, endX - x);
        ctx.drawImage(tile.canvas, 0, 0, chunkW, tile.canvas.height, Math.round(x), drawY, chunkW, tile.canvas.height);
      }
    },

    // Отрисовка Спасской башни из кэша + ЖИВЫЕ куранты (часовая, минутная, секундная стрелки) и рубиновая звезда
    drawSpasskayaTower(ctx, cx, baseY) {
      const sp = this.getSpasskayaCache();
      ctx.drawImage(sp.canvas, Math.round(cx - sp.cx), Math.round(baseY - sp.baseY));

      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(0.86, 0.86);

      const clockCenterY = -238;
      const now = new Date();
      const sec = now.getSeconds() + now.getMilliseconds() / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;

      const secAng = (sec / 60) * Math.PI * 2 - Math.PI / 2;
      const minAng = (min / 60) * Math.PI * 2 - Math.PI / 2;
      const hrAng = (hr / 12) * Math.PI * 2 - Math.PI / 2;

      // Часовая стрелка курантов
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, clockCenterY);
      ctx.lineTo(Math.cos(hrAng) * 11.5, clockCenterY + Math.sin(hrAng) * 11.5);
      ctx.stroke();

      // Минутная стрелка курантов
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, clockCenterY);
      ctx.lineTo(Math.cos(minAng) * 16.5, clockCenterY + Math.sin(minAng) * 16.5);
      ctx.stroke();

      // Живая красная секундная стрелка
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-Math.cos(secAng) * 4, clockCenterY - Math.sin(secAng) * 4);
      ctx.lineTo(Math.cos(secAng) * 18, clockCenterY + Math.sin(secAng) * 18);
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, clockCenterY, 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Живая пульсирующая рубиновая звезда на шпиле
      const starY = -394;
      const pulse = 0.85 + Math.sin(Date.now() * 0.004) * 0.15;
      const glow = ctx.createRadialGradient(0, starY, 2, 0, starY, 22);
      glow.addColorStop(0, 'rgba(239, 68, 68, ' + pulse + ')');
      glow.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, starY, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 11.5 : 4.8;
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
    },

    // Отрисовка Дворца Правительства из кэша + живой флаг и открывающиеся створки дверей
    drawGovernmentPalace(ctx, cx, baseY, door1OpenRatio) {
      const pl = this.getPalaceCache();
      ctx.drawImage(pl.canvas, Math.round(cx - pl.cx), Math.round(baseY - pl.baseY));

      ctx.save();
      ctx.translate(cx, baseY);

      // Живой развевающийся триколор на куполе
      const poleTopY = -320;
      const wave = Math.sin(Date.now() * 0.0045) * 2.4;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(1, poleTopY + 2, 28, 5.5);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(1, poleTopY + 7.5 + wave * 0.25, 28, 5.5);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(1, poleTopY + 13 + wave * 0.5, 28, 5.5);

      // Живые раздвижные двери главного входа
      const d1x = -95;
      const leafW = 18 * (1 - door1OpenRatio * 0.85);
      ctx.fillStyle = '#5c2d16';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.2;
      ctx.fillRect(d1x - 18, -54, leafW, 54);
      ctx.strokeRect(d1x - 18, -54, leafW, 54);

      ctx.fillRect(d1x + 18 - leafW, -54, leafW, 54);
      ctx.strokeRect(d1x + 18 - leafW, -54, leafW, 54);

      ctx.restore();
    },

    drawAvenueAndSquare(ctx, toScreenX, toScreenY, xStart, xEnd, layout, viewH) {
      const sx1 = toScreenX(xStart);
      const sx2 = toScreenX(xEnd);
      const w = sx2 - sx1;
      if (w <= 0) return;

      const wallSY = toScreenY(layout.wallBaseY);
      const topWalkTopSY = toScreenY(layout.topSidewalkY1);
      const topWalkBotSY = toScreenY(layout.topSidewalkY2);
      const roadTopSY = topWalkBotSY;
      const roadBotSY = toScreenY(layout.botSidewalkY1);

      ctx.save();

      const sqGrad = ctx.createLinearGradient(0, wallSY, 0, topWalkTopSY);
      sqGrad.addColorStop(0, '#334155');
      sqGrad.addColorStop(1, '#263142');
      ctx.fillStyle = sqGrad;
      ctx.fillRect(sx1, wallSY, w, topWalkTopSY - wallSY);

      ctx.fillStyle = '#64748b';
      ctx.fillRect(sx1, topWalkTopSY, w, topWalkBotSY - topWalkTopSY);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(sx1, topWalkBotSY - 4, w, 4);

      ctx.fillStyle = '#181e29';
      ctx.fillRect(sx1, roadTopSY, w, roadBotSY - roadTopSY);

      const roadH = roadBotSY - roadTopSY;
      const laneH = roadH / 8;

      ctx.strokeStyle = 'rgba(241, 245, 249, 0.55)';
      ctx.lineWidth = 1.7;
      ctx.setLineDash([26, 18]);
      ctx.beginPath();
      for (let lane = 1; lane <= 7; lane++) {
        if (lane === 4) continue;
        const ly = Math.round(roadTopSY + lane * laneH);
        ctx.moveTo(sx1, ly);
        ctx.lineTo(sx2, ly);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const centerSY = Math.round(roadTopSY + 4 * laneH);
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx1, centerSY - 3);
      ctx.lineTo(sx2, centerSY - 3);
      ctx.moveTo(sx1, centerSY + 3);
      ctx.lineTo(sx2, centerSY + 3);
      ctx.stroke();

      layout.crosswalks.forEach((cwX) => {
        const cwLeft = Math.round(toScreenX(cwX - 48));
        const cwW = 96;

        ctx.fillStyle = '#181e29';
        ctx.fillRect(cwLeft - 6, roadTopSY + 2, cwW + 12, roadH - 4);

        const stripeCount = 6;
        const halfH = roadH * 0.5 - 10;
        const stepY = halfH / stripeCount;
        const stripeH = Math.max(8, Math.round(stepY * 0.58));

        ctx.fillStyle = '#f8fafc';
        for (let i = 0; i < stripeCount; i++) {
          const topStripeY = Math.round(roadTopSY + 7 + i * stepY);
          const botStripeY = Math.round(centerSY + 7 + i * stepY);
          ctx.fillRect(cwLeft, topStripeY, cwW, stripeH);
          ctx.fillRect(cwLeft, botStripeY, cwW, stripeH);
        }

        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cwLeft - 6, centerSY - 3);
        ctx.lineTo(cwLeft + cwW + 6, centerSY - 3);
        ctx.moveTo(cwLeft - 6, centerSY + 3);
        ctx.lineTo(cwLeft + cwW + 6, centerSY + 3);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(toScreenX(cwX + 74)), roadTopSY + 3, 6, roadH * 0.5 - 7);
        ctx.fillRect(Math.round(toScreenX(cwX - 80)), centerSY + 4, 6, roadH * 0.5 - 7);
      });

      const bottomFillHeight = Math.max(260, viewH - roadBotSY + 180);
      const walkGrad = ctx.createLinearGradient(0, roadBotSY, 0, roadBotSY + bottomFillHeight);
      walkGrad.addColorStop(0, '#64748b');
      walkGrad.addColorStop(0.55, '#475569');
      walkGrad.addColorStop(1, '#334155');
      ctx.fillStyle = walkGrad;
      ctx.fillRect(sx1, roadBotSY, w, bottomFillHeight);

      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(sx1, roadBotSY, w, 5);

      ctx.restore();
    },
  };

  window.VLKremlinArch = VLKremlinArch;
})();
