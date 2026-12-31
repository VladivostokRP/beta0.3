(function () {
  'use strict';

  const VLDepthWorld = {
    objects: [],
    fadeBandPx: 38,
    horizonMarginPx: 14,

    // Регистрация любого мирового объекта (дом, фонтан, машина, остановка, скамейка, дерево)
    // opts: { id, type, x, y, width, height, solid, collider, interactable, interactLabel, onInteract, render(ctx, sx, sy, info) }
    registerObject(opts) {
      if (!opts || !opts.id) return null;
      this.unregisterObject(opts.id);
      const obj = {
        id: String(opts.id),
        type: opts.type || 'prop', // 'building' | 'car' | 'fountain' | 'prop' | 'npc'
        x: Number(opts.x) || 0,
        y: Number(opts.y) || 0,
        z: Number(opts.z) || 0,
        width: Number(opts.width) || 80,
        height: Number(opts.height) || 80,
        solid: Boolean(opts.solid),
        // collider: { offsetX, offsetY, halfW, halfH } относительно (x, y)
        collider: opts.collider || null,
        interactable: Boolean(opts.interactable),
        interactLabel: opts.interactLabel || 'Взаимодействовать',
        onInteract: typeof opts.onInteract === 'function' ? opts.onInteract : null,
        render: typeof opts.render === 'function' ? opts.render : null,
        meta: opts.meta || {},
      };
      this.objects.push(obj);
      return obj;
    },

    unregisterObject(id) {
      const key = String(id);
      this.objects = this.objects.filter((o) => o.id !== key);
    },

    getObjectById(id) {
      return this.objects.find((o) => o.id === String(id)) || null;
    },

    // Расчёт видимости и плавного растворения у линии горизонта для любой точки (screenY)
    getHorizonVisibility(screenY, canvasH) {
      const h = canvasH || window.innerHeight || 720;
      const horizonY = Math.round(h * 0.34);
      const cutoffY = horizonY - this.horizonMarginPx;

      if (screenY < cutoffY) {
        return { visible: false, alpha: 0, horizonY, cutoffY };
      }

      let alpha = 1;
      if (screenY < horizonY + this.fadeBandPx) {
        alpha = Math.max(0, Math.min(1, (screenY - cutoffY) / (this.fadeBandPx + this.horizonMarginPx)));
      }

      return { visible: true, alpha, horizonY, cutoffY };
    },

    // Проверка столкновений игрока / машин со стенами домов, фонтанами и припаркованным транспортом
    checkCollision(nextX, nextY, entityRadius) {
      const r = Number.isFinite(entityRadius) ? entityRadius : 12;
      for (let i = 0; i < this.objects.length; i++) {
        const obj = this.objects[i];
        if (!obj.solid || !obj.collider) continue;

        const cx = obj.x + (obj.collider.offsetX || 0);
        const cy = obj.y + (obj.collider.offsetY || 0);
        const hw = (obj.collider.halfW || 20) + r;
        const hh = (obj.collider.halfH || 12) + r * 0.6;

        if (Math.abs(nextX - cx) < hw && Math.abs(nextY - cy) < hh) {
          return true;
        }
      }
      return false;
    },

    // Поиск ближайшего интерактивного объекта (дверь дома, багажник/дверь авто, фонтан, банкомат)
    getNearestInteractable(worldX, worldY, maxDist) {
      const limit = Number.isFinite(maxDist) ? maxDist : 68;
      let best = null;
      let bestDist = limit;

      for (let i = 0; i < this.objects.length; i++) {
        const obj = this.objects[i];
        if (!obj.interactable) continue;
        const d = Math.hypot(obj.x - worldX, obj.y - worldY);
        if (d <= bestDist) {
          bestDist = d;
          best = obj;
        }
      }
      return best;
    },

    // Отрисовка всех зарегистрированных объектов мира с Z-сортировкой и отсечением за горизонтом
    renderWorldObjects(frame) {
      if (!frame || !frame.ctx || !this.objects.length) return;
      const { ctx, width, height, camX, camY, anchorScreenY, dt } = frame;

      const sorted = [...this.objects].sort((a, b) => a.y - b.y);

      for (let i = 0; i < sorted.length; i++) {
        const obj = sorted[i];
        if (!obj.render) continue;

        const sx = Math.round(width / 2 + (obj.x - camX));
        const sy = Math.round(anchorScreenY + (obj.y - camY));

        // Отсекаем объекты далеко за пределами экрана по горизонтали
        if (sx < -obj.width - 140 || sx > width + obj.width + 140) continue;

        const vis = this.getHorizonVisibility(sy, height);
        if (!vis.visible) continue;

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, vis.cutoffY, width, height - vis.cutoffY);
        ctx.clip();

        if (vis.alpha < 1) {
          ctx.globalAlpha = vis.alpha;
        }

        obj.render(ctx, sx, sy, {
          alpha: vis.alpha,
          horizonY: vis.horizonY,
          camX,
          camY,
          dt,
          obj,
        });

        ctx.restore();
      }
    },
  };

  function installDepthPipeline() {
    // 1. Оборачиваем отрисовку персонажей (игрока и всех NPC), чтобы они плавно скрывались за горизонтом
    if (window.VLCharacterRenderer && typeof VLCharacterRenderer.drawEntity === 'function' && !VLCharacterRenderer.drawEntity._depthHooked) {
      const origDrawEntity = VLCharacterRenderer.drawEntity.bind(VLCharacterRenderer);
      const wrappedDrawEntity = function (ctx, entity, screenX, screenY) {
        const w = ctx?.canvas?.width || window.innerWidth || 1280;
        const h = ctx?.canvas?.height || window.innerHeight || 720;
        const vis = VLDepthWorld.getHorizonVisibility(screenY, h);

        if (!vis.visible) return;

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, vis.cutoffY, w, h - vis.cutoffY);
        ctx.clip();

        if (vis.alpha < 1) {
          ctx.globalAlpha = vis.alpha;
        }

        origDrawEntity(ctx, entity, screenX, screenY);
        ctx.restore();
      };
      wrappedDrawEntity._depthHooked = true;
      VLCharacterRenderer.drawEntity = wrappedDrawEntity;
    }

    // 2. Подключаем проверку твёрдых препятствий (домов, фонтанов, авто) к VLWorld.canMoveTo
    if (window.VLWorld && typeof VLWorld.canMoveTo === 'function' && !VLWorld.canMoveTo._depthHooked) {
      const origCanMoveTo = VLWorld.canMoveTo.bind(VLWorld);
      const wrappedCanMoveTo = function (x, y) {
        if (!origCanMoveTo(x, y)) return false;
        if (VLDepthWorld.checkCollision(x, y, 11)) return false;
        return true;
      };
      wrappedCanMoveTo._depthHooked = true;
      VLWorld.canMoveTo = wrappedCanMoveTo;
    }

    // 3. Подписываем рендер всех объектов мира на событие кадра VLBus
    if (window.VLBus && !VLDepthWorld._busBound) {
      VLDepthWorld._busBound = true;
      VLBus.on('world:rendered', (frame) => {
        VLDepthWorld.renderWorldObjects(frame);
      });
    }
  }

  window.VLDepthWorld = VLDepthWorld;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installDepthPipeline);
  } else {
    installDepthPipeline();
  }
  window.addEventListener('load', installDepthPipeline);
})();
