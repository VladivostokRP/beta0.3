(function () {
  'use strict';

  const VLKremlinBoundsAndDriveFix = {
    init() {
      this.patchWorldBoundsForPedestrian();
      this.patchCarDrivingSmoothAndReliable();
    },

    // 1. Разрешаем пешком спускаться на нижние полосы и нижний тротуар у Кремля (снимаем старый забор fenceY: 258)
    patchWorldBoundsForPedestrian() {
      const apply = () => {
        if (!window.VLWorld || typeof VLWorld.canMoveTo !== 'function') {
          setTimeout(apply, 40);
          return;
        }
        if (VLWorld.canMoveTo._kremlinBoundsPatched) return;

        const origCanMoveTo = VLWorld.canMoveTo.bind(VLWorld);
        VLWorld.canMoveTo = function (x, y) {
          if (!Number.isFinite(x) || !Number.isFinite(y)) return false;

          // В районе Кремлёвской набережной (X: -4560 .. -1340) дорога 8-полосная + нижний тротуар до Y = 390
          if (x >= -4560 && x <= -1340) {
            const topLimit = Number.isFinite(window.VLKremlinTraffic?.layoutRef?.topSidewalkY2)
              ? VLKremlinTraffic.layoutRef.topSidewalkY2 - 42
              : -220;
            const botLimit = 392;
            return y >= topLimit && y <= botLimit;
          }

          return origCanMoveTo(x, y);
        };
        VLWorld.canMoveTo._kremlinBoundsPatched = true;
      };
      apply();
    },

    // 2. Гарантируем, что машина ВСЕГДА едет при нажатии Ф/В (A/D) и свободно едет по всем 8 нижним полосам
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
          const halfW = (veh.width || 145) * 0.43;
          const halfH = 14;

          // Верхний и нижний край 8-полосной проезжей части (до нижнего тротуара)
          const roadTopLimit = Number.isFinite(window.VLKremlinTraffic?.layoutRef?.topSidewalkY2)
            ? VLKremlinTraffic.layoutRef.topSidewalkY2 + 6
            : -165;
          const roadBotLimit = Number.isFinite(window.VLKremlinTraffic?.layoutRef?.botSidewalkY1)
            ? VLKremlinTraffic.layoutRef.botSidewalkY1 - 4
            : 312;

          let hit = false;

          // Проверяем только ту ось, по которой сейчас идёт смещение, чтобы у бордюра машина не застревала по X!
          const movingX = Math.abs(nextX - veh.x) > 0.001;
          const movingY = Math.abs(nextY - veh.y) > 0.001;

          if (movingX && (nextX - halfW < minX || nextX + halfW > maxX)) {
            hit = true;
          }
          if (movingY && (nextY - halfH < roadTopLimit || nextY + halfH > roadBotLimit)) {
            hit = true;
          }

          // Столкновение с припаркованными машинами VLVehicleManager
          if (!hit && Array.isArray(window.VLVehicleManager?.spawnedVehicles)) {
            const others = VLVehicleManager.spawnedVehicles;
            for (let i = 0; i < others.length; i++) {
              const o = others[i];
              if (!o || o.uid === veh.uid) continue;
              const oHalfW = (o.width || 145) * 0.42;
              if (Math.abs(o.x - nextX) < halfW + oHalfW && Math.abs(o.y - nextY) < 22) {
                hit = true;
                break;
              }
            }
          }

          // Столкновение с машинами трафика
          if (!hit && typeof this.discoverTrafficCars === 'function') {
            const traffic = this.discoverTrafficCars();
            for (let i = 0; i < traffic.length; i++) {
              const tc = traffic[i];
              if (!tc || tc === veh || tc.uid === veh.uid) continue;
              const tcHalfW = (tc.width || 135) * 0.42;
              if (Math.abs((tc.x || 0) - nextX) < halfW + tcHalfW && Math.abs((tc.y || 0) - nextY) < 21) {
                hit = true;
                break;
              }
            }
          }

          if (hit && impactSpeed > 90 && this.collisionCooldown <= 0) {
            this.collisionCooldown = 0.65;
            const dmg = Math.min(240, Math.round((impactSpeed - 80) * 0.35));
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

        // Дополнительный надёжный слушатель Ф/В/Ц/Ы на любой раскладке, чтобы ни одно нажатие не терялось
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
