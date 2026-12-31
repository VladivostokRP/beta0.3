(function () {
  'use strict';

  // Единая система пешеходных переходов, светофоров и пропуска пешеходов для будущего автотрафика
  const VLTrafficSystem = {
    zebraPeriod: 1400,     // Шаг пешеходных переходов в world_vladivostok.js
    zebraHalfWidth: 34,    // Половина ширины зебры (68px общая зона перехода)
    cycleSeconds: 36,      // Полный цикл светофора: 22с зелёный машинам, 14с зелёный пешеходам

    // Возвращает X-координату ближайшего пешеходного перехода
    getNearestCrosswalkX(worldX) {
      return Math.round((Number(worldX) || 0) / this.zebraPeriod) * this.zebraPeriod;
    },

    // Проверка, находится ли точка X в пределах полосы пешеходного перехода
    isInsideCrosswalkX(worldX, margin) {
      const m = Number.isFinite(margin) ? margin : this.zebraHalfWidth;
      const nearestX = this.getNearestCrosswalkX(worldX);
      return Math.abs((Number(worldX) || 0) - nearestX) <= m;
    },

    // Состояние светофора на переходе ('green' = пешеходам можно идти, 'red' = пешеходы ждут у бордюра)
    // Можно привязать реальные объекты светофоров через registerTrafficLight(crosswalkX, lightObj)
    customLights: {},

    registerTrafficLight(crosswalkX, lightStateObj) {
      this.customLights[Math.round(crosswalkX)] = lightStateObj;
    },

    getCrosswalkSignal(crosswalkX) {
      const key = Math.round(this.getNearestCrosswalkX(crosswalkX));
      if (this.customLights[key] && this.customLights[key].pedestrianSignal) {
        return this.customLights[key].pedestrianSignal; // 'green' | 'red'
      }
      // Автоматический цикл светофора (первые 14 сек цикла — зелёный для пешеходов)
      const phase = (performance.now() / 1000) % this.cycleSeconds;
      return phase < 14 ? 'green' : 'red';
    },

    // Возвращает список всех людей (игрок + боты), кто сейчас переходит дорогу по зебре или стоит на кромке перехода
    getPedestriansOnCrosswalks() {
      const list = [];
      const sideEnd = window.VLWorld?.sidewalkEndY ?? -10;
      const roadEnd = window.VLWorld?.roadEndY ?? 245;

      const checkEntity = (ent, isPlayer) => {
        if (!ent) return;
        const x = Number(ent.x) || 0;
        const y = Number(ent.y) || 0;
        // Пешеход на проезжей части или у самой кромки бордюра перед зеброй
        if (y >= sideEnd - 14 && y <= roadEnd + 6 && this.isInsideCrosswalkX(x, this.zebraHalfWidth + 10)) {
          list.push({
            entity: ent,
            isPlayer,
            x,
            y,
            crosswalkX: this.getNearestCrosswalkX(x),
          });
        }
      };

      if (window.VLCore?.player) checkEntity(VLCore.player, true);
      if (window.VLCharacters && Array.isArray(VLCharacters.npcs)) {
        VLCharacters.npcs.forEach((npc) => checkEntity(npc, false));
      }
      return list;
    },

    // Готовый метод для будущего трафика машин: должна ли машина остановиться перед переходом
    // carX, carY — координаты машины; dirX — направление движения (+1 вправо, -1 влево)
    shouldVehicleStopForPedestrian(carX, carY, dirX) {
      const direction = dirX >= 0 ? 1 : -1;
      const stopDistance = 125; // Дистанция торможения перед зеброй

      const peds = this.getPedestriansOnCrosswalks();
      for (let i = 0; i < peds.length; i++) {
        const ped = peds[i];
        const dxToZebra = (ped.crosswalkX - carX) * direction;
        if (dxToZebra > 10 && dxToZebra <= stopDistance) {
          return true;
        }
      }

      // Также проверяем сигнал светофора впереди
      const aheadCrosswalk = this.getNearestCrosswalkX(carX + direction * 65);
      const distToAhead = (aheadCrosswalk - carX) * direction;
      if (distToAhead > 15 && distToAhead <= stopDistance) {
        if (this.getCrosswalkSignal(aheadCrosswalk) === 'green') {
          return true; // Зелёный пешеходам = красный машинам
        }
      }

      return false;
    },
  };
  // Контроллер умной навигации и коллизий NPC
  const VLNpcNavigation = {
    getBounds() {
      const w = window.VLWorld;
      return {
        minY: Number.isFinite(w?.minY) ? w.minY + 6 : -334,           // Верхняя граница (дома)
        sidewalkEndY: Number.isFinite(w?.sidewalkEndY) ? w.sidewalkEndY : -10, // Бордюр тротуара
        roadEndY: Number.isFinite(w?.roadEndY) ? w.roadEndY : 245,    // Нижний край дороги
        maxY: Number.isFinite(w?.fenceY) ? w.fenceY - 14 : 244,       // Ограждение набережной
      };
    },

    // Проверка, может ли бот встать в точку (nx, ny) с учётом границ мира, домов, машин и других людей
    canNpcStepTo(npc, nx, ny, allowRoad) {
      const b = this.getBounds();

      // 1. Жёсткая верхняя и нижняя граница карты (где стоят дома и ограждение)
      if (ny < b.minY || ny > b.maxY) return false;

      // 2. Запрет выхода на дорогу вне пешеходного перехода при обычной прогулке
      if (!allowRoad && ny > b.sidewalkEndY - 6) {
        return false;
      }

      // 3. Проверка коллизий со всеми будущими домами, фонтанами и машинами из VLDepthWorld
      if (window.VLDepthWorld && typeof VLDepthWorld.checkCollision === 'function') {
        if (VLDepthWorld.checkCollision(nx, ny, 12)) {
          return false;
        }
      }

      // 4. Запрет прохождения ботов сквозь друг друга и игрока (кроме парных анимаций рукопожатия/объятий)
      const isSocialAnim = window.VLSocialAnim && VLSocialAnim.isEntityBusy(npc);
      if (!isSocialAnim) {
        const minPersonDist = 24;
        const p = window.VLCore?.player;
        if (p && Math.hypot(nx - (p.x || 0), ny - (p.y || 0)) < minPersonDist) {
          return false;
        }

        const npcs = window.VLCharacters?.npcs;
        if (Array.isArray(npcs)) {
          for (let i = 0; i < npcs.length; i++) {
            const other = npcs[i];
            if (other === npc) continue;
            if (Math.hypot(nx - (other.x || 0), ny - (other.y || 0)) < minPersonDist) {
              return false;
            }
          }
        }
      }

      return true;
    },

    // Плавное разделение, если два бота или игрок оказались слишком близко
    resolvePersonSeparation(npc, dt) {
      if (window.VLSocialAnim && VLSocialAnim.isEntityBusy(npc)) return;
      const minSep = 24;
      const b = this.getBounds();

      const pushAway = (otherX, otherY) => {
        const dx = (npc.x || 0) - otherX;
        const dy = (npc.y || 0) - otherY;
        const d = Math.hypot(dx, dy);
        if (d > 0.01 && d < minSep) {
          const push = (minSep - d) * Math.min(1, dt * 8);
          const candX = npc.x + (dx / d) * push;
          const candY = Math.max(b.minY, Math.min(b.maxY, npc.y + (dy / d) * push));
          if (!window.VLDepthWorld || !VLDepthWorld.checkCollision(candX, candY, 12)) {
            npc.x = candX;
            npc.y = candY;
          }
        }
      };

      const p = window.VLCore?.player;
      if (p) pushAway(p.x || 0, p.y || 0);

      const npcs = window.VLCharacters?.npcs;
      if (Array.isArray(npcs)) {
        for (let i = 0; i < npcs.length; i++) {
          if (npcs[i] !== npc) pushAway(npcs[i].x || 0, npcs[i].y || 0);
        }
      }
    },

    pickNewPatrolTarget(npc) {
      const b = this.getBounds();
      const onRoadNow = (npc.y || 0) > b.sidewalkEndY - 4;

      // Если бот сейчас на нижней стороне дороги — возвращаем его по зебре обратно на тротуар
      if (onRoadNow) {
        const cwX = VLTrafficSystem.getNearestCrosswalkX(npc.x || 0);
        npc.aiCrossingMode = 'to_sidewalk';
        npc.aiCrosswalkX = cwX;
        npc.aiTargetX = cwX + (Math.random() - 0.5) * 26;
        npc.aiTargetY = b.sidewalkEndY - 35 - Math.random() * 60;
        npc.aiTimer = 8.0;
        return;
      }

      // Редкий шанс (12%) перейти дорогу строго по пешеходному переходу
      if (Math.random() < 0.12) {
        const cwX = VLTrafficSystem.getNearestCrosswalkX(npc.x || 0);
        if (Math.abs((npc.x || 0) - cwX) <= 280) {
          npc.aiCrossingMode = 'to_road_edge';
          npc.aiCrosswalkX = cwX;
          npc.aiTargetX = cwX + (Math.random() - 0.5) * 24;
          npc.aiTargetY = b.roadEndY - 8;
          npc.aiTimer = 9.0;
          return;
        }
      }

      // Обычная прогулка по тротуару (строго от верхней границы домов до бордюра)
      npc.aiCrossingMode = null;
      const safeTop = b.minY + 14;
      const safeBot = b.sidewalkEndY - 12;
      const targetX = (npc.x || 0) + (Math.random() - 0.5) * 240;
      const targetY = safeTop + Math.random() * Math.max(20, safeBot - safeTop);

      npc.aiTargetX = Math.round(targetX);
      npc.aiTargetY = Math.round(targetY);
      npc.aiTimer = 2.5 + Math.random() * 3.5;
    },

    installSmartAiPatch() {
      if (!window.VLNpcManager || typeof VLNpcManager.updateNpcs !== 'function' || VLNpcManager.updateNpcs._smartNavHooked) {
        setTimeout(() => this.installSmartAiPatch(), 80);
        return;
      }

      const wrappedUpdateNpcs = (dt) => {
        if (!window.VLCharacters || !Array.isArray(VLCharacters.npcs)) return;
        const stepDt = Math.min(0.1, dt || 0.016);
        const p = window.VLCore?.player;
        const b = this.getBounds();

        VLCharacters.npcs.forEach((npc) => {
          // Если бот участвует в рукопожатии/объятиях/поцелуе — движение контролирует VLSocialAnim
          if (window.VLSocialAnim && VLSocialAnim.isEntityBusy(npc)) {
            return;
          }

          this.resolvePersonSeparation(npc, stepDt);

          // 1. Режим следования за игроком или подхода к игроку ("Ко мне" / "За мной")
          if ((npc.aiFollow || npc.aiComeToPlayer) && p) {
            const dx = (p.x || 0) - (npc.x || 0);
            const dy = (p.y || 0) - (npc.y || 0);
            const dist = Math.hypot(dx, dy);

            if (dist > 44) {
              const speed = 86;
              const nx = npc.x + (dx / dist) * speed * stepDt;
              const ny = npc.y + (dy / dist) * speed * stepDt;

              if (this.canNpcStepTo(npc, nx, ny, true)) {
                npc.x = nx;
                npc.y = ny;
                npc.isMoving = true;
                npc.walkPhase = (npc.walkPhase || 0) + stepDt * 9;
              } else {
                npc.isMoving = false;
              }

              if (Math.abs(dx) > Math.abs(dy)) npc.dir = dx < 0 ? 'left' : 'right';
              else npc.dir = dy < 0 ? 'up' : 'down';
            } else {
              npc.isMoving = false;
              if (npc.aiComeToPlayer) {
                npc.aiComeToPlayer = false;
                npc.aiHold = true;
              }
            }
            return;
          }

          // 2. Режим ожидания ("Стой" или выделен в радиальном меню)
          if (npc.aiHold || (window.VLRadial && VLRadial.selectedTarget === npc)) {
            npc.isMoving = false;
            return;
          }

          // 3. Обычное патрулирование и переход дороги по зебре со светофором
          npc.aiTimer = (npc.aiTimer || 0) - stepDt;
          if (npc.aiState === 'idle') {
            npc.isMoving = false;
            if (npc.aiTimer <= 0) {
              npc.aiState = 'walk';
              this.pickNewPatrolTarget(npc);
            }
            return;
          }

          // Если бот собирается перейти дорогу по зебре: сначала выравнивается по X перехода, затем ждёт зелёный свет
          let goalX = npc.aiTargetX;
          let goalY = npc.aiTargetY;
          let allowRoadNow = false;

          if (npc.aiCrossingMode === 'to_road_edge' || npc.aiCrossingMode === 'to_sidewalk') {
            const cwX = npc.aiCrosswalkX ?? VLTrafficSystem.getNearestCrosswalkX(npc.x || 0);
            const alignedWithZebra = Math.abs((npc.x || 0) - cwX) <= 22;

            if (!alignedWithZebra) {
              // Сначала подходим к зебре по тротуару
              goalX = cwX;
              goalY = npc.aiCrossingMode === 'to_road_edge' ? b.sidewalkEndY - 12 : b.roadEndY - 8;
              allowRoadNow = (npc.y || 0) > b.sidewalkEndY - 4;
            } else {
              // Стоим прямо у зебры: проверяем сигнал светофора перед выходом на проезжую часть
              const atCurb = (npc.y || 0) <= b.sidewalkEndY - 4 && (npc.y || 0) >= b.sidewalkEndY - 18;
              if (atCurb && npc.aiCrossingMode === 'to_road_edge') {
                const signal = VLTrafficSystem.getCrosswalkSignal(cwX);
                if (signal !== 'green') {
                  // Красный свет пешеходам — бот терпеливо ждёт у бордюра
                  npc.isMoving = false;
                  npc.dir = 'down';
                  return;
                }
              }
              allowRoadNow = true;
            }
          }

          const dx = goalX - (npc.x || 0);
          const dy = goalY - (npc.y || 0);
          const dist = Math.hypot(dx, dy);

          if (dist < 6 || npc.aiTimer <= 0) {
            npc.aiState = 'idle';
            npc.aiCrossingMode = null;
            npc.isMoving = false;
            npc.aiTimer = 2.5 + Math.random() * 4.0;
            return;
          }

          const speed = 52;
          const nx = npc.x + (dx / dist) * speed * stepDt;
          const ny = npc.y + (dy / dist) * speed * stepDt;

          if (this.canNpcStepTo(npc, nx, ny, allowRoadNow)) {
            npc.x = nx;
            npc.y = ny;
            npc.isMoving = true;
            npc.walkPhase = (npc.walkPhase || 0) + stepDt * 7.5;

            if (Math.abs(dx) > Math.abs(dy)) npc.dir = dx < 0 ? 'left' : 'right';
            else npc.dir = dy < 0 ? 'up' : 'down';
          } else {
            // Упёрся в препятствие, границу или другого человека — выбирает новую точку прогулки
            npc.aiState = 'idle';
            npc.aiCrossingMode = null;
            npc.isMoving = false;
            npc.aiTimer = 1.0 + Math.random() * 1.5;
          }
        });
      };

      wrappedUpdateNpcs._smartNavHooked = true;
      VLNpcManager.updateNpcs = wrappedUpdateNpcs;
    },
  };

  window.VLTrafficSystem = VLTrafficSystem;
  window.VLNpcNavigation = VLNpcNavigation;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLNpcNavigation.installSmartAiPatch());
  } else {
    VLNpcNavigation.installSmartAiPatch();
  }
  window.addEventListener('load', () => VLNpcNavigation.installSmartAiPatch());
})();
