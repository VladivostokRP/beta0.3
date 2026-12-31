(function () {
  'use strict';

  const VLDistricts = {
    list: [],
    showHudBadge: true,

    init() {
      this.registerCommands();
      this.hookWorldRender();
    },

    addDistrict(spec) {
      if (!spec || !spec.id) return;
      const x1 = Math.min(Number(spec.xStart) || 0, Number(spec.xEnd) || 0);
      const x2 = Math.max(Number(spec.xStart) || 0, Number(spec.xEnd) || 0);

      const idx = this.list.findIndex((d) => d.id === spec.id);
      const entry = {
        id: spec.id,
        name: spec.name || 'Район',
        xStart: x1,
        xEnd: x2,
        render: typeof spec.render === 'function' ? spec.render : null,
      };

      if (idx !== -1) this.list[idx] = entry;
      else this.list.push(entry);
    },

    getDistrictAtX(wx) {
      return this.list.find((d) => wx >= d.xStart && wx <= d.xEnd) || null;
    },

    hookWorldRender() {
      const tryHook = () => {
        if (!window.VLWorld || typeof VLWorld.render !== 'function') {
          setTimeout(tryHook, 60);
          return;
        }
        if (VLWorld.render._districtsHooked) return;

        const origRender = VLWorld.render.bind(VLWorld);
        const wrappedRender = function (ctx, ...rest) {
          origRender(ctx, ...rest);
          const dpr = window.devicePixelRatio || 1;
          const viewW = rest[0] || (ctx && ctx.canvas ? ctx.canvas.width / dpr : window.innerWidth);
          const viewH = rest[1] || (ctx && ctx.canvas ? ctx.canvas.height / dpr : window.innerHeight);
          VLDistricts.renderDistrictsLayer(ctx, viewW, viewH);
        };
        wrappedRender._districtsHooked = true;
        VLWorld.render = wrappedRender;
      };
      tryHook();
    },

    renderDistrictsLayer(ctx, viewW, viewH) {
      if (!ctx || !Number.isFinite(viewW) || !Number.isFinite(viewH)) return;
      const camX = window.VLCore?.camera?.x || 0;
      const pX = Math.round(window.VLCore?.player?.x || 0);
      const activeDistrict = this.getDistrictAtX(pX);

      this.list.forEach((d) => {
        if (typeof d.render === 'function') {
          d.render(ctx, camX, viewW, viewH, d);
        }
      });

      if (!this.showHudBadge) return;

      ctx.save();
      const label = activeDistrict
        ? 'Район: ' + activeDistrict.name + '  |  X: ' + pX
        : 'Текущая X: ' + pX;
      ctx.font = '800 11px Montserrat, sans-serif';
      const w = ctx.measureText(label).width + 22;

      ctx.fillStyle = 'rgba(10, 17, 30, 0.82)';
      ctx.strokeStyle = 'rgba(74, 168, 255, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(viewW * 0.5 - w * 0.5, 14, w, 24, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(label, viewW * 0.5, 29.5);
      ctx.restore();
    },

    registerCommands() {
      if (!window.VLCommands || typeof VLCommands.register !== 'function') {
        setTimeout(() => this.registerCommands(), 80);
        return;
      }
      VLCommands.register('/coord', '', 'Показать/скрыть верхнюю плашку координаты X и района', (args, chat) => {
        this.showHudBadge = !this.showHudBadge;
        chat.addMessage('[Карта] Индикатор координат: ' + (this.showHudBadge ? 'ВКЛ' : 'ВЫКЛ') + '.', '#38BDF8');
      });
    },
  };

  window.VLDistricts = VLDistricts;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VLDistricts.init());
  } else {
    VLDistricts.init();
  }
})();
