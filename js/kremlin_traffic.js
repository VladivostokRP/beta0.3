(function () {
  'use strict';

  const VLKremlinTraffic = {
    lightPhase: 'green',
    lightTimer: 16,
    cars: [],
    walkers: [],
    initialized: false,

    init(xStart, xEnd, layout) {
      if (this.initialized) return;
      this.initialized = true;

      const roadTop = layout.topSidewalkY2;
      const roadBot = layout.botSidewalkY1;
      const laneH = (roadBot - roadTop) / 8;

      const palette = ['#0f172a', '#f1f5f9', '#475569', '#1d4ed8', '#dc2626', '#94a3b8', '#15803d', '#0b0f17'];
      const models = ['mercedes_g63', 'bmw_x5'];

      this.cars = [];
      for (let i = 0; i < 16; i++) {
        const lane = i % 8;
        const dir = lane < 4 ? 'left' : 'right';
        const laneY = roadTop + (lane + 0.5) * laneH;
        const startX = xStart + 180 + ((i * 195) % (xEnd - xStart - 340));

        this.cars.push({
          modelId: models[i % models.length],
          color: palette[i % palette.length],
          lane: lane,
          targetLane: lane,
          dir: dir,
          x: startX,
          y: laneY,
          baseSpeed: 135 + (i % 5) * 32,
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

      this.walkers = outfits.map((app, idx) => {
        const onSquare = idx < 3;
        const yPos = onSquare ? (-178 + idx * 16) : (idx % 2 === 0 ? -115 : 228);
        return {
          x: -4100 + idx * 420,
          y: yPos,
          dir: idx % 2 === 0 ? 'right' : 'left',
          speed: 34 + (idx % 3) * 8,
          walkPhase: idx * 1.4,
          appearance: app,
          minX: xStart + 90,
          maxX: xEnd - 90,
        };
      });
    },

    update(dt, xStart, xEnd, layout) {
      const step = Math.min(0.08, Math.max(0.008, dt || 0.016));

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

      this.walkers.forEach((w) => {
        w.walkPhase += step * 6.5;
        if (w.dir === 'right') {
          w.x += w.speed * step;
          if (w.x >= w.maxX) w.dir = 'left';
        } else {
          w.x -= w.speed * step;
          if (w.x <= w.minX) w.dir = 'right';
        }
      });

      const roadTop = layout.topSidewalkY2;
      const roadBot = layout.botSidewalkY1;
      const laneH = (roadBot - roadTop) / 8;
      const p = window.VLCore?.player;

      this.cars.forEach((car) => {
        if (car.emojiTimer > 0) {
          car.emojiTimer -= step;
          if (car.emojiTimer <= 0) car.emoji = '';
        }

        const isRight = car.dir === 'right';
        const sign = isRight ? 1 : -1;
        let desiredSpeed = car.baseSpeed;

        // Остановка перед стоп-линией на красный / жёлтый
        if (this.lightPhase === 'red' || this.lightPhase === 'yellow') {
          for (let i = 0; i < layout.crosswalks.length; i++) {
            const cwX = layout.crosswalks[i];
            const stopLineX = isRight ? (cwX - 75) : (cwX + 75);
            const distToStop = (stopLineX - car.x) * sign;
            if (distToStop > -10 && distToStop < 175) {
              desiredSpeed = Math.min(desiredSpeed, Math.max(0, (distToStop - 36) * 1.45));
            }
          }
        }

        // Пропускаем игрока на проезжей части
        if (p && p.y > roadTop - 10 && p.y < roadBot + 10) {
          const distToPlayer = (p.x - car.x) * sign;
          if (distToPlayer > 0 && distToPlayer < 175) {
            desiredSpeed = Math.min(desiredSpeed, Math.max(0, (distToPlayer - 58) * 1.35));
          }
        }

        // Обгон в соседнюю полосу своего направления
        const minLane = isRight ? 4 : 0;
        const maxLane = isRight ? 7 : 3;

        for (let j = 0; j < this.cars.length; j++) {
          const other = this.cars[j];
          if (other === car || other.dir !== car.dir) continue;
          if (Math.abs(other.y - car.y) < laneH * 0.72) {
            const gap = (other.x - car.x) * sign;
            if (gap > 0 && gap < 190) {
              if (car.targetLane === car.lane && desiredSpeed > 60) {
                const candidates = [car.lane - 1, car.lane + 1].filter((l) => l >= minLane && l <= maxLane);
                for (let c = 0; c < candidates.length; c++) {
                  const candLane = candidates[c];
                  const candY = roadTop + (candLane + 0.5) * laneH;
                  const laneBusy = this.cars.some(
                    (o) => o !== car && o.dir === car.dir && Math.abs(o.y - candY) < laneH * 0.7 && Math.abs(o.x - car.x) < 180
                  );
                  if (!laneBusy) {
                    car.targetLane = candLane;
                    break;
                  }
                }
              }
              desiredSpeed = Math.min(desiredSpeed, Math.max(0, (gap - 140) * 1.8));
            }
          }
        }

        const targetY = roadTop + (car.targetLane + 0.5) * laneH;
        const dy = targetY - car.y;
        if (Math.abs(dy) > 0.6) {
          car.y += Math.sign(dy) * Math.min(Math.abs(dy), 52 * step);
        } else {
          car.y = targetY;
          car.lane = car.targetLane;
        }

        car.curSpeed += (desiredSpeed - car.curSpeed) * Math.min(1, step * 5);
        car.x += sign * car.curSpeed * step;

        if (isRight && car.x > xEnd - 20) {
          car.x = xStart + 25;
          car.curSpeed = car.baseSpeed;
        } else if (!isRight && car.x < xStart + 20) {
          car.x = xEnd - 25;
          car.curSpeed = car.baseSpeed;
        }
      });
    },

    triggerHornReaction() {
      const p = window.VLCore?.player;
      if (!p) return;
      const reactions = ['😠', '❓', '💢', '😤'];
      let reacted = 0;

      this.cars.forEach((car) => {
        if (Math.hypot(car.x - p.x, car.y - p.y) < 340) {
          car.emoji = reactions[Math.floor(Math.random() * reactions.length)];
          car.emojiTimer = 2.6;
          reacted++;
        }
      });

      if (window.VLChat && reacted > 0) {
        VLChat.addMessage('* Вы подали звуковой сигнал — водители в потоке обернулись.', '#FBBF24');
      }
    },

    drawTrafficLight(ctx, baseX, baseY, facingDir) {
      const dir = facingDir === 'left' ? -1 : 1;
      const poleH = 128;
      const armW = 86;
      const topY = baseY - poleH;
      const tipX = baseX - dir * armW;
      const ledColor = this.lightPhase === 'red' ? '#ef4444' : (this.lightPhase === 'yellow' ? '#facc15' : '#22c55e');

      ctx.save();

      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(baseX, baseY + 2, 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(baseX, topY);
      ctx.lineTo(tipX, topY);
      ctx.stroke();

      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(baseX, topY + 20);
      ctx.lineTo(baseX - dir * 20, topY);
      ctx.stroke();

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

      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(tipX - 8, topY - 22, 16, 40, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ledColor;
      ctx.beginPath();
      ctx.arc(tipX, topY - 12, 4.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#090d16';
      ctx.fillRect(tipX - 6.5, topY - 4, 13, 10);
      ctx.fillStyle = ledColor;
      ctx.font = '900 7.5px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(Math.max(1, Math.ceil(this.lightTimer))).padStart(2, '0'), tipX, topY + 3.5);

      const signY = baseY - 70;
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

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(baseX - 7, baseY - 54, 14, 26, 3.5);
      ctx.fill();

      ctx.fillStyle = ledColor;
      ctx.beginPath();
      ctx.arc(baseX, baseY - 46, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1;
      ctx.fillRect(baseX - 13, baseY - 24, 26, 10);
      ctx.strokeRect(baseX - 13, baseY - 24, 26, 10);
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 6.8px Montserrat, sans-serif';
      ctx.fillText('СТОП', baseX, baseY - 16.5);

      ctx.restore();
    },

    render(ctx, toScreenX, toScreenY, viewW, layout) {
      // Светофоры строго на верхнем и нижнем тротуарах у края проезжей части
      layout.crosswalks.forEach((cwX) => {
        this.drawTrafficLight(ctx, toScreenX(cwX + 68), toScreenY(layout.topSidewalkY2 - 2), 'right');
        this.drawTrafficLight(ctx, toScreenX(cwX - 68), toScreenY(layout.botSidewalkY1 + 14), 'left');
      });

      // Фоновые пешеходы на площади и тротуарах
      if (window.VLCharacterRenderer) {
        this.walkers.forEach((w) => {
          const sx = toScreenX(w.x);
          const sy = toScreenY(w.y);
          if (sx < -60 || sx > viewW + 60) return;
          VLCharacterRenderer.drawSideProfile(ctx, w.dir, w.appearance, sx, sy, w.walkPhase, true);
        });
      }

      // Живой поток детализированных машин по 8 широким полосам
      const sorted = [...this.cars].sort((a, b) => a.y - b.y);
      sorted.forEach((car) => {
        const sx = toScreenX(car.x);
        const sy = toScreenY(car.y);
        if (sx < -160 || sx > viewW + 160) return;

        const model = window.VLVehicleManager?.models?.[car.modelId];
        if (model && typeof model.renderCar === 'function') {
          model.renderCar(ctx, sx, sy, { dir: car.dir, color: car.color, engineOn: true, occupants: [] }, () => {});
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
  };

  window.VLKremlinTraffic = VLKremlinTraffic;
})();
