(function () {
  'use strict';

  const VLKremlinTraffic = {
    lightPhase: 'green',
    lightTimer: 16,
    cars: [],
    walkers: [],
    initialized: false,
    busBound: false,
    bounds: { xStart: -4510, xEnd: -1392 },
    layoutRef: null,

    init(xStart, xEnd, layout) {
      this.bounds = { xStart, xEnd };
      this.layoutRef = layout;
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
          baseSpeed: 145 + (i % 5) * 32,
          curSpeed: 150,
          reactType: '',
          reactTimer: 0,
        });
      }

      const outfits = [
        { skin: '#f1c29b', hair: '#1e293b', coat: '#1e3a8a', pants: '#0f172a', hat: null },
        { skin: '#f5d0b5', hair: '#78350f', coat: '#991b1b', pants: '#1e293b', hat: '#1e293b' },
        { skin: '#e6b89c', hair: '#090d16', coat: '#334155', pants: '#111827', hat: null },
        { skin: '#f1c29b', hair: '#ca8a04', coat: '#065f46', pants: '#1f2937', hat: '#475569' },
        { skin: '#e0ac8b', hair: '#292524', coat: '#4338ca', pants: '#090d16', hat: null },
        { skin: '#f5d0b5', hair: '#57534e', coat: '#b45309', pants: '#1e293b', hat: '#0f172a' },
        { skin: '#f1c29b', hair: '#0f172a', coat: '#0f766e', pants: '#1e293b', hat: null },
        { skin: '#e6b89c', hair: '#92400e', coat: '#be123c', pants: '#0f172a', hat: '#334155' },
        { skin: '#f5d0b5', hair: '#1e293b', coat: '#4f46e5', pants: '#111827', hat: null },
        { skin: '#f1c29b', hair: '#3f3f46', coat: '#15803d', pants: '#0f172a', hat: '#1e293b' },
      ];

      this.walkers = outfits.map((app, idx) => {
        const zone = idx % 3;
        const yPos = zone === 0 ? (-184 + (idx % 3) * 14) : (zone === 1 ? -112 : 345);
        return {
          x: xStart + 260 + idx * 265,
          y: yPos,
          dir: idx % 2 === 0 ? 'right' : 'left',
          speed: 38 + (idx % 4) * 7,
          walkPhase: idx * 1.3,
          appearance: app,
          minX: xStart + 90,
          maxX: xEnd - 90,
        };
      });

      this.bindFrameTicker();
    },

    // Синхронизация строго с главным игровым кадром requestAnimationFrame (нулевые микрофризы)
    bindFrameTicker() {
      if (this.busBound) return;
      const attach = () => {
        if (!window.VLBus) {
          setTimeout(attach, 40);
          return;
        }
        if (this.busBound) return;
        this.busBound = true;
        VLBus.on('render:frame', ({ dt }) => {
          if (!this.layoutRef) return;
          const p = window.VLCharacters?.player || window.VLCore?.player;
          if (!p || p.x < this.bounds.xStart - 600 || p.x > this.bounds.xEnd + 600) return;
          const step = Math.min(0.05, Math.max(0.001, dt || 0.016));
          this.stepSimulation(step, this.bounds.xStart, this.bounds.xEnd, this.layoutRef);
        });
      };
      attach();
    },

    // Проверка коллизий с движущимися/стоящими машинами трафика, пешеходами и светофорами
    checkTrafficCollision(nx, ny, radius) {
      if (!this.initialized || !this.layoutRef) return false;
      const r = Number.isFinite(radius) ? radius : 11;

      // 1. Машины 8-полосного трафика
      for (let i = 0; i < this.cars.length; i++) {
        const car = this.cars[i];
        if (Math.abs(nx - car.x) < 64 + r && Math.abs(ny - car.y) < 17 + r * 0.6) {
          return true;
        }
      }

      // 2. Пешеходы-прохожие
      for (let i = 0; i < this.walkers.length; i++) {
        const w = this.walkers[i];
        if (Math.hypot(nx - w.x, ny - w.y) < 12 + r) {
          return true;
        }
      }

      // 3. Опоры светофоров
      const cws = this.layoutRef.crosswalks || [];
      for (let i = 0; i < cws.length; i++) {
        const cwX = cws[i];
        const l1x = cwX + 76;
        const l1y = this.layoutRef.topSidewalkY2 - 3;
        const l2x = cwX - 82;
        const l2y = this.layoutRef.botSidewalkY1 + 16;
        if (Math.hypot(nx - l1x, ny - l1y) < 7 + r) return true;
        if (Math.hypot(nx - l2x, ny - l2y) < 7 + r) return true;
      }

      return false;
    },

    stepSimulation(step, xStart, xEnd, layout) {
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

      const p = window.VLCharacters?.player || window.VLCore?.player;

      this.walkers.forEach((w) => {
        w.walkPhase += step * 7.5;
        const dirSign = w.dir === 'right' ? 1 : -1;
        const nextX = w.x + dirSign * w.speed * step;

        // Пешеход аккуратно останавливается, если впереди стоит игрок
        if (p && Math.hypot(nextX - p.x, w.y - p.y) < 24) {
          return;
        }

        w.x = nextX;
        if (w.dir === 'right' && w.x >= w.maxX) w.dir = 'left';
        else if (w.dir === 'left' && w.x <= w.minX) w.dir = 'right';
      });

      const roadTop = layout.topSidewalkY2;
      const roadBot = layout.botSidewalkY1;
      const laneH = (roadBot - roadTop) / 8;

      this.cars.forEach((car) => {
        if (car.reactTimer > 0) {
          car.reactTimer -= step;
          if (car.reactTimer <= 0) car.reactType = '';
        }

        const isRight = car.dir === 'right';
        const sign = isRight ? 1 : -1;
        let desiredSpeed = car.baseSpeed;

        if (this.lightPhase === 'red' || this.lightPhase === 'yellow') {
          for (let i = 0; i < layout.crosswalks.length; i++) {
            const cwX = layout.crosswalks[i];
            const stopLineX = isRight ? (cwX - 80) : (cwX + 80);
            const distToStop = (stopLineX - car.x) * sign;
            if (distToStop > -10 && distToStop < 190) {
              desiredSpeed = Math.min(desiredSpeed, Math.max(0, (distToStop - 40) * 1.45));
            }
          }
        }

        if (p && Math.abs(p.y - car.y) < 34) {
          const distToPlayer = (p.x - car.x) * sign;
          if (distToPlayer > 0 && distToPlayer < 195) {
            desiredSpeed = Math.min(desiredSpeed, Math.max(0, (distToPlayer - 72) * 1.4));
          }
        }

        const minLane = isRight ? 4 : 0;
        const maxLane = isRight ? 7 : 3;

        for (let j = 0; j < this.cars.length; j++) {
          const other = this.cars[j];
          if (other === car || other.dir !== car.dir) continue;
          if (Math.abs(other.y - car.y) < laneH * 0.72) {
            const gap = (other.x - car.x) * sign;
            if (gap > 0 && gap < 200) {
              if (car.targetLane === car.lane && desiredSpeed > 60) {
                const candidates = [car.lane - 1, car.lane + 1].filter((l) => l >= minLane && l <= maxLane);
                for (let c = 0; c < candidates.length; c++) {
                  const candLane = candidates[c];
                  const candY = roadTop + (candLane + 0.5) * laneH;
                  const laneBusy = this.cars.some(
                    (o) => o !== car && o.dir === car.dir && Math.abs(o.y - candY) < laneH * 0.7 && Math.abs(o.x - car.x) < 190
                  );
                  if (!laneBusy) {
                    car.targetLane = candLane;
                    break;
                  }
                }
              }
              desiredSpeed = Math.min(desiredSpeed, Math.max(0, (gap - 145) * 1.8));
            }
          }
        }

        const targetY = roadTop + (car.targetLane + 0.5) * laneH;
        const dy = targetY - car.y;
        if (Math.abs(dy) > 0.6) {
          car.y += Math.sign(dy) * Math.min(Math.abs(dy), 58 * step);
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
      const p = window.VLCharacters?.player || window.VLCore?.player;
      if (!p) return;
      const types = ['alert', 'question'];
      let reacted = 0;

      this.cars.forEach((car) => {
        if (Math.hypot(car.x - p.x, car.y - p.y) < 360) {
          car.reactType = types[reacted % types.length];
          car.reactTimer = 2.6;
          reacted++;
        }
      });

      if (window.VLChat && reacted > 0) {
        VLChat.addMessage('* Вы подали звуковой сигнал — водители в потоке обернулись.', '#FBBF24');
      }
    },

    drawPedestrian(ctx, sx, sy, w) {
      const app = w.appearance;
      const swing = Math.sin(w.walkPhase) * 5;
      const bob = Math.abs(Math.cos(w.walkPhase)) * 1.8;
      const dirSign = w.dir === 'right' ? 1 : -1;

      ctx.save();
      ctx.translate(sx, sy);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 10, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = app.pants;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-2, -16 - bob);
      ctx.lineTo(-2 + swing, -1);
      ctx.moveTo(2, -16 - bob);
      ctx.lineTo(2 - swing, -1);
      ctx.stroke();

      ctx.fillStyle = app.coat;
      ctx.beginPath();
      ctx.roundRect(-6.5, -34 - bob, 13, 19, 4);
      ctx.fill();

      ctx.strokeStyle = app.coat;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, -31 - bob);
      ctx.lineTo(-swing * 0.85, -19 - bob);
      ctx.stroke();

      ctx.fillStyle = app.skin;
      ctx.beginPath();
      ctx.arc(dirSign * 1, -40 - bob, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = app.hat || app.hair;
      ctx.beginPath();
      ctx.arc(dirSign * 0.5, -41.5 - bob, 5.7, Math.PI, 0);
      ctx.fill();

      ctx.restore();
    },

    drawTrafficLight(ctx, baseX, baseY, facingDir) {
      const dir = facingDir === 'left' ? -1 : 1;
      const poleH = 132;
      const armW = 90;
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

      ctx.strokeStyle = ledColor;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY - 12);
      ctx.lineTo(baseX, topY);
      ctx.lineTo(tipX, topY);
      ctx.stroke();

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
      layout.crosswalks.forEach((cwX) => {
        this.drawTrafficLight(ctx, toScreenX(cwX + 76), toScreenY(layout.topSidewalkY2 - 3), 'right');
        this.drawTrafficLight(ctx, toScreenX(cwX - 82), toScreenY(layout.botSidewalkY1 + 16), 'left');
      });

      this.walkers.forEach((w) => {
        const sx = toScreenX(w.x);
        const sy = toScreenY(w.y);
        if (sx < -60 || sx > viewW + 60) return;
        this.drawPedestrian(ctx, sx, sy, w);
      });

      const sorted = [...this.cars].sort((a, b) => a.y - b.y);
      sorted.forEach((car) => {
        const sx = toScreenX(car.x);
        const sy = toScreenY(car.y);
        if (sx < -160 || sx > viewW + 160) return;

        const model = window.VLVehicleManager?.models?.[car.modelId];
        if (model && typeof model.renderCar === 'function') {
          model.renderCar(ctx, sx, sy, { dir: car.dir, color: car.color, engineOn: true, occupants: [] }, () => {});
        } else {
          ctx.save();
          ctx.translate(sx, sy);
          if (car.dir === 'left') ctx.scale(-1, 1);
          ctx.fillStyle = car.color;
          ctx.beginPath();
          ctx.roundRect(-64, -36, 128, 34, 8);
          ctx.fill();
          ctx.fillStyle = '#090d16';
          ctx.beginPath();
          ctx.arc(-40, 2, 13, 0, Math.PI * 2);
          ctx.arc(40, 2, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (car.reactType) {
          ctx.save();
          ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
          ctx.strokeStyle = car.reactType === 'alert' ? '#ef4444' : '#facc15';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(sx, sy - 58, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = car.reactType === 'alert' ? '#fca5a5' : '#fef08a';
          ctx.font = '900 13px Montserrat, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(car.reactType === 'alert' ? '!' : '?', sx, sy - 53.5);
          ctx.restore();
        }
      });
    },
  };

  window.VLKremlinTraffic = VLKremlinTraffic;
})();
