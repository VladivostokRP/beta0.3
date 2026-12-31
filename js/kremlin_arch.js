(function () {
  'use strict';

  const VLKremlinArch = {
    drawBlueSpruce(ctx, x, baseY, scale) {
      ctx.save();
      ctx.translate(x, baseY);
      ctx.scale(scale, scale);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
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
    },

    drawKremlinLantern(ctx, x, baseY) {
      ctx.save();
      ctx.translate(x, baseY);

      ctx.fillStyle = 'rgba(0,0,0,0.35)';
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

      const glow = ctx.createRadialGradient(0, -81, 2, 0, -81, 28);
      glow.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
      glow.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -81, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    },

    drawFlowerUrn(ctx, x, baseY) {
      ctx.save();
      ctx.translate(x, baseY);

      ctx.fillStyle = 'rgba(0,0,0,0.3)';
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

      ctx.fillStyle = 'rgba(0,0,0,0.3)';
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

    drawWallSegment(ctx, startX, endX, baseY, wallHeight) {
      const w = endX - startX;
      if (w <= 0) return;
      const topY = baseY - wallHeight;

      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
      ctx.fillRect(startX, baseY - 2, w, 14);

      const wallGrad = ctx.createLinearGradient(0, topY, 0, baseY);
      wallGrad.addColorStop(0, '#a63629');
      wallGrad.addColorStop(0.5, '#8c281d');
      wallGrad.addColorStop(1, '#631911');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(startX, topY, w, wallHeight);

      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(startX, baseY - 14, w, 14);
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(startX, baseY - 16, w, 3);

      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(startX, topY, w, 4.5);
      ctx.fillStyle = '#45110b';
      ctx.fillRect(startX, topY + 4.5, w, 3.5);

      ctx.strokeStyle = 'rgba(38, 8, 5, 0.32)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      let rowIdx = 0;
      for (let y = topY + 12; y < baseY - 17; y += 8) {
        ctx.moveTo(startX, y);
        ctx.lineTo(endX, y);
        const offset = (rowIdx % 2) * 10;
        for (let bx = startX + offset; bx < endX; bx += 20) {
          ctx.moveTo(bx, y);
          ctx.lineTo(bx, y + 8);
        }
        rowIdx++;
      }
      ctx.stroke();

      for (let nx = startX + 36; nx < endX - 36; nx += 72) {
        ctx.fillStyle = 'rgba(30, 6, 4, 0.45)';
        ctx.beginPath();
        ctx.roundRect(nx - 6, topY + 24, 12, 34, [6, 6, 0, 0]);
        ctx.fill();
        ctx.strokeStyle = 'rgba(231, 229, 228, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      const merlonStep = 24;
      const merlonW = 15;
      const merlonH = 18;
      for (let mx = startX + 4; mx + merlonW < endX - 2; mx += merlonStep) {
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

        ctx.strokeStyle = 'rgba(245, 245, 244, 0.5)';
        ctx.lineWidth = 0.9;
        ctx.stroke();

        ctx.fillStyle = '#290a07';
        ctx.fillRect(mx + merlonW / 2 - 1.2, topY - 11, 2.4, 8);
      }

      ctx.restore();
    },

    drawSpasskayaTower(ctx, cx, baseY) {
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(0.84, 0.84);

      const baseW = 118;
      const baseH = 122;
      const towerGrad = ctx.createLinearGradient(-baseW / 2, -baseH, baseW / 2, 0);
      towerGrad.addColorStop(0, '#a63629');
      towerGrad.addColorStop(0.75, '#8c281d');
      towerGrad.addColorStop(1, '#631911');
      ctx.fillStyle = towerGrad;
      ctx.fillRect(-baseW / 2, -baseH, baseW, baseH);

      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(-baseW / 2 - 5, -28, 24, 28);
      ctx.fillRect(baseW / 2 - 19, -28, 24, 28);
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(-baseW / 2, -126, baseW, 6);

      ctx.fillStyle = '#fafaf9';
      ctx.beginPath();
      ctx.roundRect(-24, -64, 48, 64, [24, 24, 0, 0]);
      ctx.fill();

      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.roundRect(-18, -56, 36, 56, [18, 18, 0, 0]);
      ctx.fill();

      ctx.strokeStyle = '#ca8a04';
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
        ctx.fillRect(zx, -140, 10, 14);
        ctx.fillStyle = '#290a07';
        ctx.fillRect(zx + 4, -136, 2, 7);
      }

      const tier2W = 92;
      const tier2Top = -208;
      ctx.fillStyle = '#962c21';
      ctx.fillRect(-tier2W / 2, tier2Top, tier2W, 70);

      for (let wx = -32; wx <= 24; wx += 18) {
        ctx.fillStyle = '#1c0705';
        ctx.beginPath();
        ctx.roundRect(wx, -166, 8, 15, [4, 4, 0, 0]);
        ctx.fill();
        ctx.strokeStyle = '#f5f5f4';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(-tier2W / 2 - 4, tier2Top - 4, tier2W + 8, 12);

      [-46, -22, 22, 46].forEach((ox) => {
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(ox - 4, tier2Top - 22, 8, 20);
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.moveTo(ox - 5, tier2Top - 22);
        ctx.lineTo(ox, tier2Top - 38);
        ctx.lineTo(ox + 5, tier2Top - 22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(ox, tier2Top - 40, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      const clockCenterY = -236;
      ctx.fillStyle = '#8c281d';
      ctx.fillRect(-36, -266, 72, 56);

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
      ctx.fillRect(-26, -300, 52, 34);
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(-28, -269, 56, 4);
      ctx.fillRect(-28, -302, 56, 4);

      [-14, 0, 14].forEach((bx) => {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(bx - 4.5, -295, 9, 20, [4.5, 4.5, 0, 0]);
        ctx.fill();
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(bx, -284, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      const spireGrad = ctx.createLinearGradient(-24, -302, 24, -374);
      spireGrad.addColorStop(0, '#16a34a');
      spireGrad.addColorStop(0.5, '#15803d');
      spireGrad.addColorStop(1, '#065f46');
      ctx.fillStyle = spireGrad;
      ctx.beginPath();
      ctx.moveTo(-25, -302);
      ctx.lineTo(0, -376);
      ctx.lineTo(25, -302);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(254, 240, 138, 0.75)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-12, -302); ctx.lineTo(0, -376);
      ctx.moveTo(0, -302); ctx.lineTo(0, -376);
      ctx.moveTo(12, -302); ctx.lineTo(0, -376);
      ctx.stroke();

      const starY = -388;
      const glow = ctx.createRadialGradient(0, starY, 2, 0, starY, 22);
      glow.addColorStop(0, 'rgba(239, 68, 68, 0.9)');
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
    },

    drawGovernmentPalace(ctx, cx, baseY, door1OpenRatio) {
      ctx.save();
      ctx.translate(cx, baseY);

      const w = 450;
      const h = 192;
      const topY = -h;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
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

      ctx.strokeStyle = 'rgba(120, 113, 108, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let ry = -60; ry < -12; ry += 9) {
        ctx.moveTo(-w / 2, ry);
        ctx.lineTo(w / 2, ry);
      }
      ctx.stroke();

      ctx.fillStyle = '#fafaf9';
      ctx.fillRect(-w / 2 - 4, topY, w + 8, 8);
      ctx.fillRect(-w / 2 - 2, -128, w + 4, 5);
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
      ctx.fillRect(-46, topY - 44, 92, 22);
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(0, topY - 44, 46, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const poleTopY = topY - 114;
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, topY - 88);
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
        ctx.fillRect(x - 3, topY + 8, 6, 118);

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + 8, topY + 18, 16, 26);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x + 8, topY + 18, 16, 26);

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + 8, -114, 16, 32);
        ctx.strokeRect(x + 8, -114, 16, 32);
        ctx.fillStyle = '#fafaf9';
        ctx.beginPath();
        ctx.moveTo(x + 6, -116);
        ctx.lineTo(x + 16, -123);
        ctx.lineTo(x + 26, -116);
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
      ctx.arc(0, -78, 8, 0, Math.PI * 2);
      ctx.fill();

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

      // 1. Парадная площадь перед Кремлём
      const sqGrad = ctx.createLinearGradient(0, wallSY, 0, topWalkTopSY);
      sqGrad.addColorStop(0, '#334155');
      sqGrad.addColorStop(1, '#263142');
      ctx.fillStyle = sqGrad;
      ctx.fillRect(sx1, wallSY, w, topWalkTopSY - wallSY);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let wy = layout.wallBaseY + 22; wy < layout.topSidewalkY1; wy += 22) {
        const sy = toScreenY(wy);
        ctx.moveTo(sx1, sy);
        ctx.lineTo(sx2, sy);
      }
      ctx.stroke();

      // 2. Верхний тротуар с гранитным бордюром
      ctx.fillStyle = '#64748b';
      ctx.fillRect(sx1, topWalkTopSY, w, topWalkBotSY - topWalkTopSY);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(sx1, topWalkBotSY - 4, w, 4);

      // 3. Широкая 8-полосная главная дорога (4 полосы влево + 4 полосы вправо)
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

      // Двойная сплошная разделительная линия по центру
      const centerSY = Math.round(roadTopSY + 4 * laneH);
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx1, centerSY - 3);
      ctx.lineTo(sx2, centerSY - 3);
      ctx.moveTo(sx1, centerSY + 3);
      ctx.lineTo(sx2, centerSY + 3);
      ctx.stroke();

      // 4. Ровные, симметричные пешеходные переходы ("зебры") с чистой подложкой асфальта
      layout.crosswalks.forEach((cwX) => {
        const cwLeft = Math.round(toScreenX(cwX - 48));
        const cwW = 96;

        // Чистая асфальтовая подложка перехода (закрывает пунктирную разметку полос под зеброй!)
        ctx.fillStyle = '#181e29';
        ctx.fillRect(cwLeft - 6, roadTopSY + 2, cwW + 12, roadH - 4);

        // Ровные белые прямоугольные полосы зебры (верхняя половина и нижняя половина симметрично)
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

        // Двойная сплошная проходит ровно посередине зебры
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cwLeft - 6, centerSY - 3);
        ctx.lineTo(cwLeft + cwW + 6, centerSY - 3);
        ctx.moveTo(cwLeft - 6, centerSY + 3);
        ctx.lineTo(cwLeft + cwW + 6, centerSY + 3);
        ctx.stroke();

        // Ровные стоп-линии перед зеброй
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(toScreenX(cwX + 74)), roadTopSY + 3, 6, roadH * 0.5 - 7);
        ctx.fillRect(Math.round(toScreenX(cwX - 80)), centerSY + 4, 6, roadH * 0.5 - 7);
      });

      // 5. Широкий нижний тротуар на месте старой дороги
      const bottomFillHeight = Math.max(260, viewH - roadBotSY + 180);
      const walkGrad = ctx.createLinearGradient(0, roadBotSY, 0, roadBotSY + bottomFillHeight);
      walkGrad.addColorStop(0, '#64748b');
      walkGrad.addColorStop(0.55, '#475569');
      walkGrad.addColorStop(1, '#334155');
      ctx.fillStyle = walkGrad;
      ctx.fillRect(sx1, roadBotSY, w, bottomFillHeight);

      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(sx1, roadBotSY, w, 5);

      ctx.strokeStyle = 'rgba(203, 213, 225, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let py = roadBotSY + 26; py < roadBotSY + bottomFillHeight; py += 26) {
        ctx.moveTo(sx1, py);
        ctx.lineTo(sx2, py);
      }
      ctx.stroke();

      ctx.restore();
    },
  };

  window.VLKremlinArch = VLKremlinArch;
})();
