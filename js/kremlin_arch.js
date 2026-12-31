(function () {
  'use strict';

  const VLKremlinArch = {
    drawBlueSpruce(ctx, x, baseY, scale) {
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
    },

    drawWallSegment(ctx, startX, endX, baseY, wallHeight) {
      const w = endX - startX;
      if (w <= 0) return;
      const topY = baseY - wallHeight;

      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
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
    },

    drawSpasskayaTower(ctx, cx, baseY) {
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
    },

    drawGovernmentPalace(ctx, cx, baseY, door1OpenRatio) {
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
    },

    drawAvenueAndSquare(ctx, toScreenX, toScreenY, xStart, xEnd, layout) {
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

      // Парадная асфальто-гранитная площадь перед Кремлём
      const sqGrad = ctx.createLinearGradient(0, wallSY, 0, topWalkTopSY);
      sqGrad.addColorStop(0, '#334155');
      sqGrad.addColorStop(1, '#263142');
      ctx.fillStyle = sqGrad;
      ctx.fillRect(sx1, wallSY, w, topWalkTopSY - wallSY);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let wy = layout.wallBaseY + 26; wy < layout.topSidewalkY1; wy += 26) {
        const sy = toScreenY(wy);
        ctx.moveTo(sx1, sy);
        ctx.lineTo(sx2, sy);
      }
      ctx.stroke();

      // Верхний и нижний тротуары с бордюрами
      ctx.fillStyle = '#64748b';
      ctx.fillRect(sx1, topWalkTopSY, w, topWalkBotSY - topWalkTopSY);
      ctx.fillRect(sx1, roadBotSY, w, botWalkBotSY - roadBotSY);

      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(sx1, topWalkBotSY - 4, w, 4);
      ctx.fillRect(sx1, roadBotSY, w, 4);

      // Широкая 8-полосная главная дорога (4+4)
      ctx.fillStyle = '#181e29';
      ctx.fillRect(sx1, roadTopSY, w, roadBotSY - roadTopSY);

      const roadH = roadBotSY - roadTopSY;
      const laneH = roadH / 8;

      ctx.strokeStyle = 'rgba(241, 245, 249, 0.52)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([22, 18]);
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
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(sx1, centerSY - 2.5);
      ctx.lineTo(sx2, centerSY - 2.5);
      ctx.moveTo(sx1, centerSY + 2.5);
      ctx.lineTo(sx2, centerSY + 2.5);
      ctx.stroke();

      layout.crosswalks.forEach((cwX) => {
        const cwLeft = toScreenX(cwX - 42);
        const cwW = 84;

        ctx.fillStyle = 'rgba(248, 250, 252, 0.82)';
        for (let sy = roadTopSY + 6; sy < roadBotSY - 8; sy += 16) {
          ctx.fillRect(cwLeft, sy, cwW, 8);
        }

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(toScreenX(cwX + 66), roadTopSY + 2, 5, roadH * 0.5 - 4);
        ctx.fillRect(toScreenX(cwX - 71), centerSY + 3, 5, roadH * 0.5 - 5);
      });

      ctx.restore();
    },
  };

  window.VLKremlinArch = VLKremlinArch;
})();
