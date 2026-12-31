(function () {
  'use strict';

  function initDistrict1() {
    if (!window.VLDistricts || typeof VLDistricts.addDistrict !== 'function') {
      setTimeout(initDistrict1, 60);
      return;
    }

    VLDistricts.addDistrict({
      id: 'district_1',
      name: 'Район №1',
      xStart: -4510,
      xEnd: -1392,
      render(ctx, camX, viewW, viewH, district) {
        // Изолированный рендер района №1 (X: -4510 .. -1392)
        // Сюда будем добавлять дорогу, дома с интерьерами, светофоры, ларьки и объекты именно этого района
      },
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDistrict1);
  } else {
    initDistrict1();
  }
})();
