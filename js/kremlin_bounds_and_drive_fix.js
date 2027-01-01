(function () {
  'use strict';

  const VLKremlinBoundsAndDriveFix = {
    districts: [],

    registerDistrict(cfg) {
      if (!cfg || !Number.isFinite(cfg.xStart) || !Number.isFinite(cfg.xEnd)) return;
      const idx = this.districts.findIndex((d) => d.id && d.id === cfg.id);
      const entry = {
        id: cfg.id || 'district_' + this.districts.length,
        name: cfg.name || 'Район',
        xStart: Math.min(cfg.xStart, cfg.xEnd),
        xEnd: Math.max(cfg.xStart, cfg.xEnd),
        walkMinY: Number.isFinite(cfg.walkMinY) ? cfg.walkMinY : -340,
        walkMaxY: Number.isFinite(cfg.walkMaxY) ? cfg.walkMaxY : 246,
        roadMinY: Number.isFinite(cfg.roadMinY) ? cfg.roadMinY : -10,
        roadMaxY: Number.isFinite(cfg.roadMaxY) ? cfg.roadMaxY : 245,
      };
      if (idx !== -1) this.districts[idx] = entry;
      else this.districts.push(entry);
    },

    getDistrictAt(x) {
      if (!Number.isFinite(x)) return null;
      for (let i = 0; i < this.districts.length; i++) {
        const d = this.districts[i];
        if (x >= d.xStart && x <= d.xEnd) return d;
      }
      return null;
    },

    init() {
      this.registerDistrict({
        id: 'kremlin_embankment',
        name: 'Кремль (Правительство)',
        xStart: -4560,
        xEnd: -1340,
        walkMinY: -310,
        walkMaxY: 392,
        roadMinY: -150,
        roadMaxY: 312,
      });

      this.registerDistrict({
        id: 'vladivostok_embankment',
        name: 'Набережная проспекта',
        xStart: -1339,
        xEnd: 5900,
        walkMinY: -340,
        walkMaxY: 246,
        roadMinY: -4,
        roadMaxY: 245,
      });

      this.patchWorldBoundsForPedestrian();
      this.patchCarDrivingSmoothAndReliable();
      this.patchTraffic1035PullOver();
    },

    // Жёстко удерживаем остановленные по 10-35 машины у обочины до фразы "Продолжайте движение. Всего доброго"
    patchTraffic1035PullOver() {
      const apply = () => {
        if (!window.VLKremlinTraffic || typeof VLKremlinTraffic.stepSimulation !== 'function') {
          setTimeout(apply, 50);
          return;
        }
        if (VLKremlinTraffic.stepSimulation._pullOverPatched) return;

        const origStep = VLKremlinTraffic.stepSimulation.bind(VLKremlinTraffic);
        VLKremlinTraffic.stepSimulation = function (step, xStart, xEnd, layout) {
          // Сохраняем координаты и состояние остановленных по 10-35 машин ДО шага симуляции
          const pulledCars = [];
          (this.cars || []).forEach((car) => {
            if (car && car.pulledOver) {
              pulledCars.push({ car, prevX: car.x, prevY: car.y });
            }
          });

          origStep(step, xStart, xEnd, layout);

          // После шага симуляции не даём движку трафика сдвинуть остановленную по 10-35 машину вперёд
          const roadTop = Number.isFinite(layout?.topSidewalkY2) ? layout.topSidewalkY2 : -150;
          const roadBot = Number.isFinite(layout?.botSidewalkY1) ? layout.botSidewalkY1 : 312;

          pulledCars.forEach(({ car, prevX, prevY }) => {
            const targetY = Number.isFinite(car.pullOverTargetY) ? car.pullOverTargetY : (roadBot - 18);
            const dy = targetY - prevY;
            const sign = car.dir === 'right' ? 1 : -1;

            if (Math.abs(dy) > 2) {
              // Плавно съезжаем к обочине и сбрасываем скорость
              car.y = prevY + Math.sign(dy) * Math.min(Math.abs(dy), 90 * step);
              car.curSpeed = Math.max(25, (car.curSpeed || 80) * 0.90);
              car.x = prevX + sign * car.curSpeed * step;
            } else {
              // Полная остановка у обочины
              car.y = targetY;
              car.x = prevX;
              car.curSpeed = 0;
            }
          });
        };

        VLKremlinTraffic.stepSimulation._pullOverPatched = true;
      };
      apply();
    },

    patchWorldBoundsForPedestrian() {
      const apply = () => {
        if (!window.VLWorld || typeof VLWorld.canMoveTo !== 'function') {
          setTimeout(apply, 40);
          return;
        }
        if (VLWorld.canMoveTo._districtBoundsPatched) return;

        VLWorld.registerDistrictBounds = (cfg) => this.registerDistrict(cfg);

        const origCanMoveTo = VLWorld.canMoveTo.bind(VLWorld);
        VLWorld.canMoveTo = function (x, y) {
          if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
          const dist = VLKremlinBoundsAndDriveFix.getDistrictAt(x);
          if (dist) {
            return y >= dist.walkMinY && y <= dist.walkMaxY;
          }
          return origCanMoveTo(x, y);
        };
        VLWorld.canMoveTo._districtBoundsPatched = true;
      };
      apply();
    },

    patchCarDrivingSmoothAndReliable() {
      const apply = () => {
        if (!window.VLCarDriving || typeof VLCarDriving.checkCollisionAndDamage !== 'function') {
          setTimeout(apply, 40);
          return;
        }
        if (VLCarDriving.checkCollisionAndDamage._reliablePatched) return;

        VLCarDriving.checkCollisionAndDamage = function (veh, nextX, nextY, impactSpeed) {
          const minX = Number.isFinite(window.VLWorld?.minX) ? VLWorld.minX + 60 : -5900;
          const maxX = Number.isFinite(window.VLWorld?.maxX) ? VLWorld.maxX - 60 : 5900;
          const halfW = (veh.width || 145) * 0.42;
          const halfH = 14;

          const dist = VLKremlinBoundsAndDriveFix.getDistrictAt(nextX);
          const roadTopLimit = dist
            ? dist.roadMinY
            : (Number.isFinite(window.VLKremlinTraffic?.layoutRef?.topSidewalkY2)
              ? VLKremlinTraffic.layoutRef.topSidewalkY2 + 6
              : -150);
          const roadBotLimit = dist
            ? dist.roadMaxY
            : (Number.isFinite(window.VLKremlinTraffic?.layoutRef?.botSidewalkY1)
              ? VLKremlinTraffic.layoutRef.botSidewalkY1 - 4
              : 312);

          let hit = false;
          const movingX = Math.abs(nextX - veh.x) > 0.001;
          const movingY = Math.abs(nextY - veh.y) > 0.001;

          if (movingX) {
            if ((nextX - halfW < minX && nextX < veh.x) || (nextX + halfW > maxX && nextX > veh.x)) {
              hit = true;
            }
          }
          if (movingY) {
            if ((nextY - halfH < roadTopLimit && nextY < veh.y) || (nextY + halfH > roadBotLimit && nextY > veh.y)) {
              hit = true;
            }
          }

          const isApproachingBox = (ox, oy, boxHalfW, boxHalfH) => {
            const overlapNext = Math.abs(ox - nextX) < boxHalfW && Math.abs(oy - nextY) < boxHalfH;
            if (!overlapNext) return false;
            const distNow = Math.hypot((ox - veh.x) / boxHalfW, (oy - veh.y) / boxHalfH);
            const distNext = Math.hypot((ox - nextX) / boxHalfW, (oy - nextY) / boxHalfH);
            return distNext < distNow;
          };

          if (!hit && Array.isArray(window.VLVehicleManager?.spawnedVehicles)) {
            const others = VLVehicleManager.spawnedVehicles;
            for (let i = 0; i < others.length; i++) {
              const o = others[i];
              if (!o || o.uid === veh.uid) continue;
              const oHalfW = (o.width || 145) * 0.41;
              if (isApproachingBox(o.x, o.y, halfW + oHalfW, 21)) {
                hit = true;
                break;
              }
            }
          }

          if (!hit && typeof this.discoverTrafficCars === 'function') {
            const traffic = this.discoverTrafficCars();
            for (let i = 0; i < traffic.length; i++) {
              const tc = traffic[i];
              if (!tc || tc === veh || tc.uid === veh.uid) continue;
              const tcHalfW = (tc.width || 135) * 0.41;
              if (isApproachingBox(tc.x || 0, tc.y || 0, halfW + tcHalfW, 20)) {
                hit = true;
                if (Number.isFinite(tc.lane) && Number.isFinite(tc.targetLane) && tc.targetLane === tc.lane) {
                  const isRight = tc.dir === 'right';
                  const minL = isRight ? 4 : 0;
                  const maxL = isRight ? 7 : 3;
                  const alt = tc.lane + 1 <= maxL ? tc.lane + 1 : (tc.lane - 1 >= minL ? tc.lane - 1 : tc.lane);
                  tc.targetLane = alt;
                }
                break;
              }
            }
          }

          if (hit && impactSpeed > 95 && this.collisionCooldown <= 0) {
            this.collisionCooldown = 0.65;
            const dmg = Math.min(240, Math.round((impactSpeed - 85) * 0.35));
            if (dmg > 0) {
              veh.health = Math.max(0, (Number(veh.health) || 1000) - dmg);
              if (!Array.isArray(veh.scratches)) veh.scratches = [];
              if (veh.scratches.length < 18) {
                veh.scratches.push({
                  x: (Math.random() - 0.5) * ((veh.width || 140) * 0.72),
                  y: -8 - Math.random() * 14,
                  len: 8 + Math.random() * 14,
                  ang: (Math.random() - 0.5) * 0.45,
                });
              }
              if (veh.health <= 100 && veh.engineOn) {
                veh.engineOn = false;
                if (window.VLChat) {
                  VLChat.addMessage('[Транспорт] Автомобиль критически повреждён (≤10%)! Двигатель заглох.', '#EF4444');
                }
              }
            }
          }

          return !hit;
        };

        window.addEventListener('keydown', (e) => {
          const el = document.activeElement;
          const isTyping = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
          if (isTyping) return;

          const k = (e.key || '').toLowerCase();
          if (e.code === 'KeyA' || k === 'a' || k === 'ф' || e.code === 'ArrowLeft') VLCarDriving.keys['KeyA'] = true;
          if (e.code === 'KeyD' || k === 'd' || k === 'в' || e.code === 'ArrowRight') VLCarDriving.keys['KeyD'] = true;
          if (e.code === 'KeyW' || k === 'w' || k === 'ц' || e.code === 'ArrowUp') VLCarDriving.keys['KeyW'] = true;
          if (e.code === 'KeyS' || k === 's' || k === 'ы' || e.code === 'ArrowDown') VLCarDriving.keys['KeyS'] = true;
        }, true);

        window.addEventListener('keyup', (e) => {
          const k = (e.key || '').toLowerCase();
          if (e.code === 'KeyA' || k === 'a' || k === 'ф' || e.code === 'ArrowLeft') VLCarDriving.keys['KeyA'] = false;
          if (e.code === 'KeyD' || k === 'd' || k === 'в' || e.code === 'ArrowRight') VLCarDriving.keys['KeyD'] = false;
          if (e.code === 'KeyW' || k === 'w' || k === 'ц' || e.code === 'ArrowUp') VLCarDriving.keys['KeyW'] = false;
          if (e.code === 'KeyS' || k === 's' || k === 'ы' || e.code === 'ArrowDown') VLCarDriving.keys['KeyS'] = false;
        }, true);

        VLCarDriving.checkCollisionAndDamage._reliablePatched = true;
      };
      apply();
    },
  };

  window.VLKremlinBoundsAndDriveFix = VLKremlinBoundsAndDriveFix;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLKremlinBoundsAndDriveFix.init());
  } else {
    VLKremlinBoundsAndDriveFix.init();
  }
})();
